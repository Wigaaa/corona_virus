(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const NOTE = '<p>General guidance only. SOLAS, the flag Administration, class, the radio / safety equipment surveyor, the company safety management system and the radar maker’s manuals always govern. Values labelled “common practice” must be confirmed with the maker / company procedure.</p>';

  const S = [
    ['overview', '📡', 'Overview', () =>
      `<p><b>Radar</b> is the bridge’s independent collision-avoidance and navigation sensor: a pulsed (magnetron) or solid-state transmitter, a rotating antenna and a display with <b>target tracking (TT / ARPA)</b>. It detects ships, land, buoys and weather without relying on any other ship’s equipment. The navigating officers <b>operate</b> it; the ETO usually keeps it <b>working, correctly interfaced and ready for survey</b>, together with the maker’s service engineers.</p>` +
      H('SOLAS V/19 carriage – the outline') + TB(['Ship', 'Radar-related carriage (SOLAS V/19 – check the regulation for your ship)'], [
        ['300 GT and upwards, and passenger ships irrespective of size', 'A 9 GHz (X-band) radar and an electronic plotting aid'],
        ['Larger cargo and passenger ships (tonnage thresholds in SOLAS V/19)', 'Step up to an automatic tracking aid and, at the largest sizes, an automatic radar plotting aid (ARPA) or other means to plot targets automatically'],
        ['3,000 GT and upwards', 'A second radar – a 3 GHz (S-band) radar or, where the Administration considers it appropriate, a second 9 GHz radar – functionally independent of the first, with a second tracking aid'],
        ['All ships carrying radar', 'Equipment type-approved to the IMO radar performance standard (SOLAS V/18) – in practice tested to IEC 62388']]) +
      H('Main parts') + L([
        '<b>Antenna (scanner)</b> and <b>turning unit</b> on the mast, often with the transceiver inside (up-mast).',
        '<b>Transceiver</b> – magnetron or solid-state; up-mast or down-mast with a waveguide.',
        '<b>Processor / display</b> – signal processing, target tracking, AIS display, chart overlay and alarms.',
        '<b>Interswitch</b> (where two or more radars are fitted) and the built-in <b>performance monitor</b>.']) +
      H('How it connects') +
      `<p>The radar needs heading from the ${A('gyro.html', 'Gyrocompass &amp; Heading Systems')}, speed through the water from the ${A('speedlog.html', 'Speed Log')}, position / COG / SOG from the ${A('gnss.html', 'GNSS Receivers')} and target data from the ${A('ais.html', 'AIS')}. It feeds the ${A('ecdis.html', 'ECDIS')} (overlay / targets) and the ${A('vdr.html', 'VDR / S-VDR')} (radar image), and sends alerts to ${A('bam.html', 'Bridge Alert Management')} where fitted. Interfacing details are on the Interfaces tab.</p>` + NOTE
    ],
    ['bands', '📶', 'Bands & transceivers', () =>
      H('X-band and S-band') + TB(['Item', 'X-band', 'S-band'], [
        ['SOLAS designation', '9 GHz radar (SOLAS V/19)', '3 GHz radar (SOLAS V/19)'],
        ['Wavelength (physics)', 'About 3 cm', 'About 10 cm'],
        ['Strengths', 'Finer bearing and range resolution for the same antenna length; better small-target and close-range detail; smaller antenna', 'Less attenuation and clutter in rain and heavy sea; longer-range detection in poor weather'],
        ['Weaknesses', 'More affected by rain and sea clutter', 'Larger antenna for the same beamwidth; coarser picture'],
        ['SART response', 'A radar SART responds to X-band radar (9 GHz)', 'A radar SART does not respond to S-band'],
        ['RF feed (typical)', 'Waveguide or transceiver up the mast in the turning unit (maker)', 'Often transceiver up the mast or coaxial feed (maker)']]) +
      H('Magnetron transceivers') + L([
        'The classic marine radar: a <b>modulator</b> generates a short high-voltage pulse that fires the <b>magnetron</b>, producing a high peak-power RF pulse; a duplexer / circulator and limiter protect the receiver; the echo goes to the receiver (mixer / IF / video).',
        'Pulse length and PRF change with range scale (short pulse for short range, long pulse for long range) – selected automatically or manually.',
        'Needs a <b>warm-up</b> (heater / cathode) period before transmitting; the IMO radar performance standard (MSC.192(79)) requires the radar to be operational within <b>4 minutes</b> from cold switch-on and within <b>5 seconds</b> from standby.',
        'The magnetron is a <b>wear item</b>: output power falls and tuning drifts with age. Replacement is based on the maker’s recommended running hours, performance monitor results and picture quality – read <b>transmit (TX) hours</b> and total hours from the radar’s service menu.',
        'Tuning: the local oscillator must track the magnetron frequency – automatic tuning (AFC) on modern sets; poor tuning gives a weak, “thin” picture.']) +
      H('Solid-state (Doppler / pulse-compression) transceivers') + L([
        'Use semiconductor power amplifiers with much <b>lower peak power</b> and long coded pulses; <b>pulse compression</b> restores range resolution.',
        'Many use <b>Doppler processing</b> to highlight approaching / moving targets and suppress clutter.',
        'No magnetron to replace and no warm-up wear; generally lower maintenance, but the transceiver board / module is a maker-replaceable unit.',
        'Radar SARTs and racons are triggered by X-band radar pulses – check the maker’s documentation for how a solid-state radar detects and displays SART and racon responses.']) + NOTE
    ],
    ['scanner', '🧭', 'Scanner, interswitch & monitor', () =>
      H('Main units') + TB(['Unit', 'What it does / what to know'], [
        ['Antenna (scanner)', 'Slotted waveguide array; length sets horizontal beamwidth; rotates at a fixed or selectable speed; keep the radiating face clean and unpainted'],
        ['Turning unit (pedestal)', 'Motor, gearbox, bearing, rotary joint, azimuth encoder and heading marker (bearing pulse) switch; often houses the transceiver (up-mast); may have a motor drive / heater'],
        ['Transceiver', 'Up-mast in the turning unit or down-mast with a waveguide to the antenna (maker)'],
        ['Waveguide / coax', 'Must be dry and undamaged; flanges and gaskets sealed; moisture or a dent gives loss and arcing'],
        ['Processor / display', 'Signal processing, tracking, chart overlay, alarms and sensor interfaces; increasingly a PC-based console'],
        ['Power supply unit', 'Ship supply to radar internal supplies; often separate supplies for turning unit motor and transceiver']]) +
      H('Interswitch') + L([
        'Lets either display use either transceiver – e.g. the X-band display on the S-band antenna – so the two radars back each other up.',
        'Set and test <b>every path</b> (each display on each transceiver), not just the normal configuration; a path that is never used is the one that fails when needed.',
        'After switching, check on the display which transceiver is selected, that the heading line and range are correct, and that sensor inputs are still valid.',
        'Interswitch configuration and cabling are set up by the maker at installation; changes are maker work.']) +
      H('Performance monitor') + L([
        'A built-in means of checking transmitter and receiver performance, used to detect a significant drop in system performance (IMO radar performance standard).',
        'Run it regularly and whenever the picture looks weak; compare the reading with the reference recorded at installation or after the last magnetron change (maker scale).',
        'A falling trend points to an ageing magnetron, poor tuning, waveguide loss or a dirty / iced antenna – check the cheap causes first.',
        'Log the readings with the date and TX hours – useful for trending and for survey.']) +
      H('Picture checks') + L([
        'Heading line alignment against a known transit or a well-defined object right ahead – a misaligned heading line shows as a bearing error. Correction is via the maker’s installation menu.',
        'Range calibration, and no sector showing a shadow or a lost bearing (masts, funnels, cranes cause blind sectors – documented at installation).']) + NOTE
    ],
    ['tt', '🎯', 'Target tracking (TT / ARPA)', () =>
      `<p><b>Target tracking (TT)</b> is the current IMO term (radar performance standard MSC.192(79)); <b>ARPA</b> (automatic radar plotting aid) is the older term still used in SOLAS V/19 and on board. The radar acquires echoes (manually or automatically within acquisition zones) and calculates each target’s course, speed, <b>CPA</b> (closest point of approach) and <b>TCPA</b> (time to CPA).</p>` +
      H('What it depends on') + L([
        '<b>Heading</b> accuracy and stability – a heading error or a lagging gyro feed directly corrupts target vectors.',
        '<b>Own speed</b>: through the water (sea-stabilised, used for collision avoidance and aspect) or over ground (ground-stabilised, used for navigation).',
        'A clean, correctly tuned picture – weak or cluttered echoes cause lost or swapped tracks.',
        'Correct <b>antenna position</b> (CCRP – consistent common reference point) and installation offsets entered at commissioning.']) +
      H('Functions you will see') + L([
        'True and relative vectors, past positions (trails), CPA / TCPA limits and alarms, lost-target alarm, guard / acquisition zones, trial manoeuvre.',
        'AIS target display with filtering, and <b>association</b> of AIS and radar targets so the same ship is not shown twice.',
        'Test / simulation targets from the maker’s service menu, used for commissioning and checks.']) +
      H('ETO angle') + L([
        'Most tracking complaints are <b>sensor</b> complaints: check heading, speed and position source status before suspecting the tracker.',
        'After any gyro, log, GNSS or interswitch change, check the tracking with a real or test target.',
        'CCRP and antenna offsets are installation settings – changes are maker work and must be recorded.']) + NOTE
    ],
    ['safety', '⚠️', 'RF & HV hazards', () =>
      H('High voltage inside the transceiver') + L([
        'The magnetron modulator works with <b>high voltages</b> and stored energy; only open the transceiver isolated, after the maker’s discharge time, and following the maker’s safety instructions.',
        'Display and power supply units contain mains voltages – isolate and prove dead before opening.',
        'Transceiver repairs beyond module replacement are normally maker work.']) +
      H('RF radiation') + L([
        '<b>RF radiation hazard</b>: do not stand close to a transmitting antenna or look into an open waveguide. The maker states the hazard distances in the manual and often on the antenna; observe them.',
        'Never transmit with the waveguide disconnected or the antenna removed.',
        'Warning notices at the mast / radar platform and in the manual are survey items.']) +
      H('Working aloft at the scanner') + L([
        'Before going aloft: radar <b>switched off / transmit inhibited</b> (on <b>all</b> radars whose beam reaches the work area), the <b>scanner safety switch</b> (where fitted) opened, and the supply isolated and tagged under the permit-to-work for working aloft. Inform the bridge.',
        'Rotating antenna: crush and impact hazard – the safety switch must stop rotation before anyone approaches.',
        'Other transmitting antennas nearby (VHF, satcom) may also need to be switched off – follow the company procedure for working aloft.']) +
      H('Magnetron handling') + L([
        'A magnetron contains a strong magnet: store spares as the maker recommends, away from other magnetic items and instruments, and handle carefully – it is fragile.']) + NOTE
    ],
    ['interfaces', '🔌', 'Interfaces & dependencies', () =>
      H('Data in') + TB(['Input', 'Used for', 'If it fails'], [
        ['Heading (gyro / THD), e.g. HDT or THS sentence, or synchro / stepper via converter on older ships', 'North-up / course-up display, true bearings, target tracking, chart overlay', 'Display reverts to head-up / unstabilised; tracking unreliable; alarm'],
        ['Speed through water (log), e.g. VBW / VHW', 'Sea-stabilised mode for collision avoidance', 'Tracking accuracy degraded; operators may use manual speed'],
        ['Position, COG and SOG (GNSS), e.g. GGA / RMC / VTG', 'Ground-stabilised mode, chart overlay, AIS target association', 'Overlay and ground stabilisation lost; alarm'],
        ['AIS targets (VDM / VDO)', 'Display of AIS targets and AIS / radar target association', 'Only radar-tracked targets shown'],
        ['Time (ZDA)', 'Time stamps', 'Time functions affected']]) +
      H('Data out') + TB(['Output', 'To'], [
        ['Tracked target data (e.g. TTM / TTD type sentences – per maker)', 'ECDIS, other bridge systems'],
        ['Radar image', 'VDR / S-VDR (via the interface the VDR maker specifies)'],
        ['Alerts', 'Bridge alert management system where fitted'],
        ['Radar image / overlay', 'ECDIS where the radar overlay function is fitted']]) +
      L([
        'Data is exchanged as IEC 61162 (NMEA 0183) sentences over serial lines or IEC 61162-450 Ethernet on newer bridges – see ' + A('indcomms.html', 'Industrial Communications') + ' and decode captured sentences with the ' + A('network.html', 'Network &amp; Serial Calculators') + '.',
        'Heading must be high-rate and low-latency for stable tracking – confirm the gyro output used is the one the radar maker specified (sentence type and update rate).',
        'Check the <b>sensor source and status</b> page on the radar after any sensor or interswitch change.']) +
      H('Power supply') + L([
        'Fed from the main switchboard via the navigation distribution as designed; SOLAS Chapter II-1 requires the emergency source of electrical power to supply the navigational aids required by SOLAS V/19 (with allowances by the Administration) – check which radar units are on the emergency board on your ship.',
        'Turning unit motor and transceiver may have separate supplies and breakers – know where they are before working aloft.',
        'See ' + A('switchboards.html', 'MSB &amp; ESB') + ' and ' + A('upsguide.html', 'UPS') + ' for the supply side.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'X-band vs S-band, magnetron vs solid-state – and which type each of your radars is.',
        'Where each transceiver is (up-mast / down-mast), how the interswitch is set and how to test every path.',
        'How to read <b>TX hours</b> and run the <b>performance monitor</b>, and the reference value for each radar.',
        'How to make a radar <b>safe for work aloft</b>: transmit off, scanner safety switch, isolation and tag, permit for working aloft, RF hazard distance from the manual.',
        'The bridge interface diagram: which gyro, log, GNSS and AIS feed each radar, and via which distribution units – see ' + A('gyro.html', 'Gyrocompass &amp; Heading Systems') + ' and ' + A('gnss.html', 'GNSS Receivers') + '.',
        'The basics of IEC 61162 / NMEA 0183 sentences and how to listen to a line with a serial adapter – see ' + A('network.html', 'Network &amp; Serial Calculators') + '.',
        'Power supplies for each radar unit, including emergency supply routing.',
        'What you may do yourself and what is maker-only (installation menus, heading-line and CCRP / offset settings, software updates) – and to record every change.',
        'That radar SARTs respond only to X-band – relevant for ' + A('gmdss.html', 'GMDSS') + ' and SAR drills.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & testing', () =>
      TB(['Interval', 'Task'], [
        ['Per Cargo Ship Safety Equipment / Passenger Ship Safety survey (SOLAS)', 'Radar(s) examined and function-tested by the surveyor as part of the statutory survey'],
        ['Daily / each watch (common practice – confirm with maker / company procedure)', 'Picture quality and heading line check; sensor status page; alarms'],
        ['Weekly / monthly (common practice – confirm with maker / company procedure)', 'Performance monitor reading logged with TX hours; interswitch paths tested'],
        ['Periodically (maker’s recommended hours)', 'Magnetron replacement; turning unit motor brushes (where fitted), gearbox oil / grease and bearing check per maker'],
        ['Periodically (common practice – confirm with maker / company procedure)', 'Clean antenna radiating face; inspect waveguide / cable glands and flanges, turning unit seals and heaters'],
        ['After magnetron change (maker procedure)', 'Tuning and performance monitor reference re-established; record new reference and hours'],
        ['After any repair or sensor change', 'Re-check heading line, sensor sources, tracking and interswitch; record in the log']]) +
      H('Good practice') + L([
        'Keep a radar log: TX hours, performance monitor values, heading line checks, magnetron changes and service visits.',
        'Store spare magnetron, fuses and other spares as recommended by the maker.',
        'All work at the scanner under the working-aloft permit with the radar made safe – see the RF & HV hazards tab.']) + NOTE
    ],
    ['trouble', '🧰', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely causes', 'Checks / actions'], [
        ['No video, sweep rotating', 'Transceiver not transmitting (standby, TX inhibit, magnetron or modulator fault), waveguide / cable fault, receiver fault, interswitch set wrong', 'Check TX status and alarms, interswitch selection, TX hours and performance monitor; check waveguide / cable; call maker service for transceiver faults'],
        ['Weak picture, small targets missing', 'Poor tuning, ageing magnetron, dirty or iced antenna, moisture in waveguide, wrong gain / clutter settings', 'Check auto tune, performance monitor against reference, clean antenna, inspect waveguide; reset settings'],
        ['Performance monitor reading falling over weeks', 'Magnetron ageing, waveguide loss, antenna contamination', 'Trend against TX hours; inspect antenna and waveguide; plan magnetron replacement per maker'],
        ['No rotation / antenna stopped', 'Safety switch open, motor supply or fuse, motor drive fault, iced or jammed antenna', 'Check safety switch and supply; inspect turning unit under isolation and permit'],
        ['Noisy turning unit', 'Bearing or gearbox wear, low lubricant, loose mounting', 'Inspect under isolation and permit; lubricate per maker; plan repair'],
        ['Heading line in wrong place / bearing error', 'Heading line offset incorrect, heading marker switch fault, gyro heading wrong', 'Compare with a transit / fixed object ahead; check gyro heading; heading-line alignment via installation menu (maker procedure)'],
        ['Picture rotating / smearing, unstable north-up', 'Gyro input lost or intermittent, wrong sentence or baud, stepper / synchro converter out of step', 'Check heading source status; listen to the line with a serial adapter; re-sync converter per maker'],
        ['Radar heading differs from gyro', 'Gyro repeater or converter not synchronised, wrong heading source selected', 'Re-align the repeater / converter to the master gyro; check source selection'],
        ['Targets swap or are lost, vectors wrong', 'Heading or speed input error, cluttered picture, wrong stabilisation mode', 'Check heading and log status, stabilisation mode, picture quality'],
        ['AIS and radar target shown twice', 'Association off or limits too tight, wrong antenna / CCRP offsets, position input error', 'Check association settings and offsets; check GNSS input'],
        ['One display has no picture after interswitch change', 'Path not configured or cable fault on that path, transceiver on standby', 'Check interswitch selection and status; test the path; maker if configuration is wrong'],
        ['Blank or shadow sector', 'Mast / structure blind sector, antenna or rotary joint fault', 'Compare with installation blind-sector record; inspect antenna and rotary joint']]) + NOTE
    ],
    ['survey', '🔍', 'Survey & audit points', () =>
      L([
        '<b>Statutory safety equipment survey</b>: radar(s) working as listed in the safety equipment record; tracking aid / ARPA, heading and sensor inputs; interswitch; second radar functionally independent where required (SOLAS V/19).',
        '<b>Picture and functions</b>: picture quality, heading line alignment, performance monitor, target tracking and AIS display, both radars and interswitch working, SART detection with X-band.',
        '<b>Type approval</b>: equipment type-approved (SOLAS V/18) – documentation available.',
        '<b>Records</b>: radar defects and repairs, service reports, magnetron hours, performance monitor log.',
        '<b>Safety</b>: RF radiation hazard warnings, scanner safety switch, permit-to-work records for work aloft.',
        '<b>PSC</b>: a radar defect is recorded and reported per company procedure and flag requirements; operation of radar and tracking by the officers is often checked as part of bridge familiarity.']) + NOTE
    ],
    ['refs', '📚', 'References', () =>
      TB(['Document', 'What this guide uses it for'], [
        ['SOLAS Chapter V – Safety of Navigation (Regulations 18 and 19)', 'Carriage requirements for 9 GHz / 3 GHz radar and tracking aids; type approval'],
        ['IMO MSC.192(79) – Performance standards for radar equipment', 'Warm-up and standby times, target tracking, performance monitor'],
        ['IEC 62388 – Maritime navigation and radiocommunication equipment and systems: Shipborne radar', 'Test standard for type approval of radars to the IMO radar performance standard'],
        ['IEC 61162 series – Digital interfaces for navigational equipment', 'Sensor inputs and outputs (NMEA 0183 / IEC 61162-450)'],
        ['SOLAS Chapter II-1 – Emergency source of electrical power', 'Supply of the navigational aids required by SOLAS V/19 from the emergency source']]) +
      `<p>Makers’ manuals and the flag Administration give the actual requirements for each vessel. Related guides: ${A('ecdis.html', 'ECDIS')}, ${A('ais.html', 'AIS')}, ${A('gyro.html', 'Gyrocompass &amp; Heading Systems')}, ${A('vdr.html', 'VDR / S-VDR')}.</p>` + NOTE
    ]
  ];
  ETO.page({
    title: 'Radar & ARPA (Guide)', icon: '📡', accent: '#0f766e',
    subtitle: 'The ETO’s view of shipborne radar – X-band and S-band, magnetron and solid-state transceivers, scanner and turning unit, interswitch and performance monitor, sensor inputs and target tracking (TT / ARPA), RF and HV hazards – with maintenance, troubleshooting and survey points.',
    refs: ['SOLAS Ch. V', 'IMO MSC.192(79)', 'IEC 62388', 'IEC 61162', 'SOLAS Ch. II-1'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
