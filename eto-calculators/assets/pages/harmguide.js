(function () {
  const { heading: H, stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const NOTE = '<p>General guidance for typical shipboard power systems. The class society’s rules, the ship’s harmonic study and operating guidance, the drive and filter makers’ instructions and the company SMS always govern. Clause numbers refer to the source editions listed under Sources.</p>';
  const SRC = [
    ['IACS – Unified Requirement E24 Rev.1 (Dec 2018), Harmonic distortion for ship electrical distribution system including harmonic filters (copy hosted by Türk Loydu)', 'https://turkloydu.org/pdf-files/iacs-karar-ve-csr-degisimleri/iacs-es-gereklilikleri/UR_E24_Rev1_TR_EN.pdf'],
    ['DNV – Offshore Standard DNV-OS-D201 Electrical Installations, October 2013 edition: Ch.2 Sec.2 [1.2] system voltages and frequency, [1.2.7] harmonic distortion, [7.7] harmonic filter protection; Sec.3 [3.1.3]; Sec.5 [2.4.2]; Sec.7 [1.2.10]; Sec.10 [4.4.7]', 'https://rules.dnv.com/docs/pdf/DNVPM/codes/docs/2013-10/OS-D201.pdf']];
  const DL = pts => `<polyline class="ar dash" points="${pts}"/>`;

  // ---------- Figure 1: building a distorted current (stepper) ----------
  const FIG1 = () => { const D = ETO.D;
    const x0 = 70, x1 = 750, yc = 192, amp = 105;
    const curve = (fn) => { let p = []; for (let i = 0; i <= 360; i++) { const th = i / 360 * 4 * Math.PI; p.push(`${(x0 + (x1 - x0) * i / 360).toFixed(1)},${(yc - amp * fn(th)).toFixed(1)}`); } return p.join(' '); };
    const f1 = th => Math.sin(th), f5 = th => -0.2 * Math.sin(5 * th), f7 = th => -(1 / 7) * Math.sin(7 * th);
    const sum = th => f1(th) + f5(th) + f7(th);
    let s = `<line class="ax" x1="${x0}" y1="${yc}" x2="${x1}" y2="${yc}"/><line class="ax" x1="${x0}" y1="${yc - 125}" x2="${x0}" y2="${yc + 125}"/>` +
      D.t(x1, yc + 135, 'time →', 'bs', 'end') + D.t(x0 + 6, yc - 112, 'current', 'bs', 'start') +
      `<g data-v="v0 v1 v2 v3">` + D.hs('f1', `<polyline class="crv c1" points="${curve(f1)}"/>`) + `</g>` +
      `<g data-v="v1 v2">` + D.hs('h5', `<polyline class="crv c2" points="${curve(f5)}"/>`) + `</g>` +
      `<g data-v="v2">` + D.hs('h7', `<polyline class="crv c3" points="${curve(f7)}"/>`) + `</g>` +
      `<g data-v="v3 v4">` + D.hs('sum', `<polyline class="crv" style="stroke:#dc2626" points="${curve(sum)}"/>`) + `</g>` +
      `<g data-v="v4">` + D.hs('f1b', `<polyline class="crv c1" style="stroke-dasharray:6 5;stroke-width:2" points="${curve(f1)}"/>`) + `</g>`;
    const leg = [['v0 v1 v2 v3', '#16a34a', 'fundamental (h1)', 0], ['v1 v2', '#d97706', '5th, 20 %', 1], ['v2', '#2563eb', '7th, 14 %', 2], ['v3 v4', '#dc2626', 'sum (distorted)', 3]];
    leg.forEach(([v, c, t, i]) => { s += `<g data-v="${v}"><line x1="${x0 + 10 + i * 175}" y1="346" x2="${x0 + 40 + i * 175}" y2="346" style="stroke:${c};stroke-width:3.2"/>` + D.t(x0 + 46 + i * 175, 350, t, 'bs', 'start') + `</g>`; });
    s += `<g data-v="v4"><line x1="${x0 + 10}" y1="346" x2="${x0 + 40}" y2="346" style="stroke:#16a34a;stroke-width:2;stroke-dasharray:6 5"/>` + D.t(x0 + 46, 350, 'fundamental (h1)', 'bs', 'start') + `</g>`;
    s += `<g data-v="v4"><rect x="420" y="10" width="330" height="46" rx="6" style="fill:var(--card);stroke:var(--line-2)"/>` + D.t(585, 29, 'THD-I = √(0.20² + 0.14²) ÷ 1.00', 'lb') + D.t(585, 47, '≈ 0.25 → about 25 % (derived)', 'bs') + `</g>`;
    return ETO.fig({ id: 'wav', title: 'How harmonics distort a current – idealised 6-pulse example (two cycles)', w: 820, h: 366, minw: 620, svg: s,
      steps: [
        { t: 'Fundamental', d: 'A linear load such as a motor running direct-on-line draws a sine-wave current at the supply frequency (50 or 60 Hz). This is the fundamental, h1.', show: ['v0'], live: [] },
        { t: 'Add the 5th harmonic', d: 'A 6-pulse rectifier at the front of a drive takes current in pulses. Fourier analysis splits that current into the fundamental plus harmonics. The 5th (250 / 300 Hz) is the largest; in the ideal case its size is 1/5 = 20 % of the fundamental.', show: ['v1'], live: [] },
        { t: 'Add the 7th harmonic', d: 'Next comes the 7th (350 / 420 Hz), ideally 1/7 ≈ 14 %. A 6-pulse bridge makes the orders 6k ± 1: 5, 7, 11, 13, 17, 19 … (standard theory, derived). The higher orders are left out of this drawing.', show: ['v2'], live: [] },
        { t: 'The sum', d: 'Added together, the fundamental and harmonics give the distorted current that the drive actually draws. Real drives with reactors draw less distortion than this idealised picture – see the calculator for typical spectra.', show: ['v3'], live: [] },
        { t: 'Work out THD', d: 'Total harmonic distortion compares the harmonics with the fundamental: THD = √(sum of each harmonic²) ÷ fundamental. With only the 5th and 7th here that is about 25 % (derived arithmetic). This current, flowing through the generator and cable impedance, is what distorts the busbar voltage.', show: ['v4'], live: [] }],
      keys: {
        f1: ['Fundamental (h1)', 'The supply-frequency component that does the useful work.'],
        f1b: ['Fundamental (for comparison)', 'Dashed so you can compare the distorted current with a pure sine.'],
        h5: ['5th harmonic', 'Five times the supply frequency. Drawn at 20 % – the ideal 1/h value for a 6-pulse bridge.'],
        h7: ['7th harmonic', 'Seven times the supply frequency. Drawn at 1/7 ≈ 14 %.'],
        sum: ['Distorted current', 'The sum of the fundamental and the harmonics – the current the drive really draws.'] } });
  };

  // ---------- Figure 2: ship network with harmonic sources and cures ----------
  const FIG2 = () => { const D = ETO.D;
    let s = D.gen(230, 50, 'G1', 'g1') + D.gen(380, 50, 'G2', 'g2') +
      D.w('230,69 230,120') + D.dot(230, 120) + D.w('380,69 380,120') + D.dot(380, 120) +
      D.bush(40, 840, 120, 'bus', '', 'Main switchboard 440 V') +
      D.box(600, 22, 190, 50, 'THD monitor', 'busbar, with alarm', 'mtr', '', 'alt') + DL('695,72 695,120') + D.dot(695, 120);
    // feeders
    s += D.dot(110, 120) + D.w('110,120 110,200') + D.box(45, 200, 130, 56, '6-pulse drive', 'with line reactor', 'vfd') + D.w('110,256 110,288') + D.mot(110, 304, '', 'm1') +
      D.pa('160,196 160,134', 'c2') + D.t(166, 168, 'Ih', 'lb', 'start');
    s += D.dot(285, 120) + D.w('285,120 285,200') + D.box(220, 200, 130, 56, 'AFE drive', 'active front end', 'afe') + D.w('285,256 285,288') + D.mot(285, 304, '', 'm2');
    s += D.dot(455, 120) + D.w('455,120 455,200') + D.box(390, 200, 130, 56, 'Active filter', 'injects −Ih', 'af', '', 'grn') +
      D.pa('505,196 505,134', 'c1') + D.t(511, 168, '−Ih', 'lb', 'start');
    s += D.dot(620, 120) + D.w('620,120 620,170') + D.tx(620, 186, '', 'tr') + D.w('620,206 620,240') + D.box(555, 240, 130, 56, 'Sensitive loads', 'nav, IAS, lighting', 'sl');
    s += D.dot(775, 120) + D.w('775,120 775,200') + D.box(715, 200, 120, 56, 'Passive filter', 'tuned L-C', 'pf', '', 'grn');
    return ETO.fig({ id: 'net', title: 'Harmonic sources, filters and the measuring point on a ship network (typical, tap a part)', w: 860, h: 345, minw: 680, svg: s,
      keys: {
        g1: ['Generator G1', 'Its internal impedance turns harmonic currents into harmonic voltage on the busbar (V<sub>h</sub> = I<sub>h</sub> × Z<sub>h</sub>, derived). Extra losses heat the generator.'],
        g2: ['Generator G2', 'More generators in parallel lower the source impedance, so the same harmonic current gives less voltage distortion (derived). With an earthed neutral, the harmonic equalising current between parallel generators must not exceed 20 % of each generator’s rated current (DNV-OS-D201 Sec.5 [2.4.2]).'],
        bus: ['Main busbar', 'This is where the limits apply: THD-V not above 8 % (IACS UR E24; DNV-OS-D201 Sec.2 [1.2.7], IEC 61000-2-4 Class 2) and no single order above 5 % (DNV).'],
        mtr: ['THD monitor', 'Where harmonic filters are fitted on the main busbars, the ship must continuously monitor busbar distortion and alert the crew if it goes over the limit; readings logged by the automation system or in the engine log (UR E24 2.1).'],
        vfd: ['6-pulse drive', 'The main harmonic source on most ships – orders 5, 7, 11, 13 … A line reactor (choke) reduces the peaks (typical).'],
        m1: ['Motor (6-pulse drive)', 'Pump, fan or thruster motor.'],
        afe: ['Active front end (AFE) drive', 'A transistor (IGBT) rectifier that draws a near-sine current, so its low-order harmonics are small (typical). It still produces high-frequency switching ripple.'],
        m2: ['Motor (AFE drive)', 'Thruster, propulsion or large pump motor.'],
        af: ['Active filter', 'Measures the load’s harmonic current and injects an equal and opposite current, so the generator supplies a cleaner current (typical operation).'],
        tr: ['Transformer 440/230 V', 'Feeds the 230 V lighting and electronics. Harmonics raise transformer losses – see the Transformers guide.'],
        sl: ['Sensitive loads', 'Distortion can upset instruments and control systems, relays and meters, regulators, communication, radar and navigation equipment (DNV-OS-D201 Sec.2 [1.2.7] interpretation). All equipment must work at any load up to rated with the allowed distortion (Sec.3 [3.1.3]).'],
        pf: ['Passive filter', 'Inductors and capacitors tuned near a harmonic order. Must be protected against overcurrent and short circuit, with an alarm (DNV-OS-D201 Sec.2 [7.7]); per-phase protection that trips the whole filter, plus unbalance detection (UR E24 4). At light load its capacitors can push generators into leading power factor – the generators must stay within their design limits (DNV interpretation).'] } });
  };

  const S = [
    ['what', '〰️', 'What harmonics are', () =>
      FIG1() +
      L([
        'A <b>harmonic</b> is a current or voltage at a whole-number multiple of the supply frequency: on a 60 Hz ship the 5th is 300 Hz, the 7th 420 Hz.',
        '<b>Non-linear loads</b> – rectifiers in drives, chargers and electronic power supplies – draw current in pulses. That current contains harmonics.',
        '<b>Current distortion (THD-I)</b> is made by the load. <b>Voltage distortion (THD-V)</b> appears on the busbar when that current flows through the generator, transformer and cable impedance (V<sub>h</sub> = I<sub>h</sub> × Z<sub>h</sub>, derived). The rules limit the busbar voltage distortion.',
        '<b>THD</b> = √(sum of the squares of each harmonic) ÷ fundamental, given in percent.',
        'A rectifier with p pulses makes the orders <b>k·p ± 1</b>: 6-pulse 5, 7, 11, 13 …; 12-pulse 11, 13, 23, 25 … (standard theory, derived).',
        'Single-phase electronic loads (LED drivers, computer power supplies) also make <b>3rd harmonics</b>, which add up in the neutral of a 4-wire system instead of cancelling (standard theory).',
        'Only a <b>true-RMS</b> meter reads distorted current correctly – see ' + A('instruments.html', 'Test Instruments &amp; How to Use Them') + '. Waveforms and RMS: ' + A('acbasics.html', 'AC Fundamentals') + '. True power factor with harmonics: ' + A('pfbasics.html', 'Power &amp; Power Factor') + '.']) + NOTE
    ],
    ['sources', '⚙️', 'Sources on board', () =>
      TB(['Source', 'What it makes (typical)', 'Where'], [
        ['6-pulse VFDs', '5th, 7th, 11th, 13th …', 'Pumps, fans, compressors, cranes, thrusters'],
        ['12- / 18-pulse drives', 'Mainly 11th, 13th / 17th, 19th', 'Large thrusters and propulsion'],
        ['Thyristor (SCR) DC drives and rectifiers', '6k ± 1 orders, plus notching', 'Drilling rigs, older propulsion – ' + A('drilling.html', 'Drilling Rig Electrical Systems')],
        ['Battery chargers and UPS', 'Rectifier harmonics', 'ESB, IAS, navigation and radio UPS'],
        ['LED drivers, computers, switch-mode supplies', '3rd, 5th and others; neutral current', 'Accommodation, bridge, offices'],
        ['Active front ends', 'Small low orders, switching ripple', 'Modern thrusters and drives']]) +
      L([
        'The more of the load that goes through power electronics, the higher the distortion. Where semiconductor loads are more than 20 % of the connected generating capacity, harmonic distortion must be tested against the limits (DNV-OS-D201 Sec.10 [4.4.7]).',
        'The same load gives more distortion with fewer generators online, or in harbour on one small generator or on shore power (derived from V<sub>h</sub> = I<sub>h</sub> × Z<sub>h</sub>).']) + NOTE
    ],
    ['effects', '🌡️', 'Effects on the ship', () =>
      H('What the rules list (DNV-OS-D201 Sec.2 [1.2.7] interpretation)') + L([
        'Extra heat losses in machines, transformers and the coils of switchgear and controlgear.',
        'Extra heat losses in capacitors, for example in compensated fluorescent lighting.',
        'Resonance effects in the network.',
        'Wrong functioning of instruments and control systems.',
        'Loss of accuracy of measuring instruments and protective relays.',
        'Interference with electronic equipment of all kinds – regulators, communication and control systems, position-finding systems, radar and navigation.']) +
      H('What the ETO sees (common practice)') + L([
        'Generators, transformers and motors running hotter than their load suggests.',
        'Cables and neutrals warmer than expected – cables with non-sinusoidal current need derating (' + A('cableguide.html', 'Marine Cables &amp; Cable Installation') + ').',
        'Capacitor banks and filter capacitors failing early; capacitors near resonance – ' + A('pfbasics.html', 'Power &amp; Power Factor') + '.',
        'Nuisance trips, AVR or governor hunting, flickering displays, noise on 4–20 mA signals.',
        'Average-reading meters disagreeing with true-RMS meters.',
        'Transformer heating and K-factor: ' + A('trafoguide.html', 'Transformers') + '.']) + NOTE
    ],
    ['limits', '📐', 'Limits & class rules', () =>
      TB(['Rule', 'What it says'], [
        ['THD-V limit', 'Distribution system THD not to exceed <b>8 %</b> (IACS UR E24 1; DNV-OS-D201 Sec.2 [1.2.7] b, which ties this to IEC 61000-2-4 Class 2)'],
        ['Single harmonic', 'No single order above <b>5 %</b> (DNV-OS-D201 Sec.2 [1.2.7] b)'],
        ['Higher levels', 'Allowed only where all equipment is designed for the higher level, documented in a harmonic distortion calculation report kept on board for the surveyor (UR E24 1; DNV [1.2.7] c)'],
        ['Equipment immunity', 'All equipment must operate at any load up to rated with the allowed distortion (DNV-OS-D201 Sec.3 [3.1.3])'],
        ['Testing', 'Distortion tested where semiconductor loads exceed 20 % of connected generating capacity (DNV-OS-D201 Sec.10 [4.4.7])']]) +
      H('Ships with harmonic filters on the main busbars (IACS UR E24)') + L([
        'Applies where filters are installed on the main busbars – not to filters for a single drive such as a pump motor (UR E24 scope).',
        '<b>Continuous monitoring</b> of main busbar distortion with an alert to the crew above the limit; logged by the automation system, or in the engine log book (2.1 – ships contracted on or after 1 July 2017, or after a filter retrofit).',
        '<b>Existing ships</b>: measure busbar distortion at least <b>annually</b> at sea, close to the machinery survey, when distortion is highest; log which equipment and filters were running; measure again after any change to the distribution system or consumers; keep the records for the surveyor (2.2).',
        '<b>Filter failure</b>: the system integrator calculates the effect of a filter failure and gives the owner guidance on permitted operating modes, also after any combination of filter failures; verified at sea trials (3).',
        '<b>Protection</b>: alarm when filter protection operates; each phase protected, a trip in one phase disconnects the whole filter; independent current-unbalance detection; consider capacitor overpressure protection (4).']) +
      L(['DNV-OS-D201 also requires each harmonic filter to be protected against overcurrent and short circuit, with protection monitored and alarmed at a manned control station (Sec.2 [7.7.1]).',
        'Land standards such as IEEE 519 use different limits; on board, the class rules and the ship’s own harmonic study govern. The ' + A('harmonics.html', 'Harmonics &amp; THD') + ' calculator lets you compare both.']) + NOTE
    ],
    ['mitigate', '🛡️', 'Reducing harmonics', () =>
      FIG2() +
      TB(['Method', 'How it works (typical)', 'Points to watch'], [
        ['Line reactor / DC choke', 'Inductance smooths the rectifier current pulses', 'Small voltage drop; cheapest first step'],
        ['12- / 18-pulse drive', 'Phase-shifting transformer windings cancel the 5th and 7th (12-pulse) and more (18-pulse); lowest orders become p ± 1 (derived)', 'Works best with balanced supply voltages and equal loading of the bridges'],
        ['Active front end (AFE)', 'IGBT rectifier draws near-sine current; can also regenerate', 'Switching ripple needs its own filter; complex'],
        ['Passive tuned filter', 'L-C branch tuned near a harmonic order takes that current', 'Leading kvar at light load; resonance; filter protection and alarm (DNV [7.7], UR E24 4)'],
        ['Active filter', 'Power electronics inject the opposite harmonic current', 'Sized for the harmonic current; follow the maker’s settings'],
        ['More generators online', 'Lower source impedance → lower THD-V for the same current (derived)', 'Check fuel and running-hour cost; follow the ship’s operating guidance']]) +
      L([
        'Where filters are used, load shedding, consumer trips or converter phase-back must not cause voltage transients beyond the limits; generators must stay within their design limits with capacitive loading; and the system must work with parts of the filters tripped (DNV-OS-D201 Sec.2 [1.2.7] interpretation 1).',
        'Filters connected as network units should have isolating switchgear (Sec.2 [7.7.1] interpretation).',
        'Drive types and set-up: ' + A('vfd.html', 'VFDs &amp; Drives') + ' calculator.']) + NOTE
    ],
    ['measure', '📊', 'Measuring with a power-quality analyser', () =>
      L([
        'Use a power-quality analyser or a true-RMS meter with harmonic display, rated for the measurement category of the switchboard – ' + A('instruments.html', 'Test Instruments &amp; How to Use Them') + '.',
        'Measure THD-V on the <b>main busbar</b> phase to phase (all three), and the individual orders – 5th, 7th, 11th, 13th (common practice).',
        'Measure THD-I and the spectrum on the large drive feeders to find the main sources (common practice).',
        'Measure when distortion is greatest, and write down which generators, drives and filters were running so the test can be repeated (IACS UR E24 2.2).',
        'Measure again after any change to the distribution system or its consumers (UR E24 2.2).',
        'Compare with the ship’s harmonic study and the 8 % / 5 % limits; trend the results (common practice).']) +
      H('Safety') + L([
        'Connecting clamps and voltage leads inside a live switchboard is live work – it needs a risk assessment and permit under the company SMS. Use fused leads, the right PPE, and never open CT secondaries (common practice). See ' + A('safety.html', 'Electrical Safety &amp; Isolation') + '.']) +
      L(['Work the numbers – THD, K-factor, transformer derating and bus THD-V estimate: ' + A('harmonics.html', 'Harmonics &amp; THD') + '.']) + NOTE
    ],
    ['pq', '⚡', 'Other power-quality limits', () =>
      TB(['Quantity', 'Limit (DNV-OS-D201 Sec.2 [1.2])'], [
        ['AC voltage at the MSB – steady state', '±2.5 % of nominal'],
        ['AC voltage – transient', '−15 % to +20 % of nominal'],
        ['Recovery after a transient', 'Within ±3 % in 1.5 s (main); ±4 % in 5 s (emergency)'],
        ['Frequency – steady load', '95 % to 105 % of rated (ref. IACS UR E5)'],
        ['Frequency – transient', '90 % to 110 % of rated'],
        ['Voltage drop MSB to consumer (AC)', 'Not more than 6 %'],
        ['DC battery systems', '−15 % to +30 % voltage; cyclic variation max. 5 %; ripple max. 10 %']]) +
      L([
        'Installations designed for variable voltage or frequency are excepted – their equipment must be rated for the whole range (Sec.2 [1.2.4], [1.2.6] interpretations).',
        'Electronics that cannot work within these limits should be supplied through a stabilised supply such as a UPS (Sec.2 [8.1.1] b) – ' + A('upsguide.html', 'Battery &amp; UPS Systems') + '.',
        'Voltage unbalance between phases heats motors and upsets 12- and 18-pulse drives; keep single-phase loads spread across the phases (common practice).',
        'Large motor starts and generator connection cause voltage dips – the limits above apply. Generator voltage control: ' + A('dieselgen.html', 'Diesel Generators') + '.']) + NOTE
    ],
    ['trouble', '🔧', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely causes', 'Checks / actions'], [
        ['THD alarm on the busbar', 'Filter tripped, more drives running, fewer generators online', 'Check filter status and protection; follow the operating guidance; start another generator'],
        ['Filter tripped / unbalance alarm', 'Capacitor element failure, fuse, resonance', 'Isolate, check each phase current and capacitance per the maker – do not reset repeatedly'],
        ['Transformer or motor overheating at normal load', 'Harmonic losses', 'Measure THD-I and spectrum; check derating'],
        ['Neutral conductor hot', '3rd harmonics from single-phase electronic loads', 'Measure neutral current with a true-RMS clamp; spread loads; check neutral size'],
        ['Nuisance trips, flickering screens, noisy signals', 'High THD-V, resonance, poor screen earthing', 'Measure at the busbar and at the load; check cable screens'],
        ['Capacitor bank fuses blowing', 'Resonance with drive harmonics', 'Stop the bank, measure, ask the maker about detuning reactors']]) +
      L(['Cable heating and derating: ' + A('cableguide.html', 'Marine Cables &amp; Cable Installation') + '. Thermal checks: ' + A('condition.html', 'Thermography &amp; Condition Monitoring') + '.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'The difference between THD-I (from the load) and THD-V (on the busbar), and why the rules limit THD-V.',
        'The 8 % THD and 5 % single-order limits, and where the ship’s harmonic study and filter guidance are kept.',
        'Which drives and loads on board make the most harmonics.',
        'How the harmonic filters are protected and alarmed, and the permitted operating modes when one is out.',
        'How to take and log a harmonic measurement for the surveyor (UR E24).',
        'Why more generators online reduce distortion, and why light load with filters can give leading power factor.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>Documents used to check the facts on this page. DNV-OS-D201 is quoted from its October 2013 edition – later DNV editions and other class societies’ rules differ in detail. IACS UR E24 is quoted from Rev.1 (Dec 2018). IEC 61000-2-4 is named as DNV cites it; its text was not read for this page. Points marked “derived” follow from basic circuit and Fourier theory; points marked “typical” or “common practice” are general practice, not quoted rules. Links open in a new tab; pages can move or change.</p>' + sourceList(SRC)
    ]
  ];
  ETO.page({
    title: 'Harmonics & Power Quality (Guide)', icon: '〰️', accent: '#b45309',
    subtitle: 'Harmonics for the ETO: what they are, sources on board, effects, the 8 % THD class limit and IACS UR E24 monitoring, filters, 12-pulse and AFE drives, measuring with an analyser, voltage and frequency limits, and troubleshooting.',
    refs: ['IACS UR E24', 'DNV-OS-D201 Sec.2 [1.2]', 'IEC 61000-2-4 Class 2'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
