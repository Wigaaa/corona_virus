(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const X = (u, t) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}&nbsp;↗</a>`;
  const NOTE = `<p>Knowledge guide for ETOs. The IMO fuel cell guidelines (MSC.1/Circ.1647, 2022) are interim and non-mandatory; IMO is revising them (approval expected 2028). Each installation is approved case by case – the flag state, class and the maker’s manuals govern.</p>`;
  const GP = '<p class="muted"><b>General practice:</b> the points in this list are common practice, not taken from IMO or class text – your ship’s manuals govern.</p>';
  const RED = '#dc2626', AMB = '#d97706';
  const tc = (x, y, s, c, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" style="font-size:11.5px;font-weight:700;fill:${c}">${s}</text>`;
  const xx = (x, y, r = 12) => `<path d="M${x - r} ${y - r}l${2 * r} ${2 * r}M${x + r} ${y - r}l${-2 * r} ${2 * r}" stroke="${RED}" stroke-width="3"/>`;

  // ---------- Figure 1: how a PEM cell works (stepper) ----------
  const F1 = () => { const D = ETO.D;
    let s = D.box(170, 90, 130, 180, 'Anode', '( − )', 'an', 'p1 p3') + D.box(310, 90, 80, 180, 'Membrane', 'PEM', 'mem', 'p2') + D.box(400, 90, 130, 180, 'Cathode', '( + )', 'ca', 'p4') +
      D.pa('40,130 170,130', 'p1') + D.hs('h2', D.t(100, 120, 'H₂ in', 'bs')) +
      D.pa('720,130 530,130', 'p4') + D.hs('air', D.t(625, 120, 'air (O₂) in', 'bs')) +
      D.pa('530,235 720,235', 'p4') + D.hs('wo', D.t(625, 225, 'water + exhaust air out', 'bs')) +
      D.w('235,90 235,40 300,40', 'p3') + D.box(300, 18, 130, 44, 'Load', 'e.g. DC bus', 'ld', 'p3') + D.w('430,40 465,40 465,90', 'p3') +
      `<g data-v="pr">${D.arrow(318, 150, 382, 150)}${D.t(350, 142, 'H⁺', 'bs')}</g>` +
      `<g data-v="el">${D.arrow(250, 52, 290, 52)}${D.t(268, 76, 'e⁻', 'bs')}${D.arrow(465, 50, 465, 82)}</g>` +
      `<g data-v="wt">${tc(465, 300, '4H⁺ + 4e⁻ + O₂ → 2H₂O + heat', AMB)}</g>`;
    return ETO.fig({ id: 'fpc', title: 'How a PEM fuel cell works – one cell (typical)', w: 760, h: 312, minw: 600, svg: s,
      steps: [
        { t: 'Hydrogen in – split at the anode', live: ['p1'], d: 'Hydrogen reaches the anode. A platinum catalyst splits each hydrogen molecule into protons (H⁺) and electrons (e⁻) (US DOE, Fuel Cell Basics; fueleconomy.gov).' },
        { t: 'Protons cross the membrane', live: ['p2'], show: ['pr'], d: 'The polymer electrolyte membrane conducts only positive ions and blocks electrons (DOE). It must stay humidified – a dry membrane stops conducting protons (fueleconomy.gov).' },
        { t: 'Electrons go round through the load', live: ['p3'], show: ['pr', 'el'], d: 'The electrons cannot pass the membrane, so they travel through the external circuit – that flow is the electric current (DC) that does useful work (DOE).' },
        { t: 'Water forms at the cathode', live: ['p4'], show: ['pr', 'el', 'wt'], d: 'At the cathode the electrons and protons combine with oxygen from the air to form water, which flows out with the exhaust air, plus heat (DOE): 4H⁺ + 4e⁻ + O₂ → 2H₂O. One cell gives about 0.7–0.9 V in practice (1.2 V theoretical) and less at high load, so many cells are stacked in series (NIST; fueleconomy.gov).' }],
      keys: {
        an: ['Anode (negative side)', 'Catalyst layer where hydrogen is split into protons and electrons. With the membrane and cathode it forms the membrane electrode assembly (MEA) (DOE).'],
        mem: ['Proton exchange membrane (PEM)', 'Conducts protons, blocks electrons. Electrolyte: perfluorosulfonic acid polymer (DOE comparison chart).'],
        ca: ['Cathode (positive side)', 'Electrons, protons and oxygen combine into water.'],
        ld: ['Load', 'The cell gives DC. On a ship the stack feeds a DC/DC converter and a DC bus – see the power-system drawing.'],
        h2: ['Hydrogen (fuel)', 'Hydrogen or hydrogen-rich reformed fuel. Hydrogen LEL is 4.0 % by volume (MSC.1/Circ.1647, 1.4.9).'],
        air: ['Process air', 'Air supplied to the reformer and/or the cathode side (MSC.1/Circ.1647, 1.4.12).'],
        wo: ['Exhaust air', 'Exhaust from the cathode side (MSC.1/Circ.1647, 1.4.2) – led to a safe place in open air (2.6).'] } }); };

  // ---------- Figure 2: fuel cell power system (tap) ----------
  const F2 = () => { const D = ETO.D;
    let s = D.box(10, 20, 120, 46, 'H₂ storage', 'tanks on deck', 'st') +
      D.pa('130,43 150,43') + D.pa('70,20 70,8 390,8 390,20') + D.t(70, 92, 'fuel', 'bs') +
      D.box(150, 20, 140, 46, 'Fuel cell 1', 'stack module, DC', 'fc1') + D.box(320, 20, 140, 46, 'Fuel cell 2', 'stack module, DC', 'fc2') + D.box(490, 20, 140, 46, 'Battery', 'buffer + BMS', 'bat') +
      D.w('220,66 220,100') + D.w('390,66 390,100') + D.w('560,66 560,100') +
      D.box(150, 100, 140, 46, 'DC/DC', 'converter', 'dc1') + D.box(320, 100, 140, 46, 'DC/DC', 'converter', 'dc2') + D.box(490, 100, 140, 46, 'DC/DC', 'converter', 'dc3') +
      D.brk(220, 146, 210, 'qs') + D.brk(390, 146, 210, 'qs') + D.brk(560, 146, 210, 'qs') + D.dot(220, 210) + D.dot(390, 210) + D.dot(560, 210) +
      D.bush(40, 720, 210, 'bus', '', 'DC bus') +
      D.box(650, 100, 100, 46, 'PMS / EMS', 'power mgmt', 'pms') + D.w('630,123 650,123', '', 'dsh') + D.w('700,100 700,43 630,43', '', 'dsh') +
      D.brk(135, 210, 252, 'qf') + D.dot(135, 210) + D.brk(335, 210, 252, 'qf') + D.dot(335, 210) +
      D.box(60, 252, 150, 46, 'Inverter', 'propulsion drive', 'invp') + D.w('135,298 135,330') + D.mot(135, 346, '', 'pm') + D.t(165, 351, 'propulsion motor', 'bs', 'start') +
      D.box(260, 252, 150, 46, 'Inverter', 'AC hotel loads', 'invh');
    return ETO.fig({ id: 'fps', title: 'Fuel cell power system – fuel cells and battery on a DC bus (typical)', w: 760, h: 380, minw: 620, svg: s,
      keys: {
        st: ['Hydrogen storage', 'Hydra (Norled, Norway) carries liquid hydrogen in a tank on deck supplied by Linde (Statens vegvesen; Baird Maritime). Storage of reformed fuel is outside MSC.1/Circ.1647; IMO interim guidelines for hydrogen as fuel were completed at CCC 11 (DNV news) and approved at MSC 111 (May 2026) as MSC.1/Circ.1701 (MLIT Japan).'],
        fc1: ['Fuel cell module 1', 'Stacks of cells give DC, heat and water (MSC.1/Circ.1647, 1.4.7). Hydra has two 200 kW Ballard modules (Statens vegvesen; Ballard). Splitting the plant into modules and spaces stops one fire or explosion causing an unacceptable loss of power (Circ.1647, 1.3.11).'],
        fc2: ['Fuel cell module 2', 'Second module. No single failure should lead to a dangerous situation (Circ.1647, 1.3.17).'],
        bat: ['Battery buffer', 'A PEM fuel cell system (stack plus its fuel, air, cooling and conditioning plant) can take up to 30 min to start and follows load slowly, so a battery covers load steps and peaks (Aalborg University; TU Delft). Hydra’s battery is about 1.36–1.5 MWh (Corvus) – sources differ. Battery safety: see Lithium-ion Battery Systems.'],
        dc1: ['DC/DC converter', 'Stack voltage falls as load rises (cell 0.7–0.9 V in practice and lower at high load, vs 1.2 V theoretical – NIST), so a converter matches it to the bus voltage and sets the power taken from the stack (general practice). Protection against short circuit and reverse current is required (Circ.1647, 4.1.3).'],
        dc2: ['DC/DC converter', 'One per module, so a module can be shut down without stopping the others (general practice).'],
        dc3: ['Battery DC/DC converter', 'Charges and discharges the battery to hold the bus while the fuel cells ramp (general practice).'],
        qs: ['Source protective device', 'Breaker or fuse with isolator between each converter and the DC bus: MSC.1/Circ.1647 4.1.3 requires the fuel cell installation to be protected against short circuit and reverse current; the same isolates the battery (typical).'],
        qf: ['Feeder protective device', 'Breaker or fuse on each load feeder, so a feeder fault is cleared without losing the bus (typical – see the DC grid protection drawing).'],
        bus: ['DC bus', 'ABB: a fuel cell’s DC output feeds a DC grid directly, which simplifies combining it with batteries (ABB fuel cell integration). Low-voltage DC up to 1500 V is covered by ABS “Requirements for DC Power Distribution Systems” (2022). Bus arrangement and modes: see Hybrid Power.'],
        pms: ['Power / energy management', 'Shares load between fuel cells and battery. Safety-related parts of the fuel cell control must be independent of other control systems, or meet a standard such as ISO 13849-1 (Circ.1647, 5.1.1). Feadship “Breakthrough” uses ABB’s PEMS energy management with the Onboard DC Grid (ABB).'],
        invp: ['Propulsion inverter', 'Drives the propulsion motor from the DC bus. Feadship “Breakthrough” (118.8 m, launched 2025): about 3 MW of hydrogen fuel cells on an ABB Onboard DC Grid with two 3.2 MW Azipods – up to a week silent at anchor (ABB).'],
        pm: ['Propulsion motor', 'See Electric Motors and the Thrusters guides.'],
        invh: ['Hotel inverter', 'Makes AC for ship’s service loads.'] } }); };

  // ---------- Figure 3: DC grid protection (stepper) ----------
  const F3 = () => { const D = ETO.D;
    const fuse = (x, y, k) => D.hs(k, `<rect class="sym" x="${x - 7}" y="${y}" width="14" height="26" rx="2"/><line class="w" x1="${x}" y1="${y + 3}" x2="${x}" y2="${y + 23}"/>`);
    let s = D.box(45, 20, 130, 44, 'Fuel cell 1', 'via DC/DC', 'f1', 'pa') + D.box(195, 20, 130, 44, 'Battery A', 'via DC/DC', 'b1', 'pa') +
      D.box(435, 20, 130, 44, 'Fuel cell 2', 'via DC/DC', 'f2', 'pb') + D.box(585, 20, 130, 44, 'Battery B', 'via DC/DC', 'b2', 'pb') +
      D.w('110,64 110,120', 'pa') + D.w('260,64 260,120', 'pa') + D.w('500,64 500,120', 'pb') + D.w('650,64 650,120', 'pb') +
      D.dot(110, 120) + D.dot(260, 120) + D.dot(500, 120) + D.dot(650, 120) +
      D.bus(30, 345, 120, 'pa', 'Section A') + D.bus(415, 730, 120, 'pb') + D.t(730, 111, 'Section B', 'lb', 'end') +
      D.box(345, 100, 70, 40, 'Bus-tie', 'solid-state', 'bt') +
      D.w('180,120 180,160', 'pa') + D.dot(180, 120) + fuse(180, 160, 'fu') + D.w('180,186 180,222', 'pf') + D.box(115, 222, 130, 44, 'Thruster drive', 'feeder A', 'la', 'pf') +
      D.w('580,120 580,160', 'pb') + D.dot(580, 120) + fuse(580, 160, 'fu2') + D.w('580,186 580,222', 'pb') + D.box(515, 222, 130, 44, 'Hotel inverter', 'feeder B', 'lb', 'pb') +
      `<g data-v="fx">${xx(180, 204, 9)}${tc(205, 208, 'short circuit', RED, 'start')}</g>` +
      `<g data-v="op">${tc(380, 162, 'OPEN', AMB)}</g>` +
      `<g data-v="fb">${tc(160, 178, 'blown', RED, 'end')}</g>`;
    return ETO.fig({ id: 'fdp', title: 'DC grid protection – how a feeder short circuit is isolated (typical)', w: 760, h: 280, minw: 620, svg: s,
      steps: [
        { t: 'Normal – bus-tie closed', live: ['pa', 'pb', 'pf'], d: 'Both bus sections run together; fuel cells and batteries share the load through their converters.' },
        { t: 'Short circuit on feeder A', live: ['pa', 'pb'], show: ['fx'], d: 'DC fault current rises extremely fast and has no natural current zero, so AC-style breakers are not enough (Birmingham/SINTEF study). Converter DC-link capacitors discharge into the fault; system inductance sets how fast the current rises (same study).' },
        { t: 'Bus-tie opens – section B saved', live: ['pb'], show: ['fx', 'op'], d: 'Fast level: the solid-state bus-tie splits the bus within up to several tens of microseconds, so the healthy section keeps running (EPFL three-level scheme).' },
        { t: 'Fuse clears the faulty feeder', live: ['pa', 'pb'], show: ['op', 'fb'], d: 'Medium level: the feeder’s high-speed fuse (or a solid-state breaker) clears the fault within a few milliseconds (EPFL). Section A is healthy again; the bus-tie is reconnected only by the maker’s control sequence. Slow level, if all else fails: the sources are shut down – generator de-excitation, or converter control for fuel cells and batteries (EPFL; ABB).' }],
      keys: {
        f1: ['Fuel cell 1 (via DC/DC)', 'The converter limits what the stack feeds into a fault. MSC.1/Circ.1647 4.1.3: protect the fuel cell installation against short circuit and reverse current.'],
        b1: ['Battery A (via DC/DC)', 'Batteries can give very high fault current – see Lithium-ion Battery Systems.'],
        f2: ['Fuel cell 2', 'On the other bus section, so one fault does not take all fuel cell power.'],
        b2: ['Battery B', 'Second battery on section B.'],
        bt: ['Solid-state bus-tie', 'Semiconductors interrupt the current, inductors limit how fast it rises, and protection circuits absorb the stored energy (EPFL). ABB’s Onboard DC Grid protection combines fuses, isolators, breakers and converter control (ABB).'],
        fu: ['Feeder fuse', 'High-speed semiconductor-type fuse protecting the feeder (EPFL medium level).'],
        fu2: ['Feeder B fuse', 'Protects feeder B the same way – every feeder has its own clearing device (typical).'],
        la: ['Feeder A load', 'Faulted feeder in this example.'],
        lb: ['Feeder B load', 'Keeps running when the bus-tie opens.'] } }); };

  // ---------- Figure 4: fuel cell space safety (stepper) ----------
  const F4 = () => { const D = ETO.D;
    let s = D.hs('sp', `<rect class="blk" data-p="pv" x="200" y="40" width="330" height="230" rx="9"/>${D.t(215, 62, 'Fuel cell space (Zone 1)', 'bl', 'start')}`) +
      D.box(250, 150, 130, 56, 'Fuel cell', 'stacks', 'fcm', 'pf') +
      D.hs('gd', `<circle class="sym" cx="440" cy="84" r="9"/><circle class="sym" cx="466" cy="84" r="9"/>${D.t(453, 112, 'gas det. ×2', 'bs')}`) +
      D.hs('fd', `<circle class="sym" cx="300" cy="96" r="9"/>${D.t(288, 101, 'fire det.', 'bs', 'end')}`) +
      D.box(40, 40, 120, 44, 'Air inlet', 'safe area', 'ai', 'pv') + D.pa('160,62 200,62', 'pv') +
      D.pa('530,62 580,62', 'pv') + D.box(580, 40, 140, 44, 'Exhaust fans', '2 × 100 %', 'fan', 'pv') +
      D.hs('dp', `<circle class="sym" cx="555" cy="62" r="8"/>${D.t(555, 32, 'flow / ΔP', 'bs')}`) +
      D.box(20, 200, 120, 44, 'H₂ supply', 'from storage', 'sup', 'pf') + D.w('140,222 172,222', 'pf') +
      D.hs('esd', `<path class="sym" d="M172 212L192 232V212L172 232Z"/>${D.t(172, 264, 'ESD valve', 'bs', 'end')}`) +
      D.w('192,222 230,222 230,178 250,178', 'pf') +
      D.box(570, 180, 150, 50, 'FC safety system', 'independent', 'ss') + D.w('300,105 300,135 420,135 420,215 570,215', '', 'dsh') +
      D.w('475,84 500,84 500,205 570,205', '', 'dsh') + D.w('650,84 650,180', '', 'dsh') + D.w('600,230 600,296 182,296 182,232', '', 'dsh') +
      D.box(620, 262, 110, 44, 'ESD buttons', 'bridge, ECR…', 'eb') + D.w('675,230 675,262', '', 'dsh') +
      `<g data-v="lk"><circle cx="395" cy="160" r="14" fill="none" stroke="${RED}" stroke-width="2" stroke-dasharray="4 3"/>${tc(395, 192, 'leak', RED)}</g>` +
      `<g data-v="a20">${tc(645, 330, 'ALARM ≥ 20 % LEL', AMB)}</g>` +
      `<g data-v="t40">${tc(645, 330, 'SHUTDOWN ≥ 40 % LEL', RED)}${xx(182, 222, 10)}</g>` +
      `<g data-v="nf">${xx(740, 62, 10)}${tc(645, 330, 'LOSS OF VENTILATION', RED)}${xx(182, 222, 10)}</g>` +
      `<g data-v="fi">${tc(315, 240, 'FIRE', RED)}${tc(645, 330, 'FIRE – SHUTDOWN', RED)}${xx(182, 222, 10)}${xx(740, 62, 10)}</g>`;
    return ETO.fig({ id: 'fsp', title: 'Fuel cell space – ventilation, detection and shutdown (typical, IMO MSC.1/Circ.1647)', w: 760, h: 344, minw: 620, svg: s,
      steps: [
        { t: 'Normal operation', live: ['pv', 'pf'], d: 'Mechanical exhaust ventilation keeps the space at negative pressure (2.3.2.1) and dilutes any likely leak below 25 % LEL (2.3.2.3). Ventilation is proven by flow and pressure detection – a fan-motor running signal alone is not enough (5.3).' },
        { t: 'Gas ≥ 20 % LEL – alarm', live: ['pv', 'pf'], show: ['lk', 'a20'], d: 'Two independent gas detectors close together (or one self-monitoring type) watch the space continuously (5.2.3). At 20 % LEL an alarm is given (5.6.1.1).' },
        { t: 'Gas ≥ 40 % LEL – shutdown', live: ['pv'], show: ['lk', 't40'], d: 'At 40 % LEL the fuel cell power system shuts down, ignition sources are disconnected and the valves that isolate the leak close automatically. A stack not certified for Zone 1 is electrically isolated and disconnected at once (5.6.1.2). Ventilation keeps running.' },
        { t: 'Loss of ventilation', show: ['nf'], d: 'One fan failing: automatic changeover to the standby fan with an alarm (2.3.2.7). Ventilation lost or negative pressure lost: controlled automatic shutdown of the fuel cell within a limited time and fuel supply isolated (2.3.2.8, 5.6.3).' },
        { t: 'Fire in the space', show: ['fi'], d: 'Fire detection shuts down and isolates the fuel supply (5.6.6), switches off ignition sources, stops ventilation and releases the fixed fire-extinguishing system (Table 2). Fire dampers close before extinguishing starts (3.4.2). The emergency stop buttons do the same fuel and ignition-source shutdown (5.6.4).' }],
      keys: {
        sp: ['Fuel cell space', 'Treated as Zone 1; all electrical equipment certified for Zone 1. The stack itself is not an ignition source if its surface stays below 300 °C, or if it can be isolated and discharged at once (2.1.1.3). Gas-tight boundaries, A-60 divisions, Category A machinery space for fire safety, and located outside accommodation, service spaces, Category A machinery spaces and control stations (2.2.7, 2.2.8, 3.1).'],
        fcm: ['Fuel cell stacks', 'Monitored as the maker recommends (5.1.2). Loss of coolant → automatic shutdown within a limited time (5.6.5). Surface above 300 °C on a stack not certified for Zone 1 → immediate shutdown and isolation (5.6.7).'],
        gd: ['Gas detectors', 'Fixed, continuous; placed where gas can collect and/or at ventilation outlets, found by gas-dispersion analysis or a smoke test (5.2.2). Also needed in airlocks and coolant expansion tanks (5.2.1). Hydrogen LEL = 4.0 % vol (1.4.9). Detector basics: see Fire & Gas Systems.'],
        fd: ['Fire detectors', 'Fixed fire detection to the FSS Code; smoke detectors alone are not enough for gaseous fuels (3.1.4, 3.1.6). The dashed line is its signal to the fuel cell safety system, which shuts down and isolates the fuel on fire (step 5).'],
        ai: ['Ventilation air inlet', 'Taken from an area that would be non-hazardous without the inlet (2.3.2.9). Ducts for this space serve no other space (2.3.2.4).'],
        fan: ['Exhaust fans', 'Two or more fans, 100 % redundancy, and the emergency source must also supply 100 % ventilation (2.3.2.6). Area within 3 m of the vent outlet is Zone 1 (4.2.3.1).'],
        dp: ['Flow / pressure sensing', 'Ventilation flow and space pressure are monitored (5.3); reduced ventilation gives a low alarm (Table 1).'],
        sup: ['Hydrogen supply', 'Hydrogen pipes run only inside fuel cell spaces (not through other enclosed spaces), fully welded where possible, with few joints, and fixed hydrogen detectors at valves, flanges and seals (2.5).'],
        esd: ['ESD / isolation valve', 'Closes automatically on 40 % LEL, fire, emergency stop, loss of ventilation or loss of coolant (Table 2).'],
        ss: ['Fuel cell safety system', 'Independent of other control systems, or to ISO 13849-1 (5.1.1). Shutdown possible from an easily reached place outside the space (2.2.2).'],
        eb: ['Emergency stop buttons', 'At the bridge, onboard safety centre, engine control room, fire control station and next to the fuel cell space exit, as applicable (5.5.1).'] } }); };

  const S = [
    ['overview', '🧭', 'Overview', () =>
      '<p>A fuel cell turns the chemical energy of a fuel directly into electricity and heat by electrochemical oxidation (IMO MSC.1/Circ.1647, 1.4.3) – no combustion, no rotating generator. Hydrogen fuel cells already power ferries and yachts, usually with batteries on a DC grid. For the ETO this means new DC power electronics, DC protection, and a gas-safety system around the fuel cell space.</p>' +
      L(['Fuel cell basics and types – PEM, SOFC and others, fuels and reformers, ships in service.', 'DC grid and power electronics – converters, battery buffer, DC protection.', 'Safety and rules – the IMO interim guidelines, zones, ventilation, gas detection, shutdowns.']) +
      `<p>Not repeated here: battery ESS and BMS (${A('liion.html', 'Lithium-ion Battery Systems')}), hybrid architectures, DC bus modes and shore power (${A('hybrid.html', 'Hybrid Power, Batteries & Shore Power')}), Ex equipment and zones in general (${A('hazardous.html', 'Hazardous Areas')}), and gas detector types (${A('firegas.html', 'Fire & Gas Systems')}).</p>` + NOTE
    ],
    ['basics', '💧', 'Fuel cell basics & types', () =>
      F1() +
      H('Main fuel cell types') +
      TB(['Type', 'Electrolyte', 'Operating temp.', 'Electrical efficiency', 'Marine notes'], [
        ['PEM (proton exchange membrane)', 'Perfluorosulfonic acid polymer', '< 120 °C', '60 % direct H₂, 40 % reformed fuel', 'Highest score in the EMSA study; used on Hydra and Sea Change'],
        ['HT-PEM (high-temperature PEM)', 'Polymer membrane', 'Higher than PEM', '–', 'Less mature; addresses some low-temperature PEM problems (EMSA)'],
        ['PAFC (phosphoric acid)', 'Phosphoric acid in a matrix', '150–200 °C', 'about 40 %', '–'],
        ['MCFC (molten carbonate)', 'Molten carbonates in a matrix', '600–700 °C', 'about 50 %', '320 kW unit tested on an offshore supply vessel (DOE workshop)'],
        ['SOFC (solid oxide)', 'Yttria-stabilised zirconia', '500–1000 °C', 'about 60 %', 'With heat recovery, total fuel efficiency about 85 % (EMSA)']]) +
      '<p class="muted">Temperatures and efficiencies: US DOE fuel cell comparison chart (system values; editions differ slightly). EMSA’s 2017 study rated PEM, HT-PEM and SOFC the most promising for ships.</p>' +
      L([
        '<b>Cell and stack</b> – one cell gives about 0.7–0.9 V in practice (1.2 V theoretical) (NIST), falling as the load current rises, so cells are stacked in series; stack power depends on the number and size of cells (fueleconomy.gov). IMO: a stack is cells, separators, cooling plates, manifolds and a support structure that make DC, heat and reaction products (Circ.1647, 1.4.7).',
        '<b>Fuels</b> – hydrogen directly, or a primary fuel such as methanol or LNG converted to hydrogen-rich gas in a reformer (Circ.1647, 1.4.8, 1.4.10, 1.4.11). Carrying ammonia or methanol and reforming on board avoids storing hydrogen (California Air Resources Board).',
        '<b>Start-up and response</b> – a PEM fuel cell system can take up to 30 minutes to start (a system figure – fuel supply, heating, humidifying and checks, not the stack alone) and follows load changes slowly, so batteries are usually fitted (Aalborg University; TU Delft). A reformer is slower still (TU Delft naval study).',
        '<b>Heat</b> – a fuel cell gives heat as well as power; high-temperature types make useful waste heat (EMSA, SOFC).']) +
      H('Ships in service (examples)') +
      TB(['Ship', 'Fuel cells', 'Notes'], [
        ['MF Hydra (Norled, Norway)', '2 × 200 kW PEM (Ballard)', 'Liquid hydrogen; battery about 1.36–1.5 MWh (sources differ); approved for service 31 March 2023 (Statens vegvesen)'],
        ['Sea Change (USA)', '360 kW PEM (Cummins/Accelera)', '70 ft catamaran; public passenger service from July 2024 (Sandia/DOE report)'],
        ['Feadship “Breakthrough”', 'about 3 MW hydrogen', '118.8 m yacht, launched 2025; ABB Onboard DC Grid, two 3.2 MW Azipods; up to a week silent at anchor (ABB)']]) + NOTE
    ],
    ['dcgrid', '🔌', 'DC grid & power electronics', () =>
      F2() +
      L([
        '<b>Why DC</b> – a fuel cell stack and a battery both give DC, so a DC grid connects them with fewer conversion steps (ABB). ABS lists benefits of DC distribution: flexible equipment arrangement, better fuel efficiency, less vibration and noise, smaller and lighter equipment (ABS DC requirements).',
        '<b>Rules</b> – ABS “Requirements for Direct Current (DC) Power Distribution Systems for Marine and Offshore Applications” (2022) covers low-voltage DC up to 1500 V, as a supplement to its Marine Vessel Rules. It warns that AC requirements should not simply be applied to DC: protection and control philosophies differ.',
        '<b>DC/DC converter per stack</b> – matches the falling stack voltage to the bus and controls stack power (general practice). IMO requires protection of the fuel cell installation against short circuit and reverse current (Circ.1647, 4.1.3).',
        '<b>Battery buffer</b> – the fuel cell follows slow load changes; the battery takes the fast ones and the peaks (TU Delft; MOSES 2023 paper).']) +
      F3() +
      H('DC protection in brief') +
      L([
        '<b>The problem</b> – DC fault current rises very fast and never passes through zero, so AC-style protection is not adequate (Birmingham/SINTEF).',
        '<b>Three levels</b> (EPFL scheme): fast – solid-state bus-tie, up to several tens of µs; medium – feeder fuses or solid-state breakers, up to a few ms; slow – source shutdown.',
        '<b>Earthing matters</b> – how a DC earth fault behaves depends on the earthing arrangement of the DC system (ABB, Onboard DC Grid article).']) +
      H('ETO checks') +
      L(['Read converter and stack alarm logs after every trip – note which protection level acted.', 'Keep spare high-speed fuses of the exact type and rating – a standard fuse is too slow (see the fuse key in the drawing).', 'Check converter cooling (fans, liquid cooling, filters) and cable terminations with thermography.', 'Use only meters and probes rated for the DC bus voltage (CAT rating).', 'Isolate, lock out and prove dead before work: DC-link capacitors stay charged after a stop – wait the maker’s discharge time.']) + GP + NOTE
    ],
    ['safety', '🛡️', 'Safety & rules', () =>
      F4() +
      L([
        '<b>IMO guidelines</b> – Interim guidelines for the safety of ships using fuel cell power installations, MSC.1/Circ.1647 (approved MSC 105, 2022), for SOLAS ships under chapter II-1 part G. Goal: safe and reliable electrical and/or thermal energy from fuel cells, as safe and reliable as conventional machinery (1.1–1.3). Under revision; approval expected 2028 (DNV, CCC 11).',
        '<b>Hydrogen as fuel</b> – Interim guidelines for the safety of ships using hydrogen as fuel were approved at MSC 111 (May 2026) as MSC.1/Circ.1701 (MLIT Japan, MSC 111 report). They cover the hydrogen fuel system; the fuel cell power installation itself stays under MSC.1/Circ.1647.',
        '<b>Space concept</b> – the space is non-hazardous in normal conditions but can become hazardous in abnormal ones (2.1.1.2). Air locks where there is no direct access from the open deck (2.2.11). Alternatively the space may be inerted if nobody can enter during inerting (2.3.3).',
        '<b>Zones</b> – Zone 0: inside tanks, reformers, pipes with low-flashpoint or reformed fuel, and relief vents. Zone 1: the fuel cell space; open deck within 3 m of hydrogen, purge or ventilation outlets and exhausts; within 1.5 m of space entrances and ventilation inlets. Zone 2: 1.5 m around open Zone 1 areas, and air locks (4.2.2–4.2.4). IEC 60079-10-1:2020 may be used where the fixed zones do not fit (4.2.1).',
        '<b>Electrical equipment</b> – only where essential in hazardous areas, and certified and maintained to recognised standards (4.1.1, 4.1.2).',
        '<b>Alarms and shutdowns</b> – gas 20 % LEL alarm, 40 % LEL shutdown; loss of ventilation, loss of coolant, fire, emergency stop and stack surface over 300 °C each trigger a shutdown (5.6, Table 2). Bilge wells have level sensors; a liquid leak alarm is required (5.4, 5.6.2).',
        '<b>Risk assessment</b> – required for every new or changed fuel cell concept, including electrical failures and short blackouts (4.3).',
        '<b>Class and standards</b> – DNV class notation FC for fuel cell installations (DNV Alternative Fuels Insight); ABS “Requirements for Fuel Cell Power Systems” (2023). IMO refers to IEC 62282-3-100 and 62282-2-100 for fuel cell design (2.1.2).',
        '<b>Training</b> – IMO generic interim training guidelines for alternative fuels and new technologies, STCW.7/Circ.25 (2025). Fuel-cell-specific training guidance is still being developed (work to HTW 13, 2027) (IMO).']) +
      H('Before working in a fuel cell space') +
      L(['Fuel cell system shut down safely and isolated from the fuel system, fuel drained and equipment purged (2.2.4, 2.2.13).', 'Space ventilated and gas-free confirmed – check the gas detector readings.', 'Inerting system blocked: it must not run during maintenance (2.3.3.1.7).', 'Stack and converters electrically isolated and DC capacitors discharged.']) + NOTE
    ],
    ['eto', '🎓', 'What to remember', () =>
      L([
        'A fuel cell makes DC, heat and water from hydrogen and oxygen – about 0.7–0.9 V per cell (lower at high load), so cells are stacked.',
        'PEM: low temperature, the most used on ships; SOFC: high temperature, high efficiency with heat recovery.',
        'Fuel cells react slowly – a battery on the DC bus covers load steps.',
        'DC faults rise fast with no current zero: solid-state bus-tie (µs), fast fuses (ms), then source shutdown.',
        'Fuel cell space = Zone 1, negative-pressure ventilation with 2 × 100 % fans, flow/pressure proven.',
        'Gas: alarm at 20 % LEL, shutdown at 40 % LEL (hydrogen LEL 4 %).',
        'IMO MSC.1/Circ.1647 is interim and under revision – the approved design for your ship governs.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>Rules and references for the values and methods used here. Links open in a new tab; pages can move or change.</p>' +
      `<ol class="srcs">${SRC.map(([t, u]) => `<li>${X(u, t)}</li>`).join('')}</ol>`
    ]
  ];
  const SRC = [
    ['IMO MSC.1/Circ.1647 – Interim guidelines for the safety of ships using fuel cell power installations (official Spanish text, IMO)', 'https://wwwcdn.imo.org/localresources/es/MediaCentre/Documents/MSC.1-Circ.1647%20-.pdf'],
    ['IMO – Future fuels: safety guidelines (list of interim guidelines)', 'https://futurefuels.imo.org/safety-guidelines/'],
    ['MLIT Japan – outcome of IMO MSC 111 (May 2026): hydrogen-as-fuel interim guidelines approved as MSC.1/Circ.1701', 'https://www.mlit.go.jp/maritime/content/002022209.pdf'],
    ['DNV – IMO CCC 11: interim guidelines for hydrogen as fuel completed; fuel cell guideline revision', 'https://www.dnv.com/news/2025/imo-ccc-11-interim-guidelines-for-hydrogen-as-fuel-completed/'],
    ['IMO – Preparing seafarers for the energy transition (STCW.7/Circ.25 and fuel-specific training)', 'https://www.imo.org/en/mediacentre/hottopics/pages/preparing-seafarers-for-the-energy-transition.aspx'],
    ['US DOE – Fuel Cell Basics', 'https://www.energy.gov/eere/fuelcells/fuel-cell-basics'],
    ['US DOE – Comparison of fuel cell technologies (fact sheet)', 'https://www.energy.gov/eere/fuelcells/articles/comparison-fuel-cell-technologies-fact-sheet'],
    ['fueleconomy.gov – How fuel cells work (PEM)', 'https://www.fueleconomy.gov/feg/fcv_pem.shtml'],
    ['NIST – fuel cell basics (cell voltage)', 'https://www.nist.gov/node/1112066'],
    ['EMSA – Study on the use of fuel cells in shipping (2017)', 'https://emsa.europa.eu/publications/reports/item/2921-emsa-study-on-the-use-of-fuel-cells-in-shipping.html'],
    ['US DOE H2@Ports workshop 2019 – DNV GL fuel cell class rules (FC notations)', 'https://www.energy.gov/sites/prod/files/2019/10/f68/fcto-h2-at-ports-workshop-2019-vii3-teo.pdf'],
    ['DNV – Alternative Fuels Insight: class services (FC notation)', 'https://dnv.com/maritime/hub/decarbonize-shipping/services/class-services'],
    ['ABS – Requirements for Fuel Cell Power Systems for Marine and Offshore Applications (2023)', 'https://ww2.eagle.org/content/dam/eagle/rules-and-guides/current/other/312_requirements-for-fuel-cell-power-systems-for-marine-and-offshore-applications/312-fuel-cell-reqts-aug23.pdf'],
    ['ABS – Requirements for Direct Current (DC) Power Distribution Systems (2022)', 'https://ww2.eagle.org/content/dam/eagle/rules-and-guides/current/other/293-requirements-for-direct-current-(dc)-power-distribution-systems-for-marine-and-offshore-applications/293-dc-power-reqts-july22.pdf'],
    ['ABB – Fuel cell integration (marine)', 'https://www.abb.com/global/en/industries/marine/solutions/power/fuel-cell-integration'],
    ['ABB – Multi-megawatt fuel cell system for the first hydrogen fuel-cell superyacht', 'https://new.abb.com/news/detail/128127/abb-integrates-multi-megawatt-marine-fuel-cell-system-for-the-worlds-first-hydrogen-fuel-cell-superyacht'],
    ['ABB – Enhanced protection for closed bus-tie operation with Onboard DC Grid', 'https://new.abb.com/news/detail/125027/enhanced-protection-for-closed-bus-tie-operation-with-abbs-onboard-dc-grid'],
    ['ABB Generations – Onboard DC Grid (protection scheme, earthing)', 'https://library.e.abb.com/public/b4f3f099e9d21360c1257a8a003beac2/ABB%20Generations_20%20Onboard%20DC%20grid.pdf'],
    ['US DOE H2@Ports workshop 2019 – fuel cells on vessels (MCFC on an offshore supply vessel)', 'https://www.energy.gov/sites/prod/files/2019/10/f68/fcto-h2-at-ports-workshop-2019-viii4-boillot.pdf'],
    ['EPFL – Kim et al., protection of DC shipboard power systems (three-level scheme)', 'https://infoscience.epfl.ch/record/282193/files/2020_IEEE_Access_Kim.pdf'],
    ['University of Birmingham / SINTEF – DC fault current in marine DC grids', 'https://research.birmingham.ac.uk/en/publications/73eb406f-6059-488f-a8cc-3c88409f8e35'],
    ['Aalborg University – hybrid PEM fuel cell passenger ship (start-up time, slow response)', 'https://vbn.aau.dk/ws/files/767041129/1-s2.0-S0360319923050103-main.pdf'],
    ['TU Delft – fuel cell / battery propulsion (battery for transient loads)', 'https://repository.tudelft.nl/file/File_ace295aa-2765-45ba-a559-89a7ff7fc046'],
    ['California Air Resources Board – Ocean-going vessel emission control technology assessment (2026)', 'https://ww2.arb.ca.gov/sites/default/files/2026-06/2026-06-09_OGV%20Emission%20Control%20Technology%20Assessment_Final_ADA%20Compliant.pdf'],
    ['Statens vegvesen – MF Hydra sails on zero-emission liquid hydrogen (2023)', 'https://www.vegvesen.no/en/about-us/press-room/news-and-communications/2023/03/mf-hydra-sails-on-zero-emission-liquid-hydrogen/'],
    ['Baird Maritime – Vessel review: Hydra', 'https://www.bairdmaritime.com/work-boat-world/passenger-vessel-world/ro-pax/vessel-review-hydra-norled-takes-delivery-of-ferry-designed-to-run-on-liquid-hydrogen/'],
    ['Sandia / US DOE – Sea Change report (2025)', 'https://www.sandia.gov/app/uploads/sites/273/2025/02/Sea-Change-DOE-Report.pdf']
  ];
  ETO.page({
    title: 'Fuel Cells & DC Grids (Guide)', icon: '💧', accent: '#059669',
    subtitle: 'Fuel cells for the ETO: how a PEM cell works, fuel cell types and fuels, ships in service, DC grids with converters and battery buffer, DC fault protection, and the IMO fuel cell space safety rules.',
    refs: ['MSC.1/Circ.1647', 'MSC.1/Circ.1701', 'ABS DC 2022', 'IEC 62282', 'DOE / EMSA'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
