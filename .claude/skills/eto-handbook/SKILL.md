---
name: eto-handbook
description: Work on the ETO Handbook (marine electrical handbook website, folder eto-calculators, version numbers like v2027.06.27) without reading the whole project again. Gives the summary file to read first, the recipes to add or change a guide, calculator, drawing, 3D model, simulator or quiz, the checks and the release steps. Use it for every request about the handbook, even a short one that does not name it - "what else can we add", "add a guide about…", "build 1 and 3", "do we have…", "3D model of…", "what is done so far", "update progress", "zip", "release", a screenshot of a handbook page or of handbook.academy4eto.workers.dev - and before opening any file in eto-calculators.
---

# ETO Handbook

A big project: about 300 pages, files up to 23 MB. Reading it in full costs a lot of time and tokens and is almost never needed. `PROGRESS.md` holds the summary, and this skill holds the way of working.

## 1. Start

1. Find the folder `eto-calculators/`. If it is not there, the default branch is checked out (an old Flutter app). Get the right one: `git fetch origin claude/eto-electrical-calculations-jfcyp8 && git checkout claude/eto-electrical-calculations-jfcyp8`.
2. Read `eto-calculators/PROGRESS.md` down to the heading “7. Release log”: state, layout, UI/UX, the owner's rules, what is declined, what is open. The rest of that file is the log and a list of all pages, only for looking something up.
3. This skill exists in the repository (`.claude/skills/eto-handbook/`) and perhaps also as an installed copy. If they differ, follow the one in the repository, it is the newer one.
4. Open only the files that the job needs.

| Job | Read next |
|---|---|
| Question “do we have…”, “did we cover…”, and before every new topic | `node tools/progress.js find "emergency light"`: searches page names, sections, glossary and texts of all pages and prints a short list. Try two or three other words before saying no |
| “What else”, “what do you suggest”, “show me the list” | PROGRESS.md sections 5 and 6, then propose. Change nothing |
| Add or change a guide, calculator, drawing, 3D model, simulator | `references/add-content.md`, only the part for that job |
| Find or check facts on the internet | `references/sources.md` |
| Look or layout of pages | PROGRESS.md section 4, then grep the class in `assets/style.css` |
| Build, release, “zip” | sections 3 and 4 below |

**Files that are too big to print**: `ETO-Handbook.html`, `assets/p3d.js`, `assets/three.min.js`, `assets/searchidx.js`, and `site/`. Many other files have very long lines. So grep only in files you name, and cut the output: `grep -n "…" assets/common.js | cut -c1-200`. A grep over the whole folder returns megabytes.

## 2. How the owner wants the work

The owner is an Electro-Technical Officer. PROGRESS.md section 5 has the full list; these matter in every job:

- Nothing invented. Readers work on live electrical systems with this, so each fact needs a real source with a link, and a value that could not be confirmed is left out or marked.
- Before adding, check that the topic does not exist already and is not on the declined list. Link to an existing page instead of repeating it.
- Answer in simple, short English. Say what was done, what was checked and what was not.
- The full test (`tests/site.js` and all others) takes long: run it only when the owner asks. Small checks belong to every change.
- The repository is public: no private data in files or commit messages, and no copies of makers' documents.

## 3. Change, check

Edit the real source files. `README.md` numbers, `assets/searchidx.js`, `assets/faults.js`, `assets/pages/stats.js` and `site/` come from the build, so an edit there is lost.

```bash
cd eto-calculators; export NODE_PATH=$(npm root -g)      # Playwright is installed globally
node tools/look.js PAGE OUTDIR --figs                    # every step of every drawing, before the build
tools/build.sh                                           # about 2 minutes: run in the background, wait for BUILD OK
node tools/look.js PAGE OUTDIR [sections…]               # the page as visitors get it: wide light, phone dark
python3 tools/sheet.py all.png 4 420 OUTDIR/w-*.png      # one picture instead of twenty
node tools/counts.js check && node tools/lessons.js check && node tools/progress.js check
node tools/qa.js --links PAGE                            # up to 3 minutes: run it alone, with a long timeout
```

Look at the pictures yourself; the scripts find errors and overflow but not a wrong arrow or a label on a line. `node tests/bundle.js` (100 s) checks the built file. A calculator, simulator or 3D model has its own test, named in `references/add-content.md`.

**Keep `PROGRESS.md` true in the same change**, because the next session relies on it instead of reading the project:

- numbers, version and topic list: the build writes them
- release log: `tools/release.sh` writes the line
- by hand: a new headline (section 2) for a larger step, a new folder or shared file (3), a changed look or behaviour (4), a new rule or a declined idea (5), ideas that are done or new, and what waits for the owner (6)

If a recipe or a tool changed, correct this skill too.

## 4. Release

One subject per release.

1. Set `VERSION` in `assets/common.js`: year.month.number, next number after the last release.
2. Build, check (section 3).
3. `OUT=<temporary folder> tools/release.sh 2027.06.28 "Guide: …" trailer.txt`. The trailer file holds the attribution lines of this session, if any. It writes the log line, the preview picture and the zip, commits and pushes. Not on `master`, and no pull request unless asked.
4. Update the private artifact “ETO Handbook”: find it with list_artifacts, take its live version as `base_version`, send `$OUT/ETO-Toolkit.html` as `index.html`. If somebody else changed the artifact, look before overwriting.
5. Send the zip `marketing/eto-handbook-site-vX.zip` to the owner and say that all its files must be uploaded to Cloudflare, `_headers` too.

A change that does not touch the website (this skill, PROGRESS.md, tools) needs only a commit and a push: no new version, no zip.
