// arrows in the 3D picture of the simulators, the automatic full screen and the CHECK list (PID, PLC), with real clicks: node tests/simarrows.js ups,avr [W H]
const { chromium } = require('playwright'), path = require('path'), W = +process.argv[3] || 360, H = +process.argv[4] || 740;
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] }); let bad = 0;
  for (const k of (process.argv[2] || 'ups').split(',')) {
    const p = await b.newPage({ viewport: { width: W, height: H } }), er = []; p.on('pageerror', e => er.push(e.message)); await p.addInitScript(() => { window.ETO_3DQ = 'high'; });
    await p.goto('file://' + path.resolve(__dirname, '..', k + 'sim.html')); await p.waitForSelector('.sy-md'); const go = await p.$('.smn-go'); if (!!go !== (W < 768)) throw Error(k + ': message for small screens ' + !!go); if (go) await go.click(); await p.click('.sy-md button'); await p.waitForFunction(() => { const q = document.querySelector('.sy').sim; return q.api && q.api.V; }, null, { timeout: 30000 });
    await p.evaluate(() => { const e = document.querySelector('[data-z=self]'); if (e) e.click(); }); await p.waitForTimeout(1500);
    const st = () => p.evaluate(() => { const r = document.querySelector('.sy'), V = r.sim.api.V, X = window.P0 || (window.P0 = (t => [t.x, t.y, t.z])(V.cam().t)), c = V.proj(X) || [0, 0], w = document.querySelector('.sy-vw'); return { c: c.map(Math.round), m: [...r.querySelectorAll('.sy-seg .on')].map(e => e.textContent).join() + (r.querySelector('.ez-h span') || {}).textContent + w.value, fs: r.classList.contains('fs'), on: r.classList.contains('on') }; });
    const still = async () => { let a = await st(); for (let i = 0; i < 12; i++) { await p.waitForTimeout(350); const z = await st(); if (Math.hypot(z.c[0] - a.c[0], z.c[1] - a.c[1]) < 1) return z; a = z; } return a; };
    const s0 = await still(), out = []; if (!s0.fs) out.push('no full screen'); if (await p.$('[data-o=fs]')) out.push('old box is still there');
    for (const [n, i, d] of [['right', 0, 1], ['left', 0, -1], ['up', 1, -1], ['down', 1, 1]]) {
      const e = await p.$('.v3-a.' + n), bx = await e.boundingBox(), hit = await p.evaluate(([x, y, n]) => { const t = document.elementFromPoint(x, y); return !!t && !!t.closest('.v3-a.' + n); }, [bx.x + bx.width / 2, bx.y + bx.height / 2, n]); if (!hit) { out.push(n + ' is covered'); continue; }
      const a = await st(); await p.mouse.move(bx.x + bx.width / 2, bx.y + bx.height / 2); await p.mouse.down(); await p.waitForTimeout(500); await p.mouse.up(); await p.waitForTimeout(500); const z = await st(); if ((z.c[i] - a.c[i]) * d < 8) out.push(`${n} moved ${z.c[i] - a.c[i]}`); if (z.m !== s0.m || !z.on) out.push(n + ' changed ' + z.m);
    }
    await p.click('.v3-a.right'); await p.waitForTimeout(400); await p.click('.v3-md'); await p.waitForTimeout(500); const e = await still(); if (Math.hypot(e.c[0] - s0.c[0], e.c[1] - s0.c[1]) > 6) out.push('back: ' + s0.c + ' → ' + e.c); if (e.m !== s0.m) out.push('back changed ' + e.m);
    if (k === 'pid' || k === 'plc') { // every button of the CHECK list must give its result
      await p.evaluate(() => { const q = document.querySelector('.sy').sim; q.begin('test', ''); q.down('chk'); q.up('chk'); }); for (const c of await p.$$eval('.sy-res [data-c]', e => e.map(x => x.dataset.c))) { await p.click(`.sy-res [data-c="${c}"]`); if (!await p.$('.sy-res [class$="-fd"]')) { out.push('CHECK button ' + c + ' gives nothing'); break; } }
    }
    if (er.length) out.push(er[0].slice(0, 200)); if (out.length) bad++; console.log(k, out.length ? out.join(' | ') : 'ok'); await p.close();
  }
  await b.close(); console.log(bad ? 'FAILED' : 'PASSED'); process.exit(bad ? 1 : 0);
})();
