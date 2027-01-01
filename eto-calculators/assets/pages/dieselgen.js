(function () {
  const { heading: H, stepList: L, table: TB, pageLink: A } = ETO.ui;
  const FIG2 = () => { const D = ETO.D; return ETO.fig({ id: 'scope', title: 'Synchroscope – when to close the breaker', w: 760, h: 290, minw: 600,
  svg: D.hs('scope', `<circle class="sym" cx="150" cy="145" r="105"/>`) + D.hs('twelve', `<path d="M150 40v22" stroke="#16a34a" stroke-width="7" stroke-linecap="round"/>`) +
    D.t(150, 30, '12', 'lb') + D.t(232, 70, 'FAST ↻', 'bs', 'start') + D.t(68, 70, '↺ SLOW', 'bs', 'end') +
    `<g data-v="f" class="spin f" style="transform-origin:150px 145px"><line class="ptr" x1="150" y1="145" x2="150" y2="62"/></g>` +
    `<g data-v="s" class="spin s" style="transform-origin:150px 145px"><line class="ptr" x1="150" y1="145" x2="150" y2="62"/></g>` +
    `<g data-v="r" class="spin r" style="transform-origin:150px 145px"><line class="ptr" x1="150" y1="145" x2="150" y2="62"/></g>` +
    `<g data-v="c"><line class="ptr" x1="150" y1="145" x2="150" y2="62" transform="rotate(-8 150 145)"/></g>` + `<circle cx="150" cy="145" r="7" fill="currentColor"/>` +
    D.gen(390, 145, '', 'inc', 'g') + D.t(390, 110, 'Incoming set', 'lb') + D.w('409,145 470,145', 'g') + D.hbrk(470, 590, 145, 'gb', 'gb', 'g') + D.w('590,145 640,145', 'g') +
    D.hs('bus', `<rect class="hit" x="631" y="50" width="18" height="190"/><line class="bus" data-p="bus" x1="640" y1="50" x2="640" y2="240"/>`) + D.t(650, 56, 'Live bus', 'zn', 'start') +
    D.box(400, 205, 200, 50, 'Check-synch relay', 'blocks closing outside limits', 'csr', '', 'alt'),
  steps: [
    { t: 'Pointer spins fast clockwise', d: 'The incoming set is much faster than the bus – the slip is far too large. Lower the speed (governor) before going any further.', live: ['bus'], show: ['f'], open: ['gb'] },
    { t: 'Pointer turns anticlockwise', d: 'The incoming set is slower than the bus. Raise the speed until the pointer turns slowly clockwise.', live: ['bus'], show: ['r'], open: ['gb'] },
    { t: 'Slowly clockwise – ready', d: 'Incoming set slightly faster (typically 0.1–0.2 Hz slip) and voltages matched (within approx. ±5 %). Now wait for the pointer to come up to 12 o’clock.', live: ['bus'], show: ['s'], open: ['gb'] },
    { t: 'Close just before 12 o’clock', d: 'Close within approx. ±10° of 12 o’clock, just before the pointer reaches it (allows for the breaker closing time). The set is now on the bus and starts to take load.', live: ['bus', 'g'], show: ['c'] }],
  keys: {
    scope: ['Synchroscope', 'Shows the phase difference between the incoming set and the bus. Rotation speed = frequency difference (slip); direction = which is faster.'],
    twelve: ['12 o’clock', 'Incoming voltage in phase with the bus – the only safe moment to close.'],
    inc: ['Incoming generator', 'Speed (frequency) is adjusted with the governor, voltage with the AVR.'],
    gb: ['Generator breaker', 'Never close when the pointer moves fast or with a large voltage difference – it causes a heavy current and torque shock.'],
    bus: ['Live busbar', 'The running sets set the bus voltage and frequency.'],
    csr: ['Check-synchronising relay (25)', 'Blocks the closing command when voltage, frequency or phase are outside its limits – also on auto-synchronising.'] } }); };
  const FIG3 = () => { const D = ETO.D; return ETO.fig({ id: 'droop', title: 'Speed droop vs isochronous (qualitative)', w: 660, h: 280, minw: 520,
  svg: `<path class="ax" d="M70 20V225H600"/>` + D.t(64, 32, 'frequency', 'bs', 'end') + D.t(600, 272, 'load (kW) →', 'bs', 'end') + D.t(80, 245, 'no load', 'bs', 'start') + D.t(520, 245, 'full load', 'bs', 'middle') +
    D.hs('iso', `<path class="crv c3" d="M80 70H560"/><path class="hitp" d="M80 70H560"/>`) + D.t(570, 74, 'isochronous', 'lb', 'start') +
    D.hs('droop', `<path class="crv c2" d="M80 70L520 160"/><path class="hitp" d="M80 70L520 160"/>`) + D.t(528, 170, 'droop', 'lb', 'start') +
    D.hs('nom', `<rect class="hit" x="20" y="60" width="50" height="20"/>`) + D.t(64, 74, 'nominal', 'bs', 'end') +
    D.hs('trim', `<path class="ar dash" d="M300 190V125" marker-end="url(#ah)"/><rect class="hit" x="285" y="120" width="30" height="90"/>`) + D.t(300, 208, 'PMS / operator trims frequency back up', 'bs'),
  keys: {
    droop: ['Speed droop', 'Frequency falls as load rises (typically 3–5 % from no load to full load). Sets with equal droop share load in proportion to their rating.'],
    iso: ['Isochronous', 'Frequency stays constant at any load; the controllers talk to each other (load-sharing line or bus) to share kW equally.'],
    nom: ['Nominal frequency', '50 or 60 Hz – the value the PMS or operator brings the bus back to.'],
    trim: ['Frequency trim', 'With droop, the PMS (or the operator) raises the speed set-points so the bus returns to nominal frequency while the sets keep sharing.'] } }); };
  // ---------- Figure 4: manual synchronising and load transfer (stepper) ----------
  const FIG4 = () => { const D = ETO.D;
    const bar = (y, kw, v) => `<g data-v="${v}"><rect x="660" y="${y}" width="${Math.max(2, kw * 0.22)}" height="30" rx="3" style="fill:color-mix(in srgb,#16a34a 35%,var(--card));stroke:#16a34a;stroke-width:1.5"/>` + D.t(660, y + 50, kw + ' kW', 'bs', 'start') + `</g>`;
    let s = D.gen(150, 90, '', 'g1', 'g1') + D.t(150, 56, 'G1 – running', 'lb') + D.w('169,90 240,90', 'g1') + D.hbrk(240, 360, 90, 'b1', 'b1', 'g1') + D.w('360,90 560,90', 'g1');
    s += D.gen(150, 220, '', 'g2', 'g2') + D.t(150, 186, 'G2 – incoming', 'lb') + D.w('169,220 240,220', 'g2') + D.hbrk(240, 360, 220, 'b2', 'b2', 'g2') + D.w('360,220 560,220', 'g2');
    s += D.hs('bus', `<rect class="hit" x="551" y="40" width="18" height="230"/><line class="bus" data-p="bus" x1="560" y1="40" x2="560" y2="270"/>`) + D.t(574, 46, 'Main bus', 'zn', 'start') + D.dot(560, 90) + D.dot(560, 220);
    s += D.t(660, 46, 'Load (kW)', 'lb', 'start');
    s += bar(70, 600, 'v0 v1 v2') + bar(200, 0, 'v0 v1 v2') + bar(70, 300, 'v3') + bar(200, 300, 'v3') + bar(70, 40, 'v4') + bar(200, 560, 'v4');
    s += `<g data-v="v1">` + D.box(250, 250, 220, 44, 'Synchroscope', 'slowly clockwise', 'sc', '', 'alt') + `</g>`;
    return ETO.fig({ id: 'msync', title: 'Putting a second generator on the bus and taking one off – manual procedure (typical values)', w: 820, h: 310, minw: 640, svg: s,
      steps: [
        { t: 'Start and check G2', d: 'Start G2 and let it reach rated speed. With its breaker open, check voltage and frequency on the incoming meters and that no alarms are active (typical).', live: ['bus', 'g1', 'g2'], open: ['b2'], show: ['v0'] },
        { t: 'Match voltage and speed', d: 'Set G2 voltage to the bus voltage with the AVR (typically within ±5 %), and adjust speed until the synchroscope turns slowly clockwise – incoming slightly faster. Details in the synchroscope drawing above.', live: ['bus', 'g1', 'g2'], open: ['b2'], show: ['v1'] },
        { t: 'Close and check', d: 'Close just before 12 o’clock. G2 is now on the bus but carries almost no load – it may even show a little reverse power if it was slow. Act at once on the next step (typical).', live: ['bus', 'g1', 'g2'], show: ['v2'] },
        { t: 'Share the load', d: 'Raise G2’s speed set-point (and lower G1’s if the frequency rises) until both carry the same share of kW; then check the currents and power factors are equal – unequal values mean kVAr is not shared (AVR droop). With PMS in automatic this is done by the load-sharing controller (typical).', live: ['bus', 'g1', 'g2'], show: ['v3'] },
        { t: 'Take G1 off', d: 'To stop G1: transfer its load to G2 until G1 carries only a small load (often around 5–10 % – maker / PMS practice), then open its breaker. Opening at high load shocks the bus; lowering too far gives a reverse-power trip. Let G1 run unloaded to cool down before stopping (typical).', live: ['bus', 'g2'], open: ['b1'], show: ['v4'] }],
      keys: {
        g1: ['G1 – running set', 'Carries the ship’s load before the change.'], g2: ['G2 – incoming set', 'Speed with the governor, voltage with the AVR.'],
        b1: ['G1 breaker', 'Opened only after G1 has been unloaded.'], b2: ['G2 breaker', 'Closed only when voltage, frequency and phase match.'],
        bus: ['Main bus', 'Frequency and voltage are set by the sets online.'], sc: ['Synchroscope', 'See the synchroscope drawing for how to read it.'] } });
  };
  const FIG5 = () => { const D = ETO.D;
    const bar = (v, n) => `<g data-v="${v}">` + [0, 1, 2, 3].map(i => `<rect x="${662 + i * 24}" y="${96 - i * 12}" width="18" height="${30 + i * 12}" rx="2" fill="${i < n ? '#ea580c' : 'none'}" stroke="var(--ink-2)" stroke-width="1.4"/>`).join('') + D.t(706, 146, n * 25 + ' %', 'lb') + '</g>';
    const fan = `<circle cx="560" cy="232" r="24" fill="var(--card)" stroke="var(--ink-2)" stroke-width="2"/>` + [0, 90, 180, 270].map(a => `<path d="M560 232q9 -7 5 -20q-8 2 -5 20z" fill="var(--mut)" transform="rotate(${a} 560 232)"/>`).join('');
    const s = D.gen(70, 110, '', 'g', 'g') + D.t(70, 76, 'Set under test', 'lb') + D.w('89,110 170,110', 'g') + D.hbrk(170, 290, 110, 'gb', 'gb', 'g') + D.t(230, 84, 'Test breaker', 'bs') +
      D.w('290,110 500,110', 'l') + D.hs('cab', `<rect class="hit" x="310" y="96" width="170" height="28"/>`) + D.t(395, 98, 'power cables', 'bs') +
      D.hs('lb', `<rect class="blk" x="500" y="62" width="140" height="120" rx="6"/>` + [0, 1, 2].map(i => `<path d="M520 ${88 + i * 26}h14l5 -7 10 14 10 -14 10 14 10 -14 10 14 5 -7h14" fill="none" stroke="#ea580c" stroke-width="2.4"/>`).join('')) + D.t(492, 78, 'Load bank', 'lb', 'end') +
      `<rect x="500" y="182" width="140" height="82" rx="6" fill="none" stroke="var(--ink-2)" stroke-width="1.6"/>` + D.hs('fan', fan) + `<g data-v="air">` + [596, 622].map(x => `<path d="M${x} 288V214" stroke="#0284c7" stroke-width="2.6"/><path d="M${x - 6} 214h12l-6 -11z" fill="#0284c7"/>`).join('') + [530, 570, 610].map(x => `<path d="M${x} 56V32" stroke="#dc2626" stroke-width="2.6"/><path d="M${x - 6} 32h12l-6 -11z" fill="#dc2626"/>`).join('') + D.t(630, 40, 'hot air out', 'bs', 'start') + D.t(634, 286, 'cold air in', 'bs', 'start') + `</g>` +
      D.box(300, 206, 130, 52, 'Separate supply', 'fan and control', 'aux') + D.w('430,232 536,232', 'f') +
      D.w('70,129 70,290 570,290 570,264', '') + D.hs('pe', `<rect class="hit" x="70" y="280" width="500" height="20"/>`) + D.t(200, 282, 'earth conductor, frame to frame', 'bs') +
      bar('p0', 0) + bar('p25', 1) + bar('p50', 2) + bar('p75', 3) + bar('p100', 4);
    return ETO.fig({ id: 'loadbank', title: 'Generator on a load bank', w: 780, h: 310, minw: 620, svg: s,
      steps: [
        { t: 'Connect, everything dead', d: 'Engine stopped and blocked, breaker open and locked. Earth conductor first, then the power cables. Air inlet and hot air outlet free. All doors of the load bank closed.', live: [], open: ['gb'], show: ['p0'] },
        { t: 'Fan first', d: 'Switch on the separate supply and start the fan. Check that it turns the right way: cold air goes in at the fan side. No fan, no load.', live: ['f'], open: ['gb'], show: ['p0', 'air'] },
        { t: 'Start and warm up', d: 'Run the set without load until the cooling water temperature is steady. Check voltage and frequency, close the breaker with the load bank at zero.', live: ['f', 'g', 'l'], show: ['p0', 'air'] },
        { t: '25 %', d: 'First step. Wait for steady values, then write them down.', live: ['f', 'g', 'l'], show: ['p25', 'air'] },
        { t: '50 %', d: 'Look at frequency and voltage at the moment of the step: how deep is the dip, how quickly is it steady again?', live: ['f', 'g', 'l'], show: ['p50', 'air'] },
        { t: '75 %', d: 'Same readings. Walk around the set: leaks, noise, smoke, hot smell.', live: ['f', 'g', 'l'], show: ['p75', 'air'] },
        { t: '100 %', d: 'Hold until all temperatures stay steady, or as long as your programme says. Read every few minutes. Thermal camera on breaker and cable lugs, from a safe place.', live: ['f', 'g', 'l'], show: ['p100', 'air'] },
        { t: 'Down and cool', d: 'Take the load off in steps. Let the engine run without load for the time of the maker. The fan of the load bank runs on until the elements are cold.', live: ['f', 'g', 'l'], show: ['p0', 'air'] },
        { t: 'Isolate and remove', d: 'Open the breaker, stop and block the engine, lock. Prove dead, take the power cables off, the earth conductor last. Put the set back to standby and test one automatic start.', live: [], open: ['gb'], show: ['p0'] }],
      keys: { g: ['Generator under test', 'Separated from the ship’s network for this test.'], gb: ['Breaker for the test', 'The generator breaker or a spare breaker on a free bus section. Protection stays in service.'], cab: ['Temporary cables', 'Sized for the full current, good lugs, no damage to doors. The same care as a fixed installation.'],
        lb: ['Load elements', 'Resistors turn the power into heat. Banks with reactors also give kvar.'], fan: ['Fan', 'Carries all the power away as hot air. Load is blocked when the air flow is missing.'], aux: ['Separate supply', 'From another source than the set under test, so the fan goes on when the set trips.'], pe: ['Earth conductor', 'Connects the frame of the generator to the PE terminal of the load bank.'] } }); };
  const FIG = () => { const D = ETO.D; return ETO.fig({ id: 'dg', title: 'Generator set – what controls what', w: 800, h: 300, minw: 600,
  svg: D.box(20, 20, 130, 50, 'Governor', 'speed / kW', 'gov', '', 'alt') + D.arrow(85, 70, 85, 108) + D.t(92, 94, 'fuel', 'bs', 'start') +
    D.box(20, 110, 130, 70, 'Diesel engine', 'prime mover', 'eng') +
    D.box(168, 125, 64, 40, 'Coupling', '', 'cpl') + D.w('150,145 168,145') + D.w('232,145 250,145') +
    D.box(250, 100, 160, 90, 'Alternator', 'stator + rotor field', 'alt') +
    D.box(250, 20, 70, 50, 'PMG', '', 'pmg', '', 'grn') + D.box(340, 20, 70, 50, 'Exciter', '+ diodes', 'exc', '', 'grn') + D.arrow(375, 70, 375, 98) +
    D.box(470, 20, 100, 50, 'AVR', 'voltage', 'avr', '', 'alt') + D.arrow(470, 45, 412, 45) + D.pa('285,20 285,8 520,8 520,18', 'dash') +
    D.w('410,145 600,145') + D.dot(450, 145) + D.pa('450,145 450,95 535,95 535,72', 'dash') + D.t(458, 112, 'sensing (VT)', 'bs', 'start') +
    D.hbrk(600, 680, 145, 'acb') + D.w('680,145 720,145') + D.hs('bus', `<rect class="hit" x="711" y="60" width="18" height="190"/><line class="bus" x1="720" y1="60" x2="720" y2="250"/>`) + D.t(728, 64, 'MSB', 'zn', 'start') +
    D.box(470, 215, 140, 56, 'Protection relay', 'via CTs / VTs', 'rel', '', 'red') + D.dot(520, 145) + D.pa('520,145 520,213', 'dash') + D.pa('610,243 640,243 640,163', 'dash') + D.t(648, 222, 'trip', 'bs', 'start') +
    D.box(250, 215, 160, 56, 'Synchroniser', '+ load sharing', 'syn') + D.pa('330,215 330,200 8,200 8,45 18,45', 'dash'),
  keys: {
    gov: ['Governor', 'Holds the engine speed (= frequency) and, in parallel running, shares the active power (kW) between sets by moving the fuel rack or injection.'],
    eng: ['Diesel engine', 'Prime mover. Its safeties (overspeed, low lube oil pressure, high jacket water temperature …) can stop the set or reduce load.'],
    cpl: ['Coupling', 'Flexible rubber-element coupling, or a rigid flange for single-bearing alternators. Check alignment and element condition.'],
    alt: ['Alternator', 'Rotating field induces three-phase voltage in the stator. Voltage depends on speed and field current; frequency on speed.'],
    pmg: ['PMG (permanent-magnet generator)', 'If fitted, supplies the AVR with power independent of the main output – helps voltage build-up and keeps excitation during short circuits.'],
    exc: ['Exciter + rotating diodes', 'Small alternator on the same shaft; its output is rectified by rotating diodes and fed to the main field. A failed diode shows up as excitation problems.'],
    avr: ['AVR (automatic voltage regulator)', 'Senses output voltage and adjusts the exciter field to hold voltage; in parallel running it shares reactive power (kvar) – droop or cross-current compensation.'],
    acb: ['Generator breaker (ACB)', 'Closed by the synchroniser when voltage, frequency and phase match; tripped by the protection relay.'],
    rel: ['Generator protection relay', 'Overcurrent, short-circuit, reverse power, under / over voltage and frequency – trips the breaker. Fed from CTs and VTs.'],
    syn: ['Synchroniser / load sharing', 'Auto-synchroniser or PMS genset controller: adjusts the governor to match frequency and phase, then closes the breaker; afterwards shares kW.'],
    bus: ['Main busbar', 'The common bus where sets run in parallel.'] } }); };
  const NOTE = '<p>General guidance only – values shown are typical. The engine and alternator maker’s manuals, the PMS / switchboard documentation, SOLAS and class rules always govern.</p>';

  const S = [
    ['overview', '🛢️', 'Overview', () =>
      `<p>A <b>diesel generator set (DG / genset)</b> is a diesel engine coupled to a synchronous alternator, with its own control panel and protection, feeding the main switchboard (MSB). Most ships have two to four main DGs running in parallel under a <b>Power Management System (PMS)</b>, plus an <b>emergency generator</b> feeding the emergency switchboard (ESB).</p>` +
      H('Why it matters to the ETO') + L([
        'The DGs are the heart of the ship’s electrical plant – a fault in a governor, AVR or protection relay can cause a <b>blackout</b>.',
        'The engine side is normally the engineers’ responsibility, but the <b>governor, actuator, speed pickups, ECU, sensors, safety system, alternator, AVR, panel and protection</b> are typically the ETO’s.',
        'Parallel operation, load sharing and PMS automation join mechanical and electrical behaviour – the ETO must understand both.']) +
      H('Typical ratings') + TB(['Item', 'Typical values'], [
        ['Main DG output', 'Approx. 500 kW to 4 MW per set on merchant ships; larger on cruise / offshore diesel-electric'],
        ['Voltage / frequency', '440 V or 690 V LV; 3.3 kV, 6.6 kV or 11 kV HV; 60 Hz (most ships) or 50 Hz'],
        ['Speed', 'Medium-speed 720 / 900 rpm (60 Hz) or high-speed 1800 rpm (60 Hz); 750 / 1000 / 1500 rpm at 50 Hz'],
        ['Power factor rating', 'Alternator rated at 0.8 pf lagging (kVA = kW / 0.8)'],
        ['Emergency generator', 'Typically 100–500 kW, high-speed, radiator-cooled, own fuel tank']]) +
      `<p>Related pages: ${A('enginelaptop.html', 'Connecting a Laptop to an Engine Controller')}, ${A('generator.html', 'Generators')}, ${A('plant.html', 'Power Plant &amp; Load Balance')}, ${A('pmssim.html', 'PMS / DP / Blackout Simulator')}, ${A('switchboards.html', 'Main &amp; Emergency Switchboards')}.</p>` + NOTE
    ],
    ['structure', '🏗️', 'Genset structure', () =>
      FIG() + TB(['Part', 'Main components', 'ETO interest'], [
        ['Diesel engine', 'Block, crankshaft, fuel injection, turbocharger, LO and cooling systems, starting system', 'Sensors, actuators, starting circuits, safety system, ECU'],
        ['Alternator', 'Stator, rotor (field), exciter, rotating diodes, AVR, PMG (if fitted), bearings, space heaters, RTDs', 'Electrical heart: insulation, excitation, voltage control, temperatures'],
        ['Coupling', 'Flexible (rubber element) coupling or rigid flange for single-bearing alternators', 'Alignment, vibration, torsional behaviour'],
        ['Base frame', 'Common base frame on resilient mounts (anti-vibration)', 'Flexible connections for cables, earth bonding strap across mounts'],
        ['Local control panel', 'Start / stop, local / remote, speed and voltage indication, alarms, emergency stop', 'Wiring, sensors, switch positions, panel PLC'],
        ['Generator panel in MSB', 'ACB (air circuit breaker), protection relay, synchroscope / auto-synchroniser, load-sharing unit, metering, CTs and VTs', 'Protection settings, breaker maintenance, sync and sharing']]) +
      H('Typical layout notes') + L([
        '<b>Two-bearing</b> alternators have their own bearings and a flexible coupling; <b>single-bearing</b> alternators are bolted to the flywheel via flex plates and rely on the engine main bearing at the drive end.',
        'Engine and alternator are aligned on the common base frame; the whole set sits on resilient mounts – cables and pipes must have flexible sections.',
        'The <b>genset controller</b> (e.g. a multi-function unit) may combine engine start / stop logic, protection, synchronising and load sharing in one device.',
        'Power cables leave the alternator terminal box to the MSB generator section; CTs for differential protection may be at both the star point and the line side.']) + NOTE
    ],
    ['engine', '⚙️', 'Engine control, governor & safeties', () =>
      `<p>🧊 See a real generator engine in 3D, cut open and running: ${A('engine3d.html', 'Four-Stroke Diesel Engine 3D Model')}. A mechanical governor from inside: ${A('governor3d.html', 'Engine Governor 3D Model')}.</p>` +
      H('Starting systems') + L([
        '<b>Starting air</b> (medium-speed engines): air at typically 25–30 bar from receivers; start air valve (solenoid-piloted) admits air to the air-start motor or directly to the cylinders. Check solenoid, pilot valve, receiver pressure and the turning-gear interlock.',
        '<b>Electric start</b> (high-speed engines, emergency DG): 24 V DC starter motor(s) from dedicated batteries; check battery voltage, starter relay / solenoid and cable connections.',
        '<b>Hydraulic / spring start</b>: sometimes used as a second start source for emergency generators.',
        'Start sequence (typical): pre-lube OK → start command → crank → firing speed detected → starter cut-out → run-up to rated speed → voltage builds up → “ready to connect”.',
        '<b>Start failure</b>: if firing speed is not reached within a set time (typically 5–10 s), the attempt is stopped; typically up to 3 attempts, then “start failure” alarm.']) +
      H('Governor') + TB(['Type', 'Description'], [
        ['Mechanical-hydraulic', 'Flyweights sense speed, hydraulic servo moves the fuel rack; speed set by a synchronising motor; droop set mechanically'],
        ['Electronic + actuator', 'Electronic controller reads magnetic pickups, drives an electric or electro-hydraulic actuator on the fuel rack; droop / isochronous selectable'],
        ['Engine ECU (common rail)', 'Engine control unit controls injection directly; speed and load-sharing commands via analogue signal or bus']]) +
      L([
        '<b>Speed pickup (MPU)</b>: magnetic sensor on the flywheel teeth; air gap 0.25–1.02 mm (0.010–0.040 in) at the closest point per Woodward – your pickup maker’s figure governs (see ' + A('mesensors.html', 'Engine Sensors &amp; Instrumentation') + '). Loss of the pickup signal stops the electronic governor – usually two pickups are fitted.',
        '<b>Actuator</b>: converts the governor signal to fuel rack position; check linkage freedom, signal (e.g. 4–20 mA or PWM) and the hydraulic oil level on electro-hydraulic types.',
        '<b>Raise / lower</b> speed signals come from the synchroniser, load-sharing unit or PMS.']) +
      H('Safety shutdowns and alarms (typical)') + TB(['Function', 'Typical action'], [
        ['Overspeed', 'Shutdown at typically 110–115 % rated speed – independent mechanical or electronic overspeed trip'],
        ['Low lube oil pressure', 'Alarm at first level, shutdown at lower level'],
        ['High jacket cooling water (JCW) temperature', 'Alarm, then shutdown or load reduction (maker-dependent)'],
        ['Start failure', 'Alarm; PMS starts next standby generator'],
        ['High exhaust gas temperature / deviation', 'Alarm (load reduction on some engines)'],
        ['Low fuel pressure, high LO temperature', 'Alarm'],
        ['Oil mist in crankcase (engines of 2250 kW and above or bore over 300 mm)', 'Alarm and automatic shutdown (IACS UR M10.8, M36)'],
        ['Emergency stop', 'Immediate shutdown (fuel cut-off, stop solenoid)']]) +
      L([
        'Oil mist detection, alarm levels and what to do after an alarm: ' + A('meomd.html', 'Oil Mist Detection &amp; Crankcase Safety') + '.',
        'Safety system is <b>separate from the alarm system</b> and normally works independently of the governor / control system.',
        '<b>Shutdown override</b> exists on some installations (e.g. emergency generator or DP) – only selected shutdowns (overspeed always remains active).',
        '<b>Pre-lubrication</b>: pre-lube pump runs continuously or intermittently on standby engines so bearings are oiled before a start.',
        '<b>Preheating</b>: jacket water heater keeps standby engines warm (typically 40–60 °C) for quick, low-wear starts and to allow fast loading.']) + NOTE
    ],
    ['alternator', '🔌', 'Alternator, excitation & AVR', () =>
      `<p>🧊 The AVR opened, with its supply, transistor, sensing, potentiometers and jumpers: ${A('avr3d.html', 'AVR 3D Model')}.</p>` +
      `<p>🧊 See it in 3D, cut open and turning: ${A('alternator3d.html', 'Brushless Alternator 3D Model')}.</p>` +
      H('Brushless alternator – how it works') + L([
        'The <b>main field</b> is on the rotor; the <b>main stator</b> carries the three-phase output windings.',
        'The <b>exciter</b> is a small inverted alternator: field on the stator, armature on the rotor. Its AC output is rectified by the <b>rotating diode bridge</b> on the shaft and feeds the main field – no brushes or slip rings.',
        'A <b>varistor (surge suppressor)</b> across the rotating bridge protects the diodes from voltage spikes.',
        'The <b>AVR</b> measures output voltage and controls the DC current into the exciter field to keep the voltage constant.']) +
      H('Excitation power sources') + TB(['System', 'Description', 'Notes'], [
        ['Self-excited (shunt)', 'AVR powered from the main output terminals', 'Relies on residual magnetism to build up; voltage collapses during a short circuit'],
        ['PMG (permanent magnet generator)', 'Small PMG on the shaft powers the AVR independently', 'Reliable build-up and sustained short-circuit current for selective tripping'],
        ['Auxiliary winding / compound', 'Extra stator winding or CT compounding supports excitation under load', 'Maker-specific']]) +
      H('Other alternator parts') + L([
        '<b>Windings</b>: Class F or H insulation, typically used to Class F or B temperature rise. Star-connected; neutral may be insulated (IT) or earthed via resistor (HV).',
        '<b>Bearings</b>: rolling or sleeve bearings; the non-drive-end bearing is often <b>insulated</b> to stop shaft currents – do not bridge the insulation.',
        '<b>Space heaters</b>: switched on automatically when the breaker is open / set is stopped, to prevent condensation in the windings.',
        '<b>RTDs (PT100)</b>: in stator windings (typically two per phase) and bearings for temperature alarms.',
        '<b>AVR settings</b>: voltage set-point, stability (gain), droop / quadrature-droop for kVAr sharing, under-frequency roll-off (V/Hz), over-excitation limit.',
        '<b>Residual magnetism</b>: if lost, a self-excited alternator will not build up voltage – field flashing with a DC source (per maker) restores it.']) + `<p>⚡ Find real faults with meter and battery: ${A('avrsim.html', 'AVR &amp; Excitation Faults Simulator')}.</p>` + NOTE
    ],
    ['sync', '🔄', 'Synchronising, load sharing & PMS', () =>
      FIG2() + `<p>🎚️ Try it yourself at a 3D switchboard: ${A('syncsim.html', 'Generator Synchronising Simulator')}.</p>` + H('Synchronising conditions') + TB(['Condition', 'Typical limit before closing'], [
        ['Voltage difference', 'Within approx. ±5 % of bus voltage'],
        ['Frequency difference (slip)', 'Incoming slightly faster, typically 0.1–0.2 Hz'],
        ['Phase angle', 'Within approx. ±10° – breaker closed just before 12 o’clock on the synchroscope'],
        ['Phase sequence', 'Must be identical – checked at commissioning and after any cable work']]) +
      L([
        'Auto-synchroniser adjusts speed (governor) and voltage (AVR) and closes the breaker; a <b>check-synchronising relay</b> blocks closing outside limits.',
        'Manual synchronising: synchroscope and sync lamps; never close when the pointer moves fast or with large voltage difference.',
        '<b>Dead-bus closing</b>: closing onto a dead bar is allowed only with a dead-bus confirmation (blackout).']) +
      FIG3() + H('Active power (kW) sharing') + L([
        'Active power is set by the <b>fuel</b> (governor). kW sharing is achieved with <b>speed droop</b> (typically 3–5 %) or with an <b>isochronous load-sharing</b> line between governors / controllers.',
        'Droop: frequency drops as load rises; sets with equal droop share in proportion to rating. PMS or the operator trims frequency back to nominal.',
        'Isochronous: frequency stays constant; controllers communicate (analogue line or bus) to share load equally.']) +
      H('Reactive power (kVAr) sharing') + L([
        'Reactive power is set by <b>excitation</b> (AVR). Sharing via <b>voltage droop / quadrature droop</b> (a CT signal into the AVR) or a cross-current (reactive differential) connection.',
        'Unequal kVAr sharing shows as different currents and power factors at the same kW – check AVR droop settings and the droop CT (polarity, phase, burden).']) +
      H('PMS functions') + TB(['Function', 'Description'], [
        ['Load-dependent start', 'Starts the next standby DG when load exceeds a level (typically 80–90 %) for a set time'],
        ['Load-dependent stop', 'Stops a DG when remaining sets can carry the load below a level (typically 50–60 %) after a delay'],
        ['Standby selection', 'Operator sets start priority; next set takes over automatically on a fault'],
        ['Blackout start', 'On bus failure, starts standby DG(s), closes the first breaker onto the dead bus, then reconnects consumers sequentially'],
        ['Heavy consumer start', 'Requests are held until enough spare power is online'],
        ['Preferential trip', 'Non-essential loads tripped on generator overload (typically in 2–3 stages)'],
        ['Frequency / load control', 'Keeps frequency at nominal and balances kW between sets']]) + NOTE
    ],
    ['msync', '🤝', 'Manual synchronising & load transfer step by step', () =>
      FIG4() +
      H('Synchronising lamps (classic back-up method)') + L([
        '<b>Dark-lamp method</b>: one lamp across each pole of the open breaker. All three go dark and bright together when the phase sequence is right; close in the middle of the dark period (textbook method).',
        'If the lamps go dark one after the other (rotating), the phase sequence is wrong – do not close; check the connections (textbook method).',
        'Lamps cannot show a small phase error or which set is faster – the synchroscope is the main instrument; lamps are a back-up (common practice).']) +
      H('Droop worked example (derived)') + TB(['Item', 'Value'], [
        ['Two identical sets', '1000 kW each, 4 % speed droop, 50 Hz'],
        ['Droop line', 'f = f<sub>no-load</sub> − 2 Hz × (P ÷ 1000 kW) – 4 % of 50 Hz is 2 Hz'],
        ['No-load set-points', 'G1 52.0 Hz, G2 51.8 Hz (0.2 Hz apart)'],
        ['Total load 1000 kW', 'Bus settles at 50.9 Hz: G1 carries 550 kW, G2 450 kW'],
        ['Result', 'A 0.2 Hz difference in set-points gives a 100 kW (10 %) imbalance – equal droop alone does not share equally if the set-points differ']]) +
      L(['Arithmetic: (52.0 − f) × 500 + (51.8 − f) × 500 = 1000 → f = 50.9 Hz; G1 = (52.0 − 50.9) × 500 = 550 kW (derived).',
        'The PMS or the operator trims the set-points to share equally and bring the frequency back to 50 Hz. Faults when sets will not share: see Troubleshooting.']) + NOTE
    ],
    ['protect', '🛡️', 'Protection & alarms', () =>
      TB(['Protection', 'ANSI', 'Typical setting', 'Purpose'], [
        ['Reverse power', '32', 'Approx. 8–15 % rated kW (diesel), 3–10 s', 'Stops the set motoring when its engine fails or fuel is lost'],
        ['Overcurrent (time-delayed)', '51', 'Approx. 110–125 % In, delay coordinated with preferential trip', 'Thermal overload protection'],
        ['Short circuit (instantaneous / short-time)', '50', 'Approx. 2.5–4 × In with short delay for selectivity', 'Clears faults; must be selective with feeder breakers'],
        ['Under-voltage', '27', 'Approx. 70–85 % Un with delay', 'Loss of excitation, prevent closing onto a dead or low bus'],
        ['Over-voltage', '59', 'Approx. 110–120 % Un with delay', 'AVR failure'],
        ['Under / over frequency', '81', 'Approx. ±5–10 % with delay', 'Governor fault, overload'],
        ['Loss of excitation / reverse reactive power', '40 / 32Q', 'Maker / study dependent', 'Excitation failure – set absorbs kVAr from others'],
        ['Differential', '87G', 'Approx. 5–20 % In (HV gensets)', 'Internal winding faults; fast trip'],
        ['Earth fault', '51N / 64', 'Per system earthing (HV resistor-earthed)', 'Stator earth faults; LV IT systems use insulation monitoring alarm'],
        ['Negative sequence / unbalance', '46', 'Maker dependent', 'Rotor heating from unbalanced loads']]) +
      L([
        'Trips may open only the <b>generator breaker</b> or also <b>shut down the engine</b> and de-excite the alternator (e.g. differential).',
        'Settings come from the <b>protection coordination / discrimination study</b> – do not change them without approval and records.',
        'Typical genset alarms: winding and bearing high temperature (RTDs), diode failure (if monitored), AVR fault, breaker trip, sync failure, PMS communication failure.',
        'Large consumer starting must not cause under-voltage tripping – check voltage dip on big motor starts.']) + NOTE
    ],
    ['emergency', '🚨', 'Emergency generator', () =>
      H('Key requirements (SOLAS II-1, typical)') + L([
        'Located <b>above the uppermost continuous deck</b>, outside the machinery spaces, with independent fuel, cooling (usually radiator) and ventilation.',
        '<b>Automatic start</b> and automatic connection to the emergency switchboard on loss of main power – within <b>45 seconds</b>; otherwise a transitional source of emergency power (batteries / UPS) is required.',
        'Able to start from cold, typically down to <b>0 °C</b> – preheater, suitable fuel and lube oil.',
        '<b>Two independent starting sources</b> (typically): stored energy for at least three consecutive starts plus a second source for three further starts within 30 min, unless manual starting is shown effective.',
        'Supply duration typically <b>18 h for cargo ships</b> and <b>36 h for passenger ships</b> for the listed emergency services.',
        'Normally only short-term parallel operation with the main supply is allowed for testing / load transfer (per class rules and design).',
        'Emergency switchboard normally fed from the MSB via an interconnector; the interconnector opens automatically when the emergency generator connects.']) +
      H('Testing (typical)') + TB(['Interval', 'Test'], [
        ['Weekly', 'Start and run, check starting batteries / air, fuel level, alarms, heaters'],
        ['Monthly', 'Run on load (via test procedure or load transfer), check voltage, frequency, temperatures'],
        ['Periodically / survey', 'Simulated blackout test: auto start and connect within 45 s; check both start sources; record results']]) +
      L([
        'Keep the set in <b>AUTO</b> after any test or maintenance – a set left in manual is a common audit / PSC finding.',
        'Check day tank level, fuel valve open, radiator coolant, louvres / ventilation dampers open in auto.',
        'Starting batteries: charger function, electrolyte / voltage, terminals tight and greased.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'The <b>single-line diagram</b>: which generator feeds which bus section, bus-tie breakers, shore connection, emergency interconnector.',
        'Each genset’s <b>start / stop and safety logic</b>: which signals stop the engine, which only alarm, which can be overridden.',
        '<b>Governor and AVR types</b> and settings: droop or isochronous, gain, droop CTs, load-sharing lines.',
        '<b>Protection relay settings</b> and where the coordination study is kept.',
        'How the <b>PMS</b> decides to start, stop, sync and shed load; how to run in manual / semi-auto if the PMS fails.',
        'How to <b>synchronise manually</b> and close a breaker safely onto a dead bus during a blackout.',
        'How to restore <b>residual magnetism</b> (field flashing) and test rotating diodes per maker.',
        'Emergency generator requirements, start sources and test procedure.',
        'Safe isolation: breaker racked out / locked, engine blocked from start (start air shut / battery isolated, control in local), space heater supply isolated before entering the terminal box.',
        'Spare parts on board: AVR, diodes / diode bridge, varistor, speed pickup, actuator, relay cards.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & testing', () =>
      TB(['Interval (typical)', 'Task'], [
        ['Daily / each watch', 'Check running sets: kW, kVAr, current balance, voltage, frequency, winding and bearing temperatures, alarms; standby sets in AUTO, preheat and pre-lube running'],
        ['Weekly', 'Emergency generator test run; check standby DG space heaters and preheaters; starting battery checks'],
        ['Monthly', 'Emergency generator on-load test; check panel indication lamps and meters; clean filters on alternator air intake'],
        ['3-monthly', 'Insulation resistance (IR) of stator windings when stopped (with AVR / electronics disconnected); speed pickup and actuator linkage check; terminal tightness visual'],
        ['6-monthly', 'AVR check: voltage set-point, stability, droop; rotating diode and varistor test (per maker); governor response check'],
        ['Yearly', 'Protection relay tests (secondary injection), breaker maintenance and trip tests, load test with load bank or ship load (steps in the next section), alignment / vibration check, thermography of connections'],
        ['Survey / major overhaul', 'Full protection test, PI test on HV windings, cleaning and varnishing of windings as needed, bearing renewal per hours, alignment after engine overhaul']]) +
      L([
        'Record IR values corrected to a reference temperature and trend them – a falling trend is more important than a single value.',
        'Typical IR minimum for LV machines is around 1 MΩ, but healthy windings show much higher values; follow the maker and class.',
        'Test the safety shutdowns (overspeed, low LO pressure, high JCW temperature) as per the planned maintenance system.']) + NOTE
    ],
    ['loadbank', '🔥', 'Load bank test step by step', () => { const X = (u, t) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
      const GN = X('https://www.generac.com/globalassets/pdfs/industrial/whitepapers/201901235-load-bank-testing-whitepaper.pdf', 'Generac'), AV = X('https://avtronpower.com/wp-content/uploads/2023/04/3000-Series-Manual-Avtron-2023-v3.1.pdf', 'Avtron load bank manual'), M5 = X('https://turkloydu.org/pdf-files/iacs-karar-ve-csr-degisimleri/iacs-es-gereklilikleri/UR_M51_Rev4_TR_EN.pdf', 'IACS UR M51');
      return '<p>A load bank is a big electric heater on wheels or in a container. It loads one generator up to 100 %, without the ship’s network. You need it when the ship has not enough load: after an overhaul, for the emergency generator, in dry dock, or when a set runs for months at low load.</p>' +
        H('Which load bank?') + TB(['Type', 'Tests', 'Does not test'], [
          ['Resistive, power factor 1.0', 'Engine, governor, cooling at full kW', 'Alternator at full current and AVR with reactive load'],
          ['Resistive and reactive, power factor 0.8', 'Engine and alternator together, AVR, kvar sharing of parallel sets', '–']]) +
        '<p><b>Calculated example</b>, 500 kW set with power factor 0.8 at 440 V: 100 % kW on a resistive bank gives 656 A, with power factor 0.8 it is 820 A. So the resistive test loads the alternator with only 80 % of its rated current.</p>' +
        '<p><b>Voltage matters:</b> power of a resistor goes with the square of the voltage. A bank made for 480 V gives only 84 % of its kW on 440 V (calculated). Never connect a bank to a higher voltage than on its rating plate, and check the frequency of its fan too.</p>' +
        H('The test') + FIG5() +
        H('Before the day') + L([
          '<b>Permit and plan:</b> who starts, who stops, which communication, where is the emergency stop. Tell the bridge: this set is not available for the ship now.',
          '<b>PMS:</b> put the set out of automatic. Otherwise the PMS may start or connect it, or count on its power.',
          '<b>Cables:</b> sized for the full current at the real power factor. If several cables per phase run in parallel, take the same length and type.',
          '<b>Neutral:</b> most ship networks have an insulated neutral. Follow the drawing of the generator, do not connect N to earth only because the bank has such a terminal.',
          '<b>Air:</b> the manual we read asks for 1 m free on the inlet side and 5 m on the outlet side. All kW come out as hot air: no paint, rags, cables or people in front. Not in a hazardous area.',
          '<b>Protection stays on.</b> A test without trips is not a test.']) +
        H('Write down at each step') + TB(['Electrical', 'Engine', 'Around it'], [
          ['kW, kvar, power factor', 'Exhaust temperature of each cylinder', 'Engine room temperature'],
          ['Voltage and current of all three phases', 'Cooling water and lubricating oil temperature', 'Vibration, noise, smoke colour'],
          ['Frequency: dip, and time until steady', 'Oil pressure, fuel rack or fuel index', 'Leaks'],
          ['Excitation current or voltage', 'Charge air pressure and temperature', 'Breaker, lugs and cables with a thermal camera'],
          ['Winding and bearing temperature', 'Turbocharger speed, if shown', 'Time of each reading']]) +
        H('What class asks for on a new ship') + `<p>For engines that drive main generators, ${M5} lists for the trials on board: 100 % rated electrical power for at least <b>60 minutes</b>, 110 % for at least <b>10 minutes</b>, and a demonstration of the load steps. In service, your class and the maker’s planned maintenance decide. Do not run 110 % without the maker’s word.</p>` +
        H('Running too long at low load') + `<p>A diesel that runs cold does not burn all its fuel. Soot and unburnt fuel collect in the exhaust (“wet stacking”): black wet drops at the joints, smoke, less power. A run at high load burns it off. ${GN} recommends at least 2 hours with a load bank once a year for diesel sets that run little. Your engine maker’s low-load limits come first. Raise the load slowly: old soot can catch fire in the exhaust.</p>` +
        H('What the result tells you') + TB(['You see', 'Look at'], [
          ['Frequency falls more and more near full load', 'Fuel supply and filters, rack stop, governor, charge air'],
          ['Voltage falls, frequency is good', 'AVR, exciter, rotating diodes'],
          ['Voltage swings after each step', 'AVR stability setting'],
          ['Frequency swings after each step', 'Governor setting, play in the linkage'],
          ['Currents of the three phases differ', 'Load bank element or fuse out, loose connection. Measure the bank before you blame the alternator'],
          ['Load bank trips itself', 'Fan, air flow, hot air coming back to the inlet, closed doors'],
          ['Cooling water temperature never gets steady', 'Cooler dirty, thermostat valve, sea water flow']]) +
        H('No load bank on board?') + '<p>Use the ship’s own load: put one set alone on the bus and add thrusters, ballast pumps or cargo fans step by step, in a safe place and with a second set ready. This tests the set with real motors, but the load is less steady, and a trip means a blackout.</p>' +
        `<p>Sources: ${GN} (steps, types, wet stacking), ${AV} (air, earth, fan supply, checks), ${M5} (class trials). The fault table, the list “Before the day” and the soot warning are common practice. More: ${A('pmsguide.html', 'Power Management System')}, ${A('emergency.html', 'Emergency First Actions')}.</p>` + NOTE; }
    ],
    ['trouble', '🧰', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely causes', 'Checks / actions'], [
        ['No voltage build-up', 'Loss of residual magnetism, failed AVR, open exciter field, failed rotating diodes, speed too low, AVR fuse', 'Check speed, AVR supply and fuses, exciter field resistance, diodes; field flash per maker'],
        ['Voltage high or unstable', 'AVR sensing lost, AVR fault, wrong stability setting, loose connection', 'Check sensing fuses / wiring, AVR settings, terminals; replace AVR if faulty'],
        ['Speed / frequency hunting', 'Governor gain too high, sticking fuel linkage, actuator fault, air in hydraulic governor, faulty speed pickup', 'Check linkage freedom, actuator signal, pickup gap and signal, governor settings'],
        ['Will not share kW', 'Different droop settings, load-sharing line fault, governor fault, engine fuel limitation', 'Compare droop / mode settings, load-sharing signals, engine condition'],
        ['Will not share kVAr', 'Wrong AVR droop setting, droop CT fault or wrong polarity, AVR fault', 'Check droop CT wiring and burden, AVR droop setting, cross-current circuit'],
        ['Reverse power trip', 'Fuel starvation, governor / actuator fault, engine fault, unloading with poor sharing, wrong set-point', 'Check fuel supply and filters, actuator, governor settings, load sharing'],
        ['Fails to start', 'Low start air or battery, start solenoid, turning gear engaged, shutdown not reset, fuel not available, pickup fault', 'Check start source, interlocks, reset, fuel, speed signal, local / remote selection'],
        ['Starts then stops', 'Shutdown active (LO pressure, overspeed), speed pickup fault, fuel limitation', 'Read alarm / shutdown log, check sensors and their wiring'],
        ['Will not synchronise', 'Auto-synchroniser fault, raise / lower signals not working, voltage difference too large, check-sync relay', 'Check sync unit, governor and AVR remote adjust, VT fuses, try manual sync'],
        ['Breaker will not close', 'Spring not charged, undervoltage coil not energised, interlock, check-sync block, trip not reset', 'Check spring motor, UV release supply, interlocks, protection reset'],
        ['Alternator overheating', 'Overload, unbalanced load, blocked air filters / cooler, fan damage, high ambient', 'Check load and current balance, filters, cooler water, RTDs'],
        ['High vibration', 'Misalignment, coupling damage, loose mounts, unbalanced rotor, misfiring cylinder', 'Measure vibration, check coupling elements, mounts, alignment, engine combustion'],
        ['Bearing temperature high', 'Lubrication, bearing wear, shaft currents (insulation bridged), misalignment', 'Check oil / grease, bearing insulation, alignment']]) + NOTE
    ],
    ['safety', '📚', 'Safety & lessons', () =>
      H('Safe working') + L([
        'Before working on an alternator or its panel: breaker open and <b>racked out / locked</b>, engine <b>blocked from starting</b> (control in local / blocked, start air closed and vented, or batteries isolated), PMS standby selection removed, permit to work.',
        'Remember other voltage sources: <b>space heaters</b>, PMG, AVR sensing VTs, CT secondaries (never open-circuit a loaded CT).',
        'A turning alternator with residual magnetism generates voltage – never work on terminals while the engine is turning.',
        'HV gensets: apply earths after proving dead, follow HV safety rules.',
        'Rotating parts and hot surfaces: guards in place, no loose clothing near couplings.']) +
      H('Lessons learned') + L([
        'Many blackouts start with a <b>governor or AVR fault</b> on one set that makes healthy sets trip – good protection settings and sharing checks prevent this.',
        'Standby sets left in manual, shutdowns not reset, or preheating off are frequent causes of failed blackout recovery.',
        'A failed rotating diode may only show as higher exciter current and AVR output – trend AVR output at a given load.',
        'Speed pickup cables and connectors suffer from vibration and oil – inspect and secure them.',
        'After overhaul, check <b>phase sequence</b>, alignment, protection and sharing before handing the set back to service.',
        'Emergency generator tests must be real: start from stopped and cold in AUTO, record time to connect.']) + NOTE
    ]
  ];
  ETO.page({
    title: 'Diesel Generators (Guide)', icon: '🛢️', accent: '#ea580c',
    subtitle: 'Main and emergency diesel generator sets from the ETO view – engine control, governor and safeties, alternator, excitation and AVR, synchronising, load sharing and PMS, protection, emergency generator, maintenance, troubleshooting and safety.',
    refs: ['SOLAS II-1 Reg. 42–44', 'IEC 60092-301 / 60092-202', 'IEC 60034-1', 'Class rules (DNV, ABS, LR, BV…)'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
