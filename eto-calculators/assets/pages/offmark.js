(function () {
  const { heading: H, stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const NOTE = '<p>General guidance on obstruction and marking lights on offshore installations, offshore units and wind turbines. The figures quoted are from UK rules (DECC Standard Marking Schedule, UK Air Navigation Order) and the IMO MODU Code – the coastal State, its aviation authority, the consent for the installation, the class society and the maker’s manual always govern. Points marked “search only” come from search results, not from documents read for this page; points marked “typical” or “common practice” are general practice, not quoted rules.</p>';
  const SRC = [
    ['UK DECC – Standard Marking Schedule for Offshore Installations (DECC 04/11): main and secondary lights, subsidiary red lights, fog signals, identification panels, moorings and buoys', 'https://assets.publishing.service.gov.uk/government/uploads/system/uploads/attachment_data/file/208141/Standard_Marking_Schedule.pdf'],
    ['UK – The Air Navigation Order 2016 (SI 2016/765), article 223: Lighting of wind turbine generators in United Kingdom territorial waters', 'https://www.legislation.gov.uk/uksi/2016/765/article/223'],
    ['UK – The Air Navigation Order 2016 (SI 2016/765), article 222: Lighting of en-route obstacles (150 m and above)', 'https://www.legislation.gov.uk/uksi/2016/765/article/222'],
    ['IMO – Resolution A.1023(26), 2009 MODU Code: 13.5.23 – 13.5.25 obstacle marking and lighting near the helideck, 5.4.6 emergency source', 'https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/AssemblyDocuments/A.1023(26).pdf'],
    ['Search only – IALA Guideline G1162, The marking of offshore man-made structures, Ed. 1.1 (December 2021)', 'https://www.transportstyrelsen.se/globalassets/global/sjofart/dokument/sjotrafik_dok/iala_g1162-ed1.1_the-marking-of-offshore-man-made-structures-dec2021.pdf'],
    ['Search only – IALA Recommendation R0139 (O-139), The marking of man-made structures, Ed. 3.0 (December 2021)', 'https://www.transportstyrelsen.se/globalassets/global/sjofart/dokument/sjotrafik_dok/iala_r0139_ed3.0_the_marking_of_man-made_structures_0-139_dec2021.pdf'],
    ['Search only – ICAO Annex 14 Vol I chapter 6 obstacle light types and intensities, as summarised by a lighting maker (Flash Technology)', 'https://www.flashtechnology.com/icao-annex-14-obstacle-lighting/'],
    ['Search only – UK CAA, Lighting and marking of obstacles', 'https://www.caa.co.uk/commercial-industry/airspace/event-and-obstacle-notification/lighting-and-marking-of-obstacles/']];

  // ---------- Figure 1: offshore installation lights (tap-to-explore) ----------
  const FIG1 = () => { const D = ETO.D;
    const lamp = (x, y, k, col, r = 7) => D.hs(k, `<circle cx="${x}" cy="${y}" r="${r + 6}" style="fill:${col};opacity:.22"/><circle cx="${x}" cy="${y}" r="${r}" style="fill:${col};stroke:#334155;stroke-width:1.4"/>`);
    const W = '#fde68a', R = '#ef4444';
    let s = `<rect x="0" y="380" width="880" height="60" style="fill:color-mix(in srgb,#0284c7 18%,var(--card))"/>` + D.t(870, 400, 'sea level (MHWS)', 'bs', 'end');
    s += `<path d="M230 320V440" style="stroke:#64748b;stroke-width:5;fill:none"/><path d="M570 320V440" style="stroke:#64748b;stroke-width:5;fill:none"/>`;
    s += D.hs('top', `<rect x="200" y="220" width="400" height="100" rx="4" style="fill:color-mix(in srgb,#64748b 12%,var(--card));stroke:#64748b;stroke-width:2"/>`);
    s += D.hs('der', `<path d="M430 220L470 70L510 220M440 182H500M450 145H490M460 108H480" style="stroke:#64748b;stroke-width:3;fill:none"/>`);
    s += D.hs('crane', `<path d="M250 220V190M250 190L120 112M250 190L200 150L120 112" style="stroke:#64748b;stroke-width:3;fill:none"/>`);
    s += D.hs('hd', `<path d="M600 200H760M600 280L660 200" style="stroke:#64748b;stroke-width:5;fill:none"/>`) + D.t(680, 190, 'Helideck', 'lb');
    // power: panel and independent supply
    s += D.box(220, 236, 150, 50, 'Navaid panel', 'monitor + switchover', 'pan', '', 'alt');
    s += D.box(400, 236, 180, 50, 'Independent supply', 'secondary systems ≥ 96 h', 'bat', '', 'alt');
    s += D.w('400,261 370,261') + D.w('220,248 200,248') + D.w('220,276 200,276') + D.w('290,286 290,334');
    // lights
    s += lamp(200, 248, 'mw', W) + D.t(186, 244, 'Main light', 'lb', 'end') + D.t(186, 228, 'white Mo(U)', 'bs', 'end');
    s += lamp(200, 276, 'sec', W, 5) + D.t(186, 292, 'Secondary light', 'lb', 'end');
    s += lamp(600, 312, 'rd', R) + D.t(616, 338, 'Red edge light', 'lb', 'start') + D.t(616, 354, 'red Mo(U)', 'bs', 'start');
    s += lamp(470, 66, 'avt', R) + D.t(488, 70, 'Highest point – red', 'lb', 'start');
    s += lamp(450, 145, 'avi', R, 5) + D.t(432, 149, 'Intermediate red', 'lb', 'end');
    s += lamp(120, 112, 'crn', R, 5) + D.t(120, 92, 'Obstacle red', 'lb');
    // fog signal and identification panel
    s += D.hs('fog', `<path d="M280 334H300L312 352H268Z" style="fill:#94a3b8;stroke:#334155;stroke-width:1.4"/>`) + D.t(322, 350, 'Fog signal', 'lb', 'start');
    s += D.hs('id', `<path d="M536 355H570" style="stroke:#64748b;stroke-width:3"/><rect x="436" y="336" width="100" height="38" rx="2" style="fill:#facc15;stroke:#111827;stroke-width:1.4"/><text x="486" y="360" text-anchor="middle" style="fill:#111827;font-weight:800;font-size:13px">ALPHA 1</text>`);
    // height of main light above MHWS
    s += `<line class="ar" x1="40" y1="380" x2="40" y2="250" marker-start="url(#ah)" marker-end="url(#ah)"/>` + D.t(52, 334, '12 – 30 m', 'bs', 'start') + D.t(52, 350, 'above MHWS', 'bs', 'start');
    return ETO.fig({ id: 'plat', title: 'Fixed offshore installation – marine marking (UK schedule values) and helideck-area obstacle lights (MODU Code) – tap a part', w: 880, h: 440, minw: 680, svg: s,
      keys: {
        mw: ['Main light (white)', 'Flashing white, Morse letter “U” every 15 s; mounted 12 – 30 m above MHWS (sea level on floating rigs or vessels), up to 35 m in exceptional cases; unobstructed in every direction; effective intensity at least 12,000 cd after lantern losses; shown from 15 minutes before sunset to sunrise and whenever visibility in any direction is 2 miles or less (DECC Standard Marking Schedule 3.1).'],
        sec: ['Secondary light', 'Comes on automatically if the main white light fails; same Morse “U” and mounting; at least 1,200 cd; at least 96 hours at full power from a source independent of the main light’s supply (Schedule 3.1(f)).'],
        rd: ['Subsidiary red light', 'Flashing red, same Morse “U” character, in unison with the other red lights (not necessarily with the white); placed to show the horizontal extent of the structure except corners already marked by a main white light; at least 15 cd; shown from 15 minutes before sunset to sunrise (Schedule 3.2).'],
        fog: ['Fog signal', 'Sounds Morse “U” in a 30 s cycle whenever visibility in any direction is 2 sea miles or less; emitters 12 – 35 m above MHWS with a usual range of at least 2 sea miles; a secondary fog signal (at least ½ sea mile) takes over automatically; main and secondary each run at least 96 h from a supply independent of the main supply (Schedule 4).'],
        id: ['Identification panel', 'Name or designation of the structure in black letters at least 1 m high on yellow; at least one panel visible from any direction; illuminated unless retro-reflective (Schedule 5). “ALPHA 1” is an example name.'],
        pan: ['Navaid panel (typical)', 'Controls and monitors the lights and fog signals and switches to the secondary systems on failure (typical arrangement – the schedule requires the automatic switchover, not a particular panel). Faults normally alarm in the control room (typical).'],
        bat: ['Independent supply', 'The secondary light and both fog signals need at least 96 hours at full power from a source independent of the main supply (Schedule 3.1(f), 4(f)) – usually batteries with chargers (typical) – ' + A('upsguide.html', 'Battery &amp; UPS Systems') + '.'],
        avt: ['Highest point light', 'Near the helideck: omnidirectional red light of 25 – 200 cd at the highest point of the unit; on self-elevating units also near the top of each leg (MODU Code 13.5.25). Tall structures away from helidecks follow the aviation authority’s rules – see Aviation obstruction lights.'],
        avi: ['Intermediate red lights', 'Objects more than 15 m above the landing area get intermediate red lights at 10 m intervals down to landing-area level, unless obscured by other objects (MODU Code 13.5.24.1).'],
        crn: ['Obstacle light (crane)', 'Objects that may be a hazard to helicopters carry omnidirectional red lights of at least 10 cd (MODU Code 13.5.24); crane booms near the helideck may also need painted bands for day visibility (13.5.23) – ' + A('craneguide.html', 'Cranes') + '.'],
        hd: ['Helideck', 'Helideck perimeter, floodlights, status lights and their obstacle lights: ' + A('helideck.html', 'Helideck Lighting &amp; Monitoring') + '.'],
        top: ['Topsides', 'Main and red lights mark the extent of the structure seen from approaching vessels (Schedule 3).'],
        der: ['Derrick / tower', 'A tall object near the helideck: red light at the top and intermediate lights, or floodlighting (MODU Code 13.5.24 – 13.5.25).'],
        crane: ['Crane', 'Crane booms are obstacles to helicopters when near the flight path (MODU Code 13.5.23 – 13.5.24).'] } });
  };

  // ---------- Figure 2: Morse "U" timing (tap) ----------
  const FIG2 = () => { const D = ETO.D;
    const pl = (x1, x2, y0, y1, k, col) => D.hs(k, `<rect x="${x1}" y="${y1}" width="${x2 - x1}" height="${y0 - y1}" style="fill:${col};stroke:#334155;stroke-width:1.2"/>`);
    const LY = 110, LH = 76, FY = 285, FH = 250, sc = 22, x0 = 90;
    let s = D.t(30, 36, 'Main and red lights – Morse “U” every 15 s (not to scale)', 'lb', 'start');
    s += `<line class="ax" x1="${x0 - 20}" y1="${LY}" x2="790" y2="${LY}"/>`;
    s += pl(90, 120, LY, LH, 'ld', '#fde68a') + pl(150, 180, LY, LH, 'ld', '#fde68a') + pl(210, 300, LY, LH, 'ldash', '#fde68a') + pl(690, 720, LY, LH, 'ld', '#fde68a');
    s += D.t(105, 68, 'dot', 'bs') + D.t(165, 68, 'dot', 'bs') + D.t(255, 68, 'dash', 'bs');
    [[105, '1'], [135, '1'], [165, '1'], [195, '1'], [255, '3']].forEach(([x, t]) => { s += D.t(x, 126, t, 'bs'); });
    s += D.hs('le', `<rect class="hit" x="310" y="70" width="370" height="40" style="fill:transparent"/>`) + D.t(495, 98, 'eclipse 8 – 12 s', 'lb');
    s += `<line class="ar" x1="90" y1="146" x2="690" y2="146" marker-start="url(#ah)" marker-end="url(#ah)"/>` + D.hs('lp', D.t(390, 164, 'period 15 s', 'lb'));
    s += D.t(30, 206, 'Fog signal – Morse “U” every 30 s (to scale)', 'lb', 'start');
    s += `<line class="ax" x1="${x0 - 20}" y1="${FY}" x2="790" y2="${FY}"/>`;
    const fb = (a, b) => pl(x0 + a * sc, x0 + b * sc, FY, FH, 'fb', 'color-mix(in srgb,#0ea5e9 55%,var(--card))');
    s += fb(0, 0.75) + fb(1.75, 2.5) + fb(3.5, 6);
    s += `<line class="ar" x1="${x0}" y1="236" x2="${x0 + 6 * sc}" y2="236" marker-start="url(#ah)" marker-end="url(#ah)"/>` + D.t(x0 + 3 * sc, 228, 'U = 6 s', 'bs');
    s += D.hs('fs', `<rect class="hit" x="${x0 + 6 * sc + 4}" y="250" width="${24 * sc - 8}" height="35" style="fill:transparent"/>`) + D.t(x0 + 18 * sc, 274, 'silent 24 s', 'lb');
    [[0, '0'], [6, '6 s'], [30, '30 s']].forEach(([t, l]) => { s += `<line class="ax" x1="${x0 + t * sc}" y1="${FY}" x2="${x0 + t * sc}" y2="${FY + 6}"/>` + D.t(x0 + t * sc, FY + 22, l, 'bs'); });
    return ETO.fig({ id: 'mou', title: 'Morse letter “U” (· · —) on the lights and the fog signal – UK schedule timings (tap a part)', w: 820, h: 320, minw: 620, svg: s,
      keys: {
        ld: ['Dot', 'Each dot lasts as long as the dark gap between the dots and the gap between the second dot and the dash (Schedule 3.1(a)(i)). The schedule does not set the dot length itself – the lantern maker sets the character.'],
        ldash: ['Dash', 'Three times the length of a dot (Schedule 3.1(a)(ii)).'],
        le: ['Eclipse', 'Dark period between successive letters: not less than 8 s and not more than 12 s (Schedule 3.1(a)(iii)).'],
        lp: ['Period', 'The letter “U” is shown every 15 seconds; the red subsidiary lights use the same character (Schedule 3.1(a), 3.2(a)).'],
        fb: ['Fog blasts', 'Blast 0.75 s – silent 1.00 s – blast 0.75 s – silent 1.00 s – blast 2.50 s: the letter takes 6 s (Schedule 4(c)).'],
        fs: ['Silent period', '24 s of silence – total period 30 s (Schedule 4(c)). The fog signal sounds whenever visibility in any direction is 2 sea miles or less (4(b)).'] } });
  };

  const S = [
    ['two', '🗼', 'Two jobs, two rulebooks', () =>
      FIG1() +
      TB(['Warns', 'Lights and signals', 'Who sets the rules'], [
        ['Ships', 'Main white light and secondary light (Morse “U”), red edge lights, fog signals, identification panels', 'Coastal State, as a condition of the consent for the installation – UK: DECC Standard Marking Schedule; internationally IALA G1162 / R0139 (search only)'],
        ['Aircraft (en route)', 'Red (or white) obstruction lights on tall structures and wind turbines', 'Aviation authority – UK: Air Navigation Order 2016 articles 222 and 223; internationally ICAO Annex 14 chapter 6 (search only)'],
        ['Helicopters at the unit', 'Red obstacle lights near the helideck, highest-point light, floodlit or painted obstacles', 'IMO MODU Code chapter 13 and the helideck standard – ' + A('helideck.html', 'Helideck Lighting &amp; Monitoring')]]) +
      L([
        'The UK schedule applies to the structure “or vessel” – floating rigs and production vessels at a consented location are included, with heights measured from sea level (Schedule 3.1(b)).',
        'The schedule does not change what a vessel must show under the Collision Regulations (COLREG) – a unit under way shows its ' + A('navlights.html', 'Navigation Lights') + ' (Schedule 1(c)).',
        'No radio or radar beacon in the marine bands may be installed on the structure without approval (Schedule 2).']) + NOTE
    ],
    ['lights', '💡', 'Marine marking lights', () =>
      FIG2() +
      TB(['Light', 'Character', 'Intensity (effective, after losses)', 'When shown', 'UK schedule'], [
        ['Main light – white', 'Morse “U” every 15 s, lights in unison', '≥ 12,000 cd; beam not above or below the horizon; vertical beam ≥ 2.5°', '15 min before sunset to sunrise, and when visibility ≤ 2 miles', '3.1'],
        ['Secondary light – white', 'Same Morse “U”', '≥ 1,200 cd', 'Automatically on failure of the main light; ≥ 96 h on an independent supply', '3.1(f)'],
        ['Subsidiary lights – red', 'Same Morse “U”, red lights in unison', '≥ 15 cd (after the red filter)', '15 min before sunset to sunrise', '3.2']]) +
      L([
        'Main lights are mounted 12 – 30 m above MHWS (sea level on floating units) so that a flashing white light is seen in every direction; up to 35 m where the platform height makes that impossible, with the beam aimed at the horizon (3.1(b), (d)).',
        'Red lights mark the horizontal extent of the structure where a white light is not already at that corner, each with the widest arc seen by approaching vessels (3.2(b)).',
        'Effective intensity of a flashing light is lower than its steady intensity; the schedule calls for the IALA method to work it out (Schedule 3).',
        'Self-contained solar lanterns are used on some small and unmanned structures (typical) – ' + A('solarpv.html', 'Solar PV on Ships &amp; Offshore') + '.']) + NOTE
    ],
    ['fog', '📢', 'Fog signals & identification panels', () =>
      TB(['Item', 'UK schedule requirement'], [
        ['Character', 'Morse “U”: blast 0.75 s, silent 1 s, blast 0.75 s, silent 1 s, blast 2.5 s, silent 24 s – period 30 s (4(c))'],
        ['When', 'Whenever visibility in any direction is 2 sea miles or less (4(b))'],
        ['Mounting and range', '12 – 35 m above MHWS (sea level on floating units); usual range at least 2 sea miles in any direction (4(d))'],
        ['Secondary fog signal', 'Independent of the main signal, usual range at least ½ sea mile; comes on automatically on total failure, or if a partial failure drops the range below ½ sea mile (4(e))'],
        ['Endurance', 'Main and secondary each at least 96 h at full power from a supply independent of the main supply (4(f))'],
        ['Several emitters', 'No two electromagnetic emitters closer than 10 Hz in frequency, except vertical stacks (4(g))'],
        ['Identification panels', 'Black letters / figures at least 1 m high on yellow; at least one visible from any direction; lit, unless retro-reflective (5)']]) +
      L([
        'A visibility (fog) detector often switches the fog signal and daytime lights automatically (typical) – check it with the maker’s test procedure.',
        'Ship whistles follow different rules – ' + A('whistle.html', 'Ship’s Whistle &amp; Sound Signals') + '.']) + NOTE
    ],
    ['avi', '✈️', 'Aviation obstruction lights', () =>
      H('Wind turbines in UK territorial waters (Air Navigation Order 2016 art. 223)') + L([
        'Applies to wind turbine generators <b>60 m or more</b> above sea level at highest astronomical tide; the height includes the blade tip if higher than the structure (223(1), (12)).',
        'At least one <b>medium intensity steady red</b> light as close as practicable to the top of the fixed structure (the nacelle), showing in all directions (223(2), (4)).',
        'Peak beam elevated <b>3 – 4°</b> above horizontal; 20 – 45 % of the minimum peak intensity at the horizontal; not more than 10 % at 1.5° or more below (223(5)).',
        'In a group of four or more turbines, with CAA permission only those on the periphery need the light (223(3)).',
        'Shown by night; a failed light is repaired or replaced as soon as reasonably practicable (223(6), (7)).',
        'When visibility from every turbine in the group is more than <b>5 km</b>, intensity may be reduced to not less than <b>10 %</b> of the minimum peak intensity (223(8)).']) +
      H('Other tall structures (art. 222)') + L([
        'An en-route obstacle is any structure <b>150 m or more</b> above ground level (not near a licensed aerodrome): medium intensity steady red lights at the top and at intermediate levels spaced not more than <b>52 m</b> apart, showing in all directions (222(1), (4), (8)).']) +
      H('ICAO light types (search only – maker’s summary of Annex 14, check the current Annex)') + TB(['Type', 'Light', 'Peak intensity (night)'], [
        ['Low intensity A', 'Fixed red', '10 cd'], ['Low intensity B', 'Fixed red', '32 cd'],
        ['Medium intensity C', 'Steady red', '2,000 cd'], ['High intensity A', 'Flashing white', '2,000 cd at night, 200,000 cd by day']]) +
      L(['Near a helideck the MODU Code values apply: obstacles at least 10 cd red, intermediate lights every 10 m above 15 m, highest point 25 – 200 cd (13.5.24 – 13.5.25) – details in ' + A('helideck.html', 'Helideck Lighting &amp; Monitoring') + '.',
        'Helideck lighting, including related obstruction lights, is on the emergency source on MODUs (MODU Code 5.4.6) – ' + A('lightingguide.html', 'Lighting Systems') + '.']) + NOTE
    ],
    ['duties', '📋', 'ETO duties & records', () =>
      L([
        'The operator must have an <b>auditable system</b> to make sure the aids-to-navigation requirements are met at all times (Schedule 1(a)).',
        'Keep a <b>written record</b> of the date and time of inspections, faults found and repairs made – inspectors may ask for it (1(a)).',
        'Correct any deficiency quickly, <b>even while the secondary systems are running</b> (1(b)).',
        'If light intensity, flash interval or fog-signal volume is found to be significantly below the schedule, <b>advise the UK Hydrographic Office</b> so it can decide on navigational warnings, and copy the report to the Department that issued the consent (1(b)).',
        'Aviation lights: a failed light that must be shown at night is repaired or replaced as soon as reasonably practicable (ANO 222(3), 223(7)); local procedures normally also report it to the aviation authority (typical).']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & troubleshooting', () =>
      TB(['Interval (typical)', 'Task'], [
        ['Daily / each night', 'All navaid and obstruction lights lit and flashing correctly; no alarms on the navaid panel'],
        ['Weekly', 'Switch to the secondary light and secondary fog signal and back; fog signal test as the maker allows'],
        ['Monthly', 'Battery voltage and charger output; lantern lenses clean; photocell and visibility detector working'],
        ['Yearly / maker’s interval', 'Battery capacity test against the 96 h requirement; lamp or LED module change; earthing and cable glands; ID panel lighting']]) +
      L(['Intervals are common practice – follow the maker, the company PMS and the consent conditions. Record every check (Schedule 1(a)). High lights need work-at-height control and a permit.']) +
      TB(['Symptom', 'Likely causes', 'Checks / actions'], [
        ['Main light off, secondary on', 'Lamp / LED module failed, supply lost, flasher unit fault', 'Check supply and flasher; repair quickly – record it; report to UKHO if the light is significantly below spec'],
        ['Light on in daytime', 'Photocell dirty, failed or shaded, or visibility detector calling for low visibility', 'Clean and test the photocell; check the visibility detector'],
        ['Wrong character (not Morse “U”)', 'Flasher / controller setting, lights not in unison', 'Check the controller and synchronisation; compare with the schedule timing'],
        ['Fog signal weak or silent', 'Emitter or amplifier fault, supply, visibility detector', 'Test with the maker procedure; confirm secondary signal takes over'],
        ['Secondary systems do not last', 'Aged batteries, charger fault', 'Capacity test; check charger – ' + A('upsguide.html', 'Battery &amp; UPS Systems')],
        ['Earth fault alarm on the navaid circuit', 'Water in an outdoor lantern or junction box', 'Find it – ' + A('earthfault.html', 'Earth Fault Hunting')]]) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'Which lights warn ships and which warn aircraft, and which rules your installation was consented under.',
        'What Morse “U” looks and sounds like, and the 15 s light and 30 s fog periods.',
        'Where the main and secondary lights, fog signals and their supplies are, and how the switchover works.',
        'That secondary systems must run 96 h on their own supply – battery condition matters.',
        'How to record checks, faults and repairs, and when to report a deficiency to the Hydrographic Office.',
        'The helideck-area obstacle lights in the MODU Code – ' + A('helideck.html', 'Helideck Lighting &amp; Monitoring') + '.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>Documents used to check the facts on this page. The DECC Standard Marking Schedule, Air Navigation Order articles 222 and 223 and the MODU Code were read for this page. The schedule read is edition DECC 04/11 – a later edition may exist, so check the one attached to your installation’s consent. Items marked “search only” were seen in search results but not read in full – check them before relying on them. Links open in a new tab; pages can move or change.</p>' + sourceList(SRC)
    ]
  ];
  ETO.page({
    title: 'Obstruction & Offshore Marking Lights (Guide)', icon: '🗼', accent: '#b91c1c',
    subtitle: 'Lights and signals that warn ships and aircraft of offshore installations, units and wind turbines: main and secondary white Morse “U” lights, red edge lights, fog signals, identification panels, aviation obstruction lights (UK Air Navigation Order, MODU Code), ETO duties and records, maintenance and troubleshooting.',
    refs: ['DECC Standard Marking Schedule', 'UK ANO 2016 arts 222–223', 'MODU Code 13.5'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
