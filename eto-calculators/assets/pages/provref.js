(function () {
  const { heading: H, stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const NOTE = '<p>General guidance for typical shipboard provision refrigeration plants. The flag State’s crew accommodation rules, class rules, refrigerant regulations, the maker’s manual and the company SMS always govern. Temperatures and sequences shown as “typical” are examples only.</p>';
  const SG = (pts, p) => `<polyline class="ar dash" data-p="${p}" points="${pts}" marker-end="url(#ah)"/>`;
  const DL = pts => `<polyline class="ar dash" points="${pts}"/>`;
  const SRC = [
    ['UK – Merchant Shipping (Crew Accommodation) Regulations 1997, SI 1997/1508, regulation 31 (cold store rooms and refrigerating equipment) and Schedule (lighting)', 'https://www.legislation.gov.uk/uksi/1997/1508/regulation/31/made'],
    ['UK MCA – MGN 481 (M) Amendment 1, MLC 2006 crew accommodation supplementary guidance, section 18 (cold store rooms)', 'https://assets.publishing.service.gov.uk/media/5aba5692e5274a1aa2d4188e/MGN_481_Amd_1_final.pdf'],
    ['IMO – Resolution MSC.339(91), amendments to the FSS Code chapter 9 (testing detectors in cold spaces, ships constructed on or after 1 July 2014)', 'https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/MSCResolutions/MSC.339(91).pdf']];

  // ---------- Figure 1 (new): cold room layout ----------
  const FIG1 = () => { const D = ETO.D;
    const room = (x, k, name, sub, frz) => {
      const c = frz ? '#2563eb' : '#0ea5e9';
      return D.hs(k, `<rect x="${x}" y="40" width="210" height="190" style="fill:color-mix(in srgb,${c} 10%,var(--card));stroke:currentColor;stroke-width:2"/>` + D.t(x + 105, 128, name, 'lb') + D.t(x + 105, 146, sub, 'bs'));
    };
    let s =
      room(20, 'frz', 'Freezer room', 'meat / fish', true) + room(250, 'chl', 'Chill room', 'dairy', false) + room(480, 'veg', 'Vegetable room', 'fruit / veg', false) +
      D.hs('lob', `<rect x="20" y="240" width="670" height="50" style="fill:color-mix(in srgb,#0ea5e9 5%,var(--card));stroke:currentColor;stroke-width:2"/>`) + D.t(355, 262, 'Lobby (cooled)', 'bs') +
      D.hs('pas', `<rect class="hit" x="20" y="300" width="670" height="70"/><path class="hull" fill="none" d="M20 300 H690 V370 H20 Z"/>`) + D.t(120, 352, 'Passageway / galley', 'bs');
    [[20, 'ev1'], [250, 'ev2'], [480, 'ev3']].forEach(([x, k]) => { s += D.hs(k, `<rect x="${x + 40}" y="52" width="130" height="26" rx="4" class="sym"/>`) + D.t(x + 105, 70, 'air cooler', 'bs'); });
    s += D.hs('dh', `<rect x="105" y="224" width="40" height="12" rx="2" style="fill:#f59e0b;stroke:#b45309;stroke-width:1.4"/>`) +
      D.hs('dr2', `<rect x="335" y="224" width="40" height="12" rx="2" class="sym"/>`) + D.hs('dr3', `<rect x="565" y="224" width="40" height="12" rx="2" class="sym"/>`) +
      D.hs('ld', `<rect x="630" y="284" width="40" height="12" rx="2" class="sym"/>`) +
      D.hs('rl', `<circle cx="650" cy="318" r="8" fill="#dc2626" stroke="#7f1d1d" stroke-width="1.4"/>`) + D.t(630, 322, 'red light', 'bs', 'end');
    [[44, 'b1'], [274, 'b2'], [504, 'b3']].forEach(([x, k]) => { s += D.hs(k, `<circle cx="${x}" cy="200" r="8" fill="#dc2626" stroke="#7f1d1d" stroke-width="1.6"/><circle cx="${x}" cy="200" r="3" fill="#fff"/>`) + DL(`${x},208 ${x},276`) + D.dot(x, 276); });
    s += DL('44,276 775,276') + SG('775,276 775,298', 'a') + D.box(700, 300, 150, 56, 'Alarm', 'at a manned place', 'alm') +
      D.t(60, 192, 'alarm', 'bs', 'start') + D.t(290, 192, 'alarm', 'bs', 'start') + D.t(520, 192, 'alarm', 'bs', 'start');
    return ETO.fig({ id: 'lay', title: 'Provision cold rooms – typical layout (simplified, tap a part)', w: 860, h: 380, minw: 660, svg: s,
      keys: {
        frz: ['Freezer room', 'Typical about −18 to −25 °C. Needs defrost, a door frame heater and a drain line heater.'],
        chl: ['Chill / dairy room', 'Typical about 0 to +4 °C.'],
        veg: ['Vegetable / fruit room', 'Typical about +2 to +8 °C. Often off-cycle defrost.'],
        lob: ['Lobby', 'A cooled lobby reduces warm air entering the freezer. Access to a cold store room must be from a passageway, galley or pantry, or from another cold store room (SI 1997/1508 reg 31(4); MGN 481 18.2).'],
        pas: ['Passageway / galley', 'Where the cold rooms are entered from.'],
        ev1: ['Freezer air cooler', 'Evaporator with fans, defrost heaters in the fins and drip tray, and a heated drain line.'],
        ev2: ['Chill room air cooler', 'Evaporator with fans; defrost per the maker.'],
        ev3: ['Vegetable room air cooler', 'Evaporator with fans; defrost per the maker.'],
        dh: ['Freezer door with frame heater', 'Door frame heaters stop the door freezing shut. The door must be openable from inside: a means of releasing the door fastenings from the inside (SI 1997/1508 reg 31(7)).'],
        dr2: ['Chill room door', 'Means of releasing the door fastenings from the inside (reg 31(7)).'],
        dr3: ['Vegetable room door', 'Means of releasing the door fastenings from the inside (reg 31(7)).'],
        ld: ['Lobby door', 'Entry from the passageway.'],
        rl: ['Red warning light', 'A red warning light outside every cold store room or group of rooms, wired in the room lighting circuit – it is lit while the room lights are on (reg 31(7)).'],
        b1: ['Man-trapped alarm button (freezer)', 'Internal means of sounding an external alarm (reg 31(7)). Common practice: illuminated and placed low, next to the door, so it can be found in the dark.'],
        b2: ['Man-trapped alarm button (chill room)', 'Internal means of sounding an external alarm (reg 31(7)).'],
        b3: ['Man-trapped alarm button (vegetable room)', 'Internal means of sounding an external alarm (reg 31(7)).'],
        alm: ['Alarm at a manned place', 'The alarm must be heard where someone will respond – galley, ECR or bridge as designed. Test from inside each room.'] } });
  };

  // ---------- Figure 3 (new): defrost cycle ----------
  const FIG3 = () => { const D = ETO.D;
    const out = [['Liquid line solenoid', 'open = cooling', 'sol', 's', 30], ['Evaporator fans', '', 'fan', 'f', 110], ['Defrost heaters', 'coil + drip tray', 'htr', 'h', 190], ['Drain line heater', '', 'drn', 'd', 270]];
    let s = D.box(20, 150, 170, 70, 'Defrost controller', 'timer / clock', 'ctl') + D.w('190,185 245,185') + D.w('245,55 245,295') + D.dot(245, 185);
    out.forEach(([t, sub, k, p, y]) => { s += D.dot(245, y + 25) + D.w(`245,${y + 25} 300,${y + 25}`, p) + D.box(300, y, 210, 50, t, sub, k, p); });
    s += D.box(600, 190, 200, 50, 'Termination thermostat', 'on the coil', 'trm', 't') + SG('700,240 700,340 105,340 105,222', 't') + D.t(400, 334, 'end-of-defrost signal', 'bs') +
      ['COOLING', 'DEFROST START', 'HEATING', 'TERMINATED', 'DRIP TIME', 'FAN DELAY'].map((t, i) => `<g data-v="v${i}"><rect x="600" y="40" width="200" height="34" rx="6" style="fill:var(--card);stroke:var(--line-2)"/>` + D.t(700, 62, t, i === 0 ? 'lb' : 'warn') + `</g>`).join('');
    return ETO.fig({ id: 'dfr', title: 'Electric defrost of a freezer air cooler – typical sequence (the maker’s sequence governs)', w: 830, h: 360, minw: 640, svg: s,
      steps: [
        { t: 'Cooling', d: 'Normal operation: the room thermostat holds the liquid solenoid open and the fans blow room air through the cold coil. Frost slowly builds up on the fins.', show: ['v0'], live: ['s', 'f'] },
        { t: 'Defrost start', d: 'At the set time the controller closes the liquid solenoid and stops the fans. On a pump-down plant the compressor stops on the LP switch once all room solenoids are closed (see the pump-down drawing).', show: ['v1'], live: [] },
        { t: 'Heating', d: 'Defrost heaters in the coil and drip tray, and the drain line heater, are switched on. The ice melts and runs to the drain.', show: ['v2'], live: ['h', 'd'] },
        { t: 'Termination', d: 'When the coil reaches the termination thermostat setting the controller ends the defrost; a maximum defrost time is the back-up if the thermostat fails.', show: ['v3'], live: ['t', 'd'] },
        { t: 'Drip time', d: 'Heaters off. A short wait lets the remaining water drain before cooling starts (common practice – maker’s setting).', show: ['v4'], live: ['d'] },
        { t: 'Fan delay', d: 'The solenoid opens and the coil cools down first. The fans restart only after a delay, so water drops are not blown into the room and warm air is not pushed off the coil.', show: ['v5'], live: ['s'] }],
      keys: {
        ctl: ['Defrost controller', 'Starts defrost by timer or clock several times a day (typical), ends it on the termination thermostat or the maximum time. Electronic room controllers often include it.'],
        sol: ['Liquid line solenoid', 'Closed during defrost so no refrigerant enters the warm coil.'],
        fan: ['Evaporator fans', 'Stopped during defrost and restarted after the fan delay.'],
        htr: ['Defrost heaters', 'Electric elements in the coil fins and drip tray. An open element shows as low current – measure each heater.'],
        drn: ['Drain line heater', 'Keeps the defrost water drain from freezing. A failed drain heater leaves ice and water in the room.'],
        trm: ['Termination thermostat', 'Ends the defrost when the coil is clear. If it fails the defrost runs to maximum time – watch for long defrosts.'] } });
  };

  const FIG2 = () => { const D = ETO.D; return ETO.fig({ id: 'cpd', title: 'Provision plant compressor on pump-down control (typical)', w: 860, h: 380, minw: 680,
  svg: D.box(60, 260, 140, 50, 'Compressor', '', 'cp') + D.w('130,260 130,100') + D.pa('130,200 130,180', '') +
    D.dot(130, 225) + D.w('130,225 104,225') + D.hs('hp', `<circle class="sym" cx="92" cy="225" r="12"/>`) + D.t(92, 229, 'HP', 'bs') +
    D.box(60, 50, 140, 50, 'Condenser', 'sea water cooled', 'cd') + D.w('200,75 240,75') +
    D.box(240, 55, 100, 40, 'Receiver', '', 'rc') + D.w('340,75 372,75') + D.box(372, 60, 80, 30, 'drier', '', 'fd') + D.w('452,75 490,75') +
    D.box(490, 55, 110, 40, 'Liquid solenoid', '', 'sv', '', 'alt') + D.w('600,75 630,75') + D.box(630, 58, 60, 34, 'TXV', '', 'tx') + D.w('690,75 770,75') + D.pa('770,75 770,106', '') +
    D.box(700, 108, 140, 110, 'Evaporator', 'room air cooler', 'ev') + D.w('770,218 770,285 200,285') + D.pa('500,285 470,285', '') +
    D.dot(560, 285) + D.w('560,285 560,318') + D.hs('lp', `<circle class="sym" cx="560" cy="330" r="12"/>`) + D.t(560, 334, 'LP', 'bs') + D.pa('548,330 202,300', 'dash') +
    D.box(480, 150, 150, 44, 'Room thermostat', '', 'th') + D.pa('545,150 545,97', 'dash') +
    `<g data-v="sl"><rect x="470" y="22" width="140" height="22" rx="4" fill="var(--card)"/>` + D.t(540, 38, 'solenoid OPEN', 'lb') + `</g>` +
    `<g data-v="sc"><rect x="470" y="22" width="140" height="22" rx="4" fill="var(--card)"/>` + D.t(540, 38, 'solenoid CLOSED', 'warn') + `</g>` +
    `<g data-v="run">` + D.t(130, 340, 'RUNNING', 'lb') + `</g><g data-v="stp">` + D.t(130, 340, 'STOPPED (LP)', 'warn') + `</g><g data-v="sth">` + D.t(130, 340, 'STOPPED (HP)', 'warn') + `</g>` +
    `<g data-v="pf">` + D.t(380, 276, 'suction pressure falling', 'warn') + `</g><g data-v="pr">` + D.t(380, 276, 'suction pressure rising', 'lb') + `</g>` +
    `<g data-v="lpc">` + D.t(380, 276, 'LP cut-out reached', 'warn') + `</g>` +
    `<g data-v="hpt">` + D.t(146, 240, 'HP trip – manual reset', 'warn', 'start') + `</g>`,
  steps: [
    { t: 'Room cooling', d: 'The room thermostat opens the liquid line solenoid; the compressor runs.', show: ['sl', 'run'] },
    { t: 'Room at temperature', d: 'The thermostat closes the solenoid. The compressor keeps pumping refrigerant out of the evaporator.', show: ['sc', 'run', 'pf'] },
    { t: 'Pump-down complete', d: 'When all room solenoids are closed the suction pressure falls and the LP switch stops the compressor.', show: ['sc', 'stp', 'lpc'] },
    { t: 'Restart', d: 'The room warms, the thermostat opens the solenoid, suction pressure rises and the LP switch restarts the compressor – an anti-short-cycle timer may delay the restart.', show: ['sl', 'run', 'pr'] },
    { t: 'HP switch', d: 'Excessive discharge pressure (e.g. condenser cooling lost) trips the HP switch – usually manual reset. A stuck HP switch is a hidden failure: test it. Set-points are refrigerant- and maker-specific.', show: ['hpt', 'sth'] }],
  keys: {
    cp: ['Compressor', 'Raises pressure and temperature of the vapour. Motor thermistors, phase monitoring relay, oil pressure differential switch (reciprocating).'],
    hp: ['HP switch', 'Stops the compressor on excessive discharge pressure; usually manual reset.'],
    cd: ['Condenser', 'Rejects heat to sea water / fresh water; vapour condenses to liquid.'],
    rc: ['Receiver', 'Stores high-pressure liquid.'],
    fd: ['Filter drier / sight glass', 'Removes moisture and dirt; bubbles in the sight glass = possible shortage.'],
    sv: ['Liquid line solenoid valve', 'One per room, opened by the room thermostat.'],
    tx: ['Thermostatic expansion valve', 'Drops pressure and meters liquid into the evaporator, controlling superheat with a bulb on the suction line.'],
    ev: ['Evaporator (air cooler)', 'Refrigerant boils and absorbs heat from the room air; fans and defrost heaters.'],
    lp: ['LP switch', 'Pump-down control and low suction pressure protection – auto reset for pump-down.'],
    th: ['Room thermostat', 'Opens / closes the solenoid; high temperature alarm, typically with delay.'] } }); };
  const S = [
    ['overview', '🥩', 'Overview', () =>
      '<p>The <b>provision plant</b> keeps the crew’s food: freezer rooms for meat and fish, chill rooms for dairy, and vegetable rooms. It is a small refrigeration plant of its own, separate from the HVAC chiller. For the ETO it means compressors and their safety chain, room thermostats and solenoids, defrost heaters and timers, door and drain heaters, and the <b>man-trapped alarm</b>.</p>' +
      L([
        'UK rules for ships built from 1997 to 2014 required cold store rooms for perishable provisions on foreign-going ships of 1,000 tons and over (SI 1997/1508 reg 31(1)). The current UK guidance under MLC 2006 is MGN 481 section 18.',
        'Refrigeration cycle, refrigerants, compressor starting and protection: ' + A('chiller.html', 'Chiller &amp; Refrigeration Plant') + '.',
        'Small sealed compressor with start relay, PTC or capacitor: ' + A('singlephase.html', 'Single-Phase Motors') + '.',
        'Galley equipment: ' + A('galley.html', 'Galley Equipment') + '. Refrigerated cargo containers: ' + A('reefer.html', 'Reefer Containers') + '.']) + NOTE
    ],
    ['rooms', '🚪', 'Cold rooms & layout', () =>
      FIG1() +
      TB(['Room', 'Typical temperature', 'Notes'], [
        ['Meat / fish freezer room', 'Typical about −18 to −25 °C', 'Defrost needed; door and drain heaters'],
        ['Vegetable / fruit room', 'Typical about +2 to +8 °C', 'Often off-cycle defrost'],
        ['Dairy / chill room', 'Typical about 0 to +4 °C', 'Some plants use electric defrost'],
        ['Lobby / handling room', 'Typical cooled, above freezing', 'Reduces warm air entering freezers']]) +
      H('Rules for the rooms') + L([
        'Cold store rooms must be easy to clean and big enough for the crew size and the time between storing (reg 31(3); MGN 481 18.1).',
        'Access from a passageway, galley or pantry, or from another cold store room (reg 31(4); MGN 481 18.2).',
        'The refrigerating equipment must be able to hold a maximum temperature suitable for what each room stores (reg 31(6)).',
        'Lighting in dry and cold store rooms: 100 lux at the general measurement points, arranged to light the shelves (SI 1997/1508 Schedule).',
        'Fire detectors in cold spaces such as refrigerated compartments, on ships built on or after 1 July 2014, must be tested with procedures suited to those locations (FSS Code ch. 9, as amended by MSC.339(91)).']) + NOTE
    ],
    ['plant', '❄️', 'Plant & pump-down control', () =>
      FIG2() +
      `<p>🧊 See a semi-hermetic compressor in 3D, cut open: ${A('refcomp3d.html', 'Refrigeration Compressor 3D Model')}.</p><p>🧊 The same idea as in the liquid line solenoid valves, shown with a water valve: ${A('solenoid3d.html', 'Solenoid Valve 3D Model')}.</p>` + H('Plant arrangement') + L([
        'Usually <b>two compressors</b> (duty / standby, sometimes both running at high load) with a common condenser or one each, cooled by sea water or the central cooling system.',
        'Each room has an evaporator (air cooler) with <b>fans</b>, a <b>liquid line solenoid valve</b> controlled by the room thermostat, and an expansion valve.',
        'The compressor runs on <b>pump-down</b>: when all room solenoids close, suction pressure falls and the LP switch stops the compressor; it restarts when pressure rises.',
        'Room temperature recording and a high temperature alarm (typically with a delay) are used for food safety.']) +
      H('Machinery space') + L([
        'Cold store rooms are served by refrigerating machinery, either separate or self-contained (MGN 481 18.3).',
        'Separate machinery is in a space divided from the crew accommodation, adequately ventilated, entered where practicable by a hinged door from an open deck. If that door opens into the accommodation it must be steel, gastight and self-closing (reg 31(5)).',
        'UK 1997 rules banned refrigerating machinery using ammonia or methyl chloride in these plants (reg 31(8)).',
        'Compressor starting, crankcase heaters, safety switches and set-points: ' + A('chiller.html', 'Chiller &amp; Refrigeration Plant') + '.']) + NOTE
    ],
    ['defrost', '🧊', 'Defrost', () =>
      FIG3() +
      L([
        '<b>Electric defrost</b>: heaters in the cooler fins and drip tray. <b>Hot-gas defrost</b>: hot discharge gas is sent through the coil instead – check the maker’s valve sequence.',
        'Started by a timer or controller several times per day (typical); ended on time or by the defrost termination thermostat.',
        'Fans stop during defrost and restart after a fan delay, so water drips off before air is blown.',
        '<b>Drain line heaters</b> keep the defrost water drain from freezing; <b>door frame heaters</b> stop freezer doors freezing shut.',
        'Rooms above freezing often use off-cycle defrost (typical): the fans keep running with the solenoid closed and room air melts the frost.',
        'Common practice: if defrosts get longer or ice builds up, measure each heater’s current and check the termination thermostat before changing timer settings.']) + NOTE
    ],
    ['mantrap', '🆘', 'Man-trapped alarm & doors', () =>
      H('What the rules require') + L([
        'Every cold store room: an <b>internal means of sounding an external alarm</b>, and a <b>means of releasing the door fastenings from the inside</b> (SI 1997/1508 reg 31(7)).',
        'A <b>red warning light</b> outside every cold store room or group of rooms, in the room lighting circuit (reg 31(7)).',
        'Other administrations and standards have similar rules – for example US 46 CFR 113.45 (alarm operable from inside at the exit, sounding at a manned place), Norway’s 2017 MLC regulations, and EN 378 for land cold rooms (from search results – not checked against the texts).']) +
      H('Good practice for the ETO') + L([
        'Push button inside each room next to the door, low down and illuminated, so it can be found in the dark and in cold-weather clothing (common practice).',
        'The alarm sounds where someone will respond – galley, ECR or bridge – and is clearly identified (common practice).',
        'Test from inside each room on a fixed schedule and after any work on the circuit; record the test (common practice – company procedure).',
        'Check the inside door release works and is not blocked by stores or ice.',
        'A failed man-trapped alarm or a door that cannot be opened from inside has caused fatalities – treat any fault as urgent.']) + NOTE
    ],
    ['alarms', '🚨', 'Controls & alarms', () =>
      TB(['Item', 'Function', 'Where shown / action'], [
        ['Room thermostat / controller', 'Opens and closes the room’s liquid solenoid; may run defrost', 'Local; settings per the maker'],
        ['Cold room high temperature', 'Door open, defrost fault, compressor or fan failure', 'Galley / ECR / IAS, typically with a delay'],
        ['Man-trapped alarm', 'Person inside a cold room pressed the button', 'Galley / bridge / ECR as designed'],
        ['Compressor trips (HP, LP, oil, motor)', 'Safety chain – see the chiller guide', 'Local panel, IAS'],
        ['Refrigerant leak detector', 'Leak in the plant room', 'Local, IAS; may start extraction'],
        ['Temperature recording', 'Food safety record', 'Logged daily or by the controller']]) +
      L(['Temperature sensors (NTC, PTC, Pt100): ' + A('tempsensors.html', 'Temperature Sensors') + '.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance', () =>
      TB(['Interval (typical)', 'Task'], [
        ['Daily', 'Room temperatures and log, compressor running hours and starts, alarm list'],
        ['Weekly', 'Ice build-up on coolers and defrost operation, door seals and frame heaters, drain lines'],
        ['Monthly', 'Test man-trapped alarm from inside every room, high temperature alarms, inside door release; measure defrost, door and drain heater currents'],
        ['3-monthly', 'Room sensors against a reference thermometer; fan motors and bearings'],
        ['Yearly', 'Insulation resistance of fan motors and heaters (per maker), controller parameter backup, terminals tightened (isolated)']]) +
      L(['Intervals are common practice – follow the maker and company PMS: ' + A('maintenance.html', 'Preventive Maintenance &amp; Spares') + '.']) + NOTE
    ],
    ['trouble', '🔧', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely causes', 'Checks / actions'], [
        ['High temperature in cold room', 'Door left open, fans stopped, evaporator iced, solenoid fault, compressor trips, sensor fault', 'Check door, fans, ice, thermostat / sensor, solenoid coil, compressor status'],
        ['Ice build-up / defrost failure', 'Defrost timer or controller fault, heater open circuit, termination thermostat fault, drain heater failed', 'Measure heater currents / resistance, check timer output and termination sensor, clear drain'],
        ['Water or ice on the floor under the cooler', 'Drain line heater failed, drain blocked', 'Check drain heater current, clear the drain'],
        ['Freezer door freezes shut', 'Door frame heater failed, seal damaged', 'Measure heater, check supply and seal'],
        ['Room too cold (chill / veg)', 'Solenoid stuck open, thermostat fault or setting', 'Check solenoid coil and valve, thermostat'],
        ['Compressor short cycling', 'Leaking room solenoid, LP differential too small, low charge', 'See the chiller guide troubleshooting'],
        ['Man-trapped alarm not working', 'Lamp / button fault, cable damage, alarm unit fault', 'Test from inside each room, repair immediately – safety-critical']]) +
      L(['Compressor and safety chain faults: ' + A('chiller.html', 'Chiller &amp; Refrigeration Plant') + '.']) + NOTE
    ],
    ['safety', '⚠️', 'Safety', () =>
      L([
        'Never let anyone work alone in a freezer room without someone outside knowing (common practice).',
        'A large refrigerant leak in a cold room or plant room makes it a dangerous space – refrigerants are heavier than air and displace oxygen. Ventilate and test the atmosphere before entry.',
        'Isolate and lock off before working on coolers: defrost heaters and fans may be on separate supplies, and the defrost timer can switch heaters on.',
        'Ice and water make floors slippery; clear ice before working at the cooler.',
        'Keep a spare thermostat, contactor, solenoid coil, defrost heater and timer on board for critical provision plant items (common practice).']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'Which rooms, coolers, solenoids and heaters are on each circuit, and where the plant panel is.',
        'The pump-down principle, and why a leaking room solenoid makes the compressor short-cycle.',
        'The defrost sequence: start, heaters, termination, drip time, fan delay.',
        'Man-trapped alarm circuits, where they sound, and how to test them from inside each room.',
        'Door frame and drain line heaters: where they are fed from and their normal current.',
        'The controller settings list and a backup of the parameters.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>Documents used to check the facts on this page. The UK 1997 regulations apply to UK ships whose crew accommodation was built or altered from 11 July 1997 to 6 August 2014; other ships follow their own flag rules. Temperatures and maintenance intervals are typical values from practice. Links open in a new tab; pages can move or change.</p>' + sourceList(SRC)
    ]
  ];
  ETO.page({
    title: 'Provision Refrigeration (Guide)', icon: '🥩', accent: '#0ea5e9',
    subtitle: 'Provision cold rooms for the ETO: room layout and temperatures, plant and pump-down control, electric defrost sequence, door and drain heaters, man-trapped alarm and inside door release (SI 1997/1508 reg 31, MGN 481), controls and alarms, maintenance, troubleshooting and safety.',
    refs: ['SI 1997/1508 reg 31', 'MGN 481 s.18', 'FSS Code ch. 9 (MSC.339(91))'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
