#!/usr/bin/env node
//
// Publishes iOS by hand, for when the "iOS Publish" step in
// .circleci/config.yml failed or was skipped after the web and Android release.
// Run it without arguments for usage.
//
// Unlike CI, this never pushes to main and never force-pushes. Each version
// goes to a new branch in playerui-swift-package named exactly for the version,
// such as 1.5.1-next.2. It fails if that branch or tag already exists.
//
// The commit and tag are authored as your GitHub account, using its public
// name and noreply email.
/* eslint-disable no-undef */
import { execFileSync, spawnSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { createInterface } from "node:readline/promises";
import { join, resolve } from "node:path";

const VERSION_FILE = "VERSION";
const SWIFT_PACKAGE_SLUG = "player-ui/playerui-swift-package";
const SWIFT_PACKAGE_REPO = `https://github.com/${SWIFT_PACKAGE_SLUG}.git`;
const SOURCE_SLUG = "player-ui/player";
const MANUAL_NOTE =
  "This release was published manually with `scripts/ios-publish.mjs`.";

const SIGN_IN_STEPS = [
  "Sign in with your browser, so git and gh share one login that can push:",
  "  gh auth login --hostname github.com --git-protocol https --web",
  "  gh auth setup-git",
  "Approve SSO for the player-ui organization if the page asks.",
];

const USAGE = `Release iOS by hand, for when the "iOS Publish" CI step failed or was skipped.

Usage:
  node scripts/ios-publish.mjs --type <canary|next|stable> [--version <version>] [--publish]

  --type      Kind of release. Decides which version formats are accepted.
  --version   The target version to publish to iOS, such as 1.4.1-next.1.
              Optional for stable, which uses the VERSION file.
  --publish   Push to playerui-swift-package. Without it, only build the zip.`;

const VERSION_PATTERNS = {
  stable: /^\d+\.\d+\.\d+$/,
  next: /^\d+\.\d+\.\d+-next\.\d+$/,
  canary: /^\d+\.\d+\.\d+-canary[0-9A-Za-z.-]*$/,
};

function fail(...lines) {
  console.error(lines.join("\n"));
  process.exit(1);
}

function parseArgs(argv) {
  const args = { publish: false };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--publish") args.publish = true;
    else if (arg === "--type") args.type = argv[++i];
    else if (arg === "--version") args.version = argv[++i];
    else fail(`Unknown argument: ${arg}`, "", USAGE);
  }
  return args;
}

function bazel(...bazelArgs) {
  const { status } = spawnSync("bazel", bazelArgs, { stdio: "inherit" });
  if (status !== 0) fail(`bazel ${bazelArgs.join(" ")} failed`);
}

const capture = (cmd, args, input) =>
  execFileSync(cmd, args, {
    encoding: "utf8",
    input,
    stdio: ["pipe", "pipe", "pipe"],
  }).trim();

// The command is split on spaces, so no argument can contain one. Anything
// longer goes in through stdin.
const gh = (command, input) => capture("gh", command.split(" "), input);

const releaseNotes = (slug, version) =>
  gh(`release view ${version} --repo ${slug} --json body --jq .body`);

async function confirm(question) {
  if (!process.stdin.isTTY) return false;
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  const answer = await rl.question(question);
  rl.close();
  return /^y(es)?$/i.test(answer.trim());
}

// Every tag and branch name in playerui-swift-package. Tags include the "^{}"
// entries git adds for annotated tags.
function remoteRefs() {
  const refs = { tags: [], branches: [] };
  const lines = capture("git", [
    "ls-remote",
    "--tags",
    "--heads",
    SWIFT_PACKAGE_REPO,
  ]).split("\n");
  for (const line of lines) {
    const [, tag] = line.split("refs/tags/");
    const [, branch] = line.split("refs/heads/");
    if (tag) refs.tags.push(tag);
    if (branch) refs.branches.push(branch);
  }
  return refs;
}

