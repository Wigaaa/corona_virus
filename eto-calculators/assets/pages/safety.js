(function () {
  const { esc } = ETO;
  const { heading: H, stepList: L, pageLink: A } = ETO.ui;
  const T = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const O = arr => `<ol class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ol>`;
  const NF1 = () => { const D = ETO.D; const ph = [['L1', 90], ['L2', 130], ['L3', 170]];
return ETO.fig({ id: 'sit', title: 'Insulated (IT) ship system – what one earth fault does (440 V example)', w: 860, h: 360, minw: 680,
  svg: D.box(20, 60, 140, 140, '440 V source', 'IT – not earthed', 'src') +
    ph.map(p => D.hs('ph', `<polyline class="hitp" points="160,${p[1]} 560,${p[1]}"/>` + D.w(`160,${p[1]} 560,${p[1]}`)) + D.t(168, p[1] - 6, p[0], 'lb', 'start')).join('') + D.t(568, 134, 'to consumers', 'bs', 'start') +
    D.hs('hull', `<line class="hull" x1="20" y1="330" x2="840" y2="330"/><rect class="hit" x="20" y="322" width="820" height="16"/>`) + D.t(30, 352, 'hull', 'bs', 'start') +
    D.dot(300, 170) + D.w('300,170 300,230') + D.box(210, 230, 170, 50, 'Insulation monitor', 'IMD – alarm only', 'imd') + D.w('300,280 300,330') + D.dot(300, 330) +
    `<g data-v="v1">` + ph.map(p => D.t(420, p[1] - 6, `${p[0]} → hull ≈ 254 V`, 'lb', 'start')).join('') + `</g>` +
    `<g data-v="v2">` + D.t(420, 84, 'L1 → hull 0 V', 'lb', 'start') + D.t(420, 124, 'L2 → hull 440 V', 'warn', 'start') + D.t(420, 164, 'L3 → hull 440 V', 'warn', 'start') + `</g>` +
    `<g data-v="f">` + D.dot(548, 90) + D.w('548,90 700,90 700,226') + `<path d="M700 226l-10 8 20 8-20 8 10 8" stroke="#dc2626" stroke-width="3" fill="none"/>` + D.w('700,258 700,330') + D.dot(700, 330) +
      D.t(714, 246, 'earth fault on L1', 'warn', 'start') + D.t(290, 306, 'low-insulation alarm', 'warn', 'end') + `</g>` +
    `<g data-v="p"><circle cx="470" cy="238" r="10" fill="none" stroke="var(--ink)" stroke-width="2.4"/><path d="M470 248v48l-12 34M470 296l12 34M470 258l20-86M470 258l-18 24" fill="none" stroke="var(--ink)" stroke-width="2.4" stroke-linecap="round"/>` + D.dot(490, 170) + D.t(500, 318, '440 V to hull', 'warn', 'start') + `</g>`,
  steps: [
    { t: 'Healthy insulated system', d: 'The neutral is not earthed. With balanced insulation each phase sits at about phase voltage to hull (440 / √3 ≈ 254 V). The insulation monitor reads high resistance.', show: ['v1'] },
    { t: 'First earth fault – no trip', d: 'L1 touches the hull. Nothing trips and the equipment keeps running; the insulation monitor alarms. L1 is now at hull potential, and the healthy phases rise to line voltage (440 V) to hull.', show: ['v2', 'f'] },
    { t: 'Touching a “healthy” phase', d: 'With the first fault present, a person touching L2 or L3 and the hull is across the full 440 V – far more dangerous than before. Find and clear earth faults promptly; conventional touch-voltage limit 50 V AC / 120 V DC (IEC 60364-4-41).', show: ['v2', 'f', 'p'] }],
  keys: {
    src: ['Generator / transformer', 'Most ship LV systems are insulated (IT): the star point is not earthed.'],
    ph: ['Phase conductors', 'Insulated from the hull; their voltage to hull depends on the insulation and leakage capacitance of the whole system.'],
    imd: ['Insulation monitor (IMD)', 'Measures the insulation resistance to hull and alarms on a low value – it does not trip. Watch it and clear faults.'],
    hull: ['Hull', 'Earthed metal structure – bonded equipment frames are at hull potential.'] } }); };
  const NF2 = () => { const D = ETO.D; const lk = (x, y) => `<path d="M${x - 6} ${y}v-6a6 6 0 0 1 12 0v6" fill="none" stroke="#d97706" stroke-width="2.4"/><rect x="${x - 9}" y="${y}" width="18" height="14" rx="2" fill="#f59e0b"/>` +
  `<rect x="${x + 14}" y="${y - 2}" width="56" height="18" rx="3" fill="#dc2626"/><text x="${x + 42}" y="${y + 11}" text-anchor="middle" style="fill:#fff;font-size:10.5px;font-weight:800">DANGER</text>`;
return ETO.fig({ id: 'sis', title: 'Safe isolation – lock off every source, then prove – test – prove (typical)', w: 860, h: 340, minw: 680,
  svg: D.bus(40, 260, 60, 'bm', 'Main switchboard 440 V') + D.brk(150, 60, 150, 'mb', 'M', 'pm') + D.w('150,150 150,200 560,200', 'pm') +
    D.bus(40, 260, 320, 'bh', 'Heater / control supply 230 V') + D.brk(240, 250, 320, 'hb', 'H', 'ph') + D.w('240,250 240,236 560,236', 'ph') +
    D.box(560, 170, 140, 90, 'Point of work', 'motor terminal box', 'pow', 'pm ph') +
    D.box(720, 60, 120, 50, 'Proving unit', 'known live source', 'pu') + D.box(720, 190, 120, 50, 'Voltage detector', 'two-pole', 'vd') +
    `<g data-v="s1">` + D.t(380, 222, 'two sources feed this job', 'lb') + `</g>` +
    `<g data-v="lk">` + D.hs('lock', lk(176, 100) + lk(266, 280)) + `</g>` +
    `<g data-v="p1">` + D.pa('780,190 780,112', 'c3') + D.t(790, 156, '✓ live', 'lb', 'start') + `</g>` +
    `<g data-v="td">` + D.pa('720,215 702,215', 'c3') + D.t(630, 286, '0 V – every phase to phase, to N and to earth', 'lb') + `</g>`,
  steps: [
    { t: 'Identify all sources', d: 'Plan the job: main supply, emergency supply, UPS, anti-condensation heaters, control and interlock circuits, back-feeds, stored energy. Here the motor has two sources. Get the permit / isolation certificate.', live: ['bm', 'bh', 'pm', 'ph'], show: ['s1'] },
    { t: 'Switch off, lock and tag', d: 'Breaker OFF (or racked out to “isolated”) at every point of isolation – a control-station push-button is not isolation. Personal padlock and danger tag on each; keep the key.', live: ['bm', 'bh'], open: ['M', 'H'], show: ['lk'] },
    { t: 'Prove the tester', d: 'Two-pole voltage detector to IEC 61243-3, proved on a known live source or proving unit.', live: ['bm', 'bh'], open: ['M', 'H'], show: ['lk', 'p1'] },
    { t: 'Test for dead at the point of work', d: 'Every phase to every phase, to neutral and to earth. Any voltage found: STOP and re-check the isolation.', live: ['bm', 'bh'], open: ['M', 'H'], show: ['lk', 'td'] },
    { t: 'Re-prove the tester', d: 'Prove it again on the live source – this shows it did not fail during the test. Then discharge stored energy, earth where required, barrier and sign the area.', live: ['bm', 'bh'], open: ['M', 'H'], show: ['lk', 'p1'] }],
  keys: {
    mb: ['Main supply breaker', 'Point of isolation – OFF or racked out, locked and tagged.'],
    hb: ['Heater / control supply breaker', 'Auxiliary supplies are easily forgotten – anti-condensation heaters, control supplies, external interlock voltages.'],
    lock: ['Padlock and danger tag', 'One person – one lock – one key. A tag alone is not an isolation.'],
    pow: ['Point of work', 'Where the test for dead is done – not at the switchboard.'],
    pu: ['Proving unit', 'Known live source used to prove the detector before and after the test.'],
    vd: ['Two-pole voltage detector', 'IEC 61243-3 (or a CAT-rated multimeter set correctly) with shrouded, fused probes. Non-contact “voltage sticks” are only an indication – never use them to prove dead.'] } }); };
  const NF3 = () => { const D = ETO.D; const pl = (x, y, c) => `<path d="M${x - 6} ${y}v-7a6 6 0 0 1 12 0v7" fill="none" stroke="${c}" stroke-width="2.4"/><rect x="${x - 9}" y="${y}" width="18" height="15" rx="2" fill="${c}"/>`;
return ETO.fig({ id: 'slb', title: 'Group isolation with a lock box (typical)', w: 860, h: 320, minw: 680,
  svg: [0, 1, 2].map(i => D.box(20, 40 + i * 100, 200, 60, `Isolation point ${i + 1}`, 'breaker / isolator OFF', 'ip')).join('') +
    D.box(500, 120, 200, 90, 'Lock box', 'isolation keys inside', 'lbx') +
    `<g data-v="s1">` + [0, 1, 2].map(i => D.hs('ap', pl(246, 62 + i * 100, '#2563eb')) + D.t(268, 76 + i * 100, 'AP', 'lb', 'start')).join('') + `</g>` +
    `<g data-v="s2">` + D.pa('290,70 496,150', 'c2') + D.pa('290,170 496,165', 'c2') + D.pa('290,270 496,180', 'c2') + D.t(390, 214, 'keys', 'bs') + `</g>` +
    `<g data-v="s3">` + D.hs('hasp', `<path class="w" d="M530 210v12h140v-12"/>`) + [540, 600, 660].map((x, i) => D.hs('wl', pl(x, 232, '#d97706')) + D.t(x, 266, `W${i + 1}`, 'lb')).join('') + `</g>` +
    `<g data-v="s4">` + D.t(600, 300, 'last personal lock off → keys released', 'lb') + `</g>`,
  steps: [
    { t: 'Authorised person locks the isolation points', d: 'The authorised person isolates and locks every isolation point, with a danger tag on every lock (name, date, reason, contact).', show: ['s1'] },
    { t: 'Keys into the lock box', d: 'The keys of those locks go into the lock box – nobody can now remove the isolation without opening the box.', show: ['s1', 's2'] },
    { t: 'Each worker adds a personal lock', d: 'Every person working adds their own padlock to the lock box: one person – one lock – one key. At a shift change the new person applies their lock before the leaving person removes theirs.', show: ['s1', 's2', 's3'] },
    { t: 'Job done – own lock off', d: 'Each worker removes only their own lock. Only when the last personal lock is off are the keys released to restore the isolation. Lost key / absent person: formal procedure authorised by the Chief Engineer / master.', show: ['s1', 's2', 's4'] }],
  keys: {
    ip: ['Isolation point', 'Must be lockable (breaker padlock attachment, racking-position lock, lockable isolator). If not lockable, remove fuses / withdraw the breaker and keep under control.'],
    ap: ['Authorised person’s lock', 'Locks the isolation point; its key goes into the lock box.'],
    lbx: ['Lock box', 'Holds the isolation keys while the work is in progress.'],
    hasp: ['Multi-lock hasp', 'Lets several people lock the same box.'],
    wl: ['Personal lock', 'Applied by each person working; nobody removes another person’s lock.'] } }); };
  const NF4 = () => { const D = ETO.D; const tx = t => 80 + t * 29.6, vy = v => 300 - v * 0.3714, tau = 47e3 * 9.4e-3 / 60;
const pts = Array.from({ length: 101 }, (_, i) => { const t = i * 0.25; return `${tx(t).toFixed(1)},${vy(650 * Math.exp(-t / tau)).toFixed(1)}`; }).join(' ');
const t50 = tau * Math.log(650 / 50), v15 = 650 * Math.exp(-15 / tau), vt = 650 * Math.exp(-1);
return ETO.fig({ id: 'sdc', title: 'DC-link discharge – the guide example: 9.4 mF, 47 kΩ bleed resistor, 650 V', w: 860, h: 344, minw: 680,
  svg: D.hs('wt', `<rect x="${tx(5)}" y="40" width="${tx(15) - tx(5)}" height="260" fill="color-mix(in srgb,#f59e0b 14%,transparent)"/>` + D.t((tx(5) + tx(15)) / 2, 56, 'typical drive-label wait: 5–15 min', 'bs')) +
    `<polyline class="ax" points="80,40 80,300 820,300"/>` +
    [0, 5, 10, 15, 20, 25].map(t => `<line x1="${tx(t)}" y1="300" x2="${tx(t)}" y2="306" stroke="var(--ink-2)"/>` + D.t(tx(t), 320, t, 'bs')).join('') + D.t(820, 338, 'time after isolation (min)', 'bs', 'end') +
    [0, 200, 400, 600].map(v => `<line x1="74" y1="${vy(v)}" x2="80" y2="${vy(v)}" stroke="var(--ink-2)"/>` + D.t(70, vy(v) + 4, v, 'bs', 'end')).join('') + D.t(80, 30, 'V DC', 'bs') +
    D.hs('sf', `<line x1="80" y1="${vy(50)}" x2="820" y2="${vy(50)}" stroke="#dc2626" stroke-width="2" stroke-dasharray="6 4"/>` + D.t(826, vy(50) + 4, '50 V', 'warn', 'start')) +
    D.hs('en', `<rect class="hit" x="560" y="64" width="270" height="20"/>` + D.t(820, 78, 'stored energy ½CV² ≈ 2 kJ at 650 V', 'lb', 'end')) +
    D.hs('bp', `<rect class="hit" x="560" y="86" width="270" height="22"/>` + D.t(820, 98, 'bleed resistor ≈ 9 W, continuously while running', 'bs', 'end')) +
    D.hs('cv', `<polyline class="hitp" points="${pts}"/><polyline class="crv" points="${pts}" stroke="var(--accent)"/>`) + D.t(92, 56, '650 V', 'lb', 'start') +
    D.hs('tau', `<circle cx="${tx(tau)}" cy="${vy(vt)}" r="5" fill="var(--accent)"/>` + D.t(tx(tau) + 10, vy(vt) - 8, 'τ = R·C ≈ 7.4 min → 37 % (≈ 239 V)', 'bs', 'start')) +
    D.hs('v15', `<circle cx="${tx(15)}" cy="${vy(v15)}" r="5" fill="#dc2626"/>` + D.t(tx(15) + 8, vy(v15) - 18, '≈ 85 V at 15 min – still not safe', 'warn', 'start')) +
    D.hs('t50', `<line x1="${tx(t50)}" y1="${vy(50)}" x2="${tx(t50)}" y2="300" stroke="var(--ink-2)" stroke-dasharray="3 3"/><circle cx="${tx(t50)}" cy="${vy(50)}" r="5" fill="var(--ink)"/>` + D.t(tx(t50) + 8, vy(50) - 8, '≈ 19 min', 'lb', 'start')),
  keys: {
    cv: ['Discharge curve', 'V = V₀ · e^(−t / RC). With 9.4 mF and a 47 kΩ bleed resistor, RC ≈ 442 s ≈ 7.4 min.'],
    tau: ['Time constant τ = R·C', 'After one τ the voltage is down to 37 % of the start value (≈ 239 V here).'],
    sf: ['Safe level (example)', '50 V used in the guide example. t = R·C·ln(V₀ / V_safe) = 442 s × ln(650 / 50) ≈ 19 min.'],
    wt: ['Drive-label wait time', 'Wait the time on the drive label (typically 5–15 min), then measure DC+ to DC−.'],
    v15: ['Not discharged at 15 min', 'This example still has about 85 V after 15 minutes – a failed or high-value bleed resistor makes it far longer. Always measure, never assume.'],
    en: ['Stored energy', 'E = ½CV² = ½ × 9.4 mF × 650² ≈ 2 kJ – enough to cause serious burns and a dangerous shock.'],
    bp: ['Bleed-resistor power', 'P = V² / R = 650² / 47 kΩ ≈ 9 W. The resistor sits across the DC link all the time, so it dissipates this continuously while the drive runs – that sets its rating. Replace like-for-like (same resistance and power rating, per the drive maker); a higher resistance makes the discharge longer.'],
    t50: ['≈ 19 min to 50 V', 'From the guide example – the time depends on the capacitance and the bleed resistor.'] } }); };
  const S = [
    ['hazards', '⚡', 'Electrical hazards on board', () =>
      H('Effects of current through the body (AC 50/60 Hz, hand-to-feet, approximate – IEC 60479-1)') + T(['Current', 'Typical effect'], [['≈ 0.5–1 mA', 'Threshold of perception'], ['≈ 5–10 mA', 'Painful; threshold of let-go – muscles may lock onto the conductor above this'], ['30 mA', 'Rated sensitivity of personal-protection RCDs'], ['≈ 50 mA and above (≈ 1 s)', 'Risk of ventricular fibrillation – potentially fatal'], ['Amperes', 'Severe burns, internal tissue damage, cardiac arrest']]) +
      `<p>Body resistance falls sharply when skin is wet or sweaty – marine conditions make <b>230 V and even 110 V dangerous</b>. 440 V and 690 V systems are lethal.</p>` +
      H('Hazards an ETO meets') + L(['<b>Electric shock</b> – direct contact with live parts, or indirect contact with faulty metalwork.', '<b>Arc flash</b> – a short circuit releases intense heat (thousands of °C), light and molten metal; burns at a distance, ignites clothing.', '<b>Arc blast</b> – pressure wave, flying debris, hearing damage.', '<b>Stored energy</b> – capacitors (VFD DC links, PF banks, cables), batteries, UPS back-feed, charged ACB springs.', '<b>Unexpected re-energisation</b> – someone else closes the breaker, automatic PMS / standby start, shore supply, generator back-feed.', '<b>Induced / residual voltage</b> – long cables, parallel circuits, rotating generators (PMG, residual magnetism).', '<b>Secondary injuries</b> – falls from height after a shock, rotating machinery starting.']) +
      H('Ship systems – what is different') + L(['Most ship LV systems are <b>insulated (IT)</b>: a first earth fault does not trip, so equipment keeps running with a fault – the insulation monitor must be watched and faults cleared.', 'With one earth fault present, the healthy phases rise to line voltage to hull – touching a "healthy" phase is then far more dangerous.', 'Conventional touch-voltage limit: <b>50 V AC / 120 V DC</b> (IEC 60364-4-41).']) + NF1()
    ],
    ['isolation', '🔒', 'Safe isolation procedure (LV)', () =>
      O(['<b>Plan</b> – identify the equipment and ALL energy sources: main supply, emergency supply, UPS, heaters, control and interlock circuits, back-feeds, stored energy.', '<b>Permit</b> – obtain the permit-to-work / isolation certificate; inform the OOW / Chief Engineer and anyone affected.', '<b>Switch off</b> at the point of isolation – breaker OFF, or withdrawable breaker racked out to "isolated". Switching off at a control station / push-button is NOT isolation.', '<b>Secure</b> – apply your personal padlock and danger tag; keep the key on you. Use a multi-lock hasp if several people work.', '<b>Isolate auxiliary supplies</b> – anti-condensation heaters, control supplies, external interlock voltages.', '<b>Prove the tester</b> on a known live source or proving unit.', '<b>Test for dead</b> at the point of work – every phase to every phase, to neutral and to earth.', '<b>Re-prove the tester</b> on the known live source.', '<b>Discharge stored energy</b> – wait the VFD / UPS discharge time and measure DC+ to DC−; discharge PF capacitors and long cables.', '<b>Earth</b> where required (HV, long cables, induced voltage).', '<b>Barrier and sign</b> the work area.', 'On completion: remove tools and earths, account for all persons, remove locks only by the person who applied them, cancel the permit, test before return to service.']) + NF2()
    ],
    ['loto', '🏷️', 'Lock-out / tag-out (LOTO) principles', () =>
      L(['<b>One person – one lock – one key.</b> Each person working applies their own padlock; nobody removes another person\'s lock.', '<b>Group isolation</b>: the authorised person locks the isolation points and places the keys in a lock box; every worker then adds a personal lock to the box.', '<b>Danger tag</b> on every lock: name, date, reason, contact – a tag alone is not an isolation.', '<b>Isolation points</b> must be lockable (breaker padlock attachments, racking-position locks, lockable isolators). If not lockable, remove fuses / withdraw the breaker and keep under control.', '<b>Key control</b>: key safe for system keys (e.g. HV interlocks); keys never left in locks.', '<b>Shift change</b>: hand over per the permit system – new person applies their lock before the leaving person removes theirs.', '<b>Lost key / absent person</b>: lock removal only under a formal procedure authorised by the Chief Engineer / master after confirming the person is safe and off the job.']) + NF3()
    ],
    ['loex', '🔐', 'LOTO worked examples', () =>
      '<p>Four typical jobs, worked through with the rules above. Equipment names and isolation points are examples – use the ship’s single-line diagrams, the permit system and the maker manuals.</p>' +
      H('1 · Pump motor on a DOL starter (motor change)') + T(['Step', 'Action', 'Check'], [
        ['Plan', 'Find all sources: MCC feeder, motor anti-condensation heater supply, control supply, any remote start', 'Single-line and control diagrams'],
        ['Permit', 'Permit to work and isolation certificate; tell the OOW / Chief Engineer', 'Standby pump started if the system needs it'],
        ['Isolate', 'MCC feeder breaker OFF; heater supply OFF', 'Stop button alone is not isolation'],
        ['Lock & tag', 'Personal padlock and danger tag on the feeder and heater breakers', 'Key on you'],
        ['Prove dead', 'Prove tester – test at the motor terminals L1-L2, L2-L3, L3-L1, each to earth – prove tester again', 'Heater terminals too'],
        ['Mechanical', 'Close the pump valves if the flow can turn the pump and motor', 'Back-flow can turn the motor'],
        ['Return', 'Remove tools, own lock off, cancel the permit, check rotation direction after reconnecting', 'Wrong rotation after a motor change is common']]) +
      H('2 · Switchboard feeder with a withdrawable ACB') + T(['Step', 'Action', 'Check'], [
        ['Plan', 'Identify the feeder and any other supply into the load (second feeder, bus-tie, shore, UPS)', 'Back-feeds'],
        ['Isolate', 'Open the ACB and rack it out to “isolated” / disconnected', 'Racking position indicator'],
        ['Lock & tag', 'Lock the racking mechanism or shutters in the isolated position; danger tag', 'Use the breaker’s lock attachment'],
        ['Stored energy', 'Discharge the closing springs before handling the racked-out breaker', 'Spring indicator shows discharged'],
        ['Prove dead', 'Prove – test – prove on the outgoing side at the point of work', 'All phases and to earth'],
        ['Earth', 'Apply earths where the procedure requires (long cables, induced voltage)', 'Earths listed on the permit'],
        ['Return', 'Remove earths and tools, own lock off, rack in, close only with the permit cancelled', 'Count the earths back']]) +
      H('3 · Motor fed by a VFD') + T(['Step', 'Action', 'Check'], [
        ['Isolate', 'Drive input breaker OFF and locked; also any separate control / fan supply', 'Drive display off is not proof'],
        ['Wait', 'Wait at least the discharge time on the drive label (typically 5–15 min)', 'Time noted on the permit'],
        ['Measure DC link', 'Measure DC+ to DC− at the drive terminals', 'Below 50 V before touching'],
        ['Motor side', 'Stop and secure the driven load – a turning motor, especially a permanent-magnet motor, generates voltage', 'Fan or pump wind-milling'],
        ['Prove dead', 'Prove – test – prove at the motor terminals and drive output', 'All phases and to earth'],
        ['Return', 'Own lock off, cancel the permit, restore and check parameters / rotation', 'Drive fault log clear']]) +
      H('4 · HV equipment (for example a 6.6 kV motor)') + T(['Step', 'Action', 'Check'], [
        ['Programme', 'Authorised person writes the switching programme and checks it against the single-line diagram', 'Only HV-authorised persons switch'],
        ['Isolate', 'Rack the circuit breaker to isolated / test; lock the shutters', 'Racking and shutter locks'],
        ['Prove dead', 'HV voltage indicator rated for the system, proved before and after', 'Never an LV tester'],
        ['Earth', 'Close the earthing switch or apply circuit main earths at all points of supply', 'Before the permit is issued'],
        ['Permit', 'Permit to work issued to the competent person; keys in the key safe', 'Work only inside the permit limits'],
        ['Testing', 'If earths must come off for an IR or hi-pot test – sanction-for-test, area cleared and barriered', 'Discharge and re-earth after the test'],
        ['Return', 'Cancel the permit, remove earths per the programme, switch back by the authorised person', 'Earths counted and logged']]) +
      `<div class="verdict warn"><span>⚠️</span><span>The company’s safety management system, the permit system and the maker’s instructions govern. If any reading shows voltage – STOP and re-check the isolation.</span></div>`
    ],
    ['test', '🧪', 'Prove – test – prove & test equipment', () =>
      O(['Use a two-pole voltage detector to <b>IEC 61243-3</b> (or a CAT-rated multimeter set correctly) with shrouded, fused probes (GS38 style: ≤ 4 mm exposed tip).', '<b>Prove</b> the detector on a known live source or proving unit.', '<b>Test</b> all conductors at the point of work: L1-L2, L2-L3, L3-L1, each L to N and to earth.', '<b>Prove</b> the detector again – shows it did not fail during the test.', 'Any voltage found: STOP – re-check the isolation.']) +
      H('Measurement categories') + T(['Category', 'Where on board', 'Example'], [['CAT IV', 'Origin of installation', 'Generator terminals, main switchboard incomers, shore connection'], ['CAT III', 'Distribution', 'Switchboards, MCCs, distribution boards, fixed motors'], ['CAT II', 'Socket-outlet loads', 'Portable equipment, appliances']]) +
      L(['Use an instrument rated for the highest category and voltage you may touch (e.g. CAT III 1000 V / CAT IV 600 V).', 'Non-contact "voltage sticks" are only an indication – never use them to prove dead.', 'Check leads and probes before each use; keep calibration current.'])
    ],
    ['hv', '🔌', 'High-voltage safety (> 1 kV)', () =>
      L(['Only <b>authorised persons</b> (appointed in writing, HV-trained) may switch or isolate HV equipment; competent persons work under their control.', 'A <b>written switching programme</b> is prepared and checked against the single-line diagram before switching.', 'Isolation points: breaker racked to the isolated / test position, shutters locked, earthing switch where provided.', 'Prove dead with an <b>HV voltage indicator</b> rated for the system, proved before and after.', 'Apply <b>circuit main earths</b> (earthing switch or portable earths) at all points of supply before issuing the permit; additional earths at the work location if required.', 'A <b>sanction-for-test</b> is issued when earths must be removed for testing (e.g. IR or hi-pot); the area is cleared and barriered.', 'Arc-rated PPE for switching; close doors and use remote / mechanical-interlock racking where available.', 'HV cables hold dangerous charge after an insulation test – discharge and earth before touching.'])
    ],
    ['stored', '⏳', 'Stored energy & back-feed', () =>
      T(['Source', 'Danger', 'Control'], [['VFD DC link', 'Hundreds of volts for minutes after isolation (e.g. ≈ 600–1000 V DC)', 'Wait the time on the drive label (typically 5–15 min), then measure DC+ to DC− < 50 V'], ['PF correction capacitors', 'Charged capacitors in the bank', 'Built-in discharge resistors – wait and measure; short and earth before touching'], ['Long cables / HV cables', 'Capacitive charge after IR tests; induced voltage from parallel circuits', 'Discharge through the tester / earth stick; apply earths'], ['UPS & batteries', 'Output live from battery with input off; batteries can never be switched off', 'Isolate input, output, bypass AND battery; insulated tools; check for back-feed'], ['Generators', 'Residual magnetism / PMG produce voltage whenever the shaft turns', 'Lock the engine start and the breaker; turning gear engaged'], ['Shore supply / bus-ties', 'Back-feed from another source', 'Isolate and lock all incomers and ties'], ['ACB closing springs', 'Mechanical energy – fingers / hands', 'Discharge springs before handling a racked-out breaker'], ['Motors driven by load', 'A turning motor (e.g. wind-milling fan, pump back-flow) generates voltage on VFD / permanent-magnet motors', 'Stop and secure the mechanical load']]) +
      `<p>Discharge time of a capacitor: <b>t = R·C·ln(V₀ / V_safe)</b> – e.g. 9.4 mF with a 47 kΩ bleed resistor from 650 V to 50 V ≈ 19 min. Always measure, never assume.</p>` + NF4()
    ],
    ['live', '🦺', 'PPE, tools & live working', () =>
      L(['<b>Dead working is the rule.</b> Live work only when it is unreasonable to work dead (e.g. fault-finding measurements), under a live-work permit and risk assessment, with a second competent person present.', '<b>Insulating gloves (IEC 60903)</b>: class 00 → 500 V AC, class 0 → 1000 V AC, class 1 → 7.5 kV, class 2 → 17 kV, class 3 → 26.5 kV, class 4 → 36 kV. Air-test before each use; leather over-gloves for protection.', '<b>Insulated tools (IEC 60900)</b>: 1000 V AC rated, double-triangle symbol; inspect for damage.', '<b>Arc-rated clothing</b>, face shield / arc hood and safety glasses for switching and live measurements in switchboards; no synthetic clothing; no rings, watches or chains.', '<b>Insulating mats</b> in front of switchboards (IEC 61111) kept in good condition.', 'Arc-flash incident energy depends on the fault current and clearing time – use the vessel arc-flash study / labels where available; maintenance mode on ACB trip units reduces the risk.', 'Keep the area clear, lighting adequate, and one hand away from earthed metal when measuring.'])
    ],
    ['ptw', '📝', 'Permit to work & responsibilities', () =>
      T(['Document', 'Purpose'], [['Permit to work (PTW)', 'Authorises a specific job, location, time and precautions'], ['Isolation certificate', 'Lists the isolation points, locks and proving tests'], ['Sanction for test', 'Allows energising / removing earths for testing under control'], ['Live-work permit', 'Exceptional live work with additional controls'], ['Hot-work / confined-space / work-at-height permits', 'Combined when electrical work involves these']]) +
      H('Roles') + L(['<b>Authorising officer</b> (Chief Engineer / master): approves the permit and the risk assessment.', '<b>Authorised person</b> (often the ETO): carries out / supervises the isolation and issues the isolation certificate.', '<b>Competent person</b>: does the work within the permit limits and stops if conditions change.', '<b>Everyone</b>: has the right and the duty to stop work if it is unsafe.']) +
      H('Before starting') + L(['Toolbox talk – hazards, controls, emergency arrangements.', 'Isolation verified by the person doing the work.', 'Tools and test equipment checked; PPE worn.', 'Permit displayed at the work site.'])
    ],
    ['special', '🔋', 'Batteries, heights, confined spaces & hazardous areas', () =>
      L(['<b>Batteries</b>: high short-circuit current (thousands of amps) – insulated tools, remove jewellery, cover terminals; hydrogen gas – ventilate, no sparks or naked flames; electrolyte – goggles, gloves, eyewash available.', '<b>Working at height</b> (masts, nav lights, deck lighting): harness and permit; a minor shock can cause a fatal fall – isolate whenever possible.', '<b>Confined spaces</b> (tanks, void spaces): gas test, ventilation, standby person; use low-voltage (e.g. 24 V) or Ex-rated portable lighting and tools – full entry procedure: ' + A('gasentry.html', 'Gas Detectors &amp; Enclosed Space Entry') + '.', '<b>Hazardous areas</b>: gas-free certificate and hot-work permit before opening Ex enclosures or using non-Ex test equipment.', '<b>Portable equipment</b>: inspected and tested; supply via RCD / isolating transformer in wet areas.'])
    ],
    ['emergency', '🚑', 'Emergency response to electric shock & electrical fire', () =>
      H('Electric shock') + O(['<b>Do not touch</b> the casualty while they may still be in contact with the supply.', '<b>Switch off</b> the supply / emergency stop. If impossible at LV, separate the person with dry non-conductive material (wood, plastic) – never at HV.', 'Raise the alarm; call the medical officer / bridge.', 'Check response and breathing – start <b>CPR</b> and use an <b>AED</b> as soon as available.', 'Treat burns (cool with water), and keep the casualty under observation – delayed heart problems are possible; seek medical advice even if the person seems well.']) +
      H('Electrical fire') + L(['Isolate the supply if safe to do so.', 'Use CO₂ or dry-powder extinguishers on live electrical equipment – never water or foam.', 'Close doors and ventilation of switchboard / battery rooms; follow the fire plan.', 'After a fire, inspect and insulation-test equipment before re-energising.'])
    ],
    ['arc', '🔥', 'About arc-flash calculations', () =>
      `<p>The whole subject, with drawings, clothing and real accidents: ${A('arcflash.html', 'Arc Flash')}.</p>` + `<p>Arc-flash incident energy (IEEE 1584) depends on electrode configuration, enclosure size, gap, bolted fault current and the exact protection clearing time. A simplified calculator can be dangerously wrong in either direction, so none is provided here.</p>` +
      L(['Use the vessel\'s arc-flash study and switchboard labels where available.', 'Prefer dead working; follow the company live-work procedure and the PPE category on the label.', 'Reduce risk: ACB maintenance mode, remote racking / switching, closed-door switching.', 'The Short-circuit & Protection page gives the fault currents and clearing times that feed an arc-flash study.'])
    ]
  ];
  ETO.page({
    title: 'Electrical Safety & Isolation (Guide)', icon: '🦺', accent: '#b91c1c',
    subtitle: 'Knowledge guide for ETOs: electrical hazards, safe isolation, lock-out / tag-out, prove-test-prove, HV safety, stored energy, PPE, permit to work and emergency response.',
    refs: ['IEC 60364-4-41', 'IEC 60479-1', 'IEC 61243-3', 'IEC 60903 / 60900', 'EN 50110-1', 'Company SMS / PTW'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
