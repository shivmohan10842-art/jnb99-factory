#!/bin/sh
# usage: c11/check.sh N  (from pipeline/ch1) -> builds C11V<N> with fake times and shoots end-of-scene stills (no render, no TTS)
cd "$(dirname "$0")/.." || exit 1
mkdir -p out cache
python3 c11/c11gen.py $1 >/dev/null && python3 faketimes.py C11V$1 && CHROME=${CHROME:-/opt/pw-browsers/chromium} python3 -I engine.py C11V$1 build && rm -f out/C11V$1_s*.jpg && CHROME=${CHROME:-/opt/pw-browsers/chromium} python3 -I engine.py C11V$1 stills
