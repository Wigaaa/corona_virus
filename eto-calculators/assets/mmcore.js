/* ETO Handbook – multimeter and insulation tester simulator, calculation core (no screen, tested by tests/mm.js).
   Four test places: motor (terminal board), panel (starter cabinet, 400 V 50 Hz insulated network, 230 V control circuit), cable (three cores), parts (loose parts and a 24 V lamp circuit). Every reading comes from solving the circuit with the instrument connected.
   From makers: multimeter Fluke 87V (10 Mohm and less than 100 pF on V, ranges, burden: 0.03 V/A, 1.8 mV/mA, 100 uV/uA, fuses 11 A and 440 mA), insulation tester Fluke 1507 (V input 3 Mohm, ohm with more than 200 mA, 50 to 1000 V, +20 % -0 %, 1 mA, blocked above 30 V, over 2 V on ohm, display ranges, PI and DAR, Err above 5000 Mohm), load adapter 3000 ohm (Fluke TL225), motor ABB M3AA 160MLA 4, 11 kW, 400 V delta (winding from three test readings), coil Siemens 3RT2024 (77 VA closing, 9.8 VA holding), insulation limits, test voltage and correction to 40 C: WEG manual 50033244.
   Examples by us: insulation values, faults, cable, loose parts, resistance of the test leads (0.2 ohm), capacitance of the network. */
