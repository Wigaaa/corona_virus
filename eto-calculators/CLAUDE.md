# ETO Handbook – standing rules

- **Start with `PROGRESS.md`** (summary: state, topics, layout, UI/UX, rules, open points) and the skill `eto-handbook` (`../.claude/skills/eto-handbook/SKILL.md`: recipes, checks, release). Do not read the whole project.
- **Keep `PROGRESS.md` up to date with every edit**, in the same commit. The build writes numbers and topics (`tools/progress.js`), `tools/release.sh` writes the release line, the rest is by hand. `node tools/progress.js check` must pass.
- **3D models:** every new 3D model must have the same realistic level as the induction motor (`assets/pages/motor3d.js`). Follow “3D model standard” in `README.md`; `node tools/qa3d.js` must pass.
- **3D models, right the first time:** build every new 3D model as real as possible in the first version, based on one real model (maker and type), not a “typical” mix. Before building: collect the maker's outside drawing, section, exploded view and parts list. Check the outside shape next to the maker's drawing before building the inside.
- **3D models list:** `3D-MODELS-LIST.md` holds the models that are done, in work and proposed (numbers 1–22). When the user names numbers from “the list”, use this file; after each release move the model to “Done”.
