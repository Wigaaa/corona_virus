(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const NOTE = '<p>General guidance only. SOLAS, the flag Administration, class rules, the IMO performance standards, the type-approval documents and the makers’ manuals and interface descriptions always govern. Items labelled “common practice” must be confirmed with the maker / company procedure.</p>';

  const S = [
    ['overview', '🔔', 'Overview', () =>
      `<p><b>Bridge alert management (BAM)</b> is the IMO concept for harmonised handling of alerts on the bridge, set out in the <b>IMO performance standards for bridge alert management, Res. MSC.302(87)</b>. Its aim is to reduce alarm overload and give the officer of the watch (OOW) a consistent way to see, prioritise, acknowledge and silence alerts coming from many different pieces of equipment.</p>` +
      H('Key ideas') + L([
        '<b>Alert</b> is the general term; alerts are given a <b>priority</b> (emergency alarm, alarm, warning, caution) and a <b>category</b> (A, B, C).',
        'Equipment sends its alerts to a <b>central alert management</b> function, presented on a <b>CAM-HMI</b> (central alert management human-machine interface) – a dedicated display or part of an integrated navigation system (INS).',
        'Acknowledgement, silencing and <b>responsibility transfer</b> are handled in the same way for all equipment, so the OOW does not have to learn a different alarm philosophy for every unit.',
        'Equipment type-approved to BAM-related standards exchanges alerts over the bridge network or serial lines; older equipment uses simple dry contacts to a conventional alarm panel.',
        'The detailed test standard for BAM is <b>IEC 62923</b> (Part 1: operational and performance requirements, methods of testing and required test results).']) +
      H('Why the ETO cares') + L([
        'BAM ties together the ' + A('radar.html', 'Radar & ARPA') + ', ' + A('ecdis.html', 'ECDIS') + ', ' + A('autopilot.html', 'Autopilot – Heading & Track Control') + ', ' + A('bnwas.html', 'BNWAS') + ' and other bridge equipment – a fault in one interface can hide alerts from the OOW.',
        'Replacing a single bridge unit with a newer model changes how its alerts are handled – check before and after.']) + NOTE
    ],
    ['priorities', '🚦', 'Alert priorities & categories', () =>
      H('Priorities (MSC.302(87))') + TB(['Priority', 'Meaning (summary)'], [
        ['Emergency alarm', 'Highest priority: immediate danger to human life or to the ship and its machinery, requiring immediate action'],
        ['Alarm', 'A condition requiring immediate attention and action by the bridge team to maintain safe navigation'],
        ['Warning', 'A condition requiring no immediate attention or action, given for precaution – changed conditions not immediately hazardous but which may become so'],
        ['Caution', 'Lowest priority: awareness of a condition which still deserves attention beyond ordinary consideration of the situation']]) +
      H('Categories (MSC.302(87))') + TB(['Category', 'Meaning (summary)', 'Typical example'], [
        ['Category A', 'Graphical information at the task station directly assigned to the function generating the alert is needed for decision support', 'Danger of collision on radar, danger of grounding on ECDIS'],
        ['Category B', 'No extra decision-support information is needed beyond what can be shown at the CAM-HMI', 'Most equipment and sensor alerts'],
        ['Category C', 'Alerts that cannot be acknowledged on the bridge, but for which the bridge needs information about status and treatment', 'Certain alerts from the engine room']]) +
      L([
        'The priority and category of each alert are defined by the equipment’s performance standard and type approval – not chosen by the crew or the ETO.',
        'The aim is that only alerts needing action reach alarm level; lower-priority conditions are warnings or cautions so that alarms keep their meaning.']) + NOTE
    ],
    ['handling', '✋', 'Acknowledge, silence & transfer', () =>
      `<p>The BAM concept separates three operator actions. The exact rules per priority and category are in MSC.302(87) and the test standard; the summary below is conceptual.</p>` +
      TB(['Action', 'What it does (concept)'], [
        ['Silence', 'Temporarily stops the audible signal of an alert without acknowledging it; the alert stays active and visible'],
        ['Acknowledge', 'The operator confirms he or she has noticed the alert; the alert stays displayed until the condition is rectified'],
        ['Responsibility transfer', 'Moves responsibility for handling an alert from the CAM-HMI / other station to the equipment (task station) where the information needed to deal with it is presented'],
        ['Escalation', 'An alert not acknowledged in time is repeated or raised to a higher priority, as the performance standard allows for that alert']]) +
      H('Practical consequences') + L([
        'Category A alerts are acknowledged where the decision-support information is shown (e.g. at the radar or ECDIS), not only at a central panel.',
        'Category B alerts can normally be handled at the CAM-HMI.',
        'An alert that is acknowledged but still active remains displayed until the cause is cleared – a “quiet but red” alert list is a sign of unresolved defects.',
        'Alert states (active, silenced, acknowledged, responsibility transferred, rectified) are shown with standard symbols on BAM-compliant equipment – learn them from the maker’s manual.']) + NOTE
    ],
    ['cam', '🖥️', 'Central alert management HMI', () =>
      `<p>The <b>CAM-HMI</b> is the place on the bridge where the OOW gets an overview of all alerts from connected equipment. It may be a dedicated BAM display, part of an INS workstation, or a function on a multifunction display, depending on the installation.</p>` +
      H('Functions (generic)') + L([
        'List of active alerts with priority, category, source and time; history of past alerts.',
        'Central silencing of audible signals and acknowledgement of alerts that may be acknowledged there (category B).',
        'Indication of which alerts must be dealt with at their source equipment (category A).',
        'Display of category C alerts (e.g. from the engine room) for information.',
        'Monitoring of the connection to each source – loss of communication with a source equipment is itself an alert.']) +
      H('ETO points') + L([
        'Know which equipment is connected to the CAM-HMI and which still uses separate alarm panels or dry contacts.',
        'After software updates or equipment changes, check that alerts from each source still appear with the right priority and can be acknowledged where expected.',
        'Keep the configuration backup and interface documents from the maker / system integrator.']) + NOTE
    ],
    ['equipment', '🧭', 'How BAM relates to bridge equipment', () =>
      TB(['Equipment', 'Typical alerts (examples)', 'BAM relationship'], [
        ['Radar & ARPA', 'Collision (CPA / TCPA), lost target, sensor input failure', 'Collision-type alerts need the radar picture for decision support (category A)'],
        ['ECDIS', 'Approach to safety contour / grounding danger, route deviation, position sensor failure', 'Grounding-type alerts need the chart display (category A)'],
        ['Autopilot (heading / track control)', 'Off-heading, off-track, sensor failure, end of track', 'Alerts to the CAM-HMI; track control alerts are linked with ECDIS'],
        ['BNWAS', 'Stage alarms, system fault', 'BNWAS has its own staged sequence per MSC.128(75); acknowledging other interfaced bridge equipment can act as a BNWAS reset where the installation provides it'],
        ['Sensors (gyro, GNSS, speed log, echo sounder)', 'Sensor failure, data invalid, depth alarm', 'Alerts sent to the CAM-HMI and to the equipment using the data'],
        ['Engine / machinery alarm system', 'Machinery alerts relevant to the bridge', 'Shown on the bridge for information (category C) where connected']]) +
      L([
        'See the individual guides: ' + A('radar.html', 'Radar & ARPA') + ', ' + A('ecdis.html', 'ECDIS') + ', ' + A('autopilot.html', 'Autopilot – Heading & Track Control') + ', ' + A('bnwas.html', 'BNWAS') + ', ' + A('gyro.html', 'Gyrocompass & Heading Systems') + ', ' + A('gnss.html', 'GNSS Receivers') + ', ' + A('speedlog.html', 'Speed Log') + ', ' + A('echosounder.html', 'Echo Sounder') + '.',
        'Bridge alerts are recorded by the ' + A('vdr.html', 'VDR / S-VDR') + ' as required by its performance standard.']) + NOTE
    ],
    ['interfaces', '🔌', 'Interfaces & dependencies', () =>
      H('Data in / out') + L([
        'BAM-compliant equipment exchanges alerts, acknowledgements and commands as <b>IEC 61162</b> (NMEA) sentences or over the bridge network; IEC 61162-1 includes dedicated alert sentences (e.g. ALF for an alert, ACN for an alert command). Protocol details are in the ' + A('indcomms.html', 'Industrial Communications') + ' guide; baud rates, cabling and network checks in the ' + A('network.html', 'Network & Serial Calculators') + '.',
        'Legacy equipment is connected by dry contacts (alarm / acknowledge) to a conventional alarm panel; such units cannot support the full BAM concept.',
        'A bridge network that carries alerts also needs cyber-security attention – see the ' + A('cyber.html', 'Cyber & OT Security') + ' guide.']) +
      H('Power supply') + L([
        'The CAM-HMI and network switches are fed as the integrator / class drawings show; loss of the alert display or network must itself be indicated.',
        'Check which units are on the main and emergency / reserve source and on bridge UPS – see the ' + A('upsguide.html', 'Battery & UPS Systems guide') + '.']) +
      H('Typical dependency problems') + L([
        'Network switch or serial converter failure – several equipment alerts disappear at once from the CAM-HMI.',
        'Mismatched software versions after replacing one unit – alerts not recognised or not acknowledgeable centrally.',
        'Time / clock mismatch between systems makes the alert history hard to follow.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'The four priorities (emergency alarm, alarm, warning, caution) and three categories (A, B, C) of MSC.302(87).',
        'The difference between <b>silencing</b>, <b>acknowledging</b> and <b>transferring responsibility</b> for an alert.',
        'Which bridge equipment is connected to the CAM-HMI and how (network, serial, dry contact).',
        'That category A alerts must be handled at the equipment showing the decision-support information.',
        'How to read the alert list and history to find the source of repeated alerts.',
        'That replacing one bridge unit with a newer model needs an interface check – a mismatch can lose alarms or create repeated unacknowledged alerts.',
        'Never suppress, link out or re-prioritise alerts to stop “nuisance” alarms – find and fix the cause, or report the defect.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & testing', () =>
      TB(['Interval', 'Task'], [
        ['Each watch / daily (common practice – confirm with maker / company procedure)', 'Review the active alert list for standing alerts; check CAM-HMI working and all sources connected'],
        ['Periodically (common practice – confirm with maker / company procedure)', 'Generate a test alert from each connected equipment where the maker provides a test function; check it appears, can be silenced / acknowledged at the right place'],
        ['After software update or equipment replacement', 'Full interface check of alerts from the changed equipment; update configuration backup and documentation'],
        ['Per maker (common practice – confirm with maker / company procedure)', 'Software / configuration maintenance by the maker or authorised service; network equipment checks']]) +
      H('Good practice') + L([
        'Keep a list of connected sources and their interface type next to the drawings.',
        'Record standing alerts as defects in the PMS rather than leaving them acknowledged indefinitely.']) + NOTE
    ],
    ['trouble', '🧰', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely causes', 'Checks / actions'], [
        ['All alerts from one equipment missing on CAM-HMI', 'Network / serial link down, equipment not powered, wrong configuration', 'Check the equipment, its link and the CAM-HMI communication status'],
        ['Several sources lost at once', 'Network switch, serial converter or power supply to bridge network failed', 'Check common network equipment and its supply'],
        ['Alert cannot be acknowledged at CAM-HMI', 'Category A alert that must be handled at the source equipment, or interface mismatch', 'Acknowledge at the task station; if category B, check the interface with the maker'],
        ['Same alert keeps coming back after acknowledgement', 'Condition not rectified, or repeat / escalation per standard', 'Find and fix the cause at the source equipment'],
        ['Repeated unacknowledged alerts after replacing a unit', 'New unit uses BAM sentences, old panel expects contacts, or vice versa', 'Check interface documents of both makers; reconfigure or add an approved interface'],
        ['Alert shown with unexpected priority', 'Configuration or software version mismatch', 'Compare with the equipment documentation; correct with maker / integrator'],
        ['No audible signal for alarms', 'Buzzer fault, volume setting, silenced state stuck', 'Test audible devices; check settings per maker'],
        ['Alert history times confused', 'Clocks not synchronised between systems', 'Check time source (normally GNSS) to each system'],
        ['CAM-HMI display blank or frozen', 'Power, computer or software fault', 'Check supply; restart only per maker / master permission; report defect'],
        ['Engine (category C) alerts not shown on bridge', 'Link from the machinery alarm system down', 'Check the interface and the machinery alarm system output']]) + NOTE
    ],
    ['survey', '📋', 'Survey & audit points', () =>
      L([
        'Alerts from required navigation equipment reach the OOW and can be acknowledged; no long-standing unresolved alerts.',
        'Equipment type approvals match what is installed, including software versions where the certificate states them.',
        'The bridge team can explain how to silence, acknowledge and deal with category A alerts at the source equipment.',
        'Documentation of the alert system (connected sources, interface descriptions) is on board.',
        'Defects in alert handling are recorded and reported to the company and, where required, flag / class – PSC may detain for inoperative required navigation equipment.']) + NOTE
    ],
    ['refs', '📚', 'References', () =>
      TB(['Document', 'What this guide uses it for'], [
        ['IMO Resolution MSC.302(87) – Performance standards for bridge alert management', 'BAM concept, alert priorities and categories, acknowledgement, silencing, responsibility transfer, CAM-HMI'],
        ['IEC 62923-1 – Bridge alert management – Part 1: Operational and performance requirements, methods of testing and required test results', 'BAM test standard; alert states and their presentation'],
        ['IEC 61162 series – Digital interfaces for navigation and radiocommunication equipment', 'Alert sentences and bridge network interfaces'],
        ['IMO Resolution MSC.128(75) – Performance standards for a bridge navigational watch alarm system (BNWAS)', 'BNWAS reset by acknowledging interfaced bridge equipment'],
        ['SOLAS Chapter V – Safety of Navigation', 'Carriage of the bridge equipment whose alerts are managed']]) +
      `<p>Equipment-specific alerts come from each equipment’s IMO performance standard and the maker’s documentation. See also ${A('bnwas.html', 'BNWAS')} and ${A('ecdis.html', 'ECDIS')}.</p>` + NOTE
    ]
  ];
  ETO.page({
    title: 'Bridge Alert Management (Guide)', icon: '🔔', accent: '#be123c',
    subtitle: 'The ETO’s view of bridge alert management (BAM) – alert priorities and categories per MSC.302(87), silencing, acknowledgement and responsibility transfer, the central alert management HMI, links to radar, ECDIS, autopilot and BNWAS, interfaces, maintenance, troubleshooting and survey points.',
    refs: ['IMO MSC.302(87)', 'IEC 62923-1', 'IEC 61162', 'IMO MSC.128(75)', 'SOLAS Ch. V'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
