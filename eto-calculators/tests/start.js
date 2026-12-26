/* Motor starter simulator: the calculation core against hand calculations and the ABB type test report. Run: node tests/start.js */
global.ETO = {}; require('../assets/startcore.js');
const S = ETO.StartCore, C = S.C; let bad = 0;
const ck = (n, v, want, tol) => { const ok = typeof want === 'boolean' ? v === want : Math.abs(v - want) <= tol; if (!ok) bad++; console.log(`${ok ? 'ok ' : 'BAD'} ${n}: ${typeof v === 'number' ? +v.toFixed(3) : v}${typeof want === 'number' ? ` (expected ${want} ± ${tol})` : ''}`); };
const go = (f, s = 3) => { const m = S({ fault: f }); m.press('start', 1); m.run(0.3); m.press('start', 0); m.run(s); return m; };
// healthy
{ const m = S(); ck('L1–L2', m.volt('X1:L1', 'X1:L2'), 400, 0.5); ck('L1–earth, insulated network', m.volt('X1:L1', 'X1:PE'), 230.9, 1); ck('control voltage', m.volt('T1:3', 'T1:4'), 230, 0.5); ck('A1–A2 before START', m.volt('K1:A1', 'K1:A2'), 0, 0.5); ck('over the open START contact', m.volt('S2:3', 'S2:4'), 230, 1.5);
  m.press('start', 1); ck('contactor in', m.k === 1, true); ck('starting current: 20.6 A · 400 / 88 = 93.6 A, less the drop in the cables', m.I[0], 91, 1); m.press('start', 0); ck('holds itself', m.k === 1, true); m.run(3); ck('runs', m.good(), true); ck('current at full load', m.I[1], 21, 0.3); ck('green lamp', m.h1, 1, 0); m.run(30); ck('does not trip at 21 A', m.trip === 0, true);
  m.press('stop', 1); ck('STOP opens it', m.k === 0, true); m.press('stop', 0); ck('and it stays out', m.k === 0, true); m.sw('q1', 0); ck('dead after Q1', m.volt('Q1:2', 'Q1:4'), 0, 0.01); ck('line side of Q1 stays live', m.volt('Q1:1', 'Q1:3'), 400, 0.5);
  ck('coil A1–A2 = 230² / 77 · 0.82, Ω', m.ohm('K1:A1', 'K1:A2'), 563, 2); ck('motor U–V as in the report', m.ohm('F1:2', 'F1:4'), 0.5718 + 0.17, 0.01); ck('insulation motor to earth, MΩ', m.ohm('F1:2', 'X1:PE') / 1e6 > 500, true); }
