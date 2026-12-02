(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const NOTE = '<p>General guidance only. SOLAS Chapter V as amended, the flag State, the classification society, the equipment type approval and the makers’ manuals always govern. Values labelled “common practice” must be confirmed with the maker / company procedure.</p>';

  const S = [
    ['overview', '📍', 'Overview', () =>
      `<p>Heading, position, speed, depth, wind and rate of turn are the <b>raw sensor data</b> that almost every bridge system depends on. The navigating officers use the information; the <b>ETO</b> normally looks after the sensors themselves, their power supplies, their interfaces and the distribution of their data to radar, ECDIS, AIS, autopilot, VDR, GMDSS and (on DP vessels) the DP system.</p>` +
      H('Sensors covered on this page') + TB(['Sensor', 'What it provides'], [
        ['Gyrocompass (mechanical or fibre-optic)', 'True heading (and often rate of turn) by non-magnetic means'],
        ['Magnetic compass / transmitting heading device (THD)', 'Magnetic heading independent of ship power (standard compass); THD transmits heading electronically'],
        ['GNSS receiver (GPS, GLONASS, Galileo, BeiDou)', 'Position, time, speed and course over ground; integrity / quality indicators'],
        ['Speed and distance measuring device (speed log)', 'Speed through the water (and over the ground for some Doppler logs)'],
        ['Echo sounder', 'Depth of water below the transducer, corrected to keel or surface by offset'],
        ['Anemometer', 'Apparent wind speed and direction; true wind calculated with heading and speed'],
        ['Rate-of-turn indicator', 'Rate of change of heading, usually derived from the gyro']]) +
      H('Why the ETO cares') + L([
        'One wrong or frozen heading or position can corrupt radar target vectors, ECDIS route monitoring, AIS reports, autopilot steering and VDR records at the same time.',
        'Most faults are not in the sensor itself but in <b>power, cabling, connectors, antennas, serial interfaces and distribution units</b> – the ETO’s home ground.',
        'Serial data uses NMEA 0183 / IEC 61162-1 (and Ethernet IEC 61162-450 on newer bridges) – see ' + A('indcomms.html', 'Industrial Communications') + ' and the ' + A('network.html', 'Network &amp; Serial Calculators (NMEA decoder)') + '.']) +
      `<p>Related guides: ${A('radarecdis.html', 'Radar, ECDIS &amp; AIS guide')}, ${A('bridgesys.html', 'Autopilot, BNWAS, VDR &amp; Navigation Lights guide')}, ${A('dpsystem.html', 'DP System guide')} (DP reference and sensor redundancy) and ${A('upsguide.html', 'Battery &amp; UPS guide')}.</p>` + NOTE
    ],
    ['solas', '📜', 'SOLAS V carriage', () =>
      `<p>SOLAS Chapter V, <b>Regulation 19</b> sets the carriage requirements for shipborne navigational systems and equipment, stepped by ship size (gross tonnage) and ship type. <b>Regulation 18</b> requires the equipment to be type-approved and to conform to performance standards not inferior to those adopted by IMO, and requires it to be maintained. Below is a summary of the sensor-related items only – always check the current consolidated text, flag requirements and the ship’s Record of Equipment.</p>` +
      TB(['Applies to (SOLAS V/19)', 'Sensor-related equipment'], [
        ['All ships irrespective of size', 'Properly adjusted standard magnetic compass (or other means independent of any power supply) to determine heading; means of correcting heading and bearings to true at all times; a receiver for a global navigation satellite system or terrestrial radionavigation system (or other means) to establish and update position by automatic means'],
        ['150 GT and upwards and passenger ships irrespective of size', 'Spare magnetic compass interchangeable with the standard compass (or other means)'],
        ['300 GT and upwards and passenger ships irrespective of size', 'Echo-sounding device (or other electronic means) to measure and display available depth; speed and distance measuring device (or other means) to indicate speed and distance through the water; properly adjusted transmitting heading device (or other means) to transmit heading to radar, plotting aid and AIS'],
        ['500 GT and upwards', 'Gyrocompass (or other means) to determine and display heading by shipborne non-magnetic means and transmit it to radar, plotting aid and AIS; gyro heading repeater (or other means) at the emergency steering position, if provided'],
        ['50 000 GT and upwards', 'Rate-of-turn indicator (or other means); speed and distance measuring device (or other means) to indicate speed and distance over the ground in the forward and athwartship direction']]) +
      L([
        'AIS and ECDIS carriage are also in Regulation 19 and the VDR is in Regulation 20 – they are not sensors but they <b>consume</b> sensor data; see the ' + A('radarecdis.html', 'Radar, ECDIS &amp; AIS guide') + ' and ' + A('bridgesys.html', 'Autopilot, BNWAS, VDR &amp; Navigation Lights guide') + '.',
        'High-speed craft, offshore units and non-SOLAS vessels may follow other codes (HSC Code, MODU Code, flag rules) – check the applicable certificate.',
        'Equipment fitted beyond the minimum (e.g. a second gyro) still has to be kept working if it is listed on the Record of Equipment or used for an approved function (e.g. DP).',
        'The emergency source of electrical power must supply the navigational aids required by Regulation V/19 (SOLAS II-1 Reg. 43 for cargo ships – 18 hours; Reg. 42 for passenger ships – 36 hours).']) + NOTE
    ],
    ['gyro', '🧭', 'Gyrocompass', () =>
      `<p>A mechanical gyrocompass uses a fast-spinning rotor whose spin axis is made <b>north-seeking</b> by gravity control and damping, so that it settles in the meridian and indicates <b>true</b> heading – not affected by the ship’s magnetism.</p>` +
      H('Principle and settling') + L([
        'Two gyroscopic properties are used: <b>rigidity in space</b> and <b>precession</b>. Gravity control converts the earth’s rotation into a precession that drives the spin axis towards the meridian; damping makes the oscillation die away.',
        '<b>Settling time</b>: after switch-on (or after a power interruption) the gyro needs time to settle on the meridian. The IMO performance standard sets a limit; the real figure is in the maker’s manual – usually several hours for a mechanical gyro. Heading must not be relied on until the gyro reports settled.',
        'Many gyros keep running from a DC back-up supply when ship’s AC fails, precisely to avoid a long re-settle.']) +
      H('Errors and correction inputs') + TB(['Error', 'Cause', 'Correction input'], [
        ['Speed (steaming) error', 'The north-south component of ship speed adds to the earth’s rotation; error grows with speed, is greatest on north/south courses, zero on east/west, and grows with latitude', 'Ship speed – manual entry or automatic from speed log or GNSS'],
        ['Latitude (damping) error', 'Damped gyros settle slightly off the meridian by an amount that depends on latitude', 'Latitude – manual entry or automatic from GNSS'],
        ['Ballistic / acceleration errors', 'Speed and course changes temporarily disturb the sensitive element', 'Designed out by the maker; allow the gyro to steady after large manoeuvres'],
        ['Residual / installation error', 'Lubber line misalignment, sphere ageing', 'Gyro error determined by bearings / azimuths, entered or corrected per maker']]) +
      `<p>If speed or latitude inputs come from GNSS or the log and that source fails, many gyros fall back to the last value or manual – check that the correction input is valid (see Troubleshooting).</p>` +
      H('Outputs and distribution') + TB(['Output', 'Notes'], [
        ['Serial heading (IEC 61162-1 / NMEA 0183)', 'True heading sentences (e.g. HDT, THS) and rate of turn (ROT); several independent isolated outputs for radar, ECDIS, AIS, autopilot, VDR'],
        ['High-speed serial (IEC 61162-2)', 'Faster update rate for radar / ARPA, autopilot and DP where required'],
        ['Step-by-step output', 'Older repeaters and radars; a defined number of steps per degree (commonly 1/6° per step – confirm with maker); repeaters must be aligned to the master after any interruption'],
        ['Synchro output', 'Older analogue repeaters and radars; needs reference voltage'],
        ['Heading on Ethernet (IEC 61162-450)', 'On integrated bridges, distributed as multicast datagrams']]) +
      H('Repeaters and heading distribution units') + L([
        '<b>Repeaters</b>: steering repeater at the helm, bearing repeaters on the bridge wings, heading repeater at the emergency steering position, digital repeaters in cabins / ECR.',
        '<b>Heading distribution / interface units</b> take one or more gyros and provide many isolated outputs; on two-gyro systems they include a <b>changeover</b> (manual or automatic) and a <b>heading comparison</b> alarm.',
        'When changing gyro, the autopilot and other consumers must follow the selected source – check that radar, AIS and ECDIS all show the same heading afterwards.']) +
      H('Typical gyro alarms') + L([
        'Power failure / supply changeover to DC back-up; low back-up battery.',
        'Gyro failure / follow-up failure / sensitive element fault; not settled.',
        'Heading deviation between two heading sources (comparator).',
        'Speed or latitude input invalid / timed out.',
        'Output or repeater fault.',
        'On newer bridges, alerts are handled in line with the IMO performance standard for bridge alert management (BAM).']) + NOTE
    ],
    ['magfog', '🧲', 'Magnetic compass, THD & FOG', () =>
      H('Magnetic compass') + L([
        'The <b>standard magnetic compass</b> is the heading reference that works <b>without electrical power</b>. It indicates compass heading; true heading = compass heading corrected for <b>deviation</b> (ship’s own magnetism, varies with heading) and <b>variation</b> (local earth’s field, from the chart).',
        'Deviation is reduced by a <b>compass adjuster</b> using correctors and the residual is recorded on a <b>deviation card</b>; when and how the compass is adjusted is set by flag / company requirements.',
        'Deviation changes after structural work, cargo of magnetic material, new electrical equipment or cables near the compass. Every equipment maker states a <b>compass safe distance</b> (marked per IEC 60945) – respect it when installing anything on the bridge or monkey island.',
        'Compass lighting is often from the emergency supply – a classic defect item.']) +
      H('Transmitting heading device (THD)') + L([
        'A THD transmits heading electronically (IEC 61162 output). A <b>transmitting magnetic compass</b> uses a sensor (e.g. fluxgate or optical pick-up) on the standard compass; its heading is magnetic and must be corrected for deviation and variation before use as true heading.',
        'Smaller ships use the THD to feed radar, plotting aid and AIS where no gyro is required (see SOLAS tab). The IMO performance standard for THDs covers accuracy and outputs.',
        'GNSS (satellite) compasses with two or more antennas derive heading from carrier phase; they are used as heading sensors on many ships – use only within their type approval and remember they share GNSS vulnerabilities (jamming / spoofing, poor sky view).']) +
      H('Fibre-optic gyro (FOG) and other solid-state gyros') + L([
        'A FOG measures rotation using the <b>Sagnac effect</b>: light sent both ways round a coil of optical fibre arrives with a phase difference proportional to rotation rate. Three axes plus accelerometers form an inertial unit that finds north from the earth’s rotation.',
        'No spinning rotor or supporting fluid: short settling, little routine maintenance, often provides heading, roll, pitch and rate of turn in one unit.',
        'Ring-laser gyros work on the same principle with a laser cavity.',
        'Settling time, accuracy, latitude limits and speed / latitude input requirements are per maker and type approval.']) + NOTE
    ],
    ['gnss', '🛰️', 'GNSS receivers', () =>
      `<p>A GNSS receiver measures ranges to satellites and computes position, velocity (SOG/COG) and very accurate time. Ships use <b>GPS</b> (USA), <b>GLONASS</b> (Russia), <b>Galileo</b> (EU) and <b>BeiDou</b> (China); IMO has adopted performance standards for receivers of each, and for multi-system receivers.</p>` +
      H('Key concepts') + TB(['Concept', 'What it means for the ETO'], [
        ['Multi-constellation', 'More satellites in view gives better geometry, availability and integrity; check which constellations are enabled in the receiver set-up'],
        ['DGNSS (beacon)', 'Corrections from shore reference stations broadcast on MF radiobeacons, received by a beacon receiver or combined antenna; some administrations have reduced or withdrawn beacon services – check current lists of radio signals'],
        ['SBAS', 'Satellite-based augmentation (e.g. WAAS, EGNOS, MSAS, GAGAN) broadcasts corrections and integrity from geostationary satellites on the GNSS frequency – no extra antenna'],
        ['HDOP', 'Horizontal dilution of precision – a number expressing how good the satellite geometry is; low is good, high means poorer accuracy even with many satellites'],
        ['Fix quality / mode', 'No fix, 2D/3D, autonomous, differential, estimated (dead reckoning) – carried in the NMEA sentences and must be passed on to ECDIS and AIS'],
        ['Datum', 'Position output should be WGS 84 to match ECDIS / ENC; a wrong local datum setting shifts the position'],
        ['Time', 'GNSS time (UTC in ZDA / RMC) is often used to synchronise bridge clocks, VDR and GMDSS equipment']]) +
      H('Antenna siting') + L([
        'Clear view of the sky down to low elevation all round; avoid masts, funnels and large structures shadowing the antenna.',
        'Keep away from the radar beam, satcom (VSAT / Inmarsat / L-band) antennas and HF whips; follow the maker’s minimum separation distances.',
        'Mount rigidly – vibration and a loose mast top give noisy positions. For GNSS compasses the antenna baseline and alignment to the ship’s centre line are critical.',
        'Record the antenna position relative to the conning position / reference point – ECDIS and AIS need these offsets (AIS internal and external antenna positions).']) +
      H('Cables and connectors') + L([
        'Most antennas are <b>active</b> (built-in low-noise amplifier) and are powered with DC <b>through the coax</b>; a short or open cable shows as “antenna fault” or “no satellites”.',
        'Coax loss rises with length and frequency – use the cable type and maximum length allowed by the maker; avoid sharp bends and crushed cable.',
        'Water ingress in outdoor connectors is the commonest fault: use correct connectors, seal with self-amalgamating tape (and outer protection), add drip loops.',
        'Antenna splitters must pass DC to the antenna from only one receiver (the others DC-blocked), per maker.',
        'Lightning / surge protection per maker; bond as specified.']) +
      H('Jamming and spoofing awareness') + L([
        '<b>Jamming</b> (interference) causes loss of fix, falling signal-to-noise, “no position” alarms – often on several receivers at once.',
        '<b>Spoofing</b> (false signals) is more dangerous: the receiver keeps a “valid” fix that is wrong – position jumps, ship shown inland or at an airport, sudden SOG/COG changes, time jumps, AIS targets all clustering.',
        'Cross-check with radar ranges/bearings, echo sounder depth against chart, gyro heading against COG, and log speed against SOG; integrity monitoring (RAIM) in the receiver helps.',
        'Report interference per flag / company procedure and record it; note that AIS, GMDSS DSC position, ECDIS and DP may all be affected together.']) + NOTE
    ],
    ['logsounder', '🌊', 'Speed log, echo sounder, wind & ROT', () =>
      H('Speed log') + TB(['Type', 'Principle', 'Measures / notes'], [
        ['Electromagnetic (EM) log', 'A sensor creates a magnetic field; seawater flowing past (a conductor) induces a voltage proportional to speed (Faraday)', 'Speed through the water (STW), usually longitudinal only; needs conductive water; sensor fouling, air bubbles and hull position affect accuracy; often a retractable or flush sensor'],
        ['Doppler log', 'Acoustic beams transmitted at an angle; frequency shift of the echo is proportional to speed', 'Water-track gives STW; bottom-track gives speed over ground (SOG) when the bottom is within range; dual-axis versions give forward and athwartship speed'],
        ['GNSS', 'Velocity from satellite signals', 'SOG and COG only – not speed through the water; not a substitute where STW is required']]) +
      L([
        'STW vs SOG: the difference is the current (tidal stream). Radar collision avoidance and true-wind calculation normally need STW; ECDIS track and ETA use SOG. Many systems let you select the source – know what each consumer is using.',
        'Calibration is done by runs against GNSS or a measured distance, per maker; correction factors are entered in the log electronics.',
        'Logs give pulse outputs (e.g. distance pulses) and serial sentences (VBW, VHW, VLW) to radar, ECDIS, VDR and gyro speed correction.']) +
      H('Echo sounder') + L([
        'A <b>transducer</b> in the hull bottom (or in a tank) sends acoustic pulses and measures the echo time from the seabed; depth = half the travel time × speed of sound in water.',
        'The measured value is <b>depth below transducer</b>. A <b>draft offset</b> is entered to show depth below keel (negative offset = transducer to keel) or below surface (positive offset = waterline to transducer). Always check which reference is displayed (DBT / DBK / DBS or DPT with offset).',
        'Common frequencies are in the tens to hundreds of kHz – lower frequency for deeper water (common practice – confirm with maker).',
        'False echoes: aeration, propeller wash, shallow water multiples, wrong gain, fouled transducer, sea chest noise.',
        'Depth is recorded by the VDR; the sounder normally has its own history/alarm settings (shallow-water alarm).']) +
      H('Anemometer') + L([
        'Measures <b>apparent wind</b> (relative to the ship). <b>True wind</b> needs ship heading (gyro) and speed (log or GNSS) – a gyro or speed fault gives a wrong true wind.',
        'NMEA MWV sentence carries wind angle with an R (relative) or T (true / theoretical) flag – check that each consumer interprets it correctly.',
        'Siting: clear of masts and funnel exhaust; heading alignment of the sensor to the bow must be set in the set-up.',
        'On DP vessels wind sensors feed the DP wind feed-forward – see the ' + A('dpsystem.html', 'DP System guide') + '.']) +
      H('Rate of turn (ROT)') + L([
        'ROT is the rate of change of heading in degrees per minute; usually derived from the gyro or FOG and sent in the ROT sentence (negative = turning to port).',
        'Displayed on a ROT indicator, used by autopilot / track control and sent to AIS (where available) and VDR.']) + NOTE
    ],
    ['distrib', '🔌', 'Data distribution (IEC 61162)', () =>
      `<p>Navigation sensors talk to consumers mainly with <b>IEC 61162-1</b> (equivalent to <b>NMEA 0183</b>) serial data; newer integrated bridges also use Ethernet to <b>IEC 61162-450</b>. Wiring, RS-422 and network detail are in ${A('indcomms.html', 'Industrial Communications')}; decode a sentence with the ${A('network.html', 'Network &amp; Serial Calculators (NMEA decoder)')}.</p>` +
      H('IEC 61162-1 / NMEA 0183 essentials') + L([
        'Standard rate <b>4800 bit/s</b> (IEC 61162-1); high-speed <b>38 400 bit/s</b> (IEC 61162-2) for faster sensors such as heading for radar.',
        'Electrical: differential, RS-422-compatible; <b>one talker to several listeners</b>, listeners isolated (opto-isolated) – a talker can drive only a limited number of listeners, so use buffer / distribution units.',
        'Sentence: <code>$</code> + 2-character <b>talker ID</b> + 3-character <b>sentence formatter</b>, comma-separated fields, <code>*</code> + 2-hex-digit <b>checksum</b> (XOR of characters between $ and *), CR LF; maximum 82 characters (IEC 61162-1).',
        'Lines start with <code>!</code> instead of <code>$</code> for encapsulated data (e.g. AIS VDM/VDO).']) +
      H('Common talker IDs and sentences') + TB(['Item', 'Meaning'], [
        ['GP / GL / GA / GB or BD / GN', 'GPS / GLONASS / Galileo / BeiDou / combined multi-constellation GNSS'],
        ['HE / HC', 'Heading from north-seeking gyro / heading from magnetic compass'],
        ['SD / VD / II', 'Sounder depth / Doppler velocity sensor / integrated instrumentation'],
        ['GGA, GNS, RMC, GLL', 'Position, fix quality, time; GNS for multi-constellation'],
        ['VTG', 'Course and speed over ground'],
        ['HDT, THS, HDG', 'True heading; true heading with status; magnetic heading with deviation and variation'],
        ['ROT', 'Rate of turn (deg/min, negative = port)'],
        ['VBW, VHW, VLW', 'Dual ground/water speed; water speed and heading; distance travelled'],
        ['DPT, DBT', 'Depth with offset; depth below transducer'],
        ['MWV', 'Wind speed and angle (relative or true)'],
        ['ZDA', 'UTC time and date'],
        ['GSA, GSV, GST', 'DOP and active satellites; satellites in view; pseudorange error statistics']]) +
      H('IEC 61162-450 (Ethernet)') + L([
        'Sentences are carried in <b>UDP multicast</b> datagrams on a dedicated network, organised in transmission groups; devices must be configured with the right groups and unique identifiers.',
        'Network switches, cabling and isolation are as important as the sensors – one switch failure can remove many feeds; redundancy is per system design.',
        'Cyber and network security of such networks is addressed by <b>IEC 61162-460</b>; never connect laptops or USB devices to the navigation network without authorisation.']) +
      H('Practical interface points') + L([
        'Check polarity (A/B, + / −) and screen termination (one end, per maker) on every serial link.',
        'Configure the right baud rate, sentence set and update rate at the talker; many “no data” faults are configuration, not hardware.',
        'Keep an up-to-date <b>interface diagram</b> showing every talker, listener, distribution unit and port.']) + NOTE
    ],
    ['deps', '🕸️', 'Dependencies & power', () =>
      H('Who uses gyro and GNSS') + TB(['Consumer', 'Heading (gyro / THD)', 'Position / speed (GNSS / log)'], [
        ['Radar / ARPA', 'Heading for stabilised (north-up / course-up) display and true target vectors', 'Speed (STW or SOG) for true motion and true vectors; position for chart overlay'],
        ['ECDIS', 'Heading for ship symbol and radar overlay', 'Primary position, SOG/COG; secondary position source for monitoring; depth from sounder'],
        ['AIS', 'Heading and ROT in the position report', 'Position, SOG, COG, UTC from external GNSS (internal GNSS as back-up)'],
        ['Autopilot / track control', 'Heading is the controlled variable; heading monitor compares two sources', 'Track control uses position and cross-track error from ECDIS'],
        ['VDR', 'Heading recorded', 'Position, speed, depth, wind and other sensor data recorded'],
        ['DP system', 'Multiple gyros voted / compared', 'DGNSS among the position references; wind sensors; motion sensors'],
        ['GMDSS (DSC, satcom)', 'Not normally', 'Position and time for distress alerts – lost GNSS means manual position entry'],
        ['Satcom / VSAT / TV antennas', 'Heading for antenna stabilisation / pointing', 'Position for satellite selection']]) +
      L([
        'One heading source failing can therefore raise alarms on many systems at once – start fault finding at the <b>sensor and distribution unit</b>.',
        'Know, for each consumer, <b>which</b> sensor it is using now and how it is switched to the back-up.',
        'DP sensor redundancy and voting are covered in the ' + A('dpsystem.html', 'DP System guide') + '; radar, ECDIS and AIS set-up in the ' + A('radarecdis.html', 'Radar, ECDIS &amp; AIS guide') + '; autopilot and VDR in the ' + A('bridgesys.html', 'Autopilot, BNWAS, VDR &amp; Navigation Lights guide') + '.']) +
      H('Power supply and reserve') + L([
        'Navigation sensors are normally fed from the main and emergency switchboard (bridge navigation distribution panel), often with an automatic changeover and a <b>UPS or 24 V DC battery</b> back-up.',
        'The emergency source must supply the navigational aids required by SOLAS V/19 – for 18 hours on cargo ships (SOLAS II-1 Reg. 43) and 36 hours on passenger ships (SOLAS II-1 Reg. 42).',
        'Mechanical gyros benefit from an uninterrupted supply – a short black-out without back-up can mean hours of re-settling.',
        'Check UPS / battery autonomy and alarms periodically – see ' + A('upsguide.html', 'Battery &amp; UPS guide') + '.',
        'Know which breakers feed each sensor – label them, and never isolate a nav sensor at sea without the OOW’s agreement.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'Which navigation sensors the ship carries, where each sensor, antenna and transducer is, and which are required by SOLAS V/19 for this ship (Record of Equipment).',
        'The <b>interface diagram</b>: every talker, listener, distribution / changeover unit, baud rate and sentence – and which consumer uses which source.',
        'How to start, stop and change over the gyros; how long the gyro needs to settle; what happens on power failure; how speed and latitude corrections are fed.',
        'How to read gyro error from the bridge compass error records and how to apply a correction per maker.',
        'GNSS set-up: enabled constellations, DGNSS / SBAS mode, datum, antenna offsets, alarm limits (HDOP, position loss).',
        'How to recognise jamming and spoofing and which systems are affected.',
        'Echo sounder draft offset and displayed reference; speed log source (STW / SOG) for each consumer; true vs relative wind.',
        'How to read and check NMEA sentences with a serial listener / laptop (read-only, isolated) and the ' + A('network.html', 'NMEA decoder') + '.',
        'Power supplies, UPS / battery back-up and emergency supply for each sensor.',
        'Compass safe distances before installing any new equipment on the bridge or monkey island.',
        'That the officers are the users: agree every change, test or isolation with the OOW / Master and record it.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & testing', () =>
      TB(['Interval', 'Task'], [
        ['Each watch / daily', 'Gyro and magnetic compass error determined and recorded by the navigating officers (seamanship practice; company procedure); ETO follows up on any trend'],
        ['Daily', 'Check gyro, GNSS, log, sounder and wind status pages for alarms; compare heading on gyro, repeaters, radar, ECDIS and AIS (common practice – confirm with maker / company procedure)'],
        ['Weekly / monthly', 'Check repeater alignment, heading comparator alarm, gyro changeover, GNSS alarms and back-up power changeover (common practice – confirm with maker / company procedure)'],
        ['Periodically', 'Inspect GNSS / beacon antennas, cables and connectors for water ingress and damage; inspect anemometer bearings and mounting (common practice – confirm with maker / company procedure)'],
        ['Per maker running hours', 'Mechanical gyro: supporting fluid and sensitive element (sphere) service or replacement; fan and filter cleaning'],
        ['When drydocked / per maker', 'Clean and inspect echo sounder transducers and log sensors; check Doppler / EM log sensor and sea valve; check draft offsets after work'],
        ['After any change', 'Calibrate speed log by runs against GNSS / measured distance; check sounder offset; check magnetic compass deviation after structural or electrical changes near the compass'],
        ['Per flag / company', 'Magnetic compass adjustment and new deviation card by a compass adjuster'],
        ['Annual (SOLAS V/18)', 'VDR annual performance test – includes checking that sensor data inputs are recorded correctly'],
        ['At safety equipment survey', 'Navigation equipment listed on the Record of Equipment examined by the surveyor']]) +
      L([
        'Keep software / firmware versions recorded; GNSS and ECDIS updates may change sentence output – re-check consumers after any update.',
        'Keep spares agreed with the maker (fuses, supporting fluid if applicable, serial interface cards, antenna connectors).']) + NOTE
    ],
    ['trouble', '🧰', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely causes', 'Checks / actions'], [
        ['Gyro heading wrong by a constant amount', 'Gyro not settled, speed / latitude input wrong or frozen, wrong correction entered', 'Check settled status, speed and latitude inputs and source; compare with compass error from bearings'],
        ['Gyro heading wanders after a black-out', 'Gyro restarted and is re-settling', 'Use second gyro / THD and magnetic compass; inform OOW; wait settling time per maker; check why back-up supply did not hold'],
        ['Repeater differs from master gyro', 'Step repeater lost alignment, step / synchro wiring fault', 'Realign repeater to master per maker; check wiring and supply'],
        ['Heading deviation alarm between gyros', 'One gyro drifting or failed, wrong source on one consumer', 'Compare both against compass error; change over to good gyro; investigate faulty unit'],
        ['Radar / ECDIS heading frozen, other displays OK', 'Lost serial link or listener port, wrong baud rate', 'Check NMEA data with a listener at the port; check polarity, distribution unit output, configuration'],
        ['GNSS “no fix” on one receiver', 'Antenna or coax fault, water in connector, antenna power short, splitter DC problem', 'Check satellite / SNR page, antenna supply voltage, connectors, cable'],
        ['All GNSS receivers lose fix together', 'Jamming / interference, onboard emitter near antenna', 'Cross-check other position sources; note time and position; report per procedure; check onboard transmitters'],
        ['Position jumps or ship shown inland', 'Spoofing, wrong datum, multipath', 'Cross-check radar / depth / dead reckoning; check datum; report suspected spoofing'],
        ['HDOP high, poor accuracy', 'Few satellites, shadowing by structure, constellations disabled', 'Check sky view, enabled constellations, antenna siting'],
        ['Echo sounder shows wrong depth', 'Draft offset wrong, wrong reference displayed, aeration, fouling', 'Check offset and display reference against draft; check gain; inspect transducer at docking'],
        ['Speed log reads zero or erratic', 'Sensor fouled, air under hull, retractable sensor not lowered, electronics fault', 'Check sensor position and sea valve; compare with GNSS SOG; check calibration'],
        ['True wind wrong but apparent wind OK', 'Wrong heading or speed input, STW / SOG mix-up', 'Check heading and speed sources feeding the wind calculation'],
        ['AIS shows wrong heading or no heading', 'Heading not connected or wrong sentence / talker to AIS', 'Check AIS sensor port configuration and data; see Radar, ECDIS & AIS guide']]) + NOTE
    ],
    ['survey', '🔍', 'Survey & audit points', () =>
      L([
        '<b>Safety equipment survey</b> (Cargo Ship Safety Equipment Certificate / passenger ship safety survey): navigation equipment on the Record of Equipment is examined – gyro, magnetic compasses, THD, GNSS, log, echo sounder, ROT indicator where required.',
        '<b>Port State Control</b> commonly checks: gyro and magnetic compass error records, deviation card, compass lighting, gyro repeaters working (including emergency steering position), GNSS position and alarms, echo sounder and speed log operation, heading and position correct on radar, ECDIS and AIS.',
        'Consistency: same heading on gyro, repeaters, radar, ECDIS, AIS and autopilot; GNSS position consistent between ECDIS, AIS and GMDSS equipment.',
        'Type approval: equipment must be type-approved to IMO performance standards (SOLAS V/18); on EU-flag ships marine equipment carries the wheel mark under the Marine Equipment Directive.',
        'Maintenance records: maker service reports (gyro), PMS entries, defect reports and how temporary failures were reported.',
        '<b>VDR annual performance test</b> (SOLAS V/18) – the test report shows whether sensor inputs were recorded.',
        'ISM audits: procedures for loss of heading / position, GNSS interference reporting, and familiarisation of officers with sensor changeover.',
        'Defects that affect required equipment should be reported per company procedure and flag / class requirements; the Master may need to inform the next port.']) + NOTE
    ],
    ['refs', '📚', 'References', () =>
      TB(['Document', 'What this guide uses it for'], [
        ['SOLAS Chapter V – Safety of Navigation (Regulations 18, 19, 20)', 'Carriage requirements by ship size, type approval and performance standards, VDR annual performance test'],
        ['IMO Resolution A.424(XI) – Performance standards for gyro-compasses', 'Gyrocompass requirements (settling, accuracy, outputs) – summarised qualitatively'],
        ['IMO Resolution MSC.116(73) – Performance standards for marine transmitting heading devices (THDs)', 'THD function and outputs'],
        ['IMO Resolution MSC.96(72) – Performance standards for devices to measure and indicate speed and distance', 'Speed log functions (STW, SOG)'],
        ['IEC 61162 series (Parts 1, 2, 450, 460) – Maritime navigation and radiocommunication equipment and systems: digital interfaces', 'NMEA 0183-equivalent sentences, 4800 and 38 400 bit/s, 82-character sentence, Ethernet multicast, network security'],
        ['IEC 60945 – Maritime navigation and radiocommunication equipment and systems: general requirements', 'Environmental and EMC requirements, compass safe distance marking']]) +
      `<p>Also referred to in the text: SOLAS Chapter II-1 Regulations 42 and 43 (emergency source of power – navigational aids for 36 h / 18 h); IMO performance standards for GPS, GLONASS, Galileo, BeiDou and multi-system shipborne receivers, for echo-sounding equipment, rate-of-turn indicators and magnetic compasses; IMO performance standard for bridge alert management (BAM); the IEC 61108 series (GNSS receiver test standards). The makers’ manuals give the actual settling times, intervals and set-up values for each installation.</p>` + NOTE
    ]
  ];
  ETO.page({
    title: 'Gyro, GNSS & Navigation Sensors (Guide)', icon: '📍', accent: '#1d4ed8',
    subtitle: 'The ETO’s view of navigation sensors – SOLAS V carriage, gyrocompass, magnetic compass and THD, fibre-optic gyro, GNSS receivers, speed log, echo sounder, anemometer and rate of turn, IEC 61162 / NMEA data distribution, system dependencies, power supply, maintenance and troubleshooting.',
    refs: ['SOLAS Chapter V', 'IMO A.424(XI)', 'IMO MSC.116(73)', 'IMO MSC.96(72)', 'IEC 61162 series', 'IEC 60945'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
