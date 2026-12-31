(function () {
  const { stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const NOTE = '<p>Summary for orientation only. The ship security plan, the flag State’s SSAS instructions, the company procedures and the maker’s manual always govern. Never test the SSAS without following the agreed test procedure and notifying those concerned first.</p>';
  const SG = (pts, p) => `<polyline class="ar dash" data-p="${p}" points="${pts}" marker-end="url(#ah)"/>`;
  const AR = (pts, p) => `<polyline class="ar" data-p="${p}" points="${pts}" marker-end="url(#ah)"/>`;

  // ---------- Figure 1: alert path ----------
  const FIG1 = () => { const D = ETO.D;
    const s =
      D.box(20, 60, 150, 56, 'Activation point', 'navigation bridge', 'ap1', 'a') +
      D.box(20, 180, 150, 56, 'Second', 'activation point', 'ap2') +
      SG('170,88 208,88', 'a') + SG('170,208 285,208 285,118', '') +
      D.box(210, 60, 150, 56, 'SSAS terminal', 'ID + position + time', 'term', 't') +
      SG('360,88 408,88', 't') +
      D.box(410, 60, 130, 56, 'Satellite', 'service', 'sat', 't') +
      SG('540,88 588,88', 's') + SG('475,116 475,208 588,208', 's') +
      D.box(590, 60, 150, 56, 'Competent', 'authority (flag)', 'ca', 's') +
      D.box(590, 180, 150, 56, 'Company', 'and others designated', 'co', 's');
    return ETO.fig({ id: 'path', title: 'Ship security alert – from activation to shore (simplified)', w: 760, h: 260, minw: 620, svg: s,
      steps: [
        { t: 'Activate', d: 'An activation point is operated. Nothing on board shows that an alert has been sent – no alarm, no indication.', live: ['a'] },
        { t: 'Transmit', d: 'The terminal sends the alert ship-to-shore with the ship identity and current position with date and time, and a code that shows it is not a GMDSS distress alert. It is not addressed to other ships.', live: ['a', 't'] },
        { t: 'Received ashore', d: 'The competent authority designated by the flag State receives it – alerts may also go to more than one recipient, often including the company. The authority notifies the States near the ship as required.', live: ['a', 't', 's'] },
        { t: 'Continues', d: 'The alert continues until it is deactivated and / or reset.', live: ['a', 't', 's'] }],
      keys: {
        ap1: ['Activation point – bridge', 'At least two activation points, one on the navigation bridge (MSC.147(77)). Protected against inadvertent operation, without seals, lids or covers to break.'],
        ap2: ['Second activation point', 'Its location is set in the ship security plan. Typical forms: fixed or portable buttons, keypads or telephone handsets (MSC/Circ.1072).'],
        term: ['SSAS terminal', 'Transmits without any tuning, mode setting or menu use. Must not impair the GMDSS installation.'],
        sat: ['Satellite service', 'The radio system can be the GMDSS installation, another general communication radio or a dedicated system (MSC.147(77)).'],
        ca: ['Competent authority', 'Designated by the Administration; available 24/7 to receive and act on alerts (SOLAS XI-2/13 as quoted in MSC/Circ.1155).'],
        co: ['Company and others', 'Alerts may be addressed to more than one recipient as the Administration designates (MSC/Circ.1155).'] } }); };

  // ---------- Figure 2: installation layout ----------
  const FIG2 = () => { const D = ETO.D;
    const s =
      D.box(20, 40, 150, 50, 'Activation point', 'bridge', 'ap1') +
      D.box(20, 190, 150, 50, 'Activation point', 'second location', 'ap2') +
      SG('170,65 230,65 230,120 268,120', 'x') + SG('170,215 230,215 230,160 268,160', 'x') +
      D.box(270, 110, 170, 60, 'SSAS terminal', 'transceiver / control unit', 'term') +
      D.box(560, 30, 170, 50, 'Position input', 'GNSS', 'gnss') + SG('560,55 500,55 500,125 442,125', 'x') +
      D.box(560, 120, 170, 50, 'Antenna', 'satellite', 'ant') + SG('440,145 558,145', 'x') +
      D.box(250, 240, 130, 46, 'Main supply', 'ship’s power', 'ps') + D.w('315,240 315,170') +
      D.box(410, 240, 150, 46, 'Alternative supply', 'e.g. battery', 'alt') + D.w('485,240 485,205 400,205 400,170');
    return ETO.fig({ id: 'layout', title: 'SSAS installation (simplified – tap a part)', w: 760, h: 300, minw: 620, svg: s,
      keys: {
        ap1: ['Bridge activation point', 'Covert. Operating it raises no alarm or indication on board (MSC.147(77)).'],
        ap2: ['Second activation point', 'Location in the ship security plan – keep it known only to those who need to know: the system works only if it is covert (MSC/Circ.1072).'],
        term: ['SSAS terminal', 'Often a satellite terminal; some systems use modified GMDSS equipment or proprietary tracking units (MSC/Circ.1072).'],
        gnss: ['Position input', 'The alert must include the current position. Check whether your terminal uses an internal GNSS receiver or a ship’s GNSS – see the GNSS guide.'],
        ant: ['Antenna', 'For the satellite service the system uses.'],
        ps: ['Main supply', 'From the ship’s main source of power.'],
        alt: ['Alternative supply', 'Where the SSAS is powered from the main source, it must also be possible to operate it from an alternative source (MSC.147(77)). Check the drawings for what that is on your ship.'] } }); };

  const SRC = [
    ['IMO – Resolution MSC.147(77), revised performance standards for a ship security alert system (2003)', 'https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/MSCResolutions/MSC.147(77).pdf'],
    ['IMO – Resolution MSC.136(76), performance standards for SSAS installed before 1 July 2004', 'https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/MSCResolutions/MSC.136(76).pdf'],
    ['IMO – MSC/Circ.1072, guidance on provision of ship security alert systems', 'https://wwwcdn.imo.org/localresources/en/OurWork/Security/Documents/MSC.Circ.1072.pdf'],
    ['IMO – MSC/Circ.1110, matters related to SOLAS regulations XI-2/6 and XI-2/7', 'https://wwwcdn.imo.org/localresources/en/OurWork/Security/Documents/MSC.Circ.1110.pdf'],
    ['IMO – MSC/Circ.1155, guidance on message priority and testing of ship security alert systems', 'https://wwwcdn.imo.org/localresources/en/OurWork/Security/Documents/MSC.Circ.1155.pdf']];

  const S = [
    ['overview', '🛡️', 'Overview', () =>
      '<p>The Ship Security Alert System (SSAS) sends a <b>covert</b> ship-to-shore alert that the ship’s security is under threat or has been compromised. It is required by SOLAS regulation XI-2/6. Nothing on board shows that an alert has been sent – the people threatening the ship must not know.</p>' +
      L([
        'Purpose: tell a competent authority ashore with as few people on board aware as possible (MSC/Circ.1072).',
        'It is not a distress alert. The transmission carries a code showing it was not made under GMDSS distress procedures (MSC.147(77)).',
        'Radio equipment in general: ' + A('gmdss.html', 'GMDSS &amp; Radio Equipment') + '. Satellite links: ' + A('shipnet.html', 'Onboard Networks &amp; Satcom') + '.']) + NOTE
    ],
    ['alert', '📡', 'What the alert does', () =>
      FIG1() +
      L([
        'Includes the ship identity and current position with date and time; addressed to a shore station, not to ships (MSC.147(77) 6.1).',
        'Continues until deactivated and / or reset (6.2).',
        'Operating an activation point causes no alarm or indication on board (5.1).',
        'The competent authority notifies the maritime security authority of the Administration, coastal States near the ship or other Governments as required (1.2; MSC/Circ.1110).',
        'If a distress alert and a security alert are both received, the distress alert is answered at once, with due care because the ship’s security may be compromised (MSC/Circ.1110).']) + NOTE
    ],
    ['equipment', '🧰', 'Equipment', () =>
      FIG2() +
      TB(['Way of providing the SSAS (MSC/Circ.1072)', 'How it works'], [
        ['Proprietary tracking equipment', 'A concealed unit on the upper deck sends position reports by satellite, typically every 6 hours; activation, or loss of power, changes the report format and the service provider tells the company'],
        ['Modified GMDSS equipment', 'Alert contains identifiers so it cannot be confused with a GMDSS distress, urgency or safety alert'],
        ['Key-word messages', 'Agreed words in speech or data messages between ship and company – for example by satellite services']]) +
      L([
        'The radio system may be the SOLAS chapter IV radio installation, another general communication radio or a dedicated system; it must not impair the GMDSS (MSC.147(77) 1.4, 5.2).',
        'General requirements for shipborne radio equipment also apply (A.694(17), IEC 60945).',
        'Position: ' + A('gnss.html', 'GNSS Receivers') + '.']) + NOTE
    ],
    ['activation', '🔘', 'Activation points & false alerts', () =>
      L([
        'At least two activation points, one on the navigation bridge (MSC.147(77) 1.1; MSC/Circ.1072). SOLAS XI-2/6 itself says the bridge and at least one other location (from search results).',
        'Protected against inadvertent operation, but no seals, lids or covers to break (MSC.147(77) 4.1).',
        'No adjustment of the radio to send an alert – no tuning, modes or menus (5.1).',
        'Typical forms: fixed or portable buttons, keypads or telephone handsets (MSC/Circ.1072).',
        'Locations and procedures are in the ship security plan agreed by the Administration (MSC.147(77) 1.3).',
        'Measures in the activation points to avoid false alerts (MSC/Circ.1072).']) + NOTE
    ],
    ['power', '🔋', 'Power supply', () =>
      L([
        'Where the SSAS is powered from the ship’s main source of power, it must also be possible to operate it from an alternative source (MSC.147(77) 3.1).',
        'Know what that alternative source is on your ship and check it as the maker requires – see ' + A('upsguide.html', 'Battery &amp; UPS Systems') + '.',
        'With a tracking-type SSAS, interruption of power to the unit can itself change its reports (MSC/Circ.1072) – tell the company before planned power cuts.']) + NOTE
    ],
    ['rules', '📜', 'Rules & guidance', () =>
      TB(['Requirement', 'Source'], [
        ['Ships to be provided with an SSAS', 'SOLAS XI-2/6'],
        ['Ship security plan with SSAS procedures and locations', 'ISPS Code part A, section 9 (as quoted in MSC/Circ.1072)'],
        ['Performance standards – installed on or after 1 July 2004', 'MSC.147(77)'],
        ['Performance standards – installed before 1 July 2004', 'MSC.136(76)'],
        ['Guidance on provision', 'MSC/Circ.1072'],
        ['Notification of States, double alerts', 'MSC/Circ.1110'],
        ['Message priority and testing', 'MSC/Circ.1155']]) +
      '<p>Which ships must carry an SSAS and from which date is set in SOLAS XI-2/6 – check the regulation and your flag State’s instructions.</p>' + NOTE
    ],
    ['testing', '🧪', 'Testing without a real alert', () =>
      L([
        'The SSAS must be capable of being tested (MSC.147(77) 7.1).',
        'IMO did not set one test protocol; test procedures and protocols are for each Administration (MSC/Circ.1155).',
        'Before any test, notify those concerned – company, Administration, recognised security organisation – so the test does not start an emergency response (MSC/Circ.1155).',
        'If a test accidentally sends a real alert, act quickly so all parties know it is false and no response is taken (MSC/Circ.1155).',
        'Follow the flag State’s test instructions and the ship security plan; record the test as they require.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'The SSAS type on your ship and the maker’s test mode – as far as the ship security officer (SSO) allows you to know.',
        'Its power supplies and the alternative source.',
        'That the system is covert – do not label it, talk about it or show it to visitors.',
        'Never press an activation point to “see what happens”.',
        'Report faults to the master and SSO at once.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance', () =>
      TB(['Item', 'Check'], [
        ['Test', 'As the flag State and ship security plan require, after notifying those concerned'],
        ['Activation points', 'Protection against inadvertent operation intact'],
        ['Power', 'Main and alternative supply'],
        ['Position', 'Terminal shows a valid position'],
        ['Subscription / service', 'Satellite service active; recipients up to date with the company']]) +
      L(['Surveys and audits: ' + A('survey.html', 'Surveys, Audits &amp; Class') + '. Inspections: ' + A('psc.html', 'Port State Control') + '.']) + NOTE
    ],
    ['trouble', '🔧', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely causes', 'Check'], [
        ['Test alert not received ashore', 'Service, recipient address, antenna, terminal fault', 'With the company and service provider, under the test procedure'],
        ['No position in the alert', 'GNSS input lost', 'GNSS source and connection'],
        ['Terminal off after a blackout', 'Alternative supply not working', 'Alternative source and changeover'],
        ['False alert sent', 'Activation point operated, wiring fault', 'Inform the company and authority at once; then find the cause']]) +
      L(['General method: ' + A('troubleshoot.html', 'Troubleshooting Assistant') + '.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>IMO resolutions and circulars used to check the facts on this page. The SOLAS XI-2/6 wording is from search results. Links open in a new tab; pages can move or change.</p>' + sourceList(SRC)
    ]
  ];
  ETO.page({
    title: 'Ship Security Alert System – SSAS (Guide)', icon: '🛡️', accent: '#9333ea',
    subtitle: 'The covert ship-to-shore security alert for the ETO: what the alert does, equipment, activation points and false alerts, power supply, SOLAS XI-2/6 and MSC.147(77), safe testing, maintenance and troubleshooting.',
    refs: ['SOLAS XI-2/6', 'MSC.147(77)', 'MSC/Circ.1155'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
