(function () {
  const { esc } = ETO;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const X = (u, t) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}&nbsp;↗</a>`;
  const CALC = (f, t) => `<p>🧮 Calculator: ${A(f, t)}</p>`;
  const NOTE = '<p>Basic theory for learning. On board, the ship’s drawings, the maker’s data and the rules govern.</p>';
  const bolt = (x, y) => `<path class="flt" d="M${x} ${y}l-12 18h9l-10 20 19-24h-9l10-14z"/>`;
  const RED = 'fill="none" stroke="#dc2626" stroke-width="5" stroke-linejoin="round" opacity=".75"';
  const star = (cx, cy) => `<path class="w" d="M${cx} ${cy}v-20M${cx} ${cy}l17 10M${cx} ${cy}l-17 10"/>`;

  // ---------- Figure 1: TN vs IT ----------
  const F1 = () => { const D = ETO.D;
    const side = (o, k, it) => {
      const ys = [70, 95, 120];
      let s = `<rect class="blk" x="${o + 30}" y="50" width="90" height="90" rx="8"/>` + star(o + 75, 108) + D.t(o + 75, 70, 'source', 'bs') +
        ys.map((y, i) => `<polyline class="w" points="${o + 120},${y} ${o + 240},${y} ${o + 274},95"/>` + D.t(o + 132, y - 4, 'L' + (i + 1), 'bs', 'start')).join('') +
        `<rect class="blk alt" x="${o + 266}" y="58" width="70" height="74" rx="6"/>` + D.mot(o + 300, 95, '', k + 'm') +
        `<polyline class="w" points="${o + 300},132 ${o + 300},226"/>` + D.dot(o + 300, 226) + D.t(o + 308, 182, 'PE', 'bs', 'start') +
        `<polyline class="w" points="${o + 75},108 ${o + 75},${it ? 162 : 226}"/>` + D.dot(o + 75, 108) +
        `<line class="hull" x1="${o + 20}" y1="226" x2="${o + 350}" y2="226"/>` + D.t(o + 190, 250, 'hull / earth', 'bs');
      if (it) s += D.hs(k + 'i', `<rect class="blk grn" x="${o + 45}" y="162" width="60" height="34" rx="6"/>` + D.t(o + 75, 184, 'IMD', 'lb') + `<polyline class="w" points="${o + 75},196 ${o + 75},226"/>`) + D.dot(o + 75, 226) + D.t(o + 112, 176, 'very high', 'bs', 'start') + D.t(o + 112, 192, 'impedance', 'bs', 'start');
      else s += D.dot(o + 75, 226) + D.t(o + 84, 190, 'star point', 'bs', 'start') + D.t(o + 84, 206, 'earthed', 'bs', 'start');
      return s; };
    const s = D.hs('tn', side(0, 'tn', false) + `<rect class="hit" x="20" y="40" width="340" height="200"/>`) + D.t(180, 30, 'TN – earthed neutral', 'lb') +
      D.hs('it', side(390, 'it', true) + `<rect class="hit" x="410" y="40" width="340" height="110"/>`) + D.t(570, 30, 'IT – insulated neutral', 'lb') +
      `<line x1="375" y1="40" x2="375" y2="260" stroke="var(--line)" stroke-dasharray="4 5"/>`;
    return ETO.fig({ id: 'eat', title: 'Earthed (TN) and insulated (IT) systems', w: 760, h: 270, minw: 620, svg: s,
      keys: {
        tn: ['TN system', 'The source star point is connected to earth (T), and equipment frames go to that earthed point through the protective conductor (N). An earth fault is a short circuit, so the breaker or fuse trips at once.'],
        it: ['IT system', 'No live part is connected to earth (I), or only through a high impedance; frames are still earthed to the hull (T). A single earth fault lets very little current flow, so the supply keeps running – common on ship LV systems.'],
        iti: ['Insulation monitor (IMD)', 'Continuously measures insulation resistance between the system and the hull and alarms when it falls. National rules allow monitoring devices that circulate up to 30 mA.'],
        tnm: ['Motor frame', 'Connected to the hull by the protective earth (PE) in both systems.'], itm: ['Motor frame', 'Connected to the hull by the protective earth (PE) in both systems.'] } }); };

  // ---------- Figure 2: IT earth faults (stepper) ----------
  const F2 = () => { const D = ETO.D;
    const ys = [70, 105, 140];
    const s = `<path class="hull" fill="none" d="M20 30H720V230H20"/>` + D.t(30, 24, 'hull', 'bs', 'start') + D.t(30, 248, 'hull', 'bs', 'start') +
      D.hs('src', `<rect class="blk" x="30" y="55" width="80" height="100" rx="8"/>` + D.t(70, 100, 'Main', 'lb') + D.t(70, 118, 'switchboard', 'bs')) +
      ys.map((y, i) => `<polyline class="w" points="110,${y} 620,${y}"/>` + D.t(124, y - 6, 'L' + (i + 1), 'bs', 'start')).join('') +
      D.hs('ld', `<rect class="blk alt" x="620" y="55" width="70" height="100" rx="8"/>` + D.t(655, 110, 'Loads', 'lb')) +
      D.hs('imd', `<polyline class="w" points="70,155 70,172"/><rect class="blk grn" x="40" y="172" width="60" height="34" rx="6"/>` + D.t(70, 194, 'IMD', 'lb') + `<polyline class="w" points="70,206 70,230"/>` + D.dot(70, 230)) +
      `<g data-v="f1">${D.hs('fa', `<polyline class="w" points="300,140 300,172"/><polyline class="w" points="300,206 300,230"/>` + bolt(306, 170) + D.dot(300, 140) + D.dot(300, 230))}${D.t(316, 196, 'fault 1 (L3)', 'bs', 'start')}</g>` +
      `<g data-v="f2">${D.hs('fb', `<polyline class="w" points="520,70 520,58"/><polyline class="w" points="520,40 520,30"/>` + bolt(526, 36) + D.dot(520, 70) + D.dot(520, 30))}${D.t(536, 54, 'fault 2 (L1)', 'bs', 'start')}</g>` +
      `<g data-v="sc"><polyline ${RED} points="110,70 520,70 520,30 720,30 720,230 300,230 300,140 110,140"/></g>` +
      `<g data-v="t0">${D.t(140, 272, 'Insulation healthy – IMD reads high, no alarm', 'lb', 'start')}</g>` +
      `<g data-v="t1">${D.t(140, 272, 'One fault: tiny current, supply keeps running – ALARM', 'lb', 'start')}</g>` +
      `<g data-v="t2">${D.t(140, 272, 'Second fault: L1–hull–L3 short circuit – breakers trip', 'lb', 'start')}</g>`;
    return ETO.fig({ id: 'eaf', title: 'Earth faults on an insulated (IT) system', w: 760, h: 290, minw: 620, svg: s,
      steps: [
        { t: 'Healthy', d: 'All three lines are insulated from the hull. The insulation monitor (IMD) reads a high resistance and gives no alarm.', show: ['t0'] },
        { t: 'First earth fault', d: 'L3 touches the hull. There is no second connection to earth, so almost no current flows and the supply keeps running – this is why ships use insulated systems for essential services. The IMD (or the earth lamps) alarms. L1 and L2 now stand at full line voltage to the hull. Find and clear the fault promptly.', show: ['f1', 't1'] },
        { t: 'Second earth fault', d: 'If a second fault appears on another line (here L1), the hull joins the two faults: L1 – hull – L3 is a phase-to-phase short circuit. Large current flows, breakers trip – possibly on two different feeders – and there can be arcing at the faults. This is the risk an uncleared first fault leaves.', show: ['f1', 'f2', 'sc', 't2'] }],
      keys: {
        src: ['Main switchboard', 'Insulated three-wire supply, e.g. 440 V.'],
        ld: ['Loads', 'Motors, transformers and other consumers fed from the switchboard.'],
        imd: ['Insulation monitor (IMD)', 'Measures insulation resistance to the hull continuously and alarms on a low value.'],
        fa: ['First earth fault', 'Damaged cable, wet terminal box or failed winding insulation touching earthed metal.'],
        fb: ['Second earth fault', 'On a different line. Together with the first it makes a short circuit through the hull.'] } }); };

  // ---------- Figure 3: earth lamps (stepper) ----------
  const F3 = () => { const D = ETO.D;
    const ys = [60, 90, 120], xs = [220, 340, 460], ye = 240;
    const lamp = (x, i) => `<g data-v="h${i}"><circle cx="${x}" cy="190" r="22" fill="#fde68a" opacity=".55"/></g><g data-v="b${i}"><circle cx="${x}" cy="190" r="30" fill="#fbbf24" opacity=".35"/><circle cx="${x}" cy="190" r="20" fill="#fbbf24" opacity=".9"/></g>` +
      `<circle class="sym" cx="${x}" cy="190" r="16" style="fill-opacity:0"/><path class="w" d="M${x - 11} 179l22 22M${x + 11} 179l-22 22"/>`;
    const s = `<line class="hull" x1="40" y1="${ye}" x2="720" y2="${ye}"/>` + D.t(720, ye + 22, 'hull / earth', 'bs', 'end') +
      ys.map((y, i) => `<polyline class="w" points="40,${y} 700,${y}"/>` + D.t(36, y + 5, 'L' + (i + 1), 'lb', 'end')).join('') +
      xs.map((x, i) => D.hs('l' + i, `<polyline class="w" points="${x},${ys[i]} ${x},174"/><polyline class="w" points="${x},206 ${x},${ye}"/>` + D.dot(x, ys[i]) + D.dot(x, ye) + lamp(x, i) + `<rect class="hit" x="${x - 24}" y="166" width="48" height="48"/>`) + D.t(x + 34, 194, 'lamp L' + (i + 1), 'bs', 'start')).join('') +
      `<g data-v="flt">${D.hs('f', `<polyline class="w" points="620,120 620,170"/><polyline class="w" points="620,206 620,${ye}"/>` + bolt(626, 168) + D.dot(620, 120) + D.dot(620, ye))}${D.t(636, 190, 'L3 fault', 'bs', 'start')}</g>`;
    return ETO.fig({ id: 'eal', title: 'Earth lamps on an insulated system', w: 760, h: 270, minw: 600, svg: s,
      steps: [
        { t: 'Healthy', d: 'Each lamp is connected between one line and the hull. With good insulation the hull sits in the middle, so each lamp has the same voltage and all three glow equally (dimly).', show: ['h0', 'h1', 'h2'] },
        { t: 'Earth fault on L3', d: 'L3 is now joined to the hull, so lamp L3 has (almost) no voltage across it and goes dim or out. Lamps L1 and L2 now have full line voltage across them and glow brighter. The dim lamp names the faulty line. Lamps show solid faults well but are poor at showing high-resistance faults – the IMD gives the real value.', show: ['b0', 'b1', 'flt'] }],
      keys: {
        l0: ['Lamp L1', 'Between L1 and the hull.'], l1: ['Lamp L2', 'Between L2 and the hull.'], l2: ['Lamp L3', 'Between L3 and the hull – the dim one when L3 is earthed.'],
        f: ['Earth fault on L3', 'A low-resistance path from L3 to the hull.'] } }); };

  // ---------- Figure 4: touch voltage & bonding ----------
  const F4 = () => { const D = ETO.D;
    const person = (x) => `<circle class="sym" cx="${x}" cy="96" r="10"/><path class="w" d="M${x} 106v50M${x} 118l-34 -6M${x} 156l-12 44M${x} 156l12 44"/>`;
    const side = (o, pe) => {
      let s = D.hs(pe ? 'sp' : 'sn', `<rect class="blk" x="${o + 20}" y="56" width="70" height="44" rx="6"/>` + D.t(o + 55, 82, 'supply', 'bs')) +
        `<polyline class="w" points="${o + 90},78 ${o + 190},78"/>` + D.t(o + 140, 72, 'L', 'bs') +
        D.hs(pe ? 'fp' : 'fn', `<rect class="blk alt" x="${o + 190}" y="60" width="96" height="90" rx="6"/>` + `<circle class="sym" cx="${o + 238}" cy="105" r="16"/>` + D.t(o + 238, 110, 'M', 'sy') + bolt(o + 272, 92)) +
        `<polyline class="w" points="${o + 55},100 ${o + 55},200"/>` + D.dot(o + 55, 200) + D.t(o + 62, 160, 'N earthed', 'bs', 'start') +
        `<line class="hull" x1="${o + 15}" y1="200" x2="${o + 365}" y2="200"/>` + person(o + 320) + D.dot(o + 286, 112);
      if (pe) s += D.hs('pe', `<polyline class="w" style="stroke-width:3" points="${o + 238},150 ${o + 238},200"/>` + D.dot(o + 238, 200) + `<rect class="hit" x="${o + 226}" y="150" width="24" height="50"/>`) + D.t(o + 246, 182, 'PE', 'lb', 'start') +
        `<polyline ${RED} points="${o + 90},78 ${o + 190},78 ${o + 238},120 ${o + 238},200 ${o + 55},200 ${o + 55},100"/>` +
        D.t(o + 190, 232, 'Fault current takes the PE', 'lb') + D.t(o + 190, 250, 'frame stays near hull potential; breaker trips', 'bs');
      else s += `<polyline ${RED} points="${o + 90},78 ${o + 190},78 ${o + 286},112 ${o + 320},118 ${o + 320},156 ${o + 332},200 ${o + 55},200 ${o + 55},100"/>` +
        D.t(o + 190, 232, 'Current flows through the person', 'lb') + D.t(o + 190, 250, 'frame is live – nothing trips', 'bs');
      return s; };
    const s = D.t(190, 30, 'No protective earth', 'lb') + side(0, false) + D.t(570, 30, 'With protective earth (PE)', 'lb') + side(380, true) +
      `<line x1="378" y1="40" x2="378" y2="256" stroke="var(--line)" stroke-dasharray="4 5"/>`;
    return ETO.fig({ id: 'eab', title: 'Touch voltage – why frames are earthed and bonded', w: 760, h: 270, minw: 640, svg: s,
      keys: {
        sn: ['Supply', 'Here an earthed-neutral (TN) supply, as at 230 V in many shore installations, to show the principle.'], sp: ['Supply', 'The same earthed-neutral supply.'],
        fn: ['Faulty motor', 'A winding has broken down onto the frame. With no PE the frame rises to line-to-earth voltage, and the only path to earth is through anyone who touches it.'],
        fp: ['Faulty motor', 'The same fault. The PE bonds the frame to the hull, so the fault current flows in the conductor, the frame stays close to hull potential and the protection trips.'],
        pe: ['Protective earth (PE)', 'Green/yellow conductor or bonding strap from the equipment frame to the hull. Must be intact and tight – check it after any work.'] } }); };

  const S = [
    ['overview', '🧭', 'Overview', () =>
      `<p>Electrical fundamentals, part 7. How the system is connected to earth decides what an earth fault does – trip at once, or alarm and keep running. Before: ${A('elecbasics.html', 'Electronics Basics')}.</p>` +
      L(['Why we earth and bond.', 'System types: TN, TT and IT.', 'Earth faults – first fault, second fault, lamps and monitors.', 'Earthing on board – hull return, HV, shore connection.']) + NOTE
    ],
    ['why', '🛡️', 'Why earthing', () =>
      F4() +
      L([
        '<b>Protective earthing</b> – connecting exposed metal (motor frames, enclosures, cable armour) to the hull, so an insulation failure cannot leave it live.',
        '<b>System earthing</b> – whether the source star point (neutral) is connected to earth. This sets what an earth fault does.',
        '<b>Bonding</b> – joining metal parts so they stay at the same potential; on a steel ship the hull is the earth reference.',
        '<b>Touch voltage</b> – the voltage between something you touch and where you stand. Earthing and bonding keep it low; protection removes it fast.']) +
      CALC('insulation.html', 'Earthing & Insulation') + NOTE
    ],
    ['types', '🔤', 'System types', () =>
      F1() +
      L([
        '<b>First letter – the source</b>: <b>T</b> = one point (usually the star point) connected directly to earth; <b>I</b> = all live parts isolated from earth, or one point earthed through a high impedance.',
        '<b>Second letter – the equipment frames</b>: <b>T</b> = connected to an earth independent of the source earth; <b>N</b> = connected to the earthed point of the source.',
        '<b>TN</b> (with S or C: separate or combined neutral and protective conductors) – an earth fault is a short circuit and trips at once. Common ashore and in some ship systems.',
        '<b>IT</b> – a single earth fault lets very little current flow, so the supply carries on. The insulation must be monitored and a first fault found and cleared before a second one appears. Common on ship LV distribution.',
        '<b>TT</b> – source and frames earthed separately; earth fault current is limited by the two earth resistances, so RCDs are normally used. Mostly a shore arrangement.']) + NOTE
    ],
    ['faults', '⚠️', 'Earth faults', () =>
      F2() +
      L([
        '<b>Insulated (IT) system, first fault</b> – very little current, no trip, alarm from the IMD or earth lamps. The two healthy lines now stand at full line voltage to the hull (440 V instead of about 254 V).',
        '<b>Second fault on another line</b> – a short circuit through the hull: trips, possibly on two feeders at once, and arcing at the faults.',
        '<b>Earthed (TN) system</b> – the first earth fault is already a short circuit to the earthed neutral: the breaker or fuse trips at once and that circuit is lost.',
        '<b>Earth lamps</b> – quick visual check: equal when healthy, one dim and two bright on a solid fault.']) +
      F3() +
      L([
        '<b>Insulation monitor</b> – gives an actual resistance value and alarms at a set level; it also sees high-resistance faults the lamps miss.',
        '<b>Finding the fault</b> – work through the feeders in a controlled way, with permission, to find the one that clears the alarm. See ' + A('earthfault.html', 'Earth Fault Hunting') + '.']) +
      CALC('insulation.html', 'Earthing & Insulation') + NOTE
    ],
    ['onboard', '🚢', 'Earthing on board', () =>
      L([
        '<b>No hull return</b> – the hull must not be used as a return conductor for power, heating or lighting distribution. The exceptions listed in the rules include impressed-current cathodic protection, limited locally earthed systems and insulation monitoring devices with a circulating current of no more than 30 mA. See ' + A('cathodic.html', 'Cathodic Protection') + '.',
        '<b>Insulation monitoring</b> – a distribution system that is not earthed must have its insulation continuously monitored, with audible and visual indication of abnormally low insulation values.',
        '<b>Equipment earthing</b> – every frame, enclosure and cable armour bonded to the hull; check earth straps and PE terminals after maintenance, and on anything mounted on rubber or isolated foundations.',
        '<b>High voltage</b> – HV systems are often earthed through a neutral earthing resistor that limits the earth-fault current; check your vessel’s HV drawings. See ' + A('hvsystems.html', 'HV Systems') + '.',
        '<b>Shore connection</b> – shore systems are often earthed (TN). Follow the shore-connection procedure for the earthing/bonding link between ship and shore before connecting. See ' + A('hybrid.html', 'Shore Power') + '.',
        '<b>Safety</b> – a first earth fault on an IT system does not trip, so a circuit can be faulty and still live. See ' + A('safety.html', 'Electrical Safety') + '.']) +
      CALC('testing.html', 'Testing & Commissioning') + NOTE
    ],
    ['eto', '🎓', 'What to remember', () =>
      L([
        'Earth the frames; earthing the neutral is a separate choice.',
        'TN: earth fault = short circuit, trips. IT: first fault alarms, second fault trips.',
        'On an IT fault the healthy lines rise to line voltage to the hull.',
        'Earth lamps: the dim lamp is the faulty line.',
        'Never use the hull as a return conductor for power, heating or lighting.',
        `Next: ${A('protbasics.html', 'Protection Basics')}. Before: ${A('elecbasics.html', 'Electronics Basics')}.`]) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>Reference pages for the definitions and rules used here. Links open in a new tab; pages can move or change.</p>' +
      `<ol class="srcs">${SRC.map(([t, u]) => `<li>${X(u, t)}</li>`).join('')}</ol>`
    ]
  ];
  const SRC = [
    ['Wikipedia – Earthing system (IEC 60364 TN, TT, IT)', 'https://en.wikipedia.org/wiki/Earthing_system'],
    ['UK SI 1998/2514 – Passenger Ship Construction Regulations, reg. 59 (hull return, insulation monitoring)', 'https://legislation.gov.uk/uksi/1998/2514/regulation/59'],
    ['US 46 CFR Part 111 – Electric systems, subpart 111.05 (grounding, ground detection)', 'https://www.ecfr.gov/current/title-46/chapter-I/subchapter-J/part-111'],
    ['electrotechnical-officer.com – Earth fault on ship electrical system', 'https://electrotechnical-officer.com/earth-fault-on-ship-electrical-system'],
    ['marinesite.info – Ship earth fault indicators', 'https://marinesite.info/2018/01/ship-earth-fault-indicators-working-simple-diagram.html'],
    ['Merchant Navy Decoded – 440 V / 220 V low insulation alarm', 'https://www.merchantnavydecoded.com/440v-220v-low-insulation-alarm/']
  ];
  ETO.page({
    title: 'Earthing & System Types (Guide)', icon: '🌍', accent: '#65a30d',
    subtitle: 'Electrical fundamentals, part 7: protective earthing and bonding, touch voltage, TN, TT and IT systems, first and second earth faults, earth lamps and insulation monitors, and earthing rules on board.',
    refs: ['IEC 60364-4-41'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
