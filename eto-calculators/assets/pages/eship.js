(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const X = (u, t) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}&nbsp;↗</a>`;
  const NOTE = `<p>Knowledge guide for ETOs. Ship figures come from owners, builders and suppliers and sometimes differ between sources – the differences are shown. Battery ships are approved case by case: the flag state, class rules (e.g. DNV Battery(Power) / Battery(Safety)) and the maker’s manuals govern.</p>`;
  const GP = '<p class="muted"><b>General practice:</b> the points in this list are common practice, not taken from a rule or one maker’s manual – your ship’s manuals govern.</p>';
  const RED = '#dc2626', AMB = '#d97706';
  const tc = (x, y, s, c, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" style="font-size:11.5px;font-weight:700;fill:${c}">${s}</text>`;
  const xx = (x, y, r = 10) => `<path d="M${x - r} ${y - r}l${2 * r} ${2 * r}M${x + r} ${y - r}l${-2 * r} ${2 * r}" stroke="${RED}" stroke-width="3"/>`;

  // ---------- Figure 1: all-electric single line (tap) ----------
  const F1 = () => { const D = ETO.D;
    let s = D.box(300, 16, 160, 44, 'Charging inlet', 'shore plug / socket', 'ci') + D.w('380,60 380,80') +
      D.box(300, 80, 160, 44, 'Charging converter', 'transformer / rectifier', 'cc') + D.w('380,124 380,150') + D.dot(380, 150) + D.w('200,150 560,150') +
      D.brk(200, 150, 200, 'ka') + D.brk(560, 150, 200, 'kb') +
      D.box(30, 96, 130, 46, 'Hotel inverter A', 'AC ship service', 'ha') + D.brk(135, 142, 200, 'qh') + D.dot(135, 200) +
      D.box(600, 96, 130, 46, 'Hotel inverter B', 'AC ship service', 'hb') + D.brk(625, 142, 200, 'qh') + D.dot(625, 200) +
      D.bush(30, 350, 200, 'busa', '', 'Bus A') + D.hbrk(350, 410, 200, 'bt') + D.bush(410, 730, 200, 'busb') + D.t(730, 191, 'Bus B', 'lb', 'end') +
      D.dot(200, 200) + D.dot(560, 200) +
      D.brk(105, 200, 250, 'qb') + D.dot(105, 200) + D.box(40, 250, 130, 46, 'Battery room 1', 'strings + BMS', 'ba') +
      D.brk(255, 200, 250, 'qd') + D.dot(255, 200) + D.box(190, 250, 130, 46, 'Propulsion drive 1', 'inverter', 'da') + D.w('255,296 255,314') + D.mot(255, 330, '', 'ma') +
      D.brk(505, 200, 250, 'qd') + D.dot(505, 200) + D.box(440, 250, 130, 46, 'Propulsion drive 2', 'inverter', 'db') + D.w('505,296 505,314') + D.mot(505, 330, '', 'mb') +
      D.brk(655, 200, 250, 'qb') + D.dot(655, 200) + D.box(590, 250, 130, 46, 'Battery room 2', 'strings + BMS', 'bb');
    return ETO.fig({ id: 'esl', title: 'All-electric ship – no generators, two battery groups on a split bus (typical)', w: 760, h: 360, minw: 620, svg: s,
      keys: {
        ci: ['Charging inlet', 'Ship side of the shore charging connection – a manual plug or an automatic plug / robot-arm socket. Shore connection standards: IEC/IEEE 80005-1 (high voltage) and 80005-3 (low voltage) (ABB). See the Shore charging section.'],
        cc: ['Charging converter', 'Brings shore power to the battery bus voltage. Where it sits (ship or shore) depends on the design (general practice).'],
        qb: ['Battery breaker', 'Between each battery group and its bus, so a bus fault can be isolated from the battery feeding it, and the battery from the bus (typical – the protective device type is the maker’s design).'],
        qd: ['Propulsion feeder breaker', 'Isolates a faulty drive from the bus (typical).'],
        qh: ['Hotel feeder breaker', 'Isolates a faulty hotel inverter from the bus (typical).'],
        ka: ['Charging breaker A', 'Charges bus A and its battery group.'], kb: ['Charging breaker B', 'Charges bus B and its battery group.'],
        busa: ['Bus A', 'One half of the main switchboard. With no generators the batteries are the main power source.'],
        busb: ['Bus B', 'Other half. Splitting batteries and buses gives redundancy instead of extra generators: Yara Birkeland has eight separate battery rooms (Leclanché); Ellen has two battery rooms of 10 strings each (Ship Technology).'],
        bt: ['Bus-tie', 'Open or closed per the ship’s redundancy concept. Bus layouts and DC/AC architectures: see Hybrid Power.'],
        ba: ['Battery room 1', 'Battery strings with their BMS. Without engine back-up, considerably more battery capacity may be needed to cover charging problems, extreme cold, higher heating demand and Safe Return to Port (Deltamarin Q&A). Battery safety: see Lithium-ion Battery Systems.'],
        bb: ['Battery room 2', 'Independent second group. DNV assigns Battery(Power) or Battery(Safety) to battery installations (DNV-RU-SHIP Pt.6 Ch.2); Battery(Power) applies where battery energy counts toward redundancy (DNV).'],
        ha: ['Hotel inverter A', 'Makes AC for ship service loads from the bus.'], hb: ['Hotel inverter B', 'Second hotel supply from bus B.'],
        da: ['Propulsion drive 1', 'Inverter driving propulsion motor 1. Ampere: two electric motors driving Azipull thrusters (ship-technology.com).'],
        db: ['Propulsion drive 2', 'Second drive on bus B.'],
        ma: ['Propulsion motor 1', 'See Electric Motors and the Thrusters guides.'], mb: ['Propulsion motor 2', 'Second motor.'] } }); };

  // ---------- Figure 2: state of charge over a crossing (stepper) ----------
  const F2 = () => { const D = ETO.D;
    let s = `<line class="w" x1="60" y1="30" x2="60" y2="260"/><line class="w" x1="60" y1="260" x2="730" y2="260"/>` +
      D.t(52, 44, '100 %', 'bs', 'end') + D.t(52, 264, '0 %', 'bs', 'end') + D.t(395, 286, 'time →', 'bs') +
      D.hs('soc', D.t(20, 150, 'SoC', 'bl')) +
      D.hs('res', `<line x1="60" y1="215" x2="730" y2="215" stroke="${AMB}" stroke-width="2"/>${tc(725, 207, 'reserve', AMB, 'end')}`) +
      D.w('90,70 330,170', 'p2') + D.w('330,170 380,170', 'p3') + D.w('380,170 460,72', 'p4') + D.w('460,72 700,172', 'p5') +
      D.dot(90, 70) + D.dot(330, 170) + D.dot(380, 170) + D.dot(460, 72) +
      D.hs('dep', D.t(90, 58, 'depart', 'bs')) + D.hs('arr', D.t(330, 190, 'arrive', 'bs')) + D.hs('chg', D.t(420, 190, 'charge at berth', 'bs', 'start')) +
      `<g data-v="m1">${tc(210, 150, 'crossing uses energy', AMB)}</g>` +
      `<g data-v="m2">${tc(355, 207, 'still above reserve', AMB)}</g>`;
    return ETO.fig({ id: 'esc', title: 'Energy per trip – battery state of charge (SoC) over one round (illustration, not to scale)', w: 760, h: 296, minw: 600, svg: s,
      steps: [
        { t: 'Depart charged', live: [], d: 'The ship leaves the berth with the charge it got while loading. Vessel charging can start the moment the ship docks, so the energy is spread over the whole berth time and the shore station rating can be lower (Wärtsilä).' },
        { t: 'Crossing – SoC falls', live: ['p2'], show: ['m1'], d: 'Propulsion and hotel loads draw energy. Example: Ampere uses about 150 kWh per crossing from a battery of about 1–1.1 MWh (IIMS; Siemens; Corvus) – derived: roughly 14–15 % of capacity per crossing.' },
        { t: 'Arrive – reserve kept', live: ['p3'], show: ['m2'], d: 'The ship must arrive with a reserve for weather, delays, cold, heating and a charging problem at the next berth. Design studies use e.g. 20 % SoC at end of discharge or ≥ 15 % before entering harbour – design assumptions, not class rules (MDPI ferry study; riverine ferry study). Your ship’s reserve comes from its approved design and operating manual.' },
        { t: 'Charge at berth', live: ['p4'], d: 'While cars and passengers load, the charger refills the battery – Ampere about 9–10 min (Corvus; Norled partners), Ellen about 20 min (Ship Technology).' },
        { t: 'Next crossing', live: ['p5'], d: 'The cycle repeats many times a day – Ampere makes 34 crossings a day (IIMS). Every cycle ages the cells, so usable capacity falls over the years; the plan must still work with an aged battery (see the Energy planning section).' }],
      keys: {
        soc: ['State of charge (SoC)', 'Stored energy as a percentage of present capacity, reported by the BMS.'],
        res: ['Reserve', 'Minimum SoC the ship should not go below in normal service – set by the design and operating manual, not a fixed number in a rule.'],
        dep: ['Departure', 'Charging stops and the plug disconnects before the ship leaves.'],
        arr: ['Arrival', 'Check the SoC against the plan – a trend of lower arrival SoC shows ageing, fouling or higher loads.'],
        chg: ['Charging at berth', 'Short, high-power charge every call.'] } }); };

  // ---------- Figure 3: automatic charging (stepper) ----------
  const F3 = () => { const D = ETO.D;
    let s = D.box(20, 40, 120, 44, 'Grid', 'local utility', 'gr', 'p4') + D.w('140,62 180,62', 'p4') +
      D.box(180, 40, 120, 44, 'Shore charger', 'transformer', 'sc', 'p4') + D.w('240,84 240,130', 'p4') + D.box(180, 130, 120, 44, 'Pier battery', 'buffer', 'pb', 'p4') +
      D.w('300,62 360,62', 'p4') + D.box(360, 40, 120, 44, 'Charging arm', 'robot / plug unit', 'arm', 'p3 p4') +
      D.hs('sh', `<rect class="blk" x="530" y="20" width="220" height="200" rx="9"/>${D.t(545, 208, 'Ship', 'bl', 'start')}`) +
      D.box(560, 40, 110, 44, 'Socket hatch', 'ship side', 'ht', 'p3 p4') + D.w('615,84 615,140', 'p4') + D.box(560, 140, 170, 44, 'Ship battery', 'via charging converter', 'sb', 'p4') +
      `<g data-v="ls">${D.w('480,48 560,48', '', 'dsh')}${D.t(505, 36, 'laser', 'bs')}</g>` +
      `<g data-v="pl">${D.w('480,72 560,72', 'p3 p4')}${D.dot(480, 72)}${D.dot(560, 72)}</g>` +
      `<g data-v="mo">${tc(690, 120, 'moored – secure', AMB)}</g>` +
      `<g data-v="dc">${tc(420, 120, 'disconnect, arm parked', AMB)}</g>`;
    return ETO.fig({ id: 'eac', title: 'Automatic charging at the berth – shore to ship (typical)', w: 760, h: 232, minw: 620, svg: s,
      steps: [
        { t: 'Ship moored', show: ['mo'], d: 'The ship berths. With automated mooring, the mooring units signal the plug-in unit when the ship is secure (Cavotec / Marine Link).' },
        { t: 'Laser finds the socket', show: ['mo', 'ls'], d: 'A laser sensor guides the connector to a hatch in the ship’s side (Cavotec). Cavotec’s PowerAdapt uses ultrasonic / radio, laser, RFID and inclination sensors as redundant positioning; ABB’s robot arm for Aurora and Tycho Brahe uses 3D laser positioning (Cavotec datasheet; ABB).' },
        { t: 'Plug connects', live: ['p3'], show: ['mo', 'pl'], d: 'The connector engages the ship socket. The system has two parts, one on the ship and one ashore (Cavotec). Connection and disconnection take less than 60 s for PowerAdapt (Cavotec datasheet).' },
        { t: 'Charging', live: ['p4'], show: ['mo', 'pl'], d: 'Power flows from shore to the ship battery. Where the grid is weak, a pier battery is charged slowly between calls and then helps charge the ship fast – used at both Ampere berths (Norled / Siemens).' },
        { t: 'Disconnect before departure', show: ['dc'], d: 'Charging stops, the plug withdraws and the arm parks before the ship leaves. Ellen’s charging arm on the ramp also follows the tide (Ship Technology).' }],
      keys: {
        gr: ['Grid', 'Local utility supply. Its limited capacity is why pier buffer batteries are used.'],
        sc: ['Shore charger', 'Shore transformer / converter. Cavotec also offers a DC Megawatt Charging System (MCS).'],
        pb: ['Pier buffer battery', 'Ampere: battery packs at both Lavik and Oppedal piers, one on board (Siemens via Norled sources).'],
        arm: ['Charging arm / plug unit', 'Automatic plug-in becomes necessary when calls are frequent, turnarounds short, or power above about 1 MW must be transferred quickly (Cavotec). Manual low-voltage plugs go up to about 600 A, about 450 kW (ABB).'],
        sh: ['Ship', 'Ship-side socket, cables, charging converter and battery.'],
        ht: ['Socket hatch', 'Ship-side receptacle the arm finds and connects to.'],
        sb: ['Ship battery', 'Charged within the BMS limits of current, voltage and temperature.'] } }); };

  // ---------- Figure 4: charging fault chain (stepper) ----------
  const F4 = () => { const D = ETO.D;
    let s = D.box(20, 58, 120, 44, 'Shore CB', 'shore breaker', 'scb', 'p1') + D.w('140,80 200,80', 'p1') +
      D.box(200, 58, 120, 44, 'Plug / socket', 'position contact', 'pg', 'p1') + D.w('320,80 370,80', 'p1') +
      D.box(370, 58, 110, 44, 'Ship CB', 'ship breaker', 'kcb', 'p1') + D.w('480,80 540,80', 'p1') +
      D.box(540, 58, 100, 44, 'Charger', 'converter', 'ch', 'p1') + D.w('640,80 660,80', 'p1') +
      D.box(660, 58, 90, 44, 'Battery', 'BMS', 'bt', 'p1') +
      D.w('80,102 80,172 240,172 240,102', '', 'dsh') + D.w('280,102 280,172 425,172 425,102', '', 'dsh') + D.hs('sl', D.t(250, 192, 'trip loop: ship ↔ shore', 'bs')) +
      D.box(520, 150, 140, 44, 'Ship monitoring', 'earth fault, BMS', 'mon') + D.w('520,172 425,172', '', 'dsh') + D.dot(425, 172) + D.w('705,102 705,172 660,172', '', 'dsh') +
      `<g data-v="fx">${xx(510, 80, 9)}${tc(510, 48, 'earth fault', RED)}</g>` +
      `<g data-v="op">${tc(80, 48, 'OPEN', AMB)}${tc(425, 48, 'OPEN', AMB)}</g>` +
      `<g data-v="al">${tc(590, 222, 'ALARM – charging stopped', RED)}</g>` +
      `<g data-v="ck">${tc(590, 222, 'ETO: find, fix, test, reset', AMB)}</g>`;
    return ETO.fig({ id: 'efc', title: 'Charging trip chain – earth fault while charging (typical – trip logic and interlocks are approved-design / maker specific)', w: 760, h: 236, minw: 620, svg: s,
      steps: [
        { t: 'Charging normal', live: ['p1'], d: 'Shore and ship breakers closed; the charging system’s own interlocks watch the connection (plug or arm position, communication, insulation) – what is monitored and how is set by the approved design and the maker. Here the plug’s position contact is part of the trip loop, so pulling the plug opens the loop. Only for a high-voltage shore supply (HVSC) does IEC/IEEE 80005-1 set pilot contacts (7.3.2), the earth contact (7.3.3) and bond monitoring (7.2.5); do not expect these on a charging arm or a DC charger.' },
        { t: 'Earth fault on the ship side', live: ['p1'], show: ['fx'], d: 'Insulation breaks down on a charging cable or in the converter. For an HV shore supply, IEC/IEEE 80005-1 requires earth fault protection, monitoring and alarm (8.2.2); a charging system follows its approved design. Other trips work the same way: lost plug or arm signal, lost communication, BMS limit (general practice).' },
        { t: 'Trip loop opens – both breakers trip', show: ['fx', 'op', 'al'], d: 'The trip loop opens and both the ship and the shore breakers open (typical – the trip times are in the approved design). For comparison, on an HV shore supply (HVSC only) IEC/IEEE 80005-1 requires the safety loop to open both breakers within 200 ms, with a safety-circuit current of at least 50 mA (amendment, as summarised by VDE). Charging stops and the alarm comes up on board.' },
        { t: 'ETO: find, fix, test', show: ['fx', 'op', 'ck'], d: 'Read the alarm log (which device tripped first), check insulation of the charging cable and converter, inspect plug contacts and the socket, test the safety loop, then reset per the procedure. Check the state of charge against the next trip before the ship sails (general practice).' }],
      keys: {
        scb: ['Shore breaker', 'Opens automatically when the safety loop opens.'],
        pg: ['Plug / socket', 'Its position contact is wired into the trip loop: pull the plug (or lose the arm) and the loop opens (typical, maker specific). On HVSC plugs (80005-1), pilot contacts show the plug is fully in and break first when it is pulled.'],
        kcb: ['Ship breaker', 'Opens together with the shore breaker.'],
        ch: ['Charging converter', 'Common place for insulation and cooling faults (general practice).'],
        bt: ['Battery + BMS', 'The BMS can request a charging stop on cell voltage or temperature limits (general practice). Battery faults: see Lithium-ion Battery Systems.'],
        sl: ['Trip loop', 'Loop through ship and shore equipment: open loop = both breakers open (typical, approved design). On an HV shore supply this is the safety loop required by IEC/IEEE 80005-1.'],
        mon: ['Ship monitoring', 'Earth fault / insulation monitoring and BMS alarms feed the trip loop and the alarm system (typical).'] } }); };

  const S = [
    ['overview', '🧭', 'Overview', () =>
      '<p>A fully electric (battery-electric) ship has no engines for propulsion: it sails on batteries and recharges from shore. Norway alone had 111 electric car and passenger ferries in service in August 2026 (Business Norway – the count may include plug-in hybrids). EMSA counts more than 800 battery ships worldwide, 60 % in Europe (EMSA BESS guidance, 2023 – battery ships of all kinds, not only fully electric).</p>' +
      L(['Real ships and their specifications.', 'The all-electric power system – no generators, redundancy by battery split.', 'Energy planning and range – energy per trip, reserves, ageing.', 'Shore charging – manual and automatic plug-in, pier buffer batteries.', 'Operation, faults and ETO checks.']) +
      `<p>Not repeated here: cells, BMS, thermal runaway and battery rooms (${A('liion.html', 'Lithium-ion Battery Systems')}), hybrid architectures, zero-emission mode and shore power rules (${A('hybrid.html', 'Hybrid Power, Batteries & Shore Power')}), and DC protection (${A('fuelcell.html', 'Fuel Cells & DC Grids')}).</p>` + NOTE
    ],
    ['ships', '⛴️', 'Real ships & specifications', () =>
      TB(['Ship', 'Type & route', 'Battery', 'Propulsion & charging', 'Notes'], [
        ['MF Ampere (Norled, Norway)', 'Car ferry, Lavik–Oppedal, 5.7 km, about 20 min; 34 crossings a day', 'About 1 MWh (Siemens) / 1,090 kWh (Corvus), about 10 t', 'Two electric motors driving Azipull thrusters; charges in about 10 min (Norled partners) / 9 min (Corvus); battery buffers at both piers', 'First battery-electric car ferry, in service February 2015. Length 80.8 m (Norled) or 76.4 m (Corvus); 120 cars, 350–360 passengers; about 150 kWh per crossing'],
        ['Ellen (Ærø, Denmark)', 'Ferry, Ærø–Als, 22 nautical miles', '4.3 MWh NMC (Leclanché): two battery rooms, 10 strings each, 2,150 kWh per room', 'Charging arm on the shore ramp follows the tide; about 20 min while loading', 'In service August 2019. Being re-batteried with a 3.2 MWh LTO system by Echandia: 15-year design life, over 20,000 cycles, about 25 min charging (Marine Log)'],
        ['Tycho Brahe & Aurora (ForSea, DK–SE)', 'Ferries, Helsingør–Helsingborg, about 4 km', '4,160 kWh each at conversion (ABB); Tycho Brahe later 6,400 kWh in the same space', 'Diesel ferries converted to battery by ABB, 2018; robot charging at both ports (ABB)', 'Upgrade doubled expected cell life from 5 to 10 years (ForSea). Conversion cost about SEK 300 million (Marine Log)'],
        ['China Zorrilla (Incat, for Buquebus)', 'Ro-pax catamaran, Buenos Aires–Colonia', 'More than 40 MWh, about 250 t of batteries; reported as four 10.29 MWh Corvus systems', 'Water-jets with 8 electric motors (Spanish press, not confirmed in English); charging 40 min (Baird) or 80 min with 15 MW chargers (Cronista) – sources differ', '130 m aluminium; 2,100 passengers, 225 vehicles; largest battery-electric ship; first commercial crossing October 2026'],
        ['Yara Birkeland (Yara, Norway)', 'Container ship, 120 TEU, 3,200 dwt', '6.8 MWh (Yara) / 6.7 MWh (Leclanché); eight separate battery rooms', '2 × 900 kW Azipull pods, 2 × 700 kW tunnel thrusters; eco 6–7 kn, max 15 kn (Yara)', '80 m × 15 m. Autonomy: see Autonomous Ships – MASS']]) +
      '<p class="muted">Sources are listed in the References tab. Where two sources give different figures both are shown.</p>' + NOTE
    ],
    ['power', '⚡', 'All-electric power system', () =>
      F1() +
      L([
        '<b>No generators</b> – the battery groups are the main source of power. Without engine back-up, considerably more battery capacity may be needed for charging problems, extreme cold, higher heating demand and Safe Return to Port requirements (Deltamarin expert Q&A).',
        '<b>Redundancy by splitting</b> – independent battery rooms and bus sections instead of a standby generator: Yara Birkeland eight battery rooms (Leclanché), Ellen two rooms × 10 strings (Ship Technology).',
        '<b>Class</b> – DNV-RU-SHIP Pt.6 Ch.2 gives the notations Battery(Power) and Battery(Safety) for battery installations; Battery(Power) applies where battery energy counts toward redundancy (DNV). Exact battery-only propulsion criteria: check the current DNV rule text for your ship.',
        '<b>EMSA guidance</b> – Guidance on the safety of battery energy storage systems on board ships (v1.0, November 2023), non-mandatory, to be used with the referenced industry standards (EMSA).',
        '<b>Architecture</b> – DC or AC bus, converters and modes are as for hybrid ships – see Hybrid Power.']) + NOTE
    ],
    ['energy', '📉', 'Energy planning & range', () =>
      F2() +
      L([
        '<b>Energy per trip</b> – the battery must cover the worst trip with margin. Ampere: about 150 kWh per crossing (IIMS) from about 1 MWh.',
        '<b>Reserve</b> – kept for weather, delays, cold, heating demand and a failed charge (Deltamarin). Studies use 20 % SoC at end of discharge or ≥ 15 % before harbour as design assumptions (MDPI; riverine ferry study) – your approved design sets the real figure.',
        '<b>Charge at every call</b> – charging starts as soon as the ship docks, spreading the energy over the berth time and lowering the needed shore rating (Wärtsilä).',
        '<b>Ageing</b> – capacity falls with cycles and years. A ferry study with a 1,107 kWh battery on 15 trips a day reached 80 % state of health after 6.5 years, so one replacement in 10 years (Aalborg University thesis). Tycho Brahe’s upgrade doubled expected cell life from 5 to 10 years (ForSea); Ellen’s new LTO battery is designed for 15 years and over 20,000 cycles (Marine Log).',
        '<b>State of health tests</b> – Corvus offers data-driven state-of-health testing accepted by DNV, using its monitoring portal for SoC, temperature and cycle data (Electric Hybrid Marine Technology; Corvus).']) +
      H('ETO energy checks') +
      L(['Log arrival SoC every trip – a falling trend means ageing, hull fouling or higher hotel load.', 'Compare charge time and energy received per call with the normal values.', 'Know the minimum SoC to sail and who decides when it is not reached.', 'Keep BMS cell temperatures and imbalance within the maker’s limits – cold batteries give less energy.']) + GP + NOTE
    ],
    ['charging', '🔌', 'Shore charging systems', () =>
      F3() +
      L([
        '<b>Manual or automatic</b> – manual low-voltage plug-in up to about 600 A, typically up to 450 kW (ABB). Automatic plug-in becomes necessary with frequent calls, short turnarounds or power above about 1 MW (Cavotec).',
        '<b>How automatic plugs find the ship</b> – mooring secure signal, then laser guidance to a hatch in the ship’s side (Cavotec); redundant positioning by ultrasonic / radio, laser, RFID and inclination sensors; connect / disconnect under 60 s (Cavotec PowerAdapt datasheet).',
        '<b>Pier buffer batteries</b> – where the local grid is weak, a battery on the pier is charged between calls and helps charge the ship (Ampere – Norled / Siemens).',
        '<b>Standards</b> – IEC/IEEE 80005-1 high-voltage and 80005-3 low-voltage shore connection (ABB) cover shore power supply. Wärtsilä notes that vessel charging is not yet standardised like normal shore power (AMP), so charging interlocks, trip times and procedures come from the approved design and the maker.',
        '<b>Power levels</b> – an ABB paper compares a 7.2 MW automatic and a 10.3 MW manual connection at 10 kV (ABB, single case study); China Zorrilla’s ports are reported with 15 MW chargers (Cronista).',
        '<b>DC charging</b> – Cavotec offers a DC Megawatt Charging System (MCS) from grid to ship inlet (Cavotec).']) + NOTE
    ],
    ['ops', '🛠️', 'Operation, faults & checks', () =>
      F4() +
      H('Fault-finding – symptom → likely causes → checks') +
      TB(['Symptom', 'Likely causes', 'Checks'], [
        ['Charging does not start', 'Plug or arm not fully connected, trip loop open, shore not ready, BMS not ready', 'Plug / arm position signal; trip loop status; shore panel; BMS alarms'],
        ['Charging trips during the call', 'Earth fault, lost plug / arm signal, converter fault, BMS limit, arm moved off the socket', 'Alarm log – first trip; insulation test; converter fault code; BMS log'],
        ['Charging slower than normal', 'Shore power limited, cells cold or hot, BMS derating, high cell imbalance', 'Shore setpoint; BMS temperature and imbalance; cooling system'],
        ['Arrival SoC lower every week', 'Battery ageing, higher hotel or propulsion load, hull fouling', 'SoC and energy trend; state-of-health report; load comparison'],
        ['Arm cannot find the socket', 'Dirty sensors or targets, hatch fault, ship not secured', 'Clean targets and sensors; hatch status; mooring status'],
        ['Earth fault alarm on the battery bus', 'Cable, converter or battery string insulation fault', 'Isolate section by section per the procedure (see Earth Fault Hunting)']]) +
      H('Routine ETO checks') +
      L(['Charging inlet / socket: contacts, seals, hatch movement, heaters.', 'Charging cable and converter: thermography during charging, cooling and filters.', 'Safety loop and emergency stop test at the interval in the maintenance system.', 'Insulation / earth fault monitor working and set correctly.', 'BMS alarms, cell temperatures and imbalance, battery room ventilation and cooling.', 'Spare plug contacts and fuses of the exact type on board.']) + GP + NOTE
    ],
    ['eto', '🎓', 'What to remember', () =>
      L([
        'Fully electric = batteries are the only main power source; recharge from shore at every call.',
        'Redundancy comes from split battery rooms and bus sections, not generators.',
        'Plan energy per trip with a reserve; the plan must still work with an aged battery.',
        'Automatic plug-in for frequent, short calls or above about 1 MW; manual plugs up to about 450 kW LV.',
        'Pier buffer batteries help where the grid is weak.',
        'Open safety loop = both ship and shore breakers open.',
        'Real ships: Ampere (≈1 MWh), Ellen (4.3 MWh → 3.2 MWh LTO), Tycho Brahe (6.4 MWh), Yara Birkeland (6.8 MWh), China Zorrilla (> 40 MWh).']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>Rules and references for the values and methods used here. Links open in a new tab; pages can move or change.</p>' +
      `<ol class="srcs">${SRC.map(([t, u]) => `<li>${X(u, t)}</li>`).join('')}</ol>`
    ]
  ];
  const SRC = [
    ['Norled – MF Ampere marks its 10th anniversary', 'https://www.norled.no/en/nyhet/mf-ampere-marks-its-10th-anniversary-a-world-first-that-started-a-green-revolution/'],
    ['IIMS – The first electric car ferry in the world starts work (Ampere)', 'https://www.iims.org.uk/the-first-electric-car-ferry-in-the-world-starts-work/'],
    ['Corvus Energy – MF Ampere case (1,090 kWh, size, charging time)', 'https://corvusenergy.com/?p=5433'],
    ['Ship Technology – Norled ZeroCat (Ampere) electric ferry', 'https://www.ship-technology.com/projects/norled-zerocat-electric-powered-ferry/'],
    ['Ship Technology – Ellen e-ferry (battery rooms, charging)', 'https://www.ship-technology.com/features/ellen-e-ferry/'],
    ['Marine Log – Ellen will get a new Echandia battery system', 'https://www.marinelog.com/news/pioneering-e-ferry-ellen-will-get-a-new-echandia-battery-system/'],
    ['ABB – ForSea completes conversion of the world’s largest battery ferries', 'https://new.abb.com/news/detail/10434/forsea-formerly-hh-ferries-group-completes-conversion-of-the-worlds-largest-battery-ferries-powered-by-abb'],
    ['ABB – ForSea reference (4,160 kWh scope)', 'https://new.abb.com/marine/marine-references/forsea'],
    ['ForSea – Tycho Brahe upgraded with the world’s largest battery pack (Danish)', 'https://www.mynewsdesk.com/dk/forsea/pressreleases/nu-er-tycho-brahe-opgraderet-med-verdens-stoerste-batteripakke-forsea-reducerer-co2-udslippet-med-mindst-70-procent-i-efteraaret-3211980'],
    ['Marine Log – Conversion to batteries creates world’s largest emissions-free ferries', 'https://www.marinelog.com/passenger/ferries/conversion-to-batteries-creates-worlds-largest-emissions-free-ferries/'],
    ['DNV – Pushing the boundaries of battery-electric ferry design (China Zorrilla)', 'https://www.dnv.com/expert-story/maritime-impact/pushing-the-boundaries-of-battery-electric-ferry-design/'],
    ['electrive – World’s largest electric ship enters commercial operation (2026)', 'https://www.electrive.com/2026/10/26/worlds-largest-electric-ship-enters-commercial-operation/'],
    ['Baird Maritime – Vessel review: China Zorrilla', 'https://www.bairdmaritime.com/amp/story/passenger/ro-pax/vessel-review-china-zorrilla-argentinas-buquebus-to-operate-worlds-largest-fully-electric-ferry'],
    ['Cronista – China Zorrilla (charging, 15 MW chargers, motors; Spanish)', 'https://www.cronista.com/informacion-gral/inauguraran-el-ferry-electrico-mas-grande-y-rapido-de-latinoamerica-conectara-dos-paises-y-hara-historia'],
    ['IEEE Spectrum – Electric boat / battery ferry (Incat Hull 096)', 'https://spectrum.ieee.org/electric-boat-battery-ship-ferry'],
    ['Yara – Yara Birkeland press kit (key figures)', 'https://www.yara.com/news-and-media/press-kits/yara-birkeland-press-kit/'],
    ['Leclanché – Yara Birkeland battery system (6.7 MWh, eight battery rooms)', 'https://www.newswire.ca/news-releases/yara-birkeland-world-s-first-100-electric-and-autonomous-e-container-ship-fully-powered-by-a-leclanche-battery-system-prepares-for-commercial-operation-887516454.html'],
    ['Business Norway – Norway showcases electric ferry technology (fleet count)', 'https://businessnorway.com/articles/norway-showcases-award-winning-electric-ferry-technology'],
    ['EMSA – Guidance on the safety of battery energy storage systems (2023)', 'https://www.emsa.europa.eu/newsroom/latest-news/item/5065-new-guidance-on-the-safety-of-battery-energy-storage-systems.html'],
    ['DNV – Battery and hybrid ships (Battery(Power) / Battery(Safety))', 'https://www.dnv.com/services/battery-and-hybrid-ships/'],
    ['Cyprus Shipping News – Expert Q&A: designing the battery-powered vessel (Deltamarin)', 'https://cyprusshippingnews.com/2026/12/04/qa-designing-the-battery-powered-vessel/'],
    ['MDPI – Model-based sizing of a shipboard BESS (Mediterranean ferry)', 'https://www.mdpi.com/2071-1050/18/14/7067'],
    ['ResearchGate – Optimization of electric propulsion systems for ferry vessels (riverine case study)', 'https://www.researchgate.net/publication/400555132_OPTIMIZATION_OF_ELECTRIC_PROPULSION_SYSTEMS_FOR_FERRY_VESSELS_A_CASE_STUDY_IN_RIVERINE_OPERATIONS'],
    ['Aalborg University – thesis on short-haul ferry battery ageing', 'https://projekter.aau.dk/projekter/files/840234092/Mate_Baditz_APEL4_thesis.pdf'],
    ['Electric Hybrid Marine Technology – Corvus state-of-health tests', 'https://www.electrichybridmarinetechnology.com/news/battery-technology/corvus-energy-develops-state-of-health-soh-tests-for-marine-battery-systems.html'],
    ['ABB – Shore connection (manual plug-in up to 600 A / 450 kW; 80005-1 / -3)', 'https://new.abb.com/news/detail/67905'],
    ['ABB – Electric passenger ferries (7.2 MW automatic vs 10.3 MW manual connection)', 'https://library.e.abb.com/public/2377c8c44d3d4f94a8a8d838e52541e5/Electric%20passenger%20ferries.pdf'],
    ['ABB – Shore connection detailed description (robot arm with 3D laser positioning, Aurora / Tycho Brahe)', 'https://library.e.abb.com/public/147a650bde744150a80220a55c88cc96/Detailed%20Description%20_%20Shore%20Connection.pdf'],
    ['Cavotec – Charging for electric vessels (automatic plug-in, MCS)', 'https://www.cavotec.com/industry/maritime/electric-vessels/charging'],
    ['Marine Link – Automated mooring and charging by Cavotec (sequence)', 'https://www.marinelink.com/news/automated-mooring-cavotec356464'],
    ['Cavotec – PowerAdapt datasheet (positioning sensors, < 60 s cycle)', 'https://pdf.directindustry.com/pdf/cavotec/shorepower-poweradapt/15903-1092665.html'],
    ['Wärtsilä – Shore power: charging', 'https://wartsila.com/marine/products/ship-electrification-solutions/shore-power/charging'],
    ['VDE – IEC/IEEE 80005-1 Ed.2.2 preview (contents, safety-loop amendment)', 'https://www.vde-verlag.de/iec-normen/preview-pdf/info_iecieee80005-1{ed2.2}en.pdf']
  ];
  ETO.page({
    title: 'Fully Electric Ships & Charging (Guide)', icon: '⛴️', accent: '#0891b2',
    subtitle: 'Battery-electric ships for the ETO: real ships and their specifications, the all-electric power system, energy planning and range, manual and automatic shore charging, charging faults and checks.',
    refs: ['IEC/IEEE 80005', 'EMSA BESS 2023', 'DNV Battery(Power)', 'Real ships'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
