(function () {
  const { esc } = ETO;
  const { heading: H, stepList: L, table: TB, pageLink: A } = ETO.ui;
  const NOTE = '<p>General, maker-independent guidance for ETOs. Sensor types, ranges and set points are engine-specific – the engine maker’s instrument lists, the class-approved alarm list and the safety management system always govern.</p>';
  const GP = '<p class="muted"><b>General practice:</b> the points in this list are common practice, not taken from one rule or maker’s manual – your system’s manuals govern.</p>';
  const GRN = '#16a34a', RED = '#dc2626', CU = '#b45309';
  const box = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="color-mix(in srgb,${c} 12%,var(--card))" stroke="${c}"/>`;

  // ---------- Figure 1: sensor location map ----------
  const MAP = [
    [1, 300, 100, 'Exhaust gas temperature after each cylinder', 'Thermocouple (type K)', 'alarm · slowdown'],
    [2, 205, 80, 'Exhaust gas temperature before / after turbocharger', 'Thermocouple (type K)', 'alarm'],
    [3, 150, 50, 'Turbocharger speed', 'Speed sensor', 'indication · high alarm (turbocharger categories B and C)'],
    [4, 240, 124, 'Scavenge air receiver pressure · scavenge box temperature (fire)', 'Pressure transmitter · temperature sensor', 'indication · alarm, slowdown'],
    [5, 360, 165, 'Cylinder cooling water outlet temperature', 'Pt100', 'alarm · slowdown'],
    [6, 205, 256, 'Lube oil pressure to main & thrust bearings', 'Pressure transmitter + separate shutdown sensor', 'alarm · slowdown · standby pump · shutdown'],
    [7, 470, 250, 'Bearing oil outlet temperatures · oil mist in crankcase', 'Pt100 · oil mist detector', 'alarm · slowdown (oil mist on medium / high-speed engines: alarm · shutdown – UR M10.8)'],
    [8, 690, 184, 'Engine speed, direction · overspeed · crank position', 'Magnetic pickups / encoders', 'indication · shutdown (overspeed)'],
    [9, 205, 216, 'Fuel oil pressure at engine inlet', 'Pressure transmitter', 'alarm · standby pump'],
    [10, 650, 150, 'Starting air pressure', 'Pressure transmitter', 'alarm']];
  const F1 = () => { const D = ETO.D;
    const cyl = [270, 360, 450, 540].map(x => `<rect x="${x}" y="110" width="60" height="80" rx="4" fill="color-mix(in srgb,var(--accent) 10%,var(--card))" stroke="var(--ink-2)" stroke-width="2"/><line x1="${x + 30}" y1="110" x2="${x + 30}" y2="90" stroke="var(--ink-2)" stroke-width="3"/>`).join('');
    const s = D.box(40, 50, 110, 60, 'Turbo-', 'charger', 'tc') +
      `<rect x="250" y="60" width="380" height="30" rx="6" fill="color-mix(in srgb,#9a3412 12%,var(--card))" stroke="#9a3412" stroke-width="2"/>` + D.t(440, 80, 'exhaust receiver', 'bs') +
      `<line x1="150" y1="75" x2="250" y2="75" stroke="#9a3412" stroke-width="3"/>` +
      D.box(160, 120, 80, 70, 'Scav. air', 'receiver', 'sr') + `<path d="M95 110V155H156" stroke="#0ea5e9" stroke-width="2.4" fill="none" marker-end="url(#ah)"/>` +
      cyl + D.t(435, 104, 'cylinders', 'bs') +
      `<rect x="250" y="190" width="380" height="90" rx="6" fill="color-mix(in srgb,var(--accent) 6%,var(--card))" stroke="var(--ink-2)" stroke-width="2"/>` + D.t(440, 275, 'crankcase · bearings', 'bs') +
      `<line x1="630" y1="235" x2="645" y2="235" stroke="var(--ink-2)" stroke-width="6"/><circle cx="690" cy="235" r="45" fill="none" stroke="var(--ink-2)" stroke-width="3"/>` + D.dot(690, 235) + D.t(690, 300, 'flywheel', 'bs') +
      `<path d="M150 216H246" stroke="#d97706" stroke-width="2.4" fill="none" marker-end="url(#ah)"/>` + D.t(146, 220, 'fuel in', 'bs', 'end') +
      `<path d="M150 256H246" stroke="var(--ink-2)" stroke-width="2.4" fill="none" marker-end="url(#ah)"/>` + D.t(146, 260, 'lube oil in', 'bs', 'end') +
      `<path d="M740 150H604" stroke="#0ea5e9" stroke-width="2.4" fill="none" marker-end="url(#ah)"/>` + D.t(740, 140, 'starting air', 'bs', 'end') +
      MAP.map(([n, x, y]) => D.hs('s' + n, `<circle cx="${x}" cy="${y}" r="11" fill="#facc15" stroke="var(--ink-2)" stroke-width="1.6"/><text x="${x}" y="${y + 4}" text-anchor="middle" style="font-size:11px;font-weight:700;fill:#1f2937">${n}</text>`)).join('') +
      D.t(400, 326, 'Two-stroke engine, simplified · numbers: see the table below · positions typical', 'bs');
    return ETO.fig({ id: 'mnm', title: 'Where the main engine sensors are (cross-head engine, typical)', w: 800, h: 338, minw: 640, svg: s,
      keys: Object.assign({ tc: ['Turbocharger', 'Exhaust drives the turbine; the compressor sends air to the scavenge air receiver.'], sr: ['Scavenge air receiver', 'Feeds the scavenge ports of all cylinders.'] },
        Object.fromEntries(MAP.map(([n, , , t, ty, sg]) => ['s' + n, [n + ' · ' + t, ty + '. IACS UR M35 (cross-head engines): ' + sg + '.']]))) }); };

  // ---------- Figure 2: Pt100 2/3/4-wire (stepper) ----------
  const F2 = () => { const D = ETO.D;
    const rl = (x, y) => `<rect x="${x}" y="${y - 7}" width="40" height="14" rx="2" fill="var(--card)" stroke="var(--ink-2)" stroke-width="1.6"/>` + D.t(x + 20, y - 11, 'RL', 'bs');
    const st = (t, sub, c) => box(40, 256, 680, 50, c) + D.t(380, 276, t, 'lb') + D.t(380, 295, sub, 'bs');
    const s = D.hs('ic', `<rect class="blk" x="40" y="40" width="160" height="200" rx="9"/>`) + D.t(120, 132, 'Input card', 'bl') + D.t(120, 150, 'measures R', 'bs') +
      D.hs('rt', `<rect x="590" y="110" width="20" height="60" rx="3" fill="color-mix(in srgb,${RED} 14%,var(--card))" stroke="var(--ink-2)" stroke-width="2"/>`) + D.t(620, 144, 'Pt100', 'lb', 'start') + D.t(620, 160, 'at 80 °C = 130.90 Ω', 'bs', 'start') +
      `<polyline class="w" data-p="a" points="200,100 600,100 600,110"/>` + rl(380, 100) +
      `<polyline class="w" data-p="b" points="200,180 600,180 600,170"/>` + rl(380, 180) + D.dot(600, 100) + D.dot(600, 180) +
      `<g data-v="c">` + `<polyline class="w" data-p="c" points="200,226 660,226 660,180 600,180"/>` + rl(380, 226) + D.t(670, 214, 'sense', 'bs', 'start') + `</g>` +
      `<g data-v="d">` + `<polyline class="w" data-p="d" points="200,56 660,56 660,100 600,100"/>` + rl(380, 56) + D.t(670, 74, 'sense', 'bs', 'start') + `</g>` +
      `<g data-v="w2">` + st('2-wire: input sees 130.90 + 2 × 1.17 = 133.23 Ω → reads ≈ 86 °C', 'error ≈ +6 °C – the cable reads as temperature', RED) + `</g>` +
      `<g data-v="w3">` + st('3-wire: the leads sit in opposite arms of the input bridge and cancel', 'only the difference between the leads gives an error', GRN) + `</g>` +
      `<g data-v="w4">` + st('4-wire: current through two leads, voltage sensed by two others', 'sense leads carry practically no current → lead error ≈ 0', GRN) + `</g>` +
      D.t(380, 326, 'Example: 50 m of 0.75 mm² copper → RL ≈ 1.17 Ω per lead (0.0175 Ω·mm²/m)', 'bs');
    return ETO.fig({ id: 'mnp', title: 'Pt100 wiring – what the cable adds in 2-, 3- and 4-wire connections', w: 760, h: 338, minw: 600, svg: s,
      steps: [
        { t: '2-wire', d: 'The measuring current flows through both leads, so the input sees the Pt100 plus both lead resistances. A Pt100 changes about 0.385 Ω per °C, so every ohm of cable reads as about 2.6 °C. 2 × 1.17 Ω ≈ 2.3 Ω → about 6 °C too high (Callendar–Van Dusen, IEC 60751).', live: ['a', 'b'], show: ['w2'] },
        { t: '3-wire', d: 'A third lead lets the input bridge put one lead in each arm, so equal lead resistances cancel. Leads must be the same size and length – only their difference shows as error. The common choice on engines.', live: ['a', 'b'], show: ['c', 'w3'] },
        { t: '4-wire', d: 'Two leads carry the current, two separate leads measure the voltage right at the sensor. The sense leads carry practically no current, so the cable does not enter the reading. Used where best accuracy is needed.', live: ['a', 'b'], show: ['c', 'd', 'w4'] }],
      keys: {
        ic: ['Input card', 'Passes a small measuring current and converts the resistance to temperature.'],
        rt: ['Pt100', 'Platinum RTD: 100.00 Ω at 0 °C, 130.90 Ω at 80 °C, 138.51 Ω at 100 °C (IEC 60751 reference function).'] } }); };

  // ---------- Figure 3: thermocouple circuit (stepper) ----------
  const F3 = () => { const D = ETO.D;
    const pair = (x1, x2, ca, cb, cross) => cross ? `<polyline fill="none" stroke="${ca}" stroke-width="3" points="${x1},120 ${(x1 + x2) / 2 - 10},120 ${(x1 + x2) / 2 + 10},160 ${x2},160"/><polyline fill="none" stroke="${cb}" stroke-width="3" points="${x1},160 ${(x1 + x2) / 2 - 10},160 ${(x1 + x2) / 2 + 10},120 ${x2},120"/>` :
      `<line x1="${x1}" y1="120" x2="${x2}" y2="120" stroke="${ca}" stroke-width="3"/><line x1="${x1}" y1="160" x2="${x2}" y2="160" stroke="${cb}" stroke-width="3"/>`;
    const WH = 'color-mix(in srgb,var(--ink-2) 35%,#ffffff)';
    const st = (t, sub, c) => box(40, 220, 720, 50, c) + D.t(400, 240, t, 'lb') + D.t(400, 259, sub, 'bs');
    const s = D.hs('ic', `<rect class="blk" x="40" y="90" width="150" height="100" rx="9"/>`) + D.t(115, 126, 'Input card', 'bl') + D.t(115, 144, 'at 25 °C', 'bs') + D.t(115, 162, 'CJC adds E(25)', 'bs') +
      D.hs('hd', `<rect x="540" y="100" width="70" height="80" rx="6" fill="var(--card)" stroke="var(--ink-2)" stroke-width="2"/>`) + D.t(575, 92, 'head 60 °C', 'bs') +
      pair(610, 700, GRN, WH) + `<path d="M700 120L730 140L700 160" fill="none" stroke="var(--ink-2)" stroke-width="2.4"/>` + D.hs('hj', `<circle cx="730" cy="140" r="6" fill="${RED}"/>`) +
      `<rect x="660" y="96" width="110" height="88" rx="10" fill="none" stroke="#9a3412" stroke-width="2" stroke-dasharray="5 4"/>` + D.t(715, 204, 'exhaust 400 °C', 'bs') +
      D.t(365, 104, 'cable from head to card', 'bs') +
      `<g data-v="ok">` + pair(190, 540, GRN, WH) + D.t(365, 186, 'type K compensating cable (+ green, − white)', 'bs') + st('Correct: card measures 16.397 − 1.000 = 15.397 mV, adds 1.000 mV → 16.397 mV', 'reads 400 °C', GRN) + `</g>` +
      `<g data-v="cu">` + pair(190, 540, CU, CU) + D.t(365, 186, 'plain copper cable', 'bs') + st('Copper: new junction at the head (60 °C) → 16.397 − 2.436 = 13.961 mV; + 1.000 mV', 'reads ≈ 366 °C – about 34 °C too low', RED) + `</g>` +
      `<g data-v="rv">` + pair(190, 540, GRN, WH, true) + D.t(365, 186, 'compensating cable reversed', 'bs') + st('Reversed: the cable subtracts 1.436 mV instead of adding it → 12.524 + 1.000 mV', 'reads ≈ 332 °C – about 68 °C too low', RED) + `</g>` +
      D.t(400, 292, 'Type K values from the IEC 60584-1 reference function · head and card temperatures are an example', 'bs');
    return ETO.fig({ id: 'mnt', title: 'Exhaust thermocouple – junction, compensating cable and cold junction (type K example)', w: 800, h: 304, minw: 640, svg: s,
      steps: [
        { t: 'Correct', d: 'A thermocouple makes a voltage from the temperature difference between the hot junction and where the thermocouple wires end. Compensating cable of the same type carries that “cold end” to the card, which measures its own terminal temperature and adds it back (cold-junction compensation).', show: ['ok'] },
        { t: 'Copper cable', d: 'Ordinary copper from the head makes the head the cold junction. The card compensates for 25 °C, but the real cold end is at 60 °C – the reading is too low by the difference.', show: ['cu'] },
        { t: 'Reversed', d: 'With the compensating cable cores swapped, its part of the signal is subtracted instead of added – the error is about twice as large. Check polarity and colours (IEC 60584-3 for type K: + green, − white).', show: ['rv'] }],
      keys: {
        hj: ['Hot junction', 'Where the two thermocouple metals join – in the exhaust gas. Type K (NiCr-Ni) is used for exhaust gas, e.g. Danfoss MBT 5111 / 5113 sensors rated up to 800 °C.'],
        hd: ['Connection head', 'Where the sensor wires meet the cable. It is usually hot near the exhaust pipe.'],
        ic: ['Input card', 'Measures the mV and the temperature of its own terminals (cold junction) and converts with the type K table.'] } }); };

  // ---------- Figure 4: speed pickup & signal ----------
  const F4 = () => { const D = ETO.D;
    const teeth = Array.from({ length: 11 }, (_, i) => `<rect x="${60 + i * 40}" y="200" width="20" height="24" fill="color-mix(in srgb,var(--ink-2) 30%,var(--card))" stroke="var(--ink-2)"/>`).join('');
    const wave = Array.from({ length: 6 }, (_, i) => { const x = 520 + i * 36; return `${x},245 ${x + 9},215 ${x + 18},245 ${x + 27},275 ${x + 36},245`; }).join(' ');
    const s = D.hs('gw', `<rect x="50" y="224" width="450" height="30" fill="color-mix(in srgb,var(--ink-2) 14%,var(--card))" stroke="var(--ink-2)"/>` + teeth) + D.t(275, 272, 'flywheel / gear teeth (magnetic steel) – moving', 'bs') +
      `<path d="M420 284H480" stroke="var(--ink-2)" stroke-width="2" fill="none" marker-end="url(#ah)"/>` +
      D.hs('pu', `<rect x="250" y="100" width="40" height="90" rx="5" fill="color-mix(in srgb,var(--accent) 16%,var(--card))" stroke="var(--ink-2)" stroke-width="2"/>`) + D.t(240, 140, 'magnetic', 'bs', 'end') + D.t(240, 156, 'pickup', 'bs', 'end') +
      D.hs('gp', `<path d="M300 190H330M300 200H330M322 176V188M322 212V202" stroke="${RED}" stroke-width="1.6" fill="none"/>`) + D.t(344, 186, 'gap 0.25–1.02 mm (Woodward)', 'lb', 'start') +
      `<polyline class="w" points="270,100 270,70 560,70 560,100"/>` + D.box(500, 100, 200, 56, 'Governor / tacho input', 'counts the pulses', 'gv') +
      `<polyline fill="none" stroke="${GRN}" stroke-width="2.4" points="${wave}"/>` + D.t(628, 200, 'one pulse per tooth', 'bs') +
      D.t(400, 312, 'f = teeth × rpm ÷ 60   e.g. 150 teeth at 105 rpm → 262.5 Hz (example numbers)', 'lb');
    return ETO.fig({ id: 'mnk', title: 'Magnetic speed pickup – one pulse per tooth', w: 800, h: 326, minw: 620, svg: s,
      keys: {
        pu: ['Magnetic pickup (MPU)', 'A magnet and coil: each passing tooth changes the magnetic field and induces an AC pulse. Output voltage rises with speed and falls with a bigger gap; most Woodward controls need at least 1.5 V AC at the lowest speed.'],
        gp: ['Air gap', 'Woodward sets 0.25–1.02 mm (0.010–0.040 in) at the closest point; the pickup is damaged if it touches the gear. Woodward manual 82510 method: engine stopped, screw in until it touches a tooth, then back out. One full turn is already too much – it moves the pickup 1.41 mm on a 5/8-18 thread, about 1.27 mm on 3/4-20 and 1.5 mm on a metric thread, more than the 1.02 mm maximum. Back out only part of a turn so the gap is 0.25–1.02 mm (e.g. half a turn on 5/8-18 ≈ 0.71 mm – derived), turn the gear through a full revolution to check clearance, then lock the jam nut. Check for at least 1.5 V AC at the lowest speed.'],
        gw: ['Gear / flywheel teeth', 'Must be magnetic – aluminium, brass and some stainless steels will not excite a magnetic pickup (Woodward).'],
        gv: ['Governor / tacho input', 'Converts pulse frequency to rpm: rpm = f × 60 ÷ teeth. On electronically controlled engines a tacho / angle-encoder system also gives the crank position.'] } }); };

  const S = [
    ['temp', '🌡️', 'Temperature sensors', () =>
      `<p>An engine has many sensors – mostly temperature, pressure, level and speed – feeding the alarm system, the safety system and the engine control. They are a large part of the ETO’s engine work. Part of the <b>Diesel Engines</b> group – see ${A('mesafety.html', 'Engine Safety & Alarm System')} for what the signals do.</p>` +
      F1() +
      TB(['No.', 'Sensor (typical)', 'IACS UR M35 safeguard (cross-head)'], MAP.map(([n, , , t, ty, sg]) => [String(n), t + ' – ' + ty, sg])) +
      '<p class="muted">Safeguards from IACS UR M35 Table 1 (Rev.8, 2019) for a cross-head (low-speed) engine; sensor types are typical – your engine’s instrument list governs. Oil mist slowdown vs shutdown: see ' + A('mesafety.html', 'Engine Safety &amp; Alarm System') + '.</p>' +
      TB(['Sensor', 'How it works', 'Typical engine use'], [
        ['Pt100 (RTD)', 'Platinum resistance: 100.00 Ω at 0 °C, 138.51 Ω at 100 °C (≈ 0.385 Ω/°C, IEC 60751)', 'Cooling water, lube oil, bearings, scavenge air'],
        ['Thermocouple type K', 'Two metals make a small voltage: 16.397 mV at 400 °C with the cold end at 0 °C (IEC 60584-1)', 'Exhaust gas after each cylinder and at the turbocharger'],
        ['Temperature transmitter', 'Converts RTD / TC to 4–20 mA near the sensor', 'Long cable runs, noisy areas']]) +
      F2() + F3() +
      L(['Calculators: ' + A('tempsensors.html', 'Temperature Sensors') + ' converts Pt100 Ω and thermocouple mV to °C and works out lead-wire errors.']) + NOTE
    ],
    ['pressure', '🧭', 'Pressure & level', () =>
      TB(['Device', 'Output', 'Notes'], [
        ['Pressure transmitter', '4–20 mA (often 2-wire)', 'Scaled to its range, e.g. 4 mA = 0 bar, 20 mA = 10 bar; used for indication, alarm and slowdown'],
        ['Pressure switch', 'Contact (NO / NC)', 'Trips at a set point – often the separate shutdown sensor; wired fail-safe'],
        ['Differential pressure', '4–20 mA or contact', 'Filter clogging (lube oil, fuel)'],
        ['Level switch / transmitter', 'Contact or 4–20 mA', 'Expansion tanks, sump, fuel service tank']]) + `<p>🧊 See one in 3D, cut open, from the diaphragm to the 4–20 mA loop: ${A('transmitter3d.html', 'Pressure Transmitter 3D Model')}.</p>` +
      L([
        'NAMUR NE 43: a 4–20 mA signal below 3.6 mA or above 21 mA is a failure (wire break, short or transmitter fault), not a value – see ' + A('iasplc.html', 'IAS, PLC &amp; Alarms') + '.',
        'Check the range on the transmitter label against the alarm system scaling – a 0–10 bar transmitter scaled as 0–16 bar gives wrong values and wrong alarms.',
        'Pressure sensors on engines sit on vibrating pipework: use the snubbers / damping and flexible hoses fitted by the maker, and support the cable.',
        'Use test valves / test cocks to raise or lower the pressure at the sensor during tests.']) + GP +
      L(['Calculators: ' + A('signals.html', 'Signals & Loops') + ' scales 4–20 mA and checks loop voltage budgets. Level and flow methods in detail: ' + A('levelflow.html', 'Level & Flow Measurement') + '.']) + NOTE
    ],
    ['speed', '⚙️', 'Speed & position', () =>
      F4() +
      L([
        'Pulse frequency f = number of teeth × rpm ÷ 60, so rpm = f × 60 ÷ teeth (derived).',
        'Woodward: gap 0.25–1.02 mm at the closest point; output falls as the gap grows; most Woodward controls need at least 1.5 V AC at the lowest speed; the gear must be magnetic.',
        'Engines normally have more than one pickup – the governor, the safety system (overspeed) and the tachometer may each use their own.',
        'Electronically controlled engines need the crank position, not only the speed, to time injection and exhaust valves. MAN ME engines use a tacho system with two redundant sets of angle encoders / sensors (A and B) – MAN training material.',
        'Direction of rotation comes from two pickups whose pulses are shifted (which one comes first) – used for the wrong-way alarm.',
        'Turbocharger speed is measured with its own sensor on the turbocharger.',
        'Torque and power at the shaft, and the fuel flow: ' + A('shaftpower.html', 'Shaft Power, Torque &amp; Fuel Flow Meters') + '.']) + GP.replace('this list', 'points 3 to 6 of this list') + NOTE
    ],
    ['checks', '🔧', 'Checks & calibration', () =>
      TB(['Sensor', 'Check in place', 'Typical faults'], [
        ['Pt100', 'Disconnect and measure resistance; compare with the table at the actual temperature (≈ 0.385 Ω/°C)', 'Open circuit (reads max), short (reads min), wet head (low insulation, drifting), lead imbalance'],
        ['Thermocouple', 'Measure mV at the head and at the card; add cold-junction mV and convert', 'Wrong cable type, reversed polarity, open junction, earthed junction picking up noise'],
        ['Pressure transmitter', 'Loop current vs. gauge reading; apply test pressure with a calibrator', 'Zero / span drift, blocked impulse line, wrong range, below 3.6 mA = wire break'],
        ['Pressure switch', 'Raise / lower the pressure with the test valve and note the trip value', 'Set point drift, stuck contact, wrong NC / NO wiring'],
        ['Magnetic pickup', 'Coil resistance, AC voltage while turning, gap', 'Gap too big (low voltage), metal debris on the tip, broken cable / screen']]) +
      L([
        'Simulate signals at the card (decade box for Pt100, mV source for thermocouples, loop calibrator for 4–20 mA) to prove the channel, alarm and slowdown – then check the sensor itself separately.',
        'Calibrate against a reference that is more accurate than the sensor and has a valid certificate; record as-found and as-left values.',
        'Agree with the engineer on watch before work – a sensor out can trigger a slowdown or shutdown, or blind one.',
        'After replacing a sensor, check type, range, wiring (2/3/4-wire, polarity) and the alarm-system scaling.']) + GP +
      H('Related guides') + L([
        A('testsens.html', 'Testing Sensors &amp; Field Devices') + ' – where the test leads go, good and bad readings',
        '🧊 ' + A('mainengine3d.html', 'Two-Stroke Main Engine 3D Model') + ' – where the sensors sit.',
        A('enginelaptop.html', 'Connecting a Laptop to an Engine Controller') + ' – see the live values in the controller.',
        A('instruments.html', 'Test Instruments &amp; How to Use Them') + ' – meters, calibrators and measurement basics.',
        A('mesafety.html', 'Engine Safety & Alarm System') + ' – what the sensors trigger.',
        A('dieselgen.html', 'Diesel Generators') + ' – governor and pickups on generator engines.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () => '<p>Public sources used to check the facts in this guide. Links open the publisher’s own page in a new tab; pages can move or change. The engine maker’s instrument lists and class rules always come first.</p><ol class="srcs">' +
      [['https://www.turkloydu.org/pdf-files/iacs-karar-ve-csr-degisimleri/iacs-es-gereklilikleri/UR_M35_Rev8_TR_EN.pdf', 'IACS UR M35 (Rev.8, 2019) – monitored parameters and safeguards for main engines (copy published by Türk Loydu)'],
        ['https://www.woodward.com/products/publication-asset/02010', 'Woodward – Magnetic pickups product information (gap, output, gear material); see also manual 82510'],
        ['https://www.danfoss.com/en-in/products/sen/sensors-and-transmitters/industrial-temperature-sensors/high-temperature-sensors-for-exhaust-gas-measuring-mbt-5111-mbt-5114-mbt-5113-and-mbt-5116', 'Danfoss – Exhaust gas temperature sensors for 2- and 4-stroke engines (type K, MBT 5111 / 5113)'],
        ['https://infosys.beckhoff.com/content/1033/el31xx/4009211275.html', 'Beckhoff – NAMUR NE 43 basic information'],
        ['https://maredu.hcg.gr/modules/document/file.php/MAK330/TACHO/Tacho%20alarms%20and%20settings.pdf', 'MAN training material – ME tacho system alarms and settings (Hellenic Coast Guard maritime education copy)']]
        .map(([u, t]) => `<li><a href="${u}" target="_blank" rel="noopener">${esc(t)} ↗</a></li>`).join('') +
      '</ol><p class="muted">Pt100 and thermocouple values are calculated with the IEC 60751 and IEC 60584-1 reference functions used in the handbook’s Temperature Sensors calculator.</p>'
    ]
  ];
  ETO.page({
    title: 'Engine Sensors & Instrumentation (Guide)', icon: '🌡️', accent: '#92400e',
    subtitle: 'Where the engine sensors are, Pt100s and thermocouples (with wiring errors worked out), pressure and level transmitters, speed pickups and crank position, checks and calibration.',
    refs: ['IEC 60751 · IEC 60584-1', 'IACS UR M35', 'NAMUR NE 43', 'Sensor makers’ data (Woodward, Danfoss)'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
