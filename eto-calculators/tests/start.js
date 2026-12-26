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
{ const m = S({ fault: 'dirt' }); ck('dirt: 230 V behind S1 without load', m.volt('S1:2', 'X2:0'), 230, 2); m.press('start', 1); ck('dirt: does not close', m.k, 0, 0); ck('dirt: coil far below 184 V', m.Vc < 160 && m.Vc > 90, true); ck('dirt: hums', m.hum === 'K1', true); }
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
// ---- star-delta ----
const sd = (f, s = 9) => { const m = S({ type: 'sd', fault: f }); m.press('start', 1); m.press('start', 0); m.run(s); return m; }, off = m => { m.sw('q1', 0); m.run(4); return m; };
{ const m = S({ type: 'sd' }); m.press('start', 1); m.press('start', 0); ck('sd: line and star first', m.K.K1 && m.K.K3 && !m.K.K2, true); ck('sd: a third of 91 A', m.I[0], 91 / 3, 1); ck('sd: 400 / √3 over a winding', m.volt('M:U1', 'M:U2'), 229, 3); m.run(7); ck('sd: then line and delta', m.K.K1 && m.K.K2 && !m.K.K3, true); m.run(2); ck('sd: 400 V over a winding, less the drop in the cables', m.volt('M:U1', 'M:U2'), 398, 2); ck('sd: relay sees 21 / √3 = 12.1 A', m.I[0], 12.1, 0.2); ck('sd: whole motor current before K1', m.amp('X1:L1'), 21, 0.4); m.run(60); ck('sd: does not trip', m.trip, 0, 0); ck('sd: good', m.good(), true); off(m); ck('sd: one winding, Ω', m.ohm('X1:U1', 'X1:U2'), 0.858 + 0.16, 0.02); ck('sd: no way from winding to winding', m.ohm('X1:U1', 'X1:V1') > 1e6, true); }
{ const m = sd('tim'); ck('tim: stays in star', m.K.K3 && !m.K.K2, true); ck('tim: 230 V over 17–28', m.volt('K4T:17', 'K4T:28'), 230, 2); m.run(15); ck('tim: trips', m.trip, 1, 0); }
{ const m = sd('starw'); ck('starw: coil dead, still in', m.volt('K3:A1', 'K3:A2') < 1 && m.K.K3 === 1, true); ck('starw: keeps delta out', m.K.K2, 0, 0); }
{ const m = sd('dcoil'); ck('dcoil: 230 V, no pull', m.volt('K2:A1', 'K2:A2') > 225 && !m.K.K2, true); off(m); ck('dcoil: OL', m.ohm('K2:A1', 'K2:A2') > 50e6, true); }
{ const m = sd('dint'); ck('dint: 230 V over 21–22 of K3', m.volt('K3:21', 'K3:22'), 230, 2); }
{ const m = sd('scoil', 4); ck('scoil: no current in star time', m.I[0], 0, 0.1); m.run(2.2); ck('scoil: then 91 / √3 A in each line', m.I[0], 52.7, 1); }
{ const m = sd('swap6', 2); ck('swap6: star normal', m.I[1], 30.8, 1); m.run(5); ck('swap6: one winding without voltage', m.volt('M:V1', 'M:V2'), 0, 5); m.run(12); ck('swap6: trips', m.trip, 1, 0); off(m); ck('swap6: V1 to W2 shows a winding', m.ohm('X1:V1', 'X1:W2'), 1.02, 0.03); }
{ const m = sd('sdset', 8); ck('sdset: 12.2 / 10', m.hi, 1.22, 0.02); m.run(15); ck('sdset: trips', m.trip, 1, 0); }
// ---- forward and reverse ----
const fr = (f, b, s = 5) => { const m = S({ type: 'fr', fault: f }); m.press(b, 1); m.press(b, 0); m.run(s); return m; };
{ const m = fr('', 'start'); ck('fr: supply', m.n, 1, 0); m.press('start', 1); m.press('rev', 1); ck('fr: both buttons: nothing', m.K.K1 + m.K.K2, 0, 0); m.press('start', 0); m.press('rev', 0); m.press('rev', 1); m.press('rev', 0); ck('fr: only K2 in', m.K.K2 && !m.K.K1, true); m.run(7); ck('fr: exhaust', m.n, -1, 0); ck('fr: L1 comes out at W', m.volt('X1:L1', 'X1:W') < 5 && m.volt('X1:L1', 'X1:U') > 390, true); }
{ const m = fr('rcoil', 'start'); m.press('rev', 1); ck('rcoil: 230 V, no pull', m.volt('K2:A1', 'K2:A2') > 225 && !m.K.K2, true); }
{ const m = fr('rint', 'start', 1); m.press('stop', 1); m.press('stop', 0); m.press('rev', 1); ck('rint: 230 V over 21–22 of K1', m.volt('K1:21', 'K1:22'), 230, 2); }
{ const m = S({ type: 'fr', fault: 'rbtn' }); ck('rbtn: 230 V over 1–2 of S2', m.volt('S2:1', 'S2:2'), 230, 2); }
{ const m = S({ type: 'fr', fault: 'rfwd' }); m.press('start', 1); ck('rfwd: 230 V over 21–22 of K2', m.volt('K2:21', 'K2:22'), 230, 2); }
{ const m = S({ type: 'fr', fault: 'rmech' }); m.press('rev', 1); ck('rmech: 230 V less the drop of the closing current, buzzes', m.volt('K2:A1', 'K2:A2') > 215 && m.hum === 'K2' && !m.K.K2, true); m.press('rev', 0); m.sw('q1', 0); ck('rmech: coil good', m.ohm('K2:A1', 'K2:A2'), 563, 2); m.locked(1); ck('rmech: cannot be pushed in', m.push(1, 'K2'), false); }
{ const m = fr('rpole', 'rev', 1); ck('rpole: does not turn', m.n, 0, 0); ck('rpole: voltage over 5–6', m.volt('K2:5', 'K2:6') > 300, true); }
{ const m = fr('swap', 'rev'); ck('swap: runs the wrong way', m.n, 1, 0); ck('swap: L1 comes out at U', m.volt('X1:L1', 'X1:U') < 5, true); }
{ const m = S({ type: 'fr', fault: 'damp' }); ck('damp: 230 V over X2:1–X2:2', m.volt('X2:1', 'X2:2'), 230, 2); }
// ---- duty and standby ----
const ds = (f, s = 14) => { const m = S({ type: 'ds', fault: f }); m.run(1); m.sw('q1', 0); m.run(s); return m; };
{ const m = S({ type: 'ds' }); ck('ds: pump 1 alone, 3 bar', m.p === 3 && !m.K.K2, true); ck('ds: good', m.good(), true); m.run(1); m.sw('q1', 0); m.run(5); ck('ds: waits for the timer', m.K.K2, 0, 0); m.run(10); ck('ds: standby runs', m.mot[1].n === 1 && m.K.K4 === 1, true); m.sw('q1', 1); m.run(4); ck('ds: it stays in, both run', m.K.K2 === 1 && m.p > 3.5, true); m.turn(0); ck('ds: 0 stops both', m.K.K1 + m.K.K2 + m.K.K4, 0, 0); m.run(4); m.turn(2); m.run(4); ck('ds: pump 2 as duty', m.K.K2 === 1 && m.K.K1 === 0 && m.p > 2.9, true); }
{ const m = ds('psw'); ck('psw: 230 V over X2:1–X2:2', m.volt('X2:1', 'X2:2'), 230, 2); }
{ const m = ds('ttim'); ck('ttim: 230 V on the timer and over 15–18', m.volt('K3T:A1', 'K3T:A2') > 225 && m.volt('K3T:15', 'K3T:18') > 225, true); }
{ const m = ds('k4c'); ck('k4c: K4 in, 230 V over 10–6', m.K.K4 && m.volt('K4:10', 'K4:6') > 225, true); }
{ const m = ds('k2c'); ck('k2c: 230 V, no pull', m.volt('K2:A1', 'K2:A2') > 225 && !m.K.K2, true); }
{ const m = S({ type: 'ds', fault: 's0c' }); ck('s0c: 230 V over 33–34', m.volt('S0:33', 'S0:34'), 230, 2); }
{ const m = S({ type: 'ds', fault: 'both' }); ck('both: set above the pressure of one pump', m.K.K2 === 1 && m.pset > 3, true); }
{ const m = S({ type: 'ds', fault: 'coup' }); m.run(2); ck('coup: motor 1 takes its no-load current', m.mot[0].I[0], 7.6, 0.2); ck('coup: motor 2 is loaded', m.mot[1].I[0], 21, 0.4); }
// the wires drawn in the 3D cabinets are the wires of the calculation, and every wire end has its place in the cabinet
require('../assets/startboard.js');
Object.keys(S.TY).forEach(t => { const B = ETO.StartBoard.make(t), m = S({ type: t }), P = {}, f = a => { while (P[a] && P[a] !== a) a = P[a]; return a; }; m.P.forEach(([a, b, z]) => { if (z && z[0] === 0.005 && !/^[CMN]\b|PE$/.test(a + b) && !/PE$/.test(b)) P[f(a)] = f(b); }); let n = 0; const own = {};
  [...B.nets.map(q => q.split(' ').slice(2)), ...B.br.map(q => q.split(' '))].forEach(q => q.slice(1).forEach(k => { if (f(k) !== f(q[0])) { n++; console.log('   ', t, 'not joined in the calculation:', q[0], k); } })); B.nets.forEach(q => { const [w, , ...x] = q.split(' '); x.forEach(k => { const r = f(k); if (own[r] && own[r] !== w) { n++; console.log('   ', t, 'one potential, two numbers', own[r], w); } own[r] = w; }); }); ck(`${t}: wires of the cabinet = wires of the calculation`, n, 0, 0); ck(`${t}: every terminal has its place`, m.Y.T.filter(k => !B.at(k, 1)).length, 0, 0); });
// every repair works, every fault can be found
Object.entries(S.FAULTS).forEach(([k, f]) => { const m = S({ fault: k }), y = f.y, M0 = m.Y.main; m.run(1); ck(`${k}: wrong repair does nothing`, m.fix(f.fix === 'f1' ? 't1' : 'f1'), false); ck(`${k}: right repair`, m.fix(f.fix), true); m.sw(M0, 0); m.run(3); m.sw(M0, 1); m.sw('f3', 1); m.sw('f2', 1); m.th = 0; m.reset(); const b = y === 'fr' && m.want() < 0 ? 'rev' : 'start'; if (y !== 'ds') { m.press(b, 1); m.press(b, 0); } else if (m.want() === 'stand') { m.run(5); m.sw('q1', 0); } m.run(y === 'dol' ? 4 : 12); ck(`${k}: starts and holds after it`, m.good(), true); if (!S.FIX[y][f.fix]) { bad++; console.log('BAD no repair in the list', k); } });
console.log(bad ? `START CORE FAILED (${bad})` : 'START CORE PASSED'); process.exit(bad ? 1 : 0);
