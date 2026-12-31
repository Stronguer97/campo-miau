#!/bin/sh
# Regenera www/img: sh arte/generar.sh. Hace falta Playwright con Chromium y Pillow.
cd "$(dirname "$0")" && { [ -d node_modules/three ] || npm i --prefix "$PWD" --no-save --no-package-lock --ignore-scripts three@0.170; } && D=$(mktemp -d) && node generar.js "$D" && python3 empaquetar.py "$D" && rm -r "$D"
