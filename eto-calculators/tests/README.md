# Tests
- `node tests/verify.js` – ~150 benchmark values computed independently (standards tables, textbook examples, NIST/IEC reference functions, AIVDM reference decodes) plus audit regression checks.
- `node tests/fuzz.js` – runs every calculator with default / min / max / random inputs and reports NaN, Infinity or exceptions.
- `node tests/browser.js` – opens every calculator in Chromium (needs Playwright; set CHROME=/path/to/chrome if required).
Run all three after any change, then `python3 build_single_file.py`.

## Release QA tools (`tools/`, run on the built `ETO-Handbook.html`)
- `node tools/qa.js [--links slug1,slug2]` – home stats and version, hub tiles and topic cards, page search, every quiz scores n / n, glossary, internal links in every section (and, for the guides named with `--links`, link text = page name), page/console errors. Ends `QA PASSED` or `QA FAILED`.
- `node tools/figaudit.js slug[,slug] [outdir]` – every step of every drawing on those pages: text overlapping text, lines crossing labels, text outside the drawing; one PNG per step. Ends `issues 0 errors []` when clean.
- `node tools/figaudit.js slug [outdir] --phone` – the same pages at 360 px in light and dark: page overflow check and drawing PNGs.
- `node tools/og.js` – writes `marketing/og-image.png` (1200 × 627 social preview); convert to JPG for release.
Release scrambling needs terser: `TERSER=/path/to/terser python3 build_single_file.py`.

`node tests/easy.js avr [how,w:how,!fuse,cards]`: simple screen (Easy and Normal) of a simulator: every lesson by hand and with “Watch first” (w:), every hidden fault with its questions (!), cards of the parts. Without a list everything; split it, a part should stay below 100 s.
`node tests/simarrows.js ups,pid [360 740]`: arrows of the 3D picture, automatic full screen, CHECK lists of the simulators, with real clicks.
