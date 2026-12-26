(function () {
  const { stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const NOTE = '<p>Summary for orientation only. The maker’s manuals, the ship’s approved drawings, the flag State and class rules always govern. Never work inside a galley appliance until it is isolated, locked off and proved dead – see ' + A('safety.html', 'Electrical Safety &amp; Isolation') + '.</p>';
  const SG = (pts, p) => `<polyline class="ar dash" data-p="${p}" points="${pts}" marker-end="url(#ah)"/>`;

  // ---------- Figure 1: galley supply and what switches it off ----------
  const FIG1 = () => { const D = ETO.D;
    const L5 = [[100, 'r', 'rb', 'Range', 'hob / plates', 'rng'], [230, 'o', 'ob', 'Oven', 'convection / combi', 'ovn'], [360, 'd', 'db', 'Dishwasher', 'wash & rinse heaters', 'dsh'], [490, 'f', 'fb', 'Deep-fat fryer', 'oil bath', 'fry']];
    let s = D.bus(40, 700, 70, 'g', 'Galley distribution board') +
      D.brk(680, 24, 70, 'inc', 'inc', 'g') + D.t(668, 30, 'from MSB', 'bs', 'end');
    L5.forEach(([x, p, b, lab, sub, k]) => { s += D.dot(x, 70) + D.brk(x, 70, 150, b + 'k', b, p) + D.box(x - 60, 150, 120, 50, lab, sub, k, p); });
    s += D.dot(620, 70) + D.brk(620, 70, 160, 'xbk', 'xb', 'fn') + D.mot(620, 176, 'Exhaust fan', 'fan', 'fn') +
      D.box(430, 240, 120, 44, 'Extinguishing', 'fryer system', 'ext', 'x') +
      SG('550,262 572,262 572,110 502,110', 'x') +
      D.box(290, 240, 120, 44, 'Alarm', 'in the galley', 'alm', 'x') + SG('430,262 412,262', 'x') +
      D.box(596, 240, 130, 44, 'Fan stop', 'from within galley', 'stop', 's') +
      SG('726,262 744,262 744,110 632,110', 's');
    return ETO.fig({ id: 'gsl', title: 'Galley supply and what switches it off in a fire (simplified)', w: 760, h: 300, minw: 620, svg: s,
      steps: [
        { t: 'Normal', d: 'The galley distribution board, fed from the main switchboard, supplies each appliance through its own breaker. The exhaust fan draws fumes and grease-laden air through the hood and duct.', live: ['g', 'r', 'o', 'd', 'f', 'fn'] },
        { t: 'Fryer fire', d: 'The fryer’s fire-extinguishing system is released (automatically or by hand). Its power is shut off automatically and an alarm sounds in the galley – both are required by SOLAS II-2/10.6.4.', live: ['g', 'r', 'o', 'd', 'fn', 'x'], open: ['fb'] },
        { t: 'Exhaust fan stopped', d: 'The exhaust fan is stopped with the control operable from within the galley, so it no longer feeds air to a fire in the duct. The automatic fire dampers in the duct close and the duct’s fixed extinguishing system can be used.', live: ['g', 'r', 'o', 'd', 'x', 's'], open: ['fb', 'xb'] }],
      keys: {
        inc: ['Incoming feeder', 'From the main switchboard. The galley is a non-essential consumer that the PMS can shed on generator overload – see the PMS guide.'],
        rng: ['Range', 'Hob plates or solid tops with heating elements, each controlled by an energy regulator or thermostat.'],
        ovn: ['Oven', 'Convection and combination (steam) ovens: heating elements, fan motor, controller and door switch.'],
        dsh: ['Dishwasher', 'Wash-tank and rinse heaters, wash and rinse pumps, controller. Water and heat make it a common earth-fault source.'],
        fry: ['Deep-fat fryer', 'Needs a fire-extinguishing system, primary and backup thermostat with failure alarm, and automatic power shut-off when the extinguishing system operates.'],
        fan: ['Exhaust fan', 'Removes fumes and grease-laden air. Must be able to be shut off from within the galley where the duct passes through accommodation.'],
        ext: ['Fryer extinguishing system', 'Tested to an international standard – IMO refers to ISO 15371. Manual controls must be clearly labelled.'],
        alm: ['Galley alarm', 'Indicates operation of the fryer extinguishing system in the galley where the fryer is installed.'],
        stop: ['Fan stop', 'Operable from within the galley. On passenger ships with more than 36 passengers the remote controls for fans, dampers and the duct extinguishing system are close to the galley entrance.'] } }); };

  // ---------- Figure 2: one heating-element circuit ----------
  const FIG2 = () => { const D = ETO.D;
    const s =
      D.t(24, 92, 'L', 'bs', 'start') + D.w('20,100 60,100') + D.hbrk(60, 120, 100, 'mcb', 'mcb') + D.w('120,100 160,100') +
      D.box(160, 76, 110, 48, 'Contactor', 'switches the load', 'con') + D.w('270,100 300,100') +
      D.box(300, 76, 120, 48, 'Thermostat', 'controls temperature', 'th') + D.w('420,100 450,100') +
      D.box(450, 76, 130, 48, 'Safety cut-out', 'high limit', 'sco') + D.w('580,100 655,100 655,120') +
      D.box(600, 120, 110, 60, 'Element', 'MgO insulated', 'el') +
      D.w('655,180 655,210 20,210') + D.t(24, 202, 'N', 'bs', 'start') +
      D.hs('pe', D.w('710,150 740,150 740,170') + D.earth(740, 170)) + D.t(736, 142, 'PE', 'bs', 'end');
    return ETO.fig({ id: 'elem', title: 'A galley heating-element circuit – tap a part', w: 760, h: 240, minw: 600, svg: s,
      keys: {
        mcb: ['Circuit breaker', 'Protects the circuit. A shorted element trips it. On an insulated (IT) ship system a single element-to-earth fault does not trip the breaker – it shows on the earth-fault monitor instead.'],
        con: ['Contactor', 'On larger appliances the thermostat often switches a contactor rather than the full element current. Worn or burnt contacts give no heat or overheating.'],
        th: ['Thermostat', 'Holds the set temperature. On a deep-fat fryer SOLAS requires a primary and a backup thermostat, with an alarm if either fails.'],
        sco: ['Safety cut-out', 'An over-temperature limit that cuts the element if the thermostat fails. Find out why it tripped before resetting it. In one reported fryer fire the cut-outs had not operated.'],
        el: ['Heating element', 'Resistance wire in magnesium oxide (MgO) powder inside a metal sheath. MgO absorbs moisture, so an element left standing can show low insulation resistance until it is dried out.'],
        pe: ['Protective earth', 'The sheath and appliance frame are earthed. Insulation resistance is measured from the element conductors to the sheath / earth.'] } }); };

  const SRC = [
    ['UK MCA – MSIS 12 chapter 7 (instructions for surveyors, fire protection): 7.3.8 exhaust ducts from galley ranges, 7.3.9 deep-fat cooking equipment (SOLAS II-2/10.6.4), IACS UI SC106 and SC118', 'https://assets.publishing.service.gov.uk/media/5e5fcea4d3bf7f1087f194b3/msis012ch7rev1012.pdf'],
    ['UK MCA – MSN 1900 (M), The Merchant Shipping (Fire Protection) Regulations 2023, Annex B: para 6.42 deep-fat cooking equipment; galley extinguishers and fire blankets (Class I ships)', 'https://assets.publishing.service.gov.uk/government/uploads/system/uploads/attachment_data/file/1091125/Annex_B-_MSN_1900.pdf'],
    ['UK MCA – MSN 1667 (M) Amendment 1, Schedule 3 para 3.4: exhaust ducts from galley ranges (grease trap, fire dampers, fan shut-off, fixed extinguishing, inspection hatches)', 'https://www.legislation.gov.uk/uksi/2023/568/pdfs/uksiod_20230568_en_003.pdf'],
    ['IMO – MSC.1/Circ.1433, unified interpretations of SOLAS II-2/10.6.4 and FSS Code chapter 9 (Traficom copy)', 'https://www.traficom.fi/files/media/regulation/22674-MSC_1-Circ_1433_-_Tulkinta_II-2_10_6_4_ja_FSS_Code_Ch_9.pdf'],
    ['ISO 15371 – Ships and marine technology: fire-extinguishing systems for protection of galley cooking equipment (BSI listing)', 'https://knowledge.bsigroup.com/products/ships-and-marine-technology-fire-extinguishing-systems-for-protection-of-galley-cooking-equipment-1'],
    ['ISO 9943 – Ships and marine technology: ventilation and air-treatment of galleys and pantries with cooking appliances', 'https://www.iso.org/standard/43036.html'],
    ['IEC 60335-2-36 – commercial electric cooking ranges, ovens, hobs and hob elements (IEC webstore)', 'https://webstore.iec.ch/publication/67835'],
    ['Intertek – list of IEC 60335-2 parts (includes 2-37 commercial deep fat fryers and 2-58 commercial dishwashing machines)', 'https://intertek.com/appliances/iec-60335-2'],
    ['IMCA safety flash 06/17 – fire in the deep fat fryer', 'https://www.imca-int.com/resources/safety/safety-flashes/0617-fire-in-the-deep-fat-fryer/'],
    ['Tempco – preventing moisture failure in MgO-insulated heaters', 'https://www.tempco.com/wp-content/uploads/2026/03/DE14.PreventingMoistureFailure.pdf']];

  const S = [
    ['overview', '🍳', 'Overview', () =>
      '<p>The galley is a <b>service space</b> full of high-power heating loads, water, grease and hot oil. For the ETO it means heating elements and their controls, frequent earth faults, and fire-safety systems that interlock with the electrical supply.</p>' +
      TB(['Equipment', 'Electrical parts', 'Standard (commercial appliances)'], [
        ['Range / hob', 'Plate or solid-top elements, energy regulators or thermostats', 'IEC 60335-2-36'],
        ['Oven (convection, combi)', 'Elements, fan motor, steam generator (combi), controller, door switch', 'IEC 60335-2-36'],
        ['Deep-fat fryer', 'Elements, primary and backup thermostat, safety cut-out, interlock with the extinguishing system', 'IEC 60335-2-37'],
        ['Dishwasher', 'Wash and rinse heaters, pumps, level and temperature controls', 'IEC 60335-2-58'],
        ['Extract hood and fan', 'Fan motor and starter, fire dampers, fan stop in the galley', 'ISO 9943 (ventilation)']]) +
      L(['Galley chillers and cold rooms: ' + A('chiller.html', 'Chiller &amp; Refrigeration Plant') + '.']) + NOTE
    ],
    ['supply', '🔌', 'Power supply & distribution', () =>
      FIG1() +
      L([
        'The galley is normally fed from its own distribution board on the main switchboard, with a breaker for each appliance.',
        'It is a non-essential consumer: on generator overload the PMS sheds it early – see ' + A('pmsguide.html', 'Power Management System') + '.',
        'Ship systems are usually insulated (IT). An element or dishwasher earth fault does not trip a breaker; it shows as a low-insulation alarm – see ' + A('earthfault.html', 'Earth Fault Hunting') + '.',
        'Many large appliances are three-phase. Check that all three element groups draw current – a lost group gives slow heating, not a trip.']) + NOTE
    ],
    ['elements', '🔥', 'Heating elements & controls', () =>
      FIG2() +
      TB(['Part', 'Job', 'Typical faults'], [
        ['Element', 'Turns current into heat', 'Open circuit (no heat), low insulation from moisture, short to sheath'],
        ['Thermostat / energy regulator', 'Holds the temperature or power level', 'Stuck contacts, drifted setting, broken capillary'],
        ['Safety cut-out', 'Over-temperature limit, cuts the element', 'Tripped – find the cause before reset; may not operate if faulty'],
        ['Contactor', 'Switches the element current', 'Burnt contacts, open coil'],
        ['Fryer backup thermostat + alarm', 'Required by SOLAS on deep-fat cooking equipment', 'Alarm if either thermostat fails']]) +
      L([
        'MgO-insulated elements absorb moisture when they stand unused or after cleaning. A low insulation reading may recover once the element is dried at reduced power – follow the maker’s instructions.',
        'Measure element resistance cold and compare with the nameplate power: R = U² / P.',
        'Measure insulation resistance with the appliance isolated – see ' + A('irtesting.html', 'Insulation Resistance Testing') + '.']) + NOTE
    ],
    ['fire', '🧯', 'Galley fire safety', () =>
      '<p><b>Deep-fat cooking equipment</b> (SOLAS II-2/10.6.4, installed after 1 July 2002) must be fitted with:</p>' +
      TB(['Item', 'Requirement'], [
        ['Extinguishing system', 'An automatic or manual fire-extinguishing system tested to an international standard (IMO refers to ISO 15371)'],
        ['Thermostats', 'A primary and backup thermostat with an alarm to alert the operator if either thermostat fails'],
        ['Power shut-off', 'Arrangements for automatically shutting off the electrical power when the extinguishing system operates'],
        ['Alarm', 'An alarm in the galley indicating operation of the extinguishing system'],
        ['Manual controls', 'Controls for manual operation, clearly labelled for ready use by the crew']]) +
      '<p><b>Exhaust ducts from galley ranges</b> passing through accommodation or spaces with combustible materials (UK text of SOLAS II-2/9.7.5) must have:</p>' +
      L([
        'A grease trap that can easily be removed for cleaning.',
        'An automatic fail-safe fire damper at the lower end of the duct (and at the upper end on ships built on or after 1 October 1994).',
        'Arrangements, operable from within the galley, for shutting off the exhaust fan.',
        'A fixed means of extinguishing a fire within the duct (CO₂ or water spray).',
        'Hatches for inspection and cleaning (newer ships and larger passenger ships).',
        'In an IMCA-reported fryer fire the thermostat was set to a maximum of 210 °C and the thermal fuses, which should have cut out at 246 °C and 275 °C, did not operate.',
        'Fire detection in the galley: ' + A('firedet.html', 'Fire Detection – Ships') + '.']) + NOTE
    ],
    ['rules', '📜', 'Rules & standards', () =>
      TB(['Rule / standard', 'What it covers'], [
        ['SOLAS II-2/10.6.4', 'Deep-fat cooking equipment: extinguishing, thermostats, power shut-off, alarm, manual controls'],
        ['SOLAS II-2/9.7.5', 'Exhaust ducts from galley ranges: “A” class, grease trap, fire dampers, fan stop, fixed extinguishing'],
        ['IACS UI SC106 / SC118', 'When the duct requirements apply; galley duct fire dampers need not pass the A.754(18) fire test but must be steel and stop the draught'],
        ['MSC.1/Circ.1433', 'Unified interpretations of II-2/10.6.4 and FSS Code chapter 9'],
        ['ISO 15371', 'Fire-extinguishing systems for galley cooking equipment'],
        ['ISO 9943', 'Ventilation and air treatment of galleys and pantries'],
        ['IEC 60335-2-36 / -37 / -58', 'Safety of commercial cooking appliances, deep fat fryers and dishwashers'],
        ['UK example', 'MSN 1900: at least one portable extinguisher and a fire blanket in every galley on Class I passenger ships (two of each above 45 m²)']]) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'Where the galley board is fed from, and which galley loads the PMS sheds.',
        'How each appliance is switched: thermostat, energy regulator, contactor, controller.',
        'The fryer safety chain: two thermostats, failure alarm, safety cut-out, extinguishing system and its power shut-off.',
        'Where the exhaust fan stop is and what it controls; where the duct fire dampers and the duct extinguishing release are.',
        'How to find an earth fault quickly when the galley is a usual suspect.',
        'Isolation and lock-off of galley appliances before any work, and making sure the galley crew know the appliance is out of use.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & checks', () =>
      TB(['Check', 'Notes'], [
        ['Fryer primary / backup thermostat and failure alarm', 'Test as the maker describes; the alarm must work for either thermostat'],
        ['Fryer power shut-off on extinguishing release', 'Prove it during the extinguishing-system service by the approved service company'],
        ['Exhaust fan stop from the galley', 'Function test; label the stop clearly'],
        ['Fire dampers and grease trap', 'With the responsible officer: dampers close, grease trap clean'],
        ['Insulation resistance of elements', 'Isolated, element conductors to earth; trend the readings'],
        ['Terminals and cables', 'Heat discolours and loosens terminals – re-tighten and replace heat-damaged cable'],
        ['Door switches, interlocks and emergency stops on appliances', 'Function test as per the maker']]) +
      L(['Plan the jobs in the PMS – see ' + A('maintenance.html', 'Preventive Maintenance &amp; Spares') + '.']) + NOTE
    ],
    ['trouble', '🧰', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely causes', 'Check'], [
        ['No heat', 'Breaker off, safety cut-out tripped, open element, contactor or thermostat fault', 'Supply at the terminals, cut-out state, element resistance cold'],
        ['Slow heating', 'One element or one phase lost', 'Current in each phase; resistance of each element'],
        ['Low insulation alarm when the appliance is used', 'Moisture in an element, water ingress (dishwasher, combi oven)', 'Isolate and megger; dry the element at reduced power if the maker allows'],
        ['Breaker trips at switch-on', 'Element shorted to sheath, damaged cable', 'Insulation and resistance tests, isolated'],
        ['Fryer will not heat after a fire alarm', 'Power shut-off from the extinguishing system still active', 'Never bypass it – find out why the system operated and have it reset as the maker or service company requires'],
        ['Overheating / smoke', 'Thermostat stuck closed, cut-out failed', 'Isolate at once; test both thermostats and the cut-out']]) +
      L(['General method: ' + A('troubleshoot.html', 'Troubleshooting Assistant') + '.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>Regulations, surveyor instructions, standards and safety reports used to check the facts on this page. Links open in a new tab; pages can move or change.</p>' + sourceList(SRC)
    ]
  ];
  ETO.page({
    title: 'Galley Equipment (Guide)', icon: '🍳', accent: '#b45309',
    subtitle: 'Galley equipment for the ETO: ranges, ovens, deep-fat fryers, dishwashers and extract fans; galley power supply, heating elements and controls, deep-fat fryer and exhaust duct fire safety (SOLAS II-2), maintenance and troubleshooting.',
    refs: ['SOLAS II-2/10.6.4', 'SOLAS II-2/9.7.5', 'ISO 15371', 'IEC 60335-2-36'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
