(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const NOTE = '<p>General, maker-independent guidance with typical values only. The maker’s manuals, class rules, the vessel’s FMEA / operating documents and the safety management system always govern.</p>';
  const OV = A('thrusterguide.html', 'Thruster Systems – Overview');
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
        ['Combined azimuth / tunnel', 'Retractable unit used as a tunnel thruster when raised', 'See the ' + A('thrusterazimuth.html', 'Azimuth & Retractable') + ' guide']]) + NOTE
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
    ]
  ];
  ETO.page({
    title: 'Tunnel Thrusters (Guide)', icon: '↔️', accent: '#1e40af',
    subtitle: 'Bow and stern tunnel thrusters: construction, FP / CP / PM and rim-driven variants, speed, cavitation and ventilation, electrical and auxiliaries, maintenance, faults and tunnel safety.',
    refs: ['Maker manuals', 'Class rules', 'Vessel FMEA / operating documents', 'Kongsberg, Brunvoll, Schottel product information'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
