(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const NOTE = '<p>General guidance only. SOLAS, the flag Administration, class rules, the approved drawings, the maker’s manuals and the company SMS always govern. Items labelled “common practice” must be confirmed with the maker / company procedure.</p>';


  const S = [
    ['overview', '⚓', 'Overview', () =>
      `<p><b>Deck machinery</b> – anchor windlass, mooring winches and capstans – handles anchors and mooring lines. Most of it is electric, electro-hydraulic or VFD-driven, and much of it depends on hydraulic power units (HPUs).</p>` +
      H('Where the ETO is involved') + TB(['System', 'Typical electrical / control content'], [
        ['Windlass and mooring winches', 'Pole-changing or VFD motors, electro-hydraulic pumps, brakes, limit switches, control stands, emergency stops, tension monitoring'],
        ['Hydraulic power units', 'Pump motors, solenoid and proportional valves, pressure / level / temperature sensors, filter clogging switches, 4–20 mA transmitters']]) +
      H('Key ideas') + L([
        'Deck machinery stores large amounts of energy (line tension, suspended anchor and chain, pressurised hydraulics) – isolate and release stored energy before work.',
        'Winch brakes are designed to render (slip) before the line breaks – OCIMF MEG4.']) +
      `<p>Related pages: ${A('steering.html', 'Steering Gear guide')}, ${A('valves.html', 'Remote Control Valves guide')}, ${A('pumps.html', 'Pumps guide')}, ${A('craneguide.html', 'Cranes guide')} and ${A('motor.html', 'Motors')}.</p>` + NOTE
    ],
    ['deck', '🪢', 'Winches, windlass & mooring winches', () =>
      H('Drives') + TB(['Drive', 'How it works', 'Points for the ETO'], [
        ['Electric, pole-changing motor', 'Squirrel-cage motor with two or three speed windings / pole combinations, switched by contactors; electro-mechanical brake on the motor', 'Contactor sequencing and interlocks between speeds, winding thermistors, brake release coil and rectifier, step-down of speeds'],
        ['Electric, VFD (frequency converter)', 'Variable speed with controlled torque; holding at zero speed and regenerative lowering possible', 'Braking resistor or regenerative unit, brake control from the drive, encoder feedback, drive fault codes; see the Motors page'],
        ['Electro-hydraulic', 'Electric motor drives a hydraulic pump (central HPU or local pack); hydraulic motors drive the drums / gypsy', 'Pump motor starter, valve solenoids or proportional valves, pressure and level switches; Hydraulic systems tab of this page'],
        ['Steam (older ships)', 'Steam engine drive', 'Mostly mechanical; limited electrical content']]) +
      H('Machines') + L([
        '<b>Windlass</b>: gypsy (cable lifter) for the anchor chain with band brake and declutching; often combined with warping ends or mooring drums.',
        '<b>Mooring winch</b>: storage or split drum for the line, drum brake (band or disc), clutch, warping head.',
        '<b>Capstan</b>: vertical-axis warping head for lines.',
        'Cranes use similar drives and brakes – see the ' + A('craneguide.html', 'Cranes guide') + '.']) +
      H('Control stands & emergency stop') + L([
        'Local control stands with spring-return levers or joysticks (dead-man principle), speed / direction selection, brake and clutch indications.',
        '<b>Emergency stop</b> at each control position – test it regularly and confirm what it actually does (stops pump / motor, applies brake) per the maker’s description.',
        'Interlocks typically prevent starting in high speed, and may block operation with clutch not fully engaged – per maker.']) +
      H('OCIMF MEG4 – general principles') + L([
        'OCIMF <b>Mooring Equipment Guidelines, 4th edition (MEG4)</b> covers the design, operation, inspection and maintenance of mooring equipment and lines.',
        'MEG4 bases the mooring system on the <b>Ship Design Minimum Breaking Load (SDMBL)</b> of the mooring lines; winch brakes, fittings and lines are matched to it.',
        'The winch <b>brake should render (slip) before the line breaks</b>, protecting the line, the ship’s structure and people – brake capacity is therefore tested and recorded.',
        'MEG4 stresses <b>snap-back</b> danger: the whole mooring area can be a danger zone; keep clear of lines under tension.',
        'Specific ratios and test intervals: use MEG4 itself, the vessel’s Mooring System Management Plan and the maker – this guide does not quote them.']) + NOTE
    ],
    ['brakes', '🛑', 'Brakes, tension control & protection', () =>
      H('Brakes') + TB(['Brake', 'How it works', 'Points for the ETO'], [
        ['Band brake (drum / gypsy)', 'Steel band with lining tightened around the drum by screw spindle (manual) or hydraulic / pneumatic cylinder', 'Main holding brake when moored or at anchor; holding capacity depends on lining condition, tightening and drum surface – tested per MEG4 / maker'],
        ['Disc brake', 'Calipers clamp a disc; spring-applied, released by hydraulic or electromagnetic force', 'Common on motors and VFD winches; air gap and lining wear checks per maker'],
        ['Fail-safe (spring-applied) brake', 'Springs apply the brake; power (electric or hydraulic) releases it – loss of power applies the brake', 'Brake release coil supply / rectifier, release feedback switches; never defeat the fail-safe principle']]) +
      H('Render / recover and auto-tension') + L([
        '<b>Auto-tension (self-tensioning)</b> winches hold the line within a set tension band: if tension rises the winch pays out (renders); if it falls the winch heaves in (recovers).',
        'Achieved by hydraulic pressure control or VFD torque control; tension may be measured by load cells or derived from pressure / torque.',
        'Normal practice is to moor on the <b>brake</b>, not on auto-tension, unless the terminal or company procedure says otherwise – <i>common practice – confirm with maker / company procedure</i>; MEG4 discusses the limits of self-tensioning winches.']) +
      H('Overload and other protection') + L([
        'Motor protection: thermal overload, winding thermistors, short-circuit protection – see ' + A('motor.html', 'Motors') + '.',
        'Hydraulic protection: relief valves limit pressure and therefore pull; pressure settings are maker / class values – never raise them.',
        'VFD protection: torque limit, over-speed, encoder loss, brake-feedback fault.',
        'Limit switches (e.g. slack line, drum full / empty, anchor housed) per maker.',
        'Brake holding test and relief settings are recorded – keep the records with the mooring documentation.']) + NOTE
    ],
    ['hyd', '🛢️', 'Hydraulic systems', () =>
      H('Hydraulic power unit (HPU)') + TB(['Component', 'Purpose', 'Points for the ETO'], [
        ['Pumps', 'Gear, vane or piston pumps (fixed or variable displacement) driven by electric motors', 'Motor starters, run / fault feedback, standby pump changeover'],
        ['Tank (reservoir)', 'Holds oil, lets air and dirt settle, dissipates heat', 'Level switches / transmitters, temperature sensor, heater'],
        ['Filters', 'Remove particles (suction, pressure, return filters)', 'Differential-pressure clogging indicators / switches – alarm means change element'],
        ['Coolers', 'Oil-to-water or oil-to-air coolers keep oil temperature in range', 'Fan motors, temperature control, cooling-water flow'],
        ['Accumulators', 'Store pressurised oil (gas pre-charged) for peak flow, emergency operation or pulsation damping', 'STORED ENERGY: system stays pressurised after the pump stops – discharge per maker before opening']]) +
      `<p><b>⚠️ Stored energy.</b> Accumulators, suspended loads and trapped pressure in cylinders keep the system live after the motors are isolated. Electrical isolation alone is <b>not</b> sufficient: release or block the hydraulic energy and confirm zero pressure on the gauge per the maker’s procedure before breaking any connection. Pressurised oil jets can penetrate skin.</p>` +
      H('Valves') + TB(['Valve', 'Function', 'Electrical interface'], [
        ['Directional control valve', 'Routes flow: on / off and direction (e.g. port / starboard, heave / lower)', 'On / off solenoids (DC or AC), often with manual override pins'],
        ['Proportional valve', 'Flow or pressure proportional to an electrical signal', 'Proportional solenoid driven by a proportional amplifier (current-controlled, often with dither)'],
        ['Servo valve', 'High-accuracy flow control in closed loop', 'Torque motor with low current input; needs very clean oil'],
        ['Relief valve', 'Limits maximum system pressure', 'Usually mechanical; some are pilot-operated with solenoid unloading'],
        ['Check / counterbalance valves', 'Hold loads and prevent free fall', 'Mechanical; affect how the system behaves on loss of power']]) +
      `<p>Valve actuation and remote valve control systems: see ${A('valves.html', 'Remote Control Valves guide')}.</p>` +
      H('Sensors and electrical interfaces') + L([
        '<b>Pressure</b> switches and transmitters (often 4–20 mA), <b>level</b> switches, <b>temperature</b> sensors, filter <b>differential pressure</b> switches, position feedback (rudder, cylinder, valve spool).',
        '<b>4–20 mA</b> feedback: a reading at or near 0 mA usually means an open loop (broken wire, failed transmitter), not zero pressure – check the loop before trusting the value.',
        '<b>Proportional amplifiers</b>: set min / max current, ramps and dither per maker; record settings before replacement.',
        'Solenoid coils: check coil resistance, supply voltage at the connector, and the suppression diode / LED connector.']) +
      H('Oil cleanliness – ISO 4406') + L([
        'ISO 4406 expresses solid contamination as a <b>code</b> of three scale numbers for particles <b>≥4 µm(c), ≥6 µm(c) and ≥14 µm(c)</b> per millilitre, written e.g. “18/16/13”.',
        'Each scale number covers a range of particle counts; a step of one scale number corresponds roughly to a doubling of the count – so a lower code means cleaner oil.',
        'The <b>target code</b> depends on the most sensitive component (servo and proportional valves need cleaner oil than simple gear pumps) – take it from the maker.',
        'SOLAS II-1/29 requires arrangements to maintain the cleanliness of steering gear hydraulic fluid.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'Windlass and winch drives: pole-changing contactor logic, VFD fault codes, brake release circuits, emergency stops.',
        'Hydraulic stored-energy hazards and safe isolation; never adjust relief valves or bypass interlocks.',
        'Solenoid, proportional amplifier and 4–20 mA loop fault finding.',
        'Oil cleanliness: what an ISO 4406 code on an oil analysis report means and the maker’s target.',
        'Where the maker’s manuals, MEG4-based mooring documentation and test records are kept.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & testing', () =>
      TB(['Interval', 'Task'], [
        ['Before mooring / anchoring operations – common practice, confirm with maker / company procedure', 'Test emergency stops and controls of windlass / winches; check brakes, HPU level and alarms'],
        ['Periodically per PMS / maker – common practice', 'Insulation resistance of windlass and winch motors; terminal tightness; starter and contactor inspection; brake air gap and lining checks'],
        ['Periodically per MEG4 / maker / Mooring System Management Plan', 'Winch brake holding capacity test and record'],
        ['Periodically per PMS / maker – common practice', 'Hydraulic oil sample analysis (ISO 4406 code, water, condition); filter element change on clogging alarm or by hours'],
        ['Periodically per maker – common practice', 'Accumulator pre-charge check (only with the hydraulic side safely depressurised)']]) +
      L([
        'Record as-found and as-left values; keep brake holding test records and relief settings with the mooring documentation.',
        'Use the maker’s procedures for any adjustment of proportional amplifiers, brakes or relief settings.']) + NOTE
    ],
    ['trouble', '🧰', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely causes', 'Checks / actions'], [
        ['Windlass / winch will not start', 'Emergency stop pressed, interlock (clutch, high speed), thermistor trip, control supply', 'Reset E-stops, check interlocks and thermistor relay, control fuses'],
        ['Brake does not release or drags', 'Brake coil / rectifier fault, low release pressure, worn lining, air gap', 'Measure coil voltage and resistance; check release pressure; inspect lining and gap'],
        ['Valve solenoid does not operate', 'No supply, coil open or shorted, connector fault, spool stuck', 'Measure voltage at connector and coil resistance; test manual override per maker'],
        ['4–20 mA pressure signal reads zero or off-scale', 'Open loop, transmitter fault, loop supply lost, wrong scaling', 'Measure loop current; check supply and wiring; compare with local gauge']]) +
      L([
        'Never bypass interlocks, emergency stops or brake fail-safe functions to “keep it running”; report to the chief engineer.',
        'For hydraulic work, isolate electrically <b>and</b> release stored hydraulic energy first.']) + NOTE
    ],
    ['refs', '📚', 'References', () =>
      TB(['Document', 'What this guide uses it for'], [
        ['ISO 4406 – Hydraulic fluid power: method for coding the level of contamination by solid particles', 'Three-number cleanliness code at ≥4 / ≥6 / ≥14 µm(c)'],
        ['OCIMF – Mooring Equipment Guidelines, 4th edition (MEG4)', 'General principles: SDMBL, brake rendering, snap-back, brake testing, self-tensioning winches']]) +
      `<p>Class rules (of the vessel’s classification society) and the maker’s manuals give the detailed design, setting and test requirements for each vessel.</p>` + NOTE
    ]
  ];
  ETO.page({
    title: 'Deck Machinery & Hydraulics (Guide)', icon: '⚓', accent: '#0f766e',
    subtitle: 'What the ETO should know about windlasses, mooring winches and hydraulics – drives, brakes, tension control, protection, hydraulic power units, valves, oil cleanliness, maintenance and troubleshooting.',
    refs: ['OCIMF MEG4', 'ISO 4406'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
