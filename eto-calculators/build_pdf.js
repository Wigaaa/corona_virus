// Build a printable A4 PDF "book" of one handbook group from the page sources.
// Usage: node build_pdf.js [groupId] [out.pdf]     (default: group 0 → marketing/ETO-Handbook-<group>-v<version>.pdf)
// Needs Playwright with Chromium and poppler's pdftotext (for the contents page numbers).
const fs = require('fs'), path = require('path'), os = require('os'), { execFileSync } = require('child_process');
const { chromium } = require('playwright');

const ROOT = __dirname;
const SITE = 'https://handbook.eto-wagdy-business.workers.dev/';
const common = fs.readFileSync(path.join(ROOT, 'assets/common.js'), 'utf8');
const OWNER = common.match(/const OWNER = '([^']+)'/)[1];
const VERSION = common.match(/const VERSION = '([^']+)'/)[1];
const gid = process.argv[2] || '0';
const grp = common.match(new RegExp(`\\['guide', '${gid}', '([^']+)', '([^']*)', '([^']+)', '([^']+)'\\]`));
if (!grp) throw new Error('group not found: ' + gid);
const [, GNAME, , , GFILES] = grp;
// book order: system guides first, then the reference pages, glossary last
const REF = ['instruments', 'metertricks', 'drawings', 'glossary'];
const files = GFILES.split(' ').filter(f => !REF.includes(f)).concat(REF.filter(f => GFILES.split(' ').includes(f)));
const out = process.argv[3] || path.join(ROOT, 'marketing', `ETO-Handbook-${GNAME.replace(/[^A-Za-z0-9]+/g, '-')}-v${VERSION}.pdf`);
const url = f => 'file://' + path.join(ROOT, f);

const CSS = `
@page{size:A4;margin:16mm 15mm 18mm}
html,body{background:#fff!important;color-scheme:light}
body::after{content:none!important;display:none!important}
body{font-feature-settings:normal!important;font-family:Inter,system-ui,sans-serif;font-size:10.5pt;line-height:1.5;color:#1f2937;margin:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}
#book{max-width:none;padding:0}
a{color:inherit;text-decoration:none;border-bottom:1px solid #cbd5e1}
.cover{height:255mm;display:flex;flex-direction:column;justify-content:center;page-break-after:always}
.cover .k{font-size:11pt;letter-spacing:.14em;text-transform:uppercase;color:#64748b;font-weight:700}
.cover h1{font-size:34pt;line-height:1.1;margin:8px 0 10px;color:#0f172a}
.cover .s{font-size:13pt;color:#334155;max-width:150mm}
.cover .v{margin-top:28px;font-size:10.5pt;color:#475569}
.cover .bar{height:6px;width:70mm;background:#2563eb;border-radius:3px;margin:18px 0}
.legal{font-size:8.5pt;color:#64748b;margin-top:40px;max-width:160mm}
.toc{page-break-after:always}
.toc h2{font-size:18pt;margin:0 0 10px}
.toc .te{display:flex;align-items:baseline;gap:6px;padding:2px 0}
.toc .te.g{font-weight:700;margin-top:8px;font-size:11pt}
.toc .te.s{padding-left:16px;font-size:9.5pt;color:#334155}
.toc .te .d{flex:1;border-bottom:1px dotted #94a3b8;transform:translateY(-3px)}
.toc .te .n{min-width:18px;text-align:right}
.mk{color:transparent;font-size:2px;line-height:0}
.guide{page-break-before:always}
.ghead{border-left:6px solid var(--accent);padding:4px 0 4px 14px;margin-bottom:10px}
.ghead h1{font-size:21pt;margin:0;line-height:1.2;color:#0f172a}
.ghead p{margin:6px 0 0;color:#475569}
.ghead .refs{font-size:8.5pt;color:#64748b}
h2.sec{font-size:13.5pt;margin:18px 0 6px;padding-bottom:4px;border-bottom:2px solid color-mix(in srgb,var(--accent) 35%,#fff);color:#0f172a;break-after:avoid}
h3{break-after:avoid}
ul.steps{padding-left:18px;margin:6px 0}
ul.steps li{margin:3px 0}
.srcs{font-size:9pt}
.calc{font-size:9.5pt;color:#475569}
.efig{break-inside:avoid;page-break-inside:avoid;margin:10px 0 12px;padding:10px 12px;border-radius:10px;background:#fff!important;box-shadow:none}
.efig .ef-wrap{overflow:visible}
.efig svg{min-width:0!important;width:100%;height:auto;max-height:118mm}
.efig .ef-sw,.efig .ef-steps,.efig .ef-tip,.efig .ef-info,.efig .ef-hint{display:none!important}
.efig.frame{margin:4px 0 6px;padding:6px 10px}
.efig.frame svg{width:88%;max-height:92mm;display:block;margin:0 auto}
.efig.frame .st{font-size:9pt;margin:4px 0 0}
.fset{break-inside:auto}
.fset>.cap{font-weight:700;font-size:10.5pt;margin:10px 0 2px;break-after:avoid}
.fkey{font-size:8.8pt;margin:4px 0 0;padding:0;list-style:none;columns:2;column-gap:14px}
.fkey li{break-inside:avoid;margin:0 0 3px;display:flex;gap:6px}
.fkey .b{flex:none;width:15px;height:15px;border-radius:50%;background:#0f172a;color:#fff;font-size:8pt;font-weight:700;display:inline-flex;align-items:center;justify-content:center;margin-top:1px}
.nb circle{fill:#0f172a;stroke:#fff;stroke-width:1.5}.nb text{fill:#fff;font:700 11px Inter,sans-serif;text-anchor:middle}
.qzp{break-inside:avoid;margin:6px 0}
.qzp ol{margin:2px 0 0;padding-left:0;list-style:none;font-size:9.5pt}
.qzp ol li{margin:1px 0}
.ak{page-break-before:always}
.ak h3{font-size:11pt;margin:14px 0 4px}
.ak li{font-size:9pt;margin:2px 0}
.gli{break-inside:avoid;margin:0 0 4px}
.gli dt{font-weight:700}
.gli dt .glc{font-weight:400;font-size:8pt;color:#64748b;margin-left:8px}
.gli dd{margin:0 0 0 0;font-size:9.5pt}
.gli .glf{display:block;font-style:italic;color:#334155}
.gli .glm{display:block}
.gli .glgo{display:none}
.glist{columns:2;column-gap:16px}
.glL h3{font-size:13pt;margin:10px 0 4px;break-after:avoid;column-span:none}
.glaz,.gltool,.glchips,.glnone,.glcount{display:none!important}
table{border-collapse:collapse;font-size:9pt}td,th{border:1px solid #cbd5e1;padding:3px 6px}
`;

