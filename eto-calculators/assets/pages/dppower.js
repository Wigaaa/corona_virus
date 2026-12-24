(function () {
  const { heading: H, stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const NOTE = '<p>General guidance for the ETO. Rule points marked <b>TL</b> come from Türk Loydu’s DP chapter. Points marked <b>JDP</b> come from the joint OCIMF / IMCA / MTS document (see Sources). Points marked “common practice” are general practice. The vessel’s DP FMEA, DP operations manual, ASOG, maker’s manuals and class rules always govern.</p>';
  const TL = '<b>TL</b>', JD = '<b>JDP</b>';
  const SRC = [
    ['Türk Loydu – Chapter 22, Dynamic Positioning Systems (January 2018), Section 1.D–E (definitions, class notations) and Section 2.A–B (power system 2.1–2.8, thrusters 3.1–3.6, cables 5, joystick 7, Table 2.1). An older edition – check your own class', 'https://www.turkloydu.org/pdf-files/turk-loydu-kurallari/cilt-c/chapter-22-dynamic-positioning-systems-2018-JAN.pdf'],
    ['OCIMF / IMCA / MTS – JDP01, Unified Approach to the Verification, Validation and Assurance of DP Systems, Rev 1: 3.4 (open and closed bus, hidden failures), 3.5 (common points), 3.6 (energy storage), 5 (drift-off and drive-off), Appendix E (tests for closed bus-ties)', 'https://www.imca-int.com/media/ambdgyl1/jdp01-unified-approach-to-the-verification-validation-and-assurance-of-dp-systems-rev1.pdf'],
    ['IMCA DPE 03/26 – The domino effect (one generator trip, then the second, then steering)', 'https://www.imca-int.com/resources/dp/dp-incidents/dpe-0326-the-domino-effect/'],
    ['IMCA DPE 03/26 – Watch what you are pressing (thrusters disconnected by a wrong button)', 'https://www.imca-int.com/resources/dp/dp-incidents/dpe-0326-watch-what-you-are-pressing/'],
    ['IMCA DPE 03/21 – DP drill scenario, recovery from a full blackout', 'https://www.imca-int.com/resources/dp/dp-incidents/recovery-from-a-full-black-out/'],
    ['IMCA M 206 – A guide to DP electrical power and control systems. Named here as further reading; members’ document, not read for this page', 'https://www.imca-int.com/resources/technical-library/']];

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
  // ---------- hidden failures: fault tree ----------
  const F3 = () => { const D = ETO.D;
    const br = (x, a, a2, b, b2, red) => D.w(`${x},154 ${x},176 ${x - 68},176 ${x - 68},196`) + D.w(`${x},176 ${x + 68},176 ${x + 68},196`) + D.dot(x, 176) + D.box(x - 32, 126, 64, 28, 'AND', '', 'and') + D.box(x - 133, 196, 128, 52, a, a2, 'f1') + D.box(x + 5, 196, 128, 52, b, b2, red, '', 'red');
    const s = D.box(300, 10, 260, 44, 'Blackout – position lost', '', 'top') +
      `<g data-v="o">` + D.w('430,54 430,126') + br(430, 'Fault in A', 'one group lost', 'Hidden fault in B', 'cannot take the load', 'hb') + D.t(430, 282, 'open bus: one way to lose both groups', 'lb') + `</g>` +
      `<g data-v="c">` + D.w('430,54 430,68') + D.w('430,96 430,126') + D.w('398,82 146,82 146,126') + D.w('462,82 714,82 714,126') + D.box(398, 68, 64, 28, 'OR', '', 'or') +
      br(146, 'Fault in A', 'one group lost', 'Hidden fault in B', 'cannot take the load', 'hb') + br(430, 'Fault in A', 'crosses the bus-tie', 'Protection fails', 'hidden fault', 'hp') + br(714, 'Fault in B', 'crosses the bus-tie', 'Protection fails', 'hidden fault', 'hp') + D.t(430, 282, 'closed bus: the same way, plus two more', 'warn') + `</g>`;
    return ETO.fig({ id: 'dft', title: 'How one fault can still cause a blackout (after JDP01, Figure 3-1)', w: 860, h: 296, minw: 700, svg: s, steps: [
      { t: 'Open bus', d: 'Group A is lost by a fault. Group B should carry on, but it has a fault nobody knew about, for example a generator that cannot take the load. Both groups are lost.', show: ['o'] },
      { t: 'Closed bus', d: 'The same path exists. Now there are two more: a fault in A or in B can pass through the closed bus-tie if a protective function fails when it is needed.', show: ['c'] }], keys: {
      top: ['Result', 'Both redundancy groups are lost, and the vessel drifts off.'],
      and: ['AND', 'Both things below must be true at the same time.'],
      or: ['OR', 'Any one of the branches below is enough.'],
      f1: ['The first fault', 'A normal single failure, which the vessel is designed to survive.'],
      hb: ['Hidden fault in the other group', 'For example a weak engine, a flat UPS battery, or a standby pump that does not start.'],
      hp: ['Protection that does not work', 'For example a bus-tie that does not open, a wrong relay setting, or a failed trip coil.'] } }); };
  // ---------- the domino effect ----------
  const F4 = () => { const D = ETO.D;
    const x = (cx, cy) => `<path d="M${cx - 8} ${cy - 8}l16 16M${cx + 8} ${cy - 8}l-16 16" stroke="#dc2626" stroke-width="3" stroke-linecap="round"/>`;
    const s = D.gen(110, 40, 'DG1', 'd1', 'g1') + D.brk(110, 59, 126, 'cb', 'C1', 'g1') + D.dot(110, 126) + D.gen(320, 40, 'DG2', 'd2', 'g2') + D.brk(320, 59, 126, 'cb', 'C2', 'g2') + D.dot(320, 126) +
      D.bush(40, 420, 126, 'ba', 'a') + D.t(215, 112, 'Bus A · 440 V', 'lb') +
      D.hbrk(420, 520, 126, 'bt', 'BT') + D.t(470, 156, 'split', 'bs') +
      D.gen(590, 40, 'SG1', 'sg', 'b') + D.brk(590, 59, 126, 'cb', '', 'b') + D.dot(590, 126) + D.gen(740, 40, 'SG2', 'sg', 'b') + D.brk(740, 59, 126, 'cb', '', 'b') + D.dot(740, 126) +
      D.bush(520, 820, 126, 'bb', 'b') + D.t(814, 156, 'Bus B · 440 V', 'lb', 'end') + D.dot(665, 126) + D.w('665,126 665,200', 'b') + D.box(585, 200, 160, 46, 'Thrusters', '', 'th', 'b') +
      D.dot(110, 126) + D.w('110,126 110,176', 'a') + D.box(50, 176, 120, 38, 'Transformer T1', '', 't1', 'a') + D.w('110,214 110,254', 'a') + D.dot(110, 254) + D.bush(40, 250, 254, 'lv', 'a') + D.t(256, 259, '230 V', 'lb', 'start') +
      D.dot(180, 254) + D.w('180,254 180,292', 'a') + D.box(75, 292, 210, 40, 'Steering, port & stbd', '', 'st', 'a') +
      D.dot(340, 126) + D.brk(340, 126, 192, 'cb', 'CP', 'cp') + D.box(270, 192, 140, 44, 'Bulk compressors', 'cargo', 'co', 'cp') +
      `<g data-v="s1">` + D.t(600, 300, 'about 130–150 kW on the two diesel sets', 'lb') + `</g>` +
      `<g data-v="s2">` + D.t(600, 300, 'two compressors started within 2 minutes', 'lb') + `</g>` +
      `<g data-v="s3">` + x(320, 40) + D.t(600, 300, 'DG2 trips – DG1 takes the whole load', 'warn') + `</g>` +
      `<g data-v="s4">` + x(320, 40) + x(110, 40) + x(268, 312) + D.t(600, 300, 'DG1 trips – 230 V and all steering lost', 'warn') + `</g>`;
    return ETO.fig({ id: 'ddm', title: 'The domino effect – a real event, simplified from IMCA DPE 03/26', w: 860, h: 344, minw: 700, svg: s, steps: [
      { t: 'Before', d: 'A class 2 vessel prepares cargo work at an installation. DG1 and DG2 run in parallel on one bus. This was not the set-up in the vessel’s DP manual, ASOG and FMEA.', live: ['a', 'b', 'g1', 'g2'], open: ['BT', 'CP'], show: ['s1'] },
      { t: 'Load goes up', d: 'Two bulk compressors are started at 18:50 and 18:52. DG2 has a known defect, logged in the maintenance system: low fuel-pump pressure, so it cannot take more than 130 kW.', live: ['a', 'b', 'g1', 'g2', 'cp'], open: ['BT'], show: ['s2'] },
      { t: 'First domino', d: 'At 18:54 the DG2 breaker trips. The load moves to DG1 at once.', live: ['a', 'b', 'g1', 'cp'], open: ['BT', 'C2'], show: ['s3'] },
      { t: 'Second domino', d: 'At 18:55 DG1 trips as well. The 230 V board goes dead and both steering systems stop. The thrusters still had power, but the vessel lost position for a time. The emergency generator started in about 25 seconds.', live: ['b'], open: ['BT', 'C1', 'C2'], show: ['s4'] }], keys: {
      d1: ['DG1', 'It took the whole load when DG2 tripped, and then tripped as well.'], d2: ['DG2', 'Running with a known defect that limited its load.'], cb: ['Breaker', 'Generator or feeder breaker.'],
      ba: ['Bus A', 'Both diesel sets were paralleled here. The required set-up had them on standby, separated on two bus sections (A1 and A2).'], bt: ['Between the buses', 'The switchboard was split, so Bus B was not affected.'],
      bb: ['Bus B', 'Fed by the two shaft generators. It stayed alive.'], sg: ['Shaft generators', 'Not used for the 230 V board because of an earlier governor problem.'], th: ['Thrusters', 'Stayed available through the event.'],
      t1: ['Transformer T1', 'The only path to the 230 V board: a common point.'], lv: ['230 V board', 'Fed both steering systems.'], st: ['Steering', 'Port and starboard both hung on one 230 V board.'], co: ['Bulk compressors', 'The heavy consumers that exposed the weak generator.'] } }); };

  const S = [
    ['overview', '⚡', 'Redundancy groups', () =>
      `<p>🧊 See a whole DP 2 ship with its split power plant: ${A('psv3d.html', 'Supply Vessel 3D Model')}. The complete DP system with every cable way: ${A('dp2sys3d.html', 'DP 2 System 3D Model')}.</p>` +
      ETO.promoDP('PRACTISE') + `<p>A DP vessel is built from <b>redundancy groups</b>. Each group has its own generators, switchboard section, thrusters, auxiliaries and control supplies. If one group is lost, the others must hold the vessel long enough to stop the work safely.</p>` +
      H('Words you must know') + TB(['Term', 'Meaning (' + TL + ')'], [
        ['Redundancy', 'A component or system can keep or restore its function after a single failure'],
        ['Worst-case failure (WCF)', 'The single fault with the greatest harm to DP capability, found by the FMEA'],
        ['Worst-case failure design intent (WCFDI)', 'The minimum capability that must remain after it. Usually the number of thrusters and generators that can be lost together'],
        ['Hidden failure', 'A failure nobody notices until the equipment is needed: protection, standby pumps, back-up supplies'],
        ['Time to safely terminate', 'The time needed to stop the work safely in an emergency']]) +
      H('Power plant by DP class (' + TL + ')') + TB(['Item', 'DP 1', 'DP 2', 'DP 3'], [
        ['Generators and engines', 'Not redundant', 'Redundant', 'Redundant, in separate compartments'],
        ['Main switchboard', '1', '1 with a bus-tie', '2, bus-ties normally open, separate compartments'],
        ['Power distribution', 'Not redundant', 'Redundant', 'Redundant, through separate compartments'],
        ['Power management', 'Not required', 'At least one, with redundancy to suit the class and blackout prevention', 'As DP 2'],
        ['Thrusters', 'Not redundant', 'Redundant', 'Redundant']]) +
      H('Rules behind the design') + L([
        'The plant must be able to split into two or more systems. If one fails, at least one must stay and give enough power for station keeping (' + TL + ').',
        'On DP 2, if the systems run as one, bus-tie breakers must separate them automatically on failures that could spread, such as overload and short circuit (' + TL + ').',
        'On DP 3 the parts are in different spaces with A-60 divisions, also watertight below the waterline (' + TL + ').',
        'A sudden load change from one fault must not cause a blackout (' + TL + ').']) +
      `<p>Related guides: ${A('dpsystem.html', 'Dynamic Positioning – DP')}, ${A('dpsensors.html', 'DP Sensors &amp; Position Reference Systems')}, ${A('pmsguide.html', 'Power Management System')}, ${A('switchboards.html', 'Main &amp; Emergency Switchboards')}, ${A('thrusterguide.html', 'Thruster Systems – Overview')}.</p>` + NOTE
    ],
    ['bus', '🔗', 'Open bus or closed bus', () =>
      TB(['', 'Open bus-tie', 'Closed bus-tie'], [
        ['Idea', 'Each group stands alone', 'Groups share power through the tie'],
        ['Gain', 'A fault in one group cannot pass through the main power system', 'Fewer engines running, better loading, less fuel'],
        ['Price', 'More engines at low load', 'Protection must stop every fault that could pass through the tie'],
        ['It depends on', 'Each group being able to take its load, at any time', 'The same, <b>plus</b> protection that works every time']]) + NF6() +
      H('What the rules and industry say') + L([
        'For DP 3, bus-ties are <b>open</b> during operations unless equivalent integrity of the power system is accepted (' + TL + ', and MSC.1/Circ.1580 as quoted in JDP01).',
        'Critical DP work is mostly done with open bus today, because much of the fleet cannot yet prove the same integrity with closed bus (' + JD + ').',
        'Neither set-up is free of failures. IMCA’s yearly reports have many cases of lost position in both (' + JD + ').',
        'A vessel accepted for closed bus must always be able to go back to open bus if anything unusual is seen. This belongs in standing orders and drills (' + JD + ').']) +
      H('What must be proven for closed bus') + L([
        'A protection study of the whole plant, checked by simulation, test equipment and live tests (' + JD + ').',
        '<b>Fault ride-through</b>: after a short circuit is cleared, the drives, pumps and controls must keep running through the voltage dip. Live short-circuit tests are mainly for this (' + JD + ').',
        'Generator faults that do not trip normal protection: too much or too little fuel or excitation, and hunting (' + JD + ').',
        'Tests that the bus-tie opens on over- and under-voltage, over- and under-frequency, and negative phase sequence (' + JD + ').',
        'Crash synchronising, load rejection, earth faults, and harmonic distortion after the worst-case failure (' + JD + ').']) + NOTE
    ],
    ['hidden', '🕳️', 'Hidden failures & common points', () =>
      `<p>A DP plant is designed to survive one fault. It fails when a second fault was <b>already there</b> and nobody knew. Finding these is the reason for the annual trials, and much of it is the ETO’s work.</p>` + F3() +
      H('Where hidden failures live') + TB(['Place', 'Example', 'How it is found'], [
        ['Protection', 'Wrong setting, failed trip coil, bus-tie that does not open', 'Settings compared with the approved list, secondary injection, trip tests'],
        ['Standby equipment', 'Pump or generator that does not start, or cannot carry the load', 'Change over regularly, run up to full load'],
        ['Batteries', 'UPS or breaker-control battery that is flat or old', 'Discharge test, not only a voltage reading'],
        ['Performance', 'Engine that cannot reach full load, fouled cooler, weak thruster', 'Full-load runs, trend logs'],
        ['Alarms and monitoring', 'Alarm circuit broken, so the first fault is silent', 'Function test of the alarm itself']]) +
      H('Common points') + L([
        'A common point is anything both groups depend on. The main bus-tie gets all the attention, but small cross-connections can do the same damage (' + JD + ').',
        '<b>Back-up control supplies</b> taken from the other group are a classic. They are fitted to keep equipment running, but a fault can cross through them. They are often poorly tested (' + JD + ').',
        'Also check shared cooling water, fuel, air, ventilation, 24 V DC, UPS, network switches and emergency stop panels.',
        'If a cross-connection is isolated to solve the problem, treat it as a change: prove that the isolation works and that nothing else is lost (' + JD + ').']) +
      H('Cables on DP 3') + L([
        'Cables of redundant equipment must not run through the same compartment (' + TL + ').',
        'If that cannot be avoided, they may run in A-60 ducts, with the duct ends protected too, and <b>no connection boxes</b> inside the ducts (' + TL + ').',
        'For the ETO: one new cable pulled through the wrong space can break the DP 3 design. Check the route before pulling it.']) + NOTE
    ],
    ['pms', '🧠', 'PMS, blackout prevention & batteries', () =>
      TB(['Function', 'What it does for DP'], [
        ['Load-dependent start', 'Starts the next generator before the load is too high'],
        ['Fast load reduction (phase-back)', 'Cuts thruster and heavy-consumer load at once when a generator trips'],
        ['Heavy-consumer control', 'A large motor may start only when power is available'],
        ['Preferential trips', 'Drops non-essential load to save the bus'],
        ['Frequency-based limiting in the drives', 'Thruster drives reduce by themselves if the frequency falls. It works even if the PMS is slow or lost'],
        ['Blackout recovery', 'Starts generators, closes on the dead bus, and restarts auxiliaries and thrusters in sequence'],
        ['Advanced generator protection', 'Finds the generator with the bad governor or AVR and trips that one, not the healthy one']]) +
      `<p>How these work in detail: ${A('pmsguide.html', 'Power Management System')}. Try them on the ${A('pmssim.html', 'PMS / DP / Blackout Simulator')}.</p>` +
      H('After a blackout') + L([
        'IMCA’s drill asks the questions to answer <b>before</b> it happens: which communications still work between bridge and engine control room, what is needed to start the thrusters, and are they selected back into DP automatically or by hand?',
        'Know how deck and mission equipment behaves when power comes back: brakes, clamps, winches.',
        'After recovery, do not reconnect a tripped generator until the cause is really known. Check the ASOG first.']) +
      H('Batteries as a DP power source') + L([
        'Batteries and flywheels may feed thrusters if they follow the same redundancy, independence and separation rules (' + TL + ').',
        'Their energy may count in the consequence analysis only when it is reliably measured (' + TL + ').',
        'The stored energy is small compared with a fuel tank. You must know how much is needed to stop the job safely, and how much is really there (' + JD + ').',
        'State of charge and state of health must reach the DP system, with extra capacity for ageing, and regular tests (' + JD + ').',
        'Peak shaving must not leave the battery too empty for its DP duty (' + JD + ').',
        'Converters must be able to give enough current to trip a breaker when no generator is connected (' + JD + ').']) +
      `<p>More: ${A('hybrid.html', 'Hybrid Power, Batteries &amp; Shore Power')}.</p>` + NOTE
    ],
    ['thrusters', '🌀', 'Thrusters on DP', () =>
      H('What the rules ask') + L([
        'Each thruster can be controlled by itself, from a remote position, independently of the DP control system (' + TL + ').',
        'Enough thrust must remain along, across and in rotation after one power system and its thrusters are lost (' + TL + ', DP 2 and DP 3).',
        'A thruster fault, including pitch, azimuth and speed control, must <b>not increase the thrust or change its direction</b> (' + TL + ').',
        'Individual emergency stops in the DP control station. On DP 2 and DP 3 the stop circuit has <b>loop monitoring</b>, so a broken wire gives an alarm (' + TL + ').']) +
      H('Thruster readiness chain') + L(['Power available: switchboard live, breaker closed, drive or motor ready.', 'Auxiliaries running: cooling, lubrication, hydraulics, steering.', 'No trip and no emergency stop active.', 'Control place selected (local, remote or DP). Command and feedback healthy.', 'PMS permission to start.']) +
      H('Failure modes') + TB(['Failure', 'Effect'], [
        ['To zero thrust', 'Covered by redundancy. Drift-off if too much is lost'],
        ['As set (frozen)', 'The thruster keeps its last command. The DP compensates with the others'],
        ['To full thrust or wrong direction', 'Drive-off. Needs a fast emergency stop. One fault in one group is enough'],
        ['Steering fault on an azimuth thruster', 'Force in the wrong direction'],
        ['Feedback lost', 'The DP may deselect the thruster']]) + NF5() +
      H('How the DP uses the thrusters') + L([
        '<b>Thrust allocation</b> shares the force. Forbidden zones keep the wash away from other thrusters, ROVs and divers.',
        '<b>Bias</b>: thrusters push against each other to keep a base load and answer faster.',
        '<b>Drift-off</b> needs both groups to be weak, so its cure is <b>independence</b>. <b>Drive-off</b> needs only one bad thruster or signal, so its cure is <b>fail-safe</b> behaviour (' + JD + ').']) +
      `<p>Types, drives and maintenance: ${A('thrusterguide.html', 'Thruster Systems – Overview')}. Calculations: ${A('thruster.html', 'Thrusters')}.</p>` + NOTE
    ],
    ['checks', '🛠️', 'ETO checks & fault finding', () =>
      H('Before DP operations (common practice)') + L([
        'Compare the plant with the DP manual and ASOG: bus-ties, which generators, which transformers, which supplies.',
        'Read the open defects. Does any generator, thruster or UPS have a load limit or a temporary repair?',
        'Standby generators in auto and really ready: start air, prelube, breaker charged.',
        'No earth fault, no blocked alarms, no temporary supplies between groups.',
        'Emergency stops, joystick and manual levers tested as the checklist says.']) +
      H('Periodic work') + TB(['When', 'Task'], [
        ['Weekly', 'UPS alarms, insulation readings of each section, change over duty and standby pumps'],
        ['Monthly', 'Thruster emergency stops as planned, including the loop-monitoring alarm. Preferential trips and standby start where safe'],
        ['Yearly', 'Protection relay checks against the approved settings, UPS discharge, generator full-load runs, thruster full-load runs, DP annual trials'],
        ['After a change', 'Record software versions and settings, back up parameters, update drawings and FMEA, test the function']]) +
      H('Fault finding') + TB(['Symptom', 'Likely cause', 'First checks'], [
        ['Thruster “not ready”', 'Drive fault, auxiliary off, emergency stop active, breaker open, no PMS permission', 'Walk the readiness chain from power to control'],
        ['Thruster does not follow the command', 'Feedback fault, pitch or steering hydraulics, drive limiting', 'Compare command and feedback. Look for a limiting message'],
        ['Thrusters often limited', 'Too few generators, wrong PMS setting, one weak engine', 'Power available against demand. Load sharing between sets'],
        ['Two sets do not share load', 'Governor or AVR fault, wrong droop or load-sharing line', 'kW shows governor trouble, kvar shows AVR trouble'],
        ['Consequence analysis alarm', 'Weather up, or equipment lost', 'Tell the DPO which generators and thrusters are really available'],
        ['Earth fault on a DP supply', 'Insulation failure', 'Tell the DPO first. Locate with care. Isolate only with the DPO’s agreement and after checking the ASOG']]) +
      `<p>See also ${A('earthfault.html', 'Earth Fault Hunting')} and ${A('dpsensors.html', 'DP Sensors &amp; Position Reference Systems')}.</p>` + NOTE
    ],
    ['events', '📚', 'Real events', () =>
      `<p>From IMCA’s published DP event bulletins. The vessels are not named.</p>` +
      H('The domino effect') + F4() + L([
        'The required set-up was different: shaft generators for the thrusters and cargo, and DG1 and DG2 on automatic standby, separated on two bus sections.',
        'The shaft generators were not used for the 230 V board because of an old governor problem. One unrepaired fault had led to a second wrong choice.',
        '<b>Lessons:</b> keep the approved DP power set-up. Repair known defects before the equipment is relied on. Know what a change to the generators does to redundancy.',
        '<b>For the ETO:</b> a generator with a load limit is not a standby generator. Say so clearly on the bridge and in the engine control room.']) +
      H('Watch what you are pressing') + L([
        'A class 2 vessel was approaching a wind turbine foundation. An alarm sounded, and shortly after, <b>all thrusters</b> were disconnected from the DP station.',
        'The Master took manual control within 27 seconds and moved away. No fault was found in the DP system.',
        'The unprotected “Backup Mode” button sat right beside the “Alarm Acknowledge” button. Pressing it removed DP control of the thrusters without any warning.',
        '<b>Remedy:</b> a cover that must be lifted first. A critical button beside a daily button is a fault you can see: report it.']) + NOTE
    ],
    ['sources', '🔗', 'Sources', () => sourceList(SRC) + '<p>MSC.1/Circ.1580 itself was not read for this page. Its points are taken from the documents above.</p>' + NOTE]
  ];
  ETO.page({
    title: 'DP Power, Thrusters & Redundancy (Guide)', icon: '⚡', accent: '#0e7490',
    subtitle: 'Redundancy groups, open and closed bus, hidden failures and common points, PMS and blackout prevention, batteries, thruster failure modes, ETO checks, fault finding and real events.',
    refs: ['Türk Loydu Ch. 22 (DP)', 'OCIMF / IMCA / MTS JDP01', 'MSC.1/Circ.1580', 'IMCA DP event bulletins'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
