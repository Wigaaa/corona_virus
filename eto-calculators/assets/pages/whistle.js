(function () {
  const { stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const NOTE = '<p>Summary for orientation only. The ship’s drawings, the maker’s manuals and the flag State and class rules always govern. Warn the bridge and people on deck before testing the whistle, and never work at the whistle on the mast while it can be sounded – isolate the panel output and the air supply first.</p>';
  const SG = (pts, p) => `<polyline class="ar dash" data-p="${p}" points="${pts}" marker-end="url(#ah)"/>`;
  const AR = (pts, p) => `<polyline class="ar" data-p="${p}" points="${pts}" marker-end="url(#ah)"/>`;

  // ---------- Figure 1: whistle system layout ----------
  const FIG1 = () => { const D = ETO.D;
    const s =
      D.box(20, 30, 150, 50, 'Push button', 'wheelhouse', 'pbw') +
      D.box(20, 110, 150, 50, 'Push button', 'port wing', 'pbp') +
      D.box(20, 190, 150, 50, 'Push button', 'starboard wing', 'pbs') +
      SG('170,55 210,55 210,110 248,110', 'x') + SG('170,135 248,135', 'x') + SG('170,215 210,215 210,155 248,155', 'x') +
      D.box(250, 90, 180, 80, 'Whistle control panel', 'manual + fog timer', 'panel') +
      SG('430,100 450,100 450,55 468,55', 'x') +
      D.box(470, 30, 130, 50, 'Solenoid valve', 'air whistle', 'sv') +
      AR('600,55 628,55', 'x') +
      D.box(630, 30, 110, 50, 'Air whistle', 'on the mast', 'wh') +
      D.w('430,135 468,135', 'x') +
      D.box(470, 110, 130, 50, 'Heater', 'valve / whistle', 'ht') +
      D.w('600,135 685,135 685,80', 'x') +
      SG('430,160 450,160 450,215 468,215', 'x') +
      D.box(470, 190, 130, 50, 'Electric whistle', 'if fitted', 'ew') +
      D.box(190, 260, 130, 46, 'Main supply', 'bridge distribution', 'ms') + D.w('255,260 255,170', 'x') +
      D.box(340, 260, 140, 46, 'Emergency supply', 'emergency source', 'es') + D.w('410,260 410,170', 'x');
    return ETO.fig({ id: 'layout', title: 'Whistle system (simplified – tap a part)', w: 760, h: 320, minw: 620, svg: s,
      keys: {
        pbw: ['Push button – wheelhouse', 'IACS Rec 95 lists a whistle control at the workstation for navigating and manoeuvring and at the workstation for monitoring, and a whistle button available at the conning position.'],
        pbp: ['Push button – port wing', 'Rec 95 lists a whistle control button at the docking workstations on the bridge wings.'],
        pbs: ['Push button – starboard wing', 'As the port wing. Test every push button, not only the wheelhouse one.'],
        panel: ['Whistle control panel', 'Manual sounding from the push buttons and an automatic fog-signal timer. Panels can also switch the whistle heater and drive more than one whistle (maker information, from search results).'],
        sv: ['Solenoid valve', 'For an air whistle the panel opens a solenoid valve that lets working air to the whistle (maker information, from search results). See the air whistle drawing below.'],
        wh: ['Whistle', 'Placed as high as practicable; a directional whistle used alone points straight ahead. Own signal at listening posts not over 110 dB(A), and as far as practicable not over 100 dB(A) (COLREG Annex III 1(e)).'],
        ht: ['Heater', 'Keeps the valve and whistle free of ice. Whistle controllers can have a heater output (maker information, from search results).'],
        ew: ['Electric whistle', 'Some ships have an electrically driven whistle instead of, or as well as, an air whistle. Whatever the type, it must meet COLREG Annex III.'],
        ms: ['Main supply', 'From the bridge distribution – see the drawings for the panel and breaker.'],
        es: ['Emergency supply', 'SOLAS lists the whistle among the services the emergency source must supply – see SOLAS Electrical Requirements. On MODUs: 18 h for COLREG lights and sound signals (MODU Code 5.4.6.2).'] } }); };

  // ---------- Figure 2: automatic fog signal ----------
  const FIG2 = () => { const D = ETO.D;
    const s =
      D.box(20, 40, 160, 56, 'Fog signal selector', 'e.g. making way', 'sel', 'a') +
      D.w('180,68 228,68', 'a') +
      D.box(230, 40, 160, 56, 'Fog timer', 'interval ≤ 2 min', 'tim', 't') +
      SG('390,68 438,68', 't') +
      D.box(440, 40, 150, 56, 'Whistle', 'prolonged blast', 'wh', 'w') +
      D.box(230, 160, 160, 56, 'Push button', 'manual signal', 'pb', 'm') +
      SG('390,188 515,188 515,98', 'm');
    return ETO.fig({ id: 'fog', title: 'Automatic fog signal – power-driven vessel making way (step through)', w: 610, h: 236, minw: 560, svg: s,
      steps: [
        { t: 'Select', d: 'In or near restricted visibility the officer of the watch selects the signal for the ship’s condition – here a power-driven vessel making way (COLREG Rule 35(a)).', live: ['a'] },
        { t: 'Timer runs', d: 'The fog timer starts the sequence. Fog-signal controllers offer the COLREG sequences as options (maker information, from search results).', live: ['a', 't'] },
        { t: 'Blast', d: 'One prolonged blast – a blast of four to six seconds (Rule 32(c)).', live: ['a', 't', 'w'] },
        { t: 'Repeat', d: 'The blast repeats at intervals of not more than 2 minutes (Rule 35(a)) until the timer is switched off.', live: ['a', 't'] },
        { t: 'Manual signal', d: 'A push button sounds the whistle at once, for example a manoeuvring signal under Rule 34. How the timer behaves during manual use depends on the panel – check the maker’s manual.', live: ['m', 'w'] }],
      keys: {
        sel: ['Fog signal selector', 'Sets which Rule 35 signal the timer gives – making way, stopped, restricted vessel and so on. See the table in the Fog timer section.'],
        tim: ['Fog timer', 'Gives the blasts at the set interval. COLREG sets the maximum interval: not more than 2 minutes for the whistle signals in Rule 35.'],
        wh: ['Whistle', 'Short blast about 1 s; prolonged blast 4 to 6 s (Rule 32).'],
        pb: ['Push button', 'Manual sounding is always available. If whistles are more than 100 m apart, only one is used for manoeuvring and warning signals (Rule 34(f)).'] } }); };

  // ---------- Figure 3: air whistle control ----------
  const FIG3 = () => { const D = ETO.D;
    const s =
      D.box(20, 50, 140, 50, 'Air receiver', 'working air', 'rec') +
      AR('160,75 198,75', 'x') +
      D.box(200, 50, 140, 50, 'Reducing valve', 'set pressure', 'rv') +
      AR('340,75 378,75', 'x') +
      D.box(380, 50, 150, 50, 'Solenoid valve', 'heated body', 'sv') +
      AR('530,75 588,75', 'x') +
      D.box(590, 50, 150, 50, 'Air whistle', 'sounds while open', 'wh') +
      D.box(380, 170, 150, 50, 'Whistle panel', 'valve + heater outputs', 'panel') +
      SG('455,170 455,102', 'x');
    return ETO.fig({ id: 'air', title: 'Air whistle control (simplified – tap a part)', w: 760, h: 240, minw: 620, svg: s,
      keys: {
        rec: ['Air receiver', 'Working air from the ship’s compressed air system – see Air Compressors. Drain water from the line so it cannot freeze in the valve.'],
        rv: ['Reducing valve', 'Sets the air pressure for the whistle as the maker states. Wrong pressure changes the sound.'],
        sv: ['Solenoid valve', 'Opened by the whistle panel. The whistle sounds while it is open (maker information, from search results). A heated body stops it freezing.'],
        wh: ['Air whistle', 'Fundamental frequency set by ship length (COLREG Annex III 1(b)). If replaced, the new whistle must meet Annex III for this ship’s length.'],
        panel: ['Whistle panel', 'Drives the solenoid valve from the push buttons and the fog timer, and supplies the heater.'] } }); };

  const SRC = [
    ['UK – The Merchant Shipping (Distress Signals and Prevention of Collisions) Regulations 1989, schedule: COLREG Part D and Annex III (as amended by A.464(XII) and A.626(15))', 'https://www.legislation.gov.uk/uksi/1989/1798/schedule/made'],
    ['UK – same regulations, Annex III: technical details of sound signal appliances', 'https://www.legislation.gov.uk/uksi/1989/1798/schedule/part/8/made'],
    ['IACS – Recommendation No. 95, bridge design, equipment arrangement and procedures (Rev.1 2022)', 'https://iacs.s3.af-south-1.amazonaws.com/wp-content/uploads/2022/05/20154015/rec95rev1.pdf'],
    ['IMO – Resolution A.1023(26), 2009 MODU Code (emergency source, 5.4.6)', 'https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/AssemblyDocuments/A.1023(26).pdf']];

  const S = [
    ['overview', '📯', 'Overview', () =>
      '<p>The ship’s whistle gives the manoeuvring, warning and restricted-visibility signals of the COLREGs. The ETO looks after its control panel, push buttons, fog timer, solenoid valves, heaters and supplies.</p>' +
      L([
        'Whistle: any sound signalling appliance that can produce the prescribed blasts and meets COLREG Annex III. Short blast about 1 s; prolonged blast 4 to 6 s (Rule 32).',
        'A vessel of 12 m or more carries a whistle and a bell; 100 m or more also a gong whose tone cannot be confused with the bell (Rule 33 as published in the UK 1989 text).',
        'Related: ' + A('navlights.html', 'Navigation Lights') + ' (the manoeuvring light is linked to whistle signals), ' + A('bridgewin.html', 'Bridge Windows, Wipers &amp; Clear-View Screens') + ' (sound reception system), ' + A('aircomp.html', 'Air Compressors &amp; Air System') + '.']) + NOTE
    ],
    ['annex3', '📏', 'COLREG Annex III – whistles', () =>
      TB(['Ship length', 'Fundamental frequency', '1/3-octave level at 1 m', 'Audibility range (for information)'], [
        ['200 m or more', '70 – 200 Hz', '143 dB', '2 nm'],
        ['75 m to under 200 m', '130 – 350 Hz', '138 dB', '1.5 nm'],
        ['20 m to under 75 m', '250 – 700 Hz', '130 dB', '1 nm'],
        ['Under 20 m', '250 – 700 Hz', '120 dB', '0.5 nm']]) +
      L([
        'Fundamental frequency within 70 – 700 Hz; audibility is set by frequencies within 180 – 700 Hz (±1 %) (Annex III 1(a)). Sound level is in dB referred to 2 × 10⁻⁵ N/m².',
        'Audibility ranges are typical, for still air; strong wind or high background noise can reduce them a lot (1(c)).',
        'Directional whistle: not more than 4 dB below the axis level within ±45°, and not more than 10 dB below in any other horizontal direction (1(d)).',
        'Placed as high as practicable; own signal at the listening posts not over 110 dB(A), and as far as practicable not over 100 dB(A) (1(e)).',
        'Whistles more than 100 m apart must not be sounded together (1(f)). A combined whistle system – whistles not more than 100 m apart, sounded together, frequencies at least 10 Hz apart – counts as one whistle (1(g)).']) + NOTE
    ],
    ['bell', '🔔', 'Bell & gong', () =>
      L([
        'Bell or gong: at least 110 dB at 1 m (Annex III 2(a)).',
        'Bell mouth at least 300 mm for vessels of 20 m or more; at least 200 mm for 12 m to under 20 m (2(b)).',
        'A power-driven bell striker is recommended for constant force, but manual operation must be possible (2(b)). Manual sounding of the prescribed signals must always be possible (Rule 33(a)).',
        'At anchor: ring the bell rapidly for about 5 s at intervals of not more than 1 minute; on 100 m or more the bell is forward and the gong aft, sounded right after the bell (Rule 35(g)).']) + NOTE
    ],
    ['types', '🎺', 'Whistle types', () =>
      FIG3() +
      TB(['Type', 'How it works', 'ETO points'], [
        ['Air whistle', 'Working air through a solenoid valve to the whistle (maker information, from search results)', 'Air supply, reducing valve, solenoid coil, heater, water in the line'],
        ['Electric whistle', 'Electrically driven sound unit with its own amplifier or driver (maker information, from search results)', 'Supply, driver, sound unit, cabling, heater if fitted'],
        ['Steam whistle', 'Older ships – steam valve, often solenoid-operated', 'Valve coil and heater; steam supply is the engineers’']]) +
      L(['Whatever the type, it must meet Annex III for the ship’s length – a replacement must be approved for it.']) + NOTE
    ],
    ['panel', '🎛️', 'Control panel & push buttons', () =>
      FIG1() +
      L([
        'IACS Rec 95 lists whistle controls at the workstations for navigating and manoeuvring and for monitoring, whistle control buttons at the docking workstations on the bridge wings, and a whistle button available at the conning position.',
        'If whistles are more than 100 m apart, only one is used for manoeuvring and warning signals (Rule 34(f)) – the panel selection must allow this.',
        'Panel indications must dim for night work – see ' + A('lightingguide.html', 'Lighting Systems') + '.']) + NOTE
    ],
    ['fog', '🌫️', 'Fog timer', () =>
      FIG2() +
      TB(['Condition (Rule 35)', 'Signal', 'Interval'], [
        ['Power-driven, making way', 'One prolonged blast', 'Not more than 2 min'],
        ['Power-driven, underway but stopped', 'Two prolonged blasts, about 2 s apart', 'Not more than 2 min'],
        ['NUC, RAM, CBD, sailing, fishing, towing or pushing', 'One prolonged + two short', 'Not more than 2 min'],
        ['Manned towed vessel (last of the tow)', 'One prolonged + three short', 'Not more than 2 min'],
        ['At anchor', 'Bell rapidly about 5 s (gong aft on 100 m+); may add short–prolonged–short', 'Not more than 1 min'],
        ['Aground', 'Bell (and gong) as at anchor, plus three separate strokes before and after', 'As at anchor']]) +
      L(['Check that every sequence the timer offers matches Rule 35, and that the interval is not longer than the rule allows.']) + NOTE
    ],
    ['heat', '❄️', 'Whistle heating', () =>
      L([
        'Ice in the whistle, valve or air line can silence it when it is needed most. Whistle controllers can have a heater output for the valve and whistle (maker information, from search results).',
        'Check the heater works before cold-weather passages: supply, current and a warm valve body.',
        'Drain water from the air line so it cannot freeze.']) + NOTE
    ],
    ['supply', '🔌', 'Power supply & emergency source', () =>
      L([
        'Normal supply from the bridge distribution – check the drawings for panel and breaker.',
        'SOLAS lists the whistle among the services the emergency source must supply – see ' + A('solasel.html', 'SOLAS Electrical Rules') + ' for the periods.',
        'MODUs: the emergency source supplies the navigation lights, other lights and sound signals required by COLREG for 18 h (MODU Code 5.4.6.2).',
        'Emergency switchboard: ' + A('switchboards.html', 'Main &amp; Emergency Switchboards') + '.']) + NOTE
    ],
    ['rules', '📜', 'Rules', () =>
      TB(['Rule', 'What it covers'], [
        ['COLREG Rule 32', 'Whistle, short blast, prolonged blast'],
        ['COLREG Rule 33', 'Whistle, bell and gong to carry'],
        ['COLREG Rule 34', 'Manoeuvring and warning signals'],
        ['COLREG Rule 35', 'Signals in restricted visibility'],
        ['COLREG Annex III', 'Technical details of whistles, bells and gongs'],
        ['SOLAS II-1 (emergency source)', 'Whistle supplied from the emergency source'],
        ['IACS Rec 95', 'Where whistle controls go on the bridge']]) +
      L(['Inspections: ' + A('psc.html', 'Port State Control') + '.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'Where every push button is, and that each one works.',
        'The whistle type, its solenoid valve or driver, and where its heater is fed from.',
        'The fog timer sequences and how to set them.',
        'The main and emergency supplies to the panel.',
        'How to isolate the whistle safely before work on the mast.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance', () =>
      TB(['Item', 'Check'], [
        ['Whistle', 'Sounds from every push button; clear tone'],
        ['Fog timer', 'Each sequence and interval correct'],
        ['Solenoid valve / driver', 'Opens and closes cleanly; no air leak'],
        ['Heater', 'Current drawn, valve body warm'],
        ['Air line', 'Drained; reducing valve setting'],
        ['Emergency supply', 'Whistle works on the emergency source'],
        ['Bell / gong', 'Striker (if power-driven) and manual operation']]) +
      L(['Planned maintenance: ' + A('maintenance.html', 'Preventive Maintenance &amp; Spares') + '.']) + NOTE
    ],
    ['trouble', '🔧', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely causes', 'Check'], [
        ['No sound from any button', 'Panel supply, solenoid coil or driver, air supply', 'Supply at the panel, output to the valve, air pressure'],
        ['One push button dead', 'Button, cable, panel input', 'Button contact and cable to the panel'],
        ['Weak or wrong tone', 'Low air pressure, water or ice, damaged whistle', 'Reducing valve, drain, heater, whistle'],
        ['Whistle will not stop', 'Stuck button, stuck solenoid valve, timer fault', 'Isolate; then button, valve and timer'],
        ['Fog timer wrong interval', 'Setting or timer fault', 'Settings against Rule 35; maker’s manual'],
        ['Silent after blackout', 'Not on the emergency supply as it should be', 'Emergency supply to the panel']]) +
      L(['General method: ' + A('troubleshoot.html', 'Troubleshooting Assistant') + '.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>Documents used to check the facts on this page. The COLREG text is from the UK 1989 regulations (COLREG as amended by A.464(XII) and A.626(15)) – check the current consolidated COLREG for later amendments. How air and electric whistles, solenoid valves, heaters and fog timers work is from makers’ information found in search results – check your maker’s manual. Links open in a new tab; pages can move or change.</p>' + sourceList(SRC)
    ]
  ];
  ETO.page({
    title: 'Ship’s Whistle & Sound Signals (Guide)', icon: '📯', accent: '#1d4ed8',
    subtitle: 'The ship’s whistle for the ETO: COLREG Annex III frequencies and levels, bell and gong, air and electric whistles, control panel and push buttons, the automatic fog timer, heating, emergency supply, maintenance and troubleshooting.',
    refs: ['COLREG Rules 32–35', 'COLREG Annex III', 'IACS Rec 95'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
