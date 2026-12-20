// Drawing audit for the interactive figures of one or more pages in the built single file.
//   node tools/figaudit.js slug[,slug2] [outdir]          – desktop audit + one PNG per figure step
//   node tools/figaudit.js slug[,slug2] [outdir] --phone  – 360 px light & dark: page overflow check + figure PNGs
// Desktop audit, for every step of every figure: text overlapping text, a visible line (wire, arrow, curve, axis,
// bus) crossing a text label, and text outside the drawing. Prints one line per issue and "issues N errors [...]".
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
(async () => {
  const slugs = (process.argv[2] || '').split(',').filter(Boolean);
  const out = process.argv[3] && !process.argv[3].startsWith('--') ? process.argv[3] : path.join(require('os').tmpdir(), 'figaudit');
  const phone = process.argv.includes('--phone');
  fs.mkdirSync(out, { recursive: true });
  const file = 'file://' + path.join(__dirname, '..', 'ETO-Handbook.html');
  const b = await chromium.launch({ executablePath: process.env.CHROME || undefined }).catch(() => chromium.launch());
  const errs = [];
  let issues = 0;
  const open = async (w, h, theme) => {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, colorScheme: theme || 'light' });
    if (theme) await ctx.addInitScript(t => { try { localStorage.setItem('eto:theme', t); } catch (e) { /* ignore */ } }, theme);
    const pg = await ctx.newPage();
    await pg.route(/cloudflareinsights|fonts\.(googleapis|gstatic)/, r => r.abort());
    pg.on('pageerror', e => errs.push('PAGEERR ' + e.message));
    pg.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|ERR_/.test(m.text())) errs.push('CONSOLE ' + m.text()); });
    return pg;
  };
  const audit = pg => pg.evaluate(() => {
    const vis = e => e.getClientRects().length > 0 && getComputedStyle(e).visibility !== 'hidden';
    const R = [];
    document.querySelectorAll('#panel .efig svg').forEach(svg => {
      const sr = svg.getBoundingClientRect();
      const texts = [...svg.querySelectorAll('text')].filter(t => vis(t) && t.textContent.trim()).map(t => ({ s: t.textContent.trim(), r: t.getBoundingClientRect() }));
      const pts = [];
      svg.querySelectorAll('polyline, line, path').forEach(e => {
        if (!vis(e) || e.closest('.hit') || e.classList.contains('hit') || e.classList.contains('hitp')) return;
        const cs = getComputedStyle(e);
        if (cs.stroke === 'none' || cs.strokeOpacity === '0' || parseFloat(cs.strokeWidth) === 0) return;
        if (e.tagName === 'path' && cs.fill !== 'none' && !/w|ar|crv|ax|hull|fp|tl/.test(e.getAttribute('class') || '')) return; // filled shapes are bodies, not lines
        const m = e.getScreenCTM(); if (!m) return;
        const P = (x, y) => ({ x: m.a * x + m.c * y + m.e, y: m.b * x + m.d * y + m.f });
        let L = [];
        if (e.tagName === 'line') L = [P(+e.getAttribute('x1'), +e.getAttribute('y1')), P(+e.getAttribute('x2'), +e.getAttribute('y2'))];
        else if (e.tagName === 'polyline') L = (e.getAttribute('points') || '').trim().split(/\s+/).map(p => p.split(',').map(Number)).map(([x, y]) => P(x, y));
        else { const n = e.getTotalLength(); for (let d = 0; d <= n; d += 2) { const q = e.getPointAtLength(d); L.push(P(q.x, q.y)); } }
        for (let i = 1; i < L.length; i++) { const a = L[i - 1], c = L[i], k = Math.max(1, Math.ceil(Math.hypot(c.x - a.x, c.y - a.y) / 1.5)); for (let j = 0; j <= k; j++) pts.push({ x: a.x + (c.x - a.x) * j / k, y: a.y + (c.y - a.y) * j / k }); }
      });
      const fid = svg.closest('.efig').dataset.id;
      for (let i = 0; i < texts.length; i++) {
        const a = texts[i].r;
        if (a.left < sr.left - 1 || a.right > sr.right + 1 || a.top < sr.top - 1 || a.bottom > sr.bottom + 1) R.push(`${fid}: TEXT OUTSIDE "${texts[i].s}"`);
        for (let j = i + 1; j < texts.length; j++) { const c = texts[j].r; if (Math.min(a.right, c.right) - Math.max(a.left, c.left) > 1 && Math.min(a.bottom, c.bottom) - Math.max(a.top, c.top) > 1) R.push(`${fid}: TEXT/TEXT "${texts[i].s}" | "${texts[j].s}"`); }
        const x1 = a.left + 1.5, x2 = a.right - 1.5, y1 = a.top + 2.5, y2 = a.bottom - 2.5;
        if (pts.some(p => p.x > x1 && p.x < x2 && p.y > y1 && p.y < y2)) R.push(`${fid}: TEXT/LINE "${texts[i].s}"`);
      }
    });
    return R;
  });
  for (const slug of slugs) {
    if (!phone) {
      const pg = await open(1280, 900);
      await pg.goto(file + '#' + slug + '.html');
      const ids = await pg.$$eval('#tabs .tab', a => a.map(x => x.dataset.id));
      for (const id of ids) {
        await pg.evaluate(h => { location.hash = h; }, slug + '.html:' + id);
        await pg.waitForTimeout(60);
        const figs = await pg.$$eval('#panel .efig', a => a.map(f => ({ id: f.dataset.id, n: f.querySelectorAll('.ef-dots i').length })));
        for (const f of figs) {
          const sel = `#panel .efig[data-id="${f.id}"]`;
          const n = Math.max(1, f.n);
          for (let s = 0; s < n; s++) {
            if (s > 0) { await pg.click(`${sel} [data-a="next"]`); await pg.waitForTimeout(60); }
            const r = (await audit(pg)).filter(x => x.startsWith(f.id + ':'));
            r.forEach(x => console.log(`${slug}.html:${id} ${f.id} step${s + 1}: ${x.slice(f.id.length + 2)}`));
            issues += r.length;
            await pg.$eval(sel, e => e.scrollIntoView({ block: 'start' }));
            await (await pg.$(sel)).screenshot({ path: path.join(out, `${slug}__${f.id}-${s + 1}.png`) });
          }
        }
      }
      await pg.context().close();
    } else {
      for (const theme of ['light', 'dark']) {
        const pg = await open(360, 780, theme);
        await pg.goto(file + '#' + slug + '.html');
        const ids = await pg.$$eval('#tabs .tab', a => a.map(x => x.dataset.id));
        for (const id of ids) {
          await pg.evaluate(h => { location.hash = h; }, slug + '.html:' + id);
          await pg.waitForTimeout(60);
          const ov = await pg.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
          if (ov > 1) { issues++; console.log(`${slug}.html:${id} ${theme}: page overflow ${ov}px`); }
          const figs = await pg.$$eval('#panel .efig', a => a.map(f => f.dataset.id));
          for (const fid of figs) {
            const sel = `#panel .efig[data-id="${fid}"]`;
            await pg.evaluate(() => document.querySelectorAll('body *').forEach(e => { const p = getComputedStyle(e).position; if (p === 'sticky' || p === 'fixed') e.style.position = 'static'; }));
            await pg.$eval(sel, e => e.scrollIntoView({ block: 'start' }));
            await (await pg.$(sel)).screenshot({ path: path.join(out, `${slug}__${fid}-360-${theme[0]}.png`) });
          }
        }
        await pg.context().close();
      }
    }
  }
  console.log(`issues ${issues} errors ${JSON.stringify(errs.slice(0, 10))}`);
  await b.close();
  process.exit(issues || errs.length ? 1 : 0);
})();
