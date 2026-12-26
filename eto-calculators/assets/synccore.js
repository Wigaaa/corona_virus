/* ETO Handbook – generator synchronising simulator, calculation core (no screen, tested by tests/sync.js).
   Two equal generator sets on one 440 V, 60 Hz bus bar. Everything is in per unit on 1000 kVA unless a unit is named.
   From makers: X″d and X′d (Stamford S6L1D-F4), rotating mass (MAN 6L23/30H at 900 rpm, project guide), make-time of the breaker (Siemens 3WL, size I).
   Examples by us: droop, governor and AVR response, speed of the setting motors, protection settings. */
(function () {
  const C = {
    S: 1000, P: 800, V: 440, F: 60, IN: 1000e3 / (Math.sqrt(3) * 440), // 1312 A
    x2: 0.133 / 1.338, x1: 0.168 / 1.338, // X″d and X′d at 440 V, 60 Hz on 1338 kVA, brought to 1000 kVA: 0.099 and 0.126
    H: 0.5 * 422 * Math.pow(900 * Math.PI / 30, 2) / 1e6, // J = 422 kgm² at 900 rpm: 1.87 s
    make: 0.08, // s, electrical make-time through the closing solenoid
    droop: 0.04, Tg: 0.25, kq: 0.04, Ka: 4, damp: 12, mot: -0.12, max: 0.88, // 0.88 = 110 % of 800 kW
    spd: 0.2, vlt: 0.006, fmin: 57, fmax: 66, vmin: 0.9, vmax: 1.1, // setting motors: Hz per second, pu per second; speed range -5 % to +10 % as MAN
    rp: 0.064, rpT: 5, st: 3, stT: 0.1, ins: 5, ins2: 8, oc: 1.15, ocT: 20, uv: 0.5, uvT: 0.2, // reverse power 8 % of 800 kW
    chk: { a: 10, v: 0.05, f: 0.3 } // sync check: 10° and 5 % as the factory setting of the DEIF CSQ-3
  };
  const cx = (r, i) => ({ r, i }), add = (a, b) => cx(a.r + b.r, a.i + b.i), sub = (a, b) => cx(a.r - b.r, a.i - b.i), mul = (a, b) => cx(a.r * b.r - a.i * b.i, a.r * b.i + a.i * b.r), con = a => cx(a.r, -a.i), div = (a, b) => { const d = b.r * b.r + b.i * b.i; return cx((a.r * b.r + a.i * b.i) / d, (a.i * b.r - a.r * b.i) / d); }, ab = a => Math.hypot(a.r, a.i), pol = (m, t) => cx(m * Math.cos(t), m * Math.sin(t));
  const lim = (v, a, b) => Math.min(b, Math.max(a, v)), wrap = d => { d = d % 360; return d > 180 ? d - 360 : d <= -180 ? d + 360 : d; };

  // surge at the first moment: both voltages stand against the sub-transient reactances of the two machines
  const surge = (e1, e2, deg) => ab(sub(pol(e2, deg * Math.PI / 180), cx(e1, 0))) / (2 * C.x2);

  // power factor from kW and kvar; null = less than 5 % of rated current, no useful reading. k: 1 = inductive (gives kvar), -1 = capacitive (takes kvar)
  const pf = (P, Q, I) => { const s = Math.hypot(P, Q); return s < 0.02 || (I !== undefined && I < 0.05) ? null : { v: P / s, k: Math.abs(Q) / s < 0.05 ? 0 : Q > 0 ? 1 : -1, deg: Math.atan2(Q, P) * 180 / Math.PI }; };

  function Core(o = {}) {
    const load = (o.load || 520) / C.S, q = 0.75 * load, H = o.fault || '';
    const gen = (n, run) => ({ n, run: run ? 'on' : 'off', f: run ? C.F : 0, th: 0, fs: run ? C.F * (1 + C.droop * load / 0.8) : C.F, pm: run ? load : 0, vs: 1, e: run ? 1 : 0, cb: run ? 1 : 0, mk: 0, trip: '', P: 0, Q: 0, I: 0, V: 0, ds: 0, dv: 0, t: 0, tr: 0, ts: 0, to: 0, tu: 0, hot: 0, idle: 0 });
    const M = { C, t: 0, g: [null, gen(1, 1), gen(2, 0)], bus: { V: 1, f: C.F, a: 0, load, q, on: 1 }, sel: 0, check: !!o.check, ev: [], rec: null, dead: false, fault: H, load0: load };
    const g1 = M.g[1], g2 = M.g[2];
    g1.vs = 1 + C.kq * q; if (o.vs) g2.vs = o.vs; if (o.fs) g2.fs = o.fs;
    const say = (k, d = {}) => { M.ev.push(Object.assign({ t: M.t, k }, d)); };

    // voltages and currents of the network, x = reactance behind the voltage of each machine
    const pw = { p: load, q }; // power the consumers want; motors take it also at a slightly lower voltage
    const net = () => { const on = [g1, g2].filter(g => g.cb); if (!on.length) { M.bus.on = 0; [g1, g2].forEach(g => { g.P = g.Q = g.I = 0; g.V = g.e; }); M.bus.V = 0; return; }
      let n = cx(0, 0), d = cx(M.bus.load, -M.bus.q); const yx = cx(0, -1 / C.x1); on.forEach(g => { n = add(n, mul(pol(g.e, g.th), yx)); d = add(d, yx); }); const V = div(n, d); M.bus.on = 1; M.bus.V = ab(V); M.bus.a = Math.atan2(V.i, V.r);
      let f = 0; on.forEach(g => { f += g.f / on.length; }); M.bus.f = f;
      [g1, g2].forEach(g => { if (!g.cb) { g.P = g.Q = g.I = 0; g.V = g.e; return; } const I = mul(sub(pol(g.e, g.th), V), yx), s = mul(V, con(I)); g.P = s.r; g.Q = s.i; g.I = ab(I); g.V = M.bus.V; }); };

    const open = (g, why) => { if (!g.cb && !g.mk) return; g.cb = 0; g.mk = 0; g.tr = g.ts = g.to = g.tu = 0; if (why) { g.trip = why; say('trip', { n: g.n, why }); } net(); if (!g1.cb && !g2.cb && !M.dead) { M.dead = true; M.bus.load = M.bus.q = pw.p = pw.q = 0; say('blackout'); } };
    M.angle = g => wrap((g.th - M.bus.a) * 180 / Math.PI); // + = the generator is ahead of the bus
    M.slip = g => g.f - M.bus.f;
    M.dv = g => M.bus.on ? g.e / M.bus.V - 1 : 0;
    M.window = g => Math.abs(M.angle(g)) <= C.chk.a && Math.abs(M.dv(g)) <= C.chk.v && Math.abs(M.slip(g)) <= C.chk.f;
    M.surge = surge;

    // ---- controls ----
    M.start = n => { const g = M.g[n]; if (g.run === 'off') { g.run = 'start'; g.t = 0; g.trip = ''; say('start', { n }); } };
    M.stop = n => { const g = M.g[n]; if (g.run === 'off' || g.run === 'stop') return false; if (g.cb) { const kw = g.P * C.S; say('stopload', { n, kw }); open(g); } else say('stop', { n, idle: g.idle }); g.run = 'stop'; return true; };
    M.speed = (n, d) => { M.g[n].ds = d; };
    M.volt = (n, d) => { M.g[n].dv = d; };
    M.select = n => { M.sel = n; };
    M.reset = n => { if (n !== 2) g1.trip = ''; if (n !== 1) g2.trip = ''; };
    M.close = n => { const g = M.g[n]; if (g.cb || g.mk) return 'closed'; if (g.trip) { say('refuse', { n, why: 'trip' }); return 'trip'; } if (g.run !== 'on' || g.e < 0.85) { say('refuse', { n, why: 'volt' }); return 'volt'; }
      if (M.bus.on && M.check && !M.window(g)) { say('refuse', { n, why: 'check' }); return 'check'; } g.mk = C.make; return 'ok'; };
    M.open = n => { const g = M.g[n]; if (!g.cb) return; const kw = g.P * C.S; say('open', { n, kw }); open(g); };

    const touch = g => { // the contacts meet
      g.mk = 0; const live = M.bus.on; if (live) { const a = M.angle(g), r = M.rec = { t: M.t, n: g.n, a, df: M.slip(g), dv: M.dv(g), i: surge(M.bus.V, g.e, a), sel: M.sel === g.n }; g.cb = 1; net(); say('close', r); if (r.i >= C.ins) open(g, 'short'); if (r.i >= C.ins2) open(g === g1 ? g2 : g1, 'short'); }
      else { g.cb = 1; g.th = 0; M.dead = false; M.bus.load = pw.p = M.load0 * 0.4; M.bus.q = pw.q = q * 0.4; net(); say('deadclose', { n: g.n }); } };

    const hunt = () => H === 'hunt' ? 0.22 * Math.sin(M.t * 1.15) + 0.07 * Math.sin(M.t * 2.7) : 0; // governor that does not hold the speed
    function step(dt) {
      M.t += dt;
      [g1, g2].forEach(g => {
        if (g.ds) g.fs = lim(g.fs + g.ds * C.spd * dt, C.fmin, C.fmax); if (g.dv) g.vs = lim(g.vs + g.dv * C.vlt * dt, C.vmin, C.vmax);
        if (g.mk) { g.mk -= dt; if (g.mk <= 0) touch(g); }
        g.t += dt;
        if (g.run === 'start') { const to = g.t < 1.5 ? 12 * g.t / 1.5 : g.fs; g.f += (to - g.f) * Math.min(1, dt / 0.9); g.pm = 0; if (g.t > 3 && Math.abs(g.f - g.fs) < 0.08) { g.run = 'on'; say('ready', { n: g.n }); } }
        else if (g.run === 'stop') { g.f = Math.max(0, g.f - (4 + g.f * 0.12) * dt); g.pm = 0; if (!g.f) g.run = 'off'; }
        else if (g.run === 'on') { const u = lim((g.fs + (g.n === 2 ? hunt() : 0) - g.f) / (C.F * C.droop) * 0.8, C.mot, C.max); g.pm += (u - g.pm) * dt / C.Tg;
          const rel = g.cb ? g.f - M.bus.f : 0; g.f += (g.pm - g.P - C.damp * rel / C.F) * C.F / (2 * C.H) * dt; if (!g.cb && !g.mk) g.f += (g.fs + (g.n === 2 ? hunt() : 0) - g.f) * dt * 0.6; }
        // voltage: needs speed; the AVR brings the terminal voltage to its setting, a little lower with more reactive power
        const want = g.run !== 'off' && g.f > 48 ? g.vs - C.kq * g.Q : 0; g.e = lim(g.e + (want ? C.Ka * (want - g.V) : -g.e * 3) * dt, 0, 1.6);
        g.th += 2 * Math.PI * (g.f - C.F) * dt; if (Math.abs(g.th) > 1e4) { const k = Math.round(g1.th / (2 * Math.PI)) * 2 * Math.PI; g1.th -= k; g2.th -= k; }
        g.idle = g.run === 'on' && !g.cb ? g.idle + dt : 0;
      });
      if (!M.bus.on) M.bus.f = 0; else { const v = Math.max(M.bus.V, 0.75), k = Math.min(1, dt * 4); M.bus.load += (pw.p / (v * v) - M.bus.load) * k; M.bus.q += (pw.q / (v * v) - M.bus.q) * k; } net();
      if (!M.bus.on) { M.bus.a = 0; }
      [g1, g2].forEach(g => { if (!g.cb) return;
        g.tr = g.P < -C.rp ? g.tr + dt : 0; g.ts = g.I > C.st ? g.ts + dt : Math.max(0, g.ts - dt); g.to = g.I > C.oc ? g.to + dt : Math.max(0, g.to - dt * 3); g.tu = M.bus.V < C.uv ? g.tu + dt : 0; });
      const why = g => g.tr > C.rpT ? 'reverse' : g.ts > C.stT ? 'short' : g.to > C.ocT ? 'over' : g.tu > C.uvT ? 'under' : ''; const w1 = g1.cb && why(g1), w2 = g2.cb && why(g2); if (w2) open(g2, w2); if (w1 && (w1 !== 'short' || !w2)) open(g1, w1); // the breaker of the incoming generator is a little quicker
    }
    M.run = s => { const n = Math.max(1, Math.round(s / 0.0005)), h = s / n; for (let i = 0; i < n; i++) step(h); };
    net(); g1.e = 1 + 0; for (let i = 0; i < 12000; i++) step(0.0005); M.t = 0; M.ev.length = 0; g2.th = (o.a0 === undefined ? 140 : o.a0) * Math.PI / 180;
    return M;
  }
  Core.C = C; Core.surge = surge; Core.wrap = wrap; Core.pf = pf;
  ETO.SyncCore = Core;
})();
