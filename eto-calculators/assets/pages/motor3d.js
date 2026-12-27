(function () {
  const { heading: H, stepList: L, table: tbl, pageLink: A, sourceList } = ETO.ui;
  const nb = a => a.map(x => x.replace(/ (MΩ|Nm|°C|kV)/g, '\u00a0$1')), TB = (h, r) => `<div class="v3-tb">${tbl(nb(h), r.map(nb))}</div>`; // value and unit stay on one line
  const WG = '<b>WEG</b>';
  const NOTE = '<p>The model shows a <b>typical</b> closed, fan-cooled squirrel-cage motor with feet and two ball bearings. It is not a maker’s drawing, and some gaps are made larger so you can see them. <b>The scale bar is near, not exact:</b> it is set for a shaft height of 160 mm. Then the shaft and the foot holes come within 7 mm of frame size 160M in the WEG catalogue. The red faces are not painted on a real motor: they show where the metal parts are cut open. Points marked <b>WEG</b> come from the general motor manual of WEG and are examples from that maker. Everything else is common practice. The manual and the rating plate of your own motor always govern.</p>';
  const SRC = [
    ['WEG – Installation, Operation and Maintenance Manual of Electric Motors, document 50033244 (Revision 43, April 2026): exploded view, insulation resistance, terminals, thermal protection, space heaters, lubrication, drains, tightening torques', 'https://static.weg.net/medias/downloadcenter/ha6/h39/WEG-WMO-safe-area-50033244-manual-pt-en-es.pdf'],
    ['WEG – W22 Technical Catalogue, Australia (R1, 05/2023): foot mount dimensions, frame 160M (page 28)', 'https://static.weg.net/medias/downloadcenter/h00/h9e/MKT-WMO-W22-Technical-Catalogue-Aus-R1-0523-web.pdf'],
    ['three.js – the free 3D library used to draw the model (MIT licence, © three.js authors)', 'https://threejs.org']];
  // part key, name, what it does, what fails, what to check
  const PARTS = [
    ['frame', 'Frame', 'Cast housing with cooling fins. It holds the stator and gives its heat to the air.', 'Fins blocked with dirt, oil or thick paint: the motor runs hot. Loose foot bolts, bad earth connection.', `Keep the fins clean (${WG}). Foot bolts tight, no gap under any foot, earth cable firm.`],
    ['stator', 'Stator', 'Steel core with the three-phase winding in its slots. It makes the turning magnetic field.', 'Damp, dirt, overheating, running on two phases.', `Insulation test at 500 V: values in “Parts &amp; checks”. Links off, then measure the resistance of the three windings: all equal.`],
    ['rotor', 'Cage rotor', 'Steel core with aluminium bars, joined by a ring at each end. No wires and no brushes. The bars are slightly twisted for a smooth and quiet run.', 'Broken bar or cracked ring: the current swings under steady load, slow start, vibration.', `Watch the ammeter under steady load. A current analysis shows broken bars without opening the motor: ${A('condition.html', 'Thermography & Condition Monitoring')}.`],
    ['shaft', 'Shaft', 'Takes the torque through the key and the coupling to the pump, fan or compressor.', 'Bad alignment, worn keyway, worn bearing seat.', `Alignment after every refit. For a test run without coupling, take the key out or fix it (${WG}).`],
    ['shields', 'End shields', 'Close both ends and hold the bearings, so the rotor turns in the centre of the stator.', 'Worn bearing seat or loose bolts: the rotor can touch the stator.', 'Mark the position before you take a shield off. Clean the seats and tighten the bolts crosswise.'],
    ['bearings', 'Bearings', 'One at the drive end and one at the fan end carry the rotor.', 'Too much, too little or wrong grease. Bad alignment. Currents from a variable-speed drive.', `Grease type, amount and interval are on the rating plate. Motor stopped: take out the grease outlet plug if there is one, pump in half, run about 1 minute, stop, pump in the rest, plug back in (${WG}). Never too much: it makes the bearing hot.`],
    ['seals', 'Shaft seals', 'Rubber rings that turn with the shaft. The lip touches the bearing cover and keeps water and dust out.', 'Hard, cracked or worn lip: water gets to the bearing.', `Look at them at every inspection and change them when you see wear or damage (${WG}).`],
    ['fan', 'Fan', 'Sits on the shaft and blows air along the fins. A slow shaft gives less air.', 'Broken blades, or loose on the shaft.', `Look for cracks. A fan held only by a tight fit must be replaced with a new one after you take it off (${WG}).`],
    ['cover', 'Fan cover', 'Protects people from the fan and guides the air along the fins.', 'Blocked grille, or a dent that touches the fan.', `Clean the grille. Free distance to the wall: at least one quarter of the cover diameter (${WG}).`],
    ['tbox', 'Terminal box', 'The supply cable and the wires of the thermistors and the heater come in here.', 'Water through a bad gasket, a loose gland or an open hole.', `Inside clean and dry, glands tight, unused holes closed with threaded plugs. The heater terminals can be live while the motor is off (${WG}).`],
    ['terms', 'Terminals and links', 'Six studs: the start and the end of each winding. The flat links make star or delta. The model is in delta.', 'Loose nut: hot joint, then running on two phases. Wrong links: weak or burnt motor.', `Connect as on the rating plate and tighten to the torque of your manual. Star and delta drawings: ${A('motorguide.html', 'Electric Motors')}.`],
    ['ptc', 'PTC thermistors', 'Three small sensors in the winding, one in each phase. When it gets too hot their resistance jumps up and a relay stops the motor.', 'Broken wire: the relay trips and the motor will not start.', `Never test them with an insulation tester: not more than 25 V (${WG}). Never bridge the relay.`],
    ['heater', 'Anti-condensation heater', 'Keeps the winding warm and dry while the motor is stopped.', 'Burnt-out tape, or supply left off after work.', `On when the motor is stopped, off when it runs (${WG}). <b>So it is live when the motor is stopped.</b> Lock it off before you work.`],
    ['drain', 'Drain plugs', 'Let condensed water out. They must sit at the lowest point.', 'Blocked with dirt or paint, or not at the bottom because the motor is mounted another way.', `Open them from time to time, let the water out and close them again. In wet places they may stay open on an IP55 motor. On IP56, IP65 and IP66 they stay closed (${WG}).`]
  ];
  const S = [];
  S.push(['model', '🧊', '3D model', () => ETO.v3d.model(MODEL) +
    `<p>More on the rating plate, star and delta, greasing and winding faults: ${A('motorguide.html', 'Electric Motors')}. How the motor is started: ${A('starters.html', 'Motor Starters')}.</p>` + NOTE]);
  S.push(['parts', '🧩', 'Parts & checks', () =>
    `<p>The same parts as in the 3D model, in one list. <b>Before any check:</b> stop the motor, open and lock its breaker, switch off the heater supply, and prove the terminals dead. With a variable-speed drive, also wait the discharge time from the drive’s manual.</p>` +
    '<div class="v3-parts">' + PARTS.map(([, n, a, b, c], i) => `<section><h4><i>${i + 1}</i>${n}</h4><p>${a}</p><div><p><em>What fails</em>${b}</p><p><em>What to check</em>${c}</p></div></section>`).join('') + '</div>' +
    H('Insulation test') + `<p>${WG} method for a motor below 1,000 V. The motor must be cold.</p>` + L([
      'Take the supply cable and all other outside devices off the terminals. Take the links off, so that each winding is alone.',
      'Common practice: join the thermistor wires together and connect them to earth, so the test voltage cannot damage them.',
      'Connect the terminals to earth before and after each measurement.',
      'Test one winding with 500 V to earth while the other two are earthed. Read after 1 minute. Then do the same for the next two.',
      'Correct the reading to 40 °C. Measured at 20 °C: multiply by 0.25. At 30 °C: multiply by 0.5.',
      'Write the values down and compare them with the last test.']) +
    TB(['Corrected to 40 °C', 'Condition (up to 1.1 kV)'], [['Up to 5 MΩ', '<b>Dangerous:</b> do not run the motor'], ['5 to 100 MΩ', 'Regular'], ['100 to 500 MΩ', 'Good'], ['More than 500 MΩ', 'Excellent']]) +
    `<p>Too low? Damp is a usual reason. Take the motor fully apart and dry the stator in an oven at not more than 120 °C for 2 hours, longer for a large motor. Let it cool, then test again (${WG}). More on the test: ${A('irtesting.html', 'Insulation Resistance Testing')}. Practise it: ${A('mmsim.html', 'Multimeter & Insulation Tester Simulator')}.</p>` +
    H('Protection settings and torque') + `<p>Highest settings in the ${WG} manual:</p>` +
    TB(['Place', 'Alarm', 'Trip'], [['Winding, class F', '130 °C', '155 °C'], ['Winding, class H', '155 °C', '180 °C'], ['Bearing', '110 °C', '120 °C']]) +
    `<p>Tightening torque of the terminal board nuts in the same manual, as an example. Another maker can give other values.</p>` +
    TB(['Thread', 'Terminal board', 'Earth terminal'], [['M4', '1 to 1.5 Nm', '1.5 to 3 Nm'], ['M5', '2 to 4 Nm', '3 to 5 Nm'], ['M6', '4 to 6.5 Nm', '5 to 10 Nm'], ['M8', '6.5 to 9 Nm', '10 to 18 Nm'], ['M10', '10 to 18 Nm', '28 to 40 Nm'], ['M12', '15.5 to 30 Nm', '45 to 70 Nm']]) + NOTE]);
  S.push(['sources', '🔗', 'Sources', () => sourceList(SRC) + NOTE]);

  // ---------- the model: X = shaft line, drive end at the left (–X), fan at the right ----------
  // materials (see the standard at the top of v3d.js)
  const look = (l, c) => ({ look: l, c });
  const PAINT = look('castp', 0x75858f), PAINT2 = look('castp', 0x687882), GREASE = look('grease', 0x3f2b0d), FE = look('lam', 0x747d87), FE2 = look('lam', 0x666f79), WIND = look('wind', 0xa3552a), AL = look('cast', 0xc4c9ce), BAR = look('bare', 0xc07a45), BRASS = look('bare', 0xc9a24d),
    ZINC = look('zinc', 0xc9ced4), SHAFT = look('turned', 0xcdd2d8), BLACK = look('plastic', 0x1b2026), RUBBER = look('rubber', 0x17191c), SHEET = look('paint', 0x5f6e78), WIRE = look('paint', 0x535f68), CORD = look('rubber', 0xd8d0ba);
  const C0 = 210, C1 = 480; // part of the machine that stays in the cut-open view (degrees)
  const sans = (g, px, t, x, y, c = '#111827', al = 'center') => { g.font = `700 ${px}px Arial, Helvetica, sans-serif`; g.textAlign = al; g.textBaseline = 'middle'; g.fillStyle = c; g.fillText(t, x, y); };
  function build(K) {
    const { T, sector, ext, poly, lathe, box, rbox, rod, tube, twist, label, plate, at, pol, round, turn, slab, fin, blob } = K, R = Math.PI / 180;
    const both = (g, ri, ro, x, len, c, b = 0) => { g.add(ext(sector(ri, ro), x, len, 60, b), c, 'f'); g.add(ext(sector(ri, ro, C0, C1), x, len, 60, b), c, 'c'); };
    const cast = (g, pts, c) => { g.add(turn(pts, 0, 360), c, 'f'); g.add(turn(pts, C0, C1), c, 'c'); }; // turned casting, whole and cut open
    const rr = (x0, z0, x1, z1, r) => round([[x0, z0, r], [x1, z0, r], [x1, z1, r], [x0, z1, r]]); // rectangle with round corners
    const kept = a => { a = ((a - C0) % 360 + 360) % 360; return a < C1 - C0; }, md = a => kept(a) ? 'a' : 'f';
    // hexagon bolt with washer, standing on a surface, along x or y (d = 1 or -1)
    const bolt = (g, ax, x, y, z, r, d = 1, mode) => { const t = r * 0.3, h = r * 1.15; g.add(ax === 'x' ? rod('x', r * 1.45, d > 0 ? x : x - t, y, z, t, 20) : rod('y', r * 1.45, x, d > 0 ? y : y - t, z, t, 20), ZINC, mode); g.add(ax === 'x' ? rod('x', r, d > 0 ? x + t : x - t - h, y, z, h, 6) : rod('y', r, x, d > 0 ? y + t : y - t - h, z, h, 6), ZINC, mode); };
    const X0 = -0.72, X1 = 0.72, FL = -1.28, FR = 1.18; // core ends, frame ends

    // 1 frame: cast barrel with cooling fins, feet, seat for the terminal box, lifting eyes, earth cable, rating plate
    const fr = K.group('frame', [-1.75, 3.1, 0]);
    cast(fr, round([[FL, 0.934], [FL, 1.045, 0.014], [FL + 0.085, 1.045, 0.03], [FL + 0.1, 1.0, 0.03], [FR - 0.1, 1.0, 0.03], [FR - 0.085, 1.045, 0.03], [FR, 1.045, 0.014], [FR, 0.934]]), PAINT); both(fr, 0.93, 0.934, FL, FR - FL, SHAFT); // machined bore for the core and the shields
    for (let i = 0; i < 40; i++) { const a = -175.5 + i * 9, b = Math.abs(a), m = md(90 + a), seg = b < 25 ? [[FL + 0.08, -0.84], [0.24, FR - 0.08]] : b > 114 && b < 158 ? [[-0.6, 0.55]] : [[FL + 0.08, FR - 0.08]];
      seg.forEach(([p, q]) => fr.add(at(fin(round([[p, 0.985], [q, 0.985], [q, b < 25 ? 1.1 : 1.15, 0.06], [p, b < 25 ? 1.1 : 1.15, 0.06]], 3), 0.034, 0.007, r => 1.35 - (r - 0.985) * 4.4), a), PAINT, m)); }
    [-1, 1].forEach(z => [-0.86, 0.8].forEach(x => { const s = poly(round([[0.42, -0.9], [0.8, -0.62], [0.885, -0.74, 0.05], [0.93, -1.2, 0.05], [1.16, -1.215, 0.03], [1.16, -1.31], [0.5, -1.31], [0.5, -1.2]], 4).map(([p, q]) => [-z * p, q])); fr.add(ext(s, x - 0.2, 0.4, 4, 0.016), PAINT);
      [-0.17, 0.17].forEach(o => fr.add(ext(poly(round([[0.86, -0.85], [0.9, -1.22], [1.12, -1.22], [1.12, -1.19, 0.02], [0.99, -1.12, 0.06], [0.93, -0.86, 0.02]], 3).map(([p, q]) => [-z * p, q])), x + o - 0.022, 0.044, 3, 0.008), PAINT)); bolt(fr, 'y', x, -1.217, z * 1.05, 0.05); }));
    fr.add(slab(rr(-0.76, -0.38, 0.16, 0.38, 0.09), 0.94, 0.22, 0.014), PAINT);
    [-1.08, 0.72].forEach(x => { fr.add(rod('y', 0.105, x, 0.97, 0, 0.14, 28, 0.085), PAINT); fr.add(rod('y', 0.075, x, 1.11, 0, 0.025, 24), ZINC); const e = new T.TorusGeometry(0.085, 0.026, 14, 36); e.translate(x, 1.22, 0); fr.add(e, ZINC); });
    // earth cable from the foot to the ship's structure
    { const x = 0.93, y = -1.22, z = 1.1; bolt(fr, 'y', x, y + 0.012, z, 0.026); fr.add(box(x - 0.028, y, z - 0.03, x + 0.028, y + 0.012, z + 0.12), BAR); fr.add(tube([[x, y + 0.012, z + 0.1], [x + 0.02, y + 0.005, z + 0.17], [x + 0.1, -1.285, z + 0.24], [x + 0.3, -1.285, z + 0.28]], 0.022, 24, 10), look('plastic', 0x2f9e44)); fr.add(tube([[x, y + 0.032, z + 0.1], [x + 0.02, y + 0.025, z + 0.17], [x + 0.097, -1.265, z + 0.245], [x + 0.3, -1.265, z + 0.285]], 0.0095, 24, 6), look('plastic', 0xf2c811)); }
    // rating plate with empty fields: the real values are on your own motor
    const rate = label('rating', 0.7, 0.42, (g, w, h) => { g.fillStyle = '#dfe3e7'; g.fillRect(0, 0, w, h); g.strokeStyle = '#2b333c'; g.lineWidth = 5; g.strokeRect(9, 9, w - 18, h - 18); sans(g, 40, '3~ MOTOR', w / 2, 44); [['V', 'Hz', 'kW'], ['A', 'rpm', 'cos φ'], ['IE', 'IP', 'Ins. cl.'], ['DE brg.', 'NDE brg.', 'Grease']].forEach((r, i) => r.forEach((t, j) => { const x = 26 + j * (w - 40) / 3, y = 106 + i * 68; sans(g, 25, t, x, y, '#1f2937', 'left'); g.lineWidth = 2; g.strokeStyle = '#4b5563'; const o = i === 3 ? 108 : 84; g.strokeRect(x + o, y - 21, (w - 40) / 3 - o - 12, 42); })); });
    fr.add(rbox(-0.44, -0.24, 0.96, 0.34, 0.26, 1.165, 0.014), PAINT, 'f'); fr.add(plate(rate, -0.05, 0.01, 1.167), rate, 'f'); [[-0.41, -0.2], [0.31, -0.2], [-0.41, 0.22], [0.31, 0.22]].forEach(([x, y]) => fr.add(rod('z', 0.012, x, y, 1.165, 0.008, 12), ZINC, 'f'));

    // 2 stator: laminated core with 48 slots, slot bars and wedges, end windings with lacing, six leads
    const sg = K.group('stator', [1.3, 3.0, 0]), N = 48, P = 360 / N, RI = 0.565, RS = 0.735;
    const core = (a0, a1, full) => { const n0 = Math.round(a0 / P), n1 = Math.round(a1 / P), pt = []; const at2 = (r, a) => [r * Math.cos(a * R), r * Math.sin(a * R)];
      for (let i = n0; i < n1; i++) { const c = (i + 0.5) * P, w = 1.95; pt.push(at2(RI, i * P), at2(RI, c - w), at2(RS, c - w * 0.86), at2(RS, c + w * 0.86), at2(RI, c + w)); }
      if (full) { const s = new T.Shape(); s.absarc(0, 0, 0.925, 0, 2 * Math.PI, false); const h = new T.Path(); pt.reverse().forEach(([x, y], i) => i ? h.lineTo(x, y) : h.moveTo(x, y)); h.closePath(); s.holes.push(h); return s; }
      pt.push(at2(RI, a1)); const o = []; for (let i = 0; i <= 40; i++) o.push(at2(0.925, a1 + (a0 - a1) * i / 40)); return poly(pt.concat(o)); };
    sg.add(ext(core(0, 360, true), X0, X1 - X0, 60), FE, 'f'); sg.add(ext(core(C0, C1), X0, X1 - X0, 60), FE, 'c');
    const WEDGE = look('plastic', 0xb99f68);
    for (let i = 0; i < N; i++) {
      const a = (i + 0.5) * P, b = a + 10 * P, m1 = md(a), m2 = kept(a) && kept(b) && kept(a + 5 * P) ? 'a' : 'f';
      sg.add(ext(sector(0.588, 0.725, a - 1.45, a + 1.45), X0 - 0.07, X1 - X0 + 0.14, 3), WIND, m1);
      sg.add(ext(sector(0.567, 0.586, a - 1.6, a + 1.6), X0 - 0.02, X1 - X0 + 0.04, 3), WEDGE, m1);
      [[X0 - 0.06, -1], [X1 + 0.06, 1]].forEach(([x, s]) => { const pts = []; for (let j = 0; j <= 8; j++) { const t = j / 8; pts.push(pol(x + s * (0.03 + 0.19 * Math.sin(Math.PI * t)), 0.625 + 0.09 * t + 0.05 * Math.sin(Math.PI * t), a + (b - a) * t)); } sg.add(tube(pts, 0.028, 14, 7), WIND, m2);
        const u = pol(x + s * 0.21, 0.742, a + 5 * P), v = pol(x + s * 0.21, 0.742, a + 6 * P), k = pol(x + s * 0.165, 0.772, a + 5.5 * P); sg.add(tube([u, k, v], 0.007, 6, 5), CORD, kept(a + 5 * P) && kept(a + 6 * P) && m2 === 'a' ? 'a' : 'f'); });
    }
    [70, 76, 82, 98, 104, 110].forEach(a => sg.add(tube([pol(X0 - 0.1, 0.73, a - 4), pol(X0 - 0.19, 0.79, a - 2), pol(X0 - 0.19, 0.86, a), pol(X0 - 0.12, 0.93, a)], 0.022, 16, 10), look('rubber', 0x7a1f17)));

    // 3 rotor: laminated core with a cast cage of skewed bars, end rings and cooling wings; opened alone it shows the cage
    const rg = K.group('rotor', [0, 0, 0], true), NB = 36, SK = 9; // degrees per unit of length
    rg.add(ext(sector(0.3, 0.545), X0, X1 - X0, 72), FE2, 'x'); rg.add(ext(sector(0.3, 0.545, 230, 460), X0, X1 - X0, 72), FE2, 'y');
    for (let i = 0; i < NB; i++) { const g = ext(sector(0.44, 0.549, i * 10 - 1.7, i * 10 + 1.7), X0 - 0.01, X1 - X0 + 0.02, 3); rg.add(twist(g, SK), AL); }
    [[X0 - 0.11, -1], [X1, 1]].forEach(([x, s]) => { rg.add(ext(sector(0.36, 0.543), x, 0.11, 72, 0.01), AL);
      for (let i = 0; i < 12; i++) { const x0 = s < 0 ? x - 0.1 : x + 0.1, g = rbox(Math.min(x0, x0 + 0.11), 0.4, -0.011, Math.max(x0, x0 + 0.11), 0.525, 0.011, 0.005); if (s < 0) g.translate(0.0, 0, 0); rg.add(at(g, i * 30 + 6), AL); }
      [40, 160, 215].forEach(a => { const q = pol(0, 0.46, a); rg.add(rod('x', 0.02, s < 0 ? x - 0.05 : x + 0.11, q[1], q[2], 0.05, 16), AL); }); });

    // 4 shaft with keyway and key
    const sh = K.group('shaft', [0, 0, 0], true);
    sh.add(lathe([[-2.5, 0], [-2.5, 0.155], [-2.475, 0.17], [-1.74, 0.17], [-1.74, 0.2], [-1.3, 0.2], [-1.3, 0.25], [-0.86, 0.25], [-0.86, 0.302], [0.86, 0.302], [0.86, 0.23], [1.16, 0.23], [1.16, 0.17], [1.44, 0.17], [1.44, 0.13], [1.76, 0.13], [1.76, 0]], 72), SHAFT);
    sh.add(rbox(-2.42, 0.11, -0.045, -1.88, 0.205, 0.045, 0.008), look('turned', 0x8d959e)); sh.add(rod('x', 0.045, -2.502, 0, 0, 0.01, 20), look('plastic', 0x3b424b));

    // 5 end shields: rim, disc, ribs, bearing housing with bearing covers, grease nipples
    const shield = (x, d, ex, hub, so) => { // x = inner face, d = outward direction; outlines are [distance outwards, radius]
      const g = K.group('shields', ex, false, so), w = pts => pts.map(([p, ...q]) => [x + d * p, ...q]), X = (p, l) => d > 0 ? x + p : x - p - l;
      // domed casting with spigot, rim and bearing housing
      cast(g, round(w([[-0.05, 0.926, 0.008], [0, 0.926], [0, 1.045, 0.012], [0.1, 1.045, 0.028], [0.105, 0.925, 0.03], [0.075, 0.885, 0.03], [0.135, 0.72, 0.16], [0.205, hub + 0.2, 0.12], [0.215, hub + 0.13, 0.03], [0.245, hub + 0.115, 0.01], [0.245, hub], [-0.06, hub], [-0.06, hub + 0.1, 0.02], [0.125, hub + 0.13, 0.06], [0.075, 0.69, 0.16], [0.02, 0.86, 0.05], [-0.05, 0.87, 0.01]])), PAINT);
      for (let i = 0; i < 8; i++) { const a = 22.5 + i * 45; g.add(at(fin(round(w([[0.06, 0.92], [0.1, 0.93, 0.02], [0.175, 0.72, 0.1], [0.238, hub + 0.17, 0.05], [0.238, hub + 0.09], [0.19, hub + 0.09], [0.165, hub + 0.2], [0.105, 0.74]]), 3), 0.05, 0.012, r => 1.15 - (r - hub) * 0.5), a), PAINT, md(90 + a)); }
      for (let i = 0; i < 8; i++) { const a = i * 45 + 10, q = pol(0, 0.985, a); g.add(rod('x', 0.056, X(0.06, 0.05), q[1], q[2], 0.05, 24), PAINT, md(a)); bolt(g, 'x', x + d * 0.11, q[1], q[2], 0.029, d, md(a)); }
      both(g, hub - 0.002, hub, X(-0.055, 0.295), 0.295, SHAFT); both(g, 0.9255, 0.929, X(-0.042, 0.042), 0.042, SHAFT); // machined seats of bearing and frame
      // bearing caps inside and outside, held by the same bolts
      cast(g, round(w([[-0.06, hub + 0.095], [-0.06, hub - 0.1], [-0.1, hub - 0.1, 0.008], [-0.1, hub + 0.06, 0.02], [-0.085, hub + 0.095, 0.01]])), PAINT2); cast(g, round(w([[0.245, hub - 0.1], [0.245, hub + 0.105, 0.006], [0.272, hub + 0.105, 0.014], [0.288, hub + 0.03, 0.02], [0.292, hub - 0.055, 0.02], [0.285, hub - 0.1, 0.008]])), PAINT2);
      for (let i = 0; i < 4; i++) { const a = i * 90 + 40, q = pol(0, hub + 0.06, a); bolt(g, 'x', x + d * 0.28, q[1], q[2], 0.017, d, md(a)); }
      // grease pipe up to a nipple that can be reached from outside, with the old grease around it; outlet plug at the bottom of the cap
      // (at the fan end it comes out through the fan cover)
      const e = x + d * 0.222, z = -0.09, top = d > 0 ? 1.235 : 1.05, b = hub + 0.25; g.add(tube([[x + d * 0.13, b, z], [e - d * 0.03, b + 0.004, z], [e - d * 0.004, b + 0.03, z], [e, b + 0.09, z], [e, top, z]], 0.017, 26, 12), ZINC); g.add(rod('x', 0.036, X(0.12, 0.06), b, z, 0.06, 20), PAINT); g.add(rod('x', 0.027, X(0.18, 0.018), b + 0.002, z, 0.018, 6), ZINC);
      g.add(rbox(X(0.09, 0.155), 0.94, z - 0.03, X(0.09, 0.155) + 0.155, 0.985, z + 0.03, 0.006), PAINT); g.add(rod('y', 0.03, e, top, z, 0.03, 6), BRASS); g.add(rod('y', 0.018, e, top + 0.03, z, 0.035, 16, 0.013), BRASS); g.add(blob(e, top + 0.072, z, 0.0135, 0.013, 0.0135, 12), BRASS);
      g.add(blob(e, top + 0.029, z, 0.034, 0.006, 0.033, 16), GREASE); g.add(blob(e + d * 0.002, top - 0.008, z + 0.004, 0.0195, 0.024, 0.0185, 14), GREASE); g.add(blob(e + d * 0.004, top + 0.078, z + 0.004, 0.0145, 0.0095, 0.0145, 12), GREASE);
      { const y = -(hub + 0.1), q = x + d * 0.258; g.add(rod('y', 0.026, q, y - 0.03, 0, 0.05, 18), PAINT2); g.add(rod('y', 0.022, q, y - 0.055, 0, 0.03, 6), ZINC); g.add(blob(q + d * 0.006, y - 0.027, 0, 0.03, 0.007, 0.032, 14), GREASE); }
      return g; };
    shield(FL, -1, [-1.62, 0, 0], 0.34, [0.75, 0, 0]); shield(FR, 1, [1.3, 0, 0], 0.3, [-0.65, 0, 0]);

    // 6 bearings: rings, balls, cage
    const RING = look('turned', 0xd6dade), BALL = look('bare', 0xe9edf1);
    const bearing = (x, w, ri, ro, ex, so) => { const g = K.group('bearings', ex, true, so), m = (ri + ro) / 2, d = (ro - ri) * 0.24; g.add(ext(sector(ri, m - d), x, w, 56, 0.008), RING); g.add(ext(sector(m + d, ro), x, w, 56, 0.008), RING); for (let i = 0; i < 9; i++) { const q = pol(x + w / 2, m, i * 40), s = new T.SphereGeometry(d * 1.35, 22, 16); s.translate(...q); g.add(s, BALL); g.add(ext(sector(m - d * 0.42, m + d * 0.42, i * 40 + 11, (i + 1) * 40 - 11), x + w * 0.28, w * 0.44, 6), BRASS); } };
    bearing(-1.5, 0.15, 0.2, 0.34, [-2.15, 0, 0], [1.05, 0, 0]); bearing(1.25, 0.15, 0.17, 0.3, [1.72, 0, 0], [-1.05, 0, 0]);

    // 7 shaft seals: rubber V-rings that turn with the shaft, lip against the bearing cover
    const seal = (x, d, r, ex, so) => { const g = K.group('seals', ex, true, so); // body on the shaft and a thin lip that opens towards the bearing cover; every edge on its own, so edges stay sharp
      const ring = pts => { const q = pts.map(([p, h]) => [x - d * (p - 0.12), r + h]); if (d < 0) q.reverse(); for (let i = 1; i < q.length; i++) g.add(lathe([q[i - 1], q[i]], 64), RUBBER); };
      ring([[0.045, 0], [0.12, 0], [0.12, 0.05], [0.05, 0.05], [0.045, 0]]); ring([[0.085, 0.049], [0.042, 0.075], [0.01, 0.122], [0, 0.118], [0.004, 0.1], [0.03, 0.055], [0.075, 0.034]]); };
    seal(-1.565 - 0.115, 1, 0.198, [-2.35, 0, 0], [1.4, 0, 0]); seal(1.46 + 0.115, -1, 0.13, [1.95, 0, 0], [-1.45, 0, 0]);

    // 8 fan on the shaft end
    const fg = K.group('fan', [2.35, 0, 0], true), FAN = look('plastic', 0xc26f26);
    // one moulded piece: hub with metal ring, dished plate, blades thick at the root and rounded at the tip, small ribs behind
    fg.add(turn(round([[1.565, 0.13], [1.565, 0.215, 0.02], [1.6, 0.25, 0.04], [1.7, 0.235, 0.05], [1.795, 0.195, 0.04], [1.795, 0.13]])), FAN); fg.add(turn(round([[1.582, 0.2], [1.562, 0.61, 0.008], [1.572, 0.63, 0.008], [1.592, 0.615, 0.01], [1.606, 0.45, 0.1], [1.615, 0.2]])), FAN);
    fg.add(turn(round([[1.785, 0.128], [1.785, 0.168], [1.805, 0.168, 0.006], [1.805, 0.128]])), ZINC);
    for (let i = 0; i < 10; i++) { fg.add(at(fin(round([[1.58, 0.2], [1.572, 0.62, 0.02], [1.6, 0.9, 0.05], [1.81, 0.925, 0.07], [1.815, 0.5, 0.2], [1.77, 0.2]], 5), 0.046, 0.008, r => Math.max(0.42, 1.2 - (r - 0.2) * 1.15)), i * 36), FAN);
      fg.add(at(fin(round([[1.6, 0.23], [1.585, 0.56], [1.566, 0.55, 0.01], [1.545, 0.3, 0.03], [1.55, 0.21]], 3), 0.022, 0.005), i * 36 + 18), FAN); const q = pol(0, 0.42, i * 36 + 18); fg.add(rod('x', 0.02, 1.6, q[1], q[2], 0.0105, 18), FAN); }

    // 9 fan cover: pressed sheet with a round edge, a stiffening bead and a slightly domed wire grille
    const cv = K.group('cover', [3.35, 0, 0]);
    cast(cv, round([[1.2, 1.186], [1.2, 1.202, 0.006], [1.31, 1.202], [1.33, 1.216, 0.012], [1.37, 1.216, 0.012], [1.39, 1.202], [1.93, 1.202, 0.19], [1.93, 0.965, 0.03], [1.905, 0.95, 0.008], [1.9, 0.962], [1.914, 0.98, 0.02], [1.914, 1.186, 0.175]], 7), SHEET);
    const gx = r => 1.918 + 0.05 * (1 - (r / 0.98) ** 2), wire = (r, w) => [0, 1, 2, 3, 4, 5].map(i => [gx(r) + w * Math.cos(i * Math.PI / 3), r + w * Math.sin(i * Math.PI / 3)]);
    for (let r = 0.2; r < 0.96; r += 0.084) cast(cv, wire(r, 0.0105), WIRE); cast(cv, round([[1.955, 0], [1.955, 0.12, 0.01], [1.968, 0.125, 0.01], [1.982, 0.09, 0.03], [1.984, 0]]), WIRE);
    for (let i = 0; i < 12; i++) { const a = i * 30 + 15; cv.add(tube([0.1, 0.32, 0.54, 0.76, 0.972].map(r => pol(gx(r) - 0.012, r, a)), 0.0105, 10, 7), WIRE, md(a)); }
    cv.add(rod('y', 0.04, FR + 0.222, 1.185, -0.09, 0.032, 24, 0.034), RUBBER); // grommet for the grease pipe
    for (let i = 0; i < 4; i++) { const a = 45 + i * 90, b = a - 90, m = md(a); cv.add(at(rbox(1.24, 1.0, -0.04, 1.3, 1.19, 0.04, 0.006), b), SHEET, m); const g = rod('y', 0.03, 1.27, 1.2, 0, 0.03, 6), w = rod('y', 0.044, 1.27, 1.195, 0, 0.01, 20); cv.add(at(g, b), ZINC, m); cv.add(at(w, b), ZINC, m); }

    // 10 terminal box with cables and glands; the front and part of the lid are left out in the cut-open view
    const tb = K.group('tbox', [-1.75, 4.1, 0]), BX = [-0.82, 0.22], Y = [1.16, 1.7], F = Y[0] + 0.03, ZW = 0.44;
    // casting with round corners: floor, wall with flange, screw posts; cut open = everything in front of ZC is left out
    const ZC = 0.385, clip = (pts, z) => { const o = []; pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length], a = p[1] <= z, b = q[1] <= z; if (a) o.push(p); if (a !== b) { const t = (z - p[1]) / (q[1] - p[1]); o.push([p[0] + (q[0] - p[0]) * t, z]); } }); return o; }, zc = (g, z) => { g.userData.cutZ = z; return g; };
    const ring = (o, i, y, h, c, z, b) => { const q = (k, r) => rr(BX[0] - k, -ZW - k, BX[1] + k, ZW + k, r); tb.add(slab(q(o, 0.09 + o), y, h, b, [q(-i, 0.09 - i)]), c, 'f'); // closed ring; cut open it becomes a U
      const start = pts => { const c1 = clip(pts, z), k = c1.findIndex((p, j) => p[1] === z && c1[(j + 1) % c1.length][1] === z); return c1.slice(k + 1).concat(c1.slice(0, k + 1)); }, u = start(q(o, 0.09 + o)), v = start(q(-i, 0.09 - i)); tb.add(zc(slab(u.concat(v.slice().reverse()), y, h, b), z), c, 'c'); };
    const plateY = (k, r, y, h, c, z, b) => { const q = rr(BX[0] - k, -ZW - k, BX[1] + k, ZW + k, r); tb.add(slab(q, y, h, b), c, 'f'); tb.add(zc(slab(clip(q, z), y, h, b), z), c, 'c'); };
    plateY(0, 0.09, Y[0], 0.03, PAINT, ZC, 0.006); ring(0, 0.034, Y[0] + 0.01, Y[1] - Y[0] - 0.02, PAINT, ZC, 0.006); ring(0.026, 0.034, Y[1] - 0.06, 0.06, PAINT, ZC, 0.012);
    const post = [BX[0] + 0.065, BX[1] - 0.065].flatMap(x => [-ZW + 0.065, ZW - 0.065].map(z => [x, z]));
    post.forEach(([x, z]) => tb.add(rod('y', 0.042, x, Y[0] + 0.02, z, Y[1] - Y[0] - 0.03, 20, 0.036), PAINT, z > 0 ? 'f' : 'a'));
    // gasket and lid with raised middle
    ring(0.02, 0.03, Y[1], 0.016, RUBBER, -0.2, 0.004); plateY(0.034, 0.12, Y[1] + 0.016, 0.05, PAINT, -0.2, 0.016); plateY(-0.1, 0.07, Y[1] + 0.06, 0.03, PAINT, -0.2, 0.014);
    post.forEach(([x, z]) => { tb.add(rod('y', 0.046, x, Y[1] + 0.05, z, 0.03, 24, 0.042), PAINT, z > 0 ? 'f' : 'a'); bolt(tb, 'y', x, Y[1] + 0.08, z, 0.02, 1, z > 0 ? 'f' : 'a'); });
    const danger = label('danger', 0.34, 0.3, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.lineJoin = 'round'; g.beginPath(); g.moveTo(w / 2, 28); g.lineTo(w - 24, h - 24); g.lineTo(24, h - 24); g.closePath(); g.fillStyle = '#ffcc00'; g.strokeStyle = '#111'; g.lineWidth = 24; g.stroke(); g.fill(); g.beginPath(); [[0.53, 0.3], [0.4, 0.62], [0.5, 0.62], [0.45, 0.86], [0.61, 0.53], [0.51, 0.53], [0.59, 0.3]].forEach(([x, y], i) => i ? g.lineTo(x * w, y * h) : g.moveTo(x * w, y * h)); g.closePath(); g.fillStyle = '#111'; g.fill(); });
    tb.add(plate(danger, -0.3, 1.42, ZW + 0.003), danger, 'f');
    // glands and cables on the non-drive-end side: supply (large), thermistors and heater (small)
    const gland = (y, z, r) => { tb.add(rod('x', r * 1.75, BX[1], y, z, 0.035, 6), BRASS); tb.add(rod('x', r * 1.5, BX[1] + 0.035, y, z, 0.045, 28), BRASS); tb.add(rod('x', r * 1.65, BX[1] + 0.08, y, z, 0.03, 6), BRASS); tb.add(rod('x', r * 1.7, BX[1] - 0.055, y, z, 0.025, 6), BRASS); };
    const GY = 1.42, GZ = 0.24, AZ = -0.24; gland(GY, GZ, 0.062); gland(GY, AZ, 0.032);
    tb.add(tube([[BX[1] - 0.07, GY, GZ], [BX[1] + 0.25, GY, GZ], [BX[1] + 0.5, GY + 0.08, GZ - 0.02], [BX[1] + 0.66, GY + 0.34, GZ - 0.04], [BX[1] + 0.68, GY + 0.62, GZ - 0.04]], 0.058, 44, 20), BLACK); tb.add(tube([[BX[1] - 0.06, GY, AZ], [BX[1] + 0.25, GY, AZ], [BX[1] + 0.5, GY + 0.08, AZ], [BX[1] + 0.66, GY + 0.34, AZ], [BX[1] + 0.68, GY + 0.62, AZ]], 0.029, 44, 14), look('rubber', 0x3a4149));
    // earth stud with the green-yellow core
    { const x = 0.12, z = 0.33; tb.add(rod('y', 0.03, x, F, z, 0.02, 20), BRASS); tb.add(rod('y', 0.014, x, F, z, 0.09, 14), BRASS); tb.add(rod('y', 0.026, x, F + 0.03, z, 0.025, 6), BRASS); [[0, 0.02, 0x2f9e44], [0.017, 0.0085, 0xf2c811]].forEach(([o, r, c]) => tb.add(tube([[BX[1] - 0.07, GY - 0.02 + o, GZ + 0.02], [0.08, GY - 0.05 + o, GZ + 0.05], [0.06, F + 0.12 + o, z - 0.01], [x - 0.02, F + 0.03 + o, z]], r, 20, 10), look('plastic', c))); }
    // small terminal strip for thermistors and heater
    tb.add(rbox(0.0, F, -0.38, 0.14, F + 0.1, -0.02, 0.008), look('plastic', 0xd9d4c5)); [['PTC', -0.11], ['HTR', -0.29]].forEach(([n, z]) => { const l = label('s' + n, 0.13, 0.055, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); sans(g, 38, n, w / 2, h / 2 + 2); }); tb.add(plate(l, 0.07, F + 0.1015, z, 'y'), l); [-0.055, 0.055].forEach(o => { tb.add(rod('y', 0.016, 0.07, F + 0.1, z + o, 0.006, 14), ZINC); tb.add(tube([[0.12, F + 0.085, z + o], [0.16, F + 0.12, z + o], [0.165, GY, AZ + o * 0.3]], 0.009, 14, 6), look('plastic', n === 'PTC' ? 0x2563eb : 0xe5e7eb)); }); });

    // 11 terminal board with six studs and the links in delta; supply cores on top, winding leads below
    const tm = K.group('terms', [1.3, 3.75, 0]), BY = F + 0.05, TX = [-0.56, -0.36, -0.16], ZF = 0.12, ZR = -0.1;
    tm.add(rbox(-0.7, F, -0.2, -0.06, BY, 0.2, 0.01), look('plastic', 0x7c2d1c));
    TX.forEach((x, i) => { const y = BY + 0.03;
      [[ZF, ['U1', 'V1', 'W1'][i]], [ZR, ['W2', 'U2', 'V2'][i]]].forEach(([z, n]) => { const l = label('t' + n, 0.078, 0.06, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); sans(g, 44, n, w / 2, h / 2 + 3); }); tm.add(plate(l, x - 0.085, BY + 0.0015, z, 'y'), l);
        tm.add(rod('y', 0.034, x, BY, z, 0.03, 6), BRASS); tm.add(rod('y', 0.0165, x, BY, z, 0.125, 16), BRASS); tm.add(rod('y', 0.032, x, y + 0.03, z, 0.026, 6), BRASS); tm.add(rod('y', 0.04, x, y + 0.022, z, 0.008, 20), BRASS);
        // winding lead with lug, from the hole in the frame
        const s = z > 0 ? 1 : -1; tm.add(box(x - 0.02, BY + 0.018, Math.min(z, z + s * 0.09), x + 0.02, BY + 0.028, Math.max(z, z + s * 0.09)), BAR); tm.add(tube([[x, BY + 0.024, z + s * 0.07], [x, BY + 0.018, z + s * 0.115], [x, F + 0.02, z + s * 0.145], [x, F - 0.01, z + s * 0.15]], 0.02, 14, 10), look('rubber', 0x7a1f17)); });
      tm.add(rbox(x - 0.024, y, ZR - 0.03, x + 0.024, y + 0.011, ZF + 0.03, 0.003), BAR); // link U1–W2, V1–U2, W1–V2 = delta
      const c = [0x5b3a1e, 0x16191d, 0x7d8590][i], y2 = y + 0.011; tm.add(box(x - 0.022, y2, ZF - 0.03, x + 0.022, y2 + 0.011, ZF + 0.08), BAR); tm.add(rod('z', 0.022, x, y2 + 0.012, ZF + 0.06, 0.05, 14), BAR);
      tm.add(tube([[x, y2 + 0.012, ZF + 0.09], [x, y2 + 0.02, ZF + 0.15], [x + 0.055, y2 + 0.03, 0.365 - i * 0.05], [-0.04, y2 + 0.05, 0.365 - i * 0.05], [0.06, GY - 0.03 + (i === 1 ? 0.035 : 0), 0.3 - i * 0.045], [BX[1] - 0.075, GY + (i === 1 ? 0.03 : -0.012), GZ + (1 - i) * 0.03]], 0.023, 34, 12), look('plastic', c)); });

    // 12 thermistors: one bead in the winding of each phase, leads up to the terminal box
    const pt = K.group('ptc', [3.1, 5.0, 0]), BEAD = look('plastic', 0x2563eb), PW = look('plastic', 0xe5e7eb);
    [[232, 0.86], [292, 0.9], [350, 0.94]].forEach(([a, r], i) => { const x = X1 + 0.26, q = pol(x, 0.71, a), e = new T.SphereGeometry(0.032, 20, 14); e.translate(...q); pt.add(e, BEAD); const pts = [q, pol(x + 0.03, 0.76, a + 3)]; for (let t = a + 12; t < 440 + i * 3; t += 14) pts.push(pol(x - 0.02, 0.8 + i * 0.018, t)); pts.push(pol(x - 0.1, 0.86, 442 + i * 3), pol(x - 0.16, 0.92, 444 + i * 3)); [0, 0.016].forEach(o => pt.add(tube(pts.map(([u, v, w]) => [u + o, v, w]), 0.0075, 90, 6), PW)); });

    // 13 heater: silicone tape around the winding end
    const ht = K.group('heater', [3.1, 2.9, 0]), TAPE = look('rubber', 0xc2521c), hx = X1 + 0.075;
    both(ht, 0.752, 0.768, hx, 0.085, TAPE, 0.003); [0.018, 0.058].forEach(o => both(ht, 0.767, 0.771, hx + o, 0.008, look('rubber', 0xe08a55))); [84, 96].forEach((a, i) => ht.add(tube([pol(hx + 0.04, 0.765, a), pol(hx + 0.06, 0.82, a + (i ? 3 : -3)), pol(hx + 0.03, 0.92, a + (i ? 3 : -3))], 0.012, 14, 8), look('plastic', 0xe5e7eb))); ht.add(rbox(hx - 0.005, 0.75, -0.13, hx + 0.09, 0.79, 0.13, 0.008), TAPE);

    // 14 drain plugs at the lowest point of both ends
    const plug = (x, ex, so) => { const g = K.group('drain', ex, false, so); g.add(rod('y', 0.034, x, -1.024, 0, 0.09, 20), look('plastic', 0x8a1c1c)); g.add(rod('y', 0.055, x, -1.054, 0, 0.03, 24), look('plastic', 0x8a1c1c)); g.add(rod('y', 0.04, x, -1.099, 0, 0.045, 6), look('plastic', 0xa32424)); for (let i = 0; i < 3; i++) { const t = new T.TorusGeometry(0.034, 0.005, 6, 24); t.rotateX(Math.PI / 2); t.translate(x, -1.009 + i * 0.022, 0); g.add(t, look('plastic', 0x8a1c1c)); } };
    plug(FL - 0.06, [-1.62, -0.35, 0], [1.2, 0, 0]); plug(FR + 0.06, [1.3, -0.35, 0], [-1.1, 0, 0]);

    // ---- moving signs: supply (green), magnetic field (red / blue poles), cage current, protection, air ----
    const G = 0x16a34a, AM = 0xf59e0b, N3 = [0xe11d48, 0x2563eb];
    TX.forEach((x, i) => K.lead('p1', [[BX[1] + 0.5, GY + 0.1, GZ + (i - 1) * 0.04], [BX[1] + 0.1, GY, GZ + (i - 1) * 0.05], [0.02, GY - 0.02 + i * 0.02, 0.34], [x + 0.06, BY + 0.1, 0.34], [x, BY + 0.11, ZF + 0.05]], G, { r: 0.018 }));
    TX.forEach((x, i) => K.lead('p2', [[x, BY + 0.02, ZF + 0.13], [x - 0.04, 1.06, 0.2 + i * 0.05], pol(X0 - 0.12, 0.93, 92 + i * 11), pol(X0 - 0.18, 0.76, 92 + i * 11)], G, { r: 0.018 }));
    [0, 1, 2, 3].forEach(i => { K.lead('field', [], N3[i % 2], { geo: [ext(sector(0.31, 0.555, i * 90 + 4, i * 90 + 86), X0 - 0.12, X1 - X0 + 0.24, 24)], rate: 1.25, op: 0.62 }); K.lead('ring', [], N3[i % 2], { geo: [ext(sector(0.575, 0.66, i * 90 + 4, i * 90 + 86), X1 + 0.2, 0.05, 24)], rate: 1.25 }); });
    [30, 120, 210, 300].forEach((a, k) => { const p = (x, r, d) => pol(x, r, a + d), f = k % 2 ? 1 : -1, q = [p(X0 - 0.06, 0.575, 0), p(0, 0.575, SK * 0.7), p(X1 + 0.06, 0.575, SK * 1.4), p(X1 + 0.07, 0.56, 30), p(X1 + 0.06, 0.575, 60), p(0, 0.575, 54), p(X0 - 0.06, 0.575, 48), p(X0 - 0.07, 0.56, 24)]; K.lead('cage', f > 0 ? q : q.slice().reverse(), AM, { spin: true, r: 0.018 }); });
    K.lead('mark', [], 0xfacc15, { geo: [ext(sector(0.36, 0.565, -6, 6), X1 + 0.2, 0.055, 6)], rate: 1 });
    { const c = []; for (let i = 0; i <= 10; i++) c.push(pol(-2.25, 0.42, 60 + i * 24)); K.lead('turn', c, G, { r: 0.028 }); }
    K.lead('sense', [pol(X1 + 0.3, 0.71, 292), pol(X1 + 0.32, 0.83, 330), pol(X1 + 0.32, 0.85, 385), pol(X1 + 0.24, 0.9, 425), [0.6, 1.02, 0.12], [0.16, 1.12, -0.02], [0.08, F + 0.16, -0.11]], AM, { dash: 9, r: 0.016 });
    [[0.45, 0.45], [-0.45, 0.45], [0.45, -0.45], [-0.45, -0.45]].forEach(([y, z]) => K.lead('air', [[2.6, y * 1.1, z * 1.1], [2.25, y * 1.05, z * 1.05], [1.98, y, z]], 0x38bdf8, { r: 0.022 }));
    [-28, 24, 128, 152].forEach(a => K.lead('air', [pol(1.0, 1.24, a), pol(0.2, 1.24, a), pol(-0.7, 1.24, a), pol(-1.5, 1.24, a)], 0x38bdf8, { r: 0.02 }));
  }

  const MODEL = {
    id: 'motor', title: 'Induction motor', sub: 'Typical motor, sizes near frame 160M. Your motor’s manual governs.', alt: '3D model of an induction motor, cut open: cage rotor inside the wound stator, finned frame, fan with cover, terminal box on top',
    mm: 122, about: true, scale: 'Real size with a shaft height of 160 mm, as IEC frame size 160M', poster: (window.ETO_P3D || {}).motor, parts: PARTS, soloCut: ['tbox', 'rotor'], build,
    views: { quick: [['3D', [0.55, 0.36, 1]], ['Front', [0, 0.1, 1]], ['Back', [0, 0.1, -1]], ['Drive end', [-1, 0.1, 0.02]], ['Fan end', [1, 0.1, 0.02]], ['Top', [0, 1, 0.02]]], home: [0.55, 0.36, 1], ex: [0.18, 0.3, 1], part: [0.75, 0.34, 1], parts: { terms: [0.12, 1, 0.85], tbox: [-0.35, 0.7, 1], fan: [0.9, 0.3, 1], cover: [1, 0.3, 0.7], shaft: [0.35, 0.3, 1], bearings: [0.95, 0.3, 1], seals: [-0.8, 0.3, 1], drain: [0.3, -0.1, 1] } },
    idle: 'Drive end on the left, fan on the right. Tap a part to open it on the full screen, with what it does, what fails and what to check.',
    runText: 'Slowed down so you can follow it. The motor turns clockwise seen from the drive end. Shaft, rotor, fan and shaft seals turn together, and the stator stands still. Blue arrows: the fan draws air in through the grille and blows it along the fins. To turn the other way, two of the three supply phases are changed over. First make sure that the driven machine and the fan may turn that way.',
    pathTitle: 'Follow the power',
    path: [
      { t: 'The supply comes in', d: 'Three phases come through the cable gland to the studs U1, V1 and W1. The flat links join each winding end to the next phase. This is delta.', on: ['terms', 'tbox'], leads: ['p1'] },
      { t: 'Current in the stator winding', d: 'The three windings lie in the slots of the stator. The three currents reach their peak one after the other, never together.', on: ['stator', 'terms'], leads: ['p2'] },
      { t: 'The magnetic field turns', d: 'Together the three currents make a field that turns inside the stator. The red and blue parts show its north and south poles. They are only a sign, not a real part. With 4 poles it turns at 1,500 rpm on 50 Hz and 1,800 rpm on 60 Hz.', on: ['stator'], leads: ['field'] },
      { t: 'The field makes current in the cage', d: 'It sweeps past the rotor bars and makes a current in them, as in a transformer. No wire goes to the rotor. The rings at both ends close the circuit.', on: ['rotor'], leads: ['cage'] },
      { t: 'The rotor follows, a little slower', d: 'The cage current pulls the rotor after the field. Watch the yellow mark fall behind the coloured ring: this difference is the slip. It is made much larger here so you can see it. No slip means no current and no torque.', on: ['rotor', 'shaft'], leads: ['ring', 'mark', 'turn'], view: [1, 0.24, 0.62] },
      { t: 'The fan takes the heat away', d: 'The fan draws air in through the grille and blows it along the fins to the drive end. On a variable-speed drive a slow motor gets less air, so it can overheat at low speed.', on: ['fan', 'frame', 'cover'], leads: ['air'] },
      { t: 'The thermistors watch the winding', d: 'Dashed line: signal wires. If the winding gets too hot, the relay in the starter stops the motor. Let it cool and find the cause before you start again.', on: ['ptc', 'tbox'], leads: ['sense'], view: [0.85, 0.3, 1] }]
  };

  (ETO.lend = ETO.lend || {}).motor = { model: MODEL }; // the earth fault simulator shows this motor
  ETO.page({
    title: 'Induction Motor 3D Model', icon: '🧊', accent: '#0369a1', 
    subtitle: 'Turn it, cut it open, disassemble it and run it. Tap any part to see what it does, what fails and what to check, and follow the power from the terminals to the shaft.',
    refs: ['WEG motor manual', 'Typical arrangement'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
