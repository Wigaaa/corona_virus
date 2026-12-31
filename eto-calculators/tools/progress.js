// Keeps PROGRESS.md (the summary of the handbook) up to date. Only the blocks between <!-- auto:… --> marks are written; the rest is written by hand.
//   node tools/progress.js                     – writes the numbers, the version and the list of topics (the build does this)
//   node tools/progress.js log "what was done" – adds a line for the version in assets/common.js to the release log (tools/release.sh does this)
//   node tools/progress.js find "words"        – do we have it? searches page names, sections, glossary and the words of all pages; prints a short list
//   node tools/progress.js check               – fails when a block is old, the log has no line for this version, or a file named in the text does not exist
const fs = require('fs'), path = require('path'), vm = require('vm'), cp = require('child_process');
const root = path.join(__dirname, '..'), rd = f => fs.readFileSync(path.join(root, f), 'utf8'), F = 'PROGRESS.md', cmd = process.argv[2] || 'write';
const N = JSON.parse(cp.execFileSync('node', [path.join(__dirname, 'counts.js')], { encoding: 'utf8', maxBuffer: 1 << 26 }));
// pages and groups come from common.js, read in a sandbox like in counts.js
const noop = new Proxy(function () {}, { get: (t, k) => k === Symbol.toPrimitive ? () => '' : noop, apply: () => noop, construct: () => noop });
const win = { ETO_BUNDLE: true, innerWidth: 1200, innerHeight: 900, addEventListener() {}, matchMedia: () => ({ matches: false, addEventListener() {} }), localStorage: { getItem: () => null, setItem() {} },
  MutationObserver: function () { this.observe = () => {}; }, location: { hash: '', pathname: '/index.html', search: '' }, navigator: { userAgent: '' }, document: noop, setTimeout() {}, console };
