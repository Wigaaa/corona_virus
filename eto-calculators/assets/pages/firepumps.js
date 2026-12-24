(function () {
  const { stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const NOTE = '<p>Summary for orientation only. The ship’s approved drawings, the flag State and class rules and the maker’s manuals always govern. Never leave a fire pump or the emergency fire pump out of service without permission and an alternative arranged.</p>';
  const SG = (pts, p) => `<polyline class="ar dash" data-p="${p}" points="${pts}" marker-end="url(#ah)"/>`;
  const AR = (pts, p) => `<polyline class="ar" data-p="${p}" points="${pts}" marker-end="url(#ah)"/>`;

  // ---------- Figure 1: fire main layout ----------
  const FIG1 = () => { const D = ETO.D;
    const s =
      `<path class="hull" fill="none" d="M20 150H330V300H20Z"/>` + D.t(28, 318, 'machinery space (category A)', 'bs', 'start') +
      `<path class="hull" fill="none" d="M560 150H740V300H560Z"/>` + D.t(732, 318, 'emergency fire pump space', 'bs', 'end') +
      D.box(40, 172, 120, 50, 'Fire pump 1', 'main', 'mp1') +
      D.box(190, 172, 120, 50, 'Fire pump 2', 'main', 'mp2') +
      D.box(40, 248, 270, 40, 'Sea chest', 'suction for the main fire pumps', 'sc') +
      D.w('100,248 100,222') + D.w('250,248 250,222') +
      D.w('100,172 100,150 100,70') + D.w('250,172 250,70') + D.dot(250, 70) +
      D.box(360, 46, 110, 48, 'Isolating valve', 'outside MS', 'iv') +
      D.w('100,70 360,70') + D.w('470,70 650,70') + D.dot(650, 70) +
      D.box(580, 172, 140, 50, 'Emergency', 'fire pump', 'efp') +
      D.box(580, 248, 140, 40, 'Own sea inlet', 'outside MS', 'esc') + D.w('650,248 650,222') +
      D.w('650,172 650,70') +
      D.w('520,70 520,30 700,30') + AR('700,30 738,30') + D.dot(520, 70) + D.t(700, 22, 'fire main to hydrants', 'bs', 'end') +
      D.box(380, 220, 140, 50, 'Remote start', 'bridge / fire control', 'rs') +
      SG('380,245 340,245 340,197 312,197', 'x');
    return ETO.fig({ id: 'main', title: 'Fire pumps and fire main (simplified – tap a part)', w: 760, h: 330, minw: 620, svg: s,
      keys: {
        mp1: ['Main fire pump', 'Independently driven. Cargo ships of 1,000 GT and upwards need at least two; passenger ships of 4,000 GT and upwards at least three (SOLAS II-2/10.2.2.2). Each pump at least 25 m³/h and able to deliver the two required jets.'],
        mp2: ['Main fire pump', 'Sanitary, ballast, bilge or general service pumps may be accepted as fire pumps if they are not normally used for pumping oil (SOLAS II-2/10.2.2.1).'],
        sc: ['Sea chest', 'Sea connections and power sources arranged so a fire in one compartment does not put all fire pumps out of action – otherwise an emergency fire pump is required (SOLAS II-2/10.2.2.3.1).'],
        iv: ['Isolating valve', 'Separates the machinery-space section of the fire main, in an easily accessible and tenable position outside the machinery spaces. With it shut, all other hydrants can still be supplied by another fire pump or the emergency fire pump (SOLAS II-2/10.2.1.4.1).'],
        efp: ['Emergency fire pump', 'Fixed, independently driven and power-operated (FSS Code ch. 12). Its space must not adjoin category A machinery spaces or the main fire pump space unless insulated as for a control station, with no direct access from the machinery space.'],
        esc: ['Own sea inlet', 'The emergency fire pump, its sea inlet, suction and delivery pipes and isolating valves are outside the machinery space (SOLAS II-2/10.2.1.4.1). The suction must stay submerged in the lightest seagoing condition (MSC.1/Circ.1388).'],
        rs: ['Remote start', 'Cargo ships with a periodically unattended machinery space or one person on watch: immediate water from the fire main, by remote start of a main fire pump from the bridge and the fire control station, if any, or by keeping the fire main pressurised (SOLAS II-2/10.2.1.2.2.2).'] } }); };

  // ---------- Figure 2: emergency fire pump supply ----------
  const FIG2 = () => { const D = ETO.D;
    const s =
      D.bus(40, 360, 70, 'm', 'Main switchboard (MSB)') +
      D.brk(130, 70, 130, 'b1', 'g', 'm') + D.gen(130, 150, 'Main gen.', 'mg', 'm') +
      D.hbrk(360, 440, 70, 'ic', 'ic', 'm') + D.t(400, 100, 'interconnector', 'bs') +
      D.bus(440, 740, 70, 'e', 'Emergency switchboard (ESB)') +
      D.brk(500, 70, 130, 'eb', 'eg', 'eg') + D.gen(500, 150, 'EG', 'egen', 'eg') +
      D.brk(660, 70, 130, 'pb', 'pf', 'e') +
      D.box(600, 130, 120, 46, 'Starter', 'local / remote start', 'st', 'p') +
      D.w('660,176 660,206', 'p') + D.mot(660, 222, '', 'm1', 'p') + D.w('660,238 660,258', 'p') +
      D.box(580, 258, 160, 40, 'Emergency fire pump', 'to the fire main', 'pp', 'p');
    return ETO.fig({ id: 'supply', title: 'Electric emergency fire pump – supply after a blackout (simplified single-line)', w: 760, h: 310, minw: 620, svg: s,
      steps: [
        { t: 'Normal', d: 'The main generators supply the MSB and the ESB is fed through the interconnector. The emergency fire pump is on stand-by.', live: ['m', 'e'], open: ['eg'] },
        { t: 'Blackout', d: 'The main source fails – for example a fire in the machinery space. The interconnector is disconnected at the ESB.', live: [], open: ['g', 'ic', 'eg'] },
        { t: 'Emergency generator', d: 'The emergency generator starts and is connected to the ESB – automatically within 45 s where arranged to start automatically. See the SOLAS Electrical Rules guide.', live: ['eg', 'e'], open: ['g', 'ic'] },
        { t: 'Pump started', d: 'The emergency fire pump is started from its local or remote position and delivers water to the fire main, with the machinery-space isolating valve shut.', live: ['eg', 'e', 'p'], open: ['g', 'ic'] }],
      keys: {
        mg: ['Main generators', 'In the machinery space – the reason an electric emergency fire pump must not depend on them.'],
        ic: ['Interconnector', 'Feeds the ESB from the MSB in normal service and is disconnected at the ESB when the main source fails.'],
        egen: ['Emergency generator', 'Outside the machinery casings. Where the emergency fire pump depends on it, the pump is one of the services it must supply – 18 h on cargo ships, 36 h on passenger ships (SOLAS II-1/42 and 43).'],
        st: ['Starter', 'Start and stop locally and from the remote position(s) shown on the drawings. See the Motor Starters guide for DOL and star-delta circuits.'],
        m1: ['Motor', 'Supplied from the ESB. Cables to fire pumps that pass through high fire-risk areas must be fire resistant – see the SOLAS Electrical Rules guide.'],
        pp: ['Emergency fire pump', 'At least 40 % of the total required fire pump capacity and not less than 25 m³/h (15 m³/h for cargo ships under 2,000 GT), with hydrant pressure as SOLAS requires (FSS Code ch. 12).'] } }); };

  const SRC = [
    ['SOLAS II-2 regulation 10 – fire-fighting (UK-hosted copy): 2 water supply systems, fire mains, hydrants, fire pumps, emergency fire pump space', 'https://assets.publishing.service.gov.uk/media/5a7f91bde5274a2e8ab4cf90/Regulation_10_-_Fire-Fighting.pdf'],
    ['IMO – Resolution MSC.98(73), International Code for Fire Safety Systems (FSS Code), chapter 12 fixed emergency fire pumps', 'https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/MSCResolutions/MSC.98(73).pdf'],
    ['IMO – MSC.1/Circ.1388, unified interpretation of FSS Code chapter 12: suction submergence, NPSH, capacity test (Traficom copy)', 'https://www.traficom.fi/files/media/regulation/22543-MSC_1-Circ_1388_-_Tulkinta_FSS_Code_Ch_12.pdf'],
    ['IMO – MSC.1/Circ.1550, unified interpretations on fire pumps for ships with five or more tiers of containers on deck (Traficom copy)', 'https://www.traficom.fi/files/media/regulation/24352-MSC_1-Circ_1550_-_Fire_Pumps_SOLAS_II-2_10_and_19_FSS_Code_.pdf']];

  const S = [
    ['overview', '🚒', 'Overview', () =>
      '<p>The fire pumps feed the fire main, the hydrants and hoses and, on many ships, fixed water-based systems. If a fire in one compartment could put all the main fire pumps out of action, the ship must also have an <b>emergency fire pump</b> with its own power source and sea connection outside that space.</p>' +
      FIG1() +
      L([
        'General pump types, motors, starters and auto-changeover: ' + A('pumps.html', 'Pumps') + ' and ' + A('starters.html', 'Motor Starters') + '.',
        'Emergency supply and the 18 h / 36 h rules: ' + A('solasel.html', 'SOLAS Electrical Rules') + '.',
        'Fixed fire-fighting systems: ' + A('watermist.html', 'Water Mist Fire Protection') + ' and ' + A('co2fixed.html', 'Fixed CO₂ Fire-Extinguishing') + '.']) + NOTE
    ],
    ['main', '💧', 'Main fire pumps', () =>
      TB(['Ship', 'Minimum number of independently driven fire pumps (SOLAS II-2/10.2.2.2)'], [
        ['Passenger ship, 4,000 GT and upwards', 'Three'],
        ['Passenger ship, under 4,000 GT', 'Two'],
        ['Cargo ship, 1,000 GT and upwards', 'Two'],
        ['Cargo ship, under 1,000 GT', 'Two power-driven pumps, one independently driven']]) +
      L([
        'Each required pump: at least 80 % of the total required capacity divided by the minimum number of pumps, and not less than 25 m³/h; each must deliver at least the two required jets (SOLAS II-2/10.2.2.4.2).',
        'Cargo ships: total capacity need not exceed 180 m³/h (SOLAS II-2/10.2.2.4.1.2).',
        'Minimum hydrant pressure with two pumps delivering: cargo ships 0.27 N/mm² (6,000 GT and upwards) or 0.25 N/mm²; passenger ships 0.40 N/mm² (4,000 GT and upwards) or 0.30 N/mm² (SOLAS II-2/10.2.1.6).',
        'Sanitary, ballast, bilge or general service pumps may serve as fire pumps if not normally used for oil; with occasional oil duty, suitable change-over arrangements are needed.',
        'Container ships with five or more tiers on deck: capacity also depends on how the mobile water monitors are supplied (MSC.1/Circ.1550).']) + NOTE
    ],
    ['emergency', '🆘', 'Emergency fire pump', () =>
      TB(['Item', 'Requirement'], [
        ['Type', 'Fixed, independently driven, power-operated (FSS Code ch. 12, 2.1)'],
        ['Capacity', 'At least 40 % of the total required fire pump capacity; not less than 25 m³/h (cargo ships of 2,000 GT and upwards, passenger ships under 1,000 GT) or 15 m³/h (cargo ships under 2,000 GT)'],
        ['Pressure', 'At that capacity, hydrant pressure not less than the SOLAS minimum'],
        ['Suction', 'Suction head and NPSH good under list, trim, roll and pitch; inlet submerged in the lightest seagoing condition and NPSH available greater than required (MSC.1/Circ.1388)'],
        ['Location', 'Space not contiguous to category A machinery spaces or the main fire pump space, unless the common bulkhead is insulated as for a control station'],
        ['Access', 'No direct access from the machinery space; otherwise an airlock or a remotely operated watertight door, with a second means of access'],
        ['Ventilation', 'Arranged so that smoke from a machinery space fire is not drawn into the space'],
        ['Container ships, 5+ tiers', 'Emergency fire pump capacity need not exceed 72 m³/h (MSC.1/Circ.1550)']]) +
      L(['The emergency fire pump may be electric, fed from the emergency switchboard, or diesel driven – check the ship’s drawings.']) + `<p>🧊 The board that feeds it, in 3D: ${A('esb3d.html', 'Emergency Switchboard 3D Model')}.</p>` + NOTE
    ],
    ['firemain', '🔧', 'Fire main & valves', () =>
      L([
        'Fire main diameter enough for two pumps running together; on cargo ships enough for 140 m³/h (SOLAS II-2/10.2.1.3).',
        'Isolating valves separate the machinery-space section of the fire main; they are outside the machinery spaces in an easily accessible and tenable position (SOLAS II-2/10.2.1.4.1).',
        'With them shut, all other hydrants must be supplied by another fire pump or the emergency fire pump.',
        'A valve at each hydrant lets a hose be removed with the pumps running.',
        'Relief valves where the pumps can exceed the design pressure of pipes, hydrants and hoses.',
        'Tankers: isolation valves at the poop front and on the tank deck at intervals of not more than 40 m.',
        'Open deck branches used for other purposes have isolation valves; drainage and freezing protection required.',
        'Ships of 500 GT and upwards carry an international shore connection usable on either side.']) + NOTE
    ],
    ['supply', '⚡', 'Electrical supply', () =>
      FIG2() +
      L([
        'Electric main fire pumps are usually supplied from the main switchboard – check the drawings. Their sources of power must not all be lost by a fire in one compartment where no emergency fire pump is fitted (SOLAS II-2/10.2.2.3.1).',
        'An electric emergency fire pump is supplied from the emergency switchboard. Where it depends on the emergency generator, it is one of the services the emergency source must supply: 18 h on cargo ships, 36 h on passenger ships – see ' + A('solasel.html', 'SOLAS Electrical Rules') + '.',
        'Cables: fire-resistant where fire pump cables pass through high fire-risk areas – also in the SOLAS Electrical Rules guide.',
        'Starters and control circuits: ' + A('starters.html', 'Motor Starters') + '. Protection settings: follow the approved drawings and class – do not change them on board.']) + NOTE
    ],
    ['diesel', '🛢️', 'Diesel-driven pumps', () =>
      TB(['Item', 'FSS Code ch. 12, 2.2.2'], [
        ['Cold start', 'Readily started by hand cranking in its cold condition down to 0 °C; if impracticable or colder conditions are expected, heating arrangements acceptable to the Administration'],
        ['Other starting means', 'Where hand starting is impracticable: at least six starts within 30 min and at least two within the first 10 min'],
        ['Fuel', 'Service tank for at least 3 h at full load; reserves outside the category A machinery space for a further 15 h']]) +
      L([
        'Where starting is electric, the ETO looks after the starting batteries, charger and start circuit – see ' + A('upsguide.html', 'Battery &amp; UPS Systems') + '.',
        'Engine faults: ' + A('dieselgen.html', 'Diesel Generators') + ' (engine control and safeties).']) + NOTE
    ],
    ['start', '📡', 'Remote & automatic starting', () =>
      `<p>🧊 The small pump that keeps the fire main under pressure, cut open: ${A('jockeypump3d.html', 'Jockey Pump 3D Model')}.</p>` +
      TB(['Ship', 'Ready availability of water (SOLAS II-2/10.2.1.2)'], [
        ['Passenger ship, 1,000 GT and upwards', 'One effective jet immediately available from any interior hydrant, with automatic start of one required fire pump'],
        ['Passenger ship, under 1,000 GT', 'Automatic start, or remote start from the bridge, of at least one fire pump; bottom valve kept open if it cannot be opened from the remote position'],
        ['Cargo ship, periodically unattended machinery space or one person on watch', 'Immediate water at suitable pressure: remote start of a main fire pump from the bridge and fire control station, if any, or permanent pressurisation by a main fire pump (may be waived under 1,600 GT)'],
        ['Other cargo ships', 'To the satisfaction of the Administration']]) +
      L([
        'Know every start station, what it starts and what indication (running, pressure) it shows.',
        'UMS operation: ' + A('ums.html', 'Unmanned Machinery Space – UMS') + '.',
        'Fire detection and the fire control station: ' + A('firedet.html', 'Fire Detection – Ships') + '.']) + NOTE
    ],
    ['rules', '📜', 'Rules & interpretations', () =>
      TB(['Requirement', 'Source'], [
        ['Fire mains, hydrants, pressures, isolating valves', 'SOLAS II-2/10.2.1'],
        ['Number, arrangement and capacity of fire pumps', 'SOLAS II-2/10.2.2'],
        ['Emergency fire pump space, access, ventilation', 'SOLAS II-2/10.2.2.3.2'],
        ['Emergency fire pump capacity, diesel starting, fuel', 'FSS Code ch. 12'],
        ['Suction submergence, NPSH, capacity test', 'MSC.1/Circ.1388 (ships built on or after 1 Jan 2012)'],
        ['Container ships with 5+ tiers on deck', 'MSC.1/Circ.1550'],
        ['Emergency source supplying the emergency fire pump', 'SOLAS II-1/42 and 43'],
        ['Maintenance and inspection of fire protection systems', 'MSC.1/Circ.1432 (from search results)']]) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'Which pumps count as fire pumps, where they are supplied from and where they can be started and stopped.',
        'How the electric emergency fire pump is supplied, its breaker on the emergency switchboard and its cable route.',
        'For a diesel emergency fire pump: starting batteries, charger and start circuit.',
        'Remote start circuits, running indication and pressure indication at the bridge and fire control station.',
        'That a fire pump or emergency fire pump out of service is a safety matter – report it, log it and arrange an alternative before isolation.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & tests', () =>
      TB(['Check', 'Notes'], [
        ['Emergency fire pump test run', 'Start and run delivering water to the fire main, as the planned maintenance system and flag require'],
        ['Remote starts', 'Start each fire pump from each remote station and check running and pressure indication'],
        ['Electric emergency fire pump', 'Run it from the emergency switchboard during emergency generator tests'],
        ['Diesel emergency fire pump', 'Starting batteries and charger; starts as the FSS Code requires; fuel level'],
        ['Isolating valves', 'Operate and check that the hydrants outside the machinery space are supplied with the valves shut'],
        ['Capacity test', 'After installation, a performance test confirming the emergency fire pump capacity (MSC.1/Circ.1388); later tests as class and flag require'],
        ['Motor and cables', 'Insulation resistance – see ' + A('irtesting.html', 'Insulation Resistance Testing')]]) +
      L(['Intervals: the ship’s maintenance plan, which may be based on MSC.1/Circ.1432 (from search results). Plan the jobs in the PMS – see ' + A('maintenance.html', 'Preventive Maintenance &amp; Spares') + '.']) + NOTE
    ],
    ['trouble', '🧰', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely causes', 'Check'], [
        ['Pump does not start from the remote station', 'Remote / local selector, control supply, start circuit, interlock', 'Selector position, control fuse, start relay and wiring against the drawing'],
        ['Pump starts locally but trips', 'Overload, short circuit, earth fault, low voltage', 'Protection relay flags, motor IR – ' + A('earthfault.html', 'Earth Fault Hunting')],
        ['Pump runs but no pressure', 'Suction not primed or not submerged, valve shut, air leak, wrong rotation', 'Suction valve, sea inlet, rotation after any cable work'],
        ['Emergency fire pump dead after blackout', 'Emergency generator not on the ESB, pump breaker off', 'ESB voltage, breaker, starter – ' + A('emergency.html', 'Emergency First Actions')],
        ['Diesel emergency fire pump will not crank', 'Flat batteries, charger fault, starter motor', 'Battery voltage, charger output, start circuit']]) +
      L(['General method: ' + A('troubleshoot.html', 'Troubleshooting Assistant') + '.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>SOLAS, the FSS Code and IMO interpretations used to check the facts on this page. Links open in a new tab; pages can move or change.</p>' + sourceList(SRC)
    ]
  ];
  ETO.page({
    title: 'Fire Pumps & Emergency Fire Pump (Guide)', icon: '🚒', accent: '#dc2626',
    subtitle: 'Fire pumps for the ETO: main fire pumps, the emergency fire pump, fire main and isolating valves, electrical supply, diesel-driven pumps, remote and automatic starting, SOLAS II-2/10 and FSS Code chapter 12, maintenance and troubleshooting.',
    refs: ['SOLAS II-2/10.2', 'FSS Code ch. 12', 'MSC.1/Circ.1388'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
