(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const X = (u, t) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}&nbsp;↗</a>`;
  const NOTE = '<p>General guidance, maker-neutral. MARPOL Annex I, MEPC.107(49) as amended, the flag State, the IOPP certificate and the maker’s manual always govern – settings, test methods and intervals come from them.</p>';
  const dat = (pts, p = '') => `<polyline class="ar dash" ${p ? `data-p="${p}"` : ''} points="${pts}"/>`;
  const oil = (pts) => `<polyline class="w c2" style="stroke-width:3" points="${pts}"/>`;
  // three-way valve symbol at (x, y): inlet from left, outlets right and down
  const v3 = (D, x, y, k) => D.hs(k, `<rect class="hit" x="${x - 14}" y="${y - 14}" width="28" height="34"/><path class="sym" d="M${x - 12} ${y - 8}L${x} ${y}L${x - 12} ${y + 8}zM${x + 12} ${y - 8}L${x} ${y}L${x + 12} ${y + 8}zM${x - 8} ${y + 12}L${x} ${y}L${x + 8} ${y + 12}z"/>`);

  // ---------- Figure 1: system overview ----------
  const F1 = () => { const D = ETO.D;
    const s = D.box(20, 200, 130, 56, 'Bilge holding', 'tank', 'bht') + D.w('85,200 85,152 180,152') +
      D.box(180, 130, 90, 44, 'Bilge pump', 'OWS feed', 'pmp') + D.w('270,152 300,152') +
      D.box(300, 110, 130, 84, '15 ppm', 'bilge separator', 'ows') +
      D.hs('oil', `<rect class="hit" x="355" y="60" width="20" height="50"/>` + oil('365,110 365,72')) + D.box(300, 30, 130, 42, 'Oil / sludge tank', '', 'slt') +
      D.w('430,152 568,152') + D.dot(500, 152) +
      D.hs('smp', `<rect class="hit" x="492" y="80" width="16" height="72"/>` + D.w('500,152 500,80')) +
      D.box(470, 20, 130, 60, '15 ppm bilge alarm', 'oil content meter', 'alm') +
      D.hs('fw', `<rect class="hit" x="440" y="22" width="30" height="16"/>` + D.w('446,30 470,30')) + D.t(456, 18, 'fresh water', 'bs', 'end') +
      D.hs('ctl', `<rect class="hit" x="572" y="80" width="16" height="60"/>` + dat('580,80 580,140')) +
      D.hs('rec', dat('600,50 630,50') + `<rect class="hit" x="600" y="42" width="30" height="16"/>`) + D.box(630, 20, 120, 56, 'Data recorder', 'kept 18 months', 'rcd') +
      v3(D, 580, 152, 'v3') +
      D.hs('ob', `<rect class="hit" x="592" y="144" width="68" height="16"/>` + D.w('592,152 660,152')) + D.box(660, 130, 92, 44, 'Overboard', '', 'obd') +
      D.hs('rc', `<rect class="hit" x="70" y="272" width="520" height="16"/>` + D.w('580,164 580,280 85,280 85,256')) + D.t(330, 296, 'recirculation back to the bilge holding tank', 'bs');
    return ETO.fig({ id: 'owo', title: 'Oily water separator with 15 ppm bilge alarm – overview (simplified)', w: 760, h: 310, minw: 600, svg: s,
      keys: {
        bht: ['Bilge holding tank', 'Collects machinery-space bilge water. Settling here helps the separator.'],
        pmp: ['Bilge pump (OWS feed)', 'Usually a positive-displacement pump that does not emulsify the oil – check the maker’s design.'],
        ows: ['15 ppm bilge separator', 'Type approved to MEPC.107(49): gravity / coalescing stages, often with filter or membrane stages, to bring the effluent to 15 ppm or less.'],
        oil: ['Separated oil (amber)', 'Drained automatically or by hand to the oil residue (sludge) tank.'],
        slt: ['Oil residue (sludge) tank', 'Recorded in the Oil Record Book.'],
        smp: ['Sample line', 'Takes effluent to the 15 ppm bilge alarm. Sampling points and piping must not let clean water get in unnoticed.'],
        alm: ['15 ppm bilge alarm', 'Measures the oil content of the effluent; alarm above 15 ppm (accuracy within ±5 ppm). Gives the signal for the automatic stopping device.'],
        fw: ['Fresh water connection', 'For cleaning or zeroing the cell. Using it must activate the alarm and stop overboard discharge (MEPC.107(49); AMSA marine notice).'],
        ctl: ['Stop signal (dashed)', 'Alarm output to the automatic stopping device (three-way valve).'],
        rec: ['Data link (dashed)', 'Alarm and status signals to the recorder.'],
        rcd: ['Data recording', 'Date, time, alarm status and the operating status of the separator – stored for at least 18 months and shown or printed for inspection.'],
        v3: ['Three-way valve (automatic stopping device)', 'Overboard when below 15 ppm; switches to recirculation when the alarm is on.'],
        ob: ['Overboard line', 'Only clean effluent (15 ppm or less, without dilution), with the ship en route and the other conditions of MARPOL Annex I met.'],
        obd: ['Overboard discharge', 'The only legal path for treated bilge water at sea. Never by-pass the separator or monitor.'],
        rc: ['Recirculation line', 'Effluent above 15 ppm goes back to the bilge holding tank, not overboard.'] } }); };

  // ---------- Figure 2: alarm and valve (stepper) ----------
  const F2 = () => { const D = ETO.D;
    const s = D.box(20, 90, 120, 60, 'Separator', 'effluent', 'ows', 'in') + D.w('140,120 290,120', 'in') + D.dot(200, 120) + D.w('200,120 200,80', 'in') +
      D.box(150, 20, 170, 60, '15 ppm bilge alarm', '', 'alm', 'in') +
      `<g data-v="lo">${D.t(235, 72, 'reading below 15 ppm', 'bs')}</g><g data-v="hi">${D.t(235, 72, 'reading above 15 ppm', 'bs')}</g><g data-v="fz">${D.t(235, 72, 'fresh water – zeroing', 'bs')}</g>` +
      `<g data-v="al"><path class="w" style="stroke:#dc2626" d="M332 34q8 10 0 20M342 28q14 16 0 32"/>${D.t(364, 48, 'ALARM', 'lb', 'start')}</g>` +
      D.hs('ctl', `<rect class="hit" x="292" y="80" width="16" height="30"/>` + dat('300,80 300,108')) +
      v3(D, 302, 120, 'v3') +
      D.hs('ob', `<rect class="hit" x="314" y="112" width="276" height="16"/>` + D.w('314,120 590,120', 'ob')) + D.box(590, 98, 150, 44, 'Overboard', '', 'obd', 'ob') +
      D.hs('rc', `<rect class="hit" x="294" y="132" width="16" height="80"/>` + D.w('302,132 302,220 590,220', 'rc')) + D.box(590, 198, 150, 44, 'Bilge holding tank', '', 'bht', 'rc') +
      `<g data-v="fwl">${D.w('100,40 150,40', 'fw')}${D.t(96, 44, 'fresh water', 'bs', 'end')}</g>`;
    return ETO.fig({ id: 'ows', title: 'The 15 ppm alarm and automatic stop – step by step (simplified)', w: 760, h: 250, minw: 600, svg: s,
      steps: [
        { t: 'Normal discharge', d: 'The effluent is below 15 ppm. The three-way valve is open to overboard. The ship is en route and the other MARPOL Annex I conditions are met; the operation is entered in the Oil Record Book.', live: ['in', 'ob'], show: ['lo'] },
        { t: 'Oil content above 15 ppm', d: 'The 15 ppm bilge alarm reads above the limit and gives the alarm. The time to alarm is limited by the response time in MEPC.107(49).', live: ['in', 'ob'], show: ['hi', 'al'] },
        { t: 'Automatic stop – recirculation', d: 'The automatic stopping device switches the three-way valve: overboard discharge stops and the effluent goes back to the bilge holding tank. Find out why – separator overloaded, emulsion, detergent, dirty stages.', live: ['in', 'rc'], show: ['hi', 'al'] },
        { t: 'Fresh water for cleaning or zeroing', d: 'Whenever clean water is let into the alarm for cleaning or zeroing, the alarm must activate and the discharge must stop – so nobody can pass the monitor with clean water while oily water goes overboard.', live: ['rc', 'fw'], show: ['fz', 'al', 'fwl'] },
        { t: 'Back to normal', d: 'With the effluent below 15 ppm again, the valve returns to overboard (as the maker’s logic allows). Every alarm and status change is recorded with date and time.', live: ['in', 'ob'], show: ['lo'] }],
      keys: {
        ows: ['Separator outlet', 'Treated water leaving the separator.'],
        alm: ['15 ppm bilge alarm', 'Measures continuously; alarm above 15 ppm.'],
        ctl: ['Stop signal (dashed)', 'From the alarm to the three-way valve.'],
        v3: ['Three-way valve', 'Automatic stopping device.'],
        ob: ['Overboard path', 'Open only when the reading is below 15 ppm.'],
        obd: ['Overboard', 'Treated bilge water to sea.'],
        rc: ['Recirculation', 'Back to the bilge holding tank.'],
        bht: ['Bilge holding tank', 'Receives the recirculated water for another pass.'] } }); };

  // ---------- Figure 3: measuring cell ----------
  const F3 = () => { const D = ETO.D;
    const s = D.box(30, 100, 100, 50, 'Light source', 'LED', 'src') +
      D.hs('cell', `<rect class="blk alt" x="250" y="60" width="140" height="130" rx="6"/>` + D.t(244, 206, 'sample cell', 'bs', 'end')) +
      D.hs('drp', [[290, 110], [310, 140], [335, 100], [350, 150], [300, 165], [340, 125]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#f59e0b" stroke="#b45309"/>`).join('')) +
      `<line x1="130" y1="125" x2="250" y2="125" stroke="#f59e0b" stroke-width="3"/><line x1="390" y1="125" x2="560" y2="125" stroke="#f59e0b" stroke-width="3" opacity=".7"/>` +
      `<polyline class="ar dash" points="340,125 552,40" marker-end="url(#ah)"/>` +
      D.box(560, 100, 150, 50, 'Detector 0°', 'transmitted light', 'dt') + D.box(560, 16, 150, 50, 'Detector (angle)', 'scattered light', 'ds') +
      D.hs('flow', D.pa('320,250 320,190') + D.pa('320,60 320,30')) + D.t(334, 244, 'sample in', 'bs', 'start') + D.t(334, 40, 'out', 'bs', 'start') +
      D.box(560, 190, 150, 44, 'Electronics', 'ratio → ppm', 'el') + D.w('635,150 635,190') + D.w('720,41 740,41 740,212 710,212');
    return ETO.fig({ id: 'owm', title: 'How an oil content meter measures – light scattering (simplified)', w: 760, h: 260, minw: 600, svg: s,
      keys: {
        src: ['Light source', 'Sends a light beam through the sample.'],
        cell: ['Sample cell', 'The effluent flows through a glass cell. A dirty window reads as oil – keep it clean as the maker says.'],
        drp: ['Oil droplets', 'Scatter the light: less light goes straight through, more light is thrown sideways.'],
        dt: ['Transmitted-light detector (0°)', 'Measures the light that passes straight through.'],
        ds: ['Scattered-light detector', 'Measures light scattered at an angle (one design described by the US NRL uses 45°).'],
        flow: ['Sample flow', 'Bubbles and solids also scatter light – they can give false high readings.'],
        el: ['Electronics', 'The ratio of scattered to transmitted light is converted to ppm. Meters cannot fully tell oil from other particles, so rust, solids or air can read as oil.'] } }); };

  // ---------- Figure 4: data recording ----------
  const F4 = () => { const D = ETO.D;
    const cols = [['Date', 60], ['Time', 190], ['Alarm status', 330], ['Separator status', 520]];
    const rows = [['day 1', '08:00', 'no alarm', 'running'], ['day 1', '08:40', 'ALARM', 'running'], ['day 1', '08:41', 'ALARM', 'recirculating'], ['day 1', '09:10', 'no alarm', 'stopped']];
    const s = D.hs('scr', `<rect class="blk" x="20" y="20" width="620" height="200" rx="8"/>`) +
      cols.map(([c, x], i) => D.hs(['cd', 'ct', 'ca', 'cs'][i], `<rect class="hit" x="${x - 30}" y="30" width="${i === 3 ? 150 : 120}" height="180"/>` + D.t(x, 52, c, 'lb', 'start'))).join('') +
      `<line x1="40" y1="62" x2="620" y2="62" stroke="var(--line)"/>` +
      rows.map((r, j) => r.map((v, i) => D.t(cols[i][1], 92 + 34 * j, v, 'bs', 'start')).join('')).join('') +
      D.t(330, 240, 'example entries – the format depends on the maker', 'bs') +
      D.hs('mem', `<rect class="blk alt" x="660" y="60" width="90" height="120" rx="8"/>` + D.t(705, 110, '18', 'bl') + D.t(705, 128, 'months', 'bs') + D.t(705, 146, 'stored', 'bs'));
    return ETO.fig({ id: 'owr', title: 'What the 15 ppm bilge alarm records (simplified)', w: 760, h: 255, minw: 600, svg: s,
      keys: {
        scr: ['Recorder / display', 'Shows or prints the record for inspection by the PSC or flag State.'],
        cd: ['Date', 'Recorded for every entry (MEPC.107(49) 4.2.9).'],
        ct: ['Time', 'Use the ship’s time as set in the Oil Record Book procedure – a clock that is wrong makes the records disagree with the Oil Record Book.'],
        ca: ['Alarm status', 'Alarm on or off.'],
        cs: ['Separator operating status', 'Running, stopped – and on many systems the valve position.'],
        mem: ['Storage', 'At least 18 months of data kept on board.'] } }); };

  const S = [
    ['overview', '🛢️', 'Overview', () =>
      `<p>Machinery-space bilge water may only go overboard through approved oil filtering equipment, with less than 15 ppm oil. The 15 ppm bilge alarm watches the effluent and, on larger ships, stops the discharge automatically. It is also one of the most inspected items on board – port State control and prosecutions for by-passing it are common. The ETO looks after the alarm, its sensor, its calibration and the recorder.</p>` +
      F1() +
      H('Related pages') + L([
        `${A('sewage.html', 'Sewage Treatment')}, ${A('bwms.html', 'Ballast Water Management')}, ${A('pumps.html', 'Pumps')}.`,
        `Instrument basics: ${A('instruments.html', 'Instruments')}.`,
        `Surveys and inspections: ${A('survey.html', 'Surveys')}.`]) + NOTE
    ],
    ['rules', '📜', 'Rules (MARPOL Annex I)', () =>
      TB(['Rule', 'What it covers (summary – read the text in force)'], [
        ['MARPOL Annex I Reg. 14', 'Oil filtering equipment: ships of 400 GT and above need it; ships of 10 000 GT and above also need an alarm and automatic stopping of the discharge above 15 ppm.'],
        ['MARPOL Annex I Reg. 15', 'Control of discharge of oil from machinery spaces: en route, through approved oil filtering equipment, 15 ppm or less without dilution, and the other conditions in the regulation; stricter rules in special areas.'],
        ['Res. MEPC.107(49)', 'Revised guidelines and specifications for pollution prevention equipment for machinery space bilges: type approval of 15 ppm bilge separators and 15 ppm bilge alarms.'],
        ['Res. MEPC.285(70)', 'Amends MEPC.107(49): calibration of the 15 ppm bilge alarm and checking of the calibration certificate at IOPP surveys.'],
        ['Oil Record Book Part I', 'Every bilge discharge, transfer and sludge operation recorded.']]) +
      H('Key requirements for the 15 ppm bilge alarm (MEPC.107(49))') +
      TB(['Item', 'Requirement'], [
        ['Accuracy', 'Within ±5 ppm'],
        ['Records', 'Date, time, alarm status and operating status of the separator – kept at least 18 months'],
        ['Clean water', 'Alarm activated whenever clean water is used for cleaning or zeroing'],
        ['Tamper protection', 'Access beyond the essential functions needs a seal to be broken'],
        ['Calibration', 'By the maker or persons authorised by the maker, at intervals not exceeding 5 years after commissioning or the maker’s term if shorter – or replace the unit with a calibrated one'],
        ['Certificate', 'Calibration certificate kept on board; validity checked at IOPP annual, intermediate and renewal surveys']]) +
      H('Why it matters') + L([
        'By-passing the separator or fooling the monitor (“magic pipes”, fresh water in the sample line) is a crime in many port States – officers and companies have been prosecuted.',
        'Inspectors compare the recorder data, the Oil Record Book, tank soundings and the pump running hours.',
        'Never alter the sample line, the fresh-water connection or the valve logic.']) + NOTE
    ],
    ['how', '⚙️', 'How the OWS & monitor work', () =>
      L([
        '<b>Separator</b> – gravity and coalescing stages let oil droplets rise and collect; many units add filter or membrane stages. Separated oil goes to the oil residue (sludge) tank.',
        '<b>15 ppm bilge alarm</b> – a sample of the effluent flows through a measuring cell; an optical system measures the oil content.',
        '<b>Automatic stopping device</b> – a three-way valve (or overboard valve and recirculation valve) that stops the overboard discharge on alarm and sends the water back to the bilge holding tank.',
        '<b>Recorder</b> – stores date, time, alarm status and separator status.']) +
      F2() + F3() +
      L([
        'Emulsions (detergents, cleaning chemicals, high-speed centrifugal pumps) pass through separators and read high – keep chemicals out of the bilges.',
        'The meter cannot fully tell oil from other particles: rust, solids and air bubbles can read as oil (MARDEP guidance).']) + NOTE
    ],
    ['calib', '🧪', 'Calibration & testing', () =>
      L([
        'Calibration by the maker or an authorised service provider at least every 5 years after commissioning, or more often if the maker says so – or exchange the measuring unit for a calibrated one.',
        'Keep the calibration certificate on board; surveyors check its validity at IOPP annual, intermediate and renewal surveys.',
        'Routine on board (as the maker’s manual says): clean the measuring cell, check zero with clean water, check the alarm and the automatic stop.',
        'Test the stop: let clean water into the alarm – the alarm must come on and the discharge must stop (AMSA marine notice on testing oil filtering equipment).',
        'Check that the recorder clock is correct and that data can be shown or printed.']) +
      F4() +
      TB(['Check', 'What you look for'], [
        ['Alarm above 15 ppm', 'Alarm and valve switch to recirculation'],
        ['Clean water / zeroing', 'Alarm activated, discharge stopped'],
        ['Seals', 'Intact – a broken seal needs an explanation and records'],
        ['Records', 'Recorder data match the Oil Record Book'],
        ['Certificate', 'Calibration within date']]) + NOTE
    ],
    ['faults', '🔧', 'Faults & troubleshooting', () =>
      TB(['Symptom', 'Look at'], [
        ['High reading with clean-looking water', 'Dirty cell window, air bubbles in the sample, solids or rust, emulsion'],
        ['Reading drifts or jumps', 'Sample flow unsteady, air in the sample line, cell contamination, light source ageing'],
        ['Alarm but valve does not switch', 'Valve actuator, solenoid, air supply, wiring of the stop signal – do not discharge until fixed'],
        ['Valve switches without alarm', 'Control logic, wiring, sensor fault output'],
        ['Constant alarm after separator start', 'Separator not yet stable, oil in the outlet, stages saturated, wrong pump'],
        ['Recorder fault / wrong time', 'Clock battery, memory full, communication cable']]) +
      L([
        'A fault on the 15 ppm bilge alarm or stopping device means no overboard discharge – keep the bilge water on board (or land it ashore) and record it.',
        'Report the fault and the repair in the Oil Record Book and to the company as required.',
        'Only the maker or an authorised service provider breaks seals for calibration – keep the records.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'The 15 ppm limit, the ±5 ppm accuracy and what the alarm must record (and for how long).',
        'How the alarm stops the discharge, and how to prove it works.',
        'That clean water for cleaning or zeroing must trigger the alarm and stop the discharge.',
        'The calibration interval, the certificate, and who may calibrate.',
        'How to clean the measuring cell and find false high readings.',
        'That the system must never be by-passed or altered – and that inspectors check.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>The public pages used to check the facts in this guide. MARPOL is an IMO publication – some links are to copies, notices and class guidance that quote it. Links open in a new tab; pages can move or change.</p>' +
      `<ol class="srcs">${SRC.map(([t, u]) => `<li>${X(u, t)}</li>`).join('')}</ol>`
    ]
  ];
  const SRC = [
    ['IMO Res. MEPC.107(49) – Revised guidelines and specifications for pollution prevention equipment for machinery space bilges', 'https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/MEPCDocuments/MEPC.107(49).pdf'],
    ['MEPC.107(49) as amended (LISCR copy)', 'https://media.liscr.com/marketing/liscr/media/liscr/online%20library/maritime/mepc%20resolution%20107_49,%20as%20amended.pdf'],
    ['IMO Res. MEPC.285(70) – amendments to MEPC.107(49) (IRClass copy)', 'https://www.irclass.org/media/6952/mepc285-70.pdf'],
    ['AMSA marine notice 2025/06 – Testing and inspection of oil filtering equipment', 'https://www.amsa.gov.au/about/regulation-standards/202506-testing-and-inspection-oil-filtering-equipment-mepc10749'],
    ['Japan P&I Club – testing and inspection of oil filtering equipment', 'https://www.piclub.or.jp/wp-content/uploads/2025/12/2025-06-Marine-notice-testing-inspection-oil-filtering-equipment.pdf'],
    ['ABS – letter to industry on OWS issues', 'https://ww2.eagle.org/content/dam/eagle/regulatory-news/2025/Letter-to-Industry-OWS-Issues-and-Flow-Switch.pdf'],
    ['DNV – MEPC 77: OWS sampling point clarifications', 'https://www.dnv.com/news/2023/imo-update-marine-environment-protection-committee-mepc-77-2132632/'],
    ['US NRL report – oil content monitor (ET-35N) evaluation', 'https://apps.dtic.mil/sti/pdfs/ADA326264.pdf'],
    ['Hong Kong MARDEP – guidance note on oil content meters', 'https://www.mardep.gov.hk/en/msnote/pdf/msin0926anx1.pdf'],
    ['46 CFR 162.050-33 – Bilge alarm: design specification (US)', 'https://www.law.cornell.edu/cfr/text/46/162.050-33'],
    ['Wikipedia – Oily water separator (marine)', 'https://en.wikipedia.org/wiki/Oily_water_separator_(marine)'],
    ['Wikipedia – Oil content meter', 'https://en.wikipedia.org/wiki/Oil_content_meter']
  ];
  ETO.page({
    title: 'Oily Water Separator & 15 ppm Alarm (Guide)', icon: '🛢️', accent: '#0f766e',
    subtitle: 'Bilge water treatment and the 15 ppm bilge alarm: MARPOL Annex I rules, how the separator and the oil content meter work, automatic stop, data recording, calibration, testing and faults.',
    refs: ['MARPOL Annex I', 'MEPC.107(49)', 'MEPC.285(70)'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