win.window = win; vm.runInContext(rd('assets/common.js'), vm.createContext(win));
const { PAGES, GROUPS, SIMS, VERSION } = win.ETO, P = Object.fromEntries(PAGES.map(p => [p.f, p])), slug = f => f.replace(/\.html$/, '');
const short = p => p.n.replace(/ \(Guide\)$/, '').replace(/ 3D Model$/, '');
const list = (sec, keep) => GROUPS.filter(g => g.sec === sec).map(g => { const x = g.files.map(f => P[f]).filter(p => p && keep(p)); return `- **${g.name}** (${x.length}): ${x.map(p => `${short(p)} \`${slug(p.f)}\``).join(' · ')}`; }).join('\n');
const BLOCK = {
  now: `| | |\n|---|---|\n| Version | **${VERSION}** |\n| Pages | ${N.pages} |\n| Guides | ${N.guides} in ${N.gGuide} topics |\n| Calculators | ${N.calcs} on ${N.calcPages} pages, ${N.gCalc} topics |\n| 3D models | ${N.models} in ${N.gModel} groups |\n| Simulators | ${N.sims} (${SIMS.filter(s => /^https/.test(s[2])).length} of them are websites of their own) |\n| Games | ${PAGES.filter(p => p.t === 'game').length} |\n| Interactive drawings | ${N.figs} |\n| Quizzes / questions | ${N.quizzes} / ${N.questions} |\n| Glossary terms | ${N.terms} |\n| Standards cited | ${N.standards} |`,
  topics: `The word in \`code\` is the page: \`acbasics\` = \`acbasics.html\` + \`assets/pages/acbasics.js\`.\n\n### Guides (${N.guides})\n${list('guide', p => p.t === 'guide')}\n\n### Calculator pages (${N.calcPages})\n${list('calc', p => p.t === 'calc' && !p.sim)}\n\n### 3D models (${N.models})\nThe real machine behind each model is in \`3D-MODELS-LIST.md\`.\n\n${list('model', p => p.t === 'model')}\n\n### Simulators (${N.sims})\n${SIMS.map(s => `- ${s[0]} \`${slug(s[2])}\``).join('\n')}\n\n### Games\n${PAGES.filter(p => p.t === 'game').map(p => `- ${p.n} \`${slug(p.f)}\``).join('\n')}`
};
if (cmd === 'find') {
  // each word may be the beginning of a word: "emerg light" finds Emergency lighting
  const q = process.argv.slice(3).join(' ').toLowerCase().split(/\s+/).filter(Boolean); if (!q.length) { console.log('usage: node tools/progress.js find "words"'); process.exit(1); }
  const w = {}; new Function('window', rd('assets/searchidx.js'))(w); new Function('window', rd('assets/glossary.js'))(w);
  const hit = t => { const x = ' ' + String(t).toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' '); return q.every(k => x.includes(' ' + k)); }, show = (h, a, max) => { if (a.length) console.log(`${h} (${a.length}):\n` + a.slice(0, max).map(x => '  ' + x).join('\n') + (a.length > max ? '\n  …' : '')); return a.length; };
  const S = w.ETO_SIDX, nm = f => (P[f + '.html'] || { n: f }).n, inT = S.filter(x => hit(x[2])), pages = {}; S.filter(x => !hit(x[2]) && hit(x[3])).forEach(x => (pages[x[0]] = pages[x[0]] || []).push(x[2]));
  const n = show('Pages', PAGES.filter(p => hit(p.n)).map(p => `${p.n} \`${slug(p.f)}\``), 15) + show('Named in the description of', PAGES.filter(p => !hit(p.n) && hit(p.d)).map(p => `${p.n} \`${slug(p.f)}\``), 10) + show('Sections', inT.map(x => `${nm(x[0])}: ${x[2]} \`${x[0]}.html#${x[1]}\``), 15) +
    show('Glossary', w.ETO_GLOSS.terms.filter(t => hit(t[1]) || hit(t[2])).map(t => `${t[1]} – ${t[2]}`), 8) + show('Only in the text of', Object.entries(pages).sort((a, b) => b[1].length - a[1].length).map(([f, a]) => `${nm(f)} \`${f}\`: ${a.slice(0, 3).join(', ')}${a.length > 3 ? ' …' : ''}`), 10);
  if (!n) console.log('nothing found; try other or shorter words'); process.exit();
}
const mark = k => new RegExp(`(<!-- auto:${k} -->\\n)[\\s\\S]*?(\\n<!-- /auto:${k} -->)`), old = rd(F); let t = old;
for (const k in BLOCK) { if (!mark(k).test(t)) { console.log(`PROGRESS.md: the marks auto:${k} are missing`); process.exit(1); } t = t.replace(mark(k), (m, a, b) => a + BLOCK[k] + b); }
const has = x => x.includes(`- **${VERSION}** `), readme = rd('README.md'), rm2 = readme.replace(/(-term glossary\*\*) – v[\d.]+/, `$1 – v${VERSION}`);
if (cmd === 'check') {
  const bad = []; if (t !== old) bad.push('numbers or topics are old: run node tools/progress.js'); if (!has(old)) bad.push(`the release log has no line for ${VERSION}: node tools/progress.js log "what was done"`);
  if (rm2 !== readme) bad.push('README.md shows an old version: run node tools/progress.js');
  const dirs = ['', 'assets/', 'assets/pages/', 'tools/', 'tests/'];
  for (const m of old.matchAll(/`([\w./-]+\.(?:js|py|sh|md|css|html))`/g)) if (!dirs.some(d => fs.existsSync(path.join(root, d + m[1])))) bad.push('named in PROGRESS.md but not there: ' + m[1]);
  console.log(bad.length ? 'PROGRESS.md: ' + bad.join('\nPROGRESS.md: ') : `PROGRESS.md is up to date (${VERSION})`); process.exit(bad.length ? 1 : 0);
}
if (cmd === 'log') {
  const what = process.argv[3]; if (!what) { console.log('usage: node tools/progress.js log "what was done"'); process.exit(1); }
  if (!has(t)) t = t.replace('<!-- log -->\n', () => `<!-- log -->\n- **${VERSION}** ${new Date().toISOString().slice(0, 10)} – ${what}\n`);
  if (!has(t)) { console.log('PROGRESS.md: the mark <!-- log --> is missing'); process.exit(1); }
}
if (t !== old) fs.writeFileSync(path.join(root, F), t);
if (rm2 !== readme) fs.writeFileSync(path.join(root, 'README.md'), rm2);
console.log(`PROGRESS.md ${t !== old ? 'written' : 'already up to date'} (${VERSION})`);
