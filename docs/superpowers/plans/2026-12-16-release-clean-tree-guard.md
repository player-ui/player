# Release Clean-Tree Guard Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Fail PR builds and releases early when the git tree is dirty, and make Bazel lockfile drift a hard error in CI only.

**Architecture:** One shell script (`scripts/check-clean-tree.sh`) wraps `git status --porcelain`. It is called at the end of the CircleCI `build` job and inside the `auto_shipit` command right before `auto shipit`. `.bazelrc` gets `--lockfile_mode=error` on `ci-base` only.

**Tech Stack:** bash, CircleCI config, Bazel `.bazelrc`.

**Spec:** `docs/superpowers/specs/2026-12-16-release-clean-tree-guard-design.md`

## Global Constraints

- `--lockfile_mode=error` goes on `common:ci-base` only. Default/local config must still let bazel update `MODULE.bazel.lock`.
- Release check runs after `pnpm install --frozen-lockfile` and immediately before `auto shipit`.
- PR check lives only in the `build` job, after its bazel build and before `persist_to_workspace`. Not in test, bench, or other jobs.
- Clean check uses `git status --porcelain` (respects `.gitignore`; `.bazelrc.local` is ignored).
- Commits: one line, no co-author trailer.
- No change to `scripts/release.sh`, auto plugins, or release idempotency.

## Review Focus

- Untracked new file (not just modified) must fail the check.
- Gitignored file must not fail the check.
- Failure output must name the offending files.
- Script must run from any cwd inside the repo (CircleCI working dir is `~/player`).
- Check placement in `auto_shipit` must be after `pnpm install` and before `auto shipit` (a misplaced step silently defeats the purpose).

---

## Setup (before Task 1; per user instructions)

- [ ] **Step 1:** `git checkout main && git pull --ff-only origin main`. Confirm up to date.
- [ ] **Step 2:** Propose a branch name to the user (no ticket number, no prefix, simple, e.g. `release-clean-tree-check`) and wait for confirmation.
- [ ] **Step 3:** Create the worktree with new branch from main using `EnterWorktree` with `name` (so the session moves into it).
- [ ] **Step 4:** Copy the untracked `docs/superpowers/` (spec + this plan) from the main checkout into the worktree so they are committed with the work.

## Task 1: `scripts/check-clean-tree.sh` with test

**Files:**

- Create: `scripts/check-clean-tree.sh` (executable)
- Create: `scripts/check-clean-tree.test.sh` (executable)

**Interfaces:**

- Produces: `scripts/check-clean-tree.sh` — no args; exit 0 if `git status --porcelain` is empty, else prints dirty files to stderr and exits 1. Works from any cwd in the repo (cd to `git rev-parse --show-toplevel`).

- [ ] **Step 1: Write failing test** `scripts/check-clean-tree.test.sh`. Creates a temp git repo (`mktemp -d`, with a `.gitignore` containing `ignored.txt`, one committed file), copies in the script, and asserts via exit code and stderr:
  - `test_clean_tree_passes`: exit 0.
  - `test_modified_tracked_file_fails_and_names_file`: edit tracked file → exit 1, stderr contains its name.
  - `test_untracked_file_fails`: new `new.txt` → exit 1, stderr contains `new.txt`.
  - `test_ignored_file_passes`: create `ignored.txt` → exit 0.
  - `test_runs_from_subdirectory`: dirty file, run script from a subdir → exit 1.
    Test script exits non-zero if any case fails and prints PASS/FAIL per case.
- [ ] **Step 2:** Run `bash scripts/check-clean-tree.test.sh`. Expected: FAIL (script missing).
- [ ] **Step 3:** Implement `scripts/check-clean-tree.sh` (`set -euo pipefail`). Failure message lists `git status --porcelain` output and hints: commit regenerated files such as `MODULE.bazel.lock`, `maven-lock.json`, `pnpm-lock.yaml`.
- [ ] **Step 4:** Run `bash scripts/check-clean-tree.test.sh`. Expected: all PASS.
- [ ] **Step 5:** Commit, e.g. `git commit -m "Add check-clean-tree script"` (add spec/plan docs in this commit or a separate one-line commit).

## Task 2: CircleCI wiring

**Files:**

- Modify: `.circleci/config.yml` — `auto_shipit` command (~line 74-78) and `build` job (~line 135-146).

**Interfaces:**

- Consumes: `./scripts/check-clean-tree.sh` from Task 1.

- [ ] **Step 1:** In `build` job, add a step `run: ./scripts/check-clean-tree.sh` (name it "Check working tree is clean") after the `bazel build` step and before `persist_to_workspace`.
- [ ] **Step 2:** In `auto_shipit`'s run command, insert `./scripts/check-clean-tree.sh` between the `pnpm install --frozen-lockfile` line and the `auto shipit` line, same `run` block.
- [ ] **Step 3:** Validate config: `circleci config validate .circleci/config.yml` (if CLI missing, parse with `python3 -c "import yaml,sys;yaml.safe_load(open('.circleci/config.yml'))"` and say so).
- [ ] **Step 4:** Confirm order by `grep -n "pnpm@10.18.1\|check-clean-tree\|auto shipit" .circleci/config.yml`: install < check < shipit; and the `build` job step sits before `persist_to_workspace`.
- [ ] **Step 5:** Commit, one line, e.g. `Run clean tree check in build and before auto shipit`.

## Task 3: Bazel lockfile mode in CI

**Files:**

- Modify: `.bazelrc` — after the `common:ci-base` lines (~line 64-72).

- [ ] **Step 1:** Add `common:ci-base --lockfile_mode=error` with a one-line comment (CI must not silently update lockfiles; local builds may).
- [ ] **Step 2:** Verify local unaffected: `bazel build --nobuild //core/player:all` (or any cheap target) with no config succeeds and leaves `git status` clean.
- [ ] **Step 3:** Verify CI configs apply it: run `bazel build --config=release --nobuild <target> --announce_rc 2>&1 | grep lockfile_mode`. Expected: shows `--lockfile_mode=error`. Repeat with `--config=ci`. (Run without `--config` and expect no match.)
- [ ] **Step 4:** Commit, one line, e.g. `Error on lockfile drift in CI bazel configs`.

## Finish

- [ ] **Step 1:** Run `bash scripts/check-clean-tree.test.sh` again; run lint/format if present (`pnpm exec prettier --check` not needed for shell/yaml unless `.lintstagedrc.cjs` covers them — check).
- [ ] **Step 2:** Run an agent review of the full diff (code-review skill). Re-loop on any actionable feedback.
- [ ] **Step 3:** Push branch and open a **draft** PR (`gh pr create --draft`) with a short summary; no commit co-author lines. Note in the PR: the `lockfile_mode=error` Linux/mac risk, and ask to verify via the PR's CI run.
- [ ] **Step 4:** Share the PR link with the user.

## Self-Review

- Spec coverage: bazelrc (Task 3), script (Task 1), build job (Task 2.1), auto_shipit after install (Task 2.2), local unaffected (Task 3.2). Covered.
- Risk from spec (Linux/mac lock entries): validated only by the PR's CI run; documented in PR.
