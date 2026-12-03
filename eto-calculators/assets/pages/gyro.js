(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const NOTE = '<p>General guidance only. SOLAS Chapter V as amended, the flag State, the classification society, the equipment type approval and the makers’ manuals always govern. Values labelled “common practice” must be confirmed with the maker / company procedure.</p>';

  const NF1 = () => { const D = ETO.D; const cx = 690, cy = 170, sp = k => { let p = []; for (let i = 0; i <= 240; i++) { const a = i / 240 * 6 * Math.PI, e = Math.exp(-k * a); p.push((cx + 130 * e * Math.cos(a)).toFixed(1) + ',' + (cy - 60 * e * Math.sin(a)).toFixed(1)); } return p.join(' '); };
const und = sp(0), dmp = sp(0.159);
return ETO.fig({ id: 'gyp', title: 'Mechanical gyrocompass – how it settles on the meridian', w: 900, h: 330, minw: 680,
  svg: D.box(20, 110, 100, 44, 'Ship’s AC', 'main supply', 'ac', 'pw') + D.box(20, 190, 100, 44, 'DC back-up', 'battery', 'dc', 'dc') +
    D.w('120,132 145,132 145,157', 'pw') + D.w('120,212 145,212 145,157', 'dc') + D.dot(145, 157) + `<polyline class="ar" data-p="pw dc" points="145,157 170,157" marker-end="url(#ah)"/>` +
    D.hs('se', `<circle class="sym" data-p="pw dc" cx="215" cy="157" r="42"/><ellipse cx="215" cy="157" rx="26" ry="10" fill="none" stroke="currentColor" stroke-width="2"/><line x1="183" y1="157" x2="247" y2="157" stroke="currentColor" stroke-width="2.4"/>`) +
    D.t(215, 222, 'Sensitive element', 'lb') + D.t(215, 238, 'rotor in fluid', 'bs') +
    `<polyline class="ar" data-p="pw dc" points="257,157 298,157" marker-end="url(#ah)"/>` +
    D.box(300, 130, 160, 54, 'Electronics', 'follow-up · corrections', 'el', 'el') +
    `<polyline class="ar" data-p="el" points="380,130 380,80" marker-end="url(#ah)"/>` + D.box(300, 30, 160, 48, 'Heading outputs', 'card · repeaters · HDT / ROT', 'out', 'el') +
    `<polyline class="ar" data-p="cor" points="380,240 380,186" marker-end="url(#ah)"/>` + D.box(300, 240, 160, 48, 'Speed & latitude', 'log / GNSS or manual', 'cor', 'cor') +
    D.t(690, 24, 'PATH OF THE SPIN-AXIS NORTH END (shape only)', 'zn') +
    D.hs('mer', `<line class="ax" x1="${cx}" y1="44" x2="${cx}" y2="300"/><rect class="hit" x="${cx - 8}" y="44" width="16" height="256"/>`) + D.t(cx + 6, 56, 'meridian (true N)', 'bs', 'start') +
    `<line class="ax" x1="520" y1="${cy}" x2="870" y2="${cy}"/>` + D.t(520, cy + 26, 'west of meridian', 'bs', 'start') + D.t(880, cy + 26, 'east of meridian', 'bs', 'end') +
    D.t(cx - 6, 56, 'N end tilted up', 'bs', 'end') + D.t(cx - 6, 296, 'N end tilted down', 'bs', 'end') +
    `<g data-v="s1 s2 s3">` + D.hs('start', `<circle cx="820" cy="${cy}" r="6" fill="#d97706"/>`) + D.t(826, cy - 10, 'switch-on', 'lb', 'start') + `</g>` +
    `<g data-v="s2">` + D.hs('und', `<polyline class="crv c2 dsh" points="${und}"/><polyline class="hitp" points="${und}"/>`) + D.t(612, 112, 'undamped', 'lb', 'end') + `</g>` +
    `<g data-v="s3 s4">` + D.hs('dmp', `<polyline class="crv c3" style="stroke-width:2.4" points="${dmp}"/><polyline class="hitp" points="${dmp}"/>`) + D.t(612, 112, 'damped', 'lb', 'end') + `</g>` +
    `<g data-v="s4">` + D.hs('set', `<circle cx="${cx}" cy="${cy}" r="7" fill="#16a34a"/>`) + `<line class="ax" x1="${cx + 5}" y1="${cy + 5}" x2="752" y2="250"/>` + D.t(756, 258, 'settled', 'lb', 'start') + `</g>`,
  steps: [
    { t: 'Switch-on', d: 'The rotor runs up to speed. Rigidity in space keeps its spin axis pointing wherever it happened to be – not yet north. Heading must not be used.', live: ['pw'], show: ['s1'] },
    { t: 'Gravity control – swings about the meridian', d: 'Gravity control turns the earth’s rotation into a precession that drives the spin axis towards the meridian. Without damping it would overshoot and keep swinging about the meridian.', live: ['pw'], show: ['s2'] },
    { t: 'Damping – the swing dies away', d: 'Damping makes each swing smaller, so the spin axis spirals in towards the meridian. This takes time – usually several hours for a mechanical gyro (the maker’s manual gives the real figure).', live: ['pw'], show: ['s3'] },
    { t: 'Settled – true heading', d: 'The spin axis is in the meridian. The follow-up system drives the card and outputs; the electronics apply the speed and latitude corrections. Keep the DC back-up healthy – a power break means settling again.', live: ['pw', 'el', 'cor'], show: ['s4'] }],
  keys: {
    ac: ['Ship’s AC supply', 'Normal supply to the gyro.'],
    dc: ['DC back-up', 'Many gyros keep running from a DC back-up when ship’s AC fails, to avoid a long re-settle.'],
    se: ['Sensitive element', 'The fast-spinning rotor in a sealed element (often a sphere) floating in a supporting fluid.'],
    el: ['Electronics and follow-up', 'The follow-up system keeps in line with the sensitive element and drives the card and outputs. Speed and latitude corrections are applied here.'],
    out: ['Heading outputs', 'Compass card, repeaters and serial heading (HDT / THS) and rate of turn (ROT).'],
    cor: ['Correction inputs', 'Speed (steaming) error needs ship speed; latitude (damping) error needs latitude. Manual entry or automatic from the log / GNSS – check the input is valid.'],
    mer: ['Meridian', 'The true north–south line. A settled gyro’s spin axis lies in it, so the gyro shows true heading.'],
    start: ['Start position', 'At switch-on the spin axis can point anywhere.'],
    und: ['Undamped path', 'With gravity control only, the spin axis would keep oscillating about the meridian.'],
    dmp: ['Damped path', 'Damping makes the oscillation die away so the axis settles. A damped gyro settles slightly off the meridian by an amount that depends on latitude – the latitude correction removes it.'],
    set: ['Settled', 'Rely on the heading only when the gyro reports settled.'] } }); };
  const NF2 = () => { const D = ETO.D; const outs = [['Radar / ARPA', 'HDT · ROT, fast serial', 'rad'], ['ECDIS', 'heading', 'ecd'], ['AIS', 'heading · ROT', 'ais'], ['Autopilot', 'heading · ROT', 'ap'], ['VDR', 'recorded', 'vdr'], ['Repeaters', 'steering · bearing · emerg.', 'rep']];
return ETO.fig({ id: 'gyd', title: 'Heading distribution – one source, many users', w: 730, h: 390, minw: 600,
  svg: D.box(20, 70, 150, 48, 'Gyro 1', 'gyrocompass', 'g1') + D.box(20, 150, 150, 48, 'Gyro 2', 'where fitted', 'g2') + D.box(20, 230, 150, 48, 'THD', 'transmitting compass', 'thd', '', 'alt') +
    D.pa('170,94 248,94') + D.pa('170,174 248,174') + D.pa('170,254 248,254') +
    D.box(250, 10, 170, 40, 'Supply', 'AC + DC back-up', 'sup', '', 'alt') + D.w('335,50 335,70') +
    D.box(250, 70, 170, 210, 'Distribution unit', 'changeover · comparator', 'du') +
    D.pa('335,280 335,328', 'fp') + D.box(250, 330, 170, 44, 'Alerts', 'to BAM / alarm panel', 'bam', '', 'red') +
    D.w('420,175 470,175') + D.dot(470, 175) + D.w('470,40 470,320') + outs.map((o, i) => { const c = 40 + i * 56; return D.pa(`470,${c} 518,${c}`) + (i > 0 && i < 5 ? D.dot(470, c) : '') + D.box(520, c - 22, 195, 44, o[0], o[1], o[2]); }).join(''),
  keys: {
    g1: ['Gyro 1', 'Main heading source (true heading).'],
    g2: ['Gyro 2', 'Second gyro where fitted (e.g. larger ships, DP).'],
    thd: ['Transmitting heading device', 'Usual fall-back heading for radar and AIS. Magnetic – must be corrected for deviation and variation.'],
    sup: ['Supply', 'A single distribution unit can be a common point of failure – know its supply and where its spare outputs / cards are.'],
    du: ['Heading distribution unit', 'Takes one or more gyros (often the THD too) and gives many isolated outputs. On two-gyro systems: manual or automatic changeover and a heading comparison alarm when the sources differ by more than a set limit.'],
    bam: ['Alerts', 'Power failure, gyro / follow-up failure, not settled, heading deviation, speed or latitude input invalid, output or repeater fault – handled per the bridge alert management standard on newer bridges.'],
    rad: ['Radar / ARPA', 'Heading for target vectors; high-speed serial (IEC 61162-2) where required.'],
    ecd: ['ECDIS', 'Heading for the ship symbol and radar overlay.'],
    ais: ['AIS', 'Heading and rate of turn in the position report.'],
    ap: ['Autopilot', 'Must follow the selected source after a gyro changeover.'],
    vdr: ['VDR', 'Records heading with the other sensor data.'],
    rep: ['Repeaters', 'Steering repeater at the helm, bearing repeaters on the wings, heading repeater at the emergency steering position (if provided), digital repeaters in cabins / ECR. Step-type repeaters must be realigned after a supply interruption.'] } }); };
  const NF3 = () => { const D = ETO.D; const cx = 190, cy = 200, P = (r, a) => [(cx + r * Math.sin(a * Math.PI / 180)).toFixed(1), (cy - r * Math.cos(a * Math.PI / 180)).toFixed(1)];
const arc = (r, a1, a2) => { const p = P(r, a1), q = P(r, a2); return `M${p[0]} ${p[1]}A${r} ${r} 0 0 1 ${q[0]} ${q[1]}`; };
const ln = (a, r) => { const q = P(r, a); return `M${cx} ${cy}L${q[0]} ${q[1]}`; };
const tk = [...Array(12)].map((_, i) => { const p = P(150, i * 30), q = P(142, i * 30); return `M${p[0]} ${p[1]}L${q[0]} ${q[1]}`; }).join('');
return ETO.fig({ id: 'cmp', title: 'Compass, magnetic and true heading', w: 800, h: 380, minw: 620,
  svg: `<circle cx="${cx}" cy="${cy}" r="150" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="${tk}" stroke="currentColor" stroke-width="1.6"/>` +
    D.t(352, 205, 'E', 'zn') + D.t(cx, 368, 'S', 'zn') + D.t(28, 205, 'W', 'zn') +
    D.hs('tn', `<path class="crv c1" style="stroke-width:2.6" d="${ln(0, 150)}"/><path class="hitp" d="${ln(0, 150)}"/>`) + D.t(cx, 40, 'TN', 'lb') +
    D.hs('mn', `<path class="crv c2" style="stroke-width:2.6" d="${ln(-12, 150)}"/><path class="hitp" d="${ln(-12, 150)}"/>`) + D.t(P(162, -12)[0], P(162, -12)[1], 'MN', 'lb') +
    D.hs('cn', `<path class="crv c3" style="stroke-width:2.6" d="${ln(-24, 150)}"/><path class="hitp" d="${ln(-24, 150)}"/>`) + D.t(P(164, -25)[0], P(164, -25)[1], 'CN', 'lb') +
    D.hs('var', `<path class="crv c2" style="stroke-width:5" d="${arc(118, -12, 0)}"/><path class="hitp" d="${arc(118, -12, 0)}"/>`) +
    D.hs('dev', `<path class="crv c3" style="stroke-width:5" d="${arc(118, -24, -12)}"/><path class="hitp" d="${arc(118, -24, -12)}"/>`) +
    D.t(16, 24, 'angles exaggerated', 'bs', 'start') + D.t(16, 40, '– not to scale', 'bs', 'start') + D.t(212, 72, 'variation', 'bs', 'start') + D.t(112, 96, 'deviation', 'bs', 'end') +
    D.hs('sh', `<path class="crv" style="stroke:var(--ink);stroke-width:3.4" d="${ln(60, 140)}" marker-end="url(#ah)"/><path class="hitp" d="${ln(60, 140)}"/>`) + D.t(P(150, 60)[0], +P(150, 60)[1] - 8, 'ship’s head', 'lb', 'start') +
    D.hs('th', `<path class="crv c1" style="stroke-width:2" d="${arc(62, 0, 60)}"/><path class="hitp" d="${arc(62, 0, 60)}"/>`) + D.t(198, 128, 'true heading', 'bs', 'start') +
    `<circle cx="${cx}" cy="${cy}" r="4" fill="currentColor"/>` +
    D.box(440, 30, 230, 48, 'Compass heading', 'read on the compass / THD', 'ch', '', 'alt') +
    D.pa('555,78 555,136') + D.t(567, 104, 'deviation (E +, W −)', 'lb', 'start') + D.t(567, 120, 'from the deviation card', 'bs', 'start') +
    D.box(440, 138, 230, 48, 'Magnetic heading', '', 'mh', '', 'alt') +
    D.pa('555,186 555,244') + D.t(567, 212, 'variation (E +, W −)', 'lb', 'start') + D.t(567, 228, 'from the chart / GNSS model', 'bs', 'start') +
    D.box(440, 246, 230, 48, 'True heading', '', 'thb', '', 'grn') +
    D.t(440, 326, 'THD sentence HDG: heading + deviation + variation fields', 'bs', 'start') + D.t(440, 346, 'HDT / THS: true heading', 'bs', 'start'),
  keys: {
    tn: ['True north (TN)', 'The geographic meridian – what a settled gyrocompass points to.'],
    mn: ['Magnetic north (MN)', 'Direction of the earth’s magnetic field at the ship’s position.'],
    cn: ['Compass north (CN)', 'Where the compass card actually points: magnetic north disturbed by the ship’s own magnetism.'],
    var: ['Variation', 'Angle between true and magnetic north – depends on position; taken from the chart or the GNSS receiver’s model. A wrong variation shifts the “true” heading by the same amount.'],
    dev: ['Deviation', 'Angle between magnetic and compass north – caused by the ship’s own magnetism and changes with heading. Reduced by the compass adjuster; the residual is on the deviation card. Respect every equipment’s compass safe distance (IEC 60945).'],
    sh: ['Ship’s head', 'The direction the ship is heading.'],
    th: ['True heading', 'Angle from true north to the ship’s head.'],
    ch: ['Compass heading', 'What the standard magnetic compass (or a THD on it) indicates.'],
    mh: ['Magnetic heading', 'Compass heading corrected for deviation.'],
    thb: ['True heading', 'Magnetic heading corrected for variation. Only this may be fed to equipment that expects true heading (HDT / THS).'] } }); };
  const NF4 = () => { const D = ETO.D; return ETO.fig({ id: 'rot', title: 'Rate of turn – derived from the change of heading', w: 880, h: 340, minw: 640,
  svg: `<path class="ax" d="M60 24V150H460"/>` + D.t(54, 34, 'heading', 'bs', 'end') +
    `<path class="ax" d="M60 190V320M60 262H460"/>` + D.t(54, 200, 'ROT', 'bs', 'end') + D.t(460, 336, 'time →', 'bs', 'end') +
    `<line x1="180" y1="30" x2="180" y2="318" stroke="currentColor" stroke-dasharray="3 5" opacity=".45"/><line x1="340" y1="30" x2="340" y2="318" stroke="currentColor" stroke-dasharray="3 5" opacity=".45"/>` +
    D.hs('hdg', `<polyline class="crv c3" points="60,130 180,130 340,50 460,50"/><polyline class="hitp" points="60,130 180,130 340,50 460,50"/>`) +
    D.t(120, 122, 'steady', 'bs') + D.t(262, 76, 'turning to starboard', 'bs', 'end') + D.t(400, 42, 'new heading', 'bs') +
    D.hs('rv', `<polyline class="crv c1" points="60,262 180,262 196,218 324,218 340,262 460,262"/><polyline class="hitp" points="60,262 180,262 196,218 324,218 340,262 460,262"/>`) +
    D.t(260, 210, 'constant rate', 'bs') + D.t(66, 254, '+ starboard', 'bs', 'start') + D.t(66, 282, '− port', 'bs', 'start') +
    D.hs('ind', `<path class="sym" d="M520 150A90 90 0 0 1 700 150Z"/><path d="M610 66v10M546 86l7 7M674 86l-7 7M528 150h10M692 150h-10" stroke="currentColor" stroke-width="2"/><line class="ptr" x1="610" y1="150" x2="660" y2="86"/><circle cx="610" cy="150" r="6" fill="currentColor"/>`) +
    D.t(610, 58, '0', 'lb') + D.t(530, 170, 'PORT', 'zn', 'start') + D.t(690, 170, 'STBD', 'zn', 'end') + D.t(610, 188, 'ROT indicator', 'lb') +
    D.box(530, 250, 160, 48, 'Gyro / FOG', 'ROT sentence', 'src') + D.pa('610,250 610,198') +
    D.pa('690,274 728,274') + D.box(730, 250, 140, 48, 'Other users', 'autopilot · AIS · VDR', 'usr'),
  keys: {
    hdg: ['Heading', 'Steady, then changing during the turn, then steady on the new heading.'],
    rv: ['Rate of turn', 'Rate of change of heading in degrees per minute: zero while the heading is steady, positive turning to starboard, negative turning to port.'],
    ind: ['ROT indicator', 'Analogue or digital, often at the conning position and bridge wings. Required on ships of 50 000 GT and upwards (SOLAS V/19). A steady reading while the heading is steady points at a zero offset or a frozen input.'],
    src: ['ROT source', 'Usually derived from the gyro or FOG and sent in the ROT sentence.'],
    usr: ['Other users', 'Autopilot / track control (turns at a set rate or radius), AIS (rate-of-turn field), VDR (recorded) and some radars (heading stabilisation, per maker).'] } }); };
  const S = [
    ['overview', '🧭', 'Overview', () =>
      `<p><b>Heading</b> is the one sensor value that almost every bridge system needs: radar and ARPA, ECDIS, AIS, the autopilot, the VDR, satcom antennas and (on DP vessels) the DP system. This guide covers the heading sensors – <b>gyrocompass</b> (mechanical and fibre-optic), <b>magnetic compass and transmitting heading device (THD)</b> – plus the <b>rate-of-turn</b> indicator and the repeaters and distribution units that carry heading round the ship. The navigating officers use the heading; the <b>ETO</b> normally looks after the sensors, their power supplies, interfaces and distribution.</p>` +
      H('Heading sensors covered') + TB(['Sensor', 'What it provides'], [
        ['Mechanical gyrocompass', 'True heading by non-magnetic means from a north-seeking spinning rotor; often also rate of turn'],
        ['Fibre-optic gyro (FOG) / solid-state gyro', 'True heading from optical rotation sensing; often heading, roll, pitch and rate of turn in one unit'],
        ['Standard magnetic compass', 'Magnetic (compass) heading independent of any power supply'],
        ['Transmitting heading device (THD)', 'Heading transmitted electronically to radar, plotting aid and AIS'],
        ['Rate-of-turn indicator', 'Rate of change of heading, usually derived from the gyro']]) +
      H('Why the ETO cares') + L([
        'One wrong or frozen heading can corrupt radar target vectors, ECDIS radar overlay, AIS reports, autopilot steering and VDR records at the same time.',
        'Most faults are not in the sensitive element itself but in <b>power, cabling, repeaters, serial interfaces and distribution / changeover units</b> – the ETO’s home ground.',
        'Mechanical gyros need hours to settle after a power loss, so the <b>back-up supply</b> matters as much as the gyro.',
        'Serial data uses NMEA 0183 / IEC 61162-1 (and Ethernet IEC 61162-450 on newer bridges) – see ' + A('indcomms.html', 'Industrial Communications') + ' and the ' + A('network.html', 'Network &amp; Serial Calculators') + '.']) +
      `<p>Related guides: ${A('gnss.html', 'GNSS Receivers')}, ${A('speedlog.html', 'Speed Log')}, ${A('radar.html', 'Radar &amp; ARPA')}, ${A('ecdis.html', 'ECDIS')}, ${A('ais.html', 'AIS')}, ${A('autopilot.html', 'Autopilot – Heading &amp; Track Control')}, ${A('vdr.html', 'VDR / S-VDR')}, ${A('bam.html', 'Bridge Alert Management')}, ${A('steering.html', 'Steering Gear')} and ${A('dpsystem.html', 'DP System')}.</p>` + NOTE
    ],
    ['solas', '📜', 'SOLAS V carriage', () =>
      `<p>SOLAS Chapter V, <b>Regulation 19</b> sets the carriage requirements for shipborne navigational systems and equipment, stepped by ship size (gross tonnage) and ship type. <b>Regulation 18</b> requires the equipment to be type-approved and to conform to performance standards not inferior to those adopted by IMO, and requires it to be maintained. Below are the heading-related rows only – always check the current consolidated text, flag requirements and the ship’s Record of Equipment.</p>` +
      TB(['Applies to (SOLAS V/19)', 'Heading-related equipment'], [
        ['All ships irrespective of size', 'Properly adjusted standard magnetic compass (or other means independent of any power supply) to determine heading and display the reading at the main steering position; a pelorus or compass bearing device (or other means) to take bearings; means of correcting heading and bearings to true at all times'],
        ['150 GT and upwards and passenger ships irrespective of size', 'Spare magnetic compass interchangeable with the standard compass (or other means)'],
        ['300 GT and upwards and passenger ships irrespective of size', 'Properly adjusted transmitting heading device (or other means) to transmit heading information for input to the radar, plotting aid and AIS'],
        ['500 GT and upwards', 'Gyrocompass (or other means) to determine and display heading by shipborne non-magnetic means and transmit it to radar, plotting aid and AIS; gyro compass heading repeater (or other means) to supply heading at the emergency steering position, if provided; gyro compass bearing repeater (or other means) to take bearings over an arc of the horizon of 360° (ships below 1 600 GT: as far as possible)'],
        ['50 000 GT and upwards', 'Rate-of-turn indicator (or other means) to determine and display the rate of turn']]) +
      L([
        'A ship of 500 GT and upwards therefore normally has both a gyrocompass <b>and</b> a magnetic compass with THD – the THD is the usual fall-back heading for radar and AIS.',
        'Radar, AIS and ECDIS carriage are also in Regulation 19 – they are not heading sensors but they <b>consume</b> heading; see ' + A('radar.html', 'Radar &amp; ARPA') + ', ' + A('ais.html', 'AIS') + ' and ' + A('ecdis.html', 'ECDIS') + '.',
        'High-speed craft, offshore units and non-SOLAS vessels may follow other codes (HSC Code, MODU Code, flag rules) – check the applicable certificate.',
        'Equipment fitted beyond the minimum (e.g. a second gyro) still has to be kept working if it is listed on the Record of Equipment or used for an approved function (e.g. DP).',
        'The emergency source of electrical power must supply the navigational aids required by Regulation V/19 (SOLAS II-1 Reg. 43 for cargo ships – 18 hours; Reg. 42 for passenger ships – 36 hours).']) + NOTE
    ],
    ['gyro', '🌀', 'Gyrocompass principle', () =>
      `<p>A mechanical gyrocompass uses a fast-spinning rotor whose spin axis is made <b>north-seeking</b> by gravity control and damping, so that it settles in the meridian and indicates <b>true</b> heading – not affected by the ship’s magnetism.</p>` +
      NF1() + H('Principle and settling') + L([
        'Two gyroscopic properties are used: <b>rigidity in space</b> (a free spinning rotor keeps its axis pointing in a fixed direction in space) and <b>precession</b> (a torque applied to the spin axis makes it turn at right angles to the torque).',
        '<b>Gravity control</b> converts the earth’s rotation into a precession that drives the spin axis towards the meridian; <b>damping</b> makes the resulting oscillation about the meridian die away so that the axis settles.',
        'In most marine gyros the rotor sits in a sealed <b>sensitive element</b> (often a sphere) floating in a supporting fluid, kept in line with the follow-up system that drives the compass card and the outputs.',
        '<b>Settling time</b>: after switch-on (or after a power interruption) the gyro needs time to settle on the meridian. The IMO performance standard sets a limit; the real figure is in the maker’s manual – usually several hours for a mechanical gyro. Heading must not be relied on until the gyro reports settled.',
        'Many gyros keep running from a DC back-up supply when ship’s AC fails, precisely to avoid a long re-settle.']) +
      H('Errors and correction inputs') + TB(['Error', 'Cause', 'Correction input'], [
        ['Speed (steaming) error', 'The north-south component of ship speed adds to the earth’s rotation; error grows with speed, is greatest on north/south courses, zero on east/west, and grows with latitude', 'Ship speed – manual entry or automatic from speed log or GNSS'],
        ['Latitude (damping) error', 'Damped gyros settle slightly off the meridian by an amount that depends on latitude', 'Latitude – manual entry or automatic from GNSS'],
        ['Ballistic / acceleration errors', 'Speed and course changes temporarily disturb the sensitive element', 'Designed out by the maker; allow the gyro to steady after large manoeuvres'],
        ['Residual / installation error', 'Lubber line misalignment, sensitive element ageing', 'Gyro error determined by bearings / azimuths, entered or corrected per maker']]) +
      L([
        'If speed or latitude inputs come from GNSS or the log and that source fails, many gyros fall back to the last value or to manual – check that the correction input is valid (see Troubleshooting).',
        'Speed input should be the source the maker specifies for the correction – see ' + A('speedlog.html', 'Speed Log') + ' and ' + A('gnss.html', 'GNSS Receivers') + ' for STW / SOG sources.',
        'Gyro error (the difference between gyro heading and true) is found by the navigating officers from bearings and azimuths and recorded; a growing or changing error is the ETO’s cue to investigate.']) + NOTE
    ],
    ['outputs', '🔁', 'Repeaters, outputs & alarms', () =>
      NF2() + H('Outputs') + TB(['Output', 'Notes'], [
        ['Serial heading (IEC 61162-1 / NMEA 0183)', 'True heading sentences (e.g. HDT, THS) and rate of turn (ROT); several independent isolated outputs for radar, ECDIS, AIS, autopilot, VDR'],
        ['High-speed serial (IEC 61162-2)', 'Faster update rate for radar / ARPA, autopilot and DP where required'],
        ['Step-by-step output', 'Older repeaters and radars; a defined number of steps per degree (commonly 1/6° per step – confirm with maker); repeaters must be aligned to the master after any interruption'],
        ['Synchro output', 'Older analogue repeaters and radars; needs reference voltage'],
        ['Heading on Ethernet (IEC 61162-450)', 'On integrated bridges, distributed as multicast datagrams']]) +
      H('Repeaters') + L([
        '<b>Steering repeater</b> at the helm; <b>bearing repeaters</b> on the bridge wings for taking bearings; <b>heading repeater at the emergency steering position</b> (SOLAS V/19, 500 GT and upwards, if provided); digital repeaters in cabins / ECR.',
        'Step-type repeaters only count steps: after a supply interruption they can show a wrong but steady heading until realigned to the master per maker. Digital (serial) repeaters normally recover on their own.',
        'Bridge-wing repeaters are exposed – check lighting, dimming, seals and that the bearing ring turns freely.']) +
      H('Heading distribution and changeover') + L([
        '<b>Heading distribution / interface units</b> take one or more gyros (and often the THD) and provide many isolated outputs.',
        'On two-gyro systems they include a <b>changeover</b> (manual or automatic) and a <b>heading comparison</b> alarm when the sources differ by more than a set limit.',
        'When changing gyro, the autopilot and other consumers must follow the selected source – check that radar, AIS and ECDIS all show the same heading afterwards.',
        'A single distribution unit can be a common point of failure – know its supply and where its spare outputs / cards are.']) +
      H('Typical gyro alarms') + L([
        'Power failure / supply changeover to DC back-up; low back-up battery.',
        'Gyro failure / follow-up failure / sensitive element fault; not settled.',
        'Heading deviation between two heading sources (comparator).',
        'Speed or latitude input invalid / timed out.',
        'Output or repeater fault.',
        'On newer bridges, alerts are handled in line with the IMO performance standard for bridge alert management – see ' + A('bam.html', 'Bridge Alert Management') + '.']) + NOTE
    ],
    ['magthd', '🧲', 'Magnetic compass & THD', () =>
      H('Magnetic compass') + L([
        'The <b>standard magnetic compass</b> is the heading reference that works <b>without electrical power</b>. It indicates compass heading; true heading = compass heading corrected for <b>deviation</b> (ship’s own magnetism, varies with heading) and <b>variation</b> (local earth’s field, from the chart).',
        'Deviation is reduced by a <b>compass adjuster</b> using correctors and the residual is recorded on a <b>deviation card</b>; when and how the compass is adjusted is set by flag / company requirements.',
        'Deviation changes after structural work, cargo of magnetic material, new electrical equipment or cables near the compass. Every equipment maker states a <b>compass safe distance</b> (marked per IEC 60945) – respect it when installing anything on the bridge or monkey island.',
        'Compass lighting is often from the emergency supply – a classic defect item.',
        'The spare magnetic compass (150 GT and upwards and passenger ships, SOLAS V/19) must be interchangeable with the standard compass – keep it stowed and protected.']) +
      NF3() + H('Transmitting heading device (THD)') + L([
        'A THD transmits heading electronically (IEC 61162 output). A <b>transmitting magnetic compass</b> uses a sensor (e.g. fluxgate or optical pick-up) on the standard compass; its heading is magnetic and must be corrected for deviation and variation before use as true heading.',
        'Smaller ships use the THD to feed radar, plotting aid and AIS where no gyro is required (300 GT and upwards, SOLAS V/19). The IMO performance standard for THDs covers accuracy and outputs.',
        'The magnetic heading sentence HDG carries heading with deviation and variation fields; HDT / THS carry true heading – check which one each consumer expects.',
        'Variation can be entered manually or taken from GNSS (from the receiver’s model); a wrong variation shifts the “true” heading by the same amount.']) +
      H('GNSS compass') + L([
        'GNSS (satellite) compasses with two or more antennas derive heading from carrier phase; they are used as heading sensors on many ships – use only within their type approval.',
        'They share GNSS vulnerabilities (jamming / spoofing, poor sky view); the antenna baseline and alignment to the ship’s centre line are critical – see ' + A('gnss.html', 'GNSS Receivers') + '.']) + NOTE
    ],
    ['fog', '💡', 'Fibre-optic gyro', () =>
      `<p>Solid-state gyros measure rotation without a spinning rotor. The most common on ships is the <b>fibre-optic gyro (FOG)</b>.</p>` +
      H('Principle') + L([
        'A FOG measures rotation using the <b>Sagnac effect</b>: light sent both ways round a coil of optical fibre arrives with a phase difference proportional to rotation rate.',
        'Three rotation sensors plus accelerometers form an inertial unit that finds north from the earth’s rotation (gyrocompassing).',
        'Ring-laser gyros work on the same principle with a laser cavity.']) +
      H('Mechanical gyro versus FOG') + TB(['Item', 'Mechanical gyro', 'Fibre-optic gyro'], [
        ['Moving parts', 'Spinning rotor, follow-up system, supporting fluid', 'No spinning rotor and no supporting fluid'],
        ['Settling', 'Typically several hours (per maker)', 'Short settling (per maker)'],
        ['Routine maintenance', 'Sensitive element and fluid service per maker running hours; fans and filters', 'Little routine maintenance; fans, filters and connections'],
        ['Outputs', 'Heading, often ROT', 'Often heading, roll, pitch and rate of turn in one unit'],
        ['Corrections', 'Speed and latitude inputs', 'Speed / latitude input requirements per maker and type approval']]) +
      L([
        'Settling time, accuracy, latitude limits and speed / latitude input requirements are per maker and type approval.',
        'Roll / pitch outputs are often used by radar, satcom stabilisation and DP motion compensation – a FOG fault can therefore affect more than heading.',
        'FOG units are normally replaced or returned to the maker as a unit rather than repaired on board (common practice – confirm with maker / company procedure).']) + NOTE
    ],
    ['rot', '↪️', 'Rate of turn', () =>
      L([
        '<b>Rate of turn (ROT)</b> is the rate of change of heading in <b>degrees per minute</b>; it is usually derived from the gyro or FOG and sent in the ROT sentence (negative = turning to port).',
        'SOLAS V/19 requires a rate-of-turn indicator (or other means) on ships of <b>50 000 GT and upwards</b>; the IMO performance standard for rate-of-turn indicators covers display and accuracy.',
        'It is displayed on a ROT indicator (analogue or digital, often at the conning position and bridge wings), used by autopilot / track control for turns and sent to AIS (where available) and the VDR.',
        'A ROT indicator that reads a steady value while the heading is steady points at a zero offset or a stale / frozen input – compare with the heading trend.']) +
      NF4() + H('Where ROT goes') + TB(['Consumer', 'Use of ROT'], [
        ['ROT indicator', 'Displays rate of turn to the conning officer'],
        ['Autopilot / track control', 'Controls turns at a set rate or radius; damping of heading control'],
        ['AIS', 'Rate of turn field in the position report (where a ROT source is connected)'],
        ['VDR', 'Recorded with other sensor data'],
        ['Radar / ARPA', 'Some radars use ROT for heading stabilisation during turns (per maker)']]) +
      `<p>See ${A('autopilot.html', 'Autopilot – Heading &amp; Track Control')} and ${A('ais.html', 'AIS')}.</p>` + NOTE
    ],
    ['deps', '🕸️', 'Interfaces & dependencies', () =>
      H('Data in and out') + TB(['Direction', 'Data', 'Typical source / consumer'], [
        ['In', 'Ship speed for speed error correction', 'Speed log (VBW / VHW) or GNSS (VTG / RMC), or manual'],
        ['In', 'Latitude for latitude error correction', 'GNSS (GGA / GNS / RMC), or manual'],
        ['In (THD)', 'Variation', 'Manual or GNSS'],
        ['Out', 'True heading (HDT / THS), ROT', 'Radar / ARPA, ECDIS, AIS, autopilot, VDR, satcom antennas, DP'],
        ['Out', 'Step / synchro heading', 'Older repeaters and radars'],
        ['Out', 'Alarms / alerts', 'Bridge alert management, VDR, alarm system']]) +
      H('Who uses heading') + TB(['Consumer', 'Use of heading'], [
        ['Radar / ARPA', 'Stabilised (north-up / course-up) display and true target vectors'],
        ['ECDIS', 'Ship symbol orientation and radar overlay'],
        ['AIS', 'Heading and ROT in the position report'],
        ['Autopilot / track control', 'Heading is the controlled variable; heading monitor compares two sources'],
        ['VDR', 'Heading recorded'],
        ['DP system', 'Multiple gyros voted / compared'],
        ['Satcom / VSAT / TV antennas', 'Heading for antenna stabilisation / pointing'],
        ['Anemometer', 'Heading for true wind calculation']]) +
      L([
        'One heading source failing can therefore raise alarms on many systems at once – start fault finding at the <b>gyro and distribution unit</b>.',
        'Know, for each consumer, <b>which</b> heading source it is using now and how it is switched to the back-up.',
        'Protocol detail (sentences, RS-422 wiring, IEC 61162-450 networks) is in ' + A('indcomms.html', 'Industrial Communications') + '; decode sentences with the ' + A('network.html', 'Network &amp; Serial Calculators') + '.',
        'DP sensor redundancy and voting are covered in the ' + A('dpsystem.html', 'DP System guide') + '; consumer set-up in ' + A('radar.html', 'Radar &amp; ARPA') + ', ' + A('ecdis.html', 'ECDIS') + ', ' + A('ais.html', 'AIS') + ', ' + A('autopilot.html', 'Autopilot') + ' and ' + A('vdr.html', 'VDR / S-VDR') + '; true wind in ' + A('anemometer.html', 'Anemometer &amp; Wind Sensors') + '.']) +
      H('Power supply and reserve') + L([
        'Gyros are normally fed from the main and emergency switchboard (bridge navigation distribution panel), often with an automatic changeover and a <b>UPS or 24 V DC battery</b> back-up.',
        'The emergency source must supply the navigational aids required by SOLAS V/19 – for 18 hours on cargo ships (SOLAS II-1 Reg. 43) and 36 hours on passenger ships (SOLAS II-1 Reg. 42).',
        'Mechanical gyros benefit from an uninterrupted supply – a short black-out without back-up can mean hours of re-settling.',
        'Check UPS / battery autonomy and alarms periodically – see ' + A('upsguide.html', 'Battery &amp; UPS guide') + '.',
        'Know which breakers feed each gyro, distribution unit and repeater – label them, and never isolate a heading sensor at sea without the OOW’s agreement.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'Which heading sensors the ship carries, where each gyro, compass, THD, distribution unit and repeater is, and which are required by SOLAS V/19 for this ship (Record of Equipment).',
        'How to start, stop and change over the gyros; how long each gyro needs to settle; what happens on power failure; how speed and latitude corrections are fed and from where.',
        'The <b>heading interface diagram</b>: every talker, listener, distribution / changeover unit, repeater, baud rate and sentence – and which consumer uses which source.',
        'How to read gyro error from the bridge compass error records and how to apply a correction per maker.',
        'How to realign step repeaters to the master after a supply interruption.',
        'Magnetic compass basics: deviation, variation, deviation card, compass lighting, and compass safe distances before installing any new equipment on the bridge or monkey island.',
        'THD set-up: variation source, magnetic vs true output, and where it is used as back-up.',
        'How to read and check heading sentences with a serial listener / laptop (read-only, isolated) and the ' + A('network.html', 'NMEA decoder') + '.',
        'Power supplies, UPS / battery back-up and emergency supply for each gyro.',
        'That the officers are the users: agree every change, test or isolation with the OOW / Master and record it.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & testing', () =>
      TB(['Interval', 'Task'], [
        ['Each watch / daily', 'Gyro and magnetic compass error determined and recorded by the navigating officers (seamanship practice; company procedure); ETO follows up on any trend'],
        ['Daily', 'Check gyro status page for alarms and settled status; compare heading on gyro, repeaters, radar, ECDIS, AIS and autopilot (common practice – confirm with maker / company procedure)'],
        ['Weekly / monthly', 'Check repeater alignment (including emergency steering position), heading comparator alarm, gyro changeover and back-up power changeover (common practice – confirm with maker / company procedure)'],
        ['Periodically', 'Check compass and repeater lighting and dimming; check bridge-wing repeater seals; check speed and latitude correction inputs are valid (common practice – confirm with maker / company procedure)'],
        ['Per maker running hours', 'Mechanical gyro: supporting fluid and sensitive element service or replacement; fan and filter cleaning'],
        ['Per maker', 'Fibre-optic gyro: fans, filters, connections and any maker-specified checks'],
        ['After any change', 'Check magnetic compass deviation after structural or electrical changes near the compass; re-check all consumers after gyro software / firmware updates'],
        ['Per flag / company', 'Magnetic compass adjustment and new deviation card by a compass adjuster'],
        ['Annual (SOLAS V/18)', 'VDR annual performance test – includes checking that heading and ROT inputs are recorded correctly'],
        ['At safety equipment survey', 'Heading equipment listed on the Record of Equipment examined by the surveyor']]) +
      L([
        'Keep software / firmware versions recorded; updates may change sentence output – re-check consumers after any update.',
        'Keep spares agreed with the maker (fuses, supporting fluid if applicable, serial interface cards, repeater parts).',
        'Record every gyro stop / start and settling in the log so that a re-settling period can be explained later.']) + NOTE
    ],
    ['trouble', '🧰', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely causes', 'Checks / actions'], [
        ['Gyro heading wrong by a constant amount', 'Gyro not settled, speed / latitude input wrong or frozen, wrong correction entered', 'Check settled status, speed and latitude inputs and source; compare with compass error from bearings'],
        ['Gyro heading wanders after a black-out', 'Gyro restarted and is re-settling', 'Use second gyro / THD and magnetic compass; inform OOW; wait settling time per maker; check why back-up supply did not hold'],
        ['Gyro error changes with speed or course', 'Speed correction not applied or wrong speed source', 'Check speed input value and source against log / GNSS; check manual / auto setting'],
        ['Repeater differs from master gyro', 'Step repeater lost alignment, step / synchro wiring fault', 'Realign repeater to master per maker; check wiring and supply'],
        ['Emergency steering position repeater blank', 'Supply or fuse, cable damage in steering gear room, output card fault', 'Check supply and fuse, output from distribution unit, cable and connections'],
        ['Heading deviation alarm between gyros', 'One gyro drifting or failed, wrong source on one consumer', 'Compare both against compass error; change over to good gyro; investigate faulty unit'],
        ['Radar / ECDIS heading frozen, other displays OK', 'Lost serial link or listener port, wrong baud rate', 'Check heading data with a listener at the port; check polarity, distribution unit output, configuration'],
        ['AIS shows wrong heading or no heading', 'Heading not connected or wrong sentence / talker to AIS', 'Check AIS sensor port configuration and data; see AIS guide'],
        ['THD heading differs from gyro by a steady amount', 'Variation wrong or missing, deviation changed, magnetic vs true confusion', 'Check variation source and value, deviation card, HDG vs HDT set-up'],
        ['Magnetic compass deviation changed', 'New equipment or cables near compass, structural work, magnetic cargo', 'Check compass safe distances of recent installations; report for compass adjustment'],
        ['Gyro on DC back-up alarm', 'AC supply lost or changeover fault', 'Check AC supply and breaker; check back-up battery state and charger; restore AC before battery runs down'],
        ['ROT indicator reads a value with steady heading', 'Zero offset, stale or frozen input', 'Compare with heading trend; check ROT source and data; calibrate per maker']]) + NOTE
    ],
    ['survey', '🔍', 'Survey & audit points', () =>
      L([
        '<b>Safety equipment survey</b> (Cargo Ship Safety Equipment Certificate / passenger ship safety survey): heading equipment on the Record of Equipment is examined – gyro, standard and spare magnetic compass, THD, repeaters, ROT indicator where required.',
        '<b>Port State Control</b> commonly checks: gyro and magnetic compass error records, deviation card, compass lighting, gyro repeaters working (including emergency steering position), heading correct on radar, ECDIS and AIS.',
        'Consistency: same heading on gyro, repeaters, radar, ECDIS, AIS and autopilot.',
        'Type approval: equipment must be type-approved to IMO performance standards (SOLAS V/18); on EU-flag ships marine equipment carries the wheel mark under the Marine Equipment Directive.',
        'Maintenance records: maker service reports (gyro), PMS entries, defect reports and how temporary failures were reported.',
        '<b>VDR annual performance test</b> (SOLAS V/18) – the test report shows whether heading inputs were recorded.',
        'ISM audits: procedures for loss of heading, gyro changeover and familiarisation of officers with heading source selection.',
        'Defects that affect required equipment should be reported per company procedure and flag / class requirements; the Master may need to inform the next port.']) + NOTE
    ],
    ['refs', '📚', 'References', () =>
      TB(['Document', 'What this guide uses it for'], [
        ['SOLAS Chapter V – Safety of Navigation (Regulations 18, 19)', 'Carriage requirements by ship size, type approval and performance standards, VDR annual performance test'],
        ['IMO Resolution A.424(XI) – Performance standards for gyro-compasses', 'Gyrocompass requirements (settling, accuracy, outputs) – summarised qualitatively'],
        ['IMO Resolution MSC.116(73) – Performance standards for marine transmitting heading devices (THDs)', 'THD function and outputs'],
        ['ISO 8728 – Ships and marine technology – Marine gyro-compasses', 'Gyrocompass design and test – background'],
        ['IEC 61162 series (Parts 1, 2, 450) – Maritime navigation and radiocommunication equipment and systems: digital interfaces', 'Heading sentences, standard and high-speed serial, Ethernet multicast'],
        ['IEC 60945 – Maritime navigation and radiocommunication equipment and systems: general requirements', 'Environmental and EMC requirements, compass safe distance marking']]) +
      `<p>Also referred to in the text: SOLAS Chapter II-1 Regulations 42 and 43 (emergency source of power – navigational aids for 36 h / 18 h); IMO performance standards for magnetic compasses, for rate-of-turn indicators and for bridge alert management (BAM). The makers’ manuals give the actual settling times, intervals and set-up values for each installation.</p>` + NOTE
    ]
  ];
  ETO.page({
    title: 'Gyrocompass & Heading Systems (Guide)', icon: '🧭', accent: '#1d4ed8',
    subtitle: 'The ETO’s view of heading sensors – SOLAS V carriage, gyrocompass principle, settling and speed / latitude correction, repeaters and heading distribution, magnetic compass and THD, fibre-optic gyro, rate of turn, interfaces, power supply, maintenance and troubleshooting.',
    refs: ['SOLAS Chapter V', 'IMO A.424(XI)', 'IMO MSC.116(73)', 'ISO 8728', 'IEC 61162 series', 'IEC 60945'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
