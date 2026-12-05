(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const X = (u, t) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}&nbsp;↗</a>`;
  const NOTE = '<p>General guidance, maker-neutral. SOLAS as amended, the flag State, class rules, the approved door plans and the maker’s manual always govern – times, pressures and set-points come from them. Paragraph numbers are for the SOLAS chapter II-1 text in force since 2009 (older numbers in brackets where sources use them).</p>';
  const hyd = (pts, p = 'hy') => `<polyline class="w c2" data-p="${p}" style="stroke-width:3" points="${pts}"/>`;
  const dat = (pts, p = '') => `<polyline class="ar dash" ${p ? `data-p="${p}"` : ''} points="${pts}"/>`;

  // ---------- Figure 1: system overview ----------
  const F1 = () => { const D = ETO.D;
    const door = (x, n) => D.hs('door', `<line x1="${x}" y1="172" x2="${x}" y2="212" stroke="var(--ink-2)" stroke-width="5"/><line x1="${x}" y1="276" x2="${x}" y2="300" stroke="var(--ink-2)" stroke-width="5"/><rect class="blk alt" x="${x - 16}" y="212" width="32" height="64" rx="3"/>` + D.t(x, 249, n, 'bl'));
    const s = D.box(20, 20, 190, 56, 'Central operating console', 'navigation bridge', 'con') +
      D.box(390, 20, 130, 44, 'Main SWBD', '', 'msb', 'm') + D.box(560, 20, 170, 44, 'Emergency SWBD', '', 'esb', 'e') +
      D.w('455,64 455,122 560,122', 'm') + D.dot(455, 64) + D.w('645,64 645,100', 'e') +
      D.box(560, 100, 170, 44, 'Power unit', 'pumps + accumulators', 'hpu', 'm e') +
      D.hs('bd', `<rect class="hit" x="10" y="152" width="740" height="16"/><line class="hull" x1="10" y1="160" x2="750" y2="160"/>`) + D.t(740, 154, 'bulkhead deck', 'bs', 'end') +
      D.hs('hyd', `<rect class="hit" x="170" y="172" width="490" height="14"/>` + hyd('645,144 645,180 180,180 180,212') + hyd('380,180 380,212') + hyd('580,180 580,212')) + D.dot(380, 180) + D.dot(580, 180) + D.dot(645, 160) +
      door(180, '1') + door(380, '2') + door(580, '3') +
      D.hs('dat', `<rect class="hit" x="40" y="300" width="560" height="16"/>` + dat('70,76 70,308 600,308') + dat('196,308 196,276') + dat('396,308 396,276') + dat('596,308 596,276')) +
      D.dot(196, 308) + D.dot(396, 308) + D.t(80, 236, 'control +', 'bs', 'start') + D.t(80, 252, 'indication', 'bs', 'start') + D.t(300, 330, 'watertight bulkheads below the bulkhead deck', 'bs');
    return ETO.fig({ id: 'wto', title: 'Power-operated sliding watertight doors – system overview (passenger ship, simplified)', w: 760, h: 340, minw: 600, svg: s,
      keys: {
        con: ['Central operating console (bridge)', 'Master mode switch (“local control” / “doors closed”), a diagram with an open / closed indicator for each door, and the alarms (loss of power, low hydraulic level, loss of stored energy). SOLAS II-1/13.8.'],
        msb: ['Main switchboard', 'Normal supply to the door power units and control system.'],
        esb: ['Emergency switchboard', 'The emergency source must be able to supply the power-operated watertight doors with their indicators and warning signals (SOLAS II-1/42). A transitional source covers the gap until the emergency generator is on line.'],
        hpu: ['Power unit', 'A central hydraulic unit or one electro-hydraulic unit per door. Accumulators store energy so doors still close if both supplies fail – at least three operations (closed–open–closed) against a 15° adverse list.'],
        bd: ['Bulkhead deck', 'Door electrical equipment is placed above this deck and outside hazardous areas as far as practicable (SOLAS II-1/13.7.5). Equipment that must be below it needs enclosures that keep water out.'],
        hyd: ['Hydraulic lines (amber)', 'Pressure and return lines from the power unit to each door cylinder.'],
        door: ['Watertight sliding door', 'In a watertight bulkhead below the bulkhead deck. Each door has local controls on both sides, a local alarm and an individual hand-operated mechanism.'],
        dat: ['Control and indication (dashed)', 'Close command from the bridge and open / closed indication back to the console. The indicating circuit should be independent of the door’s control circuit.'] } }); };

  // ---------- Figure 2: remote closing sequence (stepper) ----------
  const F2 = () => { const D = ETO.D;
    const panel = (x, v) => `<g data-v="${v}">${D.hs('pnl', `<rect class="blk" x="${x}" y="110" width="120" height="120" rx="3" style="fill:color-mix(in srgb,var(--accent) 16%,var(--card));stroke:var(--accent)"/>` + D.t(x + 60, 175, 'door', 'bl'))}</g>`;
    const s = D.box(20, 30, 170, 64, 'Bridge console', 'mode switch', 'con', 'dt') +
      `<g data-v="lc">${D.t(105, 116, 'LOCAL CONTROL', 'lb')}</g><g data-v="dc">${D.t(105, 116, 'DOORS CLOSED', 'lb')}</g>` +
      `<g data-v="io">${D.t(105, 140, 'indicator: door open', 'bs')}</g><g data-v="im"><circle cx="50" cy="136" r="5" fill="#dc2626"/>${D.t(60, 140, 'red flashing: moving', 'bs', 'start')}</g><g data-v="ic">${D.t(105, 140, 'indicator: door closed', 'bs')}</g>` +
      D.hs('dat', `<rect class="hit" x="190" y="52" width="150" height="18"/>` + dat('190,62 330,62', 'dt')) + D.dot(330, 62) +
      D.box(330, 40, 110, 44, 'Door control', 'local unit', 'lcu', 'dt') +
      D.hs('cyl', `<rect class="sym" x="480" y="48" width="160" height="28" rx="4"/>` + D.t(560, 67, 'cylinder → door', 'bs')) + hyd('440,62 480,62') +
      D.hs('hyd', `<rect class="hit" x="385" y="12" width="360" height="16"/>` + hyd('745,20 385,20 385,40')) + D.t(740, 14, 'from power unit', 'bs', 'end') +
      D.hs('wall', `<rect class="blk alt" x="250" y="100" width="110" height="140" rx="2"/><rect x="480" y="100" width="120" height="140" fill="none" stroke="var(--mut)" stroke-dasharray="5 4"/><rect class="blk alt" x="600" y="100" width="20" height="140" rx="2"/>`) + D.t(305, 175, 'bulkhead', 'bs') + D.t(540, 96, 'door pocket', 'bs') +
      panel(480, 'po') + panel(420, 'pm') + panel(360, 'pc') +
      `<g data-v="al">${D.hs('alm', `<path class="w" style="stroke:#dc2626" d="M372 262q8-10 0-20M386 268q14-16 0-32M400 274q20-22 0-44"/>`)}${D.t(428, 262, 'local alarm sounding', 'bs', 'start')}</g>` +
      `<g data-v="hd">${D.hs('hnd', `<circle cx="660" cy="262" r="10" fill="none" stroke="#16a34a" stroke-width="2.4"/><polyline points="660,252 660,232 620,232" fill="none" stroke="#16a34a" stroke-width="2.4"/>`)}${D.t(660, 292, 'local handle held', 'bs')}</g>` +
      D.t(420, 290, 'opening', 'bs');
    return ETO.fig({ id: 'wts', title: 'Closing a watertight door from the bridge – step by step (simplified)', w: 760, h: 300, minw: 600, svg: s,
      steps: [
        { t: 'Normal: “local control”', d: 'The master mode switch normally stays in “local control”: a door can be opened and closed locally and does not close by itself. The console shows the door open.', show: ['lc', 'io', 'po'] },
        { t: 'Bridge selects “doors closed”', d: 'In an emergency (or for a test) the bridge selects “doors closed”. The local audible alarm starts at least 5 s – but not more than 10 s – before the door begins to move.', live: ['dt'], show: ['dc', 'io', 'po', 'al'] },
        { t: 'Door moving', d: 'The door closes under power. Travel time for each door: not less than 20 s and not more than 40 s with the ship upright. The alarm keeps sounding until the door is fully closed; the console shows the in-between position with a flashing red light.', live: ['dt', 'hy'], show: ['dc', 'im', 'pm', 'al'] },
        { t: 'Door closed', d: 'Closed indication on the console. All doors must close together from the console in not more than 60 s (ship upright), and must be able to close with a 15° list either way.', live: ['dt'], show: ['dc', 'ic', 'pc'] },
        { t: '“Doors closed” – passing through', d: 'With the switch still on “doors closed”, a door can be opened locally by holding the local control. When the control is released the door closes again automatically – so hold both handles until you are clear of the door.', live: ['dt', 'hy'], show: ['dc', 'im', 'pm', 'hd', 'al'] }],
      keys: {
        con: ['Bridge console', 'Master mode switch and door diagram with indicators. “Doors closed” is for emergencies and tests only.'],
        dat: ['Command / indication (dashed)', 'Close command out, door position back.'],
        lcu: ['Local door control unit', 'Solenoid valves for the door, the local controls and the local alarm.'],
        cyl: ['Hydraulic cylinder', 'Drives the door. Hydraulic or electric drives are both used.'],
        hyd: ['Hydraulic supply (amber)', 'From the central power unit or the door’s own unit, through the door’s valves to the cylinder.'],
        wall: ['Bulkhead and door frame', 'The door slides into a pocket beside the opening.'],
        pnl: ['Door panel', 'Shown open, moving or closed in the steps.'],
        alm: ['Local audible alarm', 'Distinct from any other alarm in the area. Sounds before and during remote closing.'],
        hnd: ['Local control handle', 'Holding it opens the door; releasing it in “doors closed” mode makes the door close again.'] } }); };

  // ---------- Figure 3: local control & safety (plan view) ----------
  const F3 = () => { const D = ETO.D;
    const s = D.t(380, 26, 'SIDE A', 'zn') + D.t(380, 286, 'SIDE B', 'zn') +
      D.hs('bh', `<rect class="hit" x="20" y="146" width="720" height="18"/><line x1="20" y1="155" x2="320" y2="155" stroke="var(--ink-2)" stroke-width="10"/><line x1="440" y1="155" x2="740" y2="155" stroke="var(--ink-2)" stroke-width="10"/>`) + D.t(30, 140, 'watertight bulkhead', 'bs', 'start') +
      D.hs('pnl', `<rect class="blk" x="440" y="147" width="120" height="16" rx="2" style="fill:color-mix(in srgb,var(--accent) 16%,var(--card));stroke:var(--accent)"/>`) +
      D.pa('436,175 330,175') + D.t(383, 192, 'closes', 'bs') + D.t(560, 138, 'door (open, in pocket)', 'bs', 'end') +
      D.hs('ha', `<rect class="blk alt" x="250" y="64" width="44" height="40" rx="5"/><line x1="272" y1="104" x2="272" y2="150" stroke="var(--line)" stroke-width="2"/>`) + D.t(244, 82, 'handle A', 'lb', 'end') + D.t(244, 98, '≥ 1.6 m high', 'bs', 'end') +
      D.hs('hb', `<rect class="blk alt" x="466" y="206" width="44" height="40" rx="5"/><line x1="488" y1="160" x2="488" y2="206" stroke="var(--line)" stroke-width="2"/>`) + D.t(516, 224, 'handle B', 'lb', 'start') + D.t(516, 240, '≥ 1.6 m high', 'bs', 'start') +
      D.hs('alm', `<rect class="sym" x="370" y="66" width="24" height="24" rx="12"/><path class="w" style="stroke:#dc2626" d="M402 70q6 8 0 16M410 64q12 14 0 28"/>`) + D.t(382, 112, 'alarm', 'bs') +
      D.hs('hp', `<rect class="blk alt" x="590" y="204" width="100" height="44" rx="5"/>` + D.t(640, 223, 'hand pump', 'bl') + D.t(640, 239, 'at the door', 'bs')) + hyd('620,204 620,160') + D.dot(620, 160) +
      D.hs('rem', `<rect class="blk alt" x="600" y="50" width="150" height="50" rx="5"/>` + D.t(675, 72, 'Remote hand gear', 'bl') + D.t(675, 88, 'above bulkhead deck', 'bs')) + D.w('690,100 690,150') + D.dot(690, 150) +
      D.hs('ls', `<circle class="sym" cx="574" cy="155" r="7"/>`) + D.t(586, 138, 'limit switches', 'bs', 'start');
    return ETO.fig({ id: 'wtl', title: 'Local control and safety at one door – plan view (simplified)', w: 760, h: 300, minw: 600, svg: s,
      keys: {
        bh: ['Watertight bulkhead', 'Below the bulkhead deck; the door keeps it watertight when closed.'],
        pnl: ['Sliding door', 'Shown open (in its pocket). It closes across the opening – never stand in the opening while it moves.'],
        ha: ['Control handle – side A', 'Local control handles on each side of the bulkhead, at least 1.6 m above the floor, placed so a person passing through can hold both in the open position without starting the power closing.'],
        hb: ['Control handle – side B', 'Open from one side, reach through and hold the other handle open until you are fully through (UK MGN 35 and P&I guidance).'],
        alm: ['Local audible alarm', 'Sounds at least 5 s and not more than 10 s before the door moves under remote closing, and until it is closed. Distinct from other alarms in the area.'],
        hp: ['Hand-operated mechanism (at the door)', 'Every power-operated sliding door has an individual hand mechanism, operable from either side of the door. Closing by hand: not more than 90 s, ship upright.'],
        rem: ['Remote hand operation', 'The hand mechanism can also be worked from an accessible position above the bulkhead deck, with an open / closed indicator there.'],
        ls: ['Limit switches', 'Give the open / closed indication at the bridge and stop the drive at the end positions.'] } }); };

  // ---------- Figure 4: hydraulic circuit ----------
  const F4 = () => { const D = ETO.D;
    const s = D.hs('tnk', `<rect class="blk alt" x="30" y="190" width="140" height="70" rx="4"/><line x1="40" y1="212" x2="160" y2="212" stroke="var(--accent)" stroke-dasharray="6 4" stroke-width="1.6"/>`) + D.t(100, 240, 'Tank', 'bl') +
      D.hs('lsw', `<circle class="sym" cx="150" cy="182" r="8"/>`) + D.t(160, 172, 'low level', 'bs', 'start') +
      D.mot(80, 120, '', 'pm', 'el') + D.t(104, 125, 'pump + motor', 'bs', 'start') + D.w('80,40 80,104', 'el') + D.t(88, 50, 'from MSB / ESB', 'bs', 'start') +
      hyd('80,136 80,190') + hyd('80,150 260,150') + D.dot(80, 150) + D.t(170, 142, 'pressure line', 'bs') +
      D.hs('nrv', `<rect class="hit" x="200" y="138" width="24" height="24"/><path class="w" d="M206 142l12 8-12 8z"/>`) +
      D.hs('acc', `<rect class="sym" x="248" y="40" width="40" height="76" rx="18"/><line x1="248" y1="78" x2="288" y2="78" stroke="var(--line)" stroke-dasharray="4 3"/>`) + D.t(296, 60, 'accumulator', 'lb', 'start') + D.t(296, 76, 'gas + oil', 'bs', 'start') + hyd('268,116 268,150') + D.dot(268, 150) +
      D.hs('psw', `<circle class="sym" cx="300" cy="150" r="8"/>`) + D.t(300, 176, 'pressure sw.', 'bs') +
      hyd('260,150 360,150') +
      D.hs('vlv', `<rect class="blk" x="360" y="126" width="110" height="48" rx="4"/>` + D.t(415, 147, 'Valve block', 'bl') + D.t(415, 163, 'open / close', 'bs')) +
      D.hs('sig', `<rect class="hit" x="405" y="80" width="20" height="46"/>` + dat('415,96 415,126')) + D.t(415, 90, 'solenoids ← door control', 'bs') +
      hyd('470,140 560,140') + hyd('470,160 560,160') +
      D.hs('cyl', `<rect class="sym" x="560" y="124" width="150" height="52" rx="4"/><line x1="630" y1="128" x2="630" y2="172" stroke="var(--ink-2)" stroke-width="4"/><line x1="630" y1="150" x2="740" y2="150" stroke="var(--ink-2)" stroke-width="5"/>`) + D.t(744, 134, 'to door', 'bs', 'end') + D.t(635, 196, 'door cylinder', 'bl') +
      D.hs('ret', `<rect class="hit" x="170" y="246" width="420" height="20"/>` + `<polyline class="w c2" style="stroke-width:2;stroke-dasharray:6 4" points="415,174 415,256 170,256"/>`) + D.t(300, 276, 'return to tank', 'bs') +
      D.hs('hpp', `<rect class="blk alt" x="480" y="216" width="110" height="44" rx="5"/>` + D.t(535, 236, 'Hand pump', 'bl') + D.t(535, 252, 'at the door', 'bs')) + hyd('535,216 535,160') + D.dot(535, 160);
    return ETO.fig({ id: 'wth', title: 'Door hydraulic circuit – typical electro-hydraulic unit (simplified)', w: 760, h: 290, minw: 600, svg: s,
      keys: {
        tnk: ['Oil tank', 'Reservoir for the hydraulic oil.'],
        lsw: ['Low-level switch', 'Low-level alarm for the reservoir at the bridge console (SOLAS II-1/13).'],
        pm: ['Pump and motor', 'Electric motor driving the pump, supplied from the main and emergency switchboards. Pressure switches start and stop it to keep the accumulator charged.'],
        nrv: ['Non-return valve', 'Keeps the stored pressure in the accumulator when the pump stops.'],
        acc: ['Accumulator', 'Stored energy (gas pre-charge + oil): enough for at least three operations – closed, open, closed – against a 15° adverse list, even with both power supplies lost.'],
        psw: ['Pressure switch / monitoring', 'Low gas pressure alarm, or another effective way to detect loss of stored energy in the accumulators, at the bridge.'],
        vlv: ['Valve block', 'Solenoid directional valves (and flow controls that set the closing speed). Commanded by the local and bridge controls.'],
        sig: ['Control signal', 'From the door control unit.'],
        cyl: ['Door cylinder', 'Moves the door. Closing time 20–40 s per door (upright).'],
        ret: ['Return line', 'Oil back to the tank.'],
        hpp: ['Hand pump', 'Part of the hand-operated mechanism – closes the door with no power at all.'] } }); };

  const S = [
    ['overview', '🚪', 'Overview', () =>
      `<p>Watertight doors keep the ship’s subdivision intact. On passenger ships most doors in watertight bulkheads are power-operated sliding doors that can be closed from the bridge; the ETO looks after their controls, indication, alarms, power supplies and – with the engineers – the hydraulics. A door that does not close, or shows the wrong state, is a stability problem, and a door closing on a person can kill.</p>` +
      F1() +
      H('Related pages') + L([
        `Hydraulic power units and valves: ${A('deckmach.html', 'Deck Machinery & Hydraulics')}, ${A('valves.html', 'Remote Valves')}.`,
        `Emergency power: ${A('switchboards.html', 'Switchboards (MSB & ESB)')}. Bridge alarms: ${A('bam.html', 'Bridge Alert Management')}.`,
        `Survey preparation: ${A('survey.html', 'Surveys')}.`]) + NOTE
    ],
    ['rules', '📜', 'Rules & door types', () =>
      `<p>The main rules are in SOLAS chapter II-1, part B-2. Passenger and cargo ships have different regulations.</p>` +
      TB(['Rule', 'What it covers (summary – read the text in force)'], [
        ['SOLAS II-1/13 (old 15)', 'Openings in watertight bulkheads below the bulkhead deck in passenger ships: power-operated sliding doors, closing times, hand operation, alarms, bridge console and indication, power supply.'],
        ['SOLAS II-1/13-1', 'Openings in watertight bulkheads and internal decks in cargo ships.'],
        ['SOLAS II-1/21 (old 24)', 'Passenger ships: periodical operation and inspection of watertight doors – weekly drills; doors in use at sea operated daily.'],
        ['SOLAS II-1/22', 'Which doors may be kept open during navigation (22.4) and control of water ingress.'],
        ['SOLAS II-1/42', 'Passenger ships: the emergency source supplies the power-operated watertight doors with their indicators and warning signals.'],
        ['MSC.1/Circ.1380', 'Guidance for watertight doors on passenger ships which may be opened during navigation.'],
        ['MGN 35 (M+F) (UK)', 'Accidents when using power-operated watertight doors – safe transit.']]) +
      H('Passenger ships – key figures (SOLAS II-1/13)') +
      TB(['Item', 'Requirement'], [
        ['Door type', 'Power-operated sliding doors (with limited exceptions)'],
        ['Closing from the bridge', 'All doors together in not more than 60 s, ship upright'],
        ['Closing time of one door', 'Not less than 20 s, not more than 40 s, ship upright'],
        ['List', 'Able to close with a 15° list either way'],
        ['Hand operation', 'Individual mechanism, from either side and from above the bulkhead deck; closing in not more than 90 s, ship upright'],
        ['Stored energy', 'At least 3 operations (closed–open–closed) against a 15° adverse list'],
        ['Local alarm', 'At least 5 s and not more than 10 s before movement, until fully closed']]) +
      H('Door types') + L([
        '<b>Power-operated sliding doors</b> – horizontal or vertical sliding, hydraulic or electric drive, remote-closable from the bridge.',
        '<b>Hinged doors</b> – closed and dogged by hand; limited in where they may be fitted.',
        '<b>Doors kept closed at sea</b> – opened only in port or as allowed by the Administration, with notices and logging per the ship’s procedures.',
        'Cargo ships follow SOLAS II-1/13-1 and class rules – check the approved plans for which doors are remote-closable and indicated on the bridge.']) + NOTE
    ],
    ['control', '🎛️', 'Control & indication', () =>
      `<p>The bridge controls all power-operated doors from the central operating console. Locally, each door has control handles on both sides and an alarm.</p>` +
      F2() +
      H('Central operating console (SOLAS II-1/13.8)') + L([
        'Master mode switch with two modes: <b>“local control”</b> – doors open and close locally, no automatic closing; <b>“doors closed”</b> – open doors close automatically.',
        '“Local control” is the normal setting; “doors closed” is for emergencies and tests.',
        'In “doors closed” a door can still be opened locally, and closes again automatically when the local control is released.',
        'A diagram showing each door with visual open / closed indicators. When a door is closed remotely, a flashing red light shows the intermediate position.',
        'The indicating circuit should be independent of the door’s control circuit.',
        'Alarms: loss of power, low hydraulic reservoir level, loss of stored energy in the accumulators.']) +
      F3() +
      H('Safe transit – the main cause of accidents') + L([
        'Open the door with the handle on your side, reach through and hold the handle on the other side, and keep both held until you are fully clear.',
        'Never carry loads that need both hands through a power-operated door that may close.',
        'If the alarm sounds, stay where you are and let the door close – do not try to beat it.']) + NOTE
    ],
    ['power', '🔋', 'Power & hydraulics', () =>
      `<p>Most doors are electro-hydraulic: a pump charges accumulators, and solenoid valves at each door drive a cylinder. The system must still close the doors when the main and emergency supplies have both failed.</p>` +
      F4() +
      H('Power supply') + L([
        'Supply from the main and the emergency switchboard; the emergency source covers the doors with their indicators and warning signals (SOLAS II-1/42).',
        'A transitional source of emergency power may be needed until the emergency generator takes the load – check the ship’s design.',
        'Central hydraulic system or independent units per door – both are allowed; accumulators give at least three operations (closed–open–closed) against a 15° adverse list with power lost.',
        'Loss of power to the doors is alarmed at the bridge console.']) +
      H('Electrical equipment') + L([
        'Keep it above the bulkhead deck and outside hazardous areas as far as practicable (SOLAS II-1/13.7.5).',
        'Equipment that has to be below the bulkhead deck needs enclosures that keep water out, and the arrangement must stop water leaking into it – the IP rating comes from the approved design and class.',
        'A fault in one door’s circuits should not stop the other doors closing – check how the design separates them.']) + NOTE
    ],
    ['test', '🧪', 'Testing, drills & faults', () =>
      H('Drills and routine operation (passenger ships, SOLAS II-1/21)') + L([
        'Weekly drills of watertight doors, sidescuttles, valves and scupper closing mechanisms.',
        'Doors in watertight bulkheads that are in use at sea are operated daily.',
        'Record the drills, and the times doors are opened and closed, as the ship’s procedures and flag State require.',
        'Doors that may stay open during navigation: only as allowed under SOLAS II-1/22.4 and MSC.1/Circ.1380, ready to close at once.']) +
      H('Functional test – what to check') +
      TB(['Check', 'What you look for'], [
        ['Closing from bridge', 'All doors close in “doors closed”; total time within 60 s'],
        ['Closing time, each door', 'Between 20 s and 40 s'],
        ['Local alarm', 'Starts 5–10 s before movement, sounds until closed'],
        ['Indication', 'Console shows open / moving / closed for each door, matching the door'],
        ['“Doors closed” re-close', 'Opened locally, the door closes again when the handle is released'],
        ['Hand operation', 'At the door from both sides, and from above the bulkhead deck; within 90 s'],
        ['Stored energy', 'With the pumps isolated: closed–open–closed from the accumulators'],
        ['Alarms', 'Loss of power, low oil level, low accumulator pressure reach the bridge']]) +
      H('Common faults') +
      TB(['Symptom', 'Look at'], [
        ['Door slow / closing time too long', 'Accumulator pre-charge or pressure, pump, flow-control setting, oil temperature, leaking cylinder or valve'],
        ['Door does not move', 'Solenoid coil and supply, mode / control signal, valve stuck, hydraulic pressure, mechanical obstruction in the track'],
        ['Wrong indication', 'Limit switch position or failure, wiring, indicating circuit supply'],
        ['Pump runs often', 'Internal or external leak, accumulator pre-charge low, pressure-switch settings'],
        ['Alarm does not sound', 'Sounder, its supply and timer; test it on every drill'],
        ['Earth fault on door circuits', 'Wet junction boxes or seals below the bulkhead deck']]) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'The two console modes and what each one does – and that “doors closed” makes a locally opened door close again on release.',
        'The key figures: 60 s from the bridge, 20–40 s per door, 5–10 s alarm before movement, 90 s by hand, 15° list, three operations from stored energy.',
        'How each door is powered: main, emergency, transitional supply and accumulators.',
        'Where the limit switches, solenoids, sounders and junction boxes are – and which ones are below the bulkhead deck.',
        'How to test a door without endangering people: warn, clear the opening, post a watcher.',
        'How to transit a power-operated door safely, and how to teach it.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>The public pages used to check the facts in this guide. The SOLAS text itself is an IMO publication – most links are to inspection checklists, guidance and class pages that quote it. Links open in a new tab; pages can move or change.</p>' +
      `<ol class="srcs">${SRC.map(([t, u]) => `<li>${X(u, t)}</li>`).join('')}</ol>`
    ]
  ];
  const SRC = [
    ['SOLAS Ch. II-1 Reg. 13 – Openings in watertight bulkheads below the bulkhead deck in passenger ships (imorules)', 'https://www.imorules.com/GUID-5E8B4B5E-23C5-494A-8E1C-AC14EA55E8B8.html'],
    ['SOLAS 2024 – Chapter II-1 contents (imorules)', 'https://www.imorules.com/solas/02_chapter_II-1.html'],
    ['NSI checklist – watertight doors on passenger ships (SOLAS II-1/13 items)', 'https://puc.overheid.nl/nsi/doc/PUC_2185_14/1/'],
    ['MSC.1/Circ.1380 – Guidance for watertight doors on passenger ships which may be opened during navigation', 'https://www.deutsche-flagge.de/de/redaktion/dokumente/interpretationen/solas/ii-1/msc-1-circ-1380-guidance-for-watertight-doors-on-passenger-ships-which-may-be-opened-during-navigation-secretariat.pdf'],
    ['ClassNK – ship watertightness and damage stability amended rules (outline)', 'https://www.classnk.com/hp/pdf/rules/amendments/e-Amendments/Outline/231222/23-3-03e_outline.pdf'],
    ['MGN 35 (M+F) Amendment 3 – Accidents when using power-operated watertight doors', 'https://www.gov.uk/government/publications/mgn-35-mf-amendment-3-accidents-when-using-power-operated-watertight-doors/mgn-35-mf-amendment-3-accidents-when-using-power-operated-watertight-doors'],
    ['UK P&I Club – Local use of watertight doors', 'https://ukpandi.com/news-and-resources/bulletins/2006/463-0406-local-use-of-watertight-doors-worldwide'],
    ['Nautical Institute – SOLAS onboard drill requirements', 'https://www.nautinst.org/resources-page/he01195---solas-onboard-drill-requirements.html'],
    ['Commission Delegated Regulation (EU) 2020/411 – passenger ship safety (regulation numbering)', 'https://www.legislation.gov.uk/eur/2020/411/data.xht'],
    ['MIN 704 (M) – amendments to SOLAS chapter II-1 from 1 January 2024', 'https://www.gov.uk/government/publications/min-704m-amendments-to-solas-chapter-ii-1-with-an-entry-into-force-date-of-1-january-2024/min-704-m-annex'],
    ['Marine Insight – watertight doors overview', 'https://www.marineinsight.com/marine-safety/watertight-doors-on-ships-a-general-overview/']
  ];
  ETO.page({
    title: 'Watertight Doors (Guide)', icon: '🚪', accent: '#0e7490',
    subtitle: 'Power-operated sliding watertight doors: SOLAS rules and key times, bridge console modes and indication, local controls and safe transit, power supply and hydraulics, drills, tests and faults.',
    refs: ['SOLAS II-1/13', 'SOLAS II-1/13-1', 'SOLAS II-1/21', 'SOLAS II-1/22', 'MSC.1/Circ.1380'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
