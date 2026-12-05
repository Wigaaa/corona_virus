(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const X = (u, t) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}&nbsp;↗</a>`;
  const CALC = (f, t) => `<p>🧮 Calculator: ${A(f, t)}</p>`;
  const NOTE = '<p>Basic theory for learning. On board, the ship’s drawings, the maker’s data and the rules govern.</p>';
  // sine path: x0..x1 is one cycle per `per` px, centre y, amplitude a, phase shift in degrees (positive = leads)
  const panel = (x, y, w, h, lab, k) => ETO.D.hs(k, `<rect class="blk" x="${x}" y="${y}" width="${w}" height="${h}" rx="9"/>` + ETO.D.t(x + 20, y + 30, lab, 'lb', 'start'));
  const head = (x1, y1, x2, y2, c) => { const g = Math.atan2(y2 - y1, x2 - x1), L = 14, W = 7; const bx = x2 - L * Math.cos(g), by = y2 - L * Math.sin(g); return `<path class="${c}" fill="currentColor" stroke="none" d="M${x2.toFixed(1)} ${y2.toFixed(1)}L${(bx + W * Math.sin(g)).toFixed(1)} ${(by - W * Math.cos(g)).toFixed(1)}L${(bx - W * Math.sin(g)).toFixed(1)} ${(by + W * Math.cos(g)).toFixed(1)}Z"/>`; };
  const sine = (x0, x1, y, a, per, ph = 0) => { let d = ''; for (let x = x0; x <= x1; x += 4) { const v = y - a * Math.sin(2 * Math.PI * (x - x0) / per + ph * Math.PI / 180); d += (d ? 'L' : 'M') + x + ' ' + v.toFixed(1); } return d; };

  // ---------- Figure 1: sine wave anatomy ----------
  const F1 = () => { const D = ETO.D;
    const x0 = 80, per = 560, y = 150, a = 100;
    const s = `<line class="ax" x1="${x0}" y1="${y}" x2="${x0 + per + 40}" y2="${y}"/><line class="ax" x1="${x0}" y1="30" x2="${x0}" y2="270"/>` + D.t(x0 + per + 44, y + 4, 't', 'bs', 'start') +
      D.hs('wv', `<path class="w c3" style="stroke-width:3" d="${sine(x0, x0 + per, y, a, per)}"/>`) +
      D.hs('pk', `<line x1="${x0}" y1="${y - a}" x2="${x0 + per}" y2="${y - a}" stroke="var(--mut)" stroke-dasharray="5 4"/><rect class="hit" x="${x0}" y="${y - a - 8}" width="${per}" height="16"/>`) + D.t(x0 - 8, y - a + 4, 'peak', 'bs', 'end') +
      D.hs('rms', `<line x1="${x0}" y1="${y - a * 0.7071}" x2="${x0 + per}" y2="${y - a * 0.7071}" stroke="#16a34a" stroke-width="2" stroke-dasharray="8 4"/><rect class="hit" x="${x0}" y="${y - a * 0.7071 - 8}" width="${per}" height="16"/>`) + D.t(x0 - 8, y - a * 0.7071 + 4, 'RMS', 'bs', 'end') +
      D.hs('pp', `<rect class="hit" x="${x0 + per * 0.75 + 40}" y="${y - a}" width="30" height="${2 * a}"/>` + D.pa(`${x0 + per * 0.75 + 56},${y} ${x0 + per * 0.75 + 56},${y - a + 4}`) + D.pa(`${x0 + per * 0.75 + 56},${y} ${x0 + per * 0.75 + 56},${y + a - 4}`)) + D.t(x0 + per * 0.75 + 66, y - 30, 'peak-to-peak', 'bs', 'start') +
      D.hs('per', `<rect class="hit" x="${x0}" y="${y + a + 6}" width="${per}" height="30"/>` + D.pa(`${x0 + per / 2},${y + a + 20} ${x0 + 4},${y + a + 20}`) + D.pa(`${x0 + per / 2},${y + a + 20} ${x0 + per - 4},${y + a + 20}`)) + D.t(x0 + per / 2, y + a + 40, 'one period T = 1/f (60 Hz → 16.7 ms)', 'bs') +
      `<line x1="${x0 + per}" y1="${y + a - 10}" x2="${x0 + per}" y2="${y + a + 26}" stroke="var(--mut)"/>`;
    return ETO.fig({ id: 'acw', title: 'One cycle of a sine wave – what the numbers mean', w: 760, h: 300, minw: 560, svg: s,
      keys: {
        wv: ['The sine wave', 'Alternating voltage rises to a positive peak, falls through zero to a negative peak and back – one cycle. Generators produce this shape.'],
        pk: ['Peak value', 'The highest instantaneous value. For a sine wave: peak = RMS × √2 ≈ RMS × 1.414. 440 V RMS → about 622 V peak; 230 V → about 325 V.'],
        rms: ['RMS value', 'Root mean square: the DC value that would give the same heating in a resistor. RMS = peak × 0.707 for a pure sine wave. Nameplates and meters show RMS.'],
        pp: ['Peak-to-peak', 'From the positive to the negative peak = 2 × peak. 230 V RMS → about 650 V peak-to-peak. Oscilloscopes show this.'],
        per: ['Period and frequency', 'Period T is the time of one cycle; frequency f = 1/T cycles per second (Hz). 60 Hz → T ≈ 16.7 ms; 50 Hz → T = 20 ms.'] } }); };

  // ---------- Figure 2: phase shift (stepper) ----------
  const F2 = () => { const D = ETO.D;
    const x0 = 60, per = 400, y = 130, cyc = 640;
    const wave = (v, ph, a) => `<g data-v="${v}"><path class="w c2" style="stroke-width:3" d="${sine(x0, x0 + cyc, y, a, per, ph)}"/></g>`;
    const s = `<line class="ax" x1="${x0}" y1="${y}" x2="${x0 + cyc + 20}" y2="${y}"/>` +
      D.hs('v', `<path class="w c3" style="stroke-width:3" d="${sine(x0, x0 + cyc, y, 90, per)}"/>`) +
      wave('ir', 0, 60) + wave('il', -90, 60) + wave('ic', 90, 60) + wave('irl', -53.1, 60) +
      `<line x1="700" y1="236" x2="730" y2="236" class="w c3" style="stroke-width:3"/>` + D.t(696, 240, 'voltage V', 'bs', 'end') +
      `<line x1="700" y1="256" x2="730" y2="256" class="w c2" style="stroke-width:3"/>` + D.t(696, 260, 'current I', 'bs', 'end') +
      `<g data-v="ir">${D.t(60, 248, 'Resistor: I in phase with V', 'lb', 'start')}</g><g data-v="il">${D.t(60, 248, 'Inductor: I lags V by 90°', 'lb', 'start')}</g>` +
      `<g data-v="ic">${D.t(60, 248, 'Capacitor: I leads V by 90°', 'lb', 'start')}</g><g data-v="irl">${D.t(60, 248, 'Motor-like load (R + L): I lags by φ', 'lb', 'start')}</g>`;
    return ETO.fig({ id: 'acp', title: 'Voltage and current – in phase, lagging, leading', w: 760, h: 270, minw: 560, svg: s,
      steps: [
        { t: 'Resistor – in phase', d: 'In a pure resistance (heater, filament lamp) the current rises and falls exactly with the voltage. Phase angle 0°, power factor 1.', show: ['ir'] },
        { t: 'Inductor – current lags 90°', d: 'A coil opposes changes in current, so the current reaches its peak a quarter cycle (90°) after the voltage. Pure inductance takes no real power.', show: ['il'] },
        { t: 'Capacitor – current leads 90°', d: 'A capacitor must charge before its voltage can rise, so the current peaks 90° before the voltage.', show: ['ic'] },
        { t: 'Real load – lagging by φ', d: 'Motors, transformers and fluorescent ballasts are resistance plus inductance: the current lags by an angle φ between 0° and 90°. Here φ ≈ 53° (R = 30 Ω, X = 40 Ω), so cos φ = 0.6 – this is the power factor.', show: ['irl'] }],
      keys: { v: ['Voltage (blue)', 'The same supply voltage in every step – only the current moves.'] } }); };

  // ---------- Figure 3: impedance triangle ----------
  const F3 = () => { const D = ETO.D;
    const s = `<path class="blk alt" d="M100 250L340 250L340 30Z"/>` +
      D.hs('r', `<rect class="hit" x="100" y="242" width="240" height="20"/><line x1="100" y1="250" x2="340" y2="250" stroke="currentColor" stroke-width="3"/>`) + D.t(220, 274, 'R = 30 Ω (resistance)', 'lb') +
      D.hs('x', `<rect class="hit" x="332" y="30" width="20" height="220"/><line x1="340" y1="250" x2="340" y2="30" stroke="currentColor" stroke-width="3"/>`) + D.t(352, 145, 'X = 40 Ω', 'lb', 'start') + D.t(352, 163, '(reactance)', 'bs', 'start') +
      D.hs('z', `<line x1="100" y1="250" x2="340" y2="30" stroke="currentColor" stroke-width="3"/><path class="hit" d="M96 244L336 24L344 36L104 256Z"/>`) + D.t(196, 128, 'Z = 50 Ω', 'lb', 'end') +
      D.hs('ph', `<path class="w" d="M160 250A60 60 0 0 0 144 209"/><circle class="hit" cx="150" cy="235" r="20"/>`) + D.t(172, 236, 'φ', 'lb', 'start') +
      panel(470, 40, 270, 210, 'Worked example', 'ex') +
      D.t(490, 96, 'Z = √(30² + 40²) = 50 Ω', 'bs', 'start') + D.t(490, 124, 'φ = tan⁻¹(40/30) ≈ 53.1°', 'bs', 'start') + D.t(490, 152, 'cos φ = R/Z = 0.6', 'bs', 'start') + D.t(490, 180, 'at 230 V: I = 230/50 = 4.6 A', 'bs', 'start') + D.t(490, 208, 'P = I²R = 4.6² × 30 ≈ 635 W', 'bs', 'start');
    return ETO.fig({ id: 'aci', title: 'The impedance triangle (R–L load)', w: 760, h: 290, minw: 600, svg: s,
      keys: {
        r: ['Resistance R', 'Takes real power and turns it into heat or work. Same in AC and DC.'],
        x: ['Reactance X', 'Inductive XL = 2πfL or capacitive XC = 1/(2πfC). Stores energy and gives it back each cycle – no real power.'],
        z: ['Impedance Z', 'The total opposition to AC: Z = √(R² + X²). Ohm’s law for AC: I = V ÷ Z.'],
        ph: ['Phase angle φ', 'tan φ = X ÷ R; cos φ = R ÷ Z is the power factor of this load.'],
        ex: ['Worked example', 'The same numbers as the last step of the phase drawing. Only R takes real power: 635 W, although V × I = 230 × 4.6 ≈ 1058 VA.'] } }); };

  // ---------- Figure 4: phasor diagram ----------
  const F4 = () => { const D = ETO.D;
    const cx = 200, cy = 150, r = 110, ang = 53.1 * Math.PI / 180;
    const ix = cx + 80 * Math.cos(-ang), iy = cy - 80 * Math.sin(-ang), jx = cx + 68 * Math.cos(-ang), jy = cy - 68 * Math.sin(-ang);
    const s = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--line)" stroke-dasharray="4 5"/><line class="ax" x1="${cx - r - 10}" y1="${cy}" x2="${cx + r + 20}" y2="${cy}"/><line class="ax" x1="${cx}" y1="${cy - r - 10}" x2="${cx}" y2="${cy + r + 10}"/>` +
      D.hs('pv', `<line class="w c3" style="stroke-width:4" x1="${cx}" y1="${cy}" x2="${cx + r - 12}" y2="${cy}"/>` + head(cx, cy, cx + r, cy, 'c3') + `<rect class="hit" x="${cx}" y="${cy - 10}" width="${r}" height="20"/>`) + D.t(cx + r + 6, cy - 10, 'V', 'lb', 'start') +
      D.hs('pi', `<line class="w c2" style="stroke-width:4" x1="${cx}" y1="${cy}" x2="${jx.toFixed(1)}" y2="${jy.toFixed(1)}"/>` + head(cx, cy, ix, iy, 'c2') + `<path class="hit" d="M${cx - 8} ${cy}L${ix - 8} ${iy}L${ix + 8} ${iy}L${cx + 8} ${cy}Z"/>`) + D.t(ix + 8, iy + 14, 'I', 'lb', 'start') +
      D.hs('ang', `<path class="w" d="M${cx + 40} ${cy}A40 40 0 0 1 ${(cx + 40 * Math.cos(ang)).toFixed(1)} ${(cy + 40 * Math.sin(ang)).toFixed(1)}"/><circle class="hit" cx="${cx + 40}" cy="${cy + 20}" r="16"/>`) + D.t(cx + 50, cy + 34, 'φ', 'lb', 'start') +
      D.hs('rot', `<path class="w" d="M${cx + 78} ${cy - 78}A110 110 0 0 1 ${cx + 30} ${cy - 106}" marker-end="url(#ah)"/><circle class="hit" cx="${cx + 60}" cy="${cy - 94}" r="18"/>`) + D.t(cx + 90, cy - 96, 'rotates at f', 'bs', 'start') +
      panel(420, 40, 320, 220, 'Reading a phasor diagram', 'how').replace('y="70"', 'y="74"') +
      D.t(440, 104, 'Arrow length = RMS value', 'bs', 'start') + D.t(440, 130, 'Angle between arrows = phase angle', 'bs', 'start') + D.t(440, 156, 'I behind V (clockwise) = lagging', 'bs', 'start') + D.t(440, 182, 'I ahead of V = leading', 'bs', 'start') + D.t(440, 212, 'The whole picture turns', 'bs', 'start') + D.t(440, 230, 'anticlockwise f times a second', 'bs', 'start');
    return ETO.fig({ id: 'acf', title: 'Phasor diagram – voltage and current as rotating arrows', w: 760, h: 300, minw: 600, svg: s,
      keys: {
        pv: ['Voltage phasor V', 'Drawn as the reference, along the horizontal axis.'],
        pi: ['Current phasor I', 'Drawn 53° behind V – the lagging current of the R–L example (cos φ = 0.6).'],
        ang: ['Phase angle φ', 'The angle between V and I; cos φ is the power factor.'],
        rot: ['Rotation', 'Phasors rotate anticlockwise at the supply frequency. The height of the arrow tip at any moment traces the sine wave.'],
        how: ['Why phasors', 'Adding sine waves with different phases is hard; adding arrows is easy. Three-phase systems, power factor and generator diagrams all use phasors.'] } }); };

  const S = [
    ['overview', '〰️', 'Overview', () =>
      `<p>Ship power is alternating current (AC): the voltage reverses direction many times a second. This guide explains the sine wave, how resistors, coils and capacitors behave in AC, impedance and phase angle, and what it means on board. It builds on ${A('dcbasics.html', 'DC Circuits')}.</p>` +
      H('In this group') + L([`Before: ${A('dcbasics.html', 'DC Circuits')}. Next: three-phase systems and power & power factor (coming next).`,
        `Measuring AC: ${A('metertricks.html', 'Multimeter & Clamp-Meter Tricks')}, ${A('instruments.html', 'Test Instruments')}.`]) + NOTE
    ],
    ['sine', '📈', 'Sine wave basics', () =>
      F1() +
      L([
        '<b>Frequency f</b> – cycles per second, in hertz (Hz). Most ships use 60 Hz; many use 50 Hz.',
        '<b>Period T = 1/f</b> – 16.7 ms at 60 Hz, 20 ms at 50 Hz.',
        '<b>RMS</b> – the effective value used on nameplates and meters: RMS = peak ÷ √2 ≈ 0.707 × peak (pure sine only).',
        '<b>Peak</b> = RMS × √2: insulation and semiconductors must withstand the peak, not the RMS value – 440 V RMS is about 622 V peak.',
        '<b>Angular frequency ω = 2πf</b> – 377 rad/s at 60 Hz, 314 rad/s at 50 Hz; used in the reactance formulas.']) +
      CALC('circuits.html', 'Circuit Theory Formulas') + NOTE
    ],
    ['rlc', '🧲', 'R, L and C in AC', () =>
      F2() +
      L([
        '<b>Resistance R</b> – the same as in DC; current in phase with voltage.',
        '<b>Inductive reactance XL = 2πfL</b> – rises with frequency. Example: 0.1 H at 60 Hz → 2π × 60 × 0.1 ≈ 37.7 Ω; at 50 Hz ≈ 31.4 Ω. Current lags.',
        '<b>Capacitive reactance XC = 1 ÷ (2πfC)</b> – falls with frequency. Example: 100 µF at 60 Hz → 1 ÷ (2π × 60 × 0.0001) ≈ 26.5 Ω. Current leads.',
        'Coils block high frequencies and pass DC; capacitors block DC and pass high frequencies – used in filters and in harmonic problems.',
        'Inductors and capacitors store energy and return it each cycle – they draw current but take no real power.']) +
      CALC('circuits.html', 'Circuit Theory Formulas') + NOTE
    ],
    ['imp', '📐', 'Impedance & phase angle', () =>
      F3() +
      L([
        '<b>Impedance Z = √(R² + X²)</b> in ohms; Ohm’s law for AC: V = I × Z.',
        '<b>Phase angle φ</b>: tan φ = X ÷ R. Inductive loads: current lags; capacitive loads: current leads.',
        '<b>Power factor = cos φ = R ÷ Z</b> for a sine-wave supply – covered fully in the power & power factor guide.']) +
      F4() + CALC('powerfactor.html', 'Power Factor') + NOTE
    ],
    ['onboard', '🚢', 'AC on board', () =>
      L([
        '<b>60 Hz or 50 Hz</b> – check the frequency on the nameplate. Motor speed is proportional to frequency: a 60 Hz motor on 50 Hz runs about 1/6 slower, and the voltage must be reduced in the same ratio or the motor overheats – check with the maker.',
        '<b>Shore supply</b> – many ports supply 50 Hz; a 60 Hz ship needs a frequency converter (see the shore power section of the hybrid guide).',
        '<b>Peak voltage</b> – insulation tests, surge protection and drive electronics deal with peak values, and drive outputs can have higher peaks than the supply.',
        '<b>True-RMS meters</b> – an average-responding meter reads correctly only on a clean sine wave; on drives, UPS and LED loads use a true-RMS meter. Fluke gives the error of an averaging meter on distorted waves as up to 40 % low or 10 % high.',
        '<b>Reactance changes with frequency</b> – the same coil or capacitor behaves differently at 50 and 60 Hz, and very differently at harmonic frequencies.']) +
      L([`Related: ${A('hybrid.html', 'Hybrid, batteries & shore power')}, ${A('harmonics.html', 'Harmonics & THD')}, ${A('vfd.html', 'VFDs & Drives')}.`]) + NOTE
    ],
    ['eto', '🎓', 'What to remember', () =>
      L([
        'RMS = peak × 0.707; peak = RMS × 1.414 (sine only).',
        'T = 1/f; ω = 2πf.',
        'XL = 2πfL (lagging); XC = 1/(2πfC) (leading).',
        'Z = √(R² + X²); cos φ = R/Z.',
        'Use a true-RMS meter on anything with electronics.',
        `Next: ${A('threephase.html', 'Three-Phase Systems')}. Before: ${A('dcbasics.html', 'DC Circuits')}.`]) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>Reference pages for the definitions and formulas used here. Links open in a new tab; pages can move or change.</p>' +
      `<ol class="srcs">${SRC.map(([t, u]) => `<li>${X(u, t)}</li>`).join('')}</ol>`
    ]
  ];
  const SRC = [
    ['IEC 60050 – International Electrotechnical Vocabulary (Electropedia)', 'https://www.electropedia.org/'],
    ['Wikipedia – Alternating current', 'https://en.wikipedia.org/wiki/Alternating_current'],
    ['Wikipedia – Root mean square', 'https://en.wikipedia.org/wiki/Root_mean_square'],
    ['Wikipedia – Electrical reactance', 'https://en.wikipedia.org/wiki/Electrical_reactance'],
    ['Wikipedia – Electrical impedance', 'https://en.wikipedia.org/wiki/Electrical_impedance'],
    ['Wikipedia – Phasor', 'https://en.wikipedia.org/wiki/Phasor'],
    ['Fluke – What is true-RMS?', 'https://www.fluke.com/en-ca/learn/blog/electrical/what-is-true-rms'],
    ['Fluke – When do you actually need a true-RMS multimeter?', 'https://www.fluke.com/en-us/learn/blog/digital-multimeters/when-do-you-need-a-true-rms-multimeter']
  ];
  ETO.page({
    title: 'AC Fundamentals (Guide)', icon: '〰️', accent: '#0891b2',
    subtitle: 'Electrical fundamentals, part 2: the sine wave (frequency, period, peak, RMS), resistance, inductance and capacitance in AC, impedance and phase angle, phasors, and AC on board.',
    refs: ['IEC 60050'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
