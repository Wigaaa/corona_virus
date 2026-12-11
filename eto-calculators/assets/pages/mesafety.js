(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const NOTE = '<p>General, maker-independent guidance for ETOs. Set points, trip lists and override rules are engine- and class-specific – the engine maker’s manuals, the class-approved alarm and safety lists and the safety management system always govern.</p>';
  const GP = '<p class="muted"><b>General practice:</b> the points in this list are common practice, not taken from one rule or maker’s manual – your system’s manuals and class rules govern.</p>';
  const DATAA = 'stroke="var(--ink-2)" stroke-width="2" fill="none" stroke-dasharray="6 4" marker-end="url(#ah)"';
  const CMD = 'stroke="var(--ink-2)" stroke-width="2.4" fill="none" marker-end="url(#ah)"';
  const RED = '#dc2626', GRN = '#16a34a', AMB = '#f59e0b';

  // ---------- Figure 1: two-system architecture ----------
  const F1 = () => { const D = ETO.D;
    const s = D.box(40, 60, 170, 60, 'Alarm sensors', 'Gr 1 · indication / slowdown', 'as') +
      D.box(40, 250, 170, 60, 'Safety sensors', 'Gr 3 · separate', 'ss') +
      D.box(40, 150, 170, 40, 'Bridge · ECR · cabins', '', 'bp') +
      D.box(300, 60, 190, 60, 'Alarm & monitoring', 'alarm · slowdown', 'am') +
      D.box(300, 250, 190, 60, 'Safety system', 'shutdown · overspeed', 'sf') +
      D.box(305, 150, 80, 40, 'Supply 1', '', 'p1') + D.box(390, 150, 80, 40, 'Supply 2', '', 'p2') +
      D.box(590, 60, 180, 60, 'Engine control', 'governor – reduces speed', 'gv') +
      D.box(590, 155, 180, 50, 'Main engine', '', 'me') +
      D.box(590, 250, 180, 60, 'Shutdown device', 'fuel stop / shutdown valve', 'sd') +
      `<path ${DATAA} d="M210 90H296"/>` + `<path ${DATAA} d="M210 280H296"/>` +
      `<path ${DATAA} d="M300 110H260V170H214"/>` +
      `<path ${CMD} d="M490 90H586"/>` + D.t(538, 82, 'slowdown', 'bs') +
      `<path ${CMD} d="M490 280H586"/>` + D.t(538, 272, 'shutdown', 'bs') +
      `<path ${CMD} d="M680 120V151"/>` + `<path ${CMD} d="M680 250V209"/>` +
      `<path ${DATAA} d="M480 250V124"/>` + D.t(488, 222, 'status', 'bs', 'start') +
      D.w('345,150 345,120') + D.w('345,190 345,250') + D.w('430,150 430,120') + D.w('430,190 430,250') +
      D.t(400, 350, 'Dashed = signals · solid = commands and power', 'bs');
    return ETO.fig({ id: 'msa', title: 'Alarm system and safety system – two systems, separate sensors (typical)', w: 800, h: 362, minw: 640, svg: s,
      keys: {
        as: ['Alarm sensors', 'IACS UR M35 group 1: a common sensor may serve indication, alarm and slowdown. Group 2 sensors start standby pumps.'],
        ss: ['Safety sensors', 'IACS UR M35 group 3: a separate sensor for each shutdown – e.g. lube oil pressure to main and thrust bearings, crosshead lube oil pressure, overspeed.'],
        bp: ['Alarm panels', 'Alarms reach the control location, the bridge when the officer on watch must act, and the engineers’ cabins and public rooms; unacknowledged alarms are escalated to the engineers after a set time (Canada SOR/90-264 Sch. VIII).'],
        am: ['Alarm & monitoring system', 'Warns and asks for a slowdown. Several faults can be shown at once and accepting one alarm must not block another.'],
        sf: ['Safety system', 'Acts on its own: shuts the engine down for a serious malfunction that presents an immediate danger. For the propulsion engine, automatic shutdown only where serious damage, complete breakdown or explosion could follow.'],
        p1: ['Power supply 1', 'Two sources of power for control, monitoring and alarm systems; with electric power, two exclusive circuits from the main switchboard, one through the emergency switchboard where fitted (Canada SOR/90-264 Sch. VIII).'],
        p2: ['Power supply 2', 'Failure of a system or its supply gives an alarm (IACS UR M35: control-safety-alarm system power supply failure).'],
        gv: ['Engine control / governor', 'Carries out the slowdown by reducing the speed set point.'],
        me: ['Main engine', 'Protected by both systems.'],
        sd: ['Shutdown device', 'Stops the fuel – e.g. a shutdown valve or the electronic fuel stop on an electronically controlled engine. Maker-specific.'] } }); };

  // ---------- Figure 2: shutdown sequence (stepper) ----------
  const F2 = () => { const D = ETO.D;
    const X = t => 80 + 5.6 * t, Y = p => 270 - 2 * p;
    const lv = [[70, 'alarm', AMB], [50, 'slowdown', AMB], [30, 'shutdown', RED]];
    const curve = `<polyline fill="none" stroke="var(--ink-2)" stroke-width="3" stroke-linejoin="round" points="${X(0)},${Y(90)} ${X(15)},${Y(90)} ${X(80)},${Y(15)} ${X(100)},${Y(10)}"/>`;
    const pt = (p, lab, c) => { const t = 15 + (90 - p) * 65 / 75; return `<circle cx="${X(t).toFixed(1)}" cy="${Y(p)}" r="7" fill="${c}" stroke="var(--ink-2)" stroke-width="1.5"/>` + D.t(X(t) + 12, Y(p) - 10, lab, 'lb', 'start'); };
    const st = (t, c) => `<rect x="80" y="300" width="560" height="34" rx="8" fill="color-mix(in srgb,${c} 12%,var(--card))" stroke="${c}"/>` + D.t(360, 322, t, 'lb');
    const s = `<path d="M80 40V270H${X(100) + 10}" stroke="var(--ink-2)" stroke-width="2" fill="none"/>` +
      D.t(86, 36, 'lube oil pressure', 'bs', 'start') + D.t(X(100), 288, 'time →', 'bs', 'end') +
      lv.map(([p, n, c]) => `<line x1="80" y1="${Y(p)}" x2="${X(100)}" y2="${Y(p)}" stroke="${c}" stroke-width="1.6" stroke-dasharray="6 4"/>` + D.t(X(100), Y(p) - 6, n + ' level', 'bs', 'end')).join('') +
      D.hs('cv', curve) +
      `<g data-v="a">` + st('Engine running – pressure normal', GRN) + `</g>` +
      `<g data-v="b">` + pt(70, 'alarm', AMB) + st('ALARM – engineers called', AMB) + `</g>` +
      `<g data-v="c">` + pt(50, 'slowdown', AMB) + st('SLOWDOWN – engine speed reduced', AMB) + `</g>` +
      `<g data-v="d">` + pt(30, 'shutdown', RED) + st('SHUTDOWN – fuel stopped by the safety system', RED) + `</g>` +
      `<g data-v="e">` + st('Stopped – restart only after cause cleared and manual reset', RED) + `</g>` +
      D.t(360, 354, 'Levels shown are only an example – set points come from the engine maker', 'bs');
    return ETO.fig({ id: 'mss', title: 'Falling lube oil pressure – alarm, slowdown, shutdown (illustration)', w: 720, h: 366, minw: 560, svg: s,
      steps: [
        { t: 'Normal', d: 'Lube oil pressure to the main and thrust bearings is normal. IACS UR M35 lists alarm, slowdown, standby-pump start and shutdown for this parameter on cross-head engines.', show: ['a'] },
        { t: 'Alarm', d: 'Pressure falls to the alarm level: alarm at the control location (and on the bridge / cabins as arranged). A group 2 sensor typically starts the standby pump, with an alarm.', show: ['b'] },
        { t: 'Slowdown', d: 'Pressure keeps falling: the alarm system asks for an automatic reduction of power (slowdown) to protect the engine.', show: ['b', 'c'] },
        { t: 'Shutdown', d: 'At the shutdown level the safety system – with its own, separate sensor – stops the engine.', show: ['b', 'c', 'd'] },
        { t: 'Stopped & reset', d: 'After an automatic stop, restarting is possible only after normal conditions are restored and a manual reset, e.g. by passing the lever through STOP. Automatic restarting is not permissible (IACS UR M35).', show: ['b', 'c', 'd', 'e'] }],
      keys: { cv: ['Lube oil pressure', 'Example of a falling pressure – e.g. a pump failure with the standby pump not coming in.'] } }); };

  // ---------- Figure 3: fail-safe loop & wire-break (stepper) ----------
  const F3 = () => { const D = ETO.D;
    const res = (x, y, vert) => vert ? `<rect x="${x - 8}" y="${y}" width="16" height="40" rx="2" fill="var(--card)" stroke="var(--ink-2)" stroke-width="2"/>` : `<rect x="${x}" y="${y - 8}" width="50" height="16" rx="2" fill="var(--card)" stroke="var(--ink-2)" stroke-width="2"/>`;
    const sw = open => `<line x1="560" y1="110" x2="560" y2="134" stroke="var(--ink-2)" stroke-width="2.4"/><line x1="560" y1="166" x2="560" y2="190" stroke="var(--ink-2)" stroke-width="2.4"/>` + D.dot(560, 134) + D.dot(560, 166) +
      (open ? `<line x1="560" y1="166" x2="584" y2="140" stroke="var(--ink-2)" stroke-width="2.6"/>` : `<line x1="560" y1="166" x2="562" y2="134" stroke="var(--ink-2)" stroke-width="2.6"/>`);
    const st = (t, sub, c, mA) => `<rect x="40" y="226" width="680" height="54" rx="8" fill="color-mix(in srgb,${c} 12%,var(--card))" stroke="${c}"/>` + D.t(380, 248, t, 'lb') + D.t(380, 268, sub, 'bs') + D.t(125, 158, mA, 'lb');
    const s = D.hs('in', `<rect class="blk" x="40" y="80" width="170" height="130" rx="9"/>`) + D.t(125, 104, 'Safety system', 'bl') + D.t(125, 122, 'input · 24 V DC', 'bs') + D.t(125, 140, 'loop current:', 'bs') +
      `<rect x="420" y="84" width="280" height="138" rx="8" fill="none" stroke="var(--ink-2)" stroke-width="1" opacity=".45"/>` + `<polyline class="w" data-p="lp" points="210,110 440,110"/>` + D.hs('rs', res(440, 110)) + D.t(465, 96, 'Rs', 'bs') + `<polyline class="w" data-p="lp" points="490,110 640,110 640,130"/>` +
      `<polyline class="w" data-p="lp" points="640,170 640,190 210,190"/>` + D.hs('rp', res(640, 130, true)) + D.t(656, 154, 'Rp', 'bs', 'start') +
      D.t(560, 74, 'at the sensor: contact + Rs + Rp', 'zn') + D.t(574, 214, 'NC contact', 'bs') +
      `<g data-v="a">` + D.hs('sw', sw(false)) + st('HEALTHY – contact closed, current through Rs only', '24 V ÷ 1 kΩ = 24 mA', GRN, '24 mA') + `</g>` +
      `<g data-v="b">` + D.hs('sw', sw(true)) + st('TRIP – contact opens, current through Rs + Rp', '24 V ÷ 4.3 kΩ ≈ 5.6 mA → shutdown', RED, '5.6 mA') + `</g>` +
      `<g data-v="c">` + D.hs('sw', sw(false)) + `<path d="M280 98l20 24M300 98l-20 24" stroke="${RED}" stroke-width="3.4"/>` + D.t(290, 88, 'broken wire', 'lb') + st('WIRE BREAK – no current', '0 mA → line-fault alarm (some systems also trip – check yours)', RED, '0 mA') + `</g>` +
      `<g data-v="d">` + D.hs('sw', sw(true)) + `<line x1="350" y1="110" x2="350" y2="190" stroke="${RED}" stroke-width="3.4"/>` + D.dot(350, 110) + D.dot(350, 190) + D.t(358, 150, 'short', 'lb', 'start') + st('SHORT CIRCUIT in the cable – Rs, contact and Rp all bypassed', 'current far above 24 mA → line-fault alarm; without monitoring it would hide a trip', RED, 'high') + `</g>` +
      D.t(380, 304, 'Example values: 24 V, Rs = 1 kΩ, Rp = 3.3 kΩ – real values are maker-specific', 'bs');
    return ETO.fig({ id: 'msl', title: 'Fail-safe contact loop with line monitoring – four states (example)', w: 760, h: 316, minw: 600, svg: s,
      steps: [
        { t: 'Healthy', d: 'A normally-closed (NC) contact is closed in the safe state, so current flows all the time. Only the series resistor Rs limits it.', live: ['lp'], show: ['a'] },
        { t: 'Trip', d: 'The sensor opens its contact. Current now flows through Rs and Rp in series – a lower, known value. The safety system sees “trip” and acts.', live: ['lp'], show: ['b'] },
        { t: 'Wire break', d: 'No current at all. With only a plain NC contact a break looks like a trip (fail-safe – the engine stops). With line monitoring the system can tell a break from a trip and gives a line-fault alarm.', show: ['c'] },
        { t: 'Short circuit', d: 'A short across the cable bypasses Rs, the contact and Rp, because both resistors sit at the contact. Only the cable and the input limit the current, so it rises far above the healthy 24 mA and the monitored input gives a line-fault alarm. If Rs were in the cabinet instead, a cable short would still pass 24 V ÷ 1 kΩ = 24 mA – exactly the healthy current – and would hide a real trip (derived from the example values).', show: ['d'] }],
      keys: {
        in: ['Safety system input', 'Measures the loop current and decides: healthy, trip or line fault.'],
        rs: ['Series resistor Rs', 'Sets the healthy current. It is fitted at the contact (or in its terminal box) together with Rp – BARTEC’s resistive coupling element is installed this way so open and short circuits can both be detected; Phoenix Contact resistor networks do the same for NAMUR / IEC 60947-5-6 inputs. Fitted in the cabinet, it could not reveal a cable short.'],
        rp: ['Parallel resistor Rp', 'Across the contact: when the contact opens, current still flows through it, so a trip is different from a broken wire.'],
        sw: ['NC contact', 'Closed when healthy (fail-safe): a loss of supply or a broken wire never looks “healthy”.'] } }); };

  // ---------- Figure 4: override & cancel (stepper) ----------
  const F4 = () => { const D = ETO.D;
    const X = [20, 215, 410, 605], W = 170;
    const s = [['Fault detected', 'slowdown / shutdown', 'o0'], ['Bridge alarm', 'request shown', 'o1'], ['Cancel / override', 'protected button', 'o2'], ['Engine keeps running', 'override indicated', 'o3']]
      .map(([a, b, k], i) => D.box(X[i], 60, W, 56, a, b, k, k, 'neu')).join('') +
      [0, 1, 2].map(i => `<polyline class="w" data-p="oa${i}" marker-end="url(#ah)" points="${X[i] + W},88 ${X[i + 1] - 4},88"/>`).join('') +
      `<g data-v="ov">` + `<rect x="605" y="132" width="170" height="30" rx="6" fill="color-mix(in srgb,${AMB} 18%,var(--card))" stroke="${AMB}"/>` + D.t(690, 152, 'OVERRIDE ACTIVE', 'lb') + D.t(690, 180, 'alarm + logged', 'bs') + `</g>` +
      D.hs('nc', `<rect x="20" y="200" width="380" height="56" rx="9" fill="color-mix(in srgb,${RED} 10%,var(--card))" stroke="${RED}"/>`) + D.t(210, 224, 'Often not cancellable (typical)', 'bl') + D.t(210, 242, 'overspeed · emergency stop', 'bs') +
      `<g data-v="x">` + `<path stroke="${RED}" stroke-width="2.4" fill="none" marker-end="url(#ah)" d="M400 228H600"/>` + D.box(605, 200, 170, 56, 'Engine stops', 'shutdown acts anyway', 'xs', '', 'red') + `</g>` +
      D.t(400, 290, 'Green = active path · red = trip that cannot be cancelled', 'bs');
    return ETO.fig({ id: 'mso', title: 'Cancelling a slowdown or shutdown from the bridge (general)', w: 800, h: 302, minw: 640, svg: s,
      steps: [
        { t: 'Fault detected', d: 'A monitored parameter reaches a slowdown or shutdown level.', live: ['o0'] },
        { t: 'Bridge alarm', d: 'The request is shown on the bridge. Many systems give a pre-warning before a slowdown or a cancellable shutdown acts, so the officer can decide.', live: ['o0', 'oa0', 'o1'] },
        { t: 'Cancel / override', d: 'If the ship is in danger (e.g. close to a hazard) the officer may cancel. Override devices must be arranged to preclude inadvertent operation, and their operation gives an alarm (IACS UR M35); visual means must show that an override is active (Canada SOR/90-264 Sch. VIII).', live: ['o0', 'oa0', 'o1', 'oa1', 'o2'] },
        { t: 'Engine keeps running', d: 'The engine keeps running despite the fault – at the risk of damage. The override stays indicated and is logged; record the reason and cancel the override as soon as it is safe.', live: ['o0', 'oa0', 'o1', 'oa1', 'o2', 'oa2', 'o3'], show: ['ov'] },
        { t: 'Not cancellable', d: 'On many systems some trips – typically overspeed and the emergency stop – act whatever the override. Your system’s safety list says which.', show: ['x'] }],
      keys: {
        o0: ['Fault detected', 'From the alarm system (slowdown) or the safety system (shutdown).'],
        o1: ['Bridge alarm', 'Shown at the station in control.'],
        o2: ['Cancel / override', 'Protected so it cannot be pressed by accident (cover, key or two actions).'],
        o3: ['Engine keeps running', 'An override indicator stays on until the override is removed.'],
        nc: ['Not cancellable', 'Typical – check your engine’s class-approved safety list.'],
        xs: ['Shutdown acts', 'The engine stops; restart only after manual reset.'] } }); };

  const S = [
    ['system', '🚨', 'Alarm vs safety system', () =>
      `<p>The main engine is watched by two systems: the <b>alarm & monitoring system</b> warns the engineers and can ask for a slowdown, and the <b>safety system</b> stops the engine when continuing would cause serious damage. Keeping them apart means a fault in one does not disable the other. Part of the <b>Diesel Engines</b> group – see ${A('dieselbasics.html', 'Diesel Engine Basics')} and ${A('meremote.html', 'Main Engine Remote Control')}.</p>` +
      F1() +
      H('What the rules say') + L([
        'A safety system shall ensure that a serious malfunction presenting an immediate danger initiates automatic shutdown and an alarm – but the propulsion system is only shut down automatically where serious damage, complete breakdown or explosion could follow (Canada SOR/90-264 Sch. VIII; SOLAS chapter II-1 has a similar rule for periodically unattended machinery spaces).',
        'IACS UR M35 tables give, per parameter, remote indication, alarm, slowdown, automatic start of standby pump and shutdown – and a separate sensor (group 3) for each shutdown.',
        'Two sources of power for control, monitoring and alarm systems, and an alarm if a system or its supply fails.',
        'The alarm system must show more than one fault at a time; accepting one alarm must not block another; the audible alarm sounds until accepted and the visual alarm stays until the fault is corrected.',
        'Alarms not attended locally within a set time are passed to the engineers’ public rooms and cabins.']) + NOTE
    ],
    ['trips', '🛑', 'Shutdowns & slowdowns', () =>
      TB(['Parameter (cross-head engine)', 'IACS UR M35 safeguard'], [
        ['Lube oil to main & thrust bearings – pressure low', 'alarm · slowdown · standby pump · shutdown'],
        ['Lube oil to crosshead bearings – pressure low (separate system)', 'alarm · slowdown · standby pump · shutdown'],
        ['Thrust bearing pads / outlet temperature high', 'alarm · slowdown · shutdown'],
        ['Oil mist in crankcase high (or bearing temperature monitoring / main, crank, crosshead bearing oil outlet temp high)', 'alarm · slowdown'],
        ['Cylinder lubricator flow low', 'alarm · slowdown'],
        ['Cylinder cooling water inlet pressure low', 'alarm · slowdown · standby pump'],
        ['Cylinder cooling water outlet temp high (each cylinder, or general)', 'alarm · slowdown'],
        ['Piston coolant inlet pressure low', 'alarm · slowdown · standby pump'],
        ['Scavenge air box temperature high (fire)', 'alarm · slowdown'],
        ['Exhaust gas temperature after each cylinder high', 'alarm · slowdown'],
        ['Engine overspeed', 'shutdown'],
        ['Wrong way', 'alarm'],
        ['Control-safety-alarm power supply failure', 'alarm']]) +
      '<p class="muted">Extract from IACS UR M35 Table 1 (Rev.8, 2019) for cross-head engines in unattended machinery spaces – trunk-piston engines have their own Table 2. Your engine’s class-approved list may contain more.</p>' +
      H('Oil mist: slowdown or shutdown?') + L([
        'IACS UR M10.8: engines of 2250 kW and above, or with cylinder bore over 300 mm, need oil mist detection (or engine bearing temperature monitors or equivalent devices).',
        '<b>Low-speed engines</b> (below 300 rpm – the cross-head main engine): high oil mist gives <b>alarm and slowdown</b> (UR M10.8; UR M35 Table 1).',
        '<b>Medium- and high-speed engines</b> (300 rpm and above – trunk-piston main engines and generator engines): high oil mist gives <b>alarm and automatic shutdown</b> (UR M10.8; UR M35 Table 2; UR M36 for generator engines).',
        'Detector types, alarm levels and what to do after an alarm: ' + A('meomd.html', 'Crankcase Explosion & Oil Mist Detection') + '.']) +
      F2() +
      H('Overspeed') + L([
        'IACS UR M3: each main engine has a speed governor set so the speed cannot exceed rated speed by more than 15 %.',
        'In addition, a main engine of 220 kW and above that can be declutched or drives a CP propeller has a separate overspeed protective device, set so the speed cannot exceed rated speed by more than 20 %; it and its drive must be independent of the governor.']) +
      H('Bridge override (cancel)') + F4() +
      H('Reset') + L(['After an automatic stop, restart only after normal conditions are restored and a manual reset (e.g. lever through STOP). Automatic restarting is not permissible (IACS UR M35).']) + NOTE
    ],
    ['wiring', '🔌', 'Sensors & wiring', () =>
      F3() +
      L([
        'Shutdown sensors are separate from alarm sensors (IACS UR M35 group 3), so a failed alarm sensor does not stop a shutdown – and maintenance on one does not disturb the other.',
        'Contacts are normally wired fail-safe: closed (current flowing) when healthy, so a loss of supply or a broken wire is never seen as “healthy”.',
        'Line monitoring (resistors at the sensor) lets the input tell a trip from a broken or shorted cable and raise a line-fault alarm.',
        'Analogue safety sensors (4–20 mA) are monitored the same way: below about 4 mA or far above 20 mA is a wire or sensor fault, not a value.',
        'Speed / overspeed pickups: check the gap, cabling and screens – the safety system’s overspeed is independent of the governor’s pickups on engines that need a separate overspeed device.']) + GP +
      L(['See ' + A('instruments.html', 'Instruments & Measurement') + ' for 4–20 mA loops, and ' + A('earthfault.html', 'Earth Fault Hunting') + ' for earth faults on 24 V DC systems.']) + NOTE
    ],
    ['tests', '🔧', 'Testing & faults', () =>
      TB(['Symptom', 'Look at first'], [
        ['Shutdown with no real cause', 'Which input tripped (first-out / event log), loose terminal, broken wire on a fail-safe loop, sensor fault'],
        ['Repeated slowdowns', 'Sensor drift, set point, real process trend (temperature, pressure) – compare with a local gauge'],
        ['Line-fault alarm', 'Cable damage, terminal, junction box water, wrong or missing line resistors after a sensor change'],
        ['Shutdown will not reset', 'Cause still present, lever not passed through STOP, reset not given at the station in control'],
        ['Power supply alarm', 'Supply 1 / 2, fuses, UPS, earth fault on the 24 V system']]) +
      H('Testing') + L([
        'Test trips by raising the real condition where possible (e.g. lowering pressure at the sensor with a test valve), not only by bridging terminals – this proves the sensor too.',
        'Follow the planned maintenance and class survey test lists; agree every test with the chief engineer and the bridge, and know which shutdowns are blocked or armed.',
        'Record set point, actual trip value and time delay, and return every test valve, bridge or simulation to normal – a forgotten bridge disables a safety function.',
        'After replacing a sensor, check its range, contact type (NC / NO) and line resistors before putting it back in service.',
        'Test the bridge override and its indication, and the alarm transfer to cabins and the bridge.']) + GP +
      H('Related guides') + L([
        A('meremote.html', 'Main Engine Remote Control') + ' – stations, emergency stop, start and reverse.',
        A('iasplc.html', 'IAS, PLCs & Alarms') + ' – alarm systems in general.',
        A('troubleshoot.html', 'Troubleshooting assistant') + ' – fault-finding walk-throughs.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () => '<p>Public sources used to check the facts in this guide. Links open the publisher’s own page in a new tab; pages can move or change. Class rules, flag requirements and the engine maker’s manuals always come first.</p><ol class="srcs">' +
      [['https://bartec.com/fileadmin/Products/Automation_Interfaces/Resitive_Coupling_Element/ESS-AI-71/443273-en.pdf', 'BARTEC – Resistive coupling element 1 kΩ / 10 kΩ data sheet: fitted at the contact to detect open and short circuits'],
        ['https://www.phoenixcontact.com/en-us/products/process-indicators-and-field-devices/resistor-network-for-proximity-switches', 'Phoenix Contact – Resistor network for line fault monitoring of floating contacts (NAMUR / IEC/EN 60947-5-6)'],
        ['https://turkloydu.org/pdf-files/turk-loydu-kurallari/Requirements/TL-R-M-JAN%202023.pdf', 'Türk Loydu Requirements M (Jan 2023) – current text of IACS UR M10 (M10.8 oil mist detection) and M35 (oil mist and cooling water rows)'],
        ['https://turkloydu.org/pdf-files/iacs-karar-ve-csr-degisimleri/iacs-es-gereklilikleri/UR_M36_Rev6_TR_EN.pdf', 'IACS UR M36 (Rev.6, 2018) – Alarms and safeguards for emergency / auxiliary engines driving generators (copy published by Türk Loydu)'],
        ['https://www.turkloydu.org/pdf-files/iacs-karar-ve-csr-degisimleri/iacs-es-gereklilikleri/UR_M35_Rev8_TR_EN.pdf', 'IACS UR M35 (Rev.8, 2019; a Corr.1 followed in 2025) – Alarms, remote indications and safeguards for main reciprocating I.C. engines in unattended machinery spaces (copy published by Türk Loydu)'],
        ['https://www.turkloydu.org/pdf-files/iacs-karar-ve-csr-degisimleri/iacs-es-gereklilikleri/UR_M3_Rev6_TR_EN.pdf', 'IACS UR M3 (Rev.6, 2018) – Speed governor and overspeed protective device (copy published by Türk Loydu). Current revision: Rev.7 (Feb 2024), for ships contracted from 1 Jan 2025'],
        ['https://www.classnk.or.jp/hp/en/info_service/iacs_ur_and_ui/index.aspx', 'ClassNK – IACS Unified Requirements and Interpretations: current revisions and texts (UR M3 Rev.7, UR M35 Rev.8 Corr.1)'],
        ['https://iacs.org.uk/resolutions/unified-requirements/ur-m', 'IACS – Unified Requirements, machinery (UR M): current revisions'],
        ['https://laws-lois.justice.gc.ca/eng/regulations/SOR-90-264/section-sched923342.html', 'Canada Marine Machinery Regulations SOR/90-264, Schedule VIII – remote control and monitoring in periodically unattended machinery spaces']]
        .map(([u, t]) => `<li><a href="${u}" target="_blank" rel="noopener">${esc(t)} ↗</a></li>`).join('') + '</ol>'
    ]
  ];
  ETO.page({
    title: 'Engine Safety & Alarm System (Guide)', icon: '🚨', accent: '#92400e',
    subtitle: 'Alarm & monitoring vs safety system, shutdowns and slowdowns (IACS UR M35), overspeed (UR M3), fail-safe wiring and line monitoring, bridge override, testing and faults.',
    refs: ['IACS UR M35 – main engine alarms & safeguards', 'IACS UR M3 – governor & overspeed', 'Engine maker’s alarm & safety lists'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
