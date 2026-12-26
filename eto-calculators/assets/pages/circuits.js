(function () {
  const { R, lvl, S3, esc } = ETO;
  const PI = Math.PI, D = 180 / PI;
  const sh = (...a) => v => a.includes(v.m);
  const COL = [['0', 'Black', 0, 1, null], ['1', 'Brown', 1, 10, 1], ['2', 'Red', 2, 100, 2], ['3', 'Orange', 3, 1e3, null], ['4', 'Yellow', 4, 1e4, null], ['5', 'Green', 5, 1e5, 0.5], ['6', 'Blue', 6, 1e6, 0.25], ['7', 'Violet', 7, 1e7, 0.1], ['8', 'Grey', 8, 1e8, 0.05], ['9', 'White', 9, 1e9, null], ['g', 'Gold', null, 0.1, 5], ['s', 'Silver', null, 0.01, 10]];
  const dig = [['0', 'Black 0'], ['1', 'Brown 1'], ['2', 'Red 2'], ['3', 'Orange 3'], ['4', 'Yellow 4'], ['5', 'Green 5'], ['6', 'Blue 6'], ['7', 'Violet 7'], ['8', 'Grey 8'], ['9', 'White 9']];
  const mul = COL.map(c => [c[0], c[1] + ' ×' + c[3]]);
  const tolo = [['tbr', 'Brown ±1%'], ['tre', 'Red ±2%'], ['tgr', 'Green ±0.5%'], ['tbl', 'Blue ±0.25%'], ['tvi', 'Violet ±0.1%'], ['tgo', 'Gold ±5%'], ['tsi', 'Silver ±10%']];
  const TOL = { tbr: 1, tre: 2, tgr: 0.5, tbl: 0.25, tvi: 0.1, tgo: 5, tsi: 10 };
  const ohm = x => (x >= 1e6 ? ETO.fmtAuto(x / 1e6) + ' MΩ' : x >= 1e3 ? ETO.fmtAuto(x / 1e3) + ' kΩ' : ETO.fmtAuto(x) + ' Ω');
  ETO.page({
    title: 'Circuit Theory Formulas', icon: '〰️', accent: '#d97706',
    subtitle: 'Ohm\'s law, series / parallel, dividers, time constants, RLC, star-delta, per-unit, line / phase and energy cost.',
    refs: ['Ohm / Kirchhoff', 'IEC 60027', 'IEC 60909 (per-unit)'],
    calcs: [
      {
        id: 'ohm', icon: '🎡', title: "Ohm's law & power wheel", desc: 'Give any two of V, I, R, P – get the other two.',
        formula: 'V = I·R    P = V·I = I²R = V²/R',
        inputs: [{ k: 'm', l: 'Known pair', opts: [['vi', 'Voltage + current'], ['vr', 'Voltage + resistance'], ['ir', 'Current + resistance'], ['vp', 'Voltage + power'], ['ip', 'Current + power'], ['rp', 'Resistance + power']], v: 'vi' },
          { k: 'v', l: 'Voltage', u: 'V', v: 230, min: 0.000001, show: sh('vi', 'vr', 'vp') }, { k: 'i', l: 'Current', u: 'A', v: 10, min: 0.000001, show: sh('vi', 'ir', 'ip') }, { k: 'r', l: 'Resistance', u: 'Ω', v: 23, min: 0.000001, show: sh('vr', 'ir', 'rp') }, { k: 'p', l: 'Power', u: 'W', v: 2300, min: 0.000001, show: sh('vp', 'ip', 'rp') }],
        run: v => {
          let V, I, Rr, P;
          switch (v.m) { case 'vi': V = v.v; I = v.i; Rr = V / I; P = V * I; break; case 'vr': V = v.v; Rr = v.r; I = V / Rr; P = V * V / Rr; break; case 'ir': I = v.i; Rr = v.r; V = I * Rr; P = I * I * Rr; break; case 'vp': V = v.v; P = v.p; I = P / V; Rr = V * V / P; break; case 'ip': I = v.i; P = v.p; V = P / I; Rr = P / (I * I); break; default: Rr = v.r; P = v.p; V = Math.sqrt(P * Rr); I = Math.sqrt(P / Rr); }
          return { results: [R('Voltage', V, 'V', 'auto', null, true), R('Current', I, 'A', 'auto', null, true), R('Resistance', Rr, 'Ω', 'auto', null, true), R('Power', P, 'W', 'auto', null, true), R('Conductance', 1 / Rr, 'S', 'auto')] };
        }
      },
      {
        id: 'ser', icon: '🔗', title: 'Series & parallel combinations (R, L, C)', desc: 'Equivalent of several resistors, inductors or capacitors.',
        formula: 'R, L: series ΣX, parallel 1/Σ(1/X)     C: series 1/Σ(1/C), parallel ΣC',
        inputs: [{ k: 't', l: 'Component', opts: [['r', 'Resistors / inductors (same rule)'], ['c', 'Capacitors']], v: 'r' }, { k: 'tbl', t: 'table', l: 'Values (all in the same unit)', v: [{ x: 100 }, { x: 220 }, { x: 470 }], cols: [{ k: 'x', l: 'Value', t: 'num', d: 100 }] }],
        run: v => {
          const a = v.tbl.map(r => r.x); if (a.length < 1 || a.some(x => x <= 0)) throw new Error('All values must be greater than zero');
          const sum = a.reduce((p, c) => p + c, 0), rec = 1 / a.reduce((p, c) => p + 1 / c, 0), isR = v.t === 'r';
          return { results: [R('Series equivalent', isR ? sum : rec, '', 'auto', null, true), R('Parallel equivalent', isR ? rec : sum, '', 'auto', null, true), R('Number of parts', a.length, '', 0)], notes: ['Inductors assume no mutual coupling. Parallel R is always smaller than the smallest resistor; series C is always smaller than the smallest capacitor.'] };
        }
      },
      {
        fig: () => { const D = ETO.D; const SF = `fill="color-mix(in srgb,var(--accent) 16%,var(--card))" stroke="var(--ink-2)" stroke-width="2.2"`;
const SN = `fill="none" stroke="var(--ink-2)" stroke-width="2.2"`;
const DL = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--mut)" stroke-width="1.4" stroke-dasharray="5 4"/>`;
const DM = (x1, y1, x2, y2, t, tx, ty, a = 'middle') => `<line class="ar" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" marker-start="url(#ah)" marker-end="url(#ah)"/>` + (t ? D.t(tx, ty, t, 'lb', a) : '');
const GR = (k, inner) => `<g class="shp sh-${k}">` + D.hs(k, inner) + `</g>`;
const CSS = (id, key, ks) => `<style>#fg-${id} .shp{display:none}` + ks.map(k => `#fg-${id}[data-in-${key}="${k}"] .sh-${k}`).join(',') + `{display:inline}</style>`;
const NOTE = D.t(20, 258, 'Letters match the input boxes – not to scale', 'bs', 'start');

const vo = 24 * 4700 / 14700, i = 24 / 14700 * 1000;
return ETO.fig({ id: 'gvd', title: 'Voltage divider – calculator defaults (24 V, 10 kΩ, 4.7 kΩ)', w: 600, h: 280, minw: 420,
  svg: D.hs('src', `<circle class="sym" cx="90" cy="140" r="26"/>` + D.t(90, 136, '+', 'bl') + D.t(90, 156, '−', 'bl')) + D.t(56, 144, 'Vin 24 V', 'lb', 'end') +
    D.w('90,114 90,40 260,40 260,60') + D.res(260, 60, 120, 'r1', 'R1 10 kΩ') + D.w('260,120 260,160') + D.dot(260, 140) + D.res(260, 160, 220, 'r2', 'R2 4.7 kΩ') + D.w('260,220 260,250 90,250 90,166') + D.dot(260, 250) +
    D.w('260,140 420,140') + D.w('260,250 420,250') + `<circle cx="424" cy="140" r="4.5" fill="var(--card)" stroke="var(--ink-2)" stroke-width="2"/><circle cx="424" cy="250" r="4.5" fill="var(--card)" stroke="var(--ink-2)" stroke-width="2"/>` +
    `<line class="ar" x1="444" y1="146" x2="444" y2="244" marker-start="url(#ah)" marker-end="url(#ah)"/>` + D.t(454, 190, 'Vout ' + vo.toFixed(2) + ' V', 'lb', 'start') + D.t(454, 208, '(no load)', 'bs', 'start') +
    D.hs('rl', D.w('360,140 360,170', '', 'dsh') + `<rect x="350" y="170" width="20" height="50" rx="3" fill="none" stroke="var(--mut)" stroke-width="2" stroke-dasharray="5 4"/>` + D.w('360,220 360,250', '', 'dsh')) + D.dot(360, 140) + D.dot(360, 250) + D.t(376, 200, 'RL', 'bs', 'start') +
    D.pa('242,70 242,100', 'c1') + D.t(286, 32, 'I = ' + i.toFixed(2) + ' mA', 'bs', 'start'),
  keys: { src: ['Input voltage', 'Vin across the whole divider.'], r1: ['R1 (top)', 'Drops Vin − Vout.'], r2: ['R2 (bottom)', 'Vout = Vin · R2 / (R1 + R2).'], rl: ['Load (optional)', 'A load in parallel with R2 lowers Vout: R2 is replaced by R2‖RL. Keep RL much larger than R2 for a stiff output.'] } }); },
        id: 'div', icon: '➗', title: 'Voltage divider (with optional load)', desc: 'Output voltage of a two-resistor divider.',
        formula: 'Vout = Vin·R2 / (R1 + R2)    with load: R2 → R2‖RL',
        inputs: [{ k: 'vin', l: 'Input voltage', u: 'V', v: 24, min: 0 }, { k: 'r1', l: 'R1 (top)', u: 'Ω', v: 10000, min: 0.001 }, { k: 'r2', l: 'R2 (bottom)', u: 'Ω', v: 4700, min: 0.001 }, { k: 'rl', l: 'Load RL (0 = none)', u: 'Ω', v: 0, min: 0 }],
        run: v => {
          const r2e = v.rl > 0 ? v.r2 * v.rl / (v.r2 + v.rl) : v.r2, vo = v.vin * r2e / (v.r1 + r2e), vu = v.vin * v.r2 / (v.r1 + v.r2), i = v.vin / (v.r1 + r2e);
          return { results: [R('Vout (loaded)', vo, 'V', 4, null, true), R('Vout (no load)', vu, 'V', 4), R('Loading error', vu ? (vo - vu) / vu * 100 : 0, '%', 2, vu && Math.abs((vo - vu) / vu) > 0.02 ? 'warn' : 'ok'), R('Divider current', i, 'A', 'auto'), R('Power in R1', i * i * v.r1, 'W', 'auto'), R('Total power', v.vin * i, 'W', 'auto')] };
        }
      },
      {
        id: 'rc', icon: '⏱️', title: 'RC / RL time constant', desc: 'Charging and decay of an RC or RL circuit.',
        formula: 'τ = R·C (RC)  or  L/R (RL)     charge: v = V(1 − e^(−t/τ))     decay: v = V·e^(−t/τ)',
        inputs: [{ k: 'm', l: 'Circuit', opts: [['rc', 'RC (capacitor)'], ['rl', 'RL (inductor)']], v: 'rc' }, { k: 'r', l: 'Resistance', u: 'Ω', v: 10000, min: 0.0001 }, { k: 'c', l: 'Capacitance', u: 'µF', v: 100, min: 0.0001, show: sh('rc') }, { k: 'l', l: 'Inductance', u: 'mH', v: 500, min: 0.0001, show: sh('rl') }, { k: 'vs', l: 'Source voltage / current', v: 24 }, { k: 't', l: 'Time t', u: 'ms', v: 1000, min: 0 }],
        run: v => {
          const tau = v.m === 'rc' ? v.r * v.c * 1e-6 : v.l * 1e-3 / v.r, t = v.t / 1000, up = 1 - Math.exp(-t / tau), dn = Math.exp(-t / tau);
          return { results: [R('Time constant τ', tau * 1000, 'ms', 'auto', null, true), R('Charge level at t', up * 100, '%', 2), R('Charging value at t', v.vs * up, '', 'auto'), R('Decayed value at t', v.vs * dn, '', 'auto'), R('Time to 63.2 % (1τ)', tau * 1000, 'ms', 'auto'), R('Time to 95 % (3τ)', 3 * tau * 1000, 'ms', 'auto'), R('Time to 99.3 % (5τ)', 5 * tau * 1000, 'ms', 'auto')], notes: ['After 5τ a circuit is considered fully charged / decayed. Capacitor discharge for safe working: wait ≥ 5τ.'] };
        }
      },
      {
        id: 'rlc', icon: '🎶', title: 'Series RLC – reactance, impedance, resonance', desc: 'Impedance at a frequency, phase angle, resonance and Q-factor.',
        formula: 'XL = 2πfL    XC = 1/(2πfC)    Z = √(R² + (XL − XC)²)    f₀ = 1/(2π√LC)    Q = (1/R)√(L/C)',
        inputs: [{ k: 'f', l: 'Frequency', u: 'Hz', v: 60, min: 0.001 }, { k: 'r', l: 'Resistance', u: 'Ω', v: 10, min: 0.000001 }, { k: 'l', l: 'Inductance', u: 'mH', v: 100, min: 0.000001 }, { k: 'c', l: 'Capacitance', u: 'µF', v: 50, min: 0.000001 }, { k: 'v', l: 'Applied voltage', u: 'V', v: 230, min: 0 }],
        run: v => {
          const w = 2 * PI * v.f, L = v.l * 1e-3, C = v.c * 1e-6, XL = w * L, XC = 1 / (w * C), X = XL - XC, Z = Math.hypot(v.r, X), f0 = 1 / (2 * PI * Math.sqrt(L * C)), Q = Math.sqrt(L / C) / v.r;
          return { results: [R('Inductive reactance XL', XL, 'Ω', 'auto'), R('Capacitive reactance XC', XC, 'Ω', 'auto'), R('Impedance Z', Z, 'Ω', 'auto', null, true), R('Phase angle', Math.atan2(X, v.r) * D, '°', 2), R('Power factor', v.r / Z, '', 4), R('Current', v.v / Z, 'A', 'auto'), R('Resonant frequency f₀', f0, 'Hz', 'auto', null, true), R('Q factor at resonance', Q, '', 3), R('Bandwidth f₀/Q', f0 / Q, 'Hz', 'auto')], verdict: { s: 'info', t: X > 0 ? 'Net inductive (current lags voltage).' : X < 0 ? 'Net capacitive (current leads voltage).' : 'At resonance – purely resistive.' } };
        }
      },
      {
        id: 'reactance', icon: '🌀', title: 'Reactance of an inductor or capacitor', desc: 'Reactance at a frequency and the frequency for a given reactance.',
        formula: 'XL = 2πfL    XC = 1/(2πfC)',
        inputs: [{ k: 'f', l: 'Frequency', u: 'Hz', v: 60, min: 0.001 }, { k: 'l', l: 'Inductance', u: 'mH', v: 10, min: 0.000001 }, { k: 'c', l: 'Capacitance', u: 'µF', v: 100, min: 0.000001 }],
        run: v => ({ results: [R('XL', 2 * PI * v.f * v.l * 1e-3, 'Ω', 'auto', null, true), R('XC', 1 / (2 * PI * v.f * v.c * 1e-6), 'Ω', 'auto', null, true), R('Capacitor kVAR at 440 V (3-ph, Δ)', 3 * (2 * PI * v.f * v.c * 1e-6) * 440 ** 2 / 1000, 'kVAR', 'auto'), R('Angular frequency ω', 2 * PI * v.f, 'rad/s', 'auto')] })
      },
      {
        fig: () => { const D = ETO.D; const SF = `fill="color-mix(in srgb,var(--accent) 16%,var(--card))" stroke="var(--ink-2)" stroke-width="2.2"`;
const SN = `fill="none" stroke="var(--ink-2)" stroke-width="2.2"`;
const DL = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--mut)" stroke-width="1.4" stroke-dasharray="5 4"/>`;
const DM = (x1, y1, x2, y2, t, tx, ty, a = 'middle') => `<line class="ar" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" marker-start="url(#ah)" marker-end="url(#ah)"/>` + (t ? D.t(tx, ty, t, 'lb', a) : '');
const GR = (k, inner) => `<g class="shp sh-${k}">` + D.hs(k, inner) + `</g>`;
const CSS = (id, key, ks) => `<style>#fg-${id} .shp{display:none}` + ks.map(k => `#fg-${id}[data-in-${key}="${k}"] .sh-${k}`).join(',') + `{display:inline}</style>`;
const NOTE = D.t(20, 258, 'Letters match the input boxes – not to scale', 'bs', 'start');

const RS = (p, q, lab, lx, ly, a) => { const mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, ang = Math.atan2(q[1] - p[1], q[0] - p[0]) * 180 / Math.PI; return `<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="var(--ink-2)" stroke-width="2.2"/><rect class="sym" x="${mx - 22}" y="${my - 8}" width="44" height="16" rx="3" transform="rotate(${ang} ${mx} ${my})"/>` + D.t(lx, ly, lab, 'lb', a); };
const T = (p, n, dx, dy) => D.dot(p[0], p[1]) + D.t(p[0] + dx, p[1] + dy, n, 'bl');
const A1 = [150, 40], B1 = [55, 205], C1 = [245, 205], A2 = [460, 40], B2 = [365, 205], C2 = [555, 205], N = [460, 145];
return ETO.fig({ id: 'gds', title: 'Star ↔ delta – the same three terminals A, B, C, two equivalent networks', w: 600, h: 270, minw: 420,
  svg: D.t(150, 252, 'DELTA (Δ)', 'zn') + D.hs('dl', RS(A1, B1, 'R_AB', 88, 118, 'end') + RS(B1, C1, 'R_BC', 150, 228) + RS(C1, A1, 'R_CA', 212, 118, 'start')) + T(A1, 'A', 0, -10) + T(B1, 'B', -14, 4) + T(C1, 'C', 14, 4) +
    D.t(305, 130, '⇄', 'bl') +
    D.t(460, 252, 'STAR (Y)', 'zn') + D.hs('st', RS(N, A2, 'R_A', 472, 92, 'start') + RS(N, B2, 'R_B', 398, 160, 'end') + RS(N, C2, 'R_C', 522, 160, 'start')) + D.dot(N[0], N[1]) + T(A2, 'A', 0, -10) + T(B2, 'B', -14, 4) + T(C2, 'C', 14, 4) +
    D.t(300, 180, 'equal: R_Y = R_Δ / 3', 'bs'),
  keys: { dl: ['Delta', 'Each resistor sits between two terminals: R_AB, R_BC, R_CA.'], st: ['Star', 'Each resistor runs from one terminal to the common star point: R_A, R_B, R_C. R_A = R_AB·R_CA / (R_AB + R_BC + R_CA).'] } }); },
        id: 'ds', icon: '🔺', title: 'Star ↔ delta conversion', desc: 'Transform a three-terminal delta network to star (or reverse).',
        formula: 'Δ→Y: R_A = R_AB·R_CA/Σ  etc., Σ = R_AB+R_BC+R_CA     Y→Δ: R_AB = (R_AR_B+R_BR_C+R_CR_A)/R_C',
        inputs: [{ k: 'm', l: 'Convert', opts: [['dy', 'Delta → Star'], ['yd', 'Star → Delta']], v: 'dy' }, { k: 'x', l: 'R_AB (delta) / R_A (star)', u: 'Ω', v: 30, min: 0.000001 }, { k: 'y', l: 'R_BC (delta) / R_B (star)', u: 'Ω', v: 30, min: 0.000001 }, { k: 'z', l: 'R_CA (delta) / R_C (star)', u: 'Ω', v: 30, min: 0.000001 }],
        run: v => {
          if (v.m === 'dy') { const s = v.x + v.y + v.z; return { results: [R('R_A', v.x * v.z / s, 'Ω', 'auto', null, true), R('R_B', v.x * v.y / s, 'Ω', 'auto', null, true), R('R_C', v.y * v.z / s, 'Ω', 'auto', null, true)], notes: ['Equal delta resistors R → star resistors R/3.'] }; }
          const s = v.x * v.y + v.y * v.z + v.z * v.x; return { results: [R('R_AB', s / v.z, 'Ω', 'auto', null, true), R('R_BC', s / v.x, 'Ω', 'auto', null, true), R('R_CA', s / v.y, 'Ω', 'auto', null, true)], notes: ['Equal star resistors R → delta resistors 3R.'] };
        }
      },
      {
        fig: () => { const D = ETO.D; const SF = `fill="color-mix(in srgb,var(--accent) 16%,var(--card))" stroke="var(--ink-2)" stroke-width="2.2"`;
const SN = `fill="none" stroke="var(--ink-2)" stroke-width="2.2"`;
const DL = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--mut)" stroke-width="1.4" stroke-dasharray="5 4"/>`;
const DM = (x1, y1, x2, y2, t, tx, ty, a = 'middle') => `<line class="ar" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" marker-start="url(#ah)" marker-end="url(#ah)"/>` + (t ? D.t(tx, ty, t, 'lb', a) : '');
const GR = (k, inner) => `<g class="shp sh-${k}">` + D.hs(k, inner) + `</g>`;
const CSS = (id, key, ks) => `<style>#fg-${id} .shp{display:none}` + ks.map(k => `#fg-${id}[data-in-${key}="${k}"] .sh-${k}`).join(',') + `{display:inline}</style>`;
const NOTE = D.t(20, 258, 'Letters match the input boxes – not to scale', 'bs', 'start');

const WD = (p, q) => { const mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, ang = Math.atan2(q[1] - p[1], q[0] - p[0]) * 180 / Math.PI; return `<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="var(--ink-2)" stroke-width="2.2"/><rect class="sym" x="${mx - 24}" y="${my - 9}" width="48" height="18" rx="4" transform="rotate(${ang} ${mx} ${my})"/>`; };
const L = (p, q, n) => `<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="var(--ink-2)" stroke-width="2.2"/>` + D.dot(p[0], p[1]) + D.t(q[0] + (q[0] > p[0] ? 8 : q[0] < p[0] ? -8 : 0), q[1] + (q[1] < p[1] ? -6 : 16), n, 'lb', q[0] > p[0] ? 'start' : q[0] < p[0] ? 'end' : 'middle');
const N = [170, 140], P1 = [170, 50], P2 = [92, 185], P3 = [248, 185];
const T1 = [170, 50], T2 = [80, 205], T3 = [260, 205];
return ETO.fig({ id: 'glp', title: 'Line and phase quantities – the selected connection (calculator defaults 440 V, 100 A)', w: 600, h: 270, minw: 420,
  svg: CSS('glp', 'c', ['y', 'd']) +
    GR('y', WD(N, P1) + WD(N, P2) + WD(N, P3) + D.dot(N[0], N[1]) + D.t(182, 130, 'N', 'bs', 'start') + L(P1, [170, 22], 'L1') + L(P2, [52, 207], 'L2') + L(P3, [288, 207], 'L3') +
      D.pa('190,46 190,28', 'c1') + D.t(198, 42, 'I_L', 'bs', 'start') + D.t(130, 100, 'V_ph', 'lb', 'end') + `<line class="ar dash" x1="70" y1="225" x2="270" y2="225" marker-start="url(#ah)" marker-end="url(#ah)"/>` + D.t(170, 245, 'V_L between two lines', 'bs') +
      D.t(340, 70, 'Star (Y)', 'bl', 'start') + D.t(340, 100, 'V_ph = V_L / √3 = 254 V', 'lb', 'start') + D.t(340, 124, 'I_ph = I_L = 100 A', 'lb', 'start') + D.t(340, 148, 'one winding sees the phase voltage', 'bs', 'start')) +
    GR('d', WD(T1, T2) + WD(T2, T3) + WD(T3, T1) + L(T1, [170, 22], 'L1') + L(T2, [48, 225], 'L2') + L(T3, [292, 225], 'L3') +
      D.pa('190,46 190,28', 'c1') + D.t(198, 42, 'I_L', 'bs', 'start') + D.t(98, 118, 'V_ph = V_L', 'lb', 'end') +
      D.t(340, 70, 'Delta (Δ)', 'bl', 'start') + D.t(340, 100, 'V_ph = V_L = 440 V', 'lb', 'start') + D.t(340, 124, 'I_ph = I_L / √3 = 57.7 A', 'lb', 'start') + D.t(340, 148, 'each line current feeds two windings', 'bs', 'start')) +
    D.t(340, 190, 'S = √3 · V_L · I_L in both', 'lb', 'start'),
  keys: { y: ['Star connection', 'Windings from each line to the star point N. Line voltage = √3 × winding voltage; line current = winding current.'], d: ['Delta connection', 'Each winding between two lines. Winding voltage = line voltage; line current = √3 × winding current.'] } }); },
        id: 'lp', icon: '🔱', title: 'Line / phase quantities (star & delta)', desc: 'Relationship between line and phase voltage / current for 3-phase connections.',
        formula: 'Star: V_L = √3·V_ph, I_L = I_ph     Delta: V_L = V_ph, I_L = √3·I_ph     S = √3·V_L·I_L',
        inputs: [{ k: 'c', l: 'Connection', opts: [['y', 'Star (Y)'], ['d', 'Delta (Δ)']], v: 'y' }, { k: 'vl', l: 'Line voltage', u: 'V', v: 440, min: 1 }, { k: 'il', l: 'Line current', u: 'A', v: 100, min: 0 }, { k: 'pf', l: 'Power factor', v: 0.85, min: 0.05, max: 1, step: 0.01 }],
        run: v => {
          const vph = v.c === 'y' ? v.vl / S3 : v.vl, iph = v.c === 'y' ? v.il : v.il / S3, s = S3 * v.vl * v.il / 1000;
          return { results: [R('Phase voltage', vph, 'V', 2, null, true), R('Phase current', iph, 'A', 2, null, true), R('Apparent power', s, 'kVA', 2), R('Active power', s * v.pf, 'kW', 2), R('Reactive power', s * Math.sin(Math.acos(v.pf)), 'kVAR', 2), R('Power per phase', s / 3, 'kVA', 2)] };
        }
      },
      {
        id: 'pu', icon: '📏', title: 'Per-unit bases', desc: 'Base current and impedance for a system, and conversion of ohms ↔ per-unit.',
        formula: 'I_base = S_base/(√3·V_base)    Z_base = V_base²/S_base    Z_pu = Z_Ω/Z_base',
        inputs: [{ k: 's', l: 'Base power', u: 'kVA', v: 1000, min: 0.001 }, { k: 'v', l: 'Base voltage (line)', u: 'V', v: 440, min: 1 }, { k: 'z', l: 'Impedance (Ω)', u: 'Ω', v: 0.02, min: 0 }, { k: 'zp', l: 'Impedance (per-unit)', u: 'pu', v: 0.05, min: 0 }],
        run: v => {
          const ib = v.s * 1000 / (S3 * v.v), zb = v.v ** 2 / (v.s * 1000);
          return { results: [R('Base current', ib, 'A', 'auto'), R('Base impedance', zb, 'Ω', 'auto', null, true), R('Z (Ω) in per-unit', v.z / zb, 'pu', 'auto'), R('Z (Ω) in per cent', v.z / zb * 100, '%', 'auto'), R('Z (pu) in ohms', v.zp * zb, 'Ω', 'auto', null, true)] };
        }
      },
      {
        id: 'pubase', icon: '🔄', title: 'Change of base (impedance %)', desc: 'Re-express a machine / transformer impedance on a different MVA and voltage base.',
        formula: 'Z_new = Z_old × (S_new/S_old) × (V_old/V_new)²',
        inputs: [{ k: 'z', l: 'Impedance on old base', u: '%', v: 6, min: 0 }, { k: 'so', l: 'Old base power', u: 'kVA', v: 1250, min: 0.001 }, { k: 'sn', l: 'New base power', u: 'kVA', v: 10000, min: 0.001 }, { k: 'vo', l: 'Old base voltage', u: 'V', v: 440, min: 1 }, { k: 'vn', l: 'New base voltage', u: 'V', v: 440, min: 1 }],
        run: v => ({ results: [R('Impedance on new base', v.z * v.sn / v.so * (v.vo / v.vn) ** 2, '%', 'auto', null, true), R('In per-unit', v.z / 100 * v.sn / v.so * (v.vo / v.vn) ** 2, 'pu', 'auto')] })
      },
      {
        id: 'energy', icon: '🧾', title: 'Energy, fuel & running cost', desc: 'Energy used by a load and the fuel / cost of generating it.',
        formula: 'kWh = kW × hours     fuel (t) = kWh × SFOC / 10⁶',
        inputs: [{ k: 'p', l: 'Average load', u: 'kW', v: 450, min: 0 }, { k: 'h', l: 'Hours per day', u: 'h', v: 24, min: 0, max: 24 }, { k: 'd', l: 'Days', v: 30, min: 0 }, { k: 'sf', l: 'Generator SFOC', u: 'g/kWh', v: 210, min: 1 }, { k: 'rho', l: 'Fuel density', u: 'kg/L', v: 0.85, min: 0.5, step: 0.01 }, { k: 'pr', l: 'Fuel price', u: 'per tonne', v: 650, min: 0 }],
        run: v => {
          const e = v.p * v.h * v.d, t = e * v.sf / 1e6;
          return { results: [R('Energy', e, 'kWh', 0, null, true), R('Energy', e / 1000, 'MWh', 2), R('Fuel burnt', t, 'tonnes', 2), R('Fuel burnt', t * 1000 / v.rho, 'litres', 0), R('Fuel cost', t * v.pr, '', 0, null, true), R('Cost per kWh', v.sf / 1e6 * v.pr, '', 4)] };
        }
      },
      {
        id: 'stored', icon: '🔋', title: 'Stored energy (capacitor, inductor, flywheel)', desc: 'Energy stored in a capacitor, an inductor or a rotating mass.',
        formula: 'E = ½CV²    E = ½LI²    E = ½Jω²',
        inputs: [{ k: 'c', l: 'Capacitance', u: 'mF', v: 15, min: 0 }, { k: 'v', l: 'Voltage', u: 'V', v: 600, min: 0 }, { k: 'l', l: 'Inductance', u: 'H', v: 0.5, min: 0 }, { k: 'i', l: 'Current', u: 'A', v: 20, min: 0 }, { k: 'j', l: 'Moment of inertia', u: 'kg·m²', v: 50, min: 0 }, { k: 'n', l: 'Speed', u: 'rpm', v: 1780, min: 0 }],
        run: v => ({ results: [R('Capacitor energy', 0.5 * v.c * 1e-3 * v.v ** 2 / 1000, 'kJ', 'auto', null, true), R('Capacitor charge Q', v.c * 1e-3 * v.v, 'C', 'auto'), R('Inductor energy', 0.5 * v.l * v.i ** 2, 'J', 'auto', null, true), R('Rotating mass energy', 0.5 * v.j * (2 * PI * v.n / 60) ** 2 / 1000, 'kJ', 'auto', null, true)], notes: ['A 15 mF DC link at 600 V stores 2.7 kJ – lethal. Always wait for the drive discharge time and verify with a meter.'] })
      },
      {
        id: 'rcode', icon: '🎨', title: 'Resistor colour code', desc: 'Decode 4-band and 5-band resistors.',
        formula: 'value = (digits) × multiplier ± tolerance',
        inputs: [{ k: 'm', l: 'Bands', opts: [['4', '4 bands'], ['5', '5 bands']], v: '4' }, { k: 'a', l: 'Band 1', opts: dig, v: '4' }, { k: 'b', l: 'Band 2', opts: dig, v: '7' }, { k: 'c', l: 'Band 3 (digit)', opts: dig, v: '0', show: v => v.m === '5' }, { k: 'x', l: 'Multiplier', opts: mul, v: '2' }, { k: 't', l: 'Tolerance', opts: tolo, v: 'tgo' }],
        run: v => {
          const digits = v.m === '5' ? +v.a * 100 + +v.b * 10 + +v.c : +v.a * 10 + +v.b, mu = COL.find(c => c[0] === String(v.x))[3], tol = TOL[v.t], val = digits * mu;
          return { results: [R('Resistance', ohm(val), '', 0, null, true), R('Tolerance', '±' + tol + ' %', ''), R('Minimum', ohm(val * (1 - tol / 100)), '', 0), R('Maximum', ohm(val * (1 + tol / 100)), '', 0)] };
        }
      }
    ]
  });
})();
