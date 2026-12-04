(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const NOTE = '<p>General, maker-independent guidance with typical values only. The maker’s manuals, class rules, the vessel’s FMEA / operating documents and the safety management system always govern.</p>';

  const NF1 = () => { const D = ETO.D; const FL = 'color-mix(in srgb,var(--accent) 14%,var(--card))';
const bx = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${FL}" stroke="var(--ink-2)" stroke-width="2"/>`;
const M = (x, y) => bx(x - 22, y - 16, 44, 32) + D.t(x, y + 5, 'M', 'lb');
const sh = pts => `<polyline points="${pts}" fill="none" stroke="var(--ink-2)" stroke-width="4"/>`;
const pr = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="22" fill="#94a3b8" stroke="var(--ink-2)" stroke-width="1.6"/>`;
const gr = (x, y) => `<rect x="${x - 7}" y="${y - 7}" width="14" height="14" fill="#f59e0b" stroke="#d97706"/>`;
const pod = (x, y, w) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="16" fill="${FL}" stroke="var(--ink-2)" stroke-width="2"/>`;
const hl = (x0, y) => `<line x1="${x0 + 10}" y1="${y}" x2="${x0 + 190}" y2="${y}" stroke="#2563eb" stroke-width="2" stroke-dasharray="2 4"/>`;
return ETO.fig({ id: 'tht', title: 'Thruster and propulsor families – where the motor sits (typical, not to scale)', w: 860, h: 490, minw: 680,
  svg: D.hs('tun', `<rect x="30" y="50" width="160" height="140" rx="10" fill="none" stroke="var(--ink-2)" stroke-width="2"/><rect x="30" y="140" width="160" height="34" fill="var(--card)" stroke="var(--ink-2)" stroke-width="2"/>` + M(110, 80) + sh('110,96 110,157') + gr(110, 157) + pr(124, 157)) +
      D.t(110, 34, 'Tunnel', 'bl') + D.pa('110,212 40,212', 'c1') + D.pa('110,212 180,212', 'c1') + D.t(110, 236, 'side force only', 'bs') +
    D.hs('ld', `<line x1="240" y1="110" x2="400" y2="110" stroke="var(--ink-2)" stroke-width="3"/>` + M(320, 70) + sh('320,86 320,160') + gr(320, 160) + sh('354,160 360,160') + pod(320, 160, 34) + pr(362, 160)) +
      D.t(320, 34, 'L-drive (azimuth)', 'bl') + D.t(410, 104, 'hull', 'bs', 'end') + D.t(320, 236, 'vertical input shaft · 360°', 'bs') +
    D.hs('zd', `<line x1="450" y1="110" x2="610" y2="110" stroke="var(--ink-2)" stroke-width="3"/>` + M(482, 70) + sh('504,70 530,70 530,160') + gr(530, 70) + gr(530, 160) + sh('564,160 570,160') + pod(530, 160, 34) + pr(572, 160)) +
      D.t(530, 34, 'Z-drive (azimuth)', 'bl') + D.t(530, 236, 'horizontal input · two bevel gears', 'bs') +
    D.hs('pd', `<line x1="660" y1="90" x2="820" y2="90" stroke="var(--ink-2)" stroke-width="3"/>` + sh('740,90 740,144') + pod(740, 160, 56) + D.t(740, 165, 'M', 'lb') + pr(804, 160)) +
      D.t(740, 34, 'Pod', 'bl') + D.t(740, 236, 'motor inside the pod', 'bs') +
    `<line x1="20" y1="256" x2="840" y2="256" stroke="var(--line)" stroke-width="1.2" stroke-dasharray="4 5"/>` +
    D.hs('rim', `<line x1="36" y1="330" x2="184" y2="330" stroke="var(--ink-2)" stroke-width="3"/><line x1="36" y1="410" x2="184" y2="410" stroke="var(--ink-2)" stroke-width="3"/>` + bx(94, 310, 32, 20) + bx(94, 410, 32, 20) + D.t(110, 324, 'M', 'bs') + D.t(110, 424, 'M', 'bs') + `<ellipse cx="110" cy="370" rx="6" ry="39" fill="#94a3b8" stroke="var(--ink-2)" stroke-width="1.6"/>`) +
      D.t(110, 280, 'Rim-driven', 'bl') + D.pa('110,446 40,446', 'c1') + D.pa('110,446 180,446', 'c1') + D.t(110, 476, 'motor in the duct rim · no gearbox', 'bs') +
    D.hs('vsp', `<line x1="240" y1="340" x2="400" y2="340" stroke="var(--ink-2)" stroke-width="3"/>` + M(320, 300) + sh('320,316 320,346') + `<ellipse cx="320" cy="350" rx="52" ry="8" fill="${FL}" stroke="var(--ink-2)" stroke-width="2"/>` + [286, 306, 334, 354].map(x => `<rect x="${x - 3}" y="358" width="6" height="52" rx="2" fill="#94a3b8" stroke="var(--ink-2)" stroke-width="1.4"/>`).join('') + `<line x1="262" y1="428" x2="378" y2="428" stroke="var(--ink-2)" stroke-width="4"/>`) +
      D.t(320, 280, 'Voith-Schneider', 'bl') + D.t(410, 334, 'hull', 'bs', 'end') + D.t(390, 432, 'guard', 'bs', 'start') + D.t(320, 476, 'vertical blades · pitch varies every turn', 'bs') +
    D.hs('wj', `<polyline points="450,390 476,390" fill="none" stroke="var(--ink-2)" stroke-width="3"/><polyline points="506,390 614,390 614,374" fill="none" stroke="var(--ink-2)" stroke-width="3"/><line x1="614" y1="300" x2="614" y2="352" stroke="var(--ink-2)" stroke-width="3"/><path d="M476 390Q520 352 614 352" fill="none" stroke="var(--ink-2)" stroke-width="2.4"/><path d="M506 390Q544 374 614 374" fill="none" stroke="var(--ink-2)" stroke-width="2.4"/>` + M(474, 330) + sh('496,330 520,330 520,363 566,363') + `<ellipse cx="570" cy="363" rx="4" ry="9" fill="#94a3b8" stroke="var(--ink-2)" stroke-width="1.4"/><path d="M620 346q16 17 0 34" fill="none" stroke="#d97706" stroke-width="3"/>`) +
      D.t(530, 280, 'Waterjet', 'bl') + D.pa('458,410 484,394', 'c1') + D.pa('628,363 652,363', 'c1') + D.t(608, 300, 'transom', 'bs', 'end') + D.t(530, 476, 'impeller in a duct · bucket reverses', 'bs') +
    D.hs('crp', `<line x1="660" y1="340" x2="820" y2="340" stroke="var(--ink-2)" stroke-width="3"/>` + M(740, 300) + sh('740,316 740,390') + gr(740, 390) + pod(740, 390, 34) + pr(698, 390) + pr(782, 390)) +
      D.t(740, 280, 'Contra-rotating (CRP)', 'bl') + D.t(740, 476, 'two propellers · opposite rotation', 'bs'),
  keys: {
    tun: ['Tunnel thruster', 'Propeller in a transverse hull tunnel, right-angle gear, motor above on a vertical shaft. Side force only; loses effect quickly with vessel speed.'],
    ld: ['L-drive azimuth', 'Vertical input shaft with the motor directly on top of the unit; the unit rotates 360° for thrust in any direction.'],
    zd: ['Z-drive azimuth', 'Horizontal input shaft and two bevel gear sets; common on tugs and OSVs, diesel or electric input.'],
    pd: ['Pod', 'Electric motor inside the underwater pod driving the propeller directly – slip rings carry the full motor power; pod cooling, shaft seals and bearing monitoring are critical.'],
    rim: ['Rim-driven thruster', 'Permanent-magnet motor built into the duct: stator in the duct wall, blades fixed to the rotor ring. No gearbox; watch the rim bearing, seals and stator cooling – and the windmilling hazard of any PM motor.'],
    vsp: ['Voith-Schneider propeller', 'Vertical-axis rotor; the blades hang below the hull and their pitch changes through every revolution, so thrust points in any direction without turning the unit. A guard plate protects the blades. The electric eVSP has the PM motor integrated.'],
    wj: ['Waterjet', 'Water is drawn in through the hull bottom, the impeller in the duct accelerates it and the jet leaves at the transom. A steering nozzle and reversing bucket replace rudder and propeller. Mainly fast ferries and patrol craft.'],
    crp: ['Contra-rotating (CRP)', 'Two propellers on one axis turning in opposite directions; the aft one recovers the swirl of the forward one. Both propellers and their gear trains or motors are in the readiness chain and condition monitoring.'] } }); };
  const NF3 = () => { const D = ETO.D; const ch = (bs, p) => bs.map((b, i, a) => D.box(b[0], 90, b[1], 64, b[2], b[3], b[4], p) + (i < a.length - 1 ? D.w(`${b[0] + b[1]},122 ${a[i + 1][0]},122`, p) : '')).join('');
const fp = [[20, 100, 'MV breaker', 'switchboard', 'cb'], [138, 100, 'Transformer', '12 / 24-pulse', 'tr'], [256, 90, 'Pre-charge', 'inrush limit', 'pc'], [364, 160, 'VFD', 'front end · DC · inverter', 'vfd'], [542, 80, 'Motor', 'IM or PM', 'm'], [640, 80, 'Gearbox', '', 'gb'], [738, 100, 'FP propeller', 'speed varied', 'fpp']];
const cp = [[20, 100, 'MV breaker', 'switchboard', 'cb'], [160, 150, 'Starter', 'DOL · Y-Δ · soft', 'st'], [350, 110, 'Motor', 'constant speed', 'm'], [500, 100, 'Gearbox', '', 'gb'], [640, 120, 'CP propeller', 'pitch varied', 'cpp']];
return ETO.fig({ id: 'tpw', title: 'Electric thruster power train – FP with VFD vs CP at constant speed (typical)', w: 860, h: 260, minw: 680,
  svg: `<g data-v="f">` + ch(fp, 'f') + D.t(430, 190, 'smooth ramp from zero, low inrush · zero thrust = propeller stopped', 'lb') + D.t(430, 210, 'source of harmonics → multi-pulse transformer or AFE; VFD cooling is part of readiness', 'bs') + `</g>` +
    `<g data-v="c">` + ch(cp, 'c') + D.box(640, 196, 120, 44, 'Pitch hydraulics', '', 'hpu') + D.pa('700,196 700,154', 'c2') +
      D.t(330, 196, 'high starting current unless soft-start / Y-Δ', 'lb') + D.t(330, 216, 'zero-pitch losses: motor runs at full speed at zero pitch', 'bs') + `</g>`,
  steps: [
    { t: 'FP – fixed pitch with VFD', d: 'Propeller speed and direction are varied by the VFD (diode multi-pulse front end or AFE, DC link, inverter). Transformer energising causes inrush – pre-charge / pre-magnetisation limits it.', live: ['f'], show: ['f'] },
    { t: 'CP – controllable pitch', d: 'The motor runs at constant speed; blade pitch is varied hydraulically from ahead to astern. PMS must reserve power for the start; pitch at zero before starting (zero-pitch interlock).', live: ['c'], show: ['c'] }],
  keys: {
    cb: ['Main switchboard breaker', 'Often MV (e.g. 6.6 kV or 11 kV) on larger vessels; isolation point with earthing switch.'],
    tr: ['Drive transformer', 'Phase-shifted secondaries (12- or 24-pulse) reduce harmonics; or a single winding feeding an AFE.'],
    pc: ['Pre-charge / pre-magnetisation', 'Limits inrush when energising the transformer or the DC link.'],
    vfd: ['VFD', 'Diode front end (multi-pulse) or Active Front End, DC link, inverter. DC link stores energy – wait and measure before touching.'],
    m: ['Motor', 'Induction or permanent-magnet; winding and bearing temperature sensors, anti-condensation heaters. VFD-fed: watch for bearing currents.'],
    gb: ['Coupling / gearbox', 'Right-angle or bevel gears to the propeller.'],
    fpp: ['FP propeller', 'Very low losses at zero thrust – the propeller is stopped.'],
    st: ['Starter', 'Direct-on-line, star-delta, auto-transformer or soft starter for the constant-speed motor.'],
    cpp: ['CP propeller', 'Fast response – pitch changed by hydraulics.'],
    hpu: ['Pitch hydraulics', 'Pitch valve, OD box and pitch feedback – failures: pitch drift, wrong pitch.'] } }); };
  const NF4 = () => { const D = ETO.D; const cs = [['breaker', 'VFD ready', 'r1'], ['aux pumps', 'pressure OK', 'r2'], ['cooling', 'flow · temp', 'r3'], ['no trip', 'no E-stop', 'r4'], ['brake off', 'locked down', 'r5'], ['zero pitch', '(CP start)', 'r6'], ['PMS', 'permission', 'r7'], ['control', 'stn · feedback', 'r8']];
const xs = cs.map((c, i) => 200 + i * 66);
return ETO.fig({ id: 'trd', title: 'Thruster readiness chain – every condition must be true (typical)', w: 860, h: 220, minw: 680,
  svg: D.box(20, 80, 140, 60, 'Start request', 'bridge · DP · PMS', 'req') +
    D.w(`160,110 ${xs[0] - 6},110`) + cs.map((c, i) => D.ct(xs[i], 110, c[2], '') + (i % 2 ? D.t(xs[i], 72, c[0], 'lb') + D.t(xs[i], 88, c[1], 'bs') : D.t(xs[i], 140, c[0], 'lb') + D.t(xs[i], 156, c[1], 'bs')) + D.w(`${xs[i] + 6},110 ${i < cs.length - 1 ? xs[i + 1] - 6 : 720},110`)).join('') +
    D.box(720, 80, 120, 60, 'Thruster', 'READY', 'rdy', '', 'grn') + D.t(430, 200, 'Find the first condition that is not made – status page, I/O, then the field device', 'bs'),
  keys: {
    req: ['Start request', 'Heavy-consumer request to the PMS – it may start another generator first.'],
    r1: ['Breaker / VFD', 'Main breaker available and closed, VFD energised and ready.'],
    r2: ['Auxiliary pumps', 'Lube, hydraulic and steering pumps running with pressure established.'],
    r3: ['Cooling', 'Cooling water flow and temperature OK (deionised water conductivity on drive cooling).'],
    r4: ['No trip, no E-stop', 'Active trip or emergency stop blocks the start.'],
    r5: ['Brake / lock-down', 'Brake released; retractable unit fully down and locked.'],
    r6: ['Zero pitch (CP)', 'Zero-pitch start interlock – never bypass it.'],
    r7: ['PMS permission', 'Start allowed only when enough power is available.'],
    r8: ['Control station and feedback', 'Control location selected and command / feedback healthy.'],
    rdy: ['Thruster READY', 'Then control can be transferred to bridge, joystick or DP.'] } }); };
  const NF5 = () => { const D = ETO.D; const hr = (x, k) => D.hs(k, D.dot(x - 26, 110) + D.w(`${x - 26},110 ${x - 26},70 ${x - 14},70`) + `<rect x="${x - 14}" y="63" width="28" height="14" rx="3" class="sym"/>` + D.w(`${x + 14},70 ${x + 26},70 ${x + 26},110`) + D.dot(x + 26, 110));
const bt = [[300, 'Bridge'], [470, 'Wing'], [640, 'Local']];
return ETO.fig({ id: 'tes', title: 'Thruster emergency stop – hard-wired, line-monitored loop (typical)', w: 860, h: 300, minw: 680,
  svg: D.box(20, 90, 150, 110, 'E-stop', 'line monitoring', 'mon', 'lp') +
    D.w(`170,110 ${bt[0][0] - 6},110`, 'lp') + bt.map((b, i) => D.ct(b[0], 110, 'es', b[1], true, true) + hr(b[0], 'rp') + D.w(`${b[0] + 6},110 ${i < 2 ? bt[i + 1][0] - 6 : 760},110`, 'lp')).join('') +
    D.w('760,110 760,124', 'lp') + D.res(760, 124, 176, 'eol') + D.t(776, 154, 'end of line', 'bs', 'start') + D.w('760,176 760,190 170,190', 'lp') +
    D.pa('95,200 95,236') + D.box(20, 238, 150, 44, 'Drive stop / trip', '', 'trp') +
    `<g data-v="a">` + D.t(480, 232, 'normal loop current – healthy', 'lb') + `</g>` +
    `<g data-v="b">` + D.t(300, 50, 'pressed', 'warn') + D.t(480, 232, 'current through the resistor only → STOP', 'warn') + `</g>` +
    `<g data-v="c"><path d="M542 180l16 20M558 180l-16 20" stroke="#dc2626" stroke-width="3.2" stroke-linecap="round"/>` + D.t(480, 232, 'wire break: no current → loop fault alarm', 'warn') + `</g>` +
    `<g data-v="d"><line x1="550" y1="110" x2="550" y2="190" stroke="#dc2626" stroke-width="3.2"/>` + D.dot(550, 110) + D.dot(550, 190) + D.t(480, 232, 'short circuit: high current → loop fault alarm', 'warn') + `</g>`,
  steps: [
    { t: 'Healthy loop', d: 'Hard-wired and independent of the control system; it stops the drive / trips the breaker. The monitoring unit sees a normal loop current.', live: ['lp'], show: ['a'] },
    { t: 'E-stop pressed', d: 'The contact opens and the current falls to the value set by the resistor across it – the monitor recognises a real stop.', live: ['lp'], show: ['b'] },
    { t: 'Wire break', d: 'No current at all – a loop fault alarm, so a broken E-stop circuit is found before it is needed.', show: ['c'] },
    { t: 'Short circuit', d: 'Too high a current – also a loop fault alarm. Check terminals and the end-of-line component; test the stop from every station regularly.', live: ['lp'], show: ['d'] }],
  keys: {
    mon: ['Line monitoring', 'Measures the loop current: normal, stop, wire break or short. Typical on DP vessels; the exact scheme is maker-specific.'],
    es: ['Emergency stop push-button', 'Normally closed; at every control station. Verify the stop works from every station.'],
    rp: ['Monitoring resistor', 'Across the contact so a pressed button can be told apart from a broken wire.'],
    eol: ['End-of-line component', 'Sets the normal loop current; a failed one gives a loop fault alarm.'],
    trp: ['Drive stop / breaker trip', 'The emergency stop action.'] } }); };
  const NF6 = () => { const D = ETO.D; return ETO.fig({ id: 'twm', title: 'Windmilling – an isolated PM-motor thruster can still be live (typical)', w: 860, h: 250, minw: 680,
  svg: D.pa('20,80 80,80', 'c3') + D.pa('20,180 80,180', 'c3') + D.t(20, 64, 'water flow', 'bs', 'start') +
    D.hs('pp', `<ellipse cx="110" cy="130" rx="8" ry="42" fill="#94a3b8" stroke="var(--ink-2)" stroke-width="1.6"/>`) +
    `<polyline points="118,130 300,130" fill="none" stroke="var(--ink-2)" stroke-width="5"/>` +
    D.hs('br', `<rect x="196" y="112" width="40" height="36" rx="4" class="sym"/>`) + D.t(216, 172, 'shaft brake / lock', 'bs') +
    D.box(300, 100, 130, 60, 'PM motor', 'magnets on rotor', 'pm') + D.w('430,130 560,130', 'gv') + D.box(560, 100, 130, 60, 'Drive', 'DC link', 'drv', 'gv') +
    D.w('690,130 720,130') + D.hbrk(720, 800, 130, 'cb', 'CB', '', true) + D.w('800,130 830,130') + D.t(760, 172, 'main breaker open', 'bs') +
    `<g data-v="a">` + `<path d="M96 76a26 26 0 0 1 30 0" fill="none" stroke="#d97706" stroke-width="2.4" marker-end="url(#ah)" style="color:#d97706"/>` + D.t(140, 74, 'turning', 'lb', 'start') +
      D.t(495, 120, 'voltage!', 'warn') + D.t(430, 222, 'isolated – but the rotating PM motor generates voltage', 'warn') + `</g>` +
    `<g data-v="b">` + `<path d="M196 112l40 36M236 112l-40 36" stroke="#16a34a" stroke-width="3"/>` + D.t(430, 222, 'brake / lock applied – no rotation; then prove dead', 'lb') + `</g>`,
  steps: [
    { t: 'Isolated but turning', d: 'Water flow can turn the propeller (windmilling) and drive the motor as a generator – PM motors generate voltage whenever they rotate, even with the main breaker open.', live: ['gv'], open: ['CB'], show: ['a'] },
    { t: 'Brake / lock applied', d: 'Apply the shaft brake / lock as specified before working on the motor, coupling or in the tunnel; wait the DC-link discharge time and measure. Never rely on control interlocks alone.', open: ['CB'], show: ['b'] }],
  keys: {
    pp: ['Propeller', 'Turned by water flow – current, vessel movement or another thruster’s wash.'],
    br: ['Shaft brake / lock', 'Holds the propeller still for maintenance.'],
    pm: ['Permanent-magnet motor', 'Generates voltage whenever it rotates – the magnets cannot be switched off.'],
    drv: ['Drive', 'The DC link can be charged from the motor side and stores energy.'],
    cb: ['Main breaker', 'Isolates the supply side only.'] } }); };
  const NF7 = () => { const D = ETO.D; const AX = [[450, 'Lube / HPU', 'pumps', 'a1'], [532, 'Steering', 'motors', 'a2'], [614, 'Cooling', 'pumps', 'a3'], [696, 'Heaters', 'anti-cond.', 'a4'], [778, 'Control', 'UPS-fed', 'a5']];
return ETO.fig({ id: 'tsl', title: 'Thruster single-line diagram – one electric thruster with its auxiliaries (typical)', w: 860, h: 370, minw: 680,
  svg: D.bus(40, 820, 50, '', 'Main switchboard (MV on larger vessels)') +
    D.dot(200, 50) + D.brk(200, 50, 104, 'cb', 'CB') + D.w('200,104 200,118') + D.tx(200, 138, 'drive transformer', 'tr') + D.w('200,158 200,186') +
    D.box(116, 186, 168, 54, 'VFD', 'rectifier · DC link · inverter', 'vfd') + D.w('200,240 200,288') + D.mot(200, 304, 'thruster motor', 'm') +
    D.box(298, 192, 96, 44, 'Thruster', 'control', 'ctl') + `<line x1="298" y1="214" x2="284" y2="214" stroke="var(--ink-2)" stroke-width="1.8" stroke-dasharray="6 4"/>` + D.t(346, 256, 'from DP · joystick', 'bs') + D.t(346, 272, '· bridge levers', 'bs') +
    D.dot(614, 50) + D.brk(614, 50, 92, 'cb2', 'CB') + D.w('614,92 614,104') + D.tx(614, 124, 'MV / LV', 'lt') + D.w('614,144 614,170') +
    D.bus(420, 810, 170, '', '') + D.t(812, 162, 'LV board / thruster MCC', 'bs', 'end') +
    AX.map(([x, a, b, k]) => D.dot(x, 170) + D.brk(x, 170, 206, k + 'b', '') + D.w(`${x},206 ${x},222`) + D.box(x - 39, 222, 78, 44, a, b, k)).join('') +
    D.t(610, 300, 'auxiliaries: often split per redundancy group,', 'bs') + D.t(610, 316, 'each group fed from its own switchboard section', 'bs') +
    D.t(430, 356, 'dashed = control signals', 'bs'),
  keys: {
    cb: ['Thruster breaker', 'Main isolation point – with earthing switch on MV boards. Protection: overcurrent, short circuit, earth fault.'],
    tr: ['Drive transformer', 'Phase-shifted secondaries (12- or 24-pulse) reduce harmonics, or one winding feeding an AFE. Pre-magnetisation limits inrush where fitted.'],
    vfd: ['VFD', 'Rectifier (diode or AFE), DC link, inverter. The DC link stores energy – wait the discharge time and measure. CP units have a starter here instead.'],
    m: ['Thruster motor', 'Induction or permanent-magnet; winding and bearing temperatures, heaters.'],
    ctl: ['Thruster control', 'Takes commands from DP, joystick and bridge levers; gives ready, feedbacks and alarms. Usually on UPS.'],
    cb2: ['Auxiliary feeder', 'Supplies the thruster’s low-voltage auxiliaries through an MV/LV transformer or from the LV board.'],
    lt: ['MV/LV transformer', 'Feeds the LV board or thruster MCC.'],
    a1: ['Lube and hydraulic pumps', 'Lube oil, pitch and steering hydraulics – part of the readiness chain.'],
    a2: ['Steering motors', 'Azimuth units: steering motors, often on their own VFDs.'],
    a3: ['Cooling pumps', 'Motor, drive and oil cooling – flow and temperature are in the readiness chain.'],
    a4: ['Heaters', 'Anti-condensation heaters in motor and cabinets; run when the thruster is stopped.'],
    a5: ['Control supply', 'Thruster control and E-stop loop on UPS so control survives a supply dip.'] } }); };
  const NF8 = () => { const D = ETO.D; const R = Math.PI / 180;
const sec = (cx, cy, r, a0, a1) => `<path d="M${cx} ${cy}L${(cx + r * Math.cos(a0 * R)).toFixed(1)} ${(cy + r * Math.sin(a0 * R)).toFixed(1)}A${r} ${r} 0 0 1 ${(cx + r * Math.cos(a1 * R)).toFixed(1)} ${(cy + r * Math.sin(a1 * R)).toFixed(1)}Z" fill="#dc2626" opacity=".28" stroke="#dc2626" stroke-width="1.4"/>`;
const AZ = (x, y, l, k) => D.hs(k, `<circle cx="${x}" cy="${y}" r="15" fill="color-mix(in srgb,var(--accent) 18%,var(--card))" stroke="var(--ink-2)" stroke-width="2"/>`) + D.t(x, y + 5, l, 'bs');
return ETO.fig({ id: 'tfz', title: 'Azimuth forbidden (barred) zones and thruster interaction – top view (typical)', w: 860, h: 340, minw: 680,
  svg: D.hs('hull', `<path d="M110 90H600Q740 100 780 180Q740 260 600 270H110Z" fill="none" stroke="var(--ink-2)" stroke-width="2.4"/>`) + D.pa('790,180 840,180') + D.t(836, 168, 'bow', 'bs', 'end') +
    D.hs('bt', `<rect x="676" y="118" width="18" height="124" rx="3" fill="none" stroke="var(--ink-2)" stroke-width="2"/>`) + D.t(666, 134, 'bow tunnel', 'bs', 'end') +
    D.hs('mp', `<rect x="372" y="160" width="40" height="40" rx="4" fill="none" stroke="var(--ink-2)" stroke-width="2" stroke-dasharray="5 4"/>`) + D.t(392, 220, 'moonpool / ROV', 'bs') +
    `<g data-v="b">` + D.hs('z1', sec(160, 135, 40, 62, 118)) + D.hs('z2', sec(160, 225, 40, 242, 298)) + D.hs('z3', sec(590, 180, 160, 172, 188)) + `</g>` +
    AZ(160, 135, '1', 'az') + AZ(160, 225, '2', 'az') + AZ(590, 180, '3', 'raz') + D.t(160, 112, 'AZ 1', 'lb') + D.t(160, 258, 'AZ 2', 'lb') + D.t(590, 157, 'AZ 3 (retractable)', 'lb') +
    `<g data-v="a">` + D.pa('160,152 160,206', 'c1') + D.t(174, 184, 'wash', 'bs', 'start') + D.t(196, 232, 'AZ 2 loses thrust', 'warn', 'start') + `</g>` +
    `<g data-v="b">` + D.t(196, 236, 'AZ 1 / AZ 2 barred', 'bs', 'start') + D.t(196, 252, 'toward each other', 'bs', 'start') + D.t(500, 150, 'AZ 3 barred toward the moonpool', 'bs', 'end') + `</g>` +
    D.t(430, 312, 'Red sectors show where the wash would go; the barred zone is set as a range of thrust angles', 'bs') + D.t(430, 328, 'in the DP / thruster control – values come from the vessel’s DP FMEA and operations manual', 'bs'),
  steps: [
    { t: 'Wash into a neighbour', d: 'If AZ 1 throws its wash at AZ 2, AZ 2 works in disturbed, fast-moving water and its effective thrust drops sharply. The same applies to wash on the hull, skegs, a moonpool, an ROV or divers.', show: ['a'] },
    { t: 'Barred zones set', d: 'The DP / thruster control bars the azimuth angles that would send wash at a neighbour, the moonpool or divers. The thruster turns through the barred zone quickly or not at all, and DP allocates thrust around it.', show: ['b'] }],
  keys: {
    hull: ['Hull (top view)', 'Typical DP vessel with two stern azimuths, a forward retractable azimuth and a bow tunnel thruster.'],
    az: ['Stern azimuths', 'Close together, so each can wash the other.'],
    raz: ['Retractable azimuth', 'Forward unit used in DP; its wash can reach the moonpool area.'],
    bt: ['Bow tunnel thruster', 'Fixed side force; no azimuth zones.'],
    mp: ['Moonpool / ROV / divers', 'Wash here disturbs ROV and diving operations – a barred zone protects them.'],
    z1: ['Barred zone AZ 1', 'Wash direction toward AZ 2 is not allowed.'],
    z2: ['Barred zone AZ 2', 'Wash direction toward AZ 1 is not allowed.'],
    z3: ['Barred zone AZ 3', 'Wash direction toward the moonpool is not allowed during ROV / diving work.'] } }); };
  const S = [
    ['overview', '🌀', 'Thruster overview', () =>
      `<p><b>Thrusters</b> give a vessel transverse and/or vectored thrust for manoeuvring, station keeping and Dynamic Positioning. On many offshore vessels the thrusters are the largest electrical consumers on board – often several MW each – so the thruster system is as much an electrical system as a mechanical one.</p>` +
      `<p>This is the overview of the <b>Thrusters & Propulsion</b> group: it covers what all thruster types share – power train, readiness chain, emergency stop, protection, DP interface, sea trials, maintenance and safety. Each family has its own guide: ${A('thrustertunnel.html', 'Tunnel Thrusters')}, ${A('thrusterazimuth.html', 'Azimuth & Retractable Thrusters')}.</p>` +
      H('Thruster and propulsor families') + TB(['Type', 'How it works', 'ETO-relevant points'], [
        ['Tunnel thruster', 'Propeller in a transverse hull tunnel; right-angle gear, motor above on a vertical shaft', 'Side force only; effect falls quickly with vessel speed; FP with VFD or CP at constant speed'],
        ['Azimuth (L-drive / Z-drive)', 'Unit turns 360° under the hull. L-drive: vertical input shaft, motor on top. Z-drive: horizontal input shaft, two bevel gear sets', 'Steering motors, slewing bearing, slip ring, azimuth feedback; Z-drives common on tugs and OSVs'],
        ['Retractable azimuth', 'Lowered through a hull trunk for DP / low speed, raised for transit', 'Hoist hydraulics, position switches, lock-down interlock – no start unless fully down and locked'],
        ['Combined azimuth / tunnel', 'Retractable unit that works as a tunnel thruster when raised and as an azimuth thruster when lowered', 'Two operating modes, each with its own interlocks and position feedback'],
        ['Contra-rotating (CRP)', 'Two propellers on one axis turning in opposite directions; the aft propeller recovers the swirl of the forward one', 'Second propeller with its own gear train or motor – both are in the readiness chain and condition monitoring'],
        ['Pod', 'Electric motor inside the underwater pod; propeller on the motor shaft, no underwater gears', 'Slip rings carry the full motor power; pod cooling, shaft seals and bearing monitoring are critical'],
        ['Rim-driven', 'Permanent-magnet motor built into the duct: the stator is in the duct, the blades are fixed to the rotor ring. No gearbox', 'No tip vortex and low noise; own failure points – rim bearing, seals, stator cooling in the duct; PM motor: windmilling hazard'],
        ['Voith-Schneider (cycloidal)', 'Vertical-axis rotor; blades hang below the hull and their pitch changes through every revolution, so thrust can point in any direction without turning the unit', 'Pitch linkage and its control; guard plate underneath; the electric eVSP has an integrated PM motor'],
        ['Waterjet', 'Impeller in a duct draws water through the hull and jets it out aft; a steering nozzle and reversing bucket replace rudder and propeller', 'Mainly fast ferries and patrol craft, not DP vessels – no external propeller, rudder or usual gearbox']]) +
      `<p>Rim drives are now in mainstream offshore use: Kongsberg reported passing 100 rim-drive units (RD-AZ azimuth and RD-TT tunnel) in January 2026; Brunvoll’s RDT2100 rim-driven tunnel thruster has a 2.1 m propeller and up to 1,600 kW; Schottel’s SRT range covers 200–800 kW. Voith supplies the electric eVSP to offshore wind service vessels.</p>` +
      H('Two ways to control thrust') + TB(['Concept', 'How thrust is varied', 'Typical drive'], [
        ['FP – fixed pitch', 'Propeller speed and direction are varied', 'Variable frequency drive (VFD) feeding an induction or PM motor'],
        ['CP – controllable pitch', 'Motor runs at constant speed; blade pitch is varied hydraulically from ahead to astern', 'Direct-on-line, star-delta, auto-transformer or soft starter; constant-speed motor']]) +
      H('Cavitation and ventilation') + L([
        '<b>Cavitation</b> – where the pressure on a blade falls below the vapour pressure of the water, vapour bubbles form and collapse. Result: noise, vibration, blade erosion and lost thrust. It grows with blade loading and rpm and with low immersion.',
        '<b>Ventilation</b> – a propeller close to the surface (light draft, heavy pitching or rolling, waves) draws air down. Thrust and torque collapse, then return when the propeller bites again – seen as large swings in drive current and rpm.',
        '<b>Tunnel thrusters and speed</b> – the flow along the hull deflects the tunnel jet and lowers the pressure around the outlet, so side force falls sharply once the vessel makes way. Tunnel thrusters are low-speed and DP tools.',
        '<b>Azimuths near the surface</b> – shallow immersion limits how much power can be used without ventilation; light-draft operation needs care.',
        'For the ETO: unexplained load swings, rpm hunting or noise during DP may be hydrodynamic, not electrical – check draft, sea state and thrust direction before changing drive settings.']) +
      H('Why the ETO cares') + L([
        'Thrusters link the power plant, PMS, DP system, drives, hydraulics and controls – faults appear anywhere in that chain.',
        'Large thruster starts and load steps stress generators; PMS heavy-consumer logic and power limitation protect against blackout.',
        'Thruster failures (especially failure to full thrust or wrong direction) are DP-critical.']) +
      `<p>Related pages: ${A('thruster.html', 'Thruster calculations')}, ${A('dpsystem.html', 'DP System guide')}, ${A('vfd.html', 'VFD / Drives')}, ${A('motor.html', 'Motors')}.</p>` + NF1() + NOTE
    ],
    ['power', '⚡', 'Power & drive train', () =>
      H('Typical power train (electric FP thruster)') + L([
        '<b>Main switchboard breaker</b> (often MV, e.g. 6.6 kV or 11 kV on larger vessels).',
        '<b>Drive transformer</b> – phase-shifted secondaries (e.g. 12- or 24-pulse) reduce harmonics; or a single winding feeding an AFE.',
        '<b>Pre-charge / pre-magnetisation</b> – limits inrush when energising the transformer or the DC link.',
        '<b>VFD</b> – diode front end (multi-pulse) or <b>Active Front End (AFE)</b>, DC link, inverter.',
        '<b>Motor</b> – induction or permanent-magnet; winding and bearing temperature sensors, anti-condensation heaters.',
        '<b>Coupling / gearbox</b> – right-angle or bevel gears to the propeller.']) +
      H('FP vs CP – electrical comparison') + TB(['Item', 'FP with VFD', 'CP constant speed'], [
        ['Starting', 'Smooth ramp from zero speed, low inrush', 'High starting current unless soft-start / star-delta / auto-transformer; PMS must reserve power'],
        ['Zero thrust losses', 'Very low – propeller stopped', 'Significant – motor runs at full speed at zero pitch'],
        ['Response', 'Speed ramp limited by drive and torque', 'Pitch change by hydraulics, fast'],
        ['Harmonics', 'Source of harmonics; filters or multi-pulse / AFE', 'Negligible in running; starting transients'],
        ['Failure modes', 'Drive trips, DC link faults, cooling loss', 'Pitch hydraulics failure, pitch feedback faults']]) +
      H('Key electrical points') + L([
        'Large transformer energising causes inrush – breakers and pre-magnetisation must be set as designed.',
        'VFD cooling (often water-cooled with deionised water) is part of the readiness chain.',
        'Motor cables from VFDs need shielded / symmetrical construction and correct EMC glanding.',
        'Bearing currents in VFD-driven motors – insulated bearings or shaft grounding where fitted.',
        'Check THD limits on the switchboard with all thrusters running (class limits apply).']) + NF7() + NF3() + NOTE
    ],
    ['aux', '🎛️', 'Auxiliaries & control', () =>
      H('Auxiliary systems') + TB(['System', 'Purpose', 'Typical monitoring'], [
        ['Lube oil', 'Gear and bearing lubrication, often with electric and/or shaft-driven pump', 'Pressure, temperature, level, filter differential pressure'],
        ['Hydraulic pitch (CP)', 'Moves propeller blades', 'Pressure, level, temperature, pitch feedback'],
        ['Steering (azimuth)', 'Electric steering motors (VFD) or hydraulic motors', 'Motor faults, azimuth feedback, follow-up error'],
        ['Cooling', 'Motor, VFD and oil cooling (fresh water, deionised water, air)', 'Flow, temperature, conductivity (deionised water), leakage'],
        ['Seals / gravity tank', 'Keeps seal oil pressure above sea pressure', 'Header tank level, water-in-oil sensor'],
        ['Shaft brake / lock', 'Holds propeller still for maintenance or when disengaged', 'Brake applied / released position']]) +
      H('Readiness chain (typical)') + L([
        'Main breaker available and closed / VFD energised and ready.',
        'Auxiliary pumps running with pressure established (lube, hydraulic, steering).',
        'Cooling water flow and temperature OK.',
        'No active trip, no emergency stop, brake released, retractable unit down and locked.',
        'CP: pitch at zero before start (zero-pitch start interlock).',
        'PMS start permission granted (heavy-consumer request).',
        'Control location selected and command / feedback healthy → <b>Thruster Ready</b>.']) +
      NF4() + H('Control locations') + L([
        '<b>Local</b> – at the thruster room / drive; used for testing and emergency.',
        '<b>Bridge levers / panels</b> – manual control from main and wing consoles with command transfer.',
        '<b>Joystick (IJS)</b> – combined control of several thrusters, independent of DP computers.',
        '<b>DP</b> – automatic control via the DP system.',
        'Command transfer between locations must be acknowledged; only one station has control at a time.']) +
      H('Emergency stop') + L([
        'Hard-wired, independent of the control system; usually stops the drive / trips the breaker.',
        'Line monitoring (wire-break / short alarm) on E-stop loops is typical on DP vessels.',
        'Test regularly; verify the stop works from every station.']) +
      H('Power limitation') + L([
        'Thruster load is reduced by available power signals from PMS, frequency drop or phase-back commands.',
        'Fast load reduction prevents blackout when a generator trips.']) + NF5() + NOTE
    ],
    ['protection', '🛡️', 'Protection & alarms', () =>
      TB(['Protection / alarm', 'Typical action'], [
        ['Overcurrent / short-circuit (breaker relay)', 'Trip main breaker'],
        ['Transformer temperature / Buchholz (if oil type)', 'Alarm then trip'],
        ['Earth fault (IT system, MV)', 'Alarm; trip on some MV systems as designed'],
        ['VFD overcurrent, overvoltage, undervoltage DC link', 'Drive trip'],
        ['VFD overtemperature / cooling failure', 'Power reduction then trip'],
        ['Motor winding / bearing high temperature', 'Alarm, load reduction, trip'],
        ['Motor overload / stall', 'Trip or current limit'],
        ['Lube oil low pressure / high temperature', 'Alarm, load reduction, stop'],
        ['Hydraulic low pressure (pitch / steering)', 'Alarm; pitch / steering may freeze or go to safe state'],
        ['Azimuth / pitch follow-up error', 'Alarm; DP may deselect the thruster'],
        ['Command / feedback signal fault', 'Alarm; thruster may fail to zero or hold last value as designed'],
        ['Water in oil / seal tank low level', 'Alarm – plan inspection'],
        ['Steering motor overload / steering drive fault', 'Alarm; the unit may not hold azimuth – DP may deselect the thruster'],
        ['Slewing bearing lubrication failure (lube pump, low grease / oil level)', 'Alarm – restore lubrication and plan an inspection'],
        ['Pod cooling loss (cooling fans or seawater pumps)', 'Alarm, power reduction, then trip on motor temperature'],
        ['Overspeed', 'Trip'],
        ['E-stop loop fault', 'Alarm']]) +
      H('Notes') + L([
        'Trip settings and delays are set by the maker and approved by class – do not change without MoC.',
        'Know which alarms are “load reduction” and which are “trip” – during DP, a load reduction is far better than a trip.',
        'Record the alarm history and drive fault log before resetting.']) + NOTE
    ],
    ['ops', '🚦', 'Start-up, operation & DP', () =>
      H('Typical start-up sequence') + L([
        'Check the PMS: enough generators online for the heavy-consumer start.',
        'Start auxiliaries: lube oil, hydraulics, steering pumps, cooling.',
        'Lower and lock retractable units if applicable.',
        'Request start – PMS grants permission (may start another generator first).',
        'Close breaker / energise transformer and drive (pre-magnetisation if fitted).',
        'Start motor (CP at zero pitch / FP at zero speed).',
        'Transfer control to bridge / joystick / DP; check command vs feedback in both directions.']) +
      H('Operation') + L([
        'Monitor load, temperatures, oil pressures and alarms during long DP periods.',
        'Avoid running FP thrusters for long periods in a narrow band around zero if the maker restricts it (oil flow, cooling).',
        'Azimuth forbidden (barred) zones stop an azimuth pointing its wash at another thruster, the hull, an ROV, divers or a moonpool.',
        'Thruster–thruster interaction: wash from one thruster into another sharply reduces the second thruster’s effective thrust; DP thrust allocation and barred zones are set to avoid it.',
        'Tunnel thrusters lose effect with speed – typically used only at low speed.']) +
      H('DP interface') + L([
        'DP sends thrust / rpm / pitch and azimuth commands; thruster returns ready, in-DP, feedbacks and alarms.',
        'Loss of feedback or follow-up error → DP deselects the thruster.',
        'Bias mode keeps thrusters loaded for faster response and stable generator load.',
        'Thrusters are allocated to redundancy groups – consistent with power supply and auxiliaries.']) + NF8() +
      H('Stopping') + L(['Reduce thrust to zero, transfer control, stop motor, stop auxiliaries after rundown / cool-down, raise and lock retractable units, apply brake if required.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'Single-line diagram of every thruster: breaker, transformer, drive, motor, auxiliaries and their supply.',
        'FP or CP, and the starting method of each thruster.',
        'The <b>readiness chain</b> and how to find which condition is missing.',
        'Location and function of every <b>emergency stop</b> and how they are monitored.',
        'PMS heavy-consumer request and power limitation logic for thrusters.',
        'Drive fault codes, how to read the fault log, and how to reset safely.',
        'Interlocks: zero-pitch start, lock-down position, brake, local / remote selection.',
        'Steering system: motors, VFDs, feedback encoders / resolvers, slip ring.',
        'Thruster redundancy group allocation in the DP FMEA.',
        'Isolation points (MV breaker, earthing switch, drive DC link, hydraulics, brake).',
        'Backups of drive parameters and control software.',
        'Oil sampling programme results (water, metal particles) as an early warning.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & testing', () =>
      TB(['Interval (typical)', 'Task'], [
        ['Daily / each watch', 'Alarm list, oil levels and pressures, seal header tank level, cooling temperatures, leakage check, unusual noise or vibration'],
        ['Before manoeuvring / DP', 'Function test from all control stations, command vs feedback, E-stop status, auxiliaries running'],
        ['Weekly', 'Drive cabinet visual, filter checks, cooling water conductivity (deionised systems), heaters in standby'],
        ['Monthly', 'E-stop tests as planned, steering and pitch response, insulation resistance trend of motors where possible'],
        ['3-monthly', 'Oil samples for analysis (lube and hydraulic), slip ring inspection, cable termination check'],
        ['Yearly', 'Protection relay tests, thermography of drives and connections, motor IR / PI tests, vibration analysis, alarm and trip simulations, DP trials thruster tests'],
        ['Docking / per maker', 'Seal replacement, bearing and gear inspection, propeller and nozzle check, slewing bearing check, motor overhaul']]) +
      L([
        'Use condition monitoring (oil analysis, vibration, temperature trends) to plan overhauls.',
        'After any maintenance, test from all control stations including E-stops before returning to service.',
        'Record parameter changes and keep drive / controller backups up to date.']) + NOTE
    ],
    ['trials', '🧪', 'Commissioning & sea trials', () =>
      H('Commissioning steps') + L([
        '<b>FAT</b> at the maker, <b>HAT</b> alongside (harbour acceptance) and <b>SAT / sea trials</b> – each with an approved test programme and signed results.',
        'Before running: insulation resistance of motors and cables, protection relay settings checked against the approved list, drive parameters backed up.']) +
      H('Typical tests') + L([
        '<b>Function tests</b> – start / stop from every control station, command transfer, every emergency stop, alarm and trip simulation.',
        '<b>Direction checks</b> – thrust direction against lever and joystick, azimuth zero and sign, pitch ahead / astern, rpm sign. A wrong sign is a drive-off waiting to happen.',
        '<b>Response</b> – azimuth slewing time, pitch full-ahead to full-astern time, rpm ramp – compared with the specification.',
        '<b>Load run</b> – full power until temperatures settle; check cooling, vibration and drive load sharing.',
        '<b>Bollard pull</b> – towline force measured with a load cell against a fixed bollard; mainly for tugs and propulsion units.',
        '<b>Crash stop</b> – full ahead to full astern with the propulsion units; record time and track and watch the power plant.',
        '<b>Power plant interaction</b> – heavy-consumer start, power limitation and load reduction when a generator is tripped – the thrusters must reduce load before a blackout.',
        '<b>DP tests</b> – DP FMEA proving trials and annual DP trials (IMCA M 166 / M 190): loss of command, loss of feedback, loss of power and failure to full thrust – DP must detect the failure and deselect the thruster.']) +
      L(['Keep the trial records with the FMEA – they are the baseline for later fault finding and for the next annual trials.']) + NOTE
    ],
    ['trouble', '🧰', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely causes', 'Checks / actions'], [
        ['Thruster not ready', 'Aux pump off, low pressure, E-stop active, brake on, breaker open, no PMS permission', 'Follow the readiness chain step by step; check status page and I/O'],
        ['Start request refused', 'Not enough available power, PMS blocking, wrong control location', 'Check PMS power reserve and generator status; start another generator'],
        ['Drive trips on start', 'Pre-charge fault, transformer inrush, earth fault, cooling not ready', 'Read drive fault log, check pre-charge circuit, IR test motor and cable'],
        ['Drive trips under load', 'Overcurrent, DC link overvoltage, overtemperature, supply dips', 'Fault log, cooling flow and temperature, load profile, supply voltage and frequency'],
        ['Thruster not following command', 'Feedback fault, hydraulic problem, power limitation active', 'Compare command and feedback signals; check limitation status and hydraulic pressure'],
        ['Azimuth hunting or slow', 'Steering motor or VFD fault, encoder / resolver fault, mechanical friction', 'Check each steering motor, feedback signal quality, slewing bearing lubrication'],
        ['Pitch drifts or wrong pitch', 'Pitch valve, oil leakage in OD box, feedback potentiometer fault', 'Check pitch pressure, calibrate feedback, inspect OD box'],
        ['High motor temperature', 'Cooling failure, overload, blocked filters, fan fault', 'Check cooling water / air flow, current, filters'],
        ['Water in oil alarm', 'Seal leakage, condensation, sensor fault', 'Take oil sample, check header tank, inform chief engineer'],
        ['Slip ring alarms or noisy signals', 'Worn brushes, contamination, moisture', 'Inspect and clean slip ring, check heater and brushes'],
        ['E-stop loop fault alarm', 'Broken wire, loose terminal, failed monitoring resistor', 'Measure loop, check terminals and end-of-line component'],
        ['Frequent power limitation', 'Too few generators, PMS settings, frequency dips', 'Check online power vs demand and PMS settings']]) +
      L(['Inform the bridge / DPO before any test or reset on a thruster in use.', 'Save fault logs before resetting or powering down drives.']) + NOTE
    ],
    ['safety', '⛑️', 'Safety', () =>
      H('Isolation') + L([
        'Use permit-to-work and lock-out / tag-out at <b>all</b> energy sources: main breaker (and earthing switch on MV), control supply, auxiliary pumps, hydraulics, steering.',
        'Inform the bridge / DPO; set the thruster to “not available” and remove from DP.',
        'MV: only authorised persons; prove dead and apply earths as per the HV safety rules.',
        'VFD DC links store energy – wait the stated discharge time and measure before touching.']) +
      H('Rotating machinery') + L([
        'A propeller can turn by water flow (windmilling) and drive the motor as a generator – especially PM motors, which generate voltage whenever they rotate.',
        'Apply the shaft brake / lock as specified before working on the motor, coupling or inside the tunnel.',
        'Never rely on control interlocks alone.']) +
      H('Thruster room and tunnel') + L([
        'Thruster rooms are often enclosed spaces low in the ship – check atmosphere and ventilation, and follow enclosed-space entry rules where required.',
        'Working in the tunnel or near the propeller (divers, dry dock): thrusters isolated and locked, signs on all control stations.',
        'Noise, hot surfaces, oil on floors, tight access – use PPE.']) +
      H('Hydraulics and stored energy') + L([
        'Release hydraulic pressure and accumulators before opening lines.',
        'Retractable units: mechanically secure the unit before work under or around it.',
        'Springs in brakes, heaters and capacitors in drives are other stored-energy sources.']) + NF6() + NOTE
    ],
    ['lessons', '📚', 'Common failures & lessons', () =>
      H('Common failures') + L([
        'Seal failures letting water into gear oil – often found first by oil analysis or water-in-oil alarms.',
        'Drive cooling problems (leaks, conductivity, pumps) causing trips during DP.',
        'Feedback sensor failures (pitch, azimuth, rpm) leading to deselection or wrong thrust.',
        'Slip ring wear and contamination causing intermittent signals.',
        'E-stop circuits that were not tested and failed when needed, or that tripped spuriously.',
        'Thrusters failing to full thrust or wrong direction (drive-off) after control faults.',
        'Blackouts from starting a large thruster without enough power, or interlock bypassed.',
        'Bearing damage from electrical currents in VFD-driven motors.']) +
      H('Lessons for the ETO') + L([
        'Never bypass interlocks (PMS permission, zero-pitch, lock-down) – they prevent blackouts and damage.',
        'Trend data and oil analysis catch failures early – read them.',
        'Test E-stops and alarms regularly; hidden failures are found only by testing.',
        'Save fault logs before reset and report recurring trips – they are early warnings.',
        'Coordinate with the bridge and DPO before any work on a thruster.',
        'After maintenance, verify direction of thrust, azimuth and pitch from every station.']) + NOTE
    ]
  ];
  ETO.page({
    title: 'Thruster Systems – Overview (Guide)', icon: '🌀', accent: '#1e40af',
    subtitle: 'What all thrusters share: families and types, FP vs CP, cavitation, power train, auxiliaries and readiness chain, emergency stop, protection, DP interface, sea trials, maintenance, troubleshooting and safety.',
    refs: ['Maker manuals', 'Class rules', 'Vessel FMEA / operating documents', 'IMCA M 166 (FMEA)', 'IMCA M 190 (annual DP trials)', 'Kongsberg, Brunvoll, Schottel, Voith product information'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
