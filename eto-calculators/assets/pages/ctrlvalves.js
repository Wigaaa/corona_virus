(function () {
  const { heading: H, stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const NOTE = '<p>General guidance only. The valve and positioner maker’s manuals, the system maker’s settings, the vessel’s drawings and class rules always govern. Stroke or calibrate a control valve only with the process made safe (or the valve bypassed) and the chief engineer’s agreement, and record the as-found and as-left settings.</p>';
  // signal arrow that the step player can light up
  const AR = (pts, p) => `<polyline class="ar dash" data-p="${p}" points="${pts}" marker-end="url(#ah)"/>`;

  // ---------- Figure 1: control valve assembly ----------
  const FIG1 = () => { const D = ETO.D;
    let s =
      // valve body, seat and plug
      D.w('40,320 250,320') + D.w('410,320 720,320') + D.t(60, 310, 'flow →', 'bs', 'start') +
      D.hs('body', `<rect class="sym" x="250" y="280" width="160" height="80" rx="36"/><line class="w" x1="290" y1="322" x2="370" y2="322"/><rect class="sym" x="312" y="300" width="36" height="20" rx="4"/>`) +
      D.t(330, 382, 'globe valve body (plug & seat)', 'bs') +
      // actuator: case, diaphragm, spring
      D.hs('act', `<rect class="sym" x="250" y="80" width="160" height="70" rx="20"/><line class="w" x1="254" y1="120" x2="406" y2="120"/>`) +
      D.t(330, 70, 'diaphragm actuator', 'bs') +
      D.hs('spr', `<polyline class="w" points="330,86 316,92 344,98 316,104 344,110 330,116"/>`) +
      // stem (moves with the diaphragm)
      D.w('330,120 330,300', 'stem') + D.t(322, 190, 'stem', 'bs', 'end') +
      // feedback arm from the stem to the positioner
      D.w('330,230 500,230', 'fb') + D.dot(330, 230) + D.t(415, 222, 'feedback arm', 'bs') +
      D.box(500, 200, 130, 60, 'Positioner', 'with I/P', 'pos', 'sig') +
      // output air to the lower chamber (air-to-open)
      D.w('530,200 530,135 410,135', 'air') + D.dot(410, 135) + D.t(470, 127, 'output air', 'bs') +
      // supply air
      D.w('740,230 630,230', 'sup') + D.t(740, 252, 'supply air', 'bs', 'end') +
      // 4–20 mA from the controller
      AR('740,170 600,170 600,198', 'sig') + D.t(740, 160, '4–20 mA from controller', 'bs', 'end');
    return ETO.fig({ id: 'cv', title: 'Pneumatic control valve with positioner – air-to-open shown (typical)', w: 760, h: 400, minw: 620, svg: s,
      steps: [
        { t: 'Signal changes', d: 'The controller raises its output – for example from 8 mA to 12 mA. This is the position the valve should go to.', live: ['sig'] },
        { t: 'Compare', d: 'The positioner compares the signal with the actual stem position, which the feedback arm reports.', live: ['sig', 'fb'] },
        { t: 'More air', d: 'The valve is not where it should be, so the positioner lets more supply air into the actuator.', live: ['sup', 'air'] },
        { t: 'Valve opens', d: 'Air under the diaphragm pushes the stem up against the spring and lifts the plug off its seat.', live: ['air', 'stem'] },
        { t: 'Position reached', d: 'When the feedback matches the signal the positioner holds the air pressure. Friction and process forces are overcome because the positioner keeps adjusting until the position is right.', live: ['fb', 'stem'] },
        { t: 'Air supply lost', d: 'With no air the spring pushes the stem down and the valve closes: air-to-open means fail closed.', live: ['stem'] }],
      keys: {
        body: ['Valve body', 'The plug moves against the seat to throttle the flow. Body types are compared below.'],
        act: ['Diaphragm actuator', 'Air pressure on the diaphragm works against the spring. Which side the air acts on decides air-to-open or air-to-close.'],
        spr: ['Spring', 'Returns the valve to its fail position when the air is lost.'],
        stem: ['Stem', 'Joins the actuator to the plug. Its travel is the valve position.'],
        fb: ['Feedback arm', 'Links the stem to the positioner so it knows the actual position. Some positioners use a contactless sensor instead.'],
        pos: ['Positioner', 'Compares the 4–20 mA signal with the stem position and adjusts the output air until they match. An electro-pneumatic positioner has the current-to-pneumatic (I/P) stage built in.'],
        air: ['Output air', 'Air from the positioner to the actuator.'],
        sup: ['Supply air', 'Clean, dry instrument air through a filter-regulator.'],
        sig: ['Control signal', '4–20 mA (often with HART) from the controller, PLC or IAS.'] } }); };

  // ---------- Figure 2: inherent flow characteristics (computed) ----------
  const FIG2 = () => { const D = ETO.D, X = x => 80 + 5.6 * x, Y = f => (300 - 2.4 * f).toFixed(1), R = 50;
    const curve = (fn, p) => { const pts = []; for (let x = 0; x <= 100; x += 2) pts.push(X(x).toFixed(1) + ',' + Y(fn(x / 100) * 100)); return `<polyline class="w" data-p="${p}" points="${pts.join(' ')}"/>`; };
    let s = `<line x1="80" y1="50" x2="80" y2="300" stroke="var(--ink-2)"/><line x1="80" y1="300" x2="650" y2="300" stroke="var(--ink-2)"/>` +
      D.t(80, 36, 'flow coefficient, % of max', 'bs', 'start') + D.t(640, 332, 'valve travel, %', 'bs', 'end');
    [0, 50, 100].forEach(v => { s += D.t(74, +Y(v) + 4, String(v), 'bs', 'end') + D.t(X(v), 318, String(v), 'bs'); });
    s += D.hs('lin', curve(x => x, 'lin')) + D.hs('eq', curve(x => Math.pow(R, x - 1), 'eq')) + D.hs('qo', curve(x => Math.sqrt(x), 'qo'));
    s += D.t(X(28), +Y(53) - 6, 'quick opening', 'bs', 'end') + D.t(X(66), +Y(66) - 8, 'linear', 'bs', 'end') + D.t(X(82), +Y(50) + 16, 'equal %', 'bs', 'start');
    return ETO.fig({ id: 'char', title: 'Inherent flow characteristics at constant pressure drop (computed from the textbook formulas)', w: 680, h: 340, minw: 520, svg: s,
      steps: [
        { t: 'Linear', d: 'Flow coefficient rises in proportion to travel: 10 % more travel gives 10 % of maximum more capacity.', live: ['lin'] },
        { t: 'Equal percentage', d: 'Each equal step of travel changes the flow coefficient by the same percentage of its current value – small changes near closed, large ones near fully open. Drawn here with a rangeability of 50.', live: ['eq'] },
        { t: 'Quick opening', d: 'Most of the capacity comes in the first part of the travel. Used for on/off duty, not for throttling.', live: ['qo'] }],
      keys: {
        lin: ['Linear', 'f = x (x = travel, 0–1).'],
        eq: ['Equal percentage', 'f = R^(x − 1) with rangeability R = 50. The pure curve never quite reaches zero, so real trims are modified near closed.'],
        qo: ['Quick opening', 'Drawn as f = √x, the textbook approximation.'] } }); };

  // ---------- Figure 3: stiction (illustrative) ----------
  const FIG3 = () => { const D = ETO.D, X = t => 80 + 5.6 * t, Y = v => (300 - 10 * (v - 36)).toFixed(1);
    const op = [], pv = []; let pos = 40;
    for (let t = 0; t <= 100; t += 0.5) { const o = t <= 50 ? 40 + 0.4 * t : 60 - 0.4 * (t - 50);
      op.push(X(t).toFixed(1) + ',' + Y(o));
      const prev = pos; if (Math.abs(o - pos) >= 3) pos = o;
      if (pos !== prev) pv.push(X(t).toFixed(1) + ',' + Y(prev)); pv.push(X(t).toFixed(1) + ',' + Y(pos)); }
    let s = `<line x1="80" y1="50" x2="80" y2="300" stroke="var(--ink-2)"/><line x1="80" y1="300" x2="650" y2="300" stroke="var(--ink-2)"/>` +
      D.t(80, 36, '%', 'bs', 'start') + D.t(640, 324, 'time', 'bs', 'end');
    [40, 50, 60].forEach(v => { s += D.t(74, +Y(v) + 4, String(v), 'bs', 'end'); });
    s += D.hs('op', `<polyline class="w" stroke-dasharray="6 4" data-p="op" points="${op.join(' ')}"/>`) + D.hs('pv', `<polyline class="w" data-p="pv" points="${pv.join(' ')}"/>`);
    s += D.t(X(30), +Y(52) - 8, 'controller output', 'bs', 'end') + D.t(X(34), +Y(46), 'valve position', 'bs', 'start');
    return ETO.fig({ id: 'stick', title: 'Sticking valve – controller output ramped up and down (illustrative, made-up numbers)', w: 680, h: 334, minw: 520, svg: s,
      steps: [
        { t: 'Output ramps', d: 'The controller output (dashed) rises slowly and then falls again.', live: ['op'] },
        { t: 'Stick and jump', d: 'Static friction holds the valve until the output has moved far enough, then it jumps to catch up – a staircase instead of a smooth line. In automatic, the integral keeps winding the output on while the valve is stuck, and the jump overshoots: the loop cycles.', live: ['op', 'pv'] },
        { t: 'Change of direction', d: 'When the output turns round the valve does not move at first: the output must travel through the dead band before the valve follows.', live: ['pv'] }],
      keys: {
        op: ['Controller output', 'Ramped from 40 % to 60 % and back, in manual.'],
        pv: ['Valve position', 'Stays put until the difference reaches 3 % in this made-up example, then jumps.'] } }); };

  const SRC = [
    ['Control.com (Lessons In Industrial Instrumentation) – Valve positioners', 'https://control.com/textbook/control-valves/valve-positioners/'],
    ['Control.com (Lessons In Industrial Instrumentation) – Valve failure mode', 'https://control.com/textbook/control-valves/valve-failure-mode/'],
    ['Control.com (Lessons In Industrial Instrumentation) – Control valve characterization', 'https://control.com/textbook/control-valves/control-valve-characterization/'],
    ['Emerson (Fisher) – Sliding-stem (globe) valve product guide: flow characteristics', 'https://www.emerson.com/is/content/emerson/es/final-control/flow-controls/globe-valves/guide-sliding-stem-product-guide-fisher-en-3661204.pdf'],
    ['Woolf, Chemical Process Dynamics and Controls (LibreTexts) – Valves: modelling dynamics (characteristic formulas)', 'https://eng.libretexts.org/Bookshelves/Industrial_and_Systems_Engineering/Chemical_Process_Dynamics_and_Controls_(Woolf)/03%3A_Sensors_and_Actuators/3.10%3A_Valves_-_Modeling_Dynamics'],
    ['Control Global – Russ Rhinehart explains valve characteristics', 'https://www.controlglobal.com/articles/2020/russ-rhinehart-explains-valve-characteristics'],
    ['Valmet – Flow control manual, ch. 2: Control valve installed performance', 'https://www.valmet.com/flowcontrol/valves/flow-control-manual/control-valve-installed-performance/'],
    ['ISA / Automation.com – Innovations in control valve technology (butterfly and V-notch ball characteristics)', 'https://www.automation.com/article/innovations-control-valve-technology'],
    ['Wikipedia – Flow coefficient (Kv and Cv)', 'https://en.wikipedia.org/wiki/Flow_coefficient'],
    ['Siemens – SIPART PS2 (4–20 mA / HART) operating instructions: initialisation and split range', 'https://cache.industry.siemens.com/dl/files/419/109782419/att_1034214/v1/A5E00074631-AFen_PS2HART_OI_en-US.pdf'],
    ['Emerson – Leveraging smart valve positioners (diagnostics, valve signature, step response)', 'https://d1-auth.emerson.com/documents/automation/article-leveraging-smart-valve-positioners-en-518420.pdf'],
    ['Choudhury, Thornhill & Shah – Modelling valve stiction (UCL / ADCHEM)', 'https://discovery-pp.ucl.ac.uk/id/eprint/486/1/ADCHEM.pdf'],
    ['Control Engineering – How to identify and troubleshoot control valve problems ‘on the fly’', 'https://www.controleng.com/articles/how-to-identify-and-troubleshoot-control-valve-problems-on-the-fly/'],
    ['Control Station – Valve stiction: why it undermines PID control and how to detect it', 'https://controlstation.com/valve-stiction-pid-control-detection/'],
    ['MAN Energy Solutions (Everllence) – Two-stroke project guide, jacket water cooling components (three-way valve)', 'https://man-es.com/applications/projectguides/2stroke/content/199151330.pdf']];

  const S = [
    ['overview', '🎛️', 'Overview & parts', () =>
      '<p>A <b>control valve</b> is the final element of most process loops on board: it throttles cooling water, steam, fuel or feed water to whatever position the controller asks for. A pneumatic control valve has three main parts – the <b>valve body</b> with its plug and seat, the <b>actuator</b> that moves the stem, and the <b>positioner</b> that makes sure the stem goes where the 4–20 mA signal says.</p>' +
      FIG1() +
      L([
        'A control valve <b>modulates</b> – it works anywhere between closed and open. On/off remote valves, their actuators and fail-safe springs are covered in ' + A('valves.html', 'Remote Control Valve Systems') + '.',
        'The controller and its tuning are in ' + A('pidcontrol.html', 'PID &amp; Closed-Loop Control') + '. A loop can only be as good as its valve: a sticking or badly calibrated valve cannot be tuned away. Try it: ' + A('pidsim.html', 'PID Tuning Simulator') + '.',
        'Instrument air quality and pressure: see ' + A('aircomp.html', 'Air Compressors &amp; Air System') + '.']) + NOTE
    ],
    ['bodies', '🔩', 'Valve bodies', () =>
      TB(['Body', 'How it throttles', 'Notes'], [
        ['Globe (sliding stem)', 'A plug moves up and down against a seat', 'The plug and cage shape (trim) give the flow characteristic – linear, equal percentage or quick opening'],
        ['Butterfly (rotary)', 'A disc turns through 90°', 'A standard disc is described as having a useful control range of only about 30–50 % open; contoured discs are made with an equal-percentage characteristic and a wider range'],
        ['V-notch / segmented ball (rotary)', 'A ball with a V-shaped opening turns', 'The V angle sets the characteristic – 60° and 90° V-ports give equal percentage, small V or slots give linear'],
        ['Three-way valve', 'Divides or mixes two flows', 'Used for temperature control – e.g. part of the jacket water through the cooler, the rest past it']]) +
      L(['Rotary valves (butterfly, ball) usually need a rotary actuator and a positioner set up for rotary travel; the positioner calibration covers the angle instead of a stroke length.']) + NOTE
    ],
    ['char', '📈', 'Flow characteristic & Kv / Cv', () =>
      '<p>The <b>inherent flow characteristic</b> is how the valve’s flow coefficient changes with travel when the pressure drop across it is kept constant.</p>' +
      FIG2() +
      TB(['Characteristic', 'Shape', 'Typical use'], [
        ['Linear', 'Flow coefficient proportional to travel', 'Where the pressure drop across the valve stays fairly constant'],
        ['Equal percentage', 'Equal travel steps give equal percentage changes', 'Where the valve’s pressure drop falls as flow rises – the most common choice for throttling'],
        ['Quick opening', 'Most capacity in the first part of travel', 'On/off and relief duty – not throttling']]) +
      H('Installed characteristic') + L([
        'In a real system the pipe and equipment losses rise with flow, so the pressure drop across the valve falls as it opens. The <b>installed</b> characteristic therefore differs from the inherent one: a linear valve behaves more like quick opening, and an equal-percentage valve more like linear.',
        'That is why an equal-percentage valve often gives the most even loop response in service.']) +
      H('Flow coefficient – Kv and Cv') + L([
        '<b>Kv</b>: flow of water in m³/h through the valve at a pressure drop of 1 bar. <b>Cv</b>: flow of water in US gallons per minute at 1 psi.',
        'Cv ≈ 1.156 × Kv, and Kv ≈ 0.865 × Cv.',
        'For a liquid, Q = Kv × √(Δp ÷ SG) with Q in m³/h and Δp in bar. Derived example: a valve with Kv = 40 at a 1.5 bar drop passes about 40 × √1.5 ≈ 49 m³/h of water.',
        'Kvs (or Cv rated) is the value at full rated travel. The valve maker’s data sheet gives Kv against travel.']) + NOTE
    ],
    ['action', '🔀', 'Air-to-open, air-to-close & fail position', () =>
      TB(['Action', 'With air', 'On loss of air', 'Choose when'], [
        ['Air-to-open', 'Air opens the valve against the spring', 'Fails <b>closed</b>', 'Stopping the flow is safest – e.g. fuel or steam to a heater'],
        ['Air-to-close', 'Air closes the valve against the spring', 'Fails <b>open</b>', 'Keeping the flow is safest – e.g. engine cooling water']]) +
      L([
        'The fail position is chosen for process safety, not for how easy the action is to understand.',
        'Valve action is separate from controller action. A direct- or reverse-acting controller, an air-to-open or air-to-close valve, and the positioner’s rising or falling setting must together make the loop correct – check all three after replacing any part.',
        'Some services use fail-in-place (lock-up) instead; the valve maker’s documents say what is fitted.',
        'Springs, fail-safe and emergency operation of remote valves: ' + A('valves.html', 'Remote Control Valve Systems') + '.']) + NOTE
    ],
    ['positioner', '🧭', 'I/P converters & positioners', () =>
      TB(['Device', 'Input → output', 'Notes'], [
        ['I/P converter', '4–20 mA → 3–15 psi (about 0.2–1.0 bar)', 'Open loop: it does not know where the valve is, so it cannot correct for friction, process forces or spring hysteresis'],
        ['Pneumatic positioner', '3–15 psi → actuator air', 'Feedback from the stem; some use a cam to shape the characteristic'],
        ['Electro-pneumatic positioner', '4–20 mA → actuator air', 'I/P stage built in, plus position feedback'],
        ['Digital (smart) positioner', '4–20 mA + HART, or fieldbus → actuator air', 'Microprocessor control, automatic set-up, position feedback signal and diagnostics']]) +
      L([
        'Without a positioner a valve driven straight from an I/P is barely shut at a 0 % signal (3 psi) and is pushed off position by friction and process pressure.',
        '<b>Split range</b>: one controller output can drive two valves over different parts of its range. On a SIPART PS2, for example, the split-range start and end are set as percentages of the signal, together with the setpoint direction. Derived example: 0–50 % of a 4–20 mA signal is 4–12 mA.',
        'HART lets a handheld communicator or the IAS read the position, settings and alarms over the same two wires without disturbing the 4–20 mA signal.']) + NOTE
    ],
    ['calib', '🎯', 'Calibration & stroke test', () =>
      H('Automatic set-up (initialisation)') + L([
        'Digital positioners have an automatic set-up. The SIPART PS2, for example, finds the direction of action, the travel or angle and the travel times, and then adapts its control parameters. A manual set-up lets you set the travel limits yourself, for valves that must not be driven hard into their end stops.',
        'Automatic set-up strokes the valve through its full range – isolate the valve from the process, or make the process safe, before starting.',
        'Check the stroke/lever settings in the menu match the mechanical set-up (lever length, transmission ratio), otherwise the position feedback is wrong.']) +
      H('Stroke check') + L([
        'With the loop in manual, set for example 0, 25, 50, 75 and 100 % (4, 8, 12, 16, 20 mA) and check the valve position on the travel indicator. Go up and then down: a difference between the two directions shows hysteresis or dead band.',
        'Also check that the valve closes fully at 0 % (or opens fully, for air-to-close) and that it reaches its fail position when the air is removed.',
        'A loop calibrator sources the mA signal and can read back the position feedback – see ' + A('instruments.html', 'Test Instruments &amp; How to Use Them') + '.']) +
      H('Smart positioner diagnostics') + L([
        '<b>Valve signature</b>: actuator pressure plotted against position while the valve strokes slowly – shows friction, spring settings and closure force.',
        '<b>Step response</b>: the valve is moved in set steps and the actual travel recorded – checks calibration and positioner tuning.',
        '<b>Partial stroke test</b>: moves the valve over part of its travel and back, to prove it is free without shutting it.',
        'These tests are offered as optional diagnostic levels on some makes – check what your positioner supports.']) + NOTE
    ],
    ['stiction', '🧲', 'Stiction, dead band & hysteresis', () =>
      '<p><b>Stiction</b> (static friction) is present when the friction to start the valve moving is greater than the friction while it moves. The valve sticks, then jumps.</p>' +
      FIG3() +
      TB(['Term', 'Meaning'], [
        ['Dead band', 'The change in signal, after a change of direction, that produces no movement'],
        ['Stick band', 'The extra signal needed to break the static friction'],
        ['Slip jump', 'The sudden movement when the valve breaks free'],
        ['Hysteresis', 'Different positions for the same signal going up and going down']]) +
      L([
        'Researchers note that these terms are often mixed up; the ANSI/ISA-S51.1 standard defines them.',
        'A sticking valve in a loop with integral action gives a steady cycle: the output winds on, the valve jumps past, the output winds back. One sign is a square-ish valve position against a triangular controller output.',
        'Test: put the loop in manual and make small output steps (about 0.5 %) – at least two in each direction – and watch the valve position. A healthy valve follows every step; a sticking one does nothing, then jumps.',
        'Friction in the stem gland packing is a common source; the positioner can hide some of it, but not a valve that sticks and jumps.']) + NOTE
    ],
    ['trouble', '🛠️', 'Troubleshooting', () =>
      TB(['Symptom', 'Possible causes', 'Checks'], [
        ['Loop cycles, valve moves in jumps', 'Stiction – friction in the valve, often the gland packing', 'Small steps in manual; valve signature; inspect the packing'],
        ['Valve does not follow the signal at all', 'No supply air, failed I/P stage, broken feedback linkage, positioner in manual or failsafe mode', 'Supply pressure gauge, positioner display and alarms, linkage, mA at the terminals'],
        ['Valve goes the wrong way', 'Wrong valve action or positioner setting after replacement', 'Check controller action, air-to-open/close and the positioner direction setting together'],
        ['Valve does not close fully', 'Calibration end-point wrong, or something in the valve stopping the plug', 'Stroke check at 0 %; re-run set-up; inspect the valve'],
        ['Valve position drifts or hunts with steady signal', 'Water or oil in the instrument air, positioner tuning, air leak at the actuator', 'Drain the filter-regulator, check air quality, listen for leaks, auto-tune the positioner'],
        ['Position feedback wrong after work on the valve', 'Lever or stroke setting changed, linkage moved', 'Check the mechanical set-up and re-run initialisation']]) +
      L(['Check the valve before retuning the controller – loop faults that look like tuning problems are very often valve problems.']) + NOTE
    ],
    ['marine', '⚓', 'Marine examples', () =>
      L([
        '<b>Main engine jacket water</b>: MAN’s project guide uses a three-way regulating valve that sends part of the water through the cooler and the rest past it, with an electric or pneumatic actuator.',
        '<b>Fuel viscosity / fuel heater</b>: the viscosity controller moves the steam control valve of the fuel heater – see ' + A('pidcontrol.html', 'PID &amp; Closed-Loop Control') + '.',
        '<b>Boiler feed water</b>: the feed water control valve is the final element of the three-element level loop – see ' + A('pidcontrol.html', 'PID &amp; Closed-Loop Control') + ' and ' + A('boiler.html', 'Boiler &amp; Burner Management') + '.',
        'For each control valve on board, find in the documents: valve action and fail position, Kvs, positioner make and model, signal range (and split range if any), and where the as-left calibration is recorded.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'The parts of a control valve: body and trim, actuator, positioner, I/P stage, feedback.',
        'Linear, equal-percentage and quick-opening characteristics, and why the installed characteristic differs.',
        'Kv and Cv, and Cv ≈ 1.156 × Kv.',
        'Air-to-open fails closed, air-to-close fails open – and how controller action, valve action and positioner direction fit together.',
        'Why a positioner is needed, and what HART and smart diagnostics give.',
        'How to do a stroke check and an automatic set-up safely.',
        'How to recognise stiction and dead band, and to check the valve before retuning the loop.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>Textbooks, maker documents and articles used to check the facts on this page. Links open in a new tab; pages can move or change.</p>' + sourceList(SRC)
    ]
  ];
  ETO.page({
    title: 'Control Valves & Positioners (Guide)', icon: '🎛️', accent: '#0f766e',
    subtitle: 'Modulating control valves on board: valve bodies, flow characteristics and Kv / Cv, air-to-open and air-to-close, I/P converters and positioners, calibration and stroke tests, stiction and dead band, troubleshooting and marine examples.',
    refs: ['ISA', 'Fisher / Emerson', 'Siemens SIPART PS2'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
