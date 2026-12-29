#!/usr/bin/env bash
# Une la imagen y el sonido de una animática. Uso: bash estilo/unir.sh <carpeta de animática>
set -e; d="$1"
ffmpeg -y -loglevel error -i "$d/cache/imagen.mp4" -i "$d/cache/sonido.wav" -map 0:v -map 1:a -c:v libx264 -preset medium -crf 21 -pix_fmt yuv420p -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:a aac -b:a 256k -ar 48000 -shortest -movflags +faststart "$d/animatica.mp4"
