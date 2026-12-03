(function () {
  const { R, lvl, S3 } = ETO;
  ETO.page({
    title: 'Transformer Calculations', icon: '🧲', accent: '#7c3aed',
    subtitle: 'Currents, loading, taps, regulation, temperature rise, losses and short-circuit level for distribution transformers.',
    refs: ['IEC 60076', 'IEC 60076-11 (dry type)', 'IEC 60092-303'],
    calcs: [
      {
        id: 'cur', icon: '🔢', title: 'Primary / secondary current', desc: 'Rated currents and turns ratio.',
        formula: 'I = S×1000 / (√3 × V)',
        inputs: [{ k: 's', l: 'Rated power', u: 'kVA', v: 75, min: 0.1 }, { k: 'vp', l: 'Primary voltage', u: 'V', v: 690, min: 1 }, { k: 'vs', l: 'Secondary voltage', u: 'V', v: 440, min: 1 }],
        run: v => ({ results: [R('Secondary current', v.s * 1000 / (S3 * v.vs), 'A', 1, null, true), R('Primary current', v.s * 1000 / (S3 * v.vp), 'A', 1), R('Voltage ratio', v.vp / v.vs, ':1', 3)], notes: ['75 kVA @ 440 V → 98.4 A.'] })
      },
      {
        id: 'load', icon: '📊', title: 'Loading %', desc: 'Transformer loading from measured current or from kW and PF.',
        formula: 'S = √3 × V × I/1000   or   S = kW / PF     Load% = S / S_rated',
        inputs: [
          { k: 'mode', l: 'Load given as', opts: [['i', 'Secondary current'], ['kw', 'kW + PF']], v: 'i' },
          { k: 's', l: 'Rated power', u: 'kVA', v: 75, min: 0.1 }, { k: 'vs', l: 'Secondary voltage', u: 'V', v: 440, min: 1 },
          { k: 'i', l: 'Measured current', u: 'A', v: 80, min: 0, show: v => v.mode === 'i' },
          { k: 'kw', l: 'Load', u: 'kW', v: 50, min: 0, show: v => v.mode === 'kw' }, { k: 'pf', l: 'PF', v: 0.85, min: 0.1, max: 1, step: 0.01, show: v => v.mode === 'kw' }
        ],
        run: v => {
          const sl = v.mode === 'i' ? S3 * v.vs * v.i / 1000 : v.kw / v.pf, ld = sl / v.s * 100, st = lvl(ld, 80, 100);
          return { results: [R('Loading', ld, '%', 1, st, true), R('Load', sl, 'kVA', 1), R('Spare capacity', Math.max(0, v.s - sl), 'kVA', 1), R('Rated secondary current', v.s * 1000 / (S3 * v.vs), 'A', 1)], verdict: { s: st, t: ld > 100 ? 'Overloaded – reduce load.' : ld > 80 ? 'High – watch temperature, avoid adding load.' : 'Normal loading.' } };
        }
      },
      {
        fig: () => { const D = ETO.D; const coil = (x, y1, y2, d) => { let s = `M${x} ${y1}`; for (let y = y1; y < y2; y += 20) s += `a10 10 0 0 ${d} 0 20`; return `<path d="${s}" fill="none" stroke="var(--ink-2)" stroke-width="2.6"/>`; };
const T = [[80, '−2'], [120, '−1'], [160, '0'], [200, '+1'], [240, '+2']];
return ETO.fig({ id: 'ctp', title: 'Off-circuit taps on the HV winding – more primary turns, lower secondary voltage', w: 860, h: 290, minw: 600,
  svg: D.t(150, 34, 'HV supply', 'lb') + D.w('150,40 200,40 200,60') +
    D.hs('hv', coil(200, 60, 240, 0)) + D.t(176, 160, 'HV winding', 'lb', 'end') +
    D.hs('tp', T.map(t => D.w(`200,${t[0]} 291,${t[0]}`) + `<circle cx="296" cy="${t[0]}" r="5" fill="var(--card)" stroke="var(--ink-2)" stroke-width="2"/>` + D.t(296, t[0] - 10, t[1], 'bs')).join('')) +
    D.hs('lk', `<path d="M300 160L380 160" stroke="#16a34a" stroke-width="5" stroke-linecap="round"/>`) + D.w('380,160 400,160 400,272') + D.t(408, 276, 'to star point', 'bs', 'start') + D.t(340, 150, 'link', 'bs') +
    `<line x1="470" y1="50" x2="470" y2="250" stroke="var(--ink-2)" stroke-width="5"/><line x1="482" y1="50" x2="482" y2="250" stroke="var(--ink-2)" stroke-width="5"/>` + D.t(476, 40, 'core', 'bs') +
    D.hs('lv', coil(540, 80, 220, 1)) + D.w('540,80 540,60 640,60') + D.w('540,220 540,240 640,240') + D.t(650, 64, 'LV out', 'lb', 'start') + D.t(560, 150, 'LV winding', 'lb', 'start') +
    D.t(650, 120, '+ tap = more HV turns', 'bs', 'start') + D.t(650, 138, '→ lower LV voltage', 'bs', 'start') + D.t(650, 176, 'Change links only', 'warn', 'start') + D.t(650, 194, 'de-energised', 'warn', 'start'),
  keys: {
    hv: ['HV (primary) winding', 'The tapped winding. Its turns ratio with the LV winding sets the secondary voltage.'],
    tp: ['Tap positions', 'Each step adds or removes a few % of HV turns; 0 = nominal ratio. +1 = more primary turns → lower secondary voltage.'],
    lk: ['Tap link', 'Off-circuit tap links – moved only with the transformer isolated and earthed, the same position on all three phases.'],
    lv: ['LV (secondary) winding', 'Output voltage = actual primary voltage ÷ effective ratio.'] } }); },
        id: 'tap', icon: '🎚️', title: 'Voltage ratio & tap setting', desc: 'Expected secondary voltage for a tap position.',
        formula: 'Vs = Vp / ratio × (1 / (1 + tap% × steps))',
        inputs: [
          { k: 'vp', l: 'Rated primary voltage', u: 'V', v: 690, min: 1 }, { k: 'vs', l: 'Rated secondary voltage', u: 'V', v: 440, min: 1 },
          { k: 'vm', l: 'Actual primary voltage', u: 'V', v: 700, min: 1 }, { k: 'st', l: 'Tap step', u: '%', v: 2.5, min: 0 }, { k: 'n', l: 'Tap steps above nominal (HV winding)', v: 0, step: 1, hint: '+1 = more primary turns → lower secondary voltage' }
        ],
        run: v => {
          const vs = v.vm / (v.vp * (1 + v.st * v.n / 100) / v.vs), dev = (vs - v.vs) / v.vs * 100;
          return { results: [R('Secondary voltage', vs, 'V', 1, Math.abs(dev) <= 5 ? 'ok' : 'warn', true), R('Deviation from rated', dev, '%', 2), R('Effective ratio', v.vp * (1 + v.st * v.n / 100) / v.vs, ':1', 3)], notes: ['Tap changes must be done de-energised (off-circuit tap links). Dyn11 line-to-line ratio equals the turns ratio × √3 only for Dy / Yd groups.'] };
        }
      },
      {
        id: 'reg', icon: '📉', title: 'Voltage regulation', desc: 'Secondary voltage drop at load from impedance and power factor.',
        formula: 'VR ≈ x·(R%·cosφ ± X%·sinφ) + x²(X%·cosφ ∓ R%·sinφ)²/200',
        inputs: [
          { k: 's', l: 'Rated power', u: 'kVA', v: 400, min: 1 }, { k: 'uk', l: 'Impedance uk', u: '%', v: 4, min: 0.1 }, { k: 'pcu', l: 'Copper loss at rated load', u: 'kW', v: 4.8, min: 0 },
          { k: 'x', l: 'Load factor (S/S_rated)', v: 0.8, min: 0, max: 1.5, step: 0.05 }, { k: 'pf', l: 'Load PF', v: 0.85, min: 0.1, max: 1, step: 0.01 }, { k: 'lead', l: 'PF type', opts: [['lag', 'Lagging'], ['lead', 'Leading']], v: 'lag' }, { k: 'vs', l: 'No-load secondary V', u: 'V', v: 440, min: 1 }
        ],
        run: v => {
          const r = v.pcu / v.s * 100, x = Math.sqrt(Math.max(0, v.uk * v.uk - r * r)), c = v.pf, s = Math.sin(Math.acos(c)), sg = v.lead === 'lag' ? 1 : -1;
          const vr = v.x * (r * c + sg * x * s) + (v.x * v.x * (x * c - sg * r * s) ** 2) / 200;
          return { results: [R('Regulation', vr, '%', 2, vr > 5 ? 'warn' : null, true), R('Loaded secondary voltage', v.vs * (1 - vr / 100), 'V', 1), R('Resistance R', r, '%', 2), R('Reactance X', x, '%', 2)], notes: ['Leading PF can give a negative regulation (voltage rise).'] };
        }
      },
      {
        id: 'temp', icon: '🌡️', title: 'Winding temperature rise', desc: 'Temperature from resistance measurement and compare with the insulation class limit.',
        formula: 'T2 = R2/R1 × (234.5 + T1) − 234.5     rise = T2 − T_ambient',
        inputs: [
          { k: 'r1', l: 'Cold resistance', u: 'Ω', v: 0.0152, min: 0.000001 }, { k: 't1', l: 'Cold temp', u: '°C', v: 25 }, { k: 'r2', l: 'Hot resistance', u: 'Ω', v: 0.0189, min: 0.000001 }, { k: 'amb', l: 'Ambient', u: '°C', v: 40 },
          { k: 'cl', l: 'Insulation system', opts: [['80', 'Dry – class B (rise 80 K)'], ['105', 'Dry – class F (rise 105 K)'], ['125', 'Dry – class H (rise 125 K)'], ['65', 'Oil ONAN (rise 65 K)']], v: '105' }
        ],
        run: v => {
          const t2 = v.r2 / v.r1 * (234.5 + v.t1) - 234.5, rise = t2 - v.amb, lim = +v.cl, st = lvl(rise, lim * 0.9, lim);
          return { results: [R('Winding temperature', t2, '°C', 1, st, true), R('Rise over ambient', rise, 'K', 1, st), R('Limit', lim, 'K', 0), R('Margin', lim - rise, 'K', 1, st)], verdict: { s: st, t: st === 'ok' ? 'Temperature rise within limit.' : st === 'warn' ? 'Near the limit.' : 'Over-temperature – reduce load / improve ventilation.' } };
        }
      },
      {
        id: 'loss', icon: '♨️', title: 'Losses & efficiency', desc: 'Efficiency at any load and the load for maximum efficiency.',
        formula: 'η = x·S·PF / (x·S·PF + P0 + x²·Pk)     x_opt = √(P0/Pk)',
        inputs: [
          { k: 's', l: 'Rated power', u: 'kVA', v: 400, min: 1 }, { k: 'p0', l: 'No-load (iron) loss', u: 'kW', v: 0.9, min: 0 }, { k: 'pk', l: 'Load (copper) loss at rated', u: 'kW', v: 4.8, min: 0.001 },
          { k: 'x', l: 'Load factor', v: 0.75, min: 0.01, max: 1.5, step: 0.05 }, { k: 'pf', l: 'Load PF', v: 0.85, min: 0.1, max: 1, step: 0.01 }
        ],
        run: v => {
          const out = v.x * v.s * v.pf, loss = v.p0 + v.x * v.x * v.pk, eff = out / (out + loss) * 100, xo = Math.sqrt(v.p0 / v.pk), em = v.p0 > 0 ? xo * v.s * v.pf / (xo * v.s * v.pf + 2 * v.p0) * 100 : 100;
          return { results: [R('Efficiency', eff, '%', 2, null, true), R('Total loss', loss, 'kW', 2), R('Copper loss', v.x * v.x * v.pk, 'kW', 2), R('Max-efficiency load', xo * 100, '%', 0), R('Max efficiency', em, '%', 2), R('Heat to remove', loss, 'kW', 2)] };
        }
      },
      {
        fig: () => { const D = ETO.D; const M = (x, y, k, n) => D.hs(k, `<circle class="sym" cx="${x}" cy="${y}" r="18"/>` + D.t(x, y + 5, n, 'bl'));
return ETO.fig({ id: 'cst', title: 'Short-circuit test – LV shorted, HV fed from a variable supply', w: 860, h: 260, minw: 600,
  svg: D.box(20, 90, 150, 70, 'Variable supply', 'raise from zero', 'src') + D.w('170,125 232,125') + M(250, 125, 'a', 'A') + D.w('268,125 316,125') +
    D.hs('w', `<rect class="sym" x="316" y="111" width="56" height="28" rx="5"/>` + D.t(344, 130, 'W', 'bl')) + D.w('372,125 520,125') + D.dot(440, 125) + D.w('440,125 440,172') + M(440, 190, 'v', 'V') + D.w('440,208 440,228') + D.t(452, 236, 'to the other line', 'bs', 'start') +
    D.hs('tx', `<circle class="sym" cx="548" cy="125" r="28"/><circle class="sym" cx="588" cy="125" r="28"/>`) + D.t(548, 80, 'HV', 'lb') + D.t(588, 80, 'LV', 'lb') +
    D.w('616,125 700,125') + D.hs('sh', `<line x1="700" y1="85" x2="700" y2="165" stroke="#dc2626" stroke-width="7" stroke-linecap="round"/>` + D.w('611,110 660,90 700,90') + D.w('611,140 660,160 700,160')) +
    D.t(714, 120, 'LV terminals', 'lb', 'start') + D.t(714, 138, 'shorted together', 'lb', 'start') +
    D.t(180, 210, 'Only a small voltage (≈ Z % of rated)', 'bs') + D.t(180, 226, 'drives near-rated current', 'bs') + D.hs('w', D.w('344,139 344,236', '', 'dsh')) + D.t(336, 252, 'W voltage coil to the other line', 'bs', 'end'),
  keys: {
    src: ['Variable supply', 'Raised slowly from zero until the test current flows. Never apply rated voltage to a shorted transformer.'],
    a: ['Ammeter – I test', 'Test current. The calculator scales the result to rated current (In / I test).'],
    w: ['Wattmeter – Psc', 'Three-phase loss at the test current – almost all copper (load) loss, which gives R %.'],
    v: ['Voltmeter – Vsc', 'Line voltage needed to drive the test current; Vsc / V rated gives Z %.'],
    tx: ['Transformer under test', 'HV winding fed, LV winding shorted.'],
    sh: ['Short-circuit link', 'All LV terminals bolted together with a link sized for the test current.'] } }); },
        id: 'imp', icon: '🧪', title: 'Impedance from short-circuit test', desc: 'Per-cent impedance, resistance and reactance from a short-circuit test.',
        formula: 'Z% = Vsc/Vrated × In/Itest × 100    R% = Psc × (In/Itest)² / S × 100',
        inputs: [
          { k: 's', l: 'Rated power', u: 'kVA', v: 400, min: 1 }, { k: 'vr', l: 'Rated voltage (tested winding)', u: 'V', v: 690, min: 1 }, { k: 'vsc', l: 'Short-circuit test voltage (line)', u: 'V', v: 27.6, min: 0.01 },
          { k: 'it', l: 'Test current', u: 'A', v: 334.7, min: 0.01 }, { k: 'psc', l: 'Measured loss (3-ph)', u: 'W', v: 4800, min: 0 }
        ],
        run: v => {
          const In = v.s * 1000 / (S3 * v.vr), z = v.vsc / v.vr * In / v.it * 100, r = v.psc * (In / v.it) ** 2 / (v.s * 1000) * 100, x = Math.sqrt(Math.max(0, z * z - r * r));
          return { results: [R('Impedance Z', z, '%', 2, null, true), R('Resistance R', r, '%', 2), R('Reactance X', x, '%', 2), R('Rated current', In, 'A', 1), R('X/R', r > 0 ? x / r : 'n/a (R = 0)', '', 1)] };
        }
      },
      {
        id: 'sc', icon: '💥', title: 'Short-circuit current at secondary', desc: 'Prospective fault level at the transformer secondary terminals.',
        formula: 'Isc = In / (uk + S/Ssc_source)',
        inputs: [
          { k: 's', l: 'Rated power', u: 'kVA', v: 400, min: 1 }, { k: 'vs', l: 'Secondary voltage', u: 'V', v: 440, min: 1 }, { k: 'uk', l: 'Impedance uk', u: '%', v: 4, min: 0.1 },
          { k: 'ssc', l: 'Source short-circuit power (0 = infinite)', u: 'MVA', v: 0, min: 0 }
        ],
        run: v => {
          const In = v.s * 1000 / (S3 * v.vs), zs = v.ssc > 0 ? v.s / (v.ssc * 1000) : 0, isc = In / (v.uk / 100 + zs);
          return { results: [R('Prospective Isc', isc / 1000, 'kA', 2, null, true), R('Rated current', In, 'A', 1), R('Peak (κ≈1.7)', 1.7 * Math.SQRT2 * isc / 1000, 'kA', 1)], notes: ['Add motor contribution (≈4–6× running motor FLC) and check breaker Icu.'] };
        }
      },

      {
        id: 'inrush', icon: '🌊', title: 'Inrush current on energising', desc: 'Magnetising inrush peak and its effect on breaker instantaneous settings and generator voltage.',
        formula: 'Î_inrush = k × In (peak)     breaker: Ii × √2 > Î_inrush (no nuisance trip)',
        inputs: [{ k: 's', l: 'Rating', u: 'kVA', v: 400, min: 1 }, { k: 'v', l: 'Energised winding voltage', u: 'V', v: 690, min: 1 }, { k: 'k', l: 'Inrush peak multiple k', opts: [[14, '14× (small dry < 100 kVA)'], [12, '12× (dry 100–500 kVA)'], [10, '10× (dry / oil 0.5–2 MVA)'], [8, '8× (> 2 MVA)']], v: 12 }, { k: 'ii', l: 'Upstream breaker instantaneous Ii (rms)', u: 'A', v: 4000, min: 1 }, { k: 'sg', l: 'Generators online (for dip)', u: 'kVA', v: 2500, min: 1 }, { k: 'xd', l: 'X″d (pu)', v: 0.16, min: 0.05, step: 0.01 }],
        run: v => {
          const In = v.s * 1000 / (Math.sqrt(3) * v.v), pk = v.k * In, ok = v.ii * Math.SQRT2 > pk, srms = Math.sqrt(3) * v.v * pk / Math.SQRT2 / 1000, dip = srms / (srms + v.sg / v.xd) * 100;
          return { results: [R('Rated current', In, 'A', 0), R('Inrush peak', pk, 'A', 0, null, true), R('Breaker Ii peak', v.ii * Math.SQRT2, 'A', 0, ok ? 'ok' : 'bad'), R('Approx. generator dip on energising', dip, '%', 1, lvl(dip, 15, 20))], verdict: { s: ok ? 'ok' : 'bad', t: ok ? 'Instantaneous setting rides through inrush.' : 'Risk of nuisance trip on energising – raise Ii (within fault-level limits) or use a short delay / point-on-wave / pre-magnetising.' }, notes: ['Typical multiples – the transformer maker\'s inrush data govern. Inrush decays in ≈ 0.1–0.5 s (longer for large units).'] };
        }
      }
    ]
  });
})();
