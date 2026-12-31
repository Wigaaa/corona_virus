(function () {
  const { stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const NOTE = '<p>Summary for orientation only. The ship’s approved drawings, the flag State and class rules, the type approval and the maker’s manuals always govern. Water mist systems differ widely between makers.</p>';
  const SG = (pts, p) => `<polyline class="ar dash" data-p="${p}" points="${pts}" marker-end="url(#ah)"/>`;
  const AR = (pts, p) => `<polyline class="ar" data-p="${p}" points="${pts}" marker-end="url(#ah)"/>`;

  // ---------- Figure 1: local application release ----------
  const FIG1 = () => { const D = ETO.D;
    const s =
      D.box(20, 30, 170, 56, 'Fire detectors', 'in the protected area', 'det', 'd') +
      SG('190,58 288,58', 'd') +
      D.box(290, 30, 170, 56, 'Control panel', 'auto or manual release', 'ctl', 'd') +
      D.box(570, 30, 170, 56, 'Manual release', 'ECR / bridge / local', 'man', 'm') +
      SG('570,58 462,58', 'm') +
      SG('330,86 330,118 105,118 105,148', 'c') + SG('375,86 375,148', 'c') + SG('430,86 430,118 655,118 655,148', 'a') +
      D.box(20, 150, 170, 56, 'Section valve', 'opens for that area', 'sv', 'c') +
      D.box(290, 150, 170, 56, 'Pump unit', 'starts', 'pmp', 'c') +
      D.box(570, 150, 170, 56, 'Alarm', 'space + manned stations', 'alm', 'a') +
      AR('290,178 192,178', 'w') + D.t(240, 170, 'water', 'bs') +
      AR('105,206 105,250', 'w') +
      D.box(20, 252, 170, 50, 'Nozzles', 'mist on that area only', 'noz', 'w');
    return ETO.fig({ id: 'release', title: 'Local application water mist – detect, release, discharge (simplified)', w: 760, h: 320, minw: 620, svg: s,
      steps: [
        { t: 'Detect', d: 'Fire detectors covering one protected area – for example a generator engine – see a fire and signal the control panel.', live: ['d'] },
        { t: 'Release', d: 'In a periodically unattended machinery space the system releases automatically; in a manned space a manual release is enough (SOLAS II-2/10.5.6.2). The panel opens the section valve for that area, starts the pump and sounds the alarm in the space and at continuously manned stations, naming the system activated.', live: ['d', 'm', 'c', 'a'] },
        { t: 'Discharge', d: 'Water mist sprays on the protected area only. The engine keeps running and the crew need not leave or seal the space – the system must work without engine shutdown, evacuation or sealing (SOLAS II-2/10.5.6.3).', live: ['d', 'm', 'c', 'a', 'w'] }],
      keys: {
        det: ['Fire detectors', 'Detect the fire in each protected area. The local application alarm is in addition to – not instead of – the ship’s fire detection and alarm system.'],
        ctl: ['Control panel', 'Receives the detector signals and the manual release, opens the right section valve, starts the pump and gives the alarms.'],
        man: ['Manual release', 'Required on all ships with the system; continuously manned machinery spaces need only manual release. Know where each release point is.'],
        sv: ['Section valve', 'One per protected area, opened by the control panel. Only the valve for the area on fire opens.'],
        pmp: ['Pump unit', 'Pumps for local application systems are located outside the protected areas (not necessarily outside the space) – from search results on MSC.1/Circ.1387.'],
        alm: ['Alarm', 'Visual and distinct audible alarm in the protected space and at continuously manned stations, indicating the specific system activated (SOLAS II-2/10.5.6.4).'],
        noz: ['Nozzles', 'Aimed at the fire hazard area. Nozzle direction is part of the type approval – extra tests are needed if nozzles do not point straight down (MSC/Circ.1082).'] } }); };

  // ---------- Figure 2: system layout ----------
  const FIG2 = () => { const D = ETO.D;
    const B = [[70, 'Section valve', 'area 1', 'v1', 'Main engine / DGs', 'fire hazard portions', 'a1'], [170, 'Section valve', 'area 2', 'v2', 'Boiler front', 'burner area', 'a2'], [270, 'Section valve', 'area 3', 'v3', 'FO purifiers', 'heated fuel oil', 'a3']];
    let s =
      D.box(20, 40, 150, 56, 'Fresh water tank', 'water supply', 'tank') +
      AR('95,96 95,140') +
      D.box(20, 142, 150, 56, 'Pump unit', 'outside protected areas', 'pu') +
      D.w('95,250 95,198') + D.t(103, 228, 'power', 'bs', 'start') + D.box(20, 250, 150, 50, 'Switchboard', 'pump supply', 'msb') +
      D.w('170,170 260,170') + D.w('260,70 260,270') + D.dot(260, 170);
    B.forEach(([y, l1, s1, k1, l2, s2, k2]) => { s += (y !== 170 ? D.dot(260, y) : '') + D.w(`260,${y} 300,${y}`) + D.box(300, y - 24, 130, 48, l1, s1, k1) + AR(`430,${y} 518,${y}`) + D.box(520, y - 26, 220, 52, l2, s2, k2); });
    return ETO.fig({ id: 'layout', title: 'Local application system layout (simplified – tap a part)', w: 760, h: 320, minw: 620, svg: s,
      keys: {
        tank: ['Fresh water tank', 'The system’s water supply. Water quality matters – inspection guidelines ask for it to be checked against the maker’s requirements.'],
        pu: ['Pump unit', 'High-pressure pump(s) and controls. Local application systems need not have the spare pump required of total-flooding systems (from search results).'],
        msb: ['Pump supply', 'From search results on MSC.1/Circ.1387: systems needing external power need only be supplied from the main power source. Check the ship’s drawings for the actual feed.'],
        v1: ['Section valve – area 1', 'Opens only for its own area.'],
        v2: ['Section valve – area 2', 'Opens only for its own area.'],
        v3: ['Section valve – area 3', 'Opens only for its own area.'],
        a1: ['Engines', 'SOLAS II-2/10.5.6.3.1: fire hazard portions of internal combustion machinery for main propulsion and power generation.'],
        a2: ['Boiler fronts', 'SOLAS II-2/10.5.6.3.2.'],
        a3: ['Purifiers for heated fuel oil', 'SOLAS II-2/10.5.6.3.4. Incinerators (10.5.6.3.3) are protected too where fitted.'] } }); };

  const SRC = [
    ['SOLAS II-2 regulation 10 – fire-fighting (UK-hosted copy): 4.1 fixed systems, 5.6 fixed local application fire-fighting systems', 'https://assets.publishing.service.gov.uk/media/5a7f91bde5274a2e8ab4cf90/Regulation_10_-_Fire-Fighting.pdf'],
    ['UK MCA – MSN 1900 (M), The Merchant Shipping (Fire Protection) Regulations 2023, Annex B: paragraphs 3.28–3.32 local application systems (MSC/Circ.913)', 'https://assets.publishing.service.gov.uk/government/uploads/system/uploads/attachment_data/file/1091125/Annex_B-_MSN_1900.pdf'],
    ['IMO – MSC/Circ.1082, unified interpretations of MSC/Circ.913 (activation must not need engine shutdown, closing fuel valves, evacuation or sealing) (Traficom copy)', 'https://www.traficom.fi/files/media/regulation/22661-MSC_1-Circ_1082_-_tulkinta_fixed_water-based_local_application_fire-fighting_systems.pdf'],
    ['IMO – MSC.1/Circ.1387, revised guidelines for fixed water-based local application systems: 20 min supply, IPX4 in protected space, main power source, pumps outside protected areas (from search results)', 'https://puc.overheid.nl/nsi/doc/PUC_721804_14/1/'],
    ['UK MCA – MGN 368, amendments to MSC/Circ.1165 (equivalent water-based systems for machinery spaces and cargo pump-rooms)', 'https://assets.publishing.service.gov.uk/media/5a815726e5274a2e8ab5375c/MGN_368.pdf'],
    ['IMO – Resolution A.800(19), sprinkler systems equivalent to SOLAS II-2/12 (water mist in accommodation)', 'https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/AssemblyDocuments/A.800(19).pdf'],
    ['Lloyd’s Register – class news on MSC.1/Circ.1516 amendments to MSC.1/Circ.1432: quarterly water quality checks; local engine-room systems need their own test plan (from search results)', 'https://www.lr.org/en/class-news-resources/20-16'],
    ['US Coast Guard – Marine Safety Center guidelines for watermist fire suppression systems, PRG E1-03 (from search results)', 'https://www.dco.uscg.mil/Portals/9/MSC/PRG/PRG.E1-03.2017.02.16.Watermist_Fire_Suppression_Systems.pdf']];

  const S = [
    ['overview', '💧', 'Overview', () =>
      '<p>Water mist systems fight fire with a spray of very fine water droplets. On ships you meet them mainly as <b>local application</b> systems in engine rooms – protecting engines, boiler fronts and purifiers – and also as total-flooding systems and as sprinkler-equivalent systems in accommodation.</p>' +
      TB(['Type', 'Where', 'Approval guideline'], [
        ['Local application', 'Fire hazard areas in category A machinery spaces', 'MSC/Circ.913, revised by MSC.1/Circ.1387'],
        ['Total flooding (equivalent water-based)', 'Whole machinery spaces and cargo pump-rooms', 'MSC/Circ.1165 (amended)'],
        ['Sprinkler-equivalent water mist', 'Accommodation and service spaces', 'Resolution A.800(19)']]) +
      L([
        'Fire detection is covered in ' + A('firedet.html', 'Fire Detection – Ships') + '; offshore fire and gas systems in ' + A('firegas.html', 'Fire &amp; Gas Systems – Offshore') + '.',
        'Purifier rooms: ' + A('fuelpurifier.html', 'Fuel Oil System &amp; Purifiers') + '. Scavenge fires: ' + A('metrouble.html', 'Engine Troubleshooting') + '.']) + NOTE
    ],
    ['local', '🎯', 'Local application in machinery spaces', () =>
      FIG1() +
      L([
        'SOLAS II-2/10.5.6 applies to passenger ships of 500 GT and above and cargo ships of 2,000 GT and above.',
        'Category A machinery spaces above 500 m³ must have, in addition to the main fixed fire-extinguishing system, an approved fixed water-based or equivalent local application system.',
        'It protects, without engine shutdown, evacuation or sealing the space: the fire hazard portions of internal combustion machinery for main propulsion and power generation, boiler fronts, the fire hazard portions of incinerators and purifiers for heated fuel oil.',
        'Periodically unattended (UMS) spaces need automatic and manual release; continuously manned spaces need only manual release.',
        'Activation must give a visual and distinct audible alarm in the protected space and at continuously manned stations, naming the system activated – in addition to the ship’s fire detection alarms.',
        'IMO interpretation (MSC/Circ.1082): activation should not require engine shutdown, closing fuel tank valves, evacuation or sealing, since these would lose power or manoeuvrability.']) + NOTE
    ],
    ['total', '🌫️', 'Total flooding & accommodation systems', () =>
      L([
        'SOLAS allows a fixed pressure water-spraying system as the main fixed fire-extinguishing system in machinery spaces; water mist systems are approved as equivalent under MSC/Circ.1165 and its amendments (UK: MGN 368).',
        'In accommodation and service spaces, water mist systems are approved as equivalent to sprinklers under Resolution A.800(19).',
        'Sprinkler-type mist systems use closed heads that open individually with heat; local application systems normally use open nozzles released by the detection system (from search results, Lloyd’s Register).',
        'Total-flooding systems have their own rules on pumps and redundancy; the ship’s system manual gives the details.']) + NOTE
    ],
    ['parts', '🔧', 'Components', () =>
      FIG2() +
      TB(['Part', 'What it does', 'ETO interest'], [
        ['Water tank', 'Supply of fresh water', 'Level switch, water quality'],
        ['Pump unit', 'High-pressure pump(s)', 'Motor starter, supply, pressure switches'],
        ['Section valves', 'One per protected area', 'Actuators, cables, position feedback'],
        ['Nozzles', 'Make the mist', 'Blocked nozzles stop the system working'],
        ['Control panel', 'Detection input, release, alarms', 'Supply, fault indication, release logic'],
        ['Release points', 'Manual release in ECR / bridge / local', 'Location, labelling, protection against accidental use']]) +
      L(['Components in the protected space need at least IPX4 (from search results on MSC.1/Circ.1387; IMO interpretation MSC/Circ.1082 says this applies only to components in the protected space).']) + NOTE
    ],
    ['logic', '🔁', 'Detection & release logic', () =>
      L([
        'Each protected area has its own detection and its own section valve, so only the area with the fire is sprayed.',
        'In a periodically unattended space the system must release automatically; in a manned space manual release is enough. If your panel has an auto / manual or blocking switch, know what each position does and the procedure for using and restoring it.',
        'A release opens the section valve, starts the pump and gives the alarm in the space and at continuously manned stations.',
        'The SOLAS aim is that the engine keeps running – activation should not require engine shutdown (MSC/Circ.1082).']) + NOTE
    ],
    ['power', '🔋', 'Power supply & emergency power', () =>
      L([
        'From search results on MSC.1/Circ.1387: local application systems needing external power need only be supplied by the main power source; the US Coast Guard guidance says the same.',
        'The system should be ready for immediate use and able to supply water continuously for at least 20 minutes (MSC.1/Circ.1387, from search results).',
        'Check the ship’s drawings for where the pump motor and the control panel are actually fed from, and whether the panel has battery back-up.',
        'After a blackout, check the panel restarted without faults and is back in the correct mode.']) + NOTE
    ],
    ['rules', '📜', 'Rules & circulars', () =>
      TB(['Requirement', 'Source'], [
        ['Applicability: passenger ships ≥ 500 GT, cargo ships ≥ 2,000 GT', 'SOLAS II-2/10.5.6.1'],
        ['Category A machinery spaces above 500 m³: local application in addition to the main fixed system', 'SOLAS II-2/10.5.6.2'],
        ['Automatic + manual release (UMS); manual only (manned)', 'SOLAS II-2/10.5.6.2'],
        ['Areas protected; no engine shutdown, evacuation or sealing', 'SOLAS II-2/10.5.6.3'],
        ['Alarm in the space and at continuously manned stations', 'SOLAS II-2/10.5.6.4'],
        ['UK text for older ships', 'MSN 1900 Annex B 3.28–3.32'],
        ['Approval guidelines – local application', 'MSC/Circ.913 → MSC.1/Circ.1387; interpretations MSC/Circ.1082'],
        ['Approval guidelines – machinery space total flooding', 'MSC/Circ.1165 (amended; UK MGN 368)'],
        ['Approval guidelines – accommodation', 'Resolution A.800(19)'],
        ['Maintenance and inspection', 'MSC.1/Circ.1432 as amended by MSC.1/Circ.1516']]) +
      L(['Systems approved under MSC/Circ.913 may stay in service as long as they are serviceable (from search results).']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'Which areas are protected and where each section valve, release point and the panel are.',
        'How the panel modes work (auto / manual / blocked) and the procedure for blocking and restoring.',
        'How the pump and panel are supplied, and what happens in a blackout.',
        'How to test a section without spraying the engine – using the test arrangements the maker provides.',
        'That a false release sprays water on a running engine and its electrics – IPX4 equipment is designed for it, but check terminal boxes and sensors after any release.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & tests', () =>
      TB(['Check', 'Notes'], [
        ['Section valve operation', 'Using the test valves / test arrangements for each section (MSC.1/Circ.1432 as amended, from search results)'],
        ['Visual inspection', 'All accessible components – nozzles, pipes, valves, cables'],
        ['Water quality', 'Header tank and pump unit, against the maker’s guidelines – quarterly per the amended guidelines (Lloyd’s Register, from search results)'],
        ['Pump unit', 'Start test, pressure, starter, insulation of the motor'],
        ['Detectors and release logic', 'Test each area’s detection and the signal to the panel'],
        ['Alarms', 'In the space and at manned stations, naming the system'],
        ['Mode switch', 'Back in the right mode after any work']]) +
      L(['Lloyd’s Register notes that sprinkler-type in-service tests do not normally cover local engine-room mist systems, so they need their own plan in the PMS – see ' + A('maintenance.html', 'Preventive Maintenance &amp; Spares') + '. Consult the maker for tests and spares.']) + NOTE
    ],
    ['trouble', '🧰', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely causes', 'Check'], [
        ['Pump does not start on test', 'Supply, breaker, starter, overload, control signal', 'Supply at the starter; control signal from the panel'],
        ['Section valve does not open', 'Actuator (e.g. solenoid coil), cable, panel output, valve stuck', 'Voltage at the actuator, coil resistance, valve feedback'],
        ['Low pressure alarm', 'Leak, blocked filter, pump wear, valve open', 'Pipework, filter, pump pressure'],
        ['Unwanted release', 'Detector fault or contamination, wiring fault, wrong mode', 'Detector, cable insulation, panel event log'],
        ['Panel fault', 'Supply, earth fault, open circuit on a monitored line', 'Supply, insulation, end-of-line devices']]) +
      L(['General method: ' + A('troubleshoot.html', 'Troubleshooting Assistant') + '.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>Regulations, IMO circulars and guidance used to check the facts on this page. Links open in a new tab; pages can move or change.</p>' + sourceList(SRC)
    ]
  ];
  ETO.page({
    title: 'Water Mist Fire Protection (Guide)', icon: '💧', accent: '#dc2626',
    subtitle: 'Water mist for the ETO: SOLAS II-2/10.5.6 local application systems in machinery spaces, total-flooding and accommodation systems, components, detection and release logic, power supply, rules and circulars, maintenance and troubleshooting.',
    refs: ['SOLAS II-2/10.5.6', 'MSC.1/Circ.1387', 'MSC/Circ.1165'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
