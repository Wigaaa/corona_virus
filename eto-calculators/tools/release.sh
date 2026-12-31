#!/usr/bin/env bash
# Release of the version in assets/common.js, after tools/build.sh and the checks.
#   tools/release.sh VERSION "title" [file with the last lines of the commit message]
# Writes the line in PROGRESS.md, the preview picture, the zip for the website and the file for the artifact ($OUT/ETO-Toolkit.html), then commits and pushes the branch that is checked out.
set -e; cd "$(dirname "$0")/.."; V="$1"; TITLE="$2"; OUT="${OUT:-$(mktemp -d)}"; export NODE_PATH="${NODE_PATH:-$(npm root -g)}"
[ -n "$TITLE" ] || { echo 'usage: tools/release.sh VERSION "title" [trailer file]'; exit 1; }
grep -q "const VERSION = '$V';" assets/common.js || { echo "assets/common.js has another version than $V"; exit 1; }
grep -q "$V" ETO-Handbook.html && [ -f site/index.html ] || { echo "not built with $V yet: run tools/build.sh"; exit 1; }
[ "$(git branch --show-current)" != master ] || { echo 'not on master'; exit 1; }
node tools/progress.js log "$TITLE"; node tools/progress.js check
node tools/og.js > /dev/null; python3 -c "from PIL import Image; Image.open('marketing/og-image.png').convert('RGB').save('marketing/og-image.jpg', quality=88)"; mv marketing/og-image.png "$OUT/"
cp marketing/og-image.jpg site/; Z="$PWD/marketing/eto-handbook-site-v$V.zip"; [ ! -e "$Z" ] || mv "$Z" "$OUT/old.zip"; (cd site && zip -q -X -r "$Z" .)
sed -e '0,/<title>[^<]*<\/title>/s//<title>ETO Handbook<\/title>/' -e '/<!-- Cloudflare Web Analytics -->/d' ETO-Handbook.html > "$OUT/ETO-Toolkit.html"
{ echo "v$V: $TITLE"; [ -z "$3" ] || { echo; cat "$3"; }; } > "$OUT/message.txt"
git add -A . ../.claude/skills; git commit -q -F "$OUT/message.txt"
B="$(git branch --show-current)"; for i in 1 2 3 4; do git push -q -u origin "$B" && P=1 && break; sleep $((2 ** i)); done; [ "$P" = 1 ] || { echo 'PUSH FAILED'; exit 1; }
git log --oneline -1; git status -sb | head -2; echo "zip: $Z"; echo "artifact: $OUT/ETO-Toolkit.html"
