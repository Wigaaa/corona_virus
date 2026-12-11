(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const X = (u, t) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}&nbsp;↗</a>`;
  const NOTE = '<p>Knowledge guide for ETOs. Work on launching appliances follows the ship’s safety management system and permit-to-work, with the boat secured against falling. Annual and five-yearly examinations, overhauls and overload tests are done by the maker or an authorized service provider (MSC.402(96)). The maker’s manual, SOLAS, the LSA Code and the flag state govern.</p>';
  const GP = '<p class="muted"><b>General practice:</b> the points in this list are common practice, not taken from one rule or maker’s manual – your davit and winch manuals govern.</p>';
  const RED = '#dc2626', GRN = '#16a34a', AMB = '#d97706', SEA = '#0891b2';
  const ln = (pts, c = 'var(--ink-2)', w = 2.2, dash = '') => `<polyline points="${pts}" fill="none" stroke="${c}" stroke-width="${w}" ${dash ? 'stroke-dasharray="6 4"' : ''}/>`;
  const ac = (pts, c = 'var(--ink-2)', dash = '', w = 2.2) => `<polyline points="${pts}" fill="none" stroke="${c}" style="color:${c}" stroke-width="${w}" ${dash ? 'stroke-dasharray="6 4"' : ''} marker-end="url(#ah)"/>`;
  const tc = (x, y, s, c, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" style="font-size:11.5px;font-weight:700;fill:${c}">${s}</text>`;
  // side view of a lifeboat: hull centred at cx, top at y
  const boat = (cx, y) => `<path d="M${cx - 64} ${y + 12}H${cx + 64}L${cx + 52} ${y + 34}Q${cx} ${y + 42} ${cx - 52} ${y + 34}Z" fill="color-mix(in srgb,#f97316 55%,var(--card))" stroke="#c2410c" stroke-width="2"/><rect x="${cx - 46}" y="${y}" width="92" height="13" rx="6" fill="color-mix(in srgb,#f97316 35%,var(--card))" stroke="#c2410c" stroke-width="1.6"/>`;
  // ship side, deck, sea (shared by figures 1 and 3)
  const ship = () => `<path d="M20 120H440V340" fill="none" stroke="var(--ink-2)" stroke-width="3"/>` +
    `<path d="M440 300q15-7 30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0" fill="none" stroke="${SEA}" stroke-width="2"/>` +
    ETO.D.t(30, 140, 'deck', 'bs', 'start') + ETO.D.t(735, 324, 'sea', 'bs', 'end');
  // davit arm from pivot (420,118) to head (hx,hy), with the fall down to the boat at (hx, by)
  const davit = (hx, hy, by) => `<polyline points="420,118 ${hx},${hy}" fill="none" stroke="var(--ink-2)" stroke-width="7" stroke-linecap="round"/>` +
    `<circle cx="420" cy="118" r="5" fill="var(--ink-2)"/>${ln(`${hx},${hy} ${hx},${by}`, 'var(--ink-2)', 1.6)}${boat(hx, by)}`;

  // ---------- Figure 1: launch sequence (stepper) ----------
  const F1 = () => { const D = ETO.D;
    const winch = D.box(150, 20, 100, 46, 'Winch', 'drum + brakes', 'wn');
    const wire = (hx, hy) => ln(`250,43 ${hx},${hy}`, 'var(--ink-2)', 1.6) + D.dot(hx, hy);
    const s = ship() + winch +
      `<g data-v="v1">${wire(370, 40)}${davit(370, 40, 50)}${tc(200, 160, 'brake ON – gripes on', RED)}</g>` +
      `<g data-v="v2">${wire(540, 52)}${davit(540, 52, 70)}${tc(200, 160, 'brake lifted – arms swing out by gravity', GRN)}${ac('470,20 520,20', AMB)}</g>` +
      `<g data-v="v3">${wire(540, 52)}${davit(540, 52, 170)}${tc(200, 160, 'brake lifted – lowering, speed held by centrifugal brake', GRN)}${ac('640,150 640,200', AMB)}</g>` +
      `<g data-v="v4">${wire(540, 52)}${davit(540, 52, 268)}${tc(200, 160, 'waterborne – release hooks, clear the ship', GRN)}</g>` +
      D.hs('dv', '<rect class="hit" x="380" y="20" width="180" height="110"/>') + D.hs('fl', '<rect class="hit" x="530" y="130" width="22" height="130"/>');
    return ETO.fig({ id: 'lsq', title: 'Launching a davit lifeboat – by gravity, brake controlled (typical gravity davit)', w: 760, h: 344, minw: 600, svg: s,
      steps: [
        { t: 'Stowed', show: ['v1'], d: 'The boat sits in the davit with the gripes on and the winch brake applied. The LSA Code requires manual brakes to be always applied unless the operator, or a mechanism worked by the operator, holds the brake off (6.1.2.12).' },
        { t: 'Swing out', show: ['v2'], d: 'Gripes released, the operator lifts the brake: the davit arms and the boat swing outboard by gravity. A launching appliance may only depend on gravity or stored mechanical power independent of the ship’s power supplies (LSA Code 6.1.1.3) – it works in a blackout.' },
        { t: 'Lowering', show: ['v3'], d: 'With the brake held off, the boat lowers on the falls. The centrifugal brake in the winch limits the speed. For appliances installed on or after 1 January 2026 – new ships contracted (or keel laid) from that date, or equipment delivered from that date (MSC.554(108) para 4): at least S = 0.4 + 0.02H m/s or 1.0 m/s, whichever is less (H = davit head to the waterline in the lightest sea-going condition), and at most 1.3 m/s unless the Administration accepts another value. The launch can be worked by one person from the deck and from inside the boat (6.1.2.2) – the remote control wire lets the coxswain lift the brake from inside.' },
        { t: 'Waterborne', show: ['v4'], d: 'Once fully waterborne, the hooks are released and the boat clears the ship. For hooks installed on or after 1 January 2026, the hook may not take any load unless it is completely reset, and the reset indicators must not show “reset” unless it really is (LSA Code 4.4.7.6.8 as amended by MSC.554(108)). Never assume an older hook has this protection.' }],
      keys: {
        wn: ['Davit winch', 'Drum for the falls, a manual (dead-man) brake, a centrifugal brake for gravity lowering, a hand crank and – on most davits – an electric motor for hoisting. MSC.1/Circ.1205 lists the centrifugal brake, hand brake and crank among the parts the maintenance manual must cover.'],
        dv: ['Davit arms', 'Swing out by gravity. Where the arms are recovered by power, safety devices must cut off the power before the arms reach the stops (LSA Code 6.1.2.7) – see the recovery drawing.'],
        fl: ['Falls', 'Rotation-resistant, corrosion-resistant steel wire rope (LSA Code 6.1.2.3), factor of safety 6 (6.1.1.6).'] } }); };

  // ---------- Figure 2: davit winch hoisting circuit (tap) ----------
  const F2 = () => { const D = ETO.D;
    const Y = 230, C = [150, 240, 330, 420, 510];
    const CT = [['es', 'E-stop', true, false, 'NC'], ['pb', 'Hoist', false, true, 'hold-to-run'], ['l1', 'Limit arm 1', true, false, 'NC'], ['l2', 'Limit arm 2', true, false, 'NC'], ['hc', 'Crank switch', true, false, 'NC']];
    const xs = [75].concat(C.flatMap(c => [c - 6, c + 6])).concat([590]);
    let s = D.box(20, 30, 110, 50, 'Supply', '3-phase', 'sp') +
      D.w('130,55 180,55') + D.box(180, 34, 110, 42, 'Disconnect', 'isolator', 'ds') + D.w('290,55 340,55') +
      D.box(340, 34, 110, 42, 'K1 contactor', '+ overload', 'k1') + D.w('450,55 520,55') + D.mot(536, 55, '', 'mt') + D.t(560, 60, 'hoist motor', 'lb', 'start') +
      D.box(20, 140, 110, 40, 'Control supply', 'from K1 panel', 'cs') + D.w('75,180 75,' + Y);
    for (let i = 0; i < 6; i++) s += D.w(`${xs[2 * i]},${Y} ${xs[2 * i + 1]},${Y}`);
    s += C.map((c, i) => D.ct(c, Y, CT[i][0], CT[i][1], CT[i][2], CT[i][3]) + D.t(c, Y + 46, CT[i][4], 'bs')).join('') +
      D.hs('cl', `<rect class="sym" x="590" y="${Y - 16}" width="44" height="32" rx="4"/>`) + D.t(612, Y + 5, 'K1', 'sy') + D.t(612, Y + 36, 'coil', 'bs') +
      D.w(`634,${Y} 700,${Y} 700,300 8,300 8,160 20,160`) + D.t(380, 318, 'control circuit – all in series', 'bs');
    return ETO.fig({ id: 'lwc', title: 'Davit winch hoisting circuit – what must be closed for the motor to run (typical)', w: 740, h: 330, minw: 620, svg: s,
      keys: {
        sp: ['Supply', 'Ship’s power feeds the hoisting motor only. Lowering never needs it – it is by gravity (LSA Code 6.1.1.3).'],
        ds: ['Disconnect', 'Main isolator for the winch. US approval rules for electric davit winches also call for an emergency disconnect that cuts all power to the winch (46 CFR 160.115-9).'],
        k1: ['K1 contactor and overload', 'Starts the hoist motor; the overload relay protects it during the long, heavy pull of a loaded boat.'],
        mt: ['Hoist motor', 'Hoists the boat and brings the arms home. A rescue boat winch must lift the boat with its full complement at no less than 0.3 m/s (LSA Code 6.1.1.9).'],
        cs: ['Control supply', 'Low-voltage control circuit from the winch starter panel (voltage per the maker).'],
        es: ['Emergency stop', 'Normally closed: opening it drops K1 at once.'],
        pb: ['Hoist push button', 'Hold-to-run: hoisting stops when the button is released, so an operator always watches the boat (general practice; the hoisting control must be within sight of the boat).'],
        l1: ['Limit switch – davit arm 1', 'Opens when the arm comes near home, before the stops (LSA Code 6.1.2.7). US approval rules: one limit switch per davit arm, stopping the arms at least 0.3 m before the final stowed position (46 CFR 160.115-9).'],
        l2: ['Limit switch – davit arm 2', 'Same for the second arm; either switch alone stops the motor.'],
        hc: ['Crank-handle switch', 'Opens when the hand crank is fitted, so the motor cannot drive the crank (on many winches – check yours). The LSA Code requires hand-gear handles not to be turned by the moving winch (6.1.2.6).'],
        cl: ['K1 coil', 'Energised only while every contact in the row is closed – a broken wire stops hoisting too.'] } }); };

  // ---------- Figure 3: recovery and limit switch (stepper) ----------
  const F3 = () => { const D = ETO.D;
    const motor = (on) => `${D.box(150, 20, 120, 46, 'Hoist motor', on ? 'running' : 'stopped', 'hm', on ? 'm' : '', on ? 'grn' : '')}`;
    const ls = (trip) => D.hs('ls', `<rect x="446" y="128" width="46" height="24" rx="4" fill="color-mix(in srgb,${trip ? RED : GRN} 14%,var(--card))" stroke="${trip ? RED : GRN}" stroke-width="1.8"/>`) + D.t(469, 144, 'LS', 'lb') + ln('446,140 420,118', 'var(--ink-2)', 1.2) + D.dot(420, 118);
    const s = ship() + D.t(432, 145, 'limit switch', 'bs', 'end') +
      `<g data-v="r1">${motor(true)}${ls(false)}${ln('270,43 540,52', 'var(--ink-2)', 1.6)}${davit(540, 52, 190)}${ac('640,220 640,170', AMB)}${tc(210, 160, 'hoisting the boat up the ship’s side', GRN)}</g>` +
      `<g data-v="r2">${motor(true)}${ls(false)}${ln('270,43 480,34', 'var(--ink-2)', 1.6)}${davit(480, 34, 52)}${ac('520,16 470,16', AMB)}${tc(210, 160, 'boat at the davit head – arms coming home', GRN)}</g>` +
      `<g data-v="r3">${motor(false)}${ls(true)}${ln('270,43 440,28', 'var(--ink-2)', 1.6)}${davit(440, 28, 46)}${tc(210, 160, 'limit switch open – motor stopped before the stops', RED)}</g>` +
      `<g data-v="r4">${motor(false)}${ls(true)}${ln('270,43 370,40', 'var(--ink-2)', 1.6)}${davit(370, 40, 50)}${tc(210, 160, 'last part by hand crank – then brake on and gripes', AMB)}</g>`;
    return ETO.fig({ id: 'lrc', title: 'Recovering the boat – the limit switch stops the motor before the davit stops (typical)', w: 760, h: 344, minw: 600, svg: s,
      steps: [
        { t: 'Hoisting', show: ['r1'], d: 'The hoist motor pulls the boat up the ship’s side. Hoisting by power is how most davits are built (general practice) – watch the boat – the push button is hold-to-run.' },
        { t: 'Arms coming home', show: ['r2'], d: 'The boat reaches the davit head and the arms start moving inboard, still driven by the motor through the falls.' },
        { t: 'Limit switch stops the motor', show: ['r3'], d: 'The limit switch opens and cuts the power before the arms reach the stops, so the falls and davit are not overstressed (LSA Code 6.1.2.7; US approval rules: at least 0.3 m before the stowed position, 46 CFR 160.115-9). A limit switch that fails lets the motor pull the arms hard into the stops – test it in the weekly/monthly checks and annual examination (MSC.402(96) 6.2: “functioning of limit switches”).' },
        { t: 'Hand crank to stow', show: ['r4'], d: 'The last part is wound in with the hand crank (LSA Code 6.1.2.6 requires efficient hand gear for recovery). Then the brake is applied, the gripes and lashings are put on, and the boat is ready again.' }],
      keys: {
        hm: ['Hoist motor', 'Electric motor driving the drum through the gearbox for hoisting only.'],
        ls: ['Limit switch', 'Mounted on the davit frame, worked by the arm as it comes home. Adjust and test per the maker; never tie it out of service.'] } }); };

  // ---------- Figure 4: lifeboat battery charging link (tap) ----------
  const F4 = () => { const D = ETO.D;
    const dio = (x, y) => `<path class="sym" d="M${x - 7} ${y - 6}H${x + 7}L${x} ${y + 6}Z"/><line class="w" x1="${x - 7}" y1="${y + 6}" x2="${x + 7}" y2="${y + 6}"/><rect class="hit" x="${x - 12}" y="${y - 10}" width="24" height="20"/>`;
    const fz = (x, y) => `<rect class="sym" x="${x - 7}" y="${y - 13}" width="14" height="26" rx="2"/><line class="w" x1="${x}" y1="${y - 10}" x2="${x}" y2="${y + 10}"/><rect class="hit" x="${x - 12}" y="${y - 15}" width="24" height="30"/>`;
    const iso = (x, y) => `<rect x="${x - 3}" y="${y - 11}" width="6" height="22" fill="var(--card)" stroke="none"/><line class="w" x1="${x}" y1="${y - 9}" x2="${x}" y2="${y + 11}"/><line class="w" x1="${x - 7}" y1="${y - 9}" x2="${x + 7}" y2="${y - 9}"/><circle class="jn" cx="${x}" cy="${y + 11}" r="2.4"/><rect class="hit" x="${x - 12}" y="${y - 13}" width="24" height="26"/>`;
    const s = D.box(20, 70, 120, 50, 'Ship supply', 'AC', 'ss') + D.w('140,95 180,95') +
      D.box(180, 70, 120, 50, 'Charger', '≤ 50 V DC out', 'ch') + D.w('300,95 352,95') +
      D.hs('pl', `<rect x="352" y="83" width="22" height="24" rx="3" class="sym"/><rect x="378" y="83" width="22" height="24" rx="3" class="sym"/><rect class="hit" x="346" y="76" width="60" height="38"/>`) +
      D.t(376, 70, 'plug at the', 'bs') + D.t(376, 132, 'embarkation station', 'bs') + D.w('400,95 470,95') +
      `<rect x="440" y="20" width="300" height="320" rx="30" fill="color-mix(in srgb,#f97316 8%,var(--card))" stroke="#c2410c" stroke-width="2"/>` + D.t(590, 42, 'Lifeboat', 'lb') +
      D.box(470, 70, 130, 50, 'Charging', 'isolated outputs', 'cd') +
      D.w('500,120 500,222') + D.w('570,120 570,128 600,128 600,222') + D.w('600,95 690,95 690,222') +
      D.hs('di', dio(500, 142) + dio(600, 142) + dio(690, 142)) +
      D.hs('fz', fz(500, 170) + fz(600, 170) + fz(690, 170)) +
      D.hs('is', iso(500, 202) + iso(600, 202) + iso(690, 202) + iso(500, 290)) +
      D.t(488, 146, 'diode', 'bs', 'end') + D.t(488, 174, 'fuse', 'bs', 'end') + D.t(488, 206, 'isolator', 'bs', 'end') +
      D.box(455, 222, 90, 44, 'Engine', 'start battery', 'eb') + D.box(555, 222, 90, 44, 'Searchlight', 'battery', 'sb') + D.box(650, 222, 80, 44, 'Radio', 'battery', 'rb') +
      D.w('500,266 500,308') + D.box(462, 308, 76, 24, 'Starter', '', 'st');
    return ETO.fig({ id: 'lch', title: 'Lifeboat battery charging – single-line, from the ship, disconnectable at the embarkation station (typical)', w: 760, h: 350, minw: 600, svg: s,
      keys: {
        ss: ['Ship’s supply', 'The charger is fed from the ship’s power supply (LSA Code 4.4.6.11).'],
        ch: ['Charger', 'LSA Code 4.4.6.11: means of recharging the lifeboat batteries from the ship’s power supply at a supply voltage not exceeding 50 V – or by a solar battery charger.'],
        pl: ['Plug at the embarkation station', 'The LSA Code requires the charging supply to be disconnectable at the lifeboat embarkation station. Many davits use a plug that pulls apart when the boat is lowered (general practice) – check the cable is long enough for normal boat movement, the plug is clean and the cable is not chafed.'],
        cd: ['Charging distribution – isolated outputs', 'Single-line drawing: only one conductor is shown – the return conductors exist but are not drawn (M.1557 Annex 1 A1: systems should be two-wire). Inside the boat, each battery is charged from its own output, so no battery can feed another – the radio battery can never reach the starter (LSA Code 4.4.6.11: radio batteries must not be used to start the engine).'],
        fz: ['Branch fuses', 'One fuse per battery branch, close to the battery, protecting the branch cable against short circuit (typical – the boat maker’s design; no LSA Code text found). For comparison, the UK small-craft notice M.1557 (1994) Annex 1 A2: all circuits except the main supply from the battery to the starter motor should have fuses or circuit breakers – so the starter line here has no fuse; such unprotected cables are kept short and short-circuit proofed (A3).'],
        is: ['Battery isolators', 'Let each battery be disconnected for work or in a fault; the engine battery’s isolator is also in the starter circuit (typical – the boat maker’s design; no LSA Code text found). For comparison, M.1557 Annex 1 A6 recommends a battery cut-out switch for all systems, preferably double pole.'],
        di: ['Blocking diodes / isolated outputs', 'Current can flow only into each battery, never back out to the others (general practice – the method is the maker’s; the rule is that radio batteries are not used for engine starting, LSA Code 4.4.6.11).'],
        eb: ['Engine starting battery', 'LSA Code 4.4.6.11: means of recharging all engine starting, radio and searchlight batteries must be provided.'],
        sb: ['Searchlight battery', 'Charged with the rest. Check the searchlight works in the weekly / monthly inspection.'],
        rb: ['Radio battery', 'LSA Code 4.4.6.11: radio batteries must not be used to start the engine.'],
        st: ['Engine starter', 'Starts the lifeboat engine. SOLAS III/20.6.2: lifeboat and rescue boat engines are test-run in the weekly inspection.'] } }); };

  const S = [
    ['overview', '🧭', 'Overview', () =>
      '<p>Lifeboats and rescue boats are lowered by davits and winches that must work even in a blackout. The deck officers run the drills; the ETO looks after the winch motor and its controls, limit switches, emergency stop, lighting at the boats and the lifeboat battery charging.</p>' +
      L(['Davit types and how a launch works – gravity, brakes, lowering speed.', 'Winch electrics and safety – hoisting circuit, limit switches, emergency stop.', 'The boat’s batteries and how they are charged.', 'Servicing, tests and fault-finding under MSC.402(96).']) +
      `<p>Related: ${A('craneguide.html', 'Cranes')} · ${A('gapa.html', 'General Alarm & Public Address')} · ${A('lightingguide.html', 'Lighting Systems')} · ${A('safety.html', 'Electrical Safety & Isolation')}.</p>` + NOTE
    ],
    ['types', '⛵', 'Davit types & launching', () =>
      F1() +
      L([
        '<b>Davit with falls and winch</b> – the common type for enclosed lifeboats and rescue boats: two arms (gravity davit) or a single arm (rescue boat, liferaft davit). Lowering by gravity, hoisting by an electric (or hydraulic) motor and hand crank.',
        '<b>Independent of ship’s power</b> – launching depends only on gravity or stored mechanical power independent of the ship’s supplies (LSA Code 6.1.1.3).',
        '<b>One person can launch</b> – from the deck and from inside the boat; when launched from the deck, the boat must be visible to that person (6.1.2.2).',
        '<b>Lowering speed</b> (LSA Code 6.1.2.8 and 6.1.2.10 as amended by MSC.554(108) – only for appliances installed on or after 1 January 2026 – new ships contracted (or keel laid) from that date, or equipment delivered from that date (MSC.554(108) para 4)) – at least 0.4 + 0.02H m/s or 1.0 m/s, whichever is less; at most 1.3 m/s unless the Administration accepts another value, with a means to prevent exceeding it.',
        '<b>Brakes</b> – able to stop and hold the fully loaded boat (6.1.2.11); manual brakes always applied unless held off (6.1.2.12); brake pads protected from water and oil.',
        '<b>Hooks</b> – for hooks installed on or after 1 January 2026, the hook may not carry load unless completely reset, and indicators must not show “reset” unless it is (4.4.7.6.8 as amended).',
        '<b>Older davits and hooks</b> – appliances installed before 1 January 2026 stay under the LSA Code text and the type approval they were built to. Check the speed against the maker’s data and the approval, not the new figures, and never assume an older hook has the new reset protection.']) + NOTE
    ],
    ['winch', '⚙️', 'Winch electrics & safety', () =>
      F2() + F3() +
      L([
        '<b>Power only for hoisting</b> – the motor hoists the boat and brings the arms home; lowering is by gravity.',
        '<b>Rescue boats</b> – powered winch able to lift the boat with its full complement at no less than 0.3 m/s (LSA Code 6.1.1.9).',
        '<b>Limit switches</b> – power must be cut off automatically before the arms reach the stops, unless the motor is designed to prevent overstressing (6.1.2.7). US approval rules: one per arm, at least 0.3 m before the stowed position, plus an emergency disconnect for all winch power (46 CFR 160.115-9).',
        '<b>Hand gear</b> – efficient hand gear for recovery; its handles must not be turned by the moving winch when lowering or power hoisting (6.1.2.6).',
        '<b>Winch brake strength</b> – static test at no less than 1.5 × and dynamic test at no less than 1.1 × the maximum working load at maximum lowering speed (6.1.2.5).',
        '<b>Lighting</b> – lighting at the muster and embarkation stations: see ' + A('lightingguide.html', 'Lighting Systems') + '.']) +
      H('ETO checks on the winch') +
      L(['Insulation resistance of the hoist motor and cable – they live outdoors in salt spray.', 'Starter panel: heater, gland seals, door gasket, contactor and overload setting.', 'Limit switches: free movement, correct trip point, cable and gland; test by hoisting the arms home under watch.', 'Emergency stop and crank-handle switch: each one stops the motor.', 'Remote control wire: free, not corroded, lifts the brake from inside the boat.']) + GP + NOTE
    ],
    ['battery', '🔋', 'Boat battery & charging', () =>
      F4() +
      L([
        '<b>Recharging</b> – means must be provided for recharging all engine starting, radio and searchlight batteries (LSA Code 4.4.6.11).',
        '<b>From the ship</b> – from the ship’s power supply at a supply voltage not exceeding 50 V, disconnectable at the lifeboat embarkation station – or by a solar battery charger.',
        '<b>Radio batteries</b> – must not be used to start the engine.',
        '<b>Weekly</b> – lifeboat and rescue boat engines are test-run (SOLAS III/20.6.2); a weak starting battery shows up here.']) +
      H('Battery and charger checks') +
      L(['Charger output voltage and current as the maker sets; charging indicator on.', 'Battery terminals clean and tight; electrolyte level where applicable; boat ventilation clear.', 'Plug and socket clean and dry; cable without chafe; the pull-off works freely.', 'Engine starts cleanly in the weekly run – a slow crank means a battery or charging fault.']) + GP + NOTE
    ],
    ['service', '🛠️', 'Servicing, tests & faults', () =>
      L([
        '<b>Weekly and monthly</b> – inspections under SOLAS III/20.6 and III/20.7 by the crew or an authorized service provider, using the maker’s checklists (MSC.402(96) 4.1). Weekly items include the engine test run (III/20.6.2) and moving davit-launched lifeboats from the stowed position (III/20.6.3).',
        '<b>Drills</b> – each lifeboat is launched and manoeuvred in the water by its crew at least once every three months (SOLAS III/19.3.3); free-fall lifeboats are launched by free-fall or a simulated launch at intervals of not more than six months.',
        '<b>Annual</b> – thorough examination and operational test by certified personnel of the maker or an authorized service provider (MSC.402(96) 4.2). It covers limit switches, stored power, hydraulics, winch brakes, the remote control system and the power supply system (6.2.9). The winch is tested by lowering the empty boat or an equivalent load and applying the brake abruptly at maximum lowering speed before it enters the water (6.2.10).',
        '<b>Five-yearly</b> – thorough examination, overhaul and an overload operational test of the winch with 1.1 × the weight of the boat with its full complement of persons and equipment, brake applied abruptly at maximum lowering speed (6.3.1); release gear overhaul and test (6.3.3).',
        '<b>Who</b> – the people doing the annual and five-yearly work (4.2 and 4.3) must be certified by an authorized service provider (MSC.402(96) 1.5).']) +
      H('Fault-finding – symptom → likely causes → checks') +
      TB(['Symptom', 'Likely causes', 'Checks'], [
        ['Hoist motor does not start', 'Disconnect or E-stop open; limit switch stuck open; crank handle fitted; overload tripped; no control supply', 'Check each contact in the control row; reset the overload only after finding the cause'],
        ['Motor stops too early', 'Limit switch out of adjustment or its lever bent', 'Adjust to the maker’s trip point; test under watch'],
        ['Arms hit the stops under power', 'Limit switch failed or bypassed', 'Stop using power hoisting; repair the switch; report – this overstresses falls and davits'],
        ['Motor trips on overload while hoisting', 'Low supply voltage; seized sheave; brake dragging; overload set too low', 'Measure voltage and current; check sheaves, brake and setting'],
        ['Boat does not lower when the brake is lifted', 'Gripes or lashings still on; brake linkage or remote wire stuck', 'Check gripes, linkage and remote wire'],
        ['Lowering too fast', 'Centrifugal brake worn, or oil or water on the pads', 'Stop the test; service provider to inspect the brake'],
        ['Lifeboat engine cranks slowly', 'Battery not charged: plug corroded, cable damaged, charger off or faulty', 'Measure charger output and battery voltage; check plug and cable']]) + GP + NOTE
    ],
    ['eto', '🎓', 'What to remember', () =>
      L([
        'Launching by gravity – it must work without ship’s power. The motor only hoists.',
        'Brake always on unless held off; one person can launch from deck and from inside the boat.',
        'Lowering speed for appliances installed on or after 1 January 2026: at least 0.4 + 0.02H m/s (or 1.0 m/s, whichever is less), at most 1.3 m/s. Older appliances: their own approval.',
        'Limit switches cut the motor before the davit arms reach the stops – never bypass them.',
        'Lifeboat batteries charged from the ship at ≤ 50 V, disconnectable at the embarkation station.',
        'Annual test: empty boat, abrupt brake stop. Five-yearly: 1.1 × boat with full complement.',
        `Related: ${A('craneguide.html', 'Cranes')} · ${A('lightingguide.html', 'Lighting Systems')}.`]) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>Rules and references for the values and methods used here. Links open in a new tab; pages can move or change. Your flag state may add its own requirements.</p>' +
      `<ol class="srcs">${SRC.map(([t, u]) => `<li>${X(u, t)}</li>`).join('')}</ol>`
    ]
  ];
  const SRC = [
    ['IMO Resolution MSC.48(66) – International Life-Saving Appliance (LSA) Code (chapter IV lifeboats, chapter VI launching appliances)', 'https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/MSCResolutions/MSC.48(66).pdf'],
    ['Merchant Shipping Notice M.1557 (1994) – Electrical installations in small craft: fire risks (Annex 1 A1–A6) – a comparison, not a lifeboat rule', 'https://assets.publishing.service.gov.uk/media/675026c22956d2d4b1632a19/msn1557.pdf'],
    ['IMO – Resolution MSC.554(108): LSA Code amendments and application date (para 4)', 'https://wwwcdn.imo.org/localresources/en/MediaCentre/Documents/Resolution%20MSC.554(108).pdf'],
    ['IMO – LSA Code 2023 edition, January 2026 supplement: MSC.554(108) amendments (lowering speed, hook reset)', 'https://wwwcdn.imo.org/localresources/en/publications/Documents/Supplements/English/2QF982E_supplement_January2026_EBK.pdf'],
    ['IMO Resolution MSC.402(96) – Requirements for maintenance, thorough examination, operational testing, overhaul and repair of lifeboats and rescue boats, launching appliances and release gear', 'https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/MSCResolutions/MSC.402(96).pdf'],
    ['IMO – Prevention of accidents involving lifeboats (SOLAS III/19 and III/20 drills and inspections)', 'https://www.imo.org/en/ourwork/safety/pages/preventionofaccidentsinvolvinglifeboats-default.aspx'],
    ['IIMS – Onboard maintenance guidance tables (SOLAS III/20.6 weekly items)', 'https://www.iims.org.uk/wp-content/uploads/2019/12/Onboard_Maintenance_Guidance_tables.pdf'],
    ['46 CFR 160.115-9 – Winches for davit-launched survival craft and rescue boats (US approval rules)', 'https://www.gpo.gov/fdsys/pkg/CFR-2014-title46-vol6/pdf/CFR-2014-title46-vol6-sec160-115-9.pdf'],
    ['IMO MSC.1/Circ.1205 – Guidelines for developing operation and maintenance manuals for lifeboat systems', 'https://law.resource.org/pub/us/cfr/ibr/inc/imo/imo.circ.1205.2006.pdf']
  ];
  ETO.page({
    title: 'Lifeboat & Rescue Boat Launching (Guide)', icon: '🛟', accent: '#c2410c',
    subtitle: 'Davits and winches for the ETO: gravity launching and lowering speed, brakes, the hoisting circuit and limit switches, lifeboat battery charging, MSC.402(96) servicing and tests, fault-finding.',
    refs: ['SOLAS III', 'LSA Code VI', 'MSC.402(96)', 'MSC.554(108)'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
