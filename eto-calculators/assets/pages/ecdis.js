(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const NOTE = '<p>General guidance only. SOLAS, the flag Administration, class, the company safety management system, the chart distributor and the ECDIS maker’s manuals and bulletins always govern. Values labelled “common practice” must be confirmed with the maker / company procedure.</p>';

  const NF1 = () => { const D = ETO.D; const ins = [['GNSS', 'position', 'gn'], ['Gyro', 'heading', 'gy'], ['Log', 'speed', 'lg'], ['AIS', 'targets', 'ai'], ['Radar', 'overlay / targets', 'ra'], ['Echo sounder', 'depth', 'es']];
const outs = [['Autopilot', 'track control', 'ap'], ['VDR', 'recording', 'vd'], ['Alerts', 'to BAM', 'bm']];
return ETO.fig({ id: 'ecs', title: 'ECDIS – sensors in, functions, outputs', w: 860, h: 400, minw: 680,
  svg: ins.map((o, i) => { const c = 52 + i * 56; return D.box(20, c - 22, 150, 44, o[0], o[1], o[2]) + D.w(`170,${c} 200,${c}`) + (i > 0 && i < 5 ? D.dot(200, c) : ''); }).join('') +
    D.w('200,52 200,332') + D.dot(200, 192) + D.pa('200,192 290,192') +
    D.box(290, 70, 220, 60, 'Supply', 'ship supply via UPS', 'ups', '', 'alt') + D.w('400,130 400,140') +
    D.hs('ecd', `<rect class="blk" x="290" y="140" width="220" height="130" rx="10"/>`) + D.t(400, 166, 'ECDIS (master)', 'bl') +
    D.t(400, 190, 'ENC · route planning & checking', 'bs') + D.t(400, 208, 'route monitoring · alarms', 'bs') + D.t(400, 226, 'track & chart recording', 'bs') + D.t(400, 244, 'S-52 presentation', 'bs') +
    `<line class="ar dash" x1="400" y1="270" x2="400" y2="318" marker-end="url(#ah)" marker-start="url(#ah)"/>` + D.t(408, 300, 'LAN', 'bs', 'start') +
    D.box(290, 320, 220, 50, 'Back-up ECDIS', 'see Back-up tab', 'bk') + D.w('510,345 560,345') + D.box(560, 323, 190, 44, 'Supply (back-up)', 'independent where required', 'ups2', '', 'alt') +
    D.w('510,205 600,205') + D.dot(600, 205) + D.w('600,120 600,290') + outs.map((o, i) => { const c = 120 + i * 85; return D.pa(`600,${c} 650,${c}`) + D.box(650, c - 24, 180, 48, o[0], o[1], o[2], '', i === 2 ? 'red' : ''); }).join(''),
  keys: {
    gn: ['GNSS', 'Own-ship position. Must be WGS 84 – otherwise the “different geodetic datum” alert. Loss gives “positioning system failure”.'],
    gy: ['Gyro', 'Heading for the ship symbol, vector and radar overlay. Loss gives a heading sensor alert.'],
    lg: ['Speed log', 'Speed for vector and dead reckoning.'],
    ai: ['AIS', 'Target display.'],
    ra: ['Radar', 'Radar overlay and target data.'],
    es: ['Echo sounder', 'Depth.'],
    ups2: ['Supply to the back-up', 'The back-up ECDIS has its own supply – independent of the master where the flag / class require it. Confirm against the ship’s approved documentation (see Back-up tab).'],
    ups: ['Supply', 'From the ship’s supplies as required by SOLAS / class, commonly via a UPS so that a supply changeover does not stop the system.'],
    ecd: ['ECDIS workstation', 'Route planning and checking against the safety contour and safety depth, route monitoring, S-52 display categories and palettes, recording of the voyage track and chart cells used. Alarm settings are the navigators’ decisions; the ETO makes sure the alarms work.'],
    bk: ['Back-up ECDIS', 'Second workstation with its own processor, monitor and interfaces; LAN for route, chart and permit synchronisation (part of the OT network).'],
    ap: ['Autopilot / track control', 'Receives the route for track control where fitted.'],
    vd: ['VDR', 'Records ECDIS screen / data.'],
    bm: ['Alerts', 'Crossing safety contour, off route, positioning system failure, approach to critical point, different datum, special area, sensor failure, chart not up to date – must reach the bridge alert system.'] } }); };
  const NF2 = () => { const D = ETO.D; const ap = (pts, p) => `<polyline class="ar" data-p="${p}" points="${pts}" marker-end="url(#ah)"/>`;
return ETO.fig({ id: 'ecu', title: 'ENC permits and updates – from distributor to both ECDIS', w: 860, h: 300, minw: 680,
  svg: D.box(20, 40, 150, 60, 'Chart distributor', 'cell permits · ENCs', 'd', 's1') + ap('170,70 208,70', 's1') +
    D.box(210, 40, 150, 60, 'Transfer', 'email · satellite · media', 't', 's1') + ap('360,70 398,70', 's2') +
    D.box(400, 40, 150, 60, 'Virus scan', 'dedicated media only', 'v', 's2', 'alt') + ap('550,70 588,70', 's3') +
    D.box(590, 40, 190, 60, 'ECDIS (master)', 'permits → base → updates', 'm', 's3') +
    `<g data-v="f">` + ['.000', '.001', '.002'].map((f, i) => `<rect x="${592 + i * 46}" y="116" width="38" height="22" rx="4" style="fill:var(--card);stroke:#16a34a;stroke-width:1.8"/>` + D.t(611 + i * 46, 131, f, 'bs')).join('') + D.t(592, 156, 'in sequence', 'bs', 'start') + `</g>` +
    `<polyline class="ar dash" data-p="s4" points="745,100 745,198" marker-end="url(#ah)"/>` + D.t(753, 150, 'LAN / same data', 'bs', 'start') +
    D.box(590, 200, 190, 60, 'ECDIS (back-up)', 'own permits · same cells & routes', 'b', 's4') + ap('590,230 552,230', 's4') +
    D.box(400, 200, 150, 60, 'Update log', 'what · when · who · errors', 'lg', 's4', 'grn') +
    D.t(20, 150, 'User permit: identifies the ECDIS', 'bs', 'start') + D.t(20, 168, 'SA certificate: verifies cell signatures', 'bs', 'start') + D.t(20, 186, 'Updates: usually weekly with NtMs', 'bs', 'start'),
  steps: [
    { t: 'Permits and updates issued', d: 'The distributor issues cell permits (each with an expiry) for the ECDIS user permit, plus base cells and updates – by email, satellite download or physical media, usually weekly in line with Notices to Mariners (company procedure).', live: ['s1'] },
    { t: 'Scan', d: 'Use dedicated, scanned media only – see the Cyber hygiene tab.', live: ['s1', 's2'] },
    { t: 'Load on the master ECDIS', d: 'Load permits first, then base cells (.000) and updates (.001, .002 …) in sequence. The SA certificate must be current or signature errors appear. Check the update report and the chart status “up to date”.', live: ['s2', 's3'], show: ['f'] },
    { t: 'Back-up and log', d: 'Load the same data on the back-up (or synchronise via LAN as the maker intends) and record what was loaded, when, by whom and any errors – auditors and PSC ask for the log.', live: ['s3', 's4'] }],
  keys: {
    d: ['Chart distributor', 'Issues the permit file for the cells licensed to this ECDIS’s user permit.'],
    t: ['Transfer', 'Email, satellite download or physical media.'],
    v: ['Virus scan', 'Dedicated, scanned media only.'],
    m: ['Master ECDIS', 'Holds the user permit and the scheme administrator (SA) certificate. Updates must be applied in sequence.'],
    b: ['Back-up ECDIS', 'Must have the same charts, updates and routes, with valid cell permits for its own user permit.'],
    lg: ['Update log', 'What was loaded, when, by whom and errors.'] } }); };
  const NF3 = () => { const D = ETO.D; const col = (x, n, c) => D.box(x, 30, 180, 44, 'Supply ' + c, n === 1 ? 'e.g. UPS / main' : 'independent', 'p' + n, '', 'alt') + D.w(`${x + 90},74 ${x + 90},110`) +
  D.box(x, 110, 180, 70, 'ECDIS ' + n, n === 1 ? 'master' : 'back-up', 'e' + n) + D.pa(`${x + 90},250 ${x + 90},182`) + D.box(x, 250, 180, 44, 'GNSS ' + n, 'where required', 'g' + n);
return ETO.fig({ id: 'ebk', title: 'ECDIS back-up – two independent units', w: 760, h: 380, minw: 600,
  svg: col(40, 1, 'A') + col(540, 2, 'B') +
    `<line class="ar dash" x1="220" y1="134" x2="538" y2="134" marker-end="url(#ah)" marker-start="url(#ah)"/>` + D.t(380, 124, 'LAN – routes, chart updates', 'bs') +
    D.box(290, 170, 180, 60, 'Shared sensors', 'gyro · log · AIS · radar', 'sh') + D.pa('290,200 222,200') + D.pa('470,200 538,200') +
    D.box(170, 320, 420, 44, 'or: folio of up-to-date paper charts', 'as accepted by the flag Administration', 'pc', '', 'alt'),
  keys: {
    p1: ['Supply A', 'Power for the master unit from the ship’s supplies, commonly via a UPS.'],
    p2: ['Supply B', 'Independent supply for the back-up where the flag / class require it – confirm against the ship’s approved documentation.'],
    e1: ['Master ECDIS', 'The unit normally used for navigation.'],
    e2: ['Back-up ECDIS', 'Kept up to date with the same charts and routes – it needs its own permits (licences are per unit), and tested regularly. Know how the bridge changes over and that routes and alarms are available there.'],
    g1: ['GNSS 1', 'Position source for the master.'],
    g2: ['GNSS 2', 'Independent position source where the flag / class require it.'],
    sh: ['Shared sensors', 'Gyro, log, AIS and radar commonly feed both units. Re-test interfaces (autopilot, VDR, alert system) after any software change on either unit.'],
    pc: ['Paper chart back-up', 'SOLAS V/19 requires an appropriate back-up arrangement; a second independent ECDIS or an appropriate folio of up-to-date paper charts, as accepted by the flag.'] } }); };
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
      NF1() + H('Key functions') + L([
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
      NF2() + H('Update routine – ETO / navigator interface') + L([
        'Updates arrive by email, satellite download, or physical media from the distributor – usually weekly in line with Notices to Mariners (common practice – confirm with company procedure).',
        'Load permits first, then base cells / updates; check the update report for errors and the chart status for “up to date”.',
        'Load the same data on both ECDIS units (or synchronise via LAN as the maker intends).',
        'Use <b>dedicated, scanned media</b> only – see the Cyber hygiene tab.',
        'Temporary and Preliminary notices and navigational warnings are handled by the navigators as manual updates or overlays per company procedure.',
        'Keep the update log (what was loaded, when, by whom, errors) – auditors and PSC ask for it.']) + NOTE
    ],
    ['backup', '🔁', 'Back-up & software maintenance', () =>
      NF3() + H('Back-up arrangements') + L([
        'SOLAS V/19 requires an <b>appropriate back-up arrangement</b> where ECDIS is used to meet the chart carriage requirement. The most common arrangements are a <b>second, independent ECDIS</b> or an <b>appropriate folio of up-to-date paper charts</b>, as accepted by the flag Administration.',
        'A second ECDIS used as back-up should have an independent power supply and independent GNSS position source where the flag / class require it – confirm against the ship’s approved documentation.',
        'The back-up must be kept up to date with the same charts, updates and routes as the master unit (with valid cell permits for its own user permit), and tested regularly.',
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
