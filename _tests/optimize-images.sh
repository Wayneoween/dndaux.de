#!/bin/bash
set -eu

root=$(cd "$(dirname "$0")/.." && pwd)
work=$(mktemp -d)
trap 'rm -rf -- "$work"' EXIT
cd "$work"
mkdir -p assets/images
cp "$root/assets/images/groa.webp" assets/images/photo.webp
echo untouched > sentinel
ln -s ../../sentinel assets/images/photo.webp.tmp
ln -s ../../sentinel assets/images/link.webp

command -v cwebp >/dev/null
"$root/scripts/optimize-images.sh"
test "$(cat sentinel)" = untouched
test -L assets/images/link.webp
test -L assets/images/photo.webp.tmp
test -z "$(find assets/images -name '.webp.*')"

echo invalid > assets/images/bad.webp
if "$root/scripts/optimize-images.sh"; then
    exit 1
fi
test "$(cat assets/images/bad.webp)" = invalid
test -z "$(find assets/images -name '.webp.*')"
