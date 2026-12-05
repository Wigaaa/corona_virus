(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const NOTE = '<p>General guidance only. SOLAS, the flag Administration, class, the radio / safety equipment surveyor, the company safety management system and the radar maker’s manuals always govern. Values labelled “common practice” must be confirmed with the maker / company procedure.</p>';

  const NF1 = () => { const D = ETO.D; const wave = (y, lam, a0, decay) => { let p = []; for (let x = 120; x <= 620; x += 2) { const a = decay && x > 330 ? a0 * Math.exp(-(x - 330) / 110) : a0; p.push(x + ',' + (y - a * Math.sin((x - 120) / lam * 2 * Math.PI)).toFixed(1)); } return p.join(' '); };
const rain = [...Array(36)].map((_, i) => `<line x1="${340 + (i % 9) * 26 + (i % 2) * 8}" y1="${40 + Math.floor(i / 9) * 70}" x2="${334 + (i % 9) * 26 + (i % 2) * 8}" y2="${52 + Math.floor(i / 9) * 70}" stroke="#2563eb" stroke-width="2" opacity=".5"/>`).join('');
return ETO.fig({ id: 'rbd', title: 'X-band and S-band – wavelength and rain (qualitative)', w: 820, h: 300, minw: 620,
  svg: D.hs('rain', `<rect x="330" y="26" width="250" height="250" rx="10" style="fill:color-mix(in srgb,#2563eb 6%,transparent);stroke:#2563eb;stroke-dasharray:4 5"/>` + rain) + D.t(455, 292, 'rain / heavy sea clutter area', 'bs') +
    D.hs('x', `<polyline class="crv c2" style="stroke-width:2.6" points="${wave(90, 36, 34, true)}"/><polyline class="hitp" points="${wave(90, 36, 34, true)}"/>`) + D.t(110, 84, 'X-band', 'lb', 'end') + D.t(110, 100, '9 GHz · ≈3 cm', 'bs', 'end') +
    D.hs('s', `<polyline class="crv c3" style="stroke-width:2.6" points="${wave(210, 120, 34, false)}"/><polyline class="hitp" points="${wave(210, 120, 34, false)}"/>`) + D.t(110, 204, 'S-band', 'lb', 'end') + D.t(110, 220, '3 GHz · ≈10 cm', 'bs', 'end') +
    D.t(640, 84, 'finer detail, smaller antenna,', 'bs', 'start') + D.t(640, 100, 'weakened by rain · SART ✓', 'bs', 'start') +
    D.t(640, 204, 'coarser picture, larger antenna,', 'bs', 'start') + D.t(640, 220, 'better in rain · no SART', 'bs', 'start'),
  keys: {
    x: ['X-band (9 GHz)', 'Wavelength about 3 cm. Finer bearing and range resolution for the same antenna length, better small-target and close-range detail, smaller antenna – but more affected by rain and sea clutter. A radar SART responds to X-band.'],
    s: ['S-band (3 GHz)', 'Wavelength about 10 cm. Less attenuation and clutter in rain and heavy sea, longer-range detection in poor weather – but a larger antenna for the same beamwidth and a coarser picture. A radar SART does not respond to S-band.'],
    rain: ['Rain and sea clutter', 'Shorter wavelengths are weakened and scattered more by rain – drawn here as the X-band wave fading. Shape only, not to scale.'] } }); };
  const NF2 = () => { const D = ETO.D; return ETO.fig({ id: 'rtx', title: 'Magnetron radar transceiver – transmit and receive path', w: 860, h: 300, minw: 680,
  svg: D.box(20, 40, 140, 54, 'Modulator', 'HV pulse', 'mod', '', 'red') + D.pa('160,67 198,67') +
    D.box(200, 40, 140, 54, 'Magnetron', 'high peak-power RF', 'mag', '', 'alt') + D.pa('340,67 378,67') +
    D.box(380, 40, 150, 54, 'Duplexer', 'circulator', 'dup') + D.w('530,67 640,67') + D.t(585, 58, 'waveguide', 'bs') +
    D.hs('ant', `<rect class="sym" x="600" y="20" width="200" height="12" rx="5"/><rect class="sym" x="690" y="32" width="20" height="28"/>`) + D.w('640,67 700,67 700,60') + D.t(700, 90, 'antenna / turning unit', 'lb') +
    D.pa('455,94 455,148') + D.box(380, 150, 150, 54, 'Limiter', 'protects receiver', 'lim') +
    D.pa('380,177 342,177') + D.box(200, 150, 140, 54, 'Receiver', 'mixer · IF · video', 'rx') +
    D.pa('200,177 162,177') + D.box(20, 150, 140, 54, 'Processor', 'display · tracking', 'proc') +
    `<polyline class="ar dash" points="270,94 270,148" marker-end="url(#ah)"/>` + D.t(278, 128, 'AFC – LO tracks the magnetron', 'bs', 'start') +
    D.t(20, 250, 'Transmit: modulator → magnetron → duplexer → antenna', 'bs', 'start') + D.t(20, 270, 'Receive: antenna → duplexer → limiter → receiver → processor', 'bs', 'start'),
  keys: {
    mod: ['Modulator', 'Generates a short high-voltage pulse that fires the magnetron. Pulse length and PRF change with range scale. High voltage and stored energy – see RF & HV hazards.'],
    mag: ['Magnetron', 'Produces the high peak-power RF pulse. A wear item: output falls and tuning drifts with age. Needs a warm-up; IMO MSC.192(79): operational within 4 minutes from cold and 5 seconds from standby. Replace per maker’s hours and performance monitor results.'],
    dup: ['Duplexer / circulator', 'Sends the transmit pulse to the antenna and the echo to the receiver.'],
    ant: ['Antenna', 'Transmits the pulse and receives the echoes.'],
    lim: ['Limiter', 'Protects the sensitive receiver from the transmit pulse and strong signals.'],
    rx: ['Receiver', 'Mixer, IF amplifier and video detector. The local oscillator must track the magnetron frequency – automatic tuning (AFC) on modern sets; poor tuning gives a weak, “thin” picture.'],
    proc: ['Processor / display', 'Signal processing, picture, tracking and alarms.'] } }); };
  const NF3 = () => { const D = ETO.D; return ETO.fig({ id: 'ris', title: 'Two radars and an interswitch – either display on either transceiver', w: 840, h: 370, minw: 680,
  svg: D.hs('xa', `<rect class="sym" x="40" y="22" width="130" height="10" rx="4"/>`) + D.w('105,32 105,40') + D.box(40, 40, 130, 56, 'X-band (9 GHz)', 'turning unit + TX/RX', 'xtu') +
    D.hs('sa', `<rect class="sym" x="30" y="144" width="150" height="10" rx="4"/>`) + D.w('105,154 105,162') + D.box(40, 162, 130, 56, 'S-band (3 GHz)', 'turning unit + TX/RX', 'stu') +
    D.box(40, 290, 130, 50, 'Supply – X-band', 'TX/RX · motor', 'psu', '', 'alt') + D.w('40,315 22,315 22,68 40,68') +
    D.box(190, 290, 140, 50, 'Supply – S-band', 'TX/RX · motor', 'psu2', '', 'alt') + D.w('260,290 260,252 105,252 105,218') +
    D.w('170,68 290,68') + D.w('170,190 290,190') +
    D.hs('is', `<rect class="blk" x="290" y="40" width="160" height="178" rx="9"/><path d="M290 68H450M290 190H450" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M300 68L440 190M300 190L440 68" fill="none" stroke="currentColor" stroke-width="1.8" stroke-dasharray="5 4"/>`) + D.t(370, 236, 'Interswitch', 'bl') +
    D.w('450,68 560,68') + D.w('450,190 560,190') +
    D.box(560, 40, 160, 56, 'Display 1', 'normally on X-band', 'd1') + D.box(560, 162, 160, 56, 'Display 2', 'normally on S-band', 'd2') +
    D.box(560, 290, 160, 50, 'Sensors', 'heading · speed · posn · AIS', 'sen') + D.w('720,315 770,315 770,68') + D.pa('770,68 720,68') + D.pa('770,190 720,190') + D.dot(770, 190),
  keys: {
    xa: ['X-band antenna', 'Slotted waveguide array – length sets the horizontal beamwidth. Keep the radiating face clean and unpainted.'],
    xtu: ['X-band turning unit', 'Motor, gearbox, rotary joint, azimuth encoder and heading-marker switch; often houses the transceiver (up-mast).'],
    sa: ['S-band antenna', 'Longer than the X-band antenna for the same beamwidth.'],
    stu: ['S-band turning unit', 'Transceiver up-mast or down-mast with waveguide / coax to the antenna (maker). Waveguide must be dry and undamaged.'],
    psu: ['Supply – X-band radar', 'Its own ship supply to the radar internal supplies – often separate supplies for the turning-unit motor and the transceiver. Separate from the S-band so one fault does not take out both radars.'],
    psu2: ['Supply – S-band radar', 'Its own ship supply, independent of the X-band (installation design / class).'],
    is: ['Interswitch', 'Solid lines: normal paths. Dashed: cross paths – X-band picture on display 2 or S-band on display 1. Test every path, not just the normal one. Configuration and cabling are maker work.'],
    d1: ['Display 1', 'After switching, check which transceiver is selected, the heading line and range, and that sensor inputs are still valid.'],
    d2: ['Display 2', 'Run the performance monitor regularly and log readings with date and TX hours – a falling trend points to the magnetron, tuning, waveguide or a dirty antenna.'],
    sen: ['Sensor inputs', 'Heading (gyro), speed (log / GNSS), position (GNSS) and AIS – each display needs them.'] } }); };
  const NF4 = () => { const D = ETO.D; const O = [220, 320], C = [178, 252], P = [459, 79], Vt = [-130, -10], Vr = [-130, 80];
const L = (a, b, c, k, cls, st = '') => D.hs(k, `<line class="crv ${cls}" style="stroke-width:2.8${st}" x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" marker-end="url(#ah)"/><line class="hitp" x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"/>`);
const ship = (x, y, c) => `<circle cx="${x}" cy="${y}" r="9" style="fill:var(--card);stroke:${c};stroke-width:2.6"/>`;
return ETO.fig({ id: 'rtt', title: 'Target tracking – true and relative vectors, CPA and TCPA', w: 860, h: 380, minw: 680,
  svg: L([O[0], O[1]], [O[0], O[1] - 90], '', 'ov', 'c3') + D.hs('own', ship(O[0], O[1], 'var(--accent)')) + D.t(O[0] + 16, O[1] + 18, 'own ship', 'lb', 'start') + D.t(O[0] + 8, O[1] - 60, 'own vector', 'bs', 'start') +
    L([P[0], P[1]], [P[0] + Vt[0], P[1] + Vt[1]], '', 'tv', 'c2') + D.t(P[0] - 64, P[1] - 18, 'true vector', 'bs', 'middle') +
    D.hs('rl', `<line x1="${P[0]}" y1="${P[1]}" x2="${C[0] - 0.85 * 90}" y2="${C[1] + 0.52 * 90}" stroke="#dc2626" stroke-width="2" stroke-dasharray="6 5"/><line class="hitp" x1="${P[0]}" y1="${P[1]}" x2="${C[0] - 77}" y2="${C[1] + 47}"/>`) +
    L([P[0], P[1]], [P[0] + Vr[0], P[1] + Vr[1]], '', 'rv', '', ';stroke:#dc2626') + D.t(P[0] - 40, P[1] + 70, 'relative vector', 'bs', 'start') +
    D.hs('tg', ship(P[0], P[1], '#d97706')) + D.t(P[0] + 14, P[1] + 4, 'target', 'lb', 'start') +
    D.hs('cpa', `<circle cx="${C[0]}" cy="${C[1]}" r="6" fill="#dc2626"/><line x1="${O[0]}" y1="${O[1]}" x2="${C[0]}" y2="${C[1]}" stroke="#dc2626" stroke-width="2.4"/>`) + D.t(C[0] - 10, C[1] - 8, 'CPA', 'warn', 'end') +
    D.hs('tcpa', `<path d="M${P[0]} ${P[1] + 22}L${C[0] + 14} ${C[1] + 20}" fill="none" stroke="currentColor" stroke-width="1.4" marker-end="url(#ah)" marker-start="url(#ah)" opacity=".7"/><line class="hitp" x1="${P[0]}" y1="${P[1] + 22}" x2="${C[0] + 14}" y2="${C[1] + 20}"/>`) + D.t(330, 214, 'TCPA = time to reach CPA', 'bs', 'start') +
    `<line x1="560" y1="20" x2="560" y2="360" stroke="currentColor" stroke-dasharray="4 6" opacity=".45"/>` +
    D.box(600, 30, 220, 44, 'Heading', 'gyro – accuracy & stability', 'ih') + D.box(600, 90, 220, 44, 'Own speed', 'STW (sea) or SOG (ground)', 'is') + D.box(600, 150, 220, 44, 'Radar picture', 'clean, tuned · CCRP offsets', 'ip') +
    D.w('600,52 580,52 580,285') + D.w('600,112 580,112') + D.w('600,172 580,172') + D.dot(580, 112) + D.dot(580, 172) + D.pa('580,285 600,285') +
    D.box(600, 260, 220, 50, 'Tracker (TT / ARPA)', 'course · speed · CPA · TCPA', 'trk', '', 'grn'),
  keys: {
    own: ['Own ship', 'At the centre of a relative-motion display.'],
    ov: ['Own vector', 'Own course and speed. Sea-stabilised (heading + STW) for collision avoidance and aspect; ground-stabilised (COG + SOG) for navigation.'],
    tg: ['Target', 'Acquired manually or automatically within acquisition zones.'],
    tv: ['True vector', 'The target’s own course and speed – shows its aspect.'],
    rv: ['Relative vector', 'Target motion relative to own ship = target vector minus own vector. If it points at own ship, there is a risk of collision.'],
    rl: ['Relative motion line', 'Extended relative track – the target will move along this line if nobody alters course or speed.'],
    cpa: ['CPA', 'Closest point of approach – the shortest distance between own ship and the relative motion line. An alarm sounds when CPA and TCPA are inside the set limits.'],
    tcpa: ['TCPA', 'Time until the target reaches the CPA.'],
    ih: ['Heading input', 'A heading error or a lagging gyro feed directly corrupts target vectors.'],
    is: ['Speed input', 'Through the water for collision avoidance; over the ground for navigation.'],
    ip: ['Picture and installation', 'Weak or cluttered echoes cause lost or swapped tracks. CCRP and antenna offsets are installation settings – maker work, recorded.'],
    trk: ['Tracker', 'Calculates course, speed, CPA and TCPA; associates AIS and radar targets. Most tracking complaints are sensor complaints – check heading, speed and position status first.'] } }); };
  const NF5 = () => { const D = ETO.D; return ETO.fig({ id: 'rsf', title: 'Radar hazards – RF zone, rotating antenna and high voltage', w: 820, h: 390, minw: 640,
  svg: `<line x1="20" y1="370" x2="800" y2="370" stroke="currentColor" stroke-width="2"/>` +
    D.hs('zone', `<ellipse cx="200" cy="68" rx="190" ry="46" style="fill:color-mix(in srgb,#dc2626 12%,transparent);stroke:#dc2626;stroke-dasharray:6 5"/>`) + D.t(200, 14, 'RF hazard zone – distances per maker / antenna label', 'warn') +
    D.hs('ant', `<rect class="sym" x="120" y="60" width="160" height="12" rx="5"/><rect class="sym" x="184" y="72" width="32" height="30" rx="3"/>`) +
    D.hs('mast', `<rect x="196" y="102" width="8" height="268" fill="currentColor" opacity=".55"/><line x1="110" y1="160" x2="300" y2="160" stroke="currentColor" stroke-width="4"/><path d="M110 160V134M300 160V134M110 134H300" fill="none" stroke="currentColor" stroke-width="2"/>`) + D.t(306, 156, 'platform', 'bs', 'start') +
    D.hs('per', `<circle cx="260" cy="110" r="7" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M260 117V140M260 124l-10 8M260 124l10 8M260 140l-8 18M260 140l8 18" fill="none" stroke="currentColor" stroke-width="2.2"/>`) +
    D.hs('sw', `<rect x="208" y="176" width="22" height="26" rx="3" fill="#dc2626"/>`) + D.t(236, 194, 'scanner safety switch', 'lb', 'start') +
    D.hs('wg', `<line x1="212" y1="102" x2="212" y2="176" stroke="#d97706" stroke-width="3"/><path d="M212 202V250H480" fill="none" stroke="#d97706" stroke-width="3"/>`) + D.t(350, 242, 'waveguide / cables', 'bs') +
    D.box(480, 222, 170, 56, 'Transceiver', 'HV modulator · stored energy', 'tx', '', 'red') + D.t(668, 254, '⚡ HV', 'warn', 'start') +
    D.box(480, 300, 170, 50, 'Display & PSU', 'mains voltage', 'dsp') + D.w('565,278 565,300') +
    D.hs('mag', `<rect x="700" y="300" width="60" height="40" rx="4" style="fill:var(--card);stroke:currentColor;stroke-width:1.8"/>`) + D.t(730, 325, 'spare', 'bs') + D.t(730, 360, 'magnetron', 'bs') +
    D.box(470, 90, 300, 76, '', '', 'chk', '', 'grn') + D.t(620, 112, 'Before going aloft', 'bl') + D.t(620, 132, 'radar(s) off / TX inhibited · safety switch open', 'bs') + D.t(620, 150, 'supply isolated & tagged · PTW · bridge informed', 'bs'),
  keys: {
    zone: ['RF radiation hazard zone', 'Do not stand close to a transmitting antenna or look into an open waveguide. The maker states the hazard distances in the manual and often on the antenna. Warning notices are survey items.'],
    ant: ['Rotating antenna', 'Crush and impact hazard – rotation must be stopped by the safety switch before anyone approaches.'],
    mast: ['Mast and platform', 'Working aloft needs a permit to work.'],
    per: ['Person aloft', 'Inside the beam height – only with all radars whose beam reaches the work area off / transmit inhibited. Other transmitting antennas nearby (VHF, satcom) may also need switching off.'],
    sw: ['Scanner safety switch', 'Where fitted: opened before work so the antenna cannot rotate or transmit.'],
    wg: ['Waveguide / cables', 'Never transmit with the waveguide disconnected or the antenna removed.'],
    tx: ['Transceiver', 'The magnetron modulator works with high voltages and stored energy: open only isolated, after the maker’s discharge time, following the maker’s instructions. Repairs beyond module replacement are normally maker work.'],
    dsp: ['Display and power supply', 'Mains voltages – isolate and prove dead before opening.'],
    mag: ['Spare magnetron', 'Contains a strong magnet and is fragile – store as the maker recommends, away from other magnetic items and instruments.'],
    chk: ['Before going aloft', 'Radar switched off / transmit inhibited, scanner safety switch open, supply isolated and tagged under the permit to work, bridge informed.'] } }); };
  const S = [
    ['overview', '📡', 'Overview', () =>
      `<p><b>Radar</b> is the bridge’s independent collision-avoidance and navigation sensor: a pulsed (magnetron) or solid-state transmitter, a rotating antenna and a display with <b>target tracking (TT / ARPA)</b>. It detects ships, land, buoys and weather without relying on any other ship’s equipment. The navigating officers <b>operate</b> it; the ETO usually keeps it <b>working, correctly interfaced and ready for survey</b>, together with the maker’s service engineers.</p>` +
      H('SOLAS V/19 carriage – the outline') + TB(['Ship', 'Radar-related carriage (SOLAS V/19 – check the regulation for your ship)'], [
        ['300 GT and upwards, and passenger ships irrespective of size', 'A 9 GHz (X-band) radar and an electronic plotting aid'],
        ['Larger cargo and passenger ships (tonnage thresholds in SOLAS V/19)', 'Step up to an automatic tracking aid and, at the largest sizes, an automatic radar plotting aid (ARPA) or other means to plot targets automatically'],
        ['3,000 GT and upwards', 'A second radar – a 3 GHz (S-band) radar or, where the Administration considers it appropriate, a second 9 GHz radar – functionally independent of the first, with a second tracking aid'],
        ['All ships carrying radar', 'Equipment type-approved to the IMO radar performance standard (SOLAS V/18) – in practice tested to IEC 62388']]) +
      H('Main parts') + L([
        '<b>Antenna (scanner)</b> and <b>turning unit</b> on the mast, often with the transceiver inside (up-mast).',
        '<b>Transceiver</b> – magnetron or solid-state; up-mast or down-mast with a waveguide.',
        '<b>Processor / display</b> – signal processing, target tracking, AIS display, chart overlay and alarms.',
        '<b>Interswitch</b> (where two or more radars are fitted) and the built-in <b>performance monitor</b>.']) +
      H('How it connects') +
      `<p>The radar needs heading from the ${A('gyro.html', 'Gyrocompass &amp; Heading Systems')}, speed through the water from the ${A('speedlog.html', 'Speed Log')}, position / COG / SOG from the ${A('gnss.html', 'GNSS Receivers')} and target data from the ${A('ais.html', 'AIS')}. It feeds the ${A('ecdis.html', 'ECDIS')} (overlay / targets) and the ${A('vdr.html', 'VDR / S-VDR')} (radar image), and sends alerts to ${A('bam.html', 'Bridge Alert Management')} where fitted. Interfacing details are on the Interfaces tab.</p>` + NOTE
    ],
    ['bands', '📶', 'Bands & transceivers', () =>
      NF1() + H('X-band and S-band') + TB(['Item', 'X-band', 'S-band'], [
        ['SOLAS designation', '9 GHz radar (SOLAS V/19)', '3 GHz radar (SOLAS V/19)'],
        ['Wavelength (physics)', 'About 3 cm', 'About 10 cm'],
        ['Strengths', 'Finer bearing and range resolution for the same antenna length; better small-target and close-range detail; smaller antenna', 'Less attenuation and clutter in rain and heavy sea; longer-range detection in poor weather'],
        ['Weaknesses', 'More affected by rain and sea clutter', 'Larger antenna for the same beamwidth; coarser picture'],
        ['SART response', 'A radar SART responds to X-band radar (9 GHz)', 'A radar SART does not respond to S-band'],
        ['RF feed (typical)', 'Waveguide or transceiver up the mast in the turning unit (maker)', 'Often transceiver up the mast or coaxial feed (maker)']]) +
      NF2() + H('Magnetron transceivers') + L([
        'The classic marine radar: a <b>modulator</b> generates a short high-voltage pulse that fires the <b>magnetron</b>, producing a high peak-power RF pulse; a duplexer / circulator and limiter protect the receiver; the echo goes to the receiver (mixer / IF / video).',
        'Pulse length and PRF change with range scale (short pulse for short range, long pulse for long range) – selected automatically or manually.',
        'Needs a <b>warm-up</b> (heater / cathode) period before transmitting; the IMO radar performance standard (MSC.192(79)) requires the radar to be operational within <b>4 minutes</b> from cold switch-on and within <b>5 seconds</b> from standby.',
        'The magnetron is a <b>wear item</b>: output power falls and tuning drifts with age. Replacement is based on the maker’s recommended running hours, performance monitor results and picture quality – read <b>transmit (TX) hours</b> and total hours from the radar’s service menu.',
        'Tuning: the local oscillator must track the magnetron frequency – automatic tuning (AFC) on modern sets; poor tuning gives a weak, “thin” picture.']) +
      H('Solid-state (Doppler / pulse-compression) transceivers') + L([
        'Use semiconductor power amplifiers with much <b>lower peak power</b> and long coded pulses; <b>pulse compression</b> restores range resolution.',
        'Many use <b>Doppler processing</b> to highlight approaching / moving targets and suppress clutter.',
        'No magnetron to replace and no warm-up wear; generally lower maintenance, but the transceiver board / module is a maker-replaceable unit.',
        'Radar SARTs and racons are triggered by X-band radar pulses – check the maker’s documentation for how a solid-state radar detects and displays SART and racon responses.']) + NOTE
    ],
    ['scanner', '🧭', 'Scanner, interswitch & monitor', () =>
      H('Main units') + TB(['Unit', 'What it does / what to know'], [
        ['Antenna (scanner)', 'Slotted waveguide array; length sets horizontal beamwidth; rotates at a fixed or selectable speed; keep the radiating face clean and unpainted'],
        ['Turning unit (pedestal)', 'Motor, gearbox, bearing, rotary joint, azimuth encoder and heading marker (bearing pulse) switch; often houses the transceiver (up-mast); may have a motor drive / heater'],
        ['Transceiver', 'Up-mast in the turning unit or down-mast with a waveguide to the antenna (maker)'],
        ['Waveguide / coax', 'Must be dry and undamaged; flanges and gaskets sealed; moisture or a dent gives loss and arcing'],
        ['Processor / display', 'Signal processing, tracking, chart overlay, alarms and sensor interfaces; increasingly a PC-based console'],
        ['Power supply unit', 'Ship supply to radar internal supplies; often separate supplies for turning unit motor and transceiver']]) +
      NF3() + H('Interswitch') + L([
        'Lets either display use either transceiver – e.g. the X-band display on the S-band antenna – so the two radars back each other up.',
        'Set and test <b>every path</b> (each display on each transceiver), not just the normal configuration; a path that is never used is the one that fails when needed.',
        'After switching, check on the display which transceiver is selected, that the heading line and range are correct, and that sensor inputs are still valid.',
        'Interswitch configuration and cabling are set up by the maker at installation; changes are maker work.']) +
      H('Performance monitor') + L([
        'A built-in means of checking transmitter and receiver performance, used to detect a significant drop in system performance (IMO radar performance standard).',
        'Run it regularly and whenever the picture looks weak; compare the reading with the reference recorded at installation or after the last magnetron change (maker scale).',
        'A falling trend points to an ageing magnetron, poor tuning, waveguide loss or a dirty / iced antenna – check the cheap causes first.',
        'Log the readings with the date and TX hours – useful for trending and for survey.']) +
      H('Picture checks') + L([
        'Heading line alignment against a known transit or a well-defined object right ahead – a misaligned heading line shows as a bearing error. Correction is via the maker’s installation menu.',
        'Range calibration, and no sector showing a shadow or a lost bearing (masts, funnels, cranes cause blind sectors – documented at installation).']) + NOTE
    ],
    ['tt', '🎯', 'Target tracking (TT / ARPA)', () =>
      `<p><b>Target tracking (TT)</b> is the current IMO term (radar performance standard MSC.192(79)); <b>ARPA</b> (automatic radar plotting aid) is the older term still used in SOLAS V/19 and on board. The radar acquires echoes (manually or automatically within acquisition zones) and calculates each target’s course, speed, <b>CPA</b> (closest point of approach) and <b>TCPA</b> (time to CPA).</p>` +
      NF4() + H('What it depends on') + L([
        '<b>Heading</b> accuracy and stability – a heading error or a lagging gyro feed directly corrupts target vectors.',
        '<b>Own speed</b>: through the water (sea-stabilised, used for collision avoidance and aspect) or over ground (ground-stabilised, used for navigation).',
        'A clean, correctly tuned picture – weak or cluttered echoes cause lost or swapped tracks.',
        'Correct <b>antenna position</b> (CCRP – consistent common reference point) and installation offsets entered at commissioning.']) +
      H('Functions you will see') + L([
        'True and relative vectors, past positions (trails), CPA / TCPA limits and alarms, lost-target alarm, guard / acquisition zones, trial manoeuvre.',
        'AIS target display with filtering, and <b>association</b> of AIS and radar targets so the same ship is not shown twice.',
        'Test / simulation targets from the maker’s service menu, used for commissioning and checks.']) +
      H('ETO angle') + L([
        'Most tracking complaints are <b>sensor</b> complaints: check heading, speed and position source status before suspecting the tracker.',
        'After any gyro, log, GNSS or interswitch change, check the tracking with a real or test target.',
        'CCRP and antenna offsets are installation settings – changes are maker work and must be recorded.']) + NOTE
    ],
    ['safety', '⚠️', 'RF & HV hazards', () =>
      NF5() + H('High voltage inside the transceiver') + L([
        'The magnetron modulator works with <b>high voltages</b> and stored energy; only open the transceiver isolated, after the maker’s discharge time, and following the maker’s safety instructions.',
        'Display and power supply units contain mains voltages – isolate and prove dead before opening.',
        'Transceiver repairs beyond module replacement are normally maker work.']) +
      H('RF radiation') + L([
        '<b>RF radiation hazard</b>: do not stand close to a transmitting antenna or look into an open waveguide. The maker states the hazard distances in the manual and often on the antenna; observe them.',
        'Never transmit with the waveguide disconnected or the antenna removed.',
        'Warning notices at the mast / radar platform and in the manual are survey items.']) +
      H('Working aloft at the scanner') + L([
        'Before going aloft: radar <b>switched off / transmit inhibited</b> (on <b>all</b> radars whose beam reaches the work area), the <b>scanner safety switch</b> (where fitted) opened, and the supply isolated and tagged under the permit-to-work for working aloft. Inform the bridge.',
        'Rotating antenna: crush and impact hazard – the safety switch must stop rotation before anyone approaches.',
        'Other transmitting antennas nearby (VHF, satcom) may also need to be switched off – follow the company procedure for working aloft.']) +
      H('Magnetron handling') + L([
        'A magnetron contains a strong magnet: store spares as the maker recommends, away from other magnetic items and instruments, and handle carefully – it is fragile.']) + NOTE
    ],
    ['interfaces', '🔌', 'Interfaces & dependencies', () =>
      H('Data in') + TB(['Input', 'Used for', 'If it fails'], [
        ['Heading (gyro / THD), e.g. HDT or THS sentence, or synchro / stepper via converter on older ships', 'North-up / course-up display, true bearings, target tracking, chart overlay', 'Display reverts to head-up / unstabilised; tracking unreliable; alarm'],
        ['Speed through water (log), e.g. VBW / VHW', 'Sea-stabilised mode for collision avoidance', 'Tracking accuracy degraded; operators may use manual speed'],
        ['Position, COG and SOG (GNSS), e.g. GGA / RMC / VTG', 'Ground-stabilised mode, chart overlay, AIS target association', 'Overlay and ground stabilisation lost; alarm'],
        ['AIS targets (VDM / VDO)', 'Display of AIS targets and AIS / radar target association', 'Only radar-tracked targets shown'],
        ['Time (ZDA)', 'Time stamps', 'Time functions affected']]) +
      H('Data out') + TB(['Output', 'To'], [
        ['Tracked target data (e.g. TTM / TTD type sentences – per maker)', 'ECDIS, other bridge systems'],
        ['Radar image', 'VDR / S-VDR (via the interface the VDR maker specifies)'],
        ['Alerts', 'Bridge alert management system where fitted'],
        ['Radar image / overlay', 'ECDIS where the radar overlay function is fitted']]) +
      L([
        'Data is exchanged as IEC 61162 (NMEA 0183) sentences over serial lines or IEC 61162-450 Ethernet on newer bridges – see ' + A('indcomms.html', 'Industrial Communications') + ' and decode captured sentences with the ' + A('network.html', 'Network &amp; Serial Calculators') + '.',
        'Heading must be high-rate and low-latency for stable tracking – confirm the gyro output used is the one the radar maker specified (sentence type and update rate).',
        'Check the <b>sensor source and status</b> page on the radar after any sensor or interswitch change.']) +
      H('Power supply') + L([
        'Fed from the main switchboard via the navigation distribution as designed; SOLAS Chapter II-1 requires the emergency source of electrical power to supply the navigational aids required by SOLAS V/19 (with allowances by the Administration) – check which radar units are on the emergency board on your ship.',
        'Turning unit motor and transceiver may have separate supplies and breakers – know where they are before working aloft.',
        'See ' + A('switchboards.html', 'MSB &amp; ESB') + ' and ' + A('upsguide.html', 'UPS') + ' for the supply side.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'X-band vs S-band, magnetron vs solid-state – and which type each of your radars is.',
        'Where each transceiver is (up-mast / down-mast), how the interswitch is set and how to test every path.',
        'How to read <b>TX hours</b> and run the <b>performance monitor</b>, and the reference value for each radar.',
        'How to make a radar <b>safe for work aloft</b>: transmit off, scanner safety switch, isolation and tag, permit for working aloft, RF hazard distance from the manual.',
        'The bridge interface diagram: which gyro, log, GNSS and AIS feed each radar, and via which distribution units – see ' + A('gyro.html', 'Gyrocompass &amp; Heading Systems') + ' and ' + A('gnss.html', 'GNSS Receivers') + '.',
        'The basics of IEC 61162 / NMEA 0183 sentences and how to listen to a line with a serial adapter – see ' + A('network.html', 'Network &amp; Serial Calculators') + '.',
        'Power supplies for each radar unit, including emergency supply routing.',
        'What you may do yourself and what is maker-only (installation menus, heading-line and CCRP / offset settings, software updates) – and to record every change.',
        'That radar SARTs respond only to X-band – relevant for ' + A('gmdss.html', 'GMDSS') + ' and SAR drills.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & testing', () =>
      TB(['Interval', 'Task'], [
        ['Per Cargo Ship Safety Equipment / Passenger Ship Safety survey (SOLAS)', 'Radar(s) examined and function-tested by the surveyor as part of the statutory survey'],
        ['Daily / each watch (common practice – confirm with maker / company procedure)', 'Picture quality and heading line check; sensor status page; alarms'],
        ['Weekly / monthly (common practice – confirm with maker / company procedure)', 'Performance monitor reading logged with TX hours; interswitch paths tested'],
        ['Periodically (maker’s recommended hours)', 'Magnetron replacement; turning unit motor brushes (where fitted), gearbox oil / grease and bearing check per maker'],
        ['Periodically (common practice – confirm with maker / company procedure)', 'Clean antenna radiating face; inspect waveguide / cable glands and flanges, turning unit seals and heaters'],
        ['After magnetron change (maker procedure)', 'Tuning and performance monitor reference re-established; record new reference and hours'],
        ['After any repair or sensor change', 'Re-check heading line, sensor sources, tracking and interswitch; record in the log']]) +
      H('Good practice') + L([
        'Keep a radar log: TX hours, performance monitor values, heading line checks, magnetron changes and service visits.',
        'Store spare magnetron, fuses and other spares as recommended by the maker.',
        'All work at the scanner under the working-aloft permit with the radar made safe – see the RF & HV hazards tab.']) + NOTE
    ],
    ['trouble', '🧰', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely causes', 'Checks / actions'], [
        ['No video, sweep rotating', 'Transceiver not transmitting (standby, TX inhibit, magnetron or modulator fault), waveguide / cable fault, receiver fault, interswitch set wrong', 'Check TX status and alarms, interswitch selection, TX hours and performance monitor; check waveguide / cable; call maker service for transceiver faults'],
        ['Weak picture, small targets missing', 'Poor tuning, ageing magnetron, dirty or iced antenna, moisture in waveguide, wrong gain / clutter settings', 'Check auto tune, performance monitor against reference, clean antenna, inspect waveguide; reset settings'],
        ['Performance monitor reading falling over weeks', 'Magnetron ageing, waveguide loss, antenna contamination', 'Trend against TX hours; inspect antenna and waveguide; plan magnetron replacement per maker'],
        ['No rotation / antenna stopped', 'Safety switch open, motor supply or fuse, motor drive fault, iced or jammed antenna', 'Check safety switch and supply; inspect turning unit under isolation and permit'],
        ['Noisy turning unit', 'Bearing or gearbox wear, low lubricant, loose mounting', 'Inspect under isolation and permit; lubricate per maker; plan repair'],
        ['Heading line in wrong place / bearing error', 'Heading line offset incorrect, heading marker switch fault, gyro heading wrong', 'Compare with a transit / fixed object ahead; check gyro heading; heading-line alignment via installation menu (maker procedure)'],
        ['Picture rotating / smearing, unstable north-up', 'Gyro input lost or intermittent, wrong sentence or baud, stepper / synchro converter out of step', 'Check heading source status; listen to the line with a serial adapter; re-sync converter per maker'],
        ['Radar heading differs from gyro', 'Gyro repeater or converter not synchronised, wrong heading source selected', 'Re-align the repeater / converter to the master gyro; check source selection'],
        ['Targets swap or are lost, vectors wrong', 'Heading or speed input error, cluttered picture, wrong stabilisation mode', 'Check heading and log status, stabilisation mode, picture quality'],
        ['AIS and radar target shown twice', 'Association off or limits too tight, wrong antenna / CCRP offsets, position input error', 'Check association settings and offsets; check GNSS input'],
        ['One display has no picture after interswitch change', 'Path not configured or cable fault on that path, transceiver on standby', 'Check interswitch selection and status; test the path; maker if configuration is wrong'],
        ['Blank or shadow sector', 'Mast / structure blind sector, antenna or rotary joint fault', 'Compare with installation blind-sector record; inspect antenna and rotary joint']]) + NOTE
    ],
    ['survey', '🔍', 'Survey & audit points', () =>
      L([
        '<b>Statutory safety equipment survey</b>: radar(s) working as listed in the safety equipment record; tracking aid / ARPA, heading and sensor inputs; interswitch; second radar functionally independent where required (SOLAS V/19).',
        '<b>Picture and functions</b>: picture quality, heading line alignment, performance monitor, target tracking and AIS display, both radars and interswitch working, SART detection with X-band.',
        '<b>Type approval</b>: equipment type-approved (SOLAS V/18) – documentation available.',
        '<b>Records</b>: radar defects and repairs, service reports, magnetron hours, performance monitor log.',
        '<b>Safety</b>: RF radiation hazard warnings, scanner safety switch, permit-to-work records for work aloft.',
        '<b>PSC</b>: a radar defect is recorded and reported per company procedure and flag requirements; operation of radar and tracking by the officers is often checked as part of bridge familiarity.']) + NOTE
    ],
    ['refs', '📚', 'References', () =>
      TB(['Document', 'What this guide uses it for'], [
        ['SOLAS Chapter V – Safety of Navigation (Regulations 18 and 19)', 'Carriage requirements for 9 GHz / 3 GHz radar and tracking aids; type approval'],
        ['IMO MSC.192(79) – Performance standards for radar equipment', 'Warm-up and standby times, target tracking, performance monitor'],
        ['IEC 62388 – Maritime navigation and radiocommunication equipment and systems: Shipborne radar', 'Test standard for type approval of radars to the IMO radar performance standard'],
        ['IEC 61162 series – Digital interfaces for navigational equipment', 'Sensor inputs and outputs (NMEA 0183 / IEC 61162-450)'],
        ['SOLAS Chapter II-1 – Emergency source of electrical power', 'Supply of the navigational aids required by SOLAS V/19 from the emergency source']]) +
      `<p>Makers’ manuals and the flag Administration give the actual requirements for each vessel. Related guides: ${A('ecdis.html', 'ECDIS')}, ${A('ais.html', 'AIS')}, ${A('gyro.html', 'Gyrocompass &amp; Heading Systems')}, ${A('vdr.html', 'VDR / S-VDR')}.</p>` + NOTE
    ]
  ];
  ETO.page({
    title: 'Radar & ARPA (Guide)', icon: '📡', accent: '#0f766e',
    subtitle: 'The ETO’s view of shipborne radar – X-band and S-band, magnetron and solid-state transceivers, scanner and turning unit, interswitch and performance monitor, sensor inputs and target tracking (TT / ARPA), RF and HV hazards – with maintenance, troubleshooting and survey points.',
    refs: ['SOLAS Ch. V', 'IMO MSC.192(79)', 'IEC 62388', 'IEC 61162', 'SOLAS Ch. II-1'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
