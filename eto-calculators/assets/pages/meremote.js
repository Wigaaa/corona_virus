(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const NOTE = '<p>General, maker-independent guidance for ETOs. Remote control systems differ between makers (engine builder and control-system supplier) – the system’s manuals, class rules and the safety management system always govern.</p>';
  const GP = '<p class="muted"><b>General practice:</b> the points in this list are common practice, not taken from one maker’s manual – your system’s manuals govern.</p>';
  const REG = 'UK reg. 72 / SOLAS II-1';
  const DATA = 'stroke="var(--ink-2)" stroke-width="2" fill="none" stroke-dasharray="6 4"';
  const DATAA = DATA + ' marker-end="url(#ah)"';
  const lamp = (x, y, c) => `<circle cx="${x}" cy="${y}" r="11" fill="${c}" stroke="var(--ink-2)" stroke-width="2"/>`;
  const OFF = 'var(--card)', GRN = '#16a34a', AMB = '#f59e0b';

  // ---------- Figure 1: control-station architecture ----------
  const F1 = () => { const D = ETO.D;
    const s = D.box(40, 60, 200, 60, 'Bridge console', 'lever · telegraph · E-stop', 'br') +
      D.box(300, 60, 150, 60, 'Bridge wings', 'if fitted', 'bw') +
      D.box(40, 190, 200, 60, 'Engine control room', 'ECR console · telegraph', 'ec') +
      D.box(40, 330, 200, 60, 'Local control stand', 'at the engine', 'lc') +
      D.box(330, 190, 170, 60, 'Remote control', 'system', 'rc') +
      D.box(570, 190, 190, 60, 'Engine control', 'governor · speed control', 'gv') +
      D.box(570, 330, 190, 60, 'Main engine', 'fuel · start air · valves', 'me') +
      `<path ${DATAA} d="M240 90H270V205H326"/>` + `<path ${DATAA} d="M375 120V186"/>` + `<path ${DATAA} d="M240 220H326"/>` +
      `<path ${DATAA} d="M500 220H566"/>` +
      `<path ${DATAA} d="M240 360H540V235H566"/>` + D.t(390, 352, 'local control – works if the remote system fails', 'bs') +
      `<path stroke="var(--ink-2)" stroke-width="2.4" fill="none" marker-end="url(#ah)" d="M665 250V326"/>` + D.t(655, 294, 'commands', 'bs', 'end') +
      D.hs('es', `<path stroke="var(--ink-2)" stroke-width="2.4" fill="none" marker-end="url(#ah)" d="M200 60V40H775V350H764"/>`) + D.t(620, 56, 'independent emergency stop', 'bs') +
      D.hs('fb', `<path ${DATAA} d="M760 375H790V20H120V56"/>`) + D.t(560, 15, 'feedback: rpm & direction (pitch on CPP) to the stations', 'bs') +
      D.t(400, 420, 'Dashed = data / signals · solid = hard-wired or power', 'bs');
    return ETO.fig({ id: 'mra', title: 'Main engine remote control – control stations and signals (typical)', w: 800, h: 432, minw: 640, svg: s,
      keys: {
        br: ['Bridge console', 'One control device (lever) per independent propeller, the telegraph, the emergency stop and indicators for rpm and direction (pitch on CPP) – ' + REG + '.'],
        bw: ['Bridge wings', 'Extra bridge control units on some ships. Inter-connected control units are permitted, but control is from only one location at a time.'],
        ec: ['Engine control room', 'Main machinery control room console. Bridge movements selected must be indicated here, and the transfer between bridge and machinery spaces is made from here (or the machinery space).'],
        lc: ['Local control stand', 'At the engine. Required so the engine can be controlled locally if the remote control system fails.'],
        rc: ['Remote control system', 'Handles command transfer, start / stop / reverse sequences, load limits and the barred speed range. Supplied by the engine builder or a control-system maker.'],
        gv: ['Engine control / governor', 'Turns the speed command into fuel; on electronically controlled engines it also sets injection and exhaust-valve timing.'],
        me: ['Main engine', 'Receives fuel, starting air and – on electronic engines – valve commands.'],
        es: ['Emergency stop', 'On the navigating bridge and independent of the normal control system (' + REG + ').'],
        fb: ['Feedback', 'Propeller speed and direction of rotation (fixed pitch) or speed and pitch (CPP) must be indicated on the bridge.'] } }); };

  // ---------- Figure 2: command transfer (stepper) ----------
  const F2 = () => { const D = ETO.D;
    const st = [[40, 'Bridge', 'b'], [290, 'Engine control room', 'e'], [540, 'Local stand', 'l']];
    const s = st.map(([x, n, k]) => D.box(x, 60, 190, 60, n, k === 'l' ? 'at the engine' : 'control station', 's' + k) + lamp(x + 95, 160, OFF) + D.t(x + 95, 194, 'IN CONTROL', 'bs')).join('') +
      `<g data-v="e">` + lamp(385, 160, GRN) + `</g>` +
      `<g data-v="b">` + lamp(135, 160, GRN) + `</g>` +
      `<g data-v="l">` + lamp(635, 160, GRN) + `</g>` +
      `<g data-v="rq">` + lamp(135, 160, AMB) + `<path ${DATAA} d="M290 90H234"/>` + D.t(262, 80, 'request', 'bs') + D.t(135, 226, 'flashing + buzzer', 'lb') + `</g>` +
      `<g data-v="ok">` + D.t(135, 226, 'acknowledged', 'lb') + D.t(400, 270, 'Lever positions matched – thrust does not change significantly', 'bs') + `</g>` +
      `<g data-v="x">` + `<rect x="40" y="246" width="440" height="34" rx="8" fill="color-mix(in srgb,#dc2626 10%,var(--card))" stroke="#dc2626"/>` + D.t(260, 268, 'REMOTE CONTROL FAILURE – alarm', 'lb') + `</g>` +
      `<g data-v="h">` + D.t(260, 300, 'pre-set speed and direction held until local control', 'bs') + `</g>` +
      `<g data-v="x2">` + D.t(635, 226, 'engine side', 'lb') + D.t(400, 300, 'Local control works without the remote system', 'bs') + `</g>` +
      D.t(400, 330, 'Green = in control · amber = request · red = fault', 'bs');
    return ETO.fig({ id: 'mrt', title: 'Command transfer – one location in control at a time', w: 800, h: 342, minw: 640, svg: s,
      steps: [
        { t: 'ECR in control', d: 'Only one location can control the engine at a time, and each location shows which one is in control (' + REG + '). At stand-by the engine room often has control.', show: ['e'] },
        { t: 'Transfer requested', d: 'The ECR selects bridge control. Transfer between the bridge and the machinery spaces may only be made from the machinery space or the ECR. Typically the bridge indicator flashes with a buzzer until accepted.', show: ['e', 'rq'] },
        { t: 'Bridge acknowledges', d: 'The bridge accepts and takes control. The system must be arranged so that propeller thrust does not alter significantly when control is transferred – typically the levers are matched first.', show: ['b', 'ok'] },
        { t: 'Remote control fails', d: 'If the remote control system fails, an alarm is given and the pre-set speed and direction of thrust are maintained until local control is in operation (' + REG + ').', show: ['b', 'x', 'h'] },
        { t: 'Local control', d: 'Means must be provided to control the engine locally if the remote control system fails. The engineers take control at the local stand, following the bridge orders on the telegraph.', show: ['l', 'x', 'x2'] }],
      keys: {
        sb: ['Bridge', 'Normal control at sea and during manoeuvring when bridge control is selected.'],
        se: ['Engine control room', 'Transfers control to and from the bridge.'],
        sl: ['Local stand', 'Backup: engine-side control when the remote system has failed.'] } }); };

  // ---------- Figure 3: start & reverse sequence (stepper) ----------
  const F3 = () => { const D = ETO.D;
    const X = [20, 215, 410, 605], W = 160;
    const row = (y, items, pre) => items.map(([a, b], i) => D.box(X[i], y, W, 56, a, b, pre + i, pre + i, 'neu')).join('') +
      [0, 1, 2].map(i => `<polyline class="w" data-p="${pre}a${i}" marker-end="url(#ah)" points="${X[i] + W},${y + 28} ${X[i + 1] - 4},${y + 28}"/>`).join('');
    const s = D.t(20, 44, 'START', 'zn', 'start') +
      row(56, [['Start order', 'permissives OK'], ['Starting air', 'turns the engine'], ['Fuel on', 'starting air off'], ['Running ahead', 'speed control']], 's') +
      `<polyline class="w" data-p="sa3" points="685,112 685,150 100,150 100,192" marker-end="url(#ah)"/>` +
      D.t(765, 186, 'REVERSE (fixed-pitch propeller)', 'zn', 'end') +
      row(196, [['Astern order', 'fuel cut'], ['Speed falls', 'engine coasts down'], ['Reverse', 'air for new direction'], ['Running astern', 'fuel on astern']], 'r') +
      D.t(400, 290, 'Typical order of events – the steps, limits and timings are engine-specific', 'bs');
    return ETO.fig({ id: 'mrs', title: 'Start and reverse sequence – direct-drive two-stroke engine (general)', w: 800, h: 302, minw: 640, svg: s,
      steps: [
        { t: 'Start order', d: 'The start is blocked until the permissives are OK – for example turning gear disengaged, lube oil pressure, control air and starting air pressure. The exact list is in the engine manual.', live: ['s0'] },
        { t: 'Starting air', d: 'Starting air is admitted to the cylinders in firing order and turns the engine (MAN: the engine is started initially with the starting air).', live: ['s0', 'sa0', 's1'] },
        { t: 'Fuel on', d: 'At a set speed the control admits fuel and shuts off the starting air. If the engine does not fire, the attempt is repeated – the number of automatic consecutive failed attempts must be limited so enough air is left for starting under local control (' + REG + ').', live: ['s0', 'sa0', 's1', 'sa1', 's2'] },
        { t: 'Running ahead', d: 'The governor / engine control takes over and follows the lever (speed set point).', live: ['s0', 'sa0', 's1', 'sa1', 's2', 'sa2', 's3'] },
        { t: 'Astern order', d: 'With a fixed-pitch propeller the engine must be stopped and reversed to go astern (MAN). The lever goes astern; fuel is cut.', live: ['s3', 'sa3', 'r0'] },
        { t: 'Speed falls', d: 'The engine coasts down – the ship’s way keeps the propeller turning, so this can take time.', live: ['r0', 'ra0', 'r1'] },
        { t: 'Reverse', d: 'The engine is reversed: on camshaft engines the fuel and starting-air timing are shifted; MAN’s ME-C engines change the injection, exhaust valve and starting valve timing electronically; on the ME-B the starting air distributor gives the new order and the injection is timed to suit – its exhaust valve gear is not reversed (Everllence). Starting air admitted for the new direction brakes the engine.', live: ['r1', 'ra1', 'r2'] },
        { t: 'Running astern', d: 'Fuel is admitted in the astern direction. A wrong-way alarm (engine turning opposite to the telegraph order) is a common feature of the control system.', live: ['r2', 'ra2', 'r3'] }],
      keys: {
        s0: ['Start order', 'Given from the station in control. Blocked until the start permissives are met.'],
        s1: ['Starting air', 'Admitted to the cylinders in firing order to turn the engine.'],
        s2: ['Fuel on, air off', 'Fuel admitted at a set speed and starting air shut off; failed attempts are limited to save air.'],
        s3: ['Running', 'The governor / engine control holds the speed set by the lever.'],
        r0: ['Astern order', 'Lever or telegraph to astern while running ahead: fuel cut.'],
        r1: ['Speed falls', 'The engine coasts down; the ship’s way keeps the propeller turning.'],
        r2: ['Reverse', 'Timing changed for astern (changed electronically on ME-C engines); starting air for the new direction brakes the engine.'],
        r3: ['Running astern', 'Fuel admitted in the astern direction; wrong-way alarm if rotation and order disagree.'] } }); };

  // ---------- Figure 4: barred speed range chart ----------
  const F4 = () => { const D = ETO.D;
    const X = c => 80 + 5.6 * c, Y = v => 320 - 2.8 * v;
    const ticks = [0, 25, 50, 75, 100].map(v => `<line x1="${X(v)}" y1="320" x2="${X(v)}" y2="326" stroke="var(--ink-2)"/>` + D.t(X(v), 340, v + '%', 'bs') + `<line x1="74" y1="${Y(v)}" x2="80" y2="${Y(v)}" stroke="var(--ink-2)"/>` + D.t(68, Y(v) + 4, v + '%', 'bs', 'end')).join('');
    const s = D.hs('bsr', `<rect x="80" y="${Y(50)}" width="${X(100) - 80}" height="${Y(40) - Y(50)}" fill="color-mix(in srgb,#dc2626 14%,var(--card))" stroke="#dc2626" stroke-dasharray="4 3"/>`) +
      D.t(X(100) - 6, Y(45) + 4, 'barred speed range (example)', 'bs', 'end') +
      `<path d="M80 30V320H${X(100) + 10}" stroke="var(--ink-2)" stroke-width="2" fill="none"/>` + ticks +
      D.t(86, 26, 'engine speed set point', 'bs', 'start') + D.t(X(100), 364, 'lever command (ahead) →', 'bs', 'end') +
      D.hs('sp', `<polyline fill="none" stroke="${GRN}" stroke-width="3.2" stroke-linejoin="round" points="${X(0)},${Y(0)} ${X(40)},${Y(40)} ${X(45)},${Y(40)}"/><polyline fill="none" stroke="${GRN}" stroke-width="3.2" stroke-linejoin="round" points="${X(45)},${Y(50)} ${X(50)},${Y(50)} ${X(100)},${Y(100)}"/>`) +
      D.hs('jp', `<path stroke="${GRN}" stroke-width="2.4" fill="none" stroke-dasharray="4 3" marker-end="url(#ah)" d="M${X(45)} ${Y(40)}V${Y(50) + 4}"/>`) +
      D.t(X(47), 252, 'set point jumps through the band –', 'bs', 'start') + D.t(X(47), 268, 'pass it in seconds, not minutes (MAN)', 'bs', 'start');
    return ETO.fig({ id: 'mrb', title: 'Barred speed range – no steady running inside the band (illustration)', w: 700, h: 376, minw: 520, svg: s,
      keys: {
        bsr: ['Barred speed range (BSR)', 'A speed band where torsional vibration stress is too high for continuous running. DNV: all direct-coupled two-stroke plants have resonances in the operating range; a BSR must be passed rapidly. The band here is only an example – your engine’s documentation gives the real one.'],
        sp: ['Speed set point', 'Many remote control systems do not let the set point stay inside the band: a command inside it is held just below or raised just above – check how your system does it.'],
        jp: ['Passing the band', 'MAN: the BSR must be passed within seconds, not minutes, and a BSR should not extend above about 60 % engine rpm. Slow passages – e.g. low engine power, heavy weather, fouling – raise shaft fatigue risk (DNV).'] } }); };

  const S = [
    ['stations', '🎛️', 'Control stations & handover', () =>
      `<p>The main engine remote control system lets the bridge or the engine control room (ECR) start, stop, reverse and set the speed of the main engine, with a local stand at the engine as the backup. It is part of the <b>Diesel Engines</b> group – start with ${A('dieselbasics.html', 'Diesel Engine Basics')}.</p>` +
      F1() +
      H('What the rules require (bridge control of propulsion machinery)') + L([
        'Speed, direction of thrust and (if variable) pitch must be fully controllable from the bridge under any sailing condition, including manoeuvring.',
        'One control device for each independent propeller, with means to prevent overloading the propulsion machinery where necessary.',
        'Engine movements selected on the bridge are indicated in the ECR or at the manoeuvring platform.',
        'An emergency stopping device on the bridge, independent of the normal control system.',
        'Control from only one location at a time, with an indicator at each location showing which is in control. Transfer between the bridge and the machinery spaces only from the machinery space or the ECR; thrust must not change significantly on transfer.',
        'Local control if the remote system fails; on failure an alarm and the pre-set speed and direction held until local control is in operation.',
        'Bridge indication of propeller speed and direction (fixed pitch) or speed and pitch (CPP).',
        'Failed automatic start attempts are limited so enough air is left for local starting, and a low starting-air pressure alarm on the bridge and in the machinery space.']) +
      '<p class="muted">Quoted in summary from the UK Merchant Shipping (Passenger Ship Construction: Ships of Classes I, II and II(A)) Regulations 1998, reg. 72 – the UK text of these SOLAS chapter II-1 rules. Check your flag’s and class’s rules for your ship.</p>' +
      F2() + NOTE
    ],
    ['telegraph', '🔔', 'Telegraph & lever logic', () =>
      TB(['Item', 'What it does', 'ETO points'], [
        ['Engine telegraph', 'Sends orders (e.g. Dead slow … Full, ahead / astern, Stop) between bridge, ECR and local stand', 'Order and answer must agree at every station; check lamps, buzzers and backup channel'],
        ['Combined lever', 'On bridge control the lever is both the telegraph order and the speed command', 'Lever position transmitters (potentiometers / encoders) – a bad one gives a wrong set point'],
        ['Order printer / logger', 'Records orders, answers and alarms with time', 'Clock, paper / storage, after a fault keep the record'],
        ['Wrong-way alarm', 'Engine turning opposite to the order', 'Direction sensing from the speed pickups'],
        ['Stand-by / At sea / FWE', 'Operating modes: manoeuvring, sea passage, finished with engine', 'Some functions (e.g. load programme, auto start) change with the mode']]) +
      L([
        'At stand-by the engine room is manned and ready to manoeuvre; “Finished with engine” (FWE) tells the engine room the engine is no longer needed.',
        'The telegraph is a communication system – if it fails, the ship must still be able to pass orders to the local stand (backup telegraph or phone).',
        'Lever and telegraph transmitters are often redundant; a discrepancy between two channels gives an alarm.']) + GP + NOTE
    ],
    ['start', '▶️', 'Start, reverse & speed', () =>
      F3() +
      H('Speed control') + L([
        'The lever gives a speed set point; the governor / engine control system adjusts fuel to hold it.',
        'Load limits protect the engine – for example limits on fuel versus scavenge air pressure, and a load programme that raises speed slowly at sea.',
        'With a fixed-pitch propeller, speed and direction set the thrust; with a CPP the engine often runs at constant speed and the pitch is controlled (MAN).']) +
      F4() +
      H('Barred speed range (BSR)') + L([
        'All direct-coupled two-stroke plants have torsional resonances in their operating speed range; where the stress is too high, a BSR is imposed and must be passed rapidly (DNV).',
        'MAN: pass it within seconds, not minutes; design guidance is to avoid a BSR above about 60 % engine rpm and to have a BSR power margin of at least 10 %.',
        'DNV rules (2018) add a maximum passing time and a power margin at the top of the BSR.',
        'MAN’s Dynamic Limiter Function (DLF) on ME-C engines allows more torque for a short time to get through the BSR faster.']) + GP.replace('this list', 'the speed-control list') + NOTE
    ],
    ['faults', '🔧', 'Faults & ETO checks', () =>
      TB(['Symptom', 'Look at first'], [
        ['Start blocked', 'Permissives on the panel: turning gear engaged, LO pressure, control / start air pressure, control station not selected, shutdown not reset'],
        ['Turns on air, will not fire', 'Fuel enabled? fuel pressure, firing-speed signal from the pickups, fuel limiters, shutdown active'],
        ['No start air', 'Start-air valve solenoid and its supply, air pressure, start-air distributor / valve signals, blocking valve'],
        ['Transfer will not complete', 'Request / acknowledge signals, lever mismatch, communication fault between the control units'],
        ['Wrong or unstable rpm', 'Lever transmitter, speed pickups (gap, cabling), governor parameters, load limits active'],
        ['Wrong-way or no direction', 'Direction sensing pickups, encoder signals, reversing feedback']]) +
      L([
        'Check the alarm list and the control-system diagnostics first – the system usually tells you which signal is missing.',
        'Speed pickups: check gap and signal (see ' + A('dieselgen.html', 'Diesel Generators') + ' for the pickup basics), cables and earth.',
        'Lever transmitters: compare the set point shown on the panel with the lever position over the full travel.',
        'Power supplies: the remote control system, governor and safety system have their own (often UPS) supplies – an earth fault or low voltage here can stop the engine.']) +
      H('Routine tests') + L([
        'Transfer of control between bridge, ECR and local stand, with indicators and alarms.',
        'Emergency stop from the bridge (with the engine room, at a safe moment).',
        'Telegraph at all stations, including the backup.',
        'Low starting-air pressure alarm and the limit on automatic start attempts.',
        'Remote-control failure alarm and the change-over to local control – often done before arrival / departure tests.']) + GP +
      H('Related guides') + L([
        A('dieselbasics.html', 'Diesel Engine Basics') + ' – how the engine works.',
        A('steering.html', 'Steering Gear') + ' – the other main bridge control system.',
        A('iasplc.html', 'IAS, PLCs & Alarms') + ' – alarm and automation systems.',
        A('troubleshoot.html', 'Troubleshooting assistant') + ' – fault-finding walk-throughs.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () => '<p>Public sources used to check the facts in this guide. Links open the publisher’s own page in a new tab; pages can move or change. Your system’s manuals, flag and class rules always come first.</p><ol class="srcs">' +
      [['https://www.legislation.gov.uk/uksi/1998/2514/regulation/72', 'UK Merchant Shipping (Passenger Ship Construction: Ships of Classes I, II and II(A)) Regulations 1998, reg. 72 – machinery controls (UK text of the SOLAS II-1 bridge-control rules)'],
        ['https://www.man-es.com/docs/default-source/document-sync/basic-principles-of-ship-propulsion-eng.pdf', 'MAN Energy Solutions (now Everllence) – Basic principles of ship propulsion: reversing with an FP propeller, barred speed range passage, CPP'],
        ['https://www.dnv.com/news/2018/increased-risk-of-shaft-fatigue-due-to-long-time-for-passing-barred-speed-range-bsr--126545/', 'DNV – Increased risk of shaft fatigue due to long time for passing barred speed range (BSR), 2018'],
        ['https://en.wikipedia.org/wiki/Air-start_system', 'Wikipedia – Air-start system (general description)'],
        ['https://man-es.com/applications/projectguides/2stroke/content/199012084.pdf', 'Everllence – ME-B Mark 9 Engine description (project guide 1.06): camshaft for the exhaust valves, starting air distributor, reversing']]
        .map(([u, t]) => `<li><a href="${u}" target="_blank" rel="noopener">${esc(t)} ↗</a></li>`).join('') + '</ol>'
    ]
  ];
  ETO.page({
    title: 'Main Engine Remote Control (Guide)', icon: '🎛️', accent: '#92400e',
    subtitle: 'Bridge, engine control room and local control: command transfer, telegraph and lever, start / reverse sequence, speed control and the barred speed range, faults and tests.',
    refs: ['SOLAS II-1 (bridge control of propulsion machinery)', 'Engine and control-system makers’ manuals', 'MAN – Basic principles of ship propulsion'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
