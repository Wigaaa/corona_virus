(function () {
  const { stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const NOTE = '<p>Summary for orientation only. The ITU Radio Regulations, the flag State’s GMDSS rules and the maker’s manual always govern. Never transmit a live distress alert to test, switch the transmitter off and earth the antenna before working aloft, and keep clear of MF/HF antennas while transmitting – they carry high RF voltage.</p>';
  const SG = (pts, p) => `<polyline class="ar dash" data-p="${p}" points="${pts}" marker-end="url(#ah)"/>`;

  // ---------- Figure 1: VHF installation ----------
  const FIG1 = () => { const D = ETO.D;
    const s =
      D.box(20, 30, 160, 50, 'VHF antenna', 'voice + DSC', 'ant') +
      D.box(20, 110, 160, 50, 'Ch 70 antenna', 'DSC watch, if separate', 'ant70') +
      D.w('180,55 215,55 215,90 248,90') + D.w('180,135 215,135 215,120 248,120') +
      D.box(250, 70, 190, 80, 'VHF DSC unit', 'bridge – distress button', 'unit') +
      SG('440,85 478,85 478,55 518,55', 'x') +
      D.box(520, 30, 200, 50, 'Remote handset', 'e.g. bridge wing', 'rem') +
      SG('518,135 495,135 495,110 442,110', 'x') +
      D.box(520, 110, 200, 50, 'GNSS', 'position + time', 'gnss') +
      SG('440,140 465,140 465,215 518,215', 'x') +
      D.box(520, 190, 200, 50, 'BAM', 'alerts to the bridge', 'bam') +
      D.box(200, 230, 140, 46, 'Main supply', 'main source', 'ms') + D.w('270,230 270,150') +
      D.box(360, 230, 140, 46, 'Alternative', 'reserve source', 'alt') + D.w('430,230 430,195 410,195 410,150');
    return ETO.fig({ id: 'vhf', title: 'VHF DSC installation (simplified – tap a part)', w: 740, h: 290, minw: 620, svg: s,
      keys: {
        ant: ['VHF antenna', 'Vertically polarised and as far as practicable omnidirectional (MSC.511(105) B 8).'],
        ant70: ['Channel 70 antenna', 'The installation must have a dedicated DSC watchkeeping facility for a continuous watch on channel 70 (MSC.511(105) A 2.4.6). Many installations use a separate antenna for it – check the drawings.'],
        unit: ['VHF DSC unit', 'Transmitter / receiver, control unit, handset, loudspeaker, DSC facility and ch 70 watch (A 2.4). Output 6 to 25 W, reducible to under 1 W; operational within 5 s of switch-on; transmissions limited to 5 minutes (B 3–5).'],
        rem: ['Remote / extra control unit', 'Control from the position where the ship is normally navigated has priority; other units show that the equipment is in use (A 4.1).'],
        gnss: ['GNSS', 'The DSC facility updates position and time automatically from an electronic position-fixing aid, built-in or by an IEC 61162 interface (D 1.2.5). See GNSS Receivers.'],
        bam: ['BAM', 'Interface for bridge alert management to MSC.302(87) (A 5.2). See Bridge Alert Management.'],
        ms: ['Main supply', 'Powered from the ship’s main source of electrical energy (A 3).'],
        alt: ['Alternative source', 'It must also be possible to operate it from an alternative source (A 3). Reserve source and emergency source: see the GMDSS guide.'] } }); };

  // ---------- Figure 2: MF/HF installation ----------
  const FIG2 = () => { const D = ETO.D;
    const s =
      D.box(20, 30, 160, 46, 'Receive antenna', 'DSC watch', 'rxa') + D.w('180,53 238,53') +
      D.box(240, 28, 170, 50, 'DSC watch receiver', 'scans distress channels', 'wr') +
      D.box(20, 110, 160, 46, 'Whip / wire antenna', 'transmit + receive', 'txa') + D.w('100,156 100,188') +
      D.box(20, 190, 160, 46, 'Antenna tuner', 'at the antenna', 'atu') + D.w('180,213 205,213 205,180 238,180') +
      D.box(240, 150, 170, 60, 'MF/HF transceiver', 'DSC + voice · ≥ 60 W', 'trx') +
      SG('410,53 445,53 445,105 478,105', 'x') + SG('410,180 445,180 445,135 478,135', 'x') +
      D.box(480, 90, 180, 60, 'Control unit', 'distress button · MSI', 'cu') +
      D.box(480, 185, 180, 46, 'GNSS', 'position + time', 'gnss') + SG('570,185 570,152', 'x') +
      D.box(240, 260, 150, 46, 'Main supply', 'main source', 'ms') + D.w('315,260 315,210') +
      D.box(420, 260, 170, 46, 'Alternative', 'incl. reserve source', 'alt') + D.w('505,260 505,245 380,245 380,210');
    return ETO.fig({ id: 'mf', title: 'MF/HF DSC installation (simplified – tap a part)', w: 680, h: 320, minw: 600, svg: s,
      keys: {
        rxa: ['Receive antenna', 'For the DSC watch receiver – often separate from the transmit antenna. Check the drawings.'],
        wr: ['DSC watch receiver', 'Dedicated continuous watch on the distress channels. A scanning receiver must scan all selected channels within 2 s and stop only on a 100-baud dot pattern (MSC.512(105) A 2.4.7).'],
        txa: ['Whip / wire antenna', 'Carries high RF voltage when transmitting – insulators must be clean and intact. Keep people clear.'],
        atu: ['Antenna tuner', 'Matches the antenna to the transmitter on each frequency (general radio practice). Manually tuned equipment must have indicators for accurate, rapid tuning (MSC.512(105) A 4.2.2).'],
        trx: ['MF/HF transceiver', 'At least 60 W (PEP for voice, mean power for DSC/NBDP) on any frequency; if over 400 W on MF it must be reducible to 400 W (B 3). Transmission time limited to 5 minutes (B 5.1). Antenna current or power indicated (A 4.2.1).'],
        cu: ['Control unit', 'Distress alerts and distress / safety communications from, or close to, the position where the ship is normally navigated (A 4.1.1). Includes MSI and SAR information reception (A 2.4.5).'],
        gnss: ['GNSS', 'Valid GNSS position and time must be available at all times; loss of position gives an indication (A 2.10).'],
        ms: ['Main supply', 'Powered from the ship’s main source (A 3.1).'],
        alt: ['Alternative source', 'Must also operate from an alternative source including a reserve source (A 3.1). Heated parts such as crystal ovens keep their supply when other supplies are off; operating temperature within 5 minutes (A 3.3).'] } }); };

  // ---------- Figure 3: DSC distress alert ----------
  const FIG3 = () => { const D = ETO.D;
    const s =
      D.box(20, 40, 150, 56, 'Distress button', 'under spring lid', 'btn', 'b') +
      D.w('170,68 218,68', 'b') +
      D.box(220, 40, 150, 56, 'DSC unit', 'MMSI + position + time', 'dsc', 'd') +
      SG('370,68 418,68', 'd') +
      D.box(420, 40, 170, 56, 'Coast stations', 'and ships in range', 'cs', 's') +
      D.box(220, 160, 150, 56, 'Voice', 'ch 16 / 2182 kHz', 'voice', 'v') +
      D.w('295,96 295,158', 'v');
    return ETO.fig({ id: 'dsc', title: 'DSC distress alert (step through)', w: 610, h: 236, minw: 560, svg: s,
      steps: [
        { t: 'Lift the lid', d: 'The spring-loaded lid over the red DISTRESS button is the first of two independent actions (MSC.511(105) A 2.8).', live: ['b'] },
        { t: 'Press 3 s', d: 'Hold the button for at least 3 seconds: a flashing light and intermittent sound start at once. Release early and nothing is sent (A 2.7).', live: ['b'] },
        { t: 'Alert sent', d: 'After 3 s the alert is transmitted; the light goes steady and the sound stops. The alert carries the ship’s self-identification (MMSI) and its position and time from GNSS (A 2.7; D 1.2.5).', live: ['b', 'd', 's'] },
        { t: 'Voice', d: 'Distress traffic follows by radiotelephony – VHF channel 16 or the MF voice frequency 2182 kHz. Follow the GMDSS distress procedure and the master’s orders.', live: ['b', 'd', 's', 'v'] }],
      keys: {
        btn: ['Distress button', 'Red, marked DISTRESS, single purpose, separate from other keys, protected by a hinged spring-loaded lid – no seal to break (A 2.6–2.7).'],
        dsc: ['DSC unit', 'Self-identification is stored and cannot easily be changed by the user (A 4.3.3). Distress initiation overrides any other operation (A 4.3.2).'],
        cs: ['Coast stations and ships', 'Receive the alert by DSC. Received distress and urgency calls give an alarm that cannot be disabled and resets only by hand (A 4.3.5).'],
        voice: ['Voice', 'VHF ch 16 and 70 are distinctively marked on the set where practicable (B 6.1.5); 2182 kHz is readily accessible on MF (MSC.512(105) B 1).'] } }); };

  const SRC = [
    ['IMO – Resolution MSC.511(105), performance standards for shipborne VHF radio installations (2022)', 'https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/MSCResolutions/MSC.511(105).pdf'],
    ['IMO – Resolution MSC.512(105), performance standards for shipborne MF and MF/HF radio installations (2022)', 'https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/MSCResolutions/MSC.512(105).pdf']];

  const S = [
    ['overview', '📻', 'Overview', () =>
      '<p>VHF and MF/HF radios are the ship’s voice and DSC installations for distress, urgency, safety, ship operations and general communications. This guide covers the equipment the ETO maintains; the GMDSS system, sea areas, reserve source and radio log are in the GMDSS guide.</p>' +
      L([
        'VHF installation: SOLAS IV/7.1.1, 7.1.2 and 8.2; MF or MF/HF: SOLAS IV/9, 10 and 11 (as listed in MSC.511(105) and MSC.512(105)).',
        'The 2022 standards apply to sets installed on or after 1 January 2024. Sets installed from 23 November 1996 meet A.803(19) (VHF) or A.804(19) and A.806(19) (MF, MF/HF); older sets meet A.609(15), A.610(15) and A.613(15).',
        'System view: ' + A('gmdss.html', 'GMDSS &amp; Radio Equipment') + '. MSI by radio: ' + A('navtex.html', 'NAVTEX') + '. Antenna earthing: ' + A('lightning.html', 'Lightning Protection &amp; Antenna Earthing') + '.']) + NOTE
    ],
    ['vhf', '📡', 'VHF installation', () =>
      FIG1() +
      TB(['MSC.511(105)', 'Requirement'], [
        ['Bands', 'Simplex 156.025 – 157.425 MHz; duplex transmit 156.025 – 157.325, receive 160.625 – 161.925 MHz (RR appendix 18)'],
        ['DSC', 'On channel 70, with a dedicated continuous ch 70 watch'],
        ['Output power', '6 to 25 W, reducible to under 1 W (optional on ch 70)'],
        ['Start-up', 'Operational within 5 s of switch-on'],
        ['Transmit limit', 'Non-locking press-to-talk; transmission limited to 5 minutes'],
        ['Channel change', 'Within 5 s; transmit/receive switching within 0.3 s; no transmission while switching'],
        ['Receiver', 'Sensitivity 2 µV e.m.f. for 20 dB SINAD; at least 2 W to the loudspeaker'],
        ['Display', 'Channel number readable in all lighting; ch 16 and 70 distinctively marked where practicable'],
        ['SWR', 'Survives open or short antenna; high SWR may reduce power and must give an alert']]) +
      L(['🧊 See it in 3D, with both antennas open: ' + A('vhfradio3d.html', 'VHF Radio & Antenna 3D Model') + '.']) + NOTE
    ],
    ['mfhf', '🗼', 'MF/HF installation', () =>
      FIG2() +
      TB(['Item', 'MSC.512(105)'], [
        ['MF band', '1605 – 4000 kHz; 2182 kHz voice, 2187.5 kHz DSC distress and 2177 kHz DSC routine readily accessible'],
        ['MF/HF band', '1605 – 27 500 kHz'],
        ['Voice distress frequencies', '2182, 4125, 6215, 8291, 12 290, 16 420 kHz'],
        ['DSC distress frequencies', '2187.5, 4207.5, 6312, 8414.5, 12 577, 16 804.5 kHz'],
        ['Output power', 'At least 60 W; over 400 W on MF must be reducible to 400 W'],
        ['Frequency tolerance', '±10 Hz'],
        ['Transmit limit', 'Continuous transmission limited to 5 minutes'],
        ['Watch', 'Dedicated DSC watch; scanning receiver covers all selected channels within 2 s'],
        ['Indicators', 'Antenna current or power delivered to the antenna']]) +
      L(['The installation also receives MSI and SAR related information (A 2.4.5) – see ' + A('navtex.html', 'NAVTEX') + ' and the GMDSS guide for EGC.']) + NOTE
    ],
    ['dsc', '🔴', 'DSC basics', () =>
      FIG3() +
      L([
        'DSC calls carry categories: distress, urgency and safety; ship operational; general (MSC.511(105) A 2.2).',
        'Self-identification (MMSI) is stored in the DSC unit and cannot easily be changed by the user (A 4.3.3).',
        'Received distress and urgency calls give an alarm that cannot be disabled and resets only by hand (A 4.3.5).',
        'Routine testing of the DSC facility must be possible without radiating a signal (A 4.3.4).',
        'At least 20 received distress messages stored if not printed; erased 48 h after reception (D 2).',
        'False alerts: see ' + A('gmdss.html', 'GMDSS &amp; Radio Equipment') + ' – False distress alerts.']) + NOTE
    ],
    ['antennas', '📶', 'Antennas, coax & tuners', () =>
      L([
        'VHF antennas: vertically polarised, as far as practicable omnidirectional (MSC.511(105) B 8). Separate them from each other and from the radar and satcom antennas as the makers state.',
        'Both standards: the transmitter must survive open- or short-circuited antenna terminals; high SWR may reduce power automatically and must raise an alert (MSC.511 B 7, MSC.512 B 7).',
        'High VSWR means power reflected back – look for a wet connector, damaged coax, broken antenna, dirty insulator or failed tuner (general radio practice).',
        'MF/HF tuners match the antenna on each frequency; watch for tuning failures on some bands only – a sign of insulator, feeder or tuner trouble.',
        'Earthing and lightning: ' + A('lightning.html', 'Lightning Protection &amp; Antenna Earthing') + '. GMDSS antenna points: ' + A('gmdss.html', 'GMDSS &amp; Radio Equipment') + '.']) + NOTE
    ],
    ['power', '🔌', 'Power supply & reserve source', () =>
      L([
        'VHF: main source, and operable from an alternative source (MSC.511(105) A 3).',
        'MF and MF/HF: main source, and operable from an alternative source including a reserve source (MSC.512(105) A 3.1).',
        'MF/HF heated parts (e.g. crystal ovens) keep their supply when other supplies are off; correct temperature within 5 minutes (A 3.3).',
        'Reserve source duration, charging and annual capacity check: ' + A('gmdss.html', 'GMDSS &amp; Radio Equipment') + ' – Power supply &amp; reserve source.']) + NOTE
    ],
    ['position', '🛰️', 'Position & time input', () =>
      L([
        'VHF DSC: automatic position and time update from an electronic position-fixing aid; manual entry possible (MSC.511(105) D 1.2.5–6).',
        'VHF DSC: alert when no position data is received, or a manual position is over 4 hours old; position not updated for over 23.5 hours is erased (D 1.2.7).',
        'MF/HF: valid GNSS position and time must be available at all times; loss of position gives an indication (MSC.512(105) A 2.10).',
        'Check the GNSS feed after any GNSS or network change – see ' + A('gnss.html', 'GNSS Receivers') + '.']) + NOTE
    ],
    ['rules', '📜', 'Rules & standards', () =>
      TB(['Rule', 'What it covers'], [
        ['SOLAS IV/7.1.1, 7.1.2, 8.2', 'VHF radio installation with DSC and ch 70 watch'],
        ['SOLAS IV/9, 10, 11', 'MF or MF/HF installation for sea areas A2 to A4'],
        ['MSC.511(105)', 'VHF performance standards – installed on or after 1 January 2024'],
        ['MSC.512(105)', 'MF and MF/HF performance standards – installed on or after 1 January 2024'],
        ['A.694(17), MSC.191(79)', 'General requirements and display presentation (referred to by both)'],
        ['ITU-R M.493 (Class A DSC)', 'DSC equipment class referred to by both'],
        ['IEC 61162', 'Interfaces to GNSS, INS and BAM']]) +
      L(['Surveys: ' + A('survey.html', 'Surveys, Audits &amp; Class') + '.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'How to run each DSC internal test without transmitting.',
        'Where each antenna, tuner and coax run is, and how to isolate and earth before going aloft.',
        'How the GNSS feed reaches each DSC unit, and what the “no position” alert looks like.',
        'Which supply feeds each unit, and how the changeover to the reserve source works.',
        'How to read output power and SWR on each set.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & tests', () =>
      TB(['Item', 'Check'], [
        ['DSC internal test', 'Pass, without radiation'],
        ['DSC test call', 'As the flag and company procedure require – see the GMDSS guide intervals'],
        ['Output power / SWR', 'Normal on each band'],
        ['Antennas & insulators', 'Clean, intact, connectors sealed'],
        ['Tuner', 'Tunes on all bands'],
        ['Position', 'Current GNSS position and time shown on each DSC unit'],
        ['Reserve operation', 'Sets work on the reserve source']]) +
      L(['Intervals, radio log and survey points: ' + A('gmdss.html', 'GMDSS &amp; Radio Equipment') + ' – Maintenance &amp; testing.']) + NOTE
    ],
    ['trouble', '🔧', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely causes', 'Check'], [
        ['High SWR alert', 'Wet connector, damaged coax or antenna, dirty insulator, tuner fault', 'Connectors, coax, antenna, tuner'],
        ['Poor range on VHF', 'Low power setting, antenna or coax fault', '1 W / 25 W setting, SWR, antenna'],
        ['MF/HF will not tune on some bands', 'Tuner, feeder, insulator, wet antenna', 'Tuner fault codes, insulators, feeder'],
        ['DSC “no position” alert', 'GNSS feed lost, interface setting', 'GNSS output, cable, interface settings'],
        ['No ch 70 watch', 'Watch receiver or its antenna', 'Internal test, ch 70 antenna'],
        ['Set dead on reserve', 'Changeover, battery, fuse', 'Reserve supply and changeover']]) +
      L(['General method: ' + A('troubleshoot.html', 'Troubleshooting Assistant') + '.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>Documents used to check the facts on this page. SOLAS regulation numbers are as listed in these resolutions. Tuner and VSWR fault-finding are general radio practice. Links open in a new tab; pages can move or change.</p>' + sourceList(SRC)
    ]
  ];
  ETO.page({
    title: 'VHF & MF/HF Radio (Guide)', icon: '📻', accent: '#1d4ed8',
    subtitle: 'VHF and MF/HF radio for the ETO: VHF DSC and channel 70 watch, MF/HF transceivers, tuners and DSC watch receivers, distress frequencies, DSC distress alerting, antennas and SWR, supplies, position input, MSC.511(105) and MSC.512(105), maintenance and troubleshooting.',
    refs: ['MSC.511(105)', 'MSC.512(105)', 'SOLAS IV'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
