#!/bin/sh
# usage: c14/check.sh N  (from pipeline/ch1) -> builds C14V<N> with fake times and shoots end-of-scene stills (no render, no TTS)
cd "$(dirname "$0")/.." || exit 1
mkdir -p out cache
python3 c14/c14gen.py $1 >/dev/null && python3 faketimes.py C14V$1 && CHROME=${CHROME:-/opt/pw-browsers/chromium} python3 -I engine.py C14V$1 build && rm -f out/C14V$1_s*.jpg && CHROME=${CHROME:-/opt/pw-browsers/chromium} python3 -I engine.py C14V$1 stills
