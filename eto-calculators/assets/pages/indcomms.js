(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const KV = rows => `<table class="rt"><tbody>${rows.map(r => `<tr><td><b>${esc(r[0])}</b></td><td><span class="kb">${esc(r[1])}</span></td></tr>`).join('')}</tbody></table>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  // protocol section: intro, key facts, what the ETO must know, common faults & checks
  const P = (intro, facts, know, faults, fig = '') => `<p>${intro}</p>` + H('Key facts') + KV(facts) + fig + H('What the ETO must know') + L(know) + H('Common faults & checks') + L(faults);

  const NF1 = () => { const D = ETO.D; const dv = [[95, 'Master', 'PLC / PMS', 'ms'], [330, 'Slave 1', 'address 1', 's1'], [540, 'Slave 2', 'address 2', 's2'], [760, 'Slave 3', 'address 3', 's3']];
const term = x => D.w(`${x},100 ${x},106`) + D.w(`${x},134 ${x},140`) + D.res(x, 106, 134, 'rt');
return ETO.fig({ id: 'irs', title: 'RS-485 multidrop – a daisy chain terminated at both ends', w: 860, h: 330, minw: 680,
  svg: D.hs('pa', `<line x1="40" y1="100" x2="820" y2="100" stroke="#2563eb" stroke-width="2.6"/><line x1="40" y1="140" x2="820" y2="140" stroke="#d97706" stroke-width="2.6"/><rect class="hit" x="40" y="92" width="780" height="56"/>`) +
    D.hs('cm', `<line x1="60" y1="172" x2="800" y2="172" stroke="currentColor" stroke-width="1.6" stroke-dasharray="2 4"/>`) +
    D.t(150, 94, 'A', 'lb') + D.t(150, 134, 'B', 'lb') + D.t(180, 166, '0 V common', 'bs', 'start') +
    term(40) + term(820) + D.t(40, 88, '120 Ω', 'bs') + D.t(820, 88, '120 Ω', 'bs') +
    dv.map(d => { const x = d[0]; return D.w(`${x - 12},100 ${x - 12},210`) + D.w(`${x},140 ${x},210`) + D.w(`${x + 12},172 ${x + 12},210`) + D.dot(x - 12, 100) + D.dot(x, 140) + D.dot(x + 12, 172) + D.box(x - 75, 210, 150, 50, d[1], d[2], d[3], '', d[3] === 'ms' ? 'grn' : ''); }).join('') +
    D.box(580, 20, 170, 44, 'Star / long stub', 'avoid', 'bad', '', 'red') + `<polyline class="fp" points="659,64 659,100" fill="none" stroke-width="2"/><polyline class="fp" points="671,64 671,140" fill="none" stroke-width="2"/>` + D.dot(659, 100) + D.dot(671, 140) + D.t(682, 86, '✕', 'warn', 'start') +
    D.hs('scr', `<rect x="56" y="88" width="748" height="64" rx="10" fill="none" stroke="currentColor" stroke-dasharray="3 5" opacity=".55"/>`) + D.t(250, 84, 'screen – earth per maker / class', 'bs', 'start') +
    D.t(20, 296, 'Power OFF, measure A–B: ≈ 60 Ω = two terminators · 120 Ω = one missing · ≈ 40 Ω = three fitted', 'bs', 'start') +
    D.t(20, 316, 'Power ON, idle: differential voltage > 200 mV = biasing present', 'bs', 'start'),
  keys: {
    pa: ['Differential pair A / B', 'One twisted pair, daisy-chained from device to device. Wire A / B consistently – makers label A and B (or D− / D+) differently; if nothing works, swap the pair at one device.'],
    scr: ['Cable screen', 'Shielded twisted-pair cable. Terminate the screen with 360° glands; where and how it is earthed follows the maker / class – one end or both is not a free choice.'],
    cm: ['Signal common (0 V)', 'Connect the reference / common wire as well as the screen – a floating common causes errors and damaged ports.'],
    rt: ['Termination 120 Ω', 'One at each end of the line only. Check with a resistance measurement, power off.'],
    ms: ['Master', 'Polls the slaves in turn. Biasing (fail-safe) is commonly at the master – maker.'],
    s1: ['Slave 1', 'Same baud rate, data bits, parity and stop bits as all others; unique address.'],
    s2: ['Slave 2', 'Duplicate addresses cause collisions and errors.'],
    s3: ['Slave 3', 'Last device – the end of the chain carries the second terminator.'],
    bad: ['No stars or long stubs', 'RS-485 must be a daisy chain – stars and long stubs cause reflections and errors.'] } }); };
  const NF2 = () => { const D = ETO.D; const cells = (y, c, v) => `<g data-v="${v}">` + c.reduce((o, k) => { const x = o.x; o.s += `<rect x="${x}" y="${y}" width="${k[2]}" height="40" rx="4" style="fill:color-mix(in srgb,${k[3]} 14%,var(--card));stroke:${k[3]}"/>` + D.t(x + k[2] / 2, y + 17, k[0], 'lb') + D.t(x + k[2] / 2, y + 33, k[1], 'bs'); o.x += k[2] + 4; return o; }, { x: 210, s: '' }).s + `</g>`;
const A = '#2563eb', Fn = '#16a34a', Dt = '#d97706', C = '#64748b';
return ETO.fig({ id: 'imb', title: 'Modbus RTU – the master polls, one slave answers', w: 860, h: 340, minw: 680,
  svg: D.box(20, 40, 150, 56, 'Master', 'PMS / PLC', 'ms', '', 'grn') + D.w('170,68 840,68') +
    [[305, 'Slave 1', 's1'], [505, 'Slave 2', 's2'], [705, 'Slave 3', 's3']].map(s => D.w(`${s[0]},68 ${s[0]},130`) + D.dot(s[0], 68) + D.box(s[0] - 75, 130, 150, 50, s[1], 'address ' + s[1].slice(-1), s[2])).join('') +
    `<g data-v="rq"><polyline class="ar c3" points="170,56 515,56 515,128" marker-end="url(#ah)"/>` + D.t(305, 198, 'ignores – not its address', 'bs') + D.t(705, 198, 'ignores', 'bs') + `</g>` +
    `<g data-v="rs"><polyline class="ar c1" points="495,128 495,80 172,80" marker-end="url(#ah)"/></g>` +
    `<g data-v="n"><polyline class="ar c3" points="170,56 715,56 715,128" marker-end="url(#ah)"/>` + D.t(420, 44, 'silent interval (3.5 characters) between frames', 'bs') + `</g>` +
    `<g data-v="to">` + D.t(705, 198, 'no reply', 'warn') + D.t(95, 116, 'time-out → retry → alarm', 'warn') + `</g>` +
    `<g data-v="rq n">` + D.t(200, 264, 'Request', 'lb', 'end') + `</g><g data-v="rs">` + D.t(200, 264, 'Response', 'lb', 'end') + `</g>` +
    cells(240, [['Address', '02', 90, A], ['Function', '03 read', 110, Fn], ['Data', 'start · quantity', 240, Dt], ['CRC', '2 bytes', 90, C]], 'rq') +
    cells(240, [['Address', '03', 90, A], ['Function', '03 read', 110, Fn], ['Data', 'start · quantity', 240, Dt], ['CRC', '2 bytes', 90, C]], 'n') +
    cells(240, [['Address', '02', 90, A], ['Function', '03', 110, Fn], ['Data', 'byte count · values', 240, Dt], ['CRC', '2 bytes', 90, C]], 'rs') +
    D.t(20, 322, 'Function 03 = read holding registers · CRC-16 checks the whole frame', 'bs', 'start'),
  steps: [
    { t: 'Request', d: 'The master sends a frame to one slave address: function code, data (e.g. start register and quantity) and CRC-16. All slaves hear it; only the addressed one acts.', show: ['rq'] },
    { t: 'Response', d: 'The addressed slave answers with its address, the function code, the data and a CRC. A wrong register gives an exception reply instead (e.g. 02 – register not implemented).', show: ['rs'] },
    { t: 'Next poll', d: 'After a silent interval of 3.5 characters the master polls the next slave.', show: ['n'] },
    { t: 'No reply', d: 'No response within the time-out: wrong address, baud / parity, A/B swapped, missing termination or slave not powered. The master retries and raises a communication alarm.', show: ['n', 'to'] }],
  keys: {
    ms: ['Master (client)', 'Only the master starts a transaction. Two masters on one RTU line cause CRC errors.'],
    s1: ['Slave 1', 'Address 1–247; 0 is broadcast.'], s2: ['Slave 2', 'Answers only frames with its own address.'], s3: ['Slave 3', 'Each slave needs a unique address.'] } }); };
  const NF3 = () => { const D = ETO.D; const term = x => D.w(`${x},90 ${x},94`) + D.w(`${x},116 ${x},120`) + D.res(x, 94, 116, 'rt');
const Y = v => 330 - v * 30, seg = [[80, 180, 0], [180, 260, 1], [260, 340, 0], [340, 420, 1], [420, 500, 0]];
const hP = seg.map(s => `${s[0]},${Y(s[2] ? 3.5 : 2.5)} ${s[1]},${Y(s[2] ? 3.5 : 2.5)}`).join(' '), lP = seg.map(s => `${s[0]},${Y(s[2] ? 1.5 : 2.5)} ${s[1]},${Y(s[2] ? 1.5 : 2.5)}`).join(' ');
return ETO.fig({ id: 'icn', title: 'CAN bus – terminated backbone and signal levels', w: 860, h: 350, minw: 680,
  svg: D.hs('bus', `<line x1="60" y1="90" x2="800" y2="90" stroke="#2563eb" stroke-width="2.6"/><line x1="60" y1="120" x2="800" y2="120" stroke="#d97706" stroke-width="2.6"/><rect class="hit" x="60" y="82" width="740" height="46"/>`) +
    D.t(90, 84, 'CAN_H', 'lb', 'start') + D.t(90, 114, 'CAN_L', 'lb', 'start') + D.hs('gnd', `<line x1="80" y1="140" x2="780" y2="140" stroke="currentColor" stroke-width="1.8" stroke-dasharray="2 4"/>`) + D.t(780, 136, 'CAN_GND', 'bs', 'end') + term(60) + term(800) + D.t(60, 74, '120 Ω', 'bs') + D.t(800, 74, '120 Ω', 'bs') +
    [[240, 'Engine ECU', 'J1939', 'n1'], [400, 'Drive', 'CANopen', 'n2'], [560, 'Battery system', '', 'n3'], [700, 'Sensor', '', 'n4']].map(n => D.w(`${n[0] - 6},90 ${n[0] - 6},150`) + D.w(`${n[0] + 6},120 ${n[0] + 6},150`) + D.w(`${n[0] + 18},140 ${n[0] + 18},150`) + D.dot(n[0] - 6, 90) + D.dot(n[0] + 6, 120) + D.dot(n[0] + 18, 140) + D.box(n[0] - 60, 150, 120, 44, n[1], n[2], n[3])).join('') +
    D.t(130, 214, 'recessive', 'bs') + D.t(220, 214, 'dominant', 'bs') +
    D.hs('lv', `<path class="ax" d="M80 220V330H500"/><polyline points="${hP}" fill="none" stroke="#2563eb" stroke-width="2.6"/><polyline points="${lP}" fill="none" stroke="#d97706" stroke-width="2.6"/><rect class="hit" x="80" y="220" width="420" height="110"/>`) +
    D.t(74, Y(3.5) + 4, '3.5 V', 'bs', 'end') + D.t(74, Y(2.5) + 4, '2.5 V', 'bs', 'end') + D.t(74, Y(1.5) + 4, '1.5 V', 'bs', 'end') +
    D.t(540, 250, 'Power OFF: CAN_H – CAN_L ≈ 60 Ω', 'lb', 'start') + D.t(540, 274, 'Power ON, idle: both ≈ 2.5 V', 'lb', 'start') + D.t(540, 298, 'Keep drop cables short', 'lb', 'start'),
  keys: {
    gnd: ['CAN_GND', 'Signal ground conductor carried with the pair to every node.'],
    bus: ['CAN_H / CAN_L', 'Differential pair plus ground (CAN_GND), twisted shielded 120 Ω cable (ISO 11898).'],
    rt: ['Termination 120 Ω', 'At both ends of the backbone only. Missing or extra terminators cause error frames and bus-off.'],
    n1: ['Engine ECU (J1939)', 'Most modern diesel engines. Fault codes: SPN = the parameter, FMI = the failure type – look them up in the engine maker’s list.'],
    n2: ['Drive (CANopen)', 'Each node needs a unique node ID and the same bit rate.'],
    n3: ['Battery system', 'Example of a CAN node on board.'], n4: ['Sensor', 'Keep the drop (stub) short – a few metres maximum at 250 kbit/s, less at higher speeds.'],
    lv: ['Signal levels', 'Recessive (idle): CAN_H and CAN_L both ≈ 2.5 V. Dominant: CAN_H ≈ 3.5 V, CAN_L ≈ 1.5 V.'] } }); };
  const NF4 = () => { const D = ETO.D; const ls = [['Radar', 30], ['ECDIS', 95], ['AIS', 160], ['VDR', 225]];
const outs = [[115, 420, 54], [135, 440, 119], [160, 440, 184], [180, 420, 249]];
return ETO.fig({ id: 'inm', title: 'NMEA 0183 – one talker, several listeners', w: 860, h: 300, minw: 680,
  svg: D.box(20, 120, 160, 56, 'Talker', 'e.g. gyro (HE)', 'tk', '', 'grn') + D.w('180,148 240,148') +
    D.box(240, 100, 150, 96, 'NMEA buffer', 'distribution unit', 'buf') +
    outs.map(o => D.w(`390,${o[0]} ${o[1]},${o[0]} ${o[1]},${o[2]} 470,${o[2]}`)).join('') +
    ls.map(l => D.box(470, l[1], 170, 48, l[0], 'listener · opto-isolated', 'l' + l[1])).join('') +
    D.box(20, 230, 160, 48, 'Second talker', 'never on the same line', 'bad', '', 'red') + `<polyline class="fp" points="180,254 210,254 210,150" fill="none" stroke-width="2"/>` + D.t(218, 210, '✕', 'warn', 'start') +
    D.t(315, 220, 'RS-422 · 4800 Bd', 'bs') + D.t(315, 236, '(38 400 Bd high-speed)', 'bs') +
    D.hs('snt', `<rect x="660" y="30" width="180" height="150" rx="9" style="fill:var(--card);stroke:var(--line-2)"/>`) + D.t(750, 56, '$HEHDT,x.x,T*hh', 'lb') +
    D.t(672, 82, '$ = start · HE = talker', 'bs', 'start') + D.t(672, 100, 'HDT = sentence type', 'bs', 'start') + D.t(672, 118, 'fields comma-separated', 'bs', 'start') + D.t(672, 136, '*hh = checksum', 'bs', 'start') + D.t(672, 154, 'max 82 characters', 'bs', 'start'),
  keys: {
    tk: ['Talker', 'One talker output (RS-422 levels). Talker A / B (+ / −) to listener A / B. If its output is disabled in its menu, nothing arrives.'],
    buf: ['NMEA buffer / distribution unit', 'Use one when a talker must feed many listeners – an overloaded talker output gives checksum errors.'],
    l30: ['Listener – radar', 'Opto-isolated input. Heading from the gyro to radar, ECDIS and AIS is safety-critical – monitor sensor alarms after any change.'],
    l95: ['Listener – ECDIS', 'Baud rate must match on both sides – 4800 vs 38 400 is a frequent mistake after equipment replacement.'],
    l160: ['Listener – AIS', 'High-speed (IEC 61162-2, 38 400 Bd) inputs are common.'],
    l225: ['Listener – VDR', 'Records the data stream.'],
    bad: ['Never two talkers together', 'Two talker outputs on one line fight each other – use a separate input or a multiplexer.'],
    snt: ['Sentence format', 'ASCII, “$” or “!” start, comma-separated fields, “*hh” checksum, max 82 characters. Decode sentences on the Networks & Serial Links page.'] } }); };
  const NF5 = () => { const D = ETO.D; const tm = x => D.hs('tm', `<rect x="${x}" y="106" width="36" height="28" rx="5" class="sym"/>`) + D.t(x + 18, 150, '120 Ω', 'bs');
return ETO.fig({ id: 'in2', title: 'NMEA 2000 – backbone, drops, terminators and power', w: 860, h: 300, minw: 680,
  svg: D.hs('bb', `<line x1="60" y1="120" x2="800" y2="120" stroke="var(--accent)" stroke-width="6" stroke-linecap="round"/><rect class="hit" x="60" y="111" width="740" height="18"/>`) + D.t(100, 112, 'backbone', 'bs', 'start') +
    tm(24) + tm(800) +
    D.box(340, 20, 150, 48, '12 V supply', 'power tap', 'pw', '', 'alt') + D.w('415,68 415,120') + D.dot(415, 120) +
    [[170, 'GNSS', 'n1'], [320, 'Display', 'n2'], [530, 'Engine gateway', 'n3'], [680, 'Tank sensor', 'n4']].map(n => D.hs('dr', `<line x1="${n[0]}" y1="120" x2="${n[0]}" y2="180" stroke="currentColor" stroke-width="2.6"/>`) + D.dot(n[0], 120) + D.box(n[0] - 65, 180, 130, 44, n[1], '', n[2])).join('') +
    D.t(176, 156, 'drop', 'bs', 'start') +
    D.t(20, 258, 'Backbone ≤ 200 m (Mid) / 100 m (Micro / Light) · drop ≤ 6 m · total drops ≤ 78 m · max 50 nodes · 250 kbit/s', 'bs', 'start') +
    D.t(20, 278, 'Power OFF: CAN_H – CAN_L ≈ 60 Ω · check network voltage at the furthest device', 'bs', 'start'),
  keys: {
    bb: ['Backbone', 'CAN at 250 kbit/s with Micro-C / Mini-C connectors. Length limits depend on the cable type.'],
    tm: ['Terminator 120 Ω', 'One at each end of the backbone only.'],
    pw: ['Network power', '12 V network power (9–16 V). Power the backbone near the middle for long networks to limit voltage drop; one power point unless designed otherwise.'],
    dr: ['Drop cable', 'Each drop ≤ 6 m; total drops ≤ 78 m.'],
    n1: ['GNSS', 'Example device. Each device draws network power – Load Equivalency Number (LEN).'], n2: ['Display', 'Example device.'],
    n3: ['Engine gateway', 'Gateways convert NMEA 0183 ↔ 2000 or engine data – check which sentences / PGNs are translated.'], n4: ['Tank sensor', 'Devices dropping off: low voltage at the far end, too many LEN, missing terminator.'] } }); };
  const NF6 = () => { const D = ETO.D; const sine = (x0, x1, per, y, a) => { let p = `M${x0} ${y}`; for (let x = x0; x <= x1; x += 2) p += `L${x} ${(y - a * Math.sin((x - x0) / per * 2 * Math.PI)).toFixed(1)}`; return p; };
return ETO.fig({ id: 'iht', title: 'HART on a 4–20 mA loop', w: 860, h: 350, minw: 680,
  svg: D.box(20, 40, 150, 56, 'Loop supply', 'control system input', 'ls', '', 'alt') +
    D.w('170,55 600,55') + D.box(600, 30, 180, 100, 'Transmitter', '4–20 mA + HART', 'tx') +
    D.w('600,115 380,115 380,125') + D.res(380, 125, 175, 'rl') + D.t(366, 155, '250 Ω', 'lb', 'end') + D.w('380,175 380,185 95,185 95,96') +
    `<polyline class="w dsh" points="470,170 440,170 440,115"/><polyline class="w dsh" points="470,196 360,196 360,185"/>` + D.dot(440, 115) + D.dot(360, 185) +
    D.box(470, 150, 170, 56, 'HART communicator', 'clips across the loop', 'hc', '', 'grn') +
    D.hs('fsk', `<line x1="80" y1="290" x2="500" y2="290" stroke="currentColor" stroke-dasharray="4 4" opacity=".5"/><path d="${sine(80, 280, 50, 290, 16)}" fill="none" stroke="#16a34a" stroke-width="2.4"/><path d="${sine(280, 500, 27.3, 290, 16)}" fill="none" stroke="#2563eb" stroke-width="2.4"/><rect class="hit" x="80" y="266" width="420" height="48"/>`) +
    D.t(180, 260, '1200 Hz = “1”', 'lb') + D.t(390, 260, '2200 Hz = “0”', 'lb') + D.t(80, 336, '±0.5 mA on the loop current – the analogue value is not disturbed', 'bs', 'start') +
    D.t(560, 280, 'Loop resistance ≥ ≈ 230 Ω', 'lb', 'start') + D.t(560, 300, '(250 Ω typical) for HART', 'bs', 'start'),
  keys: {
    ls: ['Loop supply', 'Powers the 2-wire loop; the control system reads the 4–20 mA value.'],
    tx: ['Transmitter', 'Sends the analogue 4–20 mA value; HART adds configuration, diagnostics and extra variables. Check NAMUR NE43 failure currents (≤ 3.6 / ≥ 21 mA) as the control system requires.'],
    rl: ['Loop resistor', 'Minimum ≈ 230 Ω (250 Ω typical) for HART communication – too low gives “no device found”.'],
    hc: ['HART communicator / modem', 'Connected anywhere across the loop resistor or the device terminals – it does not interrupt the 4–20 mA. Needs the device DD / DTM files.'],
    fsk: ['FSK signal', 'Frequency-shift keying superimposed on the loop: 1200 Hz = 1, 2200 Hz = 0, ±0.5 mA, 1200 bit/s. Averages to zero, so the analogue value is not disturbed. Barriers / isolators in IS loops must be HART-transparent.'] } }); };
  const S = [
    ['basics', '📘', 'Fundamentals', () =>
      `<p>Industrial communication links controllers (PLC, IAS, PMS, DP), field devices (sensors, drives, protection relays) and HMIs. Understanding the <b>physical layer</b> (wires and signals) solves most faults on board; the <b>protocol</b> decides how data is packed and exchanged.</p>` +
      H('Layers in practice (simplified OSI)') + TB(['Layer', 'Question it answers', 'Examples'], [['Physical', 'Which wires, voltages, connectors, cable length?', 'RS-232, RS-485, CAN, Ethernet copper / fibre, 4–20 mA'], ['Data link', 'How are frames framed, addressed and checked?', 'CRC, MAC address, CAN identifier'], ['Network / transport', 'How is data routed between networks?', 'IP, TCP, UDP'], ['Application', 'What do the data mean?', 'Modbus registers, PROFINET I/O, NMEA sentences, CIP objects']]) +
      H('Key concepts') + L(['<b>Serial vs fieldbus vs industrial Ethernet</b>: point-to-point serial lines (RS-232) → multidrop fieldbuses (RS-485, CAN, PROFIBUS) → switched Ethernet (Modbus TCP, PROFINET, EtherNet/IP).', '<b>Master / slave (client / server)</b>: one master polls each slave in turn (Modbus, PROFIBUS DP). <b>Producer / consumer</b>: devices publish data that anyone can use (CAN, EtherNet/IP implicit, GOOSE).', '<b>Half vs full duplex</b>: 2-wire RS-485 talks one way at a time; RS-422 and switched Ethernet send and receive simultaneously.', '<b>Topology</b>: line / daisy chain (RS-485, CAN, PROFIBUS – no stars), star (Ethernet via switches), ring (redundant Ethernet: MRP, DLR).', '<b>Termination</b>: differential buses need a resistor equal to the cable impedance at both ends only – otherwise reflections corrupt data.', '<b>Differential signalling</b>: data is the voltage difference between two wires – rejects noise; still needs a common reference.', '<b>Determinism</b>: how predictable the response time is – critical for drives, DP and protection (EtherCAT, PROFINET IRT, GOOSE).']) +
      H('Cable & EMC rules on board') + L(['Use the cable type specified for the bus (impedance, colour code, shielding) – PROFIBUS violet, PROFINET green, CAN / DeviceNet specific cables.', 'Route data cables away from power and VFD motor cables; cross at 90°.', 'Terminate cable screens with 360° glands / clamps; for digital buses earth the screen at both ends with a good equipotential bonding system.', 'Keep stub / drop lengths within the protocol limits; no T-branches on RS-485 / PROFIBUS lines.', 'Label both ends of every data cable and keep the network drawing up to date.'])
    ],
    ['serial', '🔌', 'RS-232 / RS-422 / RS-485', () =>
      P('The three classic serial interfaces. They define <b>only the electrical signals</b> – a protocol such as Modbus RTU, NMEA 0183 or a maker-specific protocol runs on top.',
        [['RS-232', 'Single-ended (±3 to ±15 V), point-to-point, ≈ 15 m at 19.2 kbit/s. DB9 (DTE): pin 2 RxD, pin 3 TxD, pin 5 GND.'], ['RS-422', 'Differential, one driver to up to 10 receivers, full duplex (4 wires), up to 1200 m at ≤ 100 kbit/s, 10 Mbit/s over short runs. Used for NMEA 0183 talkers.'], ['RS-485', 'Differential, multidrop: 32 unit loads (up to 256 with ⅛-UL transceivers), 2-wire half duplex or 4-wire, up to 1200 m at ≤ 100 kbit/s.'], ['Termination', '120 Ω across the pair at BOTH ends of an RS-485 / RS-422 line only.'], ['Biasing (fail-safe)', 'Pull-up / pull-down resistors at one point hold the idle line ≥ 200 mV differential so receivers do not read noise.'], ['Receiver threshold', '±200 mV differential']],
        ['RS-485 must be a <b>daisy chain</b> – no stars or long stubs.', 'Wire A / B (or D− / D+) consistently – makers label A and B differently; if nothing works, swap the pair at one device.', 'Connect the signal reference / common (0 V) wire as well as the screen – a floating common causes errors and damaged ports.', 'Every device on the same RS-485 bus must use the same baud rate, data bits, parity and stop bits.', 'RS-232 cannot be extended over long distances – use an RS-232/485 converter or fibre modem.', 'Use isolated converters / repeaters between areas with different earth potentials (e.g. engine room ↔ bridge).'],
        ['Measure the resistance between A and B with power OFF: ≈ 60 Ω = two terminators correct; 120 Ω = one missing; ≈ 40 Ω = three fitted.', 'Measure idle differential voltage (powered): should be > 200 mV (biasing present).', 'Swapped A/B, wrong baud rate / parity, duplicate addresses.', 'Damaged port after a ground-potential difference or welding on deck – check isolation.', 'Intermittent errors: missing termination, star wiring, cable run beside VFD output cables.'], NF1())
    ],
    ['modbus', '🔢', 'Modbus RTU / ASCII / TCP', () =>
      P('The most widespread open protocol on ships: generator controllers, PMS, tank gauging, VFDs, UPS, BWTS, power meters and alarm systems. Simple master/slave (client/server) request–response.',
        [['Modbus RTU', 'Binary over RS-485 / RS-232, CRC-16 check, frames separated by 3.5 character silent time (fixed 1.75 ms above 19 200 baud).'], ['Modbus ASCII', 'Same functions in ASCII text with LRC check – rare today.'], ['Modbus TCP', 'Over Ethernet, TCP port 502, MBAP header, no CRC (TCP checksum). Several clients may talk to one server.'], ['Addresses (RTU)', 'Slave 1–247, 0 = broadcast (write only, no reply).'], ['Data tables', 'Coils 0xxxx (FC 01/05/15), discrete inputs 1xxxx (FC 02), input registers 3xxxx (FC 04), holding registers 4xxxx (FC 03/06/16).'], ['Exception codes', '01 illegal function, 02 illegal data address, 03 illegal data value, 04 slave device failure, 06 busy, 0B gateway target no response.']],
        ['Off-by-one: reference 40001 = protocol address 0 – check whether the manual lists references or zero-based addresses.', '32-bit values (floats, energy counters) use two registers – word / byte order differs between makers (swap if the value looks wrong).', 'Scaling: many devices send integers × 10 or × 100 – read the register map.', 'Modbus TCP gateways use the <b>Unit ID</b> to reach serial slaves behind them.', 'Modbus has no built-in security – keep it on segregated networks (IACS UR E26 / E27).', 'Polling too fast or too many slaves on one line causes time-outs – check the scan time.'],
        ['Time-out / no response: wrong address, baud / parity, A/B swapped, missing termination, slave not powered.', 'Exception 02: register not implemented – wrong map or offset.', 'CRC errors: noise, wrong parity, two masters on the same line.', 'TCP: ping the IP, check port 502 is open, subnet mask, duplicate IP addresses.', 'Use a serial sniffer / Modbus test tool (or Wireshark for TCP) to see requests and replies.'], NF2())
    ],
    ['profibus', '🟣', 'PROFIBUS DP / PA', () =>
      P('Siemens-led fieldbus (IEC 61158 / 61784) common in engine control, automation and drives on European-built vessels. <b>DP</b> (Decentralised Periphery) for fast I/O and drives; <b>PA</b> (Process Automation) for intrinsically safe field instruments.',
        [['DP physical layer', 'RS-485, violet 2-core shielded cable (150 Ω), 9-pin Sub-D or M12'], ['DP speed vs segment length', '9.6–93.75 kbit/s: 1200 m · 187.5 kbit/s: 1000 m · 500 kbit/s: 400 m · 1.5 Mbit/s: 200 m · 3–12 Mbit/s: 100 m'], ['Stations', '32 per segment (repeaters to extend), addresses 0–125 (126 = default for new devices)'], ['Termination', 'Active terminator at both ends (220 Ω across + 390 Ω bias resistors) – switch on the connector, powered'], ['Configuration', 'GSD file of each slave imported into the master configuration'], ['PROFIBUS PA', 'MBP (IEC 61158-2), 31.25 kbit/s, bus-powered 2-wire, intrinsically safe (FISCO), connected via a DP/PA coupler or link']],
        ['Termination ON only at the first and last connector; the terminator needs power – if the end device is unpowered or removed the segment fails.', 'Each slave needs a unique address; set on DIP switches / rotary switches or via software.', 'Keep stub lines out (≥ 1.5 Mbit/s no stubs at all).', 'Replacing a device: same address, same GSD / firmware compatibility.', 'PA segments: count current consumption against the coupler power; check FISCO / entity rules in hazardous areas.'],
        ['Bus fault (BF) LED on the master, “station not available” diagnostics.', 'Use a PROFIBUS tester / oscilloscope to check signal quality and termination.', 'Resistance check (power off, terminators switched on): ≈ 110 Ω between A and B at an end connector (two 220 Ω in parallel).', 'Damaged connectors / wrong termination switch position after maintenance.', 'Baud-rate mismatch after replacing the master (usually auto-detected by slaves).'])
    ],
    ['profinet', '🟢', 'PROFINET', () =>
      P('Industrial Ethernet successor of PROFIBUS (IEC 61158 / 61784-2). Real-time I/O over standard 100 Mbit/s Ethernet – increasingly used in new-build automation and drives.',
        [['Physical layer', '100 Mbit/s full-duplex Ethernet, 4-wire green PROFINET cable (≤ 100 m per copper link), M12 D-coded or RJ45; fibre for longer links'], ['Communication classes', 'TCP/IP for configuration; RT (real-time, ms) for cyclic I/O; IRT (isochronous) for motion (< 1 ms)'], ['Addressing', 'Devices are identified by a <b>device name</b> (assigned in the engineering tool) which gives the IP address'], ['Configuration', 'GSDML file per device'], ['Redundancy', 'MRP ring (IEC 62439-2) – recovery ≤ 200 ms; S2 system redundancy for dual controllers'], ['Topology', 'Line, star or ring via switches; devices often have an integrated 2-port switch']],
        ['When replacing a device, assign the <b>same device name</b> (not just the IP) or the controller will not connect.', 'Use PROFINET-capable managed switches (LLDP, priority) – office switches can disturb real-time traffic.', 'Line topologies: a failed device can break communication to everything after it – prefer rings with MRP.', 'Keep the PROFINET network separate from the ship office / IT network.'],
        ['“Device not found / name not assigned” after replacement.', 'Duplicate IP or device name.', 'MRP ring open alarm – a cable or port has failed somewhere in the ring (find via the switch diagnostics).', 'Use Wireshark or a PROFINET diagnostic tool to see DCP / LLDP / cyclic frames.'])
    ],
    ['ethip', '🔷', 'EtherNet/IP & DeviceNet (CIP)', () =>
      P('Both use the Common Industrial Protocol (CIP, managed by ODVA) – common with Rockwell / Allen-Bradley based automation and US-built equipment.',
        [['EtherNet/IP', 'Standard Ethernet; explicit messages TCP 44818, implicit (cyclic I/O) UDP 2222; EDS files describe devices'], ['Redundancy', 'Device Level Ring (DLR) – recovery < 3 ms'], ['DeviceNet', 'CAN-based, 125 / 250 / 500 kbit/s, up to 64 nodes (MAC ID 0–63), 24 V DC power in the cable'], ['DeviceNet trunk length (thick cable)', '500 m @ 125 kbit/s · 250 m @ 250 kbit/s · 100 m @ 500 kbit/s'], ['Termination', 'DeviceNet: 121 Ω at both trunk ends']],
        ['EtherNet/IP implicit I/O uses multicast – IGMP snooping on switches prevents flooding.', 'Requested Packet Interval (RPI) sets the update rate – too fast overloads devices.', 'DeviceNet: check 24 V bus power at the far end (voltage drop) and node MAC IDs.'],
        ['Connection time-outs (RPI too short, network overloaded, multicast flooding).', 'DeviceNet bus-off: wrong baud rate, duplicate MAC ID, missing terminator, low bus voltage.', 'Use the controller diagnostics / RSLinx-type tools and Wireshark (CIP dissector).'])
    ],
    ['can', '🚌', 'CAN / CANopen / J1939', () =>
      P('Controller Area Network (ISO 11898) – robust multi-master bus born in vehicles. On board: engine controls (J1939 on most modern diesel engines), drives, battery systems, hydraulics, sensors.',
        [['Physical layer', 'Differential pair CAN_H / CAN_L + ground, twisted shielded 120 Ω cable'], ['Termination', '120 Ω at BOTH ends; measured ≈ 60 Ω between CAN_H and CAN_L with power off'], ['Speed vs length (CANopen recommended)', '1 Mbit/s: 25 m · 500 kbit/s: 100 m · 250 kbit/s: 250 m · 125 kbit/s: 500 m · 50 kbit/s: 1000 m'], ['Access', 'Multi-master, message priority by identifier (lower ID wins arbitration, no collisions)'], ['CANopen', 'Node IDs 1–127; NMT (state control), PDO (fast process data), SDO (parameter access), heartbeat; EDS files'], ['SAE J1939', '250 kbit/s (500 kbit/s newer), engine / genset data as PGNs; faults reported as SPN + FMI codes']],
        ['Recessive idle level: CAN_H and CAN_L both ≈ 2.5 V; dominant: CAN_H ≈ 3.5 V, CAN_L ≈ 1.5 V.', 'Keep drop (stub) cables short – a few metres maximum at 250 kbit/s, less at higher speeds.', 'J1939 engine fault codes: SPN identifies the parameter, FMI the failure type – look them up in the engine maker’s list.', 'A node that sends many errors goes “bus-off” – often caused by wrong baud rate.'],
        ['Error frames / bus-off: missing or extra terminators, wrong bit rate, damaged cable, duplicate node ID.', 'Measure 60 Ω (power off) and ≈ 2.5 V idle voltages (power on).', 'Use a CAN analyser (USB-CAN interface) to log traffic and error counters.'], NF3())
    ],
    ['nmea0183', '🧭', 'NMEA 0183 / IEC 61162-1 & -2', () =>
      P('The classic navigation-equipment interface: GPS, gyro, log, echo sounder, AIS, radar, ECDIS, VDR, autopilot, anemometer. ASCII sentences such as <code>$GPGGA</code>, <code>$HEHDT</code>, <code>!AIVDM</code>. (Decode sentences on the <b>Network &amp; Serial Calculators</b> page.)',
        [['Physical layer', 'RS-422 levels (differential), one talker → several listeners; listeners opto-isolated'], ['Speed', '4800 baud standard (IEC 61162-1); 38 400 baud high-speed (IEC 61162-2), e.g. AIS, gyro high-rate heading'], ['Format', 'ASCII sentences, max 82 characters, “$” or “!” start, comma-separated fields, “*hh” checksum'], ['Talker IDs', 'GP GPS, GN GNSS, HE gyro, II integrated, SD sounder, VW log, AI AIS, RA radar, WI weather'], ['Rule', 'Only ONE talker per line – combine sources with a multiplexer']],
        ['Talker A / B (+ / −) to listener A / B; never connect two talkers together.', 'If a talker must feed many listeners, use an NMEA buffer / distribution unit.', 'Baud rate must match on both sides (4800 vs 38 400 is a frequent mistake after equipment replacement).', 'Heading from the gyro to radar / ECDIS / AIS is safety-critical – monitor sensor alarms after any change.'],
        ['No data: swapped polarity, wrong baud rate, talker output disabled in its menu.', 'Checksum errors: noise, ground loop, overloaded talker output.', 'Use a laptop with an isolated RS-422 adaptor and terminal program to view sentences; verify checksums.'], NF4())
    ],
    ['n2k', '⚓', 'NMEA 2000 / IEC 61162-3', () =>
      P('CAN-based (derived from J1939) plug-and-play network for navigation and vessel data on smaller ships, yachts, workboats and some engine / tank monitoring systems.',
        [['Physical layer', 'CAN at 250 kbit/s, backbone with drop cables, Micro-C / Mini-C connectors, 12 V network power (9–16 V)'], ['Termination', '120 Ω terminator at each end of the backbone only'], ['Limits', 'Backbone ≤ 200 m (Mid cable) / 100 m (Micro / Light); each drop ≤ 6 m, total drops ≤ 78 m; max 50 physical nodes'], ['Power budget', 'Load Equivalency Number (LEN): 1 LEN = 50 mA – sum all devices against the supply / cable rating'], ['Data', 'Parameter Group Numbers (PGNs), e.g. 129025 position, 127250 heading'], ['Certification', 'Use NMEA 2000-certified devices for interoperability']],
        ['Power the backbone near the middle for long networks to limit voltage drop.', 'One network = one power supply point unless designed otherwise (avoid ground loops).', 'Gateways convert NMEA 0183 ↔ 2000 – check which sentences / PGNs are translated.'],
        ['Devices drop off: low voltage at the far end, too many LEN, missing terminator.', 'Measure ≈ 60 Ω between CAN_H and CAN_L (power off) and network voltage at the furthest device.'], NF5())
    ],
    ['hart', '📶', 'HART & 4–20 mA', () =>
      P('HART (Highway Addressable Remote Transducer) superimposes a digital signal on the 4–20 mA loop – the analogue value still works, the digital layer gives configuration, diagnostics and extra variables.',
        [['Signal', 'FSK on the loop: 1200 Hz = “1”, 2200 Hz = “0”, ±0.5 mA, 1200 bit/s'], ['Loop resistance', 'Minimum ≈ 230 Ω (250 Ω typical) for communication'], ['Modes', 'Point-to-point (normal 4–20 mA + HART) or multidrop (current fixed at 4 mA, up to 15 devices; 63 with HART 7)'], ['Tools', 'Handheld communicator / HART modem + DD / DTM files'], ['WirelessHART', 'IEC 62591, 2.4 GHz mesh network for wireless field devices']],
        ['A HART communicator can be connected anywhere across the loop resistor or device terminals – it does not interrupt the 4–20 mA.', 'Check NAMUR NE43 failure currents (≤ 3.6 / ≥ 21 mA) configured as required by the control system.', 'Barriers / isolators in IS loops must be “HART-transparent”.'],
        ['“No device found”: loop resistance too low (< 230 Ω), wrong polling address, isolator not HART-compatible.', 'Noise on the loop from VFD cables disturbing HART.', 'See the Signals & Loops page for 4–20 mA scaling and loop budget.'], NF6())
    ],
    ['ethercat', '⚡', 'EtherCAT', () =>
      P('Very fast master–slave industrial Ethernet: the frame passes through every slave, which reads / writes its data “on the fly”. Used in high-performance automation, drives and test systems.',
        [['Physical layer', '100 Mbit/s Ethernet (standard cables / connectors)'], ['Topology', 'Line, tree, star or ring (with redundancy); slaves in series'], ['Performance', 'Cycle times below 100 µs, distributed clocks for synchronisation'], ['Configuration', 'ESI (XML) files per slave']],
        ['Order of slaves matters – the configured topology must match the physical one.', 'Not routed over normal IP networks – use dedicated segments.'],
        ['Working-counter errors / slave lost: cable or connector fault at the first missing slave.'])
    ],
    ['asi', '🧩', 'AS-Interface & IO-Link (sensor level)', () =>
      P('Low-cost connection of simple sensors and actuators.',
        [['AS-i', 'Unshielded yellow flat cable carrying data AND power; up to 31 slaves (62 with A/B addressing); 100 m (300 m with repeaters); cycle ≈ 5 ms'], ['IO-Link', 'Point-to-point (IEC 61131-9) on standard 3-wire sensor cable up to 20 m; 4.8 / 38.4 / 230.4 kbit/s; IODD device files; parameters stored in the master for easy device replacement']],
        ['AS-i needs its own AS-i power supply (with data decoupling).', 'IO-Link masters can automatically re-load parameters into a replaced sensor (data storage).'],
        ['AS-i: duplicate address 0 after replacement, low voltage at cable end.', 'IO-Link: wrong device / IODD after replacement.'])
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'Which networks and buses are on board and what each carries – keep the <b>network drawing</b> up to date.',
        'Physical layer first: termination at both ends only, daisy chain on RS-485 / CAN / PROFIBUS, screens and the signal common.',
        'The settings of every link: addresses, baud rate, parity, IP and subnet – recorded so a replaced device can be set up the same.',
        'Where the device files (GSD, EDS and similar) and configuration backups are kept.',
        'The cable rules: specified cable types, segregation from power and VFD cables, labelled at both ends.',
        'The tools on board for networks: multimeter, oscilloscope, protocol analyser and USB converters.',
        'Isolated converters or fibre between areas with different earth potentials.',
        'Cyber-security rules for the networks.']) + '<p>Settings and limits come from the equipment manuals and the vessel network drawings.</p>'
    ],
    ['trouble', '🧰', 'Troubleshooting toolkit', () =>
      H('Tools') + L(['<b>Multimeter</b> – termination resistance (power off), bus idle voltages, power supply at the far end.', '<b>Oscilloscope</b> (differential probe or two channels) – signal shape, reflections, noise.', '<b>Protocol analyser</b> – Wireshark (Ethernet: Modbus TCP, PROFINET, EtherNet/IP), serial sniffer, CAN analyser, PROFIBUS tester.', '<b>Managed-switch diagnostics</b> – port status, error counters, MRP / RSTP state, LLDP neighbours.', '<b>Loop calibrator / HART communicator</b> for 4–20 mA and HART.']) +
      H('Systematic approach') + L(['1. What changed? (equipment replaced, software update, cable work, welding nearby).', '2. Physical layer first: power, LEDs, connectors, cable, termination, earthing.', '3. Configuration: address / device name, baud rate / parity, IP / subnet, files (GSD, EDS, GSDML).', '4. Traffic: is the device sending / replying? Use the analyser.', '5. Application: correct register / data mapping, scaling, byte order.', '6. Document the fix and update drawings / backups.']) +
      H('Quick resistance checks (power OFF)') + TB(['Bus', 'Expected between data lines', 'Meaning of deviations'], [['RS-485 / Modbus RTU', '≈ 60 Ω (two 120 Ω)', '120 Ω = one terminator missing; ≈ 40 Ω = three fitted'], ['CAN / CANopen / J1939 / NMEA 2000', '≈ 60 Ω', 'Same as above'], ['PROFIBUS DP', '≈ 110 Ω at an end (two 220 Ω)', 'Terminator switch position / missing'], ['DeviceNet', '≈ 60 Ω (two 121 Ω)', 'Same as above']])
    ],
    ['compare', '📊', 'Comparison of all protocols', () =>
      TB(['Protocol', 'Physical layer', 'Topology', 'Typical speed', 'Max segment length', 'Max nodes', 'Access method', 'Typical use on board'], [
        ['RS-232', 'Single-ended serial', 'Point-to-point', '≤ 115 kbit/s', '≈ 15 m', '2', 'Point-to-point', 'Service ports, old equipment, printers'],
        ['RS-422', 'Differential serial', 'One talker → 10 listeners', '≤ 10 Mbit/s', '1200 m (≤ 100 kbit/s)', '1 + 10', 'Talker / listener', 'NMEA 0183 navigation data'],
        ['RS-485', 'Differential serial', 'Multidrop line', '≤ 10 Mbit/s', '1200 m (≤ 100 kbit/s)', '32 UL (≤ 256)', 'Depends on protocol', 'Modbus RTU, maker protocols'],
        ['Modbus RTU', 'RS-485 / RS-232', 'Multidrop line', '9.6–115 kbit/s', '1200 m', '247', 'Master / slave polling', 'Gensets, PMS, VFDs, meters, tank gauging'],
        ['Modbus TCP', 'Ethernet', 'Star (switches)', '100 Mbit/s', '100 m per copper link', 'Practically unlimited', 'Client / server', 'IAS, PMS, gateways'],
        ['PROFIBUS DP', 'RS-485 (violet cable)', 'Line', '9.6 kbit/s–12 Mbit/s', '1200 m → 100 m (speed-dependent)', '126 (32 per segment)', 'Master / slave (token between masters)', 'Engine control, drives, automation'],
        ['PROFIBUS PA', 'MBP, bus-powered', 'Line / tree', '31.25 kbit/s', '1900 m', '32 (power-limited)', 'Via DP master', 'IS field instruments'],
        ['PROFINET', 'Ethernet 100 Mbit/s', 'Line / star / ring', '100 Mbit/s (RT / IRT)', '100 m copper link', 'Practically unlimited', 'Provider / consumer', 'New-build automation, drives'],
        ['EtherNet/IP', 'Ethernet', 'Star / ring (DLR)', '100 Mbit/s–1 Gbit/s', '100 m copper link', 'Practically unlimited', 'Producer / consumer (CIP)', 'Rockwell-based systems'],
        ['DeviceNet', 'CAN + 24 V power', 'Trunk / drop', '125–500 kbit/s', '500–100 m', '64', 'Producer / consumer', 'Older Rockwell I/O, sensors'],
        ['CAN / CANopen', 'CAN differential', 'Line', '10 kbit/s–1 Mbit/s', '5 km → 25 m (speed-dependent)', '127 (CANopen)', 'Multi-master, priority by ID', 'Drives, battery systems, hydraulics'],
        ['SAE J1939', 'CAN', 'Line', '250 / 500 kbit/s', '40 m (typ. engine network)', '≈ 30 ECUs per segment', 'Multi-master', 'Diesel engines & gensets'],
        ['NMEA 0183', 'RS-422', 'Talker → listeners', '4800 / 38 400 baud', '≈ 1000 m+ at 4800', '1 talker + listeners', 'Talker / listener', 'GPS, gyro, AIS, ECDIS, VDR'],
        ['NMEA 2000', 'CAN 250 kbit/s, 12 V powered', 'Backbone + drops', '250 kbit/s', '200 m backbone', '50 physical', 'Multi-master', 'Small-ship navigation & monitoring'],
        ['HART', 'FSK on 4–20 mA loop', 'Point-to-point / multidrop', '1200 bit/s', 'Loop-dependent (≈ 1500 m)', '1 (15 / 63 multidrop)', 'Master / slave', 'Transmitter configuration & diagnostics'],
        ['EtherCAT', 'Ethernet', 'Line / tree / ring', '100 Mbit/s, < 100 µs cycles', '100 m between slaves', '65 535', 'Master / slave on-the-fly', 'Motion control, drives, test rigs'],
        ['AS-i', '2-wire flat cable with power', 'Any (line / tree)', '167 kbit/s, ≈ 5 ms cycle', '100 m (300 m with repeaters)', '31 / 62', 'Master / slave', 'Simple sensors & valves'],
        ['IO-Link', '3-wire sensor cable', 'Point-to-point', '4.8–230.4 kbit/s', '20 m', '1 per port', 'Master / device', 'Smart sensors']]) +
      H('Quick selection guide') + TB(['Need', 'Usually best choice'], [['Read data from a generator controller, VFD, power meter or BWTS', 'Modbus RTU (RS-485) or Modbus TCP'], ['Navigation sensor to ECDIS / radar / AIS', 'NMEA 0183 (IEC 61162-1/2); NMEA 2000 on smaller vessels'], ['Diesel engine data and fault codes', 'SAE J1939 (CAN)'], ['Fast I/O and drives in new automation', 'PROFINET or EtherNet/IP (vendor-dependent)'], ['Existing European engine-room automation', 'PROFIBUS DP'], ['Configure / diagnose 4–20 mA transmitters', 'HART']]) +
      `<p>Values are typical published limits; the equipment manuals and the vessel network drawings govern.</p>`
    ]
  ];
  ETO.page({
    title: 'Industrial Communications', icon: '🔗', accent: '#4f46e5',
    subtitle: 'Every industrial communication type an ETO meets on board – serial lines, fieldbuses, industrial Ethernet, navigation networks and sensor-level links – with what to know, common faults and a full comparison.',
    refs: ['IEC 61158 / 61784', 'IEC 61162', 'IEC 61131-9', 'SAE J1939'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
