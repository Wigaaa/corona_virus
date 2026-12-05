(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const NOTE = '<p>Set-points, intervals and actions shown are typical industry values. The installation’s Cause &amp; Effect charts, Safety Requirement Specification, maker manuals and class / flag requirements always govern.</p>';

  const NF1 = () => { const D = ETO.D; const ins = [['Fire detectors', 'flame · heat · smoke', 'fd'], ['Gas detectors', '4–20 mA · point / open-path', 'gd'], ['Manual call points', 'break-glass · Ex outdoors', 'mcp'], ['Fire alarm panel', 'addressable loops', 'fap']];
const outs = [['PA / GA, beacons', 'alarm tones · muster', 'pa'], ['ESD system', 'shutdown level', 'esd'], ['HVAC', 'dampers close · fans stop', 'hv'], ['Ignition-source control', 'trip non-Ex / non-essential', 'isc'], ['Deluge / fire pumps', 'water mist · foam', 'dl'], ['Gaseous release', 'CO₂ / clean agent', 'gr']];
return ETO.fig({ id: 'fov', title: 'Fire & Gas system – inputs, logic and protective actions (typical)', w: 860, h: 330, minw: 680,
  svg: ins.map((b, i) => D.box(20, 50 + i * 64, 180, 48, b[0], b[1], b[2]) + D.w(`200,${74 + i * 64} 290,${74 + i * 64}`, '', 'dsh')).join('') +
    D.w('290,74 290,266', '', 'dsh') + D.dot(290, 138) + D.dot(290, 202) + D.dot(290, 175) + D.pa('290,175 348,175', 'dash') +
    D.box(350, 40, 160, 44, 'F&G HMI', 'CCR · inhibits · overrides', 'hmi') + `<polyline class="ar dash" points="430,84 430,130"/>` +
    D.box(350, 130, 160, 90, 'F&G logic solver', 'SIL · redundant', 'lg') + D.t(430, 206, 'voting · C&E', 'bs') +
    D.w('430,220 430,270') + D.box(350, 270, 160, 44, 'UPS / 24 V DC', 'main + emergency source', 'ups') +
    D.w('510,175 560,175', '', 'dsh') + D.w('560,48 560,278', '', 'dsh') + D.dot(560, 175) +
    outs.map((b, i) => (i && i < 5 ? D.dot(560, 48 + i * 46) : '') + D.pa(`560,${48 + i * 46} 598,${48 + i * 46}`, 'dash') + D.box(600, 28 + i * 46, 240, 40, b[0], b[1], b[2])).join(''),
  keys: {
    fd: ['Fire detectors', 'Flame (IR3 / UV-IR), smoke and heat detectors in process areas and technical rooms.'],
    gd: ['Gas detectors', 'Point and open-path flammable gas, H₂S, O₂ deficiency, ultrasonic – 4–20 mA to the F&G logic analogue inputs.'],
    mcp: ['Manual call points (MAC / MCP)', 'A person raises a fire alarm – break-glass / push-button, Ex-certified outdoors.'],
    fap: ['Fire alarm panel', 'Addressable fire-detection loops in accommodation and technical rooms (EN 54 / approved panel), interfaced to the F&G logic.'],
    lg: ['F&G logic solver', 'Reads the inputs, applies voting and the Cause & Effect, drives the outputs. SIL-rated safety PLC, often with dual / triple redundant CPUs and I/O.'],
    hmi: ['Operator interface', 'Mimic / matrix, alarm list, inhibit and override handling – F&G HMI in the CCR, repeater on the bridge / ECR.'],
    ups: ['Power supply', 'Uninterruptible supply from the main and emergency sources – dual UPS / 24 V DC with battery back-up.'],
    pa: ['PA / GA and beacons', 'General alarm, muster and abandon signals.'],
    esd: ['ESD system', 'Confirmed gas or fire initiates the defined ESD level.'],
    hv: ['HVAC', 'Gas at an air inlet trips fans and closes fire / gas-tight dampers; fire in a room closes its dampers.'],
    isc: ['Ignition-source control', 'Confirmed gas trips non-Ex / non-essential electrical equipment in the affected area (sometimes the whole unit).'],
    dl: ['Fire-water', 'Fire pumps start, deluge / water-mist valves open in the affected fire area.'],
    gr: ['Gaseous release', 'CO₂ or clean agent in protected rooms – with pre-discharge alarm, delay and lock-out for maintenance.'] } }); };
  const NF2 = () => { const D = ETO.D; const det = (x, y, n) => D.hs('gd', `<circle class="sym" cx="${x}" cy="${y}" r="16"/>` + D.t(x, y + 4, 'GD', 'bs')) + D.t(x, y + 36, n, 'lb');
const red = (x, y) => `<circle cx="${x}" cy="${y}" r="20" fill="none" stroke="#dc2626" stroke-width="3"/>`;
const X = (x, y) => `<path d="M${x - 9} ${y - 9}l18 18M${x + 9} ${y - 9}l-18 18" stroke="#dc2626" stroke-width="3.2" stroke-linecap="round"/>`;
const cl = (cx, cy, rx, ry) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="color-mix(in srgb,#f59e0b 28%,transparent)" stroke="#d97706" stroke-dasharray="4 3"/>`;
return ETO.fig({ id: 'fvt', title: 'Gas detection voting – 1ooN alarm, 2ooN confirmed (typical)', w: 860, h: 320, minw: 680,
  svg: D.hs('ar', `<rect x="20" y="40" width="360" height="260" rx="10" fill="color-mix(in srgb,#f59e0b 6%,var(--card))" stroke="var(--mut)" stroke-dasharray="6 4"/>`) + D.t(34, 62, 'PROCESS AREA – one voting group', 'zn', 'start') +
    `<g data-v="c1">${cl(110, 130, 60, 40)}</g><g data-v="c2">${cl(150, 160, 110, 80)}</g>` +
    D.w('90,94 90,76 420,76', '', 'dsh') + D.w('326,110 420,110', '', 'dsh') + D.w('216,200 420,200', '', 'dsh') + D.w('420,76 420,200', '', 'dsh') + D.dot(420, 110) + D.dot(420, 170) +
    det(90, 110, 'GD1') + det(200, 200, 'GD2') + det(310, 110, 'GD3') + D.pa('420,170 468,170', 'dash') +
    D.box(470, 130, 140, 80, 'F&G logic', 'voting · C&E', 'lg') +
    D.pa('610,150 634,150 634,75 658,75', 'dash') + D.t(628, 118, '1ooN', 'lb', 'end') + D.box(660, 50, 180, 50, 'Alarm', 'CCR · beacons', 'al') +
    D.pa('610,190 634,190 634,230 658,230', 'dash') + D.t(628, 228, '2ooN', 'lb', 'end') + D.box(660, 200, 180, 60, 'Executive actions', 'ESD · ISC · deluge · HVAC', 'ex') +
    `<g data-v="h">` + D.t(200, 284, 'all detectors at zero (4 mA)', 'lb') + `</g>` +
    `<g data-v="a1">${red(90, 110)}</g><g data-v="a2">${red(200, 200)}</g>` +
    `<g data-v="f3"><circle cx="310" cy="110" r="20" fill="none" stroke="#d97706" stroke-width="3"/>${X(310, 110)}` + `<text x="310" y="168" text-anchor="middle" style="fill:#d97706;font-weight:700">fault = vote</text>` + `</g>` +
    `<g data-v="oa"><rect x="660" y="50" width="180" height="50" rx="9" fill="none" stroke="#dc2626" stroke-width="3"/>` + D.t(750, 120, 'ALARM', 'warn') + `</g>` +
    `<g data-v="ox"><rect x="660" y="200" width="180" height="60" rx="9" fill="none" stroke="#dc2626" stroke-width="3"/>` + D.t(750, 282, 'CONFIRMED – actions run', 'warn') + `</g>`,
  steps: [
    { t: 'Healthy', d: 'All detectors of the voting group read zero.', show: ['h'] },
    { t: 'One detector in alarm (1ooN)', d: 'Any one detector raises an alarm and usually low-level actions (alarm, beacons, start of fans) – no executive action yet.', show: ['c1', 'a1', 'oa'] },
    { t: 'Second detector – confirmed (2ooN)', d: 'Two detectors in the same area confirm the fire / gas → executive actions: ESD, ignition-source isolation, deluge, gaseous release, HVAC.', show: ['c2', 'a1', 'a2', 'oa', 'ox'] },
    { t: 'Faulty detector counts as a vote', d: 'Where configured (degraded voting), a detector fault counts as a vote so a failed detector does not leave the area unprotected – here one alarm plus one fault confirms. Know how your system treats faults and inhibits.', show: ['c1', 'a1', 'f3', 'oa', 'ox'] }],
  keys: {
    ar: ['Voting group', 'Detectors covering the same area, voted together in the C&E.'],
    gd: ['Gas detector', 'Point gas detector, 4–20 mA to the F&G logic. Different detector types are often combined (e.g. one flame + one heat) to reduce false trips.'],
    lg: ['F&G logic', 'Applies the voting and the Cause & Effect chart.'],
    al: ['Alarm (1ooN)', 'Any one detector: alarm and usually low-level actions.'],
    ex: ['Executive actions (2ooN)', 'Confirmed fire / gas: ESD, ignition-source isolation, deluge, gaseous release.'] } }); };
  const NF3 = () => { const D = ETO.D; const X = m => 60 + m * 34.545;
const band = (a, b, c, k) => D.hs(k, `<rect x="${X(a)}" y="120" width="${X(b) - X(a)}" height="40" fill="${c}" opacity=".6"/>`);
const ld = p => `<polyline class="ar" points="${p}"/>`;
const tk = Array.from({ length: 23 }, (_, m) => `<line x1="${X(m)}" y1="112" x2="${X(m)}" y2="120" stroke="var(--ink-2)"/>` + (m % 2 ? '' : D.t(X(m), 106, m, 'bs'))).join('');
return ETO.fig({ id: 'fma', title: '4–20 mA detector signal – status codes (typical, vendor-specific)', w: 860, h: 344, minw: 680,
  svg: `<defs><pattern id="fma-hx" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="7" fill="#f59e0b"/><rect width="3.5" height="7" fill="#dc2626"/></pattern></defs>` +
    D.t(474, 56, 'gas detector example', 'bs') + D.w(`${X(4)},86 ${X(20)},86`) + `<path class="w" d="M${X(4)} 80v12M${X(12)} 80v12M${X(20)} 80v12"/>` +
    D.t(X(4), 74, '0 % LEL', 'bs') + D.t(X(12), 74, '50 % LEL', 'bs') + D.t(X(20), 74, '100 % LEL', 'bs') +
    tk + D.t(836, 106, 'mA', 'bs', 'start') +
    band(0, 1, '#dc2626', 'flt') + band(1, 2, 'url(#fma-hx)', 'ovl') + band(2, 3, '#fbbf24', 'bb') + band(4, 20, '#16a34a', 'mv') + band(20.5, 22, '#dc2626', 'ov') +
    `<rect x="60" y="120" width="760" height="40" fill="none" stroke="var(--ink-2)" stroke-width="1.5"/>` + D.t(X(12), 145, '4–20 mA – measured value', 'lb') +
    D.hs('zero', `<line x1="${X(4)}" y1="114" x2="${X(4)}" y2="166" stroke="var(--ink)" stroke-width="3"/>`) +
    D.hs('open', ld('60,160 60,295 220,295') + D.t(226, 299, '0 mA – loop open / power lost', 'bs', 'start')) +
    D.hs('flt', ld('77,160 77,270 220,270') + D.t(226, 274, '< 1–2 mA – detector fault', 'bs', 'start')) +
    D.hs('ovl', ld('112,160 112,245 220,245') + D.t(226, 249, '1–2 mA – fault or inhibit (≈ 1.5–2 mA): vendor-specific', 'bs', 'start')) +
    D.hs('bb', ld('146,160 146,220 220,220') + D.t(226, 224, '≈ 2–3 mA – beam block (open-path) / dirty optics', 'bs', 'start')) +
    D.hs('gap', ld('181,160 181,200 220,200') + D.t(226, 204, '3–4 mA – no code in the guide table', 'bs', 'start')) +
    D.hs('zero', ld('198,166 198,180 220,180') + D.t(226, 184, '4 mA – zero (no gas / no fire)', 'bs', 'start')) +
    D.hs('gap', ld('760,160 760,186 700,186') + D.t(694, 190, '20–20.5 mA – no code in the guide table', 'bs', 'end')) +
    D.hs('ov', ld('794,160 794,214') + D.t(840, 232, '> 20.5–21 mA – over-range / fault', 'bs', 'end')) +
    D.t(20, 334, 'Codes are vendor-specific – check the detector manual and the logic solver configuration.', 'bs', 'start'),
  keys: {
    open: ['0 mA', 'Loop open or power lost.'],
    flt: ['Detector fault', 'Below about 1–2 mA (vendor-specific).'],
    ovl: ['Fault or inhibit – vendor-specific', 'The guide table gives “< 1–2 mA” for a detector fault and “≈ 1.5–2 mA” for inhibit / calibration mode – the ranges overlap, so the detector manual decides which it is. The logic solver must not treat either as zero gas.'],
    bb: ['Beam block / dirty optics', 'About 2–3 mA – open-path beam blocked or optics need cleaning.'],
    gap: ['No code in the guide table', 'The guide table gives no meaning for this range – check the detector manual.'],
    zero: ['4 mA – zero', 'No gas / no fire. Gas detector example: 4 mA = 0 % LEL.'],
    mv: ['4–20 mA – measured value', 'Gas detector example: 0–100 % LEL across 4–20 mA, so 12 mA = 50 % LEL.'],
    ov: ['Over-range / fault', 'Above about 20.5–21 mA.'] } }); };
  const NF4 = () => { const D = ETO.D; const dev = (x, y) => D.hs('dev', `<circle class="sym" cx="${x}" cy="${y}" r="12"/>`);
const iso = (x, y) => D.hs('sci', `<rect class="sym" x="${x - 11}" y="${y - 8}" width="22" height="16" rx="3"/>`);
const red = (x, y) => `<rect x="${x - 13}" y="${y - 10}" width="26" height="20" rx="4" fill="none" stroke="#dc2626" stroke-width="3"/>`;
const X = (x, y) => `<path d="M${x - 8} ${y - 8}l16 16M${x + 8} ${y - 8}l-16 16" stroke="#dc2626" stroke-width="3.2" stroke-linecap="round"/>`;
const cd = x => D.w(`${x},160 ${x},173`) + D.hs('cdet', `<circle class="sym" cx="${x}" cy="185" r="12"/>`) + D.w(`${x},197 ${x},210`) + D.dot(x, 160) + D.dot(x, 210);
return ETO.fig({ id: 'flp', title: 'Fire detection wiring – addressable loop and conventional zone (typical)', w: 860, h: 372, minw: 680,
  svg: D.t(20, 30, 'ADDRESSABLE LOOP (CLASS A)', 'zn', 'start') + D.t(460, 30, 'CONVENTIONAL ZONE', 'zn', 'start') +
    D.box(20, 150, 100, 70, 'Fire panel', 'loop card', 'fp1') +
    D.w('120,165 150,165 150,60 400,60 400,300 150,300 150,205 120,205') +
    `<g data-v="sc0">` + D.w('241,60 329,60', '', 'fp thick') + `</g>` +
    dev(190, 60) + iso(230, 60) + dev(285, 60) + iso(340, 60) + dev(375, 60) + dev(330, 300) + iso(275, 300) + dev(220, 300) +
    D.t(220, 340, 'device', 'bs') + D.t(275, 340, 'isolator', 'bs') +
    D.box(460, 140, 100, 90, 'Panel', 'zone input', 'fp2') + D.w('560,160 810,160') + D.w('560,210 810,210') + D.t(574, 152, '+', 'lb') + D.t(574, 228, '−', 'lb') +
    cd(620) + cd(690) + cd(760) + D.t(690, 236, 'detectors in parallel', 'bs') +
    D.w('810,160 810,170') + D.res(810, 170, 200, 'eol', 'EOL') + D.w('810,200 810,210') +
    `<g data-v="n">` + D.pa('160,40 390,40', 'c1') + D.t(210, 362, 'devices polled; return end monitored', 'lb') + `</g>` +
    `<g data-v="br">` + X(318, 60) + D.pa('160,40 300,40', 'c1') + D.pa('160,320 412,320 412,40 336,40', 'c1') + D.t(210, 362, 'break: fed from both ends – no device lost', 'warn') + `</g>` +
    `<g data-v="sc">` + `<path d="M300 34l10 10-8 4 14 12" stroke="#dc2626" stroke-width="3" fill="none"/>` + red(230, 60) + red(340, 60) + `<circle cx="285" cy="60" r="15" fill="none" stroke="#dc2626" stroke-width="3"/>` + D.t(210, 362, 'short: isolators open – only this section lost', 'warn') + `</g>` +
    `<g data-v="ca">` + `<circle cx="690" cy="185" r="16" fill="none" stroke="#dc2626" stroke-width="3"/>` + D.t(650, 290, 'detector operates → current ↑ → ALARM', 'warn') + `</g>` +
    `<g data-v="co">` + X(740, 160) + D.t(650, 290, 'open circuit → no EOL current → FAULT', 'warn') + `</g>`,
  steps: [
    { t: 'Addressable loop – normal', d: 'Every device has an address. The loop runs out and back (Class A): the panel polls the devices and monitors the return end.', show: ['n'] },
    { t: 'Cable break', d: 'The panel feeds the loop from both ends – every device still works; a fault is raised.', show: ['br'] },
    { t: 'Short circuit', d: 'The short-circuit isolators on each side of the short open, so a single fault loses only the small section between them.', show: ['sc0', 'sc'] },
    { t: 'Conventional zone – alarm', d: 'Detectors are in parallel with an end-of-line (EOL) resistor; the panel monitors the line current. A detector in alarm draws a high current → alarm (short / high current = alarm or fault, panel-dependent).', show: ['ca'] },
    { t: 'Conventional zone – open circuit', d: 'The EOL current is lost → fault. Detectors beyond the break cannot raise an alarm until it is repaired.', show: ['co'] }],
  keys: {
    fp1: ['Fire panel – loop card', 'Addressable loop controller; both loop ends are terminated at the panel.'],
    dev: ['Addressable device', 'Detector, call point or module – each with its own address.'],
    sci: ['Short-circuit isolator', 'Opens on a short so only the section between two isolators is lost.'],
    fp2: ['Conventional zone input', 'Monitors the line current: open circuit = fault, short / high current = alarm or fault.'],
    cdet: ['Conventional detector', 'Connected in parallel across the zone pair.'],
    eol: ['End-of-line resistor', 'Lets the panel see a healthy line; must be at the last device.'] } }); };
  const NF5 = () => { const D = ETO.D; const gd = (x, y, k) => D.hs(k, `<circle class="sym" cx="${x}" cy="${y}" r="14"/>` + D.t(x, y + 4, 'GD', 'bs'));
return ETO.fig({ id: 'fgp', title: 'Gas detector placement – light gas high, heavy gas low (typical)', w: 860, h: 350, minw: 680,
  svg: D.hs('mod', `<rect x="40" y="40" width="520" height="290" rx="6" fill="var(--card)" stroke="var(--ink-2)" stroke-width="2"/>`) + D.t(54, 62, 'ENCLOSED MODULE', 'zn', 'start') +
    `<ellipse cx="300" cy="78" rx="150" ry="24" fill="color-mix(in srgb,#f59e0b 24%,transparent)" stroke="#d97706" stroke-dasharray="4 3"/>` +
    `<ellipse cx="300" cy="314" rx="170" ry="14" fill="color-mix(in srgb,#f59e0b 30%,transparent)" stroke="#d97706" stroke-dasharray="4 3"/>` +
    D.w('140,200 460,200', '', 'thick') + D.hs('lk', `<rect class="hit" x="284" y="184" width="32" height="32"/><path class="w" d="M296 188v24M304 188v24"/>`) + D.t(320, 232, 'leak source', 'bs', 'start') +
    D.pa('288,186 288,108', 'c2') + D.t(170, 120, 'light gas rises', 'lb') + D.t(170, 136, 'methane, hydrogen', 'bs') +
    D.pa('312,214 312,298', 'c2') + D.t(430, 262, 'heavy gas sinks', 'lb') + D.t(430, 278, 'propane, H₂S, condensate vapour', 'bs') +
    D.w('440,40 440,60') + gd(440, 74, 'hi') + D.t(440, 110, 'detector high', 'bs') +
    D.w('150,326 150,330') + gd(150, 312, 'lo') + D.t(150, 288, 'detector low', 'bs') +
    `<path class="w" d="M562 72H760M562 108H760"/>` + D.pa('840,90 706,90', 'c3') + D.pa('674,90 566,90', 'c3') + gd(690, 90, 'ai') +
    D.t(842, 66, 'outside air', 'bs', 'end') + D.t(660, 60, 'HVAC air inlet', 'lb') + D.t(700, 132, 'gas here → fans stop, dampers close', 'bs') +
    D.hs('ds', `<rect class="hit" x="596" y="190" width="250" height="90"/>` + D.t(606, 210, 'Placement follows the', 'lb', 'start') + D.t(606, 228, 'gas-detection layout /', 'bs', 'start') + D.t(606, 246, 'dispersion study: leak sources,', 'bs', 'start') + D.t(606, 264, 'air inlets, enclosed modules.', 'bs', 'start')),
  keys: {
    mod: ['Enclosed module', 'Detectors are placed by the gas-detection layout / dispersion study, not by general rules.'],
    lk: ['Leak source', 'Flanges, valves, seals – detectors are located around likely leak sources.'],
    hi: ['Detector high', 'For light gases that rise: methane, hydrogen. Keep it accessible for calibration (remote calibration adapters where access is difficult).'],
    lo: ['Detector low', 'For heavy gases that sink: propane, H₂S, condensate vapour. Fit weather / splash guards.'],
    ai: ['HVAC air inlet detector', 'Gas at an air inlet trips fans and closes fire / gas-tight dampers (typical inlet alarms are lower than area alarms – see the set-point table).'],
    ds: ['Dispersion study', 'Locate detectors according to the gas-detection layout: leak sources, air inlets, enclosed modules, boundaries.'] } }); };
  const S = [
    ['overview', '🔥', 'System overview & architecture', () =>
      `<p>The <b>Fire &amp; Gas (F&amp;G) system</b> detects fire and hydrocarbon / toxic gas releases on an offshore unit and automatically starts protective actions – alarms, shutdowns, ventilation changes and fire-fighting – before an incident can escalate. It is a <b>safety system</b>, normally separated from the process control (PCS / IAS) and working together with the Emergency Shutdown (ESD) system.</p>` +
      H('Main building blocks') + TB(['Part', 'Function', 'Examples'], [
        ['Field detectors', 'Sense fire, heat, smoke, flammable gas, toxic gas, O₂ deficiency', 'Flame (IR3 / UV-IR), smoke, heat, point & open-path gas, H₂S, ultrasonic'],
        ['Manual call points (MAC / MCP)', 'Person raises a fire alarm', 'Break-glass / push-button, Ex-certified outdoors'],
        ['F&G logic solver', 'Reads inputs, applies voting and Cause & Effect, drives outputs; SIL-rated, often redundant', 'Safety PLC / SIS controller (dual / triple redundant CPUs and I/O)'],
        ['Fire alarm panel', 'Addressable fire-detection loops in accommodation & technical rooms', 'EN 54 / approved panel interfaced to the F&G logic'],
        ['Operator interface', 'Mimic / matrix, alarm list, inhibit & override handling', 'F&G HMI in CCR, repeater on bridge / ECR'],
        ['Outputs / final elements', 'Protective actions', 'PA/GA alarm, beacons & sounders, ESD trips, HVAC dampers & fans, deluge valves, fire-pump start, gaseous release, ignition-source isolation'],
        ['Power supply', 'Uninterruptible supply from main + emergency source', 'Dual UPS / 24 V DC with battery back-up']]) +
      NF1() + H('Key standards & rules') + L([
        '<b>IMO MODU Code</b> (fire safety, gas detection, ventilation) and <b>SOLAS II-2 / FSS Code</b> (fire detection & alarm systems).',
        '<b>IEC 61508 / IEC 61511</b> – functional safety, SIL of F&amp;G functions, proof testing.',
        '<b>ISO 13702</b> – control and mitigation of fires and explosions on offshore installations; <b>NORSOK S-001</b> (Norway) technical safety.',
        '<b>IEC 60079-29-1 / -29-2</b> – flammable gas detector performance and selection, installation, use and maintenance; <b>IEC 60079-14 / -17</b> for Ex installation and inspection.',
        '<b>EN 54</b> – fire detection components and panels; <b>API RP 14C</b> / ISO 10418 – safety analysis of process systems.',
        'Class society rules (DNV, ABS, BV, LR…) and the field operator’s own technical requirements.']) + NOTE
    ],
    ['iface', '🔗', 'Interfaces the ETO must understand', () =>
      `<p>The F&amp;G system does not act alone – its value is in the actions it triggers in other systems. Knowing each interface tells you what will happen on board when a detector goes into alarm, and what to isolate before testing.</p>` + L([
        '<b>ESD system</b> – confirmed gas or fire initiates the defined ESD level (e.g. process shutdown, ESD of the area, abandon-platform level).',
        '<b>HVAC</b> – gas at an air inlet trips fans and closes fire / gas-tight dampers; fire in a room closes its dampers.',
        '<b>Electrical / PMS</b> – <b>ignition-source control</b>: confirmed gas trips non-Ex / non-essential electrical equipment in the affected area (and sometimes the whole unit), leaving only equipment certified for operation during a gas emergency.',
        '<b>Fire-water</b> – fire pumps start, deluge / water-mist valves open in the affected fire area.',
        '<b>PA/GA &amp; beacons</b> – general alarm, muster, abandon signals.',
        '<b>DP / marine systems</b> – on mobile units, gas detection at engine-room air intakes and around generators matters for position keeping (generator shutdowns).']) + NOTE
    ],
    ['fire', '🚨', 'Fire detection devices', () =>
      TB(['Detector', 'Principle', 'Where used', 'Watch-outs'], [
        ['Optical smoke', 'Light scattering in a chamber', 'Accommodation, control rooms, switchboard & instrument rooms', 'Dust, steam, cooking fumes, insects; chamber contamination → drift'],
        ['Ionisation smoke', 'Ionised chamber current change', 'Old installations only (being phased out)', 'Radioactive source – special disposal'],
        ['Heat – fixed temperature', 'Operates at a set temperature (e.g. 57 / 78 °C classes)', 'Galleys, laundries, engine rooms, dirty / steamy areas', 'Slow response; set temperature must suit ambient'],
        ['Heat – rate-of-rise', 'Operates on fast temperature rise', 'Machinery spaces', 'False alarms from hot-air blasts, doors to hot areas'],
        ['Flame – UV', 'Detects UV radiation of flames', 'Indoor process areas, turbine hoods', 'Welding arcs, lightning, X-ray; blinded by smoke / oil film'],
        ['Flame – UV/IR', 'Both UV and IR must see the fire', 'Process areas', 'Reduced false alarms; keep both windows clean'],
        ['Flame – multi-IR (IR3)', 'Several IR bands, CO₂ emission signature', 'Open process decks, wellhead, flare-exposed areas', 'Best for hydrocarbon fires and long range; sun / hot surfaces handled by algorithm'],
        ['Linear heat cable', 'Cable shorts / changes at set temperature', 'Cable trays, conveyors, tank tops', 'Mechanical damage gives false alarm; replace the activated section'],
        ['Fusible plug / pneumatic loop', 'Plug melts → loss of air pressure', 'Wellhead, process modules (often trips deluge directly)', 'Air leaks give alarm; check pressure switches'],
        ['Aspirating smoke (ASD)', 'Air sampled through pipes to a very sensitive detector', 'Server, telecom and switchgear rooms, under-floor voids', 'Blocked holes / filters → flow fault'],
        ['Manual call point', 'Break-glass / push-button', 'Escape routes, exits, muster areas', 'Test with key; Ex-certified type in hazardous areas']]) +
      H('Wiring & loops') + L([
        '<b>Addressable loops</b> (fire panel): every device has an address; loop runs out and back (Class A) with <b>short-circuit isolators</b> so a single fault loses only a small section.',
        '<b>Conventional zones</b>: detectors in parallel with an <b>end-of-line (EOL) resistor</b>; the panel monitors line current – open circuit = fault, short / high current = alarm or fault.',
        '<b>4–20 mA field detectors</b> (flame and gas) wired to the F&amp;G logic analogue inputs; currents below 4 mA indicate fault, inhibit or test (vendor-specific code).',
        'In hazardous areas devices are <b>Ex d / Ex e / Ex i</b> certified; IS loops use barriers or isolators – never add uncertified devices to an IS loop.']) + NF4() + NOTE
    ],
    ['gas', '💨', 'Gas detection devices', () =>
      TB(['Detector', 'Measures', 'Principle', 'Strengths', 'Limitations'], [
        ['Catalytic bead (pellistor)', '0–100 % LEL flammable gas', 'Gas burns on a heated bead → resistance change', 'Detects H₂ and most flammables; low cost', 'Needs oxygen; poisoned by silicones, lead, H₂S; drift → frequent calibration'],
        ['Infrared point', '0–100 % LEL hydrocarbons', 'IR absorption at hydrocarbon wavelengths', 'No O₂ needed, fail-safe, cannot be poisoned, low drift', 'Does NOT detect hydrogen; optics fouled by dirt / water'],
        ['Open-path IR (line of sight)', '0–5 LEL·m along a beam', 'IR beam between transmitter and receiver (up to ≈ 100–200 m)', 'Covers large open areas and boundaries', 'Beam blocked by fog, heavy rain, scaffolding, cranes; needs good alignment and rigid mounting'],
        ['Electrochemical toxic', 'H₂S, CO, etc. (ppm)', 'Electrochemical cell', 'Accurate at low ppm', 'Limited life (≈ 2–3 years); dries out in heat; cross-sensitivity'],
        ['Metal-oxide (MOS) H₂S', 'H₂S ppm', 'Semiconductor resistance change', 'Robust in hot climates', 'Can sleep after long gas-free periods; humidity effects'],
        ['Oxygen', '0–25 % vol O₂', 'Electrochemical cell', 'Detects inert-gas leaks (N₂, CO₂)', 'Limited cell life'],
        ['Ultrasonic leak', 'Sound pressure (dB) of high-pressure leaks', 'Microphone picks up ultrasound from escaping gas', 'Detects leak independent of wind / gas dilution', 'Background noise must be mapped; does not measure concentration']]) +
      H('Typical alarm set-points (confirm in C&E)') + TB(['Gas / detector', 'Low alarm', 'High alarm'], [
        ['Point hydrocarbon (IR / catalytic)', '20 % LEL', '40–60 % LEL'],
        ['Open-path hydrocarbon', '1 LEL·m', '2–3 LEL·m'],
        ['HVAC air-inlet hydrocarbon', '10 % LEL', '20–30 % LEL (trip ventilation)'],
        ['Hydrogen (battery rooms)', '10–20 % LEL', '25–40 % LEL'],
        ['H₂S', '5 ppm', '10–15 ppm'],
        ['Oxygen deficiency', '19.5 % vol', '≈ 18 % vol'],
        ['Ultrasonic', '≈ 6 dB above background', 'Time-delayed confirmation']]) +
      H('Placement basics') + L([
        'Light gases (methane, hydrogen) rise – detectors high; heavy gases (propane, H₂S, condensate vapour) sink – detectors low.',
        'Locate according to the <b>gas-detection layout</b> / dispersion study: leak sources, air inlets, enclosed modules, boundaries.',
        'Fit weather / splash guards and keep sensors accessible for calibration (remote calibration adapters where access is difficult).']) + NF5() + NOTE
    ],
    ['logic', '🧮', 'Voting, Cause & Effect, inhibits', () =>
      H('Voting') + L([
        '<b>1ooN</b> (any one detector) – raises an alarm and usually low-level actions (alarm, start of fans, beacons).',
        '<b>2ooN</b> (two detectors in the same area) – <b>confirmed</b> fire / gas → executive actions: ESD, ignition-source isolation, deluge, gaseous release.',
        'Detector <b>faults</b> may count as a vote (degraded voting) so a failed detector does not leave the area unprotected – know how your system treats faults and inhibits.',
        'Different detector types are often combined (e.g. one flame + one heat detector) to reduce false trips.']) +
      NF2() + H('Cause & Effect (C&E) chart') + L([
        'A matrix: rows = causes (detectors, call points, groups), columns = effects (alarms, ESD, HVAC, deluge, PA/GA). Every crossing shows the action and voting.',
        'It is the master document for testing – every function test is signed off against the C&E.',
        'Changes to the C&E are <b>Management of Change</b> items – never modify logic without approved MoC and re-testing.']) +
      H('Inhibits, overrides & bypasses') + L([
        '<b>Inhibit</b> = the detector signal is ignored (for maintenance, calibration, faulty device). <b>Override</b> = an output / action is blocked.',
        'Always under a <b>permit</b> with risk assessment, control-room approval, time limit, compensating measures (portable detectors, fire watch) and an entry in the inhibit / override register.',
        'Remove every inhibit after the job and confirm on the HMI that the device is healthy and active.',
        'Long-standing inhibits are a major audit finding – review them every shift.']) +
      H('Typical 4–20 mA status codes (vendor-specific)') + TB(['Current', 'Typical meaning'], [
        ['0 mA', 'Loop open / power lost'], ['< 1–2 mA', 'Detector fault'], ['≈ 1.5–2 mA', 'Inhibit / calibration mode'], ['≈ 2–3 mA', 'Beam block (open-path) or dirty optics warning'], ['4 mA', 'Zero (no gas / no fire)'], ['4–20 mA', 'Measured value (e.g. 0–100 % LEL)'], ['> 20.5–21 mA', 'Over-range / fault']]) + NF3() + NOTE
    ],
    ['outputs', '🚿', 'Protective actions & suppression', () =>
      TB(['System', 'How it is released', 'ETO points'], [
        ['Deluge (open nozzles)', 'Deluge valve opened by solenoid / pilot (or fusible-plug pneumatic loop)', 'Solenoid coil and line monitoring; manual release stations; test with release blocked where design allows'],
        ['Water mist', 'Section valves + pump unit', 'Pump control panel, pressure switches, section valve position feedback'],
        ['Fire pumps', 'Automatic start on fire / pressure drop', 'Start circuits, diesel-pump batteries & charger, controller in auto'],
        ['Foam', 'Foam pumps / proportioners with water systems (helideck, process)', 'Valve actuators, low-level alarms of foam tanks'],
        ['CO₂ total flooding', 'Manual release after evacuation; pre-discharge alarm + delay', 'LOCK-OUT valve / system isolated before entry for maintenance; ventilation & door interlocks; release alarms'],
        ['Clean agents (FM-200, Novec 1230, inert gas)', 'Automatic or manual release in switch / control rooms', 'Hold / abort switches, door contacts, cylinder pressure / weight monitoring'],
        ['HVAC dampers & fans', 'Close / stop on gas at inlet or fire in room', 'Damper end-switch feedback, fail-safe direction'],
        ['Ignition-source control', 'Trips non-essential electrical equipment', 'Know which consumers are tripped at each level and which remain for emergency use'],
        ['PA/GA & beacons', 'Alarm tones and coloured beacons (colours per installation)', 'Amplifier redundancy, loudspeaker line monitoring, beacon lamp checks']]) +
      L(['Outputs are normally <b>energise-to-act</b> (deluge, release) or <b>de-energise-to-trip</b> (ESD) – check which, because it decides how wire breaks are handled and monitored.',
        'Line monitoring of solenoids, sounders and beacons uses small test currents or EOL devices – an open line shows as a fault.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'Read the <b>F&amp;G layout drawings</b>, <b>C&amp;E charts</b>, loop diagrams and the Safety Requirement Specification; know the fire areas and gas zones of the installation.',
        'Know the logic solver architecture: redundant CPUs, I/O cards, power supplies, communications to ESD / PCS / fire panel, and what happens on single failures.',
        'Know the <b>inhibit / override procedure</b> and permit-to-work rules – the F&amp;G system must never be left blind without compensating measures.',
        'Understand detector technologies and their limitations (catalytic poisoning, IR blind to H₂, open-path beam blocks, electrochemical life).',
        'Calibrate with <b>certified calibration gas</b> of the right type and concentration (or the maker’s cross-calibration factor), correct regulator flow and adapter.',
        'Maintain <b>Ex integrity</b>: certified spares, correct glands, gaps, IS barriers; follow IEC 60079-17 inspection.',
        'Know the <b>SIL functions</b> and their <b>proof-test intervals</b>; records of proof tests are part of the safety case.',
        'Power: check UPS / battery autonomy, chargers and earth-fault monitoring of the 24 V DC system.',
        'Keep spare detectors, sensors, calibration gas (within expiry) and a test kit (smoke aerosol, heat gun, flame simulator, magnet / IR tool).',
        'Record everything: calibration certificates, as-found / as-left values, faults, inhibits, test sheets – auditors and class check them.',
        'Software / configuration changes only through <b>MoC</b> with backup, version control and re-testing of the affected functions.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & testing', () =>
      TB(['Interval (typical)', 'Task'], [
        ['Every shift / daily', 'Check F&G HMI for alarms, faults, inhibits & overrides; panel lamp test; UPS status'],
        ['Weekly', 'Test a share of manual call points & sounders in rotation; check deluge / fire-pump panels in AUTO; visual check of detectors in exposed areas'],
        ['Monthly', 'Bump-test gas detectors (gas reaches alarm, signal reaches logic); clean IR / flame windows; open-path signal-strength check'],
        ['3-monthly', 'Functional test of smoke / heat / flame detectors with aerosol, heat tool, flame simulator; check beam-block and fault annunciation'],
        ['6-monthly', 'Calibration of gas detectors (zero & span) – catalytic more often if drift seen; toxic sensors check; ultrasonic detector self-test / verification'],
        ['Yearly', 'Full C&E function test per area (inputs → logic → outputs incl. ESD, HVAC, deluge, PA/GA); UPS battery discharge test; Ex inspection sample'],
        ['Per SIL proof-test interval', 'Documented proof test of each SIF, end-to-end, as specified in the SRS'],
        ['2–3 years / on failure', 'Replace electrochemical and catalytic sensors; replace detectors at end of maker life']]) + NOTE
    ],
    ['cal', '🧪', 'Gas detector calibration steps', () =>
      L([
        'Obtain permit; inform control room; <b>inhibit</b> the detector (and its executive actions).',
        'Check calibration-gas cylinder: correct gas, concentration, certificate and expiry date.',
        'Apply <b>zero gas</b> (clean air / N₂ for O₂-independent sensors) and set zero.',
        'Apply <b>span gas</b> at the maker’s flow rate through the correct adapter; wait for a stable reading; adjust span.',
        'Record as-found and as-left values; investigate large drift (poisoning, contamination).',
        'Allow reading to return to zero, confirm the 4–20 mA at the logic solver and HMI.',
        'Remove the inhibit, confirm healthy status, close the permit.']) + NOTE
    ],
    ['firetest', '🔦', 'Fire detector test steps', () =>
      L([
        'Inhibit the zone / outputs as per procedure (avoid deluge or gaseous release!).',
        'Smoke: approved test aerosol through a test cup. Heat: heat tool, never an open flame. Flame: maker’s flame simulator at stated distance.',
        'Confirm the alarm at the panel / HMI and the correct address / tag; reset and restore.',
        'For gaseous-extinguishing areas, the release circuit must be isolated (lock-out) before testing detectors.']) + NOTE
    ],
    ['trouble', '🧰', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely causes', 'Checks / actions'], [
        ['Gas detector in fault (< 4 mA)', 'Power loss, cable damage, water ingress, sensor failure, open-path beam block', 'Measure supply at the head (typ. 18–32 V DC), loop current, junction-box condition; read detector diagnostics'],
        ['Reading drifts / negative', 'Contamination, temperature, sensor ageing, wrong zero', 'Clean optics, re-zero in clean air, calibrate; replace sensor if span not reachable'],
        ['Catalytic detector reads low on span gas', 'Poisoning (silicone, H₂S, lead) or inhibition', 'Replace sensor; find the poison source (sprays, sealants)'],
        ['Open-path frequent beam block', 'Misalignment from vibration, fog / rain, scaffolding, dirty lenses', 'Re-align with tool, clean lenses, check mounting rigidity, review obstruction'],
        ['Spurious flame alarm', 'Welding / grinding, sun reflections, flare radiation, hot exhaust, lightning', 'Check for hot work without inhibit; review field of view; adjust sensitivity per maker'],
        ['Spurious smoke alarm', 'Dust, steam, cooking, painting, exhaust fumes', 'Clean / replace detector; consider heat detector for the area'],
        ['H₂S detector slow / no response', 'Cell dried out (hot climate), expired cell, blocked filter', 'Bump test; replace cell / filter; use detector suited to climate'],
        ['Addressable loop fault', 'Open / short in the loop, isolator operated, duplicated address', 'Panel loop diagnostics, locate isolator in open state, insulation test with devices disconnected'],
        ['Earth fault on 24 V DC', 'Wet junction box, damaged cable, failed device', 'Earth-fault monitor reading; split the system section by section'],
        ['Output (solenoid, sounder) line fault', 'Open circuit, missing EOL, failed coil', 'Measure line resistance with outputs isolated; check EOL value'],
        ['Logic solver card / CPU fault', 'Hardware failure, power supply, communication', 'Check redundancy is still healthy; replace card hot-swap only per maker procedure; record']]) +
      H('Safe troubleshooting rules') + L([
        'Inform the control room and work under permit – any wire you touch can trigger ESD, deluge or general alarm.',
        'Inhibit inputs and override outputs as required; arrange compensating measures (portable gas monitors, fire watch).',
        'Use only Ex-approved test equipment in hazardous areas or obtain a hot-work / gas-free permit.',
        'Never short or disconnect an output line to “stop an alarm” – find the cause.',
        'After repair: test the device end-to-end, remove inhibits, confirm healthy on HMI and record the work.']) + NOTE
    ]
  ];
  ETO.page({
    title: 'Fire & Gas Systems – Offshore (Guide)', icon: '🧯', accent: '#dc2626',
    subtitle: 'Offshore Fire & Gas systems – detectors, logic and voting, protective actions, what the ETO should know, maintenance, calibration and troubleshooting.',
    refs: ['IMO MODU Code', 'IEC 61511', 'ISO 13702', 'IEC 60079-29', 'EN 54'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
