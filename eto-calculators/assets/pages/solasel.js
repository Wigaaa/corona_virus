(function () {
  const { heading: H, stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const NOTE = '<p>Summary for orientation only. The current consolidated SOLAS text, the flag State’s law, class rules and the ship’s approved drawings always govern. Requirements depend on the ship type and the date the ship was built.</p>';
  const AR = (pts, p) => `<polyline class="ar dash" data-p="${p}" points="${pts}" marker-end="url(#ah)"/>`;

  // ---------- Figure 1: main and emergency power stepper ----------
  const FIG1 = () => { const D = ETO.D;
    const s =
      D.bus(40, 400, 70, 'm', 'Main switchboard (MSB)') +
      D.brk(110, 70, 130, 'b1', 'g', 'm') + D.gen(110, 150, 'G1', 'g1', 'm') +
      D.brk(230, 70, 130, 'b2', 'g', 'm') + D.gen(230, 150, 'G2', 'g2', 'm') +
      D.hbrk(400, 480, 70, 'ic', 'ic', 'm') + D.t(440, 100, 'interconnector', 'bs') +
      D.bus(480, 740, 70, 'e', 'Emergency switchboard (ESB)') +
      D.brk(540, 70, 130, 'eb', 'eg', 'eg') + D.gen(540, 150, 'EG', 'egen', 'eg') +
      D.w('700,70 700,236', 'e') + D.box(596, 236, 150, 56, 'Emergency services', 'lighting, radio, alarms', 'svc', 'e tb') +
      D.box(380, 236, 150, 56, 'Transitional source', 'battery, ≥ 30 min', 'tb', 'tb') + D.w('530,264 596,264', 'tb');
    return ETO.fig({ id: 'emg', title: 'Main and emergency power after a blackout (simplified single-line)', w: 760, h: 310, minw: 600, svg: s,
      steps: [
        { t: 'Normal', d: 'The main generators supply the MSB. The ESB is fed from the MSB through the interconnector; the emergency generator is stopped.', live: ['m', 'e'], open: ['eg'] },
        { t: 'Blackout', d: 'The main source fails. The interconnector is disconnected automatically at the ESB.', live: [], open: ['g', 'ic', 'eg'] },
        { t: 'Transitional source', d: 'On passenger ships (and on cargo ships that need one) a transitional battery takes over the most important lighting and services at once, for at least half an hour.', live: ['tb'], open: ['g', 'ic', 'eg'] },
        { t: 'Emergency generator on', d: 'The emergency generator starts automatically and is connected to the ESB – within 45 seconds of the main source failing (passenger ships always; cargo ships where it is arranged to start automatically).', live: ['eg', 'e'], open: ['g', 'ic'] },
        { t: 'Main power back', d: 'The main generators are restarted and the ESB is supplied again through the interconnector; the emergency generator is then stopped. Follow the maker’s change-back procedure.', live: ['m', 'e'], open: ['eg'] }],
      keys: {
        g1: ['Main generating sets', 'At least two, so that essential services run with any one set out of service (reg. 41).'],
        g2: ['Main generating sets', 'With one set out of service the remaining sets must also be able to start the main plant from dead ship.'],
        ic: ['Interconnector feeder', 'Protected at the MSB against overload and short circuit; disconnected automatically at the ESB when the main source fails.'],
        egen: ['Emergency generator', 'Self-contained, independent fuel with a flash point of at least 43 °C, above the uppermost continuous deck, outside the machinery casings (regs 42 / 43).'],
        tb: ['Transitional source', 'A battery that supplies the required services automatically for at least half an hour, keeping its voltage within 12 % of nominal. Required on passenger ships.'],
        svc: ['Emergency services', 'Lighting, navigation lights, radio, fire detection and alarms, fire pump, steering gear and more – for 18 h (cargo) or 36 h (passenger). See the table below.'] } }); };

  // ---------- Figure 2: map of Part D ----------
  const FIG2 = () => { const D = ETO.D;
    const xs = [80, 230, 380, 530, 680];
    const R = [['Reg. 41', 'main source & lighting', 'r41'], ['Reg. 42', 'emergency – passenger', 'r42'], ['Reg. 43', 'emergency – cargo', 'r43'], ['Reg. 44', 'emergency gen. starting', 'r44'], ['Reg. 45', 'shock, fire & hazards', 'r45']];
    let s = D.box(230, 20, 300, 50, 'SOLAS II-1 Part D', 'electrical installations · reg. 40 general', 'pd') +
      D.box(16, 20, 180, 50, 'Reg. 29 (Part C)', 'steering gear supply', 'r29') + D.pa('228,45 198,45', 'dash') +
      D.box(564, 20, 180, 50, 'Part E (regs 46–53)', 'unattended machinery', 'pe') + D.pa('532,45 562,45', 'dash') +
      D.w('380,70 380,100') + D.w('80,100 680,100');
    xs.forEach((x, i) => { s += D.dot(x, 100) + D.w(`${x},100 ${x},130`) + D.box(x - 68, 130, 136, 52, R[i][0], R[i][1], R[i][2]); });
    return ETO.fig({ id: 'pd', title: 'Where the electrical rules sit in SOLAS chapter II-1 – tap a box', w: 760, h: 200, minw: 620, svg: s,
      keys: {
        pd: ['Part D – electrical installations', 'Reg. 40: the electrical installation must keep normal operational and habitable services running without the emergency source, keep the services essential for safety running in an emergency, and protect the ship and people against electrical hazards.'],
        r41: ['Reg. 41 – main source and lighting', 'At least two main generating sets; essential services with any one set out of service; dead-ship start; MSB location; busbar subdivision; main lighting.'],
        r42: ['Reg. 42 – emergency source, passenger ships', 'Emergency source for 36 hours, transitional source for at least 30 minutes, emergency generator on load within 45 seconds.'],
        r43: ['Reg. 43 – emergency source, cargo ships', 'Emergency source for 18 hours; automatic start and connection within 45 seconds, or a transitional source.'],
        r44: ['Reg. 44 – starting of emergency generators', 'Ready start at 0 °C; stored energy for three starts plus a second source for three more within 30 minutes.'],
        r45: ['Reg. 45 – precautions against shock, fire and other hazards', 'Earthing of exposed metal parts, switchboard guarding, hull return limits, circuit protection, batteries, insulation monitoring, cables.'],
        r29: ['Reg. 29 – steering gear', 'Alternative power supply to the steering gear within 45 seconds, for 30 minutes (10 000 gt and over) or 10 minutes (smaller ships).'],
        pe: ['Part E – periodically unattended machinery spaces', 'Alarm, safety and standby-start requirements for UMS – see the UMS guide.'] } }); };

  const SRC = [
    ['UK – Merchant Shipping (Cargo Ship Construction) Regulations 1997, Part VIII Electrical installations (regs 46–51)', 'https://www.legislation.gov.uk/uksi/1997/1509/contents'],
    ['UK MCA – MSN 1671 (cargo ships): Schedule 10 emergency and transitional source, emergency generator starting and emergency supplies; Schedule 11 precautions against shock, fire and other hazards', 'https://assets.publishing.service.gov.uk/government/uploads/system/uploads/attachment_data/file/282016/msn1671.pdf'],
    ['UK – Merchant Shipping (Passenger Ship Construction: Ships of Classes I, II and II(A)) Regulations 1998, reg. 56', 'https://www.legislation.gov.uk/uksi/1998/2514/regulation/56'],
    ['UK MCA – MSN 1698 (passenger ships): Schedule 7 emergency and transitional source; Schedule 9 steering gear alternative power supply', 'https://assets.publishing.service.gov.uk/media/5b4f366c40f0b6184ebb60b9/msn_1698_pdf.pdf'],
    ['German Flag (BSH) – SOLAS regulations II-1/41, 42, 43 and 44: interpretations', 'https://deutsche-flagge.de/de/antraege-und-dokumente/maritime-interpretation/solas/kapitel-chapter-ii-1-solas/teil-d/solas-regel-regulation-ii-1-41-ii-1-42-ii-1-43-ii-1-44'],
    ['IMO – Resolution MSC.6(48), 1983 amendments to SOLAS (new chapter II-1 including Part D)', 'https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/MSCResolutions/MSC.6(48).pdf'],
    ['IMO – Resolution MSC.496(105), amendments to SOLAS II-1/43 (radio installations on the emergency source)', 'https://www.amsa.gov.au/sites/default/files/2023-11/resolutions_mscresolutions_res.msc_.496105_230713_050220-1.pdf'],
    ['IMO – MSC/Circ.736, interpretations of vague expressions in SOLAS chapter II-1', 'https://www.deutsche-flagge.de/de/redaktion/dokumente/interpretationen/solas/ii-1/msc-circ-736-interpretations-of-vague-expressions-in-solas-chapter-ii1_treeview_12666.pdf'],
    ['IACS – Unified interpretation SC on emergency source of electrical power (SOLAS II-1/43)', 'https://iacs.s3.af-south-1.amazonaws.com/wp-content/uploads/2022/01/03100826/sse-6-12-13-unified-interpretation-on-provisions-relating-to-emergency-source-of-electrical-power-on-g-iacs.pdf']];

  const S = [
    ['overview', '⚖️', 'Overview', () =>
      '<p><b>SOLAS chapter II-1 Part D</b> (regulations 40–45) sets the international minimum for a ship’s electrical installation: the main source of power, the emergency source, starting the emergency generator and protection against shock and fire. Flag States put SOLAS into their own law; class rules and IEC standards (such as IEC 60092) add the technical detail.</p>' +
      FIG2() +
      L([
        'The SOLAS text itself is not free to read online, so this guide is checked against the UK regulations and Merchant Shipping Notices (MSN 1671 for cargo ships, MSN 1698 for passenger ships) that put these requirements into UK law. Other flags use the same SOLAS base but may word it differently.',
        'Many requirements apply only to ships built after a certain date (for example 1 September 1984 or 1 October 1994 in the UK texts). Older ships keep the rules in force when they were built.',
        'Later SOLAS amendments change details – for example the radio installations that must be on the emergency source (reg. 43, amended by MSC.496(105)). Always check the current consolidated text and flag interpretations.',
        'Practical guides: ' + A('switchboards.html', 'Main &amp; Emergency Switchboards') + ', ' + A('emergency.html', 'Emergency First Actions') + ', ' + A('upsguide.html', 'Battery &amp; UPS Systems') + ', ' + A('earthfault.html', 'Earth Fault Hunting') + ' and ' + A('survey.html', 'Surveys, Audits &amp; Class') + '.']) + NOTE
    ],
    ['main', '🏭', 'Regs 40–41: main source & lighting', () =>
      H('Reg. 40 – general') + L([
        'All electrical auxiliary services needed for normal operation and habitable conditions must be ensured without using the emergency source.',
        'Services essential for safety must be ensured in an emergency.',
        'The installation, including any electric propulsion, must protect the ship and everyone on board against electrical hazards.']) +
      H('Reg. 41 – main source of power') + L([
        'At least <b>two generating sets</b>, with enough capacity that, with any one set out of service, propulsion, safety and minimum habitable conditions (cooking, heating, domestic refrigeration, ventilation, sanitary and fresh water) are maintained.',
        'From a <b>dead ship</b> condition the remaining sets must be able to start the main propulsion plant. The UK cargo ship rules (ships built from 1 July 1998) add that, where electrical power is needed, propulsion must be restorable within 30 minutes after blackout.',
        'Services must be maintained regardless of the speed and direction of the propulsion shafting (relevant to shaft generators).',
        'Load shedding or equivalent to protect the generators against sustained overload.',
        'Transformers that supply these systems must give the same continuity of supply as the generators.',
        'The main switchboard in the same main fire zone and watertight compartment as the main generating sets (one generating station).',
        'Where the main source is needed for propulsion and steering: supply to propulsion, steering and safety equipment <b>maintained or immediately restored</b> on loss of any one generator in service, and the main busbar split into at least two parts, normally connected by circuit breakers.']) +
      H('Lighting') + L([
        'The main lighting must cover every part of the ship normally used by passengers or crew.',
        'A fire or casualty in the spaces with the emergency source or emergency switchboard must not put the main lighting out.',
        'Light fittings arranged so they do not overheat the fitting or its wiring. See ' + A('lightingguide.html', 'Lighting Systems') + '.']) + NOTE
    ],
    ['emergency', '🆘', 'Regs 42–43: emergency source', () =>
      FIG1() +
      TB(['Requirement', 'Cargo ships (reg. 43)', 'Passenger ships (reg. 42)'], [
        ['Self-contained emergency source', 'Required – generator or battery', 'Required – generator or battery'],
        ['Location', 'Above the uppermost continuous deck, readily accessible from the open deck, aft of the collision bulkhead, not affected by a fire in the main source spaces or category A machinery spaces', 'Same principle'],
        ['Emergency generator fuel', 'Independent, flash point ≥ 43 °C', 'Independent, flash point ≥ 43 °C'],
        ['Automatic start and connection', 'Within 45 s if no transitional source', 'Within 45 s – always, plus a transitional source'],
        ['Transitional source (battery)', 'Only where needed; at least ½ h', 'Required; at least ½ h'],
        ['Battery as emergency source', 'Supplies the load without recharging, voltage within 12 % of nominal, connects automatically', 'Same'],
        ['Must work at', 'Heel 22.5° and trim 10°', 'Heel 22.5° and trim 10°']]) +
      H('Emergency switchboard and interconnector') + L([
        'The emergency switchboard as near as practicable to the emergency source – in the same space as the emergency generator, unless that would impair its operation. An enclosure inside the space does not count as separation.',
        'Batteries for the emergency or transitional source must not be in the same space as the emergency generator. Their discharge must be indicated at the main switchboard or in the machinery control room.',
        'The ESB is fed in normal operation from the MSB through an interconnector, protected at the MSB and disconnected automatically at the ESB when the main source fails.',
        'Non-emergency circuits are disconnected automatically from the ESB where necessary.',
        'The emergency generator may supply non-emergency services only exceptionally and for short periods, without affecting its independent operation.',
        'There must be a means of periodically testing the complete emergency system, including the automatic start.']) + NOTE
    ],
    ['durations', '⏱️', 'Emergency supply durations', () =>
      TB(['Service', 'Cargo ships', 'Passenger ships'], [
        ['Emergency lighting – alleyways, stairways, exits, machinery spaces, control stations, switchboards, firemen’s outfits, steering gear, fire and emergency bilge pumps', '18 h', '36 h'],
        ['Muster and embarkation station lighting', '3 h', '36 h'],
        ['Navigation lights', '18 h', '36 h'],
        ['VHF (and, as applicable, MF, MF/HF, ship earth station) radio installations', '18 h', '36 h'],
        ['General alarm, fire detection and alarm, daylight signalling lamp, whistle, manual call points (unless on their own battery)', '18 h', '36 h'],
        ['Internal communication equipment required in an emergency', 'Not listed in the UK cargo text', '36 h'],
        ['Navigational equipment', '18 h (5 000 gt and over in the UK text)', '36 h'],
        ['Fire pump supplied from the emergency source', '18 h', '36 h'],
        ['Steering gear', 'For the time required by the steering gear rules', 'For the time required by the steering gear rules'],
        ['Power-operated watertight doors, indicators and warnings', '30 min', '30 min (plus transitional source)'],
        ['Lifts brought to deck level for escape', '–', '30 min'],
        ['Transitional source', '½ h where fitted', '½ h'],
        ['Ships regularly on short voyages', 'May be reduced, not below 12 h', 'May be reduced, not below 12 h']]) +
      H('Steering gear alternative supply (reg. 29)') + L([
        'Where the rudder stock is 230 mm diameter or more: an alternative power supply provided automatically within <b>45 seconds</b>, from the emergency source or an independent source in the steering gear room, for at least <b>30 minutes</b> on ships of 10 000 gt and over and <b>10 minutes</b> on other ships. See ' + A('steering.html', 'Steering Gear') + '.']) +
      L(['Figures from the UK cargo and passenger ship texts (MSN 1671 and MSN 1698). Check the ship’s approved emergency load list – it shows what is connected to the ESB and the calculated loads.', 'Will the fuel last? Put the loads and hours into ' + A('plant.html:egen', 'Power Plant & Load Balance') + '.']) + NOTE
    ],
    ['starting', '🔑', 'Reg. 44: starting the emergency generator', () =>
      L([
        'The emergency generator must start readily at <b>0 °C</b>. If lower temperatures are expected, the engine must be heated.',
        'Starting, charging and energy-storing devices are used only for the emergency generator and are kept in the emergency generator space. An air receiver may be filled from the main or auxiliary air system through a non-return valve in that space.',
        'Stored energy is maintained at all times: electrical and electro-hydraulic systems from the emergency switchboard; air systems from the main or auxiliary air system, or an emergency air compressor supplied from the ESB.',
        'Automatically started sets: stored energy for <b>three consecutive starts</b>, protected against being used up completely by the automatic start, <b>plus a second source for three more starts within 30 minutes</b> – unless an independent starting system or effective manual starting is shown.',
        'Sets not started automatically may be started by hand – cranking, inertia starters or manually charged hydraulic accumulators – if three starts can be made within 30 minutes.',
        'Starting batteries and chargers: see ' + A('battery.html', 'Battery &amp; UPS') + ' calculator and ' + A('upsguide.html', 'Battery &amp; UPS Systems') + '.']) + NOTE
    ],
    ['precautions', '⚡', 'Reg. 45: shock, fire & other hazards', () =>
      TB(['Topic', 'Requirement (UK MSN 1671 Schedule 11 and cargo ship regs)'], [
        ['Earthing of exposed metal', 'Exposed metal parts that could become live in a fault must be earthed – unless supplied at not more than 50 V (DC or AC RMS, not from an auto-transformer), by a safety isolating transformer at up to 250 V AC feeding one device, or double insulated'],
        ['Damp and confined spaces', 'Special precautions for portable lamps, tools and welding equipment in confined damp spaces – at least open decks and machinery spaces'],
        ['Switchboards', 'Easy access for operation and maintenance; guarded; non-conducting mats or gratings front and back where necessary; no exposed live parts above 250 V DC or 50 V AC on the face'],
        ['Hull return', 'Not used in tankers, chemical tankers and gas carriers, nor for power, heating or lighting on other ships of 1 600 tons and over – except impressed-current cathodic protection, limited locally earthed systems and insulation monitoring up to 30 mA'],
        ['Circuit protection', 'Every circuit protected against short circuit; overload protection except steering gear circuits; the rating or setting marked at each protective device'],
        ['Batteries', 'In boxes or compartments that protect and ventilate them; no ignition sources in battery compartments; never in sleeping spaces'],
        ['Space heaters', 'Fixed in position, with no exposed elements that could set clothing or curtains on fire'],
        ['Insulation monitoring', 'Systems that are not earthed must have continuous insulation monitoring with an audible or visual alarm – see ' + A('earthfault.html', 'Earth Fault Hunting')],
        ['Tankers', 'Earthed distribution systems generally not allowed; exceptions include intrinsically safe circuits and networks of 1 000 V and over where no current flows through hazardous areas'],
        ['Cargo and bunker spaces', 'A multi-pole switch outside the space to disconnect all lighting and power circuits in it'],
        ['Cables', 'Flame retardant; metal sheaths and armour continuous and earthed; emergency cables kept out of high fire-risk areas as far as practicable; fire pump cables fire resistant where they pass through high fire-risk areas'],
        ['Hazardous areas', 'Only certified equipment that is essential – see ' + A('hazardous.html', 'Hazardous Areas &amp; Ex Equipment')]]) +
      L(['Safe working on the installation: ' + A('safety.html', 'Electrical Safety &amp; Isolation') + '.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'Where Part D sits: regs 40–45, put into flag law and expanded by class rules and IEC 60092.',
        'The main source rules: two sets, any one out of service, dead-ship start, split busbar.',
        'The emergency source: location, 45-second automatic connection, transitional battery, interconnector behaviour.',
        'The duration table – 18 h cargo, 36 h passenger, 30 min watertight doors, ½ h transitional – and the ship’s emergency load list.',
        'Emergency generator starting: 0 °C, three starts plus three more within 30 minutes, where the stored energy comes from.',
        'Shock and fire precautions: earthing exceptions, switchboard guarding, circuit protection, insulation monitoring.',
        'How to test the complete emergency system and record it for the surveyor.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>Regulations, Merchant Shipping Notices and IMO documents used to check the facts on this page. Links open in a new tab; pages can move or change.</p>' + sourceList(SRC)
    ]
  ];
  ETO.page({
    title: 'SOLAS Electrical Rules (Guide)', icon: '⚖️', accent: '#475569',
    subtitle: 'SOLAS chapter II-1 Part D explained for the ETO: main source of power and lighting, emergency source for cargo and passenger ships, transitional source, emergency supply durations, emergency generator starting, and precautions against shock, fire and other hazards.',
    refs: ['SOLAS II-1 Part D', 'MSN 1671', 'MSN 1698'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
