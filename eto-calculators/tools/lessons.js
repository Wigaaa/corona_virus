// The lessons of the simulators, read from the simulators themselves, for the page “My training” and the “Practise it” links.
// node tools/lessons.js        writes the line /*learn*/…/*end*/ in assets/sources.js
// node tools/lessons.js check  only compares it, and checks every address in ETO_LINK (page, simulator, lesson)
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), root = path.join(__dirname, '..'), file = path.join(root, 'assets/sources.js');
const KEYS = ['ups', 'avr', 'sp', 'sg', 'bo', 'th', 'loop', 'mm', 'ef', 'prot', 'pid', 'plc', 'start', 'sync', 'pms'];
(async () => {
  const b = await chromium.launch({ args: ['--disable-gpu', '--disable-3d-apis'] }), o = {}; let bad = 0;
  await Promise.all([0, 1, 2].map(async w => { for (const k of KEYS.filter((x, i) => i % 3 === w)) {
    const p = await b.newPage(); await p.addInitScript(() => localStorage.setItem('eto:simlv', 'easy')); await p.goto('file://' + path.join(root, k + 'sim.html')); await p.waitForFunction(() => [...document.querySelectorAll('#panel *')].some(e => e.sim));
    o[k] = await p.evaluate(() => { const q = [...document.querySelectorAll('#panel *')].find(e => e.sim).sim, L = q.LES; return Array.isArray(L) ? { l: L.map(l => [l.k, l.n]), f: Object.keys(q.PB).length } : { l: Object.entries(L).map(([k, l]) => [k, typeof l.t === 'string' ? l.t : l.n]), f: q.faults.length }; }); await p.close(); } }));
  await b.close(); const s = fs.readFileSync(file, 'utf8'), js = JSON.stringify(Object.fromEntries(KEYS.map(k => [k, o[k]]))), m = s.match(/\/\*learn\*\/(.*?)\/\*end\*\//);
  if (process.argv[2] !== 'check') { fs.writeFileSync(file, s.replace(m[0], () => `/*learn*/${js}/*end*/`)); console.log('lessons', KEYS.map(k => `${k} ${o[k].l.length}/${o[k].f}`).join(', ')); }
  else if (m[1] !== js) { bad++; console.log('WRONG lessons in assets/sources.js: run node tools/lessons.js'); }
  global.window = {}; eval(s); const L = window.ETO_LINK, ls = f => fs.existsSync(path.join(root, f + '.html')), GAMES = eval(fs.readFileSync(path.join(root, 'assets/common.js'), 'utf8').match(/const GAMES = (\[.*\]);/)[1]);
  for (const [k, v] of Object.entries(L)) { if (!ls(k)) { bad++; console.log('no page', k); } for (const x of v.split(' ')) { const [q, l] = x.split(':'), gm = GAMES.find(g => g.f === q + '.html'); if (gm ? !ls(q) || !gm.lv[l - 1] : o[q] ? l && !o[q].l.some(z => z[0] === l) : !ls(x)) { bad++; console.log('bad address', k, x); } } }
  // the 3D models a simulator borrows (scripts in its html) must be in SIMUSE of common.js, else its picture does not open on the built site
  const use = JSON.parse(fs.readFileSync(path.join(root, 'assets/common.js'), 'utf8').match(/const SIMUSE = (\{.*?\});/)[1]);
  for (const k of KEYS) { const h = fs.readFileSync(path.join(root, k + 'sim.html'), 'utf8'), js = fs.readFileSync(path.join(root, 'assets/pages', k + 'sim.js'), 'utf8'); for (const [, x] of h.matchAll(/pages\/([a-z0-9]+)3d\.js/g)) if (!(use[k] || []).includes(x) && !(js.includes('ETO.lazy(') && js.includes(`'${x}'`))) { bad++; console.log('SIMUSE:', k, 'needs', x); } }
  console.log(bad ? bad + ' wrong' : 'lessons and links right'); process.exit(bad ? 1 : 0);
})();
