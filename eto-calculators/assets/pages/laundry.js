(function () {
  const { stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const NOTE = '<p>Summary for orientation only. The maker’s manuals, the ship’s approved drawings, the flag State and class rules always govern. Isolate, lock off and prove dead before working inside any laundry machine – see ' + A('safety.html', 'Electrical Safety &amp; Isolation') + '.</p>';
  const SG = (pts, p) => `<polyline class="ar dash" data-p="${p}" points="${pts}" marker-end="url(#ah)"/>`;
  const AIR = (pts) => `<polyline class="ar" points="${pts}" marker-end="url(#ah)"/>`;

  // ---------- Figure 1: washer-extractor programme ----------
  const FIG1 = () => { const D = ETO.D;
    const X = [[66, 'Door lock', 'locks the door', 'dl', 'dlk'], [170, 'Inlet valves', 'hot / cold', 'iv', 'ivk'], [274, 'Level', 'pressure sensor', 'lv', 'lvk'], [378, 'Heater', 'via contactor', 'ht', 'htk'], [482, 'Temperature', 'sensor', 'ts', 'tsk'], [586, 'Drain valve', 'or pump', 'dv', 'dvk'], [690, 'VFD', 'drum speed', 'vf', 'vfk']];
    let s = D.box(300, 16, 160, 46, 'Controller', 'programme & timers', 'ctl') +
      '<polyline class="ar dash" points="380,62 380,100"/>' + '<polyline class="ar dash" points="66,100 690,100"/>' + D.dot(380, 100);
    X.forEach(([x, lab, sub, p, k]) => { s += D.dot(x, 100) + SG(`${x},100 ${x},146`, p) + D.box(x - 48, 148, 96, 48, lab, sub, k, p); });
    s += D.w('690,196 690,224', 'mt') + D.mot(690, 240, 'Drum motor', 'mot', 'mt');
    return ETO.fig({ id: 'wash', title: 'A washer-extractor programme, step by step (typical)', w: 760, h: 300, minw: 640, svg: s,
      steps: [
        { t: 'Door locked, fill', d: 'The controller locks the door before the programme starts, then opens the inlet valves until the level sensor reports the set water level.', live: ['dl', 'iv', 'lv'] },
        { t: 'Heat', d: 'The heater is switched on through its contactor until the temperature sensor reports the set wash temperature. Heating is only allowed with enough water in the drum.', live: ['dl', 'ht', 'ts', 'lv'] },
        { t: 'Wash', d: 'The VFD turns the drum slowly, usually reversing, for the wash time.', live: ['dl', 'vf', 'mt', 'ts'] },
        { t: 'Drain', d: 'The drain valve (or pump) empties the drum. Rinses repeat fill, wash and drain.', live: ['dl', 'dv'] },
        { t: 'Spin', d: 'With the drum drained, the VFD ramps the drum up to extraction speed. Unbalanced loads are a common cause of aborted spins on larger machines.', live: ['dl', 'dv', 'vf', 'mt'] },
        { t: 'Door released', d: 'Only when the drum has stopped does the controller release the door lock. Never defeat the door lock to “save time”.', live: [] }],
      keys: {
        ctl: ['Controller', 'Runs the programme: valves, heater, drum speed and the door lock. Most machines show fault codes – keep the maker’s fault-code list on board.'],
        dlk: ['Door lock', 'Keeps the door locked while the drum can turn or water is in the drum, and releases it only after the drum has stopped.'],
        ivk: ['Inlet valves', 'Solenoid valves for hot and cold water (and on some machines detergent pumps).'],
        lvk: ['Level sensor', 'Usually a pressure switch or transducer on an air trap. A blocked air trap gives wrong level readings.'],
        htk: ['Heater', 'MgO-insulated elements switched by a contactor; a common source of low insulation when wet.'],
        tsk: ['Temperature sensor', 'A thermistor or RTD in the drum; the controller uses it to hold the wash temperature.'],
        dvk: ['Drain valve', 'Gravity drain valve or drain pump. A blocked drain stops the programme before spin.'],
        vfk: ['VFD', 'Gives slow reversing wash and fast extraction from one motor. See VFDs & Drives.'],
        mot: ['Drum motor', 'Three-phase induction motor driven by the VFD.'] } }); };

  // ---------- Figure 2: tumble dryer, tap-to-explore ----------
  const FIG2 = () => { const D = ETO.D;
    const s =
      D.box(20, 80, 110, 50, 'Heater', 'electric / steam', 'heat') + AIR('130,105 158,105') +
      D.box(160, 70, 160, 70, 'Drum', 'tumbles the load', 'drum') + AIR('320,105 348,105') +
      D.box(350, 80, 110, 50, 'Lint filter', 'clean regularly', 'lint') + AIR('460,105 488,105') +
      D.box(490, 80, 100, 50, 'Fan', 'moves the air', 'fan') + AIR('590,105 618,105') +
      D.box(620, 80, 120, 50, 'Exhaust duct', 'to open air', 'duct') +
      D.w('75,130 75,170') + D.box(20, 170, 120, 48, 'Overheat', 'cut-out', 'oh') +
      D.w('240,140 240,194') + D.mot(240, 210, 'Drum motor', 'dm') +
      D.w('300,140 300,170') + D.box(290, 170, 130, 48, 'Door switch', 'stops drum & heat', 'door');
    return ETO.fig({ id: 'dry', title: 'Tumble dryer – where lint and heat meet (tap a part; arrows show the air flow)', w: 760, h: 260, minw: 620, svg: s,
      keys: {
        heat: ['Heater', 'Electric elements or a steam coil heat the incoming air. Elements are switched by contactors and protected by the overheat cut-out.'],
        drum: ['Drum', 'Turned by the drum motor, usually through a belt. Overloading restricts the air flow and lengthens the drying time.'],
        lint: ['Lint filter', 'Lint is highly combustible. The MAIB found that lint blocking a dryer outlet made it run longer and get hot enough to ignite the lint (Lady Candida, 2007). Filters and ducts need regular cleaning.'],
        fan: ['Fan', 'Draws the moist air out. IMCA has reported dryer exhaust fans clogged with lint – a fire risk.'],
        duct: ['Exhaust duct', 'Bends and long runs trap lint. In one IMCA case the outlet pipe was about 85 % blocked. Ducts need access for cleaning; on Lady Candida the fire spread through the vent pipe into the ceiling.'],
        oh: ['Overheat cut-out', 'Cuts the heater if the air gets too hot. Repeated tripping usually means blocked air flow – clean before resetting.'],
        dm: ['Drum motor', 'Turns the drum (often reversing). In a USCG-reported cruise-ship fire a loose wire ignited lint under the dryer.'],
        door: ['Door switch', 'Stops the drum and the heat when the door is opened.'] } }); };

  const SRC = [
    ['MAIB – Lady Candida synopsis: fire caused by accumulated lint in a tumble dryer, 28 July 2007', 'https://assets.publishing.service.gov.uk/media/547c701f40f0b6024100007d/LadyCandidaSynopsis.pdf'],
    ['MAIB – Lady Candida safety flyer (lint, filters and ducts, fire detection)', 'https://assets.publishing.service.gov.uk/media/5a7e08e2ed915d74e6223ae0/LadyCandidaSafetyFlyer.pdf'],
    ['MAIB – Lady Candida full report (Report 4/2008)', 'https://assets.publishing.service.gov.uk/media/547c702040f0b60244000077/LadyCandidaReport.pdf'],
    ['IMCA safety flash 08/21 – tumble dryer fire: lint ignition', 'https://imca-int.com/resources/safety/safety-flashes/0821-tumble-dryer-fire-lint-ignition'],
    ['IMCA safety flash 29/22 – clogged tumble-dryer exhaust fan, potential for fire', 'https://www.imca-int.com/resources/safety/safety-flashes/2922-clogged-tumble-dryer-exhaust-fan-potential-for-fire'],
    ['IMCA safety flash 07/16 – near-miss: laundry fire hazards', 'https://imca-int.com/resources/safety/safety-flashes/0716-near-miss-laundry-fire-hazards'],
    ['USCG – Marine Safety Alert 11-15: dryer fire on a cruise ship', 'https://www.dco.uscg.mil/Portals/9/DCO%20Documents/5p/CG-5PC/INV/Alerts/1115.pdf'],
    ['UK MCA – MSN 1667 (M) Amendment 1: definitions of service spaces; fire-integrity categories of laundry and drying rooms (passenger ships)', 'https://www.legislation.gov.uk/uksi/2023/568/pdfs/uksiod_20230568_en_003.pdf'],
    ['ATSB – fire on board a special-purpose vessel near Adelaide, 8 October 2025 (dryer fire causes)', 'https://www.atsb.gov.au/node/3206'],
    ['IEC 60335-2-122:2023 – commercial washing machines (IEC webstore)', 'https://webstore.iec.ch/publication/69489'],
    ['IEC 60335-2-11 – tumble dryers (IEC webstore)', 'https://webstore.iec.ch/publication/91415']];

  const S = [
    ['overview', '🧺', 'Overview', () =>
      '<p>The ship’s laundry combines water, heat, high-speed drums and highly combustible lint. For the ETO it means motors and VFDs, heating elements, door interlocks, frequent earth faults – and one of the best-known causes of accommodation fires.</p>' +
      TB(['Machine', 'Electrical parts', 'Standard'], [
        ['Washer-extractor', 'Controller, VFD and drum motor, heater and contactor, inlet and drain valves, level and temperature sensors, door lock', 'IEC 60335-2-122 (commercial washing machines)'],
        ['Tumble dryer', 'Heater (electric or steam), drum motor, fan, overheat cut-out, door switch, timer or moisture control', 'IEC 60335-2-11 (tumble dryers)'],
        ['Ironing / pressing', 'Heated plate or roller, thermostat, steam generator on some models', 'Maker’s documentation']]) +
      L([
        'Laundries and drying rooms are <b>service spaces</b> in the fire-protection rules.',
        'UK passenger ship example: a laundry room under 6 m² is grouped with sanitary spaces; 6 m² or more with store-rooms and workshops – which changes the fire-integrity of its boundaries.',
        'Galley appliances have their own guide: ' + A('galley.html', 'Galley Equipment') + '.']) + NOTE
    ],
    ['supply', '🔌', 'Power supply & motor drives', () =>
      L([
        'Laundry machines are usually fed from an accommodation or laundry distribution board, one breaker per machine.',
        'The laundry is a non-essential load that the PMS sheds early on generator overload – see ' + A('pmsguide.html', 'Power Management System') + '.',
        'Washer-extractors use a VFD on the drum motor for slow reversing wash and fast spin. Fault codes from the drive (overcurrent, overvoltage on braking, earth fault) are common – see ' + A('vfd.html', 'VFDs &amp; Drives') + '.',
        'Dryer drum and fan motors are usually small three-phase motors with simple contactors – see ' + A('starters.html', 'Motor Starters') + '.',
        'On an insulated (IT) system a wet heater or a leaking machine shows as a low-insulation alarm, not a trip – the laundry is a usual suspect in ' + A('earthfault.html', 'Earth Fault Finding') + '.',
        'VFDs have EMC filters with capacitors to earth. They can affect insulation readings and the earth-fault monitor – follow the maker’s advice before megger tests.']) + NOTE
    ],
    ['heaters', '🔥', 'Heaters & controls', () =>
      TB(['Part', 'Job', 'Typical faults'], [
        ['Wash heater', 'Heats the wash water through a contactor', 'Open element (no heat), low insulation from moisture, burnt contactor'],
        ['Level sensor', 'Allows heating only with enough water', 'Blocked air trap or hose – wrong level, no heat or overfill'],
        ['Temperature sensor', 'Holds the wash or drying temperature', 'Drifted or open sensor – fault code or wrong temperature'],
        ['Dryer heater', 'Heats the air entering the drum', 'Open element, overheat cut-out tripping from blocked air flow'],
        ['Overheat cut-out', 'Over-temperature limit on the heater', 'Tripped – find the cause (lint, blocked duct, failed fan) before reset']]) +
      L([
        'Element checks are the same as in the galley: resistance cold against R = U² / P, and insulation resistance with the machine isolated – see ' + A('irtesting.html', 'Insulation Resistance Testing') + '.',
        'A heater that has stood wet may show low insulation until dried; follow the maker’s instructions.']) + NOTE
    ],
    ['doors', '🚪', 'Door interlocks & safety', () =>
      FIG1() +
      L([
        'The door lock keeps the door shut while the drum can turn or water is in the drum, and releases it only when the drum has stopped.',
        'Never defeat a door lock or door switch – a spinning drum can cause serious injury.',
        'A door that will not unlock is usually a programme still running, water still in the drum (drain blocked) or a failed lock – check in that order.',
        'Keep machines securely fixed to the deck and their mounts in good order – an unbalanced load at spin speed shakes the machine hard.']) + NOTE
    ],
    ['fire', '🧯', 'Dryer fire risk', () =>
      FIG2() +
      '<p><b>Lady Candida (MAIB, 2007):</b> a 6-crew charter yacht was lost after accumulated lint blocked a tumble dryer’s air outlet, the dryer ran longer than normal and the heat ignited the lint. The fire spread through the vent pipe into the laundry’s plywood ceiling. The smoke detectors did not operate – their batteries were probably flat or removed.</p>' +
      L([
        'Lint is highly combustible: clean lint filters and ventilation ducts regularly (MAIB).',
        'Check exhaust ducts for lint build-up; bends and extra piping create lint traps (IMCA).',
        'Do not overload dryers – it restricts air flow (ATSB and IMCA lessons).',
        'Loose or poor connections can ignite lint around the machine (USCG alert) – inspect terminals and the space under and behind dryers.',
        'Keep laundry fire detection working and tested – see ' + A('firedet.html', 'Fire Detection – Ships') + '.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'Where each laundry machine is fed from and which board the PMS sheds.',
        'How the washer programme uses the door lock, level and temperature sensors, heater and VFD.',
        'The VFD fault codes and how to reset them safely.',
        'The dryer safety parts: overheat cut-out, door switch, fan, lint filter and exhaust duct.',
        'Why the laundry is a usual suspect for low insulation alarms, and how to find the faulty machine quickly.',
        'The Lady Candida lessons: lint, ducts and working fire detection.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & checks', () =>
      TB(['Check', 'Notes'], [
        ['Dryer lint filters', 'Cleaned regularly by the laundry users – check that it is done'],
        ['Dryer exhaust ducts and fans', 'Inspect and clean for lint at planned intervals; ensure access for cleaning'],
        ['Door locks and door switches', 'Function test: no opening while the drum can turn; drum and heat stop with the door open'],
        ['Overheat cut-outs', 'Test as the maker describes'],
        ['Heaters', 'Insulation resistance trend, element resistance'],
        ['Terminals and cables', 'Re-tighten; vibration from spinning loosens connections'],
        ['Machine fixings and anti-vibration mounts', 'Secure to the deck; replace worn mounts'],
        ['Laundry fire detection', 'Tested with the ship’s fire detection routine']]) +
      L(['Plan the jobs in the PMS – see ' + A('maintenance.html', 'Preventive Maintenance &amp; Spares') + '.']) + NOTE
    ],
    ['trouble', '🧰', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely causes', 'Check'], [
        ['Washer will not start', 'Door not locked, supply off, controller fault code', 'Door lock feedback, breaker, fault code list'],
        ['No heating', 'Level not reached, open element, contactor, sensor', 'Level sensor and air trap, element resistance, contactor coil'],
        ['Will not spin', 'Drum not drained, unbalanced load, VFD fault', 'Drain, load distribution, drive fault code'],
        ['Door will not open', 'Programme running, water in drum, failed lock', 'Wait for the end, drain, then test the lock'],
        ['Dryer slow to dry', 'Blocked lint filter or duct, failed heater element, overloading', 'Clean filter and duct, element resistance, load size'],
        ['Dryer overheat cut-out trips', 'Blocked air flow, failed fan, stuck thermostat', 'Clean before reset; check fan and thermostat'],
        ['Low insulation alarm with the laundry running', 'Wet heater, water leak, VFD filter capacitors', 'Isolate machines one by one; megger as per maker']]) +
      L(['General method: ' + A('troubleshoot.html', 'Troubleshooting Assistant') + '.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>Accident reports, safety flashes, regulations and standards used to check the facts on this page. Links open in a new tab; pages can move or change.</p>' + sourceList(SRC)
    ]
  ];
  ETO.page({
    title: 'Laundry Equipment (Guide)', icon: '🧺', accent: '#b45309',
    subtitle: 'Laundry equipment for the ETO: washer-extractors and tumble dryers – power supply and VFD drives, heaters and controls, door interlocks, dryer lint fire risk (MAIB Lady Candida), maintenance and troubleshooting.',
    refs: ['MAIB 4/2008', 'IEC 60335-2-122', 'IEC 60335-2-11'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
