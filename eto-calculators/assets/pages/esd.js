(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const NOTE = '<p>General, typical guidance only. The installation’s Cause &amp; Effect charts, Safety Requirement Specification (SRS), ESD philosophy, maker manuals and class / flag / coastal-state rules always govern.</p>';

  const NF1 = () => { const D = ETO.D; const lv = [['aps', 'APS – Abandon Platform Shutdown', 'manual only – OIM decision'], ['e1', 'ESD 1 – Emergency / total', 'ESD button · gas in safe area · major fire'], ['e2', 'ESD 2 – Area / process emergency', 'confirmed fire / gas in an area'], ['psd', 'ESD 3 / PSD – Process shutdown', 'process trips']];
const nb = (i, k, a, b) => { const x = 20 + i * 20, y = 20 + i * 40, w = 560 - i * 40, h = 330 - i * 50; return D.hs(k, `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="color-mix(in srgb,var(--accent) ${24 - i * 5}%,var(--card))" stroke="var(--accent)" stroke-width="1.8"/>` + D.t(x + 14, y + 25, a, 'bl', 'start') + D.t(x + w - 14, y + 25, b, 'bs', 'end')); };
const tx = (k, y, lines) => D.hs(k, `<rect class="hit" x="606" y="${y - 16}" width="240" height="${lines.length * 18 + 8}"/>` + lines.map((s, i) => D.t(616, y + i * 18, s, i ? 'bs' : 'lb', 'start')).join(''));
return ETO.fig({ id: 'ehl', title: 'ESD hierarchy – each level includes all the levels inside it (example only)', w: 860, h: 380, minw: 680,
  svg: lv.map((l, i) => nb(i, l[0], l[1], l[2])).join('') +
    D.hs('usd', `<rect x="100" y="180" width="400" height="130" rx="12" fill="color-mix(in srgb,var(--accent) 4%,var(--card))" stroke="var(--accent)" stroke-width="1.8"/>` + D.t(300, 240, 'USD – Unit shutdown', 'bl') + D.t(300, 260, 'one machine / package only', 'bs')) +
    D.hs('esc', `<polyline class="hitp" points="596,330 596,40"/>` + D.pa('596,330 596,42', 'c2')) +
    tx('esc', 56, ['Escalation – upward only', 'a PSD may escalate to ESD,', 'never back down automatically']) +
    tx('lat', 160, ['Latching', 'every trip stays active until a', 'deliberate manual reset']) +
    tx('ess', 264, ['Essential services kept', 'emergency power, F&G, ESD,', 'PA / GA, emergency lighting']) +
    D.t(20, 372, 'Names and numbering differ between installations – check your ESD philosophy and C&E charts.', 'bs', 'start'),
  keys: {
    aps: ['APS – Abandon Platform Shutdown', 'Manual only, from lifeboat stations / CCR / helideck by OIM decision. All lower-level actions plus shutdown of all power incl. main and often emergency generation, except selected battery-backed services (emergency lighting, comms, nav aids).'],
    e1: ['ESD 1 – Emergency / total shutdown', 'Manual ESD push-button, confirmed gas in a non-hazardous area or air intakes, major fire. Close all ESDVs incl. riser / wellhead, blowdown, often trip main power generation, isolate non-essential electrics, stop non-Ex equipment.'],
    e2: ['ESD 2 – Area / process emergency', 'Confirmed fire or gas in a process area, area ESD button. Shut in and isolate the affected area or the whole process, blowdown of the affected segment, area ignition source control.'],
    psd: ['ESD 3 / PSD – Process shutdown', 'Process trips: high / low pressure, level, temperature, compressor surge, loss of utilities. Shut down a unit or the process train; no blowdown normally; power and utilities stay on.'],
    usd: ['USD – Unit shutdown', 'Single equipment protective trip – stops one machine / package only.'],
    esc: ['Escalation upward only', 'A higher level always includes all actions of the levels below it. A PSD may escalate to ESD, never the opposite automatically.'],
    lat: ['Latching', 'Once tripped, a shutdown stays active until a deliberate, manual reset at the right level.'],
    ess: ['Essential services kept', 'Emergency power, fire pumps, emergency lighting, PA / GA, F&G, ESD itself, navigation lights and comms.'] } }); };
  const NF2 = () => { const D = ETO.D; return ETO.fig({ id: 'ear', title: 'ESD system architecture (typical)', w: 860, h: 380, minw: 680,
  svg: D.hs('hw', `<polyline class="hitp" points="100,249 100,350 780,350 780,256"/>` + D.w('100,249 100,350 780,350', '', 'dsh') + D.pa('780,350 780,256', 'dash')) + D.t(440, 368, 'hardwired ESD / APS backup loop (many installations)', 'bs') +
    D.box(20, 95, 160, 44, 'Fire & Gas', 'confirmed fire / gas', 'fg') + D.box(20, 150, 160, 44, 'Safety transmitters', 'process trips · 2oo3', 'tx') + D.box(20, 205, 160, 44, 'ESD push-buttons', 'monitored · EOL', 'pb') +
    D.pa('180,117 218,117', 'dash') + D.pa('180,172 218,172', 'dash') + D.pa('180,227 218,227', 'dash') +
    D.box(220, 90, 100, 160, 'Safety I/O', 'inputs', 'sin') + D.pa('320,170 368,170', 'dash') +
    D.box(370, 120, 150, 100, 'Logic solver', 'safety PLC · SIL', 'ls') + D.t(445, 204, 'redundant CPUs', 'bs') + D.pa('520,170 558,170', 'dash') +
    D.box(560, 90, 100, 160, 'Safety I/O', 'outputs', 'sout') +
    [['PA / GA', 'alarms · beacons', 'pa'], ['HVAC', 'dampers · fans', 'hv'], ['Shunt trips', 'ISC · generators', 'st'], ['ESDVs / BDVs', 'solenoid valves', 'fe']].map((b, i) => D.pa(`660,${109 + i * 42} 708,${109 + i * 42}`, 'dash') + D.box(710, 90 + i * 42, 140, 38, b[0], b[1], b[2])).join('') +
    D.hs('ups', D.w('270,270 610,270') + D.w('270,270 270,250') + D.w('445,270 445,220') + D.w('610,270 610,250') + D.w('320,270 320,290')) + D.dot(320, 270) + D.dot(445, 270) + D.t(530, 262, '24 V DC', 'bs') +
    D.box(250, 290, 140, 44, 'ESD UPS', 'redundant · 24 V DC', 'ups') +
    D.box(300, 20, 140, 44, 'Safety HMI', 'CCR · ESD panel', 'hmi') + `<polyline class="ar dash" points="400,66 400,118" marker-start="url(#ah)" marker-end="url(#ah)"/>` +
    D.box(470, 20, 160, 44, 'PCS / IAS', 'status · first-out only', 'pcs') + D.pa('500,120 500,66', 'dash'),
  keys: {
    pb: ['Manual ESD push-buttons', 'Protected (break-glass / flap cover), colour coded, monitored circuit (end-of-line resistors detect open and short circuit). Located at the CCR, escape routes, lifeboat stations, helideck.'],
    tx: ['Field transmitters & switches', 'Process trip initiators – dedicated safety transmitters separate from the control ones, often 2oo3 voted.'],
    fg: ['Fire & Gas', 'Confirmed fire / gas signals from the F&G system initiate ESD levels.'],
    sin: ['Safety I/O (inputs)', 'Redundant / diagnostic I/O cards, line monitoring, galvanic isolation, often Ex i barriers for field devices in hazardous areas.'],
    ls: ['Logic solver (safety PLC)', 'Executes the Cause & Effect logic. SIL-certified (often SIL 2 / 3 capable), redundant CPUs: 1oo2D, 2oo3 (TMR) or duplex hot-standby.'],
    sout: ['Safety I/O (outputs)', 'Drive the final elements, normally de-energise-to-trip.'],
    fe: ['ESDVs / BDVs', 'Final elements: solenoid valves on the valve actuators – ESDVs close, BDVs open.'],
    st: ['Shunt trips', 'Breaker trip / shunt-trip circuits for ignition source control and generator / bus-section trips.'],
    hv: ['HVAC', 'Damper actuators, fan stop / start.'],
    pa: ['PA / GA', 'Automatic alarm tones per level, status lights, beacons.'],
    hw: ['Hardwired backup', 'Many installations have hardwired ESD / APS loops directly de-energising solenoids or tripping breakers in addition to the PLC.'],
    ups: ['ESD power supply', 'Redundant UPS (typically 30 min to several hours autonomy per spec), dual 24 V DC supplies with decoupling – feeds the logic solver and the I/O. Normally independent from the PCS UPS; loss of one 24 V supply must not cause a trip.'],
    hmi: ['Operator interface', 'Safety HMI / matrix panel in the CCR, hardwired ESD panel with lamps and push-buttons. Two-way: alarms, status and mimic up to the operator; overrides, resets and inhibits back to the logic solver.'],
    pcs: ['Process control (PCS / IAS)', 'Receives ESD status and first-out alarms. ESD is separate from process control – the PCS cannot override ESD.'] } }); };
  const NF3 = () => { const D = ETO.D; const vh = 'M238 251L262 269V251L238 269Z', vv = 'M511 141L529 165H511L529 141Z';
return ETO.fig({ id: 'evb', title: 'Fail-safe ESD valve and blowdown valve – de-energise to trip (typical)', w: 860, h: 360, minw: 680,
  svg: D.box(20, 14, 200, 44, 'ESD logic output', '24 V DC – energised = healthy', 'lo') +
    D.pa('220,36 597,36 597,138', 'dash') + D.dot(250, 36) + D.pa('250,36 250,158', 'dash') +
    D.box(440, 56, 120, 40, 'Flare', 'blowdown header', 'fl') +
    D.w('20,260 238,260') + D.hs('esdv', `<path class="sym" d="${vh}"/>`) + D.w('262,260 380,260') + D.t(250, 292, 'ESDV', 'lb') + D.t(20, 286, 'from wells / upstream', 'bs', 'start') +
    D.w('250,251 250,232') + D.hs('act', `<rect class="sym" x="232" y="198" width="36" height="34" rx="4"/><path class="w" d="M240 204l20 4-20 4 20 4-20 4 20 4"/>`) +
    D.w('250,188 250,198') + D.hs('sov', `<rect class="sym" x="236" y="162" width="28" height="26" rx="3"/>` + D.t(250, 180, 'S', 'lb')) + D.pa('300,175 266,175', 'c3') + D.t(304, 179, 'air', 'bs', 'start') +
    D.box(380, 210, 200, 100, 'Process segment', 'hydrocarbon inventory', 'ps') + D.pa('580,260 652,260', '') + D.t(660, 264, 'to next segment', 'bs', 'start') +
    D.w('520,210 520,165') + D.hs('bdv', `<path class="sym" d="${vv}"/>`) + D.w('520,141 520,96') + D.t(496, 150, 'BDV', 'lb', 'end') +
    D.w('529,153 540,153') + D.hs('act', `<rect class="sym" x="540" y="136" width="36" height="34" rx="4"/><path class="w" d="M546 142l4 22 4-22 4 22 4-22 4 22"/>`) +
    D.w('576,153 584,153') + D.hs('sov', `<rect class="sym" x="584" y="140" width="26" height="26" rx="3"/>` + D.t(597, 158, 'S', 'lb')) + D.pa('650,153 612,153', 'c3') + D.t(654, 157, 'air', 'bs', 'start') +
    `<g data-v="n">` + `<path d="${vv}" fill="var(--ink-2)"/>` + D.t(250, 308, 'open', 'lb') + D.t(496, 166, 'closed', 'bs', 'end') + D.t(420, 28, 'energised', 'lb') +
      D.pa('40,248 226,248', 'c1') + D.pa('274,248 372,248', 'c1') + `</g>` +
    `<g data-v="t">` + `<path d="${vh}" fill="#dc2626"/>` + D.t(250, 308, 'closed', 'warn') + D.t(496, 166, 'open', 'bs', 'end') + D.t(420, 28, 'de-energised', 'warn') +
      D.pa('236,175 206,175', 'c2') + D.t(202, 179, 'vents', 'bs', 'end') + D.pa('597,168 597,196', 'c2') + D.t(603, 192, 'vents', 'bs', 'start') +
      D.pa('508,204 508,104', 'c2') + D.t(496, 196, 'blowdown', 'bs', 'end') + `</g>` +
    `<g data-v="r">` + D.t(480, 340, 'latched – reset only permits a restart', 'warn') + `</g>`,
  steps: [
    { t: 'Normal operation', d: 'The ESD output is energised: the solenoid valves pass instrument air, which holds the ESDV open and the BDV closed against their springs.', show: ['n'] },
    { t: 'ESD trip – de-energise', d: 'The logic output drops – a broken wire, lost 24 V or lost air has the same effect. The solenoid valves vent the actuators, the springs close the ESDV and open the BDV, and the segment is depressurised to flare (typically to a target pressure within about 15 min, per API 521 practice).', show: ['t'] },
    { t: 'Latched until reset', d: 'The valves stay in the safe position after the cause is gone. Reset is manual and only permits a restart – the valves do not reopen by themselves; equipment is restarted locally and in sequence.', show: ['t', 'r'] }],
  keys: {
    lo: ['ESD logic output', 'De-energise-to-trip: the healthy circuit is energised; loss of signal = shutdown.'],
    esdv: ['ESD valve (ESDV)', 'Isolates the inventory – fail-closed: the spring closes it on loss of air / hydraulics / power. Closing time is measured in proof tests.'],
    bdv: ['Blowdown valve (BDV)', 'Fail-open: the spring opens it on trip to depressurise the segment to flare.'],
    act: ['Spring-return actuator', 'Air holds the valve against the spring; venting the air lets the spring drive it to the safe position.'],
    sov: ['Solenoid valve (SOV)', 'Energised = passes air to the actuator; de-energised = vents the actuator. A stuck solenoid or blocked exhaust port makes the valve fail to move.'],
    ps: ['Process segment', 'Hydrocarbon inventory isolated by ESDVs at its boundaries.'],
    fl: ['Flare / blowdown header', 'Receives the gas from the BDVs during blowdown.'] } }); };
  const NF4 = () => { const D = ETO.D; const fd = [[300, 'A', 'fa', 'Non-Ex', 'in the gas area', 'la'], [460, 'B', 'fb', 'Non-essential', 'galley · workshop', 'ne'], [640, 'C1', 'fc1', 'Lighting', 'emergency (Ex)', 'es'], [780, 'C2', 'fc2', 'F&G · ESD', 'PA/GA · fire pumps', 'es']];
const st = x => D.hs('st', `<rect class="sym" x="${x + 20}" y="90" width="24" height="20" rx="3"/>` + D.t(x + 32, 104, 'ST', 'bs'));
return ETO.fig({ id: 'eic', title: 'Ignition source control – shunt-trip groups by area and ESD level (typical)', w: 860, h: 360, minw: 680,
  svg: D.bus(240, 840, 60, 'b', 'Switchboard / distribution board') +
    fd.map(f => D.brk(f[0], 60, 140, 'cb', f[1], f[2]) + D.w(`${f[0]},140 ${f[0]},190`, f[2]) + D.box(f[0] - 60, 190, 120, 50, f[3], f[4], f[5], f[2])).join('') +
    st(300) + st(460) +
    D.t(300, 264, 'ISC GROUP 1', 'zn') + D.t(300, 282, 'non-Ex, area at risk', 'bs') + D.t(460, 264, 'ISC GROUP 2', 'zn') + D.t(460, 282, 'non-essential', 'bs') +
    D.t(710, 264, 'ESSENTIAL', 'zn') + D.t(710, 282, 'stays on – Ex certified', 'bs') +
    D.box(20, 300, 200, 44, 'ESD / F&G logic', 'ISC outputs', 'lg') + D.w('220,322 530,322', '', 'dsh') + D.dot(370, 322) +
    D.pa('370,322 370,100 344,100', 'dash') + D.pa('530,322 530,100 504,100', 'dash') +
    `<g data-v="g1">` + D.pa('370,322 370,100 344,100', 'c2') + D.t(300, 304, 'confirmed gas', 'warn') + `</g>` +
    `<g data-v="g2">` + D.pa('530,322 530,100 504,100', 'c2') + D.t(460, 304, 'ESD level up', 'warn') + `</g>`,
  steps: [
    { t: 'Normal', d: 'All consumers supplied. Each ISC group is fed through breakers or contactors with a shunt-trip coil driven by the ESD / F&G logic.', live: ['b', 'fa', 'fb', 'fc1', 'fc2'] },
    { t: 'Confirmed gas in an area', d: 'Equipment that could ignite the gas is de-energised first: non-Ex equipment in the area that may become hazardous.', live: ['b', 'fb', 'fc1', 'fc2'], open: ['A'], show: ['g1'] },
    { t: 'Higher ESD level', d: 'As the ESD level rises, non-essential equipment is tripped too (by area or for the whole unit). Essential, Ex-certified equipment stays on: emergency lighting, F&G, ESD, PA / GA, comms, fire pumps, emergency generator, navigation aids.', live: ['b', 'fc1', 'fc2'], open: ['A', 'B'], show: ['g1', 'g2'] }],
  keys: {
    cb: ['Feeder breaker / contactor', 'Tripped by its shunt-trip coil when its ISC group is called.'],
    st: ['Shunt-trip coil', 'Trips the breaker on the ISC signal. Faults: coil faulty, trip supply missing, wiring error – test it during proof tests against the ISC group list.'],
    la: ['Non-Ex equipment', 'In areas that may become hazardous – first to be de-energised on gas.'],
    ne: ['Non-essential equipment', 'Tripped at the higher ESD levels.'],
    es: ['Essential equipment', 'Must stay on – Ex certified for the zone (often Zone 1).'],
    lg: ['ESD / F&G logic', 'Drives the ISC groups by area and ESD level. The ETO should know which consumers are on which ISC group.'] } }); };
  const S = [
    ['overview', '🛑', 'ESD overview', () =>
      `<p>The <b>Emergency Shutdown (ESD) system</b> is an independent safety system that brings an offshore unit (or the hazardous parts of a ship) to a <b>safe state</b> when an abnormal or emergency condition is detected or declared. It isolates and depressurises hydrocarbon inventories, stops ignition sources, controls ventilation and keeps the essential safety services running so people can muster, fight a fire or evacuate.</p>` +
      H('Purpose') + L([
        '<b>Prevent escalation</b> – stop the release of hydrocarbons by closing ESD valves (ESDVs) and opening blowdown valves (BDVs).',
        '<b>Remove ignition sources</b> – isolate non-essential and non-Ex electrical equipment, stop engines and hot work.',
        '<b>Protect people</b> – alarms, PA / GA, keep emergency lighting, communications and escape-route services alive.',
        '<b>Protect the asset and environment</b> – limit inventory released, protect wells, risers and pipelines.']) +
      H('Where ESD is used') + TB(['Installation / vessel', 'Typical ESD scope'], [
        ['Fixed production platform', 'Full ESD hierarchy incl. APS, wellhead / riser ESDVs, blowdown, ignition source control'],
        ['FPSO / FSO', 'Process + marine ESD, turret / swivel isolation, cargo and offloading shutdowns'],
        ['MODU (drilling rig / drillship)', 'ESD levels linked to well control, shallow gas, ventilation and ignition source control; EDS on the BOP is separate'],
        ['Gas carrier / tanker', 'Cargo ESD (ship-shore link), cargo pump trips, manifold valves'],
        ['Any SOLAS ship', 'Remote emergency stops for fuel pumps, fans, quick-closing valves – the ship-side equivalent']]) +
      H('Key principles') + L([
        'ESD is <b>separate from process control</b> (PCS / IAS) – a fault in control must not disable safety.',
        'Designed to be <b>fail-safe</b> – loss of power, signal or air drives equipment to the safe state.',
        'Specified and verified to a <b>Safety Integrity Level (SIL)</b> per IEC 61508 / IEC 61511.',
        'Works together with the Fire &amp; Gas system – F&amp;G detects, ESD executes many of the protective actions.']) +
      `<p>Related pages: ${A('firegas.html', 'Fire &amp; Gas System')}, ${A('hazardous.html', 'Hazardous Areas & Ex Equipment (Guide)')}, ${A('safety.html', 'Electrical Safety &amp; Isolation')}.</p>` + NOTE
    ],
    ['levels', '🪜', 'ESD levels & philosophy', () =>
      `<p>Shutdowns are arranged in a <b>hierarchy</b>: a higher level always includes all actions of the levels below it. <b>Names and numbering are installation-specific</b> – on one platform “ESD 1” is the most severe, on another it is the least. Always check your own ESD philosophy and C&amp;E charts.</p>` +
      H('Typical hierarchy (example only)') + TB(['Level (example)', 'Typical trigger', 'Typical actions'], [
        ['APS – Abandon Platform Shutdown', 'Manual only, from lifeboat stations / CCR / helideck by OIM decision', 'All lower-level actions plus shutdown of all power incl. main and often emergency generation except selected battery-backed services (emergency lighting, comms, nav aids)'],
        ['ESD 1 – Emergency / Total shutdown', 'Manual ESD push-button, confirmed gas in non-hazardous area or air intakes, major fire', 'Close all ESDVs incl. riser / wellhead, blowdown, trip main power generation (often), isolate non-essential electrics, stop non-Ex equipment'],
        ['ESD 2 – Area / Process emergency', 'Confirmed fire or gas in a process area, area ESD button', 'Shut in and isolate the affected area or the whole process, blowdown of affected segment, area ignition source control'],
        ['ESD 3 / PSD – Process shutdown', 'Process trips: high / low pressure, level, temperature, compressor surge, loss of utilities', 'Shut down a unit or the process train, no blowdown normally, power and utilities stay on'],
        ['USD – Unit shutdown', 'Single equipment protective trip', 'Stop one machine / package only']]) +
      NF1() + H('Philosophy') + L([
        '<b>Escalation upward only</b> – a PSD may escalate to ESD, never the opposite automatically.',
        '<b>De-energise-to-trip</b> – healthy circuit is energised; loss of signal = shutdown.',
        '<b>Fail-safe valves</b> – spring-return actuators close (ESDV) or open (BDV) on loss of air / hydraulics / power.',
        '<b>Latching</b> – once tripped, a shutdown stays active until a deliberate, manual reset at the right level.',
        '<b>Essential services kept</b> – emergency power, fire pumps, emergency lighting, PA / GA, F&amp;G, ESD itself, navigation lights and comms.',
        '<b>Independence</b> – ESD logic, I/O and final elements separate from the process control system.']) + NOTE
    ],
    ['arch', '🏗️', 'System architecture', () =>
      TB(['Component', 'Function', 'Typical design'], [
        ['Logic solver (safety PLC)', 'Executes Cause & Effect logic', 'SIL-certified (often SIL 2 / 3 capable), redundant CPUs: 1oo2D, 2oo3 (TMR) or duplex hot-standby'],
        ['Safety I/O', 'Reads initiators, drives final elements', 'Redundant / diagnostic I/O cards, line monitoring, galvanic isolation, often Ex i barriers for field devices in hazardous areas'],
        ['Manual ESD push-buttons', 'Manual initiation of a specific ESD level', 'Protected (break-glass / flap cover), colour coded, monitored circuit, located at CCR, escape routes, lifeboat stations, helideck'],
        ['Field transmitters & switches', 'Process trip initiators', 'Dedicated safety transmitters separate from control ones, often 2oo3 voted'],
        ['Final elements', 'Bring plant to safe state', 'ESDVs, BDVs, solenoid valves on actuators, breaker trip / shunt-trip circuits, damper actuators, motor stop relays'],
        ['Operator interface', 'Alarms, status, mimic, overrides', 'Safety HMI / matrix panel in CCR, hardwired ESD panel with lamps and pushbuttons'],
        ['Communications', 'Links to F&G, PCS, PMS, DP', 'Hardwired for critical signals, redundant safety networks for status data'],
        ['Power supply', 'Keeps ESD alive during blackout', 'Redundant UPS (typically 30 min to several hours autonomy per spec), dual 24 V DC power supplies with diode / decoupling']]) +
      NF2() + H('Key points') + L([
        '<b>Redundancy and diagnostics</b> – voting architecture chosen to meet both SIL (safety) and availability (avoid spurious trips).',
        '<b>Line monitoring</b> – end-of-line resistors on contact inputs detect open circuit and short circuit; a line fault raises an alarm and, per philosophy, may trip or only alarm.',
        '<b>Hardwired backup</b> – many installations have hardwired ESD / APS loops directly de-energising solenoids or tripping breakers in addition to the PLC.',
        '<b>Separate supplies</b> – ESD UPS normally independent from the PCS UPS; loss of one 24 V supply must not cause a trip.',
        '<b>Software</b> – application logic under strict version control, access protected, changes only via MoC and SIL verification.']) + NOTE
    ],
    ['actions', '⚙️', 'Initiators & executive actions', () =>
      H('Initiators (causes)') + TB(['Initiator', 'Examples'], [
        ['Manual', 'ESD push-buttons (CCR, escape routes, lifeboat stations, helideck, drill floor), APS buttons'],
        ['Fire & Gas', 'Confirmed gas (2ooN voting) in process area, HVAC inlet or turbine enclosure; confirmed fire; manual call point by philosophy'],
        ['Process trips', 'PAHH / PALL, LAHH / LALL, TAHH, compressor / pump protection, loss of instrument air or hydraulic pressure'],
        ['Utilities', 'Loss of main power / UPS low battery, loss of HVAC overpressure in a non-Ex room'],
        ['External', 'Ship-shore ESD link (cargo), pipeline / subsea ESD from another installation, well control system signals']]) +
      H('Executive actions (effects)') + TB(['Action', 'Purpose'], [
        ['Close ESD valves', 'Isolate inventories: wellhead (SSV / SSSV), riser, process segments, fuel gas'],
        ['Open blowdown valves', 'Depressurise to flare to reduce release rate and vessel failure risk (typically to a target pressure within ~15 min per API 521 practice)'],
        ['Stop rotating equipment', 'Pumps, compressors, turbines, cargo pumps'],
        ['HVAC actions', 'Close fire / gas dampers, stop or switch fans, maintain overpressure for safe areas or shut down if gas at intake'],
        ['Ignition source control', 'Isolate non-essential and non-Ex electrical equipment in affected / all areas'],
        ['Power plant', 'Trip main generators or bus sections per level; start / keep emergency generator'],
        ['Alarms', 'GA / PA, status lights, beacons, CCR alarms']]) +
      NF3() + H('Ignition source control (ISC)') + L([
        'On gas detection, equipment that could ignite gas is de-energised: <b>non-Ex equipment</b> in areas that may become hazardous, then <b>non-essential</b> equipment, by area and by ESD level.',
        'Equipment that must stay on is <b>Ex certified for the zone</b> (often Zone 1) and is classed <b>essential</b>: emergency lighting, F&amp;G, ESD, PA / GA, comms, fire pumps, emergency generator, navigation aids.',
        'ISC is implemented by tripping <b>shunt-trip breakers</b> or contactors in switchboards and distribution boards – the ETO should know which consumers are on which ISC group.',
        'Generators and engines may be stopped on gas at their air intakes (air-intake shut-off / rig-saver valves for diesel engines).',
        'See also the ' + A('hazardous.html', 'Hazardous Areas & Ex Equipment (Guide)') + ' for zones and protection concepts.']) + NOTE + NF4()
    ],
    ['ship', '🚢', 'Ship emergency stops (SOLAS)', () =>
      `<p>Conventional ships do not have a “platform ESD”, but SOLAS requires <b>remote emergency stops and closures</b> that serve the same purpose in a machinery-space fire: stop the fuel, stop the air, contain the fire.</p>` +
      TB(['Function', 'Typical arrangement', 'Rule basis (typical)'], [
        ['Fuel oil pumps & purifiers stop', 'Remote stop from outside the space (fire control station / outside ER entrance)', 'SOLAS II-2 Reg. 5 / II-2 Reg. 4'],
        ['Machinery-space ventilation fans stop', 'Remote stop outside the space; separate groups', 'SOLAS II-2 Reg. 5'],
        ['Fire dampers / skylights / openings', 'Closing from outside the space', 'SOLAS II-2 Reg. 5'],
        ['Quick-closing valves (QCV)', 'Fuel / lube oil tank outlet valves closed remotely (pneumatic / hydraulic / wire) from outside the space', 'SOLAS II-2 Reg. 4.2.2.3'],
        ['Accommodation ventilation stop', 'Stop from the bridge / fire control station', 'SOLAS II-2 Reg. 5 / 7'],
        ['Thermal oil / boiler forced-draught fans, oil transfer pumps', 'Remote stops grouped with fuel pumps', 'SOLAS / class rules'],
        ['Galley exhaust fans & dampers', 'Stop and closing outside the galley', 'SOLAS II-2 Reg. 9'],
        ['Cargo ESD (tankers / gas carriers)', 'Cargo pump trips, manifold valve closure, ship-shore link', 'IGC / IBC, ISGOTT, terminal requirements']]) +
      H('ETO points') + L([
        'Emergency stop circuits for fans and pumps are usually <b>wired so that a stop works even if the PLC fails</b> – often with monitored circuits.',
        'Know the <b>emergency stop panel</b> layout: which push-button stops which group, and how to reset (usually reset at the panel, then restart locally).',
        'Before CO₂ / fixed-gas release the relevant fans and fuel pumps must be stopped and openings closed – this is part of the fire plan.',
        'Test remote stops and QCVs as per the planned maintenance system and before class / PSC surveys; record results.',
        'Do not leave remote stops “bridged” after maintenance – a typical PSC detainable deficiency.']) + NOTE
    ],
    ['ce', '🧾', 'Cause & Effect, bypasses & resets', () =>
      H('Cause & Effect (C&E) chart') + L([
        'A matrix that defines, for every <b>cause</b> (initiator, row), which <b>effects</b> (actions, columns) occur – including voting, delays and latching.',
        'It is the <b>authoritative description</b> of ESD / F&amp;G logic and the basis for testing; the PLC application must match it.',
        'Changes to the C&amp;E require MoC, safety review and re-testing of the affected functions.']) +
      H('Bypass, override, inhibit – typical meanings') + TB(['Term', 'Typical meaning', 'Control'], [
        ['Maintenance override / bypass (MOS)', 'Initiator signal ignored so it can be tested or repaired without tripping', 'Permit-to-work, key switch or password, logged, time-limited, alarm in CCR'],
        ['Operational override / start-up bypass', 'Temporarily suppresses a trip that is normal during start-up (e.g. low pressure)', 'Usually auto-timed or removed automatically when the condition clears'],
        ['Inhibit (F&G)', 'Detector input disabled', 'Same control as bypass; compensating measures (e.g. portable gas detector, fire watch)'],
        ['Output / executive inhibit', 'Effect blocked (e.g. ESDV not closed) during testing', 'Strict limits; never on APS / ESD 1 actions without senior authorisation']]) +
      L([
        'Every active bypass is a <b>reduction of safety</b> – it must be recorded in an override register, risk-assessed and removed as soon as possible.',
        'Manual ESD push-buttons and APS are normally <b>not</b> overridable.',
        'Display active overrides prominently and review them at every shift handover.']) +
      H('Reset philosophy') + L([
        'Shutdowns <b>latch</b> – removing the cause does not restart anything.',
        'Reset is <b>manual and deliberate</b>: first clear the initiator (e.g. release push-button, gas below level), then reset at the correct level (field and / or CCR).',
        'Reset only <b>permits</b> restart – valves do not reopen and motors do not start automatically; equipment is restarted locally and in sequence.',
        'Reset of APS / ESD 1 normally requires OIM / master authorisation and a site check.']) + NOTE
    ],
    ['iface', '🔗', 'Interfaces', () =>
      TB(['System', 'Interface with ESD (typical)'], [
        ['Fire & Gas', 'Confirmed fire / gas signals initiate ESD levels; ESD status to F&G; often a combined SIS but separate logic'],
        ['PMS / switchboards', 'Trip of generators or bus sections, shunt trips for ignition source control, load shedding, emergency generator start and connection'],
        ['DP system', 'ESD actions must not cause unplanned loss of position – thrusters and their auxiliaries usually classed essential; ESD effects on power are checked in the DP FMEA'],
        ['HVAC', 'Fan stop / start, damper closure, overpressure monitoring of safe rooms, gas at air intake actions'],
        ['Drilling / well control', 'Drilling ESD, mud system, diverter, well-test equipment; BOP EDS / emergency disconnect is a separate system'],
        ['Process control (PCS / IAS)', 'ESD status and first-out alarms to PCS; PCS cannot override ESD'],
        ['Turbines / engines / packages', 'Package shutdown and ESD signals hardwired to unit control panels'],
        ['Cargo / offloading', 'Ship-shore ESD link, offloading hose / hawser ESD, turret / swivel'],
        ['PA / GA, telecoms', 'Automatic alarm tones per level'],
        ['Subsea / pipeline', 'Subsea isolation valves, pipeline ESD to / from adjacent installations']]) +
      L([
        'Critical interfaces are normally <b>hardwired</b>, de-energise-to-trip; serial links are for status and alarms only.',
        'Check every interface during C&amp;E testing – many incidents come from interfaces nobody owned.',
        'Fire &amp; Gas details: ' + A('firegas.html', 'Fire &amp; Gas System') + '.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'The <b>ESD hierarchy</b> on your installation – names, numbering and what each level does to the power system.',
        'Locations of all <b>manual ESD / APS push-buttons</b> and ship remote stops.',
        'How to read the <b>Cause &amp; Effect chart</b> and find the effects of any initiator.',
        'Which consumers are <b>essential</b> and which are tripped by ignition source control; where the shunt-trip circuits are.',
        'ESD / F&amp;G <b>UPS and 24 V DC</b> supplies: autonomy, alarms, bypass and battery tests.',
        'The <b>logic solver</b>: system status, diagnostics, I/O card faults, redundancy status, forcing rules (forcing on a safety PLC is normally prohibited without permit).',
        'The <b>override / bypass procedure</b> and register – never bypass without permit and CCR agreement.',
        'Fail-safe wiring: end-of-line resistors, de-energise-to-trip, solenoid valve and shunt-trip circuits.',
        'Proof-test procedures and how to record results for SIL verification.',
        'Reset sequence and restoration of power after an ESD, including emergency generator and blackout recovery.',
        'Ex requirements for working on field devices in hazardous areas – see ' + A('hazardous.html', 'Hazardous Areas & Ex Equipment (Guide)') + '.',
        'Safe isolation before working on ESD circuits – see ' + A('safety.html', 'Electrical Safety &amp; Isolation') + '.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance, testing & proof tests', () =>
      `<p>Safety instrumented functions (SIFs) degrade through <b>dangerous undetected failures</b> that only a test reveals. The <b>proof-test interval</b> is set in the SIL calculation (PFDavg) per IEC 61508 / IEC 61511 – testing less often than assumed means the claimed SIL is no longer valid.</p>` +
      TB(['Interval (typical)', 'Task'], [
        ['Each shift / daily', 'Review ESD alarms, logic solver and I/O diagnostics, UPS status, active overrides register'],
        ['Weekly', 'Lamp / panel test, UPS alarm check, review of line-fault alarms, ship remote stop panel visual'],
        ['Monthly / 3-monthly', 'Partial-stroke tests of ESDVs where fitted, function tests of selected push-buttons, battery checks'],
        ['6-monthly / yearly', 'Proof tests of SIFs per SRS: initiator to final element (full loop), ESD push-buttons, ESDV full stroke with closing time measurement, BDV opening, shunt-trip tests'],
        ['Yearly', 'UPS autonomy (discharge) test, ESD / APS functional test of power actions (planned), HVAC damper tests, SOLAS remote stops and QCV tests'],
        ['Valve tests (typical)', 'ESDV leak (seat) test at intervals per philosophy; record closure times against acceptance criteria'],
        ['After modification', 'MoC, update C&E, re-validate and test affected SIFs, back up logic solver application'],
        ['Class / survey', 'Witnessed tests of emergency stops and shutdowns as required by class and flag']]) +
      L([
        'Test the <b>whole loop</b> where possible: sensor, logic, solenoid, actuator, valve, breaker – not only the PLC input.',
        'Record <b>as-found</b> condition before adjusting anything – this data feeds the SIL failure-rate verification.',
        'Use approved test procedures with overrides logged and removed afterwards; confirm all bypasses are cleared.',
        'Keep backups of the logic solver application and configuration; verify version against the approved copy.']) + NOTE
    ],
    ['trouble', '🧰', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely causes', 'Checks / actions'], [
        ['Spurious ESD / PSD trip', 'Faulty transmitter, loose terminal, 24 V supply dip, single-channel input without voting, wrong setpoint', 'Read first-out alarm and SOE log, check initiator wiring and supply, compare redundant transmitters'],
        ['Line fault alarm (open / short)', 'Broken cable, missing or wrong end-of-line resistor, water ingress in junction box, damaged push-button', 'Measure loop resistance against design value, inspect JB and gland, check EOL resistor'],
        ['ESD will not reset', 'Initiator still active, push-button not released, override needed for start-up permissive, higher level still latched', 'Check active causes on C&E / HMI, reset in correct order (field then CCR), check reset key switch'],
        ['ESDV does not close on test', 'Solenoid stuck or coil burnt, exhaust port blocked, actuator spring failure, valve seized, hydraulic accumulator', 'Check solenoid voltage drop, vent path, actuator air / hydraulic, partial-stroke history; report as dangerous failure'],
        ['ESDV closes too slowly', 'Restricted exhaust, quick-exhaust valve fault, sticky stem, wrong speed control', 'Measure closing time, inspect exhaust and QEV, compare with acceptance criteria'],
        ['Shunt trip / ISC breaker not tripping', 'Shunt coil faulty, trip supply missing, wiring error, breaker mechanism', 'Check trip voltage at coil, breaker test, compare with ISC group list'],
        ['Logic solver CPU / I/O card fault', 'Hardware failure, overheating, firmware mismatch', 'Check diagnostics, redundancy status, replace card per maker procedure under permit; system runs degraded'],
        ['UPS on battery / low battery alarm', 'Input supply lost, charger fault, aged batteries', 'Restore input, check charger, battery voltage and autonomy; plan for controlled shutdown risk'],
        ['Earth fault on ESD 24 V DC', 'Insulation damage in field cable or device', 'Locate by sectioning with permit and overrides, as earth faults can cause false trips or block trips'],
        ['Ship remote stop does not stop fan / pump', 'Stop circuit bridged, contactor welded, relay fault, wrong group wiring', 'Check stop relay, contactor, wiring to the group list; repair before next sailing / survey']]) +
      L(['Always use the <b>Sequence of Events (SOE)</b> / first-out record to identify what tripped first – do not guess.', 'A failure found during proof testing is a <b>dangerous failure</b>: report it, risk-assess compensating measures and repair promptly.']) + NOTE
    ],
    ['lessons', '📚', 'Safety & lessons', () =>
      H('Lessons from incidents (general)') + L([
        '<b>Piper Alpha (1988)</b> – permit-to-work and handover failures, and lack of riser isolation from adjacent pipelines, led to escalation; this drove riser ESDVs and modern safety-case regimes.',
        'Repeated industry findings: ESD functions <b>left bypassed</b> after maintenance, valves that failed to close on demand, and C&amp;E charts not matching the installed logic.',
        'Spurious trips cause loss of trust – operators then bypass systems. Fix the cause instead of overriding it.',
        'On ships, fires have spread because remote stops or quick-closing valves did not work or had been tied open.']) +
      H('Safety rules for the ETO') + L([
        'Never bypass, force or jumper an ESD or F&amp;G function without a valid permit, override register entry and CCR / OIM agreement.',
        'Remove all overrides and test equipment after work – verify with the CCR and the override register.',
        'Isolate correctly: ESD circuits are often fed from UPS and multiple sources – prove dead on all of them.',
        'Work on field devices in hazardous areas only with gas testing, hot-work / Ex rules and certified tools.',
        'Treat a failed test as a real safety issue – report it, do not just reset and move on.',
        'Do not change logic, setpoints or time delays without MoC and SIL review.',
        'Know your escape routes and the nearest manual ESD point – you may be the one who has to press it.']) + NOTE
    ]
  ];
  ETO.page({
    title: 'Emergency Shutdown – ESD (Guide)', icon: '🛑', accent: '#b91c1c',
    subtitle: 'What the ETO should know about ESD on offshore units and ships – shutdown levels, architecture, initiators and executive actions, ignition source control, SOLAS emergency stops, Cause & Effect, bypasses and resets, interfaces, proof testing, troubleshooting and lessons learned.',
    refs: ['IEC 61508', 'IEC 61511', 'ISO 13702', 'API RP 14C', 'SOLAS II-2', 'IMO MODU Code'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
