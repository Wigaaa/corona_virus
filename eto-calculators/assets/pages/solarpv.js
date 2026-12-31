(function () {
  const { heading: H, stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const NOTE = '<p>General guidance on solar photovoltaic (PV) systems on ships, offshore units and small marine systems. The flag State, the class society, the system maker’s manual and the company SMS always govern. Points marked “search only” come from search results, not from documents read for this page; points marked “typical” or “common practice” are general practice, not quoted rules.</p>';
  const SRC = [
    ['IMO – MEPC.1/Circ.896 (14 December 2021), 2021 Guidance on treatment of innovative energy efficiency technologies for calculation and verification of the attained EEDI and EEXI – Annex, part 2: photovoltaic power generation system, category (C-2)', 'https://wwwcdn.imo.org/localresources/en/OurWork/Environment/Documents/Air%20pollution/MEPC.1-Circ.896.pdf'],
    ['IMO – Resolution MSC.48(66), International Life-Saving Appliance (LSA) Code, 4.4.6.11 (lifeboat battery charging, solar battery charger)', 'https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/MSCResolutions/MSC.48(66).pdf'],
    ['BRE National Solar Centre for UK Government (BEIS) – Fire and Solar PV Systems: Recommendations for the Fire and Rescue Services, P100874-1008 Issue 2.4 (May 2017)', 'https://assets.publishing.service.gov.uk/media/5a829e42ed915d74e3402b23/fire-solar-pv-systems-frs-recommendations.pdf'],
    ['BRE National Solar Centre for UK Government (BEIS) – Fire and Solar PV Systems: Recommendations for the Photovoltaic Industry, P100874-1006 Issue 2.5 (July 2017)', 'https://assets.publishing.service.gov.uk/media/5a81bf5740f0b62302698f20/fire-solar-pv-systems-industry-recommendations.pdf'],
    ['BRE National Solar Centre for UK Government – Fire and Solar PV Systems: Investigations and Evidence, Issue 2.9 (2018)', 'https://assets.publishing.service.gov.uk/media/5c90a30840f0b633ff9a3537/Fires_and_solar_PV_systems-Investigations_Evidence_Issue_2.9.pdf'],
    ['Search only – ABS, Requirements for Hybrid Electric Power Systems for Marine and Offshore Applications (2024), includes requirements for wind and solar PV generation on vessels', 'https://ww2.eagle.org/content/dam/eagle/rules-and-guides/current/conventional_ocean_service/319-requirements-for-hybrid-electric-power-systems-for-marine-and-offshore-applications-2024/319-hybrid-electric-power-systems-reqts-Apr24.pdf'],
    ['Search only – IEC 61701:2020, Photovoltaic (PV) modules – Salt mist corrosion testing (IEC webstore page)', 'https://webstore.iec.ch/publication/59588'],
    ['Search only – IALA, Guideline “Solar modules for a marine environment”, Edition 1.0 (June 2022), Council 75 papers', 'https://iala-aism.org/meetings/75/c75-10-4-10-new-guideline-ed1-0-solar-modules-for-a-marine-environment-june-2022'],
    ['Search only – IALA, Workshop on sustainable light and power for the next generation (report)', 'https://iala-aism.org/iala-workshop-on-sustainable-light-power-for-the-next-generation-report-final'],
    ['Search only – Panasonic press release (29 June 2012): car carrier EMERALD ACE with a 160 kW solar system and lithium-ion batteries', 'https://news.panasonic.com/global/press/en120629-4']];
  const DL = pts => `<polyline class="ar dash" points="${pts}"/>`;

  // ---------- Figure 1: PV system on a ship (tap-to-explore) ----------
  const FIG1 = () => { const D = ETO.D;
    const mod = (x, y, k) => D.hs(k, `<rect x="${x}" y="${y}" width="62" height="40" rx="2" style="fill:#1e3a8a;stroke:#93c5fd;stroke-width:1.4"/><path d="M${x + 21} ${y}v40M${x + 41} ${y}v40M${x} ${y + 20}h62" style="stroke:#93c5fd;stroke-width:1"/>`);
    let s = D.t(90, 24, 'PV array (open deck)', 'zn', 'start');
    [[40, 'm1'], [112, 'm2'], [184, 'm3']].forEach(([x, k]) => { s += mod(x, 40, k); });
    [[40, 'm4'], [112, 'm5'], [184, 'm6']].forEach(([x, k]) => { s += mod(x, 110, k); });
    s += D.w('102,60 112,60') + D.w('174,60 184,60') + D.w('102,130 112,130') + D.w('174,130 184,130');
    s += D.w('246,60 290,60 290,82 320,82', 'a') + D.dot(320, 82) + D.w('246,130 290,130 290,108 320,108', 'a') + D.dot(320, 108);
    s += D.t(268, 52, 'string 1', 'bs') + D.t(268, 148, 'string 2', 'bs');
    s += D.box(320, 66, 120, 58, 'Junction box', 'string fuses', 'jb', 'a');
    s += D.w('440,95 480,95', 'a') + D.box(480, 70, 110, 50, 'DC isolator', '', 'dci', 'a', 'red');
    s += D.w('590,95 630,95', 'a') + D.box(630, 60, 150, 70, 'Power conditioner', 'MPPT + DC/AC', 'pc', 'a');
    s += D.w('705,130 705,170', 'a') + D.tx(705, 186, '', 'tr', 'a') + D.w('705,206 705,240', 'a') + D.dot(705, 240);
    s += D.bush(470, 840, 240, 'msb', 'a', 'Main switchboard – incoming panel');
    s += D.dot(560, 240) + D.w('560,240 560,280') + D.box(490, 280, 140, 50, 'Ship loads', 'hotel / auxiliary', 'ld');
    s += D.dot(780, 240) + D.w('780,240 780,280') + D.box(705, 280, 150, 50, 'Battery ESS', 'optional – hybrid', 'ess', '', 'alt');
    s += D.box(40, 220, 170, 56, 'Insulation monitor', 'DC side, with alarm', 'imd', '', 'alt') + DL('125,220 125,190 320,190 350,124') + D.dot(350, 124);
    s += D.box(250, 300, 160, 50, 'Monitoring', 'PMS / IAS alarms', 'mon', '', 'alt') + DL('410,325 452,325 452,150 660,150 660,130') + D.dot(660, 130);
    return ETO.fig({ id: 'pvs', title: 'Solar PV generation on a ship – typical arrangement (tap a part)', w: 870, h: 360, minw: 680, svg: s,
      keys: {
        m1: ['PV module', 'Solar cells in a framed, glass-covered module; DC output. IMO names IEC 61215 (crystalline silicon) and IEC 61646 (thin-film) for module design qualification (MEPC.1/Circ.896 footnote 7). Rated power P<sub>max</sub> is given at STC: 1000 W/m², 25 °C module, air mass 1.5.'],
        m2: ['PV module', 'Modules are wired in series into a string, which adds their voltages (standard PV practice).'], m3: ['PV module', 'Last module of string 1.'],
        m4: ['PV module', 'First module of string 2.'], m5: ['PV module', 'Modules in one string should face the same way and not be shaded – one shaded module limits the whole string (common practice).'], m6: ['PV module', 'Last module of string 2.'],
        jb: ['Junction (combiner) box', 'Strings are joined in parallel, usually with fuses per string (typical). IMO’s schematic shows modules → junction box → power conditioner → transformer → incoming panel (MEPC.1/Circ.896 Figure 1). On deck it must keep water out – water ingress through cable entries was a main cause of isolator faults in the BRE fire study (land systems).'],
        dci: ['DC isolator', 'Switch-disconnector between array and power conditioner. In the BRE study of 46 UK fires caused by PV systems, DC isolators were the most common origin (16–18 incidents), mostly from poor installation – about half of those through water ingress at cable entries or mounting (BRE P100874-1006). It does not make the array dead: the cables up to it stay live in daylight.'],
        pc: ['Power conditioner (inverter)', 'Tracks the maximum power point (MPPT) and converts DC to AC. Its loss is included in IMO’s 10 % “other losses” (5 % in the power conditioner); efficiency per IEC 61683 (MEPC.1/Circ.896 2.2.1.7). Modern inverters detect falling insulation resistance and raise an alarm – BRE recommends using this. BRE also recommends mounting inverters on a fire-retardant surface (P100874-1006 4.5).'],
        tr: ['Power transformer', 'Matches the power conditioner output to the ship’s busbar (shown in MEPC.1/Circ.896 Figure 1).'],
        msb: ['Main switchboard – incoming panel', 'PV power feeds the ship’s network and reduces the load on the generators. For the EEDI, IMO counts it as a reduction in auxiliary power (category C-2, MEPC.1/Circ.896).'],
        ld: ['Ship loads', 'Hotel and auxiliary loads use the PV power first; the generators supply the rest.'],
        ess: ['Battery energy storage (optional)', 'Stores PV energy for later use. Example (search only): the car carrier EMERALD ACE (2012) combined a 160 kW solar system with lithium-ion batteries of about 2.2 MWh so the generators could stop at anchor. Battery safety: see the Li-ion guide.'],
        imd: ['DC insulation monitoring', 'Watches insulation resistance of the floating DC array to earth and alarms on a first fault (common practice for floating DC systems; inverter insulation alarms per BRE). Fault finding: see Earth Fault Hunting.'],
        mon: ['Monitoring & alarms', 'Power, string currents, inverter faults and insulation alarms shown in the PMS / IAS (typical).'] } });
  };

  // ---------- Figure 2: why the output is lower than the rating (stepper) ----------
  const FIG2 = () => { const D = ETO.D;
    const base = 300, sc = 2.4, bars = [[100, '100 kW', 'rating at STC'], [20, '20 kW', '× 0.2 sun'], [18.8, '18.8 kW', '× 0.94 heat'], [16.9, '16.9 kW', '× 0.9 losses']];
    let s = `<line class="ax" x1="60" y1="${base}" x2="800" y2="${base}"/><line class="ax" x1="60" y1="40" x2="60" y2="${base}"/>` + D.t(66, 50, 'kW', 'bs', 'start');
    bars.forEach(([v, lab, sub], i) => {
      const x = 110 + i * 165, h = v * sc;
      const col = ['#ca8a04', '#2563eb', '#dc2626', '#64748b'][i];
      s += `<g data-v="${['v0 v1 v2 v3 v4', 'v1 v2 v3 v4', 'v2 v3 v4', 'v3 v4'][i]}">` + D.hs('b' + i, `<rect x="${x}" y="${base - h}" width="110" height="${h}" rx="4" style="fill:color-mix(in srgb,${col} 30%,var(--card));stroke:${col};stroke-width:2"/>`) +
        D.t(x + 55, base - h - 10, lab, 'lb') + D.t(x + 55, base + 18, sub, 'bs') + `</g>`;
    });
    s += `<g data-v="v4"><rect x="560" y="40" width="240" height="96" rx="6" style="fill:var(--card);stroke:var(--line-2)"/>` + D.t(680, 62, 'Not in the IMO figure:', 'lb') + D.t(680, 82, 'shading by masts & cranes', 'bs') + D.t(680, 100, 'salt film, soot, dirt', 'bs') + D.t(680, 118, 'ageing, broken modules', 'bs') + `</g>`;
    return ETO.fig({ id: 'out', title: 'Why a 100 kW array gives much less than 100 kW – IMO average values (derived example)', w: 830, h: 330, minw: 640, svg: s,
      steps: [
        { t: 'Rating at STC', d: 'Module ratings are measured at the Standard Test Condition: 1000 W/m² sunlight, 25 °C module, air mass 1.5 (MEPC.1/Circ.896 2.2.1.3). This example uses an array of modules adding up to 100 kW.', show: ['v0'] },
        { t: 'Average sunlight at sea', d: 'IMO takes the average irradiance on the main global shipping routes as 200 W/m², so f<sub>rad</sub> = 200 ÷ 1000 = 0.2 (2.2.1.3). On average the array gives about one fifth of its rating: 20 kW (derived).', show: ['v1'] },
        { t: 'Hot modules', d: 'Output falls as modules get hotter. IMO takes the average module temperature as 40 °C, so L<sub>temp</sub> = f<sub>temp</sub> × (40 − 25) (2.2.1.4). With an <b>example</b> temperature coefficient of −0.40 %/K – read the real value from your module datasheet – that is −6 %: 18.8 kW (derived).', show: ['v2'] },
        { t: 'Other losses', d: 'IMO estimates other losses at 10 %: 5 % in the power conditioner plus 5 % in contacts, cables and so on (2.2.1.7): 16.9 kW average (derived). This is the kind of figure that goes into the EEDI Technical File.', show: ['v3'] },
        { t: 'What the ETO adds', d: 'Real output can be lower still: shading by masts, cranes and funnels, salt film, soot and dirt, ageing and damaged modules. Those are not in the IMO formula – they are what inspection and cleaning are for (common practice).', show: ['v4'] }],
      keys: {
        b0: ['Rating at STC', 'Sum of the module P<sub>max</sub> values at 1000 W/m², 25 °C (example: 100 kW).'],
        b1: ['Average irradiance factor', 'f<sub>rad</sub> = 0.2 from IMO’s 200 W/m² route average (MEPC.1/Circ.896).'],
        b2: ['Temperature correction', 'Example coefficient −0.40 %/K × 15 K = −6 %. Use the datasheet value.'],
        b3: ['Other losses', '10 % per MEPC.1/Circ.896 2.2.1.7 – power conditioner 5 %, other 5 %.'] } });
  };

  const S = [
    ['uses', '🚢', 'Where solar is used at sea', () =>
      TB(['Use', 'What it does', 'Notes'], [
        ['Merchant ships (top decks)', 'Part of the hotel / auxiliary load, reducing generator fuel', 'Example (search only): car carrier EMERALD ACE, 160 kW solar + about 2.2 MWh Li-ion, generators off at anchor'],
        ['Hybrid and electric vessels', 'Charges the battery system alongside shore power and generators', 'See ' + A('hybrid.html', 'Hybrid Power, Batteries &amp; Shore Power') + ' and ' + A('eship.html', 'Fully Electric Ships &amp; Charging')],
        ['Lifeboats', 'Keeps the lifeboat batteries charged', 'LSA Code 4.4.6.11 allows recharging from the ship’s supply at not more than 50 V, or by a solar battery charger'],
        ['Buoys, beacons and lanterns', 'Self-contained power for aids to navigation', 'IALA guidelines (search only) – see Navaids &amp; small systems'],
        ['Offshore units and unmanned platforms', 'Small loads: obstruction lights, instruments, telemetry', 'Typical use; see ' + A('lightingguide.html', 'Lighting Systems')]]) +
      L([
        'For the EEDI and EEXI, IMO treats a PV system as an innovative energy-efficiency technology of <b>category (C-2)</b> – a technology that generates electricity but can give full output only under limited conditions (MEPC.1/Circ.896).',
        'On a large ship, solar can only supply part of the electrical load: the average output is a small fraction of the rating (see the drawing in How a PV system works).']) + NOTE
    ],
    ['how', '☀️', 'How a PV system works', () =>
      FIG1() + FIG2() +
      L([
        '<b>Module</b>: solar cells in a glass-covered frame giving DC. <b>String</b>: modules in series. <b>Array</b>: strings in parallel (standard PV terms).',
        '<b>Junction box</b>, <b>DC isolator</b> and <b>power conditioner</b> (MPPT and DC/AC converter), then a <b>transformer</b> to the switchboard incoming panel (MEPC.1/Circ.896 Figure 1).',
        '<b>MPPT</b> (maximum power point tracking) keeps the array at the voltage where it gives most power as sunlight and temperature change (standard PV practice).',
        'Small systems (lifeboats, buoys) use a <b>charge controller</b> and a battery instead of an inverter (typical).',
        'For the EEDI, the net PV power is f<sub>eff</sub>·P<sub>AEeff</sub> = {f<sub>rad</sub> × (1 + L<sub>temp</sub>/100)} × {P<sub>max</sub> × (1 − L<sub>others</sub>/100) × N / η<sub>GEN</sub>} (MEPC.1/Circ.896 formula 1).']) + NOTE
    ],
    ['marine', '🌊', 'Marine challenges', () =>
      TB(['Challenge', 'Why it matters', 'What helps'], [
        ['Salt mist', 'Corrodes frames, connectors and junction boxes', 'Modules tested to IEC 61701 salt mist – severity 1 is the one meant for marine sites (search only); stainless or marine-grade fixings (common practice)'],
        ['Heat', 'Output falls as modules get hotter', 'IMO uses 40 °C average module temperature (MEPC.1/Circ.896); allow air flow behind modules (common practice)'],
        ['Shading', 'One shaded module limits its whole string', 'Avoid masts, cranes, funnels and antenna shadows when laying out strings (common practice); IALA notes even small shading cuts output significantly (search only)'],
        ['Soot, salt film, bird droppings', 'Less light reaches the cells', 'Regular inspection and fresh-water cleaning (common practice)'],
        ['Wind, sea and ship motion', 'Loads on frames and fixings; green water on low decks', 'Mounting designed for the location; check fixings after heavy weather (common practice)'],
        ['Walking and cargo work', 'Cracked glass and cells; crushed cables', 'Keep walkways clear of modules; protect cable runs (common practice) – ' + A('cableguide.html', 'Marine Cables &amp; Cable Installation')],
        ['Weight and fire on deckhouses', 'Extra weight and wind loading on the structure; arrays standing off a roof can channel a fire', 'BRE lists these as fire-service hazards for building roofs – the same physics applies on deck (BRE P100874-1008)']]) + NOTE
    ],
    ['dc', '⚠️', 'DC safety & firefighting', () =>
      H('Always live in daylight') + L([
        '“Parts of the system are always live while the PV modules are exposed to daylight” – opening the DC isolator or the AC breaker does <b>not</b> make the modules and the cables up to the isolator dead (BRE P100874-1008).',
        'There is a risk of electric shock if cables are cut or damaged by fire, and PV strings can produce very high DC voltage (BRE P100874-1008).',
        'Opening an isolator enclosure can expose you to live DC, because the cables upstream often cannot be isolated (BRE P100874-1006).']) +
      H('Where PV fires start (BRE study of 46 UK fires caused by PV systems – land systems)') + TB(['Component', 'Incidents'], [
        ['DC isolators', '16 – 18'], ['DC connectors', '4 – 10'], ['Inverters', '6 – 7'], ['DC cables', '1 – 4'], ['PV modules', '1 – 2']]) +
      L(['About 36 % were put down to poor installation, 12 % to faulty products and 5 % to design errors (BRE P100874-1008).',
        '<b>Never mix connector halves</b> of different types or makers – guidance is clear on this (BRE P100874-1006 4.4).']) +
      H('For the ETO (common practice, based on the BRE findings)') + L([
        'Know where every DC isolator, AC breaker and inverter is, and mark them – in 3 of 6 spreading fires BRE reports crews were slowed by isolators that were hard to reach or by not knowing how to isolate the system (BRE P100874-1008).',
        'To work on the DC side: open the AC breaker and the DC isolator, then cover the modules or work at night, prove dead with a meter rated for the DC voltage, and follow the permit system – ' + A('safety.html', 'Electrical Safety &amp; Isolation') + '.',
        'In a fire: tell the fire team the array stays live in daylight, keep the cables and modules out of hose streams where possible, and follow the ship’s fire plan – ' + A('firedet.html', 'Fire Detection – Ships') + '.',
        'Check DC isolators and junction boxes for water ingress and loose terminals – the most common BRE fire origins.']) + NOTE
    ],
    ['rules', '📜', 'Rules & class', () =>
      TB(['Document', 'What it covers'], [
        ['IMO MEPC.1/Circ.896 (2021)', 'PV as an EEDI / EEXI technology, category (C-2); calculation method (200 W/m² route average, 40 °C module, 10 % other losses); what goes into the EEDI Technical File; check of the configuration before final verification at sea trial'],
        ['IEC 61215 / IEC 61646', 'Module design qualification – crystalline / thin-film (named in MEPC.1/Circ.896)'],
        ['IEC 61683', 'Power conditioner efficiency measurement (named in MEPC.1/Circ.896)'],
        ['IEC 61701 (search only)', 'Salt mist corrosion testing of PV modules'],
        ['LSA Code 4.4.6.11', 'Lifeboat batteries may be recharged by a solar battery charger'],
        ['ABS Hybrid Electric Power Systems (2024, search only)', 'Class requirements for wind and solar PV generation integrated in hybrid systems'],
        ['IALA guidelines (search only)', 'Solar modules in a marine environment (2022); power sources for aids to navigation']]) +
      L([
        'No IMO convention or IACS unified requirement specific to shipboard solar PV was found for this page. Check with the class society which rules apply to a PV installation on your ship.',
        'The PV system connects to the ship’s electrical installation, so the general class and SOLAS electrical rules apply on the AC side – ' + A('solasel.html', 'SOLAS Electrical Rules') + '.',
        'Energy-efficiency rules (EEXI, CII, SEEMP): ' + A('energyeff.html', 'SEEMP &amp; Energy Efficiency') + '.']) + NOTE
    ],
    ['navaid', '🛟', 'Navaids & small systems', () =>
      L([
        '<b>Lifeboats</b>: the LSA Code allows recharging lifeboat batteries from the ship’s supply at not more than 50 V, disconnectable at the embarkation station, or by a solar battery charger (LSA Code 4.4.6.11). See ' + A('lsadavit.html', 'Lifeboat &amp; Rescue Boat Launching') + '.',
        '<b>Buoys and beacons</b>: a small PV module, charge controller and battery power the lantern. IALA publishes guidelines on power sources for aids to navigation and, since 2022, on solar modules for a marine environment (search only).',
        '<b>Size for the worst month</b>, not the average: the battery must carry the light through days with little sun (typical design practice).',
        '<b>Obstruction and helideck-area lights</b> on offshore structures are sometimes solar self-contained units (typical) – ' + A('lightingguide.html', 'Lighting Systems') + ', ' + A('helideck.html', 'Helideck Lighting &amp; Monitoring') + '.']) +
      H('Checks on small solar units (common practice)') + L([
        'Module glass clean and not shaded; no cracks.',
        'Charge controller indicators normal; battery voltage at the expected level after a sunny day.',
        'Lantern works on the night test; photocell switching correct.',
        'Battery age and condition per the maker – ' + A('upsguide.html', 'Battery &amp; UPS Systems') + '.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & faults', () =>
      TB(['Interval (typical)', 'Task'], [
        ['Weekly / daily', 'Output and alarms in the PMS / IAS; compare with weather'],
        ['Monthly', 'Look at modules for cracks, soiling and shading; clean with fresh water as needed'],
        ['3-monthly', 'Junction boxes and DC isolators: water ingress, corrosion, loose glands; connectors not damaged or mixed'],
        ['Yearly', 'String voltages and currents compared with each other; DC insulation resistance; thermography of junction boxes and inverter terminals under load'],
        ['After heavy weather', 'Frames, fixings and cable runs']]) +
      L(['Intervals are common practice – follow the maker and the company PMS. BRE points to BS EN 62446-1 for testing, documentation and maintenance of PV systems (P100874-1006 4.6).']) +
      TB(['Symptom', 'Likely causes', 'Checks / actions'], [
        ['Output low in good sun', 'Soiling, shading, failed string fuse, inverter derating', 'Clean, compare string currents, check fuses and inverter log'],
        ['One string current low or zero', 'Blown fuse, open connector, damaged module or cable', 'Isolate, check the fuse and connectors, measure the string'],
        ['Insulation alarm on the DC side', 'Water in a junction box or connector, damaged cable', 'Find it – ' + A('earthfault.html', 'Earth Fault Hunting') + '; ' + A('irtesting.html', 'Insulation Resistance Testing')],
        ['Inverter trips', 'Grid voltage or frequency out of its window, overtemperature, insulation fault', 'Read the inverter fault code; follow the maker'],
        ['Hot spot on a module or terminal', 'Cell damage, bypass diode, loose connection', 'Thermography – ' + A('condition.html', 'Thermography &amp; Condition Monitoring')]]) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'The parts from module to switchboard, and where every isolator is.',
        'That the array and its cables stay live in daylight, whatever is switched off.',
        'Why average output at sea is a small part of the rating (IMO uses 200 W/m² against 1000 W/m² at STC).',
        'How to compare string currents to find a faulty string.',
        'How the DC insulation monitoring works and how to hunt an earth fault on the DC side.',
        'The cleaning, inspection and connector rules – never mix connector makes.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>Documents used to check the facts on this page. MEPC.1/Circ.896, the LSA Code and the BRE reports were read for this page. The BRE reports study land (building) PV systems; they are used here for the electrical and fire behaviour of PV equipment, which is the same at sea. Items marked “search only” were seen in search results but not read in full – check them before relying on them. The IEC standards are named as IMO and search results cite them; their texts were not read. Links open in a new tab; pages can move or change.</p>' + sourceList(SRC)
    ]
  ];
  ETO.page({
    title: 'Solar PV on Ships & Offshore (Guide)', icon: '☀️', accent: '#ca8a04',
    subtitle: 'Solar photovoltaic power at sea for the ETO: where it is used, how a PV system connects to the switchboard, why output at sea is a fraction of the rating, marine challenges, DC safety and firefighting, rules (IMO EEDI category C-2, LSA Code), navaids and small systems, maintenance and faults.',
    refs: ['MEPC.1/Circ.896', 'LSA Code 4.4.6.11', 'BRE fire & PV reports'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
