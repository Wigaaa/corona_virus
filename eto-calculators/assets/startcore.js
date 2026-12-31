/* ETO Handbook – motor starter fault finding simulator, calculation core (no screen, tested by tests/start.js).
   Four starters on an insulated ship network 400 V, 50 Hz, with a 230 V control circuit: dol = direct on line, sd = star-delta, fr = forward and reverse, ds = duty and standby pump. Every voltage, current and resistance comes from solving the circuit.
   From makers: motor (ABB M3AA 160MLA 4, 11 kW, type test reports), ammeter on the door (DEIF EQ72-x: direct, 0 to 25 A, scale twice as far, about 1 VA), contactors (Siemens 3RT2024 / 3RT2026, size S0: coil power, pull-in from 0.8 x Us, loss per pole), circuits of the contactor assemblies (Siemens 3RT2 manual: 3RA23 pages 75 and 76, 3RA24 pages 82 to 85 and 383),
   overload relay (Siemens 3RU2126: phase-loss sensitive, curve on page 40 of the manual, read from the figure; 0.58 x motor current in star-delta, page 53), star-delta timer (Siemens 3RP2574: 1 to 20 s, pause 50 ms), plug-in relay (Omron MY4: coil 15 920 ohm),
   control transformer (Siemens 4AM3842, 160 VA, uk 7.7 %), pressure switch (Danfoss KP 36: 1-2 closed at low pressure, difference 0.7 bar).
   Examples by us: resistance of the transformer windings, of wires, bad contacts and faults, the starting times, insulation of the cables, drop-out voltage of the coils, the pressures. */
