#!/usr/bin/env node
//
// Publishes iOS by hand, for when the "iOS Publish" step in
// .circleci/config.yml failed or was skipped after the web and Android release.
// Run it without arguments for usage.
//
// What it does, in order:
// 1. Checks the type and version match (stable is X.Y.Z only, so a next or
//    canary version can never be published as stable), the tracked files are
//    clean, and (with --publish) the tag does not already exist in
//    playerui-swift-package.
// 2. For a stable --publish, checks gh is signed in and the release for the
//    version exists in player-ui/player. The iOS release copies its notes from it.
// 3. Writes the version to VERSION. The release build stamps its version from
//    that file (scripts/workspace-status.sh). The original is restored on exit.
// 4. Picks the branch in playerui-swift-package. A prerelease goes to a branch
//    named for the part before the dash, so 1.5.0-next.1 goes to 1.5.0. A stable
//    version newer than main goes to main. An older stable version goes to a
//    branch named for the version, so fixing an old release never rewinds main.
// 5. Without --publish, builds //:PlayerUI_SPM, the same zip release.sh builds.
//    With --publish, runs //:ios_publish, the same target CI runs. That target
//    comes from rules_player (ios/private/unzip_and_tag.sh). It clones
//    playerui-swift-package, replaces everything except LICENSE with the zip,
//    commits, tags and force-pushes the branch. Only stable gets a GitHub
//    Release, with notes copied from the source release.
//    rules_player cannot pick a branch for an older stable version, so that
//    case repeats its steps in publishStableToOwnBranch instead.
// 6. For stable, adds a line to the release notes saying it was published manually.
//
// Unlike CI, this uses your git identity, so the commit in
// playerui-swift-package is authored by you.
/* eslint-disable no-undef */
import { execFileSync, spawnSync } from "node:child_process";
import { mkdtemp, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

const VERSION_FILE = "./VERSION";
const SWIFT_PACKAGE_REPO =
  "git@github.com:player-ui/playerui-swift-package.git";
const SWIFT_PACKAGE_SLUG = "player-ui/playerui-swift-package";
const SOURCE_SLUG = "player-ui/player";
const MANUAL_NOTE =
  "This release was published manually with `scripts/ios-publish.js`.";

const USAGE = `Release iOS by hand at a target version, for when the "iOS Publish" step in
.circleci/config.yml failed or was skipped after the web and Android release.

Usage:
  node scripts/ios-publish.js --type <canary|next|stable> [--version <version>] [--publish]

  --type      Kind of release. Decides which version formats are accepted.
  --version   The target version to publish to iOS, such as 1.4.1-next.1.
              Optional for stable, which uses the VERSION file.
  --publish   Push to playerui-swift-package. Without it, only build the zip.
`;

const STABLE_VERSION = /^\d+\.\d+\.\d+$/;

const VERSION_PATTERNS = {
  stable: STABLE_VERSION,
  next: /^\d+\.\d+\.\d+-next\.\d+$/,
  canary: /^\d+\.\d+\.\d+-canary[0-9A-Za-z.-]*$/,
};

function fail(message) {
  console.error(message);
  process.exit(1);
}

function parseArgs(argv) {
  const args = { publish: false };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--publish") args.publish = true;
    else if (arg === "--type") args.type = argv[++i];
    else if (arg === "--version") args.version = argv[++i];
    else fail(`Unknown argument: ${arg}\n\n${USAGE}`);
  }
  return args;
}

function bazel(...bazelArgs) {
  const { status } = spawnSync("bazel", bazelArgs, { stdio: "inherit" });
  if (status !== 0) fail(`bazel ${bazelArgs.join(" ")} failed`);
}

function gh(args, input) {
  return execFileSync("gh", args, { encoding: "utf8", input }).trim();
}

// Only stable versions get a GitHub Release. The publish step skips
// prereleases, so there is nothing to check or edit for them.
function checkStableReleasePrerequisites(version) {
  try {
    gh(["auth", "status"]);
  } catch {
    fail(
      "gh is not signed in. Run `gh auth login` to publish a stable version.",
    );
  }
  try {
    gh(["release", "view", version, "--repo", SOURCE_SLUG]);
  } catch {
    fail(
      `No release ${version} in ${SOURCE_SLUG}. The iOS release copies its notes from it, so finish the web and Android release first.`,
    );
  }
}

// The publish step copies the notes from the source release. Keep them and
// add a line saying this release was made by hand.
function markReleaseAsManual(version) {
  const body = gh([
    "release",
    "view",
    version,
    "--repo",
    SWIFT_PACKAGE_SLUG,
    "--json",
    "body",
    "--jq",
    ".body",
  ]);
  if (body.includes(MANUAL_NOTE)) return;
  gh(
    [
      "release",
      "edit",
      version,
      "--repo",
      SWIFT_PACKAGE_SLUG,
      "--notes-file",
      "-",
    ],
    `${body}\n\n${MANUAL_NOTE}\n`,
  );
}

function compareVersions(a, b) {
  const [pa, pb] = [a, b].map((v) => v.split(".").map(Number));
  return pa[0] - pb[0] || pa[1] - pb[1] || pa[2] - pb[2];
}

// A stable version newer than main goes to main. Anything older goes to its
// own branch so it cannot rewind main. Stable versions are tagged only on
// main or on their own branch, and a newer one always goes to main, so the
// highest stable tag is the version on main.
function stableBranch(version) {
  const tags = execFileSync(
    "git",
    ["ls-remote", "--tags", SWIFT_PACKAGE_REPO],
    {
      encoding: "utf8",
    },
  )
    .split("\n")
    .map((line) => line.split("refs/tags/")[1])
    .filter((tag) => tag && STABLE_VERSION.test(tag))
    .sort(compareVersions);
  const onMain = tags.at(-1);
  return !onMain || compareVersions(version, onMain) > 0 ? "main" : version;
}