// runs inside the page after all page scripts have been captured
function buildBook({ files, GNAME, VERSION, SITE }) {
  const { esc } = ETO, Q = window.ETO_QUIZ || {}, SRC = window.ETO_SRC || { D: {}, G: {} };
  const book = document.getElementById('book');
  const short = n => n.replace(/\s*\((Guide|Offshore)\)$/, '');
  const toc = [], keyAll = [];
  let mk = 0;
  const marker = () => { const id = 'zqm' + String(++mk).padStart(3, '0') + 'q'; return [id, `<span class="mk">${id}</span>`]; };
  const cover = `<section class="cover"><div class="k">ETO Handbook</div><div class="bar"></div><h1>${esc(GNAME)}</h1>` +
    `<div class="s">Marine electrical engineering for Electro-Technical Officers – guides, drawings and quizzes.</div>` +
    `<div class="v">Version ${VERSION} · ${esc(ETO.OWNER)}<br>Online edition with calculators: <a href="${SITE}">${SITE.replace(/^https:\/\/|\/$/g, '')}</a></div>` +
    `<p class="legal"><span class="eto-copy">${esc(ETO.COPY)}</span><br>Basic theory for learning. On board, the ship’s drawings, the maker’s data and the rules govern.</p></section>`;
  let body = '';
  files.forEach((f, gi) => {
    const cfg = window.CAP[f]; if (!cfg) return;
    const slug = f, [gm, gmk] = marker();
    const ent = { t: `${cfg.icon} ${short(cfg.title)}`, m: gm, subs: [] }; toc.push(ent);
    let h = `<section class="guide" style="--accent:${cfg.accent}"><div class="ghead"><h1>${gmk}${cfg.icon} ${esc(short(cfg.title))}</h1>` +
      (cfg.subtitle ? `<p>${cfg.subtitle}</p>` : '') + (cfg.refs && cfg.refs.length ? `<p class="refs">Key references: ${cfg.refs.map(esc).join(' · ')}</p>` : '') + `</div>`;
    let calcs = cfg.calcs;
    if (slug === 'glossary') calcs = calcs.filter(c => c.id === 'all' || c.id === 'refs');
    calcs.forEach(c => {
      if (c.id === 'overview' && false) return;
      const [sm, smk] = marker(); ent.subs.push({ t: `${c.icon} ${c.title}`, m: sm });
      let html = ''; try { html = c.run({}).html; } catch (e) { html = '<p>(section not available in print)</p>'; }
      h += `<h2 class="sec" id="s-${slug}-${c.id}">${smk}${c.icon} ${esc(c.title)}</h2><div class="sbody" data-slug="${slug}">${html}</div>`;
    });
    const SR = SRC.G[slug];
    if (SR && !calcs.some(c => c.id === 'sources')) {
      const [sm, smk] = marker(); ent.subs.push({ t: '📚 Sources & further reading', m: sm });
      h += `<h2 class="sec">${smk}📚 Sources & further reading</h2><ol class="srcs">${SR.map(k => `<li>${esc(SRC.D[k][1])} <span class="muted">· ${esc(SRC.D[k][0])}</span></li>`).join('')}</ol>`;
    }
    const qs = Q[slug];
    if (qs) {
      const [sm, smk] = marker(); ent.subs.push({ t: '📝 Quick quiz', m: sm });
      h += `<h2 class="sec">${smk}📝 Quick quiz</h2><p class="calc">Answers are in the answer key at the back of this book.</p>` +
        qs.map((q, i) => `<div class="qzp"><b>${i + 1}. ${esc(q[0])}</b><ol>${q[1].map((o, j) => `<li>${'ABCD'[j]}) ${esc(o)}</li>`).join('')}</ol></div>`).join('');
      keyAll.push({ t: short(cfg.title), qs });
    }
    body += h + '</section>';
  });
  let ak = '';
  if (keyAll.length) {
    const [am, amk] = marker(); toc.push({ t: '✅ Quiz answer key', m: am, subs: [] });
    ak = `<section class="ak"><div class="ghead" style="--accent:#2563eb"><h1>${amk}✅ Quiz answer key</h1></div>` +
      keyAll.map(g => `<h3>${esc(g.t)}</h3><ol>${g.qs.map(q => `<li><b>${'ABCD'[q[2]]}</b> – ${esc(q[3])}</li>`).join('')}</ol>`).join('') + '</section>';
  }
  const tocHtml = `<section class="toc"><h2>Contents</h2>` + toc.map(e => `<div class="te g"><span>${e.t}</span><span class="d"></span><span class="n" data-m="${e.m}">0</span></div>` +
    e.subs.map(s => `<div class="te s"><span>${s.t}</span><span class="d"></span><span class="n" data-m="${s.m}">0</span></div>`).join('')).join('') + '</section>';
  book.innerHTML = cover + tocHtml + body + ak;
  document.getElementById('cmark').remove();

  // internal links → the online handbook; calculator lines marked as online
  book.querySelectorAll('a[href]').forEach(a => {
    const hr = a.getAttribute('href');
    if (/^#?[a-z0-9]+\.html/.test(hr)) a.setAttribute('href', SITE + '#' + hr.replace(/^#/, ''));
  });
  book.querySelectorAll('.sbody p').forEach(p => { if (p.textContent.startsWith('🧮 Calculator:')) { p.classList.add('calc'); p.firstChild.textContent = '🧮 Online calculator: '; } });

  // figures → static drawing(s) + numbered key
  book.querySelectorAll('figure.efig').forEach(fg => {
    const o = window.FG[fg.dataset.id]; if (!o) return;
    const steps = o.steps || [];
    const style = fg.querySelector('style');
    const svg0 = fg.querySelector('svg');
    const mkFrame = (i) => {
      const f = document.createElement('figure');
      f.className = 'efig frame' + (steps.length ? ' stp' : '');
      f.id = 'fg-' + o.id; f.dataset.id = o.id; f.dataset.s = i;
      const w = document.createElement('div'); w.className = 'ef-wrap'; w.appendChild(svg0.cloneNode(true)); f.appendChild(w);
      if (steps.length) { const p = document.createElement('p'); p.className = 'st'; p.innerHTML = `<b>Step ${i + 1} of ${steps.length} – ${steps[i].t}.</b> ${steps[i].d}`; f.appendChild(p); }
      return f;
    };
    const set = document.createElement('div'); set.className = 'fset';
    const cap = document.createElement('div'); cap.className = 'cap'; cap.textContent = '📐 ' + o.title; set.appendChild(cap);
    if (style) set.appendChild(style.cloneNode(true));
    const frames = steps.length ? steps.map((s, i) => mkFrame(i)) : [mkFrame(0)];
    frames.forEach(fr => set.appendChild(fr));
    fg.replaceWith(set);
    // numbered badges: one per explained key, placed at the top-left of the part it explains
    const keys = o.keys || {}, order = [];
    frames[0].querySelectorAll('.hs').forEach(h => { const k = h.dataset.k; if (keys[k] && keys[k][0] && !order.includes(k)) order.push(k); });
    if (!order.length) return;
    const vb = svg0.viewBox.baseVal;
    const pos = {};
    order.forEach(k => {
      for (const fr of frames) {
        const h = fr.querySelector(`.hs[data-k="${k}"]`); if (!h) continue;
        let bb = null;
        h.querySelectorAll('*').forEach(el => {
          if (el.classList.contains('hit') || !el.getBBox || el.tagName === 'g' || el.tagName === 'text') return;
          if (getComputedStyle(el).display === 'none' || el.closest('[style*="display: none"]')) return;
          let b; try { b = el.getBBox(); } catch (e) { return; }
          if (!b.width && !b.height) return;
          if (el.getClientRects().length === 0) return;
          bb = bb ? { x: Math.min(bb.x, b.x), y: Math.min(bb.y, b.y), x2: Math.max(bb.x2, b.x + b.width), y2: Math.max(bb.y2, b.y + b.height) } : { x: b.x, y: b.y, x2: b.x + b.width, y2: b.y + b.height };
        });
        if (bb) { pos[k] = bb; break; }
      }
    });
    const nums = order.filter(k => pos[k]);
    const g = nums.map((k, i) => { const b = pos[k]; const x = Math.max(vb.x + 10, Math.min(vb.x + vb.width - 10, b.x - 2)), y = Math.max(vb.y + 10, Math.min(vb.y + vb.height - 10, b.y - 2));
      return `<g class="nb"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="8.5"/><text x="${x.toFixed(1)}" y="${(y + 3.8).toFixed(1)}">${i + 1}</text></g>`; }).join('');
    frames.forEach(fr => fr.querySelector('svg').insertAdjacentHTML('beforeend', g));
    const ul = document.createElement('ul'); ul.className = 'fkey';
    ul.innerHTML = nums.map((k, i) => `<li><span class="b">${i + 1}</span><span><b>${keys[k][0]}</b> – ${keys[k][1]}</span></li>`).join('');
    set.appendChild(ul);
  });
  return toc;
}

