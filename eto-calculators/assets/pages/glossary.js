(function () {
  const { esc } = ETO;
  const GL = window.ETO_GLOSS || { cats: [], terms: [] };
  const CAT = {}; GL.cats.forEach(([k, i, n]) => { CAT[k] = { i, n }; });
  const PG = {}; ETO.PAGES.forEach(p => { PG[p.f.slice(0, -5)] = p; });
  const pre = window.ETO_BUNDLE ? '#' : '';
  const short = n => n.replace(/\s*\((Guide|Offshore)\)$/, '');
  const letter = t => { const c = t[0].toUpperCase(); return /[A-Z]/.test(c) ? c : '#'; };
  const item = ([id, t, full, mean, cat, page]) => {
    const p = PG[page], c = CAT[cat] || { i: '', n: '' };
    return `<div class="gli" id="g-${id}" data-c="${cat}" data-s="${esc((t + ' ' + full + ' ' + mean).toLowerCase())}"><dt><b>${esc(t)}</b><span class="glc" title="${esc(c.n)}"><span aria-hidden="true">${c.i}</span> ${esc(c.n)}</span></dt>` +
      `<dd><span class="glf">${esc(full)}</span><span class="glm">${esc(mean)}</span>${p ? `<a class="glgo" href="${pre}${p.f}">${p.i} ${esc(short(p.n))} →</a>` : ''}</dd></div>`;
  };
  const list = terms => {
    const by = {}; terms.forEach(r => { (by[letter(r[1])] = by[letter(r[1])] || []).push(r); });
    return Object.keys(by).sort((a, b) => (a === '#') - (b === '#') || a.localeCompare(b)).map(L =>
      `<section class="glL" data-l="${L}"><h3 class="glh" id="gl-${L === '#' ? 'num' : L}">${L === '#' ? '0–9' : L}</h3><dl>${by[L].map(item).join('')}</dl></section>`).join('');
  };
  const letters = () => {
    const has = new Set(GL.terms.map(r => letter(r[1])));
    return `<nav class="glaz" aria-label="Jump to letter">${[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ', '#'].map(L => `<button type="button" data-l="${L}" ${has.has(L) ? '' : 'disabled'}>${L === '#' ? '0–9' : L}</button>`).join('')}</nav>`;
  };
  const has = [...new Set(GL.terms.map(r => letter(r[1])))].sort((a, b) => (a === '#') - (b === '#') || a.localeCompare(b));
  const allTab = () =>
    `<div class="gltool"><div class="glsearch"><label class="sr-only" for="glQ">Search the glossary</label><input id="glQ" type="search" placeholder="Search ${GL.terms.length} terms – e.g. AVR, IMD, ECDIS, SIL…" autocomplete="off" enterkeyhint="search"><span class="glcount" id="glCount" aria-live="polite">${GL.terms.length} terms</span></div>` +
    `<div class="glchips" role="group" aria-label="Filter by topic"><button type="button" class="on" aria-pressed="true" data-c="">All</button>${GL.cats.map(([k, i, n]) => `<button type="button" aria-pressed="false" data-c="${k}"><span aria-hidden="true">${i}</span> ${esc(n)}</button>`).join('')}</div><div class="glsel"><select id="glCat" aria-label="Topic"><option value="">All topics</option>${GL.cats.map(([k, , n]) => `<option value="${k}">${esc(n)}</option>`).join('')}</select><select id="glLet" aria-label="Jump to letter"><option value="">Letter</option>${has.map(L => `<option value="${L}">${L === '#' ? '0–9' : L}</option>`).join('')}</select></div>` + letters() + `</div>` +
    `<div class="glist" id="glList">${list(GL.terms)}</div><p class="glnone" id="glNone" hidden>No term matches. Try fewer letters, or <a href="https://wa.me/201067686499?text=${encodeURIComponent('Hi Wagdy, please add this term to the ETO Handbook glossary: ')}" target="_blank" rel="noopener">suggest a term on WhatsApp ↗</a>.</p>`;
  const catTab = k => `<div class="glist">${list(GL.terms.filter(r => r[4] === k))}</div>`;
  const refs = () => `<ul class="steps">
    <li>Each entry gives the short form, its full name, a one-line meaning and a link to the handbook page that explains it in detail.</li>
    <li>Full names follow the wording of the standard or body that defines the term – mainly the <b>IEC 60050 International Electrotechnical Vocabulary</b> (Electropedia), the <b>IEC 60092</b> series (electrical installations in ships), <b>IEC 61162</b> (navigation interfaces), <b>IEC 60079</b> (explosive atmospheres), <b>IEC 61508 / 61511</b> (functional safety), IMO conventions and codes (SOLAS, MARPOL, STCW, COLREG, ISM, FSS, MODU), IMO performance standards for navigation and radio equipment, IACS Unified Requirements and IMCA guidance.</li>
    <li>Figures, limits and settings are deliberately left out of the one-line meanings – always use the linked page, the rule itself, the maker's manual and class / flag requirements.</li>
    <li>Missing a term? Use <b>💬 Suggest</b> in the top bar.</li></ul>`;
  const S = [['all', '🔤', 'All terms A–Z', allTab]].concat(GL.cats.map(([k, i, n]) => ['cat-' + k, i, `${n} (${GL.terms.filter(r => r[4] === k).length})`, () => catTab(k)]), [['refs', '📚', 'About & sources', refs]]);
  ETO.page({
    title: 'Glossary & Abbreviations', icon: '📖', accent: '#7c3aed',
    subtitle: `${GL.terms.length} abbreviations and terms used by ETOs – power, protection, machines, automation, navigation, radio & ICT, DP & offshore, safety & Ex, auxiliary systems and the rules behind them – each with a link to the page that explains it.`,
    refs: ['IEC 60050', 'IEC 60092', 'IEC 61162', 'IEC 60079', 'IMO / SOLAS', 'IACS UR'],
    onId: id => {
      const el = document.getElementById('g-' + id);
      if (!el) return;
      el.classList.add('glhit');
      setTimeout(() => el.scrollIntoView({ block: 'center', behavior: 'instant' }), 60);
      setTimeout(() => el.classList.remove('glhit'), 4000);
    },
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
  // search, topic filter and letter bar (delegated – the panel is re-rendered when tabs change)
  if (typeof document === 'undefined' || window.ETO_GLOSS_BOUND) return;
  window.ETO_GLOSS_BOUND = true;
  // phones: two lists take the place of the topic buttons and the letter bar
  const fillLetters = () => { const s = document.getElementById('glLet'); if (s) s.innerHTML = '<option value="">Letter</option>' + [...document.querySelectorAll('.glaz button:not(:disabled)')].map(b => `<option value="${b.dataset.l}">${b.textContent}</option>`).join(''); };
  document.addEventListener('change', e => {
    if (e.target.id === 'glCat') { const b = document.querySelector(`.glchips button[data-c="${e.target.value}"]`); if (b) b.click(); }
    if (e.target.id === 'glLet' && e.target.value) { const b = document.querySelector(`.glaz button[data-l="${e.target.value}"]`); if (b) b.click(); }
  });
  const apply = () => {
    const q = document.getElementById('glQ'), box = document.getElementById('glList');
    if (!q || !box) return;
    const on = document.querySelector('.glchips button.on'), cat = on ? on.dataset.c : '';
    const w = q.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    let n = 0;
    box.querySelectorAll('.gli').forEach(el => {
      const ok = (!cat || el.dataset.c === cat) && w.every(x => el.dataset.s.includes(x) || el.querySelector('b').textContent.toLowerCase().replace(/[^a-z0-9]/g, '').includes(x.replace(/[^a-z0-9]/g, '')));
      el.hidden = !ok; if (ok) n++;
    });
    box.querySelectorAll('.glL').forEach(s => { s.hidden = !s.querySelector('.gli:not([hidden])'); });
    document.querySelectorAll('.glaz button').forEach(b => { const s = box.querySelector(`.glL[data-l="${b.dataset.l}"]`); b.disabled = !s || s.hidden; });
    fillLetters();
    document.getElementById('glCat').value = cat;
    document.getElementById('glCount').textContent = n + (n === 1 ? ' term' : ' terms');
    document.getElementById('glNone').hidden = n > 0;
  };
  document.addEventListener('input', e => { if (e.target.id === 'glQ') apply(); });
  document.addEventListener('keydown', e => { if (e.target.id === 'glQ' && e.key === 'Escape') { e.target.value = ''; apply(); } });
  document.addEventListener('click', e => {
    const ch = e.target.closest && e.target.closest('.glchips button');
    if (ch) { document.querySelectorAll('.glchips button').forEach(b => { b.classList.toggle('on', b === ch); b.setAttribute('aria-pressed', b === ch ? 'true' : 'false'); }); apply(); return; }
    const lb = e.target.closest && e.target.closest('.glaz button');
    if (lb) { const h = document.getElementById('gl-' + (lb.dataset.l === '#' ? 'num' : lb.dataset.l)); if (h) h.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
})();