(function () {
  const pol = (z, d) => [z * Math.cos(d), z * Math.sin(d)], add = (a, b) => [a[0] + b[0], a[1] + b[1]], sub = (a, b) => [a[0] - b[0], a[1] - b[1]], mul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]], inv = a => { const d = a[0] * a[0] + a[1] * a[1]; return [a[0] / d, -a[1] / d]; }, abs = a => Math.hypot(a[0], a[1]), sc = (a, k) => [a[0] * k, a[1] * k];
  const S3 = Math.sqrt(3), C = {
    V: 400, UC: 230, IN: 20.9, PN: 11, I0: 21.0, pf: 0.84, // full load: 400 V, 21.0 A, cos φ 0.84 (thermal test)
    In0: 7.6, pf0: 0.31, // no load: 7.2 and 7.9 A, cos φ 0.34 and 0.29 (two test reports)
    Zlr: 88 / S3 / 20.6, plr: 0.34, // locked rotor test: 88 V, 20.6 A, cos φ 0.34
    Rm: 0.5718 * 1.5, // Ω per winding, delta: mean of three readings between two terminals (0.5743, 0.5692, 0.5718) x 1.5
    Riso: 2000e6, // insulation of the motor: more than 2000 MΩ
    pick: 77, ppk: 0.82, hold: 9.8, phd: 0.25, on: 0.8, off: 0.5, // coil: closing 77 VA, holding 9.8 VA, pull-in from 0.8 x Us
    pole: 1.9 / 625, heat: 8 / 3 / 625, // Ω per pole: 1.9 W at 25 A (contactor), 8 W for three poles at 25 A (relay)
    n: 230 / 400, zt: 0.077 * 230 * 230 / 160, rp: 35, rs: 12, // transformer seen from the 230 V side
    lamp: 230 / 0.01, q0: 63, q1: 32, q2: 32, f3: 0.5, set: 21, tstart: 1.6,
    my: 15920, zmy: 230 / 0.0057, tim: 230 * 230 / 3, // small relay (Omron), timer (3 VA, example)
    p1: 3, p2: 3.6, pset: 2, pdif: 0.7 // bar: one pump, two pumps (example), pressure switch
  };
  C.Rc = C.UC * C.UC / C.pick * C.ppk; // Ω, resistance of the coil, calculated from the closing power: 563 Ω
  // trip curve of the relay from cold, seconds for x times the setting: three phases and two phases
  const CV3 = [[1.1, 3000], [1.2, 700], [1.5, 200], [2, 65], [3, 26], [4, 16], [6, 9], [8, 6], [10, 4.5], [15, 2.8]], CV2 = [[1.1, 1800], [1.2, 480], [1.5, 140], [2, 50], [3, 21], [4, 13], [6, 7], [8, 4.9], [10, 3.6], [15, 2.2]];
  const trip = (x, two) => { const c = two ? CV2 : CV3; if (x < 1.1) return Infinity; for (let i = 1; i < c.length; i++) if (x <= c[i][0]) { const [a, t] = c[i - 1], [b, u] = c[i]; return t * Math.pow(u / t, Math.log(x / a) / Math.log(b / a)); } return c[c.length - 1][1]; };

  // what is broken, what the engine crew says, which repair helps. y = starter
  const OFFS = 'The duty pump stopped. The standby pump did not start.', BOTH = 'Both pumps run all the time.', ONE = 'The fan blows only one way: SUPPLY.', SLOW = 'The pump runs slowly, then it trips.', STOPS = 'It starts, then the motor runs down again.';
  const FAULTS = {
    l3: { y: 'dol', say: 'The pump hums and does not turn.', fix: 'feeder', t: 'Phase L3 is missing at the incoming terminals', why: 'One fuse of the feeder in the main switchboard has blown. The control circuit uses L1 and L2, so the contactor still works.' },
    f3: { y: 'dol', say: 'Pump dead. No lamp, nothing happens.', fix: 'k1', t: 'Coil of K1 short-circuited, F3 trips', why: 'The insulation of the coil has burnt. Each time START is pressed, the short circuit trips F3.' },
    tpri: { y: 'dol', say: 'Pump dead. No lamp, nothing happens.', fix: 't1', t: 'Winding of the control transformer broken', why: 'There are 400 V on the input and 0 V on the output. The meter shows OL over the input winding.' },
    stop: { y: 'dol', say: 'The pump does not start. No click.', fix: 's1', t: 'Contact of the STOP button stays open', why: 'The closed contact 1–2 of S1 no longer closes. It is in line with everything after it.' },
    dirt: { y: 'dol', say: 'It only buzzes when I press START.', fix: 's1', t: 'Dirty contact in the STOP button', why: 'The contact has some hundred ohms. Without current the meter shows the full 230 V. With the coil in the circuit the voltage falls and the contactor cannot close.' },
    nc95: { y: 'dol', say: 'The pump does not start. No click.', fix: 'f1', t: 'Contact 95–96 of the overload relay stays open', why: 'The relay is reset, but its closed contact no longer makes.' },
    block: { y: 'dol', say: 'The pump trips. I reset it and it trips again.', fix: 'pump', t: 'Pump blocked', why: 'The motor cannot turn. It takes its starting current all the time, equal in three phases, until the relay trips.' },
    set: { y: 'dol', say: 'The pump runs, then trips after some minutes.', fix: 'set', t: 'Overload relay set too low', why: 'The relay stands at 18 A. The motor takes 21 A at full load, as on its plate.' },
    float: { y: 'dol', say: 'The pump does not start. No click.', fix: 'tank', t: 'Tank low: the level switch has opened', why: 'The starter is healthy. The level switch in the field stops the pump so that it does not run dry.' },
    start: { y: 'dol', say: 'The pump does not start. No click.', fix: 's2', t: 'Contact of the START button does not close', why: 'Voltage stands at S2:3, but not at S2:4 while the button is pressed.' },
    seal: { y: 'dol', say: 'The pump stops when I let go of START.', fix: 'k1', t: 'Holding contact 13–14 of K1 does not close', why: 'K1 closes with the button, but its own contact does not keep it in.' },
    coil: { y: 'dol', say: 'The pump does not start. No click.', fix: 'k1', t: 'Coil of K1 broken', why: '230 V stand on A1 and A2 and nothing happens. Without voltage the meter shows OL over the coil.' },
    a2: { y: 'dol', say: 'The pump does not start. No click.', fix: 'wire', t: 'Loose wire at A2 of K1', why: 'A1 has 230 V to 0 V. Between A1 and A2 there is nothing, because the way back is broken.' },
    pole: { y: 'dol', say: 'The pump hums and does not turn.', fix: 'k1', t: 'Main contact 3–4 of K1 burnt', why: 'The contactor closes, but one phase does not get through. Voltage stands over the closed contact.' },
    core: { y: 'dol', say: 'The pump hums and does not turn.', fix: 'cable', t: 'Core V of the motor cable broken', why: 'The voltages at the terminals X1 are equal. One motor current is zero.' },
    short: { y: 'dol', say: 'The main breaker of the starter trips.', fix: 'motor', t: 'Motor winding burnt, short circuit between U and V', why: 'The three resistances between the motor wires are not equal: one is far too low.' },
    earth: { y: 'dol', say: 'The insulation alarm of the switchboard comes when this pump runs.', fix: 'motor', t: 'Motor winding has a fault to earth', why: 'The ship network is insulated, so the first earth fault does not trip. Only the insulation tester shows it.' },
    weld: { y: 'dol', say: 'The pump does not stop.', fix: 'k1', t: 'Main contacts of K1 welded', why: 'The coil has no voltage while STOP is pressed, but the contactor stays closed.' },
    // star-delta
    tim: { y: 'sd', say: SLOW, fix: 'k4', t: 'Timer K4T does not change over', why: 'The time is over, but 17–28 does not close and 17–18 stays closed. The motor stays in star and its windings take 1.7 times their current.' },
    starw: { y: 'sd', say: SLOW, fix: 'k3', t: 'Star contactor K3 stays in', why: 'Its coil has no voltage, but the contacts are welded. The interlock 21–22 of K3 keeps the delta contactor out, and this is right: star and delta together are a short circuit.' },
    dcoil: { y: 'sd', say: STOPS, fix: 'k2', t: 'Delta contactor K2 does not close: coil broken', why: 'Star opens after the set time and delta does not come. K1 is in, but the motor windings have no closed way.' },
    dint: { y: 'sd', say: STOPS, fix: 'k3', t: 'Interlock contact 21–22 of K3 stays open', why: 'The timer gives voltage to the delta side, but the closed contact of the star contactor does not make. K2 gets nothing.' },
    scoil: { y: 'sd', say: 'Nothing for some seconds, then it starts with a hard knock.', fix: 'k3', t: 'Star contactor K3 does not close: coil broken', why: 'Without star no current flows. After the set time the motor starts directly in delta with its full starting current.' },
    swap6: { y: 'sd', say: 'It starts well. At the change-over it roars and trips.', fix: 'six', t: 'Two motor wires changed: V2 and W2', why: 'In star all three ends are joined, so the mistake does not show. In delta one winding gets no voltage and the other two get the same two phases.' },
    sdset: { y: 'sd', say: 'The pump runs, then trips after some minutes.', fix: 'set', t: 'Overload relay set for the wrong current', why: 'F1 sits behind K1, where only 0.58 of the motor current flows: 21 A x 0.58 = 12.1 A. It stood at 10 A.' },
    // forward and reverse
    rcoil: { y: 'fr', say: ONE, fix: 'k2', t: 'Coil of K2 broken', why: '230 V stand on A1 and A2 of K2 and nothing happens. The meter shows OL over the dead coil.' },
    rint: { y: 'fr', say: ONE, fix: 'k1', t: 'Interlock contact 21–22 of K1 stays open', why: 'K1 is out, but its closed contact no longer makes. The coil of K2 gets no voltage.' },
    rbtn: { y: 'fr', say: ONE, fix: 's2', t: 'Closed contact 1–2 of the SUPPLY button stays open', why: 'The way to EXHAUST goes through a closed contact of the other button. It does not make any more.' },
    rfwd: { y: 'fr', say: 'The fan blows only one way: EXHAUST.', fix: 'k2', t: 'Interlock contact 21–22 of K2 stays open', why: 'K2 is out, but its closed contact no longer makes. The coil of K1 gets no voltage.' },
    rmech: { y: 'fr', say: 'With EXHAUST it only buzzes.', fix: 'mech', t: 'Mechanical interlock between K1 and K2 jammed', why: 'The coil of K2 has full voltage and is good, but the lever between the two contactors holds it back. A coil that buzzes gets hot and burns.' },
    rpole: { y: 'fr', say: 'With EXHAUST the fan hums and does not turn.', fix: 'k2', t: 'Main contact 5–6 of K2 burnt', why: 'K2 closes, but one phase does not get through. SUPPLY works, so motor and cable are good.' },
    swap: { y: 'fr', say: 'The fan blows the same way with both buttons.', fix: 'two', t: 'The phases are not changed at K2', why: 'After work on K2 the wires went back straight: 2 to 2 and 6 to 6. For the other direction two of them must be crossed.' },
    damp: { y: 'fr', say: 'The fan does not start, both ways. No click.', fix: 'damp', t: 'Fire damper closed: its limit switch is open', why: 'The starter is healthy. The limit switch stops the fan so that it does not work against a closed damper.' },
    // duty and standby
    psw: { y: 'ds', say: OFFS, fix: 'b1', t: 'Pressure switch B1 does not close at low pressure', why: 'The pressure is gone, but contact 1–2 stays open. So the timer never starts.' },
    ttim: { y: 'ds', say: OFFS, fix: 'k3', t: 'Timer K3T does not switch', why: 'It has 230 V on A1 and A2 for longer than the set time, but 15–18 does not close.' },
    k4c: { y: 'ds', say: OFFS, fix: 'k4', t: 'Contact 10–6 of relay K4 does not close', why: 'STANDBY STARTED is lit, so K4 is in. Its contact for pump 2 does not make.' },
    k2c: { y: 'ds', say: OFFS, fix: 'k2', t: 'Coil of K2 broken', why: '230 V stand on A1 and A2 of K2 and nothing happens. PUMP 2 ON is lit, but the pump stands.' },
    s0c: { y: 'ds', say: OFFS, fix: 's0', t: 'Contact 33–34 of the selector does not close', why: 'This contact is closed in both working positions and feeds the pressure switch and the timer. Without it nobody watches the pressure.' },
    both: { y: 'ds', say: BOTH, fix: 'bset', t: 'Pressure switch set too high', why: 'One pump gives 3 bar. B1 stood at 3.5 bar, so for B1 the pressure was always too low.' },
    coup: { y: 'ds', say: BOTH, fix: 'coup', t: 'Coupling of pump 1 broken', why: 'Motor 1 runs, but only with its no-load current of 7.6 A. Pump 1 gives no pressure, so the standby pump started. This was right.' },
    sel: { y: 'ds', say: 'No pump runs. No lamp.', fix: 'sel', t: 'Selector in position 0', why: 'Nothing is broken. After work somebody left the selector at 0. Look at the switches first.' }
  };
  // the choice of repairs of each starter
  const R1 = { f1: 'Replace the overload relay F1', s1: 'Replace the contact of STOP', t1: 'Replace the control transformer T1', wire: 'Tighten the control wires', cable: 'Repair the motor cable', motor: 'Replace the motor', feeder: 'Call the switchboard: feeder fuse' };
  const FIX = {
    dol: { k1: 'Replace the contactor K1', f1: R1.f1, s1: R1.s1, s2: 'Replace the contact of START', t1: R1.t1, wire: R1.wire, set: 'Set the relay to the motor plate', pump: 'Free the pump', tank: 'Fill the tank', cable: R1.cable, motor: R1.motor, feeder: R1.feeder },
    sd: { k1: 'Replace the line contactor K1', k2: 'Replace the delta contactor K2', k3: 'Replace the star contactor K3', k4: 'Replace the timer K4T', set: 'Set the relay: motor plate × 0.58', six: 'Put the six motor wires right', f1: R1.f1, s1: R1.s1, s2: 'Replace the contact of START', t1: R1.t1, wire: R1.wire, pump: 'Free the pump', cable: R1.cable, motor: R1.motor },
    fr: { k1: 'Replace the contactor K1', k2: 'Replace the contactor K2', mech: 'Repair the mechanical interlock', two: 'Cross two phases at K2', s2: 'Replace the contacts of SUPPLY', s3: 'Replace the contacts of EXHAUST', s1: R1.s1, damp: 'Open the fire damper', f1: R1.f1, t1: R1.t1, wire: R1.wire, cable: R1.cable, motor: R1.motor },
    ds: { sel: 'Turn the selector to pump 1', bset: 'Set the pressure switch to 2 bar', b1: 'Replace the pressure switch B1', s0: 'Replace the contacts of the selector', k3: 'Replace the timer K3T', k4: 'Replace the relay K4', k1: 'Replace the contactor K1', k2: 'Replace the contactor K2', coup: 'Repair the coupling of pump 1', f1: R1.f1, f4: 'Replace the overload relay F4', t1: R1.t1, wire: R1.wire, motor: 'Replace the motor of pump 1' }
  };
  // repairs outside the starter, or a switch to turn: need no isolation of the starter. All others: off, locked, proved dead
  const LIVE_OK = { tank: 1, feeder: 1, damp: 1, sel: 1, bset: 1 };

  // ---- the four starters: terminals you can touch, breakers, contactors, relays, motors ----
  const seq = (k, a) => a.map(i => k + ':' + i), P6 = [1, 2, 3, 4, 5, 6], CTL = ['F2:1', 'F2:3', 'F2:2', 'F2:4', 'F3:1', 'F3:2', 'T1:1', 'T1:2', 'T1:3', 'T1:4'], F1T = [2, 4, 6, 95, 96, 97, 98], P1T = ['P1:1', 'P1:2'], UVW = ['U', 'V', 'W'];
  const D3 = m => [[m + ':U', m + ':V'], [m + ':V', m + ':W'], [m + ':W', m + ':U']]; // delta inside the motor
  const TY = {
    dol: { t: 'Direct on line', main: 'q1', brk: ['q1', 'f2', 'f3'], con: ['K1'], btn: ['stop', 'start'], rng: [17, 22], set: 21, dead: ['K1:1', 'K1:3', 'K1:5'], live: ['X1:L1', 'X1:L2'], rel: { F1: ['K1', 'F1'] }, lamp: ['H1', 'H2'],
      T: [...seq('X1', ['L1', 'L2', 'L3', 'PE', 'U', 'V', 'W']), ...seq('X2', [1, 2, 0]), ...P1T, ...seq('Q1', P6), ...CTL, ...seq('K1', [...P6, 13, 14, 'A1', 'A2']), ...seq('F1', F1T), ...seq('S1', [1, 2]), ...seq('S2', [3, 4]), ...seq('H1', [1, 2]), ...seq('H2', [1, 2])],
      BOX: ['C:U', 'C:V', 'C:W', 'M:U', 'M:V', 'M:W'], mot: [{ w: D3('M'), rel: 'F1' }] }, // BOX: cable ends and motor terminals, only when the terminal box of the motor is open and the cable is off
    sd: { t: 'Star-delta', main: 'q1', brk: ['q1', 'f2', 'f3'], con: ['K1', 'K2', 'K3'], btn: ['stop', 'start'], rng: [9, 12.5], set: 12.1, dead: ['K1:1', 'K1:3', 'K1:5'], live: ['X1:L1', 'X1:L2'], rel: { F1: ['K1', 'F1'] }, lamp: ['H1', 'H3', 'H2'], ts: 6,
      T: [...seq('X1', ['L1', 'L2', 'L3', 'PE', 'U1', 'V1', 'W1', 'U2', 'V2', 'W2']), ...seq('X2', [1, 2, 0]), ...P1T, ...seq('Q1', P6), ...CTL, ...seq('K1', [...P6, 13, 14, 'A1', 'A2']), ...seq('K2', [...P6, 21, 22, 'A1', 'A2']), ...seq('K3', [...P6, 21, 22, 'A1', 'A2']), ...seq('K4T', ['A1', 'A2', 17, 18, 28]), ...seq('F1', F1T), ...seq('S1', [1, 2]), ...seq('S2', [3, 4]), ...seq('H1', [1, 2]), ...seq('H2', [1, 2]), ...seq('H3', [1, 2])],
      BOX: ['U1', 'V1', 'W1', 'U2', 'V2', 'W2'].flatMap(p => ['C:' + p, 'M:' + p]), mot: [{ w: UVW.map(p => ['M:' + p + '1', 'M:' + p + '2']), rel: 'F1' }] },
    fr: { t: 'Forward and reverse', main: 'q1', brk: ['q1', 'f2', 'f3'], con: ['K1', 'K2'], btn: ['stop', 'start', 'rev'], rng: [17, 22], set: 21, dead: ['K1:1', 'K1:3', 'K1:5'], live: ['X1:L1', 'X1:L2'], rel: { F1: ['K1', 'F1'] }, lamp: ['H1', 'H3', 'H2'], tstart: 3, coast: 0.3,
      T: [...seq('X1', ['L1', 'L2', 'L3', 'PE', 'U', 'V', 'W']), ...seq('X2', [1, 2, 0]), ...P1T, ...seq('Q1', P6), ...CTL, ...seq('K1', [...P6, 13, 14, 21, 22, 'A1', 'A2']), ...seq('K2', [...P6, 13, 14, 21, 22, 'A1', 'A2']), ...seq('F1', F1T), ...seq('S1', [1, 2]), ...seq('S2', [1, 2, 3, 4]), ...seq('S3', [1, 2, 3, 4]), ...seq('H1', [1, 2]), ...seq('H2', [1, 2]), ...seq('H3', [1, 2])],
      BOX: ['C:U', 'C:V', 'C:W', 'M:U', 'M:V', 'M:W'], mot: [{ w: D3('M'), rel: 'F1' }] },
    ds: { t: 'Duty and standby pumps', main: 'q0', brk: ['q0', 'q1', 'q2', 'f2', 'f3'], con: ['K1', 'K2', 'K4'], btn: [], rng: [17, 22], set: 21, dead: ['Q0:2', 'Q0:4', 'Q0:6'], live: ['X1:L1', 'X1:L2'], rel: { F1: ['K1', 'F1'], F4: ['K2', 'F4'] }, lamp: ['H1', 'H2', 'H3', 'H4'], ts: 5,
      T: [...seq('X1', ['L1', 'L2', 'L3', 'PE', '1U', '1V', '1W', '2U', '2V', '2W']), ...seq('X2', [1, 2, 0]), ...P1T, 'P2:1', 'P2:2', ...seq('Q0', P6), ...seq('Q1', P6), ...seq('Q2', P6), ...CTL, ...seq('K1', [...P6, 'A1', 'A2']), ...seq('K2', [...P6, 'A1', 'A2']), ...seq('F1', F1T), ...seq('F4', F1T), ...seq('K3T', ['A1', 'A2', 15, 18]), ...seq('K4', [5, 6, 7, 9, 10, 11, 13, 14]), ...seq('S0', [13, 14, 23, 24, 33, 34]), ...seq('H1', [1, 2]), ...seq('H2', [1, 2]), ...seq('H3', [1, 2]), ...seq('H4', [1, 2])],
      BOX: [], mot: [{ w: D3('M1'), rel: 'F1' }, { w: D3('M2'), rel: 'F4' }] }
  };
  Object.entries(TY).forEach(([k, Y]) => { Y.k = k; Y.F = Object.keys(FAULTS).filter(f => FAULTS[f].y === k); const int = Y.mot.flatMap(m => m.w.flat()).filter(n => !Y.BOX.includes(n)); Y.N = [...new Set([...Y.T, ...Y.BOX, ...int, 'N'])]; Y.IX = {}; Y.N.forEach((n, i) => { Y.IX[n] = i; }); });

  // matrix of complex numbers, solved with pivoting; zeros are skipped, the circuit has few connections
  class Mx { constructor(n) { this.n = n; this.r = Array.from({ length: n }, () => new Float64Array(n + 1)); this.i = Array.from({ length: n }, () => new Float64Array(n + 1)); } add(a, b, y) { this.r[a][b] += y[0]; this.i[a][b] += y[1]; }
    solve() { const { n, r, i } = this; for (let k = 0; k < n; k++) { let p = k, m = 0; for (let j = k; j < n; j++) { const a = r[j][k] * r[j][k] + i[j][k] * i[j][k]; if (a > m) { m = a; p = j; } } if (p !== k) { [r[p], r[k]] = [r[k], r[p]]; [i[p], i[k]] = [i[k], i[p]]; } const kr = r[k], ki = i[k], nz = []; for (let j = k + 1; j <= n; j++) if (kr[j] || ki[j]) nz.push(j); const qr = kr[k] / m, qi = -ki[k] / m;
        for (let j = k + 1; j < n; j++) { const jr = r[j], ji = i[j], er = jr[k], ei = ji[k]; if (!er && !ei) continue; const fr = er * qr - ei * qi, fi = er * qi + ei * qr; for (const c of nz) { jr[c] -= fr * kr[c] - fi * ki[c]; ji[c] -= fr * ki[c] + fi * kr[c]; } } }
      const x = Array(n); for (let k = n - 1; k >= 0; k--) { let a = r[k][n], b = i[k][n]; const kr = r[k], ki = i[k]; for (let j = k + 1; j < n; j++) if (kr[j] || ki[j]) { a -= kr[j] * x[j][0] - ki[j] * x[j][1]; b -= kr[j] * x[j][1] + ki[j] * x[j][0]; } const d = kr[k] * kr[k] + ki[k] * ki[k]; x[k] = [(a * kr[k] + b * ki[k]) / d, (b * kr[k] - a * ki[k]) / d]; } return x; } }

  function Core(o = {}) {
    const Y = TY[o.type || (FAULTS[o.fault] || {}).y || 'dol'], y = Y.k, { N, IX, con } = Y;
    const M = { Y, y, fault: o.fault || '', q0: 1, q1: 1, q2: 1, f2: 1, f3: 1, K: {}, hd: {}, R: {}, H: {}, hold: { stop: 0, start: 0, rev: 0 }, sel: o.fault === 'sel' ? 0 : 1, tm: { t: 0, on: 0, y: 0, d: 0 }, ts: Y.ts || 0, pset: o.fault === 'both' ? 3.5 : C.pset, p: 0, pl: 1, mot: Y.mot.map(m => ({ n: 0, I: [0, 0, 0], v1: 0, v2: 0, k: 1, w: m.w, rel: m.rel, hi: 0, two: 0 })), t: 0, warp: 1, ev: [], box: 0, lock: 0, proved: 0, dirty: true, alarm: 0, hum: '' };
    con.forEach(k => { M.K[k] = 0; M.hd[k] = 0; }); Object.keys(Y.rel).forEach(k => { M.R[k] = { trip: 0, th: 0, set: Y.set, I: [0, 0, 0] }; }); if (o.fault === 'block') M.R.F1.trip = 1; if (o.fault === 'set') M.R.F1.set = 18; if (o.fault === 'sdset') M.R.F1.set = 10;
    // short names of the first contactor, relay and motor
    const al = (k, g, s) => Object.defineProperty(M, k, { get: g, set: s, enumerable: true }), R0 = M.R.F1, m0 = M.mot[0]; al('k', () => M.K.K1, v => { M.K.K1 = v; }); al('trip', () => (Object.values(M.R).some(r => r.trip) ? 1 : 0), v => { R0.trip = v; }); al('th', () => Math.max(...Object.values(M.R).filter(r => r.trip || r === R0).map(r => r.th)), v => { R0.th = v; }); al('set', () => R0.set, v => { R0.set = v; }); al('n', () => m0.n, v => { m0.n = v; }); al('I', () => m0.I); al('hand', () => (con.some(k => M.hd[k]) ? 1 : 0)); al('h1', () => M.H.H1); al('h2', () => M.H.H2); al('hi', () => m0.hi); al('Vc', () => volt('K1:A1', 'K1:A2')); al('on', () => (con.some(k => k !== 'K4' && M.K[k]) ? 1 : 0));
    const F = f => M.fault === f, WI = 0.005, cl = k => M.K[k] || M.hd[k];
    // every part of the circuit: [from, to, ohms at 50 Hz as [r, x] or null = open, ohms for the meter (null = open)]
    function parts() {
      const L = [], w = (a, b, ok = true, r = WI) => L.push([a, b, ok ? [r, 0] : null, ok ? r : null]), z = (a, b, v, r) => L.push([a, b, v, r]), PE = 'X1:PE';
      const pole3 = (q, k, on, r, bad) => [1, 3, 5].forEach(i => w(`${q}:${i}`, `${q}:${i + 1}`, on && bad !== i, r)), three = (a, ia, b, ib) => ia.forEach((i, j) => w(`${a}:${i}`, `${b}:${ib[j]}`)), O = [1, 3, 5], E = [2, 4, 6];
      const coil = (k, a2ok = true) => { const act = M.K[k] && !F('weld') && !(F('starw') && k === 'K3'), dead = { coil: 'K1', rcoil: 'K2', dcoil: 'K2', scoil: 'K3', k2c: 'K2' }[M.fault] === k, sh = F('f3') && k === 'K1'; z(k + ':A1', k + ':A2', dead ? null : sh ? [2, 0] : act ? pol(C.UC * C.UC / C.hold, Math.acos(C.phd)) : pol(C.UC * C.UC / C.pick, Math.acos(C.ppk)), dead ? null : sh ? 2 : C.Rc); w(k + ':A2', 'X2:0', a2ok); };
      const lamp = (h, from) => { w(from, h + ':1'); z(h + ':1', h + ':2', [C.lamp, 0], null); w(h + ':2', 'X2:0'); }, relay = f => { w('F3:2', f + ':95'); w('F3:2', f + ':97'); w(f + ':95', f + ':96', !M.R[f].trip && !(F('nc95') && f === 'F1'), 0.05); w(f + ':97', f + ':98', M.R[f].trip, 0.05); };
      const met = (q, k, p) => { w(q + ':2', k + ':1'); w(q + ':4', p + ':1'); w(p + ':1', p + ':2', true, 0.0016); w(p + ':2', k + ':3'); w(q + ':6', k + ':5'); }; // the ammeter on the door sits in the middle phase (1 VA at 25 A)
      const heat = (k, f, out) => E.forEach((i, j) => { w(`${k}:${i}`, `${f}:${i}`, true, C.heat); w(`${f}:${i}`, out[j]); });
      const cable = (ps, to) => ps.forEach(p => { w('X1:' + p, 'C:' + p, !(F('core') && p === 'V'), 0.08); w('C:' + p, 'M:' + to(p), !M.box, 0.001); z('C:' + p, PE, [6e9, 0], 6e9); }); // 4 mm², about 18 m (example)
      const iso = [];
      // feeder, control supply
      const up = y === 'ds' ? 'Q0' : 'Q1', m = y === 'ds' ? M.q0 : M.q1; three('X1', ['L1', 'L2', 'L3'], up, O); pole3(up, 0, m, 0.003);
      w(up + ':2', 'F2:1'); w(up + ':4', 'F2:3'); w('F2:1', 'F2:2', M.f2, 0.2); w('F2:3', 'F2:4', M.f2, 0.2); w('F2:2', 'T1:1'); w('F2:4', 'T1:2'); z('T1:1', 'T1:2', null, F('tpri') ? null : C.rp); z('T1:3', 'T1:4', null, C.rs); w('T1:4', 'X2:0'); w('T1:4', PE); w('T1:3', 'F3:1'); w('F3:1', 'F3:2', M.f3, 1);
      relay('F1'); E.forEach(i => z(`${up}:${i}`, PE, [3e9, 0], 3e9));
      if (y === 'ds') {
        ['1', '2'].forEach(n => { const q = 'Q' + n, k = 'K' + n, f = n === '1' ? 'F1' : 'F4'; three('Q0', E, q, O); pole3(q, 0, M['q' + n], 0.003); met(q, k, 'P' + n); pole3(k, 0, cl(k), C.pole); heat(k, f, UVW.map(p => `X1:${n}${p}`)); UVW.forEach(p => { w(`X1:${n}${p}`, `M${n}:${p}`, true, 0.081); iso.push(`M${n}:${p}`); }); });
        relay('F4'); w('F3:2', 'S0:33'); w('S0:33', 'S0:34', M.sel && !F('s0c'), 0.05);
        [['F1', 13, 5, 9, 'K1', 1], ['F4', 23, 6, 10, 'K2', 2]].forEach(([f, s, no, c, k, n]) => { w(f + ':96', 'S0:' + s); w('S0:' + s, 'S0:' + (s + 1), M.sel === n, 0.05); w('S0:' + (s + 1), k + ':A1'); w(f + ':96', 'K4:' + c); w('K4:' + c, 'K4:' + no, cl('K4') && !(F('k4c') && no === 6), 0.05); w('K4:' + no, k + ':A1'); coil(k); });
        w('S0:34', 'X2:1'); w('X2:1', 'X2:2', M.pl && !F('psw'), 0.6); w('X2:2', 'K3T:A1'); z('K3T:A1', 'K3T:A2', [C.tim, 0], null); w('K3T:A2', 'X2:0'); w('S0:34', 'K3T:15'); w('K3T:15', 'K3T:18', M.tm.d, 0.05); w('K3T:18', 'K4:14'); w('S0:34', 'K4:11'); w('K4:11', 'K4:7', cl('K4'), 0.05); w('K4:7', 'K4:14'); z('K4:14', 'K4:13', pol(C.zmy, 1.1), C.my); w('K4:13', 'X2:0');
        lamp('H1', 'K1:A1'); lamp('H2', 'K2:A1'); lamp('H3', 'K4:14'); lamp('H4', 'F1:98'); w('F4:98', 'H4:1');
      } else {
        met('Q1', 'K1', 'P1'); pole3('K1', 0, cl('K1'), C.pole, F('pole') ? 3 : 0); w('F1:96', 'X2:1'); w('X2:1', 'X2:2', !F('float') && !F('damp'), 0.6); w('X2:2', 'S1:1'); w('S1:1', 'S1:2', !M.hold.stop && !F('stop'), F('dirt') ? 480 : 0.05); lamp('H2', 'F1:98'); lamp('H1', 'K1:A1');
        if (y === 'sd') {
          heat('K1', 'F1', ['X1:U1', 'X1:V1', 'X1:W1']); three('K1', O, 'K2', O); pole3('K2', 0, cl('K2'), C.pole); pole3('K3', 0, cl('K3'), C.pole); three('K2', E, 'K3', E); w('K3:1', 'K3:3'); w('K3:3', 'K3:5'); three('K2', E, 'X1', ['V2', 'W2', 'U2']); // L1 to U1 and V2, L2 to V1 and W2, L3 to W1 and U2 (page 82)
          cable(['U1', 'V1', 'W1', 'U2', 'V2', 'W2'], p => F('swap6') ? { V2: 'W2', W2: 'V2' }[p] || p : p); iso.push(...['U1', 'V1', 'W1', 'U2', 'V2', 'W2'].map(p => 'M:' + p));
          w('S1:2', 'S2:3'); w('S1:2', 'K1:13'); w('S2:3', 'S2:4', M.hold.start, 0.05); w('K1:13', 'K1:14', cl('K1'), 0.05); w('S2:4', 'K1:A1'); w('K1:14', 'K1:A1'); w('K1:A1', 'K4T:A1'); w('K4T:A1', 'K4T:17'); z('K4T:A1', 'K4T:A2', [C.tim, 0], null); w('K4T:A2', 'X2:0');
          w('K4T:17', 'K4T:18', M.tm.y, 0.05); w('K4T:17', 'K4T:28', M.tm.d, 0.05); w('K4T:18', 'K2:21'); w('K2:21', 'K2:22', !cl('K2'), 0.05); w('K2:22', 'K3:A1'); w('K4T:28', 'K3:21'); w('K3:21', 'K3:22', !cl('K3') && !F('dint'), 0.05); w('K3:22', 'K2:A1'); con.forEach(k => coil(k)); lamp('H3', 'K2:A1');
        } else {
          heat('K1', 'F1', ['X1:U', 'X1:V', 'X1:W']); cable(UVW, p => p); iso.push('M:U', 'M:V', 'M:W');
          if (y === 'fr') {
            three('K1', O, 'K2', O); pole3('K2', 0, cl('K2'), C.pole, F('rpole') ? 5 : 0); three('K2', E, 'K1', F('swap') ? [2, 4, 6] : [6, 4, 2]); // page 75
            w('S1:2', 'S3:1'); w('S3:1', 'S3:2', !M.hold.rev, 0.05); w('S3:2', 'S2:3'); w('S3:2', 'K1:13'); w('S2:3', 'S2:4', M.hold.start, 0.05); w('K1:13', 'K1:14', cl('K1'), 0.05); w('S2:4', 'K2:21'); w('K1:14', 'K2:21'); w('K2:21', 'K2:22', !cl('K2') && !F('rfwd'), 0.05); w('K2:22', 'K1:A1');
            w('S1:2', 'S2:1'); w('S2:1', 'S2:2', !M.hold.start && !F('rbtn'), 0.05); w('S2:2', 'S3:3'); w('S2:2', 'K2:13'); w('S3:3', 'S3:4', M.hold.rev, 0.05); w('K2:13', 'K2:14', cl('K2'), 0.05); w('S3:4', 'K1:21'); w('K2:14', 'K1:21'); w('K1:21', 'K1:22', !cl('K1') && !F('rint'), 0.05); w('K1:22', 'K2:A1'); con.forEach(k => coil(k)); lamp('H3', 'K2:A1');
          } else { w('S1:2', 'S2:3'); w('S1:2', 'K1:13'); w('S2:3', 'S2:4', M.hold.start && !F('start'), 0.05); w('K1:13', 'K1:14', cl('K1') && !F('seal'), 0.05); w('S2:4', 'K1:A1'); w('K1:14', 'K1:A1'); coil('K1', !F('a2')); }
        }
      }
      // windings and insulation of the motors
      Y.mot.forEach(q => q.w.forEach(([a, b], i) => z(a, b, null, F('short') && !i ? 0.12 : C.Rm))); if (F('short')) z('M:U', 'M:V', [0.12, 0], null);
      const each = iso.length / Y.mot.length * C.Riso; iso.forEach(p => { const r = F('earth') && p === 'M:W' ? 1500 : each; z(p, PE, [r, 0], r); }); Y.T.filter(p => /^X1:\d?[UVW]/.test(p)).forEach(p => z(p, PE, [6e9, 0], 6e9)); // cables and wires: example
      return L;
    }
    // windings of the motor: the field that turns with the rotor follows its speed, the other one always sees about the locked rotor
    const yl = inv(pol(C.Zlr, Math.acos(C.plr))), yr = inv(pol(C.V / S3 / C.I0, Math.acos(C.pf))), yf = inv(pol(C.V / S3 / C.In0, Math.acos(C.pf0))), a1 = pol(1, 2 * Math.PI / 3), a2 = pol(1, -2 * Math.PI / 3);
    const free = i => y === 'ds' && F('coup') && i === 0;
    function wind(i) { const q = M.mot[i], f = n => { const s = n < 0.85 ? 0 : (n - 0.85) / 0.15; return add(sc(yl, 1 - s), sc(free(i) ? yf : [yr[0] * q.k, yr[1]], s)); }, p = f(q.n), g = f(-q.n), R = []; for (let r = 0; r < 3; r++) { R[r] = []; for (let c = 0; c < 3; c++) { const d = (c - r + 3) % 3, u = d === 0 ? [1, 0] : d === 1 ? a1 : a2, v = d === 0 ? [1, 0] : d === 1 ? a2 : a1; R[r][c] = sc(add(add(mul(p, u), mul(g, v)), yl), 1 / 9); } } return { R, y: q.n < 0 ? g : p }; } // more load = more active current, the magnetising part stays
    function network() {
      const n = N.length, X = new Mx(n), g = (a, b, v) => { const i = IX[a], j = IX[b], q = [-v[0], -v[1]]; X.add(i, i, v); X.add(j, j, v); X.add(i, j, q); X.add(j, i, q); };
      M.P = parts(); M.P.forEach(([a, b, z]) => { if (z) g(a, b, inv(z)); });
      // supply: 400 V behind a small impedance, star point only lightly tied to earth (insulated network)
      const ys = inv([0.02, 0.03]), E = [[C.V / S3, 0], pol(C.V / S3, -2 * Math.PI / 3), pol(C.V / S3, 2 * Math.PI / 3)]; ['L1', 'L2', 'L3'].forEach((p, i) => { if (F('l3') && i === 2) return; g('X1:' + p, 'N', ys); const s = mul(E[i], ys); X.add(IX['X1:' + p], n, s); X.add(IX.N, n, [-s[0], -s[1]]); }); g('N', 'X1:PE', [1 / 50e3, 0]);
      // transformer with its short-circuit impedance on the 230 V side
      if (!F('tpri')) { const q = [[IX['T1:1'], C.n], [IX['T1:2'], -C.n], [IX['T1:3'], -1], [IX['T1:4'], 1]]; q.forEach(([i, a]) => q.forEach(([j, b]) => X.add(i, j, [a * b / C.zt, 0]))); }
      const ym = M.mot.map((q, i) => { const { R, y: v } = wind(i); q.w.forEach(([p, m], r) => q.w.forEach(([s, t], c) => { const a = R[r][c], b = [-a[0], -a[1]]; X.add(IX[p], IX[s], a); X.add(IX[p], IX[t], b); X.add(IX[m], IX[s], b); X.add(IX[m], IX[t], a); })); return v; });
      for (let i = 0; i < n; i++) X.add(i, i, [1e-10, 0]); X.add(IX['X1:PE'], IX['X1:PE'], [1e3, 0]); return { X, ym };
    }
    function calc() {
      M.mot.forEach(q => { q.k = 1; }); let v, w; const run = () => M.mot.some(q => Math.abs(q.n) > 0.95);
      for (let i = 0; i < (run() ? 8 : 1); i++) { const q = network(); v = q.X.solve(); w = true; M.mot.forEach((m, j) => { const [a, b, c] = m.w.map(([p, n]) => sub(v[IX[p]], v[IX[n]])); m.v1 = abs(sc(add(a, add(mul(a1, b), mul(a2, c))), 1 / 3)); m.v2 = abs(sc(add(a, add(mul(a2, b), mul(a1, c))), 1 / 3)); if (Math.abs(m.n) <= 0.95 || free(j)) return; const u = m.n < 0 ? m.v2 : m.v1; if (u < 100) return; const r = Math.min(2.2, Math.max(0.5, S3 * C.V * C.I0 * C.pf / Math.max(u * u * q.ym[j][0], 1))); if (Math.abs(r - 1) > 0.002) { m.k = Math.min(6, m.k * r); w = false; } }); if (w) break; } // the pump wants the same power, so a lost phase or star means more current in the windings
      M.vv = v; Object.entries(Y.rel).forEach(([f, [k, g]]) => { M.R[f].I = [2, 4, 6].map(i => volt(`${k}:${i}`, `${g}:${i}`) / C.heat); }); M.mot.forEach(q => { q.I = M.R[q.rel].I; });
      M.Iq = {}; Y.brk.forEach(b => { if (b[0] === 'q') M.Iq[b] = M[b] ? Math.max(...[1, 3, 5].map(i => volt(`${b.toUpperCase()}:${i}`, `${b.toUpperCase()}:${i + 1}`) / 0.003)) : 0; }); M.I3 = M.f3 ? volt('F3:1', 'F3:2') : 0; M.dirty = false;
      M.alarm = volt('N', 'X1:PE') > 60 ? 1 : 0; Y.lamp.forEach(h => { const u = volt(h + ':1', h + ':2'); M.H[h] = u > 150 ? 1 : u > 80 ? 0.5 : 0; });
    }
    const volt = (a, b) => abs(sub(M.vv[IX[a]], M.vv[IX[b]]));
    const say = (k, x) => M.ev.push(Object.assign({ k, t: M.t }, x));
    const LOCK = { fr: { K1: 'K2', K2: 'K1' }, sd: { K2: 'K3', K3: 'K2' } }[y] || {}; // mechanical interlock
    const dead = k => ({ coil: 'K1', f3: 'K1', rcoil: 'K2', dcoil: 'K2', scoil: 'K3', k2c: 'K2' })[M.fault] === k, stuck = k => (F('weld') && k === 'K1') || (F('starw') && k === 'K3' && M.stw);
    const cv = k => k === 'K4' ? volt('K4:14', 'K4:13') : volt(k + ':A1', k + ':A2');
    // contacts follow the coil at once; a few rounds until nothing changes
    function settle() { for (let i = 0; i < 12; i++) { calc(); let c = false;
      if (M.f3 && M.I3 > 10 * C.f3) { M.f3 = 0; say('f3'); c = true; } Y.brk.forEach(b => { if (b[0] === 'q' && M[b] && M.Iq[b] > 20 * C[b]) { M[b] = 0; M.mot.forEach(q => { q.n = 0; }); say('q1', { b }); c = true; } });
      if (!c) { M.hum = ''; for (const k of con) { const u = cv(k), pull = stuck(k) ? 1 : dead(k) ? 0 : u >= (M.K[k] ? (k === 'K4' ? 0.3 : C.off) : C.on) * C.UC ? 1 : 0, no = pull && !M.K[k] && ((LOCK[k] && M.K[LOCK[k]]) || (F('rmech') && k === 'K2')); if (no || (!pull && !dead(k) && u > 60 && k !== 'K4')) M.hum = k; if (!no && pull !== M.K[k]) { M.K[k] = pull; if (F('starw') && k === 'K3' && pull) M.stw = 1; say(pull ? 'in' : 'out', { c: k }); c = true; break; } } }
      if (!c) c = clock(0); if (!c) break; } }
    // timers: star-delta 17–18 at once, 17–28 after the time and a pause of 50 ms; on-delay 15–18 after the time
    function clock(dt) { const T = M.tm, k = y === 'sd' ? 'K4T' : y === 'ds' ? 'K3T' : ''; if (!k) return false; const on = volt(k + ':A1', k + ':A2') > 0.8 * C.UC, y0 = T.y, d0 = T.d; T.on = on ? 1 : 0; T.t = on ? T.t + dt : 0; if (y === 'sd') { T.y = on && (T.t < M.ts || F('tim')) ? 1 : 0; T.d = on && T.t >= M.ts + 0.05 && !F('tim') ? 1 : 0; } else T.d = on && T.t >= M.ts && !F('ttim') ? 1 : 0; return T.y !== y0 || T.d !== d0; }
    const water = () => M.mot.reduce((s, q, i) => s + (free(i) ? 0 : Math.max(0, q.n)), 0), pt = () => { const s = water(); return s <= 1 ? s * s * C.p1 : C.p1 + (s - 1) * (C.p2 - C.p1); }, ps = () => { const a = M.pl; if (M.p <= M.pset) M.pl = 1; else if (M.p >= M.pset + C.pdif) M.pl = 0; return a !== M.pl; };
    if (F('weld')) M.k = 1; if (y === 'ds' && M.sel) { m0.n = 1; M.p = pt(); M.pl = M.p <= M.pset ? 1 : 0; if (F('both') || F('coup')) { M.K.K4 = 1; M.mot[1].n = 1; M.p = pt(); ps(); } } if (o.run && !M.fault) M.n = 1; settle(); if (F('weld')) M.n = 1; M.ev = [];
    const touch = () => { M.dirty = true; settle(); };
    M.press = (k, on) => { if (M.hold[k] === (on ? 1 : 0)) return; M.hold[k] = on ? 1 : 0; touch(); };
    M.sw = (k, on) => { if ((M.lock || M.box) && k === Y.main && on) return false; if (M[k] === on) return true; M[k] = on; if (k === Y.main && on) M.proved = 0; touch(); return true; };
    M.turn = s => { M.sel = s; touch(); };
    M.reset = () => { let ok = true; Object.values(M.R).forEach(r => { if (!r.trip) return; if (r.th > 0.72) { say('hot'); ok = false; return; } r.trip = 0; }); if (ok) touch(); return ok; };
    M.setA = a => { R0.set = Math.min(Y.rng[1], Math.max(Y.rng[0], a)); };
    M.push = (on, k = 'K1') => { con.forEach(c => { M.hd[c] = 0; }); if (on && M.lock) { if (F('rmech') && k === 'K2') { say('jam'); touch(); return false; } M.hd[k] = 1; } touch(); return !!M.hd[k]; }; // contact carrier pushed in by hand, only when locked
    M.open = on => { M.box = on && M.lock && Y.BOX.length ? 1 : 0; touch(); return !!M.box; }; // cable taken off at the motor
    M.locked = on => { if (on && M[Y.main]) return false; M.lock = on ? 1 : 0; if (!on) { M.proved = 0; con.forEach(c => { M.hd[c] = 0; }); if (M.box) M.open(0); touch(); } return true; };
    // ---- the meter ----
    M.volt = (a, b) => volt(a, b);
    M.live = a => volt(a, 'X1:PE') > 50;
    M.ohm = (a, b) => { if (a === b) return 0; const n = N.length, X = new Mx(n), g = (i, j, v) => { X.r[i][i] += v; X.r[j][j] += v; X.r[i][j] -= v; X.r[j][i] -= v; }; parts().forEach(([p, q, , r]) => { if (r !== null) g(IX[p], IX[q], 1 / r); }); ['L1', 'L2', 'L3'].forEach((p, i) => { if (!(F('l3') && i === 2)) g(IX['X1:' + p], IX.N, 50); });
      const i = IX[a], j = IX[b]; for (let q = 0; q < n; q++) X.r[q][q] += 1e-12; X.r[j][j] += 1e6; X.r[i][n] = 1; X.r[j][n] = -1; const x = X.solve(); return Math.max(0, x[i][0] - x[j][0]); };
    // clamp around the wire at a terminal: the largest current that comes to it or leaves it
    M.amp = a => { let t = 0; M.P.forEach(([p, q, z]) => { if (z && (p === a || q === a)) t = Math.max(t, volt(p, q) / abs(z)); }); return t; };
    // ---- time ----
    M.step = dt => {
      M.t += dt; const e0 = M.mot.map(q => q.n); let near = false; M.mot.forEach((q, i) => { const u = Math.max(q.v1, q.v2), on = u > 0.3 * C.V && !F('block'), d = !on ? 0 : q.v2 < 0.35 * q.v1 ? 1 : q.v1 < 0.35 * q.v2 ? -1 : Math.abs(q.n) > 0.3 && u > 0.55 * C.V ? Math.sign(q.n) : 0, a = d * Math.pow(u / C.V, 2) / (Y.tstart || C.tstart), c = (Y.coast || 0.9); let n = q.n; if (d) { if (Math.sign(n) === -d) n += d * dt * c; n = Math.max(-1, Math.min(1, n + a * dt * 1.02)); if (n > 0.995) n = 1; if (n < -0.995) n = -1; } else n = n > 0 ? Math.max(0, n - dt * c) : Math.min(0, n + dt * c); if (free(i) && d) n = Math.min(1, q.n + dt * 3); q.n = n; if (n !== e0[i] && (Math.abs(n) >= 0.85 || Math.abs(e0[i]) >= 0.85 || n * e0[i] <= 0)) near = true; });
      if (y === 'ds') { M.p += (pt() - M.p) * (1 - Math.exp(-dt / 0.6)); if (Math.abs(pt() - M.p) < 0.01) M.p = pt(); if (ps()) M.dirty = true; } if (near) M.dirty = true; if (clock(dt)) M.dirty = true; if (M.dirty) settle(); M.mot.forEach((q, i) => { const a = Math.abs(e0[i]), b = Math.abs(q.n); if (a < 1 && b === 1) say('up', { m: i }); if (a > 0 && !b) say('stand', { m: i }); });
      M.warp = 1; M.mot.forEach(q => { const r = M.R[q.rel], x = r.I.map(i => i / r.set), hi = Math.max(...x), two = Math.min(...x) < 0.2 * hi, tt = trip(hi, two);
        if (hi >= 1.1 && !r.trip) { const wp = tt > 30 ? tt / 14 : 1; M.warp = Math.max(M.warp, wp); r.th += dt * wp / tt; if (r.th >= 1) { r.trip = 1; r.th = 1; say('trip', { r: q.rel }); M.dirty = true; settle(); } }
        else { const w = Math.min(0.75, 0.75 * hi * hi); r.th += (w - r.th) * (1 - Math.exp(-dt / 6)); } // after long running at the setting only a quarter of the cold time is left (manual, page 40)
        q.two = hi > 0.1 && two; q.hi = hi; });
    };
    M.run = s => { for (let i = 0; i < s * 20; i++) M.step(0.05); };
    // back in service: the test run that shows it
    M.want = () => { const f = M.done; return y === 'fr' ? (f && /^(rcoil|rint|rbtn|rmech|rpole|swap)$/.test(f) ? -1 : f === 'rfwd' ? 1 : 0) : y === 'ds' ? (/^(psw|ttim|k4c|k2c|s0c)$/.test(f) ? 'stand' : 'duty') : 0; };
    M.good = () => { if (M.fault || M.hold.start || M.hold.rev) return false; if (y === 'dol') return M.K.K1 === 1 && m0.n === 1; if (y === 'sd') return M.K.K1 === 1 && M.K.K2 === 1 && m0.n === 1; if (y === 'fr') return M.on === 1 && Math.abs(m0.n) === 1 && (!M.want() || m0.n === M.want()); return M.want() === 'stand' ? M.K.K4 === 1 && M.mot[1].n === 1 && M.p > 2.5 : M.sel > 0 && m0.n === 1 && !M.K.K2 && !M.tm.on && M.p > 2.5; };
    // repair: true = this was it
    M.fix = id => { const ok = M.fault && FAULTS[M.fault].fix === id; if (id === 'set') R0.set = Y.set; if (id === 'bset') M.pset = C.pset; if (id === 'sel') M.sel = 1; if (ok) { const f = M.fault; M.fault = ''; if (f === 'weld') M.k = 0; if (f === 'starw') M.K.K3 = 0; if (f === 'block') R0.th = Math.min(R0.th, 0.3); M.done = f; ps(); } touch(); return ok; };
    return M;
  }
  Object.assign(Core, { C, TY, FAULTS, FIX, LIVE_OK, trip });
  ETO.StartCore = Core;
})();
