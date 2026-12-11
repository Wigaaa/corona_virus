(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const X = (u, t) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}&nbsp;↗</a>`;
  const NOTE = '<p>Knowledge guide for ETOs. Work on a boiler and its burner follows the ship’s safety management system, permit-to-work and isolation procedures, under the chief engineer’s direction. The boiler maker’s manual, the class rules and the flag state rules for your ship govern.</p>';
  const GP = '<p class="muted"><b>General practice:</b> the points in this list are common practice, not taken from one rule or maker’s manual – your boiler’s manuals govern.</p>';
  const DNV = 'DNV Pt.4 Ch.7 (2012 ed., amended 2013)';
  const RED = '#dc2626', GRN = '#16a34a', AMB = '#d97706', BLU = '#2563eb';
  const ac = (pts, c = 'var(--ink-2)', dash = '', w = 2.2) => `<polyline points="${pts}" fill="none" stroke="${c}" style="color:${c}" stroke-width="${w}" ${dash ? 'stroke-dasharray="6 4"' : ''} marker-end="url(#ah)"/>`;
  const ln = (pts, c = 'var(--ink-2)', w = 2.2, dash = '') => `<polyline points="${pts}" fill="none" stroke="${c}" stroke-width="${w}" ${dash ? 'stroke-dasharray="6 4"' : ''}/>`;
  const msg = (y, t, sub, c) => `<rect x="40" y="${y}" width="720" height="46" rx="8" fill="color-mix(in srgb,${c} 12%,var(--card))" stroke="${c}"/>` + ETO.D.t(400, y + 19, t, 'lb') + ETO.D.t(400, y + 37, sub, 'bs');

  // ---------- Figure 1: burner sequence – timing chart (stepper) ----------
  const F1 = () => { const D = ETO.D;
    const X0 = 150, CW = 124, cx = i => X0 + i * CW;
    const PH = [['Pre-purge', 'air only', 'pp'], ['Ignition', 'igniter + low fuel', 'ig'], ['Main flame', 'flame proven', 'mf'], ['Run', 'modulating', 'rn'], ['Stop', 'post-purge', 'st']];
    const ROWS = [['Fan / air', 100], ['Igniter', 140], ['Fuel valve', 180], ['Flame signal', 220]];
    const bar = (x1, x2, y, p, h = 18) => `<rect class="blk" data-p="${p}" x="${x1}" y="${y - h / 2}" width="${x2 - x1}" height="${h}" rx="4"/>`;
    let s = PH.map(([t, sub, k], i) => D.box(cx(i) + 4, 18, CW - 8, 46, t, sub, k, 'p' + (i + 1))).join('') +
      ROWS.map(([t, y]) => D.t(20, y + 4, t, 'lb', 'start') + ln(`${X0},${y} ${cx(5)},${y}`, 'var(--line-2)', 1)).join('') +
      [1, 2, 3, 4].map(i => ln(`${cx(i)},72 ${cx(i)},236`, 'var(--line-2)', 1)).join('');
    s += [0, 1, 2, 3, 4].map(i => bar(cx(i) + 2, cx(i + 1) - 2, 100, 'p' + (i + 1))).join('') +
      bar(cx(1) + 2, cx(2) - 2, 140, 'p2') +
      bar(cx(1) + 62, cx(2), 180, 'p2', 10) + bar(cx(2), cx(4) - 2, 180, 'p3 p4') +
      bar(cx(1) + 80, cx(2), 220, 'p2') + bar(cx(2), cx(4) - 2, 220, 'p3 p4') +
      D.t(cx(0) + CW / 2, 124, '≥ 15 s full air', 'bs') + D.t(cx(1) + 62, 164, 'spark first', 'bs') +
      D.t(cx(1) + 50, 204, 'reduced fuel', 'bs') + D.t(cx(1) + 46, 244, 'safety time', 'bs') + D.t(cx(4) + CW / 2, 124, 'advised', 'bs') +
      ac(`${X0},266 ${cx(5)},266`) + D.t(cx(5), 284, 'time', 'bs', 'end');
    return ETO.fig({ id: 'bbs', title: 'Burner sequence – what the controller switches, phase by phase', w: 790, h: 292, minw: 640, svg: s,
      steps: [
        { t: 'Pre-purge', live: ['p1'], d: `The fan blows air through the furnace and uptake before any fuel, to remove oil vapour that could explode on ignition. ${DNV} Sec.7 A201: at least the greater of 3 × the flue-gas volume or 5 × the furnace volume – met by 15 s at the air flow of the burner’s nominal output. US main-boiler rule (46 CFR 62.35-20): at least 15 s, after at least 25 % of full-load air flow is proven.` },
        { t: 'Ignition', live: ['p2'], d: `The igniter is energised first. DNV Sec.7 A203: fuel is not supplied before the igniter gives enough energy, and ignition is normally at reduced fuel supply. The flame must be proven within the start-up safety time – DNV Table A1: 10 s for burners up to 30 kg/h, 5 s above. No flame → fuel valves close and the burner locks out; DNV A205: no automatic restart until a manual reset.` },
        { t: 'Main flame', live: ['p3'], d: `Flame proven: the igniter stops and the burner goes to main flame. If the flame goes out now, fuel must stop within the operating safety time – DNV Table A1: 1 s above 30 kg/h, 10 s up to 30 kg/h. DNV A205: after a flame failure in operation, a manual reset locally at the control panel is required.` },
        { t: 'Run – modulating', live: ['p4'], d: `The combustion control moves fuel and air together to hold the steam pressure, with an air/fuel ratio that gives reliable, nearly complete combustion (${DNV} Sec.7 B102). The safety trips are watched all the time – see the trip chain drawing.` },
        { t: 'Stop and post-purge', live: ['p5'], d: `The fuel valves close. DNV Sec.7 A206: fuel must be shut off safely during stops and pre-purge – two shut-off devices in series if the fuel stays under pressure. Post-purge after the last burner stops is advised, but it never replaces the next pre-purge (DNV A201 guidance note). US main-boiler rule: after a safety trip the air flow must not rise automatically – post-purge is then under manual control (46 CFR 62.35-20).` }],
      keys: {
        pp: ['Pre-purge', 'Air only, fan at purge air flow, fuel valves closed. DNV also requires a sign at the boiler operating station: “No burner to be fired before the furnace has been properly purged” (Sec.3 A502).'],
        ig: ['Ignition', 'Igniter on, then the fuel valve opens at reduced fuel. The flame relay must see a flame before the start-up safety time ends.'],
        mf: ['Main flame', 'Flame proven – the igniter is switched off and the burner may go to higher firing.'],
        rn: ['Run', 'Modulating firing: the combustion control follows the steam pressure.'],
        st: ['Stop', 'Fuel valves closed; the fan may run on for a post-purge.'] } }); };

  // ---------- Figure 2: safety trip chain (stepper) ----------
  const F2 = () => { const D = ETO.D;
    const Y = 120, C = [150, 250, 350, 450, 550, 650];
    const CT = [['es', 'E-stop', 'manual trip'], ['l1', 'Level lower 1', 'switch'], ['l2', 'Level lower 2', 'if fitted'], ['fn', 'Fan running', 'fan contactor'], ['ps', 'Steam press.', 'higher'], ['fr', 'Flame relay', 'burner control']];
    const P = ['h a b', 'h a b', 'h b', 'h b', 'h b', 'h b', 'h'];
    const xs = [90].concat(C.flatMap(c => [c - 6, c + 6])).concat([700]);
    let s = D.box(10, 92, 80, 56, '24 V DC', 'safety supply', 'sp');
    for (let i = 0; i < 7; i++) s += D.w(`${xs[2 * i]},${Y} ${xs[2 * i + 1]},${Y}`, P[i]);
    const CL = ['m0 m1 m2', 'm0 m2', 'm0 m1 m2', 'm0 m1 m2', 'm0 m1 m2', 'm0 m1'];
    s += C.map((c, i) => D.ct(c, Y, CT[i][0], CT[i][1]) + D.t(c, Y + 46, CT[i][2], 'bs') + `<g data-v="${CL[i]}"><polyline class="w" data-p="${P[i + 1]}" style="stroke-width:5" points="${c - 7},${Y} ${c + 7},${Y}"/></g>`).join('') +
      D.t(400, 26, 'contact bridged = closed (healthy) · red X = open', 'bs') +
      D.box(700, 92, 90, 56, 'Fuel valves', '2 in series', 'sv', 'h') +
      D.w('745,148 745,204 50,204 50,148', 'h') + D.t(400, 222, '0 V return', 'bs') +
      `<g data-v="x1"><path d="M${C[1] - 12} ${Y - 32}L${C[1] + 12} ${Y - 8}M${C[1] + 12} ${Y - 32}L${C[1] - 12} ${Y - 8}" stroke="${RED}" stroke-width="4"/>${D.t(C[1], Y - 38, 'OPEN', 'lb')}</g>` +
      `<g data-v="x2"><path d="M${C[5] - 12} ${Y - 32}L${C[5] + 12} ${Y - 8}M${C[5] + 12} ${Y - 32}L${C[5] - 12} ${Y - 8}" stroke="${RED}" stroke-width="4"/>${D.t(C[5], Y - 38, 'OPEN', 'lb')}</g>` +
      `<g data-v="m0">${msg(240, 'All conditions healthy – fuel valves held open', 'every contact is closed only while its condition is safe', GRN)}</g>` +
      `<g data-v="m1">${msg(240, 'Low-low water: chain open – fuel valves close, boiler shut down with alarm', 'find why the level fell before any reset', RED)}</g>` +
      `<g data-v="m2">${msg(240, 'Flame failure: chain open – burner locked out', 'manual reset locally at the control panel (DNV Sec.7 A205)', RED)}</g>`;
    return ETO.fig({ id: 'bbt', title: 'Boiler safety trip chain – fail-safe, all contacts in series (typical; level lower 2 only if fitted)', w: 800, h: 296, minw: 680, svg: s,
      steps: [
        { t: 'All healthy', live: ['h'], show: ['m0'], d: 'Each contact is closed only while its condition is healthy, so current flows through the whole chain and holds the fuel shut-off valves open. A broken wire or a lost supply also opens the chain and the boiler stops safe – US main-boiler rule lists loss of boiler control power as a trip (46 CFR 62.35-20).' },
        { t: 'Low-low water level', live: ['a'], show: ['x1', 'm1'], d: `The “level lower” switch opens: the chain is broken, the fuel valves close and the boiler shuts down with alarm (${DNV} Sec.7 Table B1). The UK rules require fuel shut-off and an alarm at an attended location on low water level, air supply failure or flame failure for a boiler that is not continuously attended (SI 1998/2514 reg. 65(4)).` },
        { t: 'Flame failure', live: ['b'], show: ['x2', 'm2'], d: 'The flame relay drops out. Fuel stops within the safety time (DNV Sec.7 Table A1) and the burner locks out. DNV Sec.7 A205: after a flame failure in operation, a manual reset locally at the control panel is required – never an automatic restart. UK notice M.1083: purge the furnace and gas passages after any flame failure or ignition failure, however short.' }],
      keys: {
        sp: ['Safety supply', 'The trip chain has its own protected supply. Loss of it must stop the burner, not leave it running unprotected.'],
        es: ['Emergency stop', 'Manual safety trip – a trip condition in the US main-boiler rule (46 CFR 62.35-20). DNV also requires a manual quick-closing fuel shut-off locally at the boiler, which can only be reopened locally (Sec.3 A401).'],
        l1: ['Level lower switch', `The rule baseline: DNV Table B1 – “level low” gives an alarm from a sensor independent of the safety system; “level lower” shuts the boiler down with alarm. One trip from “level lower” is what this DNV table asks for.`],
        l2: ['Level lower switch 2 (if fitted)', 'Some boilers have a second, independent low-low switch in series, so either switch stops the burner – one design in service, described on a personal reference site (Lars Josefsson); not a requirement of the DNV table quoted. Check your boiler’s drawings. For comparison, the US rule for oil-fired main boilers says the low-low trip must allow for normal ship motion and transients (46 CFR 62.35-20).'],
        fn: ['Fan running', 'Combustion air: DNV Table B1 – fan stopped → automatic shutdown with alarm. US main-boiler rule: inadequate air flow is a trip.'],
        ps: ['Steam pressure higher', 'DNV Table B1: steam pressure “higher” → shutdown, where the automatic control does not cover the whole load range from zero load. The safety valves remain the last protection.'],
        fr: ['Flame relay', 'Contact of the burner controller: closed only while the scanner proves a flame (and during the allowed safety time at start). DNV Table B1: failed ignition and/or flame failure → shutdown; each burner has its own monitoring device and shut-off.'],
        sv: ['Fuel shut-off valves', 'Solenoid valves that open only while energised. DNV Sec.7 A206: duplicated (two in series) if the fuel stays under pressure while the burner is off.'] } }); };

  // ---------- Figure 3: burner, flame and scanner (tap) ----------
  const F3 = () => { const D = ETO.D;
    const s = `<rect x="260" y="40" width="480" height="190" rx="10" fill="var(--card)" stroke="var(--ink-2)" stroke-width="2"/>` +
      D.t(600, 66, 'Furnace', 'lb') +
      D.hs('rf', `<rect x="708" y="42" width="30" height="186" fill="color-mix(in srgb,#ea580c 28%,var(--card))" stroke="#ea580c"/>`) + D.t(723, 250, 'refractory', 'bs') +
      ac('680,40 680,12') + D.t(690, 20, 'to uptake', 'bs', 'start') +
      D.box(170, 118, 90, 54, 'Burner', 'air register', 'bn') +
      D.hs('fl', `<path d="M262 132Q400 92 540 145Q400 198 262 158Z" fill="color-mix(in srgb,#f59e0b 45%,var(--card))" stroke="${AMB}" stroke-width="2"/>`) + D.t(430, 150, 'flame', 'bl') +
      D.hs('ig', `<polyline class="w" points="262,166 296,166"/><path d="M296 166l5-6 4 8 5-7" fill="none" stroke="${AMB}" stroke-width="2"/><rect class="hit" x="262" y="154" width="52" height="24"/>`) + D.t(300, 192, 'igniter', 'bs') +
      D.hs('lt', `<polygon points="260,62 260,74 352,146 362,124" fill="color-mix(in srgb,${BLU} 14%,transparent)" stroke="none"/>`) + D.t(372, 112, 'line of sight', 'bs', 'start') +
      D.box(146, 34, 114, 44, 'Flame scanner', 'UV or IR', 'sc') +
      D.box(40, 124, 90, 42, 'Fuel valve', '', 'fv') + D.w('130,145 170,145') +
      D.box(20, 206, 140, 46, 'Burner controller', 'flame relay', 'ct') +
      ac('146,56 14,56 14,229 18,229', BLU, 'd') + ac('85,206 85,168') + D.t(92, 190, 'opens / closes', 'bs', 'start');
    return ETO.fig({ id: 'bbf', title: 'Burner, flame and flame scanner – what the scanner must see', w: 760, h: 262, minw: 620, svg: s,
      keys: {
        sc: ['Flame scanner', 'Watches the flame and tells the burner controller “flame on”. UV types react to the ultraviolet from the flame; IR types to its infrared flicker. Each burner has its own flame monitoring (DNV Sec.7 Table B1; US main-boiler rule 46 CFR 62.35-20: at least one flame detector per burner).'],
        lt: ['Line of sight', 'The scanner should see the flame root at the burner, not the far end of the furnace. A dirty lens, soot in the sight tube or failed cooling air weakens the signal and causes nuisance flame failures (general practice).'],
        fl: ['Flame', 'A real flame flickers; good scanners use this flicker to tell a flame from a steady glow.'],
        rf: ['Hot refractory', 'Glowing refractory gives off a lot of infrared and can make an IR scanner report a flame when the burner is off – a dangerous false signal. Scanner choice and aiming must avoid it (ACHR News, flame safety).'],
        ig: ['Igniter', 'Spark electrode or pilot. DNV Sec.7 A203: fuel is not supplied before the igniter gives enough energy for safe ignition.'],
        bn: ['Burner', 'Nozzle and air register. Ignition is normally at reduced fuel supply (DNV Sec.7 A203). DNV Sec.7 A207: a safety device stops the fuel when the burner is retracted or swung out.'],
        fv: ['Fuel valve', 'Solenoid shut-off valve(s), opened only by the burner controller through the safety chain.'],
        ct: ['Burner controller', 'Runs the sequence and the safety times (DNV Table A1). No flame in time → fuel off and lockout; restart only after a manual reset (DNV A205). The dashed line is the scanner signal.'] } }); };

  // ---------- Figure 4: water level control loop (tap) ----------
  const F4 = () => { const D = ETO.D;
    const s = `<path d="M300 140H560V212Q560 230 542 230H318Q300 230 300 212Z" fill="color-mix(in srgb,${BLU} 16%,var(--card))"/>` +
      D.hs('dr', `<rect x="300" y="60" width="260" height="170" rx="18" fill="none" stroke="var(--ink-2)" stroke-width="2.4"/><rect class="hit" x="400" y="62" width="150" height="70"/>`) +
      D.t(500, 96, 'steam space', 'bs') +
      ln('306,140 556,140', BLU, 1.6) + D.t(552, 134, 'normal level', 'bs', 'end') +
      ln('306,172 556,172', AMB, 1.6) + D.t(552, 166, 'low – alarm', 'bs', 'end') +
      ln('306,200 556,200', RED, 1.6) + D.t(552, 194, 'lower – trip', 'bs', 'end') +
      ln('330,52 330,200', 'var(--ink-2)', 3) + ln('368,52 368,200', 'var(--ink-2)', 3) +
      D.box(306, 24, 48, 28, 'LS1', '', 'l1') + D.box(358, 24, 48, 28, 'LS2', '', 'l2') +
      D.w('306,38 170,38') + D.w('382,24 382,10 105,10 105,20') +
      D.box(40, 20, 130, 40, 'Safety chain', 'burner trip', 'sc', '', 'red') +
      D.hs('gg', `<rect x="278" y="112" width="12" height="96" rx="3" fill="color-mix(in srgb,${BLU} 10%,var(--card))" stroke="var(--ink-2)" stroke-width="1.8"/>`) +
      ln('290,118 300,118') + ln('290,202 300,202') + D.t(270, 160, 'glass', 'bs', 'end') +
      D.w('470,60 470,36 700,36') + ac('700,36 740,36') + D.t(760, 28, 'steam out', 'bs', 'end') +
      D.hs('fs', `<circle cx="620" cy="36" r="13" fill="var(--card)" stroke="var(--accent)" stroke-width="2.2"/>`) + D.t(620, 40, 'FT', 'lb') +
      D.box(680, 90, 60, 140, 'LT', 'level', 'lt') + D.w('560,96 680,96') + D.w('560,222 680,222') +
      D.box(640, 250, 120, 44, 'Level controller', 'LIC', 'lc') +
      ac('710,230 710,248', BLU, 'd') + ac('620,49 620,64 774,64 774,272 762,272', BLU, 'd') +
      D.box(20, 248, 90, 44, 'Feed pump', '', 'fp') + D.w('110,270 200,270') +
      D.hs('fv', `<path d="M200 260L230 280V260L200 280Z" class="sym"/><polyline class="w" points="215,270 215,252"/><rect x="207" y="244" width="16" height="8" class="sym"/>`) +
      D.w('230,270 340,270 340,230') + D.t(260, 262, 'feed water', 'bs', 'start') +
      ac('700,294 700,308 215,308 215,282', BLU, 'd');
    return ETO.fig({ id: 'bbl', title: 'Water level – control loop and separate low-low trip (typical auxiliary boiler; LS2 only if fitted)', w: 790, h: 318, minw: 640, svg: s,
      keys: {
        dr: ['Steam drum and water level', 'Shrink and swell: when steam demand rises suddenly the pressure drops, the bubbles in the water grow and the level first rises (swell); when pressure rises the level first drops (shrink). A controller that watches level only can act the wrong way at that moment (Spirax Sarco).'],
        lt: ['Level transmitter', 'Measures the level continuously (here a differential-pressure type between steam and water connections) and feeds the controller. Single-element control uses this signal only – fine for steady loads.'],
        fs: ['Steam flow', 'Two-element control adds steam flow as a feed-forward: feed water follows the steam taken out, before the level moves. Three-element adds feed-water flow too. US main-boiler rule: automatic feed-water control of main boilers must sense at least water level and steam flow (46 CFR 62.35-20).'],
        lc: ['Level controller', `Keeps the level near normal during all normal load changes (${DNV} Sec.7 B101). The dashed lines are signals.`],
        fv: ['Feed-water control valve', 'Positioned by the controller. Some boilers start and stop the feed pump instead – the maker’s design decides.'],
        fp: ['Feed pump', 'Supplies the feed water; standby pump arrangement per the class rules and the maker.'],
        l1: ['Low-low switch', 'A separate trip sensor, not the control transmitter, here shown as a probe from the top (one common design – general practice). DNV Table B1: “level lower” → automatic shutdown with alarm – this one trip is the rule baseline.'],
        l2: ['Low-low switch 2 (if fitted)', 'A second, independent trip sensor wired in series, so either one stops the burner – one design in service (personal reference site, Lars Josefsson), not a DNV requirement. Check the drawings of your boiler.'],
        sc: ['Safety chain', 'Hard-wired burner trip – see the trip chain drawing. It works even if the level controller fails.'],
        gg: ['Gauge glass', `Direct reading of the level. ${DNV} Sec.6 E101 and UK SI 1998/2514 reg. 65(5): at least two independent means of indicating the water level, one a gauge glass. Blow it down and compare it with the transmitter reading.`] } }); };

  const S = [
    ['overview', '🧭', 'Overview', () =>
      '<p><b>Scope: oil-fired auxiliary boilers</b> (and composite boilers) – not main propulsion boilers. Most ships have an oil-fired auxiliary boiler for heating fuel, tanks and accommodation, often with an exhaust-gas economiser (heated by the engine exhaust) or a composite boiler that does both. The mechanical side belongs to the engineers; the ETO looks after the burner control, flame supervision, level control, safety trips and alarms.</p>' +
      L(['Burner sequence – purge, ignition, flame proven, run, stop.', 'Flame supervision – the scanner, safety times and lockout.', 'Water level and safety trips – the fail-safe chain that shuts the fuel off.', 'Control loops and fault-finding – steam pressure, level control and what to check.']) +
      `<p>Related: ${A('fuelpurifier.html', 'Fuel Oil System & Purifiers')} · ${A('iasplc.html', 'IAS, PLC & Alarms')} · ${A('firedet.html', 'Fire Detection – Ships')} · ${A('safety.html', 'Electrical Safety & Isolation')}.</p>` + NOTE
    ],
    ['sequence', '🔥', 'Burner sequence', () =>
      F1() +
      L([
        `<b>Pre-purge</b> – air only, to clear oil vapour. ${DNV} Sec.7 A201: at least the greater of 3 × flue-gas volume or 5 × furnace volume, met by 15 s at nominal air flow. US main-boiler rule 46 CFR 62.35-20: at least 15 s, with at least 25 % of full-load air flow proven first.`,
        '<b>Restart without a new purge</b> – DNV Sec.7 A202: acceptable after a normal stop only if the air supply stays continuous and above 20 % of full-load air flow.',
        '<b>Ignition</b> – igniter first, then reduced fuel (DNV A203). US main-boiler rule: trial for ignition at most 15 s; the main burner may not start before the pilot flame is proven; only one burner at a time in trial for ignition.',
        '<b>Safety times</b> – the longest time fuel may enter the furnace without a flame. DNV Table A1: up to 30 kg/h – 10 s at start-up and 10 s in operation; above 30 kg/h – 5 s at start-up and 1 s in operation. US main-boiler rule: fuel valves close within 4 s of a trip.',
        '<b>Lockout and reset</b> – no automatic restart after a failed ignition until a manual reset; after a flame failure in operation, a manual reset locally at the control panel (DNV A205).',
        '<b>Stop</b> – safe fuel shut-off, duplicated if the fuel stays under pressure (DNV A206). Post-purge is advised but never replaces pre-purge.']) + NOTE
    ],
    ['flame', '👁️', 'Flame supervision', () =>
      F3() +
      L([
        '<b>One monitor per burner</b> – each burner has its own flame monitoring device and its own shut-off (DNV Sec.7 Table B1); the US main-boiler rule requires at least one flame detector per burner, and its valve closes on loss of that burner’s flame.',
        '<b>UV scanners</b> – react to ultraviolet from the flame. Other UV sources, such as arc welding, can also trigger UV flame detectors.',
        '<b>IR scanners</b> – react to infrared flicker. Hot refractory radiates strong infrared and can make an IR scanner show a flame when the burner is off (ACHR News, flame safety).',
        '<b>Self-checking</b> – a scanner can fail showing “flame on”. Non-self-checking UV scanners are only for burners that cycle often – Fireye gives at least once per 12 hours; Honeywell says burners on continuously for 24 h or longer need its self-checking (shutter) detector. Limits differ by maker: your burner controller’s manual decides.',
        '<b>Testing</b> – UK notice M.1083 (explosions in boiler furnaces): check igniters and flame scanners periodically, and test the automatic fuel shut-offs routinely on fault conditions such as flame failure and combustion air failure.',
        '<b>Never relight from the next burner</b> – M.1083: purge after any flame failure or ignition failure, however short; light at the minimum firing rate; never light a burner from an adjacent burner in service. Degraded or overridden logic needs extra care and should be shown at the control position.']) +
      H('Scanner faults and checks') +
      L([
        'Dirty lens or sooty sight tube → weak signal → flame failure while running. Clean it, check the cooling / purge air to the scanner.',
        'Scanner aimed at the wrong spot → late flame detection at ignition. Re-aim at the flame root as the maker shows.',
        'Flame signal with the burner off → never bypass: find the cause (hot refractory seen by an IR scanner, failed UV tube, wiring) before firing again.',
        'Read the flame signal level on the controller display, if it has one, and compare with the value recorded when the burner was healthy.']) + GP + NOTE
    ],
    ['trips', '🛑', 'Water level & safety trips', () =>
      F2() +
      L([
        `<b>Level indication</b> – at least two independent means of indicating the water level, one a gauge glass (${DNV} Sec.6 E101; UK SI 1998/2514 reg. 65(5)). The lowest visible level in the glass is the lowest safe working level.`,
        `<b>Alarms and shutdowns, auxiliary oil-fired boiler</b> (${DNV} Sec.7 Table B1): level low – alarm (sensor independent of the safety system); level lower – shutdown; level high – alarm; circulation stopped – shutdown (forced circulation boilers); fan stopped – shutdown; HFO temperature or viscosity high or low – alarm; steam pressure higher – shutdown where control does not cover the whole load range; failed ignition or flame failure – shutdown.`,
        '<b>Unattended boilers</b> – UK SI 1998/2514 reg. 65(4): a boiler that is not continuously attended shuts off the fuel and alarms at an attended location on low water level, combustion air failure or flame failure.',
        '<b>US rule for oil-fired main boilers</b> (46 CFR 62.35-20 – shown for the principle; this guide is about auxiliary boilers): the trip closes the master and all burner fuel valves on low-low water level, inadequate air flow, loss of control power, manual trip and loss of flame at all burners; valves close within 4 s.',
        '<b>Fail-safe wiring</b> – every trip contact is closed when healthy and opens on a fault, so a broken wire stops the burner too. Never jumper a trip to “keep the boiler going”.',
        '<b>Fire in the uptake</b> – boilers in periodically unattended machinery spaces also need early fire detection in the air supply casings and uptakes (SOLAS II-1/47.1, see the IACS interpretation).']) +
      `<p>Related: ${A('firedet.html', 'Fire Detection – Ships')}.</p>` + NOTE
    ],
    ['control', '🎛️', 'Control loops & fault-finding', () =>
      F4() +
      L([
        `<b>Steam pressure</b> – the combustion control fires harder when pressure falls and less when it rises, keeping it within the limits the steam users need (${DNV} Sec.7 B102). Many auxiliary boilers use on/off or high/low firing instead of full modulation.`,
        '<b>Air/fuel ratio</b> – fuel and air move together; too little air gives smoke and soot, too much wastes heat. Combustion is set up by the burner maker’s service with a flue-gas analyser.',
        `<b>Feed-water control</b> – its range must be at least that of the combustion control, and the level must stay within limits during all normal load changes (${DNV} Sec.7 B101).`,
        '<b>Single, two and three element</b> – level only; level + steam flow (feed-forward); level + steam flow + feed-water flow. More elements handle shrink and swell better (Spirax Sarco).',
        '<b>HFO burners</b> – fuel temperature or viscosity high or low gives an alarm (DNV Table B1); wrong viscosity gives poor atomising, smoke and flame failures. See ' + A('fuelpurifier.html', 'Fuel Oil System & Purifiers') + '.']) +
      H('Fault-finding – symptom → likely causes → checks') +
      TB(['Symptom', 'Likely causes', 'Checks'], [
        ['Burner does not start, no purge', 'Safety chain open (level, fan, E-stop, pressure); lockout not reset; control power lost', 'Read the alarm list; measure along the chain contact by contact; reset only after the cause is found'],
        ['Purge never completes', 'Air pressure switch not made; damper not at purge position; fan not running', 'Check the air pressure switch, damper limit switches and fan contactor feedback'],
        ['Flame failure at ignition', 'No spark (electrode gap, ignition transformer); no fuel (valve, pump, filter, cold HFO); scanner not seeing the flame', 'Watch through the sight glass; check the spark, fuel pressure and temperature, scanner signal'],
        ['Flame failure while running', 'Dirty scanner lens or sight tube; fuel temperature or viscosity off; water in the fuel; wrong air/fuel ratio', 'Clean the lens; read the flame signal level; check fuel temperature and combustion'],
        ['Nuisance low-level trips', 'Shrink at sudden load changes; level control tuning; dirty probes; heavy rolling', 'Compare the gauge glass with the transmitter; check the probes; review the controller settings with the maker'],
        ['Black smoke', 'Too little air; dirty or worn nozzle; wrong fuel temperature', 'Check the air register and damper, the nozzle and fuel temperature'],
        ['Flame signal with burner off', 'Hot refractory seen by an IR scanner; failed UV tube; wiring fault', 'Do not fire; find and repair the cause first']]) + GP + NOTE
    ],
    ['eto', '🎓', 'What to remember', () =>
      L([
        'No fuel before purge: DNV – 3 × flue-gas or 5 × furnace volume (15 s at nominal air); US – at least 15 s.',
        'Igniter first, then reduced fuel; flame proven within the safety time (DNV: 10 s / 5 s at start-up).',
        'Flame failure in operation → fuel off within the safety time (1 s above 30 kg/h) → manual local reset.',
        'Two independent level indications, one a gauge glass; “level lower” shuts the boiler down.',
        'The trip chain is fail-safe and hard-wired – never jumper it.',
        'Shrink and swell fool level-only control – steam flow feed-forward helps.',
        `Related: ${A('fuelpurifier.html', 'Fuel Oil System & Purifiers')} · ${A('iasplc.html', 'IAS, PLC & Alarms')}.`]) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>Rules and references for the values and methods used here. Links open in a new tab; pages can move or change. The DNV edition quoted is the 2012 rules (amended July 2013); the current DNV-RU-SHIP Pt.4 Ch.7 and your own class society’s rules govern.</p>' +
      `<ol class="srcs">${SRC.map(([t, u]) => `<li>${X(u, t)}</li>`).join('')}</ol>`
    ]
  ];
  const SRC = [
    ['DNV Rules for Ships Pt.4 Ch.7 Pressure Vessels (January 2012, amended July 2013) – Sec.3 A400/A500, Sec.6 E, Sec.7 A200 and B', 'https://rules.dnv.com/docs/pdf/dnvpm/rulesship/2013-07/ts407.pdf'],
    ['46 CFR 62.35-20 – Oil-fired main boilers (eCFR) – US rule for main boilers, quoted here for the principle only', 'https://www.ecfr.gov/current/title-46/chapter-I/subchapter-F/part-62/subpart-62.35/section-62.35-20'],
    ['USCG Marine Safety Center – Plan review guideline E2-22, Boiler control system', 'https://dco.uscg.mil/Portals/9/MSC/PRG/PRG.E2-22.2021.12.13.Boiler%20Control%20System.pdf'],
    ['UK SI 1998/2514 – Merchant Shipping (Passenger Ship Construction: Ships of Classes I, II and II(A)) Regulations 1998, reg. 65', 'https://www.legislation.gov.uk/uksi/1998/2514/regulation/65'],
    ['UK Merchant Shipping Notice M.1083 – Explosions in boiler furnaces', 'https://assets.publishing.service.gov.uk/media/5a7c00aded915d414762228a/msn1083.pdf'],
    ['IACS – Fire detection and alarms for boilers in unattended machinery spaces (SOLAS II-1/47)', 'https://iacs.s3.af-south-1.amazonaws.com/wp-content/uploads/2022/01/03100808/sse-6-12-5-fire-detection-and-alarms-for-boilers-in-unattended-machinery-spaces-iacs.pdf'],
    ['ACHR News – Flame safety (IR scanners and hot refractory)', 'https://achrnews.com/articles/156960-flame-safety'],
    ['Fireye – UV1A series scanner (non-self-checking: burners that cycle often)', 'https://www.fireye.com/Systems/System/UV1A-Series-Scanner'],
    ['Honeywell – C7024 UV flame detector (self-checking version for continuous burners)', 'https://www.cochranesupply.com/media/assets/product/documents/Honeywell/C7024.pdf'],
    ['Wikipedia – Flame detector', 'https://en.wikipedia.org/wiki/Flame_detector'],
    ['Spirax Sarco – Automatic level control systems (shrink, swell, two- and three-element control)', 'https://www.spiraxsarco.com/learn-about-steam/the-boiler-house/automatic-level-control-systems'],
    ['Lars Josefsson – Marine steam boilers: alarm and trip functions (personal reference site – one design, not a rule)', 'https://steamesteem.com/steam-boilers/boilers-alarm-trip.html']
  ];
  ETO.page({
    title: 'Boiler & Burner Management (Guide)', icon: '🔥', accent: '#c2410c',
    subtitle: 'Oil-fired auxiliary boilers for the ETO: burner sequence and purge, flame scanners and safety times, water level and the fail-safe trip chain, steam pressure and level control, fault-finding.',
    refs: ['DNV Pt.4 Ch.7', '46 CFR 62.35', 'UK SI 1998/2514', 'SOLAS II-1/47'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
