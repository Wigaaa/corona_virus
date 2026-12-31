(function () {
  const { heading: H, stepList: L, table: tbl, pageLink: A, sourceList } = ETO.ui;
  const OL = a => `<ol class="steps">${a.map(x => `<li>${x}</li>`).join('')}</ol>`; // steps whose order counts
  const nb = a => a.map(x => x.replace(/ (bar|Nm|°C|kW|rpm|mm\/s|mm|kg|min|h|s|l|V|A)\b/g, '\u00a0$1')), TB = (h, r) => `<div class="v3-tb">${tbl(nb(h), r.map(nb))}</div>`; // value and unit stay on one line
  const NOTE = `<p>The model follows one real machine: the vertical in-line centrifugal pump <b>DESMI NSL125-265 Compact Spacer</b>, material combination A (cast iron casing, bronze impeller). The main sizes are from the maker’s dimension table, the inside is measured from the maker’s section drawing. The model was not made or checked by the maker. The red faces are not painted on a real pump: they show where the metal parts are cut open.</p>
    <p><b>Two sources, one height:</b> the section drawing shows a shorter bracket and shorter feet than the dimension table. The model uses the table (743 mm from foundation to motor flange), so the bracket and the spacer are 42 mm longer than drawn.</p>
    <p><b>Estimated:</b> number and curve of the impeller blades, the shape of the casing at front and back, the inside of the electric motor, the gauges with their cocks, and the way of the cable. All data and work steps are from the maker’s manuals, unless a point is marked “common practice”. <b>The manual of your own pump governs.</b></p>`;
  const SRC = [
    ['DESMI – Operation and maintenance instructions, NSL Compact Spacer (T1479UK): type number, technical data, dimensions, section drawing, dismantling, assembling, torques, start, drain hole, bearing', 'https://www.desmi.com/media/wivhg5cw/t1479uk.pdf'],
    ['DESMI – Operation and maintenance instructions, NSL Monobloc and Spacer (T1542UK): start and stop, starts per hour, vibration limits, faults, shaft seal failures', 'https://www.desmi.com/media/dx1lnug1/t1542uk.pdf'],
    ['three.js – the free 3D library used to draw the model (MIT licence, © three.js authors)', 'https://threejs.org']];
  // part key, name, what it does, what fails, what to check
  const PARTS = [
    ['case', 'Pump casing', 'Suction and delivery flange are on one line, so the pump sits directly in the pipe. The spiral around the impeller (volute) gets wider toward the outlet: the water slows down and its speed becomes pressure.', 'Corrosion, erosion by cavitation, blocked by dirt.', 'Look inside when the pump is open. The plug at the bottom (3) empties the pump: water stays inside even when the pipes are drained.'],
    ['imp', 'Impeller', 'Turns with the shaft. Water enters in the middle from below, the curved blades throw it out. The ribs on its back (relief blades) reduce the load on the bearing.', 'Cavitation marks, worn blades, foreign body between the blades.', 'Look at the inlet edges for small holes. Nut (6) is secured with removable screw locking agent.'],
    ['ring', 'Sealing ring', 'Bronze ring in the casing around the impeller inlet. The narrow gap lets only a little water run back from the delivery side to the suction side. Often called wear ring.', 'Worn ring: the gap is too wide, more water runs back, less flow.', 'Largest gap 0.4–0.5 mm, measured in radius.'],
    ['shaft', 'Pump shaft', 'Carries the impeller at the bottom and the coupling at the top. A sunk key at each end takes the torque.', 'Worn or bent shaft: vibration and a leaking seal.', 'Must turn freely and without noise. When the pump stands still, turn it 2–3 times a month.'],
    ['seal', 'Shaft seal', 'A carbon ring turns with the shaft and is pressed by a spring on a fixed seat. The pumped water cools and lubricates the faces. The rubber water deflector above keeps drops away from the bearing.', 'Dry running, dirt, faces stuck after a long stop, wrong grease on the rubber.', 'Look for leaks at regular intervals. In operation it leaks only slightly or invisibly. A small leak after fitting often stops: the rubber bellows needs about 15 min to seat.'],
    ['cover', 'Shaft seal cover', 'Closes the casing at the top and holds the seat of the shaft seal. An O-ring makes it tight.', 'Drain hole at the shaft seal blocked: leaking water goes up into the bearing.', 'Keep the drain hole clean. Two pointed screws (86) press the cover out of the casing.'],
    ['bear', 'Ball bearing', 'Carries the pump shaft. Lubricated for life in this pump size.', 'Noise, play, water inside after a seal leak.', 'No greasing. Replace it when it is noisy or worn.'],
    ['bcov', 'Bearing cover', 'Holds the ball bearing on top of the shaft seal cover. Shaft, bearing, cover and impeller come out as one unit.', 'Loose screws after an overhaul.', 'Tighten it only when motor and coupling are mounted and the shaft turns freely.'],
    ['cpl', 'Coupling with spacer', 'Connects motor and pump. Thin steel discs take up small movements. The spacer in the middle can be taken out, and this gives the room to lift the pump parts out while the motor stays in place.', 'Broken discs, loose screws, runout: vibration.', 'Radial runout at most 0.1 mm. Tighten with a torque wrench: see “Overhaul”.'],
    ['brk', 'Motor bracket', 'Cast frame that carries the motor on top of the casing. Its openings let the heat out.', 'Openings covered by insulation: motor and pump bearing get too hot.', 'Never cover its openings. Insulate the pump only up to the lower flange of the bracket.'],
    ['guard', 'Guards', 'Two plates close the openings at the coupling, so nobody can touch it.', 'Loose or missing guard.', 'Check the screws regularly. <b>Isolate and lock the motor before you take a guard off.</b>'],
    ['motor', 'Electric motor', 'Three-phase motor with flange, standing on the bracket. It turns the pump through the coupling.', 'Running on two phases, too much current when the flow is too high, worn bearing.', 'After a start compare the current with the rating plate. Clockwise is right, seen from the motor down to the pump.'],
    ['pipe', 'Copper pipe', 'Connects the shaft seal cover with the suction side. It vents and flushes the space around the shaft seal.', 'Blocked by dirt: air stays at the seal, the seal runs dry and leaks after a short time.', 'Take it off and clean it at every overhaul. Must be fitted before the start.'],
    ['gauge', 'Pressure gauges', 'One on the suction side, one on the delivery side. Their difference shows how hard the pump works.', 'Closed cock, broken gauge.', 'Write down both values together with the motor current when the pump is new.'],
    ['base', 'Base plate', 'Holds the four feet of the casing and is bolted to the foundation.', 'Loose bolts or a weak foundation: vibration at the top of the motor.', 'All bolts tight. Strong vibration: stiffen the foundation or support the motor from the side.']
  ];
  const S = [];
  S.push(['model', '🧊', '3D model', () => ETO.v3d.model(MODEL) + NOTE]);
  S.push(['parts', '🧩', 'Parts & checks', () =>
    '<div class="v3-parts">' + PARTS.map(([, n, a, b, c], i) => `<section><h4><i>${i + 1}</i>${n}</h4><p>${a}</p><div><p><em>What fails</em>${b}</p><p><em>What to check</em>${c}</p></div></section>`).join('') + '</div>' +
    H('Data of the maker') + TB(['Data', 'Value'], [['Type', 'NSL125-265: delivery flange DN 125, standard impeller 265 mm'], ['Flange to flange', '680 mm, both on one line'], ['Foundation to centre of the pipe', '200 mm'], ['Foundation to motor flange', '743 mm'], ['Weight without motor', '203 kg (material A)'], ['Highest working pressure', '14.5 bar. Not valid for pumps approved by a classification society'], ['Highest speed', '1,800 rpm (casing in cast iron)'], ['Temperature of the liquid', 'Up to 80 °C. With special shaft seal up to 120 °C'], ['Room temperature', 'At most 45 °C']]) + NOTE]);
  S.push(['start', '▶️', 'Start, run & stop', () =>
    H('Before the first start or after work') + L([
      'The shaft turns freely by hand, without noise.',
      'Casing and suction pipe are full of water and vented. <b>The pump must not run dry:</b> the water cools the shaft seal.',
      'All guards are fitted.',
      'Start it for a moment only and look at the direction: clockwise, seen from the shaft end. The arrow on the pump governs.']) +
    H('Start') + OL([
      'Open the suction valve fully.', 'Close the delivery valve, or open it only a little.', 'Start the motor.', 'As soon as the pump has full speed, open the delivery valve slowly until flow and pressure are right.', 'Read the motor current and both pressure gauges.']) +
    H('Why the delivery valve matters') + TB(['Delivery valve', 'What happens'], [
      ['Fully open at the start, empty pipe', 'Very high flow, the motor can be overloaded'],
      ['Closed for a short time', 'Low motor load. At most 5 min and at most 80 °C'],
      ['Closed for a long time', '<b>Water heats up, at worst a steam explosion</b>'],
      ['Closed quickly', 'Water hammer: a pressure shock that damages pump and pipes']]) +
    H('Stop') + OL(['Close the delivery valve. With a non-return valve in the delivery line it may stay open, if the rules on board allow it.', 'Stop the motor and see that the pump runs down smoothly.', 'The suction valve stays open. Close it only for a long stop.']) +
    H('Limits for the ETO') + TB(['Point', 'Limit'], [
      ['Starts in one hour', 'At most 6 (bronze or stainless impeller), evenly spread'],
      ['Start again', 'Only when the pump stands still'],
      ['Vibration at the pump', 'Alarm above 7 mm/s, trip above 10 mm/s'],
      ['Vibration at the motor, drive end', 'Alarm above 7 mm/s, trip above 10 mm/s'],
      ['Vibration at the motor, top end', 'Alarm above 10 mm/s, trip above 15 mm/s'],
      ['Best flow range', '70 to 120 % of the flow at best efficiency'],
      ['With a frequency converter', 'At least 300 rpm. From 0 to 300 rpm and back in at most 1 min each']]) +
    `<p>Motor starters, duty and standby pumps, automatic start and energy saving: ${A('pumps.html', 'Pumps')}. The motor in detail: ${A('motor3d.html', 'Induction Motor 3D Model')}.</p>` + NOTE]);
  S.push(['trouble', '🔎', 'Fault finding', () =>
    '<p>The maker says that most faults come from the pipe system, not from the pump. Look at the valves, the filters and both gauges first. The order inside each group is the order of the maker.</p>' +
    TB(['What you see', 'Probable cause', 'What to do'], [
      ['No flow, or too little', 'Wrong direction of rotation', 'Compare with the arrow. An electrician swaps two phases'],
      ['No flow, or too little', 'Pipes or pump blocked', 'Clean filter, pipes and pump'],
      ['No flow, or too little', 'Suction line leaks, or its end is not under water: the pump takes air', 'Find and repair the leak'],
      ['No flow, or too little', 'Suction lift too high', 'Compare with the data sheet (NPSH)'],
      ['Too much power', 'Pressure of the system too low, so the flow is too high', 'Throttle, or fit an orifice plate'],
      ['Too much power', 'Liquid heavier than water', 'Ask the maker'],
      ['Too much power', 'Foreign body in the pump', 'Open the pump and remove it'],
      ['Too much power', '<b>Motor runs on two phases</b>', 'Check fuses, cable connections and cables'],
      ['Noise', 'Cavitation: suction lift too high, suction pipe too small or water too hot', 'Open the suction side, clean the filter, cool the water'],
      ['Shaft seal leaks soon after a long stop', 'Faces of the seal stuck together', 'Turn the shaft carefully by hand before the first start'],
      ['Shaft seal leaks after a short time', 'Copper pipe blocked, dry running, cavitation, vibration', 'Clean the pipe. Find the cause before you fit a new seal'],
      ['Bearing noisy after a seal leak', 'Drain hole blocked, water went up into the bearing', 'Clean the hole, replace seal and bearing']]) +
    H('Three quick checks from the switchboard') + L([
      '<b>Current high:</b> flow too high, foreign body or one phase missing. Measure all three phases.',
      '<b>Current low, pressure low:</b> the pump takes air, or the suction side is blocked. Stop it before the seal runs dry.',
      '<b>Current low, pressure high:</b> the delivery side is closed or blocked. Count the 5 minutes.']) +
    '<p>The three quick checks are common practice for centrifugal pumps, not from the maker’s fault table.</p>' + NOTE]);
  S.push(['overhaul', '🔧', 'Overhaul', () =>
    H('Make it safe first') + L([
      '<b>Isolate, lock and tag the motor, then prove it dead.</b> A standby pump can start on its own.',
      'Close suction and delivery valve. The pump must be without pressure and drained. Water stays in the casing: open the plug at the bottom (3).',
      'Let hot liquid cool down. Know the liquid that was pumped.']) +
    H('To the impeller, the motor stays in place') + OL([
      'Take off the guards (69).', 'Take off the copper pipe (58).', 'Remove the Allen screws (76) and (80) and take out the coupling discs (74).', 'Remove the Allen screws (77). Press the spacer (72) loose with the pointed screws (36) and take it out.', 'Remove the screws (22) of the shaft seal cover.', 'Press the cover out of the casing with the pointed screws (86).', 'Lift the cover out together with shaft and impeller.']) +
    H('To the shaft seal') + OL([
      'Remove the nut (6), pull off the impeller (5) and take out the key (9).', 'Remove the Allen screws (19) and pull the bearing cover and the shaft seal cover apart. The shaft seal and the water deflector come off the shaft.', 'Press the seat out from behind.']) +
    H('What to measure') + TB(['Point', 'Limit'], [['Gap between sealing ring and impeller', 'At most 0.4–0.5 mm, measured in radius'], ['Seat of the shaft seal', 'Flat, no cracks'], ['Rubber parts', 'Still elastic. After more than one year out of service replace all rubber seals'], ['Runout at the coupling flanges', 'At most 0.1 mm'], ['Shaft after assembling', 'Turns freely, no noise']]) +
    H('Fitting a new shaft seal') + L([
      'Find out which rubber it has. NITRILE is standard. <b>EPDM is damaged by mineral grease:</b> use soft soap or silicone grease.',
      'Clean the recess, wet the outer rubber ring of the seat and press it in with the fingers.',
      'Do not touch or scratch the faces. The lapped side of the carbon ring faces the seat.',
      'Wet the bellows with soapy water and push it over the shaft. A conical bush keeps the rubber from being cut.',
      'Water deflector: until it touches the cover, then 1–1.5 mm further.',
      'After the start look at the leak hole: no drops after about 15 min.']) +
    H('Torques of the Allen screws in the coupling') + TB(['Screw', 'Torque'], [['M8', '8 Nm'], ['M10', '15 Nm'], ['M12', '27 Nm'], ['M16', '65 Nm'], ['M20', '127 Nm']]) +
    '<p>Turn the shaft a few times while you tighten a little at each screw, until discs and coupling sit well.</p>' +
    H('When the pump stands still') + L(['Turn the shaft 2–3 times a month, or start the pump shortly when it is full.', 'Frost: drain it through the plug at the bottom.']) + NOTE]);
  S.push(['sources', '📚', 'Sources', () => sourceList(SRC) + '<p>The pictures and drawings of the maker were used to measure and compare. None of them is copied into this page. DESMI is a trademark of its owner.</p>' + NOTE]);

  // ================= the model: DESMI NSL125-265 Compact Spacer =================
  // All sizes in millimetres. Y = 0 is the pipe centre line, X = 0 and Z = 0 the shaft. +X = delivery side, +Z = towards the viewer.
  // Main sizes: maker's table (L 680, D 250, PCD 210, h1 200, H 743, W 227). Inside: measured from the section drawing (2.18 px = 1 mm).
  const U = 1 / 250, look = (l, c) => ({ look: l, c }), PI = Math.PI;
  const CAST = look('castp', 0x9aa3a8), COV = look('castp', 0x828b91), BRK = look('castp', 0x5b646b), MOT = look('castp', 0x2f353b), GRD = look('paint', 0x6d767d), BRZ = look('bare', 0xb98a45), STL = look('turned', 0xd3d8dc), INOX = look('bare', 0xccd1d4), ZINC = look('zinc', 0xd2d6da),
    CUP = look('bare', 0xc07a45), RUB = look('rubber', 0x1b1d1f), CARB = look('plastic', 0x25272a), CER = look('plastic', 0xe9e4d6), LAM = look('lam', 0xb9c0c5), WIND = look('wind', 0xb0602c), ALU = look('cast', 0xc6cacd), BLK = look('plastic', 0x202326), REDC = { look: 'cutface', c: 0x8f241e };

  function build(K) {
    const { T } = K;
    const M = g => { g.scale(U, U, U); if (g.userData.ends) g.userData.ends = g.userData.ends.map(([p, r]) => [p.map(v => v * U), r * U]); return g; };
    const up = g => K.put(M(g), 'y'), P = q => q.map(p => p.map(v => v * U));
    const turn = (p, a = 0, b = 360, n = 72) => up(K.turn(p, a, b, n)), rod = (...a) => M(K.rod(...a)), rbox = (...a) => M(K.rbox(...a)), box = (...a) => M(K.box(...a)), tube = (...a) => M(K.tube(...a)), slab = (...a) => M(K.slab(...a)), sz = (...a) => M(K.sz(...a));
    // closed: whole; cut open: the half behind the shaft line
    const rev = (g, c, p, n = 72) => { g.add(turn(p, 0, 360, n), c, 'f'); g.add(turn(p, 270, 450, n), c, 'c'); };
    const spin = (o, s, a) => K.about(o, 'y', -a, 0, 0, 0); // clockwise, seen from the motor
    const G = (k, ex, turns, so) => { const g = K.group(k, ex.map(v => v), false, so); if (turns) g.mv = spin; return g; };
    const hex = (g, x, y, z, r, h, d = 1, md, c = ZINC) => { g.add(rod('y', r * 1.55, x, d > 0 ? y : y - 2.5, z, 2.5, 20), c, md); g.add(rod('y', r, x, d > 0 ? y + 2.5 : y - 2.5 - h, z, h, 6), c, md); };
    const allen = (g, x, y, z, r, h, md, c = ZINC) => { g.add(rod('y', r, x, y, z, h, 20), c, md); g.add(rod('y', r * 0.55, x, y + h - 0.4, z, 0.6, 6), BLK, md); };
    const cs = d => [Math.cos(d * PI / 180), Math.sin(d * PI / 180)];
    const back = z => z > 0.5 ? 'f' : undefined;
    // own mesh from quads: [[p, p, p, p], [n, n, n, n]]
    const mesh = Q => { const p = [], q = []; Q.forEach(([a, n, w0]) => { const f = [0, 1, 2, 0, 2, 3], e = (i, j) => a[j].map((v, k) => v - a[i][k]), u = e(0, 1), v = e(0, 2), w = e(0, 3), cr = (s, t) => [s[1] * t[2] - s[2] * t[1], s[2] * t[0] - s[0] * t[2], s[0] * t[1] - s[1] * t[0]], c = cr(u, v), d = cr(v, w), m = [c[0] + d[0], c[1] + d[1], c[2] + d[2]], s = [0, 1, 2].reduce((x, k) => x + m[k] * (n[0][k] + n[1][k] + n[2][k] + n[3][k]), 0); const g = w0 || (s < 0 ? -1 : 1), l = (Math.hypot(...m) || 1) * g; (g < 0 ? f.slice().reverse() : f).forEach(i => { p.push(...a[i]); q.push(...(w0 && (n[i][0] * m[0] + n[i][1] * m[1] + n[i][2] * m[2]) / l < 0.35 ? m.map(x => x / l) : n[i])); }); }); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(q, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); return g; };
    // round sheet with openings: iv(angle) = list of [y0, y1] that hold metal; angle in degrees, 0 = right (delivery), 90 = viewer; br = angles where the list changes
    const shell = (r0, r1, iv, a0, a1, st = 3, br = []) => { const S = [a0]; for (let a = a0 + st; a < a1 - 0.01; a += st) S.push(a); S.push(a1); br.forEach(b => { for (let k = -1; k < 3; k++) if (b + k * 360 > a0 && b + k * 360 < a1) S.push(b + k * 360); }); S.sort((x, y) => x - y); const Q = [], pt = (r, a, y) => { const [c, s] = cs(a); return [r * c, y, r * s]; };
      for (let i = 0; i + 1 < S.length; i++) { const a = S[i], b = S[i + 1]; if (b - a < 1e-4) continue; const e = Math.min(1e-3, (b - a) / 4), A1 = iv(a + e), B1 = iv(b - e); if (A1.length !== B1.length) continue; const [ca, sa] = cs(a), [cb, sb] = cs(b), na = [ca, 0, sa], nb = [cb, 0, sb], ng = v => v.map(x => -x);
        A1.forEach(([u0, u1], j) => { const [w0, w1] = B1[j]; Q.push([[pt(r1, a, u0), pt(r1, b, w0), pt(r1, b, w1), pt(r1, a, u1)], [na, nb, nb, na]], [[pt(r0, a, u0), pt(r0, b, w0), pt(r0, b, w1), pt(r0, a, u1)], [ng(na), ng(nb), ng(nb), ng(na)]]);
          [[u1, w1, 1], [u0, w0, -1]].forEach(([p, q, s]) => { const dx = (b - a) * PI / 180 * r1, dy = q - p, l = Math.hypot(dx, dy), t = [-sa, 0, ca], n = [-t[0] * dy / l * s, dx / l * s, -t[2] * dy / l * s]; Q.push([[pt(r0, a, p), pt(r0, b, q), pt(r1, b, q), pt(r1, a, p)], [n, n, n, n]]); }); });
        // upright edges of openings and the two ends
        const ends = (ang, L1, s) => { const [c, q] = cs(ang), n = [q * s, 0, -c * s]; L1.forEach(([y0, y1]) => Q.push([[pt(r0, ang, y0), pt(r1, ang, y0), pt(r1, ang, y1), pt(r0, ang, y1)], [n, n, n, n]])); };
        if (i === 0 && a1 - a0 < 359.9) ends(a, A1, 1); if (i === S.length - 2 && a1 - a0 < 359.9) ends(b, B1, -1); }
      return M(mesh(Q)); };

    // ---------- the pump casing: one casting, worked out from its hollow inside plus 8 mm of wall ----------
    const casing = () => {
      const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k / 4; };
      const chain = q => { const C = new T.CatmullRomCurve3(q.map(p => new T.Vector3(p[0], p[1], p[2]))), n = 14, o = []; for (let i = 0; i <= n; i++) { const t = i / n, v = C.getPoint(t), f = t * (q.length - 1), j = Math.min(q.length - 2, f | 0), w = f - j; o.push([v.x, v.y, v.z, q[j][3] + (q[j + 1][3] - q[j][3]) * w]); } return o; };
      const sweep = (o, x, y, z) => { let d = 1e9; for (let i = 0; i < o.length - 1; i++) { const a = o[i], b = o[i + 1], ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], t = Math.max(0, Math.min(1, ((x - a[0]) * ux + (y - a[1]) * uy + (z - a[2]) * uz) / (ux * ux + uy * uy + uz * uz))), e = Math.hypot(x - a[0] - ux * t, y - a[1] - uy * t, z - a[2] - uz * t) - a[3] - (b[3] - a[3]) * t; if (e < d) d = e; } return d; };
      const suc = chain([[-420, 0, 0, 66], [-340, 0, 0, 66], [-250, -4, 0, 64], [-165, -26, 0, 60], [-85, -42, 0, 48], [-45, -45, 0, 42]]), del = chain([[-40, 60, -178, 31], [60, 58, -172, 36], [135, 52, -132, 42], [195, 40, -78, 47], [250, 22, -32, 54], [310, 4, -4, 61], [350, 0, 0, 63], [430, 0, 0, 63]]);
      const RO = [[0, 144], [90, 170], [180, 202], [270, 219], [318, 200], [360, 144]], ro = f => { for (let i = 1; i < RO.length; i++) if (f <= RO[i][0]) { const t = (f - RO[i - 1][0]) / (RO[i][0] - RO[i - 1][0]); return RO[i - 1][1] + (RO[i][1] - RO[i - 1][1]) * t; } return 144; };
      const floor = r => 49 - Math.max(0, r - 130) * 0.4;
      const cap = (x, y, z, q) => { const t = Math.max(0, Math.min(1, (q[1] - y) / (q[1] - q[2]))); return Math.hypot(x - q[0], z - q[3], y - (q[1] + (q[2] - q[1]) * t)) - q[4] - (q[5] - q[4]) * t; };
      const rb = (x, y, z, b, r) => { const a = Math.abs(x - b[0]) - b[3] + r, c = Math.abs(y - b[1]) - b[4] + r, e = Math.abs(z - b[2]) - b[5] + r; return Math.hypot(Math.max(a, 0), Math.max(c, 0), Math.max(e, 0)) + Math.min(Math.max(a, c, e), 0) - r; };
      const LEG = [1, -1].flatMap(a => [1, -1].map(b => [108 * a, 20, -170, 108 * b, 33, 25]));
      const F = (x, y, z) => {
        const r = Math.hypot(x, z), f = (Math.atan2(z, x) * 180 / PI + 360) % 360, R = ro(f);
        // hollow parts
        const tor = Math.hypot(r - 58, y + 45) - 43, s0 = smin(smin(x > 45 ? 200 : sweep(suc, x, y, z), tor, 18), Math.max(r - 73, -40 - y, y - 30), 14);
        const dl = z > 96 || x < -115 ? 200 : sweep(del, x, y, z), a = r - R + 30, b = y - 92 + 30, c = floor(r) + 30 - y, e = 105 - r, v0 = Math.max(Math.hypot(Math.max(a, 0), Math.max(b, 0)) + Math.min(Math.max(a, b), 0) - 30, Math.hypot(Math.max(a, 0), Math.max(c, 0)) + Math.min(Math.max(a, c), 0) - 30, e);
        const v = Math.max(smin(v0, dl, 18), 8 - s0);
        const tl = Math.max(0, -x / (r || 1)) ** 2, wheel = Math.max(r - 130, 40 - y), cav = Math.max(r - 158, (r - 99) * 0.95 * (1 - tl) + 2 - 10 * tl - y, 99 - r, 8 - dl, -smin(floor(r) - 8 - y, s0 - 9, 16));
        const hol = Math.min(s0, v, wheel, cav, Math.max(r - 101, 17 - y, y - 42));
        // outside
        const shellD = Math.min(s0, v, cav) - 8; let o = shellD;
        o = smin(o, Math.max(r - 137, 85 - y, y - 126), 9);
        const g = ((f - 22.5 + 360 + 22.5) % 45) - 22.5, rx = r * Math.cos(g * PI / 180), rz = r * Math.sin(g * PI / 180); o = smin(o, rb(rx, y, rz, [150, 104, 0, 33, 22, 20], 9), 14);
        for (const q of LEG) o = smin(o, Math.max(cap(x, y, z, q), -155 - y), 16);
        o = smin(o, rb(x, y, z, [-277, 52, 0, 38, 22, 22], 8), 10); o = smin(o, rb(x, y, z, [297, 60, 0, 20, 15, 16], 6), 10); // bosses for plugs and gauges
        o = smin(o, rb(x, y, z, [-124, -98, 0, 15, 11, 15], 5), 8); // boss of the drain plug
        o = smin(o, Math.max(Math.hypot(y, z) - 74, 300 - Math.abs(x)), 16); // root of the flanges
        let d = Math.max(o, -hol);
        d = Math.min(d, Math.max(r - 97, 73 - r, y - 17, -20 - y)); d = Math.max(d, -Math.max(r - 91, 7 - y, y - 40)); // seat of the wear ring
        return Math.max(d, Math.abs(x) - 322, y - 123);
      };
      const h = 6.6, nx = 99, ny = 45, X = i => -326.7 + i * h, Yy = j => -160 + j * h, zb = 37, zf = 29, Zz = k => (k <= zb ? k - zb : k - zb - 1) * h, nz = zb + 2 + zf; // layer zb and zb + 1 are both Z = 0
      const N = nx * ny * nz, D = new Float32Array(N), id = (i, j, k) => i + nx * (j + ny * k);
      const st = 3; for (let k = 0; k < nz; k += st) for (let j = 0; j < ny; j += st) for (let i = 0; i < nx; i += st) { const d = F(X(Math.min(i + 1, nx - 1)), Yy(Math.min(j + 1, ny - 1)), Zz(Math.min(k + 1, nz - 1))), far = Math.abs(d) > h * 3.6; for (let c = k; c < Math.min(nz, k + st); c++) for (let b = j; b < Math.min(ny, j + st); b++) for (let a = i; a < Math.min(nx, i + st); a++) D[id(a, b, c)] = far ? d : F(X(a), Yy(b), Zz(c)); }
      const V = new Map(), grad = (x, y, z) => { const e = 0.6, p1 = F(x + e, y - e, z - e), p2 = F(x - e, y - e, z + e), p3 = F(x - e, y + e, z - e), p4 = F(x + e, y + e, z + e), a = p1 - p2 - p3 + p4, b = p4 + p3 - p1 - p2, c = p2 + p4 - p1 - p3, l = Math.hypot(a, b, c) || 1; return [a / l, b / l, c / l]; };
      // one point per surface in each grid cell, so the inner and the outer face of a thin wall never mix
      const OC = [0, 1, 2, 3, 4, 5, 6, 7], cell = (i, j, k) => { const q = id(i, j, k); if (V.has(q)) return V.get(q); const flat = k === zb, d = OC.map(c => D[id(i + (c & 1), j + (c >> 1 & 1), k + (c >> 2))]), lab = OC.map(c => d[c] < 0 ? -1 : c);
        for (let r = 0; r < 4; r++) OC.forEach(c => [1, 2, 4].forEach(m => { const e = c ^ m; if (lab[c] >= 0 && lab[e] >= 0) lab[c] = lab[e] = Math.min(lab[c], lab[e]); }));
        const A = {}; OC.forEach(c => [1, 2, 4].forEach(m => { if (c & m) return; const e = c | m; if (d[c] < 0 === d[e] < 0) return; const L1 = Math.max(lab[c], lab[e]), t = d[c] / (d[c] - d[e]), w = A[L1] = A[L1] || [0, 0, 0, 0]; w[0] += X(i + (c & 1) + (m === 1 ? t : 0)); w[1] += Yy(j + (c >> 1 & 1) + (m === 2 ? t : 0)); const z0 = Zz(k + (c >> 2)); w[2] += z0 + (m === 4 ? t * (Zz(k + 1) - z0) : 0); w[3]++; }));
        const R1 = {}; Object.keys(A).forEach(l => { const w = A[l]; let [x, y, z] = [w[0] / w[3], w[1] / w[3], flat ? 0 : w[2] / w[3]]; for (let n = 0; n < 2; n++) { const f = Math.max(-2.5, Math.min(2.5, F(x, y, z))), g = grad(x, y, z); x -= f * g[0] * 0.8; y -= f * g[1] * 0.8; if (!flat) z -= f * g[2] * 0.8; } R1[l] = [[x, y, z], grad(x, y, z)]; });
        const r = { lab, R1 }; V.set(q, r); return r; };
      const make = K1 => { const Q = []; for (let k = 1; k <= K1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) { const a = D[id(i, j, k)] < 0;
        const qd = (L1, w, m) => { const o = a ? [i + (m === 0), j + (m === 1), k + (m === 2)] : [i, j, k], v = L1.map(p => { const c = cell(...p); return c.R1[c.lab[(o[0] - p[0]) + 2 * (o[1] - p[1]) + 4 * (o[2] - p[2])]]; }); Q.push([v.map(p => p[0]), v.map(p => p[1]), a ? w : -w]); };
        if (a !== D[id(i + 1, j, k)] < 0) qd([[i, j - 1, k - 1], [i, j, k - 1], [i, j, k], [i, j - 1, k]], 1, 0);
        if (a !== D[id(i, j + 1, k)] < 0) qd([[i - 1, j, k - 1], [i, j, k - 1], [i, j, k], [i - 1, j, k]], -1, 1);
        if (k < K1 && a !== D[id(i, j, k + 1)] < 0) qd([[i - 1, j - 1, k], [i, j - 1, k], [i, j, k], [i - 1, j, k]], 1, 2); } return M(mesh(Q)); };
      // the cut face, on a finer grid
      const face = () => { const e = 2.6, n = 252, m = 112, x0 = -327, y0 = -158, g = [], n4 = [[0, 0, 1], [0, 0, 1], [0, 0, 1], [0, 0, 1]], Q = []; for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) g.push(F(x0 + i * e, y0 + j * e, 0));
        for (let j = 0; j < m; j++) { let st = -1; const row = i => { if (st >= 0) Q.push([[[x0 + st * e, y0 + j * e, 0.2], [x0 + i * e, y0 + j * e, 0.2], [x0 + i * e, y0 + j * e + e, 0.2], [x0 + st * e, y0 + j * e + e, 0.2]], n4]); st = -1; };
          for (let i = 0; i < n; i++) { const c = [[0, 0], [1, 0], [1, 1], [0, 1]], d = c.map(([a, b]) => g[(j + b) * (n + 1) + i + a]), k = d.filter(v => v < 0).length; if (k === 4) { if (st < 0) st = i; continue; } row(i); if (!k) continue; const q = []; for (let a = 0; a < 4; a++) { const b = (a + 1) % 4, P1 = v => [x0 + (i + v[0]) * e, y0 + (j + v[1]) * e, 0.2]; if (d[a] < 0) q.push(P1(c[a])); if (d[a] < 0 !== d[b] < 0) { const t = d[a] / (d[a] - d[b]); q.push(P1([c[a][0] + (c[b][0] - c[a][0]) * t, c[a][1] + (c[b][1] - c[a][1]) * t])); } } for (let a = 1; a + 1 < q.length; a++) Q.push([[q[0], q[a], q[a + 1], q[a + 1]], n4]); } row(n); } return M(mesh(Q)); };
      return [make(nz - 2), make(zb), face()];
    };

    // where the parts go when taken apart: left column = what stays on the foundation, right column = everything on the shaft
    const RX = 3.15, EX = { base: [0, -0.55, 0], case: [0, 0, 0], ring: [0, 0.62, 0], brk: [0, 1.35, 0], guard: [0, 1.35, 1.15], motor: [0, 1.95, 0], pipe: [-0.75, 0.75, 0], nut: [RX, -1.0, 0], imp: [RX, -0.75, 0], seal: [RX, -0.2, 0], cover: [RX, 0.28, 0], bear: [RX, 0.62, 0], bcov: [RX, 0.95, 0], shaft: [RX, 1.72, 0], cpl: [RX, 1.95, 0] };

    // ---------- 1 casing ----------
    const ca = G('case', EX.case), [whole, half, cap] = casing(); ca.add(whole, CAST, 'f'); ca.add(half, CAST, 'c'); ca.add(cap, REDC, 'c');
    [-1, 1].forEach(s => { const x0 = s < 0 ? -340 : 315.2, mk = (a, b) => { const S = K.sector(s < 0 ? 64 : 62.4, 125, a, b); for (let i = 0; i < 8; i++) { const w = 22.5 + 45 * i, f = [w, w + 360].find(q => q > a && q < b); if (f === undefined) continue; const [c, d] = cs(w), h = new T.Path(); h.absarc(105 * c, 105 * d, 9, 0, 2 * PI, true); S.holes.push(h); } return S; };
      ca.add(M(K.ext(mk(0, 360), x0 + (s < 0 ? 3 : 0), 21.8, 48, 1)), CAST, 'f'); ca.add(M(K.ext(mk(270, 450), x0 + (s < 0 ? 3 : 0), 21.8, 48, 1)), CAST, 'c');
      if (s > 0) [[0, 360, 'f'], [270, 450, 'c']].forEach(([a, b, md]) => ca.add(M(K.turn([[290, 63.6], [290, 65], [318, 65], [318, 62.2], [296, 62.2]], a, b, 72)), CAST, md));
      const f = s < 0 ? [[-340, 63.8], [-340, 92], [-336, 92], [-336, 63.8]] : [[340, 63.8], [340, 92], [336, 92], [336, 63.8]]; ca.add(M(K.turn(f, 0, 360, 72)), look('turned', 0xaab1b6), 'f'); ca.add(M(K.turn(f, 270, 450, 72)), look('turned', 0xaab1b6), 'c'); });
    rev(ca, CAST, [[88, 129], [88, 137.4], [125.6, 137.4], [125.6, 129]], 96); rev(ca, look('turned', 0xaab1b6), [[-21, 72.4], [-21, 80], [6.8, 80], [6.8, 91], [15, 91], [15, 102.6], [19.6, 102.6], [19.6, 90.9], [7, 90.9], [7, 72.4]], 96); rev(ca, CAST, [[40.6, 129.2], [40.6, 135], [49.4, 135], [49.4, 129.2]], 96); [1, -1].forEach(a => [1, -1].forEach(b => ca.add(rod('y', 26.2, 108 * a, -156, 108 * b, 7, 32), CAST, b > 0 ? 'f' : undefined))); // machined faces
    hex(ca, -124, -111, 0, 15, 7, -1); hex(ca, -260, 74, 0, 12, 12); // drain plug 3, plug 107
    // ---------- 2 base plate ----------
    const ba = G('base', EX.base), bo = K.rr(0, 0, 400, 400, 8), bh = K.round([[-95, -128, 22], [95, -128, 22], [95, -78, 22], [128, -78, 22], [128, 78, 22], [95, 78, 22], [95, 128, 22], [-95, 128, 22], [-95, 78, 22], [-128, 78, 22], [-128, -78, 22], [-95, -78, 22]]), circ = (x, z, r, n = 20) => K.ell(x, z, r, r, n);
    const cor = [1, -1].flatMap(a => [1, -1].map(b => [a, b]));
    ba.add(slab(bo, -188, 33, 3, [bh, ...cor.map(([a, b]) => circ(175 * a, 175 * b, 11))]), CAST);
    ba.add(slab(K.rr(0, 0, 398, 398, 8), -200, 12.2, 0, [K.rr(0, 0, 366, 366, 6)]), CAST); cor.forEach(([a, b]) => { ba.add(slab(circ(175 * a, 175 * b, 24, 28), -200, 12.2, 0, [circ(175 * a, 175 * b, 11)]), CAST); ba.add(slab(circ(108 * a, 108 * b, 26, 28), -200 + 0.5, 12, 0), CAST); });
    // ---------- 3 wear ring ----------
    const wr = G('ring', EX.ring); rev(wr, look('bare', 0xe0bb72), [[7.2, 80.4], [7.2, 90.8], [25, 90.8], [25, 80.4]], 80);
    // ---------- 4 impeller ----------
    const im = G('imp', EX.imp, true);
    const hub = [[108, 15], [108, 30], [78, 30.6], [68, 32], [63, 38], [61.5, 46], [64, 54], [70, 63], [78, 75], [84, 90], [88, 107], [89, 125], [84, 125], [82.5, 107], [79, 92], [70, 72], [57, 56], [45, 44.5], [36, 35.5], [30, 30.5], [28, 28], [28, 22], [53.6, 22], [53.6, 15]];
    const shr = [[54, 125], [58, 125], [57, 112], [52, 97], [44, 85.5], [34, 77.5], [22, 73.5], [7, 73], [7, 79.4], [26, 79.4], [27, 84], [34, 86.5], [43, 92], [50, 104], [53, 114]];
    [hub, shr].forEach(p => { im.add(turn(p, 0, 360, 80), BRZ, 'x'); im.add(turn(p, 270, 450, 80), BRZ, 'y'); });
    const lerp = (t, L1) => { for (let i = 1; i < L1.length; i++) if (t <= L1[i][0]) return L1[i - 1][1] + (L1[i][1] - L1[i - 1][1]) * (t - L1[i - 1][0]) / (L1[i][0] - L1[i - 1][0]); return L1[L1.length - 1][1]; };
    const yT = r => lerp(r, [[40, 41], [45, 45.5], [56, 57.5], [72, 71], [92, 80], [107, 83.5], [125, 85]]), yB = r => lerp(r, [[48, 44], [60, 32], [73.5, 21], [77.5, 33], [85.5, 43], [97, 51], [112, 56], [125, 57]]);
    const NB = 6, WR = 118; // blades: estimated number; they lean back against the direction of rotation
    const vane = a0 => { const Q = [], n = 16, S = []; for (let i = 0; i <= n; i++) { const r = 48 + (124.6 - 48) * i / n, t = i / n, a = (a0 - WR * (1 - Math.pow(1 - t, 1.25)) * 1) * PI / 180, th = 2.6 * Math.min(1, 0.35 + t * 5); S.push([r, a, th]); }
      const p = (i, s, y) => { const [r, a, th] = S[i], [r2, a2] = S[Math.min(n, i + 1)], [r1, a1] = S[Math.max(0, i - 1)], dx = r2 * Math.cos(a2) - r1 * Math.cos(a1), dz = r2 * Math.sin(a2) - r1 * Math.sin(a1), l = Math.hypot(dx, dz), nx = -dz / l, nz = dx / l; return [[r * Math.cos(a) + nx * th * s, y, r * Math.sin(a) + nz * th * s], [nx * s, 0, nz * s]]; };
      for (let i = 0; i < n; i++) [1, -1].forEach(s => { const q = [p(i, s, yB(S[i][0])), p(i + 1, s, yB(S[i + 1][0])), p(i + 1, s, yT(S[i + 1][0])), p(i, s, yT(S[i][0]))]; Q.push([q.map(v => v[0]), q.map(v => v[1])]); });
      for (let i = 0; i < n; i++) if (S[i][0] < 76) { const q = [p(i, 1, yB(S[i][0])), p(i + 1, 1, yB(S[i + 1][0])), p(i + 1, -1, yB(S[i + 1][0])), p(i, -1, yB(S[i][0]))]; Q.push([q.map(v => v[0]), q.map(() => [0, -1, 0])]); }
      [[0, -1], [n, 1]].forEach(([i, s]) => { const [r, a] = S[i], nn = [Math.cos(a) * s, 0, Math.sin(a) * s], q = [p(i, 1, yB(r)), p(i, -1, yB(r)), p(i, -1, yT(r)), p(i, 1, yT(r))]; Q.push([q.map(v => v[0]), [nn, nn, nn, nn]]); });
      return M(mesh(Q)); };
    for (let i = 0; i < NB; i++) im.add(vane(i * 360 / NB + 20), BRZ);
    for (let i = 0; i < NB; i++) [['x', 1], ['y', Math.cos(i * PI / 3) > 0.1]].forEach(([md, y]) => { if (!y) return; const g = K.fin([[62, 40], [70, 40], [91.5, 78], [92, 124], [88, 124], [84, 92], [74, 68], [64, 52]].map(([y, r]) => [y, r]), 5, 0.8); im.add(up(K.at(g, i * 60)), BRZ, md); }); // relief blades on the back
    // nut 6, spring collar 7, washer 8
    im.add(turn([[43, 10], [43, 17], [48, 17], [48, 10]], 0, 360, 40), ZINC); im.add(turn([[48, 10], [48, 19], [53.4, 19], [53.4, 10]], 0, 360, 40), ZINC); im.add(rod('y', 16, 0, 31, 0, 12, 6), ZINC); im.add(rod('y', 10, 0, 27, 0, 5, 20), STL);
    // ---------- 5 shaft ----------
    const sh = G('shaft', EX.shaft, true);
    sh.add(turn([[28, 0], [28, 9], [30, 10], [54, 10], [54, 14.7], [109, 14.7], [110, 17.7], [171, 17.7], [172, 22.4], [204, 22.4], [204, 25.2], [212.5, 25.2], [212.5, 15.2], [262, 15.2], [263, 14.2], [263, 0]], 0, 360, 48), STL);
    sh.add(rbox(-4, 58, 11, 4, 106, 17.6, 1), STL); sh.add(rbox(-4, 218, 11, 4, 256, 17.6, 1), STL); // keys 9 and 16
    // ---------- 6 shaft seal ----------
    const se = G('seal', EX.seal), sr = G('seal', EX.seal, true);
    rev(se, CER, [[136.6, 19], [136.6, 25], [147, 25], [147, 19]], 60); rev(se, RUB, [[138, 25.1], [138, 27.2], [148.5, 27.2], [148.5, 21], [147.1, 21], [147.1, 25.1]], 60); // seat with rubber ring
    sr.add(turn([[131, 18.6], [131, 24], [136.5, 23], [136.5, 18.6]], 0, 360, 48), CARB); sr.add(turn([[112.5, 17.9], [112.5, 19.8], [121, 20.4], [122, 24.6], [131, 24.6], [131, 17.9]], 0, 360, 48), RUB); sr.add(turn([[121.5, 24.7], [121.5, 26.2], [133.5, 26.2], [133.5, 24.7]], 0, 360, 48), INOX); sr.add(turn([[109.4, 20], [109.4, 27], [111, 27], [111, 20]], 0, 360, 48), INOX);
    { const q = []; for (let i = 0; i <= 64; i++) { const t = i / 64, a = t * 4 * 2 * PI; q.push([24.4 * Math.cos(a), 112 + 9 * t, 24.4 * Math.sin(a)]); } sr.add(tube(q, 1.1, 90, 6), INOX); }
    // ---------- 7 shaft seal cover ----------
    const co = G('cover', EX.cover);
    const cv = [[126, 118], [126, 146], [144.5, 146], [144.5, 114], [152, 110], [196, 104.5], [199, 101], [199, 94.2], [179, 94.2], [179, 30], [169, 30], [168, 24], [160, 21.5], [148.6, 21.5], [148.6, 27.4], [137, 27.4], [137, 33], [140, 37], [158, 40], [168, 46], [169, 98], [160, 101], [130, 113], [104, 114], [101.5, 110], [101.5, 58], [94, 58], [94, 120], [97, 123.5], [100, 124], [118, 129.6], [126, 129.6]];
    rev(co, COV, cv, 90);
    co.add(M(K.put(K.turn([[120.6, 129.7], [120.6, 131.6], [124.6, 131.6], [124.6, 129.7]], 270, 450, 80), 'y')), RUB, 'c'); // O-ring 21
    for (let i = 0; i < 8; i++) { const [c, s] = cs(22.5 + 45 * i), z = 137 * s; allen(co, 137 * c, 144.5, z, 6.5, 9, back(z)); }
    { const [c, s] = cs(8); const b = K.rod('x', 11, 0, 0, 0, 17, 6), m = new T.Matrix4().makeRotationZ(135 * PI / 180); b.applyMatrix4(m); b.translate(-109, 172, -14); co.add(M(b), look('bare', 0xb9964e)); }
    // ---------- 8 ball bearing (13), support disc 14, ring lock 12 ----------
    const be = G('bear', EX.bear), bi = G('bear', EX.bear, true);
    rev(be, STL, [[179.6, 43], [179.6, 50], [204.4, 50], [204.4, 43], [198, 43], [195.6, 45], [188.4, 45], [186, 43]], 72); bi.add(turn([[179.6, 22.6], [179.6, 30.5], [186, 30.5], [188.4, 29], [195.6, 29], [198, 30.5], [204.4, 30.5], [204.4, 22.6]], 0, 360, 60), STL);
    const bb = K.group('bear', EX.bear); bb.mv = (o, s, a) => K.about(o, 'y', -a * 0.38, 0, 0, 0); for (let i = 0; i < 8; i++) { const [c, s] = cs(i * 45 + 10); bb.add(M(K.blob(37 * c, 192, 37 * s, 8.4, 8.4, 8.4, 16)), INOX); } bb.add(turn([[186.5, 35.5], [186.5, 38.5], [188, 38.5], [188, 35.5]], 0, 360, 40), look('bare', 0xb98a45));
    const bs = G('bear', EX.bear, true); bs.add(turn([[177, 22.6], [177, 26.5], [179.2, 26.5], [179.2, 22.6]], 0, 360, 40), ZINC);
    bi.add(turn([[172.2, 18.6], [172.2, 20.8], [173, 21], [173, 18.6]], 0, 360, 40), ZINC);
    sr.add(turn([[156, 17.9], [156, 25.5], [159.4, 25.5], [165, 21.4], [165, 17.9]], 0, 360, 48), RUB); // water deflector 11
    // ---------- 9 bearing cover ----------
    const bc = G('bcov', EX.bcov); rev(bc, COV, [[180.5, 50.4], [180.5, 93.8], [198.4, 93.8], [199.4, 92], [199.4, 62], [203, 60.5], [209.5, 60], [211, 58], [211, 26.4], [206, 26.4], [206, 40], [204.8, 50.4]], 80);
    for (let i = 0; i < 4; i++) { const [c, s] = cs(i * 90 + 45); allen(bc, 75 * c, 199.2, 75 * s, 8.5, 8, back(s)); }
    // ---------- 10 coupling: pump part 70, spacer 72, discs 74, motor part 71 ----------
    const cp = G('cpl', EX.cpl, true), HI = 42; // the drawing shows a shorter bracket: 42 mm added to reach the maker's height H = 743
    cp.add(turn([[213, 15.4], [213, 33], [214, 34], [246, 34], [248, 36], [248, 59.5], [249, 60.5], [263.6, 60.5], [263.6, 15.4]], 0, 360, 60), STL);
    cp.add(turn([[264, 0], [264, 34], [264, 60.5], [275, 60.5], [276, 59.5], [276, 40], [279, 37.5], [364 + HI, 37.5], [367 + HI, 40], [367 + HI, 59.5], [368 + HI, 60.5], [381 + HI, 60.5], [381 + HI, 0]], 0, 360, 60), STL);
    for (let i = 0; i < 4; i++) cp.add(turn([[382.4 + HI + i * 1.35, 29], [382.4 + HI + i * 1.35, 61], [383.3 + HI + i * 1.35, 61], [383.3 + HI + i * 1.35, 29]], 0, 360, 60), INOX);
    cp.add(turn([[389 + HI, 27.2], [389 + HI, 60.5], [402 + HI, 60.5], [403 + HI, 59.5], [403 + HI, 41], [406 + HI, 39], [476 + HI, 39], [477.5 + HI, 37.5], [477.5 + HI, 27.2]], 0, 360, 60), STL);
    for (let i = 0; i < 4; i++) { const a = 45 + 90 * i, [c, s] = cs(a), x = 50.5 * c, z = 50.5 * s; allen(cp, x, 275.4, z, 7, 9); hex(cp, x, 248, z, 8, 7, -1);
      if (i % 2) { allen(cp, x, 403 + HI, z, 7, 9); hex(cp, x, 367 + HI, z, 8, 7, -1); } else { cp.add(rod('y', 7, x, 358 + HI, z, 9, 20), ZINC); cp.add(rod('y', 5, x, 403 + HI, z, 1.5, 16), ZINC); }
      [381, 387.6].forEach(y => cp.add(rod('y', 9, x, y + HI, z, 1.5, 20), ZINC)); }
    cp.add(rod('x', 4, 38.2, 440 + HI, 0, 1.5, 6), BLK); cp.add(rod('x', 4, 33.4, 232, 0, 1.2, 6), BLK);
    // ---------- 11 motor bracket ----------
    const br = G('brk', EX.brk), Y1 = 141.7, Y2 = 157.8, Y3 = 527, Y4 = 543;
    const near = (a, c) => Math.abs(((a - c + 540) % 360) - 180), WH = 62, W0 = 202, W1 = 491, WR2 = 88; // half width in degrees, corner radius in mm
    const iv = a => { const w = Math.min(near(a, 90), near(a, 270)), b = Math.abs(((a - 22.5 + 382.5) % 45) - 22.5) * PI / 180 * 186; const L1 = []; let lo = Y2 - 0.5; if (b < 35) { const y = Y2 + 12 + Math.sqrt(35 * 35 - b * b); lo = y; }
      if (w < WH) { const e = (WH - w) * PI / 180 * 186, k = e < WR2 ? WR2 - Math.sqrt(WR2 * WR2 - (WR2 - e) ** 2) : 0; L1.push([lo, W0 + k], [W1 - k, Y3 + 0.5]); } else L1.push([lo, Y3 + 0.5]); return L1; };
    const brs = [90 - WH, 90 + WH, 270 - WH, 270 + WH]; for (let i = 0; i < 8; i++) { const h = 35 / 186 * 180 / PI; brs.push(22.5 + 45 * i - h, 22.5 + 45 * i + h); }
    br.add(shell(180.5, 186.5, iv, 0, 360, 2.5, brs), BRK, 'f'); br.add(shell(180.5, 186.5, iv, 180, 360, 2.5, brs), BRK, 'c');
    [1, -1].forEach(s => br.add(M(K.box(s > 0 ? 180.5 : -186.5, Y2, 0, s > 0 ? 186.5 : -180.5, Y3, 0.25)), REDC, 'c'));
    rev(br, BRK, [[Y1, 147.4], [Y1, 190], [Y1 + 1, 191], [Y2, 191], [Y2, 147.4]], 90); rev(br, BRK, [[Y3, 80], [Y3, 199], [Y3 + 1, 200], [Y4 - 1, 200], [Y4, 199], [Y4, 80]], 90);
    for (let i = 0; i < 8; i++) { const [c, s] = cs(22.5 + 45 * i), z = 165 * s; hex(br, 165 * c, Y2, z, 10, 7, 1, back(z)); }
    // ---------- 12 guards ----------
    const gd = (c0, md, z) => { const g = G('guard', [EX.guard[0], EX.guard[1], EX.guard[2] * z]), w = 66, y0 = 194, y1 = 499, rr = 60, i2 = a => { const e = (w - near(a, c0)) * PI / 180 * 188.5, k = e < rr ? rr - Math.sqrt(Math.max(0, rr * rr - (rr - e) ** 2)) : 0; return [[y0 + k, y1 - k]]; }; g.add(shell(186.9, 188.7, i2, c0 - w + 0.01, c0 + w - 0.01, 2.5), GRD, md);
      [[-58, 270], [58, 270], [-58, 425], [58, 425]].forEach(([d, y]) => { const [c, s] = cs(c0 + d), q = new T.CylinderGeometry(6, 6, 5, 6); q.rotateX(PI / 2); q.rotateY((90 - c0 - d) * PI / 180); q.translate(191 * c, y, 191 * s); g.add(M(q), ZINC, md); });
      const B = 24 * PI / 180, bar = K.label('pb' + z, 0.6, 0.22, (k, W, Hh) => { k.fillStyle = '#c9ced2'; k.fillRect(0, 0, W, Hh); k.strokeStyle = '#4a5258'; k.lineWidth = 6; k.strokeRect(12, 12, W - 24, Hh - 24); k.fillStyle = '#8b949b'; k.fillRect(W * 0.2, Hh * 0.36, W * 0.6, Hh * 0.28); }), q = new T.CylinderGeometry(189.4, 189.4, 62, 16, 1, true, (90 - c0) * PI / 180 - B, 2 * B); q.translate(0, 372, 0); q.userData.uv = [1, 1]; g.add(M(q), bar, md); return g; };
    gd(90, 'f', 1); gd(270, undefined, -1);
    // ---------- 13 flushing pipe and gauges ----------
    const fp = G('pipe', EX.pipe); fp.add(tube([[-294, 88, 0], [-294, 104, 0], [-284, 124, -2], [-215, 184, -10], [-186, 197, -12], [-150, 196, -14], [-120, 183, -14]], 5, 50, 12), CUP); fp.add(rod('y', 8.5, -294, 74, 0, 5, 6), look('bare', 0xb9964e)); fp.add(rod('y', 9, -294, 80, 0, 11, 6), look('bare', 0xb9964e));
    const ga = G('gauge', [-0.5, 0.4, 0]), gb = G('gauge', [0.45, 0.4, 0]);
    const gauge = (g, x, y, id, val) => { const bz = look('bare', 0xb9964e); g.add(rod('y', 8, x, y, 0, 5, 6), bz); g.add(rod('y', 5.5, x, y + 4, 0, 40, 18), INOX); g.add(rod('y', 9.5, x, y + 42, 0, 18, 6), bz); g.add(rod('y', 8, x, y + 60, 0, 12, 20), bz); g.add(rod('z', 5, x, y + 66, 6, 14, 16), bz); g.add(rbox(x - 4, y + 38, 18, x + 4, y + 70, 21.5, 1), look('paint', 0xd9b416)); g.add(rod('y', 6, x, y + 72, 0, 14, 6), bz);
      const cy = y + 112; g.add(K.put(M(K.turn([[-12, 0], [-12, 30], [-9, 32], [12, 32], [13, 31], [13, 28.6], [9.5, 28.6], [9.5, 0]], 0, 360, 48)), 'z', x * U, cy * U, 0), BLK);
      const q = new T.PlaneGeometry(2, 2, 14, 14), qp = q.attributes.position, qu = q.attributes.uv; for (let i = 0; i < qp.count; i++) { const a = qp.getX(i), b = qp.getY(i), c = a * Math.sqrt(1 - b * b / 2), d = b * Math.sqrt(1 - a * a / 2); qp.setXY(i, c * 28.5, d * 28.5); qu.setXY(i, c / 2 + 0.5, d / 2 + 0.5); } q.translate(x, cy, 9.9); q.userData.uv = [1, 1]; g.add(M(q), K.label(id, 0.26, 0.26, (k, W, Hh) => { k.fillStyle = '#f6f7f5'; k.fillRect(0, 0, W, Hh); k.translate(W / 2, Hh / 2); k.strokeStyle = '#1f2937'; for (let i = 0; i <= 30; i++) { const a = (225 - i * 9) * PI / 180, R = W * 0.42, r = R - (i % 5 ? 7 : 14); k.lineWidth = i % 5 ? 1.5 : 3; k.beginPath(); k.moveTo(R * Math.cos(a), -R * Math.sin(a)); k.lineTo(r * Math.cos(a), -r * Math.sin(a)); k.stroke(); } k.fillStyle = '#1f2937'; k.font = `600 ${W * 0.1}px Arial`; k.textAlign = 'center'; k.fillText('bar', 0, W * 0.24); }));
      const n = K.group('gauge', [g === ga ? -0.5 : 0.45, 0.4, 0]); n.mv = (o, s) => K.about(o, 'z', -(s.p || 0) * val * PI / 180, x * U, cy * U, 0); const nd = K.box(-1.1, -5, 10.4, 1.1, 22, 11.2); nd.rotateZ(135 * PI / 180); nd.translate(x, cy, 0); n.add(M(nd), BLK); g.add(rod('z', 3, x, cy, 10, 1.8, 16), BLK); };
    gauge(ga, -311, 71, 'dial1', 14); gauge(gb, 297, 75, 'dial2', 120);
    // ---------- 14 motor (frame 200 with flange 400 mm, standing on the bracket) ----------
    const mo = G('motor', EX.motor), mr = G('motor', EX.motor, true), B0 = 543;
    rev(mo, MOT, [[B0, 126], [B0, 199], [B0 + 1, 200], [B0 + 17, 200], [B0 + 18, 199], [B0 + 18, 160], [B0 + 22, 157], [B0 + 46, 157], [B0 + 48, 171], [B0 + 62, 171], [B0 + 62, 150], [B0 + 50, 146], [B0 + 34, 120], [B0 + 34, 60], [B0 + 6, 60], [B0 + 6, 30], [B0 + 1, 30], [B0 + 1, 126]], 90);
    for (let i = 0; i < 4; i++) { const [c, s] = cs(45 + 90 * i); hex(mo, 175 * c, B0 + 18, 175 * s, 14, 11, 1, back(s)); }
    const F0 = B0 + 62, F1 = 1062; rev(mo, MOT, [[F0, 147], [F0, 157], [F1, 157], [F1, 147]], 90);
    for (let i = 0; i < 44; i++) { const a = i * 360 / 44 + 4, [c, s] = cs(a); if (Math.abs(((a + 180) % 360) - 180) < 27) continue; const g = K.rbox(155, F0 + 6, -2, 181 - (i % 2), F1 - 4, 2, 0.8); g.rotateY(-a * PI / 180); mo.add(M(g), MOT, s > 0.03 ? 'f' : undefined); }
    rev(mo, MOT, [[F1 - 14, 158], [F1 - 14, 178], [F1, 178], [F1, 60], [F1 + 8, 60], [F1 + 8, 30], [F1 - 22, 30], [F1 - 22, 52], [F1 - 12, 60], [F1 - 12, 146], [F1 - 6, 158]], 90); // upper end shield
    rev(mo, look('paint', 0x262b30), [[F1 - 22, 183], [F1 - 22, 185], [1140, 185], [1170, 150], [1170, 146], [1167, 146], [1167, 149], [1138.5, 183]], 90); // fan cover with grille
    for (let r = 22; r < 146; r += 11) mo.add(up(K.ring(1168.5, r, 1.6, 48)), look('paint', 0x262b30), 'f'); for (let i = 0; i < 4; i++) { const g = K.rbox(-147, 1165, -3, 147, 1167.5, 3, 0.8); g.rotateY(i * PI / 4); mo.add(M(g), look('paint', 0x262b30), 'f'); }
    // inside: core, winding, rotor, fan, bearings
    rev(mo, LAM, [[690, 95], [690, 146.6], [924, 146.6], [924, 95]], 80); [[652, 690], [924, 964]].forEach(([a, b]) => rev(mo, WIND, K.round([[a, 104, 9], [a, 138, 9], [b, 138, 3], [b, 104, 3]], 3), 72));
    [[B0 + 7, 27], [F1 - 21, 27]].forEach(([y, r]) => { rev(mo, STL, [[y, 46], [y, 59], [y + 27, 59], [y + 27, 46]], 60); mr.add(turn([[y, r + 0.6], [y, 38], [y + 27, 38], [y + 27, r + 0.6]], 0, 360, 48), STL); for (let i = 0; i < 9; i++) { const [c, s] = cs(i * 40); mr.add(M(K.blob(42 * c, y + 13.5, 42 * s, 9.5, 9.5, 9.5, 12)), INOX); } });
    mr.add(turn([[690, 30], [690, 93.6], [924, 93.6], [924, 30]], 0, 360, 80), LAM); [[672, 690], [924, 942]].forEach(([a, b]) => mr.add(turn([[a, 64], [a, 92.6], [b, 92.6], [b, 64]], 0, 360, 72), ALU));
    mr.add(turn([[435, 0], [435, 25], [437, 27], [585, 27], [586, 33], [1034, 33], [1036, 27], [1104, 27], [1134, 22], [1134, 0]], 0, 360, 48), STL);
    mr.add(turn([[1086, 27.2], [1086, 60], [1090, 60], [1090, 142], [1093, 142], [1093, 44], [1120, 40], [1120, 27.2]], 0, 360, 60), look('plastic', 0x3a4046)); for (let i = 0; i < 9; i++) { const g = K.fin([[1093, 45], [1130, 52], [1130, 138], [1093, 140]], 4, 0.8); mr.add(up(K.at(g, i * 40)), look('plastic', 0x3a4046)); }
    // terminal box on the delivery side, eye bolt
    const tb = K.rbox(150, 740, -70, 196, 910, 70, 6); mo.add(M(tb), MOT); mo.add(rbox(196, 736, -74, 252, 914, 74, 8), MOT); mo.add(rbox(252, 738, -72, 258, 912, 72, 2), MOT); cor.forEach(([a, b]) => mo.add(rod('x', 5, 258, 825 + 78 * a, 62 * b, 4, 12), ZINC)); [-30, 24].forEach(z => { mo.add(rod('y', 17, 224, 720, z, 17, 6), look('bare', 0xb9964e)); mo.add(rod('y', 14, 224, 708, z, 13, 20), look('bare', 0xb9964e)); }); mo.add(tube([[224, 712, -30], [226, 660, -30], [238, 590, -32], [262, 530, -40], [330, 480, -60]], 10, 40, 14), look('rubber', 0x24272a)); mo.add(rod('y', 8, 224, 704, 24, 5, 16), BLK);
    [[-1, 'a']].forEach(() => { const g = new T.TorusGeometry(19, 6, 10, 26); g.translate(-128, 1036, -128); mo.add(M(g), ZINC); mo.add(rod('y', 9, -128, 1006, -128, 14, 16), ZINC); });
    { const l = K.label('np', 0.4, 0.22, (g, w, h) => { g.fillStyle = '#d5d9db'; g.fillRect(0, 0, w, h); g.fillStyle = '#23282c'; g.font = `600 ${h * 0.13}px Arial`; g.textBaseline = 'middle'; [['3~ Mot.', 0], ['V', 1], ['A', 2], ['kW', 3], ['rpm', 4], ['cos φ', 5]].forEach(([t, i]) => { const x = (i % 2) * w * 0.5 + w * 0.06, y = h * (0.2 + 0.28 * (i >> 1)); g.fillText(t, x, y); g.strokeStyle = '#6a7278'; g.lineWidth = 2; g.strokeRect(x + w * 0.18, y - h * 0.09, w * 0.22, h * 0.18); }); }); mo.add(rbox(-55, 795, 180, 55, 860, 183, 0.8), ZINC, 'f'); mo.add(K.plate(l, 0, 827.5 * U, 183.4 * U), l, 'f'); }
    // arrow for the direction of rotation on the bracket: seen from the front, the near side moves to the left
    { const l = K.label('arr', 0.56, 0.16, (g, w, h) => { g.fillStyle = '#f4f5f4'; g.fillRect(0, 0, w, h); g.fillStyle = '#b91c1c'; g.beginPath(); g.moveTo(w * 0.08, h / 2); g.lineTo(w * 0.3, h * 0.14); g.lineTo(w * 0.3, h * 0.36); g.lineTo(w * 0.92, h * 0.36); g.lineTo(w * 0.92, h * 0.64); g.lineTo(w * 0.3, h * 0.64); g.lineTo(w * 0.3, h * 0.86); g.fill(); }), q = new T.CylinderGeometry(187.2, 187.2, 26, 14, 1, true, -0.2, 0.4); q.translate(0, 512, 0); q.userData.uv = [1, 1]; br.add(M(q), l, 'f'); }

    // ---------- bolts of the base plate ----------
    cor.forEach(([a, b]) => hex(ba, 108 * a, -196, 108 * b, 14, 11, -1)); // seen from below

    // ---------- leads ----------
    const lead = (id, p, c, r, o = {}) => K.lead(id, P(p), c, Object.assign({ r: r * U }, o)), SU = 0x2563eb, DE = 0x14b8a6, YE = 0xeab308, GR = 0x22c55e, OR = 0xf97316;
    lead('in', [[-430, 0, 6], [-340, 0, 6], [-240, -6, 6], [-150, -34, 8], [-80, -52, 8], [-48, -42, 4], [-42, -14, 4], [-44, 14, 6]], SU, 7, { run: 1 });
    lead('in', [[-430, -34, -10], [-340, -34, -10], [-240, -40, -12], [-130, -66, -20], [-40, -80, -40], [30, -72, -44], [62, -44, -24], [48, -14, -10], [44, 14, -8]], SU, 7, { run: 1 });
    lead('fill', [[-430, 0, 6], [-340, 0, 6], [-240, -6, 6], [-150, -34, 8], [-80, -52, 8], [-48, -42, 4], [-42, -14, 4], [-44, 14, 6]], SU, 7);
    [0, 1, 2].forEach(i => { const q = []; for (let k = 0; k <= 12; k++) { const t = k / 12, r = 46 + (182 - 46) * t, a = (185 + i * 60 + 150 * Math.pow(t, 0.8)) * PI / 180, y = t < 0.4 ? 20 + 50 * t / 0.4 : 70; q.push([r * Math.cos(a), y, r * Math.sin(a)]); } lead('wheel', q, DE, 5, { run: 1 }); });
    { const q = []; for (let k = 0; k <= 20; k++) { const t = k / 20, a = (195 + 95 * t) * PI / 180, r = 168 + 12 * t; q.push([r * Math.cos(a), 62, r * Math.sin(a)]); } q.push([125, 54, -138], [195, 40, -76], [255, 20, -26], [320, 3, 0], [440, 0, 0]); lead('out', q, DE, 8, { run: 1 }); }
    lead('leak', [[-150, 62, 4], [-128, 38, 4], [-108, 32, 4], [-95, 30, 4], [-84, 28, 4], [-76, 0, 4], [-60, -6, 5], [-52, 14, 5]], OR, 2);
    lead('flush', [[-76, 130, 8], [-100, 158, 2], [-118, 182, -8], [-150, 202, -8], [-186, 204, -6], [-218, 190, -4], [-290, 126, 4], [-300, 104, 6], [-300, 70, 6], [-296, 30, 6]], YE, 3.6);
    lead('live', [[330, 492, -58], [262, 542, -38], [240, 600, -30], [226, 670, -28], [224, 760, -28], [200, 825, -20], [150, 825, -8], [120, 880, 2]], GR, 7);
    { const q = []; for (let k = 0; k <= 18; k++) { const a = (-170 - 265 * k / 18) * PI / 180; q.push([88 * Math.cos(-a), 330, 88 * Math.sin(-a)]); } lead('rot', q, 0xf43f5e, 5, { run: 1 }); }
  }
  const MODEL = {
    id: 'pump', title: 'Centrifugal pump', sub: 'After a real DESMI NSL125-265 Compact Spacer, measured from the maker’s drawings. Your own manual governs.', alt: '3D model of a vertical in-line centrifugal pump, cut open: electric motor on top, bracket with coupling and spacer, ball bearing and shaft seal, bronze impeller in the spiral casing, suction flange at the left, delivery flange at the right',
    mm: 250, poster: (window.ETO_P3D || {}).pump, parts: PARTS, soloCut: ['case', 'imp', 'ring', 'seal', 'cover', 'bear', 'bcov', 'brk', 'motor'], build, flat: true, motion: { start: { go: 0, p: 0 }, speed: { go: [0.5, 0.35], p: [0.45, 0.4] }, turn: s => s.go, run: () => ({ go: 1, p: 1 }) },
    views: { quick: [['Front', [0, 0.03, 1]], ['Back', [0, 0.12, -1]], ['Suction side', [-1, 0.08, 0.05]], ['Delivery side', [1, 0.08, 0.05]], ['Top', [0, 1, 0.02]], ['Below', [-0.35, -0.8, 0.8]]], home: [-0.5, 0.3, 1], ex: [-0.25, 0.12, 1], part: [-0.55, 0.4, 1], parts: { imp: [-0.4, 0.55, 1], motor: [-0.4, 0.2, 1], brk: [-0.4, 0.25, 1], cpl: [-0.4, 0.25, 1], shaft: [-0.4, 0.2, 1], base: [-0.5, 0.6, 1], gauge: [-0.2, 0.1, 1] } },
    idle: 'Suction at the left, delivery at the right, motor on top. Use <b>Run</b> to see how the water goes through the pump. Tap a part to open it.',
    runText: 'Slowed down so you can follow it. <b>Blue:</b> water from the suction side. <b>Blue-green:</b> water with pressure. Compare the two gauges.',
    pathTitle: 'How it works, step by step',
    path: [
      { t: 'Full of water first', d: 'The pump cannot draw in air. Before the start, casing and suction pipe (blue) must be full, the suction valve open and the delivery valve closed or open only a little.', on: ['case', 'gauge'], leads: ['fill'], view: [-0.5, 0.25, 1], zoom: ['case', 'cover', 'gauge'], st: { go: 0, p: 0 } },
      { t: 'The motor turns the shaft', d: 'Green: current to the motor. Coupling and spacer take the torque down to the pump shaft. Seen from the motor it turns clockwise, as the red arrow shows. On two swapped phases it turns the wrong way and gives too little water.', on: ['motor', 'cpl', 'shaft', 'imp'], leads: ['live', 'rot'], view: [-0.45, 0.3, 1], st: { go: 1, p: 0 } },
      { t: 'Water into the impeller', d: 'The water (blue) flows under the impeller and goes up into its middle. Here the pressure is lowest. When it falls too low, the water boils in small bubbles that break down again and damage the metal: this is cavitation, you hear it as noise.', on: ['case', 'imp'], leads: ['in'], view: [-0.35, 0.12, 1], zoom: ['case', 'cover', 'gauge'], st: { go: 0.6, p: 1 } },
      { t: 'The impeller throws it out', d: 'The curved blades push the water round and out (blue-green). It leaves the rim with high speed and more pressure. More speed or a larger impeller gives more pressure.', on: ['imp'], leads: ['in', 'wheel'], view: [-0.3, 0.75, 1], zoom: ['case', 'cover'], st: { go: 0.45, p: 1 } },
      { t: 'The casing makes pressure', d: 'The spiral collects the water around the impeller. It gets wider toward the outlet, so the water slows down and its speed becomes pressure. The right gauge now shows more than the left one.', on: ['case', 'gauge'], leads: ['wheel', 'out'], view: [-0.2, 0.35, 1], zoom: ['case', 'cover', 'gauge'], st: { go: 0.6, p: 1 } },
      { t: 'The sealing ring', d: 'Behind the rim the pressure is high, at the inlet it is low. Some water always runs back through the gap at the bronze ring (orange). A worn ring lets more water back: the pump gives less, but the motor still works.', on: ['ring', 'imp', 'case'], leads: ['leak'], view: [-0.3, 0.06, 1], zoom: ['ring'], st: { go: 0.4, p: 1 } },
      { t: 'The shaft seal and its pipe', d: 'The turning ring runs on the fixed seat with a very thin film of water. The copper pipe (yellow) leads air and a little water from the seal to the suction side. When it is blocked, the seal runs dry. The rubber deflector above keeps drops away from the bearing.', on: ['seal', 'pipe', 'cover', 'bear'], leads: ['flush'], view: [-0.45, 0.3, 1], zoom: ['cover', 'pipe', 'imp', 'bcov'], st: { go: 0.5, p: 1 } },
      { t: 'Delivery valve closed', d: 'The impeller still turns the same water, but none leaves the pump. Pressure is high, motor load is low, and the water gets hot. The maker allows this for at most 5 minutes and up to 80 °C.', on: ['imp', 'case', 'gauge'], leads: ['wheel'], view: [-0.3, 0.4, 1], zoom: ['case', 'cover', 'gauge'], st: { go: 1, p: 1.12 } }]
  };

  ETO.lend.pump = { model: MODEL }; // the PID tuning simulator uses this pump
  ETO.page({
    title: 'Centrifugal Pump 3D Model', icon: '🧊', accent: '#0891b2',
    subtitle: 'Built after one real pump, the vertical in-line DESMI NSL125-265 Compact Spacer. Turn it, cut it open, disassemble it and run it. See how the water goes through it, and tap any part to see what fails and what to check.',
    refs: ['DESMI NSL manuals'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
