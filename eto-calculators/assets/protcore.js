/* ETO Handbook – protection settings simulator, calculation core (no screen, tested by tests/prot.js).
   440 V, 60 Hz ship: one or two generators, main switchboard, one feeder to a distribution board, there a pump and a heater.
   From makers: trip units Siemens 3WL with ETU45B (settings, curve, tolerances) and Siemens 3VA2 with ETU350 (settings, curve), tolerances of the ETU350 from the 3VA27 manual, selectivity above the instantaneous setting from the Siemens selectivity tables 09/2019,
   short-circuit current of the generator from the decrement curve of the Stamford S6L1D-F4 (60 Hz), pump motor WEG W22 55 kW, 4 poles, 60 Hz, IE3: 7.5 times rated current when starting. Conductor resistance: IEC 60228 at 70 °C.
   Examples by us: the ship, cable lengths, loads, starting time, arc = 40 % of the current, time of the breaker mechanism inside the maker's limits, limits for the check. */
(function () {
  const V = 440, E = V / Math.sqrt(3), L10 = Math.log10;
  // generator, 3-phase short circuit at its terminals: s, A (read from the maker's curve)
  const GC = [[0.001, 12200], [0.01, 10300], [0.02, 9000], [0.03, 7900], [0.05, 6300], [0.1, 4400], [0.15, 3700], [0.25, 3250], [0.35, 3550], [0.5, 4750], [0.6, 5400], [0.7, 5500], [1, 5420], [10, 5420]];
  const ig = t => { if (t <= GC[0][0]) return GC[0][1]; for (let i = 1; i < GC.length; i++) if (t <= GC[i][0]) { const [a, p] = GC[i - 1], [b, q] = GC[i]; return p * Math.pow(q / p, L10(t / a) / L10(b / a)); } return 5420; };
  const cab = (r20, x, m) => [r20 * 1.1965 * m, x * m]; // mΩ: R at 70 °C, X, length
  const C = { V, IG: 1000e3 / (Math.sqrt(3) * V), IM: 55e3 / (Math.sqrt(3) * V * 0.954 * 0.85), kst: 7.5, tst: 4, blk: 17, // 1312 A, 88.9 A; start 4 s (example); 17 s = longest time with locked rotor, motor hot (WEG)
    IF: 290, IZ: 340, IZp: 137, load: [0, 900, 1700], arc: 0.4, ZF: cab(0.129, 0.08, 60), ZP: cab(0.554, 0.08, 50), ZH: cab(7.98, 0.1, 30), Tbus: 0.6, over: 120, gap: 0.05 };
  // settings in the order of the rotary switch, clockwise from the lower left
  const DEV = {
    Q1: { n: 'Generator breaker Q1', ty: 'acb', In: 1600, k: { Ir: [0.65, 0.7, 0.8, 0.9, 1, 0.4, 0.45, 0.5, 0.55, 0.6], tr: [14, 17, 21, 25, 30, 2, 3.5, 5.5, 8, 10], Isd: [4, 6, 8, 10, 12, 1.25, 1.5, 2, 2.5, 3], tsd: [0.02, 0.1, 0.2, 0.3, 0.4], Ii: [8, 10, 12, 31, 99, 1.5, 2.2, 3, 4, 6] } },
    Q3: { n: 'Feeder breaker Q3', ty: 'mccb', In: 400, Ii: 4000, k: { Ir: [160, 200, 240, 280, 300, 320, 340, 360, 380, 400], tr: [0.5, 0.75, 1, 2, 3, 5, 8, 10, 14, 17], Isd: [1.5, 2, 2.5, 3, 3.5, 4, 5, 6, 8, 10], tsd: [0, 0, 0, 0, 0, 0.08, 0.15, 0.22, 0.3, 0.4] } },
    Q4: { n: 'Pump breaker Q4', ty: 'mccb', In: 100, Ii: 1200, k: { Ir: [40, 50, 63, 70, 75, 80, 85, 90, 95, 100], tr: [0.5, 0.75, 1, 2, 3, 5, 8, 10, 14, 17], Isd: [1.5, 2, 2.5, 3, 3.5, 4, 5, 6, 8, 10], tsd: [0, 0, 0, 0, 0, 0.08, 0.15, 0.22, 0.3, 0.4] } },
    F5: { n: 'Heater breaker F5', ty: 'mcb', In: 16 }
  };
  const GOOD = { Q1: { Ir: 0.9, tr: 3.5, Isd: 1.5, tsd: 0.3, Ii: 10 }, Q3: { Ir: 320, tr: 5, Isd: 4, tsd: 0.15 }, Q4: { Ir: 90, tr: 10, Isd: 10, tsd: 0 } };
  const UP = { Q4: 'Q3', F5: 'Q3', Q3: 'Q1' }, WAY = { P: ['Q1', 'Q3', 'Q4'], H: ['Q1', 'Q3', 'F5'], D: ['Q1', 'Q3'], A: ['Q1', 'Q3'], B: ['Q1'] };
  // hidden problems: the wrong settings, what the crew says, why
  const Q = (d, k, v) => [d, k, v], FAULTS = {
    dark: { f: [Q('Q1', 'tsd', 0.02)], say: 'A short circuit in the distribution board. Now the whole ship is dark.', t: 'Q1: tsd was at M, 20 ms', why: 'M is the position for motors. The generator breaker did not wait, so it opened together with the feeder.' },
    inst: { f: [Q('Q1', 'Ii', 3)], say: 'Each short circuit, anywhere on board, gives a blackout.', t: 'Q1: Ii was at 3 × In', why: 'A generator gives about 12 kA in the first moment. With Ii at 4.8 kA the breaker opens at once, before any other can.' },
    slowbus: { f: [Q('Q1', 'Isd', 3)], say: 'Short circuit on the bus bars. The generator breaker stayed closed far too long.', t: 'Q1: Isd was at 3 × In', why: 'After 0.1 s a generator gives only 3 to 4 kA, later 5.4 kA. With Isd at 4.8 kA and the tolerance, the breaker does not see a short circuit at all.' },
    isd2: { f: [Q('Q1', 'Isd', 2.5)], say: 'After a bus bar fault the damage was much bigger than expected.', t: 'Q1: Isd was at 2.5 × In', why: 'The current of the generator dips after 0.1 s. It falls below 4 kA, the timer starts again and the bus bars burn longer.' },
    gen: { f: [Q('Q1', 'Ir', 0.6)], say: 'The generator breaker trips at 80 % load.', t: 'Q1: IR was at 0.6 × In', why: '0.6 × 1600 A is 960 A. The generator may give 1312 A.' },
    gen2: { f: [Q('Q1', 'tr', 21)], say: 'The generator was overloaded and smelled hot. No breaker tripped.', t: 'Q1: tR was at 21 s', why: 'The time stands for 6 × IR. At a small overload of 1.5 times the breaker then waits for more than six minutes.' },
    fast: { f: [Q('Q3', 'tsd', 0)], say: 'A short circuit at the pump. The whole distribution board is dark.', t: 'Q3: tsd was at 0 s', why: 'Without a delay the feeder breaker opens together with the small breaker behind it.' },
    feed: { f: [Q('Q3', 'Isd', 2)], say: 'The distribution board goes dark when the pump starts.', t: 'Q3: Isd was at 2 × Ir', why: 'Pump start and the other loads need nearly 870 A. 2 × 320 A is only 640 A.' },
    hot: { f: [Q('Q3', 'Ir', 400)], say: 'The feeder cable is very hot. Nothing trips.', t: 'Q3: Ir was at 400 A', why: 'The cable may carry 340 A. The breaker must not allow more than the cable.' },
    warm: { f: [Q('Q3', 'Ir', 240)], say: 'The distribution board goes dark after some minutes at full load.', t: 'Q3: Ir was at 240 A', why: 'The board needs 290 A.' },
    start: { f: [Q('Q4', 'Isd', 6)], say: 'The pump breaker trips the moment the pump starts.', t: 'Q4: Isd was at 6 × Ir', why: 'The motor takes 7.5 times its current when it starts. 6 × 90 A is 540 A, the motor needs 667 A.' },
    short: { f: [Q('Q4', 'tr', 3)], say: 'The pump starts, but trips before it is up to speed.', t: 'Q4: tr was at 3 s', why: 'The start takes 4 s with 7.4 × Ir. With tr = 3 s the breaker trips after less than 2 s.' },
    trip: { f: [Q('Q4', 'Ir', 70)], say: 'The pump runs for a while, then the breaker trips.', t: 'Q4: Ir was at 70 A', why: 'The motor needs 89 A at full load.' },
    gap: { f: [Q('Q3', 'tsd', 0.3)], say: 'Sometimes the feeder and the generator trip together.', t: 'Q3: tsd was at 0.3 s, the same as Q1', why: 'Both had the same delay. With the tolerances nobody knows who opens first.' },
    late: { f: [Q('Q3', 'tr', 1)], say: 'The pump was blocked. The whole distribution board went dark.', t: 'Q3: tr was at 1 s', why: 'A blocked pump takes 667 A, and the feeder carries it too. With tr = 1 s the feeder is faster than the pump breaker.' },
    two: { f: [Q('Q1', 'tsd', 0.02), Q('Q4', 'Isd', 4)], say: 'The pump does not start. And at the last short circuit the ship went dark.', t: 'Two settings: Q4 Isd and Q1 tsd', why: 'Isd of the pump breaker was below the starting current, and the generator breaker waited only 20 ms.' },
    two2: { f: [Q('Q1', 'Ii', 2.2), Q('Q3', 'Ir', 200)], say: 'The board trips at full load. And short circuits give a blackout.', t: 'Two settings: Q3 Ir and Q1 Ii', why: 'Ir of the feeder was below the load, and the generator breaker had no patience at all.' },
    all: { f: [Q('Q1', 'Ir', 0.4), Q('Q1', 'tr', 2), Q('Q1', 'Isd', 1.25), Q('Q1', 'tsd', 0.02), Q('Q1', 'Ii', 1.5), Q('Q3', 'Ir', 160), Q('Q3', 'tr', 0.5), Q('Q3', 'Isd', 1.5), Q('Q3', 'tsd', 0), Q('Q4', 'Ir', 40), Q('Q4', 'tr', 0.5), Q('Q4', 'Isd', 1.5), Q('Q4', 'tsd', 0)], say: 'New breakers came from the shop. All switches stand at the lowest value.', t: 'New breakers, nothing was set', why: 'Makers deliver trip units at their lowest values. Nobody may take such a breaker into use.' }
  };

  // ---- trip units. w = -1 earliest inside the tolerance, 0 usual, 1 latest. The answer: pick-up currents, and the time to trip at a constant current ----
  const unit = (d, s, w = 0) => { const D = DEV[d], p = (a, b, c) => w < 0 ? a : w > 0 ? c : b;
    if (D.ty === 'acb') { const Ir = s.Ir * D.In, sd = s.Isd * D.In; return { L: Ir * p(1.05, 1.12, 1.2), I6: Ir, tr: s.tr * p(0.8, 0.9, 1), S: sd * p(1, 1.1, 1.2), ts: s.tsd + p(0, 0.005, 0.045), i2: 0, I: s.Ii > 50 ? Infinity : Math.min(s.Ii, 31) * D.In * p(1, 1.1, 1.2), ti: p(0.015, 0.02, 0.035), op: 0.015 }; }
    if (D.ty === 'mccb') { const sd = s.Isd * s.Ir; return { L: s.Ir * p(1.05, 1.12, 1.2), I6: s.Ir, tr: s.tr * p(0.8, 1, 1.2), S: sd * p(0.9, 1, 1.1), ts: s.tsd ? s.tsd * p(0.8, 1, 1.2) : p(0.005, 0.01, 0.03), i2: s.tsd ? 8 * s.Ir : 0, I: D.Ii * p(0.85, 1, 1.15), ti: p(0.005, 0.01, 0.03), op: w > 0 ? 0.03 : 0.02 }; }
    return { L: D.In * p(1.13, 1.3, 1.45), I6: D.In, tr: p(1.2, 2.5, 5), S: D.In * p(5, 7, 10), ts: p(0.003, 0.005, 0.01), i2: 0, I: Infinity, ti: 0, op: 0.01 }; };
  const parts = (u, I) => { const a = []; if (I > u.L) a.push(['L', u.tr * 36 * (u.I6 / I) ** 2]); if (I > u.S) a.push(['S', u.i2 && I < u.i2 ? u.ts * (u.i2 / I) ** 2 : u.ts]); if (I > u.I) a.push(['I', u.ti]); return a; };
  const time = (u, I) => parts(u, I).reduce((m, a) => a[1] < m[1] ? a : m, ['', Infinity]);

  // ---- current at a place. n generators, t seconds after the start of the short circuit ----
  const Zof = p => p === 'B' ? [0, 0] : p === 'D' || p === 'A' ? C.ZF : p === 'P' ? [C.ZF[0] + C.ZP[0], C.ZF[1] + C.ZP[1]] : [C.ZF[0] + C.ZH[0], C.ZF[1] + C.ZH[1]];
  const fault = (p, n, t) => { const z = Zof(p), xg = E / ig(t) * 1e3 / n; return E / Math.hypot(z[0], z[1] + xg) * 1e3 * (p === 'A' ? C.arc : 1); };

  // ---- one event: every breaker in the way has its own timers. o = {k: event, n: generators, w: {Q1: -1 …} place in the tolerance} ----
  const EV = { full: 'Full load', start: 'Pump start', block: 'Pump blocked', P: 'Short circuit at the pump', H: 'Short circuit at the heater', D: 'Short circuit in the distribution board', A: 'Arc in the distribution board', B: 'Short circuit on the bus bars', over: 'Generator overload' };
  const TABLE = { Q3: 1 }; // above its fixed Ii the feeder breaker stays closed when the smaller one behind it cuts the current (maker's table: total selectivity), if its S has a delay
  function Event(set, o) {
    const sc = 'PHDAB'.includes(o.k) && o.k.length === 1, way = sc ? WAY[o.k] : ['Q1', 'Q3', 'Q4'], n = o.n || 1, B = {}; way.forEach(d => { B[d] = { u: unit(d, set[d], o.w ? o.w[d] || 0 : 0), L: 0, S: 0, I: 0, rel: 0, open: 0, by: '' }; });
    const X = { k: o.k, n, sc, way, t: 0, B, log: [], done: false, I: {}, end: sc ? 12 : o.k === 'full' ? 7200 : o.k === 'over' ? 900 : o.k === 'start' ? 10 : 60, dt: sc ? 0.001 : o.k === 'full' || o.k === 'over' ? 1 : 0.01 };
    const cur = t => { const o3 = B.Q3 && B.Q3.open, o4 = B.Q4 && B.Q4.open, r = {}; if (sc) { const cut = way.some(d => B[d].open), I = cut ? 0 : fault(o.k, n, t); way.forEach(d => { r[d] = d === 'Q1' ? I / n : I; }); return r; } const m = o4 || o3 ? 0 : o.k === 'start' ? t < C.tst ? C.kst * C.IM : C.IM : o.k === 'block' ? C.kst * C.IM : C.IM, fd = o3 ? 0 : C.IF - C.IM + m, all = B.Q1.open ? 0 : o.k === 'over' ? 1.5 * C.IG * n : o.k === 'full' ? C.IG * n - C.IF + fd : C.load[n] - C.IF + fd; r.Q4 = B.Q1.open ? 0 : m; r.Q3 = B.Q1.open ? 0 : fd; r.Q1 = all / n; return r; };
    X.now = () => cur(X.t); X.I = cur(0);
    X.step = () => { if (X.done) return; const h = X.dt === 1 && X.t < 3 ? 0.01 : X.dt; X.t += h; const I = X.I = cur(X.t);
      way.forEach((d, i) => { const b = B[d], u = b.u; if (b.open) return; if (b.rel) { if (X.t >= b.rel + u.op) { b.open = X.t; X.log.push({ d, t: X.t, by: b.by }); } return; }
        const hold = TABLE[d] && set[d].tsd > 0 && way.slice(i + 1).some(q => B[q].u && I[q] > B[q].u.I || q === 'F5' && I[q] > B.F5.u.S); // the smaller breaker limits the current
        parts(u, I[d]).forEach(([k, T]) => { if (k === 'I' && hold) return; b[k] += h / T; if (b[k] >= 1 && !b.rel) { b.rel = X.t; b.by = k; } }); if (I[d] < u.L) b.L = Math.max(0, b.L - h / 600); if (I[d] < u.S) b.S = 0; if (I[d] < u.I) b.I = 0; });
      const gone = sc && way.some(d => B[d].open) && way.every(d => !B[d].rel || B[d].open); if (gone || X.t >= X.end || (B.Q1.open && way.every(d => !B[d].rel || B[d].open)) || (o.k === 'block' && (B.Q4.open || B.Q3.open)) || (o.k === 'start' && X.t > C.tst + 2)) X.done = true; };
    X.run = () => { let g = 0; while (!X.done && g++ < 2e5) X.step(); return X; };
    return X;
  }
  const names = l => l.map(q => q.d).join(' + ') || 'none';

  // ---- the check that closes the job: every event with the worst mix of tolerances, and the curves over the whole range of current ----
  function check(set) {
    const R = [], add = (id, t, ok, why, dev) => R.push({ id, t, ok, why: ok ? '' : why, dev }), only = (k, n, want, w) => Event(set, { k, n, w }).run(), q1 = set.Q1, q3 = set.Q3, q4 = set.Q4, S1 = q1.Ir * 1600;
    add('load', 'Full load', 1.05 * S1 >= C.IG && 1.05 * q3.Ir >= C.IF && 1.05 * q4.Ir >= C.IM, 1.05 * S1 < C.IG ? 'The generator cannot give its 1312 A.' : 1.05 * q3.Ir < C.IF ? 'The feeder trips below 290 A.' : 'The pump breaker trips below 89 A.', 1.05 * S1 < C.IG ? 'Q1' : 1.05 * q3.Ir < C.IF ? 'Q3' : 'Q4');
    { const b = [1, 2].map(n => only('start', n, '', { Q1: -1, Q3: -1, Q4: -1 })).find(x => x.log.length); add('start', 'Pump start', !b, b && `${b.log[0].d} can trip while the pump starts.`, b && b.log[0].d); }
    { const x = only('block', 1, 'Q4', { Q1: -1, Q3: -1, Q4: 1 }), ok = names(x.log) === 'Q4' && x.t <= C.blk; add('block', 'Pump blocked', ok, names(x.log) !== 'Q4' ? `${names(x.log)} trips, not Q4.` : 'Q4 is slower than the 17 s that the motor can stand.', names(x.log) === 'Q4' ? 'Q4' : 'Q3'); }
    add('cable', 'Cables', q3.Ir <= C.IZ && q4.Ir <= C.IZp, q3.Ir > C.IZ ? 'The feeder cable may carry 340 A, Q3 allows more.' : 'The pump cable may carry 137 A.', 'Q3');
    { const u = unit('Q1', q1, 1), t = time(u, 1.5 * C.IG)[1], ok = q1.Ir <= 0.9 && t <= C.over; add('over', 'Generator overload', ok, q1.Ir > 0.9 ? 'Q1 lets the generator run with far more than its 1312 A.' : `At 1.5 times its current the generator waits ${Math.round(t)} s. Limit here: 120 s.`, 'Q1'); }
    [['P', 'Q4', 'Short circuit at the pump'], ['H', 'F5', 'Short circuit at the heater'], ['D', 'Q3', 'Short circuit in the board']].forEach(([k, d, t]) => { const x = [1, 2].map(n => { const w = { Q1: -1, Q3: -1 }; w[d] = 1; return only(k, n, d, w); }).find(x => names(x.log) !== d); add(k, t, !x, x && (x.log.length ? `${names(x.log)} can trip. Only ${d} should.` : 'Nothing trips.'), x && ((x.log.find(q => q.d !== d) || {}).d || d)); });
    { const x = [1, 2].map(n => only('B', n, 'Q1', { Q1: 1 })).find(x => names(x.log) !== 'Q1' || x.t > C.Tbus); add('B', 'Short circuit on the bus bars', !x, x && (x.log.length ? `Q1 may need ${x.t.toFixed(2)} s. Limit here: ${C.Tbus} s.` : 'Q1 may not trip at all.'), 'Q1'); }
    [['Q4', 'Q3', 1], ['F5', 'Q3', 1], ['Q3', 'Q1', 1]].forEach(([d, u]) => { const x = cross(set, d, u); add('g' + d, `Curves: ${d} before ${u}`, !x, x && `At ${Math.round(x.I / 50) * 50} A the curves are too close or cross.`, u); });
    return R;
  }
  // first current where the upper breaker is not later than the lower one; a = current, both see the same current with one generator
  function cross(set, d, u, gap = C.gap) { const lo = unit(d, set[d], 1), up = unit(u, set[u], -1), max = d === 'Q3' ? fault('D', 1, 0.001) : fault(d === 'Q4' ? 'P' : 'H', 2, 0.001); for (let I = 1.05 * Math.min(up.L, up.S); I <= max; I *= 1.01) { const a = time(lo, I), b = time(up, I); if (!isFinite(b[1])) continue; if (b[0] === 'I' && TABLE[u] && set[u].tsd > 0) { if (I > lo.I || (d === 'F5' && I > lo.S)) continue; } const end = a[1] + lo.op; if (b[1] < end + gap) return { I, a: end, b: b[1] }; } return null; }

  function Core(o = {}) {
    const cp = JSON.parse(JSON.stringify(o.set || GOOD)), M = { set: cp, n: o.n || 1, X: null, fault: o.fault || '', turned: {}, hits: 0, tests: 0 }; if (M.fault) FAULTS[M.fault].f.forEach(([d, k, v]) => { cp[d][k] = v; }); M.was = JSON.parse(JSON.stringify(cp)); M.pos = {}; Object.keys(cp).forEach(d => { M.pos[d] = {}; Object.keys(cp[d]).forEach(k => { M.pos[d][k] = DEV[d].k[k].indexOf(cp[d][k]); }); });
    M.turn = (d, k, i) => { const a = DEV[d].k[k]; i = Math.min(a.length - 1, Math.max(0, i)); M.pos[d][k] = i; M.set[d][k] = a[i]; M.X = null; M.turned[d + k] = M.set[d][k] !== M.was[d][k]; return a[i]; }; M.val = (d, k, v) => M.turn(d, k, DEV[d].k[k].indexOf(v));
    M.go = k => { M.X = Event(M.set, { k, n: M.n }); M.tests++; return M.X; }; M.reset = () => { M.X = null; }; M.check = () => check(M.set); return M;
  }
  ETO.ProtCore = Object.assign(Core, { C, DEV, GOOD, FAULTS, EV, UP, WAY, unit, parts, time, fault, ig, Event, check, cross, names });
})();
