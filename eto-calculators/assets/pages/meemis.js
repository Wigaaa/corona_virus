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
      ar('398,233 362,233', WAT) + ar('305,210 305,72', WAT) + ar('190,233 248,233', 'var(--ink-2)', 1) +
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
      ar('758,113 722,113', WAT) + ar('600,113 482,113', WAT) + ln('482,113 470,113 470,122 400,122', WAT, 1.8) +
      ln('430,260 430,300 498,300', WAT) + D.box(500, 278, 120, 44, 'Treatment', 'if fitted', 'tr') +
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
        ['pH / PAH / turbidity alarm', 'Sensor fouling or calibration first, then washwater flow and treatment']]) + GP +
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
        ['https://wwwcdn.imo.org/localresources/en/OurWork/Environment/Documents/Air%20pollution/MEPC.340(77).pdf', 'IMO MEPC.340(77) – 2021 Guidelines for exhaust gas cleaning systems'],
        ['https://wwwcdn.imo.org/localresources/en/OurWork/Environment/Documents/Air%20pollution/MEPC.1-Circ.883-Rev.1.pdf', 'IMO MEPC.1/Circ.883/Rev.1 – Failure of a single monitoring instrument and EGCS malfunction actions']]
        .map(([u, t]) => `<li><a href="${u}" target="_blank" rel="noopener">${esc(t)} ↗</a></li>`).join('') +
      '</ol>'
    ]
  ];
  ETO.page({
    title: 'Emission Control – Electrical Side (Guide)', icon: '🌫️', accent: '#92400e',
    subtitle: 'MARPOL Annex VI NOx Tiers and sulphur limits, SCR dosing and control, scrubber monitoring and data recording – with fault checks for ETOs.',
    refs: ['MARPOL Annex VI', 'IMO SCR Guidelines (MEPC.399(83))', 'IMO EGCS Guidelines (MEPC.340(77))'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
