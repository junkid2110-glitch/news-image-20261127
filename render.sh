#!/usr/bin/env bash
# Rebuilds entry.png from draw/draw.ts: SVG -> PNG (rsvg-convert) -> small indexed palette (ImageMagick).
# Usage: ./render.sh [output.png]   (default entry.png; check.ts renders to a temp path to compare)
set -euo pipefail
cd "$(dirname "$0")"
out="${1:-entry.png}"
tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
node draw/draw.ts > "$tmp/entry.svg"
rsvg-convert -w 1024 -h 1024 "$tmp/entry.svg" -o "$tmp/raw.png"
magick "$tmp/raw.png" -dither None -colors 48 -define png:exclude-chunks=all -define png:compression-level=9 "PNG8:$out"
ls -l "$out"
