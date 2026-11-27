#!/usr/bin/env bash
# Builds a private-preview copy of out/ without "_"-prefixed paths (the artifact host reserves them).
set -euo pipefail
cd "$(dirname "$0")/.."
NEXT_PUBLIC_LINK_EXT=.html npm run build
rm -rf preview && cp -r out preview && cd preview
rm -f ./*.txt 404.html
mv _next next-assets
rm -rf next-assets/static/*/_*Manifest.js next-assets/static/chunks/pages next-assets/static/chunks/app/_not-found
grep -rl "_next/" --include=*.html --include=*.js --include=*.css . | xargs sed -i 's#_next/#next-assets/#g'
echo "preview/ pronto"
