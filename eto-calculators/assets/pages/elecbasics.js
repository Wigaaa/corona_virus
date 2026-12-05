(function () {
  const { esc } = ETO;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const X = (u, t) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}&nbsp;↗</a>`;
  const CALC = (f, t) => `<p>🧮 Calculator: ${A(f, t)}</p>`;
  const NOTE = '<p>Basic theory for learning. On board, the ship’s drawings, the maker’s data and the rules govern.</p>';
  const sine = (x0, x1, y, a, per, ph = 0) => { let d = ''; for (let x = x0; x <= x1; x += 3) { const v = y - a * Math.sin(2 * Math.PI * (x - x0) / per + ph * Math.PI / 180); d += (d ? 'L' : 'M') + x + ' ' + v.toFixed(1); } return d; };
  // vertical wire with a diode pointing up (anode below, cathode above), centred at yc
  const dUp = (x, y1, y2, yc, k, p) => { const D = ETO.D;
    return `<polyline class="w" data-p="${p}" points="${x},${y1} ${x},${yc - 9}"/><polyline class="w" data-p="${p}" points="${x},${yc + 9} ${x},${y2}"/>` +
      D.hs(k, `<path class="sym" data-p="${p}" d="M${x - 11} ${yc + 9}L${x + 11} ${yc + 9}L${x} ${yc - 9}Z"/><line class="w" data-p="${p}" style="stroke-width:3" x1="${x - 11}" y1="${yc - 9}" x2="${x + 11}" y2="${yc - 9}"/><rect class="hit" x="${x - 16}" y="${yc - 16}" width="32" height="32"/>`); };
  // horizontal diode pointing right, centred at xc
  const dRt = (xc, y) => `<path class="sym" d="M${xc - 9} ${y - 11}L${xc - 9} ${y + 11}L${xc + 9} ${y}Z"/><line class="w" style="stroke-width:3" x1="${xc + 9}" y1="${y - 11}" x2="${xc + 9}" y2="${y + 11}"/>`;

  // ---------- Figure 1: bridge rectifier (stepper) ----------
  const F1 = () => { const D = ETO.D;
    const xa = 250, xb = 370, yp = 60, yn = 240, ym = 150, xc = 470, xl = 560;
    const s = dUp(xa, ym, yp, 105, 'd1', 'd1') + dUp(xa, yn, ym, 195, 'd4', 'd4') + dUp(xb, ym, yp, 105, 'd2', 'd2') + dUp(xb, yn, ym, 195, 'd3', 'd3') +
      D.dot(xa, ym) + D.dot(xb, ym) + D.dot(xb, yp) + D.dot(xb, yn) +
      `<polyline class="w" data-p="sa" points="${xa},${ym} 290,${ym}"/><polyline class="w" data-p="sb" points="330,${ym} ${xb},${ym}"/>` +
      D.hs('ac', `<circle class="sym" cx="310" cy="${ym}" r="20"/><path class="tl" d="M300 ${ym}q5-7 10 0t10 0"/>`) + D.t(310, ym + 40, 'AC in', 'bs') +
      `<polyline class="w" data-p="pr" points="${xa},${yp} ${xl},${yp} ${xl},105"/><polyline class="w" data-p="nr" points="${xa},${yn} ${xl},${yn} ${xl},195"/>` +
      D.t(xl + 10, yp + 4, '+', 'lb', 'start') + D.t(xl + 10, yn + 4, '−', 'lb', 'start') +
      D.res(xl, 105, 195, 'ld', 'Load', 'pr') +
      `<g data-v="cap">${D.hs('c', D.dot(xc, yp) + D.dot(xc, yn) + `<polyline class="w" points="${xc},${yp} ${xc},144"/><polyline class="w" points="${xc},156 ${xc},${yn}"/><line class="w" style="stroke-width:3" x1="${xc - 18}" y1="144" x2="${xc + 18}" y2="144"/><line class="w" style="stroke-width:3" x1="${xc - 18}" y1="156" x2="${xc + 18}" y2="156"/><rect class="hit" x="${xc - 22}" y="134" width="44" height="32"/>`)}${D.t(xc + 22, 140, 'C', 'bs', 'start')}</g>` +
      D.t(xa - 20, 110, 'D1', 'bs', 'end') + D.t(xa - 20, 200, 'D4', 'bs', 'end') + D.t(xb + 18, 110, 'D2', 'bs', 'start') + D.t(xb + 18, 200, 'D3', 'bs', 'start') +
      `<line class="ax" x1="625" y1="190" x2="745" y2="190"/><line class="ax" x1="625" y1="110" x2="625" y2="190"/>` + D.t(685, 214, 'output', 'bs') +
      `<g data-v="w1"><path class="w c3" style="stroke-width:2.5" fill="none" d="${(() => { let d = ''; for (let x = 625; x <= 745; x += 3) { const v = Math.max(0, Math.sin(2 * Math.PI * (x - 625) / 60)); d += (d ? 'L' : 'M') + x + ' ' + (190 - 60 * v).toFixed(1); } return d; })()}"/></g>` +
      `<g data-v="w2"><path class="w c3" style="stroke-width:2.5" fill="none" d="${(() => { let d = ''; for (let x = 625; x <= 745; x += 3) { const v = Math.abs(Math.sin(2 * Math.PI * (x - 625) / 60)); d += (d ? 'L' : 'M') + x + ' ' + (190 - 60 * v).toFixed(1); } return d; })()}"/></g>` +
      `<g data-v="w3"><path class="w c3" style="stroke-width:2.5" fill="none" d="${(() => { let d = 'M625 190L632 136'; for (let x = 632; x <= 745; x += 3) { const ph = ((x - 632) % 30) / 30; d += 'L' + x + ' ' + (ph < 0.8 ? 130 + 10 * ph / 0.8 : 140 - 10 * (ph - 0.8) / 0.2).toFixed(1); } return d; })()}"/>${D.t(745, 122, 'ripple', 'bs', 'end')}</g>`;
    return ETO.fig({ id: 'ebr', title: 'Full-wave bridge rectifier', w: 760, h: 270, minw: 620, svg: s,
      steps: [
        { t: 'Positive half-cycle', d: 'The left AC terminal is positive. Current flows through D1 to the + rail, through the load, back along the − rail and through D3 to the other AC terminal. D2 and D4 are reverse-biased (blocking).', live: ['sa', 'd1', 'pr', 'nr', 'd3', 'sb'], show: ['w1'] },
        { t: 'Negative half-cycle', d: 'Now the right AC terminal is positive. Current flows through D2, the load in the SAME direction, and back through D4. Both halves of the AC wave now reach the load: full-wave DC, pulsing at twice the supply frequency.', live: ['sb', 'd2', 'pr', 'nr', 'd4', 'sa'], show: ['w2'] },
        { t: 'Smoothing capacitor', d: 'A capacitor across the output charges to near the peak voltage and feeds the load between peaks. The output is now DC with a small ripple – more load current, more ripple.', live: ['sa', 'sb', 'd1', 'd2', 'd3', 'd4', 'pr', 'nr'], show: ['cap', 'w3'] }],
      keys: {
        ac: ['AC supply', 'Often from a transformer secondary, e.g. 24 V AC.'],
        d1: ['D1', 'Conducts on the positive half-cycle.'], d2: ['D2', 'Conducts on the negative half-cycle.'], d3: ['D3', 'Return path on the positive half-cycle.'], d4: ['D4', 'Return path on the negative half-cycle.'],
        ld: ['Load', 'Sees current in one direction only.'],
        c: ['Smoothing capacitor', 'Holds charge after switch-off – discharge and prove dead before touching.'] } }); };

  // ---------- Figure 2: transistor switch (stepper) ----------
  const F2 = () => { const D = ETO.D;
    const xc = 420, yt = 40, y0 = 262, xd = 510;
    const s = `<line class="bus" x1="300" y1="${yt}" x2="560" y2="${yt}"/>` + D.t(300, yt - 10, '+24 V DC', 'lb', 'start') + `<line class="bus" x1="190" y1="${y0}" x2="560" y2="${y0}"/>` + D.t(560, y0 + 22, '0 V', 'lb', 'end') +
      `<polyline class="w" data-p="cr" points="${xc},${yt} ${xc},60"/><polyline class="w" data-p="ct" points="${xc},60 ${xc},80"/>` + D.dot(xc, yt) + D.dot(xc, 60) +
      D.hs('coil', `<rect class="sym" data-p="ck" x="${xc - 14}" y="80" width="28" height="60" rx="3"/>` + `<path class="w" d="M${xc - 14} 92l28 12M${xc - 14} 116l28 12"/>`) + D.t(xc - 22, 106, 'Relay coil', 'bs', 'end') + D.t(xc - 22, 122, 'K1', 'lb', 'end') +
      `<polyline class="w" data-p="cb" points="${xc},140 ${xc},160"/>` + D.dot(xc, 160) + `<polyline class="w" data-p="cx" points="${xc},160 ${xc},186"/>` +
      D.hs('fd', `<polyline class="w" data-p="fd" points="${xc},60 ${xd},60 ${xd},91"/><polyline class="w" data-p="fd" points="${xd},109 ${xd},160 ${xc},160"/><path class="sym" data-p="fd" d="M${xd - 11} 109L${xd + 11} 109L${xd} 91Z"/><line class="w" data-p="fd" style="stroke-width:3" x1="${xd - 11}" y1="91" x2="${xd + 11}" y2="91"/><rect class="hit" x="${xd - 16}" y="84" width="32" height="32"/>`) + D.t(xd + 16, 104, 'freewheel diode', 'bs', 'start') +
      D.hs('q', `<circle class="sym" cx="${xc - 4}" cy="210" r="28"/><line class="w" style="stroke-width:3" x1="${xc - 14}" y1="196" x2="${xc - 14}" y2="224"/><polyline class="w" data-p="cx" points="${xc - 14},203 ${xc},190 ${xc},186"/><polyline class="w" data-p="em" points="${xc - 14},217 ${xc},230 ${xc},${y0}"/><path d="M${xc - 1} 229l-9 0l4 -7z" fill="currentColor"/>`) + D.dot(xc, y0) + D.t(xc + 30, 214, 'NPN transistor', 'bs', 'start') +
      `<polyline class="w" data-p="bb" points="270,210 300,210"/><polyline class="w" data-p="bb" points="340,210 ${xc - 14},210"/>` + D.hs('rb', `<rect class="sym" data-p="bb" x="300" y="202" width="40" height="16" rx="3"/>`) + D.t(320, 196, 'R base', 'bs') +
      D.hs('plc', `<rect class="blk" x="150" y="180" width="120" height="60" rx="8"/>` + D.t(210, 206, 'PLC output', 'lb') + D.t(210, 224, '24 V DC', 'bs')) + `<polyline class="w" points="210,240 210,${y0}"/>` + D.dot(210, y0) +
      D.hs('kc', `<polyline class="w" points="675,60 675,96"/><polyline class="w" points="675,144 675,180"/>` + D.dot(675, 96) + D.dot(675, 144) +
        `<g data-v="ko"><line class="w" style="stroke-width:3" x1="675" y1="144" x2="659" y2="104"/></g><g data-v="kk"><line class="w c1" style="stroke-width:3" x1="675" y1="144" x2="675" y2="96"/></g><rect class="hit" x="651" y="90" width="48" height="60"/>`) +
      D.t(691, 124, 'K1 contact', 'bs', 'start') + D.t(675, 52, 'to pump starter', 'bs') + D.t(675, 196, 'from control supply', 'bs') +
      `<g data-v="s1">${D.t(600, 236, 'Output OFF', 'lb', 'start')}</g><g data-v="s2">${D.t(600, 236, 'Output ON', 'lb', 'start')}</g><g data-v="s3">${D.t(600, 236, 'Switch-off', 'lb', 'start')}</g>`;
    return ETO.fig({ id: 'ebt', title: 'A transistor switching a relay coil', w: 760, h: 290, minw: 620, svg: s,
      steps: [
        { t: 'Output off', d: 'The PLC output is at 0 V. No base current flows, so the transistor is off (open switch). The coil has no current and the K1 contact is open.', show: ['ko', 's1'] },
        { t: 'Output on', d: 'The PLC output goes to 24 V. A small base current through R base turns the transistor fully on, so it acts as a closed switch: coil current flows from +24 V through the coil and transistor to 0 V. K1 closes.', live: ['bb', 'cr', 'ct', 'ck', 'cb', 'cx', 'em'], show: ['kk', 's2'] },
        { t: 'Switch-off – freewheel diode', d: 'The output goes off and the transistor opens. The coil’s magnetic field tries to keep the current flowing (Lenz). The freewheel diode gives it a path, so the current dies away round the coil-diode loop instead of making a high-voltage spike that would destroy the transistor. K1 drops out a moment later.', live: ['ct', 'ck', 'cb', 'fd'], show: ['ko', 's3'] }],
      keys: {
        plc: ['PLC transistor output', 'Typically 24 V DC with a limited current rating per channel – check the module data. Here it drives a relay, which then switches the bigger load.'],
        rb: ['Base resistor', 'Limits the base current. A small base current controls a much larger collector current.'],
        q: ['Transistor', 'Used as a switch: fully off or fully on. In the on state only a small voltage is lost across it, so little heat is made.'],
        coil: ['Relay coil K1', 'An electromagnet. Its inductance is what causes the switch-off spike.'],
        fd: ['Freewheel diode', 'Connected reverse-biased across the coil (cathode to +). It does nothing while the coil is on and conducts only at switch-off. A slight delay in drop-out is the price.'],
        kc: ['K1 contact', 'The relay contact switches the real load – here a pump starter.'] } }); };

  // ---------- Figure 3: VFD block diagram ----------
  const F3 = () => { const D = ETO.D;
    const yb = 100, by = 170;
    const six = (() => { let d = ''; for (let x = 180; x <= 300; x += 2) { const t = (x - 180) / 120 * 4 * Math.PI; const v = Math.max(Math.abs(Math.sin(t)), Math.abs(Math.sin(t - 2 * Math.PI / 3)), Math.abs(Math.sin(t + 2 * Math.PI / 3))); d += (d ? 'L' : 'M') + x + ' ' + (by + 40 - 46 * v).toFixed(1); } return d; })();
    let pwm = ''; for (let i = 0; i < 24; i++) { const x = 500 + i * 5, w = 4.6 * (0.5 + 0.45 * Math.sin(2 * Math.PI * (i + 0.5) / 24)); pwm += `M${x} ${by + 20}v-22h${w.toFixed(1)}v22`; }
    const s = D.hs('sup', `<rect class="blk" x="20" y="${yb - 32}" width="120" height="64" rx="9"/>` + D.t(80, yb - 4, 'Supply', 'lb') + D.t(80, yb + 14, '440 V 60 Hz', 'bs') +
        `<path class="w c3" fill="none" d="${sine(20, 140, by + 10, 22, 60)}"/><path class="w c2" fill="none" d="${sine(20, 140, by + 10, 22, 60, -120)}"/><path class="w" fill="none" style="stroke:#7c3aed" d="${sine(20, 140, by + 10, 22, 60, -240)}"/>`) +
      D.arrow(140, yb, 176, yb) +
      D.hs('rec', `<rect class="blk" x="180" y="${yb - 32}" width="120" height="64" rx="9"/>` + D.t(240, yb - 4, 'Rectifier', 'lb') + D.t(240, yb + 14, '6 diodes', 'bs') + `<path class="w c3" fill="none" d="${six}"/>`) +
      D.arrow(300, yb, 336, yb) +
      D.hs('dcl', `<rect class="blk" x="340" y="${yb - 32}" width="120" height="64" rx="9"/>` + D.t(400, yb - 4, 'DC link', 'lb') + D.t(400, yb + 14, 'capacitors', 'bs') + `<line class="w c3" x1="340" y1="${by - 4}" x2="460" y2="${by - 4}" style="stroke-width:2.5"/>`) + D.t(400, by + 22, '≈ 594 V DC', 'bs') +
      D.arrow(460, yb, 496, yb) +
      D.hs('inv', `<rect class="blk" x="500" y="${yb - 32}" width="120" height="64" rx="9"/>` + D.t(560, yb - 4, 'Inverter', 'lb') + D.t(560, yb + 14, '6 IGBTs, PWM', 'bs') + `<path class="w c2" fill="none" d="${pwm}"/><path class="w c3" fill="none" style="stroke-width:2" d="${sine(500, 620, by + 9, 14, 120)}"/>`) +
      D.arrow(620, yb, 662, yb) +
      D.mot(690, yb, 'Motor', 'mot') + D.t(690, by + 22, '0–60 Hz', 'bs') +
      D.t(80, by + 50, 'fixed V and f', 'bs') + D.t(240, by + 50, 'pulsing DC', 'bs') + D.t(400, by + 50, 'smooth DC', 'bs') + D.t(560, by + 50, 'pulses → sine current', 'bs') + D.t(690, by + 50, 'variable V and f', 'bs');
    return ETO.fig({ id: 'ebv', title: 'Inside a variable-frequency drive', w: 760, h: 250, minw: 640, svg: s,
      keys: {
        sup: ['Supply', 'Fixed voltage and frequency from the switchboard.'],
        rec: ['Rectifier', 'Six diodes (a three-phase bridge) turn the AC into DC with a six-pulse ripple. Some drives use thyristors or an active IGBT front end instead.'],
        dcl: ['DC link', 'Capacitors smooth the DC. Loaded, the DC is about 1.35 × the line voltage (440 V → ≈ 594 V); at no load it rises toward the peak, 1.414 × 440 ≈ 622 V. The capacitors stay charged after switch-off – wait the time on the drive label and measure before work.'],
        inv: ['Inverter', 'IGBTs switch the DC on and off thousands of times a second (PWM). Varying the pulse widths makes the motor current follow a sine wave at the wanted frequency and voltage.'],
        mot: ['Motor', 'Speed follows the output frequency (ns = 120 f ÷ poles). See the VFDs & Drives guide.'] } }); };

  // ---------- Figure 4: diode meter test ----------
  const F4 = () => { const D = ETO.D;
    const pan = (x0, rd, fwd, t1, t2, k, c = '') => {
      const dx = x0 + 110, y = 170, ax = x0 + 40, kx = x0 + 180;
      const plus = fwd ? ax : kx, com = fwd ? kx : ax;
      return D.hs(k, `<rect class="blk ${c}" x="${x0 + 40}" y="40" width="140" height="56" rx="8"/>` + D.t(x0 + 110, 78, rd, 'lb') +
        `<line class="w" x1="${ax}" y1="${y}" x2="${dx - 9}" y2="${y}"/><line class="w" x1="${dx + 9}" y1="${y}" x2="${kx}" y2="${y}"/>` + dRt(dx, y) +
        `<polyline class="w c2" points="${x0 + 80},96 ${x0 + 80},120 ${plus},120 ${plus},${y - 4}"/><polyline class="w" points="${x0 + 140},96 ${x0 + 140},134 ${com},134 ${com},${y - 4}"/>` + D.dot(plus, y) + D.dot(com, y) +
        D.t(plus, y + 24, '+', 'lb') + D.t(com, y + 24, 'COM', 'bs') + `<rect class="hit" x="${x0 + 30}" y="34" width="160" height="170"/>`) +
        D.t(x0 + 110, 228, t1, 'lb') + D.t(x0 + 110, 248, t2, 'bs'); };
    const s = pan(0, '0.55 V', true, 'Good – forward', '+ on anode: 0.5–0.8 V', 'fw') + pan(250, 'OL', false, 'Good – reverse', '+ on cathode: OL (blocks)', 'rv') + pan(510, '0.4 V ↔ 0.4 V', true, 'Faulty', 'same both ways, or OL both ways', 'bad', 'red');
    return ETO.fig({ id: 'ebd', title: 'Testing a diode with a multimeter (diode-test range)', w: 760, h: 270, minw: 640, svg: s,
      keys: {
        fw: ['Forward test', 'Meter + (red lead) on the anode, COM on the cathode (the bar end). The meter shows the forward voltage drop: about 0.5–0.8 V for a silicon diode.'],
        rv: ['Reverse test', 'Swap the leads. A good diode blocks: the meter shows OL.'],
        bad: ['Faulty diode', 'Shorted: about the same low reading in both directions (Fluke gives ≈ 0.4 V). Open: OL in both directions. Test with power off, capacitors discharged, and the diode out of circuit if readings look odd – parallel parts give false readings.'] } }); };

  const S = [
    ['overview', '🧭', 'Overview', () =>
      `<p>Electrical fundamentals, part 6. Chargers, drives, UPS, PLC outputs and sensors are all electronics. Before: ${A('magbasics.html', 'Magnetism & Machines')}.</p>` +
      L(['Diodes and rectifiers – AC to DC.', 'Transistors as switches – PLC outputs, relay drivers, the freewheel diode.', 'Power electronics – thyristors, VFDs, UPS.', 'Electronics on board – signals, ESD and meter tests.']) + NOTE
    ],
    ['diodes', '➡️', 'Diodes & rectifiers', () =>
      F1() +
      L([
        '<b>Diode</b> – passes current one way (anode → cathode) and blocks the other. A silicon diode drops about 0.5–0.8 V when conducting.',
        '<b>LED</b> – a diode that gives light; it needs a series resistor (or a driver) to limit current. <b>Zener</b> – conducts in reverse at a set voltage; used as a reference or clamp.',
        '<b>Half-wave</b> – one diode, uses only one half-cycle. <b>Full-wave bridge</b> – four diodes, uses both; single-phase ripple is at twice the supply frequency (120 Hz on 60 Hz). A three-phase six-diode bridge ripples at six times (360 Hz).',
        '<b>Smoothing</b> – a capacitor charges toward the peak. Example: 24 V AC → peak 24 × 1.414 ≈ 33.9 V, minus two diode drops (≈ 1.4 V) ≈ 32.5 V DC at light load, falling as load rises.',
        '<b>On board</b> – battery chargers, DC power supplies, the rotating diodes of brushless generator exciters (' + A('dieselgen.html', 'Diesel Generators') + '), and drive input stages.']) +
      CALC('battery.html', 'Battery & UPS') + NOTE
    ],
    ['trans', '🔀', 'Transistors & switching', () =>
      F2() +
      L([
        '<b>Transistor</b> – a small control signal switches a much larger current, with no moving parts, no arcing and no wear.',
        '<b>Bipolar (NPN/PNP)</b> – controlled by base current. <b>MOSFET</b> – controlled by gate voltage, almost no gate current. <b>IGBT</b> – MOSFET-type gate with a bipolar power path; the switch in most drives and UPS inverters.',
        '<b>As a switch</b> it should be fully off or fully on. Half-on, it drops a large voltage while carrying current and overheats (heat = voltage drop × current).',
        '<b>PLC transistor outputs</b> – usually 24 V DC with a current limit per channel; they drive relays, lamps and solenoid valves. Check sourcing/sinking type before wiring. See ' + A('iasplc.html', 'IAS, PLC & Alarms') + '.',
        '<b>Freewheel diode</b> – every DC coil switched by a transistor needs one (or a suppressor) to absorb the switch-off spike.']) +
      CALC('signals.html', 'Signals & Loops') + NOTE
    ],
    ['power', '⚙️', 'Power electronics', () =>
      F3() +
      L([
        '<b>Thyristor (SCR)</b> – a diode that waits for a gate pulse. Once on it stays on until the current falls to zero. Used in soft starters, controlled rectifiers and excitation systems: firing later in each half-cycle passes less power. See ' + A('starters.html', 'Motor Starters') + '.',
        '<b>VFD</b> – rectifier → DC link → IGBT inverter. DC link ≈ 1.35 × line voltage loaded (440 V → ≈ 594 V) and up to ≈ 1.414 × at no load (≈ 622 V). See ' + A('vfd.html', 'VFDs & Drives') + '.',
        '<b>UPS</b> – rectifier/charger → battery on the DC side → inverter; if the input fails the battery keeps the inverter running. See ' + A('upsguide.html', 'Battery & UPS Systems') + '.',
        '<b>Heat and cooling</b> – every semiconductor loses a little voltage while it conducts and a little energy each time it switches. Keep filters clean and fans running; an overheated drive trips or derates.',
        '<b>Harmonics</b> – rectifiers draw current in pulses, which distorts the supply. See ' + A('harmonics.html', 'Harmonics & THD') + '.',
        '<b>Stored energy</b> – DC link and filter capacitors stay charged after isolation. Wait the time on the label and measure the DC bus before touching. See ' + A('safety.html', 'Electrical Safety') + '.']) +
      CALC('vfd.html', 'VFDs & Drives') + NOTE
    ],
    ['onboard', '🚢', 'Electronics on board', () =>
      F4() +
      L([
        '<b>4–20 mA signals</b> – the standard sensor loop. 4 mA = 0 % of range, 20 mA = 100 %. The “live zero” means 0 mA shows a broken loop rather than a zero reading. Example: 12 mA on a 0–10 bar transmitter → (12 − 4) ÷ 16 × 10 = 5 bar. See ' + A('signals.html', 'Signals & Loops') + ' and ' + A('calibration.html', 'Calibration & Loop Check') + '.',
        '<b>PLC I/O</b> – digital inputs and outputs at 24 V DC, analogue inputs 4–20 mA or 0–10 V. Most faults are in the field wiring, terminals and sensors, not the card.',
        '<b>ESD</b> – static from your body can damage electronic cards without any visible sign. Use a wrist strap, hold cards by the edges and store them in anti-static bags.',
        '<b>Testing</b> – use the diode-test range for diodes, bridge rectifiers and the freewheel diodes inside IGBT modules: power off, capacitors discharged. A bad reading in circuit should be confirmed out of circuit. See ' + A('instruments.html', 'Test Instruments') + ' and ' + A('metertricks.html', 'Meter tricks') + '.']) +
      CALC('signals.html', 'Signals & Loops') + NOTE
    ],
    ['eto', '🎓', 'What to remember', () =>
      L([
        'Diode: one way only, ≈ 0.5–0.8 V drop; bridge = full-wave; capacitor smooths to near peak.',
        'Transistor as a switch: fully on or fully off; freewheel diode on every DC coil.',
        'VFD = rectifier → DC link (≈ 1.35 × V line) → IGBT inverter (PWM).',
        'Capacitors stay charged – wait, measure, then touch.',
        '4–20 mA: live zero; 12 mA = 50 %.',
        `Next: ${A('earthbasics.html', 'Earthing & System Types')}. Before: ${A('magbasics.html', 'Magnetism & Machines')}.`]) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>Reference pages for the values and methods used here. Links open in a new tab; pages can move or change.</p>' +
      `<ol class="srcs">${SRC.map(([t, u]) => `<li>${X(u, t)}</li>`).join('')}</ol>`
    ]
  ];
  const SRC = [
    ['Fluke – How to test diodes with a digital multimeter', 'https://www.fluke.com/en-us/learn/blog/digital-multimeters/how-to-test-diodes'],
    ['Fluke – What is a diode?', 'https://www.fluke.com/en-us/learn/best-practices/measurement-basics/electricity/what-is-a-diode'],
    ['Siemens – MICROMASTER 4 application: supply with rectifier (DC ≈ 1.35 × line)', 'https://cache.industry.siemens.com/dl/files/836/22099836/att_4607/v1/mm4app_009_supply_with_rectifier_en.pdf'],
    ['Schneider Electric FAQ – DC bus voltage of a drive (≈ 1.414 × RMS)', 'https://www.se.com/ph/en/faqs/FA228264'],
    ['AutomationDirect – DC bus overvoltage white paper', 'https://library.automationdirect.com/wp-content/uploads/2024/12/DCBusOvervoltage-white-paper.pdf'],
    ['Wikipedia – Rectifier', 'https://en.wikipedia.org/wiki/Rectifier'],
    ['Wikipedia – Flyback diode', 'https://en.wikipedia.org/wiki/Flyback_diode'],
    ['Wikipedia – Variable-frequency drive', 'https://en.wikipedia.org/wiki/Variable-frequency_drive'],
    ['Wikipedia – Current loop (4–20 mA)', 'https://en.wikipedia.org/wiki/Current_loop']
  ];
  ETO.page({
    title: 'Electronics Basics (Guide)', icon: '🔌', accent: '#4f46e5',
    subtitle: 'Electrical fundamentals, part 6: diodes, LEDs and Zeners, bridge rectifiers and smoothing, transistors as switches and the freewheel diode, thyristors, the VFD and UPS chain, 4–20 mA signals, ESD and testing with a meter.',
    refs: ['IEC 60050'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