(function () {
  const cx = { a: (x, y) => [x[0] + y[0], x[1] + y[1]], m: (x, y) => [x[0] * y[0] - x[1] * y[1], x[0] * y[1] + x[1] * y[0]], i: x => { const d = x[0] * x[0] + x[1] * x[1]; return [x[0] / d, -x[1] / d]; } }, pol = (z, d) => [z * Math.cos(d), z * Math.sin(d)], abs = z => Math.hypot(z[0], z[1]), W = 2 * Math.PI * 50, D = Math.PI / 180;
  const C = { Rw: 0.5718 * 1.5, Rl: 0.2, Zin: 1e7, Zt: 3e6, load: 3000, Rc: 230 * 230 / 77 * 0.82, Zp: pol(230 * 230 / 77, Math.acos(0.82)), Zh: pol(230 * 230 / 9.8, Math.acos(0.25)), lamp: 115, core: 7.41 * 0.06, pt: 107.8, heat: 105.8, cap: 4e-6, kIR: 2.7, IRn: 0.7 };
  const S = { motor: ['U1', 'V1', 'W1', 'W2', 'U2', 'V2', 'PE'], panel: ['X1:L1', 'X1:L2', 'X1:L3', 'X1:PE', 'Q1:2', 'Q1:4', 'Q1:6', 'T1:1', 'T1:2', 'T1:3', 'T1:4', 'F3:1', 'F3:2', 'F1:95', 'F1:96', 'X2:1', 'X2:2', 'K1:13', 'K1:A1', 'K1:A2'], cable: ['A1', 'A2', 'A3', 'AE', 'B1', 'B2', 'B3', 'BE'], parts: ['Fa', 'Fb', 'Da', 'Dk', 'Ka', 'Kb', 'Ha', 'Hb', 'He', 'Ca', 'Cb', 'Pa', 'Pb', 'S+', 'La', 'S0'] };
  const ST = {}; Object.keys(S).forEach(k => S[k].forEach(p => { ST[p] = k; }));
  // answers of each place
  const ANS = {
    motor: { ok: 'Good: it may run', open: 'A winding is broken', turn: 'Turns of a winding are short-circuited', earth: 'Winding has a fault to earth', damp: 'Insulation too low: clean and dry it', pair: 'Fault between two windings', live: 'Not dead: stop, find the supply' },
    panel: { ok: 'Everything is good', phase: 'A phase of the supply is missing', trafo: 'Transformer T1 is broken', fuse: 'Contact in breaker F3 is broken', relay: 'Contact 95–96 of F1 is open', coil: 'Coil of K1 is broken', net: 'A phase of the network has an earth fault' },
    cable: { ok: 'Good: it may be connected', open: 'A core is broken', touch: 'Two cores touch each other', earth: 'A core has a fault to earth', ghost: 'Good. The voltage is only coupled in', back: 'Real voltage from another place: stop' },
    parts: { ok: 'All parts are good', F: 'The fuse', D: 'The diode', K: 'The contactor coil', H: 'The heater', C: 'The capacitor', P: 'The Pt100 sensor' }
  };
  const V3 = ['U', 'V', 'W'], L3 = ['L1', 'L2', 'L3'], VC = [2, 4, 6];
  const FAULTS = {
    mgood: { s: 'motor', a: 'ok', say: 'The motor was overhauled. May we connect it?', t: 'The motor is good', why: 'Three equal windings, insulation above 5 MΩ after the correction, also between the windings.' },
    mopen: { s: 'motor', a: 'open', say: 'The motor hums and does not start.', t: n => `Winding ${V3[n]} is broken`, why: n => `${V3[n]}1 to ${V3[n]}2 shows OL or >20 kΩ. The other two have 0.86 Ω.` },
    mturn: { s: 'motor', a: 'turn', say: 'The motor gets hot and takes unequal currents.', t: n => `Short-circuited turns in winding ${V3[n]}`, why: n => `${V3[n]}1 to ${V3[n]}2 has only 0.70 Ω, the other two have 0.86 Ω. Insulation to earth can still be good.` },
    mearth: { s: 'motor', a: 'earth', say: 'Insulation alarm when this motor runs.', t: n => `Winding ${V3[n]} touches the frame`, why: n => `${V3[n]} to PE has only 0.02 MΩ. With the links on, all three windings show it. Take the links off to find the one.` },
    mcrack: { s: 'motor', a: 'earth', say: 'Insulation alarm, but the last man measured 100 MΩ.', t: n => `Winding ${V3[n]} breaks down at high voltage`, why: 'With 100 V the reading is good. With 500 V the spark jumps over the crack and only 0.05 MΩ are left. That is why you test with 500 V.' },
    mdamp: { s: 'motor', a: 'damp', say: 'The motor stood in the bilge area for months.', t: 'The windings are damp', why: 'About 1.5 MΩ after one minute, and it hardly rises: PI near 1. All windings are the same, so it is not one bad place.' },
    mcold: { s: 'motor', a: 'damp', temp: 15, say: 'A spare motor from the cold store. Can we use it?', t: 'Too low when corrected to 40 °C', why: '12 MΩ looks good. But the winding has 15 °C. At 40 °C it is 12 × 0.177 = 2.1 MΩ, below 5 MΩ.' },
    mhot: { s: 'motor', a: 'ok', temp: 50, say: 'Just stopped. The last man read 4 MΩ and wants to scrap it.', t: 'Usable when corrected to 40 °C', why: '4 MΩ at 50 °C is 4 × 2 = 8 MΩ at 40 °C. Above 5 MΩ it may run. Measure again soon.' },
    mpair: { s: 'motor', a: 'pair', say: 'The breaker trips when the motor starts.', t: n => `Windings ${V3[n]} and ${V3[(n + 1) % 3]} touch through bad insulation`, why: n => `Each winding is good to earth. Between ${V3[n]} and ${V3[(n + 1) % 3]} there are only 0.03 MΩ. You see it only with the links off.` },
    mlive: { s: 'motor', a: 'live', say: 'The breaker is off and locked. You can start.', t: 'One phase is still live', why: 'The wrong breaker was opened, and one pole of the contactor is welded. Between the terminals there are 0 V, because all windings hang on the same phase. Each terminal to PE shows about 230 V. That is why you also measure to PE.' },
    pgood: { s: 'panel', a: 'ok', say: 'The pump runs. Please check the panel.', t: 'The panel is good', why: '400 V between the phases, 230 V behind the transformer and on the coil.' },
    pphase: { s: 'panel', a: 'phase', say: 'The pump hums and does not turn.', t: 'Phase L3 is missing', why: 'L1 to L2 has 400 V, but L3 to the others only about 230 V. This is not a real supply: the dead wire takes a voltage from its surroundings.' },
    ptrafo: { s: 'panel', a: 'trafo', say: 'Pump dead, no click.', t: 'Input winding of T1 is broken', why: '400 V on T1:1 to T1:2, but 0 V on T1:3 to T1:4. Switched off, the input winding shows OL.' },
    pfuse: { s: 'panel', a: 'fuse', say: 'Pump dead, no click.', t: 'F3 is closed but does not conduct', why: 'While START is pressed, 230 V stand across F3:1 and F3:2. Over a good closed contact there is no voltage.' },
    prelay: { s: 'panel', a: 'relay', say: 'Pump dead, no click.', t: 'Contact 95–96 of the overload relay is open', why: 'While START is pressed, 230 V stand across 95 and 96. Before that, the free wire shows only a little voltage.' },
    pcoil: { s: 'panel', a: 'coil', say: 'Pump dead, no click.', t: 'Coil of K1 is broken', why: 'While START is pressed, 230 V stand on A1 and A2 and nothing happens. Switched off, the coil shows OL.' },
    pearth: { s: 'panel', a: 'net', say: 'Insulation alarm in the switchboard.', t: n => `${L3[n]} has a fault to earth`, why: n => `${L3[n]} to PE has 0 V, the other two have 400 V to PE. Between the phases everything is normal, so all consumers still run.` },
    cgood: { s: 'cable', a: 'ok', say: 'A new cable was laid. May we connect it?', t: 'The cable is good', why: 'Each core conducts from end to end, no core touches another one or the braid.' },
    copen: { s: 'cable', a: 'open', say: 'The cable passed a door that was closed hard.', t: n => `Core ${n + 1} is broken`, why: n => `A${n + 1} to B${n + 1} shows OL. The other cores have 0.4 Ω.` },
    ctouch: { s: 'cable', a: 'touch', say: 'The breaker trips at once when switched on.', t: n => `Cores ${n + 1} and ${(n + 1) % 3 + 1} touch each other`, why: 'With both ends free, two cores must show OL. Here there are only a few ohms.' },
    cearth: { s: 'cable', a: 'earth', say: 'Insulation alarm since the cable got wet.', t: n => `Core ${n + 1} has a fault to earth`, why: n => `Core ${n + 1} to the braid has only 0.3 MΩ at 500 V. The other cores have hundreds of MΩ.` },
    cghost: { s: 'cable', a: 'ghost', say: 'Both ends are free, but the meter shows voltage on core 3!', t: 'Ghost voltage', why: 'Core 3 lies beside a live cable and takes a little voltage from it. With the load adapter it falls to almost nothing.' },
    cback: { s: 'cable', a: 'back', say: 'Both ends are free, but the meter shows voltage on core 3!', t: 'Real voltage', why: 'With the load adapter it stays at 230 V. Somewhere this core is still connected. Find that place first.' },
    bgood: { s: 'parts', a: 'ok', say: 'Which of these parts is broken?', t: 'All parts are good', why: 'Fuse 0 Ω, diode one way only, coil 563 Ω, heater 106 Ω, capacitor 4 µF, Pt100 108 Ω at 20 °C.' },
    bfuse: { s: 'parts', a: 'F', say: 'Which of these parts is broken?', t: 'The fuse has blown', why: 'OL instead of almost 0 Ω.' },
    bdiode: { s: 'parts', a: 'D', say: 'Which of these parts is broken?', t: 'The diode is short-circuited', why: '0 V in both directions. A good one shows about 0.55 V one way and OL the other way.' },
    bcoil: { s: 'parts', a: 'K', say: 'Which of these parts is broken?', t: 'The coil has short-circuited turns', why: 'About 180 Ω instead of 563 Ω. It would take too much current and burn.' },
    bheat: { s: 'parts', a: 'H', say: 'Which of these parts is broken?', t: 'The heater leaks to its metal tube', why: 'The 106 Ω are right. But heater to metal tube has only 0.05 MΩ at 500 V. A multimeter alone does not judge this.' },
    bcap: { s: 'parts', a: 'C', say: 'Which of these parts is broken?', t: 'The capacitor has lost its capacitance', why: '1.1 µF instead of 4 µF.' },
    bpt: { s: 'parts', a: 'P', say: 'Which of these parts is broken?', t: 'The Pt100 is broken', why: 'OL. At 20 °C it must have 107.8 Ω.' }
  };
  // solves the network: el = [{a, b, z: ohms [re, im] for AC, r: ohms for DC, ac, dc, rs}], dc = direct current case; returns voltage of every point against PE
  function solve(el, dc, G) {
    const N = {}, L = []; const ix = p => p === G ? -1 : p in N ? N[p] : (N[p] = L.push(p) - 1); el.forEach(e => { ix(e.a); ix(e.b); }); const n = L.length, A = L.map(() => Array.from({ length: n + 1 }, () => [0, 0])); for (let i = 0; i < n; i++) A[i][i] = [1e-13, 0];
    el.forEach(e => { const src = e.ac || e.dc !== undefined || e.i, a = ix(e.a), b = ix(e.b); if (e.i) { if (a >= 0) A[a][n][0] += e.i; if (b >= 0) A[b][n][0] -= e.i; return; } let z = src ? [e.rs, 0] : dc ? (e.r === null || e.r === undefined ? null : [e.r, 0]) : e.z || (e.r === null || e.r === undefined ? null : [e.r, 0]); if (!z) return; const y = cx.i(z); if (a >= 0) A[a][a] = cx.a(A[a][a], y); if (b >= 0) A[b][b] = cx.a(A[b][b], y); if (a >= 0 && b >= 0) { const m = [-y[0], -y[1]]; A[a][b] = cx.a(A[a][b], m); A[b][a] = cx.a(A[b][a], m); }
      if (src) { const v = dc ? [e.dc || 0, 0] : e.ac || [0, 0], i = cx.m(v, y); if (a >= 0) A[a][n] = cx.a(A[a][n], i); if (b >= 0) A[b][n] = cx.a(A[b][n], [-i[0], -i[1]]); } });
    for (let k = 0; k < n; k++) { let p = k; for (let j = k + 1; j < n; j++) if (abs(A[j][k]) > abs(A[p][k])) p = j; [A[k], A[p]] = [A[p], A[k]]; const q = cx.i(A[k][k]); for (let j = k; j <= n; j++) A[k][j] = cx.m(A[k][j], q); for (let i = 0; i < n; i++) if (i !== k && (A[i][k][0] || A[i][k][1])) { const f = [-A[i][k][0], -A[i][k][1]]; for (let j = k; j <= n; j++) A[i][j] = cx.a(A[i][j], cx.m(f, A[k][j])); } }
    return p => p === G || !(p in N) ? [0, 0] : A[N[p]][n];
  }
  const dg = (v, d) => v.toFixed(d);
  // insulation: leak and absorption. r1 = Mohm after one minute, pi = 10 minutes / 1 minute
  const ab = (r1, pi) => { const u = 10 ** -C.IRn, k = pi <= 1.02 ? 0.001 : (pi - 1) / (1 - pi * u), l = 1 / r1 / (1 + k); return { l, k: l * k }; }, Rins = (q, t) => 1e6 / (q.l + q.k * Math.max(0.02, t / 60) ** -C.IRn);
  function Core(o = {}) {
    const f = o.fault || '', F = k => f === k, n = o.n === undefined ? Math.floor(Math.random() * 3) : o.n, q = FAULTS[f] || {}, st = o.s || q.s || 'motor';
    const M = { f, n, st, temp: q.temp || 20, ins: 'dmm', kn: 0, so: 'V', blue: 0, cont: 0, rel: 0, ld: 0, fA: 1, fM: 1, mk: 0, mso: 'V', on: 0, lock: 0, t: 0, fast: 0, zero: 0, res: null, chg: 0, r: '', b: '', links: 1, q1: 1, start: 0, k: 0, lamp: 0, N: [], ev: [], bad: [], T: 0 };
    const isT = p => ST[p];
    function net() {
      const E = [], R = (a, b, r, z) => E.push({ a, b, r, z }), s = M.st, cap = (a, b, c) => E.push({ a, b, r: null, z: [0, -1 / (W * c)] });
      if (s === 'motor') {
        const P = 'PE'; V3.forEach((p, i) => { const bad = i === n; R(p + '1', p + '2', bad && F('mopen') ? null : bad && F('mturn') ? 0.7 : C.Rw); cap(p + '1', P, 4e-9);
          const g = F('mdamp') ? ab(4.6, 1.08) : F('mcold') ? ab(36, 1.3) : F('mhot') ? ab(12, 2.1) : ab(250, 2.6); if (bad && F('mearth')) E.push({ a: p + '1', b: P, r: 2e4 }); if (bad && F('mcrack')) E.push({ a: p + '1', b: P, r: 1.5e8, Vb: 300, Rb: 5e4 }); E.push({ a: p + '1', b: P, q: g }); });
        [[0, 1], [1, 2], [2, 0]].forEach(([a, b], i) => { if (F('mpair') && i === n) R(V3[a] + '1', V3[b] + '1', 3e4); E.push({ a: V3[a] + '1', b: V3[b] + '1', q: F('mdamp') ? ab(5.2, 1.08) : F('mcold') ? ab(40, 1.3) : F('mhot') ? ab(14, 2.1) : ab(280, 2.6) }); });
        if (M.links) [['U1', 'W2'], ['V1', 'U2'], ['W1', 'V2']].forEach(([a, b]) => R(a, b, 0.0005));
        if (F('mlive')) { E.push({ a: 'src', b: 'N', ac: [400 / Math.sqrt(3), 0], rs: 0.05 }); R('src', 'U1', 0.08); /* one welded pole of the contactor */ E.push({ a: 'N', b: P, r: 2e6, z: [0, -1 / (W * 1.5e-6)] }); }
      } else if (s === 'panel') {
        const P = 'X1:PE'; L3.forEach((p, i) => { E.push({ a: 'S' + p, b: 'N', ac: pol(400 / Math.sqrt(3), -120 * i * D), rs: 0.02 }); E.push({ a: 'S' + p, b: P, r: 6e6, z: [0, -1 / (W * 5e-7)] }); cap('X1:' + p, P, 6e-9); if (!(F('pphase') && i === 2)) R('S' + p, 'X1:' + p, 0.01); R('X1:' + p, 'Q1:' + VC[i], M.q1 ? 0.01 : null); if (F('pearth') && i === n) R('S' + p, P, 8); });
        R('Q1:2', 'T1:1', 0.4); R('Q1:4', 'T1:2', 0.4); E.push({ a: 'T1:1', b: 'T1:2', r: F('ptrafo') ? null : 35, z: F('ptrafo') ? null : [900, 3200] }); if (M.q1 && !F('ptrafo')) E.push({ a: 'T1:3', b: 'T1:4', ac: pol(230, 30 * D), rs: 14 }); else R('T1:3', 'T1:4', 12, [12, 0]); R('T1:4', P, 0.01); R('T1:3', 'F3:1', 0.01); R('F3:1', 'F3:2', F('pfuse') ? null : 1); R('F3:2', 'F1:95', 0.01); R('F1:95', 'F1:96', F('prelay') ? null : 0.05); R('F1:96', 'X2:1', 0.01); R('X2:1', 'X2:2', 0.6); R('X2:2', 'K1:13', 0.05); R('K1:13', 'K1:A1', M.start || M.k ? 0.05 : null); R('K1:A1', 'K1:A2', F('pcoil') ? null : C.Rc, F('pcoil') ? null : M.k ? C.Zh : C.Zp); R('K1:A2', 'T1:4', 0.01);
        VC.forEach(i => { E.push({ a: 'Q1:' + i, b: P, r: 5e8 }); }); ['F3:2', 'F1:96', 'K1:A1'].forEach(p => cap(p, P, 5e-11));
      } else if (s === 'cable') {
        R('AE', 'BE', C.core); [0, 1, 2].forEach(i => { const a = 'A' + (i + 1), b = 'B' + (i + 1); R(a, b, F('copen') && i === n ? null : C.core); [a, b].forEach(p => { E.push({ a: p, b: 'AE', q: F('cearth') && i === n && p[0] === 'B' ? { l: 1 / 0.3, k: 0 } : ab(900, 1.6) }); cap(p, 'AE', 3e-9); }); const c = (i + 1) % 3; if (F('ctouch') && i === n) R(a, 'A' + (c + 1), 2.4); E.push({ a, b: 'A' + (c + 1), q: ab(900, 1.6) }); cap(a, 'A' + (c + 1), 2e-9); });
        if (F('cghost') || F('cback')) { E.push({ a: 'nb', b: 'AE', ac: [230, 0], rs: 0.1 }); if (F('cghost')) cap('nb', 'A3', 8e-9); else R('nb', 'B3', 0.6); }
      } else {
        R('Fa', 'Fb', F('bfuse') ? null : 0.06); R('Ka', 'Kb', F('bcoil') ? 180 : C.Rc); R('Ha', 'Hb', C.heat); E.push({ a: 'Ha', b: 'He', q: F('bheat') ? { l: 20, k: 0 } : ab(700, 1.4) }); E.push({ a: 'Ca', b: 'Cb', r: 5e8, z: [0, -1 / (W * (F('bcap') ? 1.1e-6 : C.cap))], c: F('bcap') ? 1.1e-6 : C.cap }); R('Pa', 'Pb', F('bpt') ? null : C.pt); E.push({ a: 'S+', b: 'S0', dc: 24, rs: 0.3 }); R('La', 'S0', C.lamp);
        if (F('bdiode')) R('Da', 'Dk', 0.04); else E.push({ a: 'Da', b: 'Dk', di: 1 });
      }
      E.forEach(e => { if (e.q) { e.r = Rins(e.q, 1e9); } }); return E;
    }
    const gnd = () => ({ motor: 'PE', panel: 'X1:PE', cable: 'AE', parts: 'S0' })[M.st], dead = E => E.map(e => e.ac || e.dc !== undefined ? { a: e.a, b: e.b, r: e.rs } : e), df = (v, a, b) => { const x = v(a), y = v(b); return [x[0] - y[0], x[1] - y[1]]; };
    const open = (add, dc) => { const E = net(), g = gnd(); if (add) E.push(add); return df(solve(E, dc, g), M.r, M.b); };
    M.on2 = () => !!(M.r && M.b && M.r !== M.b);
    M.volt = z => { if (!M.r || !M.b) return { ac: 0, dc: 0 }; if (M.r === M.b) return { ac: 0, dc: 0 }; const e = z ? { a: M.r, b: M.b, r: z, z: [z, 0] } : null; return { ac: abs(open(e, 0)), dc: open(e, 1)[0] }; };
    // resistance between the probes with everything dead; t, V: insulation test
    M.res9 = (t, V, dir) => { if (!M.on2()) return M.r && M.r === M.b ? 0 : Infinity; let E = dead(net()); E.forEach(e => { if (e.q) e.r = Rins(e.q, t === undefined ? 1e9 : t); }); if (dir) { const i = E.findIndex(e => e.di); if (i >= 0 && ((M.r === 'Da' && M.b === 'Dk'))) return 'D'; }
      const g = gnd(), run = () => { const E2 = E.concat({ a: M.r, b: M.b, i: 1e-6 }), v = solve(E2, 1, g); return [df(v, M.r, M.b)[0] * 1e6, v]; }; let [r, v] = run(); if (V) { const i = E.findIndex(e => e.Vb); if (i >= 0) { const e = E[i], x = Math.abs(df(v, e.a, e.b)[0]) / Math.max(1e-9, Math.abs(df(v, M.r, M.b)[0])) * Math.min(V, r * 1e-3); if (x > e.Vb) { E[i] = Object.assign({}, e, { r: e.Rb }); [r, v] = run(); } } } return r > 5e10 ? Infinity : Math.max(0, r); };
    M.live = () => { const v = M.volt(C.Zt); return Math.max(v.ac, Math.abs(v.dc)); };

    // ---- what the display shows: {tx big digits, u unit, md AC / DC, beep, lead, v2 small digits, msg} ----
    const KN = ['OFF', 'V~', 'V=', 'mV=', 'Ω', 'D', 'A', 'µA'], MK = ['OFF', 'V', 'Ω', 1000, 500, 250, 100, 50]; M.KN = KN; M.MK = MK;
    function volts(v) { const a = Math.abs(v), s = v < 0 ? '-' : ''; return a >= 1099 ? 'OL' : s + (a < 6 ? dg(a, 3) : a < 60 ? dg(a, 2) : a < 600 ? dg(a, 1) : dg(a, 0)); }
    const ohm = r => r < 600 ? [dg(r, 1), 'Ω'] : r < 6e3 ? [dg(r / 1e3, 3), 'kΩ'] : r < 6e4 ? [dg(r / 1e3, 2), 'kΩ'] : r < 6e5 ? [dg(r / 1e3, 1), 'kΩ'] : r < 6e6 ? [dg(r / 1e6, 3), 'MΩ'] : r < 5e7 ? [dg(r / 1e6, 2), 'MΩ'] : ['OL', 'MΩ'];
    const shunt = () => M.so === 'A' ? M.fA ? 0.03 + C.Rl : null : M.so === 'mA' ? M.fM ? (KN[M.kn] === 'µA' ? 100 : 1.8) + C.Rl : null : null;
    M.amps = () => { const r = shunt(); if (!r || !M.on2()) return { ac: 0, dc: 0 }; const v = M.volt(r); return { ac: v.ac / r, dc: v.dc / r }; };
    function dmm() {
      const k = KN[M.kn]; if (k === 'OFF') return { off: 1, tx: '', u: '', md: '' }; const amp = k === 'A' || k === 'µA';
      if (!amp && M.so !== 'V') return { tx: 'LEAd', u: '', md: '', lead: 1, beep: 1 };
      if (amp) { const md = M.blue ? 'AC' : 'DC'; if (M.so === 'V') return { tx: '0.00', u: 'mA', md, v: 0, f: 'I', no: 1 }; const a = M.amps(), i = M.blue ? a.ac : a.dc, s = i < 0 ? '-' : '', x = Math.abs(i); if (M.so === 'A') return { tx: s + (x < 6 ? dg(x, 3) : dg(x, 2)), u: 'A', md, v: i, f: 'I' }; if (k === 'µA') { const w = x * 1e6; return { tx: w > 6000 ? 'OL' : s + (w < 600 ? dg(w, 1) : dg(w, 0)), u: 'µA', md, v: i, f: 'I' }; } const m = x * 1e3; return { tx: m > 600 ? 'OL' : s + (m < 60 ? dg(m, 2) : dg(m, 1)), u: 'mA', md, v: i, f: 'I' }; }
      if (k === 'V~') { const v = M.volt(M.ld ? C.load : C.Zin).ac; return { tx: volts(v < 0.002 ? 0 : v), u: 'V', md: 'AC', v, f: 'V', ld: M.ld }; }
      if (k === 'V=') { const v = M.volt(M.ld ? C.load : C.Zin).dc; return { tx: volts(Math.abs(v) < 0.002 ? 0 : v), u: 'V', md: 'DC', v, f: 'W', ld: M.ld }; }
      if (k === 'mV=') { const v = M.volt(C.Zin).dc * 1e3; return { tx: Math.abs(v) > 600 ? 'OL' : dg(v, 1), u: 'mV', md: 'DC', v: v / 1e3, f: 'W' }; }
      if (!M.r || !M.b) return { tx: 'OL', u: k === 'D' ? 'V' : M.blue ? 'µF' : 'Ω', md: '', v: Infinity, f: '' }; const live = M.live(); if (live > 2) return { tx: 'OL', u: k === 'D' ? 'V' : 'Ω', md: '', live, f: 'X' };
      if (k === 'D') { const r = M.res9(undefined, 0, 1); if (r === 'D') return { tx: '0.553', u: 'V', md: '', v: 0.553, f: 'D' }; const v = r * 0.0008; return { tx: v > 3 ? 'OL' : dg(v, 3), u: 'V', md: '', v: v > 3 ? Infinity : v, f: 'D', beep: v < 0.1 }; }
      if (M.blue) { const E = net(), e = E.find(e => e.c && ((e.a === M.r && e.b === M.b) || (e.a === M.b && e.b === M.r))); if (!e) { const r = M.res9(); return { tx: r < 1e6 ? 'OL' : '0.00', u: 'nF', md: '', v: 0, f: 'C' }; } return { tx: dg(e.c * 1e6, 3), u: 'µF', md: '', v: e.c, f: 'C' }; }
      let r = M.res9(); r = r === Infinity ? r : r + C.Rl - (M.rel ? C.Rl : 0); const [tx, u] = r === Infinity ? ['OL', 'MΩ'] : ohm(Math.max(0, r)); return { tx, u, md: '', v: r, f: 'R', beep: M.cont && r < 40, rel: M.rel };
    }
    const LIM = { 1000: 1e4, 500: 500, 250: 200, 100: 100, 50: 50 }, mo = (r, V) => { const m = r / 1e6; if (m > LIM[V]) return ['>' + (LIM[V] >= 1000 ? LIM[V] / 1000 : LIM[V]), LIM[V] >= 1000 ? 'GΩ' : 'MΩ']; if (V === 1000) return m < 200 ? [dg(m, 1), 'MΩ'] : m < 2000 ? [dg(m, 0), 'MΩ'] : [dg(m / 1e3, 1), 'GΩ']; return m < 20 ? [dg(m, 2), 'MΩ'] : m < 200 ? [dg(m, 1), 'MΩ'] : [dg(m, 0), 'MΩ']; };
    function meg() {
      const k = MK[M.mk]; if (k === 'OFF') return { off: 1, tx: '', u: '', md: '' }; if (k === 'V') { const v = M.mso === 'V' ? M.volt(C.Zt) : { ac: 0, dc: 0 }, dc = Math.abs(v.dc) > v.ac, x = dc ? v.dc : v.ac; return { tx: dg(x, 1), u: 'V', md: dc ? 'DC' : 'AC', v: x, f: dc ? 'W' : 'V', hot: Math.abs(x) > 30, tst: 1 }; }
      const lv = M.live(), hot = lv > 30; if (k === 'Ω') { if (M.res && M.res.k === 'Ω') { const r = M.res.r; if (M.res.live) return { tx: '>2 V', u: '', md: '', hot: 1, live: lv, f: 'X' }; const [tx, u] = r > 2e4 ? ['>20', 'kΩ'] : r < 20 ? [dg(r, 2), 'Ω'] : r < 200 ? [dg(r, 1), 'Ω'] : r < 2000 ? [dg(r, 0), 'Ω'] : [dg(r / 1e3, 2), 'kΩ']; return { tx, u, md: '', v: r, f: 'R', tst: M.on, zero: M.zero, fin: 1 }; } return { tx: '----', u: 'Ω', md: '', zero: M.zero, hot }; }
      const V = k; if (hot && !M.on) return { tx: '>30 V', u: '', md: '', hot: 1, live: lv, f: 'X', bl: 1 }; if (M.res && M.res.k === V) { const a = M.res, [tx, u] = a.pi ? [a.pi, ''] : mo(a.r, V); return { tx, u, md: '', v: a.r, f: 'T', V, tst: M.on, v2: Math.round(M.on ? a.v : M.chg), hot: (M.on ? a.v : M.chg) > 30, t: a.t, fin: 1, pi: a.pi, r1: a.r1, r10: a.r10 }; } return { tx: '----', u: 'MΩ', md: '', v2: 0 };
    }
    M.read = () => M.ins === 'dmm' ? dmm() : meg();

    // ---- what happens when something is touched ----
    const fail = (k, t) => { M.bad.push(k); M.ev.push([k, t]); };
    M.check = () => { // current through a wrong connection
      if (M.ins === 'dmm' && M.so !== 'V' && M.on2()) { const a = M.amps(), i = Math.max(a.ac, Math.abs(a.dc)), g = M.so === 'A' ? 'fA' : 'fM', lim = M.so === 'A' ? 11 : 0.44; if (i > lim) { M[g] = 0; const v = M.volt(C.Zin), big = Math.max(v.ac, Math.abs(v.dc)) > 60; fail(big ? 'bang' : 'fuse', big ? `Short circuit through the meter! The lead was in the ${M.so} socket. The ${M.so === 'A' ? '11 A' : '440 mA'} fuse of the meter has saved you.` : `The ${M.so === 'A' ? '11 A' : '440 mA'} fuse in the meter has blown.`); } }
      if (M.st === 'panel') { const c = () => { const E = net(), v = solve(E, 0, 'X1:PE'); return abs(df(v, 'K1:A1', 'K1:A2')); }; const u = c(), was = M.k; if (M.start && !M.k && u > 184 && !F('pcoil')) M.k = 1; else if (M.k && u < 115) M.k = 0; if (was !== M.k) M.ev.push(['k', '']); }
      if (M.st === 'parts') { const r = shunt(), sh = M.ins === 'dmm' && M.on2() && r && [M.r, M.b].includes('S+') && [M.r, M.b].includes('La'); M.lamp = sh ? Math.min(1, 115 / (115 + r)) ** 2 : 0; }
    };
    const proven = () => M.st !== 'motor' || M.N.some(q => q.st === 'motor' && q.f === 'V' && (q.r === 'PE' || q.b === 'PE')); M.proven = proven;
    function touch(k, p) { if (M.r === '*') { M.r = M.b = ''; } if (p && M.st !== ST[p]) { M.off(1); M.st = ST[p]; M.r = M.b = ''; } if (M.chg > 30 && M[k]) { fail('chg', 'The probes went away too early. The winding is still charged: wait until the small display shows 0 V.'); M.chg = 0; } if (M.on) M.off(1); M[k] = p; M.res = null; M.check(); }
    M.probe = (k, p) => { if (M[k] === p) return; const o9 = k === 'r' ? 'b' : 'r'; if (p && M[o9] === p) { M[o9] = ''; } touch(k, p); };
    M.swap = () => { const a = M.r; M.r = M.b; M.b = a; M.res = null; M.check(); };
    M.lift = () => { touch('r', ''); M.b = ''; };
    M.tips = () => { M.lift(); M.r = M.b = '*'; M.res = null; }; M.place = s => { M.lift(); M.supply(1); M.st = s; };
    M.turn = i => { if (M.ins === 'dmm') { if (KN[i] !== KN[M.kn]) { M.blue = 0; M.cont = 0; M.rel = 0; if (![1, 2].includes(i)) M.ld = 0; } M.kn = i; M.check(); } else { M.off(1); M.mk = i; M.res = null; M.zero = MK[i] === 'Ω' ? M.zero : 0; M.fast = 0; } };
    M.sock = s => { if (M.ins === 'dmm') { M.so = s; M.check(); } else { M.off(1); M.mso = s; M.res = null; } };
    M.tool = k => { if (k === M.ins) return; M.off(1); if (M.chg > 30) { fail('chg', 'Wait until the winding is discharged.'); M.chg = 0; } M.ins = k; M.res = null; M.check(); };
    M.setLinks = v => { if (F('mlive')) { fail('shock', proven() ? 'You have put a spanner on live terminals. The meter had shown the voltage.' : 'You have put a spanner on live terminals. Nobody had proved them dead.'); return; } if (!proven() && !M.bad.includes('proof')) fail('proof', 'First prove that the motor is dead. Then open the links.'); M.links = v; M.res = null; M.off(1); };
    M.supply = v => { M.q1 = v; if (!v) { M.start = 0; M.k = 0; } M.check(); };
    M.press = v => { M.start = v; M.check(); }; M.stop = () => { M.k = 0; M.start = 0; M.check(); };
    M.test = pi => { const k = MK[M.mk]; if (M.ins !== 'meg' || k === 'OFF' || k === 'V') return; if (M.on) { M.off(); return; } if (k === 'Ω') { if (!(M.r && M.b)) { M.res = { k, r: Infinity }; return; } if (M.live() > 2) { M.res = { k, live: 1 }; return; } const r = M.mso === 'Ω' ? M.res9() : Infinity; M.res = { k, r: r + C.Rl - (M.zero ? C.Rl : 0) }; return; }
      if (M.live() > 30) return; if (M.st === 'motor' && !proven() && !M.bad.includes('proof')) fail('proof', 'First prove that the motor is dead. Then connect the insulation tester.'); M.on = 1; M.t = 0; M.fast = pi ? 1 : 0; M.res = { k, r: Infinity, v: 0, t: 0, r30: 0, r1: 0, r10: 0, pi: '' }; M.ir(); };
    M.ir = () => { const V = MK[M.mk], a = M.res, r = M.mso === 'V' && M.r && M.b ? M.res9(M.t, V) : Infinity; a.r = r; a.t = M.t; a.v = Math.min(V * 1.05, r * 1e-3); if (M.t >= 30 && !a.r30) a.r30 = r; if (M.t >= 60 && !a.r1) a.r1 = M.mso === 'V' ? M.res9(60, V) : r; if (M.t >= 600 && !a.r10) { a.r10 = M.mso === 'V' ? M.res9(600, V) : r; a.pi = a.r1 > 5e9 || a.r1 > LIM[V] * 1e6 || a.r10 > LIM[V] * 1e6 ? 'Err' : dg(a.r10 / a.r1, 2); } };
    M.off = q9 => { if (!M.on) return; M.on = 0; M.lock = 0; const c = M.st === 'motor' || M.st === 'cable' || (M.st === 'parts' && [M.r, M.b].every(p => /^C/.test(p))); M.chg = c && M.res && M.res.r > 1e6 ? M.res.v : 0; if (q9 && M.chg) { /* moved while the test was running */ M.chg *= 1; } M.log(); };
    M.nul = () => { if (MK[M.mk] !== 'Ω' || M.mso !== 'Ω' || M.r !== '*') return 0; M.zero = 1; M.res = null; return 1; };
    M.step = dt => { M.T += dt; if (M.on) { M.t += dt * (M.fast ? 60 : 10); M.ir(); if (M.t >= (M.fast ? 600 : 60)) M.off(); } else if (M.chg) { M.chg *= Math.exp(-dt / 0.45); if (M.chg < 1) M.chg = 0; } };
    // notebook: every steady reading with both probes on
    M.log = () => { if (!M.on2()) return null; const d = M.read(); if (d.off || d.lead || !d.f || d.f === 'X' && !d.live || M.on) return null; if ((d.f === 'R' || d.f === 'T') && M.ins === 'meg' && !d.fin) return null; const e = { st: M.st, ins: M.ins, f: d.f, r: M.r, b: M.b, v: d.v, tx: d.tx + (d.u ? ' ' + d.u : ''), md: d.md, L: M.links, on: M.q1, V: d.V, t: d.t || 0, ld: d.ld || 0, pi: d.pi || '', r1: d.r1, r10: d.r10, S: M.start, live: d.live || 0 }, l = M.N[M.N.length - 1], key = q => [q.ins, q.f, q.r, q.b, q.tx, q.L, q.ld, q.V, q.S].join(); if (l && key(l) === key(e)) return null; M.N.push(e); return e; };
    // is the answer proved by the notebook? returns what is missing
    M.miss = () => {
      const N = M.N.filter(q => q.st === (FAULTS[f] || {}).s), pair = (q, a, b) => (q.r === a && q.b === b) || (q.r === b && q.b === a), has = t => N.some(t), w = [], a = q.a || (FAULTS[f] || {}).a, of = (p, i) => new RegExp('^' + V3[i] + '[12]$').test(p);
      const wind = i => has(q => q.f === 'R' && !q.L && pair(q, V3[i] + '1', V3[i] + '2')), PE = p => /^(PE|X1:PE|AE|BE)$/.test(p), toE = V => has(q => q.f === 'T' && q.V >= V && q.t >= 59 && (PE(q.r) || PE(q.b)));
      if (M.st === 'motor' || (FAULTS[f] || {}).s === 'motor') { if (!has(q => q.f === 'V' && (PE(q.r) || PE(q.b)))) w.push('voltage from a terminal to PE'); if (a !== 'live') { if (['ok', 'open', 'turn'].includes(a) && ![0, 1, 2].every(wind)) w.push('resistance of the three windings, links off'); if (['ok', 'earth', 'damp'].includes(a) && !toE(500)) w.push('insulation to PE with 500 V for one minute'); if (['ok', 'pair'].includes(a) && !has(q => q.f === 'T' && !q.L && q.V >= 500 && [0, 1, 2].some(i => of(q.r, i) && !of(q.b, i) && !PE(q.b)))) w.push('insulation between the windings, links off'); } }
      const s = (FAULTS[f] || {}).s; if (s === 'panel') { const v = (a9, b9) => has(q => (q.f === 'V') && pair(q, a9, b9)); if (['ok', 'phase'].includes(a) && !(v('X1:L1', 'X1:L3') || v('X1:L2', 'X1:L3') || v('Q1:2', 'Q1:6') || v('Q1:4', 'Q1:6'))) w.push('voltage between the phases'); if (a === 'net' && !has(q => q.f === 'V' && (q.r === 'X1:PE' || q.b === 'X1:PE') && /X1:L|Q1/.test(q.r + q.b))) w.push('voltage of the phases to PE'); if (a === 'trafo' && !(v('T1:3', 'T1:4') || has(q => q.f === 'R' && pair(q, 'T1:1', 'T1:2')))) w.push('output voltage of T1'); if (a === 'fuse' && !(v('F3:1', 'F3:2') || has(q => q.f === 'R' && pair(q, 'F3:1', 'F3:2')) || has(q => q.f === 'V' && q.v < 10 && [q.r, q.b].includes('F3:2')))) w.push('voltage across F3'); if (a === 'relay' && !(v('F1:95', 'F1:96') || has(q => q.f === 'R' && pair(q, 'F1:95', 'F1:96')) || has(q => q.f === 'V' && q.v < 10 && [q.r, q.b].includes('F1:96')))) w.push('voltage across 95–96'); if (['coil', 'ok'].includes(a) && !(has(q => q.f === 'V' && q.S && pair(q, 'K1:A1', 'K1:A2')) || has(q => q.f === 'R' && pair(q, 'K1:A1', 'K1:A2')))) w.push('coil of K1'); }
      if (s === 'cable') { if (['ghost', 'back'].includes(a)) { if (!has(q => q.ld && [q.r, q.b].some(p => /3$/.test(p)))) w.push('voltage of core 3 with the load adapter'); } else { const co = i => has(q => q.f === 'R' && (pair(q, 'A' + i, 'B' + i))); if (['ok', 'open'].includes(a) && !(a === 'open' ? co(n + 1) : [1, 2, 3].every(co))) w.push('each core from end to end'); if (['ok', 'earth'].includes(a) && !(a === 'earth' ? has(q => q.f === 'T' && q.v < 1e6 && (PE(q.r) || PE(q.b))) : [1, 2, 3].every(i => has(q => q.f === 'T' && [q.r, q.b].some(p => p === 'A' + i || p === 'B' + i) && (PE(q.r) || PE(q.b)))))) w.push('insulation of each core to the braid'); if (['ok', 'touch'].includes(a) && !has(q => (q.f === 'R' || q.f === 'T') && !PE(q.r) && !PE(q.b) && q.r[1] !== q.b[1])) w.push('resistance between two cores'); } }
      if (s === 'parts') { const T9 = { F: q => q.f === 'R' && pair(q, 'Fa', 'Fb'), D: q => q.f === 'D' && pair(q, 'Da', 'Dk'), K: q => q.f === 'R' && pair(q, 'Ka', 'Kb'), H: q => q.f === 'T' && [q.r, q.b].includes('He'), C: q => q.f === 'C' && pair(q, 'Ca', 'Cb'), P: q => q.f === 'R' && pair(q, 'Pa', 'Pb') }; (a === 'ok' ? Object.keys(T9) : [a]).forEach(k => { if (!has(T9[k])) w.push(ANS.parts[k].toLowerCase()); }); }
      return w;
    };
    M.name = x => typeof x === 'function' ? x(n) : x; M.touch = isT; return M;
  }
  // correction to 40 °C: table 5.4 of the WEG manual follows 2^((T - 40) / 10)
  const k40 = T => 2 ** ((T - 40) / 10), judge = m => m < 5 ? 'dangerous' : m < 100 ? 'regular' : m < 500 ? 'good' : 'excellent';
  Object.assign(Core, { C, S, ST, ANS, FAULTS, V3, k40, judge, solve }); ETO.MmCore = Core;
})();
