(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const NOTE = '<p>General guidance only. SOLAS, the flag Administration, class rules, the IMO performance standards, the type-approval documents and the maker’s manuals always govern. Items labelled “common practice” must be confirmed with the maker / company procedure.</p>';

  const NF1 = () => { const D = ETO.D; return ETO.fig({ id: 'aph', title: 'Heading control – a closed loop', w: 880, h: 330, minw: 700,
  svg: D.box(20, 100, 130, 48, 'Set heading', 'officer', 'set') + D.pa('150,124 192,124') +
    D.hs('sum', `<circle class="sym" cx="210" cy="124" r="17"/>`) + D.t(210, 130, 'Σ', 'sy') + D.t(186, 114, '+', 'lb') + D.t(222, 158, '−', 'lb') +
    D.pa('227,124 268,124') + D.t(248, 116, 'error', 'bs') +
    D.box(270, 90, 170, 68, 'Autopilot', 'gain · counter-rudder', 'ctl') + D.pa('440,124 498,124') + D.t(470, 96, 'rudder order', 'bs') +
    D.box(500, 100, 140, 48, 'Steering gear', 'control + power units', 'sg') + D.pa('640,124 698,124') +
    D.box(700, 100, 160, 48, 'Rudder → ship', 'heading changes', 'sh') + D.pa('780,148 780,248') +
    D.box(700, 250, 160, 48, 'Gyro / THD', 'actual heading', 'gy') + D.hs('act', D.w('700,274 210,274') + D.pa('210,274 210,143') + `<polyline class="hitp" points="700,274 210,274 210,143"/>`) + D.t(450, 266, 'actual heading', 'bs') +
    D.hs('fbk', D.w('570,148 570,205 380,205') + D.pa('380,205 380,160') + `<polyline class="hitp" points="570,148 570,205 380,205 380,160"/>`) + D.t(476, 222, 'rudder feedback (angle transmitter)', 'bs') +
    D.box(270, 10, 170, 44, 'Speed · ROT', 'log / GNSS · gyro', 'spd', '', 'alt') + D.pa('355,54 355,88') +
    D.w('430,90 430,32 468,32') + D.pa('468,32 488,32') + D.box(490, 10, 200, 44, 'Status & alarms', 'BAM · BNWAS · VDR', 'al', '', 'red'),
  keys: {
    set: ['Set heading', 'Entered by the officer; course changes are made on the autopilot panel.'],
    sum: ['Comparison', 'Heading error = set heading − actual heading.'],
    ctl: ['Autopilot controller', 'Rudder (proportional gain), counter-rudder (derivative), weather / yaw band, rudder limit and ROT or radius limit – names vary with maker. Adaptive autopilots tune these from speed and ship response.'],
    sg: ['Steering gear', 'Receives the rudder order (analogue signal, solenoid valve commands or serial bus, depending on maker). Poor settings give excessive rudder activity and wear.'],
    sh: ['Rudder and ship', 'The rudder turns the ship and the heading changes.'],
    gy: ['Heading sensor', 'Gyro or THD; a heading monitor compares two sources where fitted. Heading sensor failure – officer takes over.'],
    spd: ['Speed and ROT inputs', 'Speed (log or GNSS) adapts the rudder gain to the ship’s speed; ROT from the gyro / ROT sensor or calculated internally.'],
    fbk: ['Rudder feedback', 'Rudder angle transmitter (follow-up unit) back to the autopilot – independent of the SOLAS rudder angle indicator. A misaligned feedback unit gives a standing rudder offset.'],
    act: ['Actual heading', 'Fed back and compared with the set heading – the loop is closed through the ship itself.'],
    al: ['Status and alarms', 'Off-heading alarm (limit set by the navigators – monitoring only, it does not take control), heading monitor, power / system failure, rudder feedback failure. “Autopilot in use” often goes to BNWAS and VDR.'] } }); };
  const NF2 = () => { const D = ETO.D; const W1 = [60, 260], W2 = [460, 100], W3 = [800, 180], nrm = v => { const l = Math.hypot(v[0], v[1]); return [v[0] / l, v[1] / l]; };
const u1 = nrm([W2[0] - W1[0], W2[1] - W1[1]]), u2 = nrm([W3[0] - W2[0], W3[1] - W2[1]]), n1 = [-u1[1], u1[0]];
const th = Math.acos(u1[0] * u2[0] + u1[1] * u2[1]), R = 300, d = R * Math.tan(th / 2);
const WO = [W2[0] - u1[0] * d, W2[1] - u1[1] * d], E = [W2[0] + u2[0] * d, W2[1] + u2[1] * d], WR = [W2[0] - u1[0] * (d + 80), W2[1] - u1[1] * (d + 80)];
const f = p => p.map(v => v.toFixed(1)).join(' '), off = (p, k) => [p[0] + n1[0] * k, p[1] + n1[1] * k], n2 = [-u2[1], u2[0]], off2 = (p, k) => [p[0] + n2[0] * k, p[1] + n2[1] * k]; const W3e = [W3[0] - u2[0] * 50, W3[1] - u2[1] * 50];
const S = [W1[0] + u1[0] * 150, W1[1] + u1[1] * 150], Sh = off(S, 22);
return ETO.fig({ id: 'apt', title: 'Track control – planned track, cross-track error and turns', w: 820, h: 350, minw: 640,
  svg: D.hs('lim', `<path d="M${f(off(W1, -30))}L${f(off(WO, -30))}M${f(off(W1, 30))}L${f(off(WO, 30))}M${f(off2(E, -30))}L${f(off2(W3e, -30))}M${f(off2(E, 30))}L${f(off2(W3e, 30))}" fill="none" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="6 5"/>`) + D.t(off(W1, 30)[0] + 4, off(W1, 30)[1] + 22, 'off-track limit', 'warn', 'start') +
    D.hs('trk', `<path d="M${f(W1)}L${f(WO)}A${R} ${R} 0 0 1 ${f(E)}L${f(W3)}" fill="none" stroke="var(--accent)" stroke-width="3"/><path class="hitp" d="M${f(W1)}L${f(WO)}A${R} ${R} 0 0 1 ${f(E)}L${f(W3)}"/>`) +
    `<path d="M${f(WO)}L${f(W2)}L${f(E)}" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="3 4" opacity=".6"/>` +
    D.hs('wp', [W1, W2, W3].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="7" style="fill:var(--card);stroke:var(--accent);stroke-width:2.6"/>`).join('')) + D.t(W1[0] - 14, W1[1] + 5, 'WP 1', 'lb', 'end') + D.t(W2[0], W2[1] - 16, 'WP 2', 'lb') + D.t(W3[0] - 6, W3[1] + 26, 'WP 3', 'lb') +
    D.hs('wo', `<circle cx="${WO[0].toFixed(1)}" cy="${WO[1].toFixed(1)}" r="6" fill="#16a34a"/>`) + D.t(WO[0] - 8, WO[1] - 14, 'wheel-over', 'lb', 'end') +
    D.hs('warn', `<circle cx="${WR[0].toFixed(1)}" cy="${WR[1].toFixed(1)}" r="6" fill="#d97706"/>`) + D.t(WR[0] - 10, WR[1] - 12, 'turn warning', 'bs', 'end') +
    D.hs('ship', `<path d="M${Sh[0]} ${Sh[1]}m-6 6l6-16 6 16z" class="sym" transform="rotate(68 ${Sh[0]} ${Sh[1]})"/>`) +
    D.hs('xte', `<line x1="${S[0].toFixed(1)}" y1="${S[1].toFixed(1)}" x2="${Sh[0].toFixed(1)}" y2="${Sh[1].toFixed(1)}" stroke="#dc2626" stroke-width="2.6"/><line class="hitp" x1="${S[0]}" y1="${S[1]}" x2="${Sh[0]}" y2="${Sh[1]}"/>`) + D.t(Sh[0] + 14, Sh[1] + 18, 'cross-track error', 'lb', 'start') +
    D.hs('env', `<line class="ar c3" x1="${Sh[0] - 10}" y1="${Sh[1] + 60}" x2="${Sh[0] - 2}" y2="${Sh[1] + 16}" marker-end="url(#ah)"/>`) + D.t(Sh[0] + 4, Sh[1] + 70, 'wind / current', 'bs', 'start') +
    D.box(460, 270, 130, 48, 'ECDIS', 'route · XTE · posn', 'ec') + `<line class="ar" x1="590" y1="287" x2="660" y2="287" marker-end="url(#ah)"/><line class="ar dash" x1="660" y1="301" x2="590" y2="301" marker-end="url(#ah)"/>` +
    D.box(660, 270, 140, 48, 'Autopilot', 'track control', 'ap') + D.t(625, 322, 'alarms back', 'bs'),
  keys: {
    trk: ['Planned track', 'Route between waypoints from the ECDIS. The system keeps the ship on it, correcting the cross-track error caused by wind and current.'],
    wp: ['Waypoints', 'Define the legs of the route. The turn does not start at the waypoint – it starts at the wheel-over point before each waypoint, using the turn radius from the route data.'],
    wo: ['Wheel-over', 'Where the turn starts so that the ship follows the curved track to the next leg.'],
    warn: ['Turn warning', 'The officer is warned before each waypoint turn; turns are acknowledged as the system requires.'],
    ship: ['Own ship', 'Pushed off the track by wind and current.'],
    xte: ['Cross-track error (XTE)', 'Distance from the planned track – the system steers to reduce it.'],
    lim: ['Off-track limit', 'Set for each leg from the route data. Off-track alarm when the cross-track error exceeds the limit.'],
    env: ['Wind and current', 'Cause the cross-track error.'],
    ec: ['ECDIS', 'Supplies route, waypoints, position and cross-track data. Track control depends on a valid GNSS position – a position failure must give an alarm.'],
    ap: ['Autopilot (TCS)', 'On loss of ECDIS or position data it falls back to heading control or demands manual takeover (maker) – test at commissioning and after software changes. Alarms go back to ECDIS / BAM.'] } }); };
  const NF3 = () => { const D = ETO.D; const ptr = (x, y, v) => `<g data-v="${v}"><line class="ptr" x1="270" y1="134" x2="${x}" y2="${y}"/></g>`;
return ETO.fig({ id: 'aps', title: 'Steering modes – who commands the rudder', w: 860, h: 330, minw: 680,
  svg: D.box(30, 30, 150, 48, 'Autopilot', 'heading / track', 'ap', 'ap') + D.box(30, 110, 150, 48, 'Hand (FU)', 'wheel / tiller', 'fu', 'fu') + D.box(30, 190, 150, 48, 'NFU', 'push-buttons / lever', 'nfu', 'nfu') +
    D.w('180,54 205,54 205,114 246,114', 'ap') + D.w('180,134 240,134', 'fu') + D.w('180,214 205,214 205,154 246,154', 'nfu') +
    D.hs('sel', `<circle class="sym" cx="270" cy="134" r="32"/><circle cx="246" cy="114" r="3.5" fill="currentColor"/><circle cx="240" cy="134" r="3.5" fill="currentColor"/><circle cx="246" cy="154" r="3.5" fill="currentColor"/>`) +
    ptr(248, 116, 'pa') + ptr(242, 134, 'pf') + ptr(248, 152, 'pn') + `<circle cx="270" cy="134" r="5" fill="currentColor"/>` + D.t(270, 186, 'mode selector', 'lb') +
    D.w('302,134 350,134', 'ctl') + D.box(350, 110, 170, 48, 'Steering control', 'system 1 / 2', 'sc', 'ctl') + D.w('520,134 580,134', 'ctl') +
    D.box(580, 110, 150, 48, 'Steering gear', 'power units', 'sg', 'g') + D.w('730,134 760,134', 'g') + D.box(760, 110, 80, 48, 'Rudder', '', 'rd', 'g') +
    D.hs('fb', D.w('800,158 800,290 12,290 12,54', 'fb') + `<polyline class="hitp" points="800,158 800,290 12,290 12,54"/>`) + `<polyline class="ar" data-p="fb" points="12,54 28,54" marker-end="url(#ah)"/><polyline class="ar" data-p="fb" points="12,134 28,134" marker-end="url(#ah)"/>` + D.dot(12, 134) + D.t(406, 284, 'rudder feedback (follow-up) – not used by NFU', 'bs') +
    D.box(580, 200, 150, 48, 'Local control', 'steering gear room', 'loc', 'loc', 'alt') + `<polyline class="ar" data-p="loc" points="655,200 655,160" marker-end="url(#ah)"/>`,
  steps: [
    { t: 'Autopilot', d: 'The autopilot computes the rudder order from heading / track error and drives the steering gear via follow-up control, using rudder feedback.', live: ['ap', 'ctl', 'g', 'fb'], show: ['pa'] },
    { t: 'Hand – follow-up (FU)', d: 'The helmsman sets a rudder angle with the wheel or tiller; the system moves the rudder to that angle using rudder feedback. SOLAS V/24: it must be possible to establish manual control immediately.', live: ['fu', 'ctl', 'g', 'fb'], show: ['pf'] },
    { t: 'Non-follow-up (NFU)', d: 'Push-buttons or lever run the rudder port / starboard directly while held – no angle feedback in the loop. The back-up mode.', live: ['nfu', 'ctl', 'g'], show: ['pn'] },
    { t: 'Local / emergency', d: 'Control from the steering gear compartment (SOLAS II-1/29), independent of the bridge. Emergency steering drills at least once every three months (SOLAS V/26).', live: ['loc', 'g'] }],
  keys: {
    ap: ['Autopilot', 'Heading or track control.'],
    fu: ['Hand steering (FU)', 'Follow-up: wheel or tiller sets the rudder angle.'],
    nfu: ['Non-follow-up', 'Rudder moves while the button / lever is held.'],
    sel: ['Mode selector switch', 'Worn contacts can leave the autopilot “in command” but with no rudder output, or block NFU. Override / takeover function where fitted – test as part of steering checks. Changeover by, or under supervision of, a responsible officer.'],
    sc: ['Steering control system', 'Usually two systems; separate supplies for autopilot and steering control with failure alarms on each. Check which system the autopilot drives and that it works on both.'],
    sg: ['Steering gear', 'Power units / pumps. SOLAS V/25: more than one power unit running in areas needing special caution, where they can run together.'],
    rd: ['Rudder', 'Its angle is fed back by the rudder angle transmitter.'],
    fb: ['Rudder feedback', 'Rudder angle transmitter back to the autopilot and follow-up control; NFU works without it.'],
    loc: ['Local / emergency control', 'From the steering gear compartment – see the Steering Gear guide.'] } }); };
  const S = [
    ['overview', '🎯', 'Overview', () =>
      `<p>The <b>autopilot</b> is formally a <b>heading control system (HCS)</b> or a <b>track control system (TCS)</b>. It automatically keeps the ship on a set heading or along a planned straight track by sending rudder orders to the steering gear control system. The navigating officers decide when and how it is used; the ETO keeps it, its sensor inputs and its interface to the steering gear working and makes sure the changeover to manual steering always works.</p>` +
      H('Carriage and use (SOLAS Chapter V)') + L([
        '<b>SOLAS V/19</b>: ships of <b>10,000 GT and upwards</b> shall have a heading or track control system, or other means, to automatically control and keep to a heading and/or straight track.',
        '<b>SOLAS V/18</b>: the equipment must be of a type approved by the Administration to the IMO performance standards – IMO has adopted separate performance standards for heading control systems and for track control systems (test standards ISO 11674 and IEC 62065).',
        '<b>SOLAS V/24</b>: use of heading and/or track control systems – immediate manual control, qualified helmsperson available, changeover by or under a responsible officer, testing of manual steering – see the steering tab.',
        '<b>SOLAS V/25</b>: more than one steering gear power unit in operation in areas where navigation demands special caution, when the units are capable of simultaneous operation.']) +
      H('System overview') + TB(['Part', 'Function'], [
        ['Control unit / operator panel', 'Mode selection, set heading, parameters, alarms; usually on the steering console at the conning position'],
        ['Processor / steering computer', 'Compares set and actual heading (or track) and computes the rudder order'],
        ['Heading input', 'Gyrocompass or transmitting heading device (THD), often with a heading monitor comparing two sources'],
        ['Rudder order output', 'To the steering gear follow-up control (analogue signal, solenoid valve commands or serial bus, depending on maker)'],
        ['Rudder feedback unit', 'Rudder angle transmitter on the tiller / rudder stock giving the actual rudder angle back to the autopilot'],
        ['Mode / changeover switch', 'Selects autopilot, hand (follow-up), non-follow-up or other modes on the steering console']]) +
      H('Related guides') +
      `<p>Heading comes from the ${A('gyro.html', 'Gyrocompass &amp; Heading Systems')}, speed from the ${A('speedlog.html', 'Speed Log')} or ${A('gnss.html', 'GNSS Receivers')}, and in track control the route from the ${A('ecdis.html', 'ECDIS')}. The steering gear, its power units and SOLAS II-1 requirements are in the ${A('steering.html', 'Steering Gear guide')}. The BNWAS is often switched to automatic mode by the autopilot – see ${A('bnwas.html', 'BNWAS')}.</p>` + NOTE
    ],
    ['hcs', '🧭', 'Heading control', () =>
      `<p>In <b>heading control</b> the officer sets a heading; the autopilot compares it with the actual heading from the gyro / THD and moves the rudder to remove the error. Course changes are made by the officer on the autopilot panel.</p>` +
      NF1() + H('Inputs and outputs (generic)') + L([
        '<b>Heading</b> – gyro or transmitting heading device (THD); a heading monitor compares two heading sources where fitted.',
        '<b>Speed</b> – speed log or GNSS speed; used to adapt rudder gain to the ship’s speed.',
        '<b>Rate of turn</b> – from the gyro / ROT sensor or calculated internally (maker).',
        '<b>Rudder order</b> – output to the steering gear control (analogue signal, solenoid valve commands or serial bus, depending on maker).',
        '<b>Rudder feedback</b> – rudder angle transmitter (follow-up unit) back to the autopilot; independent of the SOLAS rudder angle indicator.',
        '<b>Status outputs</b> – autopilot in use (often to BNWAS and VDR), alarms to the bridge alert / alarm system.']) +
      H('Control settings the officer adjusts') + L([
        'Rudder (proportional gain), counter-rudder (derivative), weather / yaw band, rudder limit and rate-of-turn or radius limit – names vary with maker.',
        'Adaptive autopilots tune these automatically from speed and ship response; manual parameters remain available on most models.',
        'Turns can be made at a set rate of turn or radius on many models, which limits heel and rudder activity.',
        'Poor settings give excessive rudder activity, wear of the steering gear and higher fuel use – a navigational matter, but often reported to the ETO as a “fault”.']) +
      H('Off-heading alarm') + L([
        'Raised when the actual heading deviates from the set heading by more than an adjustable limit (value set by the navigators within the range the maker allows).',
        'It is a monitoring alarm – it does <b>not</b> take control. A persistent off-heading alarm in calm weather points to a steering gear, feedback or heading sensor problem.']) +
      H('Other typical alarms (heading control)') + TB(['Alarm', 'Meaning'], [
        ['Heading sensor failure', 'Heading input lost or invalid – officer takes over'],
        ['Heading monitor / heading difference', 'Two heading sources differ by more than the set limit'],
        ['Power / system failure', 'Autopilot supply or processor failure'],
        ['Rudder feedback failure', 'No valid rudder angle signal (maker-dependent)']]) + NOTE
    ],
    ['tcs', '🛤️', 'Track control', () =>
      `<p>In <b>track control</b> the system keeps the ship on a planned track between waypoints, correcting for cross-track error caused by wind and current, and makes the turns at the waypoints from the route data. The route and position normally come from the ECDIS – see ${A('ecdis.html', 'ECDIS')}.</p>` +
      NF2() + H('Heading control vs track control') + TB(['Item', 'Heading control (HCS)', 'Track control (TCS)'], [
        ['Controls', 'Ship’s heading to a set course', 'Ship’s position along a planned track (cross-track error) and heading'],
        ['Main inputs', 'Heading (gyro / THD), speed (for adaptive gain), rudder feedback', 'As HCS plus position (GNSS via ECDIS), route / waypoints, cross-track data from ECDIS'],
        ['Course changes', 'Set by the officer on the autopilot', 'Follows the planned route; turns at waypoints per the route data (with warning before the turn)'],
        ['Typical alarms', 'Off-heading, heading sensor failure, power / system failure', 'As HCS plus off-track (cross-track limit), position sensor failure, end of track, ECDIS / data failure'],
        ['Fallback on sensor loss', 'Alarm; officer takes over', 'Alarm; usually falls back to heading control or requires manual takeover (maker)']]) +
      H('What the ETO should check in track control') + L([
        'The ECDIS-to-autopilot interface: which unit is the track “master”, which sentences or network messages carry the route and cross-track data, and the alarms passed back.',
        'Position source and its integrity: track control depends on a valid GNSS position; a position failure must give an alarm.',
        'That the system changes over to heading control or demands manual takeover as the maker describes when the ECDIS or position data is lost – test it during commissioning and after software changes.',
        'That the officer is warned before each waypoint turn and that turns are acknowledged as the system requires.',
        'Re-test the ECDIS–autopilot interface after any ECDIS or autopilot software update.']) + NOTE
    ],
    ['steering', '🔁', 'Steering interface & changeover', () =>
      `<p>The autopilot is one of several steering control modes selected on the bridge steering console. The steering gear itself, its power units and SOLAS II-1 requirements are in the ${A('steering.html', 'Steering Gear guide')}.</p>` +
      NF3() + H('Steering modes (generic)') + TB(['Mode', 'How the rudder is commanded'], [
        ['Autopilot (heading / track)', 'Autopilot computes the rudder order from heading / track error and drives the steering gear via follow-up control'],
        ['Hand (follow-up, FU)', 'Helmsman sets a rudder angle with the wheel or tiller; the system moves the rudder to that angle using rudder feedback'],
        ['Non-follow-up (NFU)', 'Push-buttons or lever run the rudder port / starboard directly while held; no angle feedback in the loop – the backup mode'],
        ['Local / emergency (steering gear room)', 'Control from the steering gear compartment, as required by SOLAS II-1/29 – see the Steering Gear guide']]) +
      H('SOLAS V/24 – use of heading and/or track control systems') + L([
        'In areas of high traffic density, in restricted visibility and in all other hazardous navigational situations, where heading and/or track control systems are in use it shall be possible to establish <b>manual control of the ship’s steering immediately</b>.',
        'In those circumstances the officer in charge of the navigational watch shall have available without delay the services of a <b>qualified helmsperson</b> ready to take over.',
        'The changeover from automatic to manual steering and vice versa shall be made by, or under the supervision of, a <b>responsible officer</b>.',
        'The <b>manual steering shall be tested</b> after prolonged use of heading and/or track control systems, and before entering areas where navigation demands special caution.']) +
      H('SOLAS V/25 and V/26') + L([
        '<b>V/25</b>: in areas where navigation demands special caution, ships shall have more than one steering gear power unit in operation when such units are capable of simultaneous operation.',
        '<b>V/26</b>: steering gear checks and tests within 12 hours before departure, and emergency steering drills at least once every three months – details in the ' + A('steering.html', 'Steering Gear guide') + '.',
        'SOLAS V/26 also requires simple operating instructions with a block diagram of the changeover procedures to be displayed on the bridge and in the steering gear compartment.']) +
      H('What the ETO looks at in the interface') + L([
        'Mode selector switch contacts and relays – a worn contact can leave the autopilot “in command” but with no rudder output, or block NFU.',
        'Rudder feedback unit: mechanical linkage, zero alignment and signal; a misaligned feedback unit gives a standing rudder offset.',
        'Separate supplies for the autopilot and the steering control systems; failure alarms on each.',
        'Override / takeover function where fitted (e.g. turning the wheel or operating the NFU tiller overrides the autopilot) – test as part of steering checks.',
        'Which steering system (1 / 2) the autopilot drives, and that it works on both.']) + NOTE
    ],
    ['interfaces', '🔌', 'Interfaces & dependencies', () =>
      H('Data in and out (IEC 61162 / NMEA, typical)') + TB(['Direction', 'Typical sentences / signals', 'Connected to'], [
        ['In – heading', 'HDT or THS (high update rate as the maker specifies)', 'Gyrocompass / THD'],
        ['In – rate of turn', 'ROT', 'Gyro / ROT sensor'],
        ['In – speed', 'VBW, VHW or VTG', 'Speed log / GNSS'],
        ['In – track / route (track control)', 'HTC (heading / track control command), route and cross-track data, or maker network protocol', 'ECDIS'],
        ['Out – autopilot status', 'HTD (heading / track control data), contact for “autopilot in use”', 'ECDIS, VDR, BNWAS'],
        ['In / out – rudder', 'RSA (rudder sensor angle), ROR (rudder order status), or analogue / solenoid signals', 'Rudder feedback unit, steering gear control, VDR'],
        ['Out – alerts', 'Alert sentences or dry contacts', 'Bridge alarm panel / bridge alert management']]) +
      L([
        'Sentence structure, baud rates and IEC 61162-1 / -450 are covered in ' + A('indcomms.html', 'Industrial Communications') + '; decode captured sentences (HDT, THS, ROT, RSA, VBW …) with the NMEA decoder in ' + A('network.html', 'Network &amp; Serial Calculators') + '.',
        'Heading must be high-rate and low-latency – confirm the gyro output used is the one the autopilot maker specified – see ' + A('gyro.html', 'Gyrocompass &amp; Heading Systems') + '.',
        'Alerts are presented on the bridge alarm panel or the ' + A('bam.html', 'Bridge Alert Management') + ' system where fitted.',
        'The VDR records rudder order and response and the autopilot status – see ' + A('vdr.html', 'VDR / S-VDR') + '.',
        'The BNWAS in automatic mode is activated by the “heading / track control engaged” signal – see ' + A('bnwas.html', 'BNWAS') + '.']) +
      H('Power supply') + L([
        'The autopilot and the steering control systems have their own supplies with failure alarms on the bridge; SOLAS II-1/29 sets the supply arrangements for the bridge steering control systems – see the ' + A('steering.html', 'Steering Gear guide') + '.',
        'Where the autopilot is fed from a UPS or from the steering control supply, follow the approved drawings; a supply failure must alarm and must not prevent manual steering.',
        'Know which emergency-source circuits feed the steering control and the autopilot (emergency load list / drawings).']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'How each <b>steering mode</b> (autopilot, FU, NFU, local) is selected and what the selector physically switches; where the autopilot rudder order and rudder feedback are wired.',
        'The SOLAS V/24 duties around manual steering – the officer decides the changeover; the ETO makes sure the changeover and manual modes actually work.',
        'Which <b>heading, speed and position sources</b> feed the autopilot, and what happens on loss of each.',
        'The difference between heading control and track control, and how the ECDIS–autopilot interface behaves on loss of data.',
        'The meaning of the autopilot parameters, so that “fault” reports caused by settings can be told apart from real defects.',
        'The off-heading and heading-monitor alarms: where they sound, and that they do not take control.',
        'How to check rudder feedback zero and full-angle alignment against the rudder angle indicator and the mechanical scale.',
        'The autopilot’s supply circuits and alarms, and the link to BNWAS (automatic mode) and VDR.',
        'What is maker-only (installation parameters, ship model, software) – and to record every change.',
        'Never leave the autopilot or its changeover defective without logging it, informing the master and raising a defect report.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & testing', () =>
      TB(['Interval', 'Task'], [
        ['Within 12 hours before departure', 'Steering gear checks and tests per SOLAS V/26 – includes the remote steering control systems and steering positions on the bridge; the autopilot changeover is normally checked at the same time (company procedure)'],
        ['At least once every three months', 'Emergency steering drills per SOLAS V/26'],
        ['After prolonged autopilot use and before areas needing special caution', 'Test manual steering (SOLAS V/24)'],
        ['Per safety equipment survey (SOLAS)', 'Heading / track control system examined and function-tested by the surveyor'],
        ['Daily / each watch (common practice – confirm with maker / company procedure)', 'No standing alarms; heading source correct; changeover switch positions correct'],
        ['Periodically (common practice – confirm with maker / company procedure)', 'Rudder feedback unit linkage, fixings and zero; mode selector contacts; connectors and cable glands; off-heading alarm test'],
        ['After any steering, sensor or autopilot work', 'Check rudder feedback zero and full-angle alignment, mode changeover, override, off-heading alarm and autopilot output before handing back to the bridge'],
        ['After ECDIS or autopilot software change', 'Re-test track control interface, data loss behaviour and alarms (common practice – confirm with maker)']]) +
      H('Good practice') + L([
        'Record the results in the PMS and the log book where required.',
        'Record parameter and installation settings before and after maker service visits.',
        'Keep spare fuses and, where the maker recommends, a spare rudder feedback unit.']) + NOTE
    ],
    ['trouble', '🧰', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely causes', 'Checks / actions'], [
        ['Autopilot engaged but rudder does not move', 'Mode selector contact fault, no steering gear power unit running, autopilot output stage or interface fault, control supply failure', 'Change to hand / NFU first (bridge safety); check pump running, selector contacts, autopilot output signal and supplies'],
        ['Ship sails with constant offset / standing rudder', 'Rudder feedback unit misaligned, weather offset, mechanical slack in feedback linkage', 'Compare rudder feedback with the independent rudder angle indicator and the actual rudder; re-zero per maker'],
        ['Frequent off-heading alarms in calm sea', 'Wrong autopilot parameters, heading sensor noise, slow steering gear, feedback fault', 'Check settings with the navigators, compare gyro sources, check steering gear response time'],
        ['Rudder hunting / excessive rudder activity', 'Parameters too aggressive, noisy heading input, feedback linkage slack', 'Review settings with the navigators; check heading signal and feedback linkage'],
        ['Track control drops out to heading mode', 'Lost position or route data from ECDIS, GNSS fault, cross-track limit exceeded', 'Check ECDIS and GNSS status and interface'],
        ['Autopilot heading source alarm', 'Gyro failure, data line fault, heading monitor difference', 'Check gyro and repeater distribution; compare with magnetic / second gyro'],
        ['Rudder feedback failure alarm', 'Feedback unit fault, broken linkage, cable or connector fault', 'Steer in hand / NFU; inspect feedback unit and cable under permit'],
        ['Autopilot works on steering system 1 but not 2', 'Changeover relay or wiring fault on one system', 'Check the changeover contacts and the output path for system 2'],
        ['Override by wheel / tiller does not work', 'Override switch or detection fault', 'Raise defect; inform the master; test after repair'],
        ['BNWAS not active although autopilot is engaged', '“Autopilot in use” signal lost', 'Check the status contact / signal to the BNWAS']]) + NOTE
    ],
    ['survey', '🔍', 'Survey & audit points', () =>
      L([
        'Heading / track control system fitted where required (SOLAS V/19) and type-approved (SOLAS V/18).',
        'Changeover to manual steering works quickly, from every steering position; override functions work where fitted.',
        'Off-heading and heading-monitor alarms function.',
        'Records of manual steering tests (SOLAS V/24) and steering gear tests and drills (SOLAS V/26) in the log.',
        'Changeover block diagram and operating instructions displayed on the bridge and in the steering gear compartment (SOLAS V/26).',
        'Rudder feedback agrees with the rudder angle indicator and the actual rudder.',
        'In track control: ECDIS–autopilot interface works and alarms on data loss.',
        'Defects that cannot be fixed are recorded, reported to the company and, where required, to flag / class – PSC may detain for inoperative required navigation equipment.']) + NOTE
    ],
    ['refs', '📚', 'References', () =>
      TB(['Document', 'What this guide uses it for'], [
        ['SOLAS Chapter V – Safety of Navigation (Regs. 18, 19, 24, 25, 26)', 'Type approval (V/18), carriage of heading/track control (V/19), use of heading/track control and manual steering (V/24), steering gear power units (V/25), steering tests, drills and changeover diagram (V/26)'],
        ['SOLAS Chapter II-1 – Regulation 29 (steering gear)', 'Local control in the steering gear compartment, bridge steering control supplies'],
        ['IMO performance standards for heading control systems', 'Heading control functions and alarms'],
        ['IMO performance standards for track control systems', 'Track control functions and alarms'],
        ['ISO 11674 – Ships and marine technology: Heading control systems', 'Test standard for heading control systems'],
        ['IEC 62065 – Maritime navigation and radiocommunication equipment and systems: Track control systems', 'Test standard for track control systems']]) +
      `<p>Also referred to in the text: IEC 61162 series (NMEA 0183 / IEC 61162-450 – HDT, THS, ROT, HTC, HTD, RSA, ROR sentences), and the ${A('steering.html', 'Steering Gear guide')} for SOLAS II-1/29–30. Class rules and the makers’ manuals give the actual values for each vessel.</p>` + NOTE
    ]
  ];
  ETO.page({
    title: 'Autopilot – Heading & Track Control (Guide)', icon: '🎯', accent: '#4338ca',
    subtitle: 'The ETO’s view of the autopilot – heading control vs track control, sensor inputs, rudder order and feedback, off-heading alarm, interface to the steering gear and changeover to manual steering (SOLAS V/24–25), maintenance, troubleshooting and survey points.',
    refs: ['SOLAS Ch. V', 'SOLAS II-1/29', 'ISO 11674', 'IEC 62065', 'IMO HCS PS', 'IMO TCS PS'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
