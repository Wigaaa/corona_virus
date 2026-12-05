(function () {
  const { R, lvl, S3, esc, res, std, STD_BREAKERS, STD_FUSES } = ETO;
  const kap = xr => 1.02 + 0.98 * Math.exp(-3 / xr);
  ETO.page({
    title: 'Short-circuit & Protection', icon: '🛡️', accent: '#dc2626',
    subtitle: 'Do not just read “Breaker = 250 A” – check the fault level, interrupting capacity, settings, selectivity and earth-fault disconnection.',
    refs: ['IEC 60909', 'IEC 60947-2', 'IEC 60092-202', 'IEC 60364-4-41', 'IEC 60269'],
    calcs: [
      {
        id: 'isc', icon: '💥', title: 'Prospective short-circuit current', desc: 'Fault level at a point fed from a transformer or generator through a cable, including motor contribution.',
        formula: 'Zs = z × V²/S   Isc = V / (√3 × √((Rs+Rc)² + (Xs+Xc)²))   Ip = κ √2 Isc',
        inputs: [
          { k: 's', l: 'Source rating', u: 'kVA', v: 1250, min: 1 }, { k: 'z', l: 'Source impedance (uk or X″d)', u: '%', v: 5, min: 0.5, hint: 'Transformer uk 4–6%; generator X″d 12–20%' },
          { k: 'xr', l: 'Source X/R', v: 10, min: 0.5, hint: 'Transformer 5–10; generator 15–30' }, { k: 'v', l: 'Voltage', u: 'V', v: 440, min: 1 },
          { k: 'L', l: 'Cable length from source', u: 'm', v: 40, min: 0 }, { k: 'sz', l: 'Cable size (per phase)', u: 'mm²', v: 240, min: 1 }, { k: 'par', l: 'Parallel cables', v: 2, min: 1, step: 1 },
          { k: 'xc', l: 'Cable reactance', u: 'mΩ/m', v: 0.08, min: 0 }, { k: 'mf', l: 'Running motor FLC total', u: 'A', v: 300, min: 0, hint: 'Motors running at the time of fault' }
        ],
        run: v => {
          const zs = v.z / 100 * v.v * v.v / (v.s * 1000), rs = zs / Math.sqrt(1 + v.xr ** 2), xs = rs * v.xr;
          const rc = res('Cu', v.sz, 20) * v.L / v.par, xc = v.xc / 1000 * v.L / v.par;
          const zt = Math.hypot(rs + rc, xs + xc), isrc = v.v / (S3 * Math.hypot(rs, xs)), isc = v.v / (S3 * zt), im = 4 * v.mf, tot = isc + im, xrt = (xs + xc) / (rs + rc);
          return { results: [R('At source terminals', isrc / 1000, 'kA', 2), R('At fault point (source+cable)', isc / 1000, 'kA', 2), R('Motor contribution', im / 1000, 'kA', 2), R('Total Isc (rms)', tot / 1000, 'kA', 2, null, true), R('X/R at point', xrt, '', 1), R('Peak current ip', kap(xrt) * Math.SQRT2 * tot / 1000, 'kA', 1)],
            notes: ['Motor contribution ≈ 4× FLC of running motors (LV). The max fault (all DGs + transformers) governs breaker Icu; the min fault (one DG, arcing) governs trip sensitivity.'] };
        }
      },
      {
        id: 'bc', icon: '🔨', title: 'Breaker breaking-capacity check', desc: 'Is the circuit breaker able to interrupt and make the available fault current?',
        formula: 'Icu ≥ Isc    Icm ≥ n × Isc  (n per IEC 60947-2)',
        inputs: [
          { k: 'isc', l: 'Prospective fault current', u: 'kA rms', v: 38, min: 0.1 }, { k: 'icu', l: 'Breaker rated Icu (at this voltage)', u: 'kA', v: 50, min: 0.1 }, { k: 'ics', l: 'Rated Ics', u: '% of Icu', v: 100, min: 10, max: 100 },
          { k: 'xr', l: 'Fault X/R at point', v: 8, min: 0.5, hint: 'cos φ ≈ 0.1 → X/R ≈ 10' }
        ],
        run: v => {
          const n = v.icu <= 10 ? 1.7 : v.icu <= 20 ? 2.0 : v.icu <= 50 ? 2.1 : 2.2, icm = n * v.icu, need = kap(v.xr) * Math.SQRT2 * v.isc, ok1 = v.icu >= v.isc, ok2 = icm >= need, st = ok1 && ok2 ? 'ok' : 'bad', m = v.icu / v.isc;
          return { results: [R('Icu / Isc', m, '×', 2, m >= 1.25 ? 'ok' : m >= 1 ? 'warn' : 'bad', true), R('Required peak', need, 'kA', 1), R('Breaker Icm', icm, 'kA', 1, ok2 ? 'ok' : 'bad'), R('Service capacity Ics', v.icu * v.ics / 100, 'kA', 1)],
            verdict: { s: st, t: st === 'ok' ? (m < 1.25 ? 'Capacity adequate but margin is small (cascading / back-up protection should be confirmed).' : 'Breaker interrupting and making capacity is adequate.') : 'Breaker CANNOT safely interrupt this fault – replace with higher Icu breaker or add current-limiting upstream protection.' } };
        }
      },
      {
        id: 'sel', icon: '🎯', title: 'Breaker rating selection', desc: 'Choose the breaker rating for a cable and load: Ib ≤ In ≤ Iz.',
        formula: 'Ib ≤ In ≤ Iz     I2 ≤ 1.45 × Iz',
        inputs: [{ k: 'ib', l: 'Design current Ib', u: 'A', v: 180, min: 0.1 }, { k: 'iz', l: 'Cable derated capacity Iz', u: 'A', v: 230, min: 0.1 }],
        run: v => {
          const n = std(STD_BREAKERS, v.ib);
          if (n === null) return { results: [R('Design current Ib', v.ib, 'A', 0, 'warn', true)], verdict: { s: 'warn', t: 'Ib exceeds the largest frame in the reference list (5000 A) – select from the manufacturer catalogue / protection study (or split the load).' } };
          const ok = n <= v.iz;
          return { results: [R('Selected rating In', n, 'A', 0, ok ? 'ok' : 'bad', true), R('Ib ≤ In ≤ Iz', ok ? 'OK' : 'FAIL', '', 0, ok ? 'ok' : 'bad'), R('Adjustable Ir (0.8×In)…', 0.8 * n, 'A', 0), R('Cable utilisation Ib/Iz', v.ib / v.iz * 100, '%', 0)], verdict: { s: ok ? 'ok' : 'bad', t: ok ? 'Breaker protects the cable against overload.' : 'Next breaker above Ib exceeds Iz – use a bigger cable or set Ir ≤ Iz on an adjustable breaker.' } };
        }
      },
      {
        id: 'trip', icon: '🎚️', title: 'Trip unit settings (LSI)', desc: 'Check long-time, short-time and instantaneous settings for a motor feeder.',
        formula: 'Ir ≥ Ib    Ir ≤ Iz    Ii ≥ 1.5×Ilr (no nuisance trip)    Ii ≤ 0.8 × Isc,min',
        inputs: [
          { k: 'in', l: 'Breaker frame / sensor rating In', u: 'A', v: 250, min: 1 }, { k: 'ir', l: 'Long-time setting Ir', u: '× In', v: 0.6, min: 0.2, max: 1, step: 0.05 }, { k: 'isd', l: 'Short-time Isd', u: '× Ir', v: 8, min: 1.5, step: 0.5 }, { k: 'ii', l: 'Instantaneous Ii', u: '× In', v: 10, min: 1, step: 0.5 },
          { k: 'ib', l: 'Load current Ib (motor FLC)', u: 'A', v: 150, min: 0.1 }, { k: 'lrc', l: 'Motor locked-rotor ratio', v: 6.5, min: 1, step: 0.1 }, { k: 'iz', l: 'Cable Iz', u: 'A', v: 230, min: 1 }, { k: 'iscm', l: 'Minimum fault current (far end)', u: 'A', v: 6000, min: 1 }
        ],
        run: v => {
          const Ir = v.in * v.ir, Isd = Ir * v.isd, Ii = v.in * v.ii, ilr = v.ib * v.lrc, c1 = Ir >= v.ib && Ir <= v.iz, c2 = Math.min(Ii, Isd) >= 1.5 * ilr, c3 = Ii <= 0.8 * v.iscm;
          return { results: [R('Ir (overload)', Ir, 'A', 0, c1 ? 'ok' : 'bad', true), R('Isd', Isd, 'A', 0), R('Ii', Ii, 'A', 0, c3 ? 'ok' : 'bad'), R('Motor peak start (1.5×Ilr)', 1.5 * ilr, 'A', 0, c2 ? 'ok' : 'bad')],
            tables: [{ title: 'Checks', head: ['Check', 'Result'], rows: [['Ib ≤ Ir ≤ Iz (overload & cable)', c1 ? '✅' : '⛔'], ['Short-circuit trip above motor inrush', c2 ? '✅' : '⛔ possible nuisance trip'], ['Trips within min. fault current', c3 ? '✅' : '⛔ may not trip on far-end fault']], states: [c1 ? 'ok' : 'bad', c2 ? 'ok' : 'bad', c3 ? 'ok' : 'bad'] }],
            notes: ['Motor feeders are usually protected by an MCCB with magnetic (Ii) only and a separate thermal overload relay.'] };
        }
      },
      {
        fig: () => { const D = ETO.D; const RA = pts => `<polyline class="ar" style="stroke:#dc2626;color:#dc2626" points="${pts}" marker-end="url(#ah)"/>`;
const RZ = (x, y1, y2, c = '#dc2626') => `<polyline points="${x},${y1} ${x},${y1 + 40} ${x - 12},${y1 + 50} ${x + 12},${y1 + 62} ${x - 12},${y1 + 74} ${x + 12},${y1 + 86} ${x},${y1 + 96} ${x},${y2}" fill="none" stroke="${c}" stroke-width="3" stroke-linejoin="round"/>`;
const HALO = (x, y1, y2) => `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="var(--card)" stroke-width="9"/>`;
const CAP = (x, yl, yp, yh, k) => D.hs(k, D.w(`${x},${yl} ${x},${yp}`) + `<line x1="${x - 16}" y1="${yp}" x2="${x + 16}" y2="${yp}" stroke="var(--ink-2)" stroke-width="3"/><line x1="${x - 16}" y1="${yp + 10}" x2="${x + 16}" y2="${yp + 10}" stroke="var(--ink-2)" stroke-width="3"/>` + D.w(`${x},${yp + 10} ${x},${yh}`)) + D.t(x + 22, yp + 9, 'C', 'lb', 'start');
const FP = pts => `<polyline class="w fp" points="${pts}"/>`;

return ETO.fig({ id: 'ctn', title: 'Earth-fault loop in a TN system – the path that must carry enough current to trip', w: 860, h: 300, minw: 640,
  svg: D.box(20, 60, 130, 120, 'Source', 'transformer – Ze', 'src') +
    D.w('150,90 200,90') + D.hbrk(200, 250, 90, 'cb', 'cb') + D.t(225, 68, 'MCCB / fuse', 'bs') + D.w('250,90 370,90') +
    D.hs('r1', `<rect class="sym" x="370" y="82" width="60" height="16" rx="3"/>`) + D.t(400, 72, 'R1 – phase conductor', 'lb') + D.w('430,90 645,90') +
    D.box(620, 50, 170, 150, 'Load', 'metal frame', 'ld') +
    `<g data-v="f">` + RZ(645, 90, 200) + `</g><g data-v="o">` + RZ(645, 90, 200, 'var(--mut)') + `</g>` + D.t(657, 82, 'earth fault', 'warn', 'start') +
    D.dot(705, 200) + D.w('705,200 705,240 430,240') + D.hs('r2', `<rect class="sym" x="370" y="232" width="60" height="16" rx="3"/>`) + D.t(400, 266, 'R2 – protective conductor (PE)', 'lb') +
    D.w('370,240 85,240 85,180') + D.dot(85, 240) + `<path class="w" d="M85 240v12M75 252h20M79 256h12M83 260h4"/>` + D.t(98, 262, 'star point earthed', 'bs', 'start') +
    `<g data-v="f">` + FP('150,90 370,90') + FP('430,90 620,90') + FP('705,200 705,240 430,240') + FP('370,240 85,240 85,180') +
      RA('290,80 330,80') + RA('560,250 520,250') + RA('250,250 210,250') + RA('73,215 73,195') +
      D.t(430, 292, 'Zs = Ze + R1 + R2   →   Ief = U0 / Zs   must be ≥ Ia', 'lb') + `</g>` +
    `<g data-v="o">` + D.t(430, 292, 'Ief ≥ Ia → the device opens in time and the frame is no longer live', 'lb') + `</g>`,
  steps: [
    { t: 'Earth fault', d: 'The phase touches the metal frame. Current flows round the loop: source → phase conductor (R1) → fault → protective conductor (R2) → back to the earthed star point. The loop impedance Zs = Ze + R1 + R2 sets the current Ief = U0 / Zs.', show: ['f'] },
    { t: 'Disconnection', d: 'If Ief is at least Ia (the current that operates the device within the required time, e.g. the MCCB instantaneous setting or the fuse current for 0.4 s / 5 s) the device opens and the frame is no longer live. If Ief is lower, the frame stays live for too long – larger earth conductor, shorter cable, or an earth-fault relay / RCD.', show: ['o'], open: ['cb'] }],
  keys: {
    src: ['Source and Ze', 'Supply transformer or generator with the star point earthed (TN). Ze is the loop impedance up to the origin of the circuit; the neutral conductor is not drawn.'],
    cb: ['Protective device', 'MCCB or fuse. Ia is the current that makes it operate within the required disconnection time.'],
    r1: ['R1 – phase conductor', 'Resistance of the phase conductor from the device to the fault (the calculator uses copper at 70 °C).'],
    r2: ['R2 – protective conductor', 'Resistance of the earth / PE conductor back to the source. A small PE conductor raises Zs and lowers the fault current.'],
    ld: ['Load frame', 'Exposed conductive part, bonded to PE. During the fault it rises to a dangerous touch voltage until the device opens.'] } }); },
        id: 'eftn', icon: '⏚', title: 'Earth-fault loop (TN) disconnection', desc: 'Is the earth-fault current large enough to trip the protective device within the required time?',
        formula: 'Zs = Ze + (R1 + R2)    Ief = U0 / Zs    Ief ≥ Ia',
        inputs: [
          { k: 'u0', l: 'Phase-to-earth voltage U0', u: 'V', v: 254, min: 1 }, { k: 'ze', l: 'Upstream loop impedance Ze', u: 'Ω', v: 0.015, min: 0 }, { k: 'sp', l: 'Phase conductor', u: 'mm²', v: 50, min: 0.5 }, { k: 'se', l: 'Earth conductor', u: 'mm²', v: 25, min: 0.5 },
          { k: 'l', l: 'Cable length', u: 'm', v: 80, min: 0 }, { k: 'ia', l: 'Trip current for required time (Ia)', u: 'A', v: 2000, min: 1, hint: 'Ii of MCCB, or fuse current for 0.4 s / 5 s' }
        ],
        run: v => {
          const r1 = res('Cu', v.sp, 70) * v.l, r2 = res('Cu', v.se, 70) * v.l, zs = v.ze + r1 + r2, ief = v.u0 / zs, ok = ief >= v.ia, zmax = v.u0 / v.ia;
          return { results: [R('Loop impedance Zs', zs, 'Ω', 4), R('Earth-fault current', ief, 'A', 0, ok ? 'ok' : 'bad', true), R('Max permitted Zs', zmax, 'Ω', 4), R('Ief / Ia', ief / v.ia, '×', 2, ok ? 'ok' : 'bad')], verdict: { s: ok ? 'ok' : 'bad', t: ok ? 'Automatic disconnection achieved.' : 'Earth-fault current too low to trip – increase earth conductor, use earth-fault relay / RCD.' } };
        }
      },
      {
        id: 'efrcd', icon: '🧯', title: 'RCD / earth leakage (TT)', desc: 'Earth electrode resistance limit for an RCD.',
        formula: 'Ra × IΔn ≤ 50 V',
        inputs: [{ k: 'ra', l: 'Earth electrode resistance Ra', u: 'Ω', v: 20, min: 0 }, { k: 'idn', l: 'RCD rated residual current IΔn', u: 'mA', v: 30, min: 1 }, { k: 'ul', l: 'Touch-voltage limit', u: 'V', v: 50, min: 12 }],
        run: v => {
          const vt = v.ra * v.idn / 1000, rmax = v.ul / (v.idn / 1000), ok = vt <= v.ul;
          return { results: [R('Touch voltage', vt, 'V', 1, ok ? 'ok' : 'bad', true), R('Max Ra', rmax, 'Ω', 0), R('Margin', v.ul - vt, 'V', 1)], verdict: { s: ok ? 'ok' : 'bad', t: ok ? 'RCD protection effective.' : 'Earth resistance too high.' }, notes: ['Ship systems are normally IT (insulated) or hull-return TN – see Earthing & Insulation page.'] };
        }
      },
      {
        id: 'disc', icon: '🧩', title: 'Selectivity / discrimination (quick check)', desc: 'Rule-of-thumb check between an upstream and downstream breaker. Final proof requires the manufacturer\'s selectivity tables or TCC curves.',
        formula: 'In_up / In_down ≥ 1.6     Isd_up ≥ 1.5 × Ii_down     t_up ≥ t_down + 0.1 s',
        inputs: [
          { k: 'iu', l: 'Upstream rating', u: 'A', v: 800, min: 1 }, { k: 'isu', l: 'Upstream Isd', u: 'A', v: 6400, min: 1 }, { k: 'tu', l: 'Upstream short-time delay', u: 's', v: 0.3, min: 0 },
          { k: 'id', l: 'Downstream rating', u: 'A', v: 250, min: 1 }, { k: 'iid', l: 'Downstream Ii', u: 'A', v: 2500, min: 1 }, { k: 'td', l: 'Downstream trip time at fault', u: 's', v: 0.02, min: 0 }, { k: 'isc', l: 'Fault current at downstream board', u: 'A', v: 30000, min: 1 }
        ],
        run: v => {
          const c1 = v.iu / v.id >= 1.6, c2 = v.isu >= 1.5 * v.iid, c3 = v.tu >= v.td + 0.1, tot = c1 && (c2 || c3);
          return { results: [R('Rating ratio', v.iu / v.id, '×', 2, c1 ? 'ok' : 'bad'), R('Isd / Ii ratio', v.isu / v.iid, '×', 2, c2 ? 'ok' : 'warn'), R('Time margin', v.tu - v.td, 's', 2, c3 ? 'ok' : 'bad')],
            verdict: { s: tot ? 'ok' : 'bad', t: tot ? 'Likely selective – confirm with manufacturer tables.' : 'Selectivity doubtful – upstream may trip together with downstream. Review settings (increase time delay / Isd).' } };
        }
      },
      {
        id: 'fuse', icon: '🔗', title: 'Fuse rating', desc: 'Guideline fuse sizes for a motor or cable feeder (always confirm on the fuse time-current curve).',
        formula: 'aM: In ≥ FLC     gG (motor): In ≈ k × FLC with k = 1.6 / 2.0 / 2.5 by starting time     In ≤ Iz',
        inputs: [
          { k: 'flc', l: 'Motor FLC', u: 'A', v: 90, min: 0.1 }, { k: 'ts', l: 'Starting time', opts: [[1.6, '≤ 3 s'], [2, '3 – 10 s'], [2.5, '10 – 20 s']], v: 2 }, { k: 'iz', l: 'Cable Iz', u: 'A', v: 160, min: 1 }, { k: 'lrc', l: 'Locked-rotor ratio', v: 6.5, min: 1, step: 0.1 }
        ],
        run: v => {
          const am = std(STD_FUSES, v.flc * 1.0) || '> 1250 A (catalogue)', gg = std(STD_FUSES, v.flc * v.ts) || '> 1250 A (catalogue)';
          return { results: [R('aM fuse (motor)', am, 'A', 0, typeof am === 'number' && am <= v.iz ? 'ok' : 'warn', true), R('gG fuse', gg, 'A', 0, typeof gg === 'number' && gg <= v.iz ? 'ok' : 'warn'), R('Starting current', v.flc * v.lrc, 'A', 0)], notes: ['aM fuses give short-circuit protection only – thermal overload relay is mandatory.', 'gG fuse with In > Iz fails cable overload protection – use aM + overload relay.'] };
        }
      },
      {
        id: 'mprot', icon: '🧰', title: 'Motor protection settings', desc: 'Starting-point protection settings for a DOL motor feeder.',
        formula: 'OL = 1.0–1.05×FLC   SC = 10–14×FLC   EF = 10–30% FLC   Stall = < t_stall',
        inputs: [{ k: 'flc', l: 'Motor FLC', u: 'A', v: 90, min: 0.1 }, { k: 'lrc', l: 'Locked-rotor ratio', v: 6.5, min: 1, step: 0.1 }, { k: 'tst', l: 'Hot stall time', u: 's', v: 12, min: 1 }, { k: 'tsr', l: 'Start time', u: 's', v: 6, min: 0.1 }],
        run: v => {
          const rows = [['Thermal overload', (1.0 * v.flc).toFixed(1) + ' – ' + (1.05 * v.flc).toFixed(1) + ' A', 'Class 10 / 20 per start time'], ['Magnetic / short-circuit', (Math.max(10, 1.5 * v.lrc) * v.flc).toFixed(0) + ' A (' + Math.max(10, 1.5 * v.lrc).toFixed(1) + '×FLC)', 'Above peak inrush'], ['Earth fault', Math.max(0.5, 0.1 * v.flc).toFixed(1) + ' – ' + (0.3 * v.flc).toFixed(1) + ' A', 'Residual CT, 0.1–0.3 s'], ['Stall / locked rotor', (Math.min(0.8 * v.tst, v.tsr * 1.5)).toFixed(1) + ' s at ' + (v.lrc * v.flc * 0.8).toFixed(0) + ' A', 'Trip before hot-stall time'], ['Under-voltage', '70–80% Un, 1–3 s', 'Restart philosophy dependent'], ['PTC / PT100', 'Class F ≈ 140 °C alarm / 155 °C trip', 'Per datasheet']];
          return { results: [R('Thermal overload setting', v.flc, 'A', 1, null, true), R('Instantaneous (typical)', Math.max(10, 1.5 * v.lrc) * v.flc, 'A', 0)], tables: [{ title: 'Typical starting settings', head: ['Function', 'Setting', 'Comment'], rows }], notes: ['Final values come from the protection co-ordination study of the vessel.'] };
        }
      },

      {
        id: 'coord', icon: '📈', title: 'Protection coordination & time-current chart', report: true,
        desc: 'Enter the breakers from the load side (first row) up to the generator (last row) with their LSI settings. The chart draws each curve; the table checks grading margins at the chosen fault current.',
        formula: 'Long-time: t = tr × (6·Ir / I)²  (I > 1.05·Ir)     Short-time: t = tsd (I ≥ Isd)     Instantaneous: t ≈ 0.03 s (I ≥ Ii)',
        inputs: [
          { k: 'tbl', t: 'table', l: 'Devices – downstream first', v: [{ n: 'Motor MCCB 250 A', ir: 160, tr: 5, isd: 0, tsd: 0, ii: 2000 }, { n: 'MCC feeder ACB 800 A', ir: 630, tr: 10, isd: 3780, tsd: 0.2, ii: 0 }, { n: 'Generator ACB 2500 A', ir: 2100, tr: 15, isd: 6300, tsd: 0.4, ii: 0 }],
            cols: [{ k: 'n', l: 'Device', t: 'text', d: 'Breaker', w: 170 }, { k: 'ir', l: 'Ir (A)', t: 'num', d: 100 }, { k: 'tr', l: 'tr @ 6·Ir (s)', t: 'num', d: 10, w: 70 }, { k: 'isd', l: 'Isd (A, 0 = off)', t: 'num', d: 0 }, { k: 'tsd', l: 'tsd (s)', t: 'num', d: 0.1, w: 60 }, { k: 'ii', l: 'Ii (A, 0 = off)', t: 'num', d: 0 }] },
          { k: 'if', l: 'Fault current at the downstream device', u: 'A', v: 3000, min: 1 },
          { k: 'mg', l: 'Required grading margin', u: 's', v: 0.1, min: 0, step: 0.01 }
        ],
        run: v => {
          if (v.tbl.length < 1 || v.tbl.some(d => d.ir <= 0)) throw new Error('Every device needs Ir > 0');
          const tt = (d, I) => (d.ii > 0 && I >= d.ii ? 0.03 : d.isd > 0 && I >= d.isd ? Math.max(d.tsd, 0.03) : I > 1.05 * d.ir ? d.tr * (6 * d.ir / I) ** 2 : Infinity);
          const cols = ['#16a34a', '#2563eb', '#ea580c', '#7c3aed', '#dc2626', '#0d9488'];
          const lo = Math.min(...v.tbl.map(d => d.ir)), hi = Math.max(v.if * 3, ...v.tbl.map(d => Math.max(d.ii, d.isd) * 2));
          const series = v.tbl.map((d, k) => { const pts = []; for (let i = 0; i <= 240; i++) { const I = 1.06 * lo * (hi / (1.06 * lo)) ** (i / 240), t = tt(d, I); if (isFinite(t)) pts.push([I, Math.min(t, 1e4)]); } return { name: d.n, color: cols[k % cols.length], pts }; });
          series.push({ name: 'Fault current', color: '#64748b', pts: [[v.if, 0.01], [v.if, 1e4]], dash: true });
          const times = v.tbl.map(d => tt(d, v.if)), rows = [], states = [];
          for (let k = 0; k < v.tbl.length - 1; k++) {
            const a = times[k], b = times[k + 1], ok = isFinite(a) && (b === Infinity || b - a >= v.mg) && !(a <= 0.03 && b <= 0.03);
            rows.push([esc(v.tbl[k].n) + ' → ' + esc(v.tbl[k + 1].n), isFinite(a) ? ETO.fmt(a, 3) : 'no trip', isFinite(b) ? ETO.fmt(b, 3) : 'no trip', isFinite(a) && isFinite(b) ? ETO.fmt(b - a, 3) : '—', ok ? '✅ selective' : '⛔ not selective']); states.push(ok ? 'ok' : 'bad');
          }
          const allok = states.every(s => s === 'ok');
          const chart = ETO.chart(series, { logx: true, logy: true, xl: 'Current (A)', yl: 'Time (s)', xmin: lo, xmax: hi, ymin: 0.01, ymax: 1e4, title: 'Time-current curves' });
          return { head: '<span></span>', results: [R('Downstream trip time at fault', times[0], 's', 3, isFinite(times[0]) ? 'ok' : 'bad', true)], tables: [{ title: `Grading at ${ETO.fmt(v.if, 0)} A`, head: ['Pair (down → up)', 'Downstream t (s)', 'Upstream t (s)', 'Margin (s)', 'Result'], rows, states }], verdict: { s: allok ? 'ok' : 'bad', t: allok ? 'Time-current selective at this fault level.' : 'Not selective – increase upstream short-time delay / Isd, or use manufacturer energy-based selectivity tables (instantaneous zones overlap).' }, html: ETO.reportHead('Protection coordination', [['Fault current', ETO.fmt(v.if, 0) + ' A']]) + chart, notes: ['Simplified generic LSI curves (I²t long-time). Real curves have tolerance bands – confirm with the manufacturer software / selectivity tables and the vessel coordination study.'] };
        }
      },
      {
        id: 'idmt', icon: '⏲️', title: 'IDMT relay (IEC 60255 curves)', desc: 'Operating time of an inverse-time overcurrent relay and the TMS needed for a target time.',
        formula: 'SI: t = TMS·0.14/(M^0.02 − 1)   VI: 13.5/(M − 1)   EI: 80/(M² − 1)   LTI: 120/(M − 1)   M = I / Is',
        inputs: [{ k: 'c', l: 'Curve', opts: [['si', 'Standard inverse (SI)'], ['vi', 'Very inverse (VI)'], ['ei', 'Extremely inverse (EI)'], ['lti', 'Long-time inverse (LTI)']], v: 'si' }, { k: 'is', l: 'Pick-up current Is (primary)', u: 'A', v: 1000, min: 0.001 }, { k: 'tms', l: 'Time multiplier (TMS)', v: 0.2, min: 0.01, step: 0.01 }, { k: 'i', l: 'Fault current', u: 'A', v: 6000, min: 0.001 }, { k: 'tt', l: 'Target operating time (for TMS calc)', u: 's', v: 0.5, min: 0.01 }],
        run: v => {
          const K = { si: [0.14, 0.02], vi: [13.5, 1], ei: [80, 2], lti: [120, 1] }[v.c], f = M => K[0] / (M ** K[1] - 1), M = v.i / v.is;
          if (M <= 1) return { results: [R('Multiple of setting M', M, '', 2, 'warn', true)], verdict: { s: 'warn', t: 'Current below pick-up – relay does not operate.' } };
          return { results: [R('Multiple of setting M', M, '', 2), R('Operating time', v.tms * f(M), 's', 3, null, true), R('TMS for target time', v.tt / f(M), '', 3)], tables: [{ title: 'Operating time at TMS = ' + v.tms, head: ['M', '2', '5', '10', '20'], rows: [['t (s)'].concat([2, 5, 10, 20].map(m => ETO.fmt(v.tms * f(m), 3)))] }] };
        }
      },
      {
        fig: () => { const D = ETO.D; return ETO.fig({ id: 'cct', title: 'Protection CT burden – the leads are part of the load on the CT', w: 860, h: 290, minw: 640,
  svg: D.hs('pri', `<line class="bus" x1="110" y1="20" x2="110" y2="270"/>`) + D.arrow(84, 40, 84, 84) + D.t(76, 66, 'Ip', 'lb', 'end') +
    D.hs('ctk', `<circle class="sym tr" cx="110" cy="150" r="26"/>`) + D.t(92, 118, 'P1', 'bs', 'end') + D.t(92, 192, 'P2', 'bs', 'end') +
    D.w('134,140 191,140') + D.w('134,160 191,160') + `<circle cx="196" cy="140" r="5" fill="var(--card)" stroke="var(--ink-2)" stroke-width="2"/><circle cx="196" cy="160" r="5" fill="var(--card)" stroke="var(--ink-2)" stroke-width="2"/>` +
    D.t(196, 128, 'S1', 'bs') + D.t(196, 180, 'S2', 'bs') +
    D.w('201,140 400,140') + D.w('450,140 640,140') + D.w('201,160 400,160') + D.w('450,160 640,160') +
    D.hs('rl', `<rect class="sym" x="400" y="133" width="50" height="14" rx="3"/><rect class="sym" x="400" y="153" width="50" height="14" rx="3"/>`) + D.t(425, 124, 'lead out', 'bs') + D.t(425, 184, 'lead back', 'bs') +
    D.dot(240, 160) + D.hs('ear', D.earth(240, 160)) + D.t(256, 182, 'one-point earth', 'bs', 'start') +
    `<line class="ar" x1="206" y1="98" x2="635" y2="98" marker-start="url(#ah)" marker-end="url(#ah)"/>` + D.t(420, 88, 'lead length L (one way) – the current goes out and back', 'lb') +
    D.pa('290,132 330,132', 'c1') + D.pa('330,168 290,168', 'c1') + D.t(140, 206, 'winding Rct', 'bs', 'start') +
    D.box(640, 100, 180, 100, 'Relay', 'burden in VA', 'rel') +
    D.t(300, 252, 'S = Isn² × (R_leads + R_relay)', 'lb') + D.t(560, 252, 'R_leads = 2 × L × ρ / A', 'lb') +
    D.t(430, 274, 'Same leads: a 5 A CT sees 5² / 1² = 25 × the lead burden of a 1 A CT', 'bs'),
  keys: {
    pri: ['Primary conductor', 'Carries the primary current Ip through the CT window (P1 → P2).'],
    ctk: ['Protection CT', 'Class e.g. 5P10: accurate (5 % composite error) up to 10 × rated current at rated burden. Its own winding resistance Rct also adds to the load at high current.'],
    rl: ['Leads', 'Both leads carry the secondary current, so the loop resistance is 2 × L × ρ / A. Long, thin leads on a 5 A CT can use up the whole rated burden.'],
    ear: ['Secondary earth', 'CT secondary circuits are earthed at one point only.'],
    rel: ['Relay', 'Relay burden in VA at rated secondary current; R_relay = VA / Isn².'] } }); },
        id: 'ct', icon: '🧲', title: 'CT burden & accuracy-limit factor', desc: 'Is the protection CT big enough for the connected burden (relay + leads) and the maximum fault current?',
        formula: 'S_actual = I_sn²·(R_leads + R_relay)     ALF′ = ALF × (S_ct + S_rated)/(S_ct + S_actual)     S_ct = I_sn²·R_ct',
        inputs: [{ k: 'ip', l: 'CT primary', u: 'A', v: 1000, min: 1 }, { k: 'is', l: 'CT secondary', opts: [[1, '1 A'], [5, '5 A']], v: 5 }, { k: 'va', l: 'Rated burden', u: 'VA', v: 15, min: 0.1 }, { k: 'alf', l: 'Accuracy-limit factor (e.g. 5P10 → 10)', v: 10, min: 1 }, { k: 'rct', l: 'CT secondary winding resistance', u: 'Ω', v: 0.3, min: 0 }, { k: 'rel', l: 'Relay burden', u: 'VA', v: 0.5, min: 0 }, { k: 'l', l: 'Lead length (one way)', u: 'm', v: 30, min: 0 }, { k: 's', l: 'Lead size', u: 'mm²', v: 2.5, min: 0.5 }, { k: 'if', l: 'Maximum fault current (primary)', u: 'A', v: 25000, min: 0 }],
        run: v => {
          const i2 = v.is ** 2, rl = 2 * v.l * ETO.res('Cu', v.s, 75), sact = i2 * (rl + v.rel / i2), sct = i2 * v.rct, alf2 = sct + sact > 0 ? v.alf * (sct + v.va) / (sct + sact) : v.alf, lim = alf2 * v.ip, ok1 = sact <= v.va, ok2 = lim >= v.if;
          return { results: [R('Lead loop resistance', rl, 'Ω', 3), R('Actual burden', sact, 'VA', 2, ok1 ? 'ok' : 'bad', true), R('Effective ALF', alf2, '', 1), R('Accurate up to (primary)', lim / 1000, 'kA', 1, ok2 ? 'ok' : 'warn', true)], verdict: { s: ok1 && ok2 ? 'ok' : ok1 ? 'warn' : 'bad', t: !ok1 ? 'Burden exceeds CT rating – larger leads, 1 A CTs or higher-VA CT.' : !ok2 ? 'CT saturates below the maximum fault current – acceptable only if the relay is instantaneous-only / per relay maker; otherwise larger CT.' : 'CT adequate.' }, notes: ['5 A CTs suffer 25× the lead burden of 1 A CTs – a common reason to choose 1 A secondaries for long leads.'] };
        }
      }
    ]
  });
})();
