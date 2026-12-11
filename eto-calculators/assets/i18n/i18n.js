/* Translation layer – only in translated builds (e.g. ETO-Handbook-ar.html).
   English stays the master text. Every English text unit that has a translation in
   window.ETO_TR.s is swapped for it; anything without one stays in English, so a
   changed English sentence falls back to English instead of showing an old translation.
   A "unit" is the inner HTML of a block element (p, li, td, headings…) when it holds
   markup such as links or bold, otherwise its plain text; elsewhere (SVG labels,
   buttons, tabs) it is a single text node or attribute. */
(function () {
  const TR = window.ETO_TR || { s: {}, p: [] };
  const DICT = TR.s, PAT = (TR.p || []).map(([re, out]) => [new RegExp(re), out]);
  const COLLECT = !!window.ETO_TR_COLLECT;
  const KEYS = COLLECT ? (window.ETO_TR_KEYS = new Set()) : null;
  const norm = s => s.replace(/\s+/g, ' ').trim();
  const hasWord = s => /[A-Za-z]{2}/.test(s);
  const has = k => Object.prototype.hasOwnProperty.call(DICT, k);
  const BLOCK = 'p,li,td,th,h1,h2,h3,h4,dt,dd,summary,legend>span:last-child,.ef-t,.ef-n,.ef-sw,.ef-tip,.desc,.opt>span,label.fld>span,option,.qx';
  const SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, INPUT: 1 };
  const ATTR = ['title', 'aria-label', 'placeholder'];
  // decorative children (icons) do not make a block "rich": translate around them
  const DECOR = el => el.tagName === 'svg' || (el.classList && (el.classList.contains('ti') || el.classList.contains('bi') || el.classList.contains('dot') || el.classList.contains('sr-only')));

  // look up one unit; returns the translation or null (English stays)
  function look(key) {
    if (has(key)) return DICT[key];
    for (const [re, out] of PAT) {
      const m = key.match(re);
      if (m) return out.replace(/%(\d)/g, (_, i) => m[+i] || '').replace(/\$(\d)/g, (_, i) => { const g = m[+i] || ''; const t = hasWord(g) ? look(g) : g; return t == null ? g : t; });
    }
    let m = key.match(/^([^A-Za-z0-9(“"]+?)\s+(.+)$/);          // icon prefix: "🔌 Cables"
    if (m) { const t = look(m[2]); if (t != null) return m[1] + ' ' + t; }
    m = key.match(/^(.+?)\s+([▶→←]+)$/);                           // arrow suffix: "Next page ▶"
    if (m) { const t = look(m[1]); if (t != null) return t + ' ' + m[2]; }
    if (key.includes(' · ')) {                                     // lists: "A · B · +9 more"
      const parts = key.split(' · ').map(p => (hasWord(p) ? look(p) : p));
      if (parts.every(p => p != null)) return parts.join(' · ');
    }
    return null;
  }
  function tr(key) {
    if (!key || !hasWord(key)) return null;
    let t = look(key);
    if (t === key) t = null;                                     // a pattern that changed nothing
    if (t == null && COLLECT) KEYS.add(key);
    return t;
  }


  // RTL builds: wrap every left-to-right run (numbers, units, formulas, tags, English terms)
  // in an invisible isolate (U+2066 … U+2069) so "0.5–0.8 V" or "2 / 8 (25 %)" keeps its order
  // inside Arabic text. Runs after translation, so the English keys are never altered.
  const RTL = document.documentElement.dir === 'rtl';
  const LTRRUN = /[0-9A-Za-z+−±≈~(\[][0-9A-Za-z .,:/%°Ω×÷=≈±+\-−–()\[\]²³√↔·]*[0-9A-Za-z%°Ω)\]²³]|[0-9A-Za-z]/g;
  const NOISO = 'svg,code,pre,script,style,textarea,.formula,.kb,.ltr';
  function isoText(n) {
    const v = n.nodeValue;
    if (!v || v.indexOf('⁦') >= 0 || !/[0-9A-Za-z]/.test(v)) return;
    const p = n.parentElement; if (!p || p.closest(NOISO)) return;
    const t = v.replace(LTRRUN, r => '⁦' + r + '⁩');
    if (t !== v) n.nodeValue = t;
  }
  function iso(root) {
    if (!RTL || !root) return;
    if (root.nodeType === 3) { isoText(root); return; }
    if (root.nodeType !== 1 || root.closest(NOISO)) return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); const list = [];
    while (w.nextNode()) list.push(w.currentNode);
    list.forEach(isoText);
  }

  function doText(n) {
    const raw = n.nodeValue, t = tr(norm(raw));
    if (t != null) n.nodeValue = raw.match(/^\s*/)[0] + t + raw.match(/\s*$/)[0];
  }

  // the figure info box: "<b>Step 1 of 3 – title</b> text" or "<b>key title</b> text"
  function doInfo(el) {
    const b = el.firstElementChild;
    if (!b || b.tagName !== 'B') { for (const c of Array.from(el.childNodes)) walk(c); return; }
    const html = el.innerHTML, rest = norm(html.slice(html.indexOf('</b>') + 4));
    const bt = tr(norm(b.textContent));
    let rt = null;
    if (hasWord(rest)) { rt = has(rest) ? DICT[rest] : (/</.test(rest) ? null : tr(rest)); if (rt == null && COLLECT && /</.test(rest)) KEYS.add(rest); }
    if (bt == null && rt == null) return;
    el.innerHTML = '<b>' + (bt == null ? b.innerHTML : bt) + '</b> ' + (rt == null ? rest : rt);
  }

  function walk(root) {
    if (root.nodeType === 3) { doText(root); return; }
    if (root.nodeType !== 1 || SKIP[root.tagName] || root.dataset.tr === '1') return;
    for (const a of ATTR) if (root.hasAttribute(a)) { const t = tr(norm(root.getAttribute(a))); if (t != null) root.setAttribute(a, t); }
    if (root.classList.contains('ef-info')) { doInfo(root); return; }
    if (root.matches(BLOCK)) {
      const rich = Array.from(root.children).some(c => !DECOR(c));
      if (rich) {
        const k = norm(root.innerHTML);
        const t = has(k) ? DICT[k] : look(k);
        if (t != null && t !== k) { root.innerHTML = t; root.dataset.tr = '1'; return; }
        if (COLLECT && hasWord(root.textContent)) { KEYS.add(k); return; }
      } else if (!root.children.length) {
        const t = tr(norm(root.textContent));
        if (t != null) { root.textContent = t; root.dataset.tr = '1'; }
        return;
      }
    }
    for (const c of Array.from(root.childNodes)) walk(c);
  }

  function title() {
    const t = tr(norm(document.title)); if (t != null && t !== document.title) document.title = t;
  }

  function run() {
    walk(document.body); title(); iso(document.body);
    new MutationObserver(ms => {
      const touched = [];
      for (const m of ms) {
        touched.push(m.target); m.addedNodes.forEach(n => touched.push(n));
        if (m.type === 'characterData') { if (m.target.parentNode && !m.target.parentNode.closest('[data-tr="1"]')) doText(m.target); continue; }
        if (m.target.classList && m.target.classList.contains('ef-info')) { doInfo(m.target); continue; }
        m.addedNodes.forEach(n => { if (!(n.parentNode && n.parentNode.closest && n.parentNode.closest('[data-tr="1"]'))) walk(n); });
      }
      touched.forEach(iso);
      title();
    }).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
  }
  window.ETO_TR_RUN = run;
  window.ETO_TR_FN = tr;
})();
