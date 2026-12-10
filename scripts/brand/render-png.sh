#!/usr/bin/env bash
# Rasteriza los íconos de app desde los originales de Flow (design/flow/marca, 03-DESIGN.md §3.6).
# Requiere ImageMagick.
set -euo pipefail
cd "$(dirname "$0")/../.."
M=design/flow/marca
sq=$M/icono-cuadrado.png

# iOS y Android aplican su propia máscara: se entrega a sangre.
magick $sq -resize 180x180 -strip public/apple-touch-icon.png
magick $sq -resize 512x512 -strip public/icon-512.png
magick $sq -resize 192x192 -strip public/icon-192.png
# Avatar de redes (GitHub, correo): recorte circular seguro.
magick $sq -resize 800x800 -strip public/brand/logo/avatar-800.png

# Favicon .ico: versión a sangre (trazo grueso) con esquinas redondeadas.
tmp=$(mktemp -d)
magick $sq -resize 256x256 \( -size 256x256 xc:black -fill white -draw "roundrectangle 0,0 255,255 54,54" \) \
  -alpha off -compose CopyOpacity -composite "$tmp/r.png"
magick "$tmp/r.png" -define icon:auto-resize=48,32,16 app/favicon.ico
rm -rf "$tmp"

# Correos transaccionales (§13.4): ícono a 3× de 32 px.
magick $M/icono.png -trim +repage -resize 96x96 -strip public/brand/email/monograma.png
echo "✓ PNG e ICO generados"
