(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const X = (u, t) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}&nbsp;↗</a>`;
  const NOTE = '<p>General, maker-independent guidance. The system maker’s manuals, the vessel’s I/O lists and drawings, class rules and the safety management system always govern.</p>';
  const DSH = 'dsh';
  const F1 = () => { const D = ETO.D;
    const st = (x, k, lab, sub, xa, xb) => D.box(x, 30, 180, 52, lab, sub, k) + D.w(`${xa},82 ${xa},120`, '', DSH) + D.w(`${xb},82 ${xb},140`, '', DSH) + D.dot(xa, 120) + D.dot(xb, 140);
    const fs = (x, k, ki, n, xa, xb) => D.w(`${xa},120 ${xa},190`, '', DSH) + D.w(`${xb},140 ${xb},190`, '', DSH) + D.dot(xa, 120) + D.dot(xb, 140) +
      D.box(x, 190, 240, 56, 'Field station ' + n, 'redundant controllers A / B', k) + D.w(`${x + 120},246 ${x + 120},290`, '', DSH) + D.t(x + 128, 272, 'I/O bus', 'bs', 'start') +
      D.box(x, 290, 240, 44, 'I/O modules', 'DI · DO · AI · AO', ki) +
      [40, 120, 200].map(d => D.w(`${x + d},334 ${x + d},360`) + `<circle cx="${x + d}" cy="366" r="6" fill="none" stroke="var(--ink-2)" stroke-width="2"/>`).join('') + D.t(x + 120, 394, 'sensors, switches, valves, motors', 'bs');
    return ETO.fig({ id: 'iar', title: 'Integrated automation system (IAS) – typical architecture', w: 880, h: 410, minw: 700,
      svg: D.hs('net', `<line x1="30" y1="120" x2="850" y2="120" stroke="var(--ink-2)" stroke-width="2.5" stroke-dasharray="7 5"/><line x1="30" y1="140" x2="850" y2="140" stroke="var(--ink-2)" stroke-width="2.5" stroke-dasharray="7 5"/>`) +
        D.t(34, 114, 'network A', 'bs', 'start') + D.t(34, 156, 'network B', 'bs', 'start') +
        st(40, 'ows', 'ECR workstation', 'alarms, mimics, control', 170, 190) + st(350, 'bws', 'Bridge workstation', 'alarms, watch call', 430, 450) + st(660, 'ext', 'Extension alarm panels', 'cabins, mess, duty', 740, 760) +
        fs(80, 'fs', 'io', 1, 230, 250) + fs(560, 'fs', 'io', 2, 630, 650) +
        D.w('500,120 500,200', '', DSH) + D.w('520,140 520,200', '', DSH) + D.dot(500, 120) + D.dot(520, 140) + D.box(410, 200, 130, 46, 'Gateway', 'PMS, DP, engines', 'gw'),
      keys: {
        net: ['Redundant network', 'Two independent networks (A and B). Dashed lines are data. One network can fail without losing the system.'],
        ows: ['ECR workstation', 'Operator station in the engine control room: alarm list, event log, mimics, trends and control.'],
        bws: ['Bridge workstation', 'Bridge alarm display, engineer watch call and selected controls.'],
        ext: ['Extension alarm panels', 'Alarm panels in cabins, mess and public rooms for the duty engineer (unattended machinery space operation).'],
        fs: ['Field station', 'Cabinet with the controllers (often a redundant pair A / B) that run the control and alarm logic.'],
        io: ['I/O modules', 'Input and output cards wired to the field devices: digital in (DI), digital out (DO), analogue in (AI), analogue out (AO).'],
        gw: ['Gateway', 'Serial or network link to other systems – PMS, DP, engine control, tank gauging – so their alarms and values appear in the IAS.'] } }); };
  const F2 = () => { const D = ETO.D;
    return ETO.fig({ id: 'ipc', title: 'PLC scan cycle (typical)', w: 760, h: 300, minw: 600,
      svg: D.box(60, 40, 260, 56, '1 · Read inputs', 'copy all inputs to the input image', 'rd', 'rd') + D.box(440, 40, 260, 56, '2 · Execute program', 'logic works on the image, not live I/O', 'ex', 'ex') +
        D.box(440, 200, 260, 56, '3 · Write outputs', 'output image to the output cards', 'wr', 'wr') + D.box(60, 200, 260, 56, '4 · Diagnostics & comms', 'self-test, network, watchdog', 'dg', 'dg') +
        D.pa('320,68 436,68') + D.pa('570,96 570,196') + D.pa('440,228 324,228') + D.pa('190,200 190,100') +
        D.t(380, 148, 'repeats every scan', 'lb') + D.t(380, 168, 'scan longer than the watchdog limit → fault, controller stops', 'bs'),
      steps: [
        { t: 'Read inputs', d: 'At the start of each scan the controller reads every input and stores the values in the input image. A change that comes and goes within one scan can be missed.', live: ['rd'] },
        { t: 'Execute program', d: 'The program (ladder, function blocks, structured text…) runs from top to bottom using the stored image, not the live inputs.', live: ['ex'] },
        { t: 'Write outputs', d: 'The results are copied from the output image to the output cards. Outputs change once per scan.', live: ['wr'] },
        { t: 'Diagnostics & communication', d: 'Self-tests, network communication and the watchdog check. If a scan takes longer than the watchdog limit, the controller declares a fault and stops – outputs go to their configured safe state.', live: ['dg'] }],
      keys: {
        rd: ['Read inputs', 'Input image updated once per scan.'], ex: ['Execute program', 'IEC 61131-3 languages: ladder (LD), function block diagram (FBD), structured text (ST), sequential function chart (SFC); instruction list (IL) is deprecated.'],
        wr: ['Write outputs', 'Output cards updated once per scan.'], dg: ['Diagnostics & comms', 'Self-test, communication and watchdog. Scan time is shown in the controller diagnostics.'] } }); };
  const F3 = () => { const D = ETO.D;
    const seg = (x, w, c, t1, t2, k) => D.hs(k, `<rect x="${x}" y="250" width="${w}" height="34" rx="4" fill="${c}"/>`) + D.t(x + w / 2, 304, t1, 'lb') + D.t(x + w / 2, 322, t2, 'bs');
    return ETO.fig({ id: 'ilp', title: '2-wire 4–20 mA loop and NAMUR NE 43 signal ranges', w: 880, h: 340, minw: 680,
      svg: D.box(40, 60, 150, 52, 'Loop supply', '24 V DC', 'ps') + D.box(360, 60, 170, 52, 'Transmitter', '2-wire, 4–20 mA', 'tx') + D.box(40, 160, 150, 52, 'AI channel', 'measures the current', 'ai') +
        D.w('190,86 360,86') + D.w('445,112 445,186 190,186') + D.w('115,112 115,160') + D.pa('230,74 320,74') + D.t(275, 66, 'loop current', 'bs') +
        D.hs('mm', `<circle cx="300" cy="186" r="17" fill="var(--card)" stroke="var(--ink-2)" stroke-width="2"/>` + D.t(300, 191, 'mA', 'lb')) + D.t(300, 222, 'mA clamp meter', 'bs') +
        D.t(40, 236, 'NAMUR NE 43 – what the current tells you', 'zn', 'start') +
        seg(40, 150, 'color-mix(in srgb,#dc2626 70%,var(--card))', '≤ 3.6 mA', 'failure (wire break)', 'lo') +
        seg(196, 120, 'color-mix(in srgb,#f59e0b 60%,var(--card))', '3.8–4 mA', 'below range', 'sl') +
        seg(322, 230, 'color-mix(in srgb,#2563eb 45%,var(--card))', '4–20 mA', 'measurement (0–100 %)', 'ms') +
        seg(558, 130, 'color-mix(in srgb,#f59e0b 60%,var(--card))', '20–20.5 mA', 'above range', 'sh') +
        seg(694, 146, 'color-mix(in srgb,#dc2626 70%,var(--card))', '≥ 21 mA', 'failure (short / fault)', 'hi'),
      keys: {
        ps: ['Loop supply', 'Usually 24 V DC from the I/O card or a separate supply; it powers the 2-wire transmitter through the loop.'],
        tx: ['Transmitter', 'Sets the loop current: 4 mA at 0 % and 20 mA at 100 % of its range.'],
        ai: ['AI channel', 'Measures the loop current and converts it to the engineering value.'],
        mm: ['Measuring the current', 'A mA clamp meter reads without breaking the loop; a meter in series needs the loop opened (or a test terminal).'],
        lo: ['≤ 3.6 mA – failure', 'Wire break, no supply, or the transmitter signalling an internal failure (downscale).'],
        sl: ['3.8–4 mA – below range', 'Process below the calibrated range (saturation), not a failure.'],
        ms: ['4–20 mA – measurement', 'Normal measuring range.'],
        sh: ['20–20.5 mA – above range', 'Process above the calibrated range (saturation), not a failure.'],
        hi: ['≥ 21 mA – failure', 'Short circuit in the loop or the transmitter signalling a failure (upscale).'] } }); };
  const F4 = () => { const D = ETO.D;
    return ETO.fig({ id: 'ial', title: 'Alarm states – life cycle of one alarm (typical, based on ISA-18.2 / IEC 62682)', w: 880, h: 300, minw: 680,
      svg: D.box(40, 122, 150, 56, 'Normal', 'no alarm', 'no', 'no') +
        D.box(280, 40, 200, 56, 'Active – unacknowledged', 'flashing, horn sounds', 'un', 'un') +
        D.box(280, 206, 200, 56, 'Active – acknowledged', 'steady, horn silenced', 'ak', 'ak') +
        D.box(560, 40, 220, 56, 'Cleared – unacknowledged', 'condition gone, not yet acked', 'rt', 'rt') +
        D.box(590, 206, 250, 56, 'Shelved / out of service', 'hidden on purpose, logged', 'sh', 'sh', 'dsh') +
        D.pa('190,136 235,136 235,68 276,68') + D.t(228, 104, 'condition', 'bs', 'end') +
        D.pa('380,96 380,202') + D.t(390, 154, 'operator acknowledges', 'bs', 'start') +
        D.pa('280,234 235,234 235,164 194,164') + D.t(228, 204, 'clears', 'bs', 'end') +
        D.pa('480,68 556,68') + D.t(518, 58, 'clears first', 'bs') +
        D.pa('670,40 670,20 115,20 115,118') + D.t(400, 34, 'operator acknowledges', 'bs'),
      steps: [
        { t: 'Alarm comes in', d: 'The condition becomes active (for example high temperature). The alarm flashes in the list and the horn sounds.', live: ['un'] },
        { t: 'Acknowledged', d: 'The operator acknowledges: the horn stops and the alarm shows steady. It stays in the list while the condition is still there.', live: ['ak'] },
        { t: 'Back to normal', d: 'When the condition clears, an acknowledged alarm leaves the active list. The event log keeps the record.', live: ['no'] },
        { t: 'Cleared before acknowledgement', d: 'If the condition clears before anyone acknowledges, the alarm stays as “cleared – unacknowledged” until acknowledged, so a short event is not missed.', live: ['rt'] },
        { t: 'Shelved or out of service', d: 'An alarm can be shelved (by the operator, under procedures) or taken out of service for maintenance. It is hidden on purpose – this must be authorised, logged and removed afterwards.', live: ['sh'] }],
      keys: {
        no: ['Normal', 'Condition not present, nothing in the alarm list.'],
        un: ['Active – unacknowledged', 'New alarm: flashing and audible.'],
        ak: ['Active – acknowledged', 'Seen by the operator; still active.'],
        rt: ['Cleared – unacknowledged', 'Condition has gone but nobody has acknowledged yet.'],
        sh: ['Shelved / out of service', 'Deliberately suppressed. Keep a list of shelved and out-of-service alarms and review it every watch.'] } }); };
  const SRC = [
    ['Kongsberg – K-Chief 600 integrated marine automation system', 'https://www.kongsberg.com/maritime/products/engines-engine-room-and-automation-systems/automation-safety-and-control/vessel-automation-k-chief/integrated-marine-automation-system-k-chief-600'],
    ['Kongsberg – Unified and simplified K-Chief marine automation system (2023)', 'https://kongsberg.com/maritime/news-and-events/news-archive/2023/unified-and-simplified-k-chief-marine-automation-system'],
    ['ABB – ABB Ability System 800xA for marine (IAS)', 'https://new.abb.com/marine/systems-and-solutions/digital/abb-ability-system-800xa-integrated-automation-system'],
    ['Wärtsilä – Integrated automation system (NACOS Platinum)', 'https://wartsila.com/docs/default-source/Service-catalogue-files/Electrical-Automation-Services/integrated-automation-syatem.pdf?sfvrsn=0'],
    ['Siemens – Efficient automation (SIMATIC in shipbuilding)', 'https://assets.new.siemens.com/siemens/assets/api/uuid:c25dfb733b83b80a7d772d773502fd4d5f27ed7a/efficient-automation.pdf'],
    ['IMO – Resolution A.1021(26) Code on Alerts and Indicators, 2009', 'https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/AssemblyDocuments/A.1021(26).pdf'],
    ['ABS – Alarm management publication', 'https://ww2.eagle.org/content/dam/eagle/publications/alarm-management-pub1.pdf'],
    ['OPC Foundation – OPC UA Part 9: Alarms and Conditions (ISA-18.2 / IEC 62682 states)', 'https://reference.opcfoundation.org/Core/Part9/4.8'],
    ['IEC 61131-3 – Programmable controllers: programming languages (Wikipedia summary)', 'https://en.wikipedia.org/wiki/IEC_61131-3'],
    ['Schneider Electric – Cyclic and periodic execution, watchdog (Unity Pro FAQ)', 'https://www.se.com/ca/en/faqs/FA276001/'],
    ['AutomationDirect – PLC scan fundamentals', 'https://library.automationdirect.com/plc-scan-fundamentals/'],
    ['Beckhoff – NAMUR NE 43 basic information', 'https://infosys.beckhoff.com/content/1033/el31xx/4009211275.html'],
    ['Instrumentation Tools – Transmitter 4–20 mA current alarms', 'https://instrumentationtools.com/transmitters-4-20ma-current-alarms']];
  const S = [
    ['overview', '🖥️', 'IAS overview', () =>
      `<p>The <b>integrated automation system (IAS)</b> – also called the alarm and monitoring system (AMS) – collects the signals from the machinery, raises alarms, shows mimics and trends, and runs control functions. Small ships may have a simple alarm system and separate PLCs for each machine; large ships and offshore units have one integrated system with redundant controllers and networks.</p>` + F1() +
      TB(['Typical IAS functions', 'Examples'], [
        ['Alarm & monitoring', 'Machinery alarms, extension alarms, engineer watch call'],
        ['Auxiliary control', 'Pumps, valves, fans, standby start'],
        ['Power management', 'Often its own system linked through a gateway'],
        ['Tanks, ballast & cargo', 'Tank gauging, remote valves'],
        ['HVAC & fire', 'Ventilation control, fire detection interface']]) +
      H('Examples of marine IAS / PLC families') +
      TB(['Maker', 'System', 'Notes (maker’s own description)'], [
        ['Kongsberg', 'K-Chief (600 / 700, new K-Chief from 2023)', 'Configurable from 16 to 20 000 channels'],
        ['ABB', 'ABB Ability System 800xA', 'IAS and PMS on the same platform'],
        ['Wärtsilä', 'NACOS Platinum', 'From standalone alarm system to integrated architecture'],
        ['Siemens', 'SIMATIC S7', 'Standard PLCs with shipbuilding approvals, used in many machinery packages']]) +
      `<p>Maker pages: ${X(SRC[0][1], 'Kongsberg K-Chief 600')}, ${X(SRC[2][1], 'ABB 800xA marine')}, ${X(SRC[3][1], 'Wärtsilä IAS')}, ${X(SRC[4][1], 'Siemens SIMATIC')}.</p>` + NOTE
    ],
    ['plc', '⚙️', 'PLC basics', () =>
      F2() +
      L([
        '<b>Image tables:</b> the program works on copies of the inputs and outputs, so a very short pulse can be missed, and an output changes only once per scan.',
        '<b>Watchdog:</b> if the scan time exceeds the watchdog limit the controller declares a fault and stops; outputs go to their configured fail-safe state. Check the scan time in the diagnostics after program changes.',
        '<b>Redundancy:</b> many marine controllers run as a pair – one active, one on hot standby. A changeover should be bumpless; check both are healthy, not just the active one.',
        '<b>Languages (IEC 61131-3):</b> ladder diagram (LD), function block diagram (FBD), structured text (ST) and sequential function chart (SFC); instruction list (IL) was deprecated in the third edition.',
        '<b>Program backups:</b> keep a current, labelled copy of every controller program and configuration, and a record of any change (who, what, why).']) +
      TB(['Channel type', 'Signal', 'Typical field device'], [
        ['DI – digital input', '24 V DC on / off (or volt-free contact)', 'Level switch, pressure switch, breaker status, push button'],
        ['DO – digital output', '24 V DC or relay contact', 'Solenoid valve, contactor coil, lamp, horn'],
        ['AI – analogue input', '4–20 mA, 0–10 V, RTD (Pt100), thermocouple', 'Pressure, level, temperature transmitters'],
        ['AO – analogue output', '4–20 mA or 0–10 V', 'Control valve positioner, VFD speed reference']]) +
      `<p>Calculations for loops and sensors: ${A('signals.html', 'Signals & Loops')}, ${A('tempsensors.html', 'Temperature Sensors')}, ${A('calibration.html', 'Calibration & Loop Check')}; networks: ${A('indcomms.html', 'Industrial Communications')}.</p>` + NOTE
    ],
    ['alarms', '🚨', 'Reading alarms', () =>
      H('Alert priorities (IMO Code on Alerts and Indicators, A.1021(26))') +
      TB(['Priority', 'Meaning'], [
        ['Emergency alarm', 'Immediate danger to life or to the ship and its machinery – act at once'],
        ['Alarm', 'High priority – needs immediate attention and action'],
        ['Warning', 'Not immediately dangerous but needs attention'],
        ['Caution', 'Awareness of a condition – lowest priority']]) + F4() +
      H('From an alarm to the fault – step by step') + L([
        'Read the full alarm text, the <b>tag</b> (for example a sensor or channel number), the time and the value.',
        'Look in the <b>event log</b> for what happened just before – a first-out or a group of alarms usually has one root cause.',
        'Check the value against the trend: a sudden jump or a value stuck at the end of the range points to the signal, a slow change to the process.',
        'Use the I/O list to find the <b>field station, card, channel and terminals</b> for that tag.',
        'Check the channel status (LED, diagnostics) and measure at the terminals before going to the field device.',
        'After the repair, confirm the value is sensible, the alarm clears and nothing is left shelved or out of service.']) +
      L([
        '<b>Alarm list vs event log:</b> the list shows what is active now; the log keeps every change with time stamps – use it for root cause.',
        '<b>Alarm floods:</b> after a blackout or a trip, many alarms come at once. Find the first one, not the loudest.',
        '<b>Shelved and out-of-service alarms</b> must be authorised, logged and reviewed each watch.']) + NOTE
    ],
    ['io', '🔌', 'I/O faults & diagnosis', () =>
      F3() +
      TB(['What you see', 'Likely cause', 'Check'], [
        ['AI reads 0 mA / ≤ 3.6 mA, “wire break”', 'Open circuit, blown fuse, no loop supply, transmitter failed', 'Loop voltage at the card, continuity, fuse; mA with a clamp meter'],
        ['AI reads ≥ 21 mA', 'Short circuit in the loop, transmitter in upscale failure', 'Cable insulation, transmitter diagnostics'],
        ['AI stuck at one value', 'Transmitter frozen, card channel failed, wrong channel configuration', 'Change the process slightly, simulate with a loop calibrator'],
        ['AI noisy or jumping', 'Screen earthed at both ends, cable next to power cables, loose terminal, moisture', 'Screen earth (one end), routing, terminals'],
        ['DI flickers', 'Loose terminal, worn switch, induced voltage on a long cable', 'Terminal tightness, contact condition, measure the input voltage'],
        ['Many channels or a whole card fail', 'Card or I/O bus fault, card power supply, earth fault on the 24 V system', 'Card LEDs and diagnostics, 24 V supply and earth-fault monitor'],
        ['Earth-fault alarm on 24 V DC', 'Damaged cable or wet field device on one signal loop', `Isolate loops one at a time – see the ${A('troubleshoot.html', 'Troubleshooting Assistant')}`]]) +
      L([
        '<b>Line monitoring on DI:</b> NAMUR sensors and line-monitored contacts (with end-of-line resistors) let the card tell a broken wire or short from a normal open or closed contact.',
        '<b>Loop check:</b> inject 4, 12 and 20 mA with a loop calibrator and confirm the value on the screen matches the range in the I/O list.',
        '<b>Replace like for like:</b> I/O cards often need the same type, firmware and settings; some can be changed live, others need the controller stopped – check the manual.']) +
      `<div class="verdict warn"><span>⚠️</span><span><b>Forcing signals – short note:</b> forcing an input or output bypasses the real signal and can hide a trip or start machinery. Do it only when the vessel’s procedures allow it, with authorisation, a tag on the screen and in the field, a log entry, and remove every force before handing back.</span></div>` + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'The <b>IAS architecture</b>: controllers, field stations, networks A and B, workstations, and how redundancy and changeover work.',
        'Where the <b>I/O list</b> and drawings are, and how to go from an alarm tag to the field station, card, channel and terminals.',
        'The alert priorities, and how to use the <b>event log</b> to find the first alarm after a trip or blackout.',
        'The channel types (DI, DO, AI, AO) and signals, the NAMUR NE 43 failure currents, and how to loop-check a channel with a loop calibrator.',
        'Where the <b>program and configuration backups</b> are, how current they are, and how changes are recorded (who, what, why).',
        'The ship’s rules for shelving, out-of-service alarms and <b>forcing</b> – and to remove every force before handing back.',
        'How to replace an I/O card: same type, firmware and settings, and whether it can be changed live.',
        'The 24 V supplies, UPS and earth-fault monitor that feed the system.',
        'Cyber-security rules on the IAS: USB use, passwords and backups.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & faults', () =>
      TB(['Interval (typical)', 'Task'], [
        ['Daily', 'Alarm list, shelved / out-of-service list, controller and network status, UPS status'],
        ['Monthly', 'Test changeover of redundant controllers and networks if the maker allows; extension alarm and watch-call test'],
        ['Yearly / per maker', 'Program and configuration backup check, clean cabinet filters and fans, check terminals and earth, UPS battery test']]) +
      TB(['Symptom', 'Likely causes', 'Checks'], [
        ['One workstation frozen or no data', 'Workstation fault, network cable, switch port', 'Other workstations, network status page, switch LEDs'],
        ['“Network A failure” alarm', 'Cable, switch, power to the switch', 'Follow network A from the alarm to the switch; system still runs on B'],
        ['Controller changed over to standby', 'Hardware fault, power dip, watchdog', 'Controller diagnostics and event log before resetting'],
        ['All alarms from one field station', 'Station power supply, I/O bus, controller stopped', '24 V supplies, controller status LEDs'],
        ['Wrong time stamps', 'Time synchronisation lost', 'Time source (GNSS / NTP) and sync status']]) +
      `<p>See also ${A('cyber.html', 'Cyber & OT Security')} – USB use, passwords and backups on the IAS are cyber-security items too.</p>` + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>Public sources used to check the facts in this guide. Links open the publisher’s or maker’s own page in a new tab; pages can move or change.</p>' +
      `<ol class="srcs">${SRC.map(([t, u]) => `<li>${X(u, t)}</li>`).join('')}</ol>`
    ]
  ];
  ETO.page({
    title: 'IAS, PLC & Alarms (Guide)', icon: '🖥️', accent: '#0369a1',
    subtitle: 'Integrated automation systems and PLCs for ETOs: architecture, scan cycle, I/O types, reading alarms, alarm states, 4–20 mA and I/O fault diagnosis.',
    refs: ['IMO A.1021(26)', 'IEC 61131-3', 'ISA-18.2 / IEC 62682', 'NAMUR NE 43', 'Class rules'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
