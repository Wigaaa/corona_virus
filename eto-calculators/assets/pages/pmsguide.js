(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const FIG2 = () => { const D = ETO.D; return ETO.fig({ id: 'parch', title: 'PMS architecture (redundant, two sections)', w: 820, h: 375, minw: 660,
  svg: D.box(170, 15, 150, 50, 'Operator station', 'IAS / HMI', 'hmi', '', 'alt') + D.box(500, 15, 150, 50, 'Operator station', 'IAS / HMI', 'hmi', '', 'alt') +
    D.hs('net', `<rect class="hit" x="40" y="86" width="680" height="32"/><line class="w" x1="40" y1="95" x2="700" y2="95"/><line class="w dsh" x1="40" y1="110" x2="700" y2="110"/>`) + D.t(705, 99, 'Network A', 'bs', 'start') + D.t(705, 115, 'Network B', 'bs', 'start') +
    D.w('245,65 245,110') + D.dot(245, 95) + D.dot(245, 110) + D.w('575,65 575,110') + D.dot(575, 95) + D.dot(575, 110) +
    D.w('200,95 200,145') + D.dot(200, 95) + D.dot(200, 110) + D.w('530,95 530,145') + D.dot(530, 95) + D.dot(530, 110) +
    D.box(150, 145, 170, 50, 'PMS controller', 'section A', 'ctrl') + D.box(480, 145, 170, 50, 'PMS controller', 'section B', 'ctrl') +
    D.box(20, 145, 110, 50, 'Switchboard I/O', 'section A', 'io') + D.w('130,170 150,170') + D.box(690, 145, 110, 50, 'Switchboard I/O', 'section B', 'io') + D.w('650,170 690,170') +
    D.box(60, 245, 120, 50, 'Genset ctrl', 'DG1', 'gc', '', 'grn') + D.box(190, 245, 120, 50, 'Genset ctrl', 'DG2', 'gc', '', 'grn') +
    D.box(480, 245, 120, 50, 'Genset ctrl', 'DG3', 'gc', '', 'grn') + D.box(610, 245, 120, 50, 'Genset ctrl', 'DG4', 'gc', '', 'grn') +
    D.w('235,195 235,220 120,220 120,245') + D.w('235,220 250,220 250,245') + D.w('565,195 565,220 540,220 540,245') + D.w('565,220 670,220 670,245') +
    D.box(60, 320, 250, 44, '24 V DC control power A', 'UPS / battery – group A', 'upsa', '', 'red') + D.box(480, 320, 250, 44, '24 V DC control power B', 'UPS / battery – group B', 'upsb', '', 'red') +
    `<path class="w dsh" style="stroke:#dc2626" d="M120 295V320M250 295V320M60 342H10V170H20M10 205H140V185H150M540 295V320M670 295V320M730 342H810V170H800M810 205H660V185H650"/>` +
    D.t(410, 342, '– – red: 24 V supply', 'bs'),
  keys: {
    hmi: ['Operator stations (IAS / HMI)', 'Mimic, mode selection, set-points, alarms, events and trends. Several stations so one failure does not remove control.'],
    net: ['Redundant network', 'Controller-to-controller and controller-to-IAS communication, often duplicated (A / B). Loss of one network must alarm.'],
    ctrl: ['PMS controllers / PLCs', 'Plant logic: start / stop, standby, blackout recovery, load shedding, bus-tie control. One per switchboard section on redundant plants.'],
    gc: ['Genset controllers', 'One per generator: synchronising, kW / kVAr sharing, generator protection, start / stop sequence, breaker control.'],
    io: ['Switchboard I/O', 'Breaker status (open / closed / tripped / ready), close and trip commands, spring charged, bus voltage. Critical commands hardwired.'],
    upsa: ['Control power A', '24 V DC from UPS / battery group A to the section A controller, its genset controllers and I/O (red dashed). Loss must alarm.'],
    upsb: ['Control power B', 'Separate group B supply – a failure of one 24 V system leaves the other section in control.'] } }); };
  const FIG3 = () => { const D = ETO.D; return ETO.fig({ id: 'shed', title: 'Preferential trip – shedding load in stages', w: 820, h: 250, minw: 600,
  svg: D.t(60, 70, 'Generator load', 'zn', 'start') +
    D.hs('ess', `<rect class="blk seg" data-p="ess" x="60" y="85" width="240" height="56" rx="6"/>` + D.t(180, 118, 'Essential', 'bl')) +
    D.hs('s3', `<rect class="blk seg" data-p="s3" x="300" y="85" width="60" height="56" rx="6"/>` + D.t(330, 118, 'S3', 'bl')) +
    D.hs('s2', `<rect class="blk seg" data-p="s2" x="360" y="85" width="55" height="56" rx="6"/>` + D.t(381, 118, 'S2', 'bl')) +
    D.hs('s1', `<rect class="blk seg" data-p="s1" x="415" y="85" width="65" height="56" rx="6"/>` + D.t(447, 118, 'S1', 'bl')) +
    `<g data-v="ov"><rect class="ovl" x="400" y="80" width="80" height="66" rx="6"/></g><g data-v="ov2"><rect class="ovl" x="400" y="80" width="15" height="66" rx="4"/></g>` +
    D.hs('cap', `<g data-v="c2"><line class="cap" x1="740" y1="50" x2="740" y2="175"/>${D.t(740, 195, 'capacity – 2 sets', 'lb')}</g><g data-v="c1"><line class="cap" x1="400" y1="50" x2="400" y2="175"/>${D.t(400, 195, 'capacity – 1 set', 'lb')}</g>`) +
    D.t(60, 230, 'S1 = least important (galley, laundry, AC) · S3 = last non-essential group · essential services are never shed', 'bs', 'start'),
  steps: [
    { t: 'Two sets on line', d: 'Total load is well inside the capacity of the running generators.', live: ['ess', 's3', 's2', 's1'], show: ['c2'] },
    { t: 'One set trips', d: 'Capacity halves – the remaining set is overloaded (red). Fast load reduction and preferential trip must act before its own protection trips it.', live: ['ess', 's3', 's2', 's1'], show: ['c1', 'ov'] },
    { t: 'Stage 1 trips', d: 'Approx. 100–105 % generator current or kW for around 5 s: the least important loads (galley, laundry, accommodation AC) are tripped. Still slightly overloaded.', live: ['ess', 's3', 's2'], show: ['c1', 'ov2'] },
    { t: 'Stage 2 trips', d: 'Overload persists, further delay: the next non-essential group is tripped. The load is now within one set’s capacity – essential services never stopped. Start the standby set, then reconnect shed loads.', live: ['ess', 's3'], show: ['c1'] }],
  keys: {
    ess: ['Essential services', 'Steering, propulsion auxiliaries, navigation, fire-fighting – never shed.'],
    s1: ['Stage 1', 'Least important loads (e.g. galley, laundry, accommodation heating / AC) – tripped first.'],
    s2: ['Stage 2', 'Further non-essential groups, workshop, deck machinery not in use.'],
    s3: ['Stage 3', 'Remaining non-essential loads as defined in the trip list.'],
    cap: ['Available capacity', 'What the running generators can supply (drawn to scale: two equal sets = twice one set). When a set trips this line jumps left – load above it must go quickly.'] } }); };
  const FIG = () => { const D = ETO.D; return ETO.fig({ id: 'bo', title: 'Blackout recovery – step by step', w: 760, h: 400, minw: 580,
  svg: D.bush(50, 480, 150, 'msb', 'msb', 'Main switchboard') +
    D.gen(110, 45, 'DG1', 'g', 'g1') + D.brk(110, 64, 150, 'acb', 'b1', 'g1') +
    D.gen(240, 45, 'DG2', 'g', 'g2') + D.brk(240, 64, 150, 'acb', 'b2', 'g2') +
    D.gen(370, 45, 'DG3 (standby)', 'sb', 'g3') + D.brk(370, 64, 150, 'acb', 'b3', 'g3') +
    D.brk(100, 150, 232, 'ld', 'l1', 'ld1') + D.box(50, 232, 100, 44, 'Essential', 'loads', 'ess', 'ld1') +
    D.brk(230, 150, 232, 'ld', 'l2', 'ld2') + D.box(180, 232, 100, 44, 'Non-essential', 'loads', 'non', 'ld2') +
    D.brk(450, 150, 300, 'ic', 'bic', 'ic') +
    D.bush(430, 730, 300, 'esb', 'esb', '') + D.t(730, 288, 'ESB', 'zn', 'end') +
    D.gen(640, 200, 'EDG', 'edg', 'edg') + D.brk(640, 219, 300, 'edgb', 'be', 'edg') +
    D.brk(530, 300, 352, 'emb', '', 'em') + D.box(475, 352, 110, 40, 'Emergency', 'services', 'em', 'em'),
  steps: [
    { t: 'Normal service', d: 'DG1 and DG2 on line, DG3 on standby. The ESB is fed from the MSB through the interconnector.', live: ['msb', 'g1', 'g2', 'ld1', 'ld2', 'ic', 'esb', 'em'], open: ['b3', 'be'] },
    { t: 'Blackout – dead bus', d: 'Generator breakers trip and the main bus is dead. The interconnector opens so the ESB can be fed from the emergency side.', live: [], open: ['b1', 'b2', 'b3', 'bic', 'be', 'l1', 'l2'] },
    { t: 'EDG feeds the ESB', d: 'The emergency generator starts automatically and connects to the ESB – SOLAS: within 45 s. Emergency services are back.', live: ['edg', 'esb', 'em'], open: ['b1', 'b2', 'b3', 'bic', 'l1', 'l2'] },
    { t: 'Standby set closes on the dead bus', d: 'PMS starts the standby set(s). The first set ready gets dead-bus closing permission and energises the main bus.', live: ['g3', 'msb', 'edg', 'esb', 'em'], open: ['b1', 'b2', 'bic', 'l1', 'l2'] },
    { t: 'Next set synchronises', d: 'Further sets are synchronised to the live bus and share load before large consumers return.', live: ['g3', 'g2', 'msb', 'edg', 'esb', 'em'], open: ['b1', 'bic', 'l1', 'l2'] },
    { t: 'Essential consumers restart', d: 'Essential consumers restart first, in stages, so the sets are not overloaded. Check the load on the running sets before going further.', live: ['g3', 'g2', 'msb', 'ld1', 'edg', 'esb', 'em'], open: ['b1', 'bic', 'l2'] },
    { t: 'Non-essential consumers', d: 'When the PMS shows enough available power (start another set if needed), non-essential consumers are reconnected.', live: ['g3', 'g2', 'msb', 'ld1', 'ld2', 'edg', 'esb', 'em'], open: ['b1', 'bic'] },
    { t: 'ESB back on the MSB', d: 'The ESB is transferred back to the main supply through the interconnector and the EDG is disconnected (then stops after its cool-down). Find the cause before resetting the tripped set.', live: ['g3', 'g2', 'msb', 'ld1', 'ld2', 'ic', 'esb', 'em'], open: ['b1', 'be'] }],
  keys: {
    g: ['Running generator', 'On line and sharing load. After a blackout it is restarted or kept as standby once the trip cause is known.'],
    sb: ['Standby generator', 'Selected by the PMS to start first on blackout or on load-dependent start.'],
    acb: ['Generator breaker', 'Closes only onto a synchronised bus – or onto a dead bus when the PMS gives dead-bus closing permission (one set only).'],
    msb: ['Main bus', 'Dead after a blackout until the first set closes on it.'],
    ld: ['Consumer breaker', 'Tripped or held off during the blackout, then restarted in sequence.'],
    ess: ['Essential consumers', 'Steering, lubricating oil and cooling pumps, etc. – restarted first by the sequential restart.'],
    non: ['Non-essential consumers', 'Also shed first by preferential trip on overload.'],
    ic: ['Interconnector', 'MSB → ESB feeder; opens on loss of main power and recloses when the main supply is back.'],
    esb: ['Emergency switchboard', 'Kept alive by the EDG during the blackout.'],
    edg: ['Emergency generator', 'Automatic start and connection to the ESB within 45 s (SOLAS).'],
    edgb: ['Emergency generator breaker', 'Closes automatically on the dead ESB; interlocked so the EDG is not paralleled with the main supply in normal service. Opens when the ESB is transferred back.'],
    emb: ['Emergency services feeder', 'Fed from the ESB – stays supplied through the whole blackout once the EDG is on line.'],
    em: ['Emergency services', 'Emergency lighting, fire pump, steering (part), radio and alarm systems.'] } }); };
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const SYF = () => { const D = ETO.D, cx = 200, cy = 190, r = 120, rd = Math.PI / 180;
    const P = (a, rr = r) => [cx + rr * Math.sin(a * rd), cy - rr * Math.cos(a * rd)].map(n => n.toFixed(1));
    const ptr = a => { const [x, y] = P(a, r - 14); return `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#dc2626" stroke-width="5" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="9" fill="var(--ink)"/>`; };
    const arc = (a1, a2) => { const [x1, y1] = P(a1, r + 22), [x2, y2] = P(a2, r + 22); return `<path class="ar" d="M${x1} ${y1}A${r + 22} ${r + 22} 0 0 ${a2 > a1 ? 1 : 0} ${x2} ${y2}" marker-end="url(#ah)"/>`; };
    const [w1x, w1y] = P(-10), [w2x, w2y] = P(10);
    const ticks = Array.from({ length: 12 }, (_, i) => { const [x1, y1] = P(i * 30, r - 8), [x2, y2] = P(i * 30, r); return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--ink-2)" stroke-width="2"/>`; }).join('');
    const pane = (t1, t2, t3, t4, cls) => D.t(430, 96, t1, 'lb', 'start') + D.t(430, 124, t2, 'lb', 'start') + D.t(430, 152, t3, 'lb', 'start') + D.t(430, 196, t4, cls || 'bl', 'start');
    return ETO.fig({ id: 'psy', title: 'Synchroscope – bringing the incoming generator into the closing window (typical values)', w: 860, h: 380, minw: 680,
      svg: D.hs('dial', `<circle cx="${cx}" cy="${cy}" r="${r}" fill="var(--card)" stroke="var(--ink-2)" stroke-width="2.4"/>` + `<path d="M${cx} ${cy}L${w1x} ${w1y}A${r} ${r} 0 0 1 ${w2x} ${w2y}Z" fill="color-mix(in srgb,#2563eb 22%,var(--card))"/>` + ticks) +
        D.t(cx, cy - r - 54, 'in phase (12 o’clock)', 'bs') + D.t(cx - r - 10, cy + 5, 'SLOW', 'lb', 'end') + D.t(cx + r + 10, cy + 5, 'FAST', 'lb', 'start') + D.t(cx, cy + 50, 'closing window ±10°', 'bs') +
        D.t(430, 60, 'INCOMING GENERATOR vs BUS (EXAMPLE)', 'zn', 'start') +
        `<g data-v="a">` + ptr(-110) + arc(-60, -100) + pane('Δf = −0.5 Hz (incoming slower)', 'ΔV = 3 %', 'Pointer turns anticlockwise', 'Raise speed (governor)') + `</g>` +
        `<g data-v="b">` + ptr(-60) + arc(-100, -60) + pane('Δf = +0.2 Hz (incoming slightly faster)', 'ΔV = 2 %', 'Pointer turns slowly clockwise', 'Good – wait for 12 o’clock') + `</g>` +
        `<g data-v="c">` + ptr(-7) + arc(-40, -10) + pane('Δf = +0.2 Hz → 72 °/s', 'Breaker closing time 0.1 s → 7°', 'Close command just before 12', 'CLOSE now', 'warn') + `</g>` +
        `<g data-v="d">` + ptr(0) + pane('Breaker closed', 'Pointer stops at 12 o’clock', 'Generator picks up load', 'Share load – then check kW / kVAr') + `</g>`,
      steps: [
        { t: 'Incoming too slow', d: 'The pointer turns anticlockwise (SLOW): the incoming generator frequency is below the bus. Raise its speed with the governor.', show: ['a'] },
        { t: 'Slightly fast – right direction', d: 'Turn the speed so the pointer moves slowly clockwise (FAST). The guide’s typical window is about 0.1–0.3 Hz with the incoming set slightly faster, so it picks up load after closing, and a voltage difference of about 2–5 %.', show: ['b'] },
        { t: 'Close just before 12 o’clock', d: 'Give the close command a little before 12 o’clock to allow for the breaker closing time. Example arithmetic: 0.2 Hz slip = 0.2 × 360 = 72° per second; with 0.1 s closing time the pointer moves 7.2°, so close about 7° before 12. The check-synchronising relay blocks closing outside its limits.', show: ['c'] },
        { t: 'Closed', d: 'The pointer stops at 12 o’clock. The new set takes some load; share kW with the governors and check that kVAr and current are shared too.', show: ['d'] }],
      keys: { dial: ['Synchroscope', 'Shows the phase angle between incoming generator and bus. Rotation speed = slip frequency; clockwise = incoming faster (FAST). The blue sector shows a ±10° closing window as an example – use the settings on board.'] } }); };
  const NOTE = '<p>General guidance only – values shown are typical. The PMS maker’s manuals and settings lists, the vessel’s FMEA and operating documents (incl. DP FMEA / ASOG where applicable) and class rules always govern.</p>';

  const S = [
    ['overview', '🧠', 'Overview', () =>
      `<p>The <b>Power Management System (PMS)</b> is the automation that keeps the ship’s electrical plant <b>available, stable and economical</b>. It decides how many generators run, starts and connects them, shares the load between them, protects the plant against overload and blackout, and restores power automatically if a blackout does occur.</p>` +
      H('Main purposes') + L([
        '<b>Availability</b> – always enough online power plus a reserve for the next load step or the loss of one generator.',
        '<b>Blackout prevention</b> – load-dependent start, heavy-consumer control, preferential trip / load shedding, fast load reduction.',
        '<b>Blackout recovery</b> – automatic start of standby sets, dead-bus closing and sequential restart of essential consumers.',
        '<b>Economy</b> – stops surplus generators at low load, keeps running sets in an efficient load range, shares load evenly.',
        '<b>Operator support</b> – one HMI / IAS view of generators, breakers, loads and alarms; fewer manual actions in critical moments.']) +
      H('Where the PMS sits') + TB(['Level', 'Typical equipment', 'Role'], [
        ['Engine / genset', 'Engine control and safety system, governor, AVR', 'Runs the engine at speed and voltage; local protection and shutdowns'],
        ['Generator panel / switchboard', 'Breakers, protection relays, synchroniser, load-sharing unit, metering', 'Connects the set to the bus and protects it'],
        ['PMS', 'PMS controllers / PLCs or integrated genset controllers', 'Plant-level decisions: start / stop, standby, sync, sharing, shedding, blackout recovery'],
        ['IAS / HMI', 'Alarm and monitoring system, operator stations', 'Operator interface, alarms, trends, event log']]) +
      `<p>Related pages: ${A('plant.html', 'Power Plant &amp; Load Balance')}, ${A('pmssim.html', 'PMS / blackout simulator')}, ${A('dieselgen.html', 'Diesel Generators guide')} (governor, AVR, engine side), ${A('switchboards.html', 'Main &amp; Emergency Switchboards guide')}, ${A('dpsystem.html', 'DP System guide')}.</p>` + NOTE
    ],
    ['arch', '🏗️', 'Architecture', () =>
      FIG2() + TB(['Component', 'Function', 'Redundancy / notes (typical)'], [
        ['PMS controllers / PLCs', 'Plant logic: start / stop, standby, blackout, shedding, bus-tie control', 'One controller per switchboard section on DP / redundant plants; dual CPUs or hot-standby on some designs'],
        ['Genset controllers', 'Per-generator unit: sync, kW / kVAr sharing, generator protection, start / stop sequence, breaker control', 'One per generator, powered from that generator’s redundancy group'],
        ['Switchboard I/O', 'Breaker status (open / closed / tripped / ready), close and trip commands, spring charged, bus voltage', 'Hardwired I/O for critical commands; split per section'],
        ['Measurement', 'CTs and VTs feeding transducers or the genset controller (kW, kVAr, V, Hz, I)', 'Each generator measured independently'],
        ['Network', 'Controller-to-controller and controller-to-IAS communication (often redundant Ethernet or fieldbus)', 'Dual network A / B; loss of network must not stop basic generator operation'],
        ['HMI / IAS integration', 'Mimic, mode selection, set-points, alarms, events, trends', 'Several operator stations; local panels on the switchboard as back-up'],
        ['Power supply', '24 V DC to controllers and I/O from UPS or battery-backed supplies', 'Separate supply per section; must survive a blackout'],
        ['Back-up / manual means', 'Manual sync (synchroscope, check-synch relay), manual governor raise / lower, local breaker control', 'Required so the plant can be operated if the PMS fails']]) +
      H('Design principles') + L([
        '<b>Distributed</b> – each switchboard section and generator has its own control; a fault in one controller should only affect its own section.',
        '<b>Fail-safe</b> – on PMS failure the running generators stay connected and keep sharing (usually by droop or a back-up sharing line); no automatic trips because of a lost signal.',
        '<b>Hardwired safety</b> – generator protection, preferential trips and emergency stops are normally hardwired or in protection relays, not only in software.',
        'Redundancy of PMS, supplies and networks must follow the same <b>redundancy groups</b> as the power plant (see the FMEA).',
        'Software, settings and I/O changes only under <b>Management of Change</b>, with backups before and after.']) + NOTE
    ],
    ['startstop', '▶️', 'Generator start/stop & standby', () =>
      H('Load-dependent start / stop') + L([
        'The PMS compares online load with online capacity. When load exceeds the <b>start limit</b> for a set time, it starts the next standby generator; when load falls below the <b>stop limit</b> for a longer time, it stops the surplus set.',
        'A <b>dead band</b> between start and stop limits and time delays prevent hunting (repeated start / stop).',
        'The stop check is predictive: a set is only stopped if the remaining sets would still be below the start limit after it leaves.',
        'Start may also be triggered by <b>available power</b> (spinning reserve) falling below a set kW value, rather than a percentage.']) +
      TB(['Setting', 'Typical value', 'Comment'], [
        ['Load-dependent start', 'Approx. 80–90 % of online capacity, delay 5–30 s', 'Faster stage at higher load, e.g. 95 % with a few seconds'],
        ['Load-dependent stop', 'Approx. 40–60 % (calculated after stop), delay several minutes', 'Long delay avoids stopping before the next load comes'],
        ['Minimum generators online', 'Set per operating mode (sea, manoeuvring, port, DP)', 'Manoeuvring and DP often require more sets'],
        ['Spinning reserve', 'At least the largest expected load step or the loss of one set', 'DP: defined by the FMEA / worst-case failure'],
        ['Start failure', 'Typically 2–3 start attempts, then next standby is started', 'Alarm “start failure” and set removed from standby']]) +
      H('Standby selection & priority') + L([
        'The operator assigns a <b>priority (start sequence)</b>: 1st standby, 2nd standby, etc. Some systems rotate priority by running hours.',
        'A generator is only <b>available</b> as standby when it is in AUTO / remote, has no active shutdown or trip, is ready to start (preheated, LO priming, start air or battery OK) and its breaker is ready (racked in, spring charged, not tripped).',
        'Common causes of “no standby available”: local / manual switch position, shutdown not reset, breaker tripped or racked out, preheat off.',
        'Stopping: the PMS unloads the set (ramps load to the others), opens the breaker, then runs a cool-down period before stopping the engine.']) + NOTE
    ],
    ['sync', '🔄', 'Synchronising & load sharing', () =>
      H('Automatic synchronising') + L([
        'The synchroniser matches the incoming generator’s <b>frequency, voltage and phase angle</b> to the bus by sending raise / lower signals to the governor and AVR.',
        'Breaker close is commanded in advance (allowing for breaker closing time) so contacts close near zero phase difference.',
        'An independent <b>check-synchronising relay</b> (synch-check) normally blocks closing outside limits.',
        'Phase sequence must be correct – it is verified at commissioning and after any work on cables or VTs.']) +
      TB(['Sync parameter', 'Typical window'], [
        ['Frequency difference', 'Approx. 0.1–0.3 Hz, incoming slightly faster so it picks up load'],
        ['Voltage difference', 'Approx. 2–5 % of nominal'],
        ['Phase angle at close', 'Approx. within 5–10 electrical degrees'],
        ['Sync time-out', 'Typically 30–120 s, then alarm “synchronising failure”']]) +
      SYF() +
      H('Active power (kW) sharing') + L([
        '<b>Isochronous load sharing</b> – genset controllers or load-sharing units communicate (analogue sharing lines or network) and hold frequency constant while sharing kW equally or in proportion to rating.',
        '<b>Droop</b> – each governor reduces speed with load (typically 3–5 % droop); sets share in proportion to their droop settings. PMS may trim frequency back to nominal by shifting all droop lines (frequency control).',
        'Many plants use droop as the <b>fall-back</b> mode if the PMS or sharing network fails, so the sets continue to share safely.',
        'Asymmetric sharing (one set base-loaded) may be used for engine reasons, e.g. to avoid low load on one engine.']) +
      H('Reactive power (kVAr) sharing') + L([
        'Shared by AVR <b>voltage droop</b> (reactive droop compensation via a CT) or by cross-current / network-based kVAr sharing.',
        'Unequal kVAr shows as unequal current and power factor at equal kW – check AVR droop settings and CT wiring.',
        'Loss of excitation on one set causes it to absorb kVAr from the others; protection must detect it.']) +
      `<p>Governor and AVR details: ${A('dieselgen.html', 'Diesel Generators guide')}.</p>` + NOTE
    ],
    ['shed', '✂️', 'Load shedding, preferential trip & heavy consumers', () =>
      H('Heavy consumer start request / blocking') + L([
        'Large consumers (bow thrusters, cargo pumps, compressors, cranes, reefer groups) send a <b>start request</b> to the PMS with their expected kW.',
        'The PMS checks <b>available power</b>. If enough, it gives a start permission; if not, it starts more generators first and grants permission when they are online.',
        'If power cannot be made available (no standby), the start remains <b>blocked</b> and an alarm or indication is given.',
        'Some consumers also report running load continuously so the PMS can reserve power for them.']) +
      FIG3() + H('Preferential trip / load shedding') + L([
        'On generator overload (current or kW) or low frequency, non-essential consumers are tripped in <b>stages</b> to keep the essential ones running.',
        'Stage 1 trips the least important loads (e.g. galley, laundry, AC compressors); later stages trip further non-essential groups. Essential services (steering, propulsion auxiliaries, navigation, fire-fighting) are never shed.',
        'Preferential trips are usually <b>hardwired</b> from the generator protection / overcurrent relay with time delays, independent of PMS software.',
        'Reconnection of shed loads is manual or a controlled automatic sequence once power is restored.']) +
      TB(['Stage', 'Typical trigger', 'Typical consumers'], [
        ['Stage 1', 'Approx. 100–105 % generator current or kW, delay around 5 s', 'Galley, laundry, accommodation heating / AC'],
        ['Stage 2', 'Overload persists, further delay (e.g. 10 s)', 'Further non-essential groups, workshop, deck machinery not in use'],
        ['Stage 3', 'Overload persists or low frequency', 'Remaining non-essential loads as defined in the trip list'],
        ['Fast load reduction', 'Generator trip or breaker open signal, within milliseconds', 'Thrusters / propulsion drives phase-back, large VFD loads']]) +
      H('Fast load reduction & thruster phase-back') + L([
        'On diesel-electric and DP vessels, propulsion and thruster drives are the biggest loads. When a generator trips, the PMS (or a hardwired signal) instantly commands the drives to <b>reduce power</b> to what the remaining sets can carry.',
        '<b>Frequency- or power-based limitation</b>: drives also reduce load by themselves if bus frequency falls or available power is low, before generators overload.',
        'This is much faster than starting a standby set, so it is the main defence against a cascade blackout.']) + NOTE
    ],
    ['blackout', '⚫', 'Blackout prevention & recovery', () =>
      FIG() + H('Prevention layers') + L([
        'Enough online power and spinning reserve (load-dependent start, minimum sets per mode).',
        'Heavy-consumer start control.',
        'Fast load reduction and thruster / propulsion power limitation.',
        'Staged preferential trip.',
        'Generator protection that trips the <b>faulty</b> set and not the healthy ones (faulty governor / AVR detection).',
        'Bus-tie opening to split the plant before a fault spreads (closed-bus DP plants).']) +
      H('Blackout recovery sequence (typical)') + L([
        '<b>1.</b> Dead bus detected (no voltage on a section for a short confirmation time). Emergency generator starts and feeds the ESB (SOLAS: within 45 s).',
        '<b>2.</b> PMS sends start to standby generator(s); several may be started in parallel.',
        '<b>3.</b> The first set to reach rated speed and voltage gets <b>dead-bus closing</b> permission – only one breaker may close on a dead bus (interlocked to prevent two unsynchronised closings).',
        '<b>4.</b> Further sets synchronise to the live bus normally.',
        '<b>5.</b> Essential consumers restart automatically by <b>sequential restart</b> (time-staggered groups) to avoid a large inrush step; propulsion / thrusters are released when enough power is online.',
        '<b>6.</b> ESB to MSB transfer / interconnector restored per switchboard design.']) +
      TB(['Item', 'Typical value'], [
        ['Dead-bus confirmation time', 'Approx. 1–3 s'],
        ['Standby set to bus', 'Approx. 30–45 s for a pre-heated medium / high-speed set'],
        ['Sequential restart steps', 'Groups a few seconds apart'],
        ['Requirement source', 'SOLAS II-1, class rules for automatic restart and unattended machinery']]) +
      H('Why recovery fails') + L(['Standby set not in AUTO or with an unreset shutdown.', 'Breaker tripped, not spring-charged or with undervoltage coil not energised.', 'PMS / genset controller 24 V DC supply lost in the blackout.', 'The original fault still present, so the plant blacks out again.']) + NOTE
    ],
    ['modes', '🎛️', 'Modes, bus-ties & shore connection', () =>
      TB(['Mode', 'What the PMS does', 'Operator does'], [
        ['Auto', 'All functions active: load-dependent start / stop, standby, sync, sharing, blackout recovery', 'Sets priorities and limits, monitors'],
        ['Semi-auto', 'Operator orders start / stop or connect / disconnect; PMS carries out sync and sharing', 'Decides which set to run'],
        ['Manual', 'PMS functions off for that set; generator is not a standby', 'Starts, synchronises (synchroscope) and adjusts load by hand'],
        ['Local', 'Control only from the engine or switchboard local panel', 'Maintenance, testing, emergency operation']]) +
      L(['A generator in manual or local is normally <b>not counted</b> as standby – a common hidden reason for failed blackout recovery.', 'Operating modes may also be plant modes (sea, manoeuvring, harbour, DP, cargo) that set minimum sets and limits.']) +
      H('Bus-tie control (open / closed bus)') + L([
        'The PMS may open and close bus-ties, synchronising the two sections across the bus-tie breaker before closing.',
        '<b>Closed bus</b> – one common bus, fewer generators online and better efficiency; the PMS must handle load sharing across sections and the plant needs protection against fault propagation.',
        '<b>Open bus</b> – each section runs independently with its own generators, sharing and standby logic; a fault stays in one section.',
        'On fault (short circuit, severe frequency or voltage deviation) the bus-tie is opened fast by protection to save the healthy section.']) +
      H('Shore connection mode') + L([
        'Shore supply is connected to a dead bus, or with short-time parallel (synchronised) transfer only where the system and shore are designed and approved for it.',
        'Interlocks prevent shore breaker and generator breakers from closing together unless parallel transfer is approved.',
        'PMS load-dependent start and blackout start are disabled or adapted in shore mode; on loss of shore power the PMS may start generators automatically (design-dependent).',
        'Check phase sequence, voltage, frequency and earthing system before connecting (see high-voltage shore connection rules where applicable).']) +
      `<p>Switchboard layout and interlocks: ${A('switchboards.html', 'Main &amp; Emergency Switchboards guide')}.</p>` + NOTE
    ],
    ['dp', '🛰️', 'DP vessel specifics', () =>
      L([
        'On DP vessels the PMS is part of the DP system; its redundancy, supplies and networks follow the <b>DP redundancy groups</b> and are analysed in the DP FMEA.',
        'The DP control system and PMS exchange <b>available power</b> and power limits so thrust allocation never demands more than the plant can supply.',
        'Fast load reduction and thruster phase-back are key to surviving the <b>worst-case failure</b> (e.g. loss of one section or several generators).',
        '<b>Closed-bus DP</b> requires advanced generator protection (detecting faulty governor / AVR, over / under excitation, load-sharing faults) and proven ride-through, normally verified by tests in DP trials.',
        'Minimum generators online and bus configuration are defined in the CAM / TAM tables and ASOG – the ETO must not change PMS modes during DP without DPO agreement.',
        'Blackout recovery on DP must restore thrusters quickly and in an orderly way; the time is tested in DP trials.']) +
      `<p>See ${A('dpsystem.html', 'DP System guide')} for redundancy groups, FMEA and ASOG.</p>` + NOTE
    ],
    ['protection', '🛡️', 'Protection supervision & alarms', () =>
      TB(['Function', 'Purpose', 'Typical setting / note'], [
        ['Reverse power', 'Detects a set being motored (engine failure, fuel loss)', 'Approx. 8–15 % of rated kW for diesel sets, delay a few seconds'],
        ['Overcurrent / short circuit', 'Protects alternator and cables', 'Coordinated with preferential trip and feeder breakers (selectivity)'],
        ['Over / under frequency', 'Governor fault or overload', 'Alarm and trip limits with delays per class and maker'],
        ['Over / under voltage', 'AVR fault', 'Alarm and trip limits with delays'],
        ['Current / load unbalance between sets', 'Detects poor kW or kVAr sharing', 'Alarm when deviation exceeds a set percentage'],
        ['Faulty governor detection', 'Identifies the set that takes too much or too little kW compared to the others', 'Trips or disconnects the faulty set, not the healthy ones'],
        ['Faulty AVR detection', 'Identifies over- or under-excitation (kVAr imbalance, loss of excitation)', 'Important on closed-bus plants'],
        ['Breaker failure', 'Breaker fails to open or close on command', 'Alarm; may trip upstream or block automatic sequences']]) +
      H('Typical PMS alarms') + L(['Start failure / sync failure / breaker close failure.', 'No standby available.', 'Load-sharing deviation, kW or kVAr unbalance.', 'Heavy consumer blocked.', 'Preferential trip activated.', 'Network or controller fault, 24 V supply fault.', 'Bus frequency / voltage high or low.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'The <b>single-line diagram</b>, sections, bus-ties, shore connection and which consumers are on which section.',
        'PMS <b>settings list</b>: start / stop limits and delays, standby rules, preferential trip stages, heavy consumer values, sync windows.',
        'How a generator becomes “available” as standby – and every reason it may not be.',
        'Difference between isochronous and droop sharing, and what the plant falls back to if the PMS or network fails.',
        'The <b>blackout recovery sequence</b> step by step, and the times you should expect.',
        'Which functions are hardwired (protection, preferential trip, E-stops) and which are software.',
        'How to synchronise and share load <b>manually</b> – the PMS may not be there when you need it most.',
        'Where the PMS controllers, I/O, network switches and 24 V supplies are, and how they are powered during a blackout.',
        'Backup and restore of PMS / genset controller software and parameters.',
        'For DP vessels: the FMEA, CAM / TAM and ASOG items related to the PMS.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & testing', () =>
      TB(['Interval (typical)', 'Task'], [
        ['Daily / each watch', 'Check PMS mimic and alarm list, standby availability and priorities, kW / kVAr sharing balance, 24 V supply status'],
        ['Weekly', 'Review event log for start / sync failures and trips; check network redundancy status; verify mode settings match the operating condition'],
        ['Monthly', 'Test standby start and auto-sync (planned changeover); emergency generator auto-start test; check UPS / batteries feeding PMS'],
        ['3-monthly', 'Test heavy-consumer start blocking; test one preferential trip stage (planned, with notice to affected users)'],
        ['Yearly', 'Full PMS function tests: load-dependent start / stop, preferential trip all stages, fast load reduction, blackout test with automatic recovery; protection relay test with secondary injection'],
        ['Class / DP trials', 'Blackout and recovery tests, closed-bus fault tests, FMEA proving trials as required by class and the DP trials programme'],
        ['After any modification', 'Back up software and settings, update drawings and FMEA, re-test affected functions']]) +
      H('Blackout test – good practice') + L([
        'Plan with the chief engineer and master; vessel in safe condition (alongside or open sea, not manoeuvring, not in DP critical activity).',
        'Record each step with times: dead bus, emergency generator on ESB, standby start, first breaker close, sequential restart.',
        'Check that the emergency lighting, steering and essential services recover as designed.',
        'Investigate and correct any deviation before declaring the system fit.']) +
      L(['FMEA tests verify that a single failure (controller, network, supply, sensor) has the effect predicted in the FMEA – keep evidence for class and clients.']) + NOTE
    ],
    ['trouble', '🧰', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely causes', 'Checks / actions'], [
        ['Standby generator does not start on demand', 'Not in AUTO, shutdown not reset, start air / battery low, start failure blocked it', 'Check genset mode, alarm list, start system, PMS standby status'],
        ['Generator starts but does not synchronise', 'Governor not responding to raise / lower, AVR fault, sync window too tight, VT fuse blown', 'Check sync controller outputs, governor / AVR response, VT supply'],
        ['Breaker will not close after sync', 'Spring not charged, undervoltage coil not energised, synch-check relay blocking, interlock', 'Check breaker ready signals, check-sync relay, close coil supply'],
        ['Unequal kW sharing', 'Governor fault or droop mismatch, sharing line or network fault, actuator problem', 'Compare kW and governor outputs, sharing signals, droop settings'],
        ['Unequal kVAr / current at equal kW', 'AVR droop setting, droop CT wiring or polarity, AVR fault', 'Check power factor of each set, AVR settings, CT connections'],
        ['Generators start and stop repeatedly', 'Start / stop limits too close, delays too short, fluctuating load', 'Review settings, dead band and delays'],
        ['Heavy consumer blocked although power seems available', 'Wrong request value, a set not counted as available, signal fault', 'Check available power calculation, request signal and set statuses'],
        ['Unexpected preferential trip', 'Real overload, wrong CT ratio or relay setting, sharing fault overloading one set', 'Check event log, generator currents, relay settings'],
        ['Reverse power trip of one set', 'Engine fuel problem, governor fault, poor sharing at low load', 'Check fuel system, governor, sharing; avoid very low load on paralleled sets'],
        ['No automatic recovery after blackout', 'No standby available, 24 V PMS supply lost, dead-bus close interlock', 'Check standby readiness, UPS and DC supplies, dead-bus logic'],
        ['PMS network / controller alarm', 'Failed switch, cable, controller or power supply', 'Identify network A / B and node, check LEDs and supplies; plant should continue on fall-back'],
        ['Frequency or voltage deviating with all sets in AUTO', 'Frequency / voltage control function off, set-point error, governor in wrong mode', 'Check PMS frequency control, governor and AVR modes and set-points']]) + NOTE
    ],
    ['lessons', '📚', 'Safety & lessons', () =>
      H('Safety') + L([
        'PMS commands can <b>start engines and close breakers remotely</b> – before working on a generator or its breaker, put it in local / blocked, isolate the starting system and the breaker (rack out) and apply LOTO.',
        'Do not force or jumper PMS I/O or interlocks to “get it running” – this defeats blackout and synchronising protection.',
        'Never change PMS modes or settings during manoeuvring, DP or other critical operations without agreement of the chief engineer, master or DPO.',
        'Unsynchronised closing can damage alternators, couplings and breakers – trust the check-sync relay and investigate if it blocks.']) +
      H('Lessons learned') + L([
        'Many blackouts start with one set’s <b>governor or AVR fault</b> causing healthy sets to trip – sharing alarms and faulty-set detection prevent cascades.',
        'Standby sets left in manual, unreset shutdowns or breakers left racked out are frequent reasons for failed blackout recovery.',
        'Loss of the PMS 24 V supply during a blackout can stop recovery – test supplies and UPS autonomy.',
        'Wrong settings after software updates or controller replacement – compare against the approved settings list and re-test.',
        'Heavy consumers started in manual bypass of the PMS have caused overload blackouts.',
        'Blackout tests find hidden failures – do them for real and record the results.']) + NOTE
    ]
  ];
  ETO.page({
    title: 'Power Management System (Guide)', icon: '🧠', accent: '#be123c',
    subtitle: 'The ship’s PMS from the ETO view – architecture, generator start / stop and standby, synchronising and load sharing, load shedding and heavy consumers, blackout prevention and recovery, modes, bus-ties, shore connection, DP specifics, maintenance, troubleshooting and safety.',
    refs: ['SOLAS II-1 Reg. 41–45', 'IEC 60092-201 / 60092-202', 'IMCA M 103 / M 190 (DP)', 'Class rules (DNV, ABS, LR, BV…)'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
