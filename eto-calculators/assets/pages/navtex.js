(function () {
  const { stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const NOTE = '<p>Summary for orientation only. The NAVTEX Manual, the flag State’s GMDSS requirements and the maker’s manual always govern. Never deselect mandatory message types, and keep the receiver on at sea.</p>';
  const SG = (pts, p) => `<polyline class="ar dash" data-p="${p}" points="${pts}" marker-end="url(#ah)"/>`;
  const AR = (pts, p) => `<polyline class="ar" data-p="${p}" points="${pts}" marker-end="url(#ah)"/>`;

  // ---------- Figure 1: message path ----------
  const FIG1 = () => { const D = ETO.D;
    const s =
      D.box(20, 40, 150, 56, 'Coast station', '518 kHz', 'tx', 'tx') +
      SG('170,68 228,68', 'tx') +
      D.box(230, 40, 140, 56, 'Antenna', 'NAVTEX', 'ant', 'rx') +
      D.w('370,68 418,68', 'rx') +
      D.box(420, 40, 180, 56, 'Receiver', 'reads ZCZC B1B2B3B4', 'rcv', 'rx') +
      AR('510,96 510,148', 'sel') +
      D.box(420, 150, 180, 56, 'Selection', 'B1 station · B2 type', 'sel', 'sel') +
      AR('420,178 362,178', 'id') +
      D.box(200, 150, 160, 56, 'Already received?', 'message ID store', 'id', 'id') +
      AR('200,178 152,178', 'out') +
      D.box(20, 150, 130, 56, 'Display / print', 'alarm if B2 = D', 'out', 'out');
    return ETO.fig({ id: 'path', title: 'NAVTEX – from coast station to display (step through)', w: 620, h: 226, minw: 580, svg: s,
      steps: [
        { t: 'Transmit', d: 'The coast station broadcasts in its time slot – up to 10 minutes every 4 hours – on 518 kHz in English (International NAVTEX), or on 490 / 4209.5 kHz for national services. Designed range about 400 nm.', live: ['tx'] },
        { t: 'Receive', d: 'The receiver locks on to the phasing signal and reads the header ZCZC B1B2B3B4 at the start of the message; NNNN marks the end.', live: ['tx', 'rx'] },
        { t: 'Selection', d: 'B1 (station) and B2 (subject) are checked against the selection. Types A, B, D and L cannot be deselected; a message numbered B3B4 = 00 overrides every selection.', live: ['tx', 'rx', 'sel'] },
        { t: 'Duplicate check', d: 'The message identity B1B2B3B4 is stored; a repeat received within the next 72 hours is not printed or displayed again (NAVTEX Manual 6.2).', live: ['tx', 'rx', 'sel', 'id'] },
        { t: 'Output', d: 'New messages are printed or shown, with an indication until acknowledged. B2 = D (search and rescue, piracy, tsunami) gives an alarm at the navigating position that can only be reset by hand (MSC.148(77) 7.1).', live: ['tx', 'rx', 'sel', 'id', 'out'] }],
      keys: {
        tx: ['Coast station', 'Allocated a B1 letter A to X by the IMO NAVTEX Coordinating Panel, which also sets its time slot.'],
        ant: ['Antenna', 'See the installation drawing in Receiver & antenna.'],
        rcv: ['Receiver', 'One receiver on 518 kHz plus a second that works at the same time on at least two other NAVTEX frequencies; 518 kHz has priority for display or print (MSC.148(77) 4.1).'],
        sel: ['Selection', 'Coverage areas and message types excluded by the operator must be readily visible (MSC.148(77) 3.1).'],
        id: ['Message ID store', 'At least 200 message identifications per receiver; each erased after 60 to 72 h; only stored if the message was received with an error rate below 4 % (MSC.148(77) 6.2).'],
        out: ['Display / print', 'At least 32 characters per line; a display at least 16 lines; corrupted characters shown as an asterisk (MSC.148(77) 5).'] } }); };

  // ---------- Figure 2: installation ----------
  const FIG2 = () => { const D = ETO.D;
    const s =
      D.box(20, 40, 160, 50, 'NAVTEX antenna', 'active or passive', 'ant') +
      D.w('100,90 100,145 238,145') +
      D.box(240, 110, 180, 70, 'NAVTEX receiver', '518 + 490 / 4209.5 kHz', 'rcv') +
      SG('420,125 460,125 460,65 498,65', 'x') +
      D.box(500, 40, 200, 50, 'Display / printer', 'navigating position', 'disp') +
      SG('420,145 498,145', 'x') +
      D.box(500, 120, 200, 50, 'Alarm', 'B2 = D – bridge', 'alm') +
      SG('420,165 460,165 460,225 498,225', 'x') +
      D.box(500, 200, 200, 50, 'Interface', 'IEC 61162 to INS / ECDIS', 'ifc') +
      D.box(240, 240, 180, 50, 'Power supply', 'see your flag’s rules', 'ps') + D.w('330,240 330,180');
    return ETO.fig({ id: 'inst', title: 'NAVTEX installation (simplified – tap a part)', w: 720, h: 300, minw: 600, svg: s,
      keys: {
        ant: ['NAVTEX antenna', 'Active or passive; keep it away from noise sources such as switching power supplies – see the GMDSS guide (antennas and interference) and Lightning Protection.'],
        rcv: ['NAVTEX receiver', 'Required by SOLAS IV/7.1.4. Has a test facility for the receiver, display / printer and message memory (MSC.148(77) 8.1).'],
        disp: ['Display / printer', 'An integrated printer, or a dedicated display with printer port and non-volatile memory. Without a printer, the display must be where the ship is normally navigated (MSC.148(77) 2.1).'],
        alm: ['Alarm', 'Receipt of B2 = D gives an alarm at the navigating position; manual reset only (MSC.148(77) 7.1).'],
        ifc: ['Interface', 'At least one interface to other navigation or communication equipment, to IEC 61162 (MSC.148(77) 9).'],
        ps: ['Power supply', 'Selections of B1 and B2 must survive power interruptions shorter than 6 h (MSC.148(77) 6.3.1). Which source feeds the receiver is set by the ship’s drawings and flag rules – see the GMDSS guide, Power supply.'] } }); };

  const SRC = [
    ['IMO – MSC.1/Circ.1403/Rev.2, revised NAVTEX Manual (in effect 1 January 2023)', 'https://wwwcdn.imo.org/localresources/en/OurWork/Safety/Documents/Documents%20relevant%20to%20GMDSS/MSC.1-Circ.1403-Rev.2.pdf'],
    ['IMO – Resolution MSC.148(77), revised performance standards for NAVTEX receivers', 'https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/MSCResolutions/MSC.148(77).pdf']];

  const S = [
    ['overview', '📠', 'Overview', () =>
      '<p>NAVTEX is the automatic broadcast of maritime safety information (MSI) – navigational and meteorological warnings, forecasts and search and rescue information – to ships in coastal waters. The receiver prints or displays it without any operator action.</p>' +
      L([
        'SOLAS IV/7.1.4 requires a receiver for International NAVTEX; SOLAS IV/12.2 requires every ship at sea to keep a watch for MSI broadcasts for its area (quoted in the NAVTEX Manual).',
        'Where there is no NAVTEX coverage, MSI comes by satellite EGC – see ' + A('gmdss.html', 'GMDSS &amp; Radio Equipment') + '.',
        'Radio installations: ' + A('vhfmfhf.html', 'VHF &amp; MF/HF Radio') + '.']) + NOTE
    ],
    ['how', '📡', 'How NAVTEX works', () =>
      FIG1() +
      TB(['Frequency', 'Service', 'Language'], [
        ['518 kHz', 'International NAVTEX', 'English'],
        ['490 kHz', 'National NAVTEX', 'Chosen by the Administration'],
        ['4209.5 kHz', 'National NAVTEX (HF)', 'Chosen by the Administration']]) +
      L([
        'One frequency shared by time: each station has a B1 letter A to X and a slot of up to 10 minutes every 4 hours (NAVTEX Manual 5.2.5).',
        'Designed maximum range about 400 nm; 250 to 400 nm normally reached with not more than 1 kW (4.2, 5.2.3).',
        'A station that overruns its slot blanks the next station’s phasing signal, so that station’s broadcast is lost (7.3).']) + NOTE
    ],
    ['format', '🔤', 'Message format', () =>
      '<p>Each message starts with <b>ZCZC B1B2B3B4</b> and ends with <b>NNNN</b>. The four B characters make up the message identity (NAVTEX Manual 5–7).</p>' +
      TB(['Character', 'Meaning'], [
        ['B1', 'Transmitter identification – one letter A to X'],
        ['B2', 'Subject indicator – one letter (below)'],
        ['B3B4', 'Message number 01 to 99; 00 cannot be rejected and is never used for routine messages']]) +
      TB(['B2', 'Subject (NAVTEX Manual table 1)'], [
        ['A', 'Navigational warnings – cannot be deselected'],
        ['B', 'Meteorological warnings – cannot be deselected'],
        ['C', 'Ice reports'],
        ['D', 'Search and rescue, piracy warnings, tsunamis and other natural phenomena – cannot be deselected, sounds the alarm'],
        ['E', 'Meteorological forecasts'],
        ['F', 'Pilot and VTS service messages'],
        ['G', 'AIS service messages (non-navigational aid)'],
        ['H', 'LORAN messages'],
        ['J', 'GNSS messages regarding PRN status'],
        ['K', 'Other electronic navigational aid system messages'],
        ['L', 'Other navigational warnings – additional to A; cannot be deselected'],
        ['V, W, X, Y', 'Special services – allocated by the IMO NAVTEX Coordinating Panel'],
        ['Z', 'No message on hand']]) +
      L(['Some older receivers allow L to be deselected – it is strongly recommended not to (NAVTEX Manual table 1, note 12).']) + NOTE
    ],
    ['select', '🗺️', 'Station selection & coverage', () =>
      L([
        'Select the B1 stations that cover the ship’s route; deselect far-away stations to reduce clutter – but never the mandatory subjects A, B, D and L.',
        'The coverage areas and subjects you excluded must be readily available on the receiver (MSC.148(77) 3.1) – check them at every watch handover.',
        'Station letters, times and areas are listed in the national lists of radio signals and the NAVTEX Manual.',
        'Selections must not be lost on power interruptions shorter than 6 h (MSC.148(77) 6.3.1).']) + NOTE
    ],
    ['receiver', '📻', 'Receiver & antenna', () =>
      FIG2() +
      TB(['MSC.148(77)', 'Requirement'], [
        ['Receivers', 'One on 518 kHz plus a second on at least two other NAVTEX frequencies, working at the same time'],
        ['Sensitivity', 'Character error rate below 4 % with 2 µV e.m.f. in 50 Ω'],
        ['Display', 'At least 32 characters per line and 16 lines; new messages indicated until acknowledged or 24 h'],
        ['Memory', 'At least 200 messages of 500 characters per receiver; user cannot erase; up to 25 % can be tagged to keep'],
        ['Alarm', 'B2 = D gives an alarm at the navigating position; manual reset only'],
        ['Test', 'Facility to test receiver, display / printer and memory'],
        ['Interface', 'At least one interface to IEC 61162; printer interface if no printer']]) +
      L(['Applies to receivers installed on or after 1 July 2005; older ones meet A.525(13).']) + NOTE
    ],
    ['power', '🔌', 'Power supply', () =>
      L([
        'Check the ship’s drawings for which supply feeds the NAVTEX receiver and whether the flag requires it on the reserve source.',
        'Selections survive interruptions shorter than 6 h (MSC.148(77) 6.3.1); stored messages are in non-volatile memory (6.1).',
        'GMDSS power arrangements: ' + A('gmdss.html', 'GMDSS &amp; Radio Equipment') + '. Batteries: ' + A('upsguide.html', 'Battery &amp; UPS Systems') + '.']) + NOTE
    ],
    ['rules', '📜', 'Rules', () =>
      TB(['Rule', 'What it covers'], [
        ['SOLAS IV/7.1.4', 'Carriage of an International NAVTEX receiver'],
        ['SOLAS IV/12.2', 'Watch for MSI broadcasts'],
        ['MSC.148(77)', 'Performance standards – receivers installed on or after 1 July 2005'],
        ['A.525(13)', 'Performance standards – receivers installed before 1 July 2005'],
        ['MSC.1/Circ.1403/Rev.2', 'NAVTEX Manual, in effect from 1 January 2023']]) +
      L(['Surveys: ' + A('survey.html', 'Surveys, Audits &amp; Class') + '. Inspections: ' + A('psc.html', 'Port State Control') + '.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'How to run the built-in self-test and read its result.',
        'How to check and set B1 stations and B2 subjects, and that A, B, D and L stay selected.',
        'Where the alarm for B2 = D sounds and that it resets only by hand.',
        'Antenna type (active needs DC up the coax) and where it is mounted.',
        'Printer paper or display memory, and the interface to INS / ECDIS if fitted.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance', () =>
      TB(['Item', 'Check'], [
        ['Self-test', 'Receiver, display / printer and memory pass'],
        ['Reception', 'Messages received from the expected stations'],
        ['Selection', 'Correct stations; A, B, D, L selected'],
        ['Printer', 'Paper, print quality'],
        ['Antenna & coax', 'Secure, connector sealed, no damage'],
        ['Alarm', 'D alarm sounds at the bridge']]) +
      L(['Planned maintenance: ' + A('maintenance.html', 'Preventive Maintenance &amp; Spares') + '.']) + NOTE
    ],
    ['trouble', '🔧', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely causes', 'Check'], [
        ['No messages at all', 'Antenna, coax, active antenna supply, receiver', 'Self-test, antenna DC supply, connectors'],
        ['Many asterisks in text', 'Weak signal or local noise', 'Antenna, noise from switching supplies, drives or LED lighting'],
        ['Expected station missing', 'Station deselected, out of range, station overrun by another', 'Selection, distance, station schedule'],
        ['Same message printed again', 'Repeat after 72 h, or ID store lost', 'Normal after 72 h; otherwise check memory'],
        ['No alarm for D', 'Alarm output or wiring', 'Alarm test and wiring to the bridge']]) +
      L(['General method: ' + A('troubleshoot.html', 'Troubleshooting Assistant') + '.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>Documents used to check the facts on this page. SOLAS wording is as quoted in these IMO documents. Links open in a new tab; pages can move or change.</p>' + sourceList(SRC)
    ]
  ];
  ETO.page({
    title: 'NAVTEX (Guide)', icon: '📠', accent: '#1d4ed8',
    subtitle: 'NAVTEX for the ETO: 518, 490 and 4209.5 kHz services, message format B1B2B3B4 and subjects that cannot be rejected, station selection, receiver and antenna, MSC.148(77), maintenance and troubleshooting.',
    refs: ['SOLAS IV/7.1.4', 'MSC.148(77)', 'NAVTEX Manual'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
