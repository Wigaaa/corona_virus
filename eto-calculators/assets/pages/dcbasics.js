(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const X = (u, t) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}&nbsp;↗</a>`;
  const CALC = (f, t) => `<p>🧮 Calculator: ${A(f, t)}</p>`;
  const NOTE = '<p>Basic theory for learning. On board, the ship’s drawings, the maker’s data and the rules govern.</p>';
  // resistor (box) horizontal centred at x on y, or vertical centred at y on x
  const rh = (x, y, p = '') => `<rect class="sym" ${p ? `data-p="${p}"` : ''} x="${x - 22}" y="${y - 8}" width="44" height="16" rx="2"/>`;
  const rv = (x, y, p = '') => `<rect class="sym" ${p ? `data-p="${p}"` : ''} x="${x - 8}" y="${y - 22}" width="16" height="44" rx="2"/>`;
  // battery, vertical, centred at (x, y): long plate (+) on top
  const bat = (x, y, p = '') => `<line x1="${x}" y1="${y - 20}" x2="${x}" y2="${y - 6}" class="w" ${p ? `data-p="${p}"` : ''}/><line x1="${x - 14}" y1="${y - 6}" x2="${x + 14}" y2="${y - 6}" stroke="currentColor" stroke-width="3"/><line x1="${x - 8}" y1="${y + 2}" x2="${x + 8}" y2="${y + 2}" stroke="currentColor" stroke-width="5"/><line x1="${x}" y1="${y + 2}" x2="${x}" y2="${y + 20}" class="w" ${p ? `data-p="${p}"` : ''}/>`;

  // ---------- Figure 1: Ohm's law and power triangles ----------
  const F1 = () => { const D = ETO.D;
    const tri = (cx, top, l, r, kt, kl, kr) => `<path class="blk alt" d="M${cx} 30L${cx + 130} 220H${cx - 130}Z"/><line x1="${cx - 66}" y1="125" x2="${cx + 66}" y2="125" stroke="currentColor" stroke-width="2"/><line x1="${cx}" y1="125" x2="${cx}" y2="220" stroke="currentColor" stroke-width="2"/>` +
      D.hs(kt, `<circle cx="${cx}" cy="92" r="26" class="hit"/>` + D.t(cx, 104, top, 'bl').replace('class="bl"', 'class="bl" style="font-size:34px"')) +
      D.hs(kl, `<circle cx="${cx - 44}" cy="180" r="26" class="hit"/>` + D.t(cx - 44, 192, l, 'bl').replace('class="bl"', 'class="bl" style="font-size:34px"')) +
      D.hs(kr, `<circle cx="${cx + 44}" cy="180" r="26" class="hit"/>` + D.t(cx + 44, 192, r, 'bl').replace('class="bl"', 'class="bl" style="font-size:34px"'));
    const s = tri(180, 'V', 'I', 'R', 'ov', 'oi', 'or') + D.t(180, 244, 'Ohm’s law', 'lb') +
      tri(560, 'P', 'V', 'I', 'pp', 'pv', 'pi') + D.t(560, 244, 'Power', 'lb');
    return ETO.fig({ id: 'dco', title: 'Ohm’s law and power – cover the one you want (tap a letter)', w: 760, h: 260, minw: 520, svg: s,
      keys: {
        ov: ['Voltage V = I × R', 'Cover V: I and R are side by side, so multiply. Example: 2 A through 12 Ω → 24 V.'],
        oi: ['Current I = V ÷ R', 'Cover I: V is over R, so divide. Example: 24 V across 12 Ω → 2 A.'],
        or: ['Resistance R = V ÷ I', 'Cover R: V is over I. Example: 24 V and 2 A → 12 Ω.'],
        pp: ['Power P = V × I', 'Example: 24 V × 2 A = 48 W. Also P = I² × R and P = V² ÷ R.'],
        pv: ['Voltage V = P ÷ I', 'Example: 48 W at 2 A → 24 V.'],
        pi: ['Current I = P ÷ V', 'Example: a 48 W lamp on 24 V draws 2 A – the same lamp on 12 V would need 4 A, so cables must be bigger at low voltage.'] } }); };

  // ---------- Figure 2: series vs parallel ----------
  const F2 = () => { const D = ETO.D;
    const s = D.t(180, 24, 'SERIES', 'zn') + D.t(560, 24, 'PARALLEL', 'zn') +
      `<line x1="380" y1="36" x2="380" y2="250" stroke="var(--line)" stroke-dasharray="4 5"/>` +
      // series: battery left, R1 top, R2 right
      D.hs('sb', bat(60, 140)) + D.t(30, 145, '24 V', 'lb', 'end') + D.w('60,120 60,60 150,60') + D.hs('s1', rh(172, 60)) + D.w('194,60 300,60 300,118') + D.hs('s2', rv(300, 140)) + D.w('300,162 300,220 60,220 60,160') +
      D.t(172, 44, 'R1 = 4 Ω → 8 V', 'bs') + D.t(316, 145, 'R2 = 8 Ω', 'bs', 'start') + D.t(316, 161, '→ 16 V', 'bs', 'start') +
      D.hs('si', D.pa('110,70 140,70')) + D.t(180, 240, 'R = 4 + 8 = 12 Ω · I = 24 ÷ 12 = 2 A everywhere', 'bs') +
      // parallel: battery left, two branches
      D.hs('pb', bat(440, 140)) + D.t(426, 108, '24 V', 'lb', 'end') + D.w('440,120 440,60 660,60 660,118') + D.dot(560, 60) + D.w('560,60 560,118') +
      D.hs('p1', rv(560, 140)) + D.hs('p2', rv(660, 140)) + D.w('560,162 560,220') + D.w('660,162 660,220 440,220 440,160') + D.dot(560, 220) +
      D.t(574, 136, '12 Ω', 'bs', 'start') + D.t(574, 152, '2 A', 'bs', 'start') + D.t(674, 136, '24 Ω', 'bs', 'start') + D.t(674, 152, '1 A', 'bs', 'start') +
      D.hs('pi', D.pa('470,70 500,70')) + D.t(560, 240, '24 V across each · I = 2 + 1 = 3 A · R = 8 Ω', 'bs');
    return ETO.fig({ id: 'dcs', title: 'Series and parallel circuits – same supply, different results', w: 760, h: 255, minw: 600, svg: s,
      keys: {
        sb: ['Supply 24 V DC', 'The same battery in both circuits.'],
        s1: ['R1 = 4 Ω (series)', 'Same current as everything else in the loop: 2 A. Voltage across it: 2 × 4 = 8 V.'],
        s2: ['R2 = 8 Ω (series)', '2 × 8 = 16 V. The voltages add up to the supply: 8 + 16 = 24 V.'],
        si: ['Series current', 'One path – the same current flows through every part. One open part stops everything (like old string lights).'],
        pb: ['Supply 24 V DC', 'Each branch gets the full supply voltage.'],
        p1: ['12 Ω branch', '24 ÷ 12 = 2 A.'],
        p2: ['24 Ω branch', '24 ÷ 24 = 1 A.'],
        pi: ['Parallel current', 'The branch currents add: 2 + 1 = 3 A. Total resistance = 24 V ÷ 3 A = 8 Ω – always lower than the smallest branch. Ship loads are connected in parallel, so one load failing does not stop the others.'] } }); };

  // ---------- Figure 3: Kirchhoff (stepper) ----------
  const F3 = () => { const D = ETO.D;
    const s = D.hs('src', bat(80, 150, 'a')) + D.t(58, 155, '24 V', 'lb', 'end') +
      D.w('80,130 80,60 180,60', 'a') + D.hs('r1', rh(210, 60, 'a')) + D.w('232,60 400,60', 'a') + D.dot(400, 60) +
      D.w('400,60 400,128', 'b') + D.w('400,60 560,60 560,128', 'c') + D.hs('r2', rv(400, 150, 'b')) + D.hs('r3', rv(560, 150, 'c')) +
      D.w('400,172 400,240', 'b') + D.w('560,172 560,240 400,240', 'c') + D.dot(400, 240) + D.w('400,240 80,240 80,170', 'a') +
      D.t(210, 44, 'R1 = 4 Ω', 'bs') + D.t(414, 154, 'R2 = 12 Ω', 'bs', 'start') + D.t(574, 154, 'R3 = 12 Ω', 'bs', 'start') +
      D.hs('nd', `<circle cx="400" cy="60" r="12" class="hit"/>`) + D.t(400, 44, 'node', 'bs') +
      `<g data-v="v1">${D.t(210, 90, '9.6 V', 'lb')}</g><g data-v="v2">${D.t(474, 196, '14.4 V', 'lb', 'start')}</g>` +
      `<g data-v="ia">${D.pa('110,70 150,70')}${D.t(130, 90, '2.4 A', 'lb')}</g>` +
      `<g data-v="ib">${D.pa('390,90 390,110')}${D.t(384, 104, '1.2 A', 'lb', 'end')}${D.pa('570,90 570,110')}${D.t(584, 104, '1.2 A', 'lb', 'start')}</g>` +
      `<g data-v="rt">${D.t(680, 120, 'R2 ∥ R3 = 6 Ω', 'bs', 'middle')}${D.t(680, 140, 'total = 4 + 6 = 10 Ω', 'bs', 'middle')}</g>`;
    return ETO.fig({ id: 'dck', title: 'Kirchhoff’s laws – working out a circuit step by step', w: 760, h: 260, minw: 600, svg: s,
      steps: [
        { t: 'Total resistance', d: 'R2 and R3 are in parallel: 12 × 12 ÷ (12 + 12) = 6 Ω. That 6 Ω is in series with R1: 4 + 6 = 10 Ω total.', show: ['rt'] },
        { t: 'Total current', d: 'Ohm’s law on the whole circuit: I = 24 V ÷ 10 Ω = 2.4 A. This current flows through the battery and R1.', live: ['a'], show: ['rt', 'ia'] },
        { t: 'Kirchhoff’s voltage law (KVL)', d: 'Around any closed loop the voltages add up to the supply. Across R1: 2.4 A × 4 Ω = 9.6 V. Across the parallel pair: 2.4 A × 6 Ω = 14.4 V. Check: 9.6 + 14.4 = 24 V.', live: ['a', 'b'], show: ['ia', 'v1', 'v2'] },
        { t: 'Kirchhoff’s current law (KCL)', d: 'At a node, current in = current out. Each 12 Ω branch takes 14.4 V ÷ 12 Ω = 1.2 A. Check at the node: 2.4 A in = 1.2 + 1.2 A out.', live: ['a', 'b', 'c'], show: ['ia', 'ib', 'v1', 'v2'] }],
      keys: {
        src: ['Supply 24 V DC', 'The voltage the loop has to “use up”.'],
        r1: ['R1 = 4 Ω', 'In series with the supply – carries the total current.'],
        r2: ['R2 = 12 Ω', 'In parallel with R3 – same voltage across both.'],
        r3: ['R3 = 12 Ω', 'Equal to R2, so the current splits equally.'],
        nd: ['Node', 'A junction where currents split or join – KCL applies here.'] } }); };

  // ---------- Figure 4: voltage drop on a cable ----------
  const F4 = () => { const D = ETO.D;
    const s = D.hs('bt', bat(70, 140)) + D.t(48, 145, '24 V', 'lb', 'end') +
      D.hs('c1', `<rect class="hit" x="70" y="52" width="560" height="16"/>` + D.w('70,120 70,60 630,60 630,110')) + D.t(350, 48, 'supply conductor 25 m, 1.5 mm²: 0.29 Ω → 0.57 V lost', 'bs') +
      D.hs('lp', `<circle class="sym" cx="630" cy="140" r="26"/><path class="w" d="M612 122l36 36M648 122l-36 36"/>`) + D.t(666, 136, 'lamp 48 W', 'lb', 'start') + D.t(666, 154, '≈ 22.85 V', 'bs', 'start') +
      D.hs('c2', `<rect class="hit" x="70" y="212" width="560" height="16"/>` + D.w('630,170 630,220 70,220 70,160')) + D.t(350, 244, 'return conductor 25 m, 1.5 mm²: 0.29 Ω → 0.57 V lost', 'bs') +
      D.pa('350,90 380,90') + D.t(330, 94, 'I ≈ 2 A', 'bs', 'end');
    return ETO.fig({ id: 'dcv', title: 'Where the volts go – voltage drop on a 24 V cable (worked example)', w: 760, h: 260, minw: 600, svg: s,
      keys: {
        bt: ['24 V battery / supply', '24 V at the terminals.'],
        c1: ['Supply conductor', 'R = ρ × L ÷ A = 0.0172 × 25 ÷ 1.5 ≈ 0.29 Ω (copper at 20 °C). Drop = 2 A × 0.29 Ω ≈ 0.57 V.'],
        c2: ['Return conductor', 'The current comes back the same distance – the return conductor loses the same again. Always count both conductors.'],
        lp: ['Lamp', '24 − 2 × 0.57 ≈ 22.85 V at the lamp – about 4.8 % lost in the cable (lamp current taken as 2 A for simplicity). Longer cable or a smaller conductor makes it worse; at 24 V every volt matters.'] } }); };

  const S = [
    ['overview', '🔦', 'Overview', () =>
      `<p>Everything electrical on a ship – a 24 V alarm panel or a 6.6 kV thruster – follows the same few laws. This guide starts with direct current (DC): the units, Ohm’s law, series and parallel circuits, Kirchhoff’s laws, and what they mean for real 24 V circuits and batteries on board.</p>` +
      H('Before you work on anything') + L([`Read ${A('safety.html', 'Electrical Safety & Isolation')} – even 24 V batteries can deliver very large short-circuit currents and burn or start fires.`]) +
      H('In this group') + L([
        `Next: ${A('acbasics.html', 'AC Fundamentals')}, then three-phase, power & power factor, magnetism, electronics, earthing and protection basics (coming in the next releases).`,
        `Tools: ${A('instruments.html', 'Test Instruments')}, ${A('metertricks.html', 'Multimeter & Clamp-Meter Tricks')}, ${A('drawings.html', 'Electrical Drawings & Symbols')}, ${A('glossary.html', 'Glossary')}.`]) + NOTE
    ],
    ['units', '📏', 'Quantities & units', () =>
      L([
        '<b>Charge – Q · coulomb (C)</b>: Amount of electricity; 1 C = 1 A flowing for 1 s',
        '<b>Current – I · ampere (A)</b>: Flow of charge – how much passes a point each second',
        '<b>Voltage (potential difference) – V or U · volt (V)</b>: The “push” – energy per unit charge, 1 V = 1 J per C',
        '<b>Resistance – R · ohm (Ω)</b>: Opposition to current; 1 Ω passes 1 A at 1 V',
        '<b>Conductance – G · siemens (S)</b>: 1 ÷ R',
        '<b>Power – P · watt (W)</b>: Energy per second; 1 W = 1 J/s = 1 V × 1 A',
        '<b>Energy – W or E · joule (J), also kWh</b>: 1 kWh = 3.6 MJ (1000 W for 3600 s)',
        '<b>Battery capacity – ampere-hour (Ah)</b>: Charge stored: 100 Ah ≈ 5 A for 20 h (rate per maker); 1 Ah = 3600 C']) +
      H('Prefixes') + L([
        '<b>m (milli) = 10⁻³</b> – 20 mA = 0.02 A (4–20 mA signals)',
        '<b>µ (micro) = 10⁻⁶</b> – 1 µA',
        '<b>k (kilo) = 10³</b> – 440 V = 0.44 kV',
        '<b>M (mega) = 10⁶</b> – 100 MΩ insulation resistance']) +
      CALC('unitselec.html', 'Unit Converter – Electrical & Marine') + NOTE
    ],
    ['ohm', 'Ω', 'Ohm’s law & power', () =>
      F1() +
      L([
        '<b>Ohm’s law:</b> V = I × R. For a fixed resistance, double the voltage and the current doubles.',
        '<b>Power:</b> P = V × I = I² × R = V² ÷ R.',
        'Worked example: a 24 V, 48 W lamp draws I = 48 ÷ 24 = 2 A and has a hot resistance of R = 24 ÷ 2 = 12 Ω.',
        'Heat in a cable or contact is I² × R: double the current and the heat is four times as much – this is why loose terminals burn.',
        'Energy = power × time: the lamp on for 10 h uses 48 W × 10 h = 480 Wh = 0.48 kWh.',
        'Filament lamps and heaters change resistance with temperature – a cold filament has a much lower resistance than a hot one.']) +
      CALC('circuits.html', 'Circuit Theory Formulas') + NOTE
    ],
    ['series', '🔗', 'Series, parallel, Kirchhoff', () =>
      F2() +
      TB(['', 'Series', 'Parallel'], [
        ['Current', 'Same through every part', 'Splits – branch currents add'],
        ['Voltage', 'Shared – parts add up to the supply', 'Same across every branch'],
        ['Total resistance', 'R = R1 + R2 + …', '1/R = 1/R1 + 1/R2 + … (two: R1·R2 ÷ (R1 + R2))'],
        ['One part opens', 'Everything stops', 'Only that branch stops']]) +
      H('Voltage divider') + L(['Two resistors in series share the voltage in proportion to their resistance: V2 = V × R2 ÷ (R1 + R2). Example: 24 V, R1 = 4 Ω, R2 = 8 Ω → V2 = 24 × 8 ÷ 12 = 16 V.']) +
      F3() +
      H('Kirchhoff’s laws') + L([
        '<b>Current law (KCL):</b> the currents into a node equal the currents out.',
        '<b>Voltage law (KVL):</b> around any closed loop, the voltage drops add up to the source voltages.',
        'These two laws plus Ohm’s law solve any DC circuit – fault-finding with a meter uses the same thinking.']) +
      CALC('circuits.html', 'Circuit Theory Formulas') + NOTE
    ],
    ['onboard', '🚢', 'Real circuits on board', () =>
      H('24 V DC systems') + L([
        'Many alarm, control, navigation and emergency circuits run on 24 V DC from batteries with chargers (often a UPS).',
        'Low voltage means high current for the same power – cables must be big enough and connections tight.']) +
      F4() +
      L([
        'Resistance of a conductor: R = ρ × L ÷ A. For copper at 20 °C, ρ ≈ 0.0172 Ω·mm²/m (the annealed-copper reference 1.7241 × 10⁻⁸ Ω·m). It rises with temperature.',
        'Count both conductors – out and back.',
        'Check the allowed voltage drop for the circuit in the rules and the design, then size the cable with the calculator.']) +
      CALC('cable.html', 'Cables – size, voltage drop, current') +
      H('Batteries in series and parallel') +
      TB(['Connection', 'Voltage', 'Capacity (Ah)'], [
        ['2 × 12 V, 100 Ah in series', '24 V', '100 Ah'],
        ['2 × 12 V, 100 Ah in parallel', '12 V', '200 Ah'],
        ['4 × 12 V, 100 Ah – 2 series × 2 parallel', '24 V', '200 Ah']]) +
      L(['Only connect batteries of the same type, age, capacity and state of charge; follow the maker’s instructions.']) +
      CALC('battery.html', 'Battery & UPS') + NOTE
    ],
    ['eto', '🎓', 'What to remember', () =>
      L([
        'V = I × R and P = V × I – the two formulas you will use every day.',
        'Series: same current, voltages add. Parallel: same voltage, currents add.',
        'KCL at a node, KVL around a loop.',
        'Cable heat is I² × R; voltage drop is I × R of both conductors.',
        'Batteries: series adds voltage, parallel adds capacity.',
        `Next: ${A('acbasics.html', 'AC Fundamentals')}. Tools: ${A('metertricks.html', 'Multimeter tricks')}.`]) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>Reference pages for the definitions and values used here. Links open in a new tab; pages can move or change.</p>' +
      `<ol class="srcs">${SRC.map(([t, u]) => `<li>${X(u, t)}</li>`).join('')}</ol>`
    ]
  ];
  const SRC = [
    ['IEC 60050 – International Electrotechnical Vocabulary (Electropedia)', 'https://www.electropedia.org/'],
    ['BIPM – The International System of Units (SI Brochure)', 'https://www.bipm.org/en/publications/si-brochure'],
    ['NIST – SI units: electricity and magnetism', 'https://www.nist.gov/pml/owm/si-units-electric-current'],
    ['Wikipedia – Ohm’s law', 'https://en.wikipedia.org/wiki/Ohm%27s_law'],
    ['Wikipedia – Kirchhoff’s circuit laws', 'https://en.wikipedia.org/wiki/Kirchhoff%27s_circuit_laws'],
    ['Wikipedia – Series and parallel circuits', 'https://en.wikipedia.org/wiki/Series_and_parallel_circuits'],
    ['Wikipedia – International Annealed Copper Standard (resistivity of copper)', 'https://en.wikipedia.org/wiki/International_Annealed_Copper_Standard']
  ];
  ETO.page({
    title: 'DC Circuits (Guide)', icon: '🔦', accent: '#2563eb',
    subtitle: 'Electrical fundamentals, part 1: quantities and units, Ohm’s law and power, series and parallel circuits, Kirchhoff’s laws, voltage drop on 24 V cables, batteries in series and parallel.',
    refs: ['IEC 60050', 'SI Brochure'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
