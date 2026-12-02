(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const NOTE = '<p>General guidance only. SOLAS, the flag Administration, class, the company safety management system, the chart distributor and the ECDIS maker’s manuals and bulletins always govern. Values labelled “common practice” must be confirmed with the maker / company procedure.</p>';

  const S = [
    ['overview', '🗺️', 'Overview', () =>
      `<p>An <b>ECDIS</b> (Electronic Chart Display and Information System) shows official <b>ENC</b> charts with own-ship position, supports route planning and route monitoring, and gives alarms. It is only an ECDIS when it is <b>type-approved</b> (IMO ECDIS performance standard MSC.232(82), tested to IEC 61174) and runs <b>official ENCs</b> that are kept up to date. A chart plotter, or an ECDIS displaying non-official data, does not satisfy SOLAS chart carriage.</p>` +
      H('SOLAS outline') + L([
        '<b>SOLAS V/19</b>: ECDIS is required for defined ship types and sizes on international voyages, with an <b>appropriate back-up arrangement</b>; an ECDIS may meet the chart carriage requirement.',
        '<b>SOLAS V/18</b>: equipment must be type-approved to the IMO performance standards.',
        'Officers must be trained in the specific ECDIS type fitted (company familiarisation, under STCW and the ISM Code) – the ETO supports this with working equipment.']) +
      H('The ETO’s role') + L([
        'Navigators <b>operate</b> ECDIS and plan routes; the ETO usually keeps it <b>working, correctly interfaced, updated, backed up and ready for survey</b>, with the maker’s service engineers.',
        'Typical ETO tasks: sensor interfaces, power supply / UPS, permit and update loading (with the navigators, per company procedure), software version records, cyber hygiene for media, fault finding.']) +
      H('How it connects') +
      `<p>ECDIS takes position from ${A('gnss.html', 'GNSS Receivers')}, heading from ${A('gyro.html', 'Gyrocompass &amp; Heading Systems')}, speed from the ${A('speedlog.html', 'Speed Log')}, depth from the ${A('echosounder.html', 'Echo Sounder')}, targets from ${A('ais.html', 'AIS')} and ${A('radar.html', 'Radar &amp; ARPA')}; it may drive ${A('autopilot.html', 'Autopilot – Heading &amp; Track Control')} and feeds the ${A('vdr.html', 'VDR / S-VDR')}.</p>` + NOTE
    ],
    ['system', '🖥️', 'System & functions', () =>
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
        ['Chart not up to date / not official data', 'Missing updates, expired permit, or non-ENC chart displayed']]) +
      `<p>Alarm settings (safety contour, cross-track limits) are the navigators’ decisions; the ETO makes sure the alarms work and reach the bridge alert system – see ${A('bam.html', 'Bridge Alert Management')}.</p>` + NOTE
    ],
    ['enc', '📦', 'ENC standards, permits & updates', () =>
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
        'Use <b>dedicated, scanned media</b> only – see the Cyber hygiene tab.',
        'Temporary and Preliminary notices and navigational warnings are handled by the navigators as manual updates or overlays per company procedure.',
        'Keep the update log (what was loaded, when, by whom, errors) – auditors and PSC ask for it.']) + NOTE
    ],
    ['backup', '🔁', 'Back-up & software maintenance', () =>
      H('Back-up arrangements') + L([
        'SOLAS V/19 requires an <b>appropriate back-up arrangement</b> where ECDIS is used to meet the chart carriage requirement. The most common arrangements are a <b>second, independent ECDIS</b> or an <b>appropriate folio of up-to-date paper charts</b>, as accepted by the flag Administration.',
        'A second ECDIS used as back-up should have an independent power supply and independent GNSS position source where the flag / class require it – confirm against the ship’s approved documentation.',
        'The back-up must be kept up to date with the same charts, permits and routes as the master unit, and tested regularly.',
        'Know how the bridge changes over to the back-up, and that routes and alarms are available there.']) +
      H('Software maintenance and IHO standards compatibility') + L([
        'ECDIS software must remain compatible with the current IHO standards (S-52 presentation library, S-63, S-57 / S-101 as applicable). When IHO standards are revised, makers issue updates and flag / IMO guidance sets the expectation.',
        'An ECDIS with outdated software may display charts incorrectly or miss features – IMO has issued circulars on ECDIS operating anomalies and on maintenance of ECDIS software; follow the maker’s bulletins.',
        'Use the IHO check dataset / test procedure (where the maker or flag recommends it) after software updates to confirm the presentation library is current.',
        'Software updates normally by the maker’s service engineer or under the maker’s remote / documented procedure; record version numbers before and after.',
        'Keep a record of ECDIS software and presentation library versions on board – PSC and auditors ask for it.',
        'Update <b>both</b> units, and re-test interfaces to autopilot (track control), VDR and alert system after any software change.']) + NOTE
    ],
    ['interfaces', '🔌', 'Interfaces, power & dependencies', () =>
      H('Sensor inputs') + TB(['Input', 'Used for', 'If it fails'], [
        ['Position (GNSS), e.g. GGA / RMC / GNS sentences', 'Own-ship position, route monitoring, cross-track', 'Positioning system failure alarm; dead reckoning; select alternative source'],
        ['Heading (gyro / THD), e.g. HDT / THS', 'Ship symbol orientation, vector, radar overlay alignment', 'Heading sensor alarm; overlay and orientation unreliable'],
        ['Speed (log), e.g. VBW / VHW', 'Dead reckoning, vectors', 'Speed sensor alarm; SOG from GNSS may be used per settings'],
        ['Depth (echo sounder), e.g. DPT / DBT', 'Display of depth, if configured', 'Depth not shown'],
        ['AIS (VDM / VDO)', 'AIS targets on the chart', 'No AIS targets shown'],
        ['Radar (overlay / tracked targets)', 'Radar overlay and target display where fitted', 'No overlay or radar targets']]) +
      H('Outputs') + L([
        'Route / cross-track data to the autopilot or track control system where fitted.',
        'Screen image / data to the VDR, and alerts to the bridge alert management system where fitted.',
        'Data uses IEC 61162 (NMEA 0183) serial lines or IEC 61162-450 Ethernet – see ' + A('indcomms.html', 'Industrial Communications') + ' and decode captured sentences with ' + A('network.html', 'Network &amp; Serial Calculators') + '.',
        'Check the <b>sensor status</b> page after any sensor, GNSS or gyro change, and confirm the position source datum is WGS 84.']) +
      H('Power supply') + L([
        'Supply from main and emergency sources as required by SOLAS / class; UPS fitted as common practice so that a blackout / changeover does not reboot the ECDIS.',
        'Check UPS battery condition and alarm routing (common practice – confirm with maker / company procedure) – see ' + A('upsguide.html', 'UPS') + '.',
        'Know where each workstation’s breaker and UPS are, and which unit is on which supply – a back-up on the same supply as the master is not much of a back-up.']) + NOTE
    ],
    ['cyber', '🛡️', 'Cyber hygiene for chart updates', () =>
      `<p>Chart and permit updates are the most frequent way external data enters the ECDIS, and so one of the main cyber exposure points on the bridge. Cyber risk is managed in the company SMS (ISM Code) using the IMO guidelines on maritime cyber risk management – see the ${A('cyber.html', 'Cyber &amp; OT Security guide')}.</p>` +
      H('Good practice (common practice – confirm with company procedure)') + L([
        'Use <b>dedicated USB media</b> for chart / permit transfer only; scan them on a designated, updated computer before inserting in the ECDIS.',
        'Never use the ECDIS for e-mail, web browsing or personal media, and never charge phones from its USB ports.',
        'Do not install unauthorised software or unapproved antivirus on the ECDIS – only maker-approved updates and tools.',
        'Where updates are delivered over a network link, use only the maker / distributor’s approved connection and keep it separated from the general ship network.',
        'Control and log remote access for maker service; disconnect when finished.',
        'Keep records of what was loaded and by whom; report unusual behaviour (unexpected files, slow system, pop-ups) per company procedure.',
        'Know how to restore the ECDIS (maker recovery media / procedure) and that the back-up arrangement is ready if a unit is compromised.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'The <b>back-up arrangement</b> approved for your ship and how to change over.',
        'The user permit, permit files, SA certificate, update loading and chart status checks.',
        'Software and presentation library versions on each unit, and the maker’s latest bulletins.',
        'The bridge interface diagram: which GNSS, gyro, log, AIS and radar feed each ECDIS and what the ECDIS outputs to autopilot and VDR.',
        'The basics of IEC 61162 / NMEA 0183 sentences and how to listen to a line – see ' + A('network.html', 'Network &amp; Serial Calculators') + '.',
        'Power supplies and UPS for each workstation.',
        'Cyber hygiene for media and remote access – see ' + A('cyber.html', 'Cyber &amp; OT Security') + '.',
        'What you may do yourself and what is maker-only (installation / configuration menus, software updates) – and to record every change.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & testing', () =>
      TB(['Interval', 'Task'], [
        ['Per Cargo Ship Safety Equipment / Passenger Ship Safety survey (SOLAS)', 'ECDIS and back-up arrangement examined and function-tested by the surveyor as part of the statutory survey'],
        ['On each update cycle (common practice: weekly per Notices to Mariners – confirm with company procedure)', 'ENC updates and permits loaded on both ECDIS; chart status checked; update log kept'],
        ['Daily / each watch (common practice – confirm with maker / company procedure)', 'Sensor status, alarms and chart status on both units'],
        ['Weekly / monthly (common practice – confirm with maker / company procedure)', 'Back-up unit check including sensors and routes; UPS alarms checked'],
        ['Before permit expiry (common practice – confirm with company procedure)', 'Renew cell permits with the distributor; load and check'],
        ['When the maker or IHO issues a change', 'ECDIS software / presentation library update, then re-check interfaces and presentation (IHO check dataset where recommended)'],
        ['After any repair or sensor change', 'Re-check sensor sources, datum, alarms and outputs; record in the log']]) +
      H('Good practice') + L([
        'Keep an ECDIS log: software versions, update history, permit expiry dates, service visits and faults.',
        'Keep maker recovery media and licence / user permit information safe and accessible.',
        'Clean screens and keyboards / trackballs per maker; check fans and filters on processor units.']) + NOTE
    ],
    ['trouble', '🧰', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely causes', 'Checks / actions'], [
        ['Position alarm / no position', 'GNSS antenna or receiver fault, cable, sensor selection, datum not WGS 84', 'Check GNSS status and datum, serial line, select alternative position source'],
        ['Charts will not load / signature error', 'Expired or missing cell permit, wrong user permit, outdated SA certificate, corrupted media', 'Reload permit file, check user permit and SA certificate, use fresh media; contact distributor'],
        ['Update will not apply', 'Update files out of sequence, missing earlier update, base cell missing', 'Check update report; load missing updates or reissue of base cell from distributor'],
        ['Chart shown as not up to date', 'Latest updates not loaded, permit expired', 'Load latest updates and permits; check chart status report'],
        ['Back-up unit has different charts or routes', 'Data not loaded on both units, LAN synchronisation failed', 'Load data on both; check LAN and sync status per maker'],
        ['Reboots on power changeover', 'UPS battery weak or bypassed, supply routing fault', 'Test UPS, check battery and alarms, check supply routing'],
        ['Heading or speed sensor alarm', 'Gyro or log input lost, wrong sentence or baud, splitter fault', 'Check sensor status; listen to the line with a serial adapter; check distribution unit'],
        ['Radar overlay misaligned', 'Heading error, antenna / CCRP offsets wrong, sensor lag', 'Check heading source and offsets; maker procedure to correct'],
        ['No AIS targets', 'AIS output lost, wrong port or baud, display filter', 'Check AIS output and port settings; check filters'],
        ['Chart symbols look wrong after update', 'Presentation library out of date or software not updated', 'Check versions; run IHO check dataset where recommended; maker update'],
        ['Unexpected files, pop-ups or very slow system', 'Possible malware via removable media, hardware or disk fault', 'Stop using media, report per company cyber procedure, use back-up; maker recovery']]) + NOTE
    ],
    ['survey', '🔍', 'Survey & audit points', () =>
      L([
        '<b>Statutory safety equipment survey</b>: ECDIS working as listed in the safety equipment record; sensor inputs and alarms; back-up arrangement working.',
        '<b>PSC / flag / vetting</b>: type-approval documentation; official ENCs for the voyage, up to date, with valid permits; software and presentation library current; back-up arrangement working and up to date; alarms set and not suppressed without reason; officers familiar with the specific ECDIS type (company familiarisation records).',
        '<b>Records</b>: ENC update log, permit status, software version records, defects and service reports.',
        '<b>Cyber</b>: control of USB / removable media and remote access to ECDIS and bridge networks (company cyber risk management under the ISM Code).',
        '<b>Power</b>: supply arrangements and UPS as approved.']) + NOTE
    ],
    ['refs', '📚', 'References', () =>
      TB(['Document', 'What this guide uses it for'], [
        ['SOLAS Chapter V – Safety of Navigation (Regulations 18 and 19)', 'ECDIS carriage and back-up arrangement; type approval'],
        ['IMO MSC.232(82) – Revised performance standards for ECDIS', 'Functions, alarms and indications, recording'],
        ['IEC 61174 – Maritime navigation and radiocommunication equipment and systems: ECDIS', 'Test standard for type approval of ECDIS'],
        ['IHO S-52 / S-57 / S-63 – ECDIS presentation, ENC data transfer standard, data protection scheme', 'ENC data, encryption and permits, presentation library'],
        ['IEC 61162 series – Digital interfaces for navigational equipment', 'Sensor inputs and outputs (NMEA 0183 / IEC 61162-450)'],
        ['IMO guidelines on maritime cyber risk management (with the ISM Code)', 'Cyber hygiene for chart updates and remote access']]) +
      `<p>Also referred to in the text: IHO S-64 (test datasets) and S-100 / S-101, IMO circulars on ECDIS operating anomalies and software maintenance. Makers’ manuals and the flag Administration give the actual requirements for each vessel.</p>` + NOTE
    ]
  ];
  ETO.page({
    title: 'ECDIS (Guide)', icon: '🗺️', accent: '#047857',
    subtitle: 'The ETO’s view of ECDIS – type approval, ENC standards (S-57, S-63, S-52), permits and updates, back-up arrangements and software maintenance, sensor inputs, alarms and power supply, and cyber hygiene for chart updates – with maintenance, troubleshooting and survey points.',
    refs: ['SOLAS Ch. V', 'IMO MSC.232(82)', 'IEC 61174', 'IHO S-52 / S-57 / S-63', 'IEC 61162', 'IMO cyber risk guidelines'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
