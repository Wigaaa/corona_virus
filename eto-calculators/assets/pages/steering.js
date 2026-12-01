(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const NOTE = '<p>General guidance only. SOLAS, the flag Administration, class rules, the approved drawings, the maker’s manuals and the company SMS always govern. Items labelled “common practice” must be confirmed with the maker / company procedure.</p>';

  const S = [
    ['overview', '⚓', 'Overview', () =>
      `<p>The <b>steering gear</b> turns the rudder on command from the bridge. It is an essential service: SOLAS Chapter II-1 Regulations 29 and 30 set its design, power supply, control and alarm requirements, and SOLAS Chapter V Regulation 26 requires checks, tests and drills in service. <b>Deck machinery</b> – anchor windlass, mooring winches and capstans – handles anchors and mooring lines; most of it is electric, electro-hydraulic or VFD-driven, and much of it depends on hydraulic power units.</p>` +
      H('Where the ETO is involved') + TB(['System', 'Typical electrical / control content'], [
        ['Steering gear', 'Two supply circuits from the switchboard, motor starters, overload and phase-failure alarms, control system changeover, solenoid valves, rudder angle feedback and indicators, autopilot interface'],
        ['Windlass and mooring winches', 'Pole-changing or VFD motors, electro-hydraulic pumps, brakes, limit switches, control stands, emergency stops, tension monitoring'],
        ['Hydraulic power units', 'Pump motors, solenoid and proportional valves, pressure / level / temperature sensors, filter clogging switches, 4–20 mA transmitters']]) +
      H('Key ideas') + L([
        'The steering gear must keep working after a <b>single failure</b> – hence duplicated power units, duplicated supply circuits and independent control systems (SOLAS II-1/29 and /30).',
        'Steering alarms must reach the <b>bridge</b> and the <b>machinery control position</b> – never disable or bypass them.',
        'Deck machinery stores large amounts of energy (line tension, suspended anchor and chain, pressurised hydraulics) – isolate and release stored energy before work.']) +
      `<p>Related pages: ${A('valves.html', 'Remote Control Valves guide')}, ${A('pumps.html', 'Pumps guide')}, ${A('craneguide.html', 'Cranes guide')} and ${A('motor.html', 'Motors')}.</p>` + NOTE
    ],
    ['types', '🔧', 'Steering gear types & power units', () =>
      TB(['Type', 'How it works', 'Points for the ETO'], [
        ['Electro-hydraulic ram (2 or 4 rams)', 'Hydraulic cylinders (rams) push on the tiller via a crosshead / Rapson slide; pump flow direction or a directional valve sets the rudder movement', 'Pump motors and starters, directional / bypass solenoid valves, isolation valves for single-failure isolation, rudder feedback unit'],
        ['Rotary vane', 'Vanes on a rotor fixed to the rudder stock rotate inside a stator housing; oil pressure between vanes and stator turns the stock directly', 'Compact; same electrical scope – pump motors, valve solenoids, feedback; leakage across vanes affects performance'],
        ['Electric (all-electric)', 'Electric motor drives the rudder mechanically', 'Mostly small craft; motor drive and limit switches'],
        ['Power unit types', 'Constant-delivery pump with directional solenoid valves, or variable-delivery pump (e.g. tilting swash plate) controlled by a servo / torque motor or floating lever', 'Know which design is fitted – it decides what “follow-up” acts on: valve solenoids or the pump stroke control']]) +
      H('Power units and redundancy') + L([
        'A <b>power unit</b> is the electric motor plus its pump (SOLAS II-1/29 uses the terms power unit and power actuating system).',
        'SOLAS II-1/29 allows the auxiliary steering gear to be omitted where the main steering gear has <b>two or more identical power units</b> arranged so that a single failure in piping or in one power unit can be isolated and steering maintained or speedily regained.',
        'Tankers, chemical tankers and gas carriers of 10,000 GT and upwards and every other ship of 70,000 GT and upwards must have a main steering gear with two or more identical power units (SOLAS II-1/29).',
        'Many gears have an automatic <b>isolation / hydraulic-lock</b> system that separates the two hydraulic circuits on low oil level – its level switches and solenoid valves are part of the ETO’s scope.',
        'Motor and starter calculations: see ' + A('motor.html', 'Motors') + '. Pump principles: see ' + A('pumps.html', 'Pumps guide') + '.']) + NOTE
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
        'Class rules add detail (e.g. hydraulic design, testing, type approval) – check the vessel’s class notation and rules.']) + NOTE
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
        ['Hydraulic lock, filter clogged, oil temperature high, off-heading, feedback failure', 'Class rules / maker – depends on design']]) + NOTE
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
    ['deck', '🪢', 'Winches, windlass & mooring winches', () =>
      H('Drives') + TB(['Drive', 'How it works', 'Points for the ETO'], [
        ['Electric, pole-changing motor', 'Squirrel-cage motor with two or three speed windings / pole combinations, switched by contactors; electro-mechanical brake on the motor', 'Contactor sequencing and interlocks between speeds, winding thermistors, brake release coil and rectifier, step-down of speeds'],
        ['Electric, VFD (frequency converter)', 'Variable speed with controlled torque; holding at zero speed and regenerative lowering possible', 'Braking resistor or regenerative unit, brake control from the drive, encoder feedback, drive fault codes; see the Motors page'],
        ['Electro-hydraulic', 'Electric motor drives a hydraulic pump (central HPU or local pack); hydraulic motors drive the drums / gypsy', 'Pump motor starter, valve solenoids or proportional valves, pressure and level switches; HPU tab of this page'],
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
        'The steering gear <b>supply arrangement</b>: which two circuits feed it, which one passes through the emergency switchboard, and where the alternative power supply comes from (SOLAS II-1/29 and /30).',
        'Which alarms are required (power unit power failure, control power failure, overload, phase failure, low level) and where they appear – bridge and machinery control position.',
        'Why steering motors have an overload <b>alarm</b> rather than a normal overload trip, and how the starter is protected.',
        'The changeover block diagram and how to change steering system, power unit and mode (autopilot / FU / NFU) – and how to steer from the steering gear compartment.',
        'The SOLAS V/26 pre-departure test list, the 3-monthly emergency steering drill and the record-keeping.',
        'Rudder feedback units and indicator calibration – indicators must match the actual rudder angle.',
        'Windlass and winch drives: pole-changing contactor logic, VFD fault codes, brake release circuits, emergency stops.',
        'Hydraulic stored-energy hazards and safe isolation; never adjust relief valves or bypass interlocks.',
        'Solenoid, proportional amplifier and 4–20 mA loop fault finding.',
        'Oil cleanliness: what an ISO 4406 code on an oil analysis report means and the maker’s target.',
        'Where the maker’s manuals, MEG4-based mooring documentation and test records are kept.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & testing', () =>
      TB(['Interval', 'Task'], [
        ['Within 12 h before departure (SOLAS V/26)', 'Steering gear checks and tests per the SOLAS V/26 list: main and auxiliary gear, remote controls, bridge steering positions, emergency power supply, rudder indicators, power failure alarms, automatic isolating arrangements, full rudder movement, visual inspection, communications'],
        ['At least weekly where pre-departure tests are waived for short voyages (SOLAS V/26)', 'Same checks and tests'],
        ['At least every three months (SOLAS V/26)', 'Emergency steering drill: direct control in the steering gear compartment, communications with the bridge, alternative power supply where applicable; record it'],
        ['Daily / each watch – common practice, confirm with maker / company procedure', 'Steering gear compartment round: oil level, leaks, unusual noise, alarm panel, running indications'],
        ['Before mooring / anchoring operations – common practice, confirm with maker / company procedure', 'Test emergency stops and controls of windlass / winches; check brakes, HPU level and alarms'],
        ['Periodically per PMS / maker – common practice', 'Insulation resistance of steering, windlass and winch motors; terminal tightness; starter and contactor inspection; brake air gap and lining checks'],
        ['Periodically per MEG4 / maker / Mooring System Management Plan', 'Winch brake holding capacity test and record'],
        ['Periodically per PMS / maker – common practice', 'Hydraulic oil sample analysis (ISO 4406 code, water, condition); filter element change on clogging alarm or by hours'],
        ['Periodically per maker – common practice', 'Accumulator pre-charge check (only with the hydraulic side safely depressurised)'],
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
        ['Rudder indicator disagrees with actual rudder', 'Transmitter zero / span, wiring, indicator fault', 'Compare with mechanical scale; calibrate per maker; check independent indicator circuit'],
        ['Windlass / winch will not start', 'Emergency stop pressed, interlock (clutch, high speed), thermistor trip, control supply', 'Reset E-stops, check interlocks and thermistor relay, control fuses'],
        ['Brake does not release or drags', 'Brake coil / rectifier fault, low release pressure, worn lining, air gap', 'Measure coil voltage and resistance; check release pressure; inspect lining and gap'],
        ['Valve solenoid does not operate', 'No supply, coil open or shorted, connector fault, spool stuck', 'Measure voltage at connector and coil resistance; test manual override per maker'],
        ['4–20 mA pressure signal reads zero or off-scale', 'Open loop, transmitter fault, loop supply lost, wrong scaling', 'Measure loop current; check supply and wiring; compare with local gauge']]) +
      L([
        'Never bypass steering alarms or interlocks to “keep it running”; report to the chief engineer and bridge.',
        'For hydraulic work, isolate electrically <b>and</b> release stored hydraulic energy first.']) + NOTE
    ],
    ['refs', '📚', 'References', () =>
      TB(['Document', 'What this guide uses it for'], [
        ['SOLAS Chapter II-1, Regulation 29 – Steering gear', 'Main and auxiliary steering gear capabilities (35°–35°, 35°–30° in 28 s; 15°–15° in 60 s), power units, controls, alarms, rudder indication, hydraulic requirements, alternative power supply (45 s, 30 / 10 min)'],
        ['SOLAS Chapter II-1, Regulation 30 – Additional requirements for electric and electrohydraulic steering gear', 'Running indication, two exclusive supply circuits, short-circuit protection, overload alarm, twice full-load current, phase-failure alarm'],
        ['SOLAS Chapter V, Regulations 24, 25 and 26 – Use of heading control, operation of steering gear, steering gear testing and drills', 'Manual changeover, more than one power unit in caution areas, 12 h pre-departure tests, test list, 3-monthly emergency steering drills, records'],
        ['ISO 4406 – Hydraulic fluid power: method for coding the level of contamination by solid particles', 'Three-number cleanliness code at ≥4 / ≥6 / ≥14 µm(c)'],
        ['OCIMF – Mooring Equipment Guidelines, 4th edition (MEG4)', 'General principles: SDMBL, brake rendering, snap-back, brake testing, self-tensioning winches']]) +
      `<p>Class rules (of the vessel’s classification society) and the maker’s manuals give the detailed design, setting and test requirements for each vessel.</p>` + NOTE
    ]
  ];
  ETO.page({
    title: 'Steering Gear & Deck Machinery (Guide)', icon: '⚓', accent: '#0f766e',
    subtitle: 'What the ETO should know about steering gear, windlasses, mooring winches and hydraulics – SOLAS II-1/29–30 requirements, steering control and alarms, SOLAS V/26 tests and drills, drives, brakes, tension control, hydraulic power units, oil cleanliness, maintenance and troubleshooting.',
    refs: ['SOLAS II-1/29', 'SOLAS II-1/30', 'SOLAS V/24–26', 'ISO 4406', 'OCIMF MEG4'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
