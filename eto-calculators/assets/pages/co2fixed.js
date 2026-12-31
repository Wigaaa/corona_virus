(function () {
  const { stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const NOTE = '<p>Summary for orientation only. The ship’s approved drawings, the flag State and class rules, the maker’s manuals and the company procedures always govern. Never test or work on a CO₂ release system except as the approved procedure allows.</p>';
  const SG = (pts, p) => `<polyline class="ar dash" data-p="${p}" points="${pts}" marker-end="url(#ah)"/>`;
  const AR = (pts, p) => `<polyline class="ar" data-p="${p}" points="${pts}" marker-end="url(#ah)"/>`;

  // ---------- Figure 1: release sequence ----------
  const FIG1 = () => { const D = ETO.D;
    const s =
      D.box(20, 40, 170, 60, 'Release box', 'for one space', 'box', 'b') +
      SG('190,70 288,70', 'a') +
      D.box(290, 40, 170, 60, 'Pre-discharge alarm', 'audible + visual', 'alm', 'a') +
      SG('105,40 105,22 650,22 650,38', 'f') +
      D.box(560, 40, 180, 60, 'Ventilation stop', 'where arranged', 'fan', 'f') +
      AR('105,100 105,148', 'v') +
      D.box(20, 150, 170, 56, 'Control 1', 'opens the space valve', 'c1', 'v') +
      AR('190,178 288,178', 'v') +
      D.box(290, 150, 170, 56, 'Space valve', 'to that space only', 'sv', 'v') +
      SG('105,206 105,248', 'g') + D.t(113, 232, 'only after 1', 'bs', 'start') +
      D.box(20, 250, 170, 56, 'Control 2', 'releases the cylinders', 'c2', 'g') +
      AR('190,278 288,278', 'g') +
      D.box(290, 250, 170, 56, 'CO₂ cylinders', 'via pilot cylinders', 'cyl', 'g') +
      AR('375,250 375,208', 'g') +
      AR('460,178 558,178', 'g') +
      D.box(560, 150, 180, 56, 'Protected space', 'e.g. engine room', 'sp', 'g');
    return ETO.fig({ id: 'release', title: 'CO₂ release – the two-control sequence (simplified)', w: 760, h: 320, minw: 620, svg: s,
      steps: [
        { t: 'Open the box', d: 'Opening the release box for a space automatically starts the audible and visual pre-discharge alarm in that space. It must sound long enough to evacuate the space and never less than 20 s before gas is released. Everyone must be out and the space closed.', live: ['b', 'a', 'f'] },
        { t: 'Control 1', d: 'The first control opens the valve in the pipe to that space only. Positive means ensure the two controls can only be operated in this order.', live: ['b', 'a', 'f', 'v'] },
        { t: 'Control 2', d: 'The second control discharges the gas from the cylinders, usually by pilot cylinders that open the main bank. For machinery spaces the piping must deliver 85 % of the gas within 2 minutes.', live: ['b', 'a', 'f', 'v', 'g'] }],
      keys: {
        box: ['Release box', 'Two separate controls inside a release box clearly identified for the particular space. If locked, the key is in a break-glass box next to it (FSS Code ch. 5, 2.2.2).'],
        alm: ['Pre-discharge alarm', 'Audible and visual, started automatically (e.g. by opening the release box door). Audible throughout the space with all machinery running and distinct from other alarms.'],
        fan: ['Ventilation stop', 'Ventilation must be stopped and openings closed so the gas stays in the space. Check your ship’s cause-and-effect for whether opening the box stops fans automatically.'],
        c1: ['Control 1', 'Opens the valve of the pipe to the protected space.'],
        sv: ['Space valve', 'Marked to show which space it serves. Only the valve for the chosen space opens.'],
        c2: ['Control 2', 'Discharges the gas from its storage containers. Can only be operated after control 1.'],
        cyl: ['CO₂ cylinders', 'Stored outside the protected space. Pilot cylinders operate the cylinder valves of the main bank.'],
        sp: ['Protected space', 'Engine rooms need enough CO₂ for 40 % (or 35 % including the casing) of the gross volume; cargo spaces 30 % of the largest hold.'] } }); };

  // ---------- Figure 2: system layout ----------
  const FIG2 = () => { const D = ETO.D;
    const B = [[80, 'Engine room', 'machinery space', 'er'], [170, 'Pump room', 'cargo pump room', 'pr'], [260, 'Cargo holds', '⅓, ⅔ or all', 'ch']];
    let s =
      D.box(20, 30, 150, 50, 'Release boxes', 'one per space', 'rb') +
      SG('95,80 95,118', 'x') + D.t(103, 104, 'release', 'bs', 'start') +
      D.box(20, 120, 150, 50, 'Pilot cylinders', 'open the main bank', 'pil') +
      SG('95,170 95,228', 'x') +
      D.box(20, 230, 150, 60, 'CO₂ cylinders', 'high-pressure bank', 'cyl') +
      D.w('170,260 220,260') +
      D.box(220, 230, 130, 60, 'Manifold', 'leak pressure switch', 'man') +
      D.w('350,260 400,260') + D.w('400,80 400,260') + D.dot(400, 260);
    B.forEach(([y, lab, sub, k]) => { s += (y !== 260 ? D.dot(400, y) : '') + D.w(`400,${y} 430,${y}`) + D.box(430, y - 24, 120, 48, 'Space valve', lab.toLowerCase(), 'v' + k) + AR(`550,${y} 588,${y}`) + D.box(590, y - 26, 150, 52, lab, sub, k); });
    return ETO.fig({ id: 'layout', title: 'High-pressure CO₂ system layout (simplified – tap a part)', w: 760, h: 310, minw: 620, svg: s,
      keys: {
        pil: ['Pilot cylinders', 'Small cylinders whose gas opens the valves of the main bank. On the ship in the MAIB report, vent valves on the pilot lines prevented slow leaks from building up pressure and triggering the bank.'],
        cyl: ['CO₂ cylinders', 'Stored in a room outside the protected spaces. Crew must be able to check the quantity safely – for CO₂, hanging bars for a weighing device above each row, or other means (FSS Code as amended by MSC.339(91)).'],
        rb: ['Release boxes', 'One per protected space, at positions not likely to be cut off by a fire in the protected space, with clear operating instructions.'],
        man: ['Manifold and leak pressure switch', 'Collects gas from the cylinders. A pressure switch can alarm if cylinder valves leak into the manifold. In one MAIB case the switch was set far above the leak alarm pressure – so it could not warn before the system discharged.'],
        ver: ['Space valve – engine room', 'Marked with the space it serves. Stays closed until control 1 for that space is operated.'],
        vpr: ['Space valve – pump room', 'Marked with the space it serves.'],
        vch: ['Space valve – cargo holds', 'Marked with the space it serves.'],
        er: ['Engine room', 'Enough CO₂ for 40 % of the gross volume (excluding the upper casing) or 35 % including the casing; 85 % delivered within 2 minutes.'],
        pr: ['Pump room', 'Cargo pump rooms are protected by a fixed system as required for the ship type.'],
        ch: ['Cargo holds', 'For container and general cargo spaces the controls must allow one third, two thirds or all of the gas to be discharged according to the loading condition (MSC.339(91)).'] } }); };

  const SRC = [
    ['IMO – Resolution MSC.98(73), International Code for Fire Safety Systems (FSS Code), chapter 5 fixed gas fire-extinguishing systems', 'https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/MSCResolutions/MSC.98(73).pdf'],
    ['IMO – Resolution MSC.206(81), FSS Code amendments: positive means for control order, alarm audibility, testing, low-pressure CO₂ systems', 'https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/MSCResolutions/MSC.206(81).pdf'],
    ['IMO – Resolution MSC.339(91), FSS Code amendments: weighing means, spaces needing the alarm, ro-ro and cargo hold quantities, no CO₂ for special category spaces', 'https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/MSCResolutions/MSC.339(91).pdf'],
    ['SOLAS II-2 regulation 10 – fire-fighting (UK-hosted copy): 4.1 types of fixed systems, halon prohibited, steam, 4.3 storage rooms', 'https://assets.publishing.service.gov.uk/media/5a7f91bde5274a2e8ab4cf90/Regulation_10_-_Fire-Fighting.pdf'],
    ['IACS – UI SC132, release operation of the CO₂ system (FSS Code ch. 5, 2.1.3.2 and 2.2.2; MSC/Circ.1120) (Türk Loydu copy)', 'https://www.turkloydu.org/pdf-files/iacs-karar-ve-csr-degisimleri/iacs-es-yorumlari/UI_SC132.pdf'],
    ['UK MAIB – Report 16/2018, Eddystone and Red Eagle: unintentional CO₂ releases from leaking cylinder valves; manifold pressure switch; maintenance', 'https://assets.publishing.service.gov.uk/media/5b979251e5274a13a00c8f21/2018_-_16_-_Eddystone_and_Red_Eagle.pdf'],
    ['IMO – MSC 103/16/2 (UK and IACS): revision of MSC.1/Circ.1318 – 5-year internal inspection of control valves, hydrostatic testing of cylinders (IACS copy)', 'https://iacs.s3.af-south-1.amazonaws.com/wp-content/uploads/2022/01/02085726/msc-103-16-2-revision-of-the-guidelines-for-the-maintenance-and-inspections-of-fixed-carbon-dioxide-fir-united-kingdom-and-iacs.pdf'],
];

  const S = [
    ['overview', '🧯', 'Overview', () =>
      '<p>🧊 See the whole system in 3D, with a release step by step: ' + A('co23d.html', 'CO₂ Fire-Fighting System 3D Model') + '.</p>' +
      '<p>A fixed CO₂ system floods a closed space with carbon dioxide to put out a fire. It is very effective – and deadly: the concentration needed to put out a fire is higher than the concentration that kills people. The MAIB quotes a UK HSE report of <b>72 deaths and 145 injuries</b> from unintended CO₂ releases between 1975 and 2000, mainly in the marine industry.</p>' +
      TB(['Where', 'Typical protection'], [
        ['Machinery spaces of category A', 'Total flooding of the whole space'],
        ['Cargo pump rooms', 'Total flooding'],
        ['Cargo holds', 'Flooding of the hold (⅓, ⅔ or all of the gas by loading)'],
        ['Small spaces (paint lockers, compressor rooms)', 'Local release, no pre-discharge alarm required']]) +
      L([
        'Other fixed systems allowed for machinery spaces: high-expansion foam and pressure water-spraying (SOLAS II-2/10.4.1) – see ' + A('watermist.html', 'Water Mist Fire Protection') + '.',
        'Fire detection: ' + A('firedet.html', 'Fire Detection – Ships') + '. General alarm signals: ' + A('gapa.html', 'General Alarm &amp; Public Address') + '.']) + NOTE
    ],
    ['how', '⚙️', 'How a CO₂ system works', () =>
      FIG2() +
      L([
        'High-pressure systems store CO₂ in banks of cylinders in a CO₂ room outside the protected spaces. Pilot cylinders open the cylinder valves of the main bank when released.',
        'A manifold collects the gas and distribution pipes with marked valves lead to each protected space.',
        'Where one bank serves several spaces, the quantity need only be enough for the largest space.',
        'The CO₂ room: outside the protected spaces, used for nothing else, preferably entered from the open deck; if below deck, mechanical exhaust ventilation from the bottom of the space with at least 6 air changes per hour (SOLAS II-2/10.4.3).',
        'Low-pressure systems store liquid CO₂ in a refrigerated tank – see the low-pressure section below.']) + NOTE
    ],
    ['release', '🔓', 'Release controls & pre-discharge alarm', () =>
      FIG1() +
      L([
        'Two separate controls in a release box clearly identified for the space: one opens the pipe valve to the space, the other discharges the gas from the containers. Positive means ensure they can only be operated in that order (FSS Code ch. 5, 2.2.2 as amended).',
        'If the box is locked, its key is in a break-glass enclosure next to it.',
        'The pre-discharge alarm – audible and visual – starts automatically, e.g. when the release box door is opened, and must sound for the time needed to evacuate the space and never less than 20 s before the gas is released.',
        'Audible alarms must be heard throughout the space with all machinery running and be distinguishable from other alarms.',
        'Spaces needing the alarm: ro-ro spaces, container holds with integral reefer containers, spaces accessible by doors or hatches and other spaces where people work or have access. Conventional cargo holds and small spaces with only a local release need not have it (MSC.339(91), IACS UI SC132).',
        'Automatic release is not permitted except as permitted by the Administration (FSS Code ch. 5, 2.1.3.4).']) + NOTE
    ],
    ['stops', '🛑', 'Ventilation & other stops', () =>
      L([
        'CO₂ only works if it stays in the space: ventilation must be stopped and openings closed before release.',
        'The ship’s cause-and-effect and the operating instructions at each release position show which fans, dampers, fuel pumps or other equipment stop, and whether this happens automatically when the release box is opened or must be done by hand.',
        'Know where the remote stops are – see ' + A('esd.html', 'Emergency Shutdown – ESD') + ' for emergency stops and shutdown groups.',
        'After a release, ventilation stays stopped until the fire is confirmed out and the re-entry procedure says otherwise.']) + NOTE
    ],
    ['lowp', '❄️', 'Low-pressure CO₂ & other gas agents', () =>
      TB(['Low-pressure CO₂ (FSS Code as amended by MSC.206(81))', 'Requirement'], [
        ['Storage', 'Liquid CO₂ at 1.8–2.2 N/mm²; liquid charge not above 95 % of the vessel volume'],
        ['Refrigeration', 'Two automated, completely independent refrigerating units, solely for this purpose'],
        ['Electrical supply', 'Each electric refrigerating unit supplied from the main switchboard busbars by a separate feeder'],
        ['Cooling water', 'At least two circulating pumps (one standby), from two sea connections'],
        ['Fittings', 'Pressure gauge, high and low pressure alarms, liquid level indicator, two safety valves'],
        ['Alarms', 'Audible and visual at a central control station for low / high pressure, failure of a refrigerating unit, lowest permissible liquid level'],
        ['Discharge control', 'Where serving several spaces: automatic timer or accurate level indicators; manual regulation always possible']]) +
      L([
        'Other gas agents may be used where approved as equivalent under IMO guidelines (FSS Code ch. 5). Halon 1211, 1301, 2402 and perfluorocarbons are prohibited (SOLAS II-2/10.4.1.3).',
        'Steam is generally not permitted as a fixed fire-extinguishing medium (SOLAS II-2/10.4.1.4).',
        'CO₂ systems must not be used for special category spaces (MSC.339(91)).']) + NOTE
    ],
    ['power', '🔋', 'Power supply & alarm circuits', () =>
      L([
        'On many high-pressure systems the release works by pilot gas or pull cables – check your ship’s drawings. The ETO’s part is mainly the pre-discharge alarm, release box switches, ventilation stop circuits, leak and pressure switches and, on low-pressure systems, the refrigeration units.',
        'Low-pressure systems: each electric refrigerating unit has its own feeder from the main switchboard busbars (MSC.206(81)).',
        'No FSS Code chapter 5 clause naming the power supply of the pre-discharge alarm was found – check the ship’s drawings and class approval for how the alarm is supplied and backed up.',
        'Battery back-up: ' + A('upsguide.html', 'Battery &amp; UPS Systems') + '.']) + NOTE
    ],
    ['rules', '📜', 'Rules & circulars', () =>
      TB(['Requirement', 'Source'], [
        ['Types of fixed systems for machinery spaces; halon prohibited; steam', 'SOLAS II-2/10.4.1'],
        ['CO₂ storage rooms', 'SOLAS II-2/10.4.3'],
        ['Quantity: 30 % largest cargo space; 40 % / 35 % largest machinery space; 0.56 m³/kg', 'FSS Code ch. 5, 2.2.1'],
        ['85 % within 2 min for machinery spaces', 'FSS Code ch. 5, 2.2.1'],
        ['Ro-ro / vehicle spaces 45 %, ⅔ in 10 min; containers ⅔ in 10 min; solid bulk ⅔ in 20 min', 'MSC.339(91)'],
        ['Two controls in a release box; positive order', 'FSS Code ch. 5, 2.2.2 (MSC.206(81))'],
        ['Pre-discharge alarm ≥ 20 s, audible and visual', 'FSS Code ch. 5, 2.1.3.2 (MSC.206(81), MSC.339(91))'],
        ['Means to check quantity; weighing bars for CO₂', 'FSS Code ch. 5, 2.1.1.3 (MSC.339(91))'],
        ['Tests after installation: free air flow, alarm function', 'FSS Code ch. 5, 2.2.3 (MSC.206(81))'],
        ['Low-pressure systems', 'FSS Code ch. 5, 2.2.4 (MSC.206(81))'],
        ['Interpretation of the alarm and release rules', 'IACS UI SC132; MSC/Circ.1120'],
        ['Maintenance and inspection', 'MSC.1/Circ.1318/Rev.1; MSC.1/Circ.1432']]) + NOTE
    ],
    ['people', '⚠️', 'Safety for people', () =>
      L([
        'MAIB: above about 10 % CO₂ causes unconsciousness followed by death; at 17 % and above survival time is less than a minute. A fire-fighting concentration is far higher.',
        'Before any work on the system – release boxes, pilot lines, cylinder valves, alarm switches – follow the company procedure and the maker’s instructions to prevent an accidental release. See ' + A('safety.html', 'Electrical Safety &amp; Isolation') + '.',
        'Never re-enter a flooded space except under the company re-entry procedure, with breathing apparatus and gas testing.',
        'In both MAIB cases (Eddystone 2016, Red Eagle 2017), leaking cylinder valves released gas into the CO₂ room with the engine room valve still closed – the CO₂ room itself can become deadly.',
        'Treat any CO₂ alarm as real until proven otherwise.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'Where each release box is, which space it serves, and what its door switch and the release do (alarm, fan stops, other stops).',
        'How the pre-discharge alarm is supplied, how it is tested safely and how it sounds compared with other alarms.',
        'Where the manifold leak pressure switch is, what it is set to, and where it alarms.',
        'On low-pressure systems: the refrigeration units, their feeders and alarms.',
        'That a fault on the release box switches or alarm can make the system unsafe – report it and record it.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & tests', () =>
      TB(['Check', 'Notes'], [
        ['Monthly visual inspection', 'Operating instructions and indication of the space served, at least every 30 days (MSC.1/Circ.1318/Rev.1, from search results)'],
        ['Pre-discharge alarms', 'Functional test – audible and visual, in each space, with the safe test method in the maker’s procedure'],
        ['Release box door switches', 'Start the alarm and any automatic stops as shown in the cause-and-effect'],
        ['Manifold leak pressure switch', 'Set point as the system drawing; MAIB found switches set far too high'],
        ['CO₂ quantity', 'By weighing or level indicator, as the guidelines and maker say'],
        ['Control valves', 'Internal inspection of all control valves at least every 5 years (MSC.1/Circ.1432)'],
        ['Cylinders', 'Hydrostatic testing of high-pressure cylinders – MSC 103/16/2 proposed before the 20-year anniversary and every 10 years after; check MSC.1/Circ.1318/Rev.1 and the flag’s position'],
        ['Low-pressure plant', 'Refrigeration units, pressure and level alarms']]) +
      L(['Service by an approved service supplier. Plan the jobs in the PMS – see ' + A('maintenance.html', 'Preventive Maintenance &amp; Spares') + '.']) + NOTE
    ],
    ['trouble', '🧰', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely causes', 'Check'], [
        ['Pre-discharge alarm does not sound when the box is opened', 'Door switch, cable, alarm supply, sounder', 'Switch contact, supply, sounder – report as a safety defect'],
        ['Alarm sounds in the wrong space', 'Wiring or programming error', 'Wiring against the drawing; cause-and-effect'],
        ['Manifold leak alarm', 'Cylinder valve leaking into the manifold', 'Treat as a possible release – follow the company procedure, do not enter the CO₂ room without precautions'],
        ['Leak alarm never seen, even in tests', 'Pressure switch set wrongly or failed', 'Set point and function against the system drawing'],
        ['Fans keep running when the box is opened', 'Stop circuit, relay, wrong mode', 'Fan stop relay and wiring as per cause-and-effect'],
        ['Low-pressure system alarm', 'Refrigeration unit failure, pressure or level out of range', 'Unit supply and starter, cooling water, level']]) +
      L(['General method: ' + A('troubleshoot.html', 'Troubleshooting Assistant') + '.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>IMO resolutions, interpretations, investigation reports and guidelines used to check the facts on this page. Links open in a new tab; pages can move or change.</p>' + sourceList(SRC)
    ]
  ];
  ETO.page({
    title: 'Fixed CO₂ Fire-Extinguishing (Guide)', icon: '🧯', accent: '#dc2626',
    subtitle: 'Fixed CO₂ and gas fire-extinguishing systems for the ETO: how the system works, the two-control release and pre-discharge alarm, ventilation stops, low-pressure CO₂, power and alarm circuits, the FSS Code rules, safety for people, maintenance and troubleshooting.',
    refs: ['FSS Code ch. 5', 'SOLAS II-2/10', 'MSC.1/Circ.1318'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
