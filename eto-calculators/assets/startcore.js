/* ETO Handbook – motor starter fault finding simulator, calculation core (no screen, tested by tests/start.js).
   One direct-on-line starter, 400 V, 50 Hz, insulated ship network, with a 230 V control circuit. Every voltage, current and resistance comes from solving the circuit.
   From makers: motor (ABB M3AA 160MLA 4, 11 kW, type test report), contactor (Siemens 3RT2026, size S0: coil power, pull-in from 0.8 x Us, loss per pole),
   overload relay (Siemens 3RU2126: phase-loss sensitive, curve on page 40 of the manual, read from the figure), control transformer (Siemens 4AM3842, 160 VA, uk 7.7 %).
   Examples by us: resistance of the transformer windings, of wires, bad contacts and faults, the starting time of the pump, insulation of the cables, drop-out voltage of the coil. */
(function () {
  const pol = (z, d) => [z * Math.cos(d), z * Math.sin(d)], add = (a, b) => [a[0] + b[0], a[1] + b[1]], sub = (a, b) => [a[0] - b[0], a[1] - b[1]], mul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]], inv = a => { const d = a[0] * a[0] + a[1] * a[1]; return [a[0] / d, -a[1] / d]; }, abs = a => Math.hypot(a[0], a[1]), sc = (a, k) => [a[0] * k, a[1] * k];
  const S3 = Math.sqrt(3), C = {
    V: 400, UC: 230, IN: 20.9, PN: 11, I0: 21.0, pf: 0.84, // full load: 400 V, 21.0 A, cos φ 0.84 (thermal test)
    Zlr: 88 / S3 / 20.6, plr: 0.34, // locked rotor test: 88 V, 20.6 A, cos φ 0.34
    Rm: 0.5718 * 1.5, // Ω per winding, delta: mean of three readings between two terminals (0.5743, 0.5692, 0.5718) x 1.5
    Riso: 2000e6, // insulation of the motor: more than 2000 MΩ
    pick: 77, ppk: 0.82, hold: 9.8, phd: 0.25, on: 0.8, off: 0.5, // coil: closing 77 VA, holding 9.8 VA, pull-in from 0.8 x Us
    pole: 1.9 / 625, heat: 8 / 3 / 625, // Ω per pole: 1.9 W at 25 A (contactor), 8 W for three poles at 25 A (relay)
    n: 230 / 400, zt: 0.077 * 230 * 230 / 160, rp: 35, rs: 12, // transformer seen from the 230 V side
    lamp: 230 / 0.01, q1: 32, f3: 0.5, set: 21, tstart: 1.6
  };
  C.Rc = C.UC * C.UC / C.pick * C.ppk; // Ω, resistance of the coil, calculated from the closing power: 563 Ω
  // trip curve of the relay from cold, seconds for x times the setting: three phases and two phases
  const CV3 = [[1.1, 3000], [1.2, 700], [1.5, 200], [2, 65], [3, 26], [4, 16], [6, 9], [8, 6], [10, 4.5], [15, 2.8]], CV2 = [[1.1, 1800], [1.2, 480], [1.5, 140], [2, 50], [3, 21], [4, 13], [6, 7], [8, 4.9], [10, 3.6], [15, 2.2]];
  const trip = (x, two) => { const c = two ? CV2 : CV3; if (x < 1.1) return Infinity; for (let i = 1; i < c.length; i++) if (x <= c[i][0]) { const [a, t] = c[i - 1], [b, u] = c[i]; return t * Math.pow(u / t, Math.log(x / a) / Math.log(b / a)); } return c[c.length - 1][1]; };

  // what is broken, what the engine crew says, which repair helps
  const FAULTS = {
    l3: { say: 'The pump hums and does not turn.', fix: 'feeder', t: 'Phase L3 is missing at the incoming terminals', why: 'One fuse of the feeder in the main switchboard has blown. The control circuit uses L1 and L2, so the contactor still works.' },
    f3: { say: 'Pump dead. No lamp, nothing happens.', fix: 'k1', t: 'Coil of K1 short-circuited, F3 trips', why: 'The insulation of the coil has burnt. Each time START is pressed, the short circuit trips F3.' },
    tpri: { say: 'Pump dead. No lamp, nothing happens.', fix: 't1', t: 'Winding of the control transformer broken', why: 'There are 400 V on the input and 0 V on the output. The meter shows OL over the input winding.' },
    stop: { say: 'The pump does not start. No click.', fix: 's1', t: 'Contact of the STOP button stays open', why: 'The closed contact 1–2 of S1 no longer closes. It is in line with everything after it.' },
    dirt: { say: 'It only buzzes when I press START.', fix: 's1', t: 'Dirty contact in the STOP button', why: 'The contact has some hundred ohms. Without current the meter shows the full 230 V. With the coil in the circuit the voltage falls and the contactor cannot close.' },
    nc95: { say: 'The pump does not start. No click.', fix: 'f1', t: 'Contact 95–96 of the overload relay stays open', why: 'The relay is reset, but its closed contact no longer makes.' },
    block: { say: 'The pump trips. I reset it and it trips again.', fix: 'pump', t: 'Pump blocked', why: 'The motor cannot turn. It takes its starting current all the time, equal in three phases, until the relay trips.' },
    set: { say: 'The pump runs, then trips after some minutes.', fix: 'set', t: 'Overload relay set too low', why: 'The relay stands at 18 A. The motor takes 21 A at full load, as on its plate.' },
    float: { say: 'The pump does not start. No click.', fix: 'tank', t: 'Tank low: the level switch has opened', why: 'The starter is healthy. The level switch in the field stops the pump so that it does not run dry.' },
    start: { say: 'The pump does not start. No click.', fix: 's2', t: 'Contact of the START button does not close', why: 'Voltage stands at S2:3, but not at S2:4 while the button is pressed.' },
    seal: { say: 'The pump stops when I let go of START.', fix: 'k1', t: 'Holding contact 13–14 of K1 does not close', why: 'K1 closes with the button, but its own contact does not keep it in.' },
    coil: { say: 'The pump does not start. No click.', fix: 'k1', t: 'Coil of K1 broken', why: '230 V stand on A1 and A2 and nothing happens. Without voltage the meter shows OL over the coil.' },
    a2: { say: 'The pump does not start. No click.', fix: 'wire', t: 'Loose wire at A2 of K1', why: 'A1 has 230 V to 0 V. Between A1 and A2 there is nothing, because the way back is broken.' },
    pole: { say: 'The pump hums and does not turn.', fix: 'k1', t: 'Main contact 3–4 of K1 burnt', why: 'The contactor closes, but one phase does not get through. Voltage stands over the closed contact.' },
    core: { say: 'The pump hums and does not turn.', fix: 'cable', t: 'Core V of the motor cable broken', why: 'The voltages at the terminals X1 are equal. One motor current is zero.' },
    short: { say: 'The main breaker of the starter trips.', fix: 'motor', t: 'Motor winding burnt, short circuit between U and V', why: 'The three resistances between the motor wires are not equal: one is far too low.' },
    earth: { say: 'The insulation alarm of the switchboard comes when this pump runs.', fix: 'motor', t: 'Motor winding has a fault to earth', why: 'The ship network is insulated, so the first earth fault does not trip. Only the insulation tester shows it.' },
    weld: { say: 'The pump does not stop.', fix: 'k1', t: 'Main contacts of K1 welded', why: 'The coil has no voltage while STOP is pressed, but the contactor stays closed.' }
  };
  const FIX = { k1: 'Replace the contactor K1', f1: 'Replace the overload relay F1', s1: 'Replace the contact of STOP', s2: 'Replace the contact of START', t1: 'Replace the control transformer T1', wire: 'Tighten the control wires', set: 'Set the relay to the motor plate', pump: 'Free the pump', tank: 'Fill the tank', cable: 'Repair the motor cable', motor: 'Replace the motor', feeder: 'Call the switchboard: feeder fuse' };
  // repairs outside the starter need no isolation of the starter by you alone; all others: off, locked, proved dead
  const LIVE_OK = { tank: 1, feeder: 1 };

  // terminals you can touch with the probes
  const T = ['X1:L1', 'X1:L2', 'X1:L3', 'X1:PE', 'X1:U', 'X1:V', 'X1:W', 'X2:1', 'X2:2', 'X2:0', 'Q1:1', 'Q1:3', 'Q1:5', 'Q1:2', 'Q1:4', 'Q1:6', 'F2:1', 'F2:3', 'F2:2', 'F2:4', 'F3:1', 'F3:2', 'T1:1', 'T1:2', 'T1:3', 'T1:4', 'K1:1', 'K1:3', 'K1:5', 'K1:2', 'K1:4', 'K1:6', 'K1:13', 'K1:14', 'K1:A1', 'K1:A2', 'F1:2', 'F1:4', 'F1:6', 'F1:95', 'F1:96', 'F1:97', 'F1:98', 'S1:1', 'S1:2', 'S2:3', 'S2:4', 'H1:1', 'H1:2', 'H2:1', 'H2:2'], BOX = ['C:U', 'C:V', 'C:W', 'M:U', 'M:V', 'M:W']; // BOX: cable ends and motor terminals, only when the terminal box of the motor is open and the cable is off
  const N = T.concat(BOX, ['N']), IX = {}; N.forEach((n, i) => { IX[n] = i; });

  // full matrix of complex numbers, solved with pivoting
  function solve(Y, I) {
    const n = I.length; for (let k = 0; k < n; k++) { let p = k, m = 0; for (let i = k; i < n; i++) { const a = abs(Y[i][k]); if (a > m) { m = a; p = i; } } if (p !== k) { [Y[p], Y[k]] = [Y[k], Y[p]]; [I[p], I[k]] = [I[k], I[p]]; } const q = inv(Y[k][k]);
      for (let i = k + 1; i < n; i++) { const e = Y[i][k]; if (!e[0] && !e[1]) continue; const f = mul(e, q); for (let j = k + 1; j < n; j++) { const y = Y[k][j]; if (y[0] || y[1]) Y[i][j] = sub(Y[i][j], mul(f, y)); } I[i] = sub(I[i], mul(f, I[k])); } }
    const x = []; for (let i = n - 1; i >= 0; i--) { let s = I[i]; for (let j = i + 1; j < n; j++) { const y = Y[i][j]; if (y[0] || y[1]) s = sub(s, mul(y, x[j])); } x[i] = mul(s, inv(Y[i][i])); } return x;
  }

  function Core(o = {}) {
    const M = { fault: o.fault || '', q1: 1, f2: 1, f3: 1, trip: o.fault === 'block' ? 1 : 0, k: 0, hold: { stop: 0, start: 0 }, set: o.fault === 'set' ? 18 : 21, n: 0, th: 0, t: 0, warp: 1, ev: [], I: [0, 0, 0], hand: 0, box: 0, lock: 0, proved: 0, dirty: true, alarm: 0, hum: 0 };
    const F = f => M.fault === f, WI = 0.005;
    // every part of the circuit: [from, to, ohms at 50 Hz as [r, x] or null = open, ohms for the meter (null = open)]
    function parts() {
      const L = [], w = (a, b, ok = true, r = WI) => L.push([a, b, ok ? [r, 0] : null, ok ? r : null]), z = (a, b, y, r) => L.push([a, b, y, r]);
      w('X1:L1', 'Q1:1'); w('X1:L2', 'Q1:3'); w('X1:L3', 'Q1:5'); w('Q1:1', 'Q1:2', M.q1, 0.003); w('Q1:3', 'Q1:4', M.q1, 0.003); w('Q1:5', 'Q1:6', M.q1, 0.003);
      [1, 3, 5].forEach(i => { w('Q1:' + (i + 1), 'K1:' + i); w('K1:' + i, 'K1:' + (i + 1), (M.k || M.hand) && !(F('pole') && i === 3), C.pole); w('K1:' + (i + 1), 'F1:' + (i + 1), true, C.heat); w('F1:' + (i + 1), 'X1:' + 'UVW'[(i - 1) / 2]); });
      ['U', 'V', 'W'].forEach(p => { w('X1:' + p, 'C:' + p, !(F('core') && p === 'V'), 0.08); w('C:' + p, 'M:' + p, !M.box, 0.001); z('C:' + p, 'X1:PE', [6e9, 0], 6e9); }); // 4 mm², about 18 m (example)
      w('Q1:2', 'F2:1'); w('Q1:4', 'F2:3'); w('F2:1', 'F2:2', M.f2, 0.2); w('F2:3', 'F2:4', M.f2, 0.2); w('F2:2', 'T1:1'); w('F2:4', 'T1:2');
      z('T1:1', 'T1:2', null, F('tpri') ? null : C.rp); z('T1:3', 'T1:4', null, C.rs); w('T1:4', 'X2:0'); w('T1:4', 'X1:PE'); w('T1:3', 'F3:1'); w('F3:1', 'F3:2', M.f3, 1);
      w('F3:2', 'F1:95'); w('F3:2', 'F1:97'); w('F1:95', 'F1:96', !M.trip && !F('nc95'), 0.05); w('F1:97', 'F1:98', M.trip, 0.05); w('F1:96', 'X2:1'); w('X2:1', 'X2:2', !F('float'), 0.6); w('X2:2', 'S1:1');
      w('S1:1', 'S1:2', !M.hold.stop && !F('stop'), F('dirt') ? 480 : 0.05); w('S1:2', 'S2:3'); w('S1:2', 'K1:13'); w('S2:3', 'S2:4', M.hold.start && !F('start'), 0.05); w('K1:13', 'K1:14', (M.k || M.hand) && !F('seal'), 0.05); w('S2:4', 'K1:A1'); w('K1:14', 'K1:A1');
      const zc = M.k && !F('weld') ? pol(C.UC * C.UC / C.hold, Math.acos(C.phd)) : pol(C.UC * C.UC / C.pick, Math.acos(C.ppk)); z('K1:A1', 'K1:A2', F('coil') ? null : F('f3') ? [2, 0] : zc, F('coil') ? null : F('f3') ? 2 : C.Rc);
      w('K1:A2', 'X2:0', !F('a2')); w('K1:A1', 'H1:1'); z('H1:1', 'H1:2', [C.lamp, 0], null); w('H1:2', 'X2:0'); w('F1:98', 'H2:1'); z('H2:1', 'H2:2', [C.lamp, 0], null); w('H2:2', 'X2:0');
      [['U', 'V'], ['V', 'W'], ['W', 'U']].forEach(([a, b]) => z('M:' + a, 'M:' + b, null, F('short') && a === 'U' ? 0.12 : C.Rm)); if (F('short')) z('M:U', 'M:V', [0.12, 0], null);
      const iso = 3 * C.Riso; ['U', 'V', 'W'].forEach(p => { z('M:' + p, 'X1:PE', [F('earth') && p === 'W' ? 1500 : iso, 0], F('earth') && p === 'W' ? 1500 : iso); z('X1:' + p, 'X1:PE', [6e9, 0], 6e9); });
      ['Q1:2', 'Q1:4', 'Q1:6'].forEach(p => z(p, 'X1:PE', [3e9, 0], 3e9)); // cables and wires: example
      return L;
    }
    // Y1 of the motor follows the speed; the negative sequence always sees about the locked rotor
    const y2 = inv(pol(C.Zlr, Math.acos(C.plr))), yr = inv(pol(C.V / S3 / C.I0, Math.acos(C.pf))), a1 = pol(1, 2 * Math.PI / 3), a2 = pol(1, -2 * Math.PI / 3);
    function motor(k) { const s = M.n < 0.85 ? 0 : (M.n - 0.85) / 0.15, y1 = add(sc(y2, 1 - s), sc([yr[0] * k, yr[1]], s)), R = []; for (let i = 0; i < 3; i++) { R[i] = []; for (let j = 0; j < 3; j++) { const d = (j - i + 3) % 3, u = d === 0 ? [1, 0] : d === 1 ? a1 : a2, v = d === 0 ? [1, 0] : d === 1 ? a2 : a1; R[i][j] = sc(add(mul(y1, u), mul(y2, v)), 1 / 3); } } return { Y: R, y1 }; } // more load = more active current, the magnetising part stays
    function network(k) {
      const n = N.length, Y = Array.from({ length: n }, () => Array.from({ length: n }, () => [0, 0])), I = Array.from({ length: n }, () => [0, 0]), g = (a, b, y) => { const i = IX[a], j = IX[b]; Y[i][i] = add(Y[i][i], y); Y[j][j] = add(Y[j][j], y); Y[i][j] = sub(Y[i][j], y); Y[j][i] = sub(Y[j][i], y); };
      M.P = parts(); M.P.forEach(([a, b, z]) => { if (z) g(a, b, inv(z)); });
      // supply: 400 V behind a small impedance, star point only lightly tied to earth (insulated network)
      const ys = inv([0.02, 0.03]), E = [[C.V / S3, 0], pol(C.V / S3, -2 * Math.PI / 3), pol(C.V / S3, 2 * Math.PI / 3)]; ['L1', 'L2', 'L3'].forEach((p, i) => { if (F('l3') && i === 2) return; g('X1:' + p, 'N', ys); I[IX['X1:' + p]] = add(I[IX['X1:' + p]], mul(E[i], ys)); I[IX.N] = sub(I[IX.N], mul(E[i], ys)); }); g('N', 'X1:PE', [1 / 50e3, 0]);
      // transformer with its short-circuit impedance on the 230 V side
      if (!F('tpri')) { const y = [1 / C.zt, 0], q = [[IX['T1:1'], C.n], [IX['T1:2'], -C.n], [IX['T1:3'], -1], [IX['T1:4'], 1]]; q.forEach(([i, a]) => q.forEach(([j, b]) => { Y[i][j] = add(Y[i][j], sc(y, a * b)); })); }
      const m = motor(k), U = ['M:U', 'M:V', 'M:W']; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) Y[IX[U[i]]][IX[U[j]]] = add(Y[IX[U[i]]][IX[U[j]]], m.Y[i][j]);
      for (let i = 0; i < n; i++) Y[i][i] = add(Y[i][i], [1e-10, 0]); Y[IX['X1:PE']][IX['X1:PE']] = add(Y[IX['X1:PE']][IX['X1:PE']], [1e3, 0]); M.Yn = null; M.src = I.map(x => x.slice()); return { Y, I, y1: m.y1 };
    }
    function calc() {
      let k = 1, q, v; for (let i = 0; i < (M.n > 0.95 ? 7 : 1); i++) { q = network(k); v = solve(q.Y, q.I); if (M.n <= 0.95) break; const [a, b, c] = ['M:U', 'M:V', 'M:W'].map(p => v[IX[p]]), v1 = sc(add(a, add(mul(a1, b), mul(a2, c))), 1 / 3), p = 3 * Math.pow(abs(v1), 2) * q.y1[0], w = S3 * C.V * C.I0 * C.pf, r = Math.min(2.2, Math.max(0.5, w / Math.max(p, 1))); if (Math.abs(r - 1) < 0.002) break; if (abs(v1) < 60) break; k *= r; } // the pump wants the same power, so a lost phase means more current in the others
      M.vv = v; M.kk = k; M.I = [2, 4, 6].map((i, j) => abs(sub(v[IX['K1:' + i]], v[IX['F1:' + i]])) / C.heat); M.Iq = [1, 3, 5].map(i => M.q1 ? abs(sub(v[IX['Q1:' + i]], v[IX['Q1:' + (i + 1)]])) / 0.003 : 0); M.I3 = M.f3 ? abs(sub(v[IX['F3:1']], v[IX['F3:2']])) : 0; M.Vc = volt('K1:A1', 'K1:A2'); const mv = ['M:U', 'M:V', 'M:W'].map(p => v[IX[p]]);
      M.v1 = abs(sc(add(mv[0], add(mul(a1, mv[1]), mul(a2, mv[2]))), 1 / 3)); M.v2 = abs(sc(add(mv[0], add(mul(a2, mv[1]), mul(a1, mv[2]))), 1 / 3)); M.dirty = false;
      M.alarm = volt('N', 'X1:PE') > 60 ? 1 : 0; M.h1 = volt('H1:1', 'H1:2') > 150 ? 1 : volt('H1:1', 'H1:2') > 80 ? 0.5 : 0; M.h2 = volt('H2:1', 'H2:2') > 150 ? 1 : 0;
    }
    const volt = (a, b) => abs(sub(M.vv[IX[a]], M.vv[IX[b]]));
    const say = (k, x) => M.ev.push(Object.assign({ k, t: M.t }, x));
    // contacts follow the coil at once; a few rounds until nothing changes
    function settle() { for (let i = 0; i < 8; i++) { calc(); let c = false;
      if (M.f3 && M.I3 > 10 * C.f3) { M.f3 = 0; say('f3'); c = true; } if (M.q1 && Math.max(...M.Iq) > 20 * C.q1) { M.q1 = 0; M.n = 0; say('q1'); c = true; }
      const pull = F('weld') ? 1 : F('coil') || F('f3') ? 0 : M.Vc >= (M.k ? C.off : C.on) * C.UC ? 1 : 0; if (!c && pull !== M.k) { M.k = pull; say(pull ? 'in' : 'out'); c = true; } if (!c) break; }
      M.hum = !M.k && !F('coil') && M.Vc > 60 ? 1 : 0; }
    if (F('weld')) M.k = 1; if (o.run && !M.fault) M.n = 1; settle(); if (F('weld')) M.n = 1; M.ev = [];
    const touch = () => { M.dirty = true; settle(); };
    M.press = (k, on) => { if (M.hold[k] === (on ? 1 : 0)) return; M.hold[k] = on ? 1 : 0; touch(); };
    M.sw = (k, on) => { if ((M.lock || M.box) && k === 'q1' && on) return false; if (M[k] === on) return true; M[k] = on; if (k === 'q1' && on) M.proved = 0; touch(); return true; };
    M.reset = () => { if (!M.trip) return true; if (M.th > 0.72) { say('hot'); return false; } M.trip = 0; touch(); return true; };
    M.setA = a => { M.set = Math.min(25, Math.max(18, a)); };
    M.push = on => { M.hand = on && M.lock ? 1 : 0; touch(); return !!M.hand; }; // contact carrier of K1 pushed in by hand, only when locked
    M.open = on => { M.box = on && M.lock ? 1 : 0; touch(); return !!M.box; }; // cable taken off at the motor
    M.locked = on => { if (on && M.q1) return false; M.lock = on ? 1 : 0; if (!on) { M.proved = 0; M.hand = 0; if (M.box) M.open(0); } return true; };
    // ---- the meter ----
    M.volt = (a, b) => volt(a, b);
    M.live = a => volt(a, 'X1:PE') > 50;
    M.ohm = (a, b) => { if (a === b) return 0; const n = N.length, Y = Array.from({ length: n }, () => Array.from({ length: n }, () => [0, 0])), I = Array.from({ length: n }, () => [0, 0]); parts().forEach(([p, q, , r]) => { if (r === null) return; const i = IX[p], j = IX[q], y = 1 / r; Y[i][i][0] += y; Y[j][j][0] += y; Y[i][j][0] -= y; Y[j][i][0] -= y; }); ['L1', 'L2', 'L3'].forEach((p, i) => { if (F('l3') && i === 2) return; const x = IX['X1:' + p], j = IX.N; Y[x][x][0] += 50; Y[j][j][0] += 50; Y[x][j][0] -= 50; Y[j][x][0] -= 50; });
      const j = IX[b]; for (let i = 0; i < n; i++) Y[i][i][0] += 1e-12; Y[j][j][0] += 1e6; I[IX[a]] = [1, 0]; I[j] = [-1, 0]; const x = solve(Y, I); return Math.max(0, x[IX[a]][0] - x[j][0]); };
    // clamp around the wire at a terminal: the current that leaves or enters there through the wire
    M.amp = a => { const m = /^(Q1|K1):([1-6])$/.exec(a) || /^F1:([246])$/.exec(a) || /^X1:(L1|L2|L3|U|V|W)$/.exec(a); if (!m) { let s = [0, 0], t = 0; M.P.forEach(([p, q, z]) => { if (!z || (p !== a && q !== a)) return; const i = mul(sub(M.vv[IX[p]], M.vv[IX[q]]), inv(z)); t = Math.max(t, abs(i)); }); return t; } const x = m[2] || m[1], i = { L1: 0, L2: 1, L3: 2, U: 0, V: 1, W: 2 }[x]; const j = i === undefined ? (+x - 1) >> 1 : i; return /^(X1:L|Q1)/.test(a) ? M.Iq[j] : M.I[j]; };
    // ---- time ----
    M.step = dt => {
      M.t += dt; const n0 = M.n, on = M.v1 > 0.6 * C.V / S3, turn = on && !F('block') && (M.n > 0.3 || M.v2 < 0.35 * M.v1); M.n = Math.max(0, Math.min(1, M.n + dt * (turn ? 1 / C.tstart : -0.9)));
      if ((n0 < 1 && M.n >= 0.85) || (n0 > 0.85 && M.n < 1)) M.dirty = true; if (M.dirty) settle(); if (n0 < 1 && M.n === 1) say('up'); if (n0 > 0 && !M.n) say('stand');
      const x = M.I.map(i => i / M.set), hi = Math.max(...x), two = Math.min(...x) < 0.2 * hi, tt = trip(hi, two); M.warp = 1;
      if (hi >= 1.1 && !M.trip) { M.warp = tt > 30 ? tt / 14 : 1; M.th += dt * M.warp / tt; if (M.th >= 1) { M.trip = 1; M.th = 1; say('trip'); M.dirty = true; settle(); } }
      else { const w = Math.min(0.75, 0.75 * hi * hi); M.th += (w - M.th) * (1 - Math.exp(-dt / 6)); } // after long running at the setting only a quarter of the cold time is left (manual, page 40)
      M.two = hi > 0.1 && two; M.hi = hi;
    };
    M.run = s => { for (let i = 0; i < s * 20; i++) M.step(0.05); };
    M.good = () => !M.fault && M.k === 1 && M.n === 1 && !M.hold.start;
    // repair: true = this was it
    M.fix = id => { const ok = M.fault && FAULTS[M.fault].fix === id; if (id === 'set') M.set = 21; if (ok) { const f = M.fault; M.fault = ''; if (f === 'weld') M.k = 0; if (f === 'block') M.th = Math.min(M.th, 0.3); M.done = f; } touch(); return ok; };
    return M;
  }
  Object.assign(Core, { C, T, BOX, FAULTS, FIX, LIVE_OK, trip });
  ETO.StartCore = Core;
})();
