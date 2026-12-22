#!/bin/sh
# Rebuild the render environment on a fresh container (run from repo root).
set -e
sudo -n true 2>/dev/null && SUDO=sudo || SUDO=
$SUDO apt-get update -qq && $SUDO apt-get install -y -qq ffmpeg nodejs npm fonts-noto python3-pip
pip3 install -q playwright kokoro-onnx soundfile numpy
python3 -m playwright install chromium || echo "use /usr/bin/google-chrome via executable_path"
mkdir -p ~/handoff/jnb99_pipeline && cp -r pipeline/. ~/handoff/jnb99_pipeline/ 2>/dev/null || true
cd ~/handoff/jnb99_pipeline && npm i mathjax
# Kokoro models: github release thewh1teagle/kokoro-onnx tag model-files-v1.0 (kokoro-v1.0.onnx, voices-v1.0.bin)
echo done
