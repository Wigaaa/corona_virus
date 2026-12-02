(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const NOTE = '<p>General guidance only. SOLAS Chapter V as amended, the flag State, the classification society, the equipment type approval and the makers’ manuals always govern. Values labelled “common practice” must be confirmed with the maker / company procedure.</p>';

  const S = [
    ['overview', '🚤', 'Overview', () =>
      `<p>The <b>speed and distance measuring device</b> – the <b>speed log</b> – tells the bridge how fast the ship is moving and how far it has gone. Most logs measure <b>speed through the water (STW)</b>; some Doppler logs can also measure <b>speed over the ground (SOG)</b> when the seabed is within range. The navigating officers use the information; the <b>ETO</b> normally looks after the sensor, the electronics, the calibration settings, the power supply and the distribution of speed data to the other bridge systems.</p>` +
      H('Log types covered on this page') + TB(['Type', 'What it provides'], [
        ['Electromagnetic (EM) log', 'Speed through the water, usually longitudinal (fore-and-aft) only'],
        ['Doppler log', 'Speed through the water (water track) and, within bottom-track range, speed over the ground; single- or dual-axis'],
        ['GNSS (for comparison)', 'SOG and COG only – not speed through the water; see ' + 'GNSS Receivers guide']]) +
      H('Why the ETO cares') + L([
        'Speed is an input to many systems at once: <b>radar / ARPA</b> (true vectors, sea-stabilised display), <b>ECDIS</b> (dead reckoning, speed display), the <b>gyrocompass</b> (speed error correction), true-wind calculation and the <b>VDR</b>.',
        'A fouled sensor, a wrong calibration factor or a lost serial link can therefore give wrong collision-avoidance information without any obvious alarm.',
        'The sensor is in or through the hull – work on it is linked to dry-docking, sea valves and watertight integrity.']) +
      `<p>Related guides: ${A('gyro.html', 'Gyrocompass &amp; Heading Systems')}, ${A('gnss.html', 'GNSS Receivers')}, ${A('radar.html', 'Radar &amp; ARPA')}, ${A('ecdis.html', 'ECDIS')}, ${A('vdr.html', 'VDR / S-VDR')}, ${A('anemometer.html', 'Anemometer &amp; Wind Sensors')} and ${A('echosounder.html', 'Echo Sounder')}.</p>` + NOTE
    ],
    ['solas', '📜', 'SOLAS V carriage', () =>
      `<p>SOLAS Chapter V, <b>Regulation 19</b> sets the carriage requirements for shipborne navigational equipment, stepped by ship size. <b>Regulation 18</b> requires the equipment to be type-approved, to conform to performance standards not inferior to those adopted by IMO, and to be maintained. The speed-log-related rows are summarised below – always check the current consolidated text, flag requirements and the ship’s Record of Equipment.</p>` +
      TB(['Applies to (SOLAS V/19)', 'Speed-related equipment'], [
        ['300 GT and upwards and passenger ships irrespective of size', 'Speed and distance measuring device (or other means) to indicate speed and distance through the water'],
        ['50 000 GT and upwards', 'Speed and distance measuring device (or other means) to indicate speed and distance over the ground in the forward and athwartship direction']]) +
      L([
        'The 50 000 GT requirement for speed over the ground in <b>two axes</b> is why large ships often carry a <b>dual-axis Doppler log</b> in addition to (or instead of) an EM log.',
        'The IMO performance standard for devices to measure and indicate speed and distance (Resolution MSC.96(72)) defines what the log must measure, display and output; accuracy limits and test conditions are in that standard and in the type-approval test standard – check the documents themselves rather than a summary.',
        'Speed data used by the radar / ARPA must suit the radar’s stabilisation mode – see the ' + A('radar.html', 'Radar &amp; ARPA') + ' guide.',
        'The emergency source of electrical power must supply the navigational aids required by Regulation V/19 (SOLAS II-1 Reg. 43 for cargo ships – 18 hours; Reg. 42 for passenger ships – 36 hours).']) + NOTE
    ],
    ['types', '⚙️', 'EM & Doppler logs', () =>
      H('Electromagnetic (EM) log') + L([
        'Principle: a coil in the sensor creates a magnetic field in the water; seawater (a conductor) moving through the field induces a small voltage between electrodes that is proportional to speed (Faraday’s law of induction).',
        'Measures <b>speed through the water</b>, normally in the fore-and-aft direction only (single axis); some sensors have two electrode pairs for two axes (per maker).',
        'It measures water very close to the hull, in the boundary layer – so calibration against the ship’s actual hull form and sensor position is essential.',
        'Needs conductive water: accuracy can suffer in fresh water and with air bubbles, fouling or paint on the electrodes.',
        'Sensor fitted flush in the hull or as a retractable rodmeter through a sea valve (per installation).']) +
      H('Doppler log') + L([
        'Principle: acoustic beams are transmitted downwards at an angle; the echo returned from the seabed or from particles in the water is <b>frequency-shifted</b> in proportion to the ship’s speed along the beam (Doppler effect).',
        '<b>Water track</b>: echoes from a water layer below the hull give <b>STW</b>. <b>Bottom track</b>: echoes from the seabed give <b>SOG</b> – only while the depth is within the bottom-track range stated by the maker.',
        'Beams pointing forward and aft (and port and starboard on dual-axis units) reduce errors from pitch and roll; the arrangement is per maker.',
        'The speed of sound in water affects the Doppler calculation; makers compensate (e.g. with a temperature sensor) – per maker.',
        'Most logs switch automatically between bottom and water track and indicate which is in use – that indication must reach the consumers.']) +
      H('Comparison') + TB(['Item', 'EM log', 'Doppler log'], [
        ['Speed measured', 'STW', 'STW (water track); SOG (bottom track, within range)'],
        ['Axes', 'Usually longitudinal only', 'Single- or dual-axis (longitudinal and transverse)'],
        ['Main sensitivities', 'Fouling, air, hull boundary layer, low-conductivity water', 'Aeration, depth limit for bottom track, transducer fouling, acoustic interference'],
        ['Typical use', 'STW to radar, ECDIS, gyro and VDR', 'Same, plus SOG and transverse speed for berthing on large ships']]) +
      `<p>Acoustic correlation logs also exist; principle and limits are per maker.</p>` + NOTE
    ],
    ['stwsog', '🧭', 'STW vs SOG, single / dual axis', () =>
      H('Speed through the water vs speed over the ground') + L([
        '<b>STW</b> is the ship’s speed relative to the surrounding water; <b>SOG</b> is the speed relative to the earth. The difference between them is the <b>current / tidal stream</b>.',
        'Collision avoidance with a <b>sea-stabilised</b> radar / ARPA display needs STW and heading so that target aspect is correct; a <b>ground-stabilised</b> display uses SOG and COG – see ' + A('radar.html', 'Radar &amp; ARPA') + '.',
        'ECDIS track monitoring and ETA use SOG/COG (normally from GNSS); dead reckoning uses heading and STW.',
        'True-wind calculation uses heading and speed – which speed is used changes the result; see ' + A('anemometer.html', 'Anemometer &amp; Wind Sensors') + '.',
        'Many consumers let the operator select the speed source (log STW, log SOG, GNSS SOG, manual). The ETO should know which source each consumer is set to and make sure the type of speed is indicated.']) +
      H('Single-axis vs dual-axis') + TB(['Configuration', 'What it gives', 'Where it matters'], [
        ['Single-axis', 'Longitudinal (fore-and-aft) speed only', 'Normal navigation, gyro speed correction, ARPA, ECDIS, VDR'],
        ['Dual-axis', 'Longitudinal and transverse (athwartship) speed', 'Large ships: SOLAS V/19 requirement for speed over the ground forward and athwartship on ships of 50 000 GT and upwards; berthing and drift monitoring'],
        ['Dual-axis at bow and stern (some installations)', 'Transverse speed at each end', 'Shows turning and sideways movement during berthing (per maker)']]) +
      L([
        'Transverse speed is signed (port / starboard) – check that the sign convention on the display and in the output sentence is understood by each consumer.',
        'Bottom-track SOG from a Doppler log is independent of GNSS – useful as a cross-check when GNSS is suspected of jamming or spoofing (see ' + A('gnss.html', 'GNSS Receivers') + ').']) + NOTE
    ],
    ['sensor', '🔩', 'Sensor & installation', () =>
      H('Sensor / transducer arrangements') + L([
        '<b>Flush-mounted</b> sensor or transducer: fitted in the bottom plating; serviced only in dry dock unless designed for in-water access.',
        '<b>Retractable</b> sensor through a <b>sea valve</b> (gate valve): can be withdrawn afloat for cleaning or replacement following the maker’s procedure; must be lowered to the measuring position to work.',
        'Doppler transducers may sit behind an acoustic window or in a fluid-filled tank – per maker.',
        'Siting is chosen by the yard / maker to avoid air bubbles from the bow, propeller wash and hull disturbances; position affects calibration.']) +
      H('Electronics and cabling') + L([
        'Sensor cable runs to an electronics / transceiver unit near the sensor, then to the bridge display / distribution unit.',
        'Sensor cables are low-level signals: keep screens intact, terminate per maker, separate from power cables.',
        'Any penetration of the hull is a watertight-integrity item – cable glands, sea valve and seals must be kept in good order and inspected at docking.']) +
      H('Working on a through-hull sensor') + L([
        'Follow the maker’s withdrawal / insertion procedure exactly; inform the bridge and engine room before any work on a sea valve.',
        'Never open a sea valve housing with the valve open; check that the gate valve has closed fully before releasing the sensor (common practice – confirm with maker / company procedure).',
        'Record the work, and check the log against GNSS afterwards.']) + NOTE
    ],
    ['calib', '📏', 'Calibration concept', () =>
      `<p>The log electronics convert the raw sensor signal into speed using <b>calibration (correction) factors</b>. The installed sensor sees water disturbed by the hull, so each installation needs its own calibration – done at commissioning and repeated when the readings are found to drift.</p>` +
      H('How it is done (concept)') + L([
        'Make runs at steady speeds over a known distance (a measured distance or GNSS SOG) and compare with the log reading – the maker’s procedure states the speeds, run lengths and how many runs are needed.',
        'Run in <b>opposite directions</b> and average to remove the effect of current, because the log measures STW while the reference is over the ground (common practice – confirm with maker / company procedure).',
        'Calm sea, deep water and steady heading give the best results; avoid shallow water, which changes the flow round the hull (common practice – confirm with maker / company procedure).',
        'Enter the resulting correction factors (often per speed range) in the log electronics as the maker describes, and record the old and new values.',
        'For a Doppler log the bottom-track SOG can be checked against GNSS SOG directly when the current is weak or averaged out.']) +
      H('When to re-check calibration') + L([
        'After dry-docking (sensor cleaned, replaced or hull painted), after replacing the sensor or electronics, and after software changes.',
        'When the log persistently disagrees with GNSS SOG by more than the current can explain.',
        'A sudden change usually means fouling, air or a fault – not a calibration problem.']) + NOTE
    ],
    ['deps', '🕸️', 'Interfaces & dependencies', () =>
      `<p>Speed data is sent mainly as <b>IEC 61162-1</b> (NMEA 0183) serial sentences, on newer bridges also over Ethernet (<b>IEC 61162-450</b>). Wiring, RS-422 and network detail are in ${A('indcomms.html', 'Industrial Communications')}; decode a sentence with the ${A('network.html', 'Network &amp; Serial Calculators')} (NMEA decoder).</p>` +
      H('Outputs') + TB(['Output', 'Notes'], [
        ['VBW sentence', 'Dual ground / water speed: longitudinal and transverse water speed and ground speed with status flags'],
        ['VHW sentence', 'Water speed and heading'],
        ['VLW sentence', 'Distance travelled through the water (and over the ground where supported)'],
        ['Talker ID', 'VD = Doppler velocity sensor; other log types use other talker IDs per IEC 61162-1'],
        ['Distance pulses / contact outputs', 'For older radars and repeaters; 200 pulses per nautical mile is a common setting (common practice – confirm with maker)'],
        ['Alarm / status output', 'Log failure, bottom-track lost, sensor fault – to BAM / alarm system where connected']]) +
      H('Who uses the speed log') + TB(['Consumer', 'Use of speed'], [
        ['Radar / ARPA', 'STW for sea-stabilised display and true vectors; SOG for ground stabilisation'],
        ['ECDIS', 'Speed display, dead reckoning, comparison with GNSS SOG'],
        ['Gyrocompass', 'Speed input for speed (steaming) error correction – manual or automatic from log or GNSS per maker'],
        ['Anemometer / wind display', 'Speed for calculating true wind from apparent wind'],
        ['VDR', 'Speed recorded, with indication of whether it is through the water or over the ground'],
        ['Autopilot / track control', 'Speed used by some controllers for adaptive gain (per maker)'],
        ['DP system', 'Not a position reference, but some systems read log data (per maker)']]) +
      L([
        'Links: ' + A('gyro.html', 'Gyrocompass &amp; Heading Systems') + ', ' + A('radar.html', 'Radar &amp; ARPA') + ', ' + A('ecdis.html', 'ECDIS') + ', ' + A('vdr.html', 'VDR / S-VDR') + ', ' + A('autopilot.html', 'Autopilot – Heading &amp; Track Control') + ', ' + A('bam.html', 'Bridge Alert Management') + '.',
        'A log failure can raise alarms on several systems at once – start fault finding at the log electronics and distribution unit.']) +
      H('Power supply') + L([
        'Normally fed from the bridge navigation distribution panel (main and emergency supply); some installations have UPS back-up – see ' + A('upsguide.html', 'Battery &amp; UPS') + '.',
        'As a SOLAS V/19 navigational aid it must be supplied by the emergency source (SOLAS II-1 Reg. 43 – 18 hours cargo ships; Reg. 42 – 36 hours passenger ships).',
        'Know which breaker feeds the bridge unit and which feeds the transceiver near the sensor – they may be different.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'Which log type is fitted (EM, Doppler, single- or dual-axis), where the sensor and electronics are, and whether the sensor is retractable.',
        'Whether the log is required by SOLAS V/19 for this ship (300 GT / 50 000 GT rows) and how it appears on the Record of Equipment.',
        'The difference between STW and SOG, and which speed each consumer (radar, ECDIS, gyro, wind, VDR) is using now.',
        'How the log indicates water track vs bottom track, and how that status reaches the consumers.',
        'The calibration procedure, where the correction factors are entered, and the last calibration record.',
        'The output sentences, baud rate and distribution – and how to check them read-only with a serial listener and the ' + A('network.html', 'NMEA decoder') + '.',
        'The sea valve / sensor withdrawal procedure and the watertight-integrity precautions.',
        'Power supply, emergency supply and breakers for the bridge unit and the sensor electronics.',
        'That the officers are the users: agree every change, test or isolation with the OOW / Master and record it.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & testing', () =>
      TB(['Interval', 'Task'], [
        ['Daily', 'Compare log speed with GNSS SOG, allowing for current; check status / alarm page (common practice – confirm with maker / company procedure)'],
        ['Weekly / monthly', 'Check outputs reach radar, ECDIS, gyro and VDR with the correct speed type; check display lighting and alarms (common practice – confirm with maker / company procedure)'],
        ['Periodically / per maker', 'Withdraw, clean and inspect a retractable sensor; check sea valve operation and seals'],
        ['When dry-docked / per maker', 'Clean and inspect flush sensors and Doppler transducers / windows; do not paint over sensor faces unless the maker allows it; check hull cable glands'],
        ['After docking or sensor work', 'Check and, if needed, recalibrate against GNSS / measured distance; record correction factors'],
        ['Annual (SOLAS V/18)', 'VDR annual performance test – includes checking that speed data is recorded correctly'],
        ['At safety equipment survey', 'Speed log listed on the Record of Equipment examined by the surveyor']]) +
      L([
        'Keep software / firmware versions recorded; re-check outputs to consumers after any update.',
        'Keep spares agreed with the maker (fuses, sensor seals, interface cards).']) + NOTE
    ],
    ['trouble', '🧰', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely causes', 'Checks / actions'], [
        ['Log reads zero', 'Retractable sensor not lowered, electronics or power fault, sensor cable damage', 'Check sensor position and supply; check cable and connections; compare with GNSS SOG'],
        ['Log reads erratic or jumping', 'Air bubbles under the hull, rough sea, aeration from manoeuvring, interference', 'Compare at steady speed in calm conditions; check for acoustic interference (Doppler)'],
        ['Log reads consistently low or high', 'Fouled sensor, paint on sensor, wrong calibration factor', 'Compare with GNSS on reciprocal runs; clean sensor; check correction factors'],
        ['Log disagrees with GNSS SOG', 'Current (normal), STW vs SOG confusion, calibration', 'Check whether the difference is explained by current; check which speed type is shown'],
        ['Doppler switches between bottom and water track', 'Depth near the bottom-track limit, aeration', 'Check depth against maker’s bottom-track range; note status flag'],
        ['Bottom-track lost in shallow water', 'Too close to the bottom, aeration, transducer fouling', 'Check depth and status; inspect transducer at next opportunity'],
        ['Radar / ARPA vectors wrong, log OK on its display', 'Wrong speed source selected on radar, lost serial link, wrong sentence', 'Check speed source on radar; check data at radar port with a listener'],
        ['Gyro speed correction alarm', 'Speed input lost or invalid', 'Check log output and gyro input; use manual speed per gyro maker if needed'],
        ['Transverse speed sign reversed', 'Sensor alignment or set-up error', 'Check installation set-up per maker; compare with observed drift'],
        ['VDR shows no speed data', 'Log not connected to VDR or wrong port configuration', 'Check VDR sensor input status; check wiring and sentence']]) + NOTE
    ],
    ['survey', '🔍', 'Survey & audit points', () =>
      L([
        '<b>Safety equipment survey</b>: the speed and distance measuring device on the Record of Equipment is examined – including dual-axis SOG capability on ships of 50 000 GT and upwards.',
        '<b>Port State Control</b> commonly checks that the log works, that its speed is shown on radar / ARPA and ECDIS, and that failures have been reported.',
        'Consistency: the same speed (and speed type) on log display, radar, ECDIS and VDR.',
        'Type approval: equipment must be type-approved to IMO performance standards (SOLAS V/18); on EU-flag ships marine equipment carries the wheel mark under the Marine Equipment Directive.',
        'Records: calibration records, PMS entries for sensor cleaning and sea valve checks, docking reports, defect reports.',
        '<b>VDR annual performance test</b> (SOLAS V/18) – the report shows whether speed data was recorded.',
        'Defects that affect required equipment should be reported per company procedure and flag / class requirements.']) + NOTE
    ],
    ['refs', '📚', 'References', () =>
      TB(['Document', 'What this guide uses it for'], [
        ['SOLAS Chapter V – Safety of Navigation (Regulations 18, 19)', 'Carriage requirements (300 GT STW, 50 000 GT SOG forward and athwartship), type approval, VDR annual performance test'],
        ['IMO Resolution MSC.96(72) – Performance standards for devices to measure and indicate speed and distance', 'Speed log functions (STW, SOG), displays and outputs'],
        ['SOLAS Chapter II-1 Regulations 42 and 43', 'Emergency source of power for navigational aids (36 h / 18 h)'],
        ['IEC 61162 series (Parts 1, 450) – Maritime navigation and radiocommunication equipment and systems: digital interfaces', 'VBW, VHW, VLW sentences; serial and Ethernet distribution'],
        ['IEC 60945 – Maritime navigation and radiocommunication equipment and systems: general requirements', 'Environmental and EMC requirements for bridge equipment'],
        ['IMO Resolution MSC.333(90) – Revised performance standards for shipborne voyage data recorders (VDRs)', 'Speed recorded by the VDR with indication of through-the-water or over-ground']]) +
      `<p>The maker’s installation and operation manual gives the calibration procedure, bottom-track range, pulse settings and sensor withdrawal procedure for each installation.</p>` + NOTE
    ]
  ];
  ETO.page({
    title: 'Speed Log (Guide)', icon: '🚤', accent: '#0284c7',
    subtitle: 'The ETO’s view of the speed and distance measuring device – EM and Doppler logs, speed through the water vs over the ground, single and dual axis, sensor installation, calibration, outputs and users, SOLAS V carriage, maintenance and troubleshooting.',
    refs: ['SOLAS Chapter V', 'IMO MSC.96(72)', 'SOLAS II-1 Reg. 42/43', 'IEC 61162 series', 'IEC 60945', 'IMO MSC.333(90)'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
