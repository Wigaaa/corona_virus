(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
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
    D.t(496, 88, 'A', 'lb') + D.t(496, 38, 'B', 'lb') + D.t(496, 238, 'B', 'lb') + D.t(496, 288, 'A', 'lb') +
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
const pan = (cx, ls, k) => D.hs(k, `<circle cx="${cx}" cy="40" r="9" fill="var(--ink-2)"/><line x1="${cx}" y1="40" x2="${cx}" y2="196" stroke="var(--mut)" stroke-width="1.4" stroke-dasharray="3 4"/>` + ls);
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
      `<p>Related pages: ${A('deckmach.html', 'Deck Machinery & Hydraulics guide')} (HPUs, valves, ISO 4406 oil cleanliness), ${A('thrusterguide.html', 'Thrusters guide')}, ${A('dpsystem.html', 'DP System guide')} and ${A('motor.html', 'Motors')}.</p>` + NOTE
    ],
    ['types', '🔧', 'Steering gear types & power units', () =>
      TB(['Type', 'How it works', 'Points for the ETO'], [
        ['Electro-hydraulic ram (2 or 4 rams)', 'Hydraulic cylinders (rams) push on the tiller via a crosshead / Rapson slide; pump flow direction or a directional valve sets the rudder movement', 'Pump motors and starters, directional / bypass solenoid valves, isolation valves for single-failure isolation, rudder feedback unit'],
        ['Rotary vane', 'Vanes on a rotor fixed to the rudder stock rotate inside a stator housing; oil pressure between vanes and stator turns the stock directly', 'Compact; same electrical scope – pump motors, valve solenoids, feedback; leakage across vanes affects performance'],
        ['Electric (all-electric)', 'Electric motor drives the rudder mechanically', 'Mostly small craft; motor drive and limit switches'],
        ['Power unit types', 'Constant-delivery pump with directional solenoid valves, or variable-delivery pump (e.g. tilting swash plate) controlled by a servo / torque motor or floating lever', 'Know which design is fitted – it decides what “follow-up” acts on: valve solenoids or the pump stroke control']]) +
      NF2() + H('Power units and redundancy') + L([
        'A <b>power unit</b> is the electric motor plus its pump (SOLAS II-1/29 uses the terms power unit and power actuating system).',
        'SOLAS II-1/29 allows the auxiliary steering gear to be omitted where the main steering gear has <b>two or more identical power units</b> arranged so that a single failure in piping or in one power unit can be isolated and steering maintained or speedily regained.',
        'Tankers, chemical tankers and gas carriers of 10,000 GT and upwards and every other ship of 70,000 GT and upwards must have a main steering gear with two or more identical power units (SOLAS II-1/29).',
        'Many gears have an automatic <b>isolation / hydraulic-lock</b> system that separates the two hydraulic circuits on low oil level – its level switches and solenoid valves are part of the ETO’s scope.',
        'Motor and starter calculations: see ' + A('motor.html', 'Motors') + '. Pump principles: see ' + A('pumps.html', 'Pumps guide') + '.']) + NF1() + NOTE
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
        'For hydraulic work, isolate electrically <b>and</b> release stored hydraulic energy first – see the ' + A('deckmach.html', 'Deck Machinery & Hydraulics guide') + '.']) + NOTE
    ],
    ['refs', '📚', 'References', () =>
      TB(['Document', 'What this guide uses it for'], [
        ['SOLAS Chapter II-1, Regulation 29 – Steering gear', 'Main and auxiliary steering gear capabilities (35°–35°, 35°–30° in 28 s; 15°–15° in 60 s), power units, controls, alarms, rudder indication, hydraulic requirements, alternative power supply (45 s, 30 / 10 min)'],
        ['SOLAS Chapter II-1, Regulation 30 – Additional requirements for electric and electrohydraulic steering gear', 'Running indication, two exclusive supply circuits, short-circuit protection, overload alarm, twice full-load current, phase-failure alarm'],
        ['SOLAS Chapter V, Regulations 24, 25 and 26 – Use of heading control, operation of steering gear, steering gear testing and drills', 'Manual changeover, more than one power unit in caution areas, 12 h pre-departure tests, test list, 3-monthly emergency steering drills, records']]) +
      `<p>Class rules (of the vessel’s classification society) and the maker’s manuals give the detailed design, setting and test requirements for each vessel.</p>` + NOTE
    ]
  ];
  ETO.page({
    title: 'Steering Gear (Guide)', icon: '🧭', accent: '#0369a1',
    subtitle: 'What the ETO should know about steering gear – types and power units, SOLAS II-1/29–30 requirements, steering control and alarms, SOLAS V/26 tests and drills, maintenance and troubleshooting.',
    refs: ['SOLAS II-1/29', 'SOLAS II-1/30', 'SOLAS V/24–26'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