// trip curve
ck('6 × setting, three phases', S.trip(6), 9, 0.01); ck('2 × setting, two phases', S.trip(2, 1), 50, 0.01); ck('never below 1.1', S.trip(1.05) === Infinity, true);
// faults: the reading that proves it
{ const m = go('l3'); ck('l3: L1–L3 not 400 V', m.volt('X1:L1', 'X1:L3') < 250, true); ck('l3: no speed', m.n, 0, 0); ck('l3: two phases I = 400 / (2 · 2.466) = 81 A, less the drop', m.I[0], 79, 1); m.run(20); ck('l3: trips', m.trip, 1, 0); }
{ const m = go('f3', 0); ck('f3: tripped', m.f3, 0, 0); ck('f3: K1 out', m.k, 0, 0); m.sw('q1', 0); ck('f3: coil 2 Ω', m.ohm('K1:A1', 'K1:A2'), 2, 0.1); }
{ const m = S({ fault: 'tpri' }); ck('tpri: 400 V in', m.volt('T1:1', 'T1:2'), 400, 1); ck('tpri: 0 V out', m.volt('T1:3', 'T1:4'), 0, 0.1); m.sw('q1', 0); m.sw('f2', 0); ck('tpri: OL', m.ohm('T1:1', 'T1:2') > 50e6, true); }
{ const m = S({ fault: 'stop' }); ck('stop: 230 V over S1', m.volt('S1:1', 'S1:2'), 230, 2); }
{ const m = S({ fault: 'dirt' }); ck('dirt: 230 V behind S1 without load', m.volt('S1:2', 'X2:0'), 230, 2); m.press('start', 1); ck('dirt: does not close', m.k, 0, 0); ck('dirt: coil far below 184 V', m.Vc < 160 && m.Vc > 90, true); ck('dirt: hums', m.hum, 1, 0); }
{ const m = S({ fault: 'nc95' }); ck('nc95: 230 V over 95–96', m.volt('F1:95', 'F1:96'), 230, 2); }
{ const m = S({ fault: 'block' }); ck('block: trip lamp', m.h2, 1, 0); m.reset(); m.press('start', 1); m.press('start', 0); m.run(1); ck('block: three equal starting currents', m.I[2], 91, 1); m.run(16); ck('block: trips after about 13 s', m.trip, 1, 0); }
{ const m = go('set', 4); ck('set: 21 / 18', m.hi, 1.167, 0.015); m.run(20); ck('set: trips', m.trip, 1, 0); }
{ const m = S({ fault: 'float' }); ck('float: 230 V over X2:1–X2:2', m.volt('X2:1', 'X2:2'), 230, 2); }
{ const m = S({ fault: 'start' }); m.press('start', 1); ck('start: 230 V over the pressed contact', m.volt('S2:3', 'S2:4'), 230, 2); }
{ const m = go('seal', 1); ck('seal: drops out', m.k, 0, 0); m.press('start', 1); ck('seal: runs while pressed', m.k, 1, 0); }
{ const m = S({ fault: 'coil' }); m.press('start', 1); ck('coil: 230 V, no pull', m.Vc > 225 && !m.k, true); ck('coil: lamp on', m.h1, 1, 0); m.press('start', 0); m.sw('q1', 0); ck('coil: OL', m.ohm('K1:A1', 'K1:A2') > 50e6, true); }
{ const m = S({ fault: 'a2' }); m.press('start', 1); ck('a2: A1 to 0 V', m.volt('K1:A1', 'X2:0'), 230, 2); ck('a2: A1–A2 nothing', m.Vc, 0, 1); ck('a2: A2 to 0 V shows 230 V', m.volt('K1:A2', 'X2:0'), 230, 2); }
{ const m = go('pole'); ck('pole: hums', m.k === 1 && m.n === 0, true); ck('pole: voltage over 3–4', m.volt('K1:3', 'K1:4') > 300, true); ck('pole: no current in V', m.I[1], 0, 0.1); }
{ const m = go('core'); ck('core: X1:U–V', m.volt('X1:U', 'X1:V'), 400, 6); ck('core: no current in V', m.I[1], 0, 0.1); m.sw('q1', 0); ck('core: OL U–V', m.ohm('X1:U', 'X1:V') > 50e6, true); }
{ const m = go('short', 0); ck('short: Q1 trips', m.q1, 0, 0); ck('short: U–V low', m.ohm('X1:U', 'X1:V') < 0.3 && m.ohm('X1:V', 'X1:W') > 0.6, true); }
{ const m = go('earth'); ck('earth: runs, no trip', m.k === 1 && m.n === 1, true); ck('earth: alarm', m.alarm, 1, 0); m.sw('q1', 0); ck('earth: 1.5 kΩ', m.ohm('X1:W', 'X1:PE'), 1500, 2); }
{ const m = S({ fault: 'weld' }); ck('weld: runs', m.n, 1, 0); m.press('stop', 1); ck('weld: coil dead, still in', m.Vc < 1 && m.k === 1, true); m.press('stop', 0); m.sw('q1', 0); m.run(2); ck('weld: Q1 stops it', m.n, 0, 0); ck('weld: 1–2 closed when dead', m.ohm('K1:1', 'K1:2') < 0.1, true); }
// a phase lost while running: turns on, more current in the two others
{ const m = go(''); m.fault = 'pole'; m.dirty = true; m.step(0.05); m.run(0.5); ck('phase lost while running: keeps turning', m.n, 1, 0); ck('… about √3 times the current', m.I[0] / 21 > 1.5 && m.I[0] / 21 < 2.3, true); console.log('   ', m.I.map(x => x.toFixed(1)).join(' '), 'A,', ['U', 'V', 'W'].map((p, i) => m.volt('X1:' + p, 'X1:' + 'VWU'[i]).toFixed(0)).join(' '), 'V'); }
// every repair works, every fault can be found
Object.entries(S.FAULTS).forEach(([k, f]) => { const m = S({ fault: k }); m.run(1); ck(`${k}: wrong repair does nothing`, m.fix(f.fix === 's2' ? 's1' : 's2'), false); ck(`${k}: right repair`, m.fix(f.fix), true); m.sw('q1', 0); m.run(3); m.sw('q1', 1); m.sw('f3', 1); m.sw('f2', 1); m.th = 0; m.reset(); m.press('start', 1); m.press('start', 0); m.run(4); ck(`${k}: starts and holds after it`, m.good(), true); });
console.log(bad ? `START CORE FAILED (${bad})` : 'START CORE PASSED'); process.exit(bad ? 1 : 0);
