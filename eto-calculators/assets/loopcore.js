/* ETO Handbook – 4–20 mA loop simulator, calculation core (no screen, tested by tests/loop.js).
   One pressure loop: power supply 24 V, fuse F5, disconnect terminals X2, cable, junction box J1, two-wire transmitter, back to the analogue input card of a PLC and to the monitoring screen. A loop calibrator and a hand pump with a test gauge are used on it.
   From makers: transmitter Siemens SITRANS P DS III (4 to 20 mA, 10.5 V at the terminals, 3.84 and 20.5 mA out of range, 3.6 / 22.8 mA fault and test currents, modes 2 to 9 of its keys, damping 0 to 100 s), input card Siemens SM 1231 (280 ohm, 27648 = 20 mA),
   calibrator Fluke 707Ex (modes, 1 uA steps, 25 % steps, SpanCheck, ramps 40 s / 15 s / 5 s per step, 24 V loop supply, 700 ohm at 20 mA, 1 Mohm on V, 28 V, fuse inside cannot be replaced), test gauge Fluke 700G27 (20 bar, 0.05 %), pump Fluke 700PTP-1 (40 bar).
   Examples by us: 0 to 10 bar, alarm 3 bar, engine stop 2.5 bar, the pressures, 0 V joined to the hull in the cabinet, cable 1 ohm per core, fuse 63 mA, all faults, 12 ohm and 250 ohm inside the calibrator. */
