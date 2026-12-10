#!/usr/bin/env bash
# Íconos de app desde el ícono a sangre generado en Flow (03-DESIGN.md §3). Requiere ImageMagick.
set -euo pipefail
cd "$(dirname "$0")/../.."
sq=scripts/brand/fuentes/icono-cuadrado.png

# iOS y Android aplican su propia máscara: se entrega a sangre.
magick $sq -resize 180x180 -strip public/apple-touch-icon.png
magick $sq -resize 512x512 -strip public/icon-512.png
magick $sq -resize 192x192 -strip public/icon-192.png

# favicon.ico: el mismo, con esquinas redondeadas.
tmp=$(mktemp -d)
magick $sq -resize 256x256 \( -size 256x256 xc:black -fill white -draw "roundrectangle 0,0 255,255 54,54" \) \
  -alpha off -compose CopyOpacity -composite "$tmp/r.png"
magick "$tmp/r.png" -define icon:auto-resize=48,32,16 app/favicon.ico
rm -rf "$tmp"
echo "✓ PNG e ICO generados"
