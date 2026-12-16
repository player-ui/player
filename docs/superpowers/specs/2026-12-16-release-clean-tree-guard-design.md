# Release clean-tree guard (short design)

## Intent

Releases fail midway when the working tree is dirty (typically uncommitted lockfile
changes). Partial publishes then break later releases even after the lockfile is fixed.
Fail early instead: at PR time, and before the release publishes anything.

## Goals

- PR build fails if tree is dirty after building, naming the files to commit.
- Release job fails right before `auto shipit` (so before any publish) if tree is dirty,
  including dirt from `pnpm install` postinstall scripts.
- Bazel lockfile drift is a hard error in CI configs only.

## Non-goals / anti-goals

- No change to local dev: `bazel` locally may still update `MODULE.bazel.lock`.
- Not making the release resumable/idempotent (separate follow-up).
- Not patching individual auto plugins further.
- Must not turn legit file writers (`bench_js`, `.bazelrc.local`) into failures.

## Approaches considered

- A: PR dirty-check + pre-release dirty-check. (chosen)
- B: A + run `--config=release` on PRs. Only if PR/release configs diverge. Deferred.
- C: `--lockfile_mode=error` in CI. (chosen, with A)
- D: Resumable release. Separate follow-up.

## Design

1. `.bazelrc`: add `common:ci-base --lockfile_mode=error`. `ci`, `ci-mac`,
   `ci-benchmark`, and `release` all inherit `ci-base`, so all CI + release builds get it.
   No change to default/local config.
2. New `scripts/check-clean-tree.sh`: runs `git status --porcelain` (respects
   .gitignore); on output, prints the files, a hint ("commit regenerated lockfiles:
   MODULE.bazel.lock, maven-lock.json, pnpm-lock.yaml"), exits 1.
3. PR/main `build` job: run the script as the last step, after all builds in that job.
   Not added to test/bench/other jobs.
4. `auto_shipit` command: run the script after `pnpm install --frozen-lockfile` and
   immediately before `auto shipit`, so postinstall side effects that generate tracked
   files are also caught. Covers `release` job and `maybe_release`.

## Risks / calls for builder

- `lockfile_mode=error` fails if CI platform needs lock entries not present
  (e.g. Linux vs mac extension entries). Verify with a CI run on a branch; if it
  trips, fall back to relying on the git check for that file.
- `maven-lock.json` is rules_jvm_external, not covered by `lockfile_mode`; the git
  check covers it.
- `.bazelbsp/` and `.python_version` are untracked and not gitignored locally; CI
  checkouts don't have them. Script can't be run meaningfully locally without them
  ignored. Builder call: leave as is.
- `pnpm install --frozen-lockfile` already guards pnpm drift in release.
