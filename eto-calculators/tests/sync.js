/* Synchronising simulator: the calculation core against hand calculations and the rules it is built on. Run: node tests/sync.js */
global.ETO = {}; require('../assets/synccore.js');
const S = ETO.SyncCore, C = S.C; let bad = 0;
const ck = (n, v, want, tol) => { const ok = typeof want === 'boolean' ? v === want : Math.abs(v - want) <= tol; if (!ok) bad++; console.log(`${ok ? 'ok ' : 'BAD'} ${n}: ${typeof v === 'number' ? +v.toFixed(4) : v}${typeof want === 'boolean' ? '' : ` (by hand ${want})`}`); };
const kinds = m => m.ev.map(e => e.k + (e.n || '') + (e.why ? ':' + e.why : '')).join(' ');
// ready generator 2, closed at an angle with a frequency difference
const go = (deg, df, o = {}) => { const m = S(Object.assign({ fs: 60 }, o)); m.start(2); m.run(14); const g = m.g[2]; g.fs = m.bus.f + df; g.f = g.fs; m.run(2); if (deg !== null) for (let k = 0; k < 4e5; k++) { m.run(0.0005); if (Math.abs(S.wrap(m.angle(g) + m.slip(g) * 360 * C.make - deg)) < 0.3) break; } m.close(2); m.run(0.12); return m; };

// constants
ck('rated current 1000 kVA / (√3 · 440 V), A', C.IN, 1312.2, 0.1);
ck('H = ½ · 422 · 94.25² / 1000 kVA, s', C.H, 1.874, 0.002);
ck('X″d on 1000 kVA = 0.133 / 1.338', C.x2, 0.0994, 0.0001);
// surge = 2 · sin(δ/2) / (2 · X″d)
[[10, 0.877], [30, 2.604], [60, 5.030], [90, 7.114], [180, 10.060]].forEach(([d, i]) => ck(`shock at ${d}°, times rated current`, S.surge(1, 1, d), i, 0.01));
ck('180° equals a three-phase short circuit at the terminals (1 / X″d)', S.surge(1, 1, 180), 1 / C.x2, 1e-9);
// steady state alone
{ const m = S(); m.run(5); const g = m.g[1]; ck('alone: 520 kW', g.P * 1000, 520, 1); ck('alone: 60 Hz', m.bus.f, 60, 0.01); ck('alone: 440 V', m.bus.V * 440, 440, 0.5); ck('alone: 853 A = 650 kVA / (√3 · 440 V)', g.I * C.IN, 852.9, 2); ck('no-load speed 60 · (1 + 4 % · 520/800)', g.fs, 61.56, 0.001); }
// closing angle: 0.2 Hz = 72° per second, make-time 80 ms = 5.76°
{ const m = go(null, 0.2), g = m.g[2]; g.cb = 0; m.g[2].trip = ''; const n = S({ fs: 60 }); n.start(2); n.run(14); const h = n.g[2]; h.fs = h.f = 60.2; n.run(2); const a0 = n.angle(h); n.close(2); n.run(0.0805); ck('angle that passes while the breaker closes at 0.2 Hz', S.wrap(n.rec.a - a0), 5.76, 0.15); }
// sharing with droop: 2.4 Hz per 800 kW, so 0.0030 Hz per kW
{ const m = go(0, 0.1); m.run(8); ck('after closing at +0.1 Hz: P2 = (0.1/2) / 0.003', m.g[2].P * 1000, 16.7, 1); m.g[2].fs = m.g[1].fs = 60 + 0.78; m.run(10); ck('equal setting: half the load each', m.g[2].P * 1000, 260, 1); ck('equal sharing: 60 Hz', m.bus.f, 60, 0.01);
  m.g[2].fs = 61.56; m.g[1].fs = 60; m.run(10); ck('all load moved over: generator 1 at zero', m.g[1].P * 1000, 0, 1); m.open(1); m.run(5); ck('generator 2 alone: 520 kW', m.g[2].P * 1000, 520, 1); ck('no trip', /trip|blackout/.test(kinds(m)), false); }
