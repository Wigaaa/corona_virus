(function () {
  const { esc } = ETO;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const X = (u, t) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}&nbsp;↗</a>`;
  const CALC = (f, t) => `<p>🧮 Calculator: ${A(f, t)}</p>`;
  const NOTE = '<p>Basic theory for learning. On board, the ship’s drawings, the maker’s data and the rules govern.</p>';
  const panel = (x, y, w, h, lab, k) => ETO.D.hs(k, `<rect class="blk" x="${x}" y="${y}" width="${w}" height="${h}" rx="9"/>` + ETO.D.t(x + 20, y + 30, lab, 'lb', 'start'));
  const lines = (x, y0, dy, arr) => arr.map((t, i) => ETO.D.t(x, y0 + i * dy, t, 'bs', 'start')).join('');

  // ---------- Figure 1: power triangle ----------
  const F1 = () => { const D = ETO.D;
    const s = `<path class="blk alt" d="M100 250L340 250L340 70Z"/>` +
      D.hs('kw', `<rect class="hit" x="100" y="242" width="240" height="20"/><line x1="100" y1="250" x2="340" y2="250" class="w c3" style="stroke-width:4"/>`) + D.t(220, 276, 'P = 400 kW (real)', 'lb') +
      D.hs('kvar', `<rect class="hit" x="332" y="70" width="20" height="180"/><line x1="340" y1="250" x2="340" y2="70" class="w c2" style="stroke-width:4"/>`) + D.t(352, 155, 'Q = 300 kvar', 'lb', 'start') + D.t(352, 173, '(reactive)', 'bs', 'start') +
      D.hs('kva', `<line x1="100" y1="250" x2="340" y2="70" stroke="currentColor" stroke-width="4"/><path class="hit" d="M96 244L336 64L344 76L104 256Z"/>`) + D.t(200, 145, 'S = 500 kVA', 'lb', 'end') + D.t(200, 163, '(apparent)', 'bs', 'end') +
      D.hs('ph', `<path class="w" d="M160 250A60 60 0 0 0 148 214"/><circle class="hit" cx="150" cy="236" r="20"/>`) + D.t(170, 238, 'φ', 'lb', 'start') +
      panel(470, 40, 270, 220, 'Worked example', 'ex') + lines(490, 100, 28, ['PF = cos φ = 0.8', 'S = P ÷ PF = 400 ÷ 0.8 = 500 kVA', 'Q = √(500² − 400²) = 300 kvar', 'I at 440 V = 500 000 ÷ (√3 × 440)', '      ≈ 656 A per line', 'At PF 1.0 it would be ≈ 525 A']);
    return ETO.fig({ id: 'pwt', title: 'The power triangle', w: 760, h: 290, minw: 600, svg: s,
      keys: {
        kw: ['Real power P (kW)', 'Does the work: turns shafts, heats, lights. Supplied by the engine through the generator. Measured by the kW meter.'],
        kvar: ['Reactive power Q (kvar)', 'Builds the magnetic fields of motors and transformers, flows back and forth each cycle and does no net work – but it still needs current. Supplied by the generator excitation (AVR) or by capacitors.'],
        kva: ['Apparent power S (kVA)', 'S = √(P² + Q²) = √3 × V × I. Sets the current, so it sizes generators, transformers, cables and breakers.'],
        ph: ['Angle φ', 'cos φ = P ÷ S is the power factor; tan φ = Q ÷ P.'],
        ex: ['Worked example', 'Same 400 kW, different PF: the line current changes, the useful power does not.'] } }); };

  // ---------- Figure 2: beer-glass analogy ----------
  const F2 = () => { const D = ETO.D;
    const gx = 140, gt = 50, gb = 260, wt = 90, wb = 70;
    const at = y => wt - (wt - wb) * (y - gt) / (gb - gt);
    const yf = 110;
    const s = D.hs('foam', `<path d="M${gx - at(gt + 6)} ${gt + 6}L${gx + at(gt + 6)} ${gt + 6}L${gx + at(yf)} ${yf}L${gx - at(yf)} ${yf}Z" fill="#fef3c7" stroke="none"/>` +
        [0, 1, 2, 3, 4].map(i => `<circle cx="${gx - 60 + i * 30}" cy="${gt + 8}" r="14" fill="#fef3c7"/>`).join('')) +
      D.hs('beer', `<path d="M${gx - at(yf)} ${yf}L${gx + at(yf)} ${yf}L${gx + wb} ${gb}L${gx - wb} ${gb}Z" fill="#f59e0b" stroke="none"/>`) +
      D.hs('glass', `<path class="w" style="stroke-width:3" fill="none" d="M${gx - wt} ${gt}L${gx - wb} ${gb}L${gx + wb} ${gb}L${gx + wt} ${gt}"/><path class="w" style="stroke-width:3" fill="none" d="M${gx + wt - 4} ${gt + 60}h22a14 14 0 0 1 14 14v62a14 14 0 0 1 -14 14h-30"/>`) +
      D.t(330, 76, 'Foam = kvar', 'lb', 'start') + D.t(330, 94, 'takes up room, does no work', 'bs', 'start') + `<line x1="220" y1="80" x2="322" y2="80" stroke="var(--mut)"/>` + D.dot(220, 80) +
      D.t(330, 216, 'Beer = kW', 'lb', 'start') + D.t(330, 234, 'what you actually want', 'bs', 'start') + `<line x1="190" y1="220" x2="322" y2="220" stroke="var(--mut)"/>` + D.dot(190, 220) +
      D.t(330, 136, 'Whole glass = kVA', 'lb', 'start') + D.t(330, 154, 'what the bar (generator) must supply', 'bs', 'start') + `<line x1="262" y1="140" x2="322" y2="140" stroke="var(--mut)"/>` + D.dot(262, 140) +
      D.t(330, 270, 'Memory aid only: kVA = √(kW² + kvar²), not kW + kvar', 'bs', 'start');
    return ETO.fig({ id: 'pwb', title: 'The beer-glass memory aid', w: 760, h: 290, minw: 600, svg: s,
      keys: {
        beer: ['Beer = kW', 'The useful part – real power that does work.'],
        foam: ['Foam = kvar', 'Fills the glass but you cannot drink it – reactive power that magnetises motors and transformers.'],
        glass: ['Glass = kVA', 'The size of glass you must pay for – the generator must carry the current for kW and kvar together. More foam (lower PF) needs a bigger glass for the same beer.'] } }); };

  // ---------- Figure 3: PF correction (stepper) ----------
  const F3 = () => { const D = ETO.D;
    const yb = 140, cx = 430;
    const s = D.gen(90, yb, '', 'g') + D.t(90, yb + 58, 'Generator', 'bs') +
      `<line class="bus" x1="109" y1="${yb}" x2="604" y2="${yb}"/>` + D.mot(620, yb, '', 'm') + D.t(620, yb + 58, 'Motors 400 kW', 'bs') +
      D.hs('kwf', D.arrow(150, 108, 590, 108, 'c3') + D.t(370, 98, '400 kW', 'lb')) +
      `<g data-v="cap">${D.hs('c', D.dot(cx, yb) + `<line class="w" x1="${cx}" y1="${yb}" x2="${cx}" y2="200"/><line class="w" style="stroke-width:3" x1="${cx - 18}" y1="200" x2="${cx + 18}" y2="200"/><line class="w" style="stroke-width:3" x1="${cx - 18}" y1="210" x2="${cx + 18}" y2="210"/><line class="w" x1="${cx}" y1="210" x2="${cx}" y2="226"/>` + `<rect class="hit" x="${cx - 24}" y="190" width="48" height="30"/>`) + D.earth(cx, 226) + D.t(cx - 28, 210, 'Capacitor bank', 'bs', 'end') + D.t(cx - 28, 226, '200 kvar', 'bs', 'end')}</g>` +
      `<g data-v="q1">${D.arrow(150, 170, 590, 170, 'c2')}${D.t(370, 162, '300 kvar from generator', 'bs')}</g>` +
      `<g data-v="q2">${D.arrow(cx + 14, 172, 590, 172, 'c2')}${D.t(515, 164, '200 kvar', 'bs')}</g>` +
      `<g data-v="q3">${D.arrow(150, 170, cx - 14, 170, 'c2')}${D.t(290, 162, '100 kvar from generator', 'bs')}</g>` +
      `<g data-v="t1">${D.t(40, 270, 'PF 0.80 · 500 kVA · ≈ 656 A per line at 440 V', 'lb', 'start')}</g>` +
      `<g data-v="t2">${D.t(40, 270, 'Capacitor supplies 200 kvar locally to the motors', 'lb', 'start')}</g>` +
      `<g data-v="t3">${D.t(40, 270, 'PF ≈ 0.97 · ≈ 412 kVA · ≈ 541 A per line – same 400 kW', 'lb', 'start')}</g>`;
    return ETO.fig({ id: 'pwc', title: 'Power factor correction with a capacitor', w: 760, h: 290, minw: 600, svg: s,
      steps: [
        { t: 'Motor load at PF 0.8', d: '400 kW of motors at PF 0.8 need 300 kvar. The generator supplies both: 500 kVA, about 656 A per line at 440 V.', show: ['q1', 't1'] },
        { t: 'Add a capacitor bank', d: 'A 200 kvar capacitor bank on the same bus supplies reactive power locally. Its current leads, the motor current lags – they cancel in part.', show: ['cap', 'q2', 't2'] },
        { t: 'Result', d: 'The generator now supplies 400 kW and only 100 kvar: √(400² + 100²) ≈ 412 kVA, PF ≈ 0.97, about 541 A per line. The kW (and fuel) is the same; the current and its losses are lower.', show: ['cap', 'q2', 'q3', 't3'] }],
      keys: {
        g: ['Generator', 'Supplies kW from the engine and kvar from its excitation (AVR).'],
        m: ['Motor load', 'Induction motors need reactive power to magnetise – their current lags the voltage.'],
        kwf: ['Real power flow', 'The 400 kW does not change in any step – capacitors do not supply real power.'],
        c: ['Capacitor bank', 'Supplies leading kvar. Stored charge: check the discharge time and test dead before touching.'] } }); };

  // ---------- Figure 4: generator capability chart ----------
  const F4 = () => { const D = ETO.D;
    const ox = 300, oy = 260, R = 200;
    const s = `<path d="M${ox} ${oy}L${ox - 60} ${oy}L${ox - 72} ${oy - 160}L${ox + 120} ${oy - 160}C${ox + 150} ${oy - 110} ${ox + 165} ${oy - 60} ${ox + 170} ${oy}Z" class="blk grn" style="opacity:.55"/>` +
      `<line class="ax" x1="${ox - R - 20}" y1="${oy}" x2="${ox + R + 30}" y2="${oy}"/><line class="ax" x1="${ox}" y1="${oy}" x2="${ox}" y2="36"/>` +
      D.t(ox + 4, 32, 'kW', 'bs', 'start') + D.t(ox + R + 30, oy + 18, 'kvar lagging →', 'bs', 'end') + D.t(ox - R - 20, oy + 18, '← kvar leading', 'bs', 'start') +
      D.hs('kva', `<path class="w" style="stroke-width:2.5" fill="none" d="M${ox - R} ${oy}A${R} ${R} 0 0 1 ${ox + R} ${oy}"/>`) + D.t(ox + 150, oy - 150, 'stator current (kVA)', 'bs', 'start') +
      D.hs('pm', `<line class="w c3" style="stroke-width:3" x1="${ox - 120}" y1="${oy - 160}" x2="${ox + 120}" y2="${oy - 160}"/><rect class="hit" x="${ox - 120}" y="${oy - 170}" width="240" height="20"/>`) + D.t(ox - 124, oy - 166, 'engine kW limit', 'bs', 'end') +
      D.hs('fld', `<path class="w c2" style="stroke-width:3" fill="none" d="M${ox + 120} ${oy - 160}C${ox + 150} ${oy - 110} ${ox + 165} ${oy - 60} ${ox + 170} ${oy}"/>`) + `<line x1="${ox + 163}" y1="${oy - 60}" x2="${ox + 226}" y2="${oy - 60}" stroke="var(--mut)"/>` + D.dot(ox + 163, oy - 60) + D.t(ox + 232, oy - 62, 'rotor field', 'bs', 'start') + D.t(ox + 232, oy - 46, 'heating', 'bs', 'start') +
      D.hs('ue', `<path class="w" style="stroke-width:3;stroke:#dc2626" fill="none" d="M${ox - 72} ${oy - 160}L${ox - 60} ${oy}"/><rect class="hit" x="${ox - 84}" y="${oy - 160}" width="30" height="160"/>`) + D.t(ox - 80, oy - 70, 'under-excitation /', 'bs', 'end') + D.t(ox - 80, oy - 54, 'stability limit', 'bs', 'end') +
      D.hs('rp', `<line x1="${ox}" y1="${oy}" x2="${ox + 120}" y2="${oy - 160}" stroke="var(--mut)" stroke-dasharray="5 4"/>` + D.dot(ox + 120, oy - 160) + `<circle class="hit" cx="${ox + 120}" cy="${oy - 160}" r="16"/>`) + D.t(ox + 128, oy - 172, 'rated point PF 0.8', 'bs', 'start') +
      D.hs('area', `<rect class="hit" x="${ox - 50}" y="${oy - 140}" width="150" height="120"/>`) + D.t(ox + 50, oy - 40, 'safe area', 'lb');
    return ETO.fig({ id: 'pwg', title: 'Generator capability chart (typical shape)', w: 760, h: 290, minw: 600, svg: s,
      keys: {
        kva: ['Stator current limit', 'A circle of constant kVA: the stator winding heats with current, whatever the mix of kW and kvar.'],
        pm: ['Engine (prime mover) kW limit', 'The diesel can only deliver its rated power. Here drawn at 800 kW – a 1000 kVA generator at its rated PF 0.8.'],
        fld: ['Rotor field heating limit', 'At high lagging kvar the excitation (field) current gets high and the rotor heats.'],
        ue: ['Under-excitation / stability limit', 'On the leading side the field gets weak and the generator can lose its magnetic grip (pole slip). Excitation limiters and loss-of-field protection guard this edge.'],
        rp: ['Rated point', 'Rated kVA at rated PF – commonly 0.8 for marine generators: 1000 kVA × 0.8 = 800 kW.'],
        area: ['Safe operating area', 'Run inside all the limits. The real chart is in the generator maker’s data.'] } }); };

  const S = [
    ['overview', '🧭', 'Overview', () =>
      `<p>Electrical fundamentals, part 4. Every switchboard shows kW, amps and power factor – this guide explains how they fit together. Before: ${A('threephase.html', 'Three-Phase Systems')}.</p>` +
      L(['kW, kVA and kvar – the power triangle and a memory aid.', 'Power factor: lagging, leading, displacement and true PF.', 'Power factor correction with capacitors – sizing and risks.', 'Power on board: generator ratings, load sharing and the capability chart.']) + NOTE
    ],
    ['kw', '📐', 'kW, kVA and kvar', () =>
      F1() +
      L([
        '<b>Real power P</b> in kW: P = √3 × V × I × cos φ (three-phase). It does the work and burns the fuel.',
        '<b>Reactive power Q</b> in kvar: Q = √3 × V × I × sin φ. It magnetises motors and transformers and does no net work.',
        '<b>Apparent power S</b> in kVA: S = √3 × V × I = √(P² + Q²). It sets the current.',
        'They form a right-angled triangle, so they do <b>not</b> simply add: 400 kW + 300 kvar = 500 kVA, not 700.']) +
      F2() + CALC('power.html', 'Electrical Power') + NOTE
    ],
    ['pf', '📉', 'Power factor', () =>
      L([
        '<b>PF = kW ÷ kVA</b>. For a sine-wave supply this equals cos φ, the cosine of the angle between voltage and current.',
        '<b>Lagging</b> – current behind voltage: induction motors, transformers, ballasts. Most ship loads are lagging.',
        '<b>Leading</b> – current ahead of voltage: capacitors, and some filters and lightly loaded cable networks.',
        '<b>Low PF costs current</b>: 400 kW at PF 1.0 at 440 V ≈ 525 A; at PF 0.8 ≈ 656 A; at PF 0.6 ≈ 875 A. More current means more I²R loss, more voltage drop and less spare generator capacity.',
        '<b>Displacement vs true PF</b> – displacement PF is the cos φ at the fundamental frequency. True PF = kW ÷ kVA with the full RMS values, and with harmonics it is always lower than displacement PF. Capacitors improve only the displacement part. See ' + A('harmonics.html', 'Harmonics & THD') + '.']) +
      CALC('powerfactor.html', 'Power Factor') + NOTE
    ],
    ['pfc', '🔋', 'PF correction', () =>
      F3() +
      L([
        '<b>Capacitor kvar needed</b>: Q<sub>C</sub> = P × (tan φ<sub>1</sub> − tan φ<sub>2</sub>). Example: 400 kW from PF 0.80 (tan φ = 0.75) to PF 0.95 (tan φ ≈ 0.329) → 400 × 0.421 ≈ 168 kvar.',
        '<b>Resonance</b> – capacitors and the supply inductance form a resonant circuit. If it is tuned near a harmonic, currents and voltages rise and capacitors can fail. With drives on the network, use detuned (reactor) banks or harmonic filters, as designed.',
        '<b>Over-correction</b> – too much capacitance makes the PF leading; generators have only limited leading capability (see the capability chart below).',
        '<b>Safety</b> – capacitors store charge after switch-off. Allow the maker’s discharge time and prove dead before touching. See ' + A('safety.html', 'Electrical Safety') + '.']) +
      CALC('powerfactor.html', 'Power Factor') + NOTE
    ],
    ['onboard', '🚢', 'Power on board', () =>
      F4() +
      L([
        '<b>Generator ratings</b> – marine generators are rated in kVA at a stated PF, commonly 0.8 (some makers also give 0.9). 1000 kVA at PF 0.8 = 800 kW. Read the nameplate.',
        '<b>Two limits</b> – the engine limits kW; the generator windings limit current (kVA). At low PF the current limit is reached before the engine is fully loaded.',
        '<b>Load sharing</b> – in parallel, the governors share the kW and the AVRs share the kvar. Unequal kvar sharing shows as different amps and different PF readings on generators with the same kW. See ' + A('dieselgen.html', 'Diesel Generators') + ' and ' + A('pmsguide.html', 'PMS') + '.',
        '<b>Switchboard meters</b> – compare kW, A and PF on each generator panel: equal kW with unequal amps points to kvar sharing (AVR / droop settings). See ' + A('switchboards.html', 'Switchboards') + '.',
        '<b>PMS</b> starts standby generators on kW load, and on many systems on current too – check your system’s settings.']) +
      CALC('generator.html', 'Generators') + NOTE
    ],
    ['eto', '🎓', 'What to remember', () =>
      L([
        'kVA² = kW² + kvar²; PF = kW ÷ kVA.',
        'Low PF = more current for the same kW.',
        'Engine → kW; windings → kVA; governor shares kW, AVR shares kvar.',
        'Q<sub>C</sub> = P (tan φ<sub>1</sub> − tan φ<sub>2</sub>); watch for resonance with harmonics.',
        'Capacitors hold charge – prove dead.',
        `Next: ${A('magbasics.html', 'Magnetism & Machines')}. Before: ${A('threephase.html', 'Three-Phase Systems')}.`]) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>Reference pages for the definitions, figures and limits used here. Links open in a new tab; pages can move or change.</p>' +
      `<ol class="srcs">${SRC.map(([t, u]) => `<li>${X(u, t)}</li>`).join('')}</ol>`
    ]
  ];
  const SRC = [
    ['IEC 60050 – International Electrotechnical Vocabulary (Electropedia)', 'https://www.electropedia.org/'],
    ['Wikipedia – Power factor', 'https://en.wikipedia.org/wiki/Power_factor'],
    ['Wikipedia – Capability curve', 'https://en.wikipedia.org/wiki/Capability_curve'],
    ['ABB – Low voltage generators for marine (PF 0.8 ratings)', 'https://www.abb.com/global/en/areas/motion/motors-generators/generators/generators-for-marine/low-voltage-generators'],
    ['EC&M – Power factor vs displacement power factor', 'https://www.ecmweb.com/power-quality-reliability/article/20902781/power-factor-vs-displacement-power-factor'],
    ['EC&M – Power factor, capacitors, harmonic filters and resonance', 'https://www.ecmweb.com/design/article/20891797/power-factor-capacitors-harmonic-filters-and-resonance-part-1']
  ];
  ETO.page({
    title: 'Power & Power Factor (Guide)', icon: '📐', accent: '#ea580c',
    subtitle: 'Electrical fundamentals, part 4: kW, kVA and kvar, the power triangle, lagging and leading power factor, true PF and harmonics, capacitor correction, and generator ratings and load sharing on board.',
    refs: ['IEC 60050'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
