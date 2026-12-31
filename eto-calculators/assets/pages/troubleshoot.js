(function () {
  const { esc } = ETO;
  // ---- Search by alarm or symptom: the rows come from the fault tables of all guides (assets/faults.js) ----
  const FF = { q: '', g: '', n: 8 }, GR = ETO.GROUPS.filter(g => g.sec === 'guide'), pg = r => r[0] + '.html', inG = s => { const g = GR.find(x => ETO.slug(x) === s); return g ? k => g.files.includes(k + '.html') : null; };
  const items = t => { const L = t.split(/;\s+/).filter(Boolean), up = x => x.charAt(0).toUpperCase() + x.slice(1); return L.length > 1 ? `<ul>${L.map(x => `<li>${esc(up(x))}</li>`).join('')}</ul>` : `<p>${esc(up(t))}</p>`; };
  const card = (r, open) => `<details class="ff-r"${open ? ' open' : ''}><summary><b>${esc(r[2])}</b><span>${esc(ETO.nameOf(pg(r)))}</span></summary><div>${r[3] ? `<h4>Likely causes</h4>${items(r[3])}` : ''}${r[4] ? `<h4>Check first</h4>${items(r[4])}` : ''}<p class="ff-l"><a href="${ETO.at(pg(r), r[1])}">${r[0] === 'troubleshoot' ? 'All checks and values' : 'Open the guide here'}</a>${r[5] ? ETO.lessonLink(r[5], 'pr').replace('">', '"><u>Practise it</u> ') : ''}</p></div></details>`;
  function ffDraw(box) {
    const g = inG(FF.g), L = FF.q.trim() || g ? ETO.faults(FF.q, g) : [], all = window.ETO_FAULTS || [];
    if (!L.length) { box.innerHTML = (FF.q.trim() ? '<p class="ff-c" role="status">Nothing fits. Use fewer words, for example only the equipment: “radar”, “pump”, “UPS”.</p>' : `<p class="ff-c">${all.length} alarms and symptoms from ${new Set(all.map(r => r[0])).size} guides. Or choose the equipment:</p>`) +
      `<div class="ff-g">${GR.map(x => [x, all.filter(r => x.files.includes(pg(r))).length]).filter(x => x[1]).map(([x, n]) => `<button type="button" data-g="${ETO.slug(x)}">${esc(x.name)}<b>${n}</b></button>`).join('')}</div>`; return; }
    const nm = g ? GR.find(x => ETO.slug(x) === FF.g).name : ''; let h = `<p class="ff-c" role="status"><b>${L.length}</b> ${L.length === 1 ? 'result' : 'results'}${nm ? ` in ${esc(nm)} <button type="button" data-g="">All equipment</button>` : ''}</p>`, last = '';
    h += L.slice(0, FF.n).map(([, r], i) => { const t = !FF.q.trim() && r[0] !== last ? `<h3>${esc(ETO.nameOf(pg(r)))}</h3>` : ''; last = r[0]; return t + card(r, !!FF.q.trim() && !i); }).join(''); box.innerHTML = h + (L.length > FF.n ? `<button type="button" class="btn" data-more="1">Show more (${L.length - FF.n})</button>` : '');
  }
  const FIND = { id: 'find', icon: '🔎', title: 'Search by alarm or symptom', noActions: true, inputs: [], arg: a => { FF.q = a; FF.g = ''; FF.n = 8; },
    run: () => { setTimeout(() => { const b = document.getElementById('ffL'); if (b) ffDraw(b); }, 0); return { head: '<span></span>', html: `<div class="ff"><label for="ffQ">What do you see or hear?</label><div class="ff-q"><input id="ffQ" type="search" value="${esc(FF.q)}" placeholder="Low insulation, breaker does not close" autocomplete="off" enterkeyhint="search"></div><div id="ffL"></div></div>`, notes: ['First checks only. Always follow the equipment manual, the ship’s safety management system and the permit to work. Isolate and prove dead before you touch conductors.'] }; } };
  if (typeof document !== 'undefined' && document.addEventListener && !window.ETO_FF_BOUND) { window.ETO_FF_BOUND = true; let tm;
    document.addEventListener('input', e => { if (e.target.id !== 'ffQ') return; FF.q = e.target.value; FF.n = 8; clearTimeout(tm); tm = setTimeout(() => { const b = document.getElementById('ffL'); if (b) ffDraw(b); }, 120); });
    document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('#ffL button'); if (!b) return; if (b.dataset.more) FF.n += 20; else { FF.g = b.dataset.g; FF.n = 12; if (!FF.g) FF.q = document.getElementById('ffQ').value; } ffDraw(document.getElementById('ffL')); }); }
  // Knowledge base: equipment -> symptom -> {t: title, c: likely causes (most likely first), k: ordered checks, m: [measurement, expected / good value], a: corrective actions, s: safety note}
  const SAFE_LV = 'Isolate, lock & tag, and prove dead (test–prove–test) before touching conductors. Live testing only with suitable CAT III/IV meter, insulated tools and permit where required.';
  const SAFE_VFD = 'VFD DC link stays charged after isolation – wait the time on the drive label (typically 5–15 min) and measure DC+ / DC− < 50 V before working.';
  const KB = {
    motor: {
      name: 'AC induction motor & starter', icon: '⚙️', s: SAFE_LV,
      sym: {
        nostart: { t: 'Motor will not start (no hum, no movement)', c: ['No supply – feeder breaker / fuse open or tripped', 'Control circuit dead – control fuse, control transformer, 24 V supply', 'Stop / emergency-stop circuit open, local-remote selector in wrong position', 'Interlock or permissive missing (PLC, pressure, level, door, brake, lube)', 'Overload relay tripped and not reset', 'Contactor coil open-circuit or contactor mechanically stuck', 'Loose / burnt terminal, open motor lead', 'VFD / soft-starter fault or not enabled'],
          k: ['Check alarm / fault history on starter, PLC and VFD', 'Verify incoming voltage at starter line side (all three phases)', 'Verify control voltage at coil terminals when start is commanded', 'Walk the control circuit: E-stop, stop PBs, selector, permissives, OL contact', 'Check contactor pulls in; if yes, measure voltage at load side T1–T3', 'Isolate and measure motor winding resistance & insulation'],
          m: [['Line voltage L1-L2 / L2-L3 / L3-L1', 'Nominal ±10 %, balanced within 1–2 %'], ['Control voltage at coil', 'Coil rating ±10 % (e.g. 230 VAC / 24 VDC)'], ['Contactor coil resistance', 'Finite, per datasheet – open = failed coil'], ['Winding resistance phase-phase', 'Three readings within ±2 %'], ['IR winding-earth (500/1000 V)', '> 5 MΩ LV motor (corrected to 40 °C)']],
          a: ['Restore supply / replace fuse after finding why it blew', 'Repair control circuit fault, replace coil or contactor', 'Clear interlock cause – do not bypass permissives', 'Repair terminals; replace or rewind motor if winding open'] },
        hum: { t: 'Motor hums but does not turn / stalls', c: ['Single-phasing – one phase lost (fuse, contact, cable)', 'Mechanical seizure – bearing failure, pump seized, brake not releasing', 'Very low voltage / excessive voltage drop on start', 'Load too high for starting method (star-delta on high-torque load)', 'Wrong connection (star/delta) or broken rotor bars'],
          k: ['STOP immediately – locked rotor overheats winding within seconds', 'Measure current in all three phases during the start attempt', 'Check fuses / contactor contacts / terminals for an open phase', 'Isolate, turn the shaft by hand / check brake release', 'Check voltage at motor terminals during start'],
          m: [['Phase currents during start', 'All three ≈ equal; one ≈ 0 A = single phasing'], ['Voltage at terminals during start', '≥ 85 % of rated'], ['Brake coil voltage (if fitted)', 'Rated value when released; air gap within limit']],
          a: ['Replace blown fuse / worn contactor contacts', 'Repair / replace seized bearing or driven equipment', 'Adjust brake air gap / replace rectifier', 'Change to soft starter / VFD or DOL if star-delta torque insufficient'] },
        ol: { t: 'Overload relay trips repeatedly', c: ['Genuine overload – mechanical load increased (clogged pump, throttling, damaged impeller, bearing)', 'Low or unbalanced supply voltage', 'Overload set incorrectly / wrong trip class for long start', 'Single phasing or high-resistance joint', 'Frequent starts – thermal memory not cooled', 'Winding fault (shorted turns)'],
          k: ['Compare relay setting with motor nameplate FLC', 'Measure running current in all phases and compare with FLC', 'Measure line voltage balance', 'Check driven equipment (discharge pressure, valve position, coupling)', 'Check start time vs trip class; count starts per hour', 'Isolate – winding resistance balance and IR'],
          m: [['Running current', '≤ nameplate FLC (× service factor)'], ['Current unbalance', '< 10 %'], ['Voltage unbalance', '< 1–2 %'], ['Winding resistance balance', '< 2 % difference']],
          a: ['Set relay to FLC (do not over-set to stop trips)', 'Fix mechanical cause / reduce load', 'Correct supply / repair joints', 'Use class 20/30 relay for long acceleration', 'Rewind / replace motor if shorted turns'] },
        highcur: { t: 'High running current (but no trip yet)', c: ['Mechanical overload or wrong pump duty point', 'Low supply voltage', 'High-resistance / bad bearing / misalignment', 'Wrong connection (motor wound for different voltage)', 'Frequency high (pump/fan load increases with speed³)', 'Partial winding short'],
          k: ['Measure current, voltage, frequency, and if possible kW & PF', 'Compare with previous trend readings', 'Check driven machine performance (pressure / flow)', 'Check bearing temperature and vibration'],
          m: [['Current vs FLC', '≤ 100 %'], ['Supply frequency', 'Rated ±1 %'], ['Power factor at load', '0.8 – 0.9 near full load']],
          a: ['Restore correct duty point (throttle / impeller)', 'Correct voltage (taps, AVR setting)', 'Replace bearings, realign coupling'] },
        unbal: { t: 'Unbalanced phase currents', c: ['Voltage unbalance in supply (single-phase loads, taps)', 'High-resistance connection on one phase', 'Contactor contact worn on one pole', 'Winding fault (shorted turns) or broken rotor bar', 'Earth fault developing on one phase'],
          k: ['Rotate the three supply leads one position at the motor: if the high current follows the supply phase → supply problem; if it stays on the motor terminal → motor problem', 'Measure voltage unbalance', 'Thermal-image the starter and terminal box', 'Contact resistance of contactor poles'],
          m: [['Current unbalance', '< 10 %'], ['Voltage unbalance', '< 1 %'], ['Contact resistance per pole', 'Within manufacturer value, poles similar']],
          a: ['Tighten / renew lugs and terminals', 'Replace contactor contacts', 'Rebalance single-phase loads', 'Repair motor if unbalance follows the motor'] },
        hot: { t: 'Motor overheating', c: ['Overload / high current', 'Blocked cooling – dirty fins, failed fan, fan cover blocked, high ambient', 'Too many starts', 'Voltage unbalance (6–10× current unbalance)', 'Running on VFD at low speed with self-cooled fan', 'Bearing friction'],
          k: ['Measure current and voltage balance', 'Check cooling air path and fan', 'Measure winding temperature (PT100 / resistance method)', 'Check VFD minimum speed and torque at low speed'],
          m: [['Frame temperature', 'Typically < 80–90 °C for class F with B rise (check datasheet)'], ['Winding temperature (PT100)', 'Below alarm (class F ≈ 140 °C)']],
          a: ['Clean motor, repair fan', 'Reduce load / starts', 'Fit forced-ventilation fan for low-speed VFD duty'] },
        vib: { t: 'High vibration / noise', c: ['Misalignment or soft foot', 'Unbalance (impeller, coupling)', 'Bearing damage (grease, contamination, electrical fluting from VFD)', 'Loose foundation bolts', 'Electrical: rotor bar fault, air-gap eccentricity (vibration at 2× line frequency)', 'Resonance at a VFD speed'],
          k: ['Check whether vibration disappears instantly when power is removed (electrical cause) or decays with speed (mechanical)', 'Check foundation, coupling and alignment', 'Measure vibration and bearing temperature', 'Listen / measure bearing condition (shock pulse)'],
          m: [['Vibration velocity (ISO 10816 / 20816)', 'Within zone A/B for machine class'], ['Bearing temperature', 'Stable, typically < 90 °C']],
          a: ['Realign, correct soft foot', 'Balance rotor / impeller', 'Replace bearings; for VFD motors use insulated bearing / shaft earthing brush', 'Skip resonant frequencies in VFD'] },
        dir: { t: 'Wrong direction of rotation', c: ['Two phases swapped after cable / motor change', 'Phase sequence of supply changed (shore supply, new generator)'],
          k: ['Check phase rotation with phase-sequence meter', 'Confirm with the equipment arrow before running pumps (dry-run damage)'],
          m: [['Phase sequence', 'L1-L2-L3 clockwise (per vessel standard)']],
          a: ['Swap any two phases at the motor terminals (not at the switchboard unless whole board is wrong)'] },
        ef: { t: 'Earth fault / low insulation on motor circuit', c: ['Moisture in winding or terminal box (condensation, wash-down, anti-condensation heater off)', 'Damaged cable insulation (chafing, crushed, gland)', 'Contaminated winding (oil, salt, carbon dust)', 'Winding insulation breakdown (age, overheating)'],
          k: ['Isolate, disconnect cable at motor', 'Megger cable and motor separately to locate the fault', 'Check heater operation and terminal-box gaskets', 'Record IR / PI and compare with history'],
          m: [['IR cable', '> 1 MΩ (ship circuits), typically ≫ 100 MΩ healthy'], ['IR motor (corrected to 40 °C)', '> 5 MΩ LV; PI ≥ 2']],
          a: ['Dry out motor (heaters, low-voltage dry-out current, oven) and retest', 'Clean / varnish winding', 'Replace damaged cable section', 'Rewind if insulation does not recover'] }
      }
    },
    gen: {
      name: 'Generator / alternator & AVR', icon: '🛢️', s: 'Generator terminals are live whenever the engine turns with excitation. Lock out the engine start AND the generator breaker; beware of residual magnetism and PMG output.',
      sym: {
        novolt: { t: 'Runs at speed but no / very low voltage', c: ['Loss of residual magnetism (after long standstill, after insulation test or reverse polarity)', 'AVR fuse blown or AVR failed', 'Exciter field open circuit / loose AVR wiring (F+/F−)', 'Rotating diode(s) failed short or open, varistor failed', 'PMG (if fitted) failed', 'Voltage-sensing wiring wrong / open'],
          k: ['Check speed (frequency) is correct', 'Check AVR fuses, LEDs and alarms', 'Measure exciter field voltage F+/F− (should be several V DC)', 'Measure residual voltage at terminals with AVR disconnected (few % of rated)', 'Test rotating diodes and varistor (stopped & isolated)', 'Flash the field per the manufacturer procedure (battery, correct polarity, short time)'],
          m: [['Residual voltage at terminals', '≈ 2–5 % of rated at rated speed'], ['Exciter field resistance', 'Per datasheet (typically 10–40 Ω)'], ['Rotating diode forward / reverse', 'Forward ≈ 0.4–0.7 V (diode test), reverse open']],
          a: ['Field flash (only per maker procedure)', 'Replace diode bridge / varistor as a set', 'Replace AVR (copy all settings / jumpers)', 'Repair sensing / field wiring'] },
        voltage: { t: 'Voltage too low / too high / unstable', c: ['AVR setpoint or droop (quadrature) setting wrong', 'Speed (frequency) wrong – AVR U/f roll-off active at low speed', 'Sensing lost on one phase → over-voltage', 'AVR stability (gain) setting causing hunting', 'Weak rotating diode → cannot carry load', 'Overload / very low PF load'],
          k: ['Check frequency first', 'Measure all three line voltages and AVR sensing input', 'Compare no-load and full-load voltage (regulation)', 'Check AVR stability adjustment and excitation current at load'],
          m: [['Steady-state voltage', 'Rated ±2.5 %'], ['Excitation current no-load vs full-load', 'Rises smoothly with load; compare with test report']],
          a: ['Adjust AVR set-point / droop / stability per maker', 'Repair sensing', 'Replace diodes / AVR'] },
        freq: { t: 'Low frequency / hunting / unstable speed', c: ['Governor / actuator problem, sticky fuel rack or linkage', 'Fuel supply restriction (filters, air in fuel)', 'Load sharing line fault between paralleled DGs', 'Governor gain / droop settings', 'Engine overload or turbocharger problem'],
          k: ['Observe hunting with DG alone vs in parallel', 'Check fuel pressure / filters', 'Check actuator signal and linkage freedom', 'Check load-sharing module signals (kW lines, bias)'],
          m: [['Frequency', 'Rated ±0.5 % steady state'], ['Actuator output', 'Steady, not oscillating']],
          a: ['Repair fuel system / linkage', 'Retune governor (gain, stability)', 'Repair load-sharing wiring'] },
        revp: { t: 'Reverse-power trip', c: ['Engine loses power while in parallel (fuel, governor, shutdown)', 'Poor load sharing – one DG unloaded', 'Synchronizing with incoming generator slower than bus', 'Wrong CT / VT polarity on relay'],
          k: ['Check engine alarms at time of trip', 'Check kW of each DG before trip (trend / PMS log)', 'Check sync slip direction (incoming should be slightly faster)', 'Verify relay CT polarity with a load test'],
          m: [['Reverse-power setting', 'Typically 2–15 % rated (by prime mover), 3–10 s'], ['kW sharing deviation', 'Within ±15 % of rated of largest unit']],
          a: ['Fix engine / governor fault', 'Adjust load-sharing', 'Correct synchroniser settings / CT polarity'] },
        sync: { t: 'Will not synchronize / breaker will not close', c: ['Frequency or voltage outside synchroniser window', 'Phase sequence different (after maintenance)', 'Breaker not charged / UV coil not energised / interlock', 'Sync-check relay fault or bus VT fuse blown', 'Dead-bus closing logic not satisfied'],
          k: ['Compare frequency, voltage and phase angle (sync scope)', 'Check breaker spring charged, UV coil voltage, closing coil supply', 'Check bus and generator VT fuses', 'Verify phase sequence after any cable work'],
          m: [['Δf / ΔV / Δφ at closing', '≤ 0.1–0.2 Hz, ≤ 5 %, ≤ ±10°']],
          a: ['Adjust governor / AVR set-points', 'Replace VT fuse / sync relay', 'Repair breaker closing circuit'] },
        ef: { t: 'Generator / bus earth fault alarm', c: ['Moisture in alternator (heater off on standby)', 'Cable / terminal insulation damage', 'Earth fault downstream on the bus (not in the generator)'],
          k: ['Check which bus section alarms; split the bus if possible', 'Megger alternator stator and main cable (isolated)', 'Use insulation monitor / portable fault finder on outgoing feeders'],
          m: [['Stator IR (corrected)', '> (kV + 1) MΩ; PI ≥ 2']],
          a: ['Dry out alternator; repair heater', 'Locate & repair downstream fault'] }
      }
    },
    vfd: {
      name: 'VFD / drive (incl. fault families)', icon: '🎛️', s: SAFE_VFD,
      sym: {
        oc: { t: 'Overcurrent trip', c: ['Acceleration ramp too short or high inertia', 'Mechanical jam / brake not released', 'Short circuit or earth fault in motor cable / motor', 'Wrong motor data / poorly tuned current controller', 'Output contactor opening / closing while running', 'Failed IGBT / current sensor'],
          k: ['Note: at start, during acceleration, at constant speed or decel?', 'Disconnect motor cable at drive and megger cable + motor (NOT the drive)', 'Check brake release and mechanical freedom', 'Check motor parameters and run motor identification', 'Check output contactor interlock'],
          m: [['Motor cable IR', '> 1 MΩ, typically ≫ 100 MΩ'], ['Motor winding balance', '< 2 %']],
          a: ['Lengthen ramps / increase current limit within motor rating', 'Repair cable / motor', 'Correct parameters', 'Replace power module only after cable/motor proved healthy'] },
        ov: { t: 'DC-bus over-voltage trip', c: ['Regenerative energy during deceleration or lowering (hoist, jacking, fan coasting)', 'Braking chopper / resistor failed or not enabled', 'Supply over-voltage or transients (capacitor switching)', 'Decel ramp too short'],
          k: ['Check when it trips (decel / lowering?)', 'Measure braking resistor resistance and check chopper fault', 'Check incoming voltage', 'Enable over-voltage controller or lengthen ramp'],
          m: [['Brake resistor value', 'Within ±10 % of nameplate'], ['DC bus at standstill', '≈ 1.35 × line voltage']],
          a: ['Increase decel time / enable OV control', 'Replace resistor / chopper', 'Fit active front end / regenerative unit for continuous regen'] },
        uv: { t: 'DC-bus under-voltage / supply phase loss', c: ['Supply dip (motor starting, generator transient)', 'Input fuse blown / phase loss', 'Loose input terminals', 'Pre-charge circuit or rectifier fault', 'DC-link capacitors aged'],
          k: ['Measure input phase voltages (all three)', 'Check input fuses and contactor', 'Check drive event log for supply dips', 'Check DC bus ripple'],
          m: [['Input voltage', 'Rated ±10 %, balanced'], ['DC bus', '≈ 1.35 × V_LL, low ripple']],
          a: ['Replace fuses / tighten terminals', 'Enable kinetic buffering / auto-restart if acceptable', 'Replace capacitors / pre-charge components'] },
        gf: { t: 'Earth fault / ground fault', c: ['Motor cable insulation failure', 'Moisture in motor / terminal box', 'Long motor cable – high capacitive leakage (nuisance)', 'Damaged output filter / sine filter'],
          k: ['Isolate, disconnect at drive, megger cable and motor separately', 'Check terminal box and glands for water', 'Check cable length vs drive limits / filter'],
          m: [['IR motor + cable', '> 1 MΩ']],
          a: ['Repair / dry insulation', 'Fit du/dt or sine filter for long cables', 'Adjust earth-fault sensitivity only per maker guidance'] },
        ot: { t: 'Drive over-temperature', c: ['Cooling fan failed', 'Blocked filters / heat sink fouled', 'Cooling water flow / temperature problem (liquid-cooled)', 'High ambient or switching frequency too high', 'Drive overloaded'],
          k: ['Check fans running and filters', 'Check cabinet air temperature and cooling water ΔT', 'Check load current vs rating', 'Reduce switching frequency'],
          m: [['Cabinet ambient', 'Within drive rating (often 40 °C, derate above)'], ['Heat-sink temperature', 'Below warning level']],
          a: ['Replace fan / filters, clean heat sink', 'Restore cooling water', 'Derate or upsize drive'] },
        comm: { t: 'Communication / fieldbus fault', c: ['Loose connector or damaged cable', 'Termination resistor missing / wrong', 'Wrong node address / baud rate after replacement', 'Controller (PLC) stopped or network switch failure', 'EMC – cable routed with power cables, screen not earthed'],
          k: ['Check status LEDs on drive and network module', 'Check termination and address', 'Check cable screen termination (360° gland)', 'Check PLC / switch status'],
          m: [['RS-485 / Profibus termination', '≈ 120 Ω / 220 Ω across data lines at each end (powered off)']],
          a: ['Re-make connectors, correct termination', 'Restore address / parameters', 'Re-route cable, earth screens properly'] },
        enc: { t: 'Encoder / speed feedback fault', c: ['Encoder cable damaged / connector loose', 'Encoder supply missing', 'Encoder coupling slip / bearing', 'Wrong pulses-per-rev parameter', 'Noise from unscreened cable'],
          k: ['Check encoder supply voltage', 'Check signal with scope / drive diagnostics while turning slowly', 'Check mechanical coupling'],
          m: [['Encoder supply', '5 V or 24 V ±5 %']],
          a: ['Replace cable / encoder', 'Correct PPR parameter', 'Improve screening'] },
        mol: { t: 'Motor overload (I²t) in drive', c: ['Mechanical overload', 'Motor parameter / thermal model wrong', 'Self-cooled motor at low speed', 'Brake dragging'],
          k: ['Compare output current with motor FLC', 'Check motor parameters', 'Check brake release / mechanical load'],
          m: [['Output current', '≤ motor FLC continuous']],
          a: ['Correct parameters', 'Reduce load or fit forced cooling', 'Repair brake'] }
      }
    },
    ups: {
      name: 'UPS system', icon: '🔋', s: 'A UPS output stays live on battery after the input is isolated. Isolate input, output, bypass AND battery; check for back-feed.',
      sym: {
        bypass: { t: 'UPS on bypass', c: ['Inverter overload / overtemperature', 'Inverter fault', 'Manual bypass switch selected', 'Output short circuit cleared on bypass'],
          k: ['Read UPS event log', 'Check load % and ambient temperature', 'Check maintenance bypass switch position'],
          m: [['Load', '≤ 80 % recommended']],
          a: ['Reduce load / restore cooling', 'Transfer back to inverter per maker procedure', 'Service inverter'] },
        batt: { t: 'Battery fault / short autonomy', c: ['Aged batteries (VRLA design life 3–5 or 10 years at 20–25 °C)', 'High battery temperature (life halves per +10 °C)', 'One weak block in the string', 'Loose / corroded inter-block links', 'Charger float voltage wrong'],
          k: ['Measure each block voltage on float and during a discharge test', 'Measure internal resistance / conductance of each block', 'Thermal-image connections', 'Check float voltage and temperature compensation'],
          m: [['Block float voltage (12 V VRLA)', '≈ 13.5–13.8 V at 20–25 °C, spread < ±0.2 V'], ['Internal resistance', '< 25–30 % above baseline']],
          a: ['Replace weak blocks / whole string if aged', 'Tighten / clean links', 'Correct charger settings'] },
        charger: { t: 'Rectifier / charger fault', c: ['Input supply out of tolerance', 'Input fuse blown', 'Rectifier module / fan failure', 'Over-temperature'],
          k: ['Check input voltage & frequency (generator vs shore)', 'Check fuses and fans', 'Event log'],
          m: [['Input voltage', 'Within UPS input window']],
          a: ['Restore supply / replace fuse', 'Replace module / fan'] },
        alarm: { t: 'Over-temperature / fan alarm', c: ['Fan failed', 'Room A/C failure', 'Filters blocked'],
          k: ['Check fans, filters, room temperature'], m: [['Room temperature', '20–25 °C for battery life']], a: ['Replace fans/filters, restore A/C'] }
      }
    },
    swbd: {
      name: 'Switchboard / ACB / MCCB', icon: '🔌', s: 'Main switchboard work needs bus isolation or a live-work permit with arc-flash PPE. Racked-out ACBs still have charged springs – discharge before handling.',
      sym: {
        noclose: { t: 'ACB will not close', c: ['Closing spring not charged (motor, limit switch, supply)', 'Under-voltage release not energised', 'Shunt trip permanently energised (protection relay / trip circuit)', 'Mechanical or electrical interlock (bus-tie, shore, generator)', 'Breaker not fully racked in (test/disconnected position)', 'Trip unit "ready" contact not made (tripped, needs reset)', 'Closing coil failed'],
          k: ['Check "spring charged" and "ready to close" indicators', 'Measure UV coil voltage', 'Check reset button / trip indicator', 'Check interlock conditions and PMS / synchroniser command', 'Measure closing coil supply when close is commanded', 'Attempt manual close (mechanical) only if procedure allows'],
          m: [['UV coil supply', 'Rated ±10 %'], ['Closing coil resistance', 'Finite, per datasheet'], ['Charging motor current', 'Runs and stops at limit']],
          a: ['Repair charging motor / limit switch', 'Restore UV supply / repair trip circuit', 'Replace coil', 'Clear interlock condition'] },
        notrip: { t: 'Breaker will not trip / open', c: ['Shunt trip coil open / no supply', 'Mechanism stiff (lack of lubrication, age)', 'Trip unit fault'],
          k: ['Test trip with push button and remote command', 'Measure shunt coil resistance & supply', 'Secondary injection test of trip unit'],
          m: [['Opening time', 'Per maker (typ. 30–60 ms)']],
          a: ['Replace coil / trip unit', 'Service mechanism (maker service kit)'] },
        nuisance: { t: 'Nuisance / unexplained trips', c: ['Settings too close to load / inrush (Ii, Isd)', 'Earth-fault setting too sensitive', 'High-resistance joint heating the trip unit', 'Harmonics affecting thermal / electronic trip', 'Under-voltage release dropping on voltage dips'],
          k: ['Read trip unit memory (L/S/I/G, current)', 'Compare settings with coordination study', 'Thermal-image connections under load', 'Check voltage dips at motor starts'],
          m: [['Connection temperature rise', '< 10–15 K above similar joints']],
          a: ['Correct settings per study', 'Re-torque / clean joints', 'Add UV time delay'] },
        hot: { t: 'Hot joint / busbar or cable lug overheating', c: ['Loose bolted joint / wrong torque', 'Oxidised contact surfaces', 'Undersized cable / overloaded circuit', 'Unbalanced load'],
          k: ['Thermal-image under load (> 40 % load)', 'Measure load current per phase', 'Ductor (micro-ohm) test after isolation'],
          m: [['ΔT vs similar component', '1–10 K monitor, 10–20 K repair soon, > 20 K urgent (typical IR-thermography guidance)']],
          a: ['Isolate, clean, re-torque to specified value', 'Replace damaged lugs / bolts', 'Re-balance or upsize'] }
      }
    },
    batt: {
      name: 'Battery & DC charger', icon: '🔋', s: 'Batteries cannot be isolated internally – use insulated tools, remove rings/watches, ventilate (hydrogen), wear eye protection.',
      sym: {
        low: { t: 'Low DC voltage / battery discharged', c: ['Charger failed or off', 'Charger current limit too low for load', 'Battery aged / failed cell', 'Excessive DC load or a DC earth fault'],
          k: ['Measure charger output voltage and current', 'Measure load current', 'Measure each cell / block voltage', 'Check DC earth-fault alarm'],
          m: [['Float voltage (lead-acid)', '2.23–2.27 V/cell (VRLA) at 20–25 °C'], ['NiCd float', '1.40–1.45 V/cell']],
          a: ['Repair charger', 'Replace weak cells / blocks', 'Remove fault / excess load'] },
        gassing: { t: 'Overcharging / gassing / hot battery', c: ['Float or boost voltage set too high', 'Temperature compensation missing', 'Charger stuck in boost', 'Shorted cell causing others to overcharge'],
          k: ['Measure charger float & boost voltages', 'Measure cell temperatures', 'Check ventilation fan'],
          m: [['Cell temperature', 'Close to ambient; > 10 K above = alarm']],
          a: ['Correct voltage / enable temp compensation', 'Replace shorted cell', 'Restore ventilation'] },
        dcearth: { t: 'DC earth fault alarm', c: ['Moisture in junction boxes / solenoid valves', 'Damaged cable on deck', 'Failed device (relay coil, sensor) with leakage to earth'],
          k: ['Read earth-fault meter: + or − pole to earth?', 'Isolate DC feeders one at a time (with permission – some are critical) until alarm clears', 'Megger the identified circuit with electronics disconnected'],
          m: [['Pole-to-earth voltage', 'Balanced ≈ half system voltage each when healthy']],
          a: ['Dry / repair junction box or device', 'Replace damaged cable'] }
      }
    },
    earth: {
      name: 'Insulation monitor alarm (IT system)', icon: '⏚', s: SAFE_LV,
      sym: {
        alarm: { t: 'Low insulation / earth fault alarm on 440 V or 230 V bus', c: ['Moisture / condensation in deck equipment (lights, heaters, motors) after rain or wash-down', 'Damaged cable', 'Heating elements with deteriorated insulation', 'Galley / laundry equipment'],
          k: ['Note insulation reading and time; check if it changed with weather or equipment switching', 'Check whether one phase voltage to earth is low (indicates faulted phase)', 'Use the insulation-monitor locator or portable fault finder if fitted', 'Otherwise switch off non-essential feeders one at a time (with permission) and watch the reading', 'When the feeder is found, isolate and megger each consumer'],
          m: [['Phase-to-earth voltages (IT 440 V)', 'Healthy ≈ 254 V each; faulted phase → low, others → up to 440 V'], ['Feeder IR', '> 1 MΩ (ship circuits)']],
          a: ['Repair / dry the faulty consumer', 'Record the fault in the log', 'Do not leave a first earth fault uncleared – a second fault on another phase causes a phase-to-phase short'] }
      }
    }
  };
  if (window.ETO_GRAB) window.ETO_GRAB(KB); // tools/build_faults.js reads the symptoms
  const FAM = [
    ['Overcurrent (OC, F0001-type, "IOC")', 'Output current exceeded the hardware / software limit', 'Short ramps, jammed load, brake not released, motor or cable earth/short, wrong motor data, IGBT/current sensor fault', 'Megger motor + cable (drive disconnected); check brake & mechanics; check ramps & motor data'],
    ['DC over-voltage (OV)', 'DC link above trip level', 'Regeneration (decel, lowering), braking chopper/resistor failed, supply over-voltage', 'Lengthen decel, check resistor Ω & chopper, check supply voltage'],
    ['DC under-voltage / supply loss (UV)', 'DC link below trip level', 'Supply dip, blown input fuse, phase loss, pre-charge fault', 'Measure 3 input phases, fuses, event log of dips'],
    ['Earth / ground fault (GF, EF)', 'Sum of output currents ≠ 0', 'Motor cable or winding insulation, moisture, long cable leakage', 'Megger cable & motor separately; check terminal box'],
    ['Over-temperature (OT, heat-sink)', 'Heat-sink / module too hot', 'Fan failed, filters blocked, cooling water, ambient high, overload', 'Check fans, filters, water flow & temperature, load'],
    ['Motor overload (I²t, OL)', 'Motor thermal model exceeded', 'Overload, wrong motor parameters, self-cooled motor at low speed', 'Compare current with FLC; check parameters'],
    ['Phase loss (output)', 'Motor phase open', 'Loose terminal, output contactor, cable, motor winding open', 'Check output terminals & contactor, winding resistance'],
    ['Communication / fieldbus timeout', 'No telegram from controller', 'Cable, termination, address, PLC stopped, EMC', 'LEDs, termination, address, screen earthing'],
    ['Encoder / feedback fault', 'Speed signal lost / implausible', 'Cable, supply, coupling, PPR parameter', 'Encoder supply, signal, coupling'],
    ['Safe torque off (STO) active', 'Safety input open', 'E-stop chain, safety relay, wiring', 'Check STO inputs & safety circuit – never bridge'],
    ['Power module / desaturation / short circuit', 'IGBT protection operated', 'Output short, failed IGBT, gate driver', 'Megger output; if healthy → module replacement by service'],
    ['Pre-charge / DC charge fault', 'DC link failed to charge in time', 'Pre-charge resistor/contactor, input supply', 'Measure DC rise on power-up, check pre-charge circuit']
  ];
  const list = arr => '<ol class="steps">' + arr.map(x => `<li>${esc(x)}</li>`).join('') + '</ol>';
  const FAMHTML = `<h3>5 · Drive fault families (maker-independent)</h3><p>Almost every drive maker uses the same fault families under different codes. Find the family from the fault text in the drive manual, then use these causes and first checks.</p><table class="rt"><thead><tr><th>Fault family</th><th>Meaning</th><th>Common causes</th><th>First checks</th></tr></thead><tbody>${FAM.map(r => `<tr><td><b>${esc(r[0])}</b></td>${r.slice(1).map(x => `<td><span class="kb">${esc(x)}</span></td>`).join('')}</tr>`).join('')}</tbody></table>`;
  // "where to measure" drawings – one per equipment, shown between the check sequence and the measurements
  const TP = (D, x, y, n, k) => D.hs(k, `<circle cx="${x}" cy="${y}" r="11" fill="#2563eb"/><text x="${x}" y="${y + 4}" text-anchor="middle" style="fill:#fff;font-size:12px;font-weight:800">${n}</text>`);
  const ZZ = (x, y, v) => v ? `<path d="M${x} ${y}l-9 6 18 8-18 8 9 6" stroke="#dc2626" stroke-width="3" fill="none"/>` : `<path d="M${x} ${y}l6-8 8 16 8-16 6 8" stroke="#dc2626" stroke-width="3" fill="none"/>`;
  const TF = {
    gen: () => { const D = ETO.D; return ETO.fig({ id: 'tgn', title: 'Brushless generator – excitation path and test points (typical)', w: 860, h: 350, minw: 680,
      svg: D.box(20, 120, 140, 50, 'PMG', 'if fitted – feeds AVR', 'pmg') + D.pa('90,170 90,250', '') +
        D.box(20, 250, 140, 60, 'AVR', 'fuses · LEDs', 'avr') + D.pa('160,280 220,280', '') + D.box(220, 250, 140, 60, 'Exciter field', 'stator · F+ / F−', 'exf') +
        D.hs('rot', `<rect x="210" y="40" width="430" height="170" rx="12" fill="none" stroke="var(--mut)" stroke-dasharray="6 4"/>`) + D.t(224, 62, 'ROTOR – turns with the engine', 'zn', 'start') +
        D.pa('290,250 290,160', '') + D.t(298, 232, 'induces', 'bs', 'start') +
        D.box(230, 110, 120, 50, 'Exciter armature', 'AC', 'exa') + D.pa('350,135 380,135', '') + D.box(380, 110, 110, 50, 'Rotating diodes', '+ varistor', 'rd') + D.pa('490,135 520,135', '') +
        D.box(520, 110, 100, 50, 'Main field', 'DC', 'mf') + D.pa('620,135 670,135', '') + D.t(644, 124, 'induces', 'bs') +
        D.box(670, 110, 160, 50, 'Main stator', 'output windings', 'ms') + D.pa('750,160 750,250', '') + D.box(670, 250, 160, 60, 'Terminals', 'U · V · W → breaker', 'term') +
        D.pa('750,310 750,334 90,334 90,310', 'dash') + D.t(420, 328, 'voltage sensing', 'bs') +
        TP(D, 656, 280, 1, 't1') + TP(D, 60, 226, 2, 't2') + TP(D, 190, 262, 3, 't3') + TP(D, 846, 280, 4, 't4') + TP(D, 435, 96, 5, 't5') + TP(D, 374, 280, 6, 't6'),
      keys: {
        t1: ['① Speed / frequency', 'Check first that the engine runs at rated speed – frequency rated ±0.5 % steady state.'],
        t2: ['② AVR fuses, LEDs, alarms', 'A blown AVR fuse or a failed AVR gives no excitation.'],
        t3: ['③ Exciter field F+ / F−', 'Several V DC with the set running. Exciter field resistance per datasheet (typically 10–40 Ω, measured isolated).'],
        t4: ['④ Residual voltage at the terminals', 'With the AVR disconnected: ≈ 2–5 % of rated at rated speed. None → loss of residual magnetism (after long standstill, an insulation test or reverse polarity).'],
        t5: ['⑤ Rotating diodes and varistor', 'Stopped and isolated: forward ≈ 0.4–0.7 V (diode test), reverse open. Replace the diode bridge / varistor as a set.'],
        t6: ['⑥ Field flash', 'Only per the maker procedure – battery, correct polarity, short time.'],
        pmg: ['PMG (if fitted)', 'Permanent-magnet generator on the shaft – supplies the AVR. It gives output whenever the engine turns.'],
        avr: ['AVR', 'Compares the sensed voltage with the set-point and drives the exciter field current.'],
        exf: ['Exciter field (stator)', 'DC from the AVR (F+ / F−). Open circuit or loose AVR wiring → no excitation.'],
        rot: ['Rotor', 'Exciter armature, rotating diodes and main field all turn with the shaft – no brushes.'],
        exa: ['Exciter armature', 'AC induced by the exciter field.'],
        rd: ['Rotating rectifier', 'Diodes turn the exciter AC into DC for the main field; a varistor protects them. Failed short or open → low or no voltage.'],
        mf: ['Main field', 'DC field on the rotor that induces the output voltage in the main stator.'],
        ms: ['Main stator', 'Output windings. Earth fault: stator IR (corrected) > (kV + 1) MΩ, PI ≥ 2.'],
        term: ['Generator terminals', 'Live whenever the engine turns with excitation. Lock out the engine start AND the generator breaker; beware of residual magnetism and PMG output.'] } }); },

    swbd: () => { const D = ETO.D; const cs = [['racked in', 'service position', 'rk'], ['spring', 'charged', 'sp'], ['UV release', 'energised', 'uv'], ['no shunt', 'trip active', 'st'], ['trip unit', 'reset · ready', 'tu'], ['interlocks', 'bus-tie · shore', 'il'], ['anti-pump', 'not latched', 'ap']];
      const xs = cs.map((c, i) => 214 + i * 80), seg = [170, ...xs.flatMap(x => [x - 6, x + 6]), 740];
      return ETO.fig({ id: 'tsw', title: 'ACB will not close – every condition in the closing chain must be true (typical)', w: 860, h: 290, minw: 680,
      svg: D.box(20, 90, 150, 60, 'Close command', 'PMS · synchroniser · local', 'cmd') +
        seg.filter((_, i) => i % 2 === 0).map((a, i) => D.w(`${a},120 ${seg[i * 2 + 1]},120`)).join('') +
        cs.map((c, i) => D.ct(xs[i], 120, c[2], c[0]) + D.t(xs[i], 166, c[1], 'bs')).join('') +
        D.box(740, 90, 110, 60, 'Closing coil', 'supply on close', 'cc') +
        D.box(234, 220, 160, 50, 'Charging motor', 'limit switch · supply', 'cm') + D.pa('294,220 294,178', '') +
        TP(D, 294, 82, 1, 't1') + TP(D, 374, 82, 2, 't2') + TP(D, 534, 82, 3, 't3') + TP(D, 614, 82, 4, 't4') + TP(D, 795, 74, 5, 't5'),
      keys: {
        t1: ['① “Spring charged” / “ready to close”', 'Check these indicators first – they show most of the chain.'],
        t2: ['② UV coil voltage', 'Rated ±10 %. An under-voltage release that is not energised holds the breaker open.'],
        t3: ['③ Reset button / trip indicator', 'Trip unit “ready” contact not made → tripped, needs reset.'],
        t4: ['④ Interlocks and PMS / synchroniser command', 'Mechanical or electrical interlock (bus-tie, shore, generator). Clear the cause – do not bypass permissives.'],
        t5: ['⑤ Closing coil supply', 'Measure when close is commanded; closing coil resistance finite, per datasheet. Attempt a manual (mechanical) close only if the procedure allows.'],
        cmd: ['Close command', 'From the PMS, synchroniser or local push-button.'],
        rk: ['Racked in', 'Breaker not fully racked in (test / disconnected position) will not close.'],
        sp: ['Closing spring charged', 'Charged by the motor; check the motor, limit switch and supply.'],
        uv: ['Under-voltage release', 'Must be energised before the breaker can close.'],
        st: ['Shunt trip', 'Held energised by a standing trip signal (protection relay / trip circuit) → the breaker trips free as soon as it closes.'],
        tu: ['Trip unit', 'After a protection trip it must be reset before the breaker is ready.'],
        il: ['Interlocks', 'Bus-tie, shore and generator interlocks; PMS / synchroniser permissives.'],
        ap: ['Anti-pump relay', 'Lets the breaker close only once per close command. If the breaker trips while the close command is still held, it blocks a second close until the command is released – so the breaker cannot close and trip repeatedly. A held or stuck close command (PMS, synchroniser, push-button) therefore shows as “will not close” after a trip: remove the command, then close again.'],
        cc: ['Closing coil', 'Releases the charged spring. Failed coil → no close although every condition is made.'],
        cm: ['Spring-charging motor', 'Runs and stops at the limit switch. Racked-out ACBs still have charged springs – discharge before handling.'] } }); },

    motor: () => { const D = ETO.D; return ETO.fig({ id: 'tmo', title: 'DOL starter – power and control circuit test points (typical)', w: 860, h: 334, minw: 680,
      svg: D.bus(40, 360, 40, 'b', '440 V 3~ supply') + D.brk(120, 40, 110, 'cb') + D.w('120,110 120,130') + D.box(96, 130, 48, 36, 'K', '', 'k') + D.w('120,166 120,200') +
        D.box(96, 200, 48, 32, 'OL', '', 'ol') + D.w('120,232 120,274') + D.mot(120, 290, 'Motor 3~', 'mot') +
        D.dot(320, 40) + D.w('320,40 320,60') + D.box(260, 60, 120, 44, 'Control TX', '+ control fuse', 'ctx') +
        D.w('380,82 420,82 420,150 454,150') + D.ct(460, 150, 'es', 'E-stop', true, true) + D.w('466,150 524,150') + D.ct(530, 150, 'sp', 'Stop', true, true) +
        D.w('536,150 594,150') + D.dot(570, 150) + D.ct(600, 150, 'sb', 'Start', false, true) + D.w('606,150 674,150') + D.dot(630, 150) +
        D.ct(680, 150, 'il', 'Interlocks') + D.w('686,150 744,150') + D.ct(750, 150, 'olc', 'OL', true) + D.w('756,150 796,150') +
        D.hs('coil', `<circle class="sym" cx="810" cy="150" r="14"/>` + D.t(810, 155, 'K', 'lb')) + D.t(810, 186, 'coil', 'bs') +
        D.w('824,150 840,150 840,270 340,270 340,104') + D.w('570,150 570,200 594,200') + D.ct(600, 200, 'sl', 'K aux') + D.w('606,200 630,200 630,150') +
        TP(D, 60, 216, 1, 't1') + TP(D, 152, 54, 2, 't2') + TP(D, 810, 120, 3, 't3') + TP(D, 495, 118, 4, 't4') + TP(D, 152, 184, 5, 't5') + TP(D, 152, 290, 6, 't6'),
      keys: {
        t1: ['① Alarm / fault history', 'On the starter, PLC and VFD. Overload relay tripped and not reset?'],
        t2: ['② Incoming voltage – line side', 'All three phases L1-L2 / L2-L3 / L3-L1: nominal ±10 %, balanced within 1–2 %.'],
        t3: ['③ Control voltage at the coil', 'When start is commanded: coil rating ±10 % (e.g. 230 VAC / 24 VDC). Isolated: coil resistance finite – open = failed coil.'],
        t4: ['④ Walk the control circuit', 'E-stop, stop push-buttons, local / remote selector, permissives, OL contact – find where the voltage stops.'],
        t5: ['⑤ Load side T1–T3', 'If the contactor pulls in, measure here. During start: ≥ 85 % of rated at the terminals.'],
        t6: ['⑥ Motor winding', 'Isolated: winding resistance phase-phase within ±2 %; IR winding-earth > 5 MΩ for an LV motor (corrected to 40 °C), PI ≥ 2.'],
        cb: ['Feeder breaker / fuses', 'No supply – feeder breaker / fuse open or tripped.'],
        k: ['Main contactor', 'Coil open-circuit or contactor mechanically stuck. Contact resistance per pole within maker value, poles similar.'],
        ol: ['Overload relay', 'Running current ≤ nameplate FLC (× service factor). Repeated trips: check current and voltage unbalance, winding balance.'],
        mot: ['Motor', 'Phase currents during start: all three ≈ equal – one ≈ 0 A = single phasing.'],
        ctx: ['Control transformer and fuse', 'Control circuit dead – control fuse, control transformer, 24 V supply.'],
        es: ['Emergency stop', 'Normally closed – an open E-stop circuit stops everything.'],
        sp: ['Stop push-button', 'Normally closed.'],
        sb: ['Start push-button', 'Momentary; the K auxiliary contact holds the coil in after release.'],
        il: ['Interlocks / permissives', 'PLC, pressure, level, door, brake, lube; also the local / remote selector.'],
        olc: ['Overload contact', 'Normally closed – opens when the overload relay trips.'],
        sl: ['K auxiliary (seal-in)', 'Keeps the coil energised after the start button is released.'],
        coil: ['Contactor coil', 'Energised → main contacts close.'] } }); },

    vfd: () => { const D = ETO.D; return ETO.fig({ id: 'tvf', title: 'VFD power stage – test points (typical)', w: 860, h: 280, minw: 680,
      svg: D.t(20, 142, '440 V 3~', 'lb', 'start') + D.w('20,150 60,150') + D.box(60, 125, 70, 50, 'Fuses', '', 'fu') + D.w('130,150 170,150') +
        D.box(170, 90, 120, 120, 'Rectifier', 'diodes', 'rec') + D.w('290,100 470,100') + D.w('290,200 470,200') + D.t(300, 92, 'DC+', 'bs', 'start') + D.t(300, 218, 'DC−', 'bs', 'start') +
        D.dot(330, 100) + D.w('330,100 330,144') + D.hs('cap', `<rect class="hit" x="312" y="136" width="36" height="28"/><path class="w" d="M316 144h28M316 156h28"/>`) + D.w('330,156 330,200') + D.dot(330, 200) +
        D.dot(410, 100) + D.w('410,100 410,108') + D.res(410, 108, 140, 'br') + D.w('410,140 410,158') + D.box(392, 158, 36, 24, 'Ch', '', 'ch') + D.w('410,182 410,200') + D.dot(410, 200) +
        D.box(470, 90, 120, 120, 'Inverter', 'IGBTs', 'inv') + D.w('590,150 744,150') + D.t(667, 170, 'motor cable', 'bs') + D.mot(760, 150, 'Motor', 'mot') +
        D.t(20, 262, 'DC link stays charged after isolation – wait the label time (typically 5–15 min), then measure DC+ / DC− < 50 V.', 'warn', 'start') +
        TP(D, 150, 128, 1, 't1') + TP(D, 370, 150, 2, 't2') + TP(D, 440, 124, 3, 't3') + TP(D, 620, 128, 4, 't4') + TP(D, 700, 128, 5, 't5') + TP(D, 530, 74, 6, 't6'),
      keys: {
        t1: ['① Input phase voltages', 'All three phases: rated ±10 %, balanced. Check the input fuses and contactor.'],
        t2: ['② DC bus', '≈ 1.35 × V_LL (≈ 594 V DC on a 440 V supply), low ripple. High on deceleration → over-voltage trip; low → supply dip, phase loss or pre-charge fault.'],
        t3: ['③ Brake resistor', 'Isolated: within ±10 % of nameplate. A failed resistor or chopper gives over-voltage trips during deceleration or lowering.'],
        t4: ['④ Output current', '≤ motor FLC continuous (drive I²t overload).'],
        t5: ['⑤ Motor cable + motor IR', 'Disconnect the motor cable at the drive and megger cable and motor separately – NOT the drive. > 1 MΩ, typically ≫ 100 MΩ.'],
        t6: ['⑥ Temperatures', 'Cabinet ambient within the drive rating (often 40 °C, derate above); heat-sink below the warning level.'],
        fu: ['Input fuses', 'Blown fuse / phase loss → DC-bus under-voltage trip.'],
        rec: ['Rectifier', 'Diode bridge with pre-charge circuit – a pre-charge or rectifier fault stops the DC link charging.'],
        cap: ['DC-link capacitors', 'Aged capacitors → high ripple and under-voltage trips. Hold dangerous voltage after isolation.'],
        br: ['Brake resistor', 'Absorbs regenerated energy (hoist lowering, jacking, fan coasting).'],
        ch: ['Braking chopper', 'Switches the resistor across the DC link; failed or not enabled → over-voltage trip.'],
        inv: ['Inverter', 'IGBTs build the variable-frequency output.'],
        mot: ['Motor', 'Motor winding balance and IR are checked with the cable disconnected at the drive.'] } }); },

    ups: () => { const D = ETO.D; return ETO.fig({ id: 'tup', title: 'Double-conversion UPS – normal, battery and bypass paths (typical)', w: 860, h: 330, minw: 680,
      svg: D.t(20, 164, 'Mains in', 'lb', 'start') + D.w('20,180 80,180', 'm') + D.dot(80, 180) + D.w('80,180 120,180', 'in') +
        D.box(120, 155, 120, 50, 'Rectifier', 'charger', 'rec', 'in') + D.w('240,180 380,180', 'dc') + D.dot(310, 180) + D.w('310,180 310,240', 'bt') + D.box(260, 240, 100, 50, 'Battery', '', 'bat', 'bt') +
        D.box(380, 155, 120, 50, 'Inverter', '', 'inv', 'inv') + D.w('500,180 560,180', 'inv') +
        D.w('80,180 80,110', 'mv1') + D.dot(80, 110) + D.w('80,110 610,110 610,140', 'byp') + D.t(330, 102, 'static bypass', 'bs') +
        D.box(560, 140, 100, 80, 'Static', 'switch', 'ss', 'ss') + D.w('660,180 700,180', 'out') + D.dot(700, 180) + D.w('700,180 760,180', 'ld') + D.box(760, 155, 80, 50, 'Load', '', 'ld', 'ld') +
        D.w('80,110 80,50 388,50', 'mv2') + D.hs('msw', `<rect class="hit" x="384" y="30" width="32" height="28"/><circle class="jn" cx="388" cy="50" r="3"/><circle class="jn" cx="412" cy="50" r="3"/>` +
          `<g data-v="mo"><line class="w" x1="388" y1="50" x2="410" y2="36"/></g><g data-v="mc">` + D.w('388,50 412,50', 'mbp') + `</g>`) +
        D.w('412,50 700,50 700,180', 'mbp') + D.t(400, 26, 'maintenance bypass switch', 'bs') +
        `<g data-v="x"><path d="M44 173l14 14M58 173l-14 14" stroke="#dc2626" stroke-width="3.2" stroke-linecap="round"/>` + D.pa('322,240 322,182', 'c2') + D.t(310, 308, 'discharging', 'warn') + `</g>` +
        `<g data-v="sb">` + D.t(440, 228, 'inverter overload / fault', 'warn') + `</g>`,
      steps: [
        { t: 'Normal – double conversion', d: 'Mains → rectifier / charger → DC → inverter → static switch → load. The charger keeps the battery charged.', live: ['m', 'in', 'dc', 'bt', 'inv', 'ss', 'out', 'ld'], show: ['mo'] },
        { t: 'Mains lost – on battery', d: 'The battery feeds the inverter with no break; autonomy depends on the battery condition. A UPS output stays live on battery after the input is isolated.', live: ['dc', 'bt', 'inv', 'ss', 'out', 'ld'], show: ['mo', 'x'] },
        { t: 'On static bypass', d: 'Inverter overload / over-temperature, inverter fault, or an output short circuit cleared on bypass: the static switch transfers the load to the bypass supply. Read the event log, check load % (≤ 80 % recommended) and ambient temperature.', live: ['m', 'in', 'dc', 'bt', 'mv1', 'byp', 'ss', 'out', 'ld'], show: ['mo', 'sb'] },
        { t: 'Maintenance bypass selected', d: 'The manual switch feeds the load directly from the mains – check its position when the UPS reports bypass. Before work inside: isolate input, output, bypass AND battery, and check for back-feed.', live: ['m', 'mv1', 'mv2', 'mbp', 'ld'], show: ['mc'] }],
      keys: {
        rec: ['Rectifier / charger', 'Input voltage within the UPS input window.'],
        bat: ['Battery', 'VRLA block float ≈ 13.5–13.8 V (12 V block) at 20–25 °C; room 20–25 °C for battery life.'],
        inv: ['Inverter', 'Overload, over-temperature or fault → transfer to bypass.'],
        ss: ['Static switch', 'Transfers the load between inverter and bypass without a break.'],
        msw: ['Maintenance bypass switch', 'Manual bypass for maintenance – a “manual bypass selected” UPS stays on bypass.'],
        ld: ['Critical load', 'Keep ≤ 80 % of the UPS rating (recommended).'] } }); },

    batt: () => { const D = ETO.D; const fd = [[470, 'solenoids'], [610, 'relays · sensors'], [750, 'deck JBs']];
      return ETO.fig({ id: 'tbe', title: 'DC earth fault – read which pole, then isolate feeders one at a time (24 V example)', w: 860, h: 314, minw: 680,
      svg: D.box(20, 110, 110, 100, 'Battery /', 'charger 24 V DC', 'src') + D.w('75,110 75,70', 'pp') + D.bus(75, 820, 70, 'pp', '+ 24 V') + D.w('75,210 75,250', 'nn') + D.bus(75, 820, 250, 'nn') + D.t(75, 272, '− / 0 V common', 'lb', 'start') +
        D.dot(220, 70) + D.w('220,70 220,90') + D.res(220, 90, 140, 'efd') + D.w('220,140 220,180') + D.dot(220, 160) + D.res(220, 180, 230, 'efd') + D.w('220,230 220,250') + D.dot(220, 250) +
        D.w('220,160 264,160') + D.hs('efm', `<circle class="sym" cx="280" cy="160" r="16"/>` + D.t(280, 164, 'EF', 'bs')) + D.w('280,176 280,196') + D.earth(280, 196) +
        fd.map((f, i) => D.dot(f[0], 70) + D.brk(f[0], 70, 120, 'fb', 'F' + (i + 1), 'f' + (i + 1)) + D.w(`${f[0]},120 ${f[0]},150`, 'f' + (i + 1)) + D.box(f[0] - 45, 150, 90, 50, 'Feeder ' + (i + 1), f[1], 'fd', 'f' + (i + 1)) + D.w(`${f[0]},200 ${f[0]},250`, 'f' + (i + 1)) + D.dot(f[0], 250)).join('') +
        `<g data-v="fl">` + D.dot(610, 136) + D.w('610,136 626,136') + ZZ(626, 136) + D.w('654,136 664,136 664,140') + D.earth(664, 140) + D.t(640, 290, 'earth fault on F2 (+ side)', 'warn') + `</g>` +
        `<g data-v="h">` + D.t(310, 104, '+ pole → earth ≈ +12 V', 'lb', 'start') + D.t(310, 226, '− pole → earth ≈ −12 V', 'lb', 'start') + `</g>` +
        `<g data-v="fv">` + D.t(310, 104, '+ pole → earth ≈ 0 V', 'warn', 'start') + D.t(310, 226, '− pole → earth ≈ −24 V', 'warn', 'start') + `</g>` +
        `<g data-v="n1">` + D.t(400, 306, 'no change → restore F1', 'lb') + `</g><g data-v="n2">` + D.t(400, 306, 'alarm clears → F2 is the faulty circuit', 'lb') + `</g>`,
      steps: [
        { t: 'Healthy (fault not yet present)', d: 'The detector resistors split the battery: each pole sits at about half the system voltage to earth.', live: ['pp', 'nn', 'f1', 'f2', 'f3'], show: ['h'] },
        { t: 'Earth fault – which pole?', d: 'Moisture in a junction box or solenoid valve, damaged deck cable or a leaking device: here the + side of F2 is earthed, so + → earth falls to ≈ 0 V and − → earth reads the full −24 V. Read the earth-fault meter: + or − pole to earth?', live: ['pp', 'nn', 'f1', 'f2', 'f3'], show: ['fl', 'fv'] },
        { t: 'Isolate feeders one at a time', d: 'With permission (some DC feeders are critical) open one feeder and watch the meter. F1 off – no change: restore it before the next one.', live: ['pp', 'nn', 'f2', 'f3'], open: ['F1'], show: ['fl', 'fv', 'n1'] },
        { t: 'Alarm clears – feeder found', d: 'F2 off – the poles return to ≈ half voltage each: F2 is the faulty circuit. Megger it with the electronics disconnected to find the device or cable.', live: ['pp', 'nn', 'f1', 'f3'], open: ['F2'], show: ['fl', 'h', 'n2'] }],
      keys: {
        src: ['Battery / charger', '24 V DC example. The same method applies to 110 V DC.'],
        efd: ['Earth-fault detector resistors', 'Equal resistors from each pole to a centre point; the meter reads centre point to earth.'],
        efm: ['Earth-fault meter', 'Healthy: both poles ≈ half the system voltage to earth. A pole near 0 V to earth is the faulted pole.'],
        fb: ['Feeder breaker', 'Open one at a time, with permission, and watch the meter.'],
        fd: ['DC feeder', 'Moisture in junction boxes / solenoid valves, damaged deck cable or a failed device with leakage to earth are the usual causes.'] } }); },

    earth: () => { const D = ETO.D; const fd = [[320, 'Galley'], [460, 'Deck lighting'], [600, 'Laundry'], [740, 'Heaters']];
      return ETO.fig({ id: 'tie', title: 'Insulation alarm on an IT bus – find the feeder by switching off one at a time (typical)', w: 860, h: 330, minw: 680,
      svg: D.bus(40, 820, 70, 'b', '440 V switchboard (IT)') + D.dot(120, 70) + D.w('120,70 120,150') + D.box(40, 150, 160, 50, 'Insulation monitor', 'IMD', 'imd') + D.w('120,200 120,290') + D.dot(120, 290) +
        D.hs('hull', `<line class="hull" x1="20" y1="290" x2="840" y2="290"/><rect class="hit" x="20" y="282" width="820" height="16"/>`) + D.t(30, 310, 'hull', 'bs', 'start') +
        fd.map((f, i) => D.brk(f[0], 70, 140, 'fb', 'F' + (i + 1), 'f' + (i + 1)) + D.w(`${f[0]},140 ${f[0]},170`, 'f' + (i + 1)) + D.box(f[0] - 60, 170, 120, 50, f[1], 'non-essential', 'ld', 'f' + (i + 1))).join('') +
        D.w('460,220 460,236') + ZZ(460, 236, 1) + D.w('460,264 460,290') + D.dot(460, 290) + D.t(474, 258, 'earth fault', 'warn', 'start') +
        `<g data-v="lo">` + D.t(110, 236, 'LOW – alarm', 'warn', 'end') + `</g><g data-v="ok">` + D.t(110, 236, 'normal', 'lb', 'end') + `</g>` +
        `<g data-v="n1">` + D.t(320, 318, 'no change → restore', 'lb') + `</g><g data-v="n2">` + D.t(460, 318, 'reading recovers → feeder found', 'lb') + `</g>` +
        `<g data-v="mg">` + D.t(460, 318, 'isolate, then megger each consumer', 'lb') + `</g>`,
      steps: [
        { t: 'Alarm – note the reading', d: 'Note the insulation reading and time; did it change with weather or equipment switching? Check whether one phase voltage to earth is low (the faulted phase). Use the insulation-monitor locator or a portable fault finder if fitted.', live: ['b', 'f1', 'f2', 'f3', 'f4'], show: ['lo'] },
        { t: 'Switch off one feeder at a time', d: 'Otherwise, with permission, switch off non-essential feeders one at a time and watch the reading. No change → restore that feeder before trying the next.', live: ['b', 'f2', 'f3', 'f4'], open: ['F1'], show: ['lo', 'n1'] },
        { t: 'Reading recovers – feeder found', d: 'When the faulty feeder is off the insulation reading returns to normal.', live: ['b', 'f1', 'f3', 'f4'], open: ['F2'], show: ['ok', 'n2'] },
        { t: 'Megger each consumer', d: 'Keep the feeder isolated and megger each consumer on it: feeder IR > 1 MΩ (ship circuits). Typical culprits: moisture in deck equipment after rain or wash-down, damaged cable, heating elements, galley / laundry equipment.', live: ['b', 'f1', 'f3', 'f4'], open: ['F2'], show: ['ok', 'mg'] }],
      keys: {
        imd: ['Insulation monitor', 'Reads the insulation resistance of the whole IT bus to hull and alarms – it does not trip.'],
        hull: ['Hull', 'Earth reference of the IT system.'],
        fb: ['Feeder breaker', 'Switch off one at a time, with permission – non-essential feeders first.'],
        ld: ['Feeder', 'Moisture / condensation in deck equipment after rain or wash-down, damaged cable, heating elements and galley / laundry equipment are the usual causes.'] } }); }
  };
  // order follows the power flow on board: generator → switchboard → motor → drive → UPS → battery → IT earth fault
  const calcs = ['gen', 'swbd', 'motor', 'vfd', 'ups', 'batt', 'earth'].map(id => {
    const e = KB[id];
    const keys = Object.keys(e.sym);
    return {
      id, icon: e.icon, title: e.name, noActions: true,
      arg: 'sym', desc: 'Choose the symptom. You get the most likely causes (most likely first), an ordered check sequence, measurements with expected values and corrective actions.',
      inputs: [
        { k: 'sym', l: 'Symptom', opts: keys.map(k => [k, e.sym[k].t]), v: keys[0], wide: true }
      ],
      run: v => {
        const s = e.sym[v.sym];
        let h = `<h3 style="font-size:17px;text-transform:none;letter-spacing:0;color:var(--ink)">${esc(s.t)}</h3>`;
        h += `<h3>1 · Most likely causes</h3>${list(s.c)}<h3>2 · Check sequence</h3>${list(s.k)}`;
        if (TF[id]) h += TF[id]();
        h += `<h3>3 · Measurements & expected values</h3><table class="rt"><thead><tr><th>Measurement</th><th>Expected / healthy</th></tr></thead><tbody>${s.m.map(r => `<tr><td><span class="kb">${esc(r[0])}</span></td><td><span class="kb">${esc(r[1])}</span></td></tr>`).join('')}</tbody></table>`;
        h += `<h3>4 · Corrective actions</h3>${list(s.a)}`;
        if (id === 'vfd') h += FAMHTML;
        return { head: '<span></span>', verdict: { s: 'warn', t: '🦺 ' + esc(e.s) }, html: h, notes: ['Generic guidance – always follow the equipment manual, the vessel\'s safety management system and permit-to-work.'] };
      }
    };
  });
  // ---- Fault-finding flowcharts: drawn ladder + Yes/No walk-through ----
  // step: [key, question, sub, continue-answer ('yes'|'no'), fix title, fix sub, fix detail]
  const FC = {
    fmo: { title: 'Motor won\'t start', icon: '🔌', fig: 'tfm', end: ['Still no start', 'escalate – maker service / shore workshop'], s: SAFE_LV,
      intro: 'Motor with a DOL or star-delta starter that does not start at all (no hum, no movement). For a motor that hums but does not turn, use the AC motor section.',
      steps: [
        ['m1', 'Starter / PLC / drive free of faults?', 'read the alarm and fault history', 'yes', 'Read the fault', 'fix the cause it names', 'Read the alarm or fault text on the starter, PLC or drive. For drive faults use the drive fault families table in the Variable speed drive section.'],
        ['m2', 'Supply on all three phases?', 'line side of the starter', 'yes', 'Restore the supply', 'feeder breaker / fuse', 'Find why the breaker tripped or the fuse blew before you restore it. Expect nominal voltage ±10 %, balanced within 1–2 %.'],
        ['m3', 'Overload relay healthy?', 'not tripped', 'yes', 'Find why it tripped', 'then reset', 'Compare the setting with the nameplate full-load current and check the driven machine before resetting. See “Overload relay trips repeatedly”.'],
        ['m4', 'Contactor pulls in on start?', 'start commanded', 'yes', 'Fix the control circuit', 'E-stop, stops, selector, permissives, coil', 'Measure control voltage at the coil while start is commanded (coil rating ±10 %). Walk the circuit: emergency stop, stop buttons, local/remote selector, interlocks and permissives, overload contact. Coil resistance open = failed coil. Do not bypass permissives.'],
        ['m5', 'Voltage on all three motor terminals?', 'load side T1–T3', 'yes', 'Repair contactor / cable', 'contacts, terminals, motor leads', 'An open contactor pole, a burnt terminal or an open motor lead stops the motor.'],
        ['m6', 'Windings healthy?', 'isolated: resistance and IR', 'yes', 'Repair or rewind the motor', 'open winding or low IR', 'Isolate and lock off. Phase-to-phase winding resistances should agree within about ±2 %; insulation resistance above 5 MΩ for an LV motor (corrected to 40 °C).']] },
    ftr: { title: 'Breaker trips', icon: '⚡', fig: 'tft', end: ['No cause found', 'check settings, hot joints, harmonics'], s: SAFE_LV,
      intro: 'A circuit breaker with an electronic trip unit has tripped. The trip unit usually shows or stores which protection operated – read it before resetting.',
      steps: [
        ['t1', 'Short-circuit flag (Isd / Ii)?', 'short-time or instantaneous', 'no', 'Do not reclose', 'find the short circuit first', 'Isolate the outgoing circuit, inspect it and insulation-test the cable and consumer. Reclosing onto a short circuit can damage the breaker and switchboard.'],
        ['t2', 'Earth-fault flag (Ig)?', 'ground-fault protection', 'no', 'Find the earth fault', 'insulation test the circuit', 'Insulation-test the outgoing circuit and its consumers. See the Earth Fault Hunting guide.'],
        ['t3', 'Overload flag (Ir)?', 'long-time protection', 'no', 'Check the load', 'current vs setting', 'Measure the load current and compare with the Ir setting and the coordination study. Reduce the load or fix the driven equipment; do not raise the setting just to stop trips.'],
        ['t4', 'External trip?', 'UV release, protection relay, PMS', 'no', 'Check the trip source', 'UV supply, relay flags, PMS log', 'Under-voltage release dropping on a voltage dip, a shunt trip from a protection relay, or a preferential / PMS trip will open the breaker without an overcurrent flag. Read the relay flags and PMS event log.']] },
    fsy: { title: 'Generator won\'t sync', icon: '🔄', fig: 'tfs', end: ['Breaker still won\'t close', 'closing circuit – see ACB will not close'], s: SAFE_LV,
      intro: 'An incoming generator runs but its breaker will not close onto the live bus, in auto or in manual with the synchroscope.',
      steps: [
        ['y1', 'Breaker ready to close?', 'spring charged, UV energised, racked in', 'yes', 'Make the breaker ready', 'see ACB will not close', 'Check spring charged and ready-to-close indicators, the under-voltage coil supply, any trip flag needing reset, and that the breaker is fully racked in.'],
        ['y2', 'Generator and bus voltage both read?', 'VT fuses healthy', 'yes', 'Replace the VT fuse', 'after finding the cause', 'The synchroniser and sync-check relay need both voltages. A blown bus or generator VT fuse blocks closing.'],
        ['y3', 'Phase sequence the same?', 'after any cable work', 'yes', 'Correct the phase sequence', 'before any close attempt', 'Closing with a different phase sequence is a severe fault. Check with a phase-sequence meter after any cable or alternator work.'],
        ['y4', 'Δf and ΔV inside the window?', 'synchroscope / synchroniser', 'yes', 'Adjust governor / AVR', 'speed and voltage set-points', 'Typical closing window from this handbook: slip ≤ 0.1–0.2 Hz, voltage difference ≤ 5 %, phase angle ≤ ±10°. Use the synchroniser settings on board.'],
        ['y5', 'Close command at the phase window?', 'synchroniser output', 'yes', 'Synchroniser / sync-check relay', 'settings, output, dead-bus logic', 'A check synchroniser only allows closing when voltage, slip and phase are within limits. Check its settings, its output relay and the dead-bus closing logic.']] },
    fbv: { title: 'Generator won\'t build voltage', icon: '🔋', fig: 'tfv', end: ['Still no voltage', 'PMG, windings – maker service'], s: SAFE_LV,
      intro: 'A brushless generator runs at rated speed but gives no or very low voltage.',
      steps: [
        ['v1', 'Speed (frequency) correct?', 'engine at rated speed', 'yes', 'Fix the speed first', 'governor / engine', 'Most AVRs reduce voltage at low speed (U/f protection), so a low speed alone can give low voltage.'],
        ['v2', 'AVR fuses and alarms OK?', 'fuses, LEDs, alarms', 'yes', 'Replace the fuse / AVR', 'copy all settings first', 'Find why the fuse blew before replacing it. When replacing an AVR, copy all settings and jumpers.'],
        ['v3', 'Residual voltage present?', 'AVR disconnected, at rated speed', 'yes', 'Flash the field', 'only per the maker procedure', 'Residual voltage is about 2–5 % of rated. If it is lost (long standstill, insulation test, reverse polarity) flash the field with a battery, correct polarity, for a short time – exactly as the maker’s procedure says.'],
        ['v4', 'Exciter field voltage F+ / F−?', 'several V DC when running', 'yes', 'Repair AVR / field wiring', 'sensing and field leads', 'No field voltage with a healthy supply points to the AVR, an open exciter field or broken sensing or field wiring.'],
        ['v5', 'Rotating diodes and varistor OK?', 'stopped and isolated', 'yes', 'Replace diodes as a set', 'and the varistor', 'Diode test: forward about 0.4–0.7 V, reverse open. Replace the diode bridge and varistor as a set.']] }
  };
  const FCFIG = id => { const D = ETO.D, f = FC[id], n = f.steps.length, H = 82, M = 170;
    let s = '', keys = {};
    f.steps.forEach(([k, q, sub, ok, ft, fs, fd], i) => {
      const y = 20 + i * H, bad = ok === 'yes' ? 'no' : 'yes';
      s += D.box(20, y, 300, 52, q, sub, k, '', 'dsh neu') + D.pa(`320,${y + 26} 386,${y + 26}`) + D.t(353, y + 18, bad, 'warn') + D.box(390, y, 290, 52, ft, fs, k + 'f');
      s += D.pa(`${M},${y + 52} ${M},${y + H - 4}`) + D.t(M + 10, y + 70, ok, 'bs', 'start');
      keys[k] = ['Question', q + ' – ' + sub + '. Dashed boxes are decisions.']; keys[k + 'f'] = [ft, fd];
    });
    const y = 20 + n * H;
    s += D.box(20, y, 300, 52, f.end[0], f.end[1], 'end', '', 'alt'); keys.end = [f.end[0], f.end[1] + '. Collect your readings before calling for help.'];
    return ETO.fig({ id: f.fig, title: f.title + ' – flowchart (typical)', w: 700, h: y + 72, minw: 600, svg: s, keys }); };
  const FCWALK = id => `<div class="yw" data-f="${id}" data-i="0"></div>`;
  const ywRender = el => {
    const f = FC[el.dataset.f], i = +el.dataset.i, fig = el.closest('.card, section, .calc') || document;
    const sel = k => { const g = fig.querySelector(`#fg-${f.fig}`); if (!g) return; g.querySelectorAll('.hs.sel').forEach(x => x.classList.remove('sel')); const h = g.querySelector(`.hs[data-k="${k}"]`); if (h) h.classList.add('sel'); };
    const trail = (el.dataset.t || '').split('|').filter(Boolean).map(x => `<li>${esc(x)}</li>`).join('');
    let h = `<div class="yw-h">Walk-through · ${esc(f.title)}</div>${trail ? `<ol class="yw-t">${trail}</ol>` : ''}`;
    if (el.dataset.fix != null) {
      const st = f.steps[+el.dataset.fix]; sel(st[0] + 'f');
      h += `<div class="yw-r bad"><b>${esc(st[4])}</b> – ${esc(st[5])}<p>${esc(st[6])}</p></div>`;
    } else if (i >= f.steps.length) {
      sel('end'); h += `<div class="yw-r"><b>${esc(f.end[0])}</b> – ${esc(f.end[1])}</div>`;
    } else {
      const st = f.steps[i]; sel(st[0]);
      h += `<div class="yw-q"><span>${i + 1}/${f.steps.length}</span> <b>${esc(st[1])}</b> <small>${esc(st[2])}</small></div><div class="yw-b"><button type="button" data-a="yes">Yes</button><button type="button" data-a="no">No</button></div>`;
    }
    if (i > 0 || el.dataset.fix != null) h += `<div class="yw-b"><button type="button" data-a="reset">↺ Start again</button></div>`;
    el.innerHTML = h;
  };
  if (typeof document !== 'undefined' && document.addEventListener && !window.__ywOn) { window.__ywOn = 1;
    document.addEventListener('click', e => {
      const b = e.target.closest && e.target.closest('.yw button'); if (!b) return;
      const el = b.closest('.yw'), f = FC[el.dataset.f], i = +el.dataset.i, a = b.dataset.a;
      if (a === 'reset') { el.dataset.i = 0; el.dataset.t = ''; delete el.dataset.fix; }
      else { const st = f.steps[i]; el.dataset.t = (el.dataset.t ? el.dataset.t + '|' : '') + st[1] + ' → ' + (a === 'yes' ? 'Yes' : 'No');
        if (a === st[3]) el.dataset.i = i + 1; else el.dataset.fix = i; }
      ywRender(el);
    });
    new MutationObserver(() => document.querySelectorAll('.yw:empty').forEach(ywRender)).observe(document.body, { childList: true, subtree: true });
  }
  const FCSRC = {
    fmo: [['Motor Starters (this handbook)', 'starters.html', 1], ['Insulation Resistance Testing (this handbook)', 'irtesting.html', 1]],
    ftr: [['Schneider Electric – MicroLogic E trip history (Ir, Isd, Ii, Ig, Ap)', 'https://www.productinfo.schneider-electric.com/compactnsmicrologicae/doca0218-compact-ns-micrologic-a-e/English/DOCA0218EN_ComPacT%20NS_MicroLogic%20A-E_0000671377.xml/$/NS_MicA-E_HMI_TN_TripHist_0000677011']],
    fsy: [['DEIF – Auto-synchronisers', 'https://www.deif.com/instruments-and-switchboard-accessories/auto-synchronisers'], ['DEIF – HAS-111DG synchroniser', 'https://www.deif.com/products/has-111dg/'], ['ABB – SPAU 140 C synchro-check relay manual', 'https://library.e.abb.com/public/e2200263575f720cc1257b1300569432/FM_SPAU140C_EN_AAA.pdf']],
    fbv: [['Engineers Edge – Generator field flashing review', 'https://engineersedge.com/motors/generator_field_flashing.htm']]
  };
  const FCALCS = Object.keys(FC).map(id => { const f = FC[id];
    return { id, icon: f.icon, title: 'Flowchart – ' + f.title, noActions: true, inputs: [],
      run: () => ({ head: '<span></span>', verdict: { s: 'warn', t: '🦺 ' + esc(f.s) },
        html: `<p>${esc(f.intro)}</p>` + FCWALK(id) + FCFIG(id) +
          `<p>Work down the left column. A “fault” answer sends you right to the fix. Values are from this handbook’s Troubleshooting sections; maker manuals govern.</p>` +
          `<p><b>Further reading:</b> ${FCSRC[id].map(([t, u, int]) => int ? `<a href="${window.ETO_BUNDLE ? '#' : ''}${u}">${esc(t)}</a>` : `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}&nbsp;↗</a>`).join(' · ')}</p>`,
        notes: ['Generic guidance – always follow the equipment manual, the vessel\'s safety management system and permit-to-work.'] }) }; });
  const TSRC = {
    id: 'sources', icon: '📚', title: 'Sources & further reading', noActions: true, inputs: [],
    run: () => ({ head: '<span></span>', html: '<p>Public sources used to check the facts in the flowcharts. Links open the maker’s or publisher’s own page in a new tab; pages can move or change. The fault-finding steps are maker-independent practice – your vessel’s maker manuals and safety management system always come first.</p>' +
      `<ol class="srcs">${Object.values(FCSRC).flat().map(([t, u, int]) => `<li>${int ? `<a href="${window.ETO_BUNDLE ? '#' : ''}${u}">${esc(t)}</a>` : `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}&nbsp;↗</a>`}</li>`).join('')}<li>ISO 10816-3 / ISO 20816-3 – Mechanical vibration – evaluation of machine vibration by measurements on non-rotating parts (vibration zones used in the motor checks) <span class="muted">· ISO</span></li></ol>` +
      '<p><b>Publishers:</b> <a href="https://www.iso.org" target="_blank" rel="noopener">ISO&nbsp;↗</a></p>' })
  };
  ETO.page({
    title: 'Troubleshooting Assistant', icon: '🩺', accent: '#dc2626',
    subtitle: 'Type the alarm or symptom, or choose the equipment → symptom → likely causes → ordered checks → measurements → corrective action. Maker-independent, field-proven fault-finding logic.',
    refs: ['Maker-independent', 'Safe isolation first'],
    calcs: [FIND].concat(calcs, FCALCS, [TSRC])
  });
})();
