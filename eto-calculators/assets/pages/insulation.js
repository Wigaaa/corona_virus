(function () {
  const { R, lvl, S3, std, res, STD_SIZES } = ETO;
  ETO.page({
    title: 'Earthing & Insulation', icon: '🧪', accent: '#475569',
    subtitle: 'Insulation resistance, polarisation index, earth-fault levels in IT systems, bonding and megger test interpretation.',
    refs: ['IEEE 43-2013', 'IEC 60092-101', 'IEC 60364-6', 'IEC 60034-27', 'IACS UR E'],
    calcs: [
      {
        id: 'ir', icon: '📟', title: 'Insulation resistance evaluation', desc: 'Correct to 40 °C and compare with minimum acceptable values.',
        formula: 'IR40 = IR_T × 0.5^((40 − T)/10)     IR_min = kV + 1 MΩ (IEEE 43)',
        inputs: [
          { k: 'ir', l: 'Measured IR (1 min)', u: 'MΩ', v: 85, min: 0.001 }, { k: 't', l: 'Winding temperature', u: '°C', v: 30 }, { k: 'kv', l: 'Rated voltage', u: 'kV', v: 0.44, min: 0.01, step: 0.01 },
          { k: 'type', l: 'Winding / equipment', opts: [['kv1', 'Older windings / general (kV + 1 MΩ)'], ['form', 'Form-wound after 1970 (100 MΩ)'], ['rand', 'Random-wound / < 1 kV (5 MΩ)'], ['ship', 'Ship circuits – class / SOLAS practice (≥ 1 MΩ)']], v: 'rand' }
        ],
        run: v => {
          const ir40 = v.ir * Math.pow(0.5, (40 - v.t) / 10), min = { kv1: v.kv + 1, form: 100, rand: 5, ship: 1 }[v.type], st = ir40 >= 10 * min ? 'ok' : ir40 >= min ? 'warn' : 'bad';
          return { results: [R('IR corrected to 40 °C', ir40, 'MΩ', 2, st, true), R('Minimum acceptable', min, 'MΩ', 1), R('Margin', ir40 / min, '×', 1, st), R('Leakage at 500 V', 500 / v.ir, 'µA', 1)], verdict: { s: st, t: st === 'ok' ? 'Insulation good.' : st === 'warn' ? 'Above minimum but low margin – clean / dry out and trend regularly.' : 'Below minimum – do not energise. Clean, dry (heaters / low-voltage dry-out) and retest.' }, notes: ['Disconnect electronics, VFD and AVR before testing. Discharge windings after test.', 'Trend values: a 50% fall from the previous reading deserves investigation even if still above minimum.'] };
        }
      },
      {
        id: 'pi', icon: '📈', title: 'PI & DAR', desc: 'Polarisation Index (10 min / 1 min) and Dielectric Absorption Ratio (60 s / 30 s).',
        formula: 'PI = IR10min / IR1min     DAR = IR60s / IR30s',
        inputs: [{ k: 'a', l: 'IR at 30 s', u: 'MΩ', v: 400, min: 0.001 }, { k: 'b', l: 'IR at 1 min', u: 'MΩ', v: 520, min: 0.001 }, { k: 'c', l: 'IR at 10 min', u: 'MΩ', v: 1400, min: 0.001 }],
        run: v => {
          const pi = v.c / v.b, dar = v.b / v.a, sp = pi < 1 ? 'bad' : pi < 2 ? 'warn' : 'ok', sd = dar < 1.25 ? (dar < 1 ? 'bad' : 'warn') : 'ok';
          return { results: [R('Polarisation Index', pi, '', 2, sp, true), R('DAR', dar, '', 2, sd)], verdict: { s: sp === 'ok' && sd === 'ok' ? 'ok' : sp === 'bad' ? 'bad' : 'warn', t: pi >= 4 ? 'PI > 4: excellent / dry (but check: very high IR may make PI meaningless).' : pi >= 2 ? 'PI ≥ 2: meets IEEE 43 minimum for class B/F/H.' : pi >= 1 ? 'PI 1–2: questionable – moisture or contamination likely.' : 'PI < 1: insulation dangerous.' },
            notes: ['IEEE 43 minimum PI: 2.0 (thermal class B, F, H), 1.5 (class A). If IR1 > 5000 MΩ the PI may be meaningless.', 'DAR guide (common field practice – not an IEEE 43 limit): <1.0 poor, 1.0–1.25 questionable, 1.25–1.6 good, >1.6 excellent.'] };
        }
      },
      {
        fig: () => { const D = ETO.D; const RA = pts => `<polyline class="ar" style="stroke:#dc2626;color:#dc2626" points="${pts}" marker-end="url(#ah)"/>`;
const RZ = (x, y1, y2, c = '#dc2626') => `<polyline points="${x},${y1} ${x},${y1 + 40} ${x - 12},${y1 + 50} ${x + 12},${y1 + 62} ${x - 12},${y1 + 74} ${x + 12},${y1 + 86} ${x},${y1 + 96} ${x},${y2}" fill="none" stroke="${c}" stroke-width="3" stroke-linejoin="round"/>`;
const HALO = (x, y1, y2) => `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="var(--card)" stroke-width="9"/>`;
const CAP = (x, yl, yp, yh, k) => D.hs(k, D.w(`${x},${yl} ${x},${yp}`) + `<line x1="${x - 16}" y1="${yp}" x2="${x + 16}" y2="${yp}" stroke="var(--ink-2)" stroke-width="3"/><line x1="${x - 16}" y1="${yp + 10}" x2="${x + 16}" y2="${yp + 10}" stroke="var(--ink-2)" stroke-width="3"/>` + D.w(`${x},${yp + 10} ${x},${yh}`)) + D.t(x + 22, yp + 9, 'C', 'lb', 'start');
const FP = pts => `<polyline class="w fp" points="${pts}"/>`;

return ETO.fig({ id: 'cit', title: 'Unearthed (IT) system – the first earth fault closes through the cable capacitance', w: 860, h: 350, minw: 660,
  svg: D.box(20, 40, 110, 120, 'Generator', 'neutral isolated', 'gen') +
    D.w('130,60 800,60') + D.w('130,100 800,100') + D.w('130,140 800,140') + D.t(806, 64, 'L1', 'lb', 'start') + D.t(806, 104, 'L2', 'lb', 'start') + D.t(806, 144, 'L3', 'lb', 'start') +
    D.hs('hull', `<line class="hull" x1="150" y1="280" x2="820" y2="280"/>`) + D.t(160, 300, 'hull (earth)', 'bs', 'start') +
    HALO(260, 93, 107) + HALO(260, 133, 147) + HALO(340, 133, 147) +
    CAP(260, 60, 220, 280, 'cap') + CAP(340, 100, 220, 280, 'cap') + CAP(420, 140, 220, 280, 'cap') +
    D.dot(260, 60) + D.dot(340, 100) + D.dot(420, 140) + D.dot(260, 280) + D.dot(340, 280) + D.dot(420, 280) +
    D.dot(530, 140) + D.w('530,140 530,180') + D.box(470, 180, 120, 50, 'IMD', 'insulation monitor', 'imd') + D.w('530,230 530,280') + D.dot(530, 280) +
    `<g data-v="f1">` + D.hs('f1', RZ(760, 140, 280)) + D.dot(760, 140) + D.dot(760, 280) + D.t(760, 302, '1st fault', 'warn') + D.t(598, 200, 'ALARM', 'warn', 'start') + `</g>` +
    `<g data-v="f2">` + HALO(680, 93, 107) + HALO(680, 133, 147) + D.hs('f2', D.w('680,60 680,180', '', 'fp') + RZ(680, 180, 280)) + D.dot(680, 60) + D.dot(680, 280) + D.t(680, 302, '2nd fault', 'warn') + `</g>` +
    `<g data-v="i1">` + FP('130,140 760,140') + FP('760,280 260,280') + FP('340,280 340,230') + FP('340,220 340,100 130,100') + FP('260,280 260,230') + FP('260,220 260,60 130,60') +
      RA('600,150 640,150') + RA('640,270 600,270') + RA('330,262 330,242') + RA('250,262 250,242') + RA('220,92 180,92') + RA('220,52 180,52') +
      D.t(430, 326, 'L3 at hull potential – L1 and L2 rise to the full line voltage to hull', 'lb') + D.t(430, 344, 'Fault current ≈ 3 × U0 × ωC – small: no trip, the IMD alarms', 'bs') + `</g>` +
    `<g data-v="i2">` + FP('130,60 680,60') + FP('680,280 760,280') + FP('130,140 760,140') + RA('400,52 440,52') + RA('700,270 740,270') + RA('640,150 600,150') +
      D.t(430, 326, 'Second fault on another phase = L1–L3 short circuit through the hull', 'warn') + D.t(430, 344, 'Large current – breakers trip and the supply is lost', 'bs') + `</g>` +
    `<g data-v="h">` + D.t(430, 326, 'Healthy: every phase ≈ U0 to hull (440 V system: 254 V)', 'lb') + D.t(430, 344, 'Small balanced charging currents only – no earth connection anywhere', 'bs') + `</g>`,
  steps: [
    { t: 'Healthy system', d: 'The generator star point is not earthed. Each phase is coupled to the hull only through the capacitance of cables and equipment, so each phase sits at about U0 = V / √3 to the hull.', show: ['h'] },
    { t: 'First earth fault', d: 'L3 touches the hull. Current returns through the capacitance of the two healthy phases: I ≈ 3 × U0 × ωC – milliamps to a few amps, far below any trip level, so the system keeps running. But L1 and L2 now stand at the full line voltage to the hull, and the insulation monitor alarms. Find and clear the fault.', show: ['f1', 'i1'] },
    { t: 'Second earth fault', d: 'If a second fault appears on another phase before the first is cleared, the two faults form a phase-to-phase short circuit through the hull. Breakers trip – possibly on two different feeders. This is why the first fault must be located promptly.', show: ['f1', 'f2', 'i2'] }],
  keys: {
    gen: ['Generator', 'Star point not connected to the hull (insulated / IT system), the usual arrangement for ship LV systems.'],
    cap: ['Capacitance to hull', 'Cable, motor and filter capacitance of each phase, spread along the whole system – drawn as one capacitor per phase. It is what the first fault current flows through.'],
    imd: ['Insulation monitor', 'Measures the insulation resistance of the system to hull and alarms below its set point.'],
    hull: ['Hull', 'Common earth for all frames and the return path of the fault current.'],
    f1: ['First earth fault', 'L3 to hull. Its current is limited by the capacitance, not by a protective device.'],
    f2: ['Second earth fault', 'L1 to hull at another place – together with the first fault a short circuit.'] } }); },
        id: 'it', icon: '🚢', title: 'First earth fault in IT system', desc: 'Capacitive fault current in an unearthed (IT) ship system – why the first fault does not trip but must be found.',
        formula: 'I_fault ≈ 3 × U0 × 2π f × C_phase     (U0 = V_LL/√3)',
        inputs: [{ k: 'v', l: 'Line voltage', u: 'V', v: 440, min: 1 }, { k: 'f', l: 'Frequency', u: 'Hz', v: 60, min: 1 }, { k: 'c', l: 'Cable + equipment capacitance to hull per phase', u: 'µF', v: 1.5, min: 0, step: 0.01, hint: '≈ 0.2–0.4 µF/km per phase for LV cable plus motor/filter capacitance' }, { k: 'ra', l: 'Fault resistance', u: 'Ω', v: 0, min: 0 }],
        run: v => {
          const u0 = v.v / S3, xc = 1 / (2 * Math.PI * v.f * v.c * 1e-6), i = v.c > 0 ? u0 / Math.hypot(v.ra, xc / 3) : 0, i0 = 3 * u0 * 2 * Math.PI * v.f * v.c * 1e-6;
          return { results: [R('First earth-fault current', i0 * 1000, 'mA', 0, null, true), R('With fault resistance', v.c > 0 ? i * 1000 : 0, 'mA', 0), R('Healthy phase voltage to hull', v.v, 'V', 0, 'warn')], notes: ['Healthy phases rise to line voltage to earth – insulation stressed. Locate and clear the first fault promptly (insulation monitor alarm).', 'Low-resistance insulation monitoring alarm typically set at ≥ 100 Ω/V ≈ 44 kΩ on 440 V (check class rules and the monitor manual).'] };
        }
      },
      {
        id: 'imon', icon: '🔍', title: 'Insulation monitor – leakage', desc: 'Convert insulation resistance to leakage current and insulation resistance per volt.',
        formula: 'I_leak = V / R     R_per_volt = R / V',
        inputs: [{ k: 'r', l: 'Insulation resistance (monitor reading)', u: 'kΩ', v: 120, min: 0.001 }, { k: 'v', l: 'Line voltage', u: 'V', v: 440, min: 1 }],
        run: v => {
          const rpv = v.r * 1000 / v.v, il = v.v / S3 / (v.r * 1000) * 1000, st = rpv >= 1000 ? 'ok' : rpv >= 100 ? 'warn' : 'bad';
          return { results: [R('Resistance per volt', rpv, 'Ω/V', 0, st, true), R('Leakage to earth (phase)', il, 'mA', 2), R('Leakage line-voltage basis', v.v / (v.r * 1000) * 1000, 'mA', 2)], verdict: { s: st, t: st === 'ok' ? '> 1000 Ω/V: healthy.' : st === 'warn' ? '100–1000 Ω/V: deteriorating – find and clear.' : '< 100 Ω/V: low insulation – alarm condition.' }, notes: ['Check your monitor\'s alarm points against class rules; thresholds are vessel-specific.'] };
        }
      },
      {
        id: 'pc', icon: '⏚', title: 'Earth (protective) conductor size', desc: 'Minimum protective conductor by adiabatic method and by IEC table.',
        formula: 'S_pe = √(I²·t) / k      Table: S ≤ 16 → S; 16 < S ≤ 35 → 16; S > 35 → S/2',
        inputs: [
          { k: 'sp', l: 'Phase conductor size', u: 'mm²', v: 95, min: 0.5 },
          { k: 'if', l: 'Earth fault current', u: 'kA', v: 10, min: 0.001 },
          { k: 't', l: 'Disconnection time', u: 's', v: 0.4, min: 0.001 },
          { k: 'k', l: 'Material (k)', opts: [[143, 'Cu – XLPE / EPR (k=143)'], [115, 'Cu – PVC (k=115)'], [94, 'Al – XLPE / EPR (k=94)'], [76, 'Al – PVC (k=76)']], v: 143 }
        ],
        run: v => {
          const sa = v.if * 1000 * Math.sqrt(v.t) / v.k, st = v.sp <= 16 ? v.sp : v.sp <= 35 ? 16 : v.sp / 2;
          return { results: [R('Adiabatic minimum', sa, 'mm²', 1), R('Table minimum (same metal)', st, 'mm²', 1), R('Recommended (larger of both)', std(STD_SIZES, Math.max(sa, st)) || '> 630 mm² – parallel / special', 'mm²', 1, std(STD_SIZES, Math.max(sa, st)) ? 'ok' : 'warn', true)],
            notes: ['Class rules (IEC 60092-352) may require the earth conductor to be at least as large as shown even for single-core cable armour / screens.'] };
        }
      },
      {
        id: 'bond', icon: '🔗', title: 'Continuity / bonding test', desc: 'Compare measured bonding / earth continuity resistance with the calculated value.',
        formula: 'R_exp = ρ × L / A     limit ≈ 0.1 Ω to main earth (hull)',
        inputs: [{ k: 'l', l: 'Conductor length', u: 'm', v: 30, min: 0 }, { k: 's', l: 'Conductor size', u: 'mm²', v: 16, min: 0.5 }, { k: 'rm', l: 'Measured resistance', u: 'mΩ', v: 38, min: 0 }, { k: 't', l: 'Conductor temperature', u: '°C', v: 25 }],
        run: v => {
          const rexp = res('Cu', v.s, v.t) * v.l * 1000, ratio = v.rm / (rexp || 1), st = ratio <= 1.25 ? 'ok' : ratio <= 2 ? 'warn' : 'bad', abs = v.rm <= 100;
          return { results: [R('Expected', rexp, 'mΩ', 1), R('Measured', v.rm, 'mΩ', 1, st, true), R('Measured / expected', ratio, '×', 2, st), R('≤ 0.1 Ω', abs ? 'YES' : 'NO', '', 0, abs ? 'ok' : 'bad')], verdict: { s: st, t: st === 'ok' ? 'Continuity good.' : 'Extra resistance – suspect loose / corroded connection or hidden break; clean, re-torque and retest.' } };
        }
      },
      {
        fig: () => { const D = ETO.D; const T = (y, n) => `<circle cx="170" cy="${y}" r="5" fill="var(--card)" stroke="var(--ink-2)" stroke-width="2"/>` + D.t(158, y + 5, n, 'lb', 'end');
const ins = y => `<rect x="470" y="${y - 9}" width="170" height="18" rx="4" fill="color-mix(in srgb,var(--accent) 16%,var(--card))" stroke="var(--ink-2)" stroke-width="1.4"/>`;
const cu = y => `<line x1="430" y1="${y}" x2="470" y2="${y}" stroke="#b45309" stroke-width="4" stroke-linecap="round"/>`;
return ETO.fig({ id: 'cmg', title: 'Insulation tester connections – Line, Earth and Guard (cable, one core under test)', w: 860, h: 305, minw: 640,
  svg: D.box(20, 50, 150, 200, 'Insulation tester', 'DC test voltage', 'ins') + T(75, 'G') + T(110, 'L') + T(230, 'E') +
    D.hs('gw', D.w('175,75 520,75 520,99')) + D.hs('lw', D.w('175,110 430,110')) + D.hs('ew', D.w('175,230 650,230 650,212')) +
    D.hs('sh', `<rect x="640" y="88" width="200" height="124" rx="8" fill="color-mix(in srgb,var(--mut) 22%,var(--card))" stroke="var(--ink-2)" stroke-width="1.8"/>` + D.t(740, 146, 'armour / sheath', 'bs') + D.t(740, 164, 'far end: cores open,', 'bs') + D.t(740, 180, 'equipment disconnected', 'bs')) +
    D.hs('c1', ins(110) + cu(110)) + D.t(585, 94, 'core under test', 'bs') + D.hs('cs', ins(150) + cu(150) + ins(190) + cu(190) + D.w('430,150 430,230')) + D.dot(430, 190) + D.dot(430, 230) +
    D.hs('gd', `<rect x="515" y="99" width="10" height="22" rx="2" fill="#64748b"/>`) + D.t(530, 66, 'guard band on the insulation surface', 'bs', 'start') +
    D.dot(560, 230) + D.earth(560, 230) + D.t(574, 252, 'hull', 'bs', 'start') +
    D.pa('474,94 510,94', 'c2') + D.pa('600,121 600,139', 'c1') +
    D.pa('190,268 225,268', 'c1') + D.t(232, 272, 'leakage through the insulation – measured', 'bs', 'start') +
    `<line x1="190" y1="290" x2="225" y2="290" class="ar c2" marker-end="url(#ah)"/>` + D.t(232, 294, 'surface leakage – taken by G, not measured', 'bs', 'start') +
    D.t(840, 272, 'Repeat for each core in turn,', 'bs', 'end') + D.t(840, 290, 'the other cores strapped to E', 'bs', 'end'),
  keys: {
    ins: ['Insulation tester', 'Applies the DC test voltage between L and E and shows the resistance from the current that returns through E.'],
    lw: ['L – line', 'To the conductor under test.'],
    ew: ['E – earth', 'To the armour / hull and the other cores strapped together.'],
    gw: ['G – guard', 'Returns surface leakage straight to the tester so that it bypasses the measuring circuit. Use it on dirty or damp cable ends, bushings and terminal boards; without it the reading can be low because of the surface, not the insulation.'],
    gd: ['Guard band', 'Bare wire wrapped round the insulation between the conductor and the earthed part.'],
    c1: ['Core under test', 'Bare end connected to L. Cores and equipment at the far end disconnected.'],
    cs: ['Other cores', 'Strapped together and to E, so each core is tested to earth and to the others at once.'],
    sh: ['Armour / sheath', 'Earthed, connected to E.'] } }); },
        id: 'guide', icon: '📘', title: 'Megger test guide', desc: 'Test voltages and acceptance values (IEEE 43 and common marine practice).', inputs: [],
        run: () => ({ results: [] }),
        html: `<table><tr><th>Winding / circuit rated voltage</th><th>Insulation test voltage (DC)</th></tr>
<tr><td>&lt; 100 V</td><td>100 V</td></tr><tr><td>100 – 440 V (control / ELV circuits, 230 V)</td><td>250 – 500 V</td></tr><tr><td>440 – 1000 V (440 V motors, cables)</td><td>500 – 1000 V</td></tr><tr><td>1 – 2.5 kV</td><td>500 – 1000 V (IEEE 43: 1000 V)</td></tr><tr><td>2.5 – 5 kV</td><td>1000 – 2500 V</td></tr><tr><td>5 – 12 kV</td><td>2500 – 5000 V</td></tr><tr><td>&gt; 12 kV (6.6 kV motors &amp; gens: 5 kV)</td><td>5000 – 10 000 V</td></tr></table>
<p></p><table><tr><th>Reading trend</th><th>Meaning</th></tr>
<tr><td>Rising steadily (high PI)</td><td>Clean, dry insulation</td></tr><tr><td>Flat / low</td><td>Moisture or contamination – dry out</td></tr><tr><td>Rising then falling</td><td>Possible puncture / weak spot developing</td></tr><tr><td>Erratic</td><td>Cracked insulation or surface tracking</td></tr></table>
<ul class="notes"><li>Isolate VFDs, AVRs, surge arresters, electronic modules before testing. Test cables with all cores strapped to earth in turn.</li><li>Record winding temperature and humidity – IR roughly halves for every ≈10 °C rise (rule of thumb – IEEE 43 uses correction curves).</li><li>Safety: discharge the winding after the test – common practice: at least 4× the test time (confirm with the tester maker).</li></ul>`
      },

      {
        fig: () => { const D = ETO.D; const RA = pts => `<polyline class="ar" style="stroke:#dc2626;color:#dc2626" points="${pts}" marker-end="url(#ah)"/>`;
const RZ = (x, y1, y2, c = '#dc2626') => `<polyline points="${x},${y1} ${x},${y1 + 40} ${x - 12},${y1 + 50} ${x + 12},${y1 + 62} ${x - 12},${y1 + 74} ${x + 12},${y1 + 86} ${x},${y1 + 96} ${x},${y2}" fill="none" stroke="${c}" stroke-width="3" stroke-linejoin="round"/>`;
const HALO = (x, y1, y2) => `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="var(--card)" stroke-width="9"/>`;
const CAP = (x, yl, yp, yh, k) => D.hs(k, D.w(`${x},${yl} ${x},${yp}`) + `<line x1="${x - 16}" y1="${yp}" x2="${x + 16}" y2="${yp}" stroke="var(--ink-2)" stroke-width="3"/><line x1="${x - 16}" y1="${yp + 10}" x2="${x + 16}" y2="${yp + 10}" stroke="var(--ink-2)" stroke-width="3"/>` + D.w(`${x},${yp + 10} ${x},${yh}`)) + D.t(x + 22, yp + 9, 'C', 'lb', 'start');
const FP = pts => `<polyline class="w fp" points="${pts}"/>`;

const RS = pts => `<polyline points="${pts}" fill="none" stroke="#dc2626" stroke-width="3" stroke-linejoin="round"/>`;
return ETO.fig({ id: 'cng', title: 'High-resistance earthed neutral – what flows in an earth fault', w: 860, h: 350, minw: 660,
  svg: D.box(30, 30, 130, 130, 'Generator', 'star point N', 'gen') +
    D.w('160,55 800,55') + D.w('160,95 800,95') + D.w('160,135 800,135') + D.t(806, 59, 'L1', 'lb', 'start') + D.t(806, 99, 'L2', 'lb', 'start') + D.t(806, 139, 'L3', 'lb', 'start') +
    D.w('95,160 95,171') + D.hs('ct', `<circle class="sym tr" cx="95" cy="182" r="11"/>`) + D.w('95,193 95,205') + D.res(95, 205, 250, 'ngr', 'R') + D.w('95,250 95,290') + D.dot(95, 290) +
    D.w('106,182 150,182') + D.box(150, 165, 110, 40, 'EF relay', '', 'efr') +
    D.hs('hull', `<line class="hull" x1="60" y1="290" x2="820" y2="290"/>`) + D.t(820, 308, 'hull (earth)', 'bs', 'end') +
    HALO(330, 88, 102) + HALO(330, 128, 142) + HALO(410, 128, 142) +
    CAP(330, 55, 230, 290, 'cap') + CAP(410, 95, 230, 290, 'cap') + CAP(490, 135, 230, 290, 'cap') +
    D.dot(330, 55) + D.dot(410, 95) + D.dot(490, 135) + D.dot(330, 290) + D.dot(410, 290) + D.dot(490, 290) +
    D.hs('flt', RZ(560, 135, 290)) + D.dot(560, 135) + D.dot(560, 290) + D.t(574, 190, 'earth fault', 'warn', 'start') +
    RS('160,135 560,135') + RS('560,290 95,290') + RS('95,290 95,250') + RS('95,205 95,193') + RS('95,171 95,160') +
    FP('330,290 330,240') + FP('330,230 330,55 160,55') + FP('410,290 410,240') + FP('410,230 410,95 160,95') +
    RA('440,145 480,145') + RA('260,280 220,280') + RA('81,278 81,258') + D.t(74, 274, 'I_R', 'warn', 'end') + RA('320,272 320,252') + D.t(314, 210, 'I_C', 'warn', 'end') +
    D.hs('ph', `<rect class="hit" x="620" y="190" width="200" height="90"/><line x1="640" y1="250" x2="740" y2="250" stroke="#dc2626" stroke-width="3" marker-end="url(#ah)" style="color:#dc2626"/><line x1="740" y1="250" x2="740" y2="232" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="5 4" marker-end="url(#ah)" style="color:#dc2626"/><line x1="640" y1="250" x2="740" y2="232" stroke="var(--ink)" stroke-width="2.4" marker-end="url(#ah)" style="color:var(--ink)"/>`) +
    D.t(630, 206, 'phasors to scale (defaults)', 'bs', 'start') + D.t(690, 270, 'I_R = 5 A', 'bs') + D.t(750, 245, 'I_C ≈ 0.90 A', 'bs', 'start') + D.t(690, 228, 'I_f ≈ 5.08 A', 'bs', 'end') +
    D.t(430, 326, 'R = U0 / I_R, with I_R chosen ≥ I_C so that transient over-voltages stay limited', 'lb') +
    D.t(430, 344, 'Defaults: 690 V, 60 Hz, 2 µF per phase → I_C ≈ 0.90 A; I_R = 5 A → R ≈ 79.7 Ω, ≈ 2.0 kW', 'bs'),
  keys: {
    gen: ['Generator star point', 'Earthed through the resistor instead of solidly: the earth-fault current is limited to a few amps.'],
    ngr: ['Neutral grounding resistor', 'R = U0 / I_R. Rated for the full phase voltage and for its time rating (10 s, 60 s or continuous).'],
    ct: ['Neutral CT', 'Measures the resistor current for the earth-fault relay.'],
    efr: ['Earth-fault relay', 'Alarm only (continuous-rated resistor) or trip after a delay within the resistor time rating. Class rules govern the choice.'],
    cap: ['Capacitance to hull', 'Cable and equipment capacitance of each phase; the healthy phases return the capacitive part I_C.'],
    flt: ['Earth fault', 'L3 to hull. The fault current is I_R (through the resistor) plus I_C (through the capacitance).'],
    hull: ['Hull', 'Return path for both parts of the fault current.'],
    ph: ['Phasors', 'I_R and I_C are 90° apart, so I_f = √(I_R² + I_C²). Drawn to scale for the calculator defaults.'] } }); },
        id: 'ngr', icon: '⏚', title: 'Neutral grounding resistor (HRG) sizing', desc: 'High-resistance earthing of a generator / transformer neutral: resistor current must exceed the system charging current to limit transient over-voltages.',
        formula: 'I_C = 3·ω·C·U0     I_R ≥ I_C     R = U0 / I_R     I_fault = √(I_R² + I_C²)',
        inputs: [{ k: 'v', l: 'System voltage (line)', u: 'V', v: 690, min: 1 }, { k: 'f', l: 'Frequency', u: 'Hz', v: 60, min: 1 }, { k: 'c', l: 'Total capacitance to earth per phase', u: 'µF', v: 2, min: 0, step: 0.01 }, { k: 'ir', l: 'Chosen resistor current', u: 'A', v: 5, min: 0.1 }, { k: 'tr', l: 'Resistor time rating', opts: [[10, '10 s (tripping system)'], [60, '60 s'], [0, 'Continuous (alarm only)']], v: 10 }],
        run: v => {
          const u0 = v.v / Math.sqrt(3), ic = 3 * 2 * Math.PI * v.f * v.c * 1e-6 * u0, ok = v.ir >= ic, R0 = u0 / v.ir;
          return { results: [R('System charging current I_C', ic, 'A', 2), R('Resistor current I_R', v.ir, 'A', 1, ok ? 'ok' : 'bad', true), R('Resistance', R0, 'Ω', 1, null, true), R('Resistor power', u0 * v.ir / 1000, 'kW', 2), R('Total earth-fault current', Math.hypot(v.ir, ic), 'A', 2), R('Time rating', +v.tr ? v.tr + ' s' : 'continuous', '', 0)], verdict: { s: ok ? 'ok' : 'bad', t: ok ? 'I_R ≥ I_C – transient over-voltage limited (≈ 2.5 pu).' : 'I_R below charging current – risk of arcing-ground over-voltages; increase resistor current.' }, notes: ['Alarm-only systems usually keep the earth-fault current ≤ 5–10 A so the faulted feeder can run until located. Class rules govern the choice.'] };
        }
      }
    ]
  });
})();
