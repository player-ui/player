#!/usr/bin/env bash
# Fails if the git working tree has any uncommitted or untracked (non-ignored) changes.
# Used in CI so a missing lockfile commit fails the PR build, or stops a release before
# anything is published, instead of failing partway through.

set -euo pipefail

cd "$(git rev-parse --show-toplevel)"

# --untracked-files=normal so a user/CI git config of status.showUntrackedFiles=no cannot hide new files.
dirty=$(git status --porcelain --untracked-files=normal)

if [ -n "$dirty" ]; then
  {
    echo "Working tree is not clean. Uncommitted changes:"
    echo "$dirty"
    echo
    echo "Commit any regenerated files (e.g. MODULE.bazel.lock, maven-lock.json, pnpm-lock.yaml)."
  } >&2
  exit 1
fi
