(function () {
  const { heading: H, stepList: L, table: TB, pageLink: A } = ETO.ui;
  const FIG2 = () => { const D = ETO.D; return ETO.fig({ id: 'peak', title: 'Peak shaving – the battery smooths the engine load (qualitative)', w: 720, h: 280, minw: 560,
  svg: (() => { const pts = '60,170 100,160 130,95 160,100 190,165 230,185 260,178 290,85 320,75 350,165 400,195 440,190 470,120 500,105 530,175 580,188 640,160'; const poly = pts + ' 640,140 60,140';
    return `<defs><clipPath id="cpU"><rect x="0" y="0" width="720" height="140"/></clipPath><clipPath id="cpD"><rect x="0" y="140" width="720" height="140"/></clipPath></defs>` +
      D.hs('dis', `<polygon class="dis" clip-path="url(#cpU)" points="${poly}"/>`) + D.hs('chg', `<polygon class="chg" clip-path="url(#cpD)" points="${poly}"/>`) +
      `<path class="ax" d="M50 20V240H660"/>` + D.t(44, 32, 'power', 'bs', 'end') + D.t(660, 262, 'time →', 'bs', 'end') +
      D.hs('load', `<polyline class="crv" stroke="currentColor" points="${pts}"/><polyline class="hitp" points="${pts}"/>`) + D.t(330, 66, 'consumer load', 'lb') +
      D.hs('gen', `<path class="crv c3 dsh" d="M60 140H640"/><path class="hitp" d="M60 140H640"/>`) + D.t(648, 144, 'engines', 'lb', 'start') +
      D.t(150, 82, 'battery discharges', 'bs') + D.t(420, 210, 'battery charges', 'bs'); })(),
  keys: {
    load: ['Consumer load', 'Cranes, winches, thrusters and DP give a fluctuating load.'],
    gen: ['Engine (generator) output', 'Held steady by the EMS at an efficient load point – less wear, fuel and emissions.'],
    dis: ['Battery discharging', 'Above the engine line the battery supplies the peak.'],
    chg: ['Battery charging', 'Below the line the spare engine power recharges the battery.'] } }); };
  const FIG3 = () => { const D = ETO.D; return ETO.fig({ id: 'bess', title: 'Battery ESS – from cell to switchboard', w: 780, h: 300, minw: 620,
  svg: D.box(20, 80, 80, 70, 'Cell', 'LFP / NMC', 'cell', '', 'grn') + D.arrow(100, 115, 125, 115) +
    D.hs('mod', `<rect class="blk grn" x="128" y="60" width="130" height="110" rx="9"/>${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${142 + (i % 3) * 36}" y="${76 + Math.floor(i / 3) * 34}" width="28" height="26" rx="3" fill="none" stroke="currentColor"/>`).join('')}${D.t(193, 160, 'Module', 'bl')}`) + D.arrow(258, 115, 283, 115) +
    D.hs('rack', `<rect class="blk grn" x="286" y="40" width="120" height="150" rx="9"/>${[0, 1, 2, 3].map(i => `<rect x="300" y="${52 + i * 26}" width="92" height="20" rx="3" fill="none" stroke="currentColor"/>`).join('')}${D.t(346, 178, 'String / rack', 'bl')}`) +
    D.w('406,115 430,115') + D.hbrk(430, 500, 115, 'cont') + D.t(465, 95, 'contactors / fuse', 'bs') + D.w('500,115 520,115') +
    D.box(520, 85, 120, 60, 'Converter', 'DC ⇄ AC', 'conv', '', 'alt') + D.w('640,115 700,115') +
    D.hs('ac', `<rect class="hit" x="691" y="40" width="18" height="150"/><line class="bus" x1="700" y1="40" x2="700" y2="190"/>`) + D.t(708, 46, 'AC bus', 'zn', 'start') +
    D.box(128, 225, 278, 50, 'BMS', 'cell voltages, temperatures, SOC, SOH, balancing', 'bms', '', 'alt') + D.pa('193,170 193,223', 'dash') + D.pa('346,190 346,223', 'dash') + D.t(200, 205, 'measurements', 'bs', 'start') +
    D.box(520, 225, 120, 50, 'EMS / PMS', 'mode & set-point', 'ems') + D.pa('406,258 518,258', 'dash') + D.t(462, 274, 'power limits', 'bs') + D.pa('406,236 465,236 465,130', 'dash') + D.t(472, 200, 'trip', 'warn', 'start') + D.pa('580,225 580,147', 'dash') + D.t(588, 196, 'set-point', 'bs', 'start'),
  keys: {
    cell: ['Cell', 'LFP: more thermally stable, lower energy density. NMC: higher energy density, lower thermal stability. Follow the maker’s limits.'],
    mod: ['Module', 'Cells in series / parallel with voltage and temperature sensing.'],
    rack: ['String / rack', 'Modules in series to reach the DC voltage. Each string has its own contactors and protection.'],
    cont: ['String contactors / fuse', 'Opened by the BMS when limits are exceeded (voltage, temperature, current, internal faults).'],
    conv: ['Bidirectional converter', 'Charges and discharges within the power limits the BMS allows.'],
    bms: ['Battery management system', 'Receives cell voltages, temperatures and string current; opens the string contactors on a fault; sends power limits to the EMS. Cell monitoring, balancing, SOC and SOH estimation, power limits and protection.'],
    ems: ['EMS / PMS', 'Chooses the mode and sends the power set-point to the converter – never more than the BMS allows.'],
    ac: ['AC switchboard', 'Where the battery meets the generators and consumers.'] } }); };
  const FIG4 = () => { const D = ETO.D; return ETO.fig({ id: 'hvsc', title: 'HV shore connection (IEC/IEEE 80005-1) – main parts', w: 800, h: 270, minw: 640,
  svg: D.t(200, 26, 'SHORE', 'zn') + D.t(650, 26, 'SHIP', 'zn') + `<line x1="470" y1="15" x2="470" y2="84" stroke="currentColor" stroke-dasharray="4 6" opacity=".5"/><line x1="470" y1="186" x2="470" y2="246" stroke="currentColor" stroke-dasharray="4 6" opacity=".5"/>` +
    D.box(15, 85, 105, 50, 'Shore supply', 'grid / freq. conv.', 'sup', '', 'alt') + D.w('120,110 140,110') +
    D.box(140, 85, 100, 50, 'Transformer', 'galvanic isolation', 'str', '', 'alt') + D.w('240,110 255,110') + D.w('190,135 190,150') + D.res(190, 150, 185, 'ner', 'NER') + D.w('190,185 190,195') + D.earth(190, 195) +
    D.hbrk(255, 315, 110, 'sbk') + D.w('315,110 360,110') + D.dot(335, 110) + D.brk(335, 110, 165, 'ses', '', '', true) + D.earth(335, 165) +
    D.box(360, 92, 50, 36, 'Outlet', '', 'out') +
    D.hs('cab', `<path class="w thick" d="M410 110C440 110 440 160 470 160S500 110 530 110"/><rect class="hit" x="410" y="100" width="120" height="70"/>`) + D.t(470, 98, 'cable + plugs', 'bs') +
    D.box(530, 92, 50, 36, 'Inlet', '', 'inl') + D.w('580,110 640,110') + D.dot(605, 110) +
    D.brk(605, 110, 165, 'ses', '', '', true) + D.earth(605, 165) + D.hbrk(640, 700, 110, 'shbk') + D.w('700,110 740,110') +
    D.hs('msb', `<rect class="hit" x="731" y="50" width="18" height="140"/><line class="bus" x1="740" y1="50" x2="740" y2="190"/>`) + D.t(748, 56, 'MSB', 'zn', 'start') +
    D.hs('pilot', `<path class="w dsh" style="stroke:#8b5cf6" d="M285 122V205H385V128M410 122C440 122 440 174 470 174S500 122 530 122M555 128V205H670V122"/><rect class="hit" x="285" y="195" width="100" height="20"/><rect class="hit" x="555" y="195" width="115" height="20"/><rect class="hit" x="410" y="160" width="120" height="22"/>`) + D.t(478, 262, 'pilot loop: cable cores + plug contacts', 'bs') +
    D.hs('esd', `<path class="w dsh" style="stroke:#8b5cf6" d="M310 205V220M645 205V220"/><circle cx="310" cy="231" r="11" fill="#dc2626"/><circle cx="645" cy="231" r="11" fill="#dc2626"/>`) + D.t(310, 262, 'ESD', 'warn') + D.t(645, 262, 'ESD', 'warn'),
  keys: {
    sup: ['Shore supply', 'HV from the grid, with a frequency converter where grid and ship frequency differ.'],
    str: ['Shore transformer', 'Galvanic isolation for each ship connection; neutral earthed through a resistor per IEC/IEEE 80005-1.'],
    sbk: ['Shore circuit-breaker', 'Cannot close or is tripped if the safety loop is broken.'],
    ses: ['Earthing switch', 'On the cable side of each breaker (shore and ship), so the connection cable can be earthed. Interlocked: it cannot close on a live circuit, and the breaker cannot close while it is closed.'],
    out: ['Shore outlet (socket)', 'Part of the shore connection point.'],
    cab: ['Connection cable and plugs', 'Flexible HV cable with pilot / control cores and earth conductor (plugs and sockets to IEC 62613). The earth is connected first and disconnected last.'],
    inl: ['Ship inlet', 'Ship-side socket / inlet for the shore cable.'],
    shbk: ['Shore-connection circuit-breaker (ship)', 'With protection and measurement; transfer to / from ship generators via the MSB logic.'],
    msb: ['Main switchboard interface', 'Synchronising / transfer logic between shore supply and ship generators.'],
    ner: ['Neutral earthing resistor (NER)', 'The shore transformer neutral is earthed through a resistor (IEC/IEEE 80005-1) – limits earth-fault current and touch voltage.'],
    pilot: ['Safety / pilot loop (purple dashed)', 'Runs from the shore breaker through pilot cores in the cable and contacts in the plugs to the ship breaker. If a plug is not fully inserted or the loop is broken, shore and ship breakers cannot close or are tripped. Earth continuity is monitored too.'],
    esd: ['Emergency shutdown buttons', 'On ship and shore – trip the HV supply.'] } }); };
  // HV shore connection – connection sequence (stepper)
  const FIG5 = () => { const D = ETO.D; return ETO.fig({ id: 'hvsq', title: 'Connecting HV shore power – step by step (simplified)', w: 840, h: 300, minw: 660,
  svg: D.t(200, 26, 'SHORE', 'zn') + D.t(650, 26, 'SHIP', 'zn') + `<line x1="470" y1="15" x2="470" y2="88" stroke="currentColor" stroke-dasharray="4 6" opacity=".5"/><line x1="470" y1="236" x2="470" y2="292" stroke="currentColor" stroke-dasharray="4 6" opacity=".5"/>` +
    D.box(15, 90, 100, 50, 'Shore supply', 'grid / freq. conv.', 'sup', 'sh', 'alt') + D.w('115,115 135,115', 'sh') +
    D.box(135, 90, 100, 50, 'Transformer', 'galvanic isolation', 'str', 'sh', 'alt') + D.w('235,115 245,115', 'sh') +
    D.hbrk(245, 285, 115, 'sbk', 'sbk', 'cb') + D.w('285,115 360,115', 'cb') + D.dot(320, 115) + D.brk(320, 115, 170, 'ses', 'es1') + D.earth(320, 170) +
    D.box(360, 97, 50, 36, 'Outlet', '', 'out', 'cb') +
    D.hs('cab', `<path class="w thick" data-p="cb" d="M410 115C440 115 440 165 470 165S500 115 530 115"/><rect class="hit" x="410" y="100" width="120" height="70"/>`) + D.t(470, 100, 'cable + plugs', 'bs') +
    D.box(530, 97, 50, 36, 'Inlet', '', 'inl', 'cb') + D.w('580,115 660,115', 'cb') + D.dot(615, 115) + D.brk(615, 115, 170, 'ses', 'es2') + D.earth(615, 170) +
    D.hbrk(660, 700, 115, 'shbk', 'shbk', 'cb') + D.w('700,115 720,115', 'bus') +
    D.hs('msb', `<rect class="hit" x="711" y="60" width="18" height="180"/><line class="bus" data-p="bus" x1="720" y1="60" x2="720" y2="240"/>`) + D.t(720, 50, 'MSB', 'zn') + D.dot(720, 115) + D.dot(720, 190) +
    D.hbrk(720, 780, 190, 'gcb', 'gcb', 'g') + D.gen(799, 190, '', 'gen', 'g') + D.t(799, 226, 'Ship gen.', 'bs') +
    `<g data-v="pl">${D.hs('pilot', `<path class="w dsh" style="stroke:#8b5cf6" d="M265 127V205H385V133M410 127C440 127 440 177 470 177S500 127 530 127M555 133V205H680V127"/><rect class="hit" x="265" y="195" width="120" height="20"/><rect class="hit" x="555" y="195" width="125" height="20"/>`)}${D.t(470, 226, 'safety / pilot loop', 'bs')}</g>`,
  steps: [
    { t: 'Ship on its own generators', d: 'The shore cable is connected – the earth conductor makes first (plug design). Both earthing switches are closed, so the cable is earthed while it is handled. Shore and ship breakers are open; the ship runs on its generators.', live: ['sh', 'bus', 'g'], open: ['sbk', 'shbk'] },
    { t: 'Safety loop made, earthing switches open', d: 'Plugs fully inserted close the safety / pilot loop and the emergency stops are reset. The earthing switches are opened – a breaker cannot close while its earthing switch is closed.', live: ['sh', 'bus', 'g'], open: ['sbk', 'shbk', 'es1', 'es2'], show: ['pl'] },
    { t: 'Shore energises the cable', d: 'Shore closes its breaker. On board, check voltage, frequency, phase sequence and insulation monitoring before the ship breaker may close.', live: ['sh', 'cb', 'bus', 'g'], open: ['shbk', 'es1', 'es2'], show: ['pl'] },
    { t: 'Transfer – ship breaker closes', d: 'Synchronised transfer: the generators are synchronised to the shore supply, the ship breaker closes and the load moves to shore during a short parallel period limited by the design. (Blackout transfer: the generators are disconnected first and the ship breaker closes on a dead bus.)', live: ['sh', 'cb', 'bus', 'g'], open: ['es1', 'es2'], show: ['pl'] },
    { t: 'On shore power', d: 'Generator breaker open, generator stopped or on standby. Disconnection is the reverse: generators take the load back, ship and shore breakers open, the cable is earthed and proven dead before the plugs are removed – earth last.', live: ['sh', 'cb', 'bus'], open: ['es1', 'es2', 'gcb'], show: ['pl'] }],
  keys: {
    sup: ['Shore supply', 'HV from the grid, with a frequency converter where grid and ship frequency differ.'],
    str: ['Shore transformer', 'Galvanic isolation for each ship connection; neutral earthed through a resistor per IEC/IEEE 80005-1.'],
    sbk: ['Shore circuit-breaker', 'Cannot close, or is tripped, if the safety loop is broken or an emergency stop is pressed.'],
    ses: ['Earthing switch', 'Earths the connection cable while it is handled. Interlocked: it cannot close on a live circuit, and the breaker cannot close while it is closed.'],
    out: ['Shore outlet (socket)', 'Part of the shore connection point.'],
    cab: ['Connection cable and plugs', 'Flexible HV cable with pilot cores and earth conductor; plugs and sockets to IEC 62613. Earth connected first and disconnected last.'],
    inl: ['Ship inlet', 'Ship-side socket for the shore cable.'],
    shbk: ['Ship shore-connection breaker', 'Closes only with the safety loop healthy, the earthing switch open and the supply checked; transfer logic per the approved design.'],
    msb: ['Main switchboard', 'Ship bus – fed by the generators or by shore.'],
    gcb: ['Generator breaker', 'Opened after the load has been transferred to shore.'],
    gen: ['Ship generator', 'Stopped or on standby while on shore power; started again before disconnection.'],
    pilot: ['Safety / pilot loop (purple dashed)', 'Runs through pilot cores in the cable and contacts in the plugs. If it opens – plug pulled, cable strained, emergency stop – shore and ship breakers trip.'] } }); };
  const FIG = () => { const D = ETO.D; return ETO.fig({ id: 'hyb', title: 'AC diesel-electric plant with battery ESS', w: 780, h: 370, minw: 600,
  svg: D.bush(50, 730, 160, 'bus', '', '') + D.t(730, 182, 'AC main switchboard', 'zn', 'end') +
    D.gen(100, 50, 'DG1', 'dg') + D.brk(100, 69, 160, 'dg') + D.gen(220, 50, 'DG2', 'dg') + D.brk(220, 69, 160, 'dg') +
    D.brk(390, 96, 160, 'cbk') + D.box(340, 40, 100, 56, 'Converter', 'bidirectional', 'conv', '', 'grn') + D.hbrk(440, 490, 68, 'dcb') + D.t(465, 40, 'DC', 'bs') +
    D.box(490, 40, 100, 56, 'Battery ESS', '+ BMS', 'bess', '', 'grn') +
    D.brk(660, 96, 160, 'shore') + D.box(610, 40, 100, 56, 'Shore', 'connection', 'shore', '', 'alt') +
    D.brk(110, 160, 230, 'prop') + D.box(60, 230, 100, 46, 'Propulsion', 'drive (VFD)', 'prop') + D.w('110,276 110,302') + D.mot(110, 318, '', 'prop') +
    D.brk(260, 160, 230, 'prop') + D.box(210, 230, 100, 46, 'Thruster', 'drive', 'prop') + D.w('260,276 260,302') + D.mot(260, 318, '', 'prop') +
    D.brk(420, 160, 206, 'hotel') + D.tx(420, 226, '', 'htx') + D.w('420,246 420,256') + D.box(370, 256, 100, 46, 'Hotel', 'loads', 'hotel') +
    D.box(560, 240, 160, 60, 'EMS / PMS', 'chooses the mode', 'ems', '', 'alt') + `<polyline class="ar dash" points="600,240 600,195 175,195 175,18 100,18"/>` + D.dot(175, 18) + D.pa('100,18 100,27', 'dash') + D.pa('175,18 220,18 220,27', 'dash') + D.dot(430, 195) + D.pa('430,195 430,98', 'dash') + D.t(182, 188, 'start / stop', 'bs', 'start') + D.t(436, 186, 'set-point', 'bs', 'start'),
  keys: {
    dg: ['Diesel generators', 'Run at an efficient load point; the battery takes the peaks, so fewer sets need to be on line.'],
    bus: ['AC main switchboard', 'Generators, battery converter, shore supply and consumers all meet here.'],
    cbk: ['ESS AC breaker', 'Connects the converter to the switchboard. The converter synchronises to the bus before this breaker closes, then runs in parallel with the generators.'],
    dcb: ['DC breaker / disconnector', 'Between the battery and the converter – isolates and protects the DC side (the battery strings also have their own contactors and fuses).'],
    conv: ['Bidirectional converter', 'Charges the battery from the AC bus or discharges it to the bus. Controls how fast power flows in or out.'],
    bess: ['Battery ESS + BMS', 'Lithium-ion modules with a battery management system (cell voltages, temperatures, SOC, balancing, protection). Fire, ventilation and gas detection per class rules.'],
    shore: ['Shore / charging connection', 'Plug-in hybrids charge the battery from shore; also supplies harbour load with generators stopped. Interlocked with the generator breakers – not paralleled with the ship’s generators unless designed for a short-time parallel (seamless) transfer.'],
    prop: ['Propulsion / thruster drives', 'Large variable-speed loads with fast steps – the battery helps cover load steps while engines ramp up.'],
    hotel: ['Hotel loads', 'Accommodation, galley, HVAC.'],
    htx: ['Hotel / distribution transformer', 'Steps the main bus voltage down for the hotel and low-voltage distribution.'],
    ems: ['EMS / PMS (dashed = control)', 'Sends the power set-point to the converter and start / stop / load commands to the gensets. Selects the operating mode: spinning reserve, peak shaving, enhanced dynamic response, battery-only (zero-emission), harbour mode and charging.'] } }); };
  const NOTE = '<p>General guidance only. The vessel’s approved drawings, battery system and shore connection maker documentation, the class rules of the vessel’s classification society and the terminal’s own procedures always govern. Values labelled “common practice” must be confirmed with the maker / class.</p>';

  const S = [
    ['overview', '🔋', 'Overview', () =>
      `<p>A <b>hybrid</b> power plant combines conventional generating sets (diesel, dual-fuel or gas) with an <b>energy storage system (ESS)</b> – on ships today almost always a lithium-ion battery – so that the engines can run at a better load point, be stopped altogether for periods, or be backed up by the battery instead of by an extra running generator. <b>Shore power</b> (cold ironing, onshore power supply) lets the ship switch off its generators in port and take its power from the shore grid.</p>` +
      H('Why it matters to the ETO') + L([
        'The battery system is a <b>source of power</b> on the switchboard or DC bus, with its own converters, control system and protection – it must be operated, monitored and maintained like a generator.',
        'Li-ion batteries bring a new hazard: <b>thermal runaway</b> with flammable and toxic off-gas. The battery space, ventilation, detection and fire-fighting arrangement are approved by class.',
        'The <b>PMS / EMS</b> decides when the battery charges, discharges or replaces a generator – its settings and modes must be understood.',
        'HV shore connection is an HV system with its own safety circuits and interlocks, designed to IEC/IEEE 80005-1; LV shore connection is covered by IEC/IEEE 80005-3.']) +
      H('Scope of this guide') + L([
        'Hybrid architectures, operating modes and EMS / PMS integration.',
        'Battery ESS, BMS and Li-ion safety, class rules and notations.',
        'HV and LV shore connection, frequency conversion, connection and disconnection.',
        'ETO knowledge, maintenance, troubleshooting and references.']) +
      `<p>Small battery and UPS systems (lead-acid, NiCd, chargers, UPS topologies, battery rooms) are covered in the ${A('upsguide.html', 'Battery &amp; UPS Systems')} guide. Shore supply compatibility and cable sizing calculations are on the ${A('plant.html', 'Power Plant &amp; Load Balance')} page. See also the ${A('pmsguide.html', 'Power Management System')} guide and the ${A('switchboards.html', 'Main &amp; Emergency Switchboards')} guide.</p>` + NOTE
    ],
    ['arch', '🏗️', 'Hybrid architectures', () =>
      FIG() + TB(['Architecture', 'How it works', 'Points for the ETO'], [
        ['AC diesel-electric with battery ESS', 'Battery connected to the AC main switchboard through a bidirectional converter (DC/AC inverter, often with a transformer); generators and battery share the AC bus', 'Battery converter behaves like an extra source – check breaker, converter protection, its role in load sharing and fault current contribution (limited by the converter)'],
        ['DC-grid / DC-link system', 'Generators feed a common DC bus through rectifiers; battery connects to the DC bus directly or through a DC/DC converter; propulsion and large consumers are fed by inverters from the DC bus', 'Engines can run at variable speed; DC fault protection relies on the maker’s design (fuses, DC breakers, converter blocking, bus splitting) – learn it from the maker documentation'],
        ['Hybrid propulsion (mechanical + electric)', 'Main engine drives the propeller mechanically; a shaft machine works as motor (PTI / boost / take-home) or generator (PTO); battery may supply or absorb power', 'Know the operating modes and the clutch / breaker interlocks between them'],
        ['Plug-in hybrid / full electric', 'Battery charged from shore (charging connection) and used for part or all of the voyage', 'Shore charging connection, its interlocks and the battery SOC planning become part of normal operation']]) +
      H('Main components') + L([
        '<b>Battery system</b>: cells → modules → strings / racks, with string contactors, fuses and a disconnector.',
        '<b>BMS</b>: battery management system supervising cells and strings, protecting them and reporting to the EMS / PMS.',
        '<b>Power converter</b>: DC/DC or DC/AC, controls the charge / discharge current, and often supports grid-forming or grid-following operation (maker-dependent).',
        '<b>EMS / PMS</b>: decides the operating mode, set-points and limits.',
        '<b>Battery space</b> with cooling, ventilation, gas / fire detection and fire-extinguishing system as approved by class.']) +
      L(['Which architecture is installed, and how faults are cleared in it, is a vessel-specific design approved by class – read the single-line diagram and the maker’s functional description before working on it.',
        'Some hybrid systems also include solar PV generation – see ' + A('solarpv.html', 'Solar PV on Ships &amp; Offshore') + '.']) + NOTE
    ],
    ['modes', '🎛️', 'Operating modes & EMS / PMS', () =>
      FIG2() + TB(['Mode (names vary by maker)', 'What the battery does', 'Typical use'], [
        ['Spinning reserve', 'Battery stands ready to take load instantly if a running generator trips, so fewer generators need to run', 'Transit, DP or manoeuvring where the approved concept allows the battery to replace a standby generator'],
        ['Peak shaving / load levelling', 'Battery supplies short load peaks and recharges at low load, so the engines see a steadier load', 'Cranes, winches, thrusters, DP with fluctuating load'],
        ['Enhanced dynamic response', 'Battery covers fast load steps while the engines ramp up', 'Large motor starts, thruster load changes'],
        ['Battery-only / zero-emission', 'All generators stopped; the battery (via the converters) supplies the vessel for a limited time', 'Port approach, harbour, sensitive areas, short ferry crossings'],
        ['Harbour mode', 'Battery and / or shore power supply the harbour load; generators stopped or on standby', 'Alongside, especially where shore power is not available'],
        ['Charging', 'Battery charged from generators (at an efficient load point) or from shore', 'Before a battery-only or zero-emission period']]) +
      H('EMS / PMS integration') + L([
        'The <b>EMS</b> (energy management system) chooses the mode and the battery power set-point; the <b>PMS</b> starts, stops and connects generators and sheds load. On many vessels both are functions of one integrated system.',
        'The battery reports its <b>available power and energy</b> (from SOC, SOH, temperature and current limits) to the EMS / PMS; the PMS must not plan on more power than the BMS allows.',
        'Generator start / stop thresholds, battery SOC limits for each mode and load-shedding settings are vessel-specific – they are in the PMS / EMS settings list and the maker’s functional description.',
        'Know what happens on <b>loss of battery</b> (BMS trip, converter trip, string isolation): the PMS should start / connect generators or shed load according to the approved design.',
        'Know what happens on <b>loss of communication</b> between BMS, converter and PMS – the failure mode is defined by the maker and verified in the FMEA / tests.']) +
      `<p>PMS functions in general (load-dependent start / stop, blackout recovery, load shedding): ${A('pmsguide.html', 'Power Management System')}. Propulsion drives, motors and power limits: ${A('dieselelectric.html', 'Diesel-Electric Propulsion')}.</p>` +
      H('DP considerations (qualitative)') + L([
        'On DP vessels, using a battery as spinning reserve or as a redundant source must be part of the approved <b>DP redundancy concept and FMEA</b> for the vessel’s DP class notation; requirements differ between class societies and DP notations.',
        'The DP worst-case failure and the battery’s available energy and power must be considered together – e.g. how long the battery can support the load after a failure.',
        'Operating modes that are allowed for each DP mode / configuration are normally laid down in the vessel’s DP operations manual / activity-specific operating guidelines – follow them.',
        'Changes to battery modes or settings on a DP vessel are a DP-system change – involve the DP authority (company / class) as required.']) + NOTE
    ],
    ['bess', '🧪', 'Battery ESS & BMS', () =>
      FIG3() + H('Li-ion chemistries (general properties)') + TB(['Chemistry', 'General properties', 'Points for the ETO'], [
        ['NMC (lithium nickel manganese cobalt oxide)', 'Higher energy density than LFP; lower thermal stability than LFP', 'Smaller and lighter for the same energy; thermal management and propagation protection are critical'],
        ['LFP (lithium iron phosphate)', 'Lower energy density than NMC; more thermally stable; lower cell voltage than NMC', 'Larger and heavier for the same energy; still a Li-ion battery – thermal runaway is still possible'],
        ['Other chemistries (e.g. LTO)', 'Used in some marine systems for high power / cycle life', 'Follow the maker’s data – properties differ']]) +
      L(['Cell voltages, current limits, temperature limits and cycle life are given in the <b>maker’s data sheet</b> – this guide gives no values. IEC 62619 covers safety requirements and IEC 62620 covers performance (ratings and test methods) of industrial secondary lithium cells and batteries; class rules typically require compliance with recognised standards of this kind (per class rules).']) +
      H('BMS functions') + TB(['Function', 'What it does'], [
        ['Cell monitoring', 'Measures cell (or cell-group) voltages and module temperatures; string current'],
        ['Balancing', 'Equalises cell states of charge (passive bleed or active transfer) so no cell is over- or under-charged'],
        ['SOC estimation', 'State of charge – how much energy is left, used by the EMS / PMS for mode decisions'],
        ['SOH estimation', 'State of health – remaining capacity / internal resistance compared to new; used for ageing and capacity planning'],
        ['Power limits', 'Calculates allowed charge and discharge current / power from SOC, temperature and cell voltages and sends them to the converter / EMS'],
        ['Protection', 'Alarms and, if limits are exceeded (over / under voltage, over temperature, over current, internal faults), opens the string contactors / breaker'],
        ['Communication and logging', 'Reports alarms and values to the alarm system / EMS; keeps event and data logs used for fault finding and warranty']]) +
      L([
        'The BMS is a <b>safety system</b> – never bypass or force BMS protection or contactors.',
        'Usually built in levels: module, string (rack) and system / master BMS. A fault in one string normally isolates only that string, leaving reduced capacity – the EMS / PMS must take the reduced power into account.',
        'Thermal management (air or liquid cooling, HVAC of the battery space) keeps the cells in the maker’s temperature window; its failure leads to power derating and eventually shutdown.']) + NOTE
    ],
    ['liion', '🔥', 'Li-ion safety', () =>
      `<p>Summary below – the full guide with drawings is ${A('liion.html', 'Lithium-ion Battery Systems')}.</p>` + H('Thermal runaway and propagation') + L([
        '<b>Thermal runaway</b>: a cell heats internally faster than it can lose heat, the internal reactions accelerate and the cell vents and may ignite. Triggers include internal short circuit (manufacturing defect, dendrites), overcharge, external short circuit, overheating and mechanical damage.',
        '<b>Propagation</b>: heat from one failed cell can drive neighbouring cells, then modules, into runaway. Battery design (cell spacing, barriers, cooling) aims to limit propagation; class rules require this to be considered (e.g. by test or analysis – per class rules).',
        'Once runaway has started in a cell it cannot be stopped electrically; isolating the battery does not remove the stored energy in the cells.']) +
      H('Off-gas and ventilation') + L([
        'A cell in runaway releases <b>flammable and toxic gases</b> (composition depends on chemistry and state of charge) – the gas may ignite or accumulate and cause an explosion in the battery space.',
        'The battery space ventilation, gas detection and their alarms / actions are part of the approved design – do not change ventilation set-up, dampers or detection without class approval.',
        'Do not enter a battery space after a battery fire or gas alarm until the vessel’s emergency procedure permits.']) +
      H('Detection and fire-fighting (approach)') + L([
        'Detection may include BMS cell temperature / voltage alarms, gas detection, smoke / heat detection – the combination is defined by the approved design per class rules.',
        'The fixed fire-extinguishing system for the battery space and its type are <b>as required by class and accepted for the battery type</b> – this guide gives no system type or quantities.',
        'Follow the vessel’s emergency response plan for battery fire / thermal runaway: isolation, ventilation actions, boundary cooling, re-ignition watch – as written by the maker / company.']) +
      H('Battery space – general requirements (qualitative)') + L([
        'Separate dedicated space, with fire integrity, ventilation / HVAC, temperature control and detection per class rules.',
        'No unrelated equipment or combustible stores in the space; access restricted.',
        'Emergency stop / disconnection of the battery from outside the space where required by class.',
        'Clear signage and the maker’s safety instructions at the entrance.']) +
      `<p>Smaller Li-ion and other battery rooms: ${A('upsguide.html', 'Battery &amp; UPS Systems')}.</p>` + NOTE
    ],
    ['class', '📜', 'Class rules & notations', () =>
      `<p>Class rules for battery systems cover design approval, the battery space, BMS, safety systems, testing and survey. Each class society has its own rules and notations – read the rules of the vessel’s class.</p>` +
      H('DNV example') + TB(['Notation', 'Meaning (summary – see DNV rules for exact scope)'], [
        ['Battery(Safety)', 'DNV class notation for vessels with a battery installation, covering safety requirements for the battery system and battery space'],
        ['Battery(Power)', 'DNV class notation where the battery is also used as a power source for propulsion and / or main power in one or more operating modes – adds requirements beyond Battery(Safety)']]) +
      L([
        'DNV battery requirements are in the DNV Rules for Classification of Ships, Part 6 Chapter 2 Section 1 (battery power) – check the edition in force for the vessel.',
        'Other class societies (ABS, LR, BV, ClassNK, KR, CCS etc.) have their own battery rules and notations; the names differ – use the vessel’s class certificate and the class society’s rules.',
        'Typical topics in class rules (qualitative): type approval of the battery system, risk / safety assessment, BMS functions and independence of safety functions, battery space arrangement, ventilation, gas and fire detection, fire extinguishing, FMEA where the battery is used for propulsion / redundancy, and tests at delivery and survey.',
        'HV shore connection: class societies have optional notations / rules for shore connection based on IEC/IEEE 80005-1 – check the vessel’s class.']) +
      L(['This guide does not quote capacity thresholds, test values or fire-fighting figures – take them from the class rules in force.']) + NOTE
    ],
    ['opsreq', '🌍', 'Shore power – where it is required', () =>
      `<p>Shore power (onshore power supply, OPS; also called cold ironing or alternative maritime power) is moving from optional to required in several regions. What this means for the ship: a certified shore connection that is compatible with the terminals it calls at, and crew who can connect safely.</p>` +
      TB(['Rule / guidance', 'What it requires (summary – read the text in force)'], [
        ['FuelEU Maritime (Art. 6)', 'Regulation (EU) 2023/1805. From 1 January 2030, container and passenger ships above 5000 GT at berth in ports covered by AFIR Article 9 must connect to OPS or use a zero-emission technology; from 1 January 2035 also in the other EU ports that have OPS. The regulation lists exceptions – for example where the ship’s certified installation is not compatible with the shore equipment.'],
        ['AFIR (Art. 9)', 'Regulation (EU) 2023/1804. EU member states must make sure TEN-T maritime ports can supply shore power to at least 90 % of port calls by seagoing container and passenger ships above 5000 GT – by the end of 2029 (check the exact dates and port lists in the regulation).'],
        ['IMO MSC.1/Circ.1675', 'June 2023. Interim guidelines on safe operation of OPS in port for ships on international voyages: safe connection, operation and disconnection, communication between ship and shore. Not for dry-docking; for tankers the provisions may be specially considered.'],
        ['CARB At-Berth', 'California. Container, refrigerated cargo and cruise ships since 2023; ro-ro / car carriers statewide and tankers at Los Angeles / Long Beach since 2025; all other tankers from 2027. The ship uses shore power or a CARB-approved emission control technology.'],
        ['Class', 'Optional class notations for shore connection based on IEC/IEEE 80005-1 / -3 – see Class rules & notations.']]) +
      H('For the ETO') + L([
        'Know which ports on the ship’s trade require shore power, and the voltage, frequency and ship-type annex of their connections.',
        'Keep the shore connection certificate, drawings and the approved procedure on board and up to date.',
        'Keep records of each connection (times, energy, any failure to connect and why) – these can be needed for compliance reporting.',
        `Energy-efficiency and FuelEU background: ${A('energyeff.html', 'SEEMP &amp; Energy Efficiency')}.`]) + NOTE
    ],
    ['hvsc', '⚡', 'Shore power – HV (IEC/IEEE 80005-1)', () =>
      `<p><b>IEC/IEEE 80005-1:2019</b> (Utility connections in port – Part 1: High voltage shore connection (HVSC) systems – General requirements) covers the whole HVSC system: shore supply, connection equipment (cables, plugs and sockets, cable management) and the ship-side installation, including safety circuits and procedures.</p><p>The current text is the 2019 edition with Amendments 1 and 2 (consolidated edition 2.2, 2023). The standard expects HVSC to be practicable for ships needing about 1 MVA or more, or ships with an HV main supply. Ship-specific annexes add requirements for particular ship types (for example cruise and container ships) – check which annex applies to your ship.</p>` +
      FIG4() + H('System description') + TB(['Part', 'Function'], [
        ['Shore supply', 'HV supply from the grid; frequency converter where grid and ship frequency differ; shore transformer providing galvanic isolation for each ship connection'],
        ['Shore connection point', 'Shore circuit-breaker, earthing switch and the outlet (socket) for the ship cable'],
        ['Connection cable and cable management', 'Flexible HV cable(s) with pilot / control cores and earth conductor, plugs and sockets to IEC 62613-1 / -2; cable management system (reel / crane) on ship or shore depending on ship type'],
        ['Ship inlet and shore-connection switchboard', 'Ship socket / inlet, shore-connection circuit-breaker with protection, earthing switch, measurement'],
        ['Ship transformer (if required)', 'Steps HV down to the ship’s system voltage where it differs'],
        ['Main switchboard interface', 'Breaker and synchronising / transfer logic between shore supply and ship generators']]) +
      H('Earthing and equipotential bonding') + L([
        'The shore supply system neutral is earthed through a resistor per IEC/IEEE 80005-1; the earthing design limits earth-fault current and touch voltage.',
        'The ship hull is <b>equipotentially bonded</b> to the shore earth through the earth conductor in the connection cable – the earth conductor is connected first and disconnected last (plug and socket design ensures the sequence).',
        'Earth continuity is monitored as part of the safety circuit; loss of the earth connection must disconnect the supply.']) +
      H('Safety circuits and interlocks') + L([
        '<b>Safety loop / pilot circuit</b> through the cable and plugs: if a plug is not fully inserted or the loop is broken, the shore and ship breakers cannot close or are tripped.',
        '<b>Emergency shutdown</b> push buttons on ship and shore trip the HV supply.',
        '<b>Earthing switch interlocks</b>: the earthing switch cannot close on a live circuit and the breaker cannot close while the earthing switch is closed.',
        'Interlocks between shore connection breaker and generator breakers prevent unintended parallel operation (except a controlled transfer where designed).',
        'Communication between ship and shore (dedicated link and / or telephone / radio) is part of the procedure.']) +
      L(['Nominal voltages, protection settings, earthing resistor values and ship-type-specific requirements (the standard has annexes for different ship types) are taken from IEC/IEEE 80005-1 itself and the approved design – check the approved documentation of your installation.', 'HV safety rules (permit to work, isolation, earthing, HV-authorised persons) apply to the HVSC system as to any HV system.']) + NOTE
    ],
    ['lvsc', '🔌', 'Shore power – LV (IEC/IEEE 80005-3) & frequency conversion', () =>
      `<p><b>IEC/IEEE 80005-3</b> (Utility connections in port – Part 3: Low voltage shore connection (LVSC) systems – General requirements) covers LV shore connections – typically used by smaller ships, offshore supply vessels, ferries and yachts, or where the ship load does not justify HV.</p>` +
      H('LV shore connection – key points') + L([
        'Similar principles to HVSC: protection on shore and ship, safety / control circuit, earthing and bonding, interlocks with the ship’s generators, defined procedure.',
        'Larger loads at LV mean high currents and therefore <b>several parallel cables</b> – check rating, connection and condition of every cable (cable count can be estimated with the shore power calculator).',
        '<b>Earthing system</b> compatibility: a shore TN system and a ship IT (insulated) system must not be connected directly – an isolation transformer keeps the ship’s system insulated; follow the approved arrangement.',
        'Phase sequence and voltage must match the ship system before closing.',
        'Scope and current limits of IEC/IEEE 80005-3 should be read in the standard itself – they are not repeated here.']) +
      H('50 / 60 Hz frequency conversion') + L([
        'Many ships run at 60 Hz while many shore grids are 50 Hz (and vice versa). Supplying a 60 Hz ship at 50 Hz makes motors run slower, changes pump / fan output and can overheat transformers and magnetic devices – a <b>frequency converter</b> is needed when frequencies differ.',
        'The converter may be on shore (common for terminals serving many ships) or on board – the approved design defines which.',
        'A converter-fed supply has limited short-circuit current compared to the grid – protection settings on the ship side must be suitable for the shore supply (part of the design / coordination study).',
        'Converters introduce harmonics and have their own protection and trip behaviour – know the alarms and the trip signals passed to the ship.']) +
      `<p>Check voltage, frequency, earthing compatibility, current and number of cables with the ${A('plant.html', 'Power Plant &amp; Load Balance')} page.</p>` + NOTE
    ],
    ['proc', '🔁', 'Connection / disconnection procedure', () =>
      `<p>🧊 Connect the ship plug by plug, check the phase order and disconnect in 3D (low voltage, 400 A): ${A('shorebox3d.html', 'Shore Connection Box 3D Model')}. Shore power on the blocks: ${A('drydock.html', 'Electrical Work in Dry Dock')}.</p>` + H('Transfer methods') + TB(['Method', 'How it works', 'Points for the ETO'], [
        ['Blackout transfer (dead transfer)', 'Ship generators are disconnected (ship bus dead), then the shore breaker is closed; reverse on disconnection', 'Simple; short blackout – essential services, emergency generator start, restart of consumers and UPS loads must be considered'],
        ['Synchronised transfer (load transfer)', 'Ship generators are synchronised to the shore supply, load is transferred to shore and generators are disconnected after a short parallel period; reverse on disconnection', 'No blackout; requires synchroniser and load transfer logic approved for the installation; parallel time is limited by the design']]) +
      FIG5() + H('Connection – general sequence (follow the vessel / terminal procedure)') + L([
        'Agree with the terminal: supply voltage, frequency, available power, earthing system, transfer method, communication and emergency procedure.',
        'Check the cables, plugs and sockets for damage and cleanliness; for LV, insulation-test cables where the procedure requires.',
        'Connect the cable(s) – earth / bonding connection made first (built into HV plug design).',
        'Confirm the safety / pilot circuit is healthy and the emergency stops are reset.',
        'Shore energises the cable; on board check <b>voltage, frequency and phase sequence</b> (phase-sequence indicator / relay) and insulation monitoring before closing.',
        'Transfer load: blackout transfer or synchronised transfer per the approved method; confirm the generators are stopped / on standby as required.',
        'Monitor load, voltage, frequency and earth-fault / insulation alarms during the stay; keep load within the agreed limit.']) +
      H('Disconnection – general sequence') + L([
        'Start and prepare the generators; agree the time with the terminal.',
        'Transfer the load back to the generators (synchronised or blackout).',
        'Open the shore connection breaker on board; shore opens and earths its circuit as per procedure.',
        'Confirm the supply is dead before handling cables; disconnect cables (earth last), stow cables and close covers.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'The <b>single-line diagram</b> of the hybrid plant: battery strings, converters, breakers, DC bus / AC connection and shore connection.',
        'The operating modes, the EMS / PMS settings and what the system does on loss of battery, converter, generator or communication.',
        'BMS display: SOC, SOH, cell voltage spread, temperatures, power limits, active alarms, and how to download BMS logs.',
        'The battery space: ventilation, gas / fire detection, extinguishing system, emergency stop and the emergency response plan for thermal runaway.',
        'Never bypass BMS protection, ventilation interlocks or shore connection safety circuits.',
        'The class notation(s) of the vessel and what the class requires at annual / renewal survey for the battery and shore connection systems.',
        'Shore connection: transfer method, safety loop, earthing switch and interlocks, phase-sequence and voltage / frequency checks, communication with the terminal.',
        'HV shore connection is HV work – HV safety rules, permits and authorised persons apply (see the ' + A('switchboards.html', 'Main &amp; Emergency Switchboards') + ' guide for switchboard arrangements).',
        'Keep battery and converter software versions and settings documented; changes only with maker, company and (where required) class acceptance.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & testing', () =>
      TB(['Interval (common practice – confirm with maker / class)', 'Task'], [
        ['Daily / each watch', 'BMS overview: SOC, alarms, cell voltage and temperature spread; battery space temperature, HVAC / ventilation running, gas and fire detection healthy'],
        ['Weekly', 'Review BMS and EMS alarm / event logs; check converter cooling and alarms; visual check of battery racks for damage, swelling, leaks or smell'],
        ['Periodically (per maker)', 'Functional test of battery emergency stop and string isolation; test of gas / fire detection and ventilation alarms; check of cooling system'],
        ['Periodically (per maker)', 'Capacity / SOH check or full-cycle calibration of SOC as specified by the maker'],
        ['Before each shore connection', 'Visual inspection of cables, plugs, sockets and cable management; safety loop and emergency stop healthy'],
        ['Periodically (per PMS / terminal / class)', 'Test of shore connection interlocks, emergency stops, earthing switch interlock and protection; insulation test of LV shore cables'],
        ['At class survey', 'Tests and documentation required by class for the battery system and shore connection (survey scope per class rules)'],
        ['After software or hardware change', 'Functional tests of affected modes and protection as agreed with maker / class; update documentation']]) +
      L([
        'Record BMS data (SOH, capacity, cell spread) over time – trends show ageing and faulty modules earlier than alarms.',
        'Replace modules only with maker-approved parts and procedures; handle damaged modules as a hazard.',
        'Keep shore connection plugs and sockets clean and covered; damaged pins or seals must be repaired before use.']) + NOTE
    ],
    ['trouble', '🧰', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely causes', 'Checks / actions'], [
        ['BMS cell voltage imbalance alarm', 'Balancing fault, weak / ageing cell, sensing wire or monitoring board fault', 'Check BMS cell data and trend; run balancing as per maker; contact maker – do not bypass'],
        ['Battery string isolated / contactor open', 'BMS protection trip (voltage, temperature, current), contactor or fuse fault, insulation fault', 'Read BMS event log; check the cause before reset; reduced capacity reported to EMS / PMS'],
        ['Battery power derated', 'High or low cell temperature, high SOC / low SOC, cooling / HVAC fault, ageing', 'Check temperatures and cooling; check SOC; check SOH trend'],
        ['Battery over-temperature / gas alarm', 'Cooling failure, cell fault, possible thermal runaway', 'Follow the emergency response plan immediately; isolate per procedure; do not enter the space unless permitted'],
        ['Converter trip', 'DC or AC overcurrent, DC bus overvoltage, cooling fault, communication loss with BMS', 'Read converter fault log; check cooling and communication; reset per maker'],
        ['Generators start unexpectedly in battery mode', 'Low SOC, battery power limit reached, battery alarm, EMS mode change', 'Check EMS mode, SOC and BMS limits'],
        ['Shore breaker will not close', 'Safety / pilot loop open, earthing switch closed, emergency stop pressed, phase sequence or voltage out of limits, interlock with generators', 'Check plugs fully engaged, loop status, earthing switch, E-stops, measured values and interlock status'],
        ['Shore supply trips during stay', 'Overload, earth fault, loss of safety loop (cable strain / plug), shore converter trip, emergency stop', 'Check load against agreed limit, insulation monitor, cable management, ask terminal for shore-side trip cause'],
        ['Synchronised transfer fails', 'Synchroniser fault, voltage / frequency difference too large, shore voltage unstable, permissive missing', 'Check synchroniser and governor / AVR response; use blackout transfer if allowed by procedure'],
        ['Motors run slow / equipment overheats on shore power', 'Frequency mismatch (e.g. 50 Hz shore on 60 Hz ship), low voltage', 'Check frequency and voltage; disconnect and use a frequency converter supply']]) + NOTE
    ],
    ['refs', '📚', 'References', () =>
      TB(['Document', 'What this guide uses it for'], [
        ['IEC/IEEE 80005-1:2019 + Amd 1 + Amd 2 (consolidated ed. 2.2, 2023) – Utility connections in port – Part 1: High voltage shore connection (HVSC) systems – General requirements', 'HVSC system description, earthing and equipotential bonding, safety circuits, interlocks, transfer methods'],
        ['IEC/IEEE 80005-3 – Utility connections in port – Part 3: Low voltage shore connection (LVSC) systems – General requirements', 'LV shore connection principles'],
        ['IEC 62613-1 and IEC 62613-2 – Plugs, socket-outlets and ship couplers for high-voltage shore connection (HVSC) systems', 'HV shore connection plugs and sockets'],
        ['IEC 62619 – Secondary lithium cells and batteries for use in industrial applications: safety requirements', 'Li-ion safety requirements standard referenced for marine battery systems'],
        ['IEC 62620 – Secondary lithium cells and batteries for use in industrial applications', 'Li-ion performance (ratings and test methods) standard'],
        ['DNV Rules for Classification of Ships, Pt.6 Ch.2 Sec.1 – Battery power', 'Class notations Battery(Safety) and Battery(Power)'],
        ['IMO MSC.1/Circ.1675 – Interim guidelines on safe operation of onshore power supply (OPS) service in port', 'Safe connection, operation and disconnection of shore power'],
        ['Regulation (EU) 2023/1805 (FuelEU Maritime) and (EU) 2023/1804 (AFIR)', 'Where and when shore power is required in the EU'],
        ['CARB At-Berth regulation (California)', 'Shore power or approved control technology in California ports']]) +
      `<p>The vessel’s class rules, the battery / converter / EMS maker’s documentation and the terminal’s shore connection procedure give the actual values and procedures for each vessel.</p>` + NOTE
    ]
  ];
  ETO.page({
    title: 'Hybrid Power, Batteries & Shore Power (Guide)', icon: '🔋', accent: '#0d9488',
    subtitle: 'What the ETO should know about hybrid power plants, battery energy storage and shore power – architectures, operating modes, EMS / PMS, BMS, Li-ion safety, class notations, where shore power is required, HV and LV shore connection, frequency conversion, procedures, maintenance and troubleshooting.',
    refs: ['IEC/IEEE 80005-1', 'IEC/IEEE 80005-3', 'IEC 62613', 'MSC.1/Circ.1675', 'FuelEU Maritime', 'IEC 62619', 'DNV Pt.6 Ch.2 Sec.1'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
