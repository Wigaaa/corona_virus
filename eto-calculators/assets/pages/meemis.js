(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const NOTE = '<p>General guidance for ETOs. Emission systems are certified as a whole – set points, control parameters and monitoring arrangements are fixed in the approved Technical File or EGCS Technical Manual. MARPOL Annex VI, the flag Administration, class and the maker’s manuals always govern; never change certified parameters without authority.</p>';
  const GP = '<p class="muted"><b>General practice:</b> the points in this list are common practice, not taken from one rule or maker’s manual – your system’s manuals govern.</p>';
  const RED = '#dc2626', GRN = '#16a34a', AMB = '#d97706', WAT = '#0ea5e9', EXH = '#64748b';
  const box = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="color-mix(in srgb,${c} 12%,var(--card))" stroke="${c}"/>`;
  const st = (y, t, sub, c) => box(40, y, 720, 46, c) + ETO.D.t(400, y + 19, t, 'lb') + ETO.D.t(400, y + 37, sub, 'bs');
  const ar = (pts, c = 'var(--ink-2)', dash = '', w = 2.4) => `<polyline points="${pts}" fill="none" stroke="${c}" stroke-width="${w}" ${dash ? 'stroke-dasharray="6 4"' : ''} marker-end="url(#ah)"/>`;
  const ln = (pts, c = 'var(--ink-2)', w = 2.4, dash = '') => `<polyline points="${pts}" fill="none" stroke="${c}" stroke-width="${w}" ${dash ? 'stroke-dasharray="6 4"' : ''}/>`;
  const sen = (x, y, t) => `<line x1="${x}" y1="${y - 26}" x2="${x}" y2="${y - 11}" stroke="var(--ink-2)" stroke-width="1.6"/><circle cx="${x}" cy="${y}" r="11" fill="#facc15" stroke="var(--ink-2)" stroke-width="1.4"/><text x="${x}" y="${y + 4}" text-anchor="middle" style="font-size:9px;font-weight:700;fill:#1f2937">${t}</text>`;

  // ---------- Figure 1: emission limits chart ----------
  const F1 = () => { const D = ETO.D;
    const X = n => 70 + n * 400 / 2200, Y = g => 250 - g * 220 / 18;
    const tier = (lo, k, e, hi) => { const p = [[0, lo], [130, lo]]; for (let n = 150; n < 2000; n += 50) p.push([n, k * Math.pow(n, e)]); p.push([2000, hi], [2200, hi]); return p.map(([n, g]) => `${X(n).toFixed(1)},${Y(g).toFixed(1)}`).join(' '); };
    const C1 = '#64748b', C2 = AMB, C3 = WAT;
    const SY = v => 250 - v * 220 / 4;
    const bar = (x, v, c, l1, l2) => `<rect x="${x}" y="${SY(v)}" width="46" height="${250 - SY(v)}" fill="${c}" opacity=".85"/>` + D.t(x + 23, SY(v) - 6, v.toFixed(2) + ' %', 'bs') + D.t(x + 23, 268, l1, 'bs') + D.t(x + 23, 282, l2, 'bs');
    const s = D.t(270, 18, 'NOx limit (g/kWh) vs rated speed n', 'lb') +
      `<line x1="70" y1="250" x2="470" y2="250" stroke="var(--ink-2)" stroke-width="1.6"/><line x1="70" y1="250" x2="70" y2="30" stroke="var(--ink-2)" stroke-width="1.6"/>` +
      [0, 5, 10, 15].map(g => `<line x1="66" y1="${Y(g)}" x2="470" y2="${Y(g)}" stroke="var(--ink-2)" stroke-width=".5" opacity=".3"/>` + D.t(60, Y(g) + 4, String(g), 'bs', 'end')).join('') +
      [0, 500, 1000, 1500, 2000].map(n => D.t(X(n), 268, String(n), 'bs')).join('') + D.t(270, 286, 'rated speed n (rpm)', 'bs') +
      D.hs('t1', `<polyline points="${tier(17.0, 45, -0.2, 9.8)}" fill="none" stroke="${C1}" stroke-width="3"/>`) +
      D.hs('t2', `<polyline points="${tier(14.4, 44, -0.23, 7.7)}" fill="none" stroke="${C2}" stroke-width="3"/>`) +
      D.hs('t3', `<polyline points="${tier(3.4, 9, -0.2, 2.0)}" fill="none" stroke="${C3}" stroke-width="3"/>`) +
      D.t(466, Y(9.8) - 6, 'Tier I', 'bs', 'end') + D.t(466, Y(7.7) - 6, 'Tier II', 'bs', 'end') + D.t(466, Y(2.0) - 6, 'Tier III', 'bs', 'end') +
      D.t(78, Y(17) - 6, '17.0', 'bs', 'start') + D.t(78, Y(14.4) - 6, '14.4', 'bs', 'start') + D.t(78, Y(3.4) - 6, '3.4', 'bs', 'start') +
      D.t(670, 18, 'Fuel sulphur limit (% m/m)', 'lb') +
      `<line x1="560" y1="250" x2="780" y2="250" stroke="var(--ink-2)" stroke-width="1.6"/>` +
      D.hs('su', bar(570, 3.5, '#64748b', 'Global', '2012 – 2019') + bar(645, 0.5, AMB, 'Global', 'from 2020') + bar(720, 0.1, WAT, 'ECA', 'from 2015'));
    return ETO.fig({ id: 'elc', title: 'MARPOL Annex VI limits – NOx Tiers (reg. 13) and fuel sulphur (reg. 14)', w: 800, h: 296, minw: 620, svg: s,
      keys: {
        t1: ['Tier I (reg. 13.3)', 'Engines on ships constructed 1 January 2000 – 31 December 2010: 17.0 g/kWh below 130 rpm; 45 · n^(−0.2) from 130 to below 2,000 rpm; 9.8 g/kWh at 2,000 rpm or more.'],
        t2: ['Tier II (reg. 13.4)', 'Ships constructed on or after 1 January 2011: 14.4 g/kWh below 130 rpm; 44 · n^(−0.23) from 130 to below 2,000 rpm; 7.7 g/kWh at 2,000 rpm or more. Also the limit for Tier III engines when outside a NOx ECA (reg. 13.5.1.3).'],
        t3: ['Tier III (reg. 13.5)', 'Inside a NOx emission control area only: 3.4 g/kWh below 130 rpm; 9 · n^(−0.2) from 130 to below 2,000 rpm; 2.0 g/kWh at 2,000 rpm or more. Curves in this chart are drawn from these formulas (derived).'],
        su: ['Fuel sulphur (reg. 14)', 'Global cap 3.50 % m/m from 1 January 2012 and 0.50 % m/m from 1 January 2020 (reg. 14.1); inside a SOx ECA 0.10 % m/m from 1 January 2015 (reg. 14.4). An approved scrubber may be used as an equivalent (reg. 4).'] } }); };

  // ---------- Figure 2: SCR system layout ----------
  const F2 = () => { const D = ETO.D;
    const s = D.box(20, 40, 110, 60, 'Engine', 'load signal', 'en') +
      ln('130,70 360,70', EXH, 5) + ln('400,70 420,70', EXH, 5) + ln('580,70 720,70', EXH, 5) + ar('720,70 720,24', EXH, '', 5) + D.t(728, 30, 'to funnel', 'bs', 'start') +
      D.hs('ts', sen(200, 96, 'T')) + D.hs('n1', sen(250, 96, 'NOx')) + D.hs('n2', sen(640, 96, 'NOx')) + D.t(186, 100, 'temp', 'bs', 'end') + D.t(264, 100, 'NOx in', 'bs', 'start') + D.t(654, 100, 'NOx out', 'bs', 'start') +
      D.hs('nz', `<path d="M297 56L313 56L305 70Z" fill="${WAT}" stroke="var(--ink-2)" stroke-width="1.2"/>`) +
      D.hs('mx', `<rect x="360" y="56" width="40" height="28" rx="3" fill="var(--card)" stroke="var(--ink-2)" stroke-width="1.4"/><path d="M366 78L374 62L382 78L390 62L396 78" fill="none" stroke="var(--ink-2)" stroke-width="1.4"/>`) + D.t(380, 48, 'mixer', 'bs') +
      D.box(420, 40, 160, 60, 'SCR reactor', 'catalyst blocks', 'rx') +
      ln('410,70 410,20 490,20', EXH, 3) + ln('530,20 590,20 590,70', EXH, 3) + D.dot(410, 70) + D.dot(590, 70) +
      D.hs('bp', `<path d="M490 11L510 29L510 11L490 29Z" fill="var(--card)" stroke="var(--ink-2)" stroke-width="1.4"/><path d="M510 11L530 29L530 11L510 29Z" fill="var(--card)" stroke="var(--ink-2)" stroke-width="1.4"/>`) + D.t(612, 16, 'bypass (if fitted)', 'bs', 'start') +
      D.box(40, 210, 150, 46, 'SCR control', 'dosing rate', 'cu') +
      D.box(250, 210, 110, 46, 'Dosing pump', '', 'dp') + D.box(400, 210, 110, 46, 'Urea tank', 'reductant', 'ut') +
      ar('400,233 362,233', WAT) + ar('305,210 305,72', WAT) + ar('190,233 248,233', 'var(--ink-2)', 1) +
      ln('200,107 200,170', 'var(--ink-2)', 2.2, 1) + ln('250,107 250,170 115,170', 'var(--ink-2)', 2.2, 1) + D.dot(200, 170) + ar('115,170 115,208', 'var(--ink-2)', 1, 2.2) +
      ar('75,100 75,208', 'var(--ink-2)', 1, 2.2) +
      ln('640,107 640,290 100,290', 'var(--ink-2)', 2.2, 1) + ar('100,290 100,258', 'var(--ink-2)', 1, 2.2) +
      `<line x1="680" y1="216" x2="710" y2="216" stroke="${EXH}" stroke-width="5"/>` + D.t(718, 220, 'exhaust', 'bs', 'start') +
      `<line x1="680" y1="238" x2="710" y2="238" stroke="${WAT}" stroke-width="2.4"/>` + D.t(718, 242, 'reductant', 'bs', 'start') +
      `<line x1="680" y1="260" x2="710" y2="260" stroke="var(--ink-2)" stroke-width="2.2" stroke-dasharray="6 4"/>` + D.t(718, 264, 'signal', 'bs', 'start');
    return ETO.fig({ id: 'esl', title: 'SCR system – reductant injection, mixer, reactor and control (typical)', w: 800, h: 304, minw: 640, svg: s,
      keys: {
        en: ['Engine', 'Engine load (or a NOx map) gives the control system the base dosing demand – a feed-forward signal.'],
        ts: ['Exhaust temperature', 'The Technical File states the allowable exhaust gas temperature (maximum and minimum) at the SCR inlet (IMO 2025 SCR Guidelines 3.2.5) – dosing only within that window.'],
        n1: ['NOx sensor before injection', 'Optional, depending on the control strategy (feed-forward or feedback) chosen by the maker.'],
        n2: ['NOx sensor after reactor', 'A NOx measurement device in a feedback or feed-forward control system is accepted as a way to monitor catalyst condition (IMO 2025 SCR Guidelines 3.2.8.1).'],
        nz: ['Injection nozzle', 'Part of the reductant injection system: pumps, nozzles spraying reductant into the exhaust gas stream, and the spray control devices (IMO 2025 SCR Guidelines 2.3.4).'],
        mx: ['Mixer', 'Reductant mixing arrangements and the distance from injection point to SCR chamber are part of the certified design (IMO 2025 SCR Guidelines 3.2).'],
        rx: ['SCR reactor', 'The SCR chamber – an integrated unit containing the catalyst blocks, into which exhaust gas and reductant flow (2.3.3).'],
        bp: ['Bypass', 'Where a bypass is stipulated, its control specifications and the bypass valve are part of the certified documentation (3.2.3.7).'],
        cu: ['SCR control', 'Its strategy, instrumentation and the crew instructions for allowable adjustments – including how unauthorised changes to parameters, PLC data and CPUs are prevented – are in the Technical File (3.2.9).'],
        dp: ['Dosing pump', 'Supplies reductant to the nozzles; supply volume and critical dimensions are documented (3.2.2).'],
        ut: ['Reductant tank', 'Urea solution, ammonia solution or ammonia gas can be used (3.3). Reductant consumption, composition and quality are recorded – delivery notes may be used (3.2.10).'] } }); };

  // ---------- Figure 3: SCR dosing control loop (stepper) ----------
  const B = [
    ['t', 20, 40, 180, 'Inlet temp in range?', 'permit'],
    ['b', 240, 40, 200, 'Base dose', 'from load / NOx in'],
    ['d', 480, 40, 160, 'Dosing pump', 'and nozzle'],
    ['r', 680, 40, 110, 'SCR reactor', ''],
    ['n', 600, 170, 190, 'NOx out sensor', 'measured'],
    ['f', 300, 170, 180, 'Feedback trim', 'correct the dose'],
    ['s', 20, 170, 220, 'Slip limit', 'no excess reductant']];
  const F3 = () => { const D = ETO.D;
    const s = B.map(([k, x, y, w, t, sub]) => `<rect class="blk neu" data-p="${k}" x="${x}" y="${y}" width="${w}" height="52" rx="9"/>` + D.t(x + w / 2, y + 22, t, 'bl') + (sub ? D.t(x + w / 2, y + 40, sub, 'bs') : '')).join('') +
      ar('200,66 238,66') + ar('440,66 478,66') + ar('640,66 678,66') + ar('735,92 735,168') +
      ar('600,210 482,210') + ar('480,184 560,184 560,94') + ar('230,170 230,130 340,130 340,94') +
      `<g data-v="s1">${st(250, 'Exhaust temperature within the certified window', 'outside it: no dosing', GRN)}</g>` +
      `<g data-v="s2">${st(250, 'Base dose from engine load / NOx (feed-forward)', 'IMO 2025 SCR Guidelines 3.2.9.1', GRN)}</g>` +
      `<g data-v="s3">${st(250, 'Reductant injected, NOx reduced in the catalyst', '', GRN)}</g>` +
      `<g data-v="s4">${st(250, 'NOx after the reactor measured', 'also shows catalyst condition (3.2.8.1)', GRN)}</g>` +
      `<g data-v="s5">${st(250, 'Feedback trims the dose', 'feedback control, if that is the certified strategy', GRN)}</g>` +
      `<g data-v="s6">${st(250, 'Dose limited to prevent reductant slip', 'IMO 2025 SCR Guidelines 3.3', AMB)}</g>`;
    return ETO.fig({ id: 'esd', title: 'SCR dosing control – from temperature permit to feedback (general principle)', w: 800, h: 304, minw: 600, svg: s,
      steps: [
        { t: 'Permit', d: 'The Technical File gives the allowable exhaust gas temperature range at the SCR inlet (IMO 2025 SCR Guidelines 3.2.5). The control system doses only inside it. Outside that window the control system does not dose.', live: ['t'], show: ['s1'] },
        { t: 'Base dose', d: 'A feed-forward strategy sets the reductant flow from engine load or a NOx map. The Technical File must say whether the strategy is feed-forward or feedback (3.2.9.1) and relate engine load to reductant consumption (3.2.10).', live: ['t', 'b'], show: ['s2'] },
        { t: 'Injection', d: 'The pump sends reductant to the nozzle; it mixes with the exhaust and reacts on the catalyst blocks in the SCR chamber, turning NOx into nitrogen and water.', live: ['t', 'b', 'd', 'r'], show: ['s3'] },
        { t: 'Measure', d: 'A NOx sensor after the reactor measures what is left. Where it is part of the control system it is accepted as a means of monitoring catalyst condition (3.2.8.1).', live: ['t', 'b', 'd', 'r', 'n'], show: ['s4'] },
        { t: 'Feedback', d: 'In a feedback strategy the measured NOx corrects the dose. Crew may adjust only the parameters the Technical File allows (3.2.9.3).', live: ['t', 'b', 'd', 'r', 'n', 'f'], show: ['s5'] },
        { t: 'Slip limit', d: 'Too much reductant passes through unreacted – reductant (ammonia) slip. Measures to prevent excessive supply are required (3.3); the maker may specify a maximum slip and use slip monitoring or a slip catalyst (3.2.10).', live: ['t', 'b', 'd', 'r', 'n', 'f', 's'], show: ['s6'] }],
      keys: {} }); };

  // ---------- Figure 4: scrubber layout ----------
  const F4 = () => { const D = ETO.D;
    const s = D.box(20, 196, 110, 56, 'Engine', 'or boiler', 'en') +
      ln('130,224 380,224', EXH, 5) + D.t(250, 214, 'exhaust', 'bs') +
      D.hs('tw', `<rect x="380" y="70" width="100" height="190" rx="10" fill="color-mix(in srgb,${WAT} 8%,var(--card))" stroke="var(--ink-2)" stroke-width="1.8"/>` +
        [400, 420, 440, 460].map(x => `<line x1="${x}" y1="122" x2="${x - 6}" y2="150" stroke="${WAT}" stroke-width="1.6" stroke-dasharray="3 3"/>`).join('')) +
      D.t(430, 178, 'EGC unit', 'lb') + D.t(430, 196, '(scrubber)', 'bs') +
      ar('430,70 430,22 600,22', EXH, '', 5) + D.t(608, 26, 'to funnel', 'bs', 'start') +
      D.hs('an', sen(520, 48, 'SO₂')) + D.t(540, 62, 'SO₂ / CO₂ analyser', 'bs', 'start') +
      D.box(600, 90, 120, 46, 'Seawater pump', '', 'sp') + D.box(760, 90, 84, 46, 'Sea inlet', '', 'si') +
      ar('760,113 722,113', WAT) + ar('600,113 482,113', WAT) + ln('480,113 470,113 470,122 400,122', WAT, 1.8) +
      ln('430,260 430,300 500,300', WAT) + D.box(500, 278, 120, 44, 'Treatment', 'if fitted', 'tr') +
      ar('620,300 740,300', WAT) + D.box(742, 278, 102, 44, 'Overboard', 'discharge', 'ob') +
      D.hs('dm', sen(680, 326, 'pH')) + D.t(680, 352, 'pH · PAH · turbidity · temp', 'bs') +
      D.hs('im', `<line x1="740" y1="113" x2="740" y2="140" stroke="var(--ink-2)" stroke-width="1.6"/><circle cx="740" cy="151" r="11" fill="#facc15" stroke="var(--ink-2)" stroke-width="1.4"/><text x="740" y="155" text-anchor="middle" style="font-size:9px;font-weight:700;fill:#1f2937">in</text>`) + D.t(740, 178, 'inlet water', 'bs') +
      `<line x1="20" y1="300" x2="48" y2="300" stroke="${EXH}" stroke-width="5"/>` + D.t(56, 304, 'exhaust', 'bs', 'start') +
      `<line x1="20" y1="322" x2="48" y2="322" stroke="${WAT}" stroke-width="2.4"/>` + D.t(56, 326, 'water', 'bs', 'start');
    return ETO.fig({ id: 'esc', title: 'Exhaust gas cleaning system (scrubber) – open-loop example with monitoring points', w: 860, h: 362, minw: 660, svg: s,
      keys: {
        en: ['Engine or boiler', 'Each fuel oil combustion unit connected to the EGCS. Sulphur limit compliance is shown by the SO₂/CO₂ Emission Ratio, not by measuring fuel sulphur.'],
        tw: ['EGC unit', 'Washwater sprayed into the exhaust removes SO₂. In closed-loop mode the washwater passes several times through the unit, its pH is adjusted (e.g. with NaOH) and a small bleed-off is removed; a hybrid can run open or closed loop (MEPC.340(77) definitions).'],
        an: ['SO₂ / CO₂ analyser', 'Sample taken downstream of the EGC unit (6.4); in-situ or extractive (6.5). Extractive lines kept hot enough to avoid condensation (6.6); span gases above 80 % of the range used (6.11). Emission Ratio limits: 21.7 for 0.50 % S, 4.3 for 0.10 % S equivalence (Table 1).'],
        sp: ['Seawater pump', 'Electric-motor driven; how washwater flow is controlled (fixed, staged pumps or VFD) depends on the system. Pump flow is one of the parameters a maker’s troubleshooting procedure can use (MEPC.1/Circ.883/Rev.1).'],
        si: ['Sea inlet', 'Inlet water is measured too – PAH and turbidity limits are differences above the inlet water value (10.1.3, 10.1.4).'],
        tr: ['Treatment', 'Removes particulates, heavy metals and ash so the discharge water meets the turbidity criterion; material removed is EGCS residue (10.1.4.1, definitions).'],
        ob: ['Overboard discharge', 'pH no lower than 6.5 at the overboard discharge (2 pH units difference allowed in manoeuvring and transit), or a limit that ensures pH 6.5 at 4 m from the discharge (10.1.2).'],
        dm: ['Discharge water monitoring', 'pH, PAH, turbidity and temperature – recorded continuously in ports, harbours and estuaries, and whenever the EGCS runs elsewhere except short maintenance (10.2.1).'],
        im: ['Inlet water monitoring', 'Reference values for the PAH and turbidity difference limits.'] } }); };

  // ---------- EGR figures (Everllence Emission Project Guide 2026) ----------
  const AIRC = '#0891b2';
  const vv = (x, y, vert) => vert
    ? `<path d="M${x - 8} ${y - 10}L${x + 8} ${y - 10}L${x - 8} ${y + 10}L${x + 8} ${y + 10}Z" fill="var(--card)" stroke="var(--ink-2)" stroke-width="1.5"/>`
    : `<path d="M${x - 10} ${y - 8}L${x + 10} ${y + 8}L${x + 10} ${y - 8}L${x - 10} ${y + 8}Z" fill="var(--card)" stroke="var(--ink-2)" stroke-width="1.5"/>`;
  // Figure 5: EGR layout, bypass matching
  const F5 = () => { const D = ETO.D;
    const s =
      // exhaust side
      D.box(60, 60, 120, 44, 'TC turbine', '', 'tu') + D.box(330, 60, 200, 44, 'Exhaust receiver', '', 'er') +
      ln('330,82 196,82', EXH, 5) + ar('196,82 182,82', EXH, '', 2.4) + D.dot(250, 82) +
      ln('60,82 24,82 24,38', EXH, 5) + ar('24,38 24,22', EXH, '', 2.4) + D.t(32, 26, 'to funnel', 'bs', 'start') +
      ln('250,82 250,44 24,44', EXH, 3) + D.dot(24, 44) + D.hs('egb', vv(140, 44)) + D.t(140, 30, 'EGB', 'bs') +
      // shaft and air side
      `<line x1="120" y1="104" x2="120" y2="250" stroke="var(--ink-2)" stroke-width="2"/>` + D.t(128, 180, 'shaft', 'bs', 'start') +
      D.box(60, 250, 120, 44, 'TC compressor', '', 'co') + ar('20,272 58,272', AIRC) + D.t(40, 310, 'air in', 'bs') +
      D.box(200, 250, 100, 44, 'Air cooler', '', 'cl') + ar('180,272 198,272', AIRC) +
      ar('300,272 328,272', AIRC) + D.hs('mx', `<circle cx="315" cy="272" r="5" fill="${EXH}" stroke="var(--ink-2)"/>`) + D.t(306, 330, 'mixing', 'bs', 'end') +
      D.box(330, 250, 200, 44, 'Scavenge air receiver', '', 'sr') +
      ar('430,250 430,212', AIRC) + D.box(360, 150, 140, 60, 'Engine', 'cylinders', 'en') + ar('430,150 430,106', EXH, '', 3) +
      // cylinder bypass
      ar('515,250 515,106', AIRC, '', 2) + D.hs('cbv', vv(515, 178, true)) + D.t(528, 182, 'CBV', 'bs', 'start') +
      // EGR string
      ln('530,82 590,82', EXH, 3) + D.hs('ps', `<path d="M556 66L574 66L565 80Z" fill="${WAT}" stroke="var(--ink-2)" stroke-width="1.2"/>`) + D.t(565, 58, 'pre-spray', 'bs') +
      D.box(590, 58, 150, 52, 'EGR unit', 'cooler · mist catcher', 'eu') +
      ln('665,110 665,150', EXH, 3) + D.hs('sov', vv(665, 128, true)) + D.t(678, 132, 'SOV', 'bs', 'start') +
      D.box(605, 150, 120, 48, 'EGR blower', '', 'bl') +
      ln('665,198 665,350 315,350', EXH, 3) + D.hs('btv', vv(665, 222, true)) + D.t(678, 226, 'BTV', 'bs', 'start') + ar('315,350 315,279', EXH, '', 3) +
      D.box(760, 150, 90, 48, 'VFD', 'blower drive', 'vf') + ln('760,174 725,174', 'var(--ink-2)', 1.8) + D.dot(727, 174) +
      D.hs('o2', sen(470, 320, 'O₂')) + D.t(488, 324, 'O₂ to ME-ECS', 'bs', 'start') +
      // legend
      `<line x1="745" y1="262" x2="773" y2="262" stroke="${EXH}" stroke-width="5"/>` + D.t(780, 266, 'exhaust', 'bs', 'start') +
      `<line x1="745" y1="284" x2="773" y2="284" stroke="${EXH}" stroke-width="3"/>` + D.t(780, 288, 'recirculated', 'bs', 'start') +
      `<line x1="745" y1="306" x2="773" y2="306" stroke="${AIRC}" stroke-width="2.4"/>` + D.t(780, 310, 'air', 'bs', 'start') +
      `<line x1="745" y1="328" x2="773" y2="328" stroke="var(--ink-2)" stroke-width="1.8"/>` + D.t(780, 332, 'power', 'bs', 'start');
    return ETO.fig({ id: 'egl', title: 'EGR system with bypass matching – main string and EGR string (simplified)', w: 860, h: 376, minw: 680, svg: s,
      keys: {
        tu: ['Turbocharger turbine', 'Driven by the exhaust gas. In Tier II mode the exhaust gas bypass (EGB) balances the turbocharger (Everllence).'],
        co: ['Turbocharger compressor', 'The main string can lead all the scavenge air through the compressor and the scavenge air cooler (Everllence).'],
        cl: ['Scavenge air cooler', 'EGR engines run the EGR cooler and scavenge air cooler as cold as possible but not below 10 °C – a 10 °C set point on the central cooler 3-way valve (Everllence).'],
        mx: ['Mixing chamber', 'The cleaned, cooled exhaust gas joins the scavenge air in the main string before the scavenge air receiver (Everllence).'],
        sr: ['Scavenge air receiver', 'Receives fresh air mixed with recirculated gas. Part of the oxygen is replaced by CO₂, which lowers the combustion peak temperature and the NOx formed (Everllence).'],
        en: ['Engine', 'NOx reduction is almost linear to the ratio of recirculated exhaust gas (Everllence).'],
        er: ['Exhaust receiver', 'Feeds the turbine and, in Tier III mode, the EGR string – up to 40 % of the exhaust gas with bypass matching (Everllence).'],
        egb: ['Exhaust gas bypass (EGB)', 'Tier II mode: fully open at high load, partly open at low load to balance the turbocharger. Tier III mode: closed (Everllence).'],
        cbv: ['Cylinder bypass valve (CBV)', 'Closed in Tier II mode; active in Tier III mode to raise the scavenge air pressure (Everllence).'],
        ps: ['Pre-spray', 'Water sprayed into the gas pipe upstream of the EGR unit prepares the gas for cooling and cleaning (Everllence).'],
        eu: ['EGR unit', 'Holds the EGR cooler (with a cooler spray that improves cooling and keeps it clean) and the water mist catcher. Built in stainless steels and cooled by fresh water from the central cooling system – seawater would corrode it (Everllence).'],
        sov: ['EGR shut-off valve (SOV)', 'Closed in Tier II mode; opened with the blower throttle valve to activate the EGR string (Everllence).'],
        bl: ['EGR blower', 'Forces the gas back to the scavenge air side. The EGR ratio is set by changing the blower flow. Up to two blowers, each with its own frequency converter (Everllence).'],
        btv: ['Blower throttle valve (BTV)', 'Opened together with the SOV in Tier III mode (Everllence).'],
        vf: ['Frequency converter', 'Supplies the blower, with a local operating panel; it monitors and controls the blower to the flow the EGR control asks for. Special power-cable requirements between converter and blower for EMC; the interface to the ERCS is hardwired (Everllence).'],
        o2: ['O₂ measurement', 'The EGR controller in ME-ECS controls the O₂ in the scavenge air receiver by the blower speed. O₂ is also an Onboard Survey parameter for Tier III compliance (Everllence).'] } }); };

  // Figure 6: Tier II / Tier III valve states (stepper)
  const R6 = [['sov', 'EGR shut-off valve (SOV)'], ['btv', 'Blower throttle valve (BTV)'], ['bl', 'EGR blower'], ['cbv', 'Cylinder bypass valve (CBV)'], ['egb', 'Exhaust gas bypass (EGB)'], ['o2', 'O₂ control by blower speed']];
  const V6 = {
    s1: ['closed', 'closed', 'not used', 'closed', 'open – partly open at low load', 'not active'],
    s2: ['open', 'open', 'running', 'active', 'closed', 'active'],
    s3: ['open', 'open', 'speed from ME-ECS', 'active', 'closed', 'O₂ held at set point'] };
  const F6 = () => { const D = ETO.D;
    const s = D.t(205, 26, 'Valve / unit', 'lb') + D.t(400, 26, 'State', 'lb', 'start') +
      R6.map(([k, t], i) => `<rect class="blk neu" data-p="${k}" x="40" y="${40 + i * 44}" width="330" height="36" rx="8"/>` + D.t(205, 63 + i * 44, t, 'bl')).join('') +
      Object.entries(V6).map(([g, v]) => `<g data-v="${g}">` + v.map((t, i) => D.t(400, 63 + i * 44, t, 'bs', 'start')).join('') +
        (g === 's1' ? st(316, 'Tier II mode – main string only', 'outside a NOx ECA', GRN) : g === 's2' ? st(316, 'Tier III mode – EGR string activated', 'inside a NOx ECA', GRN) : st(316, 'Tier III running – EGR ratio set by blower flow', 'O₂ in the scavenge air is the control value', GRN)) + '</g>').join('');
    return ETO.fig({ id: 'egm', title: 'EGR bypass matching – valve states in Tier II and Tier III mode', w: 800, h: 376, minw: 600, svg: s,
      steps: [
        { t: 'Tier II', d: 'Only the main string is in operation. SOV, BTV and the cylinder bypass are closed. The exhaust gas bypass is fully open at high load and partly open at low load to balance the turbocharger (Everllence).', live: ['egb'], show: ['s1'] },
        { t: 'Tier III', d: 'The EGR string is activated by opening the SOV and BTV. The blower forces exhaust gas through the pre-spray and EGR unit to the mixing point. The cylinder bypass is active to raise the scavenge air pressure; the exhaust gas bypass is closed (Everllence).', live: ['sov', 'btv', 'bl', 'cbv', 'o2'], show: ['s2'] },
        { t: 'Control', d: 'The EGR ratio is controlled by changing the blower flow: the EGR controller in ME-ECS adjusts the blower speed to hold the O₂ set point in the scavenge air receiver (Everllence).', live: ['sov', 'btv', 'bl', 'cbv', 'o2'], show: ['s3'] }],
      keys: {} }); };

  // Figure 7: water handling system WHS 3
  const F7 = () => { const D = ETO.D;
    const s = D.box(240, 40, 130, 50, 'Pre-spray', 'in gas pipe', 'wp') + D.box(420, 40, 170, 56, 'EGR unit', 'cooler spray', 'wu') +
      `<rect x="200" y="140" width="580" height="110" rx="12" fill="none" stroke="var(--ink-2)" stroke-width="1.4" stroke-dasharray="5 5"/>` + D.t(210, 158, 'RTU (on engine)', 'bs', 'start') +
      D.box(40, 175, 120, 48, 'NaOH tank', '', 'nt') + D.box(215, 175, 120, 48, 'NaOH pump', '', 'np') + D.box(365, 175, 110, 48, 'Filter', '', 'fi') +
      D.box(505, 175, 120, 48, 'Circ. pump', '', 'cp') + D.box(655, 175, 110, 48, 'Receiving', 'tank', 'rt') +
      // drain from EGR unit to receiving tank
      ln('580,96 580,120 710,120', WAT) + ar('710,120 710,173', WAT) +
      // circulation
      ar('655,199 627,199', WAT) + ar('505,199 477,199', WAT) + D.dot(490, 199) +
      ln('420,175 420,118', WAT) + D.dot(420, 118) + ln('420,118 470,118', WAT) + ar('470,118 470,98', WAT) + ln('420,118 305,118', WAT) + ar('305,118 305,92', WAT) +
      // NaOH dosing
      ar('160,199 213,199', AMB) + ln('275,223 275,236 490,236', AMB) + ar('490,236 490,203', AMB) +
      D.hs('ph', sen(641, 225, 'pH')) +
      // bleed-off chain
      ar('740,223 740,298', WAT) + D.box(640, 300, 160, 44, 'EGR drain tank', 'bleed-off', 'dt') +
      ar('640,322 592,322', WAT) + D.box(420, 300, 170, 44, 'Water treatment', 'oil content monitor', 'wt') +
      ar('420,322 372,322', WAT) + D.box(200, 300, 170, 44, 'Overboard', '≤ 15 ppm oil', 'ob') +
      D.hs('oc', sen(396, 348, 'ppm')) + ar('505,344 505,378', 'var(--ink-2)', '', 2) + D.box(420, 380, 170, 40, 'Residues ashore', '', 'rs') +
      `<line x1="20" y1="392" x2="48" y2="392" stroke="${WAT}" stroke-width="2.4"/>` + D.t(56, 396, 'EGR water', 'bs', 'start') +
      `<line x1="20" y1="414" x2="48" y2="414" stroke="${AMB}" stroke-width="2.4"/>` + D.t(56, 418, 'NaOH', 'bs', 'start');
    return ETO.fig({ id: 'egw', title: 'EGR water handling (WHS 3, compliant fuel) – circulation, NaOH dosing and bleed-off (simplified)', w: 860, h: 432, minw: 680, svg: s,
      keys: {
        wp: ['Pre-spray', 'First stage of the combined cooling and cleaning of the recirculated gas, using recirculated water (Everllence).'],
        wu: ['EGR unit', 'The cooler spray cools and cleans the gas; the water drains from the unit to the receiving tank (Everllence).'],
        rt: ['Receiving tank', 'Collects the water from the EGR unit. The RTU – small tank, circulation pump, filter and NaOH pump – sits on the engine below the EGR unit. Fresh water is also supplied directly to the process (Everllence).'],
        cp: ['Circulation pump', 'Returns the water to the pre-spray and the EGR unit at the right pressure (Everllence).'],
        fi: ['Filter', 'Part of the RTU, in the circulating flow (Everllence).'],
        np: ['NaOH pump', 'Doses sodium hydroxide into the circulating water to neutralise the sulphuric acid and keep the pH acceptable (Everllence).'],
        nt: ['NaOH tank', 'NaOH is corrosive and harmful and tends to crystallise at low temperature – the tank installation is designed for this (Everllence). MEPC.307(73) accepts NaOH as a neutralisation agent documented with a Material Safety Data Sheet (5.1).'],
        ph: ['pH measurement', 'The WHS keeps the water pH and pressure right. pH sensor probes are on the recommended spare parts list (Everllence).'],
        dt: ['EGR drain tank', 'The surplus water from combustion leaves as bleed-off water. If local rules forbid discharge, it is kept in the drain tank or a storage tank, or delivered in port (Everllence).'],
        wt: ['Water treatment (WTS)', 'Required before discharge, with continuous monitoring and recording of oil content. A combined WTS and oily bilge water system may be used, but the two streams must not mix (Everllence).'],
        oc: ['Oil content monitor', 'Type-approved oil content meter with a 15 ppm alarm; oil content and the alarm are continuously monitored and recorded (MEPC.307(73) 3.2.1).'],
        ob: ['Overboard discharge', 'With compliant fuel: only en route, outside polar waters, ports, harbours and estuaries, and with oil content not over 15 ppm (MEPC.307(73) 3.2.1).'],
        rs: ['Residues', 'Delivered ashore to reception facilities – never discharged to sea or incinerated – and recorded in the EGR record book (MEPC.307(73) 4.1–4.2).'] } }); };

  // Figure 8: O2 control loop
  const F8 = () => { const D = ETO.D;
    const s = D.box(40, 50, 190, 54, 'O₂ in scavenge air', 'measured', 'o2') + D.box(310, 50, 200, 54, 'EGR controller', 'in ME-ECS · set point', 'ec') +
      D.box(590, 50, 180, 54, 'Frequency converter', 'speed order', 'fc') + D.box(590, 180, 180, 54, 'EGR blower', 'gas flow', 'bw') +
      D.box(310, 180, 200, 54, 'Recirculated gas', 'replaces part of the O₂', 'rg') + D.box(40, 180, 190, 54, 'Scavenge air receiver', 'air + gas mixed', 'sa') +
      ar('230,77 308,77', 'var(--ink-2)', 1) + ar('510,77 588,77', 'var(--ink-2)', 1) + ar('680,104 680,178', 'var(--ink-2)', '', 1.8) +
      ar('590,207 512,207', EXH, '', 3) + ar('310,207 232,207', EXH, '', 3) + ar('135,180 135,106', 'var(--ink-2)', 1) +
      `<line x1="40" y1="272" x2="68" y2="272" stroke="var(--ink-2)" stroke-width="2.2" stroke-dasharray="6 4"/>` + D.t(76, 276, 'signal', 'bs', 'start') +
      `<line x1="170" y1="272" x2="198" y2="272" stroke="var(--ink-2)" stroke-width="1.8"/>` + D.t(206, 276, 'power', 'bs', 'start') +
      `<line x1="290" y1="272" x2="318" y2="272" stroke="${EXH}" stroke-width="3"/>` + D.t(326, 276, 'recirculated gas', 'bs', 'start');
    return ETO.fig({ id: 'ego', title: 'EGR control loop – O₂ set point held by blower speed (principle)', w: 800, h: 296, minw: 600, svg: s,
      keys: {
        o2: ['O₂ measurement', 'NOx reduction follows the O₂ content of the mixed intake air and cleaned gas, so O₂ is used both to control the EGR ratio and as an Onboard Survey parameter (Everllence).'],
        ec: ['EGR controller', 'Part of ME-ECS, which also controls the EGR valves, the blowers and part of the water handling system (RTU, supply unit, interface to the WTS) (Everllence).'],
        fc: ['Frequency converter', 'One per blower, with a local operating panel (Everllence).'],
        bw: ['EGR blower', 'More flow means more recirculated gas and less O₂. Blower power depends on engine load and EGR rate (Everllence).'],
        rg: ['Recirculated gas', 'Cooled and cleaned in the EGR unit before mixing (Everllence).'],
        sa: ['Scavenge air receiver', 'Where the O₂ is measured (Everllence).'] } }); };

  const S = [
    ['rules', '📏', 'Rules & limits', () =>
      `<p>MARPOL Annex VI limits the NOx a diesel engine may emit and the sulphur in the fuel it burns. To the ETO it shows up as SCR systems, scrubbers, analysers, data recorders and the records surveyors ask for. Part of the <b>Diesel Engines</b> group – see ${A('dieselbasics.html', 'Diesel Engine Basics')}.</p>` +
      F1() +
      TB(['NOx Tier', 'Applies to', 'Limit (n = rated rpm)'], [
        ['Tier I (13.3)', 'Ships constructed 2000 – 2010', '17.0 · 45·n^(−0.2) · 9.8 g/kWh'],
        ['Tier II (13.4)', 'Ships constructed from 1 Jan 2011', '14.4 · 44·n^(−0.23) · 7.7 g/kWh'],
        ['Tier III (13.5)', 'Inside a NOx ECA (constructed from the ECA’s date)', '3.4 · 9·n^(−0.2) · 2.0 g/kWh']]) +
      '<p class="muted">Limits for n &lt; 130 · 130 ≤ n &lt; 2,000 · n ≥ 2,000 rpm. MARPOL Annex VI as revised by MEPC.176(58).</p>' +
      L([
        'Tier III engines run to Tier II outside a NOx ECA (reg. 13.5.1.3) – so an SCR is switched on and off with ECA entry and exit.',
        'NOx ECAs: the North American and United States Caribbean areas (Tier III for ships constructed on or after 1 January 2016 – reg. 13.5.1). Later ECAs carry later dates – check the current IMO list.',
        'SOx ECAs: Baltic Sea, North Sea, North American, United States Caribbean, and the Mediterranean Sea from 1 May 2025. The Canadian Arctic and Norwegian Sea were designated in 2024 (IMO).',
        'Fuel changeover before an ECA: a written procedure, and the low-sulphur volume, date, time and position recorded when the changeover is completed (reg. 14.6).',
        'The NOx Technical Code 2008 is mandatory under reg. 13; SCR systems are NOx-reducing devices for Tier III compliance (IMO 2025 SCR Guidelines).',
        'Scrubbers are allowed as an equivalent to low-sulphur fuel under reg. 4, approved under the 2021 EGCS Guidelines (MEPC.340(77)).']) + NOTE
    ],
    ['scr', '🧪', 'SCR system', () =>
      F2() + F3() +
      L([
        'The engine and its SCR are certified as one “engine system fitted with SCR”: engine, SCR chamber, reductant injection system and the control device (IMO 2025 SCR Guidelines 2.3.1).',
        'Technical File contents that matter to the ETO: allowable inlet temperature range, control strategy (feed-forward or feedback), instrumentation and sensors in the control, and crew instructions for allowed adjustments and protection against unauthorised changes to PLC data and CPUs (3.2.5, 3.2.9).',
        'Catalyst condition is monitored – a NOx measurement device in the control loop is acceptable for this if it has been proven by comparison with NOx Technical Code measurements (3.2.8.1).',
        'Reductant consumption, composition and quality are recorded; delivery notes may be used, and at surveys they show the system was run with reductant (3.2.10).',
        'Reductant slip – urea solution, ammonia solution or ammonia gas passing through unreacted – must be prevented by design (3.3).',
        'Tier III mode is needed inside a NOx ECA only; the SCR is switched in and out with the ECA boundary and the changeover is recorded as the flag Administration requires.']) +
      H('ETO checks') + L([
        'Dosing pump motor and its pressure / flow feedback; nozzle air or heating supply where fitted.',
        'Temperature and NOx sensors: cabling, heaters on NOx probes, calibration status and plausible readings against engine load.',
        'Bypass and isolating valve position feedback – a valve showing “open” when closed makes the control system misbehave.',
        'Urea tank level and temperature transmitters; trace heating where the tank can get cold.']) + GP + NOTE
    ],
    ['egr', '♻️', 'EGR system', () =>
      '<p>Exhaust gas recirculation (EGR) is the other main way to meet Tier III. Part of the exhaust gas is cleaned, cooled and led back to the scavenge air receiver. Part of the oxygen in the scavenge air is replaced by CO₂, which raises its heat capacity, lowers the combustion peak temperature and cuts NOx formation – almost in proportion to the share of gas recirculated (Everllence Emission Project Guide). For the ETO an EGR engine adds a large blower on a frequency converter, valves, O₂ measurement, pumps, NaOH dosing and a water treatment system with oil-content monitoring.</p>' +
      F5() +
      H('Modes and matching') + L([
        '<b>Bypass matching</b>: a main string (turbocharger compressor and scavenge air cooler) and an EGR string that can take up to 40 % of the exhaust gas through the pre-spray and the EGR unit to a mixing chamber (Everllence).',
        '<b>Turbocharger cut-out matching</b>: a main string, a cut-out string and an EGR string; in Tier III mode one turbocharger is cut out and the EGR blowers supply the gas (Everllence).',
        '<b>EcoEGR</b>: runs with EGR all the time – Tier III rate inside a NOx ECA, Tier II rate outside – for a fuel saving of about 2.5 % in Tier II and 1.0 % in Tier III mode. A Tier II fall-back mode keeps Tier II compliance after a serious EGR failure (Everllence).',
        'The 2026 guide’s water handling system (WHS 3) is for compliant fuel: sulphur ≤ 0.1 % in Tier III mode and ≤ 0.5 % in Tier II mode (EcoEGR) (Everllence).']) +
      F6() +
      H('Electrical and control') + L([
        'ME-ECS handles the EGR control: the EGR valves, the EGR blowers and part of the water handling system – the receiving tank unit, the supply unit and the interface to the water treatment system (Everllence).',
        'Each EGR blower (up to two) has its own frequency converter with a local operating panel. The power cable between converter and blower has special requirements for EMC compliance; the interface between the blower control and the ERCS is hardwired (Everllence). See ' + A('vfd.html', 'Variable Frequency Drives') + '.',
        'The electrical load of an EGR system is mainly the blower and depends on engine load and EGR rate; EcoEGR uses more, and also in Tier II mode (Everllence).',
        'Cooling: fresh water from the central cooling system (stainless steels in the EGR unit cannot take seawater). EGR cooler and scavenge air cooler as cold as possible but not below 10 °C – a 10 °C set point on the central cooler 3-way valve. An optimised system can shut off the EGR cooler water in Tier II mode; the cooling pumps then need variable-flow control by VFD or two-speed operation (Everllence).',
        'If the emission control system fails, ME-ECS gives an alarm code and text and removes both Tier III compliance signals (Everllence).']) +
      F8() +
      H('Water handling and bleed-off') +
      F7() +
      L([
        'The recirculated water must keep cleaning, cooling and neutralising the gas: the WHS keeps its pressure and pH right and controls the bleed-off – the surplus water formed by combustion (Everllence).',
        'MEPC.307(73) – 2018 Guidelines for the discharge of EGR bleed-off water – apply to engines with an EGR bleed-off discharge arrangement whose EIAPP Certificate was first issued on or after 1 June 2019 (2.2).',
        'With compliant fuel, bleed-off may go overboard only en route, outside polar waters, ports, harbours and estuaries, through a type-approved oil content meter with a 15 ppm alarm, continuously monitored and recorded, and with not more than 15 ppm oil (3.2.1). Otherwise the EGCS Guidelines discharge rules apply (3.1).',
        'On board: the manual for the EGR bleed-off discharge system, oil content meter type-approval certificates and manuals, and the EGR record book – approved by the Administration and subject to survey (2.4, 6).',
        'Residues from the water treatment go ashore – never overboard or into the incinerator – and are logged in the EGR record book (4.1, 4.2).']) + NOTE
    ],
    ['egcs', '🌊', 'Scrubber / EGCS', () =>
      F4() +
      TB(['Item', 'MEPC.340(77) requirement'], [
        ['Emission Ratio SO₂ (ppm) / CO₂ (% v/v)', '≤ 21.7 for 0.50 % S, ≤ 4.3 for 0.10 % S (Table 1)'],
        ['pH at overboard discharge', '≥ 6.5 (or limit giving 6.5 at 4 m); 2 units difference in manoeuvring / transit'],
        ['PAH', '≤ 50 µg/L PAHphe above inlet (flow-normalised)'],
        ['Turbidity', '≤ 25 FNU / NTU above inlet, 15-minute rolling average'],
        ['Monitoring accuracy', 'pH 0.2 units · PAH 5 % · turbidity 2 FNU/NTU'],
        ['Data', 'Tamper-proof, read-only; UTC, GNSS position, inside / outside ECA; kept 18 months']]) +
      L([
        'Scheme A: the EGCS is certified and its operating parameters are monitored continuously, with periodic emission checks (and a daily spot check if there is no continuous gas monitoring). Scheme B: continuous monitoring of the Emission Ratio by an approved system (2.1.2, 4.4.8).',
        'SO₂ and CO₂ compared on the same water basis (dry or the same wetness); extractive systems checked for ingress leaks and the result recorded in the EGCS Record Book (6.8, 6.10).',
        'Discharge water monitoring runs continuously in ports, harbours and estuaries, and whenever the EGCS runs elsewhere, except short periods of maintenance and cleaning set out in the OMM (10.2.1).',
        'pH meter: resolution 0.1 pH units with temperature compensation (10.2.3).',
        'The recorder also logs the time the PAH and turbidity limits are exceeded by more than 100 % / 20 % for more than 15 minutes in any rolling 12 hours (7.2).']) +
      '<p class="muted">2021 EGCS Guidelines (MEPC.340(77)) apply to systems installed on ships with keels laid on or after 1 June 2022 and to certain later alterations; older systems stay under the earlier guidelines.</p>' + NOTE
    ],
    ['faults', '🔧', 'Faults & ETO checks', () =>
      TB(['Symptom', 'Look at first'], [
        ['SCR will not dose', 'Inlet temperature outside the window, dosing pump fault, no load / NOx signal, reductant level'],
        ['NOx out too high', 'Dosing rate, nozzle blocked, NOx sensor drift, catalyst condition (compare with history)'],
        ['Ammonia smell / slip alarm', 'Over-dosing, catalyst too cold, sensor reading low'],
        ['Emission Ratio alarm on scrubber', 'Washwater flow (pump, VFD, valves), analyser drift, sample line leak or condensation'],
        ['pH / PAH / turbidity alarm', 'Sensor fouling or calibration first, then washwater flow and treatment'],
        ['EGR alarm – Tier III compliance signals lost', 'The alarm code and text on the ME-ECS panel, then blower, valves and water handling'],
        ['EGR blower trip', 'Frequency converter fault log and local panel, the converter–blower power cable, hardwired interface signals'],
        ['O₂ not at set point', 'O₂ analyser calibration (2-point calibration gas is on the spare parts list), blower speed feedback, SOV / BTV position feedback'],
        ['EGR water pH alarm', 'pH probes and transmitter calibration (pH 4 / pH 7), NaOH pump and NaOH supply – NaOH crystallises when cold'],
        ['Receiving tank level alarm', 'RTU level sensor, circulation pump, drain from the EGR unit'],
        ['15 ppm alarm on bleed-off', 'Stop overboard discharge and keep the water in the drain or storage tank (MEPC.307(73)); then the oil content meter and water treatment']]) + GP +
      H('When the scrubber fails (MEPC.1/Circ.883/Rev.1)') + L([
        'Act on an alarm as soon as possible: follow the maker’s troubleshooting checklist and remedial actions in the approved EGCS Technical Manual.',
        'Record every malfunction in the EGCS Record Book: start date and time, duration, actions taken and follow-up.',
        'If the EGCS cannot be brought back into compliance within one hour, change over to compliant fuel. If there is not enough compliant fuel, tell the flag Administration and the port State with a proposed course of action.',
        'Short spikes from sudden changes in gas flow or sensor response are not necessarily non-compliance – the limits for these are in the Technical Manual.',
        'If only one monitoring instrument fails, the other parameters can show the scrubber is still working: record data at the time of failure, the fuel sulphur grades used, and the instrument fault until it is repaired.']) +
      H('Calibration') + L([
        'Scrubber analysers: span gases above 80 % of the measuring range; calibrate at the OMM frequency (6.3, 6.11).',
        'Discharge water monitors: calibrate to the maker’s specification so pH stays within 0.2 units, PAH within 5 % and turbidity within 2 FNU / NTU (10.2.2).',
        'SCR NOx sensors: calibrate or exchange as the Technical File and maker require – they may be the evidence for catalyst condition.']) +
      H('Related guides') + L([
        A('calibration.html', 'Calibration') + ' – instrument calibration basics.',
        A('vfd.html', 'Variable Frequency Drives') + ' – scrubber pump drives.',
        A('mesensors.html', 'Engine Sensors & Instrumentation') + ' – temperature and pressure sensors.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () => '<p>Public sources used to check the facts in this guide. Links open the publisher’s own page in a new tab; pages can move or change. MARPOL Annex VI, the flag Administration and the approved Technical File or Technical Manual always come first.</p><ol class="srcs">' +
      [['https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/MEPCDocuments/MEPC.176(58).pdf', 'IMO MEPC.176(58) – Revised MARPOL Annex VI (reg. 4 equivalents, reg. 13 NOx Tiers, reg. 14 sulphur and changeover)'],
        ['https://www.imo.org/en/mediacentre/pages/whatsnew-2254.aspx', 'IMO – New sulphur emission limits in the Mediterranean (SOx ECA from 1 May 2025, list of ECAs)'],
        ['https://www.imo.org/en/OurWork/Environment/Pages/Emission-Control-Areas-(ECAs)-designated-under-regulation-13-of-MARPOL-Annex-VI-(NOx-emission-control).aspx', 'IMO – Emission Control Areas designated under MARPOL Annex VI'],
        ['https://wwwcdn.imo.org/localresources/en/OurWork/Environment/Documents/MEPC%2083-17-Add.1%20-%20Annex%203.pdf', 'IMO MEPC.399(83) – 2025 Guidelines on Selective Catalytic Reduction (SCR) systems'],
        ['https://man-es.com/applications/projectguides/2stroke/content/special_pg/PG_7020-0145.pdf', 'Everllence – B&W two-stroke Emission project guide 2026: chapter 3 EGR (principle, bypass / TC cut-out matching, EcoEGR, EGR unit, WHS 3, control system, blower frequency converters, installation, spare parts)'],
        ['https://wwwcdn.imo.org/localresources/en/OurWork/Environment/Documents/Air%20pollution/MEPC.307(73).pdf', 'IMO MEPC.307(73) – 2018 Guidelines for the discharge of exhaust gas recirculation (EGR) bleed-off water'],
        ['https://wwwcdn.imo.org/localresources/en/OurWork/Environment/Documents/Air%20pollution/MEPC.340(77).pdf', 'IMO MEPC.340(77) – 2021 Guidelines for exhaust gas cleaning systems'],
        ['https://wwwcdn.imo.org/localresources/en/OurWork/Environment/Documents/Air%20pollution/MEPC.1-Circ.883-Rev.1.pdf', 'IMO MEPC.1/Circ.883/Rev.1 – Failure of a single monitoring instrument and EGCS malfunction actions']]
        .map(([u, t]) => `<li><a href="${u}" target="_blank" rel="noopener">${esc(t)} ↗</a></li>`).join('') +
      '</ol>'
    ]
  ];
  ETO.page({
    title: 'Emission Control – Electrical Side (Guide)', icon: '🌫️', accent: '#92400e',
    subtitle: 'MARPOL Annex VI NOx Tiers and sulphur limits, SCR dosing and control, EGR blowers and bleed-off water, scrubber monitoring and data recording – with fault checks for ETOs.',
    refs: ['MARPOL Annex VI', 'IMO SCR Guidelines (MEPC.399(83))', 'IMO EGR bleed-off Guidelines (MEPC.307(73))', 'IMO EGCS Guidelines (MEPC.340(77))'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
