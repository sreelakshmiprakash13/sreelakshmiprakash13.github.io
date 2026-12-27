#!/usr/bin/env bash
# Start a company page: bash for/_template/new.sh acme-credit "Acme Credit"
# Copies the template to for/<slug>/ and fills in the company name. Everything else stays {{...}} to fill.
set -euo pipefail
slug="$1"; name="$2"
cd "$(dirname "$0")/.."
[ -e "$slug" ] && { echo "for/$slug already exists"; exit 1; }
mkdir "$slug"
for f in index.html prototype.html; do sed "s/{{Company}}/${name//&/\\&}/g" "_template/$f" > "$slug/$f"; done
echo "Created for/$slug/. Still to fill:"; grep -c "{{" "$slug/index.html" "$slug/prototype.html"
