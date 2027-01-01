(function () {
  const { heading: H, stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const OL = a => `<ol class="steps">${a.map(x => `<li>${x}</li>`).join('')}</ol>`;
  const U = { ps: 'https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/MSCResolutions/MSC.363(92).pdf', mgn: 'https://www.gov.uk/government/publications/mgn-712-m-electronic-inclinometers-for-new-container-ships-and-bulk-carriers/mgn-712-m-electronic-inclinometers-for-new-container-ships-and-bulk-carriers',
    hk: 'https://www.mardep.gov.hk/en/msnote/pdf/msin2347.pdf', nt: 'https://www.jlgmarine.com/wp-content/uploads/2022/02/NT1750-EPR-Manual.pdf', iso: 'https://www.iso.org/standard/68196.html' };
  const X = (k, t) => `<a href="${U[k]}" target="_blank" rel="noopener">${t}</a>`;
  const SRC = [
    ['IMO resolution MSC.363(92) – Performance standards for electronic inclinometers: range, accuracy, display, interface, power', U.ps],
    ['UK MCA, MGN 712 (M) – Electronic inclinometers for new container ships and bulk carriers: SOLAS V/19.2.12, which ships, Form E', U.mgn],
    ['Hong Kong Marine Department, information note 47/2023 – SOLAS amendments of MSC.532(107), in force 1 January 2026', U.hk],
    ['Navitron Systems – NT1750 EPR electronic inclinometer, installation and technical manual: one real type-approved system (connections, zero setting, alerts, faults)', U.nt],
    ['ISO 19697 – Electronic inclinometers: requirements and tests. We saw only the public description, the text is sold by ISO. Check which edition is valid', U.iso]];
  const NOTE = '<p>General guidance for the ETO. <b>SOLAS, your flag, your class and the manual of your own equipment govern.</b></p>';
  const P = '#dc2626', S_ = '#16a34a', BL = '#0284c7', INK = 'var(--ink-2)';

  // ---------- 1 the display ----------
  const F1 = () => { const D = ETO.D, cx = 240, cy = 96, pt = (a, r) => [cx + r * Math.sin(a * Math.PI / 180), cy + r * Math.cos(a * Math.PI / 180)].map(v => v.toFixed(1));
    const arc = (a, b, r, c, w) => `<path d="M${pt(a, r)}A${r} ${r} 0 0 0 ${pt(b, r)}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
    const ticks = Array.from({ length: 19 }, (_, i) => -45 + i * 5).map(a => `<path d="M${pt(a, 186)}L${pt(a, a % 15 ? 196 : 204)}" stroke="${INK}" stroke-width="${a % 15 ? 1.4 : 2.6}"/>` + (a % 15 ? '' : D.t(+pt(a, 221)[0], +pt(a, 221)[1] + 4, Math.abs(a) + '°', 'lb'))).join('');
    const ship = `<g transform="rotate(5 ${cx} ${cy + 52})"><path d="M${cx - 46} ${cy + 36}H${cx + 46}V${cy + 74}Q${cx + 46} ${cy + 84} ${cx + 34} ${cy + 84}H${cx - 34}Q${cx - 46} ${cy + 84} ${cx - 46} ${cy + 74}z" fill="#475569"/><path d="M${cx - 30} ${cy + 36}V${cy + 8}H${cx + 30}V${cy + 36}" fill="#e2e8f0" stroke="${INK}"/><path d="M${cx} ${cy + 8}V${cy - 18}" stroke="${INK}" stroke-width="3"/></g>`;
    const box = (k, x, y, w, a, b) => D.hs(k, `<rect class="blk" x="${x}" y="${y}" width="${w}" height="58" rx="8"/>`) + D.t(x + w / 2, y + 21, a, 'bs') + `<text x="${x + w / 2}" y="${y + 45}" text-anchor="middle" style="font-size:19px;font-weight:800;fill:var(--ink)">${b}</text>`;
    const s = D.hs('scale', arc(-45, 0, 190, P, 9) + arc(0, 45, 190, S_, 9)) + ticks + D.t(40, 60, 'PORT', 'bl') + D.t(440, 60, 'STARBOARD', 'bl') + ship +
      D.hs('ptr', `<path d="M${pt(5, 100)}L${pt(5, 178)}" stroke="var(--ink)" stroke-width="5"/><path d="M${pt(2.6, 168)}L${pt(5, 184)}L${pt(7.4, 168)}z" fill="var(--ink)"/>`) +
      D.hs('lim', [-30, 30].map(a => `<path d="M${pt(a, 172)}L${pt(a, 202)}" stroke="#f59e0b" stroke-width="5"/>`).join('')) + [-30, 30].map(a => D.t(+pt(a, 158)[0], +pt(a, 158)[1], 'limit', 'bs')).join('') +
      box('now', 510, 26, 230, 'Heel now', '5° starboard') + box('per', 510, 94, 230, 'Roll period', '14 s') + box('amp', 510, 162, 230, 'Roll amplitude, last roll', 'P 8°   S 6°') + box('pk', 510, 230, 230, 'Highest since last reset', 'P 12°   S 11°');
    return ETO.fig({ id: 'incdisp', title: 'What the display shows (example values)', w: 760, h: 344, minw: 600, svg: s, keys: {
      scale: ['Scale', 'The heel now must be shown as a picture, at least from 45° port to 45° starboard. Red is port, green is starboard. On a display that looks aft, port and starboard are swapped in the menu.'],
      ptr: ['Pointer', 'Moves with the ship all the time.'], lim: ['Heel limit', 'Optional by the IMO standard. The bridge sets the angle. In the manual we read: 5° to 45°.'],
      now: ['Heel now', 'The angle at this moment, to port or starboard.'], per: ['Roll period', 'Time of one full roll: from one port maximum to the next port maximum. The standard asks for 4 to 40 s.'],
      amp: ['Roll amplitude', 'The largest angle of the last roll, for each side alone.'], pk: ['Peak values', 'Stay until somebody resets them. Ask the bridge before you press reset.'] } }); };

  // ---------- 2 the roll curve ----------
  const F2 = () => { const D = ETO.D, x = t => 70 + t * 12.5, y = d => 150 - d * 9; // port up, 14 s, mean 1 deg port
    const f = t => 1 + 7 * Math.sin(2 * Math.PI * t / 14);
    const curve = Array.from({ length: 169 }, (_, i) => i * 0.25).map((t, i) => (i ? 'L' : 'M') + x(t).toFixed(1) + ' ' + y(f(t)).toFixed(1)).join('');
    const dim = (x1, y1, x2, y2) => D.arrow((x1 + x2) / 2, (y1 + y2) / 2, x1, y1) + D.arrow((x1 + x2) / 2, (y1 + y2) / 2, x2, y2);
    const s = [10, 5, 0, -5, -10].map(d => `<path d="M70 ${y(d)}H620" stroke="var(--line-2)" stroke-width="${d ? 1 : 2.4}"/>` + D.t(60, y(d) + 4, Math.abs(d) + '°', 'bs', 'end')).join('') + D.t(28, 64, 'port', 'bs') + D.t(28, 244, 'stbd', 'bs') +
      [0, 14, 28, 42].map(t => D.t(x(t), 268, t + ' s', 'bs')).join('') +
      D.hs('mean', `<path d="M70 ${y(1)}H620" stroke="#f59e0b" stroke-width="2.4" stroke-dasharray="8 5"/>`) + D.t(700, y(1) + 4, 'list 1° port', 'bs') +
      `<path d="${curve}" fill="none" stroke="${BL}" stroke-width="3.4"/>` +
      D.hs('T', `<path d="M${x(3.5)} ${y(8)}V46M${x(17.5)} ${y(8)}V46" stroke="${INK}" stroke-width="1.4"/>` + dim(x(3.5), 50, x(17.5), 50)) + D.t(x(10.5), 42, 'roll period 14 s', 'lb') +
      D.hs('ap', dim(x(31.5), y(0), x(31.5), y(8))) + D.t(x(31.5), y(8) - 12, '8° port', 'lb') + D.hs('as', dim(x(24.5), y(0), x(24.5), y(-6))) + D.t(x(24.5), y(-6) + 22, '6° stbd', 'lb');
    return ETO.fig({ id: 'incroll', title: 'Roll period, roll amplitude and list (example)', w: 760, h: 284, minw: 600, svg: s, keys: {
      T: ['Roll period', 'Port maximum to the next port maximum. Not port to starboard: that is only half.'], ap: ['Amplitude to port', 'Counted from a level ship, not from the middle of the curve.'], as: ['Amplitude to starboard', 'Here smaller than to port.'],
      mean: ['List', 'The ship rolls 8° to port and 6° to starboard, so the middle is 1° to port. Either the ship has a real list, or the zero of the sensor is wrong by 1°.'] } }); };

  // ---------- 3 connections ----------
  const F3 = () => { const D = ETO.D, ap = (pts, p) => `<polyline class="ar" data-p="${p}" points="${pts}" marker-end="url(#ah)"/>`;
    const s = D.box(20, 40, 150, 54, 'Main supply', '24 V DC', 'm', 'm', 'grn') + D.box(20, 120, 150, 54, 'Backup supply', '24 V DC, emergency', 'b', 'b', 'grn') +
      D.box(20, 214, 150, 62, 'Sensor', 'near centre, roll axis', 'sen', 's') + D.box(216, 222, 78, 46, 'Junction', 'box', 'jb', 's') +
      D.box(340, 20, 150, 290, 'Distribution box', '', 'db', 'd') +
      ap('170,67 338,67', 'm') + ap('170,147 338,147', 'b') + D.w('170,245 216,245', 's') + ap('294,245 338,245', 's') +
      D.box(580, 20, 180, 46, 'Bridge display', 'up to 4 in this system', 'cu') + D.box(580, 82, 180, 46, 'VDR', 'HRM, 5 times a second', 'vdr') + D.box(580, 144, 180, 46, 'Bridge alert system', 'both directions', 'bam') + D.box(580, 206, 180, 46, 'Contacts', 'heel limit · power', 'rel') + D.box(580, 268, 180, 46, 'Analogue output', '4–20 mA or ±10 V', 'an') +
      D.pa('490,43 578,43') + D.pa('490,105 578,105') + D.pa('534,167 578,167') + D.pa('534,167 492,167') + D.pa('490,229 578,229') + D.pa('490,291 578,291');
    return ETO.fig({ id: 'incwire', title: 'One real system: who is connected to whom', w: 780, h: 330, minw: 620, svg: s,
      steps: [
        { t: 'Normal', d: 'Both supplies are there. All parts work, no alert.', live: ['m', 'b', 's', 'd'] },
        { t: 'Main supply lost', d: 'The system goes on with the backup. Caution: “Power fail: working normally on backup power only”. Look for the fuse or breaker of the main supply.', live: ['b', 's', 'd'] },
        { t: 'Backup lost', d: 'Nothing changes for the bridge, only a caution: “working normally on main power only”. Repair it now, not after the next blackout.', live: ['m', 's', 'd'] },
        { t: 'Sensor lost', d: 'Alarm: “System fault: sensor failed”. Check the plug and the terminals in the junction box and in the distribution box.', live: ['m', 'b', 'd'] }],
      keys: { m: ['Main supply', 'From the ship’s main source of electrical energy.'], b: ['Backup supply', 'The IMO standard wants that the equipment can also run from the emergency source.'], sen: ['Sensor', 'Solid state, measures heel and pitch. In this system fixed cable of 3 m and IP54: not for open deck.'], jb: ['Junction box', 'Only terminals. Put it where you can reach it.'],
        db: ['Distribution box', 'Power, serial interfaces and contacts.'], cu: ['Display', 'Inside the wheelhouse, near the steering position.'], vdr: ['VDR', 'One sentence holds heel, roll period, amplitudes and peaks. Without this connection the roll is not recorded in the VDR.'], bam: ['Bridge alert system', 'Sends alerts and receives silence and acknowledge. See Bridge Alert Management.'], rel: ['Contacts', 'For an external alarm system, 30 V DC, 1 A in this system. Normally open or closed by a link.'], an: ['Analogue output', 'For other systems. At 45° range about 0.18 mA for each degree, 12 mA at 0° (calculated).'] } }); };

  const S = [
    ['what', '📐', 'What it is & which ships', () => '<p>An electronic inclinometer measures how far and how fast the ship rolls. It shows this on the bridge and sends it to the VDR. A simple pendulum on the wall cannot record, and in heavy rolling it swings by itself.</p>' +
      H('Who must have one') + TB(['Question', 'Answer'], [['Rule', 'SOLAS V/19.2.12, by IMO resolution MSC.532(107)'], ['Ships', '<b>Container ships and bulk carriers of 3,000 GT and more</b>'], ['From when', 'Constructed on or after <b>1 January 2026</b>'], ['Existing ships', 'No requirement'], ['General cargo ships with containers on deck, or cargo ships that carry bulk now and then', 'No requirement'], ['What', 'Electronic inclinometer, <b>or other means</b>, to determine, display and record the roll motion'], ['In the papers', 'Record of equipment, Form E, section 3']]) +
      `<p>Sources: ${X('mgn', 'MGN 712')}, ${X('hk', 'Hong Kong note 47/2023')}. Reason for the rule: lost containers and damaged bulk cargo after heavy rolling.</p>` +
      H('Other inclinometers on board are not this one') + TB(['Where', 'Used for', 'Guide'], [
        ['Anti-heeling system', 'Starts and stops a pump', A('antiheel.html', 'Anti-Heeling System')], ['Crane', 'Boom angle and load limits', A('craneguide.html', 'Cranes')], ['DP vessel', 'Motion sensor (MRU, VRU) corrects the position references', A('dpsensors.html', 'DP Sensors &amp; Position Reference Systems')], ['Jack-up', 'Level of the hull while jacking', A('jackingguide.html', 'Jacking Systems')], ['Cargo monitoring', 'Outside the IMO standard', '–']]) + NOTE],
    ['read', '🖥️', 'Reading the display', () => F1() + H('The four values') + F2() +
      L(['<b>Long roll period</b>: the ship comes back slowly. This can be a sign of low stability.', '<b>Short roll period</b>: the ship is stiff, high forces on lashings and equipment.', 'This is work for the master and the officers. For the ETO the point is: the values must be true.']) + NOTE],
    ['spec', '📏', 'What the standard asks', () => TB(['Item', `IMO ${'MSC.363(92)'}`], [
        ['Range of angle', '±90°'], ['Accuracy of angle', '5 % of reading or ±1°, whichever is greater'], ['Range of roll period', '4 to 40 s'], ['Accuracy of time', '5 % of reading or ±1 s, whichever is greater'], ['Not disturbed by', 'Other motions of the ship, sideways acceleration up to ±0.8 g'],
        ['Display', 'Roll period in steps of 1 s, amplitude port and starboard in steps of 1°, heel now as a picture up to ±45°'], ['Display place', 'Own display or part of another bridge system'], ['Heel limit warning', 'Optional'], ['Self-check', 'Shows if all parts work and if the values are valid'],
        ['Digital output', 'Heel now at least 5 times a second, for example to the VDR, by IEC 61162'], ['Alerts', 'Interface in both directions'], ['Sensor position', 'Written down and given to the VDR configuration'], ['Supply', 'Main source, and it must be possible to use the emergency source']]) +
      `<p>Source: ${X('ps', 'MSC.363(92)')}. Example for the accuracy (calculated): at 10° the allowed error is ±1°, at 30° it is ±1.5°.</p>` + NOTE],
    ['wire', '🔌', 'Connections & supply', () => F3() + H('The sentence to the VDR') + '<p>In this system the VDR gets this line 5 or 10 times a second (example values):</p><p><code style="white-space:normal;overflow-wrap:anywhere">$IIHRM,5.0,14.0,8.0,6.0,A,12.0,11.0,061500.00,01,03*hh</code></p>' +
      TB(['Field', 'Meaning'], [['5.0', 'Heel now, degrees'], ['14.0', 'Roll period, seconds'], ['8.0 and 6.0', 'Amplitude port, amplitude starboard'], ['A', 'Values are valid'], ['12.0 and 11.0', 'Peak port, peak starboard'], ['061500.00,01,03', 'Time (UTC), day and month of the last reset of the peaks'], ['*hh', 'Checksum']]) +
      `<p>Speed 4800 or 38400 baud, the same at both ends. How to look into such a line: ${A('indcomms.html', 'Industrial Communications')}. Source: ${X('nt', 'NT1750 manual')}.</p>` + NOTE],
    ['mount', '🔧', 'Mounting & zero setting', () => H('Place of the sensor') + L(['Inside, near the centre of the ship, on the roll axis if possible.', 'On a stiff structure: the sensor does not like vibration.', 'The arrows BOW, PORT and STBD must point the right way. Turned by 180° it shows port as starboard. Turned by 90° it shows trim instead of heel.', 'Away from transmitters, antenna couplers and their cables. Keep the compass safe distance of each box.', 'Write the position down for the VDR configuration.']) +
      H('Zero setting') + OL(['Ship alongside, calm water, no cargo or ballast work. Ask the chief officer for the true heel from the draught marks on both sides.', 'Compare with the display. An approved mechanical inclinometer also helps.', 'First align the sensor itself: by its edge on a vertical surface, or until it shows the true heel. Then fix it.', 'Correct the small rest in the menu. In the manual we read up to ±5° for heel and for pitch.', 'Write down old value, new value, date and name. Check that VDR and display show the same.']) +
      '<p><b>Do not set zero because the display “should” show zero.</b> If the ship has a list of 1°, a correct display shows 1°.</p>' + '<p>Do not open the sensor and do not loosen the screws of its circuit board: its own calibration is done at the factory.</p>' + `<p>Source: ${X('nt', 'NT1750 manual')}. The use of draught marks is common practice.</p>` + NOTE],
    ['trouble', '🧰', 'Alerts & faults', () => TB(['Sign', 'Possible cause', 'What to do'], [
        ['Display dark', 'No supply at the distribution box', 'Measure 24 V DC at both inputs'], ['“Power fail”, caution', 'Main or backup supply missing', 'Fuse, breaker, 24 V distribution. The system still works'], ['“System fault: sensor failed”, alarm', 'Cable or sensor', 'Terminals in junction box and distribution box, then the sensor'],
        ['“Heel angle exceeded”, warning', 'Heel limit reached', 'Real rolling: work of the bridge. In calm water: limit set too low or wrong zero'], ['Heel warning stays after acknowledge', 'Normal in the system we read: it is held so that it does not come with every roll', 'Hold the ACK key for 5 seconds'],
        ['Always the same angle too much', 'Zero shifted, sensor loose or moved after work', 'Zero setting'], ['Port and starboard swapped', 'Sensor turned, or aft-facing display without reverse mode', 'Check both'], ['Display good, VDR has no roll', 'Wrong baud rate, A and B swapped, VDR not configured', 'Listen on the line, call the VDR service'],
        ['Values jump', 'Vibration, loose bracket, screen not connected', 'Fix the sensor, earth the screen as in the manual'], ['Steady rolling of 25° alongside', 'Demonstration mode left on. Roll data to the VDR are then marked as not valid', 'Link back to normal']]) +
      `<p>The texts of the alerts are from ${X('nt', 'one maker')}, others use other words. The last five causes except the demonstration mode are common practice. Alerts on the bridge: ${A('bam.html', 'Bridge Alert Management')}.</p>` + NOTE],
    ['check', '✅', 'Checks & survey', () => H('Regular checks') + L(['Once a week in port: does the heel agree with the draught marks or the mechanical inclinometer?', 'Any power or sensor alert in the list?', 'Switch off one supply, then the other one, with the agreement of the bridge. The display must go on, and the caution must come.', 'Heel limit still at the value the master ordered?', 'After work at the sensor, its bracket or the VDR: full comparison again.']) +
      H('For the surveyor') + L(['Type approval certificate by MSC.363(92).', 'Entry in Form E on ships where it is mandatory.', 'Position of the sensor in the drawings and in the VDR configuration.', `Roll data in the yearly VDR performance test: ${A('vdr.html#test', 'VDR / S-VDR')}.`, 'Manual and record of the zero setting.']) +
      '<p>The intervals are a proposal, not a rule. Follow your maintenance system.</p>' + NOTE],
    ['refs', '🔗', 'References', () => sourceList(SRC) + '<p>The connections, menu values and alert texts come from one real system as an example. We do not recommend a maker.</p>' + NOTE]
  ];
  ETO.page({
    title: 'Electronic Inclinometer (Guide)', icon: '📐', accent: '#0e7490',
    subtitle: 'Measures, shows and records how the ship rolls. Required on new container ships and bulk carriers of 3,000 GT and more, built from 1 January 2026.',
    refs: ['SOLAS V/19.2.12', 'IMO MSC.363(92)', 'ISO 19697'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
