// Plays every lesson of the motor starter simulator through the marked steps, without the 3D view, 8 lessons at the same time (about a minute). node tests/startplay.js   F=tim,swap only these   V=1 with all messages
const { chromium } = require('playwright'), path = require('path');
(async () => {
  const b = await chromium.launch({ args: ['--disable-gpu', '--disable-3d-apis'] }); let bad = 0, todo = null;
  const work = async () => {
    const p = await (await b.newContext({ viewport: { width: 1200, height: 900 } })).newPage(); await p.addInitScript(() => localStorage.setItem('eto:simlv', 'expert')); p.on('pageerror', e => { bad++; console.log('PAGEERR', e.message, (e.stack || '').split('\n').slice(1, 3).join(' ')); });
    await p.goto('file://' + path.resolve(__dirname, '../startsim.html')); await p.waitForSelector('.sy-md'); const all = await p.evaluate(() => Object.keys(ETO.StartCore.FAULTS)); if (!todo) todo = all.filter(k => !process.env.F || process.env.F.split(',').includes(k)).reverse();
    for (let k; (k = todo.pop());) {
      const r = await p.evaluate(async k => {
        const q = document.querySelector('.sy').sim, z = t => new Promise(r => setTimeout(r, t)), log = [], t0 = performance.now(); q.begin('learn', k); let same = 0, was = '';
        while (performance.now() - t0 < 50000) {
          await z(130); if (q.T.over) return { ok: 1, s: (performance.now() - t0) / 1000, log, dan: q.T.dan.length, bad: q.T.bad.length, res: document.querySelector('.sy-res h3').textContent }; if (q.T.pv) continue; const m = document.querySelector('.sy-msg').textContent, h = q.hl[0]; if (m !== was) { log.push(m); was = m; same = 0; } else same++; if (!h) continue;
          if (/^m[^:]*$/.test(h) && h.length < 4) q.setQ(h.slice(1)); else if (h === 'fix') q.repair(q.hl[1].slice(1)); else if (/:/.test(h)) q.place(h); else if (/^(start|stop|rev)$/.test(h)) { q.down(h); await z(800); q.up(h); await z(250); } else if (h === 'set') await z(300); else { q.down(h); q.up(h); await z(150); } }
        return { ok: 0, log, hl: q.hl, dan: q.T.dan }; }, k);
      if (!r.ok || r.dan) bad++; console.log(`${r.ok && !r.dan ? 'ok  ' : 'FAIL'} ${k} ${r.ok ? r.s.toFixed(1) + ' s, ' + r.res : JSON.stringify(r.hl) + ' ' + r.dan}`); if (process.env.V || !r.ok) (process.env.V ? r.log : r.log.slice(-8)).forEach(l => console.log('      ' + l));
    }
  };
  await Promise.all(Array.from({ length: 8 }, work)); await b.close(); console.log(bad ? `START PLAY FAILED (${bad})` : 'START PLAY PASSED'); process.exit(bad ? 1 : 0);
})();
