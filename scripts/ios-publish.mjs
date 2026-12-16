#!/usr/bin/env node
//
// Publishes iOS by hand, for when the "iOS Publish" step in
// .circleci/config.yml failed or was skipped after the web and Android release.
// Run it without arguments for usage.
//
// Unlike CI, this uses your git identity, so the commit in
// playerui-swift-package is authored by you.
//
// To test a change, commit it first (the script refuses a dirty tree), then:
// - Build only with each type and check the branch it prints. An older stable
//   version should print its own branch, a newer one main. Check that
//   `git status` is clean afterwards.
//     node scripts/ios-publish.mjs --type stable --version 1.5.1
//     node scripts/ios-publish.mjs --type next --version 1.5.1-next.2
// - Make playerui-swift-package unreachable (for example, turn off the
//   network) and check it stops before building.
// - Compare the zip with a release that already shipped. Build that version's
//   tag in a git worktree, unzip bazel-bin/PlayerUI_SPM.zip, and diff it
//   against `git archive <tag>` from playerui-swift-package.
// - --publish pushes to the real repo and has no dry run. A new prerelease
//   exercises the ios_publish path. publishStableToOwnBranch needs a new
//   stable version that already has a release in player-ui/player.
/* eslint-disable no-undef */
import { execFileSync, spawnSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const VERSION_FILE = "VERSION";
const SWIFT_PACKAGE_SLUG = "player-ui/playerui-swift-package";
const SWIFT_PACKAGE_REPO = `git@github.com:${SWIFT_PACKAGE_SLUG}.git`;
const SOURCE_SLUG = "player-ui/player";
const MANUAL_NOTE =
  "This release was published manually with `scripts/ios-publish.mjs`.";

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
  execFileSync(cmd, args, { encoding: "utf8", input }).trim();

// The command is split on spaces, so no argument can contain one. Anything
// longer goes in through stdin.
const gh = (command, input) => capture("gh", command.split(" "), input);

const releaseNotes = (slug, version) =>
  gh(`release view ${version} --repo ${slug} --json body --jq .body`);

function compareVersions(a, b) {
  const [pa, pb] = [a, b].map((v) => v.split(".").map(Number));
  return pa[0] - pb[0] || pa[1] - pb[1] || pa[2] - pb[2];
}

// Every tag in playerui-swift-package, including the "^{}" entries git adds
// for annotated tags.
function remoteTags() {
  return capture("git", ["ls-remote", "--tags", SWIFT_PACKAGE_REPO])
    .split("\n")
    .map((line) => line.split("refs/tags/")[1])
    .filter(Boolean);
}

// A prerelease goes to a branch named for the part before the dash, so
// 1.5.0-next.1 goes to 1.5.0. A stable version newer than main goes to main.
// An older one gets its own branch so fixing an old release never rewinds main.
// Stable versions are tagged only on main or on their own branch, and a newer
// one always goes to main, so the highest stable tag is the version on main.
function chooseBranch(version, tags) {
  if (version.includes("-")) return version.split("-")[0];
  const onMain = tags
    .filter((tag) => VERSION_PATTERNS.stable.test(tag))
    .sort(compareVersions)
    .at(-1);
  return !onMain || compareVersions(version, onMain) > 0 ? "main" : version;
}

// The publish step copies the notes from the source release. Keep them and
// add a line saying this release was made by hand.
function markReleaseAsManual(version) {
  const notes = releaseNotes(SWIFT_PACKAGE_SLUG, version);
  if (notes.includes(MANUAL_NOTE)) return;
  gh(
    `release edit ${version} --repo ${SWIFT_PACKAGE_SLUG} --notes-file -`,
    `${notes}\n\n${MANUAL_NOTE}\n`,
  );
}

// Same steps as rules_player's unzip_and_tag.sh, which only knows main and
// prerelease branches. The release is created with --latest=false so an old
// version does not become the latest release of playerui-swift-package.
async function publishStableToOwnBranch(version, sourceNotes) {
  const dir = await mkdtemp(join(tmpdir(), "ios-publish-"));
  const run = (cmd, ...args) =>
    execFileSync(cmd, args, { cwd: dir, stdio: "inherit" });
  try {
    run("git", "clone", SWIFT_PACKAGE_REPO, ".");
    run("git", "checkout", "-b", version);
    // The zip carries its own LICENSE, so the whole tree can be cleared.
    run("git", "rm", "-rq", ".");
    run("unzip", "-oq", resolve("bazel-bin/PlayerUI_SPM.zip"), "-d", ".");
    run("git", "add", ".");
    run("git", "commit", "-m", `Version ${version}`);
    run("git", "tag", "-a", version, "-m", `Version ${version}`);
    const ref = `refs/heads/${version}`;
    run("git", "push", "-f", "--follow-tags", "origin", `${ref}:${ref}`);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }

  const sourceUrl = `https://github.com/${SOURCE_SLUG}`;
  const sourceRelease = `${sourceUrl}/releases/tag/${version}`;
  gh(
    `release create ${version} --repo ${SWIFT_PACKAGE_SLUG} --title ${version} --latest=false --notes-file -`,
    [
      `This release is autogenerated from [github.com/${SOURCE_SLUG}](${sourceUrl}). Source release: ${sourceRelease}`,
      sourceNotes,
      MANUAL_NOTE,
    ].join("\n\n") + "\n",
  );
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

  // This script and rules_player's //:ios_publish target both use the SSH URL
  // of playerui-swift-package. If this checkout talks to GitHub over https,
  // make git use https for that repo too, so a missing SSH key does not matter.
  if (capture("git", ["remote", "get-url", "origin"]).startsWith("https://")) {
    Object.assign(process.env, {
      GIT_CONFIG_COUNT: "1",
      GIT_CONFIG_KEY_0: "url.https://github.com/.insteadOf",
      GIT_CONFIG_VALUE_0: "git@github.com:",
    });
  }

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

  let tags;
  try {
    tags = remoteTags();
  } catch {
    fail(
      "Could not read tags from playerui-swift-package.",
      "Check that you can reach it with git, over https or SSH.",
    );
  }
  // Fail now instead of after the build if the push would be refused.
  const pushAccess = `api repos/${SWIFT_PACKAGE_SLUG} --jq .permissions.push`;
  if (publish && gh(pushAccess) !== "true") {
    fail(`Your GitHub account cannot push to ${SWIFT_PACKAGE_SLUG}.`);
  }
  // Publishing creates a tag, so an existing tag means it is already out.
  if (publish && tags.includes(releaseVersion)) {
    fail(
      `Tag ${releaseVersion} already exists in playerui-swift-package.`,
      "Nothing to publish.",
    );
  }

  const isStable = type === "stable";
  const branch = chooseBranch(releaseVersion, tags);
  console.log(`Version: ${releaseVersion} (${type})`);
  console.log(`Branch in playerui-swift-package: ${branch}`);
  console.log(
    `Source commit: ${capture("git", ["rev-parse", "--short", "HEAD"])}`,
  );

  let sourceNotes;
  if (publish && isStable) {
    try {
      sourceNotes = releaseNotes(SOURCE_SLUG, releaseVersion);
    } catch {
      fail(
        `Could not read release ${releaseVersion} from ${SOURCE_SLUG}.`,
        "Run `gh auth login` if gh is not signed in. If it is, finish the web",
        "and Android release first. The iOS release copies its notes from it.",
      );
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
    console.log("Build finished. Nothing was published.");
    console.log("Run again with --publish to push.");
    return;
  }

  if (isStable && branch !== "main") {
    await publishStableToOwnBranch(releaseVersion, sourceNotes);
  } else {
    // The target CI runs, from rules_player. It handles main and prerelease
    // branches.
    bazel("run", "--config=release", "//:ios_publish");
    if (isStable) markReleaseAsManual(releaseVersion);
  }
  console.log(`Published ${releaseVersion}.`);
}

const args = parseArgs(process.argv.slice(2));
if (!args.type) fail(USAGE);
await release(args);
