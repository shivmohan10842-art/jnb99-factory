#!/bin/sh
# usage: c5/check.sh N  (from pipeline/ch1) -> builds C5V<N> with fake times and shoots end-of-scene stills (no render, no TTS)
cd "$(dirname "$0")/.." || exit 1
mkdir -p out cache
python3 c5/c5gen.py $1 >/dev/null && python3 faketimes.py C5V$1 && CHROME=${CHROME:-/opt/pw-browsers/chromium} python3 -I engine.py C5V$1 build && rm -f out/C5V$1_s*.jpg && CHROME=${CHROME:-/opt/pw-browsers/chromium} python3 -I engine.py C5V$1 stills
