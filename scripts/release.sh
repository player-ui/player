#!/usr/bin/env bash
# See https://github.com/bazelbuild/rules_nodejs/blob/stable/scripts/publish_release.sh 

set -u -o pipefail



# Called by auto -- `release` for normal releases or `snapshot` for canary/next.
readonly RELEASE_TYPE=${1:-snapshot}
readonly CURRENT_BRANCH=`git symbolic-ref --short HEAD`

NPM_TAG=canary
if [ "$RELEASE_TYPE" == "next" ] && [ "$CURRENT_BRANCH" == "main" ]; then
  NPM_TAG=next
elif [ "$RELEASE_TYPE" == "release" ] && [ "$CURRENT_BRANCH" == "main" ]; then
  NPM_TAG=latest
elif [ "$CURRENT_BRANCH" == "version-2" ]; then
  NPM_TAG=next-major
fi

# NPM Prepublish
echo "Publishing NPM Packages using tag: ${NPM_TAG} from release type: ${RELEASE_TYPE} on branch: ${CURRENT_BRANCH}"
readonly PKG_NPM_LABELS=`bazel query --output=label 'kind("npm_package rule", //...) - attr("tags", "\[.*do-not-publish.*\]", //...)'`

bazel build --config=release $PKG_NPM_LABELS

# iOS: compile the ios-only files for release into a zip file. We do this here to ensure the file specifications are correct / compile
# before we release for all platforms
bazel build --config=release //:PlayerUI_SPM

# TEMPORARILY DISABLED: Maven Central releases are paused while we are over the
# free tier release limit. Re-enable this block and the Android/JVM Publish
# step below together.
# Maven Central Prepublish
# MVN_RELEASE_TYPE=snapshot
# if [ "$RELEASE_TYPE" == "next" ] && [ "$CURRENT_BRANCH" == "main" ]; then
#   MVN_RELEASE_TYPE=release
# elif [ "$RELEASE_TYPE" == "release" ] && [ "$CURRENT_BRANCH" == "main" ]; then
#   MVN_RELEASE_TYPE=release
# elif [ "$CURRENT_BRANCH" == "version-2" ]; then
#   MVN_RELEASE_TYPE=release
# fi
#
# bazel build --config=release @rules_player//distribution:staged-maven-deploy

# NPM Publish
echo "Publishing NPM Packages with release type: ${NPM_TAG} on branch: ${CURRENT_BRANCH}"
# A version that is already on the registry is not an error. Without this, a rerun after a
# partial release fails here and auto never gets to tag the release or publish iOS.
NPM_FAILED=0
for pkg in $PKG_NPM_LABELS ; do
  status=0
  out=$(bazel run --config=release -- ${pkg}.npm-publish --access public --tag ${NPM_TAG} 2>&1) || status=$?
  echo "$out"
  if [ "$status" -ne 0 ]; then
    if echo "$out" | grep -q -E 'previously published versions|cannot publish over'; then
      echo "Skipping ${pkg}: this version is already published."
    else
      NPM_FAILED=1
    fi
  fi
done

if [ "$NPM_FAILED" -ne 0 ]; then
  echo "NPM publish failed for at least one package." >&2
  exit 1
fi

# TEMPORARILY DISABLED: see the note on Maven Central Prepublish above.
# Android/JVM Publish
# echo "Publishing Maven Packages with release type: ${MVN_RELEASE_TYPE} on branch: ${CURRENT_BRANCH}"
# bazel run --config=release @rules_player//distribution:staged-maven-deploy -- "$MVN_RELEASE_TYPE" --package-group=com.intuit.playerui --client-timeout=600 --connect-timeout=600
