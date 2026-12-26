/* Generator synchronising simulator. Calculation: assets/synccore.js. Pictures: the live main switchboard (msb3d.js) and the engine (engine3d.js). */
(function () {
  const { heading: H, stepList: L, table: tbl, pageLink: A, sourceList } = ETO.ui, { esc } = ETO;
  const X = (u, t) => `<a href="${u}" target="_blank" rel="noopener noreferrer">${t}</a>`, OL = a => `<ol class="steps">${a.map(x => `<li>${x}</li>`).join('')}</ol>`, TB = (h, r) => `<div class="v3-tb">${tbl(h, r)}</div>`;
  const PS = 'https://pes-psrc.org/kb/report/119.pdf', WL = 'https://assets.new.siemens.com/siemens/assets/api/uuid:e8476624-859f-467d-8db1-4e0c03562787/tech-kata-sentron-3wl-en.pdf', SF = 'https://www.stamford-avk.com/sites/stamfordavk/files/ESA059B538_S6L1D-F4-F-W311_312.pdf', PG = 'https://man-es.com/applications/projectguides/4stroke/GenSet/PG_G-IMO_L2330H.pdf', P3 = 'https://man-es.com/applications/projectguides/4stroke/manualcontent/PG_M-III_L2330H-Mk3.pdf', PFQ = 'https://www.deif.com/media/sj5affnp/pfq-data-sheet-4921210002-uk.pdf', WQ = 'https://www.electro-meters.com/wp-content/uploads/pdf/deif/wq-data-sheet-4921210005-uk.pdf', CSQ = 'https://www.deif.com/media/jl4bfd4h/csq-3-users-manual-4189340263-uk.pdf', DNU = 'https://rules.dnv.com/docs/pdf/dnvpm/rulesship/2012-01/ts408.pdf';

  // ---------- the simulator ----------
  const FAULTS = [['scope', 'Synchroscope dead'], ['lamp', 'One lamp burnt out'], ['hunt', 'Speed not steady'], ['volt', 'Voltage set much too low']];
  const VIEWS = [['sync', 'Synchronising panel'], ['g1', 'Generator 1'], ['g2', 'Generator 2'], ['both', 'Both generators'], ['board', 'Whole board'], ['engine', 'Engine of generator 2']];
  const NAME = { r1: 'Generator 1: start / stop', r2: 'Generator 2: start / stop', 's1-': 'Generator 1: speed lower', 's1+': 'Generator 1: speed higher', 's2-': 'Generator 2: speed lower', 's2+': 'Generator 2: speed higher', 'v1-': 'Generator 1: voltage lower', 'v1+': 'Generator 1: voltage higher', 'v2-': 'Generator 2: voltage lower', 'v2+': 'Generator 2: voltage higher', c1: 'Close breaker 1', o1: 'Open breaker 1', c2: 'Close breaker 2', o2: 'Open breaker 2', ack: 'Alarm reset', ack1: 'Reset, generator 1', ack2: 'Reset, generator 2', sel: 'Synchronise selector', on1: 'Start engine 1', of1: 'Stop engine 1', on2: 'Start engine 2', of2: 'Stop engine 2', e1: 'Emergency stop, engine 1', e2: 'Emergency stop, engine 2' };
  const KEYS = { ArrowLeft: 's2-', ArrowRight: 's2+', ArrowDown: 'v2-', ArrowUp: 'v2+', a: 's1-', d: 's1+', w: 'v1+', x: 'v1-', c: 'c2', o: 'o2', v: 'c1', p: 'o1', s: 'r2', q: 'r1', r: 'ack', 0: 'sel0', 1: 'sel1', 2: 'sel2', 3: 'sel3' };
  // places of the knobs and buttons on the board, in metres (middle of the panels: generator 1 at -1.2, generator 2 at -0.6, synchronising panel at 0.1)
  const PLACE = (() => { const o = [{ id: 'sel', p: [-0.07, 1.722, 0.335], r: 0.03 }]; [[1, -1.2], [2, -0.6]].forEach(([n, c]) => { const a = (id, x, y, r) => o.push({ id, p: [c + x, y, 0.335], r }); a('s' + n + '-', 0.109, 1.722, 0.018); a('s' + n + '+', 0.139, 1.722, 0.018); a('v' + n + '-', 0.189, 1.722, 0.018); a('v' + n + '+', 0.219, 1.722, 0.018); a('c' + n, 0.004, 1.56, 0.018); a('o' + n, 0.076, 1.56, 0.018); a('on' + n, 0.004, 1.637, 0.018); a('of' + n, 0.076, 1.637, 0.018); a('ack' + n, -0.068, 1.637, 0.018); a('e' + n, 0.185, 1.583, 0.028); }); return o; })();
  const sv = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  const B = (k, t, c = '') => `<button type="button" class="${c}" data-k="${k}" aria-label="${NAME[k] || t}">${t}</button>`;
  const LED = Array.from({ length: 36 }, (_, i) => { const a = i * Math.PI / 18; return `<circle cx="${(50 + 40 * Math.sin(a)).toFixed(1)}" cy="${(50 - 40 * Math.cos(a)).toFixed(1)}" r="2.7"/>`; }).join('');
  // devices of the generator panel, as on the board: push-buttons, spring-return switches, lamps, engraved labels
  const PB = (k, c, t) => B(k, `<i class="cap"></i><small>${t}</small>`, 'pb ' + c);
  const KN = '<i class="kn"></i>', SW = (k, t) => `<div class="sw" data-s="${k}"><span class="pl"><em>LOWER</em><em>RAISE</em></span>${KN}<small>${t}</small>${B(k + '-', '')}${B(k + '+', '')}</div>`;
  const seg = n => `<div class="sy-g" data-g="${n}" role="group" aria-label="Generator ${n}"><h3><b>GENERATOR ${n}</b></h3><div class="lm">${[['run', 'RUN'], ['cls', 'CLOSED'], ['trp', 'TRIP']].map(([c, t]) => `<span><i class="${c}"></i><small>${t}</small></span>`).join('')}</div>
<div class="gr en"><u>ENGINE</u>${PB('on' + n, 'wh', 'START')}${PB('of' + n, 'bk', 'STOP')}</div>${PB('ack' + n, 'bl rs', 'RESET')}<div class="gr br"><u>BREAKER</u>${PB('c' + n, 'gn', 'CLOSE')}${PB('o' + n, 'rd', 'OPEN')}</div>${SW('s' + n, 'SPEED')}${SW('v' + n, 'VOLTAGE')}${B('e' + n, '<i class="cap"></i><small>EMERG. STOP</small>', 'pb es')}</div>`;
  const MARK = () => `<div class="sy" data-l="wide">
<div class="sy-go"><img src="${(window.ETO_P3D || {}).msb || ''}" alt=""><div><h3>Bring generator 2 on the bus bars by hand</h3><p>Generator 1 carries 520 kW alone. Start generator 2, synchronise it, share the load and take generator 1 off.</p>
<div class="sy-md"><button type="button" data-m="learn"><b>Learn</b><span>Eight steps. The next control is marked.</span></button><button type="button" data-m="free"><b>Practice</b><span>Do it freely, with or without hints.</span></button><button type="button" data-m="test"><b>Test</b><span>No hints, one hidden problem, a score.</span></button></div></div></div>
<div class="sy-top"><div class="sy-seg" role="group" aria-label="Level">${[['learn', 'Learn'], ['free', 'Practice'], ['test', 'Test']].map(([k, t]) => `<button type="button" data-m="${k}">${t}</button>`).join('')}</div><span class="sy-t" aria-hidden="true"></span><button type="button" class="ib" data-x="fin" hidden>Finish</button><button type="button" class="ib" data-x="again" aria-label="Start again" title="Start again">${sv('M4.5 12a7.5 7.5 0 1 0 2.4-5.5M6.5 2.5v4.3h4.3')}</button><button type="button" class="ib" data-x="fs" aria-label="Full screen" title="Full screen (F)">${sv('M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5')}</button><button type="button" class="ib" data-x="end" aria-label="Close" title="Close">${sv('M6 6l12 12M18 6L6 18')}</button></div>
<div class="sy-3d"><div class="sy-fig"></div><div class="sy-ring" aria-hidden="true" hidden></div><select class="sy-vw" aria-label="Look at">${VIEWS.map(([k, t]) => `<option value="${k}">${t}</option>`).join('')}</select><div class="sy-ev" role="status" hidden></div></div>
<div class="sy-msg" aria-live="polite"></div>
<div class="sy-in"><div class="sy-sc"><svg viewBox="0 0 100 100" role="img" aria-label="Synchroscope"><rect x="1" y="1" width="98" height="98" rx="8"/><path d="M50 18v6" class="mk"/><text x="50" y="34">0</text><text x="17" y="10" class="s">SLOW</text><text x="83" y="10" class="s">FAST</text><g>${LED}</g><circle cx="38" cy="52" r="4.6" class="ok"/><circle cx="62" cy="52" r="4.6" class="sg"/><text x="38" y="66" class="s">φ OK</text><text x="62" y="66" class="s">SYNC</text></svg><div class="sy-lp" title="Lamps: dark = in phase"><i></i><i></i><i></i></div></div>
<table><thead><tr><th></th><th>Gen 1</th><th>Bus bar</th><th>Gen 2</th></tr></thead><tbody>${[['V', 'v'], ['Hz', 'f'], ['kW', 'p'], ['kvar', 'q'], ['cos φ', 'c'], ['A', 'i']].map(([u, k]) => `<tr><th>${u}</th><td data-d="${k}1"></td><td data-d="${k}b"></td><td data-d="${k}2"></td></tr>`).join('')}</tbody></table></div>
<div class="sy-ct"><div class="sy-op"><label><input type="checkbox" data-o="hint" checked> Hints</label><label><input type="checkbox" data-o="check"> Sync check relay</label></div>
<div class="sy-sel"><button type="button" class="dl" data-k="sel" tabindex="-1" aria-hidden="true">${KN}</button><span>SYNCHRONISE</span><div role="group" aria-label="Synchronise selector">${['0', 'G1', 'G2', 'G3'].map((t, i) => B('sel' + i, t)).join('')}</div></div>
<div class="sy-gs">${seg(1)}${seg(2)}</div></div>
<div class="sy-res" role="dialog" aria-label="Result" hidden></div></div>`;

  // power factor as text: 0.80 with ind (gives kvar) or cap (takes kvar)
  const pfT = (P, Q, I) => { const p = ETO.SyncCore.pf(P, Q, I); return p ? `${p.v < 0 ? '−' : ''}${Math.abs(p.v).toFixed(2)}<small>${p.k ? (p.k > 0 ? 'ind' : 'cap') : ''}</small>` : '–'; };
  const n0 = x => Math.round(x), f1 = x => x.toFixed(1), f2 = x => x.toFixed(2), sgn = (x, d) => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x).toFixed(d);

  function sim(root) {
    const $ = q => root.querySelector(q), all = q => [...root.querySelectorAll(q)], C = ETO.SyncCore.C, kA = x => f1(x * C.IN / 1000);
    let M = null, mode = '', opt = { hint: true, check: false }, T = null, api = null, shown = '', raf = 0, last = 0, tick = 0, fs = false, pushed = false, evN = 0, evT = 0, hl = [], held = {}, dead = false;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, touch = matchMedia('(pointer: coarse)').matches;
    const lay = () => { const w = root.clientWidth, h = fs ? root.clientHeight : 900, l = w > h && h < 520 ? 'low' : w >= 760 ? 'wide' : 'tall'; root.classList.toggle('short', l === 'tall' && h < 690); root.classList.toggle('nar', l === 'wide' && w < 900); if (root.dataset.l !== l) { root.dataset.l = l; look(); } };

    // ---- the picture: the main switchboard or the engine, live ----
    const live = {
      board: { base: () => ETO.lend.msb, id: 'simboard', turns: false, set(s) {
        [1, 2].forEach(n => { const g = M.g[n]; s['c' + n] = g.cb; s['v' + n] = g.V * C.V; s['h' + n] = g.f; s['p' + n] = g.P * C.S; s['q' + n] = g.Q * C.S; s['e' + n] = Math.max(0.01, g.I * C.IN); s['x' + n] = g.trip ? 1 : 0; s['i' + n] = /short|over/.test(g.trip) ? 1 : 0; s['b' + n] = g.trip === 'reverse' ? 1 : 0; s['w' + n] = g.trip === 'under' ? 1 : 0; s['gs' + n] = g.ds; s['gv' + n] = g.dv; s['kc' + n] = held['c' + n] ? 1 : 0; s['ko' + n] = held['o' + n] ? 1 : 0; s['kn' + n] = held['on' + n] ? 1 : 0; s['kf' + n] = held['of' + n] ? 1 : 0; s['kr' + n] = held['ack' + n] || held.ack ? 1 : 0; s['es' + n] = T.es[n] ? 1 : 0; s['sw' + n] = M.sel === n ? 1 : 0; });
        s.qs = 1; s.sw3 = M.sel === 3 ? 1 : 0; s.ua = s.ub = M.bus.V * C.V; s.hb = M.bus.f || 50; const q = T.sc; s.ph = q.ph; s.sg = q.sync ? 1 : 0; s.sx = q.on ? 0 : 1; s.lb = M.fault === 'lamp' ? 2 : 0; if (!M.bus.on) ['M0', 'M2', 'M4', 'M6', 'M7'].forEach(k => { s[k] = 0; });
        if (M.sel && !q.lamps) s.ph = 0; // no voltage of the generator: nothing to compare
      } },
      engine: { base: () => ETO.lend.engine, id: 'simengine', turns: true, set(s) { const g = M.g[2]; s.go = g.f / C.F; s.air = g.run === 'start' && g.f < 9.3 ? 1 : 0; s.rack = g.run === 'off' || g.run === 'stop' ? 0 : 0.12 + Math.max(0, g.pm) * 0.8; } }
    };
    function show(k) {
      if (shown === k) return Promise.resolve(); shown = k; if (api) api.dispose(); api = null;
      return Promise.resolve(k === 'engine' && !ETO.lend.engine && ETO.lazy ? ETO.lazy('assets/pages/engine3d.js') : 0).then(() => {
        if (shown !== k || dead) return; const q = live[k], m = q.base().model;
        const o = Object.assign({}, m, { id: q.id, path: [], idle: '', turns: q.turns, cut: q.turns, live: s => { if (M) q.set(s); ring(); return true; }, press: k === 'board' ? { at: PLACE, name: i => NAME[i], down, up } : null });
        const box = $('.sy-fig'); box.innerHTML = ETO.v3d.model(o); const fig = box.firstElementChild; fig.classList.add('sim'); fig.querySelector('.v3-st').tabIndex = -1; api = ETO.v3d.open(fig);
        if (k === 'board') ['bb', 'bs', 'vb', 'ct', 'ca', 'tm', 'vt', 'zc', 'tr'].forEach(p => api.S.hid.add(p)); // behind closed doors: not drawn, so a phone keeps up
        const wait = () => { if (dead || shown !== k || !api) return; if (api.V) { size(); look(true); } else if (fig.classList.contains('no3d')) say('info', 'This device cannot show the 3D board. The instruments and the buttons work.'); else setTimeout(wait, 80); }; wait();
      }).catch(() => { shown = ''; });
    }
    const size = () => { if (!api || !api.V) return; api.S.big = fs; api.V.touch(); api.V.size(); };
    const BOX = { sync: [-0.9, 0.5], g1: [-1.5, -0.9], g2: [-0.9, -0.3], both: [-1.5, -0.3] };
    function look(quick) {
      const k = $('.sy-vw').value; if (k === 'engine') { show('engine').then(() => { if (quick && api && api.V && shown === 'engine') api.V.home(true); }); return; }
      if (shown !== 'board') { show('board'); return; } if (!api || !api.V) return;
      if (k === 'board') api.V.look([0.12, 0.08, 1], quick, 1.02, 1.02); else { const b = k === 'sync' && root.dataset.l !== 'wide' ? [-0.3, 0.5] : BOX[k]; api.V.look([0.05, 0.05, 1], quick, 1.03, 1.02, [[b[0], 1.5, 0.3], [b[1], 1.945, 0.33]]); }
    }
    const go = k => { const s = $('.sy-vw'); if (s.value !== k) { s.value = k; look(); } };
    // yellow ring on the 3D control that comes next
    const ring = () => { const r = $('.sy-ring'), k = hl[0], q = k && PLACE.find(p => p.id === (/^sel/.test(k) ? 'sel' : k)); const a = q && shown === 'board' && api && api.V && api.V.proj(q.p), b = a && api.V.proj([q.p[0] + q.r, q.p[1], q.p[2]]), w = $('.sy-3d'); if (!a || a[0] < 0 || a[1] < 0 || a[0] > w.clientWidth || a[1] > w.clientHeight) { r.hidden = true; return; } r.hidden = false; const d = Math.max(22, Math.abs(b[0] - a[0]) * 2.7); r.style.cssText = `width:${d}px;height:${d}px;transform:translate(${a[0] - d / 2}px,${a[1] - d / 2}px)`; };

    // ---- controls: the same for the model, the buttons and the keyboard ----
    function down(k) {
      if (!M || T.over) return; held[k] = 1; const m = /^([sv])([12])([+-])$/.exec(k), d = m && (m[3] === '+' ? 1 : -1);
      if (m) { clearTimeout(held['t' + m[1] + m[2]]); (m[1] === 's' ? M.speed : M.volt)(+m[2], d); if (m[1] === 's' && mode === 'learn' && +m[2] === 1 && !M.g[2].cb) say('info', 'Generator 1 gives the ship its frequency now. Change the speed of generator 2, not of generator 1.'); }
      else if (/^sel\d/.test(k)) M.select(+k[3]); else if (k === 'sel') M.select((M.sel + 1) % 4);
      else if (/^[co]\d/.test(k)) { if (k[0] === 'c') M.close(+k[1]); else M.open(+k[1]); }
      else if (/^ack/.test(k)) { M.reset(+k[3] || 0); say(''); } else if (/^(r|on|of|e)\d/.test(k)) { const n = +k.slice(-1), on = M.g[n].run === 'on' || M.g[n].run === 'start';
        if (k[0] === 'e') { T.es[n] = !T.es[n]; if (T.es[n]) { M.stop(n); say('warn', `<b>Emergency stop, engine ${n}.</b> The button stays in. Turn it (press again) to release it, before you start.`); } else say(''); }
        else if (k.startsWith('of') || (k[0] === 'r' && on)) M.stop(n); else if (T.es[n]) say('warn', `Engine ${n} does not start: its emergency stop is still pressed in.`); else M.start(n); }
      paint(true);
    }
    function up(k) { delete held[k]; if (!M) return; const m = /^([sv])([12])[+-]$/.exec(k); if (m) { const q = m[1] === 's' ? 'ds' : 'dv', n = +m[2], t = Math.max(0, 0.12 - (performance.now() - (T.dn[k] || 0)) / 1000); held['t' + m[1] + m[2]] = setTimeout(() => { if (M) { M.g[n][q] = 0; paint(true); } }, t * 1000); } paint(true); }
    const downT = k => { if (T) T.dn[k] = performance.now(); down(k); };

    // ---- what happened, in words ----
    const say = (c, t) => { const e = $('.sy-ev'); e.hidden = !t; e.className = 'sy-ev ' + c; e.innerHTML = t || ''; evT = t ? performance.now() + (c === 'good' || c === 'info' ? 7000 : 13000) : 0; };
    const bang = () => { const v = $('.sy-3d'); v.classList.remove('bang'); void v.offsetWidth; v.classList.add('bang'); if (touch && navigator.vibrate) navigator.vibrate([120, 40, 160]); };
    function event(e) {
      const test = mode === 'test', tell = (c, t, short) => say(c, test ? short || '' : t);
      if (e.k === 'close') {
        if (!T.rec) T.rec = e; const a = Math.abs(e.a), I = `${f1(e.i)} times rated current (${kA(e.i)} kA)`; if (e.i > 2) bang();
        if (a > 15 || e.i > 2) tell('bad', `<b>Closed ${n0(a)}° out of phase.</b> Shock of ${I}. The shafts of both sets get a hard blow. On a real ship: stop the set, check coupling, windings and bolts, and report it.`, 'Breaker 2 closed with a shock.');
        else if (Math.abs(e.dv) > 0.03) tell('warn', `<b>Angle good, voltage not.</b> ${n0(Math.abs(e.dv) * 100)} % difference: reactive current flows between the two generators. Look at the ammeters, then ${e.dv < 0 ? 'raise' : 'lower'} the voltage of generator ${e.n}.`, 'Breaker 2 closed.');
        else if (e.df > 0.35) tell('warn', `<b>Closed too fast: ${f2(e.df)} Hz.</b> The rotor is pulled into step with a power swing. Aim for less than 0.2 Hz.`, 'Breaker 2 closed.');
        else if (e.df < -0.02) tell('warn', `<b>Closed ${f2(-e.df)} Hz too slow.</b> Generator ${e.n} takes power instead of giving it. Raise its speed now, or the reverse power relay trips after ${C.rpT} s.`, 'Breaker 2 closed.');
        else tell('good', `<b>Good.</b> ${f1(a)}° from 12 o’clock, ${sgn(e.df, 2)} Hz, ${sgn(e.dv * 100, 1)} % voltage. ${e.sel ? '' : 'But the synchronise selector was not on this generator.'}`, 'Breaker 2 closed.');
      } else if (e.k === 'deadclose') tell('info', `Generator ${e.n} closed on the dead bus bars. The important consumers come back first.`, 'Bus bars live again.');
      else if (e.k === 'trip') { T.trips++; bang(); const g = `Breaker ${e.n} tripped: `, t = { short: '<b>short-time overcurrent.</b> The shock was as high as in a short circuit.', reverse: `<b>reverse power.</b> The generator was driven as a motor by the other one for more than ${C.rpT} s. Speed was too low.`, over: '<b>overload.</b> More than 115 % for 20 s. One set cannot carry this load.', under: '<b>undervoltage.</b>' }[e.why]; if (e.why === 'short' && T.rec && !test) say('bad', `<b>Closed ${n0(Math.abs(T.rec.a))}° out of phase.</b> ${f1(T.rec.i)} times rated current (${kA(T.rec.i)} kA): breaker ${e.n} tripped at once. Coupling, shaft and windings can be damaged. Check the set before you try again.`); else say('bad', g + t + (test ? '' : ' Press RESET, find the cause, then try again.')); }
      else if (e.k === 'blackout') { T.black = true; say('bad', '<b>Blackout.</b> No generator is on the bus bars.' + (mode === 'test' ? '' : ' RESET, then close a running generator on the dead bus bars.')); }
      else if (e.k === 'refuse') tell('warn', { check: '<b>The sync check relay blocks the closing.</b> Not in phase, or voltage or speed not equal. Wait for 12 o’clock.', volt: `<b>Breaker ${e.n} does not close:</b> the generator has no voltage. Start the engine first.`, trip: `<b>Breaker ${e.n} is locked by the protection.</b> Press RESET first.` }[e.why], 'Breaker does not close.');
      else if (e.k === 'open') { if (e.n === 1 && T.opened === undefined && M.g[2].cb) { T.opened = e.kw; T.selBack = M.sel === 0; } if (e.kw > 80 && !M.dead) { tell('warn', `<b>Breaker ${e.n} opened with ${n0(e.kw)} kW.</b> All of it falls on the other generator at once. Move the load first, open near zero.`, `Breaker ${e.n} open.`); } else if (e.kw <= 80 && !M.dead) tell('good', `<b>Breaker ${e.n} opened near zero load.</b> Nobody on board notices it.`, `Breaker ${e.n} open.`); }
      else if (e.k === 'stopload') { if (e.n === 1 && T.opened === undefined) T.opened = e.kw; T.hardstop = true; tell('bad', `<b>Engine ${e.n} stopped with its breaker closed</b> (${n0(e.kw)} kW). The breaker opens too. Right order: unload, open, cool down, stop.`, `Engine ${e.n} stopped.`); }
      else if (e.k === 'stop' && e.n === 1) { T.cool = e.idle; if (e.idle < 10) tell('warn', '<b>Stopped without cooling down.</b> Let the engine run some minutes without load first. Your manual gives the time.', 'Engine 1 stopped.'); else tell('good', 'Engine 1 stopped after cooling down (shortened here).', 'Engine 1 stopped.'); }
      else if (e.k === 'ready') tell('info', `Generator ${e.n} runs and has voltage.`, `Generator ${e.n} runs.`);
    }

    // ---- the next right step, found from the state of the plant ----
    function next() {
      const [, a, b] = M.g, df = M.slip(b), dv = M.dv(b) * 100, p1 = a.P * C.S, p2 = b.P * C.S, f = M.bus.f, ld = p1 + p2, S = (n, k, t, d, v) => ({ n, k, t, d, v });
      const E = [1, 2].find(n => T.es[n] && (n === 2 ? b.run === 'off' : !a.cb && !b.cb && a.run === 'off')); if (E) return S(0, ['e' + E], `Release emergency stop ${E}`, 'It stays in until you turn it. Press it once more here.', 'g' + E);
      const more = f <= 60.03 ? 's2+' : 's1-';
      if (!a.cb && !b.cb) { if (a.trip || b.trip) return S(0, ['ack'], 'Reset the alarm', 'Both breakers are open. First reset the protection.', 'both'); const n = a.run === 'on' ? 1 : b.run === 'on' ? 2 : 0; return n ? S(0, ['c' + n], 'Blackout: get the bus bars live', `Generator ${n} still runs. Close its breaker on the dead bus bars.`, 'both') : S(0, ['r1'], 'Blackout', 'Start a generator.', 'both'); }
      if (!b.cb) {
        if (b.trip) return S(0, ['ack'], 'Breaker 2 has tripped', 'Read what happened, then press RESET.', 'g2');
        if (b.run !== 'on') return S(1, b.run === 'off' ? ['r2'] : [], 'Start generator 2', b.run === 'start' ? 'Air turns the engine, then it runs alone and gets voltage. Wait.' : 'Press Start. Before a real start: valves, oil, water, nobody at the engine.', 'g2');
        if (T.vOk ? Math.abs(dv) > 2.5 : Math.abs(dv) > 1) { T.vOk = false; return S(2, [dv < 0 ? 'v2+' : 'v2-'], 'Make the voltages equal', `Generator 2 is ${n0(Math.abs(dv) * 4.4)} V too ${dv < 0 ? 'low. Hold VOLTAGE to RAISE' : 'high. Hold VOLTAGE to LOWER'} until equal.`, 'sync'); } T.vOk = true;
        if (M.sel !== 2) return S(3, ['sel2'], 'Synchronise selector to G2', 'It connects synchroscope and lamps to generator 2.', 'sync');
        const lo = T.sOk ? -0.01 : 0.04, hi = T.sOk ? 0.3 : 0.2; if (df < lo || df > hi) { T.sOk = false; return S(4, [df > 0.12 ? 's2-' : 's2+'], 'Set the speed', `${f2(Math.abs(df))} Hz too ${df > 0.12 ? 'fast. Hold SPEED to LOWER' : 'slow. Tap SPEED to RAISE'}. The light must turn slowly clockwise: one turn in 5 to 20 seconds.`, 'sync'); } T.sOk = true;
        const w = M.angle(b), sec = (((360 - w) % 360) + 360) % 360 / (Math.max(df, 0.01) * 360); const now = sec < 0.35 || (w >= 0 && w < 4); return S(5, now ? ['c2'] : [], 'Close just before 12 o’clock', !now ? `12 o’clock in <b>${n0(sec)} s</b>. The breaker needs 0.08 s, so press Close 2 a little early.` : 'Now!', 'sync');
      }
      if (a.cb) {
        if (M.sel) return S(6, ['sel0'], 'Selector back to 0', 'The synchroscope is for short use only. It must be free for the next generator.', 'sync');
        if (!T.shared) { const d = p2 - p1, ok = Math.abs(d) < 60 && Math.abs(f - 60) < 0.12; if (ok) T.shT += 1; else T.shT = 0; if (T.shT > 14) T.shared = true;
          return S(7, ok ? [] : Math.abs(d) >= 60 ? [d < 0 ? more : f >= 59.97 ? 's2-' : 's1+'] : f < 60 ? ['s2+', 's1+'] : ['s2-', 's1-'], 'Share the load', ok ? 'Equal load at 60 Hz. Good.' : `${n0(p1)} and ${n0(p2)} kW. ${Math.abs(d) >= 60 ? (d < 0 ? 'Give generator 2 more speed and generator 1 less, in turn' : 'Generator 2 has too much: a little less speed') : 'Equal, now both a little ' + (f < 60 ? 'faster' : 'slower')}. Keep 60 Hz.`, 'both'); }
        const q1 = a.Q * C.S, q2 = b.Q * C.S; if (!T.qOk) { const d = q2 - q1; if (Math.abs(d) < 40) T.qOk = true; else { const hi = M.bus.V * C.V > 440.5; return S(7, [d < 0 ? (hi ? 'v1-' : 'v2+') : (hi ? 'v2-' : 'v1+')], 'Share the kvar', `${n0(q1)} and ${n0(q2)} kvar. kW follow the speed, <b>kvar follow the voltage</b>: ${d < 0 ? 'VOLTAGE 2 to RAISE, VOLTAGE 1 to LOWER' : 'VOLTAGE 2 to LOWER, VOLTAGE 1 to RAISE'}, in turn. Then cos φ is equal too.`, 'both'); } }
        if (p1 > 40) return S(8, [more], 'Move all load to generator 2', `Generator 1 still has ${n0(p1)} kW. Speed 2 up, speed 1 down, in turn, until it is below 40 kW.`, 'both');
        if (p1 < -15) return S(8, ['s1+'], 'Too far: reverse power', 'Generator 1 takes power now. A little more speed 1.', 'both');
        return S(8, ['o1'], 'Open breaker 1', 'Almost no load left. Open it now.', 'both');
      }
      if (a.run === 'on') return a.idle < 10 ? S(8, [], 'Let engine 1 cool down', `It runs without load some minutes on a real ship. Here ${n0(10 - a.idle)} s.`, 'both') : S(8, ['r1'], 'Stop engine 1', 'It has cooled down.', 'both');
      T.done = a.run === 'off' || a.run === 'stop'; const v = M.bus.V * C.V; return Math.abs(f - 60) > 0.12 ? S(9, [f < 60 ? 's2+' : 's2-'], 'Correct the frequency', 'Generator 2 carries the ship alone. Bring it to 60 Hz.', 'g2') : v < 435 ? S(9, ['v2+'], 'Correct the voltage', `${n0(v)} V with the full reactive load. Raise it to 440 V.`, 'g2') : S(10, [], 'Done', 'Generator 2 carries the ship alone.', 'g2');
    }

    // ---- synchroscope and lamps as they are seen ----
    function scope() { const g = M.g[M.sel], has = g && g.e > 0.5 && M.bus.on, a = has ? M.angle(g) : 0, s = has ? M.slip(g) : 0, on = !!has && M.fault !== 'scope'; T.sc = { on, lamps: !!has, a, ph: Math.abs(s) > 3 ? (s > 0 ? 40 : 320) : (a + 360) % 360, sync: on && M.window(g), ok: on && Math.abs(a) <= C.chk.a && Math.abs(s) <= 3 }; }
    const cache = {}, put = (q, t) => { if (cache[q] !== t) { cache[q] = t; $(q).textContent = t; } }, htm = (q, t) => { if (cache[q] !== t) { cache[q] = t; $(q).innerHTML = t; } }, mi = x => ('' + n0(x)).replace('-', '−').replace(/^−0$/, '0');
    function paint(now) {
      if (!M) return; const s = T.sc, i = s.on ? Math.round(s.ph / 10) % 36 : -1;
      if (cache.led !== i) { const c = all('.sy-sc g circle'); if (cache.led >= 0) c[cache.led].classList.remove('on'); if (i >= 0) c[i].classList.add('on'); cache.led = i; }
      const w = s.lamps ? Math.abs(Math.sin(s.a * Math.PI / 360)) : 0; all('.sy-lp i').forEach((e, n) => { e.style.setProperty('--w', M.fault === 'lamp' && n === 1 ? 0 : w.toFixed(2)); }); $('.sy-sc .ok').classList.toggle('on', s.ok); $('.sy-sc .sg').classList.toggle('on', s.sync);
      if (!now && performance.now() < tick) return; tick = performance.now() + 120;
      const [, a, b] = M.g, bus = M.bus; [[1, a], [2, b]].forEach(([n, g]) => { put(`[data-d=v${n}]`, '' + n0(g.V * C.V)); put(`[data-d=f${n}]`, g.f > 30 ? f2(g.f) : '0'); put(`[data-d=p${n}]`, mi(g.P * C.S)); put(`[data-d=q${n}]`, mi(g.Q * C.S)); htm(`[data-d=c${n}]`, pfT(g.P, g.Q, g.I)); $(`[data-d=q${n}]`).className = g.Q < -0.02 ? 'neg' : ''; put(`[data-d=i${n}]`, '' + n0(g.I * C.IN)); const e = $(`.sy-g[data-g="${n}"]`).classList; e.toggle('run', g.e > 0.5); e.toggle('cls', !!g.cb); e.toggle('trp', !!g.trip); $(`[data-d=p${n}]`).className = g.P < -0.01 ? 'neg' : ''; });
      put('[data-d=vb]', '' + n0(bus.V * C.V)); put('[data-d=fb]', bus.on ? f2(bus.f) : '0'); put('[data-d=pb]', '' + n0((a.P + b.P) * C.S)); put('[data-d=qb]', mi((a.Q + b.Q) * C.S)); htm('[data-d=cb]', pfT(a.P + b.P, a.Q + b.Q)); put('[data-d=ib]', ''); all('.sy-sel div button').forEach((e, n) => { e.classList.toggle('on', M.sel === n); e.setAttribute('aria-pressed', M.sel === n); });
      const h = next(), help = mode === 'learn' || (mode === 'free' && opt.hint); hl = help && !T.over ? h.k.flatMap(k => k === 'ack' ? [1, 2].filter(n => M.g[n].trip).map(n => k + n) : /^r\d/.test(k) ? [(/^(on|start)$/.test(M.g[+k[1]].run) ? 'of' : 'on') + k[1]] : [k]) : [];
      [1, 2].forEach(n => { [['s', M.g[n].ds], ['v', M.g[n].dv]].forEach(([q, d]) => { const z = q + n + d; if (cache['k' + q + n] !== z) { cache['k' + q + n] = z; $(`.sw[data-s=${q}${n}]`).style.setProperty('--a', d * 45 + 'deg'); } }); $(`[data-k=e${n}]`).classList.toggle('in', !!T.es[n]); }); if (cache.dl !== M.sel) { cache.dl = M.sel; $('.sy-sel .dl').style.setProperty('--a', M.sel * 45 + 'deg'); }
      all('.sy-ct [data-k]').forEach(e => { e.classList.toggle('hl', hl.includes(e.dataset.k)); e.classList.toggle('dn', !!held[e.dataset.k]); });
      const m = help ? `<b>${h.n && h.n < 9 ? `<i>${h.n}/8</i> ` : ''}${h.t}</b> <span>${h.d}</span>` : mode === 'test' ? `<b>Test.</b> <span>Bring generator 2 on, share the load, take generator 1 off. One thing on board is not in order.</span>` : '<b>Practice.</b> <span>Bring generator 2 on, share the load, take generator 1 off.</span>'; if (cache.msg !== m) { cache.msg = m; $('.sy-msg').innerHTML = m; }
      if (mode === 'learn' && T.vw !== h.v) { T.vw = h.v; go(h.v); }
      const t = M.t; put('.sy-t', mode === 'learn' ? '' : `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`);
      if (!T.over && ((mode === 'learn' && h.n === 10) || (mode === 'test' && T.done))) { T.wait = (T.wait || 0) + 1; if (T.wait > 12) finish(); }
      if (!T.over && mode === 'test' && T.black) { T.wait = (T.wait || 0) + 1; if (T.wait > 22) finish(); }
    }
    function frame(t) {
      raf = 0; if (!root.isConnected) return kill(); const dt = Math.min(0.1, Math.max(0, (t - last) / 1000)); last = t;
      if (M && !T.over) { M.run(dt); while (evN < M.ev.length) event(M.ev[evN++]); scope(); paint(); if (evT && performance.now() > evT) say(''); }
      raf = requestAnimationFrame(frame);
    }

    // ---- result and score ----
    const score = () => { const r = T.rec, a = r ? Math.abs(r.a) : 180, df = r ? Math.abs(r.df) : 9, dv = r ? Math.abs(r.dv) * 100 : 99, ln = (x, good, bad, p) => Math.round(p * Math.min(1, Math.max(0, (bad - x) / (bad - good)))), ord = (r && r.sel ? 5 : 0) + (T.selBack ? 5 : 0) + (T.shared ? 5 : 0) + (T.opened !== undefined && T.opened <= 80 && !T.hardstop ? 5 : 0);
      const R = [['Angle when closing', r ? f1(a) + '°' : 'not closed', ln(a, 4, 20, 30), 30, 'Press a little before 12 o’clock.'], ['Frequency difference', r ? sgn(r.df, 2) + ' Hz' : '–', ln(df, 0.12, 0.5, 15), 15, 'One turn of the light in 5 seconds or slower.'], ['Direction', r ? (r.df > 0 ? 'clockwise' : 'anticlockwise') : '–', r && r.df > 0 ? 5 : 0, 5, 'A little too fast, so generator 2 takes load at once.'], ['Voltage difference', r ? sgn(r.dv * 100, 1) + ' %' : '–', ln(dv, 1, 5, 15), 15, 'Compare both voltmeters before you close.'], ['Right order', [r && r.sel ? '' : 'selector not on G2', T.selBack ? '' : 'selector not back to 0', T.shared ? '' : 'load not shared equally first', T.opened !== undefined && T.opened <= 80 && !T.hardstop ? '' : 'generator 1 not opened near zero'].filter(Boolean).join(', ') || 'all right', ord, 20, 'Selector on, close, selector off, share, unload, open.'], ['Time', `${Math.floor(M.t / 60)}:${String(Math.floor(M.t % 60)).padStart(2, '0')}`, T.done ? ln(M.t, 180, 420, 5) : 0, 5, 'Quality first. Speed comes with practice.']];
      return R; };
    function finish() {
      while (evN < M.ev.length) event(M.ev[evN++]); T.over = true; const e = $('.sy-res'); say(''); hl = []; Object.keys(held).forEach(k => delete held[k]); M.g[1].ds = M.g[2].ds = M.g[1].dv = M.g[2].dv = 0;
      if (mode === 'test') { e.innerHTML = `<div><h3>What was not in order?</h3><p>One thing was wrong in this test.</p><div class="sy-q">${FAULTS.map(([k, t]) => `<button type="button" data-f="${k}">${t}</button>`).join('')}</div></div>`; e.hidden = false; e.querySelector('button').focus({ preventScroll: true }); return; }
      const r = T.rec; e.innerHTML = `<div><h3>Generator 2 carries the ship</h3>${r ? `<p>You closed <b>${f1(Math.abs(r.a))}°</b> from 12 o’clock, with <b>${sgn(r.df, 2)} Hz</b> and <b>${sgn(r.dv * 100, 1)} %</b> voltage.</p>` : ''}<p>Now do it without the marks.</p><div class="sy-bt"><button type="button" class="pri" data-m="free">Practice</button><button type="button" data-m="learn">Once more</button></div></div>`; e.hidden = false; e.querySelector('.pri').focus({ preventScroll: true });
    }
    function result(f) {
      const R = score(), ok = f === M.fault; R.push(['Hidden problem', FAULTS.find(x => x[0] === M.fault)[1], ok ? 10 : 0, 10, { scope: 'Close with the lamps: in the middle of the dark time.', lamp: 'Never trust one lamp. Look at the synchroscope too.', hunt: 'Governor. Wait for a quiet moment, then report it.', volt: 'Look at both voltmeters every time.' }[M.fault]]);
      const cut = T.black ? 30 : Math.min(30, T.trips * 10), sum = Math.max(0, R.reduce((s, x) => s + x[2], 0) - cut); let best = 0; try { best = +localStorage.getItem('eto:syncbest') || 0; if (sum > best) localStorage.setItem('eto:syncbest', sum); } catch (x) { /* ignore */ }
      const e = $('.sy-res'); e.innerHTML = `<div><h3><span class="sy-n ${sum >= 80 ? 'ok' : sum >= 50 ? 'mid' : 'no'}">${sum}</span> of 100 points</h3><p>${sum >= 80 ? 'Very good. You can do this calmly.' : sum >= 50 ? 'Not bad. See where the points went.' : 'More practice first.'}${best && best >= sum ? ` Your best: ${best}.` : best ? ' New best.' : ''}</p><div class="sy-tb"><table><tbody>${R.map(x => `<tr class="${x[2] >= x[3] * 0.8 ? 'ok' : x[2] ? 'mid' : 'no'}"><th>${x[0]}<small>${esc(x[1])}</small></th><td>${x[2] < x[3] * 0.8 || x[0] === 'Hidden problem' ? x[4] : ''}</td><td>${x[2]}/${x[3]}</td></tr>`).join('')}${cut ? `<tr class="no"><th>${T.black ? 'Blackout' : 'Breaker tripped'}</th><td></td><td>−${cut}</td></tr>` : ''}</tbody></table></div><div class="sy-bt"><button type="button" class="pri" data-m="test">New test</button><button type="button" data-m="free">Practice</button></div></div>`; e.scrollTop = 0; e.querySelector('.pri').focus({ preventScroll: true });
    }

    // ---- start, full screen, end ----
    function begin(m) {
      mode = m; const rnd = (a, b) => a + Math.random() * (b - a), side = Math.random() < 0.5 ? -1 : 1; let fl = m === 'test' ? FAULTS[Math.floor(Math.random() * 4)][0] : '';
      M = ETO.SyncCore(m === 'learn' ? { fs: 60.9, vs: 0.97, a0: 140, check: true } : { fs: 60 + side * rnd(0.4, 1.1), vs: fl === 'volt' ? 0.925 : 1 + (Math.random() < 0.5 ? -1 : 1) * rnd(0.008, 0.035), a0: rnd(-170, 170), fault: fl, check: m === 'free' && opt.check });
      T = { dn: {}, es: {}, trips: 0, shT: 0, sc: {}, rec: null, shared: false }; evN = 0; held = {}; hl = []; Object.keys(cache).forEach(k => { if (k !== 'led') delete cache[k]; }); scope(); say('');
      root.classList.add('on'); root.dataset.m = m; $('.sy-res').hidden = true; $('[data-x=fin]').hidden = m !== 'test'; all('.sy-seg button').forEach(b => { b.classList.toggle('on', b.dataset.m === m); b.setAttribute('aria-pressed', b.dataset.m === m); });
      if (!fs && (touch || innerWidth < 760)) full(true); lay(); if (!fs) root.scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' }); $('.sy-vw').value = m === 'learn' ? 'g2' : 'sync'; if (m === 'learn') T.vw = 'g2'; look(true); paint(true); if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
    }
    const own = on => { try { const q = on ? (root.requestFullscreen || root.webkitRequestFullscreen) : (document.fullscreenElement || document.webkitFullscreenElement) && (document.exitFullscreen || document.webkitExitFullscreen); const p = q && q.call(on ? root : document); if (p && p.catch) p.catch(() => { /* not allowed here (iPhone): it still fills the page */ }); } catch (e) { /* ignore */ } };
    function full(on, via) { if (fs === on) return; fs = on; root.classList.toggle('fs', on); document.documentElement.classList.toggle('v3-on', on); if (on) { try { history.pushState({ sy: 1 }, '', location.href); pushed = true; } catch (e) { pushed = false; } } else if (pushed) { pushed = false; if (!via) { try { history.back(); } catch (e) { /* ignore */ } } } own(on); lay(); setTimeout(() => { if (dead) return; lay(); size(); look(true); }, 60); }
    function end() { full(false); M = null; root.classList.remove('on'); if (raf) cancelAnimationFrame(raf); raf = 0; if (api) api.dispose(); api = null; shown = ''; $('.sy-fig').innerHTML = ''; const b = $('.sy-go button'); if (b) b.focus({ preventScroll: true }); }
    const onPop = () => { if (fs) { pushed = false; if (touch || innerWidth < 760) end(); else full(false, true); } }, onOwn = () => { if (fs && !(document.fullscreenElement || document.webkitFullscreenElement) && !touch) full(false); };
    const onKey = e => { if (!M || e.ctrlKey || e.metaKey || e.altKey || /input|select|textarea/i.test(e.target.tagName) || !root.getClientRects().length) return; const n = e.key.length === 1 ? e.key.toLowerCase() : e.key; if (n === 'Escape' && fs) { full(false); return; } if (n === 'f') { full(!fs); return; } const k = KEYS[n]; if (!k || T.over) return; e.preventDefault(); if (e.repeat) return; if (e.type === 'keydown') downT(k); };
    const offKey = e => { const k = KEYS[e.key.length === 1 ? e.key.toLowerCase() : e.key]; if (k && held[k]) up(k); }, drop = () => Object.keys(held).forEach(k => { if (!/^t[sv]/.test(k)) up(k); });
    function kill() { if (dead) return; dead = true; if (raf) cancelAnimationFrame(raf); if (api) api.dispose(); if (fs) document.documentElement.classList.remove('v3-on'); window.removeEventListener('popstate', onPop); document.removeEventListener('keydown', onKey); document.removeEventListener('keyup', offKey); window.removeEventListener('blur', drop); document.removeEventListener('fullscreenchange', onOwn); ro.disconnect(); }
    window.addEventListener('popstate', onPop); document.addEventListener('keydown', onKey); document.addEventListener('keyup', offKey); window.addEventListener('blur', drop); document.addEventListener('fullscreenchange', onOwn);
    root.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const d = b.dataset; if (d.m) begin(d.m); else if (d.f) result(d.f); else if (d.x === 'again') begin(mode); else if (d.x === 'fs') full(!fs); else if (d.x === 'end') end(); else if (d.x === 'fin') { if (T && !T.over) finish(); } else if (d.k && e.detail === 0) { downT(d.k); up(d.k); } });
    { const c = $('.sy-ct'); let on = null, id = 0; c.addEventListener('pointerdown', e => { const b = e.target.closest('[data-k]'); if (!b || e.button) return; e.preventDefault(); if (on) up(on); on = b.dataset.k; id = e.pointerId; try { b.setPointerCapture(id); } catch (x) { /* ignore */ } downT(on); if (touch && navigator.vibrate) navigator.vibrate(9); }); c.addEventListener('pointermove', e => { if (!on || e.pointerId !== id || !/^[sv]\d[+-]$/.test(on)) return; const q = $(`.sw[data-s=${on.slice(0, 2)}]`).getBoundingClientRect(), d = e.clientX - q.left - q.width / 2; if (Math.abs(d) < 6) return; const k = on.slice(0, 2) + (d > 0 ? '+' : '-'); if (k !== on) { up(on); on = k; downT(k); } }); const off = e => { if (on && e.pointerId === id) { const k = on; on = null; up(k); } }; ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(n => c.addEventListener(n, off)); c.addEventListener('contextmenu', e => { if (e.target.closest('[data-k]')) e.preventDefault(); }); }
    $('.sy-vw').addEventListener('change', () => { look(); $('.sy-vw').blur(); }); $('.sy-ev').addEventListener('click', () => say(''));
    all('[data-o]').forEach(i => i.addEventListener('change', () => { opt[i.dataset.o] = i.checked; if (M) { M.check = mode === 'learn' || (mode === 'free' && opt.check); paint(true); } }));
    const ro = new ResizeObserver(lay); ro.observe(root); lay();
    root.sim = { get M() { return M; }, get T() { return T; }, get api() { return api; }, begin, down: downT, up, next, finish, full, view: go };
  }
  // ---------- the other sections ----------
  const S = [];
  S.push(['sim', '🎚️', 'Simulator', MARK, out => sim(out.querySelector('.sy'))]);
  S.push(['use', '🕹️', 'How to use it', () => `
    ${H('Operate')}
    ${L(['Touch the knobs and buttons <b>on the switchboard</b>, or use the large buttons. Both do the same.', 'SPEED and VOLTAGE are switches with a spring, as on a real board. Hold the left side for LOWER, the right side for RAISE. Let go: it springs back to 0. A tap is a small step.', 'EMERGENCY STOP stays in. Press it again to turn it free.', 'Turn the board with one finger or the mouse. Choose another place in the list at the top left: panel, generators, whole board, running engine.', 'Phone: hold it upright. The ✕ at the top closes the simulator.'])}
    ${H('Read kvar and cos φ')}
    ${TB(['You turn', 'It moves', 'Look at'], [['SPEED', 'kW', 'kW meters'], ['VOLTAGE', 'kvar', 'kvar and cos φ meters']])}
    ${L(['<b>ind</b> (IND on the meter): the generator gives kvar. Normal, because motors need them.', '<b>cap</b> (CAP, kvar below zero): the generator takes kvar from the other one. Raise its voltage a little or lower the other.', 'The ship always needs the same: 520 kW, 390 kvar, cos φ 0.80. The two generators only divide it.', 'Equal kW and equal kvar give equal cos φ and the lowest current: about 425 A each (calculated).', 'Under 5 % of the rated current the screen shows no cos φ. The meter on the board then stands at 1 (our setting), without voltage at 0.5 CAP.'])}
    ${H('Keys on a computer')}
    ${TB(['Key', 'Does'], [['← →', 'Speed of generator 2'], ['↑ ↓', 'Voltage of generator 2'], ['A D', 'Speed of generator 1'], ['X W', 'Voltage of generator 1'], ['0 1 2 3', 'Synchronise selector'], ['C / O', 'Close / open breaker 2'], ['V / P', 'Close / open breaker 1'], ['S / Q', 'Start or stop engine 2 / engine 1'], ['R', 'RESET, both generators'], ['F', 'Full screen']])}
    ${H('The three levels')}
    ${L(['<b>Learn:</b> eight steps, the next control is marked yellow. A sync check relay stops a bad closing.', '<b>Practice:</b> voltage and speed of generator 2 are different every time. Hints and sync check relay as you like. Try the mistakes too: here nothing breaks.', '<b>Test:</b> no hints, no sync check relay, one hidden problem. At the end you name it.'])}
    ${H('Points in the test')}
    ${TB(['Item', 'Full points', 'Points'], [['Angle when closing', 'up to 4°, none from 20°', '30'], ['Frequency difference', 'up to 0.12 Hz, none from 0.5 Hz', '15'], ['Direction', 'generator 2 a little faster', '5'], ['Voltage difference', 'up to 1 %, none from 5 %', '15'], ['Right order', 'selector on, off, equal load, open near zero', '20'], ['Time', 'up to 3 minutes, none from 7', '5'], ['Hidden problem', 'named correctly', '10']])}
    <p>Each trip costs 10 points, a blackout 30. The limits are our own choice for practice, not a class rule.</p>`]);
  S.push(['err', '💥', 'Mistakes and results', () => `
    ${TB(['Mistake', 'What you see', 'Why'], [['Closed out of phase', 'Current shock, breaker trips. Near 6 o’clock both trip: blackout', 'The voltages stand against each other over the breaker'], ['Generator 2 too slow', 'kW below zero, trip after 5 s', 'It is driven as a motor: reverse power'], ['Voltage not equal', 'kvar and cos φ very different, ammeters high, kW normal. The weak one can go to CAP', 'Reactive current between the generators'], ['Closed too fast', 'kW swings', 'The rotor is pulled into step'], ['Generator 1 opened with load', 'Frequency dips', 'All load falls on generator 2 at once'], ['Selector left on G2', 'Points lost', 'The next generator cannot be synchronised safely']])}
    ${H('How big is the shock?')}
    <p>First moment: <b>I = 2 × sin(angle ÷ 2) ÷ (X″d of set 1 + X″d of set 2)</b>. Both sets have X″d = 0.099 here (calculated from the data sheet, see next section).</p>
    ${TB(['Angle', 'Times rated current', 'kA'], [5, 10, 20, 30, 60, 90, 120, 180].map(d => { const i = 2 * Math.sin(d * Math.PI / 360) / 0.1988; return [d + '°', i.toFixed(1), (i * 1.312).toFixed(1)]; }))}
    <p>At 180° it is as high as a three-phase short circuit directly at the generator terminals. All values are calculated, without the direct current part, which makes the first peak higher.</p>
    ${H('What it can damage')}
    ${L([`<b>At once or little by little:</b> every bad closing adds fatigue to the shaft and its keyways, bearings and windings, even when nothing is seen.`,
      `<b>Look at:</b> coupling bolts and hub, shaft run-out at the coupling, bearings, end-winding supports, loose bolts and ties, exciter, generator breaker.`,
      `<b>Limits a generator is built for</b> (IEEE C50.12 / C50.13): 10°, 5 % voltage, 0.067 Hz. The engine maker may give other limits.`])}
    <p>From ${X(PS, 'IEEE PSRC, Practices for Generator Synchronizing Systems')}. It is written for power stations; the maker of your set decides what to check.</p>
    <p>How the devices work and how to set them: ${A('dieselgen.html', 'Diesel Generators')}, ${A('pmsguide.html', 'Power Management System')}, ${A('protrelays.html', 'Protection Relays & Coordination')}. The board itself: ${A('msb3d.html', 'Main Switchboard 3D Model')}.</p>`]);
  S.push(['calc', '🧮', 'What is calculated', () => `
    <p>Two equal sets of 1000 kVA, 800 kW, 440 V, 60 Hz, 1312 A. The program calculates speed, angle, voltage and current of both sets 2000 times in a second. The formulas are tested against hand calculations.</p>
    ${H('From the makers')}
    ${TB(['Value', 'Used here', 'From'], [['Breaker closing time', '0.08 s', X(WL, 'Siemens 3WL')], ['X″d and X′d', '0.099 and 0.126, brought from 1338 to 1000 kVA', X(SF, 'Stamford S6L1D-F4')], ['Moving mass', '422 kgm² at 900 rpm, H = 1.87 s (calculated)', X(PG, 'MAN 6L23/30H')], ['Speed setting range', '−5 to +10 %', X(PG, 'MAN 6L23/30H')], ['Droop possible', '0 to 10 %, or 0 to 5 % electronic', X(PG, 'MAN') + ', ' + X(P3, 'Mk3')], ['Power factor meter', '0.5 cap to 0.5 ind, even by phase angle, needs 5 % current', X(PFQ, 'DEIF PFQ')], ['Synchroscope', '36 lights, stops above 3 Hz, sync relay at 10° and 5 %', X(CSQ, 'DEIF CSQ-3 manual')], ['Reverse power', 'at most 15 %, delay 3 to 10 s', X(DNU, 'DNV Pt.4 Ch.8') + ' (January 2012, older edition)']])}
    ${H('Our examples')}
    ${L(['Droop 4 % for speed and voltage.', 'Speed switch 0.2 Hz in one second, voltage 2.6 V in one second.', 'Reverse power trip: 8 % (64 kW), 5 s. Overload 115 %, 20 s. Short-time 3 times rated current, 0.1 s. A shock above 5 times opens the incoming breaker at once.', 'Load 520 kW at cos φ 0.8, it does not change.', 'Response of governor and voltage regulator. Start in 8 s. Cooling down shortened to 10 s.'])}
    ${H('Not in the simulator')}
    ${L(['Automatic synchronising and load sharing by the PMS.', 'Bus tie and shore supply.', 'Damage after a bad closing.'])}
    <p class="note"><b>For practice only.</b> It does not replace approved training. On board, the manual, the standing orders and the chief engineer decide.</p>`]);
  S.push(['sources', '📚', 'Sources', () => sourceList([
    ['Siemens – 3WL air circuit breakers, technical data: make-time and opening time', WL],
    ['Stamford | AvK – S6L1D-F4 technical data sheet, Rev F, 2025: reactances and time constants', SF],
    ['Everllence (MAN) – L23/30H project guide: moving mass, speed setting, droop, load steps', PG],
    ['Everllence (MAN) – L23/30H Mk3 project guide: droop of the electronic governor', P3],
    ['Siemens – SIRIUS ACT 3SU1 system manual, 06/2016: shape of the push-buttons (page 380) and the mushroom button (page 387)', 'https://cache.industry.siemens.com/dl/files/462/107542462/att_893544/v1/manual_SIRIUS_ACT_3SU1_en-US.pdf'],
    ['Schneider Electric – colours of push-buttons in IEC 60204-1: start white, stop black, reset blue (read in search results only)', 'https://www.se.com/uk/en/faqs/FA28043/'],
    ['US Navy training course, System Control Panel: the RAISE / LOWER speed switch springs back to the middle (read in search results only)', 'https://navyaviation.tpub.com/14114/System-Control-Panel-302.html'],
    ['DEIF – CSQ-3 check synchroscope, user manual', CSQ],
    ['DEIF – PFQ power factor meter, data sheet: dial, ranges, lowest current', PFQ],
    ['DEIF – WQ watt and var meters, data sheet', WQ],
    ['IEEE PSRC Working Group J20 – Practices for Generator Synchronizing Systems, April 2024: damage and inspection after a bad closing, limits', PS],
    ['DNV – Rules for ships Pt.4 Ch.8, January 2012 (older edition): reverse power, synchronising devices', DNU]
  ])]);

  ETO.page({
    title: 'Generator Synchronising Simulator', icon: '🎚️', accent: '#be123c',
    subtitle: 'Stand at a real 440 V main switchboard in 3D. Start generator 2, synchronise it by hand, share the load and take generator 1 off.',
    refs: ['DEIF CSQ-3', 'Siemens 3WL', 'Stamford S6L1D-F4', 'MAN L23/30H project guide', 'DNV Pt.4 Ch.8 (2012)'],
    calcs: S.map(([id, icon, title, html, ready]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html(), ready }) }))
  });
})();
