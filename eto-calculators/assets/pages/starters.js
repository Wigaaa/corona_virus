(function () {
  const { heading: H, stepList: L, table: TB, pageLink: A } = ETO.ui;
  const FIG2 = () => { const D = ETO.D; return ETO.fig({ id: 'sd', title: 'Star-delta starter – contactor sequence (single-line)', w: 720, h: 350, minw: 580,
  svg: D.t(20, 24, 'Supply', 'lb', 'start') + D.hbrk(20, 110, 40, 'q1', '', 'sup') + D.t(65, 70, 'Q1 breaker', 'bs') + D.bush(110, 640, 40, 'sup', 'sup', '') +
    D.brk(300, 40, 100, 'k1', 'k1', 'k1') + D.t(312, 74, 'KM1 main', 'lb', 'start') +
    D.box(270, 100, 60, 26, 'OL', '', 'ol', 'k1') + D.w('300,126 300,150', 'k1') +
    D.box(240, 150, 200, 80, 'Motor windings', '6 terminals', 'mot', 'mot') + D.t(310, 146, 'U1 V1 W1', 'bs', 'start') + D.t(340, 246, 'U2 V2 W2', 'bs') +
    D.brk(560, 40, 270, 'k2', 'k2', 'k2') + D.t(548, 205, 'KM2 delta', 'lb', 'end') + D.w('560,270 400,270 400,230', 'k2') +
    D.brk(280, 230, 290, 'k3', 'k3', 'k3') + D.t(266, 300, 'KM3 star', 'lb', 'end') + D.t(296, 318, 'star point', 'bs', 'start') + D.hs('k3', `<path class="w" data-p="k3" d="M270 290h20M280 290v12M280 302l-9 8M280 302l9 8"/>`) +
    D.box(40, 120, 130, 50, 'Timer', 'on-delay', 'tmr', '', 'alt') + D.box(40, 200, 130, 50, 'Interlock', 'KM2 ⟷ KM3', 'il', '', 'red') +
    D.pa('105,120 105,88 610,88 610,155 574,155', 'dash') + D.pa('40,145 25,145 25,268 266,268', 'dash') +
    `<path class="w dsh" style="stroke:#dc2626" d="M170 225H228V252H266M105 250V330H600V160H574"/>` + D.t(430, 344, 'dashed = control (timer / interlock)', 'bs'),
  steps: [
    { t: 'Off', d: 'All contactors open.', live: ['sup'], open: ['k1', 'k2', 'k3'] },
    { t: 'Start in star', d: 'KM1 and KM3 close: the windings are in star, each sees phase voltage (÷ √3) – line current and torque about one third of DOL.', live: ['sup', 'k1', 'k3', 'mot'], open: ['k2'] },
    { t: 'Change-over (open transition)', d: 'When the timer runs out, KM3 opens. For a moment no current flows in the windings (no star point, no delta) – KM2 must not close until KM3 is open (interlocks).', live: ['sup', 'k1'], open: ['k2', 'k3'] },
    { t: 'Run in delta', d: 'KM2 closes: full line voltage across each winding, full torque. The motor must be delta-connected for running.', live: ['sup', 'k1', 'k2', 'mot'], open: ['k3'] }],
  keys: {
    k1: ['KM1 – main contactor', 'Feeds U1 V1 W1; closed for star and delta.'],
    k2: ['KM2 – delta contactor', 'Connects U2 V2 W2 to the supply so each winding sees line voltage.'],
    k3: ['KM3 – star contactor', 'Joins U2 V2 W2 together to make the star point during starting.'],
    mot: ['Motor with six terminals', 'Must be rated delta at the supply voltage. Overload relay often in the phase circuit – then set to FLC ÷ √3 (check the wiring diagram).'],
    tmr: ['Timer (on-delay)', 'Drops out KM3 and then allows KM2 to close (dashed). Set so the motor is near full speed in star. Too short: big current peak at change-over. Too long: runs in star with reduced torque and may overheat.'],
    il: ['Mechanical + electrical interlock', 'KM2 and KM3 closed together = phase-to-phase short circuit. An NC auxiliary contact of each is in the coil circuit of the other (red dashed).'],
    q1: ['Q1 – breaker / fuses', 'Short-circuit protection and isolation for the whole starter.'],
    ol: ['Overload relay', 'Shown in the phase (delta) circuit after KM1 – then set to the phase current, motor FLC ÷ √3. Check the maker’s diagram for where it is fitted.'] } }); };
  const FIG3 = () => { const D = ETO.D; return ETO.fig({ id: 'soft', title: 'Soft starter with bypass contactor (one phase shown)', w: 720, h: 270, minw: 580,
  svg: D.dot(40, 140) + D.t(40, 165, 'Supply', 'lb') + D.hbrk(40, 115, 140, 'q1', '', 'in') + D.w('115,140 130,140', 'in') + D.t(78, 118, 'breaker', 'bs') + D.dot(130, 140) +
    D.w('130,140 160,140 160,110 220,110', 'scr') + D.w('160,140 160,170 220,170', 'scr') +
    D.hs('scr', `<path class="sym" data-p="scr" d="M222 98v24l22-12z"/><path class="w" data-p="scr" d="M246 98v24"/><path class="sym" data-p="scr" d="M244 158v24l-22-12z"/><path class="w" data-p="scr" d="M220 158v24"/><path class="w" d="M246 120l10 10M220 160l-10-10"/>`) +
    D.w('246,110 310,110 310,140', 'scr') + D.w('244,170 310,170 310,140', 'scr') + D.t(320, 196, 'anti-parallel thyristors', 'bs', 'start') +
    D.w('130,140 130,50 240,50', 'byp') + D.hbrk(240, 320, 50, 'byp', 'b', 'byp') + D.w('320,50 360,50 360,140', 'byp') + D.t(280, 30, 'bypass contactor', 'bs') +
    D.w('310,140 600,140', 'out') + D.dot(360, 140) + D.mot(620, 140, 'Motor', 'mot', 'out') +
    D.box(150, 225, 180, 40, 'Controller', 'gate pulses, built-in overload', 'ctl', '', 'alt') + D.pa('190,225 190,150 208,150', 'dash') + D.pa('290,225 290,130 258,130', 'dash'),
  steps: [
    { t: 'Starting – ramp up', d: 'The thyristors conduct for part of each half-cycle; the controller fires them earlier and earlier so the voltage rises from the initial value to full voltage over the ramp time (or holds the current limit).', live: ['in', 'scr', 'out'], open: ['b'] },
    { t: 'Running – bypassed', d: 'At the end of the ramp the bypass contactor closes; the thyristors carry no current, so less heat and loss (category AC-53b).', live: ['in', 'byp', 'out'] },
    { t: 'Soft stop', d: 'The bypass opens and the thyristors ramp the voltage down – reduces water hammer in pump systems.', live: ['in', 'scr', 'out'], open: ['b'] }],
  keys: {
    q1: ['Breaker / fuses', 'Short-circuit protection and isolation upstream of the soft starter (semiconductor fuses where the maker requires them).'],
    scr: ['Anti-parallel thyristors (SCRs)', 'Gate pulses from the controller (dashed arrows to the gate leads) turn each one on. One pair per controlled phase. Delaying the firing angle reduces the RMS voltage – current falls with voltage, torque roughly with voltage squared.'],
    byp: ['Bypass contactor', 'Closes when the motor is up to speed. The frequency is never changed – a soft starter cannot control running speed.'],
    ctl: ['Controller', 'Fires the thyristor gates and usually includes the electronic motor overload. Settings: initial voltage, ramp time, current limit, kick start, soft stop, motor FLC / overload class.'],
    mot: ['Motor', 'Torque at start is reduced – make sure the load can still be accelerated.'] } }); };
  const FIG4 = () => { const D = ETO.D; return ETO.fig({ id: 'ir', title: 'Insulation resistance test of a motor winding', w: 720, h: 280, minw: 580,
  svg: D.box(400, 80, 200, 120, 'Motor', 'windings to frame', 'mot') +
    D.hs('link', `<rect class="blk alt" x="430" y="40" width="140" height="30" rx="6"/>${D.t(500, 60, 'U – V – W linked', 'bs')}`) + D.w('500,70 500,80') +
    D.hs('cab', `<path class="w" d="M60 55H250"/>${D.t(268, 60, '✂', 'warn')}`) + D.t(150, 45, 'supply cable – disconnected', 'bs') +
    D.box(40, 90, 170, 60, 'VFD / soft starter', 'PF caps, surge arresters', 'elec', '', 'red') + D.t(125, 170, 'disconnect before testing', 'warn') +
    D.box(150, 200, 160, 56, 'Insulation tester', 'IEEE 43 DC voltage', 'meg', '', 'grn') +
    D.hs('line', `<path class="w" style="stroke:#dc2626" d="M310 215H370V30H500V40"/>`) + D.t(376, 120, 'Line', 'bs', 'start') +
    D.hs('earth', `<path class="w" d="M310 245H600V200"/>`) + D.earth(600, 245) + D.t(470, 262, 'Earth lead to frame', 'bs'),
  keys: {
    mot: ['Motor', 'Isolated, locked out, proved dead, and the winding earthed to discharge it before connecting the tester.'],
    link: ['Phases linked', 'Test all three phases together to frame (or each phase separately as required). Remove the link afterwards.'],
    cab: ['Supply cable disconnected', 'Testing at the motor terminals separates motor and cable, so a low reading can be traced to one of them.'],
    elec: ['Electronics disconnected', 'Soft starters, VFDs, PF capacitors, surge arresters, heater and thermistor circuits not under test – the DC test voltage can damage them or falsify the reading.'],
    meg: ['Insulation tester', 'Test voltage from IEEE 43-2013 Table 1 (e.g. 500 V DC for windings below 1000 V). Record the 1-minute value and temperature.'],
    line: ['Line lead', 'To the linked winding terminals.'],
    earth: ['Earth lead', 'To the motor frame. After the test, discharge the winding to earth.'] } }); };
  const FIG = () => { const D = ETO.D; return ETO.fig({ id: 'dol', title: 'DOL starter – power and control circuit', w: 780, h: 340, minw: 620,
  svg: D.t(80, 22, 'L1  L2  L3', 'lb') + [58, 80, 102].map(x => D.w(`${x},30 ${x},60`) + D.w(`${x},100 ${x},130`) + D.w(`${x},170 ${x},200`) + D.w(`${x},240 ${x},282`)).join('') +
    D.box(22, 60, 116, 40, 'Breaker / fuses', '', 'mcb') + D.box(22, 130, 116, 40, 'KM contactor', '', 'km') + D.box(22, 200, 116, 40, 'Overload', '95-96', 'ol') +
    D.mot(80, 300, '', 'mot') + D.t(104, 305, 'M 3~', 'lb', 'start') +
    D.t(200, 32, 'Control circuit', 'zn', 'start') + `<line class="bus" x1="200" y1="50" x2="200" y2="250"/><line class="bus" x1="740" y1="50" x2="740" y2="250"/>` +
    D.w('200,130 284,130') + D.ct(290, 130, 'olc', 'OL', true) + D.w('296,130 374,130') + D.ct(380, 130, 'stop', 'Stop', true, true) +
    D.w('386,130 474,130') + D.ct(480, 130, 'start', 'Start', false, true) + D.w('486,130 626,130') + D.dot(440, 130) + D.dot(530, 130) +
    D.w('440,130 440,210 474,210') + D.ct(480, 210, 'aux', 'KM 13-14', false) + D.w('486,210 530,210 530,130') +
    D.hs('coil', `<rect class="sym" x="626" y="114" width="44" height="32" rx="4"/>` + D.t(648, 135, 'KM', 'sy')) + D.t(648, 170, 'coil', 'lb') + D.w('670,130 740,130'),
  keys: {
    mcb: ['Breaker / fuses', 'Short-circuit protection of the circuit and isolation for work.'],
    km: ['Contactor main contacts', 'Switch the motor on and off. Closed while the KM coil is energised.'],
    ol: ['Overload relay', 'Thermal or electronic; set to the motor full-load current. Protects against overload and phase loss by opening its 95-96 contact in the control circuit.'],
    mot: ['Motor', 'Starts with full locked-rotor current and torque – check the board can take the starting current.'],
    olc: ['Overload contact (NC, 95-96)', 'In series with the coil – opens on overload and drops the contactor.'],
    stop: ['Stop push-button (NC)', 'Breaks the coil circuit; the seal-in drops so the motor stays off.'],
    start: ['Start push-button (NO)', 'Momentary – energises the coil. Released, the circuit is held by the auxiliary contact.'],
    aux: ['Auxiliary contact KM 13-14 (seal-in)', 'Closes with the contactor and bypasses the Start button, so the motor keeps running after the button is released. Also gives undervoltage release: on a voltage loss the coil drops and the motor does not restart by itself.'],
    coil: ['Contactor coil KM', 'Energised through OL, Stop and Start / seal-in in series. Coil voltage is marked on the coil.'] } }); };
  // ---------- Figure: reversing DOL starter ----------
  // contactor main contact (semicircle = contactor function), drawn closed / open by the step player
  const KC = (x, y1, y2, k, b, p) => { const m = (y1 + y2) / 2; return `<polyline class="w" data-p="${p}" points="${x},${y1} ${x},${m - 9}"/><polyline class="w" data-p="${p}" points="${x},${m + 9} ${x},${y2}"/>` +
    ETO.D.hs(k, `<g class="brk" data-b="${b}"><rect class="hit" x="${x - 12}" y="${m - 14}" width="26" height="28"/><path class="bx" d="M${x} ${m - 9}a4 4 0 0 0 0 -8"/><line class="bc" data-p="${p}" x1="${x}" y1="${m + 9}" x2="${x}" y2="${m - 9}"/><line class="bo" x1="${x}" y1="${m + 9}" x2="${x - 11}" y2="${m - 6}"/></g>`); };
  const FIGR = () => { const D = ETO.D;
    const pw = D.t(60, 22, 'L1', 'lb') + D.t(90, 22, 'L2', 'lb') + D.t(120, 22, 'L3', 'lb') +
      D.w('60,30 60,100', 'sup') + D.w('90,30 90,100', 'sup') + D.w('120,30 120,100', 'sup') +
      D.w('60,50 170,50 170,100', 'sup') + D.w('90,62 200,62 200,100', 'sup') + D.w('120,74 230,74 230,100', 'sup') + D.dot(60, 50) + D.dot(90, 62) + D.dot(120, 74) +
      KC(60, 100, 150, 'k1', 'k1', 'f') + KC(90, 100, 150, 'k1', 'k1', 'f') + KC(120, 100, 150, 'k1', 'k1', 'f') +
      KC(170, 100, 150, 'k2', 'k2', 'r') + KC(200, 100, 150, 'k2', 'k2', 'r') + KC(230, 100, 150, 'k2', 'k2', 'r') +
      D.t(40, 130, 'K1', 'lb', 'end') + D.t(246, 130, 'K2', 'lb', 'start') +
      D.w('60,150 60,200', 'f') + D.w('90,150 90,200', 'f') + D.w('120,150 120,200', 'f') +
      D.w('230,150 230,170 60,170', 'r') + D.w('200,150 200,182 90,182', 'r') + D.w('170,150 170,194 120,194', 'r') + D.dot(60, 170) + D.dot(90, 182) + D.dot(120, 194) +
      D.w('60,200 60,214', 'mot') + D.w('90,200 90,214', 'mot') + D.w('120,200 120,214', 'mot') +
      D.box(40, 214, 100, 36, 'Overload', '', 'ol', 'mot') +
      D.w('60,250 60,272 78,290', 'mot') + D.w('90,250 90,284', 'mot') + D.w('120,250 120,272 102,290', 'mot') +
      D.mot(90, 300, '', 'mot', 'mot') + D.t(116, 305, 'M 3~', 'lb', 'start');
    const ct = D.t(320, 32, 'Control circuit', 'zn', 'start') + `<line class="bus" x1="320" y1="50" x2="320" y2="320"/><line class="bus" x1="760" y1="50" x2="760" y2="320"/>` +
      D.w('320,110 344,110', 'c0') + D.ct(350, 110, 'olc', 'OL', true) + D.w('356,110 404,110', 'c0') + D.ct(410, 110, 'stop', 'Stop', true, true) + D.w('416,110 450,110', 'c0') +
      D.dot(450, 110) + D.w('450,110 484,110', 'c1') + D.ct(490, 110, 'fwd', 'Fwd', false, true) + D.w('496,110 574,110', 'c1') + D.dot(530, 110) +
      D.ct(580, 110, 'il1', 'K2 NC', true) + D.w('586,110 630,110', 'c1') +
      D.hs('c1', `<rect class="sym" data-p="c1" x="630" y="94" width="44" height="32" rx="4"/>` + D.t(652, 115, 'K1', 'sy')) + D.w('674,110 760,110', 'c1') +
      D.w('450,170 484,170', 'c1') + D.ct(490, 170, 's1', 'K1 NO', false) + D.w('496,170 530,170 530,110', 'c1') + D.dot(450, 170) +
      D.w('450,110 450,240', 'c0') + D.w('450,240 484,240', 'c2') + D.ct(490, 240, 'rev', 'Rev', false, true) + D.w('496,240 574,240', 'c2') + D.dot(530, 240) + D.dot(450, 240) +
      D.ct(580, 240, 'il2', 'K1 NC', true) + D.w('586,240 630,240', 'c2') +
      D.hs('c2', `<rect class="sym" data-p="c2" x="630" y="224" width="44" height="32" rx="4"/>` + D.t(652, 245, 'K2', 'sy')) + D.w('674,240 760,240', 'c2') +
      D.w('450,240 450,300 484,300', 'c2') + D.ct(490, 300, 's2', 'K2 NO', false) + D.w('496,300 530,300 530,240', 'c2') +
      D.hs('mi', `<rect class="hit" x="680" y="126" width="40" height="98"/><path class="w" stroke-dasharray="4 4" d="M686 118H700V232H686"/>`) + D.t(708, 180, 'mech.', 'bs', 'start') + D.t(708, 194, 'interlock', 'bs', 'start');
    return ETO.fig({ id: 'rev', title: 'Reversing DOL starter – power and control circuit', w: 800, h: 340, minw: 640, svg: pw + ct,
      steps: [
        { t: 'Off', d: 'Both contactors open. The supply is present up to K1 and K2.', live: ['sup'], open: ['k1', 'k2'] },
        { t: 'Forward start', d: 'Fwd pressed: the K1 coil is energised through OL, Stop, Fwd and the K2 NC contact. K1 closes, its NO contact latches the coil, and its NC contact opens the K2 coil path.', live: ['sup', 'f', 'mot', 'c0', 'c1'], open: ['k2'] },
        { t: 'Rev pressed while running forward', d: 'Nothing happens: the open K1 NC contact blocks the K2 coil, and the mechanical interlock blocks K2 as well. Both closed together would short-circuit two phases.', live: ['sup', 'f', 'mot', 'c0', 'c1'], open: ['k2'] },
        { t: 'Stop', d: 'Stop opens the coil circuit; K1 drops out and the latch is lost. Let the motor slow down or stop before reversing, unless the starter is rated for plugging.', live: ['sup'], open: ['k1', 'k2'] },
        { t: 'Reverse start', d: 'Rev pressed: K2 closes and latches through its own NO contact. K2 feeds the motor with L1 and L3 swapped, so the rotating field and the motor turn the other way.', live: ['sup', 'r', 'mot', 'c0', 'c2'], open: ['k1'] }],
      keys: {
        k1: ['K1 – forward contactor', 'Connects L1-L2-L3 to the motor in the normal order. The semicircle on the fixed contact is the IEC contactor symbol.'],
        k2: ['K2 – reverse contactor', 'Fed with L1 and L3 swapped (L2 stays). Swapping any two phases reverses the direction of rotation.'],
        ol: ['Overload relay', 'One overload relay after the two contactors protects the motor in both directions. Its NC contact (95-96) is in the common part of the control circuit.'],
        mot: ['Motor', 'Three-phase squirrel-cage motor. Crossing lines without a dot are not connected.'],
        olc: ['Overload contact (NC, 95-96)', 'Opens on overload and drops whichever contactor is closed.'],
        stop: ['Stop push-button (NC)', 'Common to both directions.'],
        fwd: ['Forward push-button (NO)', 'Energises K1 – only if K2 is open.'],
        rev: ['Reverse push-button (NO)', 'Energises K2 – only if K1 is open.'],
        s1: ['K1 NO auxiliary contact (latch)', 'Keeps K1 energised after Fwd is released.'],
        s2: ['K2 NO auxiliary contact (latch)', 'Keeps K2 energised after Rev is released.'],
        il1: ['K2 NC contact – electrical interlock', 'In the K1 coil path: K1 cannot be energised while K2 is closed.'],
        il2: ['K1 NC contact – electrical interlock', 'In the K2 coil path: K2 cannot be energised while K1 is closed.'],
        mi: ['Mechanical interlock', 'A mechanical link between K1 and K2 so both cannot close at the same moment – used together with the electrical interlock. Makers supply both on reversing contactor combinations.'],
        c1: ['K1 coil', 'Forward contactor coil.'], c2: ['K2 coil', 'Reverse contactor coil.'] } }); };
  // ---------- Figure: two-speed starters ----------
  const STAR = (x, y, p) => `<path class="w" data-p="${p}" d="M${x} ${y}v10M${x} ${y + 10}l-9 8M${x} ${y + 10}l9 8"/>`;
  const FIGS2 = () => { const D = ETO.D;
    const L = D.t(40, 30, 'Two separate windings', 'zn', 'start') + D.bus(40, 330, 50, 'sup', '') + D.t(330, 42, 'L1 L2 L3', 'bs', 'end') +
      D.dot(110, 50) + KC(110, 50, 104, 'a1', 'a1', 'l1') + D.t(96, 80, 'K1', 'lb', 'end') + D.box(80, 112, 60, 28, 'OL1', '', 'aol1', 'l1') + D.w('110,140 110,186', 'l1') +
      D.dot(260, 50) + KC(260, 50, 104, 'a2', 'a2', 'h1') + D.t(246, 80, 'K2', 'lb', 'end') + D.box(230, 112, 60, 28, 'OL2', '', 'aol2', 'h1') + D.w('260,140 260,186', 'h1') +
      D.hs('ail', `<rect class="hit" x="120" y="62" width="110" height="26"/><path class="w" stroke-dasharray="4 4" d="M124 74H236"/>`) + D.t(180, 100, 'interlocked', 'bs') +
      D.box(60, 186, 250, 56, 'Motor – two windings', 'low-speed + high-speed winding', 'am', 'l1 h1') +
      D.t(110, 180, 'low', 'bs', 'end') + D.t(260, 180, 'high', 'bs', 'start');
    const R = D.t(430, 30, 'One tapped winding (Dahlander)', 'zn', 'start') + D.bus(430, 770, 50, 'sup', '') + D.t(770, 42, 'L1 L2 L3', 'bs', 'end') +
      D.dot(500, 50) + KC(500, 50, 104, 'd1', 'd1', 'lo') + D.t(486, 80, 'K1', 'lb', 'end') + D.box(470, 112, 60, 28, 'OL1', '', 'dol1', 'lo') + D.w('500,140 500,170', 'lo') +
      D.w('500,170 500,250', 'lo hi') + D.dot(500, 170) + D.w('500,170 600,170', 'hi') + KC(600, 170, 224, 'd3', 'd3', 'hi') + STAR(600, 224, 'hi') + D.t(614, 200, 'K3 bridge', 'lb', 'start') +
      D.dot(700, 50) + KC(700, 50, 104, 'd2', 'd2', 'hi') + D.t(686, 80, 'K2', 'lb', 'end') + D.box(670, 112, 60, 28, 'OL2', '', 'dol2', 'hi') + D.w('700,140 700,250', 'hi') +
      D.t(492, 244, '1U 1V 1W', 'bs', 'end') + D.t(708, 244, '2U 2V 2W', 'bs', 'start') +
      D.box(450, 250, 300, 50, 'Motor – one tapped winding', 'low: Δ on 1U 1V 1W · high: YY on 2U 2V 2W', 'dm', 'lo hi');
    return ETO.fig({ id: 'spd2', title: 'Two-speed starters – separate windings and Dahlander (single-line)', w: 800, h: 316, minw: 640, svg: L + R,
      steps: [
        { t: 'Off', d: 'All contactors open.', live: ['sup'], open: ['a1', 'a2', 'd1', 'd2', 'd3'] },
        { t: 'Low speed', d: 'Left: K1 feeds the low-speed winding (more poles). Right: K1 feeds 1U 1V 1W – the winding works in delta with the higher number of poles; K2 and K3 stay open.', live: ['sup', 'l1', 'lo'], open: ['a2', 'd2', 'd3'] },
        { t: 'High speed', d: 'Left: K1 opens, K2 feeds the high-speed winding. Right: K1 opens, K3 joins 1U 1V 1W together and K2 feeds 2U 2V 2W – double star (YY), half the poles, about twice the speed.', live: ['sup', 'h1', 'hi'], open: ['a1', 'd1'] }],
      keys: {
        a1: ['K1 – low-speed contactor', 'Feeds the low-speed winding.'], a2: ['K2 – high-speed contactor', 'Feeds the high-speed winding.'],
        aol1: ['Overload for low speed', 'Each speed has its own full-load current on the nameplate, so each gets its own overload set to it.'], aol2: ['Overload for high speed', 'Set to the high-speed full-load current.'],
        ail: ['Interlock', 'K1 and K2 are electrically (and usually mechanically) interlocked so only one speed can be connected at a time.'],
        am: ['Motor with two separate windings', 'Any speed ratio is possible (e.g. 4 and 6 poles). Simpler control, but a bigger, dearer motor.'],
        d1: ['K1 – low speed (Δ)', 'Supply to 1U 1V 1W; the 2U 2V 2W terminals stay open.'], d2: ['K2 – high speed (YY)', 'Supply to 2U 2V 2W.'],
        d3: ['K3 – star bridge', 'Joins 1U 1V 1W together for high speed. K1 must never close with K3 or K2 – interlocks.'],
        dol1: ['Overload for low speed', 'Set to the low-speed full-load current.'], dol2: ['Overload for high speed', 'Set to the high-speed full-load current.'],
        dm: ['Dahlander (pole-changing) motor', 'One winding with taps: delta for low speed, double star (YY) for high speed. Low speed is half of high speed (e.g. 8 / 4 poles). Check the terminal diagram in the motor terminal box.'] } }); };

  // ---------- Figure: MPCB + contactor ----------
  const FIGM = () => { const D = ETO.D;
    const svg = D.t(120, 24, 'Supply 3~ (single-line)', 'lb') + D.brk(120, 34, 110, 'q', '', 'sup') + D.t(136, 64, 'Q1 MPCB', 'lb', 'start') +
      D.hs('th', `<rect class="sym" x="210" y="34" width="34" height="30" rx="2"/><path class="w" d="M227 34v7h-7v9h7v14"/>`) + D.t(252, 54, 'thermal (overload) release', 'bs', 'start') +
      D.hs('mg', `<rect class="sym" x="210" y="80" width="34" height="30" rx="2"/>` + D.t(227, 100, 'I&gt;', 'lb')) + D.t(252, 100, 'magnetic (short-circuit) release', 'bs', 'start') +
      `<path class="w" stroke-dasharray="4 4" d="M132 72H210M190 72V95H210"/>` +
      D.w('120,110 120,140', 'sup') + KC(120, 140, 196, 'km', 'km', 'sup') + D.t(104, 172, 'KM', 'lb', 'end') + D.w('120,196 120,226', 'sup') +
      D.mot(120, 242, '', 'mot', 'sup') +
      D.box(330, 140, 230, 56, 'Auxiliary contacts', 'on / off and tripped → alarm', 'aux', '', 'alt') + D.pa('134,86 170,86 170,168 330,168', 'dash');
    return ETO.fig({ id: 'mpcb', title: 'Motor protection circuit breaker (MPCB) with contactor', w: 580, h: 276, minw: 480, svg,
      keys: {
        q: ['Q1 – motor protection circuit breaker', 'One device for isolation, overload and short-circuit protection of a motor. It can be switched by hand; a contactor below it does the frequent switching.'],
        th: ['Thermal (overload) release', 'Set on the dial to the motor full-load current. Inverse-time trip – on the Siemens 3RV2 to trip class 10. It also trips on phase failure or heavy imbalance.'],
        mg: ['Magnetic (short-circuit) release', 'Instantaneous trip at a fixed multiple of the rated current – 13 × on many Siemens 3RV2 motor-protection types. Check the data sheet of the actual breaker.'],
        km: ['KM – contactor', 'Starts and stops the motor from the control circuit (start / stop, PMS, interlocks). Together with the MPCB it forms a combination starter.'],
        mot: ['Motor', 'Small and medium motors on board are often protected this way.'],
        aux: ['Auxiliary contacts', 'Add-on contact blocks report “on / off” and “tripped” – often wired to the IAS as a motor fault alarm. Dashed = signal.'] } }); };
  const NOTE = '<p>General guidance only. The maker’s starter / soft-starter / motor documentation, the vessel’s approved drawings, class rules and the standards named on this page always govern. Values labelled “common practice” must be confirmed with the maker / class.</p>';

  const S = [
    ['overview', '🔌', 'Overview', () =>
      `<p>Most motors on board are three-phase squirrel-cage induction motors. The <b>starter</b> connects the motor to the supply, limits (where needed) the starting current and torque, protects the motor against overload and phase loss, and provides the control functions – start, stop, interlocks, remote / emergency stop. Low-voltage starters and their contactors and overload relays are covered by <b>IEC 60947-4-1</b>; semiconductor motor controllers and soft starters by <b>IEC 60947-4-2</b>.</p>` +
      `<p>The <b>insulation resistance (megger) test</b> is the most common preventive test of the motor winding and its cable. For rotating machines, <b>IEEE 43-2013</b> gives the recommended test voltages, the minimum insulation resistance and polarization index (PI) values and the temperature correction to 40 °C.</p>` +
      H('What this guide covers') + L([
        'Starting methods: <b>DOL, star-delta, auto-transformer, soft starter</b> – and when a VFD is used instead. Two-speed starters (separate windings and Dahlander).',
        'Control circuits: start / stop latch, reversing starter, interlocks, local / remote, emergency stop, undervoltage release.',
        'Motor protection circuit breakers (MPCB); contactor utilisation categories (<b>AC-3 / AC-4</b>), overload relay <b>trip classes</b> and <b>type 1 / type 2 coordination</b> (IEC 60947-4-1).',
        'Insulation testing of motors to IEEE 43-2013: method, minimum values, PI, temperature correction and trending.']) +
      `<p>Calculations (FLC, starting current, star-delta, cable size for motors) are on ${A('motor.html', 'Motors calculator')}. Insulation calculations (correction to 40 °C, PI / DAR, IT-system earth faults) are on ${A('insulation.html', 'Earthing &amp; Insulation')}. How to use the tester itself: ${A('instruments.html', 'ETO Instruments (megger)')}. Variable-speed drives: ${A('vfd.html', 'VFDs & Drives')}.</p>` + NOTE
    ],
    ['methods', '⚖️', 'Starting methods compared', () =>
      `<p>The table compares the methods <b>qualitatively</b>. Actual starting currents and torques depend on the motor design and the load – take them from the motor data sheet and the starter maker. The star-delta and auto-transformer ratios follow from the circuit (physics), not from a standard.</p>` +
      TB(['Method', 'Starting current', 'Starting torque', 'Typical use / remarks'], [
        ['DOL (direct-on-line)', 'Full locked-rotor current of the motor (see motor data sheet)', 'Full locked-rotor torque', 'Simplest and most robust; acceptable where the supply (generator capacity, voltage dip) and the driven load allow it'],
        ['Star-delta', 'In star the line current is one third of the DOL value (phase voltage reduced by √3)', 'One third of the DOL torque', 'Motor must be delta-connected for running with six terminals brought out; suits loads with low starting torque (fans, centrifugal pumps unloaded)'],
        ['Auto-transformer', 'Line current reduced by the square of the tap ratio (plus magnetising current)', 'Torque reduced by the square of the tap ratio', 'Selectable taps; more torque per supply ampere than star-delta; larger and heavier; used for larger motors'],
        ['Soft starter (IEC 60947-4-2)', 'Adjustable – limited by the current-limit setting', 'Reduced, rises with the applied voltage (torque varies roughly with voltage squared)', 'Smooth acceleration, soft stop for pumps; no speed control in running'],
        ['VFD (variable frequency drive)', 'Low – typically near rated current, set by the drive', 'High torque available at low speed', 'Used where speed control is needed; more complex, produces harmonics – see the VFDs & Drives page']]) +
      H('Choosing a method') + L([
        'Check the <b>voltage dip</b> on the switchboard when the largest motor starts with the generators normally online – class rules limit the transient voltage variation, and the PMS may require additional generators before a heavy consumer (e.g. bow thruster) starts.',
        'Check the <b>load torque</b>: a reduced-voltage method with too little torque may not accelerate the load, so the motor stays at high current for too long.',
        'Check the <b>number of starts per hour</b> allowed by the motor and starter maker.']) + NOTE
    ],
    ['dolsd', '🔁', 'DOL & star-delta circuits', () =>
      FIG() + H('DOL starter') + L([
        'Main circuit: isolator / circuit-breaker or fuses (short-circuit protection) → contactor (switching) → overload relay (overload / phase loss) → motor.',
        'Control circuit: stop button (NC) in series, start button (NO) in parallel with a contactor auxiliary NO contact (latch / seal-in), overload relay NC contact in series with the contactor coil.',
        'Reversing DOL: two contactors with phase swap; they must be <b>mechanically and electrically interlocked</b> so both can never close together.']) +
      FIG2() + H('Star-delta starter') + L([
        'Three contactors: <b>main (line)</b>, <b>star</b> and <b>delta</b>. Start: main + star close; after the timer runs out star opens and delta closes.',
        'Star and delta contactors must be <b>mechanically and electrically interlocked</b> – closing both together is a phase-to-phase short circuit.',
        'The <b>timer</b> (on-delay) is set so the motor reaches near full speed in star before changing to delta. Too short: the change-over happens at low speed with a large current peak. Too long: the motor runs in star with reduced torque and may overheat under load.',
        'The overload relay is often placed in the motor phase (delta) circuit; it is then set to the <b>phase current</b>, i.e. motor FLC divided by √3 – check the maker’s wiring diagram for where the relay is fitted.',
        '<b>Open transition</b>: the motor is briefly disconnected between star and delta; when it is reconnected a high transient current and torque peak can occur because the motor’s residual voltage is not in phase with the supply.',
        '<b>Closed transition</b>: an extra contactor and resistors keep the motor connected during change-over, reducing the transient – more components, used where the transient is not acceptable.']) +
      `<p>Star / delta current comparison and motor FLC: ${A('motor.html', 'Motors calculator')}.</p>` + NOTE
    ],
    ['soft', '📶', 'Soft starters', () =>
      FIG3() + H('Principle') + L([
        'Pairs of <b>anti-parallel thyristors (SCRs)</b> in two or three phases. By delaying the firing angle in each half-cycle the controller reduces the RMS voltage at the motor and increases it during the start.',
        'Starting torque is reduced because motor torque varies roughly with the square of the applied voltage; starting current is reduced in proportion to the voltage.',
        'The frequency is <b>not</b> changed – a soft starter cannot control running speed. That is the job of a VFD.',
        'IEC 60947-4-2 covers semiconductor motor controllers and starters. Its utilisation categories include <b>AC-53a</b> (soft starter in circuit during running) and <b>AC-53b</b> (bypassed during running); the rating code on the nameplate gives current multiple, start time and duty – read it with the maker’s selection data.']) +
      H('Typical settings (names vary by maker)') + TB(['Setting', 'What it does'], [
        ['Initial / pedestal voltage (or torque)', 'Voltage applied at the start – high enough for the motor to break away'],
        ['Ramp-up time', 'Time to ramp from initial voltage to full voltage'],
        ['Current limit', 'Maximum starting current; the controller holds the voltage so the current does not exceed it'],
        ['Kick start', 'Short pulse of higher voltage at start to break away loads with high static friction'],
        ['Soft stop / ramp-down', 'Gradually reduces the voltage – reduces water hammer in pump systems'],
        ['Motor FLC and overload class', 'Built-in electronic overload in many soft starters – set to the motor nameplate per maker'],
        ['Bypass', 'Bypass contactor closes at end of ramp; thyristors carry no current during running (less heat loss)']]) +
      H('Bypass contactor') + L([
        'After the ramp, a contactor in parallel with the thyristors closes. Many units have the bypass built in; others use an external contactor controlled by a “top of ramp” output.',
        'With the bypass closed, check whether the soft starter still <b>measures current</b> for its overload protection – depends on where the CTs are fitted (maker’s diagram).']) +
      H('Fault families (general terms)') + L([
        'Supply faults: phase loss, phase sequence, under / over voltage, frequency.',
        'Motor / load faults: overload, stall or excessive start time, current unbalance, earth fault (where measured).',
        'Power section faults: shorted or open thyristor, overtemperature of heatsink, bypass contactor not closing or welded.',
        'Control faults: communication, parameter, internal fault. Use the maker’s fault-code list – codes are not standard between makers.']) +
      H('Soft starter vs VFD') + TB(['Aspect', 'Soft starter', 'VFD'], [
        ['Speed control', 'No – full speed once started', 'Yes – full speed range'],
        ['Starting current', 'Reduced but above rated current', 'Can be kept near rated current'],
        ['Torque at start', 'Reduced with voltage', 'High torque at low speed'],
        ['Harmonics', 'Only during the ramp (if bypassed)', 'Continuously while running'],
        ['Size, heat, cost', 'Smaller, low losses when bypassed', 'Larger, continuous losses, needs cooling'],
        ['Typical use', 'Pumps, fans, compressors run at fixed speed', 'Thrusters, cranes, pumps and fans needing speed control']]) +
      `<p>More on drives: ${A('vfd.html', 'VFDs & Drives')}. <b>Always disconnect a soft starter before insulation testing the motor or cable</b> – the test voltage can damage the thyristors and electronics.</p>` + NOTE
    ],
    ['speeds', '⏩', 'Two-speed starters', () =>
      '<p>An induction motor runs close to its synchronous speed n = 120 × f ÷ p (f in Hz, p = number of poles). A two-speed motor changes the number of poles, so it has two fixed speeds – common on ventilation fans, some winches and refrigeration plant.</p>' +
      FIGS2() + L([
        '<b>Separate windings</b>: one winding for each speed; the low-speed winding has more poles. Control is simple – two interlocked contactors – but the motor is bigger and dearer.',
        '<b>One tapped winding (consequent-pole / Dahlander)</b>: the winding is reconnected. Low speed is half of high speed. The usual Dahlander connection is delta for low speed and double star (YY) for high speed, with three contactors: low, high and a star bridge.',
        'Load types: <b>constant torque</b> (conveyors, hoists), <b>variable torque</b> – torque rising with the square of speed (fans, centrifugal pumps) – and <b>constant power</b>. The motor and its connection must suit the load.',
        'Speed selection: <b>selective</b> (start at either speed), <b>compelling</b> (must start at low speed and step up by hand) or <b>progressive</b> (starts at low and steps up automatically).',
        'Each speed has its own full-load current on the nameplate – each needs its own overload relay set to that current.',
        'All speed contactors are interlocked electrically and mechanically so that two speeds can never be connected together.',
        'For variable speed with energy saving, a VFD is now often used instead – see ' + A('vfd.html', 'VFDs &amp; Drives') + '.']) + NOTE
    ],
    ['control', '🔒', 'Control circuits & interlocks', () =>
      H('Start / stop latch (seal-in)') + L([
        'The start push-button (NO) energises the contactor coil; an auxiliary NO contact of the contactor in parallel with the start button keeps the coil energised after the button is released.',
        'Stop push-buttons (NC), the overload relay NC contact, emergency-stop and interlock contacts are all <b>in series</b> with the coil – opening any one drops the contactor.',
        'Because the latch is lost when the supply fails, a latched starter gives <b>no-volt protection</b>: after a blackout the motor does not restart by itself.']) +
      H('Undervoltage release and automatic restart') + L([
        'A contactor drops out when the control voltage falls – it acts as an <b>undervoltage release</b>. A maintained (two-wire) control switch instead of a latch makes the motor restart when voltage returns.',
        'Some essential consumers (e.g. steering gear, and others defined by SOLAS / class rules) must restart automatically after power is restored; the PMS often <b>restarts essential motors sequentially</b> after a blackout so the generators are not overloaded. Check the approved sequential-restart list.',
        'Breakers with an <b>undervoltage (UV) coil</b> open when the voltage disappears and cannot be closed until voltage is present.']) +
      H('Reversing starter') + FIGR() + L([
        'Two contactors: K1 forward and K2 reverse. K2 swaps two of the phases, which reverses the rotating field.',
        'The two must never close together – that is a phase-to-phase short circuit. Use both an <b>electrical interlock</b> (each contactor’s NC contact in the other’s coil circuit) and a <b>mechanical interlock</b>; makers supply reversing contactor combinations with both.',
        'Normally stop before reversing. Reversing a running motor (plugging) and frequent inching are a heavier duty – utilisation category <b>AC-4</b> in IEC 60947-4-1 – and the contactors must be rated for it.',
        'On board: winches, capstans, cranes, hatch covers, davits and fan dampers often use reversing starters, many with limit switches in each direction.']) +
      H('Interlocks') + L([
        '<b>Electrical interlock</b>: an NC auxiliary contact of one contactor in the coil circuit of the other (reversing, star-delta).',
        '<b>Mechanical interlock</b>: a mechanical link between two contactors that physically prevents both closing – used together with the electrical interlock.',
        '<b>Process interlocks</b>: e.g. lub-oil pressure, valve position, door switches, standby-pump logic – shown on the control drawings.']) +
      H('Local / remote and emergency stop') + L([
        'A <b>local / remote selector</b> decides whether the starter obeys the push-buttons at the starter / motor or the remote (ECR, bridge, PMS) commands. Stop functions should normally work from both positions – check the drawing.',
        '<b>Emergency stops</b> (e.g. fuel and lube oil pumps, ventilation fans, as required by SOLAS / class rules) are wired to stop the motor from outside the space. Their circuits must be tested periodically, and some are supervised for wire break.',
        'An e-stop must be reset deliberately; resetting it must not restart the motor by itself.']) + NOTE
    ],
    ['contactors', '🧲', 'Contactors, overloads & coordination', () =>
      H('Motor protection circuit breakers (MPCB)') + FIGM() + L([
        'An MPCB (US: motor starter protector, MSP) combines isolation, overload and short-circuit protection for one motor in one compact breaker.',
        'Set the overload dial to the motor full-load current from the nameplate. The magnetic release trips instantly on a short circuit (13 × rated current on many Siemens 3RV2 types).',
        'Many MPCBs trip on phase failure or heavy phase imbalance as well.',
        'After a trip, find the cause before resetting – an overload trip means the motor or its load needs checking; a magnetic trip means a short circuit or earth fault.',
        'With a contactor below it, the MPCB forms a <b>combination starter</b>. The maker’s coordination tables give the MPCB / contactor pairs tested for type 1 or type 2 coordination.']) +
      H('Contactor utilisation categories (IEC 60947-4-1)') + TB(['Category', 'Typical application (IEC 60947-4-1)'], [
        ['AC-1', 'Non-inductive or slightly inductive loads, resistance furnaces'],
        ['AC-2', 'Slip-ring motors: starting, switching off'],
        ['AC-3', 'Squirrel-cage motors: starting, switching off motors during running'],
        ['AC-4', 'Squirrel-cage motors: starting, plugging, inching']]) +
      L([
        'A contactor’s rated current depends on the category: the same contactor has a much <b>lower rating in AC-4</b> than in AC-3, because it must break the full starting current (plugging / inching).',
        'Select the contactor for the motor <b>rated operational current (Ie)</b> at the operating voltage and category, from the maker’s tables.']) +
      H('Overload relays – trip classes (IEC 60947-4-1)') + TB(['Trip class', 'Tripping time at 7.2 × current setting, from cold (IEC 60947-4-1)'], [
        ['10A', 'More than 2 s, up to 10 s'],
        ['10', 'More than 4 s, up to 10 s'],
        ['20', 'More than 6 s, up to 20 s'],
        ['30', 'More than 9 s, up to 30 s']]) +
      L([
        'The <b>trip class</b> must suit the motor’s starting time: a heavy-inertia load (large fan, centrifuge) may need class 20 or 30 so the relay does not trip during a normal start – confirm with the motor maker that the motor can stand it.',
        'IEC 60947-4-1 also specifies that the relay does <b>not</b> trip within 2 h at 1.05 × setting (from cold) and <b>does</b> trip within 2 h at 1.2 × setting (from hot).',
        'Set the relay to the <b>motor full-load current (FLC) from the nameplate</b> at the actual supply voltage and frequency – not to the contactor rating. In a star-delta starter with the relay in the phase circuit, set it to FLC / √3 (see the maker’s diagram).',
        '<b>Phase-loss sensitivity</b>: phase-loss-sensitive relays (differential mechanism or electronic) trip faster when one phase is lost; IEC 60947-4-1 defines a separate test for them. A motor that loses a phase (single-phasing) draws higher current in the remaining phases and overheats.',
        'Reset mode: manual or automatic – automatic reset can restart a motor unexpectedly in two-wire control; check the drawing.']) +
      H('Coordination type 1 / type 2 (IEC 60947-4-1)') + TB(['Type', 'Condition after a short-circuit (IEC 60947-4-1)'], [
        ['Type 1', 'No danger to persons or installation; the starter may need repair or replacement of parts before further service'],
        ['Type 2', 'No danger to persons or installation and the starter shall be suitable for further use; light welding of contacts is accepted if they can be easily separated (per maker’s instructions)']]) +
      L([
        'Coordination is proven by test for a specific combination of <b>short-circuit protective device (fuse or breaker), contactor and overload relay</b> – use the maker’s coordination tables. Replacing one component with a different make or size can invalidate it.',
        'Type 2 is the usual choice for essential services where quick return to service matters – confirm the requirement with the specification / class.']) +
      `<p>Motor protection settings and FLC: ${A('motor.html', 'Motors calculator')}.</p>` + NOTE
    ],
    ['irtest', '🧪', 'Insulation testing method (IEEE 43)', () =>
      `<p><b>IEEE 43-2013</b> (Recommended Practice for Testing Insulation Resistance of Electric Machinery) applies to the windings of rotating machines. The tester itself and its safe use are described on ${A('instruments.html', 'ETO Instruments (megger)')}.</p>` +
      H('Recommended DC test voltage (IEEE 43-2013, Table 1)') + TB(['Winding rated voltage (V)', 'Insulation resistance test direct voltage (V)'], [
        ['Less than 1000', '500'],
        ['1000 – 2500', '500 – 1000'],
        ['2501 – 5000', '1000 – 2500'],
        ['5001 – 12 000', '2500 – 5000'],
        ['Greater than 12 000', '5000 – 10 000']]) +
      `<p>Rated voltage is the line-to-line voltage for three-phase machines. Test voltages for cables, switchboards and control circuits are not in IEEE 43 – use the maker’s / class requirements (see the Earthing &amp; Insulation page).</p>` +
      FIG4() + H('Procedure') + L([
        'Isolate, lock out and tag; prove dead; <b>earth the winding</b> to discharge any stored charge before connecting the tester.',
        '<b>Disconnect electronics</b>: soft starters, VFDs, capacitors (PF correction), surge arresters, space-heater and thermistor circuits that are not to be tested, and anything the maker says must be removed.',
        'Preferably test at the motor terminals with the supply cable disconnected, so a low reading can be traced to the motor or to the cable.',
        'Apply the DC test voltage between the winding (all phases together, or each phase with the others earthed) and the frame.',
        'Read the insulation resistance at <b>1 minute (IR1)</b> and at <b>10 minutes (IR10)</b>; PI = IR10 / IR1 (IEEE 43).',
        'After the test, <b>earth the winding</b> and keep it earthed long enough for the absorbed charge to dissipate – for large windings this takes longer than the test itself. Many testers discharge automatically: wait until the display shows the voltage is gone.',
        'Restore all connections and electronics and record the results.']) +
      H('Temperature correction') + L([
        'Insulation resistance falls strongly as winding temperature rises. IEEE 43-2013 refers the 1-minute value to a <b>common base temperature of 40 °C</b> before comparing it with the minimum value or with previous tests.',
        'IEEE 43 prefers correction based on the insulation’s own measured temperature behaviour; the rule that IR roughly halves for every 10 °C rise is a widely used approximation – <i>common practice – confirm with maker</i>.',
        'PI is a ratio of two readings at the same temperature and is less sensitive to temperature – but avoid testing while the winding is cooling or heating quickly.']) +
      `<p>Correction to 40 °C and PI calculation: ${A('insulation.html', 'Earthing &amp; Insulation')}.</p>` + NOTE
    ],
    ['reading', '📈', 'Reading & trending results', () =>
      H('Recommended minimum values (IEEE 43-2013)') + TB(['Test / winding', 'Recommended minimum (IEEE 43-2013)'], [
        ['IR1 at 40 °C – most windings made before about 1970, all field windings, others not listed below', 'kV + 1 MΩ (kV = rated line-to-line voltage in kV)'],
        ['IR1 at 40 °C – most DC armature and AC windings built after about 1970 (form-wound coils)', '100 MΩ'],
        ['IR1 at 40 °C – most machines with random-wound stator coils and form-wound coils rated below 1 kV', '5 MΩ'],
        ['PI – thermal class A (105)', '1.5'],
        ['PI – thermal class B (130)', '2.0'],
        ['PI – thermal class F (155)', '2.0'],
        ['PI – thermal class H (180)', '2.0']]) +
      L([
        'IEEE 43 notes that if IR1 (corrected to 40 °C) is above <b>5000 MΩ</b>, the PI may not indicate insulation condition and may be disregarded.',
        'These are minimum values for deciding whether a winding is fit for an over-voltage test or for operation. A value just above the minimum is not “good” – compare with the history of the same machine.',
        'Most shipboard LV motors (440 V / 690 V, random-wound) fall in the 5 MΩ line – but the maker or class may specify a different acceptance value; theirs governs.']) +
      H('Interpreting a test') + TB(['Observation', 'Possible meaning'], [
        ['IR high and rising during the 10 min test, PI above the minimum', 'Clean, dry insulation'],
        ['IR low, little rise with time, PI low', 'Moisture or contamination (oil, salt, carbon dust) – clean and dry, then retest'],
        ['IR low on one phase only', 'Local damage in that phase or its connection / cable – test phases separately'],
        ['IR low with cable connected, normal at motor terminals', 'Cable or terminal box insulation fault'],
        ['Reading unstable or falling during the test', 'Possible surface leakage, tracking or a weak spot – investigate before energising'],
        ['Large drop compared with previous tests at the same conditions', 'Deterioration – investigate even if above the minimum']]) +
      H('Trending and recording') + L([
        'Record for every test: date, machine and circuit, <b>test voltage</b>, <b>IR at 1 min</b> and <b>10 min</b>, PI, <b>winding temperature</b>, <b>ambient temperature and humidity</b>, whether the cable was connected, the tester used and who tested.',
        'Correct IR to 40 °C before plotting the trend; a steady downward trend is more important than one value.',
        'Test under similar conditions each time (temperature, humidity, same configuration) so the readings are comparable.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'The starting method of each major motor and why it was chosen – especially the largest consumers and their effect on the switchboard voltage.',
        'How to read the starter <b>control drawing</b>: latch, overload contact, interlocks, local / remote, e-stop and remote stop wiring.',
        'Star-delta timer setting and the effects of too short or too long a time; open vs closed transition.',
        'Soft starter settings (initial voltage, ramp, current limit, kick start, soft stop, motor FLC) and where the parameter list is kept.',
        'Contactor categories <b>AC-3 / AC-4</b> and why a replacement contactor must have the right category rating.',
        'Overload relay <b>trip class</b>, setting at motor nameplate FLC (FLC / √3 when in the delta phase circuit), reset mode and phase-loss function.',
        'Type 1 / type 2 coordination – use the maker’s coordination tables when replacing fuses, breakers, contactors or overloads.',
        'Which motors restart automatically after a blackout and the PMS sequential restart order.',
        'IEEE 43 test voltages, the 40 °C base, minimum IR and PI values, and the need for trending.',
        'Always disconnect electronics before megger tests and discharge the winding afterwards.']) +
      `<p>See also ${A('motor.html', 'Motors calculator')}, ${A('insulation.html', 'Earthing &amp; Insulation')}, ${A('instruments.html', 'ETO Instruments (megger)')} and ${A('vfd.html', 'VFDs & Drives')}.</p>` + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & testing', () =>
      TB(['Interval (common practice – confirm with maker / PMS / class)', 'Task'], [
        ['Each watch / daily', 'Running motors: current within FLC, no unusual noise, smell or heat; starter panel alarms and indications normal'],
        ['Periodically (planned maintenance)', 'Test emergency stops and remote stops; test standby-pump changeover and interlocks'],
        ['Periodically (planned maintenance)', 'Inspect contactors: contact wear, coil condition, arc chutes, mechanical interlock; tighten terminals (thermographic survey where available)'],
        ['Periodically (planned maintenance)', 'Check overload relay setting against motor FLC and trip class; test the relay with its test button or a current injection set'],
        ['Periodically (planned maintenance)', 'Soft starters: clean heatsink and fans, check bypass contactor, read the fault / event log, back up the parameters'],
        ['Periodically and after any wetting / overhaul', 'Insulation resistance test of motor and cable to IEEE 43; record and trend'],
        ['After a motor trip or burnt-out motor', 'Find the cause before restart: overload setting, phase loss, mechanical load, insulation test'],
        ['After replacing a starter component', 'Confirm category rating and coordination with maker’s tables; function test of control and protection']]) +
      L([
        'Keep space heaters of idle motors working – they keep the winding above dew point and help maintain insulation resistance.',
        'Record the as-found and as-left overload settings and soft starter parameters.']) + NOTE
    ],
    ['trouble', '🧰', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely causes', 'Checks / actions'], [
        ['Motor will not start, contactor does not pull in', 'No control supply, control fuse blown, stop / e-stop / interlock open, overload tripped, local / remote selector in wrong position', 'Follow the coil circuit on the drawing and measure the voltage step by step'],
        ['Contactor pulls in but drops out when start button released', 'Latch (seal-in) auxiliary contact faulty or wiring loose', 'Check the auxiliary NO contact and its wiring'],
        ['Contactor chatters or hums', 'Low control voltage, dirty magnet faces, broken shading ring, coil wrong voltage', 'Measure coil voltage during pull-in; inspect magnet; check coil rating'],
        ['Overload trips during start', 'Trip class too low for the start time, setting below FLC, heavy load, low supply voltage', 'Check setting against nameplate; measure start current and time; confirm trip class with motor maker'],
        ['Overload trips while running', 'Real overload, phase loss, voltage unbalance, mechanical problem, wrong setting', 'Measure all three phase currents and voltages; check the driven machine'],
        ['Star-delta: large current peak at change-over', 'Timer too short, motor not near full speed, open-transition transient', 'Check timer setting and acceleration time; consider maker’s advice'],
        ['Star-delta: motor runs in star, does not change over', 'Timer or delta contactor fault, interlock contact faulty', 'Check timer output, delta coil circuit and star contactor NC interlock'],
        ['Soft starter trips on excessive start time or current limit', 'Current limit too low, initial voltage too low, load torque too high', 'Review settings with maker’s manual; check load and valves'],
        ['Soft starter thyristor / power fault', 'Shorted or open SCR, megger applied without disconnecting, supply transient', 'Follow maker’s fault code procedure; test power section as per maker'],
        ['Contactor contacts welded', 'Short-circuit (type 2 accepts light welding), inching / plugging beyond AC-3 rating, undersized contactor', 'Replace contacts / contactor; check category and coordination'],
        ['Low insulation resistance on a motor', 'Moisture (heater off, wash-down, condensation), contamination, damaged winding or cable', 'Test motor and cable separately; clean and dry; retest and compare with IEEE 43 minimum and history'],
        ['Motor does not restart after blackout', 'Latched control (by design), not in sequential-restart list, restart permissive missing', 'Check drawing and PMS restart list before changing anything']]) + NOTE
    ],
    ['refs', '📚', 'References', () =>
      TB(['Document', 'What this guide uses it for'], [
        ['IEEE 43-2013 – Recommended Practice for Testing Insulation Resistance of Electric Machinery', 'Test voltages, 1-min and 10-min readings, PI, minimum IR and PI values, correction to 40 °C'],
        ['IEC 60947-4-1 – Low-voltage switchgear and controlgear: contactors and motor-starters (electromechanical)', 'Utilisation categories AC-1 to AC-4, overload relay trip classes and limits, phase-loss sensitivity, type 1 / type 2 coordination'],
        ['IEC 60947-4-2 – Low-voltage switchgear and controlgear: semiconductor motor controllers and starters (AC)', 'Soft starters, utilisation categories AC-53a and AC-53b'],
        ['IEC 60034-1 – Rotating electrical machines: rating and performance', 'Motor rating and thermal classes referred to by the PI values']]) +
      `<p>Class rules (of the vessel’s classification society), SOLAS and the makers’ manuals give the requirements for automatic restart, emergency stops, voltage dip limits and acceptance values for each vessel.</p>` + NOTE
    ]
  ];
  ETO.page({
    title: 'Motor Starters & Insulation Testing (Guide)', icon: '🔌', accent: '#16a34a',
    subtitle: 'What the ETO should know about motor starters and insulation testing – DOL, star-delta, auto-transformer and soft starters, control circuits and interlocks, contactor categories, overload trip classes, coordination, IEEE 43 megger testing, trending and troubleshooting.',
    refs: ['IEEE 43-2013', 'IEC 60947-4-1', 'IEC 60947-4-2', 'IEC 60034-1'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
