(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const NOTE = '<p>General guidance for ETOs. Start interlocks, set points and pump arrangements are engine- and ship-specific – the engine maker’s manuals, class rules and the safety management system always govern.</p>';
  const GP = '<p class="muted"><b>General practice:</b> the points in this list are common practice, not taken from one rule or maker’s manual – your system’s manuals govern.</p>';
  const RED = '#dc2626', GRN = '#16a34a', AIR = '#0ea5e9';
  const box = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="color-mix(in srgb,${c} 12%,var(--card))" stroke="${c}"/>`;
  const st = (y, t, sub, c) => box(40, y, 720, 50, c) + ETO.D.t(400, y + 20, t, 'lb') + ETO.D.t(400, y + 39, sub, 'bs');
  const ar = (pts, c = 'var(--ink-2)', dash = '') => `<polyline points="${pts}" fill="none" stroke="${c}" stroke-width="2.4" ${dash ? 'stroke-dasharray="6 4"' : ''} marker-end="url(#ah)"/>`;
  const ln = (pts, c = 'var(--ink-2)') => `<polyline points="${pts}" fill="none" stroke="${c}" stroke-width="2.4"/>`;

  // ---------- Figure 1: starting air system layout ----------
  const F1 = () => { const D = ETO.D;
    const cyl = [0, 1, 2, 3].map(i => { const x = 560 + i * 56; return `<rect x="${x}" y="230" width="44" height="70" rx="4" fill="color-mix(in srgb,var(--accent) 8%,var(--card))" stroke="var(--ink-2)" stroke-width="1.6"/>` +
      ln(`${x + 22},196 ${x + 22},212`, AIR) + D.dot(x + 22, 196) + `<rect x="${x + 14}" y="212" width="16" height="16" rx="2" fill="${AIR}" stroke="var(--ink-2)"/>` + D.t(x + 22, 290, String(i + 1), 'bs'); }).join('');
    const s = D.box(20, 40, 120, 46, 'Compressor 1', 'electric motor', 'cp') + D.box(20, 120, 120, 46, 'Compressor 2', 'electric motor', 'cp') +
      ln('140,63 165,63 165,143 140,143', AIR) + D.dot(165, 103) + ln('165,103 182,103', AIR) +
      D.box(198, 30, 110, 50, 'Air receiver 1', '', 'rc') + D.box(198, 126, 110, 50, 'Air receiver 2', '', 'rc') +
      ar('182,103 182,55 196,55', AIR) + ar('182,103 182,151 196,151', AIR) + D.dot(182, 103) +
      ln('308,55 330,55 330,151 308,151', AIR) + D.dot(330, 103) + ar('330,103 368,103', AIR) +
      D.hs('ps', `<circle cx="350" cy="80" r="11" fill="#facc15" stroke="var(--ink-2)" stroke-width="1.4"/><text x="350" y="84" text-anchor="middle" style="font-size:10px;font-weight:700;fill:#1f2937">P</text><line x1="350" y1="91" x2="350" y2="103" stroke="var(--ink-2)" stroke-width="1.6"/>`) + D.dot(350, 103) +
      D.box(370, 80, 150, 46, 'Main starting valve', 'shut-off', 'mv') + ln('520,103 540,103 540,196', AIR) +
      `<polyline points="540,196 750,196" fill="none" stroke="${AIR}" stroke-width="2.4"/>` + D.dot(540, 196) + D.t(650, 186, 'starting air manifold', 'bs') +
      D.hs('sv', cyl) + D.t(660, 318, 'cylinders · starting valves', 'bs') +
      D.box(370, 230, 140, 50, 'Control system', 'opens valves in order', 'cs') + ar('510,255 556,255', 'var(--ink-2)', 1) +
      ar('445,230 445,128', 'var(--ink-2)', 1) + D.t(452, 182, 'open', 'bs', 'start') +
      `<line x1="20" y1="320" x2="48" y2="320" stroke="${AIR}" stroke-width="2.4"/>` + D.t(54, 324, 'starting air', 'bs', 'start') +
      `<line x1="150" y1="320" x2="178" y2="320" stroke="var(--ink-2)" stroke-width="2.4" stroke-dasharray="6 4"/>` + D.t(184, 324, 'control signal', 'bs', 'start');
    return ETO.fig({ id: 'msa2', title: 'Starting air system – compressors to cylinder starting valves (typical)', w: 800, h: 336, minw: 640, svg: s,
      keys: {
        cp: ['Air compressors', 'Electric-motor driven; started and stopped automatically by receiver pressure. Discharge pipes lead directly to the receivers (Canada Marine Machinery Regs Sch. XI item 3).'],
        rc: ['Starting air receivers', 'Store air for starting – working pressure 30 bar on Everllence two-stroke engines, two receivers sized for 12 starts (reversible engine) or 6 (non-reversible) (Everllence project guide 13.02). Class rules set the minimum number of starts – check your class rules.'],
        ps: ['Starting air pressure', 'IACS UR M35: “Starting air pressure before main shut-off valve” – remote indication and low alarm. The low alarm must still leave enough air for further starts (UK reg. 72(2)(j)).'],
        mv: ['Main starting valve', 'Shut-off valve between receivers and the engine’s starting air manifold; opened only during a start.'],
        sv: ['Cylinder starting valves', 'Admit air to each cylinder in firing order. ME-C engines: one solenoid valve per cylinder, controlled by the CCUs; the starting valve is opened by control air and closed by a spring (Everllence). MC engines: opened by control air from a starting air distributor (MAN). Protection against backfire / explosion in the starting air pipes is required (Canada Sch. XI item 2).'],
        cs: ['Control system', 'Checks the interlocks, opens the main starting valve and times the cylinder valves. On ME engines a slow-turning programme runs before the start (Everllence).'] } }); };

  // ---------- Figure 2: start interlocks chain (stepper) ----------
  const CH = [
    ['tg', 'Turning gear disengaged', 'Canada Sch. VIII · MAN blocking device'],
    ['lo', 'Lube oil pressure OK', 'Canada Sch. VIII'],
    ['sb', 'Shaft brake released (if fitted)', 'Canada Sch. VIII'],
    ['ai', 'Starting air pressure available', 'UK reg. 72 · IACS UR M35'],
    ['bl', 'Auxiliary blowers running', 'MAN / Everllence'],
    ['cp', 'Start given from the location in control', 'UK reg. 72 / SOLAS II-1'],
    ['sd', 'No shutdown active – manual reset done', 'IACS UR M35'],
    ['ok', 'START ALLOWED', 'start air admitted']];
  const F2 = () => { const D = ETO.D;
    const s = CH.map(([k, t, src], i) => { const y = 20 + i * 52, last = i === CH.length - 1;
      return `<rect class="blk ${last ? '' : 'neu'}" data-p="${k}" x="${last ? 90 : 40}" y="${y}" width="${last ? 300 : 400}" height="40" rx="9"/>` + D.t(240, y + 18, t, 'bl') + D.t(240, y + 33, src, 'bs') +
        (last ? '' : `<polyline class="w" data-p="${k}" points="240,${y + 40} 240,${y + 52}"/>`); }).join('') +
      ar('390,404 438,404') +
      `<g data-v="nok">${box(440, 384, 160, 40, RED) + D.t(520, 408, 'start blocked', 'lb')}</g>` +
      `<g data-v="yes">${box(440, 384, 160, 40, GRN) + D.t(520, 408, 'engine may start', 'lb')}</g>`;
    const steps = CH.map(([k, t], i) => ({ t: i < CH.length - 1 ? t.replace(' (if fitted)', '') : 'Start allowed',
      d: [
        'The turning gear must be out: a blocking device prevents the main engine from starting when the turning gear is engaged (MAN / Everllence). Canadian rules list “turning gear engaged” as a required start interlock.',
        'Low lube oil pressure must block a start – listed in the Canadian Marine Machinery Regulations, Sch. VIII item 5. Bearings need oil before the engine turns.',
        'Where a shaft brake is fitted, it must be released before starting (Canada Sch. VIII item 5).',
        'There must be enough starting air. The low-air alarm is set so further starts are still possible, and automatic start attempts are limited so air is kept for local starts (UK reg. 72(2)(i)–(j)).',
        'On MAN two-stroke engines the auxiliary blowers start consecutively before the engine is started to give enough scavenge air pressure for a safe start (Everllence / MAN).',
        'Control is from only one location at a time, and each location shows which one is in control (UK reg. 72 / SOLAS II-1). A start order from a location that is not in control is not accepted – check the command transfer first (see Main Engine Remote Control).',
        'After an automatic shutdown the engine can be restarted only after normal conditions are restored and a manual reset; automatic restarting is not permissible (IACS UR M35). A shutdown that is still active or not reset blocks the start.',
        'All permissions present: the control system opens the main starting valve and the cylinder starting valves in turn. Each permission is a contact or signal the ETO may have to trace when a start is refused.'][i],
      live: CH.slice(0, i + 1).map(c => c[0]), show: [i === CH.length - 1 ? 'yes' : 'nok'] }));
    return ETO.fig({ id: 'msi', title: 'Start interlocks – typical permissions, all must be present (main engine)', w: 620, h: 444, minw: 520, svg: s, steps,
      keys: {} }); };

  // ---------- Figure 3: aux blower start/stop (stepper chart) ----------
  const F3 = () => { const D = ETO.D;
    const X = t => 80 + t * 6.6, Y = l => 250 - l * 2; // t 0..100, load %
    const curve = [[0, 0], [8, 0], [20, 60], [40, 70], [55, 30], [70, 30], [88, 60], [100, 70]];
    const pts = curve.map(([t, l]) => `${X(t)},${Y(l)}`).join(' ');
    const s = `<line x1="80" y1="250" x2="740" y2="250" stroke="var(--ink-2)" stroke-width="1.6"/><line x1="80" y1="250" x2="80" y2="40" stroke="var(--ink-2)" stroke-width="1.6"/>` +
      [0, 25, 50, 75, 100].map(l => `<line x1="76" y1="${Y(l)}" x2="740" y2="${Y(l)}" stroke="var(--ink-2)" stroke-width=".5" opacity=".3"/>` + D.t(70, Y(l) + 4, l + ' %', 'bs', 'end')).join('') +
      D.t(410, 270, 'time →', 'bs') + D.t(30, 140, 'load', 'bs') +
      `<rect x="80" y="${Y(50)}" width="660" height="${Y(30) - Y(50)}" fill="#f59e0b" opacity=".14"/>` + D.t(736, Y(40) + 4, 'switching band', 'bs', 'end') +
      `<polyline points="${pts}" fill="none" stroke="var(--accent)" stroke-width="3"/>` +
      // blower state bars
      `<rect x="${X(0)}" y="282" width="${X(17) - X(0)}" height="12" fill="${GRN}"/><rect x="${X(53)}" y="282" width="${X(81) - X(53)}" height="12" fill="${GRN}"/>` + D.t(76, 292, 'blowers', 'bs', 'end') +
      `<g data-v="m1"><circle cx="${X(4)}" cy="${Y(0)}" r="8" fill="none" stroke="${RED}" stroke-width="3"/></g>` +
      `<g data-v="m2"><circle cx="${X(17)}" cy="${Y(45)}" r="8" fill="none" stroke="${RED}" stroke-width="3"/></g>` +
      `<g data-v="m3"><circle cx="${X(53)}" cy="${Y(35)}" r="8" fill="none" stroke="${RED}" stroke-width="3"/></g>` +
      `<g data-v="m4"><circle cx="${X(81)}" cy="${Y(48)}" r="8" fill="none" stroke="${RED}" stroke-width="3"/></g>`;
    return ETO.fig({ id: 'mab', title: 'Auxiliary blowers – when they start and stop (MAN example, two-stroke)', w: 800, h: 304, minw: 620, svg: s,
      steps: [
        { t: 'Before start', d: 'The blowers start before the engine is started to give enough scavenge air pressure for a safe start (MAN). On ME engines they start one after another (Everllence).', show: ['m1'] },
        { t: 'Load rises', d: 'As load rises the turbocharger supplies enough air and the blowers stop – in the MAN S26MC example above about 40–50 % load.', show: ['m2'] },
        { t: 'Load falls', d: 'When load is reduced to about 30–40 % the blowers start automatically again (MAN S26MC project guide). Newer guides describe start and stop at preset scavenge air pressure limits – the shaded band is only an example.', show: ['m3'] },
        { t: 'Load rises again', d: 'They keep running until the load again exceeds about 40–50 %. The gap between the start and stop points (hysteresis) stops the blowers hunting on and off. If one blower is out of service the other compensates automatically through the non-return valves (MAN).', show: ['m4'] }],
      keys: {} }); };

  // ---------- Figure 4: standby pump changeover (stepper) ----------
  // non-return valve on a vertical pipe: dir 1 = flow down, -1 = flow up
  const nrv = (x, y, dir) => `<circle cx="${x}" cy="${y}" r="10" fill="var(--card)" stroke="var(--ink-2)" stroke-width="1.8"/><path d="M${x - 6} ${y - 5 * dir}L${x + 6} ${y - 5 * dir}L${x} ${y + 6 * dir}Z" fill="var(--ink-2)"/>`;
  const F4 = () => { const D = ETO.D;
    const s = D.box(40, 40, 120, 50, 'Pump 1', 'duty', 'p1', 'a') + D.box(40, 160, 120, 50, 'Pump 2', 'standby', 'p2', 'b') +
      `<polyline class="w" data-p="a" points="160,65 220,65 220,115"/>` + `<polyline class="w" data-p="b" points="160,185 220,185 220,115"/>` + D.dot(220, 115) +
      D.hs('nr', nrv(220, 90, 1) + nrv(220, 150, -1)) + D.t(234, 94, 'NRV', 'bs', 'start') + D.t(234, 154, 'NRV', 'bs', 'start') +
      `<polyline class="w" data-p="a b" points="220,115 520,115"/>` + D.box(520, 90, 130, 50, 'Engine', 'lube oil inlet', 'en') +
      D.hs('pt', `<circle cx="360" cy="90" r="12" fill="#facc15" stroke="var(--ink-2)" stroke-width="1.4"/><text x="360" y="94" text-anchor="middle" style="font-size:10px;font-weight:700;fill:#1f2937">P</text><line x1="360" y1="102" x2="360" y2="115" stroke="var(--ink-2)" stroke-width="1.6"/>`) + D.dot(360, 115) +
      ar('360,78 360,50 470,50', 'var(--ink-2)', 1) + D.box(472, 26, 170, 46, 'Pump control / starter', 'auto-start logic', 'pc') +
      ar('557,72 557,88', 'var(--ink-2)', 1) +
      `<polyline points="472,49 440,49 440,24 100,24 100,38" fill="none" stroke="var(--ink-2)" stroke-width="2.2" stroke-dasharray="6 4" marker-end="url(#ah)"/>` +
      `<polyline points="472,60 450,60 450,240 100,240 100,212" fill="none" stroke="var(--ink-2)" stroke-width="2.2" stroke-dasharray="6 4" marker-end="url(#ah)"/>` +
      `<g data-v="x1"><path d="M176 53L200 77M200 53L176 77" stroke="${RED}" stroke-width="4"/></g>` +
      `<g data-v="s1">${st(258, 'Normal: duty pump running, standby selected for auto-start', 'pressure normal', GRN)}</g>` +
      `<g data-v="s2">${st(258, 'Duty pump trips or pressure falls below the start set point', 'e.g. motor overload, pump fault, filter blocked', RED)}</g>` +
      `<g data-v="s3">${st(258, 'Standby pump starts automatically – with an alarm', 'IACS UR M35 35.4.1 · Canada Sch. VIII item 43', GRN)}</g>` +
      `<g data-v="s4">${st(258, 'Pressure restored – find why the duty pump stopped', 'if pressure keeps falling: slowdown, then shutdown on separate sensors', GRN)}</g>`;
    return ETO.fig({ id: 'msp', title: 'Standby pump changeover – lube oil example', w: 800, h: 318, minw: 560, svg: s,
      steps: [
        { t: 'Normal', d: 'Pump 1 runs as duty pump; pump 2 is selected as standby. A pressure sensor on the common line feeds the auto-start logic.', live: ['a'], show: ['s1'] },
        { t: 'Failure', d: 'The duty pump stops (trip, supply fault) or the pressure falls for another reason. The pressure drops at the sensor.', show: ['x1', 's2'] },
        { t: 'Standby starts', d: 'At the set point the standby pump starts automatically and an alarm is given (IACS UR M35 35.4.1). For ships over 150 gt the Canadian rules require standby pumps for main engine essentials to start automatically on failure of the operating pump (Sch. VIII item 43).', live: ['b'], show: ['x1', 's3'] },
        { t: 'Restored', d: 'Pressure is back. Find why the duty pump stopped before resetting. If the pressure keeps falling, the engine’s own safeguards act: slowdown and shutdown on their own sensors (IACS UR M35, groups 1–3).', live: ['b'], show: ['x1', 's4'] }],
      keys: {
        p1: ['Duty pump', 'The running pump. Its starter trips on overload, short circuit or loss of supply.'],
        p2: ['Standby pump', 'Selected for automatic start. Check the selector (auto / manual / off) – a standby left in “manual” will not start.'],
        pt: ['Pressure sensor', 'IACS UR M35 group 2: a separate sensor for automatic start of the standby pump (with alarm).'],
        pc: ['Pump control / starter', 'Duty / standby selection, auto-start on low pressure or duty pump trip, sequential restart after blackout as set by the ship’s design.'],
        nr: ['Non-return valves', 'One on each pump discharge, before the common line. With the standby pump running, the valve after the stopped pump closes, so the oil goes to the engine and cannot flow back through the stopped pump (general practice – your system drawing governs). A valve stuck open shows as low pressure even with the standby pump running.'],
        en: ['Engine', 'Lube oil to main and thrust bearings – one of the services where M35 asks for automatic standby start.'] } }); };

  const S = [
    ['air', '💨', 'Starting air system', () =>
      `<p>Large marine diesels are started with compressed air admitted to the cylinders in firing order. For the ETO the starting system is mostly electrical: compressor motors and their pressure switches, solenoid valves, interlocks, alarms and the control system that sequences the start. Part of the <b>Diesel Engines</b> group – see ${A('dieselbasics.html', 'Diesel Engine Basics')}.</p>` +
      F1() + F2() +
      L([
        'UK reg. 72(2)(i)–(j) (SOLAS-based): the number of automatic and consecutive failed start attempts shall be limited to keep enough air pressure for further attempts under local control; an alarm on the bridge and in the machinery space shall indicate low starting air pressure at a level that still permits starting.',
        'Canadian Marine Machinery Regs Sch. VIII Div. III: means to keep the starting air pressure at the level required to start the engine; limited consecutive automatic attempts; audible low-starting-air alarm.',
        'Canada Sch. XI: protection against backfiring and internal explosion in starting air pipes where necessary; compressor discharge pipes lead directly to the receivers and engine starting pipes are separate from them; means to keep oil out and to drain the system.',
        'Pressures on an Everllence two-stroke engine (project guide 13.01–13.02): starting air <b>30 bar</b> from the compressors to the receivers and the engine inlet; a reduction station gives filtered <b>control air at 7 bar</b> (± 10 %) for the exhaust valve air springs; a reduction valve gives about 7 bar for turbocharger cleaning and the fuel valve testing unit. Smaller and four-stroke engines can use other pressures – see ' + A('aircomp.html', 'Air Compressors') + '.',
        'Capacity: class rules set how many consecutive starts the receivers must give without refilling and how fast the compressors must refill them. Everllence sizes compressors and receivers for 12 starts on a reversible engine and 6 on a non-reversible one (project guide 13.02); refilling within one hour is commonly quoted (Marine Insight; check your class rules).',
        'ME-C engines: one solenoid valve per cylinder, controlled by the CCUs; slow turning before start is a programme in the control system (Everllence). MC engines: a mechanical starting air distributor (MAN). ME-B engines keep the mechanical starting air distributor of the MC-C (Everllence ME-B description).']) + NOTE
    ],
    ['prestart', '✅', 'Before start – pre-start checks', () =>
      '<p>Before a large engine is started, its auxiliaries must already be running and warm. Most of these are electrical systems the ETO looks after. The table lists what the engine maker asks for and what the ETO can check. It is a checklist, not a fixed order – follow the engine maker’s instruction manual and the ship’s SMS.</p>' +
      TB(['Item', 'What the maker asks for', 'ETO check'], [
        ['Jacket cooling water preheated', 'Outlet temperature as high as possible but not above 80 °C; if below 50 °C, raise it to at least 50 °C before start-up. Preheating prevents corrosive attack on the liners at start and uneven thermal expansion and leaks. Load-up after start depends on the water temperature (Everllence 12.01).', 'Preheater (steam, thermal oil or electrical) and its pump or the jacket water pump, temperature control, heater contactor and insulation, temperature reading'],
        ['Fuel oil circulating', 'At standstill the circulating pump keeps heated heavy fuel flowing through the engine – the fuel pumps stay heated and the fuel valves de-aerated. About 7–8 bar at the engine, 10 bar at the circulating pump (Everllence 7.01).', 'Supply and circulating pumps running, duty / standby change-over, heater and viscosity control'],
        ['Lube oil pressure', 'Main bearing lube oil pump running and pressure normal – a start interlock (Canada Sch. VIII).', 'Pump running, pressure transmitter / switch, standby pump auto-start'],
        ['Hydraulic pressure (ME-C)', 'With engine-driven HPS pumps, electric start-up pumps give the start-up pressure (Everllence 8.02).', 'Start-up pump motors and starters, HPS pressure on the MOP'],
        ['Cylinder pre-lubrication', 'The Alpha lubricator can pre-lubricate the cylinders before start (Everllence 9.02).', 'Lubricator supply and control, pre-lubrication done'],
        ['Starting and control air', 'Starting air 30 bar in the receivers; control air 7 bar (Everllence 13.01).', 'Receiver pressure, compressors in auto, low starting air alarm'],
        ['Auxiliary blowers', 'Running before start to give scavenge air pressure (MAN).', 'Blowers in auto, both motors available'],
        ['Turning gear', 'Disengaged – a blocking device prevents starting while it is engaged (Everllence).', 'Interlock switch and indication'],
        ['Slow turning', 'A programme in the engine control system turns the engine slowly on air before the start (Everllence ME-C).', 'Slow turning completes without alarm']]) +
      '<p class="muted">Values from the Everllence G60ME-C10.5 project guide (sections 7.01, 8.02, 9.02, 12.01, 13.01–13.03). Other makers and engine types differ – the engine maker’s instruction manual governs.</p>' + NOTE
    ],
    ['blowers', '🌀', 'Auxiliary blowers', () =>
      F3() +
      L([
        'Why: at low load the turbocharger cannot give enough scavenge air on a two-stroke engine, so electric blowers help – before start and at low load (MAN).',
        'Electrically driven blowers sit in the scavenge air cooler; their suction is after the cooler, and non-return valves between cooler and receiver close automatically when the blowers supply the air (Everllence).',
        'If one blower is out of service the other compensates automatically through the non-return valves, avoiding a load reduction (MAN S26MC project guide).',
        'Motors in the MAN S26MC example: totally enclosed fan-cooled, single speed, insulation at least class B, enclosure at least IP44; control panel and starters can be supplied by MAN.',
        'Start / stop is automatic – by load on older engines, by preset scavenge air pressure limits on newer ones (MAN project guides); the set points are in your engine’s documentation.',
        'ETO checks: starter, overload setting, auto / manual selector, the scavenge air pressure signal, running feedback to the control system and the blower-running interlock for start.']) +
      GP.replace('this list', 'the last point of this list') +
      L(['See also ' + A('motor.html', 'Motors') + ' for starting current, overload settings and starter comparison.']) + NOTE
    ],
    ['aux', '⚙️', 'Engine-side auxiliaries', () =>
      F4() +
      TB(['Service (cross-head engine)', 'IACS UR M35: automatic start of standby pump with alarm'], [
        ['Fuel oil pressure after filter (engine inlet)', 'Yes'],
        ['Lube oil to main and thrust bearing', 'Yes (plus slowdown and shutdown on own sensors)'],
        ['Lube oil to crosshead bearing (where separate)', 'Yes (plus slowdown and shutdown)'],
        ['Lube oil to camshaft (where separate)', 'Yes (plus shutdown)'],
        ['Piston coolant inlet pressure', 'Yes (plus slowdown)'],
        ['Cylinder cooling water inlet pressure', 'Yes (plus slowdown)'],
        ['Sea water pressure', 'Yes']]) +
      '<p class="muted">IACS UR M35 Table 1 (cross-head engines), Türk Loydu copy (TL-R M35).</p>' +
      L([
        'Turning gear: an electric motor with a built-in brake drives the turning wheel; a blocking device prevents starting while it is engaged; engagement is manual by moving the pinion; a starter and manual control box are part of the basic design (Everllence).',
        'ME engines add the hydraulic power supply pumps – electric start-up pumps before start, then engine-driven pumps (see ' + A('meelec.html', 'Electronically Controlled Engines') + ').',
        'Other electrical consumers around the engine: fuel supply and circulating pumps, lube oil and cooling water pumps, the cylinder lubricators, preheating of the cooling water before start, separators and their heaters.',
        'Pump starters: check duty / standby selection, auto-start test with the pressure lowered (test cock), restart after blackout, and the alarm for “standby pump started”.']) +
      GP.replace('this list', 'the last two points of this list') + NOTE
    ],
    ['faults', '🔧', 'Start failures & ETO checks', () =>
      TB(['Symptom', 'Look at first'], [
        ['Start refused, no air admitted', 'Interlock not made: turning gear, lube oil pressure, blowers, control position / transfer, safety system shutdown not reset'],
        ['Engine turns on air but does not fire', 'Fuel: fuel index / limiters, fuel supply pressure, (ME) hydraulic pressure and injection valves'],
        ['Engine turns slowly on air', 'Low starting air pressure, main starting valve, leaking or stuck cylinder starting valve'],
        ['Blowers will not start', 'Supply, starter trip, selector in manual, scavenge pressure signal, control output'],
        ['Standby pump did not take over', 'Selector, pressure sensor / switch and its set point, starter, interlock with the duty pump']]) +
      L([
        'Read the alarm and event list first – the control system usually tells you which permission is missing.',
        'Trace an interlock from the sensor or limit switch to the control system input; check the contact state on the input card or diagnostics page rather than guessing.',
        'Remember the limited number of automatic start attempts – after failed attempts, find the cause before using more air.',
        'Never bridge an interlock to start the engine without the chief engineer’s authorisation and a recorded reason – interlocks protect the engine and people.',
        'After any repair, prove the start from every control position as the procedures require.']) +
      GP +
      H('Related guides') + L([
        A('meremote.html', 'Main Engine Remote Control') + ' – start, reverse and control transfer.',
        A('mesafety.html', 'Engine Safety & Alarm System') + ' – shutdowns that block a restart.',
        A('mesensors.html', 'Engine Sensors & Instrumentation') + ' – pressure switches and transmitters.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () => '<p>Public sources used to check the facts in this guide. Links open the publisher’s own page in a new tab; pages can move or change. The engine maker’s manuals and class rules always come first.</p><ol class="srcs">' +
      [['https://www.everllence.com/applications/projectguides/2stroke/content/printed/G60ME-C10_5.pdf', 'Everllence – G60ME-C10.5 project guide (2026): 7.01 fuel oil circulation, 8.02 HPS, 9.02 cylinder pre-lubrication, 12.01 jacket water preheating, 13.01–13.03 starting and control air (30 bar / 7 bar)'],
        ['https://man-es.com/applications/projectguides/2stroke/content/199012084.pdf', 'Everllence – ME-B Mark 9 Engine description (project guide 1.06): mechanical starting air distributor, reversing'],
        ['https://www.legislation.gov.uk/uksi/1998/2514/regulation/72', 'UK Merchant Shipping (Passenger Ship Construction) Regulations 1998, reg. 72 – limited start attempts, low starting air alarm'],
        ['https://laws-lois.justice.gc.ca/eng/regulations/SOR-90-264/FullText.html', 'Canada Marine Machinery Regulations (SOR/90-264) – Sch. VIII (interlocks, standby pumps, starting air) and Sch. XI (compressed air)'],
        ['https://turkloydu.org/pdf-files/turk-loydu-kurallari/Requirements/TL-R-M-JAN%202023.pdf', 'Türk Loydu Requirements M (Jan 2023) – TL-R M35, numbered as IACS UR M35 (standby pump auto-start, starting air pressure alarm)'],
        ['https://www.everllence.com/applications/projectguides/2stroke/content/199229680.pdf', 'Everllence – General engine description (turning gear blocking device, auxiliary blowers, starting air valves)'],
        ['https://engine-project-guide.blogspot.com/2007/10/man-b-diesel-engine-s26mc-mk-6-two.html', 'MAN B&W S26MC Mk 6 project guide text (blog copy) – auxiliary blowers start at about 30–40 % load, stop above about 40–50 %'],
        ['https://www.marineinsight.com/marine-air-compressor-maintenance-things-you-must-know-about/', 'Marine Insight – Marine air compressors (receiver capacity: 12 / 6 starts, refill in one hour)']]
        .map(([u, t]) => `<li><a href="${u}" target="_blank" rel="noopener">${esc(t)} ↗</a></li>`).join('') +
      '</ol>'
    ]
  ];
  ETO.page({
    title: 'Engine Starting & Auxiliaries (Guide)', icon: '💨', accent: '#92400e',
    subtitle: 'Starting air system, start interlocks, auxiliary blowers, standby pump changeover and the engine-side auxiliaries – with start-failure checks for ETOs.',
    refs: ['UK reg. 72 · Canada SOR/90-264', 'IACS UR M35', 'MAN / Everllence project guides'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
