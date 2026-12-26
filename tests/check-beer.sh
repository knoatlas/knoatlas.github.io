#!/bin/sh
# Checks canonical data and view logic without a browser or external dependencies.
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
