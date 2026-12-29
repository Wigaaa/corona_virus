(function () {
  const { heading: H, stepList: L, table: tbl, pageLink: A, sourceList } = ETO.ui;
  const TB = (h, r) => `<div class="v3-tb">${tbl(h, r)}</div>`;
  const OL = arr => `<ol class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ol>`;
  const M1 = '<b>3RT1</b>';
  const NOTE = `<p>The model follows one real contactor: <b>Siemens SIRIUS 3RT1054-1AP36, size S6, three poles, 55 kW and 115 A at 400 V (AC-3), with box terminals, a 220 to 240 V coil and one auxiliary switch block on each side</b>. The outside sizes come from the maker’s dimension drawing. The surface details follow the maker’s photo of the 3RT1056, which has the same size S6. The contacts, the magnet and the coil follow the drawings in the operating instructions. The maker gives no sizes for the inside, so they are measured from these drawings or estimated. Not shown by the maker, and therefore estimated: the armature, the return springs, the inside of the auxiliary switches, the number of steel plates in the arc chute, the small circuit in the coil head and all travel distances. The part that joins the front slides to the contact carrier is simplified. The inside is drawn in lighter colours than the black plastic of the real one, so that you can see it. The red faces are not on a real contactor: they show where it is cut open. Points marked ${M1} come from the maker’s documents and count for this type only. Everything else is common practice. The model was not made or checked by Siemens. The manual of your own contactor always governs. This page is for learning, not a work instruction.</p>`;
  const SHORT = `<p>Points marked ${M1} come from the maker’s documents and count for this type only. Everything else is common practice. The model and this page were not made or checked by Siemens. The manual of your own contactor always governs.</p>`;
  const SRC = [
    ['Siemens – SIRIUS 3RT1.5, 3RT1.6, 3RT1.7 contactors, sizes S6, S10, S12, Operating Instructions: safety, mounting, terminals, change of coil and contacts, tightening torques', 'https://cache.industry.siemens.com/dl/files/463/6015463/att_1117884/v1/556026010000_RS-AE_007_202210191127002042.pdf'],
    ['Siemens – Data sheet 3RT1054-1AP36, 11/2023: ratings, coil, operating times, auxiliary contacts, fuses', 'https://docs.rs-online.com/a7de/A700000008270594.pdf'],
    ['Siemens – Data sheet 3RT1054-1AP36, earlier edition with dimension drawing', 'https://docs.rs-online.com/fb1d/0900766b813eb179.pdf'],
    ['Siemens – Catalogue LV 1 T, 2011: photo of size S6, coil, auxiliary switches, positions of the terminals', 'https://cache.industry.siemens.com/dl/files/359/35554359/att_1038112/v1/LV1T_03_2011_10_en_129653222023918956.pdf'],
    ['Siemens – SIRIUS System Manual, section 3.5.4 “Changing the contact pieces”', 'https://cache.industry.siemens.com/dl/files/153/24166153/att_82635/v1/contact_replacement.pdf'],
    ['Siemens – Spare parts for contactors, 05/2023: contact sets and arc chutes', 'https://cache.industry.siemens.com/dl/files/872/109799872/att_1142952/v1/Basic-information-Replacement-of-main-contacts-Contactors-EN.pdf'],
    ['Siemens – Catalogue chapter “Contactors”: order numbers of spare parts', 'https://assets.new.siemens.com/siemens/assets/api/uuid:2e16eb01-4de6-4ddd-9bbd-834cbc5978f4/chapter-2-contactors.pdf'],
    ['three.js – the free 3D library used to draw the model (MIT licence, © three.js authors)', 'https://threejs.org']];
  // part key, name, what it does, what fails, what to check
  const PARTS = [
    ['box', 'Box terminals', `Clamp the main cables without a cable lug: one cable of 16 to 70 mm² in each (${M1}).`, 'Loose clamp screw, or strands left outside: heat.', `Hexagon key 4 mm, 10 to 12 Nm, strip 20 mm of the insulation (${M1}). Pull on the cable after tightening.`],
    ['front', 'Front plate & slides', `Covers the arc chute. One 4-pole or up to four 1-pole auxiliary switch blocks can be snapped onto the window (${M1}). The four slides behind it move with the contacts and drive these blocks.`, 'Cracked plate, or a block that is not snapped in fully: wrong signal.', 'Look for cracks and soot. Pull lightly on each block: it must sit firmly.'],
    ['chute', 'Arc chute', 'When the contacts open, an arc burns between them. Steel plates in the chute split the arc into short pieces and cool it until it goes out.', 'Burnt plates, broken walls, or a chute left off after work.', `Two screws in the front hold it: 0.8 to 1.1 Nm (${M1}). Look for burnt plates and soot. <b>Never switch the contactor on without its chute.</b>`],
    ['term', 'Main terminals', `Flat bars with a hole. The supply goes to 1 L1, 3 L2, 5 L3 at the top, the motor to 2 T1, 4 T2, 6 T3 at the bottom. Without box terminals, cable lugs are bolted on with M8 screws: 10 to 14 Nm (${M1}).`, 'Loose or dirty joint: heat, brown or blue colour, melted plastic.', `Scan the joints under load: ${A('condition.html', 'Thermography & Condition Monitoring')}. Tighten only with the board dead.`],
    ['fixed', 'Fixed contacts', 'Two for each pole. A copper strip bent like a U, with a silver tip. One screw between the two legs holds it on the terminal bar.', 'Worn or burnt silver, loose screw: hot contact, uneven currents.', `Compare all six tips. Screw 2.2 to 3.0 Nm (${M1}). Change them only as a full set, together with the moving contacts.`],
    ['moving', 'Moving contacts', 'One copper bridge for each pole with a silver tip at both ends. It opens the circuit at two places at once.', 'Worn tips, or tips welded together after a short circuit or fast switching on and off.', 'Dark, rough silver is normal. Silver worn away to the copper is not. Do not file silver contacts.'],
    ['carrier', 'Contact carrier with springs', 'Plastic part that joins the armature to all three bridges. A steel clip with a spring presses each bridge on. After the tips touch, the carrier moves on a little and loads these springs: this gives the contact force.', 'Weak spring or broken clip: hot contact, chatter. Dust or damage: the carrier sticks.', 'With the supply off and the chute removed, push the carrier in by hand: it must move freely and spring back at once.'],
    ['spring', 'Return springs', 'Push the carrier to the front when the coil has no voltage. So the contactor opens by itself when the control voltage is lost.', 'Broken or tired spring: slow opening, long arc, burnt contacts.', 'Listen: it must open with one clear click. Slow or in two steps: take it out of service.'],
    ['arm', 'Armature', 'The moving half of the magnet. The coil pulls it against the core and it takes the carrier along.', 'Rust, dirt or a piece of plastic on the face: it does not close fully, hums and heats the coil.', 'Faces clean, dry and flat. No grease, no filing.'],
    ['core', 'Magnet core', 'The fixed half of the magnet, stacked from thin steel sheets in the shape of an E. The coil sits on the middle leg.', 'Dirty or rusty faces, broken plastic holder.', 'Clean the three faces with a dry cloth. Look for rust and loose rivets.'],
    ['coil', 'Coil', `Makes the magnetic field. It works with AC and with DC. It takes much more power to pull in than to hold (${M1}).`, 'Burnt winding: wrong voltage, or a contactor that cannot close fully.', 'Dead and disconnected: look for brown plastic and a burnt smell. Compare the type plate voltage with the voltage in the control circuit.'],
    ['cterm', 'Coil terminals A1 & A2', 'The control voltage goes on here. Voltage on: the contactor closes. Voltage off: it opens.', 'Loose wire: chatter, or it drops out.', `Measure the voltage here while the coil is on. Screws 0.8 to 1.2 Nm, strip 10 mm (${M1}).`],
    ['aux', 'Auxiliary switch blocks', `Small contacts for the control circuit. Left: NC 21-22 and NO 13-14. Right: NC 31-32 and NO 43-44. When the contactor closes, the NC contacts open first, then the NO contacts close (${M1}).`, 'Dirty or broken contact: it does not hold itself, wrong lamp, no interlock.', `Test each contact in both positions with the control circuit dead. Fuse not bigger than 10 A gG (${M1}).`],
    ['block', 'Contact housing', 'Holds the terminals and the fixed contacts. Walls keep the three poles apart.', 'Cracks, soot, metal dust: a path for a flashover.', 'Vacuum the dust out, do not blow it into the contacts. Black tracks or cracks: replace the contactor.'],
    ['base', 'Base', `Holds the magnet and fixes the contactor to the plate. Keep 10 mm free above and below and 20 mm in front (${M1}).`, 'Loose fixing screw: noise and vibration. Blocked vents: heat.', 'Screws tight, vents free of dust, nothing pushed against the coil head.']
  ];
  const S = [];
  S.push(['model', '🧊', '3D model', () => ETO.v3d.model(MODEL) +
    `<p>🔧 Find faults around this kind of contactor yourself: ${A('startsim.html', 'Motor Starter Fault Finding Simulator')}.</p><p>The circuits around a contactor, step by step: ${A('starters.html', 'Motor Starters')}. The relay that hangs under it: ${A('overload3d.html', 'Overload Relay 3D Model')}. The motor behind it: ${A('motor3d.html', 'Induction Motor 3D Model')}.</p>` + NOTE]);
  S.push(['parts', '🧩', 'Parts & checks', () =>
    '<p>The same parts as in the 3D model, in one list. <b>Before any check inside:</b> stop the motor, switch off and lock the main supply <b>and</b> the control supply, put up the tag, and prove dead at the main terminals, at A1 and A2 and at the auxiliary contacts. The control voltage often comes from another place and can stay live when the main switch is off.</p>' +
    '<div class="v3-parts">' + PARTS.map(([, n, a, b, c], i) => `<section><h4><i>${i + 1}</i>${n}</h4><p>${a}</p><div><p><em>What fails</em>${b}</p><p><em>What to check</em>${c}</p></div></section>`).join('') + '</div>' + NOTE]);
  S.push(['data', '📋', 'Data & torques', () =>
    '<p>For the 3RT1054-1AP36 only. Other contactors have other numbers, even in the same size.</p>' +
    H('Motor duty (AC-3)') + TB(['Voltage', 'Current', 'Motor'], [['230 V', '115 A', '37 kW'], ['400 V', '115 A', '55 kW'], ['500 V', '115 A', '75 kW'], ['690 V', '115 A', '110 kW'], ['1000 V', '53 A', '75 kW']]) +
    H('Other duties') + TB(['Duty', 'Current', 'Note'], [['AC-1, heaters and similar', '160 A', 'at 40 °C, up to 690 V. At 60 °C: 140 A'], ['AC-4, inching and reversing', '97 A', 'at 400 V'], ['AC-4, for about 200,000 operations', '54 A', 'at 400 V']]) +
    '<p>AC-4 is hard work for the contacts: the contactor switches the high starting current off again and again. The same contactor then lasts much shorter, or may carry much less.</p>' +
    H('Coil 220 to 240 V') + TB(['Item', 'Value', 'Note'], [['Supply', 'AC 50/60 Hz or DC', 'the same coil for both'], ['Works from', '0.8 × 220 V to 1.1 × 240 V', '176 V to 264 V, calculated'], ['Pull in, AC', '250 to 300 VA', 'only a moment'], ['Hold, AC', '4.8 to 5.8 VA', 'as long as it is on'], ['Pull in / hold, DC', '360 W / 5.2 W', 'at the highest voltage'], ['Surge protection', 'Varistor', 'built in']]) +
    H('Times and life') + TB(['Item', 'Value', 'Note'], [['Closing delay', '20 to 95 ms', 'voltage on, until closed'], ['Opening delay', '40 to 60 ms', 'voltage off, until open'], ['Arc', '10 to 15 ms', 'after the contacts part'], ['Mechanical life', '10 million', 'operations, typical'], ['Most often (AC-3)', '1,000 per hour', 'AC-4: 130 per hour']]) +
    H('Fuses in front of it') + TB(['Purpose', 'gG fuse', 'After a short circuit'], [['Coordination type 1', '355 A', 'may be damaged: check, repair or change it'], ['Coordination type 2', '250 A', 'can be used again, light welding possible'], ['Auxiliary contacts', '10 A', '']]) +
    '<p>These are the values of the data sheet of 2023. The catalogue of 2011 prints 315 A for type 2: use the newest sheet of your contactor.</p>' +
    H('Tightening torques') + TB(['Screw', 'Torque', 'Tool'], [['Arc chute, 2 screws', '0.8 to 1.1 Nm', 'Pozidriv 2'], ['Fixed contacts, 6 screws', '2.2 to 3.0 Nm', 'not printed: look at the screw head'], ['Box terminal', '10 to 12 Nm', 'hexagon key 4 mm'], ['Bar with cable lug, M8 × 25', '10 to 14 Nm', 'to fit the screw head'], ['A1, A2 and auxiliary', '0.8 to 1.2 Nm', 'Pozidriv 2']]) +
    '<p>Source: Siemens data sheet 11/2023 and operating instructions. The words behind the two coordination types are a short explanation in common use, not a quote from Siemens or from the standard.</p>' + SHORT]);
  S.push(['service', '🛠️', 'Inspect & repair', () =>
    '<p>⚠️ <b>“Turn off and lock out all power supplying this device before working on this device.”</b> So begin the operating instructions of Siemens. Only an authorised electrician may do this work.</p>' +
    H('Make it safe first') + OL(['Stop the motor in the normal way.', 'Switch off the main supply of this starter.', 'Switch off the control supply too. It may come from another panel. Heaters in the motor can also have their own supply.', 'Lock both switches and put up the tag.', 'Prove dead with a tested voltage tester: L1, L2, L3, T1, T2, T3, then A1, A2 and all auxiliary terminals.', 'Test the tester again on a known live point.']) +
    H('Look at the contacts') + OL([
      `Loosen the two screws in the front plate and take the arc chute off (${M1}).`,
      'Look at all twelve silver tips. Compare them with each other. Dark and slightly rough silver is normal.',
      'Change the set when silver is worn through to the copper, when tips are cracked or welded, or when one pole is worn much more than the others.',
      'Look into the chute: burnt plates, broken walls, metal drops.',
      'Push the carrier in by hand: free movement, quick return, all three bridges touch at the same time.',
      `Put the chute back: 0.8 to 1.1 Nm (${M1}).`]) +
    '<p>The documents used here give no wear limit in millimetres. After a short circuit always look at the contacts before you switch on again.</p>' +
    H('Change the contacts') + `<p>The set has 3 moving and 6 fixed contacts: 3RT1954-6A. From the maker’s manual (${M1}):</p>` + OL([
      'Loosen the two screws in the front plate and remove the arc chute. Turn only these two: the maker’s drawing crosses out the others.',
      'Tip the moving contact gently upwards and pull it out.',
      'Loosen the screws of the two fixed contacts of this pole and take the old contacts out.',
      'Push the new fixed contacts in and screw them down: 2.2 to 3.0 Nm.',
      'Push the new moving contact in under the clip.',
      'Do the same on the other poles, then put the arc chute back and tighten its two screws: 0.8 to 1.1 Nm.']) +
    `<p><b>When you change the contacts for the third time, change the arc chute too</b> (3RT1954-7A). A newer leaflet of 05/2023 says after 3 to 4 changes. Then push the carrier in by hand a few times before the supply comes back.</p>` +
    H('Change the coil') + `<p>For the coil without extra electronics, as in this model. From the drawings in the operating instructions (${M1}):</p>` + OL([
      'Check the new coil: same size, right voltage. For 220 to 240 V: 3RT1955-5AP31.',
      'Take the wires off A1 and A2 and mark them.',
      'Push the slide at the back of the coil head to release the coil.',
      'Put a screwdriver into the notch in the front of the head and lever the coil up a little.',
      'Pull the coil up by hand, then swing it forward off the core.',
      'Look at the faces of the core: clean and dry.',
      'Put the new coil over the core and push it down.',
      'Push the slide back until it clicks. If it does not click, the coil is not fully down.',
      'Connect A1 and A2: 0.8 to 1.2 Nm.']) +
    H('Faults') + TB(['What you see', 'Likely reason', 'First check'], [
      ['Does not pull in', 'No control voltage, open interlock, burnt coil', 'Voltage at A1 and A2 while the start signal is on'],
      ['Pulls in, drops out when you let go of START', 'NO contact 13-14 does not close, or its wire is loose', 'Contact 13-14 and its two wires'],
      ['Chatters', 'Control voltage too low, loose wire, voltage falls when the motor starts', 'Voltage at A1 and A2 at the moment of closing: at least 176 V for this coil'],
      ['Hums, coil gets hot', 'Armature not fully closed: dirt on the magnet, wrong coil', 'Faces of the magnet, voltage on the coil plate'],
      ['Motor still runs after STOP', '<b>Welded contact</b>', 'Switch off and lock the main supply at once. Do not hit the contactor'],
      ['One terminal hot', 'Loose screw, or worn contact in this pole', 'Torque, then the silver tips of this pole'],
      ['Motor hums and does not turn', 'One phase missing', 'Three voltages at T1, T2, T3, then fuses and contacts'],
      ['Contacts wear fast', 'Inching, wrong size, chatter', 'Number of starts, duty AC-3 or AC-4']]) +
    '<p>Welded contacts: do not break them apart and use them again. Find the reason first: short circuit, chatter, or a motor that is too big. Then change the full contact set.</p>' + SHORT]);
  S.push(['sources', '🔗', 'Sources', () => sourceList(SRC) + NOTE]);

  // ---------- the model: X = width (seen from the front), Y = height, Z towards the viewer ----------
  // All numbers below are millimetres of the real contactor; U makes them model units (1 unit = 40 mm).
  // X = 0 middle of the contactor, Y = 0 lower end of the base, Z = 0 mounting plate.
  const U = 1 / 40, CX = 46.2; // the cut-open view ends at x = CX, just inside the right housing wall
  const look = (l, c) => ({ look: l, c });
  const BLK = look('plastic', 0x232223), BLK2 = look('plastic', 0x201f1f), DEEP = look('plastic', 0x08090a), FRAME = look('plastic', 0x3b3735), MATT = look('rubber', 0x181718), GREY = look('plastic', 0xc0c3bf), GREY2 = look('plastic', 0xb4b8b5), TEAL = look('plastic', 0x6db1ab),
    ZINC = look('zinc', 0xd2d6da), CAGE = look('galv', 0x9aa1a6), DARK = look('galv', 0x4a4e52), TIN = look('bare', 0xd3d2cc), STEEL = look('galv', 0xb3b9bd),
    // the inside is drawn in lighter greys than the real black plastic, so that it can be seen
    INN = look('plastic', 0x63666b), CARR = look('plastic', 0x4c4e52), FIB = look('plastic', 0xa59a86), CU = look('bare', 0xc07a45), AG = look('bare', 0xeeeeea), LAM = look('lam', 0xbcc3c7), SHEET = look('bare', 0xd2d7da), WIND = look('wind', 0xb0602c), FORM = look('plastic', 0xd8d2c0), SPR = look('zinc', 0xe0e3e6);
  const PX = [-37, 0, 37]; // poles
  const ZF = y => 170 - 2.8 * ((y - 79.6) / 53.5) ** 2; // curved front face
  const sans = (g, px, t, x, y, c = '#2b2e31', al = 'left', w = 400) => { g.font = `${w} ${px}px Arial, Helvetica, sans-serif`; g.textAlign = al; g.textBaseline = 'middle'; g.fillStyle = c; g.fillText(t, x, y); };

  function build(K) {
    const { T, rr, ell, round } = K;
    const M = g => { g.scale(U, U, U); if (g.userData.ends) g.userData.ends = g.userData.ends.map(([p, r]) => [p.map(v => v * U), r * U]); return g; };
    const sz = (...a) => M(K.sz(...a)), sx = (...a) => M(K.sx(...a)), slab = (...a) => M(K.slab(...a)), rbox = (...a) => M(K.rbox(...a)), box = (...a) => M(K.box(...a)), rod = (...a) => M(K.rod(...a)), tube = (...a) => M(K.tube(...a));
    const rect = (x0, y0, x1, y1, r = 0) => rr((x0 + x1) / 2, (y0 + y1) / 2, x1 - x0, y1 - y0, r);
    // a piece from x0 to x1: whole, and cut open at CX when it reaches past it
    const put = (g, c, x0, x1, mk) => { if (x1 <= CX + 0.01) { g.add(mk(x0, x1), c); return; } g.add(mk(x0, x1), c, 'f'); if (x0 >= CX - 0.5) return; const q = mk(x0, CX); q.userData.cutX = CX * U; g.add(q, c, 'c'); };
    const wall = (g, c, x0, x1, out, holes = [], b = 0.4) => put(g, c, x0, x1, (a, e) => sx(out, holes, a, e - a, Math.min(b, (e - a) * 0.4)));
    const bar = (g, c, x0, y0, z0, x1, y1, z1, b = 0) => put(g, c, x0, x1, (a, e) => b ? rbox(a, y0, z0, e, y1, z1, b) : box(a, y0, z0, e, y1, z1));
    const in1 = (hs, e) => hs.filter(q => Math.max(...q.map(p => p[0])) < e - 0.3); // openings left of the cut
    const lie = (g, c, x0, x1, z0, z1, y0, y1, holes = [], b = 0) => put(g, c, x0, x1, (a, e) => slab(rect(a, z0, e, z1), y0, y1 - y0, b, in1(holes, e)));
    const stand = (g, c, x0, x1, y0, y1, z0, z1, holes = [], b = 0) => put(g, c, x0, x1, (a, e) => sz(rect(a, y0, e, y1), in1(holes, e), z0, z1 - z0, b));
    // pan-head screw with cross recess (PZ), looking to the front; md: 'f' when it sits on the part that is cut away
    const pz = (g, x, y, z, r, h, md = x > CX ? 'f' : undefined) => { g.add(rod('z', r, x, y, z, h * 0.62, 26), ZINC, md); g.add(rod('z', r, x, y, z + h * 0.62, h * 0.38, 26, r * 0.8), ZINC, md); const f = z + h, l = r * 1.04, w = r * 0.24; g.add(box(x - l / 2, y - w / 2, f - h * 0.3, x + l / 2, y + w / 2, f + 0.05), DEEP, md); g.add(box(x - w / 2, y - l / 2, f - h * 0.3, x + w / 2, y + l / 2, f + 0.06), DEEP, md); };
    // spring along z with n turns; both ends are ground flat
    const helix = (x, y, z0, z1, R, r, n) => { const P = [], N = n * 12; for (let i = 0; i <= N; i++) { const t = i / N, a = t * n * 2 * Math.PI, e = 0.9 / n, h = t < e ? 0 : t > 1 - e ? 1 : (t - e) / (1 - 2 * e); P.push([x + R * Math.cos(a), y + R * Math.sin(a), z0 + r + (z1 - z0 - 2 * r) * h]); } return tube(P, r, N * 1.5 | 0, 6); };
    // a piece cut open at its own plane c
    const putAt = (g, c, cx, x0, x1, mk) => { if (x1 <= cx + 0.01) { g.add(mk(x0, x1), c); return; } g.add(mk(x0, x1), c, 'f'); if (x0 >= cx) return; const q = mk(x0, cx); q.userData.cutX = cx * U; g.add(q, c, 'c'); };
    const barAt = (g, c, cx, x0, y0, z0, x1, y1, z1) => putAt(g, c, cx, x0, x1, (a, e) => box(a, y0, z0, e, y1, z1));
    // printing on the plastic: only the letters are drawn, the rest stays clear
    const ink = (g, id, x0, y0, x1, y1, k, draw, o = {}) => { const w = x1 - x0, h = y1 - y0, l = Object.assign(K.label(id, w * k / 900, h * k / 900, (c, W, Hh) => { c.clearRect(0, 0, W, Hh); draw(c, k, (x, y) => [(x - x0) * k, (y1 - y) * k]); }), { ink: true }), n = o.bend ? 24 : 1, q = new T.PlaneGeometry(w, h, 1, n);
      if (o.bend) { const p = q.attributes.position, m = q.attributes.normal; for (let i = 0; i < p.count; i++) { const y = p.getY(i) + (y0 + y1) / 2, d = -5.6 * (y - 79.6) / 53.5 ** 2, s = Math.hypot(1, d); p.setZ(i, o.bend(y)); m.setXYZ(i, 0, -d / s, 1 / s); } }
      if (o.side) q.rotateY(o.side * Math.PI / 2); q.translate(o.side ? o.x : (x0 + x1) / 2, (y0 + y1) / 2, o.side ? o.z : (o.z || 0)); q.userData.uv = [1, 1]; g.add(M(q), l, o.md); };

    // ---------- movement: closing moves the carrier towards the mounting plate ----------
    // STR = whole stroke, GAP = way until the main contacts touch, the rest is overtravel (estimated)
    const STR = 7.5, GAP = 5, NCW = 2, NOW = 4.5, go = (o, mm) => { o.position.z -= mm * U; };
    // spring between z0 and z1 (rest): the ends move by m0 and m1 millimetres
    const press = (z0, z1, m0, m1) => (o, s) => { const a = z0 + m0(s), k = (z1 + m1(s) - a) / (z1 - z0); o.scale.z = k; o.position.z += (a - k * z0) * U; };
    const ZX = { front: 5.5, chute: 4.5, moving: 3.35, fixed: 2.8, term: 2.25, block: 1.5, carrier: 0, spring: -0.3, arm: -0.55, core: -0.95, base: -1.95 };

    // ---------- 1 base: black, open at the top for the coil, two mounting holes (upper right, lower left) ----------
    const ba = K.group('base', [0, 0, ZX.base]);
    const vent = (y, z0, z1) => rect(z0, y - 1.02, z1, y + 1.02, 0.5);
    const VS = [vent(109.2, 2.5, 21.7), vent(104.1, 5, 24), vent(100, 5, 24), vent(95.9, 5, 24), vent(63.7, 5, 32), vent(59.6, 5, 32), vent(55.5, 5, 32), vent(50.4, 2.5, 21.7)], REC = rect(3.8, 69, 48.7, 88, 0.6);
    // side walls with foot, shoulders and (right side only) the ear; ch = small chamfers at the marked corners
    const ch45 = q => round(q, 1), back = [[0, 113.1], [2.5, 113.1], [2.5, 105.5], [0, 105.5], [0, 54.3], [2.5, 54.3], [2.5, 46.3], [0, 46.3]], sho = [[7.8, 17.5], [78, 17.5, 0.5], [78, 31.5], [74, 31.5], [74, 39.8], [78, 39.8], [78, 45.4, 0.5], [59.4, 45.4], [59.4, 114.5], [78, 114.5, 0.5], [78, 119], [74, 119], [74, 128.3], [78, 128.3], [78, 134, 0.5]];
    const LW = ch45([[0, 0, 0.4], [7.8, 0, 0.4], ...sho, [72, 134], [72, 160.4, 0.8], [0, 160.4, 0.8], ...back]), RW = ch45([[0, 0, 0.4], [7.8, 0, 0.4], ...sho, [7.8, 134], [7.8, 159.6, 0.5], [0, 159.6, 0.9], ...back]);
    wall(ba, BLK, -60, -57.4, LW, [...VS, REC], 0.35);
    wall(ba, BLK, 57.4, 60, RW, [...VS, REC, rect(8.5, 121, 17, 127, 0.5), rect(8.5, 33.4, 17, 39.4, 0.5)], 0.35);
    [[-58.4, -57.5, 'a'], [57.5, 58.4, 'f']].forEach(([a, e, m]) => ba.add(sx(rect(3, 68.2, 49.5, 88.8), [vent(82.7, 5, 32), vent(78.4, 5, 32)], a, e - a), BLK, m)); // sunk field for the label
    // shoulders with the pockets of the four corner screws
    [true, false].forEach(up => [[-57.75, -50.1, 'a'], [50.1, 57.75, 'f']].forEach(([a, e, m]) => { ba.add(sx(ch45([[59.5, up ? 114.5 : 17.5], ...sho.slice(up ? 9 : 1, up ? 15 : 7), [59.5, up ? 134 : 45.4]]), [], a, e - a), BLK, m); pz(ba, Math.sign(a) * 55.3, up ? 123.6 : 35.7, 74, 3.3, 2.5); }));
    // back wall, foot, ear
    // the back wall is open beside the magnet: in the maker's photo daylight comes through the side vents
    const BW = [[0, 24.3], [4, 24.3], [4, 133.9], [0, 133.9], ...back]; wall(ba, BLK, -46.5, 46.4, BW, [], 0);
    [[-57.75, -46.5, 'a'], [46.4, 57.75, 'f']].forEach(([a, e, m]) => [[24.2, 30.5], [129.5, 133.7]].forEach(([p, q]) => ba.add(box(a, p, 0.02, e, q, 4), BLK, m)));
    stand(ba, BLK, -57.75, 57.75, 0, 24.3, 0, 7.8, [ell(-50, 14.9, 3.5, 3.5, 28)]);
    stand(ba, BLK, 40.85, 57.75, 133.6, 159.6, 0.02, 7.8, [ell(50, 144.9, 3.5, 3.5, 28)]);
    bar(ba, BLK, -57.7, 133.8, 0.01, 40.9, 141, 4);
    // right side: ledge with four vents, raised block beside the coil head
    lie(ba, BLK, 38.5, 57.77, 0.01, 77.6, 131.4, 133.988, [43.4, 47.5, 51.6, 55.6].map(x => rect(x - 1.15, 9.2, x + 1.15, 23.2, 0.5)));
    wall(ba, BLK, 38.6, 41, round([[0, 134], [74, 134], [74, 159.6, 0.6], [0, 159.6, 0.6]]), [], 0.3);
    lie(ba, BLK, 25.8, 38.8, 0.4, 72, 157, 159.3, [rect(33.6, 10.7, 36.4, 22.8, 0.4)]);
    bar(ba, BLK, 25.8, 134, 69.6, 38.8, 157, 71.9); bar(ba, BLK, 25.8, 134, 0.4, 38.8, 157, 3);
    // floor and the support behind the foot (its place is estimated: the front view does not show it, so it sits behind the middle terminal)
    bar(ba, BLK, -57.8, 17.5, 7.8, 57.8, 20.1, 77.4);
    ba.add(rbox(-8, 0.4, 7.7, 8, 17.6, 39.2, 0.4), BLK);

    // ---------- 2 contact housing: black, behind the arc chute ----------
    const bl = K.group('block', [0, 0, ZX.block]);
    const BO = round([[60.5, 18], [81.3, 18, 0.4], [82, 22.5], [92, 22.5, 0.4], [92.6, 24.8], [107.2, 24.8, 0.4], [107.2, 28.3], [112.7, 28.3, 0.4], [112.7, 131.1, 0.4], [107.2, 131.1], [107.2, 134.6, 0.4], [60.5, 134.6]], 1);
    const PINH = rect(97.5, 77, 110.5, 82.6, 0.4); wall(bl, BLK2, -49.8, -47.2, BO, [PINH]); wall(bl, BLK2, 47.2, 49.8, BO, [PINH]);
    const slotB = PX.map(x => rect(x - 9.2, 103, x + 9.2, 107.21));
    lie(bl, BLK2, -47.6, 47.6, 72.4, 107.2, 132, 134.6, slotB); lie(bl, BLK2, -47.6, 47.6, 92.6, 107.2, 24.8, 27.4, slotB);
    bar(bl, BLK2, -47.6, 22.5, 82, 47.6, 25.1, 92.6); bar(bl, BLK2, -47.6, 20.2, 60.5, 47.6, 22.8, 82);
    bar(bl, BLK2, -40.6, 134.6, 72.6, 40.6, 141, 81.6, 0.4); // edge under the coil head

    // ---------- 3 main terminals: flat bars 17 x 3 mm, hole 9 mm ----------
    const te = K.group('term', [0, 0, ZX.term]);
    PX.forEach(x => [1, -1].forEach(d => { const e = d > 0 ? 158.7 : 0.9, m = d > 0 ? 149.8 : 9.8, i = d > 0 ? 130.6 : 29; te.add(sz(round([[x - 8.5, Math.min(e, i), d > 0 ? 0 : 1], [x + 8.5, Math.min(e, i), d > 0 ? 0 : 1], [x + 8.5, Math.max(e, i), d > 0 ? 1 : 0], [x - 8.5, Math.max(e, i), d > 0 ? 1 : 0]]), [ell(x, m, 4.5, 4.5, 30), ell(x, d > 0 ? 138.6 : 21, 1.8, 1.8, 16)], 103.8, 3, 0.25), TIN); }));

    // ---------- 4 box terminals ----------
    // the lower block is the upper one turned upside down (y -> 159.6 - y); only the upper one can be seen from above
    [1, -1].forEach(d => {
      const g = K.group('box', [0, d * 1.15, ZX.term]), Y = y => d > 0 ? y : 159.6 - y, two = (a, b) => d > 0 ? [a, b] : [159.6 - b, 159.6 - a], F = y => 162.8 + (159.6 - y) * 0.129; // slanted front
      const ol = [[81.8, 138], [93, 138], [93, 135], [157, 135], [157, 138.6], [F(138.6), 138.6, 0.9], [F(159.6), 159.6, 1.1], [81.8, 159.6, 0.6]].map(p => [p[0], Y(p[1]), p[2] || 0]), O = round(d > 0 ? ol : ol.slice().reverse(), 1);
      wall(g, GREY, -50, -47, O, [], 0.6); wall(g, GREY, 47, 50, O, [], 0.6);
      // front wall with three holes for the hexagon key
      put(g, GREY, -47.62, 47.62, (a, e) => { const [p, q] = two(138.6, 159.6), s = sz(rect(a, p, e, q), PX.filter(x => x < e - 6).map(x => ell(x, Y(148.2), 3.05, 3.05, 26)), 0, 3.4); const v = s.attributes.position; for (let i = 0; i < v.count; i++) v.setZ(i, v.getZ(i) + (F(Y(v.getY(i) / U)) - 3.412) * U); s.computeVertexNormals(); return s; });
      const G1 = [-24.1, -12.9], G2 = [12.9, 24.1], P3 = [[-47.62, G1[0]], [G1[1], G2[0]], [G2[1], 47.62]], op = x => rect(x - 8.7, 92.8, x + 8.7, 123.2, 0.6);
      P3.forEach(([a, e], i) => { const [p, q] = two(156.6, 159.588); const b = i ? a + 1.7 : a; put(g, GREY, a, e, (m, n) => slab(i ? [[m, 81.8], [n, 81.8], [n, 159.6], [m, 159.6], [m, 158], [b, 158], [b, 154.4], [m, 154.4]] : rect(m, 81.8, n, 159.6), p, q - p, 0, [op(PX[i])].filter(h => h[0][0] < n - 9))); if (i) bar(g, DEEP, a - 0.3, d > 0 ? 156 : 0.5, 154.45, b - 0.02, d > 0 ? 159.1 : 3.6, 157.95); });
      [G1, G2].forEach(([a, e]) => { const [p, q] = two(153.4, 155.6), [p2, q2] = two(153.4, 159.4); lie(g, GREY, a - 0.01, e + 0.01, 81.8, 159.6, p, q, []); bar(g, GREY, a - 1.4, p2, 81.9, a - 0.02, q2, 159.5); bar(g, GREY, e + 0.02, p2, 81.9, e + 1.4, q2, 154.3); });
      // walls inside, floor, back
      { const [p, q] = two(138, 156.6); bar(g, GREY, -47.6, p, 81.9, 47.6, q, 84.6); PX.forEach(x => { [[x - 12.8, x - 11], [x + 11, x + 12.8]].forEach(([a, e]) => { if (e < 47.4 && a > -47.4) bar(g, MATT, a, ...(d > 0 ? [139.2, 91.4, e, q] : [p, 91.4, e, 20.4]), 159.4); }); bar(g, MATT, x - 9.4, p, 89.6, x + 9.4, q, 91.4); }); const [p1, q1] = two(135, 137.4); lie(g, MATT, -47.6, 47.6, 93.1, 132, p1, q1, PX.map(x => rect(x - 9.2, 102.6, x + 9.2, 108))); bar(g, GREY2, -47.6, d > 0 ? 135 : 21.2, 93.1, 47.6, d > 0 ? 138.4 : 24.6, 94.6); [[-46.95, -46.55], [46.55, 46.95]].forEach(([a, e]) => bar(g, MATT, a, ...(d > 0 ? [139.2, 91.4, e, q] : [p, 91.4, e, 20.4]), 159.4)); const [p3, q3] = two(135.2, 142.6); bar(g, MATT, -47.6, p3, 132.4, 47.6, q3, 133.6); const [p4, q4] = two(138.75, 139.3); bar(g, MATT, -47.4, p4, 133, 47.4, q4, 161.6); }
      // raised frame around each opening: closed at the front, short arms at the sides
      PX.forEach((x, i) => { const [p, q] = two(159.5, 161.4), a = x - 11.4 + (i ? 0 : -0.6), e = x + 11.4 + (i === 2 ? 0.6 : 0); bar(g, GREY, a, p, 123.4, e, q, 125.2, 0.3); bar(g, GREY, i === 2 ? e - 1.5 : a, p, 100, i === 2 ? e : a + 1.5, q, 123.8, 0.3); });
      // clamp around the terminal bar: steel cage, crosspiece of plastic, screw with hexagon socket and pressure piece; room for a cable in front of the bar and behind it
      PX.forEach(x => { const y = Y(148.2), [b0, b1] = two(140.4, 154.4), [r0, r1] = two(140.4, 157.7), [s0, s1] = two(157.7, 158.9), [f0, f1] = two(156, 158.6);  g.add(rod('z', 2.9, x, y, 109.6, 46, 24), ZINC); g.add(rod('z', 2, x, y, 155.62, 0.1, 6), DEEP); g.add(rbox(x - 6.4, y - 5, 107.8, x + 6.4, y + 5, 110, 0.4), ZINC);
        { const N = 12, th = i => (i / N - 0.5) * 1.75, C = [], D = []; for (let i = 0; i <= N; i++) { C.push([x + 10.6 * Math.sin(th(i)), 104.4 - 10.6 * Math.cos(th(i))]); D.unshift([x + 9.4 * Math.sin(th(i)), 104.4 - 9.4 * Math.cos(th(i))]); } g.add(slab([...C, ...D], r0, r1 - r0), DARK); g.add(slab([...C, ...D], s0, s1 - s0, 0.1), CAGE); g.add(slab([[x - 8.5, 93], [x + 8.5, 93], [x + 8.5, 97.4], ...C.slice(1, -1).reverse(), [x - 8.5, 97.4]], f0, f1 - f0), MATT); /* rounded back of the clamp */ } [[-10.6, -9.6], [9.6, 10.6]].forEach(([a, e]) => g.add(rbox(x + a, b0, 99.4, x + e, b1, 116, 0.3), DARK)); g.add(sz([[x - 10.6, b0], [x + 10.6, b0], [x + 10.6, b1], [x - 10.6, b1]], [ell(x, y, 3, 3, 20)], 113.2, 2.8, 0.3), DARK); });
    });

    // ---------- 5 arc chute (black) and its two screws ----------
    const ch = K.group('chute', [0, 0, ZX.chute]);
    const CO = round([[107.4, 24.8, 0.4], [161, 24.8], [161, 134.5], [107.4, 134.5, 0.4], [107.4, 131.3], [112.9, 131.3, 0.4], [112.9, 28.1, 0.4], [107.4, 28.1]], 1);
    wall(ch, BLK2, -49.7, -47.1, CO); wall(ch, BLK2, 47.1, 49.7, CO);
    bar(ch, BLK2, -47.5, 131.9, 107.45, 47.5, 134.5, 134); bar(ch, MATT, -47.5, 131.9, 134, 47.5, 134.45, 161); bar(ch, BLK2, -47.5, 24.8, 107.45, 47.5, 27.4, 161);
    [-18.9, 18.9].forEach(x => [[21.8, 24.9], [134.4, 137.5]].forEach(([a, e]) => ch.add(rbox(x - 5.7, a, 134.2, x + 5.7, e, 160.8, 0.3), MATT))); // ribs between the poles
    stand(ch, BLK2, -47.5, 47.5, 27.4, 131.9, 157.4, 160.95, [rect(-23.4, 63.6, 23.4, 97.8), ell(16.4, 102.9, 3, 3, 20), ell(-14.8, 56.1, 3, 3, 20)]);
    [[16.4, 102.9], [-14.8, 56.1]].forEach(([x, y]) => { ch.add(rod('z', 3.95, x, y, 160.95, 0.5, 30), DEEP); ch.add(rod('z', 2, x, y, 161.4, 1.6, 20), ZINC); pz(ch, x, y, 163, 3.45, 2.9); });

    // ---------- 6 front plate: light grey, slightly curved, window with four slides ----------
    const fr = K.group('front', [0, 0, ZX.front]);
    // cut every triangle into strips, so that the flat plate can follow the curve
    const strips = (g, dy) => { const n = g.index ? g.toNonIndexed() : g, p = n.attributes.position, q = n.attributes.normal, P = [], N = []; const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
      for (let i = 0; i < p.count; i += 3) { let t = [0, 1, 2].map(j => [p.getX(i + j), p.getY(i + j), p.getZ(i + j), q.getX(i + j), q.getY(i + j), q.getZ(i + j)]); const y0 = Math.min(...t.map(v => v[1])), y1 = Math.max(...t.map(v => v[1])); const cutAt = (poly, y, up) => { const o = []; poly.forEach((a, j) => { const b = poly[(j + 1) % poly.length], ia = up ? a[1] >= y : a[1] <= y, ib = up ? b[1] >= y : b[1] <= y; if (ia) o.push(a); if (ia !== ib) o.push(mix(a, b, (y - a[1]) / (b[1] - a[1]))); }); return o; };
        for (let k = Math.floor(y0 / dy); k * dy < y1; k++) { let s = t; if (k * dy > y0) s = cutAt(s, k * dy, true); if ((k + 1) * dy < y1) s = cutAt(s, (k + 1) * dy, false); for (let j = 1; j + 1 < s.length; j++) [s[0], s[j], s[j + 1]].forEach(v => { P.push(v[0], v[1], v[2]); N.push(v[3], v[4], v[5]); }); } }
      const o = new T.BufferGeometry(); o.setAttribute('position', new T.Float32BufferAttribute(P, 3)); o.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); o.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(P.length / 3 * 2), 2)); return o; };
    const HOLES = [rect(-22.9, 64.2, 22.9, 97.2), ell(16.4, 102.9, 3.95, 3.95, 32), ell(-14.8, 56.1, 3.95, 3.95, 32), rect(-22.6, 39.5, 21, 47.4)];
    put(fr, GREY, -49.7, 49.8, (a, e) => { let g = strips(K.sz(round([[a, 24.7, 1.3], [e, 24.7, 1.3], [e, 134.5, 1.3], [a, 134.5, 1.3]], 1), HOLES, 164.2, 5.8, 0.7), 6.2); const p = g.attributes.position, q = g.attributes.normal; for (let i = 0; i < p.count; i++) { const y = p.getY(i), z = p.getZ(i); if (z > 165) p.setZ(i, 165 + (z - 165) * (ZF(y) - 165) / 5); if (q.getZ(i) > 0.95) { const d = -5.6 * (y - 79.6) / 53.5 ** 2, s = Math.hypot(1, d); q.setXYZ(i, 0, -d / s, 1 / s); } } return M(g); });
    // behind it: rim with nine openings at the top and at the bottom (three for each pole)
    const comb = (a, e) => { const o = [[a, 24.7]], gp = []; PX.forEach(x => [-9.2, 0.2, 9.4].forEach(k => gp.push(x * 0.9 + k * 1.0 + (x > 0 ? 0.4 : x < 0 ? 0.6 : 0)))); const G = gp.filter(x => x + 2.2 < e - 0.4); G.forEach(x => o.push([x - 2.15, 24.7], [x - 2.15, 28.2], [x + 2.15, 28.2], [x + 2.15, 24.7])); o.push([e, 24.7], [e, 134.5]); G.slice().reverse().forEach(x => o.push([x + 2.15, 134.5], [x + 2.15, 131], [x - 2.15, 131], [x - 2.15, 134.5])); o.push([a, 134.5]); return o; };
    put(fr, GREY, -49.7, 49.8, (a, e) => sz(comb(a, e), HOLES, 161.05, 3.95));
    // window insert with four keyhole slots
    const SX = [-16.3, -5.4, 5.6, 16.5], slot = x => [[x - 2.5, 68.6], [x + 2.5, 68.6], [x + 2.5, 73.1], [x + 3.85, 73.1], [x + 3.85, 87.4], [x + 2.25, 87.4], [x + 2.25, 91.5], [x + 4.3, 91.5], [x + 4.3, 95.5], [x - 4.3, 95.5], [x - 4.3, 91.5], [x - 2.25, 91.5], [x - 2.25, 87.4], [x - 3.85, 87.4], [x - 3.85, 73.1], [x - 2.5, 73.1]];
    fr.add(sz(rect(-22.7, 64.4, 22.7, 97, 0.8), SX.map(slot), 165.6, 3.2, 0.3), FRAME); [-10.85, 0.1, 11.05].forEach(x => fr.add(box(x - 1.2, 64.6, 153.6, x + 1.2, 96.8, 165.7), DEEP));
    fr.add(sz(rect(-23, 64, 23, 97.4), [-19.1, 19.1].map(x => rect(x - 1.5, 76.6, x + 1.5, 81.6)), 140, 1), DEEP); fr.add(box(-22.85, 64.3, 141, -21.4, 97.1, 165.7), DEEP); fr.add(box(21.5, 64.3, 141, 22.85, 97.1, 165.7), DEEP); fr.add(box(-22.8, 64.35, 141, 22.8, 66, 165.7), DEEP); fr.add(box(-22.8, 96.2, 141, 22.8, 97.05, 165.7), DEEP);
    // the four slides hang on one strip and follow the contact carrier (the coupling is simplified)
    const sl = K.group('front', [0, 0, ZX.front]); sl.mv = (o, s) => go(o, STR * s.c);
    SX.forEach(x => sl.add(sx([[150.8, 76.3], [169.8, 76.3], [169.8, 80.5], [167.9, 81.8], [150.8, 81.8]], [], x - 2, 4, 0.25), FRAME)); sl.add(rbox(-20.6, 75.8, 149.2, 20.6, 82.2, 151, 0.2), FRAME);
    // label strip in two halves
    { const g = K.group('front', [0, 0, ZX.front]); g.add(box(-22.7, 39.4, 164.4, 21.1, 47.5, 165.2), GREY2); [[-20.6, -0.9], [-0.7, 19]].forEach(([a, e]) => g.add(rbox(a, 39.9, 165.2, e, 47.1, 166.9, 0.25), TEAL)); }
    // printing: terminal numbers, slide numbers, plate with field names and empty fields; plain bars where the maker’s name sits
    const PR = (g, k, p) => { const t = (s, x, y, mm, w = 400, al = 'left', c) => sans(g, mm * k, s, ...p(x, y), c, al, w), ln = (x0, y0, x1, y1, w = 0.18) => { g.strokeStyle = '#6d7276'; g.lineWidth = w * k; g.beginPath(); g.moveTo(...p(x0, y0)); g.lineTo(...p(x1, y1)); g.stroke(); };
      [['1 L1', -39.4, 128.6], ['3 L2', 0, 128.2], ['5 L3', 36.6, 128], ['2 T1', -39.4, 30.4], ['4 T2', 0, 30], ['6 T3', 36.6, 29.6]].forEach(([s, x, y]) => t(s, x, y, 3.3, 500, 'center'));
      g.fillStyle = '#8b9094'; g.fillRect(...p(-42.5, 121.9), 18.8 * k, 3.2 * k); g.fillStyle = '#a3a8ab'; g.fillRect(...p(25.4, 120.9), 14.4 * k, 3 * k);
      SX.forEach((x, i) => { t('' + (i + 1), x - 2.2, 111.6, 2.6, 400, 'center'); const [a, b] = p(x + 0.4, 112.2); g.fillStyle = '#2b2e31'; g.beginPath(); g.moveTo(a, b); g.lineTo(a + 0.75 * k, b + 1.1 * k); g.lineTo(a + 0.3 * k, b + 1.1 * k); g.lineTo(a + 0.3 * k, b + 2.3 * k); g.lineTo(a - 0.3 * k, b + 2.3 * k); g.lineTo(a - 0.3 * k, b + 1.1 * k); g.lineTo(a - 0.75 * k, b + 1.1 * k); g.fill(); });
      const X = -48.2; t('IEC 60947   VDE 0660', X, 102.2, 1.9); t('Ie AC-1 :', X, 98.6, 1.9); t('Ui :', -34.5, 98.6, 1.9); ln(X + 8.4, 97.5, -35.6, 97.5); ln(-31, 97.5, -25.6, 97.5);
      t('Ue   V', X, 92.6, 1.9); t('AC-3  kW', X, 89.8, 1.9); t('AC-3  A', X, 87, 1.9); [-38.8, -35.4, -32, -28.6].forEach(x => ln(x, 94, x, 85.6)); ln(X, 91.2, -25.6, 91.2, 0.1); ln(X, 88.4, -25.6, 88.4, 0.1); ln(X, 84.6, -25.6, 84.6);
      t('Us :', X, 81.6, 1.9); ln(X + 4.6, 80.4, -25.6, 80.4); t('SCPD', X, 75, 1.9); t('Type 1', X, 70, 1.9); t('Type 2', X, 66.8, 1.9); ln(-41.4, 77.4, -41.4, 64.8); ln(-34.6, 77.4, -34.6, 64.8); ln(X, 72.2, -25.6, 72.2); ln(X, 68.4, -25.6, 68.4, 0.1); g.lineWidth = 0.18 * k; g.strokeRect(...p(-32, 76.2), 5 * k, 2.2 * k); ln(-33.6, 75.1, -25.8, 75.1, 0.14);
      const R = 24.4; t('LISTED', R, 101.2, 1.9); t('IND. CONT. EQ.', R, 98.6, 1.7); [42.4, 46.6].forEach(x => { g.lineWidth = 0.2 * k; g.beginPath(); g.arc(...p(x, 100.4), 1.7 * k, 0, 7); g.stroke(); });
      ['V AC', '1 PH. HP', '3 PH. HP'].forEach((s, i) => t(s, R, 92.2 - i * 2.8, 1.9)); [34, 37.6, 41.2, 44.8].forEach(x => ln(x, 93.6, x, 85.2)); ln(R, 90.8, 48.2, 90.8, 0.1); ln(R, 88, 48.2, 88, 0.1);
      ['Max. fuse', 'Wire', 'Terminal kit', 'Torque'].forEach((s, i) => { t(s, R, 81.4 - i * 3.4, 1.9); ln(R + 11.6, 80.2 - i * 3.4, 48.2, 80.2 - i * 3.4); });
      t('Date', -20.4, 36, 1.9); ln(-15.6, 34.9, -5.6, 34.9); t('Type', 3.6, 36, 1.9); ln(8.6, 34.9, 19, 34.9); };
    [['pt', -44, 106, 44, 131, 20], ['pl', -48.6, 63.5, -24, 104.4, 30], ['pr', 24, 63.5, 48.6, 104.4, 30], ['pb', -44, 28, 44, 38, 22]].forEach(([id, a, b, c, d, k]) => ink(fr, id, a, b, c, d, k, PR, { bend: y => ZF(y) + 0.17 }));

    // ---------- 7 auxiliary switch blocks: 13-14 and 21-22 on the left, 31-32 and 43-44 on the right ----------
    const AO = round([[66, 49, 0.9], [67.4, 47.2, 0.5], [77.9, 47.2], [78.6, 46.4], [78.6, 41.3, 0.9], [80, 40, 0.6], [94.4, 40, 0.6], [96.1, 41.3, 0.9], [96.1, 46.6], [96.8, 47.2], [109.6, 47.2, 0.4], [110, 51.8], [135, 51.8, 1.4], [136.4, 53.4, 1], [136.4, 105.8, 1], [135, 107.4, 1.4], [110, 107.4], [109.6, 112.4, 0.4], [96.8, 112.4], [96.1, 113], [96.1, 118.3, 0.9], [94.4, 119.8, 0.6], [80, 119.8, 0.6], [78.6, 118.3, 0.9], [78.6, 113], [77.9, 112.4], [67.4, 112.4, 0.5], [66, 110.6, 0.9]]);
    // inside of the left block (seen in the cut view, cover off): NC 21-22 behind, NO 13-14 in front; the shapes inside are estimated
    const auxIn = (g, as) => { const m = 'c', XB = [-57.2, -53.8], bY = [[0, y => y], [1, y => 159.6 - y]];
      const O1 = [[67.2, 48.2], [79.6, 48.2], [79.6, 41.6], [88, 41.6], [88, 48.2], [97, 48.2], [97, 55.2], [125, 55.2], [125, 104.4], [97, 104.4], [97, 111.4], [88, 111.4], [88, 118], [79.6, 118], [79.6, 111.4], [67.2, 111.4]], O2 = [[68.4, 49.4], [80.8, 49.4], [80.8, 42.8], [86.8, 42.8], [86.8, 49.4], [95.8, 49.4], [95.8, 56.4], [123.8, 56.4], [123.8, 103.2], [95.8, 103.2], [95.8, 110.2], [86.8, 110.2], [86.8, 116.8], [80.8, 116.8], [80.8, 110.2], [68.4, 110.2]];
      g.add(sx(O1, [O2], -58.7, 7.3), GREY2, m); g.add(sx(O1, [PINH], -52.2, 0.75), GREY2, m);
      const st = (o, c = CU, q = g, x0 = XB[0], x1 = XB[1]) => bY.forEach(([, f]) => q.add(sx(f(0) ? o.map(([z, y]) => [z, f(y)]).reverse() : o, [], x0, x1 - x0, 0.08), c, m));
      // NO: terminal plate, strip and tip in front of the strip; NC: tip behind the strip
      st([[104.5, 84.6], [105.5, 84.6], [105.5, 91.4], [119, 91.4], [119, 97.4], [118, 97.4], [118, 92.4], [104.5, 92.4]]); st([[105.5, 85], [106.5, 85], [106.5, 88], [105.5, 88]], AG);
      st([[90, 84.6], [91, 84.6], [91, 105.6], [93.6, 105.6], [93.6, 109.8], [92.6, 109.8], [92.6, 106.6], [90, 106.6]]); st([[88.8, 85], [90, 85], [90, 88], [88.8, 88]], AG);
      [94, 65.6].forEach(y => g.add(rod('z', 1.5, -55.02, y, 116.2, 9.5, 14), ZINC, m)); [108.4, 51.2].forEach(y => g.add(rod('z', 1.4, -55.02, y, 90.6, 6.6, 14), ZINC, m));
      // slide with the two bridges and their springs
      as.add(rbox(-53.7, 77.4, 76.6, -52.6, 81.8, 119.8, 0.15), FRAME, m); [[76.6, 80], [89.4, 111], [118.6, 119.8]].forEach(([a, e]) => as.add(rbox(-57.6, 77.4, a, -53.6, 81.8, e, 0.2), FRAME, m));
      const no = K.group('aux', [-1.5, 0, ZX.block]), nc = K.group('aux', [-1.5, 0, ZX.block]); no.mv = (o, q) => go(o, Math.min(STR * q.c, NOW)); nc.mv = (o, q) => go(o, Math.max(0, STR * q.c - NCW));
      no.add(rbox(XB[0], 70.4, 111.9, XB[1], 88.8, 112.7, 0.12), CU, m); nc.add(rbox(XB[0], 70.4, 86.6, XB[1], 88.8, 87.4, 0.12), CU, m); st([[111, 85.2], [111.95, 85.2], [111.95, 87.8], [111, 87.8]], AG, no); st([[87.35, 85.2], [88.75, 85.2], [88.75, 87.8], [87.35, 87.8]], AG, nc);
      const s1 = K.group('aux', [-1.5, 0, ZX.block]), s2 = K.group('aux', [-1.5, 0, ZX.block]); s1.add(helix(-55.5, 79.6, 112.7, 118.6, 1.35, 0.26, 5), SPR, m); s2.add(helix(-55.5, 79.6, 80, 86.6, 1.35, 0.26, 5), SPR, m);
      s1.mv = press(112.7, 118.6, q => -Math.min(STR * q.c, NOW), q => -STR * q.c); s2.mv = press(80, 86.6, q => -STR * q.c, q => -Math.max(0, STR * q.c - NCW)); };
    [-1, 1].forEach(s => { const g = K.group('aux', [s * 1.5, 0, ZX.block]), md = s > 0 ? 'f' : 'a', cv = 'f', X = (x, t) => s > 0 ? x : -x - t;
      const pl = (x, t, o, h, c = GREY, b = 0.3, m = md) => g.add(sx(o, h || [], X(x, t), t, b), c, m), bx = (x0, y0, z0, x1, y1, z1, c = GREY, b = 0.25, m = md, q = g) => q.add(rbox(...(s > 0 ? [x0, y0, z0, x1] : [-x1, y0, z0, -x0]), y1, z1, b), c, m);
      pl(58.7, 1.3, AO, [rect(100.9, 96.2, 107.4, 103, 0.3), rect(100.9, 56.6, 107.4, 63.4, 0.3), rect(71.4, 106.2, 76.4, 110.4, 0.3), rect(71.4, 49.2, 76.4, 53.4, 0.3), rect(99.8, 76.2, 120.6, 83.4, 0.9)], GREY, 0.3, cv); pl(50.1, 1.3, AO, [PINH]);
      // body between the two side plates
      bx(51.3, 55.2, 97, 58.75, 104.4, 125, GREY2, 0, cv); bx(51.3, 48.2, 67.2, 58.75, 111.4, 97, GREY2, 0, cv); bx(51.3, 41.6, 79.6, 58.75, 118, 88, GREY2, 0, cv);
      g.add(sz(rect(s > 0 ? 51.3 : -58.75, 54.6, s > 0 ? 58.75 : -51.3, 105, 0.1), [94, 64.6].map(y => ell(s * 55.02, y, 3.3, 3.3, 28)), 124.9, 11.35, 0), GREY, md);
      [94, 64.6].forEach(y => { g.add(rod('z', 3.6, s * 55.02, y, 124.9, 0.35, 26), DEEP, md); pz(g, s * 55.02, y, 125.2, 2.8, 1.5, md); });
      // set-back terminals under the ribbed latches
      [[108.6, 1], [51, -1]].forEach(([y, u]) => { g.add(rod('z', 3, s * 55.02, y, 96.9, 0.4, 24), DEEP, md); pz(g, s * 55.02, y, 97.3, 2.5, 1.6, md); const y0 = u > 0 ? 112.7 : 45.5; bx(50.3, y0, 98, 59.8, y0 + 1.4, 109.8, GREY, 0.3); for (let i = 0; i < 7; i++) g.add(rod('x', 0.42, s > 0 ? 50.9 : -59.3, u > 0 ? y0 + 1.4 : y0, 99.6 + i * 1.5, 8.4, 6), GREY, md); bx(51.6, u > 0 ? 107 : 47.4, 108.6, 58.4, u > 0 ? 112.7 : 52.4, 109.5, GREY2, 0.2); });
      // small windows and the slide in the side
      bx(57.6, 77, 99.9, 58.76, 82.6, 120.4, DEEP, 0, cv); [[101, 96.4, 107.3, 102.8], [101, 56.8, 107.3, 63.2], [71.5, 106.3, 76.3, 110.3], [71.5, 49.3, 76.3, 53.3]].forEach(([z0, y0, z1, y1]) => bx(58, y0, z0, 58.8, y1, z1, DEEP, 0, cv));
      const as = K.group('aux', [s * 1.5, 0, ZX.block]); as.mv = (o, q) => go(o, STR * q.c); bx(58.8, 77.6, 107.6, 59.5, 82, 119.8, GREY2, 0.15, cv, as); if (s < 0) auxIn(g, as);
      const N = s > 0 ? ['31', '43', '44', '32'] : ['21', '13', '14', '22'];
      ink(g, 'auf' + s, s > 0 ? 51.4 : -58.6, 54.8, s > 0 ? 58.6 : -51.4, 104.8, 26, (c, k, p) => { const x = s * 55.02; [[N[0], 100.4], [N[1], 87.4], [N[2], 71.2], [N[3], 58.2]].forEach(([t, y]) => sans(c, 2.7 * k, t, ...p(x, y), '#2b2e31', 'center', 500)); c.strokeStyle = '#8b9094'; c.lineWidth = 0.16 * k; c.beginPath(); c.moveTo(...p(x, 84.6)); c.lineTo(...p(x, 74)); c.stroke(); }, { z: 136.42, md });
      ink(g, 'aus' + s, -15, 58, 15, 102, 15, (c, k, p) => { const f = (t, x, y) => { sans(c, 1.9 * k, t, ...p(x, y)); c.strokeStyle = '#7b8185'; c.lineWidth = 0.16 * k; c.beginPath(); c.moveTo(...p(x + 5.4, y - 1)); c.lineTo(...p(x + 12, y - 1)); c.stroke(); }; const x = s > 0 ? 1 : -14; c.fillStyle = '#8b9094'; c.fillRect(...p(x, 99), 12 * k, 2.2 * k); ['Type', 'Ith', 'Ue', 'Ie'].forEach((t, i) => f(t, x, 92 - i * 4)); }, { side: s, x: s * 60.16, z: 84, md: cv }); });

    // ---------- 8 coil: the head can be seen from outside ----------
    const co = K.group('coil', [0, 3.1, ZX.core]);
    // left cover with six vents (the base wall beside it stands 2 mm higher)
    co.add(slab(rect(-57.2, 0.7, -25.6, 71.6), 156.3, 2.5, 0.25, [0, 1, 2, 3, 4, 5].map(i => rect(-56.4 + i * 4.3, 3.8, -54.4 + i * 4.3, 19.8, 0.4))), BLK); co.add(rbox(-57.2, 134.4, 69.2, -25.6, 157.2, 71.6, 0.25), BLK); co.add(rbox(-57.2, 134.4, 0.7, -25.6, 157.2, 3.2, 0.2), BLK);
    // middle block: sides, top with a pocket, cut-out for the release slide at the back
    const CS = round([[0.7, 141.2], [69, 141.2], [69, 168.5], [60.4, 168.5], [60.4, 169.5], [0.7, 169.5, 0.6]]);
    [[-25.4, 2.4], [23, 2.4]].forEach(([x, t]) => co.add(sx(CS, [], x, t, 0.3), BLK));
    co.add(sz([[-23.2, 141.2], [23.2, 141.2], [23.2, 169], [13, 169], [13, 160], [-12.6, 160], [-12.6, 169], [-23.2, 169]], [], 0.8, 3.4), BLK);
    co.add(slab([[-23.3, 0.9], [-10.4, 0.9], [-10.4, 22.6], [11, 22.6], [11, 0.9], [23.3, 0.9], [23.3, 60.4], [-23.3, 60.4]], 166.6, 2.88, 0.2, [rect(-19.4, 27, 12.8, 55.4, 0.5)]), BLK);
    { const wl = (a, b, c, d2) => co.add(box(a, 158, b, c, 166.8, d2), BLK); const wm = (a, b, c, d2) => co.add(box(a, 158, b, c, 166.8, d2), MATT); wm(-20.6, 25.8, -19.4, 56.6); wm(12.8, 25.8, 14, 56.6); wm(-19.4, 25.8, 12.8, 27); wm(-19.4, 55.4, 12.8, 56.6); co.add(box(-20.6, 157, 25.8, 14, 158, 56.6), MATT); wl(-13.8, 4.2, -12.6, 23.6); wl(13, 4.2, 14.2, 23.6); wl(-12.6, 22.6, 13, 23.8); co.add(box(-12.6, 158.4, 4.2, 13, 159.6, 22.6), MATT); }
    // light-grey front with the screws of A1 and A2, grip ribs and a finger notch
    const RIB = []; for (let i = 0; i < 17; i++) { const y = 162.4 - i * 1.2, w = i < 11 ? 9.9 : 9.9 * Math.sqrt(1 - ((i - 10.4) / 7) ** 2); RIB.push([y, w]); }
    const DN = [[-3.2, 150.6], [3.2, 150.6], ...Array.from({ length: 9 }, (_, i) => [3.2 * Math.cos(i / 8 * Math.PI), 147.6 - 3.2 * Math.sin(i / 8 * Math.PI)])];
    co.add(sz(rect(-25.5, 141.2, 25.5, 169.5, 0.5), [ell(-18.4, 163, 3.3, 3.3, 28), ell(18.4, 163, 3.3, 3.3, 28), DN], 69, 2.9, 0.3), GREY);
    RIB.forEach(([y, w]) => { const pc = y < 151 && y > 143.9 ? [[-w, -3.6], [3.6, w]] : [[-w, w]]; pc.forEach(([a, e]) => { if (e - a > 0.6) co.add(rbox(a, y - 0.32, 71.7, e, y + 0.32, 72.3, 0.14), GREY); }); });
    co.add(box(-4, 143.6, 66.4, 4, 151.4, 66.8), BLK2);
    [[-25.4, -11.4], [13.9, 25.4]].forEach(([a, e]) => co.add(slab(rect(a, 60.45, e, 69.2), 168.55, 0.94, 0.15, [rect((a + e) / 2 - 4.1, 62.7, (a + e) / 2 + 4.1, 67.6, 0.2)]), GREY)); co.add(box(-23.2, 157, 60.6, 23.2, 157.8, 69), DEEP); co.add(box(-23.2, 157.8, 60.4, 23.2, 166.6, 60.9), BLK2);
    ink(co, 'coilp', -25, 158, 25, 169.2, 26, (g, k, p) => { sans(g, 2.3 * k, 'A1', ...p(-22.8, 167.2), undefined, 'center', 600); sans(g, 2.3 * k, 'A2', ...p(22.6, 167.2), undefined, 'center', 600); sans(g, 2 * k, 'Us', ...p(-13.4, 166.6)); sans(g, 2 * k, '50-60 Hz/DC', ...p(13.6, 166.6), undefined, 'right'); g.strokeStyle = '#7b8185'; g.lineWidth = 0.16 * k; g.beginPath(); g.moveTo(...p(-10.4, 165.7)); g.lineTo(...p(1, 165.7)); g.stroke(); }, { z: 72.06 });
    // terminals A1 and A2
    const ct = K.group('cterm', [0, 3.1, ZX.core + 0.9]);
    [-18.4, 18.4].forEach(x => { ct.add(rod('z', 3.6, x, 163, 66.6, 0.4, 26), DEEP); pz(ct, x, 163, 67, 2.75, 2.6); ct.add(rbox(x - 4.4, 159.4, 62.4, x + 4.4, 166.2, 63.6, 0.2), ZINC); ct.add(rod('z', 1.9, x, 163, 63.6, 3.2, 16), ZINC); });

    // ================= INSIDE =================
    // ---------- 9 contact housing inside: floor with the terminals, walls between the poles ----------
    const mir = o => o.map(([z, y]) => [z, 159.6 - y]).reverse(); // the lower half is the upper one turned upside down
    stand(bl, INN, -47.3, 47.3, 90.6, 132.2, 96.4, 99.8); stand(bl, INN, -47.3, 47.3, 27.2, 69, 96.4, 99.8);
    PX.forEach(x => { bar(bl, INN, x - 7.4, 97.6, 99.7, x + 7.4, 121.4, 109); bar(bl, INN, x - 7.4, 38.2, 99.7, x + 7.4, 62, 109); });
    const PW = [[99.7, 90.7], [123.1, 90.7], [123.1, 124.4], [127, 127.4], [127, 131.7], [107.4, 131.7], [107.4, 131.9], [99.7, 131.9]];
    [-18.5, 18.5].forEach(x => { bl.add(sx(PW, [], x - 1.1, 2.2, 0.2), INN); bl.add(sx(mir(PW), [], x - 1.1, 2.2, 0.2), INN); });
    [[-47, 'a'], [45.8, 'f']].forEach(([x, m]) => bl.add(sx([[99.7, 69.2], [131.5, 69.2], [131.5, 90.4], [99.7, 90.4], [99.7, 82.6], [110.5, 82.6], [110.5, 77], [99.7, 77]], [], x, 1.2, 0.2), INN, m));
    [[-49.7, 'a'], [47.3, 'f']].forEach(([x, m]) => bl.add(sx([[49.6, 46], [60.7, 46], [60.7, 114], [49.6, 114]], [], x, 2.4), BLK2, m)); // the side walls reach into the base
    // terminal bars inside: a step forward, then the seat for the fixed contact
    const JG = [[106.8, 131], [103.8, 130.2], [103.8, 129.8], [109.1, 122.3], [109.1, 98], [112.1, 98], [112.1, 123.5], [106.8, 131]].slice(1);
    PX.forEach(x => [JG, mir(JG)].forEach(o => te.add(sx(o, [], x - 7, 14, 0.2), TIN)));

    // ---------- 10 fixed contacts: copper strip bent to a U, silver tip, screw between the legs ----------
    const fx = K.group('fixed', [0, 0, ZX.fixed]);
    const arc = (cz, cy, r, a0, a1, n = 9) => Array.from({ length: n + 1 }, (_, i) => { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; return [cz + r * Math.cos(a), cy + r * Math.sin(a)]; });
    const UB = [...arc(118.45, 98.3, 6.3, 180, 360), ...arc(118.45, 98.3, 3.3, 360, 180)];
    PX.forEach(x => [1, -1].forEach(d => { const Y = y => d > 0 ? y : 159.6 - y, two = (a, b) => d > 0 ? [a, b] : [159.6 - b, 159.6 - a], pl = (a, b, z, hl, w) => { const [p, q] = two(a, b); fx.add(sz(rect(x - w, p, x + w, q), hl, z, 3), CU); };
      pl(98.29, 131.2, 121.75, [ell(x, Y(117.4), 4.4, 4.4, 26)], 7.6); pl(98.29, 127.4, 112.15, [], 7.6); fx.add(sx(d > 0 ? UB : mir(UB), [], x - 7.6, 15.2), CU);
      { const [p, q] = two(98.4, 108); fx.add(rbox(x - 4.85, p, 124.6, x + 4.85, q, 127.2, 0.35), AG); }
      fx.add(rod('z', 4.7, x, Y(117.4), 115.16, 0.9, 26), ZINC); fx.add(rod('z', 3.9, x, Y(117.4), 116, 2.5, 24), ZINC); fx.add(rod('z', 2.4, x, Y(117.4), 104, 11.3, 14), ZINC);
      [[3.1, 0.6]].forEach(([a, b], i) => fx.add(box(x - a, Y(117.4) - b, 118.2, x + a, Y(117.4) + b, 118.56 + i * 0.02), DEEP)); }));

    // ---------- 11 moving contacts: one bridge for each pole, pushed under the clip of the carrier ----------
    const mo = K.group('moving', [0, 0, ZX.moving]), way = s => Math.min(STR * s.c, GAP); mo.mv = (o, s) => go(o, way(s));
    const BR = [[134.7, 55], [135.2, 52.6], [136.7, 51], [138.2, 51], [137.3, 53.2], [136.7, 55.4], [136.7, 104.2], [137.3, 106.4], [138.2, 108.6], [136.7, 108.6], [135.2, 107], [134.7, 104.6]].reverse();
    PX.forEach(x => { mo.add(sx(BR, [], x - 6.2, 12.4), CU); [[-7, -6.19], [6.19, 7]].forEach(([p, q]) => mo.add(box(x + p, 67.6, 134.7, x + q, 91.6, 136.7), CU)); [98.2, 51.7].forEach(y => mo.add(rbox(x - 5, y, 132.2, x + 5, y + 9.7, 134.8, 0.35), AG)); [[-3, 88.6], [3, 88.6], [-3, 70.6], [3, 70.6]].forEach(([a, y]) => mo.add(rod('z', 0.8, x + a, y, 136.6, 0.3, 12), CU)); });

    // ---------- 12 contact carrier: cross beam, one tower for each pole with contact spring and clip ----------
    const ca = K.group('carrier', [0, 0, ZX.carrier]); ca.mv = (o, s) => go(o, STR * s.c);
    ca.add(sx([[80, 73], [81.6, 71.4], [95.6, 71.4], [95.6, 87.8], [81.6, 87.8], [80, 86.2]], [rect(82.6, 73.6, 92.6, 78.4, 0.8), rect(82.6, 80.8, 92.6, 85.6, 0.8)], -45.4, 90.8, 0.3), CARR);
    ca.add(rbox(-17, 71.4, 74.4, 17, 87.8, 80.2, 0.3), CARR); // to the holder of the armature
    PX.forEach(x => { const L = x > 30, cx = L ? x : 99, a = x - 8.4, e = x + 8.4; barAt(ca, CARR, cx, a, 71.4, 95.5, e, 87.8, 111); barAt(ca, CARR, cx, a, 85, 110.9, e, 87.8, 134.6); barAt(ca, CARR, cx, a, 71.4, 110.9, e, 74.2, 134.6); barAt(ca, CARR, cx, a, 74.1, 110.9, x - 5.4, 85.1, 134.6); barAt(ca, CARR, cx, x + 5.4, 74.1, 110.9, e, 85.1, 134.6); barAt(ca, CARR, cx, x - 5.5, 74.1, 132.1, x + 5.5, 85.1, 134.58); });
    [-18.5, 18.5].forEach(x => { ca.add(sx([[95.4, 72], [139.2, 72], [139.2, 87.2], [95.4, 87.2]], [], x - 0.9, 1.8, 0.2), CARR); ca.add(rbox(x > 0 ? 18 : -20, 77.4, 139, x > 0 ? 20 : -18, 80.9, 149.25, 0.2), CARR); });
    ca.add(rbox(-54, 78.1, 106, -45.2, 81.4, 109.4, 0.2), CARR); ca.add(rbox(45.2, 78.1, 106, 54, 81.4, 109.4, 0.2), CARR, 'f'); // pins for the side switches
    // clips of sheet steel: they hold the bridge and hang on the contact spring, so they move with the bridge
    const cl = K.group('carrier', [0, 0, ZX.carrier]); cl.mv = (o, s) => go(o, way(s));
    PX.forEach(x => { const m = x > 30 ? 'f' : 'a'; cl.add(sz(rect(x - 7.95, 74.2, x + 7.95, 85, 0.5), [rect(x - 3.9, 76.4, x + 3.9, 82.8, 0.3)], 136.85, 1.1, 0.15), STEEL); cl.add(sz(rect(x - 4.9, 75.4, x + 4.9, 83.8, 0.4), [rect(x - 3.9, 76.4, x + 3.9, 82.8, 0.3)], 137.9, 0.8, 0.15), STEEL); cl.add(box(x - 7.9, 76, 112.2, x - 7.1, 83.2, 137), STEEL); cl.add(box(x + 7.1, 76, 112.2, x + 7.9, 83.2, 137), STEEL, m); cl.add(rbox(x - 7.9, 76, 112, x + (x > 30 ? 5 : 7.9), 83.2, 113.4, 0.1), STEEL); });
    const cs = K.group('carrier', [0, 0, ZX.carrier]); cs.mv = press(113.4, 132.1, s => -way(s), s => -STR * s.c); PX.forEach(x => cs.add(helix(x, 79.6, 113.4, 132.1, 3.9, 0.62, 6), SPR));

    // ---------- 13 armature in its holder ----------
    const ar = K.group('arm', [0, 0, ZX.arm]); ar.mv = (o, s) => go(o, STR * s.c);
    const plate = (g, o, x, r) => { g.add(sx(o, [], -x + 0.6, 2 * x - 1.2, 0.15), LAM); [-x, x - 0.75].forEach(a => g.add(sx(o, [], a, 0.75, 0.15), SHEET)); r.forEach(([z, y]) => { g.add(rod('x', 1.9, x - 0.1, y, z, 0.7, 18, 1.7), ZINC); g.add(rod('x', 1.7, -x - 0.6, y, z, 0.7, 18, 1.9), ZINC); }); };
    plate(ar, round([[57.65, 41.1, 0.4], [70.15, 41.1, 0.4], [70.15, 118.1, 0.4], [57.65, 118.1, 0.4]], 2), 12, [[64, 47.4], [64, 79.6], [64, 111.8]]);
    ca.add(sz(round([[-17, 42], [17, 42], [17, 73.4], [40, 73.4, 2], [40, 85.8, 2], [17, 85.8], [17, 117.2], [-17, 117.2], [-17, 85.8], [-40, 85.8, 2], [-40, 73.4, 2], [-17, 73.4]], 3), [], 70.25, 4.3, 0.3), CARR);
    [[56, 64], [95, 103]].forEach(([a, e]) => [-14.6, 12.7].forEach(x => ca.add(rbox(x, a, 61, x + 1.9, e, 70.6, 0.2), CARR)));

    // ---------- 14 return springs: they push the carrier to the front ----------
    const rs = K.group('spring', [0, 0, ZX.spring]); rs.mv = press(49.1, 70.2, () => 0, s => -STR * s.c); [-34, 34].forEach(x => rs.add(helix(x, 79.6, 49.1, 70.2, 4.4, 0.7, 6), SPR));
    [-1, 1].forEach(s => { const a = s > 0 ? 28.6 : -57.5, e = s > 0 ? 57.5 : -28.6; bar(ba, INN, a, 73.6, 45.6, e, 85.6, 49); ba.add(rod('z', 3.4, s * 34, 79.6, 48.9, 2.6, 20, 2.9), INN); });

    // ---------- 15 magnet core: E shape of steel sheets, riveted, in its holder ----------
    const ce = K.group('core', [0, 0, ZX.core]);
    const EC = [[6, 41.1], [50, 41.1], [50, 53.6], [18.5, 53.6], [18.5, 67.6], [50, 67.6], [50, 91.6], [18.5, 91.6], [18.5, 105.6], [50, 105.6], [50, 118.1], [6, 118.1]];
    plate(ce, EC, 12, [[44, 47.4], [44, 79.6], [44, 111.8], [21.5, 47.4], [21.5, 79.6], [21.5, 111.8]]);
    barAt(ce, INN, 12.2, -14.8, 36.6, 4.15, 14.8, 122.6, 5.95); barAt(ce, INN, 12.2, -14.8, 36.6, 5.9, -12.15, 122.6, 16.6); barAt(ce, INN, 12.2, 12.21, 36.6, 5.9, 14.8, 122.6, 16.6); barAt(ce, INN, 12.2, -12.2, 36.6, 5.9, 12.2, 40.9, 26); barAt(ce, INN, 12.2, -12.2, 118.3, 5.9, 12.2, 122.6, 26);
    // holder above the core with two lugs, loop and the bar of the release slide (it stands behind the coil head)
    ce.add(sz(round([[-10, 122.4], [10.4, 122.4], [10.4, 166, 1], [-10, 166, 1]], 2), [rect(-6, 128, 6.4, 156, 1)], 4.6, 3.2, 0.3), INN); ce.add(rbox(-9.8, 162.4, 7.4, 10.2, 166, 11.4, 0.4), BLK);
    [[-22, -13], [13, 22]].forEach(([a, e]) => { ce.add(sz(rect(a, 124, e, 137, 0.6), [rect(a + 2.6, 127.6, e - 2.6, 133.4, 0.3)], 5.4, 3, 0.3), INN); }); ce.add(rbox(-22, 122.4, 5.4, 22, 125, 8.4, 0.3), INN);
    // loop over the upper leg, side pieces with a slot, bent top of the slide
    [-15.2, 13.6].forEach(x => ce.add(rbox(x, 118.4, 8, x + 1.6, 123, 36, 0.2), INN)); ce.add(rbox(-15.2, 118.4, 34.6, 15.2, 123, 36.2, 0.2), INN);
    [[-22, -15.6], [15.6, 22]].forEach(([a, e]) => { ce.add(sz(rect(a, 107.4, e, 126, 0.5), [rect(a + 2.4, 111, e - 2.4, 121, 0.4)], 13, 1.6, 0.2), INN); ce.add(rbox(a, 124.4, 5.4, e, 126, 14.6, 0.2), INN); });
    ce.add(sx([[7.5, 163], [5, 161.4], [4.8, 160.4], [3.2, 160.4], [3.2, 162.2], [6.4, 165.6], [7.5, 165.8]], [], -9.4, 19.2, 0.1), INN);
    // coil on its former: it slides over the middle limb
    const WX = 12.2, frm = (z0, t) => putAt(co, FORM, WX, -26.4, 26.4, (a, e) => { const cut = e < 20; return cut ? sz([[a, 54.1], [e, 54.1], [e, 66.9], [-12.5, 66.9], [-12.5, 92.3], [e, 92.3], [e, 105.1], [a, 105.1]], [], z0, t) : sz(rect(a, 54.1, e, 105.1, 1.5), [rect(-12.5, 66.9, 12.5, 92.3)], z0, t); });
    frm(18.9, 1.7); frm(48, 1.7);
    [[-26.4, 'a'], [21.4, 'f']].forEach(([x, m]) => [50.4, 101.4].forEach(y => co.add(rbox(x, y, 45.4, x + 5, y + 7.4, 49.9, 0.3), FORM, m))); // feet at the corners
    barAt(co, FORM, WX, -13.9, 92.3, 20.5, 13.9, 93.6, 48.1); barAt(co, FORM, WX, -13.9, 65.6, 20.5, 13.9, 66.9, 48.1); barAt(co, FORM, WX, -13.9, 66.8, 20.5, -12.5, 92.4, 48.1); barAt(co, FORM, WX, 12.5, 66.8, 20.5, 13.9, 92.4, 48.1);
    { const f = pts => M((q => { q.translate(0, 0, 20.7); return q; })(K.coil(pts, 27.2, 6, 0.3))); const sh = K.poly(round([[-24.4, 55.4, 7], [24.4, 55.4, 7], [24.4, 103.8, 7], [-24.4, 103.8, 7]], 6)), ho = new T.Path(); [[-13.95, 65.5], [-13.95, 93.7], [13.95, 93.7], [13.95, 65.5]].forEach(([x, y], i) => i ? ho.lineTo(x, y) : ho.moveTo(x, y)); ho.closePath(); sh.holes.push(ho); co.add(f(sh), WIND, 'f');
      co.add(f(K.poly([...round([[12.15, 103.8], [-24.4, 103.8, 7], [-24.4, 55.4, 7], [12.15, 55.4]], 6), [12.15, 65.5], [-13.95, 65.5], [-13.95, 93.7], [12.15, 93.7]])), WIND, 'c');
      // cut wires, row by row
      const wires = K.label('wires', 27 * 26 / 900, 10 * 26 / 900, (g, w, h) => { g.fillStyle = '#3a2314'; g.fillRect(0, 0, w, h); const n = 27, d = w / n, r = d * 0.44; for (let j = 0; j * d * 0.87 < h; j++) for (let i = 0; i <= n; i++) { const x = (i + (j % 2 ? 0 : 0.5)) * d, y = (j + 0.55) * d * 0.87, q = g.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r); q.addColorStop(0, '#f0b27c'); q.addColorStop(1, '#b8652f'); g.fillStyle = q; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } });
      [60.45, 98.75].forEach(y => { const q = new T.PlaneGeometry(27, 9.9); q.rotateY(Math.PI / 2); q.translate(12.26, y, 34.3); q.userData.uv = [1, 1]; co.add(M(q), wires, 'c'); }); }
    // legs between head and former, floor of the head
    barAt(co, BLK, WX, -25.4, 104.9, 26, -23.2, 141.6, 45); barAt(co, BLK, WX, 23.2, 104.9, 26, 25.4, 141.6, 45); co.add(box(-23.2, 141.3, 24, 23.2, 142.4, 68.8), BLK);
    // small circuit in the left part of the head (place and look estimated) and the leads from the winding to A1 and A2
    co.add(rbox(-54, 146, 23.4, -25.3, 147.4, 69.3, 0.1), look('pcb', 0x2f6b46)); co.add(rod('x', 5.4, -44, 153.4, 30, 3.4, 26), look('plastic', 0x2f6fb0)); [[-42.4, 27.6], [-42.4, 32.4]].forEach(([x, z]) => co.add(rod('y', 0.4, x, 145.4, z, 3.4, 8), ZINC));
    [[-33, 46.9, 50], [-37, 23, 26]].forEach(([x, z, zp], i) => { co.add(tube([[-19, 103.2, z], [-21.4, 105.6, z], [-25.6, 111, z], [-28.8, 119, z], [-30, 134, z + 1], [x, 144.6, zp], [x, 147.6, zp]], 0.75, 36, 8), look('plastic', i ? 0x2b4a8c : 0x9a2f28)); });
    [[-18.4, 56, 0], [18.4, 60, 1]].forEach(([x, z, i]) => co.add(tube([[-33 - i * 4, 147.6, z], [-33 - i * 4, 144.6, z], [-29, 140.2, z], [-10 * (1 - i) - 16 * (1 - i) + i * 8, 139.6, z + 2], [x - (i ? 3 : -1), 141, 60], [x, 150, 61.6], [x, 160.4, 61.7]], 0.75, 36, 8), look('plastic', i ? 0x2b4a8c : 0x9a2f28)));
    [-18.4, 18.4].forEach(x => co.add(rbox(x - 1.4, 158.6, 60.9, x + 1.4, 164.4, 62.5, 0.15), ZINC));

    // ---------- arc chute inside: walls between the poles, steel plates (number estimated) ----------
    const CW = [[123.5, 91], [139.7, 91], [139.7, 98], [157.5, 98], [157.5, 131.95], [127.5, 131.95], [127.5, 126.8], [123.5, 123.8]];
    [-18.5, 18.5].forEach(x => { ch.add(sx(CW, [], x - 1.1, 2.2, 0.2), INN); ch.add(sx(mir(CW), [], x - 1.1, 2.2, 0.2), INN); });
    PX.forEach(x => [1, -1].forEach(d => { const Y = y => d > 0 ? y : 159.6 - y; for (let i = 0; i < 7; i++) { const q = [[x - 8.9, Y(110.8)], [x - 3.4, Y(110.8)], [x, Y(116.6)], [x + 3.4, Y(110.8)], [x + 8.9, Y(110.8)], [x + 8.9, Y(131.4)], [x - 8.9, Y(131.4)]]; ch.add(sz(d > 0 ? q : q.slice().reverse(), [], 129.4 + i * 4, 1.2, 0.12), STEEL); }
      [[x - 9.95, 'a'], [x + 9, x > 30 ? 'f' : 'a']].forEach(([a, m]) => { const o = [[128, 109.8], [156.9, 109.8], [156.9, 131.7], [128, 131.7]]; ch.add(sx(d > 0 ? o : mir(o), [], a, 0.95), FIB, m); }); }));

    // ---------- current, control voltage, field and arc ----------
    const P = q => q.map(p => p.map(v => v * U)), low = q => q.map(([x, y, z]) => [x, 159.6 - y, z]).reverse(), CP = [0xf59e0b, 0x22c55e, 0xa855f7], BL = 0x38bdf8;
    PX.forEach((x, i) => { const e = x + 8.3, up = [[x, 212, 105.3], [x, 170, 105.3], [x + 2, 152, 107.6], [e, 141, 106.8], [e, 131.5, 105.3], [e, 122, 110.6], [e, 110, 112.8], [e, 97, 113.8], [e, 92.8, 118.4], [e, 96.5, 123], [e - 1.6, 103, 125.4]], th = [...up, [e - 1, 101.6, 130.4], [e, 88, 130.9], [e, 79.8, 130.9], [e, 71.6, 130.9], [e - 1, 58, 130.4], ...low(up)]; // on the right side of the copper, so that it can be seen
      K.lead('up' + (i + 1), P(up), CP[i], { r: 0.045 }); K.lead('ph' + (i + 1), P(th), CP[i], { r: 0.045, when: s => s.c > 0.66, run: true }); if (i === 2) K.lead('weld', P(th), 0xef4444, { r: 0.055, when: s => s.c > 0.6 }); });
    K.lead('ctl', P([[-18.4, 212, 88], [-18.4, 190, 84], [-18.4, 172, 78], [-18.4, 163, 72]]), BL, { r: 0.03, dash: 8 }); K.lead('ctl', P([[18.4, 163, 72], [18.4, 172, 78], [18.4, 190, 84], [18.4, 212, 88]]), BL, { r: 0.03, dash: 8 });
    [['mag0', 63.5, s => s.c < 0.5], ['mag1', 56.5, s => s.c >= 0.5]].forEach(([id, z, when]) => [1, -1].forEach(d => { const q = [[13, 85, 13], [13, 86, 30], [13, 86, z - 3], [13, 90, z], [13, 106, z], [13, 111.6, z - 3], [13, 111.8, 34], [13, 111, 14], [13, 106, 11.6], [13, 92, 11.6]]; K.lead(id, P(d > 0 ? q : q.map(([x, y, zz]) => [x, 159.6 - y, zz])), BL, { r: 0.028, dash: 22, when }); }));
    K.lead('seal', P([[-55.5, 118, 178], [-55.5, 97, 160], [-55.5, 94, 138], [-55.5, 93.2, 118], [-55.5, 91, 107], [-55.5, 86.4, 107], [-55.5, 79.6, 107.8], [-55.5, 73, 107], [-55.5, 68, 107], [-55.5, 66, 118], [-55.5, 65.6, 138], [-60, 64, 158], [-66, 76, 172], [-66, 120, 172], [-60, 160, 160], [-44, 184, 122], [-26, 186, 92], [-18.4, 176, 80], [-18.4, 163, 72]]), BL, { r: 0.028, dash: 46, when: s => s.c > 0.62 });
    const zig = (a, b, n, k, r) => { const p = []; for (let i = 0; i <= n; i++) { const t = i / n, e = i && i < n ? k : 0; p.push([a[0] + (b[0] - a[0]) * t + e * Math.sin(i * 7.1), a[1] + (b[1] - a[1]) * t + e * Math.cos(i * 4.3), a[2] + (b[2] - a[2]) * t]); } return tube(p, r, n * 4, 6); };
    PX.forEach(x => [1, -1].forEach(d => { const Y = y => d > 0 ? y : 159.6 - y;
      K.lead('arc1', null, 0xffd02a, { geo: [zig([x - 1, Y(105), 127], [x, Y(104), 132.6], 6, 0.9, 1.05), zig([x + 3, Y(103), 127], [x + 2, Y(102.6), 132.6], 6, 0.8, 0.8)], glow: 1.1, when: s => s.arc > 0.04 && s.arc < 0.5 && s.c < 0.66 });
      const g = [zig([x, Y(109), 124.9], [x, Y(116), 129.4], 5, 0.7, 1), zig([x, Y(107.6), 138], [x, Y(114), 141.4], 5, 0.7, 1)]; for (let i = 0; i < 6; i++) { const z = 130.7 + i * 4; g.push(zig([x + 2 * Math.sin(i * 2.3), Y(121 + 2.2 * Math.cos(i * 3.1)), z], [x + 2 * Math.sin(i * 2.3 + 0.8), Y(121.6 + 2.2 * Math.cos(i * 3.1 + 1)), z + 2.7], 3, 0.6, 1.05)); }
      K.lead('arc2', null, 0xffd02a, { geo: g, glow: 1.1, when: s => s.arc >= 0.5 }); }));

    Object.values(K.mats).forEach(m => { if (m.userData.l.look === 'plastic' && [0x232223, 0x201f1f].includes(m.userData.l.c)) { m.roughness = 0.74; m.envMapIntensity = 0.6; } }); // grained black plastic
    // printing: only the letters are drawn (the viewer switches see-through off for all solid parts, so it is fixed here for the printing)
    Object.values(K.mats).forEach(m => { if (m.userData.l.ink) { m.alphaTest = 0.03; Object.defineProperty(m, 'transparent', { get: () => true, set: () => { /* stays on */ } }); } });
  }

  // c = place of the carrier (0 open, 1 closed), arc = the arc while the contacts open, w = 1: one contact is welded
  const MOTION = { start: { c: 0, arc: 0, w: 0 }, speed: { c: 1.7, arc: [0.9, 9], w: 9 }, run: t => { t %= 5.4; return t < 1.2 ? {} : t < 3.6 ? { c: 1 } : t < 4.6 ? { arc: 1 } : {}; } };

  const R1 = [1, 0.3, 0.42], LF = [-1, 0.3, 0.72];
  const MODEL = {
    id: 'contactor', title: 'Contactor', sub: 'After the Siemens SIRIUS 3RT1054, 55 kW, 115 A. Your contactor’s manual governs.', alt: '3D model of a three-pole contactor, cut open at the side: arc chute with steel plates, fixed and moving contacts with silver tips, contact carrier, springs, armature, magnet core and coil',
    mm: 40, poster: (window.ETO_P3D || {}).contactor, parts: PARTS, soloCut: ['aux', 'coil', 'core', 'carrier', 'chute', 'block'], build, flat: true, motion: MOTION,
    idle: 'Tap a part to open it. The right side is cut away: you look into pole L3, with the magnet and the coil behind it. Use <b>Run</b> to see the contactor close and open.',
    runText: 'Coil on: the magnet pulls the carrier back and all three contacts close. Coil off: the springs push it out again. A real one needs only 20 to 95 ms to close: here it is much slower.',
    views: { home: R1, ex: [1, 0.3, 0.36], part: [0.8, 0.42, 1], parts: { aux: [-1, 0.2, 0.45], coil: [0.9, 0.35, 0.8], core: [0.9, 0.4, 0.9], arm: [0.8, 0.35, -0.9], carrier: [1, 0.4, 0.75], chute: [1, 0.3, 0.6], block: [0.7, 0.35, 1], base: [0.7, 0.45, 1], front: [0.35, 0.15, 1], fixed: [0.75, 0.3, 1], moving: [0.9, 0.3, -0.7], term: [0.7, 0.3, 1], box: [0.7, 0.55, 1] },
      quick: [['Front', [0.02, 0.06, 1]], ['Side (inside)', [1, 0.05, 0.05]], ['Auxiliary switch', [-1, 0.06, 0.12]], ['Top', [0.12, 1, 0.3]], ['Front left', [-0.8, 0.42, 1]]] },
    pathTitle: 'How it works, step by step',
    path: [
      { t: 'Supply on, contactor open', d: 'The three supply wires are live up to the fixed contacts at the top. The bridges do not touch, so no current flows. <b>The motor stands still, but the upper terminals are live.</b> The colours are only for this picture: L1 orange, L2 green, L3 violet.', on: ['term', 'fixed'], leads: ['up1', 'up2', 'up3'], view: R1, st: {} },
      { t: 'Voltage on the coil', d: `The start signal puts the control voltage on A1 and A2. The coil makes a magnetic field (blue) in the core. It pulls the armature over the air gap, against the return springs. To pull in, this coil needs 250 to 300 VA (${M1}).`, on: ['coil', 'cterm', 'core', 'arm'], leads: ['ctl', 'mag0', 'mag1'], view: R1, st: t => t < 2.6 ? {} : { c: 1 } },
      { t: 'The main contacts close', d: `The carrier takes all three bridges along. First the silver tips touch. Then the carrier moves on a little and presses the contact springs together: this gives the force on the tips. A real one is closed 20 to 95 ms after the voltage comes (${M1}). Here it is much slower.`, on: ['carrier', 'moving', 'fixed'], leads: [], view: [1, 0.12, 0.16], st: t => t % 3.4 < 1 ? {} : { c: 1 } },
      { t: 'The motor runs', d: `Current flows in all three phases: upper terminal, fixed contact, bridge, fixed contact, lower terminal. To hold, the coil needs only 4.8 to 5.8 VA (${M1}).`, on: ['moving', 'fixed', 'term'], leads: ['ph1', 'ph2', 'ph3'], view: [1, 0.34, 0.6], st: { c: 1 } },
      { t: 'It holds itself', d: 'The left switch block is open here. On closing, the NC contact 21-22 opens first, then the NO contact 13-14 closes. In a normal starter, 13-14 is wired beside the START button. So the coil keeps its voltage when you let the button go (blue dashed line, simplified).', on: ['aux', 'cterm'], leads: ['seal'], view: LF, st: t => t < 1.2 ? {} : { c: 1 } },
      { t: 'Coil off: the springs open it', d: `STOP, an overload trip or a lost control voltage: the field is gone. The return springs and the contact springs push the carrier to the front. The contacts part 40 to 60 ms after the voltage is gone (${M1}).`, on: ['spring', 'carrier', 'arm'], leads: [], view: R1, st: t => t % 4 < 1.4 ? { c: 1 } : {} },
      { t: 'The arc goes into the chute', d: `The current does not stop at once. An arc burns at both ends of each bridge. It moves outwards into the steel plates, is split into short pieces, cools and goes out after 10 to 15 ms (${M1}). Every arc takes a little silver from the tips.`, on: ['chute', 'moving', 'fixed'], leads: ['arc1', 'arc2'], view: [1, 0.1, 0.2], st: t => { t = t > 90 ? 2.6 : t % 4.6; return t < 1.2 ? { c: 1 } : t < 3.6 ? { arc: 1 } : {}; } },
      { t: 'One contact is welded', d: `The coil is off, but the bridge in pole L3 sticks (red). The carrier cannot go back, so the NC contact 21-22 stays open. This is a <b>mirror contact</b>: it cannot be closed while a main contact is closed (${M1}). A control circuit that needs 21-22 closed then blocks the next start. <b>The motor side can still be live.</b>`, on: ['moving', 'aux'], leads: ['weld'], view: LF, st: t => t < 1.4 ? { c: 1, w: 1 } : { c: 0.667, w: 1 } }]
  };

  (ETO.lend = ETO.lend || {}).contactor = { model: MODEL }; // the thermal camera simulator shows this device
  ETO.page({
    title: 'Contactor 3D Model', icon: '🧊', accent: '#7c3aed',
    subtitle: 'Built after one real contactor, the Siemens SIRIUS 3RT1054 for 55 kW. Turn it, cut it open, disassemble it and run it. See how it closes, holds itself and opens, and tap any part to see what fails and what to check.',
    refs: ['Siemens 3RT1 instructions', 'Data sheet 3RT1054'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
