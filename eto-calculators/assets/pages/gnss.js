(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const NOTE = '<p>General guidance only. SOLAS Chapter V as amended, the flag State, the classification society, the equipment type approval and the makers’ manuals always govern. Values labelled “common practice” must be confirmed with the maker / company procedure.</p>';

  const S = [
    ['overview', '🛰️', 'Overview', () =>
      `<p>A <b>GNSS receiver</b> measures ranges to satellites and computes position, velocity (speed and course over ground, SOG / COG) and very accurate <b>time</b>. On most ships it is the primary position source for ECDIS, AIS, GMDSS equipment, the VDR and many other systems. The navigating officers use the position; the <b>ETO</b> normally looks after the receivers, antennas, cables, set-up, interfaces and power supplies.</p>` +
      H('What a GNSS receiver provides') + TB(['Output', 'Used by'], [
        ['Position (latitude / longitude, WGS 84)', 'ECDIS, AIS, radar chart overlay, GMDSS DSC and satcom, VDR, DP'],
        ['SOG / COG', 'ECDIS, radar, AIS, VDR; speed input for gyro correction on some installations'],
        ['UTC time and date', 'Bridge clocks, VDR, GMDSS equipment, AIS'],
        ['Fix quality, HDOP, satellites in use', 'ECDIS and AIS integrity, alarms, the ETO’s fault finding'],
        ['Heading (GNSS compass only)', 'Heading sensor where type-approved – see the gyro guide']]) +
      H('Why the ETO cares') + L([
        'One wrong position can corrupt ECDIS route monitoring, AIS reports, GMDSS distress positions and VDR records at the same time.',
        'Most faults are not in the receiver but in <b>antennas, coax cables, connectors, splitters, power and serial interfaces</b> – the ETO’s home ground.',
        'GNSS signals are very weak and can be <b>jammed or spoofed</b>; recognising this quickly is a safety skill.',
        'Serial data uses NMEA 0183 / IEC 61162-1 (and Ethernet IEC 61162-450 on newer bridges) – see ' + A('indcomms.html', 'Industrial Communications') + ' and the ' + A('network.html', 'Network &amp; Serial Calculators') + '.']) +
      `<p>Related guides: ${A('gyro.html', 'Gyrocompass &amp; Heading Systems')}, ${A('speedlog.html', 'Speed Log')}, ${A('ecdis.html', 'ECDIS')}, ${A('ais.html', 'AIS')}, ${A('radar.html', 'Radar &amp; ARPA')}, ${A('vdr.html', 'VDR / S-VDR')}, ${A('gmdss.html', 'GMDSS &amp; Radio Equipment')}, ${A('dpsystem.html', 'DP System')} and ${A('cyber.html', 'Cyber &amp; OT Security')}.</p>` + NOTE
    ],
    ['solas', '📜', 'SOLAS V carriage', () =>
      `<p>SOLAS Chapter V, <b>Regulation 19</b> sets the carriage requirements for shipborne navigational systems and equipment; <b>Regulation 18</b> requires the equipment to be type-approved to performance standards not inferior to those adopted by IMO, and to be maintained.</p>` +
      TB(['Applies to (SOLAS V/19)', 'Position-fixing equipment'], [
        ['All ships irrespective of size', 'A receiver for a global navigation satellite system or a terrestrial radionavigation system, or other means, suitable for use at all times throughout the intended voyage to establish and update the ship’s position by automatic means']]) +
      L([
        'The requirement is for <b>automatic</b> position fixing available <b>throughout the intended voyage</b>; in practice this is met with a GNSS receiver, and most ships carry two.',
        'Receivers must meet the IMO performance standard for the system they use – IMO has adopted performance standards for GPS, GLONASS, Galileo and BeiDou receivers and for multi-system shipborne radionavigation receivers; the IEC 61108 series gives the test standards.',
        'Equipment that consumes position – AIS, ECDIS (Reg. 19) and the VDR (Reg. 20) – depends on it; see ' + A('ais.html', 'AIS') + ', ' + A('ecdis.html', 'ECDIS') + ' and ' + A('vdr.html', 'VDR / S-VDR') + '.',
        'GMDSS: SOLAS IV/18 requires equipment that can include the ship’s position in a distress alert to be fed automatically from an internal or external navigation receiver if one is installed; otherwise the position and time must be updated manually at intervals not exceeding 4 hours while under way – see ' + A('gmdss.html', 'GMDSS &amp; Radio Equipment') + '.',
        'High-speed craft, offshore units and non-SOLAS vessels may follow other codes (HSC Code, MODU Code, flag rules) – check the applicable certificate.',
        'The emergency source of electrical power must supply the navigational aids required by Regulation V/19 (SOLAS II-1 Reg. 43 for cargo ships – 18 hours; Reg. 42 for passenger ships – 36 hours).']) + NOTE
    ],
    ['systems', '🌐', 'Constellations & augmentation', () =>
      `<p>Ships use <b>GPS</b> (USA), <b>GLONASS</b> (Russia), <b>Galileo</b> (EU) and <b>BeiDou</b> (China). Modern receivers track several constellations at once.</p>` +
      H('Key concepts') + TB(['Concept', 'What it means for the ETO'], [
        ['Multi-constellation', 'More satellites in view gives better geometry, availability and integrity; check which constellations are enabled in the receiver set-up'],
        ['DGNSS (beacon)', 'Corrections from shore reference stations broadcast on MF radiobeacons, received by a beacon receiver or combined antenna; some administrations have reduced or withdrawn beacon services – check current lists of radio signals'],
        ['SBAS', 'Satellite-based augmentation (e.g. WAAS, EGNOS, MSAS, GAGAN) broadcasts corrections and integrity from geostationary satellites on the GNSS frequency – no extra antenna'],
        ['HDOP', 'Horizontal dilution of precision – a number expressing how good the satellite geometry is; low is good, high means poorer accuracy even with many satellites'],
        ['Fix quality / mode', 'No fix, 2D/3D, autonomous, differential, estimated (dead reckoning) – carried in the NMEA sentences and must be passed on to ECDIS and AIS'],
        ['RAIM / integrity', 'Receiver autonomous integrity monitoring checks the satellite measurements against each other and flags or excludes inconsistent ones'],
        ['Datum', 'Position output should be WGS 84 to match ECDIS / ENC; a wrong local datum setting shifts the position'],
        ['Time', 'GNSS time (UTC in ZDA / RMC) is often used to synchronise bridge clocks, VDR and GMDSS equipment']]) +
      H('DGNSS and SBAS in practice') + L([
        'Differential and SBAS modes improve accuracy and add integrity information – but the receiver must be set to use them, and the status (differential / autonomous) shown to the officers.',
        'When corrections are lost the receiver normally falls back to autonomous mode with an indication – not an error in itself, but it must be visible.',
        'A beacon receiver needs the right station (automatic or manual selection); a wrong or distant station gives poorer corrections.',
        'SBAS coverage is regional – outside a service area SBAS mode adds nothing.']) +
      H('HDOP in practice') + L([
        'HDOP depends on <b>geometry</b>: satellites spread round the sky give low HDOP; satellites bunched in one part of the sky give high HDOP.',
        'Masts, funnels, cranes and cargo can block part of the sky and raise HDOP – a siting issue, not a receiver fault.',
        'HDOP and position-loss alarm limits are set in the receiver / ECDIS per maker and company procedure.']) + NOTE
    ],
    ['antenna', '📡', 'Antenna siting & cables', () =>
      H('Antenna siting') + L([
        'Clear view of the sky down to low elevation all round; avoid masts, funnels and large structures shadowing the antenna.',
        'Keep away from the radar beam, satcom (VSAT / Inmarsat / L-band) antennas and HF whips; follow the maker’s minimum separation distances.',
        'Mount rigidly – vibration and a loose mast top give noisy positions. For GNSS compasses the antenna baseline and alignment to the ship’s centre line are critical.',
        'Record the antenna position relative to the conning position / reference point – ECDIS and AIS need these offsets (AIS internal and external antenna positions).',
        'Reflections from nearby structures and the sea (<b>multipath</b>) degrade accuracy – higher, clearer positions are better.']) +
      H('Cables and connectors') + L([
        'Most antennas are <b>active</b> (built-in low-noise amplifier) and are powered with DC <b>through the coax</b>; a short or open cable shows as “antenna fault” or “no satellites”.',
        'Coax loss rises with length and frequency – use the cable type and maximum length allowed by the maker; avoid sharp bends and crushed cable.',
        'Water ingress in outdoor connectors is the commonest fault: use correct connectors, seal with self-amalgamating tape (and outer protection), add drip loops.',
        'Antenna splitters must pass DC to the antenna from only one receiver (the others DC-blocked), per maker.',
        'Lightning / surge protection per maker; bond as specified.']) +
      H('Quick antenna checks') + TB(['Check', 'What it tells you'], [
        ['Receiver satellite / SNR page', 'Low signal levels on all satellites point at antenna, cable or connector; low levels in one sector point at shadowing'],
        ['Antenna supply voltage at the receiver end', 'Missing or short-circuited supply points at cable or antenna fault (measure per maker with the right adapter)'],
        ['Visual inspection on deck', 'Damaged radome, loose mounting, corroded or wet connector, chafed cable'],
        ['Compare with second receiver', 'If the other receiver is fine, the fault is local to this receiver, antenna or cable']]) + NOTE
    ],
    ['jam', '⚠️', 'Jamming & spoofing', () =>
      `<p>GNSS signals arrive at very low power, so they are easy to overpower. Interference may be accidental (faulty onboard equipment, nearby transmitters) or deliberate.</p>` +
      H('Recognising it') + L([
        '<b>Jamming</b> (interference) causes loss of fix, falling signal-to-noise, “no position” alarms – often on several receivers at once.',
        '<b>Spoofing</b> (false signals) is more dangerous: the receiver keeps a “valid” fix that is wrong – position jumps, ship shown inland or at an airport, sudden SOG/COG changes, time jumps, AIS targets all clustering.',
        'A GNSS compass or anything else that uses GNSS (time, heading, SOG) is affected at the same time.']) +
      H('What to do') + L([
        'Cross-check with radar ranges/bearings, echo sounder depth against chart, gyro heading against COG, and log speed against SOG; integrity monitoring (RAIM) in the receiver helps.',
        'Inform the OOW / Master – navigation may need to continue on radar, visual and dead reckoning.',
        'Check first that the source is not on board: a newly installed or faulty transmitter near the antenna can jam it.',
        'Report interference per flag / company procedure and record it; note that AIS, GMDSS DSC position, ECDIS and DP may all be affected together.',
        'After the event, check that receivers have recovered, the time is correct and that consumers have returned to the normal source.']) +
      H('Systems affected together') + TB(['System', 'Effect'], [
        ['ECDIS', 'Wrong or lost own-ship position; route monitoring alarms'],
        ['AIS', 'Wrong own position transmitted; other ships’ positions may also be wrong in the same area'],
        ['GMDSS DSC / satcom', 'Wrong or missing position in a distress alert unless updated manually'],
        ['VDR', 'Records the wrong data – note the times'],
        ['Gyro speed / latitude correction', 'Wrong correction input if taken from GNSS'],
        ['DP', 'GNSS position reference rejected or, worse, accepted when wrong']]) +
      `<p>See also ${A('cyber.html', 'Cyber &amp; OT Security')} for network-side threats.</p>` + NOTE
    ],
    ['outputs', '🔌', 'Outputs & sentences', () =>
      `<p>GNSS receivers send IEC 61162-1 / NMEA 0183 sentences (and IEC 61162-450 Ethernet on newer bridges). Protocol and wiring detail are in ${A('indcomms.html', 'Industrial Communications')}; decode a sentence with the ${A('network.html', 'Network &amp; Serial Calculators')}.</p>` +
      H('Common talker IDs and sentences') + TB(['Item', 'Meaning'], [
        ['GP / GL / GA / GB or BD / GN', 'GPS / GLONASS / Galileo / BeiDou / combined multi-constellation GNSS'],
        ['GGA, GNS, RMC, GLL', 'Position, fix quality, time; GNS for multi-constellation'],
        ['VTG', 'Course and speed over ground'],
        ['ZDA', 'UTC time and date'],
        ['GSA, GSV, GST', 'DOP and active satellites; satellites in view; pseudorange error statistics'],
        ['DTM', 'Datum reference in use']]) +
      L([
        'Several isolated serial outputs feed ECDIS, AIS, radar, VDR, GMDSS and others; a distribution unit or buffer is used when there are more listeners than outputs.',
        'Configure the right baud rate, sentence set and update rate at each output; many “no data” faults are configuration, not hardware.',
        'The fix quality / mode indicator must reach ECDIS and AIS – disabling it or sending a fixed “valid” flag hides failures.',
        'Some receivers also give a <b>1 PPS</b> timing pulse or alarm contacts – per maker.']) + NOTE
    ],
    ['deps', '🕸️', 'Interfaces & dependencies', () =>
      H('Who uses GNSS data') + TB(['Consumer', 'Position / speed / time use'], [
        ['ECDIS', 'Primary position, SOG/COG; secondary position source for monitoring'],
        ['AIS', 'Position, SOG, COG, UTC from external GNSS (internal GNSS as back-up)'],
        ['Radar / ARPA', 'Position for chart overlay; SOG where selected as speed source'],
        ['Autopilot / track control', 'Track control uses position and cross-track error from ECDIS'],
        ['VDR', 'Position, speed and time recorded'],
        ['GMDSS (DSC, satcom)', 'Position and time for distress alerts – lost GNSS means manual position entry'],
        ['Gyrocompass', 'Latitude and possibly speed for error correction'],
        ['DP system', 'DGNSS among the position references'],
        ['Satcom / VSAT / TV antennas', 'Position for satellite selection']]) +
      L([
        'Know, for each consumer, <b>which</b> receiver it is using now and how it is switched to the second receiver.',
        'Speed: GNSS gives SOG / COG only – not speed through the water; see ' + A('speedlog.html', 'Speed Log') + ' for STW sources.',
        'Consumer set-up is covered in ' + A('ecdis.html', 'ECDIS') + ', ' + A('ais.html', 'AIS') + ', ' + A('radar.html', 'Radar &amp; ARPA') + ', ' + A('autopilot.html', 'Autopilot') + ', ' + A('vdr.html', 'VDR / S-VDR') + ' and ' + A('gyro.html', 'Gyrocompass &amp; Heading Systems') + '; DP references in the ' + A('dpsystem.html', 'DP System guide') + '.']) +
      H('Power supply and reserve') + L([
        'GNSS receivers are normally fed from the main and emergency switchboard (bridge navigation distribution panel), often with a <b>UPS or 24 V DC battery</b> back-up.',
        'The emergency source must supply the navigational aids required by SOLAS V/19 – for 18 hours on cargo ships (SOLAS II-1 Reg. 43) and 36 hours on passenger ships (SOLAS II-1 Reg. 42).',
        'After a power interruption a receiver needs some time to regain a fix (per maker) – consumers will show “no position” meanwhile.',
        'Check UPS / battery autonomy and alarms periodically – see ' + A('upsguide.html', 'Battery &amp; UPS guide') + '.',
        'Know which breakers feed each receiver and splitter – label them, and never isolate a position sensor at sea without the OOW’s agreement.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'How many receivers the ship carries, where each receiver, antenna, splitter and beacon receiver is, and which are listed on the Record of Equipment.',
        'Receiver set-up: enabled constellations, DGNSS / SBAS mode, datum, antenna offsets, alarm limits (HDOP, position loss), output sentences and baud rates.',
        'The <b>interface diagram</b>: which consumer uses which receiver and how to change over.',
        'How to read the satellite / SNR page and interpret HDOP, fix mode and differential status.',
        'How to recognise jamming and spoofing, which systems are affected, and how to report it.',
        'Antenna cable routes, connector locations and how to check the antenna supply.',
        'How to read and check GNSS sentences with a serial listener / laptop (read-only, isolated) and the ' + A('network.html', 'NMEA decoder') + '.',
        'Power supplies, UPS / battery back-up and emergency supply for each receiver.',
        'That the officers are the users: agree every change, test or isolation with the OOW / Master and record it.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & testing', () =>
      TB(['Interval', 'Task'], [
        ['Daily', 'Check receiver status for alarms, fix mode, HDOP and satellites in use; compare positions of both receivers, ECDIS and AIS (common practice – confirm with maker / company procedure)'],
        ['Weekly / monthly', 'Check position alarms reach ECDIS / BAM, changeover between receivers and back-up power changeover (common practice – confirm with maker / company procedure)'],
        ['Periodically', 'Inspect GNSS / beacon antennas, mountings, cables and connectors for water ingress and damage (common practice – confirm with maker / company procedure)'],
        ['After any change', 'Re-check antenna siting and offsets after new antennas or structures; re-check all consumers after receiver software / firmware updates'],
        ['Annual (SOLAS V/18)', 'VDR annual performance test – includes checking that position, speed and time inputs are recorded correctly'],
        ['At safety equipment survey', 'Position-fixing equipment listed on the Record of Equipment examined by the surveyor']]) +
      L([
        'Keep software / firmware versions recorded; updates may change sentence output – re-check consumers after any update.',
        'Keep spares agreed with the maker (antenna, connectors, fuses, serial interface parts).',
        'Record GNSS outages and suspected interference with time and position.']) + NOTE
    ],
    ['trouble', '🧰', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely causes', 'Checks / actions'], [
        ['GNSS “no fix” on one receiver', 'Antenna or coax fault, water in connector, antenna power short, splitter DC problem', 'Check satellite / SNR page, antenna supply voltage, connectors, cable'],
        ['All GNSS receivers lose fix together', 'Jamming / interference, onboard emitter near antenna', 'Cross-check other position sources; note time and position; report per procedure; check onboard transmitters'],
        ['Position jumps or ship shown inland', 'Spoofing, wrong datum, multipath', 'Cross-check radar / depth / dead reckoning; check datum; report suspected spoofing'],
        ['HDOP high, poor accuracy', 'Few satellites, shadowing by structure, constellations disabled', 'Check sky view, enabled constellations, antenna siting'],
        ['Position offset by a constant amount on the chart', 'Wrong datum set in receiver, wrong antenna offsets', 'Set WGS 84; check antenna position offsets in ECDIS / AIS'],
        ['Differential status lost', 'Beacon station out of range or withdrawn, beacon antenna fault, SBAS outside coverage', 'Check beacon station selection and signal; check current lists of radio signals; accept autonomous mode with indication'],
        ['ECDIS / AIS shows no position, receiver shows fix', 'Serial link fault, wrong baud rate or sentence set, distribution unit output', 'Check data with a listener at the port; check polarity, configuration and distribution unit'],
        ['Noisy position and SOG at sea', 'Loose antenna mounting, multipath, vibration', 'Check mounting and siting; compare with second receiver'],
        ['Time wrong on bridge clocks / VDR', 'Time source receiver lost fix or wrong sentence, wrong time-zone set-up', 'Check ZDA / RMC source and set-up'],
        ['Second receiver on splitter has no fix', 'DC supplied from both receivers or from none, splitter fault', 'Check splitter DC pass / block arrangement per maker'],
        ['Loss of fix when a satcom or radio transmits', 'Interference from nearby antenna, insufficient separation', 'Check separation distances and cable routing; relocate per maker']]) + NOTE
    ],
    ['survey', '🔍', 'Survey & audit points', () =>
      L([
        '<b>Safety equipment survey</b> (Cargo Ship Safety Equipment Certificate / passenger ship safety survey): position-fixing equipment on the Record of Equipment is examined.',
        '<b>Port State Control</b> commonly checks: GNSS position and alarms working, position correct on ECDIS and AIS, datum WGS 84, GMDSS equipment receiving position.',
        'Consistency: GNSS position consistent between ECDIS, AIS and GMDSS equipment; time consistent on VDR and GMDSS.',
        'Type approval: equipment must be type-approved to IMO performance standards (SOLAS V/18); on EU-flag ships marine equipment carries the wheel mark under the Marine Equipment Directive.',
        '<b>VDR annual performance test</b> (SOLAS V/18) – the test report shows whether position inputs were recorded.',
        'ISM audits: procedures for loss of position and GNSS interference, records of reported interference, familiarisation of officers with receiver changeover.',
        'Defects that affect required equipment should be reported per company procedure and flag / class requirements; the Master may need to inform the next port.']) + NOTE
    ],
    ['refs', '📚', 'References', () =>
      TB(['Document', 'What this guide uses it for'], [
        ['SOLAS Chapter V – Safety of Navigation (Regulations 18, 19)', 'Carriage requirement for automatic position fixing, type approval, VDR annual performance test'],
        ['SOLAS Chapter IV – Radiocommunications (Regulation 18)', 'Position updating of GMDSS equipment, 4-hour manual update'],
        ['IMO performance standards for shipborne GPS, GLONASS, Galileo and BeiDou receivers and for multi-system shipborne radionavigation receivers', 'Receiver requirements – summarised qualitatively'],
        ['IEC 61108 series – Maritime navigation and radiocommunication equipment and systems: global navigation satellite systems (GNSS)', 'Receiver test standards'],
        ['IEC 61162 series (Parts 1, 450) – Maritime navigation and radiocommunication equipment and systems: digital interfaces', 'GNSS sentences, talker IDs, Ethernet multicast'],
        ['IEC 60945 – Maritime navigation and radiocommunication equipment and systems: general requirements', 'Environmental and EMC requirements']]) +
      `<p>Also referred to in the text: SOLAS Chapter II-1 Regulations 42 and 43 (emergency source of power – navigational aids for 36 h / 18 h); current lists of radio signals for DGNSS beacon stations. The makers’ manuals give the actual set-up values, cable limits and separation distances for each installation.</p>` + NOTE
    ]
  ];
  ETO.page({
    title: 'GNSS Receivers (Guide)', icon: '🛰️', accent: '#2563eb',
    subtitle: 'The ETO’s view of GNSS receivers – SOLAS V carriage, GPS / GLONASS / Galileo / BeiDou, DGNSS and SBAS, HDOP, antenna siting and cables, jamming and spoofing, outputs, interfaces, power supply, maintenance and troubleshooting.',
    refs: ['SOLAS Chapter V', 'SOLAS Chapter IV', 'IMO GNSS receiver performance standards', 'IEC 61108 series', 'IEC 61162 series', 'IEC 60945'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
