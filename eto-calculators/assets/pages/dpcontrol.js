(function () {
  const { heading: H, stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const NOTE = '<p>General guidance for the ETO. Points marked <b>TL</b> come from Türk Loydu’s DP chapter (2018) and <b>DNV</b> from DNV’s DP chapter in an older edition (January 2012). Points marked <b>search only</b> were read in search results, not in the document. Everything else is common practice. The maker’s manuals, the vessel’s DP FMEA, ASOG and class rules always govern.</p>';
  const TL = '<b>TL</b>', DN = '<b>DNV</b>', SO = '<b>search only</b>';
  const I = 'https://www.imca-int.com/resources/';
  const SRC = [
    ['Türk Loydu – Chapter 22, Dynamic Positioning Systems (January 2018), Section 2.B: control system (4.1–4.2), UPS (4.1.8), independent joystick (7), Table 2.1', 'https://www.turkloydu.org/pdf-files/turk-loydu-kurallari/cilt-c/chapter-22-dynamic-positioning-systems-2018-JAN.pdf'],
    ['DNV – Rules for Ships, Pt.6 Ch.7 “Dynamic Positioning Systems” (July 2011, amended January 2012): Sec.2 C500 data links, Sec.3 B–D joystick, DP computers and mode selection, Sec.5 E UPS. An older edition, read for this page – check the current rules for your vessel', 'https://rules.dnv.com/docs/pdf/dnvpm/rulesship/2012-01/ts607.pdf'],
    ['IMCA – Network issues, not a thing of the past (four thrusters lost from DP after a data event)', I + 'dp/dp-incidents/network-issues-not-a-thing-of-the-past/'],
    ['IMCA DPE 02/25 – Printer compatibility (operator stations froze after a Windows upgrade)', I + 'dp/dp-incidents/dpe-0225-2-printer-compatibility/'],
    ['IMCA Safety Flash 02/13 – Serious DP diving incident (I/O bus jammed)', I + 'safety/safety-flashes/0213-serious-dp-diving-incident/'],
    ['IMCA DPE 02/21 – Computer error caused a DP incident', I + 'dp/dp-incidents/computer-error-caused-a-dp-incident/'],
    ['IMCA DPE 03/26 – The UPS and downs, and Watch what you are pressing', I + 'dp/dp-incidents/dpe-0326-the-ups-and-downs/'],
    ['DNV – Network storm testing, service description. Search only', 'https://cdn.veracity.com/digisales/myservices/cdn/content/marketplace/docs/Network%20Storm%20Testing.pdf'],
    ['IMCA M 259 – Guidelines for the management of DP system network storms. Named here as further reading; members’ document, only its public summary was read', 'https://www.imca-int.com/product/guidelines-for-the-management-of-dp-system-network-storms/']];

  // ---------- dual network ----------
  const F1 = () => { const D = ETO.D; const YA = 140, YB = 190, R = '#dc2626';
    const top = [[210, 'Operator st. 1', 'os'], [380, 'Operator st. 2', 'os'], [550, 'DP computer A', 'dc'], [720, 'DP computer B', 'dc']], bot = [[295, 'Thruster control', 'tc'], [465, 'Sensor I/O', 'io'], [635, 'Thruster control', 'tc']];
    let s = D.hs('na', D.w(`110,${YA} 800,${YA}`, 'a')) + D.hs('nb', D.w(`110,${YB} 800,${YB}`, 'b'));
    top.forEach(([x, n, k]) => { s += D.box(x - 72, 20, 144, 42, n, '', k) + D.w(`${x - 20},62 ${x - 20},${YA}`, 'a') + D.dot(x - 20, YA) + D.w(`${x + 20},62 ${x + 20},${YB}`, 'b') + D.dot(x + 20, YB); });
    bot.forEach(([x, n, k]) => { s += D.box(x - 72, 262, 144, 42, n, '', k) + D.w(`${x - 20},262 ${x - 20},${YB}`, 'b') + D.dot(x - 20, YB) + D.w(`${x + 20},262 ${x + 20},${YA}`, 'a') + D.dot(x + 20, YA); });
    s += D.box(20, YA - 18, 90, 36, 'Switch A', '', 'sa', 'a') + D.box(20, YB - 18, 90, 36, 'Switch B', '', 'sb', 'b');
    const red = (Y, up, dn) => `<path d="M110 ${Y}H800${top.map(([x]) => `M${x + up} 62V${Y}`).join('')}${bot.map(([x]) => `M${x + dn} 262V${Y}`).join('')}" fill="none" stroke="${R}" stroke-width="3.6"/>`;
    s += `<g data-v="x">` + `<path d="M99 ${YA - 27}l18 18M117 ${YA - 27}l-18 18" stroke="${R}" stroke-width="3.4" stroke-linecap="round"/>` + `</g><g data-v="sa">` + red(YA, -20, 20) + `</g><g data-v="sb">` + red(YB, 20, -20) + `<path d="M800 ${YA}V${YB}" stroke="${R}" stroke-width="3.6"/>` + D.dot(800, YA) + D.dot(800, YB) + D.t(826, 160, 'wrong', 'warn') + D.t(826, 176, 'link', 'warn') + `</g>`;
    [['n', 'both networks healthy', 'lb'], ['c2', 'everything still talks on network B', 'lb'], ['c3', 'network A flooded – B must stay clean', 'warn'], ['c4', 'one storm on both networks – the redundancy is gone', 'warn']].forEach(([v, t, c]) => { s += `<g data-v="${v}">` + D.t(465, 332, t, c) + `</g>`; });
    return ETO.fig({ id: 'dnw', title: 'Dual DP network – lost switch and network storm (typical)', w: 860, h: 342, minw: 720, svg: s, steps: [
      { t: 'Normal', d: 'Every station, computer and I/O unit is connected to both networks. Each network has its own switches, cables and supply.', live: ['a', 'b'], show: ['n'] },
      { t: 'Switch A lost', d: 'All traffic on A stops, but every unit still has B. The DP gives a network alarm. Position is held, but there is no spare network now.', live: ['b'], show: ['x', 'c2'] },
      { t: 'Storm on network A', d: 'A faulty card or a loop fills network A with useless messages. Network B is clean, so control goes on, if every connected computer can stand the flood on its A card. That is what a storm test proves.', live: ['b'], show: ['sa', 'c3'] },
      { t: 'A wrong link between A and B', d: 'Somebody has joined the two networks, for example with one patch cable or a laptop. Now the same storm floods both.', show: ['sa', 'sb', 'c4'] }], keys: {
      na: ['Network A', 'One of two separate networks. DNV: no single failure may affect both networks on DP 2 and DP 3.'], nb: ['Network B', 'The second network, on its own cables. On DP 3 it is also physically separated (DNV).'],
      sa: ['Switch A', 'Feed it from a supply of group A. A shared supply for both switches is a hidden common point.'], sb: ['Switch B', 'Feed it from group B.'],
      os: ['Operator station', 'The screen and keys of the DPO. It sends orders to the DP computers. If it freezes, the computers can still hold position.'], dc: ['DP computer', 'Does the calculation. One is online and one stands by.'],
      tc: ['Thruster control', 'Receives the command and sends back feedback and “DP ready”.'], io: ['Sensor I/O', 'Brings gyros, MRUs, wind and position references into the system.'] } }); };
  // ---------- UPS path ----------
  const F2 = () => { const D = ETO.D; const Y = 130;
    const cross = (x, y) => `<path d="M${x - 9} ${y - 9}l18 18M${x + 9} ${y - 9}l-18 18" stroke="#dc2626" stroke-width="3.4" stroke-linecap="round"/>`;
    let s = D.box(20, Y - 22, 96, 44, 'Board A', '', 'ba', 'm') + D.w(`116,${Y} 140,${Y}`, 'm') + D.dot(140, Y) + D.w(`140,${Y} 170,${Y}`, 'c') + D.box(170, Y - 22, 110, 44, 'Charger', 'AC → DC', 'ch', 'c') +
      D.w(`280,${Y} 315,${Y}`, 'c') + D.dot(315, Y) + D.w(`315,${Y} 350,${Y}`, 'd') + D.box(350, Y - 22, 110, 44, 'Inverter', 'DC → AC', 'iv', 'd') + D.w(`460,${Y} 500,${Y}`, 'd') +
      D.box(500, Y - 22, 100, 44, 'Static switch', '', 'ss', 'l') + D.w(`600,${Y} 640,${Y}`, 'l') + D.box(640, Y - 30, 200, 60, 'DP distribution 1', 'computer A · gyro 1 · DGNSS 1', 'd1', 'l') +
      D.w(`140,${Y} 140,56 550,56 550,${Y - 22}`, 'p') + D.t(345, 48, 'bypass – no battery behind it', 'bs') + D.w(`315,${Y} 315,196`, 'k') + D.box(260, 196, 110, 40, 'Battery', '', 'bt', 'k') +
      D.box(20, 272, 96, 40, 'Board B', '', 'bb', 'u') + D.w('116,292 350,292', 'u') + D.box(350, 272, 110, 40, 'UPS 2', '', 'u2', 'u') + D.w('460,292 640,292', 'u') + D.box(640, 262, 200, 60, 'DP distribution 2', 'computer B · gyro 2 · laser', 'd2', 'u');
    s += `<g data-v="v1">` + D.t(550, 226, 'load on inverter, battery charged', 'lb') + `</g><g data-v="v2">` + cross(114, Y - 24) + D.t(550, 226, 'on battery – the clock is running', 'warn') + `</g><g data-v="v3">` + D.t(550, 226, 'on bypass – the next dip drops the load', 'warn') + `</g><g data-v="v4">` + cross(836, Y - 30) + D.t(550, 226, 'group 1 dark – group 2 carries on', 'warn') + `</g>`;
    return ETO.fig({ id: 'dup', title: 'Power path of a DP UPS (typical, two groups)', w: 860, h: 336, minw: 720, svg: s, steps: [
      { t: 'Normal', d: 'Board A feeds the charger. The inverter feeds the DP equipment all the time, and the battery stays charged. Green = power flows here.', live: ['m', 'c', 'd', 'l', 'k', 'u'], show: ['v1'] },
      { t: 'Supply lost – on battery', d: 'Board A is dead. The battery feeds the inverter and the DP equipment notices nothing. The rules ask for at least 30 minutes.', live: ['k', 'd', 'l', 'u'], show: ['v2'] },
      { t: 'On bypass', d: 'The inverter has a fault, or somebody has switched to bypass. The load hangs directly on the board. It works until the first voltage dip. DNV asks for an alarm in the DP system in this state.', live: ['m', 'p', 'l', 'u'], show: ['v3'] },
      { t: 'UPS 1 dead', d: 'Everything on distribution 1 goes dark in the same second. Group 2 has its own UPS and its own board, so position is held.', live: ['u'], show: ['v4'] }], keys: {
      ba: ['Board A', 'The two UPSs must take their supply from different sides of the main switchboard on DP 2 and DP 3 (DNV).'], ch: ['Charger (rectifier)', 'Feeds the DC link and charges the battery.'], iv: ['Inverter', 'Makes clean AC for the load.'],
      ss: ['Static switch', 'Moves the load to bypass if the inverter fails or is overloaded.'], bt: ['Battery', 'At least 30 minutes at full load after the charger supply is lost (DNV, TL).'], d1: ['Distribution 1', 'Keep a list of every consumer, with its breaker number. This list is the first thing to read before any UPS work.'],
      bb: ['Board B', 'The other side of the main switchboard.'], u2: ['UPS 2', 'The same parts inside. Only the box is drawn here.'], d2: ['Distribution 2', 'The equipment of the other group.'] } }); };
  // ---------- who is in command ----------
  const F3 = () => { const D = ETO.D;
    const cross = (x, y) => `<path d="M${x - 9} ${y - 9}l18 18M${x + 9} ${y - 9}l-18 18" stroke="#dc2626" stroke-width="3.4" stroke-linecap="round"/>`;
    const row = (y, n, sub, k, p) => D.box(30, y, 230, 44, n, sub, k, p) + D.w(`260,${y + 22} 400,${y + 22}`, p);
    const s = row(16, 'DP computer A', 'main DP', 'ca', 'a') + row(72, 'DP computer B', 'main DP', 'cb', 'b') + row(136, 'Independent joystick', 'own supply', 'jo', 'j') + row(192, 'Manual thruster levers', 'one per thruster', 'le', 'm') +
      D.box(400, 16, 130, 220, 'Mode selection', 'who is in command', 'se') + D.w('530,126 640,126', 't') + D.box(640, 96, 180, 60, 'Thrusters', '', 'th', 'th') +
      `<rect x="16" y="258" width="258" height="70" rx="10" fill="none" stroke="var(--mut)" stroke-dasharray="6 4"/>` + D.box(30, 270, 230, 44, 'Back-up DP station', 'DP 3 · other fire zone', 'bu', 'c') + D.w('260,292 730,292 730,156', 'c') + D.t(495, 312, 'does not pass through the bridge selector', 'bs') +
      `<g data-v="v1">` + D.t(330, 86, 'ready', 'bs') + `</g><g data-v="v2">` + cross(240, 38) + `</g><g data-v="v3">` + cross(240, 38) + cross(240, 94) + `</g><g data-v="v4">` + cross(240, 38) + cross(240, 94) + cross(240, 158) + `</g><g data-v="v5">` + `<rect x="18" y="8" width="524" height="236" rx="12" fill="color-mix(in srgb,#dc2626 16%,transparent)" stroke="#dc2626" stroke-width="2.4"/>` + D.t(600, 40, 'bridge lost by fire', 'warn', 'start') + `</g>`;
    return ETO.fig({ id: 'dcc', title: 'Who controls the thrusters – change-over step by step', w: 860, h: 340, minw: 720, svg: s, steps: [
      { t: 'Computer A in command', d: 'Computer A is online. Computer B gets the same information, makes its own calculation and is ready.', live: ['a', 't', 'th'], show: ['v1'] },
      { t: 'Computer A fails', d: 'B takes over by itself, smoothly, and an alarm is given. The vessel is still on DP, but the next computer failure would end it.', live: ['b', 't', 'th'], show: ['v2'] },
      { t: 'The main DP is lost', d: 'The operator selects the independent joystick. One stick moves the vessel, with automatic heading. It does not hang on the DP system’s UPSs.', live: ['j', 't', 'th'], show: ['v3'] },
      { t: 'The joystick is lost too', d: 'Each thruster is steered by its own lever. DNV asks that manual control can always be selected after any single failure.', live: ['m', 't', 'th'], show: ['v4'] },
      { t: 'DP 3 – fire on the bridge', d: 'The back-up DP station is in another fire zone with its own computer, UPS, sensors and reference. It is switched in by hand and works even if the bridge selector has burned.', live: ['c', 'th'], show: ['v5'] }], keys: {
      ca: ['DP computer A', 'Online. It checks itself and stops or hands over on a critical failure (DNV).'], cb: ['DP computer B', 'Standby. It must not be possible to select a computer that is not ready (DNV).'],
      jo: ['Independent joystick', 'Its supply is independent of the DP control system’s UPSs, and any failure in it gives an alarm (TL, DNV).'], le: ['Manual levers', 'Their data link is separate from the DP system’s link (DNV).'],
      se: ['Mode selection', 'One switch, or one selector per thruster. Look here first when “the DP has lost the thrusters”.'], th: ['Thrusters', 'Follow whoever is in command.'], bu: ['Back-up DP station', 'A “hot” back-up: always updated and ready to hold position from the moment it takes command (DNV).'] } }); };
  // ---------- signal path ----------
  const F4 = () => { const D = ETO.D; const X = [20, 190, 360, 530, 700];
    const N = [['DP computer', 'command 45 %', 'dc'], ['Network A / B', '', 'nw'], ['I/O module', 'numbers → signals', 'io'], ['Thruster control', '', 'tc'], ['Drive & motor', '', 'dr']];
    let s = '';
    N.forEach(([n, b, k], i) => { s += D.box(X[i], 116, 130, 56, n, b, k); if (i < 4) s += D.pa(`${X[i] + 130},144 ${X[i] + 168},144`); });
    [170, 340, 510, 680].forEach((x, i) => { s += D.dot(x, 144) + D.w(`${x},144 ${x},104`) + D.hs('t' + (i + 1), `<circle cx="${x}" cy="90" r="14" fill="color-mix(in srgb,#f59e0b 30%,var(--card))" stroke="#d97706" stroke-width="2"/>` + D.t(x, 95, String(i + 1), 'bl')); });
    s += D.box(530, 14, 130, 40, 'Levers · joystick', '', 'lv') + D.pa('595,54 595,114');
    const fb = p => `<polyline class="ar dash" points="${p}" marker-end="url(#ah)"/>`;
    s += D.hs('fb', fb('765,172 765,226 625,226 625,174') + fb('565,172 565,226 455,226 455,174') + fb('395,172 395,226 285,226 285,174') + fb('225,172 225,226 85,226 85,174')) + D.t(430, 254, 'dashed = feedback and “DP ready” on the way back', 'bs');
    return ETO.fig({ id: 'dsp', title: 'Signal path of one thruster, with test points (tap a number)', w: 860, h: 268, minw: 720, svg: s, keys: {
      dc: ['DP computer', 'Sends the command and expects the feedback to follow. If they differ too much, it gives an alarm or drops the thruster.'], nw: ['Network A / B', 'Carries command and feedback. Both networks carry the same message.'], io: ['I/O module', 'Turns messages into signals, such as 4–20 mA, ±10 V or a relay contact. On newer systems this may be a direct data link to the drive.'],
      tc: ['Thruster control', 'Chooses who is in command, checks interlocks and gives “DP ready”.'], dr: ['Drive & motor', 'Or pitch hydraulics or azimuth steering. Its real speed, pitch or angle is measured and sent back.'], lv: ['Levers and joystick', 'A separate way in. If the thruster follows the lever but not the DP, everything to the right of test point 3 is good.'],
      t1: ['Test point 1 – at the DP computer', 'Read command and feedback on the DP screen. Is the thruster selected, and does the command change?'], t2: ['Test point 2 – network side of the I/O', 'Look at the network lamps and the I/O status page. Is only one unit silent, or a whole group?'],
      t3: ['Test point 3 – I/O output terminals', 'Measure the signal and compare it with the screen. Right here but wrong at the drive means a cable or a terminal.'], t4: ['Test point 4 – at the drive', 'Read the reference and the actual value on the drive panel. If they agree, look at the feedback path.'], fb: ['Feedback path', 'Real speed, pitch or angle, plus “ready” and “running”. A missing ready signal looks the same as a dead thruster.'] } }); };

  const S = [
    ['overview', '🧠', 'What the control system is', () =>
      `<p>The DP control system is the thinking part of DP: computers, screens, signal units, two networks and the supplies that keep them alive. The thrusters can be perfect, and position is still lost if this part stops.</p>` +
      `<p>🧊 See all of it together on a cut ship: ${A('dp2sys3d.html', 'DP 2 System 3D Model')}.</p>` +
      H('What each class has') + TB(['Item', 'DP 1', 'DP 2', 'DP 3'], [
        ['DP computer systems', '1', '2', '2 + 1 back-up in a separate compartment'],
        ['Joystick with automatic heading', 'Yes', 'Yes', 'Yes'],
        ['UPS', '1', '2', '2 + 1 in a separate compartment'],
        ['DP data network', '–', 'Redundant (' + DN + ')', 'Redundant and physically separated (' + DN + ')']]) +
      '<p>Computers, joystick and UPS from Türk Loydu’s Table 2.1.</p>' +
      H('Rules worth knowing') + L([
        'After any single failure, the computers must still hold position automatically on DP 2 and DP 3 (' + TL + ').',
        'Things the computers share, such as self-check routines, data transfer and plant interfaces, must not be able to stop more than one of them (' + TL + ').',
        'An alarm comes if any computer fails or is not ready (' + TL + ').',
        'The DP system must be isolated from other computer systems on board, and nothing unauthorised may be connected to it (' + TL + ').']) +
      `<p>Related guides: ${A('dpsystem.html', 'Dynamic Positioning – DP')}, ${A('dpsensors.html', 'DP Sensors &amp; Position Reference Systems')}, ${A('dppower.html', 'DP Power, Thrusters &amp; Redundancy')}, ${A('dpfmea.html', 'DP FMEA, Trials &amp; ASOG')}.</p>` + NOTE
    ],
    ['computers', '🖥️', 'Computers & operator stations', () =>
      `<p>Two different things, often mixed up. The <b>DP computer</b> (controller) calculates and commands. The <b>operator station</b> is only the window and the keyboard.</p>` +
      TB(['', 'DP computer', 'Operator station'], [
        ['Job', 'Reads sensors, calculates, commands the thrusters', 'Shows the picture, takes the DPO’s orders'],
        ['If one stops', 'The standby takes over', 'Use another station'],
        ['If all stop', 'Automatic DP is lost', 'The vessel may still hold position, but nobody can see or change anything'],
        ['Typical trouble', 'Power supply, I/O connection, corrupted data', 'Disk, fan, screen, operating system, frozen program']]) + F3() +
      H('How change-over must work (' + DN + ', older edition)') + L([
        'One system is online. The others wait and can take over automatically or by hand.',
        'A system that is not ready cannot be selected.',
        'The change must not disturb the thrust so much that position suffers.',
        'The systems compare thrust command, position and heading, and warn about unexpected differences.',
        'The panel shows which system is online and which are ready.']) +
      H('ETO points') + L([
        'A frozen screen is not the same as a lost DP. Look at another station and at the lamps on the computers before anybody restarts anything.',
        'Never restart the online computer to “refresh” it. Ask the DPO to change over first, and check that the standby is ready.',
        'Dust and heat stop more computers than age. Clean the filters and check the fans.']) + NOTE
    ],
    ['io', '🔌', 'I/O & thruster signals', () =>
      `<p>The I/O units connect the computers to the real world. One thruster needs a command out, and feedback, ready and running signals back.</p>` + F4() +
      H('What happens when I/O fails') + L([
        'Outputs normally go to a set safe value. In one IMCA case it was zero thrust on all thrusters, as designed, and the vessel drifted off.',
        'Inputs freeze or disappear. The DP then drops the sensor, reference or thruster.',
        'If one I/O unit can block a shared bus, it can take the good units with it. The FMEA must cover this.']) +
      H('Find the bad section') + TB(['What you see', 'Where to look'], [
        ['Follows the lever, not the DP', 'DP command, network, I/O output, selection'],
        ['Follows neither lever nor DP', 'Thruster control, drive, hydraulics, power'],
        ['Moves correctly, but the DP gives a feedback alarm', 'Feedback sensor, its supply, cable, I/O input, scaling'],
        ['Small steady difference between command and feedback', 'Calibration at zero and full scale'],
        ['Several signals of one cabinet gone', 'Its supply, fuse, bus connection or network card'],
        ['Values jump when a large motor starts', 'Screen connection, earthing, cable route']]) +
      `<p>Signals and loops in detail: ${A('indcomms.html', 'Industrial Communications')} and ${A('network.html', 'Networks &amp; Serial Links')}.</p>` + NOTE
    ],
    ['network', '🌐', 'Dual networks & network storms', () =>
      `<p>Two networks protect against a broken cable or switch. A <b>network storm</b> is different: nothing is broken, but one network is so full of messages that useful data cannot pass, and the computers may be kept busy just reading them.</p>` + F1() +
      H('What starts a storm') + L([
        'A loop: one patch cable that joins two ports, or two switches twice.',
        'A faulty network card that sends without stopping.',
        'A switch that restarts, or a ring that has to find a new path.',
        'A laptop, printer or new device that does not belong there.',
        'A wrong setting after a switch was replaced.']) +
      H('Rules (' + DN + ', older edition)') + L([
        'No single failure may affect the function of both networks on DP 2 and DP 3.',
        'The DP data link is separate from the link for manual thruster control. The joystick may share the manual link, but not the DP link.',
        'Cables of the two networks are kept as far apart as possible on DP 2, and physically separated on DP 3.']) +
      H('Storm tests') + L([
        'A storm test sends heavy traffic into one network and watches whether the other network and the connected units carry on. IMCA has a guideline for it, M 259.',
        'DNV describes a test on a triple DP 3 system where a storm took the satellite, acoustic, gyro and motion signals and position was lost (' + SO + ').',
        'This is specialist work in a safe place, with a plan and the maker. <b>Never try it by yourself.</b>']) +
      H('Daily habits') + L([
        'Know which switch belongs to A and which to B. Use different cable colours if you can.',
        'Note the normal picture of the lamps. In a storm, all lamps flash quickly together.',
        'Read the switch counters or the network status page weekly. Rising errors on one port show a bad cable early.',
        'Keep spare ports closed or blocked, and label every cable at both ends.']) + NOTE
    ],
    ['ups', '🔋', 'UPS & 24 V supplies', () =>
      F2() + H('Rules') + TB(['Rule', 'Source'], [
        ['At least one UPS for DP 1, two for DP 2 and three for DP 3', 'TL, DNV'],
        ['Battery for 30 minutes after the supply is lost, at full load', 'DNV. TL also asks for 30 minutes'],
        ['Alarm in the DP system when the charger supply is lost <b>and</b> when the UPS is on bypass', 'DNV'],
        ['The two main UPSs are supplied from different sides of the main switchboard', 'DNV, and TL (“different power systems”)'],
        ['The joystick’s supply does not come from the DP UPSs', 'TL, DNV'],
        ['No power failure may take more than one computer system with its equipment', 'TL']]) +
      H('24 V DC') + L([
        'Many controllers, switches and I/O units run on 24 V from small power supplies. These follow the same split as the UPSs.',
        'Double power supplies with diodes are good, but one failed unit gives no sign unless its alarm contact is connected. Check both outputs, one at a time.',
        'A back-up 24 V feed from the other group is a common point. See the power guide.']) +
      H('Before any UPS work or mode change') + L([
        'Read the consumer list. Tell the bridge, name the equipment that could go dark, and check the ASOG.',
        'Best time: vessel off DP and clear of any asset.',
        'Check the battery first. If it cannot carry the load, a changeover may drop it.',
        'ECO mode, bypass, firmware and battery replacement are all changes, even if the maker calls them routine.']) +
      `<p>UPS types, bypass, battery care and tests: ${A('upsguide.html', 'Battery &amp; UPS Systems')}.</p>` + NOTE
    ],
    ['backup', '🕹️', 'Joystick, levers & DP 3 back-up', () =>
      TB(['Fallback', 'What it must do', 'How to prove it'], [
        ['Independent joystick', 'Move the vessel with one stick and automatic heading. Own supply. On failure, the thrust freezes or goes to zero, with an alarm (' + DN + ')', 'With the DP UPSs isolated as the test programme says, does it still work?'],
        ['Manual levers', 'Control each thruster, whatever has failed in the DP', 'Take each thruster by lever and give it back'],
        ['DP 3 back-up station', 'Hold position alone, with its own computer, UPS, sensors and at least one reference, from another fire zone', 'Take command there and hold position, without help from the main DP']]) +
      H('Traps') + L([
        'The joystick is often forgotten in daily checks because nobody uses it. Its own heading input may come from one gyro only. Know which.',
        'A thruster in “back-up” or “local” is not available to the joystick either, on some systems. In a real event only the levers were left.',
        'The change to the DP 3 back-up station is made by hand. The person who does it must know the way there and the procedure.',
        'After an upgrade, test the back-up station too. It often runs the same software.']) + NOTE
    ],
    ['software', '💾', 'Software, back-ups & changes', () =>
      `<p>Two identical computers with the same new fault are not redundant. Software is a common point.</p>` +
      H('Keep on board') + L([
        'A list of software versions: DP computers, operator stations, switches, thruster control and drives.',
        'Back-ups of the configuration and offsets, with dates, on two different media, one ashore. <b>Test</b> that a back-up can be read.',
        'Licence keys, installation media and the restore procedure.',
        'The maker’s service bulletins, with a note of what was done.']) +
      H('Doing an update') + L([
        'Use management of change. Ask class and the FMEA provider what must be tested again.',
        'Not on DP, and never both redundant units in one go. Update one, test it, and run it before the other.',
        'Test more than the DP picture: alarms, printing, change-over, back-up station, status lights, data to other systems. IMCA’s printer case shows why.',
        'Check a maker’s USB stick or laptop for malware first, and remove remote access after the work.',
        'Record versions, take new back-ups and update the FMEA.']) +
      `<p>See ${A('cyber.html', 'Cyber &amp; OT Security')} and ${A('handover.html', 'Handover &amp; Documentation')}.</p>` + NOTE
    ],
    ['work', '🛠️', 'Checks & replacing a unit', () =>
      TB(['When', 'Check'], [
        ['Daily', 'DP alarm list. Both computers ready. Both networks healthy. UPS: load, battery state, no bypass, no alarm'],
        ['Weekly', 'Cabinet temperature, fans, filters, lamps on power supplies and switches. Joystick ready. Back-up station status on DP 3'],
        ['Monthly', 'Network error counters, UPS battery readings, spare parts list, change of the online computer as agreed with the DPO'],
        ['Yearly', 'UPS discharge test, failure of each computer, network and supply in the annual trials, terminal tightness, earthing of cabinets and screens, back-up restore check']]) +
      H('Replacing a card, power supply or switch') + L([
        'Agree with the DPO and chief engineer. Check the ASOG. Off DP and clear of any asset if the job allows no other choice.',
        'Confirm which group the unit belongs to, and that the <b>other</b> group is healthy. If it is not, stop.',
        'Compare the spare: part number, revision, firmware, jumpers, address. Use an earthed wrist strap.',
        'Take photos of cables and switches. Mark every plug.',
        'A managed switch needs its settings loaded <b>before</b> it is connected. A new switch with factory settings can create the loop that you wanted to avoid.',
        'Replace, power up, and watch the start and the alarms.',
        'Test the unit, then test the redundancy: fail the other side on purpose, when the vessel is safe.',
        'Log it. Order the next spare.']) + NOTE
    ],
    ['trouble', '🧰', 'Fault finding', () =>
      `<p>First question every time: <b>is the vessel holding position, and who is in command?</b> Then look for the common point.</p>` + TB(['Symptom', 'Likely cause', 'First checks'], [
        ['One operator station frozen', 'Program, disk, driver, print job', 'Use another station. Is the online computer still working? Restart the frozen one only after the DPO agrees'],
        ['Several stations freeze one after another', 'The same action or software fault in all', '<b>Stop repeating the action.</b> What was pressed just before? What was changed lately?'],
        ['All thrusters lose “DP ready”', 'Mode button, thruster network, common supply', 'Mode selection first, then network, then supplies. Take the levers meanwhile'],
        ['Standby computer “not ready”', 'Sensor or I/O difference, failed self-test, supply', 'Read its status page. Do not force a change-over'],
        ['Alarm on network A only', 'Switch, cable, port or supply on A', 'Lamps, switch supply, error counters. Leave B alone'],
        ['Alarms on A and B together', 'Storm, wrong link, common supply', 'What was connected lately? Remove it. Call the maker'],
        ['Many I/O signals lost together', 'I/O bus, cabinet supply, fuse', 'Loose fuse holders and plugs, supply voltage, earth connection'],
        ['UPS alarm that keeps coming back', 'Weak battery, overload, fan', 'Treat it as real. Battery test and load reading, at a safe time'],
        ['Time or data wrong on some stations', 'Lost time signal, station on one network only', 'Compare the stations, check both network plugs']]) +
      H('What to save before a restart') + L(['Alarm and event list of all stations, with the time difference between clocks.', 'Photos of screens, lamps and switch positions.', 'DP data log and trend files. Some are overwritten within hours.', 'A note of who did what, and when.']) + NOTE
    ],
    ['events', '📚', 'Real events', () =>
      `<p>From IMCA’s published bulletins and safety flashes. The vessels are not named.</p>` +
      H('Four thrusters lost from DP, with divers in the water') + L([
        'A class 3 vessel had two divers down, 93 m from a platform. A data event in the <b>thruster control network</b> built up traffic, and all four thrusters lost “DP ready” one after another, following the network ring.',
        'They moved to back-up control: no DP and no joystick, only levers. The vessel drifted 10 m towards the platform in 4 minutes. The divers were recovered safely.',
        'Why: when managed switches restart, or a fibre ring finds a new path, traffic stops for a time. That was longer than the watchdog’s limit.',
        'The maker added a simple unmanaged switch at the lowest level, so that the watchdog signal no longer depends on the large network.']) +
      H('The I/O bus that jammed') + L([
        'During diving at 90 m, a fault in I/O modules of one of three DP cabinets blocked the shared I/O bus. All sensor and reference signals were lost, and the thruster commands went to zero, as designed.',
        'The vessel drifted 240 m. One diver’s umbilical parted. He was later rescued unconscious by the other diver, and recovered.',
        'The Master and Chief Officer took the thrusters by hand. The Chief Engineer, engineers and <b>ETO</b> confirmed that the fault was in the DP control, not in the thrusters. The DP was restored by switching its power off and on.',
        'Found in the cabinet: loose fuse connections, current in the earth connection, an inner cable screen not connected to instrument earth, and a cabinet not earthed to the hull. No definite cause was found for the jam.',
        '<b>For the ETO:</b> fuse holders, screens and cabinet earthing in DP cabinets are not small jobs.']) +
      H('Stopped by a printer') + L([
        'On a class 3 drillship, a routine DP alert lamp test froze station 1. Station 2 froze when it was asked to take command, and station 5 when the alarm list was opened.',
        'The cause: each change of alert status, and each change to the back-up computer, printed a report. After an upgrade to Windows 10, the old printer driver froze the station.',
        'The printers and drivers were removed from the four stations, and new ones were installed and tested.',
        '<b>Lesson:</b> test everything after an update that is common to redundant equipment.']) +
      H('Bad data from a menu') + L([
        'A DP computer was upset by invalid data from the position and heading change menu of an operator station. The maker could not repeat the fault, and added a check for such data.',
        '<b>Lesson:</b> one screen can disturb the computer behind it. Save the logs. Without them there is nothing to investigate.']) +
      `<p>Two more, a UPS mode change that restarted two gyros and a wrong button beside “alarm acknowledge”, are in ${A('dpsensors.html', 'DP Sensors &amp; Position Reference Systems')} and ${A('dppower.html', 'DP Power, Thrusters &amp; Redundancy')}.</p>` + NOTE
    ],
    ['sources', '🔗', 'Sources', () => sourceList(SRC) + NOTE]
  ];
  ETO.page({
    title: 'DP Control System, Networks & UPS (Guide)', icon: '🧠', accent: '#4f46e5',
    subtitle: 'The thinking part of DP: computers and operator stations, I/O and thruster signals, dual networks and network storms, UPS and 24 V, joystick and back-up station, software, replacing a unit, fault finding and real events.',
    refs: ['Türk Loydu Ch. 22 (DP)', 'DNV Pt.6 Ch.7 (2012 edition)', 'IMCA DP event bulletins', 'IMCA M 259'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
