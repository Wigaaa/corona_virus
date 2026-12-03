(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const NOTE = '<p>General guidance only. SOLAS Chapter V as amended, the flag State, the classification society, the equipment type approval and the makers’ manuals always govern. Values labelled “common practice” must be confirmed with the maker / company procedure.</p>';

  const NF1 = () => { const D = ETO.D; const sat = (x, y, c = 'sym') => `<rect class="${c}" x="${x - 7}" y="${y - 6}" width="14" height="12" rx="2"/><rect class="${c}" x="${x - 24}" y="${y - 4}" width="14" height="8"/><rect class="${c}" x="${x + 10}" y="${y - 4}" width="14" height="8"/>`;
const ant = (x, y) => `<path class="sym" d="M${x - 16} ${y}a16 13 0 0 1 32 0z"/><line x1="${x}" y1="${y}" x2="${x}" y2="${y + 12}" stroke="currentColor" stroke-width="3"/>`;

const sx = [230, 330, 430, 530];
return ETO.fig({ id: 'gsys', title: 'GNSS – satellites, augmentation and outputs', w: 860, h: 350, minw: 660,
  svg: D.hs('sat', sx.map(x => sat(x, 50)).join('') + `<rect class="hit" x="200" y="30" width="360" height="40"/>`) + D.t(380, 26, 'GPS · GLONASS · Galileo · BeiDou', 'lb') +
    sx.map(x => `<line class="ar dash" x1="${x}" y1="60" x2="${410 + (x - 380) / 10}" y2="190"/>`).join('') +
    D.hs('sbas', sat(720, 50, 'blk alt')) + D.t(720, 26, 'SBAS (geostationary)', 'lb') + D.t(730, 88, 'corrections + integrity', 'bs') +
    `<line class="ar dash c3" x1="704" y1="62" x2="428" y2="192"/>` +
    D.hs('ant', ant(410, 206) + `<rect class="hit" x="390" y="186" width="40" height="34"/>`) + D.t(436, 204, 'antenna', 'bs', 'start') + D.w('410,218 410,272') +
    D.box(330, 272, 160, 50, 'GNSS receiver', 'multi-constellation', 'rx') +
    D.pa('330,297 262,297') + D.box(40, 272, 220, 50, 'ECDIS · AIS · VDR · others', 'position · fix quality · UTC time', 'out') +
    D.box(560, 272, 150, 50, 'Beacon receiver', 'or combined antenna', 'bcn', '', 'alt') + D.pa('560,297 492,297') + D.t(526, 288, 'corrections', 'bs') +
    D.box(720, 170, 125, 50, 'Reference stn.', 'shore – DGNSS', 'ref', '', 'alt') +
    `<line class="ar dash c2" x1="720" y1="195" x2="635" y2="195"/>` + `<polyline class="ar dash c2" points="635,195 635,270" marker-end="url(#ah)"/>` + D.t(642, 236, 'MF radiobeacon', 'bs', 'start'),
  keys: {
    sat: ['GNSS satellites', 'GPS (USA), GLONASS (Russia), Galileo (EU) and BeiDou (China). Modern receivers track several constellations at once – check which ones are enabled.'],
    sbas: ['SBAS', 'Satellite-based augmentation (e.g. WAAS, EGNOS, MSAS, GAGAN): corrections and integrity from geostationary satellites on the GNSS frequency – no extra antenna. Coverage is regional.'],
    ant: ['GNSS antenna', 'Usually active (built-in amplifier), powered with DC through the coax.'],
    rx: ['GNSS receiver', 'Computes position, SOG / COG and time; applies corrections when set to use them and shows differential / autonomous status. RAIM checks the satellite measurements against each other. Output datum WGS 84.'],
    out: ['Users', 'Position with fix quality / mode (no fix, autonomous, differential, estimated) must be passed on to ECDIS and AIS. UTC time is often used for bridge clocks, VDR and GMDSS.'],
    bcn: ['Beacon receiver', 'Receives DGNSS corrections from MF radiobeacons. A wrong or distant station gives poorer corrections; some services have been reduced or withdrawn – check current lists of radio signals.'],
    ref: ['Shore reference station', 'Compares its known position with GNSS and broadcasts corrections.'] } }); };
  const NF2 = () => { const D = ETO.D; const sat = (x, y, c = 'sym') => `<rect class="${c}" x="${x - 7}" y="${y - 6}" width="14" height="12" rx="2"/><rect class="${c}" x="${x - 24}" y="${y - 4}" width="14" height="8"/><rect class="${c}" x="${x + 10}" y="${y - 4}" width="14" height="8"/>`;
const ant = (x, y) => `<path class="sym" d="M${x - 16} ${y}a16 13 0 0 1 32 0z"/><line x1="${x}" y1="${y}" x2="${x}" y2="${y + 12}" stroke="currentColor" stroke-width="3"/>`;

const sky = (cx, pts, blk) => `<circle cx="${cx}" cy="130" r="90" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="${cx}" cy="130" r="45" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="3 4" opacity=".6"/>` + (blk || '') + pts.map(p => `<circle cx="${cx + p[0]}" cy="${130 + p[1]}" r="8" class="sym"/>`).join('') + `<circle cx="${cx}" cy="130" r="4" fill="currentColor"/>`;
return ETO.fig({ id: 'hdop', title: 'Satellite geometry and HDOP (qualitative)', w: 760, h: 290, minw: 560,
  svg: D.hs('good', sky(190, [[0, -70], [66, -20], [40, 62], [-50, 55], [-68, -30], [10, 20]]) + `<rect class="hit" x="100" y="40" width="180" height="180"/>`) +
    D.t(190, 32, 'N', 'zn') + D.t(190, 248, 'Spread round the sky', 'lb') + D.t(190, 266, 'low HDOP – good', 'bs') +
    D.hs('bad', sky(560, [[40, -60], [60, -40], [70, -15], [28, -38]], `<path d="M560 130L470 130A90 90 0 0 0 560 220Z" fill="color-mix(in srgb,#dc2626 16%,transparent)" stroke="#dc2626" stroke-dasharray="5 4"/>`) + `<rect class="hit" x="470" y="40" width="180" height="180"/>`) +
    D.t(560, 32, 'N', 'zn') + D.t(500, 196, 'blocked', 'warn') + D.t(560, 248, 'Bunched in one part', 'lb') + D.t(560, 266, 'high HDOP – poorer accuracy', 'bs') +
    D.t(375, 120, 'sky plot', 'bs') + D.t(375, 136, '(seen from above)', 'bs'),
  keys: {
    good: ['Good geometry', 'Satellites spread round the sky give a low HDOP and a better position.'],
    bad: ['Poor geometry', 'Satellites bunched in one part of the sky give a high HDOP – poorer accuracy even with several satellites. Masts, funnels, cranes and cargo blocking part of the sky raise HDOP: a siting issue, not a receiver fault.'] } }); };
  const NF3 = () => { const D = ETO.D; const sat = (x, y, c = 'sym') => `<rect class="${c}" x="${x - 7}" y="${y - 6}" width="14" height="12" rx="2"/><rect class="${c}" x="${x - 24}" y="${y - 4}" width="14" height="8"/><rect class="${c}" x="${x + 10}" y="${y - 4}" width="14" height="8"/>`;
const ant = (x, y) => `<path class="sym" d="M${x - 16} ${y}a16 13 0 0 1 32 0z"/><line x1="${x}" y1="${y}" x2="${x}" y2="${y + 12}" stroke="currentColor" stroke-width="3"/>`;

return ETO.fig({ id: 'gant', title: 'GNSS antenna siting and cabling', w: 820, h: 410, minw: 640,
  svg: `<line x1="20" y1="380" x2="800" y2="380" stroke="currentColor" stroke-width="2"/>` +
    D.hs('wh', `<rect class="blk" x="60" y="250" width="320" height="130" rx="6"/>`) + D.t(330, 372, 'wheelhouse', 'bs') +
    D.hs('mast', `<rect x="196" y="100" width="8" height="150" fill="currentColor" opacity=".55"/>`) +
    D.hs('ant', ant(200, 86)) + D.t(60, 96, 'GNSS antenna', 'lb', 'start') +
    D.hs('sky', `<polyline class="crv c1 dsh" style="stroke-width:2" points="40,60 200,80 360,60"/><polyline class="hitp" points="40,60 200,80 360,60"/>`) + D.t(380, 46, 'clear sky view down to low elevation', 'bs', 'end') +
    D.hs('rad', `<rect class="sym" x="150" y="160" width="100" height="10" rx="4"/><path d="M250 165L470 135V195Z" fill="color-mix(in srgb,#dc2626 14%,transparent)" stroke="#dc2626" stroke-dasharray="5 4"/>`) + D.t(360, 222, 'radar beam – keep out', 'warn') +
    D.hs('vsat', `<path class="sym" d="M560 230a34 34 0 0 1 68 0z"/><rect class="sym" x="586" y="230" width="16" height="150"/>`) + D.t(594, 196, 'satcom dome', 'lb') +
    D.hs('hf', `<line x1="720" y1="40" x2="720" y2="380" stroke="currentColor" stroke-width="3"/>`) + D.t(728, 50, 'HF whip', 'lb', 'start') +
    D.hs('sep', `<line class="ar" x1="232" y1="100" x2="552" y2="218" marker-end="url(#ah)" marker-start="url(#ah)"/><line class="ar" x1="232" y1="92" x2="712" y2="92" marker-end="url(#ah)" marker-start="url(#ah)"/>`) + D.t(470, 86, 'maker’s minimum separation', 'bs') + D.t(506, 180, 'separation', 'bs', 'start') +
    D.hs('coax', `<path class="w" d="M208 98C224 104 224 118 208 122V250"/><rect class="hit" x="200" y="96" width="26" height="154"/>`) +
    D.hs('con', `<rect x="203" y="124" width="10" height="12" rx="2" fill="#d97706"/>`) + D.t(160, 132, 'sealed connector', 'bs', 'end') + D.t(160, 112, 'drip loop', 'bs', 'end') +
    D.w('208,250 208,300') + D.box(130, 300, 150, 48, 'GNSS receiver', 'DC up the coax', 'rx'),
  keys: {
    ant: ['GNSS antenna', 'Highest clear position, rigidly mounted. Record its position relative to the conning position / reference point – ECDIS and AIS need the offsets. For GNSS compasses the antenna baseline and alignment to the centre line are critical.'],
    sky: ['Sky view', 'Clear view of the sky down to low elevation all round. Masts, funnels and large structures shadow the antenna; nearby structures and the sea cause reflections (multipath).'],
    mast: ['Mast', 'Vibration and a loose mast top give noisy positions.'],
    wh: ['Wheelhouse', 'Receiver and displays inside.'],
    rad: ['Radar scanner and beam', 'Keep the GNSS antenna out of the radar beam.'],
    vsat: ['Satcom antenna', 'VSAT / Inmarsat / L-band – keep the maker’s minimum separation.'],
    hf: ['HF whip', 'Keep the maker’s minimum separation from HF transmitting aerials.'],
    sep: ['Minimum separation', 'Follow the separation distances in the makers’ installation manuals – they are not the same for every antenna.'],
    coax: ['Coax cable', 'Loss rises with length and frequency – use the cable type and maximum length allowed by the maker; avoid sharp bends and crushed cable. Add a drip loop.'],
    con: ['Outdoor connector', 'Water ingress is the commonest fault: correct connector, self-amalgamating tape plus outer protection.'],
    rx: ['Receiver', 'Feeds DC to the active antenna through the coax. With a splitter only one receiver may pass DC (the others DC-blocked), per maker. Lightning / surge protection and bonding per maker.'] } }); };
  const NF4 = () => { const D = ETO.D; const sat = (x, y, c = 'sym') => `<rect class="${c}" x="${x - 7}" y="${y - 6}" width="14" height="12" rx="2"/><rect class="${c}" x="${x - 24}" y="${y - 4}" width="14" height="8"/><rect class="${c}" x="${x + 10}" y="${y - 4}" width="14" height="8"/>`;
const ant = (x, y) => `<path class="sym" d="M${x - 16} ${y}a16 13 0 0 1 32 0z"/><line x1="${x}" y1="${y}" x2="${x}" y2="${y + 12}" stroke="currentColor" stroke-width="3"/>`;

const chk = [['Radar', 'range & bearing', 'cr'], ['Echo sounder', 'depth vs chart', 'ce'], ['Gyro', 'heading vs COG', 'cg'], ['Log', 'speed vs SOG', 'cl']];
const ship = (x, y, c) => `<path d="M${x} ${y - 12}l7 10v12h-14v-12z" style="fill:${c};stroke:${c}"/>`;
return ETO.fig({ id: 'gjam', title: 'Normal, jammed and spoofed GNSS', w: 860, h: 360, minw: 680,
  svg: D.hs('sat', [70, 160, 250].map(x => sat(x, 40)).join('')) +
    [70, 160, 250].map(x => `<line class="ar dash" data-p="sig" x1="${x}" y1="50" x2="${200 + (x - 160) / 8}" y2="140"/>`).join('') +
    D.hs('ant', ant(200, 156)) + D.w('200,168 200,190', 'rx') + D.box(120, 190, 160, 48, 'GNSS receiver', '', 'rx', 'rx') +
    `<polyline class="ar" data-p="rx" points="280,214 548,214" marker-end="url(#ah)"/>` + D.t(414, 206, 'position', 'bs') +
    `<g data-v="j">` + D.hs('jam', `<path d="M400 120l-10 40h20z" fill="#dc2626"/><path d="M386 108a20 20 0 0 1 28 0M378 98a32 32 0 0 1 44 0" fill="none" stroke="#dc2626" stroke-width="2.4"/>`) + D.t(424, 150, 'jammer – noise', 'warn', 'start') + `<path class="fp" style="fill:none;stroke-width:2.4" d="M390 128C330 120 270 140 222 152"/>` + `</g>` +
    `<g data-v="s x">` + D.hs('spf', sat(400, 112, 'blk red')) + D.t(400, 140, 'spoofer – false signals', 'warn') + `<path class="fp" style="fill:none;stroke-width:2.4" d="M380 118C320 126 270 140 222 152"/>` + `</g>` +
    D.hs('ecd', `<rect class="blk" x="550" y="30" width="290" height="210" rx="8"/><path d="M700 30H840V150C800 140 760 110 740 90S700 60 700 30Z" style="fill:color-mix(in srgb,#d97706 22%,var(--card));stroke:#d97706"/>`) + D.t(560, 52, 'ECDIS', 'zn', 'start') + D.t(790, 60, 'land', 'bs') +
    `<g data-v="n">` + ship(640, 180, '#16a34a') + D.t(660, 186, 'GNSS fix correct', 'lb', 'start') + `</g>` +
    `<g data-v="j">` + ship(640, 180, '#94a3b8') + D.t(660, 186, 'NO FIX – alarm', 'warn', 'start') + `</g>` +
    `<g data-v="s x">` + ship(640, 180, 'none') + `<path d="M640 168l7 10v12h-14v-12z" fill="none" stroke="currentColor" stroke-dasharray="3 3"/>` + D.t(654, 200, 'true position', 'bs', 'start') + ship(780, 104, '#dc2626') + D.t(770, 130, '“valid” fix – wrong', 'warn', 'end') + `</g>` +
    `<g data-v="x">` + `<circle cx="740" cy="50" r="5" fill="currentColor"/><line class="ar c3" x1="740" y1="50" x2="650" y2="166" marker-end="url(#ah)"/>` + D.t(686, 100, 'radar range / bearing', 'bs', 'end') + `</g>` +
    chk.map((c, i) => D.box(20 + i * 130, 290, 120, 48, c[0], c[1], c[2], 'chk')).join('') +
    `<polyline class="ar" data-p="chk" points="540,314 588,314" marker-end="url(#ah)"/>` + D.box(590, 290, 150, 48, 'OOW / Master', 'informed · report', 'oow', 'chk', 'grn') + D.t(20, 278, 'CROSS-CHECKS', 'zn', 'start'),
  steps: [
    { t: 'Normal', d: 'The receiver tracks the real satellites; the position on ECDIS agrees with radar, depth, heading and log.', live: ['sig', 'rx'], show: ['n'] },
    { t: 'Jamming', d: 'Interference overpowers the very weak satellite signals: signal-to-noise falls, the fix is lost and “no position” alarms come up – often on several receivers at once. First check the source is not on board (a faulty or new transmitter near the antenna).', live: [], show: ['j'] },
    { t: 'Spoofing', d: 'False signals give a fix that looks valid but is wrong: position jumps (inland, at an airport), sudden SOG / COG or time jumps, AIS targets clustering. Everything using GNSS – AIS, ECDIS, GNSS compass, gyro corrections, DP, VDR – is affected together.', live: ['rx'], show: ['s'] },
    { t: 'Cross-check and act', d: 'Compare with radar ranges / bearings, echo sounder against the chart, gyro heading against COG and log speed against SOG. Inform the OOW / Master, navigate by radar, visual and dead reckoning, report and record the event; afterwards check recovery and time.', live: ['chk'], show: ['x'] }],
  keys: {
    sat: ['GNSS satellites', 'Signals arrive at very low power – easy to overpower.'],
    ant: ['Antenna', 'Picks up the real signals – and any interference or false signals.'],
    rx: ['GNSS receiver', 'RAIM integrity monitoring helps, but a good spoofer can still produce a “valid” fix.'],
    jam: ['Jammer', 'Accidental (faulty onboard equipment, nearby transmitters) or deliberate.'],
    spf: ['Spoofer', 'Transmits false GNSS-like signals so the receiver computes a wrong position or time.'],
    ecd: ['ECDIS', 'Wrong or lost own-ship position and route-monitoring alarms.'],
    cr: ['Radar', 'Ranges and bearings of charted objects give an independent position.'],
    ce: ['Echo sounder', 'Measured depth against the charted depth.'],
    cg: ['Gyro', 'Heading against GNSS COG.'],
    cl: ['Speed log', 'Log speed against GNSS SOG.'],
    oow: ['OOW / Master', 'Must be informed; report interference per flag / company procedure.'] } }); };
  const S = [
    ['overview', '🛰️', 'Overview', () =>
      `<p>A <b>GNSS receiver</b> measures ranges to satellites and computes position, velocity (speed and course over ground, SOG / COG) and very accurate <b>time</b>. On most ships it is the primary position source for ECDIS, AIS, GMDSS equipment, the VDR and many other systems. The navigating officers use the position; the <b>ETO</b> normally looks after the receivers, antennas, cables, set-up, interfaces and power supplies.</p>` +
      H('What a GNSS receiver provides') + TB(['Output', 'Used by'], [
        ['Position (latitude / longitude, WGS 84)', 'ECDIS, AIS, radar chart overlay, GMDSS DSC and satcom, VDR, DP'],
        ['SOG / COG', 'ECDIS, radar, AIS, VDR; speed input for gyro correction on some installations'],
        ['UTC time and date', 'Bridge clocks, VDR, GMDSS equipment, AIS'],
        ['Fix quality, HDOP, satellites in use', 'ECDIS and AIS integrity, alarms, the ETO’s fault finding'],
        ['Heading (GNSS compass only)', 'Heading sensor where type-approved – see the gyro guide']]) +
      H('Why the ETO cares') + L([
        'One wrong position can corrupt ECDIS route monitoring, AIS reports, GMDSS distress positions and VDR records at the same time.',
        'Most faults are not in the receiver but in <b>antennas, coax cables, connectors, splitters, power and serial interfaces</b> – the ETO’s home ground.',
        'GNSS signals are very weak and can be <b>jammed or spoofed</b>; recognising this quickly is a safety skill.',
        'Serial data uses NMEA 0183 / IEC 61162-1 (and Ethernet IEC 61162-450 on newer bridges) – see ' + A('indcomms.html', 'Industrial Communications') + ' and the ' + A('network.html', 'Network &amp; Serial Calculators') + '.']) +
      `<p>Related guides: ${A('gyro.html', 'Gyrocompass &amp; Heading Systems')}, ${A('speedlog.html', 'Speed Log')}, ${A('ecdis.html', 'ECDIS')}, ${A('ais.html', 'AIS')}, ${A('radar.html', 'Radar &amp; ARPA')}, ${A('vdr.html', 'VDR / S-VDR')}, ${A('gmdss.html', 'GMDSS &amp; Radio Equipment')}, ${A('dpsystem.html', 'DP System')} and ${A('cyber.html', 'Cyber &amp; OT Security')}.</p>` + NOTE
    ],
    ['solas', '📜', 'SOLAS V carriage', () =>
      `<p>SOLAS Chapter V, <b>Regulation 19</b> sets the carriage requirements for shipborne navigational systems and equipment; <b>Regulation 18</b> requires the equipment to be type-approved to performance standards not inferior to those adopted by IMO, and to be maintained.</p>` +
      TB(['Applies to (SOLAS V/19)', 'Position-fixing equipment'], [
        ['All ships irrespective of size', 'A receiver for a global navigation satellite system or a terrestrial radionavigation system, or other means, suitable for use at all times throughout the intended voyage to establish and update the ship’s position by automatic means']]) +
      L([
        'The requirement is for <b>automatic</b> position fixing available <b>throughout the intended voyage</b>; in practice this is met with a GNSS receiver, and most ships carry two.',
        'Receivers must meet the IMO performance standard for the system they use – IMO has adopted performance standards for GPS, GLONASS, Galileo and BeiDou receivers and for multi-system shipborne radionavigation receivers; the IEC 61108 series gives the test standards.',
        'Equipment that consumes position – AIS, ECDIS (Reg. 19) and the VDR (Reg. 20) – depends on it; see ' + A('ais.html', 'AIS') + ', ' + A('ecdis.html', 'ECDIS') + ' and ' + A('vdr.html', 'VDR / S-VDR') + '.',
        'GMDSS: SOLAS IV/18 requires equipment that can include the ship’s position in a distress alert to be fed automatically from an internal or external navigation receiver if one is installed; otherwise the position and time must be updated manually at intervals not exceeding 4 hours while under way – see ' + A('gmdss.html', 'GMDSS &amp; Radio Equipment') + '.',
        'High-speed craft, offshore units and non-SOLAS vessels may follow other codes (HSC Code, MODU Code, flag rules) – check the applicable certificate.',
        'The emergency source of electrical power must supply the navigational aids required by Regulation V/19 (SOLAS II-1 Reg. 43 for cargo ships – 18 hours; Reg. 42 for passenger ships – 36 hours).']) + NOTE
    ],
    ['systems', '🌐', 'Constellations & augmentation', () =>
      `<p>Ships use <b>GPS</b> (USA), <b>GLONASS</b> (Russia), <b>Galileo</b> (EU) and <b>BeiDou</b> (China). Modern receivers track several constellations at once.</p>` +
      NF1() + H('Key concepts') + TB(['Concept', 'What it means for the ETO'], [
        ['Multi-constellation', 'More satellites in view gives better geometry, availability and integrity; check which constellations are enabled in the receiver set-up'],
        ['DGNSS (beacon)', 'Corrections from shore reference stations broadcast on MF radiobeacons, received by a beacon receiver or combined antenna; some administrations have reduced or withdrawn beacon services – check current lists of radio signals'],
        ['SBAS', 'Satellite-based augmentation (e.g. WAAS, EGNOS, MSAS, GAGAN) broadcasts corrections and integrity from geostationary satellites on the GNSS frequency – no extra antenna'],
        ['HDOP', 'Horizontal dilution of precision – a number expressing how good the satellite geometry is; low is good, high means poorer accuracy even with many satellites'],
        ['Fix quality / mode', 'No fix, 2D/3D, autonomous, differential, estimated (dead reckoning) – carried in the NMEA sentences and must be passed on to ECDIS and AIS'],
        ['RAIM / integrity', 'Receiver autonomous integrity monitoring checks the satellite measurements against each other and flags or excludes inconsistent ones'],
        ['Datum', 'Position output should be WGS 84 to match ECDIS / ENC; a wrong local datum setting shifts the position'],
        ['Time', 'GNSS time (UTC in ZDA / RMC) is often used to synchronise bridge clocks, VDR and GMDSS equipment']]) +
      H('DGNSS and SBAS in practice') + L([
        'Differential and SBAS modes improve accuracy and add integrity information – but the receiver must be set to use them, and the status (differential / autonomous) shown to the officers.',
        'When corrections are lost the receiver normally falls back to autonomous mode with an indication – not an error in itself, but it must be visible.',
        'A beacon receiver needs the right station (automatic or manual selection); a wrong or distant station gives poorer corrections.',
        'SBAS coverage is regional – outside a service area SBAS mode adds nothing.']) +
      NF2() + H('HDOP in practice') + L([
        'HDOP depends on <b>geometry</b>: satellites spread round the sky give low HDOP; satellites bunched in one part of the sky give high HDOP.',
        'Masts, funnels, cranes and cargo can block part of the sky and raise HDOP – a siting issue, not a receiver fault.',
        'HDOP and position-loss alarm limits are set in the receiver / ECDIS per maker and company procedure.']) + NOTE
    ],
    ['antenna', '📡', 'Antenna siting & cables', () =>
      H('Antenna siting') + L([
        'Clear view of the sky down to low elevation all round; avoid masts, funnels and large structures shadowing the antenna.',
        'Keep away from the radar beam, satcom (VSAT / Inmarsat / L-band) antennas and HF whips; follow the maker’s minimum separation distances.',
        'Mount rigidly – vibration and a loose mast top give noisy positions. For GNSS compasses the antenna baseline and alignment to the ship’s centre line are critical.',
        'Record the antenna position relative to the conning position / reference point – ECDIS and AIS need these offsets (AIS internal and external antenna positions).',
        'Reflections from nearby structures and the sea (<b>multipath</b>) degrade accuracy – higher, clearer positions are better.']) +
      NF3() + H('Cables and connectors') + L([
        'Most antennas are <b>active</b> (built-in low-noise amplifier) and are powered with DC <b>through the coax</b>; a short or open cable shows as “antenna fault” or “no satellites”.',
        'Coax loss rises with length and frequency – use the cable type and maximum length allowed by the maker; avoid sharp bends and crushed cable.',
        'Water ingress in outdoor connectors is the commonest fault: use correct connectors, seal with self-amalgamating tape (and outer protection), add drip loops.',
        'Antenna splitters must pass DC to the antenna from only one receiver (the others DC-blocked), per maker.',
        'Lightning / surge protection per maker; bond as specified.']) +
      H('Quick antenna checks') + TB(['Check', 'What it tells you'], [
        ['Receiver satellite / SNR page', 'Low signal levels on all satellites point at antenna, cable or connector; low levels in one sector point at shadowing'],
        ['Antenna supply voltage at the receiver end', 'Missing or short-circuited supply points at cable or antenna fault (measure per maker with the right adapter)'],
        ['Visual inspection on deck', 'Damaged radome, loose mounting, corroded or wet connector, chafed cable'],
        ['Compare with second receiver', 'If the other receiver is fine, the fault is local to this receiver, antenna or cable']]) + NOTE
    ],
    ['jam', '⚠️', 'Jamming & spoofing', () =>
      `<p>GNSS signals arrive at very low power, so they are easy to overpower. Interference may be accidental (faulty onboard equipment, nearby transmitters) or deliberate.</p>` +
      NF4() + H('Recognising it') + L([
        '<b>Jamming</b> (interference) causes loss of fix, falling signal-to-noise, “no position” alarms – often on several receivers at once.',
        '<b>Spoofing</b> (false signals) is more dangerous: the receiver keeps a “valid” fix that is wrong – position jumps, ship shown inland or at an airport, sudden SOG/COG changes, time jumps, AIS targets all clustering.',
        'A GNSS compass or anything else that uses GNSS (time, heading, SOG) is affected at the same time.']) +
      H('What to do') + L([
        'Cross-check with radar ranges/bearings, echo sounder depth against chart, gyro heading against COG, and log speed against SOG; integrity monitoring (RAIM) in the receiver helps.',
        'Inform the OOW / Master – navigation may need to continue on radar, visual and dead reckoning.',
        'Check first that the source is not on board: a newly installed or faulty transmitter near the antenna can jam it.',
        'Report interference per flag / company procedure and record it; note that AIS, GMDSS DSC position, ECDIS and DP may all be affected together.',
        'After the event, check that receivers have recovered, the time is correct and that consumers have returned to the normal source.']) +
      H('Systems affected together') + TB(['System', 'Effect'], [
        ['ECDIS', 'Wrong or lost own-ship position; route monitoring alarms'],
        ['AIS', 'Wrong own position transmitted; other ships’ positions may also be wrong in the same area'],
        ['GMDSS DSC / satcom', 'Wrong or missing position in a distress alert unless updated manually'],
        ['VDR', 'Records the wrong data – note the times'],
        ['Gyro speed / latitude correction', 'Wrong correction input if taken from GNSS'],
        ['DP', 'GNSS position reference rejected or, worse, accepted when wrong']]) +
      `<p>See also ${A('cyber.html', 'Cyber &amp; OT Security')} for network-side threats.</p>` + NOTE
    ],
    ['outputs', '🔌', 'Outputs & sentences', () =>
      `<p>GNSS receivers send IEC 61162-1 / NMEA 0183 sentences (and IEC 61162-450 Ethernet on newer bridges). Protocol and wiring detail are in ${A('indcomms.html', 'Industrial Communications')}; decode a sentence with the ${A('network.html', 'Network &amp; Serial Calculators')}.</p>` +
      H('Common talker IDs and sentences') + TB(['Item', 'Meaning'], [
        ['GP / GL / GA / GB or BD / GN', 'GPS / GLONASS / Galileo / BeiDou / combined multi-constellation GNSS'],
        ['GGA, GNS, RMC, GLL', 'Position, fix quality, time; GNS for multi-constellation'],
        ['VTG', 'Course and speed over ground'],
        ['ZDA', 'UTC time and date'],
        ['GSA, GSV, GST', 'DOP and active satellites; satellites in view; pseudorange error statistics'],
        ['DTM', 'Datum reference in use']]) +
      L([
        'Several isolated serial outputs feed ECDIS, AIS, radar, VDR, GMDSS and others; a distribution unit or buffer is used when there are more listeners than outputs.',
        'Configure the right baud rate, sentence set and update rate at each output; many “no data” faults are configuration, not hardware.',
        'The fix quality / mode indicator must reach ECDIS and AIS – disabling it or sending a fixed “valid” flag hides failures.',
        'Some receivers also give a <b>1 PPS</b> timing pulse or alarm contacts – per maker.']) + NOTE
    ],
    ['deps', '🕸️', 'Interfaces & dependencies', () =>
      H('Who uses GNSS data') + TB(['Consumer', 'Position / speed / time use'], [
        ['ECDIS', 'Primary position, SOG/COG; secondary position source for monitoring'],
        ['AIS', 'Position, SOG, COG, UTC from external GNSS (internal GNSS as back-up)'],
        ['Radar / ARPA', 'Position for chart overlay; SOG where selected as speed source'],
        ['Autopilot / track control', 'Track control uses position and cross-track error from ECDIS'],
        ['VDR', 'Position, speed and time recorded'],
        ['GMDSS (DSC, satcom)', 'Position and time for distress alerts – lost GNSS means manual position entry'],
        ['Gyrocompass', 'Latitude and possibly speed for error correction'],
        ['DP system', 'DGNSS among the position references'],
        ['Satcom / VSAT / TV antennas', 'Position for satellite selection']]) +
      L([
        'Know, for each consumer, <b>which</b> receiver it is using now and how it is switched to the second receiver.',
        'Speed: GNSS gives SOG / COG only – not speed through the water; see ' + A('speedlog.html', 'Speed Log') + ' for STW sources.',
        'Consumer set-up is covered in ' + A('ecdis.html', 'ECDIS') + ', ' + A('ais.html', 'AIS') + ', ' + A('radar.html', 'Radar &amp; ARPA') + ', ' + A('autopilot.html', 'Autopilot') + ', ' + A('vdr.html', 'VDR / S-VDR') + ' and ' + A('gyro.html', 'Gyrocompass &amp; Heading Systems') + '; DP references in the ' + A('dpsystem.html', 'DP System guide') + '.']) +
      H('Power supply and reserve') + L([
        'GNSS receivers are normally fed from the main and emergency switchboard (bridge navigation distribution panel), often with a <b>UPS or 24 V DC battery</b> back-up.',
        'The emergency source must supply the navigational aids required by SOLAS V/19 – for 18 hours on cargo ships (SOLAS II-1 Reg. 43) and 36 hours on passenger ships (SOLAS II-1 Reg. 42).',
        'After a power interruption a receiver needs some time to regain a fix (per maker) – consumers will show “no position” meanwhile.',
        'Check UPS / battery autonomy and alarms periodically – see ' + A('upsguide.html', 'Battery &amp; UPS guide') + '.',
        'Know which breakers feed each receiver and splitter – label them, and never isolate a position sensor at sea without the OOW’s agreement.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'How many receivers the ship carries, where each receiver, antenna, splitter and beacon receiver is, and which are listed on the Record of Equipment.',
        'Receiver set-up: enabled constellations, DGNSS / SBAS mode, datum, antenna offsets, alarm limits (HDOP, position loss), output sentences and baud rates.',
        'The <b>interface diagram</b>: which consumer uses which receiver and how to change over.',
        'How to read the satellite / SNR page and interpret HDOP, fix mode and differential status.',
        'How to recognise jamming and spoofing, which systems are affected, and how to report it.',
        'Antenna cable routes, connector locations and how to check the antenna supply.',
        'How to read and check GNSS sentences with a serial listener / laptop (read-only, isolated) and the ' + A('network.html', 'NMEA decoder') + '.',
        'Power supplies, UPS / battery back-up and emergency supply for each receiver.',
        'That the officers are the users: agree every change, test or isolation with the OOW / Master and record it.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & testing', () =>
      TB(['Interval', 'Task'], [
        ['Daily', 'Check receiver status for alarms, fix mode, HDOP and satellites in use; compare positions of both receivers, ECDIS and AIS (common practice – confirm with maker / company procedure)'],
        ['Weekly / monthly', 'Check position alarms reach ECDIS / BAM, changeover between receivers and back-up power changeover (common practice – confirm with maker / company procedure)'],
        ['Periodically', 'Inspect GNSS / beacon antennas, mountings, cables and connectors for water ingress and damage (common practice – confirm with maker / company procedure)'],
        ['After any change', 'Re-check antenna siting and offsets after new antennas or structures; re-check all consumers after receiver software / firmware updates'],
        ['Annual (SOLAS V/18)', 'VDR annual performance test – includes checking that position, speed and time inputs are recorded correctly'],
        ['At safety equipment survey', 'Position-fixing equipment listed on the Record of Equipment examined by the surveyor']]) +
      L([
        'Keep software / firmware versions recorded; updates may change sentence output – re-check consumers after any update.',
        'Keep spares agreed with the maker (antenna, connectors, fuses, serial interface parts).',
        'Record GNSS outages and suspected interference with time and position.']) + NOTE
    ],
    ['trouble', '🧰', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely causes', 'Checks / actions'], [
        ['GNSS “no fix” on one receiver', 'Antenna or coax fault, water in connector, antenna power short, splitter DC problem', 'Check satellite / SNR page, antenna supply voltage, connectors, cable'],
        ['All GNSS receivers lose fix together', 'Jamming / interference, onboard emitter near antenna', 'Cross-check other position sources; note time and position; report per procedure; check onboard transmitters'],
        ['Position jumps or ship shown inland', 'Spoofing, wrong datum, multipath', 'Cross-check radar / depth / dead reckoning; check datum; report suspected spoofing'],
        ['HDOP high, poor accuracy', 'Few satellites, shadowing by structure, constellations disabled', 'Check sky view, enabled constellations, antenna siting'],
        ['Position offset by a constant amount on the chart', 'Wrong datum set in receiver, wrong antenna offsets', 'Set WGS 84; check antenna position offsets in ECDIS / AIS'],
        ['Differential status lost', 'Beacon station out of range or withdrawn, beacon antenna fault, SBAS outside coverage', 'Check beacon station selection and signal; check current lists of radio signals; accept autonomous mode with indication'],
        ['ECDIS / AIS shows no position, receiver shows fix', 'Serial link fault, wrong baud rate or sentence set, distribution unit output', 'Check data with a listener at the port; check polarity, configuration and distribution unit'],
        ['Noisy position and SOG at sea', 'Loose antenna mounting, multipath, vibration', 'Check mounting and siting; compare with second receiver'],
        ['Time wrong on bridge clocks / VDR', 'Time source receiver lost fix or wrong sentence, wrong time-zone set-up', 'Check ZDA / RMC source and set-up'],
        ['Second receiver on splitter has no fix', 'DC supplied from both receivers or from none, splitter fault', 'Check splitter DC pass / block arrangement per maker'],
        ['Loss of fix when a satcom or radio transmits', 'Interference from nearby antenna, insufficient separation', 'Check separation distances and cable routing; relocate per maker']]) + NOTE
    ],
    ['survey', '🔍', 'Survey & audit points', () =>
      L([
        '<b>Safety equipment survey</b> (Cargo Ship Safety Equipment Certificate / passenger ship safety survey): position-fixing equipment on the Record of Equipment is examined.',
        '<b>Port State Control</b> commonly checks: GNSS position and alarms working, position correct on ECDIS and AIS, datum WGS 84, GMDSS equipment receiving position.',
        'Consistency: GNSS position consistent between ECDIS, AIS and GMDSS equipment; time consistent on VDR and GMDSS.',
        'Type approval: equipment must be type-approved to IMO performance standards (SOLAS V/18); on EU-flag ships marine equipment carries the wheel mark under the Marine Equipment Directive.',
        '<b>VDR annual performance test</b> (SOLAS V/18) – the test report shows whether position inputs were recorded.',
        'ISM audits: procedures for loss of position and GNSS interference, records of reported interference, familiarisation of officers with receiver changeover.',
        'Defects that affect required equipment should be reported per company procedure and flag / class requirements; the Master may need to inform the next port.']) + NOTE
    ],
    ['refs', '📚', 'References', () =>
      TB(['Document', 'What this guide uses it for'], [
        ['SOLAS Chapter V – Safety of Navigation (Regulations 18, 19)', 'Carriage requirement for automatic position fixing, type approval, VDR annual performance test'],
        ['SOLAS Chapter IV – Radiocommunications (Regulation 18)', 'Position updating of GMDSS equipment, 4-hour manual update'],
        ['IMO performance standards for shipborne GPS, GLONASS, Galileo and BeiDou receivers and for multi-system shipborne radionavigation receivers', 'Receiver requirements – summarised qualitatively'],
        ['IEC 61108 series – Maritime navigation and radiocommunication equipment and systems: global navigation satellite systems (GNSS)', 'Receiver test standards'],
        ['IEC 61162 series (Parts 1, 450) – Maritime navigation and radiocommunication equipment and systems: digital interfaces', 'GNSS sentences, talker IDs, Ethernet multicast'],
        ['IEC 60945 – Maritime navigation and radiocommunication equipment and systems: general requirements', 'Environmental and EMC requirements']]) +
      `<p>Also referred to in the text: SOLAS Chapter II-1 Regulations 42 and 43 (emergency source of power – navigational aids for 36 h / 18 h); current lists of radio signals for DGNSS beacon stations. The makers’ manuals give the actual set-up values, cable limits and separation distances for each installation.</p>` + NOTE
    ]
  ];
  ETO.page({
    title: 'GNSS Receivers (Guide)', icon: '🛰️', accent: '#2563eb',
    subtitle: 'The ETO’s view of GNSS receivers – SOLAS V carriage, GPS / GLONASS / Galileo / BeiDou, DGNSS and SBAS, HDOP, antenna siting and cables, jamming and spoofing, outputs, interfaces, power supply, maintenance and troubleshooting.',
    refs: ['SOLAS Chapter V', 'SOLAS Chapter IV', 'IMO GNSS receiver performance standards', 'IEC 61108 series', 'IEC 61162 series', 'IEC 60945'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
