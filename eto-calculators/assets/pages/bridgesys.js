(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const NOTE = '<p>General guidance only. SOLAS, COLREG, the flag Administration, class rules, the IMO performance standards, the type-approval documents and the maker’s manuals always govern. Items labelled “common practice” must be confirmed with the maker / company procedure.</p>';

  const S = [
    ['overview', '🚢', 'Overview', () =>
      `<p>This guide covers four bridge systems that the ETO is usually expected to keep working: the <b>autopilot</b> (heading / track control system), the <b>bridge navigational watch alarm system (BNWAS)</b>, the <b>voyage data recorder (VDR / S-VDR)</b> and the <b>navigation lights</b> and their control panel. They are navigation equipment under <b>SOLAS Chapter V</b>; navigation light characteristics come from <b>COLREG</b> (the Rules and Annex I).</p>` +
      H('Where each system sits') + TB(['System', 'Main purpose', 'Key source'], [
        ['Heading / track control (autopilot)', 'Automatically keeps a set heading or a planned straight track; commands the steering gear', 'SOLAS V/19 (carriage), V/24 (use), IMO performance standards for heading and track control systems'],
        ['BNWAS', 'Monitors bridge activity and raises alarms if the officer of the watch does not respond', 'SOLAS V/19 (carriage), IMO Res. MSC.128(75), IEC 62616'],
        ['VDR / S-VDR', 'Records ship data, bridge audio and VHF in a protected capsule for incident investigation', 'SOLAS V/18 (annual test), V/20 (carriage), IMO VDR performance standard, IEC 61996-1'],
        ['Navigation lights', 'Shows the vessel’s status and aspect to other vessels at night / restricted visibility', 'COLREG Rules and Annex I, class rules for the panel and supplies']]) +
      H('Typical interfaces') + L([
        'Gyro / THD heading, speed log and GNSS feed the autopilot, VDR and ECDIS – see the ' + A('navsensors.html', 'Gyro, GNSS & Navigation Sensors guide') + '.',
        'In track control the route and cross-track data come from <b>ECDIS</b> – see the ' + A('radarecdis.html', 'Radar, ECDIS & AIS guide') + '.',
        'The autopilot sends rudder orders to the steering gear control system and receives rudder angle feedback – see the ' + A('steering.html', 'Steering Gear guide') + '.',
        'The BNWAS is often switched to automatic mode by the autopilot status signal.',
        'The VDR records data from nearly all of the above plus bridge microphones and VHF audio; its reserve power and the bridge UPS are covered in the ' + A('upsguide.html', 'Battery & UPS guide') + '.',
        'Helideck and obstruction lights on offshore units are covered in the ' + A('lightingguide.html', 'Lighting Systems guide (helideck & obstruction lights)') + '.']) + NOTE
    ],
    ['autopilot', '🧭', 'Autopilot: heading & track control', () =>
      `<p>The autopilot is formally a <b>heading control system (HCS)</b> or a <b>track control system (TCS)</b>. SOLAS V/19 requires ships of <b>10,000 GT and upwards</b> to have a heading or track control system, or other means, to automatically control and keep to a heading and/or straight track. IMO has adopted separate performance standards for heading control systems and for track control systems.</p>` +
      H('Heading control vs track control') + TB(['Item', 'Heading control (HCS)', 'Track control (TCS)'], [
        ['Controls', 'Ship’s heading to a set course', 'Ship’s position along a planned track (cross-track error) and heading'],
        ['Main inputs', 'Heading (gyro / THD), speed (for adaptive gain), rudder feedback', 'As HCS plus position (GNSS via ECDIS), route / waypoints, cross-track data from ECDIS'],
        ['Course changes', 'Set by the officer on the autopilot', 'Follows the planned route; turns at waypoints per the route data (with warning before the turn)'],
        ['Typical alarms', 'Off-heading, heading sensor failure, power / system failure', 'As HCS plus off-track (cross-track limit), position sensor failure, end of track, ECDIS / data failure'],
        ['Fallback on sensor loss', 'Alarm; officer takes over', 'Alarm; usually falls back to heading control or requires manual takeover (maker)']]) +
      H('Inputs and outputs (generic)') + L([
        '<b>Heading</b> – gyro or transmitting heading device (THD); a heading monitor compares two heading sources where fitted.',
        '<b>Speed</b> – speed log or GNSS speed; used to adapt rudder gain to the ship’s speed.',
        '<b>Position / route</b> – for track control only, normally via ECDIS.',
        '<b>Rudder order</b> – output to the steering gear control (analogue signal, solenoid valve commands or serial bus, depending on maker).',
        '<b>Rudder feedback</b> – rudder angle transmitter (follow-up unit) back to the autopilot; independent of the SOLAS rudder angle indicator.',
        '<b>Status outputs</b> – autopilot in use (often to BNWAS and VDR), alarms to the bridge alert / alarm system.']) +
      H('Control settings the officer adjusts') + L([
        'Rudder (proportional gain), counter-rudder (derivative), weather / yaw band, rudder limit and rate-of-turn or radius limit – names vary with maker.',
        'Adaptive autopilots tune these automatically from speed and ship response; manual parameters remain available on most models.',
        'Poor settings give excessive rudder activity, wear of the steering gear and higher fuel use – a navigational matter, but often reported to the ETO as a “fault”.']) +
      H('Off-heading alarm') + L([
        'Raised when the actual heading deviates from the set heading by more than an adjustable limit (value set by the navigators within the range the maker allows).',
        'It is a monitoring alarm – it does not take control. A persistent off-heading alarm in calm weather points to a steering gear, feedback or heading sensor problem.']) + NOTE
    ],
    ['steering', '🔁', 'Steering interface & changeover', () =>
      `<p>The autopilot is one of several steering control modes selected on the bridge steering console. The steering gear itself, its power units and SOLAS II-1 requirements are in the ${A('steering.html', 'Steering Gear guide')}.</p>` +
      H('Steering modes (generic)') + TB(['Mode', 'How the rudder is commanded'], [
        ['Autopilot (heading / track)', 'Autopilot computes the rudder order from heading / track error and drives the steering gear via follow-up control'],
        ['Hand (follow-up, FU)', 'Helmsman sets a rudder angle with the wheel or tiller; the system moves the rudder to that angle using rudder feedback'],
        ['Non-follow-up (NFU)', 'Push-buttons or lever run the rudder port / starboard directly while held; no angle feedback in the loop – the backup mode'],
        ['Local / emergency (steering gear room)', 'Control from the steering gear compartment, as required by SOLAS II-1/29 – see the Steering Gear guide']]) +
      H('SOLAS V/24 – use of heading and/or track control systems') + L([
        'In areas of high traffic density, in restricted visibility and in all other hazardous navigational situations, where heading and/or track control systems are in use it shall be possible to establish <b>manual control of the ship’s steering immediately</b>.',
        'In those circumstances the officer in charge of the navigational watch shall have available without delay the services of a <b>qualified helmsperson</b> ready to take over.',
        'The changeover from automatic to manual steering and vice versa shall be made by, or under the supervision of, a <b>responsible officer</b>.',
        'The <b>manual steering shall be tested</b> after prolonged use of heading and/or track control systems, and before entering areas where navigation demands special caution.']) +
      H('SOLAS V/25 and V/26') + L([
        '<b>V/25</b>: in areas where navigation demands special caution, ships shall have more than one steering gear power unit in operation when such units are capable of simultaneous operation.',
        '<b>V/26</b>: steering gear checks and tests within 12 hours before departure, and emergency steering drills at least once every three months – details in the ' + A('steering.html', 'Steering Gear guide') + '.']) +
      H('What the ETO looks at in the interface') + L([
        'Mode selector switch contacts and relays – a worn contact can leave the autopilot “in command” but with no rudder output, or block NFU.',
        'Rudder feedback unit: mechanical linkage, zero alignment and signal; a misaligned feedback unit gives a standing rudder offset.',
        'Separate supplies for the autopilot and the steering control systems; failure alarms on each.',
        'Override / takeover function where fitted (e.g. turning the wheel or operating the NFU tiller overrides the autopilot) – test as part of steering checks.']) + NOTE
    ],
    ['bnwas', '⏰', 'BNWAS', () =>
      `<p>The <b>bridge navigational watch alarm system (BNWAS)</b> monitors bridge activity and detects operator disability that could lead to marine accidents. It first alerts the officer of the watch and, if he or she does not respond, alerts the master or another qualified officer. Performance standard: <b>IMO Resolution MSC.128(75)</b>; test standard: <b>IEC 62616</b>.</p>` +
      H('Carriage (SOLAS V/19)') + L([
        'Required on cargo ships of <b>150 GT and upwards</b> and on <b>passenger ships irrespective of size</b>, with phased-in dates for existing ships set out in the regulation.',
        'SOLAS V/19 requires the BNWAS to be <b>in operation whenever the ship is underway at sea</b>.']) +
      H('Operating modes (MSC.128(75))') + TB(['Mode', 'Function'], [
        ['Automatic', 'BNWAS becomes active automatically when the heading or track control system is engaged, and is inhibited when it is not'],
        ['Manual ON', 'BNWAS is in operation constantly'],
        ['Manual OFF', 'BNWAS does not operate under any circumstances']]) +
      `<p>The mode selector and the dormant-period setting should be protected so that only the master (or someone authorised by the master) can change them – typically by key or password.</p>` +
      H('Dormant period and alarm stages (MSC.128(75))') + TB(['Stage', 'What happens', 'Timing per MSC.128(75)'], [
        ['Dormant period', 'OOW must show activity (reset) within this period', 'Adjustable from 3 min to 12 min'],
        ['Stage 1 – visual', 'Visual indication on the bridge when the dormant period has elapsed', 'At the end of the dormant period'],
        ['Stage 1 – audible', 'First-stage audible alarm on the bridge if not reset', '15 s after the visual indication'],
        ['Stage 2', 'Remote audible alarm in the back-up officer’s and/or master’s location', '15 s after the first-stage audible alarm'],
        ['Stage 3', 'Remote audible alarm at the locations of further crew members capable of taking corrective action', '90 s after the second-stage alarm; on larger vessels it may be set at installation to a longer value, up to 3 min']]) +
      H('Reset and emergency call') + L([
        'Reset is by a deliberate single operator action on the bridge – dedicated reset push-buttons at the conning positions, and optionally by acknowledging other bridge equipment interfaced to the BNWAS or by approved motion sensors.',
        'Continuous activation of a reset device must not prevent the alarm sequence (a stuck or taped-down button must not silence the system).',
        'An <b>emergency call</b> function lets the OOW immediately initiate the remote alarms to call for assistance.',
        'Reset devices should be placed so that the OOW must be at a proper lookout / conning position to reach them – their positions are set at installation and checked by the surveyor.']) + NOTE
    ],
    ['vdr', '📼', 'VDR / S-VDR & data preservation', () =>
      `<p>The <b>voyage data recorder (VDR)</b> keeps a secure, retrievable record of the position, movement, physical status, command and control of the ship over the period leading up to and following an incident. The <b>simplified VDR (S-VDR)</b> records a reduced data set and was allowed for certain existing cargo ships. Carriage is in <b>SOLAS V/20</b> (passenger ships, and ships other than passenger ships of 3,000 GT and upwards, with construction-date conditions in the regulation). Test standard: <b>IEC 61996-1</b>.</p>` +
      H('Main components') + TB(['Component', 'Function'], [
        ['Main / concentrator unit', 'Collects sensor data, audio and radar / ECDIS images; time-stamps and writes to the storage media'],
        ['Fixed protective capsule', 'Hardened capsule on deck built to survive fire, impact, penetration and deep-water pressure; carries an underwater locating device'],
        ['Float-free capsule', 'Released and floats free if the ship sinks; fitted with means of indicating its location (required on VDRs to the current IMO performance standard)'],
        ['Long-term recording medium', 'Internal storage giving a longer recording period, accessible from inside the ship (current performance standard)'],
        ['Bridge microphones', 'Placed so that conversation at the workstations (conning position, radar, chart table, radio, bridge wings) is recorded'],
        ['Dedicated reserve power source', 'Battery that keeps the VDR recording bridge audio for 2 hours after loss of ship’s power, after which recording stops automatically'],
        ['Playback / download interface', 'Network or USB port and software for saving and replaying data']]) +
      H('Data items recorded (generic)') + L([
        'Date and time, ship’s position, speed and heading (from GNSS, log and gyro).',
        'Bridge audio from the microphones and VHF communications.',
        'Radar picture and ECDIS display (as fitted), AIS data.',
        'Echo sounder depth, main alarms on the bridge, rudder order and response, engine / propeller orders and response.',
        'Status of hull openings and watertight and fire doors, wind speed and direction, and other items where the sensors are fitted – the exact list depends on the performance standard the VDR was approved to.']) +
      H('Annual performance test (SOLAS V/18)') + L([
        'The VDR system, <b>including all sensors</b>, shall be subjected to an <b>annual performance test</b> conducted by an <b>approved testing or servicing facility</b> to verify the accuracy, duration and recoverability of the recorded data. The same applies to the S-VDR.',
        'The test also checks the protective enclosures and the devices fitted to aid location. A certificate of compliance is issued and kept on board for the surveyor.']) +
      H('Recording periods and other numbers') + `<p>Minimum recording durations, capsule survival tests and locator-beacon details depend on the performance standard the unit was approved to (older and newer VDRs differ). Take them from the type-approval certificate and maker’s manual rather than from memory.</p>` +
      H('Data download and preservation after an incident') + L([
        'The VDR records in a <b>rolling loop</b>: older data is overwritten. After an incident (collision, grounding, fire, serious machinery failure, near miss as company procedure requires) the data must be <b>saved promptly</b> before it is overwritten.',
        'Use the VDR’s <b>save / data-protect</b> function (often a key-switch or button on the bridge panel) as instructed in the master’s / company emergency procedure – the master decides; the ETO assists.',
        'Do <b>not</b> switch off, reset, reboot or remove storage from the VDR after an incident unless instructed – it may destroy evidence.',
        'Make a backup copy to an external medium if the procedure requires, using the maker’s software; record date, time and who did it.',
        'Keep the VDR powered and recording; the investigating authority or company may require the original unit or capsule.',
        'Note the time of the incident relative to VDR time – check the VDR clock is synchronised to GNSS time.',
        'Ownership and access to the data are governed by flag State / investigation rules and company policy – do not hand data to third parties without authority.']) +
      H('Why this matters for maintenance') + L([
        'A VDR that has been showing a fault alarm for weeks, a dead microphone or a missing sensor input means missing evidence when it is needed.',
        'Treat VDR alarms as defects to be fixed and reported, not as nuisance alarms.']) + NOTE
    ],
    ['bam', '🔔', 'Bridge alert management (BAM)', () =>
      `<p><b>Bridge alert management (BAM)</b> is the IMO concept for harmonised handling of alerts on the bridge (IMO performance standards for BAM, Res. MSC.302(87)). Its aim is to reduce alarm overload and give the OOW a consistent way to see, prioritise and acknowledge alerts from different equipment.</p>` +
      H('Concept') + L([
        'Alerts are classified by priority: <b>emergency alarm</b>, <b>alarm</b>, <b>warning</b> and <b>caution</b>.',
        'Equipment sends alerts to a central alert management function (often a dedicated BAM display or integrated in the INS), which presents them consistently.',
        'Acknowledgement and silencing are handled in a harmonised way, and responsibility for an alert can be transferred between equipment and the central display, depending on the alert category.',
        'Newer autopilots, BNWAS, radars and ECDIS approved to BAM-related standards exchange alerts over the bridge network; older equipment uses simple dry contacts to an alarm panel.']) +
      H('ETO relevance') + L([
        'When replacing one bridge unit with a newer model, check how its alerts are handled by the existing alarm panel / BAM system – a mismatch can lose alarms or create repeated unacknowledged alerts.',
        'Interface details (sentence formats, contacts, network) come from the makers’ interface documents.']) + NOTE
    ],
    ['navlights', '💡', 'Navigation lights & panel', () =>
      `<p>The navigation lights required by <b>COLREG</b> show the vessel’s type, size, status and aspect to other vessels. The Rules (Part C) say which lights are shown; <b>COLREG Annex I</b> (Positioning and technical details of lights and shapes) gives their positioning, vertical and horizontal sectors, colour specification and intensity. Light characteristics must therefore come from COLREG and the lantern type approval – never from guesswork.</p>` +
      H('Main COLREG lights (Rule 21 arcs, Rule 22 ranges for vessels of 50 m or more)') + TB(['Light', 'Colour / arc (COLREG Rule 21)', 'Minimum visibility, vessel ≥ 50 m (Rule 22)'], [
        ['Masthead light', 'White, 225° forward', '6 nautical miles'],
        ['Sidelights', 'Green starboard, red port, each 112.5°', '3 nautical miles'],
        ['Sternlight', 'White, 135° aft', '3 nautical miles'],
        ['Towing light', 'Yellow, 135° aft', '3 nautical miles'],
        ['All-round light (e.g. anchor, NUC, RAM)', 'White, red or green as required, 360°', '3 nautical miles']]) +
      `<p>Smaller vessels have shorter required ranges (COLREG Rule 22). Exact cut-off angles, vertical sector requirements and intensity calculation are in Annex I.</p>` +
      H('Navigation light control panel') + L([
        'COLREG lights (masthead, sidelights, stern, anchor, NUC / RAM, towing, etc.) are controlled from a dedicated <b>navigation light control panel</b> on the bridge.',
        'Typically <b>two independent supplies</b>: one from the MSB and one from the ESB (or main + emergency), with automatic or manual changeover (class rules govern).',
        'Each main navigation light circuit has a <b>failure alarm</b> (lamp / circuit failure detected by current monitoring) – audible and visual on the bridge.',
        'Many lanterns are <b>double</b> (two lamps or two LED modules, primary and spare) selectable from the panel.',
        'The <b>“not under command” (NUC)</b> lights, restricted-in-ability-to-manoeuvre lights and other signal lights are also switched from the panel (or an adjacent signal light panel).']) +
      H('Signal lights') + L([
        'Morse / daylight signalling lamp (with independent battery supply on many ships).',
        'Signal mast lights, “not under command” lights, deck and Suez / Panama canal lights.',
        'Whistle lights and other special signals as fitted.']) +
      `<p>Helideck and obstruction lights on offshore units are in the ${A('lightingguide.html', 'Lighting Systems guide (helideck & obstruction lights)')}.</p>` + NOTE
    ],
    ['lanterns', '🏮', 'Lanterns & LED retrofit', () =>
      H('Lantern types (generic)') + TB(['Type', 'Notes'], [
        ['Single incandescent lantern', 'One lamp per lantern; failure alarmed by the panel; lamp of the type and wattage stated in the lantern’s type approval'],
        ['Double (duplex) incandescent lantern', 'Two lamps / two lanterns stacked; primary and spare selected from the panel, sometimes with automatic changeover on failure'],
        ['LED lantern', 'Long life, low power; built-in driver; must be type-approved as a COLREG navigation light – colour and intensity are part of the approval'],
        ['Double LED lantern', 'Two independent LED modules in one housing, primary and spare, each with its own supply circuit']]) +
      H('Rules when replacing a lamp or lantern') + L([
        'A navigation lantern is type-approved together with its light source. Fit only the lamp type and rating marked on the lantern – a different lamp changes intensity and colour and can invalidate the approval.',
        'Keep the lens and coloured filter clean and undamaged; a cracked or faded filter changes the colour.',
        'Check the lantern is mounted level and in its correct position / orientation, so the horizontal and vertical sectors are as Annex I requires.']) +
      H('LED retrofit – the alarm problem') + L([
        'Classic panels detect a failed lamp by <b>current monitoring</b>, set for the current of an incandescent lamp.',
        'An LED lantern draws a <b>much lower current</b>. A panel designed for incandescent lamps may see the LED current as “lamp failed” all the time, or – worse – may <b>not detect</b> when an LED lantern fails, so a dark light goes unalarmed.',
        'Therefore: use <b>type-approved LED lanterns</b> together with a <b>compatible panel</b> (or a panel modification approved by the maker / class) whose failure detection suits the low LED current.',
        'After retrofit, <b>prove the alarm</b>: disconnect each lantern (or its LED module) in turn and confirm the panel gives the failure alarm.',
        'Mixed systems (some LED, some incandescent) need each channel set for its own lantern type – follow the panel maker’s settings.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'How each <b>steering mode</b> (autopilot, FU, NFU, local) is selected and what the selector physically switches; where the autopilot rudder order and rudder feedback are wired.',
        'The SOLAS V/24 duties around manual steering – the officer decides the changeover; the ETO makes sure the changeover and manual modes actually work.',
        'Which <b>heading, speed and position sources</b> feed the autopilot, and what happens on loss of each.',
        'BNWAS: modes, protected settings, reset device locations, where the stage 2 and stage 3 alarms sound, and the timings in MSC.128(75).',
        'VDR: where the main unit, capsules, microphones and reserve battery are; how to read its alarm / self-test log; how to save data after an incident.',
        'That the VDR annual performance test is done by an <b>approved</b> testing or servicing facility (SOLAS V/18) – the ETO prepares and assists, but does not issue the certificate.',
        'Navigation light panel: both supplies, the changeover, which lanterns are double, and how failure detection works – especially after LED retrofit.',
        'Spare lamps / LED modules of the <b>approved</b> type are carried, and spare fuses for the panel.',
        'How alerts from these systems reach the bridge alarm panel or BAM system.',
        'Never leave a navigation system disabled or alarmed without logging it, informing the master and raising a defect report.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & testing', () =>
      TB(['Interval', 'Task'], [
        ['Within 12 hours before departure', 'Steering gear checks and tests per SOLAS V/26 – includes the main and auxiliary steering control systems; the autopilot changeover is normally checked at the same time (company procedure)'],
        ['At least once every three months', 'Emergency steering drills per SOLAS V/26'],
        ['After prolonged autopilot use and before areas needing special caution', 'Test manual steering (SOLAS V/24)'],
        ['Annually', 'VDR / S-VDR performance test, including all sensors, by an approved testing or servicing facility (SOLAS V/18)'],
        ['Daily / each watch (common practice – confirm with maker / company procedure)', 'Navigation light panel lamp / alarm test before switching on; check all lights burning; VDR status / alarm display; BNWAS mode correct for the condition (in operation at sea per SOLAS V/19)'],
        ['Weekly / monthly (common practice – confirm with maker / company procedure)', 'BNWAS function test through all stages including remote alarm locations; NUC and signal lights test; signalling lamp and its battery'],
        ['Per maker (common practice – confirm with maker / company procedure)', 'VDR reserve battery and capsule components replacement (battery, locator beacon battery, hydrostatic release of float-free capsule) per the dates marked on them'],
        ['Periodically (common practice – confirm with maker / company procedure)', 'Navigation light supply changeover test (main / emergency), lantern seals and cable glands, filters and lenses, spare lamp stock'],
        ['After any steering, sensor or autopilot work', 'Check rudder feedback zero and full-angle alignment, mode changeover, off-heading alarm and autopilot output before handing back to the bridge']]) +
      H('Good practice') + L([
        'Record the results in the PMS and the log book where required; keep the VDR certificate of compliance on board.',
        'Check expiry dates on the VDR capsule items when doing rounds – they are easy to miss until the survey.',
        'After an LED retrofit, record the panel settings and the result of the lantern-failure alarm test.']) + NOTE
    ],
    ['trouble', '🧰', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely causes', 'Checks / actions'], [
        ['Autopilot engaged but rudder does not move', 'Mode selector contact fault, no steering gear power unit running, autopilot output stage or interface fault, control supply failure', 'Change to hand / NFU first (bridge safety); check pump running, selector contacts, autopilot output signal and supplies'],
        ['Ship sails with constant offset / standing rudder', 'Rudder feedback unit misaligned, weather offset, mechanical slack in feedback linkage', 'Compare rudder feedback with the independent rudder angle indicator and the actual rudder; re-zero per maker'],
        ['Frequent off-heading alarms in calm sea', 'Wrong autopilot parameters, heading sensor noise, slow steering gear, feedback fault', 'Check settings with the navigators, compare gyro sources, check steering gear response time'],
        ['Track control drops out to heading mode', 'Lost position or route data from ECDIS, GNSS fault, cross-track limit exceeded', 'Check ECDIS and GNSS status and interface; see the Radar, ECDIS & AIS guide'],
        ['Autopilot heading source alarm', 'Gyro failure, data line fault, heading monitor difference', 'Check gyro and repeater distribution; compare with magnetic / second gyro'],
        ['BNWAS not active at sea', 'Mode set to Manual OFF, or Automatic mode with autopilot not engaged', 'Inform the master; set the mode the master requires (in operation at sea per SOLAS V/19)'],
        ['BNWAS remote alarms do not sound', 'Cabin / mess unit faulty, cable or selector for the back-up officer location wrong', 'Run the full stage test; check each remote unit and the officer selector'],
        ['BNWAS can be silenced by holding the reset', 'Faulty or non-compliant reset device, wiring fault', 'Continuous activation must not stop the sequence (MSC.128(75)) – repair; raise defect'],
        ['VDR alarm: sensor or audio channel failure', 'Sensor data missing, microphone faulty, network or interface fault', 'Read the VDR status log; check the sensor’s own output; replace microphone per maker'],
        ['VDR alarm: storage / capsule fault', 'Capsule connection or medium fault, power fault, expired items', 'Check connections and status log; call the approved service – do not open the capsule'],
        ['After retrofitting LED nav lanterns, failed lights are not alarmed', 'Panel current monitoring set for incandescent lamps cannot detect the low LED current', 'Use type-approved LED lanterns with a compatible panel or approved modification; prove failure alarm on every channel'],
        ['Navigation light failure alarm with lamp burning', 'Wrong lamp rating, high-resistance connection, corroded lantern terminal, alarm setting', 'Check lamp type against lantern marking, terminals and glands, panel setting'],
        ['Lights go out on blackout', 'Changeover to the second supply not working, emergency supply fuse blown', 'Test the supply changeover; check the emergency supply circuit']]) + NOTE
    ],
    ['survey', '📋', 'Survey & audit points', () =>
      L([
        '<b>VDR certificate of compliance</b> from the annual performance test by an approved facility (SOLAS V/18) is on board and in date.',
        'VDR has no standing alarms; capsule items (batteries, release unit) are within their marked dates; microphones work.',
        'BNWAS fitted where required (SOLAS V/19), <b>in operation at sea</b>, settings protected; surveyors and PSC may ask for a demonstration including remote alarms.',
        'Autopilot: changeover to manual steering works quickly; off-heading alarm functions; records of manual steering tests (SOLAS V/24) and steering gear tests and drills (SOLAS V/26) in the log.',
        'Navigation lights: all lights shown correctly, failure alarm works for every lantern (especially after LED retrofit), both supplies available, spare lamps of the approved type on board.',
        'NUC and other signal lights operable from the panel; signalling lamp and its independent supply work.',
        'Lanterns carry type approval markings; no improvised fittings or wrong lamps.',
        'Defects that cannot be fixed are recorded, reported to the company and, where required, to flag / class – PSC may detain for inoperative required navigation equipment.']) + NOTE
    ],
    ['refs', '📚', 'References', () =>
      TB(['Document', 'What this guide uses it for'], [
        ['SOLAS Chapter V – Safety of Navigation (Regs. 18, 19, 20, 24, 25, 26)', 'VDR annual performance test (V/18), carriage of heading/track control and BNWAS and BNWAS in operation at sea (V/19), VDR carriage (V/20), use of heading/track control and manual steering (V/24), steering gear power units (V/25), steering tests and drills (V/26)'],
        ['COLREG – International Regulations for Preventing Collisions at Sea, Rules and Annex I', 'Navigation light arcs (Rule 21), visibility ranges (Rule 22), positioning and technical details of lights including sectors, colours and intensity (Annex I)'],
        ['IMO Resolution MSC.128(75) – Performance standards for a bridge navigational watch alarm system (BNWAS)', 'BNWAS modes, dormant period, alarm stages and timings, reset and emergency call'],
        ['IEC 62616 – Bridge navigational watch alarm system (BNWAS)', 'Test standard for BNWAS type approval'],
        ['IMO Resolution MSC.302(87) – Performance standards for bridge alert management', 'BAM concept and alert priorities'],
        ['IEC 61996-1 – Shipborne voyage data recorder (VDR) – Performance requirements, methods of testing and required test results', 'VDR type-approval test standard']]) +
      `<p>Also referred to in the text: the IMO performance standards for heading control systems, for track control systems and for VDRs / S-VDRs (cited by title), and SOLAS Chapter II-1 Regs. 29 and 30 for the steering gear (see the ${A('steering.html', 'Steering Gear guide')}). Class rules and the makers’ manuals give the actual values for each vessel.</p>` + NOTE
    ]
  ];
  ETO.page({
    title: 'Autopilot, BNWAS, VDR & Navigation Lights (Guide)', icon: '🚢', accent: '#4338ca',
    subtitle: 'The ETO’s view of bridge systems – heading and track control and changeover to manual steering, BNWAS modes and alarm stages, VDR / S-VDR and data preservation, bridge alert management, navigation light panels, lanterns and LED retrofit, maintenance, troubleshooting and survey points.',
    refs: ['SOLAS Ch. V', 'COLREG Annex I', 'IMO MSC.128(75)', 'IEC 62616', 'IMO MSC.302(87)', 'IEC 61996-1'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
