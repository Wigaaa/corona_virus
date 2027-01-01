(function () {
  const { heading: H, stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const NOTE = '<p>General guidance only. The instrument maker’s manual, the vessel’s approved drawings, class rules and the cargo / tank documentation always govern. Values given as a maker example apply to that maker’s products only.</p>';
  const LIQ = 'fill="color-mix(in srgb,var(--accent) 16%,transparent)"';

  // ---------- Figure 1: level methods in one tank ----------
  const FIG1 = () => { const D = ETO.D;
    let s = `<rect x="220" y="60" width="320" height="240" fill="none" stroke="var(--ink-2)" stroke-width="2"/>` +
      `<rect x="221" y="150" width="318" height="149" ${LIQ}/><line x1="221" y1="150" x2="539" y2="150" stroke="var(--accent)" stroke-width="2"/>` +
      D.t(380, 280, 'liquid', 'bs');
    // radar on top
    s += D.hs('rad', `<rect class="sym" x="290" y="28" width="40" height="22" rx="3"/><path class="sym" d="M298 50 L292 64 L328 64 L322 50 Z"/>`) + D.t(340, 40, 'radar', 'lb', 'start') +
      D.pa('302,68 302,146', 'dash') + D.pa('318,146 318,68', 'dash');
    // hydrostatic transmitter at bottom
    s += D.w('540,285 570,285', 'hp') + D.hs('hyd', `<rect class="sym" x="570" y="268" width="56" height="34" rx="4"/>`) + D.t(598, 290, 'PT', 'sy') +
      D.t(598, 320, 'hydrostatic', 'lb') + `<path class="tl" d="M500 150v135M494 150h12M494 285h12"/>` + D.t(510, 222, 'h', 'lb', 'start');
    // high-level float switch on left wall
    s += D.hs('flt', `<line x1="220" y1="110" x2="246" y2="118" stroke="var(--ink-2)" stroke-width="2"/><circle class="sym" cx="254" cy="120" r="9"/>`) + D.t(212, 114, 'float switch', 'lb', 'end') + D.t(212, 130, '(high level)', 'bs', 'end');
    // low-level vibrating fork on left wall
    s += D.hs('frk', `<path class="w" d="M220 262H236M236 256v12M236 256h16M236 268h16"/>`) + D.t(212, 258, 'vibrating fork', 'lb', 'end') + D.t(212, 274, '(low level)', 'bs', 'end');
    return ETO.fig({ id: 'tank', title: 'Level methods on one tank (simplified, not to scale)', w: 720, h: 334, minw: 580, svg: s,
      keys: {
        rad: ['Radar (non-contact)', 'Sends microwaves to the surface and measures the time until the echo returns: distance = c × t ÷ 2. Level = tank height − distance. No wetted parts.'],
        hyd: ['Hydrostatic (pressure) transmitter', 'Measures the pressure of the liquid column at the bottom: p = ρ × g × h. Correct only when the density is known – a different product or temperature changes the reading.'],
        flt: ['Float switch', 'A float on an arm or stem moves a switch (often a reed switch and a magnet) at one set level. Simple point detection for alarms and pump control.'],
        frk: ['Vibrating fork', 'The fork vibrates at its natural frequency; covered by liquid the frequency falls and the output switches. Coating on the tines can also lower the frequency.'] } }); };

  // ---------- Figure 2: radar vs guided-wave radar ----------
  const FIG2 = () => { const D = ETO.D;
    const tank = ox => `<rect x="${ox + 60}" y="70" width="240" height="200" fill="none" stroke="var(--ink-2)" stroke-width="2"/><rect x="${ox + 61}" y="170" width="238" height="99" ${LIQ}/><line x1="${ox + 61}" y1="170" x2="${ox + 299}" y2="170" stroke="var(--accent)" stroke-width="2"/>`;
    let s = D.t(180, 24, 'Non-contact radar', 'zn') + tank(0) +
      D.hs('ant', `<rect class="sym" x="160" y="38" width="40" height="20" rx="3"/><path class="sym" d="M166 58 L156 76 L204 76 L194 58 Z"/>`) +
      D.hs('blk', `<rect x="130" y="80" width="100" height="30" fill="none" stroke="var(--ink-2)" stroke-dasharray="5 4"/>`) + D.t(180, 100, 'blocking distance', 'bs') +
      D.pa('170,114 170,166', 'dash') + D.pa('190,166 190,114', 'dash') + D.t(180, 210, 'beam reflected', 'bs') + D.t(180, 226, 'by the surface', 'bs');
    const ox = 380;
    s += D.t(ox + 180, 24, 'Guided-wave radar', 'zn') + tank(ox) +
      D.hs('gwr', `<rect class="sym" x="${ox + 160}" y="38" width="40" height="22" rx="3"/><line class="w" x1="${ox + 180}" y1="60" x2="${ox + 180}" y2="258" stroke-width="3"/>`) +
      D.pa(`${ox + 168},76 ${ox + 168},164`, 'dash') + D.pa(`${ox + 194},164 ${ox + 194},76`, 'dash') + D.t(ox + 208, 120, 'pulse runs', 'bs', 'start') + D.t(ox + 208, 136, 'along the probe', 'bs', 'start') +
      D.t(ox + 208, 210, 'probe', 'bs', 'start') + D.t(ox + 208, 226, '(rod or cable)', 'bs', 'start');
    return ETO.fig({ id: 'radar', title: 'Non-contact radar and guided-wave radar', w: 740, h: 290, minw: 580, svg: s,
      keys: {
        ant: ['Antenna (horn, rod or parabolic)', 'Sends the microwave signal into the tank. Common frequencies are about 6, 10, 26 and 80 GHz (Endress+Hauser); higher frequencies give a narrower beam for tight spaces.'],
        blk: ['Blocking distance', 'Close to the antenna the gauge cannot measure. Its size is in the data sheet – keep the highest level below it.'],
        gwr: ['Guided-wave radar probe', 'Low-energy pulses run down a rod, cable or coaxial probe and reflect at the surface. The probe keeps the signal together, so foam, vapour and low-dielectric liquids affect it less than a free beam.'] } }); };

  // ---------- Figure 3: magnetic flow meter (cross-section) ----------
  const FIG3 = () => { const D = ETO.D;
    let s = D.hs('pipe', `<circle cx="360" cy="160" r="80" fill="none" stroke="var(--ink-2)" stroke-width="3"/><circle cx="360" cy="160" r="76" ${LIQ}/>`) +
      `<circle cx="360" cy="160" r="12" fill="none" stroke="var(--ink-2)" stroke-width="2"/><path d="M352 152l16 16M368 152l-16 16" stroke="var(--ink-2)" stroke-width="2"/>` + D.t(110, 100, '⊗ = flow into the page', 'bs', 'start') +
      D.hs('coil', `<rect class="sym" x="320" y="44" width="80" height="22" rx="3"/><rect class="sym" x="320" y="254" width="80" height="22" rx="3"/>`) + D.t(410, 60, 'coil', 'lb', 'start') + D.t(410, 270, 'coil', 'lb', 'start') +
      D.pa('330,70 330,248', 'dash') + D.pa('390,70 390,248', 'dash') + D.t(360, 112, 'B', 'lb') +
      D.hs('el', `<rect class="sym" x="274" y="152" width="10" height="16"/><rect class="sym" x="436" y="152" width="10" height="16"/>`) + D.t(268, 146, 'electrode', 'bs', 'end') + D.t(452, 146, 'electrode', 'bs', 'start') +
      D.w('274,160 230,160 230,300 620,300 620,190') + D.w('446,160 560,160') + D.dot(620, 190) + D.dot(560, 160) +
      D.box(560, 130, 120, 60, 'Transmitter', 'U ∝ B · v · D', 'tx');
    return ETO.fig({ id: 'magf', title: 'Magnetic flow meter – cross-section through the pipe', w: 720, h: 320, minw: 560, svg: s,
      keys: {
        pipe: ['Measuring tube', 'Lined with an insulating material and running full of a conductive liquid.'],
        coil: ['Field coils', 'Driven by the transmitter, they set up a magnetic field B across the pipe.'],
        el: ['Electrodes', 'The conductive liquid moving through the field generates a small voltage (Faraday’s law) – in mV or µV – picked up by two electrodes in contact with the liquid.'],
        tx: ['Transmitter', 'The voltage is proportional to the field, the flow velocity and the pipe diameter, so it converts it to flow rate (4–20 mA, pulses or a bus).'] } }); };

  const SRC = [
    ['Endress+Hauser – Radar level measurement explained (time of flight, FMCW, frequencies)', 'https://www.endress.com/en/support-overview/learning-center/radar-level-measurement-explained'],
    ['Emerson – Guided wave radar level measurement', 'https://www.emerson.com/en-us/catalog/guided-wave-radar?fetchFacets=true'],
    ['Automation.com – Understanding guided wave radar level sensors', 'https://www.automation.com/article/understanding-guided-wave-radar-level-sensors'],
    ['Control Global – Radar gauge considerations', 'https://www.controlglobal.com/articles/2020/radar-gauge-considerations'],
    ['Emerson – About vibrating forks', 'https://emerson.com/en-us/automation/measurement-instrumentation/level/point-level-detection/about-vibrating-forks'],
    ['WIKA – Vibrating level switches', 'https://www.wika.com/en-dk/vibrating_level_switches.WIKA'],
    ['Omron – Level controllers: principles (conductive)', 'https://www.ia.omron.com/support/guide/33/principles.html'],
    ['Kobold – Conductive level monitoring', 'https://www.kobold.com/level/level-monitoring/conductive'],
    ['Control.com – Hydrostatic pressure level measurement (incl. bubbler)', 'https://control.com/textbook/continuous-level-measurement/hydrostatic-pressure/'],
    ['Yokogawa – How to avoid temperature effects in DP level measurements', 'https://yokogawa.com/us/library/resources/media-publications/how-to-avoid-temperature-effects-in-differential-pressure-level-measurements'],
    ['Emerson – Best practices for using radar in still pipes and chambers (technical note)', 'https://d1-live.emerson.com/documents/automation/technical-note-best-practices-for-using-radar-in-still-pipes-chambers-en-89362.pdf'],
    ['IACS – SSE 10/12/1, unified interpretation on level gauges with self-closing valves (quotes SOLAS II-2/4.2.2.3.5)', 'https://iacs.s3.af-south-1.amazonaws.com/wp-content/uploads/2024/02/19142813/SSE-10-12-1-Proposal-for-a-unified-interpretation-relating-to-level-gauges-with-self-closing-valvesfor.-IACS.pdf'],
    ['UK SI 2004/2151 – water level detectors in bulk carriers (SOLAS XII/12 implementation)', 'https://legislation.gov.uk/uksi/2004/2151/pdfs/uksi_20042151_en.pdf'],
    ['IMO – MSC.145(77) performance standards for water level detectors (later revised as MSC.188(79))', 'https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/MSCResolutions/MSC.145(77).pdf'],
    ['IMO – Resolution A.211(VII), recommendation on periodically unattended machinery spaces (bilge-well alarms)', 'https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/AssemblyDocuments/A.211(7).pdf'],
    ['US 46 CFR 153.408 – high level alarm and overflow control independence (chemical tank vessels, example)', 'https://www.law.cornell.edu/cfr/text/46/153.408'],
    ['KROHNE – Magnetic flowmeter installation (minimum conductivity)', 'https://cdn.krohne.com/archive/TD_MID_INSTALL_e_72.pdf'],
    ['Emerson – Flow meter installation in constrained spaces (5 D upstream / 2 D downstream)', 'https://www.emerson.com/en/measurement-instrumentation/industries/water-and-wastewater/flow-meter-installation-in-constrained-spaces'],
    ['Insatech Marine – Oval gear flow meters (fuel consumption, supply and return)', 'https://insatechmarine.com/products/flowmeters/oval-gear-flow-meters/electronic-flowmeter'],
    ['MPA Singapore – Mass flow meter for bunkering', 'https://mpa.gov.sg/port-marine-ops/marine-services/bunkering/mass-flow-meter-for-bunkering'],
    ['MPA Singapore – FAQ on bunker mass flow metering', 'https://www.mpa.gov.sg/docs/mpalibraries/mpa-documents-files/oms/bunkering/mass-flow-meter-for-bunkering/faq_bunker-mfm-(as-at-31-jan-17).pdf'],
    ['Wikipedia – Ultrasonic flow meter (transit-time principle)', 'https://en.wikipedia.org/wiki/Ultrasonic_flow_meter']];

  const S = [
    ['overview', '🛢️', 'Overview', () =>
      '<p>Tank levels and flows are behind many of the alarms and readings an ETO looks after: tank gauging, bilge and hold alarms, fuel consumption, bunkering, ballast and fresh-water production. Each measuring method has its own weak points – knowing them explains most “impossible” readings.</p>' +
      FIG1() +
      H('What this guide covers') + L([
        '<b>Level switches</b>: float, conductive and vibrating fork.',
        '<b>Hydrostatic level</b>: pressure transmitters, density and the bubbler (purge) method.',
        '<b>Radar and guided-wave radar</b>.',
        '<b>Tank gauging on board</b>: what SOLAS and class require – fuel tank gauges, bulk carrier water level detectors, bilge alarms, cargo overfill alarms.',
        '<b>Flow meters</b>: magnetic, differential pressure, positive displacement, Coriolis and ultrasonic.',
        'Installation, fault-finding and what the ETO should know.']) +
      `<p>Related: ${A('process.html', 'Process Measurement')} (DP flow and hydrostatic level ranging calculators), ${A('signals.html', 'Signals &amp; Loops')} (4–20 mA), ${A('proxsensors.html', 'Position &amp; Proximity Sensors')} (capacitive and ultrasonic level), ${A('mesensors.html', 'Engine Sensors &amp; Instrumentation')}, ${A('calibration.html', 'Calibration &amp; Loop Check')}, ${A('testsens.html', 'Testing Sensors &amp; Field Devices')} and ${A('fuelpurifier.html', 'Fuel Oil System &amp; Purifiers')}.</p>` + NOTE
    ],
    ['switches', '🔘', 'Level switches', () =>
      `<p>🧊 See a float switch and a fork switch cut open: ${A('levelsw3d.html', 'Level Switch 3D Model')}.</p>` +
      TB(['Type', 'How it works', 'What to know'], [
        ['Float switch', 'A float moves with the level and operates a switch – often a magnet and a reed switch', 'Simple point detection. Test by lifting the float or raising the level'],
        ['Conductive probes', 'The liquid completes a low-voltage AC circuit between electrodes, or between an electrode and the tank wall', 'Only for conductive liquids (water, sea water) – not oil. Several probes of different length give several switch points, e.g. pump on, pump off and alarm. AC drive avoids electrolysis'],
        ['Vibrating fork', 'The fork vibrates at its natural frequency; covered by liquid the frequency drops and the output switches', 'No moving parts and little setting. Build-up or a coating on the tines lowers the frequency too and can give a false “covered” – clean it and use types that check themselves where offered'],
        ['Capacitive / optical', 'See the sensors guide', A('proxsensors.html', 'Position &amp; Proximity Sensors')]]) +
      L([
        'For alarms, many systems use a switch that is <b>separate</b> from the level transmitter, so one failure cannot lose both the reading and the alarm.',
        'Conductive probes chatter when the surface is rough; controllers add a delay or use a separate on and off probe to stop it.',
        'Test switches by really moving the level (or the float) where possible.']) + NOTE
    ],
    ['hydro', '📏', 'Hydrostatic level', () =>
      '<p>The pressure at the bottom of a liquid column depends on its height and density: <b>p = ρ × g × h</b>. A pressure transmitter at or near the bottom of a tank therefore measures level – as long as the density is known.</p>' + `<p>🧊 See how it works inside: ${A('transmitter3d.html', 'Pressure Transmitter 3D Model')}.</p>` +
      L([
        '<b>Density matters</b>: a transmitter set up for one liquid reads wrongly on another, and temperature changes the density as well. In mass terms, for a tank of constant cross-section the reading follows the mass of liquid, not its height.',
        'Derived example: 3 m of fresh water (1000 kg/m³) gives about 0.29 bar; the same pressure under sea water (about 1025 kg/m³) means about 2.93 m.',
        '<b>Open (vented) tanks</b>: one transmitter at the bottom. <b>Closed or pressurised tanks</b>: a differential-pressure transmitter with a second connection to the top, so the gas pressure cancels out. Ranging with wet and dry legs is in the ' + A('process.html', 'Process Measurement') + ' calculator.',
        '<b>Bubbler (purge) method</b>: air or nitrogen is blown slowly down a dip tube to the bottom; the pressure needed to push bubbles out equals the liquid head, so the transmitter (or gauge) can sit away from the tank. It suits vented tanks; keep the purge flow small and steady and the tube clear.',
        'Temperature on the transmitter and capillaries can shift the zero; makers advise zeroing at normal operating temperature and insulating exposed parts.']) + NOTE
    ],
    ['radar', '📡', 'Radar & guided-wave radar', () =>
      FIG2() +
      L([
        '<b>Time of flight</b>: the gauge sends short pulses and times the echo – distance = c × t ÷ 2, level = tank height − distance. <b>FMCW</b> gauges send a sweeping frequency and work out the distance from the frequency difference of the echo.',
        'Non-contact radar has no wetted parts and suits dirty, sticky or aggressive products. It needs a clear path to the surface – foam and low-dielectric products weaken the echo.',
        'Guided-wave radar copes better with foam and low dielectric constants. Makers give the lowest dielectric constant the probe can handle – about 1.4 in one source, down to 1.2 for some high-sensitivity models.',
        'Both have zones near the top (and for GWR the probe end) where they cannot measure – the data sheet gives them.',
        'A metal still pipe or chamber guides the signal and improves the echo from low-dielectric liquids; it must be large enough and properly vented (Emerson).']) + NOTE
    ],
    ['gauging', '🚢', 'Tank gauging on board', () =>
      TB(['Item', 'Requirement (source)', 'ETO note'], [
        ['Oil fuel tank gauges', 'Gauges may replace sounding pipes on conditions. Cargo ships: failure of a gauge or overfilling must not release fuel into the space; cylindrical gauge glasses are not allowed; flat-glass gauges with self-closing valves are. Passenger ships: gauges must not need penetration below the tank top (SOLAS II-2/4.2.2.3.5, as quoted by IACS)', 'Check that self-closing valves close by themselves and are not tied open'],
        ['Bulk carrier cargo holds', 'Water level detector at the aft end of each hold; audible and visual alarm at 0.5 m above the inner bottom and at the lower of 15 % of the hold depth or 2 m; the visual alarm shows which level (SOLAS XII/12, UK implementation)', 'Test as the planned maintenance and the maker require; record override use when a hold carries ballast'],
        ['Bulk carrier forward ballast tanks and dry spaces', 'Water level detectors – forward ballast tanks alarm at not more than 10 % of capacity (same source)', 'Override allowed while the tank is in use'],
        ['Bilge wells in unattended machinery spaces', 'IMO recommends alarms when liquid collects at an unusual rate or reaches an abnormal level (Res. A.211(VII)); class UMS rules apply', 'Bilge level switches are part of the UMS alarm test'],
        ['Cargo tanks (chemical / gas tankers)', 'For some cargoes, a high-level alarm and an overflow control or alarm that are independent of each other and of the gauging system (US 46 CFR 153.408 shown as an example; IBC / IGC Code and class for your ship)', 'Test before every cargo operation as the procedures require']]) +
      L([
        'Remote tank gauging (pneumatic, hydrostatic or radar) is checked against manual soundings and the tank tables.',
        'The gauging system on board – density, trim, tank tables, alarms and faults: ' + A('tankgauge.html', 'Tank Gauging &amp; Remote Sounding') + '.']) + NOTE
    ],
    ['flow', '🌊', 'Flow meters', () =>
      TB(['Type', 'Principle', 'Use and limits'], [
        ['Magnetic', 'Conductive liquid moving through a magnetic field generates a voltage (Faraday)', 'Water, sea water, ballast, sewage. Needs a minimum conductivity – often about 5 µS/cm, some meters 20–50 µS/cm – so <b>not for oil</b>. Pipe must run full; no moving parts'],
        ['Differential pressure (orifice, venturi)', 'Flow ∝ √Δp across a restriction', 'Simple and robust; permanent pressure loss; needs straight pipe. Because flow goes with √Δp, Δp is tiny at low flow, so low flows are measured poorly (derived) – see ' + A('process.html', 'Process Measurement')],
        ['Positive displacement (oval gear)', 'Each turn of the gears passes a fixed volume', 'Fuel consumption meters. With a return line, measure supply and return – net consumption is the difference. Maximum flow is derated for high viscosity; low flow and thin oils reduce accuracy'],
        ['Coriolis', 'Vibrating tubes twist in proportion to the mass flowing through them', 'Mass flow and density directly. Mandatory for bunker delivery in Singapore since 1 January 2017 (marine fuel oil, later distillates; standard SS 648)'],
        ['Ultrasonic (transit time)', 'Sound travels faster with the flow than against it; the time difference gives the velocity', 'Clamp-on types fit outside the pipe – useful for checks. Affected by the liquid’s acoustic properties, particles and bubbles']]) +
      FIG3() +
      L([
        'Straight pipe: the common rule for magnetic meters is 5 pipe diameters upstream and 2 downstream; some makers ask for more – their manual governs.',
        'Fuel consumption with one meter or supply minus return, and its zero check: ' + A('shaftpower.html', 'Shaft Power, Torque &amp; Fuel Flow Meters') + '.',
        'The pipe must run full and the liquid be conductive enough; follow the maker’s instructions for electrodes, lining and earthing.']) + NOTE
    ],
    ['faults', '🔍', 'Installation & fault-finding', () =>
      TB(['Symptom', 'Check'], [
        ['Level reads full or empty all the time', '4–20 mA signal out of range (NAMUR NE 43: below 3.6 mA or above 21 mA = fault); cable, power, transmitter fault – see ' + A('signals.html', 'Signals &amp; Loops')],
        ['Level wrong by a constant amount', 'Zero or range, wrong density (hydrostatic), tank height or offset (radar), sensor moved'],
        ['Level jumps or freezes (radar)', 'Foam; level in the blocking distance; obstructions in the beam (check against the maker’s set-up)'],
        ['Hydrostatic level drifts', 'Density or temperature change; purge flow stopped or dip tube blocked (bubbler)'],
        ['Level switch fails to alarm', 'Float stuck; fork coated; conductive probe dirty or liquid not conductive; wiring – test by moving the real level'],
        ['Magnetic flow meter reads zero or jumps', 'Pipe not full, liquid not conductive enough, installation against the maker’s instructions'],
        ['Fuel consumption looks too high', 'Return line not subtracted, meter sized or set for another viscosity']]) +
      L([
        'Compare with an independent reference: a manual sounding, a sight glass, a second meter, or the tank change over time.',
        'After repair or replacement, record the as-found and as-left values and run a loop check – ' + A('calibration.html', 'Calibration &amp; Loop Check') + '.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'The level method on each important tank and its weak point (density, foam, build-up, conductivity).',
        'p = ρ × g × h, and that a hydrostatic level is only right for the density it is set for.',
        'Radar: distance = c × t ÷ 2, blocking distance and false echoes; guided-wave radar for foam and low-dielectric liquids.',
        'Which alarms are required on board – bilge, hold water ingress (bulk carriers), fuel tank gauges, cargo overfill – and how they are tested.',
        'That magnetic flow meters need a conductive liquid and a full pipe, and so do not work on oil.',
        'How fuel consumption is measured (supply minus return) and why bunkering uses Coriolis mass flow meters in some ports.',
        'NAMUR NE 43 fault currents, and to check against a manual sounding.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>Regulations, maker documents and technical references used to check the facts on this page. Links open in a new tab; pages can move or change.</p>' + sourceList(SRC)
    ]
  ];
  ETO.page({
    title: 'Level & Flow Measurement (Guide)', icon: '🛢️', accent: '#0f766e',
    subtitle: 'Level switches, hydrostatic and radar level, tank gauging and the alarms required on board, magnetic, DP, positive displacement, Coriolis and ultrasonic flow meters, and fault-finding.',
    refs: ['SOLAS II-2/4.2.2.3.5', 'SOLAS XII/12', 'IMO A.211(VII)', 'NAMUR NE 43'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
