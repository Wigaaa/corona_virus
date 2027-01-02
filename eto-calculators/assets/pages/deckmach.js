(function () {
  const { heading: H, stepList: L, table: TB, pageLink: A } = ETO.ui;
  const NOTE = '<p>General guidance only. SOLAS, the flag Administration, class rules, the approved drawings, the maker’s manuals and the company SMS always govern. Items labelled “common practice” must be confirmed with the maker / company procedure.</p>';


  const NF1 = () => { const D = ETO.D; return ETO.fig({ id: 'dwn', title: 'Electric mooring winch – drive train, brakes and controls (typical)', w: 860, h: 380, minw: 680,
  svg: D.box(160, 30, 170, 50, 'Starter / VFD', 'pole-changing or VFD', 'st') + D.w('220,80 220,154') + D.t(228, 120, 'power', 'bs', 'start') +
    D.box(30, 154, 110, 50, 'Motor brake', 'spring-applied', 'mb', '', 'alt') + D.w('140,179 160,179') +
    D.box(160, 154, 120, 50, 'Motor', 'thermistors', 'mot') + D.w('280,179 310,179') +
    D.box(310, 154, 110, 50, 'Gearbox', '', 'gb') + D.w('420,179 450,179') +
    D.box(450, 160, 80, 38, 'Clutch', '', 'cl') + D.w('530,179 560,179') +
    D.hs('dr', `<rect class="blk" x="560" y="134" width="140" height="90" rx="6"/><path d="M570 150H690M570 165H690M570 180H690M570 195H690M570 210H690" stroke="var(--mut)" stroke-width="1.2"/>`) + D.t(630, 246, 'drum', 'lb') +
    D.hs('bb', `<path d="M556 128H704M556 230H704" stroke="#d97706" stroke-width="6" stroke-linecap="round"/><path class="w" d="M704 128V100"/><circle class="sym" cx="704" cy="92" r="9"/>`) + D.t(716, 96, 'band brake', 'lb', 'start') + D.t(716, 112, 'spindle or cylinder', 'bs', 'start') +
    D.hs('ln', `<path d="M700 200H840" fill="none" stroke="var(--ink-2)" stroke-width="3" stroke-dasharray="10 4"/>`) + D.t(840, 190, 'mooring line', 'lb', 'end') +
    D.box(40, 290, 170, 50, 'Control stand', 'dead-man lever · E-stop', 'cs') + D.pa('125,290 125,252 295,252 295,81', 'dash') +
    D.box(560, 290, 160, 50, 'Limit switches', 'slack line · drum full', 'ls') + D.w('680,230 680,290', '', 'dsh') + D.pa('560,315 211,315', 'dash') +
    D.t(20, 370, 'The brake should render (slip) before the line breaks – brake capacity is tested and recorded (OCIMF MEG4).', 'bs', 'start'),
  keys: {
    st: ['Starter / VFD', 'Pole-changing: contactor sequencing and interlocks between speeds. VFD: controlled torque, holding at zero speed, regenerative lowering (braking resistor or regenerative unit), brake control from the drive.'],
    mb: ['Motor brake', 'Fail-safe: springs apply it, power releases it. Check the release coil supply / rectifier, release feedback, air gap and lining wear.'],
    mot: ['Motor', 'Squirrel-cage motor with winding thermistors; thermal overload and short-circuit protection.'],
    gb: ['Gearbox', 'Reduces motor speed to drum speed.'],
    cl: ['Clutch', 'Disengages the drum from the drive. Interlocks may block operation with the clutch not fully engaged – per maker.'],
    dr: ['Drum', 'Storage or split drum for the line.'],
    bb: ['Band brake', 'Main holding brake when moored: steel band with lining tightened by a screw spindle or a hydraulic / pneumatic cylinder. Holding capacity depends on lining, tightening and drum surface – tested per MEG4 / maker.'],
    ln: ['Mooring line', 'Snap-back danger: the whole mooring area can be a danger zone. Lines, brakes and fittings are matched to the Ship Design Minimum Breaking Load (SDMBL).'],
    cs: ['Control stand', 'Spring-return levers or joysticks (dead-man principle), speed / direction selection, brake and clutch indication. E-stop at each control position – test it and confirm what it actually does.'],
    ls: ['Limit switches', 'E.g. slack line, drum full / empty, anchor housed – per maker.'] } }); };
  const NF2 = () => { const D = ETO.D; const band = (x1, x2, k) => `<g data-v="${k}"><rect x="${x1}" y="40" width="${x2 - x1}" height="250" fill="color-mix(in srgb,#f59e0b 18%,transparent)"/></g>`;
return ETO.fig({ id: 'dat', title: 'Auto-tension winch – render and recover (qualitative)', w: 860, h: 340, minw: 680,
  svg: band(80, 237, 'b1') + band(237, 348, 'b2') + band(497, 604, 'b3') +
    `<path class="ax" d="M80 30V290H840"/>` + D.t(70, 40, 'line tension', 'lb', 'end') + D.t(840, 312, 'time →', 'lb', 'end') +
    D.hs('bd', `<rect x="80" y="130" width="760" height="70" fill="color-mix(in srgb,#16a34a 12%,transparent)"/><path d="M80 130H840M80 200H840" stroke="#16a34a" stroke-width="1.4" stroke-dasharray="6 4"/>`) + D.t(836, 124, 'upper set', 'bs', 'end') + D.t(836, 216, 'lower set', 'bs', 'end') +
    D.hs('tn', `<polyline class="crv hitp" points="80,168 200,160 260,112 300,100 380,150 460,170 520,218 560,234 640,172 840,165"/><polyline class="crv" points="80,168 200,160 260,112 300,100 380,150 460,170 520,218 560,234 640,172 840,165" stroke="#2563eb"/>`) +
    `<g data-v="b2">` + D.t(292, 84, 'pays out (renders)', 'lb') + `</g><g data-v="b3">` + D.t(550, 260, 'heaves in (recovers)', 'lb') + `</g>`,
  steps: [
    { t: 'In the band', d: 'Tension stays between the lower and upper set values: the winch holds.', show: ['b1'] },
    { t: 'Tension rises – render', d: 'If tension rises above the band, the winch pays out (renders) until it is back in the band.', show: ['b2'] },
    { t: 'Tension falls – recover', d: 'If tension falls below the band, the winch heaves in (recovers).', show: ['b3'] },
    { t: 'Normal practice', d: 'Done by hydraulic pressure control or VFD torque control; tension from load cells or derived from pressure / torque. Normal practice is to moor on the brake, not on auto-tension, unless the terminal or company procedure says otherwise – confirm with the maker / company procedure (MEG4 discusses the limits of self-tensioning winches).', show: [] }],
  keys: {
    bd: ['Tension band', 'Set by the lower and upper set values of the auto-tension control.'],
    tn: ['Line tension', 'Qualitative curve – the winch reacts when it leaves the band.'] } }); };
  const NF3 = () => { const D = ETO.D; const fa = (pts) => D.pa(pts, '');
return ETO.fig({ id: 'dhp', title: 'Hydraulic power unit – circuit and stored energy (simplified)', w: 860, h: 400, minw: 680,
  svg: D.mot(80, 60, '', 'em') + D.t(104, 64, 'electric motor', 'lb', 'start') + D.w('80,76 80,150') +
    D.hs('pu', `<circle class="sym" cx="80" cy="170" r="20"/><path d="M80 154l10 18H70z" fill="var(--accent)"/>`) + D.t(108, 196, 'pump', 'lb', 'start') +
    D.w('80,190 80,220') + D.box(30, 220, 100, 30, 'suction filter', '', 'sf') + D.w('80,250 80,282') +
    D.box(20, 282, 200, 70, 'Tank', 'level · temperature · heater', 'tk', '', 'alt') +
    D.w('100,170 175,170') + fa('125,170 145,170') + D.box(175, 155, 100, 30, 'pressure filter', '', 'pf') + D.w('275,170 480,170') +
    D.dot(300, 170) + D.w('300,170 300,250') + D.box(280, 250, 40, 30, 'RV', '', 'rv') + D.w('300,280 300,292 220,292') +
    D.dot(380, 170) + D.w('380,170 380,158') + D.w('380,142 380,110') + D.hs('acc', `<rect x="366" y="40" width="28" height="70" rx="14" fill="color-mix(in srgb,#dc2626 14%,var(--card))" stroke="#dc2626" stroke-width="2"/><path d="M366 70H394" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="3 3"/>`) + D.t(402, 62, 'accumulator', 'lb', 'start') + D.t(402, 78, 'STORED ENERGY', 'warn', 'start') +
    D.hs('iv', `<path class="sym" d="M372 142H388L372 158H388Z"/>`) + D.t(394, 156, 'isolation', 'bs', 'start') +
    D.dot(380, 126) + D.w('380,126 348,126') + D.hs('dv', `<path class="sym" d="M348 118V134L332 118V134Z"/>`) + D.t(340, 112, 'dump', 'bs') + D.w('332,126 318,126') + D.pa('318,126 300,126', '') + D.t(296, 130, 'to tank', 'bs', 'end') +
    D.dot(450, 170) + D.w('450,170 450,150') + D.hs('pt', `<circle class="sym" cx="450" cy="138" r="12"/>`) + D.t(450, 142, 'PT', 'bs') + D.t(468, 140, '4–20 mA', 'bs', 'start') +
    D.box(480, 140, 130, 60, 'Directional valve', 'solenoids', 'dcv') +
    D.w('610,160 650,160') + D.box(650, 145, 70, 30, 'CBV', '', 'cbv', '', 'alt') + D.w('720,160 754,160') + D.w('610,186 754,186') +
    D.hs('hm', `<circle class="sym" cx="780" cy="173" r="26"/>`) + D.t(780, 178, 'M', 'sy') + D.t(780, 222, 'hydraulic motor', 'lb') + D.t(780, 238, '(winch drum)', 'bs') +
    D.w('545,200 545,320 510,320') + fa('545,240 545,270') + D.box(420, 305, 90, 30, 'return filter', '', 'rf') + D.w('420,320 400,320') + D.box(330, 305, 70, 30, 'cooler', '', 'co') + D.w('330,320 220,320') +
    D.t(240, 380, 'Motor isolated ≠ zero energy: release / block hydraulic energy and confirm zero pressure on the gauge first.', 'bs', 'start'),
  keys: {
    em: ['Electric motor', 'Starter, run / fault feedback, standby pump changeover.'],
    pu: ['Pump', 'Gear, vane or piston pump, fixed or variable displacement.'],
    sf: ['Suction filter', 'Filters remove particles; differential-pressure clogging indicators / switches – an alarm means change the element.'],
    tk: ['Tank (reservoir)', 'Holds oil, lets air and dirt settle, dissipates heat. Level switches / transmitters, temperature sensor, heater.'],
    pf: ['Pressure filter', 'Protects valves downstream; clogging indicator.'],
    rv: ['Relief valve', 'Limits maximum system pressure – and therefore pull. Settings are maker / class values – never raise them.'],
    acc: ['Accumulator', 'Gas pre-charged store of pressurised oil. STORED ENERGY: the system stays pressurised after the pump stops – discharge per maker before opening.'],
    iv: ['Accumulator isolation valve', 'Closes the accumulator off from the system.'],
    dv: ['Accumulator dump / bleed valve', 'Discharges the accumulator oil to tank – open it per maker and confirm zero pressure on the gauge before work.'],
    pt: ['Pressure transmitter', 'Often 4–20 mA: a reading at or near 0 mA usually means an open loop, not zero pressure – check the loop first.'],
    dcv: ['Directional control valve', 'Routes flow (on / off and direction) with on / off solenoids; often manual override pins. Check coil resistance, voltage at the connector and the suppression diode / LED connector.'],
    cbv: ['Counterbalance valve', 'Holds the load and prevents free fall; affects how the system behaves on loss of power.'],
    hm: ['Hydraulic motor', 'Drives the drum / gypsy.'],
    rf: ['Return filter', 'Cleans the oil returning to the tank. Oil cleanliness per ISO 4406 – target code from the maker.'],
    co: ['Cooler', 'Oil-to-water or oil-to-air; fan motors, temperature control, cooling-water flow.'] } }); };
  const S = [
    ['overview', '⚓', 'Overview', () =>
      `<p><b>Deck machinery</b> – anchor windlass, mooring winches and capstans – handles anchors and mooring lines. Most of it is electric, electro-hydraulic or VFD-driven, and much of it depends on hydraulic power units (HPUs).</p>` +
      H('Where the ETO is involved') + TB(['System', 'Typical electrical / control content'], [
        ['Windlass and mooring winches', 'Pole-changing or VFD motors, electro-hydraulic pumps, brakes, limit switches, control stands, emergency stops, tension monitoring'],
        ['Hydraulic power units', 'Pump motors, solenoid and proportional valves, pressure / level / temperature sensors, filter clogging switches, 4–20 mA transmitters']]) +
      H('Key ideas') + L([
        'Deck machinery stores large amounts of energy (line tension, suspended anchor and chain, pressurised hydraulics) – isolate and release stored energy before work.',
        'Winch brakes are designed to render (slip) before the line breaks – OCIMF MEG4.']) +
      `<p>Related pages: ${A('steering.html', 'Steering Gear')}, ${A('valves.html', 'Remote Control Valve Systems')}, ${A('pumps.html', 'Pumps')}, ${A('craneguide.html', 'Cranes')} and ${A('motor.html', 'Motors')}.</p>` + NOTE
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
        'Cranes use similar drives and brakes – see the ' + A('craneguide.html', 'Cranes') + ' guide.']) +
      H('Control stands & emergency stop') + L([
        'Local control stands with spring-return levers or joysticks (dead-man principle), speed / direction selection, brake and clutch indications.',
        '<b>Emergency stop</b> at each control position – test it regularly and confirm what it actually does (stops pump / motor, applies brake) per the maker’s description.',
        'Interlocks typically prevent starting in high speed, and may block operation with clutch not fully engaged – per maker.']) +
      NF1() + `<p>🧊 See one in 3D, cut open, opening and closing: ${A('brake3d.html', 'Motor Brake 3D Model')}.</p>` + H('OCIMF MEG4 – general principles') + L([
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
      NF2() + H('Overload and other protection') + L([
        'Motor protection: thermal overload, winding thermistors, short-circuit protection – see ' + A('motor.html', 'Motors') + '.',
        'Hydraulic protection: relief valves limit pressure and therefore pull; pressure settings are maker / class values – never raise them.',
        'VFD protection: torque limit, over-speed, encoder loss, brake-feedback fault.',
        'Limit switches (e.g. slack line, drum full / empty, anchor housed) per maker.',
        'Brake holding test and relief settings are recorded – keep the records with the mooring documentation.']) + NOTE
    ],
    ['hyd', '🛢️', 'Hydraulic systems', () =>
      `<p>🧊 A hydraulic cylinder cut open, with seals, soft stop and built-in position sensor: ${A('hydcyl3d.html', 'Hydraulic Cylinder 3D Model')}.</p>` +
      `<p>🧊 See a proportional valve in 3D, cut open, with spool, solenoids and electronics: ${A('propvalve3d.html', 'Proportional Valve 3D Model')}. Hatch covers: ${A('hatchhold.html', 'Hatch Covers &amp; Cargo Hold Electrics')}.</p>` +
      H('Hydraulic power unit (HPU)') + TB(['Component', 'Purpose', 'Points for the ETO'], [
        ['Pumps', 'Gear, vane or piston pumps (fixed or variable displacement) driven by electric motors', 'Motor starters, run / fault feedback, standby pump changeover'],
        ['Tank (reservoir)', 'Holds oil, lets air and dirt settle, dissipates heat', 'Level switches / transmitters, temperature sensor, heater'],
        ['Filters', 'Remove particles (suction, pressure, return filters)', 'Differential-pressure clogging indicators / switches – alarm means change element'],
        ['Coolers', 'Oil-to-water or oil-to-air coolers keep oil temperature in range', 'Fan motors, temperature control, cooling-water flow'],
        ['Accumulators', 'Store pressurised oil (gas pre-charged) for peak flow, emergency operation or pulsation damping', 'STORED ENERGY: system stays pressurised after the pump stops – discharge per maker before opening']]) +
      `<p><b>⚠️ Stored energy.</b> Accumulators, suspended loads and trapped pressure in cylinders keep the system live after the motors are isolated. Electrical isolation alone is <b>not</b> sufficient: release or block the hydraulic energy and confirm zero pressure on the gauge per the maker’s procedure before breaking any connection. Pressurised oil jets can penetrate skin.</p>` +
      NF3() + `<p>🧊 See a pump of this kind in 3D, cut open, with cradle, pistons and solenoid control: ${A('hydpump3d.html', 'Hydraulic Piston Pump 3D Model')}.</p>` + H('Valves') + TB(['Valve', 'Function', 'Electrical interface'], [
        ['Directional control valve', 'Routes flow: on / off and direction (e.g. port / starboard, heave / lower)', 'On / off solenoids (DC or AC), often with manual override pins'],
        ['Proportional valve', 'Flow or pressure proportional to an electrical signal', 'Proportional solenoid driven by a proportional amplifier (current-controlled, often with dither)'],
        ['Servo valve', 'High-accuracy flow control in closed loop', 'Torque motor with low current input; needs very clean oil'],
        ['Relief valve', 'Limits maximum system pressure', 'Usually mechanical; some are pilot-operated with solenoid unloading'],
        ['Check / counterbalance valves', 'Hold loads and prevent free fall', 'Mechanical; affect how the system behaves on loss of power']]) +
      `<p>Valve actuation and remote valve control systems: see ${A('valves.html', 'Remote Control Valve Systems')}.</p>` +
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
