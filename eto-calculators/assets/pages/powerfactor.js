(function () {
  const { R, lvl, S3 } = ETO;
  const deg = x => x * 180 / Math.PI;
  ETO.page({
    title: 'Power Factor Calculations', icon: '📐', accent: '#db2777',
    subtitle: 'kW, kVAR, kVA and power factor – correction, measurement and combined loads.',
    refs: ['IEC 60831', 'IEC 60092-301'],
    calcs: [
      {
        fig: () => { const D = ETO.D; const L = (x1, y1, x2, y2, c) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="5" stroke-linecap="round"/><line class="hit" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="transparent" stroke-width="22"/>`;
return ETO.fig({ id: 'cpt', title: 'Power triangle – P, Q, S and the angle φ', w: 860, h: 290, minw: 560,
  svg: D.hs('p', L(200, 250, 520, 250, '#2563eb') + D.t(360, 278, 'P – active power (kW)', 'bl')) +
    D.hs('q', L(520, 250, 520, 10, '#d97706') + D.t(536, 136, 'Q – reactive power (kVAR)', 'bl', 'start')) +
    D.hs('s', L(200, 250, 520, 10, 'var(--ink-2)') + D.t(336, 116, 'S – apparent power (kVA)', 'bl', 'end')) +
    D.hs('phi', `<path d="M270 250A70 70 0 0 0 256 208" fill="none" stroke="var(--ink-2)" stroke-width="2"/>` + D.t(280, 236, 'φ', 'bl', 'start')) +
    `<rect x="504" y="234" width="16" height="16" fill="none" stroke="var(--mut)" stroke-width="1.5"/>` +
    D.t(30, 60, 'PF = cos φ = P / S', 'lb', 'start') + D.t(30, 82, 'S² = P² + Q²', 'lb', 'start') + D.t(30, 104, 'Q = P · tan φ', 'lb', 'start') + D.t(30, 140, 'Drawn to the calculator default:', 'bs', 'start') + D.t(30, 156, 'P 400 kW, Q 300 kVAR, S 500 kVA', 'bs', 'start') + D.t(30, 172, 'PF 0.8, φ ≈ 36.9°', 'bs', 'start'),
  keys: {
    p: ['P – active power (kW)', 'The power that does work (shaft power, heat). Measured with a wattmeter or the switchboard kW meter.'],
    q: ['Q – reactive power (kVAR)', 'Magnetising power for motors and transformers. It loads generators and cables but does no work. Inductive loads draw lagging kVAR; capacitors supply it.'],
    s: ['S – apparent power (kVA)', 'What the generator, transformer and cable must carry: S = √3 · V · I. Ratings are in kVA because current heats the windings whatever the PF.'],
    phi: ['Angle φ', 'Angle between voltage and current. PF = cos φ: a smaller angle means a higher PF and less current for the same kW.'] } }); },
        id: 'tri', icon: '📐', title: 'Power triangle', desc: 'Enter any two quantities to get the rest.',
        formula: 'S² = P² + Q²    PF = P/S    Q = P·tanφ',
        inputs: [
          { k: 'm', l: 'Known values', opts: [['kwpf', 'kW + PF'], ['kwkvar', 'kW + kVAR'], ['kwkva', 'kW + kVA'], ['kvapf', 'kVA + PF'], ['kvakvar', 'kVA + kVAR']], v: 'kwpf' },
          { k: 'kw', l: 'Active power', u: 'kW', v: 400, min: 0, show: v => ['kwpf', 'kwkvar', 'kwkva'].includes(v.m) },
          { k: 'kva', l: 'Apparent power', u: 'kVA', v: 500, min: 0.001, show: v => ['kwkva', 'kvapf', 'kvakvar'].includes(v.m) },
          { k: 'kvar', l: 'Reactive power', u: 'kVAR', v: 300, min: 0, show: v => ['kwkvar', 'kvakvar'].includes(v.m) },
          { k: 'pf', l: 'Power factor', v: 0.8, min: 0.01, max: 1, step: 0.01, show: v => ['kwpf', 'kvapf'].includes(v.m) }
        ],
        run: v => {
          let p, q, s;
          switch (v.m) {
            case 'kwpf': p = v.kw; s = p / v.pf; q = Math.sqrt(s * s - p * p); break;
            case 'kwkvar': p = v.kw; q = v.kvar; s = Math.hypot(p, q); break;
            case 'kwkva': p = v.kw; s = v.kva; if (p > s) throw new Error('kW cannot exceed kVA'); q = Math.sqrt(s * s - p * p); break;
            case 'kvapf': s = v.kva; p = s * v.pf; q = Math.sqrt(s * s - p * p); break;
            default: s = v.kva; q = v.kvar; if (q > s) throw new Error('kVAR cannot exceed kVA'); p = Math.sqrt(s * s - q * q);
          }
          if (!(s > 0)) throw new Error('Enter non-zero power values');
          const pf = p / s;
          return { results: [R('Power factor', pf, '', 3, lvl(1 - pf, 0.15, 0.25), true), R('Active power P', p, 'kW'), R('Reactive power Q', q, 'kVAR'), R('Apparent power S', s, 'kVA'), R('Angle φ', deg(Math.acos(pf)), '°', 1), R('tan φ', p > 0 ? q / p : 'n/a', '', 3)] };
        }
      },
      {
        fig: () => { const D = ETO.D; const L = (x1, y1, x2, y2, c, d) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="5" stroke-linecap="round" ${d ? 'stroke-dasharray="9 7"' : ''}/><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="transparent" stroke-width="22"/>`;
return ETO.fig({ id: 'cpc', title: 'PF correction – capacitors supply part of Q, P stays the same', w: 860, h: 280, minw: 560,
  svg: D.hs('p', L(160, 240, 560, 240, '#2563eb') + D.t(360, 266, 'P (kW) – unchanged', 'bl')) +
    `<g data-v="a">` + D.hs('s1', L(160, 240, 560, 30, 'var(--ink-2)') + D.t(330, 120, 'S1 before', 'bl', 'end')) + D.hs('q1', L(560, 240, 560, 30, '#d97706') + D.t(560, 18, 'Q1 – load kVAR', 'lb')) + `</g>` +
    `<g data-v="b">` + D.hs('qc', L(586, 30, 586, 150, '#16a34a') + `<polyline class="ar c1" points="586,40 586,146" marker-end="url(#ah)"/>` + D.t(602, 96, 'Qc – capacitor kVAR', 'lb', 'start')) +
      D.hs('s2', L(160, 240, 560, 150, '#16a34a') + D.t(420, 214, 'S2 after – smaller', 'lb')) + D.t(576, 176, 'Q2 = Q1 − Qc', 'lb', 'start') + `</g>` +
    D.t(30, 30, 'Qc = P × (tan φ1 − tan φ2)', 'lb', 'start'),
  steps: [
    { t: 'Before correction', d: 'The load draws P and Q1 from the generator; S1 (and the current) is large because the PF is low.', show: ['a'] },
    { t: 'Capacitor bank added', d: 'The capacitors supply Qc locally, so the supply only carries Q2 = Q1 − Qc. P is unchanged; S and the line current fall. Do not over-correct – a leading PF can cause AVR instability.', show: ['a', 'b'] }],
  keys: {
    p: ['P – active power', 'The capacitor bank does not change the kW taken by the load.'],
    s1: ['S1 – before', 'Apparent power at the existing PF.'],
    q1: ['Q1 – load kVAR', 'Lagging reactive power of the load (motors, transformers).'],
    qc: ['Qc – capacitor bank', 'Leading kVAR from the bank: Qc = P × (tan φ1 − tan φ2). With VFDs and generators use detuned reactors.'],
    s2: ['S2 – after', 'Smaller apparent power at the target PF – less current in the cables and generator.'] } }); },
        id: 'pfc', icon: '🔧', title: 'PF correction capacitors', desc: 'Capacitor bank needed to raise power factor; gives kVAR, µF per phase and current reduction.',
        formula: 'Qc = P × (tanφ1 − tanφ2)    C(Δ) = Qc / (3·ω·V²)    C(Y) = Qc / (ω·V²)',
        inputs: [
          { k: 'p', l: 'Load', u: 'kW', v: 400, min: 0.01 },
          { k: 'pf1', l: 'Existing PF', v: 0.75, min: 0.1, max: 1, step: 0.01 },
          { k: 'pf2', l: 'Target PF', v: 0.95, min: 0.1, max: 1, step: 0.01 },
          { k: 'v', l: 'Line voltage', u: 'V', v: 440, min: 1 },
          { k: 'f', l: 'Frequency', u: 'Hz', v: 60, min: 1 }
        ],
        run: v => {
          const t1 = Math.tan(Math.acos(v.pf1)), t2 = Math.tan(Math.acos(v.pf2)), qc = v.p * (t1 - t2), w = 2 * Math.PI * v.f;
          if (qc <= 0) return { results: [R('Capacitor bank', 0, 'kVAR', 1, 'ok', true), R('Existing PF', v.pf1, '', 3), R('Target PF', v.pf2, '', 3)], verdict: { s: 'info', t: 'No correction needed – the target PF must be higher than the existing PF. (Adding capacitors here would only push the PF towards leading.)' } };
          const s1 = v.p / v.pf1, s2 = v.p / v.pf2;
          return { results: [R('Capacitor bank', qc, 'kVAR', 1, qc < 0 ? 'warn' : null, true), R('C per phase (delta)', qc * 1000 / (3 * w * v.v * v.v) * 1e6, 'µF', 1), R('C per phase (star)', qc * 1000 / (w * v.v * v.v) * 1e6, 'µF', 1),
            R('Capacitor line current', qc * 1000 / (S3 * v.v), 'A'), R('Current before', s1 * 1000 / (S3 * v.v), 'A'), R('Current after', s2 * 1000 / (S3 * v.v), 'A'), R('kVA saved', s1 - s2, 'kVA')],
            verdict: qc < 0 ? { s: 'warn', t: 'Target PF is lower than existing PF – no correction needed.' } : { s: 'info', t: 'Choose the next standard bank/stage size. On vessels with VFDs and generators, use detuned reactors and avoid over-correction (leading PF can cause AVR instability).' } };
        }
      },
      {
        fig: () => { const D = ETO.D; const W = (x, y, k, n) => D.hs(k, `<rect class="sym" x="${x - 34}" y="${y - 14}" width="68" height="28" rx="5"/>` + D.t(x, y + 5, n, 'bl'));
return ETO.fig({ id: 'cww', title: 'Two-wattmeter method – connections (any 3-wire load)', w: 860, h: 260, minw: 600,
  svg: D.t(40, 50, 'L1', 'lb', 'end') + D.t(40, 135, 'L2', 'lb', 'end') + D.t(40, 220, 'L3', 'lb', 'end') +
    D.w('50,45 266,45') + D.w('334,45 700,45') + D.w('50,130 700,130') + D.w('50,215 486,215') + D.w('554,215 700,215') +
    W(300, 45, 'w1', 'W1') + W(520, 215, 'w2', 'W2') +
    D.hs('v1', D.w('300,59 300,130', '', 'dsh') + D.dot(300, 130)) + D.t(310, 100, 'voltage coil L1–L2', 'bs', 'start') +
    D.hs('v2', D.w('520,201 520,130', '', 'dsh') + D.dot(520, 130)) + D.t(530, 170, 'voltage coil L3–L2', 'bs', 'start') +
    D.t(300, 26, 'current coil in L1', 'bs') + D.t(520, 248, 'current coil in L3', 'bs') +
    D.box(700, 30, 140, 200, 'Load', '3-wire', 'ld') + D.t(150, 175, 'P = W1 + W2', 'lb') + D.t(150, 195, 'Q = √3 (W1 − W2) – balanced only', 'lb'),
  keys: {
    w1: ['Wattmeter W1', 'Current coil in series with L1; voltage coil between L1 and L2.'],
    w2: ['Wattmeter W2', 'Current coil in series with L3; voltage coil between L3 and L2.'],
    v1: ['Voltage coil W1', 'Connected L1 to L2 – the line without a current coil is the common reference.'],
    v2: ['Voltage coil W2', 'Connected L3 to L2.'],
    ld: ['Load', 'P = W1 + W2 holds for any 3-wire load, balanced or not. Q = √3 (W1 − W2) and the PF need a balanced load. If one wattmeter reads negative (PF < 0.5), enter it as negative.'] } }); },
        id: 'ww', icon: '🧮', title: 'Two-wattmeter method', desc: 'Total 3-phase power from two wattmeter readings (any 3-wire load); Q and PF assume a balanced load.',
        formula: 'P = W1 + W2    Q = √3 (W1 − W2)    PF = cos(atan(Q/P))',
        inputs: [{ k: 'w1', l: 'Wattmeter W1', u: 'kW', v: 250 }, { k: 'w2', l: 'Wattmeter W2', u: 'kW', v: 120 }],
        run: v => {
          const p = v.w1 + v.w2, q = S3 * (v.w1 - v.w2), pf = Math.cos(Math.atan2(q, p));
          return { results: [R('Total power P', p, 'kW', 2, null, true), R('Reactive power Q', q, 'kVAR'), R('Apparent power S', Math.hypot(p, q), 'kVA'), R('Power factor', pf, '', 3), R('Angle φ', deg(Math.atan2(q, p)), '°', 1)],
            notes: ['If one wattmeter reads negative, enter it as negative (PF < 0.5).', 'P = W1 + W2 is valid for any 3-wire load, balanced or not; Q and PF need a balanced load.'] };
        }
      },
      {
        id: 'mix', icon: '🧩', title: 'Combined PF of several loads', desc: 'Add loads with different power factors to find total kW, kVAR, kVA and overall PF.',
        formula: 'ΣP, ΣQ  →  S = √(ΣP² + ΣQ²)   PF = ΣP / S',
        inputs: [{ k: 'tbl', t: 'table', l: 'Loads (lagging PF)', v: [{ n: 'Thruster 1', kw: 300, pf: 0.9 }, { n: 'Pumps', kw: 120, pf: 0.82 }, { n: 'Hotel', kw: 180, pf: 0.85 }, { n: 'Lighting', kw: 40, pf: 0.95 }],
          cols: [{ k: 'n', l: 'Load', t: 'text', d: 'Load' }, { k: 'kw', l: 'kW', t: 'num', d: 0 }, { k: 'pf', l: 'PF', t: 'num', d: 0.85 }] }],
        run: v => {
          let p = 0, q = 0;
          const rows = v.tbl.map(r => { const pf = Math.min(1, Math.max(0.01, r.pf)); const qq = r.kw * Math.tan(Math.acos(pf)); p += r.kw; q += qq; return [ETO.esc(r.n), r.kw, pf, qq, r.kw / pf]; });
          const s = Math.hypot(p, q);
          if (s <= 0) throw new Error('Enter at least one load');
          return { results: [R('Total kW', p, 'kW', 1), R('Total kVAR', q, 'kVAR', 1), R('Total kVA', s, 'kVA', 1), R('Overall PF', p / s, '', 3, null, true)],
            tables: [{ title: 'Breakdown', head: ['Load', 'kW', 'PF', 'kVAR', 'kVA'], rows }] };
        }
      },
      {
        id: 'eff', icon: '📉', title: 'Effect of PF on current & losses', desc: 'See how a poor PF increases current, cable losses and generator kVA.',
        formula: 'I = P / (√3·V·PF)    Cable loss ∝ I²',
        inputs: [
          { k: 'p', l: 'Load', u: 'kW', v: 300, min: 0.01 }, { k: 'v', l: 'Voltage', u: 'V', v: 440, min: 1 },
          { k: 'a', l: 'Poor PF', v: 0.7, min: 0.1, max: 1, step: 0.01 }, { k: 'b', l: 'Good PF', v: 0.95, min: 0.1, max: 1, step: 0.01 }
        ],
        run: v => {
          const ia = v.p * 1000 / (S3 * v.v * v.a), ib = v.p * 1000 / (S3 * v.v * v.b);
          return { results: [R('Current at poor PF', ia, 'A'), R('Current at good PF', ib, 'A'), R('Current reduction', (1 - ib / ia) * 100, '%', 1), R('Cable loss reduction', (1 - (ib / ia) ** 2) * 100, '%', 1, 'ok', true), R('kVA at poor PF', v.p / v.a, 'kVA', 1), R('kVA at good PF', v.p / v.b, 'kVA', 1)] };
        }
      },
      {
        id: 'cos', icon: '📋', title: 'PF ↔ angle ↔ tanφ table', desc: 'Quick lookup and conversion.',
        formula: 'kVAR per kW = tanφ',
        inputs: [{ k: 'pf', l: 'Power factor', v: 0.8, min: 0.01, max: 1, step: 0.01 }],
        run: v => {
          const rows = [], steps = [0.5, 0.6, 0.7, 0.75, 0.8, 0.85, 0.9, 0.95, 1];
          steps.forEach(x => rows.push([x.toFixed(2), deg(Math.acos(x)), Math.tan(Math.acos(x)), (1 / x)]));
          return { results: [R('Angle', deg(Math.acos(v.pf)), '°', 2, null, true), R('tan φ (kVAR/kW)', Math.tan(Math.acos(v.pf)), '', 3), R('kVA per kW', 1 / v.pf, '', 3)],
            tables: [{ title: 'Lookup', head: ['PF', 'φ (°)', 'tanφ', 'kVA/kW'], rows }] };
        }
      }
    ]
  });
})();
