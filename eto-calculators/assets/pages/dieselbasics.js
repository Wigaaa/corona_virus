(function () {
  const { esc } = ETO;
  const { heading: H, stepList: L, table: TB, pageLink: A } = ETO.ui;
  const NOTE = '<p>General, maker-independent basics for ETOs. Figures are typical or the makers’ published values. The engine maker’s manuals, class rules and the safety management system always govern.</p>';
  const GP = '<p class="muted"><b>General practice:</b> the points in this list are common engine-room practice, not taken from one maker’s manual – your engine’s manuals govern.</p>';
  const AIR = 'stroke="#0ea5e9" stroke-width="2.4" fill="none" marker-end="url(#ah)"';
  const GAS = 'stroke="#9a3412" stroke-width="2.4" fill="none" marker-end="url(#ah)"';
  const FUEL = '#d97706';

  // ---------- Figure 1: four-stroke cycle (stepper) ----------
  // crank radius r, rod length Lr: piston pin from the crank angle (0 = top, clockwise)
  const F1 = () => { const D = ETO.D;
    const X0 = 200, X1 = 340, CX = 270, TOP = 104, CY = 420, r = 44, Lr = 190, PH = 46;
    const stroke = (th) => { const a = th * Math.PI / 180, px = CX + r * Math.sin(a), py = CY - r * Math.cos(a), pin = py - Math.sqrt(Lr * Lr - (px - CX) ** 2), top = pin - PH;
      return `<rect x="${X0 + 4}" y="${top.toFixed(1)}" width="${X1 - X0 - 8}" height="${PH}" rx="4" fill="color-mix(in srgb,var(--accent) 20%,var(--card))" stroke="var(--ink-2)" stroke-width="2"/>` +
        `<line x1="${CX}" y1="${pin.toFixed(1)}" x2="${px.toFixed(1)}" y2="${py.toFixed(1)}" stroke="var(--ink-2)" stroke-width="6" stroke-linecap="round"/>` +
        `<line x1="${CX}" y1="${CY}" x2="${px.toFixed(1)}" y2="${py.toFixed(1)}" stroke="var(--ink-2)" stroke-width="8" stroke-linecap="round"/>` + D.dot(px.toFixed(1), py.toFixed(1)); };
    const valve = (x, open) => `<line x1="${x}" y1="${TOP - 40}" x2="${x}" y2="${TOP + (open ? 14 : 0)}" stroke="var(--ink-2)" stroke-width="4"/><rect x="${x - 18}" y="${TOP + (open ? 10 : -4)}" width="36" height="6" rx="2" fill="var(--ink-2)"/>`;
    const R = (y, a, b) => D.t(440, y, a, 'lb', 'start') + (b ? D.t(440, y + 18, b, 'bs', 'start') : '');
    const s = D.t(270, 16, 'FOUR-STROKE (one cylinder, simplified)', 'zn') +
      `<path d="M${X0} ${TOP}V370M${X1} ${TOP}V370M${X0} ${TOP}H${CX - 40}M${CX + 40} ${TOP}H${X1}" stroke="var(--ink-2)" stroke-width="3" fill="none"/>` + D.t(190, 366, 'cylinder liner', 'bs', 'end') +
      D.hs('iv', `<rect class="hit" x="210" y="56" width="50" height="70"/>`) + D.t(190, 72, 'inlet valve', 'bs', 'end') +
      D.hs('ev', `<rect class="hit" x="280" y="56" width="50" height="70"/>`) + D.t(350, 72, 'exhaust valve', 'bs', 'start') +
      D.hs('in', `<line x1="${CX}" y1="48" x2="${CX}" y2="${TOP - 2}" stroke="${FUEL}" stroke-width="4"/>`) + D.t(CX, 40, 'fuel injector', 'bs') +
      `<g data-v="a">` + valve(240, true) + valve(300, false) + D.hs('pi', stroke(110)) + `<path ${AIR} d="M140 94H228"/>` + D.t(136, 98, 'air in', 'lb', 'end') + R(230, 'piston moves DOWN', 'inlet valve open') + `</g>` +
      `<g data-v="b">` + valve(240, false) + valve(300, false) + D.hs('pi', stroke(250)) + D.t(CX, 140, 'air compressed', 'bs') + D.t(CX, 156, '→ gets hot', 'bs') + R(230, 'piston moves UP', 'both valves closed') + `</g>` +
      `<g data-v="c">` + valve(240, false) + valve(300, false) + D.hs('pi', stroke(60)) + `<path d="M${CX} ${TOP + 2}l-24 26M${CX} ${TOP + 2}v32M${CX} ${TOP + 2}l24 26" stroke="${FUEL}" stroke-width="3" fill="none" stroke-linecap="round"/>` + R(230, 'fuel ignites –', 'piston pushed DOWN') + D.t(440, 266, '= the power stroke', 'bs', 'start') + `</g>` +
      `<g data-v="d">` + valve(240, false) + valve(300, true) + D.hs('pi', stroke(250)) + `<path ${GAS} d="M312 94H400"/>` + D.t(404, 98, 'exhaust out', 'lb', 'start') + R(230, 'piston moves UP', 'exhaust valve open') + `</g>` +
      D.hs('cr', `<circle cx="${CX}" cy="${CY}" r="${r}" fill="none" stroke="var(--ink-2)" stroke-width="2" stroke-dasharray="5 4"/>`) + D.dot(CX, CY) + D.t(326, 452, 'crankshaft', 'bs', 'start') +
      D.t(270, 496, 'Four strokes = two crankshaft revolutions per power stroke', 'bs');
    return ETO.fig({ id: 'dbf', title: 'Four-stroke cycle – intake, compression, power, exhaust', w: 600, h: 508, minw: 460, svg: s,
      steps: [
        { t: 'Intake', d: 'The piston moves down with the inlet valve open and draws in (charge) air.', show: ['a'] },
        { t: 'Compression', d: 'Both valves closed; the piston moves up and compresses the air. Compression makes it hot enough to ignite the fuel – no spark plug in a diesel.', show: ['b'] },
        { t: 'Power', d: 'Fuel is injected near the top; it ignites in the hot air and the pressure pushes the piston down. This is the only stroke that gives power.', show: ['c'] },
        { t: 'Exhaust', d: 'The exhaust valve opens and the piston moves up, pushing the burnt gas out. Then the cycle starts again – four strokes over two crankshaft revolutions.', show: ['d'] }],
      keys: {
        iv: ['Inlet valve(s)', 'Open on the intake stroke to let charge air in.'],
        ev: ['Exhaust valve(s)', 'Open on the exhaust stroke to let the burnt gas out to the turbocharger.'],
        in: ['Fuel injector', 'Sprays fuel into the hot compressed air near the top of the compression stroke.'],
        pi: ['Piston & connecting rod', 'In a four-stroke (trunk piston) engine the connecting rod is joined straight to the piston by a gudgeon pin; its other end turns the crank.'],
        cr: ['Crankshaft', 'Turns the up-and-down movement into rotation.'] } }); };

  // ---------- Figure 2: two-stroke uniflow (stepper) ----------
  const F2 = () => { const D = ETO.D;
    const X0 = 200, X1 = 340, TOP = 60, CX = 270, PH = 40, Lr = 180;
    const piston = (y) => `<rect x="${X0 + 4}" y="${y}" width="${X1 - X0 - 8}" height="${PH}" rx="4" fill="color-mix(in srgb,var(--accent) 20%,var(--card))" stroke="var(--ink-2)" stroke-width="2"/>` +
      `<line x1="${CX}" y1="${y + PH}" x2="${CX}" y2="${y + PH + Lr}" stroke="var(--ink-2)" stroke-width="6" stroke-linecap="round"/>` +
      D.hs('ch', `<rect x="250" y="${y + PH + Lr}" width="40" height="18" rx="3" fill="var(--card)" stroke="var(--ink-2)" stroke-width="2"/>`) + D.t(206, y + PH + Lr + 14, 'crosshead', 'bs', 'end');
    const ev = open => `<line x1="${CX}" y1="24" x2="${CX}" y2="${TOP + (open ? 14 : 0)}" stroke="var(--ink-2)" stroke-width="4"/><rect x="${CX - 22}" y="${TOP + (open ? 10 : -4)}" width="44" height="6" rx="2" fill="var(--ink-2)"/>`;
    const R = (y, a, b) => D.t(430, y, a, 'lb', 'start') + (b ? D.t(430, y + 18, b, 'bs', 'start') : '');
    const PORT = 'color-mix(in srgb,#0ea5e9 25%,var(--card))';
    const s = D.t(270, 14, 'TWO-STROKE UNIFLOW (one cylinder, simplified)', 'zn') +
      `<path d="M${X0} ${TOP}V236M${X0} 260V310M${X1} ${TOP}V236M${X1} 260V310M${X0} ${TOP}H${CX - 28}M${CX + 28} ${TOP}H${X1}" stroke="var(--ink-2)" stroke-width="3" fill="none"/>` +
      `<path d="M244 318V516M296 318V516" stroke="var(--ink-3, #94a3b8)" stroke-width="2" stroke-dasharray="6 4"/>` + D.t(310, 512, 'crosshead guides', 'bs', 'start') +
      D.hs('sp', `<rect x="${X0 - 6}" y="236" width="12" height="24" fill="${PORT}" stroke="#0ea5e9"/><rect x="${X1 - 6}" y="236" width="12" height="24" fill="${PORT}" stroke="#0ea5e9"/>`) + D.t(184, 300, 'scavenge ports', 'bs', 'end') +
      D.hs('ev', `<rect class="hit" x="240" y="20" width="60" height="64"/>`) + D.t(300, 36, 'exhaust valve (one, in the centre)', 'bs', 'start') +
      D.hs('in', `<line x1="${X0 + 14}" y1="34" x2="${X0 + 14}" y2="${TOP - 2}" stroke="${FUEL}" stroke-width="4"/>`) + D.t(X0 + 4, 46, 'fuel valve', 'bs', 'end') +
      `<g data-v="a">` + ev(true) + D.hs('pi', piston(262)) + `<path ${AIR} d="M110 248H188"/><path ${AIR} d="M430 248H352"/>` + D.t(150, 238, 'scavenge air', 'lb') + `<path ${GAS} d="M${CX} 200V100"/>` + R(140, 'exhaust pushed out', 'air flows bottom → top') + `</g>` +
      `<g data-v="b">` + ev(false) + D.hs('pi', piston(160)) + R(140, 'piston UP', 'ports covered, valve closed') + `</g>` +
      `<g data-v="c">` + ev(false) + D.hs('pi', piston(96)) + `<path d="M${X0 + 16} ${TOP + 4}l30 22M${X0 + 16} ${TOP + 4}l38 10" stroke="${FUEL}" stroke-width="3" fill="none" stroke-linecap="round"/>` + R(140, 'fuel ignites –', 'piston pushed DOWN') + `</g>` +
      `<g data-v="d">` + ev(true) + D.hs('pi', piston(186)) + `<path ${GAS} d="M${CX} 170V100"/>` + R(140, 'exhaust valve opens first', 'ports still covered') + `</g>` +
      D.t(270, 556, 'Two strokes = one power stroke every crankshaft revolution', 'bs');
    return ETO.fig({ id: 'dbt', title: 'Two-stroke uniflow cycle – scavenge ports at the bottom, exhaust valve at the top', w: 600, h: 568, minw: 460, svg: s,
      steps: [
        { t: 'Scavenging', d: 'With the piston at the bottom the scavenge ports are uncovered. Pressurised charge air enters through the ports and pushes the remaining exhaust gas out through the exhaust valve in the cylinder cover – air flows one way, bottom to top: “uniflow” (MAN).', show: ['a'] },
        { t: 'Compression', d: 'The piston moves up, covers the ports, and the exhaust valve closes. The trapped air is compressed and heats up.', show: ['b'] },
        { t: 'Injection & power', d: 'Near the top, fuel is injected, ignites in the hot air and drives the piston down. There is a power stroke on every revolution.', show: ['c'] },
        { t: 'Exhaust', d: 'On the way down the exhaust valve opens before the ports are uncovered, so the pressure drops; then the ports open and scavenging starts again.', show: ['d'] }],
      keys: {
        sp: ['Scavenge air ports', 'Ports in the bottom of the cylinder liner, uncovered when the piston is at the bottom (MAN).'],
        ev: ['Exhaust valve', 'One valve in the middle of the cylinder cover. On fully electronic engines (e.g. MAN ME-C) its timing is set by the control system, not a camshaft; the MAN ME-B still opens it from a camshaft (Everllence).'],
        in: ['Fuel valves', 'Inject fuel into the hot compressed air.'],
        pi: ['Piston & piston rod', 'The piston is fixed to a piston rod that moves straight up and down with it.'],
        ch: ['Crosshead', 'Joins the piston rod to the connecting rod (not drawn) and runs in guides that take the sideways force, so the piston does not press on the liner. It allows a long stroke – low speed, direct drive to the propeller.'] } }); };

  // ---------- Figure 3: engine systems map ----------
  const F3 = () => { const D = ETO.D;
    const s = D.hs('en', `<rect x="300" y="150" width="200" height="140" rx="12" fill="color-mix(in srgb,var(--accent) 12%,var(--card))" stroke="var(--ink-2)" stroke-width="2.2"/>`) + D.t(400, 214, 'ENGINE', 'bl') + D.t(400, 234, 'cylinders · crankcase', 'bs') +
      // fuel (left top)
      D.box(30, 70, 130, 44, 'Fuel oil', 'tanks · purifiers', 'fo') + D.w('160,92 200,92') + D.mot(216, 92, '', 'fp') + D.w('232,92 260,92 260,180 300,180') + D.t(216, 126, 'fuel pumps', 'bs') +
      // lube oil (left bottom)
      D.box(30, 320, 130, 44, 'Lube oil', 'sump · filter · cooler', 'lo') + D.w('160,342 200,342') + D.mot(216, 342, '', 'lp') + D.w('232,342 260,342 260,262 300,262') + D.t(216, 376, 'LO pumps', 'bs') +
      // cooling (right bottom)
      D.box(640, 320, 130, 44, 'Cooling water', 'HT/LT · coolers', 'cw') + D.w('640,342 600,342') + D.mot(584, 342, '', 'cp') + D.w('568,342 540,342 540,262 500,262') + D.t(584, 376, 'CW pumps · preheater', 'bs') +
      // starting air (right top)
      D.box(620, 70, 160, 44, 'Starting air', 'compressors · receivers', 'sa') + D.w('620,92 540,92 540,180 500,180') + D.t(700, 132, 'about 30 bar (typical)', 'bs') +
      // charge air (top)
      D.box(330, 30, 140, 44, 'Charge air', 'turbocharger · cooler', 'ca') + D.w('400,74 400,150') + D.mot(330, 120, '', 'ab') + D.w('346,120 400,120') + D.dot(400, 120) + D.t(330, 98, 'aux. blower', 'bs') +
      // output
      `<line x1="400" y1="290" x2="400" y2="340" stroke="var(--ink-2)" stroke-width="6"/>` + D.t(400, 360, 'shaft → propeller', 'lb') + D.t(400, 376, 'or alternator', 'bs') +
      D.t(400, 412, 'M = electric motor (an electrical consumer the ETO looks after)', 'bs');
    return ETO.fig({ id: 'dbs', title: 'The engine’s supporting systems and where the electrical consumers are (typical)', w: 800, h: 424, minw: 640, svg: s,
      keys: {
        en: ['Engine', 'Needs fuel, lube oil, cooling water, charge air and starting air before it can run – each is a system with its own pumps, sensors and alarms.'],
        fo: ['Fuel oil system', 'Storage and settling tanks, purifiers, then supply and booster pumps and heaters to the engine.'],
        fp: ['Fuel pumps', 'Electric motor-driven, normally with a standby pump that starts on low pressure.'],
        lo: ['Lube oil system', 'Oil from the sump through filter and cooler to the bearings; on standby engines a pre-lube pump keeps bearings oiled.'],
        lp: ['Lube oil pumps', 'Main and standby pumps; low LO pressure is an alarm and then a shutdown.'],
        cw: ['Cooling water system', 'Jacket (HT) and low-temperature (LT) circuits with coolers; a preheater keeps standby engines warm.'],
        cp: ['Cooling water pumps', 'Main and standby pumps; the preheater is an electric heater or uses warm water.'],
        sa: ['Starting air', 'Compressors fill receivers – nominal 30 bar on, for example, the Wärtsilä 31 and MAN B&W S80ME-C7 – and air turns the engine to start it.'],
        ca: ['Charge air', 'The turbocharger compresses air and the cooler cools it before it enters the cylinders.'],
        ab: ['Auxiliary blowers', 'On two-stroke engines: electrically driven, they start automatically when scavenge air pressure is low – at start and at low load (MAN project guides).'] } }); };

  // ---------- Figure 4: turbocharger path ----------
  const F4 = () => { const D = ETO.D;
    const s = D.box(40, 340, 160, 50, 'Cylinders', 'exhaust valves', 'cy') +
      `<path ${GAS} d="M120 340V244"/>` + D.box(40, 190, 160, 50, 'Exhaust receiver', '', 'er') +
      `<path ${GAS} d="M200 215H276"/>` +
      D.hs('tu', `<path d="M280 180L340 196V234L280 250Z" fill="color-mix(in srgb,#9a3412 14%,var(--card))" stroke="#9a3412" stroke-width="2"/>`) + D.t(310, 270, 'turbine', 'bs') +
      `<line x1="340" y1="215" x2="400" y2="215" stroke="var(--ink-2)" stroke-width="5"/>` + D.t(370, 206, 'shaft', 'bs') +
      D.hs('co', `<path d="M400 196L460 180V250L400 234Z" fill="color-mix(in srgb,#0ea5e9 14%,var(--card))" stroke="#0ea5e9" stroke-width="2"/>`) + D.t(430, 270, 'compressor', 'bs') +
      `<path ${GAS} d="M310 180V110"/>` + D.t(310, 100, 'to funnel', 'bs') +
      `<path ${AIR} d="M560 140H440V182"/>` + D.t(560, 130, 'engine-room air', 'bs', 'end') +
      `<path ${AIR} d="M460 215H560"/>` + D.box(560, 190, 130, 50, 'Air cooler', 'cools charge air', 'ac') +
      `<path ${AIR} d="M625 240V296"/>` + D.hs('nr', `<rect x="611" y="296" width="28" height="20" rx="3" fill="var(--card)" stroke="var(--ink-2)" stroke-width="2"/><path d="M617 300l8 12 8-12" fill="none" stroke="var(--ink-2)" stroke-width="2"/>`) + D.t(648, 310, 'non-return valve', 'bs', 'start') +
      D.w('625,316 625,340') + D.box(480, 340, 290, 50, 'Scavenge / charge air receiver', '', 'sr') +
      `<path ${AIR} d="M480 365H204"/>` + D.t(340, 386, 'to the cylinders (scavenge ports)', 'bs') +
      D.mot(520, 290, '', 'ab') + D.w('520,306 520,340') + D.dot(520, 340) + D.t(500, 294, 'aux. blower', 'bs', 'end') +
      D.t(400, 420, 'Blue = air · brown = exhaust gas', 'bs');
    return ETO.fig({ id: 'dbc', title: 'Turbocharger and charge-air path, with the auxiliary blower (two-stroke, typical)', w: 800, h: 432, minw: 640, svg: s,
      keys: {
        cy: ['Cylinders', 'Exhaust gas leaves through the exhaust valves.'],
        er: ['Exhaust receiver', 'Collects exhaust from all cylinders and feeds the turbine.'],
        tu: ['Turbine', 'Driven by the exhaust gas – energy that would otherwise go up the funnel.'],
        co: ['Compressor', 'On the same shaft as the turbine: compresses engine-room air – the turbocharger forces extra air into the cylinders so the engine gives more power.'],
        ac: ['Air cooler', 'Compressing air heats it; cooling it packs more air (oxygen) into each cylinder.'],
        nr: ['Non-return valves', 'Between the cooler and the receiver; they close automatically when the auxiliary blowers supply the air (MAN).'],
        sr: ['Scavenge air receiver', 'Feeds the scavenge ports of all cylinders.'],
        ab: ['Auxiliary blower', 'Electrically driven; starts before the engine starts and whenever scavenge air pressure is too low, e.g. at low load when the turbocharger cannot supply enough air (MAN). Its starter panel and auto-start are ETO work.'] } }); };

  // ---------- Figure 5: how cylinders are numbered (seen from above) ----------
  const F5 = () => { const D = ETO.D, CW = 44;
    const SOFT = 'color-mix(in srgb,var(--accent) 14%,var(--card))';
    const cyl = (x, y, n) => `<circle cx="${x}" cy="${y}" r="18" fill="${SOFT}" stroke="var(--ink-2)" stroke-width="2"/>` + D.t(x, y + 5, n, 'lb');
    const eng = (y, h, fly) => `<rect x="150" y="${y}" width="290" height="${h}" rx="8" fill="var(--card)" stroke="var(--ink-2)" stroke-width="2.2"/>` + D.hs('fw', `<rect class="hit" x="436" y="${y + h / 2 - 34}" width="70" height="68"/><line x1="440" y1="${y + h / 2}" x2="504" y2="${y + h / 2}" stroke="var(--ink-2)" stroke-width="7"/><rect x="452" y="${y + h / 2 - 30}" width="14" height="60" rx="2" fill="var(--card)" stroke="var(--ink-2)" stroke-width="2.2"/>`);
    const row = (y, f) => [0, 1, 2, 3, 4, 5].map(i => cyl(175 + i * 48, y, f(i))).join('');
    const eye = (y) => D.hs('ey', `<rect class="hit" x="520" y="${y - 20}" width="60" height="40"/><path d="M528 ${y}q18 -18 36 0q-18 18 -36 0z" fill="var(--card)" stroke="var(--ink-2)" stroke-width="2"/><circle cx="546" cy="${y}" r="5" fill="var(--ink-2)"/>`);
    const s = D.t(20, 24, 'A · In-line, counted from the FRONT end', 'zn', 'start') + D.t(20, 42, 'example: L23/30H generator engine', 'bs', 'start') +
      D.hs('a', eng(56, 60) + row(86, i => i + 1)) + D.t(140, 82, 'front end', 'bs', 'end') + D.t(140, 98, '(turbocharger)', 'bs', 'end') + D.t(459, 134, 'flywheel', 'bs') +
      D.t(20, 176, 'B · In-line, counted from the COUPLING side', 'zn', 'start') + D.t(20, 194, 'example: L48/60CR', 'bs', 'start') +
      D.hs('b', eng(208, 60) + row(238, i => 6 - i)) + D.t(140, 242, 'free end', 'bs', 'end') + D.t(459, 286, 'coupling side', 'bs') +
      D.t(20, 328, 'C · V engine, counted from the COUPLING side', 'zn', 'start') + D.t(20, 346, 'example: 12V48/60CR', 'bs', 'start') +
      D.hs('c', eng(360, 118) + row(389, i => 'B' + (6 - i)) + row(449, i => 'A' + (6 - i))) + `<line x1="156" y1="419" x2="434" y2="419" stroke="var(--ink-2)" stroke-width="1.5" stroke-dasharray="6 5"/>` +
      D.t(140, 394, 'right bank = B', 'bs', 'end') + D.t(140, 454, 'left bank = A', 'bs', 'end') + eye(419) + D.t(546, 454, 'you look', 'bs') + D.t(546, 469, 'this way ←', 'bs') +
      D.t(300, 510, 'All three engines are seen from above, flywheel on the right.', 'bs');
    return ETO.fig({ id: 'dbn', title: 'How cylinders are numbered – the same maker counts from different ends', w: 600, h: 524, minw: 460, svg: s,
      keys: {
        a: ['In-line, from the front end', 'On the L23/30H and the other small generator engines of this maker, cylinder 1 is at the front end and the last cylinder is next to the flywheel (Everllence, “Designation of cylinders”).'],
        b: ['In-line, from the coupling side', 'On the 48/60CR the cylinders are numbered in sequence from the coupling side: 1, 2, 3 and so on (Everllence).'],
        c: ['V engine', 'Two banks on one crankshaft. On the V48/60CR, when you look at the coupling side, the left bank is A and the right bank is B. The cylinders are A1, A2, A3 … and B1, B2, B3 …, counted from the coupling side (Everllence).'],
        fw: ['Flywheel / coupling side', 'The output side of the engine. The alternator, gearbox or propeller shaft is connected here.'],
        ey: ['Where you stand', 'Left and right bank are only correct when you stand at the coupling side and look at the engine. From the other end they change places.'] } }); };

  // ---------- Figure 6: trunk piston next to crosshead ----------
  const F6 = () => { const D = ETO.D, SOFT = 'color-mix(in srgb,var(--accent) 20%,var(--card))', LN = 'stroke="var(--ink-2)"';
    // one crank mechanism: centre cx, crank centre cy, radius r, rod length Lr, crank angle th from the top; returns pin and crank pin
    const geo = (cx, cy, r, Lr, th) => { const a = th * Math.PI / 180, px = cx + r * Math.sin(a), py = cy - r * Math.cos(a); return [px, py, py - Math.sqrt(Lr * Lr - (px - cx) ** 2)].map(v => +v.toFixed(1)); };
    const crank = (cx, cy, r, px, py) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" ${LN} stroke-width="1.6" stroke-dasharray="5 4"/><line x1="${cx}" y1="${cy}" x2="${px}" y2="${py}" ${LN} stroke-width="12" stroke-linecap="round"/>` + D.dot(cx, cy);
    const rod = (cx, pin, px, py) => `<line x1="${cx}" y1="${pin}" x2="${px}" y2="${py}" ${LN} stroke-width="7" stroke-linecap="round"/><circle cx="${px}" cy="${py}" r="8" fill="var(--card)" ${LN} stroke-width="2.4"/>`;
    const push = (x, y) => `<path d="M${x} ${y}H${x - 34}" stroke="#dc2626" stroke-width="4"/><path d="M${x - 46} ${y}l14 -8v16z" fill="#dc2626"/>`;
    const A = 150, [ax, ay, ap] = geo(A, 470, 46, 190, 70), B = 430, [bx, by, bp] = geo(B, 470, 52, 130, 70);
    const s = D.t(A, 20, 'TRUNK PISTON', 'zn') + D.t(A, 38, 'four-stroke', 'bs') + D.t(B, 20, 'CROSSHEAD', 'zn') + D.t(B, 38, 'two-stroke, low speed', 'bs') +
      // left
      D.hs('l1', `<path d="M102 60V356M198 60V356M102 60H198" ${LN} stroke-width="3.5" fill="none"/>`) + D.hs('cr', crank(A, 470, 46, ax, ay)) + D.hs('r1', rod(A, ap, ax, ay)) +
      D.hs('p1', `<path d="M106 ${ap - 62}H194V${ap + 26}H176V${ap - 26}H124V${ap + 26}H106Z" fill="${SOFT}" ${LN} stroke-width="2.2"/>`) + D.hs('g1', `<circle cx="${A}" cy="${ap}" r="9" fill="var(--card)" ${LN} stroke-width="2.6"/>`) +
      `<path d="M150 ${ap - 26}V${ap - 9}" ${LN} stroke-width="8"/>` +
      D.hs('s1', `<rect class="hit" x="40" y="${ap - 16}" width="66" height="32"/>${push(98, ap)}`) + D.t(94, ap - 14, 'side force', 'bs', 'end') + D.t(94, ap + 24, 'on the liner', 'bs', 'end') +
      D.t(206, ap + 5, 'gudgeon pin', 'bs', 'start') + `<line x1="${A + 9}" y1="${ap}" x2="202" y2="${ap}" stroke="var(--ink-2)" stroke-width="1.2"/>` + D.dot(A + 9, ap) + D.t(206, 356, 'liner', 'bs', 'start') + D.t(A, 540, 'open to the crankcase', 'bs') +
      // right
      D.hs('l2', `<path d="M386 60V214M474 60V214M386 60H474" ${LN} stroke-width="3.5" fill="none"/>`) + D.hs('p2', `<rect x="390" y="${bp - 212}" width="80" height="34" rx="3" fill="${SOFT}" ${LN} stroke-width="2.2"/><line x1="${B}" y1="${bp - 178}" x2="${B}" y2="${bp - 14}" ${LN} stroke-width="8"/>`) +
      D.hs('sb', `<path d="M366 250H416M444 250H494" ${LN} stroke-width="4"/><rect x="414" y="238" width="9" height="24" fill="${FUEL}"/><rect x="437" y="238" width="9" height="24" fill="${FUEL}"/>`) + D.t(500, 254, 'stuffing box', 'bs', 'start') +
      D.hs('gd', `<path d="M394 278V396M466 278V396" ${LN} stroke-width="5"/>`) + D.t(474, 392, 'guides', 'bs', 'start') +
      D.hs('cr', crank(B, 470, 52, bx, by)) + D.hs('r2', rod(B, bp, bx, by)) + D.hs('ch', `<rect x="398" y="${bp - 15}" width="64" height="30" rx="4" fill="${SOFT}" ${LN} stroke-width="2.4"/><circle cx="${B}" cy="${bp}" r="7" fill="var(--card)" ${LN} stroke-width="2.2"/>`) + D.t(500, bp + 5, 'crosshead', 'bs', 'start') + `<line x1="462" y1="${bp}" x2="496" y2="${bp}" stroke="var(--ink-2)" stroke-width="1.2"/>` + D.dot(462, bp) +
      D.hs('s2', `<rect class="hit" x="320" y="${bp - 16}" width="70" height="32"/>${push(389, bp)}`) + D.t(385, bp - 14, 'side force', 'bs', 'end') + D.t(385, bp + 24, 'on the guide', 'bs', 'end') +
      D.t(482, 130, 'liner', 'bs', 'start') + D.t(482, 214, 'piston rod', 'bs', 'start') + `<line x1="${B + 4}" y1="210" x2="478" y2="210" stroke="var(--ink-2)" stroke-width="1.2"/>` + D.dot(B + 4, 210) + D.t(B, 540, 'separated from the crankcase', 'bs') +
      D.t(290, 566, 'Both on the way down (power stroke) · not to scale', 'bs');
    return ETO.fig({ id: 'dbp', title: 'Trunk piston and crosshead side by side – where the side force goes', w: 600, h: 580, minw: 460, svg: s,
      keys: {
        l1: ['Cylinder liner', 'The trunk piston moves in the liner, and its long skirt also guides it. The liner takes the side force.'],
        p1: ['Trunk piston', 'A long piston with a skirt. The gudgeon pin sits inside it.'],
        g1: ['Gudgeon pin', 'Joins the connecting rod straight to the piston.'],
        r1: ['Connecting rod', 'It stands at an angle, so part of the force pushes the piston sideways.'],
        s1: ['Side force on the liner', 'The piston skirt presses on the liner. In the power stroke it is on the opposite side to the crank pin.'],
        cr: ['Crank', 'The dashed circle is the path of the crank pin. Its diameter is the stroke.'],
        l2: ['Cylinder liner', 'It only guides the piston and holds the gas pressure. The side force does not come here.'],
        p2: ['Piston and piston rod', 'The rod is fixed to the piston and moves only straight up and down.'],
        sb: ['Stuffing box', 'The piston rod passes through it. Its sealing rings hold back the scavenge air, and its scraper rings keep the crankcase oil out of the scavenge air space (Everllence).'],
        gd: ['Crosshead guides', 'Fixed in the frame box. They take the side force.'],
        ch: ['Crosshead', 'Joins the piston rod and the connecting rod. It has its own bearing.'],
        r2: ['Connecting rod', 'Between the crosshead and the crank pin.'],
        s2: ['Side force on the guide', 'The crosshead shoe presses on the guide, not the piston on the liner.'] } }); };

  // ---------- Figure 7: four ways to inject the fuel ----------
  const F7 = () => { const D = ETO.D, HP = `stroke="${FUEL}" stroke-width="5" fill="none"`, LP = `stroke="${FUEL}" stroke-width="2" fill="none"`, HY = 'stroke="#0ea5e9" stroke-width="4" fill="none"', SG = 'stroke="var(--ink-2)" stroke-width="2" stroke-dasharray="6 5" fill="none"';
    const fr = (x, y, n, t, u) => `<rect x="${x}" y="${y}" width="304" height="276" rx="12" fill="none" stroke="var(--line)" stroke-width="1.5"/>` + D.t(x + 14, y + 24, `${n} · ${t}`, 'zn', 'start') + D.t(x + 14, y + 42, u, 'bs', 'start');
    const cyl = (x, y) => `<path d="M${x - 34} ${y + 38}V${y}H${x + 34}V${y + 38}" fill="none" stroke="var(--ink-2)" stroke-width="3"/><path d="M${x} ${y + 3}l-16 18M${x} ${y + 3}v22M${x} ${y + 3}l16 18" stroke="${FUEL}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
    const inj = (x, y, k, h = 34) => D.hs(k, `<path d="M${x - 9} ${y - h}h18v${h - 10}l-6 10h-6l-6 -10z" fill="var(--card)" stroke="var(--ink-2)" stroke-width="2.2"/>`);
    const cam = (x, y, k) => D.hs(k, `<path d="M${x - 17} ${y}a17 17 0 1 0 34 0q-2 -10 -10 -22q-7 -9 -14 0q-8 12 -10 22z" fill="var(--card)" stroke="var(--ink-2)" stroke-width="2.2"/><circle cx="${x}" cy="${y}" r="4" fill="var(--ink-2)"/>`);
    const X = 324, Y = 288;
    const s =
      // 1 pump per cylinder
      fr(4, 4, 1, 'Pump per cylinder', 'one pump, one pipe, one injector') +
      `<path ${LP} d="M12 128H54"/>` + D.t(11, 118, 'fuel in', 'bs', 'start') + `<line x1="84" y1="186" x2="84" y2="156" stroke="var(--ink-2)" stroke-width="6"/>` + cam(84, 209, 'cam') + D.t(110, 214, 'fuel cam', 'bs', 'start') +
      D.box(54, 100, 60, 56, 'Pump', '', 'pu') + D.hs('hp', `<path ${HP} d="M84 100V74H228V126"/>`) + D.t(156, 92, 'high-pressure pipe', 'bs') + inj(228, 160, 'in') + D.t(244, 146, 'injector', 'bs', 'start') + cyl(228, 164) + D.t(228, 222, 'cylinder', 'bs') +
      D.t(156, 262, 'governor turns the pump plungers', 'bs') +
      // 2 unit injector
      `<g transform="translate(${X} 0)">` + fr(4, 4, 2, 'Unit injector', 'pump and injector in one body') +
      cam(76, 209, 'cam') + D.t(102, 214, 'cam', 'bs', 'start') + `<line x1="76" y1="186" x2="76" y2="82" stroke="var(--ink-2)" stroke-width="5"/>` + D.hs('ro', `<path d="M72 80L212 80" stroke="var(--ink-2)" stroke-width="9" stroke-linecap="round"/><path d="M144 84l-9 16h18z" fill="var(--card)" stroke="var(--ink-2)" stroke-width="2"/>`) + D.t(144, 68, 'rocker arm', 'bs') +
      D.hs('ui', `<path d="M196 98h32v44l-9 18h-14l-9 -18z" fill="color-mix(in srgb,${FUEL} 18%,var(--card))" stroke="var(--ink-2)" stroke-width="2.2"/><rect x="207" y="84" width="10" height="14" fill="var(--ink-2)"/>`) + `<path ${LP} d="M138 126H196"/>` + D.t(134, 130, 'fuel in', 'bs', 'end') + cyl(212, 164) + D.t(212, 222, 'cylinder', 'bs') +
      D.hs('so', `<rect x="228" y="108" width="16" height="22" fill="var(--card)" stroke="var(--ink-2)" stroke-width="2"/><path d="M228 130L244 108" stroke="var(--ink-2)" stroke-width="1.6"/>`) + `<path ${SG} d="M244 119H278V160"/>` + D.box(256, 160, 44, 32, 'ECU', '', 'ec') + D.t(156, 262, 'no high-pressure pipe', 'bs') + `</g>` +
      // 3 common rail
      `<g transform="translate(0 ${Y})">` + fr(4, 4, 3, 'Common rail', 'one pressure store for all injectors') +
      `<path ${LP} d="M12 106H56"/>` + D.t(11, 96, 'fuel in', 'bs', 'start') + D.box(56, 82, 58, 48, 'HP', 'pumps', 'hp3') + `<path ${HP} d="M114 106H134"/>` + D.hs('ra', `<rect x="134" y="94" width="154" height="24" rx="12" fill="color-mix(in srgb,${FUEL} 28%,var(--card))" stroke="${FUEL}" stroke-width="2.4"/>`) + D.t(206, 111, 'RAIL', 'lb') +
      [160, 206, 252].map(x => `<path ${HP} d="M${x} 118V146"/>` + inj(x, 180, 'in3') + `<path d="M${x} 183l-10 14M${x} 183v17M${x} 183l10 14" stroke="${FUEL}" stroke-width="2.2" fill="none"/>`).join('') +
      `<path ${SG} d="M114 218H274V158H261M182 218V158H169M228 218V158H215"/>` + D.dot(182, 218) + D.dot(228, 218) + D.box(56, 206, 58, 40, 'ECU', '', 'ec') + `<path ${SG} d="M85 206V130"/><path ${SG} d="M288 106H299V236H114"/>` + D.dot(288, 106) + D.t(302, 84, 'pressure sensor', 'bs', 'end') +
      D.t(156, 264, 'the ECU starts and ends each injection', 'bs') + `</g>` +
      // 4 electronic hydraulic
      `<g transform="translate(${X} ${Y})">` + fr(4, 4, 4, 'Hydraulic booster', 'two-stroke ME engines') +
      D.box(18, 76, 84, 46, 'Hydraulic', 'oil store', 'ac4') + D.hs('hy', `<path ${HY} d="M102 99H128M176 99H204"/>`) + D.box(128, 78, 48, 42, 'Valve', '', 'va') + D.box(204, 72, 84, 54, 'Booster', 'per cylinder', 'bo') +
      `<path ${LP} d="M294 60H270V72"/>` + D.t(262, 64, 'fuel in', 'bs', 'end') + D.hs('hp4', `<path ${HP} d="M246 126V152"/>`) + inj(246, 186, 'fv') + D.t(232, 166, 'fuel valve', 'bs', 'end') + cyl(246, 190) +
      D.box(120, 176, 64, 36, 'CCU', '', 'cc') + `<path ${SG} d="M152 176V120"/>` + D.t(156, 262, 'oil pressure pushes the fuel', 'bs') + `</g>` +
      D.t(316, 588, 'Orange = fuel (thick = high pressure) · blue = hydraulic oil · dashed = signal', 'bs');
    return ETO.fig({ id: 'dbi', title: 'Four ways to inject the fuel – and what the electronics control', w: 636, h: 602, minw: 460, svg: s,
      keys: {
        cam: ['Cam', 'On the camshaft, driven by the engine. It pushes the pump plunger, so the timing follows the shape and position of the cam.'],
        pu: ['Fuel injection pump', 'One for each cylinder. On the L23/30H the fuel cam drives it, and turning the plunger changes the fuel quantity (Everllence).'],
        hp: ['High-pressure pipe', 'From the pump to the injector. On the L23/30H a shielding tube surrounds it and leads leaking fuel to a drain (Everllence).'],
        in: ['Injector', 'The fuel pressure opens it and a spring closes it. There is no cable to this injector.'],
        ro: ['Rocker arm', 'Takes the movement from the cam to the top of the unit injector.'],
        ui: ['Unit injector', 'Pump and injector in one assembly, driven from the camshaft. There is no high-pressure pipe between them (DieselNet).'],
        so: ['Solenoid (spill) valve', 'On electronic unit injectors an electromagnetic spill valve controls the fuel (DieselNet). On older mechanical types the plunger is turned instead.'],
        ec: ['ECU – engine control unit', 'Decides when each injector works, from the speed and crank-angle sensors. No supply or no speed signal = no injection.'],
        hp3: ['High-pressure pumps', 'They only fill the rail. The 48/60CR has redundant pumps, so it can continue in a limited way if one fails (Everllence).'],
        ra: ['Common rail', 'A high-pressure store that feeds all injectors. The pressure, and the start and end of each injection, are controlled electronically (DieselNet).'],
        in3: ['Electrically controlled injection', 'The control signal starts and ends the injection. The pressure is always ready in the rail, so it can still be there after the engine stops.'],
        ac4: ['Accumulators', 'On the hydraulic cylinder unit, one unit per cylinder. They give the peak flow of oil during the injection (Everllence).'],
        hy: ['Hydraulic oil', 'The power for the injection comes from this oil, not from a cam.'],
        va: ['Multi-way valve (ELFI or FIVA)', 'Electronically controlled. It starts the injection by letting hydraulic oil into the booster (Everllence).'],
        bo: ['Fuel oil pressure booster', 'One for each cylinder. The hydraulic oil pushes a plunger that raises the fuel pressure.'],
        hp4: ['High-pressure pipes', 'Double-wall type. A leakage system for each cylinder finds a leak and immediately stops the injection on that cylinder (Everllence).'],
        fv: ['Fuel valve', 'Opened by the fuel pressure and closed by a spring. Two or three for each cylinder (Everllence).'],
        cc: ['CCU – cylinder control unit', 'Part of the engine control system. It controls the valve of its cylinder.'] } }); };

  // ---------- Figure 8: reading the engine type name ----------
  const F8 = () => { const D = ETO.D;
    // n = [text, x, key, line 1, line 2]; labels stand under each other, a lead goes from each part down to its label
    const name = (y, parts, ex) => { const n = parts.length, H0 = 34; return parts.map(([t, x, w, k, a, b], i) => { const yl = y + 40 + (n - 1 - i) * H0; return D.hs(k, `<rect class="hit" x="${x - w / 2}" y="${y - 30}" width="${w}" height="40"/>` + `<text x="${x}" y="${y}" text-anchor="middle" class="lb" style="font-size:27px;font-weight:700">${t}</text>`) + `<path d="M${x - w / 2 + 3} ${y + 9}H${x + w / 2 - 3}M${x} ${y + 9}V${yl}H${x + 14}" stroke="var(--ink-2)" stroke-width="1.6" fill="none"/>` + D.dot(x, y + 9) + D.t(x + 19, yl + 1, a, 'lb', 'start') + (b ? D.t(x + 19, yl + 15, b, 'bs', 'start') : ''); }).join(''); };
    const s = D.t(20, 24, 'FOUR-STROKE', 'zn', 'start') +
      name(66, [['12', 44, 38, 'n', '12 cylinders'], ['V', 82, 24, 'v', 'V engine', 'L = in-line'], ['48', 118, 36, 'bo', 'bore 48 cm'], ['/60', 164, 44, 'st', 'stroke 60 cm'], ['CR', 214, 44, 'cr', 'common rail', 'H = marine generator engine · DF = dual fuel']]) +
      `<line x1="16" y1="276" x2="584" y2="276" stroke="var(--line)" stroke-width="1.5"/>` + D.t(20, 304, 'TWO-STROKE', 'zn', 'start') +
      name(346, [['5', 36, 20, 'n', '5 cylinders'], ['G', 62, 24, 'g', 'ultra long stroke', 'S = super long stroke'], ['70', 100, 36, 'bo2', 'bore 70 cm'], ['ME-C', 164, 80, 'me', 'electronically controlled'], ['10.5', 246, 66, 'mk', 'mark 10, version .5'], ['-GI', 314, 48, 'gi', 'gas injection', 'nothing here = fuel oil only']]);
    return ETO.fig({ id: 'dbk', title: 'Read the engine type name – 12V48/60CR and 5G70ME-C10.5-GI', w: 600, h: 580, minw: 460, svg: s,
      keys: {
        n: ['Number of cylinders', 'The first number.'],
        v: ['In-line or V', 'L = in-line, V = V engine.'],
        bo: ['Bore', 'Diameter of the cylinder in cm, sometimes rounded: 23/30 is really 225 mm × 300 mm (Everllence).'],
        st: ['Stroke', 'Length of the piston movement in cm.'],
        cr: ['Design letters', 'Everllence examples: H = GenSet marine, S = GenSet power (on land), CR = common rail, DF = dual fuel, Mk = design version. Other makers use other letters.'],
        g: ['Stroke / bore ratio', 'G = “Green” ultra long stroke, S = super long stroke (Everllence).'],
        bo2: ['Bore', 'Diameter of the cylinder in cm. The stroke is not in the two-stroke name.'],
        me: ['Engine concept', 'ME-C = electronically controlled.'],
        mk: ['Mark and dot number', 'The version of the design. Spare parts and manuals can be different between versions.'],
        gi: ['Fuel injection concept', 'GI = gas, LGIM = methanol, LGIA = ammonia, LGIP = LPG, GIE = ethane. After it there can be a Tier III part, e.g. HPSCR or EGRBP (Everllence).'] } }); };

  const S = [
    ['types', '🛢️', 'Types & cycles', () =>
      `<p>🧊 See real engines in 3D, cut open and running: ${A('engine3d.html', 'Four-Stroke Diesel Engine 3D Model')} and ${A('mainengine3d.html', 'Two-Stroke Main Engine 3D Model')}.</p>` +
      `<p>A ship’s diesel engines – the main engine, the generator engines and the emergency generator engine – are the heart of the engine room. You do not need to be a marine engineer to work on their electrics, but you do need to know how they work. This guide is the starting point of the <b>Diesel Engines</b> group; the genset side (governor, alternator, synchronising) is in ${A('dieselgen.html', 'Diesel Generators')}.</p>` +
      TB(['Item', 'Two-stroke', 'Four-stroke'], [
        ['Power strokes', 'One every crankshaft revolution', 'One every two revolutions'],
        ['Gas exchange', 'Uniflow: air in through ports at the bottom, out through one exhaust valve at the top', 'Inlet and exhaust valves in the cylinder head'],
        ['Piston connection', 'Crosshead – long stroke, low speed', 'Trunk piston – gudgeon pin straight into the piston'],
        ['Speed', 'Low – matches the propeller, so it can drive it directly (e.g. 105 r/min in a MAN example)', 'Medium or high – needs a reduction gear to drive a propeller'],
        ['Typical use', 'Main engine of tankers, bulk carriers and container ships', 'Generator engines; main engines of cruise ships, ferries and many smaller ships']]) +
      L([
        'MAN: two-stroke engines have the highest efficiencies among mechanical means of propulsion, and are practically the only choice where fuel is the main running cost – tankers, bulk carriers, container ships.',
        'MAN: four-stroke engines have a higher power density and need less engine-room height, which can suit ferries and cruise ships.',
        'Generator engines run at a fixed synchronous speed set by the alternator’s poles: n = 60 × f ÷ pole pairs. Derived examples: 720 or 900 r/min at 60 Hz, 750 or 1000 r/min at 50 Hz.',
        'There is no single official rpm boundary between “slow”, “medium” and “high” speed – use the maker’s data for your engine.']) +
      F1() + F2() +
      H('Trunk piston or crosshead') + F6() +
      H('In-line or V, and which cylinder is number 1') + L([
        '<b>In-line (L):</b> all cylinders in one row. <b>V:</b> two rows (banks) on one crankshaft, so more cylinders fit in a short engine. The angle between the banks is 50° on the V48/60CR (Everllence).',
        'Makers do not all count from the same end. Even one maker has both ways: cylinder 1 is at the <b>front end</b> on the L23/30H, but at the <b>coupling side</b> on the 48/60CR.',
        '<b>Why it matters to you:</b> if you count from the wrong end, you change the wrong exhaust thermocouple or unplug the wrong injector. Check the manual, then the number on the engine, before you open a connector.']) + F5() +
      H('Mechanical or electronic') + L([
        'Up to about the year 2000 marine engines were mechanically controlled: a camshaft set the fuel injection and exhaust valve timing (MAN).',
        'Today most new engines are electronically controlled. On a camshaft-less engine the control system sets injection timing, pressure and the exhaust valve – the engine depends on its electronics, sensors and power supplies.']) + NOTE
    ],
    ['parts', '⚙️', 'Main parts', () =>
      TB(['Part', 'What it does', 'Electrical / sensor link'], [
        ['Crankshaft', 'Turns the piston movement into rotation', 'Speed and crank-angle sensors read its position'],
        ['Connecting rod', 'Joins piston (or crosshead) to the crankshaft', 'Bearing temperature / oil mist monitoring in the crankcase'],
        ['Piston & liner', 'The piston moves in the cylinder liner', 'Cooling and lube-oil temperatures'],
        ['Cylinder cover / head', 'Closes the cylinder; holds the valves and injectors', 'Exhaust temperature per cylinder (thermocouples)'],
        ['Valves', 'Two-stroke: one exhaust valve; four-stroke: inlet and exhaust valves', 'Electronic engines: valve actuation controlled electronically'],
        ['Crosshead (two-stroke)', 'Takes the sideways force so the piston does not press on the liner', 'Crosshead bearing temperatures on some engines'],
        ['Turbocharger', 'Exhaust-driven turbine drives a compressor that forces extra air in', 'Turbocharger speed, temperatures, auxiliary blowers'],
        ['Fuel injection', 'Injects fuel into the hot compressed air', 'Electronic engines: injection controlled by the engine control system']]) +
      H('Fuel injection types') +
      TB(['Type', 'Who gives the pressure', 'Who controls it'], [
        ['Pump per cylinder', 'A cam-driven pump for each cylinder', 'The governor turns the pump plungers'],
        ['Unit injector', 'A cam pushes the injector itself', 'Electronic types: a solenoid valve in the injector'],
        ['Common rail', 'High-pressure pumps fill one rail', 'The ECU, one signal for each cylinder'],
        ['Hydraulic booster (ME)', 'Hydraulic oil pushes the fuel plunger', 'The CCU, with a valve for each cylinder']]) + F7() +
      L([
        '<b>Danger:</b> injection pressure can go through skin. DieselNet gives about 1,600 to 2,500 bar for unit injectors and common rail. Never loosen a pipe or an injector to “test” it. The engineers must release the pressure first.',
        '<b>ETO work on the first type</b> is mainly the governor and its actuator, see ' + A('dieselgen.html', 'Diesel Generators') + '.',
        '<b>ETO work on the other types</b> also includes the injector cables, the crank-angle sensors and the supply of the control units, see ' + A('meelec.html', 'Electronically Controlled Engines') + '. Gas injection: see ' + A('medf.html', 'Dual-Fuel &amp; Gas Engines') + '.']) +
      H('Turbocharger') + F4() + NOTE
    ],
    ['identify', '🔎', 'Identify your engine', () =>
      '<p>Before you order a sensor, open a manual or call the maker, you must know exactly which engine you have. The type name tells you a lot, and the rating plate gives the rest.</p>' +
      H('Read the type name') + F8() +
      L([
        '<b>Try it:</b> 6L23/30H = 6 cylinders, in-line, bore 225 mm, stroke 300 mm, marine generator engine. See it in 3D: ' + A('engine3d.html', 'Four-Stroke Diesel Engine 3D Model') + '.',
        'These are the rules of Everllence (MAN). Other makers have their own code, so look for the page “engine designation” in the project guide or manual.']) +
      H('Read the rating plate') +
      '<p>The plate is not the same on every engine. These are the points to look for:</p>' +
      TB(['On the plate', 'Why you need it'], [
        ['Type', 'The full name with all letters and the mark number. One letter can mean a different control system.'],
        ['Engine (serial) number', 'The maker finds your exact engine with it. Give it with every order and every question.'],
        ['Output in kW', 'The continuous output for the ship. On Everllence engines the plate shows the output for this use and these ambient conditions, so it can be lower than in the brochure.'],
        ['Speed in r/min', 'For a generator engine it must match the alternator: n = 60 × f ÷ pole pairs.']]) +
      L([
        'The output on the <b>engine</b> plate is mechanical power. The alternator has its own plate in kVA and kW. The lower limit is the limit of the set.',
        'For NOx, the rated power and rated speed are the values on the nameplate and in the Technical File of the engine (NOx Technical Code). See ' + A('meemis.html', 'Emission Control – Electrical Side') + '.']) +
      H('Write these down for your handover') + L([
        'Full type name, engine number and place (e.g. No. 2 generator engine).',
        'Which end cylinder 1 is, and the direction of rotation. Makers normally look at the flywheel to say clockwise or counter-clockwise – check it in the manual.',
        'Turbocharger, governor and alternator types and numbers. They have their own plates and often another maker.',
        'Type and software version of the engine control and safety system.',
        'A clear photo of every plate, saved with the engine name. Plates become dirty, painted or impossible to read.']) + GP + NOTE
    ],
    ['systems', '🔁', 'Engine systems', () =>
      F3() +
      TB(['System', 'What it does', 'Electrical items'], [
        ['Fuel oil', 'Clean, heated fuel at the right pressure and viscosity', 'Supply / booster pumps, heaters, purifiers, viscosity control'],
        ['Lube oil', 'Oils and cools the bearings', 'Main and standby pumps, pre-lube pump, filters with differential-pressure alarm'],
        ['Cooling water', 'Takes heat from liners, heads and oil / air coolers', 'Pumps, temperature control valves, preheater'],
        ['Starting air', 'Compressed air turns the engine to start it', 'Compressors with auto start / stop, receiver pressure, start-valve solenoids'],
        ['Charge / scavenge air', 'Supplies compressed, cooled air to the cylinders', 'Auxiliary blowers (two-stroke), air-cooler and scavenge temperatures']]) +
      L([
        'Starting air: nominal 30 bar on, for example, the Wärtsilä 31 and MAN B&W S80ME-C7; a reducing station gives lower-pressure control air – see ' + A('aircomp.html', 'Air Compressors &amp; Air System') + '.',
        'Fuel treatment – see ' + A('fuelpurifier.html', 'Fuel Oil System &amp; Purifiers') + '. Pumps and their starters – see ' + A('pumps.html', 'Pumps') + '.',
        'MAN two-stroke auxiliary blowers start automatically when scavenge air pressure is low and are started before the engine is started; if one is out of service the other compensates on some engines.']) +
      H('Standby and duty pumps') + L([
        'Most engine support pumps are in pairs: one running (duty), one on standby that starts automatically on low pressure.',
        'Test the standby auto-start regularly – it only proves itself when the duty pump fails.',
        'Pre-lubrication and preheating keep standby engines ready for a quick start.']) + GP + NOTE
    ],
    ['eto', '🎓', 'Where the ETO fits', () =>
      TB(['Area', 'What the ETO looks after'], [
        ['Sensors & transmitters', 'Pressure, temperature (PT100s, exhaust thermocouples), level, speed pickups – loops, calibration, faults'],
        ['Control', 'Engine control system, governor, start / stop logic, remote control from bridge and control room'],
        ['Safety', 'Shutdowns, slowdowns and alarms; overspeed; oil mist detector; the safety system’s own supply'],
        ['Auxiliaries', 'Pump, blower and compressor motors and starters; duty / standby changeover; heaters'],
        ['Power supplies', 'UPS / 24 V DC for engine control and safety systems – an engine without its electronics may not run'],
        ['Generator side', 'Alternator, AVR, synchronising, load sharing – ' + A('dieselgen.html', 'Diesel Generators')]]) +
      L([
        'Know which engine signals go to the alarm system, which to the safety system, and which to both.',
        'Know the engine’s start interlocks – a “start blocked” is very often an electrical permissive (turning gear engaged, low LO pressure, control not on this station).',
        'Before any work on engine sensors or wiring: agree with the engineer on watch, and know which alarms or shutdowns you may trigger.',
        'Keep spare sensors and know their type: a PT100 is not a thermocouple, and a 4–20 mA transmitter is not a switch.']) + GP +
      H('Related guides') + L([
        A('dieselgen.html', 'Diesel Generators') + ' – governor, AVR, synchronising, protection, emergency generator.',
        A('shaftgen.html', 'Shaft Generators') + ' – electrical power taken from the main engine.',
        A('condition.html', 'Thermography &amp; Condition Monitoring') + ' – trending, vibration and thermography.',
        A('troubleshoot.html', 'Troubleshooting Assistant') + ' – fault-finding walk-throughs.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () => '<p>Public sources used to check the facts in this guide. Links open the publisher’s own page in a new tab; pages can move or change. Your engine maker’s manuals and class rules always come first.</p><ol class="srcs">' +
      [['https://www.man-es.com/docs/default-source/document-sync/basic-principles-of-ship-propulsion-eng.pdf', 'MAN Energy Solutions (now Everllence) – Basic principles of ship propulsion: two- and four-stroke engines, uniflow, crosshead, electronic control'],
        ['https://www.wartsila.com/encyclopedia/term/two-stroke-engine', 'Wärtsilä Encyclopedia – Two-stroke engine'],
        ['https://www.wartsila.com/encyclopedia/term/four-stroke-engine', 'Wärtsilä Encyclopedia – Four-stroke engine'],
        ['https://www.wartsila.com/encyclopedia/term/crosshead', 'Wärtsilä Encyclopedia – Crosshead'],
        ['https://www.wartsila.com/encyclopedia/term/trunk-piston-engine', 'Wärtsilä Encyclopedia – Trunk piston engine'],
        ['https://www.wartsila.com/encyclopedia/term/turbocharger', 'Wärtsilä Encyclopedia – Turbocharger'],
        ['https://www.manualslib.com/manual/1228139/Wartsila-31.html?page=83', 'Wärtsilä 31 Product Guide – starting air, nominal 30 bar (copy on ManualsLib)'],
        ['https://www.academia.edu/35674638/MAN_B_and_W_S90ME_C8_TII_Project_Guide_Electronically_Controlled_Two_stroke_Engines', 'MAN B&W S90ME-C8 Project Guide – auxiliary blowers (copy on Academia)'],
        ['https://man-es.com/applications/projectguides/2stroke/content/199012084.pdf', 'Everllence – ME-B Mark 9 Engine description (project guide 1.06): camshaft for the exhaust valves, starting air distributor, reversing'],
        ['https://man-es.com/applications/projectguides/4stroke/Propulsion/PG_P-II_4860CR.pdf', 'Everllence – 48/60CR Project Guide: engine designation, cylinder numbering in-line and V, V angle, common rail, output on the type plate'],
        ['https://man-es.com/applications/projectguides/4stroke/GenSet/PG_G-IMO_L2330H.pdf', 'Everllence – L23/30H GenSet Project Guide: key for engine designation, designation of cylinders, fuel injection pump, pipe and valve'],
        ['https://www.everllence.com/docs/default-source/marine-documents/everllence-marine-engine-programme-2026.pdf?sfvrsn=88c90321_24', 'Everllence – Marine engine programme 2026: engine type designation, two-stroke and four-stroke'],
        ['https://man-es.com/applications/projectguides/2stroke/content/199078584.pdf', 'Everllence – ME engine description (G95-50ME-C10.7/.5): stuffing box, hydraulic cylinder unit, fuel booster, fuel valves'],
        ['https://dieselnet.com/tech/diesel_fi_pln.php', 'DieselNet – Pump-line-nozzle injection system'],
        ['https://dieselnet.com/tech/diesel_fi_ui.php', 'DieselNet – Unit injector and unit pump systems'],
        ['https://dieselnet.com/tech/diesel_fi_common-rail.php', 'DieselNet – Common rail fuel injection'],
        ['https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/MEPCDocuments/MEPC.177(58).pdf', 'IMO – NOx Technical Code 2008 (MEPC.177(58)): rated power and rated speed as on the nameplate and in the Technical File']]
        .map(([u, t]) => `<li><a href="${u}" target="_blank" rel="noopener">${esc(t)} ↗</a></li>`).join('') + '</ol>'
    ]
  ];
  ETO.page({
    title: 'Diesel Engine Basics (Guide)', icon: '🛢️', accent: '#92400e',
    subtitle: 'Two-stroke and four-stroke engines for ETOs: the cycles, main parts, the supporting systems and their electrical consumers, and where the ETO fits in.',
    refs: ['Engine maker’s manuals', 'MAN – Basic principles of ship propulsion', 'Wärtsilä Encyclopedia'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
