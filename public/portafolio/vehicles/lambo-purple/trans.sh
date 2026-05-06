#!/bin/bash

# Calidad (0–100)
QUALITY=80

for img in *.JPG *.jpg *.jpeg *.png; do
  # Verifica que el archivo exista (evita errores si no hay coincidencias)
  [ -e "$img" ] || continue

  filename=$(basename -- "$img")
  name="${filename%.*}"

  # Convertir a WebP
  cwebp -q $QUALITY "$img" -o "$name.webp"
done
