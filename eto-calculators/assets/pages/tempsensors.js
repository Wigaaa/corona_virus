(function () {
  const { R, lvl, res } = ETO;
  const A = 3.9083e-3, B = -5.775e-7, C = -4.183e-12;
  const rtd = (t, r0) => r0 * (1 + A * t + B * t * t + (t < 0 ? C * (t - 100) * t ** 3 : 0));
  const rtdInv = (r, r0) => { if (r >= r0) return (-A + Math.sqrt(A * A - 4 * B * (1 - r / r0))) / (2 * B); let t = (r / r0 - 1) / A; for (let i = 0; i < 50; i++) { const f = rtd(t, r0) - r, d = r0 * (A + 2 * B * t + C * (4 * t ** 3 - 300 * t * t)); t -= f / d; } return t; };
  const poly = (c, t) => c.reduce((s, k, i) => s + k * t ** i, 0);
  const K_POS = [-1.7600413686e-2, 3.8921204975e-2, 1.8558770032e-5, -9.9457592874e-8, 3.1840945719e-10, -5.6072844889e-13, 5.6075059059e-16, -3.2020720003e-19, 9.7151147152e-23, -1.2104721275e-26];
  const K_NEG = [0, 3.9450128025e-2, 2.3622373598e-5, -3.2858906784e-7, -4.9904828777e-9, -6.7509059173e-11, -5.7410327428e-13, -3.1088872894e-15, -1.0451609365e-17, -1.9889266878e-20, -1.6322697486e-23];
  const J = [0, 5.0381187815e-2, 3.0475836930e-5, -8.5681065720e-8, 1.3228195295e-10, -1.7052958337e-13, 2.0948090697e-16, -1.2538395336e-19, 1.5631725697e-23];
  const TC = { K: { E: t => (t >= 0 ? poly(K_POS, t) + 0.1185976 * Math.exp(-1.183432e-4 * (t - 126.9686) ** 2) : poly(K_NEG, t)), lo: -270, hi: 1372 }, J: { E: t => poly(J, t), lo: -210, hi: 760 } };
  const tcInv = (type, e) => { const T = TC[type]; let lo = T.lo, hi = T.hi; if (e < T.E(lo) || e > T.E(hi)) return NaN; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (T.E(m) < e) lo = m; else hi = m; } return (lo + hi) / 2; };
  ETO.page({
    title: 'Temperature Sensors', icon: '🌡️', accent: '#e11d48',
    subtitle: 'RTD and thermocouple conversions using the standard reference functions (IEC 60751, IEC 60584 / ITS-90), plus wiring errors and motor PTC checks.',
    refs: ['IEC 60751', 'IEC 60584-1', 'ITS-90 (BIPM)', 'IEC 60947-8'],
    calcs: [
      {
        id: 'pt', icon: '🌡️', title: 'Pt100 / Pt1000 resistance ↔ temperature', desc: 'Callendar–Van Dusen equation (IEC 60751, α = 0.00385) with tolerance classes.',
        formula: 'R(t) = R0[1 + At + Bt² + C(t − 100)t³]   (C = 0 for t ≥ 0)   A = 3.9083e-3, B = −5.775e-7, C = −4.183e-12',
        inputs: [{ k: 'r0', l: 'Sensor', opts: [[100, 'Pt100'], [500, 'Pt500'], [1000, 'Pt1000']], v: 100 }, { k: 'm', l: 'Convert', opts: [['r', 'Resistance → temperature'], ['t', 'Temperature → resistance']], v: 'r' }, { k: 'x', l: 'Value (Ω or °C)', v: 119.4 }],
        run: v => {
          const t = v.m === 'r' ? rtdInv(v.x, v.r0) : v.x, r = v.m === 'r' ? v.x : rtd(v.x, v.r0); if (t < -200 || t > 850) throw new Error('Outside the IEC 60751 range (−200 … 850 °C)');
          return { results: [R('Temperature', t, '°C', 2, null, v.m === 'r'), R('Resistance', r, 'Ω', 3, null, v.m === 't'), R('Sensitivity at this point', v.r0 * (A + 2 * B * t), 'Ω/°C', 4), R('Class AA tolerance', 0.1 + 0.0017 * Math.abs(t), '± °C', 2), R('Class A tolerance', 0.15 + 0.002 * Math.abs(t), '± °C', 2), R('Class B tolerance', 0.3 + 0.005 * Math.abs(t), '± °C', 2)], notes: ['Open-circuit reads very high (> 400 Ω for Pt100) and short-circuit ≈ 0 Ω – both should raise a sensor-fault alarm.'] };
        }
      },
      {
        fig: () => { const D = ETO.D; const TM = (x, y, s = '') => `<circle cx="${x}" cy="${y}" r="4.5" fill="var(--card)" stroke="var(--ink-2)" stroke-width="2"/>` + (s ? D.t(x, y - 9, s, 'bs') : '');
const RH = (x, y, w = 50) => `<rect class="sym" x="${x}" y="${y - 7}" width="${w}" height="14" rx="3"/>`;
const f1 = (x, d = 1) => x.toFixed(d);

const rl = 50 * res('Cu', 0.75, 20), e2 = 2 * rl / 0.385, e3 = rl * 0.02 / 0.385;
const P = (x0, title, n) => {
  const ys = n === 2 ? [100, 200] : n === 3 ? [90, 190, 220] : [80, 110, 190, 220], top = n === 4 ? 2 : 1;
  let s = D.t(x0 + 120, 40, title, 'bl') + D.box(x0 + 10, 60, 70, 180, 'Input', '', 'in' + n) + `<rect class="sym" x="${x0 + 222}" y="128" width="16" height="44" rx="3"/>` + D.t(x0 + 246, 155, 'RT', 'lb', 'start') +
    D.w(`${x0 + 230},${ys[0]} ${x0 + 230},128`) + D.w(`${x0 + 230},172 ${x0 + 230},${ys[ys.length - 1]}`);
  ys.forEach((y, i) => { s += D.w(`${x0 + 80},${y} ${x0 + 130},${y}`) + RH(x0 + 130, y, 34) + D.w(`${x0 + 164},${y} ${x0 + 230},${y}`); if (i && i !== top && i !== ys.length - 1 || (i && i < top)) s += D.dot(x0 + 230, y); });
  if (n === 3) s += D.dot(x0 + 230, 190); if (n === 4) s += D.dot(x0 + 230, 110) + D.dot(x0 + 230, 190);
  return s;
};
return ETO.fig({ id: 'crt', title: 'RTD wiring – what the lead resistance does in each method (Pt100, 50 m of 0.75 mm²)', w: 860, h: 320, minw: 700,
  svg: D.hs('w2', P(0, '2-wire', 2) + D.pa('100,92 120,92', 'c1') + D.pa('120,208 100,208', 'c1')) +
    D.hs('w3', P(290, '3-wire', 3) + D.pa('390,82 410,82', 'c1') + D.pa('410,228 390,228', 'c1')) +
    D.hs('w4', P(580, '4-wire', 4) + D.pa('680,72 700,72', 'c1') + D.pa('700,228 680,228', 'c1') + D.t(668, 75, 'I', 'bs', 'start') + D.t(668, 105, 'V', 'bs', 'start') + D.t(668, 185, 'V', 'bs', 'start') + D.t(668, 215, 'I', 'bs', 'start')) +
    D.t(147, 78, 'RL', 'bs') + D.t(437, 68, 'RL', 'bs') + D.t(727, 58, 'RL', 'bs') +
    D.t(120, 268, 'reads RT + 2 RL', 'lb') + D.t(120, 286, '≈ +' + f1(e2, 2) + ' °C error', 'warn') +
    D.t(410, 268, 'RL in both arms cancel', 'lb') + D.t(410, 286, '2 % imbalance → ≈ ' + f1(e3, 3) + ' °C', 'bs') +
    D.t(700, 268, 'sense leads carry no current', 'lb') + D.t(700, 286, 'lead error ≈ 0', 'bs') +
    D.t(430, 312, 'Each lead ≈ ' + f1(rl, 3) + ' Ω; Pt100 changes ≈ 0.385 Ω per °C', 'bs'),
  keys: {
    w2: ['2-wire', 'The measuring current flows through both leads, so the input sees RT + 2 RL – every ohm of cable reads as about 2.6 °C on a Pt100.'],
    w3: ['3-wire', 'One lead is in each arm of the input bridge and the third carries no measuring current, so equal lead resistances cancel. Only the difference between the leads gives an error.'],
    w4: ['4-wire', 'Two leads carry the current (I); two separate leads sense the voltage at the RTD itself (V). The sense leads carry practically no current, so the lead resistance does not enter the reading.'],
    in2: ['Input', 'Temperature transmitter or input card.'], in3: ['Input', 'Temperature transmitter or input card.'], in4: ['Input', 'Temperature transmitter or input card.'] } }); },
        id: 'lead', icon: '🧵', title: 'RTD lead-wire error (2 / 3 / 4-wire)', desc: 'How much the cable adds to the reading for each wiring method.',
        formula: '2-wire error ≈ R_leads / (R0 × 0.00385) °C     3-wire: only the lead imbalance counts     4-wire: ≈ 0',
        inputs: [{ k: 'r0', l: 'Sensor', opts: [[100, 'Pt100'], [1000, 'Pt1000']], v: 100 }, { k: 'l', l: 'Cable length (one way)', u: 'm', v: 50, min: 0 }, { k: 's', l: 'Conductor size', u: 'mm²', v: 0.75, min: 0.1 }, { k: 'imb', l: '3-wire lead imbalance', u: '%', v: 2, min: 0 }],
        run: v => {
          const rl = v.l * res('Cu', v.s, 20), sens = v.r0 * 0.00385, e2 = 2 * rl / sens, e3 = rl * v.imb / 100 / sens;
          return { results: [R('Resistance per lead', rl, 'Ω', 3), R('2-wire error', e2, '°C', 2, lvl(e2, 0.5, 2), true), R('3-wire error', e3, '°C', 3, lvl(e3, 0.5, 2)), R('4-wire error', 0, '°C', 0, 'ok')], notes: ['Pt1000 reduces lead error 10× compared with Pt100 for 2-wire connections.'] };
        }
      },
      {
        fig: () => { const D = ETO.D; const TM = (x, y, s = '') => `<circle cx="${x}" cy="${y}" r="4.5" fill="var(--card)" stroke="var(--ink-2)" stroke-width="2"/>` + (s ? D.t(x, y - 9, s, 'bs') : '');
const RH = (x, y, w = 50) => `<rect class="sym" x="${x}" y="${y - 7}" width="${w}" height="14" rx="3"/>`;
const f1 = (x, d = 1) => x.toFixed(d);

const ec = TC.K.E(30), th = tcInv('K', 19.5 + ec), tn = tcInv('K', 19.5), f = (x, d) => x.toFixed(d);
return ETO.fig({ id: 'ctc', title: 'Thermocouple – the reading depends on both ends (type K, calculator defaults)', w: 860, h: 300, minw: 660,
  svg: D.hs('hj', `<rect x="30" y="80" width="110" height="120" rx="10" fill="color-mix(in srgb,#dc2626 14%,var(--card))" stroke="#dc2626" stroke-width="1.8"/><circle cx="110" cy="140" r="7" fill="#dc2626"/>`) + D.t(85, 106, 'process', 'bs') + D.t(85, 182, 'hot junction', 'lb') +
    D.hs('tw', `<polyline points="110,140 150,120 560,120" fill="none" stroke="#16a34a" stroke-width="4"/><polyline points="110,140 150,160 560,160" fill="none" stroke="#94a3b8" stroke-width="4"/>`) +
    D.t(330, 110, '+ NiCr (green)', 'bs') + D.t(330, 182, '− NiAl (white)', 'bs') + D.t(330, 76, 'thermocouple / extension cable of the same type', 'lb') +
    D.hs('tb', `<rect x="560" y="96" width="70" height="88" rx="8" fill="color-mix(in srgb,var(--accent) 12%,var(--card))" stroke="var(--ink-2)" stroke-width="1.8"/>` + TM(580, 120) + TM(580, 160) + TM(610, 120) + TM(610, 160)) +
    D.t(595, 88, 'terminals', 'bs') + D.t(595, 208, 'cold junction 30 °C', 'lb') +
    D.hs('cjc', `<rect x="572" y="134" width="46" height="12" rx="3" fill="#f59e0b"/>`) + D.t(595, 226, 'CJC sensor measures it', 'bs') +
    D.hs('cu', `<polyline points="615,120 700,120" fill="none" stroke="#b45309" stroke-width="3"/><polyline points="615,160 700,160" fill="none" stroke="#b45309" stroke-width="3"/>`) + D.t(658, 110, 'copper', 'bs') +
    D.box(700, 90, 130, 100, 'Input', 'mV + CJC', 'mv') +
    D.t(430, 254, 'Measured ' + f(19.5, 1) + ' mV = E(T hot) − E(30 °C)   →   add E(30 °C) = ' + f(ec, 3) + ' mV → ' + f(19.5 + ec, 3) + ' mV → ' + f(th, 1) + ' °C', 'lb') +
    D.t(430, 276, 'Without cold-junction compensation the same 19.5 mV reads ' + f(tn, 1) + ' °C – ' + f(th - tn, 1) + ' °C too low', 'warn'),
  keys: {
    hj: ['Hot junction', 'Where the two metals are joined, in the process. The emf comes from the temperature difference between this end and the cold end.'],
    tw: ['Thermocouple / extension cable', 'Must be the same type (K) all the way to the terminals – copper or the wrong type makes extra junctions and errors. IEC 60584-3 colours for K: + green, − white.'],
    tb: ['Terminals = cold junction', 'Where the thermocouple metals meet the copper of the instrument. Their temperature is the reference temperature.'],
    cjc: ['CJC sensor', 'Measures the terminal temperature so the instrument can add E(T cold) back to the measured emf.'],
    cu: ['Copper wiring', 'From the cold junction onwards ordinary copper is correct.'],
    mv: ['Input', 'Measures the mV, adds the CJC emf and converts with the IEC 60584-1 reference function.'] } }); },
        id: 'tc', icon: '🔥', title: 'Thermocouple type K / J (with cold-junction compensation)', desc: 'Convert a measured thermocouple voltage to temperature (correcting for the reference / terminal temperature), or temperature to emf.',
        formula: 'E(T_hot) = E_measured + E(T_cold)   →   T_hot = E⁻¹(…)   IEC 60584-1 (ITS-90) reference functions',
        inputs: [{ k: 'ty', l: 'Type', opts: [['K', 'Type K (NiCr-NiAl)'], ['J', 'Type J (Fe-CuNi)']], v: 'K' }, { k: 'm', l: 'Convert', opts: [['e', 'Measured mV → temperature'], ['t', 'Temperature → emf (mV)']], v: 'e' }, { k: 'x', l: 'Value (mV or °C)', v: 19.5 }, { k: 'tc', l: 'Cold-junction (terminal) temperature', u: '°C', v: 30 }],
        run: v => {
          const T = TC[v.ty]; if (v.tc < T.lo || v.tc > T.hi) throw new Error('Cold-junction temperature out of range');
          if (v.m === 'e') { const et = v.x + T.E(v.tc), t = tcInv(v.ty, et); if (!isFinite(t)) throw new Error('emf outside the type ' + v.ty + ' range'); return { results: [R('Hot-junction temperature', t, '°C', 1, null, true), R('Total emf (referred to 0 °C)', et, 'mV', 3), R('Error if CJC ignored', t - tcInv(v.ty, v.x), '°C', 1, 'warn')] }; }
          if (v.x < T.lo || v.x > T.hi) throw new Error('Temperature outside the type ' + v.ty + ' range');
          return { results: [R('emf at 0 °C reference', T.E(v.x), 'mV', 3, null, true), R('emf measured with cold junction at ' + v.tc + ' °C', T.E(v.x) - T.E(v.tc), 'mV', 3)] };
        }
      },
      {
        fig: () => { const D = ETO.D; const TM = (x, y, s = '') => `<circle cx="${x}" cy="${y}" r="4.5" fill="var(--card)" stroke="var(--ink-2)" stroke-width="2"/>` + (s ? D.t(x, y - 9, s, 'bs') : '');
const RH = (x, y, w = 50) => `<rect class="sym" x="${x}" y="${y - 7}" width="${w}" height="14" rx="3"/>`;
const f1 = (x, d = 1) => x.toFixed(d);

const X = r => 120 + 175 * (Math.log10(r) - 1);
const PT = x => `<rect x="${x - 16}" y="88" width="32" height="14" rx="2" fill="var(--card)" stroke="var(--ink-2)" stroke-width="2"/><line x1="${x - 20}" y1="106" x2="${x + 20}" y2="84" stroke="var(--ink-2)" stroke-width="1.6"/>`;
const Z = (a, b, c, o) => `<rect x="${X(a)}" y="214" width="${X(b) - X(a)}" height="22" fill="${c}" opacity="${o}"/>`;
return ETO.fig({ id: 'cth', title: 'Motor PTC chain – three sensors in series to a thermistor relay', w: 860, h: 310, minw: 640,
  svg: `<rect class="blk" x="40" y="40" width="320" height="130" rx="10"/>` + D.t(56, 62, 'Motor (sensors in the windings)', 'bs', 'start') +
    D.w('70,95 94,95') + D.hs('pt', PT(110) + PT(200) + PT(290)) + D.w('126,95 184,95') + D.w('216,95 274,95') + D.w('306,95 330,95') + D.t(110, 124, 'U', 'bs') + D.t(200, 124, 'V', 'bs') + D.t(290, 124, 'W', 'bs') +
    D.w('330,95 400,95') + D.w('70,95 70,140 400,140') + TM(404, 95, 'T1') + TM(404, 140, 'T2') +
    D.w('409,95 520,95') + D.w('409,140 520,140') + D.box(520, 70, 160, 100, 'PTC relay', 'IEC 60947-8', 'rel') +
    D.w('680,120 730,120') + D.ct(742, 120, 'k', '', true) + D.w('748,120 790,120') + D.t(742, 164, 'trip contact', 'bs') + D.t(742, 180, 'closed = healthy', 'bs') + D.t(800, 124, 'to starter', 'bs', 'start') +
    D.t(464, 84, 'measure here:', 'bs') + D.t(462, 160, 'low-voltage meter', 'bs') +
    D.hs('sc', Z(10, 20, '#dc2626', .75) + Z(20, 750, '#16a34a', .7) + Z(750, 2700, '#f59e0b', .75) + Z(2700, 20000, '#dc2626', .65) + Z(20000, 100000, '#7f1d1d', .7)) +
    D.t(X(14), 208, 'short', 'bs') + D.t(X(122), 208, 'healthy cold (3 sensors)', 'bs') + D.t(X(1420), 208, 'warm', 'bs') + D.t(X(7350), 208, 'trip zone', 'bs') + D.t(X(44700), 208, 'open', 'bs') +
    [[20, '20'], [750, '750'], [1500, '1.5 k'], [2700, '2.7 k'], [20000, '20 k']].map(([r, s]) => `<line x1="${X(r)}" y1="236" x2="${X(r)}" y2="242" stroke="var(--ink-2)" stroke-width="1.4"/>` + D.t(X(r), 254, s, 'bs')).join('') + D.t(X(10), 254, '10 Ω', 'bs', 'start') + D.t(820, 254, '100 kΩ', 'bs', 'end') +
    D.hs('rd', `<polygon points="${X(310) - 7},266 ${X(310) + 7},266 ${X(310)},240" fill="var(--ink)"/>`) + D.t(X(310), 282, 'reading 310 Ω (default)', 'lb') +
    D.t(430, 302, 'Relay trips ≈ 2.7–3.1 kΩ and resets ≈ 1.5–1.65 kΩ; < 20 Ω = short circuit (log scale)', 'bs'),
  keys: {
    pt: ['PTC sensors', 'One in each phase winding (DIN 44081/44082). Low resistance when cold; at the rated response temperature the resistance rises steeply.'],
    rel: ['PTC (thermistor) relay', 'Trips when the chain resistance rises past its trip level and resets when it falls back; many also detect a short circuit in the chain.'],
    k: ['Trip contact', 'Closed while the chain is healthy. Opens the starter control circuit (or raises an alarm) on over-temperature or an open chain.'],
    sc: ['Resistance zones', 'From the calculator: healthy cold ≤ 250 Ω per sensor (750 Ω for 3), near-trip above 1.5 kΩ, trip ≈ 2.7 kΩ, open circuit above 20 kΩ.'],
    rd: ['Example reading', 'The calculator default of 310 Ω for 3 sensors – healthy. Measure with a low-voltage ohmmeter only: never megger a PTC chain or apply more than 2.5 V.'] } }); },
        id: 'ptc', icon: '🧯', title: 'Motor PTC thermistor chain check', desc: 'Interpret a cold resistance reading of a motor PTC chain (DIN 44081/44082 sensors, IEC 60947-8 relays).',
        formula: 'Cold: ≤ 250 Ω per sensor (≤ 750 Ω for 3 in series)   relay trips ≈ 2.7–3.1 kΩ, resets ≈ 1.5–1.65 kΩ, short < 20 Ω',
        inputs: [{ k: 'n', l: 'Sensors in series', opts: [[1, '1'], [3, '3 (one per phase)'], [6, '6 (3 + 3)']], v: 3 }, { k: 'r', l: 'Measured chain resistance', u: 'Ω', v: 310, min: 0 }],
        run: v => {
          const cold = 250 * v.n, s = v.r < 20 ? ['bad', 'Short circuit in sensor chain – motor thermal protection lost.'] : v.r <= cold ? ['ok', 'Healthy (cold) – below ' + cold + ' Ω.'] : v.r < 1500 ? ['warn', 'Higher than normal cold value – sensor warming or degraded / loose connection.'] : v.r < 2700 ? ['warn', 'Near trip zone – winding hot or sensor faulty.'] : v.r > 20000 ? ['bad', 'Open circuit – broken sensor / wiring (relay will show trip).'] : ['bad', 'In trip zone – winding over-temperature (if cold motor: faulty sensor).'];
          return { results: [R('Chain resistance', v.r, 'Ω', 0, s[0], true), R('Max healthy cold value', cold, 'Ω', 0)], verdict: { s: s[0], t: s[1] }, notes: ['Never megger or apply > 2.5 V to PTC sensors – use a low-voltage ohmmeter.'] };
        }
      }
    ]
  });
})();