(async () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'etopdf-'));
  const html = `<!doctype html><html lang="en" data-theme="light"><head><meta charset="utf-8"><title>ETO Handbook – ${GNAME}</title>
<link rel="stylesheet" href="${url('assets/style.css')}"><style>${CSS}</style></head><body><p class="eto-copy" id="cmark" style="display:none">© ${OWNER}</p><main id="book"></main>
<script src="${url('assets/common.js')}"></script><script src="${url('assets/quiz.js')}"></script><script src="${url('assets/sources.js')}"></script><script src="${url('assets/glossary.js')}"></script>
<script>document.documentElement.setAttribute('data-theme','light');window.CAP={};window.FG={};const _f=ETO.fig;ETO.fig=o=>{FG[o.id]=o;return _f(o)};</script>
${files.map(f => `<script>window._cur=${JSON.stringify(f)};ETO.page=c=>{CAP[window._cur]=c};</script><script src="${url('assets/pages/' + f + '.js')}"></script>`).join('\n')}
</body></html>`;
  const hf = path.join(tmp, 'book.html'); fs.writeFileSync(hf, html);
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  await page.goto('file://' + hf);
  await page.evaluate(() => document.fonts.ready);
  const toc = await page.evaluate(buildBook, { files, GNAME, VERSION, SITE });
  if (errs.length) console.log('page errors:', errs);
  const foot = `<div style="font:7.5px Inter,sans-serif;color:#64748b;width:100%;padding:0 15mm;display:flex;justify-content:space-between"><span>ETO Handbook v${VERSION} · ${GNAME}</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span><span>${SITE.replace(/^https:\/\/|\/$/g, '')}</span></div>`;
  const opts = { format: 'A4', printBackground: true, displayHeaderFooter: true, headerTemplate: '<span></span>', footerTemplate: foot, preferCSSPageSize: true, outline: true, tagged: true };
  // pass 1: find the page of every marker, write the numbers into the contents, then print again
  const p1 = path.join(tmp, 'p1.pdf'); await page.pdf({ ...opts, path: p1 });
  const n = +execFileSync('pdfinfo', [p1]).toString().match(/Pages:\s+(\d+)/)[1];
  const where = {};
  for (let i = 1; i <= n; i++) {
    const t = execFileSync('pdftotext', ['-f', i, '-l', i, p1, '-']).toString();
    (t.match(/zqm\d{3}q/g) || []).forEach(m => { if (!where[m]) where[m] = i; });
  }
  const missing = await page.evaluate(w => { let miss = 0; document.querySelectorAll('.toc .n').forEach(e => { if (w[e.dataset.m]) e.textContent = w[e.dataset.m]; else miss++; }); document.querySelectorAll('.mk').forEach(m => m.remove()); return miss; }, where);
  await page.pdf({ ...opts, path: out });
  const n2 = +execFileSync('pdfinfo', [out]).toString().match(/Pages:\s+(\d+)/)[1];
  console.log(`${path.relative(ROOT, out)}: ${n2} pages, ${toc.length} parts, contents entries without page: ${missing}, ${(fs.statSync(out).size / 1048576).toFixed(1)} MB`);
  if (process.env.KEEP_HTML) fs.writeFileSync(process.env.KEEP_HTML, await page.content());
  await browser.close();
})();
