(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const NOTE = '<p>General guidance for all DP vessels. The vessel’s DP FMEA, operations manual, ASOG / WSOG, maker documentation and class rules always govern.</p>';

  const NF1 = () => { const D = ETO.D; return ETO.fig({ id: 'dov', title: 'DP control loop – measure, calculate, act (typical)', w: 860, h: 350, minw: 680,
  svg: D.box(250, 10, 160, 40, 'Set-point', 'DPO console', 'sp') + D.pa('330,50 330,74') +
    D.box(700, 10, 140, 40, 'Power plant', 'PMS', 'pw') + D.pa('770,50 770,74') +
    D.box(20, 76, 160, 70, 'Measure', 'refs · gyro · MRU · wind', 'ms') + D.pa('180,111 238,111') +
    D.box(240, 76, 180, 70, 'Calculate', 'model · Kalman filter', 'ca') + D.pa('420,111 478,111') +
    D.box(480, 76, 160, 70, 'Allocate', 'thrust allocation', 'al') + D.pa('640,111 698,111') +
    D.box(700, 76, 140, 70, 'Thrusters', 'propellers · rudders', 'th') +
    D.pa('770,146 770,240 562,240') + D.box(360, 210, 200, 60, 'Vessel', 'position & heading', 'vs') + D.pa('360,240 100,240 100,148') +
    D.t(230, 232, 'measured again', 'bs') + D.t(660, 232, 'forces & moment', 'bs') +
    D.box(360, 300, 200, 40, 'Wind · waves · current', '', 'env') + D.pa('460,300 460,272'),
  keys: {
    sp: ['Set-point', 'Position and heading (or a track) chosen by the DPO.'],
    pw: ['Power plant & PMS', 'Must always supply enough power for the thrusters – power and DP are one system.'],
    ms: ['Measure', 'Position references (DGNSS, acoustics, laser, radar, taut wire), heading (gyros), motion (MRU) and wind sensors.'],
    ca: ['Calculate', 'DP controller with a mathematical vessel model (Kalman filter): estimates position, velocity and the unknown “current” force; wind is fed forward.'],
    al: ['Allocate', 'Thrust allocation distributes the required force and moment among thrusters, propellers and rudders.'],
    th: ['Thrusters', 'Act on the vessel – see the Thrusters guide for the readiness chain.'],
    vs: ['Vessel', 'Its new position and heading are measured again – a closed loop.'],
    env: ['Environment', 'Wind, waves and current push the vessel; the DP counters them. Wind is measured and fed forward.'] } }); };
  const NF2 = () => { const D = ETO.D; const grp = (o, g) => `<rect x="${20 + o}" y="94" width="390" height="226" rx="12" fill="none" stroke="var(--mut)" stroke-dasharray="6 4"/>` + D.t(236 + o, 112, 'REDUNDANCY GROUP ' + g, 'zn', 'start') +
  D.box(40 + o, 124, 150, 50, 'DP controller ' + g, '', 'ctl') + D.box(40 + o, 194, 150, 50, 'I/O ' + g, 'sensors · refs', 'io') +
  D.box(230 + o, 124, 160, 50, 'Thrusters ' + g, 'control systems', 'thr') + D.box(230 + o, 194, 100, 50, 'UPS ' + g, '≥ 30 min', 'ups') +
  D.w(`${280 + o},244 ${280 + o},280`) + D.dot(280 + o, 280) + D.w(`${370 + o},174 ${370 + o},280`) + D.dot(370 + o, 280) +
  D.w(`${230 + o},219 ${190 + o},219`) + D.dot(210 + o, 219) + D.w(`${210 + o},219 ${210 + o},149 ${190 + o},149`) +
  D.w(`${100 + o},124 ${100 + o},66`) + D.dot(100 + o, 66) + D.w(`${130 + o},124 ${130 + o},80`) + D.dot(130 + o, 80) +
  D.w(`${115 + o},174 ${115 + o},194`);
return ETO.fig({ id: 'dar', title: 'DP architecture – everything split into redundancy groups (typical DP2)', w: 860, h: 348, minw: 680,
  svg: D.hs('net', `<polyline class="w dsh" points="40,66 820,66"/><polyline class="w dsh" points="40,80 820,80"/>`) + D.t(36, 60, 'DP networks A and B', 'bs', 'start') + D.t(826, 70, 'A', 'bs', 'start') + D.t(826, 84, 'B', 'bs', 'start') +
    D.box(330, 8, 200, 44, 'Operator stations', 'bridge consoles', 'os') + D.w('400,52 400,66') + D.dot(400, 66) + D.w('460,52 460,80') + D.dot(460, 80) +
    D.box(560, 8, 180, 44, 'Back-up DP station', 'DP3 – other fire zone', 'bk') + D.w('630,52 630,66') + D.dot(630, 66) + D.w('690,52 690,80') + D.dot(690, 80) + D.box(762, 8, 70, 44, 'UPS C', 'sensors', 'bu') + D.w('740,30 762,30') +
    grp(0, 'A') + grp(430, 'B') +
    D.bush(40, 390, 280, 'swa', '', '') + D.bush(470, 820, 280, 'swb', '', '') + D.hbrk(390, 470, 280, 'bt') + D.t(430, 338, 'bus-tie', 'bs') +
    D.t(215, 306, 'switchboard section A – generators', 'bs') + D.t(645, 306, 'switchboard section B – generators', 'bs'),
  keys: {
    net: ['DP network A / B', 'Dual network linking controllers, consoles, I/O and thruster interfaces. A failed switch or cable on one network must not stop DP.'],
    os: ['Operator stations', 'DPO interface – modes, set-points, alarms; two or more on the bridge. An independent joystick (IJS) with auto-heading is required as the fallback, independent of the DP computers.'],
    bk: ['Back-up DP station (DP3)', 'Separate DP control in another fire zone (A60) – takes over if the main bridge is lost. Connected to both networks.'],
    bu: ['Back-up station UPS and sensors', 'The back-up station has its own UPS and its own sensor / reference connections, so the loss of the main bridge area does not take them with it.'],
    ctl: ['DP controllers', 'DP1 single, DP2 dual, DP3 triple + back-up.'],
    io: ['I/O and serial interfaces', 'Sensor and reference inputs, thruster commands / feedback – split per redundancy group.'],
    thr: ['Thrusters of the group', 'Each thruster belongs to one redundancy group – power, auxiliaries and control follow the same split.'],
    ups: ['UPS per group', 'Powers the group’s controller, I/O, sensors and references (≥ 30 min). A shared UPS or shared 24 V DC would be a hidden common point.'],
    swa: ['Switchboard section A', 'Generators and thrusters of group A. Cables of different groups run on separate routes; on DP3 in different fire / flood zones.'],
    swb: ['Switchboard section B', 'Generators and thrusters of group B.'],
    bt: ['Bus-tie breaker', 'Open bus: groups fully independent. Closed bus: needs proven protection against fault propagation – see Power plant & redundancy groups.'] } }); };
  const NF3 = () => { const D = ETO.D; const vb = (y, n, v, k) => D.box(40, y, 160, 50, n, v, k);
return ETO.fig({ id: 'dsv', title: 'Why three sensors – median voting (example headings)', w: 860, h: 290, minw: 680,
  svg: vb(30, 'Gyro 1', '120.2°', 'g') + vb(110, 'Gyro 2', '124.9°', 'g') +
    D.w('200,55 260,55 260,120 318,120') + D.w('200,135 318,135') + D.box(320, 95, 170, 90, 'DP comparison', '', 'cmp') +
    D.pa('490,140 598,140') + D.box(600, 110, 220, 60, 'Heading to DP', '', 'out') +
    `<g data-v="a">` + D.t(405, 172, 'differ by 4.7°', 'bs') + D.t(710, 196, 'alarm – but which one is wrong?', 'warn') + `</g>` +
    `<g data-v="b">` + vb(190, 'Gyro 3', '120.4°', 'g') + D.w('200,215 260,215 260,160 318,160') + D.t(405, 172, 'median', 'bs') +
      D.t(710, 196, '120.4° – gyro 2 rejected', 'lb') + `<path d="M172 128l14 14M186 128l-14 14" stroke="#dc2626" stroke-width="3" stroke-linecap="round"/>` + `<rect x="40" y="110" width="160" height="50" rx="9" fill="none" stroke="#dc2626" stroke-width="2.6"/>` + D.t(120, 104, 'rejected', 'warn') + `</g>`,
  steps: [
    { t: 'Two sensors', d: 'With two sensors the DP can only see that they disagree – it cannot know which one is wrong.', show: ['a'] },
    { t: 'Three sensors – median voting', d: 'With three, the DP compares them and rejects the one that differs. This is why DP2 / DP3 normally have three gyros and three MRUs when the system depends on them – one per redundancy group, with separate power supplies.', show: ['b'] }],
  keys: {
    g: ['Gyro compass', 'Heading. After a power loss allow settling time before selecting it into DP; inform the DPO before deselecting or working on a sensor.'],
    cmp: ['DP comparison', 'Compares the sensors and rejects the one that differs (median voting).'],
    out: ['Heading used by DP', 'Essential for heading control and for converting reference positions.'] } }); };
  const NF4 = () => { const D = ETO.D; const sat = (x, y) => `<rect x="${x - 7}" y="${y - 7}" width="14" height="14" rx="2" fill="var(--ink-2)"/><rect x="${x - 27}" y="${y - 4}" width="18" height="8" fill="#2563eb"/><rect x="${x + 9}" y="${y - 4}" width="18" height="8" fill="#2563eb"/>`;
return ETO.fig({ id: 'dpr', title: 'Position references – absolute and relative (typical)', w: 860, h: 330, minw: 680,
  svg: `<line x1="20" y1="150" x2="840" y2="150" stroke="#2563eb" stroke-width="2"/>` + D.t(26, 144, 'sea', 'bs', 'start') +
    `<line x1="20" y1="300" x2="840" y2="300" stroke="#a16207" stroke-width="3"/>` + D.t(26, 318, 'seabed', 'bs', 'start') +
    D.hs('vs', `<path d="M140 128H520L498 166H162Z" fill="color-mix(in srgb,var(--accent) 14%,var(--card))" stroke="var(--ink-2)" stroke-width="2"/><rect x="180" y="96" width="100" height="32" rx="3" fill="color-mix(in srgb,var(--accent) 14%,var(--card))" stroke="var(--ink-2)" stroke-width="2"/>`) + D.t(330, 152, 'DP vessel', 'lb') +
    D.hs('dg', sat(110, 24) + sat(330, 20) + `<path d="M110 32L218 70M330 28L222 70" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="5 4" fill="none"/><path d="M220 96V72" stroke="var(--ink-2)" stroke-width="2"/>` + D.dot(220, 70)) + D.t(380, 26, 'DGNSS – absolute', 'lb', 'start') +
    D.hs('hp', `<path d="M400 166v8" stroke="var(--ink-2)" stroke-width="3"/><rect x="420" y="286" width="18" height="14" rx="2" fill="var(--ink-2)"/><path d="M402 178L428 284" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="5 4" fill="none"/>`) + D.t(412, 270, 'hydro-acoustic – absolute', 'lb', 'end') +
    D.hs('tw', `<path d="M500 140L540 118V288" stroke="var(--ink-2)" stroke-width="2" fill="none"/><rect x="530" y="288" width="20" height="12" fill="var(--ink-2)"/>`) + D.t(548, 200, 'taut wire – absolute', 'lb', 'start') +
    D.hs('st', `<rect x="690" y="70" width="140" height="20" fill="color-mix(in srgb,var(--mut) 22%,var(--card))" stroke="var(--ink-2)" stroke-width="2"/><path d="M716 90V300M804 90V300" stroke="var(--ink-2)" stroke-width="4"/>`) + D.t(760, 62, 'platform / FPSO', 'lb') +
    D.hs('ls', `<path d="M282 104H700" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="5 4"/><rect x="700" y="96" width="10" height="16" fill="#f59e0b" stroke="#d97706"/>`) + D.t(600, 98, 'laser / radar – relative', 'lb'),
  keys: {
    vs: ['DP vessel', 'Lever-arm offsets (antenna / transducer position relative to the vessel reference point) must be correct – wrong offsets cause position jumps when the heading changes.'],
    dg: ['DGNSS (absolute)', 'Satellite position with differential corrections. Limits: shadowing near platforms, multipath, scintillation, correction loss, jamming. Use two receivers with different correction sources.'],
    hp: ['Hydro-acoustic (absolute)', 'Range and bearing to seabed transponders via a hull transducer. Limits: thruster noise and aeration, water-column effects, transponder battery life.'],
    tw: ['Taut wire (absolute)', 'Weight lowered to the seabed; the wire angle gives the position. Limits: water depth, wire angle, weight dragging.'],
    st: ['Structure', 'Relative references measure to this structure – which may move (e.g. an FPSO).'],
    ls: ['Laser / radar (relative)', 'Range and bearing to reflectors or transponders on the structure. Laser: fog, rain, dirty reflectors; radar: line of sight, interference.'] } }); };
  const NF5 = () => { const D = ETO.D; const hull = `<path d="M280 125H550Q600 140 612 160Q600 180 550 195H280Z" fill="color-mix(in srgb,var(--accent) 12%,var(--card))" stroke="var(--ink-2)" stroke-width="2"/>`;
const T = (x, y, n) => `<circle class="sym" cx="${x}" cy="${y}" r="13"/>` + D.t(x, y + 4, n, 'bs');
const RA = pts => `<polyline class="ar" style="color:#dc2626;stroke:#dc2626;stroke-width:3.4" points="${pts}" marker-end="url(#ah)"/>`;
const X = (x, y) => `<path d="M${x - 9} ${y - 9}l18 18M${x + 9} ${y - 9}l-18 18" stroke="#dc2626" stroke-width="3" stroke-linecap="round"/>`;
return ETO.fig({ id: 'dtf', title: 'Thruster failure modes on DP – top view (typical)', w: 860, h: 300, minw: 680,
  svg: D.pa('90,70 230,70', 'c3') + D.pa('90,250 230,250', 'c3') + D.t(90, 56, 'wind · waves · current', 'bs', 'start') +
    D.hs('v', hull) + `<path d="M430 148v24M418 160h24" stroke="var(--mut)" stroke-width="2"/>` + D.t(430, 214, 'set-point', 'bs') +
    D.hs('t', T(570, 160, 'T1') + T(310, 140, 'T2') + T(310, 180, 'T3')) +
    `<g data-v="n">` + D.pa('556,160 500,160', 'c1') + D.pa('296,140 250,140', 'c1') + D.pa('296,180 250,180', 'c1') + `</g>` +
    `<g data-v="z">` + X(570, 160) + D.pa('296,140 236,140', 'c1') + D.pa('296,180 236,180', 'c1') + D.t(640, 100, 'T1 fail to zero – others take its load', 'lb') + `</g>` +
    `<g data-v="s">` + D.pa('556,160 500,160', 'c2') + D.pa('296,140 250,140', 'c1') + D.pa('296,180 250,180', 'c1') + D.t(640, 100, 'T1 frozen at its last command', 'lb') + `</g>` +
    `<g data-v="f">` + RA('584,160 740,160') + D.pa('296,140 232,140', 'c1') + D.pa('296,180 232,180', 'c1') + D.t(640, 100, 'T1 full thrust, wrong direction', 'warn') + D.t(640, 236, 'drive-off → thruster emergency stop', 'warn') + `</g>`,
  steps: [
    { t: 'Normal', d: 'Thrust allocation shares the force among the thrusters to hold the set-point against wind, waves and current.', show: ['n'] },
    { t: 'Fail to zero thrust', d: 'Loss of thrust – covered by redundancy; the other thrusters take the load (drift-off risk if too much is lost).', show: ['z'] },
    { t: 'Fail as set (frozen)', d: 'The thruster keeps its last command – the DP compensates with the others.', show: ['s'] },
    { t: 'Fail to full thrust / wrong direction', d: 'Drive-off risk – the most dangerous failure. It needs a fast thruster emergency stop; E-stops must be tested regularly and their circuits monitored (wire-break alarm).', show: ['f'] }],
  keys: {
    v: ['Vessel', 'Top view, bow to the right.'],
    t: ['Thrusters', 'Tunnel, azimuth or main propellers. Azimuth steering failure gives force in the wrong direction; loss of feedback may make the DP deselect the thruster.'] } }); };
  const NF6 = () => { const D = ETO.D; const G = [[130, 'g1', 'a'], [290, 'g2', 'a'], [570, 'g3', 'b'], [730, 'g4', 'b']];
return ETO.fig({ id: 'dpw', title: 'Open bus vs closed bus – what one fault does (typical 2-split)', w: 860, h: 340, minw: 680,
  svg: G.map((g, i) => D.gen(g[0], 50, '', 'gen', g[1]) + D.t(g[0] - 28, 55, 'G' + (i + 1), 'lb', 'end') + D.brk(g[0], 69, 150, 'gcb', 'G' + (i + 1), g[1]) + D.dot(g[0], 150)).join('') +
    D.bush(50, 380, 150, 'swa', 'a') + D.bush(480, 810, 150, 'swb', 'b') + D.hbrk(380, 480, 150, 'bt', 'BT', 'tie') + D.t(430, 128, 'bus-tie', 'bs') +
    D.t(56, 176, 'section A', 'lb', 'start') + D.t(804, 176, 'section B', 'lb', 'end') +
    G.map((g, i) => D.dot(g[0], 150) + D.brk(g[0], 150, 236, 'tcb', '', g[2]) + D.mot(g[0], 252, 'Thruster ' + (i + 1), 'thr', g[2])).join('') +
    `<g data-v="fa"><path d="M220 112l-12 22h14l-12 24" stroke="#dc2626" stroke-width="3.2" fill="none" stroke-linejoin="round"/>` + D.t(220, 104, 'fault', 'warn') + `</g>` +
    `<g data-v="cp">` + D.box(360, 6, 140, 40, 'Cooling pump', 'shared – common point', 'cp', '', 'red') + `<polyline class="w dsh" points="360,20 130,20 130,31"/><polyline class="w dsh" points="290,20 290,31"/><polyline class="w dsh" points="500,20 730,20 730,31"/><polyline class="w dsh" points="570,20 570,31"/>` + D.dot(290, 20) + D.dot(570, 20) + `</g>` +
    `<g data-v="t1">` + D.t(430, 318, 'open bus: groups independent – B keeps position', 'lb') + `</g>` +
    `<g data-v="t2">` + D.t(430, 318, 'closed bus: fewer generators, shared load', 'lb') + `</g>` +
    `<g data-v="t3">` + D.t(430, 318, 'fast bus-tie opening – B survives (protection must be proven)', 'lb') + `</g>` +
    `<g data-v="t4">` + D.t(430, 318, 'shared auxiliary lost → both groups lost', 'warn') + `</g>`,
  steps: [
    { t: 'Open bus', d: 'Bus-ties open: each switchboard section with its generators and thrusters is an independent redundancy group. More generators online, more fuel.', live: ['a', 'b', 'g1', 'g2', 'g3', 'g4'], open: ['BT'] },
    { t: 'Open bus – fault in section A', d: 'A fault in one group cannot spread: section A is lost, section B keeps the vessel in position. The worst-case failure (here loss of one section) defines how much thrust remains.', live: ['b', 'g3', 'g4'], open: ['BT', 'G1', 'G2'], show: ['fa', 't1'] },
    { t: 'Closed bus', d: 'Bus-tie closed: fewer generators online, better load sharing and efficiency.', live: ['a', 'b', 'tie', 'g1', 'g3'], open: ['G2', 'G4'], show: ['t2'] },
    { t: 'Closed bus – fault', d: 'Requires proven protection against fault propagation: fast bus-tie opening, voltage-dip ride-through and advanced generator protection – tested (e.g. live short-circuit / ride-through tests) per class.', live: ['b', 'g3'], open: ['BT', 'G1', 'G2', 'G4'], show: ['fa', 't3'] },
    { t: 'Hidden common point', d: 'Auxiliaries (cooling water, fuel, air, ventilation, 24 V DC, UPS) must follow the same split. One shared cooling pump would stop the generators of BOTH groups – a common-mode failure the FMEA must find.', open: ['G1', 'G2', 'G3', 'G4'], show: ['cp', 't4'] }],
  keys: {
    gen: ['Generator', 'Each generator belongs to one switchboard section / redundancy group.'],
    gcb: ['Generator breaker', 'Advanced generator protection trips the right generator on a faulty governor / AVR.'],
    swa: ['Switchboard section A', 'With its generators and thrusters: redundancy group A.'],
    swb: ['Switchboard section B', 'With its generators and thrusters: redundancy group B.'],
    bt: ['Bus-tie breaker', 'Open = independent groups; closed = shared load, protection must prevent fault propagation.'],
    tcb: ['Thruster breaker', 'Thruster feeder from its own section.'],
    thr: ['Thruster', 'PMS limits thruster load when power is low or frequency drops (blackout prevention).'],
    cp: ['Shared auxiliary', 'Example of a common point – avoid shared cooling, fuel, air, 24 V DC or UPS between groups.'] } }); };
  const NF7 = () => { const D = ETO.D; const hull = (dx, c) => `<g transform="translate(${dx} 0)"><path d="M280 125H550Q600 140 612 160Q600 180 550 195H280Z" fill="${c}" stroke="var(--ink-2)" stroke-width="2"/></g>`;
const RA = pts => `<polyline class="ar" style="color:#dc2626;stroke:#dc2626;stroke-width:3.4" points="${pts}" marker-end="url(#ah)"/>`;
return ETO.fig({ id: 'ddo', title: 'Drift-off, drive-off and force-off – top view (typical)', w: 860, h: 300, minw: 680,
  svg: `<g fill="none" stroke="var(--mut)" stroke-width="1.6" stroke-dasharray="5 4"><path d="M280 125H550Q600 140 612 160Q600 180 550 195H280Z"/></g>` +
    `<path d="M430 148v24M418 160h24" stroke="var(--mut)" stroke-width="2"/>` + D.t(430, 112, 'set-point', 'bs') + D.t(60, 46, 'wind · waves · current', 'bs', 'start') +
    `<g data-v="d">` + D.pa('60,60 200,60', 'c3') + D.pa('60,260 200,260', 'c3') + hull(130, 'color-mix(in srgb,#dc2626 12%,var(--card))') + D.pa('752,160 830,160', 'c3') + D.t(430, 240, 'no thrust – the vessel drifts with wind and current', 'warn') + `</g>` +
    `<g data-v="v">` + D.pa('60,60 200,60', 'c3') + D.pa('60,260 200,260', 'c3') + hull(-110, 'color-mix(in srgb,#dc2626 12%,var(--card))') + RA('150,160 90,160') + D.t(430, 240, 'thrusters push the vessel away – wrong reference or thruster at full thrust', 'warn') + `</g>` +
    `<g data-v="f">` + `<g style="stroke-width:5">` + D.pa('40,60 220,60', 'c3') + D.pa('40,260 220,260', 'c3') + `</g>` + hull(90, 'color-mix(in srgb,#f59e0b 16%,var(--card))') + D.pa('380,160 340,160', 'c1') + D.t(430, 240, 'weather exceeds the thruster capability', 'warn') + `</g>`,
  steps: [
    { t: 'Drift-off', d: 'Loss of thrust; the vessel drifts with wind and current – e.g. blackout or thrusters lost. Secure power first.', show: ['d'] },
    { t: 'Drive-off', d: 'Thrusters push the vessel away – e.g. a wrong position reference or a thruster failing to full thrust. Fast reaction: deselect the reference / emergency-stop the thruster.', show: ['v'] },
    { t: 'Force-off', d: 'Environmental forces exceed the thruster capability. The consequence analysis and capability plots warn before this happens.', show: ['f'] }] }); };
  const S = [
    ['overview', '🛰️', 'DP overview', () =>
      ETO.promoDP('PRACTISE') + `<p><b>Dynamic Positioning (DP)</b> keeps a vessel at a fixed position and heading (or on a planned track) using only its own thrusters and propellers. A computer compares the measured position and heading with the set-point, calculates the forces needed against wind, waves and current, and commands the thrusters.</p>` +
      H('How it works') + L([
        '<b>Measure</b>: position reference systems (DGNSS, acoustics, laser, radar, taut wire), heading (gyros), motion (MRU) and wind sensors.',
        '<b>Calculate</b>: DP controller with a mathematical vessel model (Kalman filter) estimates position, velocity and the unknown “current” force; wind is fed forward.',
        '<b>Act</b>: thrust allocation distributes the required force and moment among thrusters, propellers and rudders.',
        '<b>Power</b>: the power plant and PMS must always supply enough power for the thrusters – power and DP are one system.']) +
      H('DP equipment classes (IMO)') + TB(['Class', 'Requirement', 'Typical use'], [
        ['DP 1', 'No redundancy – loss of position may occur after a single fault', 'Low-risk operations'],
        ['DP 2', 'Redundancy of active components – no single fault of an active component (generator, thruster, switchboard, controller, remote-controlled valve…) causes loss of position', 'Supply, ROV, construction, drilling support'],
        ['DP 3', 'As DP 2, plus loss of any one compartment by fire or flood (A60 / watertight separation) must not cause loss of position', 'Drilling, diving, high-risk work close to installations']]) +
      H('Rules & guidance') + L([
        '<b>IMO MSC/Circ.645</b> and <b>MSC.1/Circ.1580</b> – guidelines for vessels and units with DP systems.',
        'Class notations: e.g. DNV DPS 1/2/3 (formerly DYNPOS AUT / AUTR / AUTRO), ABS DPS-1/2/3, LR DP(AM)/(AA)/(AAA), BV DYNAPOS.',
        '<b>IMCA</b> guidance (e.g. M 103 design &amp; operation, M 166 FMEA, M 190 annual trials) and <b>MTS DP Operations guidance</b>.',
        'Client / charterer requirements and the vessel’s own DP operations manual.']) +
      `<p>Related pages: ${A('thruster.html', 'Thrusters')} (calculations), ${A('plant.html', 'Power Plant &amp; Load Balance')}, ${A('pmssim.html', 'PMS / DP / blackout simulator')}.</p>` + NF1() + NOTE
    ],
    ['arch', '🏗️', 'System architecture', () =>
      TB(['Component', 'Function', 'Redundancy (typical)'], [
        ['DP controllers', 'Run the DP software (model, filters, thrust allocation)', 'DP1 single, DP2 dual, DP3 triple + back-up'],
        ['Operator stations (consoles)', 'DPO interface – modes, set-points, alarms', 'Two or more on the bridge'],
        ['Independent joystick (IJS)', 'Manual thruster control with auto-heading, independent of the DP computers', 'Required as fallback'],
        ['Back-up DP station (DP3)', 'Separate DP control in another fire zone (A60)', 'Takes over if the main bridge is lost'],
        ['DP network', 'Links controllers, consoles, I/O and thruster interfaces', 'Dual network A / B'],
        ['I/O and serial interfaces', 'Sensor and reference inputs, thruster commands / feedback', 'Split per redundancy group'],
        ['UPS', 'Power to controllers, consoles, sensors and references', 'One per redundancy group (≥ 30 min); extra UPS for the DP3 back-up'],
        ['Thruster control systems', 'Local drive / pitch / azimuth control receiving DP commands', 'Each thruster belongs to one redundancy group']]) +
      H('Key points') + L([
        'Every component is allocated to a <b>redundancy group</b> (e.g. port / starboard or A / B / C) – power supply, cables, I/O and thrusters follow the same split.',
        'Cables of different redundancy groups run on <b>separate routes</b>; on DP3 they are in different fire / flood zones.',
        'A single failure in one group must not disable the other group(s) – watch for hidden “common points” (shared UPS, shared 24 V DC, shared network switch, shared cooling water).',
        'Changes to software, I/O or wiring are made only under <b>Management of Change</b> and may require class approval and re-testing.']) + NF2() + NOTE
    ],
    ['sensors', '🧭', 'Sensors (gyro, MRU, wind)', () =>
      TB(['Sensor', 'Purpose in DP', 'Typical faults'], [
        ['Gyro compass', 'Heading – essential for heading control and converting positions', 'Slow drift, settling after power loss, NMEA / serial loss, latitude / speed input wrong'],
        ['MRU / VRU', 'Roll, pitch, heave – corrects references for antenna / transducer lever arms', 'Wrong mounting or lever-arm settings, power / data loss'],
        ['Wind sensor', 'Wind speed and direction for wind feed-forward', 'Shadowing by structures, icing, bearing failure, false gusts (helicopter, crane)'],
        ['Draught input', 'Updates vessel model (area, mass)', 'Not updated after loading changes']]) +
      H('Voting – why three sensors') + L([
        'With <b>two</b> sensors the DP can only see that they disagree – it cannot know which one is wrong.',
        'With <b>three</b>, the DP compares them and rejects the one that differs (median voting). This is why DP2 / DP3 normally have three gyros and three MRUs when the system depends on them.',
        'Typical gyro distribution: one per redundancy group with separate power supplies.',
        'On DP3 at least one of each sensor type is also connected to the back-up DP system.']) +
      H('ETO points') + L(['After a gyro power loss, allow settling time before selecting it into DP.', 'Check gyro speed and latitude inputs if used.', 'Wind sensors: check bearings and calibration of direction against the vessel heading.', 'Inform the DPO before deselecting or working on any sensor.']) + NF3() + NOTE
    ],
    ['prs', '📡', 'Position reference systems', () =>
      TB(['System', 'Principle', 'Limitations', 'ETO checks'], [
        ['DGNSS (DGPS + GLONASS / Galileo / BeiDou)', 'Satellite position with differential corrections (beacon / satellite services)', 'Shadowing near platforms, multipath, ionospheric scintillation, correction loss, jamming', 'Antennas, cables, receivers, correction subscription, two receivers with different correction sources'],
        ['Hydro-acoustic (HPR / HiPAP / USBL / LBL)', 'Range and bearing to seabed transponders via a hull transducer', 'Thruster noise and aeration, water-column effects, transponder battery life, transducer pole', 'Transducer hoist / gate valve, transponder batteries, cable and interface'],
        ['Taut wire', 'Weight lowered to the seabed; wire angle gives position', 'Water depth limit, wire angle limits, weight dragging, current', 'Wire condition, winch constant-tension, angle sensors, weight'],
        ['Laser (Fanbeam / CyScan)', 'Laser range and bearing to reflectors on a structure', 'Fog, rain, sunlight, dirty or wrong reflectors, relative to the structure only', 'Lens cleaning, reflector placement, mounting'],
        ['Radar-based (RadaScan / RADius)', 'Microwave range and bearing to transponders on a structure', 'Line of sight, interference, relative to the structure only', 'Transponder power, antenna, configuration'],
        ['Inertial aided (INS)', 'Inertial measurement used to bridge short reference drop-outs', 'Drift over time without updates', 'Alignment, aiding inputs']]) +
      H('Key rules') + L([
        'DP2 / DP3: at least <b>three position references</b> simultaneously available, not all based on the same principle.',
        'Absolute references (DGNSS, acoustics, taut wire) fix the position on earth; relative references (laser, radar) measure relative to a structure – which may move (e.g. FPSO).',
        'DP weights and compares references and rejects drifting or jumping ones (median / variance tests).',
        'Lever-arm offsets (antenna / transducer position relative to the vessel reference point) must be correct – wrong offsets cause position jumps when the heading changes.']) + NF4() + NOTE
    ],
    ['thrusters', '🌀', 'Thrusters & propulsion for DP', () =>
      TB(['Type', 'Characteristics'], [
        ['Tunnel thruster', 'Transverse force only; less efficient at speed; FP (VFD) or CP (constant speed)'],
        ['Azimuth thruster', 'Rotates 360°; can give force in any direction; steering motors / hydraulics'],
        ['Retractable azimuth', 'Lowered for DP; check hoist / lock-down interlocks'],
        ['Main propellers & rudders', 'Longitudinal force; rudder gives transverse force with propeller wash']]) +
      H('Thruster readiness chain') + L(['Power available (switchboard, breaker closed, drive / motor ready).', 'Auxiliaries running: cooling, lube oil, hydraulics, steering pumps.', 'No active trip / emergency stop.', 'Control: local / remote / DP selected; DP command and feedback healthy.', 'PMS permission (power available) for start.']) +
      H('DP-related functions') + L([
        '<b>Thrust allocation</b> – distributes force and moment; uses forbidden zones so azimuth wash does not hit other thrusters, ROVs or divers.',
        '<b>Bias</b> – thrusters push against each other to keep load on generators and allow faster response.',
        '<b>Power limitation</b> – thrusters reduce load automatically when available power is low or frequency drops (blackout prevention).']) +
      H('Thruster failure modes (critical to know)') + TB(['Failure', 'Effect'], [
        ['Fail to zero thrust', 'Loss of thrust – covered by redundancy (drift-off risk)'],
        ['Fail as set (frozen)', 'Thruster keeps last command – DP compensates'],
        ['Fail to full thrust / wrong direction', 'Drive-off risk – the most dangerous; needs fast thruster emergency stop'],
        ['Azimuth steering failure', 'Force in the wrong direction'],
        ['Loss of feedback', 'DP may deselect the thruster']]) +
      L(['Thruster emergency stops must be tested regularly and their circuits monitored (wire break alarm).']) + NF5() + NOTE
    ],
    ['power', '⚡', 'Power plant & redundancy groups', () =>
      L([
        'The main switchboard is split into sections (2, 3 or 4) by <b>bus-tie breakers</b>; each section with its generators and thrusters forms a redundancy group.',
        '<b>Open bus</b> – bus-ties open: groups fully independent; a fault in one group cannot spread. More generators online, more fuel.',
        '<b>Closed bus</b> – bus-ties closed: fewer generators, better load sharing and efficiency. Requires proven protection against fault propagation: fast bus-tie opening, voltage-dip ride-through, advanced generator protection (detects a faulty governor / AVR and trips the right generator), and testing (e.g. live short-circuit / ride-through tests) per class.',
        'Auxiliary systems (cooling water, fuel, compressed air, ventilation, 24 V DC, UPS) must follow the same redundancy split – a shared auxiliary is a common-mode failure.']) +
      H('PMS functions for DP') + TB(['Function', 'Purpose'], [
        ['Blackout prevention', 'Load-dependent start of standby generators, preferential trips'],
        ['Fast load reduction / phase-back', 'Instantly reduces thruster and heavy-consumer load when a generator trips'],
        ['Heavy-consumer start control', 'Allows starting large loads only when power is available'],
        ['Blackout recovery', 'Automatic start, dead-bus closing, sequential restart of thrusters'],
        ['Frequency / power-based thruster limitation', 'Thrusters reduce load before generators overload'],
        ['Generator protection', 'Reverse power, over / under frequency, over / under voltage, excitation faults']]) +
      L(['The <b>worst-case failure</b> (e.g. loss of one switchboard section) defines how much thrust remains – operations must be within that capability.']) + NF6() + NOTE
    ],
    ['fmea', '📑', 'FMEA, worst-case failure & trials', () =>
      H('DP FMEA') + L([
        'Failure Modes and Effects Analysis of the complete DP system: power, thrusters, control, sensors, references, auxiliaries.',
        'Identifies the effect of every single failure and defines the <b>Worst-Case Failure (WCF)</b> and Worst-Case Failure Design Intent.',
        'Must be kept up to date after any modification (MoC).',
        'Includes <b>FMEA proving trials</b> that test the redundancy claims.']) +
      H('Consequence analysis') + L(['Online DP function (required for DP2 / DP3): continuously checks whether the vessel can still hold position after the WCF in the current weather and alarms if not.', 'Capability plots show the maximum weather the vessel can hold in after the WCF.']) +
      H('Annual DP trials') + L([
        'Yearly tests (IMCA M 190) to prove redundancy is still intact: generator, switchboard and thruster failures, UPS failure, network failures, sensor / reference failures, blackout recovery, emergency stops.',
        'Full proving trials typically at the class renewal (5-yearly) or after major modifications.',
        'Findings are categorised (A – immediate, B – before / during next ops, C – improvement) and must be closed.']) +
      H('ETO role in trials') + L(['Prepare: UPS batteries, protection relays, emergency stops, backups of configurations.', 'Carry out electrical tests (isolations, simulated faults) safely under the trials programme.', 'Record results and observations; close findings with evidence.', 'Know the FMEA well enough to explain the expected result of each test.']) + NOTE
    ],
    ['ops', '🚦', 'Operating modes, ASOG & alert status', () =>
      TB(['Term', 'Meaning'], [
        ['CAM – Critical Activity Mode', 'The most robust configuration (e.g. open / closed bus as defined, all thrusters and references online) used during critical operations'],
        ['TAM – Task Appropriate Mode', 'A risk-based configuration accepted for a specific task when failure consequences are lower'],
        ['ASOG / WSOG', 'Activity / Well Specific Operating Guidelines – lists equipment conditions and the required alert status and actions'],
        ['Green', 'Normal operation – all systems within limits'],
        ['Advisory (Blue)', 'Approaching limits or degraded condition – risk assessment, inform client'],
        ['Yellow', 'Degraded – stop the activity and prepare to move to safe position'],
        ['Red', 'Emergency – abort, move to safe position / disconnect']]) +
      H('Electrical items that often appear in an ASOG') + L(['Number of generators / switchboard configuration (open / closed bus).', 'Loss of a generator or switchboard section.', 'UPS on battery or UPS alarm.', 'Earth fault on a DP-critical system.', 'Thruster not available.', 'Loss of a DP network or controller.', 'Loss of a position reference or sensor.']) +
      H('Rules for the ETO') + L(['Never start work on any DP-related equipment without the DPO’s and chief engineer’s agreement and a check of the ASOG.', 'Some work is only allowed when the vessel is not in a critical activity.', 'Report any abnormal electrical condition to the DPO immediately – it may change the alert status.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'The <b>single-line diagram</b>, redundancy groups and which consumers belong to which group.',
        'The <b>DP FMEA</b>: WCF, common points, and expected effects of electrical failures.',
        'The <b>ASOG / CAM</b> and what electrical conditions change the alert status.',
        'PMS functions: blackout prevention, fast load reduction, heavy-consumer start, blackout recovery.',
        'UPS: which UPS feeds which DP equipment, battery autonomy (≥ 30 min), bypass operation and tests.',
        'Sensors and references: power supplies, interfaces, how to deselect safely and settling times.',
        'Thruster readiness chain and emergency stop circuits.',
        'Closed / open bus protection philosophy on your vessel.',
        'Software and configuration backups (DP controllers, PMS, drives) and Management of Change.',
        'Earth-fault handling on DP-critical systems – find faults quickly, but isolate only with DPO agreement.',
        'Communication: report early, report clearly, and log everything.',
        'Training: DP courses for ETOs and maker training are valued by employers and clients.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & testing', () =>
      TB(['Interval (typical)', 'Task'], [
        ['Daily / each watch', 'DP alarm list, UPS status and battery voltage, sensor and reference status and deviations, thruster drive alarms, IMD readings'],
        ['Before DP operations', 'DP checklist with the DPO: references, sensors, thrusters, power configuration, consequence analysis, joystick and emergency stop'],
        ['Weekly', 'UPS alarms / battery visual; DGNSS correction status; wind sensor check; back-up station status (DP3)'],
        ['Monthly', 'Thruster emergency stop tests (as planned), UPS battery check (voltage / internal resistance), network redundancy check'],
        ['3–6 monthly', 'Laser / radar reference cleaning and checks, taut-wire wire inspection, HPR transponder battery check'],
        ['Yearly', 'Annual DP trials, UPS autonomy (discharge) test, protection relay checks, insulation tests of DP-critical cables and motors, gyro service per maker'],
        ['After any modification', 'Update FMEA / drawings, back up configurations, test the affected functions']]) +
      L(['Keep records of all DP-related maintenance – they are checked at trials, audits and client inspections.', 'Plan maintenance outside critical activities and agree it with the DPO.']) + NOTE
    ],
    ['trouble', '🧰', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely causes', 'Checks / actions'], [
        ['Gyro rejected / heading difference alarm', 'Gyro drift, power loss, interface fault', 'Compare gyros, check supply and serial data, gyro alarms; inform DPO'],
        ['Position reference drop-out / jumps', 'DGNSS shadowing or correction loss; acoustic noise; laser reflector blocked; wrong lever arm', 'Check reference status pages, antenna / transducer, correction link, offsets'],
        ['Thruster “not ready”', 'Drive fault, auxiliary pump off, E-stop active, breaker open, PMS permission', 'Follow the readiness chain from power to control'],
        ['Thruster not following command', 'Feedback fault, pitch / azimuth hydraulics, drive limitation', 'Compare command and feedback signals; drive limitation status'],
        ['DP network alarm', 'Failed switch, cable, network card, power supply', 'Check which network (A / B) and node; switch status LEDs; supply'],
        ['UPS on battery', 'Input supply lost, charger / rectifier fault', 'Input breaker, charger alarms, battery autonomy; inform DPO'],
        ['Consequence analysis alarm', 'Weather increased or equipment lost', 'Inform DPO; check available thrust and generators'],
        ['Frequent power limitation of thrusters', 'Too few generators online, PMS settings', 'Check online power vs demand, PMS start settings'],
        ['Earth fault on DP-related supply', 'Insulation failure', 'Locate with care, isolate only with DPO agreement and ASOG check']]) +
      H('Drift-off / drive-off') + L([
        '<b>Drift-off</b> – loss of thrust; the vessel drifts with wind and current (e.g. blackout, thrusters lost).',
        '<b>Drive-off</b> – thrusters push the vessel away (e.g. wrong reference, thruster failure to full thrust).',
        '<b>Force-off</b> – environmental forces exceed thruster capability.',
        'Electrical faults (blackout, thruster drive failures, faulty references) are common causes – fast, correct reaction and clear communication with the DPO are critical.']) + NF7() + NOTE
    ],
    ['lessons', '📚', 'DP incidents & lessons', () =>
      H('Common causes of DP incidents') + L([
        'Power generation and distribution faults (generator, governor / AVR, protection, switchboard).',
        'Thruster and drive faults.',
        'Position reference problems (DGNSS shadowing, acoustic interference, wrong offsets).',
        'Sensor faults (gyro, wind).',
        'Control system / software / network faults.',
        'Human factors: wrong configuration, work on equipment during operations, poor communication.']) +
      H('Lessons for the ETO') + L([
        'Never work on DP-related equipment without informing the DPO and checking the ASOG.',
        'Hidden failures (protection that does not work, a UPS battery that cannot carry the load) are found only by testing – do the tests.',
        'Avoid creating common points: temporary cables, shared supplies, jumpers across redundancy groups.',
        'After maintenance, test before returning to DP service.',
        'Keep configuration backups and update the FMEA after changes.',
        'Report near-misses – IMCA publishes station-keeping incident reports and safety flashes worth reading.',
        'Stay calm in an incident: secure power first, communicate, then investigate.']) +
      H('Go deeper') + ETO.promoDP('NEXT STEP') + NOTE
    ]
  ];
  ETO.page({
    title: 'Dynamic Positioning – DP (Guide)', icon: '🛰️', accent: '#0369a1',
    subtitle: 'Everything the ETO should know about DP – classes, architecture, sensors, position references, thrusters, power plant and redundancy, FMEA and trials, ASOG, maintenance, troubleshooting and lessons learned.',
    refs: ['IMO MSC/Circ.645', 'MSC.1/Circ.1580', 'IMCA M 103 / M 166 / M 190', 'MTS DP guidance'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
