(function () {
  const { heading: H, stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const OL = arr => `<ol class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ol>`;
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

  // ---------- symbol charts (redrawn for this guide) ----------
  const W = d => `<path class="w" d="${d}"/>`;
  const lead = (x, y1, y2) => W(`M${x} ${y1}V${y2}`);
  const sq = (x, y, w, h, extra = '') => `<rect class="sym" x="${x}" y="${y}" width="${w}" height="${h}" rx="2" ${extra}/>`;
  const circ = (x, y, r, c = 'sym') => `<circle class="${c}" cx="${x}" cy="${y}" r="${r}"/>`;
  const txt = (x, y, s, c = 'sy') => ETO.D.t(x, y, s, c);
  // IEC (vertical, contact centred at y, wires from y-30 to y+30)
  const I = {
    no: (x, y) => term(x, y - 30, y, y + 30) + noR(x, y),
    nc: (x, y) => term(x, y - 30, y, y + 30) + ncR(x, y),
    // qualifiers on the fixed contact (top end of the blade gap)
    dis: (x, y) => I.no(x, y) + W(`M${x - 6} ${y - 10}h12`),
    cb: (x, y) => I.no(x, y) + W(`M${x - 4} ${y - 14}l8 8M${x + 4} ${y - 14}l-8 8`),
    km: (x, y) => I.no(x, y) + W(`M${x} ${y - 10}a5 5 0 0 0 0 -10`),
    kmc: (x, y) => I.nc(x, y) + W(`M${x} ${y - 10}a5 5 0 0 0 0 -10`),
    fu: (x, y) => lead(x, y - 30, y + 30) + sq(x - 7, y - 16, 14, 32) + lead(x, y - 16, y + 16),
    th: (x, y) => lead(x, y - 30, y - 14) + sq(x - 14, y - 14, 28, 28) + W(`M${x} ${y - 14}v6h-6v8h6v14`) + lead(x, y + 14, y + 30),
    oc: (x, y) => lead(x, y - 30, y - 14) + sq(x - 16, y - 14, 32, 28) + txt(x, y + 5, 'I&gt;', 'lb') + lead(x, y + 14, y + 30),
    // manual / mechanical actuators (link from the left onto the blade)
    pb: (x, y) => I.no(x, y) + push(x - 2, y),
    pbc: (x, y) => I.nc(x, y) + push(x - 2, y),
    es: (x, y) => I.nc(x, y) + W(`M${x - 10} ${y}H${x - 26}`).replace('class="w"', 'class="w" stroke-dasharray="3 3"') + W(`M${x - 26} ${y - 9}v18M${x - 26} ${y - 9}a9 9 0 0 0 0 18`),
    // wedge (cam follower) sitting on the blade; k = blade lean (dx per dy)
    wedge: (x, y, k) => { const bx = yy => (x - k * (y + 10 - yy)).toFixed(1); return W(`M${bx(y - 6)} ${y - 6}L${bx(y + 2)} ${y + 2}L${(bx(y - 2) - 8).toFixed(1)} ${y - 2}Z`); },
    ls: (x, y) => I.no(x, y) + I.wedge(x, y, 13 / 22),
    lsc: (x, y) => I.nc(x, y) + I.wedge(x, y, 17 / 23),
    co: (x, y) => term(x, y - 30, y, y + 30) + W(`M${x} ${y + 10}L${x - 14} ${y - 12}`) + W(`M${x - 20} ${y - 30}V${y - 10}h10`),
    // coils
    coil: (x, y) => lead(x, y - 30, y - 12) + sq(x - 15, y - 12, 30, 24) + lead(x, y + 12, y + 30),
    sop: (x, y) => I.coil(x, y) + sq(x - 29, y - 12, 14, 24) + W(`M${x - 29} ${y - 12}l14 24M${x - 15} ${y - 12}l-14 24`),
    srl: (x, y) => I.coil(x, y) + `<rect x="${x - 29}" y="${y - 12}" width="14" height="24" rx="2" fill="var(--accent)" stroke="var(--accent)" stroke-width="2.2"/>`,
    // delay mark (parachute): line from the blade to an arc. on = arc open towards the blade (delays the
    // operating movement, which is towards the blade side); off = arc open away from it
    arcOn: (x, y) => W(`M${x - 7} ${y - 1}H${x - 30}M${x - 23} ${y - 9}a8 8 0 0 0 0 16`),
    arcOff: (x, y) => W(`M${x - 7} ${y - 1}H${x - 22}M${x - 30} ${y - 9}a8 8 0 0 1 0 16`),
    ton: (x, y) => I.no(x, y) + I.arcOn(x, y), tonc: (x, y) => I.nc(x, y) + I.arcOn(x, y),
    tof: (x, y) => I.no(x, y) + I.arcOff(x, y), tofc: (x, y) => I.nc(x, y) + I.arcOff(x, y),
    // signalling, machines, parts
    la: (x, y) => lead(x, y - 30, y - 12) + circ(x, y, 12) + W(`M${x - 8} ${y - 8}l16 16M${x + 8} ${y - 8}l-16 16`) + lead(x, y + 12, y + 30),
    me: (x, y, s) => lead(x, y - 30, y - 14) + circ(x, y, 14) + txt(x, y + 5, s) + lead(x, y + 14, y + 30),
    tx: (x, y) => lead(x, y - 34, y - 20) + `<circle class="sym tr" cx="${x}" cy="${y - 8}" r="12"/><circle class="sym tr" cx="${x}" cy="${y + 8}" r="12"/>` + lead(x, y + 20, y + 34),
    mo: (x, y) => lead(x, y - 34, y - 17) + circ(x, y, 17) + txt(x, y - 1, 'M') + ETO.D.t(x, y + 13, '3~', 'bs'),
    ge: (x, y) => lead(x, y - 34, y - 19) + circ(x, y, 19) + txt(x, y + 2, 'G') + `<path class="tl" d="M${x - 8} ${y + 10}q4-5 8 0t8 0"/>`,
    bat: (x, y) => lead(x, y - 30, y - 4) + W(`M${x - 14} ${y - 4}h28`) + `<path class="w" stroke-width="5" d="M${x - 6} ${y + 5}h12"/>` + lead(x, y + 5, y + 30) + ETO.D.t(x + 22, y - 6, '+', 'lb'),
    di: (x, y) => lead(x, y - 30, y - 9) + `<path class="sym" d="M${x - 10} ${y - 9}h20l-10 17z"/>` + W(`M${x - 10} ${y + 8}h20`) + lead(x, y + 8, y + 30),
    re: (x, y) => lead(x, y - 30, y - 16) + sq(x - 7, y - 16, 14, 32) + lead(x, y + 16, y + 30),
    cap: (x, y) => lead(x, y - 30, y - 4) + W(`M${x - 14} ${y - 4}h28M${x - 14} ${y + 4}h28`) + lead(x, y + 4, y + 30),
    jn: (x, y) => W(`M${x - 50} ${y}h36M${x - 32} ${y - 22}v44`) + ETO.D.dot(x - 32, y) + W(`M${x + 14} ${y}h36M${x + 32} ${y - 22}v44`),
    pe: (x, y) => lead(x, y - 30, y) + ETO.D.earth(x, y)
  };
  // NEMA / US-style (as in US ladder diagrams), centred at (x, y)
  const oc = (x, y) => `<circle class="w" cx="${x}" cy="${y}" r="3"/>`;
  const N = {
    no: (x, y) => W(`M${x - 34} ${y}H${x - 6}M${x - 6} ${y - 11}v22M${x + 6} ${y - 11}v22M${x + 6} ${y}H${x + 34}`),
    nc: (x, y) => N.no(x, y) + W(`M${x - 12} ${y + 12}L${x + 12} ${y - 12}`),
    coil: (x, y) => W(`M${x - 34} ${y}H${x - 13}M${x + 13} ${y}H${x + 34}`) + `<circle class="w" cx="${x}" cy="${y}" r="13"/>` + ETO.D.t(x, y + 4, 'CR', 'bs'),
    // timed contacts: terminals with a blade; stem with a tail (energised) or arrow (de-energised)
    tc: (x, y, closed, arrow) => oc(x - 24, y - 8) + oc(x + 24, y - 8) + W(`M${x - 34} ${y - 8}h7M${x + 27} ${y - 8}h7`) +
      W(closed ? `M${x - 21} ${y - 7}L${x + 24} ${y - 12}` : `M${x - 21} ${y - 6}L${x + 20} ${y + 6}`) +
      W(`M${x} ${closed ? y - 9 : y}V${y + 20}`) + W(arrow ? `M${x - 6} ${y + 13}L${x} ${y + 20}L${x + 6} ${y + 13}` : `M${x - 7} ${y + 27}L${x} ${y + 20}L${x + 7} ${y + 27}`),
    pb: (x, y) => oc(x - 20, y + 6) + oc(x + 20, y + 6) + W(`M${x - 34} ${y + 6}h11M${x + 23} ${y + 6}h11M${x - 22} ${y - 6}h44M${x} ${y - 6}v-14`),
    pbc: (x, y) => oc(x - 20, y) + oc(x + 20, y) + W(`M${x - 34} ${y}h11M${x + 23} ${y}h11M${x - 24} ${y + 4}h48M${x} ${y + 4}v-24`),
    es: (x, y) => N.pbc(x, y) + W(`M${x - 14} ${y - 18}a16 9 0 0 1 28 0Z`).replace('class="w"', 'class="sym"'),
    ls: (x, y) => oc(x - 22, y + 8) + oc(x + 22, y - 8) + W(`M${x - 34} ${y + 8}h9M${x + 25} ${y - 8}h9M${x - 19} ${y + 7}L${x + 14} ${y - 4}l-2 9l-7 -6z`),
    lsc: (x, y) => oc(x - 22, y - 6) + oc(x + 22, y - 6) + W(`M${x - 34} ${y - 6}h9M${x + 25} ${y - 6}h9M${x - 19} ${y - 4}L${x + 22} ${y - 2}M${x + 12} ${y - 3}l-4 9h8z`),
    dis: (x, y) => W(`M${x} ${y - 30}V${y - 12}M${x} ${y + 30}V${y + 12}L${x + 10} ${y - 8}`),
    cb: (x, y) => W(`M${x} ${y - 30}V${y - 13}M${x} ${y + 30}V${y + 13}M${x} ${y - 13}a16 16 0 0 1 0 26`),
    th: (x, y) => W(`M${x - 16} ${y - 30}V${y - 12}c9 0 9 8 0 8s-9 8 0 8V${y + 30}`) + W(`M${x + 18} ${y - 30}V${y - 5}M${x + 6} ${y - 5}h24M${x + 6} ${y + 5}h24M${x + 18} ${y + 5}V${y + 30}M${x + 6} ${y + 15}L${x + 30} ${y - 15}`),
    fu: (x, y) => W(`M${x} ${y - 30}V${y - 14}c11 3 11 11 0 14s-11 11 0 14V${y + 30}`),
    la: (x, y) => lead(x, y - 30, y - 12) + `<circle class="w" cx="${x}" cy="${y}" r="12"/>` + ETO.D.t(x, y + 4, 'R', 'bs') + W(`M${x - 15} ${y - 15}l-5 -5M${x + 15} ${y - 15}l5 -5M${x - 15} ${y + 15}l-5 5M${x + 15} ${y + 15}l5 5`) + lead(x, y + 12, y + 30),
    mo: (x, y) => W(`M${x - 12} ${y - 32}L${x - 9} ${y - 11}M${x} ${y - 32}V${y - 15}M${x + 12} ${y - 32}L${x + 9} ${y - 11}`) + `<circle class="w" cx="${x}" cy="${y + 1}" r="15"/>`,
    tx: (x, y) => { const hump = (y0, up) => `M${x - 24} ${y0}` + 'a6 6 0 0 ' + (up ? 1 : 0) + ' 12 0'.repeat(1) + ('a6 6 0 0 ' + (up ? 1 : 0) + ' 12 0').repeat(3);
      return W(`M${x - 24} ${y - 32}V${y - 12}` + hump(y - 12, false) + `V${y - 32}`) + W(`M${x - 22} ${y - 2}h44M${x - 22} ${y + 3}h44`) + W(`M${x - 24} ${y + 32}V${y + 13}` + hump(y + 13, true) + `V${y + 32}`); },
    gnd: (x, y) => lead(x, y - 30, y) + ETO.D.earth(x, y),
    re: (x, y) => W(`M${x - 34} ${y}H${x - 19}M${x + 19} ${y}H${x + 34}`) + `<rect class="w" x="${x - 19}" y="${y - 9}" width="38" height="18"/>` + ETO.D.t(x, y + 4, 'RES', 'bs')
  };

  // grid chart: cells = [key, name, code, draw(cx, cy)] or null for an empty slot
  const chart = (id, title, cells, keys, cols = 4, cw = 170) => { const ch = 122, rows = Math.ceil(cells.length / cols); let s = '';
    cells.forEach((c, i) => { if (!c) return; const [k, n, code, f] = c, x0 = (i % cols) * cw, y0 = Math.floor(i / cols) * ch, cx = x0 + cw / 2, cy = y0 + 48;
      s += `<rect x="${x0 + 4}" y="${y0 + 4}" width="${cw - 8}" height="${ch - 8}" rx="10" fill="none" stroke="var(--line)"/>` +
        ETO.D.hs(k, `<rect class="hit" x="${x0 + 6}" y="${y0 + 6}" width="${cw - 12}" height="${ch - 12}"/>` + f(cx, cy)) + ETO.D.t(cx, y0 + 98, n, 'lb') + ETO.D.t(cx, y0 + 113, code, 'bs'); });
    return ETO.fig({ id, title, w: cw * cols, h: ch * rows, minw: 560, svg: s, keys }); };
  // side-by-side chart: NEMA on the left, IEC on the right of each cell
  const pair = (id, title, cells, keys) => { const cw = 226, ch = 128, cols = 3, rows = Math.ceil(cells.length / cols); let s = '';
    cells.forEach(([k, n, fn, fi], i) => { const x0 = (i % cols) * cw, y0 = Math.floor(i / cols) * ch, cx = x0 + cw / 2, cy = y0 + 62;
      s += `<rect x="${x0 + 4}" y="${y0 + 4}" width="${cw - 8}" height="${ch - 8}" rx="10" fill="none" stroke="var(--line)"/><line x1="${cx}" y1="${y0 + 14}" x2="${cx}" y2="${y0 + 98}" stroke="var(--line)" stroke-dasharray="3 4"/>` +
        ETO.D.t(cx - 55, y0 + 20, 'NEMA', 'bs') + ETO.D.t(cx + 55, y0 + 20, 'IEC', 'bs') +
        ETO.D.hs(k, `<rect class="hit" x="${x0 + 6}" y="${y0 + 6}" width="${cw - 12}" height="${ch - 12}"/>` + fn(cx - 55, cy) + fi(cx + 55, cy)) + ETO.D.t(cx, y0 + 114, n, 'lb'); });
    return ETO.fig({ id, title, w: cw * cols, h: ch * rows, minw: 560, svg: s, keys }); };

  const DB = 'IEC 60617 database';
  const F1 = () => chart('dws', 'IEC symbols – switching & protection', [
    ['dis', 'Disconnector (isolator)', '-Q · S00288', I.dis], ['cb', 'Circuit breaker', '-Q · S00287', I.cb],
    ['km', 'Contactor main contact', '-Q · S00284', I.km], ['kmc', 'Contactor break contact', '-Q · S00286', I.kmc],
    ['fu', 'Fuse', '-F', I.fu], ['th', 'Thermal overload device', '-F · S00325', I.th],
    ['oc', 'Overcurrent relay', '-F · S00351', I.oc],
    ['cb3', 'Circuit breaker, 3-pole', 'multi-line', (x, y) => I.cb(x - 24, y) + I.cb(x, y) + I.cb(x + 24, y) + `<path class="w" stroke-dasharray="3 3" d="M${x - 31} ${y - 1}H${x + 18}"/>`]], {
    dis: ['Disconnector (isolator)', 'Make contact with a bar on the fixed contact. Isolates a circuit for safe work; it is not meant to break load current. ' + DB + ' S00288.'],
    cb: ['Circuit breaker', 'Make contact with a cross on the fixed contact (circuit-breaker function). Can make, carry and break normal and fault current. ' + DB + ' S00287.'],
    km: ['Contactor main contact', 'Make contact with a semicircle on the fixed contact (contactor function). Operated by the contactor coil, which carries the same designation. ' + DB + ' S00284.'],
    kmc: ['Contactor main break contact', 'Normally closed main contact of a contactor – opens when the coil is energised. ' + DB + ' S00286.'],
    fu: ['Fuse', 'Rectangle with the conductor running through it. Class F (protecting).'],
    th: ['Thermal overload device', 'Operating device of a thermal relay – the heater element of an overload relay in the motor circuit. Its NC contact (95-96) sits in the control circuit. ' + DB + ' S00325.'],
    oc: ['Overcurrent relay', 'A measuring relay is drawn as a box with the quantity it measures: I&gt; = overcurrent. ' + DB + ' S00351.'],
    cb3: ['3-pole breaker (multi-line)', 'On multi-line drawings each pole is drawn; the dashed line is the mechanical link – all poles switch together.'] });
  const F5 = () => chart('dwm', 'IEC symbols – manual & actuated contacts', [
    ['no', 'Make contact (NO)', 'S00227', I.no], ['nc', 'Break contact (NC)', 'S00229', I.nc],
    ['co', 'Change-over contact', 'S00230', I.co], ['pb', 'Push-button, NO', '-S', I.pb],
    ['pbc', 'Push-button, NC', '-S', I.pbc], ['es', 'Emergency stop', '-S · S00258', I.es],
    ['ls', 'Position (limit) switch, NO', '-B / -S', I.ls], ['lsc', 'Position (limit) switch, NC', '-B / -S · S00262', I.lsc]], {
    no: ['Make contact (NO)', 'Normally open: open in the rest state drawn, closes when operated. Also the general switch symbol. ' + DB + ' S00227.'],
    nc: ['Break contact (NC)', 'Normally closed: closed at rest, opens when operated. The tab on the fixed contact marks a break contact. ' + DB + ' S00229.'],
    co: ['Change-over contact', 'One moving contact and two fixed contacts – break before make: the closed path opens before the other closes. ' + DB + ' S00230.'],
    pb: ['Push-button, NO', 'Dashed line = mechanical link to the push head. Start buttons are usually NO. Class S (human interaction).'],
    pbc: ['Push-button, NC', 'Stop buttons are usually NC, so a broken wire stops the motor instead of preventing a stop.'],
    es: ['Emergency stop', 'Mushroom-head push-button with a break contact. The full IEC symbol (' + DB + ' S00258) also marks positive opening and the maintained (latched) position – check the marks on your legend sheet.'],
    ls: ['Position (limit) switch, NO', 'The small wedge on the blade marks a position switch, operated by a cam or the moving part itself.'],
    lsc: ['Position (limit) switch, NC', 'Break contact of a position switch. Safety position switches use positive operation (' + DB + ' S00262) so the contact is forced open.'] });
  const F6 = () => chart('dwr', 'IEC symbols – relays & timed contacts', [
    ['coil', 'Relay / contactor coil', '-K / -Q · S00305', I.coil], ['sop', 'Slow-operating coil', 'on-delay timer', I.sop],
    ['srl', 'Slow-releasing coil', 'off-delay · S00311', I.srl], null,
    ['ton', 'On-delay, NO', 'S00243', I.ton], ['tonc', 'On-delay, NC', 'S00245', I.tonc],
    ['tof', 'Off-delay, NO', 'IEC 07-05-02', I.tof], ['tofc', 'Off-delay, NC', 'S00246', I.tofc]], {
    coil: ['Coil (general)', 'Operating coil of a relay (-K) or contactor (-Q). Terminals A1–A2. Its contacts carry the same designation, often on other sheets. ' + DB + ' S00305.'],
    sop: ['Slow-operating coil', 'Extra box with a cross: the relay picks up after a delay (on-delay timer coil). Listed in EN 60617 as 07-15-08.'],
    srl: ['Slow-releasing coil', 'Extra filled box: the relay drops out after a delay (off-delay timer coil). ' + DB + ' S00311.'],
    ton: ['On-delay make contact', 'Closes a set time after the coil is energised; opens at once when it is de-energised. US: NOTC. ' + DB + ' S00243.'],
    tonc: ['On-delay break contact', 'Opens a set time after the coil is energised; recloses at once when it is de-energised. US: NCTO. ' + DB + ' S00245.'],
    tof: ['Off-delay make contact', 'Closes at once when the coil is energised; opens a set time after it is de-energised. US: NOTO. Symbol 07-05-02 (IEC 60617).'],
    tofc: ['Off-delay break contact', 'Opens at once when the coil is energised; recloses a set time after it is de-energised. US: NCTC. ' + DB + ' S00246.'] });
  const F7 = () => chart('dwp', 'IEC symbols – signalling, machines & parts', [
    ['la', 'Signal lamp', '-P', I.la], ['vm', 'Voltmeter', '-P', (x, y) => I.me(x, y, 'V')], ['am', 'Ammeter', '-P', (x, y) => I.me(x, y, 'A')], ['tx', 'Transformer', '-T', I.tx],
    ['mo', 'Motor, 3-phase', '-M', I.mo], ['ge', 'Generator', '-G', I.ge], ['bat', 'Battery / cell', 'long line = +', I.bat], ['di', 'Diode', 'one-way conduction', I.di],
    ['re', 'Resistor', 'IEC rectangle', I.re], ['cap', 'Capacitor', 'two plates', I.cap], ['jn', 'Junction · crossing', 'dot = joined', I.jn], ['pe', 'Protective earth', 'PE', I.pe]], {
    la: ['Signal lamp', 'Circle with a cross. Class P (presenting information). The colour is written next to it (e.g. RD, GN).'],
    vm: ['Voltmeter', 'Indicating instrument: a circle with the unit or quantity inside. Class P.'],
    am: ['Ammeter', 'Same symbol with A. Usually fed from a current transformer on power circuits.'],
    tx: ['Transformer', 'Two overlapping circles (single-line style). Class T.'],
    mo: ['Motor', 'Circle with M; “3~” = three-phase AC. Class M.'],
    ge: ['Generator', 'Circle with G and a sine wave for AC. Class G.'],
    bat: ['Battery / cell', 'Long line = positive, short thick line = negative. Check the legend for its letter code.'],
    di: ['Diode', 'Conventional current flows in the direction of the triangle. Rectifier bridges and free-wheel diodes across DC coils use it.'],
    re: ['Resistor', 'IEC rectangle (US drawings often show a zig-zag). Letter code depends on the edition and legend.'],
    cap: ['Capacitor', 'Two parallel plates. Letter code depends on the edition and legend.'],
    jn: ['Junction and crossing', 'A dot means the wires are joined. Wires that cross without a dot are not connected.'],
    pe: ['Protective earth', 'Connection to protective earth / the hull. Terminal marked PE.'] });
  // NEMA ↔ IEC
  const F8 = () => pair('dwn', 'US (NEMA) symbols and their IEC equivalents – contacts, coils & buttons', [
    ['n-no', 'NO contact', N.no, I.no], ['n-nc', 'NC contact', N.nc, I.nc], ['n-co', 'Coil (CR = control relay)', N.coil, I.coil],
    ['n-notc', 'NOTC = on-delay NO', (x, y) => N.tc(x, y, false, false), I.ton], ['n-ncto', 'NCTO = on-delay NC', (x, y) => N.tc(x, y, true, false), I.tonc],
    ['n-noto', 'NOTO = off-delay NO', (x, y) => N.tc(x, y, false, true), I.tof], ['n-nctc', 'NCTC = off-delay NC', (x, y) => N.tc(x, y, true, true), I.tofc],
    ['n-pb', 'Push-button, NO', N.pb, I.pb], ['n-pbc', 'Push-button, NC', N.pbc, I.pbc],
    ['n-es', 'Mushroom head / E-stop', N.es, I.es], ['n-ls', 'Limit switch, NO', N.ls, I.ls], ['n-lsc', 'Limit switch, NC', N.lsc, I.lsc]], {
    'n-no': ['NO contact', 'US ladder style: two parallel lines. IEC: make contact.'],
    'n-nc': ['NC contact', 'US: two parallel lines with a diagonal. IEC: break contact.'],
    'n-co': ['Coil', 'US: a circle with letters – CR control relay, M motor starter, TR time-delay relay. IEC: a rectangle with A1–A2.'],
    'n-notc': ['NOTC – normally open, timed closed', 'Contact action is delayed after the coil is energised: closes after the set time. IEC on-delay make contact.'],
    'n-ncto': ['NCTO – normally closed, timed open', 'Opens a set time after the coil is energised. IEC on-delay break contact.'],
    'n-noto': ['NOTO – normally open, timed open', 'Closes at once; opens a set time after the coil is de-energised. IEC off-delay make contact.'],
    'n-nctc': ['NCTC – normally closed, timed closed', 'Opens at once; recloses a set time after the coil is de-energised. IEC off-delay break contact.'],
    'n-pb': ['Push-button, NO', 'US: a bar above two terminals. IEC: make contact with push actuator.'],
    'n-pbc': ['Push-button, NC', 'US: the bar bridges the terminals at rest.'],
    'n-es': ['Mushroom head', 'US: mushroom-head push-button. Used for emergency stop with a latching NC contact – IEC emergency-stop symbol.'],
    'n-ls': ['Limit switch, NO', 'US: blade with a wedge. Held-open and held-closed variants also exist – the drawing shows the state with the machine at rest.'],
    'n-lsc': ['Limit switch, NC', 'US: closed blade with a wedge. IEC: position switch break contact.'] });
  const F9 = () => pair('dwn2', 'US (NEMA) symbols and their IEC equivalents – protection, lamps & machines', [
    ['n-dis', 'Disconnect', N.dis, I.dis], ['n-cb', 'Circuit breaker', N.cb, I.cb], ['n-ol', 'Thermal overload + contact', N.th, (x, y) => I.th(x - 22, y) + I.nc(x + 30, y)],
    ['n-fu', 'Fuse', N.fu, I.fu], ['n-la', 'Pilot light (R = red)', N.la, I.la], ['n-mo', 'Motor, 3-phase', N.mo, I.mo],
    ['n-tx', 'Transformer (iron core)', N.tx, I.tx], ['n-gnd', 'Ground / earth', N.gnd, I.pe], ['n-re', 'Resistor', N.re, I.re]], {
    'n-dis': ['Disconnect', 'US: disconnect switch (DISC). IEC: disconnector.'],
    'n-cb': ['Circuit breaker', 'US: the curved line is the circuit interrupter; thermal and/or magnetic trip elements are added below it. IEC: circuit breaker.'],
    'n-ol': ['Thermal overload', 'US: heater element in the motor line and an NC contact (OL) in the control circuit. IEC: thermal overload device and its break contact (95-96).'],
    'n-fu': ['Fuse', 'US drawings use a rectangle or an S-curve. IEC: rectangle.'],
    'n-la': ['Pilot light', 'US: circle with rays; the letter gives the colour (R red, G green, A amber). IEC: lamp with the colour written next to it.'],
    'n-mo': ['Motor', 'US: circle with the leads. IEC: circle with M 3~.'],
    'n-tx': ['Transformer', 'US: windings drawn as loops with core lines. IEC single-line: two circles.'],
    'n-gnd': ['Ground', 'US “ground” = earth. On ships, check whether the legend means protective earth (hull) or a signal reference.'],
    'n-re': ['Resistor', 'US course drawings show a box with RES (H for a heating element, RH for a rheostat); a zig-zag is also common.'] });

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
    ['IEC 60617 database – symbol and application-note lookup (S-numbers, A00070 delayed action)', 'https://library.iec.ch/iec60617'],
    ['Siemens – STEP 2000 course “Basics of Control Components” (STTM-EP03G-1105), part 1 – US/NEMA symbols and abbreviations (copy hosted by distributor E&amp;M)', 'https://www.eandm.com/Products/Content/Siemens/Training/Siemens_Courses/cc_1.pdf'],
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
        'Protection is often written as IEEE C37.2 device numbers next to breakers and relays – see ' + A('protrelays.html', 'Protection Relays &amp; Coordination') + ' for the meanings.',
        'The emergency switchboard and the 230 V / 24 V systems are usually on their own sheets – follow the cross-references.']) + NOTE
    ],
    ['symbols', '🔣', 'Symbols (IEC 60617)', () =>
      '<p>The symbols below are redrawn for this guide in the IEC style used on most European and Asian ship drawings, grouped by job. Tap a symbol for its meaning; where it is given, the S-number is the symbol’s entry in the IEC 60617 database.</p>' +
      F1() + F5() + F6() + F7() + L([
        '<b>IEC 60617</b> is the international collection of graphical symbols for diagrams. It is kept as an online database by IEC TC 3 and is updated over time.',
        'Contacts are drawn in their <b>rest state</b> – de-energised coil, unoperated button or switch. “Normally open” and “normally closed” refer to that state.',
        'The small mark on the fixed contact tells you the device: bar = disconnector, cross = circuit breaker, semicircle = contactor.',
        'Timed contacts carry a “parachute” arc. The delay acts on the movement towards the centre of the arc (IEC 60617 application note A00070), so the arc’s direction tells on-delay from off-delay. The mark may be drawn on either side of the contact.',
        'Not shown because the exact shapes could not be checked against the IEC database: acoustic signals (horn, bell, buzzer), flow and foot switches, and the actuators of pressure, temperature and level switches. Use your vessel’s legend sheet for these.',
        'Device function numbers (52 = AC circuit breaker, 51 = AC time overcurrent, 32 = directional / reverse power, 87 = differential) come from IEEE C37.2 and appear on single-line diagrams and relays.']) + NOTE
    ],
    ['nema', '🇺🇸', 'NEMA / US-style symbols', () =>
      '<p>Machinery, packages and drawings from US makers and yards often use <b>NEMA-style ladder diagrams</b>: horizontal rungs between two vertical supply rails, “| |” contacts and circles for coils. The charts set each US symbol beside its IEC equivalent. They are redrawn from the symbol charts in the Siemens “Basics of Control Components” course (see Sources).</p>' +
      F8() + F9() + L([
        'US coils are circles marked with letters – CR control relay, M motor starter, TR time-delay relay. Every contact of that device carries the same letters.',
        'US timed contacts are named by what happens after the coil changes state: <b>NOTC</b> (normally open, timed closed) and <b>NCTO</b> act after energising – on-delay; <b>NOTO</b> and <b>NCTC</b> act after de-energising – off-delay.',
        'In ladder diagrams power-circuit wiring is often drawn with a heavier line and control wiring with a lighter one; a dot at a crossing means connected.',
        'The same symbol can differ between makers and drawing ages – the drawing’s own legend always wins.']) +
      H('Reading a US ladder (line) diagram') + L([
        'Read each rung from left to right – from the L1 rail through the control devices to the load and on to L2.',
        'Only <b>one control load</b> (coil, lamp) per rung, connected to the L2 side – directly or through the overload contacts. Loads are not wired in series: they would share the voltage and one failure would stop both.',
        'Control devices (buttons, switches, contacts) sit between L1 and the load. Devices in <b>series</b> must all be closed (AND); devices in <b>parallel</b> – either one is enough (OR).',
        'Rungs are numbered down the left side. Numbers next to a coil list the rungs where its contacts are – follow them to find every contact of that device.']) + NOTE
    ],
    ['abbr', '🔤', 'Abbreviations (US drawings)', () =>
      '<p>Common abbreviations on US-style control drawings, from the Siemens course list. The last column gives the <b>IEC 81346-2 main class</b> letter a European drawing would use for the same object, where it maps clearly to one of the classes in the letter-code table under Reference designations; “—” means it is not an object (a state, a direction, a quantity) or the mapping is not clear.</p>' +
      TB(['Abbr.', 'Meaning', 'IEC 81346-2 class'], [
        ['AC', 'Alternating current', '—'],
        ['ALM', 'Alarm', '—'],
        ['AM', 'Ammeter', 'P'],
        ['ARM', 'Armature', '—'],
        ['AU', 'Automatic', '—'],
        ['BAT', 'Battery', '—'],
        ['BR', 'Brake relay', 'K'],
        ['CAP', 'Capacitor', '—'],
        ['CB', 'Circuit breaker', 'Q'],
        ['CKT', 'Circuit', '—'],
        ['CONT', 'Control', '—'],
        ['CR', 'Control relay', 'K'],
        ['CT', 'Current transformer', 'B'],
        ['D', 'Down', '—'],
        ['DC', 'Direct current', '—'],
        ['DISC', 'Disconnect switch', 'Q'],
        ['DP', 'Double-pole', '—'],
        ['DPDT', 'Double-pole, double-throw', '—'],
        ['DPST', 'Double-pole, single-throw', '—'],
        ['DT', 'Double throw', '—'],
        ['F', 'Forward', '—'],
        ['FREQ', 'Frequency', '—'],
        ['FTS', 'Foot switch', 'S'],
        ['FU', 'Fuse', 'F'],
        ['GEN', 'Generator', 'G'],
        ['GRD', 'Ground (earth)', '—'],
        ['HOA', 'Hand / Off / Auto selector switch', 'S'],
        ['IC', 'Integrated circuit', '—'],
        ['INTLK', 'Interlock', '—'],
        ['IOL', 'Instantaneous overload', 'F'],
        ['JB', 'Junction box', 'X'],
        ['LS', 'Limit switch', 'B'],
        ['LT', 'Lamp', 'P'],
        ['M', 'Motor starter', 'Q'],
        ['MN', 'Manual', '—'],
        ['MSP', 'Motor starter protector', 'Q'],
        ['MTR', 'Motor', 'M'],
        ['NC', 'Normally closed', '—'],
        ['NEG', 'Negative', '—'],
        ['NEUT', 'Neutral', '—'],
        ['NO', 'Normally open', '—'],
        ['OHM', 'Ohmmeter', 'P'],
        ['OL', 'Overload', 'F'],
        ['PB', 'Pushbutton', 'S'],
        ['PH', 'Phase', '—'],
        ['POS', 'Positive', '—'],
        ['PRI', 'Primary', '—'],
        ['PS', 'Pressure switch', 'B'],
        ['R', 'Reverse', '—'],
        ['REC', 'Rectifier', 'T'],
        ['RES', 'Resistor', '—'],
        ['RH', 'Rheostat', '—'],
        ['S', 'Switch', 'Q / S'],
        ['SEC', 'Secondary', '—'],
        ['SOL', 'Solenoid', 'M'],
        ['SP', 'Single-pole', '—'],
        ['SPDT', 'Single-pole, double-throw', '—'],
        ['SPST', 'Single-pole, single-throw', '—'],
        ['SS', 'Selector switch', 'S'],
        ['SSW', 'Safety switch', 'Q'],
        ['T', 'Transformer', 'T'],
        ['TB', 'Terminal board', 'X'],
        ['TD', 'Time delay', '—'],
        ['THS', 'Thermostat switch', 'B'],
        ['TR', 'Time-delay relay', 'K'],
        ['U', 'Up', '—'],
        ['UV', 'Under voltage', '—'],
        ['VFD', 'Variable frequency drive', 'T'],
        ['XFR', 'Transformer', 'T']]) +
      L(['The IEC column is a guide derived from the class purposes in the table under Reference designations – not a translation given by either source. Check the legend of the actual drawing.',
        'Some letters mean different things in each style: on US drawings <b>M</b> is the motor starter (contactor) and <b>F</b>/<b>R</b> may be forward/reverse; in IEC 81346-2, M is a motor or other driving object and F is a protective device.']) + NOTE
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
      sourceList(SRC)
    ]
  ];
  ETO.page({
    title: 'Electrical Drawings & Symbols (Guide)', icon: '📐', accent: '#4338ca',
    subtitle: 'How to read a ship’s electrical drawings: drawing types, single-line diagrams, IEC symbols grouped by job, US / NEMA symbols beside their IEC equivalents, US abbreviations, reference designations and letter codes, wire / terminal / cable numbering, and tracing a control circuit step by step.',
    refs: ['IEC 60617', 'IEC 81346-2', 'IEC 61082-1', 'IEEE C37.2', 'NEMA-style ladder symbols'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
