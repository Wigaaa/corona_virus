# Recipes

Contents: Guide · Drawing · Calculator · 3D model · Simulator

In each case copy the newest page of the same kind and change it; it shows the present style. All paths are inside `eto-calculators/`. When a text must be replaced by a script, check that the old text occurs exactly once.

## Guide

If the content is not given, ask one by one: topic group, sections, drawings. Example to copy: `enginelaptop`.

1. `<page>.html`: copy of another guide with its script names.
2. `assets/pages/<page>.js`: sections in a list `S = [[id, icon, title, () => html], …]`, given to `ETO.page({ title, icon, accent, subtitle, refs, calcs: S.map(…) })` as in the example (a guide section is a calculator without inputs). Helpers: `const { heading: H, stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui`. Check that a helper name is not used for something else in the page (in `indcomms.js` `A` is a colour).
3. `assets/common.js`: line in `PAGES` (name ends with “ (Guide)”), name in `GUIDES`, page in its `GROUPS` line, and the group text.
4. `assets/quiz.js`: 8 questions `[question, [4 answers], index of the right one, why]`; spread the right answers over the four places.
5. `assets/glossary.js`: new terms, in alphabetical order.
6. `assets/sources.js`: line in `ETO_LINK` with lessons (`mm:volt`), 3D models and calculators that fit. `node tools/lessons.js` prints the lessons.
7. `README.md`: name it in the row of its group.
8. Links from related pages. The link text is the exact page name without “ (Guide)”; `node tools/qa.js --links <page>` checks it.
9. Last sections: quiz (comes by itself) and references with links.

Easily confused: `esd` = emergency shutdown, `motor` = calculators and `motorguide` = guide, `battery` = calculators and `upsguide` = guide.

## Drawing

- Normal drawing: `ETO.fig({ id, title, w, h, minw, svg, keys, steps })` with the helpers of `ETO.D` (`D.t` text, `D.hs` part that can be tapped). Example: `assets/pages/powerfactor.js`.
- Test with an instrument: `ETO.TK.fig({ id, title, h, dev: (S, D) => svg, keys, steps: [{ t, d, i, m, s, u, v, p, live, open, show }] })` from `assets/testkit.js`. No `<b>` inside `d`; names in `show` must not be `i0`, `i1`… A page outside `test…` that uses it must be added to the name patterns in two places of `assets/common.js` and one in `build_single_file.py` (search `enginelaptop`).
- Electrically correct, lines end at dots or terminals, nothing floats, arrows follow the real flow. Green = live, red = fault, dashed = data. Steps only for a real sequence. Readable at 360 px and in the dark.
- Check: `node tools/look.js <page> <dir> --figs`, look at each picture; after the build `node tools/figaudit.js <page> <dir>` finds text on text and lines through text.

## Calculator

Entry in `calcs: […]` of its page: `{ id, icon, title, desc, formula, inputs: [{ k, l, u, v, min, max, step, opts, show }], run: v => ({ results: [R(label, value, unit, decimals, state)], verdict: { s, t } }) }`. Example: `assets/pages/power.js`. Name the standard, use typical ship values as defaults.
Test: add an independent benchmark to `tests/verify.js`, then `node tests/verify.js` and `node tests/fuzz.js`.

## 3D model

Read “3D model standard” in `README.md` first; it is the owner's rule for all models.

1. Choose one real machine. Get the maker's outside drawing, section, exploded view, parts list. Not enough strong data: do not build it, and say so.
2. Copy a similar model, for example `springterm3d`: `<name>3d.html`, `assets/pages/<name>3d.js`. Compare the outside with the maker's drawing before building the inside. No logo, empty rating plate, scale `mm`.
3. `assets/common.js`: `PAGES` (name ends with “3D Model”) and `GROUPS`. `assets/sources.js`: `ETO_LINK`, both ways with the guide.
4. `node tools/qa3d.js - 0 <name>3d` must pass. Look at it from all sides, cut open, disassembled, each step.
5. `node tools/poster3d.js` redraws the still pictures.
6. `3D-MODELS-LIST.md`: move it to “Done” with the real machine.

## Simulator

Newest example with all parts: `thsim`. Agree the scope with the owner first.

1. Files: `thsim.html`, `assets/pages/thsim.js` (lessons and texts), `assets/thcore.js` (calculation, no screen), `assets/thrig.js` (3D equipment after real models), `assets/theasy.js` (Easy and Normal), `assets/home/thsim.webp` (card). Shared: `simshell.js`, `simeasy.js`, `simroom.js`, `simsound.js`.
2. Register the short key (here `th`): `assets/common.js` (`PAGES`, pattern that sets `p.sim`, `GROUPS`, `SIMUSE` for borrowed 3D models, `SIMORDER`, `SIMS`), `index.html` (`SP`), `build_single_file.py` (`EASY` and the list below it), `tools/counts.js`, `tools/lessons.js`, `tools/build_faults.js` (`PR`), `tests/fuzz.js`, `tests/sound.js`. `git show 97d9b22 -- <file>` shows each of these changes.
3. Tests: `tests/<key>.js` for the calculation against hand values and for all lessons, then `node tests/easy.js <key>`, `node tests/simarrows.js <key>`, `node tests/sound.js <key>`. Split long ones into parts below 100 s, at most three browsers at the same time.
