#!/usr/bin/env bash
# Deploy the site to GitHub Pages (gh-pages branch) via temporary directories.
# Usage: scripts/deploy.sh [ref]     ref defaults to main (what gets built)
# Your working folder is never touched. Set DRY_RUN=1 to build and commit but not push.
set -euo pipefail

REF="${1:-main}"
DOMAIN="asiancastlerestaurant.com"
ROOT="$(git rev-parse --show-toplevel)"
REMOTE_URL="$(git -C "$ROOT" remote get-url origin)"
TMP="$(mktemp -d)"
trap 'git -C "$ROOT" worktree remove --force "$TMP/src" 2>/dev/null || true; rm -rf "$TMP"' EXIT

SHA="$(git -C "$ROOT" rev-parse --short "$REF")"
echo "==> Building $REF ($SHA)"
git -C "$ROOT" worktree add -q --detach "$TMP/src" "$REF"
cd "$TMP/src"
if [ -d "$ROOT/node_modules" ]; then ln -s "$ROOT/node_modules" node_modules; else npm ci; fi
npm run build

echo "==> Preparing gh-pages"
git clone -q --branch gh-pages --single-branch "$REMOTE_URL" "$TMP/pages"
cd "$TMP/pages"
git rm -rq .
cp -R "$TMP/src/dist/." .
printf '%s' "$DOMAIN" > CNAME
touch .nojekyll
git add -A

if git diff --cached --quiet; then
  echo "==> Nothing changed since the last deploy."; exit 0
fi
git commit -qm "Deploy $SHA to GitHub Pages"

if [ "${DRY_RUN:-0}" = "1" ]; then
  echo "==> DRY_RUN: committed locally in $TMP/pages, not pushed (dir removed on exit)."; exit 0
fi
echo "==> Pushing"
git push -q origin gh-pages
echo "==> Deployed $SHA. Live in about a minute: https://$DOMAIN (hard-refresh to bypass the 10 min cache)"
