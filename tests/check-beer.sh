#!/bin/sh
# Checks canonical data, view logic and local photo content without a browser.
set -eu
cd "$(dirname "$0")/.."
if command -v node >/dev/null 2>&1; then
  node tests/beer-data.cjs
elif [ -x /System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc ]; then
  /System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc tests/beer-data.cjs
else
  echo 'Node.js or macOS JavaScriptCore is required.' >&2
  exit 1
fi
python3 tools/check-beer-images.py assets/beer-images/*
