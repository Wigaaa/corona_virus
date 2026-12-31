(function () {
  const { stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const NOTE = '<p>Summary for orientation only. The ship’s approved drawings, the flag State and class rules and the maker’s manuals always govern. Equipment, antenna types and the TV services that can be received differ from ship to ship and from one sea area to another.</p>';
  const SG = (pts, p) => `<polyline class="ar dash" data-p="${p}" points="${pts}" marker-end="url(#ah)"/>`;

  // ---------- Figure 1: satellite TV chain ----------
  const FIG1 = () => { const D = ETO.D;
    const R = [[123, 'mess room', 'r1'], [203, 'crew lounge', 'r2'], [283, 'cabin', 'r3']];
    let s =
      D.t(20, 20, 'Above deck', 'lb', 'start') + D.t(20, 170, 'Below deck', 'lb', 'start') +
      D.box(20, 30, 170, 56, 'Antenna (dome)', 'dish, LNB, stabiliser', 'ant', 'a') +
      D.w('105,86 105,180', 'a') + D.t(113, 138, 'coax RG-6 / RG-11', 'bs', 'start') +
      D.box(20, 180, 170, 56, 'Below-deck unit', 'antenna control', 'bdu', 'a') +
      D.w('190,208 290,208', 'm') + D.t(240, 200, 'RF', 'bs') +
      D.box(290, 180, 160, 56, 'Multiswitch', 'one feed per receiver', 'ms', 'm') +
      D.w('450,208 500,208', 'r') + D.w('500,123 500,283', 'r') + D.dot(500, 208);
    R.forEach(([y, sub, k]) => { s += (y !== 208 ? D.dot(500, y) : '') + SG(`500,${y} 558,${y}`, 'r') + D.box(560, y - 23, 180, 46, 'Receiver + TV', sub, k, 'r'); });
    return ETO.fig({ id: 'tv', title: 'Satellite TV – antenna to cabin (simplified – tap a part)', w: 760, h: 320, minw: 620, svg: s,
      steps: [
        { t: 'Track', d: 'The stabilised antenna keeps the dish pointed at the satellite as the ship rolls, pitches and turns. It needs a clear view of the sky.', live: ['a'] },
        { t: 'Distribute', d: 'The LNB output comes down the coax to the below-deck unit. A multiswitch gives each receiver its own feed from the one antenna.', live: ['a', 'm'] },
        { t: 'Watch', d: 'Each receiver behaves as if it had its own dish and selects its own channel. With a multiswitch fitted, satellite changes are made from the antenna control unit.', live: ['a', 'm', 'r'] }],
      keys: {
        ant: ['Antenna (TVRO dome)', 'Dish, LNB and a stabilised pedestal under a radome. Mount it with a clear view of the sky, on a rigid and level base, near the centreline and away from the radar beam.'],
        bdu: ['Below-deck unit', 'Controls the antenna: satellite selection, tracking and status. Fed from a ship’s supply as shown on the drawings.'],
        ms: ['Multiswitch', 'Used with a quattro or dual LNB to feed several receivers from one antenna. Each output gives one receiver its own feed.'],
        r1: ['Receiver – mess room', 'Selects the channel. Programme rights and subscriptions depend on the service provider and the sea area.'],
        r2: ['Receiver – crew lounge', 'One output of the multiswitch per receiver.'],
        r3: ['Receiver – cabin', 'Cabin outlets are usually coax wall outlets. Some ships stream TV over the ship’s network (IPTV) instead.'] } }); };

  // ---------- Figure 2: IP CCTV ----------
  const FIG2 = () => { const D = ETO.D;
    const C = [[60, 'deck camera', 'c1'], [190, 'shell door', 'c2'], [320, 'ro-ro space', 'c3']];
    let s = '';
    C.forEach(([x, sub, k]) => { s += D.box(x - 55, 20, 110, 48, 'IP camera', sub, k, 'c') + SG(`${x},68 ${x},118`, 'v'); });
    s += D.box(20, 120, 340, 50, 'PoE switch', 'data and power on one cable', 'sw', 'p') +
      D.box(480, 120, 160, 50, 'UPS', 'if fitted', 'ups', 'u') +
      D.w('480,145 360,145', 'u') + D.t(420, 138, 'supply', 'bs') +
      D.w('560,170 560,232 320,232', 'u') + D.t(440, 226, 'supply', 'bs') +
      SG('190,170 190,203', 'v') +
      D.box(100, 205, 220, 54, 'NVR', 'records video', 'nvr', 'n') +
      SG('150,259 150,288', 'v') + SG('270,259 270,288', 'v') +
      D.box(100, 290, 100, 44, 'Monitor', 'bridge', 'm1', 'n') + D.box(220, 290, 100, 44, 'Monitor', 'ECR', 'm2', 'n');
    return ETO.fig({ id: 'cctv', title: 'IP CCTV – camera to monitor (simplified – tap a part)', w: 680, h: 350, minw: 600, svg: s,
      steps: [
        { t: 'Power', d: 'The PoE switch powers each camera over its network cable. The switch and the NVR are fed from the supply on the drawings – a UPS where one is fitted.', live: ['p', 'u'] },
        { t: 'Video', d: 'Each camera sends its video stream over the same cable to the switch, and on to the NVR, which records it.', live: ['p', 'u', 'v', 'c'] },
        { t: 'Monitor', d: 'Monitors show live or recorded pictures. On UK passenger ships with ro-ro or special category spaces, the TV surveillance and door monitors must be at a continuously manned position – on the bridge and in the engine control room.', live: ['p', 'u', 'v', 'c', 'n'] }],
      keys: {
        c1: ['IP camera – deck', 'Outdoor cameras need a weatherproof housing and a sealed cable entry. Check lens, wiper or heater if fitted.'],
        c2: ['IP camera – shell door', 'On UK passenger ships, a television system must give the bridge reliable information on the condition – including position – of bow, stern and loading doors that could lead to major flooding.'],
        c3: ['IP camera – ro-ro space', 'On UK passenger ships, special category and ro-ro spaces must be continuously patrolled or monitored by TV surveillance during the voyage.'],
        sw: ['PoE switch', 'IEEE 802.3af gives up to 15.4 W per port at the switch, 802.3at (PoE+) up to 30 W. The switch’s total PoE budget limits how many ports can draw full power at once.'],
        ups: ['UPS', 'Keeps recording and monitoring running through a short supply break, where fitted. Battery care: see the UPS guide.'],
        nvr: ['Network video recorder', 'Records the camera streams to disk. Check on the drawings how it is supplied. Check recording status, disk health and the clock (time stamps).'],
        m1: ['Monitor – bridge', 'Shows the camera views the bridge watch needs, e.g. ro-ro spaces and shell doors on passenger ships.'],
        m2: ['Monitor – ECR', 'UK passenger ship rules require the TV surveillance and leakage-detection monitors in the engine control room as well as on the bridge.'] } }); };

  const SRC = [
    ['UK – Merchant Shipping (Passenger Ship Construction: Ships of Classes I, II and II(A)) Regulations 1998, reg. 89: TV indication of shell doors, TV surveillance of special category and ro-ro spaces, monitors on bridge and in the ECR', 'https://www.legislation.gov.uk/uksi/1998/2514/regulation/89'],
    ['ILO – MLC 2006 amendments of 2022 in force 23 December 2024 (social connectivity, Standard A3.1)', 'https://www.ilo.org/resource/news/new-important-set-amendments-mlc-2006-will-enter-force-23-december-2024'],
    ['UK MCA – MGN 707 (M): MLC 2006 provision of social connectivity and internet access (from search results; host not reachable here)', 'https://www.gov.uk/government/publications/mgn-707-m-mlc-2006-provision-of-social-connectivity-and-internet-access/mgn-707-m-mlc-2006-provision-of-social-connectivity-and-internet-access'],
    ['KVH – TracVision M5 installation guide: siting, mounting, radar clearance, RG-6 / RG-11 coax, LNB types', 'https://s3.amazonaws.com/kpp-public/540416+C'],
    ['Multiswitch – principle (Wikipedia; from search results)', 'https://en.wikipedia.org/wiki/Multiswitch'],
    ['Power over Ethernet – IEEE 802.3af / 802.3at power per port (Wikipedia; from search results)', 'https://en.wikipedia.org/wiki/Power_over_Ethernet']];

  const S = [
    ['overview', '📺', 'Overview', () =>
      '<p>TV, internet and CCTV are hotel and safety systems the ETO usually looks after. TV and crew internet are welfare; CCTV can be a safety requirement – for example the shell doors and ro-ro spaces of passenger ships.</p>' +
      TB(['System', 'Main parts', 'Why it matters'], [
        ['Satellite TV (TVRO)', 'Stabilised antenna, below-deck unit, multiswitch, receivers', 'Crew welfare and recreation'],
        ['TV distribution', 'Coax cabling and outlets, or IPTV over the network', 'Brings TV to mess rooms, lounges and cabins'],
        ['Crew internet / Wi-Fi', 'Satcom, crew network, access points', 'Social connectivity – MLC 2006 as amended in 2022'],
        ['CCTV', 'IP cameras, PoE switch, recorder (NVR), monitors', 'Watch-keeping aid; on some passenger ships a rule requirement']]) +
      L([
        'Satcom links, the ship LAN, Wi-Fi and network segmentation are covered in ' + A('shipnet.html', 'Onboard Networks &amp; Satcom') + ' – this guide does not repeat them.',
        'Keeping crew and guest networks apart from ship systems: ' + A('cyber.html', 'Cyber &amp; OT Security') + '.']) + NOTE
    ],
    ['tvro', '🛰️', 'Satellite TV reception (TVRO)', () =>
      FIG1() +
      L([
        'A TVRO (TV receive-only) antenna is a dish and LNB on a stabilised, motorised pedestal under a dome. It keeps tracking the satellite as the ship moves.',
        'Reception depends on the satellite footprint: outside the footprint of the chosen satellite there is no picture, whatever the antenna does.',
        'Siting (maker’s guide): a clear view of the sky, a mounting surface level and rigid against vibration, near the centreline – and not at the same height as a radar, whose energy may overload the antenna. KVH suggests about 1.2 m (4 ft) above the radar and outside its beam.',
        'Blockage by masts, funnels and cranes gives sectors where the picture drops out as the ship turns.',
        'The LNB type (linear or circular polarisation) must suit the satellites to be received.']) + NOTE
    ],
    ['dist', '🔀', 'TV distribution', () =>
      L([
        'A quad LNB can feed a few receivers directly. A quattro LNB delivers only part of the band on each output, so it needs a multiswitch.',
        'A multiswitch lets many receivers share one antenna; each receiver acts as if it had its own dish. When a multiswitch is used, satellite changes are made at the antenna control unit, not from a receiver.',
        'Coax type matters: KVH gives RG-6 for runs up to 23 m (75 ft) and RG-11 for longer runs. Long runs and many outlets add losses – follow the system designer’s signal levels.',
        'Some ships distribute TV as IPTV over the ship’s network instead of coax. Then the TV traffic belongs on its own network segment – see ' + A('shipnet.html', 'Onboard Networks &amp; Satcom') + '.',
        'Keep a cable schedule: which multiswitch output goes to which outlet.']) + NOTE
    ],
    ['cctv', '📹', 'CCTV', () =>
      FIG2() +
      L([
        'Most new systems use IP cameras powered over the network cable (PoE), a network video recorder (NVR) and monitors. Older systems use analogue cameras on coax.',
        'PoE: IEEE 802.3af up to 15.4 W per port at the switch; 802.3at (PoE+) up to 30 W, typically needed by PTZ cameras or cameras with heaters. Check the switch’s total PoE budget, not just the per-port rating.',
        'Camera locations and the CCTV network segment are covered in ' + A('shipnet.html', 'Onboard Networks &amp; Satcom') + '.']) +
      TB(['UK passenger ships (Classes I, II, II(A)) – reg. 89', 'What it asks for'], [
        ['Shell doors', 'A television system gives the bridge reliable information on the condition, including position, of bow, stern and loading doors that could lead to major flooding of special category or ro-ro spaces'],
        ['Leakage detection', 'On ships built on or after 1 July 1997, leakage detection at those doors'],
        ['Special category and ro-ro spaces', 'Continuously patrolled or monitored by TV surveillance during the voyage, with monitors at a continuously manned position'],
        ['Monitor positions', 'Monitors for TV surveillance and leakage detection in the engine control room as well as on the bridge']]) + NOTE
    ],
    ['welfare', '🌐', 'Crew welfare & internet (MLC)', () =>
      L([
        'The 2022 amendments to the Maritime Labour Convention (in force 23 December 2024) add social connectivity to the recreational facilities the ship must provide (Standard A3.1).',
        'The guidance (Guideline B3.1.11) speaks of reasonable access to ship-to-shore telephone, e-mail and internet, with any charges reasonable.',
        'In the UK, MGN 707 explains how this applies and warns of the cyber risk of crew access (from search results – the MCA page could not be opened here).',
        'For the ETO this usually means keeping the crew Wi-Fi, access points and the crew network working – and kept separate from ship systems: ' + A('cyber.html', 'Cyber &amp; OT Security') + '.']) + NOTE
    ],
    ['power', '🔌', 'Power & cabling', () =>
      L([
        'Check on the drawings where the antenna below-deck unit, the multiswitch or amplifiers, the PoE switch and the NVR are fed from – main board, emergency board or a UPS.',
        'Where CCTV is a rule requirement (e.g. shell doors and ro-ro spaces on passenger ships), its supply arrangement is part of the approved design – do not change it without approval.',
        'Leave a service loop at the antenna and seal deck cable entries; water in a coax connector is a common cause of lost signal.',
        'Use the coax type and connectors the maker specifies; do not mix 50 Ω and 75 Ω parts.',
        'UPS care: ' + A('upsguide.html', 'Battery &amp; UPS Systems') + '. Equipment in hazardous areas: ' + A('hazardous.html', 'Hazardous Areas &amp; Ex Equipment') + '.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'How the TV antenna is controlled: satellite selection, where the antenna control unit is, and how to restart it.',
        'Which multiswitch output feeds which outlet or receiver.',
        'Where the CCTV switch, NVR and monitors are, how they are powered, how to replay recordings and how long they are kept.',
        'Which cameras and monitors are a rule requirement on your ship (e.g. shell doors, ro-ro spaces) and must be reported if they fail.',
        'That crew internet and IPTV must stay separate from ship control systems.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & tests', () =>
      TB(['Check', 'Notes'], [
        ['TV antenna dome', 'Cracks, seals, mounting bolts; keep it clean'],
        ['Deck cables and connectors', 'Water ingress, corrosion, damaged glands; service loop intact'],
        ['TV reception', 'All outlets and receivers working; note blocked sectors'],
        ['CCTV cameras', 'Picture quality, lens clean, housing sealed, wiper / heater if fitted'],
        ['NVR', 'Recording on all cameras, disk health, clock set correctly, retention time'],
        ['Rule-required CCTV and door indication', 'Monitors on bridge and ECR working; test as the ship’s procedures require'],
        ['PoE switch and UPS', 'Port status, PoE budget, UPS battery test']]) +
      L(['Plan the jobs in the PMS – see ' + A('maintenance.html', 'Preventive Maintenance &amp; Spares') + '.']) + NOTE
    ],
    ['trouble', '🧰', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely causes', 'Check'], [
        ['No TV anywhere', 'Outside satellite footprint, antenna not tracking, below-deck unit supply', 'Ship position vs. footprint; antenna status at the control unit; supply and restart'],
        ['Picture drops when the ship turns', 'Blockage by mast, funnel or crane', 'Note the heading; compare with blocked sectors'],
        ['Picture lost in heavy rain', 'Heavy rain weakens the satellite signal (rain fade)', 'Picture returns when the rain eases; if not, check the antenna'],
        ['One outlet dead', 'Cable, connector, multiswitch output, receiver', 'Swap receiver; check connector for water; try another multiswitch output'],
        ['Some channels missing', 'Wrong LNB type or multiswitch input, receiver settings', 'LNB polarisation, multiswitch inputs, receiver set-up'],
        ['CCTV camera offline', 'PoE port, cable, camera', 'Switch port status and PoE budget; cable test; reboot the camera'],
        ['No recording', 'NVR disk full or failed, recording schedule', 'NVR status and disk health']]) +
      L(['General method: ' + A('troubleshoot.html', 'Troubleshooting Assistant') + '.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>Regulations, notices and maker’s guides used to check the facts on this page. Links open in a new tab; pages can move or change.</p>' + sourceList(SRC)
    ]
  ];
  ETO.page({
    title: 'TV, Entertainment & CCTV (Guide)', icon: '📺', accent: '#b45309',
    subtitle: 'Ship TV, crew connectivity and CCTV for the ETO: satellite TV antennas (TVRO), TV distribution and multiswitches, IP CCTV and PoE, the UK passenger-ship TV surveillance rules, MLC social connectivity, power, maintenance and troubleshooting.',
    refs: ['MLC 2006 A3.1', 'IEEE 802.3af/at'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