// Same steps as rules_player's unzip_and_tag.sh, which only knows main and
// prerelease branches. The release is created with --latest=false so an old
// version does not become the latest release of playerui-swift-package.
async function publishStableToOwnBranch(version) {
  bazel("build", "--config=release", "//:PlayerUI_SPM");
  const zip = join(
    execFileSync("bazel", ["info", "--config=release", "bazel-bin"], {
      encoding: "utf8",
    }).trim(),
    "PlayerUI_SPM.zip",
  );

  const dir = await mkdtemp(join(tmpdir(), "ios-publish-"));
  const git = (...gitArgs) =>
    execFileSync("git", gitArgs, { cwd: dir, stdio: "inherit" });
  try {
    execFileSync("git", ["clone", SWIFT_PACKAGE_REPO, dir], {
      stdio: "inherit",
    });
    git("checkout", "-b", version);
    for (const entry of await readdir(dir)) {
      if (entry !== ".git" && entry !== "LICENSE") {
        await rm(join(dir, entry), { recursive: true, force: true });
      }
    }
    execFileSync("unzip", ["-oq", zip, "-d", dir]);
    git("add", ".");
    git("commit", "-m", `Version ${version}`);
    git("tag", "-a", version, "-m", `Version ${version}`);
    git(
      "push",
      "-f",
      "--follow-tags",
      "origin",
      `refs/heads/${version}:refs/heads/${version}`,
    );
  } finally {
    await rm(dir, { recursive: true, force: true });
  }

  const sourceUrl = `https://github.com/${SOURCE_SLUG}`;
  const sourceNotes = gh([
    "release",
    "view",
    version,
    "--repo",
    SOURCE_SLUG,
    "--json",
    "body",
    "--jq",
    ".body",
  ]);
  gh(
    [
      "release",
      "create",
      version,
      "--repo",
      SWIFT_PACKAGE_SLUG,
      "--title",
      version,
      "--latest=false",
      "--notes-file",
      "-",
    ],
    `This release is autogenerated from [github.com/${SOURCE_SLUG}](${sourceUrl}). Source release: ${sourceUrl}/releases/tag/${version}\n\n${sourceNotes}\n\n${MANUAL_NOTE}\n`,
  );
}

async function release({ type, version, publish }) {
  if (!VERSION_PATTERNS[type])
    fail(`--type must be canary, next or stable.\n\n${USAGE}`);
  if (process.platform !== "darwin")
    fail("The iOS package must be built on macOS.");

  // The build stamps the version from VERSION, and the stable commit already has it.
  const originalVersion = await readFile(VERSION_FILE, "utf8");
  const releaseVersion =
    version ?? (type === "stable" ? originalVersion.trim() : undefined);
  if (!releaseVersion) fail(`--version is required for ${type}.`);
  if (!VERSION_PATTERNS[type].test(releaseVersion)) {
    fail(`"${releaseVersion}" is not a valid ${type} version.`);
  }

  // The zip holds whatever is checked out, so it has to match the version.
  if (
    execFileSync("git", ["status", "--porcelain", "--untracked-files=no"], {
      encoding: "utf8",
    }).trim()
  ) {
    fail("Tracked files have uncommitted changes. Commit or stash them first.");
  }

  const isStable = type === "stable";

  // Prereleases go to a branch named for the part before the dash. Stable goes
  // to main, or to its own branch when it is older than what is on main.
  let branch = releaseVersion.split("-")[0];
  if (isStable) {
    try {
      branch = stableBranch(releaseVersion);
    } catch {
      if (publish) fail("Could not read tags from playerui-swift-package.");
      branch = undefined;
    }
  }
  console.log(
    branch
      ? `Version ${releaseVersion} (${type}) goes to the "${branch}" branch of playerui-swift-package.`
      : `Version ${releaseVersion} (${type}): could not reach playerui-swift-package to pick the branch.`,
  );
  console.log(
    `Source commit: ${execFileSync("git", ["rev-parse", "--short", "HEAD"], { encoding: "utf8" }).trim()}`,
  );

  // The publish step creates a tag, so an existing tag means this version is already out.
  if (publish) {
    const tags = execFileSync(
      "git",
      [
        "ls-remote",
        "--tags",
        SWIFT_PACKAGE_REPO,
        `refs/tags/${releaseVersion}`,
      ],
      { encoding: "utf8" },
    );
    if (tags.trim())
      fail(
        `Tag ${releaseVersion} already exists in playerui-swift-package. Nothing to publish.`,
      );
  }

  if (publish && isStable) checkStableReleasePrerequisites(releaseVersion);

  try {
    await writeFile(VERSION_FILE, releaseVersion);
    if (publish) {
      if (isStable && branch !== "main") {
        await publishStableToOwnBranch(releaseVersion);
      } else {
        bazel("run", "--config=release", "//:ios_publish");
        if (isStable) markReleaseAsManual(releaseVersion);
      }
      console.log(`Published ${releaseVersion}.`);
    } else {
      bazel("build", "--config=release", "//:PlayerUI_SPM");
      console.log(
        "Build finished. Nothing was published. Run again with --publish to push.",
      );
    }
  } finally {
    // Leave the tree clean even if the build fails.
    await writeFile(VERSION_FILE, originalVersion);
  }
}

const args = parseArgs(process.argv.slice(2));
if (!args.type) fail(USAGE);
await release(args);