// reactive power and power factor
{ const m = S(); m.run(5); const g = m.g[1], p = S.pf(g.P, g.Q, g.I); ck('alone: 390 kvar = 520 · 0.75', g.Q * 1000, 390, 1); ck('alone: cos φ', p.v, 0.8, 0.002); ck('alone: inductive', p.k === 1, true); ck('phase angle, degrees', p.deg, 36.87, 0.2); ck('no current: no reading', S.pf(0, 0, 0) === null, true);
  const n = go(0, 0.1), a = n.g[1], b = n.g[2]; a.fs = b.fs = 60.78; b.vs = a.vs; n.run(12); ck('same settings: 195 kvar each', b.Q * 1000, 195, 2); ck('voltage a little higher with half the kvar: 440 · (1 + 4 % · 0.195)', n.bus.V * 440, 443.4, 0.3); ck('… 423 A each = 325 kVA / (√3 · 443.4 V)', b.I * C.IN, 423.2, 1); ck('… cos φ 0.8 each', S.pf(b.P, b.Q, b.I).v, 0.8, 0.005);
  b.vs = a.vs - 0.02; n.run(8); ck('2 % lower setting: 0.02 / 0.04 = 500 kvar difference', (a.Q - b.Q) * 1000, 500, 12); ck('… that generator goes capacitive', S.pf(b.P, b.Q, b.I).k === -1, true); ck('… the ship still takes 390 kvar', (a.Q + b.Q) * 1000, 390, 4); }
