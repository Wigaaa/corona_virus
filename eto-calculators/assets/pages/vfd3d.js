(function () {
  const { heading: H, stepList: L, table: tbl, pageLink: A, sourceList } = ETO.ui;
  const OL = a => `<ol class="steps">${a.map(x => `<li>${x}</li>`).join('')}</ol>`; // steps whose order counts
  const nb = a => a.map(x => x.replace(/(\d) (mm²|m³\/h|Nm|°C|kW|mA|mm|kg|min|Hz|Ω|s|V|A)(?![\w])/g, '$1\u00a0$2')), TB = (h, r) => `<div class="v3-tb">${tbl(nb(h), r.map(nb))}</div>`; // value and unit stay on one line
  const D1 = '<b>FC 302</b>';
  const NOTE = `<p>The model follows one real drive: <b>Danfoss VLT AutomationDrive FC 302 in enclosure size D3h (IP20, for mounting in a cabinet)</b>. This size covers 90, 110 and 132 kW at 380 to 500 V. The outside sizes, the terminals and their numbers come from the maker’s dimension drawings. The parts inside follow the maker’s exploded view, and their places are measured from it. Estimated, because the maker does not show them: the small parts on the circuit boards, the coils and iron core of the DC inductor, the number of cooling fins, the number of capacitors behind the plate (four, two of them seen well in the drawing), the short bars between the parts, the depth of some boards and all colours. The control wires, the fan wires and the side of the DC bars that is plus or minus are simplified. The RFI filter is an option and is left out. The brake parts are also an option, but they are shown. The red edges are not on a real drive: they show where the side wall is cut open. Points marked ${D1} come from the maker’s documents.</p>`;
  const SHORT = `<p>Points marked ${D1} come from the maker’s documents and count for this drive only. The model and this page were not made or checked by Danfoss. The manual of your own drive always governs.</p>`;
  const WAIT = `<p><b>⚠️ Wait at least 20 minutes after power off, then measure (${D1}).</b> The capacitors stay charged without mains. Dark lights on the panel do not prove that it is safe.</p>`;
  const SRC = [
    ['Danfoss – VLT AutomationDrive FC 302, enclosure sizes D1h–D8h, Operating Guide MG34U502, 09/2018: safety, dimensions, terminals, control panel, warnings and alarms, data, tightening torques', 'https://assets.danfoss.com/documents/latest/276077/AQ275530336234en-001901.pdf'],
    ['Danfoss – VLT AutomationDrive FC 302, Design Guide MG38C202, 01/2018: how the drive works, airflow, brake and regeneration', 'https://assets.danfoss.com/documents/277391/AJ361178947289en-000501.pdf'],
    ['Danfoss – Inrush Card Kit for D1h–D8h Drives, Installation Instructions MI39A102, 05/2018: exploded view of the D3h, order of removal', 'https://files.danfoss.com/download/Drives/MI39A102.pdf'],
    ['Danfoss – Heat Sink Fan Replacement for D1h–D8h Drives, Installation Instructions MI38X102, 04/2018', 'https://files.danfoss.com/download/Drives/MI38X102.pdf'],
    ['Danfoss – Top Fan Kit for D3h/D4h and E3h/E4h Drives, Installation Instructions MI35N222, 04/2018', 'https://files.danfoss.com/download/Drives/MI35N222.pdf'],
    ['Danfoss – Mixing Fan Kit for D1h–D8h Drives, Installation Instructions MI38W102, 03/2018', 'https://files.danfoss.com/download/Drives/MI38W102.pdf'],
    ['three.js – the free 3D library used to draw the model (MIT licence, © three.js authors)', 'https://threejs.org']];
  // part key, name, what it does, what fails, what to check
  const PARTS = [
    ['cover', 'Front cover & terminal cover', `Keep hands and dirt away from live parts. The slots at the bottom let air in. Two screws hold the front cover: 2.3 Nm (${D1}).`, 'Cover left off, or slots blocked by dust.', `Never run the drive with a cover off (${D1}). Keep the slots clean.`],
    ['lcp', 'Control panel (LCP)', `Shows values, warnings and alarms, and changes the settings. <b>Hand on</b> starts the drive from the panel, <b>Auto on</b> gives control to the terminals or the bus (${D1}).`, 'Dark display: no mains, no 24 V, or a fault on a card. Wrong mode after a test: left in Hand or Off.', `Green light: mains or outside 24 V is there. Yellow: warning. Red: alarm (${D1}). Press Alarm Log: it keeps the last 10 alarms.`],
    ['ctrl', 'Control card', `The computer of the drive. The control wires go on its plugs: start and stop signals, 24 V, speed reference, RS485 and USB (${D1}).`, 'Broken signal wire: “live zero error” (2). Too hot: alarm 65.', `Analogue inputs 53 and 54, digital inputs 18, 19, 27, 29, 32 and 33 (${D1}). Unplug the plug, not each wire.`],
    ['power', 'Power card & relays', `Makes the low voltages for all cards and connects the control card with the power part. Two output relays sit at the bottom: 01-02-03 and 04-05-06 (${D1}).`, 'Drive dead although mains is there, or a supply alarm (46).', `Check the plugs between power card and control card. Relay terminals: 0.5 Nm (${D1}). Relay wires can be live from another supply.`],
    ['inrush', 'Inrush card', 'At power on it lets the capacitors charge slowly. Without it, a very high current would flow for a moment.', `Too many power-ups in a short time: alarm 33 (${D1}).`, `Power on at most once in 2 min (${D1}). Start and stop the motor with the start signal, not with the breaker.`],
    ['gate', 'Gate drive card', 'Turns the small signals of the computer into the pulses that switch the IGBTs on and off. It also keeps the high voltage away from the control part.', 'After a blown IGBT this card is often damaged too.', 'Look for burnt marks. Check its plugs. Both are jobs for a trained person.'],
    ['mains', 'Mains terminals 91, 92, 93', `The supply goes to L1, L2 and L3. Bars take it up to the rectifier. Bolts M10: 19 Nm (${D1}).`, 'Loose bolt: heat. Missing phase: alarm 4.', `Measure all three voltages. Scan the joints under load only where the rules on board allow it: ${A('condition.html', 'Thermography & Condition Monitoring')}.`],
    ['motor', 'Motor terminals 96, 97, 98', `U, V and W to the motor. Bolts M10: 19 Nm (${D1}).`, 'Cable or motor fault: alarm 14 (earth fault), 16 (short circuit), 30 to 32 (phase missing).', `<b>Never connect the mains here.</b> Do not megger through the drive: take the cable off the terminals first.`],
    ['clamp', 'Terminal plate, clamps & earth', `The clamps hold the cables and connect the screen of the motor cable to earth. Three M8 earth studs: 9.6 Nm. A small mixing fan moves the air inside (${D1}).`, 'Screen left open or twisted into a “pigtail”: disturbed signals.', `Leakage current is above 3.5 mA (${D1}), so a good earth wire is a must. Screen flat under the clamp.`],
    ['brake', 'Brake module & terminals 81, 82', `An option. When the motor brakes, the DC voltage rises. This module then sends the energy to a brake resistor (${D1}).`, 'Shorted module: the resistor heats all the time and can catch fire.', `Warning 25, 27 or alarm 28 (${D1}). Resistor: right value, clean, with a thermal switch that really trips.`],
    ['scr', 'Rectifier modules', 'Three modules with thyristors (SCR) and diodes. They turn the three-phase supply into DC.', 'Blown module: fuses blow at power on, or alarm 4.', 'Dead and discharged: compare the diode readings of all three phases. They must be alike.'],
    ['dcl', 'DC inductor & DC rails', 'A coil with an iron core in the DC circuit. It smooths the current and keeps harmonics low. Two insulated rails go down to the capacitors.', 'Loose bolt at a rail: heat, noise.', 'Listen for a new loud hum. Look for dark colour at the bolts.'],
    ['cap', 'Capacitor bank & balance card', 'Holds the DC voltage steady and gives the fast current for the IGBTs. The balance card shares the voltage between the capacitors.', 'Old capacitors: less capacity, warning 6 or alarm 8 under load, or a swollen can.', `${'<b>This is the part that can kill you after power off.</b>'} Wait 20 min and measure (${D1}).`],
    ['igbt', 'Inverter modules (IGBT)', 'Six electronic switches in three modules. They switch the DC on and off thousands of times in a second and so build the three motor phases. A current sensor sits at each output.', 'Short circuit, overheating, dust or water: alarm 13, 14 or 16.', 'Find the cause in cable and motor before you put in a new module.'],
    ['sink', 'Heat sink', `Takes the heat out of the modules. It sits in its own air duct at the back, which takes about 90 % of the heat (${D1}).`, 'Dust between the fins: alarm 29.', `Clean it with a vacuum cleaner (${D1}). On some drives there is a cover at the back for this.`],
    ['hfan', 'Heat sink fan', `At the bottom. Blows air up through the duct: 420 m³/h for 90 and 110 kW, 840 m³/h for 132 kW at 380 to 500 V (${D1}).`, 'Worn bearing, noise, dust on the blades: alarm 29 or warning 24.', `It runs for a moment at power on: listen for it (${D1}). Keep 225 mm free above and below the drive.`],
    ['tfan', 'Top fan', `Only on IP20 drives. Sucks warm air out of the electronics part: 102 m³/h (${D1}).`, 'Fan stands still: cards get too hot.', `The arrow on the fan must point up, away from the drive (${D1}).`],
    ['case', 'Housing', 'Steel sheet with the air duct at the back. The two rings on top are for lifting.', 'Dirty or painted mounting face: bad earth connection.', `Mount it on bare metal (${D1}). Lift only at the two rings: it weighs up to 98 kg.`]];

  const S = [];
  S.push(['model', '🧊', '3D model', () => ETO.v3d.model(MODEL) + `<p>One of the three inverter modules cut open: ${ETO.ui.pageLink('igbt3d.html', 'IGBT Module 3D Model')}.</p>` + NOTE]);
  S.push(['parts', '🧩', 'Parts & checks', () => WAIT +
    '<div class="v3-parts">' + PARTS.map(([, n, a, b, c], i) => `<section><h4><i>${i + 1}</i>${n}</h4><p>${a}</p><div><p><em>What fails</em>${b}</p><p><em>What to check</em>${c}</p></div></section>`).join('') + '</div>' +
    H('Data of the maker, size N110') + TB(['Data', 'Value'], [
      ['Motor power at 400 V', '110 kW (150 % overload for 60 s) or 132 kW (110 % overload for 60 s)'], ['Output current at 400 V', '212 A or 260 A'], ['Supply', '3 phases, 380 to 500 V, 50 or 60 Hz'],
      ['Output frequency', '0 to 590 Hz'], ['Heat loss at 400 V', '2289 W or 2954 W'], ['Efficiency', '0.98'], ['Mains fuse', 'At most 350 A'], ['Cables for each phase', 'At most 2 × 95 mm²'], ['Room temperature', 'Up to 45 °C at full current'], ['Size', '909 × 250 × 375 mm (height, width, depth)'], ['Weight', 'At most 98 kg']]) +
    H('Tightening torques') + TB(['Place', 'Bolt', 'Torque'], [['Mains and motor terminals', 'M10', '19 Nm'], ['Earth terminals', 'M8', '9.6 Nm'], ['Brake terminals', 'M8', '9.6 Nm'], ['Relay terminals', 'Small screws', '0.5 Nm'], ['Covers', 'M5', '2.3 Nm']]) +
    `<p>Drive size, DC voltage, brake resistor and harmonics can be calculated here: ${A('vfd.html', 'VFDs & Drives')}.</p>` + SHORT]);
  S.push(['safe', '🔒', 'Make it safe', () => WAIT +
    H('In this order') + OL([
      'Stop the motor.',
      'Disconnect the mains. Also disconnect every other supply of the DC circuit: battery, UPS and DC cables to other drives.',
      'A permanent magnet motor makes voltage when it turns. Disconnect it or lock its shaft.',
      'Lock and tag. Control wires and relay terminals can have their own supply: isolate them too.',
      '<b>Wait at least 20 minutes.</b>',
      'Test your meter on a known live source. Measure mains terminals, motor terminals and the DC circuit: phase to phase, phase to earth, plus to minus. Test the meter again. <b>Use a meter made for this DC voltage.</b>',
      'Only now touch parts inside. Take care: metal parts can still be hot. Wear an earthing strap when you touch the cards.']) +
    H('Before power on again') + L([
      `No tools, screws, metal chips or water inside (${D1}).`, 'Cards and plugs back in place, bolts tight.', `Resistance of the motor windings: 96–97, 97–98 and 98–96 must be alike (${D1}). Measure at the motor cable while it is off the drive.`,
      'Insulation test of motor and cable <b>with the cable off the drive</b>.', `225 mm free above and below, fans turn freely (${D1}).`, 'All covers on.']) +
    H('Ships have an insulated supply') + `<p>Most ship supplies have no earthed star point (IT system). The maker then asks for parameter <b>14-50 RFI Filter = Off</b>. If it stays on, the DC circuit can be damaged (${D1}). Check it on every new or replaced drive. Follow the approved drawing on board. More: ${A('earthbasics.html', 'Earthing & System Types')}.</p>` + SHORT]);
  S.push(['trouble', '🔎', 'Alarms & faults', () => `<p>The number on the display is the best clue. Write it down before you press Reset. The numbers below belong to this drive (${D1}).</p>` +
    TB(['Display', 'What it means', 'Look here first'], [
      ['2 Live zero error', 'Analogue signal below 50 % of its lowest value', 'Broken wire, sensor without supply, switch A53 or A54'],
      ['4 Mains phase loss', 'One phase missing, or voltages not alike. Also a fault in the rectifier', 'Fuses, breaker, supply voltage'],
      ['7 DC over-voltage', 'The motor brakes and sends energy back', 'Longer ramp-down time, brake resistor'],
      ['8 DC under-voltage', 'DC voltage too low', 'Supply voltage, charging circuit'],
      ['9 Inverter overload', 'Above 100 % for too long', 'Current on the display and measured current'],
      ['10 Motor overload', 'Calculated motor temperature too high', 'Load, motor data 1-20 to 1-25'],
      ['13 Over-current', 'Above about 200 % of the rated current', 'Shaft blocked, wrong motor data, start too fast'],
      ['14 Earth fault', 'Current goes from a motor phase to earth', 'Motor and motor cable'],
      ['16 Short circuit', 'Short circuit in motor or cable', 'Power off, find it, repair it'],
      ['24 External fan fault', 'A fan gives no speed signal', 'Fan, its plug, dust'],
      ['29 Heat sink temp.', 'Heat sink too hot', 'Heat in the room, dust, fan, free space above and below'],
      ['30, 31, 32', 'Motor phase U, V or W missing', 'Terminals and cable, only after 20 min and after you measured'],
      ['33 Inrush fault', 'Too many power-ups in a short time', 'Let it cool down. Look for an earth fault in the DC circuit'],
      ['65 Control card', 'Card too hot (trip at 75 °C)', 'Top fan, air in the cabinet']]) +
    H('Warning or alarm?') + TB(['Type', 'What the drive does', 'Reset'], [['Warning', 'Keeps running. Yellow light', 'Goes away by itself when the cause is gone'], ['Alarm (trip)', 'Stops the motor. Red light flashes', 'Reset key, digital input, bus or automatic'], ['Trip lock', 'Stops. Yellow on, red flashes', 'Power off and on again after the repair']]) +
    `<p><b>After an alarm, the motor can start by itself</b> as soon as the fault is cleared, if a start signal is still there (${D1}). Press Off first.</p>` +
    `<p>Do not reset again and again. Alarm 14 or 16 that comes back: stop, isolate, measure motor and cable.</p>` + SHORT]);
  S.push(['service', '🧰', 'Cleaning & parts', () => WAIT +
    H('Heat sink fan') + OL(['Take out the two captive screws (T25) and remove the fan cover at the bottom.', 'Lift the fan off its studs. Its cable is still connected.', 'Press the top of the black rubber grommet together until it comes through the hole.', 'Pull the plug apart. Tape the loose cable to the drive, so that it does not fall inside.', 'New fan: do it the other way round. Cover screws 2.3 Nm.']) +
    H('Top fan') + OL(['Take off the front cover (two screws T25).', 'Unplug the fan cable and pull it out through its hole.', 'Remove the two screws (T25) and lift off the fan.', 'New fan: the arrow must point up, away from the drive.']) +
    H('Way to the inner cards') + `<p>This is the order of the maker to reach the inrush card. It shows how deep it sits. It is a job for a trained person with the service guide.</p>` + OL(['Control card plate', 'Power card plate', 'AC input bars and options such as RFI filter or fuses', 'Mains terminal block and its screen', 'Brake terminals, if fitted', 'Motor terminal block', 'Power terminal plate', 'DC rails', 'Unplug the card and take out its screws']) +
    H('Regular checks') + L(['Dust on fans, slots and heat sink. Dust keeps the heat in and damages fan bearings.', 'Temperature and air in the cabinet, cabinet filters and door fans.', 'Signs of heat at terminals and bolts.', 'Alarm Log on the panel: does the same number come back?', 'Settings saved in the panel or on a computer, together with a spare drive.']) + SHORT]);
  S.push(['sources', '📚', 'Sources', () => sourceList(SRC) + NOTE]);

  // 1 unit = 250 mm. x is measured from the left side (0 to 250), y from the bottom edge, z from the back plate, as in the maker's drawings
  const U = 1 / 250, W = 250;
  const GALV = { look: 'galv', c: 0xb4bbc1 }, SHEET = { look: 'galv', c: 0xa3abb2 }, GREY = { look: 'paint', c: 0xb9bec2 }, DARK = { look: 'plastic', c: 0x24272b }, BLK = { look: 'plastic', c: 0x15171a }, SOFT = { look: 'plastic', c: 0x3a3e44 }, WHT = { look: 'plastic', c: 0xe4e2da }, IVO = { look: 'plastic', c: 0xcfc9b4 },
    CU = { look: 'bare', c: 0xc77b45 }, TIN = { look: 'bare', c: 0xc3c7ca }, AL = { look: 'turned', c: 0xaab1b7 }, FIN = { look: 'galv', c: 0x9ba4ac }, ZN = { look: 'zinc', c: 0xd2d6da }, PCB = { look: 'pcb', c: 0x1f6b43 }, PCB2 = { look: 'pcb', c: 0x1b5a3c }, RED = { look: 'cutface', c: 0x8f241e }, WIND = { look: 'wind', c: 0xb4692f }, LAM = { look: 'lam', c: 0x6d747b }, SLV = { look: 'plastic', c: 0x2b57a5 }, RUB = { look: 'rubber', c: 0x1b1c1e }, RDW = { look: 'plastic', c: 0xb3261e }, YEL = { look: 'plastic', c: 0xe0b400 }, ORG = { look: 'plastic', c: 0xd98324 }, GLA = { look: 'plastic', c: 0x9fb7a3 };
  const MX = [22, 62, 101], UX = [145, 184, 223], SX = [107, 164, 219], IX = [54, 131, 208], BX = [52, 108, 164]; // mains terminals, motor terminals, rectifier modules, inverter modules, upper ends of the mains bars

  function build(K) {
    const { T, rr, ell, round } = K;
    const S0 = g => { g.scale(U, U, U); return g; };
    const M = g => { g.translate(-W / 2, 0, 0); g.scale(U, U, U); if (g.userData.ends) g.userData.ends = g.userData.ends.map(([p, r]) => [[(p[0] - W / 2) * U, p[1] * U, p[2] * U], r * U]); return g; };
    const sz = (...a) => M(K.sz(...a)), sx = (...a) => M(K.sx(...a)), slab = (...a) => M(K.slab(...a)), rbox = (...a) => M(K.rbox(...a)), box = (...a) => M(K.box(...a)), rod = (...a) => M(K.rod(...a)), tube = (...a) => M(K.tube(...a));
    const rect = (x0, y0, x1, y1, r = 0) => rr((x0 + x1) / 2, (y0 + y1) / 2, x1 - x0, y1 - y0, r);
    const bolt = (g, x, y, z, r, md, l, d = 1) => K.screw(g, 'z', (x - W / 2) * U, y * U, z * U, r * U, d, md, l), nutz = (g, x, y, z, r, md) => K.nut(g, 'z', (x - W / 2) * U, y * U, z * U, r * U, md);
    const boltx = (g, x, y, z, r, d, md) => K.screw(g, 'x', (x - W / 2) * U, y * U, z * U, r * U, d, md), bolty = (g, x, y, z, r, md) => K.screw(g, 'y', (x - W / 2) * U, y * U, z * U, r * U, 1, md);
    let sd = 7; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
    // flat strip between two points in the front view
    const strip = (a, b, w) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / l * w / 2, ny = (b[0] - a[0]) / l * w / 2; return [[a[0] + nx, a[1] + ny], [a[0] - nx, a[1] - ny], [b[0] - nx, b[1] - ny], [b[0] + nx, b[1] + ny]]; };
    // bent bar: centre points [x, y], width w
    const bar = (P, w) => { const L = [], R = []; P.forEach((p, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], u = (q, r) => { const l = Math.hypot(r[0] - q[0], r[1] - q[1]) || 1; return [(r[0] - q[0]) / l, (r[1] - q[1]) / l]; }; const d1 = i ? u(a, p) : u(p, b), d2 = i < P.length - 1 ? u(p, b) : d1, m = [d1[0] + d2[0], d1[1] + d2[1]], ml = Math.hypot(...m), t = [m[0] / ml, m[1] / ml], k = w / 2 / (t[0] * d1[0] + t[1] * d1[1]); L.push([p[0] - t[1] * k, p[1] + t[0] * k]); R.push([p[0] + t[1] * k, p[1] - t[0] * k]); }); return L.concat(R.reverse()); };
    // small parts on a circuit board
    const chips = (g, x0, y0, x1, y1, z, n, busy = [], md) => { const hit = (a, b, c, d) => busy.some(q => a < q[2] + 1.5 && c > q[0] - 1.5 && b < q[3] + 1.5 && d > q[1] - 1.5); for (let i = 0, t = 0; i < n && t < n * 8; t++) { const k = rnd(), w = k < 0.6 ? 2.4 + rnd() * 1.6 : 6 + rnd() * 6, h = k < 0.6 ? 1.6 + rnd() : 5 + rnd() * 5, x = x0 + rnd() * (x1 - x0 - w), y = y0 + rnd() * (y1 - y0 - h); if (hit(x, y, x + w, y + h)) continue; busy.push([x, y, x + w, y + h]); g.add(box(x, y, z, x + w, y + h, z + (k < 0.6 ? 0.9 : 1.8)), k < 0.25 ? IVO : k < 0.6 ? SOFT : BLK, md); if (k >= 0.8) for (let j = 0; j < 4; j++) { const q = x + 1 + j * (w - 2) / 3; g.add(box(q - 0.4, y - 1, z, q + 0.4, y + h + 1, z + 0.5), ZN, md); } i++; } };
    const board = (g, x0, y0, x1, y1, z, c = PCB) => g.add(rbox(x0, y0, z, x1, y1, z + 1.6, 0.3), c);
    const elco = (g, x, y, z, r, h) => { g.add(rod('z', r, x, y, z, h, 20), { look: 'plastic', c: 0x27313d }); g.add(rod('z', r * 0.86, x, y, z + h, 0.4, 20), AL); };
    const plug = (g, x, y, z, n, p = 4, c = WHT) => { const w = n * p + 3; g.add(rbox(x, y, z, x + w, y + 9, z + 11, 0.5), c); for (let i = 0; i < n; i++) g.add(box(x + 1.5 + i * p + 0.6, y + 2.5, z + 10.9, x + 1.5 + i * p + p - 0.6, y + 6.5, z + 11.2), BLK); };
    const ink = (g, id, x0, y0, x1, y1, z, k, draw, md) => { const w = x1 - x0, h = y1 - y0, l = Object.assign(K.label(id, w * k / 900, h * k / 900, (c, a, b) => { c.clearRect(0, 0, a, b); draw(c, k, (x, y) => [(x - x0) * k, (y1 - y) * k]); }), { ink: true }), q = new T.PlaneGeometry(w, h); q.translate((x0 + x1) / 2, (y0 + y1) / 2, z); q.userData.uv = [1, 1]; g.add(M(q), l, md); };
    const txt = (g, id, s, x, y, z, h, c = '#20242a', md) => { const w = Math.max(h * 0.9, h * 0.72 * s.length); ink(g, id, x - w / 2, y - h * 0.65, x + w / 2, y + h * 0.65, z, 24, (q, k, P) => { q.fillStyle = c; q.font = `700 ${h * k}px Arial, sans-serif`; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText(s, ...P(x, y)); }, md); };

    // ---------- 1 housing: back plate, side walls, top plate with lifting rings ----------
    const ca = K.group('case', [0, 0, 0]);
    const FY = [25, 225];
    ca.add(sz([[0, 0], [19.5, 0], [19.5, 12], [22, 19], [28, 19], [30.5, 12], [30.5, 0], [219.5, 0], [219.5, 12], [222, 19], [228, 19], [230.5, 12], [230.5, 0], [250, 0], [250, 846], [246, 887], [4, 887], [0, 846]], [ell(35, 865, 5.5, 5.5, 24), ell(215, 865, 5.5, 5.5, 24)], 0, 2, 0.3), GALV);
    const PAN = [[2, 0], [64, 0], [64, 843], [2, 843]], SIDE = [[64.6, 0], [212, 0], [212, 114], [246, 114], [295, 161], [295, 221], [369, 221], [369, 843], [64.6, 843]];
    [[0, 'a'], [248.4, 'f']].forEach(([x, m]) => { ca.add(sx(PAN, [], x, 1.6), GALV, m); ca.add(sx(SIDE, [], x, 1.6), GALV, m); ca.add(box(x + 0.4, 2, 63.5, x + 1.2, 841, 65), SOFT, m); });
    // right side cut open: only a frame of the rear wall is left
    const rim = [[2, 0], [154, 0], [154, 274], [82, 295], [82, 672], [154, 692], [154, 843], [2, 843]], hole = [[12, 10], [144, 10], [144, 267], [72, 288], [72, 679], [144, 699], [144, 833], [12, 833]];
    ca.add(sx(rim, [hole], 248.4, 1.6), GALV, 'c');
    hole.forEach((p, i) => { const q = hole[(i + 1) % hole.length]; ca.add(sx(strip(p, q, 1.8), [], 248.2, 2.1), RED, 'c'); });
    // folded ribs inside the left wall
    [168, 190, 222, 258, 300, 345].forEach((z, i) => { ca.add(rbox(1.7, i < 4 ? 125 + (z > 212 ? 40 : 0) : 226, z, 5.5, 838, z + 7, 0.6), SHEET); });
    [[76, [40, 210, 380, 520, 660, 800]], [140, [40, 210, 740, 820]]].forEach(([z, Y]) => Y.forEach(y => { boltx(ca, 250, y, z, 3.2, 1, 'f'); boltx(ca, 0, y, z, 3.2, -1); }));
    [[180, 760], [180, 420], [230, 300], [330, 250], [330, 800]].forEach(([z, y]) => { boltx(ca, 249.9, y, z, 2.6, 1, 'f'); boltx(ca, 0.1, y, z, 2.6, -1); });
    // sloped shelf between the back channel and the lower part, channel front below and above
    ca.add(M(K.sx([[83, 293], [153, 272.5], [153, 274.5], [83, 295.5]], [], 2, 246)), GALV);
    // top plate: two rows of slots over the back channel, round opening under the top fan
    const slots = []; for (let r = 0; r < 2; r++) for (let i = 0; i < 17; i++) { const x = 45 + i * 10; slots.push(rr(x, 26 + r * 40, 5, 31, 2.4)); }
    ca.add(slab([[0, 2], [250, 2], [250, 369], [0, 369]], 843, 2, 0.3, [...slots, ell(125, 248.5, 34, 34, 36)]), GALV);
    [[22, 6], [22, 48], [125, 6], [228, 6], [228, 48], [30, 120], [220, 120], [30, 340], [220, 340], [125, 340], [95, 87], [155, 87]].forEach(([x, z]) => bolty(ca, x, 845, z, 3.2));
    [14, 236].forEach(x => { ca.add(rod('y', 9, x, 845, 82, 3, 24), ZN); ca.add(rod('y', 6.5, x, 848, 82, 5, 20), ZN); const t = new T.TorusGeometry(14, 4, 14, 40); t.rotateY(Math.PI / 2); t.translate(x, 865, 82); ca.add(M(t), ZN); });
    // bottom: flange of the channel
    ca.add(rbox(2, 0, 150, 248, 1.6, 204, 0.2), GALV);
    // caution triangle on the side (hot parts), no text
    ca.add(M(K.sx([[205, 700], [235, 700], [220, 726]], [], 250, 0.3)), YEL, 'f'); ca.add(M(K.sx([[209.5, 702.5], [230.5, 702.5], [220, 721]], [], 250.2, 0.3)), BLK, 'f'); ca.add(M(K.sx([[211.5, 703.7], [228.5, 703.7], [220, 718.6]], [], 250.4, 0.3)), YEL, 'f');

    // ---------- 2 front cover and terminal cover ----------
    const co = K.group('cover', [2.75, 0, 0.2]);
    const strips = [rect(24.8, 660.3, 98.2, 781.7, 1)];
    co.add(sz(rect(0, 221, 250, 843, 2), [...strips, ell(10, 338, 3.2, 3.2, 16), ell(239, 338, 3.2, 3.2, 16)], 371, 2.4, 0.5), GREY, 'f');
    [[0, 1.8], [248.2, 250]].forEach(([a, b]) => co.add(box(a, 222, 366, b, 842, 371.4), GREY, 'f')); co.add(box(1.8, 841, 366, 248.2, 842.8, 371.4), GREY, 'f');
    // the long cover over the control terminals, the blank part above the LCP
    co.add(rbox(24.5, 224, 373.2, 98.5, 659, 375.4, 0.7), SOFT, 'f'); co.add(rbox(24.5, 783, 373.2, 98.5, 841.5, 375.4, 0.7), SOFT, 'f'); co.add(rbox(50, 228, 375.2, 73, 233, 376.6, 0.6), DARK, 'f');
    // pressed lines
    [[115, 235, 801], [115, 235, 654]].forEach(([a, b, y]) => co.add(rbox(a, y - 1.2, 373, b, y + 1.2, 374.2, 0.4), GREY, 'f')); co.add(rbox(173.8, 240, 373, 176.2, 648, 374.2, 0.4), GREY, 'f');
    co.add(rbox(196, 815, 373.3, 232, 826, 374, 0.3), SOFT, 'f'); // plain bar where the maker's name sits
    [10, 239].forEach(x => bolt(co, x, 338, 373.4, 3, 'f'));
    // terminal cover: sheet with two fields of slots, sides folded back
    const ven = []; for (let r = 0; r < 11; r++) [[17, 115], [134, 231]].forEach(([a, b]) => ven.push(rect(a, 101.2 + r * 10, b, 106 + r * 10, 2)));
    co.add(sz(rect(0.5, 84, 249.5, 218, 1), [...ven, ell(62, 92, 2.5, 2.5, 14), ell(187, 92, 2.5, 2.5, 14)], 340, 2, 0.4), GREY, 'f');
    [[0.5, 2], [248, 249.5]].forEach(([a, b]) => co.add(sx([[216, 86], [340, 84], [340, 200], [368, 219], [297, 219], [297, 160], [247, 112.5], [216, 112.5]], [], a, b - a), GREY, 'f'));
    co.add(M(K.sx([[340.5, 217], [342, 217], [368, 219.4], [368, 220.6], [340.5, 218.4]], [], 1, 248)), GREY, 'f'); co.add(box(2, 84, 216, 248, 85.5, 341), GREY, 'f');
    [62, 187].forEach(x => bolt(co, x, 92, 342, 2.8, 'f'));

    // ---------- 3 LCP and cradle ----------
    const lc = K.group('lcp', [-3.35, 0.35, 0]);
    lc.add(sz(rect(25.5, 661, 97.5, 781, 3), [rect(28.5, 664, 94.5, 778, 2)], 292, 78, 0.6), SOFT); // cradle, open at the back
    [[27, 672], [27, 768], [90, 672], [90, 768]].forEach(([x, y]) => lc.add(rbox(x, y - 5, 287, x + 6, y + 5, 300, 0.6), SOFT));
    lc.add(rbox(29, 664.5, 352, 94, 777.5, 374.5, 2), DARK);
    lc.add(rbox(33.5, 731, 374.3, 89.5, 771, 375, 0.3), BLK);
    lc.add(M((() => { const q = new T.PlaneGeometry(52, 36); q.translate(61.5, 751, 375.15); q.userData.uv = [1, 1]; return q; })()), Object.assign(K.label('vfd-lcd', 1.3, 0.9, (c, w, h) => { c.fillStyle = '#c9d6c2'; c.fillRect(0, 0, w, h); c.fillStyle = '#1c2a22'; const k = w / 520; c.fillRect(0, 62 * k, w, 4 * k); c.font = `600 ${38 * k}px Arial, sans-serif`; c.textBaseline = 'middle'; c.fillText('0 RPM', 14 * k, 34 * k); c.fillText('0.00 A', 210 * k, 34 * k); c.fillText('1(1)', 430 * k, 34 * k); c.font = `700 ${40 * k}px Arial, sans-serif`; c.fillText('Quick Menus', 14 * k, 98 * k); c.font = `500 ${36 * k}px Arial, sans-serif`; ['Q1 My Personal Menu', 'Q2 Quick Setup', 'Q4 Smart Setup', 'Q5 Changes Made'].forEach((s, i) => c.fillText(s, 14 * k, (150 + i * 54) * k)); }), { glow: true }));
    const key = (x, y, w, h, c = SOFT, r = 1.6) => lc.add(sz(rect(x - w / 2, y - h / 2, x + w / 2, y + h / 2, r), [], 374.2, 1.8, 0.4), c);
    [0, 1, 2, 3].forEach(i => { const x = 39 + i * 15; key(x, 724, 12, 7.6); lc.add(sz(ell(x, 672.5, 5.2, 5.2, 28), [], 374.2, 1.9, 0.5), SOFT); });
    // navigation ring: four arrow keys, OK in the middle, Back / Cancel / Info around it
    const arc = (a0, a1, r0, r1, cx = 61.5, cy = 698) => { const p = [], R = Math.PI / 180; for (let i = 0; i <= 8; i++) { const a = (a0 + (a1 - a0) * i / 8) * R; p.push([cx + r1 * Math.cos(a), cy + r1 * Math.sin(a)]); } for (let i = 8; i >= 0; i--) { const a = (a0 + (a1 - a0) * i / 8) * R; p.push([cx + r0 * Math.cos(a), cy + r0 * Math.sin(a)]); } return p; };
    [0, 90, 180, 270].forEach(a => lc.add(sz(arc(a - 40, a + 40, 6.6, 13.6), [], 374.2, 1.8, 0.4), SOFT)); lc.add(sz(ell(61.5, 698, 5.2, 5.2, 24), [], 374.2, 1.9, 0.5), SOFT);
    [[33, 58], [122, 147], [-4, 24]].forEach(([a, b]) => lc.add(sz(arc(a, b, 16.2, 24.5), [], 374.2, 1.8, 0.4), SOFT));
    ink(lc, 'vfd-keys', 30, 665, 93, 729, 376.35, 22, (c, k, P) => { c.fillStyle = '#f1f3f4'; c.textAlign = 'center'; c.textBaseline = 'middle'; const t = (s, x, y, h) => { c.font = `600 ${h * k}px Arial, sans-serif`; s.split('|').forEach((q, i, a) => c.fillText(q, ...P(x, y - (i - (a.length - 1) / 2) * h * 1.02))); }; ['Status', 'Quick|Menu', 'Main|Menu', 'Alarm|Log'].forEach((s, i) => t(s, 39 + i * 15, 724, 2.9)); ['Hand|on', 'Off', 'Reset', 'Auto|on'].forEach((s, i) => t(s, 39 + i * 15, 672.5, 2.9)); t('OK', 61.5, 698, 3.6); t('Back', 47.4, 712.4, 2.6); t('Cancel', 75.8, 712.4, 2.3); t('Info', 81.5, 701.6, 2.7); t('▲', 61.5, 708, 3.4); t('▼', 61.5, 688, 3.4); t('◄', 51.4, 698, 3.4); t('►', 71.6, 698, 3.4); c.fillStyle = '#c4c9cd'; c.textAlign = 'left'; ['On', 'Warn.', 'Alarm'].forEach((s, i) => { c.font = `600 ${2.5 * k}px Arial, sans-serif`; c.fillText(s, ...P(37.6, 699.6 - i * 5.2)); }); });
    const led = (y, dim, lit, key) => { lc.add(rod('z', 1.25, 35, y, 374.4, 0.9, 14), dim); const g = K.group('lcp', [-3.35, 0.35, 0]); g.add(rod('z', 1.55, 35, y, 374.5, 1.5, 16), Object.assign(lit, { lit: true })); g.mv = (o, s) => { const v = s[key] > 0.5 ? 1 : 0.02; o.scale.set(v, v, v); const p = [(35 - W / 2) * U, y * U, 374.5 * U]; o.position.x += p[0] * (1 - v); o.position.y += p[1] * (1 - v); o.position.z += p[2] * (1 - v); }; };
    led(699.6, { look: 'plastic', c: 0x173a22 }, { look: 'plastic', c: 0x35f06b }, 'on'); led(694.4, { look: 'plastic', c: 0x4a3d10 }, { look: 'plastic', c: 0xffd21a }, 'warn'); led(689.2, { look: 'plastic', c: 0x451512 }, { look: 'plastic', c: 0xff3b30 }, 'al');

    // ---------- 4 control card on its plate ----------
    const ct = K.group('ctrl', [-2.35, 0.2, -0.1]);
    ct.add(sz(round([[13, 536, 4], [104, 536, 4], [104, 812, 2], [13, 812, 4]]), [], 289, 1.6, 0.3), GALV);
    ct.add(sx([[283, 600], [290.6, 600], [290.6, 812], [283, 812]], [], 103.4, 1.6), GALV);
    ct.add(sz(round([[104, 608, 2], [212, 608, 14], [212, 598, 3], [234, 598, 4], [234, 812, 4], [104, 812, 2]]), [rect(116, 760, 121, 774), rect(116, 640, 121, 654)], 283, 1.6, 0.3), GALV);
    [[226, 604], [226, 804], [19, 543], [226, 706]].forEach(([x, y]) => bolt(ct, x, y, y < 560 ? 290.6 : 284.6, 3.4));
    [[150, 790], [150, 628], [200, 790], [200, 628]].forEach(([x, y]) => ct.add(rod('z', 2, x, y, 284.4, 1.4, 14), ZN));
    board(ct, 24, 584, 99, 784, 296);
    [[28, 590], [95, 590], [28, 778], [95, 778]].forEach(([x, y]) => { ct.add(rod('z', 2.4, x, y, 290.4, 5.8, 12), WHT); ct.add(rod('z', 2.6, x, y, 297.6, 2, 14), WHT); });
    const cb = [[52, 700, 84, 716], [30, 640, 46, 662], [60, 662, 78, 680], [28, 618, 99, 660]];
    ct.add(rbox(50, 700, 297.5, 86, 714, 308, 0.8), SOFT); ct.add(sz(round([[56, 703.5, 2], [80, 703.5, 2], [77.5, 711, 2], [58.5, 711, 2]]), [], 307.8, 3, 0.3), ZN); // plug for the LCP
    ct.add(rbox(60, 664, 297.6, 78, 682, 300, 0.4), BLK); ct.add(rbox(32, 736, 297.6, 46, 750, 299.6, 0.4), BLK);
    chips(ct, 30, 664, 94, 776, 297.6, 46, [[48, 698, 88, 718], [58, 662, 80, 684], [30, 734, 48, 752]]);
    // control terminals: upper row RS485 (3 poles), USB, analogue (6 poles); lower row digital and 24 V (10 poles)
    const tb = (x, y, n, p, z, c) => { ct.add(rbox(x, y, z, x + n * p + 1, y + 13, z + 12, 0.5), c); for (let i = 0; i < n; i++) { const q = x + 0.5 + p * (i + 0.5); ct.add(rod('z', p * 0.3, q, y + 4, z + 11.9, 0.35, 12), BLK); ct.add(rbox(q - p * 0.32, y + 7.4, z + 11.8, q + p * 0.32, y + 11.4, z + 12.8, 0.2), ORG); } };
    tb(27, 643, 3, 5, 297.6, SOFT); ct.add(rbox(45, 644, 297.6, 57, 656, 308, 0.5), ZN); ct.add(rbox(47.4, 646.4, 307.9, 54.6, 653.6, 308.3, 0.1), BLK); tb(61, 643, 6, 5, 297.6, SOFT); tb(40, 622, 10, 5, 297.6, SOFT);
    ink(ct, 'vfd-ctl', 24, 634.5, 99, 643, 309.8, 20, (c, k, P) => { c.fillStyle = '#e9edf0'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `600 ${2.6 * k}px Arial, sans-serif`; ['12', '13', '18', '19', '27', '29', '32', '33', '20', '37'].forEach((s, i) => c.fillText(s, ...P(43 + i * 5, 636.8))); });
    // flat cable to the power card, under its cover
    ct.add(rbox(92, 676, 297.4, 104, 712, 300, 0.4), WHT); ct.add(rbox(104, 678, 285, 176, 710, 287, 0.5), WHT); ct.add(rbox(100.5, 678, 286, 104.5, 710, 299, 0.4), WHT);

    // ---------- 5 power card on its plate ----------
    const pw = K.group('power', [-1.25, 0.05, 0.1]);
    pw.add(sz(rect(6, 533, 244, 818, 3), [], 238, 1.6, 0.3), GALV); [[6, 7.6], [242.4, 244]].forEach(([a, b]) => pw.add(box(a, 536, 239.6, b, 815, 258), GALV));
    [[14, 540], [236, 540], [14, 811], [236, 811]].forEach(([x, y]) => bolt(pw, x, y, 239.6, 3.4));
    board(pw, 18, 548, 232, 812, 245, PCB2); [[24, 554], [226, 554], [24, 806], [226, 806], [226, 690]].forEach(([x, y]) => { pw.add(rod('z', 3, x, y, 239.4, 6, 12), ZN); bolt(pw, x, y, 246.6, 2.2); });
    const pb = []; const blk = (x0, y0, x1, y1, h, c, b = 1) => { pb.push([x0, y0, x1, y1]); pw.add(rbox(x0, y0, 246.6, x1, y1, 246.6 + h, b), c); };
    blk(84, 692, 134, 738, 33, BLK); pw.add(rbox(80, 700, 246.6, 138, 730, 270, 1), WIND); pb.push([80, 700, 138, 730]); // main transformer
    blk(148, 664, 188, 684, 26, BLK); blk(148, 640, 188, 660, 26, BLK); blk(84, 770, 104, 800, 24, SOFT); blk(110, 768, 144, 796, 22, { look: 'plastic', c: 0x7a5a20 }); blk(152, 782, 184, 804, 20, BLK); blk(196, 770, 214, 790, 16, WHT); blk(196, 700, 212, 716, 12, WHT);
    [[90, 676], [106, 678], [98, 660], [114, 660], [122, 676]].forEach(([x, y]) => { elco(pw, x, y, 246.6, 7, 30); pb.push([x - 7, y - 7, x + 7, y + 7]); });
    pw.add(rbox(24, 640, 246.6, 34, 720, 264, 0.6), BLK); pb.push([24, 640, 34, 720]); for (let i = 0; i < 24; i++) pw.add(box(26, 645 + i * 3, 263.8, 32, 646.2 + i * 3, 264.3), ZN);
    // relays 1 and 2 with terminals 01-06, seen below the control card plate
    blk(166, 574, 181, 604, 26, WHT); blk(188, 574, 203, 604, 26, WHT); pb.push([160, 552, 210, 566]); pw.add(rbox(162, 552, 246.6, 206, 565, 261, 0.5), { look: 'plastic', c: 0x2b7a4b }); for (let i = 0; i < 6; i++) { pw.add(rod('z', 2.2, 166.5 + i * 7, 558.5, 260.9, 0.5, 14), ZN); pw.add(box(165 + i * 7, 558.1, 261.3, 168 + i * 7, 558.9, 261.6), BLK); }
    txt(pw, 'vfd-r1', '1', 173.5, 589, 272.8, 8); txt(pw, 'vfd-r2', '2', 195.5, 589, 272.8, 8);
    [[30, 9], [76, 5], [106, 5], [132, 4]].forEach(([x, n]) => { plug(pw, x, 552, 246.6, n); pb.push([x, 552, x + n * 4 + 3, 562]); });
    chips(pw, 40, 566, 224, 806, 246.6, 78, pb);

    // ---------- 6 inrush card on its bracket ----------
    const ir = K.group('inrush', [-2.3, -0.36, 0.6]);
    board(ir, 23, 505, 228, 634, 190); [[28, 510], [120, 510], [222, 510], [28, 629], [222, 629]].forEach(([x, y]) => { bolt(ir, x, y, 191.6, 2.6); ir.add(rod('z', 4, x, y, 176, 14.2, 6), ZN); });
    const ib = []; const ik = (x0, y0, x1, y1, h, c) => { ib.push([x0, y0, x1, y1]); ir.add(rbox(x0, y0, 191.6, x1, y1, 191.6 + h, 1), c); };
    ik(66, 600, 88, 630, 30, YEL); ik(90, 600, 112, 630, 30, YEL); ik(122, 622, 164, 631, 22, SOFT); ik(122, 604, 164, 618, 30, BLK); ik(130, 594, 156, 601, 18, SOFT);
    ik(86, 512, 118, 548, 34, IVO); ik(134, 512, 156, 548, 34, IVO); ik(160, 512, 182, 548, 34, IVO); ik(198, 520, 224, 552, 34, BLK); ik(198, 556, 224, 588, 34, BLK); ik(56, 562, 196, 572, 20, SOFT);
    [[44, 540], [60, 540]].forEach(([x, y]) => { elco(ir, x, y, 191.6, 7, 24); ib.push([x - 7, y - 7, x + 7, y + 7]); });
    plug(ir, 28, 610, 191.6, 4); plug(ir, 34, 514, 191.6, 5); plug(ir, 28, 570, 191.6, 3, 4, SOFT); ib.push([28, 610, 50, 620], [34, 514, 58, 524], [28, 570, 44, 580]); chips(ir, 30, 512, 224, 630, 191.6, 34, ib);
    // bracket (light plastic) between the rectifier modules and the card
    ir.add(sz(rect(94, 512, 233, 632, 3), [rect(122, 530, 150, 616, 3), rect(178, 530, 204, 616, 3)], 170, 5, 0.6), WHT); [[104, 518], [164, 518], [224, 518], [104, 626], [224, 626]].forEach(([x, y]) => ir.add(rod('z', 4.5, x, y, 122.5, 48, 14), WHT)); [[28, 510], [28, 629]].forEach(([x, y]) => ir.add(rbox(x - 6, y - 5, 172, x + 72, y + 5, 176, 0.5), WHT)); [[120, 510], [222, 510], [222, 629]].forEach(([x, y]) => ir.add(rbox(x - 7, y - 6, 172, x + 7, y + 6, 176.2, 0.5), WHT));

    // ---------- 7 gate drive card ----------
    const ga = K.group('gate', [-1.25, -0.28, 0.65]);
    board(ga, 26, 328, 226, 443, 204); [[31, 333], [31, 438], [221, 333], [221, 438]].forEach(([x, y]) => { bolt(ga, x, y, 205.6, 2.6); ga.add(rod('z', 4, x, y, 128, 76.2, 14), WHT); });
    const gb = []; [[42, 372], [98, 376], [154, 378], [126, 412]].forEach(([x, y]) => { ga.add(rbox(x, y, 205.6, x + 22, y + 22, 227, 1), WHT); gb.push([x, y, x + 22, y + 22]); });
    ga.add(rbox(46, 424, 205.6, 96, 434, 216, 0.6), IVO); gb.push([46, 424, 96, 434]); elco(ga, 180, 424, 205.6, 7, 24); gb.push([172, 416, 188, 432]);
    [38, 74, 108, 146, 184].forEach((x, i) => { plug(ga, x, 332, 205.6, i === 1 ? 4 : 6, 4, i % 2 ? WHT : SOFT); gb.push([x, 332, x + 28, 342]); }); chips(ga, 34, 345, 218, 436, 205.6, 44, gb);
    // bracket: two side plates and a cross bar to the walls
    ga.add(rbox(20, 440, 128, 232, 447, 133, 0.6), WHT); [[20, 27], [225, 232]].forEach(([a, b]) => ga.add(rbox(a, 330, 128, b, 447, 132, 0.5), WHT));

    // ---------- 8 mains terminals 91, 92, 93 and bars to the rectifier ----------
    const ma = K.group('mains', [-3.5, -0.32, 0.25]);
    const well = (g, xs, x0, x1, zf, id) => { g.add(sz(rect(x0, 84, x1, 255, 2), [], 212, 6, 0.6), DARK); const w = [x0, (xs[0] + xs[1]) / 2 - 1, (xs[1] + xs[2]) / 2 - 1, x1 - 2]; w.forEach(x => g.add(sx(round([[218, 88], [zf - 12, 88], [zf + 6, 108], [zf + 6, 255], [218, 255]]), [], x, 2, 0.2), DARK)); xs.forEach((x, i) => { g.add(rbox(x - 12, 190, 218, x + 12, 252, zf - 4.2, 0.6), DARK); g.add(rod('z', 5.5, x, 112, 218, 0.6, 24), WHT); txt(g, id + i, 'RSTUVW'[i + (id === 'vfd-u' ? 3 : 0)], x, 112, 218.9, 7); }); };
    well(ma, MX, 3, 122, 272, 'vfd-m');
    MX.forEach((x, i) => { const b = BX[i]; const P = [[x, 175], [x, 328], [b, 420], [b, 514]]; ma.add(sz(bar(P, i < 3 ? 32 : 26).map(p => p), [ell(x, 188, 5.5, 5.5, 24), ell(b, 502, 4.5, 4.5, 20)], 268, 4, 0.5), TIN); nutz(ma, x, 230, 272, 8); if (i !== 1) nutz(ma, x, 309, 272, 8);
      ma.add(rod('z', 5, b, 502, 262, 14, 18), ZN); nutz(ma, b, 502, 272, 7);
      // cable lug and bolt of the ship's cable are left out: the terminal hole stays free
      const s = SX[i]; ma.add(rbox(b - 12, 490, 264, b + 12, 514, 268, 0.4), TIN); ma.add(rbox(b - 12, 490, 126, b + 12, 494, 266, 0.4), TIN); ma.add(sz(bar([[b, 490], [s, 550], [s, 566]], 22), [], 122.2, 4, 0.4), TIN); bolt(ma, s, 558, 126.2, 4.6); });
    // insulating plates beside the bars
    [[2.2, 97, 333], [123.5, 97, 333]].forEach(([x, a, b]) => ma.add(sx(round([[214, 97], [276, 97], [328, 160], [328, b], [214, b]]), [], x, 1.2), WHT));
    ink(ma, 'vfd-ml', 5, 200, 120, 216, 272.9, 14, (c, k, P) => { c.fillStyle = '#111'; c.font = `700 ${6 * k}px Arial, sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; ['91', '92', '93'].forEach((s, i) => c.fillText(s, ...P(MX[i], 209))); });

    // ---------- 9 motor terminals 96, 97, 98 and output posts ----------
    const mo = K.group('motor', [-2.15, -0.15, 0.55]);
    well(mo, UX, 126, 246, 244, 'vfd-u');
    UX.forEach((x, i) => { const p = IX[i]; mo.add(sz(bar([[x, 205], [x, 262 + (i === 0 ? -2 : 0)], [p, 307]], 24 + (i === 2 ? 6 : 0)), [], 238.4, 3.6, 0.5), TIN); mo.add(sz(rect(x - 16, 175, x + 16, 258, 2), [ell(x, 188, 5.5, 5.5, 24)], 242, 2.4, 0.4), TIN); bolt(mo, x, 230, 244.4, 4.6); mo.add(sz(ell(p, 307, 14, 14, 30), [], 238.2, 4, 0.5), TIN); bolt(mo, p, 307, 242.2, 5.4); });
    mo.add(sx(round([[214, 97], [276, 97], [328, 160], [328, 333], [214, 333]]), [], 246.6, 1.2), WHT, 'f');
    ink(mo, 'vfd-ul', 128, 200, 244, 216, 244.9, 14, (c, k, P) => { c.fillStyle = '#111'; c.font = `700 ${6 * k}px Arial, sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; ['96', '97', '98'].forEach((s, i) => c.fillText(s, ...P(UX[i], 209))); });

    // ---------- 10 terminal plate: cable clamps, earth terminals, mixing fan ----------
    const cl = K.group('clamp', [-1.1, -0.5, 0.5]);
    cl.add(sz(rect(1.8, 0, 248.2, 83, 1), [rect(106, 45, 144, 65, 1), ...[20, 40, 60, 80, 170, 190, 230].flatMap(x => [rr(x, 74, 2.4, 9), rr(x, 48, 2.4, 9)])], 205, 6.8, 0.4), GALV); cl.add(rbox(1.8, 0, 196, 248.2, 1.8, 206, 0.3), GALV);
    const clamp = (x0, y0, w = 49, h = 29) => { const x1 = x0 + w, y1 = y0 + h; cl.add(sx([[212, y0], [262, y0], [262, y0 + 2], [214, y0 + 2], [214, y1 - 2], [262, y1 - 2], [262, y1], [212, y1]], [], x0, 1.8), GALV); cl.add(sx([[212, y0], [262, y0], [262, y1], [212, y1]], [], x1 - 1.8, 1.8), GALV); cl.add(rbox(x0, y0, 260, x1, y1, 262.4, 0.4), GALV); cl.add(rbox(x0 + 3, y0 + 2, 236, x1 - 3, y1 - 2, 239, 0.6), ZN); cl.add(rod('z', 3.6, x0 + w / 2, y0 + h / 2, 239, 44, 16), ZN); cl.add(rod('z', 7, x0 + w / 2, y0 + h / 2, 282, 6.5, 6), ZN); };
    [5, 74, 127, 195].forEach(x => clamp(x, 8)); clamp(176, 43, 46, 27);
    cl.add(rbox(105, 44, 188, 145, 66, 207, 0.6), BLK); cl.add(sz(ell(125, 55, 9.4, 9.4, 30), [ell(125, 55, 8.6, 8.6, 30)], 211.6, 0.7), BLK); cl.add(rod('z', 4, 125, 55, 206, 4.4, 20), SOFT); for (let i = 0; i < 7; i++) { const a = i / 7 * 2 * Math.PI, c = Math.cos(a), s = Math.sin(a); cl.add(sz(strip([125 + 4 * c, 55 + 4 * s], [125 + 8.2 * Math.cos(a + 0.5), 55 + 8.2 * Math.sin(a + 0.5)], 2.6), [], 207.4, 1), SOFT); }
    [[42, 76, 59], [129, 198, 145, 182]].forEach(([a, b, ...xs]) => { cl.add(sz(rect(a, -21, b, 2, 3), [], 206.4, 3, 0.4), GALV); xs.forEach(x => { cl.add(rod('z', 4, x, -10, 209, 20, 16), ZN); nutz(cl, x, -10, 209.4, 7); }); });
    ink(cl, 'vfd-pe', 44, -5, 200, 3, 209.7, 14, (c, k, P) => { c.strokeStyle = '#111'; c.lineWidth = 0.5 * k; [48.5, 157, 170].forEach(x => { const l = (a, b, d, e) => { c.beginPath(); c.moveTo(...P(a, b)); c.lineTo(...P(d, e)); c.stroke(); }; l(x, 2.4, x, -0.6); l(x - 2.4, -0.6, x + 2.4, -0.6); l(x - 1.6, -1.8, x + 1.6, -1.8); l(x - 0.8, -3, x + 0.8, -3); }); });

    // ---------- 11 brake: module (optional) and terminals 81, 82 ----------
    const b1 = K.group('brake', [0, 0, 0]);
    const igbt = (g, x, y0, y1, o = {}) => { const w = 72, yc = (y0 + y1) / 2; g.add(rbox(x - w / 2 + 4, y0 - 14, 83, x + w / 2 - 4, y1 + 14, 100, 1.2), BLK); [[x - w / 2 + 6, y0 - 9], [x + w / 2 - 6, y0 - 9], [x - w / 2 + 6, y1 + 9], [x + w / 2 - 6, y1 + 9]].forEach(([a, b]) => { g.add(rbox(a - 6, b - 6, 83, a + 6, b + 6, 90, 1), BLK); bolt(g, a, b, 90, 3); });
      board(g, x - w / 2, y0, x + w / 2, y1, 102, PCB2); g.add(rbox(x - 14, yc - 12, 103.6, x + 4, yc + 14, 109, 0.8), SOFT); g.add(rbox(x + 8, yc + 18, 103.6, x + 22, yc + 30, 108, 0.6), BLK); chips(g, x - w / 2 + 4, y0 + 4, x + w / 2 - 4, y1 - 4, 103.6, 14, [[x - 14, yc - 12, x + 4, yc + 14], [x + 8, yc + 18, x + 22, yc + 30], ...(o.busy || [])]); };
    igbt(b1, 54, 494, 562, { busy: [[15, 500, 41, 562]] }); b1.add(rbox(21, 520, 103.6, 37, 556, 116, 0.6), WHT);
    [42, 66].forEach(x => { b1.add(rbox(x - 9, 473, 100, x + 9, 491, 104, 0.5), TIN); bolt(b1, x, 481, 104, 4.4); });
    const b2 = K.group('brake', [-2.15, 0.25, 0.75], false, [-0.3, 0.34, -0.3]);
    b2.add(rbox(132, 286, 250, 240, 352, 283, 1.2), DARK); [152, 217].forEach((x, i) => { b2.add(sz(rect(x - 19, 280, x + 19, 356, 2), [ell(x, 292, 5.5, 5.5, 24)], 286, 4, 0.5), TIN); b2.add(rbox(x - 14, 284, 282.8, x + 14, 350, 286.2, 0.4), DARK); bolt(b2, x, 318, 290, 4.6); txt(b2, 'vfd-b' + i, ['81', '82'][i], x, 340, 290.5, 8); b2.add(sz(rect(x + (i ? 5 : -8) - 12, 260, x + (i ? 5 : -8) + 12, 300, 2), [], 246, 4, 0.4), TIN); nutz(b2, x + (i ? 5 : -8), 270, 250, 6.4); });

    // ---------- 12 rectifier: three SCR/diode modules with DC bars ----------
    const sc = K.group('scr', [0, 0, 0]);
    SX.forEach(x => { sc.add(rbox(x - 25, 529, 83, x + 25, 632, 92, 1.2), DARK); sc.add(rbox(x - 17, 537, 91.8, x + 17, 622, 112, 1.4), BLK); [558, 580.5, 603].forEach(y => { sc.add(rbox(x - 11, y - 8.5, 111.8, x + 11, y + 8.5, 114, 0.4), TIN); }); [569.3, 591.8].forEach(y => sc.add(rbox(x - 15, y - 1, 111.8, x + 15, y + 1, 118, 0.3), BLK)); [534, 627].forEach(y => bolt(sc, x, y, 92, 3.4)); sc.add(rod('z', 5.4, x, 558, 113.8, 8.5, 18), ZN); });
    // plus and minus bar over all three modules
    [[580.5, 94], [603, 94]].forEach(([y, a], i) => { sc.add(sz(rect(a, y - 7.5, 232, y + 7.5, 1), [], 114.2 + i * 0.3, 4, 0.4), CU); SX.forEach(x => bolt(sc, x, y, 118.3 + i * 0.3, 4.4)); });
    sc.add(sz(rect(80, 595.5, 93, 668, 1), [], 114.5, 4, 0.4), CU); sc.add(box(92, 595.6, 114.6, 95, 610.4, 118.3), CU); sc.add(sz(rect(233, 573, 245, 668, 1), [], 114.2, 4, 0.4), CU); sc.add(box(231, 573.1, 114.3, 234, 587.9, 118), CU);

    // ---------- 13 DC inductor behind its plastic cover, with the two rails to the capacitors ----------
    const dc = K.group('dcl', [0.0, 0, 0]);
    // iron core with two coils (shape estimated: the maker shows only its front)
    dc.add(sz(rect(24, 684, 226, 824), [rect(66, 714, 112, 794), rect(138, 714, 184, 794)].slice(0, 0).concat([rect(88, 712, 162, 796)]), 48, 62, 0.8), LAM);
    [[56, 0], [194, 1]].forEach(([x]) => { const s = K.shp(rect(x - 42, 32, x + 42, 126, 14), [rect(x - 33, 46, x + 33, 112, 3)]); const g = K.coil(s, 78, 6, 1); g.rotateX(-Math.PI / 2); g.translate(0, 0, 158); const h = new T.Matrix4(); g.translate(0, 715, 0); dc.add(M(g), WIND); });
    [[36, 676], [214, 676], [36, 832], [214, 832]].forEach(([x, y]) => dc.add(rbox(x - 10, y - 8, 40, x + 10, y + 8, 120, 1), GALV));
    const cv = K.group('dcl', [0, 0, 0]);
    cv.add(sz(rect(3, 648, 247, 840, 4), [ell(71, 679, 10, 10, 26), ell(202, 686, 10, 10, 26), ell(71, 815, 10, 10, 26), ell(222, 822, 10, 10, 26)], 156, 12, 1), IVO);
    cv.add(sz([[41, 649], [41, 741], [96, 803], [96, 839], [114, 839], [114, 724], [84, 706], [174, 706], [142, 724], [142, 839], [163, 839], [163, 826], [243, 735], [243, 649]], [ell(71, 679, 11, 11, 26), ell(202, 686, 11, 11, 26)], 167.8, 18, 1), IVO);
    cv.add(sz([[3, 648], [247, 648], [247, 653], [3, 653]], [], 156.2, 31, 0.8), IVO);
    [[71, 679], [202, 686], [71, 815], [222, 822]].forEach(([x, y]) => { cv.add(rod('z', 9, x, y, 126, 40, 22), TIN); });
    txt(cv, 'vfd-pw', '+W', 30, 800, 168.6, 11, '#4a463a'); txt(cv, 'vfd-pb', 'B', 200, 818, 168.6, 11, '#4a463a');
    const ra = K.group('dcl', [0, 0, 0.42]);
    [[71, 815, 12, 1], [222, 822, 237, -1]].forEach(([xt, yt, x, s]) => { ra.add(sz(strip([xt - s * -8, yt + 8], [x + s * 14, yt - 52], 17), [ell(xt, yt, 4, 4, 14)], 189, 5, 0.6), CU); bolt(ra, xt, yt, 194, 5); ra.add(rod('z', 8, xt, yt, 166, 23, 20), ZN);
      ra.add(tube([[x + s * 14, yt - 50, 191.5], [x + s * 5, yt - 70, 191.5], [x, yt - 95, 191.5], [x, 600, 191.5], [x, 450, 191.5], [x, 350, 191.5], [x, 322, 191.5]], 6.4, 40, 14), { look: 'plastic', c: s > 0 ? 0xa8261f : 0x2a2d31 }); ra.add(sz(rect(x - 8, 258, x + 8, 324, 1.5), [ell(x, 300, 3, 3, 12)], 189, 5, 0.6), CU); nutz(ra, x, 268, 194, 5.4); ra.add(rod('z', 5, x, 268, 160, 29, 16), ZN); });

    // ---------- 14 capacitor bank and balance card ----------
    const cp = K.group('cap', [1.4, -0.3, 0.6]);
    [[70, 160], [70, 238], [180, 160], [180, 238]].forEach(([x, y]) => { const g = K.lathe([[0, 0], [0, 35.5], [1.6, 38], [104, 38], [105.5, 36.5], [105.5, 0]], 48); cp.add(K.put(S0(g), 'z', (x - W / 2) * U, y * U, 44 * U), SLV); const e = K.lathe([[0, 0], [0, 33.5], [0.5, 33.5], [0.5, 0]], 40); cp.add(K.put(S0(e), 'z', (x - W / 2) * U, y * U, 43.6 * U), AL); cp.add(rod('z', 5, x, y, 41.6, 2.2, 16), RUB); });
    cp.add(sz(rect(4, 76, 246, 285, 2), [], 150, 1.6, 0.3), GALV); cp.add(sz(rect(10, 118, 240, 282, 2), [], 152, 1.4, 0.2), WHT);
    cp.add(sz(rect(4.5, 122, 119, 280, 2), [], 154, 2, 0.4), CU); cp.add(sz(rect(131, 122, 245.5, 280, 2), [], 154, 2, 0.4), CU); [[58, 160], [82, 160], [58, 238], [82, 238], [168, 160], [192, 160], [168, 238], [192, 238]].forEach(([x, y]) => bolt(cp, x, y, 156, 4.4));
    board(cp, 74, 106, 176, 252, 172); [[80, 112], [170, 112], [80, 246], [170, 246]].forEach(([x, y]) => { cp.add(rod('z', 3.2, x, y, 155.6, 16.6, 6), ZN); bolt(cp, x, y, 173.6, 2.6); });
    const kb = []; [[84, 214, 106, 240], [112, 216, 126, 236], [140, 224, 158, 240], [82, 178, 100, 202], [96, 172, 124, 200], [116, 146, 142, 172], [146, 156, 170, 176], [118, 122, 146, 142]].forEach((q, i) => { kb.push(q); cp.add(rbox(q[0], q[1], 173.6, q[2], q[3], 173.6 + (i % 3 === 1 ? 10 : 20), 1), i % 2 ? YEL : WHT); }); chips(cp, 80, 112, 170, 246, 173.6, 14, kb);
    [[3.4, 5], [245, 246.6]].forEach(([a, b], i) => cp.add(sx(round([[150, 76], [186, 76], [186, 300, 6], [176, 316, 6], [176, 330], [186, 338], [186, 372, 8], [150, 372, 8]]), [], a, b - a), GALV));

    // DC bars from the capacitor bank up to the inverter modules
    const db = K.group('cap', [1.4, -0.3, 0.6]);
    [[92, 440], [170, 463]].forEach(([x, y], i) => { db.add(sz(rect(x - 7, 272, x + 7, y + 6, 1), [], 157 - 0.2, 2.4, 0.3), CU); db.add(sz(rect(30, y - 6, 232, y + 6, 1), [], 159, 2.4, 0.3), CU); IX.forEach(q => { const xx = q + (i ? 12 : -12); db.add(rod('z', 5, xx, y, 104, 55, 16), TIN); bolt(db, xx, y, 161.4, 3.6); }); });

    // ---------- 15 inverter: three IGBT modules with current sensors ----------
    const ig = K.group('igbt', [0, 0, 0]);
    IX.forEach((x, i) => { igbt(ig, x, 352, 434); [-12, 12].forEach(d => ig.add(rbox(x + d - 9, d < 0 ? 434 : 440, 99.8, x + d + 9, d < 0 ? 449 : 472, 104, 0.5), TIN)); ig.add(rbox(x - 12, 326, 99.8, x + 12, 342, 104, 0.5), TIN); bolt(ig, x - 6, 335, 104, 3.4); bolt(ig, x + 6, 335, 104, 3.4); ig.add(rbox(x - 9, 300, 104, x + 9, 340, 107, 0.5), TIN);
      ig.add(sz(rect(x - 26, 284, x + 26, 330, 3), [ell(x, 307, 11, 11, 28)], 116, 32, 1.2), { look: 'plastic', c: 0x2f3338 }); ig.add(rbox(x + 14, 326, 122, x + 25, 338, 140, 0.6), WHT);
      ig.add(rod('z', 9, x, 307, 100, 138, 26), TIN); ig.add(rod('z', 9.6, x, 307, 170, 40, 26), DARK); txt(ig, 'vfd-ph' + i, 'UVW'[i], x - 18, 294, 148.4, 8, '#e8eaec'); });
    ig.add(rbox(18, 281, 114, 247, 284, 150, 0.5), WHT); ig.add(rbox(18, 284, 83, 23, 290, 118, 0.5), WHT); ig.add(rbox(91, 284, 83, 95, 290, 118, 0.5), WHT);

    // ---------- 16 heat sink ----------
    const hs = K.group('sink', [0, 0, 0]);
    hs.add(rbox(3, 284, 66, 247, 648, 83, 0.8), AL); for (let i = 0; i < 48; i++) hs.add(box(6 + i * 5, 286, 5, 7.3 + i * 5, 646, 66.2), FIN);
    [[12, 300], [125, 300], [238, 300], [12, 470], [12, 640], [240, 500]].forEach(([x, y]) => bolt(hs, x, y, 83, 3.4));

    // ---------- 17 heat sink fan ----------
    const FC = [125, 80], hf = K.group('hfan', [0.2, -0.72, 0.4]);
    const blade = (g, cx, cy, cz, r0, r1, w, n, tw, c) => { for (let k = 0; k < n; k++) { const P = [], N = 7; for (let i = 0; i <= N; i++) { const r = r0 + (r1 - r0) * i / N; P.push([r, -w / 2 * (0.7 + 0.5 * i / N) + 0.018 * (r - r0) ** 1.6]); } for (let i = N; i >= 0; i--) { const r = r0 + (r1 - r0) * i / N; P.push([r, w / 2 * (0.7 + 0.5 * i / N) + 0.018 * (r - r0) ** 1.6]); } const q = K.slab(P, -0.9, 1.8, 0.3), p = q.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) + (p.getZ(i) - 0.018 * Math.max(0, p.getX(i) - r0) ** 1.6) * tw); q.computeVertexNormals(); q.rotateY(k / n * 2 * Math.PI); q.translate(cx, cy, cz); g.add(M(q), c); } };
    const oval = (r, f, n = 64) => Array.from({ length: n }, (_, i) => { const a = i / n * 2 * Math.PI; return [FC[0] + r * Math.cos(a), FC[1] + Math.max(-f, Math.min(f, r * Math.sin(a)))]; });
    hf.add(slab(oval(86, 75), 12, 50, 1, [oval(80, 72.5)]), DARK); [[12, 3], [59, 3]].forEach(([y, h]) => hf.add(slab(oval(87.5, 76), y, h, 0.6, [oval(80, 72.5)]), DARK));
    [0, 60, 120, 180, 240, 300].forEach(a => { const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180); hf.add(M(K.rod('y', 1, 0, 0, 0, 1, 6)).scale(0.001, 0.001, 0.001), DARK, 'x'); if (s !== 0) return; hf.add(rod('y', 5, FC[0] + 84 * c, 12, FC[1], 50, 16), DARK); });
    [45, 135, 225, 315].forEach(a => { const r = a * Math.PI / 180; hf.add(M((() => { const q = K.box(28, 57, -2, 77, 60, 2); q.rotateY(r); q.translate(FC[0], 0, FC[1]); return q; })()), DARK); });
    hf.add(rod('y', 30, FC[0], 55, FC[1], 6, 36), DARK);
    // grille plate under the fan
    const gs = []; for (let i = 0; i < 9; i++) { const d = -44 + i * 11; [[-68, -40], [40, 68]].forEach(([a, b]) => { gs.push(rect(FC[0] + a, FC[1] + d - 2.6, FC[0] + b, FC[1] + d + 2.6, 2.4)); gs.push(rect(FC[0] + d - 2.6, FC[1] + a * 0.94, FC[0] + d + 2.6, FC[1] + b * 0.94, 2.4)); }); }
    hf.add(slab(round([[8, 6, 14], [242, 6, 14], [242, 148, 4], [8, 148, 4]]), 3, 1.6, 0.3, gs.filter(q => { const cx = q.reduce((s, p) => s + p[0], 0) / q.length - FC[0], cz = q.reduce((s, p) => s + p[1], 0) / q.length - FC[1]; return Math.hypot(cx, cz) < 80; })), GALV); [[18, 142], [232, 142]].forEach(([x, z]) => { hf.add(rod('y', 4, x, 1, z, 2, 6), ZN); });
    [[24, 24], [226, 24], [24, 136], [226, 136]].forEach(([x, z]) => hf.add(rod('y', 3, x, 4, z, 10, 12), ZN)); hf.add(rbox(20, 9, 20, 34, 12.4, 140, 0.4), GALV); hf.add(rbox(216, 9, 20, 230, 12.4, 140, 0.4), GALV);
    hf.add(tube([[150, 61, 100], [165, 68, 125], [168, 70, 148], [168, 70, 160]], 2.6, 20, 8), RUB);
    const hr = K.group('hfan', [0.2, -0.72, 0.4]); hr.add(rod('y', 34, FC[0], 16, FC[1], 38, 48), SOFT); hr.add(rod('y', 33, FC[0], 15.2, FC[1], 1, 48), ZN); blade(hr, FC[0], 35, FC[1], 33, 70, 34, 7, 0.55, DARK); hr.mv = (o, s, a) => K.about(o, 'y', -a * 5, 0, 0, FC[1] * U);

    // ---------- 18 top fan ----------
    const TC = [125, 248.5], tf = K.group('tfan', [0, 0.62, 0.25]);
    tf.add(sz(rect(83, 845.2, 167, 884, 1), [], 207, 1.4, 0.2), GALV); [[83, 84.4], [165.6, 167]].forEach(([a, b]) => tf.add(rbox(a, 845.2, 208.4, b, 884, 289, 0.2), GALV)); tf.add(sz(rect(83, 845.2, 167, 884, 1), [], 288.6, 1.4, 0.2), GALV);
    [[83, 60], [167, 190]].forEach(([a, b]) => tf.add(rbox(Math.min(a, b) + (a > b ? 11 : 0), 845.2, 214, Math.max(a, b) - (a < b ? 11 : 0), 846.8, 283, 0.3), GALV)); [[77, 224], [77, 273], [173, 224], [173, 273]].forEach(([x, z]) => bolty(tf, x, 846.8, z, 3));
    tf.add(slab([[84.4, 208.6], [165.6, 208.6], [165.6, 288.4], [84.4, 288.4]].map(p => p), 848, 25, 0.6, [ell(125, 248.5, 38, 38, 48)]), BLK); 
    const rg = [37, 29, 21, 13]; rg.forEach(r => { const t = new T.TorusGeometry(r, 0.9, 8, 48); t.rotateX(Math.PI / 2); t.translate(TC[0], 876, TC[1]); tf.add(M(t), ZN); }); [[1, 0], [0, 1]].forEach(([a, b]) => tf.add(box(TC[0] - 39 * a - 0.9 * b, 874.4, TC[1] - 39 * b - 0.9 * a, TC[0] + 39 * a + 0.9 * b, 876, TC[1] + 39 * b + 0.9 * a), ZN));
    tf.add(slab([[84.4, 208.6], [165.6, 208.6], [165.6, 288.4], [84.4, 288.4]], 881.8, 1.6, 0.2, [ell(125, 248.5, 38.5, 38.5, 48)]), GALV);
    tf.add(rod('y', 15, TC[0], 848.4, TC[1], 3, 28), BLK); [30, 150, 270].forEach(a => tf.add(M((() => { const q = K.box(12, 848.6, -1.6, 38.5, 851, 1.6); q.rotateY(a * Math.PI / 180); q.translate(TC[0], 0, TC[1]); return q; })()), BLK));
    const tr = K.group('tfan', [0, 0.62, 0.25]); tr.add(rod('y', 15, TC[0], 852.4, TC[1], 19, 32), SOFT); blade(tr, TC[0], 862, TC[1], 14.5, 36.5, 17, 9, 0.62, SOFT); tr.mv = (o, s, a) => K.about(o, 'y', a * 6, 0, 0, TC[1] * U);

    // ---------- paths ----------
    const P = L => L.map(([x, y, z]) => [(x - W / 2) * U, y * U, z * U]), lead = (id, p, c, r = 4, o = {}) => K.lead(id, P(p), c, Object.assign({ r: r * U }, o));
    const L1 = [0xf97316, 0x22c55e, 0x8b5cf6], O3 = [0x0ea5e9, 0xeab308, 0xec4899], PL = 0xef4444, MI = 0x3b82f6, SG = 0x38bdf8, AIR = 0x7dd3fc, WARM = 0xfb923c;
    MX.forEach((x, i) => { const b = BX[i], s = SX[i]; lead('in' + (i + 1), [[x, -70, 285], [x, 60, 285], [x, 188, 282], [x, 328, 282], [b, 420, 282], [b, 502, 282]], L1[i], 5); lead('in' + (i + 1), [[b, 502, 282], [b, 486, 262], [b, 486, 140], [b + 4, 494, 132], [s, 556, 136]], L1[i], 5); });
    lead('soft', [[108, 558, 140], [70, 556, 170], [70, 540, 236]], 0xeab308, 4, { dash: 5 }); lead('soft', [[70, 540, 236], [40, 575, 240], [16, 560, 226], [14, 480, 212], [14, 290, 212], [20, 262, 204], [70, 240, 172]], 0xeab308, 4, { dash: 14 });
    lead('dcp', [[219, 603, 134], [150, 603, 134], [92, 612, 140], [82, 660, 150], [71, 679, 196], [71, 750, 200], [71, 815, 206]], PL, 5); lead('dcm', [[240, 822, 206], [236, 750, 206]].reverse().concat([[222, 822, 208], [205, 750, 200], [202, 686, 196], [214, 640, 150], [219, 580, 134]]), MI, 5);
    lead('rp', [[71, 815, 206], [28, 765, 206], [14, 720, 204], [14, 500, 204], [14, 290, 204], [20, 262, 200], [50, 240, 172], [70, 238, 166]], PL, 5); lead('rm', [[180, 238, 166], [215, 240, 172], [232, 262, 200], [236, 290, 204], [236, 500, 204], [236, 740, 204], [222, 815, 206]], MI, 5);
    lead('bus', [[70, 238, 168], [92, 280, 170], [92, 440, 170], [42, 440, 172]], PL, 4.5); lead('bus', [[92, 440, 170], [119, 440, 172], [196, 440, 172]], PL, 4.5);
    IX.forEach((x, i) => { const u = UX[i]; lead('u' + (i + 1), [[x, 390, 118], [x, 340, 116], [x, 312, 112], [x, 307, 250]], O3[i], 5); lead('u' + (i + 1), [[x, 307, 256], [(x + u) / 2, 285, 252], [u, 258, 256], [u, 188, 256], [u, 60, 270], [u, -70, 270]], O3[i], 5); });
    lead('sig', [[98, 650, 314], [120, 690, 296], [180, 700, 292], [214, 660, 292], [214, 604, 284], [212, 556, 268]], SG, 4, { dash: 11 }); lead('sig', [[212, 556, 268], [212, 520, 262], [208, 470, 246], [204, 432, 224]], SG, 4, { dash: 7 }); lead('sig', [[61, 640, 400], [61, 622, 340], [61, 634, 314]], SG, 4, { dash: 5 });
    IX.forEach((x, i) => { const q = [46, 116, 194][i]; lead('sig', [[q, 336, 226], [q, 322, 190], [x + 12, 330, 140], [x + 12, 372, 116]], SG, 3.4, { dash: 7 }); const m = [84, 160, 240][i]; lead('meas', [[x + 20, 332, 144], [m, 344, 172], [m, 450, 232], [m - 8, 500, 262], [[100, 130, 160][i], 556, 266]], 0x34d399, 3.4, { dash: 13 }); });
    [60, 125, 190].forEach(x => { lead('air', [[x, -90, 80], [x, 0, 80], [x, 110, 80], [x, 290, 36], [x, 460, 36], [x, 640, 36]], AIR, 5, { run: 1 }); lead('air', [[x, 640, 36], [x, 760, 26], [x, 850, 30], [x, 950, 30]], WARM, 5, { run: 1 }); });
    lead('air', [[190, 150, 400], [190, 150, 345], [190, 300, 320], [185, 480, 300], [240, 640, 270]].map(p => p), AIR, 3.5, { run: 1 }); lead('air', [[238, 640, 270], [238, 780, 262], [160, 832, 252], [125, 860, 250], [125, 950, 250]], WARM, 3.5, { run: 1 });
    lead('brk', [[92, 440, 174], [112, 440, 190], [170, 400, 236], [200, 372, 262], [217, 340, 302], [217, 210, 320], [217, -70, 320]], PL, 4.5); lead('brk', [[152, -70, 320], [152, 210, 320], [152, 318, 302], [146, 372, 250], [110, 455, 190], [66, 481, 128]], 0xf97316, 4.5); lead('brk', [[42, 481, 128], [34, 440, 150], [30, 330, 176], [60, 262, 176], [180, 238, 168]], MI, 4.5);
    lead('regen', [[223, -70, 270], [223, 188, 256], [223, 262, 256], [208, 307, 254]], 0xf97316, 5); lead('regen', [[208, 307, 250], [208, 312, 112], [208, 390, 118], [196, 440, 172], [92, 440, 174], [92, 280, 170], [70, 238, 168]], 0xf97316, 5);
    lead('chg', [[52, 238, 170], [52, 200, 182], [60, 160, 172]], PL, 6); lead('chg', [[198, 160, 172], [204, 200, 182], [198, 238, 170]], PL, 6);
    // printing: only the letters are drawn; the lights shine
    Object.values(K.mats).forEach(m => { const l = m.userData.l; if (l.ink) { m.alphaTest = 0.03; Object.defineProperty(m, 'transparent', { get: () => true, set: () => { /* stays on */ } }); } if (l.lit) { m.emissive.setHex(l.c); m.emissiveIntensity = 0.9; } });
  }

  const FR = [0.62, 0.22, 1], RT = [1, 0.16, 0.42];
  const MODEL = {
    id: 'vfd', title: 'Variable frequency drive', sub: 'After the Danfoss VLT FC 302, size D3h, 90 to 132 kW. Your drive’s manual governs.', alt: '3D model of a variable frequency drive, open at the front and at the right side: control panel, control card, power card, rectifier, DC inductor, capacitors, IGBT modules, heat sink, fans and terminals',
    mm: 250, poster: (window.ETO_P3D || {}).vfd, parts: PARTS, soloCut: [], build, flat: true, motion: { start: { on: 1, warn: 0, al: 0, fan: 0 }, speed: { on: 3, warn: 3, al: 4, fan: 0.7 }, turn: s => s.fan, run: () => ({ on: 1, fan: 1 }) },
    views: { home: FR, ex: [0.12, 0.14, 1], part: [0.5, 0.35, 1], parts: { hfan: [0.45, 0.9, 1], tfan: [0.4, 0.8, 1], cap: [0.8, 0.35, -0.8], sink: [0.75, 0.3, -1], dcl: [0.5, 0.25, 1], case: [0.7, 0.3, 1], lcp: [0.3, 0.15, 1] },
      quick: [['Front', [0, 0.02, 1]], ['Inside, right side', [1, 0.04, 0.06]], ['Front left', [-0.7, 0.25, 1]], ['Top', [0.05, 1, 0.12]], ['Back', [0.35, 0.15, -1]], ['Below', [0.35, -0.8, 0.75]]] },
    idle: 'Covers and the right side wall are off. Turn it to the right side to see how the parts sit behind each other. Use <b>Run</b> to see the cooling air. Tap a part to open it.',
    runText: 'Cooling air. <b>Light blue:</b> cool air goes in at the bottom. <b>Orange:</b> warm air goes out at the top. The duct at the back takes most of the heat.',
    pathTitle: 'How it works, step by step',
    path: [
      { t: 'The mains comes in', d: `Three phases go to terminals 91, 92 and 93 and up the bars to the rectifier modules. Orange L1, green L2, violet L3. <b>The bars are live as soon as the breaker is closed, also when the motor stands still.</b>`, on: ['mains', 'scr'], leads: ['in1', 'in2', 'in3'], view: FR, zoom: ['mains', 'scr', 'clamp'], st: { on: 1 } },
      { t: 'Soft charging', d: `At power on the capacitors are empty. The inrush card lets them fill slowly (yellow dashed, simplified). Then the rectifier modules take over. The circuit needs time to cool down: power on at most once in 2 minutes (${D1}).`, on: ['inrush', 'cap'], leads: ['soft'], view: [-0.35, 0.16, 1], zoom: ['inrush', 'cap'], st: { on: 1 } },
      { t: 'AC becomes DC', d: 'The rectifier makes a pulsing DC. The current goes through the DC inductor and down the two rails to the capacitors. Red is plus, blue is minus. The inductor and the capacitors make the DC smooth.', on: ['scr', 'dcl', 'cap'], leads: ['dcp', 'dcm', 'rp', 'rm'], view: [0.5, 0.2, 1], st: { on: 1 } },
      { t: 'DC becomes motor current', d: 'The IGBT modules switch the DC on and off very fast. Long and short pulses together build three phases with the wanted voltage and frequency. Each phase goes through its current sensor to U, V and W.', on: ['igbt', 'motor'], leads: ['bus', 'u1', 'u2', 'u3'], view: [0.45, 0.2, 1], zoom: ['igbt', 'motor', 'clamp'], st: { on: 1, fan: 1 } },
      { t: 'Who gives the orders', d: 'The panel or the control wires say “run” and how fast. The control card works out the pulses. They go through power card and gate drive card to the IGBTs (blue dashed). The current sensors report back (green dashed).', on: ['lcp', 'ctrl', 'power', 'gate', 'igbt'], leads: ['sig', 'meas'], view: [0.85, 0.2, 0.9], zoom: ['lcp', 'ctrl', 'power', 'gate', 'igbt'], st: { on: 1, fan: 1 } },
      { t: 'Cooling', d: `The heat sink fan blows air up through the duct at the back. It takes about 90 % of the heat (${D1}). The top fan cools the cards. Dust or a dead fan leads to alarm 29.`, on: ['sink', 'hfan', 'tfan'], leads: ['air'], view: RT, st: { on: 1, fan: 1 } },
      { t: 'The motor brakes', d: 'A heavy load that slows down drives the motor. It then works as a generator and sends energy back (orange). The DC voltage rises. The brake module sends the energy through terminals 82 and 81 to the brake resistor. Without a resistor the drive trips with alarm 7.', on: ['brake', 'igbt', 'cap'], leads: ['regen', 'brk'], view: [0.4, 0.2, 1], zoom: ['brake', 'motor', 'igbt', 'clamp'], st: { on: 1, warn: 1, fan: 1 } },
      { t: 'Power off is not safe yet', d: `The breaker is open and the lights are off. But the capacitors, the rails and the DC bars are still charged (red). <b>Wait at least 20 minutes and measure before you touch anything (${D1}).</b>`, on: ['cap', 'dcl', 'igbt'], leads: ['rp', 'rm', 'bus', 'chg'], view: [0.55, 0.15, 1], st: { on: 0 } }]
  };

  ETO.page({
    title: 'Variable Frequency Drive 3D Model', icon: '🧊', accent: '#4f46e5',
    subtitle: 'Built after one real drive, the Danfoss VLT FC 302 for 90 to 132 kW. Turn it, open it, disassemble it and follow the current from the mains to the motor. Tap any part to see what fails and what to check.',
    refs: ['Danfoss FC 302 Operating Guide', 'Danfoss exploded view of size D3h'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
