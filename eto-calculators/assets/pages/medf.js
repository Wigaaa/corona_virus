(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const NOTE = '<p>General guidance for ETOs. Gas systems, set points and trip logic are engine- and ship-specific – the IGF Code, class rules, the engine maker’s manuals and the ship’s safety management system always govern. Work on gas systems only under the ship’s permit-to-work procedures.</p>';
  const GP = '<p class="muted"><b>General practice:</b> the points in this list are common practice, not taken from one rule or maker’s manual – your system’s manuals govern.</p>';
  const RED = '#dc2626', GRN = '#16a34a', AMB = '#d97706', GAS = '#eab308';
  const box = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="color-mix(in srgb,${c} 12%,var(--card))" stroke="${c}"/>`;
  const st = (y, t, sub, c) => box(40, y, 720, 46, c) + ETO.D.t(400, y + 19, t, 'lb') + ETO.D.t(400, y + 37, sub, 'bs');
  const ar = (pts, c = 'var(--ink-2)', dash = '') => `<polyline points="${pts}" fill="none" stroke="${c}" stroke-width="2.4" ${dash ? 'stroke-dasharray="6 4"' : ''} marker-end="url(#ah)"/>`;
  const ln = (pts, c = 'var(--ink-2)') => `<polyline points="${pts}" fill="none" stroke="${c}" stroke-width="2.4"/>`;
  // valve symbol (bow-tie); v = vertical
  const VA = (x, y, fill, v) => v
    ? `<path d="M${x - 9} ${y - 11}L${x + 9} ${y - 11}L${x - 9} ${y + 11}L${x + 9} ${y + 11}Z" fill="${fill}" stroke="var(--ink-2)" stroke-width="1.4"/>`
    : `<path d="M${x - 11} ${y - 9}L${x + 11} ${y + 9}L${x + 11} ${y - 9}L${x - 11} ${y + 9}Z" fill="${fill}" stroke="var(--ink-2)" stroke-width="1.4"/>`;
  const VN = 'var(--card)';

  // ---------- Figure 1: gas mode vs diesel mode ----------
  const F1 = () => { const D = ETO.D;
    const cyl = (cx, gas) => {
      const parts = `<rect x="${cx - 70}" y="110" width="140" height="150" rx="4" fill="color-mix(in srgb,var(--accent) 6%,var(--card))" stroke="var(--ink-2)" stroke-width="1.8"/>` +
        `<rect x="${cx - 62}" y="214" width="124" height="40" rx="3" fill="color-mix(in srgb,var(--ink-2) 25%,var(--card))" stroke="var(--ink-2)"/>` + D.t(cx, 239, 'piston', 'bs') +
        (gas ? ln(`${cx - 150},80 ${cx - 80},80`, '#0ea5e9') + ar(`${cx - 80},80 ${cx - 55},80 ${cx - 55},108`, GAS) : ar(`${cx - 150},80 ${cx - 55},80 ${cx - 55},108`, '#0ea5e9')) + D.t(cx - 150, 72, 'charge air', 'bs', 'start') +
        ar(`${cx + 64},110 ${cx + 64},80 ${cx + 150},80`) + D.t(cx + 130, 72, 'exhaust', 'bs', 'end');
      const inj = gas
        ? D.hs('pi', `<rect x="${cx - 6}" y="92" width="12" height="20" rx="2" fill="#f97316" stroke="var(--ink-2)"/>`) + D.t(cx + 10, 100, 'pilot', 'bs', 'start') +
          `<path d="M${cx - 16} 140 Q${cx} 118 ${cx + 16} 140 Q${cx + 6} 132 ${cx} 152 Q${cx - 6} 132 ${cx - 16} 140Z" fill="#f97316" opacity=".85"/>` +
          [0, 1, 2, 3, 4, 5, 6, 7].map(i => `<circle cx="${cx - 50 + (i % 4) * 33}" cy="${168 + Math.floor(i / 4) * 24}" r="4" fill="${GAS}" stroke="var(--ink-2)" stroke-width=".8"/>`).join('') +
          D.hs('ga', `<rect x="${cx - 91}" y="71" width="22" height="18" rx="3" fill="${GAS}" stroke="var(--ink-2)"/>`) + ar(`${cx - 80},40 ${cx - 80},69`, GAS) + D.t(cx - 86, 34, 'gas (low pressure)', 'bs', 'end')
        : D.hs('mi', `<rect x="${cx - 8}" y="88" width="16" height="24" rx="2" fill="#64748b" stroke="var(--ink-2)"/>`) + D.t(cx + 12, 94, 'main', 'bs', 'start') + D.t(cx + 12, 107, 'injector', 'bs', 'start') +
          [-28, -10, 10, 28].map(dx => `<line x1="${cx}" y1="112" x2="${cx + dx}" y2="160" stroke="#64748b" stroke-width="2" stroke-dasharray="3 3"/>`).join('');
      return parts + inj; };
    const s = D.t(190, 20, 'Gas mode', 'lb') + D.t(610, 20, 'Diesel (liquid fuel) mode', 'lb') +
      cyl(190, true) + cyl(610, false) +
      ar('272,150 528,150', RED) + D.t(400, 142, 'gas trip – automatic', 'bs') +
      ar('528,200 272,200') + D.t(400, 192, 'transfer back to gas', 'bs') +
      D.t(190, 284, 'gas + air mixed before the inlet valve,', 'bs') + D.t(190, 300, 'ignited by a little liquid pilot fuel', 'bs') +
      D.t(610, 284, 'normal diesel process –', 'bs') + D.t(610, 300, 'the back-up when gas is shut off', 'bs');
    return ETO.fig({ id: 'mdm', title: 'Four-stroke dual-fuel engine – gas mode and diesel mode (Wärtsilä DF principle)', w: 800, h: 312, minw: 620, svg: s,
      keys: {
        ga: ['Gas admission', 'In gas mode the gas is mixed with the air before the intake valves during the air intake period – a lean-burn process on low-pressure gas (Wärtsilä).'],
        pi: ['Pilot fuel injection', 'After compression the gas–air mixture is ignited by a small amount of liquid pilot fuel (Wärtsilä). IGF 10.3.1.5: for engines with ignition systems, correct operation of the ignition on each unit is verified before gas is admitted.'],
        mi: ['Main fuel injection', 'The dual-fuel engine has a back-up liquid fuel system – a normal diesel process. It can switch between diesel and gas mode even during operation (Wärtsilä). IGF 10.3.2.1: if the gas supply is shut off the engine must keep running on oil fuel without interruption.'] } }); };

  // ---------- Figure 2: gas valve unit layout ----------
  const F2 = () => { const D = ETO.D;
    const Y = 170;
    const s = D.box(16, 145, 104, 50, 'Gas supply', 'tank / FGSS', 'su') +
      ln(`120,${Y} 300,${Y}`, GAS) +
      D.hs('mv', VA(160, Y, VN) + VA(215, Y, GAS) + `<rect x="205" y="138" width="20" height="12" rx="2" fill="var(--card)" stroke="var(--ink-2)"/><line x1="215" y1="150" x2="215" y2="161" stroke="var(--ink-2)" stroke-width="1.4"/>`) +
      D.t(160, 198, 'manual', 'bs') + D.t(205, 132, 'master gas valve', 'bs') +
      `<line x1="256" y1="40" x2="256" y2="300" stroke="var(--ink-2)" stroke-width="1.4" stroke-dasharray="3 5"/>` + D.t(250, 52, 'outside', 'bs', 'end') + D.t(262, 52, 'machinery space', 'bs', 'start') +
      `<rect x="286" y="96" width="384" height="134" rx="10" fill="none" stroke="var(--ink-2)" stroke-width="1.6" stroke-dasharray="8 5"/>` + D.t(296, 222, 'Gas valve unit (GVU / gas valve train)', 'bs', 'start') +
      D.hs('fi', `<rect x="300" y="158" width="28" height="24" rx="3" fill="var(--card)" stroke="var(--ink-2)" stroke-width="1.4"/><line x1="300" y1="182" x2="328" y2="158" stroke="var(--ink-2)" stroke-width="1.2"/>`) + D.t(314, 198, 'filter', 'bs') +
      ln(`328,${Y} 670,${Y}`, GAS) +
      D.hs('pc', VA(380, Y, VN) + `<circle cx="380" cy="142" r="10" fill="#facc15" stroke="var(--ink-2)"/><text x="380" y="146" text-anchor="middle" style="font-size:10px;font-weight:700;fill:#1f2937">P</text><line x1="380" y1="152" x2="380" y2="161" stroke="var(--ink-2)" stroke-width="1.4"/>`) + D.t(380, 198, 'pressure control', 'bs') +
      D.hs('bb', VA(450, Y, GAS) + VA(560, Y, GAS) + VA(505, 128, VN, 1)) + D.t(450, 152, 'block 1', 'bs') + D.t(560, 152, 'block 2', 'bs') +
      ln(`505,${Y} 505,30`, GAS) + D.dot(505, Y) + D.t(512, 34, 'vent to a safe place in the open air', 'bs', 'start') + D.t(518, 132, 'bleed', 'bs', 'start') +
      D.hs('n2', `<polyline points="620,300 620,${Y}" fill="none" stroke="#7c3aed" stroke-width="2.4"/>` + VA(620, 260, VN, 1)) + D.dot(620, Y) + D.t(630, 296, 'N₂ (inerting)', 'bs', 'start') +
      D.hs('dw', `<rect x="670" y="160" width="96" height="20" rx="3" fill="none" stroke="var(--ink-2)" stroke-width="1.6"/>`) + D.t(718, 198, 'double-wall pipe', 'bs') +
      D.box(766, 140, 78, 60, 'Engine', '', 'en') +
      D.box(16, 244, 150, 46, 'Safety system', 'IGF 15.2.2', 'ss') +
      ar('166,267 215,267 215,182', 'var(--ink-2)', 1) + ar('166,280 560,280 560,182', 'var(--ink-2)', 1) +
      `<line x1="730" y1="250" x2="758" y2="250" stroke="${GAS}" stroke-width="2.4"/>` + D.t(764, 254, 'gas', 'bs', 'start') +
      `<line x1="730" y1="270" x2="758" y2="270" stroke="var(--ink-2)" stroke-width="2.2" stroke-dasharray="6 4"/>` + D.t(764, 274, 'signal', 'bs', 'start') +
      `<path d="M730 282L744 296L744 282L730 296Z" fill="${GAS}" stroke="var(--ink-2)" stroke-width="1.2"/>` + D.t(752, 293, 'automatic valve', 'bs', 'start');
    return ETO.fig({ id: 'mgv', title: 'Gas supply to one engine – master valve, gas valve unit and double-wall pipe (typical)', w: 860, h: 312, minw: 680, svg: s,
      keys: {
        su: ['Gas supply', 'From the LNG tank and fuel gas supply system (FGSS), where the gas is evaporated and heated to the right temperature (Wärtsilä).'],
        mv: ['Manual stop valve + master gas fuel valve', 'IGF 9.4.2: in series (or one combined valve), outside the machinery space with the gas consumers. The master valve closes automatically when the safety system acts. IGF 9.4.3: operable from escape routes inside the machinery space, the engine control room, outside the machinery space and the bridge.'],
        fi: ['Filter', 'Protects the gas valves and the engine from particles that could damage the valve seals (Everllence, gas valve train).'],
        pc: ['Pressure control valve', 'Keeps the gas pressure within a narrow, load-dependent range. Wärtsilä places it within 10 m of the engine for fast response.'],
        bb: ['Double block and bleed', 'IGF 2.2.9 / 9.4.4: two shut-off valves in series and a bleed valve that vents the pipe between them to a safe place in the open air. IGF 9.4.5: block valves fail-to-close, bleed valve fail-to-open. IGF 9.4.6: also used for a normal engine stop.'],
        n2: ['Nitrogen inerting', 'Before maintenance the remaining gas is replaced by an inert gas such as nitrogen (Wärtsilä). The Everllence gas valve train also has nitrogen purging and testing functions.'],
        dw: ['Double-wall pipe', 'IGF 9.6.1: in a gas-safe machinery space the gas pipe is inside an outer pipe or duct – either inert gas at higher pressure than the gas (with an alarm on loss of pressure) or mechanical underpressure ventilation of at least 30 air changes per hour, with gas detection.'],
        en: ['Engine', 'IGF 9.6.2: the double ducting continues on the engine itself until the gas is injected.'],
        ss: ['Safety system', 'Closes the master valve or the double block and bleed valves – see the IGF Table 1 actions in this section.'] } }); };

  // ---------- Figure 3: gas trip sequence (stepper) ----------
  const F3 = () => { const D = ETO.D;
    const Y = 120;
    const vg = (k, fill) => `<g data-v="${k}">${VA(220, Y, fill) + VA(380, Y, fill)}</g>`;
    const vb = (k, fill) => `<g data-v="${k}">${VA(300, 72, fill, 1)}</g>`;
    const s = D.box(20, 95, 110, 50, 'Gas supply', '', 'su') +
      `<polyline class="w" data-p="g" points="130,${Y} 600,${Y}"/>` +
      vg('bo', GRN) + vg('bc', RED) + D.t(220, 150, 'block 1', 'bs') + D.t(380, 150, 'block 2', 'bs') +
      `<polyline class="w" data-p="v" points="300,${Y} 300,30"/>` + D.dot(300, Y) + vb('vc', RED) + vb('vo', GRN) + D.t(312, 76, 'bleed', 'bs', 'start') + D.t(308, 34, 'vent', 'bs', 'start') +
      D.box(600, 90, 170, 64, 'Engine', 'gas + pilot / oil fuel', 'en', 'e') +
      D.box(360, 196, 170, 46, 'Liquid fuel', 'pilot and back-up', 'lf', 'f') +
      `<polyline class="w" data-p="f" points="530,219 685,219 685,154"/>` +
      `<g data-v="ft">${box(40, 196, 220, 46, RED) + D.t(150, 215, 'fault → safety system', 'lb') + D.t(150, 233, 'e.g. gas detected, misfire', 'bs')}</g>` +
      `<g data-v="s1">${st(262, 'Running on gas: block valves open, bleed closed', 'pilot fuel ignites the gas', GRN)}</g>` +
      `<g data-v="s2">${st(262, 'Fault detected – gas trip', 'unstable operation, gas alarm, valve or engine fault', RED)}</g>` +
      `<g data-v="s3">${st(262, 'Block valves close, bleed valve opens', 'IGF 9.4.4 – 9.4.5 (fail-to-close / fail-to-open)', RED)}</g>` +
      `<g data-v="s4">${st(262, 'Engine keeps running on liquid fuel', 'IGF 10.3.2.1 – no interruption', GRN)}</g>` +
      `<g data-v="s5">${st(262, 'Back to gas only when the cause is found', 'IGF 15.11.1 – 15.11.2', AMB)}</g>`;
    return ETO.fig({ id: 'mgt', title: 'Gas trip – from gas mode to liquid fuel (dual-fuel engine)', w: 800, h: 320, minw: 600, svg: s,
      steps: [
        { t: 'Gas mode', d: 'The two block valves are open and the bleed valve is closed. Gas flows to the engine, where a little liquid pilot fuel ignites it.', live: ['g', 'e', 'f'], show: ['bo', 'vc', 's1'] },
        { t: 'Fault', d: 'Something makes gas operation unsafe or unstable: gas detected on two detectors, loss of ventilation, failure of the valve control medium, poor combustion, or an engine shutdown. IGF 10.3.2.2: on unstable operation in gas mode the engine changes to oil fuel automatically; manual gas shutdown must always be possible.', live: ['g', 'e', 'f'], show: ['bo', 'vc', 'ft', 's2'] },
        { t: 'Valves', d: 'The safety system closes both block valves and opens the bleed valve, which vents the gas trapped between them to a safe place in the open air (IGF 9.4.4). The block valves fail closed and the bleed valve fails open, so loss of power or control air also stops the gas (IGF 9.4.5; Wärtsilä).', live: ['v', 'e', 'f'], show: ['bc', 'vo', 'ft', 's3'] },
        { t: 'Liquid fuel', d: 'The engine carries on on liquid fuel without interruption (IGF 10.3.2.1). The changeover must give minimum fluctuation of engine power (IGF 10.3.2.2). On a normal stop or emergency shutdown the gas must be shut off no later than the ignition source (IGF 10.3.2.3).', live: ['e', 'f'], show: ['bc', 'vo', 's4'] },
        { t: 'Restore', d: 'Gas must not be opened again until the reason for the shutdown is found and precautions are taken; a notice saying so is posted at the shut-off valve station. After a leak, gas is not used until the leak is found and dealt with (IGF 15.11.1–15.11.2).', live: ['e', 'f'], show: ['bc', 'vo', 's5'] }],
      keys: {} }); };

  // ---------- Figure 4: knock / misfire control loop (stepper) ----------
  const F4 = () => { const D = ETO.D;
    const ring = (k, y) => `<g data-v="${k}"><rect x="552" y="${y - 6}" width="226" height="62" rx="12" fill="none" stroke="var(--accent)" stroke-width="3"/></g>`;
    const s = D.box(30, 100, 140, 70, 'Cylinder', 'per-cylinder sensors', 'cy') +
      D.hs('ks', `<circle cx="170" cy="135" r="11" fill="#facc15" stroke="var(--ink-2)" stroke-width="1.4"/><text x="170" y="139" text-anchor="middle" style="font-size:10px;font-weight:700;fill:#1f2937">S</text>`) +
      ar('181,135 288,135', 'var(--ink-2)', 1) + D.t(234, 127, 'signal', 'bs') +
      D.box(290, 105, 170, 60, 'Engine control', 'monitors each cylinder', 'ec') +
      ln('460,135 510,135') + D.dot(510, 135) +
      ar('510,135 510,55 556,55') + ar('510,135 556,135') + ar('510,135 510,215 556,215') +
      box(558, 30, 214, 50, GRN) + D.t(665, 51, 'Normal', 'lb') + D.t(665, 68, 'keep running on gas', 'bs') +
      box(558, 110, 214, 50, AMB) + D.t(665, 131, 'Combustion out of range', 'lb') + D.t(665, 148, 'control adjusts (maker-specific)', 'bs') +
      box(558, 190, 214, 50, RED) + D.t(665, 211, 'Misfire / unstable', 'lb') + D.t(665, 228, 'gas off to cylinder or trip to oil', 'bs') +
      ring('r1', 30) + ring('r2', 110) + ring('r3', 190) +
      ar('375,165 375,262 100,262 100,172', 'var(--ink-2)', 1) + D.t(238, 255, 'command to gas admission / pilot', 'bs');
    return ETO.fig({ id: 'mkc', title: 'Combustion monitoring – sensor to control and back (dual-fuel engine, general principle)', w: 800, h: 280, minw: 600, svg: s,
      steps: [
        { t: 'Normal', d: 'Sensors on each cylinder report to the engine control system, which keeps the engine on gas. Wärtsilä UNIC lists cylinder balancing and combustion control for gas engines.', show: ['r1'] },
        { t: 'Out of range', d: 'If a cylinder’s combustion drifts, the control system corrects it – how (gas quantity, pilot timing, load) is maker-specific and set in the engine software. General principle, not a rule.', show: ['r2'] },
        { t: 'Misfire', d: 'IGF 10.3.1.6: there must be a means to detect poor combustion or misfiring. Gas operation may continue only if the gas to that cylinder is shut off and running with one cylinder cut off is acceptable for torsional vibration. IGF 10.3.2.2: unstable operation in gas mode → automatic change to oil fuel. The Everllence ME-GI window valve can cut out one cylinder on gas while it continues on fuel oil.', show: ['r3'] }],
      keys: {
        cy: ['Cylinder', 'Each cylinder is monitored separately so one bad cylinder can be found and acted on.'],
        ks: ['Cylinder sensors', 'Which sensors are used (e.g. cylinder pressure, knock, exhaust temperature) depends on the engine – check the maker’s sensor list.'],
        ec: ['Engine control system', 'Wärtsilä UNIC: start/stop, engine safety, fuel management, speed/load control, charge air, cooling and combustion. On ME-GI the gas valve train is controlled by the Engine Control System (Everllence).'] } }); };

  const S = [
    ['how', '🔥', 'How dual-fuel works', () =>
      `<p>A dual-fuel engine burns natural gas (LNG boil-off or evaporated LNG) or liquid fuel. For the ETO the gas system is mostly about control and safety: the gas valve unit, gas detection, ventilation fans, the engine control system and the safety system that shuts the gas off. Part of the <b>Diesel Engines</b> group – see ${A('dieselbasics.html', 'Diesel Engine Basics')}.</p>` +
      F1() +
      TB(['Engine type', 'Gas pressure', 'How the gas is ignited'], [
        ['Four-stroke dual-fuel (DF), lean-burn', 'Low', 'Gas mixed with air before the inlet valves; small liquid pilot charge'],
        ['Gas-diesel (GD)', 'High', 'Gas injected after the pilot fuel, burns in its flame; pilot ≈ 5 % of fuel energy at full load'],
        ['Two-stroke ME-GI', 'High (Diesel principle)', 'Gas injected into the cylinder and ignited by pilot oil'],
        ['Spark-ignited gas engine (SG)', 'Low', 'Spark plug in a pre-chamber – gas only, no liquid back-up']]) +
      '<p class="muted">DF, GD and SG: Wärtsilä, “Gas and multi-fuel power plants”. ME-GI: Everllence.</p>' +
      L([
        'IGF 10.3.2.1: if the gas supply is shut off, a dual-fuel engine must keep running on oil fuel without interruption.',
        'IGF 10.3.2.2: an automatic system changes over from gas to oil fuel and back with minimum fluctuation of engine power; on unstable gas operation the engine changes to oil fuel automatically; manual gas shutdown must always be possible.',
        'IGF 10.3.2.3: on a normal stop or emergency shutdown the gas is shut off no later than the ignition source – the ignition can never be cut while gas is still admitted.',
        'Everllence ME-GI: a Diesel-cycle engine with direct gas injection; pilot oil can be as low as 1.5 % of the energy at 100 % load for some bore sizes. Otto-cycle (low-pressure) two-stroke engines also exist.']) + NOTE
    ],
    ['gvu', '🧯', 'Gas valve unit & safety', () =>
      F2() +
      L([
        'Master gas fuel valve (IGF 9.4.2–9.4.3): automatic, outside the machinery space, in series with a manual stop valve; closes when the safety system acts; operable from the bridge, the engine control room and escape routes.',
        'Double block and bleed (IGF 9.4.4–9.4.6): for every gas consumer; two fail-to-close block valves and a fail-to-open bleed valve; also used for a normal stop.',
        'Manual isolation (IGF 9.4.8): one manual shutdown valve upstream of the double block and bleed for safe isolation during maintenance on the engine.',
        'Combined functions (IGF 9.4.9): for one engine, or where each engine has its own master valve, the master valve and the double block and bleed may be combined. The Everllence gas valve train can act as the master gas valve, subject to class approval.',
        'Double-wall pipe ventilation (IGF 9.6.1): at least 30 air changes per hour – may be 10 if the duct is filled with nitrogen automatically on gas detection; fan motors must meet the area’s explosion protection.',
        'Gas detection (IGF 15.8.6–15.8.9): alarm at 20 % LEL; safety system at 40 % LEL on two detectors. In ventilated ducts around gas pipes in the machinery space: alarm at 30 % LEL, safety system at 60 % LEL. Alarms on the bridge or in a continuously manned control station; detection continuous without delay.',
        'Ventilation (IGF 15.10): any loss of the required ventilation gives an alarm; in an ESD-protected machinery space it activates the safety system.']) +
      H('IGF Table 1 – what shuts the gas off (engine side)') +
      TB(['Event', 'Action'], [
        ['Gas in duct inside machinery space, 30 % LEL', 'Alarm'],
        ['Gas in that duct, 60 % LEL on two detectors', 'Alarm + gas supply to the machinery space shut off'],
        ['Loss of ventilation in that duct', 'Alarm + gas supply shut off'],
        ['Gas in ESD-protected machinery space, 20 % LEL', 'Alarm'],
        ['Gas in ESD-protected space, 40 % LEL on two detectors', 'Alarm + gas shut off + non-certified electrical equipment disconnected'],
        ['Loss of ventilation in ESD-protected space', 'Alarm + gas supply shut off'],
        ['Abnormal gas pressure in supply pipe', 'Alarm'],
        ['Failure of valve control actuating medium', 'Alarm + double block and bleed close (time delay as needed)'],
        ['Automatic shutdown of engine', 'Alarm + double block and bleed close'],
        ['Manual emergency shutdown of engine', 'Alarm + gas supply shut off']]) +
      '<p class="muted">IGF Code (MSC.391(95)) Table 1, simplified. Footnotes on separate ducts and self-monitoring detectors apply – read the full table.</p>' +
      L(['Zones, Ex protection and certified equipment: ' + A('hazardous.html', 'Hazardous Areas & Ex Equipment') + '.']) + NOTE
    ],
    ['ctl', '🖥️', 'Engine control & sensors', () =>
      F4() +
      L([
        'IGF 10.3.1.5: for engines with ignition systems, correct operation of the ignition on each unit is verified before gas is admitted.',
        'IGF 10.3.1.6: a means to monitor and detect poor combustion or misfiring is required.',
        'IGF 10.3.1.7: if the engine starts on gas and no combustion is detected within an engine-specific time after the fuel valve opens, the valve shuts automatically and unburnt mixture is purged from the exhaust.',
        'IGF 10.3.1.1 / 10.2: explosion relief on the exhaust system; pressure relief where an ignitable mixture can collect, e.g. air inlet manifolds and scavenge spaces.',
        'IGF 10.3.1.4: where gas can leak into lube oil or cooling water, it is extracted after the engine and vented to a safe place.',
        'Wärtsilä UNIC: an embedded engine management system for start/stop, safety, fuel management, speed/load, charge air, cooling and combustion – with cylinder balancing and combustion control for gas engines.',
        'Everllence ME-GI: the gas valve train is controlled by the Engine Control System; the window valve can cut out one cylinder on gas.']) +
      H('ETO checks') + L([
        'Read the engine control system’s per-cylinder pages – the cylinder that keeps tripping the engine to oil usually stands out.',
        'Sensor faults (open circuit, short, noisy signal) can themselves block or trip gas mode: check connectors, cable screens and earthing at the sensor and the control unit.',
        'Gas pressure transmitters, valve position feedback and solenoids on the gas valve unit are inputs to the gas logic – a stuck feedback switch looks like a valve fault.',
        'Use only the maker’s tools and test procedures for engine sensors; record what you change.']) + GP +
      L(['See also ' + A('meelec.html', 'Electronically Controlled Engines') + ' and ' + A('mesensors.html', 'Engine Sensors & Instrumentation') + '.']) + NOTE
    ],
    ['faults', '🔧', 'Trips, faults & ETO checks', () =>
      F3() +
      TB(['Symptom', 'Look at first'], [
        ['Engine trips from gas to liquid fuel', 'Alarm list: gas pressure, gas detection, ventilation, valve feedback, combustion / misfire, engine shutdown'],
        ['Will not transfer to gas', 'Gas mode permissions in the control system: gas pressure ready, valves tested, ventilation running, no active gas alarm'],
        ['Gas alarm in double-wall pipe', 'Treat as a real leak first; check the ventilation fan and the detector in the vent outlet'],
        ['Loss of ventilation alarm', 'Fan motor and starter, flow / pressure switch, dampers'],
        ['Block or bleed valve fault', 'Solenoid, control air, position switches – valves fail safe on loss of power or air'],
        ['Gas detector fault', 'Supply, signal loop, calibration status – test gas per maker']]) + GP +
      L([
        'IGF 15.11.1: after an automatic gas shut-off, do not reopen until the reason is found and precautions are taken; a notice is posted at the shut-off valve station.',
        'IGF 15.11.2: after a leak shutdown, gas is not used until the leak is found and dealt with.',
        'IGF 15.11.3: a permanent sign in the engine room forbids heavy lifting that could damage the gas pipes while running on gas.',
        'IGF 15.11.4: gas compressors, pumps and the fuel supply can be stopped remotely from the bridge, cargo control room, safety centre, engine control room, fire control station and next to the fuel preparation room exit.',
        'IGF 15.8.5: gas detection is designed, installed and tested to a recognised standard.']) +
      H('Related guides') + L([
        A('esd.html', 'Emergency Shutdown – ESD') + ' – shutdown levels and executive actions.',
        A('firegas.html', 'Fire & Gas Systems') + ' – gas detectors, voting and calibration.',
        A('hazardous.html', 'Hazardous Areas & Ex Equipment') + ' – Ex equipment around gas pipes.',
        A('mesafety.html', 'Engine Safety & Alarm System') + ' – shutdowns and slowdowns.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () => '<p>Public sources used to check the facts in this guide. Links open the publisher’s own page in a new tab; pages can move or change. The IGF Code, class rules and the engine maker’s manuals always come first.</p><ol class="srcs">' +
      [['https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/MSCResolutions/MSC.391(95).pdf', 'IMO Resolution MSC.391(95) – IGF Code: 2.2.9, 9.4 (master valve, double block and bleed), 9.6 (double-wall pipes), 10.3 (engines), 15.8–15.11 and Table 1'],
        ['https://man-es.com/applications/projectguides/2stroke/content/199166780.pdf', 'Everllence – ME-GIE project guide, 7.07 Fuel gas supply (gas valve train, double block and bleed, nitrogen purging, double-wall piping)'],
        ['https://man-es.com/marine/products/two-stroke-engines/me-gi', 'Everllence – ME-GI engine (Diesel principle, window valve cylinder cut-out, pilot oil energy fraction)'],
        ['https://www.wartsila.com/docs/default-source/energy-docs/technology-products/brochures/gas-and-multi-fuel-power-plants.pdf', 'Wärtsilä – Gas and multi-fuel power plants (SG, DF and GD engine principles)'],
        ['https://www.wartsila.com/insights/article/the-wartsila-gas-valve-unit-enclosed-design-gvu-ed-for-marine-applications', 'Wärtsilä – Gas Valve Unit, Enclosed Design (pressure control, block and bleed, inerting)'],
        ['https://www.wartsila.com/services-catalogue/engine-services-4-stroke/wartsila-unic-engine-control-system-for-energy/1000', 'Wärtsilä – UNIC engine control system (functions, cylinder balancing and combustion control)']]
        .map(([u, t]) => `<li><a href="${u}" target="_blank" rel="noopener">${esc(t)} ↗</a></li>`).join('') +
      '</ol>'
    ]
  ];
  ETO.page({
    title: 'Dual-Fuel & Gas Engines (Guide)', icon: '🔥', accent: '#92400e',
    subtitle: 'Gas mode and diesel mode, the gas valve unit and double block and bleed, gas detection and ventilation, combustion monitoring and gas trips – with ETO checks.',
    refs: ['IGF Code (MSC.391(95))', 'Everllence ME-GI', 'Wärtsilä DF / GVU / UNIC'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
