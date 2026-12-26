(function () {
  const { R, lvl, S3 } = ETO;
  const PI = Math.PI, D = 180 / PI, G = 9.80665;
  const MOTORS = [0.37, 0.55, 0.75, 1.1, 1.5, 2.2, 3, 4, 5.5, 7.5, 11, 15, 18.5, 22, 30, 37, 45, 55, 75, 90, 110, 132, 160, 200, 250, 315, 355, 400];
  ETO.page({
    title: 'Mechanical, Fluid & Thermal', icon: '🔧', accent: '#65a30d',
    subtitle: 'Mechanical power and drives, rigging, pumps and pipe flow, heating, expansion, fuel efficiency and ventilation – the non-electrical half of an ETO\'s day.',
    refs: ['ISO 80000', 'ISO 5167 / pipe flow', 'LOLER / rigging practice'],
    calcs: [
      {
        id: 'pts', icon: '⚙️', title: 'Power – torque – speed', desc: 'Solve for any one of shaft power, torque or speed.',
        formula: 'P (kW) = T (N·m) × N (rpm) / 9549',
        inputs: [{ k: 's', l: 'Solve for', opts: [['p', 'Power'], ['t', 'Torque'], ['n', 'Speed']], v: 'p' }, { k: 'p', l: 'Power', u: 'kW', v: 90, min: 0.000001, show: v => v.s !== 'p' }, { k: 't', l: 'Torque', u: 'N·m', v: 484, min: 0.000001, show: v => v.s !== 't' }, { k: 'n', l: 'Speed', u: 'rpm', v: 1775, min: 0.000001, show: v => v.s !== 'n' }],
        run: v => {
          const p = v.s === 'p' ? v.t * v.n / 9549.3 : v.p, t = v.s === 't' ? 9549.3 * v.p / v.n : v.t, n = v.s === 'n' ? 9549.3 * v.p / v.t : v.n;
          return { results: [R('Power', p, 'kW', 'auto', null, v.s === 'p'), R('Power', p / 0.74569987, 'HP', 'auto'), R('Torque', t, 'N·m', 'auto', null, v.s === 't'), R('Torque', t * 0.7375621, 'lbf·ft', 'auto'), R('Speed', n, 'rpm', 'auto', null, v.s === 'n'), R('Angular speed', 2 * PI * n / 60, 'rad/s', 'auto')] };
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

const GE = (cx, cy, r, n, fill, ph = 0) => { let p = ''; for (let i = 0; i < n * 4; i++) { const a = (i / 4 + ph) / n * 2 * Math.PI, rr = (i % 4 < 2) ? r + 4 : r - 4; p += `${cx + rr * Math.cos(a)},${cy + rr * Math.sin(a)} `; } return `<polygon points="${p}" fill="${fill}" stroke="var(--ink-2)" stroke-width="1.4"/>` + D.dot(cx, cy); };
const g1 = 'color-mix(in srgb,#16a34a 22%,var(--card))', g2 = 'color-mix(in srgb,var(--accent) 18%,var(--card))', g3 = 'color-mix(in srgb,#f59e0b 28%,var(--card))';
return ETO.fig({ id: 'ggr', title: 'Gear train – tooth counts from the calculator defaults (selected stages)', w: 600, h: 290, minw: 420,
  svg: CSS('ggr', 'st', ['1', '2']) +
    D.hs('z2', GE(210, 140, 100, 80, g2, 0.375)) + D.hs('z1', GE(85, 140, 25, 20, g1, -0.125)) + D.t(85, 186, 'Z₁ 20', 'lb') + D.t(85, 202, 'driver', 'bs') + D.t(210, 262, 'Z₂ 80', 'lb') +
    GR('2', D.hs('z4', GE(322.5, 140, 90, 72, g2, 0.375)) + GE(210, 140, 22.5, 18, g3, -0.125) + D.t(210, 128, 'Z₃', 'bs') + D.t(322.5, 252, 'Z₄ 72', 'lb') + D.t(430, 196, 'Z₃ and Z₄ turn in a', 'bs', 'start') + D.t(430, 212, 'second plane, in front', 'bs', 'start')) +
    GR('1', D.t(430, 80, 'ratio = Z₂ / Z₁', 'lb', 'start') + D.t(430, 104, '= 80 / 20 = 4 : 1', 'lb', 'start') + D.t(430, 134, '1780 rpm → 445 rpm', 'bs', 'start') + D.t(430, 152, 'torque × 4 (less losses)', 'bs', 'start')) +
    GR('2', D.t(430, 60, 'Z₃ on the Z₂ shaft', 'bs', 'start') + D.t(430, 90, 'ratio = Z₂/Z₁ × Z₄/Z₃', 'lb', 'start') + D.t(430, 114, '= 4 × 4 = 16 : 1', 'lb', 'start') + D.t(430, 144, '1780 rpm → 111 rpm', 'bs', 'start') + D.t(430, 162, 'torque × 16 (less losses)', 'bs', 'start')),
  keys: { z1: ['Driver Z₁', 'Input gear (or pulley).'], z2: ['Driven Z₂', 'Ratio Z₂ / Z₁; speed falls and torque rises by the same ratio.'], z4: ['Stage 2 driven Z₄', 'Driven by Z₃, which is fixed on the Z₂ shaft.'], '2': ['Second stage', 'Stage ratios multiply.'], '1': ['Single stage', 'One gear pair.'] } }); },
        id: 'gear', icon: '🛞', title: 'Gear / pulley ratio', desc: 'Output speed and torque for one or two gear (or pulley) stages.',
        formula: 'ratio = (Z₂/Z₁)(Z₄/Z₃)     n_out = n_in / ratio     T_out = T_in × ratio × η^stages',
        inputs: [{ k: 'st', l: 'Stages', opts: [[1, '1 stage'], [2, '2 stages']], v: 1 }, { k: 'z1', l: 'Driver teeth / diameter Z₁', v: 20, min: 1 }, { k: 'z2', l: 'Driven teeth / diameter Z₂', v: 80, min: 1 }, { k: 'z3', l: 'Stage 2 driver Z₃', v: 18, min: 1, show: v => +v.st === 2 }, { k: 'z4', l: 'Stage 2 driven Z₄', v: 72, min: 1, show: v => +v.st === 2 }, { k: 'n', l: 'Input speed', u: 'rpm', v: 1780, min: 0.001 }, { k: 'p', l: 'Input power', u: 'kW', v: 30, min: 0.001 }, { k: 'e', l: 'Efficiency per stage', u: '%', v: 97, min: 50, max: 100 }],
        run: v => {
          const two = +v.st === 2, ratio = (v.z2 / v.z1) * (two ? v.z4 / v.z3 : 1), eta = (v.e / 100) ** (two ? 2 : 1), nout = v.n / ratio, tin = 9549.3 * v.p / v.n;
          return { results: [R('Reduction ratio', ratio, ': 1', 4, null, true), R('Output speed', nout, 'rpm', 'auto', null, true), R('Output torque', tin * ratio * eta, 'N·m', 'auto'), R('Output power', v.p * eta, 'kW', 'auto'), R('Gearbox loss', v.p * (1 - eta), 'kW', 'auto'), R('Input torque', tin, 'N·m', 'auto')] };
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

const k = 0.4, r1 = 100 * k, r2 = 200 * k, x1 = 110, x2 = x1 + 800 * k, y = 140, ph = Math.asin((r2 - r1) / (x2 - x1));
const u1 = [x1 - r1 * Math.sin(ph), y - r1 * Math.cos(ph)], u2 = [x2 - r2 * Math.sin(ph), y - r2 * Math.cos(ph)], l1 = [u1[0], 2 * y - u1[1]], l2 = [u2[0], 2 * y - u2[1]];
const wrap = 180 - 2 * ph * 180 / Math.PI;
return ETO.fig({ id: 'gbt', title: 'Open belt drive – drawn to scale for the calculator defaults (d 200, D 400, C 800 mm)', w: 600, h: 290, minw: 420,
  svg: D.hs('belt', `<path d="M${u1}L${u2}A${r2} ${r2} 0 1 1 ${l2}L${l1}A${r1} ${r1} 0 0 1 ${u1}" fill="none" stroke="#d97706" stroke-width="5" stroke-linejoin="round"/>`) +
    D.hs('d', `<circle cx="${x1}" cy="${y}" r="${r1}" ${SF}/>`) + D.dot(x1, y) + D.hs('D', `<circle cx="${x2}" cy="${y}" r="${r2}" ${SF}/>`) + D.dot(x2, y) +
    D.t(x1, y + r1 + 24, 'driver d', 'lb') + D.t(x1, y + r1 + 40, '1480 rpm', 'bs') + D.t(x2, y + r2 + 24, 'driven D', 'lb') +
    D.hs('c', DM(x1, 266, x2, 266, '', 0, 0)) + D.t((x1 + x2) / 2, 260, 'C', 'lb') +
    D.pa(`${x1 - 8},${y - r1 - 14} ${x1 + 16},${y - r1 - 14}`, 'c1') +
    D.hs('wr', `<path d="M${x1 - 18 * Math.sin(ph)} ${y - 18 * Math.cos(ph)}A18 18 0 1 0 ${x1 - 18 * Math.sin(ph)} ${y + 18 * Math.cos(ph)}" fill="none" stroke="#dc2626" stroke-width="2"/>`) + D.t(x1 - r1 - 8, y + 4, wrap.toFixed(1) + '°', 'lb', 'end'),
  keys: { belt: ['Belt', 'Open belt: L = 2C + π(D + d)/2 + (D − d)² / 4C.'], d: ['Driver pulley d', 'Belt speed v = π·d·n / 60 000 (m/s with d in mm).'], D: ['Driven pulley D', 'Driven speed = n · d / D, less the slip.'], c: ['Centre distance C', 'Shorter C means less wrap on the small pulley.'], wr: ['Wrap angle', 'On the small pulley: 180° − 2·asin((D − d) / 2C) = ' + wrap.toFixed(1) + '° for the defaults. Below 120° the belt is likely to slip.'] } }); },
        id: 'belt', icon: '🔄', title: 'Belt drive', desc: 'Belt length, belt speed, driven speed and contact angle for two pulleys.',
        formula: 'L = 2C + π(D+d)/2 + (D−d)²/(4C)     v = π·d·n / 60000     wrap = 180° − 2·asin((D−d)/(2C))',
        inputs: [{ k: 'dd', l: 'Driver pulley diameter d', u: 'mm', v: 200, min: 1 }, { k: 'dl', l: 'Driven pulley diameter D', u: 'mm', v: 400, min: 1 }, { k: 'c', l: 'Centre distance C', u: 'mm', v: 800, min: 1 }, { k: 'n', l: 'Driver speed', u: 'rpm', v: 1480, min: 0.01 }, { k: 'sl', l: 'Slip', u: '%', v: 1.5, min: 0, max: 10 }],
        run: v => {
          const dmn = Math.min(v.dd, v.dl), dmx = Math.max(v.dd, v.dl); if (v.c <= (dmx - dmn) / 2) throw new Error('Centre distance too small for these pulleys');
          const L = 2 * v.c + PI * (v.dd + v.dl) / 2 + (v.dl - v.dd) ** 2 / (4 * v.c), wrap = 180 - 2 * Math.asin((dmx - dmn) / (2 * v.c)) * D;
          return { results: [R('Belt length', L, 'mm', 1, null, true), R('Belt speed', PI * v.dd * v.n / 60000, 'm/s', 2), R('Driven speed', v.n * v.dd / v.dl * (1 - v.sl / 100), 'rpm', 1, null, true), R('Speed ratio', v.dl / v.dd, ': 1', 3), R('Wrap angle on small pulley', wrap, '°', 1, wrap < 120 ? 'warn' : 'ok')], verdict: wrap < 120 ? { s: 'warn', t: 'Wrap angle below 120° – risk of slip; increase centre distance or use a tensioner.' } : null };
        }
      },
      {
        id: 'shaft', icon: '🔩', title: 'Shaft torsion (stress & twist)', desc: 'Shear stress and twist of a solid round shaft and required diameter.',
        formula: 'τ = 16T/(πd³)     θ = T·L/(G·J)     J = πd⁴/32     d_req = ∛(16T/(π·τ_allow))',
        inputs: [{ k: 't', l: 'Torque', u: 'N·m', v: 1200, min: 0 }, { k: 'd', l: 'Shaft diameter', u: 'mm', v: 60, min: 1 }, { k: 'l', l: 'Length', u: 'mm', v: 800, min: 1 }, { k: 'g', l: 'Shear modulus G', u: 'GPa', v: 80, min: 1, hint: 'Steel ≈ 80, aluminium ≈ 26' }, { k: 'ta', l: 'Allowable shear stress', u: 'MPa', v: 40, min: 1, hint: 'Typical working value 30–50 MPa for mild steel with keyway' }],
        run: v => {
          const T = v.t * 1000, tau = 16 * T / (PI * v.d ** 3), J = PI * v.d ** 4 / 32, th = T * v.l / (v.g * 1000 * J), dreq = Math.cbrt(16 * T / (PI * v.ta)), st = lvl(tau / v.ta, 0.8, 1);
          return { results: [R('Shear stress', tau, 'MPa', 2, st, true), R('Utilisation', tau / v.ta * 100, '%', 0, st), R('Twist angle', th * D, '°', 3), R('Required diameter', dreq, 'mm', 1), R('Polar moment J', J / 1e4, 'cm⁴', 1)], verdict: { s: st, t: st === 'bad' ? 'Shaft over-stressed for the allowable stress.' : 'Within the allowable stress.' } };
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

const th = 45 * Math.PI / 180, hk = [300, 40], L = 150, ex = L * Math.sin(th), ey = L * Math.cos(th);
const leg = (dx, dash) => `<line x1="${hk[0]}" y1="${hk[1]}" x2="${hk[0] + dx}" y2="${hk[1] + ey}" stroke="var(--ink-2)" stroke-width="3" ${dash ? 'stroke-dasharray="6 5" opacity=".6"' : ''}/>`;
const Tl = n => 2000 * G / n / Math.cos(th) / 1000;
return ETO.fig({ id: 'gsl', title: 'Multi-leg sling – leg angle measured from the vertical (side view)', w: 600, h: 280, minw: 420,
  svg: CSS('gsl', 'n', ['1', '2', '3', '4']) + `<circle cx="300" cy="30" r="10" fill="none" stroke="var(--ink-2)" stroke-width="3"/>` + D.t(316, 26, 'hook', 'bs', 'start') +
    D.hs('ld', `<rect x="${hk[0] - ex - 20}" y="${hk[1] + ey}" width="${2 * ex + 40}" height="60" rx="6" ${SF}/>`) + D.t(300, hk[1] + ey + 36, 'load W', 'bl') +
    GR('1', `<line x1="300" y1="40" x2="300" y2="${hk[1] + ey}" stroke="var(--ink-2)" stroke-width="3"/>` + D.t(460, 80, '1 leg: tension = W·g', 'lb', 'start')) +
    GR('2', leg(-ex) + leg(ex) + D.t(460, 80, '2 legs share the load', 'lb', 'start')) +
    GR('3', leg(-ex) + leg(ex) + leg(0, 1) + D.t(460, 80, '3 legs (one behind)', 'lb', 'start')) +
    GR('4', leg(-ex) + leg(ex) + leg(-ex * 0.5, 1) + leg(ex * 0.5, 1) + D.t(460, 80, '4 legs: only 3 assumed', 'lb', 'start') + D.t(460, 98, 'to carry the load', 'lb', 'start')) +
    `<g class="shp sh-2 sh-3 sh-4">` + DL(300, 40, 300, hk[1] + ey) + D.hs('an', `<path d="M300 100A60 60 0 0 1 ${300 + 60 * Math.sin(th)} ${40 + 60 * Math.cos(th)}" fill="none" stroke="#dc2626" stroke-width="2"/>`) + D.t(318, 118, 'θ', 'lb', 'start') +
    D.t(460, 130, 'T = W·g / (n·cos θ)', 'lb', 'start') + D.t(460, 206, 'cos 45° = 0.71 → × 1.41', 'bs', 'start') + D.t(460, 224, 'cos 60° = 0.5 → × 2', 'bs', 'start') + `</g>` +
    `<g class="shp sh-1">` + D.t(460, 130, 'T = W·g (vertical,', 'lb', 'start') + D.t(460, 148, 'no angle factor)', 'lb', 'start') + `</g>` +
    [['1', '2 t on 1 leg:', 2000 * G / 1000], ['2', '2 t, 2 legs, 45°:', Tl(2)], ['3', '2 t, 3 legs, 45°:', Tl(3)], ['4', '2 t, 4 legs (3 carry), 45°:', Tl(3)]].map(([k, a, t]) => `<g class="shp sh-${k}">` + D.t(460, 170, a, 'bs', 'start') + D.t(460, 188, t.toFixed(2) + (k === '1' ? ' kN' : ' kN per leg'), 'bs', 'start') + `</g>`).join(''),
  keys: { an: ['Leg angle θ', 'Measured from the vertical. The bigger the angle, the larger each leg’s tension: factor 1 / cos θ. Above 60° from vertical (120° included) most rigging rules do not allow the lift.'], ld: ['Load', 'Mass W; tension uses W·g.'], '1': ['Single leg', 'Vertical, carries the full load.'], '2': ['Two legs', 'Each carries W·g / (2 cos θ).'], '3': ['Three legs', 'Each carries W·g / (3 cos θ) if the load is shared equally.'], '4': ['Four legs', 'Rigging practice assumes only 3 legs carry, because the legs are seldom exactly equal.'] } }); },
        id: 'sling', icon: '🏗️', title: 'Sling / lifting tension', desc: 'Leg tension and the required working load limit (WLL) for multi-leg slings.',
        formula: 'T_leg = W·g / (n_eff · cosθ)     θ = angle of each leg from vertical',
        inputs: [{ k: 'w', l: 'Load mass', u: 'kg', v: 2000, min: 1 }, { k: 'n', l: 'Number of legs', opts: [[1, '1'], [2, '2'], [3, '3'], [4, '4 (3 assumed to carry)']], v: 2 }, { k: 'a', l: 'Leg angle from vertical', u: '°', v: 45, min: 0, max: 89, show: v => +v.n !== 1 }, { k: 'sf', l: 'Dynamic / safety factor', v: 1, min: 1, step: 0.05 }],
        run: v => {
          const ne = Math.min(+v.n, 3), aa = +v.n === 1 ? 0 : v.a, f = 1 / Math.cos(aa * PI / 180), T = v.w * G * v.sf / ne * f, st = aa <= 45 ? 'ok' : aa <= 60 ? 'warn' : 'bad';
          return { results: [R('Tension per leg', T / 1000, 'kN', 2, st, true), R('Required leg WLL', T / G, 'kg', 0, null, true), R('Angle factor 1/cosθ', f, '', 3, st), R('Legs assumed carrying', ne, '', 0)], verdict: { s: st, t: +v.n === 1 ? 'Single leg hangs vertical – no angle factor.' : aa <= 45 ? 'Leg angle acceptable.' : aa <= 60 ? 'Leg angle above 45° – check sling rating chart.' : 'Leg angle above 60° from vertical (120° included) – not permitted by most rigging rules.' }, notes: ['Check against the sling\'s marked WLL at that angle, the shackle / hook / pad-eye ratings, and the lifting plan. Use the rigger\'s certified chart for the final decision.'] };
        }
      },
      {
        id: 'pump', icon: '💧', title: 'Pump power', desc: 'Hydraulic, shaft and motor power for a pump duty.',
        formula: 'P_hyd = ρ·g·Q·H / 3.6×10⁶ (kW)     P_shaft = P_hyd/η_pump     P_motor = P_shaft/η_motor',
        inputs: [{ k: 'q', l: 'Flow', u: 'm³/h', v: 300, min: 0.001 }, { k: 'h', l: 'Total head', u: 'm', v: 40, min: 0.001 }, { k: 'rho', l: 'Fluid density', u: 'kg/m³', v: 1025, min: 1 }, { k: 'ep', l: 'Pump efficiency', u: '%', v: 72, min: 10, max: 95 }, { k: 'em', l: 'Motor efficiency', u: '%', v: 93, min: 10, max: 100 }, { k: 'mg', l: 'Motor margin', v: 1.1, min: 1, step: 0.01 }],
        run: v => {
          const ph = v.rho * 9.80665 * v.q * v.h / 3.6e6, ps = ph / (v.ep / 100), pm = ps / (v.em / 100), need = ps * v.mg, std = MOTORS.find(m => m >= need) || '> 400';
          return { results: [R('Hydraulic power', ph, 'kW', 2), R('Pump shaft power', ps, 'kW', 2, null, true), R('Motor electrical input', pm, 'kW', 2), R('Standard motor ≥ shaft × margin', std, 'kW', 1, 'ok', true), R('Pressure rise', v.rho * 9.80665 * v.h / 1e5, 'bar', 2)] };
        }
      },
      {
        id: 'head', icon: '📊', title: 'Pressure ↔ head of liquid', desc: 'Convert pressure to metres of any liquid and back (static head, tank level gauges, pump curves).',
        formula: 'h = p / (ρ·g)     p = ρ·g·h',
        inputs: [{ k: 'm', l: 'Convert', opts: [['ph', 'Pressure → head'], ['hp', 'Head → pressure']], v: 'ph' }, { k: 'x', l: 'Value (bar or m)', v: 4, min: 0 }, { k: 'rho', l: 'Liquid density', u: 'kg/m³', v: 1025, min: 1 }],
        run: v => {
          const h = v.m === 'ph' ? v.x * 1e5 / (v.rho * 9.80665) : v.x, p = v.m === 'hp' ? v.rho * 9.80665 * v.x / 1e5 : v.x;
          return { results: [R('Head', h, 'm', 'auto', null, true), R('Pressure', p, 'bar', 'auto', null, true), R('Pressure', p * 100, 'kPa', 'auto'), R('Pressure', p * 14.5037738, 'psi', 'auto')], notes: ['1 bar ≈ 10.2 m of fresh water ≈ 9.9 m of seawater ≈ 11.9 m of marine gas oil.'] };
        }
      },
      {
        id: 'pipe', icon: '🪈', title: 'Pipe flow velocity & Reynolds number', desc: 'Velocity for a flow in a pipe, flow regime and the pipe size for a target velocity.',
        formula: 'v = Q / A     A = π/4·D²     Re = ρ·v·D/μ     D = √(4Q/(π·v))',
        inputs: [{ k: 'q', l: 'Flow', u: 'm³/h', v: 100, min: 0.0001 }, { k: 'id', l: 'Pipe inside diameter', u: 'mm', v: 100, min: 1 }, { k: 'rho', l: 'Density', u: 'kg/m³', v: 1025, min: 1 }, { k: 'mu', l: 'Dynamic viscosity', u: 'cP', v: 1.1, min: 0.01 }, { k: 'vt', l: 'Target velocity (for sizing)', u: 'm/s', v: 2, min: 0.01, hint: 'Suction 1–1.5, discharge 2–3, fuel 1–2 m/s (typical)' }],
        run: v => {
          const A = PI / 4 * (v.id / 1000) ** 2, vel = v.q / 3600 / A, Re = v.rho * vel * (v.id / 1000) / (v.mu / 1000), dreq = Math.sqrt(4 * v.q / 3600 / (PI * v.vt)) * 1000;
          return { results: [R('Velocity', vel, 'm/s', 3, vel > 3.5 ? 'warn' : 'ok', true), R('Reynolds number', Re, '', 0), R('Flow regime', Re < 2300 ? 'Laminar' : Re < 4000 ? 'Transitional' : 'Turbulent', ''), R('Flow area', A * 1e4, 'cm²', 2), R('ID for target velocity', dreq, 'mm', 1, null, true)] };
        }
      },
      {
        id: 'heat', icon: '🔥', title: 'Heat energy & heater sizing', desc: 'Energy to heat a mass, and the heater power needed for a given time.',
        formula: 'Q = m·c·ΔT     P_heater = Q / (t·η)',
        inputs: [{ k: 'c', l: 'Material (specific heat)', opts: [[4.186, 'Fresh water 4.186 kJ/kg·K'], [3.99, 'Seawater 3.99'], [2.0, 'Fuel / lube oil ≈ 2.0'], [0.49, 'Steel 0.49'], [0.385, 'Copper 0.385'], [0.90, 'Aluminium 0.90'], [1.005, 'Air 1.005']], v: 4.186 }, { k: 'm', l: 'Mass', u: 'kg', v: 500, min: 0.001 }, { k: 't1', l: 'Start temperature', u: '°C', v: 20 }, { k: 't2', l: 'Final temperature', u: '°C', v: 60 }, { k: 'h', l: 'Heating time', u: 'h', v: 2, min: 0.01 }, { k: 'e', l: 'Heater efficiency (insulation losses)', u: '%', v: 90, min: 10, max: 100 }],
        run: v => {
          const Q = v.m * v.c * (v.t2 - v.t1), kWh = Q / 3600, p = kWh / v.h / (v.e / 100);
          return { results: [R('Energy required', Q, 'kJ', 0), R('Energy required', kWh, 'kWh', 2), R('Heater power needed', p, 'kW', 2, null, true), R('Current @ 440 V 3-ph', p * 1000 / (S3 * 440), 'A', 1), R('Current @ 230 V 1-ph', p * 1000 / 230, 'A', 1)], notes: ['Add the heat lost through uninsulated tanks and pipes in cold weather – oil tank heaters are usually sized with ≥ 25 % margin.'] };
        }
      },
      {
        id: 'expl', icon: '📏', title: 'Thermal expansion of solids', desc: 'Length change of pipes, busbars, cable trays and rails.',
        formula: 'ΔL = α · L · ΔT',
        inputs: [{ k: 'a', l: 'Material (α ×10⁻⁶ /K)', opts: [[12, 'Steel 12'], [17, 'Copper 17'], [23, 'Aluminium 23'], [18, 'Stainless 18'], [70, 'PVC 70'], [9, 'Glass 9']], v: 12 }, { k: 'l', l: 'Length', u: 'm', v: 30, min: 0 }, { k: 'dt', l: 'Temperature change', u: 'K', v: 50 }],
        run: v => ({ results: [R('Length change', v.a * 1e-6 * v.l * v.dt * 1000, 'mm', 3, null, true), R('Percent change', v.a * 1e-6 * v.dt * 100, '%', 4)], notes: ['Allow expansion loops / sliding supports for long straight pipe and cable-tray runs on open deck.'] })
      },
      {
        id: 'expv', icon: '🧪', title: 'Thermal expansion of liquids', desc: 'Volume change of fuel, oil or water in a tank for a temperature rise.',
        formula: 'ΔV = β · V · ΔT',
        inputs: [{ k: 'b', l: 'Liquid (β per K)', opts: [[0.00085, 'Marine gas oil 0.00085'], [0.00070, 'Heavy fuel oil 0.00070'], [0.00072, 'Lube oil 0.00072'], [0.00021, 'Fresh water 0.00021 (at 20 °C)'], [0.00026, 'Seawater 0.00026']], v: 0.00085 }, { k: 'v', l: 'Volume', u: 'm³', v: 60, min: 0 }, { k: 'dt', l: 'Temperature rise', u: 'K', v: 15 }],
        run: v => ({ results: [R('Volume change', v.b * v.v * v.dt, 'm³', 4, null, true), R('Volume change', v.b * v.v * v.dt * 1000, 'litres', 0), R('New volume', v.v * (1 + v.b * v.dt), 'm³', 3), R('Percent', v.b * v.dt * 100, '%', 2)], notes: ['Do not fill tanks above ~95–98 % – overflow risk when fuel warms up.'] })
      },
      {
        id: 'fuel', icon: '⛽', title: 'Engine efficiency from SFOC', desc: 'Thermal efficiency, fuel power and rejected heat from specific fuel consumption.',
        formula: 'η = 3600 / (SFOC[g/kWh]/1000 × LHV[MJ/kg] × 1000) = 3.6 / (SFOC/1000 × LHV)',
        inputs: [{ k: 'sf', l: 'SFOC', u: 'g/kWh', v: 200, min: 50 }, { k: 'lhv', l: 'Fuel lower heating value', opts: [[42.7, 'Marine gas oil 42.7 MJ/kg'], [40.5, 'Heavy fuel oil 40.5 MJ/kg'], [42.0, 'Diesel 42.0 MJ/kg']], v: 42.7 }, { k: 'p', l: 'Engine output', u: 'kW', v: 1000, min: 0 }],
        run: v => {
          const eta = 3.6 / (v.sf / 1000 * v.lhv), pf = v.p / eta;
          return { results: [R('Thermal efficiency', eta * 100, '%', 1, null, true), R('Fuel energy input', pf, 'kW', 0), R('Heat rejected (exhaust + cooling)', pf - v.p, 'kW', 0), R('Fuel flow', v.p * v.sf / 1000, 'kg/h', 1)] };
        }
      },
      {
        id: 'vent', icon: '🌬️', title: 'Ventilation / cooling air', desc: 'Air flow to remove machinery heat from a room, and air changes per hour.',
        formula: 'V̇ = Q / (ρ·cp·ΔT)    ACH = V̇ × 3600 / room volume',
        inputs: [{ k: 'q', l: 'Heat to remove', u: 'kW', v: 80, min: 0 }, { k: 'dt', l: 'Allowed air temperature rise', u: 'K', v: 12, min: 1 }, { k: 'rv', l: 'Room volume', u: 'm³', v: 240, min: 1 }, { k: 'rho', l: 'Air density', u: 'kg/m³', v: 1.15, min: 0.5, step: 0.01, hint: 'Warm air ≈ 1.1–1.2' }],
        run: v => {
          const f = v.q / (v.rho * 1.005 * v.dt);
          return { results: [R('Air flow', f, 'm³/s', 2, null, true), R('Air flow', f * 3600, 'm³/h', 0), R('Air changes per hour', f * 3600 / v.rv, 'ACH', 1), R('Air flow', f * 2118.88, 'cfm', 0)], notes: ['Machinery spaces with engines also need combustion air (typically 6–8 kg per kWh of engine output) in addition to cooling air.'] };
        }
      },
      {
        id: 'ke', icon: '🏃', title: 'Kinetic & potential energy', desc: 'Energy of a moving or raised mass; useful for brake and crane duty checks.',
        formula: 'KE = ½mv²    PE = m·g·h    p = m·v',
        inputs: [{ k: 'm', l: 'Mass', u: 'kg', v: 5000, min: 0 }, { k: 'v', l: 'Speed', u: 'm/s', v: 1.5, min: 0 }, { k: 'h', l: 'Height', u: 'm', v: 12, min: 0 }],
        run: v => ({ results: [R('Kinetic energy', 0.5 * v.m * v.v ** 2 / 1000, 'kJ', 'auto', null, true), R('Potential energy', v.m * G * v.h / 1000, 'kJ', 'auto', null, true), R('Potential energy', v.m * G * v.h / 3.6e6, 'kWh', 'auto'), R('Momentum', v.m * v.v, 'kg·m/s', 'auto'), R('Weight force', v.m * G / 1000, 'kN', 'auto')] })
      }
    ]
  });
})();
