/* ETO Handbook – earth fault hunt simulator, calculation core (no screen, tested by tests/ef.js).
   Two separate networks without earthed neutral: 440 V on the main switchboard and 230 V behind the transformer (220 V section). Every cable and consumer has a capacitance and an insulation resistance to the hull. The voltages to the hull, the leakage current of each feeder and the reading of the insulation monitor come from solving this network.
   From makers: insulation monitor DEIF SIM-Q MKII (answer time under 15 s at 1 µF and up to 30 min at 500 µF in Normal mode, under 4 s at 1 µF in Fast mode, 300 kohm inside), fault locator Bender EDS309 (locating current limited to 25 or 10 mA, 67 % of it shown in a three-phase network, 30 s for one measurement, response value 5 mA, curves of the largest fault that is still found).
   Examples by us: list of the consumers, their capacitances and insulation, places and sizes of the faults, alarm at 0.2 Mohm. */
(function () {
  const C = { f: 60, E: { 440: 440 / Math.sqrt(3), 230: 230 / Math.sqrt(3) }, R0: 150, al: 0.2, resp: 5, show: 0.67, tm: 30, k: 0.65, Ri: 2, cyc: 90, meg: 500 }, W = 2 * Math.PI * C.f * 1e-6, PH = ['L1', 'L2', 'L3'];
  // ---- the ship: id, name, consumer, kind (3D picture), C = capacitance of cable and of consumer in µF per phase, ess: sg = steering gear, no = never switch off ----
  const N = {}, add = (id, up, sys, n, c, kind, Cc, Cl, o) => { N[id] = Object.assign({ id, up, sys, n, c, kind, Cc, Cl }, o); };
  add('G1', '', 440, 'GENERATOR 1', 'generator 1', 'motor', 0, 0.03, { src: 1 }); add('G2', '', 440, 'GENERATOR 2', 'generator 2', 'motor', 0, 0.03, { src: 1 });
  add('A0', 'main', 440, 'STEERING GEAR 1', 'pump motor of steering gear 1', 'motor', 0.05, 0.02, { ess: 'sg' });
  add('A1', 'main', 440, 'EMERGENCY SWBD', 'emergency switchboard', 'board', 0.08, 0.01, { ess: 'no', db: 1 });
  add('A2', 'main', 440, 'BALLAST PUMP', 'motor of the ballast pump', 'motor', 0.06, 0.04);
  add('A3', 'main', 440, 'CRANE 1', 'terminal box of crane 1', 'box', 0.12, 0.05);
  add('A4', 'main', 440, 'E/R DISTRIB. 1', 'engine room distribution board', 'board', 0.04, 0.01, { db: 1 });
  add('A5', 'main', 440, 'AIR COMPR. 1', 'motor of air compressor 1', 'motor', 0.03, 0.03);
  add('A6', 'main', 440, 'BOILER', 'fuel oil heater of the boiler', 'heater', 0.04, 0.02);
  add('B0', 'main', 440, 'STEERING GEAR 2', 'pump motor of steering gear 2', 'motor', 0.05, 0.02, { ess: 'sg' });
  add('B1', 'main', 440, '220 V TRANSFORMER', 'transformer 440/230 V', 'board', 0.02, 0.02, { ess: 'no', lv: 1 });
  add('B2', 'main', 440, 'CRANE 2', 'terminal box of crane 2', 'box', 0.12, 0.05);
  add('B3', 'main', 440, 'WINDLASS', 'pump motor of the windlass', 'motor', 0.1, 0.03);
  add('B4', 'main', 440, 'AIR CONDITIONING', 'air conditioning compressor with its crankcase heater', 'heater', 0.06, 1.8);
  add('B5', 'main', 440, 'GALLEY', 'galley distribution board', 'board', 0.05, 0.01, { db: 1 });
  add('B6', 'main', 440, 'LAUNDRY', 'laundry distribution board', 'board', 0.04, 0.01, { db: 1 });
  add('B7', 'main', 440, 'WELDING SOCKETS', 'welding socket on deck', 'sock', 0.08, 0.01);
  add('E1', 'A1', 440, 'EMERG. FIRE PUMP', 'motor of the emergency fire pump', 'motor', 0.05, 0.02); add('E2', 'A1', 440, 'EMERG. LIGHTING', 'transformer of the emergency lighting', 'board', 0.02, 0.01, { ess: 'no' }); add('E3', 'A1', 440, 'BATTERY CHARGER', 'battery charger', 'board', 0.01, 0.05); add('E4', 'A1', 440, 'EMERG. AIR COMPR.', 'motor of the emergency air compressor', 'motor', 0.02, 0.01); add('E5', 'A1', 440, 'BOAT WINCH', 'motor of the boat winch', 'motor', 0.05, 0.01);
  add('D1', 'A4', 440, 'BILGE PUMP', 'motor of the bilge pump', 'motor', 0.02, 0.01); add('D2', 'A4', 440, 'FO TRANSFER PUMP', 'motor of the fuel oil transfer pump', 'motor', 0.02, 0.01); add('D3', 'A4', 440, 'FO PURIFIER 1', 'motor of fuel oil purifier 1', 'motor', 0.02, 0.01); add('D4', 'A4', 440, 'SEWAGE UNIT', 'motor of the sewage unit', 'motor', 0.03, 0.01); add('D5', 'A4', 440, 'WORKSHOP', 'socket in the workshop', 'sock', 0.03, 0.02);
  add('K1', 'B5', 440, 'OVEN', 'heating elements of the oven', 'heater', 0.01, 0.02); add('K2', 'B5', 440, 'COOKING RANGE', 'heating plates of the range', 'heater', 0.01, 0.02); add('K3', 'B5', 440, 'DISHWASHER', 'heater of the dishwasher', 'heater', 0.01, 0.01); add('K4', 'B5', 440, 'WATER BOILER', 'heater of the water boiler', 'heater', 0.01, 0.01); add('K5', 'B5', 440, 'EXHAUST FAN', 'motor of the exhaust fan', 'motor', 0.02, 0.01);
  add('W1', 'B6', 440, 'WASHING M. 1', 'washing machine 1', 'heater', 0.01, 0.01); add('W2', 'B6', 440, 'WASHING M. 2', 'washing machine 2', 'heater', 0.01, 0.01); add('W3', 'B6', 440, 'DRYER 1', 'heater of dryer 1', 'heater', 0.01, 0.01); add('W4', 'B6', 440, 'DRYER 2', 'heater of dryer 2', 'heater', 0.01, 0.01); add('W5', 'B6', 440, 'IRONING PRESS', 'heater of the ironing press', 'heater', 0.01, 0.01);
  add('L1', 'lv', 230, 'DECK LIGHTS', 'floodlight on deck', 'light', 0.15, 0.03); add('L2', 'lv', 230, 'E/R LIGHTS', 'light fitting in the engine room', 'light', 0.1, 0.05); add('L3', 'lv', 230, 'CABIN LIGHTS', 'light fitting in a cabin', 'light', 0.12, 0.05);
  add('N1', 'lv', 230, 'NAVIG. LIGHTS', 'navigation lights panel', 'board', 0.08, 0.01, { ess: 'no' }); add('N2', 'lv', 230, 'BRIDGE EQUIPM.', 'distribution of the bridge equipment', 'board', 0.05, 0.12, { ess: 'no' }); add('N3', 'lv', 230, 'WINDOW HEATERS', 'heater of a wheelhouse window', 'heater', 0.03, 0.01);
  add('S1', 'lv', 230, 'DECK SOCKETS', 'socket on deck', 'sock', 0.12, 0.01); add('S2', 'lv', 230, 'E/R SOCKETS', 'socket in the engine room', 'sock', 0.08, 0.02); add('S3', 'lv', 230, 'CABIN SOCKETS', 'socket in a cabin', 'sock', 0.1, 0.06);
  const IDS = Object.keys(N), kids = id => IDS.filter(k => N[k].up === id), PLACES = { main: 'Main switchboard, 440 V', lv: '220 V section', A1: 'Emergency switchboard', A4: 'Engine room distribution board', B5: 'Galley distribution board', B6: 'Laundry distribution board' };

  // ---- problems: at = where, part = cable or load, R = kohm from L1, L2, L3 to the hull (0 = none), run = only while the consumer is on (1) or off (0), say = complaint ----
  const FAULTS = {
    crane: { sys: 440, say: 'st', f: [['B2', 'load', [0, 0.03, 0]]], t: 'Water in the terminal box of crane 2', why: 'The cable gland was loose. Salt water stood on the terminals. The phase voltages show it clearly: L2 has nearly no voltage to the hull.' },
    crane1: { sys: 440, say: 'st', f: [['A3', 'cable', [0, 0, 22]]], t: 'Damaged cable to crane 1', why: 'The outer sheath was cut and water went in. The leakage current misleads here: other feeders have more of it, because of their capacitance.' },
    wind: { sys: 440, say: 'st', f: [['B3', 'load', [0.15, 0, 0]]], t: 'Water in the terminal box of the windlass', why: 'The cover seal was hard and old. Green sea did the rest.' },
    weld: { sys: 440, say: 'st', f: [['B7', 'load', [0, 0, 10]]], t: 'Salt and dirt in the welding socket on deck', why: 'The cap was not closed after the last work.' },
    bilge: { sys: 440, say: 'st', f: [['D1', 'load', [12, 0, 0]]], t: 'Wet winding of the bilge pump motor', why: 'Spray water from a leaking seal. The main board shows only the feeder of the distribution board. The circuit must be found there.' },
    feed: { sys: 440, say: 'st', f: [['B6', 'cable', [0, 15, 0]]], t: 'Damaged supply cable of the laundry board', why: 'The feeder shows the current, but no circuit on the laundry board does. So the fault lies between the two boards.' },
    boil: { sys: 440, say: 'st', f: [['A6', 'load', [0, 0, 8]]], t: 'Bad element in the fuel oil heater of the boiler', why: 'The sheath of the element had a crack.' },
    comp: { sys: 440, say: 'st', f: [['A5', 'load', [45, 45, 45]]], t: 'Wet winding of air compressor 1, all three phases', why: 'All three phases are equally bad. The three voltages to the hull stay equal, so the voltmeters show nothing. The monitor and the locator do.' },
    steer: { sys: 440, say: 'st', f: [['A0', 'load', [0, 0, 6]]], t: 'Earth fault in the motor of steering gear 1', why: 'Found with the ship steering all the time. First change over, then isolate.' },
    emsb: { sys: 440, say: 'st', f: [['E1', 'load', [0, 9, 0]]], t: 'Wet winding of the emergency fire pump motor', why: 'The feeder to the emergency switchboard stays on. The locator finds the circuit without any switching.' },
    oven: { sys: 440, say: 'cg', f: [['K1', 'load', [8, 0, 0], 1]], t: 'Heating element of the galley oven', why: 'The fault is there only while the thermostat has switched the element on.' },
    dryer: { sys: 440, say: 'cg', f: [['W4', 'load', [0, 0, 14], 1]], t: 'Heater of dryer 2 in the laundry', why: 'The fault is there only while the heater is on.' },
    crank: { sys: 440, say: 'cg', f: [['B4', 'load', [0, 11, 0], 0]], t: 'Crankcase heater of the air conditioning compressor', why: 'This heater is on only while the compressor stands still. So the alarm comes when the machine stops.' },
    two: { sys: 440, say: 'st', f: [['A2', 'load', [18, 0, 0]], ['B3', 'cable', [20, 0, 0]]], t: 'Two faults: motor of the ballast pump and cable of the windlass', why: 'After the first repair the reading rises, but the alarm stays. Never stop before the monitor is good again.' },
    gen: { sys: 440, say: 'st', f: [['G1', 'load', [0, 7, 0]]], t: 'Winding of generator 1', why: 'No feeder shows it. The monitor becomes good when another generator takes over.' },
    light: { sys: 230, say: 'lv', f: [['L1', 'load', [5, 0, 0]]], t: 'Water in a floodlight on deck', why: 'The 220 V section is a network of its own. Its monitor gives the alarm and the 440 V monitor stays good.' },
    sock: { sys: 230, say: 'lv', f: [['S1', 'load', [0, 0.05, 0]]], t: 'Damaged hand lamp in a deck socket', why: 'Portable equipment with long cables is a common cause. Pull the plugs first.' },
    heat: { sys: 230, say: 'lv', f: [['N3', 'load', [0, 0, 9]]], t: 'Heater of a wheelhouse window', why: 'A broken corner of the glass let water reach the heating film.' }
  };

  const cx = (a, b) => ({ a, b }), abs = z => Math.hypot(z.a, z.b), ANG = [0, -2 * Math.PI / 3, 2 * Math.PI / 3];
  function EF(o) {
    o = o || {}; const M = { t: 0, br: {}, on: {}, man: {}, ask: {}, lock: {}, dead: {}, gen: 'G1', sg: 'A0', inj: 0, imax: 25, cl: '', md: 'L', hold: 0, F: [], cut: [], imd: {}, loc: { t: 0, v: null, n: null, mem: 0 } }; IDS.forEach(k => { M.br[k] = 1; M.on[k] = 1; }); M.br.G2 = 0;
    M.put = k => { FAULTS[k].f.forEach(([at, part, R, run]) => { M.F.push({ at, part, R, run }); if (run !== undefined) { M.cyc = at; M.on[at] = run; } }); };
    const up = id => !id || id === 'main' ? 1 : id === 'lv' ? up('B1') : M.br[id] && up(N[id].up); M.live = up; // voltage at the consumer side of this breaker
    const inside = (id, top) => { for (let k = id; k; k = N[k] ? N[k].up : k === 'lv' ? 'B1' : '') if (k === top) return true; return false; }; M.inside = inside;
    // faults that touch the network now
    const act = f => up(f.at) && (f.part === 'cable' || f.run === undefined || M.on[f.at] === f.run); M.act = act;
    // admittance of one node per phase: conductance 1/ohm, susceptance 1/ohm
    const node = id => { const n = N[id]; if (!up(id)) return null; const g = 1 / (C.R0 * 1e6) / 3, y = [g, g, g], b = W * (n.Cc + (M.on[id] ? n.Cl : 0)); M.F.forEach(f => { if (f.at === id && act(f)) f.R.forEach((r, k) => { if (r) y[k] += 1 / (r * 1e3); }); }); return { id, y, b }; };
    const net = M.net = s => { const L = IDS.filter(k => N[k].sys === s).map(node).filter(Boolean), E = C.E[s], e = ANG.map(a => cx(E * Math.cos(a), E * Math.sin(a))); let na = 0, nb = 0, G = 0, B = 0; L.forEach(q => q.y.forEach((g, k) => { G += g; B += q.b; na += g * e[k].a - q.b * e[k].b; nb += g * e[k].b + q.b * e[k].a; })); if (!L.length || (s === 230 && !up('B1'))) return { off: 1, V: [0, 0, 0], R: Infinity, C: 0, L: [], G: 0 }; const d = G * G + B * B, un = cx(-(na * G + nb * B) / d, -(nb * G - na * B) / d), v = e.map(z => cx(z.a + un.a, z.b + un.b)); return { L, v, V: v.map(abs), G, R: 1 / G / 1e6, C: B / W }; };
    // leakage current through a clamp around the cable of node id, mA
    M.leak = id => { if (!N[id] || N[id].src) return null; const q = net(N[id].sys); let a = 0, b = 0; q.L.forEach(n => { if (inside(n.id, id)) n.y.forEach((g, k) => { a += g * q.v[k].a - n.b * q.v[k].b; b += g * q.v[k].b + n.b * q.v[k].a; }); }); return Math.hypot(a, b) * 1e3; };
    // shown locating current: all of it at the earth lead of the injector ('pe'), the share of the faults behind the clamp elsewhere, mA
    M.locate = id => { if (!M.inj) return 0; const q = net(M.inj); if (q.off) return 0; const tot = Math.min(C.show * M.imax, C.k * M.inj / (1 / q.G / 1e3 + C.Ri)); if (id === 'pe') return tot; if (!N[id] || N[id].sys !== M.inj || N[id].src) return 0; let g = 0; q.L.forEach(n => { if (inside(n.id, id)) g += n.y[0] + n.y[1] + n.y[2]; }); return tot * g / q.G; };
    // insulation monitor: time to the final value from the maker's two points, straight line between them
    const Tn = c => 15 + (1800 - 15) * Math.max(0, c - 1) / 499; M.Tn = Tn;
    [440, 230].forEach(s => { M.imd[s] = { R: net(s).R, md: 'N' }; }); if (o.fault) M.put(o.fault);
    M.meter = s => { const q = M.imd[s]; return q.md === 'T' ? C.al : q.R; }; M.valid = s => M.inj !== s && !net(s).off; M.alarm = s => M.valid(s) && M.meter(s) <= C.al;
    const fresh = () => { M.loc.t = C.tm; M.loc.v = null; M.loc.lo = Infinity; }; M.fresh = fresh;
    M.step = dt => {
      M.t += dt; if (M.cyc && !M.man[M.cyc]) { M.ct = (M.ct || 0) + dt; if (M.ct > C.cyc) { M.ct = 0; M.on[M.cyc] = M.on[M.cyc] ? 0 : 1; } }
      [440, 230].forEach(s => { const q = net(s), m = M.imd[s]; if (q.off || M.inj === s) return; const T = Tn(q.C) * (m.md === 'F' ? 4 / 15 : 1), x = Math.log(m.R), y = Math.log(Math.min(q.R, 50)); m.R = Math.exp(x + (y - x) * Math.min(1, dt * 4 / T)); });
      if (M.hold) return; const l = M.loc; l.n = N[M.cl] ? M.leak(M.cl) : null; if (M.md === 'L' && M.inj && M.cl) { l.lo = Math.min(l.lo, M.locate(M.cl)); l.t -= dt; if (l.t <= 0) { l.v = l.lo; l.t = C.tm; l.lo = Infinity; if (l.v >= C.resp) l.mem = 1; } } else if (!M.inj || !M.cl) { l.v = null; l.t = C.tm; l.lo = Infinity; }
    };
    M.run = t => { for (let i = 0; i < t / 0.5; i++) M.step(0.5); };
    // ---- actions: answer { ok, t (text), c (points lost, reason) } ----
    const say = (ok, t, c, why) => { if (c && !M.cut.some(q => q[1] === why)) M.cut.push([c, why]); return { ok, t, c: c || 0 }; }, nm = id => N[id].n;
    M.askFor = id => { const n = N[id]; if (n.ess === 'no') return say(0, `${n.n} must stay on. Search behind it with the locator.`); if (n.ess === 'sg') { const b = id === 'A0' ? 'B0' : 'A0'; if (!M.br[b]) return say(0, `${nm(b)} is switched off. Switch it on first.`); M.sg = b; M.ask[id] = 1; return say(1, `Bridge: “${nm(b)[0] + nm(b).slice(1).toLowerCase()} is running. You may switch off the other one.”`); } if (n.src) return say(1, 'Change over to the other generator first.'); M.ask[id] = 1; return say(1, `The user says: “You may switch off ${n.n}.”`); };
    M.sw = id => { const n = N[id]; if (n.src) { if (M.gen === id) return say(0, `${n.n} carries the ship. First change over.`); return say(0, `${n.n} stands still.`); }
      if (!M.br[id]) { if (M.lock[id]) return say(0, 'It is locked. First remove the lock.'); M.br[id] = 1; M.dead[id] = 0; return say(1, `${n.n} is on.`); }
      if (n.ess === 'no') return say(0, `Stop! ${n.n} must never be switched off for a search.`, 25, 'Tried to switch off what must stay on'); if (n.ess === 'sg' && M.sg === id) return say(0, `Stop! ${n.n} is steering the ship. Change over first.`, 25, 'Tried to switch off the running steering gear');
      M.br[id] = 0; if (!M.ask[id] && n.ess !== 'sg') return say(1, `${n.n} is off, but nobody was asked.`, 10, 'Switched off without asking the user'); return say(1, `${n.n} is off.`); };
    M.change = () => { M.gen = M.gen === 'G1' ? 'G2' : 'G1'; M.br.G1 = M.gen === 'G1' ? 1 : 0; M.br.G2 = 1 - M.br.G1; M.lock[M.gen] = 0; M.dead[M.gen] = 0; return say(1, `${nm(M.gen)} has taken over. The other one is stopped.`); };
    M.iso = id => { if (M.lock[id]) { M.lock[id] = 0; M.dead[id] = 0; return say(1, 'The lock is removed.'); } if (N[id].src && M.gen === id) return say(0, `${N[id].n} carries the ship. First change over.`); if (M.br[id]) { const r = M.sw(id); if (!r.ok) return r; M.lock[id] = 1; return Object.assign(r, { t: r.t + ' Locked and tagged.' }); } M.lock[id] = 1; return say(1, 'Locked and tagged.'); };
    M.prove = id => { if (!M.lock[id]) return say(0, up(id) ? 'There is voltage. First switch off and lock.' : 'It is off, but not locked. First lock it.'); M.dead[id] = 1; return say(1, 'Tester checked, no voltage between the phases and to the hull, tester checked again.'); };
    M.megger = (id, part) => { if (!M.dead[id]) return say(0, 'Stop! First switch off, lock and prove dead.', 15, 'Insulation test before proving dead'); const f = M.F.filter(q => q.at === id && q.part === part), g = f.reduce((a, q) => a + q.R.reduce((x, r) => x + (r ? 1 / r : 0), 0), 0), R = g ? 1 / g / 1e3 : part === 'cable' ? 320 : N[id].kind === 'motor' ? 140 : 60; M.mg = { id, part, R }; return Object.assign(say(1, ''), { R }); };
    M.repair = (id, part) => { if (!M.dead[id]) return say(0, 'Stop! First switch off, lock and prove dead.', 15, 'Repair started before proving dead'); const n = M.F.length; M.F = M.F.filter(q => !(q.at === id && q.part === part)); if (M.F.length === n) { M.bad = (M.bad || 0) + 1; M.cut.push([20, `Good part repaired: ${part === 'cable' ? 'cable of ' : ''}${N[id].n}`]); return { ok: 0, t: 'Done, but it was good. Time and spare parts lost.', c: 20 }; } if (id === M.cyc) M.cyc = ''; M.mg = null; return say(1, part === 'cable' ? 'Cable repaired and tested: good.' : `Repaired and tested: ${N[id].c} is good.`); };
    M.toggle = id => { M.man[id] = 1; M.on[id] = M.on[id] ? 0 : 1; return say(1, `${N[id].n}: consumer ${M.on[id] ? 'on' : 'off'}.`); };
    // everything back in service and good?
    M.done = () => { const a = Object.keys(M.lock).filter(k => M.lock[k]), b = IDS.filter(k => !N[k].src && !M.br[k]); if (M.inj) return say(0, 'The injector is still connected. The monitor cannot measure like this.'); if (a.length) return say(0, `Still locked: ${N[a[0]].n}.`); if (b.length) return say(0, `Still switched off: ${N[b[0]].n}.`); if (M.imd[440].md !== 'N' || M.imd[230].md !== 'N') return say(0, 'Put the monitor back to Normal.'); if (M.F.length || M.alarm(440) || M.alarm(230)) return say(0, M.F.some(act) || M.alarm(440) || M.alarm(230) ? 'The monitor is not good yet.' : 'The monitor looks good now, but the cause is not found. The alarm will come again.', 10, 'Reported ready too early'); if (Math.min(M.meter(440), M.meter(230)) < 1) return say(0, 'Wait until the monitor shows its final value.'); return say(1, 'Both monitors are good.'); };
    return M;
  }
  ETO.EfCore = Object.assign(EF, { C, N, IDS, FAULTS, PLACES, kids, PH });
})();
