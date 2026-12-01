#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
cd "$ROOT_DIR/api"

if [[ ! -d node_modules ]]; then
  echo "Installing the API first..."
  npm install
fi

npm run setup
echo "The API is at http://127.0.0.1:3001. Leave this terminal open."
exec npm run dev
