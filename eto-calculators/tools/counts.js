// The numbers shown on the home page, the About page and in README.md, counted from the code itself.
// Loads common.js and every page file in a sandbox and prints JSON. build_single_file.py writes the result into the pages at every build.
//   node tools/counts.js          – JSON
//   node tools/counts.js data     – JSON for the page “Handbook in numbers” (assets/pages/stats.js): totals, topics, standards with their pages
//   node tools/counts.js check    – compares with the numbers now written in index.html, about.html and README.md
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..'), rd = f => fs.readFileSync(path.join(root, f), 'utf8');
const noop = new Proxy(function () {}, { get: (t, k) => k === Symbol.toPrimitive ? () => '' : noop, apply: () => noop, construct: () => noop });
const win = { ETO_BUNDLE: true, innerWidth: 1200, innerHeight: 900, addEventListener() {}, matchMedia: () => ({ matches: false, addEventListener() {} }), localStorage: { getItem: () => null, setItem() {} },
  MutationObserver: function () { this.observe = () => {}; }, location: { hash: '', pathname: '/index.html', search: '' }, navigator: { userAgent: '' }, document: noop, setTimeout() {}, console };
win.window = win; win.self = win; win.globalThis = win;
const ctx = vm.createContext(win), run = (f, t) => vm.runInContext(t || rd(f), ctx, { filename: f });
run('assets/common.js', rd('assets/common.js').replace('const BUNDLE = !!window.ETO_BUNDLE, REG = {};', 'const BUNDLE = true, REG = window.__REG = {};'));
['assets/quiz.js', 'assets/glossary.js', 'assets/testkit.js', 'assets/simsound.js', 'assets/simroom.js', 'assets/synccore.js', 'assets/startcore.js', 'assets/startboard.js', 'assets/startplan.js', 'assets/starteasy.js', 'assets/synceasy.js', 'assets/simeasy.js', 'assets/pmseasy.js', 'assets/simshell.js', 'assets/pidcore.js', 'assets/pidrig.js', 'assets/pideasy.js', 'assets/plccore.js', 'assets/plcrig.js', 'assets/plceasy.js', 'assets/efcore.js', 'assets/efrig.js', 'assets/efeasy.js', 'assets/protcore.js', 'assets/protrig.js', 'assets/proteasy.js', 'assets/mmcore.js', 'assets/mmrig.js', 'assets/mmeasy.js', 'assets/loopcore.js', 'assets/looprig.js', 'assets/loopeasy.js', 'assets/avrcore.js', 'assets/avrrig.js', 'assets/avreasy.js', 'assets/upscore.js', 'assets/upsrig.js', 'assets/upseasy.js', 'assets/spcore.js', 'assets/sprig.js', 'assets/speasy.js', 'assets/sgcore.js', 'assets/sgrig.js', 'assets/sgeasy.js', 'assets/bocore.js', 'assets/borig.js', 'assets/boeasy.js', 'assets/thcore.js', 'assets/thrig.js', 'assets/theasy.js', 'assets/sources.js'].forEach(f => run(f));
const { PAGES, SIMS, GROUPS } = win.ETO, n = t => PAGES.filter(p => p.t === t).length;
// Standards and rules named in the reference lists of the pages. One publication counts once, whatever its year or how often it is cited;
// each part of a series (IEC 60034-1, IEC 60034-30-1) is its own publication, a series named without a part counts only if no part is named. SOLAS counts as one.
function standards(r) {
  const out = [], add = x => out.push(x.replace(/\s+/g, ' ').trim());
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
  return out;
}
let calcs = 0; const figs = new Set(), std = new Map(), docs = new Set(), SRC = win.ETO_SRC, per = {}; let words = 0, tables = 0;
const text = h => String(h).replace(/<svg[\s\S]*?<\/svg>|<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' ');
const wc = h => text(h).split(/\s+/).filter(w => /[A-Za-z]{2}/.test(w)).length;
let parts = 0, steps = 0; const seen3d = new Set(); // a 3D model tells its parts and the steps of its running mode
win.ETO.v3d = { model(o) { if (!seen3d.has(o.id)) { seen3d.add(o.id); parts += o.parts.length; per[win.ETO_FILE].p = o.parts.length; steps += (o.path || []).length; words += wc(o.parts.flat().concat((o.path || []).flatMap(x => [x.t, x.d])).filter(x => typeof x === 'string').join(' ')); } return ''; } };
for (const p of PAGES) {
  win.ETO_FILE = p.f; run('assets/pages/' + p.f.replace('.html', '.js'));
  const cfg = win.__REG[p.f]; if (!cfg) throw new Error('page did not register: ' + p.f);
  const me = per[p.f] = { s: 0, d: 0, c: 0, q: (win.ETO_QUIZ[p.f.slice(0, -5)] || []).length };
  // standards named on the page: its reference list and, on guides, its source list
  const src = (SRC.G[p.f.slice(0, -5)] || []); src.forEach(k => docs.add(k));
  for (const r of (cfg.refs || []).concat(src, src.map(k => SRC.D[k][1]))) for (const x of standards(r)) (std.get(x) || std.set(x, new Set()).get(x)).add(p.f);
  words += wc(cfg.title + ' ' + cfg.subtitle);
  for (const c of cfg.calcs || []) {
    const inputs = Array.isArray(c.inputs) ? c.inputs : [];
    me.s++; if (p.t === 'calc' && inputs.length) { calcs++; me.c++; }                       // a calculator = a section with inputs on a calculator page
    const v = {}; inputs.forEach(i => { v[i.k] = i.t === 'table' ? i.v.map(r => Object.assign({}, r)) : i.v; });
    const fg = c.fig ? c.fig() : ''; let h = fg; const r = c.run ? c.run(v) : null; if (r) h += JSON.stringify([r.html, r.head]);
    const all = [c.title, c.desc, c.formula, fg, r && r.html].filter(Boolean).join(' '); words += wc(all); tables += (r && r.html && String(r.html).match(/<table/g) || []).length;
    if (p.t === 'model') continue;                                      // 3D models are counted as models, not as drawings
    for (const m of h.matchAll(/class=\\?"efig[^>]*? id=\\?"fg-([^"\\]+)/g)) if (!figs.has(p.f + '#' + m[1])) { figs.add(p.f + '#' + m[1]); me.d++; } // a drawing with parts to tap or steps to play
  }
}
const series = new Map(); for (const [s, p] of [...std]) if ([...std.keys()].some(t => t.startsWith(s + '-'))) { series.set(s, p); std.delete(s); }
const Q = Object.values(win.ETO_QUIZ), N = {
  pages: PAGES.length, guides: n('guide'), models: n('model'), calcPages: PAGES.filter(p => p.t === 'calc' && !p.sim).length, calcs, sims: SIMS.length, figs: figs.size,
  quizzes: Q.length, questions: Q.reduce((a, q) => a + q.length, 0), terms: win.ETO_GLOSS.terms.length, standards: std.size,
  gGuide: GROUPS.filter(g => g.sec === 'guide').length, gCalc: GROUPS.filter(g => g.sec === 'calc').length, gModel: GROUPS.filter(g => g.sec === 'model').length };
// the page “Handbook in numbers”: more totals, numbers of every page, every standard with the pages that name it
const FROM = { IMO: /^(SOLAS|MARPOL|COLREG|STCW|(MSC|MEPC|A)\.\d)/, EU: /\/(EU|EC)$/, 'US CFR': / CFR /, IACS: /^IACS/, ITU: /^ITU/, DNV: /^DNV/ }, from = x => Object.keys(FROM).find(k => FROM[k].test(x)) || x.split(' ')[0].split('/')[0];
const titles = {}; Object.entries(SRC.D).forEach(([k, d]) => { const x = standards(k); if (x.length === 1 && (x[0] === k || k === 'SOLAS')) titles[x[0]] = d[1].replace(/^[^–]*– /, ''); });
const tidy = m => [...m].map(([x, p]) => [x, from(x), titles[x] || '', [...p].map(f => f.slice(0, -5)).join(' ')]).sort((a, b) => a[0].localeCompare(b[0], 'en', { numeric: true }));
const DATA = { n: Object.assign({}, N, { sections: Object.values(per).reduce((a, x) => a + x.s, 0), parts, steps, tables, docs: docs.size, words: Math.round(words / 1000) * 1000 }),
  pg: Object.fromEntries(Object.entries(per).map(([f, x]) => [f.slice(0, -5), [x.s, x.d, x.q, x.c, x.p || 0]])), std: tidy(std), ser: tidy(series).map(x => (/Part \d/.test(x[2]) && (x[2] = ''), x)) };
if (process.argv[2] === 'data') { process.stdout.write(JSON.stringify(DATA)); process.exit(); }
if (process.argv[2] === 'list') { console.log([...std.keys()].sort().join('\n')); process.exit(); }
if (process.argv[2] !== 'check') { process.stdout.write(JSON.stringify(N)); process.exit(); }
let bad = 0; const eq = (where, got, want) => { if (+got !== want) { bad++; console.log(`WRONG ${where}: shows ${got}, the code has ${want}`); } }, idx = rd('index.html'), ab = rd('about.html'), rm = rd('README.md');
Object.entries({ nPages: 'pages', nGuide: 'guides', sGuide: 'guides', nFigs: 'figs', nModels: 'models', sModels: 'models', nCalcs: 'calcs', sCalcs: 'calcs', nCalc: 'calcPages', nSims: 'sims', sSims: 'sims', gGuide: 'gGuide', gCalc: 'gCalc', gModel: 'gModel' }).forEach(([id, k]) => eq('home page ' + id, (idx.match(new RegExp(`id="${id}">(\\d+)<`)) || [])[1], N[k]));
Object.entries({ stC: 'calcs', stG: 'guides', stQ: 'quizzes', stS: 'standards' }).forEach(([id, k]) => { const m = ab.match(new RegExp(`data-cnt="(\\d+)" id="${id}">(\\d+)<`)) || []; eq('About ' + id, m[1], N[k]); eq('About text ' + id, m[2], N[k]); });
{ const m = rd('assets/pages/stats.js').match(/\/\*data\*\/(.*?)\/\*end\*\//); if (!m || m[1] !== JSON.stringify(DATA)) { bad++; console.log('WRONG assets/pages/stats.js: old data, run the build'); } }
const m = rm.match(/\*\*(\d+) pages · (\d+) calculator pages \((\d+) calculators\) \+ (\d+) guides \+ (\d+) 3D models \+ (\d+) simulators · (\d+) interactive drawings · (\d+) quizzes \/ (\d+) questions · (\d+) standards cited · (\d+)-term glossary\*\*/) || [];
['pages', 'calcPages', 'calcs', 'guides', 'models', 'sims', 'figs', 'quizzes', 'questions', 'standards', 'terms'].forEach((k, i) => eq('README ' + k, m[i + 1], N[k]));
console.log(bad ? bad + ' wrong' : 'all numbers match the code', JSON.stringify(N)); process.exit(bad ? 1 : 0);
