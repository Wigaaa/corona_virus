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
      ar('130,194 130,322 308,322') + ar('670,344 670,399 502,399');
    return ETO.fig({ id: 'mtf', title: 'Fault-finding method – from alarm to proven repair (general practice)', w: 800, h: 494, minw: 560, svg: s,
      keys: {
        al: ['Alarm or symptom', 'Start from what the system or the watchkeeper reports. Note the time and the engine condition (load, speed, sea state).'],
        rd: ['Alarm list and trends', 'The alarm and event list shows the order things happened – the first alarm is usually closest to the cause. Trends show whether a value drifted slowly or jumped.'],
        pl: ['Is the reading plausible?', 'Compare with related values: a sudden jump to the end of the range, a reading that other values do not follow, or a NAMUR NE 43 failure current all point to the measurement, not the engine.'],
        sp: ['Sensor and signal path', 'Sensor, junction box, cable, terminals, input card, configuration – see the signal path trace drawing in this guide. A sensor fault on a running engine is still work on the engine: it goes through the same “safe to work?” check and permit as any other repair.'],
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

  // coloured arrow / line: the arrowhead follows the line colour
  const ac = (pts, c = 'var(--ink-2)', dash = '', w = 2.4) => `<polyline points="${pts}" fill="none" stroke="${c}" style="color:${c}" stroke-width="${w}" ${dash ? 'stroke-dasharray="6 4"' : ''} marker-end="url(#ah)"/>`;
  const ln = (pts, c = 'var(--ink-2)', w = 2.4, dash = '') => `<polyline points="${pts}" fill="none" stroke="${c}" stroke-width="${w}" ${dash ? 'stroke-dasharray="6 4"' : ''}/>`;
  const tc = (x, y, s, c, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" style="font-size:11px;font-weight:700;fill:${c}">${s}</text>`;
  const AIRC = '#0891b2', GAS = '#ea580c';

  // ---------- Figure 5: scavenge fire sensing (stepper) ----------
  const F5 = () => { const D = ETO.D;
    const cx = i => 237 + i * 125;
    const s =
      D.box(10, 12, 150, 50, 'Extinguishing', 'steam · water mist · CO₂', 'ex') +
      ln('160,37 672,37') + ac('672,37 672,148') + [297, 422, 547].map(x => D.dot(x, 37) + ac(`${x},37 ${x},148`)).join('') +
      [297, 422, 547, 672].map(x => `<polygon points="${x - 7},48 ${x + 7},60 ${x + 7},48 ${x - 7},60" fill="var(--card)" stroke="var(--ink-2)" stroke-width="1.6"/>`).join('') +
      `<g data-v="xs">${ln('160,37 422,37 422,128', AMB, 4) + ac('422,128 422,148', AMB)}<polygon points="415,48 429,60 429,48 415,60" fill="${AMB}" stroke="${AMB}" stroke-width="1.6"/></g>` +
      [0, 1, 2, 3].map(i => `<rect class="blk neu" data-p="c${i}" x="${cx(i) - 47}" y="64" width="94" height="86" rx="6"/>` + D.t(cx(i), 112, 'Cyl ' + (i + 1), 'bl')).join('') +
      D.hs('sa', `<rect class="blk neu" data-p="sa" x="170" y="150" width="510" height="64" rx="6"/>`) + D.t(550, 208, 'Scavenge air space', 'bs') +
      `<g data-v="f"><rect x="302" y="153" width="120" height="58" rx="5" fill="color-mix(in srgb,${RED} 22%,transparent)" stroke="${RED}" stroke-width="2.4"/></g>` +
      [0, 1, 2, 3].map(i => `<circle class="sym" data-p="t${i}" cx="${cx(i)}" cy="178" r="11"/><text x="${cx(i)}" y="182" text-anchor="middle" style="font-size:9px;font-weight:700;fill:var(--ink)">TE</text>`).join('') +
      [0, 1, 2].map(i => ln(`${cx(i)},189 ${cx(i)},240`, 'var(--ink-2)', 1.8, 1) + D.dot(cx(i), 240)).join('') +
      ln(`${cx(3)},189 ${cx(3)},240 85,240`, 'var(--ink-2)', 1.8, 1) + ac('85,240 85,208', 'var(--ink-2)', 1, 1.8) +
      D.box(10, 150, 150, 56, 'Alarm + slowdown', 'UR M35 · TE 8610', 'al', 'al') +
      `<g data-v="af"><rect x="10" y="150" width="150" height="56" rx="9" fill="none" stroke="${RED}" stroke-width="3.5"/></g>` +
      D.hs('rv', `<rect x="680" y="168" width="16" height="28" rx="3" fill="var(--card)" stroke="var(--ink-2)" stroke-width="1.8"/>`) + D.t(702, 180, 'relief valve', 'bs', 'start') + D.t(702, 194, 'UR M10.3', 'bs', 'start') +
      ac('650,214 650,298') + D.box(560, 300, 200, 48, 'Drain tank', 'pressurised → sludge tank', 'dt') +
      `<g data-v="s1">${st(364, 'Normal: one temperature sensor for each cylinder’s section', 'Everllence TE 8610 · continuous drain to a pressurised tank', GRN)}</g>` +
      `<g data-v="s2">${st(364, 'Fire in the cylinder 2 section: temperature high → alarm + slowdown', 'IACS UR M35 Table 1 – scavenge air box temp (fire)', RED)}</g>` +
      `<g data-v="s3">${st(364, 'Extinguish into that section: steam (basic), water mist or CO₂', 'Everllence G60ME-C project guide 14.07 – the maker’s procedure governs', AMB)}</g>`;
    const all = ['c0', 'c1', 'c2', 'c3', 'sa', 't0', 't1', 't2', 't3', 'al'];
    return ETO.fig({ id: 'msf', title: 'Scavenge fire – how it is detected and put out (two-stroke engine)', w: 800, h: 420, minw: 600, svg: s,
      steps: [
        { t: 'Normal', d: 'Each cylinder’s part of the scavenge air space has its own temperature sensor – Everllence lists TE 8610 “scavenge air box – fire alarm, cylinder/cylinder”. The space is drained all the time to a small pressurised drain tank and from there to the sludge tank (Everllence 14.06).', live: all, show: ['s1'] },
        { t: 'Fire detected', d: 'Cylinder oil, unburned fuel and carbon can collect in the scavenge space and catch fire (Wärtsilä Encyclopedia). The temperature in that section rises. IACS UR M35 lists “scavenge air box temp (fire) – high” with an alarm and a slowdown.', live: all.filter(p => p !== 't1'), show: ['f', 'af', 's2'] },
        { t: 'Extinguish', d: 'Everllence: steam is the basic solution (3–10 bar, about 3.2 kg per cylinder); water mist (fresh water at min. 3.5 bar, about 2.6 kg/cyl.) or CO₂ (about 6.5 kg/cyl.) are options. The engine crew follow the maker’s procedure under the chief engineer – the ETO’s part is the alarm, the slowdown and the sensors.', live: all.filter(p => p !== 't1'), show: ['f', 'af', 'xs', 's3'] }],
      keys: {
        ex: ['Extinguishing medium', 'Everllence G60ME-C project guide 14.07: steam 3–10 bar, about 3.2 kg/cyl. (basic); water mist min. 3.5 bar, about 2.6 kg/cyl.; CO₂ about 6.5 kg/cyl. (test pressure 150 bar). One valve for each cylinder section.'],
        sa: ['Scavenge air space', 'Charge air from the coolers reaches the cylinders through this space. Cylinder oil, unburned fuel and carbon can collect here (Wärtsilä Encyclopedia).'],
        al: ['Alarm and slowdown', 'IACS UR M35 Table 1: scavenge air box temp (fire) high → alarm and slowdown. Everllence lists TE 8610 in its slowdown table.'],
        rv: ['Explosion relief valve', 'IACS UR M10.3 (TL-R M10.3): scavenge spaces in open connection to the cylinders are fitted with explosion relief valves.'],
        dt: ['Drain tank', 'Everllence 14.06: the scavenge air box drains continuously to a small pressurised drain tank, then to the sludge tank. It must not drain straight to the sludge tank because of the pressure.'] } }); };

  // ---------- Figure 6: crankcase explosion chain (stepper) ----------
  const F6 = () => { const D = ETO.D;
    const mist = pts => pts.map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="26" ry="12" fill="#94a3b8" opacity=".5"/>`).join('');
    const s =
      D.hs('cc', `<rect class="blk neu" data-p="cc" x="120" y="70" width="420" height="190" rx="9"/>`) + D.t(330, 250, 'Crankcase', 'bs') +
      `<line x1="140" y1="200" x2="520" y2="200" stroke="var(--ink-2)" stroke-width="6" stroke-linecap="round"/>` +
      [220, 330, 440].map(x => `<circle cx="${x}" cy="200" r="18" fill="var(--card)" stroke="var(--ink-2)" stroke-width="2"/>`).join('') +
      `<g data-v="hs"><circle cx="330" cy="200" r="20" fill="color-mix(in srgb,${RED} 40%,transparent)" stroke="${RED}" stroke-width="3"/>${tc(372, 232, 'hot spot', RED, 'start')}</g>` +
      `<g data-v="mi">${mist([[300, 150], [352, 134], [392, 158], [262, 168]])}</g>` +
      `<g data-v="mi2">${mist([[190, 120], [235, 100], [450, 110], [490, 150], [180, 160]])}</g>` +
      `<g data-v="ig"><polygon points="330,96 342,124 372,118 350,140 366,166 334,152 306,170 314,142 290,124 320,124" fill="${RED}" opacity=".85"/>${tc(380, 98, 'ignition', RED, 'start')}</g>` +
      D.w('200,70 200,40 680,40 680,80', 'sp') + D.w('330,70 330,40', 'sp') + D.w('460,70 460,40', 'sp') + D.dot(330, 40) + D.dot(460, 40) + D.t(560, 32, 'sample pipes', 'bs') +
      D.box(600, 80, 160, 56, 'Oil mist detector', 'XS 8813 / 8814', 'om', 'om') +
      ac('680,136 680,176', 'var(--ink-2)', 1, 1.8) +
      D.box(600, 178, 160, 56, 'Alarm + slowdown', 'low-speed engine', 'al', 'al') +
      `<g data-v="oa"><rect x="600" y="80" width="160" height="56" rx="9" fill="none" stroke="${RED}" stroke-width="3.5"/><rect x="600" y="178" width="160" height="56" rx="9" fill="none" stroke="${RED}" stroke-width="3.5"/></g>` +
      D.hs('rv', `<rect x="104" y="140" width="16" height="40" rx="3" fill="var(--card)" stroke="var(--ink-2)" stroke-width="1.8"/>`) + D.t(62, 204, 'relief valve', 'bs') + D.t(62, 218, 'UR M9', 'bs') +
      `<g data-v="rvo">${ac('104,160 30,160', RED, '', 3)}</g>` +
      `<g data-v="s1">${st(290, 'A hot spot heats the lubricating oil', 'Wärtsilä Encyclopedia – drawn here at a bearing', AMB)}</g>` +
      `<g data-v="s2">${st(290, 'Oil evaporates and condenses into oil mist → OMD alarm + slowdown', 'Everllence XS 8813 · IACS UR M10.8 – the prime protection', RED)}</g>` +
      `<g data-v="s3">${st(290, 'Ignition of the oil mist = crankcase explosion', 'risk of death, serious injury and heavy engine damage', RED)}</g>` +
      `<g data-v="s4">${st(290, 'Relief valves open fast, close again, flame arrester stops the flame', 'IACS UR M9.4, M9.6, M9.7 – they limit the effects', AMB)}</g>`;
    const lv = ['sp', 'om', 'al'];
    return ETO.fig({ id: 'mce', title: 'Crankcase explosion – the chain of events and the protection', w: 800, h: 346, minw: 600, svg: s,
      steps: [
        { t: 'Hot spot', d: 'A hot spot inside the crankcase heats the lubricating oil around it (Wärtsilä Encyclopedia). It is drawn here at a bearing only as an example. The oil mist detector keeps drawing samples from the crankcase compartments.', live: lv, show: ['hs', 's1'] },
        { t: 'Oil mist', d: 'The oil evaporates and condenses into an oil mist (Wärtsilä). The OMD compares the opacity of each sample with clean air; when the difference rises it gives the alarm and a slowdown (Everllence 18.06, XS 8813). IACS UR M10.8: alarm and slowdown on low-speed engines, alarm and shutdown on medium- and high-speed engines. XS 8814 alarms a detector failure.', live: lv, show: ['hs', 'mi', 'oa', 's2'] },
        { t: 'Ignition', d: 'A crankcase explosion is the ignition of this oil mist. Wärtsilä: the consequences can be severe – death and serious injury to people and extensive damage to the engine. This is why the OMD alarm is acted on at once.', live: lv, show: ['hs', 'mi', 'mi2', 'ig', 'oa', 's3'] },
        { t: 'Relief valves', d: 'Engines with a bore of 200 mm or more, or a crankcase of 0.6 m³ or more, have crankcase explosion relief valves (UR M9.1). They open quickly, relieve the pressure, close again to stop air rushing in, and have a flame arrester (UR M9.4, M9.6, M9.7). Wärtsilä: they are the main means of limiting the effects on people and the engine.', live: lv, show: ['ig', 'mi', 'mi2', 'rvo', 'oa', 's4'] }],
      keys: {
        cc: ['Crankcase', 'IACS UR M10.1: crankcase and doors strong enough for the pressure of a crankcase explosion, with the relief valves fitted. UR M10.5: ventilation that could bring outside air in is in principle not permitted.'],
        om: ['Oil mist detector', 'Everllence 18.06: measures samples of the crankcase atmosphere on an optical track and compares their opacity with clean air. XS 8813 oil mist in crankcase (alarm, slowdown); XS 8814 detector failure (alarm). More in the Oil Mist Detection guide.'],
        al: ['Alarm and slowdown', 'IACS UR M10.8 for engines of 2250 kW and above or bore over 300 mm: low-speed engines alarm + slowdown; medium- and high-speed engines alarm + shutdown.'],
        rv: ['Relief valve', 'IACS UR M9: spring-loaded, self-closing, quick-opening, with a flame arrester; free area at least 45 cm² each and 115 cm² per m³ of crankcase in total.'] } }); };

  // ---------- Figure 7: readings → condition map ----------
  const F7 = () => { const D = ETO.D;
    const B = (x, y, w, lab, lines, k) => D.hs(k, `<rect class="blk neu" x="${x}" y="${y}" width="${w}" height="92" rx="9"/>` + D.t(x + w / 2, y + 22, lab, 'bl') +
      lines.map((l, i) => `<text x="${x + w / 2}" y="${y + 44 + i * 16}" text-anchor="middle" style="font-size:11px;font-weight:600;fill:var(--accent)">${l}</text>`).join(''));
    const s =
      B(20, 40, 150, 'TC air filter', ['ΔP filter', 'inlet temp'], 'fi') + ac('170,86 208,86', AIRC) +
      B(210, 40, 150, 'Compressor', ['TC speed'], 'co') + ac('360,86 398,86', AIRC) +
      B(400, 40, 170, 'Air cooler', ['ΔP cooler · tscav', 'water in / out'], 'cl') + ac('570,86 608,86', AIRC) +
      B(610, 40, 170, 'Scavenge air', ['pscav'], 'sc') + ac('695,132 695,198', AIRC) +
      B(610, 200, 170, 'Cylinder', ['pmax · pcomp', 'pi', 'exh. valve temp'], 'cy') + ac('610,246 572,246', GAS) +
      B(400, 200, 170, 'Exhaust receiver', ['temp before TC', 'receiver pressure'], 'er') + ac('400,246 362,246', GAS) +
      B(210, 200, 150, 'Turbine', ['temp after TC'], 'tu') + ac('210,246 172,246', GAS) +
      B(20, 200, 150, 'Economiser', ['TC outlet pressure'], 'ec') +
      `<line x1="285" y1="132" x2="285" y2="200" stroke="var(--ink-2)" stroke-width="5"/>` + D.t(293, 170, 'shaft', 'bs', 'start') +
      B(610, 340, 170, 'Fuel injection', ['fuel index', 'pmax / load offsets'], 'fu') + ac('695,340 695,294', AMB) +
      D.t(300, 360, 'Take readings at 50 %, 75 % and the highest', 'bs') + D.t(300, 376, 'load you can get, preferably close to 100 %', 'bs') + D.t(300, 398, 'MAN SL2014-590', 'bs');
    return ETO.fig({ id: 'mpr', title: 'Performance readings – which part of the engine each one checks (MAN SL2014-590, ME engines)', w: 800, h: 440, minw: 600, svg: s,
      keys: {
        fi: ['TC air filter', 'ΔP TC filter → TC efficiency, filter condition. TC blower inlet temperature → TC efficiency, correction to ISO (SL2014-590).'],
        co: ['Compressor', 'TC revolutions → TC efficiency, power estimation (SL2014-590).'],
        cl: ['Air cooler', 'ΔP air cooler → TC efficiency, air cooler condition. tscav and cooling water inlet / outlet temperatures → air cooler condition (SL2014-590).'],
        sc: ['Scavenge air', 'pscav → TC efficiency and the pcomp/pscav ratio (SL2014-590).'],
        cy: ['Cylinder', 'pmax and pcomp → cylinder condition, judged by pmax − pcomp and pcomp/pscav. pi → power calculation and power distribution. Exhaust valve temperature → combustion condition (SL2014-590).'],
        er: ['Exhaust receiver', 'Temperature before TC → TC efficiency, heat load on the engine. Exhaust receiver pressure → TC efficiency (SL2014-590).'],
        tu: ['Turbine', 'Temperature after TC → turbine condition, heat load on the engine (SL2014-590).'],
        ec: ['Economiser', 'TC outlet pressure → TC efficiency, economiser condition (SL2014-590).'],
        fu: ['Fuel injection', 'ME engines: fuel index → power estimation; pmax offset and high / low load offset → fuel equipment condition. On MC engines the fuel pump index shows fuel pump condition (SL2014-590).'] } }); };

  // ---------- Figure 8: smoke colour key ----------
  const SMK = [['Black', '#111827', 'mainly carbon particulates (soot)'], ['Blue', '#7c8db5', 'products of incomplete combustion of the fuel or the lubricating oil'],
    ['White', '#f1f5f9', 'usually condensed water vapour'], ['Yellow', '#eab308', 'NOx emissions'], ['Brown', '#92400e', 'condensed NO₂ when the exhaust gas is cooled a lot before it leaves']];
  const F8 = () => { const D = ETO.D;
    const yy = i => 50 + i * 58;
    const s =
      D.hs('fn', `<path d="M70 330L90 170L150 170L170 330Z" fill="color-mix(in srgb,var(--ink-2) 18%,var(--card))" stroke="var(--ink-2)" stroke-width="2"/><rect x="84" y="160" width="72" height="14" rx="3" fill="var(--ink-2)"/>`) + D.t(120, 350, 'Funnel', 'bs') +
      ac('120,160 120,128 207,128', 'var(--ink-2)', '', 1.8) + ln(`210,${yy(0)} 210,${yy(4)}`, 'var(--ink-2)', 1.8) + D.dot(210, 128) +
      SMK.map(([n, c, t], i) => ln(`210,${yy(i)} 246,${yy(i)}`, 'var(--ink-2)', 1.8) + (i > 0 && i < 4 ? D.dot(210, yy(i)) : '') +
        `<circle cx="266" cy="${yy(i)}" r="18" fill="${c}" stroke="var(--ink-2)" stroke-width="1.6"/>` +
        D.t(298, yy(i) - 3, n, 'bl', 'start') + D.t(298, yy(i) + 14, t, 'bs', 'start')).join('');
    return ETO.fig({ id: 'msk', title: 'Exhaust smoke – what each colour means (Wärtsilä Encyclopedia)', w: 800, h: 366, minw: 600, svg: s,
      keys: { fn: ['Funnel', 'Wärtsilä Encyclopedia: smoke can be black, blue, white, yellow or brown. Use it as a clue together with the engine readings, not on its own.'] } }); };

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
    ['classic', '🔥', 'Classic diesel faults', () =>
      '<p>The classic engine faults are handled by the engine crew. The ETO keeps the alarms, slowdowns and sensors that detect them working, and helps tell a real fault from a sensor fault. Each row below gives its source; the maker’s manual and alarm list for your engine govern.</p>' +
      F5() + F6() +
      TB(['Fault', 'What it is', 'What the alarm system shows', 'Protection and first checks'], [
        ['Scavenge fire', 'Fire of cylinder oil, unburned fuel and carbon that collect in the scavenge space (Wärtsilä)', 'Scavenge air box temperature (fire) high: alarm and slowdown (IACS UR M35); one sensor per cylinder (Everllence TE 8610)', 'Put out with steam (basic), water mist or CO₂ (Everllence 14.07); explosion relief valves on the scavenge spaces (UR M10.3)'],
        ['Crankcase explosion / oil mist', 'A hot spot evaporates lube oil, which condenses into oil mist; the mist ignites (Wärtsilä)', 'Oil mist in crankcase: alarm and slowdown on low-speed engines, alarm and shutdown on medium- and high-speed engines (UR M10.8); OMD failure alarm (Everllence XS 8814)', 'The OMD is the prime protection; relief valves limit the effects (Wärtsilä; UR M9)'],
        ['Turbocharger surging', 'A stall that completely disrupts the airflow through the compressor (Wärtsilä)', 'Turbocharger speed: indication and high alarm for turbocharger categories B and C (UR M35)', 'Can happen at fast load changes or an emergency stop, 2–3 times in a row until the turbocharger is back in its normal range; after a sudden load shedding with surging, check the turbocharger silencer filter mat (Everllence 48/60CR four-stroke guide)'],
        ['Injector / fuel pump fault', 'The condition of the injection nozzles and fuel pumps is one cause of turbine fouling and high exhaust temperatures (MAN SL2015-597, four-stroke GenSets)', 'Exhaust temperature after each cylinder: high alarm and deviation-from-average alarm (UR M35)', 'Thermocouple first (see Sensor vs real fault); pmax offset and load offsets show fuel equipment condition on ME engines (MAN SL2014-590)'],
        ['Compression loss', 'The piston rings give the gas-tight fit of the piston in the cylinder (Wärtsilä)', 'No alarm of its own – it shows in the cylinder pressure readings', 'pmax − pcomp and pcomp/pscav show cylinder condition (MAN SL2014-590); the maker evaluates the readings'],
        ['High exhaust temperatures on all cylinders', 'Turbine fouling (coke deposit) → poorer turbocharger performance → less air and charge air pressure → higher exhaust temperatures (MAN SL2015-597)', 'Exhaust temperature before and after the turbocharger: high alarms (UR M35)', 'SL2015-597 (MAN four-stroke GenSets on HFO): clean the turbine when the temperature before it is about 20 °C above normal (ISO corrected, sea trial)']]) +
      L([
        'Scavenge fire: Everllence lists the scavenge air box fire alarm (TE 8610) in its slowdown table for all class societies shown, and gives the extinguishing media as steam 3–10 bar (about 3.2 kg/cyl.), water mist min. 3.5 bar (about 2.6 kg/cyl.) or CO₂ (about 6.5 kg/cyl.).',
        'Crankcase: relief valves are required on engines with a bore of 200 mm or more or a crankcase of 0.6 m³ or more (UR M9.1). Oil mist protection rules: ' + A('meomd.html', 'Oil Mist Detection & Crankcase Safety') + ' and ' + A('mesafety.html', 'Engine Safety & Alarm System') + '.',
        'Surging: Everllence’s four-stroke guide also says two turbochargers on one engine need the same air supply conditions, otherwise surge stability drops, and that a charge air bypass flap may be used to avoid surging.']) +
      '<p class="muted"><b>Flagged:</b> the surging and turbine-fouling rows come from MAN / Everllence <b>four-stroke</b> documents (48/60CR project guide, SL2015-597); a two-stroke engine’s maker may give different advice. Thresholds for compression loss are not given here – they come from the maker’s performance evaluation. Blog and forum checklists were not used.</p>' + NOTE
    ],
    ['smoke', '💨', 'Exhaust smoke colours', () =>
      F8() +
      TB(['Colour', 'What it is (Wärtsilä Encyclopedia)'], SMK.map(([n, , t]) => [n, t.charAt(0).toUpperCase() + t.slice(1)])) +
      L([
        'Smoke is one clue. Read it together with the exhaust temperatures, the fuel index and the cylinder pressures before deciding what is wrong.',
        'Note the load, the time and the colour when you see unusual smoke – it helps the engineers match it with the trends.']) + GP + NOTE
    ],
    ['perf', '📈', 'Performance readings', () =>
      '<p>MAN service letter SL2014-590 lists the readings the maker needs to judge engine performance, and what cannot be judged if one is missing. A faulty or missing instrument makes the whole evaluation less accurate – so keeping these sensors right is part of fault-finding.</p>' +
      F7() +
      TB(['Reading (ME engines)', 'Used to judge'], [
        ['pmax and pcomp', 'Cylinder condition (pmax − pcomp, pcomp/pscav)'],
        ['pi (mean indicated pressure)', 'Power calculation, power distribution'],
        ['Fuel index', 'Power estimation'],
        ['pmax offset, high / low load offset', 'Fuel equipment condition'],
        ['pcomp/pscav offset', 'Exhaust system condition'],
        ['Exhaust valve temperature', 'Combustion condition'],
        ['Temperature before TC', 'TC efficiency, heat load on the engine'],
        ['Temperature after TC', 'Turbine condition, heat load on the engine'],
        ['TC outlet pressure', 'TC efficiency, economiser condition'],
        ['TC revolutions', 'TC efficiency, power estimation'],
        ['ΔP TC filter', 'TC efficiency, filter condition'],
        ['ΔP air cooler, tscav, cooling water in / out', 'Air cooler condition'],
        ['pscav', 'TC efficiency, pcomp/pscav'],
        ['Drafts fore and aft', 'Light / heavy propeller, hull fouling']]) +
      L([
        'SL2014-590: the best evaluation uses three sets of readings – at 50 %, 75 % and the highest load you can get, preferably close to 100 %.',
        'Without indicator gear or electronic cylinder pressure measurement, a power meter can be used; its result is compared with a power estimate from turbocharger speed, scavenge air pressure and fuel index.',
        'On MC / MC-C engines the fuel pump index is used to judge fuel pump condition (SL2014-590 Enclosure 1).']) + NOTE
    ],
    ['etochk', '🔌', 'ETO sensor checks for these faults', () =>
      TB(['Fault', 'Sensor (Everllence code)', 'Function', 'ETO check'], [
        ['Scavenge fire', 'TE 8610, one per cylinder', 'Alarm and slowdown (UR M35)', 'Compare the cylinders with each other; test each sensor and prove the alarm and slowdown'],
        ['Oil mist', 'XS 8813 oil mist, XS 8814 detector failure', 'Alarm and slowdown on a low-speed engine (UR M10.8)', 'The OMD maker’s functional test; prove the alarm and slowdown reach the safety system'],
        ['Exhaust temperatures', 'TT 8702 after each exhaust valve, TC 8701 before TC', 'High alarm, deviation-from-average alarm, slowdown', 'Thermocouple mV at the junction box, cable and terminals (Sensor vs real fault)'],
        ['Turbocharger speed', 'Speed pickup; ZT 8801 overspeed', 'Indication and high alarm for categories B and C (UR M35); overspeed in Everllence’s slowdown table', 'Pickup gap, signal and cable; compare with the expected speed at that load'],
        ['Scavenge air', 'TE 8609 receiver temperature; receiver pressure', 'Slowdown for some class societies (Everllence); pressure indication (UR M35)', 'Transmitter loop current and range against its data sheet'],
        ['Cylinder pressures', 'Cylinder pressure measuring system', 'Performance readings (SL2014-590)', 'Readings taken at steady load at 50 %, 75 % and near 100 %']]) +
      '<p class="muted">Sensor codes and functions: Everllence G60ME-C10.5 project guide, tables 18.04.02–18.04.04 (other engines use other codes). UR M35 and M10.8 as cited. ETO check column: general practice.</p>' +
      L([
        'Test alarms and slowdowns with the chief engineer’s agreement and record the test – a protection you have disturbed must be proven again (see Records & handover).',
        'If a scavenge fire or oil mist alarm comes in, treat it as real until proven otherwise – check the sensor only after the engine crew have dealt with the engine.']) + GP + NOTE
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
        ['https://turkloydu.org/pdf-files/turk-loydu-kurallari/Requirements/TL-R-M-JAN%202023.pdf', 'Türk Loydu Requirements M (Jan 2023) – TL-R M9 / M10, numbered as IACS UR M9 / M10 (crankcase explosion relief valves, scavenge space relief valves, oil mist detection M10.8)'],
        ['https://www.everllence.com/applications/projectguides/2stroke/content/printed/G60ME-C10_5.pdf', 'Everllence – G60ME-C10.5 project guide: 14.06 scavenge air box drain, 14.07 fire extinguishing for scavenge air space, 18.04 alarm / slowdown / shutdown tables, 18.06 oil mist detector'],
        ['https://man-es.com/applications/projectguides/4stroke/Propulsion/PG_P-II_4860CR.pdf', 'Everllence – 48/60CR four-stroke project guide (turbocharger surging at load changes, silencer filter mat check, intake pressure peaks)'],
        ['https://www.man-es.com/docs/default-source/service-letters/sl2014-590.pdf', 'MAN Diesel & Turbo – Service Letter SL2014-590, Engine performance evaluation (readings and what each one judges)'],
        ['https://www.man-es.com/docs/default-source/service-letters/sl2015-597.pdf', 'MAN Diesel & Turbo – Service Letter SL2015-597, High exhaust gas temperatures and turbine cleaning (four-stroke GenSets)'],
        ['https://www.wartsila.com/encyclopedia/term/scavenge-fire', 'Wärtsilä Encyclopedia of Marine and Energy Technology – Scavenge fire'],
        ['https://www.wartsila.com/encyclopedia/term/crankcase-explosion', 'Wärtsilä Encyclopedia – Crankcase explosion'],
        ['https://www.wartsila.com/encyclopedia/term/compressor-stall', 'Wärtsilä Encyclopedia – Compressor stall (surge)'],
        ['https://www.wartsila.com/encyclopedia/term/smoke', 'Wärtsilä Encyclopedia – Smoke (colours)'],
        ['https://www.wartsila.com/encyclopedia/term/piston-ring', 'Wärtsilä Encyclopedia – Piston ring'],
        ['https://assets.publishing.service.gov.uk/media/6703dd1630536cb927482d32/MSIS02_R10.24.pdf', 'UK MCA MSIS 02 – ISM Code instructions for surveyors (ISM sections 9 and 10: reports, non-conformities, maintenance and critical equipment)']]
        .map(([u, t]) => `<li><a href="${u}" target="_blank" rel="noopener">${esc(t)} ↗</a></li>`).join('') +
      '</ol>'
    ]
  ];
  ETO.page({
    title: 'Engine Troubleshooting (Guide)', icon: '🩺', accent: '#92400e',
    subtitle: 'A fault-finding method, telling a sensor fault from a real one (4–20 mA, cylinder comparison, signal path), common and classic engine faults (scavenge fire, crankcase explosion, surging, injectors, compression), smoke colours, performance readings and the records to keep.',
    refs: ['NAMUR NE 43 (via Beckhoff)', 'IACS UR M35', 'IACS UR M9 / M10', 'MAN SL2014-590', 'Everllence project guides', 'ISM Code (MCA MSIS 02)'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
