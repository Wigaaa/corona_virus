(function () {
  const { R, lvl, S3, esc } = ETO;
  const RAD = Math.PI / 180, D = 180 / Math.PI;
  const IRMIN = { kv1: ['Older / general windings: kV + 1 MΩ', kv => kv + 1], form: ['Form-wound (post-1970): 100 MΩ', () => 100], rand: ['Random-wound & LV: 5 MΩ', () => 5], cable: ['Cables / ship circuits: 1 MΩ', () => 1] };
  ETO.page({
    title: 'Testing & Commissioning', icon: '🔬', accent: '#0369a1',
    subtitle: 'Turn field readings into verdicts: winding balance, insulation, earth electrodes, loop impedance, RCDs, turns ratio, contact resistance, batteries and phase unbalance.',
    refs: ['IEEE 43', 'IEC 60364-6', 'IEC 60034-1', 'IEEE C57.12.00', 'IEC 60076-1'],
    calcs: [
      {
        id: 'wres', icon: '🔁', title: 'Winding resistance balance', desc: 'Three line-to-line readings of a motor, generator or transformer winding, corrected to a reference temperature.',
        formula: 'R_ref = R_meas × (K + T_ref)/(K + T_meas)   (K = 234.5 Cu, 225 Al)     imbalance = max|R − R_avg| / R_avg',
        inputs: [{ k: 'a', l: 'R L1-L2', u: 'Ω', v: 0.412, min: 0.000001 }, { k: 'b', l: 'R L2-L3', u: 'Ω', v: 0.409, min: 0.000001 }, { k: 'c', l: 'R L3-L1', u: 'Ω', v: 0.418, min: 0.000001 }, { k: 't', l: 'Winding temperature at test', u: '°C', v: 28 }, { k: 'tr', l: 'Reference temperature', opts: [[20, '20 °C'], [75, '75 °C (IEC report temp)']], v: 20 }, { k: 'k', l: 'Material', opts: [[234.5, 'Copper'], [225, 'Aluminium']], v: 234.5 }, { k: 'cn', l: 'Winding connection', opts: [['y', 'Star (R_phase = R_LL / 2)'], ['d', 'Delta (R_phase = 1.5 × R_LL)']], v: 'y' }, { k: 'lim', l: 'Allowed imbalance', u: '%', v: 2, min: 0.1 }],
        run: v => {
          const f = (v.k + +v.tr) / (v.k + v.t), r = [v.a, v.b, v.c].map(x => x * f), av = (r[0] + r[1] + r[2]) / 3, imb = Math.max(...r.map(x => Math.abs(x - av))) / av * 100, st = lvl(imb, v.lim, v.lim * 2);
          return { results: [R('Imbalance', imb, '%', 2, st, true), R('Average R_LL @ ref', av, 'Ω', 5), R('Per-phase R @ ref', v.cn === 'y' ? av / 2 : av * 1.5, 'Ω', 5), R('Correction factor', f, '', 4)],
            tables: [{ title: 'Corrected readings', head: ['Pair', 'Measured Ω', `@ ${v.tr} °C Ω`, 'Deviation %'], rows: ['L1-L2', 'L2-L3', 'L3-L1'].map((n, i) => [n, [v.a, v.b, v.c][i], r[i], (r[i] - av) / av * 100]) }],
            verdict: { s: st, t: st === 'ok' ? 'Windings balanced.' : 'Imbalance – check terminal tightness first, then suspect shorted turns or a high-resistance joint inside the winding.' }, notes: ['Use a 4-wire (Kelvin) micro-ohmmeter / DLRO. Compare with factory or previous values corrected to the same temperature.'] };
        }
      },
      {
        id: 'ir3', icon: '🧪', title: 'Three-phase insulation test (IR to earth)', desc: 'Each phase to earth, corrected to 40 °C, compared with IEEE 43 / ship minimums and with each other.',
        formula: 'IR₄₀ = IR_T × 0.5^((40 − T)/10)',
        inputs: [{ k: 'a', l: 'IR L1-E (1 min)', u: 'MΩ', v: 850, min: 0.001 }, { k: 'b', l: 'IR L2-E', u: 'MΩ', v: 920, min: 0.001 }, { k: 'c', l: 'IR L3-E', u: 'MΩ', v: 140, min: 0.001 }, { k: 't', l: 'Winding temperature', u: '°C', v: 30 }, { k: 'kv', l: 'Rated voltage', u: 'kV', v: 0.44, min: 0.01, step: 0.01 }, { k: 'ty', l: 'Equipment type', opts: Object.keys(IRMIN).map(k => [k, IRMIN[k][0]]), v: 'rand' }],
        run: v => {
          const f = Math.pow(0.5, (40 - v.t) / 10), r = [v.a, v.b, v.c].map(x => x * f), min = IRMIN[v.ty][1](v.kv), lo = Math.min(...r), ratio = Math.max(...r) / lo, st = lo < min ? 'bad' : lo < 10 * min || ratio > 3 ? 'warn' : 'ok';
          return { results: [R('Lowest IR @ 40 °C', lo, 'MΩ', 1, st, true), R('Minimum acceptable', min, 'MΩ', 1), R('Highest / lowest phase', ratio, '×', 2, ratio > 3 ? 'warn' : 'ok')],
            tables: [{ title: 'Corrected to 40 °C', head: ['Phase', 'Measured MΩ', 'IR₄₀ MΩ', 'Status'], rows: ['L1', 'L2', 'L3'].map((n, i) => [n, [v.a, v.b, v.c][i], r[i], r[i] < min ? '⛔' : r[i] < 10 * min ? '⚠️' : '✅']), states: r.map(x => (x < min ? 'bad' : x < 10 * min ? 'warn' : 'ok')) }],
            verdict: { s: st, t: st === 'bad' ? 'Below minimum – do not energise; locate (cable vs machine), dry out and retest.' : ratio > 3 ? 'One phase much lower than the others – localised moisture, contamination or damage on that phase.' : st === 'warn' ? 'Acceptable but low – trend and plan cleaning / drying.' : 'Insulation healthy.' } };
        }
      },
      {
        fig: () => { const D = ETO.D; const X = p => 100 + 7 * p, Rf = p => (4.8 + 0.02 * (p - 62)) * (1 - Math.exp(-p / 7)) + 3 * Math.exp((p - 100) / 6), Y = r => 140 - r * 11;
let c = ''; for (let p = 0; p <= 99; p += 1) c += `${X(p)},${Math.max(30, Y(Rf(p)))} `;
const SP = (x, g) => `<line x1="${x}" y1="226" x2="${x}" y2="262" stroke="var(--ink-2)" stroke-width="4" ${g ? 'stroke-dasharray="4 4" opacity=".45"' : ''}/>`;
return ETO.fig({ id: 'cfp', title: 'Earth electrode test – fall-of-potential with the potential spike at 52, 62 and 72 %', w: 860, h: 360, minw: 680,
  svg: `<polyline class="ax" points="100,30 100,140 800,140"/>` + D.t(108, 34, 'reading R, Ω (typical shape)', 'bs', 'start') + D.t(94, Y(5) + 4, '5', 'bs', 'end') + D.t(94, 144, '0', 'bs', 'end') +
    D.hs('cv', `<polyline points="${c}" fill="none" stroke="#2563eb" stroke-width="2.6"/>`) + D.hs('pl', `<rect x="${X(52)}" y="${Y(5.25)}" width="${X(72) - X(52)}" height="${Y(4.4) - Y(5.25)}" fill="#16a34a" opacity=".15"/>`) +
    [[52, 4.6], [62, 4.8], [72, 5.0]].map(([p, r]) => `<circle cx="${X(p)}" cy="${Y(r)}" r="5" fill="#16a34a"/>` + D.t(X(p), Y(r) - 10, r.toFixed(1), 'bs') + D.t(X(p), 156, p + ' %', 'bs')).join('') +
    D.t(X(0), 156, 'E', 'lb') + D.t(X(100), 156, 'C', 'lb') + D.t(X(100) + 8, 50, 'rises near C', 'bs', 'end') +
    D.hs('soil', `<rect x="20" y="230" width="820" height="90" fill="#a16207" opacity=".13"/><line x1="20" y1="230" x2="840" y2="230" stroke="#a16207" stroke-width="2"/>`) +
    `<clipPath id="fpclip"><rect x="20" y="230" width="820" height="90"/></clipPath>` + D.hs('ra', `<g clip-path="url(#fpclip)"><ellipse cx="100" cy="230" rx="150" ry="58" fill="none" stroke="#a16207" stroke-width="1.4" stroke-dasharray="5 4"/><ellipse cx="800" cy="230" rx="150" ry="58" fill="none" stroke="#a16207" stroke-width="1.4" stroke-dasharray="5 4"/></g>`) +
    D.hs('e', `<line x1="100" y1="222" x2="100" y2="306" stroke="var(--ink-2)" stroke-width="6"/>`) + D.t(112, 250, 'E – electrode under test', 'bs', 'start') +
    D.hs('p', SP(X(62))) + SP(X(52), 1) + SP(X(72), 1) + D.t(X(62) + 8, 256, 'P', 'lb', 'start') +
    D.hs('c', SP(X(100))) + D.t(X(100) - 8, 256, 'C', 'lb', 'end') +
    D.box(140, 160, 120, 40, 'Earth tester', '', 'tst') +
    D.w(`140,180 100,180 100,222`) + D.w(`215,200 215,222 ${X(62)},222 ${X(62)},226`) + D.w(`245,200 245,212 ${X(100)},212 ${X(100)},226`) + D.t(300, 208, 'C lead', 'bs') + D.t(X(62) - 10, 246, 'P lead', 'bs', 'end') +
    `<line class="ar" x1="105" y1="278" x2="${X(62) - 3}" y2="278" marker-start="url(#ah)" marker-end="url(#ah)"/>` + D.t(X(31), 272, '0.62 × D', 'bs') +
    `<line class="ar" x1="105" y1="312" x2="${X(100) - 5}" y2="312" marker-start="url(#ah)" marker-end="url(#ah)"/>` + D.t(X(50), 306, 'D = distance E to C', 'bs') +
    D.t(430, 346, 'Defaults: mean 4.8 Ω, largest deviation 4.2 % (≤ 5 %) → valid test; 4.8 Ω ≤ 10 Ω required', 'lb'),
  keys: {
    tst: ['Earth tester (3-pole)', 'Drives a current from E to C and measures the voltage between E and P; R = V / I.'],
    e: ['Electrode under test', 'Disconnected from the installation earth for the test where required by the procedure.'],
    c: ['Current spike C', 'Far enough away that its resistance area does not overlap the electrode’s.'],
    p: ['Potential spike P', 'Placed at 62 % of D, then moved to 52 % and 72 % (faded). The three readings must agree within ± 5 %.'],
    ra: ['Resistance areas', 'The soil around each spike where most of the voltage drop happens. If they overlap there is no flat part and the readings at 52 / 62 / 72 % differ – move C further out.'],
    cv: ['Reading vs P position', 'Typical shape, not to scale: low near E, flat in the middle, rising steeply near C. Drawn through the calculator default readings.'],
    pl: ['Flat part', 'Where the true electrode resistance is read.'],
    soil: ['Soil', 'Ground surface and soil.'] } }); },
        id: 'earthel', icon: '⛏️', title: 'Earth electrode – fall-of-potential (62 %)', desc: 'Validate a 3-pole earth test: readings with the potential spike at 52 %, 62 % and 72 % of the current-spike distance.',
        formula: 'R_E = average of the three readings; valid if each is within ±5 % of the mean',
        inputs: [{ k: 'a', l: 'R at 52 %', u: 'Ω', v: 4.6, min: 0 }, { k: 'b', l: 'R at 62 %', u: 'Ω', v: 4.8, min: 0 }, { k: 'c', l: 'R at 72 %', u: 'Ω', v: 5.0, min: 0 }, { k: 'tgt', l: 'Required maximum', u: 'Ω', v: 10, min: 0.01 }],
        run: v => {
          const m = (v.a + v.b + v.c) / 3; if (m <= 0) throw new Error('Enter readings');
          const dev = Math.max(...[v.a, v.b, v.c].map(x => Math.abs(x - m))) / m * 100, valid = dev <= 5, ok = m <= v.tgt;
          return { results: [R('Electrode resistance', m, 'Ω', 2, ok ? 'ok' : 'bad', true), R('Max deviation', dev, '%', 1, valid ? 'ok' : 'warn')], verdict: { s: !valid ? 'warn' : ok ? 'ok' : 'bad', t: !valid ? 'Readings not within ±5 % – current spike too close (overlapping resistance areas). Move spikes further out and repeat.' : ok ? 'Valid test, electrode within limit.' : 'Valid test but resistance too high – add electrodes / improve soil contact.' } };
        }
      },
      {
        id: 'loop', icon: '🔄', title: 'Measured loop impedance → fault currents', desc: 'From loop-tester readings: prospective earth-fault current (PEFC), prospective short-circuit current (PSCC) and disconnection check.',
        formula: 'PEFC = U0/Zs    PSCC = U0/Z_LN    Zs(measured) ≤ 0.8 × U0/Ia (temperature rule)',
        inputs: [{ k: 'u0', l: 'U0 (phase-earth)', u: 'V', v: 230, min: 1 }, { k: 'zs', l: 'Measured Zs (L-PE)', u: 'Ω', v: 0.42, min: 0.0001 }, { k: 'zn', l: 'Measured Z (L-N)', u: 'Ω', v: 0.25, min: 0.0001 }, { k: 'ia', l: 'Device current for disconnection (Ia)', u: 'A', v: 320, min: 0.01, hint: 'e.g. 5 × In for type B MCB, 10 × In type C' }, { k: 'icn', l: 'Device breaking capacity', u: 'kA', v: 6, min: 0.1 }],
        run: v => {
          const pefc = v.u0 / v.zs, pscc = v.u0 / v.zn, zmax = v.u0 / v.ia, ok = v.zs <= 0.8 * zmax, bc = Math.max(pefc, 2 * pscc) / 1000 <= v.icn;
          return { results: [R('PEFC', pefc / 1000, 'kA', 3), R('PSCC (single-phase)', pscc / 1000, 'kA', 3), R('PSCC 3-phase (≈ 2 × 1-ph)', 2 * pscc / 1000, 'kA', 3, bc ? 'ok' : 'bad'), R('Max Zs (corrected ×0.8)', 0.8 * zmax, 'Ω', 3), R('Disconnection', ok ? 'PASS' : 'FAIL', '', 0, ok ? 'ok' : 'bad', true)], verdict: { s: ok && bc ? 'ok' : 'bad', t: !ok ? 'Loop impedance too high – device will not disconnect in time. Check PE continuity / joints or use RCD.' : !bc ? 'Fault current exceeds device breaking capacity.' : 'Disconnection time and breaking capacity satisfied.' } };
        }
      },
      {
        id: 'rcd', icon: '🧯', title: 'RCD trip-time test', desc: 'Check RCD test-instrument results against IEC 61008/61009 limits.',
        formula: 'General: ½IΔn no trip, 1×IΔn ≤ 300 ms, 5×IΔn ≤ 40 ms     Type S: 1× 130–500 ms, 5× 50–150 ms',
        inputs: [{ k: 'ty', l: 'RCD type', opts: [['g', 'General (instantaneous)'], ['s', 'Selective / time-delayed (S)']], v: 'g' }, { k: 'idn', l: 'IΔn', u: 'mA', v: 30, min: 1 }, { k: 'h', l: 'At ½ × IΔn', opts: [['no', 'Did NOT trip'], ['yes', 'Tripped']], v: 'no' }, { k: 't1', l: 'Trip time at 1 × IΔn', u: 'ms', v: 24, min: 0 }, { k: 't5', l: 'Trip time at 5 × IΔn', u: 'ms', v: 12, min: 0 }],
        run: v => {
          const g = v.ty === 'g', c0 = v.h === 'no', c1 = g ? v.t1 <= 300 : v.t1 >= 130 && v.t1 <= 500, c5 = g ? v.t5 <= 40 : v.t5 >= 50 && v.t5 <= 150, ok = c0 && c1 && c5;
          return { results: [R('½ IΔn (no-trip)', c0 ? 'PASS' : 'FAIL', '', 0, c0 ? 'ok' : 'bad'), R('1 × IΔn', v.t1 + ' ms', '', 0, c1 ? 'ok' : 'bad'), R('5 × IΔn', v.t5 + ' ms', '', 0, c5 ? 'ok' : 'bad')], verdict: { s: ok ? 'ok' : 'bad', t: ok ? 'RCD performance satisfactory.' : !c0 ? 'Trips at half rated current – too sensitive or standing leakage on the circuit.' : 'Trip time outside limits – replace RCD.' }, notes: ['Also press the RCD test button (proves mechanism, not sensitivity).'] };
        }
      },
      {
        id: 'ttr', icon: '🧲', title: 'Transformer turns-ratio (TTR) test', desc: 'Compare measured ratios per phase with the nameplate ratio. IEEE C57.12.00 / IEC 60076-1 tolerance ±0.5 %.',
        formula: 'Expected (phase-pair) ratio: Dd/Yy = V1/V2,  Dy = √3·V1/V2,  Yd = V1/(√3·V2)   deviation = (meas − exp)/exp',
        inputs: [{ k: 'v1', l: 'HV rated (at tap used)', u: 'V', v: 690, min: 1 }, { k: 'v2', l: 'LV rated', u: 'V', v: 440, min: 1 }, { k: 'vg', l: 'Vector group family', opts: [['dd', 'Dd / Yy'], ['dy', 'Dy (e.g. Dyn11) – ratio of HV winding to LV phase'], ['yd', 'Yd (e.g. YNd1)']], v: 'dd' }, { k: 'a', l: 'Measured ratio phase A', v: 1.5681, min: 0.001 }, { k: 'b', l: 'Measured ratio phase B', v: 1.5690, min: 0.001 }, { k: 'c', l: 'Measured ratio phase C', v: 1.5672, min: 0.001 }, { k: 'tol', l: 'Tolerance', u: '±%', v: 0.5, min: 0.01 }],
        run: v => {
          const exp = { dd: v.v1 / v.v2, dy: S3 * v.v1 / v.v2, yd: v.v1 / (S3 * v.v2) }[v.vg], dev = [v.a, v.b, v.c].map(x => (x - exp) / exp * 100), w = Math.max(...dev.map(Math.abs)), st = w <= v.tol ? 'ok' : 'bad';
          return { results: [R('Expected ratio', exp, '', 4, null, true), R('Worst deviation', w, '%', 3, st)], tables: [{ title: 'Per phase', head: ['Phase', 'Measured', 'Deviation %'], rows: ['A', 'B', 'C'].map((n, i) => [n, [v.a, v.b, v.c][i].toFixed(4), dev[i].toFixed(3)]), states: dev.map(d => (Math.abs(d) <= v.tol ? 'ok' : 'bad')) }], verdict: { s: st, t: st === 'ok' ? 'Turns ratio within tolerance.' : 'Ratio error – check tap position first; then suspect shorted turns or open winding in the deviating phase.' } };
        }
      },
      {
        fig: () => { const D = ETO.D; const CL = (x) => `<rect x="${x - 6}" y="142" width="12" height="10" rx="2" fill="#f59e0b" stroke="var(--ink-2)" stroke-width="1.2"/>`;
return ETO.fig({ id: 'cdu', title: 'Contact resistance (ductor) – 4-wire connection on one breaker pole', w: 860, h: 300, minw: 640,
  svg: D.box(330, 20, 200, 56, 'Micro-ohmmeter', 'DC 100 A', 'dm') + D.t(334, 92, 'C1', 'bs', 'end') + D.t(386, 92, 'P1', 'bs', 'start') + D.t(474, 92, 'P2', 'bs', 'end') + D.t(526, 92, 'C2', 'bs', 'start') +
    D.hs('cl', D.w('340,76 340,100 255,100 255,142') + D.w('520,76 520,100 605,100 605,142')) +
    D.hs('pl', D.w('380,76 380,112 285,112 285,142', '', 'dsh') + D.w('480,76 480,112 575,112 575,142', '', 'dsh')) +
    D.hs('bar', `<rect x="230" y="152" width="150" height="16" fill="#b45309" opacity=".8"/><rect x="480" y="152" width="150" height="16" fill="#b45309" opacity=".8"/>`) +
    D.hs('pole', `<rect x="300" y="128" width="260" height="70" rx="8" fill="none" stroke="var(--ink-2)" stroke-width="1.8" stroke-dasharray="6 4"/><rect x="372" y="146" width="116" height="10" rx="3" fill="#94a3b8" stroke="var(--ink-2)" stroke-width="1.4"/>`) + D.t(430, 192, 'breaker pole – closed contacts', 'bs') +
    CL(255) + CL(605) + CL(285) + CL(575) +
    D.pa('240,186 290,186', 'c1') + D.pa('570,186 620,186', 'c1') + D.t(265, 210, 'I in', 'bs') + D.t(595, 210, 'I out', 'bs') +
    `<line class="ar" x1="290" y1="232" x2="570" y2="232" marker-start="url(#ah)" marker-end="url(#ah)"/>` + D.t(430, 226, 'V measured between P1 and P2 only', 'lb') +
    D.t(430, 262, 'R = V / I: pole L3 71 µΩ at 100 A → 7.1 mV; heat 0.71 W at the test current', 'lb') +
    D.t(430, 284, 'Current clamps (C) outside the potential clamps (P): clamp and lead resistance are not in the reading', 'bs'),
  keys: {
    dm: ['Micro-ohmmeter (ductor)', 'Drives a DC current (≥ 100 A for breakers per the card note) and measures the voltage drop.'],
    cl: ['Current leads C1 / C2', 'Carry the test current. Clamped on the outside, furthest from the contacts.'],
    pl: ['Potential leads P1 / P2', 'Sense the voltage; carry almost no current. Clamped inside the current clamps, as close to the contacts as possible.'],
    bar: ['Terminals / busbar stubs', 'Line and load terminals of the pole.'],
    pole: ['Contacts', 'Closed main contacts of one pole. Compare all three poles with each other and with the maker maximum (80 µΩ default).'] } }); },
        id: 'ductor', icon: '🔩', title: 'Breaker / contactor contact resistance', desc: 'Micro-ohm (ductor) readings per pole against the maker limit and against each other.',
        formula: 'Pass if R ≤ maker maximum and poles within ±50 % of their mean (typical guidance)',
        inputs: [{ k: 'a', l: 'Pole L1', u: 'µΩ', v: 42, min: 0 }, { k: 'b', l: 'Pole L2', u: 'µΩ', v: 45, min: 0 }, { k: 'c', l: 'Pole L3', u: 'µΩ', v: 71, min: 0 }, { k: 'mx', l: 'Maker maximum', u: 'µΩ', v: 80, min: 0.1 }, { k: 'i', l: 'Test current', u: 'A', v: 100, min: 1 }],
        run: v => {
          const r = [v.a, v.b, v.c], m = (r[0] + r[1] + r[2]) / 3; if (m <= 0) throw new Error('Enter readings');
          const st = r.map(x => (x > v.mx ? 'bad' : Math.abs(x - m) / m > 0.5 ? 'warn' : 'ok')), wst = st.includes('bad') ? 'bad' : st.includes('warn') ? 'warn' : 'ok';
          return { results: [R('Highest pole', Math.max(...r), 'µΩ', 1, wst, true), R('Average', m, 'µΩ', 1), R('Heat in worst pole at rated test current', Math.max(...r) * 1e-6 * v.i ** 2, 'W', 2)], tables: [{ title: 'Poles', head: ['Pole', 'µΩ', 'vs mean %'], rows: ['L1', 'L2', 'L3'].map((n, i) => [n, r[i], (r[i] - m) / m * 100]), states: st }], verdict: { s: wst, t: wst === 'ok' ? 'Contacts healthy.' : wst === 'warn' ? 'One pole noticeably higher – inspect / clean / re-test.' : 'Above maker limit – contacts worn or contaminated; service or replace.' }, notes: ['Test with ≥ 100 A DC for breakers (IEC 62271-1 recommends 50 A to rated current) to break through films.'] };
        }
      },
      {
        id: 'battir', icon: '🔋', title: 'Battery internal resistance / conductance', desc: 'Compare each block with its baseline (commissioning or maker reference).',
        formula: 'Δ% = (R_meas − R_base)/R_base × 100   (conductance: use −Δ)',
        inputs: [{ k: 'base', l: 'Baseline resistance per block', u: 'mΩ', v: 4.2, min: 0.001 }, { k: 'tbl', t: 'table', l: 'Blocks', v: [{ n: 'B1', r: 4.4 }, { n: 'B2', r: 4.3 }, { n: 'B3', r: 5.6 }, { n: 'B4', r: 4.5 }, { n: 'B5', r: 6.9 }, { n: 'B6', r: 4.4 }], cols: [{ k: 'n', l: 'Block', t: 'text', d: 'B' }, { k: 'r', l: 'R mΩ', t: 'num', d: 0 }] }],
        run: v => {
          const rows = v.tbl.map(b => { const d = (b.r - v.base) / v.base * 100; return [esc(b.n), b.r, d, d > 50 ? '⛔ replace' : d > 25 ? '⚠️ investigate' : '✅']; });
          const bad = rows.filter(r => r[2] > 50).length, warn = rows.filter(r => r[2] > 25 && r[2] <= 50).length;
          return { results: [R('Blocks to replace (> +50 %)', bad, '', 0, bad ? 'bad' : 'ok', true), R('Blocks to investigate (+25…50 %)', warn, '', 0, warn ? 'warn' : 'ok')], tables: [{ title: 'Blocks', head: ['Block', 'mΩ', 'Δ vs baseline %', 'Action'], rows, states: rows.map(r => (r[2] > 50 ? 'bad' : r[2] > 25 ? 'warn' : 'ok')) }], notes: ['Thresholds are typical manufacturer / IEEE 1188 practice – use your battery maker\'s values. Measure at similar temperature and state of charge.'] };
        }
      },
      {
        fig: () => { const D = ETO.D; const RD = Math.PI / 180, P = (m, a) => [m * Math.cos(a * RD), m * Math.sin(a * RD)], add = (x, y) => [x[0] + y[0], x[1] + y[1]], rot = (x, d) => { const c = Math.cos(d * RD), s = Math.sin(d * RD); return [x[0] * c - x[1] * s, x[0] * s + x[1] * c]; }, sc = (x, k) => [x[0] * k, x[1] * k];
const A = P(254, 0), B = P(250, -121), C = P(246, 119), V1 = sc(add(add(A, rot(B, 120)), rot(C, 240)), 1 / 3), V2 = sc(add(add(A, rot(B, 240)), rot(C, 120)), 1 / 3), V0 = sc(add(add(A, B), C), 1 / 3);
const COL = ['var(--ink)', '#d97706', '#2563eb'], N = ['a', 'b', 'c'];
const AR = (x1, y1, x2, y2, c) => { const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, bx = x2 - ux * 11, by = y2 - uy * 11; return `<line x1="${x1}" y1="${y1}" x2="${bx}" y2="${by}" stroke="${c}" stroke-width="2.6"/><polygon points="${x2},${y2} ${bx - uy * 5},${by + ux * 5} ${bx + uy * 5},${by - ux * 5}" fill="${c}"/>`; };
const ph = (cx, set, k, sub) => set.map((z, i) => { const x = cx + z[0] * k, y = 150 - z[1] * k, dx = z[0] * k, dy = -z[1] * k, L = Math.hypot(dx, dy) || 1; return AR(cx, 150, x, y, COL[i]) + D.t(x + dx / L * 14 + (sub && i ? (i === 1 ? 10 : -10) : 0), y + dy / L * 14 + 4, N[i] + sub, 'lb'); }).join('') + `<circle cx="${cx}" cy="150" r="3" fill="var(--ink-2)"/>`;
const k = 0.315, m = 60, f = x => Math.hypot(x[0], x[1]).toFixed(1);
return ETO.fig({ id: 'csc', title: 'Symmetrical components – the measured set split into three balanced sets (calculator defaults)', w: 860, h: 320, minw: 700,
  svg: D.hs('m', ph(110, [A, B, C], k, '')) + D.t(110, 38, 'Measured', 'bl') + D.t(110, 262, '254 / 250 / 246 V', 'bs') + D.t(110, 278, '0° / −121° / 119°', 'bs') +
    D.t(215, 100, '=', 'bl') +
    D.hs('p1', ph(325, [V1, rot(V1, -120), rot(V1, 120)], k, '1')) + D.t(325, 38, 'Positive sequence', 'bl') + D.t(325, 262, 'V1 = ' + f(V1) + ' V', 'bs') + D.t(325, 278, 'a → b → c, the normal rotation', 'bs') +
    D.t(435, 100, '+', 'bl') +
    D.hs('n2', ph(545, [V2, rot(V2, 120), rot(V2, -120)], k * m, '2')) + D.t(545, 38, 'Negative sequence', 'bl') + D.t(545, 262, 'V2 = ' + f(V2) + ' V (enlarged 60 ×)', 'bs') + D.t(545, 278, 'a → c → b, reverse rotation', 'bs') +
    D.t(655, 100, '+', 'bl') +
    D.hs('z0', [0, 1, 2].map(i => { const y = 134 + i * 16; return AR(735, y, 735 + V0[0] * k * m, y - V0[1] * k * m, COL[i]); }).join('')) + D.t(800, 196, 'a0 = b0 = c0', 'lb') + D.t(760, 38, 'Zero sequence', 'bl') + D.t(760, 262, 'V0 = ' + f(V0) + ' V (enlarged 60 ×)', 'bs') + D.t(760, 278, 'all three in phase', 'bs') +
    D.t(430, 308, 'Each phase = its positive + negative + zero part.  Unbalance V2 / V1 = ' + (Math.hypot(...V2) / Math.hypot(...V1) * 100).toFixed(2) + ' %', 'lb'),
  keys: {
    m: ['Measured phasors', 'The three phase voltages (or currents) as read. Drawn to scale.'],
    p1: ['Positive sequence', 'Balanced set in the normal phase order. It is what drives a motor forward.'],
    n2: ['Negative sequence', 'Balanced set in reverse order. In a motor it makes a field turning backwards: extra rotor heating. Drawn 60 × larger than the measured set.'],
    z0: ['Zero sequence', 'Equal and in phase on all three phases. Zero-sequence current flows only through a neutral or earth path (residual current = 3 × I0). Drawn 60 × larger.'] } }); },
        id: 'symc', icon: '🧭', title: 'Symmetrical components / negative sequence', desc: 'Positive, negative and zero-sequence values from three phasors (voltages or currents). The IEC voltage unbalance factor is V2/V1.',
        formula: 'V1 = (Va + aVb + a²Vc)/3   V2 = (Va + a²Vb + aVc)/3   V0 = (Va + Vb + Vc)/3   a = 1∠120°',
        inputs: [{ k: 'ma', l: 'Phase A magnitude', v: 254, min: 0 }, { k: 'aa', l: 'Phase A angle', u: '°', v: 0 }, { k: 'mb', l: 'Phase B magnitude', v: 250, min: 0 }, { k: 'ab', l: 'Phase B angle', u: '°', v: -121 }, { k: 'mc', l: 'Phase C magnitude', v: 246, min: 0 }, { k: 'ac', l: 'Phase C angle', u: '°', v: 119 }],
        run: v => {
          const P = (m, a) => [m * Math.cos(a * RAD), m * Math.sin(a * RAD)], add = (x, y) => [x[0] + y[0], x[1] + y[1]], rot = (x, d) => { const c = Math.cos(d * RAD), s = Math.sin(d * RAD); return [x[0] * c - x[1] * s, x[0] * s + x[1] * c]; };
          const A = P(v.ma, v.aa), B = P(v.mb, v.ab), C = P(v.mc, v.ac), mag = z => Math.hypot(z[0], z[1]) / 3;
          const v1 = mag(add(add(A, rot(B, 120)), rot(C, 240))), v2 = mag(add(add(A, rot(B, 240)), rot(C, 120))), v0 = mag(add(add(A, B), C)), uf = v1 ? v2 / v1 * 100 : 0;
          return { results: [R('Positive sequence', v1, '', 3), R('Negative sequence', v2, '', 3), R('Zero sequence', v0, '', 3), R('Unbalance factor V2/V1', uf, '%', 2, lvl(uf, 1, 2), true)], verdict: { s: lvl(uf, 1, 2), t: uf <= 1 ? 'Negligible negative sequence.' : uf <= 2 ? 'Moderate – motors run hotter (negative-sequence heating).' : 'High negative sequence – check supply / single-phase loads / open phase; motor negative-sequence protection may trip.' }, notes: ['Zero-sequence current = neutral / residual earth current ÷ 3.'] };
        }
      },
      {
        id: 'hipot', icon: '⚡', title: 'Winding withstand (hi-pot) test voltage', desc: 'Test voltage for a rotating-machine winding (IEC 60034-1, Table 16 basis). Hi-pot is a stress test – only per maker / repair-shop procedure.',
        formula: 'New winding: U_test = 1000 V + 2·U_N (AC, 1 min, min 1500 V)   repeat test: 80 %   DC ≈ 1.7 × AC',
        inputs: [{ k: 'u', l: 'Rated voltage U_N', u: 'V', v: 440, min: 1 }],
        run: v => { const ac = Math.max(1500, 1000 + 2 * v.u); return { results: [R('AC test (new winding)', ac, 'V rms', 0, null, true), R('AC repeat test (80 %)', 0.8 * ac, 'V rms', 0), R('DC equivalent (≈ 1.7 × AC)', 1.7 * ac, 'V DC', 0), R('Routine IR test voltage (IEEE 43)', v.u < 1000 ? 500 : v.u <= 2500 ? 1000 : v.u <= 5000 ? 2500 : 5000, 'V DC', 0)], notes: ['On board, routine checks are IR / PI only. Hi-pot of service-aged windings can cause failure – reserved for repair shops and commissioning.'] }; }
      }
    ]
  });
})();
