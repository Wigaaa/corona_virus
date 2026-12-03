(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const NOTE = '<p>General guidance only. SOLAS, the flag Administration, the radio / safety equipment surveyor, the company safety management system and the equipment makers’ manuals always govern. Values labelled “common practice” must be confirmed with the maker / company procedure.</p>';

  const NF1 = () => { const D = ETO.D; const X0 = 200, SW = 19, N = 32, own = { 3: 1, 11: 2, 19: 1, 27: 2 }, oth = [1, 5, 8, 14, 16, 22, 24, 29, 30], oth2 = [2, 6, 9, 13, 17, 21, 25, 31];
const lane = (y, ch, others) => [...Array(N)].map((_, i) => { const o = own[i] === ch, b = others.includes(i); return `<rect x="${X0 + i * SW}" y="${y}" width="${SW - 3}" height="28" rx="3" style="fill:${o ? '#16a34a' : b ? 'color-mix(in srgb,#d97706 45%,var(--card))' : 'var(--card)'};stroke:${o ? '#15803d' : 'var(--line-2)'}"/>`; }).join('');
const rows = [['At anchor / moored (≤ 3 kn)', 180, 'every 3 min'], ['0–14 kn', 10, 'every 10 s'], ['14–23 kn', 6, 'every 6 s'], ['Over 23 kn', 2, 'every 2 s']];
const T0 = 260, PX = 16;
return ETO.fig({ id: 'aisd', title: 'AIS VHF data link – two channels, time slots and report rate', w: 860, h: 400, minw: 680,
  svg: D.t(X0, 14, 'PART OF A 1-MINUTE FRAME (2,250 slots per channel)', 'zn', 'start') +
    D.hs('a1', lane(40, 1, oth) + `<rect class="hit" x="${X0}" y="40" width="${N * SW}" height="28"/>`) + D.t(190, 52, 'AIS 1 – 161.975 MHz', 'lb', 'end') + D.t(190, 66, 'ch 87B', 'bs', 'end') +
    D.hs('a2', lane(90, 2, oth2) + `<rect class="hit" x="${X0}" y="90" width="${N * SW}" height="28"/>`) + D.t(190, 102, 'AIS 2 – 162.025 MHz', 'lb', 'end') + D.t(190, 116, 'ch 88B', 'bs', 'end') +
    D.hs('res', `<path d="M${X0 + 3 * SW + 8} 40C${X0 + 3 * SW + 8} 24 ${X0 + 19 * SW + 8} 24 ${X0 + 19 * SW + 8} 38" fill="none" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="4 3" marker-end="url(#ah)" style="color:#16a34a"/>`) +
    `<g class="sweep"><line x1="${X0}" y1="34" x2="${X0}" y2="124" stroke="var(--ink)" stroke-width="2" opacity=".55"/></g>` + D.t(X0 + N * SW, 132, 'time →', 'bs', 'end') +
    D.hs('own', `<rect x="${X0}" y="134" width="14" height="14" rx="3" fill="#16a34a"/>`) + D.t(X0 + 20, 146, 'own ship – alternates AIS 1 / AIS 2', 'bs', 'start') +
    D.hs('oth', `<rect x="${X0 + 270}" y="134" width="14" height="14" rx="3" style="fill:color-mix(in srgb,#d97706 45%,var(--card))"/>`) + D.t(X0 + 290, 146, 'other stations', 'bs', 'start') +
    D.hs('utc', `<rect class="blk" x="20" y="134" width="150" height="40" rx="8"/>` + D.t(95, 152, 'GNSS UTC timing', 'lb') + D.t(95, 166, 'keeps slots in step', 'bs')) +
    D.t(20, 214, 'CLASS A DYNAMIC REPORT INTERVAL – 30-second window (ITU-R M.1371)', 'zn', 'start') +
    `<path class="ax" d="M${T0} 372H${T0 + 30 * PX}"/>` + [0, 10, 20, 30].map(s => D.t(T0 + s * PX, 390, s + ' s', 'bs')).join('') +
    rows.map((r, i) => { const y = 244 + i * 36; let t = ''; for (let s = 0; s <= 30; s += r[1]) t += `<line x1="${T0 + s * PX}" y1="${y - 12}" x2="${T0 + s * PX}" y2="${y + 8}" stroke="#16a34a" stroke-width="4" stroke-linecap="round"/>`; return D.hs('r' + i, `<rect class="hit" x="20" y="${y - 16}" width="${T0 + 30 * PX + 130 - 20}" height="30"/>` + D.t(240, y + 2, r[0], 'lb', 'end') + `<line x1="${T0}" y1="${y + 8}" x2="${T0 + 30 * PX}" y2="${y + 8}" stroke="currentColor" opacity=".3"/>` + t + D.t(T0 + 30 * PX + 14, y + 2, r[2], 'bs', 'start')); }).join(''),
  keys: {
    a1: ['AIS 1 (channel 87B, 161.975 MHz)', 'Default AIS channel. Each channel is divided into 1-minute frames of 2,250 slots; GMSK at 9,600 bit/s.'],
    a2: ['AIS 2 (channel 88B, 162.025 MHz)', 'Default AIS channel. The transponder transmits alternately on AIS 1 and AIS 2 and receives on both at once. A base station can assign other channels in some areas.'],
    res: ['SOTDMA reservation', 'Class A stations announce the slots they will use next, so other stations avoid them.'],
    own: ['Own-ship transmissions', 'Nominal 12.5 W (high) or 1 W (low).'],
    oth: ['Other stations', 'Every station keeps its own map of which slots are taken.'],
    utc: ['UTC timing', 'Exact UTC timing – normally from the internal GNSS receiver – keeps the slot map synchronised. After a power break the unit must regain timing before it transmits.'],
    r0: ['At anchor or moored', 'Not moving faster than 3 knots: dynamic report every 3 minutes.'],
    r1: ['0–14 knots', 'Every 10 seconds (3 1/3 s when changing course).'],
    r2: ['14–23 knots', 'Every 6 seconds (2 s when changing course).'],
    r3: ['Over 23 knots', 'Every 2 seconds. The interval is chosen automatically from SOG, rate of turn / heading change and navigational status – static and voyage data every 6 minutes or on change / request.'] } }); };
  const NF2 = () => { const D = ETO.D; return ETO.fig({ id: 'aisi', title: 'AIS transponder – antennas, inputs and outputs', w: 860, h: 380, minw: 680,
  svg: D.hs('vhf', `<line x1="380" y1="20" x2="380" y2="96" stroke="currentColor" stroke-width="4"/><circle cx="380" cy="20" r="4" fill="currentColor"/>`) + D.t(372, 30, 'VHF antenna (dedicated)', 'lb', 'end') + D.t(372, 46, 'separated from other VHF', 'bs', 'end') + D.w('380,96 380,150') +
    D.hs('gant', `<path class="sym" d="M464 70a16 13 0 0 1 32 0z"/><line x1="480" y1="70" x2="480" y2="82" stroke="currentColor" stroke-width="3"/>`) + D.t(504, 60, 'internal GNSS antenna', 'lb', 'start') + D.t(504, 76, 'clear sky view', 'bs', 'start') + D.w('480,82 480,150') +
    D.box(330, 150, 200, 90, 'AIS transponder', 'Class A', 'tp') +
    D.box(40, 146, 180, 48, 'External GNSS', 'posn · COG · SOG · UTC', 'eg') + D.pa('220,170 328,170') +
    D.box(40, 206, 180, 48, 'Gyro / THD', 'heading · ROT', 'gy') + D.pa('220,230 328,230') + D.t(274, 162, 'IEC 61162-1', 'bs') +
    D.box(40, 290, 180, 48, 'Power', 'main + emergency source', 'pw', '', 'alt') + D.w('220,314 430,314 430,240') +
    D.w('530,170 590,170') + D.dot(590, 170) + D.dot(590, 204) + D.w('590,134 590,274') +
    D.pa('590,134 648,134') + D.box(650, 110, 180, 48, 'MKD', 'alarms · own data · targets', 'mkd') +
    D.pa('590,204 648,204') + D.box(650, 180, 180, 48, 'Pilot plug', 'near conning position', 'pp') +
    D.pa('590,274 648,274') + D.box(650, 250, 180, 48, 'ECDIS · radar · VDR', 'IEC 61162-2', 'out') + D.t(740, 318, 'power outlet nearby for the PPU', 'bs'),
  keys: {
    vhf: ['VHF antenna', 'Dedicated to AIS, separated from the other VHF transmitting antennas and away from large obstructions (IMO SN/Circ.227 and maker). High VSWR or water in a connector reduces range.'],
    gant: ['Internal GNSS antenna', 'Separate antenna for the transponder’s own receiver: UTC timing and slot synchronisation, and fallback position.'],
    tp: ['AIS transponder', 'Selects the best position source in the fixed priority (external DGNSS, external GNSS, internal GNSS) and shows which it uses. Static data and installation settings are password-protected.'],
    eg: ['External GNSS', 'Normal source of the transmitted position, COG and SOG – usually the same as the bridge uses. If it fails the unit switches to the internal GNSS with an indication on the MKD.'],
    gy: ['Heading and ROT', 'From the gyro or THD. A missing heading is a common survey finding.'],
    pw: ['Power supply', 'Ship’s main supply with a supply from the emergency source as required by SOLAS II-1 and class – check the emergency load list and drawings.'],
    mkd: ['Minimum keyboard and display', 'Shows alarms, own data and a target list; must stay on and accessible to the watch.'],
    pp: ['Pilot plug', 'Pilot input / output port near the conning position for the pilot’s portable pilot unit (IEC 61993-2, SN/Circ.227). Test with a laptop and serial adapter: VDM / VDO sentences should be present.'],
    out: ['Outputs', 'High-speed IEC 61162-2 to ECDIS, radar and VDR (common practice 38,400 bit/s – confirm with maker).'] } }); };
  const S = [
    ['overview', '📶', 'Overview', () =>
      `<p>The <b>Automatic Identification System (AIS)</b> lets ships and shore stations exchange identity, position, course, speed and voyage information automatically on a <b>VHF data link</b>. SOLAS ships carry a <b>class A</b> transponder, type-approved to <b>IEC 61993-2</b> against the IMO AIS performance standard, using the radio technique defined in <b>ITU-R M.1371</b>. The navigating officers use it for collision avoidance and situational awareness; the ETO keeps it <b>correctly configured, interfaced, tested and ready for survey</b>.</p>` +
      H('What SOLAS V/19 says the AIS must do') + L([
        'Automatically provide information about the ship (identity, type, position, course, speed, navigational status and other safety-related information) to appropriately equipped shore stations, other ships and aircraft.',
        'Automatically receive such information from similarly fitted ships, monitor and track ships, and exchange data with shore-based facilities.',
        'Ships fitted with AIS shall <b>maintain AIS in operation at all times</b>, except where international agreements, rules or standards provide for the protection of navigational information (SOLAS V/19).']) +
      H('Carriage (SOLAS V/19)') + L([
        'All ships of <b>300 GT and upwards</b> engaged on international voyages.',
        'Cargo ships of <b>500 GT and upwards</b> not engaged on international voyages.',
        '<b>Passenger ships irrespective of size</b>.',
        'Equipment must be of a type approved by the Administration to the IMO performance standard (SOLAS V/18); the AIS is subject to an <b>annual test</b> (SOLAS V/18) – see the maintenance tab.']) +
      H('Class A and class B') + TB(['Item', 'Class A', 'Class B'], [
        ['Who carries it', 'SOLAS ships (carriage per SOLAS V/19)', 'Non-SOLAS craft, e.g. leisure and small work boats (voluntary or national rules)'],
        ['Standards', 'IEC 61993-2, ITU-R M.1371', 'Own IEC test standards, ITU-R M.1371'],
        ['Position report messages', 'Messages 1, 2 and 3', 'Messages 18 and 19 (static data in message 24)'],
        ['Display', 'Minimum keyboard and display (MKD) plus outputs to radar / ECDIS', 'Often no display of its own; connected to a plotter'],
        ['Reporting', 'Fixed reporting intervals by speed and course change (see VHF data link tab)', 'Less frequent reporting and lower transmit priority (ITU-R M.1371)']]) +
      H('Where AIS data goes') +
      `<p>AIS targets are shown on the ${A('radar.html', 'Radar &amp; ARPA')} and ${A('ecdis.html', 'ECDIS')} displays and recorded by the ${A('vdr.html', 'VDR / S-VDR')}. The transponder takes heading from the ${A('gyro.html', 'Gyrocompass &amp; Heading Systems')} and position from the ${A('gnss.html', 'GNSS Receivers')}. Decode captured !AIVDM / !AIVDO sentences with the ${A('network.html', 'Network &amp; Serial Calculators (NMEA / AIS decoder)')}. AIS-SARTs are part of the survival craft equipment covered in the ${A('gmdss.html', 'GMDSS &amp; Radio Equipment guide')}.</p>` + NOTE
    ],
    ['datalink', '📡', 'VHF data link & reporting intervals', () =>
      H('Channels (ITU-R M.1371)') + TB(['Channel', 'Frequency', 'Use'], [
        ['AIS 1 (VHF channel 87B)', '161.975 MHz', 'Default AIS channel'],
        ['AIS 2 (VHF channel 88B)', '162.025 MHz', 'Default AIS channel'],
        ['VHF channels 75 and 76', '156.775 MHz and 156.825 MHz', 'Long-range AIS broadcast (message 27) for reception by satellite']]) +
      L([
        'The transponder transmits alternately on AIS 1 and AIS 2 and receives on both at the same time. In some areas a competent authority may assign other channels by a channel-management command from a base station; the transponder switches automatically (ITU-R M.1371).',
        'Modulation is GMSK at <b>9,600 bit/s</b>; each channel is divided into frames of <b>1 minute</b> with <b>2,250 slots</b> per frame (ITU-R M.1371).',
        'Class A uses <b>SOTDMA</b> (self-organising time-division multiple access): each station announces the slots it will use next, so others avoid them. Exact UTC timing – normally from the internal GNSS receiver – is what keeps the slot map synchronised.',
        'Transmit power: nominal <b>12.5 W</b> high setting and <b>1 W</b> low setting (ITU-R M.1371 / IEC 61993-2).']) +
      NF1() + H('Class A reporting intervals (ITU-R M.1371)') + TB(['Ship condition', 'Dynamic report interval'], [
        ['At anchor or moored and not moving faster than 3 knots', '3 minutes'],
        ['0–14 knots', '10 seconds (3 1/3 s when changing course)'],
        ['14–23 knots', '6 seconds (2 s when changing course)'],
        ['Over 23 knots', '2 seconds'],
        ['Static and voyage-related data', 'Every 6 minutes, or on change / request']]) +
      `<p>The interval is chosen automatically from SOG, rate of turn / heading change and the navigational status – which is one reason why a correct heading input and a correctly set navigational status matter.</p>` +
      H('Messages you will meet (ITU-R M.1371)') + TB(['Message', 'Content'], [
        ['1, 2, 3', 'Class A position report – position, accuracy flag, SOG, COG, heading, ROT, navigational status, UTC second, RAIM flag'],
        ['5', 'Class A static and voyage-related data – MMSI, IMO number, call sign, name, type, dimensions / antenna position, draught, destination, ETA'],
        ['14', 'Safety-related broadcast message (short text, also used by AIS-SART, MOB and EPIRB-AIS devices)'],
        ['18, 19, 24', 'Class B position and static data'],
        ['21', 'Aids-to-navigation (AtoN) report'],
        ['27', 'Long-range AIS broadcast for satellite reception']]) + NOTE
    ],
    ['data', '📋', 'Static, dynamic & voyage data', () =>
      TB(['Data group', 'Contents', 'Entered / source'], [
        ['Static', 'MMSI, IMO number, call sign and name, length and beam, type of ship, location of the position-fixing antenna on board', 'Entered at installation (by technician); update only on change of ship particulars'],
        ['Dynamic', 'Position with accuracy indication and integrity status, UTC time, COG, SOG, heading, navigational status, rate of turn', 'Automatically from sensors; navigational status set by the officer of the watch'],
        ['Voyage-related', 'Draught, hazardous cargo type, destination and ETA, (route plan optional)', 'Entered manually by the bridge for each voyage'],
        ['Safety-related messages', 'Short text messages', 'Manually as needed']]) +
      H('Antenna position (reference point)') + L([
        'The position of the GNSS antenna is entered as distances <b>A</b> (to bow), <b>B</b> (to stern), <b>C</b> (to port) and <b>D</b> (to starboard); A + B gives the length and C + D the beam that other ships see (ITU-R M.1371 message 5).',
        'The class A unit holds <b>two sets</b> of reference-point values – one for the <b>external</b> GNSS antenna and one for the <b>internal</b> GNSS antenna – and transmits the set belonging to the source actually in use.',
        'Wrong A/B/C/D values make the AIS symbol appear in the wrong place or with the wrong size on other ships’ radar and ECDIS.']) +
      H('Navigational status (examples, ITU-R M.1371)') + TB(['Code', 'Meaning'], [
        ['0', 'Under way using engine'],
        ['1', 'At anchor'],
        ['2', 'Not under command'],
        ['3', 'Restricted manoeuvrability'],
        ['5', 'Moored'],
        ['8', 'Under way sailing'],
        ['15', 'Not defined (default)']]) +
      H('“Not available” values seen in a decoder (ITU-R M.1371)') + TB(['Field', 'Value meaning “not available”'], [
        ['Heading', '511'],
        ['Course over ground', '360.0 degrees (3600 in the raw field)'],
        ['Speed over ground', '102.3 knots (1023 in the raw field)'],
        ['Rate of turn', '-128 in the raw field'],
        ['Latitude / longitude', '91 degrees / 181 degrees']]) +
      L([
        'Paste an !AIVDO (own ship) sentence from the transponder’s output into the ' + A('network.html', 'NMEA / AIS decoder') + ' to see exactly what other ships receive – a heading of 511 means the gyro input is missing.',
        'The <b>position accuracy flag</b> is 1 for high accuracy (better than 10 m, e.g. DGNSS) and 0 for low accuracy (ITU-R M.1371).',
        'IMO guidance on operational use (IMO Res. A.1106(29), Revised guidelines for the onboard operational use of shipborne AIS) reminds the bridge to check static data and update voyage data and navigational status.']) + NOTE
    ],
    ['install', '🔧', 'Installation: GNSS, sensors & pilot plug', () =>
      NF2() + H('Internal vs external GNSS') + TB(['Source', 'Used for', 'If it fails'], [
        ['Internal GNSS receiver (in the transponder, with its own antenna)', 'UTC timing and slot synchronisation; fallback position source if the external position is lost or invalid', 'Timing may fall back to other stations’ transmissions (ITU-R M.1371); position may become unavailable'],
        ['External ship’s GNSS (via IEC 61162)', 'Normal source of the transmitted position, COG and SOG – usually the same position the bridge uses', 'Unit switches to the internal GNSS automatically, with an alarm / indication on the MKD']]) +
      L([
        'The priority between external DGNSS, external GNSS and internal GNSS is fixed in the AIS standard – the unit selects the best available source and shows which one it uses.',
        'Enter the reference-point values for both antennas (data tab).']) +
      H('Sensor inputs') + L([
        '<b>Heading</b> from the gyro or THD and <b>ROT</b> where available – a missing heading is a common survey finding; see ' + A('gyro.html', 'Gyrocompass &amp; Heading Systems') + '.',
        '<b>Position, COG, SOG, UTC</b> from the external GNSS – see ' + A('gnss.html', 'GNSS Receivers') + '.',
        'Sensor data enters on IEC 61162-1 serial inputs; the transponder outputs and the pilot / auxiliary ports use the high-speed IEC 61162-2 format (common practice is 38,400 bit/s – confirm with maker).']) +
      H('Pilot plug') + L([
        'A <b>pilot input / output port</b> close to the conning position lets a pilot’s portable pilot unit (PPU) use the ship’s AIS data (IEC 61993-2 and IMO installation guidelines, SN/Circ.227).',
        'The connector type and pin-out are given in the IMO installation guidelines and the maker’s manual; a power outlet should be available nearby for the pilot’s equipment.',
        'Test it with a laptop and serial adapter: VDM / VDO sentences should be present at the plug.']) +
      H('Antennas and installation') + L([
        'A <b>dedicated VHF antenna</b> for AIS, placed with separation from the other VHF transmitting antennas and away from large obstructions – follow the IMO installation guidelines (SN/Circ.227) and the maker’s distances.',
        'A separate GNSS antenna for the internal receiver with a clear view of the sky.',
        'Low-loss coax of the type the maker specifies; weatherproof connectors. High VSWR or water in a connector reduces range and can raise an alarm.',
        'The <b>minimum keyboard and display (MKD)</b> shows alarms, own data and a target list; it must stay on and accessible to the watch.',
        'Static data and installation settings are password-protected; changes are recorded.']) + NOTE
    ],
    ['identities', '🆘', 'Identities: MMSI, AIS-SART, MOB & EPIRB-AIS', () =>
      H('Identity formats (ITU-R M.585 / ITU-R M.1371)') + TB(['Identity', 'Format', 'Device'], [
        ['Ship station', 'MIDXXXXXX (9 digits, starting with the 3-digit Maritime Identification Digits)', 'Ship’s AIS, DSC and other equipment'],
        ['Coast / base station', '00MIDXXXX', 'Shore AIS base station'],
        ['Aid to navigation', '99MIDXXXX', 'AIS AtoN (real, synthetic or virtual)'],
        ['SAR aircraft', '111MIDXXX', 'AIS on search and rescue aircraft'],
        ['AIS-SART', '970XXYYYY', 'Search and rescue transmitter'],
        ['AIS MOB', '972XXYYYY', 'Man overboard device'],
        ['EPIRB-AIS', '974XXYYYY', 'AIS locating signal of an EPIRB']]) +
      H('AIS-SART') + L([
        'An <b>AIS-SART</b> transmits AIS position reports from a survival craft; it shows on AIS displays, radar and ECDIS as a SART symbol.',
        'An AIS-SART may be carried instead of a radar SART under SOLAS / GMDSS rules – it relies on other ships’ AIS receivers rather than X-band radar. Numbers carried and stowage are in the ' + A('gmdss.html', 'GMDSS &amp; Radio Equipment guide') + ' (SOLAS III/6).',
        'Test only in the maker’s <b>test mode</b>, which uses a test status so it is not treated as a real distress; follow the maker’s instructions.']) +
      H('AIS MOB and EPIRB-AIS') + L([
        'Personal AIS MOB devices (972) and the AIS locating signal of newer EPIRBs (974) appear on the AIS / ECDIS display as distress targets – crews should know what they look like.',
        'These identities are not the ship’s MMSI; they are programmed by the maker and the device must be registered as the flag / national rules require.']) +
      H('Ship’s MMSI') + L([
        'The MMSI is issued by the flag Administration and must match the ship station licence, the DSC equipment and the AIS static data.',
        'Never change the MMSI or IMO number in the AIS except on a documented change of ship particulars.']) + NOTE
    ],
    ['interfaces', '🔌', 'Interfaces & dependencies', () =>
      H('Data in and out (IEC 61162 / NMEA)') + TB(['Direction', 'Typical sentences', 'Connected to'], [
        ['In – heading / ROT', 'HDT, THS, ROT', 'Gyrocompass / THD'],
        ['In – position, COG, SOG, time', 'GGA, GNS, RMC, VTG, ZDA (as accepted by the maker)', 'External GNSS'],
        ['In – voyage and static data from the bridge', 'VSD, SSD (where a remote unit or ECDIS sets them)', 'ECDIS / INS / bridge PC (maker option)'],
        ['Out – other ships’ reports', 'VDM', 'Radar, ECDIS, VDR, pilot plug'],
        ['Out – own-ship reports', 'VDO', 'Radar, ECDIS, VDR, pilot plug'],
        ['Out – alerts', 'ALR / ALC / ALF (as fitted)', 'Bridge alert management / alarm panel'],
        ['Binary and safety messages', 'ABM, BBM, ABK', 'ECDIS / INS application (maker option)']]) +
      L([
        'Sentence structure, baud rates, IEC 61162-1 / -2 / -450 and how to listen to a line with a serial adapter are covered in ' + A('indcomms.html', 'Industrial Communications') + '; decode sentences with ' + A('network.html', 'Network &amp; Serial Calculators') + '.',
        'Alerts from the AIS are handled by the bridge alert management system where fitted – see ' + A('bam.html', 'Bridge Alert Management') + '.',
        'The VDR records AIS data – see ' + A('vdr.html', 'VDR / S-VDR') + '.']) +
      H('Power supply') + L([
        'The AIS is fed from the ship’s main supply with a supply from the emergency source as required by SOLAS II-1 for navigational aids and by class – check the ship’s emergency load list and drawings.',
        'Some installations take AIS power from a UPS or the radio battery system; follow the approved drawings – see the ' + A('upsguide.html', 'Battery &amp; UPS guide') + '.',
        'A supply interruption stops transmissions; after restart the unit must regain GNSS timing before it transmits again.']) +
      H('Cyber') + `<p>The AIS link to ECDIS and the bridge network is part of the OT network – see the ${A('cyber.html', 'Cyber &amp; OT Security guide')}. AIS messages themselves are not authenticated, so unexpected targets or messages should be cross-checked with radar.</p>` + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'Where the transponder, MKD, VHF and GNSS antennas, pilot plug and power supplies are, and how the unit is wired into the bridge interface diagram.',
        'How to read and check <b>static data</b> (MMSI, IMO number, name, call sign, type, dimensions, A/B/C/D for both antennas) – and that it is changed only under a documented procedure.',
        'The channels (AIS 1 161.975 MHz, AIS 2 162.025 MHz), SOTDMA principle and reporting intervals (ITU-R M.1371) – enough to explain why heading and GNSS timing matter.',
        'Internal vs external GNSS: which is in use, and what the MKD shows when the unit falls back to the internal receiver.',
        'How to capture an !AIVDO / !AIVDM sentence and decode it with the ' + A('network.html', 'NMEA / AIS decoder') + ' to prove what is being transmitted.',
        'How to read the transponder’s alarm list and VSWR / self-test information in the service menu.',
        'The identities of AIS-SART (970), AIS MOB (972) and EPIRB-AIS (974) per ITU-R M.585, and how to test an AIS-SART safely in test mode – see the ' + A('gmdss.html', 'GMDSS &amp; Radio Equipment guide') + '.',
        'The <b>annual AIS test</b> (SOLAS V/18, MSC.1/Circ.1252): who may do it, what is checked, and where the report is kept.',
        'That AIS must be kept in operation at all times (SOLAS V/19) unless the master decides otherwise under the recognised exceptions – the ETO does not switch it off for maintenance without the master’s agreement and a log entry.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & testing', () =>
      TB(['Interval', 'Task'], [
        ['Annually (SOLAS V/18; IMO MSC.1/Circ.1252 Guidelines on annual testing of AIS)', 'AIS annual test by an approved surveyor or an approved testing / servicing facility; test report kept on board'],
        ['Per Cargo Ship Safety Equipment / Passenger Ship Safety survey (SOLAS)', 'AIS examined and function-tested by the surveyor as part of the statutory survey'],
        ['Daily / each watch (common practice – confirm with maker / company procedure)', 'MKD on, no standing alarms, own-ship data (position source, heading) shown; navigational status and voyage data correct'],
        ['Monthly (common practice – confirm with maker / company procedure)', 'Check targets are received at expected range; check the pilot plug output with a laptop; read the alarm / event log'],
        ['Periodically (common practice – confirm with maker / company procedure)', 'Inspect VHF and GNSS antennas, cables, connectors and glands; check VSWR reading in the service menu'],
        ['After any repair, sensor change or software update', 'Re-check static data, both antenna positions, sensor inputs and outputs to radar / ECDIS / VDR; record in the log'],
        ['Per maker / SOLAS III and GMDSS rules', 'AIS-SART self-test and battery expiry – see the GMDSS guide']]) +
      H('What the annual test covers (MSC.1/Circ.1252 – outline)') + L([
        'Check of the static data programmed in the unit against the ship’s documents (MMSI, IMO number, name, call sign, dimensions, antenna positions).',
        'Check of sensor inputs (position, heading, speed, ROT where fitted) and of the data actually transmitted, using appropriate test equipment.',
        'Check of the installation – antennas, cabling and power supply – and of the radio performance, as detailed in the circular and by the testing facility.',
        'A test report is issued and kept on board for the surveyor and PSC.']) +
      H('Good practice') + L([
        'Keep a navigation-equipment log with AIS data changes, alarms, software versions and test reports.',
        'Keep spare fuses and the maker’s password / service information secure but available to the ETO.']) + NOTE
    ],
    ['trouble', '🧰', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely causes', 'Checks / actions'], [
        ['Other ships see wrong name / dimensions', 'Static data entered wrongly at installation; A/B/C/D wrong', 'Correct static data under documented procedure (password-protected); check both antenna position sets'],
        ['Low range / few targets', 'Antenna or cable damaged, high VSWR, poor antenna position, water in connector', 'Check VSWR on MKD / service menu, inspect antenna and connectors; replace cable if needed'],
        ['Heading shows 511 / not available', 'Gyro input lost, wrong sentence or baud rate, wrong input port', 'Check heading input status on MKD; listen to the line; check sentence type accepted by the maker'],
        ['Position from internal GNSS only', 'External GNSS input lost or invalid', 'Check external GNSS output and cable; restore external feed; confirm source changes back'],
        ['No position at all / not transmitting', 'Internal GNSS antenna fault and external input lost, transmitter fault, unit in silent mode', 'Check MKD alarms and both GNSS sources; check transmit status; call service if TX fault'],
        ['AIS targets missing on radar / ECDIS', 'VDM output not connected or wrong baud, display filter, interface fault', 'Check output port and baud rate; check display AIS settings; capture and decode VDM'],
        ['Own ship shown at wrong place on other ships’ displays', 'Wrong reference-point values or wrong datum / position source', 'Compare A/B/C/D with the drawing; check position source in use'],
        ['Pilot unit gets no data', 'Pilot plug wiring fault, wrong connector pin-out, port disabled', 'Test the plug with a laptop and serial adapter; check port configuration'],
        ['Frequent “transmitter malfunction” or antenna alarm', 'High VSWR, damaged antenna, supply voltage low', 'Inspect antenna and cable, check supply; call maker service if persistent'],
        ['AIS shows wrong navigational status (e.g. moored at sea)', 'Status not updated by the bridge', 'Inform the OOW – it is set manually']]) + NOTE
    ],
    ['survey', '🔍', 'Survey & audit points', () =>
      L([
        '<b>Annual test report</b> on board and in date (SOLAS V/18; MSC.1/Circ.1252).',
        '<b>Static data</b> correct: MMSI, IMO number, name, call sign, ship type, dimensions, antenna positions for both GNSS sources.',
        '<b>Voyage data</b> and navigational status kept up to date by the bridge.',
        '<b>Heading input</b> present and correct; position from the external GNSS in normal operation.',
        '<b>Pilot plug</b> fitted near the conning position and working.',
        '<b>AIS in operation</b> at all times (SOLAS V/19); any switch-off logged with the reason.',
        'AIS targets displayed on radar / ECDIS; MKD free of standing alarms.',
        'AIS-SART (where carried) in date and stowed per SOLAS III – see the ' + A('gmdss.html', 'GMDSS &amp; Radio Equipment guide') + '.',
        'Defects recorded, reported to the company and, where required, to flag / class – PSC may treat inoperative required navigation equipment as a detainable deficiency.']) + NOTE
    ],
    ['refs', '📚', 'References', () =>
      TB(['Document', 'What this guide uses it for'], [
        ['SOLAS Chapter V – Safety of Navigation (Regulations 18 and 19)', 'AIS carriage and functions, AIS in operation at all times (V/19); type approval and annual AIS test (V/18)'],
        ['IEC 61993-2 – Maritime navigation and radiocommunication equipment and systems: AIS – Part 2: Class A shipborne equipment', 'Class A AIS transponder requirements, pilot port, sensor inputs, power settings'],
        ['ITU-R M.1371 – Technical characteristics for an AIS using TDMA in the VHF maritime mobile band', 'AIS channels, SOTDMA, slots and frames, reporting intervals, messages, not-available values'],
        ['ITU-R M.585 – Assignment and use of identities in the maritime mobile service', 'MMSI formats; identities for AIS-SART (970), MOB (972), EPIRB-AIS (974), AtoN and base stations'],
        ['IMO MSC.1/Circ.1252 – Guidelines on annual testing of the AIS', 'Annual AIS test'],
        ['IMO SN/Circ.227 – Guidelines for the installation of a shipborne AIS', 'Antenna installation, pilot plug']]) +
      `<p>Also referred to in the text: the IMO AIS performance standard, IMO Res. A.1106(29) (Revised guidelines for the onboard operational use of shipborne AIS), SOLAS Chapter II-1 (emergency source of power), SOLAS Chapter III (AIS-SART carriage), IEC 61162 series (NMEA 0183 / IEC 61162-450). Makers’ manuals and the flag Administration give the actual requirements for each vessel.</p>` + NOTE
    ]
  ];
  ETO.page({
    title: 'AIS (Guide)', icon: '📶', accent: '#0369a1',
    subtitle: 'The ETO’s view of the class A AIS transponder – VHF data link channels and SOTDMA, static, dynamic and voyage data, reporting intervals, internal vs external GNSS, pilot plug, AIS-SART / MOB / EPIRB-AIS identities, interfaces, the annual test, troubleshooting and survey points.',
    refs: ['SOLAS Ch. V', 'IEC 61993-2', 'ITU-R M.1371', 'ITU-R M.585', 'MSC.1/Circ.1252', 'SN/Circ.227'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
