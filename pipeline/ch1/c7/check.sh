#!/bin/sh
# usage: c7/check.sh N  (from pipeline/ch1) -> builds C7V<N> with fake times and shoots end-of-scene stills (no render, no TTS)
cd "$(dirname "$0")/.." || exit 1
mkdir -p out cache
python3 c7/c7gen.py $1 >/dev/null && python3 faketimes.py C7V$1 && CHROME=${CHROME:-/opt/pw-browsers/chromium} python3 -I engine.py C7V$1 build && rm -f out/C7V$1_s*.jpg && CHROME=${CHROME:-/opt/pw-browsers/chromium} python3 -I engine.py C7V$1 stills
