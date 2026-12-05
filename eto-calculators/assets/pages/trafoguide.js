(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const X = (u, t) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}&nbsp;↗</a>`;
  const NOTE = '<p>General guidance, maker-neutral. The transformer nameplate, the maker’s manual, the approved drawings, class rules and the vessel’s procedures always govern – test voltages, limits and intervals come from them.</p>';

  // ---------- Figure 1: vector group Dyn11 ----------
  const F1 = () => { const D = ETO.D, P = (cx, cy, r, h) => [cx + r * Math.sin(h * Math.PI / 6), cy - r * Math.cos(h * Math.PI / 6)].map(v => +v.toFixed(1));
    const [U, V, W] = [0, 4, 8].map(h => P(120, 140, 80, h));
    const [u, v, w] = [11, 3, 7].map(h => P(330, 140, 80, h));
    let clk = `<circle cx="580" cy="140" r="92" fill="none" stroke="var(--line)" stroke-width="2"/>`;
    for (let h = 1; h <= 12; h++) { const [x, y] = P(580, 140, 76, h); clk += D.t(x, y + 5, h, h === 12 || h === 11 ? 'lb' : 'bs'); }
    const [hx, hy] = P(580, 140, 62, 0), [lx, ly] = P(580, 140, 50, 11), [a1x, a1y] = P(580, 140, 36, 11), [a2x, a2y] = P(580, 140, 36, 0);
    const s = D.hs('hv', `<polygon points="${U} ${V} ${W}" fill="none" class="w"/>` + [U, V, W].map(p => D.dot(p[0], p[1])).join('') +
        D.t(U[0], U[1] - 10, 'U (1U)', 'lb') + D.t(V[0], V[1] + 22, 'V (1V)', 'lb') + D.t(W[0], W[1] + 22, 'W (1W)', 'lb')) + D.t(120, 250, 'HV winding – D (delta)', 'bl') +
      D.hs('lv', [u, v, w].map(p => `<line class="w" x1="330" y1="140" x2="${p[0]}" y2="${p[1]}"/>` + D.dot(p[0], p[1])).join('') +
        D.t(u[0] - 6, u[1] - 8, 'u (2U)', 'lb', 'end') + D.t(v[0] + 8, v[1] + 5, 'v (2V)', 'lb', 'start') + D.t(w[0] - 6, w[1] + 16, 'w (2W)', 'lb', 'end')) +
      D.hs('n', D.dot(330, 140) + D.t(342, 158, 'n', 'lb', 'start')) + D.t(330, 250, 'LV winding – y (star), n out', 'bl') +
      D.hs('clk', clk + `<path class="w" style="color:var(--mut)" d="M${a2x} ${a2y}A36 36 0 0 0 ${a1x} ${a1y}"/>` + D.t(+(580 + 54 * Math.sin(-Math.PI / 12)).toFixed(1), +(140 - 54 * Math.cos(Math.PI / 12) + 4).toFixed(1), '30°', 'bs')) +
      D.hs('hh', `<line class="w c3" style="stroke-width:4" x1="580" y1="140" x2="${hx}" y2="${hy}"/>`) +
      D.hs('lh', `<line class="w c2" style="stroke-width:4" x1="580" y1="140" x2="${lx}" y2="${ly}"/>`) + D.dot(580, 140) +
      D.t(580, 254, 'Clock: HV U at 12, LV u at 11', 'bl') +
      D.t(360, 286, 'Dyn11 = HV Delta · LV star (y) · neutral brought out (n) · LV 30° ahead of HV (11 o’clock)', 'bs');
    return ETO.fig({ id: 'tvg', title: 'Vector group Dyn11 – windings and the clock-face phase shift (simplified)', w: 720, h: 300, minw: 580, svg: s,
      keys: {
        hv: ['HV winding – delta (D)', 'Capital letter = HV winding. D = delta, Y = star, Z = zigzag. The triangle shows the HV line-voltage phasors with U at 12 o’clock.'],
        lv: ['LV winding – star (y)', 'Small letter = LV winding. The star shows the LV phase-voltage phasors. In Dyn11 the LV phasor u points to 11 o’clock.'],
        n: ['Neutral brought out (n)', '“n” means the LV star point is brought out to a terminal – needed for a 4-wire system or for neutral earthing / an insulation monitor reference.'],
        clk: ['Clock-face number', 'Each hour = 30°. The HV phasor is the long hand at 12; the number is where the LV phasor (short hand) points. 0 = in phase, 6 = 180°, 11 = LV 30° ahead of HV, 1 = LV 30° behind HV.'],
        hh: ['HV reference (long hand)', 'The HV phasor of phase U, always at 12 o’clock.'],
        lh: ['LV phasor (short hand)', 'The LV phasor of phase u – at 11 o’clock for Dyn11.'] } }); };

  // ---------- Figure 2: parallel operation ----------
  const F2 = () => { const D = ETO.D, tx = (x, n) => D.dot(x, 50) + D.brk(x, 50, 110, 'cb') + D.w(`${x},110 ${x},125`) + D.tx(x, 145, n, 'tx') + D.w(`${x},165 ${x},190`) + D.brk(x, 190, 250, 'cb') + D.w(`${x},250 ${x},270`) + D.dot(x, 270);
    const chk = [['vg', 'Same vector group'], ['rt', 'Same ratio and tap'], ['z', 'Similar % impedance'], ['sz', 'Size ratio limited'], ['ps', 'Same phase sequence']];
    const s = D.bush(60, 640, 50, 'hvb') + D.t(60, 38, 'HV bus', 'lb', 'start') + D.bush(60, 640, 270, 'lvb') + D.t(60, 296, 'LV bus (common)', 'lb', 'start') +
      tx(170, 'T1') + tx(530, 'T2') +
      `<rect class="blk" x="262" y="92" width="176" height="146" rx="10"/>` + D.t(350, 114, 'Before paralleling', 'bl') +
      chk.map(([k, t], i) => D.hs(k, `<rect class="hit" x="268" y="${124 + 21 * i}" width="164" height="20"/>` + D.t(278, 139 + 21 * i, '✓ ' + t, 'bs', 'start'))).join('');
    return ETO.fig({ id: 'tpa', title: 'Two transformers in parallel – what must match (tap each condition)', w: 700, h: 310, minw: 560, svg: s,
      keys: {
        hvb: ['HV bus', 'Both transformers are fed from the same HV supply.'],
        lvb: ['LV bus', 'Both secondaries connect to the same LV bus – they share the load.'],
        cb: ['Breakers', 'HV and LV breakers of each transformer. Interlocks or procedures decide when parallel operation is allowed – some plants are designed never to parallel.'],
        tx: ['Transformer', 'Read the nameplate of each unit: ratio, vector group, % impedance, rating, tap position.'],
        vg: ['Same vector group (phase displacement)', 'Essential. Different phase shifts (e.g. Dyn11 with Dyn1) put the secondaries 60° apart – closing the LV breaker is a short circuit.'],
        rt: ['Same ratio and tap position', 'A different secondary voltage drives a circulating current between the two transformers even with no load – it heats both and wastes capacity.'],
        z: ['Similar % impedance', 'Load divides inversely to impedance: the unit with the lower % impedance takes more than its share and overloads first. The full combined rating is only available when the impedances are equal.'],
        sz: ['Size ratio limited', 'Units of very different ratings share badly. A common rule of thumb limits the power ratio to about 1:2 – a guide, not a rule; Schneider Electric advises against a ratio of two or more.'],
        ps: ['Same phase sequence', 'Phase sequence at the LV terminals must match before the first parallel connection (check after any reconnection or cable work).'] } }); };

  // ---------- Figure 3: inrush stepper ----------
  const F3 = () => { const D = ETO.D, x0 = 70, cyc = 150, A = 40, R = 25, S = 55, Z = 135, IZ = 300, tau = 3 * cyc;
    const pts = f => { const a = []; for (let x = 0; x <= 620; x += 4) a.push(`${x0 + x},${(f(x)).toFixed(1)}`); return a.join(' '); };
    const w = x => 2 * Math.PI * x / cyc;
    const fluxN = x => Z + A * Math.cos(w(x)), fluxO = x => (R + A) * Math.exp(-x / tau) - A * Math.cos(w(x));
    const cur = x => { const f = fluxO(x); return IZ - (f > S ? (f - S) * 1.6 : 0); };
    const s = `<line class="ax" x1="${x0}" y1="${Z}" x2="${x0 + 630}" y2="${Z}"/><line class="ax" x1="${x0}" y1="24" x2="${x0}" y2="185"/>` + D.t(x0 - 8, 32, 'flux', 'lb', 'end') + D.t(x0 + 634, Z + 4, 't', 'bs', 'start') +
      `<line class="ax" x1="${x0}" y1="${IZ}" x2="${x0 + 630}" y2="${IZ}"/><line class="ax" x1="${x0}" y1="205" x2="${x0}" y2="${IZ}"/>` + D.t(x0 - 8, 214, 'current', 'lb', 'end') + D.t(x0 + 634, IZ + 4, 't', 'bs', 'start') +
      D.hs('sw', `<line class="w" style="color:var(--mut)" x1="${x0}" y1="190" x2="${x0}" y2="200"/>`) + D.t(x0 + 4, 198, 'switch on', 'bs', 'start') +
      `<g data-v="r">${D.hs('res', `<circle class="flt" cx="${x0}" cy="${Z - R}" r="5"/>` + D.t(x0 + 10, Z - R + 4, 'residual flux', 'bs', 'start'))}</g>` +
      `<g data-v="n">${D.hs('nf', `<polyline class="crv c3" points="${pts(x => fluxN(x))}"/>` + D.t(x0 + 300, Z + A + 18, 'normal flux – symmetrical', 'bs'))}</g>` +
      `<g data-v="s">${D.hs('sat', `<line x1="${x0}" y1="${Z - S}" x2="${x0 + 630}" y2="${Z - S}" stroke="var(--mut)" stroke-width="1.6"/>` + D.t(x0 + 626, Z - S - 6, 'saturation', 'bs', 'end'))}</g>` +
      `<g data-v="o">${D.hs('of', `<polyline class="crv c2" points="${pts(x => Z - fluxO(x))}"/>` + D.t(x0 + 160, 30, 'flux offset + residual', 'bs', 'start'))}</g>` +
      `<g data-v="i">${D.hs('in', `<polyline class="crv" style="stroke:#dc2626" points="${pts(cur)}"/>` + D.t(x0 + 96, 214, 'inrush peaks', 'bs', 'start'))}</g>` +
      `<g data-v="d">${D.hs('dec', D.pa(`${x0 + 120},236 ${x0 + 470},284`) + D.t(x0 + 470, 270, 'decays', 'bs', 'start'))}</g>`;
    return ETO.fig({ id: 'tir', title: 'Magnetising inrush on energising – how it happens (qualitative)', w: 730, h: 320, minw: 580, svg: s,
      steps: [
        { t: 'Before switching on', d: 'The core can keep residual (remanent) flux from the last time it was switched off.', show: ['r'] },
        { t: 'Normal: symmetrical flux', d: 'In steady operation the flux swings symmetrically around zero, below the saturation level – only a small magnetising current flows.', show: ['r', 'n', 's'] },
        { t: 'Unfavourable switching instant', d: 'The flux starts from the residual value and, depending on the point on the voltage wave, gets a DC offset. Offset plus residual can push the peak flux far above the saturation level.', show: ['r', 's', 'o'] },
        { t: 'Inrush current', d: 'Each time the core saturates, the winding draws a large, one-sided current peak. Inrush is rich in the 2nd harmonic. Its size depends on the switching instant and the residual flux – it can be many times rated current.', show: ['r', 's', 'o', 'i'] },
        { t: 'Decay', d: 'Winding and system resistance damp the DC offset, so the peaks shrink over cycles to seconds. Meanwhile the breaker instantaneous trip must ride through, and on a ship the generators see a voltage dip.', show: ['r', 's', 'o', 'i', 'd'] }],
      keys: {
        sw: ['Switching instant', 'Breaker closes and the transformer is energised (secondary open or lightly loaded).'],
        res: ['Residual flux', 'Flux left in the core after de-energising. One patent cites residual flux up to 80–90 % of rated flux.'],
        nf: ['Normal flux', 'Symmetrical flux in steady operation – below saturation.'],
        sat: ['Saturation level', 'Above this flux the core saturates and the magnetising current rises very steeply.'],
        of: ['Offset flux', 'Residual flux plus a decaying DC offset set by the point on the voltage wave at switch-on.'],
        in: ['Inrush current', 'Short, one-sided current peaks each cycle while the core is saturated.'],
        dec: ['Decay', 'The offset decays with the circuit time constant; larger transformers take longer.'] } }); };

  // ---------- Figure 4: IR and ratio test connections ----------
  const F4 = () => { const D = ETO.D, HV = [320, 380, 440], LV = [310, 360, 410, 450];
    const term = (x, y, lab, up) => `<line class="w" x1="${x}" y1="${up ? y + 5 : y - 5}" x2="${x}" y2="${up ? 90 : 210}"/><circle class="sym" cx="${x}" cy="${y}" r="5"/>` + D.t(x + 9, y + 4, lab, 'bs', 'start');
    const lead = (pts, dots = []) => D.w(pts, '', 'c3') + dots.map(([x, y]) => D.dot(x, y)).join('');
    const hvLink = `<polyline class="w" points="${HV[0]},60 ${HV[2]},60"/>` + HV.map(x => `<line class="w" x1="${x}" y1="60" x2="${x}" y2="73"/>` + D.dot(x, 60)).join('');
    const lvLink = `<polyline class="w" points="${LV[0]},240 ${LV[3]},240"/>` + LV.map(x => `<line class="w" x1="${x}" y1="227" x2="${x}" y2="240"/>` + D.dot(x, 240)).join('');
    const s = D.box(280, 90, 200, 120, 'Transformer', 'isolated · earthed · tagged', 'tr', '', 'neu') +
      D.hs('hvt', ['U', 'V', 'W'].map((l, i) => term(HV[i], 78, l, true)).join('')) + D.hs('lvt', ['u', 'v', 'w', 'n'].map((l, i) => term(LV[i], 222, l, false)).join('')) +
      D.hs('tank', D.w('480,150 500,150') + `<circle class="sym" cx="505" cy="150" r="5"/>` + D.w('505,155 505,166') + D.earth(505, 166) + D.t(512, 134, 'tank / frame', 'bs', 'start')) +
      `<g data-v="lk">${D.hs('lk', hvLink + lvLink)}</g>` +
      `<g data-v="ir">${D.box(40, 105, 140, 80, 'Insulation tester', 'DC test voltage', 'irt', '', 'alt') + D.t(186, 121, 'L', 'bs', 'start') + D.t(186, 161, 'E', 'bs', 'start')}</g>` +
      `<g data-v="tt">${D.box(40, 105, 140, 80, 'Ratio tester', 'TTR, 3-phase', 'ttr', '', 'alt') + D.t(186, 121, 'HV', 'bs', 'start') + D.t(186, 161, 'LV', 'bs', 'start')}</g>` +
      `<g data-v="a">${lead('180,125 230,125 230,60 320,60')}${lead('180,165 196,165 196,270 310,270 310,240')}</g>` +
      `<g data-v="b">${lead('180,125 230,125 230,60 320,60')}${lead('180,165 196,165 196,295 560,295 560,150 510,150')}${D.w('450,240 470,240') + D.earth(470, 240)}</g>` +
      `<g data-v="c">${lead('180,125 230,125 230,258 310,258 310,240')}${lead('180,165 196,165 196,295 560,295 560,150 510,150')}${D.w('440,60 492,60') + D.earth(492, 60)}</g>` +
      `<g data-v="t">${D.hs('tl', lead('180,125 230,125 230,48 440,48', [[320, 48], [380, 48]]) + HV.map(x => D.w(`${x},48 ${x},73`, '', 'c3')).join('') +
        lead('180,165 196,165 196,270 410,270', [[310, 270], [360, 270]]) + LV.slice(0, 3).map(x => D.w(`${x},270 ${x},227`, '', 'c3')).join(''))}</g>`;
    return ETO.fig({ id: 'tts', title: 'Insulation resistance and ratio test – connections (simplified)', w: 640, h: 310, minw: 540, svg: s,
      steps: [
        { t: 'IR test: HV to LV', d: 'Transformer isolated on both sides, proven dead, earthed and tagged. All HV terminals linked together, all LV terminals (including n) linked together. Test HV to LV with the DC voltage and duration given by the maker / procedure; record the reading and the winding temperature.', show: ['lk', 'ir', 'a'] },
        { t: 'IR test: HV to earth', d: 'HV winding to tank / frame, with the LV winding earthed (as the procedure states). A polarisation index (10-min / 1-min reading) may be required.', show: ['lk', 'ir', 'b'] },
        { t: 'IR test: LV to earth', d: 'LV winding to tank / frame, with the HV winding earthed. After each test the winding is discharged (most testers do this) and earthed before the leads are touched.', show: ['lk', 'ir', 'c'] },
        { t: 'Ratio test', d: 'Links removed. A ratio tester applies a low voltage to the HV winding and measures the LV side: ratio, phase displacement (vector group check) and excitation current per phase, on every tap. Compare with the nameplate and earlier results.', show: ['tt', 't'] }],
      keys: {
        tr: ['Transformer under test', 'Isolated on HV and LV sides (and any back-feed, e.g. from a parallel unit or generator), proven dead, earthed and tagged under a permit.'],
        hvt: ['HV terminals U V W', 'Linked together for insulation tests so the whole winding is tested at once.'],
        lvt: ['LV terminals u v w n', 'Linked together for insulation tests, including the neutral (disconnect the neutral earth link if the procedure requires).'],
        tank: ['Tank / frame earth', 'The “earth” side of the HV–E and LV–E tests.'],
        lk: ['Shorting links', 'Temporary links across the terminals of each winding – removed after the insulation tests.'],
        irt: ['Insulation tester', 'DC insulation tester (megohmmeter). Test voltage, duration and acceptance values from the maker / procedure; compare readings corrected to the same temperature.'],
        ttr: ['Ratio tester (TTR)', 'Low-voltage instrument that measures turns ratio, phase displacement and excitation current – safe on a de-energised transformer.'],
        tl: ['Ratio test leads', 'HV leads to U V W, LV leads to u v w. Follow the tester’s connection diagram for the vector group.'] } }); };

  const S = [
    ['overview', '🔄', 'Overview', () =>
      `<p>Transformers on board step voltage between the systems: HV to LV power on HV ships, 440 / 230 V for lighting and small power, supply to propulsion and thruster drives, isolation for special circuits, and small control and instrument transformers. They are simple and reliable – but energising, paralleling and testing them needs care.</p>` +
      H('In this guide') + L([
        'Types, standards, cooling codes and the nameplate.',
        'Vector groups and what must match before two transformers run in parallel.',
        'Inrush current on energising and the protection of transformers.',
        'Insulation, ratio and winding-resistance tests, oil analysis and routine checks.']) +
      H('Related pages') + L([
        `Calculations – currents, loading, taps, regulation, temperature rise, losses, impedance, short-circuit current and inrush: ${A('transformer.html', 'Transformer Calculations')}.`,
        `HV switchgear and safety: ${A('hvsystems.html', 'High-Voltage Systems')}. Protection settings: ${A('protrelays.html', 'Protection Relays & Coordination')}.`]) + NOTE
    ],
    ['types', '🏷️', 'Types, cooling & nameplate', () =>
      TB(['Type', 'Use on board', 'Standard (examples)'], [
        ['Power / distribution transformer', 'HV/LV main transformers, 440/230 V lighting and small-power transformers, propulsion and thruster drive transformers', 'IEC 60076 series; ships: IEC 60092-303'],
        ['Dry-type transformer', 'Indoor units with no oil – cast resin or impregnated windings, air cooled', 'IEC 60076-11'],
        ['Oil-immersed transformer', 'Larger units; oil insulates and cools; may have a conservator, gas / oil relay and pressure relief', 'IEC 60076 series'],
        ['Isolating / safety isolating transformer', 'Galvanic separation of a circuit, e.g. special sockets, workshop and control supplies', 'IEC 61558-2-4 / 61558-2-6'],
        ['Instrument transformer (CT / VT)', 'Feed protection relays and meters', 'IEC 61869-2 (CT), IEC 61869-3 (VT)']]) +
      H('IEC 60092-303 (ships)') + L([
        'IEC 60092-303:2023 “Power transformers and reactors” applies to ship transformers up to 36 kV – single-phase above 1 kVA and three-phase above 5 kVA, unless special requirements are specified. It does not cover instrument transformers (IEC 61869).',
        'The 2023 edition added requirements on environmental conditions, load harmonic currents, special applications such as propulsion transformers, and transformers for essential services.']) +
      H('Cooling codes') + TB(['Code', 'Meaning'], [
        ['ONAN', 'Oil (mineral), Natural internal circulation, Air external, Natural convection'],
        ['ONAF', 'As ONAN but with Forced air (fans) – a higher rating with the fans running'],
        ['AN / AF (dry type)', 'Air Natural / Air Forced (fans) – dry-type units are often rated for both, the AF rating being higher']]) +
      L(['Oil-immersed four-letter codes: letters 1–2 = internal medium and its circulation, letters 3–4 = external medium and its circulation.']) +
      H('Redundancy') + L([
        'Where the ship’s service supply passes through transformers, rules usually require more than one: e.g. US 46 CFR 111.10-9 requires at least two independent transformers, with the remaining ones able to supply the ship-service loads when the largest is out of service.',
        'UK MCA guidance: where transformers supply services essential for safety, an alternative supply (another transformer, a rectifier or a generator) should be available. Check the vessel’s class rules for the exact requirement.']) +
      H('Nameplate – what to read') + L([
        'Rated power (kVA), rated voltages and currents, frequency, number of phases.',
        'Vector group, short-circuit impedance (%), tap range and positions.',
        'Cooling code, insulation / temperature class, ambient rating, mass, serial number and year.']) + NOTE
    ],
    ['vector', '🕐', 'Vector groups & paralleling', () =>
      F1() + H('Reading a vector group') + L([
        'First letter (capital) = HV winding: D delta, Y star, Z zigzag. Second letter (small) = LV winding: d, y, z. “N” / “n” = neutral brought out.',
        'The number is the phase displacement in “clock hours” of 30° each (IEC 60152): the HV phasor at 12, the number tells where the LV phasor points.',
        'Examples: Dyn11 – LV 30° ahead of HV; Dyn1 – LV 30° behind; Yyn0 – no shift; Dd0 – no shift.',
        'Measure the phase displacement with a ratio tester or, on a live system, compare HV and LV phase angles with a suitable instrument – never assume after a rewind or reconnection.']) +
      F2() + H('Parallel operation – checklist') + L([
        '<b>Vector group / phase displacement</b> must be the same – otherwise the secondaries are out of phase and closing is a short circuit.',
        '<b>Voltage ratio and tap position</b> the same – a difference drives a circulating current with no load.',
        '<b>% impedance</b> similar – load shares inversely to impedance; the lower-impedance unit overloads first.',
        '<b>Ratings</b> not too different – a rule of thumb limits the ratio to about 1:2 (IEC 60076-8 is the application guide on parallel operation).',
        '<b>Phase sequence</b> checked before the first parallel connection.',
        'Paralleling also raises the fault level on the LV bus – check that switchgear short-circuit ratings and protection allow it (approved design).']) + NOTE
    ],
    ['inrush', '🌊', 'Inrush & protection', () =>
      F3() + H('Why it matters on board') + L([
        'Inrush magnitude depends on the point on the voltage wave and the residual flux – one study gives a range of about 0.05 to 20 times rated (per-unit) current.',
        'The upstream breaker’s instantaneous trip can operate on energising – check the setting against the expected inrush peak with the inrush calculator on the Transformer Calculations page.',
        'Energising a large transformer from a few generators causes a voltage dip – make sure enough generators are online (PMS / procedure).',
        'Mitigation where designed: point-on-wave switching, pre-magnetising, sequential energising, a short time delay on the instantaneous trip.']) +
      H('Transformer protection (typical)') + TB(['Protection', 'Purpose'], [
        ['Overcurrent and short circuit (50 / 51)', 'Primary-side breaker / relay – overload and fault protection'],
        ['Earth fault (50N / 51N, 64)', 'Earth faults in the winding or cables – depends on the system earthing'],
        ['Differential (87T)', 'Larger units – compares primary and secondary currents. Uses 2nd-harmonic restraint (typical settings around 15–20 % of fundamental) so it does not trip on inrush'],
        ['Winding temperature', 'Dry type: PT100 or PTC sensors in the windings with alarm and trip; oil type: oil and winding temperature indicators'],
        ['Gas / oil relay and pressure relief', 'Oil-immersed units with conservator: gas build-up or oil surge from an internal fault']]) +
      `<p>Settings and coordination: ${A('protrelays.html', 'Protection Relays & Coordination')}.</p>` + NOTE
    ],
    ['test', '🧪', 'Testing & maintenance', () =>
      F4() + H('Tests the ETO meets') + TB(['Test', 'What it shows'], [
        ['Insulation resistance (HV–LV, HV–E, LV–E)', 'Moisture, dirt and insulation damage. Compare with earlier readings at the same temperature; polarisation index if required'],
        ['Turns ratio and phase displacement', 'Shorted turns, wrong tap, wrong connection or vector group – measured on every tap'],
        ['Winding resistance', 'Loose connections, tap-changer contact problems, broken strands – all phases, all taps, temperature-corrected'],
        ['Thermography (in service)', 'Hot connections and terminals, blocked cooling – under load'],
        ['Dissolved gas analysis (oil type)', 'Internal faults from the gases in the oil: partial discharge, low / high energy discharges, thermal faults – interpreted per IEC 60599'],
        ['Oil tests (oil type)', 'Oil condition – e.g. breakdown voltage and moisture – per the maker / oil laboratory']]) +
      H('Routine checks') + L([
        'Temperature indicators and alarms working; fans start at the set temperature (AF units).',
        'Dry type: keep windings and ducts free of dust and oil mist; check for tracking marks and cracks in cast resin.',
        'Oil type: oil level, leaks, breather / silica gel colour, gas relay free of gas.',
        'Connections tight (thermography under load); enclosure, earthing and ventilation in good order; no stores near the transformer.',
        'Tap position recorded and matching the parallel unit.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'Where every transformer on board is, what it feeds, and how to isolate it from both sides (including back-feed from a parallel unit).',
        'How to read the nameplate: ratio, vector group, % impedance, cooling code, taps.',
        'What must match before paralleling – vector group, ratio and tap, impedance, phase sequence – and whether the design allows paralleling at all.',
        'Why energising causes inrush and a voltage dip, and how many generators should be online first.',
        'The protection on each transformer and what its alarms and trips mean.',
        'How to do IR, ratio and winding-resistance tests safely, and to compare results with earlier records at the same temperature.',
        'For oil units: DGA and oil test results, and the gas relay.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>The standards and public pages used to check the facts in this guide. Most standards are paid documents – the links go to official or reference pages. Links open in a new tab; pages can move or change.</p>' +
      `<ol class="srcs">${SRC.map(([t, u]) => `<li>${X(u, t)}</li>`).join('')}</ol>`
    ]
  ];
  const SRC = [
    ['IEC – IEC 60092-303:2023 Electrical installations in ships – Power transformers and reactors', 'https://webstore.iec.ch/publication/68959'],
    ['IEC – IEC 60076-11:2018 Power transformers – Dry-type transformers', 'https://webstore.iec.ch/publication/29711'],
    ['IEC – IEC 60076-8 Power transformers – Application guide (parallel operation)', 'https://webstore.iec.ch/publication/606'],
    ['IEC 60076-1 Power transformers – General (overview article)', 'https://electrical-engineering-portal.com/guide-to-transformer-specification-compliance-iec-60076-part-1'],
    ['Vector group (Wikipedia)', 'https://en.wikipedia.org/wiki/Vector_group'],
    ['IEC 60152 – identification by means of hour numbers (preview)', 'https://www.vde-verlag.de/iec-normen/preview-pdf/info_iec60152{ed2.0}b.pdf'],
    ['Schneider Electric FAQ – conditions for parallel operation of transformers', 'https://www.se.com/sa/en/faqs/FA338405'],
    ['A. Eberle – parallel operation of transformers (power ratio rule of thumb)', 'https://www.a-eberle.de/en/?p=21970'],
    ['Maddox – transformer cooling classes', 'https://www.maddox.com/resources/articles/transformer-cooling-classes'],
    ['SEL – transformer inrush and harmonic restraint (technical paper)', 'https://selinc.com/api/download/102550'],
    ['Basler – comparison of harmonic restraint methods', 'https://www.basler.com/resource-hub/technical-paper/ComparisonOfHarmonicRestraint.pdf'],
    ['Wits University – reducing differential blocking time during inrush (thesis)', 'https://wiredspace.wits.ac.za/bitstreams/7af0b72e-75f6-477d-9370-b36d9863b7e5/download'],
    ['US patent 6483680 – magnetising inrush restraint (residual flux)', 'https://patents.google.com/patent/US6483680'],
    ['IEC 60599:2022 – interpretation of dissolved gas analysis', 'https://standards.iteh.ai/catalog/standards/iec/3cee3dc4-42d7-4022-bab4-4c1df882be63/iec-60599-2022'],
    ['IEC – IEC 61869-1 Instrument transformers – General requirements', 'https://webstore.iec.ch/publication/34049'],
    ['IEC 61558-2-4 – isolating transformers (BSI listing)', 'https://knowledge.bsigroup.com/products/safety-of-transformers-reactors-power-supply-units-and-combinations-thereof-particular-requirements-and-tests-for-isolating-transformers-and-power-supply-units-incorporating-isolating-transformers-for-general-applications-1'],
    ['UK MCA – instructions for surveyors, electrical installations (chapter 12)', 'https://assets.publishing.service.gov.uk/media/5a7c2e15e5274a25a9140fa9/msis34_chap_12_2008_itos_rev1.01.pdf'],
    ['46 CFR 111.10-9 – Ship’s service supply transformers; two required', 'https://www.law.cornell.edu/cfr/text/46/111.10-9']
  ];
  ETO.page({
    title: 'Transformers (Guide)', icon: '🔄', accent: '#b45309',
    subtitle: 'Shipboard transformers: types, cooling codes and nameplate, vector groups and parallel operation, inrush and protection, insulation and ratio testing, oil analysis and routine maintenance.',
    refs: ['IEC 60076', 'IEC 60092-303', 'IEC 60076-11', 'IEC 61869', 'IEC 60599'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
