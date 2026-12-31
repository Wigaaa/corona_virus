(function () {
  const { stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const NOTE = '<p>Summary for orientation only. Class rules, the shipyard drawings and the equipment makers’ installation manuals always govern. Never go aloft during thunderstorm activity, and never work on antennas or masts without a permit, transmitters isolated and radar off.</p>';

  // ---------- Figure 1: mast lightning protection ----------
  const FIG1 = () => { const D = ETO.D;
    const s =
      D.hs('spike', '<rect class="hit" x="295" y="22" width="40" height="62"/><path class="w" d="M315 28 V80"/>') +
      D.t(330, 34, 'Air terminal (copper spike)', 'lb', 'start') +
      D.hs('mast', '<rect class="hit" x="296" y="80" width="38" height="220"/><path class="hull" fill="none" d="M300 80 H330 V300 H300 Z"/>') +
      D.hs('cond', '<rect class="hit" x="336" y="76" width="20" height="228"/><path class="w" d="M315 80 H345 V300"/>') + D.dot(345, 300) +
      D.box(80, 110, 160, 44, 'VHF antenna', 'on mast arm', 'ant') + D.w('240,132 300,132') +
      D.box(80, 190, 160, 44, 'GNSS antenna', 'on mast arm', 'ant2') + D.w('240,212 300,212') +
      D.box(420, 150, 200, 50, 'Down conductor', '70 mm² copper', 'condb') + D.w('420,175 345,175') + D.dot(345, 175) +
      D.hs('hull', '<rect class="hit" x="20" y="292" width="720" height="16"/><path class="hull" fill="none" d="M20 300 H740"/>') +
      D.t(250, 322, 'Non-metal mast', 'lb') +
      D.w('345,300 345,353 418,353') + D.box(420, 330, 200, 46, 'Bond to hull', 'nearest point of the hull', 'bond') +
      D.t(680, 290, 'Steel hull / deck', 'lb');
    return ETO.fig({ id: 'mast', title: 'Lightning protection on a non-metal mast (simplified – tap a part)', w: 760, h: 390, minw: 620, svg: s,
      keys: {
        spike: ['Air terminal', 'Copper spike, at least 12 mm diameter, reaching at least 300 mm above the mast (DNV Pt.4 Ch.8 Sec.2 I 601 d).'],
        mast: ['Non-metal mast', 'Vessels with masts or topmasts of non-conductive material need lightning protection; a metal mast welded to a steel hull is itself the path to earth (DNV I 601 a).'],
        condb: ['Down conductor', 'Run from the air terminal to the hull, continuous and well fixed (DNV I 601).'],
        cond: ['Down conductor', 'Primary conductor for lightning current: at least 70 mm² copper, or aluminium of equivalent surge capacity (DNV I 601 c). Keep it continuous, without sharp bends, and well fixed.'],
        bond: ['Bond to hull', 'On a metal hull the conductor ends at the nearest point of the hull (DNV I 601 e). Non-metal hull: a copper plate of at least 0.25 m², immersed under all conditions of heel (I 601 d).'],
        hull: ['Steel hull', 'The hull is the earth. Bonding conductors that do not carry lightning current need at least 5 mm² copper (DNV Sec.2 C 106 d – non-metallic craft).'],
        ant: ['VHF antenna', 'Antennas on a mast can take a strike or a surge – see the antenna drawing below and the GMDSS guide.'],
        ant2: ['GNSS antenna', 'Follow the maker’s installation manual for mounting, cable and protection – see GNSS Receivers.'] } }); };

  // ---------- Figure 2: antenna surge protection ----------
  const FIG2 = () => { const D = ETO.D;
    const s =
      D.box(20, 40, 150, 50, 'Antenna', 'on the mast', 'ant') + D.w('170,65 228,65') +
      D.box(230, 40, 150, 50, 'Surge arrester', 'in the coax line', 'arr') + D.w('380,65 428,65') +
      D.box(430, 40, 140, 50, 'Deck transit', 'cable entry', 'tr') + D.w('570,65 598,65') +
      D.box(600, 40, 140, 50, 'Radio / GNSS', 'on the bridge', 'eq') +
      D.w('305,90 305,190') + D.dot(305, 190) + D.w('670,90 670,190') + D.dot(670, 190) +
      D.hs('bar', '<rect class="hit" x="200" y="182" width="540" height="16"/><path class="w" d="M220 190 H720"/>') +
      D.t(470, 214, 'Hull / earth bar – short, direct connections', 'lb');
    return ETO.fig({ id: 'coax', title: 'Antenna cable surge protection (simplified – tap a part)', w: 760, h: 230, minw: 620, svg: s,
      keys: {
        ant: ['Antenna', 'Mounted as the maker’s installation manual says. Some antennas and receivers have built-in protection – check before adding an arrester.'],
        arr: ['Surge arrester', 'Where fitted, earthed with a short, straight conductor; arresters wear out, often showing as high VSWR rather than an open circuit (general radio installation guidance, from search results). Use only types the equipment maker approves.'],
        tr: ['Deck transit', 'Cable entry through the deck or bulkhead – keep the cable and screen undamaged and the transit sealed.'],
        eq: ['Equipment', 'The earthing point for radio, radar and navigation equipment should not be used for other electrical equipment and should be as short as possible (MCA MGN 629 8.6.6, small vessels – good practice).'],
        bar: ['Hull / earth bar', 'Earth connections are made to the hull so that circulating currents do not interfere with radio, radar, communication and control circuits (DNV Sec.2 C 103 b, IACS UR E11).'] } }); };

  const SRC = [
    ['DNV – Rules for Ships Pt.4 Ch.8, Electrical Installations (January 2011): Sec.2 I 600 lightning protection, C 100 earthing, cable metal coverings', 'https://rules.dnv.com/docs/pdf/DNVPM/rulesship/2011-07/ts408.pdf'],
    ['DNV – DNV-OS-D201, Electrical Installations for offshore units (October 2013): 9.6 lightning protection', 'https://rules.dnv.com/docs/pdf/DNVPM/codes/docs/2013-10/OS-D201.pdf'],
    ['UK MCA – MGN 629 Part 8, Electrical installations (fishing vessels 15–24 m)', 'https://assets.publishing.service.gov.uk/media/5efa0fdee90e075c5582f542/MGN629_Part_8_Electrical_installations_R07.20.pdf'],
    ['UK MCA – MGN 628 Part 10, Electrical installations (fishing vessels under 15 m)', 'https://assets.publishing.service.gov.uk/media/5efa0b20e90e075c5492d58f/MGN628_Part_10_Electrical_Installations_R07.20.pdf']];

  const S = [
    ['overview', '🌩️', 'Overview', () =>
      '<p>A steel ship is a good conductor, but its masts, antennas and long cables still collect lightning current and surges. Lightning protection gives the current a safe path into the hull; good earthing and surge protection keep it out of the navigation and radio equipment.</p>' +
      L([
        'Class rules require lightning protection on masts or topmasts of non-conductive material (DNV Pt.4 Ch.8 Sec.2 I 601; DNV-OS-D201 9.6 for offshore units).',
        'Earthing and system types: ' + A('earthbasics.html', 'Earthing &amp; System Types') + '.',
        'Equipment most at risk: ' + A('gmdss.html', 'GMDSS &amp; Radio Equipment') + ', ' + A('gnss.html', 'GNSS Receivers') + ', ' + A('radar.html', 'Radar &amp; ARPA') + ', ' + A('anemometer.html', 'Anemometer &amp; Wind Sensors') + ', ' + A('shipnet.html', 'Onboard Networks &amp; Satcom') + '.']) + NOTE
    ],
    ['damage', '⚡', 'How lightning damages equipment', () =>
      L([
        'Direct strike on a mast, antenna or radar scanner: the current looks for the easiest path to the hull – through a conductor, or through cables and equipment if there is none.',
        'Surges induced in long cables near the strike path reach equipment on the bridge and in the radio room.',
        'Typical results: dead antenna inputs, failed power supplies, damaged interfaces and network ports – sometimes on equipment far from the strike.',
        'A non-metal mast without a conductor can split or burn – that is why class requires one (DNV I 601).',
        'These points describe general behaviour; check any damage against the makers’ manuals.']) + NOTE
    ],
    ['conductor', '🗼', 'Lightning conductors on masts', () =>
      FIG1() +
      TB(['DNV Pt.4 Ch.8 Sec.2 I 601', 'Requirement'], [
        ['Which masts', 'All masts or topmasts of non-conductive material'],
        ['Conductor', 'At least 70 mm² copper, or aluminium with equivalent surge capacity'],
        ['Air terminal', 'Copper spike at least 12 mm diameter, at least 300 mm above the mast'],
        ['Metal hull', 'Conductor ends at the nearest point of the metal hull'],
        ['Non-metal hull', 'Conductor ends at a copper plate of at least 0.25 m², immersed under all conditions of heel']]) +
      L([
        'DNV-OS-D201 9.6 gives the same for offshore units.',
        'A metal mast welded to the steel hull carries the current itself – keep its bonding to the hull sound.',
        'Aluminium superstructures insulated from a steel hull must be earthed to the hull: connections not more than 10 m apart, at least 16 mm² each and at least 50 mm² in total, copper equivalent (DNV Sec.2 I 701).']) + NOTE
    ],
    ['antenna', '📡', 'Antenna & coax earthing', () =>
      FIG2() +
      L([
        'Follow each maker’s installation manual for antenna mounting, coax type, connectors, earthing and any surge protection – that is what the equipment was tested with.',
        'Earth connections are made to the hull so that circulating currents do not disturb radio, radar, communication and control circuits (DNV Sec.2 C 103 b).',
        'Screens of control, electronic, communication and instrument cables earthed for EMC are normally earthed at one end only (DNV Sec.2 C 904 g) – but follow the maker for RF coax.',
        'Keep a dedicated, short earthing point for radio, radar and navigation equipment, not shared with other electrical equipment (MCA MGN 629 8.6.6 – small vessels, good practice).',
        'Seal every outdoor coax connector against water – a wet connector fails long before lightning reaches it.']) + NOTE
    ],
    ['surge', '🛡️', 'Surge protection', () =>
      L([
        'Surge arresters in the coax line, where the maker provides or approves them, divert surges to earth before they reach the equipment (general radio installation guidance, from search results).',
        'Earth the arrester with a short, straight, heavy conductor – no coils, no sharp bends (from search results).',
        'Arresters wear out after one large surge or many small ones; the usual sign is high VSWR rather than an open circuit – keep a spare (from search results).',
        'All electrical equipment must be installed so as to avoid EMC problems (DNV Sec.2 B 101 b).',
        'Power-side surges: keep UPS and power supplies healthy – ' + A('upsguide.html', 'Battery &amp; UPS Systems') + '.']) + NOTE
    ],
    ['nonmetal', '🛥️', 'Non-metal masts & hulls', () =>
      L([
        'Craft with a non-metal hull: a lightning conductor on all non-metal masts, ending at a copper earth plate of at least 0.25 m², immersed under all conditions of heel (DNV I 601 b, d).',
        'On non-metallic craft all metal parts are bonded together as far as possible; bonding conductors not carrying lightning current need at least 5 mm² copper; bonding resistance not over 0.02 Ω (DNV Sec.2 C 106).',
        'UK small fishing vessels: lightning protection connected directly to the earth plate by a separate welded joint (MGN 628 10.6.8).']) + NOTE
    ],
    ['haz', '⚠️', 'Tankers & hazardous areas', () =>
      L([
        'On tankers and offshore units a lightning strike near vents or hazardous areas is a fire risk. Follow the ship’s and terminal’s procedures for thunderstorms during cargo or bunker operations.',
        'Earthing and bonding of cables in hazardous areas has its own rules – see ' + A('hazardous.html', 'Hazardous Areas &amp; Ex Equipment') + '.']) + NOTE
    ],
    ['rules', '📜', 'Rules', () =>
      TB(['Rule', 'What it covers'], [
        ['DNV Pt.4 Ch.8 Sec.2 I 600', 'Lightning protection of ships'],
        ['DNV-OS-D201 9.6', 'Lightning protection of offshore units'],
        ['DNV Pt.4 Ch.8 Sec.2 C', 'Earthing, bonding, cable metal coverings'],
        ['IACS UR E11 (as cited by DNV)', 'System earthing must not disturb radio and radar'],
        ['MCA MGN 628 / 629', 'Earthing and lightning protection on small fishing vessels'],
        ['Makers’ installation manuals', 'Antenna, coax and surge protection for each equipment']]) +
      L(['Other class societies have similar rules – check your ship’s class. Surveys: ' + A('survey.html', 'Surveys, Audits &amp; Class') + '.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'Which masts are non-metal and where their conductors run.',
        'Where each antenna cable is earthed, and where arresters are fitted.',
        'The dedicated earth points for radio and navigation equipment.',
        'Spare arresters and connectors for the critical antennas.',
        'That after any strike, all navigation and radio equipment must be checked before relying on it.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & after a strike', () =>
      TB(['Item', 'Check'], [
        ['Down conductor', 'Continuous, fixed, no corrosion or broken strands'],
        ['Air terminal', 'In place, not bent or burnt'],
        ['Bonds to hull', 'Tight, clean, no paint under the lug, no corrosion'],
        ['Coax connectors', 'Sealed and dry'],
        ['Arresters', 'Not burnt; spare on board'],
        ['After a strike', 'Check every nav and radio unit, GNSS positions, radar, VHF and satcom; inspect conductors and bonds; record and report']]) +
      L(['Planned maintenance: ' + A('maintenance.html', 'Preventive Maintenance &amp; Spares') + '. Insulation testing after damage: ' + A('irtesting.html', 'Insulation Resistance Testing') + ' – disconnect electronics first.']) + NOTE
    ],
    ['trouble', '🔧', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely causes', 'Check'], [
        ['Equipment dead after a storm', 'Surge damage to power supply or input', 'Supply, fuses, then the maker’s diagnostics'],
        ['High VSWR / poor range on VHF or MF/HF', 'Arrester worn, wet connector, damaged coax', 'Arrester, connectors, cable'],
        ['GNSS lost position after a storm', 'Antenna or preamplifier damage, coax', 'Antenna supply voltage, cable, antenna'],
        ['Interference on radio or radar', 'Poor earth, loose bond, shared earth point', 'Bonds and earth points'],
        ['Burn marks on mast or bonds', 'Strike current through a poor joint', 'Inspect and repair; report to class if structural']]) +
      L(['General method: ' + A('troubleshoot.html', 'Troubleshooting Assistant') + '.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>Documents used to check the facts on this page. The DNV rules are older editions (2011 and 2013) – check the current rules of your ship’s class. Surge arrester practice is from general radio installation guidance found in search results, not marine rules. Links open in a new tab; pages can move or change.</p>' + sourceList(SRC)
    ]
  ];
  ETO.page({
    title: 'Lightning Protection & Antenna Earthing (Guide)', icon: '🌩️', accent: '#1d4ed8',
    subtitle: 'Lightning protection for the ETO: how strikes damage equipment, lightning conductors on masts, antenna and coax earthing, surge protection for navigation and radio equipment, non-metal masts and hulls, rules, inspection after a strike and troubleshooting.',
    refs: ['DNV Pt.4 Ch.8 Sec.2 I 600', 'DNV-OS-D201 9.6', 'MGN 629'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
