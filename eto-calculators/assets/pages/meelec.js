(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const NOTE = '<p>General guidance for ETOs, using the MAN B&W / Everllence ME-C engine as the worked example (“ME engine” on this page means ME-C; the ME-B is different – see the table in the first section). Unit names, pressures and procedures differ between makers and engine generations – the engine maker’s manuals and the ship’s safety management system always govern.</p>';
  const GP = '<p class="muted"><b>General practice:</b> the points in this list are common practice, not taken from one rule or maker’s manual – your system’s manuals govern.</p>';
  const RED = '#dc2626', GRN = '#16a34a', HY = '#7c3aed', FU = '#d97706';
  const box = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="color-mix(in srgb,${c} 12%,var(--card))" stroke="${c}"/>`;
  const st = (t, sub, c) => box(40, 290, 720, 50, c) + ETO.D.t(400, 310, t, 'lb') + ETO.D.t(400, 329, sub, 'bs');
  const ar = (pts, c = 'var(--ink-2)', dash = '') => `<polyline points="${pts}" fill="none" stroke="${c}" stroke-width="2.4" ${dash ? 'stroke-dasharray="6 4"' : ''} marker-end="url(#ah)"/>`;
  const ln = (pts, c = 'var(--ink-2)', dash = '') => `<polyline points="${pts}" fill="none" stroke="${c}" stroke-width="2.4" ${dash ? 'stroke-dasharray="6 4"' : ''}/>`;

  // ---------- Figure 1: camshaft vs electronic ----------
  const F1 = () => { const D = ETO.D;
    const s = D.t(200, 26, 'Camshaft engine (e.g. MC)', 'lb') + D.t(600, 26, 'Electronic engine (e.g. ME-C)', 'lb') +
      `<line x1="400" y1="12" x2="400" y2="340" stroke="var(--ink-2)" stroke-dasharray="3 5" opacity=".5"/>` +
      // left
      D.box(40, 290, 120, 44, 'Crankshaft', '', 'k1') + ar('100,290 100,262') +
      D.box(40, 218, 120, 44, 'Chain drive', '', 'k2') + ar('100,218 100,190') +
      D.box(40, 146, 120, 44, 'Camshaft', 'with cams', 'k3') +
      ln('160,168 190,168') + D.dot(190, 168) + ar('190,168 190,82 216,82') + ar('190,168 190,206 216,206') +
      D.box(218, 60, 140, 46, 'Fuel pump', '→ fuel valves', 'k4') +
      D.box(218, 184, 140, 46, 'Exhaust actuator', '→ exhaust valve', 'k5') +
      D.box(218, 280, 140, 46, 'Governor', 'sets fuel index', 'k6') + ar('358,303 378,303 378,83 360,83') + D.t(372, 140, 'index', 'bs', 'end') +
      // right
      D.box(430, 290, 150, 44, 'Tacho system', 'crank position', 'r1') + ar('505,290 505,252', 'var(--ink-2)', 1) +
      D.box(430, 200, 150, 50, 'Engine control', 'system (ECU · CCU)', 'r2') + ar('580,225 618,225', 'var(--ink-2)', 1) +
      D.box(620, 290, 150, 44, 'Hydraulic power', 'supply (HPS)', 'r3') + ar('695,290 695,252', HY) +
      D.box(620, 200, 150, 50, 'HCU per cylinder', 'FIVA / ELFI · ELVA', 'r4') +
      ln('695,200 695,176', HY) + D.dot(695, 176) + ar('695,176 644,176 644,152', HY) + ar('695,176 744,176 744,152', HY) +
      D.box(600, 104, 88, 48, 'Fuel', 'booster', 'r5') + D.box(700, 104, 88, 48, 'Exhaust', 'actuator', 'r6') +
      D.t(644, 92, '→ fuel valves', 'bs') + D.t(744, 92, '→ exhaust valve', 'bs') +
      `<line x1="430" y1="52" x2="458" y2="52" stroke="${HY}" stroke-width="2.4"/>` + D.t(464, 56, 'hydraulic oil', 'bs', 'start') +
      `<line x1="430" y1="72" x2="458" y2="72" stroke="var(--ink-2)" stroke-width="2.4" stroke-dasharray="6 4"/>` + D.t(464, 76, 'signal', 'bs', 'start');
    return ETO.fig({ id: 'mec', title: 'Camshaft engine vs. electronically controlled engine', w: 800, h: 346, minw: 640, svg: s,
      keys: {
        k1: ['Crankshaft', 'On a camshaft engine it drives everything that sets the timing.'], k2: ['Chain drive', 'Turns the camshaft at engine speed (two-stroke). Omitted on the ME-C engine (MAN). The ME-B keeps a chain-driven camshaft for the exhaust valves (Everllence).'],
        k3: ['Camshaft', 'Fixed cam shapes set when fuel is injected and when the exhaust valve opens. “A mechanical cam is fixed once made” (MAN).'],
        k4: ['Fuel injection pump', 'Cam-driven; its pressure rises with speed. Omitted on ME-C and ME-B engines – a hydraulic fuel booster replaces it (Everllence).'], k5: ['Exhaust valve actuator', 'Cam-driven on the MC engine – and still on the ME-B, where a timing piston and control valve set the closing time (Everllence).'],
        k6: ['Governor', 'Moves the fuel pump index via the regulating shaft. On ME-C and ME-B engines the governor function is in the engine control system (Everllence).'],
        r1: ['Tacho system', 'Crankshaft position sensors tell the controllers the exact crank angle – this replaces the camshaft as the timing reference.'],
        r2: ['Engine control system', 'Computers decide injection timing, pressure and profile, exhaust valve timing, start and reversing, governor function and cylinder lubrication (MAN / Everllence).'],
        r3: ['Hydraulic power supply', 'Pressurises filtered lube oil for the actuators – about 300 bar on current engines (Everllence).'],
        r4: ['Hydraulic cylinder unit', 'One per cylinder, with accumulators and the electronic valves that drive the fuel booster and exhaust actuator.'],
        r5: ['Fuel oil pressure booster', 'Hydraulic piston drives a fuel plunger – replaces the cam-driven fuel pump.'], r6: ['Exhaust valve actuator', 'Hydraulic oil opens the valve; an air spring closes it.'] } }); };

  // ---------- Figure 2: control network layout ----------
  const F2 = () => { const D = ETO.D;
    const up = ['MOP-A', 'MOP-B', 'EICU-A', 'EICU-B', 'ECU-A', 'ECU-B'];
    const dn = ['ACU 1', 'ACU 2', 'ACU 3', 'CCU 1', 'CCU 2', 'CCU 3', 'CCU 4', 'CCU 5', 'CCU 6', 'LOP'];
    const ux = i => 20 + i * 122, dx = i => 20 + i * 76;
    const kU = ['mop', 'mop', 'eicu', 'eicu', 'ecu', 'ecu'], kD = ['acu', 'acu', 'acu', 'ccu', 'ccu', 'ccu', 'ccu', 'ccu', 'ccu', 'lop'];
    const s = D.box(250, 10, 230, 36, 'AMS · remote control · safety', '', 'ext') +
      ar('319,70 319,48', 'var(--ink-2)', 1) + ar('441,70 441,48', 'var(--ink-2)', 1) +
      up.map((n, i) => D.box(ux(i), 70, 110, 44, n, '', kU[i], '') + ln(`${ux(i) + 55},114 ${ux(i) + 55},164`) + D.dot(ux(i) + 55, 150) + D.dot(ux(i) + 55, 164)).join('') +
      D.hs('net', `<line x1="20" y1="150" x2="760" y2="150" stroke="${GRN}" stroke-width="3"/><line x1="20" y1="164" x2="760" y2="164" stroke="#0ea5e9" stroke-width="3"/>`) +
      D.t(764, 154, 'A', 'lb', 'start') + D.t(764, 168, 'B', 'lb', 'start') +
      dn.map((n, i) => D.box(dx(i), 200, 66, 44, n, '', kD[i]) + ln(`${dx(i) + 33},200 ${dx(i) + 33},150`) + D.dot(dx(i) + 33, 150) + D.dot(dx(i) + 33, 164)).join('') +
      D.box(480, 292, 200, 40, 'Tacho system', 'crankshaft position sensors', 'tc') +
      ln('580,292 580,266', 'var(--ink-2)', 1) + ln('281,266 661,266', 'var(--ink-2)', 1) + D.dot(580, 266) +
      [281, 357, 433, 509, 585, 661].map(x => ln(`${x},266 ${x},244`, 'var(--ink-2)', 1) + D.dot(x, 266)).join('') +
      D.t(360, 288, 'crank angle to the CCUs', 'bs');
    return ETO.fig({ id: 'men', title: 'ME engine control system – units on a double network (6-cylinder example)', w: 800, h: 340, minw: 680, svg: s,
      keys: {
        ext: ['Ship systems', 'The EICUs are the interface to the alarm and monitoring system (AMS), remote control system and safety system (Everllence 5.16).'],
        mop: ['MOP-A / MOP-B', 'Main operating panels in the ECR – redundant operator interfaces to the ECS (Everllence). An EMS MOP PC also shows status and history, with a managed switch and VPN router with firewall.'],
        eicu: ['EICU (engine interface control unit)', 'Two units in the ECR (Everllence 5.16).'],
        ecu: ['ECU (engine control unit)', 'Two units; one is a hot stand-by for the other (MAN). Engine-level functions such as speed control, running modes and start sequence.'],
        acu: ['ACU (auxiliary control unit)', 'Control auxiliaries such as the hydraulic pumps and auxiliary blowers; the functions are divided between three units for redundancy (MAN project guide).'],
        ccu: ['CCU (cylinder control unit)', 'One per cylinder: drives that cylinder’s fuel injection (FIVA / ELFI) and exhaust valve, starting air valve and cylinder lubricator. If a CCU fails, only its cylinder is cut out (MAN project guide).'],
        lop: ['LOP (local operating panel)', 'Local control on the engine (MAN).'],
        net: ['Network A and B', 'The controllers are connected by a double network – the operating panels have dual Arcnet connections (Everllence 5.16). Drawn here as two lines with every unit on both.'],
        tc: ['Tacho system', 'Crankshaft position sensors (MAN). MAN ME engines use two redundant sets, A and B – see ' + A('mesensors.html', 'Engine Sensors') + '.'] } }); };

  // ---------- Figure 3: injection cycle (stepper) ----------
  const F3 = () => { const D = ETO.D;
    const pist = (y1, y2) => `<rect x="372" y="${y1}" width="76" height="34" rx="3" fill="color-mix(in srgb,${HY} 22%,var(--card))" stroke="var(--ink-2)" stroke-width="1.6"/><rect x="397" y="${y2}" width="26" height="${y1 - y2}" fill="color-mix(in srgb,${FU} 30%,var(--card))" stroke="var(--ink-2)" stroke-width="1.4"/>`;
    const s = D.box(30, 40, 120, 46, 'Tacho', 'crank angle', 'tc') + `<polyline class="w" data-p="t" points="90,86 90,138" stroke-dasharray="6 4"/>` +
      D.box(30, 140, 120, 50, 'CCU', 'cylinder control', 'cc') + `<polyline class="w" data-p="c" points="150,165 208,165" stroke-dasharray="6 4"/>` +
      D.box(205, 40, 100, 46, 'Accumulator', 'from HPS', 'ac') + `<polyline class="w" data-p="h" points="255,86 255,138"/>` +
      D.box(205, 140, 100, 50, 'FIVA / ELFI', 'valve', 'fv') + `<polyline class="w" data-p="h" points="305,175 336,175 336,252 400,252"/>` +
      `<polyline points="255,190 255,240" fill="none" stroke="var(--ink-2)" stroke-width="2" stroke-dasharray="2 4"/>` + D.t(262, 236, 'to drain', 'bs', 'start') +
      D.hs('bo', `<rect x="360" y="60" width="100" height="200" rx="8" fill="none" stroke="var(--ink-2)" stroke-width="2.4"/>`) + D.t(410, 278, 'fuel booster', 'bs') +
      `<g data-v="pd">${pist(206, 122)}</g><g data-v="pu">${pist(176, 92)}</g>` +
      `<polyline points="460,140 540,140" fill="none" stroke="${FU}" stroke-width="2.4"/>` + D.t(510, 132, 'fuel in', 'bs') + D.t(512, 158, '(low pressure)', 'bs') +
      `<polyline class="w" data-p="f" points="410,60 410,40 640,40 640,48"/>` + D.t(520, 34, 'high-pressure fuel pipe', 'bs') +
      D.box(590, 48, 100, 46, 'Fuel valve', 'spring-closed', 'fl') +
      D.hs('cy', `<rect x="560" y="110" width="160" height="150" rx="6" fill="color-mix(in srgb,var(--accent) 6%,var(--card))" stroke="var(--ink-2)" stroke-width="2"/>`) + `<line x1="640" y1="94" x2="640" y2="112" stroke="var(--ink-2)" stroke-width="3"/>` + D.t(640, 250, 'cylinder', 'bs') +
      `<g data-v="spray"><path d="M640 114L600 170M640 114L640 178M640 114L680 170" stroke="${FU}" stroke-width="3" fill="none"/></g>` +
      `<g data-v="s1">${st('The tacho system gives the CCU the exact crank angle', 'it replaces the camshaft as the timing reference', GRN)}</g>` +
      `<g data-v="s2">${st('At the calculated angle the CCU signals the FIVA / ELFI valve', 'timing and amount follow the speed / load demand', GRN)}</g>` +
      `<g data-v="s3">${st('The valve lets hydraulic oil from the accumulators into the booster', 'return to drain closed (MAN)', GRN)}</g>` +
      `<g data-v="s4">${st('The hydraulic piston drives the fuel plunger up', 'fuel inlet closes – fuel pressure rises (MAN)', FU)}</g>` +
      `<g data-v="s5">${st('Fuel pressure beats the fuel valve spring → injection', 'early ME: 600–1000 bar, load dependent (MAN)', FU)}</g>` +
      `<g data-v="s6">${st('The CCU switches the valve back: oil to drain, injection ends', 'pistons return, fuel refills the booster (MAN)', GRN)}</g>`;
    return ETO.fig({ id: 'mei', title: 'One fuel injection on an ME engine – step by step', w: 800, h: 350, minw: 640, svg: s,
      steps: [
        { t: 'Crank angle', d: 'Crankshaft position sensors (tacho system) tell the control system where each piston is. Without a camshaft, this signal is the only timing reference – which is why it is duplicated.', live: ['t'], show: ['pd', 's1'] },
        { t: 'Command', d: 'The cylinder control unit (CCU) works out when and how much to inject and sends the signal to the cylinder’s electronic valve (FIVA on newer engines, ELFI on early ones – Everllence).', live: ['t', 'c'], show: ['pd', 's2'] },
        { t: 'Valve opens', d: 'The valve closes the return to drain and lets pressurised hydraulic oil from the accumulators on the hydraulic cylinder unit into the booster’s hydraulic chamber (MAN). The accumulators give the peak flow needed during injection (Everllence).', live: ['c', 'h'], show: ['pd', 's3'] },
        { t: 'Pressure boost', d: 'The large hydraulic piston pushes the small fuel plunger; the fuel inlet closes and fuel pressure rises (MAN). The area ratio is what multiplies the pressure.', live: ['h'], show: ['pu', 's4'] },
        { t: 'Injection', d: 'When the fuel pressure exceeds the spring force in the fuel valve it opens and fuel is injected. The fuel valves are opened by the fuel pressure and closed by a spring (Everllence). Early ME engines: injection pressure 600–1000 bar from a 10 bar supply (MAN paper).', live: ['h', 'f'], show: ['pu', 'spray', 's5'] },
        { t: 'End', d: 'The CCU moves the valve back: the hydraulic oil leaves to drain, the pistons return, and the fuel inlet opens to refill the booster for the next cycle (MAN). Because the valve is proportional, the injection profile and even the number of injections per stroke can be varied (MAN paper).', show: ['pd', 's6'] }],
      keys: {
        tc: ['Tacho system', 'Crankshaft position sensors – redundant A and B sets on MAN ME engines.'], cc: ['CCU', 'One per cylinder; controls that cylinder’s injection, exhaust valve, starting air valve and lubricator.'],
        ac: ['Accumulators', 'On the hydraulic cylinder unit; supplied by the hydraulic power supply; give peak oil flow during injection (Everllence).'],
        fv: ['FIVA / ELFI', 'Electronically controlled multi-way valve for fuel injection (FIVA also controls the exhaust valve on engines with FIVA; ELFI + ELVA on early engines) – Everllence.'],
        bo: ['Fuel oil pressure booster', 'One per cylinder, hydraulically activated (Everllence). Mechanically simpler than the cam-driven fuel pump it replaces (MAN).'],
        fl: ['Fuel valve', 'Two or three per cylinder cover; opened by the high-pressure fuel, closed by a spring (Everllence).'], cy: ['Cylinder', 'Fuel is injected near top dead centre into the hot compressed air.'] } }); };

  // ---------- Figure 4: hydraulic power supply (stepper) ----------
  const F4 = () => { const D = ETO.D;
    const hcu = [0, 1, 2, 3].map(i => D.box(600, 40 + i * 60, 96, 44, 'HCU ' + (i + 1), 'accumulators', 'hc') + `<polyline class="w" data-p="c" points="570,${62 + i * 60} 598,${62 + i * 60}"/>` + D.dot(570, 62 + i * 60) +
      `<polyline points="696,${62 + i * 60} 730,${62 + i * 60}" fill="none" stroke="var(--ink-2)" stroke-width="2" stroke-dasharray="2 4"/>` + D.dot(730, 62 + i * 60)).join('');
    const s = D.box(20, 150, 120, 50, 'Main lube', 'oil system', 'lo') + `<polyline class="w" data-p="c" points="140,175 176,175"/>` +
      D.box(178, 150, 140, 50, 'Filters', 'auto + redundancy', 'fi') + `<polyline class="w" data-p="c" points="318,175 336,175"/>` + D.dot(336, 175) +
      `<polyline class="w" data-p="m" points="336,175 336,92 358,92"/>` + `<polyline class="w" data-p="e" points="336,175 336,252 358,252"/>` +
      D.box(360, 68, 176, 48, 'Engine-driven pumps', 'via step-up gear', 'mp', 'm') +
      D.box(360, 228, 176, 48, 'Electric start-up pumps', 'motors from the switchboard', 'ep', 'e') +
      `<polyline class="w" data-p="m" points="536,92 570,92"/>` + `<polyline class="w" data-p="e" points="536,252 570,252"/>` +
      `<polyline class="w" data-p="c" points="570,62 570,252"/>` + D.dot(570, 92) + D.dot(570, 252) + D.t(560, 178, '≈ 300 bar', 'bs', 'end') +
      hcu + `<polyline points="730,62 730,272" fill="none" stroke="var(--ink-2)" stroke-width="2" stroke-dasharray="2 4"/>` + D.t(740, 170, 'return', 'bs', 'start') +
      `<g data-v="s1">${st('Before start: electric start-up pumps build up the hydraulic pressure', 'Everllence / MAN', GRN)}</g>` +
      `<g data-v="s2">${st('Running: the engine-driven pumps take over the supply', 'MAN – variants with all-electric pumps exist', GRN)}</g>`;
    return ETO.fig({ id: 'mhp', title: 'Hydraulic power supply (HPS) – mechanically driven version with electric start-up pumps', w: 800, h: 350, minw: 640, svg: s,
      steps: [
        { t: 'Before start', d: 'Before the engine starts, electrically driven start-up pumps generate the hydraulic pressure needed to work the actuators (MAN). These are motor loads the ETO looks after: starters, interlocks and the pressure signals to the control system.', live: ['c', 'e'], show: ['s1'] },
        { t: 'Running', d: 'After start, the engine-driven pumps (driven from the crankshaft via a step-up gear) take over the supply (MAN, Everllence). Other versions use electrically driven combined main and start-up pumps; the pressure is approximately 300 bar (Everllence).', live: ['c', 'm'], show: ['s2'] }],
      keys: {
        lo: ['Main lube oil system', 'The HPS uses the engine’s own lube oil, filtered and pressurised (Everllence).'],
        fi: ['Filters', 'Early ME engines: self-cleaning 10 µm filter and a 25 µm redundancy filter (MAN paper). Clean oil matters – the electronic valves have fine clearances.'],
        mp: ['Engine-driven pumps', 'Axial piston pumps, flow controlled by the integrated control system (MAN). On the early design three were fitted, but only two are needed for operation (MAN paper).'],
        ep: ['Electric start-up pumps', 'Build up pressure before start (MAN). On some engines they also act as back-up pumps (Everllence: combined HPS with start-up / back-up pumps).'],
        hc: ['Hydraulic cylinder unit (HCU)', 'One per cylinder, with accumulators; carries the fuel booster and exhaust valve actuator (Everllence). Supplied by double-walled high-pressure piping (MAN). Only four shown.'] } }); };

  const S = [
    ['why', '🖥️', 'Camshaft vs. electronic', () =>
      `<p>Until about 2000 marine engines were mechanically controlled: a camshaft set the timing of fuel injection and exhaust valve opening. Today most new engines are electronically controlled (MAN Basic principles of ship propulsion). For the ETO this means the engine now depends on computers, networks, sensors, solenoid and proportional valves and electric pumps. Part of the <b>Diesel Engines</b> group – see ${A('dieselbasics.html', 'Diesel Engine Basics')} first.</p>` +
      F1() +
      TB(['Function', 'Camshaft engine (MC)', 'Electronic engine (ME-C)', 'Part-electronic engine (ME-B)'], [
        ['Fuel injection', 'Cam-driven fuel pump; pressure depends on speed', 'Hydraulic fuel booster with FIVA / ELFI valve; pressure decoupled from speed', 'Hydraulic fuel booster with ELFI valve; one HCU per two cylinders'],
        ['Exhaust valve', 'Cam-driven actuator', 'Hydraulic actuator with FIVA / ELVA valve; timing variable', 'Cam-driven piston actuator; closing time controlled'],
        ['Starting air', 'Starting air distributor', 'One solenoid valve per cylinder, timed by the CCU', 'Mechanical starting air distributor (as MC-C)'],
        ['Reversing', 'Cam / distributor change-over', 'Electronic – the control system changes the timing of injection, exhaust valve and starting valves', 'Starting air distributor gives the new firing order and the fuel injection is timed to suit; the exhaust valve gear is not reversed'],
        ['Governor', 'Separate governor and regulating shaft', 'Function inside the engine control system', 'Function inside the engine control system'],
        ['Cylinder lubrication', 'Mechanical lubricator', 'Alpha lubricator controlled by the CCU from tacho signal and fuel index', 'Alpha lubricators on the HCU, controlled by the engine control system']]) +
      '<p class="muted">From the MAN paper “ME Engines – the New Generation of Diesel Engines”, the Everllence ME-C engine description (sections 1.06, 9.02) and the Everllence ME-B Mark 9 engine description (1.06).</p>' +
      L([
        'Parts omitted on the ME-C engine: chain drive, camshaft with cams, roller guides, fuel injection pumps, exhaust valve actuators (cam type), starting air distributor, governor, regulating shaft, mechanical cylinder lubricator (MAN).',
        'The ME-B is only partly camshaft-less: a light camshaft driven by a chain drive works the exhaust valves, and a mechanical starting air distributor (the same as on MC-C engines) times the starting air. Fuel injection, governor and cylinder lubrication are electronic; the HPS is electrically driven (two motor-driven pumps at 300 bar) and one HCU serves two cylinders (Everllence ME-B description).',
        'Replaced by: hydraulic power supply (HPS), hydraulic cylinder units (HCU), the engine control system (ECS) and a crankshaft position sensing system (MAN).',
        'Why: injection timing, pressure and profile and exhaust valve timing can be optimised while running; the injection pressure is decoupled from engine speed, so it can stay high over the whole load range (MAN Basic principles).',
        'Other makers do it differently – WinGD X engines use an electronically controlled common-rail system with fuel and servo-oil rails, controlled by the UNIC system (WinGD).']) + NOTE
    ],
    ['ecs', '🕸️', 'Control system architecture', () =>
      F2() +
      TB(['Unit', 'Where', 'What it does'], [
        ['MOP-A / MOP-B', 'ECR', 'Redundant operator panels for the ECS (Everllence)'],
        ['EICU ×2', 'ECR (cabinet)', 'Interface to alarm & monitoring, remote control and safety systems (Everllence)'],
        ['ECU ×2', 'Engine room', 'Engine functions; one in hot stand-by (MAN)'],
        ['ACU ×3', 'Engine room', 'Auxiliaries – e.g. hydraulic pumps, auxiliary blowers; split over three units (MAN)'],
        ['CCU ×1 per cylinder', 'On / near engine', 'Injection, exhaust valve, starting valve, lubricator for its cylinder (MAN, Everllence)'],
        ['LOP', 'On engine', 'Local operating panel (MAN)']]) +
      L([
        'Design principle: no single failure of anything shall make the engine inoperative, so all essential computers have a hot stand-by (MAN paper).',
        'All the control units are the same hardware – a multi-purpose controller – and adapt to the function of the location where they are installed, including when replaced by a spare (MAN paper). The same controllers are used in the gas extension of ME-GI engines (Everllence 16.00).',
        'One CCU per cylinder: a CCU failure cuts out only its own cylinder; the engine keeps running on the others (MAN project guide).',
        'The operating panels have dual Arcnet network connections; the ECR also has a managed switch and VPN router with firewall for the engine management PC (Everllence 5.16).',
        'Power supplies: follow the engine maker’s wiring diagrams – the ECS is supplied as required for an essential service with its own redundancy (see ' + A('upsguide.html', 'UPS & Battery Systems') + ' for the general principles).']) +
      GP.replace('this list', 'the last point of this list') + NOTE
    ],
    ['hyd', '🛢️', 'Hydraulics & actuators', () =>
      F4() + F3() +
      TB(['Part', 'Opened / moved by', 'Closed / returned by'], [
        ['Fuel valve', 'High-pressure fuel from the booster', 'Spring'],
        ['Exhaust valve', 'Hydraulic oil via FIVA / ELVA and the actuator', 'Air spring'],
        ['Starting air valve', 'Control air via a solenoid valve per cylinder, timed by the CCU', 'Spring'],
        ['Fuel booster pistons', 'Hydraulic oil via FIVA / ELFI', 'Oil released to drain; fuel supply pressure']]) +
      '<p class="muted">Everllence ME engine description (1.06) and MAN paper.</p>' +
      L([
        'FIVA = fuel injection and valve actuation; ELFI = electronic fuel injection (proportional) valve; ELVA = electronic exhaust valve actuator (on-off) – the last two on early engines (MAN paper, Everllence).',
        'The cylinder lubricator (Alpha lubricator) sits on the HCU, uses the servo oil as driving force and is controlled by the CCU from the tacho signal and fuel index (Everllence 9.02, MAN paper).',
        'The electrical side the ETO meets: valve coils and their cables and plugs, hydraulic pressure sensors, start-up pump motors and starters, the tacho sensors, the control units and their supplies and networks.',
        'High-pressure hydraulic and fuel pipes are double-walled; treat any work on the HCU as hydraulic work at about 300 bar – pressure must be off and the maker’s procedure followed.']) +
      GP.replace('this list', 'the last point of this list') + NOTE
    ],
    ['faults', '🔧', 'Faults & ETO checks', () =>
      H('Case: Savannah Express (MAIB report 2006)') +
      '<p>In July 2005 the 94 483 gt container ship <i>Savannah Express</i>, with a new ME engine, lost astern power and hit a linkspan at Southampton. Three of the four hydraulic pressure sensors had failed in the previous two months and no spares were available; the chief engineer understood they were for indication only. When the last sensor failed the engine stopped. The engineers then disabled an electronic control system so a back-up system would take over – this left too little hydraulic power to run astern. The chief engineer and the electrical engineer had not attended the maker’s course, and the chief engineer did not know about the maker’s 24-hour hotline. MAIB concluded that more electrified engine control needs better, type-specific training (MAIB).</p>' +
      L([
        'A sensor on an electronic engine may be part of the control, not only indication – check in the maker’s documentation before accepting a failed sensor, and keep spares on board.',
        'Know which failures are covered by redundancy (alarm, engine keeps running) and which reduce what the engine can do – and tell the bridge before manoeuvring.',
        'Never bypass or disable part of the control system to “get going” without the maker’s instruction – use the maker’s hotline.',
        'Network, tacho, controller and hydraulic-pressure alarms are the typical ETO alarms: check both sides of a redundant pair (A / B) and fix a single failure promptly – the redundancy is then gone.',
        'When replacing a control unit, use the maker’s procedure; the spare takes over the function of its location (MAN paper) – check the unit identity / address and run the required tests afterwards.',
        'Keep backups and records of parameters and software versions as the maker requires; log every alarm and action.',
        'Attend the type-specific training for the engine you sail with.']) +
      GP.replace('this list', 'the last six points of this list') +
      H('Related guides') + L([
        A('mesensors.html', 'Engine Sensors & Instrumentation') + ' – tacho, pickups, pressure sensors.',
        A('meremote.html', 'Main Engine Remote Control') + ' – bridge and ECR control, start and reverse.',
        A('mesafety.html', 'Engine Safety & Alarm System') + ' – slowdowns and shutdowns.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () => '<p>Public sources used to check the facts in this guide. Links open the publisher’s own page in a new tab; pages can move or change. The engine maker’s manuals always come first.</p><ol class="srcs">' +
      [['https://www.everllence.com/applications/projectguides/2stroke/content/199078711.pdf', 'Everllence – ME Engine description, General (project guide 1.06, 70-50ME-C8): HPS ≈ 300 bar, HCU, FIVA / ELFI / ELVA, valves, reversing'],
        ['https://man-es.com/applications/projectguides/2stroke/content/199012084.pdf', 'Everllence – ME-B Mark 9 Engine description (project guide 1.06): camshaft and chain drive for the exhaust valves, starting air distributor, one HCU per two cylinders, reversing'],
        ['https://man-es.com/applications/projectguides/2stroke/content/199155030.pdf', 'Everllence – 5.16 Components for engine control system (EICU, MOP-A / B, EMS PC, network)'],
        ['https://www.man-es.com/applications/projectguides/2stroke/content/199134790.pdf', 'Everllence – 16.00 Dual-fuel engine control system (ME-ECS functions, multi-purpose controllers)'],
        ['https://www.man-es.com/applications/projectguides/2stroke/content/1983889015.pdf', 'MAN Energy Solutions – 9.02 Alpha cylinder lubrication system (CCU control)'],
        ['https://ingmarz.com/El%20contr%20engine.pdf', 'MAN B&W Diesel – “ME Engines – the New Generation of Diesel Engines” (technical paper; copy hosted by ingmarz.com)'],
        ['https://assets.publishing.service.gov.uk/media/547c708fe5274a428d0000ab/Savannah_Express.pdf', 'MAIB – Report on the investigation of the engine failure of Savannah Express (2006)'],
        ['https://www.wingd.com/en/technology-innovation/engine-technology/engine-design/injection-technology/', 'WinGD – Injection technology (common rail, X engines)']]
        .map(([u, t]) => `<li><a href="${u}" target="_blank" rel="noopener">${esc(t)} ↗</a></li>`).join('') +
      '</ol><p class="muted">The ACU / CCU redundancy statements come from the MAN project guide section “Units, layout and interfaces”, which is no longer online.</p>'
    ]
  ];
  ETO.page({
    title: 'Electronically Controlled Engines (Guide)', icon: '🖥️', accent: '#92400e',
    subtitle: 'Camshaft vs. electronic engines, the ME control system and its redundant network, hydraulic power supply, fuel injection step by step, and the faults ETOs meet.',
    refs: ['MAN / Everllence ME documentation', 'MAIB Savannah Express report', 'WinGD'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
