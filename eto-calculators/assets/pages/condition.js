(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const X = (u, t) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}&nbsp;↗</a>`;
  const NOTE = '<p>General guidance with published reference values. Maker limits, class requirements, the company’s planned maintenance system and the electrical safety procedures (opening live panels needs a permit and the right PPE) always govern.</p>';
  const F1 = () => { const D = ETO.D;
    const term = (x, y, hot) => `<rect x="${x - 12}" y="${y}" width="24" height="26" rx="3" fill="${hot ? '#fde68a' : '#c2410c'}"/>`;
    return ETO.fig({ id: 'cti', title: 'Thermal image of a 3-pole breaker – compare similar parts (example values)', w: 860, h: 350, minw: 680,
      svg: `<defs><radialGradient id="ctiHot"><stop offset="0" stop-color="#fff7ed"/><stop offset=".35" stop-color="#facc15"/><stop offset=".7" stop-color="#f97316" stop-opacity=".8"/><stop offset="1" stop-color="#7c3aed" stop-opacity="0"/></radialGradient><linearGradient id="ctiBar" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#1e1b4b"/><stop offset=".35" stop-color="#7c3aed"/><stop offset=".65" stop-color="#f97316"/><stop offset=".9" stop-color="#facc15"/><stop offset="1" stop-color="#fff7ed"/></linearGradient></defs>` +
        D.hs('img', `<rect x="40" y="30" width="420" height="290" rx="10" fill="#1e1b4b"/>` +
          [180, 250, 320].map(x => `<rect x="${x - 7}" y="30" width="14" height="52" fill="#6d28d9"/><rect x="${x - 7}" y="276" width="14" height="44" fill="#5b21b6"/>`).join('') +
          `<rect x="140" y="108" width="220" height="142" rx="8" fill="#3b0764"/>` +
          term(180, 82) + term(250, 82, 1) + term(320, 82) + term(180, 250) + term(250, 250) + term(320, 250) +
          `<circle cx="180" cy="95" r="20" fill="#f97316" opacity=".45"/><circle cx="320" cy="95" r="20" fill="#f97316" opacity=".45"/><circle cx="250" cy="95" r="44" fill="url(#ctiHot)"/>` +
          [[180, 'Sp1 41 °C'], [250, 'Sp2 68 °C'], [320, 'Sp3 42 °C']].map(([x, t], i) => `<path d="M${x - 7} 95h14M${x} 88v14" stroke="#fff" stroke-width="1.6"/>` + `<text x="${x}" y="${i === 1 ? 200 : 176}" text-anchor="middle" style="fill:#fff" font-size="12" font-weight="700">${t}</text>`).join('') +
          `<rect x="420" y="66" width="16" height="234" rx="3" fill="url(#ctiBar)"/><text x="428" y="54" text-anchor="middle" style="fill:#fff" font-size="11">°C</text>`) +
        D.t(500, 60, 'COMPARE SIMILAR PARTS', 'zn', 'start') +
        D.t(500, 92, 'L1 top terminal  41 °C', 'lb', 'start') + D.t(500, 116, 'L2 top terminal  68 °C', 'warn', 'start') + D.t(500, 140, 'L3 top terminal  42 °C', 'lb', 'start') +
        D.t(500, 180, 'ΔT = 68 − 42 = 26 °C', 'bl', 'start') + D.t(500, 206, 'over 15 °C between similar parts', 'warn', 'start') + D.t(500, 228, '→ repair immediately (NETA guidance)', 'warn', 'start') +
        D.t(500, 270, 'Same load on all three phases?', 'bs', 'start') + D.t(500, 290, 'Check the phase currents first.', 'bs', 'start'),
      keys: { img: ['Thermal image (drawn example)', 'Example values only. The L2 top terminal is much hotter than the same terminal on L1 and L3 at the same load – typically a loose or corroded connection. Heat at a bad joint rises with the square of the current.'] } }); };
  const F2 = () => { const D = ETO.D; const P = [[90, 'NDE', 120], [300, 'DE', 120], [480, 'DE', 130], [660, 'NDE', 130]];
    return ETO.fig({ id: 'cvp', title: 'Vibration measuring points on a motor and pump (horizontal machine)', w: 760, h: 320, minw: 620,
      svg: `<line x1="30" y1="262" x2="730" y2="262" stroke="var(--ink-2)" stroke-width="5" stroke-linecap="round"/>` +
        D.box(60, 120, 260, 110, 'Motor', '', 'mo') + `<rect x="80" y="230" width="30" height="32" fill="var(--ink-2)" opacity=".5"/><rect x="270" y="230" width="30" height="32" fill="var(--ink-2)" opacity=".5"/>` +
        `<line x1="320" y1="175" x2="460" y2="175" stroke="var(--ink-2)" stroke-width="7"/>` + D.hs('cp', `<rect x="378" y="160" width="24" height="30" rx="3" fill="#94a3b8" stroke="var(--ink-2)"/>`) + D.t(390, 210, 'coupling', 'bs') +
        D.box(460, 130, 220, 90, 'Pump', '', 'pu') + `<rect x="480" y="220" width="30" height="42" fill="var(--ink-2)" opacity=".5"/><rect x="630" y="220" width="30" height="42" fill="var(--ink-2)" opacity=".5"/>` +
        D.hs('pt', P.map(([x, l, top]) => `<circle cx="${x}" cy="175" r="6" fill="#0891b2"/>` + D.pa(`${x},62 ${x},${top - 4}`) + D.t(x - 8, 78, 'V', 'lb', 'end') +
          `<circle cx="${x + 22}" cy="${top - 22}" r="8" fill="none" stroke="var(--ink-2)" stroke-width="1.6"/><circle cx="${x + 22}" cy="${top - 22}" r="2.2" fill="var(--ink-2)"/>` + D.t(x + 34, top - 18, 'H', 'lb', 'start') + D.t(x, 292, l, 'lb')).join('')) +
        D.pa('20,175 54,175') + D.t(26, 165, 'A', 'lb', 'start') + D.pa('740,175 686,175') + D.t(734, 165, 'A', 'lb', 'end') +
        D.t(195, 312, 'motor', 'bs') + D.t(570, 312, 'pump', 'bs'),
      keys: {
        mo: ['Motor', 'Measure on both bearing housings: non-drive end (NDE) and drive end (DE).'], pu: ['Pump', 'Measure on both pump bearings in the same way.'],
        cp: ['Coupling', 'Misalignment typically shows higher than normal 1× axial and 2× radial vibration (Fluke).'],
        pt: ['Measuring points', 'Each bearing in three directions: V vertical, H horizontal (⊙ = into the page), A axial. Always measure at the same marked point so trends are comparable.'] } }); };
  const F3 = () => { const D = ETO.D;
    const seg = (x, y, w, c, t1, t2) => `<rect x="${x}" y="${y}" width="${w}" height="32" rx="4" fill="${c}"/>` + D.t(x + w / 2, y + 50, t1, 'lb') + D.t(x + w / 2, y + 67, t2, 'bs');
    const G = 'color-mix(in srgb,#64748b 35%,var(--card))', Y = 'color-mix(in srgb,#facc15 55%,var(--card))', O = 'color-mix(in srgb,#f97316 60%,var(--card))', R = 'color-mix(in srgb,#dc2626 70%,var(--card))';
    return ETO.fig({ id: 'csv', title: 'Severity bands – thermography ΔT and vibration zones', w: 860, h: 300, minw: 680,
      svg: D.hs('th', D.t(30, 30, 'THERMOGRAPHY – ΔT BETWEEN SIMILAR PARTS AT SIMILAR LOAD (NETA)', 'zn', 'start') +
          seg(30, 44, 260, Y, '1–3 °C', 'possible deficiency – investigate') + seg(296, 44, 260, O, '4–15 °C', 'deficiency – plan the repair') + seg(562, 44, 266, R, 'over 15 °C', 'major – repair immediately')) +
        D.hs('vb', D.t(30, 170, 'VIBRATION – ISO 10816-3 / 20816-3, GROUP 2 (15–300 kW), RIGID FOUNDATION, mm/s RMS', 'zn', 'start') +
          seg(30, 184, 180, G, 'A: below 1.4', 'new machines') + seg(216, 184, 190, Y, 'B: 1.4–2.8', 'long-term operation OK') + seg(412, 184, 210, O, 'C: 2.8–4.5', 'limited operation – plan action') + seg(628, 184, 200, R, 'D: over 4.5', 'damage likely')),
      keys: {
        th: ['Thermography ΔT', 'Temperature difference between the same part on different phases (or similar parts) at similar load. Bands from the NETA maintenance testing specifications; action wording summarised.'],
        vb: ['Vibration zones', 'Overall vibration velocity on the bearing housings. Other machine groups and flexible foundations have different limits – see the table in the Vibration section.'] } }); };
  const F4 = () => { const D = ETO.D;
    return ETO.fig({ id: 'ccy', title: 'Condition-monitoring cycle', w: 880, h: 300, minw: 680,
      svg: D.box(30, 40, 220, 56, '1 · Measure', 'same point, same load, same tool', 'm1', 'm1') + D.box(330, 40, 220, 56, '2 · Trend', 'compare with earlier readings', 'm2', 'm2') + D.box(630, 40, 220, 56, '3 · Compare with limits', 'maker, ISO, NETA, IEEE', 'm3', 'm3') +
        D.box(630, 200, 220, 56, '4 · Plan the repair', 'PMS work order, spares, window', 'm4', 'm4') + D.box(330, 200, 220, 56, '5 · Re-measure', 'confirm the repair worked', 'm5', 'm5') +
        D.pa('250,68 326,68') + D.pa('550,68 626,68') + D.pa('740,96 740,196') + D.pa('630,228 554,228') + D.pa('330,228 140,228 140,100') + D.t(150, 160, 'next interval', 'bs', 'start'),
      steps: [
        { t: 'Measure', d: 'Take the reading at the same marked point, with the machine at a similar load and with the same instrument, so readings can be compared.', live: ['m1'] },
        { t: 'Trend', d: 'One reading says little; the change over time is what warns you. Store readings in the planned maintenance system or a log.', live: ['m2'] },
        { t: 'Compare with limits', d: 'Compare with the maker’s limits or published guidance (ISO 20816 vibration zones, NETA thermography ΔT, IEEE 43 / maker insulation values).', live: ['m3'] },
        { t: 'Plan the repair', d: 'Raise a work order, order spares and plan the job for a convenient window – before the fault becomes a failure.', live: ['m4'] },
        { t: 'Re-measure', d: 'After the repair, measure again to confirm the problem is gone and to set a new baseline.', live: ['m5'] }],
      keys: { m1: ['Measure', 'Same point, load and tool.'], m2: ['Trend', 'Change over time.'], m3: ['Limits', 'Maker and published limits.'], m4: ['Plan', 'Work order and spares.'], m5: ['Re-measure', 'Confirm and new baseline.'] } }); };
  const SRC = [
    ['Fluke – Using thermal imaging cameras for electrical inspections (40 % load, NFPA 70B, NETA ΔT)', 'https://www.fluke.com/en-us/learn/blog/thermal-imaging/electrical-systems'],
    ['Open Exam Prep – NETA ΔT severity criteria (study summary; check the official NETA table)', 'https://open-exam-prep.com/study-guides/itc-ir-level-1/electrical-equipment-severity-evaluation/delta-t-severity-criteria'],
    ['IET Engineering & Technology forum – Infrared thermography (emissivity of copper busbars)', 'https://engx.theiet.org/f/discussions/31991/infrared-thermography'],
    ['FLIR – Below deck: the hidden heat that stops vessels', 'https://magazine.flir.com/innovate-and-inspire/april2026en/below-deck-stop-the-fault-before-it-stops-the-vessel'],
    ['FLIR – Electrical inspections', 'https://www.flir.com/instruments/electrical-mechanical/electrical-inspections/'],
    ['Fluke – Ti32 thermal imager', 'https://www.fluke.com/en-gb/product/thermal-imaging-cameras/ti32'],
    ['Vibromera – ISO 10816-3 vibration limits (zones A/B/C/D)', 'https://vibromera.eu/glossary/iso-10816-3/'],
    ['ISO 20816-3:2022 – preview pages (ANSI webstore)', 'https://webstore.ansi.org/preview-pages/ISO/preview_ISO+20816-3-2022.pdf'],
    ['Fluke – Demystifying vibration monitoring part 4: unbalance, misalignment, looseness, bearing wear', 'https://www.fluke.com/en-us/learn/blog/alignment/understanding-vibration-monitoring-common-faults-part-4'],
    ['Siemens – Vibration measuring points to ISO 10816-3 (FAQ)', 'https://cache.industry.siemens.com/dl/files/877/38709877/att_108911/v1/38709877_76.pdf'],
    ['Fluke – 810 vibration tester', 'https://www.fluke.com/en-us/product/mechanical-maintenance/vibration-analysis/fluke-810'],
    ['Mining Weekly – SKF Microlog Analyzer dBX added to the condition-monitoring portfolio', 'https://www.miningweekly.com/article/skfs-most-powerful-diagnostic-tool-the-skf-microlog-analyzer-dbx-added-to-the-condition-monitoring-portfolio-2023-05-12'],
    ['Megger – Polarization index (PI) test', 'https://www.megger.com/en/PIpredictor'],
    ['IEEE 43-2013 – Testing insulation resistance of electric machinery (status page)', 'https://standards.ieee.org/ieee/43/4791'],
    ['Tractian – Motor current signature analysis (MCSA)', 'https://tractian.com/en/glossary/mcsa'],
    ['EA Technology – Partial discharge testing FAQ (TEV, ultrasonic, online)', 'https://eatechnology.com/americas/resources/faq/partial-discharge-testing-pd-testing/'],
    ['IEC 60270:2025 – Charge-based measurement of partial discharges', 'https://store.standards.org.au/product/iec-60270-2025'],
    ['IEC 60599:2022 – Interpretation of dissolved and free gas analysis', 'https://webstore.iec.ch/publication/66491'],
    ['DGA techniques and interpretation (presentation)', 'https://www.slideshare.net/slideshow/understanding-dga-techniques-interpretations-presentation/86699412'],
    ['EA Technology – UltraTEV brochure', 'https://eatechnology.com/media/xqfhuwkz/ultratev-brochure.pdf']];
  const S = [
    ['overview', '📡', 'Overview', () =>
      `<p>Condition monitoring finds faults while they are still small, so repairs can be planned instead of forced by a breakdown. It works by measuring the same thing the same way at regular intervals and watching the trend.</p>` + F4() +
      TB(['Technique', 'Finds', 'Typical use on board'], [
        ['Thermography', 'Loose or corroded connections, overloads, unbalance, failing bearings', 'Switchboards, starters, terminals, transformers, motors'],
        ['Vibration', 'Unbalance, misalignment, looseness, bearing damage', 'Motors, pumps, fans, compressors, generators'],
        ['Insulation trending (IR / PI)', 'Moisture, dirt, ageing of windings and cables', 'Motors, generators, cables'],
        ['Motor current analysis', 'Rotor bar faults and load problems', 'Large induction motors'],
        ['Partial discharge', 'Insulation defects in HV equipment', 'HV switchgear, cables, machines'],
        ['Oil analysis', 'Internal faults and wear', 'Transformers, gearboxes']]) +
      H('Maker examples') +
      TB(['Maker', 'Product', 'Use'], [
        ['FLIR', 'Thermal cameras', 'Electrical and machinery thermography'],
        ['Fluke', 'Ti thermal imagers, 810 vibration tester', 'Thermography; vibration with plain-text diagnosis'],
        ['SKF', 'Microlog analyzer (dBX)', 'Route-based vibration data collection and analysis'],
        ['Megger', 'MIT insulation testers', 'Insulation resistance and PI tests']]) +
      `<p>Maker pages: ${X(SRC[4][1], 'FLIR electrical inspections')}, ${X(SRC[5][1], 'Fluke Ti32')}, ${X(SRC[10][1], 'Fluke 810')}, ${X(SRC[11][1], 'SKF Microlog dBX')}, ${X(SRC[12][1], 'Megger PI test')}. See also ${A('maintenance.html', 'Preventive Maintenance')}.</p>` + NOTE
    ],
    ['thermo', '🌡️', 'Thermography surveys', () =>
      F1() +
      L([
        '<b>Load:</b> survey with the equipment warmed up and at steady load – Fluke quotes at least 40 % of typical load, from NFPA 70B. Heat at a bad connection rises with the square of the current.',
        '<b>Line of sight:</b> a camera cannot see through panel covers or metal. Remove covers only where it is safe, under the permit-to-work and with the PPE the company requires. Moving air cools hot spots, so allow for it.',
        '<b>Emissivity:</b> bare, shiny copper and aluminium reflect like mirrors (practitioners quote emissivity around 0.03–0.05), so readings on them are not reliable. Measure on insulation, painted parts or a high-emissivity label, and watch for reflections – including your own.',
        '<b>Compare similar parts:</b> the most useful number is the difference (ΔT) between the same part on the three phases at similar load. Check the phase currents too.',
        '<b>Record:</b> keep the image, a normal photo, the load and ambient temperature, so the next survey can be compared.']) +
      TB(['ΔT between similar parts at similar load', 'Recommended action (NETA, summarised)'], [
        ['1–3 °C', 'Possible deficiency – investigate'],
        ['4–15 °C', 'Deficiency – plan the repair'],
        ['over 15 °C', 'Major – repair immediately']]) +
      '<p>FLIR reports that the American P&amp;I Club (Member Alert, December 2024) named switchboard scanning the highest-priority thermographic inspection on board.</p>' + NOTE
    ],
    ['vib', '〰️', 'Vibration monitoring', () =>
      F2() +
      L([
        '<b>Where:</b> on each bearing housing – drive end (DE) and non-drive end (NDE) – in three directions: vertical, horizontal and axial (ISO 10816-3 measuring scheme).',
        '<b>What:</b> overall vibration velocity in mm/s RMS for severity; a spectrum (FFT) tells you the cause.',
        '<b>Same every time:</b> mark the points, measure at a similar load and speed, and use the same instrument.']) +
      TB(['Machine group (ISO 10816-3 / 20816-3)', 'Foundation', 'A/B', 'B/C', 'C/D (mm/s RMS)'], [
        ['Group 2: 15–300 kW', 'Rigid', '1.4', '2.8', '4.5'],
        ['Group 2: 15–300 kW', 'Flexible', '2.3', '4.5', '7.1'],
        ['Group 1: over 300 kW', 'Rigid', '2.3', '4.5', '7.1'],
        ['Group 1: over 300 kW', 'Flexible', '3.5', '7.1', '11']]) +
      '<p>Zone A: newly commissioned; B: acceptable for long-term operation; C: not suitable for long-term continuous operation; D: severe enough to cause damage. A foundation is “rigid” when its first natural frequency is at least 25 % above the running speed. Check the edition used by your maker.</p>' +
      TB(['Common cause', 'Typical sign'], [
        ['Unbalance', '1× running speed growing radially, not axially'],
        ['Misalignment', '1× axial and 2× radial higher than normal'],
        ['Looseness', 'Harmonics of 1× growing in any direction'],
        ['Bearing wear', 'Diagnose from the spectrum with the instrument maker’s guidance']]) + NOTE
    ],
    ['limits', '📊', 'Severity charts', () => F3() + `<p>Thermography and vibration limits above are reference values. Where the maker gives its own limits, use the maker’s.</p>` + NOTE],
    ['insul', '🧪', 'Insulation trending & motor tests', () =>
      L([
        '<b>Trend the insulation resistance (IR)</b> of motors, generators and cables at each test, corrected to a common temperature as the maker or IEEE 43 describes. A steady fall matters more than one low value.',
        '<b>Polarisation index (PI)</b> = IR at 10 minutes ÷ IR at 1 minute. It shows whether insulation is dry and clean.',
        '<b>IEEE 43</b> gives class-based PI minimums: class A 1.5, classes B, F and H 2.0 (the 2013 edition has been inactive-reserved since 2024 – check what your maker uses).',
        '<b>Motor current signature analysis (MCSA):</b> broken rotor bars show as sidebands at f × (1 ± 2s) around the supply frequency f, where s is the slip.']) +
      TB(['PI (10 min / 1 min)', 'Megger guidance'], [['below 1.0', 'Dangerous'], ['1.0–2.0', 'Questionable'], ['2.0–4.0', 'Good'], ['above 4.0', 'Excellent']]) +
      '<p>A very high PI (above 5) can mean brittle insulation, and a sudden rise of more than 20 % is a warning sign (Megger). Some insulation materials show a PI near 1 even when healthy. Discharge the winding after every test.</p>' +
      `<p>Test methods and minimum values: ${A('starters.html', 'Motor Starters & Insulation Testing')}, ${A('insulation.html', 'Earthing & Insulation')}.</p>` + NOTE
    ],
    ['pdoil', '⚡', 'HV partial discharge & oil analysis', () =>
      H('Partial discharge (PD)') + L([
        'Partial discharges are small sparks inside or on the surface of HV insulation. They slowly damage it and are an early warning of failure.',
        '<b>Online surveys</b> without an outage: transient earth voltage (TEV) sensors on metal-clad switchgear, airborne ultrasonic through vents and cable boxes, and HFCT sensors on cables.',
        'Ultrasonic alone may miss PD inside gas-insulated switchgear – EA Technology recommends combining methods.',
        '<b>Laboratory / offline</b> PD measurement follows IEC 60270 (current edition 2025, “charge-based measurement of partial discharges”).',
        `See the ${A('hvsystems.html', 'High-Voltage Systems')} guide for HV safety and testing.`]) +
      H('Oil analysis') + L([
        '<b>Transformer oil – dissolved gas analysis (DGA):</b> faults inside an oil-filled transformer produce gases that dissolve in the oil. IEC 60599:2022 gives the interpretation for mineral-oil equipment. Ethylene points mainly to thermal faults in oil.',
        '<b>Sampling:</b> take samples as the lab instructs, from the same valve each time, and trend the results.',
        '<b>Gearbox and lube oil:</b> regular oil analysis is part of condition monitoring for gearboxes and thrusters – follow the maker’s sampling plan.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'Which equipment is in the condition-monitoring programme, how often it is measured, and where the earlier results are kept for comparison.',
        'Measure the <b>same way every time</b>: marked points, similar load and speed, the same instrument – the trend matters more than a single value.',
        'Thermography: survey at steady load, remove covers only under the permit with the right PPE, do not trust readings on bare shiny metal, and compare <b>ΔT between phases</b> together with the phase currents.',
        'Vibration: measure each bearing at DE and NDE in three directions; know the machine group and foundation type for the ISO 10816-3 / 20816-3 zones – maker limits come first.',
        'Insulation: trend temperature-corrected IR and PI for motors, generators and cables; a steady fall matters more than one low value. Discharge after every test.',
        'HV equipment: which online partial-discharge checks are done on board or by specialists, and the HV safety rules for them.',
        'Oil analysis: sample from the same point as the lab instructs, and trend the results.',
        'Turn a bad trend into action: report it and plan the repair in the maintenance system before it becomes a breakdown.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>Public sources used to check the facts in this guide. Links open the publisher’s or maker’s own page in a new tab; pages can move or change.</p>' +
      `<ol class="srcs">${SRC.map(([t, u]) => `<li>${X(u, t)}</li>`).join('')}</ol>`
    ]
  ];
  ETO.page({
    title: 'Thermography & Condition Monitoring (Guide)', icon: '📡', accent: '#c2410c',
    subtitle: 'Thermography surveys, vibration measuring and ISO zones, insulation trending and PI, motor current analysis, HV partial discharge and oil analysis – with severity charts.',
    refs: ['NETA MTS', 'ISO 10816-3 / 20816-3', 'IEEE 43', 'IEC 60270', 'IEC 60599'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
