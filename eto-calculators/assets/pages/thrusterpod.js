(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const NOTE = '<p>General, maker-independent guidance with typical values only. The maker’s manuals, class rules, the vessel’s FMEA / operating documents and the safety management system always govern.</p>';
  const OV = A('thrusterguide.html', 'Thruster Systems – Overview');
  const NF1 = () => { const D = ETO.D; const FL = 'color-mix(in srgb,var(--accent) 14%,var(--card))';
const R = (x, y, w, h, f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${f || FL}" stroke="var(--ink-2)" stroke-width="1.8"/>`;
return ETO.fig({ id: 'tpr', title: 'Pod and rim-driven thruster – where the motor, cooling, bearings and seals are (typical, not to scale)', w: 860, h: 350, minw: 680,
  svg: `<line x1="30" y1="72" x2="430" y2="72" stroke="var(--ink-2)" stroke-width="3"/>` + D.t(428, 66, 'hull', 'bs', 'end') +
    D.box(160, 16, 120, 40, 'Slip ring unit', 'power + signals', 'sr') + D.box(300, 16, 120, 40, 'Cooling air', 'fans · ducts', 'ca') +
    `<polyline points="360,56 360,64 238,64 238,76" fill="none" stroke="var(--ink-2)" stroke-width="1.8" stroke-dasharray="6 4"/>` +
    D.hs('st', R(196, 72, 48, 108)) + D.w('220,56 220,188') + D.pa('204,92 204,168', 'c1') + D.pa('236,168 236,92', 'c1') + D.t(252, 128, 'air', 'bs', 'start') +
    D.hs('pod', `<ellipse cx="220" cy="214" rx="112" ry="40" fill="${FL}" stroke="var(--ink-2)" stroke-width="2.2"/>`) +
    D.hs('mo', R(170, 188, 100, 52, '#f59e0b33') + R(184, 204, 72, 20, '#94a3b8')) +
    `<line x1="102" y1="214" x2="320" y2="214" stroke="var(--ink-2)" stroke-width="4"/>` +
    D.hs('br', R(140, 206, 14, 16, 'var(--card)') + R(286, 206, 14, 16, 'var(--card)')) + D.hs('sl', `<rect x="110" y="205" width="8" height="18" fill="#2563eb"/><rect x="322" y="205" width="8" height="18" fill="#2563eb"/>`) +
    D.hs('pp', `<ellipse cx="96" cy="214" rx="7" ry="46" fill="#94a3b8" stroke="var(--ink-2)" stroke-width="1.6"/>`) +
    D.t(96, 278, 'propeller', 'bs') + D.t(220, 274, 'PM / synchronous motor', 'bs') + D.t(220, 290, 'heat to the sea through the shell', 'bs') + D.t(338, 200, 'seals · bearings', 'bs', 'start') +
    D.t(230, 326, 'POD – motor inside the pod', 'lb') +
    `<line x1="450" y1="20" x2="450" y2="330" stroke="var(--line)" stroke-width="1.2" stroke-dasharray="4 5"/>` +
    `<line x1="470" y1="72" x2="840" y2="72" stroke="var(--ink-2)" stroke-width="3"/>` + D.t(838, 66, 'hull', 'bs', 'end') +
    D.box(590, 16, 120, 40, 'Drive (VFD)', 'PM motor', 'rdv') + D.hs('rs', R(636, 72, 28, 48)) + D.w('650,56 650,124') +
    D.hs('du', R(560, 120, 180, 30) + R(560, 270, 180, 30)) + D.hs('rst', R(610, 124, 80, 22, '#f59e0b55') + R(610, 274, 80, 22, '#f59e0b55')) +
    D.hs('rr', R(614, 150, 72, 8, '#94a3b8') + R(614, 262, 72, 8, '#94a3b8') + `<ellipse cx="650" cy="210" rx="7" ry="52" fill="#94a3b8" stroke="var(--ink-2)" stroke-width="1.6"/>`) +
    D.hs('cs', `<line x1="566" y1="210" x2="734" y2="210" stroke="var(--ink-2)" stroke-width="3"/><line x1="574" y1="150" x2="574" y2="270" stroke="var(--ink-2)" stroke-width="1.6"/><line x1="726" y1="150" x2="726" y2="270" stroke="var(--ink-2)" stroke-width="1.6"/>` + R(624, 203, 12, 14, 'var(--card)') + R(664, 203, 12, 14, 'var(--card)')) +
    D.pa('480,180 550,180', 'c1') + D.pa('480,240 550,240', 'c1') + D.pa('750,180 800,180', 'c1') + D.pa('750,240 800,240', 'c1') + D.t(486, 170, 'water', 'bs', 'start') +
    D.t(748, 132, 'stator in the duct', 'bs', 'start') + D.t(748, 150, 'rotor ring + blades', 'bs', 'start') + D.t(650, 318, 'central shaft and stays: some designs', 'bs') +
    D.t(650, 340, 'RIM-DRIVEN – motor in the duct', 'lb'),
  keys: {
    sr: ['Slip ring unit (pod)', 'Carries the full motor power and the signals into the rotating pod – brush wear, contamination and moisture are the faults to watch.'],
    ca: ['Cooling air unit', 'On larger pods: fans and ducts circulate air through the strut and motor (ABB describes combined seawater and air cooling). On small pods such as Azipod C the motor is cooled through the shell only.'],
    st: ['Strut', 'Carries the pod; air ducts, cables and pipes run inside it.'],
    pod: ['Pod housing', 'Underwater shell; heat passes through it to the sea. Some motor modules are pressurised to keep water out.'],
    mo: ['Pod motor', 'Permanent-magnet or synchronous motor driving the propeller shaft directly – no underwater gears. Always VFD-fed.'],
    br: ['Shaft bearings', 'Carry thrust and propeller loads; bearing damage has caused emergency dry-dockings – monitor vibration, temperature and oil.'],
    sl: ['Shaft seals', 'Keep seawater out and oil in at both ends; leakage shows as water in oil or in the pod bilge.'],
    pp: ['Propeller', 'Pulling (in front of the pod) or pushing, depending on the design.'],
    rdv: ['Drive', 'A PM rim motor always runs on a VFD; the drive also gives torque limits and protection.'],
    rs: ['Strut (rim azimuth)', 'Carries the duct on azimuth versions; the cable to the stator runs inside.'],
    du: ['Duct', 'Houses the stator. The motor gap is open to seawater, which cools the stator.'],
    rst: ['Stator', 'Built into the duct wall; insulation and moisture are its weak points – trend IR where the maker allows.'],
    rr: ['Rotor ring and blades', 'Magnets on the rotor ring; blades fixed to the ring, so there is no tip gap to the duct.'],
    cs: ['Central shaft, stays and bearings', 'Some designs carry the propeller on roller bearings around a static central shaft held by stays; others are hubless.'] } }); };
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
  const S = [
    ['overview', '🔋', 'Pods & rim drives – overview', () =>
      `<p>In a <b>pod</b> and in a <b>rim-driven thruster</b> the electric motor is <b>in the water</b>: inside the underwater pod, or built into the duct around the propeller. There is no underwater gear and no long shaft – but the motor’s cooling, seals, bearings and insulation now live below the waterline. The power train, readiness chain, emergency stop, protection and sea trials common to all thrusters are in the ${OV} guide.</p>` +
      TB(['Item', 'Pod', 'Rim-driven'], [
        ['Motor position', 'Inside the underwater pod, on the propeller shaft', 'Stator in the duct wall, magnets on the rotor ring that carries the blades'],
        ['Typical use', 'Main propulsion and DP on cruise ships, icebreakers and offshore vessels', 'Azimuth and tunnel thrusters on DP, offshore wind and research vessels'],
        ['Power into the rotating unit', 'Slip ring unit carries full motor power and signals', 'Azimuth versions: through the steering unit; tunnel versions: fixed cable'],
        ['Cooling', 'Through the shell to the sea; larger units add forced air through the strut', 'Seawater in and around the duct cools the stator'],
        ['Gearbox', 'None underwater', 'None'],
        ['Main ETO concerns', 'Slip rings, cooling, bearings and seals, insulation', 'Stator insulation and moisture, rim bearings and seals, debris in the gap'],
        ['Common to both', 'VFD-fed, usually PM motors', 'Windmilling: a turning PM motor is live']]) + NF1() + NOTE
    ],
    ['pods', '🛳️', 'Pods', () =>
      L([
        '<b>Arrangement</b> – steering module inside the hull (slewing bearing, steering motors, slip ring unit), strut through the hull, pod with the motor, shaft, bearings, seals and propeller.',
        '<b>Slip ring unit</b> – carries the full motor power and the signals into the turning pod; inspect brushes and keep it dry (heaters).',
        '<b>Cooling</b> – the pod shell passes motor heat to the sea. ABB’s small Azipod C is cooled this way only, with no cooling pump or fans; larger units add a cooling air unit with fans and ducts through the strut. Loss of cooling air → alarm, power reduction, then trip on motor temperature.',
        '<b>Watertightness</b> – some motor modules are pressurised to keep water out; leakage and bilge sensors in the pod raise alarms.',
        '<b>Bearings and seals</b> – carry the propeller and thrust loads underwater. Bearing and seal failures have forced emergency dry-dockings on podded ships, so condition monitoring matters: vibration, bearing temperature, oil analysis and, on some ships, acoustic emission / stress-wave monitoring.',
        '<b>Propulsion duty</b> – as main propulsion the pod also steers the ship: crash-stop and steering tests are part of sea trials, and power may be limited in close manoeuvring to protect the bearings, as the maker or operator specifies.']) + NOTE
    ],
    ['rim', '⭕', 'Rim-driven thrusters', () =>
      L([
        '<b>Principle</b> – the stator of a permanent-magnet motor is built into the duct; the magnets sit on a rotor ring that carries the blades. No gearbox and, on azimuth versions, no vertical drive shaft.',
        '<b>Examples</b> – Kongsberg RD-AZ (azimuth) and RD-TT (tunnel; Kongsberg passed 100 rim-drive units in January 2026), Brunvoll RDT tunnel thrusters (RDT2100: 2.1 m, up to 1,600 kW), Schottel SRT (200–800 kW, also retractable SRT-R).',
        '<b>Bearings</b> – designs differ: some carry the propeller on roller bearings around a static central shaft held by stays, with a small oil system (Kongsberg gives 60–70 % less lubricating oil than a conventional azimuth); others are hubless. Know which you have.',
        '<b>Cooling</b> – the stator is cooled by the seawater around the duct; there may be no internal cooling system at all.',
        '<b>Noise</b> – blades fixed to the ring leave no tip gap to the duct; makers point to low noise and vibration, useful on research and offshore wind vessels.',
        '<b>Drive</b> – always a VFD; the drive gives speed, direction, torque limits and protection.']) +
      H('ETO points') + L([
        'Stator insulation lives next to seawater – trend insulation resistance where the maker allows, and treat any earth-fault alarm seriously.',
        'Debris (rope, nets) can enter the gap between rotor ring and duct – high current, vibration or a stall may be mechanical.',
        'Seals and bearings are underwater – follow the maker’s inspection intervals and oil / water checks.',
        'PM motor: windmilling makes it live – see the Safety section.']) + NOTE
    ],
    ['elec', '⚡', 'Electrical, protection & monitoring', () =>
      TB(['Item', 'What to watch', 'Typical action'], [
        ['Motor insulation', 'Earth fault, falling IR trend, moisture', 'Alarm; investigate before the next start – heaters, dry-out per maker'],
        ['Motor temperature', 'Winding and bearing temperatures', 'Alarm, power reduction, trip'],
        ['Cooling (pods)', 'Cooling air unit fans, air temperature, filters', 'Alarm, power reduction, trip on motor temperature'],
        ['Slip ring unit (pods)', 'Brush wear, contamination, temperature', 'Inspect and clean at the maker’s intervals'],
        ['Bearings', 'Vibration, temperature, oil analysis, acoustic emission', 'Trend; plan inspection before failure'],
        ['Seals', 'Water in oil, oil consumption, pod bilge level', 'Alarm; sample oil; plan repair'],
        ['Drive', 'Overcurrent, DC link, cooling, earth fault', 'Drive trip; save the fault log before reset'],
        ['Bearing currents', 'VFD common-mode currents through bearings', 'Insulated bearings or shaft earthing where fitted – check them']]) +
      L(['Protection settings belong to the maker and class – change only under MoC.', 'Keep drive parameters and control software backed up.']) + NOTE
    ],
    ['safety', '⛑️', 'Safety – windmilling', () =>
      L([
        'A permanent-magnet motor generates voltage whenever it turns. Water flow – current, vessel movement or another thruster’s wash – can turn the propeller of an isolated pod or rim thruster.',
        'Opening the main breaker isolates the supply side only: the motor, its cables and the drive’s DC link can still be live.',
        'Before work: isolate, apply the shaft brake / lock as specified, wait the DC-link discharge time and prove dead. Never rely on control interlocks alone.',
        'Divers or dry dock: lock the propeller mechanically; inform the bridge and DPO; signs at every control station.']) + NF6() + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'Whether you have pods or rim-driven thrusters, how they are cooled, and how power and signals reach the rotating unit.',
        '<b>Windmilling</b>: a turning PM motor is live – the full isolation, shaft brake / lock and prove-dead procedure.',
        'The alarms and what they lead to: earth fault, motor temperature, cooling air, pod bilge / leakage.',
        'Bearing and seal condition monitoring: vibration, temperatures, oil samples and the maker’s inspection intervals.',
        'Save the drive fault log before any reset, and keep drive parameters and control software backed up.',
        'Insulated bearings or shaft earthing against VFD bearing currents, where fitted.',
        'That protection settings belong to the maker and class – change them only under MoC.',
        'Any power limits in close manoeuvring set by the maker or operator.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & faults', () =>
      TB(['Interval (typical)', 'Task'], [
        ['Daily', 'Alarm list, temperatures, pod bilge / leakage alarms, oil levels, cooling air unit running'],
        ['Weekly / monthly', 'Slip ring room and heaters, filters, drive cabinet, IR trend where possible'],
        ['3-monthly', 'Oil samples (water, metals), vibration and bearing trends'],
        ['Docking / per maker', 'Seals, bearings, propeller and duct, stator and rotor ring inspection (rim), anodes']]) +
      TB(['Symptom', 'Likely causes', 'Checks'], [
        ['Earth fault alarm', 'Moisture in motor or cables, seal leakage, slip ring contamination', 'IR test per maker, check heaters, pod bilge, slip ring'],
        ['Motor temperature high', 'Cooling air unit fault, blocked filter, overload', 'Fans, filters, load profile'],
        ['Vibration rising', 'Bearing wear, propeller damage, debris in the rim gap', 'Trend, oil analysis, inspect'],
        ['Water in oil', 'Shaft seal leakage', 'Oil sample, inform the chief engineer, plan seal repair'],
        ['Intermittent signals', 'Slip ring brushes, moisture', 'Inspect and clean, check heaters']]) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () => '<p>Public sources used to check the facts in this guide. Links open the maker’s or publisher’s own page in a new tab; pages can move or change. Your vessel’s maker manuals, class rules and FMEA always come first.</p><ol class=\"srcs\"><li><a href=\"https://www.abb.com/global/en/industries/marine/solutions/marine-electric-propulsion/azipod/azipod-for-open-water\" target=\"_blank\" rel=\"noopener\">ABB – Azipod for open water&nbsp;↗</a></li><li><a href=\"https://new.abb.com/news/detail/106342/azipodr-c-gearless-propulsor-improves-operational-profitability\" target=\"_blank\" rel=\"noopener\">ABB – Azipod C gearless propulsor improves operational profitability (news)&nbsp;↗</a></li><li><a href=\"https://new.abb.com/news/detail/96079/sealing-the-future\" target=\"_blank\" rel=\"noopener\">ABB – Sealing the future (news)&nbsp;↗</a></li><li><a href=\"https://www.kongsberg.com/maritime/products/propulsors-and-propulsion-systems/thrusters/direct-electric-drive/rim-drive-azimuth-thruster\" target=\"_blank\" rel=\"noopener\">Kongsberg Maritime – Rim drive azimuth thruster&nbsp;↗</a></li><li><a href=\"https://www.kongsberg.com/kmagazine/2022/5/permanent-magnet-rim-driven-thrusters\" target=\"_blank\" rel=\"noopener\">Kongsberg K-Magazine – Permanent magnet rim-driven thrusters (2022)&nbsp;↗</a></li><li><a href=\"https://www.kongsberg.com/maritime/news-and-events/news-archive/2025/celebrating-10-years-of-rim-drive-thruster-innovation\" target=\"_blank\" rel=\"noopener\">Kongsberg Maritime – Celebrating 10 years of rim drive thruster innovation (2025)&nbsp;↗</a></li><li><a href=\"https://www.schottel.de/en/portfolio/products/product-details/srt-schottel-rimthruster\" target=\"_blank\" rel=\"noopener\">SCHOTTEL – SRT SCHOTTEL RimThruster&nbsp;↗</a></li><li><a href=\"https://brunvoll.no/products/rim-driven-thruster-rdt\" target=\"_blank\" rel=\"noopener\">Brunvoll – Rim-driven thruster (RDT)&nbsp;↗</a></li><li><a href=\"https://en.wikipedia.org/wiki/Rim-driven_thruster\" target=\"_blank\" rel=\"noopener\">Wikipedia – Rim-driven thruster&nbsp;↗</a></li></ol>'
    ]
  ];
  ETO.page({
    title: 'Pods & Rim-Driven Thrusters (Guide)', icon: '🔋', accent: '#1e40af',
    subtitle: 'Thrusters with the electric motor in the water: pods and rim-driven units – arrangement, cooling, slip rings, bearings and seals, insulation, protection and monitoring, windmilling safety, maintenance and faults.',
    refs: ['Maker manuals', 'Class rules', 'Vessel FMEA / operating documents', 'ABB, Kongsberg, Brunvoll, Schottel product information'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
