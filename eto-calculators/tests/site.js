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
    await p.goto(url); const all = await p.evaluate(() => ETO.PAGES.map(x => [x.f, x.t]).concat([['tips.html', ''], ['stats.html', ''], ['training.html', '']])); list = list || all.slice();
    while (list.length) {
      const [f, t] = list.shift(); at = f;
      await p.evaluate(h => { location.hash = h; }, f);
      const ok = await p.waitForFunction(f => { const a = document.getElementById('app'); return a.style.display !== 'none' && a.querySelector('h1') && (localStorage.getItem('eto:recent') || '').startsWith('["' + f); }, f, { timeout: t === 'model' ? 40000 : 15000 }) /* several big 3D pages are drawn at once without a graphics card */.then(() => 1, () => 0);
      if (!ok) { bad.push(f + ': did not open'); continue; }
      const q = await p.evaluate(() => ({ s: document.querySelectorAll('#tabs .tab').length, txt: document.getElementById('panel').innerText.length, quiz: !!document.querySelector('#tabs [data-id=quiz]'), src: !!document.querySelector('#tabs [data-id=sources],#tabs [data-id=refs]') }));
      if (!q.s || q.txt < 80) bad.push(`${f}: empty (${q.s} sections, ${q.txt} letters)`);
      if (t === 'guide' && (!q.src || !q.quiz && !NOQUIZ.includes(f))) bad.push(`${f}: guide without ${q.quiz ? 'sources' : 'quiz'}`);
      done++;
    }
    await c.close();
  };
  // opened by a real click: the page file is read ahead on pointer-over and arrives long before the shared files
  const click = async () => {
    const c = await b.newContext({ reducedMotion: 'reduce' });
    for (const [cat, f] of [['3d-models', 'motor3d.html'], ['3d-models', 'ups3d.html'], ['topic/guide-power-and-electrical', null]]) {
      const p = await c.newPage(); await p.route(/^https:/, r => r.abort());
      await p.route(/assets\/(v3d|sources)\.js/, async r => { await new Promise(ok => setTimeout(ok, 1500)); r.continue(); });
      await p.goto(url + '#' + cat); const a = p.locator(f ? `a[href="#${f}"]` : '#topicView .cards a').first(); await a.hover(); await p.waitForTimeout(700); await a.click();
      const ok = await p.waitForFunction(() => { const x = document.getElementById('app'); return x.style.display !== 'none' && x.querySelector('#panel') && x.querySelector('#panel').innerText.length > 80; }, null, { timeout: 15000 }).then(() => 1, () => 0);
      const q = ok && await p.evaluate(() => ({ err: /Calculation error/.test(document.getElementById('panel').innerText), v3: !!document.querySelector('#panel .v3'), src: !!document.querySelector('#tabs [data-id=sources]') }));
      if (!ok || q.err || f && !q.v3 || !q.src) bad.push(`click on ${f || cat}: ${JSON.stringify(q)}`); else done++;
      await p.close();
    }
    // the glossary opened directly, with a slow word list
    const g = await c.newPage(); await g.route(/^https:/, r => r.abort());
    await g.route(/assets\/glossary\.js/, async r => { await new Promise(ok => setTimeout(ok, 800)); r.continue(); });
    await g.goto(url + '#glossary.html');
    if (await g.waitForFunction(() => document.querySelectorAll('#panel .gli').length > 100, null, { timeout: 10000 }).then(() => 1, () => 0)) done++; else bad.push('glossary without terms');
    await c.close();
    // phone and tablet: the page and the blocks in it never scroll sideways
    for (const w of [360, 768]) {
      const m = await b.newContext({ viewport: { width: w, height: 800 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce' }), p = await m.newPage(); await p.route(/^https:/, r => r.abort());
      for (const v of ['', '#3d-models', '#simulators', '#glossary.html', '#motor.html:meth', '#harmonics.html:thdi', '#pmssim.html', '#pumps.html:trouble', '#msb3d.html', '#cable.html:size']) {
        await p.goto('about:blank'); await p.goto(url + v); await p.waitForTimeout(700);
        const x = await p.evaluate(() => { const r = document.documentElement.scrollWidth > innerWidth ? ['page'] : []; document.querySelectorAll('body *').forEach(e => { if (e.offsetParent && e.scrollWidth > e.clientWidth + 2 && /auto|scroll/.test(getComputedStyle(e).overflowX)) r.push(e.tagName + '.' + e.className); }); return r; });
        if (x.length) bad.push(`${w} px ${v || 'home'} scrolls sideways: ${x.join(', ')}`); else done++;
      }
      await m.close();
    }
  };
  if (process.argv[2] === 'click') list = []; else await Promise.all([1, 2, 3].map(work));
  await click(); await b.close(); srv.close();
  console.log(bad.join('\n')); console.log(bad.length ? `SITE FAILED (${bad.length})` : `SITE PASSED: ${done} pages`); process.exit(bad.length ? 1 : 0);
})();
