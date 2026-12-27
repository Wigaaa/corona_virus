(function () {
  const { R, lvl, esc, fmt } = ETO;
  const n0 = x => fmt(x, 0), n1 = x => fmt(x, 1);
  const STATE = [['on', 'On line'], ['sb', 'Standby (auto)'], ['off', 'Off / not available']];
  // ---------- live diagrams: 2D, like the mimic on a real PMS screen. One picture for each section, drawn from the same result as the table ----------
  const VZ = (() => {
    const r1 = x => Math.round(x * 10) / 10, cl = (x, a, b) => Math.min(b, Math.max(a, x)), calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
    const tx = (x, y, t, c = '', a = 'middle') => `<text x="${r1(x)}" y="${r1(y)}" class="${c}" text-anchor="${a}">${esc(t)}</text>`, ln = (d, c) => `<path d="${d}" class="ln ${c}"/>`, bx = (x, y, w, h, c, r = 0) => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(Math.max(0, w))}" height="${r1(Math.max(0, h))}" rx="${r}" class="${c}"/>`;
    const flow = d => `<path d="${d}" class="fl"/>`, dot = (x, y, c) => `<circle cx="${r1(x)}" cy="${y}" r="4" class="dt ${c}"/>`, cb = (x, y, on, c) => `<rect x="${r1(x - 6)}" y="${y}" width="12" height="12" class="cb ${on ? 'on' : ''} ${c}"/>`;
    // engine with alternator
    const set = (x, y, c) => `<g class="gs ${c}" transform="translate(${r1(x)} ${y})"><path d="M-30 6h32v20h-32zM-27 6V0h5v6M-19 6V0h5v6M-11 6V0h5v6M-3 6V0h5v6M2 16h4M-33 26H27"/><circle cx="17" cy="15" r="11"/><text x="17" y="19" text-anchor="middle">G</text></g>`;
    const wrap = (t, n) => { const o = ['']; t.split(/\s+/).forEach(w => { const i = o.length - 1; if (o[i] && (o[i] + ' ' + w).length > n) o.push(w); else o[i] = (o[i] + ' ' + w).trim(); }); return o; };
    const K = {
      // what if a generator trips
      trip: { h: 392, set: 1, slide: { i: 1, k: 'load', l: 'Load', u: 'kW', max: d => Math.max(100, Math.ceil(d.v.dg.reduce((s, g) => s + (g.st === 'on' ? g.kw : 0), 0) * 1.15 / 100) * 100), step: 10 }, tip: 'Tap a running generator to trip it.', n: d => d.tl.length, ms: 1700,
        msg: (d, i) => [d.tl[i].time + ' s', d.tl[i].ev.replace(/^[^\w(]+/, ''), d.tl[i].s],
        st: (d, i) => { const e = d.tl[i]; return { load: e.load, cap: e.cap, x: i, dg: e.st.map((s, n) => ({ s, p: s === 'on' && e.cap ? e.load / e.cap * 100 : 0, w: s === 'on' && e.cap ? e.load * d.v.dg[n].kw / e.cap : 0, on: s === 'on' ? 1 : 0, go: i && (s === 'rec' || s === 'sb') && d.tl.slice(i).some(q => q.st[n] === 'on') ? 1 : 0 })), off: d.v.pt.map((_, n) => e.off.includes(n) ? 1 : 0) }; },
        draw(d, s, W, i) {
          const D = d.v.dg, U = Math.max(W, D.length * 80), c = U / D.length, live = s.cap > 0, pc = live ? s.load / s.cap * 100 : 0, L = [...d.v.pt.map((p, n) => ({ n: p.n, kw: p.kw, off: s.off[n] > 0.5 })), { n: 'Essential load – steering, pumps', kw: Math.max(0, d.v.load - d.v.pt.reduce((a, p) => a + p.kw, 0)), off: false }], m = U / L.length, sc = (U - 24) / 1.5, lv = pc > 100 ? 'r' : pc > 85 ? 'y' : 'g', bc = live ? 'g' : 'x';
          let h = tx(12, 20, live ? `${n0(s.load)} kW on ${n0(s.cap)} kW` : 'BLACKOUT', 'b' + (live ? '' : ' tr'), 'start') + tx(U - 12, 20, live ? n0(pc) + ' %' : '0 V', 'b t' + (live ? lv : 'r'), 'end') + bx(12, 27, U - 24, 9, 'bg', 3) + bx(12, 27, cl(pc / 100, 0, 1.5) * sc, 9, 'f' + lv, 3) + `<path d="M${r1(12 + sc)} 24v15" class="tk"/><path d="M${r1(12 + sc * d.v.ol / 100)} 24v15" class="tk r"/>` + tx(12 + sc, 49, '100 %', 's') + (d.v.ol > 112 ? tx(12 + sc * d.v.ol / 100, 49, d.v.ol + ' %', 's tr') : '');
          D.forEach((g, n) => { const q = s.dg[n], x = c * (n + 0.5), st = q.on > 0.5 ? 'g' : q.s === 'trip' ? 'r' : q.go ? 'y' : 'x', T = q.on > 0.5 ? `${n0(q.w)} kW` : q.s === 'trip' ? 'TRIPPED' : q.go ? 'STARTING' : q.s === 'sb' ? 'STANDBY' : q.s === 'rec' ? 'OPEN' : 'OFF', tap = i === 0 ? g.st === 'on' : d.tl[0].st[n] === 'on', up = `M${r1(x)} 138V154`, dn = `M${r1(x)} 166V184`;
            h += `<g${tap ? ` class="tap" data-g="${n}" role="button" tabindex="0" aria-label="Trip ${esc(g.n)}"` : ''}>` + (tap ? bx(x - c / 2 + 3, 56, c - 6, 86, 'hit', 6) : '') + tx(x, 70, g.n, 'b') + tx(x, 84, T, 't' + st) + bx(x - 30, 90, 60, 7, 'bg', 2) + bx(x - 30, 90, cl(q.p / 120, 0, 1) * 60, 7, q.p > 100 ? 'fr' : q.p > 85 ? 'fy' : 'fg', 2) + set(x, 108, st) + '</g>' + ln(`M${r1(x + 17)} 134V138H${r1(x)}`, st === 'r' || st === 'x' ? 'x' : st) + ln(up, st === 'g' ? 'g' : st === 'y' ? 'y' : 'x') + cb(x, 154, q.on > 0.5, st === 'r' ? 'r' : '') + ln(dn, bc) + (q.on > 0.5 ? flow(up) + flow(dn) : '') + dot(x, 184, bc); });
          h += `<path d="M10 184H${r1(U - 10)}" class="bus ${bc}"/>`;
          L.forEach((p, n) => { const x = m * (n + 0.5), on = live && !p.off, e = p.off ? 'r' : on ? 'g' : 'x', nm = p.n.split(/\s+–\s+/), w = wrap(nm[1] || nm[0], Math.floor((m - 12) / 5.6)).slice(0, 3), a = `M${r1(x)} 184V200`, b = `M${r1(x)} 212V226`; h += dot(x, 184, bc) + ln(a, bc) + cb(x, 200, !p.off, p.off ? 'r' : on ? '' : 'x') + ln(b, on ? 'g' : 'x') + (on ? flow(a) + flow(b) : '') + bx(x - m / 2 + 4, 226, m - 8, 70, 'ld ' + e, 5) + tx(x, 240, nm[1] ? nm[0] : '', 's w') + w.map((t, k) => tx(x, (nm[1] ? 252 : 244) + k * 11, t, 's')).join('') + tx(x, 291, p.off ? 'OFF' : on ? n0(p.kw) + ' kW' : '0 kW', 'k t' + (p.off ? 'r' : on ? 'g' : 'x')); });
          const N = d.tl.length, X = k => 14 + (N > 1 ? k * (U - 28) / (N - 1) : 0), mx = Math.max(...d.tl.map(t => Math.max(t.cap, t.load))) * 1.08 || 1, Y = v => 374 - v / mx * 62, sp = f => d.tl.map((t, k) => (k ? `H${r1(X(k))}V` : `M${r1(X(0))} `) + r1(Y(f(t)))).join('');
          h += `<path d="${sp(t => t.load)}V374H14Z" class="ar"/><path d="${sp(t => t.cap)}" class="ln g"/><path d="M14 374H${r1(U - 14)}" class="ax"/>` + d.tl.map((t, k) => k && t.time === d.tl[k - 1].time ? '' : tx(cl(X(k), 20, U - 20), 387, t.time + ' s', 's')).join('') + `<path d="M${r1(X(s.x))} 306V374" class="cu"/>` + tx(26, 310, 'kW on line', 's tg', 'start') + tx(90, 310, 'load', 's to', 'start');
          return [U, h]; } },
      // spinning reserve
      reserve: { h: 292, set: 1, slide: { i: 2, k: 'load', l: 'Present load', u: 'kW', max: d => Math.ceil(d.v.cap * 1.1 / 100) * 100, step: 10 }, tip: 'Green outline = kW on line. Dashed line = your limit.',
        st: d => ({ ...d.v }), draw(d, s, W) {
          const c = W / 3, mx = Math.max(s.cap, s.load + s.step) * 1.06, H = v => v / mx * 190, B = 240, w = Math.min(96, c - 30); let h = '';
          [['Now', s.cap, 0, 85], ['Consumer started', s.cap, s.step, s.lim], ['Largest set lost', Math.max(0, s.cap - s.big), 0, 100]].forEach(([t, cap, add, lim], i) => { const x = c * (i + 0.5), L = s.load + add, p = cap ? L / cap * 100 : Infinity, e = p > (i === 2 ? 110 : i ? 100 : 100) ? 'r' : p > lim ? 'y' : 'g', X = x - w / 2;
            h += bx(X, B - H(cap), w, H(cap), 'cap') + (i === 2 ? bx(X, B - H(s.cap), w, H(s.cap - cap), 'lost') : '') + bx(X, B - H(s.load), w, H(s.load), 'f' + e) + (add ? bx(X, B - H(L), w, H(add), 'fo') : '') + (i < 2 ? `<path d="M${r1(X - 7)} ${r1(B - H(cap * s.lim / 100))}h${r1(w + 14)}" class="li"/>` : '') + tx(x, Math.min(B - H(Math.max(s.cap, L)) - 8, 40), isFinite(p) ? n0(p) + ' %' : 'no set left', 'b t' + e) + (H(s.load) > 20 ? tx(x, B - 8, n0(s.load) + ' kW', 'd') : '') + (add && H(add) > 13 ? tx(x, B - H(s.load) - 4, '+' + n0(add), 'd') : '') + (!i && H(cap - L) > 26 ? tx(x, B - H(L) - 9, `${n0(cap - L)} free`, 's w') : '') + (i === 2 && H(s.big) > 14 ? tx(x, B - H(s.cap) + H(s.cap - cap) / 2 + 4, 'lost', 's w') : '');
            wrap(t, 13).forEach((q, k) => { h += tx(x, 257 + k * 14, q, 'n'); }); });
          return [W, h + `<path d="M8 ${B}H${W - 8}" class="ax"/>`]; } },
      // DP: loss of one bus
      dp: { h: 300, set: 1, tabs: ['Both buses on', 'Bus A lost', 'Bus B lost'], slide: { i: 6, k: 'req', l: 'Power needed', u: 'kW', max: d => Math.ceil(Math.max(d.a + d.b, 100) / 100) * 100, step: 10 }, n: () => 3, ms: 2600, tip: 'Example arrangement: one bow and one stern thruster on each bus.',
        msg: (d, i) => { const av = [d.a + d.b, d.b, d.a][i], ok = av >= d.v.req; return [['Intact', 'Bus A lost', 'Bus B lost'][i], `${n0(av)} kW for the thrusters, ${n0(d.v.req)} kW needed. ${ok ? 'The vessel holds its position.' : 'Not enough: the vessel drifts off.'}`, ok ? 'ok' : 'bad']; },
        st: (d, i) => { const a = i === 1 ? 0 : 1, b = i === 2 ? 0 : 1, av = a * d.a + b * d.b; return { a, b, A: a * d.a, B: b * d.b, dr: d.v.req > 0 ? cl(1 - av / d.v.req, 0, 1) : 0, th: d.v.req > 0 ? Math.min(1, av / d.v.req) : 0 }; },
        draw(d, s, W) {
          const L = Math.min(W - 24, 560), x0 = (W - L) / 2, y = 128, u = f => x0 + L * f, hull = o => `M${r1(u(0.02))} ${y - 50 + o}H${r1(u(0.72))}Q${r1(u(0.92))} ${y - 46 + o} ${r1(u(1))} ${y + o}Q${r1(u(0.92))} ${y + 46 + o} ${r1(u(0.72))} ${y + 50 + o}H${r1(u(0.02))}Q${r1(u(0))} ${y + o} ${r1(u(0.02))} ${y - 50 + o}Z`, off = s.dr ? 10 + s.dr * 26 : 0;
          const D = off * Math.min(1, s.dr * 20), AR = (x, y1, y2, c) => `<path d="M${r1(x)} ${r1(y1)}V${r1(y2)}M${r1(x - 6)} ${r1(y2 + (y2 > y1 ? -8 : 8))}L${r1(x)} ${r1(y2)}L${r1(x + 6)} ${r1(y2 + (y2 > y1 ? -8 : 8))}" class="aw ${c}"/>`;
          let h = [0.2, 0.44, 0.68].map(f => AR(u(f), 26, 62, 'ev')).join('') + tx(u(0.44), 17, 'Wind, waves, current', 's w') + (D > 1 ? `<path d="${hull(0)}" class="tg"/>` + tx(u(1), y - 59, 'wanted position', 's', 'end') : '') + `<g transform="translate(0 ${r1(D)})"><path d="${hull(0)}" class="hu"/>`;
          [[-1, 'A', s.a, d.v.ga, d.v.ha, 0.86], [1, 'B', s.b, d.v.gb, d.v.hb, 0.79]].forEach(([k, n, on, g, ho, bow]) => { const by = y + k * 19, c = on > 0.5 ? 'g' : 'r', t = `M${r1(u(0.2))} ${by}H${r1(u(0.09))}`, q = `M${r1(u(0.66))} ${by}H${r1(u(bow) - 9)}`;
            h += `<path d="M${r1(u(0.2))} ${by}H${r1(u(0.66))}" class="bus ${on > 0.5 ? c : 'x'}"/>` + ln(t, on > 0.5 ? 'g' : 'x') + ln(q, on > 0.5 ? 'g' : 'x') + (on > 0.5 ? flow(t) + flow(q) : '') + dot(u(0.2), by, on > 0.5 ? 'g' : 'x') + dot(u(0.66), by, on > 0.5 ? 'g' : 'x') + tx(u(0.43), by + (k < 0 ? -9 : 18), on > 0.5 ? `Bus ${n}: ${n0(g)} kW, hotel ${n0(ho)}` : `Bus ${n} lost`, 's ' + (on > 0.5 ? 'w' : 'tr'))
              + [[0.07, 'st'], [bow, 'bo']].map(([f]) => `<circle cx="${r1(u(f))}" cy="${by}" r="9" class="th ${on > 0.5 ? 'g' : 'x'}"/><path d="M${r1(u(f))} ${by - 6}V${by + 6}" class="pr ${on > 0.5 ? 'g' : 'x'}"/>`).join(''); });
          h += ln(`M${r1(u(0.31))} ${y - 19}V${y - 6}M${r1(u(0.31))} ${y + 6}V${y + 19}`, 'x') + cb(u(0.31), y - 6, false, '') + tx(u(0.31) + 11, y + 4, 'bus-tie open', 's', 'start') + '</g>';
          h += [0.07, 0.82].map(f => s.th > 0.03 ? AR(u(f), y + 50 + D + 6 + 36 * s.th, y + 50 + D + 6, 'tu') : '').join('') + tx(u(0.45), y + 74 + D, 'thrust', 's tc');
          const X0 = 12, mx = Math.max(d.a + d.b, d.v.req, 1) * 1.08, S = v => v / mx * (W - 24), yb = 262, tot = s.A + s.B; h += tx(X0, yb - 8, 'Power for the thrusters', 's w', 'start') + bx(X0, yb, W - 24, 16, 'bg', 3) + bx(X0, yb, S(s.A), 16, 'fa') + bx(X0 + S(s.A), yb, S(s.B), 16, 'fb') + (S(s.A) > 44 ? tx(X0 + S(s.A) / 2, yb + 12, 'A ' + n0(s.A), 'd') : '') + (S(s.B) > 44 ? tx(X0 + S(s.A) + S(s.B) / 2, yb + 12, 'B ' + n0(s.B), 'd') : '') + `<path d="M${r1(X0 + S(d.v.req))} ${yb - 5}v26" class="tk w"/>` + tx(cl(X0 + S(d.v.req), 58, W - 58), yb + 33, `needed ${n0(d.v.req)} kW`, 's ' + (tot >= d.v.req - 0.5 ? 'tg' : 'tr'));
          return [W, h]; } },
      // blackout and recovery, by the clock
      bo: { h: 392, clock: 1, from: () => -4, to: d => d.end + 5, ms: 15000, slide: { i: 0, k: 'edg', l: 'Emergency generator ready after', u: 's', max: () => 90, step: 1 }, tip: 'Times come from your values below.',
        msg: (d, t) => { if (t < 0) return ['Before', 'Normal operation. The main switchboard feeds the emergency switchboard.', 'ok']; let e = d.t[0]; d.t.forEach(q => { if (q[0] <= t && q[0] >= e[0]) e = q; }); return [n0(Math.floor(t)) + ' s', e[1], e[2]]; },
        draw(d, t, W) {
          const v = d.v, up = t < 0, me = up || t >= v.mdg, tb = d.end, tie = up || t >= tb, eg = !up && t >= v.edg && t < tb, es = eg || (tie && me), k = up ? v.steps : v.dt > 0 ? cl(Math.floor((t - v.mdg) / v.dt + 1e-9), 0, v.steps) : me ? v.steps : 0, U = W, mx = U * 0.55, ex = U * 0.67, L = Math.min(U - 20, 460), x0 = (U - L) / 2, all = up || (me && k >= v.steps), g = x => me && !up && k < v.steps ? x % 2 === 0 : true;
          let h = bx(0, 0, U, 112, 'sk') + [[0.06, 14], [0.17, 34], [0.33, 12], [0.52, 26], [0.71, 10]].map(([a, b]) => `<circle cx="${r1(a * U)}" cy="${b}" r="1.1" class="sr"/>`).join('') + bx(0, 92, U, 20, 'se'), X = f => r1(x0 + L * f);
          h += `<path d="M${X(0.02)} 70H${X(0.7)}L${X(0.76)} 60H${X(0.98)}L${X(0.93)} 100H${X(0.05)}Z" class="shp"/><path d="M${X(0.08)} 70V30H${X(0.3)}V70M${X(0.11)} 30V20H${X(0.27)}V30M${X(0.15)} 20V9H${X(0.2)}V20" class="shp"/>`;
          for (let r = 0; r < 4; r++) for (let c = 0; c < 7; c++) { const n = r * 7 + c, em = n % 7 === 0 || n === 10, on = all || (me && !up && g(n)) || (es && n % 3 === 0) || em && !me && !es ? 1 : 0, dim = on && !me && !es; h += bx(+X(0.095 + c * 0.028), 34 + r * 9, L * 0.017, 4.6, on ? dim ? 'wn dm' : 'wn on' : 'wn'); }
          h += [[0.175, 7], [0.965, 57]].map(([f, y]) => `<circle cx="${X(f)}" cy="${y}" r="2.6" class="nl"/>`).join('') + tx(U - 10, 20, t < 0 ? 'before' : `${n0(Math.floor(t))} s`, 'b', 'end') + tx(U - 10, 36, me ? 'main power on' : es ? 'emergency power' : 'battery only', 's ' + (me ? 'tg' : es ? 'ty' : 'tr'), 'end');
          const mc = me ? 'g' : 'x', ec = es ? 'g' : 'x', a = U * 0.17, b = U * 0.84, ms = me ? 'g' : 'y', eb = eg ? 'g' : !up && t < v.edg ? 'y' : 'x', pa = (x, c, on) => ln(`M${r1(x + 17)} 164V168H${r1(x)}V176`, c) + cb(x, 176, on, '') + (x => ln(`M${r1(x)} 188V206`, on ? 'g' : x === a ? mc : ec) + (on ? flow(`M${r1(x)} 188V206`) : ''))(x);
          h += tx(a, 131, 'Main generator', 'n') + set(a, 138, ms) + pa(a, ms, me) + tx(b, 131, 'Emergency gen.', 'n') + set(b, 138, eb) + pa(b, eb, eg) + `<path d="M10 206H${r1(mx)}" class="bus ${mc}"/><path d="M${r1(ex)} 206H${U - 10}" class="bus ${ec}"/>` + dot(a, 206, mc) + dot(b, 206, ec);
          const c = (mx + ex) / 2, l1 = `M${r1(mx)} 206H${r1(c - 6)}`, l2 = `M${r1(c + 6)} 206H${r1(ex)}`; h += ln(l1, mc) + ln(l2, ec) + cb(c, 200, tie, '') + (tie && me ? flow(l1) + flow(l2) : '') + tx(c, 194, 'tie', 's') + tx(mx - 2, 198, 'MSB', 's w', 'end') + tx(ex + 4, 198, 'ESB', 's w', 'start') + (!up && !me ? tx(a + 38, 156, 'starting', 's ty', 'start') : '') + (eb === 'y' ? tx(b - 36, 156, 'starting', 's ty', 'end') : '');
          const N = Math.min(v.steps, 12), sw = (mx - 14) / Math.max(N, 1); for (let i = 0; i < N; i++) { const x = 12 + sw * (i + 0.5), on = me && i < Math.round(k * N / Math.max(1, v.steps)); h += dot(x, 206, mc) + ln(`M${r1(x)} 206V218`, mc) + cb(x, 218, on, on ? '' : 'x') + ln(`M${r1(x)} 230V240`, on ? 'g' : 'x') + `<circle cx="${r1(x)}" cy="248" r="8" class="th ${on ? 'g' : 'x'}"/>` + (sw > 18 ? tx(x, 252, 'M', 's ' + (on ? 'w' : '')) : ''); }
          h += tx(12, 273, N ? `Restart in steps: ${k} of ${v.steps}` : 'No restart steps', 's w', 'start') + dot(b, 206, ec) + ln(`M${r1(b)} 206V226`, ec) + (es ? flow(`M${r1(b)} 206V226`) : '') + bx(ex, 226, U - 10 - ex, 34, 'ld ' + ec, 5) + tx((ex + U - 10) / 2, 240, 'Emergency', 's w') + tx((ex + U - 10) / 2, 252, 'consumers', 's w');
          const bat = !up && !es, by = 290; h += bx(12, by, 44, 26, 'ld ' + (bat ? 'y' : 'g'), 3) + bx(56, by + 8, 4, 10, 'bt') + tx(34, by + 17, bat ? n0(v.ups) + ' min' : '+  −', 's w') + ln(`M60 ${by + 13}H88`, bat ? 'y' : 'x') + (bat ? flow(`M60 ${by + 13}H88`) : '') + `<circle cx="97" cy="${by + 13}" r="9" class="lp ${bat || es ? 'on' : ''}"/>` + tx(112, by + 11, bat ? 'Battery feeds the emergency lights,' : 'Battery stands by. The lights are fed', 's w', 'start') + tx(112, by + 23, bat ? 'alarms and radio' : 'from the emergency switchboard', 's w', 'start');
          const T0 = -4, T1 = d.end + 5, Q = q => 14 + (q - T0) / (T1 - T0) * (U - 28), y = 352; h += `<path d="M14 ${y}H${U - 14}" class="ax"/><path d="M14 ${y}H${r1(Q(cl(t, T0, T1)))}" class="ln ${me ? 'g' : es ? 'y' : 'r'}"/>` + d.t.map(e => `<circle cx="${r1(Q(e[0]))}" cy="${y}" r="3.6" class="ep"/>`).join('') + (T1 > 45 ? `<path d="M${r1(Q(45))} ${y - 13}v20" class="tk r"/>` + tx(cl(Q(45), 60, U - 60), y - 17, '45 s SOLAS limit', 's tr') : '') + `<circle cx="${r1(Q(cl(t, T0, T1)))}" cy="${y}" r="7" class="cu2"/>`;
          let last = -99; [[0, '0'], [v.edg, v.edg + ' s'], [v.mdg, v.mdg + ' s'], [d.end, d.end + ' s']].sort((p, q) => p[0] - q[0]).forEach(([q, s]) => { const x = Q(q); if (x - last > 26 && x < U - 8) { h += tx(x, y + 22, s, 's'); last = x; } });
          return [U, h]; } },
      // frequency dip
      rocof: { h: 300, clock: 1, from: () => 0, to: d => Math.max(d.v.tr * 2, 0.4), ms: 4200, dec: 2, slide: { i: 3, k: 'dp', l: 'Load step', u: 'kW', max: d => Math.ceil(d.v.s / 100) * 100, step: 10 }, tip: 'After the governor time the line is not calculated.',
        msg: (d, t) => { const f = Math.max(0, d.v.f - d.r * Math.min(t, d.v.tr)); return [t.toFixed(2) + ' s', t < d.v.tr ? `${f.toFixed(2)} Hz. The fuel is still the same: the speed energy of the engine gives the missing kW.` : `Lowest: ${f.toFixed(2)} Hz. The governor gives more fuel and stops the fall.`, d.p > 10 ? 'bad' : d.p > 5 ? 'warn' : 'ok']; },
        draw(d, t, W) {
          const v = d.v, wide = W > 500, x0 = wide ? 250 : 46, x1 = W - 12, y0 = wide ? 20 : 92, y1 = 268, f = Math.max(0, v.f - d.r * Math.min(t, v.tr)), T = Math.max(v.tr * 2, 0.4), lo = v.f * (1 - Math.max(0.12, Math.min(1, d.p / 100 * 1.15))), hi = v.f * 1.015, X = q => x0 + q / T * (x1 - x0), Y = q => y1 - (q - lo) / (hi - lo) * (y1 - y0), e = (v.f - f) / v.f * 100, c = e > 10 ? 'r' : e > 5 ? 'y' : 'g', f1 = q => q.toFixed(1);
          let h = [[0, '', 'ax'], [5, '−5 %', 'li'], [10, '−10 %', 'li r']].map(([p, s, k]) => `<path d="M${x0} ${r1(Y(v.f * (1 - p / 100)))}H${x1}" class="${k}"/>` + tx(x0 - 5, Y(v.f * (1 - p / 100)) + 4, f1(v.f * (1 - p / 100)), 's', 'end') + (s ? tx(x1, Y(v.f * (1 - p / 100)) - 4, s, 's ' + (p > 5 ? 'tr' : 'ty'), 'end') : '')).join('') + `<path d="M${x0} ${y0}V${y1}H${x1}" class="ax"/><path d="M${r1(X(v.tr))} ${y0}V${y1}" class="li"/>` + tx(X(v.tr) + 5, y0 + 10, 'governor acts', 's', 'start') + tx(x0, y1 + 14, '0', 's') + tx(X(v.tr), y1 + 14, v.tr + ' s', 's') + tx(x1, y1 + 14, T.toFixed(1) + ' s', 's', 'end') + (wide ? tx(x0 - 5, y0 - 6, 'Hz', 's w', 'end') : '');
          h += `<path d="M${x0} ${r1(Y(v.f))}L${r1(X(Math.min(t, v.tr)))} ${r1(Y(f))}" class="ln ${c} fat"/>` + (t > v.tr ? `<path d="M${r1(X(v.tr))} ${r1(Y(f))}H${r1(X(Math.min(t, T)))}" class="li w"/>` : '') + `<circle cx="${r1(X(Math.min(t, T)))}" cy="${r1(Y(f))}" r="5" class="cu2"/>`;
          if (wide) { const cx = 112, cy = 170, R = 84, a = q => Math.PI * (1.25 - 1.5 * cl((q - v.f * 0.85) / (v.f * 0.2), 0, 1)), P = (q, r) => `${r1(cx + r * Math.cos(a(q)))} ${r1(cy - r * Math.sin(a(q)))}`; h += `<circle cx="${cx}" cy="${cy}" r="${R + 14}" class="di"/>`; for (let i = 0; i <= 20; i++) { const q = v.f * (0.85 + i * 0.01); h += `<path d="M${P(q, R)}L${P(q, R - (i % 5 ? 6 : 12))}" class="mk"/>`; if (i % 5 === 0) { const [x, y] = P(q, R - 24).split(' '); h += tx(+x, +y + 4, f1(q), 'dk'); } } h += `<path d="M${cx} ${cy}L${P(f, R - 8)}" class="nd"/><circle cx="${cx}" cy="${cy}" r="6" class="nd"/>` + tx(cx, cy + 40, f.toFixed(2), 'dk big') + tx(cx, cy + 58, 'Hz', 'dk'); }
          else h += tx(12, 32, f.toFixed(2) + ' Hz', 'xl t' + c, 'start') + tx(12, 52, `${d.r.toFixed(2)} Hz lost in each second at the start`, 's', 'start') + tx(12, 70, `${n1(e)} % below normal`, 's t' + c, 'start');
          return [W, h]; } }
    };
    const FS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"/></svg>';
    const box = k => { const q = K[k], s = q.slide; return `<div class="vz" data-vz="${k}" role="group" aria-label="Live diagram"><div class="vz-h"><b>Live diagram</b><button type="button" class="vz-fs" data-a="fs">${FS}<span>Full screen</span></button></div><div class="vz-p"><svg preserveAspectRatio="xMidYMid meet" role="group" aria-label="Diagram"></svg></div>${q.msg ? '<div class="vz-m" aria-live="polite"></div>' : ''}<div class="vz-c">${q.tabs ? `<div class="vz-tb" role="group" aria-label="Situation">${q.tabs.map((t, i) => `<button type="button" data-i="${i}">${t}</button>`).join('')}</div>` : q.msg ? `<button type="button" data-a="prev" aria-label="Step back">◀</button><button type="button" class="pl" data-a="play">▶ Play</button><button type="button" data-a="next" aria-label="Step forward">▶</button>${q.clock ? '<input type="range" class="ck" aria-label="Time" step="any">' : '<span class="ct"></span>'}` : ''}</div><label class="vz-s"><span>${s.l} <b></b></span><input type="range" min="0" step="${s.step}"></label><p class="vz-k">${/trip|dp|bo/.test(k) ? '<span><i class="g"></i>live</span><span><i class="r"></i>tripped or lost</span><span><i class="o"></i>open breaker</span> ' : ''}${q.tip}</p></div>`; };
    const mix = (a, b, p) => typeof b === 'number' && typeof a === 'number' ? a + (b - a) * p : Array.isArray(b) && Array.isArray(a) && a.length === b.length ? b.map((x, i) => mix(a[i], x, p)) : b && typeof b === 'object' && a && typeof a === 'object' && !Array.isArray(b) ? Object.keys(b).reduce((o, k) => { o[k] = mix(a[k], b[k], p); return o; }, {}) : b;

    function start(el, card) {
      const k = el.dataset.vz, q = K[k], $ = s => el.querySelector(s), svg = $('.vz-p svg'); let d = null, i = 0, cur = null, from = null, t0 = 0, raf = 0, run = false, next = 0, last = 0, fs = false, pushed = false, ms = '';
      const W = () => ($('.vz-p').clientWidth >= 600 && !(fs && el.clientHeight > el.clientWidth) ? 760 : 380), N = () => q.n ? q.n(d) : 1, A = () => q.clock ? q.from(d) : 0, Z = () => q.clock ? q.to(d) : N() - 1;
      const field = (n, v) => { const e = card.querySelector('.grid').children[n].querySelector('input'); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); };
      function paint() {
        const f = document.activeElement && svg.contains(document.activeElement) ? document.activeElement.dataset.g : null, [w, h] = q.draw(d, q.clock ? i : cur, W(), i); svg.setAttribute('viewBox', `0 0 ${w} ${q.h}`); svg.innerHTML = h; if (f != null) { const e = svg.querySelector(`[data-g="${f}"]`); if (e) e.focus({ preventScroll: true }); }
        if (q.msg) { const [a, b, c] = q.msg(d, i), m = `<b>${a}</b> ${esc(b)}`, e = $('.vz-m'); if (m !== ms) { ms = m; e.innerHTML = m; e.className = 'vz-m ' + c; } }
        if (q.tabs) el.querySelectorAll('[data-i]').forEach(b => { const on = +b.dataset.i === i; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); const c = $('.ck'), n = $('.ct'); if (c) { c.min = A(); c.max = Z(); c.value = i; } if (n) n.textContent = `Step ${i + 1} of ${N()}`; const p = $('.pl'); if (p) p.textContent = run ? '❚❚ Pause' : i >= Z() ? '↺ Again' : '▶ Play';
      }
      function to(n, quick) { i = cl(n, A(), Z()); if (q.clock) { paint(); return; } const w = q.st(d, i); from = cur; if (quick || calm() || !cur) { cur = w; from = null; paint(); return; } t0 = performance.now(); el._to = w; kick(); }
      const kick = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };
      function tick(t) {
        raf = 0; if (!el.isConnected) { off(); return; } const dt = Math.min(100, t - last); last = t;
        if (from) { const p = Math.min(1, (t - t0) / 550), e = p * p * (3 - 2 * p); cur = mix(from, el._to, e); if (p >= 1) { cur = el._to; from = null; } paint(); }
        if (run) { if (q.clock) { i = Math.min(Z(), i + (Z() - A()) * dt / q.ms); if (i >= Z()) run = false; paint(); } else if (t > next) { if (i >= Z()) { run = false; paint(); } else { to(i + 1); next = t + q.ms; } } }
        if (run || from) raf = requestAnimationFrame(tick);
      }
      const play = on => { run = on; if (on) { if (i >= Z()) to(A(), true); next = performance.now() + (q.clock ? 0 : 900); kick(); } if (d) paint(); };
      // full screen
      const names = () => { $('.vz-fs span').textContent = fs ? 'Close' : 'Full screen'; $('.vz-fs').setAttribute('aria-label', fs ? 'Close full screen' : 'Full screen'); };
      const own = on => { try { const f = on ? el.requestFullscreen || el.webkitRequestFullscreen : (document.fullscreenElement || document.webkitFullscreenElement) && (document.exitFullscreen || document.webkitExitFullscreen), p = f && f.call(on ? el : document); if (p && p.catch) p.catch(() => { /* not allowed here: it still fills the page */ }); } catch (e) { /* ignore */ } };
      function full(on, via) { if (on === fs) return; fs = on; el.classList.toggle('fs', on); document.documentElement.classList.toggle('v3-on', on); if (on) { try { history.pushState({ vz: 1 }, '', location.href); pushed = true; } catch (e) { pushed = false; } } else if (pushed) { pushed = false; if (!via) { try { history.back(); } catch (e) { /* ignore */ } } } own(on); names(); if (d) paint(); if (!on) el.scrollIntoView({ block: 'nearest' }); }
      const pop = () => { if (fs) { pushed = false; full(false, true); } }, key = e => { if (e.key === 'Escape' && fs) full(false); }, nat = () => { if (fs && !document.fullscreenElement && !document.webkitFullscreenElement && matchMedia('(pointer: fine)').matches) full(false); };
      window.addEventListener('popstate', pop); document.addEventListener('keydown', key); document.addEventListener('fullscreenchange', nat); const ro = new ResizeObserver(() => { if (!el.isConnected) off(); else if (d) paint(); }); ro.observe(el);
      function off() { if (raf) cancelAnimationFrame(raf); raf = 0; run = false; ro.disconnect(); window.removeEventListener('popstate', pop); document.removeEventListener('keydown', key); document.removeEventListener('fullscreenchange', nat); if (fs) document.documentElement.classList.remove('v3-on'); }
      const tap = e => { const g = e.target.closest('[data-g]'); if (!g || k !== 'trip') return; el._go = true; field(2, d.v.dg[+g.dataset.g].n); if (el._go) { el._go = false; to(0, true); play(true); } };
      svg.addEventListener('click', tap); svg.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { if (e.target.closest('[data-g]')) { e.preventDefault(); tap(e); } } });
      el.addEventListener('click', e => { const b = e.target.closest('button'); if (!b || !d && b.dataset.a !== 'fs') return; const a = b.dataset.a; if (b.dataset.i) { run = false; to(+b.dataset.i); } else if (a === 'fs') full(!fs); else if (a === 'play') play(!run); else { run = false; if (q.clock) { const E = [A(), ...d.t ? d.t.map(x => x[0]) : [d.v.tr], Z()], z = 1e-6; to(a === 'next' ? E.find(x => x > i + z) ?? Z() : [...E].reverse().find(x => x < i - z) ?? A()); } else to(i + (a === 'next' ? 1 : -1)); } });
      if ($('.ck')) $('.ck').addEventListener('input', e => { run = false; to(+e.target.value); });
      const sl = $('.vz-s input'); sl.addEventListener('input', () => { run = false; field(q.slide.i, sl.value); });
      card.addEventListener('input', () => { const no = !!card.querySelector('.out .empty'); el.classList.toggle('old', no); if (no) run = false; }); // a wrong input has no result: the picture goes pale
      names();
      return x => { const old = d; d = x; sl.max = q.slide.max(d); sl.value = d.v[q.slide.k]; $('.vz-s b').textContent = `${n0(d.v[q.slide.k])} ${q.slide.u}`; if (el._go) return; if (!old) { to(A(), true); if (q.msg && !q.tabs && !calm()) play(true); } else to(i, q.clock); };
    }
    let kept = null;
    return { box, K, mix, kept: () => kept, show: (k, d) => (kept = d, out => { const card = out.closest('.card'), el = card && card.querySelector(`.vz[data-vz=${k}]`); if (!el) return; if (!el._up) el._up = start(el, card); el._up(d); }) };
  })();

  // the simple screen (assets/pmseasy.js) shows the same diagrams and takes its numbers from the calculators below
  const viz = { K: VZ.K, mix: VZ.mix, calc: (k, v) => { CALCS.find(c => c.id === k).run(v); return VZ.kept(); }, def: k => CALCS.find(c => c.id === k).inputs.reduce((o, q) => { o[q.k] = q.t === 'table' ? q.v.map(r => ({ ...r })) : q.v; return o; }, {}) };
  const SIM = { id: 'sim', icon: '🎮', title: 'Simulator', noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: ETO.PmsEasy.html(), ready: out => { const e = out.querySelector('.pe'); if (e && !e.sim) ETO.PmsEasy.start(e, viz); } }) };
  const CALCS = [
    {
      id: 'trip', fig: () => VZ.box('trip'), icon: '💥', title: '“What if DG trips?” simulator', report: true,
      desc: 'Set the generators, the load and the PMS preferential-trip (load-shedding) stages, choose which generator trips, and follow the PMS sequence step by step.',
      formula: 'Loading = load / Σ online rating → shed stages until ≤ 100 % → start standby → restore stages while ≤ restore level',
      inputs: [
        { k: 'dg', t: 'table', l: 'Generators', v: [{ n: 'DG1', kw: 1600, st: 'on' }, { n: 'DG2', kw: 1600, st: 'on' }, { n: 'DG3', kw: 1600, st: 'sb' }, { n: 'DG4', kw: 1600, st: 'off' }], cols: [{ k: 'n', l: 'Name', t: 'text', d: 'DG' }, { k: 'kw', l: 'Rated kW', t: 'num', d: 1600 }, { k: 'st', l: 'State', t: 'sel', opts: STATE, d: 'sb' }] },
        { k: 'load', l: 'Plant load before the event', u: 'kW', v: 1700, min: 0 },
        { k: 'trip', t: 'text', l: 'Generator that trips (name)', v: 'DG1' },
        { k: 'pt', t: 'table', l: 'Preferential-trip stages (shed in this order)', v: [{ n: 'Stage 1 – HVAC / galley / laundry', kw: 280, t: 2 }, { n: 'Stage 2 – workshop / deck cranes', kw: 350, t: 5 }, { n: 'Stage 3 – non-essential pumps', kw: 200, t: 10 }], cols: [{ k: 'n', l: 'Stage', t: 'text', d: 'Stage', w: 220 }, { k: 'kw', l: 'kW', t: 'num', d: 0 }, { k: 't', l: 'Delay s', t: 'num', d: 5, w: 60 }] },
        { k: 'ts', l: 'Standby start + synchronise + close time', u: 's', v: 40, min: 1 },
        { k: 'ol', l: 'Generator short-time overload capability', u: '%', v: 110, min: 100, max: 150, hint: 'Above this, the remaining DGs trip (blackout) before shedding completes' },
        { k: 'rs', l: 'Restore shed loads while loading ≤', u: '%', v: 85, min: 10, max: 100 }
      ],
      run: v => {
        const dg = v.dg.map(d => ({ ...d })), t = dg.find(d => d.n.trim().toLowerCase() === String(v.trip).trim().toLowerCase());
        if (!t || t.st !== 'on') throw new Error('Enter the name of a generator that is ON LINE');
        const cap = () => dg.filter(d => d.st === 'on').reduce((s, d) => s + d.kw, 0);
        const tl = [], off = new Set(); let load = v.load, time = 0, shed = [], black = false;
        const push = (ev, s) => tl.push({ time, ev, cap: cap(), load, pct: cap() ? load / cap() * 100 : Infinity, s, st: dg.map(d => d.st), off: [...off] });
        push('Normal operation', lvl(load / cap() * 100, 85, 100));
        t.st = 'trip'; push(`⚡ ${t.n} trips – its ${n0(t.kw)} kW transfers to the remaining generators`, lvl(load / Math.max(cap(), 1) * 100, 85, 100));
        if (cap() === 0) { black = true; time = 0; push('⛔ No generator left on line → BLACKOUT', 'bad'); }
        else if (load / cap() * 100 > v.ol) { black = true; push(`⛔ Loading ${n0(load / cap() * 100)} % exceeds overload capability ${v.ol} % → remaining DG(s) trip on overcurrent / under-frequency → BLACKOUT`, 'bad'); }
        else {
          for (const st of v.pt) { if (load / cap() <= 1) break; time = st.t; load = Math.max(0, load - st.kw); shed.push(st); off.add(v.pt.indexOf(st)); push(`🔻 Preferential trip: ${st.n} (−${n0(st.kw)} kW)`, lvl(load / cap() * 100, 95, 100)); }
          if (load / cap() > 1) { black = true; push('⛔ All shedding stages used, still overloaded → BLACKOUT risk', 'bad'); }
        }
        if (black) {
          // remaining sets tripped on overload / under-frequency – healthy, so the PMS blackout-recovery recloses them with the standby set(s)
          dg.forEach(d => { if (d.st === 'on') d.st = 'rec'; });
          load = 0; time = Math.max(time, 1); push('⛔ BLACKOUT – all main generator breakers open', 'bad');
          const rec = dg.filter(d => d.st === 'rec' || d.st === 'sb');
          if (!rec.length) push('No generator available for recovery – emergency generator only', 'bad');
          else {
            time = v.ts; rec.forEach(d => (d.st = 'on'));
            const all = v.pt.reduce((s, x) => s + x.kw, 0); load = Math.max(0, v.load - all); shed = v.pt.slice(); shed.forEach((_, i) => off.add(i));
            push(`▶ Blackout recovery: ${rec.map(d => d.n).join(' + ')} closed on dead bus; essential loads restarted (${n0(load)} kW)`, lvl(load / cap() * 100, 85, 100));
            for (const st of shed.slice().reverse()) { if ((load + st.kw) / cap() * 100 > v.rs) break; time += 5; load += st.kw; off.delete(v.pt.indexOf(st)); push(`🔺 Restore ${st.n} (+${n0(st.kw)} kW)`, lvl(load / cap() * 100, v.rs, 100)); }
          }
        } else {
          const sb = dg.filter(d => d.st === 'sb');
          if (sb.length) { time = Math.max(time, v.ts); sb[0].st = 'on'; push(`▶ Standby ${sb[0].n} started, synchronised and closed (${n0(sb[0].kw)} kW)`, lvl(load / cap() * 100, 85, 100)); }
          else push('⚠ No standby generator available – plant remains with reduced capacity', 'warn');
          for (const st of shed.slice().reverse()) { if ((load + st.kw) / cap() * 100 > v.rs) break; time += 5; load += st.kw; off.delete(v.pt.indexOf(st)); push(`🔺 Restore ${st.n} (+${n0(st.kw)} kW)`, lvl(load / cap() * 100, v.rs, 100)); }
        }
        const fin = tl[tl.length - 1], unrest = v.load - load;
        const h = ETO.reportHead('PMS event simulation', [['Event', `${t.n} trip at ${n0(v.load)} kW`], ['Result', black ? 'BLACKOUT' : 'Plant survives']]) + `<table class="rt"><thead><tr><th>t (s)</th><th>Event</th><th>Online kW</th><th>Load kW</th><th>Loading %</th></tr></thead><tbody>${tl.map(r => `<tr class="s-${r.s}"><td>${r.time}</td><td><span class="kb">${esc(r.ev)}</span></td><td>${n0(r.cap)}</td><td>${n0(r.load)}</td><td>${isFinite(r.pct) ? n1(r.pct) : '—'}</td></tr>`).join('')}</tbody></table>`;
        return { ready: VZ.show('trip', { v, tl }), head: '<span></span>', results: [R('Outcome', black ? 'BLACKOUT' : 'SURVIVES', '', 0, black ? 'bad' : 'ok', true), R('Load shed (max)', shed.reduce((s, x) => s + x.kw, 0), 'kW', 0, shed.length ? 'warn' : 'ok'), R('Not yet restored', unrest, 'kW', 0, unrest > 0 ? 'warn' : 'ok'), R('Final loading', fin.pct, '%', 1, fin.s)],
          verdict: { s: black ? 'bad' : shed.length ? 'warn' : 'ok', t: black ? 'This configuration does not survive a single generator trip – run more generators, reduce load or add / speed-up preferential trips (blackout prevention).' : shed.length ? 'Survives with load shedding – consider running one more DG during critical operations.' : 'Survives without load shedding (N−1 secure).' }, html: h, notes: ['Logic simulation only – real frequency / voltage transients depend on engine response. Use for planning and training, then verify with the PMS functional test.'] };
      }
    },
    {
      id: 'reserve', fig: () => VZ.box('reserve'), icon: '🛡️', title: 'Spinning reserve & N−1 check', desc: 'Is there enough reserve on line for the largest step load or the loss of the largest generator?',
      formula: 'Reserve = Σ online − load     N−1 loading = load / (Σ online − largest online DG)',
      inputs: [{ k: 'cap', l: 'Total online rating', u: 'kW', v: 4800, min: 1 }, { k: 'big', l: 'Largest online generator', u: 'kW', v: 1600, min: 0 }, { k: 'load', l: 'Present load', u: 'kW', v: 2900, min: 0 }, { k: 'step', l: 'Largest consumer to be started', u: 'kW', v: 600, min: 0 }, { k: 'lim', l: 'Max allowed loading', u: '%', v: 90, min: 10, max: 110 }],
      run: v => {
        const rsv = v.cap - v.load, n1 = v.cap - v.big > 0 ? v.load / (v.cap - v.big) * 100 : Infinity, step = (v.load + v.step) / v.cap * 100, s1 = lvl(n1, 100, 110), s2 = lvl(step, v.lim, 100);
        return { ready: VZ.show('reserve', { v }), results: [R('Spinning reserve', rsv, 'kW', 0, rsv >= v.step ? 'ok' : 'bad', true), R('Loading now', v.load / v.cap * 100, '%', 1), R('Loading after largest DG lost', n1, '%', 1, s1, true), R('Loading after starting consumer', step, '%', 1, s2)], verdict: { s: s1 === 'bad' || s2 === 'bad' ? 'bad' : s1 === 'warn' || s2 === 'warn' ? 'warn' : 'ok', t: s1 === 'ok' ? 'N−1 secure.' : 'Not N−1 secure – loss of the largest DG would overload the remaining sets.' } };
      }
    },
    {
      id: 'dp', fig: () => VZ.box('dp'), icon: '🧭', title: 'DP split-bus worst-case failure (WCF)', desc: 'With the bus-tie open, check that either bus alone can provide the thrust power needed to hold position (WCFDI = loss of one bus).',
      formula: 'Available for thrusters on surviving bus = min(generation − hotel, Σ thrusters on bus)  ≥  DP power required',
      inputs: [{ k: 'ga', l: 'Bus A: online generation', u: 'kW', v: 3200, min: 0 }, { k: 'ha', l: 'Bus A: hotel / auxiliary load', u: 'kW', v: 450, min: 0 }, { k: 'ta', l: 'Bus A: thruster rated power (sum)', u: 'kW', v: 3000, min: 0 }, { k: 'gb', l: 'Bus B: online generation', u: 'kW', v: 3200, min: 0 }, { k: 'hb', l: 'Bus B: hotel / auxiliary load', u: 'kW', v: 500, min: 0 }, { k: 'tb', l: 'Bus B: thruster rated power (sum)', u: 'kW', v: 3000, min: 0 }, { k: 'req', l: 'Thruster power needed to hold position (from DP capability / consequence analysis)', u: 'kW', v: 2200, min: 0 }],
      run: v => {
        const avA = Math.max(0, Math.min(v.ga - v.ha, v.ta)), avB = Math.max(0, Math.min(v.gb - v.hb, v.tb)), sA = avB >= v.req ? 'ok' : 'bad', sB = avA >= v.req ? 'ok' : 'bad';
        return { ready: VZ.show('dp', { v, a: avA, b: avB }), results: [R('Bus A lost → available on B', avB, 'kW', 0, sA, true), R('Bus B lost → available on A', avA, 'kW', 0, sB, true), R('Margin (worst case)', Math.min(avA, avB) - v.req, 'kW', 0, Math.min(avA, avB) >= v.req ? 'ok' : 'bad'), R('Intact available', avA + avB, 'kW', 0)], verdict: { s: sA === 'ok' && sB === 'ok' ? 'ok' : 'bad', t: sA === 'ok' && sB === 'ok' ? 'Position can be held after the worst-case failure (loss of either bus).' : 'Worst-case failure exceeds the capability of the surviving bus – change the operating mode (more DGs, reduce hotel load) or reduce the operation limits per the ASOG / CAMO.' }, notes: ['Planning aid only – the vessel\'s FMEA, ASOG and DP capability plots govern.'] };
      }
    },
    {
      id: 'bo', fig: () => VZ.box('bo'), icon: '🌑', title: 'Blackout & emergency recovery timeline', report: true, desc: 'Sequence after a total loss of main power: transitional source, emergency generator, then main-plant recovery.',
      formula: 'SOLAS II-1/43-44: emergency generator on load ≤ 45 s; transitional source ≥ 30 min',
      inputs: [{ k: 'edg', l: 'Emergency generator: blackout → ESB energised', u: 's', v: 25, min: 1 }, { k: 'mdg', l: 'Main DG: blackout start → breaker closed (dead bus)', u: 's', v: 35, min: 1 }, { k: 'steps', l: 'Sequential restart steps', v: 5, min: 0, step: 1 }, { k: 'dt', l: 'Interval between restart steps', u: 's', v: 5, min: 0 }, { k: 'ups', l: 'Transitional source (UPS / battery) autonomy', u: 'min', v: 30, min: 0 }, { k: 'bt', l: 'Bus-tie / EDG back-feed changeover time', u: 's', v: 5, min: 0 }],
      run: v => {
        const ok45 = v.edg <= 45, okups = v.ups >= 30, t = [];
        t.push([0, 'Blackout – main switchboard dead; transitional source (UPS / battery) supplies emergency lighting, alarms, radio, navigation', 'warn']);
        t.push([v.edg, 'Emergency generator started and emergency switchboard energised', ok45 ? 'ok' : 'bad']);
        t.push([v.mdg, 'Main DG on dead bus – main switchboard energised', 'ok']);
        let tm = v.mdg; for (let i = 1; i <= v.steps; i++) { tm += v.dt; t.push([tm, `Sequential restart step ${i} (steering, LO / cooling pumps, compressors, …)`, 'ok']); }
        t.push([tm + v.bt, 'Emergency switchboard transferred back to main supply / EDG stopped after cool-down', 'ok']);
        const h = ETO.reportHead('Blackout recovery timeline', []) + `<table class="rt"><thead><tr><th>t (s)</th><th>Event</th></tr></thead><tbody>${t.map(r => `<tr class="s-${r[2]}"><td>${r[0]}</td><td><span class="kb">${esc(r[1])}</span></td></tr>`).join('')}</tbody></table>`;
        return { ready: VZ.show('bo', { v, t, end: tm + v.bt }), head: '<span></span>', results: [R('Emergency power restored at', v.edg, 's', 0, ok45 ? 'ok' : 'bad', true), R('Main power restored at', v.mdg, 's', 0), R('Full plant restored at', tm, 's', 0), R('Transitional source', v.ups, 'min', 0, okups ? 'ok' : 'bad')], verdict: { s: ok45 && okups ? 'ok' : 'bad', t: !ok45 ? 'Emergency generator takes longer than 45 s – not SOLAS compliant; check start system / auto-start logic.' : !okups ? 'Transitional source below 30 min.' : 'Recovery sequence meets the SOLAS time limits.' }, html: h };
      }
    },
    {
      id: 'rocof', fig: () => VZ.box('rocof'), icon: '📉', title: 'Generator frequency dip (screening)', desc: 'Initial rate of change of frequency after a load step or the loss of a generator, from the inertia constant – a quick screen, not a dynamic study.',
      formula: 'ROCOF = f₀ × ΔP / (2 × H × S)     dip ≈ ROCOF × governor response time',
      inputs: [{ k: 'f', l: 'Frequency', u: 'Hz', v: 60, min: 1 }, { k: 's', l: 'Remaining online rating (kVA)', u: 'kVA', v: 4000, min: 1 }, { k: 'h', l: 'Inertia constant H (engine + alternator)', u: 's', v: 1.0, min: 0.1, step: 0.1, hint: 'Typical diesel gen-sets 0.5–2 s' }, { k: 'dp', l: 'Load step / lost generation', u: 'kW', v: 800, min: 0 }, { k: 'tr', l: 'Governor / engine response time', u: 's', v: 0.5, min: 0, step: 0.1 }],
      run: v => {
        const rocof = v.f * v.dp / (2 * v.h * v.s), dip = rocof * v.tr, pct = dip / v.f * 100, st = lvl(pct, 5, 10);
        return { ready: VZ.show('rocof', { v, r: rocof, p: pct }), results: [R('Initial ROCOF', rocof, 'Hz/s', 2, null, true), R('Estimated dip', dip, 'Hz', 2), R('Estimated dip', pct, '%', 1, st, true), R('Lowest frequency', v.f - dip, 'Hz', 2)], verdict: { s: st, t: st === 'bad' ? 'Exceeds ±10 % transient limit (IEC 60092-301) – under-frequency trips and blackout likely.' : st === 'warn' ? 'Large dip – check under-frequency load-shedding settings.' : 'Within transient limits (screening).' }, notes: ['Linear screening ignores load-frequency dependency and governor dynamics – real dips are usually smaller. A dynamic study / load-step test governs.'] };
      }
    }
  ];
  ETO.page({
    title: 'PMS / DP / Blackout Simulator', icon: '🔄', accent: '#be123c',
    subtitle: '“What happens if…” – step-by-step power-management logic, spinning reserve, DP worst-case failure and blackout recovery timelines.',
    refs: ['IEC 60092-301', 'SOLAS II-1/42-44', 'IMO MSC.1/Circ.1580 (DP)', 'Class PMS rules'],
    calcs: [SIM, ...CALCS]
  });
})();
