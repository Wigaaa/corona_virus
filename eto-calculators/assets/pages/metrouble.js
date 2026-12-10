(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const NOTE = '<p>General guidance for ETOs. Fault-finding on a running engine follows the ship’s safety management system, permit-to-work and isolation procedures, under the chief engineer’s direction. The engine maker’s manuals and alarm lists always govern.</p>';
  const GP = '<p class="muted"><b>General practice:</b> the points in this list are common practice, not taken from one rule or maker’s manual – your system’s manuals govern.</p>';
  const RED = '#dc2626', GRN = '#16a34a', AMB = '#d97706';
  const box = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="color-mix(in srgb,${c} 12%,var(--card))" stroke="${c}"/>`;
  const st = (y, t, sub, c) => box(40, y, 720, 46, c) + ETO.D.t(400, y + 19, t, 'lb') + ETO.D.t(400, y + 37, sub, 'bs');
  const ar = (pts, c = 'var(--ink-2)', dash = '') => `<polyline points="${pts}" fill="none" stroke="${c}" stroke-width="2.4" ${dash ? 'stroke-dasharray="6 4"' : ''} marker-end="url(#ah)"/>`;
  const dia = (cx, cy, t, k) => ETO.D.hs(k, `<polygon points="${cx},${cy - 30} ${cx + 90},${cy} ${cx},${cy + 30} ${cx - 90},${cy}" fill="color-mix(in srgb,${AMB} 12%,var(--card))" stroke="${AMB}" stroke-width="1.6"/>`) + ETO.D.t(cx, cy + 4, t, 'bl');
  const meter = (x, y) => `<circle cx="${x}" cy="${y}" r="15" fill="var(--card)" stroke="var(--accent)" stroke-width="2.4"/><text x="${x}" y="${y + 4}" text-anchor="middle" style="font-size:10px;font-weight:700;fill:var(--accent)">V/Ω</text>`;

  // ---------- Figure 1: fault-finding flowchart ----------
  const F1 = () => { const D = ETO.D;
    const s = D.box(300, 14, 200, 42, 'Alarm or symptom', '', 'al') + ar('400,56 400,76') +
      D.box(300, 78, 200, 42, 'Read alarm list & trends', 'when did it start?', 'rd') + ar('400,120 400,140') +
      dia(400, 172, 'Reading plausible?', 'pl') +
      ar('310,172 240,172') + D.t(276, 164, 'no', 'bs') + D.box(20, 150, 220, 44, 'Check sensor & signal path', 'see the trace drawing', 'sp') +
      ar('400,202 400,226') + D.t(410, 218, 'yes', 'bs', 'start') +
      D.box(300, 228, 200, 42, 'Real fault: find the system', 'isolate the cause', 'rf') + ar('400,270 400,292') +
      dia(400, 322, 'Safe to work on it?', 'sw') +
      ar('490,322 560,322') + D.t(524, 314, 'no', 'bs') + D.box(560, 300, 220, 44, 'Permit, isolation, CE informed', 'then continue', 'pm') +
      ar('400,352 400,376') + D.t(410, 368, 'yes', 'bs', 'start') +
      D.box(300, 378, 200, 42, 'Fix the cause', '', 'fx') + ar('400,420 400,440') +
      D.box(300, 442, 200, 42, 'Prove & record', 'test, log, report', 'pr') +
      ar('130,194 130,399 298,399') + ar('670,344 670,399 502,399');
    return ETO.fig({ id: 'mtf', title: 'Fault-finding method – from alarm to proven repair (general practice)', w: 800, h: 494, minw: 560, svg: s,
      keys: {
        al: ['Alarm or symptom', 'Start from what the system or the watchkeeper reports. Note the time and the engine condition (load, speed, sea state).'],
        rd: ['Alarm list and trends', 'The alarm and event list shows the order things happened – the first alarm is usually closest to the cause. Trends show whether a value drifted slowly or jumped.'],
        pl: ['Is the reading plausible?', 'Compare with related values: a sudden jump to the end of the range, a reading that other values do not follow, or a NAMUR NE 43 failure current all point to the measurement, not the engine.'],
        sp: ['Sensor and signal path', 'Sensor, junction box, cable, terminals, input card, configuration – see the signal path trace drawing in this guide.'],
        rf: ['Real fault', 'The process value is really wrong. Find the system behind it – lube oil, cooling water, fuel, air, governor – and the cause within it.'],
        sw: ['Safe to work?', 'Running machinery, stored energy, hot surfaces and live circuits – isolation and permits come before tools.'],
        pm: ['Permit and isolation', 'Follow the ship’s permit-to-work and isolation procedures and keep the chief engineer and the bridge informed when propulsion or power may be affected.'],
        fx: ['Fix the cause', 'Repair what caused the fault, not only the symptom – a reset alarm that comes back was not fixed.'],
        pr: ['Prove and record', 'Test the repair (including the alarm or shutdown function if it was disturbed), then record it. ISM Code 10.2: non-conformities are reported with their possible cause, corrective action is taken, and records are kept.'] } }); };

  // ---------- Figure 2: 4–20 mA diagnosis (stepper) ----------
  const F2 = () => { const D = ETO.D;
    const X = m => 60 + m * 680 / 24;
    const band = (a, b, c) => `<rect x="${X(a)}" y="196" width="${X(b) - X(a)}" height="24" fill="${c}" opacity=".75"/>`;
    const mk = (k, m) => `<g data-v="${k}"><path d="M${X(m) - 9} 180L${X(m) + 9} 180L${X(m)} 194Z" fill="var(--accent)"/><text x="${X(m)}" y="174" text-anchor="middle" style="font-size:11px;font-weight:700;fill:var(--accent)">${m} mA</text></g>`;
    const s = D.box(20, 40, 150, 90, 'Input card', '24 V loop supply', 'ic') + D.box(600, 40, 160, 90, 'Transmitter', '2-wire, 4–20 mA', 'tx') +
      `<polyline class="w" data-p="l" points="170,60 367,60"/><polyline class="w" data-p="l" points="403,60 600,60"/><polyline class="w" data-p="l" points="600,110 170,110"/>` +
      D.hs('mm', `<circle cx="385" cy="60" r="18" fill="var(--card)" stroke="var(--accent)" stroke-width="2.4"/><text x="385" y="64" text-anchor="middle" style="font-size:11px;font-weight:700;fill:var(--accent)">mA</text>`) + D.t(385, 96, 'meter in series', 'bs') +
      D.t(176, 54, '+', 'lb', 'start') + D.t(176, 128, '−', 'lb', 'start') +
      `<g data-v="x1"><path d="M488 48L512 72M512 48L488 72" stroke="${RED}" stroke-width="4"/></g>` +
      `<g data-v="x2"><line x1="560" y1="60" x2="560" y2="110" stroke="${RED}" stroke-width="4"/>${D.dot(560, 60)}${D.dot(560, 110)}</g>` +
      band(0, 3.6, RED) + band(3.6, 3.8, '#94a3b8') + band(3.8, 20.5, GRN) + band(20.5, 21, '#94a3b8') + band(21, 24, RED) +
      D.t(X(1.8), 238, '≤ 3.6', 'bs') + D.t(X(12), 238, '3.8 – 20.5 mA: measurement', 'bs') + D.t(X(22.5), 238, '≥ 21', 'bs') +
      D.t(X(1.8), 252, 'failure', 'bs') + D.t(X(22.5), 252, 'failure', 'bs') +
      [4, 12, 20].map(m => `<line x1="${X(m)}" y1="220" x2="${X(m)}" y2="226" stroke="var(--ink-2)"/>`).join('') +
      D.t(X(4), 252, '4', 'bs') + D.t(X(20), 252, '20', 'bs') +
      mk('m1', 12) + mk('m2', 4) + mk('m3', 0) + mk('m4', 22) +
      `<g data-v="s1">${st(270, 'Normal: 4–20 mA follows the measured value', '12 mA = 50 % of range', GRN)}</g>` +
      `<g data-v="s2">${st(270, '4 mA is the “live zero” – 0 % of range, still a healthy loop', 'a dead loop gives no current at all', GRN)}</g>` +
      `<g data-v="s3">${st(270, '≤ 3.6 mA: failure information – e.g. wire break, no supply', 'NAMUR NE 43', RED)}</g>` +
      `<g data-v="s4">${st(270, '≥ 21 mA: failure information – e.g. short, transmitter fault', 'NAMUR NE 43', RED)}</g>`;
    return ETO.fig({ id: 'mma', title: '4–20 mA loop – what the current tells you (NAMUR NE 43 bands)', w: 800, h: 326, minw: 600, svg: s,
      steps: [
        { t: 'Normal', d: 'The transmitter sets the loop current between 4 and 20 mA in proportion to the measured value. NAMUR NE 43 treats 3.8–20.5 mA as measurement information.', live: ['l'], show: ['m1', 's1'] },
        { t: 'Live zero', d: '4 mA means 0 % of the range – the loop is still powered and working. This is why 4–20 mA can tell a real zero from a broken wire.', live: ['l'], show: ['m2', 's2'] },
        { t: 'Low failure', d: 'At or below 3.6 mA the value is failure information under NE 43 – for example an error in the wiring, a failed auxiliary supply or a transmitter malfunction (Beckhoff, NAMUR basic information). A broken wire gives 0 mA.', show: ['x1', 'm3', 's3'] },
        { t: 'High failure', d: 'At or above 21 mA the value is also failure information. A short across the loop lets the supply drive a current limited only by the input card. Many transmitters can also be set to drive their fault signal high or low – check the configuration.', live: ['l'], show: ['x2', 'm4', 's4'] }],
      keys: {
        ic: ['Input card', 'Supplies the loop and measures the current. Its channel diagnostics often report wire break and overrange directly.'],
        tx: ['Transmitter', 'A 2-wire transmitter takes its power from the loop and controls the current through it.'],
        mm: ['Meter in series', 'Measure loop current in series (break the loop at a test terminal) or with a mA clamp meter. A voltage across the transmitter terminals shows whether it has supply.'] } }); };

  // ---------- Figure 3: cylinder comparison (stepper) ----------
  const CY = [362, 368, 355, 298, 360, 357];
  const F3 = () => { const D = ETO.D;
    const Y = t => 250 - (t - 200) * 200 / 200;
    const avg = CY.reduce((a, b) => a + b, 0) / CY.length;
    const s = `<line x1="80" y1="250" x2="720" y2="250" stroke="var(--ink-2)" stroke-width="1.6"/><line x1="80" y1="250" x2="80" y2="40" stroke="var(--ink-2)" stroke-width="1.6"/>` +
      [200, 250, 300, 350, 400].map(t => `<line x1="76" y1="${Y(t)}" x2="720" y2="${Y(t)}" stroke="var(--ink-2)" stroke-width=".5" opacity=".3"/>` + D.t(70, Y(t) + 4, t + ' °C', 'bs', 'end')).join('') +
      CY.map((t, i) => { const x = 120 + i * 100; return `<rect class="blk neu" data-p="c${i}" x="${x}" y="${Y(t)}" width="60" height="${250 - Y(t)}" rx="3"/>` + D.t(x + 30, Y(t) - 6, String(t), 'bs') + D.t(x + 30, 268, 'Cyl ' + (i + 1), 'bs'); }).join('') +
      `<line x1="90" y1="${Y(avg)}" x2="720" y2="${Y(avg)}" stroke="${AMB}" stroke-width="2" stroke-dasharray="6 4"/>` + D.t(726, Y(avg) - 4, 'average', 'bs', 'start') + D.t(726, Y(avg) + 10, avg.toFixed(0) + ' °C', 'bs', 'start') +
      `<g data-v="d4"><rect x="${120 + 300 - 6}" y="${Y(CY[3]) - 24}" width="72" height="${250 - Y(CY[3]) + 24}" rx="6" fill="none" stroke="${RED}" stroke-width="3"/></g>` +
      D.t(400, 22, 'Exhaust gas temperature after each cylinder – example values', 'bs') +
      `<g data-v="s1">${st(282, 'All cylinders close to the average', 'compare cylinders with each other, not with a fixed number', GRN)}</g>` +
      `<g data-v="s2">${st(282, 'Cylinder 4 deviates from the average – alarm', 'IACS UR M35: exhaust temperature deviation from average', RED)}</g>` +
      `<g data-v="s3">${st(282, 'Sensor or real? Check before you act', 'jump vs drift · other values · swap or simulate the sensor', AMB)}</g>`;
    return ETO.fig({ id: 'mcc', title: 'Cylinder comparison – one exhaust temperature out of line', w: 800, h: 338, minw: 600, svg: s,
      steps: [
        { t: 'Normal', d: 'At steady load the exhaust temperatures after each cylinder sit close together. The values here are an example only – your engine’s normal spread is in its test-bed and trend records.', live: ['c0', 'c1', 'c2', 'c3', 'c4', 'c5'], show: ['s1'] },
        { t: 'Deviation', d: 'One cylinder moves away from the average. IACS UR M35 lists an alarm for exhaust gas temperature after each cylinder deviating from average, as well as a high alarm.', live: ['c0', 'c1', 'c2', 'c4', 'c5'], show: ['d4', 's2'] },
        { t: 'Sensor or real?', d: 'A thermocouple or cable fault often shows as a sudden jump, a reading at the end of the range or a noisy value, while the engine itself does not change. A real cylinder problem usually comes with other signs – a change in fuel index, turbocharger temperatures, noise or smoke. Measure the thermocouple mV at the junction box or simulate it to separate the two (general practice).', live: ['c0', 'c1', 'c2', 'c4', 'c5'], show: ['d4', 's3'] }],
      keys: {} }); };

  // ---------- Figure 4: signal path trace (stepper) ----------
  const P = [['sn', 'Sensor', 'the element'], ['jb', 'Junction box', 'on the engine'], ['ca', 'Field cable', ''], ['tm', 'Terminals', 'in the cabinet'], ['ic', 'Input card', 'channel status'], ['ds', 'Display', 'IAS / control']];
  const F4 = () => { const D = ETO.D;
    const s = P.map(([k, t, sub], i) => { const x = 20 + i * 130; return `<rect class="blk neu" data-p="${k}" x="${x}" y="50" width="110" height="56" rx="9"/>` + D.t(x + 55, 74, t, 'bl') + (sub ? D.t(x + 55, 92, sub, 'bs') : '') +
      (i < P.length - 1 ? ar(`${x + 110},78 ${x + 128},78`) : '') +
      `<g data-v="v${i}"><line x1="${x + 55}" y1="106" x2="${x + 55}" y2="128" stroke="var(--accent)" stroke-width="2"/>${meter(x + 55, 144)}</g>`; }).join('') +
      `<g data-v="s0">${st(186, 'At the sensor: is the element or transmitter itself right?', 'Pt100 ohms · thermocouple mV · transmitter mA and supply', AMB)}</g>` +
      `<g data-v="s1">${st(186, 'Junction box: same reading at the terminals?', 'loose or corroded terminal, water, damaged gland', AMB)}</g>` +
      `<g data-v="s2">${st(186, 'Field cable: continuity, insulation, screen', 'isolate both ends first – protect the electronics', AMB)}</g>` +
      `<g data-v="s3">${st(186, 'Terminals in the cabinet: does the signal arrive?', 'loop current at the test terminal', AMB)}</g>` +
      `<g data-v="s4">${st(186, 'Input card: channel healthy and configured?', 'diagnostics, LED, wire-break / overrange flags', AMB)}</g>` +
      `<g data-v="s5">${st(186, 'Display: range and scaling match the sensor?', 'a wrong range gives a wrong value from a good signal', AMB)}</g>`;
    return ETO.fig({ id: 'mts', title: 'Signal path trace – where to measure, step by step (general practice)', w: 800, h: 242, minw: 600, svg: s,
      steps: P.map(([k, t], i) => ({ t, d: [
        'Start where the measurement is made. Check the sensor on its own: a Pt100 by its resistance, a thermocouple by its millivolts, a transmitter by its loop current and supply voltage. Compare with the sensor’s table or a reference instrument.',
        'Engine junction boxes see vibration, heat and oil. Measure at the terminals: if the value is right here, the fault is further along.',
        'With both ends disconnected (and the input card protected), check each core for continuity and the cable for insulation resistance and a sound screen. Screens are normally earthed at one end only – follow the system drawings.',
        'At the cabinet terminals, measure again. A 4–20 mA loop can be read at a test terminal or with a mA clamp without breaking the circuit.',
        'The input card reports channel faults. A card or channel fault affects only the channels on that card – compare with neighbouring channels.',
        'If the signal is right all the way and the display is still wrong, check the configured range and scaling against the sensor’s data sheet – a common error after a sensor is replaced with a different range.'][i],
        live: P.slice(0, i + 1).map(p => p[0]), show: ['v' + i, 's' + i] })),
      keys: {} }); };

  const S = [
    ['method', '🧭', 'Fault-finding method', () =>
      `<p>Most engine faults reach the ETO as an alarm, a shutdown or a reading that looks wrong. A fixed method saves time and stops you “fixing” a good engine because of a bad sensor – or ignoring a real fault because you assumed the sensor was bad. Part of the <b>Diesel Engines</b> group – see ${A('dieselbasics.html', 'Diesel Engine Basics')}.</p>` +
      F1() +
      L([
        'Write down what you see before you touch anything: alarm text and time, engine load and speed, what changed just before.',
        'Read the alarm and event list in time order – the first alarm usually points nearest to the cause; the rest often follow from it.',
        'Look at trends: a slow drift usually means a real process change or a fouled sensor; a sudden jump to the end of the range usually means a wiring or sensor fault.',
        'Ask the engineers on watch what they saw and did – resets, pump changeovers, fuel changes.',
        'Change one thing at a time and note it – otherwise you cannot tell what fixed it.',
        'Never bypass or override a safety function to keep running without the chief engineer’s authorisation and a record.']) + GP +
      L(['Interactive help: ' + A('troubleshoot.html', 'Troubleshooting Assistant') + ' · meters: ' + A('metertricks.html', 'Multimeter & Clamp-Meter Tricks') + '.']) + NOTE
    ],
    ['sensor', '🔍', 'Sensor vs real fault', () =>
      F2() + F3() + F4() +
      TB(['Clue', 'Points to'], [
        ['Current ≤ 3.6 mA or ≥ 21 mA', 'Measuring system failure (NAMUR NE 43)'],
        ['Sudden jump to end of range', 'Sensor, cable or terminal'],
        ['Noisy, spiking reading', 'Loose connection, screen / earthing, damaged cable'],
        ['One cylinder out of line, engine otherwise unchanged', 'Check the sensor first'],
        ['Several related values move together', 'Real process change'],
        ['Wrong after sensor replacement', 'Range or scaling configuration']]) +
      '<p class="muted">First row: NAMUR NE 43 limits as given in Beckhoff’s NAMUR basic information. Other rows: general practice.</p>' +
      L([
        'NAMUR NE 43: 3.8–20.5 mA is measurement information; ≤ 3.6 mA and ≥ 21 mA are failure information – for example a transmitter malfunction, a wiring error or a failed auxiliary supply.',
        'IACS UR M35 gives exhaust gas temperature after each cylinder both a high alarm and a deviation-from-average alarm – comparing cylinders is built into the alarm system.',
        'Safety and alarm sensors are often separate; if a shutdown sensor and an alarm sensor on the same point disagree, one of them is wrong – find out which before resetting.']) +
      L(['More: ' + A('signals.html', 'Signals & Loops') + ' · ' + A('tempsensors.html', 'Temperature Sensors') + ' · ' + A('calibration.html', 'Calibration & Loop Check') + ' · ' + A('mesensors.html', 'Engine Sensors & Instrumentation') + '.']) + NOTE
    ],
    ['faults', '🔧', 'Common engine faults', () =>
      TB(['Symptom', 'Electrical / control side to check'], [
        ['Will not start', 'Start interlocks, starting air pressure signal, control position, safety system not reset'],
        ['Stops or trips', 'First-out shutdown alarm, the sensor behind it, overspeed, emergency stop circuit, supply to the control system'],
        ['Slowdown', 'Slowdown alarm source, its sensor and wiring, the slowdown request to the control system'],
        ['High exhaust temp, one cylinder', 'Thermocouple and cable first; then fuel injection on that cylinder'],
        ['High exhaust temp, all cylinders', 'Real: charge air, turbocharger, air cooler, overload – compare scavenge pressure and load'],
        ['Low lube oil pressure', 'Standby pump auto-start, pressure switch / transmitter, filter differential pressure'],
        ['Speed hunting', 'Speed pickup signal, governor actuator and its feedback, governor settings, load sharing (generators)'],
        ['Alarm comes and goes', 'Set point too close to normal value, loose terminal, vibration, moisture in junction box']]) + GP +
      L([
        'Start failures: ' + A('mestart.html', 'Engine Starting & Auxiliaries') + '.',
        'Shutdowns and slowdowns: ' + A('mesafety.html', 'Engine Safety & Alarm System') + '.',
        'Control positions and telegraph: ' + A('meremote.html', 'Main Engine Remote Control') + '.',
        'Generator engines, governors and load sharing: ' + A('dieselgen.html', 'Diesel Generators') + '.']) + NOTE
    ],
    ['records', '📝', 'Records & handover', () =>
      L([
        'ISM Code 10.2: the company ensures inspections at appropriate intervals, that any non-conformity is reported with its possible cause if known, that corrective action is taken, and that records are kept (as set out in MCA MSIS 02).',
        'ISM Code 9: non-conformities, accidents and hazardous situations are reported to the company, investigated and analysed; corrective action includes measures to prevent recurrence.',
        'ISM Code 10.3: equipment whose sudden failure may cause a hazardous situation is identified; reliability measures include regular testing of stand-by arrangements and of systems not in continuous use – and these are part of the planned maintenance system (10.4).']) +
      H('What to write down') + L([
        'Date, time, engine condition, alarm text and the first-out alarm.',
        'What you measured and where (value, instrument, test point) – the next ETO can repeat it.',
        'The cause found, what was replaced or adjusted, and any parameter changed (old and new values).',
        'How the repair was proven – including any alarm or shutdown function test.',
        'Spares used, so the stock can be refilled; and open items for the handover.',
        'Involve the maker when a fault repeats, when software or certified parameters are involved, or when the manual says so.']) + GP +
      L(['See also ' + A('handover.html', 'Handover & Documentation') + ' and ' + A('maintenance.html', 'Preventive Maintenance & Spares') + '.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () => '<p>Public sources used to check the facts in this guide. Links open the publisher’s own page in a new tab; pages can move or change. The engine maker’s manuals and the ship’s safety management system always come first.</p><ol class="srcs">' +
      [['https://infosys.beckhoff.com/content/1033/ioanalogmanual/3904850187.html', 'Beckhoff – NAMUR basic information (NE 43 limits for 4–20 mA measurement and failure information)'],
        ['https://turkloydu.org/pdf-files/turk-loydu-kurallari/Requirements/TL-R-M-JAN%202023.pdf', 'Türk Loydu Requirements M (Jan 2023) – TL-R M35 / M36, numbered as IACS UR M35 / M36 (exhaust temperature high and deviation-from-average alarms)'],
        ['https://assets.publishing.service.gov.uk/media/6703dd1630536cb927482d32/MSIS02_R10.24.pdf', 'UK MCA MSIS 02 – ISM Code instructions for surveyors (ISM sections 9 and 10: reports, non-conformities, maintenance and critical equipment)']]
        .map(([u, t]) => `<li><a href="${u}" target="_blank" rel="noopener">${esc(t)} ↗</a></li>`).join('') +
      '</ol>'
    ]
  ];
  ETO.page({
    title: 'Engine Troubleshooting (Guide)', icon: '🩺', accent: '#92400e',
    subtitle: 'A fault-finding method, telling a sensor fault from a real one (4–20 mA, cylinder comparison, signal path), common engine faults and the records to keep.',
    refs: ['NAMUR NE 43 (via Beckhoff)', 'IACS UR M35', 'ISM Code (MCA MSIS 02)'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
