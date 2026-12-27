(function () {
  const { stepList: L, pageLink: A, sourceList } = ETO.ui;
  const CALC = (f, t) => `<p>🧮 Calculator: ${A(f, t)}</p>`;
  const NOTE = '<p>Basic theory for learning. On board, the ship’s drawings, the maker’s data and the rules govern.</p>';
  const bolt = (x, y) => `<path class="flt" d="M${x} ${y}l-12 18h9l-10 20 19-24h-9l10-14z"/>`;
  const RED = 'fill="none" stroke="#dc2626" stroke-width="5" stroke-linejoin="round" opacity=".7"';

  // ---------- Figure 1: trip curve ----------
  const F1 = () => { const D = ETO.D;
    const X0 = 100, X1 = 600, Y0 = 40, Y1 = 250;
    const gx = m => X0 + Math.log10(m) / 2 * (X1 - X0), gy = t => Y0 + (4 - Math.log10(t)) / 6 * (Y1 - Y0);
    const xt = [1, 2, 5, 10, 20, 50, 100], yt = [0.01, 0.1, 1, 10, 100, 1000, 10000];
    const grid = xt.map(m => `<line x1="${gx(m).toFixed(1)}" y1="${Y0}" x2="${gx(m).toFixed(1)}" y2="${Y1}" stroke="var(--line)"/>` + D.t(gx(m).toFixed(1), Y1 + 18, m + '', 'bs')).join('') +
      yt.map(t => `<line x1="${X0}" y1="${gy(t).toFixed(1)}" x2="${X1}" y2="${gy(t).toFixed(1)}" stroke="var(--line)"/>` + D.t(X0 - 8, (gy(t) + 4).toFixed(1), t >= 1 ? t + ' s' : t + '', 'bs', 'end')).join('');
    // illustrative C-type band: thermal (inverse) part between two edges, then magnetic 5–10 × In
    const lo = [[1.13, 10000], [1.5, 700], [2, 120], [3, 20], [5, 4]], hi = [[1.45, 3600], [2, 400], [3, 70], [5, 15], [10, 4]];
    const pth = arr => arr.map(([m, t], i) => (i ? 'L' : 'M') + gx(m).toFixed(1) + ' ' + gy(t).toFixed(1)).join('');
    const band = `${pth(lo)}L${gx(5).toFixed(1)} ${gy(0.01).toFixed(1)}L${gx(10).toFixed(1)} ${gy(0.01).toFixed(1)}L${gx(10).toFixed(1)} ${gy(4).toFixed(1)}` + hi.slice().reverse().map(([m, t]) => 'L' + gx(m).toFixed(1) + ' ' + gy(t).toFixed(1)).join('') + 'Z';
    const s = grid + `<line class="ax" x1="${X0}" y1="${Y1}" x2="${X1}" y2="${Y1}"/><line class="ax" x1="${X0}" y1="${Y0}" x2="${X0}" y2="${Y1}"/>` +
      D.t((X0 + X1) / 2, Y1 + 38, 'current, multiples of rated current In', 'bs') + D.t(X0 - 8, Y0 - 10, 'trip time', 'bs', 'start') +
      D.hs('band', `<path d="${band}" fill="#2563eb" opacity=".18" stroke="#2563eb" stroke-width="2"/>`) +
      D.hs('th', `<rect class="hit" x="${gx(1.1)}" y="${gy(10000)}" width="${gx(5) - gx(1.1)}" height="${gy(5) - gy(10000)}"/>`) + D.t(gx(3), gy(3000), 'thermal: overload', 'lb', 'start') +
      D.hs('mg', `<rect x="${gx(5).toFixed(1)}" y="${gy(4).toFixed(1)}" width="${(gx(10) - gx(5)).toFixed(1)}" height="${(gy(0.01) - gy(4)).toFixed(1)}" fill="#f59e0b" opacity=".25"/>`) + D.t(gx(10) + 8, gy(0.4), 'magnetic: short circuit', 'lb', 'start') + D.t(gx(10) + 8, gy(0.4) + 16, 'C-type: 5–10 × In', 'bs', 'start') +
      D.hs('ct', `<line x1="${gx(1.13).toFixed(1)}" y1="${gy(10000)}" x2="${gx(1.13).toFixed(1)}" y2="${Y1}" stroke="var(--mut)" stroke-dasharray="3 4"/><line x1="${gx(1.45).toFixed(1)}" y1="${gy(3600).toFixed(1)}" x2="${gx(1.45).toFixed(1)}" y2="${Y1}" stroke="var(--mut)" stroke-dasharray="3 4"/><rect class="hit" x="${gx(1.1)}" y="${gy(1000)}" width="${gx(1.5) - gx(1.1)}" height="${Y1 - gy(1000)}"/>`) +
      D.t(gx(1.13) + 4, gy(0.02), '1.13', 'bs', 'start') + D.t(gx(1.45) + 4, gy(0.1), '1.45', 'bs', 'start') +
      D.hs('ov', `<circle cx="${gx(2).toFixed(1)}" cy="${gy(200).toFixed(1)}" r="7" fill="#d97706"/><circle class="hit" cx="${gx(2).toFixed(1)}" cy="${gy(200).toFixed(1)}" r="14"/>`) + D.t(gx(2) + 12, gy(200) + 4, '2 × In', 'bs', 'start') +
      D.hs('sc', `<circle cx="${gx(20).toFixed(1)}" cy="${gy(0.01).toFixed(1)}" r="7" fill="#dc2626"/><circle class="hit" cx="${gx(20).toFixed(1)}" cy="${gy(0.01).toFixed(1)}" r="14"/>`) + D.t(gx(20), gy(0.01) - 12, '20 × In', 'bs');
    return ETO.fig({ id: 'ptc', title: 'A breaker trip curve (illustrative C-type MCB)', w: 760, h: 300, minw: 620, svg: s,
      keys: {
        band: ['Trip band', 'The breaker trips somewhere inside the blue band – the maker’s curve shows the real one. Above and right of it, it has tripped; below and left, it has not.'],
        th: ['Thermal (overload) region', 'A bimetal heats with current: the bigger the overload, the faster it trips (inverse time). This lets motors start and short overloads pass, but stops long ones.'],
        mg: ['Magnetic (short-circuit) region', 'Above a set multiple of In the magnetic coil trips the breaker instantly. IEC 60898-1 types: B 3–5 × In, C 5–10 × In, D 10–20 × In.'],
        ct: ['1.13 and 1.45 × In', 'Conventional values for IEC 60898-1 MCBs: no trip within 1 hour at 1.13 × In; trip within 1 hour at 1.45 × In (reference 30 °C).'],
        ov: ['Overload, 2 × In', 'Falls in the thermal region: trips after a time delay, not instantly.'],
        sc: ['Short circuit, 20 × In', 'Well past the magnetic threshold: trips in milliseconds.'] } }); };

  // ---------- Figure 2: discrimination (stepper) ----------
  const F2 = () => { const D = ETO.D;
    const s = D.gen(380, 30, 'Generator', 'g', 'g') + D.brk(380, 49, 112, 'acb', 'acb', 'g') + D.t(398, 86, 'ACB (main)', 'bs', 'start') +
      D.bush(140, 620, 120, 'bus', 'bus', 'Main busbar') +
      D.brk(180, 120, 180, 'm1', 'm1', 'f1') + `<polyline class="w" data-p="f1" points="180,180 180,199"/>` + D.mot(180, 215, 'Pump', 'pm', 'f1') + D.dot(180, 120) +
      D.brk(580, 120, 180, 'm3', 'm3', 'f3') + `<polyline class="w" data-p="f3" points="580,180 580,199"/>` + D.mot(580, 215, 'Fan', 'fn', 'f3') + D.dot(580, 120) +
      D.brk(380, 120, 186, 'm2', 'm2', 'f2') + D.t(398, 156, 'MCCB (feeder)', 'bs', 'start') + D.dot(380, 120) +
      `<line class="bus" data-p="f2" x1="300" y1="186" x2="480" y2="186"/>` + D.t(296, 190, 'DB', 'lb', 'end') + D.dot(380, 186) +
      D.brk(320, 186, 236, 'c1', 'c1', 'c1') + `<rect class="blk" data-p="c1" x="290" y="236" width="60" height="26" rx="5"/>` + D.t(320, 254, 'lights', 'bs') + D.dot(320, 186) +
      D.brk(440, 186, 236, 'c2', 'c2', 'c2') + `<rect class="blk" data-p="c2" x="410" y="236" width="60" height="26" rx="5"/>` + D.t(440, 254, 'sockets', 'bs') + D.dot(440, 186) + D.t(458, 216, 'MCB', 'bs', 'start') +
      `<g data-v="fx">${bolt(486, 232)}${D.t(504, 256, 'fault', 'bs', 'start')}</g>` +
      `<g data-v="fp"><polyline ${RED} points="380,49 380,186 440,186 440,236"/></g>` +
      `<g data-v="ok">${D.t(640, 228, 'everything else', 'lb', 'start')}${D.t(640, 246, 'stays on', 'lb', 'start')}</g>`;
    return ETO.fig({ id: 'ptd', title: 'Discrimination – only the nearest breaker trips', w: 760, h: 280, minw: 620, svg: s,
      steps: [
        { t: 'Fault on a final circuit', d: 'A short circuit on the sockets circuit. The fault current comes from the generator through the ACB, the feeder MCCB and the final-circuit MCB – all three see it.', live: ['g', 'bus', 'f1', 'f2', 'f3', 'c1', 'c2'], show: ['fx', 'fp'] },
        { t: 'Only the MCB trips', d: 'The MCB has the lowest setting and trips fastest. The MCCB and ACB are graded higher and/or slower, so they ride through the few milliseconds the MCB needs to clear the fault.', live: ['g', 'bus', 'f1', 'f2', 'f3', 'c1'], open: ['c2'], show: ['fx'] },
        { t: 'The rest stays on', d: 'Only the faulty sockets circuit is lost. The lights on the same distribution board, the pump, the fan and the generator all stay on. Without discrimination the feeder or even the main breaker could trip – a blackout for one small fault.', live: ['g', 'bus', 'f1', 'f2', 'f3', 'c1'], open: ['c2'], show: ['fx', 'ok'] }],
      keys: {
        g: ['Generator', 'The source of fault current.'],
        acb: ['ACB – main breaker', 'Highest rating, with a short-time delay so that downstream breakers clear first.'],
        bus: ['Main busbar', 'Feeds all outgoing breakers.'],
        m1: ['Feeder breaker', 'Motor feeder.'], m3: ['Feeder breaker', 'Motor feeder.'],
        m2: ['MCCB – feeder to the DB', 'Set above the largest MCB in the DB, and slower.'],
        c1: ['MCB – lights', 'Final circuit, unaffected.'], c2: ['MCB – sockets', 'Nearest the fault: lowest setting, trips first.'],
        pm: ['Pump', 'Stays running.'], fn: ['Fan', 'Stays running.'] } }); };

  // ---------- Figure 3: inside a breaker ----------
  const F3 = () => { const D = ETO.D;
    const s = `<rect x="200" y="20" width="300" height="250" rx="14" fill="none" stroke="var(--mut)" stroke-width="2"/>` + D.t(210, 38, 'breaker case', 'bs', 'start') +
      D.hs('lt', `<rect class="blk" x="360" y="6" width="40" height="18" rx="3"/><polyline class="w" points="380,24 380,62"/>`) + D.t(408, 18, 'line', 'bs', 'start') +
      D.hs('ct', `<rect class="sym" x="368" y="62" width="24" height="10" rx="2"/><line class="w" style="stroke-width:4" x1="380" y1="82" x2="320" y2="112"/>` + D.dot(320, 112) + `<rect class="hit" x="310" y="58" width="90" height="60"/>`) + D.t(300, 74, 'contacts', 'bs', 'end') +
      D.hs('ac', [0, 1, 2, 3, 4].map(i => `<line class="w" x1="420" y1="${56 + i * 9}" x2="470" y2="${56 + i * 9}"/>`).join('') + `<rect class="hit" x="414" y="50" width="62" height="48"/>`) + D.t(478, 112, 'arc chute', 'bs', 'end') +
      D.hs('mc', `<polyline class="w" points="320,112 320,130"/><path class="w c2" style="stroke-width:3" fill="none" d="M320 130${[0, 1, 2, 3, 4].map(() => 'c-14 3,-14 8,0 10').join('')}"/><rect class="sym" x="294" y="140" width="10" height="34" rx="2"/><polyline class="w" points="320,180 320,198"/><rect class="hit" x="286" y="126" width="48" height="58"/>`) + D.t(338, 160, 'magnetic coil', 'bs', 'start') + D.t(338, 176, '(short circuit)', 'bs', 'start') +
      D.hs('bm', `<path d="M314 198q-4 22 -14 42" fill="none" stroke="#d97706" stroke-width="4"/><path d="M322 198q-4 24 -16 44" fill="none" stroke="#2563eb" stroke-width="4"/><rect class="hit" x="290" y="194" width="40" height="52"/>`) + D.t(338, 222, 'bimetal', 'bs', 'start') + D.t(338, 238, '(overload)', 'bs', 'start') +
      `<polyline class="w" points="306,242 306,252 380,252 380,266"/>` + D.dot(306, 242) +
      D.hs('lo', `<rect class="blk" x="360" y="266" width="40" height="18" rx="3"/>`) + D.t(408, 280, 'load', 'bs', 'start') +
      D.hs('tb', `<line class="w" style="stroke-width:3" x1="250" y1="96" x2="250" y2="236"/><line class="w" x1="250" y1="157" x2="294" y2="157"/><line class="w" x1="250" y1="236" x2="300" y2="236"/><line class="w" x1="250" y1="96" x2="335" y2="96"/><rect class="hit" x="238" y="90" width="24" height="152"/>`) + D.t(242, 170, 'trip latch', 'bs', 'end') +
      panel(530, 40, 210, 210, 'How it trips', 'how') +
      D.t(546, 100, 'Overload → bimetal', 'bs', 'start') + D.t(546, 118, 'bends slowly → latch', 'bs', 'start') + D.t(546, 150, 'Short circuit → coil', 'bs', 'start') + D.t(546, 168, 'pulls plunger at once', 'bs', 'start') + D.t(546, 200, 'Latch releases spring:', 'bs', 'start') + D.t(546, 218, 'contacts open, arc', 'bs', 'start') + D.t(546, 236, 'driven into the chute', 'bs', 'start');
    return ETO.fig({ id: 'ptb', title: 'Inside a thermal-magnetic breaker', w: 760, h: 290, minw: 620, svg: s,
      keys: {
        lt: ['Line terminal', 'Supply side.'], lo: ['Load terminal', 'Outgoing side.'],
        ct: ['Contacts', 'A fixed and a moving contact, held closed against a spring by the latch.'],
        ac: ['Arc chute', 'Steel plates that split and cool the arc drawn when the contacts open under load or fault current, so it goes out quickly.'],
        mc: ['Magnetic coil (instantaneous)', 'Short-circuit current makes a strong field that pulls the plunger and hits the latch – milliseconds.'],
        bm: ['Bimetal (thermal)', 'Two metals that expand differently: current heats the strip and it bends. A sustained overload bends it far enough to trip the latch.'],
        tb: ['Trip latch', 'Holds the mechanism closed. Either the bimetal or the coil can release it; then the spring opens the contacts.'],
        how: ['Electronic trip units', 'MCCBs and ACBs often use CTs and an electronic trip unit instead, with adjustable long-time, short-time, instantaneous and earth-fault settings.'] } }); };
  const panel = (x, y, w, h, lab, k) => ETO.D.hs(k, `<rect class="blk" x="${x}" y="${y}" width="${w}" height="${h}" rx="9"/>` + ETO.D.t(x + 16, y + 30, lab, 'lb', 'start'));

  // ---------- Figure 4: preferential trips (stepper) ----------
  const F4 = () => { const D = ETO.D;
    const fd = [[50, 'e', 'Essential services', 'steering, ER pumps, navigation'], [95, 'n1', 'Non-essential 1', 'e.g. air conditioning, ventilation'], [205, 'n2', 'Non-essential 2', 'e.g. refrigerated cargo'], [250, 'n3', 'Non-essential 3', 'e.g. deck machinery']];
    const s = D.gen(60, 150, '', 'g', 'g') + `<polyline class="w" data-p="g" points="79,150 100,150"/>` + D.hbrk(100, 170, 150, 'acb', 'acb', 'g') + `<polyline class="w" data-p="g" points="170,150 200,150"/>` + D.t(135, 128, 'main', 'bs') + D.t(60, 186, 'Generator', 'bs') +
      D.hs('bus', `<line class="bus" data-p="g" x1="200" y1="40" x2="200" y2="260"/>`) + D.dot(200, 150) +
      fd.map(([y, k, t, sub]) => D.dot(200, y) + D.hbrk(200, 280, y, k, k, k) + `<polyline class="w" data-p="${k}" points="280,${y} 310,${y}"/>` + D.dot(310, y) + D.t(318, y - 2, t, 'lb', 'start') + D.t(318, y + 14, sub, 'bs', 'start')).join('') +
      `<rect x="620" y="50" width="50" height="200" rx="6" fill="none" stroke="var(--mut)"/>` + `<line x1="610" y1="110" x2="690" y2="110" stroke="#dc2626" stroke-width="2"/>` + D.t(696, 114, 'rating', 'bs', 'start') + D.t(645, 272, 'gen. load', 'bs') +
      `<g data-v="b1"><rect x="624" y="78" width="42" height="168" rx="4" fill="#dc2626" opacity=".55"/></g><g data-v="b2"><rect x="624" y="100" width="42" height="146" rx="4" fill="#f59e0b" opacity=".6"/></g><g data-v="b3"><rect x="624" y="136" width="42" height="110" rx="4" fill="#16a34a" opacity=".55"/></g>`;
    return ETO.fig({ id: 'ptp', title: 'Preferential trips – shedding load to save the generator', w: 760, h: 290, minw: 620, svg: s,
      steps: [
        { t: 'Generator overloaded', d: 'Load has risen above the generator rating – for example a second generator tripped, or a big consumer started. Left alone, the generator’s own overcurrent protection would open the main breaker: blackout, essential services lost.', live: ['g', 'e', 'n1', 'n2', 'n3'], show: ['b1'] },
        { t: 'Stage 1 sheds', d: 'The preferential trip relay times out and opens the first group of non-essential feeders. One published example sheds air conditioning and ventilation first after about 5 s. The load falls, but is still above the rating.', live: ['g', 'e', 'n2', 'n3'], open: ['n1'], show: ['b2'] },
        { t: 'Stage 2 sheds – load OK', d: 'The next stage (in that example refrigerated cargo, at about 10 s) opens. The load is now below the rating, so shedding stops: stage 3 stays on, the main breaker stays closed, and essential services never lost power. The order and times are set for each ship – check your switchboard drawings.', live: ['g', 'e', 'n3'], open: ['n1', 'n2'], show: ['b3'] }],
      keys: {
        g: ['Generator', 'Its overcurrent protection is the last line – preferential trips act before it.'],
        acb: ['Main (generator) breaker', 'Kept closed by shedding load.'],
        bus: ['Main busbar', 'Feeds essential and non-essential feeders.'],
        e: ['Essential services', 'Never on the preferential trip list.'],
        n1: ['Non-essential group 1', 'Shed first.'], n2: ['Non-essential group 2', 'Shed second if still overloaded.'], n3: ['Non-essential group 3', 'Shed last – only if needed.'] } }); };

  const S = [
    ['overview', '🧭', 'Overview', () =>
      `<p>Electrical fundamentals, part 8 – the last one. Protection decides what trips, how fast, and what stays on. Before: ${A('earthbasics.html', 'Earthing & System Types')}.</p>` +
      L(['Overload and short circuit – two different faults.', 'Fuses and breakers – how they trip and what the curves mean.', 'Discrimination and preferential trips – lose as little as possible.', 'Protection on board – generators, motors, people.']) + NOTE
    ],
    ['ovsc', '🔥', 'Overload vs short circuit', () =>
      F1() +
      L([
        '<b>Overload</b> – more current than the rating for some time: too much load, a seized pump, single-phasing. Typically up to a few times In. The danger is heat – insulation ages and fails. Protection: thermal, with a time delay (inverse time).',
        '<b>Short circuit</b> – a fault between lines (or line and earthed neutral) that bypasses the load. The current is limited only by the source and cable impedance – often tens of times In. The danger is arcing, magnetic forces and fire. Protection: magnetic/instantaneous.',
        '<b>Ohm’s law sets the fault current</b>: 440 V across a total loop impedance of 0.05 Ω → 440 ÷ 0.05 = 8800 A.',
        '<b>Earth fault</b> – on an earthed (TN) system it is a short circuit; on an insulated (IT) system the first one only alarms. See ' + A('earthbasics.html', 'Earthing & System Types') + '.']) +
      CALC('protection.html', 'Short-circuit & Protection') + NOTE
    ],
    ['devices', '🧯', 'Fuses & breakers', () =>
      F3() + `<p>🧊 See a moulded-case breaker in 3D, cut open, with bimetal, magnet and arc plates: ${A('mccb3d.html', 'MCCB 3D Model')}. For the small one on the rail: ${A('mcb3d.html', 'MCB 3D Model')}.</p>` +
      L([
        '<b>Fuse</b> – a wire that melts. Fast, high breaking capacity and current-limiting. Replace like-for-like: same type, rating and breaking capacity – never bigger.',
        '<b>MCB</b> (IEC 60898-1) – small fixed-rating breaker for final circuits. Curves: <b>B</b> 3–5 × In, <b>C</b> 5–10 × In, <b>D</b> 10–20 × In instantaneous. Thermal: no trip at 1.13 × In, trip at 1.45 × In within 1 hour.',
        '<b>MCCB</b> – moulded-case breaker for feeders and motors, often with adjustable thermal and magnetic (or electronic) settings.',
        '<b>ACB</b> – air circuit breaker for generators and main incomers, with an electronic trip unit (long-time, short-time, instantaneous, earth fault), motor-charged springs and under-voltage release.',
        '<b>Breaking capacity</b> – every device must be able to break the largest fault current possible at its location. A breaker that cannot will fail, often violently.']) +
      CALC('protection.html', 'Short-circuit & Protection') + NOTE
    ],
    ['disc', '🎯', 'Discrimination', () =>
      F2() +
      L([
        '<b>Discrimination (selectivity)</b> – only the protective device nearest the fault opens; everything upstream stays closed.',
        '<b>Current grading</b> – upstream devices set to higher currents than downstream.',
        '<b>Time grading</b> – upstream devices given a short-time delay so downstream ones clear first. ACBs use this.',
        '<b>Check with the curves</b> – plotted on the same time-current chart, the downstream curve must sit fully below and left of the upstream one over the whole fault range.',
        '<b>Changing a setting or a fuse size</b> can destroy the discrimination. Use the ship’s protection study / settings list.']) +
      F4() +
      L([
        '<b>Preferential trips</b> – on generator overload, non-essential feeders are shed in timed stages so the main breaker stays in. One published example: air conditioning and ventilation at 5 s, refrigerated cargo at 10 s, deck equipment at 15 s – the order varies with ship type. See ' + A('pmsguide.html', 'Power Management System') + '.']) +
      `<p>🎚️ Do it yourself with real trip units: ${A('protsim.html', 'Protection Settings Simulator')}.</p>` +
      CALC('protection.html', 'Short-circuit & Protection') + NOTE
    ],
    ['onboard', '🚢', 'Protection on board', () =>
      L([
        '<b>Generator protection</b> – overcurrent (long-time and short-time), short circuit, reverse power, under-voltage, and often others (over/under frequency, differential on large sets). See ' + A('protrelays.html', 'Protection Relays &amp; Coordination') + ' and ' + A('dieselgen.html', 'Diesel Generators') + '.',
        '<b>Reverse power</b> – stops a generator in parallel running as a motor and driving its engine. It is set as a small percentage of rated power with a time delay of seconds – for example one generator controller defaults to 5 % for 5 s. Use the settings on your switchboard drawings.',
        '<b>Under-voltage</b> – trips the breaker on loss of voltage and stops it closing onto a dead generator.',
        '<b>Motors</b> – overload relay set to the motor full-load current, short-circuit protection by fuse or MCCB, often phase-failure protection. See ' + A('starters.html', 'Motor Starters') + ' and ' + A('motorguide.html', 'Electric Motors') + '.',
        '<b>People</b> – RCDs (residual current devices) disconnect earth-leakage currents too small for a breaker to see; 30 mA devices are used for personal protection on earthed (TN) socket and wet-area circuits. Check which circuits on your vessel have them. See ' + A('safety.html', 'Electrical Safety &amp; Isolation') + '.',
        '<b>After a trip</b> – find the cause before resetting: insulation test, check the load, look for damage. Never reset repeatedly. See ' + A('switchboards.html', 'Main &amp; Emergency Switchboards') + '.']) +
      CALC('protection.html', 'Short-circuit & Protection') + NOTE
    ],
    ['eto', '🎓', 'What to remember', () =>
      L([
        'Overload → thermal, time-delayed. Short circuit → magnetic, instantaneous.',
        'MCB curves B / C / D: 3–5 / 5–10 / 10–20 × In.',
        'Breaking capacity ≥ prospective fault current.',
        'Discrimination: nearest breaker trips, the rest stays on.',
        'Preferential trips shed non-essentials to save the main breaker.',
        `End of Electrical Fundamentals. Before: ${A('earthbasics.html', 'Earthing & System Types')}. Next: the marine system guides – start with ${A('switchboards.html', 'Main & Emergency Switchboards')}.`]) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>Reference pages for the values and practices used here. Links open in a new tab; pages can move or change.</p>' +
      sourceList(SRC)
    ]
  ];
  const SRC = [
    ['ABB – What you need to know about MCB trip curves', 'https://library.e.abb.com/public/b5acf03b2a1f42e3b08ed2fc27672c30/What%20you%20need%20to%20know%20about%20MCB%20trip%20curves.pdf'],
    ['Siemens – Miniature circuit breakers primer', 'https://support.industry.siemens.com/cs/attachments/109482304/MiniatureCircuitBreakers_primer_EN_201601250852395217.pdf'],
    ['BEAMA – Guide to low voltage circuit breakers', 'https://www.beama.org.uk/static/2ccf2300-dc04-42e1-86b5a1fb8986c75d/guide-to-low-voltage-circuit-breakers.pdf'],
    ['electrotechnical-officer.com – All about power supply on ship (preferential trips)', 'https://electrotechnical-officer.com/all-about-power-supply-on-ship'],
    ['Marine Insight – Preferential trips on ship', 'https://www.marineinsight.com/marine-safety/preferential-trips-on-ship-construction-and-working/'],
    ['Rockwell Automation – 1407-CGCM generator protection settings (reverse power default)', 'https://www.rockwellautomation.com/en-au/docs/studio-5000-logix-designer/37-00/contents-ditamap/module-information/1407-cgcm/power-tab-.html'],
    ['Wikipedia – Circuit breaker', 'https://en.wikipedia.org/wiki/Circuit_breaker']
  ];
  ETO.page({
    title: 'Protection Basics (Guide)', icon: '🛑', accent: '#b45309',
    subtitle: 'Electrical fundamentals, part 8: overload and short circuit, fuses, MCBs, MCCBs and ACBs, thermal-magnetic trip curves, breaking capacity, discrimination, preferential trips, and generator, motor and personal protection on board.',
    refs: ['IEC 60898-1'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
