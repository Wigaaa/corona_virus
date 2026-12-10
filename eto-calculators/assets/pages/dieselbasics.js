(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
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

  const S = [
    ['types', '🛢️', 'Types & cycles', () =>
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
      F4() + NOTE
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
        'Starting air: nominal 30 bar on, for example, the Wärtsilä 31 and MAN B&W S80ME-C7; a reducing station gives lower-pressure control air – see ' + A('aircomp.html', 'Air Compressors') + '.',
        'Fuel treatment – see ' + A('fuelpurifier.html', 'Fuel & Purifiers') + '. Pumps and their starters – see ' + A('pumps.html', 'Pumps') + '.',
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
        A('condition.html', 'Condition Monitoring') + ' – trending, vibration and thermography.',
        A('troubleshoot.html', 'Troubleshooting assistant') + ' – fault-finding walk-throughs.']) + NOTE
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
        ['https://man-es.com/applications/projectguides/2stroke/content/199012084.pdf', 'Everllence – ME-B Mark 9 Engine description (project guide 1.06): camshaft for the exhaust valves, starting air distributor, reversing']]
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
