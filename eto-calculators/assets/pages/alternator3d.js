(function () {
  const { heading: H, stepList: L, table: tbl, pageLink: A, sourceList } = ETO.ui;
  const nb = a => a.map(x => x.replace(/ (MΩ|Nm|°C|kV)/g, '\u00a0$1')), TB = (h, r) => `<div class="v3-tb">${tbl(nb(h), r.map(nb))}</div>`; // value and unit stay on one line
  const ST = '<b>Stamford</b>';
  const NOTE = '<p>The model shows a <b>typical</b> two-bearing brushless alternator with a permanent magnet generator. It is not a maker’s drawing and not to scale, and some gaps are made larger so you can see them. The red faces are not painted on a real alternator: they show where the metal parts are cut open. Points marked <b>Stamford</b> come from the owner’s manual of the Stamford HC4, HC5 and HC6 range and are examples from that range. Everything else is common practice. The manual for your own alternator always governs.</p>';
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
  // materials (see the standard at the top of v3d.js)
  const look = (l, c) => ({ look: l, c });
  const PAINT = look('paint', 0x174a68), PAINT2 = look('paint', 0x123d57), FE = look('lam', 0x7b848e), FE2 = look('lam', 0x666f79), FS = look('lamf', 0x7b848e), FS2 = look('lamf', 0x666f79), WIND = look('wind', 0xa3552a), COIL = look('wind', 0xbd6d33), BAR = look('bare', 0xc07a45), BRASS = look('bare', 0xc9a24d),
    ZINC = look('zinc', 0xc9ced4), SHAFT = look('turned', 0xcdd2d8), CAST = look('cast', 0xb3b9bf), BOARD = look('plastic', 0x9a6138), BLACK = look('plastic', 0x1b2026), RUBBER = look('rubber', 0x17191c);
  const C0 = 210, C1 = 480; // part of the stator that stays in the cut-open view (degrees)
  const sans = (g, px, t, x, y, c = '#111827', al = 'center') => { g.font = `700 ${px}px Arial, Helvetica, sans-serif`; g.textAlign = al; g.textBaseline = 'middle'; g.fillStyle = c; g.fillText(t, x, y); };
  function build(K) {
    const { T, sector, ext, poly, cyl, lathe, box, rbox, rod, tube, ring, coil, label, plate, at, pol } = K, R = Math.PI / 180;
    const both = (g, ri, ro, x, len, c, b = 0) => { g.add(ext(sector(ri, ro), x, len, 60, b), c, 'f'); g.add(ext(sector(ri, ro, C0, C1), x, len, 60, b), c, 'c'); };
    const kept = a => { a = ((a - C0) % 360 + 360) % 360; return a < C1 - C0; };
    // hexagon bolt with washer, standing on a surface, along x or y (d = 1 or -1)
    const bolt = (g, ax, x, y, z, r, d = 1, mode) => { const t = r * 0.3, h = r * 1.15; g.add(ax === 'x' ? rod('x', r * 1.45, d > 0 ? x : x - t, y, z, t, 20) : rod('y', r * 1.45, x, d > 0 ? y : y - t, z, t, 20), ZINC, mode); g.add(ax === 'x' ? rod('x', r, d > 0 ? x + t : x - t - h, y, z, h, 6) : rod('y', r, x, d > 0 ? y + t : y - t - h, z, h, 6), ZINC, mode); };

    // 1 frame: barrel, end flanges, feet with foot bolts, lifting eyes, earth cable
    const fr = K.group('frame', [-1.5, 3.5, 0]);
    both(fr, 1.3, 1.37, -1.75, 3.5, PAINT); both(fr, 1.3, 1.45, -1.75, 0.09, PAINT2, 0.012); both(fr, 1.3, 1.45, 1.66, 0.09, PAINT2, 0.012);
    [-1, 1].forEach(z => { fr.add(rbox(-1.45, -1.62, z * 1.02 - 0.24, 1.45, -1.54, z * 1.02 + 0.24), PAINT2);
      [-1.2, 0, 1.2].forEach(x => { fr.add(rbox(x - 0.05, -1.56, z * 0.98 - 0.12, x + 0.05, -0.93, z * 0.98 + 0.12, 0.008), PAINT2); });
      [-1.36, 1.36].forEach(x => bolt(fr, 'y', x, -1.54, z * 1.14, 0.062)); });
    [-1.45, 1.35].forEach(x => { fr.add(rod('y', 0.1, x, 1.35, 0, 0.05, 24), ZINC); fr.add(rod('y', 0.05, x, 1.39, 0, 0.05, 16), ZINC); const e = new T.TorusGeometry(0.11, 0.034, 14, 36); e.translate(x, 1.53, 0); fr.add(e, ZINC); });
    // earth cable from a foot to the ship's structure
    { const x = 0.62; bolt(fr, 'y', x, -1.525, 1.16, 0.034); fr.add(box(x - 0.035, -1.54, 1.12, x + 0.035, -1.526, 1.27), BAR); fr.add(tube([[x, -1.53, 1.25], [x + 0.03, -1.54, 1.32], [x + 0.12, -1.6, 1.38], [x + 0.32, -1.6, 1.42]], 0.026, 24, 10), look('plastic', 0x2f9e44)); fr.add(tube([[x, -1.507, 1.25], [x + 0.03, -1.517, 1.32], [x + 0.115, -1.577, 1.386], [x + 0.32, -1.577, 1.426]], 0.011, 24, 6), look('plastic', 0xf2c811)); }

    // 2 main stator: laminated core with 48 slots, slot bars and wedges, end windings with lacing, output leads
    const sg = K.group('stator', [3.1, 3.5, 0]), N = 48, P = 360 / N, X0 = -0.95, X1 = 0.65;
    const core = (a0, a1, full) => { const n0 = Math.round(a0 / P), n1 = Math.round(a1 / P), pt = []; const at2 = (r, a) => [r * Math.cos(a * R), r * Math.sin(a * R)];
      for (let i = n0; i < n1; i++) { const c = (i + 0.5) * P, w = 1.75; pt.push(at2(0.8, i * P), at2(0.8, c - w), at2(1.0, c - w * 0.86), at2(1.0, c + w * 0.86), at2(0.8, c + w)); }
      if (full) { const s = new T.Shape(); s.absarc(0, 0, 1.28, 0, 2 * Math.PI, false); const h = new T.Path(); pt.reverse().forEach(([x, y], i) => i ? h.lineTo(x, y) : h.moveTo(x, y)); h.closePath(); s.holes.push(h); return s; }
      pt.push(at2(0.8, a1)); const o = []; for (let i = 0; i <= 40; i++) o.push(at2(1.28, a1 + (a0 - a1) * i / 40)); return poly(pt.concat(o)); };
    sg.add(ext(core(0, 360, true), X0, X1 - X0, 60), FE, 'f'); sg.add(ext(core(C0, C1), X0, X1 - X0, 60), FE, 'c');
    const WEDGE = look('plastic', 0xb99f68), CORD = look('rubber', 0xd8d0ba);
    for (let i = 0; i < N; i++) {
      const a = (i + 0.5) * P, b = a + 10 * P, m1 = kept(a) ? 'a' : 'f', m2 = kept(a) && kept(b) && kept(a + 5 * P) ? 'a' : 'f';
      sg.add(ext(sector(0.83, 0.985, a - 1.3, a + 1.3), X0 - 0.1, X1 - X0 + 0.2, 3), WIND, m1);
      sg.add(ext(sector(0.802, 0.828, a - 1.5, a + 1.5), X0 - 0.03, X1 - X0 + 0.06, 3), WEDGE, m1);
      [[X0 - 0.08, -1], [X1 + 0.08, 1]].forEach(([x, s]) => { const pts = []; for (let j = 0; j <= 8; j++) { const t = j / 8; pts.push(pol(x + s * (0.05 + 0.23 * Math.sin(Math.PI * t)), 0.87 + 0.12 * t + 0.05 * Math.sin(Math.PI * t), a + (b - a) * t)); } sg.add(tube(pts, 0.036, 14, 7), WIND, m2);
        // lacing cord that holds the winding ends together: one stitch per coil over the outside
        const u = pol(x + s * 0.262, 1.02, a + 5 * P), v = pol(x + s * 0.262, 1.02, a + 6 * P), k = pol(x + s * 0.2, 1.058, a + 5.5 * P); sg.add(tube([u, k, v], 0.0085, 6, 5), CORD, kept(a + 5 * P) && kept(a + 6 * P) && m2 === 'a' ? 'a' : 'f'); });
    }
    [66, 78, 102, 114].forEach(a => sg.add(tube([pol(X1 + 0.12, 0.99, a - 5), pol(X1 + 0.24, 1.08, a - 3), pol(X1 + 0.26, 1.19, a), pol(X1 + 0.2, 1.29, a)], 0.036, 16, 10), look('rubber', 0x7a1f17)));

    // 3 main rotor: 4 salient poles of steel sheets, varnished field coils, damper bars and end pieces
    const rg = K.group('rotor', [0, 0, 0], true), po = [];
    for (let k = 0; k < 4; k++) { const f = 45 + 90 * k, loc = (u, v) => [u * Math.cos(f * R) - v * Math.sin(f * R), u * Math.sin(f * R) + v * Math.cos(f * R)];
      [[0.36, -0.24], [0.57, -0.24], [0.565, -0.42]].forEach(q => po.push(loc(...q))); for (let j = -8; j <= 8; j++) { const a = j * 4.5 * R; po.push(loc(0.775 * Math.cos(a), 0.775 * Math.sin(a))); } [[0.565, 0.42], [0.57, 0.24], [0.36, 0.24]].forEach(q => po.push(loc(...q))); }
    rg.add(ext(poly(po), X0, X1 - X0), FE2);
    for (let k = 0; k < 4; k++) { const f = 45 + 90 * k, xc = (X0 + X1) / 2, h = (X1 - X0) / 2;
      const s = new T.Shape(), rr = (q, w, l, c) => { q.moveTo(-l + c, -w); q.lineTo(l - c, -w); q.quadraticCurveTo(l, -w, l, -w + c); q.lineTo(l, w - c); q.quadraticCurveTo(l, w, l - c, w); q.lineTo(-l + c, w); q.quadraticCurveTo(-l, w, -l, w - c); q.lineTo(-l, -w + c); q.quadraticCurveTo(-l, -w, -l + c, -w); };
      rr(s, 0.375, h + 0.15, 0.12); const o = new T.Path(); rr(o, 0.25, h + 0.02, 0.03); s.holes.push(o);
      // two half-height coils with a thin gap, so the coil reads as wound layers
      [[0.425, 0.058], [0.495, 0.058]].forEach(([u, d]) => { const g = coil(s, d, 10); g.rotateX(-Math.PI / 2); g.translate(xc, u, 0); rg.add(at(g, f - 90), COIL); });
      [-24, -12, 0, 12, 24].forEach(d => { const q = pol(0, 0.735, f + d); rg.add(cyl(0.02, X0 - 0.05, X1 - X0 + 0.1, q[1], q[2], 14), BAR); });
      [X0 - 0.06, X1 + 0.03].forEach(x => rg.add(ext(sector(0.71, 0.765, f - 30, f + 30), x, 0.03, 16, 0.004), BAR));
      // tape bands that hold the coil ends
      [-1, 1].forEach(e => [-0.16, 0.16].forEach(z => { const g = box(xc + e * (h + 0.012), 0.418, z - 0.03, xc + e * (h + 0.158), 0.56, z + 0.03); rg.add(at(g, f - 90), CORD); })); }

    // 4 shaft with keyway and key
    const sh = K.group('shaft', [0, 0, 0], true);
    sh.add(lathe([[-3.05, 0], [-3.05, 0.18], [-3.02, 0.2], [-2.2, 0.2], [-2.2, 0.24], [-1.74, 0.24], [-1.74, 0.3], [-1.3, 0.3], [-1.3, 0.37], [1.0, 0.37], [1.0, 0.26], [1.72, 0.26], [1.72, 0.2], [2.06, 0.2], [2.06, 0.13], [2.52, 0.13], [2.52, 0]], 72), SHAFT);
    sh.add(rbox(-2.95, 0.14, -0.05, -2.4, 0.235, 0.05, 0.008), look('turned', 0x8d959e)); sh.add(rod('x', 0.05, -3.052, 0, 0, 0.01, 20), look('plastic', 0x3b424b));

    bolt(sh, 'x', 2.52, 0, 0, 0.06);

    // 5 fan at the drive end: cast wheel with blades, hub bolts
    const fg = K.group('fan', [-0.95, 0, 0], true);
    fg.add(ext(sector(0.3, 0.82), -1.44, 0.035, 60, 0.008), CAST); fg.add(ext(sector(0.62, 0.84), -1.7, 0.035, 60, 0.008), CAST); fg.add(ext(sector(0.3, 0.42), -1.53, 0.1, 48, 0.012), CAST);
    for (let i = 0; i < 12; i++) { const g = rbox(-1.68, 0.44, -0.016, -1.43, 0.82, 0.016, 0.005); fg.add(at(g, i * 30), CAST); }
    for (let i = 0; i < 6; i++) { const q = pol(0, 0.36, i * 60 + 15); bolt(fg, 'x', -1.53, q[1], q[2], 0.024, -1); }

    // 6 end brackets: rim, spokes, bearing housing, flange bolts
    const bracket = (x, ex, hub, hx, hl, so, d) => { const g = K.group('brackets', ex, false, so); both(g, 1.18, 1.44, x, 0.1, PAINT2, 0.012); g.add(ext(sector(hub, hub + 0.1), hx, hl, 48, 0.012), PAINT2); g.add(ext(sector(hub, hub + 0.16), x, 0.1, 48, 0.01), PAINT2);
      for (let i = 0; i < 8; i++) { const a = 22.5 + i * 45, b = rbox(x + 0.01, hub + 0.1, -0.055, x + 0.09, 1.2, 0.055, 0.014); g.add(at(b, a), PAINT2, kept(90 + a) ? 'a' : 'f'); }
      for (let i = 0; i < 12; i++) { const a = i * 30 + 5, q = pol(0, 1.38, a); bolt(g, 'x', d > 0 ? x + 0.1 : x, q[1], q[2], 0.036, d, kept(a) ? 'a' : 'f'); }
      for (let i = 0; i < 6; i++) { const q = pol(0, hub + 0.05, i * 60 + 30); bolt(g, 'x', d > 0 ? hx + hl : hx, q[1], q[2], 0.02, d); } return g; };
    const db = bracket(-1.86, [-1.75, 0, 0], 0.42, -2.0, 0.26, [0.75, 0, 0], -1);
    const nb = bracket(1.76, [2.0, 0, 0], 0.38, 1.76, 0.3, [-0.65, 0, 0], 1);
    for (let i = 0; i < 4; i++) { const q = pol(0, 0.77, 45 + 90 * i); nb.add(cyl(0.03, 1.5, 0.3, q[1], q[2], 14), ZINC); }
    // grease nipple on the drive end bearing housing
    { const q = pol(0, 0.52, 125); db.add(rod('y', 0.026, -1.93, q[1] - 0.02, q[2], 0.05, 6), BRASS); db.add(rod('y', 0.015, -1.93, q[1] + 0.03, q[2], 0.04, 12, 0.01), BRASS); }

    // 7 bearings: rings, balls, cage
    const RING = look('turned', 0xd6dade), BALL = look('bare', 0xe9edf1);
    const bearing = (x, w, ri, ro, ex, so) => { const g = K.group('bearings', ex, true, so), m = (ri + ro) / 2, d = (ro - ri) * 0.24; g.add(ext(sector(ri, m - d), x, w, 56, 0.008), RING); g.add(ext(sector(m + d, ro), x, w, 56, 0.008), RING); for (let i = 0; i < 11; i++) { const q = pol(x + w / 2, m, i * 360 / 11), s = new T.SphereGeometry(d * 1.35, 22, 16); s.translate(...q); g.add(s, BALL); g.add(ext(sector(m - d * 0.42, m + d * 0.42, i * 360 / 11 + 9, (i + 1) * 360 / 11 - 9), x + w * 0.28, w * 0.44, 6), BRASS); } };
    bearing(-1.98, 0.17, 0.24, 0.42, [-2.45, 0, 0], [1.5, 0, 0]); bearing(1.8, 0.17, 0.2, 0.38, [2.95, 0, 0], [-1.45, 0, 0]);

    // 8 exciter stator: ring with 8 inward poles and coils
    const es = K.group('exstator', [3.9, 2.7, 0]);
    both(es, 0.66, 0.82, 1.2, 0.3, FS);
    for (let i = 0; i < 8; i++) { const a = 15 + i * 45, m = kept(a) && kept(a - 14) && kept(a + 14) ? 'a' : 'f'; es.add(ext(sector(0.5, 0.67, a - 7, a + 7), 1.2, 0.3, 6), FS, m); es.add(ext(sector(0.5, 0.53, a - 14, a + 14), 1.2, 0.3, 8), FS, m); [-1, 1].forEach(s => es.add(ext(sector(0.545, 0.645, a + s * 10.5 - 3, a + s * 10.5 + 3), 1.16, 0.38, 4), COIL, m)); [1.15, 1.5].forEach(x => es.add(ext(sector(0.545, 0.645, a - 13, a + 13), x, 0.05, 8, 0.012), COIL, m));
      const b = a + 22.5; if (kept(b)) es.add(tube([pol(1.53, 0.6, a + 12), pol(1.56, 0.63, b), pol(1.53, 0.6, a + 33)], 0.011, 10, 6), look('plastic', 0x8f1d1d), kept(a - 14) && kept(a + 59) ? 'a' : 'f'); }

    // 9 exciter rotor: slotted core with three-phase winding
    const er = K.group('exrotor', [0.75, 0, 0], true);
    er.add(ext(sector(0.26, 0.41), 1.2, 0.3, 48), FS2);
    for (let i = 0; i < 24; i++) { er.add(ext(sector(0.4, 0.475, i * 15, i * 15 + 8), 1.2, 0.3, 3), FS2); er.add(ext(sector(0.4, 0.465, i * 15 + 8.6, i * 15 + 14.4), 1.16, 0.38, 3), COIL);
      [[1.16, -1], [1.54, 1]].forEach(([x, s]) => er.add(tube([pol(x, 0.432, i * 15 + 11.5), pol(x + s * 0.035, 0.42, i * 15 + 34), pol(x, 0.405, i * 15 + 56.5)], 0.026, 12, 6), COIL)); }

    // 10 rotating rectifier: two half-round plates, 3 + 3 diodes with leads, varistor
    const rc = K.group('rect', [1.4, 0, 0], true), RX = 1.6, WIRE = look('plastic', 0xe8e4da), POST = look('plastic', 0x3a2015);
    rc.add(ext(sector(0.27, 0.5), RX - 0.03, 0.03, 48), look('plastic', 0x7a4a2a));
    [[4, 176, 0xd9dee3], [184, 356, 0xb9c4cf]].forEach(([a, b, c]) => rc.add(ext(sector(0.29, 0.49, a, b), RX, 0.04, 40, 0.005), look('zinc', c)));
    [35, 90, 145, 215, 270, 325].forEach(a => { const q = pol(0, 0.4, a), e = pol(0, 0.315, a); rc.add(cyl(0.05, RX + 0.04, 0.03, q[1], q[2], 6), BRASS); rc.add(cyl(0.037, RX + 0.07, 0.045, q[1], q[2], 24, 0.032), look('plastic', a < 180 ? 0xc0392b : 0x2563eb)); rc.add(cyl(0.012, RX + 0.115, 0.03, q[1], q[2], 12), ZINC);
      rc.add(tube([[RX + 0.135, q[1], q[2]], [RX + 0.145, (q[1] * 1.2 + e[1]) / 2.2, (q[2] * 1.2 + e[2]) / 2.2], [RX + 0.125, e[1], e[2]], [RX + 0.1, e[1], e[2]]], 0.011, 14, 8), WIRE); rc.add(cyl(0.029, RX + 0.04, 0.012, e[1], e[2], 20), POST); rc.add(cyl(0.021, RX + 0.05, 0.035, e[1], e[2], 20), POST); rc.add(cyl(0.018, RX + 0.085, 0.016, e[1], e[2], 6), ZINC); }); // the lead ends on an insulated post, not on the plate
    { const q = pol(0, 0.39, 180), u = pol(0, 0.39, 162), v = pol(0, 0.39, 198); rc.add(cyl(0.062, RX + 0.07, 0.035, q[1], q[2], 32), look('plastic', 0x6d3fc4)); [u, v].forEach(e => { rc.add(tube([[RX + 0.085, (q[1] + e[1]) / 2, (q[2] + e[2]) / 2], [RX + 0.085, (q[1] + e[1] * 3) / 4, (q[2] + e[2] * 3) / 4], [RX + 0.05, e[1], e[2]]], 0.009, 8, 6), ZINC); rc.add(cyl(0.018, RX + 0.04, 0.02, e[1], e[2], 6), ZINC); }); }
    [0, 90, 180, 270].forEach(a => { const q = pol(0, 0.462, a + 12); bolt(rc, 'x', RX + 0.04, q[1], q[2], 0.014); });

    // 11 PMG: magnet rotor, wound stator, cover
    const pr = K.group('pmg', [3.45, 0, 0], true, [-0.55, 0, 0]);
    pr.add(cyl(0.22, 2.14, 0.24, 0, 0, 40), FS2);
    for (let i = 0; i < 8; i++) pr.add(ext(sector(0.215, 0.275, i * 45 + 2, i * 45 + 43), 2.14, 0.24, 12, 0.006), look('plastic', i % 2 ? 0xb8362a : 0x2c67a8));
    const ps = K.group('pmg', [4.2, 0, 0]);
    both(ps, 0.4, 0.49, 2.13, 0.26, FS);
    for (let i = 0; i < 12; i++) { const a = i * 30 + 15, m = kept(a) && kept(a - 11) && kept(a + 11) ? 'a' : 'f'; ps.add(ext(sector(0.295, 0.41, a - 5, a + 5), 2.13, 0.26, 4), FS, m); ps.add(ext(sector(0.32, 0.39, a - 11, a + 11), 2.09, 0.34, 8, 0.012), COIL, m); }
    const pc = K.group('pmg', [4.85, 0, 0], false, [0.6, 0, 0]);
    both(pc, 0.52, 0.55, 2.06, 0.5, PAINT); both(pc, 0.52, 0.62, 2.06, 0.03, PAINT, 0.006); pc.add(ext(sector(0, 0.55), 2.56, 0.03, 60, 0.008), PAINT, 'f'); pc.add(ext(sector(0, 0.55, C0, C1), 2.56, 0.03, 60, 0.008), PAINT, 'c');
    for (let i = 0; i < 6; i++) { const a = i * 60 + 10, q = pol(0, 0.59, a); bolt(pc, 'x', 2.09, q[1], q[2], 0.018, 1, kept(a) ? 'a' : 'f'); }

    // 12 terminal box: the front panel is left out in the cut-open view
    const tb = K.group('tbox', [-1.5, 4.3, 0]), BX = [-0.95, 1.05], Y = [1.34, 2.12], F = Y[0] + 0.06;
    tb.add(rbox(BX[0], Y[0], -0.64, BX[1], Y[1], -0.61, 0.006), PAINT); tb.add(rbox(BX[0], Y[0], -0.64, BX[0] + 0.03, Y[1], 0.64, 0.008), PAINT); tb.add(rbox(BX[1] - 0.03, Y[0], -0.64, BX[1], Y[1], 0.64, 0.008), PAINT);
    tb.add(rbox(BX[0] + 0.005, Y[0] + 0.005, 0.61, BX[1] - 0.005, Y[1] - 0.005, 0.645, 0.008), PAINT, 'f'); tb.add(rbox(BX[0] - 0.04, Y[1], -0.68, BX[1] + 0.04, Y[1] + 0.05, 0.68, 0.014), PAINT2, 'f'); tb.add(rbox(BX[0] - 0.04, Y[1], -0.68, BX[1] + 0.04, Y[1] + 0.05, -0.1, 0.014), PAINT2, 'c');
    tb.add(box(BX[0] + 0.02, Y[0] + 0.03, -0.62, BX[1] - 0.02, F, 0.615), PAINT);
    [[BX[0] + 0.1, 0], [BX[1] - 0.1, 0]].forEach(([x]) => [-0.56, 0.56].forEach(z => bolt(tb, 'y', x, Y[1] + 0.05, z, 0.026, 1, z > 0 ? 'f' : 'a')));
    [[BX[0] + 0.09, Y[0] + 0.09], [BX[1] - 0.09, Y[0] + 0.09], [BX[0] + 0.09, Y[1] - 0.09], [BX[1] - 0.09, Y[1] - 0.09]].forEach(([x, y]) => { tb.add(rod('z', 0.034, x, y, 0.645, 0.01, 20), ZINC, 'f'); tb.add(rod('z', 0.024, x, y, 0.655, 0.022, 6), ZINC, 'f'); });
    const danger = label('danger', 0.46, 0.4, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.lineJoin = 'round'; g.beginPath(); g.moveTo(w / 2, 34); g.lineTo(w - 24, h - 26); g.lineTo(24, h - 26); g.closePath(); g.fillStyle = '#ffcc00'; g.strokeStyle = '#111'; g.lineWidth = 30; g.stroke(); g.fill(); g.beginPath(); [[0.53, 0.3], [0.4, 0.62], [0.5, 0.62], [0.45, 0.86], [0.61, 0.53], [0.51, 0.53], [0.59, 0.3]].forEach(([x, y], i) => i ? g.lineTo(x * w, y * h) : g.moveTo(x * w, y * h)); g.closePath(); g.fillStyle = '#111'; g.fill(); });
    tb.add(plate(danger, (BX[0] + BX[1]) / 2, (Y[0] + Y[1]) / 2, 0.648), danger, 'f');
    // rating plate with empty fields: the real values are on your own machine
    const rate = label('rating', 0.62, 0.44, (g, w, h) => { g.fillStyle = '#dfe3e7'; g.fillRect(0, 0, w, h); g.strokeStyle = '#2b333c'; g.lineWidth = 5; g.strokeRect(9, 9, w - 18, h - 18); sans(g, 40, 'AC GENERATOR', w / 2, 44); [['kVA', 'V'], ['A', 'Hz'], ['cos φ', 'rpm'], ['Ins. class', 'IP'], ['Serial no.', '']].forEach((r, i) => r.forEach((t, j) => { if (!t) return; const x = 26 + j * (w / 2 - 8), y = 100 + i * 60, wide = i === 4; sans(g, 27, t, x, y, '#1f2937', 'left'); g.lineWidth = 2; g.strokeStyle = '#4b5563'; const o = wide || i === 3 && !j ? 136 : 84; g.strokeRect(x + o, y - 20, (wide ? w - 52 : w / 2 - 40) - o, 40); })); });
    tb.add(rbox(BX[1], 1.5, -0.33, BX[1] + 0.012, 1.96, 0.31, 0.004), ZINC); tb.add(plate(rate, BX[1] + 0.0135, 1.73, -0.01, 'x'), rate); [[1.525, -0.305], [1.525, 0.285], [1.935, -0.305], [1.935, 0.285]].forEach(([y, z]) => tb.add(rod('x', 0.011, BX[1] + 0.012, y, z, 0.008, 12), ZINC));
    // four main terminals: insulating block, copper bar, studs with nuts, inside lead in front, load cable with lug and gland at the back
    tb.add(rbox(BX[0] + 0.05, F, 0.02, BX[0] + 1.37, F + 0.04, 0.5, 0.008), BOARD);
    ['U', 'V', 'W', 'N'].forEach((n, i) => { const x = BX[0] + 0.24 + i * 0.32, c = [0x5b3a1e, 0x16191d, 0x7d8590, 0x1d4ed8][i], y = F + 0.21, lb = label('t' + n, 0.12, 0.1, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); sans(g, 82, n, w / 2, h / 2 + 5); });
      tb.add(rbox(x - 0.075, F + 0.04, 0.1, x + 0.075, F + 0.18, 0.45, 0.014), look('plastic', 0xa4452e)); tb.add(plate(lb, x, F + 0.11, 0.4515), lb); tb.add(rbox(x - 0.045, F + 0.18, 0.09, x + 0.045, y, 0.45, 0.004), BAR);
      [0.17, 0.38].forEach(z => { tb.add(box(x - 0.036, y, z - 0.05, x + 0.036, y + 0.016, z + 0.05), BAR); tb.add(rod('y', 0.034, x, y + 0.016, z, 0.008, 20), ZINC); tb.add(rod('y', 0.027, x, y + 0.024, z, 0.03, 6), ZINC); tb.add(rod('y', 0.0135, x, y + 0.054, z, 0.035, 14), BRASS); });
      tb.add(tube([[x, y + 0.012, 0.13], [x, y + 0.03, 0.04], [x, y + 0.03, -0.08], [x, y + 0.03, -0.3], [x, y + 0.03, -0.62], [x, y + 0.03, -0.9]], 0.048, 34, 18), look('plastic', c)); tb.add(rod('z', 0.033, x, y + 0.012, 0.075, 0.06, 14), BAR);
      tb.add(tube([[x + 0.03, y + 0.012, 0.38], [x + 0.085, y + 0.008, 0.38], [x + 0.145, y - 0.05, 0.38], [x + 0.16, y - 0.13, 0.38], [x + 0.16, F + 0.03, 0.38]], 0.027, 24, 12), look('rubber', 0x7a1f17));
      tb.add(rod('z', 0.088, x, y + 0.03, -0.68, 0.045, 6), BRASS); tb.add(rod('z', 0.074, x, y + 0.03, -0.74, 0.06, 24), BRASS); tb.add(rod('z', 0.086, x, y + 0.03, -0.61, 0.03, 6), BRASS); });

    // 13 AVR: circuit board on rubber mounts, at the non-drive end of the terminal box
    const av = K.group('avr', [2.2, 4.3, 0]), PCB = look('pcb', 0x1c7a45), Z = 0.23;
    av.add(rbox(0.44, F, 0.1, 1.0, 2.05, 0.118, 0.005), ZINC); [[0.49, 1.47], [0.95, 1.47], [0.49, 1.99], [0.95, 1.99]].forEach(([x, y]) => { av.add(rod('z', 0.03, x, y, 0.118, 0.09, 18), RUBBER); av.add(rod('z', 0.02, x, y, Z, 0.012, 6), ZINC); });
    av.add(rbox(0.46, 1.44, 0.208, 0.98, 2.02, Z, 0.004), PCB); av.add(rbox(0.54, 1.73, Z, 0.74, 1.95, 0.33, 0.014), BLACK);
    for (let i = 0; i < 6; i++) av.add(rbox(0.79 + i * 0.026, 1.75, Z, 0.802 + i * 0.026, 1.95, 0.37, 0.003), look('cast', 0xc3c8cd)); av.add(rbox(0.785, 1.745, Z, 0.94, 1.955, 0.26, 0.004), look('cast', 0xc3c8cd));
    av.add(rbox(0.54, 1.47, Z, 0.9, 1.55, 0.33, 0.008), look('plastic', 0x2a9d55)); for (let i = 0; i < 8; i++) { const x = 0.565 + i * 0.044; av.add(rod('z', 0.015, x, 1.522, 0.33, 0.004, 14), ZINC); av.add(box(x - 0.012, 1.519, 0.334, x + 0.012, 1.525, 0.336), BLACK); av.add(tube([[x, 1.475, 0.31], [x, 1.45, 0.335], [x + 0.006, 1.42, 0.33], [x + 0.01, F, 0.3]], 0.0095, 10, 6), look('plastic', [0xb91c1c, 0x1f2937, 0xd4a017, 0x2563eb, 0x15803d, 0xe5e7eb, 0xc2571a, 0x6b7280][i])); }
    [0.56, 0.645, 0.73].forEach(x => { av.add(rod('z', 0.032, x, 1.64, Z, 0.1, 24), look('plastic', 0x22304a)); av.add(rod('z', 0.029, x, 1.64, 0.33, 0.003, 24), ZINC); }); [0.81, 0.88].forEach(x => { av.add(rbox(x - 0.024, 1.615, Z, x + 0.024, 1.665, 0.29, 0.004), look('plastic', 0x2563eb)); av.add(rod('z', 0.013, x, 1.64, 0.29, 0.005, 14), BRASS); });
    av.add(rod('z', 0.011, 0.93, 1.71, Z, 0.03, 12), look('plastic', 0xdc2626));

    // 14 heater: hairpin element at the bottom of the frame, with clamps, terminal head and cable
    const ht = K.group('heater', [3.9, 5.5, 0]), arc = [[-1.1, 0.5], [-1.15, 0.32], [-1.18, 0.12], [-1.18, -0.12], [-1.15, -0.32]];
    ht.add(tube([...arc.map(([y, z]) => [1.24, y, z]), [1.25, -1.118, -0.45], [1.3, -1.1, -0.51], [1.35, -1.118, -0.45], ...arc.slice().reverse().map(([y, z]) => [1.36, y, z])], 0.024, 90, 14), look('bare', 0xb9a596));
    [-0.3, 0.02, 0.34].forEach(z => { const y = -1.155 + (Math.abs(z) > 0.2 ? 0.005 : -0.027); ht.add(rbox(1.19, -1.285 + (Math.abs(z) > 0.2 ? 0.025 : 0), z - 0.025, 1.41, y - 0.026, z + 0.025, 0.005), ZINC); ht.add(rbox(1.2, y + 0.024, z - 0.02, 1.4, y + 0.038, z + 0.02, 0.004), ZINC); bolt(ht, 'y', 1.3, y + 0.038, z, 0.014); });
    ht.add(rbox(1.17, -1.155, 0.48, 1.43, -1.03, 0.62, 0.014), BLACK); [1.2, 1.4].forEach(x => ht.add(rod('y', 0.01, x, -1.03, 0.55, 0.006, 12), ZINC));
    ht.add(rod('z', 0.036, 1.3, -1.09, 0.62, 0.025, 6), BRASS); ht.add(rod('z', 0.03, 1.3, -1.09, 0.645, 0.03, 18), BRASS); ht.add(tube([[1.3, -1.09, 0.66], [1.3, -1.08, 0.74], [1.3, -1.0, 0.84], [1.3, -0.87, 0.92]], 0.018, 24, 12), look('rubber', 0x2a2e34));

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
    views: { quick: [['3D', [0.55, 0.36, 1]], ['Front', [0, 0.1, 1]], ['Back', [0, 0.1, -1]], ['Drive end', [-1, 0.1, 0.02]], ['Non-drive end', [1, 0.1, 0.02]], ['Top', [0, 1, 0.02]]], home: [0.55, 0.36, 1], ex: [0.18, 0.3, 1], part: [0.75, 0.34, 1], parts: { rect: [1, 0.25, 0.75], pmg: [0.9, 0.34, 1], fan: [-0.8, 0.3, 1], avr: [0.35, 0.25, 1], heater: [0.9, 0.5, 0.8], shaft: [0.35, 0.3, 1], bearings: [0.95, 0.3, 1], tbox: [0.35, 0.4, 1] } },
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
