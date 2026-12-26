#!/usr/bin/env bash
# A healthy sandbox for the spelling guard: only what check-spelling.mjs reads,
# copied into guardproof's temp directory (the cwd). Plants break the COPY.
set -euo pipefail
src="$GP_FIXTURE"
[ -f "$src/scripts/check-spelling.mjs" ] || { echo "setup: $src is not jaklabs-website" >&2; exit 1; }
cp -R "$src/src" "$src/scripts" ./
mkdir -p public
cp "$src/public/llms.txt" public/
