#!/usr/bin/env node
//
// Publishes iOS by hand, for when the "iOS Publish" step in .circleci/config.yml 
// failed or was skipped after the web and Android release. Run it without 
// arguments for usage.
//
// For safety, the manual release is designed to be completely undoable and will
// not overwrite existing releases.
//
// Unlike CI, this script never pushes to main and never force-pushes. Each version
// goes to a new branch in playerui-swift-package named for the version, such as
// 1.5.1-next.2, or with "-manual" added for stable versions, such as 1.5.1-manual.
// It fails if that branch or the tag already exists.
//
// The commit and tag are authored as your GitHub account, using its public name
// and noreply email.
/* eslint-disable no-undef */
import { spawnSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import {
  SOURCE_SLUG,
  branchName,
  checkCanPublish,
  confirmIfNewest,
  publishVersion,
  readSourceNotes,
  remoteRefs,
  undoSteps,
} from "./github-helpers.mjs";
import { capture, fail } from "./shell-helpers.mjs";

const VERSION_FILE = "VERSION";

const USAGE = `Release iOS by hand, for when the "iOS Publish" CI step failed or was skipped.

Usage:
  node scripts/ios-manual/publish.mjs --version <version> [--publish]

  --version   The target version to publish to iOS. Its format decides the kind
              of release: 1.4.0 is stable, 1.4.1-next.1 is next, and
              1.4.1--canary.987.12345 is canary.
  --publish   Push to playerui-swift-package. Without it, only build the zip.`;

// CI publishes canaries with either one or two dashes before "canary".
const VERSION_PATTERNS = {
  stable: /^\d+\.\d+\.\d+$/,
  next: /^\d+\.\d+\.\d+-next\.\d+$/,
  canary: /^\d+\.\d+\.\d+-{1,2}canary[0-9A-Za-z.-]*$/,
};

async function release({ version, publish }) {
  if (!version) fail("--version is required.", "", USAGE);
  const type = Object.keys(VERSION_PATTERNS).find((kind) =>
    VERSION_PATTERNS[kind].test(version),
  );
  if (!type) {
    fail(
      `"${version}" is not a stable, next or canary version.`,
      "Examples: 1.4.0, 1.4.1-next.1, 1.4.1--canary.987.12345",
    );
  }
  if (process.platform !== "darwin") {
    fail("The iOS package must be built on macOS.");
  }

  // The build, VERSION and bazel-bin are all relative to the repo root.
  process.chdir(resolve(import.meta.dirname, "../.."));

  // The build stamps the version from VERSION, which is restored on exit.
  const originalVersion = await readFile(VERSION_FILE, "utf8");
  const isStable = type === "stable";

  // Uncommitted changes would ship in the zip.
  if (capture("git", ["status", "--porcelain", "--untracked-files=no"])) {
    fail("Tracked files have uncommitted changes. Commit or stash them first.");
  }

  let refs;
  try {
    refs = remoteRefs();
  } catch {
    fail(
      "Could not read tags from playerui-swift-package.",
      "Check that you can reach it with git.",
    );
  }
  if (publish) checkCanPublish(version, isStable, refs);

  console.log(`Version: ${version} (${type})`);
  const branch = branchName(version, isStable);
  console.log(`Branch in playerui-swift-package: ${branch}`);
  console.log(
    `Source commit: ${capture("git", ["rev-parse", "--short", "HEAD"])}`,
  );

  // Only stable versions get a GitHub Release, so only they copy its notes.
  if (publish && isStable) await confirmIfNewest(version, refs);
  const sourceNotes =
    publish && isStable ? await readSourceNotes(version) : undefined;
  const missingSource = publish && isStable && sourceNotes === undefined;

  // Put VERSION back on every exit, including fail() and Ctrl-C, so the tree
  // stays clean.
  process.on("exit", () => writeFileSync(VERSION_FILE, originalVersion));
  for (const signal of ["SIGINT", "SIGTERM"]) {
    process.on(signal, () => process.exit(1));
  }

  writeFileSync(VERSION_FILE, version);
  bazel("build", "--config=release", "//:PlayerUI_SPM");
  if (!publish) {
    console.log(
      "Build finished. Nothing was published. Run again with --publish to push.",
    );
    return;
  }

  await publishVersion(version, isStable, sourceNotes);
  console.log(
    `\n 🚀 Published ${version} to the ${branch} branch. To undo, delete ${undoSteps(version, isStable)} in playerui-swift-package.`,
  );
  if (missingSource) {
    console.warn(
      `WARNING: ${SOURCE_SLUG} has no release ${version}. If you did not mean to publish this version, undo it as described above.`,
    );
  }
}

function bazel(...bazelArgs) {
  const { status } = spawnSync("bazel", bazelArgs, { stdio: "inherit" });
  if (status !== 0) fail(`bazel ${bazelArgs.join(" ")} failed`);
}

function parseArgs(argv) {
  const args = { publish: false };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--publish") args.publish = true;
    else if (arg === "--version") args.version = argv[++i];
    else fail(`Unknown argument: ${arg}`, "", USAGE);
  }
  return args;
}

const args = parseArgs(process.argv.slice(2));
if (!args.version) fail(USAGE);
await release(args);
