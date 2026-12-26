(function () {
  const { heading: H, stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const NOTE = '<p>General guidance only. The controller maker’s manual, the system maker’s settings sheet, the vessel’s drawings and class rules always govern. Change loop settings only with the chief engineer’s agreement and record the as-found and as-left values.</p>';
  // signal arrow that the step player can light up
  const AR = (pts, p) => `<polyline class="ar dash" data-p="${p}" points="${pts}" marker-end="url(#ah)"/>`;

  // ---------- Figure 1: closed-loop block diagram ----------
  const FIG1 = () => { const D = ETO.D;
    const s = D.t(40, 98, 'Setpoint (SP)', 'lb', 'start') + AR('40,110 132,110', 'sp') +
      D.hs('sum', `<circle class="sym" cx="150" cy="110" r="16"/>`) + D.t(142, 104, '+', 'bs') + D.t(140, 136, '−', 'lb') +
      AR('166,110 218,110', 'err') + D.t(192, 100, 'error', 'bs') +
      D.box(220, 84, 120, 52, 'Controller', 'PID', 'ctl', 'err') +
      AR('340,110 398,110', 'out') + D.t(369, 100, 'output', 'bs') +
      D.box(400, 84, 110, 52, 'Valve', 'final element', 'vlv', 'out') +
      AR('510,110 558,110', 'out') +
      D.box(560, 84, 120, 52, 'Process', 'tank, cooler, heater', 'prc', 'dist') +
      D.t(620, 28, 'disturbance (load change)', 'bs') + AR('620,36 620,82', 'dist') +
      AR('680,110 710,110 710,222 622,222', 'pv') +
      D.box(520, 200, 100, 44, 'Sensor', 'transmitter', 'sen', 'pv') +
      AR('520,222 150,222 150,128', 'pv') + D.t(330, 214, 'process variable (PV)', 'bs');
    return ETO.fig({ id: 'loop', title: 'Closed control loop – what happens after a disturbance', w: 740, h: 262, minw: 600, svg: s,
      steps: [
        { t: 'Steady state', d: 'PV equals the setpoint, the error is zero and the controller holds its output steady.', live: ['sp'] },
        { t: 'Disturbance', d: 'Something changes the process – more engine load, a colder sea, a different flow. The PV starts to move away from the setpoint.', live: ['dist'] },
        { t: 'Measure and compare', d: 'The sensor reports the new PV; the controller subtracts it from the setpoint to get the error.', live: ['pv', 'err'] },
        { t: 'Correct', d: 'The controller changes its output; the valve moves and changes the flow of water, steam or fuel into the process.', live: ['err', 'out'] },
        { t: 'Back to setpoint', d: 'The loop keeps measuring and correcting until PV is back at the setpoint. This continuous loop is what “closed loop” means.', live: ['sp', 'err', 'out', 'pv'] }],
      keys: {
        sum: ['Comparator', 'Error = setpoint − PV (some makers use PV − SP; the controller action setting takes care of the sign).'],
        ctl: ['Controller', 'A stand-alone controller, a PLC function block or a loop in the IAS. Works out the output from the error with P, I and D action.'],
        vlv: ['Final element', 'Usually a control valve; can also be a VFD, a heater or a damper.'],
        prc: ['Process', 'What is being controlled – a temperature, level, pressure, flow or viscosity.'],
        sen: ['Sensor / transmitter', 'Measures the PV, often as a 4–20 mA signal. A wrong measurement makes the whole loop wrong.'] } }); };

  // ---------- Figure 2: step responses (computed) ----------
  const sim = (Kp, Ti) => { const dt = 0.01, n = 2000, buf = [], pts = []; let x1 = 0, x2 = 0, I = 0; const d = 40;
    for (let k = 0; k <= n; k++) { const t = k * dt, sp = t >= 1 ? 20 : 0, e = sp - x2; if (Ti) I += e * dt / Ti;
      let u = Kp * (e + I); u = Math.max(-60, Math.min(60, u)); buf.push(u); const ud = k >= d ? buf[k - d] : 0;
      x1 += dt * (ud - x1) / 1.0; x2 += dt * (x1 - x2) / 1.5; if (k % 10 === 0) pts.push([t, 40 + x2]); } return pts; };
  const FIG2 = () => { const D = ETO.D, X = t => 80 + 30 * t, Y = v => (260 - 4.4 * (v - 30)).toFixed(1);
    const curve = (pts, p) => `<polyline class="w" data-p="${p}" points="${pts.map(([t, v]) => X(t).toFixed(1) + ',' + Y(v)).join(' ')}"/>`;
    let s = `<line x1="80" y1="30" x2="80" y2="260" stroke="var(--ink-2)"/><line x1="80" y1="260" x2="690" y2="260" stroke="var(--ink-2)"/>` +
      D.t(80, 20, 'PV %', 'bs', 'start') + D.t(690, 292, 'time', 'bs', 'end');
    [40, 50, 60, 70].forEach(v => { s += D.t(74, +Y(v) + 4, String(v), 'bs', 'end'); });
    s += D.hs('sp', `<polyline points="80,${Y(40)} ${X(1)},${Y(40)} ${X(1)},${Y(60)} 680,${Y(60)}" fill="none" stroke="var(--ink-2)" stroke-dasharray="6 4"/>`) + D.t(684, +Y(60) + 4, 'SP', 'lb', 'start');
    s += D.hs('cp', curve(sim(1.5, 0), 'cp')) + D.hs('cpi', curve(sim(1.2, 3), 'cpi')) + D.hs('chi', curve(sim(4.5, 3), 'chi'));
    s += `<path class="tl" d="M640 ${Y(52)}v${(Y(60) - Y(52)).toFixed(1)}"/>` + D.t(630, +Y(56) + 4, 'offset', 'bs', 'end');
    return ETO.fig({ id: 'resp', title: 'Response to a setpoint step from 40 % to 60 % (computed with a simple model, illustrative)', w: 720, h: 300, minw: 560, svg: s,
      steps: [
        { t: 'P only', d: 'Proportional action alone settles short of the setpoint: it needs an error to produce an output, so an offset remains (here PV settles at about 52 %). More gain makes the offset smaller but the loop less stable.', live: ['cp'] },
        { t: 'P + I', d: 'Integral action keeps moving the output as long as any error remains, so PV reaches the setpoint – the offset is gone.', live: ['cpi'] },
        { t: 'Gain too high', d: 'With too much gain the loop overshoots and swings around the setpoint (hunting) before it settles; a little more and it would oscillate for ever.', live: ['chi'] }],
      keys: {
        sp: ['Setpoint', 'Changed in one step from 40 % to 60 % at the start.'],
        cp: ['P only', 'Kp = 1.5, no integral. Model: two lags plus a short dead time – made up to show the shapes.'],
        cpi: ['P + I', 'Kp = 1.2 with integral action.'],
        chi: ['High gain', 'Kp = 4.5 with the same integral time – hunting.'] } }); };

  // ---------- Figure 3: boiler three-element level control ----------
  const FIG3 = () => { const D = ETO.D;
    const bub = (x, y, t, k) => D.hs(k, `<circle class="sym" cx="${x}" cy="${y}" r="16"/>` + D.t(x, y + 5, t, 'sy'));
    let s = D.hs('drum', `<rect class="sym" x="300" y="150" width="220" height="80" rx="30"/><rect x="304" y="192" width="212" height="34" rx="12" fill="color-mix(in srgb,var(--accent) 18%,transparent)"/>`) + D.t(410, 180, 'steam drum', 'bs') +
      D.w('480,150 480,80 644,80') + D.w('676,80 740,80') + D.t(740, 70, 'steam out', 'bs', 'end') + bub(660, 80, 'FT', 'ft1') +
      D.w('40,270 254,270') + D.w('286,270 340,270 340,230') + D.t(40, 292, 'feed water in', 'bs', 'start') + bub(270, 270, 'FT', 'ft2') +
      D.hs('vlv', `<path class="sym" d="M106 260 L134 280 L134 260 L106 280 Z"/><line class="w" x1="120" y1="270" x2="120" y2="250"/><path class="sym" d="M106 250 a14 14 0 0 1 28 0 Z"/>`) +
      D.w('520,190 544,190') + bub(560, 190, 'LT', 'lt') +
      D.box(530, 100, 64, 30, 'LC', '', 'lc', 'lv') + AR('560,174 560,132', 'lv') +
      D.hs('sum', `<circle class="sym" cx="420" cy="115" r="14"/>`) + D.t(420, 120, 'Σ', 'sy') +
      AR('530,115 436,115', 'lv') + AR('660,64 660,40 420,40 420,99', 'ff') + D.t(540, 34, 'steam flow (feed-forward)', 'bs') +
      D.box(250, 100, 64, 30, 'FC', '', 'fc', 'fb') + AR('404,115 316,115', 'ff') +
      AR('270,254 270,132', 'fb') + AR('250,115 120,115 120,234', 'fc') + D.t(186, 106, 'valve signal', 'bs');
    return ETO.fig({ id: 'boil', title: 'Three-element drum level control (simplified)', w: 760, h: 304, minw: 600, svg: s,
      steps: [
        { t: 'Steady load', d: 'Steam out equals feed water in; the level is at its setpoint.', live: [] },
        { t: 'Steam demand rises', d: 'Drum pressure falls and the bubbles in the water grow – the level swells up for a moment although the boiler is losing water. A level-only controller would wrongly cut the feed.', live: ['ff'] },
        { t: 'Feed-forward', d: 'The steam-flow signal raises the feed demand straight away, before the level reacts. The summing block adds it to the level controller output.', live: ['ff', 'fc'] },
        { t: 'Feed-flow loop', d: 'The flow controller compares the measured feed flow with the demand and moves the feed valve until they match (cascade).', live: ['fb', 'fc'] },
        { t: 'Level trims slowly', d: 'The level controller makes the slow correction that keeps the level at its setpoint and covers meter errors and blowdown.', live: ['lv', 'fc'] }],
      keys: {
        drum: ['Steam drum', 'The level to be held – see the Boilers guide for the level alarms and trips.'],
        ft1: ['Steam flow transmitter', 'Element 1: the load signal used as feed-forward.'],
        ft2: ['Feed water flow transmitter', 'Element 2: measured feed flow for the inner (flow) loop.'],
        lt: ['Drum level transmitter', 'Element 3: the level itself, corrected slowly by the level controller.'],
        lc: ['Level controller (LC)', 'Outer loop – tuned slowly, it only trims.'],
        sum: ['Summing block', 'Feed demand = steam flow + level correction.'],
        fc: ['Flow controller (FC)', 'Inner loop – matches the feed flow to the demand.'],
        vlv: ['Feed water control valve', 'Driven by the flow controller.'] } }); };

  const SRC = [
    ['ISA / Automation.com – Fundamentals of PID control', 'https://www.automation.com/article/fundamentals-pid-control'],
    ['Yokogawa – PID control tutorial', 'https://www.yokogawa.com/ca/library/resources/application-notes/pid-control-tutorial'],
    ['Rockwell Automation – Using PID instructions (independent and dependent forms)', 'https://www.rockwellautomation.com/en-nz/docs/factorytalk-design-studio/current/contents-ditamap/instructions/instruction-set/special-instructions/using-pid-instructions.html'],
    ['Control Global – Controllers: direct vs reverse-acting control', 'https://www.controlglobal.com/articles/2014/controllers-direct-vs-reverse-acting-control'],
    ['Wikipedia – Ziegler–Nichols method', 'https://en.wikipedia.org/wiki/Ziegler%E2%80%93Nichols_method'],
    ['Wikipedia – Integral windup', 'https://en.wikipedia.org/wiki/Integral_windup'],
    ['Southern Illinois University – On-off control lecture notes (ET 438b, Lesson 4)', 'https://www.engr.siu.edu/staff/spezia/NewWeb438B/Lecture%20Notes/Lesson%204_et438b.pdf'],
    ['MIT OpenCourseWare 10.450 – Cascade and feedforward control (lecture notes)', 'https://ocw.mit.edu/courses/10-450-process-dynamics-operations-and-control-spring-2006/3687206ba1051533fb5d29a63df08899_8_cascade_and_ff.pdf'],
    ['SINTEF / NTNU – Systematic design of split-range controllers', 'https://www.sintef.no/globalassets/project/higheff/deliverables-2019/d1.2_2019.01-systematic-design-of-split-range-controllers.pdf'],
    ['Power Plant Systems and Controls (eCampus Ontario) – Part 2: Instrumentation and control (three-element drum level, shrink and swell)', 'https://ecampusontario.pressbooks.pub/powerplantsystemsandcontrols/chapter/part-2/'],
    ['MAN Energy Solutions (Everllence) – Two-stroke project guide, jacket water cooling components (85 °C outlet, three-way valve)', 'https://man-es.com/applications/projectguides/2stroke/content/199151330.pdf'],
    ['MAN – Fuel oil change-over procedure (viscosity controller set point)', 'https://maredu.hcg.gr/modules/document/file.php/MAK330/CHANGE%20OVER%20OF%20FUELS/11-MDT%205212208-3%200%20Fuel%20Oil%20Change-over%20Procedure.pdf'],
    ['Omron – E5 temperature controller manual: using ON/OFF control (ManualsLib copy)', 'https://www.manualslib.com/manual/346686/Omron-E5.html?page=52'],
    ['Wikipedia – Fuel viscosity control', 'https://en.wikipedia.org/wiki/Fuel_viscosity_control']];

  const S = [
    ['overview', '🔁', 'Overview', () =>
      '<p>A <b>closed-loop controller</b> keeps a process value – a temperature, level, pressure, flow or viscosity – at its <b>setpoint</b> by measuring it all the time and moving a valve, heater or drive to correct it. Cooling water temperatures, boiler levels, fuel viscosity, tank levels and many more loops on board work this way, in stand-alone controllers, PLCs or the IAS.</p>' +
      FIG1() +
      TB(['Term', 'Meaning'], [
        ['Setpoint (SP)', 'The value you want'],
        ['Process variable (PV)', 'The measured value'],
        ['Error', 'SP − PV (the sign convention varies between makers)'],
        ['Output (OP, MV)', 'The controller’s signal to the valve or drive, usually 0–100 % or 4–20 mA'],
        ['Open loop', 'Output set by hand or by a fixed rule, without checking the result'],
        ['Manual / auto', 'In manual the operator sets the output; in auto the controller does']]) +
      L([
        '<b>Direct and reverse action</b>: a direct-acting controller raises its output when PV rises (typical for cooling – more cooling as it gets warmer); a reverse-acting one lowers it (typical for heating). The valve’s fail-safe position is a separate choice. A loop set with the wrong action runs away to one end.',
        `🎛️ Try it yourself on a 3D cooling plant: ${A('pidsim.html', 'PID Tuning Simulator')}.`,
        `Related: ${A('iasplc.html', 'IAS, PLC &amp; Alarms')}, ${A('levelflow.html', 'Level &amp; Flow Measurement')}, ${A('valves.html', 'Remote Control Valve Systems')}, ${A('signals.html', 'Signals &amp; Loops')} and ${A('process.html', 'Process Measurement')}.`]) + NOTE
    ],
    ['onoff', '🔛', 'On / off control & hysteresis', () =>
      '<p>The simplest controller switches the output fully on or fully off – a thermostat, a pressure switch on a compressor, a level switch on a bilge or sewage pump. The PV then cycles between two values.</p>' +
      L([
        'A gap (hysteresis or differential) between the switch-on and switch-off points stops the output switching on and off rapidly. A wider gap means fewer starts but a bigger swing in PV. One course text gives about 0.5–2 % of full range as a typical gap.',
        'Too narrow a gap causes frequent starts – hard on motors, contactors and compressors.',
        'Electronic temperature controllers (Omron E5 series, for example) can work either as on/off or as PID; the setting is in the controller menu.',
        'Pump start/stop on two level switches (high and low) is on/off control with a large, deliberate gap.']) + NOTE
    ],
    ['pid', '🎚️', 'P, I and D explained', () =>
      TB(['Action', 'What it does', 'Setting'], [
        ['P – proportional', 'Output proportional to the error. Alone it leaves an <b>offset</b>: it needs an error to produce an output', 'Gain Kp, or proportional band PB = 100 ÷ Kp (%). Small PB = high gain'],
        ['I – integral (reset)', 'Keeps changing the output as long as any error remains, so it removes the offset', 'Integral (reset) time Ti in minutes or seconds per repeat – or reset rate in repeats per minute. Shorter Ti = stronger integral'],
        ['D – derivative (rate)', 'Acts on how fast the error changes – does nothing while the error is constant. Damps overshoot on slow loops, but amplifies noise', 'Derivative time Td. One maker’s rule of thumb is Td ≈ ¼ of Ti (Yokogawa); many loops run without D']]) +
      FIG2() +
      L([
        'Makers use different forms of the PID equation (independent or dependent gains) and different units. Values from one controller cannot be copied into another without converting them.',
        'Derived example: PB = 50 % means Kp = 2 – a 10 % error gives a 20 % change in output from the P part.']) + NOTE
    ],
    ['tuning', '🔧', 'Tuning & loop faults', () =>
      H('Tuning basics') + L([
        'Change one setting at a time, in small steps, and watch the response to a small setpoint change or load change. Record the as-found settings first.',
        '<b>Ziegler–Nichols closed-loop method</b>: with I and D off, raise the gain until the loop oscillates steadily – that is the ultimate gain Ku, with period Pu. Then for PID: Kp = 0.6 Ku, Ti = Pu ÷ 2, Td = Pu ÷ 8. It gives aggressive settings with overshoot, so it is a starting point only – and pushing a running plant to oscillate needs care.',
        'Many controllers have an auto-tune function; check the result and keep the old values.']) +
      H('Typical loop faults') +
      TB(['Symptom', 'Likely cause', 'Check'], [
        ['PV swings around the setpoint (hunting)', 'Gain too high or integral too strong', 'Lower the gain or lengthen Ti; check the valve and sensor first'],
        ['PV slow to return after a change (sluggish)', 'Gain too low or integral too weak', 'Raise the gain or shorten Ti in small steps'],
        ['PV settles but not at the setpoint', 'No integral action (P only), or the output is at a limit', 'Check that I is set and the valve is not fully open or shut'],
        ['Large overshoot after a long upset or start-up', 'Integral windup – the integral kept growing while the valve was at its limit', 'Use the controller’s anti-windup / output limits; check why the valve saturated'],
        ['Output runs to 0 % or 100 % and stays', 'Wrong controller action (direct / reverse), failed sensor or valve', 'Check action setting, the PV signal and the valve stroke'],
        ['Output jumps about on a steady process', 'Derivative on a noisy signal, or a noisy sensor', 'Reduce or remove D; check the signal']]) +
      L(['Before retuning, make sure the loop itself is healthy: a sticking valve, a wrong transmitter range or a bad signal cannot be tuned away.']) + NOTE
    ],
    ['advanced', '🧩', 'Cascade, split-range & feed-forward', () =>
      TB(['Strategy', 'How it works', 'Marine example'], [
        ['Cascade', 'The outer (master) controller’s output becomes the setpoint of an inner (slave) controller. The inner loop is faster and deals with its own disturbances before they reach the outer loop', 'Boiler feed: level controller sets the feed-flow controller (below)'],
        ['Split-range', 'One controller output drives two (or more) final elements over different parts of its range – e.g. one valve over 0–50 % and the other over 50–100 %', 'Heating and cooling of the same medium; two valves in parallel for a wide flow range'],
        ['Feed-forward', 'A measured disturbance moves the output directly, before the PV changes. Used together with feedback, because not every disturbance can be measured', 'Steam flow in three-element boiler level control']]) +
      L([
        'When the output passes through a selector or a split-range block, the integral can still wind up – makers use external reset feedback to prevent it.',
        'In split-range control check where the ranges meet: a gap leaves both valves shut over part of the range, an overlap has both open.']) + NOTE
    ],
    ['marine', '⚓', 'Marine examples', () =>
      H('Jacket cooling water temperature') + L([
        'MAN’s two-stroke project guide keeps the main engine cooling water outlet at a fixed 85 °C, independent of engine load, with a three-way thermostatic regulating valve that sends part of the water through the cooler and the rest past it.',
        'The valve actuator can be electric or pneumatic; the sensor is in the outlet line. If the temperature hunts, check the valve and actuator before the controller settings.']) +
      H('Boiler drum level – three-element control') + FIG3() + L([
        '<b>Shrink and swell</b>: when steam demand rises, the drum pressure falls and bubbles in the water expand, so the level rises for a moment although water is being lost (swell). A falling demand does the opposite (shrink). A level-only controller reacts the wrong way.',
        'Three-element control uses the steam flow as feed-forward and a feed-flow inner loop, with the level controller only trimming. One textbook notes it is used above about 20–25 % load, with single-element (level only) control at low load.',
        'See ' + A('boiler.html', 'Boiler &amp; Burner Management') + ' for the boiler itself and its safety trips.']) +
      H('Fuel viscosity control') + L([
        'A viscometer measures the fuel viscosity, a PID controller compares it with the setpoint and moves the steam valve (or electric heater) of the fuel heater.',
        'An older MAN fuel specification gives 10–15 cSt after the heaters (about 12–18 cSt at the engine). A MAN change-over procedure raises the viscosity controller setpoint to 18 cSt during change-over and says the viscosity controller alone should control the heater steam valve. MAN sources give a minimum of 2 cSt at engine inlet and a maximum temperature change of 2 °C per minute. Use the figures for your own engine.',
        'See ' + A('fuelpurifier.html', 'Fuel Oil System &amp; Purifiers') + '.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'SP, PV, error and output; manual and auto; direct and reverse action.',
        'On/off control and why it needs a gap.',
        'What P, I and D do: P leaves an offset, I removes it, D reacts to the rate of change and to noise.',
        'PB = 100 ÷ gain, and that makers use different PID forms and units.',
        'How to recognise hunting, sluggish response, offset and windup – and to check the valve and sensor before retuning.',
        'Cascade, split-range and feed-forward, and the three-element boiler level loop.',
        'The main loops on board and where their settings are recorded.',
        'To record as-found and as-left settings and change one setting at a time.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>Textbooks, maker documents and course notes used to check the facts on this page. Links open in a new tab; pages can move or change.</p>' + sourceList(SRC)
    ]
  ];
  ETO.page({
    title: 'PID & Closed-Loop Control (Guide)', icon: '🔁', accent: '#0f766e',
    subtitle: 'Closed control loops on board: setpoint, PV and output, on/off control, P, I and D action, tuning and loop faults, cascade, split-range and feed-forward, and marine examples – jacket water temperature, three-element boiler level and fuel viscosity.',
    refs: ['Ziegler–Nichols', 'MAN project guide', 'ISA'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
