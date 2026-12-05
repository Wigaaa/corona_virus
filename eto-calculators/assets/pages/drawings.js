(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const OL = arr => `<ol class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ol>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const X = (u, t) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}&nbsp;↗</a>`;
  const NOTE = '<p>General guidance. Symbols, letter codes and numbering differ between makers, shipyards and drawing ages – the legend sheet and notes of your vessel’s own drawing set always govern.</p>';

  // ---------- contact symbols (IEC style, vertical) ----------
  // NO (make) contact at rest: blade leans away from the upper terminal
  const noR = (x, m, p = '') => `<path class="w" ${p ? `data-p="${p}"` : ''} d="M${x} ${m + 10}L${x - 13} ${m - 12}"/>`;
  // NC (break) contact at rest: tab on the upper terminal, blade reaches across it
  const ncR = (x, m, pt = '', pb = '') => `<path class="w" ${pt ? `data-p="${pt}"` : ''} d="M${x} ${m - 10}h-15"/><path class="w" ${pb ? `data-p="${pb}"` : ''} d="M${x} ${m + 10}L${x - 17} ${m - 13}"/>`;
  const closed = (x, m, p = '') => `<path class="w" ${p ? `data-p="${p}"` : ''} d="M${x} ${m + 10}V${m - 10}"/>`;
  const opened = (x, m) => `<path class="w" d="M${x} ${m + 10}L${x + 14} ${m - 10}"/>`;
  const push = (x, m) => `<path class="w" stroke-dasharray="3 3" d="M${x - 8} ${m}H${x - 28}"/><path class="w" d="M${x - 24} ${m - 8}h-6v16h6"/>`;
  const term = (x, y1, m, y2, pt = '', pb = '') => `<polyline class="w" ${pt ? `data-p="${pt}"` : ''} points="${x},${y1} ${x},${m - 10}"/><polyline class="w" ${pb ? `data-p="${pb}"` : ''} points="${x},${m + 10} ${x},${y2}"/>`;

  // ---------- Figure 1: symbol chart ----------
  const F1 = () => { const D = ETO.D, cw = 170, ch = 122;
    const cells = [
      ['cb', 'Circuit breaker', '-Q', (x, y) => D.brk(x, y - 30, y + 30, 'cb', '', '', true)],
      ['fu', 'Fuse', '-F', (x, y) => D.hs('fu', `<polyline class="w" points="${x},${y - 30} ${x},${y + 30}"/><rect class="sym" x="${x - 7}" y="${y - 16}" width="14" height="32" rx="2"/><line class="w" x1="${x}" y1="${y - 16}" x2="${x}" y2="${y + 16}"/>`)],
      ['no', 'NO contact (make)', 'contact of -K / -Q', (x, y) => D.hs('no', `<rect class="hit" x="${x - 20}" y="${y - 30}" width="40" height="60"/>` + term(x, y - 30, y, y + 30) + noR(x, y))],
      ['nc', 'NC contact (break)', 'contact of -K / -Q', (x, y) => D.hs('nc', `<rect class="hit" x="${x - 20}" y="${y - 30}" width="40" height="60"/>` + term(x, y - 30, y, y + 30) + ncR(x, y))],
      ['pb', 'Push-button, NO', '-S', (x, y) => D.hs('pb', `<rect class="hit" x="${x - 34}" y="${y - 30}" width="54" height="60"/>` + term(x, y - 30, y, y + 30) + noR(x, y) + push(x - 2, y))],
      ['co', 'Coil – contactor / relay', '-Q (contactor) · -K (relay)', (x, y) => D.hs('co', `<polyline class="w" points="${x},${y - 30} ${x},${y - 12}"/><rect class="sym" x="${x - 16}" y="${y - 12}" width="32" height="24" rx="2"/><polyline class="w" points="${x},${y + 12} ${x},${y + 30}"/>`)],
      ['ol', 'Overload relay (thermal)', '-F · contact 95-96', (x, y) => D.hs('ol', `<polyline class="w" points="${x},${y - 30} ${x},${y - 14}"/><rect class="sym" x="${x - 14}" y="${y - 14}" width="28" height="28" rx="2"/><path class="w" d="M${x} ${y - 14}v6h-6v8h6v14"/>`)],
      ['tr', 'Transformer', '-T', (x, y) => `<polyline class="w" points="${x},${y - 34} ${x},${y - 20}"/><polyline class="w" points="${x},${y + 20} ${x},${y + 34}"/>` + D.tx(x, y, '', 'tr')],
      ['mo', 'Motor, 3-phase', '-M', (x, y) => `<polyline class="w" points="${x},${y - 34} ${x},${y - 16}"/>` + D.mot(x, y, '', 'mo')],
      ['ge', 'Generator', '-G', (x, y) => `<polyline class="w" points="${x},${y - 34} ${x},${y - 19}"/>` + D.gen(x, y, '', 'ge')],
      ['pe', 'Protective earth', 'PE', (x, y) => D.hs('pe', `<rect class="hit" x="${x - 14}" y="${y - 30}" width="28" height="52"/><polyline class="w" points="${x},${y - 30} ${x},${y}"/>` + D.earth(x, y))],
      ['la', 'Signal lamp', '-P', (x, y) => D.hs('la', `<polyline class="w" points="${x},${y - 30} ${x},${y - 12}"/><circle class="sym" cx="${x}" cy="${y}" r="12"/><path class="w" d="M${x - 8} ${y - 8}l16 16M${x + 8} ${y - 8}l-16 16"/><polyline class="w" points="${x},${y + 12} ${x},${y + 30}"/>`)]];
    let s = '';
    cells.forEach(([k, n, c, f], i) => { const x0 = (i % 4) * cw, y0 = Math.floor(i / 4) * ch, cx = x0 + cw / 2, cy = y0 + 48;
      s += `<rect x="${x0 + 4}" y="${y0 + 4}" width="${cw - 8}" height="${ch - 8}" rx="10" fill="none" stroke="var(--line)"/>` + f(cx, cy) + D.t(cx, y0 + 98, n, 'lb') + D.t(cx, y0 + 113, c, 'bs'); });
    return ETO.fig({ id: 'dws', title: 'Common IEC-style symbols on ship drawings (simplified)', w: cw * 4, h: ch * 3, minw: 560, svg: s,
      keys: {
        cb: ['Circuit breaker', 'A switch with an “×” at the fixed contact, drawn open (rest state) on schematics; single-line diagrams often draw it simply in the line. Reference designation class Q (controlling the flow of energy).'],
        fu: ['Fuse', 'A rectangle with the conductor running through it. Class F (protecting).'],
        no: ['NO contact (make)', 'Normally open: open in the de-energised / unoperated state shown on the drawing; it closes when its coil is energised or the device is operated.'],
        nc: ['NC contact (break)', 'Normally closed: closed in the state shown; it opens when operated. The small tab on the fixed contact marks a break contact.'],
        pb: ['Push-button (NO)', 'A contact with a dashed actuator line to a push head. Class S (human interaction). A Stop button is usually an NC contact.'],
        co: ['Coil', 'The operating coil of a contactor (part of -Q) or a relay (-K). Its contacts are drawn elsewhere – often on other sheets – with the same reference designation.'],
        ol: ['Overload relay', 'Thermal or electronic overload. Its NC contact 95-96 is wired in series with the contactor coil and opens on overload.'],
        tr: ['Transformer', 'Two overlapping circles (single-line style). Class T (transforming).'],
        mo: ['Motor', 'Circle with M; “M 3~” for a three-phase motor. Class M (driving / movement).'],
        ge: ['Generator', 'Circle with G and a sine wave. Class G (generating a flow of energy).'],
        pe: ['Protective earth', 'Connection to the protective earth / hull. Terminal marked PE.'],
        la: ['Signal lamp', 'Circle with a cross. Class P (presenting information) – lamps, meters, displays.'] } }); };

  // ---------- Figure 2: single-line diagram ----------
  const F2 = () => { const D = ETO.D, by = 110;
    const s = D.t(40, by - 16, 'Main switchboard 440 V AC – bus A', 'lb', 'start') + D.t(720, by - 16, 'bus B', 'lb', 'end') +
      D.bush(40, 350, by, 'bus') + D.hbrk(350, 420, by, 'bt') + D.bush(420, 720, by, 'bus') + D.dot(350, by) + D.dot(420, by) +
      D.dot(110, by) + D.brk(110, by, 236, 'gcb') + D.w(`110,236 110,281`) + D.hs('ct', `<circle class="sym" cx="110" cy="258" r="7"/>`) + D.t(124, 262, 'CT', 'bs', 'start') + D.gen(110, 300, 'G1', 'gen') +
      D.dot(240, by) + D.brk(240, by, 236, 'gcb') + D.w(`240,236 240,281`) + D.gen(240, 300, 'G2', 'gen') +
      D.dot(320, by) + D.brk(320, by, 190, 'shb') + D.w('320,190 320,206') + D.box(270, 206, 100, 44, 'Shore', 'connection box', 'sh') +
      D.dot(480, by) + D.brk(480, by, 186, 'fdr') + D.w('480,186 480,210') + D.tx(480, 230, '440/230 V', 'tx') + D.w('480,250 480,276') + D.box(430, 276, 100, 40, 'Lighting DB', '230 V', 'db') +
      D.dot(600, by) + D.brk(600, by, 186, 'fdr') + D.w('600,186 600,264') + D.mot(600, 280, 'Pump motor', 'mot') +
      D.dot(690, by) + D.brk(690, by, 186, 'ic') + D.w('690,186 690,206') + D.box(640, 206, 100, 44, 'To ESB', 'interconnector', 'esb');
    return ETO.fig({ id: 'dsl', title: 'Single-line diagram – what you read from it (simplified example)', w: 760, h: 350, minw: 620, svg: s,
      keys: {
        bus: ['Busbar', 'One line stands for all three phases. Read the voltage, frequency and, on the real drawing, the busbar rating and short-circuit rating.'],
        bt: ['Bus-tie breaker', 'Splits the switchboard into two sections – important for redundancy and for isolating one side.'],
        gcb: ['Generator breaker', 'The real drawing gives the breaker type, frame and rated current, and the protection functions (often as IEEE C37.2 device numbers such as 52, 51, 32).'],
        ct: ['Current transformer (CT)', 'Feeds the protection relay and meters. The ratio is written next to it on the real drawing.'],
        gen: ['Generator', 'The real drawing gives kVA / kW, voltage, power factor and the earthing arrangement.'],
        sh: ['Shore connection', 'Interlocked with the generator breakers on most ships – check the interlock notes on the drawing.'],
        fdr: ['Feeder breaker', 'Each outgoing feeder: breaker rating, cable number and size are usually written along the feeder line.'],
        tx: ['Transformer', 'Ratio, kVA rating and vector group are written next to it on the real drawing.'],
        db: ['Distribution board', 'The single-line diagram shows where it is fed from; its own circuits are on a separate schedule.'],
        mot: ['Motor feeder', 'Starter type (DOL, star-delta, soft starter, VFD) and motor rating are usually written along the feeder.'],
        ic: ['Interconnector breaker', 'Feeds the emergency switchboard (ESB) from the main switchboard in normal operation.'],
        esb: ['To the emergency switchboard', 'The ESB is normally drawn on its own sheet – follow the cross-reference.'] } }); };

  // ---------- Figure 3: DOL control circuit walk-through ----------
  const F3 = () => { const D = ETO.D, x = 160, xs = 270;
    const s = D.bus(60, 600, 40, 'L', 'L – control supply') + D.bus(60, 600, 380, 'N', '') + D.t(60, 400, 'N', 'lb', 'start') +
      D.dot(x, 40) + D.w(`${x},40 ${x},60`, 'a1') +
      D.hs('f2', `<rect class="hit" x="${x - 24}" y="60" width="44" height="60"/>` + term(x, 60, 90, 120, 'a1', 'a1') + ncR(x, 90, 'a1', 'a1')) + D.t(x + 22, 86, '-F2', 'lb', 'start') + D.t(x + 22, 102, '95-96 overload', 'bs', 'start') +
      D.w(`${x},120 ${x},140`, 'a1') +
      D.hs('s1', `<rect class="hit" x="${x - 34}" y="140" width="54" height="60"/>` + term(x, 140, 170, 200, 'a1', 'a2') + `<g data-v="s1r">${ncR(x, 170, 'a1', 'a2')}</g><g data-v="s1o"><path class="w" data-p="a1" d="M${x} 160h-15"/>${opened(x, 170)}</g>` + push(x - 2, 170)) + D.t(x + 22, 166, '-S1', 'lb', 'start') + D.t(x + 22, 182, 'Stop (NC)', 'bs', 'start') +
      D.w(`${x},200 ${x},222`, 'a2') + D.dot(x, 222) + D.w(`${x},222 ${xs},222 ${xs},232`, 'a2') +
      D.hs('s2', `<rect class="hit" x="${x - 34}" y="222" width="54" height="60"/>` + term(x, 222, 252, 282, 'a2', 'b') + `<g data-v="s2r">${noR(x, 252)}</g><g data-v="s2c">${closed(x, 252, 'b')}</g>` + push(x - 2, 252)) + D.t(x + 22, 248, '-S2', 'lb', 'start') + D.t(x + 22, 264, 'Start (NO)', 'bs', 'start') +
      D.hs('q1a', `<rect class="hit" x="${xs - 20}" y="232" width="40" height="40"/>` + term(xs, 232, 252, 272, 'a2', 's') + `<g data-v="qr">${noR(xs, 252)}</g><g data-v="qc">${closed(xs, 252, 's')}</g>`) + D.t(xs + 18, 248, '-Q1', 'lb', 'start') + D.t(xs + 18, 264, '13-14 seal-in', 'bs', 'start') +
      D.w(`${x},282 ${x},300`, 'b') + D.w(`${xs},272 ${xs},300 ${x},300`, 's') + D.dot(x, 300) +
      D.w(`${x},300 ${x},312`, 'c') + D.hs('coil', `<rect class="sym" data-p="c" x="${x - 16}" y="312" width="32" height="26" rx="2"/>` + D.t(x - 24, 330, 'A1–A2', 'bs', 'end')) + D.t(x + 24, 330, '-Q1', 'lb', 'start') +
      D.w(`${x},338 ${x},380`, 'c') + D.dot(x, 380) +
      D.hs('xref', `<rect class="hit" x="330" y="300" width="270" height="70"/>` + D.t(340, 314, '-Q1 contacts (cross-reference):', 'lb', 'start') + D.t(340, 332, '1-2 · 3-4 · 5-6 → sheet 2 (motor power)', 'bs', 'start') + D.t(340, 348, '13-14 → seal-in, this sheet', 'bs', 'start') + D.t(340, 364, '(example sheet numbers)', 'bs', 'start'));
    return ETO.fig({ id: 'dsc', title: 'Reading a DOL starter control circuit (IEC style, simplified)', w: 640, h: 412, minw: 520, svg: s,
      steps: [
        { t: 'At rest – motor stopped', d: 'The drawing shows every contact in its rest (de-energised) state. Supply L is present down to the open Start button and the open seal-in contact; the coil -Q1 is not energised.', live: ['L', 'a1', 'a2'], show: ['s1r', 's2r', 'qr'] },
        { t: 'Press Start', d: 'Start -S2 closes. Current flows L → overload -F2 (95-96) → Stop -S1 → Start -S2 → coil -Q1 (A1–A2) → N. The contactor pulls in: its main contacts start the motor and its auxiliary contact 13-14 closes.', live: ['L', 'a1', 'a2', 'b', 's', 'c'], show: ['s1r', 's2c', 'qc'] },
        { t: 'Release Start – seal-in', d: 'Start -S2 springs open again, but the coil stays energised through the closed auxiliary contact -Q1 13-14 in parallel with it. This is the seal-in (hold-in) circuit.', live: ['L', 'a1', 'a2', 'b', 's', 'c'], show: ['s1r', 's2r', 'qc'] },
        { t: 'Stop or overload trip', d: 'Pressing Stop -S1 (or the overload -F2 opening 95-96) breaks the coil circuit. The coil drops out, 13-14 opens and the motor stays stopped until Start is pressed again – also after a voltage loss.', live: ['L', 'a1'], show: ['s1o', 's2r', 'qr'] }],
      keys: {
        f2: ['-F2 overload, contact 95-96 (NC)', 'Opens on overload and drops the contactor. Its thermal element sits in the motor power circuit – on another sheet.'],
        s1: ['-S1 Stop (NC)', 'A break contact, so a broken wire also stops the motor.'],
        s2: ['-S2 Start (NO)', 'A momentary make contact.'],
        q1a: ['-Q1 13-14 (seal-in)', 'Auxiliary NO contact of the same contactor -Q1 – same reference designation as the coil, so you can find all its parts.'],
        coil: ['-Q1 coil, terminals A1–A2', 'The contactor coil. A1 / A2 are the usual coil terminal markings.'],
        xref: ['Cross-reference', 'Drawing software prints where each contact of a coil is used (sheet / column). Follow it to the motor power sheet.'] } }); };

  // ---------- Figure 4: cable, core and terminal numbering ----------
  const F4 = () => { const D = ETO.D, ys = [100, 140, 180, 220], cn = ['1', '2', '3', 'PE'], lt = ['X1:1', 'X1:2', 'X1:3', 'X1:PE'], rt = ['U1', 'V1', 'W1', 'PE'];
    let s = D.box(20, 50, 190, 210, '', '', 'pnl', '', 'neu') + D.t(115, 74, 'Starter panel', 'bl') + D.t(115, 248, '-Q1 / -F2 inside', 'bs');
    s += D.box(560, 50, 180, 210, '', '', 'mtb', '', 'neu') + D.t(650, 74, 'Motor -M1', 'bl') + D.t(650, 248, 'terminal box', 'bs');
    ys.forEach((y, i) => { s += D.w(`60,${y} 180,${y}`) + D.t(64, y - 6, i < 3 ? 'from -F2' : 'PE bar', 'bs', 'start') +
      D.hs('x1', `<rect class="sym" x="180" y="${y - 10}" width="30" height="20" rx="2"/>`) + D.t(195, y + 4, String(i + 1 < 4 ? i + 1 : 'PE'), 'bs') +
      D.w(`210,${y} 590,${y}`) + D.hs('core', `<rect class="sym" x="226" y="${y - 7}" width="22" height="14" rx="2"/><rect class="sym" x="522" y="${y - 7}" width="22" height="14" rx="2"/>`) + D.t(237, y - 10, cn[i], 'bs') + D.t(533, y - 10, cn[i], 'bs') +
      D.hs('mt', `<rect class="sym" x="590" y="${y - 10}" width="30" height="20" rx="2"/>`) + D.t(628, y + 4, rt[i], 'lb', 'start'); });
    s += D.hs('cab', `<rect x="290" y="84" width="200" height="152" rx="16" fill="none" stroke="var(--mut)" stroke-width="2" stroke-dasharray="7 5"/>`) + D.t(390, 258, 'cable W101 – 3 cores + PE', 'lb') +
      D.hs('tag', `<rect class="sym" x="272" y="28" width="56" height="22" rx="4"/>` + D.t(300, 44, 'W101', 'bs') + `<rect class="sym" x="452" y="28" width="56" height="22" rx="4"/>` + D.t(480, 44, 'W101', 'bs')) + D.w('300,50 300,84') + D.w('480,50 480,84') +
      D.t(195, 290, 'terminal strip X1', 'bs') + D.t(390, 290, 'core marks at both ends', 'bs') + D.t(605, 290, 'motor terminals', 'bs');
    return ETO.fig({ id: 'dtn', title: 'Cable, core and terminal numbering – one motor cable (example)', w: 760, h: 304, minw: 620, svg: s,
      keys: {
        pnl: ['Starter panel', 'The cable starts here. The terminal diagram of the panel lists each terminal and the cable / core connected to it.'],
        x1: ['Terminal strip X1', 'Class X (interfacing). Terminals are numbered as on the drawing: X1:1, X1:2 … – the same numbers must be on the terminal markers.'],
        core: ['Core markers', 'Each core marked with its number (or wire number) at both ends – printed heat-shrink sleeves last longest.'],
        cab: ['Cable W101', 'Class W (guiding). The cable number comes from the cable schedule, which also gives type, size, length, from and to.'],
        tag: ['Cable labels', 'The cable number at both ends (and at junction boxes / penetrations), so the cable can be found from either end.'],
        mt: ['Motor terminals U1 V1 W1 PE', 'Usual three-phase motor terminal marking. Check against the motor’s own connection diagram.'],
        mtb: ['Motor terminal box', 'End of the cable. Record any change on the drawings (redline) – see the Handover guide.'] } }); };

  const SRC = [
    ['IEC – IEC 60617 graphical symbols for diagrams (database)', 'https://webstore.iec.ch/publication/2723'],
    ['IEC TC 3 – Graphical symbols for diagrams', 'https://tc3.iec.ch/tc-activity/graphical-symbols-for-diagrams/'],
    ['IEC – IEC 81346-2:2019 Classification of objects and codes for classes', 'https://webstore.iec.ch/publication/29181'],
    ['Wikipedia – IEC 81346', 'https://en.wikipedia.org/wiki/IEC_81346'],
    ['IEC – IEC 61082-1:2014 Preparation of documents used in electrotechnology – Part 1: Rules', 'https://webstore.iec.ch/publication/4469'],
    ['Schneider Electric – Contactor coil and auxiliary contact terminal markings (FAQ)', 'https://www.se.com/uk/en/faqs/FA110040'],
    ['IEEE – C37.2 Electrical power system device function numbers', 'https://standards.ieee.org/ieee/C37.2/2476'],
    ['Wikipedia – ANSI device numbers', 'https://en.wikipedia.org/wiki/ANSI_device_number']];

  const S = [
    ['overview', '📐', 'Drawing types', () =>
      '<p>A ship’s electrical drawing set describes the same installation from different angles. Knowing which drawing answers which question saves hours when fault-finding.</p>' +
      TB(['Drawing', 'What it shows', 'Use it to…'], [
        ['Single-line diagram (SLD)', 'Power system: generators, switchboards, bus sections, breakers, transformers, main feeders – one line for all three phases', 'Understand where power comes from, plan isolations, find back-feeds'],
        ['Schematic / circuit diagram', 'How a circuit works: contacts, coils, relays, PLC I/O, shown in their rest state', 'Understand and fault-find control circuits'],
        ['Wiring / terminal diagram', 'Physical connections: terminal strips, terminal numbers, which core goes where', 'Disconnect and reconnect correctly, find a wire on site'],
        ['Cable schedule (cable list)', 'Every cable: number, type, cores and size, from, to, length, route', 'Find a cable’s other end, order replacement cable'],
        ['Layout / cable routing drawing', 'Where equipment, junction boxes, cable trays and penetrations are', 'Trace a cable route, find a junction box'],
        ['Block / system diagram', 'Overview of a system’s units and the links between them', 'Get the big picture of a network or control system'],
        ['I/O list', 'Every PLC / IAS signal: tag, card, channel, terminal, range', 'Go from an alarm to the terminals']]) +
      H('The drawing set') + L([
        'The first sheets usually hold the <b>legend</b> (symbols and abbreviations used), the sheet index and general notes – read them first.',
        'Each sheet has a title block: drawing number, sheet number, revision and date. Always check you work from the latest revision.',
        'Keep one controlled master set on board and mark changes on it – see ' + A('handover.html', 'Handover &amp; Documentation') + '.']) + NOTE
    ],
    ['sld', '⚡', 'Single-line diagrams', () =>
      F2() + L([
        'One line stands for all phases of a circuit, so the whole power system fits on one or a few sheets.',
        'Read it from the sources (generators, shore, emergency generator) to the loads, section by section.',
        'Look for every possible supply into a section before planning an isolation: generators, bus-ties, interconnectors, shore connection and transformer back-feed.',
        'Protection is often written as IEEE C37.2 device numbers next to breakers and relays – see ' + A('protrelays.html', 'Protection Relays') + ' for the meanings.',
        'The emergency switchboard and the 230 V / 24 V systems are usually on their own sheets – follow the cross-references.']) + NOTE
    ],
    ['symbols', '🔣', 'Symbols (IEC 60617)', () =>
      F1() + L([
        '<b>IEC 60617</b> is the international collection of graphical symbols for diagrams. It is kept as an online database by IEC TC 3 and is updated over time.',
        'Contacts are drawn in their <b>rest state</b> – de-energised coil, unoperated button or switch. “Normally open” and “normally closed” refer to that state.',
        'Older drawings, maker drawings and drawings from American yards may use other symbols – for example ladder diagrams with “| |” contacts and circles for coils (NEMA / ANSI style). The legend sheet tells you which style is used.',
        'Device function numbers (52 = AC circuit breaker, 51 = AC time overcurrent, 32 = directional / reverse power, 87 = differential) come from IEEE C37.2 and appear on single-line diagrams and relays.']) + NOTE
    ],
    ['refdes', '🏷️', 'Reference designations & letter codes', () =>
      '<p>Every component on a drawing has a <b>reference designation</b> that is also on the component label on board. IEC 81346 defines the system: a sign shows the aspect, followed by letter codes and numbers.</p>' +
      TB(['Sign', 'Aspect', 'Example'], [['=', 'Function – what the object does', '=G1 (generator set 1)'], ['-', 'Product – what the object is', '-Q1 (contactor 1)'], ['+', 'Location – where the object is', '+ER1 (engine room)']]) +
      H('Letter codes (IEC 81346-2:2019, main classes)') +
      TB(['Code', 'Class (purpose)', 'Typical examples'], [
        ['B', 'Sensing – picks up information', 'Sensors, instrument transformers, limit switches'],
        ['F', 'Protecting', 'Fuses, overload relays, surge protective devices'],
        ['G', 'Generating a flow of energy or material', 'Generators, pumps, fans'],
        ['K', 'Processing signals', 'Auxiliary relays, controllers'],
        ['M', 'Driving – providing movement or force', 'Motors, actuators, cylinders'],
        ['P', 'Presenting information', 'Lamps, meters, displays'],
        ['Q', 'Controlling access or flow', 'Circuit breakers, contactors, switches, valves'],
        ['S', 'Human interaction – detecting a manual action', 'Push-buttons, selector switches'],
        ['T', 'Transforming', 'Transformers, converters'],
        ['W', 'Guiding – leading from one place to another', 'Cables, busbars'],
        ['X', 'Interfacing – connecting objects', 'Terminals, plugs and sockets']]) +
      L([
        'Older drawings often use the earlier 2009 edition or maker / yard codes (for example KM for a contactor, CB for a breaker). Always check the legend.',
        'A coil and all its contacts share one designation (e.g. -Q1), so you can find every part of the device on every sheet.']) +
      H('Terminal markings on contactors and relays') +
      TB(['Marking', 'Meaning'], [['A1 – A2', 'Coil terminals (on DC coils A1 is usually +)'], ['1/L1 – 2/T1, 3/L2 – 4/T2, 5/L3 – 6/T3', 'Main contacts: supply side → load side'], ['13 – 14', 'Auxiliary NO contact (second digit 3-4 = NO)'], ['21 – 22', 'Auxiliary NC contact (second digit 1-2 = NC)'], ['95 – 96', 'Overload relay NC contact']]) +
      'Terminal marking is set out in IEC 60947-1 Annex L; makers’ data sheets show the markings of each device.' + NOTE
    ],
    ['numbers', '🔢', 'Wire, terminal & cable numbers', () =>
      F4() + L([
        '<b>Cable numbers</b> come from the cable schedule and are on a label at both ends of every cable – and at junction boxes and penetrations.',
        '<b>Terminal numbers</b> (e.g. X1:3) are printed on the terminal strip and on the terminal diagram.',
        '<b>Core or wire numbers</b> are on markers on each core; schemes differ (core number, terminal number or potential number) – the drawing notes say which.',
        '<b>Cross-references</b> link sheets: a contact or wire that continues elsewhere carries the sheet (and often column) number where it continues. Follow them instead of guessing.',
        'When a number on board does not match the drawing, do not trust either until you have traced and checked it – then correct the label or redline the drawing.']) +
      H('Cable schedule – typical columns') + TB(['Column', 'Example (illustrative)'], [['Cable number', 'W101'], ['From', 'Starter panel, terminal strip X1'], ['To', 'Motor -M1 terminal box'], ['Type', 'Marine power cable (type per specification)'], ['Cores × size', '3 cores + PE, size per design'], ['Length / route', 'Length and tray route reference']]) + NOTE
    ],
    ['read', '🔍', 'How to read & trace a circuit', () =>
      OL([
        'Find the right drawing: start from the equipment’s reference designation (on its label) or the I/O list tag, then the sheet index.',
        'Check the revision and the legend; note the drawing style (IEC: current paths usually run top to bottom between supply rails; ANSI ladder: horizontal rungs between vertical rails).',
        'Find the supply: which breaker or fuse feeds the circuit, and at which voltage.',
        'Follow the current path from the supply rail through each contact to the coil or load and back – remember every contact is drawn at rest.',
        'For each contact ask: whose contact is it (same designation as its coil), NO or NC, and what operates it?',
        'Follow cross-references to the other sheets – power circuit, PLC I/O, alarm outputs.',
        'On site, confirm with terminal and wire numbers before measuring or disconnecting – under isolation and permit rules.']) +
      F3() + `More on starters and their control circuits: ${A('starters.html', 'Motor Starters')}. Fault-finding: ${A('troubleshoot.html', 'Troubleshooting Assistant')}.` + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'Where the master drawing set is kept on board, how it is organised, and which sheets hold the legend and index.',
        'Which drawing answers which question: single-line for power and isolation, schematic for how a circuit works, terminal diagram and cable schedule for where the wires go.',
        'The symbol style and letter codes used on your vessel’s drawings – IEC, older editions or maker codes.',
        'That contacts are drawn at rest, and how to follow a coil’s contacts across sheets by its reference designation.',
        'The usual terminal markings: A1–A2 coil, 13-14 NO, 21-22 NC, 95-96 overload.',
        'How cables, cores and terminals are numbered, and to keep labels and drawings matching.',
        'To redline every change on the master set and send it for as-built update.',
        'The IEEE C37.2 numbers you meet on single-line diagrams and relays.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>The standards behind this guide and public pages used to check the facts. Most standards are paid documents – the links go to the official pages. Links open in a new tab; pages can move or change.</p>' +
      `<ol class="srcs">${SRC.map(([t, u]) => `<li>${X(u, t)}</li>`).join('')}</ol>`
    ]
  ];
  ETO.page({
    title: 'Electrical Drawings & Symbols (Guide)', icon: '📐', accent: '#4338ca',
    subtitle: 'How to read a ship’s electrical drawings: drawing types, single-line diagrams, IEC symbols, reference designations and letter codes, wire / terminal / cable numbering, and tracing a control circuit step by step.',
    refs: ['IEC 60617', 'IEC 81346-2', 'IEC 61082-1', 'IEEE C37.2'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
