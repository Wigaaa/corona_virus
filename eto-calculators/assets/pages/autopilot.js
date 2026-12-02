(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const NOTE = '<p>General guidance only. SOLAS, the flag Administration, class rules, the IMO performance standards, the type-approval documents and the maker’s manuals always govern. Items labelled “common practice” must be confirmed with the maker / company procedure.</p>';

  const S = [
    ['overview', '🎯', 'Overview', () =>
      `<p>The <b>autopilot</b> is formally a <b>heading control system (HCS)</b> or a <b>track control system (TCS)</b>. It automatically keeps the ship on a set heading or along a planned straight track by sending rudder orders to the steering gear control system. The navigating officers decide when and how it is used; the ETO keeps it, its sensor inputs and its interface to the steering gear working and makes sure the changeover to manual steering always works.</p>` +
      H('Carriage and use (SOLAS Chapter V)') + L([
        '<b>SOLAS V/19</b>: ships of <b>10,000 GT and upwards</b> shall have a heading or track control system, or other means, to automatically control and keep to a heading and/or straight track.',
        '<b>SOLAS V/18</b>: the equipment must be of a type approved by the Administration to the IMO performance standards – IMO has adopted separate performance standards for heading control systems and for track control systems (test standards ISO 11674 and IEC 62065).',
        '<b>SOLAS V/24</b>: use of heading and/or track control systems – immediate manual control, qualified helmsperson available, changeover by or under a responsible officer, testing of manual steering – see the steering tab.',
        '<b>SOLAS V/25</b>: more than one steering gear power unit in operation in areas where navigation demands special caution, when the units are capable of simultaneous operation.']) +
      H('System overview') + TB(['Part', 'Function'], [
        ['Control unit / operator panel', 'Mode selection, set heading, parameters, alarms; usually on the steering console at the conning position'],
        ['Processor / steering computer', 'Compares set and actual heading (or track) and computes the rudder order'],
        ['Heading input', 'Gyrocompass or transmitting heading device (THD), often with a heading monitor comparing two sources'],
        ['Rudder order output', 'To the steering gear follow-up control (analogue signal, solenoid valve commands or serial bus, depending on maker)'],
        ['Rudder feedback unit', 'Rudder angle transmitter on the tiller / rudder stock giving the actual rudder angle back to the autopilot'],
        ['Mode / changeover switch', 'Selects autopilot, hand (follow-up), non-follow-up or other modes on the steering console']]) +
      H('Related guides') +
      `<p>Heading comes from the ${A('gyro.html', 'Gyrocompass &amp; Heading Systems')}, speed from the ${A('speedlog.html', 'Speed Log')} or ${A('gnss.html', 'GNSS Receivers')}, and in track control the route from the ${A('ecdis.html', 'ECDIS')}. The steering gear, its power units and SOLAS II-1 requirements are in the ${A('steering.html', 'Steering Gear guide')}. The BNWAS is often switched to automatic mode by the autopilot – see ${A('bnwas.html', 'BNWAS')}.</p>` + NOTE
    ],
    ['hcs', '🧭', 'Heading control', () =>
      `<p>In <b>heading control</b> the officer sets a heading; the autopilot compares it with the actual heading from the gyro / THD and moves the rudder to remove the error. Course changes are made by the officer on the autopilot panel.</p>` +
      H('Inputs and outputs (generic)') + L([
        '<b>Heading</b> – gyro or transmitting heading device (THD); a heading monitor compares two heading sources where fitted.',
        '<b>Speed</b> – speed log or GNSS speed; used to adapt rudder gain to the ship’s speed.',
        '<b>Rate of turn</b> – from the gyro / ROT sensor or calculated internally (maker).',
        '<b>Rudder order</b> – output to the steering gear control (analogue signal, solenoid valve commands or serial bus, depending on maker).',
        '<b>Rudder feedback</b> – rudder angle transmitter (follow-up unit) back to the autopilot; independent of the SOLAS rudder angle indicator.',
        '<b>Status outputs</b> – autopilot in use (often to BNWAS and VDR), alarms to the bridge alert / alarm system.']) +
      H('Control settings the officer adjusts') + L([
        'Rudder (proportional gain), counter-rudder (derivative), weather / yaw band, rudder limit and rate-of-turn or radius limit – names vary with maker.',
        'Adaptive autopilots tune these automatically from speed and ship response; manual parameters remain available on most models.',
        'Turns can be made at a set rate of turn or radius on many models, which limits heel and rudder activity.',
        'Poor settings give excessive rudder activity, wear of the steering gear and higher fuel use – a navigational matter, but often reported to the ETO as a “fault”.']) +
      H('Off-heading alarm') + L([
        'Raised when the actual heading deviates from the set heading by more than an adjustable limit (value set by the navigators within the range the maker allows).',
        'It is a monitoring alarm – it does <b>not</b> take control. A persistent off-heading alarm in calm weather points to a steering gear, feedback or heading sensor problem.']) +
      H('Other typical alarms (heading control)') + TB(['Alarm', 'Meaning'], [
        ['Heading sensor failure', 'Heading input lost or invalid – officer takes over'],
        ['Heading monitor / heading difference', 'Two heading sources differ by more than the set limit'],
        ['Power / system failure', 'Autopilot supply or processor failure'],
        ['Rudder feedback failure', 'No valid rudder angle signal (maker-dependent)']]) + NOTE
    ],
    ['tcs', '🛤️', 'Track control', () =>
      `<p>In <b>track control</b> the system keeps the ship on a planned track between waypoints, correcting for cross-track error caused by wind and current, and makes the turns at the waypoints from the route data. The route and position normally come from the ECDIS – see ${A('ecdis.html', 'ECDIS')}.</p>` +
      H('Heading control vs track control') + TB(['Item', 'Heading control (HCS)', 'Track control (TCS)'], [
        ['Controls', 'Ship’s heading to a set course', 'Ship’s position along a planned track (cross-track error) and heading'],
        ['Main inputs', 'Heading (gyro / THD), speed (for adaptive gain), rudder feedback', 'As HCS plus position (GNSS via ECDIS), route / waypoints, cross-track data from ECDIS'],
        ['Course changes', 'Set by the officer on the autopilot', 'Follows the planned route; turns at waypoints per the route data (with warning before the turn)'],
        ['Typical alarms', 'Off-heading, heading sensor failure, power / system failure', 'As HCS plus off-track (cross-track limit), position sensor failure, end of track, ECDIS / data failure'],
        ['Fallback on sensor loss', 'Alarm; officer takes over', 'Alarm; usually falls back to heading control or requires manual takeover (maker)']]) +
      H('What the ETO should check in track control') + L([
        'The ECDIS-to-autopilot interface: which unit is the track “master”, which sentences or network messages carry the route and cross-track data, and the alarms passed back.',
        'Position source and its integrity: track control depends on a valid GNSS position; a position failure must give an alarm.',
        'That the system changes over to heading control or demands manual takeover as the maker describes when the ECDIS or position data is lost – test it during commissioning and after software changes.',
        'That the officer is warned before each waypoint turn and that turns are acknowledged as the system requires.',
        'Re-test the ECDIS–autopilot interface after any ECDIS or autopilot software update.']) + NOTE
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
        '<b>V/26</b>: steering gear checks and tests within 12 hours before departure, and emergency steering drills at least once every three months – details in the ' + A('steering.html', 'Steering Gear guide') + '.',
        'SOLAS V/26 also requires simple operating instructions with a block diagram of the changeover procedures to be displayed on the bridge and in the steering gear compartment.']) +
      H('What the ETO looks at in the interface') + L([
        'Mode selector switch contacts and relays – a worn contact can leave the autopilot “in command” but with no rudder output, or block NFU.',
        'Rudder feedback unit: mechanical linkage, zero alignment and signal; a misaligned feedback unit gives a standing rudder offset.',
        'Separate supplies for the autopilot and the steering control systems; failure alarms on each.',
        'Override / takeover function where fitted (e.g. turning the wheel or operating the NFU tiller overrides the autopilot) – test as part of steering checks.',
        'Which steering system (1 / 2) the autopilot drives, and that it works on both.']) + NOTE
    ],
    ['interfaces', '🔌', 'Interfaces & dependencies', () =>
      H('Data in and out (IEC 61162 / NMEA, typical)') + TB(['Direction', 'Typical sentences / signals', 'Connected to'], [
        ['In – heading', 'HDT or THS (high update rate as the maker specifies)', 'Gyrocompass / THD'],
        ['In – rate of turn', 'ROT', 'Gyro / ROT sensor'],
        ['In – speed', 'VBW, VHW or VTG', 'Speed log / GNSS'],
        ['In – track / route (track control)', 'HTC (heading / track control command), route and cross-track data, or maker network protocol', 'ECDIS'],
        ['Out – autopilot status', 'HTD (heading / track control data), contact for “autopilot in use”', 'ECDIS, VDR, BNWAS'],
        ['In / out – rudder', 'RSA (rudder sensor angle), ROR (rudder order status), or analogue / solenoid signals', 'Rudder feedback unit, steering gear control, VDR'],
        ['Out – alerts', 'Alert sentences or dry contacts', 'Bridge alarm panel / bridge alert management']]) +
      L([
        'Sentence structure, baud rates and IEC 61162-1 / -450 are covered in ' + A('indcomms.html', 'Industrial Communications') + '; decode captured sentences (HDT, THS, ROT, RSA, VBW …) with the NMEA decoder in ' + A('network.html', 'Network &amp; Serial Calculators') + '.',
        'Heading must be high-rate and low-latency – confirm the gyro output used is the one the autopilot maker specified – see ' + A('gyro.html', 'Gyrocompass &amp; Heading Systems') + '.',
        'Alerts are presented on the bridge alarm panel or the ' + A('bam.html', 'Bridge Alert Management') + ' system where fitted.',
        'The VDR records rudder order and response and the autopilot status – see ' + A('vdr.html', 'VDR / S-VDR') + '.',
        'The BNWAS in automatic mode is activated by the “heading / track control engaged” signal – see ' + A('bnwas.html', 'BNWAS') + '.']) +
      H('Power supply') + L([
        'The autopilot and the steering control systems have their own supplies with failure alarms on the bridge; SOLAS II-1/29 sets the supply arrangements for the bridge steering control systems – see the ' + A('steering.html', 'Steering Gear guide') + '.',
        'Where the autopilot is fed from a UPS or from the steering control supply, follow the approved drawings; a supply failure must alarm and must not prevent manual steering.',
        'Know which emergency-source circuits feed the steering control and the autopilot (emergency load list / drawings).']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'How each <b>steering mode</b> (autopilot, FU, NFU, local) is selected and what the selector physically switches; where the autopilot rudder order and rudder feedback are wired.',
        'The SOLAS V/24 duties around manual steering – the officer decides the changeover; the ETO makes sure the changeover and manual modes actually work.',
        'Which <b>heading, speed and position sources</b> feed the autopilot, and what happens on loss of each.',
        'The difference between heading control and track control, and how the ECDIS–autopilot interface behaves on loss of data.',
        'The meaning of the autopilot parameters, so that “fault” reports caused by settings can be told apart from real defects.',
        'The off-heading and heading-monitor alarms: where they sound, and that they do not take control.',
        'How to check rudder feedback zero and full-angle alignment against the rudder angle indicator and the mechanical scale.',
        'The autopilot’s supply circuits and alarms, and the link to BNWAS (automatic mode) and VDR.',
        'What is maker-only (installation parameters, ship model, software) – and to record every change.',
        'Never leave the autopilot or its changeover defective without logging it, informing the master and raising a defect report.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & testing', () =>
      TB(['Interval', 'Task'], [
        ['Within 12 hours before departure', 'Steering gear checks and tests per SOLAS V/26 – includes the remote steering control systems and steering positions on the bridge; the autopilot changeover is normally checked at the same time (company procedure)'],
        ['At least once every three months', 'Emergency steering drills per SOLAS V/26'],
        ['After prolonged autopilot use and before areas needing special caution', 'Test manual steering (SOLAS V/24)'],
        ['Per safety equipment survey (SOLAS)', 'Heading / track control system examined and function-tested by the surveyor'],
        ['Daily / each watch (common practice – confirm with maker / company procedure)', 'No standing alarms; heading source correct; changeover switch positions correct'],
        ['Periodically (common practice – confirm with maker / company procedure)', 'Rudder feedback unit linkage, fixings and zero; mode selector contacts; connectors and cable glands; off-heading alarm test'],
        ['After any steering, sensor or autopilot work', 'Check rudder feedback zero and full-angle alignment, mode changeover, override, off-heading alarm and autopilot output before handing back to the bridge'],
        ['After ECDIS or autopilot software change', 'Re-test track control interface, data loss behaviour and alarms (common practice – confirm with maker)']]) +
      H('Good practice') + L([
        'Record the results in the PMS and the log book where required.',
        'Record parameter and installation settings before and after maker service visits.',
        'Keep spare fuses and, where the maker recommends, a spare rudder feedback unit.']) + NOTE
    ],
    ['trouble', '🧰', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely causes', 'Checks / actions'], [
        ['Autopilot engaged but rudder does not move', 'Mode selector contact fault, no steering gear power unit running, autopilot output stage or interface fault, control supply failure', 'Change to hand / NFU first (bridge safety); check pump running, selector contacts, autopilot output signal and supplies'],
        ['Ship sails with constant offset / standing rudder', 'Rudder feedback unit misaligned, weather offset, mechanical slack in feedback linkage', 'Compare rudder feedback with the independent rudder angle indicator and the actual rudder; re-zero per maker'],
        ['Frequent off-heading alarms in calm sea', 'Wrong autopilot parameters, heading sensor noise, slow steering gear, feedback fault', 'Check settings with the navigators, compare gyro sources, check steering gear response time'],
        ['Rudder hunting / excessive rudder activity', 'Parameters too aggressive, noisy heading input, feedback linkage slack', 'Review settings with the navigators; check heading signal and feedback linkage'],
        ['Track control drops out to heading mode', 'Lost position or route data from ECDIS, GNSS fault, cross-track limit exceeded', 'Check ECDIS and GNSS status and interface'],
        ['Autopilot heading source alarm', 'Gyro failure, data line fault, heading monitor difference', 'Check gyro and repeater distribution; compare with magnetic / second gyro'],
        ['Rudder feedback failure alarm', 'Feedback unit fault, broken linkage, cable or connector fault', 'Steer in hand / NFU; inspect feedback unit and cable under permit'],
        ['Autopilot works on steering system 1 but not 2', 'Changeover relay or wiring fault on one system', 'Check the changeover contacts and the output path for system 2'],
        ['Override by wheel / tiller does not work', 'Override switch or detection fault', 'Raise defect; inform the master; test after repair'],
        ['BNWAS not active although autopilot is engaged', '“Autopilot in use” signal lost', 'Check the status contact / signal to the BNWAS']]) + NOTE
    ],
    ['survey', '🔍', 'Survey & audit points', () =>
      L([
        'Heading / track control system fitted where required (SOLAS V/19) and type-approved (SOLAS V/18).',
        'Changeover to manual steering works quickly, from every steering position; override functions work where fitted.',
        'Off-heading and heading-monitor alarms function.',
        'Records of manual steering tests (SOLAS V/24) and steering gear tests and drills (SOLAS V/26) in the log.',
        'Changeover block diagram and operating instructions displayed on the bridge and in the steering gear compartment (SOLAS V/26).',
        'Rudder feedback agrees with the rudder angle indicator and the actual rudder.',
        'In track control: ECDIS–autopilot interface works and alarms on data loss.',
        'Defects that cannot be fixed are recorded, reported to the company and, where required, to flag / class – PSC may detain for inoperative required navigation equipment.']) + NOTE
    ],
    ['refs', '📚', 'References', () =>
      TB(['Document', 'What this guide uses it for'], [
        ['SOLAS Chapter V – Safety of Navigation (Regs. 18, 19, 24, 25, 26)', 'Type approval (V/18), carriage of heading/track control (V/19), use of heading/track control and manual steering (V/24), steering gear power units (V/25), steering tests, drills and changeover diagram (V/26)'],
        ['SOLAS Chapter II-1 – Regulation 29 (steering gear)', 'Local control in the steering gear compartment, bridge steering control supplies'],
        ['IMO performance standards for heading control systems', 'Heading control functions and alarms'],
        ['IMO performance standards for track control systems', 'Track control functions and alarms'],
        ['ISO 11674 – Ships and marine technology: Heading control systems', 'Test standard for heading control systems'],
        ['IEC 62065 – Maritime navigation and radiocommunication equipment and systems: Track control systems', 'Test standard for track control systems']]) +
      `<p>Also referred to in the text: IEC 61162 series (NMEA 0183 / IEC 61162-450 – HDT, THS, ROT, HTC, HTD, RSA, ROR sentences), and the ${A('steering.html', 'Steering Gear guide')} for SOLAS II-1/29–30. Class rules and the makers’ manuals give the actual values for each vessel.</p>` + NOTE
    ]
  ];
  ETO.page({
    title: 'Autopilot – Heading & Track Control (Guide)', icon: '🎯', accent: '#4338ca',
    subtitle: 'The ETO’s view of the autopilot – heading control vs track control, sensor inputs, rudder order and feedback, off-heading alarm, interface to the steering gear and changeover to manual steering (SOLAS V/24–25), maintenance, troubleshooting and survey points.',
    refs: ['SOLAS Ch. V', 'SOLAS II-1/29', 'ISO 11674', 'IEC 62065', 'IMO HCS PS', 'IMO TCS PS'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
