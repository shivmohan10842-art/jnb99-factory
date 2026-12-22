#!/bin/sh
# usage: c12/check.sh N  (from pipeline/ch1) -> builds C12V<N> with fake times and shoots end-of-scene stills (no render, no TTS)
cd "$(dirname "$0")/.." || exit 1
mkdir -p out cache
python3 c12/c12gen.py $1 >/dev/null && python3 faketimes.py C12V$1 && CHROME=${CHROME:-/opt/pw-browsers/chromium} python3 -I engine.py C12V$1 build && rm -f out/C12V$1_s*.jpg && CHROME=${CHROME:-/opt/pw-browsers/chromium} python3 -I engine.py C12V$1 stills
