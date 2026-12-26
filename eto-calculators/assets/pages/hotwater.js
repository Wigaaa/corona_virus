(function () {
  const { stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const NOTE = '<p>Summary for orientation only. The ship’s approved drawings, the flag State and class rules, the company’s water safety / Legionella procedures and the maker’s manuals always govern.</p>';
  const AR = (pts, p) => `<polyline class="ar" data-p="${p}" points="${pts}" marker-end="url(#ah)"/>`;

  // ---------- Figure 1: hot water circulation loop ----------
  const FIG1 = () => { const D = ETO.D;
    const O = [[320, 'Shower', 'o1'], [470, 'Wash basin', 'o2'], [620, 'Pantry sink', 'o3']];
    let s =
      D.box(40, 110, 170, 70, 'Calorifier', 'immersion heater', 'cal', 'h') +
      AR('80,272 80,182', 'c') + D.t(88, 264, 'cold feed', 'bs', 'start') +
      D.w('210,130 700,130 700,230', 'f') + D.t(255, 122, 'flow', 'bs');
    O.forEach(([x, lab, k]) => { s += D.dot(x, 130) + AR(`${x},130 ${x},88`, 'f') + D.box(x - 60, 40, 120, 46, lab, 'outlet', k, 'f'); });
    s += AR('700,230 527,230', 'r') + D.box(395, 208, 130, 44, 'Circ. pump', 'keeps water moving', 'pmp', 'r') +
      AR('395,230 160,230 160,182', 'r') + D.t(600, 222, 'return', 'bs');
    return ETO.fig({ id: 'loop', title: 'Hot water circulation loop (simplified – tap a part)', w: 760, h: 290, minw: 620, svg: s,
      steps: [
        { t: 'Heat', d: 'The calorifier stores hot water, heated by an immersion heater. Storage temperature is set by the thermostat.', live: ['h', 'c'] },
        { t: 'Flow', d: 'Hot water flows out along the flow pipe to the outlets – showers, wash basins, pantry and galley sinks.', live: ['h', 'c', 'f'] },
        { t: 'Return', d: 'The circulating pump returns the water to the calorifier, so the pipes stay hot and the water does not stand still. A stopped pump or an un-insulated return lets the loop cool into the range where Legionella grows.', live: ['h', 'c', 'f', 'r'] }],
      keys: {
        cal: ['Calorifier', 'An insulated storage tank with an immersion heater. MGN 481 says calorifiers and hot water pipes in crew accommodation should be lagged where needed to protect the crew.'],
        o1: ['Shower', 'Shower heads make a fine spray that can be breathed in – the usual route for Legionella. Clean and descale them; flush little-used showers.'],
        o2: ['Wash basin', 'Little-used outlets become “dead legs” where water stands. Flush them regularly as the company procedure says.'],
        o3: ['Pantry sink', 'HSE land guidance checks temperatures at “sentinel” outlets – the nearest to and furthest from the calorifier.'],
        pmp: ['Circulating pump', 'Keeps hot water moving round the loop. If it stops, the loop cools down. Check it runs and that its starter / supply is healthy.'] } }); };

  // ---------- Figure 2: immersion heater control ----------
  const FIG2 = () => { const D = ETO.D;
    const s =
      D.t(24, 92, 'L', 'bs', 'start') + D.w('20,100 60,100', 'a') + D.hbrk(60, 120, 100, 'mcb', 'mcb') + D.w('120,100 160,100', 'a') +
      D.box(160, 76, 110, 48, 'Contactor', 'switches the heater', 'con', 'a') + D.w('270,100 300,100', 'a') +
      D.box(300, 76, 120, 48, 'Thermostat', 'set temperature', 'th', 't') + D.w('420,100 450,100', 't') +
      D.box(450, 76, 130, 48, 'Safety cut-out', 'high limit', 'sco', 'b') + D.w('580,100 655,100 655,120', 'b') +
      D.box(590, 120, 130, 60, 'Immersion heater', 'in the calorifier', 'el', 'b') +
      D.w('655,180 655,210 20,210', 'b') + D.t(24, 202, 'N', 'bs', 'start') +
      D.hs('pe', D.w('720,150 745,150 745,170') + D.earth(745, 170)) + D.t(742, 142, 'PE', 'bs', 'end');
    return ETO.fig({ id: 'imm', title: 'Immersion heater control circuit (simplified – tap a part)', w: 760, h: 240, minw: 600, svg: s,
      steps: [
        { t: 'Heating', d: 'Breaker and contactor closed, thermostat calling for heat, safety cut-out healthy: current flows through the heater.', live: ['a', 't', 'b'] },
        { t: 'Up to temperature', d: 'The water reaches the set point and the thermostat opens. The heater stops until the water cools again.', live: ['a'], open: ['t', 'b'] },
        { t: 'Overheat', d: 'If the thermostat sticks closed, the water keeps heating until the safety cut-out trips. A non-self-resetting cut-out stays off until reset by hand – find out why before resetting.', live: ['a', 't'], open: ['b'] }],
      keys: {
        mcb: ['Circuit breaker', 'Protects the circuit. On an insulated (IT) ship system a single heater-to-earth fault does not trip it – it shows on the earth-fault monitor instead.'],
        con: ['Contactor', 'On larger heaters the thermostat switches a contactor rather than the full heater current. Burnt contacts give no heat, or welded contacts give no control.'],
        th: ['Thermostat', 'Holds the storage temperature. Its set point is part of the Legionella control – do not turn it down to save power without the company procedure allowing it.'],
        sco: ['Safety cut-out', 'An over-temperature limit independent of the thermostat. Storage water heater standards (IEC 60335-2-21) call for thermal cut-outs; national rules may require a non-self-resetting type.'],
        el: ['Immersion heater', 'Resistance wire in magnesium oxide (MgO) inside a metal sheath. MgO absorbs moisture, so a heater left standing can show low insulation.'],
        pe: ['Protective earth', 'Sheath and calorifier are earthed. Insulation resistance is measured from the heater conductors to earth.'] } }); };

  const SRC = [
    ['UK MCA – MGN 481 (M) Amendment 1, MLC 2006 crew accommodation: lagging calorifiers and hot water pipes (5.3), heating systems (6.1–6.6), air-conditioning (8)', 'https://assets.publishing.service.gov.uk/media/5aba5692e5274a1aa2d4188e/MGN_481_Amd_1_final.pdf'],
    ['UK MCA – MGN 38 (M+F), contamination of ships’ air conditioning systems by Legionella bacteria (an Amendment 1 also exists)', 'https://assets.publishing.service.gov.uk/media/5ece1cb7e90e0754dbf67b76/mgn038.pdf'],
    ['UK MCA – MSN 1889 (M+F) Amendment 4, biological agents regulations: owners must assess the risks of exposure to biological agents', 'https://assets.publishing.service.gov.uk/media/66a24d6ba3c2a28abb50d72d/MSN_1889__M+F__Amd_4_Health_and_safety_at_work_biological_agents_FINAL.pdf'],
    ['WHO – Guide to ship sanitation, 3rd edition (from search results; host not reachable here)', 'https://www.who.int/publications/i/item/9789241546690'],
    ['UK HSE – hot and cold water systems: store hot water at 60 °C or above, distribute at 50 °C or above, cold below 20 °C; flushing and shower head cleaning (land guidance; from search results)', 'https://www.hse.gov.uk/legionnaires/things-to-consider.htm'],
    ['US CDC – controlling Legionella in potable water systems (from search results)', 'https://www.cdc.gov/control-legionella/php/toolkit/potable-water-systems-module.html'],
    ['IEC 60335-2-21 – storage water heaters (preview; from search results)', 'https://webstore.iec.ch/p-preview/info_iec60335-2-21%7Bed5.0%7Db.pdf']];

  const S = [
    ['overview', '♨️', 'Overview', () =>
      '<p>Hot water and accommodation heating are hotel systems, but they carry a health risk: <b>Legionella</b> bacteria grow in water that stands lukewarm, and people catch Legionnaires’ disease by breathing in fine spray – from showers, for example. Keeping hot water hot, cold water cold and water moving is the main control.</p>' +
      TB(['System', 'Main parts', 'ETO interest'], [
        ['Domestic hot water', 'Calorifier, immersion heater, circulating pump, outlets', 'Heater circuit, thermostat and cut-out, pump starter'],
        ['Legionella control', 'Temperatures, flushing, cleaning, sampling', 'Temperatures depend on the heater and pump working'],
        ['Accommodation heating', 'Electric heaters, heating elements in air-handling units', 'Heater circuits, controls, insulation resistance']]) +
      L([
        'Drinking water production and treatment: ' + A('watermaker.html', 'Fresh Water Maker') + '.',
        'Air conditioning plant: ' + A('chiller.html', 'Chiller &amp; Refrigeration Plant') + '.']) + NOTE
    ],
    ['calorifier', '🛢️', 'Calorifiers & immersion heaters', () =>
      `<p>🧊 A calorifier cut open, with heater, both thermostats, low water probe and control panel: ${A('calorifier3d.html', 'Hot Water Calorifier 3D Model')}.</p>` +
      FIG1() +
      L([
        'A calorifier is an insulated hot water storage tank. This guide covers calorifiers heated by electric immersion heaters.',
        'A circulating pump keeps hot water moving round the flow and return pipes so that it is hot at the outlets.',
        'MGN 481 says calorifiers and hot water pipes in crew accommodation should be lagged where needed to protect the crew, and cold pipes lagged where needed to prevent condensation.',
        'Some national versions of the storage water heater standard also call for a temperature relief valve on closed heaters – know which relief valves your calorifier has and where they are.']) + NOTE
    ],
    ['control', '🌡️', 'Temperature control & safety cut-outs', () =>
      FIG2() +
      L([
        'The thermostat holds the storage temperature; the safety cut-out is an independent high limit if the thermostat fails.',
        'Storage water heater safety standards (IEC 60335-2-21) require thermal cut-outs; some national versions require a non-self-resetting cut-out in addition to the thermostat.',
        'A tripped cut-out means the water got too hot. Check the thermostat and contactor before resetting it.',
        'Hot water at storage temperature can scald – take care when flushing outlets at full temperature.',
        'The heating element is like a galley element – see ' + A('galley.html', 'Galley Equipment') + ' for MgO elements and insulation resistance.']) + NOTE
    ],
    ['legionella', '🦠', 'Legionella control', () =>
      TB(['Control', 'Widely used target (check your company procedure)'], [
        ['Hot water storage (calorifier)', '60 °C or above'],
        ['Hot water at outlets / in circulation', '50 °C or above (HSE: within one minute of running)'],
        ['Cold water', 'Below 20 °C where possible – tanks against the hull (skin tanks) may not keep water this cool'],
        ['Little-used outlets', 'Flush regularly, without making spray'],
        ['Shower heads and hoses', 'Dismantle, clean and descale – HSE says quarterly or as the risk assessment says'],
        ['Dead legs', 'Remove pipes where water stands, or flush them']]) +
      L([
        'These figures come from UK HSE land guidance and are repeated by US CDC; the WHO Guide to ship sanitation is the international reference for ships. Your company water safety plan sets the actual values and checks.',
        'CDC gives 25 °C to 45 °C as the range most favourable to Legionella, with growth possible from about 20 °C. MGN 38 notes it flourishes in stagnant water and sludge.',
        'Air conditioning is a risk too: MGN 38 points to air intakes, filters, cooler condensate sumps, spray humidifiers and wet insulation. It recommends weekly filter inspection and cleaning of the system at intervals of not more than 3 months.',
        'UK owners must assess the risk from biological agents (MSN 1889); MSN 1889 points to MGN 38 for air conditioning.',
        'Sampling and laboratory tests follow the company procedure – see the testing line in ' + A('watermaker.html', 'Fresh Water Maker') + '.']) + NOTE
    ],
    ['heating', '🔥', 'Accommodation heating', () =>
      L([
        'MGN 481: where a heating system is required it should be by hot water, warm air, electricity, steam or equivalent – but steam should not be used for heat transmission within the accommodation.',
        'The heating should keep the accommodation at a satisfactory temperature for the weather and climate of the ship’s trade, and be in operation whenever seafarers live or work on board and conditions require it.',
        'Radiators and other heaters should have a means of switching on and off or varying the temperature, and be placed and shielded to avoid fire, danger or discomfort.',
        'Heating should not be affected by propelling machinery, steering gear, deck machinery, calorifiers or cooking appliances.',
        'For electric heating elements in air-handling units, check the maker’s drawing for the interlocks and cut-outs fitted.']) + NOTE
    ],
    ['rules', '📜', 'Rules & guidance', () =>
      TB(['Topic', 'Source'], [
        ['Lagging of calorifiers, hot and cold water pipes in crew accommodation', 'MGN 481 Amd 1, 5.3 (MLC 2006 Reg. 3.1)'],
        ['Heating medium, capacity, control, operation and shielding', 'MGN 481 Amd 1, 6.1–6.6'],
        ['Air-conditioning temperature, humidity, cleaning and disinfection', 'MGN 481 Amd 1, 8.1'],
        ['Legionella in air conditioning – danger areas and counter measures', 'MGN 38 (M+F)'],
        ['Risk assessment for biological agents', 'MSN 1889 (M+F) Amd 4'],
        ['Ship water quality and sanitation', 'WHO Guide to ship sanitation (3rd ed.)'],
        ['Storage water heater safety', 'IEC 60335-2-21']]) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'Where the calorifiers, immersion heaters, circulating pumps and their starters are, and which switchboard feeds them.',
        'The thermostat set point and why it must not be lowered without the company procedure allowing it.',
        'How to test an immersion heater: resistance of each element, insulation resistance to earth, current per phase.',
        'That a stopped circulating pump or failed heater is a health issue, not just a comfort issue – report it.',
        'Which accommodation heaters and AHU elements are fitted, and their interlocks and cut-outs.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & tests', () =>
      TB(['Check', 'Notes'], [
        ['Calorifier and return temperatures', 'Record as the water safety plan says'],
        ['Immersion heater', 'Element resistance, insulation resistance, current balance, terminal tightness'],
        ['Thermostat and safety cut-out', 'Set point and trip test as the maker says'],
        ['Circulating pump', 'Running, no noise, starter and overload healthy'],
        ['Little-used outlets and shower heads', 'Flushing and descaling as the company procedure says'],
        ['AC filters and cooler sumps (MGN 38)', 'Filters inspected weekly; system cleaned at intervals of not more than 3 months'],
        ['Cabin and AHU heaters', 'Guards, thermostats, cut-outs, insulation resistance']]) +
      L(['Plan the jobs in the PMS – see ' + A('maintenance.html', 'Preventive Maintenance &amp; Spares') + '. Insulation testing: ' + A('irtesting.html', 'Insulation Resistance Testing') + '.']) + NOTE
    ],
    ['trouble', '🧰', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely causes', 'Check'], [
        ['No hot water anywhere', 'Heater breaker tripped, contactor, thermostat, safety cut-out tripped, heater open circuit', 'Supply, cut-out state, element resistance'],
        ['Hot near calorifier, cold at far outlets', 'Circulating pump stopped, air lock, valve closed', 'Pump running, return temperature, valves'],
        ['Breaker trips when heater switches on', 'Element short or element-to-earth fault', 'Element resistance, insulation resistance'],
        ['Earth fault alarm when heater is on', 'Damp or failed element insulation', 'Isolate each element and test insulation'],
        ['Safety cut-out keeps tripping', 'Thermostat stuck or set too high, contactor welded', 'Thermostat, contactor contacts'],
        ['Slow heating', 'One element or phase open', 'Current per phase, element resistance']]) +
      L(['General method: ' + A('troubleshoot.html', 'Troubleshooting Assistant') + '. Earth faults: ' + A('earthfault.html', 'Earth Fault Hunting') + '.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>Notices, guidance and standards used to check the facts on this page. Links open in a new tab; pages can move or change.</p>' + sourceList(SRC)
    ]
  ];
  ETO.page({
    title: 'Hot Water, Heating & Legionella (Guide)', icon: '♨️', accent: '#b45309',
    subtitle: 'Domestic hot water and accommodation heating for the ETO: calorifiers and immersion heaters, thermostats and safety cut-outs, Legionella control in water and air-conditioning systems, accommodation heating, maintenance and troubleshooting.',
    refs: ['MGN 481', 'MGN 38', 'IEC 60335-2-21'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
