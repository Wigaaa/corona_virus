// Plays every lesson of the motor starter simulator through the marked steps, without the 3D view. node tests/startplay.js [part/parts]
const { chromium } = require('playwright'), path = require('path'); const [a, n] = (process.argv[2] || '1/1').split('/').map(Number);
(async () => {
  const b = await chromium.launch({ args: ['--disable-gpu', '--disable-3d-apis'] }), p = await b.newPage({ viewport: { width: 1200, height: 900 } }); let bad = 0; p.on('pageerror', e => { bad++; console.log('PAGEERR', e.message, (e.stack || '').split('\n')[1]); });
  await p.goto('file://' + path.resolve(__dirname, '../startsim.html')); await p.waitForSelector('.sy-md');
  const K = await p.evaluate(() => Object.keys(ETO.StartCore.FAULTS));
  for (const k of K.filter((k, i) => process.env.F ? process.env.F.split(',').includes(k) : i % n === a - 1)) {
    const r = await p.evaluate(async k => {
      const q = document.querySelector('.sy').sim, z = t => new Promise(r => setTimeout(r, t)), log = [], t0 = performance.now(); q.begin('learn', k); let same = 0, was = '';
      while (performance.now() - t0 < 26000) {
        await z(130); if (q.T.over) return { ok: 1, s: (performance.now() - t0) / 1000, log, dan: q.T.dan.length, res: document.querySelector('.sy-res h3').textContent }; if (q.T.pv) continue; const m = document.querySelector('.sy-msg').textContent, h = q.hl[0]; if (m !== was) { log.push(m); was = m; same = 0; } else same++; if (!h) continue;
        if (/^m/.test(h)) q.setQ(h.slice(1)); else if (h === 'fix') q.repair(q.hl[1].slice(1)); else if (/:/.test(h)) q.place(h); else if (h === 'start' || h === 'stop') { q.down(h); await z(800); q.up(h); await z(250); } else if (h === 'set') await z(300); else { q.down(h); q.up(h); } }
      return { ok: 0, log, hl: q.hl, dan: q.T.dan }; }, k);
    if (!r.ok || r.dan) bad++; console.log(`${r.ok && !r.dan ? 'ok  ' : 'FAIL'} ${k} ${r.ok ? r.s.toFixed(1) + ' s' : JSON.stringify(r.hl)}`); if (process.env.V || !r.ok) r.log.forEach(l => console.log('      ' + l));
  }
  await b.close(); console.log(bad ? `START PLAY FAILED (${bad})` : 'START PLAY PASSED'); process.exit(bad ? 1 : 0);
})();
