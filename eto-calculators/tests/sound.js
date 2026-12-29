// sound of the simulators: every one makes sound, the button stops it, nothing clips, no errors. node tests/sound.js [ef,plc,…]
const { chromium } = require('playwright');
const T = {
  sync: [['q.begin("learn")', 'e1'], ['q.M.open(1)', 'horn']], start: [['q.begin("learn","l3");q.down("start")', 'h0'], ['q.up("start")', '']], pid: [['q.begin("free","")', 'e'], ['q.M.out=92', '']], plc: [['q.begin("learn","unl")', ''], ['q.M.sel="M"', 'c']], ef: [['q.begin("free","st")', 'horn'], ['q.act("i440")', 'h']],
  prot: [['q.begin("free","free")', 'm'], ['document.querySelector(".pr-ev").value="B";q.act("go");q.act("go")', 'horn']],
  mm: [['q.begin("free","free")', 'h'], ['q.act("tt");q.act("kn:4");q.act("cont")', 'b']],
  loop: [['q.begin("learn","loop")', 'e'], ['q.act("on");q.act("mode");q.act("k1")', 'h']],
  avr: [['q.begin("free","free")', ''], ['q.act("start")', 'h']],
  ups: [['q.begin("free","free")', 'm'], ['q.act("lf");q.act("le")', 'b']],
  sp: [['q.begin("free","free")', ''], ['q.act("brk")', 'm']],
  sg: [['q.begin("free","free")', 'm1'], ['q.view("sg");q.act("w:35")', 'h']],
  bo: [['q.begin("free","free")', 't'], ['q.view("pr")', 'n']],
  th: [['q.begin("free","free")', 'h'], ['q.act("go:e")', 'm']]
};
(async () => {
  const L = process.argv[2] ? process.argv[2].split(',') : ['sync', 'start', 'pid', 'plc', 'ef', 'prot', 'mm', 'loop', 'avr', 'ups', 'sp', 'sg', 'bo', 'th'], b = await chromium.launch({ args: ['--autoplay-policy=user-gesture-required', '--disable-gpu', '--disable-webgl', '--disable-software-rasterizer'] }); let bad = 0;
  await Promise.all(L.map(async k => {
    const p = await b.newPage({ viewport: { width: 1200, height: 850 } }), er = []; p.on('pageerror', e => er.push(e.message)); await p.goto(`file://${process.cwd()}/${k}sim.html`); await p.waitForSelector('.sy-md'); await p.click('.sy-go .sy-md [data-m=learn]'); await p.waitForTimeout(400);
    const lis = () => p.evaluate(() => new Promise(r => { const s = document.querySelector('.sy').sim, n = s.sn || s.S.sn, a = n.cx.createAnalyser(); a.fftSize = 2048; n.out.connect(a); const d = new Float32Array(2048); let e = 0, pk = 0, c = 0; const t = setInterval(() => { a.getFloatTimeDomainData(d); for (const x of d) { e += x * x; pk = Math.max(pk, Math.abs(x)); } if (++c > 24) { clearInterval(t); n.out.disconnect(a); r([Math.sqrt(e / c / 2048), pk, Object.keys(n.level).filter(k => n.level[k].g.gain.value > 0.003).join(' ')]); } }, 60); }));
    const out = []; for (const [c, v] of T[k]) { await p.evaluate(c => { window.q = document.querySelector('.sy').sim; (0, eval)(c); if (q.S && q.S.shut) q.S.shut(); /* the start sheet of a lesson stops the time */ }, c); await p.waitForTimeout(300); const r = await lis(); out.push(`${r[0].toFixed(3)}/${r[1].toFixed(2)} [${r[2]}]`); if (r[1] > 1.6 || (v && !r[2].split(' ').includes(v))) { bad++; out.push('WRONG, expected ' + v); } }
    const B = await p.$('[data-x=snd]'); await B.click(); await p.waitForTimeout(700); const q = await lis(); if (q[1] > 0.002) { bad++; out.push('not quiet ' + q[1]); } if (await B.getAttribute('aria-pressed') !== 'false') { bad++; out.push('button'); } if (er.length) { bad++; out.push(er[0]); } console.log(k, out.join(' | '), 'off', q[1].toFixed(4)); await p.close();
  })); console.log(bad ? bad + ' failed' : 'PASSED'); await b.close(); process.exit(bad ? 1 : 0);
})();
