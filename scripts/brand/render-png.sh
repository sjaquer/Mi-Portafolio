#!/usr/bin/env bash
# Íconos de app desde los SVG de build-assets.mjs (03-DESIGN.md §3). Requiere ImageMagick y rsvg-convert.
set -euo pipefail
cd "$(dirname "$0")/../.."
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

# iOS y Android aplican su propia máscara: se entrega a sangre, sin esquinas redondeadas.
sed 's/ rx="[^"]*"//' public/brand/icono.svg > "$tmp/sq.svg"
rsvg-convert -w 180 -h 180 "$tmp/sq.svg" -o public/apple-touch-icon.png
rsvg-convert -w 512 -h 512 "$tmp/sq.svg" -o public/icon-512.png
rsvg-convert -w 192 -h 192 "$tmp/sq.svg" -o public/icon-192.png

# favicon.ico: cada tamaño se dibuja aparte para que los trazos caigan en píxeles enteros.
for s in 16 32 48; do rsvg-convert -w $s -h $s public/favicon.svg -o "$tmp/$s.png"; done
magick "$tmp/48.png" "$tmp/32.png" "$tmp/16.png" app/favicon.ico
echo "✓ PNG e ICO generados"
