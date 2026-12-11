(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const X = (u, t) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}&nbsp;↗</a>`;
  const NOTE = '<p>Knowledge guide for ETOs. Never work in a lift shaft, pit or on a car roof without the lift isolated, locked off and proved unable to move, under permit-to-work – crew have been killed by moving lifts on ships (AMSA Marine Notice 1/2020). Trapped-person release and brake release are done only by trained persons following the maker’s instructions. Flag state, class and the maker’s manuals govern.</p>';
  const GP = '<p class="muted"><b>General practice:</b> the points in this list are common practice, not taken from one rule or maker’s manual – your lift’s manuals govern.</p>';
  
  const RED = '#dc2626', GRN = '#16a34a', AMB = '#d97706';
  const ln = (pts, c = 'var(--ink-2)', w = 2.2, dash = '') => `<polyline points="${pts}" fill="none" stroke="${c}" stroke-width="${w}" ${dash ? 'stroke-dasharray="6 4"' : ''}/>`;
  const ac = (pts, c = 'var(--ink-2)', dash = '', w = 2.2) => `<polyline points="${pts}" fill="none" stroke="${c}" style="color:${c}" stroke-width="${w}" ${dash ? 'stroke-dasharray="6 4"' : ''} marker-end="url(#ah)"/>`;
  const circ = (x, y, r, k) => ETO.D.hs(k, `<circle class="sym" cx="${x}" cy="${y}" r="${r}"/>`);
  const tc = (x, y, s, c, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" style="font-size:11.5px;font-weight:700;fill:${c}">${s}</text>`;

  // ---------- Figure 1: traction lift layout (tap) ----------
  const F1 = () => { const D = ETO.D;
    let s = `<rect x="270" y="100" width="190" height="312" fill="none" stroke="var(--line-2)" stroke-width="2"/>` +
      D.box(300, 10, 200, 44, 'Machine', 'motor + brake + sheave', 'mc') +
      D.w('500,32 560,32') + D.box(560, 10, 170, 44, 'Controller', 'with drive (VFD)', 'ct') +
      circ(403, 76, 22, 'sh') +
      ln('381,76 381,170', 'var(--ink-2)', 2) + ln('425,76 425,250', 'var(--ink-2)', 2) +
      D.box(316, 170, 80, 70, 'Car', '', 'car') + D.box(406, 250, 40, 60, 'CW', '', 'cw') +
      D.hs('sg', `<rect x="316" y="240" width="80" height="10" rx="2" fill="color-mix(in srgb,${RED} 22%,var(--card))" stroke="${RED}" stroke-width="1.6"/>`) +
      circ(292, 76, 9, 'gv') + ln('283,76 283,392', 'var(--ink-2)', 1.4) + ln('301,76 301,392', 'var(--ink-2)', 1.4) + circ(292, 392, 9, 'tp') +
      ln('301,245 316,245', 'var(--ink-2)', 1.4) + D.dot(301, 245) +
      D.hs('bf', `<rect class="sym" x="340" y="384" width="32" height="26" rx="3"/><rect class="sym" x="414" y="384" width="24" height="26" rx="3"/>`) +
      D.hs('ls', `<rect x="304" y="112" width="10" height="16" rx="2" fill="${AMB}"/><rect x="304" y="356" width="10" height="16" rx="2" fill="${AMB}"/>`) +
      [[130, 'Deck 3'], [230, 'Deck 2'], [330, 'Deck 1']].map(([y, t]) => D.hs('ld', `<rect x="456" y="${y}" width="10" height="50" rx="2" fill="color-mix(in srgb,#2563eb 25%,var(--card))" stroke="#2563eb" stroke-width="1.4"/>`) + D.t(476, y + 30, t, 'bs', 'start')).join('') +
      D.t(240, 80, 'governor', 'bs', 'end') + D.t(240, 396, 'tension pulley', 'bs', 'end') + D.t(240, 249, 'safety gear', 'bs', 'end') + D.t(240, 122, 'limit switch', 'bs', 'end') +
      D.t(476, 402, 'pit + buffers', 'bs', 'start');
    return ETO.fig({ id: 'slt', title: 'Traction lift – what is in the shaft (typical machine-room lift)', w: 760, h: 420, minw: 620, svg: s,
      keys: {
        mc: ['Machine', 'Hoist motor, brake and traction sheave. Passenger lifts have their own individual machinery (land-lift principle: Lifts Regs Sch.1 2(12)).'],
        ct: ['Controller and drive', 'Runs the lift through its drive (usually a VFD on modern lifts) and checks the safety chain before any movement.'],
        sh: ['Traction sheave', 'The ropes are driven by friction on the sheave; traction lifts must keep the ropes stable on the pulley (land-lift principle: Lifts Regs Sch.1 2(11)).'],
        car: ['Car', 'Fully enclosed, with full-length doors; it cannot move unless the doors are closed, and stops if they open (land-lift principle: Lifts Regs Sch.1 4(1)).'],
        cw: ['Counterweight', 'Balances the car so the motor only lifts the difference. Must be installed so it cannot collide with or fall on the car (land-lift principle: Sch.1 5(3)).'],
        sg: ['Safety gear', 'Grips the guide rails to stop a falling or overspeeding car. The device preventing free fall must be independent of the suspension and stop the car at rated load and maximum speed (land-lift principle: Sch.1 4(3)–4(5)).'],
        gv: ['Overspeed governor', 'Driven by its own rope from the car. Lifts must have an overspeed governor unless the drive design prevents overspeed (land-lift principle: Sch.1 2(8), 2(9)); on overspeed it trips the safety gear and opens a contact in the safety chain.'],
        tp: ['Governor tension pulley', 'Keeps the governor rope tight; usually has a slack-rope contact in the safety chain (general practice).'],
        bf: ['Buffers', 'Installed between the pit floor and the car – and under the counterweight – to stop a car that over-travels (land-lift principle: Sch.1 4(6)).'],
        ls: ['Limit switches', 'Slow-down and final limit switches at the ends of travel; the final limit opens the safety chain (general practice).'],
        ld: ['Landing doors', 'Interlocked: the car cannot start unless all landing doors are shut and locked, and a landing door cannot open while the car is moving outside the landing zone (land-lift principle: Sch.1 3(6)).'] } }); };

  // ---------- Figure 2: safety chain (stepper) ----------
  const F2 = () => { const D = ETO.D;
    const Y = 100, XS = [110, 195, 280, 365, 450, 535, 620];
    const LB = [['es', 'E-stop'], ['fl', 'Final limit'], ['gv2', 'Governor'], ['sg2', 'Safety gear'], ['cd', 'Car door'], ['l1', 'Landing 1'], ['l2', 'Landing 2']];
    const pre = 'p1 p2 p3 p4', post = 'p1 p4';
    let s = D.box(10, 78, 60, 44, 'Supply', '', 'sp', pre) + D.w(`70,${Y} ${XS[0] - 6},${Y}`, pre);
    for (let i = 0; i < XS.length - 1; i++) s += D.w(`${XS[i] + 6},${Y} ${XS[i + 1] - 6},${Y}`, i < XS.length - 2 ? pre : pre);
    s += XS.map((x, i) => D.ct(x, Y, LB[i][0], LB[i][1], true)).join('') +
      D.w(`${XS[6] + 6},${Y} 680,${Y}`, post) + D.box(680, 78, 70, 44, 'Relay', 'chain OK', 'rl', post) +
      D.w('715,122 715,170', post) + D.box(560, 170, 190, 44, 'Main contactors', '+ brake released', 'mk', post) +
      `<g data-v="op"><rect x="600" y="74" width="40" height="44" rx="6" fill="none" stroke="${RED}" stroke-width="2.4"/>${tc(620, 160, 'OPEN', RED)}</g>` +
      `<g data-v="st">${D.box(300, 170, 200, 44, 'Brake applied', 'car stops', 'bk', '', 'red')}${D.w('500,192 560,192')}</g>`;
    return ETO.fig({ id: 'ssc', title: 'The safety chain – every safety contact in series (typical)', w: 760, h: 230, minw: 620, svg: s,
      steps: [
        { t: 'Chain made – lift can run', live: ['p1'], d: 'Every safety contact is closed: emergency stops, final limits, governor, safety gear, car door and every landing door lock. The safety relay is energised, so the controller may close the main contactors and lift the brake. Lift movements must depend on electrical safety devices in a separate safety circuit (land-lift principle: Lifts Regs Sch.1 2(17)(c)).' },
        { t: 'A landing door is opened', live: ['p2'], show: ['op'], d: 'Landing door 2 is forced or its lock contact opens. The chain is broken at that point – everything after it loses power. The interlock must prevent starting unless all landing doors are shut and locked (land-lift principle: Sch.1 3(6)).' },
        { t: 'Brake drops – car stops', live: ['p3'], show: ['op', 'st'], d: 'The safety relay drops, the main contactors open the motor supply and the brake coil loses power, so the spring-applied brake stops the car (typical design). The controller usually shows which part of the chain is open – that is where to start fault-finding.' },
        { t: 'Door closed and locked – runs again', live: ['p4'], d: 'Once the door is shut and locked the chain is made again and the lift can be returned to service. If it opened without a reason, find out why before restoring service – a worn lock or contact can let a door open on an empty shaft.' }],
      keys: {
        sp: ['Safety circuit supply', 'Control voltage for the safety chain from the controller.'],
        es: ['Emergency stops', 'In the car top, pit and machine room – each opens the chain.'], fl: ['Final limit switch', 'Opens if the car runs past the end of travel.'],
        gv2: ['Governor contact', 'Opens when the overspeed governor trips.'], sg2: ['Safety gear contact', 'Opens when the safety gear is set on the rails.'],
        cd: ['Car door contact', 'Proves the car door is closed.'], l1: ['Landing door lock 1', 'Proves landing door 1 is closed and locked.'], l2: ['Landing door lock 2', 'Proves landing door 2 is closed and locked.'],
        rl: ['Safety relay', 'Energised only while the whole chain is closed.'], mk: ['Main contactors and brake', 'Close the motor supply and release the brake only while the safety relay is energised.'],
        bk: ['Brake applied', 'Spring-applied brake holds the car when power is removed (typical design).'] } }); };

  // ---------- Figure 3: drive and brake circuit (tap) ----------
  const F3 = () => { const D = ETO.D;
    let s = D.box(20, 20, 110, 44, 'Ship supply', '3-phase', 'ss') + D.w('130,42 170,42') +
      D.box(170, 20, 120, 44, 'Main switch', 'lockable', 'msw') + D.w('290,42 320,42') +
      D.box(320, 20, 120, 44, 'Drive (VFD)', '', 'vfd') + D.w('440,42 480,42') +
      D.box(480, 20, 120, 44, 'Main contactors', 'two in series', 'k') + D.w('600,42 644,42') + D.mot(660, 42, '', 'mt') + D.t(684, 46, 'motor', 'lb', 'start') +
      D.box(400, 130, 120, 44, 'Brake contactor', '', 'bc') + D.w('520,152 600,152') +
      D.box(600, 130, 130, 44, 'Brake coil', 'spring-on, coil off', 'bcl') + ln('660,58 660,130', 'var(--ink-2)', 2.6) +
      D.box(20, 130, 180, 44, 'Emergency supply', 'car light, alarm, intercom', 'em') + D.w('200,152 330,152 330,220') +
      D.box(20, 220, 180, 44, 'Safety chain', 'doors, limits, governor', 'sc') + D.w('200,242 300,242') +
      D.box(300, 220, 160, 44, 'Controller', '', 'ct') +
      D.w('380,220 380,64', '', 'dsh') + D.w('440,220 440,174', '', 'dsh') + D.w('460,242 560,242 560,64', '', 'dsh') +
      D.t(668, 100, 'same shaft', 'bs', 'start');
    return ETO.fig({ id: 'sdb', title: 'Lift drive and brake circuit – power, brake and control (typical)', w: 760, h: 276, minw: 620, svg: s,
      keys: {
        ss: ['Ship supply', 'From the main switchboard (or emergency switchboard where the flag state requires it – check the ship’s drawings).'],
        msw: ['Main switch', 'Lockable isolator for the lift. Lock it off and prove the lift cannot move before entering the shaft, pit or car roof (AMSA Marine Notice 1/2020: two crew killed working between the casing and the car without isolation lock-out).'],
        vfd: ['Drive (VFD)', 'Controls speed, acceleration and levelling. Drive trips and faults are logged – read them before resetting (see the VFD guides).'],
        k: ['Main contactors', 'Open the motor supply when the safety chain opens. Many designs use two contactors in series so one welded contact cannot keep the motor fed (general practice).'],
        mt: ['Hoist motor', 'Drives the traction sheave.'],
        bc: ['Brake contactor', 'Switches the brake coil under the controller and safety chain.'],
        bcl: ['Brake coil', 'Spring-applied brake: power lifts it, loss of power drops it – so any power or chain failure stops the car (typical design).'],
        em: ['Emergency supply', 'Alarm / two-way communication and car emergency lighting must work without the normal power supply long enough for rescue (land-lift principle: Lifts Regs Sch.1 5(5), 5(8), 5(9)). Check its battery.'],
        sc: ['Safety chain', 'All safety contacts in series – see the safety chain drawing.'],
        ct: ['Controller', 'Commands the drive, contactors and brake (dashed = control signals). Lifts must refuse new commands if the machine overheats (land-lift principle: Sch.1 5(6)).'] } }); };

  // ---------- Figure 4: trapped-person rescue (stepper) ----------
  const F4 = () => { const D = ETO.D;
    const lev = [[60, 'Deck 3'], [160, 'Deck 2'], [260, 'Deck 1']];
    let s = `<rect x="80" y="20" width="140" height="290" fill="none" stroke="var(--line-2)" stroke-width="2"/>` +
      lev.map(([y, t]) => ln(`40,${y} 80,${y}`, 'var(--ink-2)', 2.4) + D.t(40, y - 6, t, 'bs', 'start')).join('') +
      `<g data-v="c1">${D.box(110, 115, 80, 70, 'Car', 'stuck', 'car1', '', 'red')}</g>` +
      `<g data-v="c2">${D.box(110, 90, 80, 70, 'Car', 'level', 'car2', '', 'grn')}${ac('234,140 234,104', AMB)}</g>` +
      `<g data-v="c3">${D.box(110, 90, 80, 70, 'Car', 'doors open', 'car3', '', 'grn')}</g>` +
      D.box(300, 20, 430, 50, '1  Alarm – talk to the people in the car', 'reassure, tell them to stay in', 'a1', 'p1') +
      D.box(300, 90, 430, 50, '2  Isolate and lock off the main switch', 'prove the lift cannot move', 'a2', 'p2') +
      D.box(300, 160, 430, 50, '3  Move the car to a landing', 'maker’s brake release / hand winding – trained person', 'a3', 'p3') +
      D.box(300, 230, 430, 50, '4  Open the doors at the landing', 'release the people, keep the lift out of service', 'a4', 'p4') +
      D.w('515,70 515,90') + D.w('515,140 515,160') + D.w('515,210 515,230');
    return ETO.fig({ id: 'srs', title: 'Releasing trapped people – the order matters (typical, follow your lift’s instructions)', w: 750, h: 320, minw: 620, svg: s,
      steps: [
        { t: 'Alarm and talk', live: ['p1'], show: ['c1'], d: 'The car has stopped between decks. Answer the alarm and talk to the people on the two-way communication (it must work without normal power – land-lift principle: Lifts Regs Sch.1 5(5), 5(9)). Tell them to stay in the car: waiting is safer than an unsafe release (UK lift industry guidance).' },
        { t: 'Isolate and lock off', live: ['p2'], show: ['c1'], d: 'Isolate and lock off the lift main switch so the lift cannot start while anyone works on it. Check the car position on the indicator.' },
        { t: 'Move the car to a landing', live: ['p3'], show: ['c2'], d: 'If the car is not at a landing, a trained person follows the lift’s own hand-release instructions (in the machine room or controller): releasing the brake in short steps and/or hand winding until the indicator shows the car level. Which way the car moves depends on whether the car or counterweight is heavier.' },
        { t: 'Open doors and release', live: ['p4'], show: ['c3'], d: 'With the car level, open the landing and car doors with the emergency key and help the people out. Keep the lift out of service until the cause is found. Lifts must have means to release and evacuate trapped people (land-lift principle: Sch.1 5(4)).' }],
      keys: {
        car1: ['Car stuck', 'Between decks – never let anyone climb out of a car that is not level: there is a gap to the shaft below.'],
        car2: ['Car brought level', 'Moved to the landing by the release procedure.'], car3: ['Car at landing', 'Doors open, people out.'],
        a1: ['Step 1', 'Alarm and communication.'], a2: ['Step 2', 'Isolation – the step most often missed.'], a3: ['Step 3', 'Only by a trained person, per the maker.'], a4: ['Step 4', 'Release and keep out of service.'] } }); };

  const S = [
    ['overview', '🧭', 'Overview', () =>
      '<p>Passenger, service and engine-room lifts are common on cruise ships, ferries, large container ships and offshore units. The ETO looks after their power, controls, safety circuit and alarms, supports the service technician, and must know how to keep people safe when one stops.</p>' +
      L(['Lift types and the rules that apply on ships.', 'The safety chain and safety devices.', 'Drive, brake, emergency power and rescue of trapped people.', 'Tests, maintenance and fault-finding.']) +
      `<p>Related: ${A('safety.html', 'Electrical Safety & Isolation')} · ${A('craneguide.html', 'Cranes')} · ${A('lsadavit.html', 'Lifeboat & Rescue Boat Launching')}.</p>` + NOTE
    ],
    ['types', '↕️', 'Lift types & rules', () =>
      F1() +
      L([
        '<b>Traction lifts</b> – car and counterweight on ropes over a driven sheave; the common type for passenger lifts.',
        '<b>Hydraulic lifts</b> – car pushed by a ram fed from a pump unit; usually for short travel and goods.',
        '<b>Ship rules</b> – the UK Lifts Regulations 2016 (land lifts) exclude lifting appliances fitted in means of transport (Sch.2 item 8). On ships, EU passenger ship rules require passenger and goods lifts to follow the flag state’s provisions, with drawings and maintenance instructions approved by the flag state, which inspects the plant and issues a certificate kept on board (Directive 2009/45/EC, Ch.II-1 Part C, 16).',
        '<b>ISO 8383</b> – “Lifts on ships – Specific requirements” (1985, confirmed 2022): design, installation and inspection of ship lifts, including ship motions and IEC 60092 for the electrical side; a successor (ISO 8100-8) is being drafted.',
        '<b>Ship motion</b> – lifts are designed for roll and pitch. ASTM F916 gives, for example, an out-of-service survival case of 30° roll at 10 s and 10° pitch at 7 s – the buyer can specify other values.',
        '<b>Not an escape route</b> – lifts must never be counted as one of the required means of escape (Directive 2009/45/EC fire safety rules).']) +
      H('Two layers: land-lift principles + the ship layer') +
      '<p>The safety devices in this guide are explained with the <b>land-lift principles</b> of the UK Lifts Regulations 2016 Schedule 1 and the land lift standards <b>EN 81-20</b> (construction and installation of passenger and goods passenger lifts) and <b>EN 81-50</b> (design rules, calculations and tests of components), harmonised under the EU Lifts Directive 2014/33/EU (Commission Decision (EU) 2021/76). These are land rules: on board, the flag state, class and the marine lift standard add a ship layer.</p>' +
      L([
        '<b>Ship motion and inclination</b> – ISO 8383 requires lifts to work under the conditions of the ship: as reported from its published sample text, vibration of 2 mm peak-to-peak, roll of about ±10° at 10 s and pitch of about ±5° at 7 s, and a recommended speed of not more than 1 m/s unless approved (ISO 8383:1985 – read from a scanned sample, check the figures in the standard). ASTM F916 values are above.',
        '<b>Lift trunk fire integrity</b> – lift trunks must prevent smoke and flame passing from one between-deck to another, with means of closing to control draught and smoke (Directive 2009/45/EC, Annex I, Ch. II-2, Part B, reg. 8.3).',
        '<b>Flag approval</b> – drawings and maintenance instructions approved by the flag state, inspection and a certificate kept on board (Directive 2009/45/EC, II-1 C 16).',
        '<b>Class codes</b> – some class societies have their own lift rules, e.g. Lloyd’s Register’s Code for Lifting Appliances in a Marine Environment (CLAME) covers passenger and service lifts (LR).',
        '<b>Securing at sea and emergency power</b> – how the car is parked and secured in heavy weather, and whether the lift is fed from the emergency switchboard, are set by the ship’s approved design, flag and maker. We found no general rule text we could quote – check your lift’s manual and approval documents.']) +
      '<p class="muted">Withdrawal and replacement: CEN plans EN ISO 8100-1/-2 to replace EN 81-20/-50 in a later phase (CEN-CENELEC) – check which edition your lift was built to.</p>' + NOTE
    ],
    ['safety', '🛡️', 'Safety chain & devices', () =>
      F2() +
      L([
        '<b>Door interlocks</b> – the car must not start unless all landing doors are shut and locked, and a landing door must not open while the car is moving outside the landing zone (land-lift principle: Lifts Regs Sch.1 3(6)).',
        '<b>Car doors</b> – the car cannot move unless its doors are closed, and stops if they are opened (4(1)).',
        '<b>Safety gear</b> – prevents free fall or uncontrolled movement, independent of the suspension, able to stop the car at rated load and maximum speed (4(3)–4(5)); the lift must not start if it is not in its operational position (4(9)).',
        '<b>Overspeed governor</b> – required unless the drive design prevents overspeed (2(8), 2(9)).',
        '<b>Buffers</b> – between the pit floor and the car (4(6)).',
        '<b>Ropes</b> – at least two independent ropes or chains, each with its own anchorage (2(6)).',
        '<b>Overload</b> – normal starting is prevented if the rated load is exceeded (2(7)).',
        '<b>Separate safety circuit</b> – movements depend on electrical safety devices in a separate electrical safety circuit; a fault must not cause a dangerous situation (2(17)).']) +
      '<p class="muted">Land-lift principle: the UK Lifts Regulations are land rules – quoted here for the safety principles that marine lift standards build on; your flag state and ISO 8383 / maker documents set what applies on board.</p>' + NOTE
    ],
    ['drive', '⚡', 'Drives, power & rescue', () =>
      F3() + F4() +
      L([
        '<b>Emergency communication and light</b> – a two-way means of communication with a rescue service, and emergency lighting in the car, both working without normal power long enough for the rescue procedure (land-lift principle: Lifts Regs Sch.1 5(5), 5(8), 5(9)).',
        '<b>Overheating</b> – if the machine overheats the lift finishes the movement in progress but refuses new commands (5(6)).',
        '<b>Ventilation</b> – cars ventilated enough even in a prolonged stoppage (5(7)).',
        '<b>Release</b> – means to release and evacuate trapped people (5(4)); if passengers can free themselves, the instructions must be clear in the car (6(2)).',
        '<b>Who releases</b> – trained persons only, using the lift’s own instructions; untrained release can put both rescuers and passengers in danger (UK lift industry guidance).']) + NOTE
    ],
    ['service', '🛠️', 'Tests, maintenance & faults', () =>
      L([
        '<b>Thorough examination</b> – UK ships: lifting equipment for lifting persons at least every 6 months (or per an examination scheme), and after exceptional circumstances such as modification, accidents or long inactivity (MS & FV (LOLER) Regulations 2006, reg.12). Your flag may set its own interval.',
        '<b>Flag approval</b> – periodical inspections per approved maintenance instructions; may be done by an expert authorised by the flag or a recognised organisation (Directive 2009/45/EC, II-1 C 16).',
        '<b>Persons-lifting equipment</b> – must protect people from being crushed, trapped or struck, prevent the carrier falling, and allow anyone trapped to be freed (LOLER 2006 reg.7(3)).',
        '<b>Maintenance safety</b> – plan lift maintenance, use isolation lock-out, or defer it to port with a trained maker’s technician (AMSA Marine Notice 1/2020).']) +
      H('ETO routine checks') +
      L(['Alarm button and two-way communication work – also on battery.', 'Car emergency light works on battery.', 'Doors: no damage, closing force and reopening (safety edge / light curtain) work.', 'Levelling: car stops level at each deck – a step is a trip hazard.', 'Machine room: clean, dry, ventilated; lock on the door.', 'Controller fault log read and causes found.']) + GP +
      H('Fault-finding – symptom → likely causes → checks') +
      TB(['Symptom', 'Likely causes', 'Checks'], [
        ['Lift dead, display shows safety chain open', 'A landing or car door contact, E-stop, final limit, governor or safety gear contact open', 'Controller shows where the chain is open; check that contact and its door / device'],
        ['Lift stops at random while running', 'Intermittent door lock contact (often worn or misaligned, or the ship’s motion), loose terminal', 'Check door locks and roller clearances; read fault log times'],
        ['Doors will not close', 'Obstruction in the sill, light curtain dirty or faulty, door operator fault', 'Clean the sill and curtain; check the door operator'],
        ['Car stops off level', 'Levelling sensor or magnet, brake wear, drive settings', 'Service technician to check levelling and brake'],
        ['Drive trips on overcurrent / overvoltage', 'Overload, brake not lifting, braking resistor fault, supply dip', 'Check brake lifts, braking resistor, supply; read the drive log'],
        ['Lift refuses calls after a long run', 'Motor overtemperature protection', 'Check machine room ventilation and motor fan'],
        ['Safety gear set (car jammed on rails)', 'Overspeed governor tripped, or governor rope slack', 'Do not reset – service technician must inspect before return to service']]) + GP + NOTE
    ],
    ['eto', '🎓', 'What to remember', () =>
      L([
        'Lock off the main switch and prove the lift cannot move before entering the shaft, pit or car roof.',
        'The safety chain: every safety contact in series – the controller shows where it is open.',
        'Car cannot start unless all landing doors are shut and locked.',
        'Safety gear is independent of the ropes and stops the car at rated load and full speed.',
        'Alarm/intercom and car emergency light must work without normal power.',
        'Trapped people: alarm & talk → isolate → move car to a landing (trained person) → open doors.',
        'On UK ships, lifting equipment for persons is thoroughly examined at least every 6 months.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>Rules and references for the values and methods used here. Links open in a new tab; pages can move or change. Your flag state and class may have their own requirements.</p>' +
      `<ol class="srcs">${SRC.map(([t, u]) => `<li>${X(u, t)}</li>`).join('')}</ol>`
    ]
  ];
  const SRC = [
    ['UK Lifts Regulations 2016 (SI 2016/1093), Schedule 1 – Essential health and safety requirements', 'https://www.legislation.gov.uk/uksi/2016/1093/schedule/1'],
    ['UK Lifts Regulations 2016, Schedule 2 – Excluded lifts (lifting appliances fitted in means of transport)', 'https://www.legislation.gov.uk/uksi/2016/1093/schedule/2'],
    ['Directive 2009/45/EC – Safety rules and standards for passenger ships (consolidated, II-1 C 16 Lifts)', 'https://legislation.gov.uk/eudr/2009/45/pdfs/eudr_20090045_2019-12-21_en.pdf'],
    ['Merchant Shipping and Fishing Vessels (LOLER) Regulations 2006, reg.12 – Thorough examination and inspection', 'https://www.legislation.gov.uk/uksi/2006/2184/regulation/12'],
    ['Merchant Shipping and Fishing Vessels (LOLER) Regulations 2006, reg.7 – Lifting equipment for lifting persons', 'https://www.legislation.gov.uk/uksi/2006/2184/regulation/7'],
    ['Commission Implementing Decision (EU) 2021/76 – harmonised standards for lifts (EN 81-20:2020, EN 81-50:2020)', 'https://eur-lex.europa.eu/eli/dec_impl/2021/76/oj/eng'],
    ['CEN-CENELEC – Standards lifting the single market up (EN 81-20/-50 and EN ISO 8100)', 'https://www.cencenelec.eu/news-events/news/2021/eninthespotlight/2021-02-09-standards-lifting-the-single-market-up/'],
    ['Lloyd’s Register – Code for Lifting Appliances in a Marine Environment (CLAME)', 'https://www.lr.org/en/knowledge/lloyds-register-rules/code-for-lifting-appliances-in-a-marine-environment/'],
    ['ISO 8383:1985 – published sample (ship motions, speed) – iTeh Standards', 'https://cdn.standards.iteh.ai/samples/15548/7049144c7a6e4152863dc9208787be54/ISO-8383-1985.pdf'],
    ['ISO 8383:1985 – Lifts on ships – Specific requirements (ISO catalogue)', 'https://committee.iso.org/standard/15548.html?browse=ics'],
    ['ASTM F916 – Standard specification for vertical lifts on ships (sample)', 'https://cdn.standards.iteh.ai/samples/9082/cd7d24e9ccb344718275c004a95f950f/ASTM-F916-85-1993-e1.pdf'],
    ['AMSA Marine Notice 1/2020 – Fatal accidents caused by moving elevators on ships', 'https://amsa.gov.au/about/regulations-and-standards/12020-fatal-accidents-caused-moving-elevators-ships'],
    ['LEIA – Safe release of trapped passengers (UK lift industry guidance)', 'https://www.leia.co.uk/wp-content/uploads/2022/07/27-Safe-Release-of-Passengers-Revised-June-2022.pdf'],
    ['MAIB – Crush incident in lift shaft on container vessel MSC Colombia', 'https://www.gov.uk/maib-reports/crush-incident-involving-lift-shaft-on-container-vessel-msc-colombia-with-loss-of-1-life']
  ];
  ETO.page({
    title: 'Lifts on Ships (Guide)', icon: '↕️', accent: '#4f46e5',
    subtitle: 'Ship lifts for the ETO: traction layout, the rules that apply on board, the safety chain and safety devices, drive and brake circuit, emergency power, releasing trapped people, examinations and fault-finding.',
    refs: ['ISO 8383', '2009/45/EC', 'LOLER 2006', 'Lifts Regs 2016', 'EN 81-20/50'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
