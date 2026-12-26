(function () {
  const { R, lvl, esc } = ETO;
  const G = 9.80665;
  ETO.page({
    title: 'Process Measurement', icon: '🧭', accent: '#2563eb',
    subtitle: 'Flow, level and pressure transmitter ranging, square-root extraction and measurement-accuracy budgets.',
    refs: ['ISO 5167', 'IEC 60770', 'Hydrostatics'],
    calcs: [
      {
        fig: () => { const D = ETO.D; const BT = (x, y, h, sh) => `<path d="${h ? `M${x - 10} ${y - 7}L${x + 10} ${y + 7}V${y - 7}L${x - 10} ${y + 7}Z` : `M${x - 7} ${y - 10}L${x + 7} ${y + 10}H${x - 7}L${x + 7} ${y - 10}Z`}" fill="${sh ? 'var(--ink-2)' : 'var(--card)'}" stroke="var(--ink-2)" stroke-width="1.8"/>`;
let c = ''; for (let p = 0; p <= 100; p += 2) c += `${540 + p * 2.8},${260 - Math.sqrt(p / 100) * 200} `;
return ETO.fig({ id: 'cdf', title: 'DP flow – orifice taps, manifold and the square-root law', w: 860, h: 330, minw: 680,
  svg: D.hs('pp', `<rect x="30" y="70" width="440" height="40" fill="color-mix(in srgb,#2563eb 14%,var(--card))" stroke="var(--ink-2)" stroke-width="2"/>`) + D.pa('60,90 160,90', 'c3') + D.t(110, 62, 'flow', 'bs') +
    D.hs('or', `<rect x="246" y="62" width="8" height="18" fill="var(--ink-2)"/><rect x="246" y="100" width="8" height="18" fill="var(--ink-2)"/>`) + D.t(250, 50, 'orifice plate', 'lb') +
    D.hs('hl', D.w('210,110 210,250')) + D.hs('ll', D.w('290,110 290,250')) + D.t(202, 136, 'H (upstream)', 'bs', 'end') + D.t(298, 136, 'L (downstream)', 'bs', 'start') +
    D.hs('mf', `<rect x="180" y="150" width="140" height="80" rx="6" fill="none" stroke="var(--mut)" stroke-width="1.4" stroke-dasharray="5 4"/>` + BT(210, 172, 0, 0) + BT(290, 172, 0, 0) + D.w('210,206 240,206') + BT(250, 206, 1, 1) + D.w('260,206 290,206') + D.dot(210, 206) + D.dot(290, 206)) +
    D.t(330, 176, 'block valves open', 'bs', 'start') + D.t(330, 210, 'equalising closed', 'bs', 'start') + D.t(330, 226, '(3-valve manifold)', 'bs', 'start') +
    D.box(180, 250, 140, 50, 'DP transmitter', '', 'tx') + D.t(210, 266, 'H', 'bs') + D.t(290, 266, 'L', 'bs') +
    `<polyline class="ax" points="540,50 540,260 820,260"/>` + D.hs('cv', `<polyline points="${c}" fill="none" stroke="#16a34a" stroke-width="3"/>`) +
    `<polyline points="540,160 610,160 610,260" fill="none" stroke="var(--mut)" stroke-width="1.4" stroke-dasharray="5 4"/>` + D.dot(610, 160) + D.t(618, 184, '25 % ΔP = 50 % flow', 'lb', 'start') +
    D.t(546, 46, 'flow, %', 'bs', 'start') + D.t(820, 280, 'ΔP, % of max', 'bs', 'end') + D.t(534, 64, '100', 'bs', 'end') + D.t(534, 164, '50', 'bs', 'end') + D.t(610, 278, '25', 'bs') + D.t(540, 278, '0', 'bs') +
    D.t(430, 322, 'Q = Qmax × √(ΔP / ΔPmax): defaults 62.5 of 250 mbar = 25 % ΔP → 50 % = 60 m³/h', 'lb'),
  keys: {
    pp: ['Pipe', 'Flow from left to right.'],
    or: ['Orifice plate', 'Restriction that makes a pressure drop rising with the square of the flow.'],
    hl: ['H – upstream tap', 'Higher pressure, to the H side of the transmitter. Swapped H and L read zero / negative flow.'],
    ll: ['L – downstream tap', 'Lower pressure, to the L side.'],
    mf: ['3-valve manifold', 'Two block valves and an equalising valve. In service: blocks open, equalising closed (filled = closed). Open the equalising valve only with the blocks closed or as the procedure says, so that the transmitter is not over-ranged from one side.'],
    tx: ['DP transmitter', 'For liquids usually mounted below the taps so gas bubbles vent back to the pipe; for gas above, so liquid drains back.'],
    cv: ['Square-root law', 'Flow ∝ √ΔP. Near zero a small ΔP error is a large flow error – hence the low-flow cut-off.'] } }); },
        id: 'dpflow', icon: '💨', title: 'DP flow – square-root extraction', desc: 'Flow from differential pressure across an orifice / venturi / pitot (flow ∝ √ΔP).',
        formula: 'Q = Q_max × √(ΔP / ΔP_max)     linear DP mA → %Q = 100 × √((I − 4)/16)',
        inputs: [{ k: 'm', l: 'Input', opts: [['dp', 'Measured ΔP'], ['ma', 'Linear DP transmitter mA']], v: 'dp' }, { k: 'dp', l: 'Measured ΔP', u: 'mbar', v: 62.5, min: 0, show: v => v.m === 'dp' }, { k: 'ma', l: 'Transmitter output', u: 'mA', v: 8, min: 4, max: 20, show: v => v.m === 'ma' }, { k: 'dpmax', l: 'ΔP at maximum flow', u: 'mbar', v: 250, min: 0.001 }, { k: 'qmax', l: 'Maximum flow', u: 'm³/h', v: 120, min: 0.001 }, { k: 'cut', l: 'Low-flow cut-off', u: '% flow', v: 5, min: 0, max: 50 }],
        run: v => {
          const r = v.m === 'dp' ? v.dp / v.dpmax : (v.ma - 4) / 16, q = Math.sqrt(Math.max(0, r)) * 100, cut = q < v.cut;
          return { results: [R('Flow', cut ? 0 : q / 100 * v.qmax, 'm³/h', 2, cut ? 'warn' : null, true), R('Flow', cut ? 0 : q, '% of max', 2), R('ΔP', r * 100, '% of span', 2), R('Square-root output mA', 4 + 16 * q / 100, 'mA', 3)], verdict: cut ? { s: 'warn', t: 'Below low-flow cut-off – flow forced to zero (√ amplifies noise near zero).' } : null, notes: ['50 % of max flow = only 25 % of max ΔP. Rangeability of DP flow is typically 3:1 to 4:1.'] };
        }
      },
      {
        fig: () => { const D = ETO.D; const P = (h, wet) => (1025 * G * (h + 0.5) - (wet ? 1000 * G * 7.5 : 0)) / 100, f = x => x.toFixed(1);
const PI = (pts, c = '#64748b', w = 6) => `<polyline points="${pts}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
return ETO.fig({ id: 'clv', title: 'DP level – where the low-pressure side goes (open tank, dry leg, wet leg)', w: 860, h: 330, minw: 660,
  svg: D.hs('lq', `<rect x="302" y="145" width="196" height="103" fill="#2563eb" opacity=".25"/>`) + `<line x1="302" y1="145" x2="498" y2="145" stroke="#2563eb" stroke-width="2"/>` +
    D.hs('tk', `<polyline points="300,30 300,250 500,250 500,30" fill="none" stroke="var(--ink-2)" stroke-width="3"/>`) +
    `<g data-v="cl">` + `<line x1="300" y1="30" x2="500" y2="30" stroke="var(--ink-2)" stroke-width="3"/>` + D.t(400, 60, 'gas / vapour pressure', 'bs') + `</g>` +
    `<g data-v="op">` + D.t(400, 22, 'open to atmosphere', 'bs') + `</g>` +
    D.t(292, 74, '100 % (6 m)', 'bs', 'end') + `<line x1="292" y1="70" x2="300" y2="70" stroke="var(--ink-2)" stroke-width="1.6"/>` + D.t(292, 224, '0 % = lower tap', 'bs', 'end') + `<line x1="292" y1="220" x2="300" y2="220" stroke="var(--ink-2)" stroke-width="1.6"/>` +
    D.hs('hp', PI('500,220 560,220 560,232 600,232', '#94a3b8', 8) + PI('500,220 560,220 560,232 600,232', '#2563eb', 4)) +
    D.box(600, 212, 90, 52, 'DP', '', 'tx') + D.t(608, 236, 'H', 'bs', 'start') + D.t(682, 236, 'L', 'bs', 'end') + D.t(645, 284, '0.5 m below the lower tap', 'bs') +
    `<g data-v="op">` + D.hs('vt', PI('690,232 730,232 730,214', '#94a3b8', 8)) + D.t(738, 212, 'L vented', 'bs', 'start') + `</g>` +
    `<g data-v="dry">` + D.hs('dl', PI('690,232 740,232 740,45 500,45', '#94a3b8', 8)) + D.t(732, 140, 'dry leg', 'lb', 'end') + D.t(732, 158, '(gas only)', 'bs', 'end') + `</g>` +
    `<g data-v="wet">` + D.hs('wl', PI('690,232 740,232 740,45 500,45', '#94a3b8', 8) + PI('690,232 740,232 740,45 500,45', '#2563eb', 4)) + D.t(732, 140, 'wet leg', 'lb', 'end') + D.t(732, 158, 'filled, ρ 1000', 'bs', 'end') +
      `<line class="ar" x1="790" y1="47" x2="790" y2="218" marker-start="url(#ah)" marker-end="url(#ah)"/>` + D.t(798, 180, 'H = 7 m', 'bs', 'start') + `</g>` +
    `<g data-v="op">` + D.t(430, 306, 'LRV = ' + f(P(0)) + ' mbar, URV = ' + f(P(6)) + ' mbar', 'lb') + D.t(430, 324, 'LRV above zero = zero suppression (the 0.5 m below the tap)', 'bs') + `</g>` +
    `<g data-v="dry">` + D.t(430, 306, 'LRV = ' + f(P(0)) + ' mbar, URV = ' + f(P(6)) + ' mbar – the same as the open tank', 'lb') + D.t(430, 324, 'The gas pressure acts on both sides and cancels; keep the leg free of condensate', 'bs') + `</g>` +
    `<g data-v="wet">` + D.t(430, 306, 'LRV = ' + f(P(0, 1)) + ' mbar, URV = ' + f(P(6, 1)) + ' mbar', 'lb') + D.t(430, 324, 'The full wet leg pushes on L: both values negative = zero elevation', 'bs') + `</g>`,
  steps: [
    { t: 'Open (vented) tank', d: 'H sees the liquid above the lower tap plus the 0.5 m down to the transmitter; L is open to the atmosphere. ΔP = ρ·g·(h + d).', show: ['op'] },
    { t: 'Closed tank – dry leg', d: 'L is piped to the top of the tank so the gas pressure acts on both sides and cancels. The leg holds only gas, so the range is the same as for the open tank – as long as no condensate collects in it.', show: ['cl', 'dry'] },
    { t: 'Closed tank – wet leg', d: 'Where vapour would condense, the L leg is deliberately kept full of a known liquid. Its column (H + d) pushes on L all the time, so ΔP = ρ·g·(h + d) − ρ_wl·g·(H + d) and the range becomes negative.', show: ['cl', 'wet'] }],
  keys: {
    tk: ['Tank', 'Drawn to scale: lower tap = 0 %, 100 % = 6 m above it, upper tap 7 m (calculator defaults, sea water 1025 kg/m³).'],
    lq: ['Liquid', 'Shown at 50 % (3 m, 12 mA).'],
    hp: ['H (high-pressure) side', 'Connected to the lower tap and filled with the process liquid.'],
    tx: ['DP transmitter', 'Measures H − L; mounted 0.5 m below the lower tap (d = 0.5 m).'],
    vt: ['L side vented', 'Open tank: L sees atmosphere, the same pressure as the liquid surface.'],
    dl: ['Dry leg', 'Gas-filled impulse line from the top of the tank to L.'],
    wl: ['Wet leg', 'Impulse line from the top of the tank to L, kept filled with liquid of known density (here 1000 kg/m³).'] } }); },
        id: 'level', icon: '🛢️', title: 'Hydrostatic / DP level ranging (open, dry leg, wet leg)', desc: 'Lower and upper range values (LRV / URV) for a level transmitter, plus level from a live mA reading.',
        formula: 'Open / dry leg: ΔP = ρ·g·(h + d)     Wet leg (LP side filled): ΔP = ρ·g·(h + d) − ρ_wl·g·(H + d)',
        inputs: [{ k: 't', l: 'Installation', opts: [['open', 'Open (vented) tank or dry reference leg'], ['wet', 'Closed tank – wet reference leg']], v: 'open' }, { k: 'rho', l: 'Process liquid density', u: 'kg/m³', v: 1025, min: 1 }, { k: 'hmin', l: 'Level at 0 % (above lower tap)', u: 'm', v: 0, min: 0 }, { k: 'hmax', l: 'Level at 100 % (above lower tap)', u: 'm', v: 6, min: 0.001 }, { k: 'd', l: 'Transmitter below lower tap (+) / above (−)', u: 'm', v: 0.5 }, { k: 'H', l: 'Upper tap height above lower tap', u: 'm', v: 7, min: 0, show: v => v.t === 'wet' }, { k: 'rwl', l: 'Wet-leg fill density', u: 'kg/m³', v: 1000, min: 1, show: v => v.t === 'wet' }, { k: 'ma', l: 'Live transmitter output', u: 'mA', v: 12, min: 3.6, max: 21 }],
        run: v => {
          if (v.hmax <= v.hmin) throw new Error('100 % level must be above 0 % level');
          const dp = h => v.rho * G * (h + v.d) - (v.t === 'wet' ? v.rwl * G * (v.H + v.d) : 0), lrv = dp(v.hmin) / 100, urv = dp(v.hmax) / 100, f = (v.ma - 4) / 16, h = v.hmin + f * (v.hmax - v.hmin);
          return { results: [R('LRV (4 mA)', lrv, 'mbar', 2, null, true), R('URV (20 mA)', urv, 'mbar', 2, null, true), R('Span', urv - lrv, 'mbar', 2), R(lrv > 0 ? 'Zero suppression' : lrv < 0 ? 'Zero elevation' : 'Zero', Math.abs(lrv), 'mbar', 2), R('Level at live mA', h, 'm', 3), R('Level', f * 100, '%', 1)], notes: ['Density change (temperature, product change) shifts the reading proportionally – re-range when the product changes.', 'Wet-leg installations give a negative (elevated) range: LRV and URV are usually both negative.'] };
        }
      },
      {
        id: 'press', icon: '📊', title: 'Gauge ↔ absolute pressure', desc: 'Convert between gauge, absolute and vacuum.',
        formula: 'p_abs = p_gauge + p_atm',
        inputs: [{ k: 'm', l: 'Given', opts: [['g', 'Gauge pressure'], ['a', 'Absolute pressure'], ['v', 'Vacuum (below atmosphere)']], v: 'g' }, { k: 'x', l: 'Value', u: 'bar', v: 6 }, { k: 'atm', l: 'Atmospheric pressure', u: 'bar', v: 1.01325, min: 0.5 }],
        run: v => { const a = v.m === 'g' ? v.x + v.atm : v.m === 'a' ? v.x : v.atm - v.x; return { results: [R('Absolute', a, 'bar(a)', 4, a < 0 ? 'bad' : null, true), R('Gauge', a - v.atm, 'bar(g)', 4, null, true), R('Vacuum', Math.max(0, v.atm - a), 'bar', 4), R('Absolute', a * 14.5037738, 'psia', 2)] }; }
      },
      {
        id: 'range', icon: '🎚️', title: 'Transmitter range, turndown & accuracy', desc: 'Is the calibrated span within the sensor capability, and what accuracy can you expect?',
        formula: 'Turndown = URL / span     error = ±(accuracy % of span × span) – degraded when turndown exceeds the limit',
        inputs: [{ k: 'url', l: 'Sensor upper range limit (URL)', v: 100 }, { k: 'lrv', l: 'Calibrated LRV', v: 0 }, { k: 'urv', l: 'Calibrated URV', v: 16 }, { k: 'acc', l: 'Reference accuracy', u: '% of span', v: 0.075, min: 0 }, { k: 'tdl', l: 'Turndown for rated accuracy', u: ': 1', v: 10, min: 1 }, { k: 'u', t: 'text', l: 'Unit', v: 'bar' }],
        run: v => {
          const span = v.urv - v.lrv; if (span <= 0) throw new Error('URV must be above LRV');
          const td = v.url / span, deg = td > v.tdl ? v.acc * td / v.tdl : v.acc;
          return { results: [R('Span', span, v.u, 'auto'), R('Turndown', td, ': 1', 1, td > v.tdl ? 'warn' : 'ok', true), R('Expected accuracy', deg, '% of span', 3), R('Expected error', deg / 100 * span, '± ' + v.u, 'auto', null, true)], verdict: td > v.tdl ? { s: 'warn', t: 'Turndown above the rated limit – accuracy degrades roughly in proportion (check the datasheet formula).' } : { s: 'ok', t: 'Within rated turndown.' } };
        }
      },
      {
        id: 'budget', icon: '🧮', title: 'Loop accuracy budget (RSS)', desc: 'Combine independent error sources (sensor, transmitter, barrier, input card, temperature effect) into a total loop accuracy.',
        formula: 'Total (probable) = √(Σ eᵢ²)     worst case = Σ|eᵢ|',
        inputs: [{ k: 'span', l: 'Span', v: 16 }, { k: 'u', t: 'text', l: 'Unit', v: 'bar' }, { k: 'tbl', t: 'table', l: 'Error sources (± % of span)', v: [{ n: 'Transmitter reference accuracy', e: 0.075 }, { n: 'Ambient temperature effect', e: 0.15 }, { n: 'Isolator / barrier', e: 0.1 }, { n: 'PLC / DCS analogue input', e: 0.1 }], cols: [{ k: 'n', l: 'Source', t: 'text', d: '', w: 220 }, { k: 'e', l: '± % span', t: 'num', d: 0 }] }],
        run: v => { const rss = Math.sqrt(v.tbl.reduce((s, r) => s + r.e * r.e, 0)), wc = v.tbl.reduce((s, r) => s + Math.abs(r.e), 0); return { results: [R('Probable total (RSS)', rss, '% of span', 3, null, true), R('Probable total', rss / 100 * v.span, '± ' + v.u, 'auto'), R('Worst case (sum)', wc, '% of span', 3), R('Worst case', wc / 100 * v.span, '± ' + v.u, 'auto')] }; }
      }
    ]
  });
})();
