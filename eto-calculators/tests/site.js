// The website folder site/: every page opens from its own file, by a link and with every section, without an error or a missing file.
//   python3 build_single_file.py; node tests/site.js
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const NOQUIZ = ['troubleshoot.html', 'glossary.html', 'interview.html']; // look-up and question pages, no quiz by design
const root = path.join(__dirname, '..', 'site'), TY = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.webp': 'image/webp', '.jpg': 'image/jpeg' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html')); fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, { 'content-type': TY[path.extname(f)] || 'text/plain' }); r.end(d || ''); }); });
(async () => {
  await new Promise(ok => srv.listen(0, '127.0.0.1', ok)); const url = `http://127.0.0.1:${srv.address().port}/`;
  const b = await chromium.launch(), bad = []; let list = null, done = 0;
  const work = async n => {
    const c = await b.newContext({ reducedMotion: 'reduce' }), p = await c.newPage(); let at = 'home';
    await p.route(/^https:/, r => r.abort());
    p.on('pageerror', e => bad.push(`${at}: ${e.message}`)); p.on('response', r => { if (r.status() >= 400 && !/favicon/.test(r.url())) bad.push(`${at}: missing ${r.url()}`); });
    await p.goto(url); const all = await p.evaluate(() => ETO.PAGES.map(x => [x.f, x.t]).concat([['tips.html', '']])); list = list || all.slice();
    while (list.length) {
      const [f, t] = list.shift(); at = f;
      await p.evaluate(h => { location.hash = h; }, f);
      const ok = await p.waitForFunction(f => { const a = document.getElementById('app'); return a.style.display !== 'none' && a.querySelector('h1') && (localStorage.getItem('eto:recent') || '').startsWith('["' + f); }, f, { timeout: 15000 }).then(() => 1, () => 0);
      if (!ok) { bad.push(f + ': did not open'); continue; }
      const q = await p.evaluate(() => ({ s: document.querySelectorAll('#tabs .tab').length, txt: document.getElementById('panel').innerText.length, quiz: !!document.querySelector('#tabs [data-id=quiz]'), src: !!document.querySelector('#tabs [data-id=sources],#tabs [data-id=refs]') }));
      if (!q.s || q.txt < 80) bad.push(`${f}: empty (${q.s} sections, ${q.txt} letters)`);
      if (t === 'guide' && (!q.src || !q.quiz && !NOQUIZ.includes(f))) bad.push(`${f}: guide without ${q.quiz ? 'sources' : 'quiz'}`);
      done++;
    }
    await c.close();
  };
  await Promise.all([1, 2, 3].map(work)); await b.close(); srv.close();
  console.log(bad.join('\n')); console.log(bad.length ? `SITE FAILED (${bad.length})` : `SITE PASSED: ${done} pages`); process.exit(bad.length ? 1 : 0);
})();
