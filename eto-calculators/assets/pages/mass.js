(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const X = (u, t) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}&nbsp;↗</a>`;
  const MC = 'MASS Code';
  const NOTE = `<p>Knowledge guide for ETOs. The IMO MASS Code (resolution MSC.595(111), May 2026) is non-mandatory; a mandatory code is planned for adoption by July 2030 and entry into force on 1 January 2032 (IMO road map). Each MASS works to its own approved Concept of Operations (ConOps) – the flag state, class and the system maker’s manuals govern.</p>`;
  const GP = '<p class="muted"><b>General practice:</b> the points in this list are common practice, not taken from the MASS Code or one maker’s manual – your ship’s ConOps and manuals govern.</p>';
  const RED = '#dc2626', GRN = '#16a34a', AMB = '#d97706', BLU = '#2563eb', PUR = '#9333ea';
  const tc = (x, y, s, c, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" style="font-size:11.5px;font-weight:700;fill:${c}">${s}</text>`;
  const wedge = (cx, cy, r, a1, a2, c) => { const p = a => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)].map(v => v.toFixed(1)).join(' '); return `<path d="M${cx} ${cy}L${p(a1)}A${r} ${r} 0 0 1 ${p(a2)}Z" fill="color-mix(in srgb,${c} 14%,transparent)" stroke="${c}" stroke-width="1.4"/>`; };

  // ---------- Figure 1: degrees of autonomy (stepper) ----------
  const F1 = () => { const D = ETO.D;
    const DG = [['Degree One', 'automation, crew on board'], ['Degree Two', 'remote, crew on board'], ['Degree Three', 'remote, no crew'], ['Degree Four', 'fully autonomous']];
    let s = DG.map(([t, sub], i) => D.box(20 + i * 185, 20, 165, 50, t, sub, 'd' + (i + 1), 'p' + (i + 1))).join('') +
      D.box(40, 130, 260, 90, 'Ship', '', 'sh') + D.box(460, 130, 260, 90, 'Remote Operations Centre', '', 'roc') +
      `<g data-v="v1">${tc(170, 196, 'crew on board in control', GRN)}${tc(590, 196, 'not needed', 'var(--ink-3)')}</g>` +
      `<g data-v="v2">${tc(170, 196, 'crew on board, ready to take over', AMB)}${tc(590, 196, 'controls the ship', GRN)}${D.w('300,175 460,175', '', 'dsh')}${D.t(380, 166, 'control + data', 'bs')}</g>` +
      `<g data-v="v3">${tc(170, 196, 'no seafarers on board', RED)}${tc(590, 196, 'controls the ship', GRN)}${D.w('300,175 460,175', '', 'dsh')}${D.t(380, 166, 'control + data', 'bs')}</g>` +
      `<g data-v="v4">${tc(170, 196, 'ship’s system decides and acts', PUR)}${tc(590, 196, 'supervises', AMB)}${D.w('300,175 460,175', '', 'dsh')}${D.t(380, 166, 'supervision', 'bs')}</g>`;
    return ETO.fig({ id: 'mdg', title: 'Degrees of autonomy from the 2021 scoping exercise (MSC.1/Circ.1638) – not used by the MASS Code', w: 760, h: 236, minw: 620, svg: s,
      steps: [
        { t: 'Degree One', live: ['p1'], show: ['v1'], d: 'Ship with automated processes and decision support: seafarers on board operate and control the ship’s systems. Some operations may be automated and at times unsupervised, with seafarers ready to take control (IMO MSC.1/Circ.1638, 3.4). IMO treats this as a conventional ship with extra decision-support functions.' },
        { t: 'Degree Two', live: ['p2'], show: ['v2'], d: 'Remotely controlled ship with seafarers on board: the ship is controlled and operated from another location; seafarers on board are available to take control.' },
        { t: 'Degree Three', live: ['p3'], show: ['v3'], d: 'Remotely controlled ship without seafarers on board: controlled and operated from another location, nobody on board.' },
        { t: 'Degree Four', live: ['p4'], show: ['v4'], d: 'Fully autonomous ship: the ship’s operating system makes decisions and determines actions by itself. The list is not a hierarchy, and one ship may use several degrees during a single voyage (MSC.1/Circ.1638, 3.5). The MASS Code does not use these degrees: it works with modes of operation (4.22), the ship’s ConOps and its Operational Envelope, and keeps a human master responsible in every mode (8.7.3).' }],
      keys: {
        d1: ['Degree One', 'Automated processes and decision support, crew on board.'], d2: ['Degree Two', 'Remote control, crew on board.'], d3: ['Degree Three', 'Remote control, no crew.'], d4: ['Degree Four', 'Fully autonomous.'],
        sh: ['Ship (MASS)', 'A ship is a MASS only when autonomous or remote technologies replace or support crew functions and it holds a MASS Safety Certificate – extra automation alone does not make it a MASS (IMO).'],
        roc: ['Remote Operations Centre (ROC)', 'A location remote from the MASS from which some or all of its functions can be operated (MASS Code 4.31). Each ROC needs a MASS ROC Certificate for each MASS it operates (5.3.1).'] } }); };

  // ---------- Figure 2: ship <-> shore link (tap) ----------
  const F2 = () => { const D = ETO.D;
    let s = D.box(20, 20, 150, 44, 'Navigation', 'ANS + sensors', 'nav') + D.box(20, 100, 150, 44, 'Machinery & power', 'remote / auto', 'mp') + D.box(20, 180, 150, 44, 'Alarms', 'alert management', 'al') +
      D.w('170,42 195,42 195,202 170,202', '', 'dsh') + D.w('170,122 220,122', '', 'dsh') + D.dot(195, 122) +
      D.box(220, 92, 150, 60, 'Remote / autonomy', 'control system', 'cs') +
      D.w('295,152 295,214', '', 'dsh') + D.box(220, 214, 150, 44, 'Data logging', '≥ 30 days', 'dl') +
      D.w('370,122 410,122', '', 'dsh') + D.dot(410, 122) + D.w('410,122 410,60 440,60', '', 'dsh') + D.w('410,122 410,184 440,184', '', 'dsh') +
      D.box(440, 38, 140, 44, 'Link 1', 'e.g. VSAT', 'l1') + D.box(440, 162, 140, 44, 'Link 2', 'e.g. LEO / 4G', 'l2') +
      D.w('580,60 610,60 610,122', '', 'dsh') + D.w('580,184 610,184 610,122', '', 'dsh') + D.dot(610, 122) + D.w('610,122 630,122', '', 'dsh') +
      D.box(630, 87, 120, 70, 'ROC', 'control station', 'roc') +
      D.t(510, 118, 'status, video ↔', 'bs') + D.t(510, 134, 'commands', 'bs');
    return ETO.fig({ id: 'mlk', title: 'Ship ↔ shore link – two independent paths to the Remote Operations Centre (typical)', w: 760, h: 270, minw: 620, svg: s,
      keys: {
        nav: ['Navigation', 'Autonomous Navigation System (ANS) or remote navigation system with its sensors (MASS Code 4.3, ch.16).'],
        mp: ['Machinery & power', 'Must keep autonomous / remote functions running in normal operation, fallback states and emergencies, and be fault tolerant to connectivity being lost (24.2.3, 24.2.5).'],
        al: ['Alert management', 'Alarms reach the crew on board and the remote operators (ch.13).'],
        cs: ['Remote / autonomy control system', 'Collects ship data, sends it ashore and carries out commands. Software must be managed and supported for its whole life (18.2.6).'],
        dl: ['Data logging', 'Data kept electronically for at least 30 days, with enough detail to rebuild a complete record (9.10.2, 9.10.4); SOLAS V/20 VDR rules apply (9.10.6).'],
        l1: ['Link 1', 'Connectivity must stay at capacity after a single failure (17.2.5); quality of service covers bandwidth, integrity, reliability, resilience and latency (17.2.3). Satcom hardware: see Onboard Networks & Satcom.'],
        l2: ['Link 2', 'Independent second path (redundancy based on the risk assessment, 17.2.6). Avoid common points – same power supply, same router (general practice).'],
        roc: ['ROC control station', 'Must show the connectivity status, which systems can be controlled and from where, and alarms when conditions leave the Operational Envelope (18.2.4). Control can never be exercised from two places at once, and the present control location is shown both ashore and on board (18.2.5).'] } }); };

  // ---------- Figure 3: sensor coverage (tap) ----------
  const F3 = () => { const D = ETO.D;
    const cx = 330, cy = 175;
    let s = D.hs('rd', `<circle cx="${cx}" cy="${cy}" r="140" fill="color-mix(in srgb,${BLU} 6%,transparent)" stroke="${BLU}" stroke-width="1.4" stroke-dasharray="6 4"/>`) +
      D.hs('ld', `<circle cx="${cx}" cy="${cy}" r="78" fill="color-mix(in srgb,${PUR} 8%,transparent)" stroke="${PUR}" stroke-width="1.4"/>`) +
      D.hs('cm', wedge(400, cy, 125, -35, 35, GRN)) + D.hs('ir', wedge(400, cy, 138, -10, 10, RED)) + D.hs('rc', wedge(260, cy, 70, 145, 215, AMB)) +
      `<path d="M260 163H390L412 175L390 187H260Z" fill="var(--card)" stroke="var(--ink-2)" stroke-width="2"/>` + D.dot(300, 175) +
      D.t(cx, 30, 'radar', 'bs') + D.t(cx, 112, 'lidar', 'bs') + D.t(470, 128, 'cameras', 'bs') + D.t(555, 166, 'IR camera', 'bs', 'start') + D.t(222, 236, 'rear camera', 'bs') + D.t(380, 84, 'no camera (beam)', 'bs') + D.t(380, 276, 'no camera (beam)', 'bs') +
      D.hs('ai', `<path d="M660 140l-9 18h18z" fill="${AMB}"/>`) + D.t(660, 130, 'other ship (AIS)', 'bs') + D.w('660,158 660,290', '', 'dsh') +
      D.w('300,175 300,312 580,312', '', 'dsh') + D.box(580, 290, 160, 44, 'Sensor fusion', 'situational awareness', 'sf');
    return ETO.fig({ id: 'mss', title: 'Sensor coverage – what replaces the lookout (typical, top view, bow to the right)', w: 760, h: 344, minw: 620, svg: s,
      keys: {
        rd: ['Radar', 'All-round detection. Radar, lidar, AIS and cameras are among the sensors fitted on Yara Birkeland, for example (Baird Maritime vessel review). See the Radar guide.'],
        ld: ['Lidar', 'Laser ranging for short-range, close-quarters detection (e.g. berthing).'],
        cm: ['Day cameras', 'Visual lookout for the remote operator and the detection software. Salt, rain and spray on lenses are the usual problem – check washers and heaters (general practice).'],
        ir: ['Infrared (thermal) camera', 'Sees heat at night and in poor light (general practice).'],
        rc: ['Rear camera', 'Covers astern only. In this typical layout the beam sectors (about 110° each side) have no camera – there the picture relies on radar and lidar. Real ships set camera coverage in their own design: know where your ship’s blind sectors are (general practice).'],
        ai: ['AIS targets', 'Identity, position, course and speed of other ships. See the AIS guide.'],
        sf: ['Sensor fusion', 'Combines all sensors into one picture. The ANS must continuously monitor and analyse the situation, predict future status and make the information accessible (MASS Code 16.4.2), and act in line with COLREG to avoid collision and grounding (16.4.3).'] } }); };

  // ---------- Figure 4: link loss -> fallback (stepper) ----------
  const F4 = () => { const D = ETO.D;
    let s = D.box(20, 90, 170, 70, 'MASS', 'ship', 'ms', 'p1 p2 p4') + D.box(570, 90, 170, 70, 'ROC', 'remote operators', 'roc', 'p1 p2 p4') +
      D.box(300, 30, 160, 44, 'Link 1', 'e.g. VSAT', 'l1', 'p1 p4') + D.box(300, 150, 160, 44, 'Link 2', 'e.g. LEO / 4G', 'l2', 'p1 p2 p4') +
      D.w('190,125 240,125', 'p1 p2 p4') + D.dot(240, 125) + D.w('240,125 240,52 300,52', 'p1 p4') + D.w('240,125 240,172 300,172', 'p1 p2 p4') +
      D.w('460,52 520,52 520,125', 'p1 p4') + D.w('460,172 520,172 520,125', 'p1 p2 p4') + D.dot(520, 125) + D.w('520,125 570,125', 'p1 p2 p4') +
      `<g data-v="x1"><path d="M330 34l100 36M430 34l-100 36" stroke="${RED}" stroke-width="3"/></g>` +
      `<g data-v="x2"><path d="M330 154l100 36M430 154l-100 36" stroke="${RED}" stroke-width="3"/></g>` +
      `<g data-v="fb">${D.w('105,160 105,210')}${D.box(20, 210, 300, 50, 'Fallback state', 'e.g. stop, hold position or anchor', 'fbs', '', 'red')}${tc(655, 186, 'ALARM – link lost', RED)}</g>`;
    return ETO.fig({ id: 'mfb', title: 'Link loss → fallback – what the ship does on its own (typical)', w: 760, h: 270, minw: 620, svg: s,
      steps: [
        { t: 'Normal – both links up', live: ['p1'], d: 'The MASS is inside its Operational Envelope (OE) – the description of its capabilities and limits (MASS Code 4.27). Connectivity performance is monitored against stated requirements (17.2.9).' },
        { t: 'Link 1 lost – Link 2 carries on', live: ['p2'], show: ['x1'], d: 'A single failure: connectivity must be maintained at capacity in the case of a single failure (17.2.5). If capacity drops, higher-priority data prevails over lower-priority data, per a predefined scheme in the ConOps (17.2.7).' },
        { t: 'Both links lost – fallback state', live: ['p3'], show: ['x1', 'x2', 'fb'], d: 'The MASS cannot stay within its OE, so it enters a predefined fallback state (8.4.1). The fallback response must avoid harm to life, other ships, infrastructure and the environment (8.4.3), and the ship must notify crew and remote operators (8.4.5). Machinery and power must support fallback states and tolerate lost connectivity (24.2.5); anchoring must be possible autonomously or remotely in fallback states (23.2.5). Beyond the fallback state, contingency plans apply (8.5).' },
        { t: 'Link restored – recover', live: ['p4'], d: 'Links are back. The fallback response includes how to recover (4.11). Remote operators must get ample time and information to regain situational awareness before taking control (8.7.4), with no loss of control during transfer (18.2.5).' }],
      keys: {
        ms: ['MASS', 'Its machinery and electrical installations must work in normal operation, fallback states and emergencies (MASS Code 24.2.3).'],
        roc: ['ROC', 'Sees connectivity status and gets the alarm when the link degrades (18.2.4).'],
        l1: ['Link 1', 'First path.'], l2: ['Link 2', 'Independent second path.'],
        fbs: ['Fallback state', 'A predefined state entered when the MASS cannot stay within its OE (4.12). There may be more than one, and they must be risk-assessed and testable (8.4.2, 8.4.4). Which state (stop, hold position, anchor…) depends on the ship’s ConOps.'] } }); };

  const S = [
    ['overview', '🧭', 'Overview', () =>
      '<p>Autonomous and remotely operated ships – Maritime Autonomous Surface Ships (MASS) – are moving from trials into regulation. In May 2026 IMO adopted the non-mandatory MASS Code. For the ETO, MASS means more sensors, more data links, more automation to keep alive – and a ship that must look after itself when something fails.</p>' +
      L(['Degrees of autonomy (2021 scoping exercise) and how the MASS Code classifies instead.', 'The Remote Operations Centre and the ship–shore link.', 'Sensors and situational awareness.', 'Fallback states, redundancy and fault-finding.']) +
      `<p>Not repeated here: satcom hardware and LAN (${A('shipnet.html', 'Onboard Networks & Satcom')}), cyber rules UR E26/E27 (${A('cyber.html', 'Cyber & OT Security')}), and trend monitoring (${A('condition.html', 'Condition Monitoring')}).</p>` + NOTE
    ],
    ['levels', '🤖', 'Autonomy degrees & the MASS Code', () =>
      F1() +
      L([
        '<b>What a MASS is</b> – a ship which, to a varying degree, can operate independently of human interaction (MASS Code 4.19). IMO: only a ship whose remote or autonomous technology replaces or supports crew functions, with a MASS Safety Certificate, counts – more automation alone does not.',
        '<b>MASS Code</b> – non-mandatory, adopted by resolution MSC.595(111) in May 2026, effective 1 July 2026; applies to SOLAS cargo ships (generally 500 GT and above on international voyages), recommended as far as practicable for smaller ones (IMO).',
        '<b>Road map</b> – Experience-Building Phase framework (MSC 112, December 2026); mandatory code developed in 2028 with a new SOLAS chapter; adoption expected by 1 July 2030 for entry into force on 1 January 2032 (IMO).',
        '<b>Before the Code</b> – trials ran under Interim Guidelines for MASS trials (MSC.1/Circ.1604, 2019); the Regulatory Scoping Exercise (MSC.1/Circ.1638, 2021) found the gaps.',
        '<b>Degrees vs the Code</b> – the four degrees in the drawing come from the 2021 Regulatory Scoping Exercise (MSC.1/Circ.1638), used to review the existing IMO instruments. The MASS Code does not classify ships by degree: it uses modes of operation (4.22), and each ship is approved for its own ConOps and Operational Envelope.',
        '<b>Key ideas</b> – Concept of Operations (ConOps), Operational Envelope (OE), fallback state, modes of operation, and a human master always responsible, even when not on board (8.7.3).',
        '<b>Certificates</b> – MASS Safety Certificate for the ship, MASS ROC Certificate for each ROC per MASS (ch.5).',
        '<b>Class</b> – e.g. DNV class guideline DNV-CG-0264 “Autonomous and remotely operated ships” and its AROS notations.',
        '<b>In service</b> – IMO: no internationally trading SOLAS cargo ship yet operates autonomously or remotely; trials have shown it is feasible. Yara Birkeland (battery-electric container ship, Norway) is monitored from a ROC in Horten (Kongsberg) and is in commercial service with crew on board – three, planned to be reduced to two (Yara).']) + NOTE
    ],
    ['link', '📶', 'Remote control centre & link', () =>
      F2() +
      L([
        '<b>Goal</b> – connectivity maintained between MASS and ROC, sufficient for effective monitoring and/or control (MASS Code 17.1).',
        '<b>Quality of service</b> – bandwidth, data integrity, reliability, resilience and latency adequate for safe operation, including weather limits (17.2.3, 17.2.4).',
        '<b>Single failure</b> – connectivity maintained at capacity after a single failure; further redundancy from the risk assessment (17.2.5, 17.2.6).',
        '<b>Priority</b> – data categorised and prioritised so the most important gets through when capacity drops (17.2.7).',
        '<b>Integrity and security</b> – data from authorised, authenticated sources and protected (17.2.10) – see the Cyber guide.',
        '<b>ROC</b> – secure facility, reliable links to the ship, third parties and persons on board, failure and recovery of the ROC must not cause an unsafe state (18.2.2).',
        '<b>Handover</b> – control never in two places at once, present control location shown on board and ashore, no loss of control on transfer (18.2.5).',
        '<b>Override</b> – the ANS can be overridden from where navigation control is exercised; override means simple, independent and immediate (16.5).']) +
      H('ETO checks on the link') + L(['Both links up, and their monitoring and alarms work.', 'Power supplies for each link path – separate UPS / circuits where designed.', 'Antenna and cable condition (see Onboard Networks & Satcom).', 'Changeover test: drop link 1 under control and confirm traffic moves to link 2.', 'Logging running and storing at least 30 days.']) + GP + NOTE
    ],
    ['sensors', '📷', 'Sensors & situational awareness', () =>
      F3() +
      L([
        '<b>What is required</b> – the navigation system must keep adequate situational awareness: continuously monitor all information needed for safe navigation, analyse the situation and predict future status, and make the information accessible (MASS Code 16.4.2).',
        '<b>Collision avoidance</b> – action in line with COLREG to prevent collisions, allisions and groundings, timely and within safe limits (16.4.3).',
        '<b>Technology neutral</b> – the Code sets goals, not sensor types. Real ships combine radar, lidar, AIS and cameras (e.g. Yara Birkeland), often with thermal cameras (general practice).',
        '<b>Failure</b> – if the ANS fails, the MASS must be operable safely by alternative means (16.3.2 EP4).']) +
      H('ETO care of sensors') + L(['Lenses and domes clean – salt, soot and spray blind cameras and lidar; check washers, wipers and heaters.', 'Power and network to each sensor: one failed PoE switch can blind a whole sector.', 'Time sync (GNSS / NTP): fusion needs all sensors on the same time.', 'Calibration and alignment after any mast or bracket work.', 'Compare each sensor with the others – a camera that shows nothing in a busy channel is faulty.']) + GP + NOTE
    ],
    ['fallback', '🛟', 'Fallback & minimum risk condition', () =>
      F4() +
      L([
        '<b>Terms</b> – degraded state (deviation that can lead to fallback), fallback state (predefined state when the MASS cannot stay inside its OE), unsafe state (outside the OE but not in a fallback state) (MASS Code 4.9, 4.12, 4.41).',
        '<b>Design</b> – redundant sub-systems; systems handle and recover from failures and continue at reduced performance (9.6).',
        '<b>Power</b> – power production and distribution keep the MASS in normal operation and fallback states, and essential systems in emergencies for the SOLAS periods (24.2.4).',
        '<b>Servicing</b> – measures to stop machinery or electrical systems being started remotely or autonomously while people on board work on them, and safe reactivation afterwards (24.2.7; also 15.2).',
        '<b>People</b> – qualified, authorised persons on board or remotely to monitor faults and put them right (15.3).']) +
      H('Fault-finding – symptom → likely causes → checks') +
      TB(['Symptom', 'Likely causes', 'Checks'], [
        ['Link 1 drops often', 'Antenna blockage, rain fade, modem or cable fault', 'Check link logs against heading/weather; antenna and cable (Satcom guide)'],
        ['Both links drop together', 'Common point: same UPS, router, firewall or power circuit', 'Trace both paths to find the shared item; report as a design weakness'],
        ['Video to ROC freezes, control data OK', 'Bandwidth low – priority scheme working as designed', 'Check link capacity and priority settings'],
        ['Sensor missing from the fused picture', 'Sensor power, network port, dirty lens, heater failed', 'Check power, switch port, lens and heater'],
        ['Ship enters fallback without link loss', 'Outside the OE (visibility, weather) or a system fault', 'Read the alert and data log; find which limit was exceeded'],
        ['Equipment starts while being serviced', 'Remote/autonomous start not blocked', 'Stop work; apply the lock-out measures required by the ConOps']]) + GP + NOTE
    ],
    ['eto', '🎓', 'What to remember', () =>
      L([
        'Four degrees from the 2021 scoping exercise (MSC.1/Circ.1638): automation with crew, remote with crew, remote without crew, fully autonomous. The MASS Code itself uses modes of operation, ConOps and OE, not degrees.',
        'MASS Code (MSC.595(111), 2026) is non-mandatory; mandatory code planned for 2030 / 2032.',
        'A human master is always responsible, even ashore.',
        'Link: stays at capacity after a single failure; priority data first.',
        'Leaving the Operational Envelope → predefined fallback state, with alarms to crew and ROC.',
        'Power and machinery must carry the ship through fallback states and tolerate lost connectivity.',
        'Block remote starts while people work on equipment.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>Rules and references for the values and methods used here. Links open in a new tab; pages can move or change.</p>' +
      `<ol class="srcs">${SRC.map(([t, u]) => `<li>${X(u, t)}</li>`).join('')}</ol>`
    ]
  ];
  const SRC = [
    ['IMO – Autonomous shipping (MASS Code adoption, road map, FAQ)', 'https://www.imo.org/en/MediaCentre/HotTopics/Pages/Autonomous-shipping.aspx'],
    ['IMO Resolution MSC.595(111) – International Code of Safety for Maritime Autonomous Surface Ships (MASS Code), MSC 111/22 Annex 16', 'https://wwwcdn.imo.org/localresources/en/MediaCentre/Documents/MSC%20111-22-Annex%2016%20%28Secretariat%29.pdf'],
    ['IMO MSC.1/Circ.1638 – Outcome of the Regulatory Scoping Exercise for MASS (degrees of autonomy)', 'https://wwwcdn.imo.org/localresources/en/MediaCentre/Documents/MSC.1-Circ.1638%20-%20Outcome%20Of%20The%20Regulatory%20Scoping%20ExerciseFor%20The%20Use%20Of%20Maritime%20Autonomous%20Surface%20Ships...%20%28Secretariat%29.pdf'],
    ['IMO MSC.1/Circ.1604 – Interim Guidelines for MASS trials', 'https://wwwcdn.imo.org/localresources/en/MediaCentre/HotTopics/Documents/MSC.1-Circ.1604%20-%20Interim%20Guidelines%20For%20Mass%20Trials%20%28Secretariat%29.pdf'],
    ['DNV – Autonomous and remotely operated ships, class guideline DNV-CG-0264', 'https://dnv.com/maritime/autonomous-remotely-operated-ships/class-guideline'],
    ['Yara – Yara Birkeland two years on (crew on board: three, to be reduced to two)', 'https://www.yara.com/link/95702a49df4b4496b2d7e4737e7d6a0a.aspx'],
    ['Kongsberg – Yara Birkeland, the first electric autonomous ship', 'https://kongsberg.com/protecting-people-and-planet/2024/5/first-electric-autonomous-ship'],
    ['Baird Maritime – Vessel review: Yara Birkeland (sensors fitted)', 'https://www.bairdmaritime.com/amp/story/shipping/boxships/vessel-review-yara-birkeland-electric-containership-to-be-fitted-with-autonomous-sailing-capability']
  ];
  ETO.page({
    title: 'Autonomous Ships – MASS (Guide)', icon: '🤖', accent: '#7c3aed',
    subtitle: 'Autonomous and remotely operated ships for the ETO: the 2021 degrees of autonomy and the 2026 MASS Code, the Remote Operations Centre and ship–shore link, sensors and situational awareness, fallback states and fault-finding.',
    refs: ['MASS Code 2026', 'MSC.1/Circ.1638', 'MSC.1/Circ.1604', 'DNV-CG-0264'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
