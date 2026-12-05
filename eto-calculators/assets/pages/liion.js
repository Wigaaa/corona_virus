(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const OL = arr => `<ol class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ol>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const X = (u, t) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}&nbsp;↗</a>`;
  const NOTE = '<p>General guidance, maker-neutral. Battery systems differ widely between makers and installations – the maker’s manuals, the approved class drawings, the class rules and the vessel’s own procedures always govern.</p>';
  const dl = (pts, arrow = true) => `<polyline class="ar dash" points="${pts}"${arrow ? ' marker-end="url(#ah)"' : ''}/>`;

  // ---------- Figure 1: battery system layout ----------
  const F1 = () => { const D = ETO.D;
    const s = D.hs('rack', `<rect x="30" y="50" width="200" height="250" rx="10" fill="none" stroke="var(--line)" stroke-width="1.8"/>` + D.t(40, 42, 'String 1 (rack)', 'lb', 'start')) +
      D.box(50, 66, 160, 40, 'Module 1', 'cells + module BMS', 'mod') + D.box(50, 120, 160, 40, 'Module 2', 'cells + module BMS', 'mod') + D.box(50, 174, 160, 40, 'Module 3 …', 'cells + module BMS', 'mod') +
      D.w('130,106 130,120') + D.w('130,160 130,174') +
      D.box(50, 236, 160, 44, 'String BMS', 'monitors + controls', 'bms', '', 'alt') +
      dl('50,86 40,86 40,258 46,258') + dl('50,140 40,140', false) + dl('50,194 40,194', false) + D.dot(40, 140) + D.dot(40, 194) +
      D.w('210,86 250,86') + D.hs('fu', `<rect class="hit" x="246" y="72" width="38" height="28"/><rect class="sym" x="250" y="79" width="30" height="14" rx="2"/><line class="w" x1="250" y1="86" x2="280" y2="86"/>`) + D.t(265, 70, 'fuse', 'bs') +
      D.w('280,86 300,86') + D.hbrk(300, 380, 86, 'kc') + D.t(340, 66, 'contactor', 'bs') +
      dl('210,250 240,250 240,120 340,120 340,101') +
      D.hs('dcb', `<rect class="hit" x="371" y="60" width="18" height="230"/><line class="bus" x1="380" y1="60" x2="380" y2="290"/>`) + D.t(380, 50, 'DC bus', 'lb') + D.dot(380, 86) +
      D.box(260, 226, 100, 44, 'String 2', 'same as 1', 's2', '', 'neu') + D.w('360,248 380,248') + D.dot(380, 248) +
      D.w('380,150 430,150') + D.dot(380, 150) + D.box(430, 124, 130, 52, 'Converter', 'DC/AC (inverter)', 'cv') +
      D.hbrk(560, 680, 150, 'acb') +
      D.hs('swbd', `<rect class="hit" x="671" y="60" width="18" height="230"/><line class="bus" x1="680" y1="60" x2="680" y2="290"/>`) + D.t(680, 50, 'Main switchboard (AC)', 'lb') + D.dot(680, 150) +
      D.box(430, 236, 150, 44, 'PMS / EMS', 'power + energy mgmt', 'ems') +
      dl('130,280 130,320 505,320 505,284') + dl('495,236 495,180');
    return ETO.fig({ id: 'lil', title: 'Battery system layout – single-line, simplified', w: 760, h: 340, minw: 600, svg: s,
      keys: {
        rack: ['String (rack)', 'Modules connected in series to reach the system voltage form a string; several strings can be connected in parallel for capacity and redundancy. The rack holds the modules and, in most designs, the cooling (air or liquid).'],
        mod: ['Module', 'A group of cells in series / parallel, with its own monitoring board (module BMS) for cell voltages and temperatures. Modules are joined in series inside the string.'],
        bms: ['Battery management system (BMS)', 'Monitors cell voltages, temperatures and current, estimates state of charge (SoC) and state of health (SoH), balances the cells and opens the string contactor when a limit is exceeded. UK MGN 550 describes it as the part that “calculates electric and thermal functions of the battery system and provides communication between the battery system and upper level control systems”.'],
        fu: ['String fuse', 'Short-circuit protection of the string. Type and rating are per the maker’s design.'],
        kc: ['String contactor / breaker', 'Connects the string to the DC bus. Opened by the BMS on a fault or limit, and by the safety system / emergency stop. Opening it does NOT discharge the cells – the modules stay live inside.'],
        dcb: ['DC bus', 'Common DC link for the strings. In a DC-grid ship the converters for propulsion and the switchboard connect to it.'],
        s2: ['Further strings', 'Parallel strings, each with its own BMS, contactor and fuse, so one string can be isolated while the others stay in service (if the design allows).'],
        cv: ['Converter', 'Inverter (DC/AC) or DC/DC converter between the battery and the ship’s grid. It controls charge and discharge power within the limits the BMS reports.'],
        acb: ['Converter breaker', 'Connects the converter to the AC switchboard.'],
        swbd: ['Main switchboard', 'The battery supplies or absorbs power here – peak shaving, spinning reserve, zero-emission mode, depending on the design.'],
        ems: ['PMS / EMS', 'The power / energy management system decides how much the battery charges or discharges and sends the set-point to the converter; it receives SoC, available power and alarms from the BMS (dashed = data).'] } }); };

  // ---------- Figure 2: thermal runaway stepper ----------
  const F2 = () => { const D = ETO.D, cx = i => 98 + 72 * i;
    let cells = '';
    for (let i = 0; i < 6; i++) cells += `<rect class="sym" x="${cx(i) - 28}" y="96" width="56" height="100" rx="5"/>` + D.t(cx(i), 152, 'cell', 'bs');
    const red = i => `<rect class="blk red" x="${cx(i) - 28}" y="96" width="56" height="100" rx="5"/>`;
    const s = D.hs('mod', `<rect x="40" y="60" width="480" height="170" rx="10" fill="none" stroke="var(--line)" stroke-width="1.8"/>` + D.t(52, 78, 'Battery module', 'lb', 'start')) +
      D.hs('cell', cells) +
      `<g data-v="h1">${D.hs('hot', red(2) + D.t(cx(2), 182, 'heating', 'lb'))}</g>` +
      `<g data-v="p1">${D.hs('prop', red(1) + red(3) + D.t(cx(1), 152, 'heated', 'bs') + D.t(cx(3), 152, 'heated', 'bs') + `<polyline class="ar fp" style="stroke-dasharray:none" points="${cx(2) - 10},84 ${cx(1) + 8},84" marker-end="url(#ah)"/><polyline class="ar fp" style="stroke-dasharray:none" points="${cx(2) + 10},84 ${cx(3) - 8},84" marker-end="url(#ah)"/>`)}</g>` +
      `<g data-v="f1">${D.hs('fire', `<path class="flt" d="M${cx(2) + 2} 104l-12 18h9l-10 20 19-24h-9l10-14z"/>`)}</g>` +
      `<g data-v="v1">${D.hs('gas', D.pa(`${cx(2)},94 ${cx(2)},52`) + `<ellipse class="blk alt" cx="${cx(2)}" cy="36" rx="34" ry="14"/><ellipse class="blk alt" cx="${cx(2) + 40}" cy="26" rx="22" ry="10"/>` + D.t(cx(2) + 68, 30, 'off-gas: flammable + toxic', 'lb', 'start'))}</g>` +
      [0, 1, 2, 3, 4, 5].map(i => dl(`${cx(i)},196 ${cx(i)},244`, false) + (i > 0 && i < 5 ? D.dot(cx(i), 244) : '')).join('') +
      dl(`${cx(0)},244 ${cx(5)},244`, false) + D.dot(280, 244) + dl('280,244 280,258') +
      D.box(200, 262, 160, 44, 'BMS', 'cell V · temperature · current', 'bms', '', 'alt') +
      `<g data-v="ba">${D.box(200, 262, 160, 44, 'BMS ALARM', 'high cell temperature', 'bms', '', 'red')}</g>` +
      D.box(540, 66, 150, 44, 'Gas detector', 'close to the battery', 'gd') +
      `<g data-v="ga">${D.box(540, 66, 150, 44, 'GAS ALARM', 'off-gas detected', 'gd', '', 'red')}</g>` +
      D.box(540, 126, 150, 44, 'Smoke / heat det.', 'battery space', 'sd') +
      `<g data-v="sa">${D.box(540, 126, 150, 44, 'FIRE ALARM', 'smoke / heat', 'sd', '', 'red')}</g>` +
      `<g data-v="act">${dl('615,170 615,190')}${dl('360,284 536,284')}${D.hs('act', `<rect class="blk" x="540" y="192" width="150" height="114" rx="9"/>` + D.t(615, 212, 'Safety actions', 'bl') +
        ['Alarms bridge / ECR', 'Battery disconnected', 'Ventilation per design', 'Fixed fire system', 'Emergency plan'].map((t, j) => D.t(552, 232 + 16 * j, '▸ ' + t, 'bs', 'start')).join(''))}</g>`;
    return ETO.fig({ id: 'lit', title: 'Thermal runaway in a module – how it develops (simplified)', w: 700, h: 320, minw: 560, svg: s,
      steps: [
        { t: 'Normal operation', d: 'All cells within their voltage and temperature limits. The BMS measures cell voltages, temperatures and current continuously (dashed = data).', show: [] },
        { t: 'One cell starts to heat', d: 'Internal short (defect, dendrites), overcharge, over-discharge, external short, overheating or mechanical damage makes one cell heat up. The BMS sees the temperature rise, alarms and opens the contactor – but once runaway has started inside the cell, isolating it does not stop it.', show: ['h1', 'ba'] },
        { t: 'The cell vents off-gas', d: 'The failing cell vents a flammable and toxic gas mixture (typically H₂, CO, CO₂, hydrocarbons and HF). A gas detector close to the battery gives the earliest warning – often before smoke or flame.', show: ['h1', 'ba', 'v1', 'ga'] },
        { t: 'Runaway and propagation', d: 'The cell goes into runaway and may ignite. Its heat can drive the neighbouring cells, then the module and the system, into runaway – the gas may also ignite or build up and explode in the space.', show: ['h1', 'ba', 'v1', 'ga', 'f1', 'p1', 'sa'] },
        { t: 'Safety system and crew response', d: 'The battery safety system acts as designed and approved: alarms, disconnection, ventilation actions, fixed fire-extinguishing. The crew follows the vessel’s emergency response plan – no entry until the procedure allows it, boundary cooling and a re-ignition watch.', show: ['h1', 'ba', 'v1', 'ga', 'f1', 'p1', 'sa', 'act'] }],
      keys: {
        mod: ['Module', 'Cells packed together in a module. Cell spacing, barriers and cooling are designed to limit propagation from one cell to the next.'],
        cell: ['Cell', 'The basic electrochemical unit. All the stored energy is inside the cells – it cannot be switched off.'],
        hot: ['Failing cell', 'Self-heating cell: the internal reactions speed up faster than heat can be removed.'],
        prop: ['Propagation', 'Heat from the failed cell drives its neighbours into runaway. UK MGN 550: “a single cell defect may cascade through a module, and an entire battery system”.'],
        fire: ['Ignition', 'The vented gas or the cell may ignite. Re-ignition after the fire seems out is possible while cells are still hot.'],
        gas: ['Off-gas', 'Mixture of hydrogen, carbon monoxide, carbon dioxide, hydrocarbons (e.g. methane, ethylene) and hydrogen fluoride. Composition and volume depend on chemistry and state of charge.'],
        bms: ['BMS', 'Cell voltage, temperature and current monitoring with alarms and trips. Its limits must never be bypassed.'],
        gd: ['Gas detector', 'Detects battery off-gas. A DNV joint industry study recommends a gas sensor installed close to the battery for early detection.'],
        sd: ['Smoke / heat detection', 'Fire detection in the battery space, as required by class and flag.'],
        act: ['Safety actions', 'What happens is set by the approved design and the vessel’s procedures – this list is a general example, not a sequence to follow.'] } }); };

  // ---------- Figure 3: battery room safety systems ----------
  const F3 = () => { const D = ETO.D;
    const det = (x, y, k, lab) => D.hs(k, `<circle class="sym" cx="${x}" cy="${y}" r="11"/>` + D.t(x, y + 4, lab, 'bs'));
    const damper = (x, y, k) => D.hs(k, `<rect class="sym" x="${x - 8}" y="${y - 8}" width="16" height="16" rx="2"/><line class="w" x1="${x - 6}" y1="${y + 6}" x2="${x + 6}" y2="${y - 6}"/>`);
    const s = D.hs('room', `<rect x="90" y="50" width="450" height="290" rx="4" fill="none" stroke="var(--ink-2)" stroke-width="3"/>` + D.t(90, 40, 'Battery room – dedicated space', 'lb', 'start')) +
      D.box(120, 130, 100, 170, 'Rack 1', 'modules + BMS', 'rack') + D.box(250, 130, 100, 170, 'Rack 2', 'modules + BMS', 'rack') +
      // exhaust
      D.box(440, 66, 80, 40, 'Exhaust', 'fan', 'fan') + D.pa('480,66 480,12') + damper(480, 50, 'fd') + D.t(492, 24, 'to open deck', 'bs', 'start') +
      // supply
      D.pa('14,316 104,316') + damper(90, 316, 'fd') + D.t(14, 306, 'Air in', 'bs', 'start') +
      // HVAC
      D.box(395, 230, 130, 50, 'HVAC', 'temperature control', 'hvac') +
      // fixed fire-extinguishing
      D.hs('fx', `<rect class="hit" x="14" y="96" width="340" height="22"/><polyline class="w" points="14,104 350,104"/>` + [145, 195, 275, 325].map(x => `<path class="w" d="M${x - 5} 104h10l-5 8z"/>`).join('') + D.t(14, 124, 'Fixed fire', 'bs', 'start') + D.t(14, 138, 'system', 'bs', 'start')) +
      // detection
      det(170, 80, 'sd', 'S') + det(300, 80, 'sd', 'S') + det(235, 150, 'gd', 'G') +
      dl('181,80 289,80', false) + dl('311,80 380,80 380,320', false) + dl('235,161 235,320', false) + D.dot(380, 320) +
      dl('235,320 556,320 556,178 566,178') +
      // outside
      D.box(570, 150, 190, 56, 'Battery safety system', 'detection → actions', 'sp', '', 'alt') +
      D.box(570, 60, 190, 44, 'Emergency stop', 'outside the room', 'es', '', 'red') + dl('665,104 665,146') +
      D.box(570, 250, 190, 44, 'Alarms', 'bridge / ECR', 'al') + dl('665,206 665,246');
    return ETO.fig({ id: 'lir', title: 'Battery room – safety systems (typical arrangement, simplified)', w: 780, h: 350, minw: 620, svg: s,
      keys: {
        room: ['Battery room', 'A dedicated space for the battery, with the fire integrity, ventilation, temperature control, detection and extinguishing required by class and flag. No unrelated equipment or stores; access restricted; warning signs at the door.'],
        rack: ['Battery racks', 'Strings of modules with their BMS. Racks secured for ship motion; clearances for cooling and access as per the maker.'],
        fan: ['Exhaust fan', 'Removes heat and off-gas. In DNV rules, off-gas detection is used to start a mechanical fan automatically in certain arrangements; fan type (e.g. spark-free) and ventilation rate per class. A DNV study found ventilation alone is not enough if a significant part of the battery ignites.'],
        fd: ['Fire damper', 'Closes the ventilation openings when the fixed fire-extinguishing system is used, as the approved design requires. Ventilation and damper logic must not be changed without class approval.'],
        hvac: ['HVAC / cooling', 'Keeps the room and the cells within the maker’s temperature range – temperature has a strong effect on battery life and safety.'],
        fx: ['Fixed fire-extinguishing', 'Type and quantity as required by class and accepted for the battery. An EMSA study describes heat and smoke detection with a water-based fixed system as generally seen as a reliable approach.'],
        sd: ['Smoke / heat detectors (S)', 'Fire detection in the space – part of the approved fire detection system.'],
        gd: ['Gas detector (G)', 'Detects battery off-gas (e.g. H₂ / CO), installed close to the battery for early warning. Its alarm can start the safety actions before a fire develops.'],
        sp: ['Battery safety system', 'Takes the detector, BMS and E-stop signals and carries out the designed actions – alarms, battery disconnection, ventilation control, release of the fire system (automatic or manual, per design). Independent of the BMS where class requires.'],
        es: ['Emergency stop / disconnection', 'Disconnects the battery from outside the space, where class requires. Remember: it opens the contactors – the cells remain charged.'],
        al: ['Alarms', 'Battery, gas and fire alarms to the bridge and engine control room.'] } }); };

  const S = [
    ['overview', '🔋', 'Overview', () =>
      `<p>Lithium-ion battery energy storage systems (BESS) are now used on hundreds of ships for hybrid and fully electric propulsion, peak shaving and spinning reserve. EMSA counted more than 800 battery ships in operation worldwide, around 60 % of them in Europe (EMSA, 2023).</p>` +
      H('What makes them different') + L([
        'The energy is stored inside the cells: opening breakers or contactors isolates the battery from the grid but does <b>not</b> make the modules dead.',
        'The main hazard is <b>thermal runaway</b>: one failing cell can heat, vent flammable and toxic gas, ignite and spread to the next cells.',
        'Safety relies on layers: the cells and modules, the BMS, the battery space (ventilation, cooling, detection, fire-extinguishing) and the crew’s procedures.',
        'There is still no international (IMO) regulatory instrument for battery safety on ships – class rules, flag-state guidance and the EMSA guidance fill the gap (see Rules & guidance).']) +
      H('Where to find more') + L([
        `Hybrid architectures, operating modes and the class notations: ${A('hybrid.html', 'Hybrid Power, Batteries & Shore Power')}.`,
        `Lead-acid / NiCd batteries, chargers, UPS and conventional battery rooms: ${A('upsguide.html', 'Battery & UPS Systems')}.`]) + NOTE
    ],
    ['cells', '🧩', 'Cells, modules & BMS', () =>
      F1() + H('From cell to system') + TB(['Level', 'What it is'], [
        ['Cell', 'The basic unit – cylindrical, prismatic or pouch. Nominal voltage about 3.2 V (LFP) to 3.6–3.7 V (NMC) per cell.'],
        ['Module', 'Cells in series / parallel in one housing, with a monitoring board for cell voltages and temperatures.'],
        ['String / rack', 'Modules in series to reach the DC system voltage, with a string BMS, contactor(s) and fuse.'],
        ['System', 'One or more strings in parallel, the battery space, cooling, the safety systems and the converter to the ship’s grid.']]) +
      H('Chemistry (common types)') + L([
        'LFP (lithium iron phosphate): lower energy density, regarded as more thermally stable – in tests LFP cells react more slowly and at higher temperatures than NMC.',
        'NMC (nickel manganese cobalt oxide): higher energy density; a 2024 literature review found NMC cells generate larger off-gas volumes than LFP.',
        'The chemistry is part of the type approval – a battery cannot be replaced by another chemistry or maker without approval.']) +
      H('What the BMS does') + L([
        'Measures every cell voltage, cell / module temperatures and string current.',
        'Estimates state of charge (SoC) and state of health (SoH), and reports the available charge / discharge power to the PMS / EMS.',
        'Balances the cells so they stay at the same state of charge.',
        'Gives alarms and opens the string contactor when a voltage, current or temperature limit is exceeded.',
        'Logs events and data – the maker uses them for fault analysis and warranty; download and keep them after any event.']) +
      L(['The BMS settings and limits are part of the approved design – never change or bypass them. Safety functions may be required to be independent of the control functions (per class rules).']) + NOTE
    ],
    ['runaway', '🔥', 'Thermal runaway & off-gas', () =>
      F2() + H('Causes') + L([
        'Internal short circuit – manufacturing defect, lithium dendrites, ageing.',
        'Electrical abuse – overcharge, over-discharge, external short circuit.',
        'Thermal abuse – overheating from failed cooling, a fire nearby or poor connections.',
        'Mechanical abuse – crushing, penetration, dropped modules, water ingress.']) +
      H('Off-gas') + L([
        'Studies list carbon monoxide, carbon dioxide, methane, ethylene, ethane, fluoroethane, hydrogen and hydrogen fluoride as common products of a cell in runaway.',
        'The mixture is flammable: in one NMC cell test the maximum CO, methane and ethylene concentrations were inside their explosive ranges. In an enclosed space the gas can build up and explode.',
        'It is also toxic: HF and CO. A 2024 review found LFP off-gas more toxic than NMC (per volume) and NMC releasing more gas; toxicity also varies with state of charge.',
        'Gas can be released before any smoke or flame – that is why gas detection close to the battery gives the earliest warning.']) +
      H('Propagation') + L([
        'UK MGN 550: “a single cell defect may cascade through a module, and an entire battery system, quickly turning into a thermal runaway event”.',
        'It also says cooling systems “should be designed effectively to prevent thermal runaway due to a single overheating cell, module, or entire battery”.',
        'Class rules require the propagation risk to be addressed in the design (by test or analysis, per class rules).',
        'Once runaway has started in a cell it cannot be stopped electrically.']) + NOTE
    ],
    ['room', '🏠', 'Battery room design & safety systems', () =>
      F3() + H('The battery space (qualitative)') + L([
        'Dedicated space with fire-rated boundaries, used only for the battery and its systems.',
        'Ventilation independent of other spaces; fans and dampers as approved. In DNV rules, off-gas detection starts mechanical ventilation automatically in certain arrangements.',
        'HVAC / cooling keeps the cells within the maker’s temperature range.',
        'Gas detection (off-gas), plus smoke / heat detection.',
        'Fixed fire-extinguishing system as required by class and accepted for the battery type – EMSA notes that heat and smoke detection with a water-based fixed system is generally seen as a reliable approach.',
        'Emergency disconnection of the battery from outside the space, where class requires.',
        'Ventilation is not the whole answer: a DNV study concluded that ventilation alone will not adequately prevent gas build-up if a significant part of the battery system ignites.']) +
      H('Do not') + L([
        'Change the ventilation set-up, dampers, detector positions or safety-system logic without class approval.',
        'Store anything in the battery room or block access to the racks.',
        'Leave HVAC or cooling faults unattended – high temperature shortens life and raises risk.']) + NOTE
    ],
    ['rules', '📜', 'Rules & guidance', () =>
      TB(['Document', 'Status / content'], [
        ['IMO', 'No IMO instrument yet. MSC 110 (2025) asked the Sub-Committee on Ship Systems and Equipment (SSE) to work on battery safety; SSE 12 agreed to develop interim guidelines for the safety of ships using battery energy storage systems (work in progress).'],
        ['EMSA – Guidance on the Safety of BESS On-board Ships', 'Version 1.0, November 2023. Non-mandatory good-practice guidance for administrations and industry: battery and energy management, fire safety, support spaces, operational procedures, shore-side charging.'],
        ['DNV Rules Pt.6 Ch.2 Sec.1', 'Battery power. Class notations Battery(Safety) and Battery(Power).'],
        ['ABS – Requirements for Use of Lithium-ion Batteries in the Marine and Offshore Industries', 'December 2025 edition (renamed from “Guide”). The 2024 edition added requirements for system components, ventilation, environment control and gas detection.'],
        ['UK MCA – MGN 550 (M+F) Amendment 1', 'Guidance for safe design, installation and operation of lithium-ion batteries (January 2024): system design, BMS, battery space, ventilation.'],
        ['USCG Safety Alert 14-25', 'July 2025 alert on Li-ion battery systems on vessels; points to design guidance on fire / smoke / gas detection and water-based fixed fire suppression.'],
        ['IEC 62619:2022', 'Safety requirements and tests for secondary lithium cells and batteries for industrial applications – stationary and motive, including marine.'],
        ['IEC 62620', 'Marking, tests and performance requirements for secondary lithium cells and batteries for industrial applications.']]) +
      L([
        `Other class societies (LR, BV, ClassNK, KR, CCS …) have their own battery rules and notation names – see the class section of ${A('hybrid.html', 'Hybrid Power, Batteries & Shore Power')}.`,
        'This guide quotes no capacity thresholds, ventilation rates or extinguishing quantities – take them from the class rules and flag requirements in force for the vessel.']) + NOTE
    ],
    ['ops', '🛠️', 'Operation, maintenance & emergency', () =>
      H('Routine checks') + L([
        'BMS / EMS screen: no active alarms, cell voltages and temperatures even (watch the spread between the highest and lowest cell), SoC and SoH trends.',
        'Battery room: HVAC and cooling running, room temperature normal, ventilation and dampers in their normal position, no smell, no leaks from liquid cooling.',
        'Gas, smoke and heat detection healthy (no faults or inhibits); fixed fire system ready.',
        'Keep the state-of-charge window, charge / discharge limits and rest periods given by the maker.']) +
      H('Maintenance and work on the battery') + L([
        'Work only as allowed by the maker’s manual and by trained, authorised persons; some tasks are maker-only.',
        'Isolation opens the contactors – the modules and string busbars stay live. Use DC-rated test equipment, insulated tools and the PPE the maker specifies.',
        'Periodic tests as per the maker / class: BMS and safety-system functions, detectors, emergency stop, insulation monitoring.',
        'Report and investigate any cell that drifts, overheats or shows damage; follow the maker’s procedure for damaged modules – never reuse them.']) +
      H('Emergency (follow the vessel’s plan)') + OL([
        'Raise the alarm and follow the vessel’s emergency response plan for battery gas / fire.',
        'Make sure the battery is disconnected (emergency stop from outside the space if fitted).',
        'Do not enter the battery space after a gas or fire alarm until the procedure permits it – the off-gas is flammable and toxic.',
        'Ventilation, damper and fire-system actions as the procedure and the approved design say.',
        'Boundary cooling and a re-ignition watch – runaway can restart in hot cells.',
        'Contact the maker; keep the BMS logs and do not reconnect the battery until it has been checked.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'How the battery is built on your ship: number of strings, modules per string, chemistry, system voltage, and where the contactors, fuses and emergency stops are.',
        'That opening contactors does not make the modules dead – the energy stays in the cells.',
        'How to read the BMS: cell voltage and temperature spread, SoC, SoH, alarms and the event log.',
        'The thermal runaway chain: abuse or defect → heating → off-gas → runaway → propagation, and why gas detection comes first.',
        'The battery room safety systems: ventilation and dampers, HVAC, gas / smoke / heat detection, fixed fire system, emergency stop – and their tests.',
        'Which class rules and notations apply to the vessel, and that BMS limits and safety logic must never be changed or bypassed.',
        'The vessel’s emergency plan for battery gas and fire – including no entry and re-ignition watch.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>The rules, standards and public documents used to check the facts in this guide. Most standards and class rules are paid or registration documents – the links go to official or reference pages. Links open in a new tab; pages can move or change.</p>' +
      `<ol class="srcs">${SRC.map(([t, u]) => `<li>${X(u, t)}</li>`).join('')}</ol>`
    ]
  ];
  const SRC = [
    ['EMSA – Guidance on the Safety of Battery Energy Storage Systems (BESS) On-board Ships (2023)', 'https://emsa.europa.eu/publications/item/5061-battery-energy-storage-systems-bess.html'],
    ['EMSA – news: new guidance on the safety of battery energy storage systems', 'https://www.emsa.europa.eu/newsroom/latest-news/item/5065-new-guidance-on-the-safety-of-battery-energy-storage-systems.html'],
    ['EMSA – electrification: battery energy storage systems', 'https://www.emsa.europa.eu/electrification/bess.html'],
    ['DNV – IMO Sub-Committee on Ship Systems and Equipment (SSE 12)', 'https://www.dnv.com/news/2026/imo-sub-committee-on-ship-systems-and-equipment-sse-12/'],
    ['DNV-RU-SHIPS Part 6 Chapter 2 (listing)', 'https://standards.globalspec.com/std/14637664/dnv-ru-ships-part-6-chapter-2'],
    ['DNV – joint industry report: recommendations for enhanced battery safety on vessels', 'https://dnv.com/news/new-dnv-gl-joint-industry-report-offers-recommendations-for-enhanced-battery-safety-on-vessels-164738'],
    ['DNV GL – Handbook for Maritime and Offshore Battery Systems', 'https://www.sustainable-ships.org/s/DNV_GL_Handbook_Maritime_Offshore_Battery_Systems.pdf'],
    ['ABS – Requirements for Use of Lithium-ion Batteries in the Marine and Offshore Industries (Dec 2025)', 'https://ww2.eagle.org/content/dam/eagle/rules-and-guides/current/other/275-requirements-for-use-of-lithium-ion-batteries-in-the-marine-and-offshore-industries-2025/275-lithium-ion-batteries-reqts-dec25.pdf'],
    ['UK MCA – MGN 550 (M+F) Amendment 1: lithium-ion batteries', 'https://www.gov.uk/government/publications/mgn-550-mf-amendment-1-electrical-installations-guidance-for-safe-design-installation-and-operation-of-lithium-ion-batteries/mgn-550-mf-amendment-1-electrical-installations-guidance-for-safe-design-installation-and-operation-of-lithium-ion-batteries'],
    ['USCG – Safety Alert 14-25: lithium-ion battery systems', 'https://www.dco.uscg.mil/Portals/9/DCO%20Documents/5p/CG-5PC/INV/Alerts/USCGSA_1425.pdf'],
    ['IEC – IEC 62619:2022 Safety requirements for secondary lithium cells and batteries for industrial applications', 'https://webstore.iec.ch/publication/64073'],
    ['EU JRC – secondary lithium batteries (IEC 62620 summary)', 'https://ses.jrc.ec.europa.eu/eirie/en/taxonomy/term/1185'],
    ['Bugryniec et al. (2024) – review of Li-ion off-gas volume, composition and toxicity, Journal of Energy Storage', 'https://eprints.whiterose.ac.uk/id/eprint/227052'],
    ['University of Sheffield – research on battery fire and toxicity risks', 'https://sheffield.ac.uk/cmbe/news/new-research-paves-way-safer-batteries-reduced-fire-and-toxicity-risks'],
    ['SINTEF / DNV – risk handling of lithium-ion batteries (presentation)', 'https://www.sintef.no/globalassets/project/hfc/documents/6-risk-handling-of-lithium-ion-batteries-hfc.pdf'],
    ['Chalmers – battery room ventilation for fully electric Ro-Pax ferries (report)', 'https://research.chalmers.se/publication/538183/file/538183_Fulltext.pdf']
  ];
  ETO.page({
    title: 'Lithium-ion Battery Systems (Guide)', icon: '🪫', accent: '#7c3aed',
    subtitle: 'Shipboard lithium-ion battery energy storage: cells, modules and BMS, thermal runaway and off-gas, battery room design and safety systems, class rules and guidance, operation and emergency response.',
    refs: ['EMSA BESS Guidance', 'DNV Pt.6 Ch.2 Sec.1', 'IEC 62619', 'MGN 550'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
