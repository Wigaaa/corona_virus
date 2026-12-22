(function () {
  const { heading: H, stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const NOTE = '<p>General guidance for the ETO. Rule points are taken from Türk Loydu’s DP chapter and IMCA’s pages (see Sources). Points marked “common practice” are general practice, and numbers marked “example” only show the idea. The vessel’s DP FMEA, DP operations manual, ASOG, maker’s manuals and class rules always govern.</p>';
  const TL = '<b>TL</b>';
  const SRC = [
    ['Türk Loydu – Chapter 22, Dynamic Positioning Systems (January 2018), Section 2.B: UPS (4.1.8), position reference systems (4.3), sensor systems (4.4), Table 2.1. The rules cover vessels under IMO MSC.1/Circ.1580. TL writes “DK” for DP. An older edition – check your own class', 'https://www.turkloydu.org/pdf-files/turk-loydu-kurallari/cilt-c/chapter-22-dynamic-positioning-systems-2018-JAN.pdf'],
    ['IMCA DPE 04/18 – Position reference systems, a timely reminder (list of real mistakes; quotes from MSC.1/Circ.1580)', 'https://www.imca-int.com/resources/dp/dp-incidents/position-reference-systems-a-timely-reminder/'],
    ['IMCA DPE 03/23 – Important PRS considerations when operating close to an asset that is not rigidly fixed to the seabed', 'https://www.imca-int.com/resources/dp/dp-incidents/important-prs-considerations-when-operating-close-to-an-asset-that-is-not-rigidly-fixed-to-the-seabed/'],
    ['IMCA DPE 03/26 – The UPS and downs (UPS mode change, two gyros lost)', 'https://www.imca-int.com/resources/dp/dp-incidents/dpe-0326-the-ups-and-downs/'],
    ['IMCA DPE 03/26 – Lost in calibration (VRU work during a gangway connection)', 'https://www.imca-int.com/resources/dp/dp-incidents/dpe-0326-lost-in-calibration/'],
    ['IMCA DPE 04/16 – DP trial leads to partial blackout (UPS alarms overlooked)', 'https://www.imca-int.com/resources/dp/dp-incidents/dp-trial-leads-to-partial-blackout/'],
    ['IMCA M 252 – Guidance on position reference systems and sensors for DP operations. Named here as further reading; members’ document, not read for this page', 'https://www.imca-int.com/resources/technical-library/']];

  const NF3 = () => { const D = ETO.D; const vb = (y, n, v, k) => D.box(40, y, 160, 50, n, v, k);
return ETO.fig({ id: 'dsv', title: 'Why three sensors – median voting (example headings)', w: 860, h: 290, minw: 680,
  svg: vb(30, 'Gyro 1', '120.2°', 'g') + vb(110, 'Gyro 2', '124.9°', 'g') +
    D.w('200,55 260,55 260,120 320,120') + D.w('200,135 320,135') + D.box(320, 95, 170, 90, 'DP comparison', '', 'cmp') +
    D.pa('490,140 598,140') + D.box(600, 110, 220, 60, 'Heading to DP', '', 'out') +
    `<g data-v="a">` + D.t(405, 172, 'differ by 4.7°', 'bs') + D.t(710, 196, 'alarm – but which one is wrong?', 'warn') + `</g>` +
    `<g data-v="b">` + vb(190, 'Gyro 3', '120.4°', 'g') + D.w('200,215 260,215 260,160 320,160') + D.t(405, 172, 'median', 'bs') +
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
  svg: `<path d="M20 150H152M507 150H840" stroke="#2563eb" stroke-width="2"/>` + D.t(26, 144, 'sea', 'bs', 'start') +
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
  // ---------- which UPS feeds which sensor ----------
  const F3 = () => { const D = ETO.D; let s = '';
    const X = [130, 430, 730];
    const lost = (x, y, h = 36) => `<rect x="${x - 75}" y="${y}" width="150" height="${h}" rx="9" fill="none" stroke="#dc2626" stroke-width="2.6"/><path d="M${x + 52} ${y + 10}l14 14M${x + 66} ${y + 10}l-14 14" stroke="#dc2626" stroke-width="3" stroke-linecap="round"/>`;
    X.forEach((x, i) => { const n = i + 1, p = 'u' + n;
      s += D.box(x - 75, 20, 150, 40, 'UPS ' + n, 'own supply', 'ups') + D.w(`${x + 75},40 ${x + 95},40 ${x + 95},238`, p) + (i ? '' : '') +
        D.box(x - 75, 100, 150, 36, 'Gyro ' + n, '', 'gy') + D.box(x - 75, 160, 150, 36, 'MRU ' + n, '', 'mr') + D.box(x - 75, 220, 150, 36, ['DGNSS 1', 'Laser', 'DGNSS 2'][i], '', 'rf') +
        D.dot(x + 95, 178) + D.w(`${x + 95},178 ${x + 75},178`, p) + D.w(`${x + 95},238 ${x + 75},238`, p);
      if (i < 2) s += D.dot(x + 95, 118) + D.w(`${x + 95},118 ${x + 75},118`, p);
      s += `<polyline class="ar dash" points="${x - 75},118 ${x - 98},118 ${x - 98},296" marker-end="url(#ah)"/><path class="w dsh" d="M${x - 75} 178H${x - 98}M${x - 75} 238H${x - 98}" fill="none"/>` + D.dot(x - 98, 178) + D.dot(x - 98, 238); });
    s += `<g data-v="ok">` + D.dot(825, 118) + D.w('825,118 805,118', 'u3') + `</g>`;
    s += `<g data-v="bad">` + D.dot(525, 80) + D.w('525,80 730,80 730,100', 'u2') + D.t(590, 97, 'fed from UPS 2', 'warn') + `</g>`;
    s += D.box(20, 298, 820, 40, 'DP control system', 'compares the sensors and references', 'dp');
    s += `<g data-v="l2">` + lost(430, 20, 40) + lost(430, 100) + lost(430, 160) + lost(430, 220) + D.t(430, 364, 'one of each lost – two gyros and two MRUs remain', 'lb') + `</g>`;
    s += `<g data-v="l3">` + lost(430, 20, 40) + lost(430, 100) + lost(730, 100) + lost(430, 160) + lost(430, 220) + D.t(430, 364, 'two gyros lost at once – no voting left', 'warn') + `</g>`;
    s += `<g data-v="n">` + D.t(430, 364, 'solid = supply · dashed = data', 'bs') + `</g>`;
    return ETO.fig({ id: 'dsu', title: 'Which UPS feeds which sensor (example with three groups)', w: 860, h: 376, minw: 700, svg: s, steps: [
      { t: 'Correct split', d: 'Each UPS feeds one gyro, one MRU and one position reference. The sensors follow the same split as the control systems they serve.', live: ['u1', 'u2', 'u3'], show: ['ok', 'n'] },
      { t: 'UPS 2 lost – correct split', d: 'One unit of each kind goes out. The DP still has two gyros, two MRUs and two references, and the vessel holds position while the work is made safe.', live: ['u1', 'u3'], show: ['ok', 'l2'] },
      { t: 'UPS 2 lost – wrong split', d: 'Somebody has moved gyro 3 to UPS 2. The same fault now takes two gyros. One gyro is left and the DP cannot compare it with anything.', live: ['u1', 'u3'], show: ['bad', 'l3'] }], keys: {
      ups: ['UPS', 'TL asks for at least two UPSs for DP 2 and three for DP 3, with at least 30 minutes of battery operation and an alarm on loss of charge power.'],
      gy: ['Gyros', 'Heading. Three are needed when the DP depends fully on a correct heading signal (TL).'],
      mr: ['Motion sensors (MRU / VRU)', 'Roll, pitch and heave, used to correct the antenna and transducer positions.'],
      rf: ['Position references', 'Spread over the UPSs in the same way as the control systems. The two DGNSS sets here are on different UPSs.'],
      dp: ['DP control system', 'Compares units of the same kind and rejects the one that differs.'] } }); };
  // ---------- absolute + relative beside a moving asset ----------
  const F4 = () => { const D = ETO.D;
    const ship = (dx, p) => `<path d="M${120 + dx} 125H${330 + dx}Q${374 + dx} 138 ${386 + dx} 155Q${374 + dx} 172 ${330 + dx} 185H${120 + dx}Z" ${p}/>`;
    const solid = 'fill="color-mix(in srgb,var(--accent) 14%,var(--card))" stroke="var(--ink-2)" stroke-width="2"', ghost = 'fill="none" stroke="var(--mut)" stroke-width="1.6" stroke-dasharray="5 4"';
    const asset = dx => `<rect x="${600 + dx}" y="95" width="150" height="120" rx="8" fill="color-mix(in srgb,var(--mut) 20%,var(--card))" stroke="var(--ink-2)" stroke-width="2"/><rect x="${592 + dx}" y="147" width="8" height="16" fill="#f59e0b" stroke="#d97706"/>` + D.t(675 + dx, 159, 'Asset', 'lb');
    const beam = (a, b) => `<path d="M${a} 155H${b}" stroke="#2563eb" stroke-width="2" stroke-dasharray="6 4"/>`;
    const sat = x => `<rect x="${x - 7}" y="33" width="14" height="14" rx="2" fill="var(--ink-2)"/><rect x="${x - 27}" y="36" width="18" height="8" fill="#2563eb"/><rect x="${x + 9}" y="36" width="18" height="8" fill="#2563eb"/><path d="M${x} 48V150" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="5 4"/>`;
    const read = (a, b, c) => D.box(120, 250, 260, 42, 'DGNSS says', a, 'ab') + D.box(480, 250, 270, 42, 'Laser says', b, 're') + c;
    const s = D.hs('ab', sat(200)) + D.t(240, 44, 'DGNSS – fixed to the earth', 'lb', 'start') +
      `<g data-v="a">` + D.hs('v', ship(0, solid)) + D.dot(200, 155) + D.t(290, 159, 'DP vessel', 'lb') + D.hs('re', beam(386, 592)) + D.t(490, 145, 'laser range', 'bs') + D.hs('as', asset(0)) + read('position unchanged', 'range unchanged', D.t(430, 322, 'fixed structure: both agree', 'lb')) + `</g>` +
      `<g data-v="b">` + D.hs('v', ship(0, solid)) + D.dot(200, 155) + D.t(290, 159, 'DP vessel', 'lb') + D.hs('re', beam(386, 652)) + D.t(490, 145, 'laser range', 'bs') + `<rect x="600" y="95" width="150" height="120" rx="8" ${ghost}/>` + D.hs('as', asset(60)) + D.pa('640,80 760,80', 'c3') + D.t(700, 70, 'the asset moves', 'bs') + read('vessel has not moved', 'range increased', D.t(430, 322, 'conflict – the DP reads the asset’s movement as its own drift', 'warn')) + `</g>` +
      `<g data-v="c">` + ship(0, ghost) + `<g transform="translate(60 0)">` + D.hs('v', ship(0, solid)) + D.t(290, 159, 'DP vessel', 'lb') + `</g>` + D.dot(200, 155) + D.hs('re', beam(446, 652)) + D.t(550, 145, 'laser range', 'bs') + `<rect x="600" y="95" width="150" height="120" rx="8" ${ghost}/>` + D.hs('as', asset(60)) + D.pa('640,80 760,80', 'c3') + D.pa('220,205 340,205', 'c1') + read('vessel moves with the asset', 'range held', D.t(430, 322, 'follow-target mode: the set-point moves with the asset', 'lb')) + `</g>`;
    return ETO.fig({ id: 'dmx', title: 'Mixing absolute and relative references (top view)', w: 860, h: 334, minw: 680, svg: s, steps: [
      { t: 'Beside a fixed structure', d: 'The structure cannot move, so the laser range and the satellite position tell the same story. All references work as absolute references.', show: ['a'] },
      { t: 'The asset moves', d: 'The laser range grows, but the satellite position has not changed. If the laser target is set as fixed, the DP reads the change as vessel drift and may drive the vessel off station.', show: ['b'] },
      { t: 'Follow-target mode', d: 'The laser target is set as mobile and the DP moves its set-point with the asset. The satellite position is then expected to change.', show: ['c'] }], keys: {
      v: ['DP vessel', 'Holds position relative to the asset, for example with a gangway or hose connected.'],
      ab: ['Absolute reference', 'DGNSS, taut wire, or acoustics to a fixed seabed transponder. It gives a position over the ground.'],
      re: ['Relative reference', 'Laser or microwave range and bearing to a target on the asset.'],
      as: ['Asset', 'A drilling unit, FPSO, heavy-lift vessel or floating wind turbine that is not rigidly fixed to the seabed.'] } }); };

  const S = [
    ['overview', '📡', 'What the DP measures', () =>
      `<p>A DP system can only hold what it can measure. It needs three kinds of input: <b>where am I</b> (position reference systems, PRS), <b>which way am I pointing</b> (gyros), and <b>what is disturbing me</b> (motion and wind sensors). Most of this equipment is the ETO’s work: supplies, cables, interfaces, antennas and settings.</p>` +
      H('How many are needed') + TB(['Equipment', 'DP 1', 'DP 2', 'DP 3'], [
        ['Position reference systems, available at the same time', '2, independent', '3', '3, one connected directly to the back-up DP'],
        ['Gyros', '1', '2, or 3 *', '3, one to the back-up DP'],
        ['Motion sensors (VRS / MRU)', '1', '2 *', '2 *, one to the back-up DP'],
        ['Wind sensors', '1', '2 *', '2 *, one to the back-up DP'],
        ['UPS for the DP control system', '1', '2', '2 + 1, in separate compartments']]) +
      '<p>From Türk Loydu’s DP chapter (January 2018), which covers vessels under MSC.1/Circ.1580. <b>*</b> The same chapter says that when a DP 2 or DP 3 system depends fully on correct signals from the vessel’s sensors, those signals must come from <b>three</b> systems serving the same purpose, so at least three heading sensors. TL’s summary table still shows one reference for DP 1, while the text asks for two. Your class notation and FMEA decide.</p>' +
      H('Rules that matter to the ETO') + L([
        'References of a DP 2 or DP 3 vessel must not all be of the same type. They must use <b>different principles</b> and suit the operating conditions (' + TL + ').',
        'Sensors for the same purpose must be arranged so that the failure of one does not affect the others (' + TL + ').',
        'References and sensors are spread over the UPSs <b>in the same way as the control systems they serve</b> (' + TL + ').',
        'The DP must warn when a reference signal is wrong or badly degraded (' + TL + ').',
        'On DP 3, the units connected to the back-up DP are separated from the others by an A-60 division, and a fault in the main DP must not disturb their signals (' + TL + ').']) +
      `<p>Related guides: ${A('dpsystem.html', 'Dynamic Positioning – DP')}, ${A('gyro.html', 'Gyrocompass &amp; Heading Systems')}, ${A('gnss.html', 'GNSS Receivers')}, ${A('anemometer.html', 'Anemometer &amp; Wind Sensors')}, ${A('upsguide.html', 'Battery &amp; UPS Systems')}.</p>` + NOTE
    ],
    ['sensors', '🧭', 'Gyros, motion & wind sensors', () =>
      TB(['Sensor', 'What the DP does with it', 'Typical faults'], [
        ['Gyro compass', 'Heading control, and turning every antenna, laser and acoustic measurement into a position', 'Slow drift, settling time after a power loss, serial data lost, wrong latitude or speed input'],
        ['MRU / VRU', 'Roll, pitch and heave. Corrects references for the height and offset of the antenna or transducer', 'Wrong mounting angle or offset settings, power or data loss, unit moved during work'],
        ['Wind sensor', 'Wind force is sent straight to the thrusters before the vessel moves (feed-forward)', 'Shadow from structures, ice, worn bearings, gusts from a helicopter or crane'],
        ['Draught input', 'Updates the vessel model (mass and side area)', 'Not updated after loading']]) +
      H('Why three') + L([
        'With <b>two</b> sensors the DP sees that they disagree, but it cannot know which one is wrong.',
        'With <b>three</b> it rejects the one that differs. This is median voting.',
        'Voting cannot help if two units fail together in the same way: a shared supply, a shared data line, or the same wrong setting in both.']) + NF3() +
      H('ETO points (common practice)') + L([
        'After a power loss, let a gyro settle for the time in the maker’s manual before it goes back into DP.',
        'If the gyros take speed and latitude from the GNSS receivers, one bad GNSS signal can reach several gyros. IMCA lists this as a real cause of trouble.',
        'Check each wind sensor’s direction against the others with the vessel on a steady heading.',
        'Label MRUs and their junction boxes clearly. They are often mounted side by side.',
        'Tell the DPO before you deselect, power down or touch any sensor.']) + NOTE
    ],
    ['supply', '🔋', 'Supplies & separation', () =>
      `<p>Three gyros on paper are not three gyros if two of them share a supply. The table and drawing show what to look for.</p>` + F3() +
      H('Common points to look for') + TB(['Common point', 'What goes wrong', 'How to find it'], [
        ['Two gyros or MRUs on one UPS', 'One UPS fault takes both and voting is lost', 'Follow each supply from the unit back to its UPS breaker, and compare with the FMEA'],
        ['One antenna feeding two GNSS receivers', 'One cable or antenna fault takes both. IMCA reports this from a badly controlled change', 'Trace the coaxial cables. Look for splitters'],
        ['Same maker and same correction service for both DGNSS sets', 'Both lose corrections or jump together (IMCA)', 'Compare receiver types, correction sources and links'],
        ['GNSS speed and latitude feeding all gyros', 'A wrong input moves the headings together (IMCA)', 'Check the gyro input settings and serial distribution'],
        ['One network switch, serial buffer or 24 V supply for several units', 'Several units drop out together', 'Read the DP network and serial drawings, then check on site']]) +
      H('UPS rules worth knowing') + L([
        'Battery operation of at least <b>30 minutes</b> after a main supply failure (' + TL + ').',
        'An alarm on loss of charge power (' + TL + ').',
        'On DP 2 and DP 3, the UPSs of the main control system must take their charge power from <b>different power systems</b> (' + TL + ').',
        'The independent joystick must not be fed from the DP control system’s UPSs (' + TL + ').']) + NOTE
    ],
    ['prs', '🛰️', 'Position reference systems', () =>
      TB(['System', 'How it works', 'Weak points', 'ETO checks'], [
        ['DGNSS', 'Satellite position with corrections from a satellite or radio service', 'Shadow near platforms, reflections, ionospheric disturbance, lost corrections, jamming', 'Antennas, coaxial cables and connectors, correction subscription and link, separate antennas for each set'],
        ['Hydro-acoustic (USBL, SBL, LBL)', 'Range and bearing to transponders through a hull transducer', 'Thruster noise and air bubbles, sound bending in the water, transponder batteries', 'Transducer hoist and gate valve, transponder battery log, cable insulation, motion sensor input'],
        ['Taut wire', 'A weight on the seabed. Wire length and angle give the position', 'Water depth, angle limits, weight dragging, strong current', 'Wire condition, constant-tension winch, angle sensors, limit switches'],
        ['Laser', 'Range and bearing to reflectors on a structure', 'Fog, rain, low sun, dirty or wrong reflectors', 'Clean lens, firm mounting, scanner bearings, reflector condition'],
        ['Microwave (radar type)', 'Range and bearing to transponders on a structure', 'Line of sight, interference, transponder battery', 'Transponder supply and charge, antenna face clean, right transponder ID'],
        ['Inertial aiding (INS)', 'Bridges short drop-outs of another reference', 'Drifts without updates. It does not replace a reference', 'Alignment, aiding inputs, supply']]) + `<p>The equipment itself, with hoist, gate valve, transponder batteries, taut wire winch and targets: ${A('dprefs.html', 'DP Reference Equipment')}.</p>` + NF4() +
      H('How the DP uses them') + L([
        'It calculates a <b>variance</b> (how noisy each signal is) and gives the steadiest reference the most weight (IMCA).',
        'It tests each reference and warns or rejects when one jumps, drifts, freezes or disagrees with the median.',
        'Some older systems allow the operator to set the weights by hand (IMCA).',
        'Offsets from the vessel’s reference point to each antenna, laser and transducer must be right. If they are wrong, the position moves every time the heading changes.']) + NOTE
    ],
    ['mixing', '🔀', 'Absolute, relative & moving assets', () =>
      `<p>IMCA reports several collisions in recent years between DP vessels and nearby <b>mobile assets</b>, such as drilling units, FPSOs and heavy-lift vessels. How the references were set up and mixed was a contributing cause.</p>` +
      L(['<b>Absolute</b> positioning: the vessel stays over a fixed point on the ground.',
        '<b>Relative</b> positioning: the vessel keeps its place beside an asset, which may move.',
        'A laser or microwave system gives an absolute position when its target is on a fixed structure, and a relative one when the target can move.']) + F4() +
      H('Set-ups described by IMCA beside a moving asset') + TB(['Option', 'References', 'DP mode'], [
        ['1 – Follow target', 'One absolute (usually DGNSS) plus two relative systems of different principles, with their targets set as <b>mobile</b>', 'Follow target. Only if the DP has a function made for the asset’s expected movement. The maker should be consulted'],
        ['2 – Auto position', 'Three relative systems of different principles in use. One absolute, on <b>monitoring only</b>', 'Normal auto position. IMCA says this is not a recommended practice but is used; know the risks and ask the maker']]) +
      H('What this means for the ETO') + L([
        'A laser or microwave set that seems faulty may be right. First ask the DPO whether the asset is moving and how the target is set.',
        'For class 2 and 3, count the relative systems: two units of different principles, both working, before the job starts.',
        'To follow the asset’s heading as well as its position, several targets are needed with horizontal distance between them (IMCA).',
        'Reflectors and transponders on the asset must stay until the vessel is clear. IMCA reports crews removing them too early.']) + NOTE
    ],
    ['checks', '🛠️', 'Checks & maintenance', () =>
      `<p>Common practice. Your planned maintenance system, the maker and the DP trials programme set the real intervals.</p>` +
      TB(['When', 'What the ETO checks'], [
        ['Before DP operations', 'All gyros, MRUs and wind sensors selected and agreeing. References stable. UPS alarms clear. Supplies as in the FMEA, with no temporary cables'],
        ['Daily', 'Heading difference between gyros, wind sensor difference, reference status pages, DGNSS correction status, UPS load and battery state'],
        ['Monthly', 'UPS batteries (voltage, internal resistance), transponder charge log, clean laser lens and antenna faces'],
        ['3–6 monthly', 'Taut wire and angle sensors, transducer hoist, coaxial connectors and seals, reflectors'],
        ['Yearly', 'UPS discharge test, gyro service, failure of each sensor, reference and UPS in the annual DP trials']]) +
      H('Working on a sensor safely') + L([
        'Agree the job with the DPO and chief engineer, and check the ASOG. Best time: vessel not on DP and clear of any asset.',
        'Find out what else hangs on the same supply, junction box or data line.',
        'Identify the unit twice: label and serial number, then ask the DPO to confirm which one shows the change.',
        'Deselect it in the DP first. Then isolate it.',
        'After the work, check offsets, mounting angles and settings against the record. Compare with the other units for a while before it is selected.',
        'Log it. If a cable, supply or setting changed, use management of change and update the drawings and FMEA.']) + NOTE
    ],
    ['trouble', '🧰', 'Fault finding', () =>
      TB(['Symptom', 'Likely cause', 'First checks'], [
        ['One gyro differs from the others', 'Drift, wrong latitude or speed input, not settled', 'Compare all gyros and the magnetic compass. Check gyro alarms and inputs. Ask the DPO to deselect it'],
        ['Two gyros move together', 'Common input (speed, latitude, GNSS) or common supply', 'Look for the common point first, not at the gyros'],
        ['Position jumps when the heading changes', 'Wrong offsets for one antenna, laser or transducer, or a gyro fault', 'See which reference moves. Compare its offsets with the record'],
        ['All references move slowly with roll', 'MRU fault or wrong mounting settings', 'Compare the MRUs. Check which one is selected'],
        ['Both DGNSS sets drop out together', 'Common antenna or splitter, same correction service, shadow, interference', 'Satellite count and correction age on both sets. Check cables'],
        ['Acoustic position noisy', 'Thruster wash, transducer not fully lowered, weak transponder', 'Ask which thrusters changed. Check the hoist position and signal strength'],
        ['Laser loses or changes target', 'Dirty lens, wrong or moved reflector, another shiny object', 'Look along the beam. IMCA reports a laser that locked onto a crew member beside the reflector'],
        ['Wind sensors disagree', 'Shadow from the superstructure, bearing or ice', 'Compare again on another heading. Look at the sensor'],
        ['Several units drop out in the same second', 'UPS, 24 V supply, network switch or serial buffer', 'Go to the common supply first']]) + NOTE
    ],
    ['events', '📚', 'Real events', () =>
      `<p>From IMCA’s published DP event bulletins. The vessels are not named.</p>` +
      H('UPS mode change – two gyros lost (2026 bulletin)') + L([
        'A class 2 vessel was moving through a wind farm on DP. The <b>ETO</b> was following up a repeated UPS alarm and switched the unit to ECO mode, as the maker’s instructions described, to reduce its load.',
        'During the changeover the batteries did not carry the load. A short interruption restarted gyros 2 and 3 and the telephone system.',
        'The vessel dropped to DP 1, left the field, and needed about one and a half hours to restore everything.',
        'The bridge had not been told, because a smooth change was expected.',
        '<b>Lesson:</b> no work or mode change on a UPS that feeds DP or communications without telling the bridge, listing what it feeds, and judging the result. Suspect batteries can fail at exactly this moment.']) +
      H('Calibration beside an FPSO (2026 bulletin)') + L([
        'A class 3 vessel had its gangway connected to an FPSO. VRU 2 was being calibrated while the vessel was on DP.',
        'VRU 1 was disturbed by accident because the two units were close together. The DP rejected the affected sensors.',
        'The off-position alarm came 4 seconds after the warning. VRU 3 was selected 9 seconds later, but the gangway had moved too far and disconnected automatically.',
        '<b>Lesson:</b> no inspection, repair or calibration of DP-critical sensors during live DP work, unless the vessel is first in a safe state.']) +
      H('UPS alarms overlooked (2016 bulletin)') + L([
        'During DP trials, part of the system blacked out. A 230 V supply breaker was found open and two UPS batteries were completely flat.',
        'The DP had given alarms about UPS 2, and they were overlooked. The vessel kept its position.',
        '<b>Lesson:</b> a check that the UPSs are free of alarms was added to the field arrival trials.']) +
      H('Other mistakes IMCA lists (2018 bulletin)') + L([
        'Relying on GNSS alone, or not using two different principles.',
        'Reference supplies not following the redundancy split: one UPS lost, no references left.',
        'Sensors rewired after a failure to finish the job, with redundancy lost and no proper change control.',
        'Not knowing the maker’s procedure for resetting the reference origin.']) + NOTE
    ],
    ['sources', '🔗', 'Sources', () => sourceList(SRC) + '<p>MSC.1/Circ.1580 itself was not read for this page. Its points are taken from the class rules and IMCA pages above.</p>' + NOTE]
  ];
  ETO.page({
    title: 'DP Sensors & Position Reference Systems (Guide)', icon: '📡', accent: '#0284c7',
    subtitle: 'What the DP measures and how the ETO keeps it right: gyros, motion and wind sensors, DGNSS, acoustics, taut wire, laser and microwave, voting, UPS split, moving assets, fault finding and real events.',
    refs: ['Türk Loydu Ch. 22 (DP)', 'MSC.1/Circ.1580', 'IMCA DP event bulletins', 'IMCA M 252'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
