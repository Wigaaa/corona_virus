(function () {
  const { heading: H, stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const NOTE = '<p>General guidance only. SOLAS, the flag State’s rules, the class notation rules, the company’s safety management system and the chief engineer’s standing orders always govern.</p>';
  // signal arrow that the step player can light up
  const AR = (pts, p) => `<polyline class="ar dash" data-p="${p}" points="${pts}" marker-end="url(#ah)"/>`;

  // ---------- Figure 1: alarm path in UMS ----------
  const FIG1 = () => { const D = ETO.D;
    const s =
      D.box(20, 130, 120, 56, 'Sensor', 'fault detected', 'sen', 'f') + AR('140,158 198,158', 'f') +
      D.box(200, 120, 150, 76, 'Alarm system', 'ECR alarm & control', 'ias', 'f') +
      `<polyline class="ar dash" data-p="b c" points="350,158 410,158"/>` + D.dot(410, 158) +
      AR('410,158 410,50 478,50', 'b') + D.box(480, 26, 200, 48, 'Bridge', 'officer of the watch', 'brg', 'b') +
      AR('410,158 478,158', 'c') + D.box(480, 134, 200, 48, 'Duty engineer', 'cabin + public rooms', 'cab', 'c') +
      AR('580,182 580,216 300,216 300,198', 'a') + D.t(440, 208, 'engineer attends & accepts', 'bs') +
      AR('260,196 260,266 478,266', 'e') + D.t(370, 258, 'not accepted in time', 'bs') +
      D.box(480, 242, 200, 48, 'Engineers’ alarm', 'all engineers’ accommodation', 'eng', 'e');
    return ETO.fig({ id: 'alarm', title: 'What happens to a machinery alarm when the engine room is unattended (typical)', w: 700, h: 310, minw: 580, svg: s,
      steps: [
        { t: 'Fault', d: 'A sensor detects a fault – for example high cooling water temperature. The alarm system shows it at the machinery alarm and control centre (ECR) and sounds there and in the machinery spaces.', live: ['f'] },
        { t: 'Duty engineer called', d: 'The alarm is passed to the duty engineer’s cabin (chosen on the selector) and the engineers’ public rooms.', live: ['f', 'c'] },
        { t: 'Bridge alerted', d: 'Any alarm that needs the action or attention of the officer of the watch also sounds on the bridge.', live: ['f', 'b'] },
        { t: 'Engineer accepts', d: 'The engineer goes down and accepts the alarm at the ECR; the acceptance is shown at the other positions. The visual indication stays until the fault is put right.', live: ['a'] },
        { t: 'No response in time', d: 'If the alarm has not been attended to at the ECR within a reasonable time, the engineers’ alarm sounds in the engineers’ accommodation and calls everyone.', live: ['e'] }],
      keys: {
        sen: ['Sensor', 'Pressure, temperature, level, fire, bilge or other fault signal into the alarm system.'],
        ias: ['Alarm system', 'Must show multiple faults at once; accepting one alarm must not block others. Supplied automatically from a standby source if normal power fails, and that failure is itself alarmed.'],
        brg: ['Bridge', 'Audible and visual alarm for situations needing the attention of the officer of the watch.'],
        cab: ['Duty engineer', 'At least one duty engineer’s cabin is connected at any time, through the duty selector; also the engineers’ public rooms.'],
        eng: ['Engineers’ alarm', 'Clearly audible in the engineers’ accommodation. Also operated by hand from the ECR or manoeuvring position when help is needed.'] } }); };

  // ---------- Figure 2: personnel (dead-man) alarm ----------
  const FIG2 = () => { const D = ETO.D;
    const s =
      D.box(20, 40, 130, 56, 'Engineer enters', 'switches system on', 'ent', 'on') + AR('150,68 208,68', 'on') +
      D.box(210, 40, 130, 56, 'Timer', 'runs for set time', 'tim', 'on run') + AR('340,68 398,68', 'pw') +
      D.box(400, 40, 140, 56, 'Pre-warning', 'in machinery space', 'pw', 'pw') +
      AR('470,96 470,160 275,160 275,98', 'rs') + D.t(372, 152, 'reset pressed – timer restarts', 'bs') +
      AR('540,68 598,68', 'al') + D.box(600, 30, 140, 76, 'Alarm', 'bridge, cabins, mess', 'al', 'al');
    return ETO.fig({ id: 'pers', title: 'Personnel (dead-man) alarm – how the timer works (typical)', w: 760, h: 190, minw: 600, svg: s,
      steps: [
        { t: 'Switched on', d: 'The engineer who enters the unattended machinery space alone switches the personnel alarm on (and tells the bridge).', live: ['on'] },
        { t: 'Timer runs', d: 'The timer counts down a set time while the engineer works.', live: ['run'] },
        { t: 'Pre-warning', d: 'Shortly before the time runs out a pre-warning sounds or flashes in the machinery space.', live: ['pw'] },
        { t: 'Reset', d: 'The engineer presses a reset button; the timer starts again.', live: ['rs', 'run'] },
        { t: 'No reset', d: 'If no one resets it, the alarm goes to the bridge and the officers’ accommodation so that someone comes to look.', live: ['al'] },
        { t: 'Leaving', d: 'On leaving the space the engineer switches the system off and tells the bridge.', live: [] }],
      keys: {
        ent: ['Switch-on', 'Switched on by the engineer on entering; how depends on the system fitted.'],
        tim: ['Timer', 'Norway’s rules (1992) give at most 30 minutes; check your own system and flag.'],
        pw: ['Pre-warning', 'Norway’s rules: 3 minutes before the alarm.'],
        al: ['Alarm', 'Norway’s rules: on the bridge and in officers’ cabins, messrooms and recreation rooms, and not to be switched off before it is acknowledged in the engine room.'] } }); };

  const SRC = [
    ['UK MCA – MSN 1671, Schedule 9: Periodically unattended machinery spaces (UK implementation of SOLAS II-1 Part E)', 'https://assets.publishing.service.gov.uk/government/uploads/system/uploads/attachment_data/file/282016/msn1671.pdf'],
    ['UK – Merchant Shipping (Cargo Ship Construction) Regulations 1997, reg. 42 (engineers’ alarm) and reg. 44 (periodically unattended machinery spaces)', 'https://www.legislation.gov.uk/uksi/1997/1509/regulation/44'],
    ['Marine Insight – Essential requirements for unattended machinery space (UMS) ships (SOLAS II-1 regs 46–53)', 'https://www.marineinsight.com/maritime-law/what-are-the-essential-requirements-for-unattended-machinery-space-ums-ship/'],
    ['Netherlands Shipping Inspectorate – inspection table with SOLAS II-1 reg. 49, 51 and 52 references', 'https://puc.overheid.nl/nsi/doc/PUC_2204_14/1'],
    ['DNV – Unattended machinery spaces: class notations E0 and AUT, clarifications on the annual survey (2017)', 'https://www.dnv.com/news/2017/unattended-machinery-spaces-class-notations-e0-and-aut-clarifications-on-the-annual-survey-85588/'],
    ['ABS – Class notations table (ACCU)', 'https://ww2.eagle.org/content/dam/eagle/rules-and-resources/RuleManager2/class-notations-table.pdf'],
    ['IMO – Resolution A.211(VII), recommendation on periodically unattended machinery spaces', 'https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/AssemblyDocuments/A.211(7).pdf'],
    ['IMO – Resolution A.1021(26), Code on Alarms and Indicators (engineers’ alarm)', 'https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/AssemblyDocuments/A.1021(26).pdf'],
    ['UK MCA – Code of Safe Working Practices, chapter 20 (2019 consultation draft): unmanned machinery spaces and personnel alarms', 'https://assets.publishing.service.gov.uk/media/5cc2c6d240f0b640380360f8/Chapter_20_Work_on_machinery_and_power_systems_consultation_2019.pdf'],
    ['Norwegian Maritime Authority – Regulations of 15 September 1992 No. 704 on operating arrangements, section 10 (personnel alarm)', 'https://www.sdir.no/contentassets/5a5717ac9e0f4efeb0842a68e0676eab/15-september-1992-no.-704-operating-arrangements-on-norwegian-ships.pdf'],
    ['ICS – Engine Room Procedures Guide, checklists and permits (UMS preparations)', 'https://www.ics-shipping.org/crm_common/assets/resources/ics_erpg2_b_engine_room_checklists_and_permits.pdf'],
    ['Marine Insight – Preparation for UMS operation on ships', 'https://www.marineinsight.com/guidelines/preparation-for-ums-operation-on-ships/'],
    ['Canada – Marine Personnel Regulations, s. 225 (12-month inspection of remote control and monitoring systems)', 'https://laws-lois.justice.gc.ca/eng/regulations/SOR-2007-115/section-225-20070701.html']];

  const S = [
    ['overview', '🌙', 'Overview & class notations', () =>
      '<p>A ship with <b>periodically unattended machinery spaces (UMS)</b> leaves the engine room unmanned – typically at night – while the alarm system calls a duty engineer when something needs attention. The basic rule (SOLAS II-1 reg. 46, and Schedule 9 of the UK’s MSN 1671) is that the safety of the ship in all sailing conditions, including manoeuvring, must be <b>equivalent to that of a ship with the machinery spaces manned</b>.</p>' +
      TB(['Item', 'What it means'], [
        ['SOLAS II-1 Part E (regs 46–53)', 'Additional requirements for periodically unattended machinery spaces'],
        ['Documentary evidence', 'The Administration (or class on its behalf) must be satisfied the ship is fit for unattended operation, and that regular inspections and routine tests are arranged'],
        ['Class notation', 'Class societies have their own notations – for example DNV <b>E0</b> (and AUT from the former GL rules) and ABS <b>ACCU</b>. The notation on the class certificate decides which rules apply'],
        ['Designated duty engineer', 'STCW recognises the officer serving as designated duty engineer for periodically unmanned machinery spaces']]) +
      L([
        'Several UMS items are covered in more detail elsewhere: ' + A('iasplc.html', 'IAS, PLC &amp; Alarms') + ' (extension alarm panels, watch call), ' + A('mesafety.html', 'Engine Safety &amp; Alarm System') + ' (IACS UR M35 alarms and shutdowns), ' + A('boiler.html', 'Boiler &amp; Burner Management') + ', ' + A('firedet.html', 'Fire Detection – Ships') + ' and ' + A('levelflow.html', 'Level &amp; Flow Measurement') + ' (bilge-well alarms).']) + NOTE
    ],
    ['solas', '📜', 'SOLAS Part E requirements', () =>
      '<p>Summary from Schedule 9 of the UK’s MSN 1671, which puts these SOLAS requirements into UK law, with the SOLAS regulation numbers.</p>' +
      TB(['Subject', 'Main requirements'], [
        ['General (reg. 46)', 'Effective control and monitoring so safety is no less than with manned spaces; equipment proved reliable before unattended operation; periodic inspections and routine tests'],
        ['Fire precautions (reg. 47)', 'Oil pressure pipes screened; HP fuel pipe leakage collected and alarmed; overflow protection on automatically filled fuel tanks; high-temperature alarm on heated tanks where the flash point could be exceeded; crankcase oil mist (or bearing temperature) detection on engines of 2250 kW or more or 300 mm bore or more; fire detectors in boiler air casings and uptakes and in main engine scavenge air belts'],
        ['Flooding (reg. 48)', 'Bilge well level alarm; wells big enough for normal drainage during unattended periods; with automatic bilge pumping, an indication when the pump runs more often than normal; sea valve controls reachable in time'],
        ['Bridge control (reg. 49)', 'Speed, direction of thrust and pitch fully controllable from the bridge with one control device per propeller; bridge orders shown at the ECR; local control if the remote control fails'],
        ['Communication (reg. 50)', 'Vocal communication between the engine room / ECR, the bridge and the engineers’ accommodation'],
        ['Alarm system (reg. 51)', 'See the next section'],
        ['Safety system (reg. 52)', 'Automatic shutdown and alarm on a malfunction presenting immediate danger. Main propulsion shut down only to avoid serious damage, complete breakdown or explosion. Any override must not be operated by accident, must be indicated and must carry a warning notice'],
        ['Machinery & electrical (reg. 53)', 'Automatic control and alarms for important pressures, temperatures and levels. With one generator normally supplying the load: load shedding, automatic start and connection of a standby generator, and automatic restart of essential auxiliaries (in sequence where needed). Automatic changeover of standby machinery, with an alarm']]) +
      L([
        'The electrical side – standby generator start, blackout recovery and sequential restart – is in ' + A('pmsguide.html', 'Power Management System') + '.',
        'Check the exact current wording in the consolidated SOLAS text; national rules and class notations add to it.']) + NOTE
    ],
    ['alarms', '🚨', 'Alarm system & engineers’ alarm', () =>
      FIG1() +
      TB(['Requirement (MSN 1671 Sch. 9, para 3)', 'In practice'], [
        ['Each alarm shown visually and sounded at the ECR and in the machinery spaces', 'Alarm list / mimic in the ECR; horns and beacons in the engine room'],
        ['Connected to the engineers’ public rooms and the duty engineers’ cabins – at least one cabin connected at any time', 'Duty engineer selector; extension alarm panels in cabins, mess and smoke room'],
        ['Audible and visual alarm on the bridge for situations needing the officer of the watch', 'Bridge alarm panel or IAS bridge workstation'],
        ['Alarm if the alarm system itself fails, as far as practicable', 'System fault / watchdog alarm'],
        ['Engineers’ alarm if an alarm is not attended at the ECR within a reasonable time', 'Escalation timer in the IAS'],
        ['Automatic standby power supply, with an alarm on failure of normal power', 'UPS or battery supply – see ' + A('upsguide.html', 'Battery &amp; UPS Systems')],
        ['Multiple faults shown at once; acceptance shown at all positions; alarms stay until accepted, visual indication until the fault is cleared', 'Alarm list behaviour']]) +
      H('Engineers’ alarm') + L([
        'Every ship must have an engineers’ alarm, clearly audible in the engineers’ accommodation, operated from the position where the engines are normally controlled (ECR or manoeuvring platform). IMO’s Code on Alarms and Indicators describes it as calling for assistance in the engine room.',
        'In UMS it is also the escalation when an alarm is not answered.']) + NOTE
    ],
    ['personnel', '🧍', 'Personnel (dead-man) alarm', () =>
      FIG2() +
      L([
        'The UK Code of Safe Working Practices (2019 draft chapter, quoting IMO MSC/Circ.834): seafarers should not enter or stay alone in an unmanned machinery space without permission from the engineer officer in charge, and should report to the duty deck officer before entering, at regular intervals and on leaving.',
        'Where a <b>personnel alarm</b> is fitted, the regular reports may be left out. The Code defines it as a system that indicates a person’s presence and well-being in unmanned machinery spaces.',
        'Warning notices at all entrances: machinery may start suddenly in an unmanned space.',
        'When machinery is under bridge control, tell the bridge before changing a machinery setting and before taking control back to the engine room.',
        'Norway’s operating rules (1992) require an automatic personnel alarm on ships over 500 GT if one person keeps watch alone in the engine room, with at most 30 minutes between resets and a pre-warning 3 minutes before the alarm. Other flags and companies set their own times.']) + NOTE
    ],
    ['prep', '✅', 'Going UMS – checks & handover', () =>
      '<p>The company’s SMS normally provides the UMS checklist and the chief engineer’s standing orders add to it. Items found in industry guides include:</p>' +
      L([
        'A full round of the running machinery before switching to UMS, to catch what could alarm during the night.',
        'All alarms cleared; standby machinery set to auto and ready to start.',
        'Fuel, lubricating oil and fresh water tanks and sumps adequately filled for the unattended period.',
        'Engine room fire doors closed; fire detection loops connected (none isolated).',
        'Main engine on bridge control with settings as the chief engineer has directed.',
        'Bridge told before switching to UMS; duty engineer selector set to the right cabin.',
        'Entrances to the engine room closed.',
        'After attending an alarm at night: put things right, switch the personnel alarm off, tell the bridge on leaving, and record it.']) +
      L(['For the ETO: check before UMS that no fire detection loop, bilge alarm or extension alarm panel is left isolated or in test after maintenance – an isolated loop or channel is not watching anything.']) + NOTE
    ],
    ['testing', '🧪', 'Testing & surveys', () =>
      L([
        'The rules require satisfactory arrangements for periodic inspections and routine tests of the UMS equipment.',
        'DNV’s guidance for E0 / AUT annual surveys: sensors and alarms essential for unattended operation must work and be tested regularly, including the extension alarms, under a planned and documented test regime. Not everything can be tested at the survey, so the crew’s documented periodic tests decide what the surveyor checks.',
        'DNV’s list of what the periodic test plan should cover: parameters causing shutdown; independent alarms before shutdown; standby start sensors; fire alarms (boiler air casings and uptakes, scavenge air belts, crankcase oil mist detector); and bilge wells. Calibration of test equipment and sensors is expected.',
        'E0 needs an approved test plan; DNV suggests the “E0 list” (field instruments periodic test plan) showing when each alarm was last tested.',
        'Canada’s Marine Personnel Regulations, for example, allow unattended operation only if the remote control and monitoring systems are inspected at intervals of not more than 12 months.',
        'Use the planned maintenance system to spread the sensor tests over the year, and record the result of every test – see ' + A('iasplc.html', 'IAS, PLC &amp; Alarms') + ' and ' + A('mesensors.html', 'Engine Sensors &amp; Instrumentation') + '.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'The principle: unattended must be as safe as manned (SOLAS II-1 reg. 46), and the class notation on board.',
        'The alarm path: ECR → duty engineer’s cabin and public rooms → bridge → engineers’ alarm if not answered.',
        'Duty selector, extension alarm panels, the engineers’ alarm and the personnel alarm – and how to test each one.',
        'The fire and flooding alarms Part E calls for, and which sensors are on the periodic test plan.',
        'Alarm system power supply and what happens on a blackout: standby generator start and sequential restart.',
        'To check nothing is left isolated or in test before the engine room goes UMS.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>Regulations, class and industry documents used to check the facts on this page. Links open in a new tab; pages can move or change.</p>' + sourceList(SRC)
    ]
  ];
  ETO.page({
    title: 'Unmanned Machinery Space – UMS (Guide)', icon: '🌙', accent: '#0f766e',
    subtitle: 'Periodically unattended machinery spaces: SOLAS II-1 Part E, class notations, the alarm system and its call-out to the duty engineer and bridge, the engineers’ alarm and personnel (dead-man) alarm, going-UMS checks and testing.',
    refs: ['SOLAS II-1 Part E', 'MSN 1671', 'DNV E0'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
