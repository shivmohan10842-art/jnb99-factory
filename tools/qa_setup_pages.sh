#!/bin/bash
# Rebuilds the lesson pages the DOM gates (G5, G6, G11) step through, in a fresh container.
# NCERT pilot page -> /tmp/p2/web/lesson.html ; revision/blink pages are read straight from /mnt/project-files (need /tmp/fnt/Handlee.ttf).
set -e
mkdir -p /tmp/fnt /tmp/w /tmp/p2
[ -f /tmp/fnt/Handlee.ttf ] || curl -sL -o /tmp/fnt/Handlee.ttf https://raw.githubusercontent.com/google/fonts/main/ofl/handlee/Handlee-Regular.ttf
cd /tmp/w && [ -d node_modules/katex ] || (npm init -y >/dev/null && npm i katex @fontsource/handlee @fontsource/inter >/dev/null 2>&1)
tar xzf /mnt/project-files/ncert/pilot2_ch9v1/source/pilot2_source.tgz -C /tmp/p2
W=/tmp/p2/web
cp -r node_modules/katex/dist/katex.min.css node_modules/katex/dist/katex.min.js node_modules/katex/dist/fonts $W/
cp node_modules/@fontsource/handlee/files/handlee-latin-400-normal.woff2 node_modules/@fontsource/inter/files/inter-latin-800-normal.woff2 $W/
(echo -n "const ALIGN="; cat /tmp/p2/align.json; echo ";") > $W/align.js
echo "pages ready (node needs: NODE_PATH=\$(npm root -g) and playwright)"
