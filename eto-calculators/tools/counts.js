// The numbers shown on the home page, the About page and in README.md, counted from the code itself.
// Loads common.js and every page file in a sandbox and prints JSON. build_single_file.py writes the result into the pages at every build.
//   node tools/counts.js          – JSON
//   node tools/counts.js check    – compares with the numbers now written in index.html, about.html and README.md
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..'), rd = f => fs.readFileSync(path.join(root, f), 'utf8');
const noop = new Proxy(function () {}, { get: (t, k) => k === Symbol.toPrimitive ? () => '' : noop, apply: () => noop, construct: () => noop });
const win = { ETO_BUNDLE: true, innerWidth: 1200, innerHeight: 900, addEventListener() {}, matchMedia: () => ({ matches: false, addEventListener() {} }), localStorage: { getItem: () => null, setItem() {} },
  MutationObserver: function () { this.observe = () => {}; }, location: { hash: '', pathname: '/index.html', search: '' }, navigator: { userAgent: '' }, document: noop, setTimeout() {}, console };
win.window = win; win.self = win; win.globalThis = win;
const ctx = vm.createContext(win), run = (f, t) => vm.runInContext(t || rd(f), ctx, { filename: f });
run('assets/common.js', rd('assets/common.js').replace('const BUNDLE = !!window.ETO_BUNDLE, REG = {};', 'const BUNDLE = true, REG = window.__REG = {};'));
['assets/quiz.js', 'assets/glossary.js', 'assets/synccore.js'].forEach(f => run(f));
const { PAGES, SIMS, GROUPS } = win.ETO, n = t => PAGES.filter(p => p.t === t).length;
let calcs = 0; const figs = new Set(), refs = new Set();
for (const p of PAGES) {
  win.ETO_FILE = p.f; run('assets/pages/' + p.f.replace('.html', '.js'));
  const cfg = win.__REG[p.f]; if (!cfg) throw new Error('page did not register: ' + p.f);
  (cfg.refs || []).forEach(r => refs.add(r));
  for (const c of cfg.calcs || []) {
    const inputs = Array.isArray(c.inputs) ? c.inputs : [];
    if (p.t === 'calc' && inputs.length) calcs++;                       // a calculator = a section with inputs on a calculator page
    if (p.t === 'model') continue;                                      // 3D models are counted as models, not as drawings
    const v = {}; inputs.forEach(i => { v[i.k] = i.t === 'table' ? i.v.map(r => Object.assign({}, r)) : i.v; });
    let h = c.fig ? c.fig() : ''; const r = c.run ? c.run(v) : null; if (r) h += JSON.stringify([r.html, r.head]);
    for (const m of h.matchAll(/class=\\?"efig[^>]*? id=\\?"fg-([^"\\]+)/g)) figs.add(p.f + '#' + m[1]); // a drawing with parts to tap or steps to play
  }
}
// Standards and rules named in the reference lists of the pages. One publication counts once, whatever its year or how often it is cited;
// each part of a series (IEC 60034-1, IEC 60034-30-1) is its own publication, a series named without a part counts only if no part is named. SOLAS counts as one.
const std = new Set(), add = x => std.add(x.replace(/\s+/g, ' ').trim());
for (const r of refs) {
  if (/\bSOLAS\b/.test(r)) add('SOLAS');
  if (/\bMARPOL\b/.test(r)) add('MARPOL');
  if (/\bCOLREG/.test(r)) add('COLREG');
  if (/\bSTCW\b/.test(r)) add('STCW');
  for (const m of r.matchAll(/\b(IEC|ISO|IEEE|EN|NFPA|ASTM|DIN|VDE|BS|NMEA|EEMUA|CISPR|API|ANSI|UL|NEMA)(?:\/(?:IEC|IEEE|ISO|EN|TS|TR|PAS))*(?: (?:RP|Spec|STD|TS|TR|EN|ISO|IEC|VDE))* ?-?((?:C|MG|B|D)?\d[\d.]*[A-Z]{0,2}(?:-\d+)*)/g)) if (!/^EN\d/.test(m[0])) add(m[1] + ' ' + m[2].replace(/-(19|20)\d\d$/, '').replace(/\.$/, ''));
  for (const m of r.matchAll(/\bNAMUR ?NE ?(\d+)/g)) add('NAMUR NE ' + m[1]);
  for (const m of r.matchAll(/\bITU-R M\. ?(\d+)/g)) add('ITU-R M.' + m[1]);
  for (const m of r.matchAll(/\b(MSC|MEPC)\.(\d)\/Circ\. ?(\d+)/g)) add(`${m[1]}.${m[2]}/Circ.${m[3]}`);
  for (const m of r.matchAll(/\b(MSC|MEPC|A)\.(\d{2,4})\b(?!\/Circ)/g)) add(`${m[1]}.${m[2]}`);
  for (const m of r.matchAll(/\b(?:IACS )?UR ([EMZFPDSW]\d+)/g)) add('IACS UR ' + m[1]);
  for (const m of r.matchAll(/\bDNV-(OS|RP|ST|CG|SI|RU)-?([A-Z]*-?\w*\d+)/g)) add(`DNV-${m[1]}-${m[2]}`);
  for (const m of r.matchAll(/\b(\d\d) CFR (\d+)/g)) add(`${m[1]} CFR ${m[2]}`);
  for (const m of r.matchAll(/\b(20\d\d\/\d+)\/(EU|EC)\b/g)) add(`${m[1]}/${m[2]}`);
}
for (const s of [...std]) if ([...std].some(t => t.startsWith(s + '-'))) std.delete(s);
const Q = Object.values(win.ETO_QUIZ), N = {
  pages: PAGES.length, guides: n('guide'), models: n('model'), calcPages: PAGES.filter(p => p.t === 'calc' && !p.sim).length, calcs, sims: SIMS.length, figs: figs.size,
  quizzes: Q.length, questions: Q.reduce((a, q) => a + q.length, 0), terms: win.ETO_GLOSS.terms.length, standards: std.size,
  gGuide: GROUPS.filter(g => g.sec === 'guide').length, gCalc: GROUPS.filter(g => g.sec === 'calc').length, gModel: GROUPS.filter(g => g.sec === 'model').length };
if (process.argv[2] === 'list') { console.log([...std].sort().join('\n')); process.exit(); }
if (process.argv[2] !== 'check') { process.stdout.write(JSON.stringify(N)); process.exit(); }
let bad = 0; const eq = (where, got, want) => { if (+got !== want) { bad++; console.log(`WRONG ${where}: shows ${got}, the code has ${want}`); } }, idx = rd('index.html'), ab = rd('about.html'), rm = rd('README.md');
Object.entries({ nPages: 'pages', nGuide: 'guides', sGuide: 'guides', nFigs: 'figs', nModels: 'models', sModels: 'models', nCalcs: 'calcs', sCalcs: 'calcs', nCalc: 'calcPages', nSims: 'sims', sSims: 'sims', gGuide: 'gGuide', gCalc: 'gCalc', gModel: 'gModel' }).forEach(([id, k]) => eq('home page ' + id, (idx.match(new RegExp(`id="${id}">(\\d+)<`)) || [])[1], N[k]));
Object.entries({ stC: 'calcs', stG: 'guides', stQ: 'quizzes', stS: 'standards' }).forEach(([id, k]) => { const m = ab.match(new RegExp(`data-cnt="(\\d+)" id="${id}">(\\d+)<`)) || []; eq('About ' + id, m[1], N[k]); eq('About text ' + id, m[2], N[k]); });
const m = rm.match(/\*\*(\d+) pages · (\d+) calculator pages \((\d+) calculators\) \+ (\d+) guides \+ (\d+) 3D models \+ (\d+) simulators · (\d+) interactive drawings · (\d+) quizzes \/ (\d+) questions · (\d+) standards cited · (\d+)-term glossary\*\*/) || [];
['pages', 'calcPages', 'calcs', 'guides', 'models', 'sims', 'figs', 'quizzes', 'questions', 'standards', 'terms'].forEach((k, i) => eq('README ' + k, m[i + 1], N[k]));
console.log(bad ? bad + ' wrong' : 'all numbers match the code', JSON.stringify(N)); process.exit(bad ? 1 : 0);
