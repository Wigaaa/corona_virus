(function () {
  const { heading: H, stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const NOTE = '<p>General guidance only. SOLAS, the flag Administration, class rules, the approved drawings, the maker’s manuals and the company SMS always govern. Items labelled “common practice” must be confirmed with the maker / company procedure.</p>';


  const NF1 = () => { const D = ETO.D; const PR = '#d97706', RT = '#2563eb';
const ln = (pts, c) => `<polyline points="${pts}" fill="none" stroke="${c}" stroke-width="4.2" stroke-linejoin="round"/>`;
const ram = (x, y, rod) => `<rect class="sym" x="${x}" y="${y - 11}" width="70" height="22" rx="3"/>` + `<line x1="${rod[0]}" y1="${y}" x2="${rod[1]}" y2="${y}" stroke="var(--ink-2)" stroke-width="8"/>`;
const iv = (x, y, c) => `<path d="M${x - 9} ${y - 7}v14l18-14v14z" fill="${c || 'var(--card)'}" stroke="${c || 'var(--ink-2)'}" stroke-width="1.8"/>`;
// system rows: y = ram / straight-line level, yr = routed line level, yv = valve top, ret = return path
const sys = (n, y, yr, by) => D.box(20, by, 110, 50, 'Reservoir ' + n, 'level switch LS', 'res') + D.box(160, by, 120, 50, 'Pump unit ' + n, 'motor + pump', 'pu') + D.box(300, by, 118, 50, 'Direction valve', 'solenoids', 'dv') +
  D.w(`130,${y} 160,${y}`) + D.w(`280,${y} 300,${y}`) + D.w(`418,${y} 520,${y}`) + D.w(`380,${by + (n === 1 ? 0 : 50)} 380,${yr} 780,${yr} 780,${y} 760,${y}`) +
  D.w(n === 1 ? `360,${by + 50} 360,${by + 70} 75,${by + 70} 75,${by + 50}` : `360,${by} 360,${by - 20} 75,${by - 20} 75,${by}`);
const flow = (n, y, yr, by, swap) => {
  const s = ln(`418,${y} 520,${y}`, swap ? RT : PR) + ln(`380,${by + (n === 1 ? 0 : 50)} 380,${yr} 780,${yr} 780,${y} 760,${y}`, swap ? PR : RT) + ln(`280,${y} 300,${y}`, PR) +
    ln(n === 1 ? `360,${by + 50} 360,${by + 70} 75,${by + 70} 75,${by + 50}` : `360,${by} 360,${by - 20} 75,${by - 20} 75,${by}`, RT);
  return s;
};
const rot = cw => `<path d="${cw ? 'M666 148A34 34 0 0 1 666 192' : 'M666 192A34 34 0 0 0 666 148'}" fill="none" class="ar c1" style="stroke-width:2.6" marker-end="url(#ah)"/>`;
return ETO.fig({ id: 'sgr', title: 'Electro-hydraulic ram gear – two independent systems, automatic isolation (typical 4-ram, plunger rams)', w: 860, h: 380, minw: 700,
  svg: D.hs('st', `<rect class="blk" x="20" y="6" width="110" height="34" rx="7"/>` + D.t(75, 28, 'Storage tank', 'lb')) + D.w('20,23 8,23 8,245 20,245') + D.w('75,40 75,70') +
    sys(1, 95, 45, 70) + sys(2, 245, 295, 220) +
    `<g data-v="p">` + flow(1, 95, 45, 70, false) + flow(2, 245, 295, 220, true) + rot(true) + `</g>` +
    `<g data-v="q">` + flow(1, 95, 45, 70, true) + flow(2, 245, 295, 220, false) + rot(false) + `</g>` +
    `<g data-v="o">` + flow(2, 245, 295, 220, true) + rot(true) + `</g>` +
    D.hs('iv', iv(460, 95) + iv(460, 45) + iv(460, 245) + iv(460, 295)) + D.t(460, 74, 'isolation valves', 'bs') + D.t(460, 274, 'isolation valves', 'bs') +
    `<g data-v="iso">` + iv(460, 95, '#dc2626') + iv(460, 45, '#dc2626') + D.t(540, 140, 'system 1 isolated', 'warn') + `</g>` +
    D.t(511, 88, 'A', 'lb') + D.t(511, 38, 'B', 'lb') + D.t(511, 238, 'B', 'lb') + D.t(511, 288, 'A', 'lb') +
    D.hs('ram', ram(520, 95, [590, 637]) + ram(690, 95, [643, 690]) + ram(520, 245, [590, 637]) + ram(690, 245, [643, 690])) +
    D.hs('til', `<line x1="640" y1="84" x2="640" y2="256" stroke="var(--ink-2)" stroke-width="7" stroke-linecap="round"/><circle cx="640" cy="170" r="18" fill="var(--card)" stroke="var(--ink-2)" stroke-width="3"/>`) + D.t(612, 178, 'rudder stock', 'bs', 'end') +
    `<rect x="640" y="322" width="22" height="6" fill="${PR}"/>` + D.t(668, 329, 'pressure', 'bs', 'start') + `<rect x="740" y="322" width="22" height="6" fill="${RT}"/>` + D.t(768, 329, 'return', 'bs', 'start') +
    `<g data-v="m1">` + D.t(310, 340, 'A pressurised, B to return: rams on one side push, the opposite rams are pushed back', 'lb') + `</g>` +
    `<g data-v="m2">` + D.t(310, 340, 'Valves switched: B pressurised, A to return – the rudder turns the other way', 'lb') + `</g>` +
    `<g data-v="m3">` + D.t(310, 340, 'Low level → both lines of system 1 closed, hydraulic-lock alarm – system 2 keeps steering', 'warn') + `</g>` +
    `<g data-v="m4">` + D.t(310, 340, 'Find the leak, top up from the storage tank, test the level switches and isolation', 'lb') + `</g>`,
  steps: [
    { t: 'Rudder one way', d: 'Each pump unit has its own direction valve and two lines, A and B, one to each ram of its pair. A is pressurised and B is connected to return: one ram pushes the tiller, the opposite ram is pushed back and its oil returns to the reservoir.', show: ['p', 'm1'] },
    { t: 'Rudder the other way', d: 'The steering control switches the direction-valve solenoids: B is pressurised and A returns. (With a variable-delivery pump the pump stroke reverses the flow instead of a direction valve.)', show: ['q', 'm2'] },
    { t: 'Low oil level – automatic isolation', d: 'The isolation / hydraulic-lock system closes BOTH lines of the affected system on low level and gives the alarm; system 2 keeps steering. SOLAS II-1/29 allows two such systems instead of an auxiliary gear when a single failure in piping or one power unit can be isolated and steering maintained or speedily regained.', show: ['o', 'iso', 'm3'] },
    { t: 'Restore and test', d: 'Find the leak (external or between circuits), isolate the affected circuit per maker, top up from the storage tank and test the level switches and the isolation. Never bypass the alarm. The level switches and solenoid valves are the ETO’s scope.', show: ['iso', 'm4'] }],
  keys: {
    st: ['Storage tank', 'Permanent oil storage to top up the reservoirs.'],
    res: ['Reservoir with level switch', 'Each system has its own reservoir. The level switch gives the low-level alarm (bridge and machinery space) and triggers the automatic isolation.'],
    pu: ['Pump unit', 'Electric motor plus pump. Constant-delivery pump with a direction valve, or variable-delivery pump with servo / torque-motor stroke control.'],
    dv: ['Direction valve', 'Solenoid-operated from the steering control: sends pump flow to line A or B and connects the other line to return.'],
    iv: ['Isolation valves', 'On both lines of each system – closing only one would not isolate it. They close automatically on low level.'],
    ram: ['Plunger rams', 'Single-acting: pressure pushes the plunger against the tiller / crosshead; the opposite ram of the pair is pushed back and its oil returns.'],
    til: ['Tiller and rudder stock', 'Turned by the rams; the rudder feedback unit is linked to the stock.'] } }); };
  const NF2 = () => { const D = ETO.D; const c = 160, cx = 230, P = (r, a) => `${(cx + r * Math.cos(a * Math.PI / 180)).toFixed(1)},${(c + r * Math.sin(a * Math.PI / 180)).toFixed(1)}`;
const sec = (a1, a2, f) => `<path d="M${P(36, a1)}L${P(96, a1)}A96 96 0 0 1 ${P(96, a2)}L${P(36, a2)}A36 36 0 0 0 ${P(36, a1)}Z" fill="${f}"/>`;
const HP = 'color-mix(in srgb,#f59e0b 45%,var(--card))', LP = 'color-mix(in srgb,#2563eb 18%,var(--card))';
const vane = a => `<line x1="${P(36, a).split(',')[0]}" y1="${P(36, a).split(',')[1]}" x2="${P(96, a).split(',')[0]}" y2="${P(96, a).split(',')[1]}" stroke="var(--ink-2)" stroke-width="7"/>`;
const abut = a => `<path d="M${P(100, a - 9)}L${P(38, a - 3)}L${P(38, a + 3)}L${P(100, a + 9)}Z" fill="#94a3b8" stroke="var(--ink-2)" stroke-width="1.6"/>`;
const V = [-90, 30, 150], AB = [-30, 90, 210];
return ETO.fig({ id: 'srv', title: 'Rotary vane steering gear – cross-section (typical 3-vane)', w: 860, h: 320, minw: 680,
  svg: D.hs('ch', V.map(v => sec(v, v + 60, HP) + sec(v - 60, v, LP)).join('')) +
    D.hs('st', `<circle cx="${cx}" cy="${c}" r="100" fill="none" stroke="var(--ink-2)" stroke-width="6"/>` + AB.map(abut).join('')) +
    D.hs('vn', V.map(vane).join('') + `<circle cx="${cx}" cy="${c}" r="36" fill="color-mix(in srgb,var(--accent) 18%,var(--card))" stroke="var(--ink-2)" stroke-width="2.4"/><circle cx="${cx}" cy="${c}" r="16" fill="var(--ink-2)"/>`) +
    `<path d="M${P(122, -80)}A122 122 0 0 0 ${P(122, -120)}" fill="none" class="ar c2" marker-end="url(#ah)"/>` +
    `<rect x="440" y="70" width="22" height="16" rx="3" fill="${HP}"/>` + D.t(472, 83, 'oil pressure – pushes the vanes', 'lb', 'start') +
    `<rect x="440" y="100" width="22" height="16" rx="3" fill="${LP}"/>` + D.t(472, 113, 'return side', 'lb', 'start') +
    D.t(440, 160, 'Vanes on the rotor are fixed to the rudder stock.', 'bs', 'start') + D.t(440, 180, 'Pressure between vane and stator abutment', 'bs', 'start') +
    D.t(440, 198, 'turns the stock directly – no tiller, no rams.', 'bs', 'start') + D.t(440, 228, 'Same electrical scope as a ram gear: pump motors,', 'bs', 'start') +
    D.t(440, 246, 'valve solenoids, rudder feedback.', 'bs', 'start'),
  keys: {
    ch: ['Oil chambers', 'Between each vane and the fixed abutments; pressure on one side, return on the other. Swap them to turn the other way.'],
    st: ['Stator housing and abutments', 'Fixed to the ship; leakage across vanes or abutments reduces performance.'],
    vn: ['Rotor with vanes', 'Keyed to the rudder stock – the vanes turn it directly.'] } }); };
  const NF3 = () => { const D = ETO.D; const P = (cx, cy, r, a) => `${(cx + r * Math.sin(a * Math.PI / 180)).toFixed(1)},${(cy + r * Math.cos(a * Math.PI / 180)).toFixed(1)}`;
const ln = (cx, cy, a, d) => `<line x1="${cx}" y1="${cy}" x2="${P(cx, cy, 150, a).split(',')[0]}" y2="${P(cx, cy, 150, a).split(',')[1]}" stroke="var(--ink-2)" stroke-width="2.4" ${d ? 'stroke-dasharray="6 4"' : ''}/>`;
const lb = (cx, cy, a, t) => { const p = P(cx, cy, 170, a).split(','); return D.t(+p[0], +p[1] + 4, t, 'lb'); };
const arc = (cx, cy, a1, a2) => `<path d="M${P(cx, cy, 118, a1)}A118 118 0 0 0 ${P(cx, cy, 118, a2)}" fill="none" class="ar c1" style="stroke-width:2.6" marker-end="url(#ah)"/>`;
const pan = (cx, ls, k) => D.hs(k, `<circle cx="${cx}" cy="40" r="9" fill="var(--ink-2)"/><line x1="${cx}" y1="40" x2="${cx}" y2="178" stroke="var(--mut)" stroke-width="1.4" stroke-dasharray="3 4"/>` + ls);
return ETO.fig({ id: 'sra', title: 'SOLAS II-1/29 rudder movement – main and auxiliary steering gear', w: 860, h: 300, minw: 680,
  svg: pan(220, ln(220, 40, -35) + ln(220, 40, 35) + ln(220, 40, 30, true) + arc(220, 40, -35, 30), 'mn') +
    lb(220, 40, -35, '35° P') + lb(220, 40, 35, '35° S') + D.t(318, 156, '30°', 'lb', 'start') + D.t(220, 196, '≤ 28 s', 'warn') +
    D.t(220, 236, 'Main: 35° one side → 30° other side', 'bl') + D.t(220, 256, 'deepest seagoing draught,', 'bs') + D.t(220, 272, 'maximum ahead service speed', 'bs') +
    pan(640, ln(640, 40, -15) + ln(640, 40, 15) + arc(640, 40, -15, 15), 'ax') +
    lb(640, 40, -15, '15°') + lb(640, 40, 15, '15°') + D.t(640, 196, '≤ 60 s', 'warn') +
    D.t(640, 236, 'Auxiliary: 15° one side → 15° other side', 'bl') + D.t(640, 256, 'deepest seagoing draught, ½ max ahead', 'bs') + D.t(640, 272, 'service speed or 7 kn, whichever is greater', 'bs'),
  keys: {
    mn: ['Main steering gear', 'From 35° on one side to 35° on the other at deepest seagoing draught and maximum ahead service speed, and under the same conditions from 35° on either side to 30° on the other in not more than 28 s (SOLAS II-1/29).'],
    ax: ['Auxiliary steering gear', 'From 15° on one side to 15° on the other in not more than 60 s at deepest seagoing draught and one half of maximum ahead service speed or 7 knots, whichever is greater (SOLAS II-1/29).'] } }); };
  const NF4 = () => { const D = ETO.D; const AR = (pts, p) => `<polyline class="ar" data-p="${p}" points="${pts}" marker-end="url(#ah)"/>`;
return ETO.fig({ id: 'sfu', title: 'Steering control modes – follow-up, non-follow-up and autopilot (typical)', w: 860, h: 300, minw: 680,
  svg: D.box(20, 20, 150, 56, 'Autopilot', 'heading vs gyro', 'ap', 'ap') + AR('170,48 315,48 315,100', 'ap') + D.t(244, 40, 'rudder order', 'bs') +
    D.box(20, 112, 150, 56, 'Helm', 'rudder order (FU)', 'hm', 'hm') + AR('170,140 240,140', 'hm') +
    D.box(240, 100, 150, 80, 'FU control', 'order vs feedback', 'fu', 'fu') + AR('390,140 460,140', 'fu') +
    D.box(430, 10, 190, 50, 'NFU tiller', 'port / stbd while pressed', 'nfu', 'nf') + AR('525,60 525,112', 'nf') +
    D.box(460, 112, 130, 56, 'Valves / pump', 'solenoids or stroke', 'vp', 'fu nf') + AR('590,140 660,140', 'fu nf') +
    D.box(660, 112, 170, 56, 'Rams → rudder', '', 'rd', 'fu nf') + AR('745,168 745,230', 'fu') +
    D.box(660, 230, 170, 50, 'Rudder feedback unit', '', 'fb', 'fu') + AR('660,255 315,255 315,180', 'fu') + D.t(490, 247, 'actual rudder angle', 'bs'),
  steps: [
    { t: 'Follow-up (FU)', d: 'The helm order is a rudder angle; the control system compares it with the rudder feedback and drives the gear until they match. Depends on the feedback unit – check its zero and linkage.', live: ['hm', 'fu'] },
    { t: 'Non-follow-up (NFU)', d: 'The tiller / push buttons drive the rudder port or starboard while pressed – no angle comparison. Back-up mode if FU or the feedback fails; acts directly on the valve solenoids or pump control.', live: ['nf'] },
    { t: 'Autopilot', d: 'Heading set-point compared with the gyro; the output is a rudder order to the FU system. Changeover from automatic to manual steering must be possible immediately (SOLAS V/24).', live: ['ap', 'fu'] }],
  keys: {
    ap: ['Autopilot (heading control)', 'Interfaces: heading input, rudder feedback, alarms (off-heading, power failure).'],
    hm: ['Helm (FU)', 'Gives a rudder-angle order.'],
    fu: ['FU control', 'Amplifier / control card comparing order and feedback. If the rudder works in NFU but not FU, suspect the feedback or this card.'],
    nfu: ['NFU tiller', 'Direct port / starboard command, no feedback needed.'],
    vp: ['Valves / pump control', 'Directional solenoid valves (constant-delivery pump) or pump stroke control (variable-delivery pump).'],
    rd: ['Rams and rudder', 'The steering gear moves the rudder.'],
    fb: ['Rudder feedback unit', 'Potentiometer / synchro / transmitter linked to the stock. The bridge rudder angle indicator is independent of the control system.'] } }); };
  const NF5 = () => { const D = ETO.D; return ETO.fig({ id: 'sps', title: 'Steering gear supply – two exclusive circuits (typical, SOLAS II-1/30)', w: 860, h: 330, minw: 680,
  svg: D.bush(30, 330, 80, 'msb', 'm', 'Main switchboard') + D.bush(440, 760, 80, 'esb', 'e', 'Emergency switchboard') +
    D.gen(700, 30, '', 'eg') + D.t(728, 35, 'Em. gen.', 'lb', 'start') + D.brk(700, 49, 80, 'egb') + D.dot(700, 80) +
    D.dot(280, 80) + D.brk(280, 80, 130, 'tie', '', 'm') + D.w('280,130 480,130 480,80', 'm') + D.dot(480, 80) + D.t(380, 122, 'feeder to ESB', 'bs') +
    D.dot(110, 80) + D.brk(110, 80, 160, 'c1', '', 'm') + D.box(25, 160, 170, 60, 'Starter 1', 'SC prot. · overload ALARM', 'st', 'm') + D.w('110,220 110,254', 'm') + D.mot(110, 270, 'Power unit 1', 'pu', 'm') +
    D.dot(580, 80) + D.brk(580, 80, 160, 'c2', '', 'm') + D.box(495, 160, 170, 60, 'Starter 2', 'SC prot. · overload ALARM', 'st', 'm') + D.w('580,220 580,254', 'm') + D.mot(580, 270, 'Power unit 2', 'pu', 'm') +
    D.hs('al', `<rect x="250" y="180" width="200" height="66" rx="9" fill="none" stroke="var(--mut)" stroke-dasharray="5 4"/>` + D.t(350, 200, 'Alarms & indications', 'lb') + D.t(350, 218, 'bridge and machinery control', 'bs') + D.t(350, 234, 'position', 'bs')) +
    D.t(110, 316, 'circuit 1 – exclusive', 'bs') + D.t(580, 316, 'circuit 2 – may pass through the ESB', 'bs'),
  keys: {
    msb: ['Main switchboard', 'Two exclusive circuits for each electric or electro-hydraulic steering gear come from the main switchboard (SOLAS II-1/30).'],
    esb: ['Emergency switchboard', 'One of the two circuits may pass through it. Where the rudder stock is over 230 mm in way of the tiller, an alternative power supply must be provided automatically within 45 s (SOLAS II-1/29).'],
    eg: ['Emergency generator', 'Emergency source – the alternative supply for ≥ 30 min (ships ≥ 10,000 GT) or ≥ 10 min (other ships), or an independent source in the steering gear compartment.'],
    egb: ['Emergency generator breaker', 'Closes automatically on loss of main power.'],
    tie: ['Feeder MSB → ESB', 'Normally feeds the emergency switchboard from the main switchboard.'],
    c1: ['Circuit 1 breaker', 'Short-circuit protection; rated for all motors that may run simultaneously.'],
    c2: ['Circuit 2 breaker', 'Separate route – power circuits, control systems, cables and pipes separated as far as practicable.'],
    st: ['Steering starter', 'Short-circuit protection and an overload ALARM – not a normal overload trip, the steering function takes priority. Excess-current protection, if fitted, for not less than twice full-load current. Phase-failure alarm on three-phase supplies.'],
    pu: ['Power unit motor', 'Restarts automatically when power is restored; can be started from the bridge; running indication on the bridge and at the machinery control position.'],
    al: ['Alarms and indications', 'Power failure of a power unit and of a bridge control system, low hydraulic level (bridge); overload and phase failure (machinery space / control room); motors running (bridge and machinery control position).'] } }); };
  // ---------- all steering types: map (tap) ----------
  const SRC = [
    ['IMO – MSC.1/Circ.1416 (13 June 2012), Unified interpretation of SOLAS II-1/28 and II-1/29 for ships with propulsion and steering systems other than traditional arrangements (azimuthing propulsors, water jets). Read for this page; it has been superseded by Rev.1', 'https://www.traficom.fi/files/media/regulation/22635-MSC_1-Circ_1416_-_Tulkinta_SOLAS_II-1_28_seka_II-1_29.pdf'],
    ['IMO – MSC.1/Circ.1416/Rev.1 (26 June 2019) – supersedes the 2012 circular, for use from 1 January 2020 (checked by search only – use this version for the current wording and figures)', 'https://www.deutsche-flagge.de/de/redaktion/dokumente/interpretationen/solas/ii-1/msc-1-circ-1416-rev-1-unified-interpretations-of-solas-regulations-ii-1-28-ii-1-29-and-ii-1-30.pdf'],
    ['IMO – SDC 12 (19–23 January 2026) meeting summary – goal-based revision of SOLAS II-1 Part C and V for all steering and propulsion systems; roadmap: adoption 2029, in force 1 January 2032', 'https://www.imo.org/en/mediacentre/meetingsummaries/pages/sdc-12.aspx'],
    ['Wärtsilä Encyclopedia of Marine and Energy Technology – Steering gear (ram, Rapson slide, rotary vane)', 'https://www.wartsila.com/encyclopedia/term/steering-gear'],
    ['Wärtsilä Encyclopedia – Rudder (balanced, spade, semi-spade, flap, Schilling, twisted leading edge)', 'https://www.wartsila.com/encyclopedia/term/rudder'],
    ['Wärtsilä Encyclopedia – Waterjet (steering and reversing bucket)', 'https://www.wartsila.com/encyclopedia/term/waterjet'],
    ['Wärtsilä – Gate Rudder (two rudder foils, one each side of the propeller)', 'https://www.wartsila.com/marine/products/propulsors-and-gears/energy-saving-technology/gate-rudder-tm'],
    ['IEEE – Mechanical arrangements onboard ship of innovative permanent magnet linear actuators for steering gear (research on electric rudder drive without hydraulics; checked by search only)', 'https://ieeexplore.ieee.org/document/8171675/']];
  const NF6 = () => { const D = ETO.D;
    let s = D.box(330, 14, 200, 46, 'Steering order', 'helm · autopilot · joystick', 'or', '', 'alt');
    s += D.w('430,60 430,84') + D.dot(430, 84) + D.w('215,100 215,84 645,84 645,100');
    s += D.box(105, 100, 220, 46, 'A – Steer with a rudder', 'a gear turns the rudder', 'fa', '', 'alt') + D.box(535, 100, 220, 46, 'B – Steer with the thrust', 'the propulsor itself steers', 'fb', '', 'alt');
    const col = (cx, rows) => { let q = D.w(`${cx},146 ${cx},${206 + 62 * (rows.length - 1)}`);
      rows.forEach(([l, r], i) => { const y = 180 + 62 * i, m = y + 26;
        q += D.w(`${cx - 15},${m} ${cx + 15},${m}`) + D.dot(cx, m) + D.box(cx - 200, y, 185, 52, l[0], l[1], l[2]) + D.box(cx + 15, y, 185, 52, r[0], r[1], r[2]); });
      return q; };
    s += D.t(122, 172, 'THE GEAR', 'zn') + D.t(308, 172, 'THE RUDDER', 'zn');
    s += col(215, [[['Ram', 'pistons push a tiller', 'rm'], ['Conventional', 'spade · semi-spade', 'rc']], [['Rotary vane', 'oil turns a rotor', 'rv'], ['High-lift', 'flap · fishtail', 'rh']], [['Electric / hand', 'motor, or hand pump', 'el'], ['Twin / gate', 'two rudders', 'rg']]]);
    s += col(645, [[['Azimuth thruster', 'unit turns 360°', 'az'], ['Podded drive', 'motor in the pod', 'pd']], [['Voith-Schneider', 'blade pitch steers', 'vs'], ['Waterjet', 'nozzle and bucket', 'wj']], [['Outboard / sterndrive', 'small craft', 'ob'], ['Tunnel thruster', 'low-speed aid only', 'tt']]]);
    return ETO.fig({ id: 'stt', title: 'All ship steering types on one page (tap a box)', w: 860, h: 372, minw: 680, svg: s, keys: {
      or: ['Steering order', 'From the helm (follow-up), NFU tiller, autopilot, track control, or a joystick / DP system. See Steering control & alarms.'],
      fa: ['A – Rudder steering', 'A steering gear turns a rudder in the water flow. This is the “traditional arrangement” that SOLAS II-1/29 was written for.'],
      fb: ['B – Thrust steering', 'No rudder: the direction of thrust is changed. For these ships SOLAS II-1/28 and 29 are applied through MSC.1/Circ.1416 (now Rev.1).'],
      rm: ['Ram steering gear', 'Two or four hydraulic rams move the tiller through a link or a Rapson slide.'],
      rv: ['Rotary vane steering gear', 'Oil pressure between a fixed stator and a vaned rotor turns the rudder stock directly.'],
      el: ['Electric and hand gear', 'Electric: a motor drives the rudder without hydraulics. Hand gear: a hand pump or wheel – small craft, or the emergency gear on some ships (typical).'],
      rc: ['Conventional rudders', 'Balanced, spade and semi-spade. See Rudder types.'],
      rh: ['High-lift rudders', 'A flap or a fishtail trailing edge gives more side force for the same rudder size.'],
      rg: ['Twin and gate rudders', 'Two rudders, each with its own actuator. A gate rudder has one foil on each side of the propeller.'],
      az: ['Azimuth thruster', 'The whole unit rotates to point the thrust. See Azimuth & Retractable Thrusters.'],
      pd: ['Podded drive', 'Like an azimuth thruster, with the electric motor inside the pod. See Pods & Rim-Driven Thrusters.'],
      vs: ['Voith-Schneider propeller', 'Vertical blades on a rotating disc; changing their pitch steers and drives. See Voith-Schneider Propellers.'],
      wj: ['Waterjet', 'The jet is turned sideways to steer and deflected forward by a bucket to go astern.'],
      ob: ['Outboard and sterndrive', 'The whole lower unit is turned by a cable, hydraulic cylinder or electric actuator (typical, small craft).'],
      tt: ['Tunnel thruster', 'Side force for low-speed manoeuvring. It helps the steering; it does not replace the steering gear. See Tunnel Thrusters.'] } }); };

  // ---------- rudder types (tap) ----------
  const NF7 = () => { const D = ETO.D;
    const FL = 'fill="color-mix(in srgb,var(--accent) 22%,var(--card))" stroke="var(--ink-2)" stroke-width="2.2" stroke-linejoin="round"';
    const HL = 'fill="color-mix(in srgb,#94a3b8 45%,var(--card))" stroke="var(--ink-2)" stroke-width="2.2" stroke-linejoin="round"';
    const st = (x, y1, y2) => `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 4"/>`;
    const hull = x => `<path d="M${x - 85} 62H${x + 95}" stroke="var(--ink-2)" stroke-width="5"/>`;
    const side = (x, k, body, a, b) => D.hs(k, `<rect class="hit" x="${x - 110}" y="36" width="220" height="196"/>` + hull(x) + `<rect x="${x - 5}" y="40" width="10" height="28" ${HL}/>` + body + st(x, 34, 190)) + D.t(x, 212, a, 'bl') + D.t(x, 230, b, 'bs');
    const prop = (x, y, r = 34) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="${r}" fill="var(--ink-2)"/><line x1="${x}" y1="${y}" x2="${x + 24}" y2="${y}" stroke="var(--ink-2)" stroke-width="6"/>`;
    const foil = 'M34 0C34 -9 22 -12 6 -11L-54 -2V2L6 11C22 12 34 9 34 0Z';
    let s = D.t(430, 20, 'SEEN FROM THE SIDE – bow to the right · dashed red = turning axis · grey = fixed to the hull', 'zn');
    s += side(145, 'nb', `<path d="M145 68H190V186H145Z" ${HL}/><path d="M145 70H72V186H145Z" ${FL}/>`, 'Unbalanced', 'all blade behind the axis');
    s += side(430, 'ss', `<path d="M430 66H474L466 124H430Z" ${HL}/><path d="M430 70H362V186H462V126H430Z" ${FL}/>`, 'Semi-spade (horn)', 'fixed horn carries the pintle');
    s += side(715, 'sp', `<path d="M650 70H745L738 186H660Z" ${FL}/>`, 'Full spade', 'hangs from the stock only');
    s += D.t(430, 262, 'SEEN FROM ABOVE – propeller to the right', 'zn');
    const top = (x, k, body, a, b) => D.hs(k, `<rect class="hit" x="${x - 125}" y="272" width="250" height="150"/>` + body) + D.t(x, 402, a, 'bl') + D.t(x, 420, b, 'bs');
    s += top(145, 'fl', prop(212, 330) + `<g transform="translate(145 330) rotate(-24)"><path d="M34 0C34 -9 22 -12 6 -11L-34 -5V5L6 11C22 12 34 9 34 0Z" ${FL}/><g transform="translate(-37 0) rotate(-26)"><path d="M0 -5L-30 0L0 5Z" fill="#f59e0b" stroke="var(--ink-2)" stroke-width="2"/></g><circle r="4" fill="#dc2626"/></g>`, 'Flap (Becker type)', 'flap turns further than the blade');
    s += top(430, 'fi', prop(497, 330) + `<g transform="translate(430 330) rotate(-24)"><path d="M34 0C34 -11 22 -14 8 -13L-38 -4L-56 -12V12L-38 4L8 13C22 14 34 11 34 0Z" ${FL}/><circle r="4" fill="#dc2626"/></g>`, 'Fishtail (Schilling type)', 'no flap – flared trailing edge');
    s += top(715, 'ga', prop(705, 324, 25) + `<g transform="translate(710 282)"><path d="${foil}" ${FL}/><circle r="4" fill="#dc2626"/></g><g transform="translate(710 366)"><path d="${foil}" ${FL}/><circle r="4" fill="#dc2626"/></g>`, 'Gate rudder', 'one foil each side of the propeller');
    return ETO.fig({ id: 'srd', title: 'Rudder types (simplified shapes, tap one)', w: 860, h: 432, minw: 680, svg: s, keys: {
      nb: ['Unbalanced rudder', 'The whole blade is behind the turning axis, so the gear must work against the full water force. More torque than a balanced rudder of the same size.'],
      ss: ['Semi-spade rudder', 'A fixed horn on the hull supports the blade at a pintle. The movable area is smaller than a comparable spade rudder, so maximum lift is lower (Wärtsilä).'],
      sp: ['Full spade rudder', 'Hangs from the stock with no lower support. Part of the blade is ahead of the axis (balanced). Usually chosen for high force at large angles, but needs a large stock and a thick profile (Wärtsilä).'],
      fl: ['Flap rudder', 'A linkage or hydraulics turns the trailing flap further than the blade. Wärtsilä gives 60–70 % higher maximum lift than a conventional rudder of the same shape, size and area.'],
      fi: ['Fishtail rudder', 'A flared trailing edge recovers lift without a flap. Works at angles up to 70° (Wärtsilä), so the gear must be able to turn that far.'],
      ga: ['Gate rudder', 'Two high-lift foils, one on each side of the propeller. They add thrust on passage and direct thrust when manoeuvring (Wärtsilä).'] } }); };

  // ---------- steering without a rudder (stepper) ----------
  const NF8 = () => { const D = ETO.D; const X = [115, 325, 535, 745], Y = 176;
    const ST = [['a', 0], ['t', -35], ['r', 180]];
    const hull = (x, y) => `<path d="M${x - 62} 34V${y}H${x + 62}V34" fill="color-mix(in srgb,#94a3b8 12%,var(--card))" stroke="var(--ink-2)" stroke-width="3"/>`;
    const blade = '<rect x="-24" y="-20" width="48" height="8" rx="4" fill="var(--ink-2)"/>';
    const FCE = (x, v, d) => `<g data-v="${v}"><polyline class="ar c1" style="stroke-width:2.6" points="${d}" marker-end="url(#ah)"/></g>`;
    let s = '';
    X.forEach((x, i) => { const K = ['az', 'pd', 'vs', 'wj'][i]; let g = hull(x, i < 3 ? 236 : 104) + `<rect class="hit" x="${x - 95}" y="30" width="190" height="240"/>`;
      if (i < 2) ST.forEach(([v, a]) => { g += `<g data-v="${v}"><g transform="translate(${x} ${Y}) rotate(${a})">${blade}<rect x="-10" y="-14" width="20" height="44" rx="10" fill="color-mix(in srgb,var(--accent) 22%,var(--card))" stroke="var(--ink-2)" stroke-width="2.2"/></g>${i ? D.t(x + (v === 't' ? 5 : 0), Y + (v === 'r' ? -3 : v === 't' ? 12 : 13), 'M', 'bs') : ''}</g>`; });
      if (i === 2) { g += `<circle cx="${x}" cy="${Y}" r="32" fill="color-mix(in srgb,var(--accent) 14%,var(--card))" stroke="var(--ink-2)" stroke-width="2.2"/>`;
        ST.forEach(([v, a]) => { g += `<g data-v="${v}">`; for (let b = 0; b < 5; b++) { const d = b * 72, t = d * Math.PI / 180, bx = (x + 25 * Math.sin(t)).toFixed(1), by = (Y - 25 * Math.cos(t)).toFixed(1); g += `<ellipse cx="${bx}" cy="${by}" rx="9" ry="3" transform="rotate(${(d - 28 * Math.cos((d - a) * Math.PI / 180)).toFixed(1)} ${bx} ${by})" fill="var(--ink-2)"/>`; } g += '</g>'; }); }
      if (i === 3) { g += `<rect x="${x - 15}" y="66" width="30" height="58" fill="color-mix(in srgb,var(--accent) 14%,var(--card))" stroke="var(--ink-2)" stroke-width="2.2"/>`;
        [['a r', 0], ['t', -28]].forEach(([v, a]) => { g += `<g data-v="${v}"><g transform="translate(${x} 124) rotate(${a})"><path d="M-15 0H15L10 34H-10Z" fill="color-mix(in srgb,var(--accent) 30%,var(--card))" stroke="var(--ink-2)" stroke-width="2.2"/></g></g>`; });
        g += `<g data-v="a"><polyline class="ar dash" points="${x},162 ${x},212" marker-end="url(#ah)"/></g><g data-v="t"><polyline class="ar dash" points="${x + 18},158 ${x + 41},202" marker-end="url(#ah)"/></g>`;
        g += `<g data-v="r"><path d="M${x - 30} 164Q${x} 192 ${x + 30} 164" fill="none" stroke="#d97706" stroke-width="6"/><polyline class="ar dash" points="${x - 32},160 ${x - 40},116" marker-end="url(#ah)"/><polyline class="ar dash" points="${x + 32},160 ${x + 40},116" marker-end="url(#ah)"/></g>`; }
      s += D.hs(K, g) + D.t(x, 290, ['Azimuth thruster', 'Podded drive', 'Voith-Schneider', 'Waterjet'][i], 'bl') + D.t(x, 308, ['gear turns the unit', 'motor in the pod', 'pitch of the blades', 'nozzle and bucket'][i], 'bs');
      const fx = x - 78; s += FCE(x, 'a', `${fx},190 ${fx},120`) + FCE(x, 't', `${fx + 8},190 ${fx - 24},144`) + FCE(x, 'r', `${fx},120 ${fx},190`); });
    s += D.t(430, 20, 'Stern seen from above, bow at the top · green arrow = force on the ship · dashed = water jet', 'bs');
    s += ['a', 't', 'r'].map((v, i) => `<g data-v="${v}">${D.t(430, 340, ['Ahead', 'Turn to starboard – the stern is pushed to port', 'Astern'][i], 'lb')}</g>`).join('');
    return ETO.fig({ id: 'snr', title: 'Steering without a rudder – ahead, turn, astern', w: 860, h: 352, minw: 680, svg: s,
      steps: [
        { t: 'Ahead', d: 'All four push the ship straight ahead. The thrust itself will do the steering – there is no rudder behind it.', show: ['a'] },
        { t: 'Turn to starboard', d: 'The thrust is swung so the stern is pushed to port and the bow turns to starboard. Azimuth and pod: the unit rotates. Voith-Schneider: the blade pitch changes while the disc keeps turning. Waterjet: the nozzle points the jet to starboard.', show: ['t'] },
        { t: 'Astern', d: 'Azimuth: the unit turns to point the thrust aft (or the pitch is reversed, where fitted). Pod: the unit turns, or the motor reverses (as drawn: turned). Voith-Schneider: pitch changes again. Waterjet: the bucket drops into the jet and deflects it forward – the pump never reverses.', show: ['r'] }],
      keys: {
        az: ['Azimuth thruster', 'Steering motors (hydraulic or electric with VFD) turn the unit. ETO scope: steering drives, angle feedback, thrust-direction indication (typical).'],
        pd: ['Podded drive', 'The propulsion motor hangs in the pod; power and signals pass through slip rings (typical). A fault can take away steering and propulsion together.'],
        vs: ['Voith-Schneider', 'The disc always turns the same way (clockwise as drawn). Each blade changes pitch as it goes round, which gives thrust in any direction. ETO scope: control electronics, actuator valves and position feedback (typical).'],
        wj: ['Waterjet', 'Hydraulic rams move the steering nozzle and the reversing bucket. A waterjet with the main steering function is regarded as the ship’s steering gear (Wärtsilä).'] } }); };
  const S = [
    ['overview', '🧭', 'Overview', () =>
      `<p>The <b>steering gear</b> turns the rudder on command from the bridge. It is an essential service: SOLAS Chapter II-1 Regulations 29 and 30 set its design, power supply, control and alarm requirements, and SOLAS Chapter V Regulation 26 requires checks, tests and drills in service.</p>` +
      H('Where the ETO is involved') + L([
        'Two supply circuits from the switchboard, motor starters, overload and phase-failure alarms.',
        'Control system changeover, solenoid valves, rudder angle feedback and indicators, autopilot interface.',
        'Hydraulic level switches and the automatic isolation / hydraulic-lock system.']) +
      H('Key ideas') + L([
        'The steering gear must keep working after a <b>single failure</b> – hence duplicated power units, duplicated supply circuits and independent control systems (SOLAS II-1/29 and /30).',
        'Steering alarms must reach the <b>bridge</b> and the <b>machinery control position</b> – never disable or bypass them.']) +
      `<p>Related pages: ${A('deckmach.html', 'Deck Machinery & Hydraulics')} (HPUs, valves, ISO 4406 oil cleanliness), ${A('thrusterguide.html', 'Thruster Systems – Overview')}, ${A('dpsystem.html', 'Dynamic Positioning – DP')}, ${A('cpp.html', 'Controllable Pitch Propeller – CPP')} and ${A('motor.html', 'Motors')}.</p>` + NOTE
    ],
    ['alltypes', '🗺️', 'All steering types at a glance', () =>
      `<p>Every ship steers in one of two ways: a <b>steering gear turns a rudder</b>, or the <b>thrust itself is turned</b>. The drawing shows both families.</p>` + NF6() +
      TB(['Steering type', 'Typical ships (common practice)', 'Details'], [
        ['Ram steering gear', 'Large merchant ships', 'Steering gear types & power units (next section)'],
        ['Rotary vane steering gear', 'Merchant ships, ferries, ships needing large rudder angles', 'Next section'],
        ['Electric steering gear', 'Small craft; development for larger ships', 'Next section'],
        ['Hand / hand-hydraulic', 'Boats, small workboats; emergency gear on some ships', 'Next section'],
        ['High-lift, twin and gate rudders', 'Ferries, coasters, offshore vessels, ships that manoeuvre often', 'Rudder types section'],
        ['Azimuth thruster', 'Tugs, offshore and DP vessels', A('thrusterazimuth.html', 'Azimuth & Retractable Thrusters')],
        ['Podded drive', 'Cruise ships, ferries, icebreakers', A('thrusterpod.html', 'Pods & Rim-Driven Thrusters')],
        ['Voith-Schneider propeller', 'Tugs, double-ended ferries', A('thrustervsp.html', 'Voith-Schneider Propellers') + ' · 🧊 ' + A('vsp3d.html', 'Voith-Schneider Propeller 3D Model')],
        ['Waterjet', 'Fast ferries, patrol craft', 'Steering without a rudder section'],
        ['Outboard / sterndrive', 'Small craft, rescue boats', 'Cable, hydraulic or electric actuator turns the lower unit'],
        ['Tunnel thruster', 'Most ships that berth often', 'Manoeuvring aid only – ' + A('thrustertunnel.html', 'Tunnel Thrusters')]]) + NOTE
    ],
    ['types', '🔧', 'Steering gear types & power units', () =>
      TB(['Type', 'How it works', 'Points for the ETO'], [
        ['Electro-hydraulic ram (2 or 4 rams)', 'Hydraulic cylinders (rams) push on the tiller via a crosshead / Rapson slide; pump flow direction or a directional valve sets the rudder movement', 'Pump motors and starters, directional / bypass solenoid valves, isolation valves for single-failure isolation, rudder feedback unit'],
        ['Rotary vane', 'Two or three vanes on a rotor fixed to the rudder stock rotate inside a stator housing; oil pressure between vanes and stator turns the stock directly', 'Compact; same electrical scope – pump motors, valve solenoids, feedback; leakage across vanes affects performance. Allows larger angles than ram gear, which is limited by the ram stroke; a fault inside the unit can lose all steering (Wärtsilä)'],
        ['Electric (all-electric)', 'Electric motor turns the rudder through a gear, screw or linear actuator – no hydraulic oil', 'Mostly small craft (typical); research covers permanent-magnet drives for larger ships. Look after the motor drive, position feedback, brake and limit switches'],
        ['Hand and hand-hydraulic', 'Wheel moves the rudder by cable, rod or a hand pump and cylinder', 'Boats, and emergency gear on some ships (typical). No electrical drive, but check the rudder angle indicator'],
        ['Power unit types', 'Constant-delivery pump with directional solenoid valves, or variable-delivery pump (e.g. tilting swash plate) controlled by a servo / torque motor or floating lever', 'Know which design is fitted – it decides what “follow-up” acts on: valve solenoids or the pump stroke control']]) +
      NF2() + `<p>🧊 See a complete gear with one ram and two pump units in 3D, cut open: ${A('steergear3d.html', 'Ram Type Steering Gear 3D Model')}. Practise pump changeover, control failure and steering by hand: ${A('sgsim.html', 'Steering Gear Simulator')}.</p><p>🧊 See a pump with a tilting swash plate in 3D, cut open: ${A('hydpump3d.html', 'Hydraulic Piston Pump 3D Model')}.</p>` + H('Power units and redundancy') + L([
        'A <b>power unit</b> is the electric motor plus its pump (SOLAS II-1/29 uses the terms power unit and power actuating system).',
        'SOLAS II-1/29 allows the auxiliary steering gear to be omitted where the main steering gear has <b>two or more identical power units</b> arranged so that a single failure in piping or in one power unit can be isolated and steering maintained or speedily regained.',
        'Tankers, chemical tankers and gas carriers of 10,000 GT and upwards and every other ship of 70,000 GT and upwards must have a main steering gear with two or more identical power units (SOLAS II-1/29).',
        'Many gears have an automatic <b>isolation / hydraulic-lock</b> system that separates the two hydraulic circuits on low oil level – its level switches and solenoid valves are part of the ETO’s scope.',
        'Motor and starter calculations: see ' + A('motor.html', 'Motors') + '. Pump principles: see ' + A('pumps.html', 'Pumps') + '.']) + NF1() + NOTE
    ],
    ['rudders', '🪽', 'Rudder types', () =>
      NF7() +
      TB(['Rudder', 'How it differs', 'What it means for the steering gear'], [
        ['Unbalanced', 'All blade area behind the turning axis', 'Highest torque for its size'],
        ['Balanced / semi-balanced', 'Part of the blade is ahead of the axis, so water pressure on it offsets the pressure behind', 'Less torque needed'],
        ['Semi-spade', 'Supported by a fixed horn and pintle', 'Smaller movable area than a comparable spade rudder, lower maximum lift'],
        ['Full spade', 'Hangs from the stock', 'High force at large angles; large stock'],
        ['Flap (Becker type)', 'Trailing flap turned further by a linkage or hydraulics', 'Up to 45° or 65° rudder angle can be specified; 60–70 % higher maximum lift than the same rudder without a flap'],
        ['Fishtail (Schilling type)', 'Flared trailing edge, no moving flap', 'Operating angles up to 70°'],
        ['Twisted leading edge', 'Leading edge offset to port and starboard to suit the propeller flow', 'Efficiency and cavitation – steering gear unchanged'],
        ['Twin rudders', 'One rudder behind each propeller, or two behind one', 'Two actuators that must be synchronised or independently controlled – check both feedbacks (typical)'],
        ['Gate rudder', 'One foil on each side of the propeller', 'Two foils that move differently on passage and when manoeuvring']]) +
      `<p>Descriptions and figures are from the Wärtsilä encyclopedia and product page, except where marked typical.</p>` +
      H('Checks for the ETO (common practice)') + L([
        'Know the maximum rudder angle on your ship. Limit switches, feedback range and rudder angle indicators must suit it – a high-lift rudder may go well past 35°.',
        'Some high-lift systems limit the angle at sea speed and allow the full angle only at low speed. Find out how that limit is made and tested.',
        'With two rudders, compare both indicators at midships and at each end of travel.']) + NOTE
    ],
    ['norudder', '🌀', 'Steering without a rudder', () =>
      NF8() +
      TB(['System', 'What is moved to steer', 'If the steering fails (typical – check your system)'], [
        ['Azimuth thruster', 'The whole unit, by hydraulic or electric steering motors', 'Unit stops at its last angle: reduce its thrust, use the other unit, move to neutral by local control'],
        ['Podded drive', 'The whole pod', 'As above; propulsion from that unit may also be lost'],
        ['Voith-Schneider', 'Blade pitch, by hydraulic servomotors', 'Use the other unit; local control of the servo'],
        ['Waterjet', 'Steering nozzle; the bucket gives astern thrust', 'Use the other jet; bucket and nozzle have local or back-up control'],
        ['Outboard / sterndrive', 'The lower unit', 'Emergency tiller, second engine']]) +
      H('How SOLAS is applied – MSC.1/Circ.1416') +
      `<p>SOLAS II-1/28 and 29 were written for a traditional propulsion system and one rudder. IMO interprets them for other systems as below. The figures are from the 2012 text, which was read for this page. <b>It is superseded by Rev.1 (2019)</b> – check that version for the wording that applies to your ship.</p>` +
      TB(['Point', 'Ship with a rudder (SOLAS II-1/29)', 'Azimuth, waterjet and similar (Circ.1416, 2012 text)'], [
        ['Angle', '35° to 35°', '“Declared steering angle limits” set by the maker for each ship'],
        ['Main steering speed', '35° to 30° in not more than 28 s', 'Average not less than 2.3°/s at maximum ahead service speed'],
        ['Auxiliary steering speed', '15° to 15° in not more than 60 s', 'Average not less than 0.5°/s at half maximum ahead service speed or 7 knots, whichever is greater'],
        ['Several steering systems', '—', 'Each system has its own dedicated steering gear'],
        ['No auxiliary gear needed if…', 'Two or more identical power units and single-failure isolation', 'Passenger ship: two or more identical power units per system. Cargo ship: one or more per system. In both, steering is kept or speedily regained after a single failure, for example by setting the failed unit to neutral'],
        ['Alternative power within 45 s', 'Rudder stock over 230 mm', 'Propulsion power over 2,500 kW per thruster unit; 30 min for ships of 10,000 GT and over, 10 min for others'],
        ['Electric steering motors', '—', 'Considered part of the power unit and actuator']]) +
      H('What is changing') + L([
        'IMO is rewriting the steering and propulsion rules so that one goal-based set covers rudders and combined systems. The sub-committee agreed the draft in principle in January 2026.',
        'The IMO roadmap is adoption in 2029 and entry into force on 1 January 2032. These dates are planned, not yet law.']) + NOTE
    ],
    ['solas', '📜', 'SOLAS steering requirements', () =>
      `<p>Summary of key requirements as stated in SOLAS Chapter II-1 (Regulations 29 and 30). Always read the consolidated SOLAS text and class rules for the full wording, exemptions and ship-type details.</p>` +
      TB(['Requirement', 'Source regulation'], [
        ['Main steering gear: capable of steering at maximum ahead service speed, which shall be demonstrated', 'SOLAS II-1/29'],
        ['Main steering gear: rudder from 35° on one side to 35° on the other at deepest seagoing draught and maximum ahead service speed, and under the same conditions from 35° on either side to 30° on the other in not more than 28 s', 'SOLAS II-1/29'],
        ['Main steering gear: operated by power where needed to meet the above, and in any case where the rudder stock is over 120 mm diameter in way of the tiller (excluding ice strengthening)', 'SOLAS II-1/29'],
        ['Main steering gear: not damaged at maximum astern speed (need not be proved by trials at maximum astern speed and maximum rudder angle)', 'SOLAS II-1/29'],
        ['Auxiliary steering gear: capable of steering at navigable speed and brought speedily into action in an emergency', 'SOLAS II-1/29'],
        ['Auxiliary steering gear: rudder from 15° on one side to 15° on the other in not more than 60 s at deepest seagoing draught and at one half of maximum ahead service speed or 7 knots, whichever is greater', 'SOLAS II-1/29'],
        ['Auxiliary steering gear: operated by power where needed to meet the above, and in any case where the rudder stock is over 230 mm diameter in way of the tiller (excluding ice strengthening)', 'SOLAS II-1/29'],
        ['Power units: restart automatically when power is restored after a power failure, and capable of being brought into operation from a position on the navigation bridge', 'SOLAS II-1/29'],
        ['Power failure to any one steering gear power unit: audible and visual alarm on the navigation bridge', 'SOLAS II-1/29'],
        ['Main steering gear controlled from both the navigation bridge and the steering gear compartment; auxiliary steering gear from the steering gear compartment and, if power-operated, also from the bridge, independent of the main control system', 'SOLAS II-1/29'],
        ['Bridge control systems: if electric, served by their own separate circuit (from the steering gear power circuit in the steering gear compartment or from the switchboard busbars adjacent to that supply); means to disconnect them in the steering gear compartment; failure-of-supply alarm (audible and visual) on the bridge; short-circuit protection only for control supply circuits', 'SOLAS II-1/29'],
        ['Power circuits, control systems, their cables and pipes separated as far as practicable throughout their length', 'SOLAS II-1/29'],
        ['Means of communication between the navigation bridge and the steering gear compartment', 'SOLAS II-1/29'],
        ['Rudder angle indicated on the bridge (if main steering gear is power-operated), independent of the steering control system, and recognisable in the steering gear compartment', 'SOLAS II-1/29'],
        ['Hydraulic gear: arrangements to keep hydraulic fluid clean; low-level alarm on each reservoir (audible and visual, on the bridge and in the machinery space); fixed storage tank able to recharge at least one power actuating system, with contents gauge', 'SOLAS II-1/29'],
        ['Rudder stock over 230 mm in way of the tiller: alternative power supply provided automatically within 45 s (emergency source or independent source in the steering gear compartment), for at least 30 min in ships of 10,000 GT and upwards and at least 10 min in other ships', 'SOLAS II-1/29'],
        ['Tankers, chemical tankers and gas carriers of 10,000 GT and upwards: after loss of steering due to a single failure in one power actuating system, steering capability regained in not more than 45 s (details and alternatives in the regulation)', 'SOLAS II-1/29'],
        ['Two exclusive circuits from the main switchboard for each electric or electro-hydraulic steering gear; one may pass through the emergency switchboard; adequately rated for all motors that may run simultaneously', 'SOLAS II-1/30'],
        ['Short-circuit protection and an overload alarm for these circuits and motors; excess-current protection (if provided) for not less than twice the full-load current and allowing starting current', 'SOLAS II-1/30'],
        ['Three-phase supply: alarm indicating failure of any one supply phase', 'SOLAS II-1/30'],
        ['Steering alarms audible and visual, in a conspicuous position in the main machinery space or machinery control room', 'SOLAS II-1/30'],
        ['Indication that steering gear motors are running, on the navigation bridge and at a suitable main machinery control position', 'SOLAS II-1/30'],
        ['Relaxation of the two-circuit rule for certain ships of less than 1,600 GT', 'SOLAS II-1/30']]) +
      L([
        'Note the overload <b>alarm</b>: steering motors are not simply tripped on overload – the steering function takes priority, and short-circuit protection remains.',
        'Class rules add detail (e.g. hydraulic design, testing, type approval) – check the vessel’s class notation and rules.']) + NF3() + NOTE
    ],
    ['control', '🎛️', 'Steering control & alarms', () =>
      H('Control modes') + TB(['Mode', 'How it works', 'Points for the ETO'], [
        ['Follow-up (FU)', 'Helm order is a rudder angle; the control system compares order with rudder feedback and drives the gear until they match', 'Depends on the rudder feedback unit (potentiometer / synchro / transmitter) – check its zero and linkage'],
        ['Non-follow-up (NFU)', 'Tiller / push buttons drive the rudder port or starboard while pressed; no angle comparison', 'Back-up mode if FU or feedback fails; acts directly on valve solenoids or pump control'],
        ['Autopilot (heading control)', 'Heading set-point compared with gyro / heading sensor; output is a rudder order to the FU system', 'Interfaces: heading input, rudder feedback, alarms (off-heading, power failure); see SOLAS V/24 for use of heading control'],
        ['Local control in steering gear compartment', 'Direct operation at the gear (local buttons, or manual operation of solenoid valves where the maker provides it)', 'Required by SOLAS II-1/29; practised in emergency steering drills (SOLAS V/26)']]) +
      H('Changeover') + L([
        'Bridge changeover switches select <b>steering system 1 / 2</b> (pump / control system) and mode (autopilot / FU / NFU). Know the block diagram – SOLAS V/26 requires simple operating instructions with a block diagram of the changeover procedures to be displayed on the bridge and in the steering gear compartment.',
        'Changeover from automatic to manual steering must be possible immediately (SOLAS V/24) – check that the changeover works on every test.',
        'In areas where navigation demands special caution, more than one power unit shall be in operation when the units are capable of simultaneous operation (SOLAS V/25).']) +
      H('Typical alarms (sources)') + TB(['Alarm', 'Source'], [
        ['Power failure of a steering gear power unit (bridge)', 'SOLAS II-1/29'],
        ['Power failure of a bridge steering control system (bridge)', 'SOLAS II-1/29'],
        ['Hydraulic reservoir low level (bridge and machinery space)', 'SOLAS II-1/29'],
        ['Motor overload (machinery space / control room)', 'SOLAS II-1/30'],
        ['Phase failure on three-phase supply (machinery space / control room)', 'SOLAS II-1/30'],
        ['Hydraulic lock, filter clogged, oil temperature high, off-heading, feedback failure', 'Class rules / maker – depends on design']]) + NF4() + NOTE
    ],
    ['tests', '🧪', 'Steering tests & drills', () =>
      H('Before departure (SOLAS V/26)') + L([
        'Within <b>12 hours before departure</b>, the steering gear shall be checked and tested by the ship’s crew.',
        'The test procedure includes, where applicable, operation of: the main steering gear; the auxiliary steering gear; the remote steering gear control systems; the steering positions on the navigation bridge; the emergency power supply; the rudder angle indicators in relation to the actual rudder position; the remote steering control system power failure alarms; the steering gear power unit failure alarms; and the automatic isolating arrangements and other automatic equipment.',
        'The checks and tests include: <b>full movement of the rudder</b> according to the required capabilities; <b>visual inspection</b> of the steering gear and its connecting linkage; and operation of the <b>means of communication</b> between the bridge and the steering gear compartment.',
        'For ships regularly engaged on short voyages the Administration may waive the pre-departure tests; such ships shall then carry out the checks and tests at least once every week (SOLAS V/26).']) +
      H('Emergency steering drills (SOLAS V/26)') + L([
        'Held <b>at least once every three months</b> to practise emergency steering procedures.',
        'Include <b>direct control within the steering gear compartment</b>, the <b>communications procedure</b> with the navigation bridge and, where applicable, operation of <b>alternative power supplies</b>.',
        'The dates of checks and tests, and the date and details of emergency steering drills, shall be recorded (SOLAS V/26).',
        'All ship’s officers concerned with operation or maintenance of the steering gear shall be familiar with its operation and changeover procedures (SOLAS V/26).']) +
      H('ETO points during the test') + L([
        'Start / stop each power unit from the bridge; confirm running indication on bridge and at the machinery control position.',
        'Simulate power failure, phase failure and control-supply failure where the maker provides test facilities, and confirm alarms on the bridge / ECR.',
        'Compare bridge rudder indicators with the mechanical scale on the rudder stock / tiller.',
        'Timing of rudder movement against the SOLAS II-1/29 capability is a sea-trial condition (deepest draught, full speed); in port, record the time and compare with previous records as a trend – <i>common practice – confirm with maker / company procedure</i>.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'The steering gear <b>supply arrangement</b>: which two circuits feed it, which one passes through the emergency switchboard, and where the alternative power supply comes from (SOLAS II-1/29 and /30).',
        'Which alarms are required (power unit power failure, control power failure, overload, phase failure, low level) and where they appear – bridge and machinery control position.',
        'Why steering motors have an overload <b>alarm</b> rather than a normal overload trip, and how the starter is protected.',
        'The changeover block diagram and how to change steering system, power unit and mode (autopilot / FU / NFU) – and how to steer from the steering gear compartment.',
        'The SOLAS V/26 pre-departure test list, the 3-monthly emergency steering drill and the record-keeping.',
        'Rudder feedback units and indicator calibration – indicators must match the actual rudder angle.']) + NF5() + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & testing', () =>
      TB(['Interval', 'Task'], [
        ['Within 12 h before departure (SOLAS V/26)', 'Steering gear checks and tests per the SOLAS V/26 list: main and auxiliary gear, remote controls, bridge steering positions, emergency power supply, rudder indicators, power failure alarms, automatic isolating arrangements, full rudder movement, visual inspection, communications'],
        ['At least weekly where pre-departure tests are waived for short voyages (SOLAS V/26)', 'Same checks and tests'],
        ['At least every three months (SOLAS V/26)', 'Emergency steering drill: direct control in the steering gear compartment, communications with the bridge, alternative power supply where applicable; record it'],
        ['Daily / each watch – common practice, confirm with maker / company procedure', 'Steering gear compartment round: oil level, leaks, unusual noise, alarm panel, running indications'],
        ['Periodically per PMS / maker – common practice', 'Insulation resistance of steering gear motors; terminal tightness; starter and contactor inspection'],
        ['At class surveys / as required by class', 'Steering gear and associated alarms demonstrated to the surveyor']]) +
      L([
        'Record as-found and as-left values; keep steering test and drill records as required by SOLAS V/26.',
        'Use the maker’s procedures for any adjustment of feedback units, proportional amplifiers or relief settings.']) + NOTE
    ],
    ['trouble', '🧰', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely causes', 'Checks / actions'], [
        ['Steering pump will not start from bridge', 'Supply breaker open, control fuse blown, local / remote selector in local, starter fault', 'Check both supply circuits, control supply, selector position, starter contactor and overload alarm'],
        ['Rudder does not follow in FU mode but works in NFU', 'Feedback unit fault or linkage slipped, FU amplifier / control card fault', 'Check feedback signal and linkage, compare indicator with mechanical scale, change to other control system'],
        ['Rudder moves slowly', 'One pump only running, internal leakage, air in oil, low oil level, partially open bypass', 'Check pumps running, oil level, venting, valve positions; compare timing with previous records'],
        ['Rudder drifts or hunts', 'Feedback deadband / gain wrong, leaking valve, autopilot parameters', 'Check FU settings per maker, test in NFU, check autopilot settings'],
        ['Phase failure alarm on steering gear', 'Blown fuse, loose terminal, contactor pole fault, supply fault', 'Check three phases at starter input and output; inspect terminals; change to other unit and circuit'],
        ['Steering motor overload alarm', 'Mechanical binding, high oil viscosity (cold), pump fault, single-phasing', 'Check current per phase, oil temperature, mechanical freedom; investigate before resetting'],
        ['Hydraulic low-level / hydraulic lock alarm', 'External leak, leak between circuits, level switch fault', 'Find leak, isolate affected circuit per maker, top up from storage tank, test level switch'],
        ['Rudder indicator disagrees with actual rudder', 'Transmitter zero / span, wiring, indicator fault', 'Compare with mechanical scale; calibrate per maker; check independent indicator circuit']]) +
      L([
        'Never bypass steering alarms or interlocks to “keep it running”; report to the chief engineer and bridge.',
        'For hydraulic work, isolate electrically <b>and</b> release stored hydraulic energy first – see the ' + A('deckmach.html', 'Deck Machinery & Hydraulics') + '.']) + NOTE
    ],
    ['refs', '📚', 'References', () =>
      TB(['Document', 'What this guide uses it for'], [
        ['SOLAS Chapter II-1, Regulation 29 – Steering gear', 'Main and auxiliary steering gear capabilities (35°–35°, 35°–30° in 28 s; 15°–15° in 60 s), power units, controls, alarms, rudder indication, hydraulic requirements, alternative power supply (45 s, 30 / 10 min)'],
        ['SOLAS Chapter II-1, Regulation 30 – Additional requirements for electric and electrohydraulic steering gear', 'Running indication, two exclusive supply circuits, short-circuit protection, overload alarm, twice full-load current, phase-failure alarm'],
        ['SOLAS Chapter V, Regulations 24, 25 and 26 – Use of heading control, operation of steering gear, steering gear testing and drills', 'Manual changeover, more than one power unit in caution areas, 12 h pre-departure tests, test list, 3-monthly emergency steering drills, records']]) +
      `<p>Class rules (of the vessel’s classification society) and the maker’s manuals give the detailed design, setting and test requirements for each vessel.</p>` + H('Sources for the steering types') + '<p>Read for this page unless marked “search only”. Links open in a new tab; pages can move or change.</p>' + sourceList(SRC) + NOTE
    ]
  ];
  ETO.page({
    title: 'Steering Gear (Guide)', icon: '🧭', accent: '#0369a1',
    subtitle: 'What the ETO should know about steering – all steering types, steering gear and power units, rudder types, steering without a rudder, SOLAS II-1/29–30 requirements, steering control and alarms, SOLAS V/26 tests and drills, maintenance and troubleshooting.',
    refs: ['SOLAS II-1/29', 'SOLAS II-1/30', 'SOLAS V/24–26', 'MSC.1/Circ.1416'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
