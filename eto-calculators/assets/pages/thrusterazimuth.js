(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const NOTE = '<p>General, maker-independent guidance with typical values only. The maker’s manuals, class rules, the vessel’s FMEA / operating documents and the safety management system always govern.</p>';
  const OV = A('thrusterguide.html', 'Thruster Systems – Overview');

  const NF2 = () => { const D = ETO.D; const FL = 'color-mix(in srgb,var(--accent) 14%,var(--card))';
return ETO.fig({ id: 'taz', title: 'Azimuth thruster – main parts (typical, CP shown)', w: 860, h: 320, minw: 680,
  svg: D.box(230, 14, 140, 50, 'Main motor', '', 'mot') + `<polyline points="300,64 300,250" fill="none" stroke="var(--ink-2)" stroke-width="5"/>` +
    D.hs('cpl', `<rect x="288" y="72" width="24" height="12" rx="2" fill="#f59e0b" stroke="#d97706"/>`) + D.t(318, 82, 'coupling', 'bs', 'start') +
    D.box(80, 92, 130, 40, 'Slip ring unit', 'signals', 'sr') + D.w('210,112 300,112') + D.box(390, 92, 130, 40, 'OD box', 'pitch oil (CP)', 'od') + D.w('390,112 300,112') +
    D.hs('slw', `<rect x="236" y="142" width="128" height="14" rx="3" fill="${FL}" stroke="var(--ink-2)" stroke-width="2"/>`) + D.t(372, 176, 'slewing bearing', 'bs', 'start') +
    D.box(80, 140, 120, 36, 'Steering motor', '', 'stm') + D.w('200,150 236,150') + D.box(560, 140, 120, 36, 'Steering motor', '', 'stm') + D.w('560,150 364,150') +
    `<line x1="40" y1="186" x2="820" y2="186" stroke="var(--ink-2)" stroke-width="3"/>` + D.t(816, 180, 'hull', 'bs', 'end') +
    D.hs('lg', `<ellipse cx="300" cy="256" rx="70" ry="22" fill="${FL}" stroke="var(--ink-2)" stroke-width="2"/><rect x="284" y="186" width="32" height="50" fill="${FL}" stroke="var(--ink-2)" stroke-width="2"/>`) + D.t(300, 262, 'lower gearbox', 'bs') +
    D.hs('sl', `<rect x="368" y="248" width="10" height="16" fill="#2563eb"/>`) + D.w('378,256 410,256') +
    D.hs('pp', `<ellipse cx="416" cy="256" rx="6" ry="34" fill="#94a3b8" stroke="var(--ink-2)" stroke-width="1.6"/><rect x="398" y="214" width="40" height="84" rx="6" fill="none" stroke="var(--ink-2)" stroke-width="2.4"/>`) + D.t(452, 236, 'propeller & nozzle', 'bs', 'start') + D.t(372, 290, 'seal', 'bs', 'end') +
    D.hs('sn', D.box(610, 200, 220, 86, 'Sensors', 'azimuth · pitch · rpm', 'sn') + D.t(720, 274, 'oil temp · water-in-oil', 'bs')),
  keys: {
    mot: ['Main motor', 'With coupling, input shaft and possibly a clutch on the upper (motor) deck.'],
    cpl: ['Coupling', 'Between motor and input shaft.'],
    sr: ['Slip ring unit', 'Transfers signals (for pods also the main power) to the rotating part. Worn brushes, contamination or moisture give intermittent signals.'],
    od: ['Hydraulic oil distribution (OD) box', 'CP units: feeds pitch oil to the hub through the shaft. Leakage here makes the pitch drift.'],
    slw: ['Slewing bearing', 'The unit turns on it; driven by pinions.'],
    stm: ['Steering motors', 'Electric (often VFD) or hydraulic motors driving the slewing ring through pinions; azimuth feedback via encoders / resolvers.'],
    lg: ['Lower gearbox', 'Bevel gears to the propeller shaft.'],
    sl: ['Shaft seal', 'Propeller shaft and steering seals keep seawater out and oil in; header tank and water-in-oil sensor monitor them.'],
    pp: ['Propeller and nozzle', 'CP: blade pitch varied hydraulically; FP: speed varied by the drive.'],
    sn: ['Sensors', 'Azimuth angle, pitch, rpm, oil level / pressure / temperature, bearing temperature, water-in-oil.'] } }); };
  const NF9 = () => { const D = ETO.D; const FL = 'color-mix(in srgb,var(--accent) 14%,var(--card))';
const DS = (pts) => `<polyline points="${pts}" fill="none" stroke="var(--ink-2)" stroke-width="1.8" stroke-dasharray="6 4"/>`;
const RA = (x1, y1, x2, y2) => { const a = Math.atan2(y2 - y1, x2 - x1), h = 8; return `<line x1="${x1}" y1="${y1}" x2="${x2 - h * Math.cos(a)}" y2="${y2 - h * Math.sin(a)}" stroke="#dc2626" stroke-width="2.6"/><polygon points="${x2},${y2} ${x2 - h * Math.cos(a) - 5 * Math.sin(a)},${y2 - h * Math.sin(a) + 5 * Math.cos(a)} ${x2 - h * Math.cos(a) + 5 * Math.sin(a)},${y2 - h * Math.sin(a) - 5 * Math.cos(a)}" fill="#dc2626"/>`; };
return ETO.fig({ id: 'tch', title: 'CP hub and pitch oil path – where pitch drift comes from (typical, not to scale)', w: 860, h: 340, minw: 680,
  svg: D.box(40, 20, 140, 44, 'Pitch control', 'command vs feedback', 'pc') + D.box(240, 20, 130, 44, 'Pitch valve', 'oil from the HPU', 'pv') + DS('180,42 240,42') +
    D.w('280,64 280,110') + D.w('330,64 330,110') + D.t(272, 92, 'A', 'bs', 'end') + D.t(338, 92, 'B', 'bs', 'start') +
    D.box(240, 110, 130, 80, 'OD box', 'oil into the shaft', 'od') + DS('240,170 110,170 110,64') + D.t(118, 160, 'pitch feedback', 'bs', 'start') +
    D.hs('sh', `<line x1="370" y1="128" x2="600" y2="128" stroke="var(--ink-2)" stroke-width="3"/><line x1="370" y1="172" x2="600" y2="172" stroke="var(--ink-2)" stroke-width="3"/><line x1="370" y1="144" x2="696" y2="144" stroke="var(--ink-2)" stroke-width="1.6"/><line x1="370" y1="156" x2="696" y2="156" stroke="var(--ink-2)" stroke-width="1.6"/>`) +
    D.t(485, 196, 'hollow propeller shaft · oil tube inside', 'bs') +
    D.hs('hub', `<rect x="600" y="70" width="180" height="160" rx="26" fill="${FL}" stroke="var(--ink-2)" stroke-width="2.2"/><rect x="620" y="114" width="140" height="72" fill="var(--card)" stroke="var(--ink-2)" stroke-width="1.8"/>`) +
    `<g data-v="a"><rect x="621" y="115" width="59" height="70" fill="#f59e0b" opacity=".35"/></g>` +
    `<line x1="621" y1="144" x2="696" y2="144" stroke="var(--ink-2)" stroke-width="1.6"/><line x1="621" y1="156" x2="696" y2="156" stroke="var(--ink-2)" stroke-width="1.6"/>` +
    D.hs('pis', `<rect x="680" y="114" width="16" height="72" fill="#94a3b8" stroke="var(--ink-2)" stroke-width="1.6"/>`) +
    D.hs('bl', `<line x1="688" y1="114" x2="688" y2="78" stroke="var(--ink-2)" stroke-width="3"/><line x1="688" y1="186" x2="688" y2="222" stroke="var(--ink-2)" stroke-width="3"/><ellipse cx="688" cy="46" rx="10" ry="28" fill="#94a3b8" stroke="var(--ink-2)" stroke-width="1.6"/><ellipse cx="688" cy="254" rx="10" ry="28" fill="#94a3b8" stroke="var(--ink-2)" stroke-width="1.6"/>`) +
    D.t(706, 40, 'blade', 'bs', 'start') + D.t(650, 108, 'ahead side', 'bs') + D.t(728, 108, 'astern side', 'bs') + D.t(788, 150, 'hub', 'bs', 'start') +
    `<g data-v="a">` + D.pa('420,136 480,136', 'c1') + D.t(450, 120, 'oil to ahead side', 'bs') + D.pa('640,150 670,150', 'c1') +
      D.t(430, 300, 'Pitch valve sends oil along the shaft to one side of the hub piston; the piston moves and its crank pins turn the blades.', 'bs') + D.t(430, 316, 'The other side returns oil to the tank. Feedback tells the control when the pitch matches the command.', 'bs') + `</g>` +
    `<g data-v="b">` + RA(678, 132, 700, 132) + D.t(704, 206, 'piston seal', 'warn', 'start') + RA(305, 190, 305, 214) + D.t(316, 216, 'ring leakage', 'warn', 'start') +
      D.t(430, 300, 'Leakage past the OD box rings or the hub piston seal lets oil pass from one side to the other – the pitch creeps away from the command.', 'bs') + D.t(430, 316, 'The control keeps correcting: the pitch valve works more often and return flow and pump running time rise. A drifting feedback sensor looks the same.', 'bs') + `</g>`,
  steps: [
    { t: 'Normal pitch change', d: 'The pitch valve sends oil through the OD box and along the hollow shaft to one side of the hub piston. The piston moves, its crank pins turn the blades, and the feedback reports the new pitch.', show: ['a'] },
    { t: 'Pitch drift', d: 'Internal leakage – OD box rings or the hub piston seal – lets oil pass between the two sides, so the pitch creeps. The control keeps correcting it. Check pitch pressure, return flow and oil consumption, and calibrate the feedback, before suspecting the hub.', show: ['b'] }],
  keys: {
    pc: ['Pitch control', 'Compares the pitch command with the feedback and drives the pitch valve.'],
    pv: ['Pitch valve', 'Proportional or on/off valve fed from the pitch HPU; ports A and B lead to the two sides of the hub piston.'],
    od: ['OD box', 'Oil distribution box on the shaft: sealing rings pass the oil from the fixed pipes into the rotating shaft. Ring wear gives internal leakage.'],
    sh: ['Hollow shaft and oil tube', 'Two oil paths along the shaft – the inner tube and the space around it – one to each side of the piston.'],
    hub: ['Hub', 'Holds the servo cylinder and the blade crank mechanism.'],
    pis: ['Servo piston', 'Moved by oil pressure; its seals separate the ahead and astern sides.'],
    bl: ['Blades and crank pins', 'The piston movement turns each blade about its own axis – the pitch angle.'] } }); };
  const NF10 = () => { const D = ETO.D; const FL = 'color-mix(in srgb,var(--accent) 14%,var(--card))';
const DS = (pts) => `<polyline points="${pts}" fill="none" stroke="var(--ink-2)" stroke-width="1.8" stroke-dasharray="6 4"/>`;
const UNIT = y => `<rect x="314" y="${y}" width="132" height="18" rx="3" fill="${FL}" stroke="var(--ink-2)" stroke-width="2"/>` + `<rect x="358" y="${y - 30}" width="44" height="30" rx="4" fill="${FL}" stroke="var(--ink-2)" stroke-width="2"/>` + D.t(380, y - 10, 'M', 'lb') +
  `<line x1="380" y1="${y + 18}" x2="380" y2="${y + 112}" stroke="var(--ink-2)" stroke-width="5"/><ellipse cx="380" cy="${y + 126}" rx="50" ry="16" fill="${FL}" stroke="var(--ink-2)" stroke-width="2"/><ellipse cx="436" cy="${y + 126}" rx="5" ry="22" fill="#94a3b8" stroke="var(--ink-2)" stroke-width="1.4"/>` +
  `<line class="ar" x1="320" y1="44" x2="320" y2="${y}"/><line class="ar" x1="440" y1="44" x2="440" y2="${y}"/>`;
const PIN = (y, on) => on ? `<rect x="300" y="${y - 5}" width="22" height="10" fill="#f59e0b" stroke="#d97706"/><rect x="438" y="${y - 5}" width="22" height="10" fill="#f59e0b" stroke="#d97706"/>` : `<rect x="284" y="${y - 5}" width="16" height="10" fill="#f59e0b" stroke="#d97706"/><rect x="460" y="${y - 5}" width="16" height="10" fill="#f59e0b" stroke="#d97706"/>`;
const SW = (y, on) => `<circle cx="474" cy="${y + 18}" r="6" fill="${on ? '#16a34a' : 'var(--card)'}" stroke="var(--ink-2)" stroke-width="1.6"/>`;
return ETO.fig({ id: 'trt', title: 'Retractable azimuth – trunk, hoist cylinders and locks (typical, not to scale)', w: 860, h: 420, minw: 680,
  svg: `<line x1="260" y1="20" x2="500" y2="20" stroke="var(--ink-2)" stroke-width="3"/>` + D.t(504, 24, 'deck', 'bs', 'start') +
    D.hs('tk', `<line x1="300" y1="20" x2="300" y2="250" stroke="var(--ink-2)" stroke-width="3"/><line x1="460" y1="20" x2="460" y2="250" stroke="var(--ink-2)" stroke-width="3"/>`) + D.t(292, 236, 'trunk', 'bs', 'end') +
    `<line x1="110" y1="250" x2="300" y2="250" stroke="var(--ink-2)" stroke-width="3"/><line x1="460" y1="250" x2="650" y2="250" stroke="var(--ink-2)" stroke-width="3"/>` + D.t(120, 244, 'hull bottom', 'bs', 'start') +
    D.hs('cy', `<rect x="312" y="24" width="16" height="22" fill="${FL}" stroke="var(--ink-2)" stroke-width="1.8"/><rect x="432" y="24" width="16" height="22" fill="${FL}" stroke="var(--ink-2)" stroke-width="1.8"/>`) +
    D.box(40, 40, 140, 44, 'Hoist HPU', 'lift / lower', 'hpu') + D.w('180,62 236,62 236,30 312,30') + D.w('328,30 432,30') +
    D.hs('lk', `<g data-v="a">${PIN(95, true)}${PIN(205, false)}</g><g data-v="b">${PIN(95, false)}${PIN(205, false)}</g><g data-v="c">${PIN(95, false)}${PIN(205, true)}</g>`) +
    `<g data-v="a">` + D.hs('un', UNIT(86)) + `</g>` + `<g data-v="b">${D.hs('un', UNIT(141))}</g>` + `<g data-v="c">` + D.hs('un', UNIT(196)) + `</g>` +
    D.hs('ps', `<g data-v="a">${SW(77, true)}${SW(187, false)}</g><g data-v="b">${SW(77, false)}${SW(187, false)}</g><g data-v="c">${SW(77, false)}${SW(187, true)}</g>`) +
    D.t(486, 84, 'up / locked', 'bs', 'start') + D.t(486, 194, 'down / locked', 'bs', 'start') +
    DS('480,95 586,95 586,130 600,130') + DS('480,205 586,205 586,160 600,160') + D.box(600, 120, 140, 50, 'Thruster control', 'interlocks', 'ctl') +
    `<g data-v="a">` + D.t(430, 396, 'Raised and locked up: transit or shallow water – propeller start is blocked', 'lb') + `</g>` +
    `<g data-v="b">` + D.pa('256,90 256,190', 'c1') + D.t(248, 140, 'lower', 'bs', 'end') + D.t(430, 396, 'Locks released, unit at its stowing azimuth – the cylinders lower it through the trunk (shown part-way)', 'lb') + `</g>` +
    `<g data-v="c">` + D.t(430, 396, 'Fully down and locked: switch made → readiness chain → start allowed', 'lb') + `</g>`,
  steps: [
    { t: 'Raised and locked up', d: 'For transit or shallow water the unit is hoisted into the trunk and held by the upper lock. The “up / locked” switch is made and the propeller cannot be started.', show: ['a'] },
    { t: 'Lowering', d: 'The unit must be at its stowing azimuth and the propeller stopped. The lock is released and the hoist cylinders lower the unit through the trunk.', show: ['b'] },
    { t: 'Lowered and locked down', d: 'The lower lock engages and the “down / locked” switch is made – one of the conditions in the readiness chain. Only now may the propeller start.', show: ['c'] }],
  keys: {
    tk: ['Trunk', 'Watertight well through the hull in which the unit travels.'],
    cy: ['Hoist cylinders', 'Hydraulic cylinders raise and lower the unit (some designs use other hoisting means).'],
    hpu: ['Hoist HPU', 'Hydraulic power for raising and lowering; release pressure before work.'],
    lk: ['Locks', 'Mechanical locks hold the unit up or down – never rely on hydraulic pressure alone.'],
    un: ['Thruster unit', 'Motor, strut, lower gearbox and propeller move together; cables and pipes follow in flexible loops.'],
    ps: ['Position switches', 'Confirm up / locked and down / locked; part of the readiness chain and of the raise / lower interlocks.'],
    ctl: ['Thruster control', 'Blocks start unless down and locked; blocks raising while the propeller turns or the unit is not at its stowing azimuth.'] } }); };
  const S = [
    ['overview', '🧭', 'Azimuth thruster overview', () =>
      `<p>An <b>azimuth thruster</b> is a propeller unit under the hull that turns through 360°, so its thrust can point in any direction. It is used for DP, manoeuvring and – on many offshore vessels and tugs – main propulsion. The power train, readiness chain, emergency stop, protection and sea trials common to all thrusters are in the ${OV} guide.</p>` +
      TB(['Variant', 'Arrangement', 'ETO-relevant points'], [
        ['L-drive', 'Vertical input shaft; motor directly on top of the unit; one bevel gear set to the propeller', 'Compact electric installation; motor sits above the steering gear'],
        ['Z-drive', 'Horizontal input shaft; two bevel gear sets (top and bottom)', 'Common on tugs and OSVs; diesel or electric input; lube oil and clutch system'],
        ['Fixed (permanent)', 'Unit always below the hull', 'Simplest; adds draft and drag in transit'],
        ['Retractable', 'Unit lowered through a hull trunk for DP and raised for transit', 'Hoist hydraulics, lock-down, position switches and their interlocks'],
        ['Combined azimuth / tunnel', 'Retractable unit that is a tunnel thruster when raised and an azimuth when lowered', 'Two modes with separate interlocks and feedbacks'],
        ['Contra-rotating (CRP)', 'Two propellers turning in opposite directions on one axis', 'Second propeller and its drive train to monitor']]) +
      H('Typical components') + L([
        '<b>Upper gear / motor deck</b> – main motor, coupling, input shaft, possibly a clutch.',
        '<b>Steering gear</b> – slewing bearing, pinions driven by electric motors (often VFD) or hydraulic motors.',
        '<b>Slip ring unit</b> – transfers signals (and for pods, main power) to the rotating part.',
        '<b>Hydraulic oil distribution (OD) box (CP)</b> – feeds pitch oil to the hub through the shaft.',
        '<b>Lower gearbox</b> – bevel gears, propeller shaft, propeller and nozzle.',
        '<b>Seals</b> – propeller shaft seals and steering seals keeping seawater out and oil in.',
        '<b>Sensors</b> – azimuth angle, pitch, rpm, oil level / pressure / temperature, bearing temperature, water-in-oil.']) + NF2() + NOTE
    ],
    ['steering', '🔄', 'Steering & feedback', () =>
      L([
        'The unit turns on a <b>slewing bearing</b>; pinions driven by <b>steering motors</b> mesh with a gear ring on the bearing.',
        'Steering motors are electric – usually on their own VFDs – or hydraulic motors fed from a steering power pack.',
        'Where several steering motors are fitted, check in the maker’s documents whether the unit can steer on fewer motors and at what reduced rate.',
        '<b>Azimuth feedback</b> – encoders or resolvers on the steering gear; command and feedback are compared continuously. A difference that lasts too long gives a <b>follow-up error</b> alarm and DP may deselect the thruster.',
        '<b>Slip ring unit</b> – carries signals (pitch, rpm, temperatures, water-in-oil) from the rotating unit; heaters keep it dry. Worn brushes, contamination or moisture give noisy or intermittent signals.',
        '<b>Slewing bearing lubrication</b> – automatic lube pump or manual greasing as specified; a lubrication failure alarm needs action before the bearing is damaged.',
        'Some units have a mechanical azimuth brake or lock for transit or maintenance.']) +
      TB(['Symptom', 'Likely causes', 'Checks'], [
        ['Azimuth hunting', 'Feedback noise (slip ring, encoder), drive tuning, mechanical backlash', 'Trend command vs feedback; inspect slip ring and encoder coupling'],
        ['Slow or no steering', 'Steering motor or VFD fault, hydraulic pressure low, brake applied, overload', 'Check each motor and drive, brake status, steering pressure'],
        ['Follow-up error alarm', 'One steering motor lost, high friction, feedback fault', 'Check motor currents, bearing lubrication, feedback signal'],
        ['Steering motor overload trips', 'Slewing bearing friction, damaged pinion, obstruction', 'Compare motor currents, inspect lubrication and gear ring']]) + NOTE
    ],
    ['pitch', '⚙️', 'CP pitch system', () =>
      L([
        'On CP units the motor runs at constant speed and blade pitch sets thrust and direction.',
        'Pitch oil from the hydraulic power pack passes through the <b>OD box</b> and along the hollow propeller shaft to a <b>servo piston in the hub</b>; the piston moves the blade crank mechanism.',
        '<b>Pitch feedback</b> – mechanical feedback rod or sensor at the OD box reports the actual pitch to the control system.',
        '<b>Pitch drift</b> – pitch slowly moves away from the command: internal leakage past the OD box rings or the hub piston seals, a leaking pitch valve, or a feedback sensor that has drifted.',
        'Zero-pitch start interlock: the motor may only start with pitch at zero – never bypass it.',
        'Low pitch-oil pressure: depending on the design pitch freezes or goes to a safe value – know which on your vessel.']) + NF9() +
      TB(['Symptom', 'Likely causes', 'Checks'], [
        ['Pitch drifts', 'OD box ring or hub seal leakage, pitch valve leakage, feedback drift', 'Pitch pressure and return flow, feedback calibration, oil level trend'],
        ['Wrong pitch shown', 'Feedback sensor or linkage fault', 'Compare indicated pitch with mechanical indicator; recalibrate'],
        ['Slow pitch change', 'Low pump pressure, filter blocked, valve sticking', 'Pump pressure, filter dP, valve operation']]) + NOTE
    ],
    ['retract', '⬇️', 'Retractable & combined units', () =>
      H('Retractable azimuth') + L([
        'The unit sits in a <b>trunk</b> (well) through the hull and is lowered for DP or low-speed work and raised for transit or shallow water.',
        'Raising and lowering is usually by <b>hydraulic cylinders</b>; a <b>mechanical lock</b> holds the unit in the lowered (and often the raised) position.',
        '<b>Position switches</b> confirm “fully down”, “locked”, “fully up” – they are part of the readiness chain.',
        'Typical interlocks: no propeller start unless fully down and locked; no raising while the propeller turns; the unit must be at its stowing azimuth before it can be raised into the trunk.',
        'Safety: before any work under or around the unit, secure it mechanically – never rely on hydraulic pressure alone.']) + NF10() +
      H('Combined azimuth / tunnel thruster') + L([
        'A retractable unit that works as a <b>tunnel thruster when raised</b> and as an <b>azimuth thruster when lowered</b> (e.g. Brunvoll’s combined retractable azimuth / tunnel thruster, Kongsberg’s ULE PM Combi).',
        'Brunvoll gives a power range of 500–3,500 kW; lift and lowering are hydraulic, and in the raised (tunnel) position the azimuth movement is locked by mechanical brakes.',
        'ETO points: mode selection and its position feedbacks, the lock / brake status in each mode, and that DP and the bridge know which mode is active.']) +
      TB(['Symptom', 'Likely causes', 'Checks'], [
        ['Will not lower or raise', 'Hydraulic pump or valve, lock not released, azimuth not at stowing angle, interlock', 'Status page, lock position, azimuth angle, hydraulic pressure'],
        ['Not ready although lowered', 'Down / locked switch not made', 'Check switch and target, lock pin position, wiring'],
        ['Unit creeps up', 'Lock not engaged, cylinder or valve leakage', 'Stop the thruster; check the lock and hydraulic holding']]) + NOTE
    ],
    ['crp', '🔁', 'Contra-rotating (CRP) units', () =>
      L([
        'Two propellers on one axis turn in opposite directions. The aft propeller recovers the rotational (swirl) energy the forward propeller leaves in the water, and the load is shared between two propellers.',
        'Arrangements: mechanical azimuth units with bevel gears driving both propellers (makers include Steerprop and Twin Disc), and ABB’s CRP Azipod, where the forward propeller is on a conventional shaft line and the aft propeller on an Azipod.',
        'ETO points: two gear trains or two motors – both propellers belong in the readiness chain, the alarm list and condition monitoring (oil analysis, vibration, temperatures).',
        'A fault on one propeller changes the load on the other – follow the maker’s instructions for running with one propeller.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'Which variant is fitted – L- or Z-drive, fixed, retractable, combined or CRP – and whether it is FP or CP.',
        'The steering arrangement: how many steering motors, whether the unit can steer on fewer, the azimuth feedback and the follow-up alarm.',
        'The slip ring unit and its heaters – worn or damp brushes give intermittent signals.',
        'CP: the zero-pitch start interlock, and what pitch does on low pitch-oil pressure on your units.',
        'Retractable units: the position switches, the interlocks, and that the unit is always secured mechanically before work – never by hydraulic pressure alone.',
        'The azimuth forbidden zones used in DP.',
        'Seal condition: header tank trends and water-in-oil results.',
        'CRP units: both propellers belong in the readiness chain, the alarm list and condition monitoring.']) + NOTE
    ],
    ['ops', '🚦', 'Operation, maintenance & faults', () =>
      H('Operation') + L([
        'Azimuth forbidden (barred) zones and thruster interaction – see the ' + OV + ' guide (DP section).',
        'Shallow immersion or light draft limits usable power because of ventilation.',
        'Retractable units: raise only when the vessel’s operation allows; confirm locked up before transit speed.']) +
      H('Maintenance specific to azimuths') + TB(['Interval (typical)', 'Task'], [
        ['Daily', 'Header tank levels, oil levels, leakage, slip ring room heaters, unusual noise'],
        ['Weekly / monthly', 'Steering response and follow-up, slewing bearing lubrication, hoist and lock function on retractable units'],
        ['3-monthly', 'Oil samples (gear oil, hydraulic oil), slip ring inspection'],
        ['Docking / per maker', 'Seals, slewing bearing clearance, gear inspection, propeller and nozzle, hub and pitch mechanism (CP)']]) +
      TB(['Symptom', 'Likely causes', 'Checks'], [
        ['Water in gear oil', 'Propeller shaft or steering seal leakage, condensation', 'Oil sample, header tank level trend; inform the chief engineer'],
        ['Intermittent signals', 'Slip ring brushes, moisture', 'Inspect and clean, check heaters'],
        ['High vibration', 'Damaged blade, rope or debris, bearing wear, cavitation', 'Vibration trend, inspect at next opportunity, check operating point']]) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () => '<p>Public sources used to check the facts in this guide. Links open the maker’s or publisher’s own page in a new tab; pages can move or change. Your vessel’s maker manuals, class rules and FMEA always come first.</p><ol class=\"srcs\"><li><a href=\"https://www.kongsberg.com/maritime/products/propulsors-and-propulsion-systems/thrusters/retractable-azimuthing-thruster\" target=\"_blank\" rel=\"noopener\">Kongsberg Maritime – Retractable azimuthing thruster&nbsp;↗</a></li><li><a href=\"https://www.brunvoll.no/products/retractable-azimuth-thruster\" target=\"_blank\" rel=\"noopener\">Brunvoll – Retractable azimuth thruster&nbsp;↗</a></li><li><a href=\"https://www.schottel.de/en/portfolio/products/product-details/srp-rt-schottel-retractable-tunnel-rudderpropeller\" target=\"_blank\" rel=\"noopener\">SCHOTTEL – SRP-RT retractable tunnel rudderpropeller&nbsp;↗</a></li><li><a href=\"https://steerprop.com/solutions/steerprop-crp\" target=\"_blank\" rel=\"noopener\">Steerprop – Steerprop CRP (contra-rotating propellers)&nbsp;↗</a></li><li><a href=\"https://web.itu.edu.tr/takinaci/dersler/advpropsys/week_11/ContraRotatingProp.pdf\" target=\"_blank\" rel=\"noopener\">Istanbul Technical University, Advanced Propulsion Systems lecture notes – Contra-rotating propellers&nbsp;↗</a></li></ol>'
    ]
  ];
  ETO.page({
    title: 'Azimuth & Retractable Thrusters (Guide)', icon: '🧭', accent: '#1e40af',
    subtitle: 'L- and Z-drive azimuths, steering and feedback, CP pitch system, retractable and combined azimuth / tunnel units, contra-rotating (CRP) units, operation, maintenance and faults.',
    refs: ['Maker manuals', 'Class rules', 'Vessel FMEA / operating documents', 'Brunvoll, Kongsberg, ABB, Steerprop product information'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
