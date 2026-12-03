(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const NOTE = '<p>General guidance only. SOLAS Chapter V as amended, the flag State, the classification society, the equipment type approval and the makers’ manuals always govern. Values labelled “common practice” must be confirmed with the maker / company procedure.</p>';

  const NF1 = () => { const D = ETO.D; return ETO.fig({ id: 'slt', title: 'EM log and Doppler log – how they measure', w: 860, h: 330, minw: 680,
  svg: D.t(215, 24, 'EM LOG', 'zn') + D.t(645, 24, 'DOPPLER LOG', 'zn') + `<line x1="430" y1="14" x2="430" y2="320" stroke="currentColor" stroke-dasharray="4 6" opacity=".45"/>` +
    D.t(400, 52, 'ship →', 'bs', 'end') + D.t(830, 52, 'ship →', 'bs', 'end') +
    D.hs('hull1', `<line x1="30" y1="90" x2="400" y2="90" stroke="currentColor" stroke-width="5"/>`) + D.t(40, 82, 'hull', 'bs', 'start') +
    D.hs('fld', `<path d="M175 92a40 34 0 0 0 80 0M150 92a65 60 0 0 0 130 0" fill="none" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="5 4"/>`) + D.t(300, 150, 'magnetic field', 'bs', 'start') +
    D.hs('sen', `<rect class="sym" x="195" y="82" width="40" height="12" rx="3"/>`) +
    D.hs('el', `<circle cx="215" cy="100" r="6" style="fill:var(--card);stroke:#d97706;stroke-width:2"/><path d="M211 96l8 8M219 96l-8 8" stroke="#d97706" stroke-width="1.8"/>`) + D.t(144, 112, 'electrode pair', 'bs', 'end') + D.t(144, 126, 'athwartship (into page)', 'bs', 'end') +
    D.w('215,82 215,70') + D.box(150, 30, 130, 40, 'Signal unit', 'voltage ∝ speed', 'su') +
    D.hs('flow', [200, 240, 280].map(y => `<line class="ar" x1="360" y1="${y}" x2="80" y2="${y}" marker-end="url(#ah)"/>`).join('')) + D.t(220, 300, 'water flows past the hull → STW', 'bs') +
    D.hs('hull2', `<line x1="460" y1="90" x2="830" y2="90" stroke="currentColor" stroke-width="5"/>`) +
    D.hs('tdr', `<path class="sym" d="M625 90h40l-8 12h-24z"/>`) + D.w('645,90 645,70') + D.box(570, 30, 150, 40, 'Processor', 'Doppler shift → speed', 'pr') +
    D.hs('fwd', `<line class="crv c3" style="stroke-width:2.4" x1="652" y1="102" x2="780" y2="276"/><line class="hitp" x1="652" y1="102" x2="780" y2="276"/>`) + D.t(742, 200, 'forward beam', 'lb', 'start') + D.t(742, 216, 'echo: higher f', 'bs', 'start') +
    D.hs('aft', `<line class="crv c3" style="stroke-width:2.4" x1="638" y1="102" x2="510" y2="276"/><line class="hitp" x1="638" y1="102" x2="510" y2="276"/>`) + D.t(548, 200, 'aft beam', 'lb', 'end') + D.t(548, 216, 'echo: lower f', 'bs', 'end') +
    D.hs('wl', `<rect x="460" y="150" width="370" height="26" style="fill:color-mix(in srgb,#2563eb 10%,transparent);stroke:#2563eb;stroke-dasharray:4 4"/>`) + D.t(712, 168, 'water layer → STW', 'bs', 'start') +
    D.hs('sb', `<path d="M460 286q30-10 60 0t60 0 60 0 60 0 60 0 60 0 10 0" fill="none" stroke="#d97706" stroke-width="3"/>`) + D.t(645, 314, 'seabed → bottom track (SOG, within range)', 'bs'),
  keys: {
    hull1: ['Hull', 'The EM sensor is flush in the hull or a retractable rodmeter through a sea valve.'],
    sen: ['EM sensor (coil)', 'A coil creates a magnetic field in the water close to the hull.'],
    fld: ['Magnetic field', 'Only water very close to the hull (boundary layer) is measured – calibration for the hull form and sensor position is essential.'],
    el: ['Electrode pair', 'Mounted athwartship (one each side of the sensor, across the flow). Moving seawater induces a small voltage between them, proportional to speed (Faraday’s law). Fouling, air bubbles, paint or fresh water reduce accuracy.'],
    su: ['Signal unit', 'Converts the electrode voltage to STW – normally fore-and-aft only (some sensors have a second electrode pair).'],
    flow: ['Water flow', 'Relative to the ship – so an EM log gives speed through the water (STW).'],
    hull2: ['Hull', 'Transducer in the hull, behind a window or in a tank (per maker).'],
    tdr: ['Doppler transducer', 'Transmits acoustic beams downwards at an angle.'],
    pr: ['Processor', 'Converts the frequency shift to speed, compensated for the speed of sound (e.g. temperature sensor – per maker). Indicates water or bottom track.'],
    fwd: ['Forward beam', 'Echo returns at a higher frequency when the ship moves forward.'],
    aft: ['Aft beam', 'Echo returns at a lower frequency. Fore and aft beams (and port / starboard on dual-axis units) reduce pitch and roll errors.'],
    wl: ['Water track', 'Echoes from a water layer below the hull give STW.'],
    sb: ['Bottom track', 'Echoes from the seabed give SOG – only while the depth is within the maker’s bottom-track range. Independent of GNSS.'] } }); };
  const NF2 = () => { const D = ETO.D; const ship = `<path d="M90 236l9 14v22h-18v-22z" class="sym" transform="rotate(50 90 256)"/>`;
return ETO.fig({ id: 'sog', title: 'STW, current and SOG – and what dual-axis adds', w: 820, h: 350, minw: 640,
  svg: `<line x1="40" y1="70" x2="40" y2="34" stroke="currentColor" stroke-width="2" marker-end="url(#ah)"/>` + D.t(40, 26, 'N', 'zn') +
    D.hs('own', ship) +
    D.hs('stw', `<line class="crv c3" x1="90" y1="256" x2="228" y2="140" marker-end="url(#ah)"/><line class="hitp" x1="90" y1="256" x2="228" y2="140"/>`) + D.t(150, 186, 'heading + STW', 'lb', 'end') +
    D.hs('cur', `<line class="crv c2" x1="228" y1="140" x2="262" y2="226" marker-end="url(#ah)"/><line class="hitp" x1="228" y1="140" x2="262" y2="226"/>`) + D.t(252, 166, 'current / tidal stream', 'lb', 'start') +
    D.hs('sg', `<line class="crv c1" x1="90" y1="256" x2="262" y2="226" marker-end="url(#ah)"/><line class="hitp" x1="90" y1="256" x2="262" y2="226"/>`) + D.t(176, 268, 'COG + SOG', 'lb') +
    D.t(30, 306, 'Sea-stabilised radar / ARPA, dead reckoning: heading + STW', 'bs', 'start') + D.t(30, 326, 'Ground-stabilised display, ECDIS track, ETA: COG + SOG', 'bs', 'start') +
    `<line x1="440" y1="20" x2="440" y2="330" stroke="currentColor" stroke-dasharray="4 6" opacity=".45"/>` + D.t(630, 30, 'DUAL-AXIS (plan view)', 'zn') +
    D.hs('hull', `<path class="blk" d="M630 56C662 92 664 116 664 150V310H596V150C596 116 598 92 630 56Z"/>`) + D.t(630, 328, 'stern', 'bs') + D.t(630, 48, 'bow', 'bs') +
    D.hs('lon', `<line class="crv c3" x1="630" y1="230" x2="630" y2="110" marker-end="url(#ah)"/><line class="hitp" x1="630" y1="230" x2="630" y2="110"/>`) + D.t(624, 160, 'longitudinal', 'lb', 'end') +
    D.hs('trv', `<line class="crv c2" x1="630" y1="230" x2="740" y2="230" marker-end="url(#ah)"/><line class="hitp" x1="630" y1="230" x2="740" y2="230"/>`) + D.t(686, 220, 'transverse', 'lb') + D.t(752, 234, '± stbd / port', 'bs', 'start') +
    D.t(470, 286, 'single-axis:', 'bs', 'start') + D.t(470, 302, 'longitudinal only', 'bs', 'start'),
  keys: {
    own: ['Own ship', 'Pointing along her heading.'],
    stw: ['Speed through the water (STW)', 'Speed relative to the surrounding water, along the heading – from the log (EM, or Doppler water track).'],
    cur: ['Current / tidal stream', 'The water itself moving over the ground. It is the difference between STW and SOG.'],
    sg: ['Speed and course over the ground (SOG / COG)', 'Relative to the earth – normally from GNSS, or Doppler bottom track (independent of GNSS – a useful cross-check).'],
    hull: ['Ship (plan view)', 'Dual-axis logs measure two components of the ship’s motion.'],
    lon: ['Longitudinal speed', 'Fore-and-aft – what a single-axis log gives. Used for navigation, gyro speed correction, ARPA, ECDIS and VDR.'],
    trv: ['Transverse speed', 'Athwartship and signed (port / starboard) – check every consumer reads the sign the same way. SOLAS V/19: speed over the ground forward and athwartship on ships of 50 000 GT and upwards; used for berthing and drift monitoring. Some installations measure it at bow and stern (per maker).'] } }); };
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
      NF1() + H('Comparison') + TB(['Item', 'EM log', 'Doppler log'], [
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
      NF2() + H('Single-axis vs dual-axis') + TB(['Configuration', 'What it gives', 'Where it matters'], [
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
