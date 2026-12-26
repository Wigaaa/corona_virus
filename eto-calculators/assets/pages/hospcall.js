(function () {
  const { stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const NOTE = '<p>Summary for orientation only. The ship’s approved drawings, the flag State and class rules and the maker’s manuals always govern. Call systems differ widely between makers and ships.</p>';
  const SG = (pts, p) => `<polyline class="ar dash" data-p="${p}" points="${pts}" marker-end="url(#ah)"/>`;

  // ---------- Figure 1: call sequence ----------
  const FIG1 = () => { const D = ETO.D;
    const O = [[60, 'Cabin indicator', 'lamp & buzzer', 'cab'], [150, 'Corridor lamp', 'shows which room', 'cor'], [240, 'Bridge panel', 'if fitted', 'brg']];
    let s =
      D.box(20, 120, 160, 60, 'Bed call unit', 'call + reset', 'bed', 'c') +
      D.box(20, 220, 160, 50, 'Bathroom call', 'if fitted', 'wc', 'w') +
      D.w('180,150 300,150', 'c') + D.w('180,245 260,245 260,150', 'w') + D.dot(260, 150) +
      D.box(300, 120, 150, 60, 'Control unit', 'holds the call', 'ctl', 'c') +
      D.w('450,150 500,150', 'o') + D.w('500,60 500,240', 'o') + D.dot(500, 150);
    O.forEach(([y, lab, sub, k]) => { s += (y !== 150 ? D.dot(500, y) : '') + SG(`500,${y} 558,${y}`, 'o') + D.box(560, y - 26, 180, 52, lab, sub, k, 'o'); });
    return ETO.fig({ id: 'call', title: 'Hospital call – from bed to the person in charge (simplified)', w: 760, h: 290, minw: 620, svg: s,
      steps: [
        { t: 'Call', d: 'The patient presses the call push at the bed. The control unit holds the call and switches on the lamp and buzzer in the cabin of the person in charge, and any corridor lamp or bridge panel fitted.', live: ['c', 'o'] },
        { t: 'Answer', d: 'The buzzer may be silenced at the panel, but on many systems the visual alarm stays on until the call is reset in the room – so someone has to go there.', live: ['c', 'o'] },
        { t: 'Reset', d: 'The person attending resets the call at the bed (or at a reset unit in the room). All indications clear and the system is ready again.', live: [] }],
      keys: {
        bed: ['Bed call unit', 'MGN 481: each hospital bed should have an electric bell push communicating with the sleeping room of the doctor, nurse or other person in charge of the patient. Many units have the reset button built in.'],
        wc: ['Bathroom call unit', 'Makers offer bathroom call units for the hospital toilet and shower. Fitted where the ship’s design includes them.'],
        ctl: ['Control unit', 'Receives the calls and drives the indicators. Maker examples run on 24 V DC; the ship’s drawings show its supply.'],
        cab: ['Cabin indicator', 'Lamp and buzzer in the sleeping room of the person in charge of the patient – the minimum MGN 481 asks for.'],
        cor: ['Corridor lamp', 'Shows from the corridor which room is calling – useful when there is more than one hospital or call point.'],
        brg: ['Bridge panel', 'Some systems repeat the call to the bridge or another manned position, where someone is always awake.'] } }); };

  // ---------- Figure 2: hospital plan ----------
  const FIG2 = () => { const D = ETO.D;
    const s =
      D.w('20,20 740,20 740,290 20,290 20,20') + D.w('500,20 500,290') +
      D.t(260, 278, 'Hospital ward', 'lb') + D.t(620, 278, 'Hospital sanitary', 'lb') +
      D.box(40, 40, 190, 70, 'Bed 1', 'call push, reading lamp', 'b1') +
      D.box(40, 150, 190, 70, 'Bed 2', 'call push, reading lamp', 'b2') +
      D.box(270, 40, 200, 50, 'Ceiling light', 'fixed lighting', 'lt') +
      D.box(270, 120, 200, 50, 'Portable lamp', 'for examination', 'pl') +
      D.box(270, 200, 200, 50, 'Socket outlets', 'medical equipment', 'so') +
      D.box(530, 40, 190, 50, 'Washbasin', 'mirror & lighting', 'wb') +
      D.box(530, 140, 190, 60, 'Toilet & shower', 'call unit if fitted', 'ts');
    return ETO.fig({ id: 'plan', title: 'A ship’s hospital – electrical points (tap an item)', w: 760, h: 310, minw: 600, svg: s,
      keys: {
        b1: ['Hospital bed', 'MGN 481 19.7: an electric bell push to the person in charge. The lighting annex asks for an electric reading lamp at the head of each bed plus at least one fixed lamp.'],
        b2: ['Hospital bed', 'MGN 481 19.3: one bed per 50 seafarers (or fraction), up to 4 beds. At least one bed should allow a stretcher to be placed alongside (19.2).'],
        lt: ['Ceiling light', 'MGN 481 lighting annex: 50 lux at general measurement points in hospital wards.'],
        pl: ['Portable lamp', 'MGN 481 19.6: a portable electric lamp of 600 lumens in a permanent hospital, or 400 lumens in a hospital ward, in addition to the fixed lighting.'],
        so: ['Socket outlets', 'For medical and examination equipment. Keep them working and labelled with their voltage.'],
        wb: ['Washbasin', 'MGN 481 19.9: a washbasin is part of the hospital sanitary accommodation. Lighting annex: 200 lux at mirrors in sanitary spaces.'],
        ts: ['Toilet & shower', 'MGN 481 19.9: sanitary accommodation for the exclusive use of the hospital occupants. Wet-space electrical fittings need a suitable IP rating.'] } }); };

  const SRC = [
    ['UK MCA – MGN 481 (M) Amendment 1, MLC 2006 crew accommodation: section 19 hospitals (beds, portable lamp, bell push at each bed, sanitary), lighting annex for hospital wards', 'https://assets.publishing.service.gov.uk/media/5aba5692e5274a1aa2d4188e/MGN_481_Amd_1_final.pdf'],
    ['UK MCA – MSN 1844 (M) Amendment 1, MLC 2006 crew accommodation (from search results; host not reachable here)', 'https://www.gov.uk/government/publications/msn-1844-m-amendment-1-mlc-2006-crew-accommodation'],
    ['Zenitel – ITCS hospital / refrigerator alarm system: hospital call units with reset, bathroom calling unit, reset units, repeaters; visual alarm stays until reset (from search results)', 'https://zenitel.com/product/maritime-energy-solutions/intercom-systems/hospital-refrigerator-alarm-system'],
    ['Jinbo Marine – marine hospital call system: alarm panel on the bridge console, call units in the hospital, 24 V DC, IP22 (from search results)', 'https://www.jinbomarine.com/pdf/marine-hospital-call-system'],
    ['Unicont – SCS-1002 service call system: calls from refrigerated rooms, hospital and similar spaces to the watch officer (from search results)', 'https://unicont.com/marine_electronics/en/systems/scs-1002/'],
    ['US – 46 CFR 72.20-35 hospital space (passenger vessels) (from search results)', 'https://www.law.cornell.edu/cfr/text/46/72.20-35']];

  const S = [
    ['overview', '🏥', 'Overview', () =>
      '<p>A hospital call system lets a patient in the ship’s hospital call for help. It is a small system, but it matters most when someone is too ill to get up – so it must work every time.</p>' +
      TB(['Part', 'Job'], [
        ['Bed call unit', 'Patient calls; often has the reset built in'],
        ['Bathroom call unit (if fitted)', 'Call from the hospital toilet or shower'],
        ['Control unit', 'Holds the call and drives the indicators'],
        ['Cabin indicator', 'Lamp and buzzer for the person in charge of the patient'],
        ['Corridor lamp / bridge panel (if fitted)', 'Shows where the call is; repeats it to a manned position']]) +
      L([
        'Some makers combine the hospital call with the refrigerated-room (man-trapped) alarm in one system. The cold-room alarm is covered in ' + A('chiller.html', 'Chiller &amp; Refrigeration Plant') + '.',
        'The cabin installation in general: ' + A('cabinelec.html', 'Cabin &amp; Accommodation Electrical') + '.']) + NOTE
    ],
    ['rules', '📜', 'What the rules ask for', () =>
      TB(['Item', 'MGN 481 Amd 1 (UK guidance on MLC crew accommodation)'], [
        ['Call at each bed', '19.7(d): an electric bell push communicating with the sleeping room of the doctor, nurse or other person in charge of the patient'],
        ['Number of beds', '19.3: one bed per 50 seafarers (or fraction), up to 4'],
        ['Portable lamp', '19.6: 600 lumens in a permanent hospital; 400 lumens in a hospital ward'],
        ['Lighting', 'Annex: 50 lux general; 100 lux at any washbasin; a reading lamp at the head of each bed and at least one fixed lamp'],
        ['Sanitary', '19.9: toilet, washbasin and tub or shower for the hospital occupants only'],
        ['Passenger ships', '19.13: one hospital may serve both crew and passengers']]) +
      L([
        'MGN 481 is UK guidance supporting MSN 1844 (M), which sets the UK crew accommodation requirements under MLC 2006.',
        'Other flags and class rules have their own wording – check the ship’s approved accommodation drawings.',
        'No rule was found naming the power supply for the hospital call; check the ship’s drawings.']) + NOTE
    ],
    ['how', '🔔', 'How a call system works', () =>
      FIG1() +
      L([
        'The simplest system is exactly what MGN 481 describes: a push at the bed and a bell or buzzer in the cabin of the person in charge.',
        'Maker systems add a control unit, lamps and reset units. On some, the visual alarm stays active until it is reset in the room, so the call cannot be cleared from a distance.',
        'Calls can be repeated to the bridge or another manned position – useful because the person in charge may be asleep or working elsewhere.',
        'Know which cabin the indicator is in – it should be the cabin of whoever is in charge of the patient at the time.']) + NOTE
    ],
    ['related', '🚨', 'Related call alarms', () =>
      TB(['Call', 'Where it is covered'], [
        ['Refrigerated room (man-trapped) alarm', A('chiller.html', 'Chiller &amp; Refrigeration Plant')],
        ['Engineers’ alarm', A('telephones.html', 'Telephones &amp; Talk-back')],
        ['Dead-man / single watch alarm (UMS)', A('ums.html', 'Unmanned Machinery Space – UMS')],
        ['General emergency alarm', A('gapa.html', 'General Alarm &amp; Public Address')]]) +
      L(['Makers such as Zenitel and Unicont offer one call system covering the hospital, refrigerated rooms and similar spaces, reporting to the watch officer (from makers’ literature).']) + NOTE
    ],
    ['hospital', '🛏️', 'The hospital’s other electrical points', () =>
      FIG2() +
      L([
        'Reading lamp at each bed plus at least one fixed lamp (MGN 481 annex).',
        'Portable lamp of 600 lm (permanent hospital) or 400 lm (ward) – keep it charged or working and in its place (19.6).',
        'Socket outlets for any medical equipment carried – check they work before they are needed.',
        'Hospital ventilation: MGN 481 19.5 asks for a natural inlet and exhaust to the open air independent of other ventilators, even where the hospital is air-conditioned.']) + NOTE
    ],
    ['power', '🔋', 'Power supply & emergency power', () =>
      L([
        'Maker examples run hospital call systems on 24 V DC. Check on the drawings whether the supply comes from a battery-backed source such as the 24 V DC system or a UPS.',
        'If the call system is fed from a normal-only supply, it will not work in a blackout – know this and tell the officer in charge of a patient.',
        'After a blackout test, check the call system restarted and test one call.',
        'Battery and UPS care: ' + A('upsguide.html', 'Battery &amp; UPS Systems') + '.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'Where every call point, reset unit, control unit and indicator is.',
        'Which cabin the indicator sounds in, and whether the call repeats to the bridge.',
        'How the system is supplied and whether it works in a blackout.',
        'How to test it, and to test it before a patient is admitted.',
        'That the hospital call is often part of the same system as the man-trapped alarms – a fault can affect both.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & tests', () =>
      TB(['Check', 'Notes'], [
        ['Each bed and bathroom call point', 'Call, indicate at every indicator, reset – one at a time'],
        ['Cabin indicator lamp and buzzer', 'Audible in the cabin with the door shut'],
        ['Corridor lamps and bridge repeat (if fitted)', 'Show the right room'],
        ['Control unit', 'Supply, fault indications, battery back-up if fitted'],
        ['Portable hospital lamp', 'Works, charged, in place'],
        ['Hospital lighting and sockets', 'All lamps working; sockets tested']]) +
      L(['Plan the test in the PMS, and test before a patient is admitted – see ' + A('maintenance.html', 'Preventive Maintenance &amp; Spares') + '.']) + NOTE
    ],
    ['trouble', '🧰', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely causes', 'Check'], [
        ['No call from any point', 'Control unit supply, fuse, unit fault', 'Supply and fuse; unit fault lamp'],
        ['One call point dead', 'Push button, cable, connector', 'Button continuity; cable to the unit'],
        ['Call works but no buzzer in the cabin', 'Buzzer, lamp, cable to indicator', 'Indicator output; cable; buzzer'],
        ['Call cannot be reset', 'Reset button, wiring, control unit', 'Reset unit; maker’s reset procedure'],
        ['False calls', 'Stuck button, moisture in a bathroom unit, cable damage', 'Disconnect points one at a time; dry and reseal wet units']]) +
      L(['General method: ' + A('troubleshoot.html', 'Troubleshooting Assistant') + '.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>Notices, rules and maker’s literature used to check the facts on this page. Links open in a new tab; pages can move or change.</p>' + sourceList(SRC)
    ]
  ];
  ETO.page({
    title: 'Hospital Call System (Guide)', icon: '🏥', accent: '#b45309',
    subtitle: 'The ship’s hospital call for the ETO: what MLC / MGN 481 asks for, how a call system works, related call alarms, the hospital’s other electrical points, power supply, maintenance and troubleshooting.',
    refs: ['MGN 481 19.7', 'MLC 2006'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
