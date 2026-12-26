/* ETO Handbook – PLC ladder logic simulator, calculation core (no screen, tested by tests/plc.js).
   A starting air compressor with a PLC. Three parts work together: the wiring (every voltage comes from solving the circuit), the PLC (reads inputs, runs the ladder network by network, writes outputs) and the plant (compressor, air receiver, pressure switch).
   From makers: PLC inputs and outputs (Siemens S7-1200 system manual, CPU 1214C DC/DC/DC: 1 from 15 V, 0 up to 5 V, 4 mA at 24 V, outputs switch L+), order of the scan and timer TON (same manual),
   relay (Omron MY4, 24 V DC, coil 662 ohm), drain valve open without current, 14 W, 15 s unloaded start, drains every 15 min for 15 s, safety valve 5 % above the final pressure, start by the pressure switch (Sauer WP 33 L manual), pressure switch RT 117: 10 to 30 bar, difference 1 to 4 bar (Danfoss RT data sheet).
   Examples by us: the program itself, pressures, receiver 500 l, 33 m3/h, resistances of lamps, wires and fuses. */
(function () {
  const C = { on: 25, off: 29, max: 30, sv: 31.5, V: 0.5, Q: 33, low: 24.2, unl: 15, dper: 900, dopen: 15, fb: 2, dt: 0.1, hi: 15, lo: 5 };
  C.rise = C.Q / 3600 / C.V; // bar per second: 33 m3/h free air into 500 l
  // ---- the ladder as data: the same data is run and drawn. s = series of contacts, p = parallel branches, n = opens with 1 ----
  const c = (a, n) => ({ a, n: n ? 1 : 0 }), or = (...p) => ({ p });
  const NET = [
    { id: 'ok', t: 'All safety signals good', s: [c('I0.0'), c('I0.5'), c('I0.6'), c('I0.7')], o: { k: '=', a: 'M0.1' } },
    { id: 'rst', t: 'Reset the fault', s: [c('I0.3'), c('M0.1')], o: { k: 'R', a: 'M0.0' } },
    { id: 'flt', t: 'Store the fault', s: [or([c('M0.1', 1)], [c('T4')])], o: { k: 'S', a: 'M0.0' } },
    { id: 'mot', t: 'Motor', s: [or([c('I0.1')], [c('I0.2'), c('I0.4')]), c('M0.0', 1)], o: { k: '=', a: 'Q0.0' } },
    { id: 'fb', t: 'Does K1 follow?', s: [or([c('Q0.0'), c('I1.0', 1)], [c('Q0.0', 1), c('I1.0')])], o: { k: 'T', a: 'T4' } },
    { id: 'unl', t: 'Start without load', s: [c('I1.0')], o: { k: 'T', a: 'T1' } },
    { id: 'per', t: 'Time between two drains', s: [c('T1'), c('T3', 1)], o: { k: 'T', a: 'T2' } },
    { id: 'dra', t: 'Drain open', s: [c('T2')], o: { k: 'T', a: 'T3' } },
    { id: 'sol', t: 'Close the drain valve', s: [c('T1'), c('T2', 1)], o: { k: '=', a: 'Q0.1' } },
    { id: 'l1', t: 'Lamp RUNNING', s: [c('I1.0')], o: { k: '=', a: 'Q0.2' } },
    { id: 'l2', t: 'Lamp FAULT', s: [c('M0.0')], o: { k: '=', a: 'Q0.3' } }];
  // names on the ladder (short) and in sentences
  const TAG = { 'I0.0': ['E-STOP OK', 'emergency stop S0, contact 21–22'], 'I0.1': ['MANUAL', 'selector S1, manual'], 'I0.2': ['AUTO', 'selector S1, auto'], 'I0.3': ['RESET', 'button S2'], 'I0.4': ['AIR LOW', 'pressure switch B1'], 'I0.5': ['OIL OK', 'oil level switch B2'], 'I0.6': ['TEMP. OK', 'air temperature switch B3'], 'I0.7': ['OVERL. OK', 'overload relay F1, contact 95–96'], 'I1.0': ['K1 IS IN', 'contactor K1, contact 13–14'],
    'Q0.0': ['MOTOR', 'relay K10'], 'Q0.1': ['DRAIN SHUT', 'relay K11'], 'Q0.2': ['RUNNING', 'lamp H1'], 'Q0.3': ['FAULT', 'lamp H2'], 'M0.0': ['FAULT', 'fault memory'], 'M0.1': ['ALL OK', 'safety signals good'], T1: ['UNLOADED', 'timer T1'], T2: ['DRAIN DUE', 'timer T2'], T3: ['DRAINED', 'timer T3'], T4: ['K1 WRONG', 'timer T4'] };
  const INP = ['I0.0', 'I0.1', 'I0.2', 'I0.3', 'I0.4', 'I0.5', 'I0.6', 'I0.7', 'I1.0'], OUT = ['Q0.0', 'Q0.1', 'Q0.2', 'Q0.3'], PT0 = { T1: C.unl, T2: C.dper, T3: C.dopen, T4: C.fb };
  // power flow through a network: writes the state in front of (i) and behind (o) each contact
  const flow = (s, v, on) => { for (const e of s) { e.i = on; if (e.p) { let q = false; for (const b of e.p) q = flow(b, v, on) || q; on = q; } else { e.v = !!v(e.a) !== !!e.n; on = on && e.v; } e.o = on; } return on; };
  const copy = s => s.map(e => e.p ? { p: e.p.map(copy) } : { a: e.a, n: e.n });

  // ---- problems: say = group of complaints, fix = repair, t = cause ----
  const FAULTS = {
    b1: { say: 'dead', fix: 'b1', sig: 'I0.4', t: 'Pressure switch B1 does not close', why: '24 V go to the switch and do not come back, although the pressure is low.' },
    chan: { say: 'dead', fix: 'chan', sig: 'I0.4', t: 'Input I0.4 of the PLC is defective', why: 'The signal arrives at the terminal with 24 V, but the LED stays dark and the program sees 0.' },
    force: { say: 'dead', fix: 'frc', sig: 'I0.4', t: 'Input I0.4 is forced to 0', why: 'After a test somebody forgot to clear the force. It stays in the CPU, even without the laptop. LED on, program 0.' },
    stop: { say: 'dead', fix: 'run', sig: '', t: 'CPU is in STOP', why: 'RUN/STOP is yellow. The program does not run and all outputs are off. This type has no switch for it: it needs the laptop.' },
    f11: { say: 'dead', fix: 'f11', sig: 'Q0.0', t: 'Breaker F11 of the outputs has tripped', why: 'The program and the LED say MOTOR, but there is no 24 V at 3L+. So no relay and no lamp works, not even the red one.' },
    wire: { say: 'red', fix: 'wire', sig: 'I0.5', t: 'Wire of the oil level switch B2 broken', why: 'The oil is good. A broken wire looks the same as low oil. That is why such contacts are closed in good condition.' },
    oil: { say: 'red', fix: 'oil', sig: 'I0.5', t: 'Oil level really low', why: 'Nothing is wrong with the electrics. The PLC did its work.' },
    temp: { say: 'red', fix: 'b3', sig: 'I0.6', t: 'Air temperature switch B3 stays open', why: 'The compressor is cold, but the contact does not close again.' },
    ovl: { say: 'red', fix: 'f1', sig: 'I0.7', t: 'Overload relay F1 has tripped', why: 'Contact 95–96 is open. After a reset always measure the motor current.' },
    com: { say: 'red', fix: 'com', sig: 'I0.0', t: 'Wire at 1M loose', why: '1M is the way back of all inputs. Without it 24 V stand on the terminals, but no current flows and all LEDs are dark.' },
    f10: { say: 'red', fix: 'f10', sig: 'I0.0', t: 'Breaker F10 of the inputs has tripped', why: 'No sensor gets 24 V, so all inputs are 0.' },
    estop: { say: 'red', fix: 'pull', sig: 'I0.0', t: 'Emergency stop still pressed', why: 'Nothing is broken. Look at the switches first. After pulling it out, press RESET.' },
    aux: { say: 'try', fix: 'k1', sig: 'I1.0', t: 'Contact 13–14 of K1 does not close', why: 'K1 closes and the motor runs, but the PLC does not hear about it. After 2 s T4 stores the fault.' },
    coil: { say: 'try', fix: 'k10', sig: 'Q0.0', t: 'Coil of relay K10 broken', why: 'The output gives 24 V to the coil and nothing moves. The PLC is good.' },
    timer: { say: 'nopr', fix: 'tim', sig: 'Q0.1', t: 'Time of T1 is wrong: 15 minutes, not 15 seconds', why: 'Somebody typed T#15M. The drain valve stays open for 15 minutes after each start.' },
    drain: { say: 'nopr', fix: 'y1', sig: 'Q0.1', t: 'Coil of the drain valve Y1 broken', why: 'K11 gives 230 V, but the valve stays open. It is open without current, so the air goes out.' },
    weld: { say: 'on', fix: 'k10', sig: 'Q0.0', t: 'Contact 9–5 of relay K10 welded', why: 'The output is off and the coil has no voltage, but the contact stays closed.' }
  };
  const FIX = { b1: 'Replace the pressure switch B1', b3: 'Replace the temperature switch B3', oil: 'Fill up oil', wire: 'Repair a broken sensor wire', com: 'Tighten the wire at 1M', chan: 'Use a spare input, change the program', k10: 'Replace the relay K10', k1: 'Replace the auxiliary contact of K1', f1: 'Reset the overload relay F1', f10: 'Switch the breaker F10 on again', f11: 'Switch the breaker F11 on again', y1: 'Replace the coil of the drain valve', run: 'Set the CPU to RUN', frc: 'Clear the force table', tim: 'Correct a time in the program' };

  // ---- the wiring: nodes and resistors, two separate circuits. Meter points of each signal ----
  const FLD = { 'I0.0': ['S0', '21', '22', 1], 'I0.1': ['S1', '13', '14', 0], 'I0.2': ['S1', '23', '24', 0], 'I0.3': ['S2', '3', '4', 0], 'I0.4': ['B1', '1', '2', 1], 'I0.5': ['B2', '1', '2', 1], 'I0.6': ['B3', '1', '2', 1], 'I0.7': ['F1', '95', '96', 1], 'I1.0': ['K1', '13', '14', 0] }; // device, terminals, 1 = closed in good condition
  const LOAD = { 'Q0.0': ['K10', '14', '13'], 'Q0.1': ['K11', '14', '13'], 'Q0.2': ['H1', '1', '2'], 'Q0.3': ['H2', '1', '2'] };
  const PATH = {}; INP.forEach(k => { const [d, a, b] = FLD[k]; PATH[k] = ['P', '#F10', 'PI', '#wire', `${d}:${a}`, `#${d}`, `${d}:${b}`, '#wire', k, '#input', '1M', '#wire', 'M']; });
  const HV = { 'Q0.0': ['L', '#F12', 'L1', '#S0', 'S0:12', '#K10', 'K1:A1', '#K1', 'N'], 'Q0.1': ['L', '#F12', 'L1', '#K11', 'Y1:1', '#Y1', 'N'] };
  OUT.forEach(k => { const [d, a, b] = LOAD[k]; PATH[k] = ['P', '#F11', '3L+', '#output', k, '#wire', `${d}:${a}`, `#${d}`, 'M']; });
  const PNAME = { P: '+24 V, power supply', M: '0 V, power supply', PI: 'X1:+ after F10', '1M': 'PLC terminal 1M', '3L+': 'PLC terminal 3L+', L: '230 V L', L1: 'after F12', N: '230 V N' };

  function solve(E, src, gnd) { // E: [a, b, ohm]; src: [node, volt, ohm]; returns node -> volt
    const id = new Map(), ix = n => n === gnd ? -1 : id.has(n) ? id.get(n) : (id.set(n, id.size), id.size - 1); E.forEach(e => { ix(e[0]); ix(e[1]); }); ix(src[0]); const N = id.size, A = Array.from({ length: N }, () => new Float64Array(N + 1));
    const g = (a, b, r) => { const y = 1 / r, i = ix(a), j = ix(b); if (i >= 0) A[i][i] += y; if (j >= 0) A[j][j] += y; if (i >= 0 && j >= 0) { A[i][j] -= y; A[j][i] -= y; } }; E.forEach(e => g(...e)); for (const n of id.keys()) g(n, gnd, 1e9); { const i = ix(src[0]); A[i][i] += 1 / src[2]; A[i][N] += src[1] / src[2]; }
    for (let i = 0; i < N; i++) { let p = i; for (let r = i + 1; r < N; r++) if (Math.abs(A[r][i]) > Math.abs(A[p][i])) p = r; [A[i], A[p]] = [A[p], A[i]]; for (let r = i + 1; r < N; r++) { const f = A[r][i] / A[i][i]; if (f) for (let q = i; q <= N; q++) A[r][q] -= f * A[i][q]; } }
    const x = new Float64Array(N); for (let i = N - 1; i >= 0; i--) { let s = A[i][N]; for (let q = i + 1; q < N; q++) s -= A[i][q] * x[q]; x[i] = s / A[i][i]; } const V = { [gnd]: 0 }; for (const [n, i] of id) V[n] = x[i]; return V;
  }

  function core(o = {}) {
    const f = o.fault || '', M = { fault: f, t: 0, p: o.p ?? 27, sel: o.sel || 'A', es: f === 'estop' ? 1 : 0, rst: 0, air: 0, cpu: f === 'stop' ? 'STOP' : 'RUN', force: f === 'force' ? { 'I0.4': 0 } : {}, PT: Object.assign({}, PT0, f === 'timer' ? { T1: 900 } : {}), I: {}, Q: {}, Mb: { 'M0.0': 0, 'M0.1': 0 }, T: {}, b1: 0, k: { K1: 0, K10: 0, K11: 0, Y1: 0 }, sv: 0, go: 0, starts: 0, slow: 0, ph: 0, evt: [], net: NET.map(n => ({ ...n, s: copy(n.s) })), oil: f === 'oil' ? 0 : 1 };
    const F = k => M.fault === k; ['T1', 'T2', 'T3', 'T4'].forEach(k => { M.T[k] = { q: 0, et: 0, in: 0 }; }); INP.forEach(k => { M.I[k] = 0; }); OUT.forEach(k => { M.Q[k] = 0; });
    M.b1 = M.p < C.off - 0.01 && (M.p < C.on || o.b1) ? 1 : 0; // contact of the pressure switch: closes at 25, opens at 29 bar
    // contacts in the field, 1 = closed
    const field = k => ({ 'I0.0': !M.es, 'I0.1': M.sel === 'M', 'I0.2': M.sel === 'A', 'I0.3': !!M.rst, 'I0.4': !!M.b1 && !F('b1'), 'I0.5': !!M.oil, 'I0.6': !F('temp'), 'I0.7': !F('ovl'), 'I1.0': !!M.k.K1 && !F('aux') })[k];
    const net24 = x => { const E = [['P', 'PI', F('f10') ? 1e12 : 0.05], ['P', '3L+', F('f11') ? 1e12 : 0.05], ['1M', 'M', F('com') ? 1e12 : 0.05]];
      INP.forEach(k => { const [d, a, b] = FLD[k], A = `${d}:${a}`, B = `${d}:${b}`; E.push(['PI', A, 0.5], [A, B, field(k) ? 0.1 : 1e12], [B, k, k === 'I0.5' && F('wire') ? 1e12 : 0.5], [k, '1M', 6000]); });
      OUT.forEach(k => { const [d, a] = LOAD[k], A = `${d}:${a}`; E.push(['3L+', k, M.Q[k] ? 0.6 : 2.4e6], [k, A, 0.5], [A, 'M', d === 'K10' ? (F('coil') ? 1e12 : 662) : d === 'K11' ? 662 : 2400]); }); if (x) E.push(x); return solve(E, ['P', 24, 0.05], 'M'); };
    const net230 = x => { const E = [['L', 'L1', 0.05], ['L1', 'S0:12', M.es ? 1e12 : 0.1], ['S0:12', 'K1:A1', M.k.K10 || F('weld') ? 0.1 : 1e12], ['K1:A1', 'N', 5400], ['L1', 'Y1:1', M.k.K11 ? 0.1 : 1e12], ['Y1:1', 'N', F('drain') ? 1e12 : 230 * 230 / 14]]; if (x) E.push(x); return solve(E, ['L', 230, 0.5], 'N'); };
    let key = '', v24, v230; const volts = () => { const q = INP.map(k => +field(k)).join('') + OUT.map(k => M.Q[k]).join('') + M.es + M.k.K10 + M.k.K11 + M.fault; if (q !== key) { key = q; v24 = net24(); v230 = net230(); } return v24; };
    const isHV = n => /^(L|L1|N|S0:12|K1:A1|Y1:1)$/.test(n);
    // voltmeter with 10 MΩ between two points; null = the two points belong to different circuits
    M.volt = (a, b) => { if (a === b) return 0; if (isHV(a) !== isHV(b)) return null; const V = (isHV(a) ? net230 : net24)([a, b, 1e7]); return V[a] - V[b]; }; M.isHV = isHV;
    // LED of an input: lit by the voltage between its terminal and 1M
    M.led = k => { if (F('chan') && k === 'I0.4') return 0; const V = volts(), u = V[k] - V['1M']; return u >= C.hi ? 1 : 0; };
    M.lamp = k => { const V = volts(); return V[LOAD[k][0] + ':1'] > 15 ? 1 : 0; };
    M.val = a => a[0] === 'I' ? M.I[a] : a[0] === 'Q' ? M.Qi[a] : a[0] === 'T' ? M.T[a].q : M.Mb[a]; M.Qi = {}; OUT.forEach(k => { M.Qi[k] = 0; });
    // ---- the scan: write outputs, read inputs, run the networks ----
    const wrQ = () => OUT.forEach(k => { M.Q[k] = M.cpu === 'RUN' ? M.Qi[k] : 0; }), rdI = () => INP.forEach(k => { M.I[k] = k in M.force ? M.force[k] : M.led(k); });
    const runN = (n, dt) => { const on = flow(n.s, M.val, true), a = n.o.a; n.on = on; if (n.o.k === '=') (a[0] === 'Q' ? M.Qi : M.Mb)[a] = on ? 1 : 0; else if (n.o.k === 'S') { if (on) { if (!M.Mb[a]) M.evt.push('fault'); M.Mb[a] = 1; } } else if (n.o.k === 'R') { if (on) M.Mb[a] = 0; } else { const t = M.T[a]; t.in = on; if (!on) { t.et = 0; t.q = 0; } else { t.et = Math.min(M.PT[a], t.et + dt); t.q = t.et >= M.PT[a] - 1e-6 ? 1 : 0; } } };
    M.scan = dt => { if (M.cpu !== 'RUN') { wrQ(); return; } wrQ(); rdI(); M.net.forEach(n => runN(n, dt)); };
    // slow motion: one part of the scan per call. Phases: 0 = write outputs, 1 = read inputs, 2… = networks, last = other work
    M.phases = NET.length + 3; M.slowStep = dt => { const p = M.ph; if (p === 0) wrQ(); else if (p === 1) rdI(); else if (p < NET.length + 2) runN(M.net[p - 2], dt); M.ph = (p + 1) % M.phases; };
    // ---- the plant ----
    M.plant = dt => {
      volts(); M.k.K10 = v24['K10:14'] > 19 && !F('coil') ? 1 : 0; M.k.K11 = v24['K11:14'] > 19 ? 1 : 0; volts(); const k1 = v230['K1:A1'] > 184 && !F('ovl') ? 1 : 0; if (k1 && !M.k.K1) M.starts++; M.k.K1 = k1; M.k.Y1 = v230['Y1:1'] > 184 && !F('drain') ? 1 : 0;
      M.go = Math.max(0, Math.min(1, M.go + (M.k.K1 ? dt / 1.2 : -dt / 3))); M.pump = M.go > 0.6 && !!M.k.Y1; if (M.pump) M.p += C.rise * dt; if (M.air > 0) { const q = Math.min(M.air, 0.75 * dt); M.air -= q; M.p = Math.max(0, M.p - q); }
      if (M.p >= C.sv) { if (!M.sv) M.evt.push('sv'); M.sv = 1; } if (M.sv) { M.p -= C.rise * 1.6 * dt; if (M.p < C.sv - 0.8) M.sv = 0; }
      if (M.p >= C.off) M.b1 = 0; else if (M.p <= C.on) M.b1 = 1; M.t += dt;
    };
    M.step = (dt = C.dt) => { if (!M.slow) M.scan(dt); M.plant(dt); };
    M.run = s => { for (let i = 0; i < s / C.dt; i++) M.step(); return M; };
    M.repair = k => { const q = FAULTS[M.fault]; if (!q || q.fix !== k) return false; if (k === 'run') { M.cpu = 'RUN'; } if (k === 'frc') M.force = {}; if (k === 'tim') M.PT.T1 = C.unl; if (k === 'oil') M.oil = 1; M.fault = ''; key = ''; return true; };
    M.pull = () => { M.es = 0; if (M.fault === 'estop') M.fault = ''; key = ''; };
    M.good = () => !M.fault;
    return M;
  }
  ETO.PlcCore = Object.assign(core, { C, NET, TAG, INP, OUT, FAULTS, FIX, FLD, LOAD, PATH, HV, PNAME, PT0, flow });
})();
