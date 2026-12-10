#!/bin/sh
# Run from repo root after replacing the original photos. Requires ImageMagick.
set -eu
mkdir -p public/images/responsive
for name in portret portret2; do
  for width in 320 480 640 800 960; do
    convert "public/images/$name.webp" -resize "${width}x" -strip -quality 77 "public/images/responsive/$name-$width.webp"
  done
done

# Set HERO_PORTRAIT_SOURCE to the archived JPEG to avoid re-encoding a WebP.
# Preserve the full height and crop equal landscape margins from both sides.
hero_source=${HERO_PORTRAIT_SOURCE:-public/images/portret2.webp}
for width in 96 192 288 360 428 576 720 855; do
  convert "$hero_source" -auto-orient -gravity center -crop 855x855+0+0 +repage \
    -resize "${width}x" -strip -quality 77 "public/images/responsive/portret-hero-$width.webp"
done
