// Release QA on the built single file (ETO-Handbook.html). Run after `python3 build_single_file.py`:
//   node tools/qa.js [--links slug1,slug2]   (needs Playwright; set CHROME=/path/to/chrome if required)
// Checks: home stats and version, hub topic tiles and topic cards, page search, every quiz (all answers right
// gives n / n), glossary, internal links in every section (target exists; for the --links guides, link text must
// equal the target page name – older pages use descriptive link texts on purpose),
// and page / console errors. Prints FAIL lines and a summary; exit code 1 if anything failed.
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const file = 'file://' + path.join(__dirname, '..', 'ETO-Handbook.html');
  const b = await chromium.launch({ executablePath: process.env.CHROME || undefined }).catch(() => chromium.launch());
  const pg = await b.newPage({ viewport: { width: 1280, height: 900 } });
  const errs = [], fails = [], warns = [];
  const fail = s => { fails.push(s); console.log('FAIL ' + s); };
  pg.on('pageerror', e => errs.push('PAGEERR ' + e.message));
  pg.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|ERR_TUNNEL|cloudflareinsights/.test(m.text())) errs.push('CONSOLE ' + m.text()); });
  await pg.route(/cloudflareinsights|fonts\.(googleapis|gstatic)/, r => r.abort());
  await pg.goto(file);
  const M = await pg.evaluate(() => ({
    pages: ETO.PAGES.map(p => ({ f: p.f, n: p.n, t: p.t, sim: p.sim })), version: ETO.VERSION,
    groups: ETO.GROUPS.map(g => ({ sec: g.sec, key: g.key, name: g.name, files: g.files, slug: ETO.slug(g) })),
    quiz: Object.keys(window.ETO_QUIZ || {}), gloss: (window.ETO_GLOSS && window.ETO_GLOSS.terms.length) || 0
  }));
  const names = Object.fromEntries(M.pages.map(p => [p.f, p.n]));
  const extra = ['tips.html', 'stats.html', 'training.html', 'about.html', 'index.html'];
  const ai = process.argv.indexOf('--links'), LT = ai > 0 ? process.argv[ai + 1].split(',').map(x => x + '.html') : [];

  // ---- home stats and version
  const st = await pg.evaluate(() => ({ p: +document.getElementById('nPages').textContent, c: +document.getElementById('nCalc').textContent, g: +document.getElementById('nGuide').textContent, s: [['sGuide', 'nGuide'], ['sCalcs', 'nCalcs'], ['sModels', 'nModels']].every(([a, b]) => document.getElementById(a).textContent === document.getElementById(b).textContent), v: (document.getElementById('etoVer') || {}).textContent }));
  const nCalc = M.pages.filter(p => p.t === 'calc' && !p.sim).length; // the simulator pages are counted with the simulators
  if (!st.s || st.p !== M.pages.length || st.c !== nCalc || st.g !== M.pages.filter(p => p.t === 'guide').length) fail(`home stats ${JSON.stringify(st)} vs pages ${M.pages.length}`);
  if (st.v !== 'v' + M.version) fail(`home version ${st.v} vs v${M.version}`);

  // ---- hub tiles and topic pages
  const count = async (h, sel) => { await pg.evaluate(h => { location.hash = h; }, h); await pg.waitForTimeout(150); return pg.$$eval('#catView ' + sel, a => a.length); };
  const tiles = { g: await count('guides', '.tile'), c: await count('calculators', '.tile'), m: await count('3d-models', '.m'), s: await count('simulators', '.sm'), ga: await count('games', '.gmc') };
  if (tiles.ga !== M.pages.filter(p => p.t === 'game').length) fail(`games ${tiles.ga}`);
  const nSims = await pg.evaluate(() => ETO.SIMS.length); if (tiles.s !== nSims) fail(`simulators ${tiles.s}/${nSims}`);
  const nG = M.groups.filter(g => g.sec === 'guide').length, nC = M.groups.filter(g => g.sec === 'calc').length;
  const nM = M.pages.filter(p => p.t === 'model').length;
  if (tiles.g !== nG || tiles.c !== nC || tiles.m !== nM) fail(`hub tiles guide ${tiles.g}/${nG} calc ${tiles.c}/${nC} models ${tiles.m}/${nM}`);
  const inGroups = new Set(M.groups.flatMap(g => g.files));
  M.pages.filter(p => !inGroups.has(p.f) && p.t !== 'game' && !/glossary|drawings/.test(p.f)).forEach(p => warns.push('not in any hub group: ' + p.f));
  for (const g of M.groups) {
    g.files.forEach(f => { if (!names[f]) fail(`group ${g.key} lists unknown page ${f}`); });
    await pg.evaluate(s => { location.hash = 'topic/' + s; }, g.slug); await pg.waitForTimeout(30);
    const cards = await pg.$$eval(g.sec === 'model' ? `#g-${g.slug} .m` : '#topicView .cards .pc', a => a.map(x => x.getAttribute('href').replace(/^#/, '')));
    const want = g.files.filter(f => names[f]);
    if (cards.join() !== want.join()) fail(`topic ${g.key} ${g.name}: cards [${cards.join(' ')}] vs [${want.join(' ')}]`);
  }
  // open the first card of every topic and check the page loads with tabs
  for (const g of M.groups) {
    await pg.goto(file + '#topic/' + g.slug);
    await pg.click(g.sec === 'model' ? `#g-${g.slug} .m` : '#topicView .cards .pc');
    await pg.waitForTimeout(80);
    const ok = await pg.evaluate(f => location.hash.includes(f) && document.querySelectorAll('#tabs .tab').length > 0, g.files[0]);
    if (!ok) fail(`topic ${g.key}: first card ${g.files[0]} did not open`);
  }

  // ---- search: each page found by its short name
  await pg.goto(file);
  let sMiss = 0;
  for (const p of M.pages) {
    const q = p.n.replace(/\s*\((Guide|Offshore)\)$/, '').replace(/&amp;/g, '&');
    const found = await pg.evaluate(([q, f]) => { const i = document.getElementById('q'); i.value = q; i.dispatchEvent(new Event('input')); i.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' })); return [...document.querySelectorAll('#results a')].some(a => (a.getAttribute('href') || '').replace(/^#/, '').startsWith(f)); }, [q, p.f]);
    if (!found) { sMiss++; fail(`search "${q}" does not list ${p.f}`); }
  }

  // ---- quizzes: data shape and UI score
  for (const s of M.quiz) {
    if (!names[s + '.html']) { fail(`quiz ${s} has no page`); continue; }
    const shape = await pg.evaluate(s => window.ETO_QUIZ[s].every(q => Array.isArray(q[1]) && q[1].length === 4 && q[2] >= 0 && q[2] < 4 && q[0] && q[3]), s);
    if (!shape) fail(`quiz ${s} malformed`);
    await pg.goto(file + '#' + s + '.html:quiz');
    const sc = await pg.evaluate(() => { const z = document.querySelector('#panel .quiz'); if (!z) return 'none'; z.querySelectorAll('.qz').forEach(f => f.querySelectorAll('.opt')[+f.dataset.a].click()); return z.querySelector('.qscore').textContent; });
    const n = await pg.evaluate(s => window.ETO_QUIZ[s].length, s);
    if (!sc.includes(`${n} / ${n}`)) fail(`quiz ${s} score "${sc}"`);
  }

  // ---- glossary
  await pg.goto(file + '#glossary.html');
  const gl = await pg.evaluate(() => document.querySelectorAll('#panel [id]').length);
  if (!M.gloss || gl < M.gloss * 0.9) fail(`glossary shows ${gl} entries for ${M.gloss} terms`);

  // ---- every section: links and errors
  let secs = 0;
  for (const p of M.pages.concat([{ f: 'tips.html' }])) {
    await pg.goto(file + '#' + p.f);
    const ids = await pg.$$eval('#tabs .tab', a => a.map(x => x.dataset.id));
    for (const id of ids) {
      secs++;
      await pg.evaluate(h => { location.hash = h; }, p.f + ':' + id);
      // labels of a drawing must stay where they are drawn: no style rule of another page part may move them
      const moved = await pg.$$eval('#panel svg text', a => a.filter(x => x.isConnected && getComputedStyle(x).transform !== 'none' && !x.hasAttribute('transform')).length);
      if (moved) fail(`${p.f}:${id} ${moved} drawing labels are moved by a style rule`);
      const links = await pg.$$eval('#panel a[href]', a => a.map(x => [x.getAttribute('href'), x.textContent.trim()]));
      for (const [h, t] of links) {
        const m = h.match(/^#?([a-z0-9]+\.html)/i);
        if (!m || /^https?:|^mailto:|^tel:/.test(h)) continue;
        if (!names[m[1]] && !extra.includes(m[1])) { fail(`${p.f}:${id} link to missing page ${h}`); continue; }
        const n = (names[m[1]] || '').replace(/\s*\(Guide\)$/, '');
        if (LT.includes(p.f) && n && t !== n && h.indexOf(':') < 0) fail(`${p.f}:${id} link text "${t}" vs page "${n}"`);
      }
    }
  }
  console.log(`pages ${M.pages.length} · groups ${M.groups.length} (guide tiles ${tiles.g}, calc tiles ${tiles.c}, model cards ${tiles.m}) · quizzes ${M.quiz.length} · glossary ${M.gloss} · sections ${secs} · search misses ${sMiss}`);
  if (warns.length) console.log('WARN ' + warns.length + '\n  ' + warns.slice(0, 60).join('\n  '));
  console.log('errors ' + JSON.stringify(errs.slice(0, 20)));
  console.log(fails.length || errs.length ? `QA FAILED (${fails.length} fails, ${errs.length} errors)` : 'QA PASSED');
  await b.close();
  process.exit(fails.length || errs.length ? 1 : 0);
})();
