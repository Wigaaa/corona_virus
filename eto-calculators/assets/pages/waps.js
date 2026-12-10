(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const NOTE = '<p>General, maker-independent guidance. Figures quoted are the makers’ or class society’s own published values. The maker’s manuals, class rules, the vessel’s operating documents and the safety management system always govern.</p>';
  const GP = '<p class="muted"><b>General practice:</b> the points in this list are common electrical practice, not taken from a WAPS maker’s manual – your maker’s manual and the ship’s permit-to-work system govern.</p>';
  const OV = A('thrusterguide.html', 'Thruster Systems – Overview');
  const WIND = 'stroke="#0ea5e9" stroke-width="2.4" fill="none" marker-end="url(#ah)"';
  const LOW = 'color-mix(in srgb,#0ea5e9 16%,var(--card))';

  // ---------- Figure 1: rotor sail power path ----------
  const F1 = () => { const D = ETO.D;
    const s = D.t(150, 22, 'ENGINE ROOM / SWITCHBOARD ROOM', 'zn') + D.t(620, 22, 'DECK', 'zn') +
      D.bush(40, 260, 60, 'sb', '', 'LV switchboard') + D.dot(150, 60) +
      D.brk(150, 60, 120, 'cb') + D.t(168, 96, 'feeder breaker', 'bs', 'start') +
      D.w('150,120 150,140') + D.box(90, 140, 120, 48, 'VSD', '380–690 V', 'vsd') +
      D.w('210,164 470,164') + D.dot(330, 164) + D.w('330,164 330,132') + D.hs('br', `<rect class="sym" x="316" y="92" width="28" height="40" rx="3"/>`) + D.t(352, 108, 'brake resistor', 'bs', 'start') + D.t(352, 124, '(option)', 'bs', 'start') +
      D.mot(486, 164, '', 'mo') + D.t(486, 200, 'drive motor', 'bs') +
      `<line x1="502" y1="164" x2="560" y2="164" stroke="var(--ink-2)" stroke-width="5"/>` +
      D.hs('ro', `<rect x="560" y="40" width="120" height="210" rx="14" fill="color-mix(in srgb,var(--accent) 10%,var(--card))" stroke="var(--ink-2)" stroke-width="2"/><ellipse cx="620" cy="40" rx="60" ry="10" fill="color-mix(in srgb,var(--accent) 18%,var(--card))" stroke="var(--ink-2)" stroke-width="2"/>`) +
      D.t(620, 110, 'Rotor', 'bl') + D.t(620, 128, '(spinning', 'bs') + D.t(620, 144, 'cylinder)', 'bs') +
      `<path d="M584 70a40 10 0 0 0 72 0" fill="none" stroke="var(--ink-2)" stroke-width="2" marker-end="url(#ah)"/>` +
      D.hs('fd', `<rect x="574" y="250" width="92" height="30" rx="4" fill="var(--card)" stroke="var(--ink-2)" stroke-width="2"/>`) + D.t(620, 270, 'foundation', 'bs') +
      `<line x1="530" y1="280" x2="780" y2="280" stroke="var(--ink-2)" stroke-width="3"/>` + D.t(700, 274, 'deck', 'bs', 'end') +
      D.box(300, 280, 150, 46, 'Rotor control', 'automatic mode', 'cs') +
      D.box(300, 370, 150, 42, 'Bridge panel', 'modes · status', 'bp') +
      D.hs('ws', `<line x1="740" y1="70" x2="740" y2="120" stroke="var(--ink-2)" stroke-width="2"/><path d="M722 70h36M740 70l-10-12M740 70l10-12" stroke="var(--ink-2)" stroke-width="2" fill="none"/>`) + D.t(750, 100, 'wind', 'bs', 'start') + D.t(750, 116, 'sensor', 'bs', 'start') +
      D.pa('375,280 375,214 180,214 180,192', 'dash') + D.t(278, 232, 'speed / direction set-point', 'bs') +
      D.pa('375,370 375,330', 'dash') + D.pa('740,124 740,303 454,303', 'dash') +
      D.t(400, 436, 'Dashed = control & data · solid = power', 'bs');
    return ETO.fig({ id: 'wpp', title: 'Rotor sail – from the switchboard to the spinning rotor (typical)', w: 800, h: 450, minw: 620, svg: s,
      keys: {
        sb: ['LV switchboard', 'Norsepower lists the rotor sail’s electrical power supply as low-voltage. The rotor is one more consumer on the ship’s main switchboard.'],
        cb: ['Feeder breaker', 'Protects the cable and the drive. Its setting and the cable size come from the yard’s / maker’s design.'],
        vsd: ['Variable-speed drive', 'Norsepower specifies 380–690 V, 50/60 Hz input for every rotor size. The drive sets rotor speed and direction.'],
        br: ['Regenerative braking / brake resistor', 'Norsepower’s 2023 table lists regenerative braking as standard and a brake resistor as an option – the energy of a slowing rotor has to go somewhere.'],
        mo: ['Drive motor', 'Electric motor that spins the rotor. Nominal power in the 2025 brochure: 80–175 kW depending on rotor size.'],
        ro: ['Rotor', 'The visible spinning cylinder: 0–225 rpm on 4 m diameter rotors, 0–180 rpm on 5 m ones (Norsepower).'],
        fd: ['Foundation', 'Welded steel foundation on the deck. A hydraulic tilting foundation is an option to lower the rotor for air draft.'],
        cs: ['Rotor control system', 'In automatic mode it reads wind speed and direction and selects the rotation direction and best rpm (Norsepower).'],
        bp: ['Bridge control panel', 'The crew choose the operating mode here and see the status.'],
        ws: ['Wind sensor', 'Wind speed and direction input to the rotor control. A wrong wind signal means wrong rotation or rpm.'] } }); };

  // ---------- Figure 2: Magnus effect (stepper) ----------
  const F2 = () => { const D = ETO.D; const C = [360, 190], R = 46;
    const flow = (dy, cls) => `<path ${WIND} d="M700 ${C[1] + dy}H560" ${cls || ''}/>`;
    const s = D.t(360, 22, 'VIEW FROM ABOVE – ship sailing up the page', 'zn') +
      D.hs('sh', `<path d="M360 40C306 80 292 120 292 170V330H428V170C428 120 414 80 360 40Z" fill="none" stroke="var(--ink-2)" stroke-width="2" stroke-dasharray="6 5"/>`) + D.t(360, 352, 'ship (outline)', 'bs') +
      D.pa('120,330 120,250') + D.t(120, 350, 'heading', 'bs') +
      flow(-60) + flow(0) + flow(60) + D.hs('wd', `<rect class="hit" x="560" y="110" width="150" height="160"/>`) + D.t(700, 290, 'wind from the side', 'lb', 'end') +
      D.hs('ro', `<circle cx="${C[0]}" cy="${C[1]}" r="${R}" fill="color-mix(in srgb,var(--accent) 14%,var(--card))" stroke="var(--ink-2)" stroke-width="2.2"/>`) + D.t(C[0], C[1] + 5, 'rotor', 'lb') +
      `<g data-v="a">` + D.t(360, 380, 'Rotor stopped: air flows round both sides alike – only drag', 'bs') + `<path ${WIND} d="M292 150H230" /><path ${WIND} d="M292 230H230"/>` + `</g>` +
      `<g data-v="b">` + D.hs('sp', `<path d="M${C[0] + 44} ${C[1] + 22}A50 50 0 0 0 ${C[0] + 44} ${C[1] - 22}" fill="none" stroke="var(--ink-2)" stroke-width="2" marker-end="url(#ah)"/>`) + D.t(438, C[1] + 5, 'spin', 'lb', 'start') + `</g>` +
      `<g data-v="c">` + `<path stroke="#0ea5e9" stroke-width="4.5" fill="none" marker-end="url(#ah)" d="M292 140H220"/>` + D.t(214, 136, 'faster air', 'bs', 'end') +
        `<path ${WIND} d="M292 244H262"/>` + D.t(256, 248, 'slower air', 'bs', 'end') + `</g>` +
      `<g data-v="d">` + D.hs('lp', `<ellipse cx="${C[0]}" cy="${C[1] - 72}" rx="44" ry="16" fill="${LOW}" stroke="#0ea5e9" stroke-width="1.4"/>`) + D.t(438, C[1] - 68, 'low pressure', 'bs', 'start') +
        D.hs('hp', `<ellipse cx="${C[0]}" cy="${C[1] + 74}" rx="44" ry="16" fill="color-mix(in srgb,#f59e0b 16%,var(--card))" stroke="#d97706" stroke-width="1.4"/>`) + D.t(438, C[1] + 78, 'high pressure', 'bs', 'start') + `</g>` +
      `<g data-v="e">` + D.hs('th', `<line x1="${C[0]}" y1="${C[1] - R}" x2="${C[0]}" y2="${C[1] - 112}" stroke="#16a34a" stroke-width="5"/><polygon points="${C[0] - 10},${C[1] - 108} ${C[0] + 10},${C[1] - 108} ${C[0]},${C[1] - 126}" fill="#16a34a"/>`) + D.t(438, C[1] - 118, 'thrust – pushes', 'lb', 'start') + D.t(438, C[1] - 102, 'the ship ahead', 'lb', 'start') + `</g>`;
    return ETO.fig({ id: 'wpm', title: 'Magnus effect – how a spinning rotor turns side wind into forward thrust', w: 760, h: 392, minw: 600, svg: s,
      steps: [
        { t: 'Rotor stopped', d: 'Wind from the side flows round the still cylinder equally on both sides. There is no useful side force – only drag. Norsepower’s example: wind from the side is good.', show: ['a'] },
        { t: 'Rotor spinning', d: 'The drive motor spins the rotor. On one side its surface moves with the wind, on the other side against it.', show: ['b'] },
        { t: 'Air speeds up on one side', d: 'Where the surface moves with the wind the air speeds up; on the opposite side it slows down (Norsepower: the airflow accelerates on one side and decelerates on the other).', show: ['b', 'c'] },
        { t: 'Pressure difference', d: 'Faster air means lower pressure, slower air higher pressure. The pressure difference gives a force at right angles to the wind.', show: ['b', 'c', 'd'] },
        { t: 'Forward thrust', d: 'With the wind on the beam that force points ahead and pushes the ship forward, so the main engine can be throttled back. The control system picks the spin direction to suit the wind side.', show: ['b', 'c', 'd', 'e'] }],
      keys: {
        ro: ['Rotor', 'Spinning cylinder driven by an electric motor through a variable-speed drive.'],
        wd: ['Wind', 'Apparent wind across the deck. Rotor sails give most thrust with the wind roughly on the beam.'],
        sp: ['Spin direction', 'Chosen by the control system from the wind side: the surface on the bow side moves with the wind.'],
        lp: ['Low-pressure side', 'The side where the air speeds up.'],
        hp: ['High-pressure side', 'The side where the air slows down.'],
        th: ['Thrust', 'Force at right angles to the wind – here, forward. The same effect bends a spinning ball’s path in football or tennis.'],
        sh: ['Ship', 'Outline only, sailing up the page.'] } }); };

  // ---------- Figure 3: suction sail ----------
  const F3 = () => { const D = ETO.D;
    const s = D.t(40, 22, 'SIDE VIEW', 'zn', 'start') + D.t(560, 22, 'SECTION FROM ABOVE', 'zn') +
      D.hs('fn', `<rect x="140" y="40" width="100" height="34" rx="6" fill="color-mix(in srgb,var(--accent) 18%,var(--card))" stroke="var(--ink-2)" stroke-width="2"/>`) + D.t(190, 62, 'fan + motor', 'bs') +
      `<path ${WIND} d="M175 40V8"/><path ${WIND} d="M205 40V8"/>` + D.t(250, 20, 'air out', 'bs', 'start') +
      D.hs('bd', `<rect x="150" y="74" width="80" height="230" rx="8" fill="color-mix(in srgb,var(--accent) 8%,var(--card))" stroke="var(--ink-2)" stroke-width="2"/>`) +
      D.hs('sa', [100, 130, 160, 190, 220, 250, 280].map(y => `<circle cx="222" cy="${y}" r="2.6" fill="var(--ink-2)"/>`).join('')) + D.t(240, 200, 'porous', 'bs', 'start') + D.t(240, 216, 'suction area', 'bs', 'start') +
      `<path stroke="#0ea5e9" stroke-width="2" fill="none" stroke-dasharray="5 4" marker-end="url(#ah)" d="M190 290V90"/>` + D.t(142, 200, 'air drawn up', 'bs', 'end') + D.t(142, 216, 'inside', 'bs', 'end') +
      D.hs('rs', `<rect x="140" y="304" width="100" height="18" rx="4" fill="var(--card)" stroke="var(--ink-2)" stroke-width="2"/>`) + D.t(190, 318, 'slew bearing', 'bs') +
      D.mot(290, 336, '', 'rm') + D.w('274,336 240,336') + D.t(312, 340, 'rotation motor', 'bs', 'start') +
      `<line x1="40" y1="352" x2="380" y2="352" stroke="var(--ink-2)" stroke-width="3"/>` + D.t(44, 346, 'deck', 'bs', 'start') +
      `<line x1="400" y1="30" x2="400" y2="360" stroke="var(--line)" stroke-width="1.2" stroke-dasharray="4 5"/>` +
      `<path ${WIND} d="M430 140H500"/><path ${WIND} d="M430 200H500"/><path ${WIND} d="M430 260H500"/>` + D.t(436, 290, 'wind', 'lb', 'start') +
      D.hs('pf', `<path d="M520 200C520 160 560 140 610 150C650 158 680 180 700 200C680 220 650 242 610 250C560 260 520 240 520 200Z" fill="color-mix(in srgb,var(--accent) 10%,var(--card))" stroke="var(--ink-2)" stroke-width="2"/>`) + D.t(600, 206, 'eSAIL body', 'bs') +
      D.hs('sa', [612, 636, 660].map((x, i) => `<circle cx="${x}" cy="${[148, 156, 170][i]}" r="2.6" fill="var(--ink-2)"/>`).join('')) +
      D.hs('fl', `<path d="M700 200L752 214" stroke="var(--ink-2)" stroke-width="5" stroke-linecap="round"/>`) + D.t(756, 230, 'flap', 'bs', 'end') +
      `<path stroke="#0ea5e9" stroke-width="2" fill="none" d="M590 138C640 138 676 160 700 180L750 204"/>` + D.t(640, 124, 'flow stays attached', 'bs', 'start') +
      D.hs('lf', `<line x1="560" y1="146" x2="560" y2="80" stroke="#16a34a" stroke-width="5"/><polygon points="550,84 570,84 560,64" fill="#16a34a"/>`) + D.t(574, 80, 'lift', 'lb', 'start') +
      D.t(400, 386, 'Lift direction depends on the wind side – the flap and suction switch sides with it', 'bs');
    return ETO.fig({ id: 'wps', title: 'Suction sail – a fan keeps the airflow attached (bound4blue eSAIL, typical)', w: 800, h: 398, minw: 620, svg: s,
      keys: {
        fn: ['Suction fan', 'A standard axial compressor driven by an electric motor (bound4blue). It draws air in through the skin and blows it out.'],
        sa: ['Suction area', 'A porous area of the skin. Sucking air through it keeps the airflow attached to the sail, which gives much more lift than a plain sail.'],
        bd: ['Sail body', 'Main structure and skin: gives the aerodynamic shape and houses the equipment.'],
        fl: ['Flap', 'Moved to either side by standard electric motors, so the shape suits port or starboard wind; it also covers the suction area that is not in use.'],
        rs: ['Slew bearing', 'Lets the whole sail turn to the wind – bound4blue compares it to a deck crane.'],
        rm: ['Rotation motor', 'Electric motor that turns the sail on its slew bearing.'],
        pf: ['Section from above', 'The control system trims three things: body rotation, flap position and suction.'],
        lf: ['Lift', 'Aerodynamic force from the attached flow; its forward part drives the ship.'] } }); };

  // ---------- Figure 4: blackout fail-safe (stepper) ----------
  const F4 = () => { const D = ETO.D;
    const wing = (rot, cls) => `<g transform="rotate(${rot} 560 170)"><path d="M520 170C520 150 540 140 560 140H640C655 150 655 190 640 200H560C540 200 520 190 520 170Z" fill="color-mix(in srgb,var(--accent) 12%,var(--card))" stroke="var(--ink-2)" stroke-width="2"/></g>`;
    const s = D.bush(40, 240, 60, 'sb', 'sb', 'Main switchboard') + D.dot(140, 60) +
      D.brk(140, 60, 120, 'cb', '', 'f') + `<polyline class="w" data-p="f" points="140,120 140,150"/>` +
      D.box(80, 150, 120, 50, 'Wing control', 'WCS', 'wc', 'f') + `<polyline class="w" data-p="f" points="200,175 300,175"/>` +
      D.box(300, 150, 130, 50, 'Actuation', 'turns & shapes', 'ac', 'f') + `<polyline class="w" data-p="f" points="430,175 520,175"/>` +
      D.t(560, 40, 'WING FROM ABOVE', 'zn') + `<path ${WIND} d="M760 110H690"/>` + D.t(760, 100, 'wind', 'bs', 'end') +
      `<g data-v="n">` + D.hs('wg', wing(-28)) + D.t(600, 270, 'Active – angled to the wind, making thrust', 'lb') + `</g>` +
      `<g data-v="f">` + D.hs('wg', wing(0)) + D.t(600, 270, 'Passive feathered – lined up with the wind', 'lb') + `</g>` +
      `<g data-v="x">` + `<polyline ${'fill="none" stroke="#dc2626" stroke-width="5" opacity=".7"'} points="40,60 240,60"/>` + D.t(250, 65, 'BLACKOUT', 'lb', 'start') + `</g>` +
      `<g data-v="z">` + D.t(600, 290, 'zero lift · minimal drag · needs no power', 'bs') + `</g>` +
      `<g data-v="r">` + D.t(600, 290, 'returned to service per the maker’s procedure', 'bs') + `</g>` +
      D.t(240, 300, 'Green = live power · red = no power (blackout)', 'bs');
    return ETO.fig({ id: 'wpb', title: 'Blackout – a WindWing goes to its fail-safe position (BAR Technologies)', w: 800, h: 312, minw: 620, svg: s,
      steps: [
        { t: 'Normal', d: 'The switchboard feeds the Wing Control System (WCS) and the actuation. The wing is set at an angle and camber to the wind for maximum thrust – BAR lists this “Active – max thrust” mode for winds up to 40 knots and 50-knot gusts.', live: ['sb', 'f'], show: ['n'] },
        { t: 'Blackout', d: 'The ship loses power. The WCS and the actuation are dead, so the wing can no longer be trimmed.', show: ['n', 'x'] },
        { t: 'Fail-safe: passive feathered', d: 'BAR’s fail-safe behaviour is “passive feathered”: zero lift and minimal drag, which needs no power. It is used for vessel blackout, control failure and other unexpected behaviour, and for winds up to 100 knots.', show: ['f', 'x', 'z'] },
        { t: 'Power back', d: 'Once power is restored, the wing is brought back into use as the maker’s procedure says – check the WCS alarms and the bridge panel before selecting an active mode.', live: ['sb', 'f'], show: ['f', 'r'] }],
      keys: {
        sb: ['Main switchboard', 'Supplies the wing system. In a blackout everything downstream is dead.'],
        cb: ['Feeder breaker', 'Supply to the wing system.'],
        wc: ['Wing Control System (WCS)', 'BAR: complete control automation, health, safety and alarm monitoring, plus an on-vessel interface for manual use and maintenance.'],
        ac: ['Actuation', 'Turns the wing to the wind and sets its camber. The power medium is maker-specific – check your manual.'],
        wg: ['Wing', 'Rigid sail up to 37.5 m high on Pyxis Ocean. Active: angled for thrust. Feathered: lined up with the wind for zero lift.'] } }); };

  const S = [
    ['overview', '⛵', 'Overview & types', () =>
      `<p><b>Wind-assisted propulsion systems (WAPS)</b> turn wind into forward thrust on the ship, so the main engine needs less power for the same speed. They are <b>propulsion aids, not power generators</b>: the IMO puts them in Category (B) of innovative energy-efficiency technologies – technologies that reduce the propulsion power but do not generate electricity – and in sub-category (B-2), because they give full output only in suitable conditions. For the ETO a WAPS is a set of electrical consumers, drives, sensors and controls. The general thruster and propulsion topics are in the ${OV} guide.</p>` +
      TB(['Type', 'How it makes thrust', 'What is electrical'], [
        ['Rotor sail (e.g. Norsepower)', 'A tall cylinder spun by a motor – the Magnus effect', 'Drive motor on a variable-speed drive, control system, wind sensor'],
        ['Suction sail (e.g. bound4blue eSAIL)', 'A thick sail whose airflow is kept attached by suction', 'Suction fan motor, flap motors, rotation motor, control system'],
        ['Rigid wing sail (e.g. BAR WindWing)', 'A tall wing set at an angle and camber to the wind', 'Wing Control System, actuation, sensors']]) +
      H('What the makers and class report') + L([
        'Norsepower: typical fuel savings and emission reductions of 5–25 % (third-party verified, by its own account) – more in good conditions; 32 rotor sails on 18 ships by March 2025.',
        'BAR Technologies: an estimated 1.5 t of fuel and 4.7 t of CO₂ saved per WindWing per day, assuming 280 days at sea.',
        'DNV interim report on Pyxis Ocean (two WindWings): in favourable conditions main-engine energy use fell by 32 % per nautical mile.',
        'Kites are another type, towing the ship from a line ahead of the bow – not covered in detail here.']) +
      F2() + NOTE
    ],
    ['power', '⚡', 'Power & drives', () =>
      H('Rotor sail') + L([
        'An electric motor spins the rotor through a <b>variable-speed drive</b>; Norsepower specifies 380–690 V, 50/60 Hz input for all sizes and a low-voltage power supply.',
        'ABB, which supplies the drives: in favourable wind the sail gives a thrust worth more than 10 times the propulsion shaft power it consumes.',
        'Regenerative braking is standard and a brake resistor optional (Norsepower 2023 table) – the energy of a slowing rotor has to be absorbed.',
        'Options that matter to the ETO: hydraulic tilting foundation, ATEX-compliant design (tankers, gas carriers), ice prevention, remote monitoring (standard).']) +
      TB(['Norsepower rotor (2025)', '20 × 4 m', '24 × 4 m', '28 × 4 m', '30 × 5 m', '35 × 5 m'], [
        ['Motor nominal power, kW', '80', '100', '115', '115', '175'],
        ['Rotor speed, rpm', '0–225', '0–225', '0–225', '0–180', '0–180'],
        ['Max continuous thrust, kN', '175', '175', '205', '270', '350'],
        ['Survival wind speed, m/s', '70', '70', '70', '70', '70']]) +
      F1() +
      H('Suction sail') + L([
        'bound4blue eSAIL: the <b>suction fan</b> is a standard axial compressor driven by an electric motor.',
        'The <b>flap</b> is positioned by standard electric motors; the <b>rotation system</b> is a slew bearing turned by an electric motor, “very similar to a deck crane”.',
        'EX rating and a tilting system are options.']) + F3() +
      H('Rigid wing sail') + L([
        'BAR’s WindWing is trimmed in angle and camber by its Wing Control System. The actuation medium is not stated on BAR’s public pages – read your maker’s documents.',
        'Pyxis Ocean, a Kamsarmax bulk carrier, carries two WindWings up to 37.5 m high.']) +
      H('Effect on the ship’s power system') + L([
        'IMO’s EEDI guidance subtracts the power a WAPS needs to run from the wind power gained, and requires that power consumption to be measured – it is a real load.',
        'The motors and fans are extra consumers for the power management system; check how they are treated in load shedding and preferential trip on your vessel.',
        'VSD-fed motors add harmonics – see the protection and power-quality guides.']) + NOTE
    ],
    ['control', '🎛️', 'Control, alarms & safety', () =>
      H('Automatic control') + L([
        'Norsepower: the crew choose the operating mode on the bridge control panel; in automatic mode the system monitors wind speed and direction and selects the rotation direction and best rpm.',
        'bound4blue: an autonomous control system uses several sensors to set body rotation, flap position and suction; a bridge touchscreen shows status and switches modes.',
        'BAR: the Wing Control System gives control automation, health, safety and alarm monitoring; ShipSEAT sets wing orientation and camber.',
        'All three depend on <b>wind sensors</b> – a faulty wind signal means a wrong setting.']) +
      H('Wind limits and safe states') + L([
        'Norsepower rotors: maximum operational wind speed 35 m/s and survival wind speed 70 m/s (2023 table).',
        'BAR WindWing modes: Active – max thrust (up to 40 knots, 50-knot gusts); Active – feathered, driven to line up with the wind (head winds, up to 100 knots); Passive feathered – the fail-safe, needing no power (blackout, control failure).',
        'Cutting the power to a rotor sail stops its thrust and leaves only a drag force (Science).']) + F4() +
      H('Class and statutory') + L([
        'DNV makes its additional class notation <b>WAPS</b> mandatory when a WAPS is installed on an ocean-going ship; WAPS-READY is voluntary for ships prepared for one.',
        'The notation covers foundation and structure, stability, machinery, <b>electrical installations</b>, <b>control systems</b> and <b>installation in hazardous areas</b>, with support on line of sight, radar blind sectors, navigation lights, load line and manoeuvrability.',
        'Rules: DNV-RU-SHIP Pt.6 Ch.2; the design standard DNV-ST-0511 covers rotor sails, wing sails and ventilated (suction) foils. A HAZID may be needed for novel designs.',
        'IMO MEPC.1/Circ.896 sets out how a WAPS is credited in the EEDI/EEXI.']) + NOTE
    ],
    ['onboard', '🧰', 'On board: checks & faults', () =>
      H('Routine checks') + L([
        'Bridge panel and alarm list each watch: mode, status, active alarms.',
        'Compare the WAPS wind reading with the ship’s anemometer – see the ' + A('anemometer.html', 'Anemometer') + ' guide.',
        'Drive and fan cabinets: temperatures, cooling fans, filters, any drive fault log.',
        'Tilting or folding systems: test before the port or bridge where reduced air draft is needed.']) + GP +
      H('Before working on or inside a sail') + L([
        'The rotor or wing must be stopped and secured as the maker says before any work – a sail is a large moving machine in the wind.',
        'Isolate and lock the drive / fan / actuation supply at the switchboard and prove dead; wait for drive DC-link discharge time on the label.',
        'Work aloft needs the ship’s permit to work, fall protection and the weather limits in the maker’s manual.',
        'On tankers and gas carriers check the hazardous-area zone and the equipment’s Ex marking – see ' + A('hazardous.html', 'Hazardous Areas') + '.']) + GP +
      TB(['Symptom', 'Likely causes', 'First checks'], [
        ['Sail will not start or select automatic', 'Feeder tripped, drive fault, wind-sensor fault, wind outside limits', 'Breaker, drive fault code, wind reading, alarm list'],
        ['Rotor or fan trips on start', 'Drive overcurrent, motor insulation, cable damage', 'Drive log, insulation test with drive isolated, cable inspection'],
        ['Little thrust in good wind', 'Wrong wind data, wrong mode, sail not trimming', 'Compare wind readings, mode, control alarms'],
        ['Earth-fault alarm when the system runs', 'Motor, cable or junction box insulation, water ingress up the mast', 'Isolate in turn, insulation test, inspect glands and boxes'],
        ['Sail in safe state after blackout', 'Designed fail-safe', 'Restore power, clear alarms, restart per maker']]) + GP + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () => '<p>Public sources used to check the facts in this guide. Links open the maker’s or publisher’s own page in a new tab; pages can move or change. Your vessel’s maker manuals and class rules always come first.</p><ol class="srcs">' +
      [['https://www.norsepower.com/app/uploads/2025/04/Norsepower-Brochure-91.pdf', 'Norsepower – Rotor Sail brochure (2025): technical specifications'],
        ['https://www.norsepower.com/app/uploads/2023/08/brochure_ENG_print.pdf', 'Norsepower – Rotor Sail brochure (2023): Magnus effect, control, wind limits, braking'],
        ['https://new.abb.com/news/detail/106071/round-and-round-we-go', 'ABB – Round and round we go (rotor sail drives)'],
        ['https://bound4blue.com/esail', 'bound4blue – eSAIL suction sail: parts and control system'],
        ['https://www.bartechnologies.uk/commercial-ships/windwings/control/', 'BAR Technologies – WindWings control and operating modes'],
        ['https://www.bartechnologies.uk/project/pyxis-ocean/', 'BAR Technologies – Pyxis Ocean'],
        ['https://www.rivieramm.com/news-content-hub/dnv-validates-bars-windwings-tests-80833', 'Riviera – DNV validates WindWings tests'],
        ['https://www.science.org/content/article/spinning-metal-sails-could-slash-fuel-consumption-emissions-cargo-ships', 'Science – Spinning metal sails could slash fuel consumption'],
        ['https://www.dnv.com/maritime/insights/topics/waps-wind-assisted-propulsion-systems/class-services.html', 'DNV – Class services on WAPS'],
        ['https://wwwcdn.imo.org/localresources/en/OurWork/Environment/Documents/Air%20pollution/MEPC.1-Circ.896.pdf', 'IMO – MEPC.1/Circ.896 (2021 guidance on innovative energy efficiency technologies)'],
        ['https://www.canarymedia.com/articles/sea-transport/wind-power-with-a-high-tech-twist-could-help-ships-burn-less-fuel', 'Canary Media – Wind power with a high-tech twist could help ships burn less fuel']]
        .map(([u, t]) => `<li><a href="${u}" target="_blank" rel="noopener">${esc(t)} ↗</a></li>`).join('') + '</ol>'
    ]
  ];
  ETO.page({
    title: 'Wind-Assisted Propulsion (Guide)', icon: '⛵', accent: '#0e7490',
    subtitle: 'Rotor, suction and wing sails from the ETO’s side: how they make thrust, their motors and drives, control, alarms and blackout behaviour, class rules, checks and faults.',
    refs: ['Maker manuals', 'DNV-RU-SHIP Pt.6 Ch.2 (WAPS)', 'DNV-ST-0511', 'IMO MEPC.1/Circ.896'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
