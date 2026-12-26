/* PID tuning simulator, calculation: jacket water loop of a two-stroke engine. Water, metal, pipes, cooler, three-way valve, sensor and controller, solved every half second. No drawing here. */
(function () {
  // MAN: 667 kg jacket water in the 6-cylinder engine, 85 °C out, cooling water about 38 °C, 1080 kW at 85 % load (their example). Danfoss VF 3 DN 100: kvs 145, stroke 30 mm, port A logarithmic, port B linear. AME 655: 2 or 6 s/mm.
  // Our own examples: flow, pipes, metal, cooler size, sensor pocket.
  const C = { m: 667, W: 80 * 971 / 3600, cp: 4.19, Q: 1080, load: 85, Tc: 38, pipe: 160, metal: 4000, UAm: 27, UA: 45, Cc: 92, kvs: 145, R: 50, kc: 113, stroke: 30, fast: 2, slow: 6, pocket: 20, dt: 0.5, hi: 90, slo: 95, stop: 100, sp: 85, P: 8, I: 233, D: 40, band: 1 };
  const GOOD = { P: 14, I: 90, D: 0 };
  // the hidden causes. fix: what must be done. tune: only the settings are wrong
  const FAULTS = {
    pnar: { t: 'Proportional band too narrow', tune: 1, set: { P: 4, I: 200, D: 0 } },
    pwid: { t: 'Proportional band too wide', tune: 1, set: { P: 90, I: 500, D: 0 } },
    isho: { t: 'Integral time too short', tune: 1, set: { P: 16, I: 15, D: 0 } },
    ioff: { t: 'Integral action switched off', tune: 1, set: { P: 30, I: 0, D: 0 } },
    act: { t: 'Wrong action: reverse instead of direct', fix: 'act' },
    man: { t: 'Controller left in manual', fix: 'auto' },
    lim: { t: 'Output limit set too low', fix: 'lim' },
    stick: { t: 'Valve stem sticks', fix: 'stem', set: { P: 14, I: 60, D: 0 } },
    slow: { t: 'Actuator set to the slow speed', fix: 'dip', set: { P: 7, I: 45, D: 0 } },
    pock: { t: 'Sensor does not sit deep in its pocket', fix: 'sens', set: { P: 9, I: 45, D: 0 } },
    wire: { t: 'Sensor wire broken', fix: 'wire' },
    foul: { t: 'Cooler dirty on the sea water side', fix: 'cool' } };
  const FIX = [['act', 'Set the action to direct (cooling)'], ['lim', 'Set the output limit back to 100 %'], ['stem', 'Free the valve stem, new packing'], ['dip', 'Set the actuator to 2 s/mm'], ['sens', 'Push the sensor to the bottom, new heat paste'], ['wire', 'Repair the sensor wire'], ['cool', 'Clean the plate cooler'], ['valve', 'Change the three-way valve'], ['ctl', 'Change the controller']];
  const clamp = (x, a, b) => x < a ? a : x > b ? b : x;
  // part of the water that goes through the cooler when the valve stands at h (0 to 1)
  const share = h => { const a = C.kvs * Math.max(0.0005, Math.pow(C.R, h - 1) - (1 - h) / C.R), b = C.kvs * Math.max(0.01, 1 - h), k = 1 / Math.sqrt(1 / (a * a) + 1 / (C.kc * C.kc)); return k / (k + b); };
  // counterflow cooler: temperature after it
  const cooled = (T, x, UA, Tc) => { const Ch = Math.max(0.05, x * C.W * C.cp), n = Math.min(Ch, C.Cc), r = n / Math.max(Ch, C.Cc), N = UA / n, e = Math.abs(1 - r) < 1e-3 ? N / (1 + N) : (1 - Math.exp(-N * (1 - r))) / (1 - r * Math.exp(-N * (1 - r))); return T - e * n * (T - Tc) / Ch; };
  const heat = load => C.Q * load / C.load;

  function PidCore(o) {
    o = o || {}; const f = o.fault || '', s0 = (FAULTS[f] || {}).set || o.set || (f ? GOOD : C);
    const M = { t: 0, sp: o.sp || C.sp, P: s0.P, I: s0.I, D: s0.D, act: f === 'act' ? -1 : 1, man: 0, mv: 0, lim: f === 'lim' ? 45 : 100, bias: 50, load: 0, to: 0, rate: 0.6, Tc: C.Tc, UA: f === 'foul' ? 25 : C.UA, tau: f === 'pock' ? 110 : C.pocket, spd: f === 'slow' ? C.slow : C.fast, stick: f === 'stick' ? 9 : 0, open: f === 'wire' ? 1 : 0, fault: f, noise: o.noise ? 0.04 : 0, seed: 7, at: null, travel: 0 };
    // start in balance at this load
    M.settle = (load, T) => { T = T || M.sp; M.load = M.to = load; const q = heat(load), g = C.W * C.cp; let a = 0, b = 1; for (let i = 0; i < 40; i++) { const h = (a + b) / 2, x = share(h); if (x * (T - cooled(T, x, M.UA, M.Tc)) * g < q) a = h; else b = h; } let h = (a + b) / 2;
      if (h > 0.999) { let lo = T, hi = T + 60; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2, x = share(1); if (x * (m - cooled(m, x, M.UA, M.Tc)) * g < q) lo = m; else hi = m; } T = lo; h = 1; }
      const Ti = T - q / g; M.h = M.hc = h; M.mv = h * 100; M.w = [Ti + (T - Ti) / 3, Ti + (T - Ti) * 2 / 3, T]; M.Tm = Ti + (T - Ti) * 2 / 3 + q / C.UAm; const n = Math.max(1, Math.round(C.pipe / C.W / C.dt)); M.hot = Array(n).fill(T); M.cold = Array(n).fill(Ti); M.out = T; M.in = Ti; M.cw = cooled(T, share(h), M.UA, M.Tc); M.s = M.pv = M.pv1 = T; M.int = M.mv - 100 / M.P * M.act * (T - M.sp); M.x = share(h); return M; };
    const rnd = () => { M.seed = (M.seed * 16807) % 2147483647; return M.seed / 2147483647 - 0.5; };
    // the controller as on the maker's front: band P in °C, I and D in seconds, direct action = cooling
    M.control = () => { const dt = C.dt, e = M.act * (M.pv - M.sp), K = 100 / M.P, d = -K * M.D * M.act * -(M.pv - M.pv1) / dt; M.dv = M.dv === undefined ? 0 : M.dv + (d - M.dv) * dt / Math.max(dt, M.D / 8 || dt); M.pv1 = M.pv;
      if (M.open) { M.mv = M.man ? M.mv : 0; M.err = 1; M.int = M.mv; return; } M.err = 0;
      if (M.man) { M.int = M.mv - K * e; return; }
      if (M.at) { relay(); return; }
      if (!M.I) { M.mv = clamp(M.bias + K * e + M.dv, 0, M.lim); M.int = M.mv - K * e; return; }
      const u = M.int + K * e + M.dv, ki = K * e * dt / M.I; if ((u < M.lim || ki < 0) && (u > 0 || ki > 0)) M.int += ki; M.mv = clamp(u, 0, M.lim); };
    // auto-tuning: limit cycle with 40 % amplitude, then the Ziegler-Nichols rules
    M.tune = on => { M.at = on ? { m: clamp(M.mv, 20, 80), hi: M.pv > M.sp ? 1 : 0, x: [], lo: 1e9, up: -1e9, t0: M.t, pk: [] } : null; };
    const relay = () => { const a = M.at, e = M.pv - M.sp; a.lo = Math.min(a.lo, M.pv); a.up = Math.max(a.up, M.pv); const go = a.hi ? e < -0.1 : e > 0.1; if (go) { a.hi = 1 - a.hi; if (a.hi) { a.x.push(M.t); a.pk.push(a.up - a.lo); a.lo = 1e9; a.up = -1e9; } } M.mv = clamp(a.m + (a.hi ? 20 : -20) * M.act, 0, M.lim);
      if (a.x.length > 3) { const n = a.x.length, Pu = (a.x[n - 1] - a.x[n - 3]) / 2, A = (a.pk[n - 1] + a.pk[n - 2]) / 4, Ku = 4 * 20 / (Math.PI * A); M.atr = { Ku, Pu, A }; const z = ZN(Ku, Pu).pid; Object.assign(M, z); M.at = null; M.int = a.m; } else if (M.t - a.t0 > 2400) { M.at = null; M.atf = 1; } };
    M.auto = on => { M.man = on ? 0 : 1; if (!on) M.at = null; };
    M.step = () => { const dt = C.dt, g = C.W * C.cp; M.t += dt; if (M.guard) { if (M.out > C.stop) M.sd = 2; else if (M.out > C.slo && !M.sd) M.sd = 1; if (M.sd) M.to = Math.min(M.to, M.sd > 1 ? 0 : 30); } M.load += clamp(M.to - M.load, -M.rate * dt, M.rate * dt); M.control();
      // actuator: moves with fixed speed when signal and position differ by more than its dead band
      const v = dt / (C.stroke * M.spd), want = M.mv / 100; let df = want - M.h; if (M.stick) { if (!M.go && Math.abs(df) > M.stick / 100) { M.go = 1; M.aim = clamp(want + Math.sign(df) * 0.05, 0, 1); } if (M.go) { df = M.aim - M.h; if (Math.abs(df) < 0.001) M.go = 0; } } else M.go = Math.abs(df) > (M.go ? 0.002 : C.band / 200) ? 1 : 0; const mv = M.go ? clamp(df, -v, v) : 0; M.h += mv; M.dir = Math.sign(mv); M.travel += Math.abs(mv);
      // valve and cooler
      const x = M.x = share(M.h), th = M.hot[0]; M.cw += (cooled(th, x, M.UA, M.Tc) - M.cw) * dt / 6; M.hot.push(M.out); M.hot.shift(); M.cold.push(x * M.cw + (1 - x) * th); M.cold.shift(); M.in = M.cold[0];
      // engine: water in three parts, metal around it
      const q = C.UAm / 3, m = C.m / 3 * C.cp; let a = M.in, qs = 0; for (let i = 0; i < 3; i++) { const z = q * (M.Tm - M.w[i]); qs += z; const n = M.w[i] + (g * (a - M.w[i]) + z) * dt / m; a = M.w[i]; M.w[i] = n; } M.Tm += (heat(M.load) - qs) * dt / C.metal; M.out = M.w[2];
      M.s += (M.out - M.s) * dt / M.tau; M.pv = M.s + M.noise * rnd(); return M; };
    M.run = t => { for (let i = 0; i < t / C.dt; i++) M.step(); return M; };
    M.repair = k => { const ok = f && FAULTS[f].fix === k; if (k === 'act') M.act = 1; else if (k === 'lim') M.lim = 100; else if (k === 'stem') M.stick = 0; else if (k === 'dip') M.spd = C.fast; else if (k === 'sens') M.tau = C.pocket; else if (k === 'wire') M.open = 0; else if (k === 'cool') M.UA = C.UA; if (k === 'act' || k === 'wire') M.int = M.mv - 100 / M.P * M.act * (M.pv - M.sp); return ok; };
    M.settle(o.load || 50); if (f === 'lim') M.mv = Math.min(M.mv, M.lim); if (f === 'man') M.man = 1; return M;
  }
  // rules. Ku in % per °C, Pu in s; the band is 100 / gain
  const r1 = x => Math.round(x * 10) / 10, ZN = (Ku, Pu) => ({ p: { P: r1(100 / (0.5 * Ku)), I: 0, D: 0 }, pi: { P: r1(100 / (0.45 * Ku)), I: Math.round(Pu / 1.2), D: 0 }, pid: { P: r1(100 / (0.6 * Ku)), I: Math.round(Pu / 2), D: Math.round(Pu / 8) } });
  const SIMC = (k, th, tau, tc) => { tc = tc || th; const Kc = tau / (k * (tc + th)); return { P: r1(100 / Kc), I: Math.round(Math.min(tau, 4 * (tc + th))), D: 0 }; };
  // the same test for everybody: load from 50 to 85 % in one minute. How far, how long, does it swing?
  function judge(o, keep) {
    const M = PidCore({ fault: '', set: { P: o.P, I: o.I, D: o.D }, load: 50 }); ['act', 'lim', 'UA', 'tau', 'spd', 'stick', 'open'].forEach(k => { if (o[k] !== undefined) M[k] = o[k]; }); M.run(120); M.to = 85; M.travel = 0; const t0 = M.t; let mx = 0, last = 0, iae = 0; const tail = [], tr = [];
    while (M.t - t0 < 1500) { M.step(); const e = M.out - M.sp, t = M.t - t0; mx = Math.max(mx, Math.abs(e)); if (Math.abs(e) > 0.5) last = t; iae += Math.abs(e) * C.dt; if (t > 1000) tail.push(M.out); if (keep && !((t * 2) % 10)) tr.push([t, M.out, M.mv]); }
    const sw = Math.max(...tail) - Math.min(...tail), off = tail.reduce((a, b) => a + b, 0) / tail.length - M.sp; return { max: mx, settle: last > 1450 ? Infinity : last, swing: sw, off, iae, travel: M.travel, tr, ok: mx < 2 && last < 600 && sw < 0.5 && Math.abs(off) < 0.3 };
  }
  // step test in manual: valve signal up by d %, then the steepest part of the curve and the dead time in front of it
  function stepTest(load, d, o) { const M = PidCore(Object.assign({ load: load || 70 }, o)); d = d || 5; M.man = 1; M.mv = Math.round(M.mv); M.run(3000); const y0 = M.pv, a = [y0]; M.mv += d; for (let i = 0; i < 12000; i++) { M.step(); a.push(M.pv); } const n = 30 / C.dt; let s = 0, at = 0; for (let i = 0; i + n < a.length; i++) { const q = Math.abs(a[i + n] - a[i]) / 30; if (q > s) { s = q; at = i + n / 2; } } const th = at * C.dt - Math.abs(a[at] - y0) / s; return { k: Math.abs(a[a.length - 1] - y0) / d, slope: s / d, th }; }
  // Skogestad for a slow process: gain = 1 / (slope × (tc + dead time)), I = 4 × (tc + dead time), tc = dead time
  const SLOPE = (sl, th, tc) => { tc = tc || th; return { P: r1(100 * sl * (tc + th)), I: Math.round(4 * (tc + th)), D: 0 }; };
  ETO.PidCore = Object.assign(PidCore, { C, FAULTS, FIX, GOOD, ZN, SIMC, SLOPE, judge, stepTest, share, cooled, heat });
})();