// protection
{ const m = go(0, -1); m.run(8); ck('1 Hz too slow: reverse power trip of generator 2', /trip2:reverse/.test(kinds(m)), true); ck('… the ship keeps its supply', !m.dead && m.g[1].cb === 1, true); const r = m.ev.find(e => e.k === 'trip'), c = m.ev.find(e => e.k === 'close'); ck('… after the delay of 5 s, counted when the swinging is over', r.t - c.t > 5 && r.t - c.t < 8, true); }
{ const m = go(70, 0.1); m.run(3); ck('70°: generator 2 trips, generator 1 stays', /trip2:short/.test(kinds(m)) && !m.dead, true); }
{ const m = go(180, 0.1); m.run(1); ck('180°: both trip, blackout', m.dead, true); }
{ const m = go(5, 0.1); m.run(20); ck('5°: stays connected', m.g[2].cb === 1 && !/trip/.test(kinds(m)), true); }
// voltage: 5 % lower setting against 4 % droop each: about half of 0.05 / 0.04 flows as reactive power between the sets
{ const m = go(0, 0.05, { vs: 0.95 }); m.run(6); ck('5 % too low: generator 2 takes reactive power, pu', m.g[2].Q, -0.63, 0.06); ck('… and almost no active power', Math.abs(m.g[2].P) < 0.03, true); }
// opening generator 1 while loaded
{ const m = go(0, 0.1); m.g[1].fs = m.g[2].fs = 60.78; m.run(10); m.open(1); let lo = 99; for (let i = 0; i < 500; i++) { m.run(0.01); lo = Math.min(lo, m.bus.f); } ck('260 kW thrown on generator 2: settles 0.78 Hz lower', m.bus.f, 59.22, 0.02); ck('… with a dip below that', lo < 59.1 && lo > 57, true); }
// sync check and refusals
{ const m = S({ fs: 60, check: 1 }); ck('close with the engine stopped is refused', m.close(2) === 'volt', true); m.start(2); m.run(14); m.g[2].f = m.g[2].fs = 60.1; let q; for (let i = 0; i < 2e4; i++) { m.run(0.001); if (Math.abs(m.angle(m.g[2])) > 90) { q = m.close(2); break; } } ck('sync check blocks at 90°', q === 'check', true); for (let i = 0; i < 2e4; i++) { m.run(0.001); if (Math.abs(m.angle(m.g[2])) < 8) { q = m.close(2); break; } } ck('sync check lets 8° pass', q === 'ok', true); }
{ const m = go(180, 0.1); m.run(1); m.reset(); m.g[1].trip = ''; ck('dead bus: generator 1 can close again', m.close(1) === 'ok', true); m.run(3); ck('… and the bus has voltage', m.bus.V > 0.95, true); }
// changing load: motors from the maker's table (132 kW: 96.2 %, cos φ 0.81, 7.5 times; 400 kW: 96.2 %, 0.84, 8.0 times, in star one third)
const seen = (m, x) => new RegExp(x).test(kinds(m));
{ const m = S(); ck('pump: 132 / 0.962, kW', C.pump.p * 1000, 137.2, 0.1); ck('pump starting: 137.2 / 0.81 · 7.5, kVA', C.pump.p / C.pump.pf * C.pump.k * 1000, 1270.5, 1); ck('thruster: 400 / 0.962, kW', C.thr.p * 1000, 415.8, 0.1); ck('thruster starting in star: 415.8 / 0.84 · 8 / 3, kVA', C.thr.p / C.thr.pf * C.thr.k * 1000, 1320, 1);
  m.use('pump', 1); m.run(12); const d = m.ev.find(e => e.k === 'dip'); ck('voltage dip when the pump starts, % (maker’s curve for 1270 kVA at 440 V: 15.5)', (1 - d.v / d.v0) * 100, 15.5, 3); ck('… not below −15 %', d.v > 0.85, true); ck('… frequency stays above 90 %', d.f > 54, true); ck('then 60 − 0.0030 · 137.2, Hz', m.bus.f, 59.588, 0.02); ck('and 657 kW', m.g[1].P * 1000, 657.2, 1.5); m.use('pump', 0); m.run(10); ck('pump off: 60 Hz again', m.bus.f, 60, 0.02); }
{ const m = S(); m.use('thr', 1); m.run(30); ck('thruster on one set: preferential trip', seen(m, 'pref'), true); ck('… 520 − 120 + 415.8 kW stay', m.g[1].P * 1000, 815.8, 2); ck('… over the engine limit', m.zone(m.g[1]) === 'engine', true); m.use('pump', 1); m.run(20); ck('… pump too: too much, frequency falls, trip and blackout', seen(m, 'trip1:freq blackout'), true); m.reset(); ck('… all motors are off', m.L.thr.st + m.L.pump.st, 0, 0); m.close(1); m.run(1); ck('… first 40 % of the load comes back', m.g[1].P * 1000, 208, 5); m.run(12); ck('… later all but the non-essential part', m.g[1].P * 1000, 400, 3); }
{ const m = go(0, 0.1); m.g[1].fs = m.g[2].fs = 60.78; m.g[2].vs = m.g[1].vs; m.run(10); m.use('thr', 1); m.run(20); ck('thruster on two sets: (520 + 415.8) / 2 kW each', m.g[2].P * 1000, 467.9, 2); ck('… no preferential trip', seen(m, 'pref'), false); const d = m.ev.find(e => e.k === 'dip'), n = S(); n.use('thr', 1); n.run(20); const e = n.ev.find(x => x.k === 'dip'); ck('… voltage dip about half of one set alone', (d.v0 - d.v) / (e.v0 - e.v), 0.55, 0.1); }
// automatic mode
{ const m = S({ fs: 60.4, vs: 0.98 }); m.mode(1); m.use('pump', 1); m.run(25); ck('AUT: pump alone needs no second set (143 kW spare)', m.g[2].run === 'off' && Math.abs(m.spare() * 1000 - 142.8) < 1, true); ck('… 60 Hz and 440 V again without a hand', Math.abs(m.bus.f - 60) < 0.05 && Math.abs(m.bus.V - 1) < 0.005, true);
  m.use('thr', 1); m.run(40); ck('AUT: thruster asks, set 2 starts, closes, then the thruster starts', seen(m, 'request.*start2.*ready2.*close2.*use'), true); const c = m.ev.find(e => e.k === 'close'); ck('… closed at, degrees', c.a, 0, 3); ck('… shared equally, kW difference', (m.g[1].P - m.g[2].P) * 1000, 0, 25); m.run(20); m.use('thr', 0); m.run(40); ck('… set 2 stays: only 143 kW would be spare', m.g[2].cb === 1, true); m.use('pump', 0); m.run(45); const o = m.ev.find(e => e.k === 'open'); ck('… pump off too: set 2 unloads and opens below 5 %', o.n === 2 && o.kw <= 40.5, true); ck('… and stops', m.g[2].run !== 'on', true); ck('… set 1 at 60 Hz', m.bus.f, 60, 0.05); }
{ const m = S(); m.mode(1); m.g[1].es = 1; m.stop(1); m.run(30); ck('AUT: generator 1 lost, blackout, set 2 comes by itself', m.g[2].cb === 1 && m.bus.V > 0.98, true); ck('… in seconds', m.ev.find(e => e.k === 'deadclose').t < 15, true); }
// shore supply
const quay = (o = {}) => S(Object.assign({ load: 250, shore: { a: 60 } }, o));
{ const m = quay(), g = m.g[1]; m.run(1); ck('shore: 433 V', m.g[4].V * 440, 433.4, 0.1); g.vs -= 0.015; g.fs = 59.8 + 2.4 * 250 / 800; m.run(6); for (let k = 0; k < 4e5; k++) { m.run(0.0005); if (Math.abs(S.wrap(m.angle(m.g[4]) + m.slip(m.g[4]) * 360 * C.make)) < 0.5) break; } m.close(4); m.run(3); ck('shore closed in phase, no shock', m.rec.i < 0.6 && m.g[4].cb === 1, true); g.fs = 59.9; g.vs = m.bus.V; m.run(10); ck('speed down: generator 1 without load', g.P * 1000, 0, 2); ck('shore carries 250 kW', m.g[4].P * 1000, 250, 3); m.open(1); m.run(2); ck('… no blackout', m.dead, false); ck('… shore 59.9 Hz', m.bus.f, 59.9, 0.001); }
{ const m = quay({ shore: { a: 0, f: 60, V: 1 } }); m.close(4); m.run(62); ck('longer than 60 s together: the generator breaker trips', seen(m, 'trip1:par') && m.g[4].cb === 1, true); }
{ const m = quay({ shore: { a: 0, wrong: 1 } }); ck('wrong phase order is refused', m.close(4) === 'order', true); m.swap(); ck('… after the change it closes', m.close(4) === 'ok', true); }
{ const m = quay({ shore: { a: 0, f: 60, V: 1 } }); m.close(4); m.run(1); m.g[1].fs = 62; m.run(12); ck('ship feeds the shore: shore breaker trips on reverse power', seen(m, 'trip4:reverse') && m.g[1].cb === 1, true); }
{ const m = quay(); m.open(1); m.run(1); m.close(4); m.run(2); ck('the other way, with a short blackout: shore closes on the dead bus bars', seen(m, 'blackout deadclose4'), true); }
{ const m = quay({ shore: { a: 90 } }); m.mode(1); m.run(1); m.close(4); m.run(45); ck('AUT: shore on, generator 1 unloaded, opened and stopped', seen(m, 'close4.*open1.*stop1') && !m.dead, true); m.open(4); m.run(40); ck('AUT: back to generator 1 without blackout', seen(m, 'close1.*open4') && !m.dead && m.g[1].cb === 1, true); }
// limits of the generator (points of the maker's chart)
[[0.5, 0.375, ''], [0.8, 0.6, ''], [0.82, 0.2, 'engine'], [0.6, 0.75, 'rotor'], [0.2, 0.85, 'rotor'], [0.2, 0.8, ''], [0.5, -0.5, 'stability'], [0.01, -0.4, 'excitation'], [-0.05, 0.1, 'reverse']].forEach(([p, q, z]) => ck(`limit at ${p} kW, ${q} kvar per kVA: ${z || 'inside'}`, S.zone(p, q) === z, true));
console.log(bad ? `\n${bad} BAD` : '\nSYNC CORE PASSED'); process.exit(bad ? 1 : 0);
