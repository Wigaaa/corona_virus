(function () {
  const { esc, R } = ETO;
  // Recommended preventive-maintenance steps per system: [interval, task, how / what to look for]
  // Intervals are typical marine practice – the vessel PMS, maker manuals and class requirements take precedence.
  const PM = {
    motor: ['⚙️', 'Motors & starters', 'Isolate, lock and prove dead before opening terminal boxes or starters.', [
      ['Daily / watch', 'Listen and feel during rounds', 'Unusual noise, vibration, smell of burning, hot frame; running current on panel ammeter as normal.'],
      ['Monthly', 'Running current – all three phases', 'Compare with nameplate FLC and previous readings; imbalance should stay below ≈ 10 %.'],
      ['Monthly', 'Cooling path', 'Fan cover, fins and air inlets clean and unobstructed; external fan intact.'],
      ['Monthly', 'Bearing condition', 'Temperature by touch / IR thermometer (typically < 80–90 °C), noise, vibration trend if measured.'],
      ['3-monthly', 'Anti-condensation heater', 'Heater energised when motor is stopped; check heater current or warm frame.'],
      ['Per lubrication plate', 'Bearing greasing', 'Correct grease type and quantity; open grease relief, run motor to purge excess. Do not over-grease.'],
      ['6-monthly', 'Terminal box', 'Gasket, glands and cable entry sealed; no moisture, tracking or discolouration; terminals tight.'],
      ['6–12-monthly', 'Insulation resistance', 'Megger winding to earth (500 V for ≤ 690 V motors), correct to 40 °C, compare with history; PI for motors > 100 kW.'],
      ['12-monthly', 'Starter / contactor', 'Contacts (wear, pitting), coil, arc chutes; overload relay set to nameplate FLC; terminal torque.'],
      ['12-monthly', 'Thermography under load', 'Starter, cable lugs and terminal box; investigate hot spots > 10 K above similar parts.'],
      ['12-monthly', 'Mechanical', 'Coupling, alignment and foundation bolts; soft foot; belt tension where fitted.'],
      ['Major overhaul', 'Workshop overhaul', 'Clean, dry and varnish winding, replace bearings, balance rotor, test winding resistance & IR.']]],
    gen: ['🛢️', 'Generators (alternator & AVR)', 'Lock out engine start AND generator breaker; beware of residual voltage from PMG / excitation.', [
      ['Daily', 'Running checks', 'Voltage, frequency, kW / kVAR sharing, power factor, winding & bearing temperatures, alarms.'],
      ['Weekly', 'Standby generator', 'Space heater on; no water, oil or dirt around air intake; breaker in correct position for auto start.'],
      ['Monthly', 'Air intake / filters', 'Clean or replace alternator air filters; check for oil mist ingress from engine.'],
      ['Monthly', 'Load sharing & PMS', 'kW sharing within limits on parallel running; load-dependent start/stop working.'],
      ['3-monthly', 'Bearings', 'Noise, temperature, grease per plate (or oil level for sleeve bearings).'],
      ['6-monthly', 'AVR & terminal box', 'Connections tight, no overheating, sensing fuses intact; AVR settings recorded.'],
      ['12-monthly', 'Insulation tests', 'Stator IR + PI, exciter and rotor IR (disconnect AVR and diodes first); compare with history.'],
      ['12-monthly', 'Rotating diodes & varistor', 'Visual and diode test (forward / reverse); replace as a set if one has failed.'],
      ['12-monthly', 'Load test', 'Run at high load; check voltage regulation, frequency, temperatures and current balance.'],
      ['Class survey cycle (often 30 months)', 'Protection relays', 'Secondary-injection test: reverse power, overcurrent, short-circuit, under/over-voltage, under-frequency, preferential trips.'],
      ['Per maker / 30–60 months', 'Generator ACB', 'Service mechanism, contact resistance (ductor), trip unit test.']]],
    swbd: ['🔌', 'Main & emergency switchboards (ACB / MCCB)', 'Busbar work only with the board dead or under a live-work permit with arc-flash PPE. Racked-out ACBs still hold charged springs.', [
      ['Daily', 'Visual & indications', 'Meters, lamps, insulation monitor / earth lamps reading; no smell or noise from panels.'],
      ['Monthly', 'Insulation monitor', 'Record reading; investigate any falling trend or alarm promptly.'],
      ['Monthly', 'Panel heaters & ventilation', 'Heaters and fans working; doors and seals closed.'],
      ['12-monthly', 'Thermography under load', 'Busbars, ACB / MCCB terminals and cable lugs at > 40 % load; compare similar components.'],
      ['12-monthly', 'ACB functional test', 'Spring charging, UV release, shunt trip, close / open, mechanical & electrical interlocks (bus-tie, shore, generators).'],
      ['12-monthly', 'Clean & inspect', 'Vacuum dust, check insulators and barriers, cable glands and earthing / bonding straps.'],
      ['30 months (survey)', 'Trip unit test', 'Secondary injection of ACB / generator protection; preferential trip and load-shedding functional test.'],
      ['30–60 months (dead)', 'Busbar joints', 'Re-torque joints to specified values, check for discolouration; contact resistance where specified.'],
      ['Per maker', 'ACB service', 'Lubricate mechanism, inspect arc chutes and main contacts; service kit per operation count.']]],
    vfd: ['🎛️', 'VFDs / drives', 'DC link stays charged after isolation – wait the label time and measure DC+ / DC− < 50 V.', [
      ['Weekly', 'Status & alarms', 'Warning / fault history read and recorded; cabinet temperature normal.'],
      ['Monthly', 'Cooling', 'Fans running; for liquid-cooled drives check coolant flow, temperature, pressure and leaks.'],
      ['3-monthly', 'Air filters', 'Clean or replace cabinet filters (more often in dusty / engine-room areas).'],
      ['6-monthly', 'Heat sink & cabinet', 'Clean dust from heat sink and boards with dry air / vacuum (ESD precautions).'],
      ['6-monthly', 'DC link', 'DC voltage and ripple in normal range; no capacitor bulging or leakage.'],
      ['12-monthly', 'Power connections', 'Terminal torque and thermography; cable glands and screen (EMC) terminations.'],
      ['12-monthly', 'Parameter backup', 'Save parameters to file / keypad with date; also after every change.'],
      ['12-monthly', 'Motor cable IR', 'Megger motor cable and motor with the DRIVE DISCONNECTED.'],
      ['12-monthly (spares)', 'Capacitor reforming', 'Reform DC capacitors of spare drives / modules in store per maker procedure.'],
      ['Per hours (≈ 30–50 k h)', 'Fan & capacitor replacement', 'Replace cooling fans and, per maker, DC capacitors before end of life.']]],
    ups: ['🔋', 'UPS systems', 'UPS output stays live on battery – isolate input, output, bypass and battery; check for back-feed.', [
      ['Weekly', 'Status', 'Mode (inverter / bypass), alarms, load %, displayed autonomy; room temperature 20–25 °C.'],
      ['Monthly', 'Event log', 'Review and record events, transfers and battery tests.'],
      ['3-monthly', 'Fans & filters', 'Fans running, filters clean.'],
      ['3-monthly', 'Battery block voltages', 'Float voltage of each block; spread small (≈ ±0.05 V/cell).'],
      ['6-monthly', 'Battery internal resistance', 'Measure each block; investigate > 25 % above baseline, replace > 50 %.'],
      ['12-monthly', 'Autonomy (discharge) test', 'Controlled discharge on real or dummy load; compare runtime with design.'],
      ['12-monthly', 'Bypass transfer test', 'Transfer to bypass and back per maker procedure.'],
      ['12-monthly', 'Connections', 'Terminal torque and thermography of power and battery connections.'],
      ['3–5 / 10 years', 'Battery replacement', 'Replace the battery string at design life or when capacity < 80 %.']]],
    batt: ['🔋', 'Batteries & DC chargers (24 V / 110 V DC)', 'Batteries cannot be switched off – insulated tools, no rings / watches, eye protection, ventilate.', [
      ['Daily', 'DC earth-fault meter', 'Both poles balanced to earth; investigate any earth fault.'],
      ['Weekly', 'Charger', 'Float voltage and current normal; no alarms; boost not stuck on.'],
      ['Monthly', 'Cell / block voltages', 'Within float range; no cell much higher or lower than the rest.'],
      ['Monthly', 'Vented cells', 'Electrolyte level and specific gravity; top up with distilled water only.'],
      ['Monthly', 'Ventilation', 'Battery room / locker fan or natural vents clear; no gas smell; temperature normal.'],
      ['3-monthly', 'Terminals', 'Clean, tight, petroleum jelly applied; no corrosion or swelling.'],
      ['12-monthly', 'Capacity test', 'Discharge test against rated capacity (e.g. emergency / GMDSS / UPS batteries).'],
      ['12-monthly', 'Charger test', 'Current limit, boost / float changeover, alarms (low / high voltage, earth fault, charger fail).']]],
    egen: ['🆘', 'Emergency generator & ESB', 'Ensure the test does not interrupt essential consumers unexpectedly; follow the SMS test procedure.', [
      ['Weekly', 'Pre-start checks', 'Fuel level, lube oil, coolant, start battery voltage / air pressure; second start source available.'],
      ['Weekly', 'Start & run', 'Start from local panel, check voltage and frequency, run off-load as per SMS.'],
      ['Monthly', 'Automatic start on blackout', 'Simulate loss of main supply; EDG starts and connects to the ESB within 45 s (SOLAS II-1/44).'],
      ['Monthly', 'On-load run', 'Run with emergency loads connected; check voltage, frequency, temperatures.'],
      ['Monthly', 'Changeover', 'Return to normal supply / back-synchronisation; interlock between MSB feeder and EDG breaker.'],
      ['Monthly', 'Room', 'Louvres, ventilation, heater, lighting and fuel tank quick-closing valve.'],
      ['12-monthly', 'Shutdowns & alarms', 'Overspeed, low LO pressure, high temperature tested.'],
      ['12-monthly', 'Generator insulation', 'Stator IR, AVR and terminal box check.']]],
    trf: ['🧲', 'Transformers (dry type)', 'Isolate both primary and secondary (including any back-feed) before opening the enclosure.', [
      ['Monthly', 'Temperature & noise', 'Winding temperature indicator / alarms; no unusual hum or smell.'],
      ['3-monthly', 'Ventilation', 'Fans (if fitted) running; enclosure filters and grilles clean.'],
      ['12-monthly', 'Thermography under load', 'Terminals, links and cable lugs.'],
      ['12-monthly', 'Clean & inspect', 'Remove dust from coils and ducts, check for tracking, cracks, loose spacers.'],
      ['12-monthly', 'Insulation resistance', 'HV–E, LV–E and HV–LV; compare with history.'],
      ['12-monthly', 'Connections & taps', 'Terminal torque; tap links in the recorded position.'],
      ['When suspect', 'Turns ratio & winding resistance', 'TTR within ±0.5 %; winding resistance balance within ≈ 2 %.']]],
    light: ['💡', 'Lighting, emergency lighting & navigation lights', 'Isolate the lighting circuit before changing fittings; navigation lights must stay available when under way.', [
      ['Daily / before departure', 'Navigation lights', 'All lamps lit, nav-light panel failure alarm tested, both supplies (main & emergency) available.'],
      ['Weekly', 'Lighting rounds', 'Failed lamps in machinery spaces, escape routes and deck areas replaced.'],
      ['Monthly', 'Emergency lighting', 'Function test from emergency source; escape-route and low-location lighting working.'],
      ['3-monthly', 'Deck fittings', 'Gaskets, glass and glands of deck / exposed fittings; no water ingress.'],
      ['12-monthly', 'Duration test', 'Battery-backed emergency fittings run for their rated duration.'],
      ['12-monthly', 'Circuit IR', 'Insulation test of lighting circuits (disconnect electronic drivers).']]],
    cable: ['🧵', 'Cables, junction boxes & deck equipment', 'Isolate circuits before opening junction boxes; follow Ex rules in hazardous areas.', [
      ['Monthly', 'Deck walk-round', 'Cable damage, chafing, loose cable trays and clamps, missing gland seals.'],
      ['3-monthly', 'Junction boxes on deck', 'Gaskets, lids and drain plugs; no water ingress or corrosion.'],
      ['6-monthly', 'Deck equipment', 'Socket outlets, heaters, winch / windlass terminal boxes – seals and insulation.'],
      ['12-monthly', 'Insulation of circuits', 'Megger deck and wet-area circuits; trend readings to find deterioration early.'],
      ['12-monthly', 'Earthing & bonding', 'Bonding straps and earth connections of deck equipment and cable armour.'],
      ['Per IEC 60079-17', 'Ex equipment', 'Visual / close / detailed inspection of Ex equipment in hazardous areas.']]]
  };
  // same order as the Troubleshooting Assistant – following the power flow on board
  const calcs = ['gen', 'egen', 'swbd', 'trf', 'motor', 'vfd', 'ups', 'batt', 'light', 'cable'].map(id => {
    const [icon, title, safe, rows] = PM[id];
    return {
      id, icon, title, noActions: true, inputs: [],
      desc: 'Recommended preventive-maintenance steps with typical intervals. Follow the vessel PMS and maker manuals where they differ.',
      run: () => ({ head: '<span></span>', verdict: { s: 'warn', t: '🦺 ' + esc(safe) }, html: `<table class="rt"><thead><tr><th>Interval</th><th>Task</th><th>How / what to look for</th></tr></thead><tbody>${rows.map(r => `<tr><td><b>${esc(r[0])}</b></td><td><span class="kb">${esc(r[1])}</span></td><td><span class="kb">${esc(r[2])}</span></td></tr>`).join('')}</tbody></table>` })
    };
  });

  // ---- Spares: one text section + a reorder calculator ----
  const X = (u, t) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}&nbsp;↗</a>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const SP_SRC = [
    ['Lloyd’s Register – Guidance information on spare gear (LR-GN-022)', 'https://www.lr.org/en/knowledge/lloyds-register-rules/guidance-notes/guidance-information-on-spare-gear/'],
    ['IACS – Rec 26 Rev.2 (Nov 2023): Spare parts for main internal combustion engines', 'https://iacs.org.uk/resolutions/recommendations/21-40/rec-26-rev2-cln'],
    ['IACS – Rec 27: Spare parts for auxiliary engines driving generators for essential services', 'https://iacs.org.uk/resolutions/recommendations/21-40/rec-27-rev1-cln'],
    ['IIMS – Safety critical equipment and spare parts guidance', 'https://www.iims.org.uk/wp-content/uploads/2018/04/Safety-Critical-Equipment-and-Spare-Parts-Guidance.pdf'],
    ['ABB – Capacitor reforming instructions (drives and converters)', 'https://library.e.abb.com/public/9ecf79a5a8df41189708d58761f33565/EN_Capacitor_reforming_instructions_INSTR_A4_H.pdf'],
    ['Schneider Electric / APC – UPS battery storage and recharge (FAQ)', 'https://www.se.com/us/en/faqs/FA175972'],
    ['Lighting Global – Sealed lead-acid battery storage (technical note)', 'https://www.lightingglobal.org/wp-content/uploads/2012/05/Technote_Issue9_SLA_BatteryStorage_TechNote_final.pdf'],
    ['Wikipedia – Reorder point', 'https://en.wikipedia.org/wiki/Reorder_point'],
    ['Shopify – Safety stock vs reorder point (formulas)', 'https://www.shopify.com/blog/safety-stock-vs-reorder-point']];
  const SPARES = {
    id: 'spares', icon: '📦', title: 'Spares', noActions: true, inputs: [],
    desc: 'Critical electrical spares, storage and shelf life, inventory and reorder, and what class says about spares.',
    run: () => ({ head: '<span></span>', html:
      '<h3>1 · Critical spares (examples)</h3><p>Spares for equipment whose sudden failure could cause a hazardous situation or stop the ship. The list below is a starting point taken from the faults in the ' + A('troubleshoot.html', 'Troubleshooting Assistant') + ' – the maker’s recommended spares lists and the company’s critical equipment list govern.</p>' +
      TB(['Equipment', 'Typical electrical spares to consider'], [
        ['Generators', 'AVR (with settings recorded), rotating diode set and varistor, AVR fuses, space heater'],
        ['Main and emergency switchboards', 'Breaker closing and under-voltage coils, shunt trip coil, charging motor, VT and control fuses, protection relay'],
        ['Motor starters', 'Contactors and coils for critical motors, overload relays, control fuses, control transformer'],
        ['Drives (VFD)', 'Cooling fans, control and I/O boards, fuses, a spare drive for critical duty where the maker recommends'],
        ['Steering gear', 'Contactors, overloads and control relays for the steering gear starters'],
        ['UPS and batteries', 'Fans, fuses, battery blocks of the same type'],
        ['Automation (IAS / PLC)', 'I/O cards, power supplies, communication modules – same firmware version'],
        ['General', 'Fuses of every rating fitted, lamps and LED drivers, terminals, cable glands, insulating tape and sleeves']]) +
      '<h3>2 · Storage and shelf life</h3>' + L([
        '<b>Electronic boards:</b> keep in the original antistatic (ESD) bags, dry and cool; handle with a wrist strap.',
        '<b>Spare drives:</b> ABB says the DC-link capacitors must be reformed if a drive has not been powered for a year or more – check the drive manual for the method.',
        '<b>Lead-acid (VRLA) batteries:</b> Schneider / APC: full recharge at least every 6 months when stored at −15 to +30 °C, every 3 months at +30 to +45 °C. Never store them discharged.',
        '<b>Motors and coils:</b> keep dry; insulation-test before fitting a motor that has been in store.',
        '<b>Check stored spares</b> during the PMS routines: condition, labels, part numbers and expiry dates.']) +
      '<h3>3 · Inventory and reorder</h3>' + L([
        'Link each spare to the equipment and to the PMS jobs that use it, so the system shows what is needed before the job.',
        'Set a <b>minimum (reorder point)</b> and a <b>maximum</b> for each critical item – the next section calculates them.',
        'Allow for long lead times to remote ports; record what was used after every repair and order the replacement at once.']) +
      '<h3>4 · Class and statutory</h3>' + L([
        'Spare gear is the owner’s responsibility in the company’s safety management system. Class publishes guidance rather than a full electrical spares list – for example Lloyd’s Register’s guidance note on spare gear.',
        'IACS Recommendations 26 and 27 list minimum recommended spare parts for main engines and for auxiliary engines driving generators for essential services.',
        'Check the flag state and class rules that apply to your ship for any spares they require.']) +
      '<p>Sources for this section: see <b>Sources &amp; further reading</b>.</p>',
      notes: ['General guidance – maker spares lists, the company critical equipment list and class / flag requirements govern.'] })
  };
  const REORDER = {
    id: 'reorder', icon: '🧮', title: 'Spares reorder calculator', desc: 'Reorder point (minimum) and maximum stock for one spare part.',
    formula: 'Safety stock = max usage × max lead time − avg usage × avg lead time\nReorder point = avg usage × avg lead time + safety stock\nMaximum = reorder point + order quantity',
    inputs: [
      { k: 'u', l: 'Average usage', u: 'pcs / month', v: 2, min: 0 },
      { k: 'um', l: 'Highest usage', u: 'pcs / month', v: 4, min: 0 },
      { k: 't', l: 'Average lead time to the ship', u: 'months', v: 1.5, min: 0 },
      { k: 'tm', l: 'Longest lead time to the ship', u: 'months', v: 3, min: 0 },
      { k: 'q', l: 'Order quantity', u: 'pcs', v: 6, min: 1 }],
    run: v => {
      if (v.um < v.u || v.tm < v.t) return { results: [], verdict: { s: 'bad', t: 'Highest usage and longest lead time must be at least the average values.' } };
      const ss = Math.ceil(v.um * v.tm - v.u * v.t), rop = Math.ceil(v.u * v.t + ss), mx = rop + Math.ceil(v.q);
      return { results: [R('Safety stock', ss, 'pcs', 0), R('Reorder point (minimum)', rop, 'pcs', 0, null, true), R('Maximum stock', mx, 'pcs', 0)],
        notes: ['Results rounded up to whole pieces.', 'Order when the stock on board falls to the reorder point.', 'For a critical spare with no regular usage, keep the quantity the maker or company list requires instead.'],
        verdict: { s: 'ok', t: `Order ${Math.ceil(v.q)} pcs when stock falls to ${rop} pcs.` } };
    }
  };
  const MSRC = {
    id: 'sources', icon: '📚', title: 'Sources & further reading', noActions: true, inputs: [],
    run: () => ({ head: '<span></span>', html: '<p>The rules and guidance this guide refers to, and public sources used to check the Spares section. Links open the publisher’s own page in a new tab; pages can move or change. The vessel PMS, maker manuals, class and flag requirements always come first.</p><ol class="srcs">' +
      '<li>SOLAS II-1 Reg. 44 – Starting arrangements for emergency generating sets <span class="muted">· IMO</span></li>' +
      '<li>IEC 60079-17 – Explosive atmospheres – Part 17: Electrical installations inspection and maintenance <span class="muted">· IEC</span></li>' +
      SP_SRC.map(([t, u]) => `<li>${X(u, t)}</li>`).join('') + '</ol>' +
      '<p><b>Publishers:</b> <a href="https://www.imo.org" target="_blank" rel="noopener">IMO&nbsp;↗</a> · <a href="https://webstore.iec.ch" target="_blank" rel="noopener">IEC&nbsp;↗</a> · <a href="https://iacs.org.uk" target="_blank" rel="noopener">IACS&nbsp;↗</a></p>' })
  };
  ETO.page({
    title: 'Preventive Maintenance & Spares (Guide)', icon: '🛠️', accent: '#16a34a',
    subtitle: 'Recommended preventive-maintenance steps for each electrical system, with typical intervals and what to look for – plus critical spares, storage and a reorder calculator.',
    refs: ['Typical marine practice', 'Vessel PMS & maker manuals govern'],
    calcs: calcs.concat([SPARES, REORDER, MSRC])
  });
})();
