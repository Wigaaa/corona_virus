// QA of the 3D models in the built single file: node tools/qa3d.js [outdir]
// Checks, for every *3d page: the model starts, every listed part exists in the model and can be selected, every step of the
// power path runs, a tap picks a part, buttons work, full screen opens and closes with the back button, the page does not
// overflow at 360 px, leaving the section releases the 3D view, and the page still works where 3D is not available.
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => {
  const file = 'file://' + path.join(__dirname, '..', 'ETO-Handbook.html'), out = process.argv[2]; if (out) fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch({ executablePath: process.env.CHROME || undefined }).catch(() => chromium.launch()); let fails = 0; const errs = [];
  const ck = (n, ok) => { if (!ok) fails++; console.log((ok ? 'ok   ' : 'FAIL ') + n); };
  const open = async (o, hash, init) => { const c = await b.newContext(o), pg = await c.newPage(); if (init) await pg.addInitScript(init); await pg.route(/^https?:/, r => r.abort()); pg.on('pageerror', e => errs.push(e.message)); pg.on('console', m => { if (m.type() === 'error' && !/ERR_|Failed to load/.test(m.text())) errs.push(m.text()); }); await pg.goto(file + '#' + hash); return pg; };
  const lp = await open({}, ''); const models = await lp.evaluate(() => ETO.PAGES.map(p => p.f).filter(f => /3d\.html$/.test(f))); ck('library is not loaded on other pages', await lp.evaluate(() => !window.T3)); await lp.close();
  const D = { viewport: { width: 820, height: 760 } }, nm = f => f.replace('.html', '');
  const desk = async (f, o) => { const pg = await open(o || D, f); await pg.waitForSelector('.v3-st.on', { timeout: 40000 }); await pg.waitForTimeout(500);
    return { pg, t: ms => pg.waitForTimeout(ms), shot: async n => { if (out) await pg.locator('.v3-st').screenshot({ path: `${out}/${nm(f)}-${n}.png` }); }, act: a => pg.evaluate(a => document.querySelector(`[data-a=${a}]`).click(), a) }; };
  const parts = async f => { const { pg, t, shot } = await desk(f), chips = await pg.$$eval('.v3-c', a => a.map(x => x.dataset.k)); await shot('1cut'); let bad = 0;
    for (const k of chips) { await pg.evaluate(k => document.querySelector(`.v3-c[data-k="${k}"]`).click(), k); await t(150); if (!await pg.evaluate(k => ETO.v3d.cur.S.sel === k && !document.querySelector('.v3-tag').hidden && document.querySelector('.v3-in').textContent.includes('What to check'), k)) { bad++; console.log('  part', k); } }
    ck(`${nm(f)}: ${chips.length} parts selectable`, !bad); await pg.context().close(); };
  // the path is checked with reduced motion, so the picture stands still
  const steps = async f => { const { pg, t, shot, act } = await desk(f, { ...D, reducedMotion: 'reduce' }), n = await pg.$$eval('.v3-dt i', a => a.length); let bad = 0;
    for (let i = 0; i < n; i++) { await act('nx'); await t(200); if (!(await pg.textContent('.v3-in')).startsWith(`Step ${i + 1} of ${n}`)) bad++; await shot('s' + (i + 1)); } ck(`${nm(f)}: ${n} path steps`, !bad); await pg.context().close(); };
  const run = async f => { const { pg, t, shot, act } = await desk(f); await act('run'); await t(900); await shot('2run'); ck(`${nm(f)}: running text`, (await pg.textContent('.v3-in')).startsWith('Running')); await act('cut'); await t(300); await act('run'); await t(300); await shot('3whole');
    await act('reset'); await act('ex'); await t(2500); await shot('4apart'); ck(`${nm(f)}: taken apart, stopped`, await pg.evaluate(() => ETO.v3d.cur.S.ex && !ETO.v3d.cur.S.run)); await pg.context().close(); };
  const tap = async f => { const { pg, t, shot } = await desk(f), s = nm(f); await pg.evaluate(() => document.querySelector('.v3-st').scrollIntoView({ behavior: 'instant' })); await t(300); const bx = await pg.locator('.v3-st').boundingBox(); await pg.mouse.click(bx.x + bx.width * 0.45, bx.y + bx.height * 0.55); await t(300); ck(`${s}: tap picks a part (${await pg.evaluate(() => ETO.v3d.cur.S.sel)})`, await pg.evaluate(() => !!ETO.v3d.cur.S.sel)); await shot('6tap');
    const y0 = await pg.evaluate(() => scrollY); await pg.mouse.wheel(0, 120); await t(400); ck(`${s}: mouse wheel scrolls the page`, await pg.evaluate(y => scrollY !== y, y0));
    await pg.evaluate(() => { window._v = ETO.v3d.cur; document.querySelector('#tabs .tab[data-id=parts]').click(); }); await t(400); ck(`${s}: 3D released when leaving`, await pg.evaluate(() => window._v.V === null && !ETO.v3d.cur && !document.querySelector('.v3 canvas'))); await pg.context().close(); };
  const phone = async f => {
    const s = nm(f), pg = await open({ viewport: { width: 360, height: 740 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, colorScheme: 'dark' }, f); await pg.waitForSelector('.v3-st.on', { timeout: 40000 }); const t = ms => pg.waitForTimeout(ms);
    await t(500); ck(`${s}: no sideways overflow at 360 px`, await pg.evaluate(() => document.documentElement.scrollWidth <= 360));
    await pg.evaluate(() => { document.querySelector('.v3').scrollIntoView({ behavior: 'instant' }); scrollBy({ top: -70, behavior: 'instant' }); }); await t(500); if (out) await pg.screenshot({ path: `${out}/${s}-p1.png` });
    await pg.click('[data-a=ex]'); await pg.click('[data-a=fs]'); await t(2300); if (out) await pg.screenshot({ path: `${out}/${s}-p2.png` }); ck(`${s}: full screen opens`, await pg.evaluate(() => document.querySelector('.v3').classList.contains('fs')));
    await pg.click('[data-a=nx]'); await t(1500); if (out) await pg.screenshot({ path: `${out}/${s}-p3.png` }); await pg.goBack(); await t(300); ck(`${s}: back button closes full screen, page stays`, await pg.evaluate(f => !document.querySelector('.v3').classList.contains('fs') && location.hash.includes(f), f));
    await pg.setViewportSize({ width: 740, height: 360 }); await pg.click('[data-a=fs]'); await t(1200); if (out) await pg.screenshot({ path: `${out}/${s}-p4.png` }); await pg.context().close(); };
  // every section: no raw tags on the page, nothing wider than its box (wide tables hide a column)
  const text = async (f, width) => { const pg = await open({ viewport: { width, height: 800 } }, f); await pg.waitForSelector('#tabs .tab', { state: 'attached' }); const bad = [];
    for (const id of await pg.$$eval('#tabs .tab', a => a.map(x => x.dataset.id))) { await pg.evaluate(i => document.querySelector(`#tabs .tab[data-id=${i}]`).click(), id); await pg.waitForTimeout(150);
      bad.push(...await pg.evaluate(id => { const o = [], m = document.querySelector('main') || document.body; if (/<\/?[a-z]+>/i.test(m.innerText)) o.push(id + ': raw tag'); m.querySelectorAll('table').forEach(t => { if (t.offsetWidth > t.parentElement.clientWidth + 1) o.push(id + ': table cut off'); }); return o; }, id)); }
    ck(`${nm(f)}: text and tables fit at ${width} px${bad.length ? ' – ' + bad.join(', ') : ''}`, !bad.length); await pg.context().close(); };
  const none = async f => { const s = nm(f), pg = await open({ viewport: { width: 360, height: 740 }, deviceScaleFactor: 2 }, f, () => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (k) { return /webgl/.test(k) ? null : g.apply(this, arguments); }; });
    await pg.waitForSelector('.v3.no3d'); await pg.click('.v3-c'); ck(`${s}: works without 3D (picture + parts text)`, await pg.evaluate(() => document.querySelector('.v3-p').naturalWidth > 0 && document.querySelector('.v3-in').textContent.includes('What to check'))); await pg.evaluate(() => { document.querySelector('.v3').scrollIntoView({ behavior: 'instant' }); scrollBy({ top: -70, behavior: 'instant' }); }); await pg.waitForTimeout(400); if (out) await pg.screenshot({ path: `${out}/${s}-p5.png` }); await pg.context().close(); };
  for (const f of models) { await Promise.all([parts(f), steps(f), none(f)]); await Promise.all([text(f, 360), text(f, 1200)]); await Promise.all([run(f), tap(f), phone(f)]); }
  console.log(errs.join('\n') || 'no console errors'); console.log(fails || errs.length ? `QA3D FAILED (${fails})` : 'QA3D PASSED'); await b.close(); process.exit(fails || errs.length ? 1 : 0);
})();
