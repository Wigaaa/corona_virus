(function () {
  const { stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const NOTE = '<p>Summary for orientation only. The ship’s approved drawings, the flag State and class rules and the maker’s manuals always govern. Which stations need which means of communication depends on the ship type, its build date and its machinery arrangement.</p>';

  // ---------- Figure 1: required voice links (map) ----------
  const FIG1 = () => { const D = ETO.D;
    const s =
      D.box(300, 20, 160, 50, 'Navigating bridge', 'orders & responses', 'br') +
      D.box(40, 200, 160, 50, 'Engine control', 'ECR / platform', 'ecr') +
      D.box(300, 200, 160, 50, 'Steering gear', 'compartment', 'sg') +
      D.box(560, 200, 160, 50, 'Engineers’ cabins', 'accommodation', 'acc') +
      D.w('320,70 320,120 100,120 100,200') + D.t(210, 113, 'engine telegraph', 'bs') +
      D.w('340,70 340,145 150,145 150,200') + D.t(245, 160, 'second, independent means', 'bs') +
      D.w('380,70 380,200') + D.t(388, 140, 'order & respond', 'bs', 'start') +
      D.w('440,70 440,120 640,120 640,200') + D.t(540, 113, 'voice (UMS ships)', 'bs') +
      D.w('160,250 160,272 600,272 600,250') + D.t(380, 266, 'voice (UMS ships)', 'bs') +
      '<polyline class="ar dash" points="100,250 100,292 680,292 680,252" marker-end="url(#ah)"/>' + D.t(380, 288, 'engineers’ alarm', 'bs');
    return ETO.fig({ id: 'map', title: 'Voice links the rules ask for (simplified – tap a station)', w: 760, h: 306, minw: 620, svg: s,
      keys: {
        br: ['Navigating bridge', 'Gives engine and steering orders. Needs two independent means of communicating orders to the engine control position, one of them an engine-room telegraph.'],
        ecr: ['Engine control position', 'The ECR or manoeuvring platform from which the main engines are normally controlled. Means of communication are also needed to any other position from which the main engines – or the speed or direction of thrust – can be controlled.'],
        sg: ['Steering gear compartment', 'A means of communication to both order and respond to steering commands between the bridge and the steering gear compartment.'],
        acc: ['Engineers’ accommodation', 'The engineers’ alarm, operated from the engine control position, must be clearly audible here. On UMS ships a means of vocal communication links the engine room / ECR, the bridge and the engineers’ accommodation.'] } }); };

  // ---------- Figure 2: sound-powered telephone ----------
  const FIG2 = () => { const D = ETO.D;
    const s =
      D.t(110, 54, 'Station A – bridge', 'lb') + D.t(650, 54, 'Station B – ECR', 'lb') +
      D.box(20, 70, 180, 60, 'Handset', 'push-to-talk', 'ha', 't') + D.box(560, 70, 180, 60, 'Handset', 'push-to-talk', 'hb', 't') +
      D.w('200,90 560,90', 't') + D.w('200,110 560,110', 't') + D.t(380, 84, 'talk circuit (pair)', 'bs') +
      D.box(20, 170, 180, 50, 'Call device', 'calls the other station', 'ca', 'c') + D.box(560, 170, 180, 50, 'Call indicator', 'bell, buzzer or lamp', 'cb', 'c') +
      D.w('200,186 560,186', 'c') + D.w('200,204 560,204', 'c') + D.t(380, 180, 'call circuit (separate)', 'bs');
    return ETO.fig({ id: 'spt', title: 'Sound-powered telephone – no ship’s power needed', w: 760, h: 240, minw: 600, svg: s,
      steps: [
        { t: 'Idle', d: 'No battery and no ship’s supply. The talk circuit and the call circuit are separate pairs between the stations.', live: [] },
        { t: 'Call', d: 'Station A uses its calling device; the call circuit alerts station B. How the call is made depends on the make of system.', live: ['c'] },
        { t: 'Talk', d: 'Both users talk over the talk circuit. The voice itself drives a dynamic transducer, so no power is needed. Press the push-to-talk button to speak – only one person can talk at a time.', live: ['t'] }],
      keys: {
        ha: ['Handset', 'Dynamic transducers work as both microphone and earpiece and generate their own signal from the voice. Permanently wired with a push-to-talk button and a hanger.'],
        hb: ['Handset in a noisy space', 'In the engine room a booth or noise hood is needed for reliable speech (US rules); stations on the bridge and in machinery spaces need at least IP22 enclosures (US rules).'],
        ca: ['Calling device', 'Raises the other station. The call circuit is separate from the talk circuit.'],
        cb: ['Call indicator', 'Bell, buzzer or flashing lamp at the called station – a lamp helps in noisy spaces.'] } }); };

  const SRC = [
    ['UK – Merchant Shipping (Cargo Ship Construction) Regulations 1997, reg. 41 communication between navigating bridge and machinery space, reg. 42 engineers’ alarm', 'https://www.legislation.gov.uk/uksi/1997/1509/contents'],
    ['UK MCA – MSN 1671: Schedule 6 steering gear (communication bridge–steering gear compartment), Schedule 9 periodically unattended machinery spaces (vocal communication)', 'https://assets.publishing.service.gov.uk/government/uploads/system/uploads/attachment_data/file/282016/msn1671.pdf'],
    ['UK MCA – MSN 1698 (passenger ships): Schedule 7, internal communication equipment required in an emergency on the emergency source', 'https://assets.publishing.service.gov.uk/media/5b4f366c40f0b6184ebb60b9/msn_1698_pdf.pdf'],
    ['ISO 21792:2019 – Guidelines for onboard telephone equipment (automatic, common battery, battery-less and sound-powered)', 'https://www.iso.org/standard/71645.html'],
    ['US – 46 CFR 113.30, internal communications (sound-powered telephones independent of the vessel’s electrical system, booths, enclosures)', 'https://www.ecfr.gov/current/title-46/chapter-I/subchapter-J/part-113/subpart-113.30'],
    ['US Military Sealift Command – guidelines for sound-powered phones', 'https://www.dco.uscg.mil/Portals/9/MSC/PRG/PRG.E2-03.2014.10.08.Sound_Powered_Phones.pdf'],
    ['ICS – Bridge Procedures Guide checklist: communications between bridge and steering gear compartment checked within 12 hours before departure (SOLAS V/26)', 'https://www.ics-shipping.org/publications/resources/ICS%20BPG6_C2%20Bridge%20Checklists.pdf'],
    ['Sound-powered telephone – principle and ship use (Wikipedia)', 'https://en.wikipedia.org/wiki/Sound-powered_telephone']];

  const S = [
    ['overview', '☎️', 'Overview', () =>
      '<p>Ships use several separate voice systems so that a single failure – including a blackout – never leaves the bridge without a way to talk to the engine room and the steering gear.</p>' +
      TB(['System', 'Power', 'Typical use'], [
        ['Automatic telephone (exchange / PABX)', 'Ship’s supply to the exchange', 'Cabins, offices, workshops, all spaces – everyday calls'],
        ['Common battery / battery-less telephones', 'Central battery or the line itself', 'Direct lines between key stations'],
        ['Sound-powered telephone', 'None – the voice powers it', 'Bridge, engine control, steering gear and other key stations; works in a blackout'],
        ['Talk-back / intercom', 'Ship’s supply', 'Loudspeaking links, e.g. bridge to mooring stations or the engine room'],
        ['Engine-room telegraph', 'Ship’s supply (system dependent)', 'Engine orders and replies – one of the required means bridge to engine']]) +
      L([
        'ISO 21792 lists four telephone types: automatic, common battery, battery-less and sound-powered.',
        'Public address and general alarm have their own guide: ' + A('gapa.html', 'General Alarm &amp; Public Address') + '.',
        'Radio communications: ' + A('gmdss.html', 'GMDSS &amp; Radio Equipment') + '. Networks and VoIP: ' + A('shipnet.html', 'Onboard Networks &amp; Satcom') + '.']) + NOTE
    ],
    ['auto', '📞', 'Automatic telephones & exchange', () =>
      L([
        'An automatic exchange (PABX) connects extension telephones in cabins and working spaces. Larger ships may use digital or IP (VoIP) systems over the ship’s network.',
        'ISO 21792 covers quality, connectivity, installation, performance and maintenance of onboard telephone equipment, with shop, onsite and maintenance tests. It does not cover digital, LAN (VoIP) or wireless telephones.',
        'The exchange is one point of failure for every automatic extension – which is why key stations also have sound-powered or direct-line telephones.',
        'Know where the exchange is, how it is supplied, how to restart it and where the programming backup is kept.',
        'Telephones in hazardous areas must be certified for the zone – see ' + A('hazardous.html', 'Hazardous Areas &amp; Ex Equipment') + '.',
        '🧊 Open an exchange and follow a call: ' + A('telexchange3d.html', 'Telephone Exchange 3D Model') + '.']) + NOTE
    ],
    ['spt', '🔊', 'Sound-powered telephones', () =>
      FIG2() +
      L([
        'A sound-powered telephone needs no battery or supply: the speaker’s voice drives a dynamic transducer that generates the signal.',
        'Talk and call circuits are separate, so speech works even if the calling arrangement fails.',
        'Because it needs no power, it is the classic “second, independent means” between the bridge and the engine control position, and the link to the steering gear, that still works in a blackout.',
        'Stations are at the bridge, engine control position and steering gear compartment, and at other key stations (US guidance lists for example the radio room, lookout stations and fire pump room) – your ship’s drawings give the actual list.',
        'US rules (46 CFR 113.30) require these voice links to be independent of the vessel’s electrical system and to have booths in noisy spaces; other flags and class rules have their own wording.']) + NOTE
    ],
    ['talkback', '📣', 'Talk-back & intercom', () =>
      L([
        'A talk-back or intercom system gives hands-free loudspeaking communication between fixed stations – for example bridge to forward and aft mooring stations, or bridge to the engine room.',
        'It needs the ship’s supply and an amplifier, so it is not an independent means in a blackout unless it is fed from the emergency source as shown on the ship’s drawings.',
        'Outdoor stations need weatherproof (IP-rated) loudspeakers and microphones; check gaskets and cable glands.',
        'Typical faults: no audio from one station (cable, connector, speaker), howling or feedback (volume, microphone position), dead system (amplifier supply or fuse).',
        '🧊 See it in 3D, with the way of the voice and the faults: ' + A('talkback3d.html', 'Talk-Back System 3D Model') + '.']) + NOTE
    ],
    ['rules', '📜', 'What the rules ask for', () =>
      FIG1() +
      TB(['Requirement', 'Source (UK text of SOLAS)'], [
        ['Two means of communicating orders from the bridge to the engine control position; one an engine-room telegraph; the two independent of each other', 'SI 1997/1509 reg. 41 (SOLAS II-1/37)'],
        ['Means of communication to any other position from which the main engines – or the speed or direction of thrust – may be controlled', 'SI 1997/1509 reg. 41(2), (3)'],
        ['Engineers’ alarm, clearly audible in the engineers’ accommodation, operated from the engine control position', 'SI 1997/1509 reg. 42 (SOLAS II-1/38)'],
        ['Means of communication to order and respond to steering commands between the bridge and the steering gear compartment', 'MSN 1671 Schedule 6 (SOLAS II-1/29)'],
        ['On UMS ships, vocal communication between engine room / ECR, bridge and engineers’ accommodation', 'MSN 1671 Schedule 9 (SOLAS II-1/E)'],
        ['On passenger ships, internal communication equipment required in an emergency supplied from the emergency source', 'MSN 1698 Schedule 7 (SOLAS II-1/42)']]) +
      L(['Emergency power arrangements: ' + A('solasel.html', 'SOLAS Electrical Rules') + '. UMS alarms: ' + A('ums.html', 'Unmanned Machinery Space – UMS') + '.']) + NOTE
    ],
    ['power', '🔋', 'Power supply & emergency power', () =>
      L([
        'Sound-powered telephones need no supply – their value is that they still work in a blackout.',
        'The automatic exchange, talk-back amplifiers and the engine telegraph need a supply. Check on the ship’s drawings whether each is fed from the main board, the emergency board or a UPS / battery.',
        'On passenger ships the internal communication equipment required in an emergency must be supplied from the emergency source (36 h in the UK passenger text).',
        'After a blackout test, check that the exchange restarted correctly and that extensions work.',
        'UPS and battery care: ' + A('upsguide.html', 'Battery &amp; UPS Systems') + '.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'Which systems link the bridge, engine control, steering gear and engineers’ cabins, and which of them work without power.',
        'Where the exchange is, how it is supplied, restarted and backed up.',
        'How the sound-powered system calls and talks, and where its stations and plug-in points are.',
        'How the engineers’ alarm is operated and tested.',
        'That the bridge – steering gear communication is part of the steering gear checks within 12 hours before departure (SOLAS V/26), and that all voice links are tested in blackout drills.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & tests', () =>
      TB(['Check', 'Notes'], [
        ['Bridge – engine control – steering gear voice links', 'Test regularly with each station calling and answering; bridge – steering gear within 12 h before departure (SOLAS V/26)'],
        ['Sound-powered handsets and cords', 'Push-to-talk, cord damage, earpiece and microphone clarity'],
        ['Engine-room booths / noise hoods and call lamps', 'Doors, seals and lamps working'],
        ['Engineers’ alarm', 'Audible in every engineer’s cabin'],
        ['Automatic exchange', 'Supply, back-up battery if fitted, programming backup, fault log'],
        ['Talk-back stations', 'Weatherproofing, speakers, microphones, amplifier'],
        ['Cables and junction boxes on deck', 'Water ingress, corrosion, damaged glands']]) +
      L(['Plan the jobs in the PMS – see ' + A('maintenance.html', 'Preventive Maintenance &amp; Spares') + '.']) + NOTE
    ],
    ['trouble', '🧰', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely causes', 'Check'], [
        ['All automatic extensions dead', 'Exchange supply or exchange fault', 'Exchange supply, breaker, restart, alarm/fault log'],
        ['One extension dead or noisy', 'Handset, cord, socket, line', 'Swap the handset; test the line pair for continuity and insulation'],
        ['Sound-powered: can call but not talk', 'Talk pair open, handset transducer', 'Swap handset; continuity of the talk pair'],
        ['Sound-powered: can talk but no call', 'Call circuit or call device fault', 'Call pair continuity; calling device and indicator'],
        ['Crosstalk or hum', 'Damaged insulation, wet junction box, poor screen', 'Insulation test with equipment disconnected; dry and reseal boxes'],
        ['Talk-back howling', 'Volume too high, microphone near speaker', 'Volume, positions, amplifier settings']]) +
      L(['General method: ' + A('troubleshoot.html', 'Troubleshooting Assistant') + '.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>Regulations, notices and standards used to check the facts on this page. Links open in a new tab; pages can move or change.</p>' + sourceList(SRC)
    ]
  ];
  ETO.page({
    title: 'Telephones & Talk-back (Guide)', icon: '☎️', accent: '#b45309',
    subtitle: 'Ship internal voice communication for the ETO: automatic telephone exchange, sound-powered telephones, talk-back and intercom, the communication rules (bridge – engine – steering gear, engineers’ alarm, UMS), power supply, maintenance and troubleshooting.',
    refs: ['SOLAS II-1/37', 'SOLAS II-1/38', 'ISO 21792'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
