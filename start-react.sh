#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
ASSET_LINK="$ROOT_DIR/frontend/public/assets"

if [[ ! -e "$ASSET_LINK" ]]; then
  mkdir -p "$ROOT_DIR/frontend/public"
  ln -s "$ROOT_DIR/assets" "$ASSET_LINK"
fi

cd "$ROOT_DIR/frontend"
if [[ ! -d node_modules ]]; then
  echo "Installing the React app first..."
  npm install
fi

URL="http://127.0.0.1:5174/"
if command -v xdg-open >/dev/null 2>&1; then
  xdg-open "$URL" >/dev/null 2>&1 &
elif command -v open >/dev/null 2>&1; then
  open "$URL" >/dev/null 2>&1 &
else
  echo "Open $URL in your browser."
fi

echo "The React site is at $URL. Leave this terminal open."
exec npm run dev -- --host 127.0.0.1 --port 5174
