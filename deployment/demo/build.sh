#!/usr/bin/env bash
set -euo pipefail

npm ci --prefix frontend
npm run build --prefix frontend
test -f frontend/out/index.html
