#!/usr/bin/env bash
# Static preview build for GitHub Pages → ./out  (served at https://<user>.github.io/Workbae/)
# The lead API and dev-only routes can't be statically exported, so they're set aside during the build.
set -euo pipefail
cd "$(dirname "$0")/.."
STASH=$(mktemp -d)
restore() { [ -d "$STASH/api" ] && mv "$STASH/api" app/api; [ -d "$STASH/dev" ] && mv "$STASH/dev" app/dev; rm -rf "$STASH"; }
trap restore EXIT
mv app/api "$STASH/api"
mv app/dev "$STASH/dev"
rm -rf .next out
GH_PAGES=1 NEXT_PUBLIC_SITE_URL="${NEXT_PUBLIC_SITE_URL:-https://nakshatrasain.github.io/Workbae}" npx next build
touch out/.nojekyll   # let Pages serve the _next/ folder
echo "Static preview built in ./out"
