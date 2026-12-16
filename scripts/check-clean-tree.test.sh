#!/usr/bin/env bash
# Tests for scripts/check-clean-tree.sh. Run: bash scripts/check-clean-tree.test.sh

set -u -o pipefail

SCRIPT_SRC="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)/check-clean-tree.sh"
FAILURES=0
TMP_ROOT=$(mktemp -d)
trap 'rm -rf "$TMP_ROOT"' EXIT

# Creates a fresh repo with one committed file and an ignored pattern; echoes its path.
new_repo() {
  local dir
  dir=$(mktemp -d "$TMP_ROOT/repo.XXXXXX")
  git -C "$dir" init -q
  git -C "$dir" config user.email "test@example.com"
  git -C "$dir" config user.name "test"
  mkdir -p "$dir/scripts" "$dir/sub"
  cp "$SCRIPT_SRC" "$dir/scripts/check-clean-tree.sh"
  echo "ignored.txt" > "$dir/.gitignore"
  echo "tracked" > "$dir/tracked.txt"
  git -C "$dir" add -A
  git -C "$dir" commit -q -m "init"
  echo "$dir"
}

# run_check <repo> [cwd-relative-to-repo]; sets STATUS and STDERR.
run_check() {
  local repo=$1 cwd=${2:-.}
  STDERR=$(cd "$repo/$cwd" && bash "$repo/scripts/check-clean-tree.sh" 2>&1 >/dev/null)
  STATUS=$?
}

assert() {
  local name=$1 cond=$2
  if eval "$cond"; then
    echo "PASS: $name"
  else
    echo "FAIL: $name (status=$STATUS stderr=$STDERR)"
    FAILURES=$((FAILURES + 1))
  fi
}

test_clean_tree_passes() {
  local repo; repo=$(new_repo)
  run_check "$repo"
  assert "clean tree passes" '[ "$STATUS" -eq 0 ]'
}

test_modified_tracked_file_fails_and_names_file() {
  local repo; repo=$(new_repo)
  echo "changed" >> "$repo/tracked.txt"
  run_check "$repo"
  assert "modified tracked file fails" '[ "$STATUS" -eq 1 ]'
  assert "modified tracked file is named" '[[ "$STDERR" == *tracked.txt* ]]'
}

test_untracked_file_fails() {
  local repo; repo=$(new_repo)
  echo "x" > "$repo/new.txt"
  run_check "$repo"
  assert "untracked file fails" '[ "$STATUS" -eq 1 ]'
  assert "untracked file is named" '[[ "$STDERR" == *new.txt* ]]'
}

test_untracked_file_fails_even_if_git_config_hides_untracked() {
  local repo; repo=$(new_repo)
  git -C "$repo" config status.showUntrackedFiles no
  echo "x" > "$repo/new.txt"
  run_check "$repo"
  assert "untracked file fails when status.showUntrackedFiles=no" '[ "$STATUS" -eq 1 ]'
}

test_ignored_file_passes() {
  local repo; repo=$(new_repo)
  echo "x" > "$repo/ignored.txt"
  run_check "$repo"
  assert "ignored file passes" '[ "$STATUS" -eq 0 ]'
}

test_runs_from_subdirectory() {
  local repo; repo=$(new_repo)
  echo "changed" >> "$repo/tracked.txt"
  run_check "$repo" sub
  assert "dirty tree fails from subdirectory" '[ "$STATUS" -eq 1 ]'
}

test_clean_tree_passes
test_modified_tracked_file_fails_and_names_file
test_untracked_file_fails
test_untracked_file_fails_even_if_git_config_hides_untracked
test_ignored_file_passes
test_runs_from_subdirectory

if [ "$FAILURES" -ne 0 ]; then
  echo "$FAILURES assertion(s) failed"
  exit 1
fi
echo "All passed"