// Same steps as rules_player's unzip_and_tag.sh, which CI runs, except it
// pushes a new branch instead of main and never force-pushes.
async function publishToBranch(version, branch, isStable, sourceNotes) {
  const dir = await mkdtemp(join(tmpdir(), "ios-publish-"));
  const run = (cmd, ...args) =>
    execFileSync(cmd, args, { cwd: dir, stdio: "inherit" });
  // The clone is in a temp dir, where folder-scoped git config does not apply,
  // and the checkout's own config may hold a work email. Use the GitHub
  // account that gh is signed in to instead.
  const { login, id, name } = JSON.parse(gh("api user"));
  const identity = [
    "-c",
    `user.name=${name ?? login}`,
    "-c",
    `user.email=${id}+${login}@users.noreply.github.com`,
  ];
  try {
    run("git", "clone", SWIFT_PACKAGE_REPO, ".");
    run("git", "checkout", "-b", branch);
    // The zip carries its own LICENSE, so the whole tree can be cleared.
    run("git", "rm", "-rq", ".");
    run("unzip", "-oq", resolve("bazel-bin/PlayerUI_SPM.zip"), "-d", ".");
    run("git", "add", ".");
    run("git", ...identity, "commit", "-m", `Version ${version}`);
    run("git", ...identity, "tag", "-a", version, "-m", `Version ${version}`);
    const ref = `refs/heads/${branch}`;
    run("git", "push", "--follow-tags", "origin", `${ref}:${ref}`);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }

  // Only stable versions get a GitHub Release. It is created with
  // --latest=false so a manual publish never becomes the latest release.
  // sourceNotes is undefined when the source repo has no matching release.
  if (isStable) {
    const sourceUrl = `https://github.com/${SOURCE_SLUG}`;
    const header = `This release is autogenerated from [github.com/${SOURCE_SLUG}](${sourceUrl}).`;
    // Do not link a source release that does not exist.
    const body =
      sourceNotes === undefined
        ? [
            header,
            `> [!WARNING]\n> There was no matching release ${version} in [github.com/${SOURCE_SLUG}](${sourceUrl}/releases) when this release was created, so it has no release notes.`,
            MANUAL_NOTE,
          ]
        : [
            `${header} Source release: ${sourceUrl}/releases/tag/${version}`,
            sourceNotes,
            MANUAL_NOTE,
          ];
    gh(
      `release create ${version} --repo ${SWIFT_PACKAGE_SLUG} --title ${version} --latest=false --notes-file -`,
      body.filter(Boolean).join("\n\n") + "\n",
    );
  }
}

