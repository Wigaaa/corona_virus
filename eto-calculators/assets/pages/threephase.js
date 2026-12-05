(function () {
  const { esc } = ETO;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const X = (u, t) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}&nbsp;↗</a>`;
  const CALC = (f, t) => `<p>🧮 Calculator: ${A(f, t)}</p>`;
  const NOTE = '<p>Basic theory for learning. On board, the ship’s drawings, the maker’s data and the rules govern.</p>';
  const sine = (x0, x1, y, a, per, ph = 0) => { let d = ''; for (let x = x0; x <= x1; x += 4) { const v = y - a * Math.sin(2 * Math.PI * (x - x0) / per + ph * Math.PI / 180); d += (d ? 'L' : 'M') + x + ' ' + v.toFixed(1); } return d; };
  const panel = (x, y, w, h, lab, k) => ETO.D.hs(k, `<rect class="blk" x="${x}" y="${y}" width="${w}" height="${h}" rx="9"/>` + ETO.D.t(x + 20, y + 30, lab, 'lb', 'start'));
  const head = (x1, y1, x2, y2, c, st = '') => { const g = Math.atan2(y2 - y1, x2 - x1), Ln = 14, W = 7; const bx = x2 - Ln * Math.cos(g), by = y2 - Ln * Math.sin(g); return `<path class="${c}" ${st} fill="currentColor" stroke="none" d="M${x2.toFixed(1)} ${y2.toFixed(1)}L${(bx + W * Math.sin(g)).toFixed(1)} ${(by - W * Math.cos(g)).toFixed(1)}L${(bx - W * Math.sin(g)).toFixed(1)} ${(by + W * Math.cos(g)).toFixed(1)}Z"/>`; };
  // arrow line that stops short of the tip, plus a filled head
  const vec = (x1, y1, x2, y2, c, sw = 4, st = '') => { const g = Math.atan2(y2 - y1, x2 - x1); return `<line class="w ${c}" style="stroke-width:${sw}" ${st} x1="${x1}" y1="${y1}" x2="${(x2 - 12 * Math.cos(g)).toFixed(1)}" y2="${(y2 - 12 * Math.sin(g)).toFixed(1)}"/>` + head(x1, y1, x2, y2, c, st); };
  const PURP = 'style="stroke:#7c3aed;color:#7c3aed"';
  const coil = (cx, cy, ang) => `<rect class="sym" x="${cx - 7}" y="${cy - 17}" width="14" height="34" rx="3" transform="rotate(${ang} ${cx} ${cy})"/>`;

  // ---------- Figure 1: three waves 120° apart ----------
  const F1 = () => { const D = ETO.D;
    const x0 = 70, per = 540, y = 130, a = 85, xi = x0 + per * 30 / 360;
    const s = `<line class="ax" x1="${x0}" y1="${y}" x2="${x0 + per + 30}" y2="${y}"/><line class="ax" x1="${x0}" y1="30" x2="${x0}" y2="228"/>` + D.t(x0 + per + 34, y + 4, 't', 'bs', 'start') +
      D.hs('l1', `<path class="w c3" style="stroke-width:3" d="${sine(x0, x0 + per, y, a, per)}"/>`) +
      D.hs('l2', `<path class="w c2" style="stroke-width:3" d="${sine(x0, x0 + per, y, a, per, -120)}"/>`) +
      D.hs('l3', `<path class="w" style="stroke-width:3;stroke:#7c3aed" d="${sine(x0, x0 + per, y, a, per, -240)}"/>`) +
      D.hs('deg', `<rect class="hit" x="${x0 + 135}" y="14" width="180" height="26"/>` + D.pa(`${x0 + 250},34 ${x0 + 139},34`) + D.pa(`${x0 + 200},34 ${x0 + 311},34`)) + D.t(x0 + 225, 26, '120°', 'bs') +
      D.hs('ins', `<line x1="${xi}" y1="36" x2="${xi}" y2="228" stroke="var(--mut)"/><rect class="hit" x="${xi - 10}" y="36" width="20" height="200"/>` + D.dot(xi, y - a * 0.5) + D.dot(xi, y + a)) +
      D.t(xi + 10, 246, 'this instant: L1 +0.5, L2 −1, L3 +0.5 → sum = 0', 'bs', 'start') +
      `<line x1="430" y1="272" x2="456" y2="272" class="w c3" style="stroke-width:3"/>` + D.t(462, 276, 'L1', 'bs', 'start') +
      `<line x1="510" y1="272" x2="536" y2="272" class="w c2" style="stroke-width:3"/>` + D.t(542, 276, 'L2', 'bs', 'start') +
      `<line x1="590" y1="272" x2="616" y2="272" class="w" style="stroke-width:3;stroke:#7c3aed"/>` + D.t(622, 276, 'L3', 'bs', 'start');
    return ETO.fig({ id: 'tpw', title: 'Three phases, 120° apart', w: 760, h: 290, minw: 560, svg: s,
      keys: {
        l1: ['Phase L1', 'The reference phase. Each phase is a sine wave of the same voltage and frequency.'],
        l2: ['Phase L2', 'Reaches each point of the cycle 120° (one third of a cycle) after L1 – 5.6 ms later at 60 Hz.'],
        l3: ['Phase L3', 'A further 120° after L2 (240° after L1). The order L1 → L2 → L3 is the phase sequence.'],
        deg: ['120° spacing', 'The generator has three windings set 120° apart around the stator, so the three voltages are 120° apart in time.'],
        ins: ['Sum = 0', 'At every instant the three values add to zero when the phases are balanced. At this instant L1 and L3 are each +0.5 of peak and L2 is −1. That is why a balanced load needs no return conductor.'] } }); };

  // ---------- Figure 2: star vs delta ----------
  const F2 = () => { const D = ETO.D;
    const sx = 190, sy = 140, r = 85, c30 = 73.6, s30 = 42.5;
    const st = `<line class="w" x1="${sx}" y1="${sy}" x2="${sx}" y2="${sy - r}"/><line class="w" x1="${sx}" y1="${sy}" x2="${sx + c30}" y2="${sy + s30}"/><line class="w" x1="${sx}" y1="${sy}" x2="${sx - c30}" y2="${sy + s30}"/>` +
      coil(sx, sy - r / 2, 0) + coil(sx + c30 / 2, sy + s30 / 2, -60) + coil(sx - c30 / 2, sy + s30 / 2, 60) +
      D.dot(sx, sy - r) + D.dot(sx + c30, sy + s30) + D.dot(sx - c30, sy + s30) + `<rect class="hit" x="${sx - 90}" y="${sy - 95}" width="180" height="150"/>`;
    const dx = 570, t = 55, b = 183, hw = 74;
    const dl = `<path class="w" d="M${dx} ${t}L${dx + hw} ${b}L${dx - hw} ${b}Z"/>` +
      coil(dx + hw / 2, (t + b) / 2, -30) + coil(dx - hw / 2, (t + b) / 2, 30) + coil(dx, b, 90) +
      D.dot(dx, t) + D.dot(dx + hw, b) + D.dot(dx - hw, b) + `<rect class="hit" x="${dx - 90}" y="${t - 10}" width="180" height="150"/>`;
    const s = D.hs('st', st) + D.hs('n', `<circle class="hit" cx="${sx}" cy="${sy}" r="14"/>` + D.dot(sx, sy)) + D.t(sx - 12, sy + 5, 'N', 'lb', 'end') +
      D.t(sx, sy - r - 10, 'L1', 'lb') + D.t(sx + c30 + 10, sy + s30 + 16, 'L2', 'lb', 'start') + D.t(sx - c30 - 10, sy + s30 + 16, 'L3', 'lb', 'end') +
      D.t(sx, 238, 'Star (Y)', 'lb') + D.t(sx, 260, 'V line = √3 × V phase', 'bs') + D.t(sx, 278, 'I line = I phase', 'bs') + D.t(sx, 296, '440 V line → 254 V per winding', 'bs') +
      D.hs('dl', dl) + D.t(dx, t - 10, 'L1', 'lb') + D.t(dx + hw + 10, b + 16, 'L2', 'lb', 'start') + D.t(dx - hw - 10, b + 16, 'L3', 'lb', 'end') +
      D.t(dx, 238, 'Delta (Δ)', 'lb') + D.t(dx, 260, 'V line = V phase', 'bs') + D.t(dx, 278, 'I line = √3 × I phase', 'bs') + D.t(dx, 296, '440 V line → 440 V per winding', 'bs') +
      `<line x1="380" y1="40" x2="380" y2="290" stroke="var(--line)" stroke-dasharray="4 5"/>`;
    return ETO.fig({ id: 'tps', title: 'Star and delta connections', w: 760, h: 310, minw: 560, svg: s,
      keys: {
        st: ['Star (Y)', 'One end of each winding joins at the star point. Each winding sees the phase voltage = line voltage ÷ √3; the line current flows straight through the winding.'],
        n: ['Star point / neutral N', 'Can be brought out as a neutral (4-wire system) or left unconnected (3-wire). Whether it is earthed is covered in the earthing & system types guide.'],
        dl: ['Delta (Δ)', 'The windings form a closed triangle. Each winding sees the full line voltage; each line current is the phasor difference of two winding currents = √3 × winding current.'] } }); };

  // ---------- Figure 3: phase sequence (stepper) ----------
  const F3 = () => { const D = ETO.D;
    const ys = [70, 130, 190], nm = ['L1', 'L2', 'L3'];
    const sup = ys.map((y, i) => D.bus(60, 300, y) + D.t(50, y + 5, nm[i], 'lb', 'end') + D.dot(300, y)).join('');
    const ok = ys.map(y => `<line class="w" x1="300" y1="${y}" x2="440" y2="${y}"/>`).join('');
    const sw = `<line class="w" x1="300" y1="70" x2="440" y2="70"/><polyline class="w" points="300,130 350,130 390,190 440,190"/><polyline class="w" points="300,190 350,190 390,130 440,130"/>`;
    const mcx = 560, mcy = 130, R = 70;
    const arc = (rev) => { const p1 = [mcx - R * 0.707, mcy - R * 0.707], p2 = [mcx + R * 0.707, mcy - R * 0.707]; const [a, b] = rev ? [p2, p1] : [p1, p2];
      return `<path class="w ${rev ? 'c2' : 'c3'}" style="stroke-width:3" d="M${a[0].toFixed(1)} ${a[1].toFixed(1)}A${R} ${R} 0 0 ${rev ? 0 : 1} ${(b[0] + (rev ? 9 : -9)).toFixed(1)} ${(b[1] + 9).toFixed(1)}"/>` + head(b[0] + (rev ? 12 : -12), b[1] - 4, b[0], b[1] + 6, rev ? 'c2' : 'c3'); };
    const mot = `<rect class="blk" x="440" y="50" width="40" height="160" rx="6"/>` + D.t(460, 75, 'U', 'bs') + D.t(460, 135, 'V', 'bs') + D.t(460, 195, 'W', 'bs') +
      `<line class="w" x1="480" y1="130" x2="510" y2="130"/>` + `<circle class="sym" cx="${mcx}" cy="${mcy}" r="50"/>` + D.t(mcx, mcy + 7, 'M', 'sy') + D.t(mcx, mcy + 24, '3~', 'bs');
    const met = `<rect class="blk" x="440" y="50" width="280" height="160" rx="9"/>` + D.t(460, 80, 'Phase-sequence meter', 'lb', 'start') + D.t(460, 108, 'Probes on L1, L2, L3', 'bs', 'start') + D.t(460, 134, 'Lamp / arrow: L1 → L2 → L3', 'bs', 'start') + D.t(460, 160, 'Correct = clockwise', 'bs', 'start') + D.t(460, 186, 'Reversed = swap two phases', 'bs', 'start');
    const s = D.hs('sup', sup + `<rect class="hit" x="60" y="60" width="240" height="140"/>`) + D.t(180, 40, 'Supply', 'lb') +
      `<g data-v="ok">${ok}</g><g data-v="sw">${D.hs('swk', sw + '<rect class="hit" x="340" y="120" width="60" height="80"/>')}</g>` +
      `<g data-v="mot">${D.hs('m', mot)}</g><g data-v="met">${D.hs('pm', met)}</g>` +
      `<g data-v="fw">${arc(false)}${D.t(mcx, 40, 'runs forward', 'lb')}</g><g data-v="rv">${arc(true)}${D.t(mcx, 40, 'runs in REVERSE', 'lb')}</g>` +
      `<g data-v="ok1">${D.t(60, 250, 'L1→U, L2→V, L3→W', 'bs', 'start')}</g><g data-v="sw1">${D.t(60, 250, 'L1→U, L2→W, L3→V (two phases swapped)', 'bs', 'start')}</g><g data-v="ok3">${D.t(60, 250, 'Check the sequence before connecting a motor or closing a shore / generator breaker', 'bs', 'start')}</g>`;
    return ETO.fig({ id: 'tpq', title: 'Phase sequence – why it matters', w: 760, h: 270, minw: 600, svg: s,
      steps: [
        { t: 'Correct sequence', d: 'L1, L2 and L3 reach the motor terminals U, V and W in order. The rotating field turns the motor in its designed direction.', show: ['ok', 'mot', 'fw', 'ok1'] },
        { t: 'Two phases swapped', d: 'Swapping any two of the three phases reverses the sequence, so the rotating field and the motor reverse. A pump, fan or compressor running backwards can do damage or move nothing.', show: ['sw', 'mot', 'rv', 'sw1'] },
        { t: 'Check with a meter', d: 'After work on supply cables, generator terminals or a shore connection, check the sequence with a phase-sequence (rotation) meter before running motors.', show: ['ok', 'met', 'ok3'] }],
      keys: {
        sup: ['Supply L1-L2-L3', 'The switchboard busbars, here in the correct sequence.'],
        swk: ['Swapped cores', 'Two cores crossed at a terminal box – the commonest cause of a motor running backwards after cable work.'],
        m: ['Three-phase motor', 'Terminal box U, V, W feeding the stator windings. Its direction follows the phase sequence.'],
        pm: ['Phase-sequence meter', 'Shows whether the sequence is L1 → L2 → L3. See the test instruments guide.'] } }); };

  // ---------- Figure 4: phasor triangle ----------
  const F4 = () => { const D = ETO.D;
    const cx = 200, cy = 170, r = 90, c30 = 77.9, s30 = 45;
    const v1 = [cx, cy - r], v2 = [cx + c30, cy + s30], v3 = [cx - c30, cy + s30], m2 = [v1[0] - c30, v1[1] - s30];
    const s = D.hs('ph', vec(cx, cy, ...v1, 'c3') + vec(cx, cy, ...v2, 'c3') + vec(cx, cy, ...v3, 'c3') + D.dot(cx, cy)) +
      D.t(v1[0] + 10, v1[1] + 4, 'V1', 'lb', 'start') + D.t(v2[0] + 8, v2[1] + 12, 'V2', 'lb', 'start') + D.t(v3[0] - 8, v3[1] + 12, 'V3', 'lb', 'end') +
      D.hs('mv', `<line x1="${v1[0]}" y1="${v1[1]}" x2="${(m2[0] + 10).toFixed(1)}" y2="${(m2[1] + 6).toFixed(1)}" stroke="var(--mut)" stroke-width="2"/>` + head(v1[0], v1[1], m2[0], m2[1], '', 'style="color:var(--mut)"') + `<path class="hit" d="M${v1[0]} ${v1[1] - 8}L${m2[0]} ${m2[1] - 8}L${m2[0]} ${m2[1] + 8}L${v1[0]} ${v1[1] + 8}Z"/>`) +
      D.t(cx - 30, v1[1] - 30, '−V2', 'bs', 'start') +
      D.hs('vl', vec(cx, cy, ...m2, 'c2') + `<path class="hit" d="M${cx - 8} ${cy}L${m2[0] - 8} ${m2[1]}L${m2[0] + 8} ${m2[1]}L${cx + 8} ${cy}Z"/>`) + D.t(m2[0] - 8, m2[1] + 6, 'V12', 'lb', 'end') +
      D.hs('ang', `<path class="w" d="M${cx} ${cy - 45}A45 45 0 0 0 ${(cx - 22.5).toFixed(1)} ${(cy - 39).toFixed(1)}"/><circle class="hit" cx="${cx - 12}" cy="${cy - 50}" r="14"/>`) + D.t(cx - 8, cy - 54, '30°', 'bs', 'end') +
      panel(410, 40, 330, 210, 'Reading the phasors', 'how') +
      D.t(430, 104, 'Blue: phase voltages, 254 V each', 'bs', 'start') + D.t(430, 130, 'Amber: line voltage V12 = V1 − V2', 'bs', 'start') + D.t(430, 156, 'Length = √3 × 254 ≈ 440 V', 'bs', 'start') + D.t(430, 182, 'V12 leads V1 by 30°', 'bs', 'start') + D.t(430, 208, 'V1 + V2 + V3 = 0 (balanced)', 'bs', 'start');
    return ETO.fig({ id: 'tpf', title: 'Where √3 comes from – phase and line phasors', w: 760, h: 270, minw: 600, svg: s,
      keys: {
        ph: ['Phase phasors V1, V2, V3', 'Three equal arrows 120° apart – the voltage across each star winding (254 V on a 440 V system).'],
        mv: ['−V2', 'V2 reversed and placed on the tip of V1, so that V1 + (−V2) = V1 − V2.'],
        vl: ['Line voltage V12', 'The voltage between lines L1 and L2 is the difference V1 − V2. Geometry of the 30°-60°-90° triangle gives its length as 2 × cos 30° × 254 = √3 × 254 ≈ 440 V.'],
        ang: ['30° shift', 'In a star system each line voltage leads its phase voltage by 30°. This is why star-delta transformers shift the phase by 30°.'],
        how: ['Reading the phasors', 'The same √3 appears in the delta current: each line current is the difference of two winding currents.'] } }); };

  const S = [
    ['overview', '🧭', 'Overview', () =>
      `<p>Electrical fundamentals, part 3. Almost all ship’s power is generated and distributed as three-phase AC. Before: ${A('acbasics.html', 'AC Fundamentals')}.</p>` +
      L(['Why three phases, and what phase sequence means.', 'Star and delta: line and phase values and the √3 factor.', 'Three-phase power: P = √3 × V × I × cos φ, balanced and unbalanced loads.', 'Three-phase on board: voltages, sequence checks, paralleling and single-phasing.']) + NOTE
    ],
    ['why', '〰️', 'Why three-phase', () =>
      F1() +
      L([
        '<b>Three windings, 120° apart</b> – the generator produces three voltages of equal size and frequency, one third of a cycle apart.',
        '<b>Sum = 0</b> – with a balanced load the three currents add to zero at every instant, so three wires carry the power and no return conductor is needed.',
        '<b>Constant power</b> – with a balanced load the total instantaneous power of the three phases is constant, not pulsing as in single-phase. Motors get smooth torque.',
        '<b>Rotating field</b> – three-phase currents in three stator windings make a magnetic field that rotates by itself, so induction motors start without help.',
        '<b>Phase sequence</b> – the order L1 → L2 → L3. Swapping any two phases reverses the rotating field and the motor.']) +
      CALC('generator.html', 'Generators') + NOTE
    ],
    ['stardelta', '⭐', 'Star & delta', () =>
      F2() +
      L([
        '<b>Star (Y)</b>: V line = √3 × V phase; I line = I phase. 440 V ÷ √3 ≈ 254 V; 690 V ÷ √3 ≈ 398 V; 400 V ÷ √3 ≈ 231 V.',
        '<b>Delta (Δ)</b>: V line = V phase; I line = √3 × I phase. Example: 20 A in each winding → 20 × 1.732 ≈ 34.6 A in each line.',
        '<b>Star-delta starting</b>: the motor starts in star, so each winding gets 1/√3 of the voltage. Worked through, the line current drops to (1/√3) ÷ √3 = 1/3 of the direct-on-line value, and the torque drops with it – see ' + A('starters.html', 'Motor Starters') + '.',
        '<b>Transformers</b> are built star or delta on each side; a Dy transformer shifts the phase by 30° – see ' + A('trafoguide.html', 'Transformers') + '.']) +
      F4() + CALC('circuits.html', 'Circuit Theory Formulas') + NOTE
    ],
    ['power', '⚡', '3-phase power', () =>
      L([
        '<b>P = √3 × V<sub>L</sub> × I<sub>L</sub> × cos φ</b> (watts), using line values – true for star and delta.',
        '<b>S = √3 × V<sub>L</sub> × I<sub>L</sub></b> (VA) and <b>Q = √3 × V<sub>L</sub> × I<sub>L</sub> × sin φ</b> (var).',
        'Example: 440 V, 100 A, cos φ 0.85 → S = 1.732 × 440 × 100 ≈ 76.2 kVA; P = 76.2 × 0.85 ≈ 64.8 kW; Q ≈ 40.1 kvar.',
        'Current from power: I = P ÷ (√3 × V × cos φ). A 50 kW heater (cos φ = 1) at 440 V → 50 000 ÷ (1.732 × 440) ≈ 65.6 A per line.',
        '<b>Balanced</b>: the same current in each line. <b>Unbalanced</b>: currents differ – single-phase loads spread badly, a loose connection or a winding fault. Compare the three currents with a clamp meter.',
        '<b>Neutral current</b> (4-wire star): zero when balanced; with unbalance it is the phasor sum of the line currents. Harmonics from electronic loads can add up in the neutral – see ' + A('harmonics.html', 'Harmonics & THD') + '.']) +
      CALC('power.html', 'Electrical Power') + NOTE
    ],
    ['onboard', '🚢', '3-phase on board', () =>
      F3() +
      L([
        '<b>Voltages</b> – main LV distribution is commonly 440 V 60 Hz (or 400 V 50 Hz), often three-wire; 690 V is used on many drive and offshore systems; large ships use high voltage (' + A('hvsystems.html', 'HV Systems') + '). Lighting and small power come through transformers at 230 V or 115 V.',
        '<b>Phase sequence</b> – check it after any work on supply cables, generator terminals or a shore connection, before running motors. A wrong sequence reverses every motor on that supply.',
        '<b>Paralleling generators</b> – the incoming generator must have the same sequence, voltage and frequency, and be in phase when the breaker closes; the synchroscope shows the phase difference. See ' + A('dieselgen.html', 'Diesel Generators') + ' and ' + A('pmsguide.html', 'PMS') + '.',
        '<b>Single-phasing</b> – loss of one phase (blown fuse, loose terminal, failed contactor pole). A running motor keeps turning on two phases but draws more current and overheats; a stopped motor hums and will not start. Overload relays in each phase and phase-failure relays protect against it – see ' + A('motorguide.html', 'Electric Motors') + '.',
        '<b>Measure all three</b> – line-to-line voltages and all three currents; a big difference between phases points to a supply, connection or winding problem. See ' + A('instruments.html', 'Test Instruments') + ' and ' + A('metertricks.html', 'Meter tricks') + '.']) +
      CALC('motor.html', 'Motors') + NOTE
    ],
    ['eto', '🎓', 'What to remember', () =>
      L([
        'Three phases, 120° apart; balanced currents sum to zero.',
        'Star: V<sub>L</sub> = √3 V<sub>ph</sub>, I<sub>L</sub> = I<sub>ph</sub>. Delta: V<sub>L</sub> = V<sub>ph</sub>, I<sub>L</sub> = √3 I<sub>ph</sub>.',
        'P = √3 × V<sub>L</sub> × I<sub>L</sub> × cos φ.',
        'Swap two phases → motor reverses. Check sequence after cable work.',
        'Single-phasing: running motor overheats, stopped motor won’t start.',
        `Next: ${A('pfbasics.html', 'Power & Power Factor')}. Before: ${A('acbasics.html', 'AC Fundamentals')}. Safety first: ${A('safety.html', 'Electrical Safety')}.`]) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>Reference pages for the definitions and formulas used here. Links open in a new tab; pages can move or change.</p>' +
      `<ol class="srcs">${SRC.map(([t, u]) => `<li>${X(u, t)}</li>`).join('')}</ol>`
    ]
  ];
  const SRC = [
    ['IEC 60050 – International Electrotechnical Vocabulary (Electropedia)', 'https://www.electropedia.org/'],
    ['Wikipedia – Three-phase electric power', 'https://en.wikipedia.org/wiki/Three-phase_electric_power'],
    ['Wikipedia – Mathematics of three-phase electric power', 'https://en.wikipedia.org/wiki/Mathematics_of_three-phase_electric_power'],
    ['Fluke – Balanced three-phase AC power', 'https://fluke.com/en-sg/learn/blog/power-quality/balanced-three-phase-ac-power'],
    ['Marine Insight – Single phasing in electrical motors', 'https://www.marineinsight.com/marine-electrical/single-phasing-in-electrical-motors-causes-effects-and-protection-methods/'],
    ['DigiKey – What is single-phasing in a 3-phase system?', 'https://forum.digikey.com/t/what-is-single-phasing-in-a-3-phase-system/39350']
  ];
  ETO.page({
    title: 'Three-Phase Systems (Guide)', icon: '🔺', accent: '#7c3aed',
    subtitle: 'Electrical fundamentals, part 3: three phases 120° apart, phase sequence, star and delta with the √3 factor, three-phase power, balanced and unbalanced loads, and three-phase checks on board.',
    refs: ['IEC 60050'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
