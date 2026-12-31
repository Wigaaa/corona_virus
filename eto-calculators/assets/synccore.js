/* ETO Handbook – generator synchronising simulator, calculation core (no screen, tested by tests/sync.js).
   Two equal generator sets on one 440 V, 60 Hz bus bar. Everything is in per unit on 1000 kVA unless a unit is named.
   From makers: X″d and X′d (Stamford S6L1D-F4), rotating mass (MAN 6L23/30H at 900 rpm, project guide), make-time of the breaker (Siemens 3WL, size I),
   motors (WEG W22, IE3, 4 poles, 60 Hz: 132 kW with 7.5 times and 400 kW with 8.0 times rated current when starting), limit curve of the generator (Stamford, page 7),
   settings of the automatic mode, preferential trip, under-frequency and shore parallel time (factory settings of the DEIF PPM 300).
   Examples by us: droop, governor and AVR response, speed of the setting motors, other protection settings, starting power factor and times, the shore supply. */
(function () {
  const C = {
    S: 1000, P: 800, V: 440, F: 60, IN: 1000e3 / (Math.sqrt(3) * 440), // 1312 A
    x2: 0.133 / 1.338, x1: 0.168 / 1.338, // X″d and X′d at 440 V, 60 Hz on 1338 kVA, brought to 1000 kVA: 0.099 and 0.126
    H: 0.5 * 422 * Math.pow(900 * Math.PI / 30, 2) / 1e6, // J = 422 kgm² at 900 rpm: 1.87 s
    make: 0.08, // s, electrical make-time through the closing solenoid
    droop: 0.04, Tg: 0.25, kq: 0.04, Ka: 4, damp: 12, mot: -0.12, max: 0.88, // 0.88 = 110 % of 800 kW
    spd: 0.2, vlt: 0.006, fmin: 57, fmax: 66, vmin: 0.9, vmax: 1.1, // setting motors: Hz per second, pu per second; speed range -5 % to +10 % as MAN
    rp: 0.064, rpT: 5, st: 3, stT: 0.1, ins: 5, ins2: 8, oc: 1.15, ocT: 20, uv: 0.5, uvT: 0.2, // reverse power 8 % of 800 kW
    chk: { a: 10, v: 0.05, f: 0.3 }, // sync check: 10° and 5 % as the factory setting of the DEIF CSQ-3
    ne: 0.12, nel: [[1.0, 5], [1.1, 1]], nf: 0.95, nfT: 5, uf: 0.93, ufT: 5, // non-essential load 120 kW: off at 100 % for 5 s, 110 % for 1 s or 95 % frequency for 5 s; generator trips at 93 % for 5 s
    pump: { p: 0.132 / 0.962, pf: 0.81, k: 7.5, t: 1.6 }, thr: { p: 0.4 / 0.962, pf: 0.84, k: 8 / 3, t: 4, p0: 0.25, ramp: 9 }, spf: 0.3, // the thruster starts in star: one third of the current; pitch at zero, then up
    sh: { V: 0.985, f: 59.9, x: 0.05, I: 800 / 1312.2, par: 60 }, // shore supply 440 V class, 800 A; both sources together at most 60 s
    pms: { lo: 0.1, hi: 0.2, wait: 10, slip: 0.1, open: 0.04, cool: 10 } // next set starts below 100 kW spare, a set stops when 200 kW stay spare without it; 10 s instead of 30 s; opens at 5 %
  };
  // limits of the generator in kvar and kW per kVA, read from the maker's operating chart (480 V, 60 Hz): right = rotor, top = stator, left = stability, bottom left = excitation
  C.cap = [[-0.31, 0], [-0.33, 0.045], [-0.35, 0.069], [-0.37, 0.079], [-0.4, 0.083], [-0.43, 0.077], [-0.45, 0.066], [-0.48, 0.066], [-0.48, 0.877], [-0.4, 0.917], [-0.3, 0.954], [-0.2, 0.98], [-0.1, 0.995], [0, 1], [0.1, 0.995], [0.2, 0.98], [0.3, 0.954], [0.4, 0.917], [0.5, 0.866], [0.6, 0.8], [0.632, 0.75], [0.661, 0.7], [0.687, 0.65], [0.711, 0.6], [0.732, 0.55], [0.751, 0.5], [0.77, 0.45], [0.786, 0.4], [0.8, 0.35], [0.811, 0.3], [0.821, 0.25], [0.828, 0.2], [0.834, 0.15], [0.838, 0.1], [0.841, 0.05], [0.843, 0]];
  // which limit is passed: '' = inside. Small negative kW count as reverse power, not as a limit of the curve
  const zone = (P, Q) => { if (P < -0.01) return 'reverse'; const h = Math.hypot(P, Q); if (P > C.P / C.S + 0.004) return 'engine'; if (Q < -0.48) return 'stability'; if (h > 1.004) return 'stator'; const R = C.cap.slice(19); if (Q > 0.6) for (let i = 0; i < R.length - 1; i++) { const [q1, p1] = R[i], [q2, p2] = R[i + 1]; if (P <= p1 && P >= p2) return Q > q1 + (q2 - q1) * (p1 - P) / (p1 - p2 || 1) + 0.002 ? 'rotor' : ''; } return Q < -0.31 && P < 0.06 ? 'excitation' : ''; };
  const cx = (r, i) => ({ r, i }), add = (a, b) => cx(a.r + b.r, a.i + b.i), sub = (a, b) => cx(a.r - b.r, a.i - b.i), mul = (a, b) => cx(a.r * b.r - a.i * b.i, a.r * b.i + a.i * b.r), con = a => cx(a.r, -a.i), div = (a, b) => { const d = b.r * b.r + b.i * b.i; return cx((a.r * b.r + a.i * b.i) / d, (a.i * b.r - a.r * b.i) / d); }, ab = a => Math.hypot(a.r, a.i), pol = (m, t) => cx(m * Math.cos(t), m * Math.sin(t));
  const lim = (v, a, b) => Math.min(b, Math.max(a, v)), wrap = d => { d = d % 360; return d > 180 ? d - 360 : d <= -180 ? d + 360 : d; };

  // surge at the first moment: both voltages stand against the sub-transient reactances of the two machines
  const surge = (e1, e2, deg, x = 2 * C.x2) => ab(sub(pol(e2, deg * Math.PI / 180), cx(e1, 0))) / x;

  // power factor from kW and kvar; null = less than 5 % of rated current, no useful reading. k: 1 = inductive (gives kvar), -1 = capacitive (takes kvar)
  const pf = (P, Q, I) => { const s = Math.hypot(P, Q); return s < 0.02 || (I !== undefined && I < 0.05) ? null : { v: P / s, k: Math.abs(Q) / s < 0.05 ? 0 : Q > 0 ? 1 : -1, deg: Math.atan2(Q, P) * 180 / Math.PI }; };

  function Core(o = {}) {
    const load = (o.load || 520) / C.S, q = 0.75 * load, H = o.fault || '';
    const gen = (n, run) => ({ n, run: run ? 'on' : 'off', f: run ? C.F : 0, th: 0, fs: run ? C.F * (1 + C.droop * load / 0.8) : C.F, pm: run ? load : 0, vs: 1, e: run ? 1 : 0, cb: run ? 1 : 0, mk: 0, trip: '', P: 0, Q: 0, I: 0, V: 0, ds: 0, dv: 0, t: 0, tr: 0, ts: 0, to: 0, tu: 0, tf: 0, idle: 0, x: C.x1, x2: C.x2, au: '', es: 0 });
    const sh = Object.assign(gen(4, 0), { run: o.shore ? 'on' : 'off', f: o.shore ? o.shore.f || C.sh.f : 0, e: o.shore ? o.shore.V || C.sh.V : 0, x: C.sh.x, x2: C.sh.x, wr: o.shore && o.shore.wrong ? 1 : 0, par: 0 });
    const M = { C, t: 0, g: [null, gen(1, 1), gen(2, 0), null, sh], sh, bus: { V: 1, f: C.F, a: 0, load, q, on: 1 }, sel: 0, check: !!o.check, ev: [], rec: null, dead: false, fault: H, load0: load,
      ne: { on: 1, t: [0, 0, 0], trip: 0 }, L: { pump: { st: 0, t: 0, p: 0, q: 0 }, thr: { st: 0, t: 0, p: 0, q: 0, a: 0 } }, back: 1, lo: null, auto: { on: 0, ts: 0, te: 0, tb: 0, req: 0, sh: '', now: 'idle', n: 0 } };
    const g1 = M.g[1], g2 = M.g[2], G = [g1, g2], AL = [g1, g2, sh], A = M.auto, NE = C.ne * load / 0.52;
    g2.th = 0; sh.th = o.shore ? (o.shore.a || 0) * Math.PI / 180 : 0;
    g1.vs = 1 + C.kq * q; if (o.vs) g2.vs = o.vs; if (o.fs) g2.fs = o.fs;
    const say = (k, d = {}) => { M.ev.push(Object.assign({ t: M.t, k }, d)); };

    // voltages and currents of the network, x = reactance behind the voltage of each machine
    const pw = { p: load, q }; // power the consumers want; motors take it also at a slightly lower voltage
    const st0 = { p: 0, q: 0 }; // motors that are starting: a fixed impedance, so their current falls with the voltage
    const net = () => { const on = AL.filter(g => g.cb); if (!on.length) { M.bus.on = 0; AL.forEach(g => { g.P = g.Q = g.I = 0; g.V = g.e; }); M.bus.V = 0; return; }
      let n = cx(0, 0), d = cx(M.bus.load + st0.p, -M.bus.q - st0.q), f = 0, w = 0; on.forEach(g => { const yx = cx(0, -1 / g.x); n = add(n, mul(pol(g.e, g.th), yx)); d = add(d, yx); f += g.f / g.x; w += 1 / g.x; }); const V = div(n, d); M.bus.on = 1; M.bus.V = ab(V); M.bus.a = Math.atan2(V.i, V.r);
      M.bus.f = f / w;
      AL.forEach(g => { if (!g.cb) { g.P = g.Q = g.I = 0; g.V = g.e; return; } const yx = cx(0, -1 / g.x), I = mul(sub(pol(g.e, g.th), V), yx), s = mul(V, con(I)); g.P = s.r; g.Q = s.i; g.I = ab(I); g.V = M.bus.V; }); };

    const open = (g, why) => { if (!g.cb && !g.mk) return; g.cb = 0; g.mk = 0; g.tr = g.ts = g.to = g.tu = 0; if (why) { g.trip = why; say('trip', { n: g.n, why }); } net(); if (!g1.cb && !g2.cb && !sh.cb && !M.dead) { M.dead = true; M.bus.load = M.bus.q = pw.p = pw.q = 0; [M.L.pump, M.L.thr].forEach(u => { u.st = u.p = u.q = 0; }); M.ne.on = 0; M.lo = null; A.req = 0; say('blackout'); } };
    M.angle = g => wrap((g.th - M.bus.a) * 180 / Math.PI); // + = the generator is ahead of the bus
    M.slip = g => g.f - M.bus.f;
    M.dv = g => M.bus.on ? g.e / M.bus.V - 1 : 0;
    M.window = g => Math.abs(M.angle(g)) <= C.chk.a && Math.abs(M.dv(g)) <= C.chk.v && Math.abs(M.slip(g)) <= C.chk.f;
    M.surge = surge; M.zone = g => zone(g.P, g.Q);
    M.kw = () => (g1.P + g2.P + sh.P); M.spare = () => G.filter(g => g.cb).length * C.P / C.S - pw.p; // what the running sets can still give, without the short starting power of a motor

    // ---- controls ----
    M.start = n => { const g = M.g[n]; if (g.run === 'off' && !g.es) { g.run = 'start'; g.t = 0; g.trip = ''; say('start', { n }); } };
    M.stop = n => { const g = M.g[n]; if (g.run === 'off' || g.run === 'stop') return false; if (g.cb) { const kw = g.P * C.S; say('stopload', { n, kw }); open(g); } else say('stop', { n, idle: g.idle }); g.run = 'stop'; return true; };
    M.speed = (n, d) => { M.g[n].ds = d; };
    M.volt = (n, d) => { M.g[n].dv = d; };
    M.select = n => { M.sel = n; };
    M.reset = n => { AL.forEach(g => { if (!n || g.n === n) g.trip = ''; }); M.ne.trip = 0; };
    M.mode = v => { if (A.on === v) return; A.on = v; A.ts = A.te = A.tb = A.req = 0; A.sh = ''; G.forEach(g => { g.au = ''; g.ds = g.dv = 0; }); say('mode', { v }); };
    M.swap = () => { if (!sh.cb) sh.wr = 0; }; // two phases changed at the shore box
    // consumers: pump and thruster by their starters, the non-essential group by its feeders
    M.use = (k, on) => { if (!M.bus.on) { say('noload', { u: k }); return; } if (k === 'ne') { M.ne.on = on; M.ne.trip = 0; say('ne', { on }); return; } const u = M.L[k]; if (on && u.st) return; if (!on && !u.st && !(k === 'thr' && A.req)) return;
      if (k === 'thr' && !on && A.req) { A.req = 0; say('use', { u: k, on: 0, req: 1 }); return; }
      if (k === 'thr' && on && A.on && !sh.cb && M.spare() < C.thr.p + C.pms.lo) { if (!A.req) { A.req = 1; say('request', { kw: M.spare() * C.S }); } return; } go(k, on); };
    const go = (k, on) => { const u = M.L[k]; if (on) { u.st = 1; u.t = 0; u.a = 0; } else if (k === 'thr' && u.st === 2) { u.st = 3; u.t = 0; } else { u.st = 0; u.p = u.q = 0; } M.lo = { u: k, on, t: M.t, f: M.bus.f, v: M.bus.V, f0: M.bus.f, v0: M.bus.V, n: G.filter(g => g.cb).length, hi: M.bus.f, vh: M.bus.V }; say('use', { u: k, on }); };
    M.close = n => { const g = M.g[n]; if (g.cb || g.mk) return 'closed'; if (n === 4 && A.on && M.bus.on && !A.sh) { if (g.run !== 'on') { say('refuse', { n, why: 'volt' }); return 'volt'; } if (g.wr) { say('refuse', { n, why: 'order' }); return 'order'; } A.sh = 'in'; say('pms', { a: 'shin' }); return 'pms'; } if (n === 4 && g.wr) { say('refuse', { n, why: 'order' }); return 'order'; } if (g.trip) { say('refuse', { n, why: 'trip' }); return 'trip'; } if (g.run !== 'on' || g.e < 0.85) { say('refuse', { n, why: 'volt' }); return 'volt'; }
      if (M.bus.on && M.check && !M.window(g)) { say('refuse', { n, why: 'check' }); return 'check'; } g.mk = C.make; return 'ok'; };
    M.open = n => { const g = M.g[n]; if (!g.cb) return; if (n === 4 && A.on && !g1.trip && !g1.es) { if (A.sh !== 'out') { A.sh = 'out'; say('pms', { a: 'shout' }); } return; } const kw = g.P * C.S; say('open', { n, kw }); open(g); };

    const touch = g => { // the contacts meet
      g.mk = 0; const live = M.bus.on; if (live) { const a = M.angle(g), r = M.rec = { t: M.t, n: g.n, a, df: M.slip(g), dv: M.dv(g), i: surge(M.bus.V, g.e, a, g.x2 + 1 / AL.filter(z => z.cb).reduce((s, z) => s + 1 / z.x2, 0)), sel: M.sel === g.n }; g.cb = 1; net(); say('close', r); if (r.i >= C.ins) open(g, 'short'); if (r.i >= C.ins2) G.forEach(z => { if (z !== g) open(z, 'short'); }); }
      else { g.cb = 1; g.th = 0; M.dead = false; M.back = 0.4; M.tb = 0; M.bus.load = pw.p = M.load0 * 0.4; M.bus.q = pw.q = q * 0.4; net(); say('deadclose', { n: g.n }); } };

    const hunt = () => H === 'hunt' ? 0.22 * Math.sin(M.t * 1.15) + 0.07 * Math.sin(M.t * 2.7) : 0; // governor that does not hold the speed
    // what the consumers want now
    const want = dt => { const { pump: a, thr: b } = M.L, T = C.thr, tq = pf => Math.sqrt(1 - pf * pf) / pf; st0.p = st0.q = 0; const lock = (d, s) => { const S = d.p / d.pf * d.k; st0.p += S * C.spf; st0.q += S * Math.sqrt(1 - C.spf * C.spf); s.p = s.q = 0; };
      if (a.st === 1) { a.t += dt; if (a.t > C.pump.t) a.st = 2; else lock(C.pump, a); } if (a.st === 2) { a.p = C.pump.p; a.q = a.p * tq(C.pump.pf); }
      if (b.st === 1) { b.t += dt; if (b.t > T.t) { b.st = 2; b.a = T.p0; } else lock(T, b); } if (b.st === 2) b.a = Math.min(1, b.a + dt * (1 - T.p0) / T.ramp); if (b.st === 3) { b.a = Math.max(T.p0, b.a - dt * (1 - T.p0) / 4); if (b.a <= T.p0) b.st = 0; } if (b.st >= 2) { b.p = T.p * b.a; b.q = T.p * tq(T.pf) * (0.7 + 0.3 * b.a); } else b.p = b.q = 0;
      if (M.back < 1) { M.tb += dt; M.back = M.tb > 10 ? 1 : M.tb > 5 ? 0.7 : 0.4; }
      const base = M.back < 1 ? Math.min(M.load0 - NE, M.load0 * M.back) : M.load0 - NE, p = base + (M.ne.on ? NE : 0); pw.p = p + a.p + b.p; pw.q = p * 0.75 + a.q + b.q; };
    // preferential trip: the non-essential group goes off before the generator does
    const pref = dt => { const on = G.filter(g => g.cb), N = M.ne; if (!N.on || !on.length || sh.cb) { N.t = [0, 0, 0]; return; } const top = Math.max(...on.map(g => g.P)) * C.S / C.P; C.nel.forEach(([k, t], i) => { N.t[i] = top > k ? N.t[i] + dt : 0; }); N.t[2] = M.bus.f < C.F * C.nf ? N.t[2] + dt : 0; if (N.t[0] > C.nel[0][1] || N.t[1] > C.nel[1][1] || N.t[2] > C.nfT) { N.on = 0; N.trip = 1; N.t = [0, 0, 0]; say('pref', { kw: NE * C.S }); } };
    // ---- the power management system in AUT ----
    const reg = (g, dp, dq, fb, vb) => { const dead = (x, d) => Math.abs(x) < d ? 0 : x, z = dead(dp * 5, 0.02) + dead(fb * 2, 0.03), y = dead(dq * 6, 0.03) + dead(vb * 40, 0.06); g.ds = lim(z, -1, 1); g.dv = lim(y, -1, 1); };
    const sync = (g, b) => { // bring g to the bus bar; b = 1: bring the bus bar to the shore
      const df = b ? sh.f - M.bus.f : g.f - M.bus.f, a = b ? M.angle(sh) : M.angle(g), dv = b ? M.dv(sh) : M.dv(g), z = b ? sh : g; if (!b) { g.ds = lim((C.pms.slip - df) * 4, -1, 1); g.dv = lim(-dv * 60, -1, 1); } else G.filter(x => x.cb).forEach(x => { x.ds = lim((df - C.pms.slip) * 4, -1, 1); x.dv = lim(dv * 60, -1, 1); });
      if (Math.abs(dv) < 0.012 && df > 0.04 && df < 0.2 && Math.abs(wrap(a + df * 360 * C.make)) < 1.5 && !z.mk && !z.cb) { z.mk = C.make; } };
    const pms = dt => { const on = G.filter(g => g.cb), can = G.filter(g => !g.cb && !g.trip && !g.es && !g.au), P = M.kw(); A.n = 0; let now = 'idle';
      const join = (g, why) => { g.au = 'in'; if (g.run === 'off') M.start(g.n); say('pms', { a: 'start', n: g.n, why }); };
      if (!M.bus.on) { A.tb += dt; if (A.tb > 1) { G.forEach(g => { if (!g.trip && !g.es && !g.cb) { if (g.run === 'off') M.start(g.n); g.au = 'in'; } }); const r = G.find(g => g.run === 'on' && g.e > 0.9 && !g.trip && !g.mk); if (r && !G.some(g => g.mk)) { r.mk = C.make; r.au = ''; } } A.now = 'black'; return; } A.tb = 0;
      if (sh.cb && A.sh === 'in') A.sh = ''; if (!sh.cb && A.sh === 'out') A.sh = '';
      // start and stop by load
      if (!sh.cb && !A.sh) { const spare = M.spare(), more = can[0]; const low = spare < C.pms.lo || A.req; A.ts = low && more && !G.some(g => g.au === 'in') && on.length < 2 ? A.ts + dt : 0; if (A.ts > 0 && (A.ts > C.pms.wait || spare < 0 || A.req)) { join(more, A.req ? 'request' : 'load'); A.ts = 0; }
        const calm = on.length > 1 && !A.req && !M.L.thr.st && !G.some(g => g.au) && spare - C.P / C.S >= C.pms.hi; A.te = calm ? A.te + dt : 0; if (A.te > C.pms.wait) { on[1].au = 'out'; A.te = 0; say('pms', { a: 'unload', n: on[1].n }); }
        if (A.req && spare >= C.thr.p + C.pms.lo && on.length > 1 && Math.abs(on[0].P - on[1].P) < 0.05) { A.req = 0; go('thr', 1); } }
      if (sh.cb && A.sh !== 'out') on.forEach(g => { if (g.au !== 'out') { g.au = 'out'; say('pms', { a: 'unload', n: g.n }); } });
      if (A.sh === 'out' && !on.length && can.length && !G.some(g => g.au === 'in')) join(can[0], 'shore');
      const stay = on.filter(g => g.au !== 'out');
      G.forEach(g => { if (g.trip || g.es) { g.au = ''; g.ds = g.dv = 0; return; }
        if (g.au === 'in') { if (g.cb) { g.au = ''; return; } now = g.run === 'on' ? 'sync' : 'start'; A.n = g.n; if (g.run === 'on' && g.e > 0.9) sync(g); return; }
        if (g.au === 'out') { A.n = g.n; if (g.cb) { now = 'unload'; reg(g, 0.015 - g.P, -g.Q, 0, 0); if (g.P < C.pms.open && Math.abs(g.Q) < 0.06) { M.open(g.n); g.au = 'cool'; g.ds = g.dv = 0; } } else g.au = 'cool'; return; }
        if (g.au === 'cool') { now = 'cool'; A.n = g.n; if (g.idle > C.pms.cool) { M.stop(g.n); g.au = ''; } return; }
        if (!g.cb) { g.ds = g.dv = 0; if (g.run === 'on' && !A.sh && !sh.cb && !G.some(z => z.au) && on.length) g.au = 'cool'; return; } });
      if (A.sh === 'in' && !sh.cb) { now = 'shsync'; if (on.length) sync(null, 1); }
      else if (sh.cb && A.sh === 'out') { now = 'shout'; const p = P / Math.max(1, stay.length), qs = (g1.Q + g2.Q + sh.Q) / Math.max(1, stay.length); stay.forEach(g => reg(g, p - g.P, qs - g.Q, 0, 0)); if (stay.length && sh.P < C.pms.open && Math.abs(sh.Q) < 0.06) { say('open', { n: 4, kw: sh.P * C.S }); open(sh); } }
      else if (!sh.cb && stay.length) { const p = P / stay.length, qs = (g1.Q + g2.Q) / stay.length; stay.forEach(g => reg(g, p - g.P, qs - g.Q, C.F - M.bus.f, 1 - M.bus.V)); if (now === 'idle' && stay.length > 1 && Math.abs(stay[0].P - stay[1].P) > 0.03) now = 'share'; }
      A.now = now; };
    let pt = 0;
    function step(dt) {
      M.t += dt; if (M.bus.on) want(dt); pt += dt; if (pt >= 0.02) { if (A.on) pms(pt); pref(pt); pt = 0; }
      if (sh.run === 'on') { sh.th += 2 * Math.PI * (sh.f - C.F) * dt; if (sh.mk) { sh.mk -= dt; if (sh.mk <= 0) touch(sh); } }
      G.forEach(g => {
        if (g.ds) g.fs = lim(g.fs + g.ds * C.spd * dt, C.fmin, C.fmax); if (g.dv) g.vs = lim(g.vs + g.dv * C.vlt * dt, C.vmin, C.vmax);
        if (g.mk) { g.mk -= dt; if (g.mk <= 0) touch(g); }
        g.t += dt;
        if (g.run === 'start') { const to = g.t < 1.5 ? 12 * g.t / 1.5 : g.fs; g.f += (to - g.f) * Math.min(1, dt / 0.9); g.pm = 0; if (g.t > 3 && Math.abs(g.f - g.fs) < 0.08) { g.run = 'on'; say('ready', { n: g.n }); } }
        else if (g.run === 'stop') { g.f = Math.max(0, g.f - (4 + g.f * 0.12) * dt); g.pm = 0; if (!g.f) g.run = 'off'; }
        else if (g.run === 'on') { const u = lim((g.fs + (g.n === 2 ? hunt() : 0) - g.f) / (C.F * C.droop) * 0.8, C.mot, C.max); g.pm += (u - g.pm) * dt / C.Tg;
          const rel = g.cb ? g.f - M.bus.f : 0; g.f += (g.pm - g.P - C.damp * rel / C.F) * C.F / (2 * C.H) * dt; if (!g.cb && !g.mk) g.f += (g.fs + (g.n === 2 ? hunt() : 0) - g.f) * dt * 0.6; }
        // voltage: needs speed; the AVR brings the terminal voltage to its setting, a little lower with more reactive power
        const want = g.run !== 'off' && g.f > 48 ? g.vs - C.kq * g.Q : 0; g.e = lim(g.e + (want ? C.Ka * (want - g.V) : -g.e * 3) * dt, 0, 1.6);
        g.th += 2 * Math.PI * (g.f - C.F) * dt; if (Math.abs(g.th) > 1e4) { const k = Math.round(g1.th / (2 * Math.PI)) * 2 * Math.PI; g1.th -= k; g2.th -= k; sh.th -= k; }
        g.idle = g.run === 'on' && !g.cb ? g.idle + dt : 0;
      });
      if (!M.bus.on) M.bus.f = 0; else { const v = Math.max(M.bus.V, 0.75), k = Math.min(1, dt * 4), lf = M.bus.f < 57 ? Math.pow(M.bus.f / 57, 2) : 1; /* far too slow: pumps and fans take less */ M.bus.load += (pw.p * lf / (v * v) - M.bus.load) * k; M.bus.q += (pw.q / (v * v) - M.bus.q) * k; } net();
      if (!M.bus.on) { M.bus.a = 0; }
      if (M.lo) { const l = M.lo, n = M.t - l.t; l.f = Math.min(l.f, M.bus.f); l.v = Math.min(l.v, M.bus.V); l.hi = Math.max(l.hi, M.bus.f); l.vh = Math.max(l.vh, M.bus.V); if (n > (l.u === 'pump' ? 6 : 16)) { M.lo = null; say('dip', Object.assign({}, l, { f1: M.bus.f, v1: M.bus.V })); } }
      if (sh.cb) { sh.tr = sh.P < -C.rp ? sh.tr + dt : 0; sh.ts = sh.I > C.st ? sh.ts + dt : 0; sh.to = sh.I > C.sh.I * C.oc ? sh.to + dt : Math.max(0, sh.to - dt * 3); const w = sh.tr > C.rpT ? 'reverse' : sh.ts > C.stT ? 'short' : sh.to > C.ocT ? 'over' : ''; if (w) open(sh, w); }
      if (sh.cb && G.some(g => g.cb)) { sh.par += dt; if (sh.par > C.sh.par) G.forEach(g => { if (g.cb) open(g, 'par'); }); } else sh.par = 0;
      G.forEach(g => { if (!g.cb) { g.tf = 0; return; } g.tf = M.bus.f < C.F * C.uf ? g.tf + dt : 0;
        g.tr = g.P < -C.rp ? g.tr + dt : 0; g.ts = g.I > C.st ? g.ts + dt : Math.max(0, g.ts - dt); g.to = g.I > C.oc ? g.to + dt : Math.max(0, g.to - dt * 3); g.tu = M.bus.V < C.uv ? g.tu + dt : 0; });
      const why = g => g.tr > C.rpT ? 'reverse' : g.ts > C.stT ? 'short' : g.to > C.ocT ? 'over' : g.tu > C.uvT ? 'under' : g.tf > C.ufT ? 'freq' : ''; const w1 = g1.cb && why(g1), w2 = g2.cb && why(g2); if (w2) open(g2, w2); if (w1 && (w1 !== 'short' || !w2)) open(g1, w1); // the breaker of the incoming generator is a little quicker
    }
    M.run = s => { const n = Math.max(1, Math.round(s / 0.0005)), h = s / n; for (let i = 0; i < n; i++) step(h); };
    net(); g1.e = 1 + 0; for (let i = 0; i < 12000; i++) step(0.0005); M.t = 0; M.ev.length = 0; sh.th = o.shore ? (o.shore.a || 0) * Math.PI / 180 : 0; g2.th = (o.a0 === undefined ? 140 : o.a0) * Math.PI / 180;
    return M;
  }
  Core.C = C; Core.surge = surge; Core.wrap = wrap; Core.pf = pf; Core.zone = zone;
  ETO.SyncCore = Core;
})();
