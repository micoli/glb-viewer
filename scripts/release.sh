#!/bin/sh
# Usage: release.sh <version>
# Tags a commit that holds the built dist, which main does not track, so that installing the tag runs no script.
set -eu
version="${1:?version missing}"
[ "$(git branch --show-current)" = main ] || { echo "Release from main." >&2; exit 1; }
[ -z "$(git status --porcelain)" ] || { echo "Commit your changes first." >&2; exit 1; }

npm run typecheck
npm test
npm version "$version" --no-git-tag-version
npm run build
git commit -am "chore: release v$version"
git checkout -q --detach
git add -f dist
git commit -q -m "build: v$version"
git tag "v$version"
git checkout -q main
git push origin main "v$version"
