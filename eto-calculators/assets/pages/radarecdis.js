(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const NOTE = '<p>General guidance only. SOLAS, the flag Administration, class, the radio / safety equipment surveyor, the company safety management system and the equipment makers’ manuals always govern. Values labelled “common practice” must be confirmed with the maker / company procedure.</p>';

  const S = [
    ['overview', '🗺️', 'Overview', () =>
      `<p>Radar, ECDIS and AIS are the core <b>bridge navigation systems</b> required by <b>SOLAS Chapter V, Regulation 19</b> (carriage requirements, depending on ship size, type and voyage). The navigating officers <b>operate</b> them; the ETO is usually responsible for keeping them <b>working, correctly interfaced, updated and ready for survey</b>, together with the makers’ service engineers.</p>` +
      H('The three systems in one line each') + L([
        '<b>Radar</b> – a pulsed (magnetron) or solid-state transmitter, a rotating antenna and a display with target tracking; detects targets and land independently of any other ship.',
        '<b>ECDIS</b> – a type-approved Electronic Chart Display and Information System showing official <b>ENC</b> charts (IHO S-57, protected by S-63, presented per S-52) with own-ship position, route planning and monitoring, and alarms.',
        '<b>AIS</b> – a class A transponder that broadcasts own-ship identity, position and voyage data and receives the same from other ships on a <b>VHF data link</b>.']) +
      H('SOLAS V/19 carriage – the outline') + L([
        'Ships of 300 GT and upwards and passenger ships irrespective of size: a <b>9 GHz (X-band) radar</b> and an electronic plotting aid; larger ships step up to an automatic tracking aid and, at the largest sizes, ARPA (SOLAS V/19 – check the exact tonnage thresholds for your ship in the regulation).',
        'Ships of 3,000 GT and upwards: a <b>second radar</b> – a 3 GHz (S-band) radar or, where the Administration considers it appropriate, a second 9 GHz radar – functionally independent of the first (SOLAS V/19).',
        '<b>AIS</b>: ships of 300 GT and upwards on international voyages, cargo ships of 500 GT and upwards not on international voyages, and all passenger ships irrespective of size (SOLAS V/19).',
        '<b>ECDIS</b>: required for defined ship types and sizes on international voyages under SOLAS V/19 with an appropriate back-up arrangement; an ECDIS may meet the chart carriage requirement.',
        'Equipment must be type-approved to IMO performance standards (SOLAS V/18) – in practice tested to IEC 62388 (radar), IEC 61174 (ECDIS) and IEC 61993-2 (AIS class A).']) +
      H('How it all connects') +
      `<p>All three depend on the same <b>sensor data</b>: heading from the gyro (or THD), speed from the log, position from GNSS – see the ${A('navsensors.html', 'Gyro, GNSS &amp; Navigation Sensors guide')}. Data is exchanged as IEC 61162 (NMEA 0183) sentences over serial lines or, on newer bridges, IEC 61162-450 Ethernet – decode sentences with the ${A('network.html', 'Network &amp; Serial Calculators (NMEA / AIS decoder)')} and see ${A('indcomms.html', 'Industrial Communications')}. Autopilot, BNWAS and VDR take feeds from the same systems – see the ${A('bridgesys.html', 'Autopilot, BNWAS, VDR &amp; Navigation Lights guide')}.</p>` + NOTE
    ],
    ['radar', '📡', 'Radar: bands & transceivers', () =>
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
        'Radar SARTs and racons are triggered by X-band radar pulses – check the maker’s documentation for how a solid-state radar detects and displays SART and racon responses.']) +
      H('Safety: HV and RF radiation') + L([
        'The magnetron modulator works with <b>high voltages</b> and stored energy; only open the transceiver isolated, after the maker’s discharge time, and following the maker’s safety instructions.',
        '<b>RF radiation hazard</b>: do not stand close to a transmitting antenna or look into an open waveguide. The maker states the hazard distances in the manual and often on the antenna; observe them.',
        'Before going aloft or working at the scanner: radar <b>switched off / transmit inhibited</b>, the <b>scanner safety switch</b> (where fitted) opened and the supply isolated and tagged under the permit-to-work for working aloft. Inform the bridge.',
        'Rotating antenna: crush and impact hazard – the safety switch must stop rotation before anyone approaches.']) + NOTE
    ],
    ['radarsys', '🧭', 'Radar: scanner, interswitch & sensors', () =>
      H('Main units') + TB(['Unit', 'What it does / what to know'], [
        ['Antenna (scanner)', 'Slotted waveguide array; length sets horizontal beamwidth; rotates at a fixed or selectable speed; keep the radiating face clean and unpainted'],
        ['Turning unit (pedestal)', 'Motor, gearbox, bearing, rotary joint, azimuth encoder and heading marker (bearing pulse) switch; often houses the transceiver (up-mast); may have a motor drive / heater'],
        ['Transceiver', 'Up-mast in the turning unit or down-mast with a waveguide to the antenna (maker)'],
        ['Waveguide / coax', 'Must be dry and undamaged; flanges and gaskets sealed; moisture or a dent gives loss and arcing'],
        ['Processor / display', 'Signal processing, tracking, chart overlay, alarms and sensor interfaces; increasingly a PC-based console'],
        ['Interswitch', 'Lets either display use either transceiver, e.g. X-band display on S-band antenna; makes the two radars redundant; must be set and tested on both paths'],
        ['Performance monitor', 'Built-in means to check transmitter and receiver performance – used to detect a significant drop in system performance (IMO radar performance standard)'],
        ['Power supply unit', 'Ship supply to radar internal supplies; often separate supplies for turning unit motor and transceiver']]) +
      H('Sensor inputs') + TB(['Input', 'Used for', 'If it fails'], [
        ['Heading (gyro / THD), e.g. HDT or THS sentence, or synchro / stepper via converter on older ships', 'North-up / course-up display, true bearings, target tracking, chart overlay', 'Display reverts to head-up / unstabilised; tracking unreliable; alarm'],
        ['Speed through water (log), e.g. VBW / VHW', 'Sea-stabilised mode for collision avoidance', 'Tracking accuracy degraded; operators may use manual speed'],
        ['Position, COG and SOG (GNSS), e.g. GGA / RMC / VTG', 'Ground-stabilised mode, chart overlay, AIS target association', 'Overlay and ground stabilisation lost; alarm'],
        ['AIS targets (VDM / VDO)', 'Display of AIS targets and AIS / radar target association', 'Only radar-tracked targets shown'],
        ['Time (ZDA) and alerts (BAM interface where fitted)', 'Time stamps and central alert management', 'Time or alert functions affected']]) +
      L([
        'Heading must be high-rate and low-latency for stable tracking – confirm the gyro output used is the one the radar maker specified (sentence type and update rate).',
        'Check the <b>sensor source and status</b> page on the radar after any sensor or interswitch change.',
        'Decode a captured sentence with the ' + A('network.html', 'NMEA / AIS decoder') + ' to see what the radar is actually receiving.']) + NOTE
    ],
    ['tt', '🎯', 'Target tracking (TT / ARPA) & performance', () =>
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
      H('Performance monitor and picture checks') + L([
        'Use the <b>performance monitor</b> regularly and when a picture looks weak; compare with the value recorded at installation or after the last magnetron change (maker scale).',
        'Watch heading line alignment against a known transit or a well-defined object right ahead – a misaligned heading line shows as a bearing error. Correction is via the maker’s installation menu.',
        'Check the range calibration and that no sector shows a shadow or a lost bearing.',
        'Keep a log of magnetron hours, performance monitor readings and service visits – useful for trending and for survey.']) + NOTE
    ],
    ['ecdis', '🖥️', 'ECDIS: system & functions', () =>
      `<p>An <b>ECDIS</b> is only an ECDIS when it is <b>type-approved</b> (IMO ECDIS performance standard MSC.232(82), tested to IEC 61174) and runs <b>official ENCs</b> that are kept up to date. A chart plotter or an ECDIS in “ECS” mode does not satisfy SOLAS chart carriage.</p>` +
      H('Typical installation') + L([
        'Two ECDIS workstations (master and back-up), each with its own processor, monitor, keyboard / trackball, and sensor interfaces.',
        'Connections to GNSS, gyro, log, AIS, radar (overlay / target data), echo sounder and, often, the autopilot / track control system and the VDR.',
        'LAN between workstations for route, chart and permit synchronisation – part of the vessel’s OT network, see the ' + A('cyber.html', 'Cyber &amp; OT Security guide') + '.',
        'Power from the ship’s supplies as required by SOLAS / class, commonly via a UPS so that a supply changeover does not stop the system.']) +
      H('Key functions') + L([
        'Route planning and route checking against the safety contour and safety depth set by the navigator.',
        'Route monitoring with own-ship position, vector, past track and the route.',
        'Display base / standard / all information categories, day / dusk / night palettes – per IHO S-52 presentation.',
        'Recording of the voyage track and of chart cells used, as required by the performance standard.']) +
      H('Alarms and indications (examples per the ECDIS performance standard)') + TB(['Alert', 'Typical cause'], [
        ['Crossing safety contour', 'Ship’s vector / look-ahead approaching the navigator’s safety contour'],
        ['Deviation from route (cross-track)', 'Ship off the planned track beyond the set limit'],
        ['Positioning system failure', 'GNSS input lost, invalid or unreliable'],
        ['Approach to critical point / waypoint', 'Wheel-over or waypoint approach'],
        ['Different geodetic datum', 'Position input not in WGS 84 (the ENC datum)'],
        ['Area with special conditions', 'Entering a restricted / special area defined in the chart'],
        ['Heading / speed sensor failure', 'Gyro or log input lost or invalid'],
        ['Chart not up to date / not official data', 'Missing updates, expired permit, or non-ENC chart displayed']]) + NOTE
    ],
    ['enc', '📦', 'ENC charts, permits & updates', () =>
      H('The IHO standards') + TB(['Standard', 'What it is'], [
        ['IHO S-57', 'Data transfer standard and product specification for ENC cells – the chart data itself'],
        ['IHO S-63', 'Data protection scheme – ENCs are encrypted and signed; the ECDIS needs a user permit and cell permits to open them'],
        ['IHO S-52', 'Presentation – symbols, colours and display rules (presentation library) the ECDIS must use'],
        ['IHO S-64', 'Test datasets used to test ECDIS for type approval and to check ECDIS behaviour'],
        ['IHO S-100 / S-101', 'Next-generation framework and ENC product specification; ECDIS capability is being introduced in steps – follow maker and flag guidance']]) +
      H('How ENC licensing works (S-63)') + L([
        'Each ECDIS has a unique <b>user permit</b> (from its maker) identifying the installation.',
        'The chart distributor issues <b>cell permits</b> (a permit file) for the cells licensed for that user permit, each with an expiry.',
        'The ECDIS must hold the current <b>scheme administrator (SA) certificate / public key</b> to verify cell signatures; if it is outdated, signature errors appear.',
        'Cells are delivered as base cells (.000) with sequential update files (.001, .002 …); updates must be applied in sequence.']) +
      H('Update routine – ETO / navigator interface') + L([
        'Updates arrive by email, satellite download, or physical media from the distributor – usually weekly in line with Notices to Mariners (common practice – confirm with company procedure).',
        'Load permits first, then base cells / updates; check the update report for errors and the chart status for “up to date”.',
        'Load the same data on both ECDIS units (or synchronise via LAN as the maker intends).',
        'Use <b>dedicated, scanned media</b> only; never connect the ECDIS to general internet browsing – see the ' + A('cyber.html', 'Cyber &amp; OT Security guide') + '.',
        'Temporary and Preliminary notices and navigational warnings are handled by the navigators as manual updates or overlays per company procedure.']) + NOTE
    ],
    ['ecdisops', '🔁', 'ECDIS: backup, software & power', () =>
      H('Back-up arrangements') + L([
        'SOLAS V/19 requires an <b>appropriate back-up arrangement</b> where ECDIS is used to meet the chart carriage requirement. The most common arrangements are a <b>second, independent ECDIS</b> or an <b>appropriate folio of up-to-date paper charts</b>, as accepted by the flag Administration.',
        'A second ECDIS used as back-up should have an independent power supply and independent GNSS position source where the flag / class require it – confirm against the ship’s approved documentation.',
        'The back-up must be kept up to date with the same charts, permits and routes as the master unit, and tested regularly.']) +
      H('Software maintenance and IHO standards compatibility') + L([
        'ECDIS software must remain compatible with the current IHO standards (S-52 presentation library, S-63, S-57 / S-101 as applicable). When IHO standards are revised, makers issue updates and flag / IMO guidance sets the expectation.',
        'An ECDIS with outdated software may display charts incorrectly or miss features – IMO has issued circulars on ECDIS operating anomalies and on maintenance of ECDIS software; follow the maker’s bulletins.',
        'Use the IHO check dataset / test procedure (where the maker or flag recommends it) after software updates to confirm the presentation library is current.',
        'Software updates normally by the maker’s service engineer or under the maker’s remote / documented procedure; record version numbers before and after.',
        'Keep a record of ECDIS software and presentation library versions on board – PSC and auditors ask for it.']) +
      H('Power and interfaces') + L([
        'Supply from main and emergency sources as required by SOLAS / class; UPS fitted as common practice so that a blackout / changeover does not reboot the ECDIS.',
        'Check UPS battery condition and alarm routing (common practice – confirm with maker / company procedure).',
        'Interfaces to autopilot (track control) and VDR must be re-tested after any software change.']) + NOTE
    ],
    ['ais', '📶', 'AIS (class A)', () =>
      `<p>A <b>class A AIS</b> transponder (type-approved to IEC 61993-2, IMO AIS performance standard) transmits and receives on the maritime VHF data link using self-organising TDMA (SOTDMA) per <b>ITU-R M.1371</b>. The two default channels are <b>AIS 1 (161.975 MHz)</b> and <b>AIS 2 (162.025 MHz)</b> (ITU-R M.1371).</p>` +
      H('What is transmitted') + TB(['Data group', 'Contents', 'Entered / source'], [
        ['Static', 'MMSI, IMO number, call sign and name, length and beam, type of ship, location of the position-fixing antenna on board', 'Entered at installation (by technician); update only on change of ship particulars'],
        ['Dynamic', 'Position with accuracy indication and integrity status, UTC time, COG, SOG, heading, navigational status, rate of turn', 'Automatically from sensors; navigational status set by the officer of the watch'],
        ['Voyage-related', 'Draught, hazardous cargo type, destination and ETA, (route plan optional)', 'Entered manually by the bridge for each voyage'],
        ['Safety-related messages', 'Short text messages', 'Manually as needed']]) +
      H('Reporting intervals (ITU-R M.1371, class A)') + TB(['Ship condition', 'Dynamic report interval'], [
        ['At anchor or moored and not moving faster than 3 knots', '3 minutes'],
        ['0–14 knots', '10 seconds (3 1/3 s when changing course)'],
        ['14–23 knots', '6 seconds (2 s when changing course)'],
        ['Over 23 knots', '2 seconds'],
        ['Static and voyage-related data', 'Every 6 minutes, or on change / request']]) +
      H('Installation points the ETO should know') + L([
        '<b>GNSS</b>: the transponder has an <b>internal GNSS receiver</b> used for timing (slot synchronisation) and as a fallback position source; the <b>external</b> ship’s GNSS normally provides the transmitted position via IEC 61162. Antenna positions for internal and external sources are entered separately.',
        '<b>Heading</b> from the gyro and <b>ROT</b> where available are required inputs – a missing heading is a common survey finding.',
        '<b>Pilot plug</b>: a pilot input / output port near the conning position so a pilot’s portable unit can use the ship’s AIS data (IEC 61993-2 and IMO guidance).',
        '<b>Outputs</b>: VDM (other ships) and VDO (own ship) sentences to radar, ECDIS and VDR.',
        'A <b>dedicated VHF antenna</b> with good separation from other VHF and GNSS antennas; a high VSWR or damaged cable reduces range.',
        'The <b>minimum keyboard and display (MKD)</b> shows alarms, own data and a target list; it must stay on and accessible to the watch.']) +
      H('AIS-SART and AIS MOB / EPIRB-AIS') + L([
        'An <b>AIS-SART</b> (search and rescue transmitter) transmits AIS position reports from a survival craft; it shows on AIS displays, radar and ECDIS as a SART symbol.',
        'AIS-SART identities begin with <b>970</b>, AIS MOB devices with <b>972</b> and EPIRB-AIS with <b>974</b> (ITU-R M.585).',
        'An AIS-SART may be carried instead of a radar SART under SOLAS / GMDSS rules – it relies on other ships’ AIS receivers rather than X-band radar.',
        'Test only in the maker’s test mode, which uses a test status so it is not treated as a real distress; follow the maker’s instructions.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'The <b>bridge interface diagram</b>: which gyro, log and GNSS feed which radar, ECDIS, AIS, autopilot and VDR, and via which distribution units / splitters – see the ' + A('navsensors.html', 'Gyro, GNSS &amp; Navigation Sensors guide') + '.',
        'The basics of IEC 61162 / NMEA 0183 sentences (talker, sentence type, checksum) and how to listen to a line with a serial adapter – see ' + A('network.html', 'Network &amp; Serial Calculators') + ' and ' + A('indcomms.html', 'Industrial Communications') + '.',
        'Radar: X-band vs S-band, magnetron vs solid-state, where the transceiver is, how the interswitch is set, how to read TX hours and run the performance monitor.',
        'How to make a radar <b>safe for work aloft</b>: transmit off, scanner safety switch, isolation and tag, permit for working aloft, RF hazard distance from the manual.',
        'ECDIS: the user permit, permit files, SA certificate, update loading, chart status checks, software / presentation library versions and the back-up arrangement on your ship.',
        'AIS: static data correctness (MMSI, IMO, name, call sign, dimensions, antenna positions), sensor inputs, pilot plug, and the <b>annual AIS test</b> report.',
        'Power supplies for each unit, including UPS and emergency supply routing.',
        'What you may do yourself and what is maker-only (installation menus, heading-line and offset settings, software updates) – and to record every change.',
        'Cyber hygiene for ECDIS and bridge networks: controlled USB use, no unauthorised software, logs – see the ' + A('cyber.html', 'Cyber &amp; OT Security guide') + '.',
        'Links with BNWAS, VDR and autopilot – see the ' + A('bridgesys.html', 'Autopilot, BNWAS, VDR &amp; Navigation Lights guide') + '.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & testing', () =>
      TB(['Interval', 'Task'], [
        ['Annually (SOLAS V/18; IMO MSC.1/Circ.1252 Guidelines on annual testing of AIS)', 'AIS annual test by an approved surveyor or an approved testing / servicing facility; test report kept on board'],
        ['Per Cargo Ship Safety Equipment / Passenger Ship Safety survey (SOLAS)', 'Radar, ECDIS and AIS examined and function-tested by the surveyor as part of the statutory survey'],
        ['On each update cycle (common practice: weekly per Notices to Mariners – confirm with company procedure)', 'ENC updates and permits loaded on both ECDIS; chart status checked; update log kept'],
        ['Daily / each watch (common practice – confirm with maker / company procedure)', 'Radar picture and heading line check, sensor status pages, AIS MKD alarms, ECDIS sensor and chart status'],
        ['Weekly / monthly (common practice – confirm with maker / company procedure)', 'Radar performance monitor reading logged; ECDIS back-up unit check; interswitch paths tested; UPS alarms checked'],
        ['Periodically (maker’s recommended hours)', 'Magnetron replacement; turning unit motor brushes (where fitted), gearbox oil / grease and bearing check per maker'],
        ['Periodically (common practice – confirm with maker / company procedure)', 'Clean antenna radiating face; inspect waveguide / cable glands and flanges; check AIS and GNSS antenna cables and connectors'],
        ['When the maker or IHO issues a change', 'ECDIS software / presentation library update, then re-check interfaces and presentation (IHO check dataset where recommended)'],
        ['After any repair or sensor change', 'Re-check heading line, sensor sources, AIS static data and antenna positions, ECDIS alarms; record in the log']]) +
      H('Good practice') + L([
        'Keep a navigation-equipment log: radar TX hours and performance monitor values, ECDIS software versions and update history, AIS data changes and test reports.',
        'Never change AIS static data (MMSI, IMO number) except on a documented change of ship particulars.',
        'Store spare magnetron, fuses and lamps as recommended by the maker; a magnetron is a fragile, magnetic item – store away from other magnetic items and handle per maker.']) + NOTE
    ],
    ['trouble', '🧰', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely causes', 'Checks / actions'], [
        ['Radar: no video, sweep rotating', 'Transceiver not transmitting (standby, TX inhibit, magnetron or modulator fault), waveguide / cable fault, receiver fault, interswitch set wrong', 'Check TX status and alarms, interswitch selection, TX hours and performance monitor; check waveguide / cable; call maker service for transceiver faults'],
        ['Radar: weak picture, small targets missing', 'Poor tuning, ageing magnetron, dirty or iced antenna, moisture in waveguide, wrong gain / clutter settings', 'Check auto tune, performance monitor against reference, clean antenna, inspect waveguide; reset settings'],
        ['Radar: no rotation / antenna stopped', 'Safety switch open, motor supply or fuse, motor drive fault, iced or jammed antenna', 'Check safety switch and supply; inspect turning unit under isolation and permit'],
        ['Radar: heading line in wrong place / bearing error', 'Heading line offset incorrect, heading marker switch fault, gyro heading wrong', 'Compare with a transit / fixed object ahead; check gyro heading; heading-line alignment via installation menu (maker procedure)'],
        ['Radar: picture rotating / smearing, unstable north-up', 'Gyro input lost or intermittent, wrong sentence or baud, stepper / synchro converter out of step', 'Check heading source status; listen to the line with a serial adapter; re-sync converter per maker'],
        ['Radar / ECDIS heading differs from gyro', 'Gyro repeater or converter not synchronised, wrong heading source selected', 'Re-align the repeater / converter to the master gyro; check source selection'],
        ['Tracking: targets swap or are lost, vectors wrong', 'Heading or speed input error, cluttered picture, wrong stabilisation mode', 'Check heading and log status, stabilisation mode, picture quality'],
        ['ECDIS: position alarm / no position', 'GNSS antenna or receiver fault, cable, sensor selection, datum not WGS 84', 'Check GNSS status and datum, serial line, select alternative position source'],
        ['ECDIS: charts will not load / signature error', 'Expired or missing cell permit, wrong user permit, outdated SA certificate, corrupted media', 'Reload permit file, check user permit and SA certificate, use fresh media; contact distributor'],
        ['ECDIS: reboots on power changeover', 'UPS battery weak or bypassed, supply routing fault', 'Test UPS, check battery and alarms, check supply routing'],
        ['AIS: other ships see wrong name / dimensions', 'Static data entered wrongly at installation', 'Correct static data under documented procedure (password-protected)'],
        ['AIS: low range / few targets', 'Antenna or cable damaged, high VSWR, poor antenna position', 'Check VSWR on MKD / service menu, inspect antenna and connectors; replace cable if needed'],
        ['AIS: heading or position missing in own data', 'Gyro or external GNSS input lost; using internal GNSS only', 'Check sensor inputs on MKD; restore external sensor feeds']]) + NOTE
    ],
    ['survey', '🔍', 'Survey & audit points', () =>
      L([
        '<b>Statutory safety equipment survey</b>: radar(s), ECDIS and AIS working as listed in the safety equipment record; target tracking, heading and sensor inputs; interswitch; ECDIS back-up arrangement.',
        '<b>AIS</b>: current annual test report on board (SOLAS V/18; MSC.1/Circ.1252); correct static data (MMSI, IMO number, name, call sign, dimensions, antenna positions); voyage data updated; heading input present; pilot plug fitted and working.',
        '<b>ECDIS (PSC / flag / vetting)</b>: type-approval documentation; official ENCs for the voyage, up to date, with valid permits; software and presentation library current; back-up arrangement working and up to date; alarms set and not suppressed without reason; officers familiar with the specific ECDIS type (company familiarisation records).',
        '<b>Radar</b>: picture quality, heading line alignment, performance monitor, tracking and AIS display, both radars and interswitch working, SART detection with X-band.',
        '<b>Records</b>: navigation-equipment defects and repairs, service reports, ENC update log, software version records.',
        '<b>Safety</b>: RF radiation hazard warnings, scanner safety switch, permit-to-work records for work aloft.',
        '<b>Cyber</b>: control of USB / removable media and remote access to ECDIS and bridge networks (company cyber risk management under the ISM Code).']) + NOTE
    ],
    ['refs', '📚', 'References', () =>
      TB(['Document', 'What this guide uses it for'], [
        ['SOLAS Chapter V – Safety of Navigation (Regulations 18 and 19)', 'Carriage requirements for radar (9 GHz / 3 GHz), tracking aids, ECDIS and back-up, AIS; type approval and annual AIS test'],
        ['IEC 62388 – Maritime navigation and radiocommunication equipment and systems: Shipborne radar', 'Test standard for type approval of radars to the IMO radar performance standard'],
        ['IEC 61174 – Maritime navigation and radiocommunication equipment and systems: ECDIS', 'Test standard for type approval of ECDIS'],
        ['IEC 61993-2 – Maritime navigation and radiocommunication equipment and systems: AIS – Part 2: Class A shipborne equipment', 'Class A AIS transponder requirements, pilot port, sensor inputs'],
        ['IHO S-52 / S-57 / S-63 – ECDIS presentation, ENC data transfer standard, data protection scheme', 'ENC data, encryption and permits, presentation library'],
        ['ITU-R M.1371 – Technical characteristics for an AIS using TDMA in the VHF maritime mobile band', 'AIS channels, SOTDMA, reporting intervals']]) +
      `<p>Also referred to in the text: IMO MSC.192(79) (radar performance standard – warm-up and standby times, target tracking, performance monitor), IMO MSC.232(82) (ECDIS performance standard – alarms), the IMO AIS performance standard, IMO MSC.1/Circ.1252 (guidelines on annual testing of AIS), IEC 61162 series (NMEA 0183 / IEC 61162-450), IHO S-64 and S-100 / S-101, ITU-R M.585 (identities for AIS-SART, MOB and EPIRB-AIS). Makers’ manuals and the flag Administration give the actual requirements for each vessel.</p>` + NOTE
    ]
  ];
  ETO.page({
    title: 'Radar, ECDIS & AIS (Guide)', icon: '🗺️', accent: '#0f766e',
    subtitle: 'The ETO’s view of the bridge navigation core – X-band and S-band radar, magnetron and solid-state transceivers, scanner and interswitch, target tracking, type-approved ECDIS with ENC charts and permits, back-up and software maintenance, and the class A AIS transponder – with maintenance, troubleshooting and survey points.',
    refs: ['SOLAS Ch. V', 'IEC 62388', 'IEC 61174', 'IEC 61993-2', 'IHO S-52 / S-57 / S-63', 'ITU-R M.1371'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
