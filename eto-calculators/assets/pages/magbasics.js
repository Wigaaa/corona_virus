(function () {
  const { esc } = ETO;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const X = (u, t) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}&nbsp;↗</a>`;
  const CALC = (f, t) => `<p>🧮 Calculator: ${A(f, t)}</p>`;
  const NOTE = '<p>Basic theory for learning. On board, the ship’s drawings, the maker’s data and the rules govern.</p>';
  const panel = (x, y, w, h, lab, k) => ETO.D.hs(k, `<rect class="blk" x="${x}" y="${y}" width="${w}" height="${h}" rx="9"/>` + ETO.D.t(x + 20, y + 30, lab, 'lb', 'start'));
  const head = (x1, y1, x2, y2, c, st = '') => { const g = Math.atan2(y2 - y1, x2 - x1), Ln = 13, W = 6.5; const bx = x2 - Ln * Math.cos(g), by = y2 - Ln * Math.sin(g); return `<path class="${c}" ${st} fill="currentColor" stroke="none" d="M${x2.toFixed(1)} ${y2.toFixed(1)}L${(bx + W * Math.sin(g)).toFixed(1)} ${(by - W * Math.cos(g)).toFixed(1)}L${(bx - W * Math.sin(g)).toFixed(1)} ${(by + W * Math.cos(g)).toFixed(1)}Z"/>`; };
  const vec = (x1, y1, x2, y2, c, sw = 3) => { const g = Math.atan2(y2 - y1, x2 - x1); return `<line class="w ${c}" style="stroke-width:${sw}" x1="${x1}" y1="${y1}" x2="${(x2 - 11 * Math.cos(g)).toFixed(1)}" y2="${(y2 - 11 * Math.sin(g)).toFixed(1)}"/>` + head(x1, y1, x2, y2, c); };
  // coil turns drawn as loops across x0..x1 around a centre line y, half-height h
  const turns = (x0, x1, y, h, n) => { let d = ''; const st = (x1 - x0) / n; for (let i = 0; i < n; i++) { const x = x0 + i * st; d += `M${x.toFixed(1)} ${y + h}C${(x - 6).toFixed(1)} ${y + h / 3},${(x - 6).toFixed(1)} ${y - h / 3},${(x + st / 2).toFixed(1)} ${y - h}`; } return `<path class="w c2" style="stroke-width:3" fill="none" d="${d}"/>`; };

  // ---------- Figure 1: coil & field lines ----------
  const F1 = () => { const D = ETO.D;
    const cy = 140, x0 = 250, x1 = 510;
    const fl = (k, hgt, up) => { const y = up ? cy - 12 : cy + 12, c = up ? cy - hgt : cy + hgt;
      return `<path class="w c3" fill="none" d="M${x1} ${y}C${x1 + 40} ${c},${x0 - 40} ${c},${x0} ${y}"/>` + head(400, c * 0.75 + y * 0.25, 360, c * 0.75 + y * 0.25, 'c3'); };
    const s = D.hs('fld', fl('a', 90, true) + fl('b', 135, true) + fl('c', 80, false) + `<rect class="hit" x="${x0 - 30}" y="20" width="${x1 - x0 + 60}" height="80"/>`) +
      D.hs('core', `<rect class="blk alt" x="${x0}" y="${cy - 22}" width="${x1 - x0}" height="44" rx="4"/>`) + D.t(x1 - 10, cy + 5, 'iron core', 'bs', 'end') +
      D.hs('coil', turns(290, 450, cy, 32, 8) + `<rect class="hit" x="285" y="${cy - 34}" width="170" height="68"/>`) +
      D.hs('pole', D.t(x1 + 24, cy + 6, 'N', 'lb', 'start') + D.t(x0 - 24, cy + 6, 'S', 'lb', 'end') + `<rect class="hit" x="${x1 + 14}" y="${cy - 16}" width="28" height="30"/><rect class="hit" x="${x0 - 42}" y="${cy - 16}" width="28" height="30"/>`) +
      D.hs('sup', `<polyline class="w" points="290,${cy + 32} 290,262 368,262"/><polyline class="w" points="450,${cy - 32} 450,${cy - 52} 590,${cy - 52} 590,262 392,262"/>` + D.dot(290, cy + 32) + D.dot(450, cy - 32) +
        `<line class="w" style="stroke-width:3" x1="368" y1="246" x2="368" y2="278"/><line class="w" style="stroke-width:3" x1="392" y1="254" x2="392" y2="270"/>` + D.pa('300,224 300,250') + `<rect class="hit" x="350" y="240" width="60" height="44"/>`) +
      D.t(356, 242, '+', 'bs', 'end') + D.t(404, 250, '−', 'bs', 'start') + D.t(312, 240, 'I', 'lb', 'start') +
      D.t(606, 236, 'Field lines leave N,', 'bs', 'start') + D.t(606, 254, 'return to S outside', 'bs', 'start');
    return ETO.fig({ id: 'mgc', title: 'An electromagnet – coil, core and field', w: 760, h: 290, minw: 600, svg: s,
      keys: {
        coil: ['Coil (N turns)', 'Current in the turns makes a magnetic field. Strength rises with ampere-turns N × I.'],
        core: ['Iron core', 'Iron carries flux far more easily than air, so the same ampere-turns give a much stronger field – until the iron saturates.'],
        fld: ['Field lines (flux Φ)', 'Flux in webers (Wb); flux density B in teslas (T = Wb/m²). Outside the core the lines run from N to S; inside, from S to N – always closed loops.'],
        pole: ['N and S poles', 'Right-hand grip rule: curl your fingers the way current flows round the turns; your thumb points to N. Reverse the current and the poles swap.'],
        sup: ['DC supply', 'Switch it off and the field collapses – this is how a relay or contactor drops out.'] } }); };

  // ---------- Figure 2: Faraday induction (stepper) ----------
  const F2 = () => { const D = ETO.D;
    const cy = 120, mcx = 250, mcy = 236;
    const mag = (x, k) => `<g data-v="${k}"><rect class="blk" x="${x}" y="${cy - 20}" width="60" height="40" rx="4"/><rect class="blk alt" x="${x + 60}" y="${cy - 20}" width="60" height="40" rx="4"/>${D.t(x + 30, cy + 6, 'N', 'lb')}${D.t(x + 90, cy + 6, 'S', 'lb')}</g>`;
    const needle = (k, ang) => { const a = (ang - 90) * Math.PI / 180; return `<g data-v="${k}"><line class="w c2" style="stroke-width:3" x1="${mcx}" y1="${mcy + 14}" x2="${(mcx + 30 * Math.cos(a)).toFixed(1)}" y2="${(mcy + 14 + 30 * Math.sin(a)).toFixed(1)}"/></g>`; };
    const s = D.hs('coil', turns(160, 330, cy, 34, 8) + `<rect class="hit" x="150" y="${cy - 36}" width="190" height="72"/>`) +
      `<polyline class="w" points="160,${cy + 34} 160,${mcy} ${mcx - 34},${mcy}"/><polyline class="w" points="330,${cy - 34} 345,${cy - 34} 345,${mcy} ${mcx + 34},${mcy}"/>` + D.dot(160, cy + 34) + D.dot(330, cy - 34) +
      D.hs('met', `<circle class="sym" cx="${mcx}" cy="${mcy}" r="34"/>` + `<path class="w" fill="none" d="M${mcx - 22} ${mcy - 4}A30 30 0 0 1 ${mcx + 22} ${mcy - 4}"/>` + D.t(mcx, mcy - 18, '0', 'bs') + D.dot(mcx, mcy + 14)) + D.t(mcx + 44, mcy + 30, 'meter', 'bs', 'start') +
      needle('n0', 0) + needle('n1', 40) + needle('n2', -40) +
      mag(560, 'm0') + mag(400, 'm1') + mag(560, 'm2') +
      `<g data-v="m1">${vec(560, cy + 50, 440, cy + 50, 'c3')}${D.t(500, cy + 74, 'moving in', 'bs')}</g>` +
      `<g data-v="m2">${vec(560, cy + 50, 680, cy + 50, 'c3')}${D.t(620, cy + 74, 'moving out', 'bs')}</g>` +
      `<g data-v="m0">${D.t(620, cy + 60, 'still', 'bs')}</g>` +
      `<g data-v="m0">${D.t(400, 276, 'No change of flux → no voltage', 'lb', 'start')}</g><g data-v="m1">${D.t(400, 276, 'Flux rising → voltage one way', 'lb', 'start')}</g><g data-v="m2">${D.t(400, 276, 'Flux falling → voltage the other way', 'lb', 'start')}</g>`;
    return ETO.fig({ id: 'mgf', title: 'Faraday’s law – a moving magnet makes a voltage', w: 760, h: 290, minw: 600, svg: s,
      steps: [
        { t: 'Magnet still', d: 'A magnet near a coil, not moving. The flux through the coil is steady, so no voltage is induced – the meter stays at zero, however strong the magnet.', show: ['m0', 'n0'] },
        { t: 'Magnet moves in', d: 'The flux through the coil rises, and a voltage is induced: e = N × ΔΦ ÷ Δt. Move faster and the voltage is higher. The current that flows makes a field that pushes back against the magnet (Lenz’s law).', show: ['m1', 'n1'] },
        { t: 'Magnet moves out', d: 'Now the flux falls, so the voltage reverses – the needle swings the other way. Move in and out continuously and you get AC: this is how generators and transformers work.', show: ['m2', 'n2'] }],
      keys: {
        coil: ['Coil (N turns)', 'Each turn adds the same voltage, so the induced voltage is proportional to the number of turns N.'],
        met: ['Centre-zero meter', 'Swings either way to show the direction of the induced voltage.'] } }); };

  // ---------- Figure 3: motor vs generator ----------
  const F3 = () => { const D = ETO.D;
    const side = (cx, k, mot) => {
      const poles = `<rect class="blk" x="${cx - 120}" y="70" width="40" height="120" rx="4"/><rect class="blk alt" x="${cx + 80}" y="70" width="40" height="120" rx="4"/>` + D.t(cx - 100, 136, 'N', 'lb') + D.t(cx + 100, 136, 'S', 'lb') +
        [86, 174].map(y => vec(cx - 78, y, cx + 78, y, 'c3', 2)).join('') + vec(cx - 78, 130, cx - 26, 130, 'c3', 2) + `<line class="w c3" style="stroke-width:2" x1="${cx + 22}" y1="130" x2="${cx + 66}" y2="130"/>` + head(cx + 22, 130, cx + 78, 130, 'c3');
      const cond = `<circle class="sym" cx="${cx}" cy="130" r="18"/><path class="w" d="M${cx - 9} 121l18 18M${cx + 9} 121l-18 18"/>`;
      const arr = mot ? vec(cx, 156, cx, 226, 'c2', 4) + D.t(cx + 12, 214, 'force F', 'bs', 'start') : vec(cx, 104, cx, 34, 'c2', 4) + D.t(cx + 12, 46, 'pushed (v)', 'bs', 'start');
      return D.hs(k, poles + cond + `<rect class="hit" x="${cx - 120}" y="30" width="240" height="200"/>`) + arr; };
    const s = D.t(190, 30, 'MOTOR', 'lb') + side(190, 'mo', true) + D.t(190, 252, 'Current + field → force', 'bs') + D.t(190, 270, 'F = B × I × L · Fleming’s LEFT hand', 'bs') +
      D.t(570, 30, 'GENERATOR', 'lb') + D.t(570, 252, 'Motion + field → voltage', 'bs') + side(570, 'ge', false) + D.t(570, 270, 'e = B × L × v · Fleming’s RIGHT hand', 'bs') +
      `<line x1="380" y1="40" x2="380" y2="270" stroke="var(--line)" stroke-dasharray="4 5"/>` + D.t(190, 290, '⊗ = current into the page', 'bs') + D.t(570, 290, '⊗ = induced current into the page', 'bs');
    return ETO.fig({ id: 'mgm', title: 'Motor action and generator action', w: 760, h: 300, minw: 600, svg: s,
      keys: {
        mo: ['Motor action', 'A conductor carrying current across a magnetic field feels a force F = B × I × L (field, current and length at right angles). Here: field left to right, current into the page → force down. Left hand: First finger Field, seCond finger Current, thuMb Motion.'],
        ge: ['Generator action', 'Push a conductor across a field and a voltage e = B × L × v is induced. Here: field left to right, conductor pushed up → current into the page. Right hand – “g” is in both right and generator.'] } }); };

  // ---------- Figure 4: rotating field (stepper) ----------
  const F4 = () => { const D = ETO.D;
    const cx = 200, cy = 150, R = 100, ri = 64;
    const ax = [['L1', 90], ['L2', -30], ['L3', 210]];
    const pt = (a, r) => [cx + r * Math.cos(a * Math.PI / 180), cy - r * Math.sin(a * Math.PI / 180)];
    const pole = (a) => { const [x, y] = pt(a, 82); return `<rect class="blk alt" x="${(x - 14).toFixed(1)}" y="${(y - 9).toFixed(1)}" width="28" height="18" rx="3" transform="rotate(${-a + 90} ${x.toFixed(1)} ${y.toFixed(1)})"/>`; };
    const lab = (a, t) => { const [x, y] = pt(a, R + 18); return D.t(x.toFixed(1), (y + 5).toFixed(1), t, 'bs'); };
    const fa = (k, a) => { const [x, y] = pt(a, 58), [x0, y0] = pt(a + 180, 40); return `<g data-v="${k}">${vec(x0, y0, x, y, 'c2', 5)}</g>`; };
    const s = D.hs('st', `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" class="w" style="stroke-width:3"/><circle cx="${cx}" cy="${cy}" r="${R - 6}" fill="none" stroke="var(--line)"/>` + ax.map(([, a]) => pole(a) + pole(a + 180)).join('') + `<path class="hit" fill-rule="evenodd" d="M${cx - R - 4} ${cy}a${R + 4} ${R + 4} 0 1 0 ${2 * R + 8} 0a${R + 4} ${R + 4} 0 1 0 -${2 * R + 8} 0ZM${cx - ri} ${cy}a${ri} ${ri} 0 1 1 ${2 * ri} 0a${ri} ${ri} 0 1 1 -${2 * ri} 0Z"/>`) +
      ax.map(([t, a]) => lab(a, t) + lab(a + 180, t)).join('') +
      D.hs('ro', `<circle class="sym" cx="${cx}" cy="${cy}" r="${ri - 14}" style="opacity:.35"/><circle class="hit" cx="${cx}" cy="${cy}" r="${ri - 14}"/>`) +
      fa('f1', 90) + fa('f2', -30) + fa('f3', 210) +
      panel(390, 40, 350, 220, 'Stator field direction', 'pn') +
      `<g data-v="f1">${D.t(410, 100, 'Instant 1: L1 current at its peak', 'bs', 'start')}${D.t(410, 126, 'Field points along the L1 poles', 'bs', 'start')}</g>` +
      `<g data-v="f2">${D.t(410, 100, 'Instant 2: ⅓ cycle later, L2 at peak', 'bs', 'start')}${D.t(410, 126, 'Field has turned 120° clockwise', 'bs', 'start')}</g>` +
      `<g data-v="f3">${D.t(410, 100, 'Instant 3: ⅔ cycle later, L3 at peak', 'bs', 'start')}${D.t(410, 126, 'Field has turned another 120°', 'bs', 'start')}</g>` +
      D.t(410, 172, 'One full turn per cycle (2-pole):', 'bs', 'start') + D.t(410, 196, 'ns = 120 × f ÷ poles', 'lb', 'start') + D.t(410, 222, '60 Hz: 2-pole 3600 rpm · 4-pole 1800 rpm', 'bs', 'start') + D.t(410, 242, '50 Hz: 2-pole 3000 rpm · 4-pole 1500 rpm', 'bs', 'start');
    return ETO.fig({ id: 'mgr', title: 'The rotating magnetic field', w: 760, h: 290, minw: 600, svg: s,
      steps: [
        { t: 'Instant 1 – L1 at peak', d: 'Three-phase currents flow in three sets of stator windings set 120° apart. When L1 is at its peak, the combined field points along the L1 poles.', show: ['f1'] },
        { t: 'Instant 2 – L2 at peak', d: 'A third of a cycle later (5.6 ms at 60 Hz) L2 is at its peak and the field points along the L2 poles – it has turned 120°. The field keeps its strength while it turns.', show: ['f2'] },
        { t: 'Instant 3 – L3 at peak', d: 'Another third of a cycle and the field points along L3. After a full cycle it is back at L1: the field rotates at synchronous speed. The rotor is dragged round behind it – an induction motor runs a few percent slower (slip). Swap two phases and the field turns the other way.', show: ['f3'] }],
      keys: {
        st: ['Stator', 'Laminated iron ring with three sets of windings (shown as pole pairs L1, L2, L3) set 120° apart.'],
        ro: ['Rotor', 'In an induction motor the rotating field induces currents in the rotor bars, and those currents make the force that turns it (motor action).'],
        pn: ['Synchronous speed', 'ns = 120 × f ÷ number of poles (rpm). The motor nameplate shows the actual speed, a little below ns.'] } }); };

  const S = [
    ['overview', '🧭', 'Overview', () =>
      `<p>Electrical fundamentals, part 5. Generators, motors, transformers, relays and CTs all work on a few magnetic rules. Before: ${A('pfbasics.html', 'Power & Power Factor')}.</p>` +
      L(['Magnetism basics: field, flux, electromagnets and cores.', 'Induction: Faraday’s and Lenz’s laws.', 'Motor and generator action, and the rotating field.', 'Where each principle shows up on board.']) + NOTE
    ],
    ['mag', '🧲', 'Magnetism basics', () =>
      F1() +
      L([
        '<b>Flux Φ</b> in webers (Wb); <b>flux density B</b> in teslas (T): 1 T = 1 Wb/m².',
        '<b>Electromagnet</b> – current in a coil makes a field; its strength depends on the ampere-turns N × I. Example: 500 turns × 2 A = 1000 ampere-turns.',
        '<b>Iron core</b> – concentrates the flux; laminated in AC machines to cut eddy-current losses.',
        '<b>Saturation</b> – iron can carry only so much flux; past that point more current gives little more field and the current rises sharply (e.g. a transformer on too high a voltage or too low a frequency).',
        '<b>Right-hand grip rule</b> – fingers round the coil with the current, thumb points to N.']) +
      CALC('unitselec.html', 'Unit Converter – Electrical') + NOTE
    ],
    ['faraday', '⚡', 'Induction (Faraday)', () =>
      F2() +
      L([
        '<b>Faraday’s law</b> – a changing flux through a coil induces a voltage: e = N × ΔΦ ÷ Δt. Example: 100 turns, flux changes by 0.02 Wb in 0.1 s → 100 × 0.02 ÷ 0.1 = 20 V.',
        '<b>Only change counts</b> – steady DC flux induces nothing, which is why transformers work on AC only.',
        '<b>Lenz’s law</b> – the induced current opposes the change that caused it. In a motor this is the back-EMF; in a coil being switched off it is the voltage spike.',
        '<b>Switching off a coil</b> – the collapsing field can induce a spike many times the supply voltage. DC relay coils usually have a diode or suppressor across them – do not remove it.',
        '<b>Self-inductance</b> – a coil opposes changes in its own current; this is the inductance L (henry) behind XL = 2πfL in the ' + A('acbasics.html', 'AC guide') + '.']) +
      CALC('transformer.html', 'Transformers') + NOTE
    ],
    ['action', '🔄', 'Motor & generator action', () =>
      F3() +
      L([
        '<b>Motor action</b>: F = B × I × L. Example: B = 0.8 T, I = 50 A, L = 0.3 m → F = 0.8 × 50 × 0.3 = 12 N per conductor. Fleming’s left-hand rule.',
        '<b>Generator action</b>: e = B × L × v. Example: 0.8 T, 0.3 m, 20 m/s → 4.8 V per conductor; many conductors in series give the full voltage. Fleming’s right-hand rule.',
        'Both happen at once in every machine: a running motor also generates (back-EMF), and a loaded generator also feels a motor force (the load the engine must overcome).']) +
      F4() +
      L([
        '<b>Synchronous speed</b> ns = 120 × f ÷ poles. A 4-pole motor: 1800 rpm at 60 Hz, 1500 rpm at 50 Hz.',
        '<b>Slip</b> – an induction motor runs slightly slower than ns, typically a few percent at full load. Example: 1800 rpm with 3 % slip → 1800 × 0.97 = 1746 rpm.',
        '<b>Direction</b> – follows the phase sequence; swap two phases to reverse. See ' + A('threephase.html', 'Three-Phase Systems') + '.']) +
      CALC('motor.html', 'Motors') + NOTE
    ],
    ['onboard', '🚢', 'Machines on board', () =>
      L([
        '<b>Generators</b> – a DC field on the rotor (from the exciter and AVR) is turned by the engine; the moving flux induces three-phase AC in the stator. See ' + A('dieselgen.html', 'Diesel Generators') + '.',
        '<b>Induction motors</b> – rotating stator field, rotor dragged round with slip. Pumps, fans, compressors, thrusters. See ' + A('motorguide.html', 'Electric Motors') + '.',
        '<b>Transformers</b> – Faraday’s law with no moving parts: AC flux in the core links two windings; voltage ratio = turns ratio. See ' + A('trafoguide.html', 'Transformers') + '.',
        '<b>Relays, contactors and solenoid valves</b> – electromagnets pulling an armature. Coil open-circuit or low voltage → drops out or fails to pull in. See ' + A('starters.html', 'Motor Starters') + ' and ' + A('iasplc.html', 'IAS, PLC & Alarms') + '.',
        '<b>Electromagnetic brakes</b> – many crane, winch and windlass motors have spring-applied brakes released by an electromagnet, so the brake sets on power loss. See ' + A('craneguide.html', 'Cranes') + '.',
        '<b>Current transformers (CTs)</b> – the primary current induces a small secondary current for meters and relays. Never open the secondary of a CT while primary current flows: short it first. See ' + A('protrelays.html', 'Protection Relays') + ' and ' + A('safety.html', 'Electrical Safety') + '.']) +
      CALC('generator.html', 'Generators') + NOTE
    ],
    ['eto', '🎓', 'What to remember', () =>
      L([
        'Field strength ∝ ampere-turns; iron concentrates flux until it saturates.',
        'e = N × ΔΦ/Δt – only changing flux induces voltage (Lenz: it opposes the change).',
        'Motor: F = BIL (left hand). Generator: e = BLv (right hand).',
        'ns = 120 f ÷ poles; induction motors run a few percent slow (slip).',
        'Never open-circuit a loaded CT.',
        `Next: ${A('elecbasics.html', 'Electronics Basics')}. Before: ${A('pfbasics.html', 'Power & Power Factor')}.`]) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>Reference pages for the laws, units and formulas used here. Links open in a new tab; pages can move or change.</p>' +
      `<ol class="srcs">${SRC.map(([t, u]) => `<li>${X(u, t)}</li>`).join('')}</ol>`
    ]
  ];
  const SRC = [
    ['BIPM – The International System of Units (SI Brochure): weber, tesla, henry', 'https://www.bipm.org/en/publications/si-brochure'],
    ['Wikipedia – Faraday’s law of induction', 'https://en.wikipedia.org/wiki/Faraday%27s_law_of_induction'],
    ['Wikipedia – Lenz’s law', 'https://en.wikipedia.org/wiki/Lenz%27s_law'],
    ['Wikipedia – Fleming’s left-hand rule for motors', 'https://en.wikipedia.org/wiki/Fleming%27s_left-hand_rule_for_motors'],
    ['Wikipedia – Fleming’s right-hand rule', 'https://en.wikipedia.org/wiki/Fleming%27s_right-hand_rule'],
    ['Nidec – Fleming’s law (motor glossary)', 'https://www.nidec.com/en/technology/motor/glossary/item/fleming_law'],
    ['Nidec – Characteristics of induction motors (slip)', 'https://www.nidec.com/en/technology/motor/basic/00027/'],
    ['University of Utah ECE 3600 – Induction motor notes (ns = 120f/P, slip)', 'https://my.ece.utah.edu/~ece3600/Notes_Induction_Motors_F22.pdf']
  ];
  ETO.page({
    title: 'Magnetism & Machines (Guide)', icon: '🧲', accent: '#0d9488',
    subtitle: 'Electrical fundamentals, part 5: magnetic field and flux, electromagnets and cores, Faraday’s and Lenz’s laws, motor and generator action, the rotating field and synchronous speed, and where each shows up on board.',
    refs: ['SI Brochure'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
