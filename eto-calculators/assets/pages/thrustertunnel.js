(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const NOTE = '<p>General, maker-independent guidance with typical values only. The maker’s manuals, class rules, the vessel’s FMEA / operating documents and the safety management system always govern.</p>';
  const OV = A('thrusterguide.html', 'Thruster Systems – Overview');
  const NF1 = () => { const D = ETO.D; const FL = 'color-mix(in srgb,var(--accent) 14%,var(--card))';
return ETO.fig({ id: 'ttn', title: 'Bow tunnel thruster – transverse section (typical, not to scale)', w: 860, h: 360, minw: 680,
  svg: D.hs('hull', `<path d="M140 40V220M140 290Q140 320 170 320H690Q720 320 720 290M720 220V40" fill="none" stroke="var(--ink-2)" stroke-width="3"/>`) +
    `<line x1="60" y1="90" x2="140" y2="90" stroke="#2563eb" stroke-width="2" stroke-dasharray="6 4"/><line x1="720" y1="90" x2="800" y2="90" stroke="#2563eb" stroke-width="2" stroke-dasharray="6 4"/>` + D.t(62, 84, 'waterline', 'bs', 'start') +
    `<line x1="140" y1="150" x2="720" y2="150" stroke="var(--ink-2)" stroke-width="2"/>` + D.t(712, 144, 'thruster room', 'bs', 'end') +
    D.hs('tn', `<line x1="140" y1="220" x2="720" y2="220" stroke="var(--ink-2)" stroke-width="3"/><line x1="140" y1="290" x2="720" y2="290" stroke="var(--ink-2)" stroke-width="3"/>`) + D.t(250, 260, 'tunnel', 'bs') +
    D.hs('gr', `<line x1="140" y1="222" x2="140" y2="288" stroke="var(--ink-2)" stroke-width="3" stroke-dasharray="4 4"/><line x1="720" y1="222" x2="720" y2="288" stroke="var(--ink-2)" stroke-width="3" stroke-dasharray="4 4"/>`) + D.t(132, 306, 'grid', 'bs', 'end') + D.t(728, 306, 'grid', 'bs', 'start') +
    D.hs('m', `<rect x="400" y="106" width="60" height="44" rx="4" fill="${FL}" stroke="var(--ink-2)" stroke-width="2"/>` + D.t(430, 133, 'M', 'lb')) +
    `<line x1="430" y1="150" x2="430" y2="240" stroke="var(--ink-2)" stroke-width="4"/>` +
    D.hs('gh', `<ellipse cx="430" cy="255" rx="46" ry="18" fill="${FL}" stroke="var(--ink-2)" stroke-width="2"/><rect x="423" y="248" width="14" height="14" fill="#f59e0b" stroke="#d97706"/>`) +
    D.hs('pp', `<ellipse cx="486" cy="255" rx="6" ry="30" fill="#94a3b8" stroke="var(--ink-2)" stroke-width="1.6"/>`) +
    D.hs('ht', `<rect x="560" y="48" width="64" height="32" rx="4" fill="${FL}" stroke="var(--ink-2)" stroke-width="2"/>` + D.t(592, 69, 'header', 'bs')) + `<polyline points="592,80 592,180 446,180 446,239" fill="none" stroke="#d97706" stroke-width="2"/>` +
    D.t(552, 60, 'above the waterline:', 'bs', 'end') + D.t(552, 76, 'oil pressure > sea pressure', 'bs', 'end') +
    D.box(200, 96, 120, 40, 'VFD / starter', '', 'drv') + D.w('320,128 400,128') + D.w('260,96 260,56') + D.t(268, 60, 'from switchboard', 'bs', 'start') +
    D.pa('724,255 800,255', 'c1') + D.t(762, 244, 'jet', 'bs') + D.pa('132,180 70,180', 'c3') + D.t(100, 170, 'side force', 'bs') +
    D.t(430, 348, 'Typical bow tunnel thruster: vertical motor above, right-angle gear in the tunnel (FP or CP)', 'bs'),
  keys: {
    hull: ['Hull', 'Transverse section near the bow, looking forward.'],
    tn: ['Tunnel', 'Transverse tube through the hull below the waterline. Fouling or damage inside reduces thrust.'],
    gr: ['Grids', 'Fitted at the openings on some vessels to keep debris (and divers) away from the propeller; a blocked grid costs thrust.'],
    m: ['Thruster motor', 'Vertical motor in the thruster room above the tunnel; heaters keep it dry when stopped.'],
    gh: ['Gear housing', 'Right-angle bevel gear in the middle of the tunnel turns the vertical input shaft to the propeller shaft.'],
    pp: ['Propeller', 'FP (speed and direction from a VFD) or CP (pitch from a hydraulic power pack).'],
    ht: ['Header (gravity) tank', 'Mounted above the waterline so the gear oil pressure stays above sea pressure – seawater cannot enter past the seals. Watch its level.'],
    drv: ['VFD or starter', 'VFD for FP units; DOL, star-delta, auto-transformer or soft starter for constant-speed CP units.'] } }); };
  const S = [
    ['overview', '↔️', 'Tunnel thruster overview', () =>
      `<p>A <b>tunnel thruster</b> is a propeller in a transverse tunnel through the hull, at the bow and / or the stern. It gives <b>side force only</b> – for berthing, manoeuvring and DP. The power train, readiness chain, emergency stop, protection and sea trials common to all thrusters are in the ${OV} guide.</p>` +
      H('Construction') + L([
        '<b>Tunnel</b> – a tube built into the hull; the propeller sits in the middle in a gear housing held by struts.',
        '<b>Right-angle gear</b> – bevel gears in the underwater gear housing turn the drive from the motor shaft to the propeller shaft.',
        '<b>Motor</b> – usually vertical, in the thruster room above the tunnel, on a vertical input shaft; some designs have a horizontal motor.',
        '<b>Propeller</b> – fixed pitch (FP, speed and direction from a VFD) or controllable pitch (CP, constant-speed motor, pitch from a hydraulic power pack).',
        '<b>Grids</b> at the tunnel openings on some vessels – protect the propeller from debris and divers.',
        '<b>Seals and header tank</b> – a gravity (header) tank keeps the gear oil pressure above sea pressure so seawater cannot enter.']) +
      TB(['Variant', 'Features', 'ETO-relevant points'], [
        ['FP with VFD', 'Speed and direction varied by the drive', 'Low losses at zero thrust; harmonics; drive cooling in the readiness chain'],
        ['CP at constant speed', 'Motor runs at full speed; pitch varied hydraulically', 'Starting method (DOL, star-delta, auto-transformer, soft starter); zero-pitch start interlock; PMS power reserve'],
        ['Permanent-magnet motor', 'PM motor on the thruster', 'Generates voltage whenever the propeller turns – windmilling hazard'],
        ['Rim-driven tunnel', 'PM motor built into the tunnel rim; blades on the rotor ring; no gearbox', 'e.g. Kongsberg RD-TT, Brunvoll RDT, Schottel SRT – no gear oil, but rim bearing, seals and stator cooling to watch'],
        ['Combined azimuth / tunnel', 'Retractable unit used as a tunnel thruster when raised', 'See the ' + A('thrusterazimuth.html', 'Azimuth & Retractable') + ' guide']]) + NF1() + NOTE
    ],
    ['hydro', '🌊', 'Speed, cavitation & ventilation', () =>
      L([
        '<b>Vessel speed</b> – the flow along the hull deflects the jet leaving the tunnel and lowers the pressure around the outlet, so side force falls sharply once the vessel makes way. Use tunnel thrusters at low speed.',
        '<b>Ventilation</b> – at light draft, or when the bow pitches, a bow tunnel close to the surface draws air in. Thrust drops suddenly and the motor load swings.',
        '<b>Cavitation</b> – high blade loading gives vapour bubbles that collapse on the blades and tunnel: noise, vibration, erosion and less thrust.',
        '<b>Grids and fouling</b> – blocked grids or marine growth in the tunnel reduce thrust and raise the load for the same output.',
        'For the ETO: thrust that “disappears” at speed or at light draft is usually hydrodynamic – not a drive fault.']) + NOTE
    ],
    ['elec', '⚡', 'Electrical & auxiliaries', () =>
      H('Electrical') + L([
        'Power train as in the ' + OV + ' guide: breaker, transformer, drive or starter, motor.',
        'CP tunnel thrusters start under load from the switchboard – the PMS heavy-consumer request must grant power first.',
        'Thruster rooms are low in the ship and damp – anti-condensation heaters in motors and panels must work when the thruster is stopped; check insulation resistance before starting after a long stop.',
        'PM motors: isolate, apply the shaft brake / lock and prove dead – see the windmilling warning in the overview guide.']) +
      H('Auxiliaries') + TB(['System', 'Purpose', 'Typical monitoring'], [
        ['Header (gravity) tank', 'Keeps gear oil pressure above sea pressure', 'Level; falling level = leakage, rising level / water-in-oil = seal failure'],
        ['Lube oil', 'Gear and bearing lubrication', 'Pressure, temperature, level, filter dP'],
        ['Pitch hydraulics (CP)', 'Moves the propeller blades', 'Pressure, level, temperature, pitch feedback'],
        ['Cooling', 'Motor and drive cooling', 'Flow, temperature, conductivity (deionised water)'],
        ['Shaft brake / lock', 'Holds the propeller still', 'Applied / released position']]) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'Your thruster’s type: FP with VFD or CP at constant speed, induction or permanent-magnet motor, or rim-driven.',
        'The <b>readiness chain</b> and start interlocks: PMS power request, zero pitch (CP), auxiliaries running.',
        'Why side thrust falls at vessel speed and at light draft – hydrodynamic, not a drive fault.',
        'The <b>header tank</b> levels and what a falling or rising level means.',
        'That anti-condensation heaters must work while the thruster is stopped, and to check insulation resistance before starting after a long stop.',
        'The isolation for work in the tunnel: every energy source locked, the propeller locked, signs at every control station, bridge and DPO informed – PM and rim motors generate voltage when turned.',
        'The function test from all stations before manoeuvring.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & faults', () =>
      TB(['Interval (typical)', 'Task'], [
        ['Daily', 'Header tank level, oil levels, leakage, heaters, noise and vibration'],
        ['Before manoeuvring', 'Function test from all stations, direction of thrust, E-stop status'],
        ['3-monthly', 'Gear and hydraulic oil samples, motor insulation trend'],
        ['Docking / per maker', 'Tunnel and grid inspection, blade damage, anodes, seals, gear and bearing inspection']]) +
      TB(['Symptom', 'Likely causes', 'Checks / actions'], [
        ['Low side thrust', 'Vessel speed too high, ventilation, blocked grid or fouling, blade damage, pitch not reaching full (CP)', 'Check speed and draft; pitch / rpm feedback; inspect tunnel at the next opportunity'],
        ['Vibration or noise', 'Cavitation, damaged blade, rope or debris, bearing wear', 'Vibration trend; reduce load; inspect'],
        ['Water in oil / header tank rising', 'Propeller shaft seal leakage', 'Oil sample; inform the chief engineer; plan seal repair'],
        ['Header tank level falling', 'Oil leaking out past the seals', 'Top up, record the rate, plan inspection'],
        ['CP pitch not changing', 'Hydraulic pump, pitch valve, feedback fault', 'Pressure, valve operation, feedback calibration'],
        ['Start refused', 'No PMS permission, pitch not at zero, aux not running', 'Follow the readiness chain in the overview guide']]) +
      H('Safety in the tunnel') + L([
        'Before anyone works in the tunnel (divers, dry dock): thruster isolated and locked at every energy source, propeller locked against turning, signs at every control station, bridge and DPO informed.',
        'PM and rim-driven motors generate voltage when turned by water flow – lock the propeller as specified.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () => '<p>Public sources used to check the facts in this guide. Links open the maker’s or publisher’s own page in a new tab; pages can move or change. Your vessel’s maker manuals, class rules and FMEA always come first.</p><ol class=\"srcs\"><li><a href=\"https://www.kongsberg.com/maritime/products/propulsors-and-propulsion-systems/thrusters/direct-electric-drive\" target=\"_blank\" rel=\"noopener\">Kongsberg Maritime – Direct electric drive thrusters&nbsp;↗</a></li><li><a href=\"https://www.kongsberg.com/maritime/products/propulsors-and-propulsion-systems/thrusters/direct-electric-drive/rim-drive-tunnel-thruster\" target=\"_blank\" rel=\"noopener\">Kongsberg Maritime – Rim drive tunnel thruster&nbsp;↗</a></li><li><a href=\"https://brunvoll.no/products/rim-driven-thruster-rdt\" target=\"_blank\" rel=\"noopener\">Brunvoll – Rim-driven thruster (RDT)&nbsp;↗</a></li><li><a href=\"https://www.brunvoll.no/news/brunvoll-rdt2100-a-new-rim-driven-tunnel-thruster\" target=\"_blank\" rel=\"noopener\">Brunvoll – RDT2100, a new rim-driven tunnel thruster (news)&nbsp;↗</a></li></ol>'
    ]
  ];
  ETO.page({
    title: 'Tunnel Thrusters (Guide)', icon: '↔️', accent: '#1e40af',
    subtitle: 'Bow and stern tunnel thrusters: construction, FP / CP / PM and rim-driven variants, speed, cavitation and ventilation, electrical and auxiliaries, maintenance, faults and tunnel safety.',
    refs: ['Maker manuals', 'Class rules', 'Vessel FMEA / operating documents', 'Kongsberg, Brunvoll, Schottel product information'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
