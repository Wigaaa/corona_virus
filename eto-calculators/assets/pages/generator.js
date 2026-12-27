(function () {
  const { R, lvl, S3, esc } = ETO;
  ETO.page({
    title: 'Generator Calculations', icon: '🛢️', accent: '#ea580c',
    subtitle: 'Diesel-generator loading, paralleling, protection, voltage / frequency behaviour and motor-starting capacity.',
    refs: ['IEC 60092-301', 'IEC 60034-1', 'ISO 8528', 'IACS UR E13', 'IEC 60909'],
    calcs: [
      {
        id: 'load', icon: '📊', title: 'DG loading (kW / kVAR / kVA)', desc: 'Complete loading picture of one generator.',
        formula: 'kVA = √(kW² + kVAR²)    Load% = kVA / kVA_rated',
        inputs: [
          { k: 'rk', l: 'Rated', u: 'kVA', v: 1250, min: 1 }, { k: 'rpf', l: 'Rated PF', v: 0.8, min: 0.5, max: 1, step: 0.01 }, { k: 'v', l: 'Rated voltage', u: 'V', v: 440, min: 1 },
          { k: 'kw', l: 'Measured kW', u: 'kW', v: 640 }, { k: 'kvar', l: 'Measured kVAR', u: 'kVAR', v: 420, hint: 'Negative = leading (absorbing)' }
        ],
        run: v => {
          const kva = Math.hypot(v.kw, v.kvar), pf = v.kw / kva, rkw = v.rk * v.rpf, p = kva / v.rk * 100, pw = v.kw / rkw * 100, st = p > 100 ? 'bad' : p > 85 || pw < 30 ? 'warn' : 'ok';
          const iq = v.rk * Math.sqrt(1 - v.rpf * v.rpf);
          return { results: [R('kVA loading', p, '%', 1, st, true), R('kW loading', pw, '%', 1, pw > 100 ? 'bad' : null), R('Apparent power', kva, 'kVA', 0), R('Power factor', pf, '', 3, pf < 0.7 ? 'warn' : null), R('Current', kva * 1000 / (S3 * v.v), 'A', 0), R('Rated current', v.rk * 1000 / (S3 * v.v), 'A', 0), R('kW headroom', rkw - v.kw, 'kW', 0, rkw - v.kw < 0 ? 'bad' : null), R('kVAR capability', iq, 'kVAR', 0)],
            verdict: { s: st, t: p > 100 ? 'Overload.' : v.kvar < 0 ? 'Leading kVAR – check capacitive load / over-corrected PF; AVR may hunt.' : p > 85 ? 'High loading.' : 'Loading normal.' } };
        }
      },
      {
        id: 'share', icon: '🤝', title: 'Load sharing (parallel DGs)', desc: 'Active-power sharing between paralleled generators. Class rule: deviation from proportional share ≤ lesser of 15% of the largest rating or 25% of the smallest.',
        formula: 'Ideal_i = ΣP × Rated_i / ΣRated    Deviation_i = P_i − Ideal_i',
        inputs: [{ k: 'tbl', t: 'table', l: 'Generators', v: [{ n: 'DG1', r: 1000, p: 520 }, { n: 'DG2', r: 1000, p: 480 }, { n: 'DG3', r: 800, p: 330 }],
          cols: [{ k: 'n', l: 'Name', t: 'text', d: 'DG' }, { k: 'r', l: 'Rated kW', t: 'num', d: 1000 }, { k: 'p', l: 'Actual kW', t: 'num', d: 0 }] }],
        run: v => {
          const rs = v.tbl.map(g => g.r), sr = rs.reduce((a, b) => a + b, 0), sp = v.tbl.reduce((a, g) => a + g.p, 0);
          if (sr <= 0) throw new Error('Enter ratings');
          const lim = Math.min(0.15 * Math.max(...rs), 0.25 * Math.min(...rs));
          let worst = 0;
          const rows = v.tbl.map(g => { const id = sp * g.r / sr, d = g.p - id; worst = Math.max(worst, Math.abs(d)); return [esc(g.n), g.r, g.p, g.r ? g.p / g.r * 100 : 0, id, d, Math.abs(d) <= lim ? '✅' : '⛔']; });
          return { results: [R('Total load', sp, 'kW', 0), R('System loading', sp / sr * 100, '%', 1), R('Worst deviation', worst, 'kW', 1, worst <= lim ? 'ok' : 'bad', true), R('Allowed deviation', lim, 'kW', 1)],
            tables: [{ title: 'Sharing', head: ['DG', 'Rated kW', 'Actual kW', 'Load %', 'Ideal kW', 'Deviation kW', 'OK'], rows, states: rows.map(r => r[6] === '✅' ? 'ok' : 'bad') }],
            verdict: { s: worst <= lim ? 'ok' : 'bad', t: worst <= lim ? 'Load sharing within limits.' : 'Poor sharing – check governor droop / speed-setting, load-sharing module and actuator linkage.' } };
        }
      },
      {
        id: 'rev', icon: '↩️', title: 'Reverse power', desc: 'Reverse-power (motoring) protection check. Class requirement: 2–15% depending on engine type, delay ≈ 3–10 s.',
        formula: 'Reverse % = |P_rev| / P_rated × 100',
        inputs: [
          { k: 'r', l: 'Rated power', u: 'kW', v: 1000, min: 1 }, { k: 'set', l: 'Relay setting', u: '%', v: 8, min: 1, max: 30 },
          { k: 'm', l: 'Measured reverse power', u: 'kW', v: 35, min: 0 }, { k: 't', l: 'Relay delay', u: 's', v: 5, min: 0 }
        ],
        run: v => {
          const pct = v.m / v.r * 100, trip = v.set / 100 * v.r, st = pct >= v.set ? 'bad' : pct >= v.set * 0.7 ? 'warn' : 'ok';
          return { results: [R('Reverse power', pct, '%', 2, st, true), R('Trip level', trip, 'kW', 1), R('Margin to trip', trip - v.m, 'kW', 1), R('Trip delay', v.t, 's', 1)],
            verdict: { s: st, t: st === 'bad' ? 'Reverse-power relay will trip after delay – generator is being motored (check governor / fuel, load-sharing).' : st === 'warn' ? 'Close to the reverse-power trip level.' : 'No reverse-power risk.' } };
        }
      },
      {
        fig: () => { const D = ETO.D; const X = l => 120 + l * 4.4;
return ETO.fig({ id: 'cdr', title: 'Governor droop – frequency falls as load rises; the bus frequency sets each generator’s share', w: 860, h: 290, minw: 600,
  svg: `<line x1="120" y1="240" x2="580" y2="240" stroke="var(--ink-2)" stroke-width="2"/><line x1="120" y1="240" x2="120" y2="24" stroke="var(--ink-2)" stroke-width="2"/>` +
    D.t(350, 284, 'load (% of rated)', 'bs') + D.t(120, 258, '0', 'bs') + D.t(560, 258, '100 %', 'bs') + D.t(104, 34, 'f', 'lb', 'end') +
    D.t(112, 84, 'no-load f', 'bs', 'end') + D.t(112, 204, 'full-load f', 'bs', 'end') + `<line x1="120" y1="200" x2="560" y2="200" stroke="var(--mut)" stroke-dasharray="3 4"/>` +
    D.hs('g1', `<line x1="120" y1="80" x2="560" y2="200" stroke="#2563eb" stroke-width="3.5"/>`) + D.t(566, 214, 'G1', 'lb', 'start') +
    `<g data-v="g2">` + D.hs('g2', `<line x1="120" y1="50" x2="560" y2="170" stroke="#16a34a" stroke-width="3.5"/>`) + D.t(566, 172, 'G2', 'lb', 'start') + `</g>` +
    `<g data-v="b">` + D.hs('bus', `<line x1="120" y1="140" x2="580" y2="140" stroke="#d97706" stroke-width="2.4" stroke-dasharray="8 5"/>`) + D.t(584, 136, 'bus f', 'lb', 'start') +
      D.w('340,140 340,240', '', 'dsh') + D.dot(340, 140) + D.t(340, 258, 'G1 = G2', 'bs') + D.t(566, 196, '= G2', 'lb', 'start') + D.hs('g2', `<line x1="120" y1="80" x2="560" y2="200" stroke="#16a34a" stroke-width="3.5" stroke-dasharray="12 10"/>`) + D.t(470, 160, 'G2 on the same line', 'bs', 'start') + D.t(620, 70, 'Equal droop and setting:', 'lb', 'start') + D.t(620, 90, 'same bus f → same % load', 'bs', 'start') + `</g>` +
    `<g data-v="c">` + D.hs('bus', `<line x1="120" y1="125" x2="580" y2="125" stroke="#d97706" stroke-width="2.4" stroke-dasharray="8 5"/>`) + D.t(584, 121, 'bus f', 'lb', 'start') +
      D.w('285,125 285,240', '', 'dsh') + D.dot(285, 125) + D.t(285, 258, 'G1', 'bs') + D.w('395,125 395,240', '', 'dsh') + D.dot(395, 125) + D.t(395, 258, 'G2', 'bs') +
      D.t(620, 70, 'G2 speed setting higher:', 'lb', 'start') + D.t(620, 90, 'at the same bus f', 'bs', 'start') + D.t(620, 106, 'G2 takes more load', 'bs', 'start') + `</g>`,
  steps: [
    { t: 'One generator', d: 'With droop the frequency falls in a straight line from the no-load setting as the load rises: f = f_nl − droop% × f_rated × load%.', show: [] },
    { t: 'Two in parallel – equal setting', d: 'Paralleled generators all run at the bus frequency. With equal droop and speed setting they cross it at the same % load – they share equally.', show: ['b'] },
    { t: 'Unequal speed setting', d: 'Raising G2’s speed setting shifts its line up: at the common bus frequency G2 now carries more load and G1 less. Poor sharing → check droop, speed setting, load-sharing module and actuator linkage.', show: ['g2', 'c'] }],
  keys: {
    g1: ['G1 droop line', 'Frequency vs load for G1’s governor setting.'],
    g2: ['G2 droop line', 'Same droop slope; its height is set by the speed setting (raise / lower).'],
    bus: ['Bus frequency', 'All paralleled generators run at this one frequency – where it crosses each droop line gives that generator’s load.'] } }); },
        id: 'droop', icon: '📉', title: 'Frequency & droop', desc: 'Frequency at a given load for a droop setting, and kW-per-Hz.',
        formula: 'f = f_nl − droop% × f_rated × Load%     kW/Hz = P_rated / (droop% × f_rated)',
        inputs: [
          { k: 'fr', l: 'Rated frequency', u: 'Hz', v: 60, min: 1 }, { k: 'fnl', l: 'No-load frequency', u: 'Hz', v: 62.4, min: 1 }, { k: 'd', l: 'Droop', u: '%', v: 4, min: 0.1 },
          { k: 'ld', l: 'Load', u: '% of rated', v: 70, min: 0, max: 120 }, { k: 'p', l: 'Rated power', u: 'kW', v: 1000, min: 1 }
        ],
        run: v => {
          const f = v.fnl - v.d / 100 * v.fr * v.ld / 100, ffl = v.fnl - v.d / 100 * v.fr, rows = [0, 25, 50, 75, 100].map(l => [l + '%', v.fnl - v.d / 100 * v.fr * l / 100]);
          return { results: [R('Frequency at load', f, 'Hz', 2, Math.abs(f - v.fr) <= 0.05 * v.fr ? 'ok' : 'warn', true), R('Full-load frequency', ffl, 'Hz', 2), R('kW per Hz', v.p / (v.d / 100 * v.fr), 'kW/Hz', 0), R('Deviation from rated', (f - v.fr) / v.fr * 100, '%', 2)],
            tables: [{ title: 'Frequency vs load', head: ['Load', 'Frequency (Hz)'], rows }], notes: ['Class limit: steady-state frequency within ±5% (IEC 60092-301 ±2.5% typical for governors). Two DGs with equal droop share load equally.'] };
        }
      },
      {
        id: 'vreg', icon: '🔌', title: 'Voltage regulation', desc: 'Steady-state voltage regulation of the alternator (AVR performance).',
        formula: 'Regulation % = (V_nl − V_fl) / V_fl × 100',
        inputs: [
          { k: 'vr', l: 'Rated voltage', u: 'V', v: 440, min: 1 }, { k: 'vnl', l: 'No-load voltage', u: 'V', v: 441, min: 1 }, { k: 'vfl', l: 'Full-load voltage', u: 'V', v: 436, min: 1 }
        ],
        run: v => {
          const r = (v.vnl - v.vfl) / v.vfl * 100, dn = (v.vnl - v.vr) / v.vr * 100, df = (v.vfl - v.vr) / v.vr * 100, w = Math.max(Math.abs(dn), Math.abs(df)), st = lvl(w, 2.5, 3.5);
          return { results: [R('Regulation', r, '%', 2, st, true), R('Deviation at no-load', dn, '%', 2), R('Deviation at full load', df, '%', 2), R('Worst deviation', w, '%', 2, st)],
            verdict: { s: st, t: st === 'ok' ? 'Within ±2.5% steady-state limit (IEC 60092-301).' : st === 'warn' ? 'Slightly outside ±2.5% – check AVR voltage setting & droop compensation.' : 'Out of limits – inspect AVR, excitation and sensing circuit.' } };
        }
      },
      {
        id: 'avr', icon: '🎛️', title: 'AVR transient response', desc: `Voltage dip and recovery after load switching (class limits: dip ≤ −15%, recovery to ±3% in ≤ 1.5 s). ⚡ Practise AVR faults: ${ETO.ui.pageLink('avrsim.html', 'AVR &amp; Excitation Faults Simulator')}.`,
        formula: 'Dip % = (V_nom − V_min)/V_nom × 100',
        inputs: [
          { k: 'vn', l: 'Nominal voltage', u: 'V', v: 440, min: 1 }, { k: 'vm', l: 'Minimum voltage during transient', u: 'V', v: 392, min: 1 },
          { k: 'vf', l: 'Recovered voltage', u: 'V', v: 436, min: 1 }, { k: 'tr', l: 'Recovery time', u: 's', v: 0.9, min: 0 }
        ],
        run: v => {
          const dip = (v.vn - v.vm) / v.vn * 100, dev = Math.abs(v.vf - v.vn) / v.vn * 100, ok1 = dip <= 15, ok2 = dev <= 3 && v.tr <= 1.5;
          return { results: [R('Voltage dip', dip, '%', 1, ok1 ? 'ok' : 'bad', true), R('Recovered deviation', dev, '%', 2, dev <= 3 ? 'ok' : 'bad'), R('Recovery time', v.tr, 's', 2, v.tr <= 1.5 ? 'ok' : 'bad')],
            verdict: { s: ok1 && ok2 ? 'ok' : 'bad', t: ok1 && ok2 ? 'AVR transient response meets typical class limits.' : 'Response outside typical limits – check AVR gains (stability), excitation power and engine speed dip.' } };
        }
      },
      {
        id: 'exc', icon: '🧲', title: 'Excitation field (resistance / power)', desc: 'Exciter / main field resistance, power and temperature.',
        formula: 'Rf = Vf / If    T_hot = Rhot/Rcold × (234.5 + Tcold) − 234.5',
        inputs: [
          { k: 'vf', l: 'Field voltage', u: 'V DC', v: 45, min: 0 }, { k: 'if', l: 'Field current', u: 'A', v: 3.1, min: 0.001 },
          { k: 'rc', l: 'Cold resistance (nameplate)', u: 'Ω', v: 12.2, min: 0.001 }, { k: 'tc', l: 'Cold temperature', u: '°C', v: 20 }
        ],
        run: v => {
          const rf = v.vf / v.if, th = rf / v.rc * (234.5 + v.tc) - 234.5;
          return { results: [R('Field resistance (hot)', rf, 'Ω', 2), R('Field power', v.vf * v.if, 'W', 0), R('Field winding temperature', th, '°C', 0, lvl(th, 120, 140), true)], notes: ['A field current much higher than commissioning values at the same load suggests shorted field turns, weak rotating diodes or low AVR sensing.'] };
        }
      },
      {
        id: 'mstart', icon: '🚀', title: 'Motor starting capacity', desc: 'Voltage dip when a motor is started on a generator and the biggest DOL motor that can be started.',
        formula: 'Dip = S_start / (S_start + S_gen/X″d)     S_start = (P/η/PF) × Ilr/In',
        inputs: [
          { k: 'sg', l: 'Generators online', u: 'kVA', v: 1250, min: 1, hint: 'Sum of kVA of all DGs online' },
          { k: 'xd', l: 'Xd″ / Xd′ (per unit)', v: 0.2, min: 0.05, step: 0.01, hint: 'Sub-transient ≈ 0.12–0.2; transient ≈ 0.25–0.35 (use for slow starts)' },
          { k: 'p', l: 'Motor rated power', u: 'kW', v: 200, min: 0.1 }, { k: 'e', l: 'Motor efficiency', u: '%', v: 94, min: 1, max: 100 },
          { k: 'pf', l: 'Motor PF', v: 0.88, min: 0.1, max: 1, step: 0.01 }, { k: 'r', l: 'Locked-rotor ratio', v: 6.5, min: 1, step: 0.1 },
          { k: 'lim', l: 'Allowed dip', u: '%', v: 15, min: 1, max: 40 }
        ],
        run: v => {
          const sstart = v.p / (v.e / 100) / v.pf * v.r, ssc = v.sg / v.xd, dip = sstart / (sstart + ssc) * 100, st = dip <= v.lim ? 'ok' : dip <= v.lim * 1.3 ? 'warn' : 'bad';
          const smax = v.lim / 100 / (1 - v.lim / 100) * ssc, pmax = smax / v.r * v.pf * v.e / 100;
          return { results: [R('Voltage dip', dip, '%', 1, st, true), R('Starting kVA', sstart, 'kVA', 0), R('Generator short-circuit kVA', ssc, 'kVA', 0), R('Max DOL motor for limit', pmax, 'kW', 0, null, true)],
            verdict: { s: st, t: st === 'ok' ? 'Motor can be started DOL within the dip limit.' : 'Dip too high – use soft starter / star-delta / VFD, or start with more generators online.' }, notes: ['Starting with existing preload deepens the dip slightly. Also check engine speed dip and contactor drop-out (≈ 70% voltage).'] };
        }
      },
      {
        id: 'sc', icon: '💥', title: 'Generator short-circuit capacity', desc: 'Initial and sustained fault current of one generator.',
        formula: "I″k = In / X″d    I'k = In / X′d    Ip = κ·√2·I″k",
        inputs: [
          { k: 's', l: 'Rating', u: 'kVA', v: 1250, min: 1 }, { k: 'v', l: 'Voltage', u: 'V', v: 440, min: 1 },
          { k: 'xdd', l: 'X″d', v: 0.15, min: 0.01, step: 0.01 }, { k: 'xd', l: 'X′d', v: 0.28, min: 0.01, step: 0.01 }, { k: 'n', l: 'Number of DGs in parallel', v: 2, min: 1, step: 1 }
        ],
        run: v => {
          const In = v.s * 1000 / (S3 * v.v), i1 = In / v.xdd, i2 = In / v.xd, sust = 3 * In;
          return { results: [R('Rated current In', In, 'A', 0), R('Initial I″k (1 DG)', i1 / 1000, 'kA', 1, null, true), R('Transient I′k (1 DG)', i2 / 1000, 'kA', 1), R('Sustained (3×In, PMG/AVR forcing)', sust / 1000, 'kA', 1), R('Initial I″k (all DGs)', i1 * v.n / 1000, 'kA', 1, 'warn'), R('Peak ip (κ≈1.8)', 1.8 * Math.SQRT2 * i1 * v.n / 1000, 'kA', 1)],
            notes: ['Use the all-DGs figure (plus motor contribution) to check breaker Icu / Icm on the main switchboard.', 'Sustained short-circuit current must be ≥ 3×In for ≥ 2 s to allow selective tripping.'] };
        }
      },
      {
        fig: () => { const D = ETO.D; const P = (cx, cy, r, a) => [cx + r * Math.sin(a * Math.PI / 180), cy - r * Math.cos(a * Math.PI / 180)].map(n => n.toFixed(1)).join(',');
return ETO.fig({ id: 'csy', title: 'Synchronizing – voltage, frequency and phase angle must match before closing', w: 860, h: 300, minw: 600,
  svg: D.hs('vb', `<polyline class="ar" points="180,160 ${P(180, 160, 110, 0)}" marker-end="url(#ah)" style="stroke-width:3"/>`) + D.t(190, 40, 'bus', 'lb', 'start') +
    D.hs('vg', `<polyline class="ar c1" points="180,160 ${P(180, 160, 104.5, -10)}" marker-end="url(#ah)" style="stroke-width:3"/>`) + D.t(150, 70, 'incoming', 'lb', 'end') +
    `<path d="M${P(180, 160, 70, -10)}A70 70 0 0 1 ${P(180, 160, 70, 0)}" fill="none" stroke="#d97706" stroke-width="2"/>` + D.t(198, 80, 'φ', 'bl', 'start') +
    D.t(180, 200, 'lengths = voltages', 'bs') + D.t(180, 218, 'ΔV ≤ 5 %, φ ≤ ±10°', 'bs') +
    D.hs('sc', `<circle cx="490" cy="150" r="96" fill="var(--card)" stroke="var(--ink-2)" stroke-width="3"/><line x1="490" y1="54" x2="490" y2="72" stroke="var(--ink-2)" stroke-width="4"/>` +
      `<polyline points="490,150 ${P(490, 150, 80, -8)}" stroke="#16a34a" stroke-width="5" stroke-linecap="round" fill="none"/><circle cx="490" cy="150" r="7" fill="var(--ink-2)"/>` +
      `<path d="M${P(490, 150, 112, 30)}A112 112 0 0 1 ${P(490, 150, 112, 60)}" fill="none" class="ar c1" marker-end="url(#ah)"/>`) +
    D.t(560, 52, 'FAST', 'lb', 'start') + D.t(420, 52, 'SLOW', 'lb', 'end') + D.t(490, 278, 'close just before 12 o’clock (lead angle)', 'bs') +
    D.t(640, 110, 'Window used here:', 'lb', 'start') + D.t(640, 132, 'Δf ≤ 0.2 Hz', 'bs', 'start') + D.t(640, 150, 'ΔV ≤ 5 %', 'bs', 'start') + D.t(640, 168, 'φ ≤ ±10°', 'bs', 'start') +
    D.t(640, 196, 'Incoming slightly fast', 'bs', 'start') + D.t(640, 212, '→ no reverse power', 'bs', 'start'),
  keys: {
    vb: ['Bus voltage', 'Reference phasor of the live busbar.'],
    vg: ['Incoming voltage', 'Must match the bus in size (ΔV) and position (φ), turning at almost the same speed (Δf).'],
    sc: ['Synchroscope', 'Turns clockwise (FAST) when the incoming set runs faster than the bus; one turn per slip cycle (1 / Δf). Close slightly before 12 o’clock so the breaker closing time ends at 0°.'] } }); },
        id: 'sync', icon: '⏱️', title: 'Synchronizing check', desc: 'Are the incoming generator and bus ready for breaker closure?',
        formula: 'Beat period = 1 / Δf     Lead angle = 360 × Δf × t_close',
        inputs: [
          { k: 'fb', l: 'Bus frequency', u: 'Hz', v: 60.0 }, { k: 'fg', l: 'Incoming frequency', u: 'Hz', v: 60.1 },
          { k: 'vb', l: 'Bus voltage', u: 'V', v: 440, min: 1 }, { k: 'vg', l: 'Incoming voltage', u: 'V', v: 443, min: 1 },
          { k: 'ph', l: 'Phase angle (sync scope)', u: '°', v: 5 }, { k: 'tc', l: 'Breaker closing time', u: 'ms', v: 60, min: 0 }
        ],
        run: v => {
          const df = v.fg - v.fb, dv = (v.vg - v.vb) / v.vb * 100, lead = 360 * Math.abs(df) * v.tc / 1000, ok = Math.abs(df) <= 0.2 && Math.abs(dv) <= 5 && Math.abs(v.ph) <= 10;
          return { results: [R('Δ Frequency', df, 'Hz', 3, Math.abs(df) <= 0.2 ? 'ok' : 'bad'), R('Slip cycle', df ? 1 / Math.abs(df) : 'steady', 's', 1), R('Δ Voltage', dv, '%', 2, Math.abs(dv) <= 5 ? 'ok' : 'bad'), R('Phase angle', v.ph, '°', 1, Math.abs(v.ph) <= 10 ? 'ok' : 'bad'), R('Closing lead angle', lead, '°', 1)],
            verdict: { s: ok ? 'ok' : 'bad', t: ok ? 'Within synchronizing window – close at 0° (minus lead angle). Incoming slightly fast (+Δf) avoids reverse power on closing.' : 'Outside synchronizing window (Δf ≤ 0.2 Hz, ΔV ≤ 5%, φ ≤ ±10°).' } };
        }
      },
      {
        id: 'fuel', icon: '⛽', title: 'Fuel consumption & endurance', desc: 'Hourly fuel use from SFOC and tank endurance.',
        formula: 'kg/h = kW × SFOC / 1000    L/h = kg/h / density',
        inputs: [
          { k: 'kw', l: 'Engine load', u: 'kW', v: 700, min: 0 }, { k: 'sf', l: 'SFOC', u: 'g/kWh', v: 205, min: 1 }, { k: 'd', l: 'Fuel density', u: 'kg/L', v: 0.85, min: 0.5, step: 0.01 }, { k: 'tank', l: 'Usable tank volume', u: 'm³', v: 60, min: 0 }
        ],
        run: v => {
          const kgh = v.kw * v.sf / 1000, lh = kgh / v.d;
          return { results: [R('Fuel flow', kgh, 'kg/h', 1), R('Fuel flow', lh, 'L/h', 0, null, true), R('Per day', lh * 24 / 1000, 'm³/day', 2), R('Endurance', v.tank * 1000 / lh, 'h', 0), R('Endurance', v.tank * 1000 / lh / 24, 'days', 1)] };
        }
      },

      {
        id: 'multi', icon: '🚀', title: 'Several motors starting together', desc: 'Total starting kVA and generator voltage dip when more than one motor starts at once (e.g. after blackout restart or sequential start too fast).',
        formula: 'S_start = Σ (P/(η·PF) × Ilr/In × starter factor)     dip = S_start / (S_start + S_gen/X″d)',
        inputs: [{ k: 'sg', l: 'Generators online', u: 'kVA', v: 2500, min: 1 }, { k: 'xd', l: 'X″d (pu)', v: 0.16, min: 0.05, step: 0.01 }, { k: 'lim', l: 'Allowed dip', u: '%', v: 15, min: 1 },
          { k: 'tbl', t: 'table', l: 'Motors starting simultaneously', v: [{ n: 'Fire pump', kw: 90, lr: 6.5, f: 1 }, { n: 'Ballast pump', kw: 55, lr: 6.5, f: 1 }, { n: 'Compressor', kw: 45, lr: 7, f: 0.33 }], cols: [{ k: 'n', l: 'Motor', t: 'text', d: 'Motor' }, { k: 'kw', l: 'kW', t: 'num', d: 0 }, { k: 'lr', l: 'Ilr / In', t: 'num', d: 6.5 }, { k: 'f', l: 'Starter factor', t: 'sel', opts: [[1, 'DOL 1.0'], [0.33, 'Star-delta 0.33'], [0.5, 'Soft starter ≈0.5'], [0.17, 'VFD ≈0.17']], d: 1 }] }],
        run: v => {
          const rows = v.tbl.map(m => { const s = m.kw / (0.92 * 0.86) * m.lr * m.f; return [ETO.esc(m.n), m.kw, s]; }), S = rows.reduce((a, r) => a + r[2], 0), ssc = v.sg / v.xd, dip = S / (S + ssc) * 100, st = lvl(dip, v.lim, v.lim * 1.3);
          return { results: [R('Total starting kVA', S, 'kVA', 0), R('Voltage dip', dip, '%', 1, st, true)], tables: [{ title: 'Starting kVA per motor (η 0.92, PF 0.86 assumed)', head: ['Motor', 'kW', 'Start kVA'], rows }], verdict: { s: st, t: st === 'ok' ? 'Acceptable dip.' : 'Too large – stagger the starts (sequential restart delays) or start more generators first.' } };
        }
      }
    ]
  });
})();
