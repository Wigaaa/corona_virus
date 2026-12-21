(function () {
  const { heading: H, stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const NOTE = '<p>General guidance on portable gas detectors and enclosed space entry, with the electrical side for the ETO. The flag State, the company SMS and permit system, and the detector maker’s manual always govern – national rules may set different safe-atmosphere values. Points marked “search only” come from search results, not from documents read for this page; points marked “typical” or “common practice” are general practice, not quoted rules.</p>';
  const SRC = [
    ['IMO – Resolution MSC.581(110), adopted 27 June 2025: Revised recommendations for entering enclosed spaces aboard ships (invites the Assembly to revoke A.1050(27))', 'https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/MSCResolutions/MSC.581(110).pdf'],
    ['IMO – Resolution MSC.380(94), SOLAS amendments: new regulation XI-1/7, Atmosphere testing instrument for enclosed spaces', 'https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/MSCResolutions/MSC.380(94).pdf'],
    ['IMO – Resolution MSC.350(92), SOLAS amendments: regulation III/19 enclosed space entry and rescue drills', 'https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/MSCResolutions/MSC.350(92).pdf'],
    ['Search only – IMO press briefing on SOLAS XI-1/7 entering into force; MSC.1/Circ.1477 (9 June 2014), Guidelines to facilitate the selection of portable atmosphere testing instruments', 'https://www.imo.org/en/MediaCentre/PressBriefings/Pages/Enclosed-space-ship-safety-rule-enters-into-force.aspx'],
    ['Search only – IRClass Technical Circular 17/2016: SOLAS XI-1/7 applies from 1 July 2016', 'https://irclass.org/technical-circulars/solas-chapter-xi-1-special-measures-to-enhance-maritime-safety']];
  const DL = pts => `<polyline class="ar dash" points="${pts}"/>`;
  const man = (x, y) => `<circle cx="${x}" cy="${y}" r="7" style="fill:none;stroke:currentColor;stroke-width:2"/><path d="M${x} ${y + 7}v18M${x - 10} ${y + 14}h20M${x} ${y + 25}l-8 14M${x} ${y + 25}l8 14" style="stroke:currentColor;stroke-width:2;fill:none"/>`;

  // ---------- Figure 1: portable 4-gas detector and sampling (tap) ----------
  const FIG1 = () => { const D = ETO.D;
    let s = D.hs('det', `<rect x="40" y="60" width="170" height="230" rx="14" style="fill:color-mix(in srgb,#f59e0b 22%,var(--card));stroke:#b45309;stroke-width:2"/>`) + D.t(125, 84, 'Portable gas detector', 'lb');
    s += `<rect x="58" y="96" width="134" height="92" rx="4" style="fill:#0f172a;stroke:#334155"/>`;
    [['O₂', '20.9 %', 'o2', 118], ['LFL', '0 %', 'lfl', 138], ['H₂S', '0 ppm', 'h2s', 158], ['CO', '0 ppm', 'co', 178]].forEach(([g, v, k, y]) => {
      s += D.hs(k, `<rect class="hit" x="60" y="${y - 15}" width="130" height="19" style="fill:transparent"/><text x="68" y="${y}" style="fill:#86efac;font-size:13px;font-weight:700">${g}</text><text x="184" y="${y}" text-anchor="end" style="fill:#86efac;font-size:13px">${v}</text>`);
    });
    s += D.hs('alm', `<circle cx="80" cy="222" r="11" style="fill:#ef4444;stroke:#7f1d1d"/>`) + D.t(98, 226, 'alarm', 'bs', 'start');
    s += D.hs('pmp', `<rect x="140" y="208" width="54" height="28" rx="4" style="fill:var(--card);stroke:#b45309"/>`) + D.t(167, 226, 'pump', 'bs');
    s += D.t(125, 268, 'sensors inside', 'bs');
    // sampling hose into the space
    s += `<path d="M430 120H300V380H620V120H490" style="fill:none;stroke:#64748b;stroke-width:3"/>` + D.t(460, 372, 'Enclosed space', 'bs');
    s += D.hs('hose', `<polyline class="w" points="194,222 260,222 260,96 460,96 460,340" style="stroke:#0284c7"/>`);
    [[160, 'top', 'st'], [250, 'middle', 'sm'], [340, 'bottom', 'sb']].forEach(([y, l, k]) => { s += D.dot(460, y) + D.hs(k, D.t(474, y + 5, l, 'lb', 'start')); });
    s += D.box(40, 326, 170, 56, 'Calibration gas', 'on deck, in clean air', 'cal', '', 'alt') + D.pa('125,326 125,292');
    return ETO.fig({ id: 'det', title: 'Portable atmosphere testing instrument – four gases and sampling at several levels (tap a part)', w: 860, h: 400, minw: 660, svg: s,
      keys: {
        det: ['Portable atmosphere testing instrument', 'SOLAS XI-1/7: every ship carries one or more, able at least to measure oxygen, flammable gases or vapours, hydrogen sulphide and carbon monoxide before entry into enclosed spaces; suitable means of calibration must be provided (MSC.380(94)). MSC.581(110) 7.3: carry at least two sets.'],
        o2: ['Oxygen', 'Safe entry needs a steady 20.9 % oxygen by volume (MSC.581(110) 6.5.3, 7.4.1). Less than 20.9 % – or any flammable or toxic gas – means the space is treated as unsafe (section 9 of the recommendations).'],
        lfl: ['Flammable gas (% LFL)', 'Less than 1 % of the lower flammable limit on a suitably sensitive combustible gas indicator, where flammable gas is possible (7.4.3).'],
        h2s: ['Hydrogen sulphide', 'A toxic gas the instrument must measure (SOLAS XI-1/7). Toxic gases must read below 50 % of their occupational exposure limit (7.4.4).'],
        co: ['Carbon monoxide', 'Required by SOLAS XI-1/7; personal detectors worn inside must monitor at least oxygen and CO (6.5.6). Note: oxygen and flammable tests do not measure toxicity, nor the other way round (7.7).'],
        alm: ['Alarm', 'Audible and visual alarm when a reading passes its set point (typical; alarm levels per flag State and the SMS).'],
        pmp: ['Sampling pump', 'Draws the sample through the hose so the space can be tested from outside (typical). Flexible hoses or fixed sampling lines that reach remote areas allow testing without entry (MSC.581(110) 7.3).'],
        hose: ['Sampling hose', 'Test at as many levels and areas as needed for stratification and a representative sample (7.2). Allow time for the sample to travel the hose length before reading (common practice – see the maker’s manual).'],
        st: ['Top', 'Lighter-than-air gases may collect high in the space (common practice).'], sm: ['Middle', 'Sample through as many openings as possible (MSC.581(110) annex, permit note 2).'],
        sb: ['Bottom', 'Heavier gases and oxygen-deficient pockets collect low and behind structure – suspect them even after a good test (7.8).'],
        cal: ['Calibration', 'SOLAS XI-1/7 requires suitable means to calibrate all such instruments. Training in maintenance, calibration and use should be recorded and the competent crew listed (MSC.581(110) 3.6). Bump test and calibration intervals: maker’s manual.'] } });
  };

  // ---------- Figure 2: entry sequence (stepper) ----------
  const FIG2 = () => { const D = ETO.D;
    let s = `<path d="M430 120H300V360H640V120H600M580 120H490" style="fill:none;stroke:#64748b;stroke-width:3"/>` + D.t(470, 350, 'Enclosed space (e.g. ballast tank)', 'bs');
    s += D.box(40, 150, 170, 56, 'Isolator', 'locked off + tagged', 'iso', '', 'red') + D.w('210,178 270,178 270,320 544,320') + D.mot(560, 320, '', 'mot');
    s += D.box(530, 50, 120, 40, 'Portable fan', '', 'fan', '', 'alt') + `<rect x="580" y="90" width="20" height="40" style="fill:var(--card);stroke:#64748b;stroke-width:2"/>`;
    s += `<g data-v="v1 v4 v5">` + D.pa('590,140 590,210') + D.pa('560,240 470,240') + D.pa('400,220 400,140') + `</g>`;
    s += `<g data-v="v2">` + D.t(662, 112, 'fan stopped ~10 min', 'bs', 'start') + D.box(380, 40, 120, 48, 'Gas detector', 'from outside', 'gd', '', 'alt') +
      `<polyline class="w" points="440,88 440,320" style="stroke:#0284c7"/>` + D.dot(440, 160) + D.dot(440, 240) + D.dot(440, 320) + `</g>`;
    s += `<g data-v="v3">` + `<rect x="670" y="130" width="170" height="110" rx="6" style="fill:var(--card);stroke:#16a34a;stroke-width:2"/>` + D.t(755, 152, 'Steady readings', 'lb') +
      D.t(755, 174, 'O₂ 20.9 %', 'bs') + D.t(755, 192, 'CO₂ < 0.5 %', 'bs') + D.t(755, 210, 'flammable < 1 % LFL', 'bs') + D.t(755, 228, 'toxic < 50 % OEL', 'bs') + `</g>`;
    s += `<g data-v="v3 v4 v5">` + D.box(670, 270, 170, 50, 'Entry permit', 'max 8 h', 'pt') + `</g>`;
    s += `<g data-v="v4 v5">` + D.hs('att', man(340, 62)) + D.t(340, 40, 'Attendant', 'lb') + D.box(670, 40, 170, 50, 'Rescue gear & BA', 'at the entrance', 'rs', '', 'alt') +
      D.hs('ent', man(380, 272)) + D.t(400, 296, 'Entrant + personal detector', 'bs', 'start') + DL('352,90 372,262') + `</g>`;
    s += `<g data-v="v5">` + `<rect x="670" y="130" width="170" height="110" rx="6" style="fill:var(--card);stroke:#dc2626;stroke-width:2"/>` + D.t(755, 156, 'Get out at once if:', 'lb') +
      D.t(755, 180, 'detector alarms', 'bs') + D.t(755, 198, 'ventilation fails', 'bs') + D.t(755, 216, 'conditions change', 'bs') + `</g>`;
    return ETO.fig({ id: 'ent', title: 'Enclosed space entry – the sequence in IMO MSC.581(110), with the ETO’s isolation step', w: 860, h: 380, minw: 660, svg: s,
      steps: [
        { t: 'Assess & isolate', d: 'Risk assessment identifies the hazards; they are isolated or made safe (MSC.581(110) 6.5.1). For the ETO this means electrical isolation of pumps, valves and other equipment in the space – lock, tag, prove dead – often under an electrical isolation permit (5.3). Pipelines are blanked or isolated (permit checklist).', show: [] },
        { t: 'Ventilate', d: 'The space is thoroughly ventilated by natural or mechanical means (6.5.2). The Enclosed Space Register gives the estimated time for enough air changes (register item .7).', show: ['v1'] },
        { t: 'Stop the fan and test', d: 'Stop ventilation for about 10 minutes so conditions settle, then test from outside at several levels and through as many openings as possible (7.6 and permit note 2). Use certified, calibrated instruments (6.5.3).', show: ['v2'] },
        { t: 'Readings and permit', d: 'Steady readings: 20.9 % O₂, CO₂ below 0.5 % (5,000 ppm), flammable below 1 % LFL, toxic gases below 50 % of their OEL (7.4). If not met: ventilate more and retest (7.5). The permit sets its validity – never more than 8 hours (5.2).', show: ['v3'] },
        { t: 'Enter', d: 'Ventilation runs again and stays on (8.3). Space lit (6.5.4); communication and evacuation signals agreed and tested (6.5.5); entrants wear calibrated personal gas detectors (6.5.6); attendant nominated (6.5.7); rescue and resuscitation equipment ready at the entrance (6.5.8).', show: ['v4'] },
        { t: 'Monitor & leave on alarm', d: 'Test frequently while occupied; leave if conditions deteriorate (8.1). After a break, retest, verify and record before re-entry; if ventilation fails, everyone leaves immediately (8.3). The permit is void if the space is left unattended (permit note 1).', show: ['v5'] }],
      keys: {
        iso: ['Electrical isolation', 'Isolate, lock and tag the supply to equipment in the space and prove it dead – ' + A('safety.html', 'Electrical Safety &amp; Isolation') + '. Permits may include energy isolation and electrical isolation permits (MSC.581(110) 5.3).'],
        mot: ['Equipment in the space', 'Pumps, valve actuators, mixers, sensors – anything that can start, move or release energy must be isolated (6.5.1).'],
        fan: ['Ventilation', 'Fixed or portable fans; the register records where the equipment is stored and how long ventilation takes (register items .6, .7). Fan supply and cables are the ETO’s concern (typical).'],
        gd: ['Testing from outside', 'Hoses or fixed sampling lines reaching remote areas allow testing without entry (7.3).'],
        pt: ['Entry permit', 'Signed by the master or responsible person; maximum validity 8 hours by default (annex permit note 1; 5.2).'],
        att: ['Attendant', 'Keeps watch, keeps communication with those inside and starts the emergency procedure (definition 2.7).'],
        ent: ['Entrant', 'Wears a calibrated, tested personal gas detector monitoring O₂, CO₂, flammable gases, toxic gases including CO and any others from the risk assessment (8.2).'],
        rs: ['Rescue equipment', 'Positioned, tested and ready at the entrance, with an agreed rescue plan (6.5.8).'] } });
  };

  const S = [
    ['why', '⚠️', 'Why enclosed spaces kill', () =>
      L([
        'An enclosed space has limited openings for entry and exit, inadequate ventilation, or is not designed for continuous human occupancy (MSC.581(110) definitions).',
        'Examples named by IMO: cargo spaces, tanks, pump-rooms, fuel tanks, cofferdams, duct keels, ballast tanks and similar spaces (MSC.581(110) preamble).',
        'The atmosphere may be unable to support life because of <b>oxygen depletion, oxygen enrichment, toxicity or flammability</b> (MSC.581(110)).',
        'Hazards can also be in spaces <b>adjacent</b> to or <b>connected</b> with a known hazardous space (MSC.581(110)).',
        'Specific hazards include the effect of the <b>ballast water treatment method</b> on the atmosphere in ballast tanks – the Enclosed Space Register should record it (register item .4) – ' + A('bwms.html', 'Ballast Water Management System') + '.',
        'Undue time pressure has been a causal factor in many enclosed space accidents (3.5).']) + NOTE
    ],
    ['rules', '📜', 'Rules', () =>
      TB(['Document', 'What it requires'], [
        ['SOLAS XI-1/7 (MSC.380(94))', 'Every ship to which chapter I applies carries an appropriate portable atmosphere testing instrument or instruments – at least O₂, flammable gases or vapours, H₂S and CO – with suitable means of calibration. Instruments carried for other rules may count. In force 1 July 2016 (search only).'],
        ['SOLAS III/19.3.3 and 19.3.6 (MSC.350(92))', 'Crew with entry or rescue duties take part in an enclosed space entry and rescue drill at least once every two months.'],
        ['IMO MSC.581(110) (2025)', 'Revised recommendations for entering enclosed spaces – replaces A.1050(27). Risk assessment, Enclosed Space Register, permits, testing values, precautions, rescue.'],
        ['MSC.1/Circ.1477 (search only)', 'Guidelines for selecting portable atmosphere testing instruments; flammable reading in % LFL. Search results also note that a personal detector alone does not meet SOLAS XI-1/7.'],
        ['ISM Code / company SMS', 'The procedures, permits and training on board (MSC.581(110) preamble refers to SOLAS IX and the ISM Code).']]) + NOTE
    ],
    ['detector', '📟', 'Portable gas detectors', () =>
      FIG1() +
      L([
        'MSC.581(110) 7.3: <b>at least two sets</b> of gas detection equipment as required by SOLAS XI-1/7; ships with cargoes that give off hazardous vapours and need regular entry carry two more sets.',
        'Gas detection equipment, including CO₂ testing devices, should work correctly <b>even in an oxygen-depleted atmosphere</b> (7.1).',
        'Test with properly calibrated equipment, by trained persons, strictly to the maker’s instructions (7.2).',
        'Training in maintenance, calibration and use is recorded and the competent crew members listed (3.6).']) +
      TB(['Sensor (typical)', 'Measures', 'Points to know'], [
        ['Electrochemical cell', 'O₂, H₂S, CO', 'Limited life; affected by temperature and long exposure – replace per maker'],
        ['Catalytic bead', 'Flammable gas (% LFL)', 'Needs oxygen to read correctly; can be poisoned by silicones and some vapours'],
        ['Infrared (NDIR)', 'Hydrocarbons, CO₂', 'Works without oxygen; does not see hydrogen'],
        ['Photo-ionisation (PID)', 'Low levels of toxic vapours (ppm)', 'For cargo vapours where the risk assessment needs it']]) +
      L(['Sensor notes are common practice and maker information – the sensor fitted, its cross-sensitivities and limits are in the detector manual.']) + NOTE
    ],
    ['testing', '🧪', 'Testing the atmosphere', () =>
      TB(['Before entry – steady readings (MSC.581(110) 7.4)', 'Value'], [
        ['Oxygen', '20.9 % by volume'], ['Carbon dioxide', 'less than 0.5 % by volume (5,000 ppm)'],
        ['Flammable gas (where possible)', 'less than 1 % of LFL'], ['Toxic gases and vapours', 'less than 50 % of the occupational exposure limit']]) +
      L([
        'National requirements may differ for the safe range (note to 7.4).',
        'Stop ventilation and let conditions stabilise before testing – about 10 minutes (7.6, permit note 2).',
        'Test at as many levels and areas as needed for stratification; some places (bottom of a stairway, complex structure) are hard to test from outside – take that into account (7.2).',
        'Oxygen-deficient pockets may exist behind structure or cargo even after a good test (7.8).',
        'If the values cannot be met: more ventilation, then retest after a suitable interval (7.5).',
        'Testing for flammability or oxygen does not measure toxicity, nor the other way round (7.7).']) + NOTE
    ],
    ['entry', '🚪', 'Entry step by step', () =>
      FIG2() +
      L([
        'Before entry the master or responsible person makes sure hazards are isolated, the space ventilated and tested, lit, communications agreed, personal detectors worn, an attendant nominated, rescue gear ready, PPE provided and permits issued (MSC.581(110) 6.5).',
        'The responsible person may decide that personal detectors, an attendant or rescue gear at the entrance are not needed in a particular case (6.6).',
        'Only trained and authorised people enter, attend or rescue (6.7).']) + NOTE
    ],
    ['eto', '⚡', 'The electrical side for the ETO', () =>
      TB(['Item', 'What the ETO does', 'Source'], [
        ['Isolation', 'Isolate, lock and tag pumps, valves, mixers, heaters and sensors in the space; prove dead; electrical isolation permit where the SMS uses one', 'MSC.581(110) 5.3, 6.5.1 – ' + A('safety.html', 'Electrical Safety &amp; Isolation')],
        ['Temporary lighting', 'Portable lights for the space – intrinsically safe where appropriate', 'Register item .8; 6.5.4'],
        ['Connected spaces', 'Spaces connected to cargo spaces (forecastle stores, windlass hydraulics, bow thruster rooms) – consider certified safe (Ex) electrical equipment', '10.3.2 – ' + A('hazardous.html', 'Hazardous Areas &amp; Ex Equipment')],
        ['Ventilation', 'Fans and their supplies ready and reliable – if ventilation fails, everyone leaves', '8.3'],
        ['Communication', 'Radios or other means tested before entry; Ex type where the atmosphere needs it (typical)', '6.5.5'],
        ['Detectors', 'Batteries charged, calibration in date, calibration gas in date, records kept (typical)', 'SOLAS XI-1/7; 3.6']]) +
      L(['Portable tools and hand lamps inside metal tanks are often limited to low voltage or supplied through an RCD / isolating transformer (common practice – follow the SMS).',
        'Fixed gas detection on offshore units: ' + A('firegas.html', 'Fire &amp; Gas Systems – Offshore') + '.']) + NOTE
    ],
    ['drills', '🎯', 'Drills', () =>
      L([
        'Crew members with enclosed space entry or rescue responsibilities take part in a drill <b>at least once every two months</b> (SOLAS III/19.3.3, MSC.350(92)).',
        'Each drill includes (SOLAS III/19.3.6.2): checking and use of PPE for entry; of communication equipment and procedures; of <b>instruments for measuring the atmosphere</b>; of rescue equipment and procedures; and instruction in first aid and resuscitation.',
        'Drills are planned and run safely, following IMO’s recommendations (19.3.6.1).',
        'Record drills as the SMS requires – inspectors ask for them – ' + A('psc.html', 'Port State Control') + '.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & faults', () =>
      TB(['Interval (typical)', 'Task'], [
        ['Before each use', 'Battery charged; self-test passed; bump test with test gas (or as the maker says); zero in clean air on deck'],
        ['Maker’s interval (often monthly to six-monthly)', 'Full calibration with certified gas; record date, gas lot and readings'],
        ['Each calibration', 'Check calibration gas expiry and regulator; sample hose and filter clean and undamaged'],
        ['Sensor life (often 2 – 3 years, maker-specific)', 'Replace sensors; recalibrate']]) +
      L(['Intervals are common practice – follow the maker and the company PMS. Calibrate and zero in clean air, never inside the space.']) +
      TB(['Symptom', 'Likely causes', 'Checks / actions'], [
        ['Fails bump test', 'Sensor aged or poisoned, filter blocked, wrong gas', 'Calibrate; replace sensor if it will not span'],
        ['O₂ reads low in fresh air', 'O₂ cell at end of life, cold instrument', 'Warm up, zero, recalibrate; replace cell'],
        ['Pump fault / flow alarm', 'Hose kinked, water drawn in, filter blocked', 'Clear hose; fit a water trap; replace filter'],
        ['Flammable reads low on a known gas', 'Catalytic bead poisoned, low oxygen in sample', 'Recalibrate; check oxygen; use the right sensor for the vapour'],
        ['Battery runs down fast', 'Ageing battery, charger fault', 'Replace battery; check charger – ' + A('instruments.html', 'Test Instruments &amp; How to Use Them')]]) + NOTE
    ],
    ['know', '🎓', 'What the ETO should know', () =>
      L([
        'The four gases SOLAS requires the instrument to measure, and the IMO safe-entry values.',
        'Why the fan is stopped before testing and restarted for entry.',
        'How to isolate equipment in the space and prove it dead.',
        'Which lights, tools and radios may be used in the space and in connected spaces.',
        'How to bump test, calibrate and record the detectors.',
        'The drill every two months and what it must include.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>Documents used to check the facts on this page. MSC.581(110), MSC.380(94) and MSC.350(92) were read for this page. MSC.581(110) was adopted in 2025 and invites the Assembly to revoke A.1050(27) – check that your SMS refers to the current recommendations. Items marked “search only” were seen in search results but not read in full. Sensor and maintenance notes are common practice – the detector maker’s manual governs. Links open in a new tab; pages can move or change.</p>' + sourceList(SRC)
    ]
  ];
  ETO.page({
    title: 'Gas Detectors & Enclosed Space Entry (Guide)', icon: '🧪', accent: '#ea580c',
    subtitle: 'Portable atmosphere testing and enclosed space entry for the ETO: SOLAS XI-1/7 four-gas instruments, IMO MSC.581(110) safe-entry values and entry sequence, isolation and the electrical side, drills every two months, detector calibration, maintenance and faults.',
    refs: ['SOLAS XI-1/7', 'IMO MSC.581(110)', 'SOLAS III/19 drills'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
