// Pictures to look at, on a wide light screen (w-…) and a dark phone (m-…). Also tells page errors and sideways scrolling.
//   node tools/look.js PAGE OUTDIR [section ids]   – sections of a page of the built site (without ids: all sections)
//   node tools/look.js PAGE OUTDIR --figs          – every step of every drawing, development version, no build needed
// Many pictures in one: python3 tools/sheet.py out.png COLUMNS WIDTH pictures…
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
(async () => {
  const [pg, out, ...ids] = process.argv.slice(2), figs = ids.includes('--figs'), root = path.join(__dirname, '..', figs ? '' : 'site'); fs.mkdirSync(out, { recursive: true });
  const T = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html', '.webp': 'image/webp', '.woff2': 'font/woff2', '.jpg': 'image/jpeg' };
  const s = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html')); fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); }).listen(0);
  const u = `http://127.0.0.1:${s.address().port}/`, b = await chromium.launch({ executablePath: process.env.CHROME || undefined }); let bad = 0;
  await Promise.all([[1280, 900, 'w', 'light'], [360, 780, 'm', 'dark']].map(async ([width, height, n, colorScheme]) => {
    const p = await b.newPage({ viewport: { width, height }, colorScheme }); p.on('pageerror', e => { bad++; console.log(n, 'ERROR', e.message); }); await p.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => r.abort());
    const open = async id => { await p.goto(figs ? `${u}${pg}.html#${id}` : `${u}#${pg}.html${id ? ':' + id : ''}`); await p.waitForTimeout(1000); const o = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (o > 1) { bad++; console.log(n, id, 'wider than the screen by', o); } };
    await open(''); const all = await p.evaluate(() => [...new Set([...document.querySelectorAll('.tabs [data-id]')].map(e => e.dataset.id))]), L = ids.filter(x => x !== '--figs'); if (n === 'w') { console.log('sections:', all.join(' ')); L.filter(x => !all.includes(x)).forEach(x => { bad++; console.log('no such section:', x); }); }
    for (const id of L.length ? L : all) {
      await open(id); if (!figs) { await p.screenshot({ path: `${out}/${n}-${id}.png`, fullPage: n === 'w' }); continue; }
      for (const f of await p.$$('figure.efig')) { const k = await f.getAttribute('data-id'), c = await f.evaluate(e => e.querySelectorAll('.ef-dots i').length) || 1; for (let i = 0; i < c; i++) { if (i) await f.evaluate(e => e.querySelector('[data-a=next]').click()); await p.waitForTimeout(400); await f.screenshot({ path: `${out}/${n}-${k}-${i + 1}.png` }); } }
    }
  }));
  await b.close(); s.close(); console.log(bad ? bad + ' problems' : 'no errors', '– pictures in', out); process.exit(bad ? 1 : 0);
})();
