(function () {
  const { heading: H, stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const NOTE = '<p>General guidance on engine room ventilation fans for the ETO. The stop and closing rules are quoted from SOLAS II-2/5.2 (UK MCA MSN 1901 Annex C text); the air figures from an Everllence (MAN) project guide. Fire dampers and ventilation stops are covered in more depth in the Fire Doors, Dampers &amp; Ventilation Shutdown guide. Points marked “common practice” or “typical” are general practice, not quoted rules; numbers marked “example” are made up to show the method. The maker’s manual, class rules and your vessel’s drawings always govern.</p>';
  const SRC = [
    ['UK MCA – MSN 1901(M) Annex C, SOLAS II-2 regulations in Convention form – reg. 5.2: closing appliances and stopping devices of ventilation (5.2.1.1 – 5.2.1.3), means of control in machinery spaces (5.2.2.1 – 5.2.2.5)', 'https://assets.publishing.service.gov.uk/government/uploads/system/uploads/attachment_data/file/1091126/Annex_C_-_MSN_1901.pdf'],
    ['Everllence (MAN Energy Solutions) – Project guide L16/24 four-stroke GenSet, B 15 00 0 Engine room ventilation and combustion air: combustion air free of water spray, dust, oil mist and exhaust gas; fans designed to keep a positive pressure of 50 Pa (5 mmWC) in the auxiliary engine room in all running conditions; ventilator capacity to cover combustion air of all consumers and heat removal; minimum requirements per standards such as ISO 8861; air heated to at least 5 °C in arctic conditions', 'https://man-es.com/applications/projectguides/4stroke/manualcontent/PG_M-II_L1624.pdf'],
    ['ISO 8861:1998, Shipbuilding – Engine-room ventilation in diesel-engined ships – design requirements and basis of calculations (paid standard, checked by search only: airflow not less than combustion air plus 50 %; design basis 35 °C outside air and up to 12.5 K temperature rise)', 'https://webstore.ansi.org/preview-pages/ISO/preview_ISO+8861-1998.pdf'],
    ['IACS list of essential services – ventilating fans for engine and boiler rooms listed as secondary essential services (checked by search only, from a secondary source – check your class rules)', 'https://electrotechnical-officer.com/ships-secondary-essential-services/']];
  const DL = pts => `<polyline class="ar dash" points="${pts}" marker-end="url(#ah)"/>`;

  // ---------- Figure 1: ventilation layout (tap) ----------
  const FIG1 = () => { const D = ETO.D;
    let s = '';
    s += D.box(20, 40, 140, 56, 'Air inlet', 'louvres · fire damper', 'in');
    s += D.pa('160,68 198,68');
    s += D.box(200, 40, 160, 56, 'Supply fans', 'two-speed or VFD', 'sf', 'pf');
    s += D.pa('280,96 280,190 378,190') + D.t(290, 150, 'fresh air', 'lb', 'start');
    s += D.box(380, 150, 200, 80, 'Engine room', 'engines take air · heat out', 'er', '', 'alt');
    s += D.pa('580,190 700,190 700,98') + D.t(590, 182, 'warm air', 'lb', 'start');
    s += D.box(620, 40, 160, 56, 'Exhaust fans', 'to funnel · fire flap', 'ef', 'pf');
    s += D.pa('780,68 840,68') + D.t(810, 60, 'out', 'lb');
    // power
    s += D.box(200, 290, 160, 56, 'MSB starters', 'DOL / star-delta / VFD', 'ms', 'pf');
    s += D.w('240,290 240,96', 'pf') + D.w('360,330 740,330 740,96', 'pf');
    // stops
    s += D.box(420, 250, 200, 56, 'Remote stops', 'fire stops · CO₂ release', 'rs');
    s += DL('420,290 362,290');
    return ETO.fig({ id: 'erv', title: 'Engine room ventilation – air path, power and stops (simplified, tap a part)', w: 860, h: 360, minw: 640, svg: s,
      keys: {
        in: ['Air inlet', 'Louvres and a fire damper or closing flap. SOLAS II-2/5.2.1.1: main inlets and outlets can be closed from outside the space, are clearly marked and show open or closed. See Fire Doors, Dampers & Ventilation Shutdown.'],
        sf: ['Supply fans', 'Usually two or more axial fans, some reversible so they can also extract (typical). Fixed speed, two-speed or VFD. They supply combustion air for the engines and air to carry away heat.'],
        er: ['Engine room', 'Engines and boilers take their combustion air from the room; the rest of the air removes heat. A slight positive pressure keeps dust and fumes out – the MAN project guide asks for 50 Pa in an auxiliary engine room.'],
        ef: ['Exhaust fans', 'Some ships use natural exhaust through the funnel casing, others exhaust fans (typical). Funnel openings that allow exhaust ventilation can be closed (SOLAS II-2/5.2.2.1).'],
        ms: ['Fan starters', 'Fed from the MSB; star-delta or VFD for large fans (typical). Class lists engine-room ventilating fans as essential services (IACS list, search only) – see Motor Starters and VFDs & Drives.'],
        rs: ['Remote stops', 'SOLAS II-2/5.2.2.2: machinery space fan stops grouped so they work from two positions, one outside the space, and entirely separate from stops for other spaces. Fans must be stopped before a CO₂ release – see Fixed CO₂ Fire-Extinguishing.'] } });
  };

  // ---------- Figure 2: fan speed control (stepper) ----------
  const FIG2 = () => { const D = ETO.D;
    const X = [20, 235, 450, 665], W = 170, Y = 60, Hh = 70;
    const V = (v, i, a, b, k, c = '') => `<g data-v="${v}">` + D.box(X[i], Y, W, Hh, a, b, k, '', c) + '</g>';
    let s = D.pa(`${X[0] + W},${Y + 35} ${X[1] - 2},${Y + 35}`) + DL(`${X[1] + W},${Y + 35} ${X[2] - 2},${Y + 35}`) + DL(`${X[2] + W},${Y + 35} ${X[3] - 2},${Y + 35}`);
    s += D.pa(`${X[3] + W / 2},${Y + Hh} ${X[3] + W / 2},175 ${X[1] + W / 2},175 ${X[1] + W / 2},${Y + Hh + 2}`) + `<g data-v="a b c">${D.t((X[1] + X[3]) / 2 + W / 2, 168, 'more air raises the pressure', 'lb')}</g><g data-v="d">${D.t((X[1] + X[3]) / 2 + W / 2, 168, 'more air carries the heat away', 'lb')}</g>`;
    s += V('a', 0, 'Engines', '1 generator running', 'en') + V('b c', 0, 'Engines', '2 generators running', 'en', 'alt') + V('d', 0, 'Engines', '2 running · hot day', 'en', 'alt');
    s += V('a', 1, 'Room pressure', '+50 Pa – at set point', 'ps', 'grn') + V('b', 1, 'Room pressure', '+10 Pa – falling', 'ps', 'red') + V('c', 1, 'Room pressure', '+50 Pa – back at set point', 'ps', 'grn') + V('d', 1, 'Room temperature', 'high – limit reached', 'ps', 'red');
    s += V('a', 2, 'Fan controller', 'holding speed', 'fc') + V('b', 2, 'Fan controller', 'raising speed', 'fc', 'alt') + V('c', 2, 'Fan controller', 'holding speed', 'fc') + V('d', 2, 'Fan controller', 'temperature override', 'fc', 'alt');
    s += V('a', 3, 'Supply fans (VFD)', '40 %', 'fn') + V('b', 3, 'Supply fans (VFD)', 'speeding up', 'fn', 'alt') + V('c', 3, 'Supply fans (VFD)', '70 %', 'fn', 'grn') + V('d', 3, 'Supply fans (VFD)', '100 %', 'fn', 'grn');
    return ETO.fig({ id: 'evs', title: 'Fan speed control from engine room pressure (example values)', w: 860, h: 200, minw: 640, svg: s,
      steps: [
        { t: 'One generator running', d: 'Example: one generator running, the supply fans at 40 % keep the room at +50 Pa (the set point used here, from the MAN project guide figure for an auxiliary engine room).', show: ['a'] },
        { t: 'Second generator starts', d: 'The second engine takes its combustion air from the room. Pressure falls to +10 Pa; the controller sees the error and raises fan speed.', show: ['b'] },
        { t: 'Pressure restored', d: 'At 70 % fan speed the pressure is back at +50 Pa and the controller holds speed (closed loop – see PID & Closed-Loop Control).', show: ['c'] },
        { t: 'Hot day – temperature override', d: 'On a hot day the room temperature reaches its limit, and many systems run the fans faster or at full speed to remove heat (typical – maker-dependent). Check the exhaust side too, or the room pressure rises too high and doors become hard to open.', show: ['d'] }],
      keys: {
        en: ['Engines and boilers', 'Every running engine takes combustion air from the room, so the air demand changes with the number of engines.'],
        ps: ['Pressure / temperature sensor', 'Measures room pressure against outside air (and room temperature). Sensor and tubing faults are a common cause of fans running wrong (typical).'],
        fc: ['Fan controller', 'PLC or VFD controller comparing the measured value with the set point.'],
        fn: ['Supply fans on VFD', 'Running fans at part speed saves energy – fan power falls steeply with speed (see SEEMP & Energy Efficiency).'] } });
  };

  const S = [
    ['overview', '🌬️', 'Overview – why machinery spaces need air', () =>
      '<p>Engine room ventilation does two jobs: it supplies <b>combustion air</b> for the diesel engines and boilers, and it carries away the <b>heat</b> given off by engines, generators, switchboards and pipes. The MAN project guide asks for fan capacity large enough for both.</p>' +
      L([
        '<b>Too little air:</b> engines lose power and smoke, the room gets hot, electrical equipment runs hot and its life falls.',
        '<b>Negative pressure:</b> doors slam, dust and fumes are drawn in, funnel draught can be disturbed (typical).',
        '<b>Slight positive pressure:</b> the usual aim – the MAN project guide asks for 50 Pa (5 mmWC) in an auxiliary engine room in all running conditions.']) +
      H('What this guide covers') + L([
        'The fans, their starters and speed control, and how they tie into fire stops and fixed gas systems.',
        'Fire dampers and ventilation stops are covered in detail in ' + A('firedoors.html', 'Fire Doors, Dampers &amp; Ventilation Shutdown') + '.',
        'Accommodation air conditioning is not covered here.']) + NOTE
    ],
    ['fans', '🌀', 'Supply & exhaust fans', () =>
      FIG1() +
      TB(['Item', 'Typical arrangement (common practice)'], [
        ['Supply fans', 'Two or more axial fans in trunks from deck louvres, blowing into the engine room near the engines and the turbocharger air intakes'],
        ['Reversible fans', 'Some supply fans can run in reverse to extract air – useful after a fire or to clear fumes'],
        ['Exhaust', 'Natural exhaust through the funnel casing, or exhaust fans'],
        ['Ducts', 'Duct outlets placed to sweep hot spots: generators, switchboard room cooling, purifier room'],
        ['Closing appliances', 'Fire dampers or flaps in inlets and outlets, closable from outside the space (SOLAS II-2/5.2.1.1)'],
        ['Separate spaces', 'Purifier room, workshop, ECR and switchboard rooms often have their own fans or air conditioning']]) + NOTE
    ],
    ['air', '📐', 'How much air', () =>
      L([
        'MAN project guide: ventilator capacity must cover the combustion air of all consumers plus the air needed to carry off the heat emission; engine combustion air and heat figures are in the engine’s list of capacities.',
        'For minimum requirements the project guide refers to standards such as ISO 8861.',
        'ISO 8861 (search only): total airflow not less than the combustion air plus 50 %; design basis 35 °C outside air and a temperature rise of up to 12.5 K through the room.',
        'Combustion air must be free from water spray, dust, oil mist and exhaust gas (MAN project guide).',
        'In arctic conditions the combustion air must be heated to at least 5 °C or other measures taken (MAN project guide).']) +
      H('Worked example (example values, derived)') + TB(['Step', 'Value'], [
        ['Combustion air of the running engines (example)', '10 kg/s'],
        ['Plus 50 % (ISO 8861 minimum, search only)', '10 × 1.5 = 15 kg/s (derived)'],
        ['Heat-removal air (from the design calculation, example)', '18 kg/s'],
        ['Fan capacity needed – the larger of the two', '18 kg/s (derived)']]) +
      L(['The ETO does not size the fans, but knowing the basis explains why fans run faster with more engines on line.']) + NOTE
    ],
    ['control', '🎛️', 'Starters & speed control', () =>
      FIG2() +
      TB(['Control', 'How it works', 'Notes (typical)'], [
        ['Fixed speed (DOL or star-delta)', 'Fans on or off, selected from the ECR or a local panel', 'Simple; many ships run one or two fans in port, all at sea'],
        ['Two-speed (pole-changing motor)', 'Low and high speed from the starter', 'Starter interlock prevents switching straight between speeds without a pause'],
        ['VFD', 'Speed set from room pressure or temperature', 'Saves energy; see ' + A('vfd.html', 'VFDs &amp; Drives')],
        ['Auto start / restart', 'PMS or IAS restarts fans in sequence after a blackout', 'Check the restart sequence and delays after modifications']]) +
      L(['Starter faults and wiring are covered in ' + A('starters.html', 'Motor Starters') + '; the control loop in ' + A('pidcontrol.html', 'PID & Closed-Loop Control') + '.']) + NOTE
    ],
    ['stops', '🛑', 'Stops & interlocks', () =>
      TB(['SOLAS II-2/5.2 (MSN 1901 Annex C)', 'What it means for the ETO'], [
        ['5.2.1.1 – inlets and outlets closable from outside, marked, showing open or closed', 'Damper and flap indicators must work; see ' + A('firedoors.html', 'Fire Doors, Dampers &amp; Ventilation Shutdown')],
        ['5.2.1.2 – power ventilation stoppable from an easily accessible position outside the space, not readily cut off by a fire there', 'Remote stop panel – usually at the fire control station'],
        ['5.2.2.2 – machinery space fan stops grouped and operable from two positions, one outside; entirely separate from stops for other spaces', 'Machinery and accommodation fan stops are separate circuits'],
        ['5.2.2.3 – stops for forced and induced draught fans, oil fuel transfer and unit pumps, lube oil service pumps, thermal oil pumps and purifiers', 'These stops are often on the same panel – see ' + A('esd.html', 'Emergency Shutdown – ESD')],
        ['5.2.2.4 – these controls outside the space so a fire there does not cut them off', 'Cables routed so a fire in the space does not disable the stops']]) +
      H('CO₂ and other fixed gas systems') + L([
        'Fans must be stopped and dampers closed before the gas is released, or the gas is blown out of the space – see ' + A('co2fixed.html', 'Fixed CO₂ Fire-Extinguishing') + '.',
        'On many ships opening the CO₂ release cabinet trips the machinery space fans automatically (typical – check your system).',
        'Fan restart after a release is a deliberate decision by the officer in charge – never automatic (common practice).']) + NOTE
    ],
    ['spaces', '🏭', 'Other spaces', () =>
      TB(['Space', 'Ventilation points (typical – check class rules and drawings)'], [
        ['Emergency generator room', 'Air for combustion and cooling must be available when the main supply is lost – louvres or fans fed from the emergency switchboard, fire flaps that do not starve the running engine'],
        ['Steering gear room', 'Ventilation to keep motors and hydraulics cool; fans often from the emergency supply'],
        ['Battery rooms', 'Hydrogen is lighter than air – outlet at the top, fans of certified type outside the gas stream; charger boost may be interlocked with the fan – see ' + A('upsguide.html', 'Battery &amp; UPS Systems')],
        ['Paint and chemical stores', 'Exhaust fans of certified Ex type – see ' + A('hazardous.html', 'Hazardous Areas &amp; Ex Equipment')],
        ['Switchboard and ECR', 'Often air-conditioned – a failed unit raises switchboard temperatures quickly']]) + NOTE
    ],
    ['power', '🔋', 'Power supply & blackout', () =>
      L([
        'Engine room fans are fed from the MSB; class lists engine and boiler room ventilating fans as essential services (IACS list, search only).',
        'After a blackout, fans restart with the other essential consumers in the PMS restart sequence (typical) – see ' + A('pmsguide.html', 'Power Management System') + '.',
        'Emergency generator room and steering gear room fans are usually fed from the emergency switchboard (typical) – see ' + A('switchboards.html', 'Main &amp; Emergency Switchboards') + '.',
        'Large fans started together can overload a generator: staggered starts are normal (typical).']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'Which fans serve which space, and which starter or VFD feeds each.',
        'Where the remote stops are, which circuits they open, and how they are reset.',
        'How the CO₂ release interlock works on your ship.',
        'The fan speed control: sensor, set point, override and the restart sequence after blackout.',
        'Which ventilation runs from the emergency switchboard.',
        'The direction setting of reversible fans and how to check it.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & tests', () =>
      TB(['Task (common practice – follow the maker’s manual and your PMS)', 'Look for'], [
        ['Remote stop test', 'Each stop trips the right fans and only those; record in the fire drill log'],
        ['Damper and flap check', 'Move freely, close fully, indicators show the true position'],
        ['Motor and bearing checks', 'Current, vibration and bearing temperature against earlier readings – see ' + A('condition.html', 'Thermography &amp; Condition Monitoring')],
        ['Insulation resistance', 'Fan motors in damp trunks – trend the readings, see ' + A('irtesting.html', 'Insulation Resistance Testing')],
        ['Pressure sensor and tubing', 'Tubing clear and tight; reading agrees with a manometer'],
        ['Filters and louvres', 'Clean, no salt or ice build-up']]) + NOTE
    ],
    ['trouble', '🧰', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely cause (typical)', 'What to check'], [
        ['Fan trips on overload', 'Bearing failure, damper closed against a running fan, wrong direction, single phasing', 'Motor current per phase; bearing noise; damper position'],
        ['Fan will not start from the ECR', 'Remote stop still active, interlock, local switch off', 'Stop panel reset; interlock signals; local isolator'],
        ['Room pressure negative', 'Supply fan off or slow, exhaust fan too fast, pressure sensor fault', 'Fan status and speed; sensor tubing'],
        ['VFD fan runs at full speed all the time', 'Sensor failed or out of range, override active', 'Sensor signal; controller mode'],
        ['Engine room very hot', 'Too few fans running, filters blocked, louvres closed, air short-circuiting', 'Fans running and direction; louvres; duct dampers'],
        ['Fan runs but little air', 'Reversed rotation (axial fans still move some air), blocked filter', 'Check rotation against the arrow on the casing']]) +
      L(['See ' + A('troubleshoot.html', 'Troubleshooting Assistant') + ' – motor won’t start, breaker trips.']) + NOTE
    ],
    ['know', '🧠', 'Key points', () =>
      L([
        'Ventilation supplies combustion air and removes heat – capacity must cover both (MAN project guide).',
        'Aim for a slight positive pressure; 50 Pa is the MAN figure for an auxiliary engine room.',
        'Machinery space fan stops work from two positions, one outside, separate from other stops (SOLAS II-2/5.2.2.2).',
        'Fans stop and dampers close before a CO₂ release.',
        'Emergency generator and steering gear rooms need air when the main supply is lost.',
        'A reversed axial fan still moves some air – check rotation after motor work.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>Documents used to check the facts on this page. The MCA text of SOLAS II-2 and the MAN project guide were read for this page; ISO 8861 is a paid standard and the IACS list was found only through a secondary source, so both are marked search only. Links open in a new tab; pages can move or change.</p>' + sourceList(SRC)
    ]
  ];
  ETO.page({
    title: 'Engine Room Ventilation & Fans (Guide)', icon: '🌬️', accent: '#0891b2',
    subtitle: 'Engine room ventilation for the ETO: supply and exhaust fans, how much air, starters and VFD speed control, fire stops and the CO₂ interlock, emergency generator, steering gear and battery room ventilation, blackout restart, tests and troubleshooting.',
    refs: ['SOLAS II-2/5.2', 'MAN project guide', 'ISO 8861', 'Class rules'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
