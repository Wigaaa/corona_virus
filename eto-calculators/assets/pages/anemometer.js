(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const NOTE = '<p>General guidance only. The flag State, the classification society, the applicable helideck and DP standards, the equipment type approval and the makers’ manuals always govern. Values labelled “common practice” must be confirmed with the maker / company procedure.</p>';

  const S = [
    ['overview', '🌬️', 'Overview', () =>
      `<p>An <b>anemometer</b> (wind sensor) measures wind speed and direction. On board it is mounted high on the mast and measures the <b>apparent (relative) wind</b> – the wind felt by the moving ship. <b>True wind</b> is then calculated using the ship’s heading and speed. The navigating officers, DP operators, helideck crew and crane operators use the information; the <b>ETO</b> normally looks after the sensor, its heater, cabling, power supply and the distribution of wind data.</p>` +
      H('What this page covers') + L([
        'Sensor types: mechanical <b>cup and vane</b> sensors and <b>ultrasonic</b> sensors with no moving parts.',
        '<b>Relative vs true wind</b> and why heading and speed inputs matter.',
        'Siting on the mast, heaters and icing.',
        'Outputs and users: bridge display, <b>DP</b>, <b>helideck</b>, <b>crane operations</b> and the <b>VDR</b>.']) +
      H('Carriage') + L([
        'SOLAS Chapter V Regulation 19 does not list a wind sensor among the carriage requirements; an anemometer is nevertheless fitted on most ships and may be required by class (e.g. DP notations), by helideck standards, or by the owner – check the ship’s documents.',
        'Where a suitable wind sensor is fitted, the VDR performance standard requires wind speed and direction to be recorded (IMO Resolution MSC.333(90)).']) +
      `<p>Related guides: ${A('gyro.html', 'Gyrocompass &amp; Heading Systems')}, ${A('speedlog.html', 'Speed Log')}, ${A('gnss.html', 'GNSS Receivers')}, ${A('vdr.html', 'VDR / S-VDR')}, ${A('dpsystem.html', 'DP System')}.</p>` + NOTE
    ],
    ['sensors', '🌀', 'Cup / vane & ultrasonic', () =>
      H('Mechanical: cups and vane') + L([
        'A <b>cup rotor</b> (or a propeller on combined units) turns at a rate proportional to wind speed; a pulse pick-up (magnetic or optical) converts rotation to a signal.',
        'A <b>wind vane</b> aligns itself with the wind; its angle is read by a potentiometer, synchro or optical encoder.',
        'Moving parts mean <b>bearings</b> wear, and salt, icing and bird damage can stop the rotor or vane.',
        'Older installations use analogue outputs (pulses, voltage, synchro) to a wind display unit, which converts to NMEA where needed.']) +
      H('Ultrasonic') + L([
        'Pairs of ultrasonic transducers send sound pulses to each other in both directions; the wind speeds the pulse up one way and slows it down the other. The <b>difference in transit times</b> gives the wind component along that path; two or more paths give speed and direction.',
        'No moving parts – no bearings to wear, starts at very low wind speed, little routine maintenance.',
        'Heavy rain, ice, snow or salt deposits on the transducers can disturb the measurement; many units have built-in heating and report a status / quality flag (per maker).',
        'Usually gives a digital output (NMEA / IEC 61162-1 or RS-485 with a maker protocol) directly.']) +
      H('Comparison') + TB(['Item', 'Cup and vane', 'Ultrasonic'], [
        ['Moving parts', 'Yes – rotor and vane bearings', 'None'],
        ['Main maintenance', 'Bearings, rotor / vane condition, slip rings or encoders', 'Keep transducers clean; check heater'],
        ['Icing', 'Rotor and vane can freeze; heated versions exist', 'Ice on transducers disturbs the paths; heated versions exist'],
        ['Output', 'Analogue or digital, often via a converter', 'Usually digital directly']]) + NOTE
    ],
    ['truewind', '🧭', 'Relative vs true wind', () =>
      `<p>The sensor on the mast measures <b>apparent (relative) wind</b>: the vector sum of the true wind and the “wind” caused by the ship’s own motion. To get <b>true wind</b> the system subtracts the ship’s own velocity – so it needs <b>heading</b> and <b>speed</b>.</p>` +
      H('Inputs needed for true wind') + TB(['Input', 'Usual source', 'Effect if wrong'], [
        ['Apparent wind speed and angle', 'Anemometer', 'All wind values wrong'],
        ['Heading', 'Gyrocompass / heading system', 'True wind direction rotated by the heading error'],
        ['Speed (and course if SOG is used)', 'Speed log (STW) or GNSS (SOG / COG)', 'True wind speed and direction wrong, worst at high ship speed'],
        ['Sensor alignment offset', 'Set-up value (vane / sensor zero relative to the bow)', 'Constant error in wind angle']]) +
      L([
        'Using <b>STW</b> gives wind relative to the water; using <b>SOG / COG</b> gives wind relative to the ground. The two differ by the current – check which speed the wind system is configured to use.',
        'The NMEA <b>MWV</b> sentence carries wind angle and speed with an <b>R</b> (relative) or <b>T</b> (true / theoretical) reference flag – each consumer must interpret the flag correctly.',
        'The NMEA <b>MWD</b> sentence carries wind direction (true and / or magnetic) and speed.',
        'If true wind is wrong but apparent wind is right, the fault is almost always in the heading or speed input – see ' + A('gyro.html', 'Gyrocompass &amp; Heading Systems') + ' and ' + A('speedlog.html', 'Speed Log') + '.',
        'Wind speed units (knots, m/s, km/h) are selected in the set-up – make sure every display and consumer uses the expected unit.']) + NOTE
    ],
    ['siting', '🗼', 'Siting, heaters & icing', () =>
      H('Siting on the mast') + L([
        'Mount as high as practicable, in <b>free air flow</b>, clear of masts, radar scanners, funnels and exhaust plumes that disturb or heat the air (common practice – confirm with maker / company procedure).',
        'Superstructure distorts the flow – some ships carry <b>two sensors</b> (e.g. port and starboard yardarms) and select the one on the windward side.',
        'Align the sensor zero to the ship’s fore-and-aft line during installation and enter any offset in the set-up; re-check after any work on the mast.',
        'Respect the <b>compass safe distance</b> marked on the sensor and display (IEC 60945) if near the magnetic compass.',
        'Plan safe access: working on the mast is <b>work at height</b>, often near radar scanners and radio antennas – permit to work, radar and transmitters isolated per company procedure.']) +
      H('Heaters and icing') + L([
        'Heated sensors keep ice and snow off moving parts or transducers; the heater normally takes much more power than the sensor electronics – check that the supply and cable are sized per maker.',
        'Heater faults often show only in cold weather – test the heater before entering cold regions (common practice – confirm with maker / company procedure).',
        'Ice-coated sensors read low, freeze at a fixed angle, or report invalid data; do not rely on wind data in icing conditions without checking the status flag.']) +
      H('Weather protection') + L([
        'Use the maker’s cable and connector; seal outdoor connectors and provide drip loops.',
        'Lightning and surge protection per maker; bond the mounting as specified.']) + NOTE
    ],
    ['deps', '🕸️', 'Interfaces, users & power', () =>
      `<p>Wind data is sent mainly as <b>IEC 61162-1</b> (NMEA 0183) serial sentences – talker ID <b>WI</b> (weather instruments), sentences MWV and MWD – and on newer bridges over Ethernet (<b>IEC 61162-450</b>). Wiring, RS-422 / RS-485 and network detail are in ${A('indcomms.html', 'Industrial Communications')}; decode a sentence with the ${A('network.html', 'Network &amp; Serial Calculators')} (NMEA decoder).</p>` +
      H('Inputs and outputs') + TB(['Direction', 'Data'], [
        ['In', 'Heading (gyro / heading system), speed (log or GNSS), sometimes COG from GNSS'],
        ['Out', 'Apparent and true wind speed and direction (MWV, MWD), sensor status / alarms']]) +
      H('Users') + TB(['User', 'What wind data is used for'], [
        ['Bridge display / ECDIS / radar', 'Navigation, manoeuvring and berthing decisions; wind shown on displays where configured'],
        ['DP system', 'Wind feed-forward: the DP controller counteracts measured wind force before the vessel moves; DP vessels normally have more than one wind sensor for redundancy (per class DP rules / DP design)'],
        ['Helideck', 'Wind speed and direction shown to the helideck / radio operator and passed to the helicopter; helideck standards set the requirements'],
        ['Crane operations', 'Crane makers give wind-speed limits for operation; the wind reading supports stop / go decisions'],
        ['VDR', 'Wind speed and direction recorded where a suitable sensor is fitted (MSC.333(90))'],
        ['Weather routing / reports', 'Observed wind for voyage reports and weather observations']]) +
      L([
        'DP sensor redundancy and wind feed-forward are covered in the ' + A('dpsystem.html', 'DP System') + ' guide; a wind sensor giving false readings can cause a DP position excursion – DP systems normally compare and reject faulty sensors.',
        'Crane wind limits are given in the crane maker’s manual and the company lifting procedure.',
        'VDR recording: see ' + A('vdr.html', 'VDR / S-VDR') + '.']) +
      H('Power supply') + L([
        'Sensor and display are usually fed from the bridge navigation distribution panel; the heater may have a separate supply and breaker.',
        'On DP vessels, wind sensors are fed per the DP redundancy concept (e.g. from different supplies / UPS) – check the DP FMEA.',
        'Know which breakers feed the sensor, heater and display – label them.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'How many wind sensors are fitted, where, which type, and which one each consumer uses.',
        'The difference between apparent and true wind, and that true wind depends on heading and speed inputs.',
        'Which speed (STW or SOG) the wind system uses, and the alignment offset of each sensor.',
        'How the sensor connects: converter / interface unit, sentences, baud rate, and which displays, DP, VDR and helideck panels receive the data.',
        'How the heater is supplied and how to test it.',
        'Safe access to the mast: permit to work, radar and transmitter isolation.',
        'On DP vessels: how the DP system votes or rejects wind sensors, and the FMEA assumptions about them.',
        'That the officers, DP operators and helideck crew are the users: agree every change, test or isolation with them and record it.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & testing', () =>
      TB(['Interval', 'Task'], [
        ['Daily', 'Check wind display for plausible values and alarms; compare sensors where two are fitted (common practice – confirm with maker / company procedure)'],
        ['Periodically / per maker', 'Inspect rotor, vane and bearings (mechanical) or transducers (ultrasonic) for damage, salt and bird fouling; check mounting and alignment'],
        ['Before cold-weather operation', 'Test sensor heater (common practice – confirm with maker / company procedure)'],
        ['Per maker', 'Replace bearings or sensor; send for recalibration or exchange where the maker requires it'],
        ['Per DP trials programme', 'Wind sensor checks during DP annual trials on DP vessels (per class / DP trials programme)'],
        ['Annual (SOLAS V/18)', 'VDR annual performance test – includes checking that wind data is recorded where fitted']]) +
      L([
        'Work at height on the mast only under the company permit system, with radar and transmitters isolated.',
        'Record alignment offsets and software settings before replacing a sensor, and re-check true wind afterwards.']) + NOTE
    ],
    ['trouble', '🧰', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely causes', 'Checks / actions'], [
        ['True wind wrong, apparent wind OK', 'Wrong heading or speed input, STW / SOG mix-up', 'Check heading and speed sources feeding the wind calculation'],
        ['Wind speed reads zero in obvious wind', 'Rotor seized (bearings, ice), sensor power or cable fault', 'Check rotor freedom, heater, supply and cable; compare with second sensor'],
        ['Wind direction stuck at one value', 'Vane frozen or seized, encoder fault', 'Inspect vane; check heater; check signal from encoder'],
        ['Constant error in wind angle', 'Alignment offset wrong after installation or mast work', 'Check sensor alignment to bow and set-up offset'],
        ['Readings unrealistic in heavy rain or snow (ultrasonic)', 'Water or ice on transducers', 'Check status flag; check heater; compare with second sensor'],
        ['Wind reading differs between port and starboard sensors', 'Superstructure shadowing on leeward side, one sensor faulty', 'Use windward sensor; compare when wind is ahead'],
        ['Wind data missing on one consumer only', 'Lost serial link or wrong port configuration', 'Check data at the port with a listener; check wiring and sentence set-up'],
        ['DP rejects a wind sensor', 'Sensor fault or deviation from the other sensors', 'Check sensor and heater; inform DP operator; follow DP procedure'],
        ['Helideck panel shows no wind', 'Cable, converter or display fault', 'Check signal from interface unit to helideck display'],
        ['Values in wrong units', 'Unit setting in sensor or display', 'Check knots / m/s settings on sensor, converter and consumers']]) + NOTE
    ],
    ['survey', '🔍', 'Survey & audit points', () =>
      L([
        '<b>DP annual trials and class surveys</b> (DP vessels): wind sensors, their redundancy and the DP response to a failed sensor are tested per the trials programme.',
        '<b>Helideck inspections</b>: wind indication available to the helideck / radio operator, per the applicable helideck standard.',
        '<b>VDR annual performance test</b> (SOLAS V/18): wind data recorded where a suitable sensor is fitted.',
        'Crane operation audits: availability of wind information for the crane operator against the crane maker’s limits.',
        'Records: PMS entries for sensor inspection and heater tests, defect reports, sensor replacement and alignment records.']) + NOTE
    ],
    ['refs', '📚', 'References', () =>
      TB(['Document', 'What this guide uses it for'], [
        ['SOLAS Chapter V – Safety of Navigation (Regulations 18, 19)', 'Carriage list (no wind sensor listed), VDR annual performance test'],
        ['IMO Resolution MSC.333(90) – Revised performance standards for shipborne voyage data recorders (VDRs)', 'Wind speed and direction recorded where a suitable sensor is fitted'],
        ['IMO MSC.1/Circ.1580 – Guidelines for vessels and units with dynamic positioning (DP) systems', 'DP context for wind sensors, redundancy and annual trials'],
        ['UK CAA CAP 437 – Standards for offshore helicopter landing areas', 'Helideck meteorological information, including wind'],
        ['IEC 61162 series (Parts 1, 450) – Maritime navigation and radiocommunication equipment and systems: digital interfaces', 'MWV, MWD sentences, WI talker ID, serial and Ethernet distribution'],
        ['IEC 60945 – Maritime navigation and radiocommunication equipment and systems: general requirements', 'Environmental and EMC requirements, compass safe distance marking']]) +
      `<p>The maker’s manual gives the installation, alignment, heater and maintenance details for each sensor; class DP rules and the DP FMEA give the wind sensor redundancy for DP vessels.</p>` + NOTE
    ]
  ];
  ETO.page({
    title: 'Anemometer & Wind Sensors (Guide)', icon: '🌬️', accent: '#0891b2',
    subtitle: 'The ETO’s view of wind sensors – cup / vane and ultrasonic sensors, relative vs true wind, siting on the mast, heaters and icing, outputs and users (DP, helideck, cranes, VDR), maintenance and troubleshooting.',
    refs: ['SOLAS Chapter V', 'IMO MSC.333(90)', 'IMO MSC.1/Circ.1580', 'CAA CAP 437', 'IEC 61162 series', 'IEC 60945'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
