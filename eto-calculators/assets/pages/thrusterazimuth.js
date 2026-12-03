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
        'Low pitch-oil pressure: depending on the design pitch freezes or goes to a safe value – know which on your vessel.']) +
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
        'Safety: before any work under or around the unit, secure it mechanically – never rely on hydraulic pressure alone.']) +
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
    ]
  ];
  ETO.page({
    title: 'Azimuth & Retractable Thrusters (Guide)', icon: '🧭', accent: '#1e40af',
    subtitle: 'L- and Z-drive azimuths, steering and feedback, CP pitch system, retractable and combined azimuth / tunnel units, contra-rotating (CRP) units, operation, maintenance and faults.',
    refs: ['Maker manuals', 'Class rules', 'Vessel FMEA / operating documents', 'Brunvoll, Kongsberg, ABB, Steerprop product information'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
