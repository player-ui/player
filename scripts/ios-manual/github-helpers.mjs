// What publish.mjs needs from playerui-swift-package and GitHub: reading its
// tags and branches, checking access, asking before a version becomes the
// newest, pushing a new branch and creating the GitHub Release.
import { execFileSync } from "node:child_process";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import {
  capture,
  confirm,
  errorText,
  fail,
  gh,
  warnBanner,
} from "./shell-helpers.mjs";

export const SOURCE_SLUG = "player-ui/player";
const SWIFT_PACKAGE_SLUG = "player-ui/playerui-swift-package";
const SWIFT_PACKAGE_REPO = `https://github.com/${SWIFT_PACKAGE_SLUG}.git`;
const MANUAL_NOTE =
  "This release was published manually with `scripts/ios-manual/publish.mjs`.";

// A plain release version. Tags also include prereleases and canaries.
const STABLE_VERSION = /^\d+\.\d+\.\d+$/;

const SIGN_IN_STEPS = [
  "Sign in with your browser, so git and gh share one login that can push:",
  "  gh auth login --hostname github.com --git-protocol https --web",
  "  gh auth setup-git",
  "Approve SSO for the player-ui organization if the page asks.",
];

// Every tag and branch name in playerui-swift-package. Tags include the "^{}"
// entries git adds for annotated tags.
export function remoteRefs() {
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

// CI already names a branch for the version before the dash, such as 1.6.1 for
// 1.6.1-next.0, and publishes stable versions to main. A stable version branch
// gets a "-manual" suffix so it never collides with those.
export const branchName = (version, isStable) =>
  isStable ? `${version}-manual` : version;

// What to delete in playerui-swift-package to undo a publish of this version.
export const undoSteps = (version, isStable) =>
  [
    `the ${version} tag`,
    `the ${branchName(version, isStable)} branch`,
    ...(isStable ? ["the GitHub Release"] : []),
  ].join(", ");

// Stops before the build if the publish could not finish, or if the tag or
// branch is taken. Never reuse either, so a publish can always be undone by
// deleting them.
export function checkCanPublish(version, isStable, refs) {
  const branch = branchName(version, isStable);
  // gh creates the GitHub Release, so it has to be signed in too.
  try {
    gh("auth status");
  } catch (error) {
    fail("gh is not signed in.", ...SIGN_IN_STEPS, "", errorText(error));
  }

  if (refs.tags.includes(version)) {
    fail(
      `Tag ${version} already exists in playerui-swift-package.`,
      "Nothing to publish.",
    );
  }
  if (refs.branches.includes(branch)) {
    fail(
      `Branch ${branch} already exists in playerui-swift-package.`,
      "Delete it first if it is a leftover from a failed publish.",
    );
  }

  // A dry run still asks the server for write access, and it uses the same
  // credentials as the real push. The repo's API permissions would not do:
  // they show the role of your account, not what your token or login can do.
  try {
    capture("git", [
      "push",
      "--dry-run",
      SWIFT_PACKAGE_REPO,
      `HEAD:refs/heads/${branch}`,
    ]);
  } catch (error) {
    const reason = errorText(error);
    if (!/403|denied|authenticat|credentials|could not read/i.test(reason)) {
      fail("The test push to playerui-swift-package was refused.", reason);
    }
    fail(
      `Git cannot push to ${SWIFT_PACKAGE_SLUG}. A fine-grained token is`,
      "usually the cause, since it needs this repo granted to it. If your login",
      "has no write access, ask an owner of the repo for it.",
      "",
      ...SIGN_IN_STEPS,
      "",
      reason,
    );
  }
}

// Returns the notes of the matching release in player-ui/player, or undefined
// if there is none. A missing release is allowed, since the iOS release can go
// out first, but it is usually a mistake, so the user has to confirm it.
export async function readSourceNotes(version) {
  try {
    return gh(
      `release view ${version} --repo ${SOURCE_SLUG} --json body --jq .body`,
    );
  } catch (error) {
    const reason = errorText(error);
    if (!/release not found/i.test(reason)) {
      fail(`Could not read release ${version} from ${SOURCE_SLUG}.`, reason);
    }
  }

  warnBanner(
    `WARNING: no release ${version} found in ${SOURCE_SLUG}.`,
    "The web and Android release for this version has not been made, or",
    "this is the wrong version. Publishing anyway creates a stable tag,",
    "branch and GitHub Release with no copied release notes.",
  );
  if (!(await confirm(`Publish ${version} anyway? [y/N] `))) {
    fail("Cancelled. Nothing was published.");
  }
}

// Swift Package Manager picks the highest stable tag, so a version above all
// existing ones is what apps with a normal version range get next. Fixing an
// old release should not do that, so make the user confirm it.
export async function confirmIfNewest(version, refs) {
  const newest = refs.tags
    .filter((tag) => STABLE_VERSION.test(tag))
    .reduce((a, b) => (isHigher(b, a) ? b : a), "0.0.0");
  if (!isHigher(version, newest)) return;

  warnBanner(
    `WARNING: ${version} is higher than the newest stable version, ${newest}.`,
    "Apps with a normal version range will start getting it. The GitHub",
    "Release is not marked Latest, but that does not stop this.",
  );
  if (!(await confirm(`Publish ${version} as the newest version? [y/N] `))) {
    fail("Cancelled. Nothing was published.");
  }
}

// True if version is higher than other. Both are plain X.Y.Z versions.
function isHigher(version, other) {
  const a = version.split(".").map(Number);
  const b = other.split(".").map(Number);
  const i = a.findIndex((part, index) => part !== b[index]);
  return i !== -1 && a[i] > b[i];
}

// Pushes the built zip to a new branch and, for stable versions, creates the
// GitHub Release. The push comes first, so a failure after it leaves a public
// branch and tag. sourceNotes is undefined when player-ui/player has no
// matching release.
export async function publishVersion(version, isStable, sourceNotes) {
  try {
    await pushToNewBranch(version, branchName(version, isStable));
    if (isStable) createGithubRelease(version, sourceNotes);
  } catch (error) {
    fail(
      "Publishing failed, and part of it may already be public.",
      `Delete these in playerui-swift-package if they exist: ${undoSteps(version, isStable)}.`,
      "",
      errorText(error),
    );
  }
}

// Same steps as rules_player's unzip_and_tag.sh, which CI runs, except it
// pushes a new branch instead of main and never force-pushes.
async function pushToNewBranch(version, branch) {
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

  const dir = await mkdtemp(join(tmpdir(), "ios-publish-"));
  const run = (cmd, ...args) =>
    execFileSync(cmd, args, { cwd: dir, stdio: "inherit" });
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
}

// Created with --latest=false so a manual publish never becomes the latest
// release. When there are no source notes, the body says so instead of linking
// to a release that does not exist.
function createGithubRelease(version, sourceNotes) {
  const sourceUrl = `https://github.com/${SOURCE_SLUG}`;
  const header = `This release is autogenerated from [github.com/${SOURCE_SLUG}](${sourceUrl}).`;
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
