(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const NOTE = '<p>General guidance only. SOLAS, the flag Administration, class rules, the approved drawings, the maker’s manuals and the company SMS always govern. Items labelled “common practice” must be confirmed with the maker / company procedure.</p>';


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
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'The steering gear <b>supply arrangement</b>: which two circuits feed it, which one passes through the emergency switchboard, and where the alternative power supply comes from (SOLAS II-1/29 and /30).',
        'Which alarms are required (power unit power failure, control power failure, overload, phase failure, low level) and where they appear – bridge and machinery control position.',
        'Why steering motors have an overload <b>alarm</b> rather than a normal overload trip, and how the starter is protected.',
        'The changeover block diagram and how to change steering system, power unit and mode (autopilot / FU / NFU) – and how to steer from the steering gear compartment.',
        'The SOLAS V/26 pre-departure test list, the 3-monthly emergency steering drill and the record-keeping.',
        'Rudder feedback units and indicator calibration – indicators must match the actual rudder angle.']) + NOTE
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
