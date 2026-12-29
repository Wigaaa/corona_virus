(function () {
  const { heading: H, stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const NOTE = '<p>General guidance only. The sensor’s data sheet, the vessel’s approved drawings and – in hazardous areas – the certificates and the hazardous-area documentation always govern. Values given as a maker example apply to that maker’s products only.</p>';

  // ---------- Figure 1: PNP vs NPN 3-wire sensor to a PLC input ----------
  const FIG1 = () => { const D = ETO.D;
    const side = (ox, pnp) => { const n = pnp ? 1 : 2, o = 'o' + n;
      return D.t(ox + 190, 22, pnp ? 'PNP sensor (switches L+)' : 'NPN sensor (switches L−)', 'zn') +
        D.w(`${ox + 20},50 ${ox + 370},50`, 'sup') + D.t(ox + 22, 42, 'L+ 24 V DC', 'lb', 'start') +
        D.w(`${ox + 20},250 ${ox + 370},250`, 'sup') + D.t(ox + 22, 272, 'L− 0 V', 'lb', 'start') +
        D.hs('tg' + n, `<rect class="sym" data-p="tg" x="${ox + 30}" y="110" width="14" height="50" rx="2"/>`) + D.t(ox + 37, 184, 'target', 'bs') +
        D.box(ox + 60, 100, 110, 70, pnp ? 'PNP' : 'NPN', '3-wire sensor', 's' + n, o) +
        D.w(`${ox + 90},100 ${ox + 90},50`, 'sup') + D.dot(ox + 90, 50) + D.t(ox + 96, 80, 'BN', 'bs', 'start') +
        D.w(`${ox + 90},170 ${ox + 90},250`, 'sup') + D.dot(ox + 90, 250) + D.t(ox + 96, 214, 'BU', 'bs', 'start') +
        D.w(`${ox + 170},135 ${ox + 250},135`, o) + D.t(ox + 210, 127, 'BK', 'bs') +
        D.box(ox + 250, 105, 100, 60, 'PLC input', pnp ? 'common to L−' : 'common to L+', 'in' + n, o) +
        (pnp ? D.w(`${ox + 300},165 ${ox + 300},250`, o) + D.dot(ox + 300, 250) : D.w(`${ox + 300},105 ${ox + 300},50`, o) + D.dot(ox + 300, 50)); };
    return ETO.fig({ id: 'pnp', title: 'PNP and NPN 3-wire sensors wired to a PLC input', w: 780, h: 290, minw: 620, svg: side(0, true) + side(400, false),
      steps: [
        { t: 'No target', d: 'The sensor is powered between BN (L+) and BU (L−), but its output is off. No current flows in the black wire and the PLC input reads 0.', live: ['sup'] },
        { t: 'Target in range', d: 'The output switches. A PNP output connects the black wire to L+ and the current flows through the input to L−. An NPN output connects the black wire to L− and the current flows from L+ through the input into the sensor. Each needs the matching input type.', live: ['sup', 'tg', 'o1', 'o2'] }],
      keys: {
        tg1: ['Target', 'For an inductive sensor, a metal part such as a cam, a flag on a valve spindle or a door striker.'], tg2: ['Target', 'Same target, same behaviour – only the output stage of the sensor differs.'],
        s1: ['PNP (sourcing, positive-switching) sensor', 'Output switches to L+. The load (here the PLC input) sits between the black wire and L−. Common in European practice.'],
        s2: ['NPN (sinking, negative-switching) sensor', 'Output switches to L−. The load sits between L+ and the black wire.'],
        in1: ['PLC input for PNP', 'Input common on L− (0 V). A PNP sensor on an input card wired for NPN will not work – the two are not interchangeable.'],
        in2: ['PLC input for NPN', 'Input common on L+. Some input cards can be wired either way; check the card and the drawing.'] } }); };

  // ---------- Figure 2: flush vs non-flush mounting ----------
  const FIG2 = () => { const D = ETO.D;
    const metal = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="color-mix(in srgb,var(--ink-2) 22%,transparent)" stroke="var(--line-2)"/>`;
    const dim = (xa, xb, y, s) => `<path class="tl" d="M${xa} ${y - 6}v12M${xb} ${y - 6}v12M${xa} ${y}H${xb}"/>` + D.t((xa + xb) / 2, y + 18, s, 'lb');
    const a = D.t(190, 22, 'Flush (shielded)', 'zn') +
      D.hs('m1', `<rect class="hit" x="60" y="60" width="140" height="160"/>` + metal(60, 60, 140, 50) + metal(60, 170, 140, 50)) + D.t(130, 52, 'metal mounting', 'bs') +
      D.hs('b1', `<rect class="sym" x="80" y="112" width="120" height="56" rx="3"/><line class="w" x1="200" y1="112" x2="200" y2="168" stroke-width="4"/>`) + D.t(140, 145, 'sensor', 'lb') +
      D.hs('t1', `<rect class="sym" x="260" y="105" width="10" height="70" rx="2"/>`) + D.t(265, 196, 'target', 'bs') + dim(200, 260, 245, 'sn');
    const ox = 400, b = D.t(ox + 190, 22, 'Non-flush (unshielded)', 'zn') +
      D.hs('m2', `<rect class="hit" x="${ox + 40}" y="60" width="110" height="160"/>` + metal(ox + 40, 60, 110, 50) + metal(ox + 40, 170, 110, 50)) + D.t(ox + 95, 52, 'metal mounting', 'bs') +
      D.hs('fz', `<rect x="${ox + 150}" y="84" width="60" height="112" fill="none" stroke="var(--ink-2)" stroke-dasharray="5 4"/>`) + D.t(ox + 180, 212, 'metal-free', 'bs') + D.t(ox + 180, 226, 'zone', 'bs') +
      D.hs('b2', `<rect class="sym" x="${ox + 60}" y="112" width="130" height="56" rx="3"/><line class="w" x1="${ox + 190}" y1="112" x2="${ox + 190}" y2="168" stroke-width="4"/>`) + D.t(ox + 110, 145, 'sensor', 'lb') +
      D.hs('t2', `<rect class="sym" x="${ox + 290}" y="105" width="10" height="70" rx="2"/>`) + D.t(ox + 295, 196, 'target', 'bs') + dim(ox + 190, ox + 290, 245, 'sn');
    return ETO.fig({ id: 'mount', title: 'Flush and non-flush mounting of inductive sensors (side view, not to scale)', w: 780, h: 280, minw: 600, svg: a + b,
      keys: {
        m1: ['Flush mounting', 'A shielded sensor can be built in level with the metal: its field comes out of the face only.'],
        b1: ['Shielded (flush) sensor', 'Smaller sensing distance – Balluff gives roughly 60 % of a non-flush sensor of the same size.'],
        t1: ['Target', 'Rated sensing distance sn is measured with the standard target of IEC 60947-5-2 (mild steel, 1 mm thick).'],
        m2: ['Mounting for a non-flush sensor', 'The metal must stop behind the sensing head.'],
        fz: ['Metal-free zone', 'Metal near the head damps the field like a target and the sensor may switch on its own. The size of the zone is in the data sheet (Pepperl+Fuchs gives about 2 × sn in front of the face as an example).'],
        b2: ['Unshielded (non-flush) sensor', 'Field also spreads sideways, giving a larger sensing distance but needing free space around the head and more spacing between sensors.'],
        t2: ['Target', 'Use the real sensing distance, not sn alone – see the correction factors below.'] } }); };

  // ---------- Figure 3: NAMUR sensor with isolating switch amplifier ----------
  const FIG3 = () => { const D = ETO.D;
    const s = D.t(180, 26, 'Hazardous area', 'zn') + D.t(560, 26, 'Safe area', 'zn') +
      D.hs('bd', `<rect class="hit" x="350" y="40" width="20" height="200"/><line x1="360" y1="40" x2="360" y2="240" stroke="var(--ink-2)" stroke-dasharray="7 5" stroke-width="2"/>`) +
      D.hs('tg', `<rect class="sym" x="30" y="105" width="12" height="50" rx="2"/>`) + D.t(36, 176, 'target', 'bs') +
      D.box(60, 95, 110, 70, 'NAMUR', 'sensor (2-wire)', 'ns', 'is') +
      D.w('170,115 410,115', 'is') + D.w('170,145 410,145', 'is') + D.t(196, 108, '+', 'lb') + D.t(196, 162, '−', 'lb') +
      D.t(270, 186, 'intrinsically safe circuit', 'bs') + D.t(270, 202, 'about 8.2 V DC, about 1 kΩ', 'bs') +
      D.box(410, 80, 150, 100, 'Isolating', 'switch amplifier', 'amp', 'is', 'alt') +
      D.w('560,130 610,130', 'out') + D.box(610, 100, 140, 60, 'PLC / IAS', 'input', 'plc', 'out') +
      D.t(485, 200, 'own 24 V DC supply', 'bs');
    return ETO.fig({ id: 'namur', title: 'NAMUR sensor in a hazardous area with an isolating switch amplifier (simplified)', w: 780, h: 250, minw: 600, svg: s,
      keys: {
        tg: ['Target', 'A metal target damps the NAMUR sensor and its current falls.'],
        ns: ['NAMUR sensor (IEC 60947-5-6)', 'A 2-wire sensor without its own output stage: it changes its current. Target detected (damped): about 1.2 mA or less. No target: about 2.1 mA or more. It must be certified for the zone it is in – check the Ex marking on the label.'],
        bd: ['Area boundary', 'Zones and Ex marking are explained in the Hazardous Areas guide.'],
        amp: ['Isolating switch amplifier', 'Associated apparatus, normally in the safe area. It feeds the sensor, limits the energy in the field circuit and turns the current level into a relay or transistor output. Many models also watch for a broken wire or a short circuit (one Pepperl+Fuchs data sheet: lead break at ≤ 0.1 mA, short circuit above 6 mA).'],
        plc: ['PLC / IAS input', 'Receives the switched output of the amplifier, and on some models a separate line-fault output.'] } }); };

  // ---------- Figure 4: photoelectric modes ----------
  const FIG4 = () => { const D = ETO.D;
    const row = (y, k, n, sub) => D.hs(k, `<rect class="hit" x="0" y="${y - 40}" width="160" height="80"/>` + D.t(8, y - 4, n, 'lb', 'start') + D.t(8, y + 12, sub, 'bs', 'start'));
    const tgt = (x, y) => `<rect class="sym" x="${x}" y="${y}" width="22" height="26" rx="2"/>`;
    let s = row(60, 'th', 'Through-beam', 'two housings') +
      D.box(180, 38, 70, 44, 'Emitter', '', 'em') + D.pa('250,60 556,60', 'dash') + D.box(560, 38, 80, 44, 'Receiver', '', 'rx') +
      D.hs('tg1', tgt(392, 76)) + D.t(403, 118, 'target moves into the beam', 'bs');
    s += row(180, 'rr', 'Retroreflective', 'sensor + reflector') +
      D.box(180, 158, 80, 44, 'Sensor', '', 'srr') + D.pa('260,172 592,172', 'dash') + D.pa('596,188 264,188', 'dash') +
      D.hs('refl', `<path class="sym" d="M600 158 L630 180 L600 202 Z"/>`) + D.t(615, 222, 'reflector', 'bs') +
      D.hs('tg2', tgt(392, 200)) + D.t(403, 242, 'target moves into the beam', 'bs');
    s += row(300, 'df', 'Diffuse', 'one housing') +
      D.box(180, 278, 80, 44, 'Sensor', '', 'sdf') + D.pa('260,292 436,292', 'dash') + D.pa('440,308 264,308', 'dash') +
      D.hs('tg3', `<rect class="sym" x="440" y="272" width="14" height="56" rx="2"/>`) + D.t(500, 304, 'target reflects', 'bs', 'start') + D.t(500, 320, 'the light back', 'bs', 'start');
    return ETO.fig({ id: 'photo', title: 'Photoelectric sensing modes', w: 720, h: 340, minw: 560, svg: s,
      keys: {
        th: ['Through-beam', 'Emitter and receiver in separate housings facing each other. The target is detected when it interrupts the beam. Longest range and highest excess gain, but two units to mount and wire.'],
        em: ['Emitter', 'Sends the light beam (usually red or infrared LED light, or laser).'], rx: ['Receiver', 'Switches when the light it receives falls below (or rises above) its threshold.'],
        tg1: ['Target', 'Any non-transparent object crossing the beam.'],
        rr: ['Retroreflective', 'Emitter and receiver in one housing; a reflector returns the beam. Polarised types use a prism reflector that turns the light’s polarisation by 90°, so a shiny target is not mistaken for the reflector.'],
        srr: ['Retroreflective sensor', 'Wired on one side only – the reflector needs no supply.'], refl: ['Reflector', 'Use the reflector type named in the data sheet; a polarised sensor needs a prism (corner-cube) reflector.'],
        tg2: ['Target', 'Detected when it blocks the beam to the reflector.'],
        df: ['Diffuse', 'Emitter and receiver in one housing; the target itself reflects the light back. Shortest range – depends strongly on the target’s colour and surface.'],
        sdf: ['Diffuse sensor', 'Light operate: output on when light is received. Dark operate: output on when no light is received. Selectable on many sensors.'],
        tg3: ['Target', 'A dark or matt target reflects less light and is detected at a shorter distance.'] } }); };

  // ---------- Figure 5: incremental encoder quadrature ----------
  const FIG5 = () => { const D = ETO.D;
    const wave = (y, edges, x0, x1) => { const pts = [[x0, 0]]; let h = 0; edges.forEach(x => { pts.push([x, h]); h = 1 - h; pts.push([x, h]); }); pts.push([x1, h]);
      return `<polyline class="w" points="${pts.map(([x, v]) => `${x},${v ? y - 24 : y}`).join(' ')}"/>`; };
    const seq = (a, n) => Array.from({ length: n }, (_, i) => a + 40 * i);
    const rows = [['ra', 'A', 90], ['rb', 'B', 150], ['rz', 'Z', 210]];
    let s = D.t(260, 22, 'Forward – A leads B', 'zn') + D.t(570, 22, 'Reverse – B leads A', 'zn') +
      `<line x1="420" y1="34" x2="420" y2="222" stroke="var(--line-2)" stroke-dasharray="6 5"/>` +
      `<path class="tl" d="M140 40v8M160 40v8M140 44H160"/>` + D.t(176, 48, '90°', 'bs', 'start');
    const ed = { ra: [seq(140, 7), seq(480, 6)], rb: [seq(160, 6), seq(460, 6)], rz: [[290, 300], [590, 600]] };
    rows.forEach(([k, n, y]) => { s += D.hs(k, `<rect class="hit" x="0" y="${y - 34}" width="710" height="52"/>` + D.t(40, y - 6, n, 'lb') + wave(y, ed[k][0], 70, 400) + wave(y, ed[k][1], 440, 700)); });
    s += D.t(295, 232, 'once per revolution', 'bs');
    return ETO.fig({ id: 'quad', title: 'Incremental encoder – A / B channels in quadrature and the Z (index) pulse', w: 720, h: 244, minw: 560, svg: s,
      keys: {
        ra: ['Channel A', 'A square wave – one pulse per line (step) of the encoder disc. Counting the edges gives the distance turned.'],
        rb: ['Channel B', 'The same wave shifted by 90°. Whether A or B changes first tells the counter which way the shaft turns.'],
        rz: ['Channel Z (index)', 'One pulse per revolution – a reference mark used when the machine is homed.'] } }); };

  const SRC = [
    ['Siemens – STEP 2000 self-study courses (E&amp;M distributor page; includes the course “Basics of Sensors”, the source of the limit-switch terms, correction factors and wiring basics on this page)', 'https://www.eandm.com/Products/Content/Siemens/Training/Siemens_Courses.aspx'],
    ['Pepperl+Fuchs – Sensing range of inductive sensors (standard target, assured sensing distance to IEC 60947-5-2)', 'https://www.pepperl-fuchs.com/en/gp28808'],
    ['Pepperl+Fuchs – Inductive sensors: technical terms (USA)', 'https://pepperl-fuchs.com/usa/en/39764.htm'],
    ['Pepperl+Fuchs – Mounting conditions, flush and non-flush sensors', 'https://www.pepperl-fuchs.com/usa/en/42385.htm'],
    ['Pepperl+Fuchs – Connection methods and wire colours to EN 60947-5-2', 'https://www.pepperl-fuchs.com/en/gp30906'],
    ['Balluff – Flush, non-flush and semi-flush mounting of inductive sensors', 'https://www.balluff.com/en-us/blog/flush-non-flush-and-semi-flush-mounting-inductive-sensors'],
    ['Beckhoff – Application note DK9222-0909-0008: 2-wire sensors on digital inputs (residual current)', 'https://download.beckhoff.com/download/document/application_notes/DK9222-0909-0008.pdf'],
    ['Pepperl+Fuchs – NAMUR inductive sensors (IEC 60947-5-6 switching currents)', 'https://www.pepperl-fuchs.com/en/products-gp25581/104169'],
    ['ifm – NF501A NAMUR inductive sensor, product page', 'https://www.ifm.com/us/en/product/NF501A'],
    ['Pepperl+Fuchs – KFD2-SR2-Ex1.W.LB switch amplifier, data sheet (lead-break and short-circuit monitoring)', 'https://files.pepperl-fuchs.com/webcat/navi/productInfo/pds/109560_eng.pdf'],
    ['Pepperl+Fuchs – Line fault detection without additional wiring (blog)', 'https://blog.pepperl-fuchs.com/en/2021/circuit-fault-detection-without-additional-wiring/'],
    ['ABB – Limit switches catalogue (positive opening)', 'https://library.e.abb.com/public/a742f1a7e5d51992c12574040062ee44/1SBC141127C0201.pdf'],
    ['Schneider Electric – Positive-action limit switches (FAQ)', 'https://www.se.com/nl/en/faqs/FA24894/'],
    ['IEC 60617 – S00262 Position switch, break contact, positive operation', 'https://library.iec.ch/grasymb/grasymb.nsf/(SysSymbol)/S00262'],
    ['IEC 60947-5-1 preview (Annex K: control switches with direct opening action)', 'https://webstore.ansi.org/preview-pages/IEC/preview_iec60947-5-1%7Bed3.1%7Db.pdf'],
    ['ifm – Capacitive sensors: technology', 'https://www.ifm.com/no/en/shared/technologies/kapazitiv/technologie-kapazitiv'],
    ['ifm – Photoelectric sensors: operating principles and terms', 'https://www.ifm.com/no/en/shared/technologies/magic-cube/photoelectric-sensors'],
    ['Oriental Motor – Incremental vs absolute encoders', 'https://blog.orientalmotor.com/incremental-encoders-vs-absolute-encoders'],
    ['Dynapar – Incremental and absolute encoders (white paper)', 'https://www.dynapar.com/hs-fs/file-285198286-pdf/white_papers/New_incremental_absolute_7_29_13.pdf?hsLang=en'],
    ['Arrow – Hall effect sensor vs reed switch', 'https://www.arrow.com/research-and-events/articles/hall-effect-sensor-vs-reed-switch'],
    ['KJ Magnetics – Reed switches and Hall effect sensors', 'https://www.kjmagnetics.com/blog/reed-switches-and-hall-effect-sensors'],
    ['Control.com – Encoders vs resolvers: applications and characteristics', 'https://control.com/technical-articles/encoders-vs-resolvers-applications-and-characteristics/'],
    ['TDK – Ultrasonic sensors FAQ: temperature and the speed of sound', 'https://product.tdk.com/en/contact/faq/sensor-0041.html']];

  const S = [
    ['overview', '📡', 'Overview', () =>
      '<p>Most of the “is it open, closed, there or not there?” signals on board come from a few kinds of sensor: <b>limit switches</b> that are pushed by the moving part, <b>inductive proximity sensors</b> that see metal without touching it, and <b>capacitive, ultrasonic and photoelectric</b> sensors for levels and objects. They feed the PLC or IAS as simple on / off inputs – and a wrong replacement or a dirty face is a common reason for a false alarm.</p>' +
      H('What this guide covers') + L([
        '<b>Limit switches</b>: actuator travel terms, snap-action and slow-break contacts, positive opening.',
        '<b>Inductive sensors</b>: how they work, rated and assured sensing distance, correction factors, flush and non-flush mounting.',
        '<b>Wiring</b>: PNP and NPN outputs, 2-wire and 3-wire sensors, wire colours and PLC input types.',
        '<b>NAMUR sensors</b> for hazardous areas with isolating switch amplifiers.',
        '<b>Capacitive, ultrasonic and photoelectric</b> sensors – what affects them.',
        '<b>Magnetic sensors and encoders</b>: reed switches, Hall-effect sensors, incremental and absolute encoders, resolvers.',
        '<b>Fault-finding</b> and what the ETO should know.']) +
      `<p>Related: ${A('iasplc.html', 'IAS, PLC &amp; Alarms')} (input cards), ${A('mesensors.html', 'Engine Sensors &amp; Instrumentation')} (pressure, temperature, speed pick-ups), ${A('valves.html', 'Remote Control Valve Systems')} (valve position feedback), ${A('hazardous.html', 'Hazardous Areas &amp; Ex Equipment')}, ${A('indcomms.html', 'Industrial Communications')} (IO-Link) and the limit-switch symbols in ${A('drawings.html', 'Electrical Drawings &amp; Symbols')}.</p>` + NOTE
    ],
    ['limits', '🔀', 'Limit switches', () =>
      '<p>A <b>limit switch</b> is a mechanical switch operated by contact with the moving part – a cam, a door, a valve spindle or a crane jib. It is simple and robust, needs no supply of its own and switches the control voltage directly.</p>' +
      `<p>🧊 See one cut open, next to a proximity switch: ${A('limitprox3d.html', 'Limit & Proximity Switch 3D Model')}. How to test both, with drawings: ${A('testsens.html', 'Testing Sensors &amp; Field Devices')}.</p>` +
      TB(['Term', 'Meaning (Siemens “Basics of Sensors” course)'], [
        ['Free position', 'Actuator position with no force applied'],
        ['Pretravel', 'Travel from the free position to the operating position'],
        ['Operating position', 'Where the contacts change from their normal state to the operated state'],
        ['Overtravel', 'Travel the actuator can make safely beyond the operating point'],
        ['Release position', 'Where the contacts change back to their normal state'],
        ['Differential travel', 'Distance between the operating and the release position'],
        ['Release travel', 'Travel from the release position back to the free position']]) +
      L([
        '<b>Momentary</b> actuators spring back when the target leaves; <b>maintained</b> ones (for example a fork lever) stay operated until pushed back the other way.',
        '<b>Snap-action</b> contacts change over quickly whatever the actuator speed – the most common type and good for slow-moving targets. <b>Slow-break</b> contacts move with the actuator, as break-before-make or make-before-break.',
        '<b>Positive (direct) opening</b>: the NC contact is forced open by rigid parts, so it opens even if it has welded or a spring has broken. It is covered by IEC 60947-5-1 Annex K, shown on drawings by IEC symbol S00262 and marked on the switch. Use positive-opening types wherever the switch is part of a safety function.',
        'Set the cam or striker so the actuator passes the operating position but stays within overtravel – driving into the end stop breaks switches.',
        'Typical marine faults: water in the head or cable gland, a seized roller lever, a loose cam and a bent actuator. Check the IP rating for deck positions.']) + NOTE
    ],
    ['inductive', '🧲', 'Inductive proximity sensors', () =>
      '<p>An <b>inductive sensor</b> has a coil on a ferrite core driven by an oscillator. Its field comes out of the sensing face; a metal target in the field takes energy from it through eddy currents, the oscillation drops, and the output switches. It sees only metal, does not touch the target and has no moving parts. Proximity sensors are covered by <b>IEC 60947-5-2</b>.</p>' +
      TB(['Term', 'Meaning'], [
        ['Rated sensing distance sn', 'Nominal distance from the data sheet, without allowing for production spread, temperature or voltage'],
        ['Standard target', 'Square plate of mild steel (FE 360), 1 mm thick, side equal to the sensing-face diameter or 3 × sn, whichever is larger'],
        ['Assured (operating) distance sa', '0 to 81 % of sn – the target is guaranteed to be detected inside this range'],
        ['Hysteresis', 'The release point lies further away than the operating point, so the output does not chatter at the edge']]) +
      FIG2() +
      H('Correction factors – a maker example') +
      '<p>Smaller targets and other metals reduce the sensing distance. The factors below are from the Siemens course for its own sensors – <b>use the data sheet of your sensor</b>; the trend is the point.</p>' +
      TB(['Target', 'Shielded', 'Unshielded'], [
        ['Mild steel (standard)', '1.00', '1.00'], ['300-series stainless steel', '0.70', '0.08'], ['Brass', '0.40', '0.50'],
        ['Aluminium', '0.35', '0.45'], ['Copper', '0.30', '0.40'], ['Target 75 % of standard size', '0.92', '0.90'],
        ['Target 50 % of standard size', '0.83', '0.73'], ['Target 25 % of standard size', '0.56', '0.50']]) +
      L([
        'Real switching distance ≈ sn × material factor × size factor, then keep within the assured range (≤ 0.81 of that). Derived example: a shielded sensor with sn = 8 mm on a brass target: 8 × 0.40 = 3.2 mm, so set the gap to about 2.5 mm or less.',
        'Some makers sell “factor 1” sensors that see all metals at about the same distance – check before replacing one with a standard sensor.',
        'Flush (shielded) sensors can be built into metal; non-flush (unshielded) ones need a metal-free zone and more spacing between sensors (Pepperl+Fuchs example: 3 × housing diameter side by side, against 1 × for flush). Two sensors too close together can disturb each other.']) + NOTE
    ],
    ['wiring', '🔌', 'Wiring: PNP, NPN, 2-wire & 3-wire', () =>
      FIG1() +
      TB(['Wire colour (EN 60947-5-2)', 'M12 pin', '3-/4-wire DC sensor'], [
        ['Brown (BN)', '1', 'L+ supply'], ['White (WH)', '2', 'Second output (NC on change-over types)'], ['Blue (BU)', '3', 'L− (0 V)'], ['Black (BK)', '4', 'Output (NO)']]) +
      L([
        '<b>3-wire DC</b>: separate supply (BN, BU) and output (BK). PNP switches the output to L+, NPN to L−. The type, the output function (NO / NC) and the input card must match.',
        '<b>2-wire</b> sensors sit in series with the load like a switch. The sensor takes its own supply through the load, so a small <b>residual current</b> flows when it is off and a voltage drop (a few volts) appears across it when it is on.',
        'The PLC input must accept that residual current. IEC 61131-2 defines input types: Type 1 for mechanical contacts and 3-wire sensors, Type 2 for the higher off-state current of 2-wire sensors, Type 3 as a lower-power alternative. On the wrong input type a 2-wire sensor can leave the input stuck on.',
        'Series and parallel: sensors in series make an AND, in parallel an OR. With 2-wire sensors in series the voltage drops add up, so the supply voltage needed rises with each sensor.',
        'Most sensors have an LED for the output state; some also show supply. It shows what the sensor thinks, not that the signal reached the PLC.',
        '<b>IO-Link</b> sensors use the same 3-wire connection but can also send settings and diagnostics – see ' + A('indcomms.html', 'Industrial Communications') + '.']) + NOTE
    ],
    ['namur', '💥', 'NAMUR & intrinsically safe sensors', () =>
      '<p>A <b>NAMUR sensor</b> (IEC 60947-5-6) is a 2-wire sensor without an output transistor: it changes the current it draws. With an isolating switch amplifier it forms an <b>intrinsically safe</b> circuit, which is why it is used in hazardous areas – pump rooms, paint stores and the cargo areas of tankers and gas carriers.</p>' +
      FIG3() +
      TB(['Value (IEC 60947-5-6)', 'Typical'], [
        ['Supply from the amplifier', 'about 8.2 V DC through about 1 kΩ'],
        ['Target detected (damped)', '≤ 1.2 mA'],
        ['No target (undamped)', '≥ 2.1 mA'],
        ['Line fault (example: Pepperl+Fuchs KFD2 data sheet)', 'Lead break ≤ 0.1 mA, short circuit > 6 mA']]) +
      L([
        'A NAMUR sensor only works with a switch amplifier made for it. It is intrinsically safe only as a system: certified sensor, certified amplifier (barrier) and cabling that meets the IS rules.',
        'The current levels leave room for <b>line-fault detection</b>: a broken wire gives almost no current and a short gives a high current, so the amplifier can signal a fault instead of a false “target”. Line monitoring can be switched on or off on many amplifiers – check it is on where the drawing says so.',
        'Do not test a NAMUR loop with an insulation tester or an ordinary meter on the hazardous side unless the meter and the permit allow it. Measure on the safe-area side of the amplifier.',
        'Replace like for like: the same Ex marking and entity values, or a type confirmed by the hazardous-area documentation. Zones, marking and inspection are in ' + A('hazardous.html', 'Hazardous Areas &amp; Ex Equipment') + '.']) + NOTE
    ],
    ['capacitive', '💧', 'Capacitive & ultrasonic sensors', () =>
      '<p><b>Capacitive sensors</b> react to any material that changes the capacitance in front of the face – metal, but also water, oil, plastic or granules. That makes them useful for level detection, including through the wall of a non-metallic tank.</p>' +
      L([
        'Materials with a higher dielectric constant are easier to detect; ifm states that most materials above about 2 can be detected.',
        'The sensitivity is adjustable (potentiometer or teach button). Set it on the real medium, with the tank wall in place.',
        'Through-wall sensing needs a thin non-metallic wall, the sensor face right against it, no metal nearby and a common earth between sensor and tank.',
        'Deposits on the face or the wall, condensation and foam can switch the sensor – re-adjust or clean.']) +
      H('Ultrasonic sensors') +
      L([
        'An <b>ultrasonic sensor</b> sends a sound pulse and measures the time until the echo returns. It works with liquids and solids of any colour, but needs a surface that reflects sound back.',
        '<b>Blind zone</b>: right in front of the face the sensor cannot see a target – typically about 5–10 % of its maximum range. Mount it so the highest level stays out of that zone.',
        'The speed of sound in air changes with temperature – about 0.17 % per °C (c ≈ 331 + 0.6 × T m/s). Most sensors compensate, but the compensation lags behind fast temperature changes.',
        'Foam, steam, strong air currents and sloping surfaces weaken or deflect the echo.']) + NOTE
    ],
    ['photo', '🔦', 'Photoelectric sensors', () =>
      FIG4() +
      L([
        '<b>Light operate</b>: output on when the receiver sees light. <b>Dark operate</b>: output on when it does not. Many sensors have a switch or wire to select it – copy the setting when replacing.',
        '<b>Excess gain</b> = light received ÷ light needed to switch. 1 is the bare minimum; more margin keeps the sensor working as lenses get dirty. Through-beam gives the most, diffuse the least.',
        'At sea, salt, oil mist and condensation on lenses and reflectors are the usual cause of trouble. Clean, then check the stability or margin LED if fitted.',
        'Line the units up using the LED, then fix the brackets firmly – vibration slowly moves them off the beam.']) + NOTE
    ],
    ['magnetic', '🧭', 'Magnetic sensors & encoders', () =>
      TB(['Sensor', 'How it works', 'What to know'], [
        ['Reed switch', 'Two magnetic contact blades sealed in a glass tube, pulled together (or apart) by a magnet', 'Needs no supply – a 2-wire switch. Small contacts: limited current, and inductive loads (coils) need a diode or RC suppressor or the contacts wear quickly. Follow the maker’s diagram for where the magnet must pass'],
        ['Hall-effect sensor', 'A semiconductor chip whose output changes in a magnetic field', 'Needs a supply (usually 3-wire, like a proximity sensor). No contacts, so no bounce or wear. Its output stage switches only a small current – check the data sheet'],
        ['Incremental encoder', 'A disc with lines gives pulses on two channels, A and B, 90° apart; Z gives one pulse per revolution', 'Gives distance and direction, not absolute position: after a power loss the position is lost and the machine must be homed'],
        ['Absolute encoder', 'Gives a unique code for every shaft position', 'Keeps its position through a power cut, so the machine can carry on without homing. Multi-turn types count revolutions as well – some use a battery for this'],
        ['Resolver', 'A rotating transformer: a rotor coil and two stator windings 90° apart give sine and cosine signals', 'No electronics in the sensor, so it stands heat, dust and vibration well; needs a converter. Swapped sine wires reverse the direction it reports']]) +
      FIG5() + `<p>🧊 See a real encoder in 3D, cut open, with light, disc and sensor: ${A('encoder3d.html', 'Encoder 3D Model')}.</p>` +
      L([
        'A magnet on a moving part – a piston, a float, a door – with a reed switch or Hall sensor outside is a common way to detect position through a non-magnetic wall.',
        'An encoder that counts the wrong way has A and B swapped (or the direction set wrongly in the counter) – it follows from how the direction is decoded.',
        'Encoders and resolvers are found on cranes, winches, jacking systems and thruster steering feedback – see ' + A('craneguide.html', 'Cranes') + ' and ' + A('thrusterazimuth.html', 'Azimuth &amp; Retractable Thrusters') + '. Engine speed pick-ups and crank-angle sensors are in ' + A('mesensors.html', 'Engine Sensors &amp; Instrumentation') + '.']) + NOTE
    ],
    ['faults', '🔍', 'Fault-finding', () =>
      TB(['Symptom', 'Check'], [
        ['Input never comes on', 'Supply between BN and BU at the sensor; target within the assured distance and of the right metal; sensor LED; PNP / NPN and input type match; wire break'],
        ['Input always on', 'Metal or swarf in front of the face; non-flush sensor buried in metal; 2-wire residual current too high for the input; NC sensor fitted instead of NO; shorted cable'],
        ['Input flickers', 'Target at the edge of the range or vibrating; two sensors too close together; loose connector; dirty optics or weak echo'],
        ['NAMUR amplifier shows a fault', 'Line fault: broken or shorted field wiring, a loose terminal in the junction box, a failed sensor'],
        ['Limit switch does not change over', 'Actuator not reaching the operating position; seized lever; water or corrosion in the head']]) +
      L([
        'Measure at the sensor first: supply (BN–BU), then the output (BK–BU) with the target present and absent. Then measure at the input card. The difference points to the cable or the terminals.',
        'For a 2-wire sensor, measure with the load connected – an open circuit gives a misleading reading.',
        'Use the PLC / IAS input LED and the I/O status screen to compare with the sensor LED.',
        'Moving cables (doors, hatches, cranes) break at the flexing point – check there first.',
        'Before replacing, note the type, sn, flush or non-flush, PNP or NPN, NO or NC, light or dark operate and the connector. The same thread size is not the same sensor.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'The difference between rated (sn) and assured (≤ 0.81 sn) sensing distance, and that other metals and small targets reduce it.',
        'When a sensor may be built into metal (flush) and when it needs a metal-free zone (non-flush).',
        'PNP switches L+, NPN switches L−, and the input card must match. The wire colours BN / BU / BK / WH.',
        'That 2-wire sensors leak a small current when off and need a suitable input.',
        'How a NAMUR sensor and its isolating amplifier work, and that intrinsic safety depends on the whole loop.',
        'Positive-opening limit switches for safety functions, and the limit-switch travel terms.',
        'What affects capacitive, ultrasonic and photoelectric sensors: medium, blind zone, temperature, dirt and alignment.',
        'That an incremental encoder loses its position on power loss and an absolute one does not, and how A and B give the direction.',
        'To keep a spares list with the full type of each sensor, not just the size.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>Standards, maker documents and course material used to check the facts on this page. Standards are paid documents – the links go to official, preview or maker pages. Links open in a new tab; pages can move or change.</p>' + sourceList(SRC)
    ]
  ];
  ETO.page({
    title: 'Position & Proximity Sensors (Guide)', icon: '📡', accent: '#0f766e',
    subtitle: 'Limit switches, inductive proximity sensors with sensing distance and mounting, PNP / NPN and 2-wire wiring to PLC inputs, NAMUR sensors in hazardous areas, capacitive, ultrasonic and photoelectric sensors, magnetic sensors and encoders, and fault-finding.',
    refs: ['IEC 60947-5-1', 'IEC 60947-5-2', 'IEC 60947-5-6', 'IEC 61131-2'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
