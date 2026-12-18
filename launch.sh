#!/bin/sh
set -eu
cd "$(dirname "$0")"
sh build.sh
codesign --verify "Tavern Academy.app"
for name in "Tavern Lab" "Tavern Academy"; do
binary="$PWD/$name.app/Contents/MacOS/$name"
for pid in $(pgrep -x "$name" || true); do
  if [ "$(ps -p "$pid" -o comm=)" = "$binary" ]; then
    kill -TERM "$pid"
    while kill -0 "$pid" 2>/dev/null; do sleep 0.1; done
  fi
done
done
open -n "$PWD/Tavern Academy.app"
