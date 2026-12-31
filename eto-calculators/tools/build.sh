#!/usr/bin/env bash
# Builds ETO-Handbook.html and site/ with scrambled code. Takes about two minutes: run it in the background and wait for BUILD OK.
set -e; cd "$(dirname "$0")/.."
C="$HOME/.cache/eto-handbook"; T="${TERSER:-$(command -v terser || true)}"; [ -n "$T" ] || T="$C/node_modules/.bin/terser"
[ -x "$T" ] || npm install --silent --no-audit --no-fund --prefix "$C" terser@5.31.6
TERSER="$T" python3 build_single_file.py
echo BUILD OK
