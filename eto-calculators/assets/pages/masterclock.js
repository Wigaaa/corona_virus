(function () {
  const { heading: H, stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const NOTE = '<p>General guidance on ship’s master clock systems. Master clocks are maker products and no IMO rule sets out how they must be built; the VDR text quoted here (MSC.333(90)) is the IMO rule that depends most on correct time. Points marked “common practice” or “typical” are general practice, not quoted rules; times marked “example” are made up to show the method. The maker’s manual, your vessel’s drawings and company procedures always govern.</p>';
  const SRC = [
    ['IMO – Resolution MSC.333(90) (22 May 2012), Revised performance standards for shipborne voyage data recorders (VDRs) – data co-related in date and time on playback (5.1.2); date and time referenced to UTC from a source external to the ship, internal clock synchronised and used on loss of the external source, recording shows which source is in use (5.5.1)', 'https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/MSCResolutions/MSC.333(90).pdf'],
    ['IMO – MSC.1/Circ.1222/Rev.1, Guidelines on annual testing of voyage data recorders (VDR) and simplified voyage data recorders (S-VDR) – checklist item “Date and time – preferably external to ship (e.g. Global Navigation Satellite System)”', 'https://wwwcdn.imo.org/localresources/en/OurWork/Safety/Documents/IMO%20Documents%20related%20to/MSC.1-Circ.1222-Rev.1.pdf'],
    ['IEC 61162-1:2024, Maritime navigation and radiocommunication equipment and systems – Digital interfaces – Single talker and multiple listeners (NMEA 0183 based) – ZDA time and date sentence (paid standard, checked by search only; the sentence fields are decoded on the Networks & Serial Links page)', 'https://webstore.iec.ch/publication/72729'],
    ['Zenitel – marine master clock / network time server product page (maker example: GNSS time input, slave clock outputs and network time; checked by search only – the site is not reachable from here)', 'https://zenitel.com/product/marine-master-clock-network-time-server'],
    ['Zenitel – marine master clock 70000 product page (maker example; checked by search only)', 'https://zenitel.com/product/marine-master-clock-70000'],
    ['Jinbo Marine – marine intelligent master clock CJCZ-3M datasheet (maker example: one master clock and many slave clocks joined by signal and power cables; checked by search only)', 'https://www.jinbomarine.com/print/Marine-Intelligent-Master-Clock-CJCZ-3M']];
  const DL = pts => `<polyline class="ar dash" points="${pts}" marker-end="url(#ah)"/>`;
  const DT = pts => `<polyline class="ar dash" points="${pts}"/>`;

  // ---------- Figure 1: system layout (tap) ----------
  const FIG1 = () => { const D = ETO.D;
    let s = '';
    s += D.box(20, 40, 150, 56, 'GNSS receiver', 'ZDA / RMC – UTC', 'gn');
    s += DL('170,68 328,68') + D.t(249, 60, 'UTC time', 'lb');
    s += D.box(330, 30, 200, 90, 'Master clock', 'UTC + ship’s time', 'mc', 'pw', 'alt');
    s += D.box(20, 150, 150, 56, '24 V DC supply', 'with battery back-up', 'ps', 'pw');
    s += D.w('170,178 380,178 380,120', 'pw') + D.dot(380, 120);
    // slave clock lines
    s += D.w('530,75 580,75', 'sl') + D.dot(580, 75) + D.w('580,52 580,196', 'sl');
    [[24, 'Bridge & ECR clocks', 'line 1 – ship’s time / UTC', 's1'], [96, 'Cabins & alleyways', 'line 2', 's2'], [168, 'Mess & public spaces', 'line 3', 's3']].forEach(([y, a, b, k]) => {
      s += D.w(`580,${y + 28} 640,${y + 28}`, 'sl') + D.dot(580, y + 28) + D.box(640, y, 200, 56, a, b, k, 'sl');
    });
    // time data out
    s += DT('450,120 450,262') + DT('290,262 670,262') + D.dot(450, 262) + D.t(440, 236, 'time out: ZDA / NTP', 'lb', 'end');
    s += DL('290,262 290,278') + DL('480,262 480,278') + D.dot(480, 262) + DL('670,262 670,278');
    s += D.box(220, 280, 140, 52, 'VDR', 'UTC', 'vd') + D.box(410, 280, 140, 52, 'ECDIS', 'UTC', 'ec') + D.box(600, 280, 140, 52, 'IAS / alarm log', 'time stamps', 'ia');
    return ETO.fig({ id: 'csl', title: 'Ship’s master clock system – time source, slave clock lines and time users (tap a part)', w: 860, h: 350, minw: 640, svg: s,
      keys: {
        gn: ['GNSS receiver – the time source', 'Sends UTC time and date in NMEA sentences such as ZDA or RMC (IEC 61162-1). The master clock locks its own time to it. See GNSS Receivers.'],
        mc: ['Master clock', 'Keeps UTC and ship’s time, drives the slave clock lines and sends time to other equipment. Its own quartz clock keeps running if the GNSS signal is lost (typical) – the display or an alarm shows the source in use.'],
        ps: ['24 V DC supply (typical)', 'Usually from a 24 V DC distribution board with battery back-up, so clocks keep time at blackout. Check your vessel’s drawings – see Battery & UPS Systems.'],
        s1: ['Line 1 – bridge and ECR', 'Clocks the watchkeepers use. Many ships show UTC and ship’s time side by side on the bridge (common practice).'],
        s2: ['Line 2 – cabins and alleyways', 'Slave clocks in the accommodation. A line is a pair of wires to many clocks in parallel – one short or earth fault stops every clock on that line.'],
        s3: ['Line 3 – mess and public spaces', 'Each line has its own output and fuse on the master clock, so a fault stops one area only (typical).'],
        vd: ['VDR', 'MSC.333(90) 5.5.1: date and time referenced to UTC from a source external to the ship; the internal clock is synchronised and used if the external source is lost, and the recording shows which source is in use. Often fed from GNSS directly – see VDR / S-VDR.'],
        ec: ['ECDIS', 'Works in UTC and time-stamps the route and log from its own GNSS input (typical). See ECDIS.'],
        ia: ['IAS / alarm log', 'Alarm lists, PMS and event logs are only useful if every system has the same time. Many systems take time from the master clock by NMEA or NTP (network time) – common practice.'] } });
  };

  // ---------- Figure 2: ship's time change (stepper) ----------
  const FIG2 = () => { const D = ETO.D;
    const MC = [['a', 'Ship 23:00 · UTC+3'], ['b', 'set to UTC+4 – advancing'], ['c', 'Ship 00:00 · UTC+4']];
    const SV = [['a', '23:00', ''], ['b', 'running forward – fast pulses', 'alt'], ['c', '00:00', 'grn'], ['d', '00:00 – check every area', 'grn']];
    let s = '';
    MC.forEach(([v, t]) => { s += `<g data-v="${v}${v === 'c' ? ' d' : ''}">` + D.box(330, 30, 200, 76, 'Master clock', t, 'mc', 'sl', 'alt') + '</g>'; });
    s += D.w('430,106 430,128 160,128 160,160', 'sl') + D.dot(430, 106) + D.t(300, 120, 'slave clock lines', 'lb');
    SV.forEach(([v, t, c]) => { s += `<g data-v="${v}">` + D.box(40, 160, 240, 70, 'Slave clocks – ship’s time', t, 'sv', 'sl', c) + '</g>'; });
    s += DL('530,68 710,68 710,158') + D.t(620, 60, 'UTC only', 'lb');
    s += D.box(600, 160, 220, 70, 'VDR · ECDIS · GMDSS', 'UTC – unchanged', 'ut');
    s += '<g data-v="d">' + D.box(330, 250, 220, 56, 'Records', 'log book · hours of rest', 'rc', '', 'alt') + `<polyline class="ar dash" points="480,106 480,248" marker-end="url(#ah)"/>` + D.dot(480, 106) + '</g>';
    return ETO.fig({ id: 'tzc', title: 'Changing ship’s time – clocks advanced 1 hour (example)', w: 860, h: 320, minw: 640, svg: s,
      steps: [
        { t: 'Before the change', d: 'Example: ship’s time is UTC+3 and it is 23:00 on board, 20:00 UTC. The master has ordered clocks advanced 1 hour at 23:00 (sailing east). Changes are usually made at night, by the master’s order (common practice).', show: ['a'] },
        { t: 'Set the new zone', d: 'The officer of the watch or ETO sets the new zone (UTC+4) on the master clock, as the maker’s manual describes. The master clock sends fast pulses on every slave line so the clocks run forward 60 minutes.', show: ['b'], live: ['sl'] },
        { t: 'Slaves caught up', d: 'The slave clocks now show 00:00. The VDR, ECDIS and GMDSS equipment did not change – they work in UTC, which has simply run on (about 20:00 UTC).', show: ['c'] },
        { t: 'Check and record', d: 'Walk round or ask each area: a clock that stopped or lost pulses stays at the old time and must be set by hand. Record the change as your company requires – deck log, engine log, and the hours of rest records, which change length on the day (common practice).', show: ['d'] }],
      keys: {
        mc: ['Master clock', 'Holds UTC and the ship’s zone. Changing the zone moves ship’s time only – UTC never changes.'],
        sv: ['Slave clocks', 'Impulse clocks step forward with each pulse; to retard (sailing west), most systems stop the pulses until real time catches up, or step the clocks round 11 hours (maker-dependent – check the manual).'],
        ut: ['UTC users', 'VDR (MSC.333(90) 5.5.1), ECDIS and GMDSS radio equipment work in UTC, so a ship’s time change does not affect them (typical). Check that no system was set to ship’s time by mistake.'],
        rc: ['Records', 'Note the change and the time in the logs. A 23-hour or 25-hour day changes the hours of work and rest – follow your company’s procedure.'] } });
  };

  const S = [
    ['overview', '🕰️', 'Overview & purpose', () =>
      '<p>A ship’s master clock system gives one correct time to the whole ship: slave clocks on the bridge, in the engine control room and in the accommodation, and a time signal to other equipment such as the alarm system. It takes UTC from GNSS and adds the ship’s time zone, which the master changes as the ship sails.</p>' +
      L([
        '<b>One source of time:</b> every clock and log on board agrees, so alarm lists, logs and recordings can be lined up after an incident.',
        '<b>UTC and ship’s time:</b> navigation and radio equipment work in UTC; people on board live and work by ship’s time.',
        '<b>Low-power, long-lived:</b> the master clock and slave clocks run on 24 V DC with battery back-up (typical) and keep time through a blackout.']) +
      H('Why the ETO cares') + L([
        'After a blackout or alarm flood, the time stamps in the IAS, PMS, protection relays and VDR must agree – or the timeline is wrong. See ' + A('faultrca.html', 'Fault Investigation & Root Cause') + '.',
        'Clock faults are common complaints from the crew: a stopped line, a clock that did not follow a time change.',
        'Related: ' + A('gnss.html', 'GNSS Receivers') + ', ' + A('vdr.html', 'VDR / S-VDR') + ', ' + A('network.html', 'Networks & Serial Links') + '.']) + NOTE
    ],
    ['structure', '🏗️', 'System structure', () =>
      FIG1() +
      TB(['Part', 'What it does'], [
        ['Time input', 'GNSS receiver (NMEA ZDA or RMC sentence, IEC 61162-1); some systems also accept a network time (NTP) server or a radio time signal (maker-dependent)'],
        ['Master clock', 'Quartz clock locked to the time input; keeps UTC and the ship’s zone; panel to set the zone and check the outputs'],
        ['Slave clock lines', 'Several outputs, each a two-wire line feeding many slave clocks in parallel, each with its own fuse or electronic protection (typical)'],
        ['Time outputs', 'NMEA sentences on serial lines and / or NTP on the network, for the IAS, PMS, alarm logger, CCTV recorder and other systems'],
        ['Power supply', '24 V DC with battery back-up (typical) – see ' + A('upsguide.html', 'Battery &amp; UPS Systems')],
        ['Alarm output', 'Common fault relay to the alarm system or BAM: time source lost, line fault, power fault (maker-dependent)']]) +
      L(['Maker examples found by search: a master clock with GNSS input, slave clock outputs and a network time server (Zenitel); one master clock with many slave clocks joined by signal and power cables (Jinbo Marine). Check your own system’s manual.']) + NOTE
    ],
    ['time', '🌐', 'Time sources – UTC & ship’s time', () =>
      TB(['Time', 'What it is', 'Used by'], [
        ['UTC', 'Coordinated Universal Time – the same everywhere; GNSS sends it', 'VDR, ECDIS, GMDSS radio equipment, AIS, navigation records (typical)'],
        ['Ship’s time (zone time)', 'UTC plus or minus the zone the master has set, e.g. UTC+3', 'Watches, meals, work and rest hours, most clocks on board'],
        ['Internal quartz time', 'The master clock’s own clock when the time input is lost', 'Keeps everything running; drifts slowly until the input returns']]) +
      H('The ZDA sentence') + L([
        'ZDA carries UTC time, day, month, year and the local zone in hours and minutes – the field list used by the decoder on the ' + A('network.html', 'Networks & Serial Links') + ' page (IEC 61162-1 is a paid standard, checked by search only).',
        'Some systems take ship’s time from the zone fields of ZDA; many keep the zone in the master clock (maker-dependent).',
        'RMC also carries UTC time and date and is often used when ZDA is not available (typical).']) +
      H('The VDR rule – why external UTC matters') + L([
        'MSC.333(90) 5.5.1: “Date and time, referenced to UTC, should be obtained from a source external to the ship and an internal clock should be synchronized with valid date and time data. During times of a loss of the external source, the internal clock should be used. The recording should indicate which source is in use.”',
        'MSC.333(90) 5.1.2: data items must be co-related in date and time during playback.',
        'The annual VDR test checklist lists date and time as “preferably external to ship (e.g. Global Navigation Satellite System)” (MSC.1/Circ.1222/Rev.1).']) + NOTE
    ],
    ['slaves', '🕐', 'Slave clocks & clock lines', () =>
      TB(['Type', 'How it works', 'Points to watch'], [
        ['Impulse (stepping) clocks', 'The master sends a short pulse every minute, half minute or second; each pulse steps the hands. Pulses usually change polarity each time, so a stray pulse cannot step the clock twice (typical)', 'After a long stop, all clocks must be set to the master again; polarity reversal on a line makes clocks lose a step'],
        ['Time-code clocks', 'The line carries a coded time signal (often combined with the 24 V DC supply) and each clock sets itself', 'Clocks reset themselves after a power cut; a coded line needs the right clock type'],
        ['Network (NTP / PoE) clocks', 'Clocks on the ship’s network get time from an NTP server, often powered by PoE', 'Depend on the network switch and its supply – see ' + A('shipnet.html', 'Onboard Networks &amp; Satcom')],
        ['Stand-alone clocks', 'Battery or radio-set clocks not on the system', 'Do not follow ship’s time changes – avoid in watch and control positions (common practice)']]) +
      H('Clock lines') + L([
        'Lines run through the accommodation like other low-voltage circuits; a crushed cable or water in a clock box causes a short or earth fault on the whole line.',
        'Keep the line list: which output feeds which decks and spaces – it saves hours when one line stops.',
        'Slave clocks in wet spaces need the right enclosure; in hazardous areas, only certified equipment – see ' + A('hazardous.html', 'Hazardous Areas &amp; Ex Equipment') + '.']) + NOTE
    ],
    ['change', '🔄', 'Changing ship’s time – advance & retard', () =>
      FIG2() +
      TB(['Change', 'When (example)', 'What the master clock does (typical)'], [
        ['Advance (clocks forward)', 'Sailing east – e.g. UTC+3 to UTC+4', 'Sends fast pulses so slaves run forward to the new time'],
        ['Retard (clocks back)', 'Sailing west – e.g. UTC+4 to UTC+3', 'Stops the pulses until real time catches up, or steps the slaves round – maker-dependent']]) +
      H('Good practice (common practice)') + L([
        'Ship’s time changes are ordered by the master; know who sets the master clock and how (OOW or ETO).',
        'Changes are often made at night, sometimes split into half-hour steps between watches to share the lost or gained hour.',
        'Never change the UTC setting to change ship’s time – change the zone. UTC users (VDR, ECDIS, GMDSS) must not move.',
        'After the change, check the slave clocks in every area and set by hand any clock that did not follow.',
        'Record the change in the logs as your company requires; the hours of rest records change on that day.']) + NOTE
    ],
    ['feeds', '🔗', 'Time to other systems', () =>
      TB(['System', 'Time used (typical)', 'Why it matters'], [
        ['VDR', 'UTC from an external source (MSC.333(90) 5.5.1)', 'Playback must line up all data items – see ' + A('vdr.html', 'VDR / S-VDR')],
        ['ECDIS', 'UTC from its GNSS input', 'Route and log time stamps – see ' + A('ecdis.html', 'ECDIS')],
        ['GMDSS radio equipment', 'UTC', 'Distress and safety messages and logs – see ' + A('gmdss.html', 'GMDSS &amp; Radio Equipment')],
        ['IAS / alarm log and BAM', 'Often from the master clock by NMEA or NTP', 'Clock mismatch between systems makes the alert history hard to follow – see ' + A('bam.html', 'Bridge Alert Management')],
        ['PMS, protection relays, drives', 'Own clocks, sometimes synchronised by the network', 'Trip records with the wrong time break the blackout timeline'],
        ['BWMS, OWS, CCTV recorders', 'Own clocks', 'Records may be checked by PSC – keep the clock right']]) +
      L(['On many ships these clocks are not all linked: keep a list of clocks that must be checked and set by hand, and check them at a fixed interval (common practice).',
        'A network time server is part of the OT network – see ' + A('cyber.html', 'Cyber &amp; OT Security') + '.']) + NOTE
    ],
    ['power', '🔋', 'Power supply & back-up', () =>
      L([
        'Typical supply: 24 V DC from a bridge or radio distribution board with batteries, so time is kept at blackout.',
        'Some master clocks have their own internal back-up battery for the clock memory – a flat back-up battery loses the time on every power cut (typical).',
        'Slave clock lines take current only during pulses; a line that draws current all the time has a fault.',
        'Check where the master clock is fed from on your vessel’s drawings, and what else is on that supply – see ' + A('upsguide.html', 'Battery &amp; UPS Systems') + '.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'Where the master clock is, which GNSS feeds it and how it shows the source in use.',
        'How to change the zone, advance and retard, and how to set the slaves to the master after a stop.',
        'The line list: which output feeds which areas, and where the fuses or protection are.',
        'Which systems take time from the master clock and which have their own clocks to set by hand.',
        'That UTC must not change; only the zone changes.',
        'What alarm the master clock gives on loss of time source or line fault, and where it shows.']) + NOTE
    ],
    ['maint', '🛠️', 'Checks & maintenance', () =>
      TB(['Check (common practice – follow the maker’s manual and your PMS)', 'Look for'], [
        ['Master clock display and source', 'Locked to GNSS; UTC agrees with the GNSS display'],
        ['Slave clocks in each area', 'Same time as the master; none stopped or behind'],
        ['Line current / fault indication', 'No line fault, short or earth fault indication'],
        ['Time outputs', 'IAS, alarm logger and other linked systems show the same time'],
        ['Stand-alone clocks list', 'Equipment clocks checked and set (VDR, BWMS, OWS, CCTV, others)'],
        ['Power supply', 'Battery back-up in good order; internal memory battery replaced as the maker recommends']]) +
      L(['Write down what you set, when, and by how much – see ' + A('handover.html', 'Handover &amp; Documentation') + '.']) + NOTE
    ],
    ['trouble', '🧰', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely cause (typical)', 'What to check'], [
        ['All clocks on one line stopped', 'Line fuse / protection tripped; short or earth fault on the line', 'Output indication at the master; split the line at a junction to find the faulty section'],
        ['One clock stopped or behind', 'Clock movement fault, loose connection, water in the clock', 'Swap with a known good clock; check terminals'],
        ['Clocks one step behind after a change', 'Pulse missed or polarity reversed at that clock', 'Set by hand; check the wiring polarity if it repeats'],
        ['Master clock shows internal time / alarm', 'GNSS sentence missing or wrong; serial cable or setting fault', 'Check ZDA / RMC is present – see ' + A('gnss.html', 'GNSS Receivers') + ' and ' + A('network.html', 'Networks & Serial Links')],
        ['Linked system shows wrong time', 'Wrong zone setting, time output lost, NTP server not reached', 'Compare with the master; check the serial or network link'],
        ['Time lost after every power cut', 'Back-up or memory battery flat', 'Replace as the maker recommends']]) +
      L(['For a stopped line, use the half-split method – see ' + A('faultrca.html', 'Fault Investigation & Root Cause') + ' and ' + A('earthfault.html', 'Earth Fault Hunting') + '.']) + NOTE
    ],
    ['know', '🧠', 'Key points', () =>
      L([
        'The master clock takes UTC from GNSS and adds the ship’s zone.',
        'Navigation and radio equipment stay in UTC; only ship’s time changes.',
        'The VDR takes UTC from an external source and shows which source is in use (MSC.333(90) 5.5.1).',
        'One fault on a clock line stops every clock on that line.',
        'After every time change, check every area and record it.',
        'Keep a list of equipment clocks not linked to the master and check them.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>Documents used to check the facts on this page. The IMO documents were read for this page; the IEC standard is a paid document and the maker pages could not be opened from here, so they were checked by search only (marked). Links open in a new tab; pages can move or change.</p>' + sourceList(SRC)
    ]
  ];
  ETO.page({
    title: 'Ship’s Master Clock System (Guide)', icon: '🕰️', accent: '#0369a1',
    subtitle: 'The ship’s master clock: GNSS time input, UTC and ship’s time, slave clocks and clock lines, advancing and retarding ship’s time, time to the VDR, ECDIS and alarm systems, power supply, checks and troubleshooting.',
    refs: ['MSC.333(90) 5.5.1', 'MSC.1/Circ.1222/Rev.1', 'IEC 61162-1', 'Maker manuals'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
