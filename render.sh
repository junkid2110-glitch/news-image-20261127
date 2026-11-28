#!/usr/bin/env bash
# Rebuilds entry.png from draw/draw.ts: SVG -> PNG (rsvg-convert) -> small indexed palette (ImageMagick).
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p build
node draw/draw.ts > build/entry.svg
rsvg-convert -w 1024 -h 1024 build/entry.svg -o build/raw.png
magick build/raw.png -dither None -colors 48 -define png:exclude-chunks=all -define png:compression-level=9 PNG8:entry.png
ls -l entry.png
