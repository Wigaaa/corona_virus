(function () {
  const { heading: H, stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const ST = '<b>Stamford</b>';
  const NOTE = '<p>The model shows a <b>typical</b> two-bearing brushless alternator with a permanent magnet generator. It is not a maker’s drawing and not to scale, and some gaps are made larger so you can see them. Points marked <b>Stamford</b> come from the owner’s manual of the Stamford HC4, HC5 and HC6 range and are examples from that range. Everything else is common practice. The manual for your own alternator always governs.</p>';
  const SRC = [
    ['Cummins Generator Technologies – Stamford HC4, HC5, HC6 alternators, owner’s manual A040J849 (Issue 9, September 2020): parts drawings, rectifier tests, winding and heater tests, bearings, PMG', 'https://www.stamford-avk.com/sites/stamfordavk/files/2020-09/HC-Owners-Manual-English.pdf'],
    ['three.js – the free 3D library used to draw the model (MIT licence, © three.js authors)', 'https://threejs.org']];
  const S = [];
  S.push(['model', '🧊', '3D model', () => ETO.v3d.model(MODEL) +
    `<p>More on excitation, the AVR and fault finding: ${A('dieselgen.html', 'Diesel Generators')}.</p>` + NOTE]);
  S.push(['parts', '🧩', 'Parts & checks', () =>
    `<p>The same parts as in the 3D model, in one list. <b>Before any check:</b> stop the engine and block it from starting, open and lock the breaker, switch off the heater supply, and prove the terminals dead.</p>` +
    '<div class="v3-parts">' + PARTS.map(([, n, a, b, c], i) => `<section><h4><i>${i + 1}</i>${n}</h4><p>${a}</p><div><p><em>What fails</em>${b}</p><p><em>What to check</em>${c}</p></div></section>`).join('') + '</div>' +
    H('Insulation test values') + `<p>${ST} method, 500 V between the winding and earth, reading after 1 minute:</p>` + L([
      'Main stator: take off the neutral-to-earth link, and join the three phase leads together if you can.',
      'PMG stator, exciter stator and the combined rotor: join both ends of the winding together if you can.',
      'After each test, discharge the winding with an earth rod for 5 minutes.',
      'Remove the test joints and put the neutral link back.']) + '<p>Common practice: take the leads off the AVR first, because the test voltage can damage it.</p>' +
    TB(['Winding', 'New, at least', 'In service, at least'], [['Main stator', '10 MΩ', '5 MΩ'], ['PMG stator', '5 MΩ', '3 MΩ'], ['Exciter stator', '10 MΩ', '5 MΩ'], ['Exciter rotor, rectifier and main rotor together', '10 MΩ', '5 MΩ'], ['Heater', '10 MΩ', '1 MΩ']]) + NOTE]);
  // part key, name, what it does, what fails, what to check
  const PARTS = [
    ['frame', 'Frame', 'Holds the stator and the two end brackets, and guides the cooling air.', 'Loose foot bolts, cracked welds, a bad earth connection.', 'Foot bolts and earth strap. Measure vibration at the same points each time and compare.'],
    ['stator', 'Main stator', 'The output winding. The turning field makes three-phase AC in it.', 'Low insulation from damp, oil and dirt. Overheating.', `Insulation test at 500 V: at least 5 MΩ in service (${ST}). Look for dark or loose winding ends.`],
    ['rotor', 'Main rotor', 'Four poles with DC coils. Turning, they are the strong moving magnet of the machine.', 'Earth fault, or shorted turns: more excitation current and vibration.', `Take the two DC leads off the rectifier and measure the winding with a micro-ohmmeter (${ST}). Compare with the manual.`],
    ['shaft', 'Shaft', 'Carries every turning part. The keyway takes the coupling from the engine.', 'Worn coupling, bad alignment, damage from shaft currents.', 'Coupling and alignment. A single-bearing machine has flexible discs bolted to the flywheel instead: look for cracks.'],
    ['fan', 'Cooling fan', 'Pulls air through the whole machine from the non-drive end.', 'Cracked blades. Blocked inlets or filters give hot windings.', `Look for cracks and damaged blades, and clean the filters. Never turn the rotor with a lever on the fan (${ST}).`],
    ['brackets', 'End brackets', 'Hold the bearings, so the rotor turns in the centre. The non-drive end bracket also carries the exciter stator and the PMG.', 'Loose bolts, worn bearing seat.', 'Bolt torque from the manual. Mark the position before you take a bracket off.'],
    ['bearings', 'Bearings', 'One at the drive end and one at the non-drive end.', 'Dry or too full of grease, wrong grease, shaft currents.', `Regreasable type: new grease every 4,000 to 4,500 hours or 6 months, with the amount on the label. Alarm at the highest ambient temperature plus 45 °C at the drive end, plus 40 °C at the other end (${ST}). Do not bridge an insulated bearing.`],
    ['exstator', 'Exciter stator', 'Stands still. A small DC from the AVR makes its magnetic field.', 'Open winding or loose lead: no output voltage.', 'Take leads F1 and F2 off the AVR and measure the resistance. Compare with the manual.'],
    ['exrotor', 'Exciter rotor', 'A three-phase winding that turns inside the exciter stator and makes AC for the diodes.', 'Overheats when a diode is shorted.', `Take its leads off the diodes and measure between phases with a micro-ohmmeter (${ST}). All three should be equal.`],
    ['rect', 'Rotating rectifier', 'Six diodes on two half-round plates change the AC to DC for the main rotor. The varistor absorbs voltage spikes.', 'Open or shorted diode, burnt varistor, loose lead.', `One lead off, then test. Forward 0.3 to 0.9 V. Reverse at least 20 MΩ at 1,000 V DC. Varistor more than 100 MΩ. If one diode is bad, change all six and the varistor. Diode torque 2.6 to 3.1 Nm (${ST}).`],
    ['pmg', 'PMG', 'Permanent magnet generator on the shaft end. It feeds the AVR on its own, also during a short circuit. Not every alternator has one.', 'Open winding, magnets touching the stator.', `Take leads P2, P3 and P4 off the AVR and measure between each pair: all equal. <b>Strong magnets:</b> stay away if you have a pacemaker or another implant (${ST}).`],
    ['tbox', 'Terminal box', 'The main cables leave here: U, V, W and neutral N.', 'Loose terminal, hot joint, rubbed cable.', 'Infrared picture under load, then tightness when dead. Cables clamped, no strain on the terminals.'],
    ['avr', 'AVR', 'Automatic voltage regulator. Measures the output voltage and changes the small DC to the exciter stator.', 'Lost measuring voltage, loose plug, vibration.', 'Clean, firm on its rubber mounts, plugs tight. Write down all settings before you change it.'],
    ['heater', 'Anti-condensation heater', 'Keeps the windings warm and dry when the machine is stopped.', 'Burnt-out element, or supply left off.', `With the machine stopped, its supply must be there: 120 or 240 V in this range (${ST}). <b>So it is live when the engine is stopped.</b> Lock it off before you work.`]
  ];
  S.push(['sources', '🔗', 'Sources', () => sourceList(SRC) + NOTE]);

  // ---------- the model: X = shaft line, drive end at the left (–X) ----------
  const CU = 0xc8743a, CU2 = 0xdd9a4c, FE = 0x8b97a5, FE2 = 0x6d7988, PAINT = 0x3d7391, PAINT2 = 0x2c5871, STEEL = 0xc3cad2;
  const C0 = 210, C1 = 480; // part of the stator that stays in the cut-open view (degrees)
  function build(K) {
    const { T, sector, ext, poly, cyl, lathe, box, tube, at, pol } = K, R = Math.PI / 180;
    const both = (g, ri, ro, x, len, c, m, r) => { g.add(ext(sector(ri, ro), x, len, 60), c, m, r, 'f'); g.add(ext(sector(ri, ro, C0, C1), x, len, 60), c, m, r, 'c'); };

    // 1 frame: barrel, end flanges, feet, lifting eyes
    const fr = K.group('frame', [-1.5, 3.5, 0]);
    both(fr, 1.3, 1.37, -1.75, 3.5, PAINT, 0.25, 0.5); both(fr, 1.3, 1.45, -1.75, 0.09, PAINT2, 0.25, 0.5); both(fr, 1.3, 1.45, 1.66, 0.09, PAINT2, 0.25, 0.5);
    [-1, 1].forEach(z => { fr.add(box(-1.45, -1.62, z * 1.02 - 0.24, 1.45, -1.54, z * 1.02 + 0.24), PAINT2, 0.25, 0.5); [-1.2, 0, 1.2].forEach(x => fr.add(box(x - 0.05, -1.56, z * 0.98 - 0.12, x + 0.05, -0.93, z * 0.98 + 0.12), PAINT2, 0.25, 0.5)); [-1.25, 1.25].forEach(x => { const b = new T.CylinderGeometry(0.07, 0.07, 0.07, 6); b.translate(x, -1.51, z * 1.14); fr.add(b, STEEL, 0.8, 0.3); }); });
    [-1.45, 1.35].forEach(x => { const e = new T.TorusGeometry(0.11, 0.035, 10, 24); e.translate(x, 1.5, 0); fr.add(e, STEEL, 0.8, 0.35); });

    // 2 main stator: core with 48 slots, slot bars and end windings
    const sg = K.group('stator', [3.1, 3.5, 0]), N = 48, P = 360 / N, X0 = -0.95, X1 = 0.65;
    const core = (a0, a1, full) => { const n0 = Math.round(a0 / P), n1 = Math.round(a1 / P), pt = []; const at2 = (r, a) => [r * Math.cos(a * R), r * Math.sin(a * R)];
      for (let i = n0; i < n1; i++) { const c = (i + 0.5) * P, w = 1.75; pt.push(at2(0.8, i * P), at2(0.8, c - w), at2(1.0, c - w * 0.86), at2(1.0, c + w * 0.86), at2(0.8, c + w)); }
      if (full) { const s = new T.Shape(); s.absarc(0, 0, 1.28, 0, 2 * Math.PI, false); const h = new T.Path(); pt.reverse().forEach(([x, y], i) => i ? h.lineTo(x, y) : h.moveTo(x, y)); h.closePath(); s.holes.push(h); return s; }
      pt.push(at2(0.8, a1)); const o = []; for (let i = 0; i <= 40; i++) o.push(at2(1.28, a1 + (a0 - a1) * i / 40)); return poly(pt.concat(o)); };
    sg.add(ext(core(0, 360, true), X0, X1 - X0, 60), FE, 0.6, 0.5, 'f'); sg.add(ext(core(C0, C1), X0, X1 - X0, 60), FE, 0.6, 0.5, 'c');
    const kept = a => { a = ((a - C0) % 360 + 360) % 360; return a < C1 - C0; };
    for (let i = 0; i < N; i++) {
      const a = (i + 0.5) * P, b = a + 10 * P, m1 = kept(a) ? 'a' : 'f', m2 = kept(a) && kept(b) && kept(a + 5 * P) ? 'a' : 'f';
      sg.add(ext(sector(0.83, 0.985, a - 1.3, a + 1.3), X0 - 0.1, X1 - X0 + 0.2, 3), CU, 0.45, 0.45, m1);
      [[X0 - 0.08, -1], [X1 + 0.08, 1]].forEach(([x, s]) => { const pts = []; for (let j = 0; j <= 8; j++) { const t = j / 8; pts.push(pol(x + s * (0.05 + 0.23 * Math.sin(Math.PI * t)), 0.87 + 0.12 * t + 0.05 * Math.sin(Math.PI * t), a + (b - a) * t)); } sg.add(tube(pts, 0.036, 14, 5), CU, 0.45, 0.45, m2); });
    }

    // 3 main rotor: 4 salient poles, field coils, damper bars
    const rg = K.group('rotor', [0, 0, 0], true), po = [];
    for (let k = 0; k < 4; k++) { const f = 45 + 90 * k, loc = (u, v) => [u * Math.cos(f * R) - v * Math.sin(f * R), u * Math.sin(f * R) + v * Math.cos(f * R)];
      [[0.36, -0.24], [0.57, -0.24], [0.565, -0.42]].forEach(q => po.push(loc(...q))); for (let j = -8; j <= 8; j++) { const a = j * 4.5 * R; po.push(loc(0.775 * Math.cos(a), 0.775 * Math.sin(a))); } [[0.565, 0.42], [0.57, 0.24], [0.36, 0.24]].forEach(q => po.push(loc(...q))); }
    rg.add(ext(poly(po), X0, X1 - X0), FE2, 0.6, 0.5);
    for (let k = 0; k < 4; k++) { const f = 45 + 90 * k, xc = (X0 + X1) / 2, h = (X1 - X0) / 2;
      const s = new T.Shape(), rr = (q, w, l, c) => { q.moveTo(-l + c, -w); q.lineTo(l - c, -w); q.quadraticCurveTo(l, -w, l, -w + c); q.lineTo(l, w - c); q.quadraticCurveTo(l, w, l - c, w); q.lineTo(-l + c, w); q.quadraticCurveTo(-l, w, -l, w - c); q.lineTo(-l, -w + c); q.quadraticCurveTo(-l, -w, -l + c, -w); };
      rr(s, 0.375, h + 0.15, 0.12); const o = new T.Path(); rr(o, 0.25, h + 0.02, 0.03); s.holes.push(o);
      // two half-height coils with a thin gap, so the coil reads as wound layers
      [[0.425, 0.058], [0.495, 0.058]].forEach(([u, d]) => { const g = new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 6 }); g.rotateX(-Math.PI / 2); g.translate(xc, u, 0); rg.add(at(g, f - 90), CU2, 0.45, 0.42); });
      [-24, -12, 0, 12, 24].forEach(d => { const q = pol(0, 0.735, f + d); rg.add(cyl(0.02, X0 - 0.05, X1 - X0 + 0.1, q[1], q[2], 8), CU, 0.6, 0.35); });
      [X0 - 0.06, X1 + 0.03].forEach(x => rg.add(ext(sector(0.71, 0.765, f - 30, f + 30), x, 0.03, 10), CU, 0.6, 0.35)); }

    // 4 shaft
    const sh = K.group('shaft', [0, 0, 0], true);
    sh.add(lathe([[-3.05, 0], [-3.05, 0.18], [-3.02, 0.2], [-2.2, 0.2], [-2.2, 0.24], [-1.74, 0.24], [-1.74, 0.3], [-1.3, 0.3], [-1.3, 0.37], [1.0, 0.37], [1.0, 0.26], [1.72, 0.26], [1.72, 0.2], [2.06, 0.2], [2.06, 0.13], [2.52, 0.13], [2.52, 0]], 48), STEEL, 0.85, 0.28);
    sh.add(box(-2.95, 0.14, -0.05, -2.4, 0.235, 0.05), 0x4b5563, 0.6, 0.5);

    // 5 fan at the drive end
    const fg = K.group('fan', [-0.95, 0, 0], true);
    fg.add(ext(sector(0.3, 0.82), -1.44, 0.03, 40), 0xe0a92e, 0.35, 0.45); fg.add(ext(sector(0.62, 0.84), -1.7, 0.03, 40), 0xe0a92e, 0.35, 0.45); fg.add(cyl(0.4, -1.5, 0.09, 0, 0, 32), 0xe0a92e, 0.35, 0.45);
    for (let i = 0; i < 12; i++) { const g = box(-1.68, 0.44, -0.015, -1.43, 0.82, 0.015); fg.add(at(g, i * 30), 0xe0a92e, 0.35, 0.45); }

    // 6 end brackets: rim, spokes, bearing housing
    const bracket = (x, ex, hub, hx, hl, so) => { const g = K.group('brackets', ex, false, so); both(g, 1.18, 1.44, x, 0.1, PAINT2, 0.3, 0.5); g.add(ext(sector(hub, hub + 0.1), hx, hl, 40), PAINT2, 0.3, 0.5); g.add(ext(sector(hub, hub + 0.16), x, 0.1, 40), PAINT2, 0.3, 0.5);
      for (let i = 0; i < 8; i++) { const a = 22.5 + i * 45, b = box(x + 0.01, hub + 0.1, -0.055, x + 0.09, 1.2, 0.055); g.add(at(b, a), PAINT2, 0.3, 0.5, kept(90 + a) ? 'a' : 'f'); }
      for (let i = 0; i < 8; i++) { const q = pol(0, 1.38, i * 45 + 5), b = cyl(0.045, x - 0.02, 0.14, q[1], q[2], 6); g.add(b, STEEL, 0.8, 0.3, kept(i * 45 + 5) ? 'a' : 'f'); } return g; };
    bracket(-1.86, [-1.75, 0, 0], 0.42, -2.0, 0.26, [0.75, 0, 0]);
    const nb = bracket(1.76, [2.0, 0, 0], 0.38, 1.76, 0.3, [-0.65, 0, 0]);
    for (let i = 0; i < 4; i++) { const q = pol(0, 0.77, 45 + 90 * i); nb.add(cyl(0.03, 1.5, 0.3, q[1], q[2], 10), STEEL, 0.8, 0.35); }

    // 7 bearings
    const bearing = (x, w, ri, ro, ex, so) => { const g = K.group('bearings', ex, true, so), m = (ri + ro) / 2, d = (ro - ri) * 0.24; g.add(ext(sector(ri, m - d), x, w, 40), STEEL, 0.9, 0.2); g.add(ext(sector(m + d, ro), x, w, 40), STEEL, 0.9, 0.2); for (let i = 0; i < 11; i++) { const q = pol(x + w / 2, m, i * 360 / 11), s = new T.SphereGeometry(d * 1.35, 14, 10); s.translate(...q); g.add(s, 0xe5e9ee, 0.95, 0.12); } };
    bearing(-1.98, 0.17, 0.24, 0.42, [-2.45, 0, 0], [1.5, 0, 0]); bearing(1.8, 0.17, 0.2, 0.38, [2.95, 0, 0], [-1.45, 0, 0]);

    // 8 exciter stator: ring with 8 inward poles and coils
    const es = K.group('exstator', [3.9, 2.7, 0]);
    both(es, 0.66, 0.82, 1.2, 0.3, FE, 0.6, 0.5);
    for (let i = 0; i < 8; i++) { const a = 15 + i * 45, m = kept(a) && kept(a - 14) && kept(a + 14) ? 'a' : 'f'; es.add(ext(sector(0.5, 0.67, a - 7, a + 7), 1.2, 0.3, 6), FE, 0.6, 0.5, m); es.add(ext(sector(0.5, 0.53, a - 14, a + 14), 1.2, 0.3, 8), FE, 0.6, 0.5, m); [-1, 1].forEach(s => es.add(ext(sector(0.545, 0.645, a + s * 10.5 - 3, a + s * 10.5 + 3), 1.16, 0.38, 4), CU, 0.45, 0.45, m)); [1.15, 1.5].forEach(x => es.add(ext(sector(0.545, 0.645, a - 13, a + 13), x, 0.05, 6), CU, 0.45, 0.45, m)); }

    // 9 exciter rotor: slotted core with winding
    const er = K.group('exrotor', [0.75, 0, 0], true);
    er.add(ext(sector(0.26, 0.41), 1.2, 0.3, 40), FE2, 0.6, 0.5);
    for (let i = 0; i < 24; i++) { er.add(ext(sector(0.4, 0.475, i * 15, i * 15 + 8), 1.2, 0.3, 3), FE2, 0.6, 0.5); er.add(ext(sector(0.4, 0.465, i * 15 + 8.6, i * 15 + 14.4), 1.16, 0.38, 3), CU2, 0.45, 0.42); }
    [1.12, 1.5].forEach(x => { const t = new T.TorusGeometry(0.42, 0.045, 10, 48); t.rotateY(Math.PI / 2); t.translate(x + 0.02, 0, 0); er.add(t, CU2, 0.45, 0.42); });

    // 10 rotating rectifier: two half-round plates, 3 + 3 diodes, varistor
    const rc = K.group('rect', [1.4, 0, 0], true), RX = 1.6;
    rc.add(ext(sector(0.27, 0.5), RX - 0.03, 0.03, 40), 0x7a4a2a, 0, 0.8);
    [[4, 176, 0xd9dee3], [184, 356, 0xb9c4cf]].forEach(([a, b, c]) => rc.add(ext(sector(0.29, 0.49, a, b), RX, 0.04, 30), c, 0.75, 0.3));
    [35, 90, 145, 215, 270, 325].forEach(a => { const q = pol(0, 0.39, a), red = a < 180 ? 0xc0392b : 0x2563eb; rc.add(cyl(0.05, RX + 0.04, 0.035, q[1], q[2], 6), 0xd4a13a, 0.8, 0.3); rc.add(cyl(0.036, RX + 0.075, 0.05, q[1], q[2], 14), red, 0.1, 0.5); rc.add(cyl(0.012, RX + 0.12, 0.05, q[1], q[2], 8), STEEL, 0.9, 0.3); });
    { const q = pol(0, 0.39, 180); rc.add(cyl(0.062, RX + 0.05, 0.04, q[1], q[2], 24), 0x7c3aed, 0.05, 0.5); }

    // 11 PMG: magnet rotor, wound stator, cover
    const pr = K.group('pmg', [3.45, 0, 0], true, [-0.55, 0, 0]);
    pr.add(cyl(0.22, 2.14, 0.24, 0, 0, 32), FE2, 0.6, 0.5);
    for (let i = 0; i < 8; i++) pr.add(ext(sector(0.215, 0.275, i * 45 + 2, i * 45 + 43), 2.14, 0.24, 8), i % 2 ? 0xc0392b : 0x2f6fb5, 0.3, 0.4);
    const ps = K.group('pmg', [4.2, 0, 0]);
    both(ps, 0.4, 0.49, 2.13, 0.26, FE, 0.6, 0.5);
    for (let i = 0; i < 12; i++) { const a = i * 30 + 15, m = kept(a) && kept(a - 11) && kept(a + 11) ? 'a' : 'f'; ps.add(ext(sector(0.295, 0.41, a - 5, a + 5), 2.13, 0.26, 4), FE, 0.6, 0.5, m); ps.add(ext(sector(0.32, 0.39, a - 11, a + 11), 2.1, 0.32, 5), CU, 0.45, 0.45, m); }
    const pc = K.group('pmg', [4.85, 0, 0], false, [0.6, 0, 0]);
    both(pc, 0.52, 0.55, 2.06, 0.5, PAINT, 0.25, 0.5); both(pc, 0.52, 0.62, 2.06, 0.03, PAINT, 0.25, 0.5); pc.add(ext(sector(0, 0.55), 2.56, 0.03, 40), PAINT, 0.25, 0.5, 'f'); pc.add(ext(sector(0, 0.55, C0, C1), 2.56, 0.03, 40), PAINT, 0.25, 0.5, 'c');

    // 12 terminal box: the front panel is left out in the cut-open view
    const tb = K.group('tbox', [-1.5, 4.3, 0]), BX = [-0.95, 1.05], Y = [1.34, 2.12];
    tb.add(box(BX[0], Y[0], -0.64, BX[1], Y[1], -0.61), PAINT, 0.25, 0.5); tb.add(box(BX[0], Y[0], -0.64, BX[0] + 0.03, Y[1], 0.64), PAINT, 0.25, 0.5); tb.add(box(BX[1] - 0.03, Y[0], -0.64, BX[1], Y[1], 0.64), PAINT, 0.25, 0.5);
    tb.add(box(BX[0], Y[0], 0.61, BX[1], Y[1], 0.64), PAINT, 0.25, 0.5, 'f'); tb.add(box(BX[0] - 0.04, Y[1], -0.68, BX[1] + 0.04, Y[1] + 0.05, 0.68), PAINT2, 0.25, 0.5, 'f'); tb.add(box(BX[0] - 0.04, Y[1], -0.68, BX[1] + 0.04, Y[1] + 0.05, -0.1), PAINT2, 0.25, 0.5, 'c');
    tb.add(box(BX[0], Y[0] + 0.03, -0.61, BX[1], Y[0] + 0.06, 0.61), PAINT, 0.25, 0.5);
    tb.add(box(BX[0] + 0.05, Y[0] + 0.06, 0.05, BX[0] + 1.35, Y[0] + 0.1, 0.5), 0x9a5b34, 0, 0.8);
    [0, 1, 2, 3].forEach(i => { const x = BX[0] + 0.24 + i * 0.32, c = [0x8b5a2b, 0x222831, 0x9aa3ad, 0x2563eb][i]; tb.add(box(x - 0.07, Y[0] + 0.1, 0.1, x + 0.07, Y[0] + 0.24, 0.45), c, 0.05, 0.6); tb.add(box(x - 0.045, Y[0] + 0.24, 0.12, x + 0.045, Y[0] + 0.27, 0.43), CU, 0.75, 0.3); [0.19, 0.36].forEach(z => { const b = new T.CylinderGeometry(0.03, 0.03, 0.08, 6); b.translate(x, Y[0] + 0.3, z); tb.add(b, STEEL, 0.85, 0.3); }); });

    // 13 AVR: board with parts, at the non-drive end of the terminal box
    const av = K.group('avr', [2.2, 4.3, 0]);
    av.add(box(0.46, 1.44, 0.2, 0.98, 2.02, 0.23), 0x15803d, 0.05, 0.6); av.add(box(0.5, 1.72, 0.23, 0.74, 1.96, 0.33), 0x1f2937, 0.1, 0.6); av.add(box(0.79, 1.72, 0.23, 0.95, 1.96, 0.36), 0xd1d5db, 0.8, 0.3); av.add(box(0.5, 1.47, 0.23, 0.94, 1.55, 0.34), 0x2563eb, 0.05, 0.5);
    [0.56, 0.68, 0.8].forEach(x => { const c = new T.CylinderGeometry(0.04, 0.04, 0.09, 16); c.rotateX(Math.PI / 2); c.translate(x, 1.63, 0.275); av.add(c, 0xd97706, 0.1, 0.5); });

    // 14 heater: rod at the bottom of the frame
    const ht = K.group('heater', [3.9, 5.5, 0]);
    ht.add(tube([[1.3, -1.1, -0.5], [1.3, -1.17, -0.2], [1.3, -1.19, 0], [1.3, -1.17, 0.2], [1.3, -1.1, 0.5]], 0.05, 20, 10), 0xb91c1c, 0.4, 0.4); [-0.5, 0.5].forEach(z => { const e = new T.SphereGeometry(0.05, 12, 8); e.translate(1.3, -1.1, z); ht.add(e, 0xb91c1c, 0.4, 0.4); }); [-0.32, 0.32].forEach(z => ht.add(box(1.26, -1.29, z - 0.03, 1.34, -1.1, z + 0.03), STEEL, 0.8, 0.35));

    // current paths (green), field and sensing
    const G = 0x16a34a, AM = 0xf59e0b;
    K.lead('p1', [[2.26, 0.47, 0.1], [2.3, 0.95, 0.35], [1.95, 1.45, 0.75], [1.35, 1.6, 0.8], [0.9, 1.52, 0.44]], G);
    K.lead('p2', [[0.62, 1.5, 0.36], [0.8, 1.32, 0.85], [1.2, 1.05, 0.9], [1.34, 0.72, 0.62]], G);
    K.lead('p4', [[1.5, 0.45, 0], [1.56, 0.5, 0], [1.66, 0.45, 0.02]], G, { spin: true, r: 0.022 });
    [0, 180].forEach(a => { const p = (x, r, d = 0) => pol(x, r, a + 20 + d); K.lead('p5', [p(1.64, 0.34), p(1.62, 0.29), p(1.1, 0.29), p(1.0, 0.4), p(0.84, 0.46)], a ? 0x3b82f6 : 0xef4444, { spin: true, r: 0.02 }); });
    [0, 1, 2].forEach(i => K.lead('p6', [[0.3 - i * 0.3, 1.0, 0.72 - i * 0.02], [0.2 - i * 0.3, 1.25, 0.78], [-0.07 - i * 0.32, 1.45, 0.66], [BX[0] + 0.88 - i * 0.32, 1.66, 0.42]], G, { r: 0.024 }));
    K.lead('p7', [[-0.07, 1.7, 0.3], [0.05, 1.95, 0.42], [0.3, 1.98, 0.45], [0.52, 1.84, 0.42]], AM, { dash: 9, r: 0.018 });
    [-0.75, -0.25, 0.25, 0.75].forEach(z => K.lead('air', [[3.0, z * 0.9, 1.0], [2.2, z * 0.95, 0.95], [1.6, z, 0.9]].map(([x, y, q]) => [x, y, q * 0.95]), 0x38bdf8, { r: 0.022 }));
    [[-0.9, 0.9], [0, 1.25], [0.9, 0.9]].forEach(([y, z]) => K.lead('air', [[-1.58, y * 0.95, z * 0.95], [-1.95, y * 1.25, z * 1.2], [-2.35, y * 1.6, z * 1.45]], 0x38bdf8, { r: 0.022 }));
  }

  const MODEL = {
    id: 'alternator', title: 'Brushless alternator', sub: 'Typical arrangement – not to scale. Your alternator’s manual governs.', alt: '3D model of a brushless alternator, cut open: shaft with fan, main rotor, exciter rotor and rotating diodes inside the stator, terminal box on top',
    poster: (window.ETO_P3D || {}).alternator, parts: PARTS, soloCut: ['tbox'], build,
    views: { home: [0.55, 0.36, 1], ex: [0.18, 0.3, 1], part: [0.75, 0.34, 1], parts: { rect: [1, 0.25, 0.75], pmg: [0.9, 0.34, 1], fan: [-0.8, 0.3, 1], avr: [0.35, 0.25, 1], heater: [0.9, 0.5, 0.8], shaft: [0.35, 0.3, 1], bearings: [0.95, 0.3, 1], tbox: [0.35, 0.4, 1] } },
    idle: 'Drive end on the left, non-drive end on the right. Tap a part to open it on the full screen, with what it does, what fails and what to check.',
    runText: 'Slowed down so you can follow it. It turns clockwise seen from the drive end, as standard in the Stamford range. The shaft turns the main rotor, fan, exciter rotor, diodes and PMG magnets together. Everything else stands still. Blue arrows: cooling air goes in at the non-drive end and out at the drive end.',
    pathTitle: 'Follow the power',
    path: [
      { t: 'PMG feeds the AVR', d: 'The magnets turn with the shaft and make AC in the PMG stator. This supply does not depend on the main output. Without a PMG, the AVR is fed from the main winding.', on: ['pmg', 'avr'], leads: ['p1'] },
      { t: 'AVR feeds the exciter stator', d: 'The AVR sends a small, controlled DC to the exciter stator (F1 and F2). This is the only place where the output voltage is controlled.', on: ['avr', 'exstator'], leads: ['p2'] },
      { t: 'The exciter rotor makes AC', d: 'It turns inside the standing field, so AC is made in its winding. Only magnetism crosses the air gap. That is why no brushes are needed.', on: ['exstator', 'exrotor'] },
      { t: 'The diodes make DC', d: 'Six diodes turn with the shaft and change the AC into DC. You cannot measure them while running. A bad diode shows as a higher exciter current for the same load.', on: ['exrotor', 'rect'], leads: ['p4'] },
      { t: 'DC magnetises the main rotor', d: 'Two leads (red + and blue −) run along the shaft to the four poles. The poles are now strong magnets: north, south, north, south.', on: ['rect', 'rotor'], leads: ['p5'] },
      { t: 'The main stator gives the output', d: 'The turning poles make three-phase AC in the main winding. It leaves through the terminal box: U, V and W, with the neutral N.', on: ['rotor', 'stator', 'tbox'], leads: ['p6'] },
      { t: 'The AVR checks the result', d: 'It measures the output voltage (dashed line). Voltage too low: more DC to the exciter. Voltage too high: less. Then the circle starts again at step 2.', on: ['tbox', 'avr'], leads: ['p7'] }]
  };

  ETO.page({
    title: 'Brushless Alternator 3D Model', icon: '🧊', accent: '#0e7490',
    subtitle: 'Turn it, cut it open, take it apart and run it. Tap any part to see what it does, what fails and what to check, and follow the power from the magnets to the terminals.',
    refs: ['Stamford HC owner’s manual', 'Typical arrangement'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
