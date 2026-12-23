(function () {
  const { heading: H, stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const NOTE = '<p>General guidance on controllable pitch propeller (CPP) control for the ETO. The bridge-control rules are quoted from the UK text of the SOLAS II-1 machinery-control rules (SI 1998/2514 reg. 72); the operating principles from the Everllence (MAN) propulsion guide. Points marked “common practice” or “typical” are general practice, not quoted rules; numbers marked “example” are made up to show the method. The maker’s manual, class rules and your vessel’s drawings always govern.</p>';
  const SRC = [
    ['UK – Merchant Shipping (Passenger Ship Construction: Ships of Classes I, II and II(A)) Regulations 1998 (SI 1998/2514), reg. 72 Machinery controls – bridge control of speed, direction of thrust and pitch (2)(a), single control device and overload prevention (2)(b), indication in the machinery control room (2)(c), bridge emergency stop (2)(d), one location at a time and thrust on transfer (2)(e), local control (2)(f), failure alarm (2)(g), bridge indication of propeller speed and pitch position (2)(h) – UK text of the SOLAS II-1 rules', 'https://www.legislation.gov.uk/uksi/1998/2514/regulation/72'],
    ['Everllence (formerly MAN Energy Solutions) – Basic principles of ship propulsion: CP-propeller hub and pitch mechanism, astern without reversing the engine, hub/diameter ratio and efficiency (p. 20); direction of rotation (ch. 2); three CPP operating options – constant engine speed, fixed combinator curve, pitch and speed controlled individually – and constant speed for a shaft generator / PTO (ch. 3, p. 44)', 'https://www.everllence.com/docs/default-source/marine-documents/propeller-after-ship/basic-principles-of-ship-propulsion.pdf'],
    ['Everllence – CPPs for efficient vessel propelling (Alpha CP propellers: varying operating modes from manoeuvring and bollard pull to part load and full speed)', 'https://www.everllence.com/marine/products/propeller-aft-ship/cpp'],
    ['Everllence – Alpha CP propellers for 175D (package with the Alphatronic 3000 control system, 2025 leaflet)', 'https://www.everllence.com/docs/default-source/marine-documents/propeller-after-ship/4_evr_alpha_cpp_175d_2506_preview.pdf'],
    ['MAN Alpha CP propeller Mk 3 brochure – oil distribution box types, emergency operation and a valve box that keeps the pitch fixed if the hydraulic oil supply is interrupted, servo motor in the hub, contactless inductive feedback transmitter (third-party copy, checked by search only)', 'https://pdf.nauticexpo.com/pdf/man-energy-solutions-marine/man-alpha-cp-propellers-mk-3/21500-96683.html'],
    ['ABS – Rules for propellers (vendor rule book): CPP systems designed with redundancy to manoeuvre and keep minimum speed under any single failure; emergency provisions to safeguard propulsion and manoeuvring (checked by search only – the site is not reachable from here)', 'https://ww2.eagle.org/content/dam/eagle/rules-and-resources/vendor-rule-books/Propellers.pdf']];
  const DL = pts => `<polyline class="ar dash" points="${pts}" marker-end="url(#ah)"/>`;
  const DT = pts => `<polyline class="ar dash" points="${pts}"/>`;

  // ---------- Figure 1: CPP control system layout (tap) ----------
  const FIG1 = () => { const D = ETO.D;
    let s = '';
    s += D.box(20, 30, 150, 56, 'Bridge lever', 'one per propeller', 'bl');
    s += DL('170,58 248,58') + D.t(209, 50, 'order', 'lb');
    s += D.box(250, 30, 200, 70, 'Propulsion control', 'pitch & speed controller', 'pc', '', 'alt');
    s += D.box(690, 30, 150, 56, 'Pitch indicators', 'bridge · ECR', 'pi');
    // feedback
    s += DT('650,260 650,58') + DL('650,58 452,58') + DL('650,58 688,58') + D.dot(650, 58) + D.t(660, 160, 'pitch feedback', 'lb', 'start');
    // engine load signal
    s += DL('95,260 95,130 300,130 300,102') + D.t(105, 124, 'engine speed / load', 'lb', 'start');
    // pitch order to HPU
    s += DL('350,100 350,158') + D.t(360, 140, 'pitch order', 'lb', 'start');
    s += D.box(250, 160, 200, 60, 'Hydraulic power unit', 'pumps · control valve', 'hp');
    s += D.w('450,190 605,190 605,260', 'oil') + D.t(527, 182, 'servo oil', 'lb');
    // shaft line
    s += D.box(20, 262, 150, 56, 'Main engine', 'or gearbox', 'me');
    s += `<line class="bus" x1="170" y1="290" x2="530" y2="290"/><line class="bus" x1="680" y1="290" x2="690" y2="290"/>` + D.t(350, 282, 'propeller shaft', 'lb');
    s += D.box(530, 262, 150, 56, 'OD box', 'oil into the shaft', 'od', 'oil');
    s += D.box(690, 262, 150, 56, 'Hub servo', 'turns the blades', 'hb', 'oil');
    return ETO.fig({ id: 'cpl', title: 'CPP control – order, hydraulics and feedback (simplified, tap a part)', w: 860, h: 330, minw: 640, svg: s,
      keys: {
        bl: ['Bridge lever', 'Reg. 72(2)(b): remote control from the bridge by a single control device for each independent propeller. The lever sets thrust; the control system decides pitch and speed.'],
        pc: ['Propulsion control system', 'Turns the lever order into a pitch order (and an engine speed order), following the combinator settings and limiting load (reg. 72(2)(b): means of preventing overload). Maker example: Everllence Alphatronic.'],
        pi: ['Pitch indicators', 'Reg. 72(2)(h)(ii): the bridge shows propeller speed and pitch position for a CPP. Movements ordered from the bridge are also shown in the machinery control room (reg. 72(2)(c)).'],
        me: ['Main engine or gearbox', 'Drives the shaft in one direction only – astern is by pitch, not by reversing the engine (Everllence). Its speed and load go to the controller for load control.'],
        hp: ['Hydraulic power unit', 'Pumps (usually duty and standby – typical) supply servo oil; a control valve moves oil to ahead or astern side as the controller orders.'],
        od: ['Oil distribution (OD) box', 'Feeds servo oil into the rotating shaft and carries the pitch feedback. It can sit on the shaft or the gearbox (maker-dependent). MAN brochures describe a valve box that keeps the pitch fixed if the oil supply is lost (search only).'],
        hb: ['Hub servo and blades', 'A hydraulic piston in the hub turns all blades together. The larger hub makes a CPP 1–2 % less efficient than a fixed-pitch propeller (Everllence).'] } });
  };

  // ---------- Figure 2: load control (stepper) ----------
  const FIG2 = () => { const D = ETO.D;
    const X = [20, 240, 460, 680], W = 160, Y = 70, Hh = 70;
    const V = (v, i, a, b, k, c = '') => `<g data-v="${v}">` + D.box(X[i], Y, W, Hh, a, b, k, '', c) + '</g>';
    let s = '';
    [0, 1, 2].forEach(i => { s += D.pa(`${X[i] + W},${Y + 35} ${X[i + 1] - 2},${Y + 35}`); });
    s += V('a', 0, 'Lever', '50 % ahead', 'lv') + V('b c d', 0, 'Lever', 'full ahead', 'lv', 'alt');
    s += V('a', 1, 'Controller', 'steady', 'ct') + V('b', 1, 'Controller', 'raising pitch', 'ct', 'alt') + V('c', 1, 'Controller', 'holding pitch back', 'ct', 'red') + V('d', 1, 'Controller', 'pitch follows order', 'ct', 'grn');
    s += V('a', 2, 'Pitch', '50 %', 'pt') + V('b', 2, 'Pitch', 'rising – 70 %', 'pt', 'alt') + V('c', 2, 'Pitch', 'held at 80 %', 'pt', 'red') + V('d', 2, 'Pitch', '100 % – at order', 'pt', 'grn');
    s += V('a', 3, 'Engine load', '60 %', 'ld') + V('b', 3, 'Engine load', '85 %', 'ld', 'alt') + V('c', 3, 'Engine load', 'at the limit', 'ld', 'red') + V('d', 3, 'Engine load', '95 % – below limit', 'ld', 'grn');
    s += `<g data-v="c">${DL(`${X[3] + W / 2},${Y + Hh} ${X[3] + W / 2},178 ${X[1] + W / 2},178 ${X[1] + W / 2},${Y + Hh + 2}`)}${D.t((X[1] + X[3]) / 2 + W / 2, 172, 'load signal – limit reached', 'lb')}</g>`;
    return ETO.fig({ id: 'cld', title: 'Load control – lever pushed to full ahead (example values)', w: 860, h: 200, minw: 640, svg: s,
      steps: [
        { t: 'Steady', d: 'Example: the lever is at 50 % ahead, pitch 50 %, engine load 60 %. The controller holds the pitch that the combinator settings give for this lever position.', show: ['a'] },
        { t: 'Lever to full ahead', d: 'The officer moves the lever to full ahead. The controller raises pitch at its set rate; engine load rises with it.', show: ['b'] },
        { t: 'Load limit reached', d: 'The ship is still slow, so each degree of pitch loads the engine heavily. Load reaches the limit and the controller stops raising pitch – the overload prevention reg. 72(2)(b) asks for. The bridge may see a load-limit indication (maker-dependent).', show: ['c'] },
        { t: 'Ship speeds up', d: 'As the ship gathers speed the propeller needs less torque for the same pitch, load falls below the limit and the controller lets pitch reach the order. All values are examples – the limits are set by the engine and propeller makers.', show: ['d'] }],
      keys: {
        lv: ['Lever order', 'The thrust the bridge asks for – one control device per propeller (reg. 72(2)(b)).'],
        ct: ['Controller', 'Compares the order with the pitch feedback and the engine load, and moves pitch only as far as the engine can take.'],
        pt: ['Pitch', 'Pitch feedback from the OD box; shown on the bridge (reg. 72(2)(h)(ii)).'],
        ld: ['Engine load', 'Engine speed and fuel index (or load signal) from the governor – the limit stops the engine being overloaded.'] } });
  };

  const S = [
    ['overview', '🌀', 'Overview – fixed pitch vs CPP', () =>
      `<p>🧊 See one in 3D, cut open and running: ${A('cpp3d.html', 'CPP 3D Model')}.</p>` +
      '<p>A controllable pitch propeller turns its blades in the hub to change thrust and direction while the shaft keeps turning the same way. The engine never reverses: going astern is done by pitch.</p>' +
      TB(['', 'Fixed-pitch propeller (FPP)', 'Controllable pitch propeller (CPP)'], [
        ['Thrust set by', 'Engine speed', 'Pitch (and speed, by the control mode)'],
        ['Astern', 'Stop and reverse the engine', 'Turn the blades – engine keeps running ahead (Everllence)'],
        ['Hub', 'Small (hub/diameter 0.15–0.20)', 'Larger, holds the hydraulic pitch mechanism (0.22–0.30) – efficiency typically 1–2 % lower (Everllence)'],
        ['Shaft generator', 'Speed varies – needs a frequency converter', 'Constant engine speed possible – easy synchronous shaft generator (Everllence)'],
        ['Typical ships (common practice)', 'Large container ships, tankers, bulk carriers', 'Offshore, ferries, tugs, ships with shaft generators or frequent manoeuvring']]) +
      L(['Related: ' + A('meremote.html', 'Main Engine Remote Control') + ', ' + A('shaftgen.html', 'Shaft Generators') + ', ' + A('steering.html', 'Steering Gear') + ', ' + A('thrusterguide.html', 'Thruster Systems – Overview') + '.']) + NOTE
    ],
    ['hydraulic', '🛢️', 'Hydraulic system', () =>
      FIG1() +
      TB(['Part', 'What it does'], [
        ['Hydraulic power unit (HPU)', 'Tank, pumps (usually duty and standby – typical), filters, cooler and the control valve that sends servo oil to the ahead or astern side'],
        ['Oil distribution (OD) box', 'Passes servo oil from the fixed piping into the rotating shaft; on the shaft or the gearbox depending on the plant (MAN brochure, search only)'],
        ['Shaft oil pipes', 'Concentric pipes inside the hollow shaft to the hub'],
        ['Hub servo', 'Hydraulic piston in the hub that turns all blades together (MAN brochure, search only)'],
        ['Valve box / pitch lock', 'Keeps the pitch fixed if the oil supply is lost (MAN brochure, search only – check your system)'],
        ['Pitch feedback', 'Transmitter at the OD box measuring the actual pitch – often contactless inductive (MAN brochure, search only)']]) + NOTE
    ],
    ['control', '🎛️', 'Pitch control & feedback', () =>
      L([
        'The lever sets an order; the controller compares order with feedback and drives the control valve until they match (closed loop – see ' + A('pidcontrol.html', 'PID & Closed-Loop Control') + ').',
        'A pitch deviation alarm warns when actual pitch does not follow the order within a set time (typical).',
        'Feedback signals are usually 4–20 mA or similar analogue signals to the controller and the indicators (typical – check the drawings) – see ' + A('signals.html', 'Signals & Loops') + '.',
        'Reg. 72(2)(h)(ii): the bridge shows propeller speed and pitch position. Reg. 72(2)(c): bridge orders are shown in the machinery control room.']) +
      H('Zero pitch and the shaft') + L([
        'At zero pitch the shaft turns but gives (almost) no thrust – the engine can idle or drive a shaft generator at sea or alongside (common practice).',
        'Many plants will only start or clutch in the engine with the pitch at zero (interlock – typical).']) + NOTE
    ],
    ['combinator', '📈', 'Combinator & load control', () =>
      FIG2() +
      H('Three ways to run a CPP (Everllence)') + TB(['Mode', 'How it works', 'Notes'], [
        ['Constant engine speed', 'Speed fixed; thrust set by pitch only', 'Lets a synchronous shaft generator run without a frequency converter; low efficiency at low pitch'],
        ['Fixed combinator curve', 'A fixed set of pitch and speed values for each lever position', 'Designed for cavitation, the ship’s operating profile and engine limits; heavy running in bad weather must be allowed for'],
        ['Pitch and speed controlled individually', 'Controller chooses pitch and speed, typically starting from a combinator curve', 'Works like a variable gearbox between engine and propeller; quick acceleration through the barred speed range']]) +
      H('Load control') + L([
        'Reg. 72(2)(b): where necessary each bridge control device has means of preventing overload of the propulsion machinery.',
        'The controller limits pitch (or its rate of change) using engine speed and fuel index or load (typical – maker-dependent).',
        'With a shaft generator on line, the generator load is part of the engine load – see ' + A('shaftgen.html', 'Shaft Generators') + '.']) + NOTE
    ],
    ['stations', '🧭', 'Control stations & transfer', () =>
      TB(['Rule (reg. 72(2))', 'What it means for the CPP'], [
        ['(a) full control from the bridge', 'Speed, direction of thrust and pitch controllable from the bridge in any condition, including manoeuvring'],
        ['(e) one location at a time', 'Bridge, bridge wings, ECR and local: only one station is in command; transfer is by a request and accept routine (typical)'],
        ['(e) thrust on transfer', 'Propeller thrust must not change significantly when control is transferred – lever positions are matched or followed (typical)'],
        ['(d) emergency stop', 'An emergency stopping device for the main propulsion machinery on the bridge'],
        ['(f) local control', 'Means to control the propulsion machinery locally if remote control fails'],
        ['(g) failure alarm', 'On remote control failure an alarm is given and the pre-set speed and direction of thrust are kept until local control is in operation']]) + NOTE
    ],
    ['backup', '🆘', 'Back-up & emergency control', () =>
      TB(['Level (typical – maker-dependent)', 'How it works', 'When'], [
        ['Back-up control', 'Separate push-buttons or lever on the bridge or ECR drive the control valve directly, without the main controller', 'Main controller fault'],
        ['Local control at the HPU', 'Manual operation of the control valve at the hydraulic unit, with orders from the bridge by telephone or telegraph', 'Remote control lost – reg. 72(2)(f)'],
        ['Pitch fixed / locked ahead', 'Valve box holds the pitch if oil is lost; some systems allow the blades to be set and locked ahead mechanically so the ship can get home', 'Hydraulic failure (MAN brochure, search only)']]) +
      L(['Class asks CPP systems to keep manoeuvring and a minimum speed after a single failure and to have emergency provisions (ABS propeller rules, search only) – check your own class rules.',
        'Practise the change-over to back-up and local control during drills, with the engineers (common practice).']) + NOTE
    ],
    ['shaftgen', '⚡', 'Shaft generator mode', () =>
      L([
        'Constant engine speed lets a synchronous shaft generator (PTO) give the right frequency without a frequency converter (Everllence).',
        'In shaft generator mode thrust is changed by pitch only; the bridge controls pitch while engine speed is held.',
        'Sudden pitch changes load the engine and the shaft generator together; load control and the PMS must agree – see ' + A('pmsguide.html', 'Power Management System') + '.',
        'Details of PTO and PTI systems are in ' + A('shaftgen.html', 'Shaft Generators') + '.']) + NOTE
    ],
    ['alarms', '🚨', 'Alarms & safety', () =>
      TB(['Alarm (typical – check your system)', 'Why'], [
        ['Servo oil low pressure / pump failure', 'Pitch cannot be moved; standby pump should start'],
        ['Oil tank low level, high temperature, filter differential pressure', 'Loss of oil or dirty oil damages the valves and the hub'],
        ['Pitch deviation', 'Actual pitch does not follow the order'],
        ['Feedback failure (signal out of range)', 'Controller does not know the actual pitch – it may freeze the pitch'],
        ['Control system failure', 'Reg. 72(2)(g): alarm, and pre-set speed and direction of thrust kept until local control'],
        ['Load limit active', 'Lever order not reached because the engine is at its limit']]) +
      L(['Alarms go to the IAS and the bridge – see ' + A('iasplc.html', 'IAS, PLC & Alarms') + '.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'The control modes on your ship (constant speed, combinator, individual) and when each is used.',
        'Where the back-up and local controls are, and how to change over – with the engineers.',
        'The feedback path from the OD box to the controller and indicators, and its signal type.',
        'How the load limit works and which signals it uses from the governor.',
        'The interlocks: zero pitch for start or clutch-in, shaft generator on line, control station transfer.',
        'How to read the controller’s alarm and event log after a fault – save it first, see ' + A('faultrca.html', 'Fault Investigation & Root Cause') + '.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & calibration', () =>
      TB(['Task (common practice – follow the maker’s manual and your PMS)', 'Look for'], [
        ['Compare pitch indicators with the mechanical scale at the OD box', 'Bridge, ECR and local show the same pitch, zero is zero'],
        ['Full-travel test alongside (with permission)', 'Full ahead to full astern in the expected time, no hunting'],
        ['Standby pump change-over test', 'Standby starts on low pressure, alarm given'],
        ['Back-up and local control test', 'Pitch can be moved from each back-up station'],
        ['Oil samples and filter changes', 'Water and particles within the maker’s limits'],
        ['Drydock: blade pitch and feedback check', 'Actual blade angle matches the feedback after hub work; recalibrate if not']]) +
      L(['Write down the calibration values before and after – see ' + A('calibration.html', 'Calibration &amp; Loop Check') + '.']) + NOTE
    ],
    ['trouble', '🧰', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely cause (typical)', 'What to check'], [
        ['Pitch does not move', 'No servo oil pressure, control valve coil or driver fault, controller fault', 'Pump running and pressure; valve coil voltage and current; try back-up control'],
        ['Pitch hunts or overshoots', 'Feedback noisy or loose, controller tuning, air in oil', 'Feedback signal stable? Linkage tight? Oil condition'],
        ['Indicators disagree', 'Calibration drift, signal fault on one indicator loop', 'Compare with the OD box scale; check the loop current'],
        ['Lever order not reached', 'Load limit active, wrong mode', 'Engine load and limit indication'],
        ['Pitch drifts with lever still', 'Internal leakage in valve or hub, feedback fault', 'Pressure test as the maker describes'],
        ['Control station will not transfer', 'Accept not given, lever positions not matched', 'Follow the transfer routine; check the station signals']]) +
      L(['Use half-split along the loop – see ' + A('troubleshoot.html', 'Troubleshooting Assistant') + ' and ' + A('faultrca.html', 'Fault Investigation & Root Cause') + '.']) + NOTE
    ],
    ['know', '🧠', 'Key points', () =>
      L([
        'A CPP gives thrust and astern by pitch – the engine never reverses.',
        'Three control modes: constant speed, fixed combinator, pitch and speed individually.',
        'The bridge controls and shows speed and pitch (reg. 72(2)(a), (h)).',
        'Load control prevents overload (reg. 72(2)(b)).',
        'On control failure: alarm, pre-set speed and thrust kept, local control available (reg. 72(2)(f), (g)).',
        'Keep the indicators matched to the OD box scale and test back-up control.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>Documents used to check the facts on this page. The UK regulation and the Everllence documents were read for this page; the MAN brochure copy and the ABS rules could not be opened from here and were checked by search only (marked). Links open in a new tab; pages can move or change.</p>' + sourceList(SRC)
    ]
  ];
  ETO.page({
    title: 'Controllable Pitch Propeller – CPP (Guide)', icon: '🌀', accent: '#0e7490',
    subtitle: 'CPP control for the ETO: hydraulic system, pitch control and feedback, combinator and load control, control stations and transfer, back-up and emergency control, shaft generator mode, alarms, calibration and troubleshooting.',
    refs: ['SOLAS II-1 (UK reg. 72)', 'Everllence', 'Class rules', 'Maker manuals'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
