(function () {
  const { heading: H, stepList: L, table: TB, pageLink: A } = ETO.ui;
  const NOTE = '<p>Values are typical. Always use the equipment maker’s data and procedures, and work only on isolated and proven-dead equipment unless live testing is authorised.</p>';

  const NF1 = () => { const D = ETO.D; const cap = x => D.dot(x, 80) + D.w(`${x},80 ${x},108`) + `<path class="w" d="M${x - 11} 108h22M${x - 11} 117h22"/>` + D.w(`${x},117 ${x},150`) + D.dot(x, 150);
return ETO.fig({ id: 'mgh', title: 'Ghost voltage – high-impedance meter vs LoZ (typical)', w: 860, h: 330, minw: 680,
  svg: `<line class="bus" x1="40" y1="50" x2="40" y2="190"/>` + D.t(30, 36, 'Switchboard', 'lb', 'start') +
    D.dot(40, 80) + D.hbrk(40, 130, 80, 'cb1', '', 'lv') + D.w('130,80 760,80', 'lv') + D.box(760, 60, 80, 40, 'Load', '', 'ld', 'lv') + D.t(220, 72, 'live cable', 'lb') +
    D.dot(40, 150) + D.hbrk(40, 130, 150, 'cb2', 'C2', 'dc') + D.w('130,150 700,150', 'dc') + D.t(220, 172, 'switched-off cable – same tray', 'bs') +
    D.hs('cc', cap(280) + cap(430) + cap(580)) + D.t(596, 120, 'coupling capacitance', 'bs', 'start') +
    D.dot(700, 150) + D.w('700,150 700,210', 'dc') + D.box(640, 210, 120, 50, 'Meter', 'V to earth', 'mm') + D.w('700,260 700,280') + D.earth(700, 280) +
    `<g data-v="s1">` + D.t(620, 230, 'V range (≈ 10 MΩ): ≈ 20–200 V', 'lb', 'end') + D.t(620, 248, 'ghost – no real current behind it', 'bs', 'end') + `</g>` +
    `<g data-v="s2">` + D.t(620, 230, 'LoZ (≈ 3 kΩ): collapses to ≈ 0 V', 'lb', 'end') + D.t(620, 248, 'ghost confirmed', 'bs', 'end') + `</g>` +
    `<g data-v="s3">` + D.t(620, 230, 'LoZ: the voltage stays', 'warn', 'end') + D.t(620, 248, 'real voltage – the circuit is live', 'bs', 'end') + `</g>`,
  steps: [
    { t: 'High-impedance meter shows a “ghost”', d: 'The cable is switched off but runs beside a live cable. Capacitive coupling lets a ≈ 10 MΩ meter read a voltage – often 20–200 V – although the conductor cannot supply any real current.', live: ['lv'], open: ['C2'], show: ['s1'] },
    { t: 'LoZ – the ghost collapses', d: 'Switch to LoZ (≈ 3 kΩ): the meter loads the conductor and the coupled voltage collapses to near zero. Do not use LoZ on sensitive electronic, control or 4–20 mA circuits.', live: ['lv'], open: ['C2'], show: ['s2'] },
    { t: 'A real voltage stays', d: 'If the circuit is really live, the reading stays on LoZ. To prove dead, use a two-pole voltage tester: prove – test – prove.', live: ['lv', 'dc'], show: ['s3'] }],
  keys: {
    cb1: ['Live circuit', 'A neighbouring cable in the same tray – e.g. a lighting circuit or a VFD output cable.'],
    ld: ['Load', 'The live circuit’s consumer.'],
    cb2: ['Switched-off circuit', 'Breaker open – but the cable still runs next to live cables.'],
    cc: ['Coupling capacitance', 'Between cables running side by side. It can drive a high-impedance meter but cannot supply real current.'],
    mm: ['Multimeter', 'Normal V range ≈ 10 MΩ input impedance; LoZ ≈ 3 kΩ loads the conductor. LoZ is for presence / absence of mains voltage, not for precise measurements.'] } }); };
  const NF2 = () => { const D = ETO.D; const sp = [], pp = [];
for (let i = 0; i <= 320; i += 2) {
  const s = Math.sin(i / 160 * 2 * Math.PI);
  sp.push(`${60 + i},${(150 - 70 * s).toFixed(1)}`);
  const g = Math.max(0, (Math.abs(s) - 0.82) / 0.18);
  pp.push(`${480 + i},${(150 - Math.sign(s) * 105 * Math.pow(g, 1.4)).toFixed(1)}`);
}
const ref = (x1, x2, y, lab) => `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="var(--mut)" stroke-width="1.2" stroke-dasharray="3 4"/>` + D.t(x2 + 6, y + 4, lab, 'bs', 'start');
return ETO.fig({ id: 'mtr', title: 'Sine vs rectifier current – why average-reading meters read low (illustrative)', w: 860, h: 300, minw: 680,
  svg: `<path class="ax" d="M60 40V260M60 150H390M480 40V260M480 150H810"/>` +
    D.hs('sn', `<polyline class="crv" points="${sp.join(' ')}" stroke="#2563eb"/>`) + ref(60, 390, 80, 'peak') + ref(60, 390, 100.5, 'RMS') +
    D.hs('pl', `<polyline class="crv" points="${pp.join(' ')}" stroke="#d97706"/>`) + ref(480, 810, 45, 'peak') + ref(480, 810, 108, 'RMS') +
    D.t(225, 30, 'Pure sine – crest factor 1.41', 'lb') + D.t(645, 30, 'Rectifier / SMPS current – crest factor 2–3', 'lb') +
    D.hs('av', D.t(225, 282, 'average-reading and true-RMS both correct', 'bs') + D.t(645, 276, 'average-reading meter: up to ≈ 30–50 % LOW', 'warn') + D.t(645, 294, 'true-RMS meter: correct', 'bs')),
  keys: {
    sn: ['Pure sine', 'Resistive load or a DOL motor. Average-responding meters measure the average and multiply by 1.11 – correct only for a pure sine.'],
    pl: ['Rectifier / SMPS current', 'Computers, LED drivers, UPS input, VFD input (6-pulse): narrow, peaky current. A true-RMS meter calculates the real heating value; the meter’s crest-factor rating must be high enough or it clips and reads low.'],
    av: ['Which meter is right?', 'If two meters disagree on the same current, the true-RMS one is right – and the waveform is distorted (check harmonics).'] } }); };
  const NF3 = () => { const D = ETO.D; const DI = (x, m, p, k) => D.hs(k, `<polygon class="sym" data-p="${p}" points="${x - 11},${m + 9} ${x + 11},${m + 9} ${x},${m - 9}"/><line class="w" data-p="${p}" x1="${x - 11}" y1="${m - 9}" x2="${x + 11}" y2="${m - 9}"/>`);
const leg = (x, n, u, l) => D.dot(x, 60) + D.w(`${x},60 ${x},111`, u) + DI(x, 120, u, 'd') + D.w(`${x},129 ${x},180`, u) +
  D.dot(x, 180) + D.w(`${x},180 ${x},231`, l) + DI(x, 240, l, 'd') + D.w(`${x},249 ${x},300`, l) + D.dot(x, 300) +
  D.w(`${x},180 ${x + 40},180`, `${u} ${l}`) + D.hs('ac', `<circle cx="${x + 45}" cy="180" r="5" fill="var(--card)" stroke="var(--ink-2)" stroke-width="2"/>`) + D.t(x + 45, 166, n, 'lb');
const RD = '#dc2626', BK = 'var(--ink)';
const ld = (pts, c) => `<polyline points="${pts}" fill="none" stroke="${c}" stroke-width="2.6" stroke-linejoin="round"/>`;
const PL = '700,180 570,180', PT = '770,140 770,60 649,60', PB = '770,220 770,300 649,300';
const grp = (v, r, b, rd) => `<g data-v="${v}">` + D.hs('tl', ld(r, RD) + ld(b, BK)) + D.t(770, 206, rd, 'lb') + `</g>`;
return ETO.fig({ id: 'mdb', title: 'Testing a 3-phase rectifier bridge with the diode test (typical)', w: 860, h: 350, minw: 680,
  svg: D.w('180,60 639,60') + D.w('180,300 639,300') +
    D.hs('dcp', `<circle cx="644" cy="60" r="5" fill="var(--card)" stroke="var(--ink-2)" stroke-width="2"/><circle cx="644" cy="300" r="5" fill="var(--card)" stroke="var(--ink-2)" stroke-width="2"/>`) + D.t(644, 46, 'DC +', 'lb') + D.t(644, 324, 'DC −', 'lb') +
    D.hs('cap', D.dot(180, 60) + D.w('180,60 180,171') + `<path class="w" d="M168 171h24M168 181h24"/>` + D.w('180,181 180,300') + D.dot(180, 300)) + D.t(158, 172, 'DC bus', 'bs', 'end') + D.t(158, 188, 'capacitor', 'bs', 'end') +
    leg(280, 'L1', 'u1', 'l1') + leg(400, 'L2', 'u2', 'l2') + leg(520, 'L3', 'u3', 'l3') +
    D.hs('mtr', `<rect class="blk" x="700" y="140" width="140" height="80" rx="9"/>` + D.t(770, 162, 'Meter', 'bl') + D.t(770, 178, 'diode test', 'bs')) +
    grp('a', PL, PT, '≈ 0.3–0.5 V') + grp('b', PT, PL, 'OL') + grp('c', PB, PL, '≈ 0.3–0.5 V') + grp('e', PL, PB, 'OL') +
    `<line x1="40" y1="334" x2="62" y2="334" stroke="${RD}" stroke-width="2.6"/>` + D.t(68, 338, 'red lead (+)', 'bs', 'start') + `<line x1="170" y1="334" x2="192" y2="334" stroke="${BK}" stroke-width="2.6"/>` + D.t(198, 338, 'black lead (COM)', 'bs', 'start'),
  steps: [
    { t: 'Red on L3, black on DC +', d: 'Isolate, discharge and disconnect first; diode test mode. Forward through the upper diode: ≈ 0.3–0.5 V (power diode). Repeat for L1 and L2.', live: ['u3'], show: ['a'] },
    { t: 'Swap: red on DC +, black on L3', d: 'Reverse direction: OL (open).', show: ['b'] },
    { t: 'Red on DC −, black on L3', d: 'Forward through the lower diode: ≈ 0.3–0.5 V.', live: ['l3'], show: ['c'] },
    { t: 'Red on L3, black on DC −', d: 'Reverse: OL. All six forward readings should be nearly equal. ≈ 0 V both ways = shorted; OL both ways = open. A large DC bus capacitor may give a rising reading at first – wait for it to settle.', show: ['e'] }],
  keys: {
    d: ['Rectifier diode', 'Anode at the bottom, cathode (bar) at the top: it conducts towards DC +. Forward ≈ 0.3–0.5 V for power diodes, reverse OL.'],
    ac: ['AC input terminals L1 / L2 / L3', 'Disconnect the input cables before testing.'],
    dcp: ['DC terminals', 'DC + and DC − of the bridge (the drive’s DC bus).'],
    cap: ['DC bus capacitor', 'Holds charge after isolation – discharge and measure 0 V first. It can make the reading rise at first while it charges.'],
    mtr: ['Multimeter – diode test', 'Shows the forward voltage drop; OL when the diode blocks.'],
    tl: ['Test leads', 'Red = + (V/Ω socket), black = COM.'] } }); };
  const NF4 = () => { const D = ETO.D; const DI = (x, m, k) => D.hs(k, `<polygon class="sym" points="${x - 11},${m + 9} ${x + 11},${m + 9} ${x},${m - 9}"/><line class="w" x1="${x - 11}" y1="${m - 9}" x2="${x + 11}" y2="${m - 9}"/>`);
const tm = (x, y) => `<circle cx="${x}" cy="${y}" r="5" fill="var(--card)" stroke="var(--ink-2)" stroke-width="2"/>`;
const rows = [['red U → black DC +', '≈ 0.3–0.5 V'], ['red DC + → black U', 'OL'], ['red DC − → black U', '≈ 0.3–0.5 V'], ['red U → black DC −', 'OL']];
return ETO.fig({ id: 'mig', title: 'One output phase of a drive – what the diode test sees (typical)', w: 860, h: 330, minw: 680,
  svg: D.w('300,50 555,50') + D.w('300,290 555,290') + D.hs('dc', tm(560, 50) + tm(560, 290)) + D.t(560, 36, 'DC +', 'lb') + D.t(560, 314, 'DC −', 'lb') +
    D.dot(300, 50) + D.w('300,50 300,78') + D.box(250, 78, 100, 56, 'IGBT', 'upper', 'ig') + D.w('300,134 300,206') + D.dot(300, 170) + D.box(250, 206, 100, 56, 'IGBT', 'lower', 'ig') + D.w('300,262 300,290') + D.dot(300, 290) +
    D.dot(400, 50) + D.w('400,50 400,101') + DI(400, 110, 'fw') + D.w('400,119 400,221') + DI(400, 230, 'fw') + D.w('400,239 400,290') + D.dot(400, 290) +
    D.w('300,170 555,170') + D.dot(400, 170) + D.hs('u', tm(560, 170)) + D.t(560, 156, 'U', 'lb') + D.t(560, 194, 'motor cable off', 'bs') +
    D.hs('g', D.w('250,106 219,106') + D.w('250,234 219,234') + tm(214, 106) + tm(214, 234) + D.t(202, 110, 'G', 'lb', 'end') + D.t(202, 238, 'G', 'lb', 'end')) +
    D.t(630, 70, 'Diode test – isolated, DC bus < 50 V', 'lb', 'start') +
    rows.map((r, i) => D.t(630, 100 + i * 24, r[0], 'bs', 'start') + D.t(840, 100 + i * 24, r[1], 'lb', 'end')).join('') +
    D.t(630, 214, '≈ 0 V both ways = shorted IGBT /', 'warn', 'start') + D.t(630, 232, 'module – do not power up', 'warn', 'start') +
    D.t(630, 266, 'repeat for V and W – all equal', 'bs', 'start'),
  keys: {
    ig: ['IGBT', 'Shorted IGBT / module: ≈ 0 V in both directions. A meter test finds shorts and opens – it cannot prove the IGBT switches under load.'],
    fw: ['Freewheeling diode', 'Across each IGBT, pointing to DC +. This is what the diode test reads: ≈ 0.3–0.5 V forward, OL reverse.'],
    g: ['Gate (G)', 'Gate–emitter on a removed module: very high resistance / OL. A low resistance means a damaged gate.'],
    u: ['Output terminal U', 'Motor cables (U, V, W) and input cables disconnected before the test.'],
    dc: ['DC bus terminals', 'Wait the discharge time and measure below 50 V first. The brake chopper IGBT is checked the same way.'] } }); };
  const NF5 = () => { const D = ETO.D; const body = `<rect class="blk" x="306" y="40" width="48" height="44" rx="6"/>` + D.t(330, 67, 'A', 'bl');
const cy = []; for (let t = 0; t <= 6 * Math.PI + 0.01; t += 0.15) cy.push(`${(270 + 6.9 * t - 17 * Math.sin(t)).toFixed(1)},${(120 - 17 * (1 - Math.cos(t))).toFixed(1)}`);
return ETO.fig({ id: 'mcl', title: 'Clamp meter – one conductor, both conductors, N turns (typical)', w: 860, h: 330, minw: 680,
  svg: D.box(20, 90, 110, 120, 'Supply', 'single-phase', 'src', 'lv') + D.w('130,120 270,120', 'lv') + D.w('400,120 700,120', 'lv') + `<g data-v="st">` + D.w('270,120 400,120', 'lv') + `</g>` + D.w('700,180 130,180', 'lv') + D.box(700, 90, 140, 120, 'Load', '', 'ld', 'lv') +
    D.t(150, 112, 'L', 'lb', 'start') + D.t(150, 172, 'N', 'lb', 'start') + D.pa('520,108 590,108', 'c1') + D.pa('590,194 520,194', 'c1') +
    `<g data-v="a">` + D.hs('cl', body + D.w('330,84 330,104') + `<ellipse cx="330" cy="120" rx="22" ry="16" fill="none" stroke="var(--ink)" stroke-width="3"/>`) + D.t(366, 60, 'reads the load current', 'lb', 'start') + `</g>` +
    `<g data-v="b">` + D.hs('cl', body + D.w('330,84 330,102') + `<ellipse cx="330" cy="150" rx="26" ry="48" fill="none" stroke="var(--ink)" stroke-width="3"/>`) + D.t(366, 60, '≈ 0 – the two currents cancel', 'lb', 'start') + D.t(366, 78, 'what remains = leakage / residual', 'bs', 'start') + `</g>` +
    `<g data-v="c">` + D.w(cy.join(' '), 'lv') + D.hs('nt', `<ellipse cx="335" cy="70" rx="74" ry="33" fill="none" stroke="var(--ink)" stroke-width="3"/>`) + D.t(420, 52, 'clamp jaw – conductor wound 3 turns through it', 'lb', 'start') + D.t(420, 70, 'reading ÷ 3', 'lb', 'start') + `</g>`,
  steps: [
    { t: 'One conductor – load current', d: 'Clamp only ONE conductor (L or N) to read the load current. Keep the conductor in the centre of the jaw, with the jaw faces clean and fully closed.', live: ['lv'], show: ['a', 'st'] },
    { t: 'L and N together – leakage / residual', d: 'Outgoing and return currents cancel, so the reading is almost zero. What remains is leakage / residual current – use a leakage clamp for mA. On 3-phase: L1 + L2 + L3 (+ N) together.', live: ['lv'], show: ['b', 'st'] },
    { t: 'Small current – wind N turns', d: 'Wind the conductor N turns through the jaw and divide the reading by N – here 3 turns, so reading ÷ 3.', live: ['lv'], show: ['c'] }],
  keys: {
    src: ['Supply', 'Single-phase example: L out, N back.'],
    ld: ['Load', 'The current flows out on L and back on N.'],
    cl: ['Clamp meter', 'Measures the net current through the jaw. True-RMS for distorted currents; DC (Hall-effect) clamps: zero first with the jaw closed.'],
    nt: ['N turns through the jaw', 'Each turn adds the same current again – divide the reading by the number of turns.'] } }); };
  const S = [
    ['ghost', '👻', 'Ghost voltages & LoZ', () =>
      `<p>A digital multimeter has a very high input impedance (≈ 10 MΩ). On a cable that is <b>disconnected or switched off</b> but runs next to live cables, capacitive coupling can show a “ghost” voltage – often 20–200 V – even though the conductor cannot supply any real current.</p>` +
      H('How to tell a ghost from a real voltage') + L([
        'Switch the meter to <b>LoZ</b> (low impedance, ≈ 3 kΩ): the meter loads the conductor – a ghost voltage collapses to near zero, a real voltage stays.',
        'Without LoZ: measure again with a small load (e.g. a two-pole voltage tester with load, or a test lamp) – the ghost disappears.',
        'Typical places: long control cables in trays, unused cores, switched-off lighting circuits, cables next to VFD output cables.']) +
      H('When NOT to use LoZ') + L([
        'On sensitive electronic or control circuits – the low impedance draws current and can operate relays, PLC inputs or trip an RCD (between L and PE).',
        'On 4–20 mA, RS-485 or sensor signals – use the normal high-impedance V range.',
        'LoZ ranges are for verifying presence / absence of mains voltage, not for precise measurements.']) +
      H('Proving dead correctly') + L(['Use a two-pole voltage tester (GS38 probes) – prove it on a known live source, test the circuit (all phases to each other and to earth), prove the tester again.', 'A multimeter on a high-impedance range alone is not a reliable “dead” test because of ghost voltages – and a faulty setting may show nothing on a live circuit.']) + NF1() + NOTE
    ],
    ['trms', '📐', 'True-RMS vs average-reading', () =>
      `<p>Average-responding meters measure the average value and multiply by 1.11 – correct <b>only for a pure sine wave</b>. True-RMS meters calculate the real heating value of any waveform.</p>` +
      TB(['Waveform', 'Average-reading meter', 'True-RMS meter'], [
        ['Pure sine (resistive load, motor DOL)', 'Correct', 'Correct'],
        ['Rectifier / SMPS current (computers, LED drivers, UPS input)', 'Reads up to ≈ 30–50 % LOW', 'Correct'],
        ['VFD input current (6-pulse)', 'Reads low', 'Correct'],
        ['VFD output voltage (PWM)', 'Wrong / unstable', 'Often wrong too – use VFD / low-pass mode'],
        ['Square wave', '≈ 10 % high', 'Correct'],
        ['DC + AC ripple', 'AC part only', 'Use AC+DC mode for total']]) +
      H('Tips') + L([
        'Crest factor (peak / RMS): sine = 1.41; rectifier current can be 2–3. The meter’s crest-factor rating must be high enough or it will clip and read low.',
        'Neutral currents in 3-phase 4-wire systems with many single-phase electronic loads can exceed the phase current (triplen harmonics) – only a true-RMS clamp shows this.',
        'If two meters disagree on the same current, the true-RMS one is right – and the waveform is distorted (check harmonics).']) + NF2() + NOTE
    ],
    ['vfd', '⚙️', 'Measuring VFDs correctly', () =>
      H('Input side') + L(['Measure all three line voltages; unbalance more than ≈ 2 % causes extra ripple and diode stress.', 'Input current is distorted – use a true-RMS clamp.']) +
      H('DC bus') + L(['DC bus voltage ≈ <b>1.35 × V(line)</b> under load (≈ 1.41 × V at no load): 400 V → ≈ 540–565 V DC; 690 V → ≈ 930–975 V DC.', 'Measure at the DC bus terminals (+ / −) with a CAT III 1000 V meter.', 'Ripple: AC voltage on the DC bus – high ripple indicates a lost input phase or weak capacitors.']) +
      H('Output side') + L([
        'The output is PWM pulses at a high carrier frequency (2–16 kHz). Normal meters read high or jump.',
        'Use the meter’s <b>VFD / low-pass-filter mode</b> – it shows the fundamental voltage and frequency, matching the drive display.',
        'Compare U-V, V-W, W-U: they should be equal (± 1–2 %). A difference indicates an output module problem.',
        'Output current is close to a sine – a true-RMS clamp reads well. Compare the three phases.',
        'Measuring the output frequency without the low-pass filter can show the carrier frequency instead.']) +
      H('Safety') + L(['After switching off, wait the time shown on the drive label (typically 5–15 minutes) and <b>measure the DC bus below 50 V</b> before touching anything.', 'A motor turning (e.g. a wind-milling fan or a thruster) can feed voltage back into the drive – stop and secure it.', 'Use arc-flash PPE on large drives.']) + NOTE
    ],
    ['diode', '➡️', 'Testing diodes & rectifier bridges', () =>
      L(['Isolate, discharge and disconnect the component (or at least the circuit) before testing.',
        'Select <b>diode test</b> mode: the meter shows the forward voltage drop.',
        '<b>Forward</b> (red on anode, black on cathode): silicon ≈ 0.4–0.7 V; power diodes ≈ 0.3–0.5 V; Schottky ≈ 0.15–0.45 V.',
        '<b>Reverse</b> (swap leads): OL (open).',
        'Both directions ≈ 0 V = shorted. Both directions OL = open.']) +
      H('Three-phase rectifier bridge (6 diodes)') + TB(['Red lead', 'Black lead', 'Expected'], [
        ['L1 / L2 / L3 (each)', 'DC +', '≈ 0.3–0.5 V'],
        ['DC +', 'L1 / L2 / L3 (each)', 'OL'],
        ['DC −', 'L1 / L2 / L3 (each)', '≈ 0.3–0.5 V'],
        ['L1 / L2 / L3 (each)', 'DC −', 'OL']]) +
      L(['All six “forward” readings should be nearly equal – one different reading points to a damaged diode.', 'Large DC bus capacitors may give a rising reading at first (charging) – wait for it to settle.']) + NF3() + NOTE
    ],
    ['igbt', '🔲', 'Testing IGBTs / drive power modules', () =>
      `<p>A meter test finds <b>shorted or open</b> IGBTs and freewheeling diodes – the most common failures. It cannot prove the IGBT switches correctly under load.</p>` +
      H('Preparation') + L(['Isolate the drive, wait the discharge time and measure DC bus < 50 V.', 'Disconnect the motor cables (U, V, W) and the input cables.', 'Diode test mode.']) +
      H('Output stage test (each phase U, V, W)') + TB(['Red lead', 'Black lead', 'Expected (diode of the IGBT)'], [
        ['U / V / W', 'DC +', '≈ 0.3–0.5 V (upper freewheeling diode)'],
        ['DC +', 'U / V / W', 'OL'],
        ['DC −', 'U / V / W', '≈ 0.3–0.5 V (lower freewheeling diode)'],
        ['U / V / W', 'DC −', 'OL']]) +
      L(['≈ 0 V in both directions = shorted IGBT / module – do not power up.', 'All phases should read nearly equal.', '<b>Gate–emitter</b> (on a removed module): should be very high resistance / OL. A low resistance means a damaged gate.', 'Check the <b>brake chopper</b> IGBT and brake resistor the same way (resistor value against the drive nameplate).', 'After replacing a module: check gate drivers and the cause (motor cable insulation, overload, cooling) before starting.']) + `<p>Drives, soft starters, thyristors, solid-state relays and UPS with the test leads drawn: ${A('testpow.html', 'Testing Power Electronics')}.</p>` + NF4() + NOTE
    ],
    ['coil', '🧲', 'Testing contactor & relay coils', () =>
      L(['Isolate and disconnect at least one coil wire (to avoid parallel paths).',
        'Measure coil resistance and compare with the data sheet or an identical coil.',
        '<b>OL</b> = open coil (burnt). <b>Much lower than normal</b> = shorted turns (often burnt smell or discoloured).',
        'AC coils have a low DC resistance (tens to hundreds of Ω) because their current is limited by inductance – do not reject them for a “low” reading; compare with a good coil.',
        'DC coils with an electronic economiser module cannot be measured simply – check per maker.',
        'Insulation test coil to frame (500 V DC) on large contactors.']) +
      H('If the coil is good but the contactor does not pull in') + L(['Measure the voltage <b>at the coil terminals</b> while the command is ON: should be within ≈ 85–110 % of rated.', 'Low voltage at pull-in: weak control transformer, long cable, loose terminal, failed contact in the control circuit.', 'Check AC / DC and voltage rating of the coil against the circuit – a 110 V coil on 230 V burns quickly; a 230 V coil on 110 V chatters.', 'Humming / chatter on AC contactors: dirty pole faces or a broken shading ring.']) + NOTE
    ],
    ['cap', '🔋', 'Testing capacitors', () =>
      H('Safety first') + L(['Capacitors keep charge after isolation. <b>Discharge through a suitable resistor</b> (never a screwdriver short) and measure 0 V before handling.', 'DC bus capacitors in drives can hold lethal voltage for minutes.']) +
      H('Measurement') + L([
        'Use the meter’s <b>capacitance</b> mode with the capacitor disconnected from the circuit.',
        'Compare with the nameplate: motor-run capacitors typically ± 5 %; electrolytic capacitors -10 / +20 % or more.',
        'A reading clearly below nameplate (e.g. > 10–20 % low) means the capacitor is ageing – replace.',
        'Electrolytic capacitors: also look for bulging, leaking electrolyte, venting; an <b>ESR meter</b> shows internal resistance increasing with age.',
        'Motor-start / run capacitors: a shorted capacitor reads ≈ 0 Ω on resistance range; open = no capacitance. What each capacitor does in the motor: ' + A('singlephase.html', 'Single-Phase Motors') + '.']) +
      H('Power-factor correction capacitors') + L(['Measure capacitance per phase and compare between phases.', 'With the bank in service, clamp the current of each step and compare with rated current.', 'Check the discharge resistors / reactors and the contactor (special capacitor-duty contactors).', 'Detuned reactors overheating = harmonic problem; consult the PQ analyser data.']) + NOTE
    ],
    ['clamp', '🗜️', 'Clamp-meter tricks', () =>
      L([
        '<b>One conductor only</b> for load current – clamping a whole cable (phase + neutral) shows almost zero.',
        '<b>All live conductors together</b> (L1+L2+L3+N or L+N) – shows leakage / residual current. Use a leakage clamp for mA.',
        '<b>Small currents</b>: wind the conductor N turns through the jaw and divide the reading by N.',
        '<b>Inrush mode</b>: captures motor starting current (≈ 100 ms window) – compare with the expected 6–8 × FLC for DOL.',
        '<b>DC clamps</b> (Hall effect): press “zero” with the jaw closed and away from conductors before measuring; turn the clamp around to check polarity.',
        'Keep the conductor in the centre of the jaw and the jaw faces clean and fully closed.',
        'Neutral current higher than phase current = triplen harmonics (electronic loads) – needs a true-RMS clamp.',
        '3-phase motor: compare the three phase currents – unbalance more than ≈ 10 % with balanced voltage points to a winding or connection problem.',
        '<b>Max / Min / Hold</b> records peaks while you watch the equipment.']) + NF5() + NOTE
    ],
    ['mistakes', '⚠️', 'Common meter mistakes & safety', () =>
      `<p>🧊 See the lead in the wrong socket in 3D, with the fuse cut open: ${A('multimeter3d.html', 'Multimeter 3D Model')}. 🧪 Practise with it: ${A('mmsim.html', 'Multimeter & Insulation Tester Simulator')}.</p>` +
      TB(['Mistake', 'Result', 'Prevention'], [
        ['Lead left in A socket, then measuring voltage', 'Short circuit through the meter → arc flash', 'Leads back to V/Ω after current measurement; meters with HRC fuses and jack alert'],
        ['Meter CAT rating too low for the location', 'Meter can explode on a transient', 'CAT III 1000 V / CAT IV 600 V for switchboards and distribution'],
        ['Unshrouded long probe tips', 'Short circuit between terminals', 'GS38 probes (max 4 mm exposed tip), shrouded'],
        ['Measuring resistance / continuity on a live circuit', 'Damaged meter, wrong reading', 'Prove dead first'],
        ['Measuring resistance in circuit', 'Parallel paths give wrong value', 'Disconnect one end of the component'],
        ['Low battery', 'Incorrect readings', 'Replace when the indicator shows'],
        ['Not proving the tester', 'A faulty tester shows “dead” on a live circuit', 'Prove – test – prove'],
        ['Average-reading meter on distorted waveform', 'Reads low', 'True-RMS meter'],
        ['Auto-hold left on', 'Old reading shown', 'Check the display mode'],
        ['Wrong range for mA loop (V instead of mA)', 'No reading / loop disturbed', 'Measure mA in series or use mA clamp']]) + '<p>Part by part, with drawings of the test leads: <a href="testsw.html">Testing Switchgear &amp; Control Parts</a>.</p>' + NOTE
    ]
  ];
  ETO.page({
    title: 'Multimeter & Clamp-Meter Tricks (Guide)', icon: '🔎', accent: '#ca8a04',
    subtitle: 'Practical meter tricks for the ETO – ghost voltages and LoZ, true-RMS, measuring VFDs, testing diodes, IGBTs, coils and capacitors, clamp tricks and common mistakes.',
    refs: ['IEC 61010', 'IEC 61243-3', 'HSE GS38'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
