(function () {
  const { heading: H, stepList: L, table: tbl, pageLink: A, sourceList } = ETO.ui;
  const TB = (h, r) => `<div class="v3-tb">${tbl(h, r)}</div>`;
  const SM = '<b>3WL</b>';
  const NOTE = `<p>The model follows one real breaker: <b>Siemens 3WL1, frame size I, 1600 A, three poles, withdrawable, with horizontal rear connections</b>. The outside sizes come from the maker’s dimension drawing, the shapes from the drawings and photos in the operating instructions. The maker gives almost no sizes for the inside, so most of them are estimated from the photos. The storage spring and the wires are simplified. The red faces are not on a real breaker: they show where the housing is cut open. Points marked ${SM} come from the 3WL operating instructions and count for that type only. Everything else is common practice. The manual of your own breaker always governs. This page is not made or checked by Siemens.</p>`;
  const SRC = [
    ['Siemens – SENTRON 3WL circuit breaker, Operating Instructions, order no. 3ZX1812-0WL00-0AN4: outside view and parts list, guide frame, positions, charging and closing, tripping, troubleshooting, dimension drawings, auxiliary releases, maintenance with photos', 'https://assets.new.siemens.com/siemens/assets/api/uuid:b838e7e4-b284-4dce-abd1-d7b92b324ddc/manual-sentron-3wl-en.pdf'],
    ['Siemens – Configuration Manual “3WL1 Air Circuit Breakers”, 04/2018: colour photo, exploded view of the accessories, electronic trip units, frame sizes', 'https://cache.industry.siemens.com/dl/files/108/35681108/att_959423/v1/SENTRON_LV10-PH01_complete_English_04-2018_201808090842560250.pdf'],
    ['three.js – the free 3D library used to draw the model (MIT licence, © three.js authors)', 'https://threejs.org']];
  // part key, name, what it does, what fails, what to check
  const PARTS = [
    ['frame', 'Guide frame', 'Steel frame fixed in the switchboard. The breaker rolls in and out on its rails.', 'Dirty or bent rails, loose earth connection.', 'Rails clean and straight, fixing bolts tight, earth cable firm. The coding must fit the breaker: never force a breaker that does not go in.'],
    ['conn', 'Terminals & disconnecting contacts', 'The busbars and cables are bolted to the terminals at the back. In front of them, spring-loaded fingers grip the bars of the breaker.', 'Loose bolt or weak fingers: hot joint.', `Look for brown or blue colour with the board dead. Check the busbar bolts with a torque wrench and scan the joints under load: ${A('condition.html', 'Thermography & Condition Monitoring')}.`],
    ['shutter', 'Shutter', `Closes the windows to the live contacts when the breaker is racked out. It is open only in the connected position (${SM}).`, 'Bent or blocked plate: live parts stay open to touch.', 'With the breaker out, look that all windows are closed. <b>The contacts behind can still be live.</b> Never push the plates open by hand.'],
    ['housing', 'Housing', 'Moulded walls keep the three poles apart. Steel plates with rollers carry the breaker in the frame.', 'Cracks, soot or dampness: a path for a flashover.', 'Wipe it dry, look for cracks and black tracks. Lift only at the two carrying handles.'],
    ['chutes', 'Arc chutes', 'One on each pole. Steel plates split the arc into short pieces and cool it until it goes out.', 'Burnt plates, broken walls, or a chute left out after work.', `Loosen the screw about 15 mm, push the cover back and lift the chute out. Lay it on its side, never upright on its walls (${SM}). Never put a breaker in service without its chutes.`],
    ['fixed', 'Fixed contacts & arc horns', 'Silver-faced contacts on the upper bars. The copper horn above leads the arc away from the silver into the chute.', 'Worn or burnt silver: hot contact.', `Look at them at every inspection. Small dark marks are normal, deep holes are not. Do not file silver contacts.`],
    ['moving', 'Moving contacts', 'Eight copper fingers in each pole, pressed on by springs. Woven copper braids join them to the lower bar.', 'Wear, weak springs, broken strands in the braids.', `A plastic pin shows the wear. Pull the breaker out, charge and close it by hand, then take the chutes off and look. Pin no longer visible: replace the contact system (${SM}).`],
    ['mech', 'Shaft & storage spring', 'The charged spring closes all three poles at once through one shaft. The same movement prepares the breaker for opening.', 'Dry grease, worn latch, broken spring: slow or no closing.', `<b>The spring can break fingers.</b> Discharge it before you take off any cover: press OFF, disconnect the control wires, press ON, press OFF (${SM}). With the control wires still connected, the motor charges the spring again at once.`],
    ['drive', 'Charging lever & motor', `Charges the spring: nine full strokes by hand, or the motor in at most 12 seconds (${SM}).`, 'Motor or its switch dead: the breaker closes once and then not again.', 'After closing, listen for the motor and look for the yellow spring sign. If the motor fails, charge by hand and find the fault.'],
    ['coils', 'Closing coil & releases', 'Y1 closes the breaker. F1 is the shunt trip and opens it. The place at the right is for a second shunt trip or an undervoltage release.', 'Burnt coil, broken wire, low control voltage.', `Test each one with the breaker in the test position. No supply on the undervoltage release: the breaker cannot close (${SM}).`],
    ['ct', 'Current transformers', 'One around each lower bar. They measure the current and also give the trip unit its power.', 'Loose plug or damaged wire: wrong reading, or no protection.', 'Compare the three currents on the display with a clamp meter. Check the plugs after any work inside.'],
    ['etu', 'Trip unit', 'The electronic protection. It compares the current with the settings and trips the breaker through a small solenoid.', 'Wrong settings after work, wrong rating plug, loose plug at the back.', `Write down all switch positions and compare them with the ship’s settings list. QUERY shows the cause of the last trip (${SM}). How the settings work: ${A('protrelays.html', 'Protection Relays & Coordination')}.`],
    ['panel', 'Front panel', 'Buttons, signs and labels. CONTACTS shows open or closed, SPRING shows charged or not, READY shows OK when the breaker may close.', 'Broken button or stuck sign.', 'The signs must change at every operation. <b>A sign is not a voltage test:</b> always prove dead at the terminals.'],
    ['aux', 'Auxiliary contacts & plugs', 'Plugs X5 to X8 bring the control wires in. Small switches on the shaft tell the switchboard if the breaker is open or closed.', 'Bent pin or loose wire: no remote control, wrong lamp, no synchronising.', 'Plugs fully down, wires firm. Test the open and closed signals in the test position.'],
    ['rack', 'Racking handle', 'Moves the breaker between connected, test and disconnected. The coloured sign beside it shows the position.', 'Handle turned past the stop: damaged drive.', `Open the breaker first. Stop at the stop, never force it. From disconnected to test, the first six turns or so do not move the breaker: this is normal (${SM}). Push the handle fully in, or the breaker cannot close.`]
  ];
  const S = [];
  S.push(['model', '🧊', '3D model', () => ETO.v3d.model(MODEL) +
    `<p>More on breakers, interlocks and the rest of the board: ${A('switchboards.html', 'Main & Emergency Switchboards')}. See it in a complete board: ${A('msb3d.html', 'Main Switchboard 3D Model')}. Settings and curves: ${A('protrelays.html', 'Protection Relays & Coordination')}.</p>` + NOTE]);
  S.push(['parts', '🧩', 'Parts & checks', () =>
    `<p>The same parts as in the 3D model, in one list. <b>Before any check inside:</b> open the breaker, rack it to disconnected, switch off the control and motor supply, discharge the spring, lock and tag. Racking out the breaker makes the breaker dead, <b>not the busbars and cables behind it</b>.</p>` +
    '<div class="v3-parts">' + PARTS.map(([, n, a, b, c], i) => `<section><h4><i>${i + 1}</i>${n}</h4><p>${a}</p><div><p><em>What fails</em>${b}</p><p><em>What to check</em>${c}</p></div></section>`).join('') + '</div>' +
    H('Positions in the guide frame') + `<p>From the ${SM} instructions:</p>` +
    TB(['Position', 'Contacts', 'Shutter'], [['Connected <b>(red)</b>', 'Main and control joined', 'Open'], ['Test <b>(blue)</b>', 'Main apart, control joined', 'Closed'], ['Disconnected <b>(green)</b>', 'Main and control apart', 'Closed'], ['Pulled out, door open <b>(green)</b>', 'Main and control apart', 'Closed']]) +
    H('The breaker will not close') + `<p>READY does not show OK? Go through this list (${SM}):</p>` + L([
      'Spring not charged: charge it by hand and check the motor supply.',
      'Undervoltage release has no supply: measure its control voltage.',
      'Trip not reset: find the cause of the trip first, then press the red pin on the trip unit.',
      'Shunt trip still has voltage, or the closing coil is still fed: take the signal away.',
      'Racking handle not pushed fully in, or the breaker stands between two positions.',
      'OFF button locked, emergency-off pressed, or a mechanical interlock with another breaker is active. These are safety functions: find out why before you release them.',
      'Trip unit missing or not fitted properly.']) +
    `<p>READY shows OK but it does not close from remote: check the voltage at the closing coil, the control plug, and that the breaker is not in the disconnected position.</p>` +
    H('After a trip') + L([
      `Press QUERY on the trip unit and write down the cause. Do it soon: it is kept for at least two days, and only if the trip unit was active for 10 minutes before the trip (${SM}).`,
      'Overload: check the load and the settings. Short circuit or earth fault: inspect the board and the circuit first.',
      'Inspect the contacts and arc chutes for damage.',
      'Press CLEAR, then push the red pin in until it latches.',
      'Charge the spring if there is no motor. READY must show OK before you close.']) +
    H('Inspection') + `<p>${SM} asks for an inspection at least once a year, after switching off a heavy load, after every trip by the trip unit, and after 1,000 operations. Arc chutes and contacts are replaced by their condition, at the latest after 10,000 operations. Bigger sizes reach the limit much earlier: see the table in the manual. The operator may need shorter intervals.</p><p>During the inspection look at the arc chutes and contacts, try the mechanical ON and OFF, test the control circuits and compare the trip unit settings with the list.</p>` + NOTE]);
  S.push(['sources', '🔗', 'Sources', () => sourceList(SRC) + NOTE]);

  // ---------- the model: X = width (seen from the front), Y = height, Z towards the viewer; 1 unit = 100 mm; Z = 0 is the maker's reference line ----------
  const look = (l, c) => ({ look: l, c });
  const STEEL = look('galv', 0xabb3b8), DARKST = look('galv', 0x71787d), ZINC = look('zinc', 0xd2d6da), SHAFT = look('turned', 0xc5cad0), BSTEEL = look('paint', 0x24282d), CASTAL = look('cast', 0xb9bec3),
    HOUSE = look('plastic', 0xc4c8c4), HOUSE2 = look('plastic', 0xb0b5b3), ANTH = look('plastic', 0x3b4046), ANTH2 = look('plastic', 0x30353a), BLACK = look('plastic', 0x17191c), RUBBER = look('rubber', 0x1b1d20), WHITE = look('plastic', 0xe6e7e4), LGREY = look('plastic', 0xbfc4c6),
    CU = look('bare', 0xb4683a), SILVER = look('bare', 0xd6d3cb), TIP = look('turned', 0xe3e1da), BRASS = look('bare', 0xc9a24d), PLATE = look('galv', 0x9ba1a5), SPRING = look('turned', 0x8e969e), WIREB = look('plastic', 0x202327), RED = look('plastic', 0xb3262e), GREEN = look('plastic', 0x12805c), PETROL = look('plastic', 0x2b4350);
  const PX = [-0.9, 0, 0.9], CX = 1.3; // poles; the cut-open view ends at CX (just inside the right housing wall)
  const YU = 2.75, YL = 1.5; // upper and lower main terminals
  const PV = [1.95, -1.5], SH = [2.62, -0.5], A0 = 0.35; // [y, z]: contact pivot, main shaft; opening angle
  const sans = (g, px, t, x, y, c = '#e8ecef', al = 'center', w = 700) => { g.font = `${w} ${px}px Arial, Helvetica, sans-serif`; g.textAlign = al; g.textBaseline = 'middle'; g.fillStyle = c; g.fillText(t, x, y); };
  // turning in the Y–Z plane around a point: angle a > 0 moves the top towards the viewer
  const rot = ([y, z], [cy, cz], a) => [cy + (y - cy) * Math.cos(a) - (z - cz) * Math.sin(a), cz + (y - cy) * Math.sin(a) + (z - cz) * Math.cos(a)];
  const swing = (o, [y, z], a) => { o.rotation.x = a; o.position.y += y - (y * Math.cos(a) - z * Math.sin(a)); o.position.z += z - (y * Math.sin(a) + z * Math.cos(a)); };
  // four-bar linkage of the drive: shaft lever – link – contact carrier
  const PB = [2.5, -1.22], PA = [2.3, -0.66], LL = Math.hypot(PA[0] - PB[0], PA[1] - PB[1]), LR = Math.hypot(PA[0] - SH[0], PA[1] - SH[1]);
  const drive = closed => { const b = rot(PB, PV, A0 * (1 - closed)), dy = SH[0] - b[0], dz = SH[1] - b[1], d = Math.hypot(dy, dz), q = (LL * LL - LR * LR + d * d) / (2 * d), h = Math.sqrt(Math.max(0, LL * LL - q * q)), m = [b[0] + dy * q / d, b[1] + dz * q / d], a = [m[0] - dz * h / d, m[1] + dy * h / d], a2 = [m[0] + dz * h / d, m[1] - dy * h / d], p = a[0] < a2[0] ? a : a2;
    const an = (u, v) => Math.atan2(u[1] - v[1], u[0] - v[0]); return { b, a: p, shaft: an(p, SH) - an(PA, SH), link: an(p, b) - an(PA, PB) }; };

  function build(K) {
    const { T, poly, box, rbox, rod, tube, label, plate, round, slab, blob, ext, sector, rr, ell, soft, sz, sx, hull, screw, nut } = K;
    // mk(x1) makes a piece that reaches to x1: whole, and cut open at CX
    const cutB = (g, mk, x1, c) => { g.add(mk(x1), c, 'f'); const q = mk(CX); q.userData.cutX = CX; g.add(q, c, 'c'); };
    const rk = (o, s) => { o.position.z += s.rack; }; // everything that is racked out with the breaker
    const G = (k, ex, mv, so) => { const g = K.group(k, ex, false, so); g.mv = mv ? (o, s) => { rk(o, s); mv(o, s); } : rk; return g; };

    // 1 guide frame: zinc-plated steel sheet, 320 wide, 460 high
    const fr = K.group('frame', [0, 0, -5.0]);
    const zu = u => 0.45 - u * 3.72, side = round([[-3.27, 0, 0.05], [0.45, 0, 0.1], [0.45, 4.02, 0.12], [0.3, 4.22, 0.1], [-0.28, 4.36, 0.1], [-0.8, 4.36], [-0.84, 4.58, 0.04], [-3.27, 4.58, 0.04]], 4);
    const hol = [[0.87, 4.33, 0.27, 0.25, 0.05], [0.87, 4.02, 0.27, 0.25, 0.05], [0.735, 4.2, 0.24, 0.52, 0.06], [0.63, 4.33, 0.24, 0.22, 0.05], [0.63, 4.05, 0.24, 0.22, 0.05], [0.53, 4.33, 0.24, 0.22, 0.05], [0.53, 4.05, 0.24, 0.22, 0.05], [0.43, 4.16, 0.26, 0.38, 0.06], [0.61, 3.68, 0.34, 0.2, 0.03], [0.25, 3.88, 0.3, 0.2, 0.03], [0.945, 3.45, 0.1, 0.42, 0.03], [0.1, 2.68, 0.42, 0.38, 0.03], [0.67, 2.3, 0.72, 0.42, 0.03], [0.27, 2.12, 0.66, 0.42, 0.03], [0.55, 0.75, 0.3, 0.3, 0.03], [0.71, 0.75, 0.26, 0.3, 0.03], [0.09, 0.8, 0.3, 0.3, 0.03], [0.2, 0.8, 0.16, 0.22, 0.03]].map(([u, y, w, h, r]) => rr(zu(u), y, w, h, r))
      .concat([round([[zu(0.3), 3.15, 0.05], [zu(0.3), 2.95, 0.05], [zu(0.72), 2.95, 0.05], [zu(0.72), 3.25, 0.05]]), ell(zu(0.86), 3.72, 0.1, 0.17), ell(zu(0.125), 3.72, 0.1, 0.17), ell(zu(0.89), 0.32, 0.09, 0.16), hull([[zu(0.22), 3.62, 0.07], [zu(0.27), 3.2, 0.07]], 28), ell(0.2, 0.42, 0.05, 0.12)]);
    const sides = (x, m) => { fr.add(sx(side, hol, x < 0 ? -1.6 : 1.575, 0.025), STEEL, m); const i = x < 0 ? -1 : 1; // inner parts of one side: rail plate with four bolts, guide rail, brackets, bottom fold
      const z0 = zu(0.35); fr.add(sx(hull([[z0, 1.35, 0.16], [z0, 0.75, 0.16]]), [], x < 0 ? -1.625 : 1.6, 0.03, 0.01), STEEL, m); [[-0.05, 1.42], [0.05, 1.2], [-0.05, 1.12], [0.05, 0.9]].forEach(([a, y]) => { const q = x < 0 ? -1.625 : 1.63; if (x > 0) nut(fr, 'x', q, y, z0 + a, 0.04, m); else screw(fr, 'x', q, y, z0 + a, 0.04, -1, m); });
      fr.add(box(Math.min(i * 1.575, i * 1.44), 0.2, -2.95, Math.max(i * 1.575, i * 1.44), 0.225, 0.5), STEEL, m); fr.add(box(Math.min(i * 1.45, i * 1.43), 0.2, -2.95, Math.max(i * 1.45, i * 1.43), 0.42, 0.42), STEEL, m); // guide rail
      fr.add(sx(round([[0.3, 0.1, 0.02], [0.62, 0.1, 0.03], [0.62, 0.72, 0.09], [0.5, 0.72, 0.06], [0.46, 0.45, 0.04], [0.3, 0.42, 0.02]]), [], i * 1.545 - 0.012, 0.025), STEEL, m); };
    sides(-1, 'a'); sides(1, 'f');
    // bottom plate with cut-outs at the front edge
    const bott = x1 => slab([[-1.59, -3.26], [x1, -3.26], [x1, 0.44], [0.95, 0.44], [0.95, 0.36], [0.2, 0.36], [0.12, 0.28], [-0.35, 0.28], [-0.42, 0.36], [-0.95, 0.36], [-0.95, 0.44], [-1.59, 0.44]], 0, 0.025, 0, [ell(-0.7, 0.12, 0.09, 0.05), ell(0.0, 0.0, 0.09, 0.05), ell(0.7, 0.12, 0.09, 0.05), rr(0, -1.3, 0.9, 0.5, 0.1)]);
    cutB(fr, bott, 1.59, STEEL); [-1.05, 1.05].forEach(x => [0, -2.2].forEach(z => nut(fr, 'y', x, 0.025, z, 0.075))); [-0.86, 0.86].forEach(x => nut(fr, 'y', x, 0.025, 0.1, 0.045));
    // back: cross plate with nine cable holes, top cross rails
    cutB(fr, x1 => sz([[-1.575, 0.03], [x1, 0.03], [x1, 0.66], [-1.575, 0.66]], [-0.95, 0, 0.95].flatMap(c => [-0.25, 0, 0.25].map(d => ell(c + d, 0.34, 0.105, 0.105))).filter(q => q[0][0] < x1), -3.27, 0.025), 1.575, STEEL);
    cutB(fr, x1 => sz([[-1.575, 3.58], [x1, 3.58], [x1, 4.56], [-1.575, 4.56]], [-0.9, 0, 0.9].map(c => rr(c, 4.1, 0.6, 0.42, 0.06)), -3.27, 0.025), 1.575, STEEL);
    cutB(fr, x1 => sz([[-1.575, 4.36], [x1, 4.36], [x1, 4.6], [-1.575, 4.6]], [ell(-1.45, 4.48, 0.045, 0.045), ell(-0.4, 4.48, 0.03, 0.03), ell(0.6, 4.48, 0.03, 0.03)], -0.86, 0.025), 1.575, STEEL);
    cutB(fr, x1 => box(-1.575, 4.335, -0.86, x1, 4.36, -0.28), 1.575, STEEL);
    [-1.2, -0.6, 0, 0.6].forEach(x => fr.add(box(x - 0.09, 4.36, -0.8, x + 0.09, 4.43, -0.785), STEEL));
    // earthing terminal (hole Ø14) and its cable
    [[-1, 'a'], [1, 'f']].forEach(([i, m]) => fr.add(sx(round([[-3.2, 0.12, 0.05], [-3.69, 0.12, 0.09], [-3.69, 0.52, 0.09], [-3.2, 0.52, 0.05]]), [ell(-3.54, 0.31, 0.07, 0.07)], i < 0 ? -1.6 : 1.575, 0.025), STEEL, m));
    { const x = -1.6, y = 0.31, z = -3.54; fr.add(rod('x', 0.12, x - 0.012, y, z, 0.012, 24), ZINC); nut(fr, 'x', x + 0.025, y, z, 0.09); fr.add(rod('x', 0.09, x - 0.09, y, z, 0.06, 6), ZINC); fr.add(sx(hull([[z, y, 0.12], [z - 0.24, y - 0.06, 0.05]]), [], x - 0.032, 0.02), CU);
      const p = [[x - 0.03, y - 0.05, z - 0.2], [x - 0.04, y - 0.1, z - 0.4], [x - 0.02, -0.0 + 0.09, z - 0.62], [x + 0.2, 0.06, z - 0.9]]; fr.add(tube(p, 0.055, 24, 12), look('plastic', 0x2f9e44)); fr.add(tube(p.map(([a, b, c]) => [a - 0.03, b + 0.028, c]), 0.03, 24, 8), look('plastic', 0xf2c811)); }
    // type label (empty fields) on the inside of the left wall
    const ftl = label('frt', 0.42, 0.5, (g, w, h) => { g.fillStyle = '#e4e6e8'; g.fillRect(0, 0, w, h); g.strokeStyle = '#6b7280'; g.lineWidth = 4; g.strokeRect(6, 6, w - 12, h - 12); ['Type', 'Ser. no.', 'Ue', 'In', 'Date'].forEach((t, i) => { sans(g, 34, t, 26, 56 + i * 84, '#1f2937', 'left'); g.fillStyle = '#9aa3ad'; g.fillRect(180, 72 + i * 84, w - 214, 3); }); });
    fr.add(plate(ftl, -1.572, 2.7, -0.4, 'x'), ftl);

    // 2 terminals and disconnecting contacts: insulating plate, support with six chambers, terminals 55 x 15 mm, finger contacts
    const cn = K.group('conn', [0, 0, -1.5]); const INS = look('plastic', 0x4a4038);
    cn.add(sz([[-1.3, 0.69], [1.3, 0.69], [1.3, 3.56], [-1.3, 3.56]], PX.flatMap(x => [YU, YL].map(y => rr(x, y, 0.6, 0.2, 0.02))), -3.39, 0.12, 0.012), INS);
    [-1.27, -0.45, 0.45, 1.27].forEach(x => { cn.add(box(x - 0.03, 0.72, -3.43, x + 0.03, 3.53, -3.385), INS); }); cn.add(box(-1.28, 2.1, -3.42, 1.28, 2.16, -3.385), INS); // grooves for phase barriers
    cn.add(sz(rr(0, 2.12, 2.7, 2.8, 0.03), PX.flatMap(x => [YU, YL].map(y => rr(x, y, 0.62, 0.3, 0.02))), -3.27, 0.12, 0.01), ANTH2);
    [-1.33, -0.48, -0.42, 0.42, 0.48, 1.29].forEach(x => cn.add(box(x - 0.02, 0.78, -3.2, x + 0.02, 3.46, -2.72), ANTH2, x > 1 ? 'f' : 'a')); [0.8, 2.08, 2.16, 3.42].forEach(y => cn.add(box(-1.33, y - 0.02, -3.2, 1.3, y + 0.02, -2.74), ANTH2));
    PX.forEach(x => [YU, YL].forEach(y => {
      cn.add(slab(rr(x, -3.36, 0.55, 0.93, 0.02), y - 0.075, 0.15, 0.008, [ell(x, -3.675, 0.0675, 0.0675)]), SILVER); [-0.33, 0.33].forEach(d => screw(cn, 'z', x + d * 0.99, y, -3.4, 0.045, -1)); // fixing screws of the terminal
      const F = [[-3.13, 0.075], [-3.1, 0.1], [-2.98, 0.1], [-2.93, 0.085], [-2.84, 0.085], [-2.79, 0.075], [-2.74, 0.105], [-2.71, 0.12], [-2.7, 0.15], [-2.76, 0.165], [-2.9, 0.185], [-3.05, 0.185], [-3.13, 0.16]];
      for (let i = 0; i < 9; i++) { const a = x - 0.272 + i * 0.068; [1, -1].forEach(s => cn.add(sx(F.map(([z, r]) => [z, y + s * r]), [], a - 0.026, 0.052, 0.005), SILVER)); }
      [1, -1].forEach(s => [-2.98, -2.86].forEach(z => cn.add(rod('x', 0.022, x - 0.31, y + s * 0.205, z, 0.62, 10), SPRING))); // springs that press the fingers together
      [-0.32, 0.32].forEach(d => cn.add(box(x + d - 0.012, y - 0.24, -3.14, x + d + 0.012, y + 0.24, -2.76), BSTEEL, x > 0.5 && d > 0 ? 'f' : 'a')); }));

    // 3 shutter: fixed plate with six windows, two moving plates behind it
    const sf = K.group('shutter', [0, 0, -0.7]);
    cutB(sf, x1 => sz([[-1.5, 0.72], [x1, 0.72], [x1, 3.5], [-1.5, 3.5]], PX.flatMap(x => [YU, YL].map(y => rr(x, y, 0.72, 0.34, 0.02))).concat([[-0.45, 0], [0.45, 0]].map(([x]) => rr(x, 2.12, 0.09, 0.42, 0.01)), [-1.1, -0.65, -0.25, 0.25, 0.65, 1.1].map(x => ell(x, 2.12, 0.022, 0.022))), -2.63, 0.03, 0.004), 1.5, LGREY);
    [[-1.5, -1.42, 'a'], [1.42, 1.5, 'f']].forEach(([a, b, m]) => { sf.add(rbox(a, 0.74, -2.72, b, 3.48, -2.63, 0.01), HOUSE2, m); [3.2, 2.1, 0.95].forEach(y => sf.add(rbox(Math.min(a, b) - (a < 0 ? 0.06 : 0), y - 0.12, -2.72, b + (a > 0 ? 0.06 : 0), y + 0.12, -2.56, 0.012), HOUSE2, m)); });
    const mvS = K.group('shutter', [0, 0, -0.7]); mvS.mv = (o, s) => { const f = Math.min(1, Math.max(0, s.rack / 0.3)); o.position.y -= 0.4 * (1 - f); }; // open: pushed down below the windows
    [YU, YL].forEach(y => cutB(mvS, x1 => box(-1.4, y - 0.19, -2.665, x1, y + 0.19, -2.64), 1.4, look('plastic', 0x8d959b))); [-0.45, 0.45].forEach(x => { mvS.add(box(x - 0.03, YL - 0.1, -2.68, x + 0.03, YU + 0.1, -2.66), DARKST); mvS.add(rod('z', 0.035, x, 2.12, -2.66, 0.1, 16), ZINC); });

    // 4 moulded housing: rear wall, front housing, walls between the poles, carrying handles, steel side plates with rollers
    const hs = G('housing', [0, 0, 0.4]);
    const bars = PX.flatMap(x => [rr(x, YU, 0.58, 0.18, 0.01), rr(x, YL, 0.58, 0.18, 0.01)]);
    cutB(hs, x1 => sz([[-1.45, 0.98], [x1, 0.98], [x1, 4.22], [-1.45, 4.22]], bars, -2.46, 0.1), 1.45, HOUSE);
    // ribs on the back of the rear wall
    [-1.42, -0.48, -0.42, 0.42, 0.48].forEach(x => hs.add(box(x - 0.025, 1.0, -2.54, x + 0.025, 4.18, -2.45), HOUSE)); [1.42].forEach(x => hs.add(box(x - 0.025, 1.0, -2.54, x + 0.025, 4.18, -2.45), HOUSE, 'f'));
    [2.1, 3.05, 4.15].forEach(y => cutB(hs, x1 => box(-1.44, y - 0.025, -2.54, x1, y + 0.025, -2.45), 1.44, HOUSE)); PX.forEach(x => { [-0.33, 0.33].forEach(d => { hs.add(rod('z', 0.085, x + d * 0.75, 3.95, -2.55, 0.1, 24), HOUSE2); screw(hs, 'z', x + d * 0.75, 3.95, -2.55, 0.045, -1); }); hs.add(rod('z', 0.11, x, YU - 0.3, -2.55, 0.1, 28), HOUSE); screw(hs, 'z', x, YU - 0.3, -2.55, 0.055, -1); });
    // walls: outline in the side view
    const wall = round([[-2.44, 0.98], [-1.0, 0.98], [-0.95, 0.3], [-0.42, 0.3], [-0.42, 4.05, 0.04], [-0.5, 4.2], [-2.44, 4.22]]), inner = [[-2.44, 0.98], [-0.9, 0.98], [-0.9, 4.2], [-2.44, 4.2]];
    hs.add(sx(wall, [ell(-1.1, 2.62, 0.13, 0.13)], -1.45, 0.1, 0.012), HOUSE); hs.add(sx(wall, [ell(-1.1, 2.62, 0.13, 0.13)], 1.35, 0.1, 0.012), HOUSE, 'f');
    [-0.45, 0.45].forEach(x => { hs.add(sx(inner, [], x - 0.045, 0.09), HOUSE); hs.add(sx([[-0.9, 0.3], [-0.45, 0.3], [-0.45, 0.85], [-0.9, 0.85]], [], x - 0.03, 0.06), HOUSE); });
    // front wall with openings for the links, ribs on its front, shelves, floors, ceiling of the transformer room
    cutB(hs, x1 => sz([[-1.45, 0.3], [x1, 0.3], [x1, 4.2], [-1.45, 4.2]], PX.flatMap(x => [rr(x, 2.4, 0.34, 0.5, 0.03), rr(x, 2.84, 0.07, 0.2, 0.02)]), -0.98, 0.09), 1.45, HOUSE);
    [3.05, 3.4, 3.75].forEach(y => cutB(hs, x1 => box(-1.4, y - 0.02, -0.9, x1, y + 0.02, -0.66), 1.4, HOUSE)); [-1.1, -0.7, -0.45, -0.15, 0.2, 0.45, 0.75, 1.1].forEach(x => hs.add(box(x - 0.018, 3.05, -0.9, x + 0.018, 4.18, -0.68), HOUSE));
    [[0.3, -0.93, -0.42], [0.86, -0.93, -0.5], [0.98, -2.44, -0.95]].forEach(([y, a, b]) => cutB(hs, x1 => box(-1.44, y, a, x1, y + 0.055, b), 1.44, HOUSE));
    cutB(hs, x1 => box(-1.44, 1.98, -2.44, x1, 2.03, -1.78), 1.44, HOUSE); cutB(hs, x1 => slab([[-1.45, -0.98], [x1, -0.98], [x1, -0.42], [-1.45, -0.42]], 4.13, 0.07, 0.008), 1.45, HOUSE);
    PX.forEach(x => [-0.3, 0.3].forEach(d => { hs.add(box(x + d * 1.24 - 0.02, 3.0, -2.36, x + d * 1.24 + 0.02, 3.12, -1.0), HOUSE, x > 0.5 && d > 0 ? 'f' : 'a'); })); // seats of the arc chutes
    // ledge in front of the open contacts: cut-out 64 mm wide and 3 mm deep, recess for the wear pin, four ribs on top (maker's photo of size I)
    const ledge = (x, a, b) => slab([[a, -0.985], [b, -0.985], [b, -1.17], [x + 0.32, -1.17], [x + 0.32, -1.14], [x + 0.055, -1.14], [x + 0.055, -1.05], [x - 0.055, -1.05], [x - 0.055, -1.14], [x - 0.32, -1.14], [x - 0.32, -1.17], [a, -1.17]], 3.04, 0.06);
    hs.add(ledge(-0.9, -1.35, -0.495), HOUSE); hs.add(ledge(0, -0.405, 0.405), HOUSE); cutB(hs, x1 => ledge(0.9, 0.495, x1), 1.35, HOUSE);
    PX.forEach(x => [-0.25, -0.083, 0.083, 0.25].forEach(d => hs.add(sx([[-0.985, 3.09], [-1.16, 3.09], [-1.12, 3.27], [-0.985, 3.31]], [], x + d - 0.018, 0.036, 0.004), HOUSE)));
    // carrying handle, ledge and stops on each side
    [[-1, 'a'], [1, 'f']].forEach(([i, m]) => { const q = (p, z, t, b) => sz(p.map(([x, y]) => [i * x, y]), [], z, t, b);
      hs.add(q(round([[1.43, 4.24, 0.02], [1.54, 4.24, 0.05], [1.56, 3.66, 0.02], [1.52, 3.64, 0.02], [1.5, 4.02, 0.03], [1.43, 4.06]]), -2.48, 1.5, 0.012), HOUSE, m); hs.add(q(round([[1.43, 3.5], [1.54, 3.46, 0.05], [1.55, 3.12, 0.04], [1.43, 3.04]]), -2.4, 1.35, 0.012), HOUSE, m);
      hs.add(sx(round([[-0.95, 2.1], [-0.95, 2.62], [-0.86, 2.95, 0.05], [-0.62, 2.6], [-0.62, 2.1]]), [], i > 0 ? 1.44 : -1.49, 0.05, 0.01), HOUSE, m);
      // dark steel plate with foot, holes, rollers and racking crank
      const x0 = i > 0 ? 1.452 : -1.478, f = i > 0 ? 1.478 : -1.478, out = (g, c, md = m) => hs.add(g, c, md);
      out(sx(round([[-2.42, 0.12], [-0.5, 0.12], [-0.42, 0.3], [-0.42, 1.6, 0.05], [-0.6, 1.72, 0.05], [-0.72, 2.1, 0.05], [-1.2, 2.58, 0.05], [-2.1, 2.58, 0.05], [-2.42, 2.3, 0.05]]), [rr(-1.35, 2.25, 0.42, 0.36, 0.02), rr(-1.42, 1.55, 0.16, 0.52, 0.02), ell(-1.75, 1.12, 0.06, 0.06), ell(-1.62, 1.12, 0.06, 0.06), ell(-1.75, 0.95, 0.06, 0.06), ell(-1.62, 0.95, 0.06, 0.06), rr(-2.1, 1.75, 0.13, 0.24, 0.02), ell(-0.9, 1.85, 0.035, 0.035), ell(-2.2, 0.55, 0.03, 0.03), ell(-1.95, 2.42, 0.03, 0.03)], x0, 0.026), DARKST);
      out(box(Math.min(i * 1.3, f), 0.12, -2.4, Math.max(i * 1.3, f), 0.146, -0.55), DARKST); [-2.2, -0.75].forEach(z => out(rod('y', 0.05, i * 1.38, 0.146, z, 0.004, 18), BLACK));
      [[1.62, -0.62], [1.95, -2.2]].forEach(([y, z]) => { out(rod('x', 0.15, i > 0 ? f : f - 0.02, y, z, 0.02, 32), ZINC); out(rod('x', 0.1, i > 0 ? f : f - 0.075, y, z, 0.075, 32), SHAFT); out(rod('x', 0.05, i > 0 ? f + 0.074 : f - 0.078, y, z, 0.004, 20), BLACK); });
      out(rbox(Math.min(i * 1.45, i * 1.5), 1.05, -0.66, Math.max(i * 1.45, i * 1.5), 1.05 + 0.001 + 0.0, -0.65, 0), DARKST); });
    // dark front plate behind the panel (300 wide) and the option label strip under the panel
    cutB(hs, x1 => sz([[-1.52, 0.42], [x1, 0.42], [x1, 4.12], [-1.52, 4.12]], [[[-1.25, 0.95], [1.25, 0.95], [1.25, 3.9], [-1.25, 3.9]]], 0.26, 0.05), 1.52, ANTH);
    hs.add(box(-1.52, 0.42, -0.42, -1.49, 4.12, 0.3), ANTH); hs.add(box(1.49, 0.42, -0.42, 1.52, 4.12, 0.3), ANTH, 'f'); hs.add(rbox(-1.12, 0.45, 0.3, 1.12, 0.78, 0.5, 0.012), ANTH2);
    const opt = label('opt', 2.1, 0.2, (g, w, h) => { g.fillStyle = '#22272c'; g.fillRect(0, 0, w, h); g.strokeStyle = '#aeb6bd'; g.lineWidth = 2; ['Type', 'Options', 'Z ='].forEach((t, i) => { sans(g, 26, t, 40, 34 + i * 56, '#c6ccd2', 'left', 400); g.fillStyle = '#7b858e'; g.fillRect(150, 44 + i * 56, 480, 2); }); [780, 830, 880].forEach((x, i) => { g.beginPath(); g.moveTo(x, 40); g.lineTo(x, 70); g.lineTo(x - 14, 104); g.moveTo(x, 106); g.lineTo(x, 140); g.stroke(); sans(g, 24, '' + (i * 2 + 1), x, 24, '#c6ccd2', 'center', 400); sans(g, 24, '' + (i * 2 + 2), x, 158, '#c6ccd2', 'center', 400); });
      ['F1', 'F2', 'Y1', 'M'].forEach((t, i) => { const x = 1010 + i * 210; sans(g, 26, t, x, 40, '#c6ccd2', 'left', 400); g.strokeRect(x, 64, 44, 24); g.fillStyle = '#7b858e'; g.fillRect(x + 62, 88, 110, 2); g.fillRect(x + 62, 132, 110, 2); }); });
    hs.add(plate(opt, 0, 0.625, 0.502), opt);

    // 5 arc chutes: moulded box with steel plates, vents on top
    const ac = G('chutes', [0, 1.7, 0.4]);
    PX.forEach((x, n) => { const a = x - 0.395, b = x + 0.395, r = n === 2, c1 = 1.285; const wl = (g, m) => ac.add(g, HOUSE2, m);
      wl(box(a, 3.12, -2.34, a + 0.05, 4.26, -1.02)); wl(box(b - 0.05, 3.12, -2.34, b, 4.26, -1.02), r ? 'f' : 'a');
      const yb = q => { if (!r) { wl(q(b)); return; } wl(q(b), 'f'); const g = q(b - 0.02); g.userData.cutX = b - 0.02; ac.add(g, HOUSE2, 'c'); };
      yb(x1 => box(a, 3.12, -2.36, x1, 4.26, -2.31)); yb(x1 => box(a, 3.33, -1.05, x1, 4.26, -1.0));
      yb(x1 => slab([[a, -2.36], [x1, -2.36], [x1, -1.0], [a, -1.0]], 4.2, 0.13, 0.01, [-0.22, 0, 0.22].map(d => ell(x + d, -2.13, 0.088, 0.066, 28)).concat([0, 1, 2, 3, 4, 5, 6].map(i => rr(x, -1.2 - i * 0.104, 0.34, 0.05, 0.024)), [-0.27, 0.27].map(d => rr(x + d, -1.51, 0.066, 0.76, 0.032)))));
      ac.add(rod('y', 0.084, x, 4.19, -2.13, 0.03, 28), HOUSE2); screw(ac, 'y', x, 4.22, -2.13, 0.046, 1);
      // splitter plates with a V-shaped notch at the bottom
      for (let i = 0; i < 13; i++) { const z = -2.25 + i * 0.093, w = 0.34; ac.add(sz([[x - w, 3.22], [x - 0.2, 3.22], [x - 0.05, 3.62], [x + 0.05, 3.62], [x + 0.2, 3.22], [x + w, 3.22], [x + w, 4.08], [x - w, 4.08]], [], z, 0.022), PLATE); }
      [-0.35, 0.35].forEach(d => [3.3, 4.0].forEach(y => ac.add(box(x + d - 0.012, y - 0.03, -2.28, x + d + 0.012, y + 0.03, -1.1), look('plastic', 0x8a7a5a), r && d > 0 ? 'f' : 'a'))); });

    // 6 fixed contacts: upper bars with silver contact and arc horn
    const fx = G('fixed', [0, 1.9, -1.9]);
    PX.forEach(x => { fx.add(slab(rr(x, -2.37, 0.55, 1.06, 0.015), YU - 0.075, 0.15, 0.008), SILVER);
      fx.add(rbox(x - 0.3, YU - 0.16, -1.9, x + 0.3, YU + 0.1, -1.82, 0.01), CU); fx.add(rbox(x - 0.29, YU - 0.13, -1.825, x + 0.29, YU + 0.08, -1.78, 0.012), TIP);
      // horn: triangle of copper sheet bent backwards, with a slot in the middle and two screws
      const horn = sz(round([[x - 0.29, 0, 0.02], [x + 0.29, 0, 0.02], [x + 0.29, 0.1, 0.02], [x + 0.045, 0.62, 0.04], [x - 0.045, 0.62, 0.04], [x - 0.29, 0.1, 0.02]]), [rr(x, 0.3, 0.035, 0.36, 0.015)], 0, 0.03, 0.005), p = horn.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i), z = p.getZ(i), a = Math.min(1, y / 0.62) * 0.95; p.setY(i, YU + 0.1 + 0.62 * Math.sin(a) / 0.95); p.setZ(i, -1.86 + z - 0.62 * (1 - Math.cos(a)) / 0.95); } horn.computeVertexNormals(); soft(horn); fx.add(horn, CU);
      fx.add(rbox(x - 0.29, YU + 0.07, -2.12, x + 0.29, YU + 0.1, -1.84, 0.006), CU); [-0.19, 0.19].forEach(d => screw(fx, 'y', x + d, YU + 0.1, -2.0, 0.042)); fx.add(rbox(x - 0.05, YU + 0.075, -2.36, x + 0.05, YU + 0.13, -2.2, 0.01), HOUSE); });

    // 7 moving contacts after the maker's photos (size I, new design): eight equal long fingers in a light carrier, black cover plate, woven copper braids to the lower bar, wear pin
    const mc = G('moving', [0, -3.1, 0.9]), mf = G('moving', [0, -3.1, 0.9], (o, s) => swing(o, PV, A0 * (1 - s.closed)));
    const CARR = look('plastic', 0xa9a79b), FLAP = look('plastic', 0x23272d), TIPM = look('turned', 0xaaa49c), BRAID = look('bare', 0xa8623c), CORE = look('bare', 0x6b3d26), FG = [0, 1, 2, 3, 4, 5, 6, 7].map(i => -0.252 + i * 0.072);
    const BP = [[-1.68, YL + 0.085], [-1.56, YL + 0.1], [-1.445, YL + 0.165], [-1.41, YL + 0.275], [-1.455, YL + 0.37], [-1.5, YL + 0.44]];
    // flat braid: strands run around a flattened tube, half of them turn right and half turn left
    const braid = x => { const c = new T.CatmullRomCurve3(BP.map(([z, y]) => new T.Vector3(0, y, z)), false, 'centripetal'), N = 16; [1, -1].forEach(w => [0, 1, 2].forEach(k => { const p = []; for (let i = 0; i <= N; i++) { const q = c.getPointAt(i / N), g = c.getTangentAt(i / N), a = w * i / N * 3.2 * Math.PI + (k + (w > 0 ? 0 : 0.5)) / 3 * 2 * Math.PI, r = 0.016 * Math.sin(a) + w * 0.003; p.push([x + 0.028 * Math.cos(a), q.y + g.z * r, q.z - g.y * r]); } mc.add(tube(p, 0.0088, 20, 4), BRAID); })); mc.add(sx(ribbon(BP, 0.02), [], x - 0.03, 0.06), CORE); };
    const FO = round([[-1.57, 1.88, 0.03], [-1.43, 1.88, 0.03], [-1.43, 2.02, 0.03], [-1.52, 2.5, 0.06], [-1.52, 2.98, 0.04], [-1.57, 3.09, 0.02], [-1.69, 3.11, 0.02], [-1.73, 3.03, 0.03], [-1.72, 2.8, 0.02], [-1.72, 2.6, 0.02]], 3), TO = round([[-1.78, 2.67, 0.01], [-1.78, 2.785, 0.01], [-1.715, 2.8], [-1.715, 2.655]]);
    const CH = round([[-1.6, 1.84, 0.04], [-1.27, 1.84, 0.05], [-1.22, 2.3, 0.05], [-1.27, 2.74, 0.05], [-1.42, 3.0, 0.04], [-1.6, 3.0, 0.03], [-1.655, 2.88, 0.03], [-1.6, 2.3, 0.06]], 3), CB = [[-1.36, 1.98], [-1.29, 1.98], [-1.29, 2.56], [-1.35, 2.9], [-1.42, 2.96], [-1.46, 2.96], [-1.4, 2.86], [-1.36, 2.56]];
    const BR = round([[-1.24, 2.3, 0.03], [-1.2, 2.02, 0.04], [-1.34, 1.8, 0.04], [-1.62, 1.8, 0.05], [-1.83, 2.06, 0.02], [-1.8, 2.14, 0.02], [-1.62, 2.36, 0.02], [-1.56, 2.2, 0.05], [-1.42, 2.16, 0.04], [-1.38, 2.3, 0.03]], 3);
    PX.forEach(x => { // lower bar with a raised edge at its front end, where the braids are joined
      mc.add(slab(rr(x, -2.245, 0.55, 1.31, 0.015), YL - 0.075, 0.15, 0.008), SILVER); mc.add(rbox(x - 0.275, YL + 0.07, -1.73, x + 0.275, YL + 0.1, -1.64, 0.008), SILVER); [-1.8, -1.85].forEach(z => mc.add(box(x - 0.272, YL + 0.07, z, x + 0.272, YL + 0.081, z + 0.016), SILVER));
      FG.forEach(d => { braid(x + d); mf.add(sx(FO, [], x + d - 0.026, 0.052, 0.006), CU); mf.add(sx(TO, [], x + d - 0.025, 0.05, 0.004), TIPM); mf.add(rod('z', 0.022, x + d, 2.36, -1.5, 0.15, 10), SPRING); });
      // carrier: two cheeks with a hole, back plate with the spring seats, top edge; steel brackets with two rivets at each side; pivot
      [-0.31, 0.28].forEach(d => { const m = x > 0.5 && d > 0 ? 'f' : 'a', o = d < 0 ? -1 : 1, q = x + o * 0.312; mf.add(sx(CH, [ell(-1.39, 2.8, 0.024, 0.024, 14)], x + d, 0.03, 0.005), CARR, m); mf.add(sx(BR, [], o < 0 ? q - 0.022 : q, 0.022, 0.003), BSTEEL, m); [[2.22, -1.31], [2.08, -1.29]].forEach(([y, z]) => mf.add(rod('x', 0.027, o < 0 ? q - 0.034 : q + 0.02, y, z, 0.014, 16), ZINC, m)); });
      mf.add(sx(CB, [], x - 0.285, 0.57, 0.004), CARR); mf.add(rbox(x - 0.309, 2.93, -1.505, x + 0.309, 2.985, -1.4, 0.01), CARR); mf.add(rod('x', 0.05, x - 0.36, PV[0], PV[1], 0.72, 20), ZINC);
      mf.add(sx([[-1.6, 2.42], [-1.857, 2.114], [-1.843, 2.102], [-1.586, 2.408]], [], x - 0.335, 0.67), FLAP); mf.add(box(x - 0.014, 2.98, -1.45, x + 0.014, 3.005, -1.09), BLACK);
      // coupling to the link of the main shaft
      [-0.13, 0.09].forEach(d => mf.add(sx(hull([[PB[1], PB[0], 0.085], [-1.31, 2.5, 0.12]]), [], x + d, 0.04, 0.006), BSTEEL)); mf.add(rod('x', 0.045, x - 0.16, PB[0], PB[1], 0.32, 20), ZINC); });
    function ribbon(pts, t) { const c = new T.CatmullRomCurve3(pts.map(([z, y]) => new T.Vector3(z, y, 0)), false, 'centripetal'), a = [], b = []; for (let i = 0; i <= 18; i++) { const p = c.getPointAt(i / 18), q = c.getTangentAt(i / 18); a.push([p.x - q.y * t / 2, p.y + q.x * t / 2]); b.unshift([p.x + q.y * t / 2, p.y - q.x * t / 2]); } return a.concat(b); }

    // 8 main shaft with levers and links, mechanism plates, storage spring with cam
    const EXM = [0, 0, 2.7], mp = G('mech', EXM), ms = G('mech', EXM, (o, s) => swing(o, SH, drive(s.closed).shaft)), ml = G('mech', EXM, (o, s) => { const d = drive(s.closed); swing(o, PB, d.link); o.position.y += d.b[0] - PB[0]; o.position.z += d.b[1] - PB[1]; });
    ms.add(rod('x', 0.15, -1.33, SH[0], SH[1], 2.66, 40), BLACK); [-1.36, 1.3].forEach(x => ms.add(rod('x', 0.1, x, SH[0], SH[1], 0.06, 28), SHAFT));
    PX.forEach(x => { // cast lever clamped on the shaft
      ms.add(sx(hull([[SH[1], SH[0], 0.235], [PA[1], PA[0], 0.11]]), [], x - 0.12, 0.24, 0.02), CASTAL); [-0.17, 0.13].forEach(d => ms.add(sx(hull([[SH[1], SH[0], 0.2], [PA[1], PA[0], 0.1]]), [], x + d, 0.04, 0.008), CASTAL)); ms.add(rod('x', 0.05, x - 0.2, PA[0], PA[1], 0.4, 20), ZINC); screw(ms, 'z', x - 0.06, SH[0] + 0.12, SH[1] + 0.2, 0.05); screw(ms, 'z', x - 0.06, SH[0] - 0.12, SH[1] + 0.21, 0.05);
      [-0.075, 0.035].forEach(d => ml.add(sx(hull([[PA[1], PA[0], 0.085], [PB[1], PB[0], 0.085]]), [], x + d, 0.04, 0.006), DARKST)); });
    const mside = round([[-0.84, 0.95, 0.04], [0.32, 0.95, 0.06], [0.38, 1.4, 0.06], [0.2, 1.95, 0.08], [0.32, 2.5, 0.06], [0.32, 3.35, 0.05], [-0.1, 3.45, 0.05], [-0.4, 3.2, 0.08], [-0.84, 3.2, 0.04]]);
    [-0.44, 0.44].forEach(x => { mp.add(sx(mside, [ell(SH[1], SH[0], 0.175, 0.175), ell(0.12, 1.5, 0.1, 0.1), ell(-0.5, 1.55, 0.16, 0.22), rr(0.12, 2.75, 0.18, 0.4, 0.06), ell(-0.35, 2.1, 0.06, 0.06), ell(0.1, 3.2, 0.04, 0.04)], x - 0.014, 0.028, 0.004), BSTEEL); });
    [[1.05, -0.7], [1.1, 0.25], [3.1, -0.6], [3.3, 0.2], [2.05, 0.05]].forEach(([y, z]) => { mp.add(rod('x', 0.04, -0.44, y, z, 0.88, 18), ZINC); [-0.454, 0.454].forEach(x => screw(mp, 'x', x, y, z, 0.04, Math.sign(x))); });
    // storage spring on its guide rod: pressed together when charged
    const S0 = [1.12, 0.0], S1 = [2.18, -0.3], sL = Math.hypot(S1[0] - S0[0], S1[1] - S0[1]), sA = Math.atan2(S1[1] - S0[1], S1[0] - S0[0]), SQ = 0.24;
    const sp = G('mech', EXM, (o, s) => { const k = 1 - SQ * s.spring; o.scale.y = k; o.position.y += S0[0] * (1 - 1); swing(o, [0, 0], sA); o.position.y += S0[0]; o.position.z += S0[1]; });
    const coilPts = []; for (let i = 0; i <= 9 * 14; i++) { const a = i / 14 * 2 * Math.PI, y = Math.min(sL - 0.06, Math.max(0.05, i / 126 * (sL - 0.06) + 0.02)); coilPts.push([0.16 * Math.cos(a), y, 0.16 * Math.sin(a)]); } sp.add(tube(coilPts, 0.034, 380, 8), SPRING);
    const rt = G('mech', EXM, (o, s) => { swing(o, [0, 0], sA); o.position.y += S0[0]; o.position.z += S0[1]; }); rt.add(rod('y', 0.05, 0, -0.04, 0, sL * 0.9, 20), SHAFT); rt.add(rod('y', 0.2, 0, -0.03, 0, 0.045, 32), DARKST);
    const cap = G('mech', EXM, (o, s) => { swing(o, [0, 0], sA); const d = sL * (1 - SQ * s.spring); o.position.y += S0[0] + d * Math.cos(sA); o.position.z += S0[1] + d * Math.sin(sA); }); cap.add(rod('y', 0.2, 0, -0.05, 0, 0.045, 32), DARKST); cap.add(rod('x', 0.05, -0.3, 0.03, 0, 0.6, 20), ZINC); [-0.26, 0.22].forEach(x => cap.add(box(x, -0.05, -0.07, x + 0.04, 0.1, 0.07), DARKST));
    // charging shaft with ratchet wheel and cam: turns while the spring is being charged
    const CS = [1.5, 0.12], cs = G('mech', EXM, (o, s) => swing(o, CS, s.spring * 5.2)); cs.add(rod('x', 0.085, -0.5, CS[0], CS[1], 1.5, 8), BSTEEL); { const o = []; for (let i = 0; i < 24; i++) { const a = i / 24 * 2 * Math.PI, b = a + 2 * Math.PI / 24 * 0.8; o.push([CS[1] + 0.27 * Math.cos(a), CS[0] + 0.27 * Math.sin(a)], [CS[1] + 0.315 * Math.cos(b), CS[0] + 0.315 * Math.sin(b)]); } cs.add(sx(o, [[0, 1, 2, 3].map(() => [0, 0])].slice(1), 0.3, 0.06, 0.005), SHAFT); cs.add(sx(hull([[CS[1], CS[0], 0.17], [CS[1] - 0.16, CS[0] + 0.12, 0.08]]), [], 0.2, 0.07, 0.008), DARKST); cs.add(sx(hull([[CS[1], CS[0], 0.17], [CS[1] - 0.16, CS[0] + 0.12, 0.08]]), [], -0.3, 0.07, 0.008), DARKST); }

    // 9 charging: hand lever at the front, motor with gearbox
    const EXD = [0, -2.8, 3.4], lv = G('drive', EXD, (o, s) => swing(o, [1.5, 0.12], 0.95 * s.lever)), mo = G('drive', EXD);
    lv.add(sx(round([[0.76, 3.5, 0.06], [0.83, 3.52, 0.07], [0.87, 3.3, 0.1], [0.85, 2.3, 0.2], [0.93, 1.75, 0.2], [0.9, 1.35, 0.05], [0.76, 1.33, 0.04], [0.76, 1.7, 0.1], [0.72, 2.2, 0.1]], 6), [], 0.605, 0.25, 0.03), BLACK); lv.add(rod('z', 0.125, 0.73, 3.44, 0.74, 0.1, 32), BLACK); lv.add(rbox(0.715, 2.5, 0.84, 0.745, 2.95, 0.862, 0.006), look('plastic', 0x05070a));
    lv.add(sx(hull([[0.12, 1.5, 0.17], [0.74, 1.62, 0.13]]), [], 0.66, 0.05, 0.01), BSTEEL); lv.add(rod('x', 0.12, 0.6, 1.5, 0.12, 0.16, 28), BSTEEL);
    const gb = [[0.12, 1.5, 0.3], [-0.28, 1.28, 0.24], [0.0, 1.95, 0.1]]; mo.add(sx(hull(gb), [], 0.96, 0.17, 0.02), CASTAL); mo.add(sx(hull(gb.map(([a, b, c]) => [a, b, c + 0.03])), [], 0.93, 0.045, 0.008), CASTAL); mo.add(rod('x', 0.23, 1.12, 1.5, 0.12, 0.05, 40), CASTAL); mo.add(rod('x', 0.13, 1.16, 1.5, 0.12, 0.05, 32, 0.12), SHAFT); mo.add(rod('x', 0.075, 1.208, 1.5, 0.12, 0.006, 24), BLACK); mo.add(rod('x', 0.12, 1.12, 1.28, -0.28, 0.045, 28), CASTAL);
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + 0.2; mo.add(sx([[0.12 + 0.14 * Math.cos(a - 0.05), 1.5 + 0.14 * Math.sin(a - 0.05)], [0.12 + 0.29 * Math.cos(a - 0.03), 1.5 + 0.29 * Math.sin(a - 0.03)], [0.12 + 0.29 * Math.cos(a + 0.03), 1.5 + 0.29 * Math.sin(a + 0.03)], [0.12 + 0.14 * Math.cos(a + 0.05), 1.5 + 0.14 * Math.sin(a + 0.05)]], [], 1.12, 0.035), CASTAL); }
    [[0.36, 1.72], [0.3, 1.27], [-0.42, 1.12], [-0.42, 1.44], [0.02, 1.99]].forEach(([z, y]) => screw(mo, 'x', 1.13, y, z, 0.035));
    mo.add(rod('x', 0.19, 0.2, 1.28, -0.28, 0.75, 40), look('turned', 0x8b9299)); mo.add(rod('x', 0.195, 0.86, 1.28, -0.28, 0.07, 40), DARKST); mo.add(rod('x', 0.12, 0.15, 1.28, -0.28, 0.05, 32), BLACK); mo.add(rod('x', 0.192, 0.3, 1.28, -0.28, 0.32, 40), WHITE);
    [0, 0.03].forEach(d => mo.add(tube([[0.17, 1.3 + d, -0.2], [0.6, 1.75, 0.02 - d], [0.95, 2.2, 0.0 + d], [1.12, 3.0, -0.08 + d], [1.1, 3.7, -0.15], [1.0, 4.05, -0.4]], 0.016, 40, 8), d ? look('plastic', 0x6b4a2f) : WIREB));

    // 10 coils: shunt trip F1, closing coil Y1, second release; mounting channel on top
    const EXC = [0, 1.1, 2.7], co = G('coils', EXC); co.add(box(-0.62, 3.45, -0.2, 1.05, 3.48, 0.42), DARKST); co.add(box(-0.62, 3.45, -0.23, 1.05, 3.72, -0.2), DARKST); [-0.62, 1.02].forEach(x => co.add(box(x, 3.3, -0.23, x + 0.03, 3.72, 0.42), DARKST));
    [['F1', -0.32, 'off'], ['Y1', 0.2, 'on'], ['F2', 0.72, '']].forEach(([n, x, st]) => { co.add(sz([[x - 0.21, 3.49], [x + 0.21, 3.49], [x + 0.21, 3.96], [x - 0.21, 3.96]], [[[x - 0.17, 3.53], [x + 0.17, 3.53], [x + 0.17, 3.92], [x - 0.17, 3.92]]], -0.12, 0.44), ZINC); co.add(rod('y', 0.165, x, 3.54, 0.1, 0.37, 36), n === 'Y1' ? look('wind', 0x8f4a22) : look('wind', 0x9a5a2a)); [3.53, 3.89].forEach(y => co.add(rbox(x - 0.17, y, -0.08, x + 0.17, y + 0.035, 0.28, 0.008), BLACK));
      const l = label('co' + n, 0.26, 0.2, (g, w, h) => { g.fillStyle = '#eceeec'; g.fillRect(0, 0, w, h); sans(g, 92, n, w / 2, h * 0.36, '#111827'); g.fillStyle = '#6b7280'; g.fillRect(30, h * 0.68, w - 60, 4); g.fillRect(30, h * 0.84, w - 60, 4); }); co.add(rbox(x - 0.15, 3.6, 0.255, x + 0.15, 3.84, 0.285, 0.006), WHITE); co.add(plate(l, x, 3.72, 0.287), l); [0, 0.05].forEach(d => co.add(tube([[x - 0.1 + d, 3.9, -0.05], [x - 0.08 + d, 4.02, -0.12], [x + 0.05, 4.1, -0.3], [x + 0.1, 4.14, -0.45]], 0.014, 20, 8), WIREB));
      const am = G('coils', EXC, (o, s) => { if (st) o.position.y -= 0.045 * s[st]; }); am.add(rod('y', 0.05, x, 3.94, 0.1, 0.12, 24), SHAFT); am.add(rod('y', 0.075, x, 4.04, 0.1, 0.025, 24), SHAFT); });

    // 11 current transformers on the lower bars, with covers and wires
    const EXT2 = [0, -2.3, -2.0], ct = G('ct', EXT2);
    PX.forEach(x => { ct.add(sz(rr(x, YL, 0.8, 0.88, 0.05), [ell(x, YL, 0.3, 0.3, 40)], -2.3, 0.44, 0.02), HOUSE); { const g = new T.TorusGeometry(0.315, 0.05, 12, 44); g.translate(x, YL, -2.1); g.userData.uv = [1, 1]; ct.add(g, look('plastic', 0x2c3136)); }
      const l = label('ctl', 0.2, 0.3, (g, w, h) => { g.fillStyle = '#f3f4f2'; g.fillRect(0, 0, w, h); sans(g, 40, 'CT', w / 2, 40, '#111827'); g.fillStyle = '#6b7280'; [90, 130, 170, 210].forEach(y => g.fillRect(24, y, w - 48, 4)); }); ct.add(plate(l, x + 0.28, YL + 0.24, -1.858), l);
      ct.add(sz(rr(x, YL, 0.82, 0.94, 0.02), [rr(x, YL, 0.58, 0.2, 0.01)].concat([-0.3, -0.22, 0.22, 0.3].flatMap((d, i) => [-0.32, -0.22, 0.22, 0.32].map(e => ell(x + d, YL + e, 0.026, 0.04, 14)))), -2.545, 0.05, 0.006), HOUSE2); [-0.35, 0.35].forEach(d => screw(ct, 'z', x + d, YL, -2.545, 0.04, -1));
      ct.add(rbox(x - 0.36, YL + 0.3, -1.88, x - 0.2, YL + 0.4, -1.8, 0.008), WHITE); [0, 0.03].forEach(d => ct.add(tube([[x - 0.3 + d, YL + 0.35, -1.83], [x - 0.33 + d, YL + 0.3, -1.76], [x - 0.36 + d, YL, -1.74], [x - 0.36 + d, 1.12, -1.7], [x - 0.36 + d, 1.055, -1.6], [x - 0.36 + d, 1.055, -0.98]], 0.013, 40, 8), WIREB)); });

    // 12 trip unit (ETU): black case, face with display, coding switches and buttons; trip solenoid behind it
    const EXE = [0, 0, 7.6], et = G('etu', EXE);
    et.add(rbox(-1.29, 1.3, 0.28, -0.5, 3.5, 0.775, 0.02), BLACK); et.add(rbox(-1.2, 1.45, 0.05, -0.6, 3.3, 0.3, 0.02), BLACK); et.add(rbox(-1.1, 2.0, -0.08, -0.7, 2.9, 0.07, 0.015), LGREY); et.add(rbox(-1.22, 1.33, -0.02, -0.58, 1.52, 0.28, 0.012), BLACK);
    const face = label('etu', 0.76, 2.17, (g, w, h) => { const P = '#2b4453', D = '#14181c'; g.fillStyle = D; g.fillRect(0, 0, w, h); g.fillStyle = '#20262c'; g.fillRect(14, 14, w - 28, 150); sans(g, 24, 'BREAKER TRIPPED', 34, 44, '#d5dbe0', 'left', 400); sans(g, 24, 'RESET', 250, 104, '#d5dbe0', 'left', 400);
      g.fillStyle = '#0c0f12'; g.fillRect(14, 180, w - 28, 370); // display part is a block of its own
      g.fillStyle = P; g.fillRect(14, 566, w - 28, 960); sans(g, 40, 'ETU', w - 90, 604, '#cfe3ec'); g.strokeStyle = '#e5e7eb'; g.lineWidth = 4;
      ['ACTIVE', 'ETU', 'BUS', 'ALARM'].forEach((t, i) => { const x = 56 + i * 58; g.beginPath(); g.moveTo(x, 646); g.lineTo(x + 34, 600); g.stroke(); g.fillStyle = ['#34d058', '#7a2b2b', '#5b6b2b', '#6b5b1c'][i]; g.beginPath(); g.arc(x, 662, 9, 0, 7); g.fill(); });
      sans(g, 26, 'Rating plug', 170, 716, '#e5e7eb', 'center', 400);
      // settings: symbol of each characteristic between two coding switches (long-time L, short-time S, instantaneous I, neutral N)
      [['L', 0], ['S', 1], ['I', 2]].forEach(([t, i]) => { const y = 880 + i * 200; g.strokeStyle = '#9fb7c3'; g.lineWidth = 3; g.strokeRect(w / 2 - 62, y - 70, 124, 140); g.strokeStyle = '#f4f7f8'; g.lineWidth = 5; g.beginPath(); if (i === 0) { g.moveTo(w / 2 - 40, y - 52); g.quadraticCurveTo(w / 2 - 34, y + 20, w / 2 + 44, y + 44); } else if (i === 1) { g.moveTo(w / 2 - 40, y - 52); g.lineTo(w / 2 - 40, y + 4); g.lineTo(w / 2 + 6, y + 4); g.lineTo(w / 2 + 6, y + 48); } else { g.moveTo(w / 2 - 40, y - 52); g.lineTo(w / 2 - 40, y + 40); g.lineTo(w / 2 + 44, y + 40); } g.stroke(); sans(g, 34, t, w / 2 + 30, y - 38, '#ffffff'); sans(g, 24, ['IR', 'Isd', 'Ii'][i], 110, y - 92, '#dbe6eb', 'center', 400); sans(g, 24, ['tR', 'tsd', 'IN'][i], w - 110, y - 92, '#dbe6eb', 'center', 400); });
      g.fillStyle = '#1c2a33'; g.fillRect(14, 1540, w - 28, 210); sans(g, 24, 'Ground-fault module', w / 2, 1572, '#9fb0ba', 'center', 400); g.strokeStyle = '#43535d'; g.lineWidth = 3; g.strokeRect(30, 1596, w - 60, 136);
      g.fillStyle = P; g.fillRect(14, 1764, w - 28, 176); ['TEST', 'QUERY', 'CLEAR'].forEach((t, i) => sans(g, 25, t, 110 + i * 232, 1874, '#e5e7eb', 'center', 400)); }); et.add(plate(face, -0.895, 2.4, 0.7765), face);
    const fy = py => 2.4 + 2.17 / 2 - py / 900, fxp = px => -0.895 - 0.38 + px / 900; // from the drawn face to the model
    // inclined display block with green LCD
    const lcd = label('lcd', 0.6, 0.26, (g, w, h) => { g.fillStyle = '#9fbf2f'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(30,50,8,.12)'; g.fillRect(0, 0, w, 12); ['L1', 'L2', 'L3', 'N'].forEach((t, i) => sans(g, 44, `${t}  - - - -  A`, 46 + (i % 2) * 250, 70 + (i >> 1) * 90, '#1f2d08', 'left', 700)); });
    et.add(sx([[0.77, fy(182)], [0.8, fy(182)], [0.85, fy(462)], [0.85, fy(548)], [0.77, fy(548)]], [], -1.255, 0.72, 0.006), BLACK); { const g = plate(lcd, 0, 0, 0); g.rotateX(-0.16); g.translate(-0.895, fy(322), 0.829); et.add(g, lcd); } [-1.12, -0.68].forEach(x => et.add(rod('z', 0.022, x, fy(505), 0.85, 0.008, 18), WHITE));
    // coding switches with arrows, rating plug, slide switches, buttons, socket
    const dial = label('dial', 0.15, 0.15, (g, w, h) => { g.fillStyle = '#e9ebea'; g.fillRect(0, 0, w, h); for (let i = 0; i < 10; i++) { const a = i / 10 * 2 * Math.PI; g.fillStyle = '#374151'; g.beginPath(); g.arc(w / 2 + Math.cos(a) * 54, h / 2 + Math.sin(a) * 54, 4.5, 0, 7); g.fill(); } g.fillStyle = '#cfd4d6'; g.beginPath(); g.arc(w / 2, h / 2, 38, 0, 7); g.fill(); g.fillStyle = '#374151'; g.save(); g.translate(w / 2, h / 2); g.rotate(0.6); g.fillRect(-5, -30, 10, 60); g.beginPath(); g.moveTo(-14, -20); g.lineTo(14, -20); g.lineTo(0, -38); g.fill(); g.restore(); });
    [880, 1080, 1280].forEach(py => [110, 574].forEach(px => { et.add(rbox(fxp(px) - 0.085, fy(py) - 0.085, 0.77, fxp(px) + 0.085, fy(py) + 0.085, 0.792, 0.006), WHITE); et.add(plate(dial, fxp(px), fy(py), 0.7935), dial); }));
    et.add(rbox(fxp(70), fy(752), 0.77, fxp(290), fy(684), 0.81, 0.008), BLACK); const rp = label('rp', 0.2, 0.05, (g, w, h) => { g.fillStyle = '#0c0f12'; g.fillRect(0, 0, w, h); sans(g, 26, 'In =', 40, h / 2, '#f3f4f6'); g.fillStyle = '#6b7280'; g.fillRect(76, 34, 90, 3); }); et.add(plate(rp, fxp(180), fy(720), 0.8115), rp);
    et.add(rbox(fxp(520), fy(800), 0.77, fxp(600), fy(660), 0.785, 0.005), BLACK); [0, 1, 2, 3].forEach(i => et.add(rbox(fxp(536), fy(692 + i * 32), 0.783, fxp(584), fy(674 + i * 32), 0.8, 0.003), RED)); et.add(rbox(fxp(400), fy(1470), 0.77, fxp(480), fy(1430), 0.79, 0.004), BLACK);
    [110, 342, 574].forEach(px => { et.add(rod('z', 0.042, fxp(px), fy(1800), 0.77, 0.03, 24), WHITE); }); et.add(rbox(-1.18, 1.31, 0.77, -0.61, 1.362, 0.8, 0.008), BLACK); et.add(rod('z', 0.062, fxp(590), fy(90), 0.77, 0.012, 28), ANTH); et.add(rbox(fxp(562), fy(96), 0.782, fxp(618), fy(84), 0.786, 0.001), BLACK);
    et.add(rbox(fxp(116), fy(132), 0.772, fxp(228), fy(74), 0.782, 0.004), BLACK); const pin = G('etu', EXE, (o, s) => { o.position.z += 0.055 * s.trip; }); pin.add(rod('z', 0.022, fxp(172), fy(103), 0.735, 0.05, 20), RED); // red pin: comes out after a trip
    et.add(rbox(-1.02, 1.05, -0.02, -0.66, 1.28, 0.3, 0.015), ZINC); et.add(rod('x', 0.05, -0.67, 1.165, 0.14, 0.09, 20), SHAFT); et.add(rod('x', 0.09, -0.98, 1.165, 0.14, 0.28, 28), look('wind', 0x8f4a22)); // trip solenoid F5
    [0, 0.03].forEach(d => et.add(tube([[-0.98, 1.2 + d, 0.0], [-1.1, 1.35, -0.12 - d], [-0.95, 1.7, -0.14], [-0.9 + d, 2.05, -0.06]], 0.013, 24, 8), WIREB));

    // 13 front panel with function field, indicators, buttons, labels
    const EXP = [0, 0, 6.2], pn = G('panel', EXP); const FC = 0.8;
    pn.add(sz(rr(0, 2.3975, 2.7, 3.275, 0.05), [rr(-0.895, 2.4, 0.8, 2.21, 0.01), hull([[0.73, 3.42, 0.15], [0.73, 1.45, 0.15]], 40), rr(0.54, 1.035, 1.47, 0.43, 0.02)], FC - 0.06, 0.06, 0.014), ANTH);
    [[-1.35, 0.76, -1.31, 4.035], [1.31, 0.76, 1.35, 4.035]].forEach(([a, b, c, d]) => pn.add(rbox(a, b, 0.31, c, d, 0.76, 0.01), ANTH)); [[0.76, 0.8], [3.995, 4.035]].forEach(([b, d]) => pn.add(rbox(-1.35, b, 0.31, 1.35, d, 0.76, 0.01), ANTH)); pn.add(sz(rr(0, 2.42, 2.86, 3.42, 0.06), [rr(0, 2.4, 2.66, 3.2, 0.02)], 0.43, 0.07, 0.012), ANTH2); // edge behind the panel
    pn.add(box(0.56, 1.68, 0.52, 0.9, 3.6, 0.54), BLACK); [0.56, 0.88].forEach(x => pn.add(box(x, 1.68, 0.53, x + 0.02, 3.6, 0.75), BLACK)); [[0.56, 0.65], [0.72, 0.9]].forEach(([a, b]) => pn.add(box(a, 1.2, 0.5, b, 1.7, 0.52), BLACK)); // recess of the lever
    for (let i = 0; i < 40; i++) pn.add(box(-1.2 + i * 0.0605, 4.03, 0.56, -1.17 + i * 0.0605, 4.045, 0.72), ANTH2); // air slots on top
    { const c = []; for (let i = 0; i <= 10; i++) { const t = i / 10; c.push([FC - 0.02 + 0.105 * Math.sin(Math.min(1, t * 1.6) * Math.PI / 2) * (t > 0.8 ? 1 - (t - 0.8) * 0.4 : 1), 2.03 - t * 0.75]); } pn.add(sx(c.concat([[FC - 0.03, 1.28], [FC - 0.03, 2.03]]), [], -0.47, 1.035, 0.008), ANTH); pn.add(sx(c.concat([[FC - 0.03, 1.28], [FC - 0.03, 2.03]]), [], 0.89, 0.05, 0.008), ANTH); }
    pn.add(rbox(-0.37, 2.09, FC - 0.005, 0.565, 3.3, FC + 0.008, 0.004), ANTH2); const FF = FC + 0.0085;
    const fun = label('fun', 0.93, 1.2, (g, w, h) => { g.fillStyle = '#4a5057'; g.fillRect(0, 0, w, h); g.strokeStyle = '#6d747b'; g.lineWidth = 3; g.strokeRect(4, 4, w - 8, h - 8); const X = [175, 418, 662]; ['CONTACTS', 'READY', 'SPRING'].forEach((t, i) => sans(g, 36, t, X[i], 306, '#e8ecef', 'center', 400)); sans(g, 40, 'OPEN', X[0], 820, '#e8ecef', 'center', 400); sans(g, 40, 'CLOSE', X[2], 820, '#e8ecef', 'center', 400); sans(g, 34, 'PUSH TO', X[1], 820, '#e8ecef', 'center', 400); g.fillStyle = '#8b939a'; g.fillRect(70, 930, 300, 64); g.fillStyle = '#2b3036'; g.fillRect(560, 936, 210, 54); sans(g, 28, 'Rating', 110, 962, '#22272c', 'left', 400); });
    pn.add(plate(fun, 0.0975, 2.695, FF), fun); const UX = px => 0.0975 - 0.465 + px / 900, UY = py => 2.695 + 0.6 - py / 900;
    // indicators: the picture that applies stands in front, the other one is behind the panel
    const ind = (id, w, h, x, y, on, draw) => { const l = label(id, w, h, draw), g = G('panel', EXP, (o, s) => { if (!on(s)) o.position.z -= 0.05; }); g.add(plate(l, x, y, FF + 0.004), l); };
    const wd = (px, w, h) => { const x = UX(px), y = UY(205); pn.add(sz(rr(x, y, w + 0.03, h + 0.03, 0.01), [rr(x, y, w, h, 0)], FF - 0.004, 0.014, 0.003), BLACK); return [w, h, x, y]; };
    const W1 = wd(175, 0.2, 0.13), W2 = wd(418, 0.12, 0.13), W3 = wd(662, 0.2, 0.13), pic = (bg, f) => (g, w, h) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); f(g, w, h); };
    ind('iO', ...W1, s => s.closed < 0.5, pic('#1c8a5a', (g, w, h) => { g.strokeStyle = '#fff'; g.lineWidth = 11; g.beginPath(); g.arc(w / 2, h / 2, 30, 0, 7); g.stroke(); })); ind('iI', ...W1, s => s.closed >= 0.5, pic('#c22630', (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(w / 2 - 7, h / 2 - 34, 14, 68); }));
    const ready = s => s.spring > 0.98 && s.closed < 0.02 && s.trip < 0.02; ind('rY', ...W2, ready, pic('#e9ebea', (g, w, h) => sans(g, 52, 'OK', w / 2, h / 2, '#111827'))); ind('rN', ...W2, s => !ready(s), pic('#e9ebea', (g, w, h) => { sans(g, 52, 'OK', w / 2, h / 2, '#6b7280'); g.strokeStyle = '#111827'; g.lineWidth = 8; g.beginPath(); g.moveTo(14, h - 18); g.lineTo(w - 14, 18); g.stroke(); }));
    const coil2 = (g, w, h, n, c) => { g.strokeStyle = c; g.lineWidth = 7; g.beginPath(); g.moveTo(w * 0.18, h / 2); for (let i = 0; i < n; i++) g.lineTo(w * (0.24 + 0.52 * (i + 0.5) / n), h / 2 + (i % 2 ? 26 : -26)); g.lineTo(w * 0.82, h / 2); g.stroke(); }; ind('sC', ...W3, s => s.spring > 0.98, pic('#f2c811', (g, w, h) => coil2(g, w, h, 12, '#111827'))); ind('sD', ...W3, s => s.spring <= 0.98, pic('#eceeec', (g, w, h) => coil2(g, w, h, 6, '#374151')));
    // push-buttons
    [[175, RED, 'off', 'O'], [662, GREEN, 'on', 'I']].forEach(([px, c, st, t]) => { const x = UX(px), y = UY(600); pn.add(rod('z', 0.128, x, y, FF - 0.004, 0.02, 40, 0.122), ANTH2); const b = G('panel', EXP, (o, s) => { o.position.z -= 0.035 * s[st]; }); b.add(rod('z', 0.1, x, y, FF, 0.05, 40, 0.094), c); const l = label('b' + t, 0.1, 0.1, (g, w, h) => { g.fillStyle = t === 'O' ? '#b3262e' : '#12805c'; g.fillRect(0, 0, w, h); g.strokeStyle = g.fillStyle = '#fff'; g.lineWidth = 8; if (t === 'O') { g.beginPath(); g.arc(w / 2, h / 2, 27, 0, 7); g.stroke(); } else g.fillRect(w / 2 - 5, h / 2 - 32, 10, 64); }); b.add(plate(l, x, y, FF + 0.0515), l); });
    // blind caps (safety lock, electrical ON or motor switch), lock below, slide of the racking handle
    [[-0.12, 3.68, 0.2], [0.42, 3.7, 0.13], [-0.8, 1.05, 0.175]].forEach(([x, y, r]) => { const g = new T.TorusGeometry(r, 0.008, 8, 48); g.translate(x, y, FC + 0.001); g.userData.uv = [1, 1]; pn.add(g, ANTH2); pn.add(rod('z', r - 0.012, x, y, FC - 0.004, 0.009, 48), ANTH); }); { const g = new T.TorusGeometry(0.115, 0.006, 8, 40); g.translate(-0.8, 1.05, FC + 0.006); g.userData.uv = [1, 1]; pn.add(g, ANTH2); }
    pn.add(sz(rr(-0.9, 3.76, 0.52, 0.19, 0.015), [rr(-0.9, 3.76, 0.505, 0.175, 0.01)], FC - 0.002, 0.006), ANTH2); pn.add(rbox(0.5, 3.86, FC - 0.004, 0.86, 3.93, FC + 0.006, 0.004), look('plastic', 0x8fb8c4));
    pn.add(rbox(-0.38, 1.54, FC + 0.03, -0.26, 1.78, FC + 0.083, 0.004), BLACK); pn.add(rbox(-0.36, 1.58, FC + 0.07, -0.28, 1.66, FC + 0.135, 0.012), BLACK);
    // right column: type plate with empty fields, racking pictures, counter
    const typ = label('typ', 0.36, 1.0, (g, w, h) => { g.fillStyle = '#23282d'; g.fillRect(0, 0, w, h); g.strokeStyle = '#87919a'; g.lineWidth = 2; ['Type', 'Ser. no.', 'In', 'Ue', 'Uimp', 'Icu', 'Ics', 'Icw', 'f', 'Cat.'].forEach((t, i) => { sans(g, 28, t, 22, 46 + i * 84, '#dfe4e8', 'left', 400); g.fillStyle = '#6e7881'; g.fillRect(140, 60 + i * 84, w - 164, 2); }); }); pn.add(plate(typ, 1.12, 3.4, FC + 0.001), typ);
    const pct = label('pct', 0.36, 1.12, (g, w, h) => { g.fillStyle = '#23282d'; g.fillRect(0, 0, w, h); g.strokeStyle = '#e5e7eb'; g.fillStyle = '#e5e7eb'; g.lineWidth = 7; [0, 1, 2, 3].forEach(i => { const y = 130 + i * 250; sans(g, 40, '' + (i + 1), 34, y - 80, '#e5e7eb'); g.strokeRect(70, y - 20, 150, 50); g.beginPath(); if (i === 0) { g.moveTo(145, y + 5); g.lineTo(145, y - 80); g.lineTo(230, y - 80); } else if (i === 1) { g.moveTo(145, y + 5); g.lineTo(262, y - 40); } else if (i === 2) { g.arc(165, y + 5, 78, -2.6, 1.6); } else { g.moveTo(262, y + 5); g.lineTo(230, y + 5); } g.stroke(); g.beginPath(); const q = [[230, y - 80], [262, y - 40], [165, y + 83], [232, y + 5]][i]; g.arc(q[0], q[1], 11, 0, 7); g.fill(); }); }); pn.add(plate(pct, 1.12, 2.3, FC + 0.001), pct);
    pn.add(rbox(1.0, 1.5, FC - 0.004, 1.24, 1.62, FC + 0.01, 0.005), BLACK); const cnt = label('cnt', 0.2, 0.08, (g, w, h) => { g.fillStyle = '#0b0d0f'; g.fillRect(0, 0, w, h); for (let i = 0; i < 5; i++) { g.fillStyle = '#e8eaec'; g.fillRect(6 + i * 34, 8, 29, h - 16); sans(g, 40, '0', 20 + i * 34, h / 2 + 2, '#111827'); } }); pn.add(plate(cnt, 1.12, 1.56, FC + 0.012), cnt);
    const gft = label('gft', 0.27, 0.36, (g, w, h) => { g.fillStyle = '#23282d'; g.fillRect(0, 0, w, h); sans(g, 26, 'Ground fault', w / 2, 34, '#dfe4e8', 'center', 400); g.fillStyle = '#6e7881'; [90, 140, 190, 240, 290].forEach(y => g.fillRect(20, y, w - 40, 2)); }); pn.add(plate(gft, -1.17, 1.02, FC + 0.001), gft);

    // 14 auxiliary circuits: plug blocks X5 to X8 on the guide frame, comb contacts on the breaker, switches, loom
    const EXA = [0, 0.3, 4.5], ax = K.group('aux', EXA), ab = G('aux', EXA), GL = look('plastic', 0xc9cdc9);
    ['X8', 'X7', 'X6', 'X5'].forEach((n, i) => { const x = -0.99 + i * 0.66; ax.add(rbox(x - 0.315, 4.38, -0.72, x + 0.315, 4.62, -0.34, 0.012), GL); ax.add(rbox(x - 0.315, 4.3, -0.5, x + 0.315, 4.4, -0.24, 0.01), GL); for (let j = 0; j < 14; j++) { const q = x - 0.28 + j * 0.043; ax.add(box(q - 0.007, 4.4, -0.36, q + 0.007, 4.6, -0.27), GL); ax.add(box(q - 0.012, 4.622, -0.68, q + 0.012, 4.626, -0.6), BLACK); ax.add(rod('y', 0.013, q, 4.615, -0.5, 0.012, 10), ZINC); ab.add(box(q - 0.009, 4.16, -0.5, q + 0.009, 4.33, -0.4), look('bare', 0xb9b6a8)); }
      const l = label('l' + n, 0.13, 0.1, (g, w, h) => { g.fillStyle = '#15181b'; g.fillRect(0, 0, w, h); sans(g, 62, n, w / 2, h / 2 + 3, '#f3f4f6'); }); ax.add(rbox(x - 0.07, 4.46, -0.29, x + 0.07, 4.57, -0.262, 0.004), BLACK); ax.add(plate(l, x, 4.515, -0.2605), l); ab.add(rbox(x - 0.31, 4.08, -0.6, x + 0.31, 4.2, -0.3, 0.01), BLACK); });
    // control cables that leave the plug blocks
    for (let i = 0; i < 12; i++) { const x = -1.22 + (i % 4) * 0.13 + (i >> 2) * 0.66, u = 0.026 * (i % 4), v = 0.026 * (i >> 2); ax.add(tube([[x, 4.6, -0.5], [x, 4.68 + v, -0.5], [x - 0.05, 4.72 + v, -0.53 - u], [Math.min(x - 0.2, -1.35), 4.72 + v, -0.55 - u], [-1.6, 4.7 + v, -0.55 - u], [-1.67 - v, 4.6, -0.55 - u], [-1.665 - v, 3.4, -0.56 - u], [-1.665 - v, 1.4, -0.56 - u], [-1.67 - v, 0.12, -0.6 - u]], 0.013, 60, 7), [WIREB, look('plastic', 0x2f5d9b), look('plastic', 0x8a8f94)][i % 3]); }
    [4.2, 3.3, 2.4, 1.5, 0.6].forEach(y => ax.add(rbox(-1.745, y, -0.66, -1.64, y + 0.03, -0.53, 0.008), WHITE)); [-1.0, -0.35, 0.2].forEach(x => ax.add(rbox(x, 4.7, -0.65, x + 0.03, 4.8, -0.52, 0.008), WHITE));
    // auxiliary switches driven by the main shaft
    [[1.0, 3.0], [1.15, 3.0]].forEach(([x, y]) => { ab.add(rbox(x, y - 0.32, -0.05, x + 0.135, y + 0.3, 0.32, 0.01), look('plastic', 0x454b50)); [-0.24, -0.1, 0.08, 0.22].forEach(d => { ab.add(rod('z', 0.03, x + 0.067, y + d, 0.32, 0.012, 14), ZINC); ab.add(box(x + 0.04, y + d - 0.004, 0.331, x + 0.094, y + d + 0.004, 0.334), BLACK); }); }); ab.add(rbox(0.98, 2.62, -0.1, 1.3, 2.67, 0.34, 0.006), DARKST);
    for (let i = 0; i < 12; i++) { const a = i / 12 * 2 * Math.PI, c = 0.05 * Math.cos(a), d = 0.05 * Math.sin(a); ab.add(tube([[-0.9 + i * 0.16, 4.12, -0.32], [0.3 + i * 0.05, 4.0 + d * 0.3, -0.22 + c], [0.98 + c, 3.85 + d, -0.12 + d], [1.12 + c, 3.45, -0.02 + d], [1.18 + c, 2.95, -0.16 + d], [1.12 + c, 2.4, -0.05 + d], [0.95 + c * 1.4, 1.95, 0.1 + d]], 0.017, 44, 7), WIREB); } [[1.09, 3.55, -0.05], [1.17, 3.2, -0.09], [1.15, 2.65, -0.11], [1.04, 2.18, 0.03]].forEach(([x, y, z]) => ab.add(rod('y', 0.085, x, y, z, 0.03, 22), WHITE));

    // 15 racking: crank handle in its recess, spindle, shaft with rollers, position indicator
    const EXR = [0, 0, 7.6], rh = G('rack', EXR, (o, s) => { const t = Math.min(1, s.rack * 20) * (s.rack < 0.519 ? 1 : 0), a = s.rack * 48.33; o.position.z += 0.14 * t; const c = [1.06, 1.035]; o.rotation.z = a; o.position.x += c[0] - (c[0] * Math.cos(a) - c[1] * Math.sin(a)); o.position.y += c[1] - (c[0] * Math.sin(a) + c[1] * Math.cos(a)); });
    rh.add(sz(hull([[1.06, 1.035, 0.125], [0.02, 1.035, 0.125]], 40), [rr(0.58, 1.035, 0.34, 0.045, 0.02)], 0.775, 0.035, 0.006), look('zinc', 0xb9bdc0)); rh.add(rod('z', 0.085, 0.02, 1.035, 0.8, 0.07, 32, 0.08), BLACK); rh.add(rod('z', 0.06, 1.06, 1.035, 0.8, 0.025, 28), SHAFT); rh.add(rod('z', 0.035, 1.06, 1.035, 0.825, 0.004, 6), BLACK);
    const rb = G('rack', EXR); rb.add(sz(rr(0.545, 1.035, 1.46, 0.42, 0.02), [hull([[1.06, 1.035, 0.16], [0.02, 1.035, 0.16]], 40)], 0.74, 0.05, 0.01), ANTH2); rb.add(box(-0.18, 0.84, 0.7, 1.26, 1.23, 0.735), BLACK);
    rb.add(rod('z', 0.05, 1.06, 1.035, 0.3, 0.45, 20), SHAFT); rb.add(rod('z', 0.09, 1.06, 1.035, 0.3, 0.12, 6), DARKST); rb.add(rbox(0.9, 0.55, 0.05, 1.22, 1.18, 0.32, 0.02), CASTAL); rb.add(rod('z', 0.045, 1.06, 0.66, -0.5, 0.6, 18), SHAFT); { const p = []; for (let i = 0; i <= 160; i++) { const a = i / 16 * 2 * Math.PI; p.push([1.06 + 0.048 * Math.cos(a), 0.66 + 0.048 * Math.sin(a), -0.48 + i / 160 * 0.52]); } rb.add(tube(p, 0.01, 200, 6), SHAFT); }
    rb.add(rod('x', 0.075, -1.42, 0.62, -0.7, 2.84, 28), BSTEEL); rb.add(rbox(0.96, 0.55, -0.82, 1.16, 0.77, -0.5, 0.015), BRASS); [-1, 1].forEach(i => { const x = i > 0 ? 1.4 : -1.44; rb.add(sx(hull([[-0.7, 0.62, 0.12], [-0.9, 0.52, 0.07]]), [], x, 0.04, 0.008), ZINC, 'a'); rb.add(rod('x', 0.055, i > 0 ? 1.44 : -1.56, 0.52, -0.9, 0.12, 24), SHAFT); });
    const pos = label('pos', 0.24, 0.42, (g, w, h) => { g.fillStyle = '#15181b'; g.fillRect(0, 0, w, h); [['CONNECT', '#c5303a'], ['TEST', '#2563b5'], ['DISCON', '#1c8a4e']].forEach(([t, c], i) => { g.fillStyle = c; g.fillRect(8, 14 + i * 122, 132, 104); sans(g, 26, t, 74, 66 + i * 122, '#ffffff'); }); g.fillStyle = '#d9dcdd'; g.fillRect(150, 14, 56, h - 28); }); rb.add(plate(pos, -0.315, 1.035, FC + 0.0025), pos);
    const pt = G('rack', EXR, (o, s) => { o.position.y -= 0.1355 * (s.rack < 0.165 ? 0 : s.rack < 0.43 ? 1 : 2); }); pt.add(rbox(-0.25, 1.125, FC + 0.001, -0.205, 1.21, FC + 0.012, 0.003), BLACK);
    // end of the build: current paths, signals, arc
    const LIVE = 0x22c55e, FAULT = 0xef4444, SIG = 0x38bdf8, up = x => [[x, YU, -4.3], [x, YU, -3.8], [x, YU, -2.9], [x, YU, -1.95]], dn = x => [[x, 2.72, -1.75], [x, 2.4, -1.58], [x, 1.95, -1.48], [x, 1.775, -1.415], [x, 1.66, -1.45], [x, 1.57, -1.6], [x, YL, -1.8], [x, YL, -2.9], [x, YL, -3.85], [x, YL, -4.35]];
    PX.forEach(x => { K.lead('up', up(x), LIVE, { r: 0.045 }); K.lead('path', up(x).slice(0, 3).concat([[x, YU, -1.9]], dn(x)), LIVE, { r: 0.045, when: s => s.closed > 0.95, run: true }); K.lead('fault', up(x).slice(0, 3).concat([[x, YU, -1.9]], dn(x)), FAULT, { r: 0.07, when: s => s.closed > 0.6 });
      K.lead('sig', [[x, 1.95, -1.95], [x * 0.9, 2.1, -1.4], [x * 0.6 - 0.35, 2.0, -0.7], [-0.9, 2.2, -0.12]], SIG, { r: 0.022, dash: 16 }); });
    K.lead('trip', [[-0.9, 1.75, 0.35], [-0.88, 1.4, 0.4], [-0.75, 1.17, 0.36], [-0.5, 1.4, 0.1], [-0.3, 2.2, -0.2], [-0.1, 2.55, -0.32]], SIG, { r: 0.026, dash: 14, when: s => s.trip > 0.1 });
    // the arc: first between the contacts, then split between the plates
    const zig = (a, b, n, k, r) => { const p = []; for (let i = 0; i <= n; i++) { const t = i / n, e = i && i < n ? k : 0; p.push([a[0] + (b[0] - a[0]) * t + e * Math.sin(i * 7.1), a[1] + (b[1] - a[1]) * t + e * Math.cos(i * 4.3), a[2] + (b[2] - a[2]) * t]); } return tube(p, r, n * 4, 6); };
    PX.forEach(x => { K.lead('arc1', null, 0xffd02a, { geo: [zig([x, 2.86, -1.8], [x, 3.02, -1.36], 7, 0.03, 0.042), zig([x + 0.1, 2.9, -1.82], [x + 0.08, 3.06, -1.35], 6, 0.03, 0.03)], glow: 1.1, when: s => s.arc > 0.05 && s.arc < 0.45 });
      const g = [zig([x, 3.3, -2.1], [x, 3.62, -2.24], 4, 0.02, 0.034), zig([x, 3.12, -1.29], [x, 3.62, -1.15], 4, 0.02, 0.034)]; for (let i = 0; i < 12; i++) { const z = -2.225 + i * 0.093; g.push(zig([x + 0.08 * Math.sin(i * 2.3), 3.68 + 0.05 * Math.cos(i * 3.1), z], [x + 0.08 * Math.sin(i * 2.3 + 0.8), 3.7 + 0.05 * Math.cos(i * 3.1 + 1), z + 0.068], 3, 0.012, 0.04)); } K.lead('arc2', null, 0xffd02a, { geo: g, glow: 1.1, when: s => s.arc >= 0.45 }); });
  }

  // ---------- states of the moving parts ----------
  const clamp = (a, b, v) => Math.min(b, Math.max(a, v)), pulse = (t, a, b) => t > a && t < b ? 1 : 0;
  const strokes = (t, n, T0) => { const k = t / T0 * n; return t < T0 ? { lever: 0.5 - 0.5 * Math.cos(2 * Math.PI * k), spring: Math.min(1, (Math.floor(k) + clamp(0, 0.5, k % 1) * 2) / n) } : { lever: 0, spring: 1 }; };
  const MOTION = { start: { closed: 0, spring: 0, rack: 0, lever: 0, on: 0, off: 0, trip: 0, arc: 0 }, speed: { closed: 5, spring: [0.7, 6], rack: 0.17, lever: 6, on: 9, off: 9, trip: 8, arc: [1.1, 60] },
    run: t => { t %= 9; return t < 2 ? { spring: 1 } : t < 2.4 ? { spring: 1, on: 1 } : t < 3.2 ? { closed: 1, spring: 0 } : t < 7 ? { closed: 1, spring: 1 } : t < 7.3 ? { closed: 1, spring: 1, off: 1 } : { spring: 1 }; } };
  const MODEL = {
    id: 'acb', title: 'Air circuit breaker', sub: 'After the Siemens 3WL1, 1600 A, withdrawable. Your breaker’s manual governs.', alt: '3D model of a withdrawable air circuit breaker, cut open at the side: front panel with trip unit, mechanism, moving and fixed contacts, arc chute with steel plates, rear terminals in the guide frame',
    mm: 100, poster: (window.ETO_P3D || {}).acb, parts: PARTS, soloCut: ['chutes', 'housing', 'conn'], build, flat: true, motion: MOTION,
    idle: 'Tap a part to open it. The right side is cut away: you look into one of the three poles. Use <b>Run</b> to see the breaker charge, close and open.',
    runText: 'The motor charges the spring, the breaker closes, the motor charges again, and the breaker opens. <b>Green:</b> the way of the current while the contacts are closed. A real breaker moves much faster.',
    views: { home: [0.92, 0.36, 0.78], ex: [1, 0.3, 0.55], part: [0.8, 0.4, 1], parts: { conn: [1, 0.3, 0.5], drive: [-0.75, 0.4, -1], shutter: [0.6, 0.25, 1], ct: [0.7, 0.35, -1], fixed: [0.8, 0.55, 0.9], moving: [0.9, 0.4, -0.75], chutes: [0.9, 0.45, 0.9], frame: [0.75, 0.35, 1], etu: [0.35, 0.12, 1], panel: [0.35, 0.12, 1], rack: [0.7, 0.35, 1], housing: [0.9, 0.35, 0.75] },
      quick: [['Front', [0.02, 0.06, 1]], ['Side (inside)', [1, 0.06, 0.05]], ['Back (terminals)', [0.55, 0.28, -1]], ['Top', [0.15, 1, 0.22]], ['Front left', [-0.8, 0.35, 1]]] },
    pathTitle: 'How it works, step by step',
    path: [
      { t: 'Racked in, still open', d: 'The breaker is in the connected position. The upper terminals are live from the busbars, but the contacts are apart. No current flows. <b>The upper parts are live even with the breaker open.</b>', on: ['conn', 'fixed'], leads: ['up'], view: [1, 0.2, 0.2], st: {} },
      { t: 'The spring is charged', d: `The energy for closing is stored in a spring. The motor charges it, or you pull the lever nine times (${SM}). Each stroke presses the spring together a little more. Then the sign SPRING turns yellow and READY shows OK.`, on: ['mech', 'drive'], leads: [], view: [-0.55, 0.2, 1], st: t => strokes(t, 9, 8) },
      { t: 'The breaker closes', d: 'You press the green button, or coil Y1 gets a signal. The spring turns the shaft, and the levers push the fingers onto the fixed contacts. Current flows: upper terminal, contacts, braids, lower bar, lower terminal.', on: ['mech', 'coils', 'moving', 'fixed'], leads: ['path'], view: [1, 0.16, 0.12], st: t => t < 1 ? { spring: 1 } : t < 1.5 ? { spring: 1, on: 1 } : { closed: 1 } },
      { t: 'The trip unit watches the current', d: 'Blue dashed lines: the transformers around the lower bars send a small signal to the trip unit. They also give it power, so it needs no control voltage to protect.', on: ['ct', 'etu'], leads: ['path', 'sig'], view: [1, 0.35, 0.5], st: { closed: 1, spring: 1 } },
      { t: 'Short circuit: it trips', d: 'Red: fault current. The trip unit releases the shaft and the contacts open. An arc stands between them. It climbs along the horn into the chute, is split between the steel plates, cools and goes out. In a real breaker this takes only a moment.', on: ['fixed', 'moving', 'chutes', 'etu'], leads: ['fault', 'trip', 'arc1', 'arc2'], view: [1, 0.14, 0.1], st: t => { t = t > 90 ? 3 : t % 6.5; return t < 1.4 ? { closed: 1, spring: 1 } : t < 1.8 ? { closed: 1, spring: 1, trip: 1 } : t < 3.2 ? { spring: 1, trip: 1, arc: 1 } : { spring: 1, trip: 1 }; } },
      { t: 'Find the cause, then reset', d: `The red pin has come out and blocks closing. Press QUERY, find and repair the fault, look at the contacts and chutes. Then push the pin in until it latches (${SM}). READY shows OK again.`, on: ['etu', 'panel'], leads: [], view: [0.25, 0.1, 1], st: t => t < 2.4 ? { spring: 1, trip: 1 } : { spring: 1 } },
      { t: 'Rack it out for work', d: 'Breaker open, then turn the handle. Test position, blue: main contacts apart, control wires still connected. Disconnected, green: both apart. The shutter closes. <b>The busbar side behind it stays live.</b>', on: ['rack', 'conn', 'shutter', 'moving', 'fixed'], leads: [], view: [1, 0.24, 0.25], st: t => t < 0.8 ? {} : t < 5 ? { rack: 0.33 } : { rack: 0.52 } }]
  };

  ETO.page({
    title: 'Air Circuit Breaker 3D Model', icon: '🧊', accent: '#b45309',
    subtitle: 'Built after one real breaker, the Siemens 3WL1 for 1600 A. Turn it, cut it open, disassemble it and run it. See how it charges, closes, trips and racks out, and tap any part to see what fails and what to check.',
    refs: ['Siemens 3WL instructions', 'Dimension drawing'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
