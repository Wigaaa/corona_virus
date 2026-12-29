(function () {
  const { heading: H, stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const OL = a => `<ol class="steps">${a.map(x => `<li>${x}</li>`).join('')}</ol>`;
  const GOV = 'https://assets.publishing.service.gov.uk/media/';
  const U = {
    da: 'https://www.ntsb.gov/investigations/AccidentReports/Reports/MIR2540.pdf',
    qm: GOV + '547c6fa6ed915d4c10000031/QM2Report.pdf', sb: GOV + '547c71c2e5274a4290000167/SB4-10.pdf', mg: GOV + '5a80d59140f0b62305b8d699/MGN_449.pdf', th: GOV + '5a7cb9e2e5274a2f304efb4f/mgn132.pdf',
    wi: 'https://www.iims.org.uk/wp-content/uploads/2019/11/Republic-of-the-Marshall-Islands-STI-WINNIE-Casualty-Investigation-Report.pdf',
    br: 'https://britanniapandi.com/wp-content/uploads/2021/02/BSafe-Case-Study-No.4-Fatal-electrocution-Presentation.pdf',
    wa: 'https://www.wago.com/global/rail-mount-terminal-blocks/3-conductor-through-terminal-block/p/280-681'
  };
  const X = (k, t) => `<a href="${U[k]}" target="_blank" rel="noopener">${t}</a>`;
  const DA = X('da', 'NTSB MIR-25-40'), QM = X('qm', 'MAIB 28/2011'), WI = X('wi', 'Marshall Islands report');
  const SRC = [
    ['NTSB – MIR-25-40, Contact of containership Dali with Francis Scott Key Bridge and subsequent bridge collapse, 26 March 2024', U.da],
    ['MAIB – report 28/2011, Catastrophic failure of a capacitor in the aft harmonic filter room on board RMS Queen Mary 2, 23 September 2010', U.qm],
    ['MAIB – Safety Bulletin 4/2010, the same accident', U.sb],
    ['MCA – MGN 449, harmonic filters: guidance after the Queen Mary 2 accident', U.mg],
    ['Republic of the Marshall Islands Maritime Administrator – STI Winnie casualty investigation report, 5 November 2019', U.wi],
    ['Britannia P&I Club – BSafe Case Study No. 4, fatal electrocution', U.br],
    ['MCA – MGN 132, Electrical equipment, maintenance and incidents: loose connections, thermal imaging (1999)', U.th],
    ['WAGO – product page of the 3-conductor through terminal block 280-681, the type named in the Dali report', U.wa]];
  const NOTE = '<p>The facts come from the official reports. Such reports look for causes, not for guilt. The checks “on your ship” are advice made from them. <b>Your safety management system, the makers’ manuals and class govern.</b></p>';
  const G = '#16a34a', RD = '#dc2626', BL = '#2563eb', AM = '#d97706', CU = '#b87333', STL = 'color-mix(in srgb,var(--mut) 34%,var(--card))', PALE = 'color-mix(in srgb,var(--mut) 13%,var(--card))';
  const vis = (v, inner) => `<g data-v="${v}">${inner}</g>`;

  // breaker with its own live path on each side, so the dead side of an open breaker stays grey
  const sb = (x, y1, y2, k, b, p1, p2) => { const D = ETO.D, m = (y1 + y2) / 2; return D.w(`${x},${y1} ${x},${m - 10}`, p1) + D.w(`${x},${m + 10} ${x},${y2}`, p2) + D.brk(x, m - 10, m + 10, k, b, ''); };

  // ---------- 1 Dali: the power system, step by step ----------
  const F1 = () => { const D = ETO.D;
    const gen = (x, n, on) => D.gen(x, 44, 'DG' + n, 'g' + n, 'g' + n) + sb(x, 63, 122, 'gb', 'b' + n, 'g' + n, 'hv') + D.dot(x, 122);
    const tr = (x, n) => sb(x, 122, 186, 'hr', 'h' + n, 'hv', 't' + n) + D.t(x + 16, 158, 'HR' + n, 'lb', 'start') + D.tx(x, 206, 'TR' + n, 'tr', 't' + n) + sb(x, 226, 292, 'hr', 'l' + n, 't' + n, 'lv') + D.t(x + 16, 264, 'LR' + n, 'lb', 'start') + D.dot(x, 122) + D.dot(x, 292);
    const ld = (x, k, p, a, b) => D.w(`${x},292 ${x},338`, p) + D.dot(x, 292) + D.mot(x, 354, '', k, p) + D.t(x, 390, a, 'lb') + D.t(x, 406, b, 'lb');
    const s = `<path d="M412 354H452V430H22V8H120V25M260 8V25" fill="none" stroke="${AM}" stroke-width="2.4" stroke-dasharray="7 5"/><path d="M120 8H260" fill="none" stroke="${AM}" stroke-width="2.4" stroke-dasharray="7 5"/>` + D.t(30, 446, 'fuel to DG3 and DG4', 'lb', 'start') +
      gen(120, 4) + gen(260, 3) + gen(520, 2) + gen(700, 1) + D.bush(60, 840, 122, 'hv', 'hv', '') + D.t(848, 112, '6600 V', 'lb', 'end') +
      tr(260, 1) + tr(520, 2) + D.bush(60, 640, 292, 'lv', 'lv', '') + D.t(60, 282, '440 V', 'lb', 'start') +
      ld(110, 'st', 'st', 'Steering', 'pumps 1 + 2') + ld(245, 'cw', 'cw', 'Main engine', 'cooling pumps') + ld(396, 'fl', 'fl', 'Flushing pump', 'no auto restart') +
      D.w('530,292 530,336', 'li') + D.dot(530, 292) + D.box(482, 336, 96, 36, 'Lighting', '', 'li', 'li') +
      D.w('620,292 620,330 659,330', 'lv') + D.dot(620, 292) + D.hbrk(660, 680, 330, 'ti', 'ti', '') + D.w('681,330 712,330', 'es') + D.t(670, 314, 'bus tie', 'lb') +
      D.bush(712, 860, 330, 'es', 'es', '') + D.t(786, 318, 'Emergency', 'lb') + D.w('746,330 746,378', 'es') + D.dot(746, 330) + D.mot(746, 394, '', 's3', 'es') + D.t(746, 430, 'Steering', 'lb') + D.t(746, 446, 'pump 3', 'lb') +
      sb(826, 330, 384, 'eb', 'eb', 'es', 'eg') + D.dot(826, 330) + D.hs('eg', `<circle class="sym" data-p="eg" cx="826" cy="403" r="19"/>` + D.t(826, 405, 'G', 'sy') + '<path class="tl" d="M818 413q4-5 8 0t8 0"/>' + D.t(826, 438, 'EDG', 'lb')) +
      vis('ev1', `<path d="M286 146l22 16M308 146l-22 16" stroke="${RD}" stroke-width="4" transform="translate(-64 -2)"/>`) + vis('ev2', `<path d="M382 340l28 28M410 340l-28 28" stroke="${RD}" stroke-width="4"/>`);
    return ETO.fig({ id: 'accdali', title: 'Dali: four minutes, two blackouts', w: 890, h: 456, minw: 720, svg: s, steps: [
      { t: '01:24, normal at sea', d: 'DG3 and DG4 feed the 6600 V bus. Only transformer TR1 is in use, with its breakers HR1 and LR1. The small flushing pump gives fuel to DG3 and DG4 (dashed).', live: ['g3', 'g4', 'hv', 't1', 'lv', 'st', 'cw', 'fl', 'li', 'es'], open: ['b1', 'b2', 'h2', 'l2', 'eb'], show: [] },
      { t: '01:25:00, first blackout', d: 'HR1 opens by itself. 440 V is gone: steering, cooling pumps, flushing pump, most lights. The generators still run. At 01:25:08 the main engine stops, because its cooling water pressure is low.', live: ['g3', 'g4', 'hv'], open: ['b1', 'b2', 'h2', 'l2', 'h1', 'l1', 'eb', 'ti'], show: ['ev1', 'ev2'] },
      { t: '01:25:58, power back by hand', d: 'After 58 seconds the electrician closes HR1 and LR1. Steering pumps 1 and 2 run again. The cooling pumps wait 45 seconds. The flushing pump does not restart, and nobody sees it.', live: ['g3', 'g4', 'hv', 't1', 'lv', 'st', 'li'], open: ['b1', 'b2', 'h2', 'l2', 'eb', 'ti'], show: ['ev2'] },
      { t: '01:26:10, emergency generator', d: 'It takes 70 seconds instead of 45 or less. The most likely reason: the limit switch of the radiator damper did not say “open” in time. Now steering pump 3 runs too.', live: ['g3', 'g4', 'hv', 't1', 'lv', 'st', 'li', 'es', 'eg'], open: ['b1', 'b2', 'h2', 'l2', 'ti'], show: ['ev2'] },
      { t: '01:27:04, second blackout', d: 'DG3 and DG4 have no fuel pressure. The frequency falls and the power management opens their breakers. Now 6600 V and 440 V are dead. Only the emergency board lives.', live: ['es', 'eg'], open: ['b1', 'b2', 'b3', 'b4', 'h1', 'l1', 'h2', 'l2', 'ti'], show: ['ev2'] },
      { t: '01:27:07, DG2 takes the bus', d: 'The standby generator started by itself and is on the bus after 3 seconds. The 440 V stay dead, because the transformer breakers do not close by themselves.', live: ['g2', 'hv', 'es', 'eg'], open: ['b1', 'b3', 'b4', 'h1', 'l1', 'h2', 'l2', 'ti'], show: ['ev2'] },
      { t: '01:27:36, second transformer', d: 'The electrician closes HR2 and LR2 by hand: 32 seconds without 440 V. The third engineer is on the way down to start the flushing pump, and does it at 01:27:57.', live: ['g2', 'hv', 't2', 'lv', 'st', 'li', 'es', 'eg'], open: ['b1', 'b3', 'b4', 'h1', 'l1', 'ti'], show: ['ev2'] },
      { t: '01:29:09, contact', d: 'The ship has light and steering but no propeller, and the bridge is too close. All this began with one loose wire of the 110 V control circuit.', live: ['g2', 'hv', 't2', 'lv', 'st', 'li', 'fl', 'es', 'eg'], open: ['b1', 'b3', 'b4', 'h1', 'l1', 'ti'], show: [] }], keys: {
      g1: ['DG1, 4320 kW', 'Stopped during the whole accident.'], g2: ['DG2, 3840 kW', 'In standby. The power management started it when the frequency dropped.'], g3: ['DG3, 3840 kW', 'In use. Got its fuel from the flushing pump.'], g4: ['DG4, 4320 kW', 'In use. Got its fuel from the flushing pump.'],
      gb: ['Generator breakers', 'The power management closes them, and opens them when a generator cannot hold its frequency.'], hv: ['High voltage bus, 6600 V', 'Feeds the two transformers and big motors such as the bow thruster.'],
      hr: ['Transformer breakers', 'HR on the 6600 V side, LR on the 440 V side. The mode switch was on Manual. In Automatic the other transformer would have come in after about 10 seconds.'], tr: ['Step-down transformers, 6600 / 440 V', 'One is enough. The other one is the reserve.'],
      lv: ['Low voltage bus, 440 V', 'Almost everything the ship needs to move hangs here.'], st: ['Steering gear pumps 1 and 2', 'Start at once when 440 V is back.'], cw: ['Main engine cooling pumps', 'Start again 45 seconds after the power is back, in the starting sequence. The engine stops much earlier.'],
      fl: ['Flushing pump', 'Made for flushing the fuel lines. It has no standby pump and no automatic restart. It was used as the normal fuel pump of DG3 and DG4 for at least 7 months.'], li: ['Lighting and small loads', 'Back with the 440 V.'], ti: ['Tie to the emergency board', 'Opens when the main 440 V is gone. The emergency generator can then feed its own board.'],
      es: ['Emergency switchboard', 'Steering pump 3, navigation, communication, emergency lights.'], s3: ['Steering gear pump 3', 'Runs from the emergency board.'], eb: ['Breaker of the emergency generator', 'Closes when the voltage is right.'], eg: ['Emergency generator, 200 kW', 'Starts only when its damper reports “open”.'] } }); };

  // ---------- 2 the wire in the spring clamp ----------
  const F2 = () => { const D = ETO.D;
    const one = (x, bad) => { const c = x + 150, dy = bad ? -46 : 0;
      return `<path d="M${x + 10} 196H${c - 22}L${c - 13} 226V246H${c + 13}V226L${c + 22} 196H${x + 330}V400H${x + 10}Z" fill="${PALE}" stroke="var(--ink-2)" stroke-width="2"/>` +
      D.hs('cb', `<path d="M${c - 44} 356H${x + 316}" stroke="${CU}" stroke-width="9" stroke-linecap="round"/>`) +
      D.hs('cg', `<path d="M${c - 16} 262V352" stroke="${CU}" stroke-width="7" stroke-linecap="round"/>`) +
      D.hs('sp', `<path d="${bad ? `M${c - 12} 292H${c + 48}` : `M${c + 11} 292H${c + 48}`}Q${c + 100} 292 ${c + 100} 320T${c + 50} 344H${c + 28}" fill="none" stroke="var(--ink-2)" stroke-width="5.500" stroke-linecap="round"/><rect class="hit" x="${c + 26}" y="282" width="84" height="66"/>`) +
      `<g transform="translate(0 ${dy})">` + D.hs('wi', `<path d="M${c} ${bad ? 80 : 34}V178" stroke="var(--ink-2)" stroke-width="13"/>`) +
      D.hs('fe', `<path d="M${c - 8} 232H${c + 8}V336H${c - 8}Z" fill="#cbd5e1" stroke="#334155" stroke-width="1.6"/><path d="M${c - 8} 256h16M${c - 8} 274h16M${c - 8} 292h16M${c - 8} 310h16" stroke="#334155" stroke-width="1"/>`) +
      D.hs('co', `<path d="M${c - 11} 176H${c + 11}V224L${c + 8} 232H${c - 8}L${c - 11} 224Z" fill="${BL}" stroke="var(--ink-2)" stroke-width="1.6"/>`) +
      D.hs('la', `<rect x="${c - 17}" y="${bad ? 164 : 76}" width="34" height="${bad ? 74 : 74}" rx="4" fill="#f8fafc" stroke="var(--ink-2)" stroke-width="2"/><text x="${c}" y="${bad ? 201 : 113}" text-anchor="middle" transform="rotate(-90 ${c} ${bad ? 201 : 113})" dy="5" style="font-size:15px;font-weight:700;fill:#111">381</text>`) + '</g>'; };
    const ln = (x1, y1, x2, y2, c = 'var(--mut)') => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="1.4"/><circle cx="${x1}" cy="${y1}" r="2.800" fill="${c}"/>`;
    const s = `<path d="M430 12V446" stroke="var(--mut)" stroke-width="1.6" stroke-dasharray="4 6"/>` + D.t(210, 22, 'RIGHT', 'zn') + D.t(650, 22, 'WRONG: LABEL TOO LOW', 'zn') + one(40, 0) + one(480, 1) +
      ln(207, 112, 262, 112) + D.t(268, 116, 'label above', 'lb', 'start') + D.t(268, 132, 'the collar', 'lb', 'start') + ln(199, 190, 262, 170) + D.t(268, 174, 'collar', 'lb', 'start') + ln(182, 300, 112, 300) + D.t(108, 304, 'ferrule', 'lb', 'end') + ln(288, 312, 306, 272) + D.t(340, 264, 'spring', 'lb', 'end') +
      ln(647, 150, 702, 130) + D.t(708, 124, 'label covers', 'lb', 'start') + D.t(708, 140, 'the collar', 'lb', 'start') + ln(652, 193, 716, 178, RD) + `<text x="722" y="182" class="lb" style="fill:${RD}">stops here</text>` +
      `<circle cx="630" cy="291" r="25" fill="none" stroke="${RD}" stroke-width="3" stroke-dasharray="6 4"/>` + `<path d="M605 296L566 322" stroke="${RD}" stroke-width="1.6"/><text x="562" y="330" text-anchor="end" class="lb" style="fill:${RD}">tip rests</text><text x="562" y="346" text-anchor="end" class="lb" style="fill:${RD}">on clamp</text>` +
      D.t(210, 428, 'pull test: holds', 'lb') + D.t(650, 428, 'pull test: comes out', 'lb');
    return ETO.fig({ id: 'accwire', title: 'The wire in the spring clamp', w: 860, h: 446, minw: 660, svg: s, keys: {
      wi: ['Control wire', 'One of thousands. This one was part of the 110 V DC circuit that keeps breaker HR1 closed.'], la: ['Wire label', 'A plastic sleeve, shrunk on the wire. On the good side it sits above the collar. On the Dali it covered the collar, so the wire became too thick for the hole.'],
      co: ['Collar of the ferrule', 'It must go into the hole of the terminal. If you still see the whole collar or a label pressed on the hole, look closer.'], fe: ['Ferrule', 'The metal tube on the wire. It must pass through the window of the spring, to the bottom of the cage.'],
      sp: ['Spring clamp', 'You open it with a screwdriver. Closed, it presses the ferrule against the cage. If the ferrule only stands on it, there is no force. Vibration does the rest.'], cg: ['Cage', 'The metal wall that takes the current from the ferrule.'], cb: ['Conductor bar', 'Joins this wire with the other wires of the terminal.'] } }); };

  // ---------- 3 Queen Mary 2: double star with imbalance alarm ----------
  const F3 = () => { const D = ETO.D;
    const cap = (x, y, p, k) => D.hs(k, `<rect class="hit" x="${x - 20}" y="${y - 22}" width="40" height="44"/><path class="w" ${p ? `data-p="${p}"` : ''} d="M${x} ${y - 40}V${y - 5}M${x - 16} ${y - 5}h32M${x - 16} ${y + 5}h32M${x} ${y + 5}V${y + 44}"/>`);
    const star = (x0, k, lab) => [0, 1, 2].map(i => D.w(`${x0 + i * 70},${92 + i * 22} ${x0 + i * 70},196`, 'on') + D.dot(x0 + i * 70, 92 + i * 22) + cap(x0 + i * 70, 236, 'on', 'ca')).join('') + D.w(`${x0},280 ${x0 + 140},280`, 'on') + D.dot(x0 + 70, 280) + D.t(x0 + 30, 304, lab, 'lb');
    const disp = (v, tx, c) => vis(v, `<text x="733" y="372" text-anchor="middle" style="font-family:ui-monospace,Menlo,Consolas,monospace;font-size:25px;font-weight:700;fill:${c}">${tx}</text>`);
    const lamp = (x, v, c) => `<circle cx="${x}" cy="404" r="7" fill="var(--card)" stroke="var(--ink-2)" stroke-width="1.6"/>` + vis(v, `<circle cx="${x}" cy="404" r="6" fill="${c}"/>`);
    let el = ''; for (let g = 0; g < 4; g++) { const y = 76 + g * 42; el += `<path class="w" d="M640 ${y}H800M640 ${y + 24}H800"/>` + [650, 725, 790].map((x, i) => `<path class="w" d="M${x} ${y}v8M${x - 8} ${y + 8}h16M${x - 8} ${y + 15}h16M${x} ${y + 15}v9"/>`).join('') + (g < 3 ? `<path class="w" d="M725 ${y + 24}v18"/>` : ''); }
    const s = D.t(40, 56, '11 000 V, three phases,', 'lb', 'start') + [0, 1, 2].map(i => D.w(`40,${92 + i * 22} 500,${92 + i * 22}`, 'on')).join('') + D.t(40, 74, 'after breaker and coils', 'lb', 'start') +
      star(90, 'a', 'star 1') + star(340, 'b', 'star 2') + D.w('160,280 160,340 262,340', 'on') + D.w('410,280 410,340 308,340', 'on') + D.hs('ct', `<circle class="sym" data-p="on" cx="275" cy="340" r="14" style="fill:none"/><circle class="sym" data-p="on" cx="295" cy="340" r="14" style="fill:none"/><rect class="hit" x="255" y="318" width="60" height="44"/>`) + D.t(285, 318, 'CT', 'lb') +
      `<path class="ar dash" d="M285 356V398H630" marker-end="url(#ah)"/>` + D.t(440, 390, 'signal', 'lb') +
      D.hs('re', `<rect class="blk" x="632" y="326" width="202" height="114" rx="9"/><rect x="668" y="344" width="130" height="38" rx="4" fill="#1f0a0a" stroke="var(--ink-2)"/>`) + D.t(733, 432, 'imbalance relay', 'lb') + lamp(700, 'al', AM) + lamp(766, 'tr', RD) +
      disp('d1', '50 mA', '#fb7185') + disp('d2', '1300 mA', '#fb7185') + disp('d3', '000', '#fb7185') +
      D.hs('in', `<rect x="620" y="44" width="214" height="214" rx="10" fill="none" stroke="var(--ink-2)" stroke-width="2"/><rect class="hit" x="620" y="44" width="214" height="214"/><path class="w" d="M725 60V76M725 226V246"/>` + el) + D.t(727, 34, 'one can: 4 groups in series', 'lb') + `<text x="688" y="92" text-anchor="middle" class="lb">…</text><text x="760" y="92" text-anchor="middle" class="lb">…</text>` +
      vis('sg', `<rect x="634" y="112" width="176" height="36" rx="6" fill="${RD}" opacity=".28"/><path d="M725 114V146" stroke="${RD}" stroke-width="7"/><path d="M620 130L500 236" stroke="${RD}" stroke-width="1.8" stroke-dasharray="5 4"/><circle cx="480" cy="236" r="26" fill="none" stroke="${RD}" stroke-width="3"/>`) +
      vis('cx', `<path d="M271 326l28 28M299 326l-28 28" stroke="${RD}" stroke-width="4"/>`) + vis('bo', `<path d="M480 188l9 24 22-13-9 24 25 7-24 10 13 22-24-9-6 26-10-25-22 12 8-24-26-5 24-11-13-21 24 7z" fill="${RD}" opacity=".85"/>`);
    return ETO.fig({ id: 'accqm', title: 'Capacitor bank with imbalance alarm', w: 860, h: 456, minw: 700, svg: s, steps: [
      { t: 'All capacitors healthy', d: 'Both stars are equal. Between the star points almost no current flows, only some ten milliampere on the display. The number 50 is an example.', live: ['on'], open: [], show: ['d1'] },
      { t: 'One group inside a can fails', d: 'One of the four groups is shorted. The can still works, but its capacitance is a third higher. The stars are not equal any more: 1300 mA. With a good protection: alarm at 400 mA, trip at 800 mA after 0.3 seconds. No damage.', live: ['on'], open: [], show: ['sg', 'd2', 'al', 'tr'] },
      { t: 'The same fault, but the CT is dead', d: 'Both windings of the current transformer were open. The relay gets nothing and shows 000. No alarm, no trip. 000 looks like “perfect”, but a healthy bank never shows 000.', live: ['on'], open: [], show: ['sg', 'd3', 'cx'] },
      { t: 'The can bursts', d: 'The other three groups carry too much voltage and fail later. An arc inside makes gas, and the can has no pressure relief. It bursts, oil vapour burns, and an arc starts at the 11 kV bars.', live: ['on'], open: [], show: ['bo', 'd3', 'cx'] }], keys: {
      ca: ['Capacitor', 'Each symbol stands for two cans side by side: 12 cans in this bank of the harmonic filter.'], ct: ['Current transformer between the star points', 'The only sensor that can feel a sick capacitor. It was dead for years, and no test had ever used it.'],
      re: ['Imbalance relay', 'Shows the current between the stars. Alarm 400 mA, trip 800 mA with 300 ms delay.'], in: ['Inside one can', '36 elements: four groups in series, nine elements side by side in each. Three of the nine are drawn. No fuses, no pressure switch and no relief valve.'] } }); };

  // ---------- 4 STI Winnie: breaker off, terminals live ----------
  const F4 = () => { const D = ETO.D;
    const s = `<rect x="330" y="26" width="300" height="410" rx="8" fill="${PALE}" stroke="var(--ink-2)" stroke-width="2.4"/>` + D.t(344, 48, 'STARTER (upper section)', 'zn', 'start') + `<path d="M330 306H630" stroke="${RD}" stroke-width="2.4" stroke-dasharray="9 7"/>` + `<text x="646" y="302" class="lb" style="fill:${RD}">no divider here</text>` + D.t(448, 328, 'INCOMING (lower)', 'zn', 'start') +
      D.bus(40, 40 + 210, 90, 'ms') + D.t(40, 74, 'Main switchboard 440 V', 'lb', 'start') + D.dot(120, 90) + sb(120, 90, 170, 'fb', 'fb', 'ms', 'fe') + D.t(138, 134, 'feeder breaker', 'lb', 'start') + D.w('120,170 120,380 400,380', 'fe') + D.t(200, 370, 'cable', 'lb') +
      D.hs('tm', `<g>` + [400, 430, 460].map(x => `<rect class="sym" data-p="fe" x="${x - 10}" y="366" width="20" height="28" rx="3"/>`).join('') + '</g>') + D.t(488, 378, 'three open', 'lb', 'start') + D.t(488, 394, 'terminals', 'lb', 'start') +
      D.w('430,366 430,262', 'fe') + sb(430, 184, 262, 'cb', 'cb', 'st', 'fe') + D.t(448, 228, 'starter breaker', 'lb', 'start') +
      D.hs('sc', `<rect class="blk" data-p="st" x="376" y="66" width="108" height="118" rx="8"/>`) + D.t(430, 112, 'Contactors', 'bl') + D.t(430, 130, 'star, delta, main', 'bs') + D.w('484,126 700,126', 'st') + D.mot(716, 126, 'scrubber pump', 'mo', 'st') +
      D.hs('ot', `<g>${D.w('460,366 460,346 700,346', 'fe')}<rect class="blk" data-p="fe" x="700" y="326" width="140" height="40" rx="8"/>${D.t(770, 351, 'other starters', 'lb')}</g>`) +
      D.hs('bu', `<path d="M352 414H612" stroke="${CU}" stroke-width="7" stroke-linecap="round"/>`) + D.t(352, 431, 'earth bar', 'lb', 'start') +
      vis('sp', `<path d="M530 150l8 5-8 5 8 5-8 5 8 5-8 5" fill="none" stroke="${RD}" stroke-width="3"/><path d="M548 178Q604 250 592 394" fill="none" stroke="${RD}" stroke-width="2" stroke-dasharray="6 5"/><path d="M585 386l6 14 9-12z" fill="${RD}"/>` + `<text x="646" y="230" class="lb" style="fill:${RD}">spring falls down</text>`) +
      vis('hot', `<rect x="380" y="356" width="100" height="48" rx="8" fill="none" stroke="${RD}" stroke-width="3.500"/>`) + vis('lk', `<rect x="92" y="122" width="18" height="15" rx="2" fill="${AM}" stroke="var(--ink-2)"/><path d="M96 122v-5a5 5 0 0 1 10 0v5" fill="none" stroke="var(--ink-2)" stroke-width="2.400"/>`);
    return ETO.fig({ id: 'accwin', title: 'Breaker off, but 440 V below', w: 860, h: 456, minw: 680, svg: s, steps: [
      { t: 'Pump in use', d: 'The cable from the main switchboard ends at three terminals in the lower section. From there the starter breaker feeds the contactors.', live: ['ms', 'fe', 'st'], open: [], show: [] },
      { t: 'Starter breaker off, door open', d: 'The door opens only with the breaker off. So the upper section is dead and it feels safe. But the terminals below are before the breaker. They still have 440 V, and here they had no cover.', live: ['ms', 'fe'], open: ['cb'], show: ['hot'] },
      { t: 'A part falls down', d: 'A small contactor spring falls through, because there is no divider. The lower cover comes off to reach it. Hands and head are now next to 440 V.', live: ['ms', 'fe'], open: ['cb'], show: ['hot', 'sp'] },
      { t: 'The safe way', d: 'Open and lock the feeder breaker in the main switchboard. The other starters of this panel stop too, so it needs a plan. Then prove dead at the terminals.', live: ['ms'], open: ['fb', 'cb'], show: ['lk'] }], keys: {
      fb: ['Feeder breaker in the main switchboard', 'The only point that makes the incoming terminals dead.'], tm: ['Incoming terminals', 'Always live as long as the feeder is on. In all other starter cabinets of this ship they had covers.'], cb: ['Starter breaker', 'Found off after the accident. It protects and isolates only what comes after it.'],
      sc: ['Star, delta and main contactor', 'The star contactor had been worked on. Its spring was missing.'], mo: ['Inert gas scrubber pump', 'The motor of this starter.'], ot: ['Other starters', 'Fed from the same incoming cable. The drawing is simplified.'], bu: ['Earth bar', 'The spring lay on the lower frame against this bar.'] } }); };

  const S = [
    ['look', '🧭', 'Three accidents at a glance', () =>
      `<p>Three real accidents. In each one the electrical fault was <b>small</b>, and in each one an ETO could find the same weak point on an own ship. Read what failed and why, then go and look.</p>` +
      TB(['', 'Dali, 2024', 'Queen Mary 2, 2010', 'STI Winnie, 2019'], [
        ['Ship', 'Container ship, 300 m', 'Passenger ship, 3823 people on board', 'Oil tanker, 23 people on board'],
        ['What happened', 'Two blackouts in two minutes, contact with a bridge', 'Capacitor bursts, arc at 11 kV, blackout', 'Electrician touches live 440 V terminals'],
        ['Result', 'Six people died, one was badly hurt, the bridge fell', 'Nobody hurt, adrift for about an hour', 'The electrician died'],
        ['Small cause', 'A wire label pushed a little too low', 'A current transformer that was dead for years', 'A spring that fell down'],
        ['Hidden cause', 'Breakers on Manual, a pump without restart', 'A protection that was never really tested', 'No permit, no lock, no second person'],
        ['Report', DA, QM, WI]]) +
      H('How to use this page') + L(['Read one case in the tea break. Ten minutes.', 'Walk to the same equipment on your ship.', 'Write down what you find. Tell the chief engineer.', 'Use the <b>checklists</b> at the end for a safety meeting.']) +
      `<p>More on finding causes: ${A('faultrca.html', 'Fault Investigation &amp; Root Cause')}.</p>` + NOTE
    ],
    ['dali', '🌉', 'Dali: what happened', () =>
      `<p>On 26 March 2024 the container ship <b>Dali</b> left Baltimore at night. Four minutes before the Francis Scott Key Bridge the lights went out. Tap through the steps.</p>` + F1() +
      H('Four things came together') + TB(['Weak point', 'What it did', 'What would have helped'], [
        ['Loose control wire', 'Opened breaker HR1 without any alarm', 'Label above the collar, pull test, thermal camera'],
        ['Transformer breakers on Manual', '58 seconds without 440 V', 'Automatic: about 10 seconds'],
        ['Flushing pump used as service pump', 'No restart, no fuel, second blackout', 'The normal supply and booster pumps. They have a standby and restart by themselves'],
        ['Damper switch of the emergency generator', '70 seconds instead of 45 or less', 'Test it from a real loss of voltage, with a stopwatch']]) +
      `<p>The investigators say: Automatic would <b>not</b> have prevented the blackouts. It would have given the crew more time. They also say that the crew’s answer to the first blackout was quick.</p>` +
      H('The day before') + L(['In port a crew member closed the exhaust damper of a running generator by mistake. The generator stalled: blackout.', 'The crew changed to transformer TR1. It had not been used for a long time. With it the loose wire came into service.', 'The flushing pump was not started again. Some minutes later: second blackout. The same trap as the next night.', '<b>Lesson:</b> after every blackout ask what did not come back by itself.']) +
      H('Why was the wire so hard to find?') + L(['There was no alarm. It looked as if somebody had opened the breaker.', 'It was one wire among thousands.', 'In April, during the investigation, it came back two more times. Only then, with power analysers and by checking wire after wire, the engineers found it.', 'The inspections every 6 and 30 months did not say <b>how</b> to check control wires.']) + `<p>${DA}</p>` + NOTE
    ],
    ['wire', '🔌', 'The loose wire: check yours', () =>
      `<p>The wire had a good ferrule of the right size. Only the label was too low. So the ferrule did not go through the spring window. It touched, but it was not held. Turn it and see inside: ${A('springterm3d.html', 'Spring-Clamp Terminal 3D Model')}.</p>` + F2() +
      H('Why did the breaker open?') + L(['HR1 has an undervoltage release. It is a coil that needs 110 V DC <b>all the time</b>.', 'No voltage at the coil, even for a short moment: the breaker opens.', 'The current went through a chain of closed contacts and through this terminal, number 381.', 'So one loose wire = open breaker. The relay did its job.']) +
      H('Find the important wires first') + OL(['Take the drawing of each main breaker. Mark everything in the circuit of the undervoltage coil.', 'Do the same for the closing circuit, the trip circuit and the control supply.', 'You now have perhaps twenty terminals and not thousands. Begin there.']) +
      H('How to check a spring terminal') + TB(['Check', 'Good', 'Bad'], [
        ['Look at the hole', 'Collar goes into the hole, label is free above it', 'Label is pressed on the hole, or you see bare metal'],
        ['Pull softly, panel dead and proved', 'Wire does not move', 'Wire moves or comes out'], ['Thermal camera, with current', 'Same colour as the neighbours', 'Warmer than the neighbours'],
        ['One wire in one hole', 'Yes', 'Two wires in one hole that is made for one'], ['Ferrule', 'Right size, pressed with the right tool', 'Strands beside the ferrule']]) +
      `<p><b>Do not pull wires in a live panel.</b> A pull on a loose wire of an undervoltage coil opens the breaker. That is a blackout made by you. Do it with the breaker out of service. A thermal camera sees heat only when enough current flows: many control wires carry too little. Practise it: ${A('thsim.html', 'Thermal Camera Round Simulator')}.</p>` +
      `<p>In 1999 the British authority already wrote about loose connections: a steering gear failure with a collision, a switchboard fire on a tanker (${X('th', 'MGN 132')}). More: ${A('condition.html', 'Thermography &amp; Condition Monitoring')}, ${A('switchboards.html', 'Main &amp; Emergency Switchboards')}.</p>` + `<p>${DA}, ${X('wa', 'WAGO 280-681')}</p>` + NOTE
    ],
    ['reco', '🌑', 'Blackout recovery: check yours', () =>
      `<p>Two questions decide how long a blackout lasts: <b>What comes back by itself?</b> And: <b>who starts the rest, and where?</b></p>` +
      H('Make this list for your ship') + TB(['Consumer', 'Restarts by itself?', 'After how many seconds?', 'If not: who, where?'], [
        ['Steering gear pumps', '', '', ''], ['Generator fuel pumps', '', '', ''], ['Main engine cooling, lubrication, fuel pumps', '', '', ''], ['Starting air compressor', '', '', ''], ['Sea water pumps', '', '', ''], ['Thruster auxiliaries', '', '', ''], ['Engine room fans, fuel booster unit', '', '', ''], ['Purifiers, pumps used “just for now”', '', '', '']]) +
      H('Look at the mode switches') + L(['Bus-tie, transformer and standby breakers: Manual or Automatic? What does the maker want at sea?', 'Is there a written rule? On the Dali there was none.', 'Is the reserve transformer used now and then? Changing it about twice a year is common, says the report.', 'Who may leave a switch on Manual, and where is it written down?']) +
      H('Emergency generator: test the whole chain') + OL(['Open the supply of the emergency board, as planned with the bridge. Do not just press “start”.', 'Stopwatch from the loss of voltage to the closed breaker. SOLAS: not more than 45 seconds.', 'Watch the damper and its limit switch. Clean, move, grease.', 'Check the three switches: board on Normal, engine on Automatic, fan or damper panel on Automatic.', 'Write down the time. If it grows from month to month, look for the reason.']) +
      H('A pump for another job') + L(['The flushing pump did its work for months. That made it invisible.', 'Before a pump gets a new job ask: standby pump? auto restart? alarm when it stops? emergency supply?', 'Four times “no” means: not for a generator.']) +
      `<p>Stand in this blackout yourself, second by second: ${A('bosim.html', 'Blackout Recovery Simulator')}, last lesson. Train power management: ${A('pmssim.html', 'PMS / DP / Blackout Simulator')}. More: ${A('emergency.html', 'Emergency First Actions')}, ${A('pmsguide.html', 'Power Management System')}.</p><p>${DA}</p>` + NOTE
    ],
    ['qm', '💥', 'Queen Mary 2: what happened', () =>
      `<p>On 23 September 2010 at 04:25, near Barcelona, a loud bang came from the aft harmonic filter room. The lights went out. After some seconds all four propulsion motors stopped, then all generators. Nobody was hurt, because nobody was in the room.</p>` + F3() +
      H('How it went') + TB(['Time', 'What'], [['03:48 to 04:06', 'A lamp of a propulsion drive comes on four times. Nobody links it to the filter'], ['04:25', 'Bang, then blackout. The emergency generator starts by itself'], ['04:39', 'ETO and engineer go in with breathing apparatus and thermal camera'], ['04:55', 'Three diesel generators on the forward switchboard, the aft one is isolated'], ['05:23', 'Under way again with two motors']]) +
      H('Why did nobody know?') + L(['The only alarm for a sick capacitor was the imbalance relay. Its current transformer had both windings open.', 'It had not worked at least since 2008. Then two bad capacitors were found by chance, without an alarm.', 'The display showed 000. The manual did not say that this is wrong.', 'The relay had been tested with a test set. The current went into the <b>relay</b>, not through the transformer. So the test was good and the protection was dead.', 'About one capacitor per year was changed. The reasons were not written down, so nobody saw the trend.', 'In ten minutes nearly 500 alarms came. Nobody can read that.']) +
      H('What is in such a room') + L(['A capacitor stays charged after the supply is off. Discharge and earth it before you touch.', 'A filter alarm meant “go and look”. After the accident: <b>nobody goes in</b> while an alarm is on and the filter is live.', 'Water mist started at once. The deck was wet when people went in.']) + `<p>${QM}, ${X('sb', 'Safety Bulletin 4/2010')}. More: ${A('harmguide.html', 'Harmonics &amp; Power Quality')}, ${A('arcflash.html', 'Arc Flash')}.</p>` + NOTE
    ],
    ['alive', '🔔', 'Is your alarm alive?', () =>
      `<p>A protection that has never been tested <b>from the sensor to the breaker</b> is only a hope. The same mistake was found in the other filter of the ship three months later: 1250 mA on the display and no trip, because of a wiring fault.</p>` +
      H('Two kinds of test') + TB(['Test', 'What it proves', 'What it does not prove'], [
        ['Button “Test” on the relay', 'Relay and perhaps the output', 'Sensor, wires, breaker'], ['Secondary injection: current into the relay', 'Relay, setting, delay, breaker if connected', '<b>The current transformer</b> and its wires'],
        ['Primary injection: current through the transformer', 'The whole chain', 'Nothing important is missing'], ['Ohm and insulation test of the transformer', 'Windings are whole', 'Ratio and polarity']]) +
      `<p>Never open the secondary circuit of a current transformer while current flows in the primary. Dangerous voltage. See ${A('ctvt3d.html', 'CT &amp; VT 3D Model')}.</p>` +
      H('A zero can be a fault') + L(['Ask for each meter: what does it show when all is well?', 'Write this number on the meter or in the log.', '“000” where there was always 030: call it a fault.', 'The same for insulation, bearing temperature, vibration, shaft current.', 'A 4–20 mA loop helps: 0 mA is a broken wire, 4 mA is zero.']) +
      H('Walk around with this list') + TB(['Protection', 'Last test through the sensor?'], [['Harmonic filter: imbalance, overcurrent', ''], ['Earth fault on high voltage feeders', ''], ['Differential protection of generators and transformers', ''], ['Reverse power', ''], ['Arc detection: light sensor', ''], ['Winding and bearing temperature', ''], ['Oil mist detector', ''], ['Bilge, leakage and fire detectors', '']]) +
      `<p>Put the ones that stop a big accident on the list of critical equipment. The filter was not on it. Train: ${A('protsim.html', 'Protection Settings Simulator')}. More: ${A('protrelays.html', 'Protection Relays &amp; Coordination')}, ${A('ismcode.html', 'ISM Code &amp; SMS for the ETO')}.</p><p>${QM}, ${X('mg', 'MGN 449')}</p>` + NOTE
    ],
    ['win', '⚡', 'STI Winnie: what happened', () =>
      `<p>On 2 May 2019 the electrician of the tanker <b>STI Winnie</b> died at a group starter panel in the engine room. They had more than 32 years of experience. They worked alone. Nobody saw the accident.</p>` + F4() +
      H('How it went') + TB(['Time', 'What'], [['Morning', 'Toolbox talk. The electrician says that they may work on the scrubber pump starter. No time, no details'], ['11:30', 'They tell the trainee engineer the same'], ['11:44', 'Alarm in the control room: “440 V low insulation”. Nobody knows why'], ['11:50', 'The trainee goes to ask the electrician to look for the fault, and finds them with head and hands in the lower section'], ['After', 'The trainee pulls them out by the shoes. Others come and start heart massage. The ship turns to the nearest port'], ['18:36', 'Ashore. The doctors can only confirm the death']]) +
      H('What the investigators found') + L(['The starter breaker was <b>off</b>. The terminals below were live.', 'No divider between the two sections, no cover on the terminals. All other starter cabinets on board had both.', 'The lower cover had no warning sign.', 'A contactor spring and a small locking pin had fallen down. Most likely the electrician wanted to get them back.', 'No permit, no risk assessment, no lock, no second person. The company rules asked for all of them.', 'The rubber gloves and the helmet were on the deck next to the panel.', 'Others knew about the plan. Nobody asked “where is the permit?”.']) +
      H('One more person was in danger') + `<p>The trainee touched the electrician while the panel was live. The report says that this could have been a second death. See <b>If somebody hangs on a live part</b>.</p><p>${WI}, ${X('br', 'Britannia P&I case study')}</p>` + NOTE
    ],
    ['panel', '🗄️', 'Group starter panels: check yours', () =>
      `<p>The most dangerous words at a panel are “I have switched it off”. Ask: <b>what is still live in here?</b></p>` +
      H('What can be live with the breaker off') + L(['Incoming cable and terminals, always.', 'Busbars behind and between the starters.', 'Control voltage from another panel: interlocks, standby start, alarms.', 'Space heater of the motor, often 220 V.', 'Power from the other side: shore supply, UPS, a second feeder.', 'Capacitors of frequency converters and filters.']) +
      H('Look at each panel') + TB(['Look for', 'Good', 'If not'], [['Cover on the incoming terminals', 'Clear plastic or metal, cannot be touched with a finger', 'Report, order, close it for now in a dead panel'], ['Divider between sections', 'A falling screw stays in its section', 'Same'], ['Sign on every cover', '“Live with breaker off”, and the name of the feeder', 'Make one today'], ['Drawing', 'In the door, with the feeder’s place', 'Copy it'], ['Lock', 'The feeder breaker can be locked', 'Find or buy the lock part']]) +
      H('When something falls into the panel') + OL(['<b>Stop.</b> Hands out. Say it aloud.', 'A spring costs nothing. Leave it for the moment.', 'New job, new risk: new talk, new isolation.', 'Open and lock the feeder. Tell the users of the other starters.', 'Prove dead at the terminals: tester on a known live point, then here, then on the live point again.', 'Now take the part out. Count tools and parts. Close the covers.']) +
      `<p>A magnet stick or long pliers in a live panel is not the short way. It is the short circuit.</p>` +
      `<p>More: ${A('safety.html', 'Electrical Safety &amp; Isolation')}, ${A('starters.html', 'Motor Starters')}, ${A('mccdrawer3d.html', 'MCC Drawer 3D Model')}, ${A('mmsim.html', 'Multimeter &amp; Insulation Tester Simulator')}.</p>` + NOTE
    ],
    ['rescue', '🚑', 'If somebody hangs on a live part', () =>
      OL(['<b>Do not touch the person.</b> The current goes through you too.', 'Shout for help. Someone calls the bridge.', '<b>Switch off</b>: the feeder breaker, the emergency stop, the whole panel. A blackout is better than a second victim.', 'You cannot switch off? Low voltage only: push the person away with something dry that does not conduct, standing on a dry mat. High voltage: stay away until it is isolated.', 'Not breathing: start heart massage at once and send for the defibrillator.', 'Cool burns with water when the power is off.', 'Every electric shock goes to a doctor or to radio medical advice, also when the person feels well.']) +
      H('Prepare it today') + L(['Does everybody in the engine room know which breaker feeds which group panel?', 'Is there a rescue hook or a dry stick at the switchboard?', 'Where is the defibrillator? How long does it take from the lowest platform?', 'Did the trainee ever hear step 1?']) +
      `<p>More: ${A('emergency.html', 'Emergency First Actions')}. For high voltage: ${A('hvsystems.html', 'High-Voltage Systems')}.</p>` + NOTE
    ],
    ['same', '🔁', 'What all three share', () =>
      TB(['Pattern', 'Dali', 'Queen Mary 2', 'STI Winnie'], [
        ['It worked for years', 'Wire touched well enough', 'No capacitor had burst yet', 'Nobody had touched the terminals yet'],
        ['Nobody saw a sign', 'Breaker opened “like by hand”', 'Display 000', 'No sign on the lower cover'],
        ['A check without content', '“Inspect switchboard”', '“Check the protections”', 'Toolbox talk without details'],
        ['A back-up that was not one', 'Pump without restart, breakers on Manual', 'One sensor, no second one', 'A breaker that does not isolate everything'],
        ['It was known somewhere', 'Two blackouts the day before', 'One capacitor a year', 'All other cabinets had covers']]) +
      H('Five habits that would have helped') + OL(['<b>Ask what a zero means.</b> And test from the sensor, not from the relay.', '<b>Write how, not only what.</b> “Check control terminals: label, collar, pull test, panel dead” is a job. “Inspect switchboard” is not.', '<b>After each fault: what did not come back by itself?</b>', '<b>Something changed? Stop.</b> New job, new talk.', '<b>Say it when something is missing:</b> a permit, a cover, a lock. Also to someone with 32 years at sea.']) + NOTE
    ],
    ['check', '📋', 'Checklists & safety meeting', () =>
      H('This week') + TB(['Look at', 'Done if'], [['Transformer, bus-tie and standby breakers', 'Mode at sea is written down and right'], ['Pumps used for another job', 'List made, chief engineer knows'], ['All displays of protection relays', 'Normal value noted, no strange 000'], ['Group starter panels', 'Covers, dividers, signs looked at from outside, drawing in the door']]) +
      H('This month') + TB(['Look at', 'Done if'], [['Emergency generator from real loss of voltage', 'Time noted, below 45 seconds'], ['Emergency generator damper and limit switch', 'Moves freely, switch signals at once'], ['Thermal picture of main switchboard with load', 'Saved with date and load'], ['Blackout list', 'Each pump: by itself, after how many seconds, or who']]) +
      H('Next docking or planned blackout') + TB(['Look at', 'Done if'], [['Wires of undervoltage, closing and trip circuits', 'Label, collar, pull test'], ['Protection tested through the current transformers', 'Current and time written down'], ['Missing covers and dividers', 'Fitted'], ['Reserve transformer', 'Used under load for some time']]) +
      H('Ten questions for the safety meeting') + OL(['Which breaker makes this panel completely dead?', 'What do you do when a screw falls into a live panel?', 'Which pumps do not restart after a blackout?', 'Where do you start them?', 'What does this display show when all is well?', 'When was this protection tested with current through the sensor?', 'You find somebody hanging on a cable. What is your first move?', 'Which switch must be on Automatic at sea?', 'Who may say stop?', 'What did we repair twice this year?']) +
      `<p>${A('metertricks.html', 'Multimeter &amp; Clamp-Meter Tricks')}, ${A('maintenance.html', 'Preventive Maintenance &amp; Spares')}, ${A('drydock.html', 'Electrical Work in Dry Dock')}.</p>` + NOTE
    ],
    ['refs', '🔗', 'References', () => sourceList(SRC) + '<p>The Marshall Islands report may be quoted with its source. The reports use “he” for some people. This page says “they”. The drawings are simplified and made from the texts and pictures of the reports.</p>' + NOTE]
  ];
  ETO.page({
    title: 'Real Accidents for the ETO (Guide)', icon: '📰', accent: '#b45309',
    subtitle: 'Three official accident reports read with the eyes of an ETO: the loose wire and the blackouts of the Dali, the capacitor explosion on Queen Mary 2, the fatal shock on STI Winnie. What failed, why, and what you check on your own ship.',
    refs: ['NTSB MIR-25-40', 'MAIB report 28/2011', 'MCA MGN 449', 'MCA MGN 132', 'RMI Administrator: STI Winnie (2019)'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
