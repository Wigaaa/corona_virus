(function () {
  const { stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const NOTE = '<p>Summary for orientation only. The unit’s drawings, the maker’s manuals, the flag State, the coastal State and aviation authority requirements and the helicopter operator always govern. Coordinate every helideck lighting test with the helicopter landing officer (HLO) and the radio operator.</p>';
  const SG = (pts, p) => `<polyline class="ar dash" data-p="${p}" points="${pts}" marker-end="url(#ah)"/>`;

  // ---------- Figure 1: helideck plan view ----------
  const lamp = (x, y) => `<circle class="sym" cx="${x}" cy="${y}" r="6"/>`;
  const FIG1 = () => { const D = ETO.D;
    const xs = [60, 140, 220, 300, 380], ys = [40, 115, 190, 265, 340];
    let per = '<rect class="hit" x="50" y="30" width="340" height="320"/>';
    xs.forEach(x => { per += lamp(x, 40) + lamp(x, 340); });
    ys.slice(1, 4).forEach(y => { per += lamp(60, y) + lamp(380, y); });
    const s =
      '<path class="hull" fill="none" d="M60 40 H380 V340 H60 Z"/>' +
      D.hs('per', per) +
      D.hs('tdpm', '<circle class="sym" fill="none" cx="220" cy="190" r="95"/>') +
      D.hs('h', '<rect class="hit" x="185" y="150" width="70" height="80"/><path class="w" d="M195 155 V225 M245 155 V225 M195 190 H245"/>') +
      D.t(220, 368, 'Helideck – plan view (TLOF)', 'lb') +
      D.box(430, 40, 160, 50, 'Status lights', 'flashing red', 'st') + D.w('430,65 380,65') + D.dot(380, 65) +
      D.box(430, 120, 160, 50, 'Floodlights', 'at the deck edge', 'fl') + D.w('430,145 380,145') + D.dot(380, 145) +
      '<path class="hull" fill="none" d="M420 200 H750 V350 H420 Z"/>' +
      D.t(585, 222, 'Elsewhere on the unit', 'lb') +
      D.box(430, 235, 150, 50, 'Wind direction', 'indicator, lit', 'wdi') +
      D.box(590, 235, 150, 50, 'Obstruction', 'lights, red', 'obs') +
      D.box(510, 292, 160, 46, 'Highest point', 'red light', 'top');
    return ETO.fig({ id: 'plan', title: 'Helideck lighting (simplified – tap a part)', w: 760, h: 380, minw: 620, svg: s,
      keys: {
        per: ['Perimeter lights', 'Green, omnidirectional, at not more than 3 m intervals around the TLOF, at least four along each side of a square or rectangular deck including the corners; not over 0.25 m high (MODU Code 13.5.20). Over 60 cd only if a control can reduce them to 60 cd for night use (table 13-2).'],
        tdpm: ['Touchdown / positioning circle', 'A yellow painted circle (MODU Code 13.5.14). CAP 437 adds a lit circle as part of its helideck lighting scheme, as an alternative to floodlighting (from search results – check CAP 437 and the operator).'],
        h: ['Heliport “H”', 'Identification marking at the centre (MODU Code 13.5.5). CAP 437 adds a lit outline “H” to its lighting scheme (from search results).'],
        st: ['Status lights', 'Flashing red: “do not land” or “move clear of landing area”. Visible from every approach direction and while landed (MODU Code 13.5.26). See the Status lights section.'],
        fl: ['Floodlights', 'Located to avoid glare to pilots, aimed so the markings are lit with minimum shadow; alignment checked periodically; same height limit as perimeter lights (MODU Code 13.5.22).'],
        wdi: ['Wind direction indicator', 'Shows the wind over the TLOF, free of disturbance; lit where night helicopter operations take place (MODU Code 13.5.1–13.5.2).'],
        obs: ['Obstruction lights', 'Omnidirectional red, at least 10 cd, on objects that may be a hazard; objects more than 15 m above the landing area get intermediate lights every 10 m (MODU Code 13.5.24).'],
        top: ['Highest-point light', 'Omnidirectional red, 25 to 200 cd, at the highest point of the unit – and near the top of each leg on self-elevating units (MODU Code 13.5.25).'] } }); };

  // ---------- Figure 2: supply, control and HMS ----------
  const FIG2 = () => { const D = ETO.D;
    const s =
      D.box(20, 40, 140, 50, 'Main supply', 'switchboard', 'ms') +
      D.box(20, 130, 140, 50, 'Emergency source', 'emergency SWBD', 'es') +
      D.box(20, 220, 140, 50, 'UPS', 'if fitted', 'ups') +
      D.w('160,65 200,65 200,125 228,125') + D.w('160,155 228,155') + D.w('160,245 200,245 200,170 228,170') +
      D.box(230, 110, 170, 70, 'Helideck lighting', 'panel – circuits', 'panel') +
      D.w('400,145 440,145') + D.w('440,53 440,263') + D.dot(440, 145) +
      D.w('440,53 468,53') + D.box(470, 30, 150, 46, 'Perimeter lights', 'and circle / H', 'per') +
      D.w('440,123 468,123') + D.dot(440, 123) + D.box(470, 100, 150, 46, 'Floodlights', 'dimmable', 'fl') +
      D.w('440,193 468,193') + D.dot(440, 193) + D.box(470, 170, 150, 46, 'Wind indicator', 'light', 'wdi') +
      D.w('440,263 468,263') + D.box(470, 240, 270, 46, 'Status lights', 'flashing red – do not land', 'st') +
      D.box(230, 300, 170, 50, 'Toxic gas alarm', 'F&G system', 'gas') + SG('400,325 545,325 545,288', 'x') +
      D.box(600, 310, 140, 50, 'Manual switch', 'at the helideck', 'man') + SG('670,310 670,288', 'x') +
      D.box(20, 400, 150, 50, 'Motion sensor', 'pitch, roll, heave', 'mru') + SG('170,425 228,425', 'x') +
      D.box(230, 400, 170, 50, 'HMS computer', 'motion at helideck', 'hms') + SG('400,425 468,425', 'x') +
      D.box(470, 400, 200, 50, 'HMS display', 'aeromobile VHF station', 'disp');
    return ETO.fig({ id: 'supply', title: 'Helideck supply, status-light control and HMS (simplified – tap a part)', w: 760, h: 470, minw: 620, svg: s,
      keys: {
        ms: ['Main supply', 'From the main switchboard – check the drawings for the feeder.'],
        es: ['Emergency source', 'On MODUs the emergency source supplies emergency lighting for 18 h on helidecks, including perimeter and status lights, wind direction indicator illumination and related obstruction lights (MODU Code 5.4.6.1.8).'],
        ups: ['UPS', 'Some units add a UPS to the helideck lighting – check the drawings. Batteries: see Battery & UPS Systems.'],
        panel: ['Helideck lighting panel', 'Feeds the lighting circuits. Higher-intensity perimeter lighting must be reducible to 60 cd for night use (MODU Code table 13-2).'],
        per: ['Perimeter, circle and H', 'Green perimeter lights (MODU Code 13.5.20); CAP 437 adds lit circle and H (from search results).'],
        fl: ['Floodlights', 'Avoid glare to pilots; alignment checked periodically (13.5.22).'],
        wdi: ['Wind direction indicator light', 'Lit where night helicopter operations take place (13.5.2).'],
        st: ['Status lights', '120 flashes per minute, reduced to 60 with a helicopter on deck; dimmable to 60 cd while landed; full intensity within 3 s; no single failure may stop the system (13.5.26).'],
        gas: ['Toxic gas alarm', 'The status lights start automatically on the toxic gas alarm (13.5.26). For H₂S: if the alarm at the main control point is not answered within 2 min, the status light is activated automatically (9.12.1). See Fire &amp; Gas Systems – Offshore.'],
        man: ['Manual switch', 'Manual activation at the helideck, and a facility there to override the automatic activation (13.5.26 .7).'],
        mru: ['Motion sensor', 'Electronic motion sensing to measure or calculate pitch, roll and heave at the helideck about the true vertical (MODU Code 13.6).'],
        hms: ['HMS computer', 'Works out the helideck motion and the report for the pilot. The form of the report is agreed with the aeronautical service provider (13.6).'],
        disp: ['HMS display', 'Located at the aeromobile VHF radio station so the information can be relayed to the pilot (13.6). Radio: see GMDSS &amp; Radio Equipment.'] } }); };

  const SRC = [
    ['IMO – Resolution A.1023(26), 2009 MODU Code: chapter 13 helicopter facilities, 5.4.6 emergency source, 9.12 H₂S detection', 'https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/AssemblyDocuments/A.1023(26).pdf'],
    ['UK CAA – CAP 437, Standards for offshore helicopter landing areas (reference only – not opened)', 'https://www.caa.co.uk/publication/download/12321'],
    ['SKYbrary – CAP 437 7th edition summary (reference only – not opened)', 'https://skybrary.aero/bookshelf/cap-437-standards-offshore-helicopter-landing-areas-7th-ed']];

  const S = [
    ['overview', '🚁', 'Overview', () =>
      '<p>On offshore units and many offshore vessels the helideck has its own lighting, status lights and a helideck monitoring system (HMS). The ETO keeps them working, tests them with the helicopter landing officer (HLO) and makes sure they stay on when main power is lost.</p>' +
      L([
        'This page uses the 2009 MODU Code (chapter 13) as its main source. The UK CAA’s CAP 437 is widely used offshore and goes further – parts of it are given here from search results only.',
        'Lighting in general, maintenance and LED retrofits: ' + A('lightingguide.html', 'Lighting Systems') + '.',
        'Gas alarms that start the status lights: ' + A('firegas.html', 'Fire &amp; Gas Systems – Offshore') + '. Wind data: ' + A('anemometer.html', 'Anemometer &amp; Wind Sensors') + '.']) + NOTE
    ],
    ['lighting', '💡', 'Helideck lighting', () =>
      FIG1() +
      TB(['Elevation', 'Perimeter light intensity (MODU Code table 13-2)'], [
        ['0° – 90°', '60 cd maximum*'],
        ['> 20° – 90°', '3 cd minimum'],
        ['> 10° – 20°', '15 cd minimum'],
        ['0° – 10°', '30 cd minimum']]) +
      L([
        '*Higher intensity for poor daylight visibility is allowed only with a control to reduce it to not more than 60 cd for night use.',
        'Perimeter lights: green, omnidirectional, at not more than 3 m intervals, at least four along each side including the corners, not over 0.25 m high (0.05 m on small decks under 13.3.3). Flush lights may be used at the inboard edge (13.5.20).',
        'Floodlights: no glare to pilots, markings lit with minimum shadow, alignment checked periodically, same height limit (13.5.22).',
        'CAP 437 scheme: perimeter lights plus a lit touchdown / positioning circle and a lit outline “H”, as an alternative to floodlighting (from search results – check the current CAP 437 edition and the helicopter operator).']) + NOTE
    ],
    ['status', '🔴', 'Status lights', () =>
      '<p>Status lights warn the pilot of a condition on the unit that may be hazardous to the helicopter or its occupants. A flashing red light means “do not land” or “move clear of landing area” (MODU Code 13.5.26 and its footnote).</p>' +
      TB(['MODU Code 13.5.26', 'Requirement'], [
        ['Start', 'Automatically on the toxic gas alarm, and by hand at the helideck'],
        ['Override', 'Facility at the helideck to override automatic activation'],
        ['Location', 'On or next to the helideck; extra lights elsewhere if needed for 360° visibility'],
        ['Intensity', 'At least 700 cd between 2° and 10° elevation, at least 176 cd at other angles'],
        ['Helicopter on deck', 'Dimmable to not more than 60 cd; flash rate reduced from 120 to 60 per minute'],
        ['Flash', '120 flashes per minute; several lights synchronised; duty cycle not over 50 %'],
        ['Response', 'Full intensity within 3 s'],
        ['Failure', 'No single failure may stop the system; 60 flashes per minute acceptable for a limited period after a failure'],
        ['Repeater lights', '16 cd minimum, 60 cd maximum']]) +
      L(['H₂S: if the alarm at the main control point is not answered within 2 minutes, the status light is activated automatically (MODU Code 9.12.1).']) + NOTE
    ],
    ['obstruct', '🗼', 'Obstruction lighting', () =>
      L([
        'Omnidirectional red lights of at least 10 cd on objects that may be a hazard to helicopters (MODU Code 13.5.24).',
        'Objects more than 15 m above the landing area: intermediate red lights every 10 m down to landing-area level, unless obscured (13.5.24 .1).',
        'Flare booms, towers and jack-up legs may be floodlit instead, without spoiling the pilot’s night vision (13.5.24 .2–.3).',
        'Highest point of the unit: omnidirectional red, 25 to 200 cd; on self-elevating units also near the top of each leg (13.5.25).',
        'Crane booms and legs near the helideck must be visible by day – painted bands where needed (13.5.23). Cranes: ' + A('craneguide.html', 'Cranes') + '.',
        'Marine marking lights, fog signals and aviation lights away from the helideck: ' + A('offmark.html', 'Obstruction &amp; Offshore Marking Lights') + '.']) + NOTE
    ],
    ['wdi', '🎏', 'Wind direction indicator', () =>
      L([
        'Shows the wind over the TLOF, away from airflow disturbance and rotor downwash; extra indicators where the TLOF may have disturbed air flow (MODU Code 13.5.1).',
        'Lit where night helicopter operations take place (13.5.2).',
        'Truncated fabric cone, at least 1.2 m long, 0.3 m and 0.15 m diameter (13.5.3).',
        'Its light is on the emergency supply with the other helideck lights (5.4.6.1.8).']) + NOTE
    ],
    ['hms', '📈', 'Helideck monitoring system', () =>
      FIG2() +
      L([
        'Surface units should have an electronic motion-sensing system that measures or calculates pitch, roll and heave at the helideck about the true vertical datum (MODU Code 13.6).',
        'The display is at the aeromobile VHF radio station so the information can be relayed to the pilot; the form of the report is agreed with the aeronautical service provider (13.6).',
        'Wind data for the helideck report usually comes from the unit’s wind sensors – see ' + A('anemometer.html', 'Anemometer &amp; Wind Sensors') + '.']) + NOTE
    ],
    ['supply', '🔌', 'Power supply', () =>
      L([
        'MODUs: the emergency source supplies emergency lighting for 18 h on helidecks, including perimeter and status lights, wind direction indicator illumination and related obstruction lights (MODU Code 5.4.6.1.8).',
        'Signalling lights and sound signals for marking offshore structures: 4 days (5.4.6.3).',
        'Some units add a UPS – check the drawings. ' + A('upsguide.html', 'Battery &amp; UPS Systems') + '.',
        'Emergency switchboard: ' + A('switchboards.html', 'Main &amp; Emergency Switchboards') + '.']) + NOTE
    ],
    ['rules', '📜', 'Rules', () =>
      TB(['Rule', 'What it covers'], [
        ['MODU Code 2009 ch. 13', 'Helideck markings, lighting, status lights, motion sensing'],
        ['MODU Code 5.4.6', 'Emergency source – helideck lighting 18 h'],
        ['MODU Code 9.12', 'H₂S alarm and automatic status light'],
        ['CAP 437 (UK CAA)', 'Offshore helicopter landing area standards, incl. lighting scheme (from search results)'],
        ['ICAO Annex 14', 'Aeronautical light colours referred to by the MODU Code']]) +
      L(['Coastal States can have their own helideck requirements, and the Administration may give exemptions or equivalents (MODU Code 13.7) – check what applies where the unit works.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'Every helideck lighting circuit, its breaker, and which supply it is on after a blackout.',
        'How the status lights start: gas alarm input, manual switch, override.',
        'How to dim the perimeter lights and the status lights for night and helicopter-on-deck.',
        'The HMS sensors, computer and display, and who reads it to the pilot.',
        'Spare lamps or LED units for every helideck light type.',
        'Work with the HLO – no helideck test without them knowing.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & tests', () =>
      TB(['Item', 'Check'], [
        ['Perimeter lights', 'All lit, correct colour, none missing or damaged'],
        ['Circle / H lighting', 'All segments lit (if fitted)'],
        ['Floodlights', 'Lit, aim and alignment, no glare'],
        ['Status lights', 'Manual start, automatic start from the gas alarm, override, flash rate, dimming'],
        ['Wind indicator', 'Light working; sock condition'],
        ['Obstruction lights', 'All lit, including highest point'],
        ['Emergency supply', 'Lights stay on with main power off'],
        ['HMS', 'Values sensible, display at the radio station working']]) +
      L(['Test before flights as the operator and HLO require. Planned maintenance: ' + A('maintenance.html', 'Preventive Maintenance &amp; Spares') + '.']) + NOTE
    ],
    ['trouble', '🔧', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely causes', 'Check'], [
        ['Group of perimeter lights out', 'Circuit breaker, cable damage, water in a junction box', 'Breaker, insulation, junction boxes'],
        ['Single light out', 'Lamp or LED unit, connector', 'Replace the unit; check the seal'],
        ['Status lights do not start on gas alarm', 'Signal from F&amp;G, relay, controller', 'Input from F&amp;G, controller, test manually'],
        ['Status lights not synchronised', 'Controller or sync link fault', 'Controller and links per the maker'],
        ['Lights out after blackout', 'Not on emergency supply or UPS fault', 'Supply changeover and UPS'],
        ['HMS values frozen or odd', 'Sensor fault, link, computer', 'Sensor status, data link, computer']]) +
      L(['General method: ' + A('troubleshoot.html', 'Troubleshooting Assistant') + '.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>The MODU Code text was used to check the facts on this page. CAP 437 could not be opened from here – the lit circle and “H” are from search results. Check the current CAP 437 edition, coastal State rules and the helicopter operator’s requirements. Links open in a new tab; pages can move or change.</p>' + sourceList(SRC)
    ]
  ];
  ETO.page({
    title: 'Helideck Lighting & Monitoring (Guide)', icon: '🚁', accent: '#0e7490',
    subtitle: 'Helideck electrical systems for the offshore ETO: perimeter lights and floodlights, status lights, obstruction lights, wind indicator, helideck monitoring system, emergency supply, MODU Code chapter 13, tests and troubleshooting.',
    refs: ['MODU Code ch. 13', 'MODU Code 5.4.6', 'CAP 437'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