(function () {
  const C = { U: 24, Rc: 1, Rai: 280, lr: 0, ur: 10, al: 3, stop: 2.5, Imin: 3.6, Imax: 21, F5: 0.063, Vt: 10.5, Rm: 12, Rl: 250, Rv: 1e6, Vsrc: 15, blow: 0.1, Is: [3.6, 4, 12, 20, 22.8], tol: 0.5 };
  const MD = ['SRC', 'SIM', 'A', 'LP', 'V'], TM = [0, 2, 3, 4, 5, 6, 7, 8, 9];
  // measuring points: places in the cabinet (cab) and beside the engine (field). X2 are terminals with a knife: 'c' = side of the cabinet, 'f' = side of the cable
  const S = { cab: ['G+', 'G-', 'F5:1', 'F5:2', 'X2:1c', 'X2:1f', 'X2:2f', 'X2:2c', 'A+', 'A-'], field: ['J1', 'J2', 'T+', 'T-', 'Tt', 'Tb', 'PE'] }, ST = {}; Object.keys(S).forEach(k => S[k].forEach(p => { ST[p] = k; }));
  const NO = { 'G-': 0, 'A-': 0, PE: 0, 'G+': 1, 'F5:1': 1, 'F5:2': 2, 'X2:1c': 3, 'X2:1f': 4, J1: 5, 'T+': 6, Tt: 7, 'T-': 8, Tb: 8, J2: 9, 'X2:2f': 10, 'X2:2c': 11, 'A+': 12 }, N = 13;
  // the answers in groups
  const ANS = {
    sup: { t: 'Supply', a: { lfuse: 'Fuse F5 has blown (old age)', lpsu: 'Supply voltage is too low' } },
    cab: { t: 'Cable and box', a: { lcore1: 'Core 1 (+) is broken', lcore2: 'Core 2 (–) is broken', lshort: 'Short circuit in the box', lwater: 'Water in the box', lres: 'Loose, rusty screw at J1', lrev: 'Plus and minus are swapped' } },
    trm: { t: 'Transmitter', a: { tzero: 'Zero has moved', tspan: 'Span is wrong, zero is right', trange: 'Wrong range is set', tcur: 'Left in test current (mode 8)', terr: 'Sensor is broken', tdamp: 'Damping is much too high' } },
    pip: { t: 'Pipe', a: { pblock: 'The pipe is blocked' } },
    plc: { t: 'Card and PLC', a: { lcard: 'Input card is broken', lscale: 'Wrong range in the PLC program' } },
    ok: { t: 'All good', a: { good: 'Loop is good, pressure is good', plow: 'Loop is good, the pressure is really low' } }
  };
  // hidden problems: say = report of the watch, g = group, p = engine pressure, why = what the readings show
  const F = {
    lfuse: { g: 'sup', p: 4.5, say: 'The screen says SENSOR FAULT, 0 mA.', why: '24 V before F5, 0 V after it. The new fuse stays whole: the old one was only old.' },
    lpsu: { g: 'sup', p: 8.2, say: 'At full load the pressure is 8 bar, but the screen stays lower.', why: 'Only 14 V from the supply. Minus the drop in the loop, less than 10.5 V are left for the transmitter. It cannot make more than about 12 mA.' },
    lcore1: { g: 'cab', p: 4.5, say: 'SENSOR FAULT, 0 mA, since the work in the bilge.', why: '24 V at X2:1 on the cable side, 0 V from J1:1 to earth. Core 1 is broken between them.' },
    lcore2: { g: 'cab', p: 4.5, say: 'SENSOR FAULT. The electrician changed the fuse, no help.', why: 'To earth there are 24 V on both sides of the transmitter. The way back through core 2 is broken.' },
    lshort: { g: 'cab', p: 4.5, say: 'SENSOR FAULT, 0 mA, after washing the engine.', why: 'Every new fuse blows at once. With both knives open the transmitter side takes far more than 20 mA from the calibrator: J1:1 and J1:2 touch each other.' },
    lwater: { g: 'cab', p: 4.5, say: 'The screen shows much more than the gauge on the pipe.', why: 'The test socket of the transmitter shows the right current, but at X2:2 there are almost 4 mA more. Water in the box lets current pass beside the transmitter.' },
    lres: { g: 'cab', p: 8.2, say: 'Good at low load. At 8 bar the screen stays lower.', why: '24 V at J1:1, but several volts are lost to T+. The rusty screw is a resistor: the transmitter has too little voltage for more current.' },
    lrev: { g: 'cab', p: 4.5, say: 'New transmitter fitted. Now SENSOR FAULT, 0 mA.', why: 'Red on T+, black on T–: −24 V. The wires are swapped, a two-wire transmitter then takes no current.' },
    tzero: { g: 'trm', p: 4.5, say: 'The screen is always a little too high, by the same value.', why: 'At 0 bar the transmitter already shows +0.45 bar. At every point the same error: zero. Set it with mode 7.' },
    tspan: { g: 'trm', p: 6.5, say: 'Low pressure is right, high pressure is wrong.', why: '0 bar is right, at 10 bar the current is too low. The error grows with the pressure: span.' },
    trange: { g: 'trm', p: 4.5, say: 'Transmitter changed for a spare one. The screen shows too little.', why: 'Its display shows the right pressure, but only 8.5 mA at 4.5 bar: it is set to 0 to 16 bar. The PLC expects 0 to 10.' },
    tcur: { g: 'trm', p: 4.5, say: 'After the yearly test the value does not move any more.', why: 'The transmitter shows mode 8: it still gives a fixed test current. Press M to leave it.' },
    terr: { g: 'trm', p: 4.5, say: 'SENSOR FAULT, the current is too high.', why: '22.8 mA and ERROR on the display: the transmitter found a fault in itself.' },
    tdamp: { g: 'trm', p: 4.5, say: 'The screen follows the pressure very late.', why: 'Mode 4 shows a damping of 60 s. The value needs minutes to follow, an alarm would come far too late.' },
    pblock: { g: 'pip', p: 4.5, say: 'The value has not moved for days. The gauge on the pipe moves.', why: 'With the pump the transmitter and the loop are right. With the valve open again the pressure does not come: dirt in the pipe.' },
    lcard: { g: 'plc', p: 4.5, say: 'SENSOR FAULT, 0 mA. The transmitter has a display and it is dark.', why: 'The calibrator across the input (mA) shows the right loop current. Without it no current flows: the input of the card is open.' },
    lscale: { g: 'plc', p: 4.5, say: 'After a new PLC program the screen shows far too much.', why: 'Transmitter and current are right, only the screen is wrong, by the factor 1.6. The program thinks that 20 mA are 16 bar.' },
    good: { g: 'ok', p: 4.5, say: 'Yearly check. Is this loop good?', why: '0, 50 and 100 % are right within 0.5 %. Nothing to repair.' },
    plow: { g: 'ok', p: 2.75, say: 'Low pressure alarm. The watch thinks that the transmitter is wrong.', why: 'The gauge on the pipe shows the same, and with the pump every point is right. Believe the alarm: the oil pressure is low.' }
  };

  // solves the network: G u = I
  function lin(G, I) { const n = G.length, A = G.map((r, i) => [...r, I[i]]); for (let i = 0; i < n; i++) { let k = i; for (let j = i + 1; j < n; j++) if (Math.abs(A[j][i]) > Math.abs(A[k][i])) k = j; [A[i], A[k]] = [A[k], A[i]]; for (let j = i + 1; j < n; j++) { const f = A[j][i] / A[i][i]; if (f) for (let c = i; c <= n; c++) A[j][c] -= f * A[i][c]; } } const x = Array(n).fill(0); for (let i = n - 1; i >= 0; i--) { let s = A[i][n]; for (let j = i + 1; j < n; j++) s -= A[i][j] * x[j]; x[i] = s / A[i][i]; } return x; }

  function make(o) {
    const f = o.fault || '', q = F[f] || {}, M = { C, f, st: o.s || 'cab', base: o.p === undefined ? q.p === undefined ? 4.5 : q.p : o.p, t: 0, p0: 0, eng: 1, blk: 0, k1: 1, k2: 1, f5: f === 'lfuse' ? 0 : 1, on: 0, md: 2, cal: 1, set: 4, sp: 0, rm: 0, rt: 0, r: '', b: '', va: 1, vv: 0, pu: 0, pg: 0, rel: 1, tg: null, ph: 0, sq: 0, pl: 0, lr: 0, ur: f === 'trange' ? 16 : 10, z: f === 'tzero' ? 0.45 : 0, gn: f === 'tspan' ? 0.94 : 1, dm: f === 'tdamp' ? 60 : 0, cur: f === 'tcur' ? 12 : 0, err: f === 'terr' ? 1 : 0, fc: 22.8, tm: f === 'tcur' ? 8 : 0, tk: 0, pm: 0, blown: 0, N: [], bad: [], ev: [], seen: {}, sT: 0, sk: '' };
    if (o.z !== undefined) M.z = o.z; if (o.gn !== undefined) M.gn = o.gn; if (o.st) Object.assign(M, o.st);
    M.zc = 0; M.pl = M.p0 = M.base; if (f === 'pblock') M.pl = 5.6;
    const raw = () => M.pl * M.gn + M.z - M.zc; M.pm = raw();
    const want = () => M.err ? M.fc : M.cur ? M.cur : Math.max(3.84, Math.min(20.5, 4 + 16 * (M.pm - M.lr) / (M.ur - M.lr))); // the current the transmitter wants to make
    M.want = want;
    // ---- the electric circuit ----
    function net(sinks) {
      const G = Array.from({ length: N }, () => Array(N).fill(0)), I = Array(N).fill(0), R = (a, b, r) => { const g = 1 / r; G[a][a] += g; G[b][b] += g; G[a][b] -= g; G[b][a] -= g; }, W = 0.02, OP = 1e10; for (let i = 0; i < N; i++) G[i][i] += 1e-10; G[0][0] += 1e6;
      R(1, 0, 0.1); I[1] += (f === 'lpsu' ? 14 : C.U) / 0.1; I[0] -= (f === 'lpsu' ? 14 : C.U) / 0.1; R(1, 2, M.f5 ? 0.5 : OP); R(2, 3, W); R(3, 4, M.k1 ? W : OP); R(4, 5, f === 'lcore1' ? OP : C.Rc); R(9, 10, f === 'lcore2' ? OP : C.Rc); R(10, 11, M.k2 ? W : OP); R(11, 12, W); R(12, 0, f === 'lcard' ? OP : C.Rai);
      const rv = f === 'lrev'; R(5, rv ? 8 : 6, f === 'lres' ? 600 : W); R(rv ? 6 : 8, 9, W); if (f === 'lwater') R(5, 9, 6000); if (f === 'lshort') R(5, 9, 0.5); const it = sinks[0].I, m = M.on && M.r && M.b && M.r !== M.b ? MD[M.md] : '', a = NO[M.r], b = NO[M.b], sock = m === 'A' && M.cal && a + b === 15 && a !== b && (a === 7 || b === 7);
      R(6, 7, it > 0 || rv ? OP : 2e4); R(7, 8, sock ? OP : it > 0 ? 0.7 / it : rv ? OP : 1e3); // body of the transmitter without power; diode behind the test socket
      if (m && a !== b) { if (m === 'V') R(a, b, C.Rv); else if (m === 'A') R(a, b, M.cal ? C.Rm : OP); else if (m === 'LP') { R(a, b, C.Rl); I[a] += C.U / C.Rl; I[b] -= C.U / C.Rl; } else R(a, b, 1e8); }
      sinks.forEach(s => { I[s.a] -= s.I; I[s.b] += s.I; }); return lin(G, I);
    }
    function solve() {
      const m = M.on && M.r && M.b && NO[M.r] !== NO[M.b] ? MD[M.md] : '', a = NO[M.r], b = NO[M.b], w = want() / 1000, K = [{ a: 6, b: 7, I: w, w, V: C.Vt - 0.7, lo: 0.0035 }]; if (m === 'SIM') K.push({ a, b, I: M.set / 1000, w: M.set / 1000, V: 3 }); if (m === 'SRC') K.push({ a: b, b: a, I: M.set / 1000, w: M.set / 1000, V: -C.Vsrc });
      for (let n = 0; n < (K.length > 1 ? 7 : 3); n++) K.forEach((s, i) => { const T = x => K.map((q, j) => j === i ? Object.assign({}, q, { I: x }) : q), u0 = net(T(1e-9)), v0 = u0[s.a] - u0[s.b], x = Math.max(s.I, 0.004), u1 = net(T(x)), v1 = u1[s.a] - u1[s.b], r = Math.max(1e-3, (v0 - v1) / x); let c = Math.min(s.w, (v0 - s.V) / r); if (!(c > 0) || (s.lo && c < s.lo)) c = 0; s.I = c; });
      const u = net(K), V = (p, q) => u[NO[p]] - u[NO[q]], ai = f === 'lcard' ? 0 : u[12] / C.Rai; let d = 0; if (m === 'V') d = V(M.r, M.b); else if (m === 'A') d = M.cal ? V(M.r, M.b) / C.Rm : 0; else if (m === 'LP') d = (C.U - V(M.r, M.b)) / C.Rl; else if (m) d = K[1].I; else if (M.on && MD[M.md] === 'V') d = 0;
      return { u, it: K[0].I, ai, d, m, i5: (u[1] - u[2]) * (M.f5 ? 2 : 0) };
    }
    function calc() { let s = solve(); if (s.m === 'A' && M.cal && Math.abs(s.d) > C.blow) { M.cal = 0; M.bad.push('cal'); M.ev.push(['cal', 'Too much current through the calibrator. Its fuse has blown, and the user cannot change it: the instrument must go to the maker. In mA mode it is almost a wire. Never across a supply.']); s = solve(); } if (M.f5 && Math.abs(s.i5) > C.F5) { M.f5 = 0; M.blown++; M.ev.push(['f5', M.blown > 1 || f === 'lshort' ? 'F5 blows again at once. There is a short circuit behind it.' : 'F5 has blown: more than 63 mA.']); s = solve(); } M.s = s; const mA = s.ai * 1000; M.mA = mA; M.scr = mA < C.Imin + 0.05 ? { st: 'low', v: null } : mA > C.Imax ? { st: 'high', v: null } : { st: 'ok', v: (mA - 4) / 16 * (f === 'lscale' ? 16 : 10) }; return s; }
    M.V = (p, q) => { const s = M.s || calc(); return s.u[NO[p]] - s.u[NO[q]]; };
    // ---- the calibrator ----
    const pct = mA => ((mA - 4) / 16 * 100).toFixed(1);
    M.read = () => { const m = MD[M.md], s = M.s || calc(); if (!M.on) return { off: 1, tx: '', u: '', m }; if (m === 'V') { const v = s.m ? s.d : 0; return { m, u: 'V', tx: Math.abs(v) > 28 ? 'OL' : v.toFixed(3), v, id: !s.m }; } if (m === 'SRC' || m === 'SIM') { const ok = s.m && s.d > M.set / 1000 - 1e-5; return { m, u: 'mA', tx: M.set.toFixed(3), pc: pct(M.set), v: M.set, i: s.d * 1000, fl: !ok, sp: M.sp, rm: M.rm, id: !s.m }; } const v = s.m ? s.d * 1000 : 0; return { m, u: 'mA', tx: !M.cal && m === 'A' ? '0.000' : Math.abs(v) > 24 ? 'OL' : v.toFixed(3), pc: Math.abs(v) > 24 ? '' : pct(v), v, id: !s.m }; };
    M.power = () => { M.on = M.on ? 0 : 1; M.rm = M.sp = 0; };
    M.mode = () => { if (!M.on) return; M.md = (M.md + 1) % 5; M.rm = M.sp = 0; if (M.md < 2) M.set = 4; };
    M.out = v => { M.set = Math.round(Math.max(0, Math.min(24, v)) * 1000) / 1000; };
    M.knob = d => { if (M.on && M.md < 2) { M.rm = M.sp = 0; M.out(M.set + d); } };
    M.q25 = () => { if (!M.on || M.md > 1) return; M.rm = M.sp = 0; const k = Math.round((M.set - 4) / 4 * 1000) / 1000; if (k >= 4) M.dn = 1; if (k <= 0) M.dn = 0; M.out(4 + 4 * Math.max(0, Math.min(4, M.dn ? Math.ceil(k) - 1 : Math.floor(k) + 1))); };
    M.span = () => { if (!M.on || M.md > 1) return; M.rm = 0; M.out(M.sp && M.set === 4 ? 20 : 4); M.sp = 1; };
    M.ramp = () => { if (!M.on || M.md > 1) return; M.sp = 0; M.rm = (M.rm + 1) % 4; M.rt = 0; };
    // ---- probes, knives, fuse ----
    M.lift = () => { M.r = M.b = ''; };
    M.place = p => { if (p !== M.st) { M.st = p; M.lift(); } };
    M.probe = (w, p) => { if (p && ST[p] !== M.st) M.place(ST[p]); if (p && M[w === 'r' ? 'b' : 'r'] === p) M[w === 'r' ? 'b' : 'r'] = ''; M[w] = p; calc(); };
    M.swap = () => { [M.r, M.b] = [M.b, M.r]; calc(); };
    M.knife = i => { M['k' + i] = M['k' + i] ? 0 : 1; calc(); };
    M.fuse = () => { if (M.f5) return false; M.f5 = 1; M.seen.fus = 1; M.ev.push(['info', 'New fuse 63 mA in F5.']); calc(); return true; };
    M.block = () => { M.blk = M.blk ? 0 : 1; };
    // ---- valves and pump ----
    M.iso = () => { if (!M.va && M.vv && M.pu) { M.bad.push('oil'); M.ev.push(['spray', 'Oil runs into the pump and the test gauge. First take the pump off and close the vent.']); } else if (!M.va && M.vv) { M.bad.push('spray'); M.ev.push(['spray', 'Hot oil sprays out of the open vent! First close the vent, then open the valve.']); } M.va = M.va ? 0 : 1; };
    M.vent = () => { if (!M.vv && M.va) { M.bad.push('spray'); M.ev.push(['spray', 'Hot oil sprays out! First close the valve to the engine, then open the vent.']); } if (M.vv && M.pu) { M.ev.push(['info', 'The pump sits on the vent. Take the pump off first.']); return; } M.vv = M.vv ? 0 : 1; };
    M.pumpOn = () => { if (M.pu) { if (M.pg > 0.15) { M.bad.push('hose'); M.ev.push(['spray', 'The hose jumps off under pressure. Always release first.']); } M.pu = 0; M.pg = 0; M.rel = 1; M.tg = null; return; } if (M.va) { M.ev.push(['info', 'First close the valve to the engine.']); return; } if (!M.vv) { M.ev.push(['info', 'First open the vent. The pump is connected there.']); return; } M.pu = 1; M.pg = 0; M.rel = 1; };
    const pok = () => { if (!M.pu) M.ev.push(['info', 'First connect the pump.']); return M.pu; };
    M.up = () => { if (!pok()) return; const s = Math.floor((M.tg === null ? M.pg : M.tg) / 2.5 + 0.02) + 1; M.rel = 0; M.tg = Math.min(12.5, s * 2.5); };
    M.down = () => { if (!pok()) return; const s = Math.ceil((M.tg === null ? M.pg : M.tg) / 2.5 - 0.02) - 1; if (s <= 0) return M.free(); M.tg = s * 2.5; };
    M.fine = d => { if (!pok()) return; M.tg = null; if (M.rel) M.rel = 0; M.pg = Math.max(0, Math.min(13, M.pg + d)); };
    M.free = () => { if (!pok()) return; M.tg = 0; M.rel = 1; };
    M.gauge = () => (M.pu ? M.pg : 0); // test gauge on the pump
    // ---- keys of the transmitter ----
    M.key = k => { // m, u, d, b (up and down together)
      const lim = v => Math.max(-0.16, Math.min(16, Math.round(v * 100) / 100)); M.tk = 0; if (!M.s || !(M.s.it > 0)) { M.ev.push(['info', 'The transmitter is dark. Without current its keys do nothing.']); return; } M.seen.tk = 1;
      if (k === 'm') { if (M.tm === 8 && M.cur) M.cur = 0; M.tm = TM[(TM.indexOf(M.tm) + 1) % TM.length]; return; } const s = k === 'u' ? 1 : -1, b = k === 'b', w = M.ur - M.lr; M.set2 = 1;
      if (M.tm === 2) { if (b) { if (M.pm < M.ur - 0.16) { M.lr = M.pm; } } else { const I = 4 + 16 * (M.pm - M.lr) / w + s * 0.02, x = (I - 4) / 16; if (x < 0.98) M.lr = (M.pm - x * M.ur) / (1 - x); } }
      else if (M.tm === 3) { if (b) { if (M.pm - M.lr >= 0.16) M.ur = M.pm; else M.ev.push(['info', 'Not possible: first put the full pressure on the transmitter.']); } else { const x = (16 * (M.pm - M.lr) / w + s * 0.02) / 16; if (x > 0.02) M.ur = M.lr + (M.pm - M.lr) / x; } }
      else if (M.tm === 4) M.dm = b ? 0 : Math.max(0, Math.min(100, M.dm + s * (M.dm >= 10 ? 5 : 1))); else if (M.tm === 5) M.lr = b ? 0 : lim(M.lr + s * 0.1); else if (M.tm === 6) M.ur = b ? 16 : Math.max(M.lr + 0.16, lim(M.ur + s * 0.5));
      else if (M.tm === 7) { if (b) { if (Math.abs(raw()) > 1.5) M.bad.push('zero'), M.ev.push(['info', `The zero was set while ${M.pl.toFixed(1)} bar were on the transmitter. Now every value is wrong! Take the pressure away and do it again.`]); M.zc += raw(); M.pm = 0; } else M.zc -= s * 0.005; } else if (M.tm === 8) { if (b) M.cur = M.cur || 12; else if (M.cur) M.cur = C.Is[Math.max(0, Math.min(4, C.Is.indexOf(M.cur) + s))]; } else if (M.tm === 9) M.fc = s > 0 ? 22.8 : 3.6; calc();
    };
    // what the display of the transmitter shows: value, unit, mode
    M.disp = () => { const s = M.s || calc(), I = Math.max(0, s.it * 1000); if (!(s.it > 0)) return { off: 1, tx: '', u: '', md: '' }; if (M.err) return { tx: 'Error', u: '', md: '' }; const n = (v, u, d) => ({ tx: v.toFixed(d), u, md: String(M.tm).padStart(2, '0') }); switch (M.tm) { case 2: case 3: return n(I, 'mA', 2); case 4: return n(M.dm, 's', 1); case 5: return n(M.lr, 'bar', 2); case 6: return n(M.ur, 'bar', 2); case 7: return n(M.pm, 'bar', 3); case 8: return M.cur ? Object.assign(n(M.cur, 'mA', 1), { cur: 1 }) : { tx: 'Cur', u: 'oFF', md: '08' }; case 9: return n(M.fc, 'mA', 1); default: return Object.assign(n(M.pm, 'bar', 2), { md: '', bar: Math.max(0, Math.min(1, (M.pm - M.lr) / (M.ur - M.lr))) }); } };
    // ---- time ----
    M.step = dt => {
      M.t += dt; M.p0 = M.eng ? M.base + 0.1 * Math.sin(M.t / 7) + 0.03 * Math.sin(M.t / 1.7) : 0;
      if (M.rm) { M.rt += dt; const T = [0, 40, 15, 40][M.rm], x = M.rt % T / T * 2, y = x < 1 ? x : 2 - x; if (M.rm === 3) { const n = Math.floor(M.rt / 5) % 8; M.out(4 + 4 * (n > 4 ? 8 - n : n)); } else M.out(4 + 16 * y); }
      // pump: strokes up to the wanted pressure, then the fine knob
      if (M.pu && M.tg !== null) { const d = M.tg - M.pg; if (d > 0.35) { M.ph += dt / 0.42; if (M.ph >= 1) { M.ph = 0; M.pg += Math.min(1.1, d - 0.12); M.ev.push(['stroke']); } } else if (d < -0.25) M.pg += Math.max(d, -Math.min(9, 1.4 - d * 1.6) * dt); else { M.pg += d * Math.min(1, dt * 5); if (Math.abs(d) < 0.0015) { M.pg = M.tg; M.tg = null; } } } if (M.tg === null || M.tg <= M.pg + 0.35) M.ph = Math.max(0, M.ph - dt * 3); M.sq = M.ph < 0.5 ? M.ph * 2 : 2 - M.ph * 2;
      const to = M.vv ? (M.pu ? M.pg : M.va && f !== 'pblock' ? M.p0 * 0.3 : 0) : M.va ? (f === 'pblock' ? M.pl : M.p0) : M.pl; M.pl += (to - M.pl) * Math.min(1, dt * 5);
      M.pm += (raw() - M.pm) * (M.dm ? 1 - Math.exp(-dt / M.dm) : 1); const w0 = M.scr && M.scr.v; calc();
      // alarm and engine stop
      const v = M.scr; M.al = v.st !== 'ok' ? 'fault' : v.v < C.al ? 'low' : ''; if (v.st === 'ok' && v.v < C.stop && !M.blk && M.eng) { M.sT += dt; if (M.sT > 1.5) { M.sT = 0; M.eng = 0; M.te = 0; M.blk = 1; M.bad.push('stop'); M.ev.push(['stop', 'The engine has stopped! The PLC saw a low oil pressure and nobody had blocked the stop. (It is blocked now and the engine starts again.)']); } } else M.sT = 0; if (!M.eng) { M.te += dt; if (M.te > 5) M.eng = 1; }
      // a steady point with the pump or with the open vent goes into the calibration table
      if (M.vv && !M.va) { const k = [Math.round(M.gauge() * 20), M.lr.toFixed(2), M.ur.toFixed(2), M.zc.toFixed(2), M.k1, M.k2, M.f5, M.cur, M.r, M.b, M.md, M.on].join(); if (k !== M.sk || Math.abs(M.pl - M.gauge()) > 0.01 || M.tg !== null) { M.sk = k; M.st0 = 0; } else { M.st0 += dt; if (M.st0 > 0.7 && M.lk !== k) { M.lk = k; const g = M.gauge(), s = M.s, A = s.m === 'A' && s.d ? s.d * 1000 : null; if (g < 10.6) { const L = M.N[M.N.length - 1]; if (!(L && L.k === 'c' && Math.abs(L.p - g) < 0.03 && L.h === k.split(',').slice(1, 8).join() && (L.A !== null || A === null))) M.N.push({ k: 'c', p: g, d: M.pm, A, s: v.v, st: v.st, e: v.v === null ? null : (v.v - g) / 10 * 100, h: k.split(',').slice(1, 8).join(), pu: M.pu }); else if (L) { L.A = A === null ? L.A : A; } } } } } else { M.sk = ''; M.lk = ''; }
    };
    // writes a steady reading of the calibrator down
    M.log = () => { const d = M.read(); if (d.off || d.id || !M.r || !M.b) return; const L = M.N[M.N.length - 1], e = { k: 'e', m: d.m, r: M.r, b: M.b, tx: d.tx, u: d.u, v: d.v, fl: d.fl ? 1 : 0, scr: M.scr.v, sst: M.scr.st, k1: M.k1, k2: M.k2 }; if (L && L.k === 'e' && ['m', 'r', 'b', 'k1', 'k2', 'fl'].every(k => L[k] === e[k])) { Object.assign(L, e); return; } M.N.push(e); };
    // what a careful technician would still have to do before the answer
    const V = (...p) => () => M.N.some(q => q.m === 'V' && p.some(x => q.r === x || q.b === x)), I = () => M.N.some(q => (q.m === 'A' || q.m === 'LP') && (q.v > 1 || q.tx === 'OL')) || M.N.some(q => q.k === 'c' && q.A > 1), R = (a, b) => () => M.N.some(q => q.k === 'c' && q.p >= a - 0.1 && q.p <= b + 0.1), any = (...x) => () => x.some(q => q());
    const NEED = { lfuse: [['the voltage before and after F5', any(V('F5:2', 'X2:1c'), () => M.seen.fus)]], lpsu: [['the supply voltage', V('G+', 'F5:1', 'F5:2', 'X2:1c', 'X2:1f', 'J1')]], lcore1: [['the voltage in the box J1', V('J1', 'T+')]], lcore2: [['the voltage at J1:2 or T–', V('J2', 'T-', 'Tb', 'X2:2f')]], lshort: [['F5 with a new fuse, or the cable with the calibrator', any(() => M.seen.fus, () => M.N.some(q => q.m === 'LP' && q.tx === 'OL'), V('J1', 'T+'))]], lwater: [['the current at the test socket of the transmitter', () => M.N.some(q => q.m === 'A' && (q.r === 'Tt' || q.b === 'Tt'))]], lres: [['the voltage at the transmitter', V('T+', 'J1')]], lrev: [['the voltage at the transmitter', V('T+', 'T-')]], tzero: [['0 bar at the transmitter', R(0, 0.3)]], tspan: [['0 bar', R(0, 0.3)], ['a high pressure with the pump', R(7.5, 10.5)]], trange: [['the current of the loop', I]], pblock: [['the transmitter with the pump', R(2.4, 10.5)]], lcard: [['the current at the input card', any(I, () => M.N.some(q => q.m === 'SRC'))]], lscale: [['the current of the loop', I]], good: [['0 %', R(0, 0.3)], ['50 %', R(2.4, 7.6)], ['100 %', R(9.9, 10.5)]], plow: [['the transmitter with the pump', R(2.4, 10.5)]] };
    M.miss = () => (NEED[f] || []).filter(q => !q[1]()).map(q => q[0]);
    // not put back
    M.left = () => [[!M.k1 || !M.k2, 'a knife of X2 is open'], [M.pu, 'the pump is still connected'], [M.vv && !M.pu, 'the vent is open'], [!M.va, 'the valve to the engine is closed'], [M.blk && /^(good|plow)$/.test(f), 'the engine stop is still blocked']].filter(q => q[0]).map(q => q[1]);
    calc(); M.calc = calc; return M;
  }
  ETO.LoopCore = Object.assign(make, { C, MD, TM, S, ST, F, ANS, NO });
})();