async function release({ type, version, publish }) {
  if (!VERSION_PATTERNS[type]) {
    fail("--type must be canary, next or stable.", "", USAGE);
  }
  if (process.platform !== "darwin") {
    fail("The iOS package must be built on macOS.");
  }

  // The build, VERSION and bazel-bin are all relative to the repo root.
  process.chdir(resolve(import.meta.dirname, ".."));

  // The build stamps the version from VERSION. The commit of a stable release
  // already has it, so stable does not need --version.
  const originalVersion = await readFile(VERSION_FILE, "utf8");
  const releaseVersion =
    version ?? (type === "stable" ? originalVersion.trim() : undefined);
  if (!releaseVersion) fail(`--version is required for ${type}.`);
  if (!VERSION_PATTERNS[type].test(releaseVersion)) {
    fail(`"${releaseVersion}" is not a valid ${type} version.`);
  }

  // The zip holds whatever is checked out, so it has to match the version.
  if (capture("git", ["status", "--porcelain", "--untracked-files=no"])) {
    fail("Tracked files have uncommitted changes. Commit or stash them first.");
  }

  let refs;
  try {
    refs = remoteRefs();
  } catch {
    fail(
      "Could not read tags from playerui-swift-package. Check that you can reach it with git.",
    );
  }
  // Fail now instead of after the build if the push would be refused. A dry
  // run still asks the server for write access, and it uses the same
  // credentials as the real push. The repo's API permissions would not do: they
  // show the role of your account, not what your token or login can do.
  if (publish) {
    // gh creates the GitHub Release, so it has to be signed in too.
    try {
      gh("auth status");
    } catch (error) {
      fail(
        "gh is not signed in.",
        ...SIGN_IN_STEPS,
        "",
        String(error.stderr ?? error.message).trim(),
      );
    }
    try {
      capture("git", [
        "push",
        "--dry-run",
        SWIFT_PACKAGE_REPO,
        `HEAD:refs/heads/${releaseVersion}`,
      ]);
    } catch (error) {
      fail(
        `Git cannot push to ${SWIFT_PACKAGE_SLUG}. A fine-grained token is`,
        "usually the cause, since it needs this repo granted to it. If your login",
        "has no write access, ask an owner of the repo for it.",
        "",
        ...SIGN_IN_STEPS,
        "",
        String(error.stderr ?? error.message).trim(),
      );
    }
  }
  // Publishing creates a tag and a branch, both named for the version. Never
  // reuse either, so the publish can always be undone by deleting them.
  if (publish && refs.tags.includes(releaseVersion)) {
    fail(
      `Tag ${releaseVersion} already exists in playerui-swift-package. Nothing to publish.`,
    );
  }
  if (publish && refs.branches.includes(releaseVersion)) {
    fail(
      `Branch ${releaseVersion} already exists in playerui-swift-package. Delete it first if it is a leftover from a failed publish.`,
    );
  }

  const isStable = type === "stable";
  const branch = releaseVersion;
  console.log(`Version: ${releaseVersion} (${type})`);
  console.log(`Branch in playerui-swift-package: ${branch}`);
  console.log(
    `Source commit: ${capture("git", ["rev-parse", "--short", "HEAD"])}`,
  );

  // A missing source release is allowed, since the iOS release can go out
  // first, but it is usually a mistake, so make the user confirm it. It is
  // flagged again at the end, with the undo steps.
  let sourceNotes;
  let missingSource = false;
  if (publish && isStable) {
    try {
      sourceNotes = releaseNotes(SOURCE_SLUG, releaseVersion);
    } catch (error) {
      const reason = String(error.stderr ?? error.message).trim();
      if (!/release not found/i.test(reason)) {
        fail(
          `Could not read release ${releaseVersion} from ${SOURCE_SLUG}.`,
          reason,
        );
      }
      missingSource = true;
      const bar = "!".repeat(72);
      console.warn(
        [
          "",
          bar,
          `WARNING: no release ${releaseVersion} found in ${SOURCE_SLUG}.`,
          "The web and Android release for this version has not been made, or",
          "this is the wrong version. Publishing anyway creates a stable tag,",
          "branch and GitHub Release with no copied release notes.",
          bar,
          "",
        ].join("\n"),
      );
      if (!(await confirm(`Publish ${releaseVersion} anyway? [y/N] `))) {
        fail("Cancelled. Nothing was published.");
      }
    }
  }

  // Put VERSION back on every exit, including fail() and Ctrl-C, so the tree
  // stays clean.
  process.on("exit", () => writeFileSync(VERSION_FILE, originalVersion));
  for (const signal of ["SIGINT", "SIGTERM"]) {
    process.on(signal, () => process.exit(1));
  }

  writeFileSync(VERSION_FILE, releaseVersion);
  bazel("build", "--config=release", "//:PlayerUI_SPM");
  if (!publish) {
    console.log(
      "Build finished. Nothing was published. Run again with --publish to push.",
    );
    return;
  }

  await publishToBranch(releaseVersion, branch, isStable, sourceNotes);
  const undo = [
    `the ${releaseVersion} tag`,
    `the ${branch} branch`,
    ...(isStable ? ["the GitHub Release"] : []),
  ];
  console.log(
    `\n 🚀 Published ${releaseVersion} to the ${branch} branch. To undo, delete ${undo.join(", ")} in playerui-swift-package.`,
  );
  if (missingSource) {
    console.warn(
      `WARNING: ${SOURCE_SLUG} has no release ${releaseVersion}. If you did not mean to publish this version, undo it as described above.`,
    );
  }
}

const args = parseArgs(process.argv.slice(2));
if (!args.type) fail(USAGE);
await release(args);
