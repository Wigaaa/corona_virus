(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const NOTE = '<p>General guidance only. SOLAS Chapter V as amended, the flag State, the classification society, the equipment type approval and the makers’ manuals always govern. Values labelled “common practice” must be confirmed with the maker / company procedure.</p>';

  const S = [
    ['overview', '🌊', 'Overview', () =>
      `<p>The <b>echo sounder</b> (echo-sounding device) measures and displays the depth of water under the ship. It is the bridge team’s direct check against grounding and a cross-check of the ship’s position against the chart. The navigating officers use the information; the <b>ETO</b> normally looks after the transducer, transceiver, display, offsets, alarms, power supply and distribution of depth data.</p>` +
      H('Main parts') + TB(['Part', 'Function'], [
        ['Transducer', 'Converts electrical pulses to sound and the returning echo back to an electrical signal; fitted in the hull bottom'],
        ['Transceiver', 'Generates the transmit pulse, amplifies and processes the echo; often near the transducer'],
        ['Display / recorder unit', 'Shows depth, echo history and alarms on the bridge; holds the offset and alarm settings'],
        ['Interface outputs', 'Depth sentences to ECDIS, VDR and other consumers']]) +
      H('Why the ETO cares') + L([
        'The value shown depends on a <b>draft offset</b> that someone has to set correctly – a wrong offset gives a wrong under-keel figure without any alarm.',
        'The transducer is in the hull bottom – inspection and replacement are linked to dry-docking and watertight integrity.',
        'Depth is recorded by the VDR and often shown on ECDIS; a lost link affects both.']) +
      `<p>Related guides: ${A('speedlog.html', 'Speed Log')}, ${A('ecdis.html', 'ECDIS')}, ${A('vdr.html', 'VDR / S-VDR')}, ${A('bam.html', 'Bridge Alert Management')}, ${A('gnss.html', 'GNSS Receivers')}.</p>` + NOTE
    ],
    ['solas', '📜', 'SOLAS V carriage', () =>
      `<p>SOLAS Chapter V, <b>Regulation 19</b> sets the carriage requirements for shipborne navigational equipment; <b>Regulation 18</b> requires type approval to IMO performance standards and maintenance. The echo-sounder row is:</p>` +
      TB(['Applies to (SOLAS V/19)', 'Requirement'], [
        ['300 GT and upwards and passenger ships irrespective of size', 'An echo-sounding device (or other electronic means) to measure and display the available depth of water']]) +
      L([
        'The IMO performance standards for echo-sounding equipment set the depth ranges, accuracy, display, recording / retrievable depth history, alarm and output requirements – check the standard itself for the values.',
        'The emergency source of electrical power must supply the navigational aids required by Regulation V/19 (SOLAS II-1 Reg. 43 for cargo ships – 18 hours; Reg. 42 for passenger ships – 36 hours).',
        'Equipment fitted beyond the minimum (e.g. a second transducer or a navigational sonar) still has to be kept working if it is listed on the Record of Equipment.']) + NOTE
    ],
    ['principle', '🔊', 'Principle', () =>
      `<p>The transducer sends a short acoustic pulse vertically downwards. The pulse reflects from the seabed and returns. The equipment measures the <b>two-way travel time</b> <i>t</i> and calculates:</p>` +
      `<p><b>depth below transducer = speed of sound in water × t ÷ 2</b></p>` +
      L([
        'The speed of sound in seawater is about 1500 m/s and varies with temperature, salinity and pressure; the sounder uses a fixed or set value, so very warm, cold or fresh water gives a small error (per maker).',
        'Example: an echo returning after 0.02 s with 1500 m/s gives 1500 × 0.02 ÷ 2 = 15 m below the transducer.',
        'Frequency: common frequencies are in the tens to hundreds of kHz – lower frequency reaches deeper water, higher frequency gives better shallow-water resolution (common practice – confirm with maker).',
        '<b>Pulse length, gain and range</b> are set automatically or by the operator: too much gain shows noise and false echoes; too little loses a soft bottom.',
        'The beam has a width, so on a sloping or rough seabed the first echo comes from the nearest point within the beam, not necessarily straight below.']) + NOTE
    ],
    ['transducer', '🔩', 'Transducer, tank & window', () =>
      H('Mounting arrangements') + TB(['Arrangement', 'Notes'], [
        ['Flush through-hull', 'Transducer face flush with the bottom plating; serviced in dry dock'],
        ['In a tank behind an acoustic window', 'Transducer inside a small fluid-filled tank welded to the hull, sound passing through a window or the plating; the tank fluid and any trapped air affect performance – per maker'],
        ['Through a sea valve (some designs)', 'Can be withdrawn afloat per maker’s procedure'],
        ['Two transducers (some ships)', 'E.g. forward and aft, or for different frequencies; selected at the display']]) +
      L([
        'Siting avoids air bubbles from the bow and propeller wash, and noisy areas such as sea chests and thrusters (per yard / maker).',
        'The transducer face must not be painted with ordinary antifouling unless the maker allows it – paint and fouling weaken the signal.',
        'Air trapped under the transducer or in a tank stops the sound almost completely – after docking check that tanks are refilled and vented per maker.',
        'Hull penetrations and cable glands are watertight-integrity items; inspect them at docking.',
        'Record the <b>transducer position</b>: vertical distance from the keel and from the waterline at the reference draft – needed for the offsets.']) + NOTE
    ],
    ['offset', '📏', 'Draft offset & depth reference', () =>
      `<p>The sounder measures <b>depth below the transducer</b>. An <b>offset</b> converts this to the reference the bridge wants. Always check which reference is displayed.</p>` +
      TB(['Reference', 'How it is obtained', 'Changes with loading?'], [
        ['Depth below transducer (DBT)', 'Raw measurement, offset 0', 'No'],
        ['Depth below keel (DBK)', 'DBT minus the vertical distance from transducer to keel (negative offset)', 'No – the transducer-to-keel distance is fixed by the hull geometry (trim and hull shape aside)'],
        ['Depth below surface (DBS)', 'DBT plus the distance from waterline to transducer (positive offset)', 'Yes – the waterline-to-transducer distance changes with draft, so the offset must be updated']]) +
      L([
        'In the NMEA <b>DPT</b> sentence, depth is given relative to the transducer plus an <b>offset field</b>: positive = distance from transducer to waterline, negative = distance from transducer to keel. Consumers that use DPT must apply the offset correctly.',
        'Older sentences <b>DBT</b>, <b>DBK</b> and <b>DBS</b> each carry one reference.',
        'For under-keel clearance the bridge normally wants <b>depth below keel</b>. A keel offset set to zero shows more water than there really is under the keel.',
        'Squat and trim reduce the real clearance at the bow or stern compared with the transducer position – the sounder shows the depth only at the transducer.',
        'Check the offset after docking, transducer replacement, software reset or display replacement, and record it.']) + NOTE
    ],
    ['display', '📈', 'Display, recording & alarm', () =>
      H('Display') + L([
        'Shows the current depth digitally and an <b>echo history</b> (scrolling picture of seabed profile), with range scale, units (metres, feet, fathoms) and the active reference / offset.',
        'Older equipment used a paper recorder; modern units store the history electronically and allow retrieval per the IMO performance standard.',
        'Check that the date / time on the sounder matches the ship’s clock (often set from GNSS) so recorded history lines up with the VDR.']) +
      H('Shallow-water alarm') + L([
        'The operator sets a <b>shallow-depth alarm</b> limit; when the measured depth (in the displayed reference) falls below it, the sounder raises an audible and visual alert.',
        'Some units also have a deep-water alarm or a “lost bottom” indication.',
        'On newer bridges the alarm is handled in line with the IMO performance standard for bridge alert management – see ' + A('bam.html', 'Bridge Alert Management') + '.',
        'The alarm limit refers to the displayed reference – a limit set for depth below keel is wrong if the display is switched to depth below surface.']) +
      H('Depth on other displays') + L([
        'ECDIS can show the sounder depth alongside the chart – a useful cross-check of position; see ' + A('ecdis.html', 'ECDIS') + '.',
        'The VDR records depth – see ' + A('vdr.html', 'VDR / S-VDR') + '.']) + NOTE
    ],
    ['interference', '📡', 'False echoes & interference', () =>
      TB(['Cause', 'What you see', 'What to do'], [
        ['Aeration (air bubbles) from bow, propeller wash, manoeuvring, heavy weather', 'Lost bottom, intermittent depth', 'Compare at steady speed; check transducer siting; note conditions'],
        ['Second sounder, Doppler log or sonar at a similar frequency', 'Regular stripes or spikes on the echo history', 'Switch off the other unit briefly to confirm; use synchronisation or different frequencies per maker'],
        ['Multiple echoes in shallow water', 'Second echo at twice the depth', 'Reduce gain / range; read the first echo'],
        ['Fish, thermoclines, suspended sediment', 'Echoes in mid-water', 'Interpret with the seabed trace; adjust gain'],
        ['Electrical noise (bad screen, earthing, VFDs, thrusters)', 'Noise across the whole picture', 'Check cable screens and earthing; separate from power cables'],
        ['Soft bottom (mud)', 'Weak or thick bottom echo', 'Adjust gain; use lower frequency where available'],
        ['Fouled or painted transducer, air in tank', 'Weak echoes everywhere', 'Inspect at docking; refill / vent tank per maker']]) +
      L([
        'Never ignore a sudden change in depth reading near the coast – treat it as real until proved false.']) + NOTE
    ],
    ['deps', '🕸️', 'Interfaces & dependencies', () =>
      `<p>Depth is sent mainly as <b>IEC 61162-1</b> (NMEA 0183) serial sentences – talker ID <b>SD</b> (sounder, depth) – and on newer bridges over Ethernet (<b>IEC 61162-450</b>). Wiring, RS-422 and network detail are in ${A('indcomms.html', 'Industrial Communications')}; decode a sentence with the ${A('network.html', 'Network &amp; Serial Calculators')} (NMEA decoder).</p>` +
      H('Outputs') + TB(['Output', 'Notes'], [
        ['DPT', 'Depth below transducer plus offset (and on newer versions the range scale in use)'],
        ['DBT / DBK / DBS', 'Depth below transducer / keel / surface (older sentences)'],
        ['Alarm output / alert sentences', 'Shallow-depth alarm to BAM or the central alert system where connected'],
        ['Time input', 'UTC from GNSS on some units']]) +
      H('Users') + TB(['Consumer', 'Use'], [
        ['ECDIS', 'Depth display and position cross-check against the chart'],
        ['VDR', 'Depth recorded'],
        ['Bridge alert management', 'Shallow-depth alarm'],
        ['DP / autopilot (some systems)', 'Depth shown for information (per maker)']]) +
      H('Power supply') + L([
        'Normally fed from the bridge navigation distribution panel (main and emergency); some installations have UPS back-up – see ' + A('upsguide.html', 'Battery &amp; UPS') + '.',
        'As a SOLAS V/19 navigational aid it must be supplied by the emergency source (SOLAS II-1 Reg. 43 – 18 hours cargo ships; Reg. 42 – 36 hours passenger ships).',
        'The transceiver may have its own supply near the transducer – know both breakers.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'Where the transducer(s) and transceiver are, how they are mounted (flush, tank, valve) and the transducer position relative to keel and waterline.',
        'The offset set for each displayed reference, and which reference the bridge expects (normally depth below keel).',
        'How the shallow-depth alarm is set and where the alert goes (local, BAM, VDR).',
        'Frequency, gain and range settings, and how to recognise false echoes and interference.',
        'Output sentences, baud rate and distribution – and how to check them read-only with a serial listener and the ' + A('network.html', 'NMEA decoder') + '.',
        'Power supply, emergency supply and breakers.',
        'What must be done at dry-docking: transducer inspection, no paint on the face, tank refilling, offset check.',
        'That the officers are the users: agree every change, test or isolation with the OOW / Master and record it.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & testing', () =>
      TB(['Interval', 'Task'], [
        ['Daily / when in use', 'Check depth plausible against chart; check offset and reference shown; check alarm setting (common practice – confirm with maker / company procedure)'],
        ['Weekly / monthly', 'Test shallow-depth alarm; check depth on ECDIS and VDR status; check clock (common practice – confirm with maker / company procedure)'],
        ['Periodically / per maker', 'Check cable connections, screens and earthing; check transceiver'],
        ['When dry-docked / per maker', 'Inspect and clean transducer face; no ordinary paint on face; check tank / window, hull glands; refill and vent tank'],
        ['After docking or transducer work', 'Check depth against measured depth (e.g. lead line or known berth depth) and check offsets (common practice – confirm with maker / company procedure)'],
        ['Annual (SOLAS V/18)', 'VDR annual performance test – includes checking that depth is recorded correctly'],
        ['At safety equipment survey', 'Echo sounder listed on the Record of Equipment examined by the surveyor']]) +
      L([
        'Keep software / firmware versions and settings recorded; re-check offsets after any update or reset.']) + NOTE
    ],
    ['trouble', '🧰', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely causes', 'Checks / actions'], [
        ['Depth wrong by a constant amount', 'Wrong offset, wrong reference displayed', 'Check offset and reference against draft and transducer position'],
        ['Depth below surface wrong after loading', 'Waterline offset not updated for new draft', 'Update offset or use depth below keel'],
        ['No bottom / lost depth', 'Aeration, depth beyond range, gain too low, transducer fault, air in tank', 'Check range and gain; slow down; check transducer and cable'],
        ['Intermittent depth at speed', 'Aeration from bow or propeller', 'Compare at lower speed; note for siting review'],
        ['Stripes or spikes on echo history', 'Interference from another sounder, log or sonar', 'Switch other unit off briefly to confirm; change frequency or synchronise'],
        ['Noise over whole picture', 'Bad cable screen or earthing, electrical noise', 'Check screens, earthing and cable routing'],
        ['Weak echoes after docking', 'Paint on transducer, tank not refilled, air trapped', 'Check docking report; refill / vent tank per maker'],
        ['Shallow alarm not sounding', 'Alarm disabled, limit set too low, wrong reference', 'Check alarm settings and test'],
        ['ECDIS or VDR shows no depth', 'Serial link lost, wrong sentence or port configuration', 'Check data at the port with a listener; check wiring and set-up'],
        ['ECDIS depth differs from sounder display', 'Consumer ignores DPT offset or uses different sentence', 'Check which sentence and offset each consumer uses']]) + NOTE
    ],
    ['survey', '🔍', 'Survey & audit points', () =>
      L([
        '<b>Safety equipment survey</b>: the echo-sounding device on the Record of Equipment is examined.',
        '<b>Port State Control</b> commonly checks that the sounder works, the offset and reference are known to the OOW, the shallow-depth alarm is set and works, and that the depth history can be retrieved.',
        'Consistency: same depth on sounder, ECDIS and VDR.',
        'Type approval: equipment must be type-approved to IMO performance standards (SOLAS V/18); on EU-flag ships marine equipment carries the wheel mark under the Marine Equipment Directive.',
        'Records: PMS entries, docking reports on the transducer, defect reports.',
        '<b>VDR annual performance test</b> (SOLAS V/18) – the report shows whether depth was recorded.',
        'Defects that affect required equipment should be reported per company procedure and flag / class requirements.']) + NOTE
    ],
    ['refs', '📚', 'References', () =>
      TB(['Document', 'What this guide uses it for'], [
        ['SOLAS Chapter V – Safety of Navigation (Regulations 18, 19)', 'Carriage requirement (300 GT and passenger ships), type approval, VDR annual performance test'],
        ['IMO performance standards for echo-sounding equipment', 'Display, recording, alarm and output requirements – summarised qualitatively'],
        ['SOLAS Chapter II-1 Regulations 42 and 43', 'Emergency source of power for navigational aids (36 h / 18 h)'],
        ['IMO Resolution MSC.333(90) – Revised performance standards for shipborne voyage data recorders (VDRs)', 'Depth recorded by the VDR'],
        ['IEC 61162 series (Parts 1, 450) – Maritime navigation and radiocommunication equipment and systems: digital interfaces', 'DPT, DBT, DBK, DBS sentences, SD talker ID, serial and Ethernet distribution'],
        ['IEC 60945 – Maritime navigation and radiocommunication equipment and systems: general requirements', 'Environmental and EMC requirements for bridge equipment']]) +
      `<p>Also referred to in the text: the IMO performance standard for bridge alert management (BAM). The maker’s manual gives frequencies, tank filling, offsets and set-up values for each installation.</p>` + NOTE
    ]
  ];
  ETO.page({
    title: 'Echo Sounder (Guide)', icon: '🌊', accent: '#0e7490',
    subtitle: 'The ETO’s view of the echo sounder – principle, transducer and tank / window, draft offset and depth reference, display, recording and shallow-water alarm, interference, outputs, SOLAS V carriage, maintenance and troubleshooting.',
    refs: ['SOLAS Chapter V', 'IMO echo-sounder performance standards', 'SOLAS II-1 Reg. 42/43', 'IMO MSC.333(90)', 'IEC 61162 series', 'IEC 60945'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
