(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const NOTE = '<p>General, maker-independent guidance with typical values only. The maker’s manuals, class rules, the vessel’s FMEA / operating documents and the safety management system always govern.</p>';
  const NF1 = () => { const D = ETO.D;
return ETO.fig({ id: 'sgn', title: 'Shaft generator – fixed-ratio and converter-fed arrangements, PTO and PTI power flow (typical, simplified)', w: 880, h: 380, minw: 700,
  svg: D.bush(110, 830, 60, 'msb', 'bus', 'Main switchboard 440 V 60 Hz') +
    D.dot(180, 60) + D.dot(720, 60) + D.brk(180, 60, 150, 'fd', 'fd', 'ld') + D.box(130, 150, 100, 40, 'Ship loads', '', 'ld', 'ld') +
    D.brk(720, 60, 151, 'dgb', 'DGB', 'dg') + D.gen(720, 170, 'Diesel generator', 'dg', 'dg') +
    `<line x1="160" y1="298" x2="770" y2="298" stroke="var(--ink-2)" stroke-width="6" stroke-linecap="round"/>` + D.t(560, 290, 'shaft line', 'bs') +
    D.box(30, 270, 130, 56, 'Main engine', '', 'me', 'me') +
    D.box(300, 272, 84, 52, 'PTO gear', '', 'pg', 'sg') +
    `<line x1="342" y1="234" x2="342" y2="272" stroke="var(--ink-2)" stroke-width="5"/>` + D.gen(342, 215, '', 'sg', 'sg') + D.t(318, 220, 'SG', 'lb', 'end') +
    D.hs('pr', `<path d="M790 298c10-30 22-34 22-14 0 8-10 12-22 14zM790 298c10 30 22 34 22 14 0-8-10-12-22-14z" fill="var(--ink-2)"/><circle cx="788" cy="298" r="5" fill="var(--ink-2)"/>`) + D.t(800, 350, 'propeller', 'bs') +
    `<g data-v="a">` + D.dot(342, 60) + D.brk(342, 60, 196, 'sgb', 'SGB', 'sg') + D.t(356, 118, 'SG breaker', 'lb', 'start') + `</g>` +
    `<g data-v="b c">` + D.w('342,196 342,166 400,166', 'sg') + D.box(400, 138, 170, 56, 'Frequency converter', 'rectifier · DC link · inverter', 'cv', 'sg') + D.w('570,166 600,166', 'sg') + D.dot(600, 60) + D.brk(600, 60, 166, 'cvb', 'CVB', 'sg') + D.dot(342, 196) + `</g>` +
    `<g data-v="a b">` + D.pa('185,318 285,318') + D.t(235, 338, 'engine torque', 'bs') + `</g>` + `<g data-v="a">` + D.pa('430,118 430,84') + D.t(442, 104, 'PTO: shaft → grid', 'lb', 'start') + `</g>` +
    `<g data-v="b">` + D.pa('430,214 530,214') + D.t(480, 234, 'PTO: shaft → grid', 'lb') + `</g>` +
    `<g data-v="c">` + D.pa('530,214 430,214') + D.t(480, 234, 'PTI: grid → shaft', 'lb') + D.pa('400,318 500,318') + D.t(450, 338, 'motor torque to propeller', 'bs') + `</g>` +
    `<g data-v="a">` + D.t(440, 366, 'Fixed ratio: frequency follows engine speed – the main engine must run at constant speed (CPP)', 'bs') + `</g>` +
    `<g data-v="b">` + D.t(440, 366, 'Converter: constant 60 Hz from a varying engine speed – the engine and propeller speed can vary', 'bs') + `</g>` +
    `<g data-v="c">` + D.t(440, 366, 'PTI / PTH: the same machine runs as a motor fed from the diesel generators through the converter', 'bs') + `</g>`,
  steps: [
    { t: 'Fixed-ratio shaft generator (PTO)', d: 'The generator is geared to the engine at a fixed ratio and connected straight to the switchboard. Its frequency follows the engine speed, so the main engine has to run at constant speed – normally with a controllable-pitch propeller.', show: ['a'], live: ['sg', 'bus', 'ld'] },
    { t: 'Converter-fed shaft generator (PTO)', d: 'A frequency converter turns the varying generator frequency into constant voltage and frequency for the switchboard. The engine and propeller speed can now vary over a wide range.', show: ['b'], live: ['sg', 'bus', 'ld'] },
    { t: 'PTI / PTH – the machine as a motor', d: 'With a converter the same machine can run as a motor fed from the diesel generators: PTI boosts the main engine, PTH (take-home) drives the propeller if the main engine is unavailable.', show: ['c'], live: ['dg', 'bus', 'sg', 'ld'] }],
  keys: {
    msb: ['Main switchboard', 'The ship’s main 440 V 60 Hz bus (voltage and frequency vary by ship). The shaft generator feeds it alone or together with the diesel generators, as the system allows.'],
    fd: ['Feeder breaker', 'Outgoing feeder from the main switchboard to the ship loads.'],
    dgb: ['DG breaker', 'Connects the diesel generator to the main switchboard.'],
    ld: ['Ship loads', 'Hotel and machinery loads fed from the main switchboard.'],
    dg: ['Diesel generator', 'Auxiliary generating set. In PTO mode it can stand by or be stopped; in PTI / PTH mode it supplies the power for the shaft machine.'],
    me: ['Main engine', 'Drives the propeller and, through the PTO gear or directly on the shaft line, the shaft generator.'],
    pg: ['PTO gear', 'Step-up gear between the shaft line (or the main gearbox) and the generator. On low-speed engines the generator can also sit directly on the shaft line.'],
    sg: ['Shaft generator', 'Synchronous or permanent-magnet machine driven by the main engine. With a converter it can also run as a motor (PTI / PTH).'],
    sgb: ['SG breaker', 'Connects the fixed-ratio shaft generator to the switchboard.'],
    cv: ['Frequency converter', 'Rectifier, DC link and inverter. Gives constant voltage and frequency from a varying engine speed and, in modern systems, also supplies reactive power and short-circuit current.'],
    cvb: ['Converter breaker', 'Connects the converter output to the switchboard.'],
    pr: ['Propeller', 'Fixed-pitch (FPP) or controllable-pitch (CPP). A fixed-ratio shaft generator needs constant engine speed, which a CPP allows.'] } }); };
  const SRC = [
    ['Wärtsilä Encyclopedia – Shaft alternator', 'https://www.wartsila.com/encyclopedia/term/shaft-alternator'],
    ['Wärtsilä – Shaft generators (product page)', 'https://www.wartsila.com/marine/products/ship-electrification-solutions/shaft-generator'],
    ['ABB – Variable speed shaft generator (PTO/PTI)', 'https://new.abb.com/marine/systems-and-solutions/electric-solutions/variable-speed-shaft-generator'],
    ['ABB – Variable speed shaft generator systems (news)', 'https://new.abb.com/news/detail/107867/variable-speed-shaft-generator-systems-a-versatile-and-cost-efficient-way-to-save-energy-and-reduce-emissions'],
    ['ABB – Shaft generator with ACS880', 'https://new.abb.com/drives/low-voltage-ac/industrial-drives/acs880-multidrives/acs880lc-multidrive-modules-demo-pages/acs880lc-shaft-generator'],
    ['ABB – Geared shaft generators', 'https://www.abb.com/global/en/areas/motion/motors-generators/generators/generators-for-marine/geared-shaft-generators'],
    ['ABB – In-line shaft generators', 'https://www.abb.com/global/en/areas/motion/motors-generators/generators/generators-for-marine/in-line-shaft-generators'],
    ['MAN B&W – Shaft generators for MC and ME engines (PTO types and efficiencies, copy on Scribd)', 'https://www.scribd.com/document/392004947/shaft-generators-pdf'],
    ['IEEJ Trans. IA 118(10) – shaft generator system with synchronous condenser (J-STAGE)', 'https://www.jstage.jst.go.jp/article/ieejias1987/118/10/118_10_1209/_article/-char/en'],
    ['IEC 60092-201 / -202 – Electrical installations in ships: system design (general / protection)', ''],
    ['SOLAS Chapter II-1 Reg. 41 – Main source of electrical power and lighting systems', '']];
  const S = [
    ['overview', '⚙️', 'Shaft generator overview', () =>
      `<p>A <b>shaft generator</b> (shaft alternator) is a generator driven by the main engine that supplies power to the ship’s main switchboard. At sea it lets the main engine – usually the most efficient engine on board – carry the electrical load instead of the auxiliary diesel generators, which saves fuel, emissions and generator running hours. The generator side (AVR, synchronising, protection) works as in the ${A('dieselgen.html', 'Diesel Generators')} guide; this guide covers what is different.</p>` +
      TB(['Arrangement', 'How it is driven', 'Notes'], [
        ['In-line (shaft-line)', 'Rotor on the propeller shaft between a low-speed engine and the propeller', 'Low speed, large diameter; on low-speed engines the poles can sit on an enlarged section of the shaft'],
        ['Geared (PTO gear)', 'From the main reduction gear, a tunnel gear or the engine front end through a step-up gear', 'Smaller, faster generator; the gear must be rated for it'],
        ['Fixed ratio (e.g. MAN PTO/GCR)', 'Constant gear ratio, no frequency control', 'Frequency follows engine speed – constant-speed operation needed'],
        ['Mechanical constant frequency (e.g. PTO/RCF)', 'Speed-controlled planetary gear keeps the generator speed constant', 'Constant frequency at varying engine speed, without a converter'],
        ['Converter-fed (e.g. PTO/CFE)', 'Generator at variable speed, frequency converter to the switchboard', 'Constant voltage and frequency over a wide engine speed range; can also run as a motor']]) +
      '<p>For comparison, MAN B&W documentation gives total efficiencies of about 92 % for PTO/GCR, 88–91 % for PTO/RCF and 81–85 % for PTO/CFE (approximate, from older MAN B&W material – check the current engine selection guide).</p>' + NF1() + NOTE
    ],
    ['speed', '🎚️', 'Frequency & engine speed', () =>
      L([
        '<b>The basic problem:</b> a generator’s frequency is set by its speed. The main engine speed changes with the propeller load, but the switchboard needs a steady frequency.',
        '<b>Fixed-ratio SG:</b> the engine must run at constant speed – normally with a controllable-pitch propeller, where thrust is changed by pitch instead of rpm. If the engine slows (manoeuvring, heavy weather, an engine slowdown), the frequency falls with it.',
        '<b>Combinator mode:</b> with a CPP the speed and pitch can be changed together for the best propeller efficiency – this needs a shaft generator that tolerates speed changes (mechanical constant-frequency gear or a converter).',
        '<b>Converter-fed SG:</b> the converter gives constant voltage and frequency from a varying engine speed. Wärtsilä quotes a shaft-generator speed range of, for example, 60–100 % of main engine speed at constant output.',
        '<b>ETO points:</b> know the lowest engine speed at which the SG can stay on line, what the PMS does when the engine goes below it (start and connect a diesel generator, transfer the load, open the SG breaker) and whether manoeuvring requires the diesel generators on line.']) + NOTE
    ],
    ['conv', '🔌', 'Converter systems', () =>
      L([
        '<b>Older thyristor systems:</b> the generator output was rectified to DC and inverted back to constant frequency by a thyristor inverter commutated by the ship’s network. A <b>synchronous condenser</b> (a synchronous machine running without a prime mover) was needed to provide the commutation voltage, the reactive power for the loads and the short-circuit current for the protection.',
        '<b>Modern PWM converters:</b> the converter itself provides reactive power and short-circuit current, so no separate synchronous compensator is needed. ABB states its shaft-generator drive adjusts voltage and frequency when running with other generators and can compensate reactive power and load unbalance.',
        '<b>Short-circuit current:</b> a converter can only give a limited, controlled fault current. The protection settings and discrimination of the switchboard must be checked for the operating modes where the converter is the only source.',
        '<b>Parallel operation:</b> whether the SG may run in parallel with the diesel generators, and for how long, depends on the system – check the maker’s description and the PMS logic.',
        '<b>Converter care:</b> cooling (water or air), DC-link capacitors, filters and the converter alarm list are part of the daily checks.']) + NOTE
    ],
    ['modes', '🔁', 'PTO, PTI & PTH modes', () =>
      TB(['Mode', 'What it does', 'ETO points'], [
        ['PTO – power take-off', 'Generator mode: the main engine makes electrical power for the ship', 'Load transfer to and from the diesel generators; engine-speed limits'],
        ['PTI – power take-in', 'Motor mode: the machine adds power to the propeller shaft (booster)', 'Diesel generators carry the motor load; the gearbox and shaft line must be rated for the combined power'],
        ['PTH – power take-home', 'Motor mode as alternative propulsion when the main engine is unavailable', 'Clutch arrangements, limited speed, enough diesel-generator capacity; part of the vessel’s redundancy documents']]) +
      '<p>PTI and PTH need a converter-fed machine. A fixed-ratio shaft generator connected straight to the switchboard must not motor – its reverse-power protection trips it if the engine stops driving it.</p>' + NOTE
    ],
    ['ops', '🧭', 'Operation & protection', () =>
      H('Taking the shaft generator on line (typical)') + L([
        'Main engine at the required speed (fixed-ratio) or within the allowed speed range (converter).',
        'Start and synchronise the SG (or the converter output) to the bus, close the breaker, then transfer the load from the diesel generators and stop them as the PMS allows.',
        'Keep at least the standby diesel generator ready to start automatically, as required by the vessel’s operating documents.']) +
      H('Typical protection and alarms') + L([
        'Under / over frequency and under / over voltage – a falling engine speed trips a fixed-ratio SG.',
        'Reverse power (fixed-ratio SG), overcurrent and short circuit, differential protection on larger machines.',
        'Converter faults: DC-link over / under voltage, over temperature, cooling failure, earth fault, communication loss.',
        'Gear and bearing temperatures, lube oil pressure, clutch position where fitted.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'Which arrangement is fitted – fixed ratio, mechanical constant frequency or converter-fed – and whether it can also run as a motor (PTI / PTH).',
        'The engine-speed range in which the SG can stay on line, and what the <b>PMS</b> does when the engine slows below it.',
        'How to take the SG on line and transfer the load, and whether it may run <b>in parallel</b> with the diesel generators, and for how long.',
        'When the diesel generators must be on line (for example manoeuvring) and that the standby generator stays ready to start automatically.',
        'The protection and what each trip means: under-frequency, reverse power, converter faults.',
        'Converter care: cooling, filters, the alarm list – and save the fault log before any reset.',
        'That a converter gives only a limited fault current – the protection must still discriminate when it is the only source.',
        'For PTH: the clutch arrangement, speed limits and the vessel’s redundancy documents.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & faults', () =>
      TB(['Interval (typical)', 'Task'], [
        ['Daily', 'Alarm list, load and power factor, bearing and winding temperatures, converter cooling, gear oil'],
        ['Monthly', 'Load transfer test SG ↔ diesel generators; check the automatic start of the standby generator'],
        ['Annually / per maker', 'Insulation resistance and polarisation index, protection relay tests, converter inspection and cleaning, gear and coupling inspection']]) +
      TB(['Symptom', 'Likely causes', 'Checks'], [
        ['SG trips when the engine slows', 'Under-frequency (fixed-ratio) or engine below the converter’s speed range', 'Engine speed at the trip; PMS load-transfer logic; diesel generator ready'],
        ['Converter trips under load', 'Over temperature, cooling failure, DC-link fault, load step', 'Converter alarm log, cooling water / air, filters, load at trip'],
        ['Breaker will not close', 'Synchronising not complete, interlock (e.g. not allowed in parallel), protection trip not reset', 'Synchroscope / PMS status, interlocks, relay flags'],
        ['Hunting or load swings in parallel', 'Load-sharing or converter control settings, engine speed fluctuation', 'Load sharing, governor and converter settings, engine load'],
        ['Noise or vibration', 'Gear or bearing wear, coupling misalignment', 'Trend vibration and temperatures; inspect at the next opportunity']]) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>Public sources used to check the facts in this guide. Links open the maker’s or publisher’s own page in a new tab; pages can move or change. Your vessel’s maker manuals, class rules and FMEA always come first.</p>' +
      `<ol class="srcs">${SRC.map(([t, u]) => u ? `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}&nbsp;↗</a></li>` : `<li>${esc(t)}</li>`).join('')}</ol>`
    ]
  ];
  ETO.page({
    title: 'Shaft Generators (Guide)', icon: '⚙️', accent: '#be123c',
    subtitle: 'Main-engine-driven generators: arrangements, frequency and engine speed, converter systems, PTO / PTI / PTH modes, operation, protection, maintenance and faults.',
    refs: ['SOLAS II-1 Reg. 41', 'IEC 60092-201 / 60092-202', 'Maker manuals', 'Class rules'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
