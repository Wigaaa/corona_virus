(function () {
  const { stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const NOTE = '<p>Summary for orientation only. The ship’s drawings, the maker’s manuals and the flag State and class rules always govern. Isolate and lock off before working on wiper motors, clear-view screens or window heating, and keep clear of the arm and disc – they can start without warning.</p>';
  const SG = (pts, p) => `<polyline class="ar dash" data-p="${p}" points="${pts}" marker-end="url(#ah)"/>`;
  const DL = (pts, p) => `<polyline class="ar dash" data-p="${p}" points="${pts}"/>`;
  const AR = (pts, p) => `<polyline class="ar" data-p="${p}" points="${pts}" marker-end="url(#ah)"/>`;

  // ---------- Figure 1: wiper control and park switch ----------
  const FIG1 = () => { const D = ETO.D;
    const s =
      D.box(20, 40, 140, 50, 'Supply', 'bridge distribution', 'ps', 'p') +
      D.w('160,65 218,65', 'p') +
      D.box(220, 40, 170, 50, 'Wiper control', 'off / slow / fast / int', 'ctl', 'p') +
      D.w('390,65 438,65', 'r') +
      D.box(440, 40, 140, 50, 'Wiper motor', 'with gearbox', 'mot', 'm') +
      AR('580,65 618,65', 'm') +
      D.box(620, 40, 120, 50, 'Arm & blade', 'sweeps the glass', 'arm', 'm') +
      D.w('510,90 510,168', 'k') + D.dot(510, 90) +
      D.box(440, 170, 140, 50, 'Park switch', 'cam on the motor', 'park', 'k') +
      SG('440,195 305,195 305,92', 'k');
    return ETO.fig({ id: 'park', title: 'Wiper control and park switch (simplified – step through)', w: 760, h: 240, minw: 620, svg: s,
      steps: [
        { t: 'Switch on', d: 'The selector is set to slow, fast or intermittent. Supply goes through the wiper control to the motor.', live: ['p', 'r', 'm'] },
        { t: 'Runs', d: 'The motor drives the arm through its gearbox. On intermittent the control pauses between wipes – the interval setting is in the maker’s manual.', live: ['p', 'r', 'm', 'k'] },
        { t: 'Switch off', d: 'The selector is off, but the blade is part-way across the glass. The park switch on the motor keeps feeding the motor until the arm reaches the park position.', live: ['p', 'r', 'm', 'k'] },
        { t: 'Parked', d: 'At the park position the cam opens the park switch and the motor stops, with the blade clear of the view. If a blade stops anywhere else, suspect the park switch or its wiring.', live: [] }],
      keys: {
        ps: ['Supply', 'From the bridge distribution panel. Check the voltage on the drawings – 12 V and 24 V wiper motors are not interchangeable (maker information, from search results).'],
        ctl: ['Wiper control', 'Speed selector, intermittent timer and wash button. Rec 95 examples place the controls for window wipers, washing and heating at the workstation for monitoring.'],
        mot: ['Wiper motor', 'Electric motor with gearbox. IACS Rec 95 asks for heavy-duty blade type wipers and refers to ISO 17899, marine electric window wipers.'],
        arm: ['Arm and blade', 'Blades wear and harden – replace them before they smear. A catwalk or other means should allow wiper maintenance and manual cleaning (Rec 95 B 6.5.1).'],
        park: ['Park switch', 'Cam-operated contact on the motor. It keeps the motor running after switch-off until the blade reaches the park position (maker information, from search results). Park side and sweep angle are set on the motor – follow the maker’s manual.'] } }); };

  // ---------- Figure 2: bridge window layout ----------
  const FIG2 = () => { const D = ETO.D;
    const s =
      '<path class="hull" fill="none" d="M20 30 H740 V140 H20 Z"/>' +
      D.t(380, 22, 'Bridge front windows – seen from inside', 'lb') +
      D.box(40, 50, 120, 70, 'Window', 'clear-view screen', 'cvs') +
      D.box(180, 50, 120, 70, 'Window', 'wiper + wash', 'wip') +
      D.box(320, 50, 120, 70, 'Window', 'heated + wiper', 'heat') +
      D.box(460, 50, 120, 70, 'Window', 'wiper + wash', 'wip2') +
      D.box(600, 50, 120, 70, 'Window', 'sunscreen', 'sun') +
      DL('100,120 100,165 660,165', 'x') + DL('240,120 240,165', 'x') + DL('380,120 380,200', 'x') + DL('520,120 520,165', 'x') + DL('660,120 660,165', 'x') +
      D.dot(240, 165) + D.dot(380, 165) + D.dot(520, 165) +
      D.box(20, 200, 180, 56, 'Power supply', 'bridge distribution', 'ps') +
      D.w('200,228 278,228', 'x') +
      D.box(280, 200, 200, 56, 'Control panel', 'wipers, wash, heating', 'panel') +
      SG('480,228 558,228', 'x') +
      D.box(560, 200, 180, 56, 'Fresh-water wash', 'tank + pump', 'wash');
    return ETO.fig({ id: 'layout', title: 'Bridge windows and their equipment (simplified – tap a part)', w: 760, h: 270, minw: 620, svg: s,
      keys: {
        cvs: ['Clear-view screen', 'A glass disc spun by a motor so that spray and rain are thrown off; often heated (from search results). Rec 95: not in the windows in front of the manual steering position and radars, and not more than one each side of the centre line, available for conning.'],
        wip: ['Wiper window', 'SOLAS V/22.1.9.4: a clear view through at least two of the front windows, and depending on the bridge configuration more, at all times, regardless of weather.'],
        heat: ['Heated window', 'De-icing and de-misting by heated glass or other means (Rec 95 B 6.5.1). The pane carries a heating element or film – see the heated-window drawing below.'],
        wip2: ['Wiper window', 'The clear-view windows should include windows within the field of vision for conning from the workplaces used by the bridge team and the pilot (Rec 95 B 6.5).'],
        sun: ['Sunscreen', 'Roller-blind sunscreens with minimum colour distortion (Rec 95 B 6.5.1). Polarised and tinted windows must not be fitted (SOLAS V/22.1.9.3).'],
        ps: ['Power supply', 'From the bridge distribution panel – check the drawings for which panel and breaker feed wipers, clear-view screens and heating.'],
        panel: ['Control panel', 'Wiper speeds, wash and heating switches. Its lighting and indications must dim for night work – see Lighting Systems.'],
        wash: ['Fresh-water wash', 'Fresh-water window washing (Rec 95 B 6.5.1): a tank and a small pump feed nozzles at the wipers. Keep the tank filled and protect it from freezing.'] } }); };

  // ---------- Figure 3: heated window controller ----------
  const FIG3 = () => { const D = ETO.D;
    const s =
      D.box(20, 60, 140, 50, 'Supply', 'bridge panel', 'ps') +
      D.w('160,85 198,85', 'x') +
      D.box(200, 60, 170, 50, 'Controller', 'on / off + thermostat', 'ctl') +
      D.w('370,85 418,85', 'x') +
      D.box(420, 60, 150, 50, 'Overheat cut-out', 'opens if too hot', 'cut') +
      D.w('570,85 608,85', 'x') +
      D.box(610, 40, 130, 130, 'Heated glass', 'element / film', 'el') +
      DL('675,170 675,205 572,205', 'x') +
      D.box(420, 180, 150, 50, 'Temperature sensor', 'in the pane', 'sen') +
      SG('420,205 285,205 285,112', 'x');
    return ETO.fig({ id: 'heat', title: 'Heated window – typical control (simplified – tap a part)', w: 760, h: 250, minw: 620, svg: s,
      keys: {
        ps: ['Supply', 'From the bridge panel. Window heating can draw a high current – check the cable and breaker sizes on the drawings.'],
        ctl: ['Controller', 'Switches the heating on and off and holds the glass temperature from the sensor signal (typical arrangement – maker information, from search results). Follow the maker’s manual for set points.'],
        cut: ['Overheat cut-out', 'Some controllers have over-temperature protection and alarm (maker information, from search results). Never bridge or bypass it.'],
        el: ['Heated glass', 'Heating element or conductive film in the laminated pane. ISO 3434 covers heated glass panes for ships’ rectangular windows, including the heating circuit (title from search results).'],
        sen: ['Temperature sensor', 'Built into the pane. A failed sensor can stop the heating or let the glass overheat – check it against the maker’s values.'] } }); };

  const SRC = [
    ['IACS – Recommendation No. 95, application of SOLAS V/15 bridge design, equipment arrangement and procedures (Rev.1 2022)', 'https://iacs.s3.af-south-1.amazonaws.com/wp-content/uploads/2022/05/20154015/rec95rev1.pdf'],
    ['UK MCA – MGN 610, SOLAS chapter V guidance (2020)', 'https://assets.publishing.service.gov.uk/media/5f2140d3e90e071a603d33b3/MGN_610_2020.pdf'],
    ['IMO – Resolution MSC.86(70), annex 1: performance standards for sound reception systems', 'https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/MSCResolutions/MSC.86(70).pdf'],
    ['IMO – MSC.1/Circ.1350/Rev.1, unified interpretations of SOLAS chapter V (bridge wing view)', 'https://www.traficom.fi/files/media/regulation/22703-MSC_1-Circ_1350_rev_1_-_Tulkinta_SOLAS_V_22_1_6_Rev_1.pdf']];

  const S = [
    ['overview', '🪟', 'Overview', () =>
      '<p>The officer of the watch must be able to see out of the bridge in any weather. Wipers, fresh-water wash, clear-view screens, heated glass and sunscreens keep the front windows clear. On a totally enclosed bridge a sound reception system brings outside sound signals in. All of these are small electrical systems the ETO looks after.</p>' +
      L([
        'Window and visibility rules: SOLAS V/22. The UK MCA explains that regulation 22 applies to ships of 55 m and over in length overall built on or after 1 July 1998 (MGN 610).',
        'Design guidance: IACS Recommendation 95, section B 6.',
        'Other bridge equipment: ' + A('navlights.html', 'Navigation Lights') + ', ' + A('bam.html', 'Bridge Alert Management') + ', ' + A('lightingguide.html', 'Lighting Systems') + '.']) + NOTE
    ],
    ['why', '👁️', 'Why clear view matters', () =>
      L([
        'SOLAS V/22.1.9.4 asks for a clear view through at least two of the front windows, and depending on the bridge configuration more clear-view windows, at all times, regardless of weather (quoted in IACS Rec 95 B 6.5 and MGN 610).',
        'Those windows should include windows within the field of vision for conning, from the workplaces used by the bridge team and the pilot (Rec 95 B 6.5).',
        'Polarised and tinted windows must not be fitted (SOLAS V/22.1.9.3). The UK permits only clear, toughened glass (MGN 610).',
        'Front windows should be inclined, top out, at 10° to 25° to help avoid reflections (Rec 95 B 6.1).',
        'Rec 95 B 6.5.1 lists the means: roller-blind sunscreens with minimum colour distortion, heavy-duty blade type wipers, fresh-water window washing and efficient de-icing and de-misting – or other means.',
        'A wiper out of action on a clear-view window is a navigation safety defect – report it to the master at once.']) + NOTE
    ],
    ['wipers', '🌧️', 'Wipers', () =>
      FIG1() +
      L([
        'Usually several speeds plus intermittent, and a wash button that runs the pump and the wipers together.',
        'The park switch keeps the motor running after switch-off until the blade is parked clear of the view (maker information, from search results).',
        'Park side and sweep angle are set on the motor or the linkage – set them as the maker’s manual says after replacing a motor.',
        'Wiper motors are exposed to sea spray and ice – check the seals and the cable glands.',
        'Rec 95 refers to ISO 17899, marine electric window wipers. Motors in general: ' + A('motorguide.html', 'Electric Motors') + '.']) + NOTE
    ],
    ['cvs', '🌀', 'Clear-view screens', () =>
      L([
        'A glass disc set in the window and spun by a motor, so that spray and rain are thrown off by centrifugal force; often heated against icing (from search results).',
        'Rec 95 B 6.5.2: if fitted, not in the windows in front of the manual steering position and the radars, and not more than one each side of the centre line, available for conning.',
        'Keep hands and tools clear of the disc while it can run. Isolate before cleaning or adjusting.',
        'Noise, vibration or a disc that slows down points to bearing or motor trouble – see the maker’s manual.']) + NOTE
    ],
    ['heated', '🔥', 'Heated windows', () =>
      FIG3() +
      L([
        'De-icing and de-misting can be done by heated glass, warm air or other means (Rec 95 B 6.5.1 – “or other means”).',
        'Heated panes carry an element or conductive film and usually a built-in temperature sensor; the controller holds the glass temperature (typical arrangement from maker information and search results – check your maker’s manual).',
        'Never bridge an overheat cut-out. Overheated glass can crack.',
        'Measure the element resistance and the insulation only as the maker allows – some films are delicate. Insulation testing: ' + A('irtesting.html', 'Insulation Resistance Testing') + '.']) + NOTE
    ],
    ['sound', '🔊', 'Sound reception (enclosed bridges)', () =>
      '<p>On a totally enclosed bridge the officer of the watch cannot hear sound signals from other ships. SOLAS V/19.2.1.8 asks for a sound reception system, or other means, so that the officer can hear sound signals and find their direction (regulation wording from search results).</p>' +
      TB(['MSC.86(70) annex 1 – the system should', 'Detail'], [
        ['Receive', 'Sound signals from all directions in the audio band 70 Hz – 820 Hz'],
        ['Reproduce', 'Incoming signals inside the bridge through at least one loudspeaker, audible at all positions on the bridge'],
        ['Indicate direction', 'At least whether the signal is forward or abaft the beam and from which side – for example by at least four microphones and separate channels'],
        ['Suppress noise', 'Suppress unwanted background noise and let meaningful sounds through'],
        ['Volume', 'One volume control only; able to set the signal at least 10 dB(A) above the bridge noise level'],
        ['Display', 'Visual indication of the signal and its direction for at least 3 s, visible at least from the conning position'],
        ['Microphones', 'As far from the ship’s noise sources as practicable, with wind noise and vibration reduced']]) +
      L(['Applies to systems installed on or after 1 January 2000 (MSC.86(70)).']) + NOTE
    ],
    ['supply', '🔌', 'Power supply & panels', () =>
      FIG2() +
      L([
        'Wipers, wash pump, clear-view screens and window heating are fed from the bridge distribution – check the drawings for each panel and breaker.',
        'Window heating can be the largest load on the bridge – check cable and breaker sizes before changing anything.',
        'Control panels and indications must dim for night work, so they do not spoil the watch’s night vision – see ' + A('lightingguide.html', 'Lighting Systems') + '.',
        'Rec 95 examples place the controls for window wipers, washing and heating at the workstation for monitoring.']) + NOTE
    ],
    ['rules', '📜', 'Rules', () =>
      TB(['Rule', 'What it covers'], [
        ['SOLAS V/22.1.9.3', 'No polarised or tinted windows'],
        ['SOLAS V/22.1.9.4', 'Clear view through at least two front windows at all times'],
        ['SOLAS V/19.2.1.8', 'Sound reception system on totally enclosed bridges (wording from search results)'],
        ['MSC.86(70) annex 1', 'Performance standard for sound reception systems'],
        ['IACS Rec 95 B 6', 'Window inclination, framing, wipers, wash, de-icing, sunscreens, clear-view screens'],
        ['ISO 8468', 'Bridge layout – referred to by MGN 610 for windscreen wipers etc.'],
        ['ISO 17899', 'Marine electric window wipers – referred to by Rec 95'],
        ['ISO 3434', 'Heated glass panes for ships’ rectangular windows (title from search results)']]) +
      L(['Statutory equipment overview: ' + A('solasel.html', 'SOLAS Electrical Rules') + '. Inspections: ' + A('psc.html', 'Port State Control') + '.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'Which windows are the required clear-view windows, and what keeps each one clear.',
        'Where the wiper, wash, clear-view screen and heating supplies come from.',
        'How to park a wiper by hand and how to set the park position after a motor change.',
        'Wash tank level and freezing protection before cold-weather passages.',
        'The sound reception system: microphones, loudspeaker, direction display and the volume control.',
        'Keep spare blades, a spare wiper motor or its parts if the ship carries them, and fuses.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance', () =>
      TB(['Item', 'Check'], [
        ['Wiper blades', 'Clean sweep without smearing; replace hard or torn blades'],
        ['Wiper motor', 'All speeds, intermittent and park; seals and cable glands'],
        ['Wash system', 'Tank level, pump, nozzles aimed at the glass, no leaks'],
        ['Clear-view screen', 'Runs smoothly without noise; heating if fitted'],
        ['Heated windows', 'Each pane warms; controller and indications work'],
        ['Sound reception', 'Signals heard on all sides, direction shown, microphones clean and undamaged'],
        ['Panels', 'Lamps, dimming and labels']]) +
      L(['Planned maintenance: ' + A('maintenance.html', 'Preventive Maintenance &amp; Spares') + '.']) + NOTE
    ],
    ['trouble', '🔧', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely causes', 'Check'], [
        ['Wiper does not run', 'Supply breaker or fuse, control switch, motor, seized linkage', 'Supply at the motor, then the motor and linkage'],
        ['Wiper does not park', 'Park switch or its wiring, linkage slipped on the shaft', 'Park switch contact and wiring; arm position on the shaft'],
        ['Wiper runs only on one speed', 'Speed selector, motor winding or brush for that speed', 'Selector outputs, then the motor'],
        ['No wash', 'Empty or frozen tank, pump, blocked nozzle', 'Tank, pump supply, nozzles'],
        ['Clear-view screen slow or noisy', 'Bearing, motor, ice', 'Isolate; check by hand as the maker allows'],
        ['Window does not clear of mist or ice', 'Heating supply, controller, sensor, element', 'Supply, controller, sensor and element values per the maker'],
        ['Sound reception gives no direction', 'Microphone or channel fault', 'Each microphone and channel']]) +
      L(['General method: ' + A('troubleshoot.html', 'Troubleshooting Assistant') + '.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>Documents used to check the facts on this page. The wording of SOLAS V/19.2.1.8, how clear-view screens, park switches and heated-glass controllers work, and the ISO 3434 title are from search results – check them against the maker’s manuals. Links open in a new tab; pages can move or change.</p>' + sourceList(SRC)
    ]
  ];
  ETO.page({
    title: 'Bridge Windows, Wipers & Clear-View Screens (Guide)', icon: '🪟', accent: '#1d4ed8',
    subtitle: 'Keeping the bridge front windows clear for the ETO: SOLAS V/22 clear view, wipers and park switches, fresh-water wash, clear-view screens, heated windows, the sound reception system on enclosed bridges, supplies, maintenance and troubleshooting.',
    refs: ['SOLAS V/22', 'IACS Rec 95', 'MSC.86(70)'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
