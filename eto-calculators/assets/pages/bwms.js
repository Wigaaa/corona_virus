(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const NOTE = '<p>General guidance only – values are typical. The BWM Convention, the system’s type-approval certificate (IMO / USCG), the ship’s approved BWM Plan, flag / port-state requirements and the maker’s manuals always govern.</p>';

  const NF1 = () => { const D = ETO.D; return ETO.fig({ id: 'buv', title: 'UV ballast water treatment – ballasting and deballasting (typical)', w: 860, h: 380, minw: 680,
  svg: D.box(20, 150, 110, 44, 'Sea chest', '', 'sc') + D.w('130,172 170,172') +
    D.box(170, 150, 110, 44, 'Ballast pump', '', 'bp') + D.w('280,172 320,172') + D.dot(300, 172) +
    D.box(320, 150, 110, 44, 'Filter', 'auto backflush', 'fl') + D.w('430,172 470,172') + D.dot(450, 172) +
    D.w('300,172 300,110 450,110 450,172') + D.t(375, 132, 'filter bypass', 'bs') +
    D.box(470, 150, 130, 44, 'UV reactor', 'lamps · sensors', 'uv') + D.w('600,172 640,172') +
    D.box(640, 150, 100, 44, 'Flow meter', '+ flow control', 'fm') + D.w('740,172 770,172') + D.dot(755, 172) +
    D.box(770, 150, 80, 44, 'Tanks', '', 'tk') +
    D.w('375,194 375,240') + D.pa('375,240 375,262', '') + D.t(375, 278, 'backflush overboard', 'bs') +
    D.w('755,172 755,240') + D.pa('755,240 755,262', '') + D.t(755, 278, 'overboard', 'bs') +
    D.w('810,194 810,320 225,320 225,194') + D.t(520, 312, 'deballast suction from tanks', 'bs') +
    D.box(20, 30, 200, 50, 'BWMS control (PLC)', 'dose · valves · log', 'plc') + D.pa('220,55 590,55 590,148', 'dash') +
    `<g data-v="rd">` + D.t(535, 226, 'warming up – ballast pump blocked', 'warn') + `</g>` +
    `<g data-v="ba">` + D.pa('134,162 166,162', 'c1') + D.pa('284,162 316,162', 'c1') + D.pa('434,162 466,162', 'c1') + D.pa('604,162 636,162', 'c1') + D.pa('744,162 768,162', 'c1') + D.pa('385,200 385,236', 'c1') + `</g>` +
    `<g data-v="de">` + D.pa('820,200 820,312', 'c2') + D.pa('700,330 300,330', 'c2') + D.pa('215,312 215,200', 'c2') + D.pa('310,100 440,100', 'c2') + D.pa('460,112 460,160', 'c2') + D.pa('604,184 636,184', 'c2') + D.pa('765,200 765,240', 'c2') + `</g>` +
    `<g data-v="ds">` + D.t(535, 226, 'dose ≈ intensity × time', 'lb') + D.t(690, 136, 'flow limited', 'lb') + `</g>`,
  steps: [
    { t: 'System ready first', d: 'UV lamps need a warm-up period – the ballast pumps must not start before the system reports ready; interlocks prevent it.', show: ['rd'] },
    { t: 'Ballasting', d: 'Sea water → pump → filter (backflush overboard at the uptake location) → UV reactor → flow meter / flow control → tanks.', show: ['ba'] },
    { t: 'Deballasting', d: 'Most UV systems treat again at discharge: tanks → pump → filter usually bypassed → UV reactor → flow meter / flow control → overboard. Uptake and discharge both pass the flow meter, so the discharge dose and volume are calculated and logged too. The system must run during deballasting too.', show: ['de'] },
    { t: 'Dose control', d: 'Dose ≈ intensity × exposure time. The PLC adjusts lamp power and / or limits flow to keep the dose above the approved minimum; with turbid water (low UV transmittance) it reduces flow or alarms.', show: ['ds'] }],
  keys: {
    sc: ['Sea chest', 'Uptake from sea.'],
    bp: ['Ballast pump', 'Must not exceed the treatment rated capacity; filter and reactor pressure drop reduce its capacity.'],
    fl: ['Automatic backflush filter', 'Typically 20–50 µm; backflush on high dP and / or time while staying in service. Repeated backflush or high dP: sediment, mesh damage or backflush failure.'],
    uv: ['UV reactor', 'Lamps in quartz sleeves, intensity sensors, wipers, temperature protection. Lamps contain mercury – hazardous waste.'],
    fm: ['Flow meter and flow control valve', 'Electromagnetic meter (needs a full pipe, straight runs, correct earthing) – both uptake and discharge flow pass through it; its 4–20 mA signal is logged; a failed meter usually stops treatment.'],
    tk: ['Ballast tanks', 'Remote valves select treatment, bypass, backflush and overboard routes; their positions are logged.'],
    plc: ['BWMS control', 'Calculates dose, controls lamp power and flow, logs data and valve positions (proves treatment and no unrecorded bypass).'] } }); };
  const NF2 = () => { const D = ETO.D; return ETO.fig({ id: 'bec', title: 'Electro-chlorination BWMS – uptake dosing and discharge neutralisation (typical)', w: 860, h: 470, minw: 680,
  svg: D.box(20, 48, 120, 44, 'Ballast pump', 'ballasting', 'bp') + D.pa('140,70 168,70', '') + D.box(170, 48, 110, 44, 'Filter', 'backflush', 'fl') +
    D.w('280,70 738,70') + D.dot(320, 70) + D.dot(620, 70) + D.pa('690,70 736,70', '') + D.box(740, 48, 110, 44, 'Ballast tanks', '', 'tk') +
    D.dot(690, 70) + D.w('690,70 690,40') + D.hs('tro', `<circle class="sym" cx="690" cy="30" r="10"/>`) + D.t(676, 34, 'TRO (uptake)', 'bs', 'end') +
    D.w('320,70 320,170') + D.pa('320,120 320,140', '') + D.box(260, 170, 120, 40, 'Booster pump', 'side stream', 'bs') + D.pa('380,190 418,190', '') +
    D.box(420, 170, 140, 40, 'Electrolyser cells', '', 'el') + D.pa('560,190 598,190', '') +
    D.box(420, 270, 140, 40, 'Rectifier', 'DC – high current', 'rec', '', 'alt') + D.w('490,270 490,210') +
    D.box(600, 170, 120, 40, 'Degas tank', 'H₂ separation', 'dg') + D.w('640,170 640,120 620,120') + D.pa('620,120 620,74', 'c2') + D.t(612, 110, 'dosing', 'bs', 'end') +
    D.pa('660,210 660,268', '') + D.t(666, 244, 'H₂', 'bs', 'start') + D.box(600, 270, 120, 40, 'Dilution fan', 'H₂ detectors', 'fan') + D.pa('720,290 760,290', '') + D.t(766, 294, 'vent', 'bs', 'start') +
    D.pa('600,290 562,290', 'dash') + D.t(500, 330, 'interlock: ventilation proven', 'bs') +
    D.w('830,92 830,400 782,400') + D.pa('830,250 830,280', '') + D.box(660, 378, 120, 44, 'Ballast pump', 'deballasting', 'bp2') +
    D.w('660,400 140,400') + D.dot(600, 400) + D.pa('500,400 470,400', '') +
    D.box(520, 424, 160, 40, 'Neutraliser unit', 'tank · dosing pump', 'nu') + D.pa('600,424 600,404', 'c2') + D.t(592, 418, 'reducing agent', 'bs', 'end') +
    D.dot(340, 400) + D.w('340,400 340,376') + D.hs('tr2', `<circle class="sym" cx="340" cy="366" r="10"/>`) + D.t(324, 370, 'discharge TRO', 'bs', 'end') +
    D.pa('200,400 140,400', '') + D.t(132, 404, 'overboard', 'bs', 'end') +
    `<g data-v="up">` + D.pa('290,60 730,60', 'c1') + D.pa('330,112 330,160', 'c1') + D.pa('384,180 416,180', 'c1') + D.pa('564,180 596,180', 'c1') + `</g>` +
    `<g data-v="dn">` + D.pa('840,100 840,390', 'c2') + D.pa('650,390 360,390', 'c2') + D.pa('320,390 150,390', 'c2') + D.t(470, 376, 'TRO below the certificate limit', 'warn') + `</g>`,
  steps: [
    { t: 'Ballasting – uptake dosing', d: 'A side stream is boosted through the electrolyser; the hypochlorite solution is dosed into the main line in proportion to ballast flow, to a TRO set-point (typically a few mg/L as Cl2, per type approval). The uptake TRO sensor confirms the dose.', show: ['up'] },
    { t: 'Deballasting – neutralisation', d: 'Many systems treat only once, at uptake. At discharge the neutraliser unit doses a reducing agent (e.g. sodium thiosulfate or bisulfite) into the deballast line, and the discharge TRO is checked before overboard – typically below about 0.1 mg/L (follow the certificate value).', show: ['dn'] }],
  keys: {
    bp: ['Ballast pump', 'Ballast flow through the filter to the tanks.'],
    bp2: ['Ballast pump – deballasting', 'Drawn separately for clarity: usually the same ballast pumps, lined up by the remote valves to take suction from the tanks and discharge overboard.'],
    fl: ['Filter', 'Removes larger organisms; backflush to sea; dP monitoring.'],
    tk: ['Ballast tanks', 'TRO decays in the tanks with time and temperature.'],
    tro: ['TRO sensor / analyser (uptake)', 'Total Residual Oxidant after dosing: reagent-based (e.g. DPD) or amperometric – reagents, calibration, sample pump.'],
    tr2: ['TRO check at discharge', 'Confirms the discharge TRO is below the certificate limit after neutralisation, before the water goes overboard.'],
    nu: ['Neutralisation unit', 'Doses a reducing agent (e.g. sodium thiosulfate or bisulfite) during deballasting, with mixing. Tank level, dosing pump and the TRO check at discharge are the ETO points.'],
    bs: ['Side-stream booster pump', 'Takes a small part of the ballast flow through the electrolyser; low-flow interlock.'],
    el: ['Electrolyser cells', 'Titanium electrodes; DC current produces hypochlorite from sea water. Cell voltage / current monitoring, scaling, coating wear.'],
    rec: ['Rectifier / DC supply', 'Thyristor or IGBT, transformer, cooling, harmonics, earth-fault monitoring of the DC circuit.'],
    dg: ['Degas tank', 'Separates the hydrogen produced in electrolysis; the hypochlorite solution goes to the dosing line.'],
    fan: ['Dilution fans and H₂ detection', 'Fans, gas detectors and airflow switches – ventilation must be proven before the rectifier is energised.'] } }); };
  const S = [
    ['overview', '🌊', 'Overview & regulations', () =>
      `<p>A <b>Ballast Water Management System (BWMS)</b> treats ballast water so that harmful aquatic organisms and pathogens are not carried from one region to another. For the ETO it is a high-power, sensor-rich, automated plant whose correct operation and <b>records</b> are checked by port-state control.</p>` +
      H('BWM Convention – the two standards') + TB(['Standard', 'Meaning', 'Notes'], [
        ['D-1 Ballast water exchange', 'Exchange of at least 95 % of the ballast volume at sea (sequential, or flow-through by pumping three times the tank volume)', 'Normally at least 200 nm from land in at least 200 m depth (50 nm as a fallback); now only an interim / contingency method'],
        ['D-2 Performance standard', 'Discharged water must contain fewer than set limits of viable organisms and indicator microbes', 'Fewer than 10 viable organisms per m3 of 50 µm and larger; fewer than 10 per mL of 10 to 50 µm; limits for toxicogenic Vibrio cholerae, E. coli and intestinal Enterococci'],
        ['Phase-in', 'Ships had to meet D-2 by the first IOPP renewal survey on or after 8 September 2019', 'Final deadline 8 September 2024 – ships in international trade must now meet D-2']]) +
      H('Documents and approvals') + L([
        '<b>BWM Plan</b> – ship-specific, approved by flag / class; describes the system, procedures, safety, sampling points and responsible officer.',
        '<b>Ballast Water Record Book (BWRB)</b> – every ballast operation (uptake, treatment, discharge, bypass, exchange, accidental discharge, failures) is recorded; kept on board for a set number of years (typically 2 on board, total retention longer).',
        '<b>International Ballast Water Management Certificate</b> – issued after survey.',
        '<b>Type approval</b> – originally IMO Guidelines <b>G8</b>; replaced by the mandatory <b>BWMS Code</b> for systems installed from late 2020. Systems using active substances (e.g. chlorine, ozone) also need IMO <b>G9</b> (GESAMP) approval.',
        '<b>USCG type approval</b> (46 CFR 162.060) is required for discharge in US waters; it uses its own test protocols, and some systems have different operating limits under USCG and IMO certificates.',
        '<b>Commissioning testing</b> (sampling and analysis after installation) is now required for new installations – see the maintenance tab.']) +
      `<p>Related pages: ${A('pumps.html', 'Pumps guide')}, ${A('valves.html', 'Remote Control Valves guide')}, ${A('harmonics.html', 'Harmonics / THD')}.</p>` + NOTE
    ],
    ['tech', '🧪', 'Treatment technologies', () =>
      `<p>Almost all systems use two stages: <b>solid–liquid separation</b> (filtration, sometimes cyclone) to remove larger organisms and sediment, followed by <b>disinfection</b>. The two most common disinfection methods on ships are <b>UV</b> and <b>electro-chlorination</b>.</p>` +
      TB(['Technology', 'Principle', 'Strengths', 'Limitations (typical)'], [
        ['Filtration + UV', 'Filter (typically 20–50 µm) then UV-C light damages DNA so organisms cannot reproduce', 'No chemicals, no residual oxidant, simple discharge', 'Water must be treated again at discharge on most systems; low UV transmittance (muddy / turbid water) reduces dose and capacity; high power; lamp life'],
        ['Electro-chlorination (electrolysis)', 'Seawater electrolysis produces sodium hypochlorite (active substance); measured as TRO; neutralised before discharge', 'Treat once at uptake (residual keeps working); scales to large flows; lower power per m3 for big ships', 'Needs sufficient salinity and temperature (fresh / cold water may need brine or heating); hydrogen by-product; neutralisation chemicals; corrosion concerns'],
        ['Chemical dosing', 'Stored biocide (e.g. hypochlorite or other approved oxidant) dosed into the ballast line, then neutralised', 'Low electrical power, independent of salinity', 'Chemical storage, handling and supply; crew exposure risk'],
        ['Ozone', 'Ozone generator injects ozone; forms oxidants in seawater', 'Strong oxidant', 'Toxic gas handling, generator power and cooling; neutralisation'],
        ['Deoxygenation (inert gas)', 'Removes oxygen from ballast water (e.g. with inert gas) so organisms die', 'Can reduce tank corrosion', 'Needs holding time of several days; gas generator; mostly niche use'],
        ['Other / combined', 'Cavitation, heat, advanced oxidation, combined UV + other methods', 'Varies', 'Check type-approval limits']]) +
      H('Key parameters on the type-approval certificate') + L([
        'Treatment rated capacity (TRC) in m3/h.',
        'Limits on <b>salinity</b>, <b>temperature</b> and (for UV) <b>UV transmittance</b>.',
        'Minimum <b>holding time</b> in the tank before discharge.',
        'Maximum allowable discharge concentration of active substances (e.g. TRO).',
        'IMO and USCG limits may differ – the operator must know which apply in the current port.']) + NOTE
    ],
    ['uv', '💡', 'UV system structure', () =>
      TB(['Component', 'Function', 'ETO notes'], [
        ['Automatic backflush filter', 'Removes organisms and sediment above the mesh size before the UV reactor', 'Differential pressure transmitter, backflush valve / motor, drain to overboard'],
        ['UV reactor(s)', 'Stainless chamber with lamps in quartz sleeves; water flows past the lamps', 'Often several reactors in parallel for large flow'],
        ['UV lamps', 'Medium-pressure (high power per lamp) or low-pressure / amalgam lamps', 'Lamp life typically a few thousand hours; hours counter per lamp; contains mercury – handle as hazardous waste'],
        ['Lamp drivers / ballasts', 'Electronic power supplies controlling lamp power (often dimmable)', 'Heat, cooling fans / water cooling, fault signals, harmonics'],
        ['UV intensity sensors', 'Measure UV irradiance in the reactor to calculate dose', 'Need periodic calibration / reference check; fouling gives low readings'],
        ['Wipers / cleaning', 'Mechanical wipers clean the quartz sleeves; some systems use CIP chemical cleaning', 'Wiper motor, limit switches, wiper failure alarm'],
        ['Temperature sensors / flow', 'Protect reactor from overheating when flow stops; flow meter for dose', 'Lamp shutdown on high temperature or no flow'],
        ['Control panel / PLC', 'Calculates dose, controls lamp power and flow, logs data', 'HMI, data storage, remote panel on bridge / ECR']]) +
      NF1() + H('How dose is controlled') + L([
        'UV dose ≈ intensity × exposure time; the PLC adjusts lamp power and / or limits flow to keep the dose above the approved minimum.',
        'If UV transmittance is low (turbid water) the system may <b>reduce flow</b> (flow-control valve) or alarm.',
        'Most UV systems treat at <b>uptake and again at discharge</b> – so the system must run during deballasting too.',
        'Lamps need a warm-up / cool-down period – ballast pumps should not start before the system reports ready.']) + NOTE
    ],
    ['ec', '⚗️', 'Electro-chlorination structure', () =>
      TB(['Component', 'Function', 'ETO notes'], [
        ['Filter', 'As for UV – removes larger organisms; backflush to sea', 'dP monitoring, backflush valve control'],
        ['Side-stream booster pump', 'Takes a small part of ballast flow through the electrolyser', 'Motor starter / VFD, low-flow interlock'],
        ['Electrolyser cells', 'Titanium electrodes with coating; DC current produces hypochlorite from seawater', 'Cell voltage / current monitoring; scaling (acid cleaning); coating wear'],
        ['Rectifier / DC power supply', 'Converts AC to controlled DC for the cells (high current, low voltage)', 'Thyristor or IGBT rectifier, transformer, cooling, harmonics, earth-fault monitoring of DC circuit'],
        ['Degas tank / H2 separation', 'Separates hydrogen gas produced in electrolysis', 'Dilution fans, H2 gas detectors, airflow switches – interlocked with rectifier'],
        ['Dosing line / injection', 'Injects the hypochlorite solution into the main ballast line', 'Dosing valve, flow meter'],
        ['TRO sensors / analysers', 'Measure Total Residual Oxidant after dosing and before discharge', 'Reagent-based (e.g. DPD) or amperometric; reagents, calibration, sample pump'],
        ['Neutralisation unit', 'Doses reducing agent (e.g. sodium thiosulfate or bisulfite) during deballasting so discharge TRO is below the limit', 'Tank level, dosing pump, mixing, TRO check at discharge'],
        ['Salinity / temperature sensors', 'Check water is within approved limits for electrolysis', 'Low salinity may need a brine tank / dosing or other method']]) +
      NF2() + H('Typical operating logic') + L([
        'At uptake the controller doses to a TRO set-point (typically a few mg/L as Cl2, per type approval) proportional to the ballast flow.',
        'At discharge the neutralising agent is dosed so that discharge TRO is typically below about 0.1 mg/L (follow the certificate value).',
        'Hydrogen safety interlocks must prove ventilation / dilution before the rectifier is energised.',
        'Many systems allow treating only once (at uptake); TRO in tanks decays with time and temperature.']) + NOTE
    ],
    ['flow', '🔧', 'Filters, valves & flow control', () =>
      H('Filters') + L([
        'Automatic screen / disc filters, typically 20–50 µm mesh.',
        '<b>Backflush</b> is triggered by high differential pressure (dP) and / or time; a rotating suction scanner or valves clean the screen while the filter stays in service.',
        'Repeated backflush or continuous high dP means heavy sediment, mesh damage or backflush failure – flow may need to be reduced.',
        'Backflush water goes overboard at the uptake location (this is allowed since it returns to the same place).']) +
      H('Valves') + L([
        'Remote-controlled (pneumatic / hydraulic / electric) valves select treatment, bypass, backflush and overboard routes – see the ' + A('valves.html', 'Remote Control Valves guide') + '.',
        'Position feedback (limit switches) is critical: the BWMS logs valve positions to prove that water was treated and that <b>bypass was not used</b> without record.',
        'A <b>flow-control valve</b> after the reactor / dosing point limits flow to the treatment rated capacity.',
        'Interlocks prevent ballast pumps running through the system unless the system is ready.']) +
      H('Flow measurement') + L([
        'Electromagnetic flow meters are common; the BWMS uses flow to calculate UV dose or chlorine dosing.',
        'Flow meters need straight pipe runs, correct earthing and a full pipe – air and partial filling give false readings.',
        'Flow signals (4–20 mA) are logged; a failed flow meter usually stops treatment.']) +
      H('Pumps') + L([
        'Ballast pumps must not exceed the treatment rated capacity; VFDs or throttling may be needed – see the ' + A('pumps.html', 'Pumps guide') + '.',
        'Filter and reactor pressure drop reduce pump capacity – check after retrofit.']) + NOTE
    ],
    ['elec', '⚡', 'Electrical, power & control system', () =>
      TB(['Item', 'What to check (typical)'], [
        ['Power demand', 'UV systems and electrolysers can need tens to several hundred kW at full flow; check generator capacity and load-dependent start before ballasting'],
        ['PMS / heavy consumer', 'BWMS often defined as a heavy consumer – start request and power available signal from PMS'],
        ['Rectifiers and lamp drivers', 'Non-linear loads that create harmonic currents; check THD on the switchboard, especially on retrofits'],
        ['Cooling', 'Rectifiers, UV drivers and panels need ventilation or water cooling; overheating causes trips'],
        ['Hazardous area', 'On tankers and gas carriers equipment in the pump room or cargo area must be Ex-certified, or installed in a safe area with gas-tight separation; electrolysis hydrogen creates its own hazardous zone'],
        ['Earthing and EMC', 'Screened signal cables, separation from power cables, earth bonding of reactors and pipe sections'],
        ['Insulation monitoring', 'IT system earth faults from lamp drivers, wipers, rectifier DC side'],
        ['Control power / UPS', 'PLC and data logger supply; a power loss must not lose stored records']]) +
      H('Control system & data logging') + L([
        'A PLC with HMI in the BWMS room and often a remote panel in ECR / CCR / bridge.',
        'Logs operating data: mode, flow, UV intensity / dose or TRO, salinity, temperature, valve positions, alarms, bypass events, start / stop times and volumes.',
        'Records are typically required to be stored for at least 24 months and exported for PSC – back up and check the clock (UTC / ship time).',
        'Interface signals: ballast pump run / stop, valve remote control, PMS power request, alarm to the AMS.',
        'Software updates only by the maker and under Management of Change; keep the configuration backup.']) +
      `<p>See ${A('harmonics.html', 'Harmonics / THD')} for harmonic distortion checks.</p>` + NOTE
    ],
    ['ops', '🚦', 'Operation modes, bypass & records', () =>
      TB(['Mode', 'What happens (typical)'], [
        ['Ballasting (uptake)', 'Filter + disinfection (UV or electrolysis dosing); backflush overboard; data logged'],
        ['Deballasting (discharge)', 'UV systems: second UV treatment (filter usually bypassed). Electrolysis: TRO measured and neutralised before overboard'],
        ['Stripping', 'Small volumes from tank bottoms; may follow deballasting route with lower flow'],
        ['Internal transfer', 'Tank-to-tank transfer – check the BWM Plan whether treatment is required'],
        ['Bypass', 'Treatment bypassed (emergency, ship safety, or system failure); must activate an alarm and be recorded in the BWMS and the BWRB'],
        ['Cleaning / CIP', 'Sleeve, filter or electrolyser cleaning cycle; freshwater flushing after operation to protect the system'],
        ['Standby / shutdown', 'Lamps cooled down, lines flushed, reagent / chemical stock checked']]) +
      H('Bypass and failures') + L([
        'Bypass valves are monitored; opening them is <b>alarmed and logged</b> with time and position.',
        'If the BWMS fails, follow the <b>BWM Plan contingency</b> measures and inform flag / port state as required – do not discharge untreated water without approval.',
        'IMO guidance on contingency measures allows options such as exchange, discharge to a reception facility or retaining ballast, depending on port state agreement.',
        'Record failures and repairs in the BWRB and the maintenance system.']) +
      H('Records') + L([
        'BWRB entries signed by the officer in charge; master signs each page.',
        'Data log from the BWMS must agree with the BWRB and the ballast log / tank sounding.',
        'PSC often asks for: BWMS operating log, alarm history, BWRB, BWM Plan, certificate, maintenance and calibration records.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'The type of system, its <b>treatment rated capacity</b>, and the limits on the type-approval certificate (salinity, temperature, UVT, holding time).',
        'The <b>single-line diagram</b>: which switchboard feeds the BWMS, breaker sizes, and how many generators are needed before ballasting.',
        'The start sequence and interlocks: lamps / rectifier ready, valves in position, pump start permissions.',
        'How to read the HMI, alarm list and data log – and how to export records for PSC.',
        'Sensor calibration: UV intensity sensors, TRO analysers, flow meters, salinity / temperature, dP transmitters.',
        'Hazards: UV radiation, mercury in lamps, hydrogen gas, chlorine / chemicals, high DC current, hot surfaces.',
        'Ex requirements if the system is in a hazardous area (tankers).',
        'Effect on the network: harmonics and load steps from rectifiers and lamp drivers.',
        'Spare parts: lamps, sleeves, wipers, sensors, reagents, filter elements, drivers / rectifier modules, fuses.',
        'Contingency measures in the BWM Plan when the system fails.',
        'Keep maker service bulletins and software versions on file.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & testing', () =>
      TB(['Interval (typical)', 'Task'], [
        ['Each operation', 'Check system ready, alarms, flow, dose / TRO values, filter dP and backflush; verify data logging; fresh-water flush after use if specified'],
        ['Weekly / before port', 'HMI alarm history, reagent and neutraliser stock, lamp hour counters, UPS / control power, clock check'],
        ['Monthly', 'Wiper operation, quartz sleeve condition, TRO analyser zero / span check, H2 detector and dilution fan test, valve feedback test'],
        ['3–6 monthly', 'UV intensity sensor reference check, flow meter verification, filter mesh inspection, rectifier and driver cooling clean'],
        ['Yearly', 'Insulation tests of lamps / motors, electrolyser inspection and cleaning, sensor calibration per maker, data log backup and archive, annual survey'],
        ['By lamp hours', 'UV lamp replacement (typically after a few thousand hours or when output falls); dispose as mercury waste'],
        ['After repair / modification', 'Function test, update records, inform class if required']]) +
      H('Commissioning testing & sampling') + L([
        'On new installations a <b>commissioning test</b> verifies that the installed system meets D-2: representative samples of treated ballast water are taken and analysed (indicative or detailed analysis) per IMO guidance.',
        'Sampling points (in line with the BWM Plan) must be installed and accessible on the discharge line.',
        'Port state may take samples during inspection – an indicative test first, detailed analysis if needed.',
        'Self-monitoring parameters (UV intensity, TRO, flow) are also checked during commissioning.']) + NOTE
    ],
    ['trouble', '🧰', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely causes', 'Checks / actions'], [
        ['Low UV intensity / dose alarm', 'Fouled quartz sleeves, low UV transmittance water, aged lamps, faulty sensor', 'Run wipers / CIP, check lamp hours and power, check sensor, reduce flow'],
        ['UV lamp failure', 'Lamp end of life, broken lamp / sleeve, driver fault, cable / connector', 'Identify lamp from HMI, check driver alarms, replace lamp, check sleeve for water ingress'],
        ['Lamp driver / ballast fault', 'Overheating, cooling fan failure, supply voltage, component failure', 'Check cooling, ambient temperature, supply, reset per maker, replace module'],
        ['Wiper failure', 'Motor fault, mechanical jam, limit switch failure', 'Check motor supply and current, limit switches, mechanical drive'],
        ['Filter dP high / continuous backflush', 'Heavy sediment, clogged mesh, backflush valve or motor failure', 'Check backflush valve and motor, dP transmitter, mesh; reduce flow; clean filter'],
        ['Backflush failure', 'Valve not opening, drain line blocked, scanner motor fault', 'Check valve feedback, drain line, motor overload, control signal'],
        ['Flow too low / no flow alarm', 'Pump problem, valve not open, flow meter fault, filter blocked', 'Check valve positions, pump, flow meter signal and earthing, filter dP'],
        ['TRO out of range (high or low)', 'Analyser fault, reagent empty, electrolyser output low, wrong flow signal', 'Check reagents, calibration, sample flow, rectifier current, flow signal'],
        ['Discharge TRO above limit', 'Neutraliser empty or dosing pump fault', 'Stop discharge, check neutraliser tank and pump, analyser'],
        ['Rectifier fault / trip', 'Overcurrent, overtemperature, cooling failure, earth fault, H2 interlock', 'Check alarms, cooling, insulation, H2 fan and detector, cell condition'],
        ['Low cell current / high cell voltage', 'Scaling of electrodes, low salinity, low temperature, worn coating', 'Check salinity and temperature limits, acid clean, inspect electrodes'],
        ['Power trip / supply lost', 'Insufficient generators, overload, harmonics, cable / breaker fault', 'Check PMS and generator load, breaker trip reason, harmonics, start with more generators'],
        ['Data log not recording', 'Storage full, PLC / HMI fault, clock or power issue', 'Check storage, export and back up, check clock; record manually and report']]) +
      L(['If the system cannot treat, follow the <b>BWM Plan contingency</b> measures and inform the master – do not bypass without authorisation and records.']) + NOTE
    ],
    ['safety', '⚠️', 'Safety & lessons', () =>
      H('Hazards') + L([
        '<b>UV-C radiation</b> – never look at energised lamps; lamps only operated inside closed reactors with interlocks.',
        '<b>Mercury</b> – broken lamps release mercury; use spill kit, ventilate, dispose as hazardous waste.',
        '<b>Hydrogen gas</b> from electrolysis – explosion risk; ventilation, H2 detectors, no ignition sources.',
        '<b>Chemicals</b> – hypochlorite, neutralisers, reagents and CIP acids; PPE and SDS.',
        '<b>Electrical</b> – high current DC from rectifiers, capacitors in drivers; isolate and prove dead.',
        '<b>Pressure and hot surfaces</b> – reactors and pipework; drain before opening.']) +
      H('Lessons learned') + L([
        'Many systems were retrofitted with limited space – check ventilation, cable routing and access during design.',
        'Under-sized power supply and harmonic problems are common after retrofit – check generator capacity and THD.',
        'PSC detentions often relate to <b>records</b>: missing BWRB entries, data log gaps, or bypass use without record.',
        'Crew familiarity matters – train officers on the HMI, alarms and contingency procedures.',
        'Keep spares and consumables (lamps, reagents, neutraliser) on board – the system cannot run without them.',
        'Report failures early to the company and maker; repeated faults may need design changes.']) + NOTE
    ]
  ];
  ETO.page({
    title: 'Ballast Water Management System (Guide)', icon: '🌊', accent: '#0369a1',
    subtitle: 'What the ETO should know about BWMS – regulations, treatment technologies, UV and electro-chlorination systems, filters and valves, electrical and control, operating modes and records, maintenance, troubleshooting and safety.',
    refs: ['IMO BWM Convention (D-1 / D-2)', 'BWMS Code / G8 / G9', 'USCG 46 CFR 162.060', 'Ship BWM Plan & maker manuals'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
