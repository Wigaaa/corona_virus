(function () {
  const { heading: H, stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const NOTE = '<p>General guidance only. The maker’s data for the actual relay or transformer, the vessel’s approved drawings, class rules and the standards named on this page always govern. Values called “common practice” must be confirmed for your installation.</p>';

  // ---------- Figure 1: control transformer ----------
  const fuseH = (x, y, k) => ETO.D.hs(k, `<rect class="hit" x="${x - 4}" y="${y - 12}" width="48" height="24"/><rect class="sym" x="${x}" y="${y - 7}" width="40" height="14" rx="2"/><line class="w" x1="${x}" y1="${y}" x2="${x + 40}" y2="${y}"/>`);
  const FIG1 = () => { const D = ETO.D;
    const svg = D.t(22, 75, 'L1', 'lb', 'end') + D.t(22, 135, 'L2', 'lb', 'end') + D.t(40, 40, 'main supply', 'bs', 'start') +
      D.w('28,70 90,70') + fuseH(90, 70, 'f1') + D.w('130,70 205,70 230,91') + D.t(110, 56, 'F1', 'lb') +
      D.w('28,130 90,130') + fuseH(90, 130, 'f2') + D.w('130,130 205,130 230,109') + D.t(110, 156, 'F2', 'lb') + D.t(110, 174, 'primary fuses', 'bs') +
      D.hs('t1', `<circle class="sym tr" cx="250" cy="100" r="22"/><circle class="sym tr" cx="280" cy="100" r="22"/>`) + D.t(265, 142, 'T1', 'lb') + D.t(265, 158, 'control transformer', 'bs') +
      D.w('300,91 325,70 360,70') + fuseH(360, 70, 'f3') + D.w('400,70 470,70') + D.t(380, 56, 'F3', 'lb') + D.t(380, 98, 'secondary fuse', 'bs') +
      D.w('300,109 325,130 470,130') + D.t(420, 40, 'control voltage', 'bs') +
      D.box(470, 44, 230, 112, 'Control circuit', 'coils · lamps · relays · timers', 'ctl');
    return ETO.fig({ id: 'ctx', title: 'Control supply from a control transformer (two-wire, simplified)', w: 720, h: 190, minw: 560, svg,
      keys: {
        f1: ['Primary fuse (F1, F2)', 'Protects the transformer and the wiring on the supply side. Size and type per the maker’s selection table for the transformer.'],
        f2: ['Primary fuse (F1, F2)', 'One in each supply line. A blown primary fuse kills the whole control circuit – all coils drop out and lamps go off.'],
        t1: ['Control transformer T1', 'Steps the main supply down to the control voltage and separates the control circuit from the main supply. Its VA rating must cover the coil pull-in (inrush) load, not only the holding load.'],
        f3: ['Secondary fuse (F3)', 'Protects the control wiring and devices. Check the drawing for how the other secondary line is treated (earthed or insulated).'],
        ctl: ['Control circuit', 'Push-buttons, contactor and relay coils, timers, indicator lamps and interlocks – all fed at the control voltage.'] } }); };

  // ---------- Figure 2: timing chart ----------
  const FIG2 = () => { const D = ETO.D, x0 = 160, t1 = 220, t2 = 520, T = 120, dy = 66;
    const wave = (y, pts, acc) => `<polyline class="w" ${acc ? 'style="stroke:var(--accent)"' : ''} points="${pts.map(([x, h]) => `${x},${h ? y - 22 : y}`).join(' ')}"/>`;
    const steps = (y, edges, acc) => { const pts = [[x0, 0]]; let h = 0; edges.forEach(x => { pts.push([x, h]); h = 1 - h; pts.push([x, h]); }); pts.push([700, h]); return wave(y, pts, acc); };
    const brace = (xa, xb, y, s) => `<path class="tl" d="M${xa} ${y}v-6M${xb} ${y}v-6M${xa} ${y - 3}H${xb}"/>` + D.t((xa + xb) / 2, y + 12, s, 'bs');
    const rows = [
      ['in', 'Control input', 'or supply', [t1, t2], null, false],
      ['on', 'On-delay', 'ON delay', [t1 + T, t2], [t1, t1 + T], true],
      ['off', 'Off-delay', 'OFF delay', [t1, t2 + T], [t2, t2 + T], true],
      ['int', 'Interval', 'pulse on energising', [t1, t1 + T], [t1, t1 + T], true],
      ['fl', 'Flasher', 'cyclic / flashing', [t1, 280, 340, 400, 460, t2], [t1, 280], true]];
    let s = `<line x1="${t1}" y1="24" x2="${t1}" y2="${40 + dy * 5}" stroke="var(--line)"/><line x1="${t2}" y1="24" x2="${t2}" y2="${40 + dy * 5}" stroke="var(--line)"/>` +
      D.t(t1, 18, 'input on', 'bs') + D.t(t2, 18, 'input off', 'bs');
    rows.forEach(([k, n, sub, edges, br, acc], i) => { const y = 66 + dy * i;
      s += D.hs(k, `<rect class="hit" x="0" y="${y - 34}" width="710" height="${dy - 4}"/>` + D.t(8, y - 12, n, 'lb', 'start') + D.t(8, y + 3, sub, 'bs', 'start') + steps(y, edges, acc) +
        (br ? brace(br[0], br[1], y + 14, 't') : '')); });
    return ETO.fig({ id: 'tmr', title: 'Timer relay functions – output against the control input', w: 720, h: 40 + dy * 5, minw: 560, svg: s,
      keys: {
        in: ['Control input', 'The signal that starts the timer: a control contact on terminal B1 / S, or – on simple timers – the supply voltage itself. Black line = input, coloured lines = timer output.'],
        on: ['On-delay', 'The output switches on a set time t after the input comes on, and off as soon as the input goes off. If the input goes off before t runs out, the output never comes on. Example: star-delta change-over.'],
        off: ['Off-delay', 'The output comes on with the input and stays on for time t after the input goes off. Example: a cooling fan or lub-oil pump that runs on after the machine stops.'],
        int: ['Interval (pulse on energising)', 'The output is on for time t from the moment the input comes on, then off – even if the input stays on. Example: a timed pulse to a horn or a solenoid.'],
        fl: ['Flasher (cyclic)', 'The output switches on and off repeatedly while the input is on. Makers offer variants that start with the pulse or with the pause, and with equal or separate on / off times. Example: a flashing alarm lamp.'] } }); };

  // ---------- Figure 3: monitoring relay in a starter ----------
  const FIG3 = () => { const D = ETO.D;
    const pw = D.t(80, 22, 'Supply 3~ (single-line)', 'lb') + D.brk(80, 30, 96, 'q1', '', 'sup') + D.t(96, 68, 'Q1', 'lb', 'start') +
      D.w('80,96 80,130', 'sup') + D.dot(80, 112) + D.w('80,112 140,112', 'mr') +
      D.box(140, 86, 176, 52, 'Monitoring relay', 'phase · sequence · voltage', 'mr', 'mr', 'alt') +
      D.box(40, 130, 80, 34, 'KM', '', 'km', 'km') + D.w('80,164 80,190', 'km') + D.box(40, 190, 80, 34, 'Overload', '', 'ol', 'km') + D.w('80,224 80,244', 'km') +
      D.mot(80, 260, '', 'mot', 'km') + D.pa('316,112 444,112 444,128', 'dash');
    const ct = D.t(340, 32, 'Control circuit', 'zn', 'start') + `<line class="bus" x1="340" y1="50" x2="340" y2="260"/><line class="bus" x1="760" y1="50" x2="760" y2="260"/>` +
      D.w('340,150 364,150', 'c') + D.ct(370, 150, 'olc', 'OL', true) + D.w('376,150 434,150', 'c') + D.ct(440, 150, 'mrc', 'MR', false) + D.w('446,150 504,150', 'c') +
      D.ct(510, 150, 'stop', 'Stop', true, true) + D.w('516,150 584,150', 'c') + D.dot(550, 150) + D.ct(590, 150, 'start', 'Start', false, true) + D.w('596,150 650,150', 'c') + D.dot(630, 150) +
      D.hs('coil', `<rect class="sym" data-p="c" x="650" y="134" width="44" height="32" rx="4"/>` + D.t(672, 155, 'KM', 'sy')) + D.w('694,150 760,150', 'c') +
      D.w('550,150 550,220 584,220', 'c') + D.ct(590, 220, 'aux', 'KM NO', false) + D.w('596,220 630,220 630,150', 'c');
    return ETO.fig({ id: 'mon', title: 'Phase / voltage monitoring relay in a motor starter', w: 780, h: 290, minw: 620, svg: pw + ct,
      steps: [
        { t: 'Supply healthy', d: 'The monitoring relay sees all three phases, the right sequence and voltage within limits. Its output relay is energised, so the MR contact is closed and the motor can be started and run.', live: ['sup', 'mr', 'km', 'c'] },
        { t: 'Phase lost or wrong sequence', d: 'The relay drops its output after its set delay. The MR contact opens, the KM coil drops and the motor stops. The relay’s LED shows the fault.', live: ['sup'] },
        { t: 'Supply restored', d: 'The MR contact closes again, but the motor stays stopped: the latch (KM NO) was lost, so someone must press Start. A two-wire (maintained) control would restart by itself.', live: ['sup', 'mr'] }],
      keys: {
        q1: ['Q1 breaker / fuses', 'Short-circuit protection and isolation of the starter.'],
        mr: ['Monitoring relay', 'Measures the supply on the motor side of Q1: phase failure, phase sequence, under / overvoltage and, on some models, imbalance. Delays can be set so short dips do not trip it.'],
        km: ['KM contactor', 'Main contacts of the motor contactor.'],
        ol: ['Overload relay', 'Thermal or electronic overload. It also trips on phase loss once the current rises, but the monitoring relay acts on the voltage and can block a start.'],
        mot: ['Motor', 'A phase-sequence relay stops a motor from being started in the wrong direction, for example after work on the supply cables.'],
        mrc: ['MR output contact', 'Drawn open, as every contact is drawn with its relay de-energised. Most monitoring relays work on the closed-circuit principle: energised while the supply is healthy, so this contact is closed in normal service.'],
        olc: ['Overload contact (NC, 95-96)', 'Opens on overload.'],
        stop: ['Stop push-button (NC)', 'Stops the motor.'],
        start: ['Start push-button (NO)', 'Starts the motor – only if the MR contact is closed.'],
        aux: ['KM NO auxiliary contact (latch)', 'Keeps the coil energised after Start is released; lost when the MR contact opens.'],
        coil: ['KM coil', 'Contactor coil.'] } }); };

  const SRC = [
    ['IEC – IEC 61812-1:2023 Time relays and coupling relays for industrial and residential use – Part 1: Requirements and tests', 'https://webstore.iec.ch/publication/86153'],
    ['Siemens – SIRIUS 3RP25 timing relays, flyer (up to 27 time functions to IEC 61812)', 'https://assets.new.siemens.com/siemens/assets/api/uuid:aa309a55-d6c8-4798-a0d4-a775bc863a1b/sirius-3rp25-flyer.pdf'],
    ['Siemens – 3RP electronic timing relays, catalogue (functions; set function and range only when de-energised)', 'https://assets.new.siemens.com/siemens/assets/api/uuid:93007e04-2b50-4b69-9eda-437d57cfc4b7/02-catalogue-3rp-electronic-timer.pdf'],
    ['Siemens – 3RP25 time relays manual (ManualsLib copy)', 'https://www.manualslib.com/manual/1682382/Siemens-3rp25.html'],
    ['Siemens – 3UG4615-1CR20 line monitoring relay, data sheet', 'https://www.mouser.com/datasheet/3/5917/3/3UG46151CR20_datasheet_en.pdf'],
    ['Siemens – 3UG4 monitoring relays manual: closed-circuit principle, regenerative voltage after phase loss (ManualsLib copy)', 'https://www.manualslib.com/manual/1232453/Siemens-3ug4.html?page=104'],
    ['Siemens – SIRIUS 3RN2 thermistor motor protection relays, flyer', 'https://assets.new.siemens.com/siemens/assets/api/uuid:ff63fb78-dc78-4f67-9ae8-acd9a261aa7a/version:1565964905/sirius-3rn2-flyer-newtemplate-jan-2019.pdf'],
    ['IEC – IEC 60947-8 Control units for built-in thermal protection (PTC) for rotating electrical machines (preview)', 'https://www.vde-verlag.de/iec-normen/preview-pdf/info_iec60947-8{ed2.0}b.pdf'],
    ['Elliott Electric Supply – Control transformer selection guide', 'https://elliottelectric.com/StaticPages/ElectricalReferences/Guides/control-transformer-selection-guide.aspx'],
    ['EEPower – Control transformer operation and sizing', 'https://eepower.com/technical-articles/control-transformer-operation-and-sizing/'],
    ['Appleton / Emerson (SolaHD) – Industrial control transformers: design choices and sizing charts', 'https://appleton.emerson.com/documents/catalog-industrial-control-transformer-design-choices-sizing-selection-charts-solahd-en-7439000.pdf'],
    ['IEC 60092-201:2019 Electrical installations in ships – System design – General (clause 6.3.4 “Control voltage”)', 'https://law.resource.org/pub/us/cfr/ibr/inc/iec/iec.60092-201.2019.pdf'],
    ['MCA – MGN 629 Part 8 Electrical installations (motor control 8.7, shore supply phase sequence 8.13.4)', 'https://assets.publishing.service.gov.uk/media/5efa0fdee90e075c5582f542/MGN629_Part_8_Electrical_installations_R07.20.pdf'],
    ['Siemens – STEP 2000 course “Basics of Control Components” (STTM-EP03G-1105), first part (copy hosted by distributor E&amp;M); the course also covers control transformers, control, time and monitoring relays', 'https://www.eandm.com/Products/Content/Siemens/Training/Siemens_Courses/cc_1.pdf']];

  const S = [
    ['overview', '🎛️', 'Overview', () =>
      '<p>Every starter and control panel on board relies on a few small devices around the contactors: the <b>control transformer</b> that feeds the control circuit, <b>timer relays</b> that add delays, and <b>monitoring relays</b> that watch the supply or the motor and block or stop it when something is wrong. They are cheap and reliable – and a common reason a pump will not start.</p>' +
      H('What this guide covers') + L([
        '<b>Control supply</b>: why the control circuit has its own lower voltage, primary and secondary fusing, and how the transformer is sized for coil inrush.',
        '<b>Timer relays</b>: on-delay, off-delay, interval and flasher functions, setting them, and where they are used on board.',
        '<b>Monitoring relays</b>: phase failure, phase sequence, voltage, imbalance, current and thermistor (PTC) relays – the closed-circuit principle and the limits.']) +
      `<p>Related: ${A('starters.html', 'Motor Starters')} (DOL, star-delta, reversing, interlocks), ${A('protrelays.html', 'Protection Relays')} (generator and feeder protection), ${A('earthfault.html', 'Earth Fault Hunting')} and the timed-contact symbols in ${A('drawings.html', 'Electrical Drawings &amp; Symbols')}.</p>` + NOTE
    ],
    ['supply', '🔌', 'Control supply & control transformers', () =>
      FIG1() + L([
        'Contactor and relay coils, push-buttons and lamps are usually fed at a <b>lower control voltage</b> than the motor. It is safer to work on, allows smaller wires and pilot devices, and a transformer keeps the control circuit separate from the main supply.',
        'The control voltage is on the drawings and on every coil. US practice in the Siemens course is 120 V; on ships 230 V AC, 110 V AC and 24 V DC are common – check your own drawings. IEC 60092-201 has its own clause on control voltage (6.3.4).',
        'The transformer has fuses on the primary side and on the secondary side. A blown fuse stops everything fed from it: all coils drop out together and the lamps go off.',
        'How the secondary is treated differs: US practice earths one side of the secondary; many ship control circuits are insulated (not earthed). The drawing shows which – it decides how an earth fault on the control wiring shows up. See ' + A('earthfault.html', 'Earth Fault Hunting') + '.']) +
      H('Sizing for coil inrush') +
      TB(['Value', 'What it is', 'Why it matters'], [
        ['Sealed (holding) VA', 'Power a coil draws once the contactor has closed', 'Total of all coils, lamps and timers that are on at the same time = continuous load'],
        ['Inrush (pull-in) VA', 'Much larger power a coil draws while the contactor is closing', 'Coils that pick up together all draw inrush at once – this usually decides the size'],
        ['Inrush power factor', 'Commonly taken as about 40 %', 'Used with the maker’s regulation charts'],
        ['Secondary voltage during inrush', 'Maker charts pick the size that keeps it at about 85–95 %', 'Too low: contactors chatter or drop out']]) +
      L([
        'Coil sealed and inrush VA come from the contactor maker’s data; transformer makers publish selection charts. One maker guide combines them as √(sealed² + inrush²); adding them straight up usually oversizes the transformer.',
        'Lamps, timers and other loads without inrush still count with their sealed VA at the moment of inrush. Many lamps that are always on can exceed the sealed rating on their own.',
        'Contactors that chatter or drop out when another motor starts, or when several start together after a blackout, point to a weak control supply – measure the secondary voltage during pull-in.']) + NOTE
    ],
    ['timers', '⏱️', 'Timer relays', () =>
      '<p>A timer relay switches its output contact a set time after its input changes. Electronic timer relays are covered by <b>IEC 61812-1</b> (edition 2023). Multifunction types have a selector for the function and the time range; Siemens’ 3RP25 range, for example, offers up to 27 functions with letter codes.</p>' +
      FIG2() +
      TB(['Function', 'Output', 'Typical use on board'], [
        ['On-delay', 'On a set time after the input comes on; off with the input', 'Star-delta change-over, delayed alarm, delayed start of a standby pump'],
        ['Off-delay', 'On with the input; off a set time after the input goes off', 'Fan or pump run-on after a machine stops'],
        ['On- and off-delay', 'Delayed both ways', 'Filtering a level or pressure switch that bounces'],
        ['Interval', 'On for a set time from when the input comes on', 'Timed pulse to a horn, solenoid or reset input'],
        ['Flasher (cyclic)', 'On / off repeatedly while the input is on', 'Flashing alarm or warning lamps']]) +
      L([
        'Function letters and terminal markings differ between makers – read the label or data sheet before replacing or rewiring a timer.',
        'Some off-delay timers need a separate control input; others time from loss of their own supply. The two are wired differently, so check the function before wiring.',
        'Set the function and time range with the relay de-energised – on some types a change only takes effect after the supply has been off.',
        'When you replace a timer, copy the function letter, range and dial setting of the old one, and note them on the drawing. A wrong function is a common fault after a replacement.',
        'Timed contacts on drawings: IEC “parachute” arcs, or NOTC / NCTO / NOTO / NCTC on US drawings – see ' + A('drawings.html', 'Electrical Drawings &amp; Symbols') + '.',
        'Sequential restart of motors after a blackout is often done with timers in each starter or by the PMS – see ' + A('starters.html', 'Motor Starters') + '.']) + NOTE
    ],
    ['monitor', '📟', 'Monitoring relays', () =>
      '<p>Monitoring relays watch a quantity – the supply voltage, the phase sequence, the current or the winding temperature – and switch an output contact when it leaves the set limits. The contact stops or blocks the motor, or gives an alarm to the IAS.</p>' +
      FIG3() +
      TB(['Relay type', 'What it watches', 'Typical use'], [
        ['Phase failure', 'Loss of one or more phases', 'Stops the motor before it overheats on two phases'],
        ['Phase sequence', 'Order L1-L2-L3', 'Blocks starting in the wrong direction (pumps, compressors, fans) after cable or supply work'],
        ['Under / overvoltage', 'Line voltage against set limits, with hysteresis and delay', 'Protects motors and electronics from low or high voltage'],
        ['Imbalance (asymmetry)', 'Difference between the phase voltages', 'Detects a weak phase before damage'],
        ['Current monitoring', 'Motor current against set limits', 'Dry-running pump, broken belt or coupling (undercurrent); jammed load (overcurrent)'],
        ['Thermistor (PTC) relay', 'Resistance of PTC sensors in the motor winding', 'Trips when the winding reaches the sensor’s rated temperature (IEC 60947-8)']]) +
      L([
        '<b>Closed-circuit principle</b>: most monitoring relays keep their output relay energised while everything is healthy and drop it on a fault – so a loss of the relay’s own supply also stops the motor. Some models let you choose; check the data sheet.',
        'Adjustable delays (for example 0–20 s on a Siemens 3UG4615) let the relay ride through short voltage dips and motor starting without nuisance trips.',
        '<b>Regenerative voltage</b>: after one phase fails, a running motor can generate up to about 90 % of line voltage on the failed phase. A simple relay may not see the fault – the maker names models that do.',
        'A thermistor relay protects the winding directly – it also catches blocked cooling, high ambient and frequent starts that a current-based overload relay cannot see. The PTC sensors are built into the winding (“Mark A” sensors in IEC 60947-8); the 2021 edition of the standard adds requirements for detecting a short circuit or a broken wire in the sensor circuit.',
        'At a shore connection, a meter or lamps showing the correct phase sequence are required by the UK MCA code for small vessels (MGN 629, 8.13.4). Check what your own shore panel has – see the shore power part of ' + A('hybrid.html', 'Hybrid Power &amp; Shore Power') + '.',
        'Generator and switchboard protection (reverse power, under / overvoltage and frequency trips) is in ' + A('protrelays.html', 'Protection Relays') + '; insulation monitoring is in ' + A('earthfault.html', 'Earth Fault Hunting') + '.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'The control voltage of each starter panel and where its control transformer and fuses are – a dead control circuit is the first check when a motor will not start.',
        'That a control transformer must carry coil inrush: chattering contactors or drop-outs during starting point to the control supply.',
        'Whether the control circuit is earthed on one side or insulated, from the drawing.',
        'The four basic timer functions – on-delay, off-delay, interval, flasher – and how they show on drawings.',
        'To record the function, range and setting before changing a timer, and to set the new one the same way.',
        'Which monitoring relays protect which motors, what their LEDs mean, and that most are energised when healthy.',
        'That a phase-sequence relay or check is needed after any work on supply cables, and at shore connection.',
        'Spares: one timer and one monitoring relay of each type and supply voltage used on board, with a note of the settings.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>Standards, maker documents and guidance used to check the facts on this page. Standards are paid documents – the links go to official or preview pages. Links open in a new tab; pages can move or change.</p>' + sourceList(SRC)
    ]
  ];
  ETO.page({
    title: 'Control Components & Relays (Guide)', icon: '🎛️', accent: '#0f766e',
    subtitle: 'The small devices around the contactors: control transformers and the control supply, timer relays and their functions, and monitoring relays for phase, voltage, current and motor temperature.',
    refs: ['IEC 61812-1', 'IEC 60947-8', 'IEC 60092-201', 'MGN 629'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
