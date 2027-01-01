(function () {
  const { heading: H, stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const NOTE = '<p>General guidance for typical shipboard and offshore cable installations. The flag State rules, the class society’s rules, the approved cable plan, the cable and transit makers’ instructions and the company SMS always govern. Clause numbers refer to the source editions listed under Sources.</p>';
  const SRC = [
    ['DNV – Offshore Standard DNV-OS-D201 Electrical Installations, October 2013 edition: Sec.2 [9.5] cable routing, [10] cable selection; Sec.9 cables; Sec.10 [3] cable installation and [4] inspection and testing', 'https://rules.dnv.com/docs/pdf/DNVPM/codes/docs/2013-10/OS-D201.pdf'],
    ['IACS – Unified Requirement E15 Rev.3 (Dec 2014), Electrical services required to be operable under fire conditions and fire resistant cables (copy hosted by Türk Loydu)', 'https://www.turkloydu.org/pdf-files/iacs-karar-ve-csr-degisimleri/iacs-es-gereklilikleri/UR_E15.pdf'],
    ['UK – Merchant Shipping (Cargo Ship Construction) Regulations 1997, SI 1997/1509, regulation 50 (location and construction of cables)', 'https://www.legislation.gov.uk/uksi/1997/1509/regulation/50']];
  const LD = pts => `<polyline class="ar" points="${pts}"/>`;

  // ---------- Figure 1: cable cross-section ----------
  const FIG1 = () => { const D = ETO.D;
    const cx = 190, cy = 185;
    const ring = (r, fill, extra = '') => `<circle cx="${cx}" cy="${cy}" r="${r}" style="fill:${fill};stroke:#1c1917;stroke-width:1.2" ${extra}/>`;
    let s =
      D.hs('osh', ring(150, '#475569')) +
      D.hs('brd', ring(139, '#a8a29e') + `<circle cx="${cx}" cy="${cy}" r="134" style="fill:none;stroke:#78716c;stroke-width:7;stroke-dasharray:3 2"/>`) +
      D.hs('ish', ring(128, '#94a3b8')) +
      D.hs('fil', ring(117, '#e7e5e4'));
    const cores = [[-90, '#78350f'], [30, '#1f2937'], [150, '#6b7280']];
    cores.forEach(([a, c], i) => {
      const x = cx + 58 * Math.cos(a * Math.PI / 180), y = cy + 58 * Math.sin(a * Math.PI / 180);
      s += D.hs('ins', `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="50" style="fill:${c};stroke:#1c1917;stroke-width:1.2"/>`);
      let st = `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="31" style="fill:#d97706;stroke:#92400e;stroke-width:1.2"/>`;
      [[0, 0], ...[0, 60, 120, 180, 240, 300].map(b => [20 * Math.cos(b * Math.PI / 180), 20 * Math.sin(b * Math.PI / 180)])].forEach(([dx, dy]) => {
        st += `<circle cx="${(x + dx).toFixed(1)}" cy="${(y + dy).toFixed(1)}" r="9.5" style="fill:#f59e0b;stroke:#92400e;stroke-width:1"/>`;
      });
      s += D.hs('con', st);
    });
    // leader lines: start dot on the layer, end at the label
    const lab = [
      ['con', `${cx},127`, 'Conductor', 'stranded copper', 60],
      ['ins', `${cx + 40},135`, 'Insulation', 'EPR / XLPE / HF, 90 °C', 110],
      ['fil', `${cx + 100},150`, 'Filler', 'keeps the cable round', 160],
      ['ish', `${cx + 122},${cy}`, 'Inner sheath / bedding', 'separates braid from cores', 210],
      ['brd', `${cx + 126},231`, 'Braid / armour', 'Cu, Cu alloy or galv. steel', 260],
      ['osh', `${cx + 108},282`, 'Outer sheath', 'e.g. halogen-free SHF1 / SHF2', 310]];
    lab.forEach(([k, p, t, sub, y]) => {
      const [px, py] = p.split(',').map(Number);
      s += LD(`${px},${py} 400,${y - 5} 430,${y - 5}`) + D.dot(px, py) + D.hs(k, `<rect class="hit" x="430" y="${y - 22}" width="300" height="38"/>` + D.t(436, y - 1, t, 'lb', 'start') + D.t(436, y + 13, sub, 'bs', 'start'));
    });
    return ETO.fig({ id: 'xs', title: 'Three-core 0.6/1 kV braided power cable – cross-section (typical, tap a layer)', w: 760, h: 360, minw: 600, svg: s,
      keys: {
        con: ['Conductor', 'Plain or metal-coated annealed copper, stranded to IEC 60228 class 2 (fixed) or class 5 (flexible); class 6 for flexible cables; solid class 1 only for data cables with a suitable termination (DNV-OS-D201 Sec.9 [2.3.1]). Size from the protection used, with minimums – e.g. 1.0 mm² for 0.6/1 kV power cables, 0.5 mm² for 250 V control cables (Sec.9 [2.3.2]).'],
        ins: ['Core insulation', 'Temperature class from the material: PVC 70 °C; EPR, HEPR, XLPE and their halogen-free (HF) types 90 °C; silicone rubber 95 °C, only with a varnished glass braid (DNV-OS-D201 Table 9-1). Cores are identified by colour or number per the cable standard.'],
        fil: ['Filler', 'Non-metallic filling between the cores so the cable is round and the sheath grips evenly (typical construction).'],
        ish: ['Inner sheath / bedding', 'Braid and armour must be separated from the core insulation by an inner non-metallic sheath, tape, fibrous braid or roving (DNV-OS-D201 Sec.9 [2.5.1]).'],
        brd: ['Braid / armour', 'Copper, copper alloy or galvanised steel wire (Sec.9 [2.5.1]). Earthed at both ends for power cables, with exceptions (see Bending, support & termination). Not used as the neutral. Single-core AC cables must not have steel braid or armour (Sec.2 [10.7.4]).'],
        osh: ['Outer sheath', 'At least 85 °C class. Designations: ST2 (PVC-based), SHF1 (halogen-free thermoplastic), SE1 (polychloroprene), SH (chlorosulphonated / chlorinated polyethylene), SHF2 (halogen-free elastomeric) (DNV-OS-D201 Sec.9 [2.6], Table 9-3). Paint must not harm the sheath – check two-component epoxy with the maker (Sec.10 [3.1.2]).'] } });
  };

  // ---------- Figure 2: multi-cable transit through a bulkhead ----------
  const FIG2 = () => { const D = ETO.D;
    let s = D.t(195, 26, 'FRONT VIEW', 'zn') + D.t(620, 26, 'SIDE VIEW (section)', 'zn');
    s += D.hs('frm', `<rect x="40" y="40" width="310" height="270" rx="4" style="fill:none;stroke:#64748b;stroke-width:12"/>`);
    s += D.hs('cmp', `<rect x="52" y="52" width="286" height="34" rx="3" style="fill:color-mix(in srgb,#64748b 30%,var(--card));stroke:#475569;stroke-width:1.6"/><circle cx="110" cy="69" r="7" style="fill:#94a3b8;stroke:#334155"/><circle cx="280" cy="69" r="7" style="fill:#94a3b8;stroke:#334155"/>`) + D.t(195, 74, 'compression unit', 'bs');
    const rows = [92, 162, 232], xs = [54, 125, 196, 267];
    const cab = { '0,0': 1, '0,1': 1, '0,2': 1, '1,0': 1, '1,1': 1, '2,0': 1 };
    rows.forEach((y, r) => {
      xs.forEach((x, c) => {
        const used = cab[`${r},${c}`];
        const mod = `<rect x="${x}" y="${y}" width="69" height="62" style="fill:color-mix(in srgb,#64748b 14%,var(--card));stroke:#475569;stroke-width:1.4"/><line x1="${x}" y1="${y + 31}" x2="${x + 69}" y2="${y + 31}" style="stroke:#475569;stroke-width:1"/>`;
        s += used ? D.hs('mod', mod + `<circle cx="${x + 34.5}" cy="${y + 31}" r="17" style="fill:#475569;stroke:#1c1917;stroke-width:1.2"/><circle cx="${x + 34.5}" cy="${y + 31}" r="7" style="fill:#d97706"/>`) : D.hs('blk', mod);
      });
      s += D.hs('stp', `<rect x="52" y="${y + 63}" width="286" height="6" style="fill:#334155"/>`);
    });
    // side view
    s += D.t(500, 50, 'Space A', 'lb') + D.t(745, 50, 'Space B', 'lb');
    s += D.hs('bhd', `<rect x="612" y="40" width="16" height="270" style="fill:color-mix(in srgb,#64748b 45%,var(--card));stroke:#475569;stroke-width:1.4"/>`) + D.t(620, 330, 'bulkhead / deck', 'bs');
    s += D.hs('frs', `<rect x="590" y="120" width="60" height="110" style="fill:none;stroke:#64748b;stroke-width:6"/>`);
    [140, 175, 210].forEach(y => { s += D.hs('cbs', `<line x1="430" y1="${y}" x2="810" y2="${y}" style="stroke:#475569;stroke-width:9;stroke-linecap:round"/>`); });
    [[520, 'fx1'], [720, 'fx2']].forEach(([x, k]) => {
      s += D.hs(k, `<rect x="${x - 7}" y="128" width="14" height="94" rx="3" style="fill:#f59e0b;stroke:#b45309;stroke-width:1.4"/>`) + LD(`${x},222 ${x},262`) + D.dot(x, 222);
    });
    s += D.t(520, 278, 'fixed', 'bs') + D.t(720, 278, 'fixed', 'bs');
    return ETO.fig({ id: 'mct', title: 'Multi-cable transit (MCT) through a bulkhead or deck – typical, tap a part', w: 830, h: 345, minw: 640, svg: s,
      keys: {
        frm: ['Transit frame', 'Welded into the bulkhead or deck. A penetration must keep the fire and watertight integrity of the division, and be installed to the transit maker’s instructions (DNV-OS-D201 Sec.10 [3.3.1]). Watertight penetrations should be placed as high as practicable (guidance note).'],
        cmp: ['Compression unit', 'Squeezes the rows of modules so they seal around the cables. Tighten to the transit maker’s instruction – a loose or missing compression unit means the transit has lost its fire and water rating (common practice).'],
        mod: ['Module with a cable', 'Two halves with a centre sized to the cable diameter (typical: adjustable peel-off layers). The cable must not chafe (Sec.10 [3.3.6], ref. SOLAS II-1/45.5.5). In “A”, “B” or “F” class divisions, cables should not take up more than 40 % of the transit’s inside cross-section (Sec.10 [3.4.5] interpretation).'],
        blk: ['Spare (solid) module', 'Fills an unused position so the transit stays sealed. Keep spare positions for future cables (common practice); when adding a cable, replace the solid module with a correctly sized one and re-compress per the maker.'],
        stp: ['Stay plate', 'Sits between rows of modules to hold them in place under compression (transit maker’s design – follow the maker’s installation drawing).'],
        bhd: ['Bulkhead or deck', 'The division keeps its class (A, B, watertight). Rated penetrations must be documented (Sec.10 [3.3.1]). Keep cable penetrations at least 300 mm from flanges of steam or hot oil pipes up to D 75 mm and 450 mm for larger pipes (Sec.10 [3.3.5]).'],
        frs: ['Frame (section)', 'Penetration methods: a separate gland per cable, cable transits, or boxes or pipes filled with suitable flame-retardant packing or moulded material, where spaces have different fire or water integrity (Sec.10 [3.3.1]).'],
        cbs: ['Cables', 'Pass straight through the frame. All phases of single-core AC cables of one circuit go through the same transit unless the transit is non-magnetic (Sec.10 [3.2.3]).'],
        fx1: ['Fixing – space A side', 'The cable shall have mechanical fixing on both sides of a bulkhead penetration (Sec.10 [3.3.7]), so tray movement does not pull on the seal.'],
        fx2: ['Fixing – space B side', 'Fixed on both sides (Sec.10 [3.3.7]). Cable runs and penetrations must not take up hull forces from the ship’s movement, load and temperature (Sec.10 [3.6.1]).'] } });
  };

  const S = [
    ['types', '🧵', 'Cable construction & types', () =>
      FIG1() +
      H('Cable families on board') + TB(['Type', 'Rating', 'Construction standard (named in DNV-OS-D201)'], [
        ['Low-voltage power & lighting', '0.6/1 kV', 'IEC 60092-353'],
        ['Power, 1.8/3 kV', '1.8/3 kV', 'IEC 60092-353'],
        ['High-voltage power', '3.6/6 kV up to 18/30 kV', 'IEC 60092-354'],
        ['Control & instrumentation', '150/250 V (300 V)', 'IEC 60092-376 – not for power or lighting circuits'],
        ['Data: Cat (Ethernet)', '–', 'IEC 61156-1 and -5'],
        ['Fieldbus', '–', 'IEC 61158-2'],
        ['Fibre optic', '–', 'IEC 60793 and IEC 60794 – keep pull tension under the maker’s limit'],
        ['General construction & tests', '–', 'IEC 60092-350']]) +
      L(['Sources: DNV-OS-D201 Sec.9 [1.1.3], [3]–[6], Sec.2 [10.1.4]–[10.1.6], Sec.10 [3.1.7]. The IEC texts themselves were not read for this page.',
        'Reading a rating like <b>0.6/1 kV</b>: U<sub>0</sub>/U – 0.6 kV conductor-to-earth, 1 kV between conductors.',
        'In systems up to 250 V, use 0.6/1 kV power cables; IEC 60092-376 control cable is not accepted as power cable (Sec.2 [10.1.5], [10.1.6]).',
        'Halogen-free (HF) materials give less corrosive smoke; low-smoke cables should be considered for all indoor installations (Sec.10 [3.1.1] guidance).',
        'Flexible cables only where flexibility is needed, and as short as practicable (Sec.10 [3.1.5]).']) + NOTE
    ],
    ['fire', '🔥', 'Flame-retardant vs fire-resistant', () =>
      TB(['', 'Flame-retardant', 'Fire-resistant'], [
        ['What it does', 'Does not spread fire along the cable', 'Keeps working for a time while burning'],
        ['Test named in the rules', 'IEC 60332-3 for cables in bunches', 'IEC 60331-21 / -2 (≤ 20 mm diameter), IEC 60331-31 (> 20 mm)'],
        ['Where', 'All cables and wiring external to equipment', 'Services that must work in a fire, where they pass through high fire-risk areas they do not serve']]) +
      H('Every cable') + L([
        'All electrical cables external to equipment shall be flame retardant, installed so that this property is not impaired; exceptions such as radio-frequency cables need approval (SI 1997/1509 reg 50(1); DNV-OS-D201 Sec.9 [2.2.1]).',
        'Cable bunches must pass a bunched-cable fire test such as IEC 60332-3, or have fire stops of at least B-0 – at switchboard entries, ECR entries, central control panels, each end of enclosed trunks, every second deck or about 6 m vertically and every 14 m horizontally – or approved fire-protective coating (DNV-OS-D201 Sec.10 [3.4.3]–[3.4.4]).',
        'A “bunch” here: five or more cables close together in trunks from machinery spaces and high fire-risk spaces, more than 10 elsewhere (Sec.10 [3.4.3] interpretation).',
        'Terminations and joints must be at least equal to the cable in electrical, mechanical, flame-retarding and, where applicable, fire-resisting properties (SI 1997/1509 reg 50(5)).']) +
      H('Services that must work in a fire (IACS UR E15)') + L([
        'Power-operated fire doors and watertight doors (control, power and status indication); emergency fire pump; emergency lighting; fire and general alarms; fire detection; fire-extinguishing systems and release alarms; low-location lighting; public address; remote emergency stops for systems that may spread fire or explosion.',
        'Where these cables pass through high fire-risk areas (and, on passenger ships, main vertical fire zones) other than those they serve, use <b>fire-resistant cable</b> run continuously through the area, <b>or</b> at least two loops / radial feeds run as widely apart as practicable. Self-monitoring, fail-safe or duplicated systems with separated runs may be exempted (UR E15 2).',
        'Emergency fire pump cables must not pass through the machinery spaces containing the main fire pumps and their power sources; elsewhere in high fire-risk areas they must be fire-resistant (UR E15 3).',
        'High fire-risk areas include machinery spaces, fuel treatment spaces, galleys and pantries with cooking appliances and laundries with drying equipment (UR E15 note a).',
        'Fire-resistant cables should be easily distinguishable (UR E15 note b) – know how they are marked on your ship.',
        'DNV-OS-D201 Sec.2 [10.1.2] adds ESD/PSD and fire & gas detection systems for offshore units.']) +
      L(['The SOLAS cable rule in summary: ' + A('solasel.html', 'SOLAS Electrical Rules') + '. Fire doors and stops: ' + A('firedoors.html', 'Fire Doors, Dampers &amp; Ventilation Shutdown') + '.']) + NOTE
    ],
    ['select', '📏', 'Choosing a cable', () =>
      L([
        '<b>Voltage:</b> the cable’s rated voltage must not be less than the circuit’s nominal voltage (DNV-OS-D201 Sec.2 [10.1.3]). Cables for converter-fed motors should have a higher voltage rating to withstand transients – follow the drive maker (guidance note).',
        '<b>Earthing system:</b> in IT and high-resistance-earthed systems without automatic disconnection on earth fault, U<sub>0</sub> must suit full line voltage to earth – e.g. 6.0 kV U<sub>0</sub> for a 7.2 kV system instead of 3.6 kV (Table 2-5). 0.6/1 kV cables may be accepted in 690 V IT systems (guidance note).',
        '<b>Temperature:</b> the insulation’s rated temperature must be at least 10 °C above the highest ambient in the space (Sec.2 [10.2.1]). PVC should not be used in refrigerated chambers and holds below −20 °C or across expansion joints on weather decks (Sec.2 [10.3.3]).',
        '<b>Current:</b> class tables are based on 45 °C ambient and free air around the cables. Correct for ambient temperature; use the lower class when temperature classes are mixed in a bunch; apply 0.85 when more than 6 multicore cables lie without spacing (Sec.2 [10.5]).',
        '<b>Non-sinusoidal current</b> (drives, rectifiers) causes extra heating – derate per the maker (Sec.2 [10.8.1] guidance). See ' + A('harmonics.html', 'Harmonics &amp; THD') + '.',
        '<b>Short circuit:</b> the conductor must be big enough that a fault at the cable end does not damage the insulation (Sec.2 [10.3.1]).',
        '<b>Parallel cables:</b> 10 mm² and above only, all the same length, size and construction (Sec.2 [10.6.1]).',
        '<b>Neutral:</b> same size as the phase up to 16 mm²; at least 50 % above that, but need not exceed 50 mm² – never smaller than its real current needs; the braid is never the neutral (Sec.2 [10.7.2]).',
        '<b>Separate circuits, separate cables</b> – except control circuits branched off the same main circuit and approved special cases (Sec.2 [10.1.9]).']) +
      L(['Work the numbers – ampacity, derating, voltage drop and short-circuit check: ' + A('cable.html', 'Cables') + ' calculator.']) + NOTE
    ],
    ['route', '🛤️', 'Routing & segregation', () =>
      H('General routing') + L([
        'Keep cable runs well clear of boilers, heated tanks, steam, exhaust and other hot pipes unless the cable type and rating suit the temperature (DNV-OS-D201 Sec.2 [9.5.1]).',
        'Cable runs must stay accessible for inspection, except cables in pipes; ceiling and lining panels over cables in accommodation must be removable (Sec.10 [3.2.4]).',
        'Do not lay cables in thermal insulation – they may only cross through it (Sec.10 [3.3.4]).',
        'Cable trays and pipes must not carry water, oil or steam pipes (hydraulic valve control pipes excepted) (Sec.10 [3.5.1]).',
        'Protect cables that can be damaged – covers, grids or steel pipes, e.g. under engine-room floor plates, on weather decks and through cargo holds (Sec.10 [3.5.3]).']) +
      H('Segregation') + L([
        '<b>High voltage and low voltage:</b> never bunched together, in the same pipe, in the same box, or on the same tray (Sec.10 [3.2.2], ref. IACS UR E11). HV cables not in accommodation spaces unless the application needs it (Sec.10 [3.1.6]).',
        '<b>Emergency, essential and important services:</b> routed clear of galleys, category A machinery spaces and other high fire-risk areas except to equipment in those spaces, and not along fire-zone divisions (Sec.2 [9.5.2]).',
        '<b>Duplicated steering gear:</b> power and control cables for the two motors separated throughout their length as widely as practicable – including bridge remote control (Sec.2 [9.5.2]). See ' + A('steering.html', 'Steering Gear') + '.',
        '<b>Main generators:</b> cables divided between two or more runs, routed apart and away from local water-based fire-fighting areas (Sec.2 [9.5.3] interpretation).',
        '<b>Instrument and data cables:</b> keep them away from power cables and follow the yard’s segregation plan and the equipment maker (common practice); screens are earthed at one end (Sec.10 [3.9.4] h).']) +
      H('Single-core cables (AC above 20 A)') + L([
        'Non-magnetic braid or armour, earthed at one end only; all phases of a circuit in the same pipe or trunk, in trefoil where possible, clamped together; no magnetic material between them; same route and size for parallel groups (Sec.10 [3.2.3]).',
        'Fix firmly so the forces of a short circuit cannot tear the cables loose (Sec.10 [3.5.6]).']) + NOTE
    ],
    ['pen', '🧱', 'Glands, transits & fire integrity', () =>
      FIG2() +
      L([
        'Every penetration must keep the fire and watertight integrity of the bulkhead or deck, and be installed to the maker’s instructions (DNV-OS-D201 Sec.10 [3.3.1]).',
        'Watertight penetrations must withstand the pressure they may see (Sec.10 [3.3.2]); weathertight ones must keep water out during intermittent immersion – a compound-filled goose-neck pipe is acceptable (Sec.10 [3.3.3]).',
        'Where “A” or “B” class divisions are penetrated, the fire resistance must not be impaired; in “A”, “B” or “F” class transits, cables should take up no more than 40 % of the inside cross-section (Sec.10 [3.4.5]).',
        'Cable pipes: the sum of the cables’ cross-sections must not exceed 40 % of the pipe bore (a single cable excepted); pipes smooth inside, ends bushed, drain holes fitted (Sec.10 [3.7]).',
        'Cable entries into equipment must have at least the IP rating of the equipment (Sec.10 [3.9.3]), see ' + A('ipcodes.html', 'IP Protection Codes') + '. Glands in hazardous areas: ' + A('hazardous.html', 'Hazardous Areas &amp; Ex Equipment') + '. 🧊 Fit one step by step: ' + A('gland3d.html', 'Ex d Cable Gland 3D Model') + '.']) +
      H('Good practice for the ETO') + L([
        'After pulling a new cable, rebuild the transit with the right module size and compress it per the maker – never leave a packed-out gap or foam filler (common practice).',
        'Keep a stock of the transit maker’s spare modules, lubricant and compression parts on board (common practice).',
        'Record changes to rated penetrations so the documentation stays correct (DNV-OS-D201 Sec.10 [3.3.1] d requires fire-rated penetrations to be documented).']) + NOTE
    ],
    ['install', '🔩', 'Bending, support & termination', () =>
      H('Minimum internal bending radius (DNV-OS-D201 Tables 10-2, 10-3)') + TB(['Cable', 'Minimum radius'], [
        ['Unarmoured, unbraided, D ≤ 25 mm', '4 D'],
        ['Unarmoured, unbraided, D > 25 mm', '6 D'],
        ['Braided, screened or wire-armoured', '6 D'],
        ['Tape-armoured, metal-sheathed, laminate-tape screened; sector conductors', '8 D'],
        ['3.6/6 kV and above – 3-core', '9 D'],
        ['3.6/6 kV and above – single-core', '12 D'],
        ['Loop across an expansion joint', '12 D']]) +
      L(['D = overall cable diameter. Use the maker’s figure where larger (Sec.10 [3.5.4], [3.6.2]).']) +
      H('Support and fixing') + TB(['Cable diameter', 'Unarmoured', 'Armoured / braided'], [
        ['≤ 8 mm', '200 mm', '250 mm'],
        ['8–13 mm', '250 mm', '300 mm'],
        ['13–20 mm', '300 mm', '350 mm'],
        ['20–30 mm', '350 mm', '400 mm'],
        ['> 30 mm', '400 mm', '450 mm']]) +
      L([
        'Spacing of fixings (DNV-OS-D201 Table 10-4). On top of horizontal trays the spacing may be three times larger, but on weather decks with water splashing 500 mm maximum (Sec.10 [3.5.5]).',
        'Tray and ladder supports: within the tray’s safe working load, and in general not more than 2 m apart (Sec.10 [3.5.2], ref. IACS UR E16).',
        'Plastic ties or straps on cables not lying on top of a tray: add metal clips or saddles every 1–2 m so cables do not fall in a fire (Sec.10 [3.5.5]).',
        'Long trays along the ship: in sections, each fixed at one point with sliding supports, allowing at least ±10 mm per 10 m (Sec.10 [3.6.3]).']) +
      H('Termination and earthing of the cable') + L([
        'Braid or armour of power cables: earthed at <b>both ends</b>. One end only for final sub-circuits where technically needed, single-core AC cables and DC cables with high ripple; the free end insulated (Sec.10 [3.9.4]).',
        'Instrument, control and communication screens: normally <b>one end only</b> (Sec.10 [3.9.4] h).',
        'Earth the braid through glands made for it, or corrosion-resistant clamps – never by ordinary soldering (Sec.10 [3.9.4] e, g).',
        'Ferrules or lugs on all stranded conductor ends (always on class 5); spare cores terminated or insulated (Sec.10 [3.9.5]).',
        'HV cables: termination kits approved or recommended by the cable maker for that voltage (Sec.10 [3.9.2]). See ' + A('hvsystems.html', 'High-Voltage Systems') + '.',
        'Splices: only with a recognised maker’s kit, joining cables of the same construction; junction-box splices in accessible boxes marked with the voltage, main and emergency circuits never in the same box (Sec.10 [3.8]).']) + NOTE
    ],
    ['test', '🧪', 'Tests after installation', () =>
      H('Insulation resistance (DNV-OS-D201 Table 10-5)') + TB(['Rated voltage U<sub>n</sub>', 'Minimum test voltage (DC)', 'Minimum insulation resistance'], [
        ['U<sub>n</sub> ≤ 250 V', '2 × U<sub>n</sub>', '1 MΩ'],
        ['250 V < U<sub>n</sub> ≤ 1 000 V', '500 V', '1 MΩ'],
        ['1 000 V < U<sub>n</sub> ≤ 7 200 V', '1 000 V', '(U<sub>n</sub>/1 000) + 1 MΩ']]) +
      L(['All outgoing power circuits connected during installation are tested to earth and, where applicable, between phases (Sec.10 [4.3.3]). These are minimum acceptance values – compare with the ship’s trend records. Method and safety: ' + A('irtesting.html', 'Insulation Resistance Testing') + '.']) +
      H('High-voltage cables after installation (Sec.10 [4.3.2])') + L([
        'With the termination kits fitted, one of: DC withstand of at least 4 U<sub>0</sub> for 15 minutes; or, for U<sub>0</sub> above 3.6 kV, power-frequency test at normal voltage for 24 h, or phase-to-phase voltage between conductor and screen for 5 min; or 0.1 Hz very-low-frequency test at 1.8 U<sub>0</sub> for 30 min (ref. IEC 60502).',
        'HV tests are specialist work under a permit – see ' + A('hvsystems.html', 'High-Voltage Systems') + '.']) +
      H('Also check (DNV-OS-D201 Sec.10 [4])') + L([
        'Equipment location, ventilation, IP rating and access; external wiring and protective earthing of every item.',
        'The same applies after modifications and alterations.']) + NOTE
    ],
    ['trouble', '🔧', 'Faults & maintenance', () =>
      TB(['What you find', 'Likely causes', 'Action'], [
        ['Low insulation on a deck circuit', 'Water in a gland or junction box, damaged sheath', 'Sectionalise and find it – ' + A('earthfault.html', 'Earth Fault Hunting')],
        ['Sheath cut or crushed at a penetration or tray edge', 'Chafing, no bush, cable not fixed both sides', 'Repair with an approved kit or replace; fix and protect'],
        ['Hot or discoloured cable in a bunch', 'Overload, derating ignored, loose termination', 'Measure current, check thermography – ' + A('condition.html', 'Thermography &amp; Condition Monitoring')],
        ['Open-circuit or broken core', 'Mechanical damage, failed splice', 'Locate the fault – ' + A('cablefault.html', 'Cable Fault Location')],
        ['Interference on instrument signals', 'Screen earthed at both ends, run next to power or VFD cables', 'Check screen earthing and routing'],
        ['Transit not sealing', 'Missing compression, wrong module, foam or mastic used', 'Rebuild per the transit maker']]) +
      H('Routine checks (common practice – follow the PMS)') + L([
        'Look at cable runs on open deck and in wet spaces for sheath damage, corroded braid and loose fixings.',
        'Check glands for tightness and that their seals are intact.',
        'Check transits after any cable work – compression unit tight, no gaps.',
        'Trend insulation resistance of deck and wet-space circuits.',
        'Thermography of large cable terminations under load.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'How to read a cable marking: type, U<sub>0</sub>/U rating, cores × size, fire-resistant or flame-retardant.',
        'Which circuits on board use fire-resistant cable and how to recognise it.',
        'Why HV and LV, and power and instrument cables are kept apart.',
        'The minimum bending radius and fixing spacing for the cables you install.',
        'How to rebuild a cable transit correctly and why the 40 % fill rule matters.',
        'Braid earthing at both ends for power, screens at one end for instruments.',
        'The insulation resistance acceptance values and when to do an HV test.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>Documents used to check the facts on this page. DNV-OS-D201 is quoted from its October 2013 edition – later DNV editions and other class societies’ rules differ in detail. IACS UR E15 is quoted from Rev.3 (2014); check for later revisions. The IEC standards are named as they appear in these documents; their texts were not read for this page. Links open in a new tab; pages can move or change.</p>' + sourceList(SRC)
    ]
  ];
  ETO.page({
    title: 'Marine Cables & Cable Installation (Guide)', icon: '🧵', accent: '#be123c',
    subtitle: 'Marine cables for the ETO: construction and types, flame-retardant and fire-resistant cables, choosing a cable, routing and segregation, glands and multi-cable transits, bending radius, fixing, termination and earthing, insulation and HV tests, faults and maintenance.',
    refs: ['DNV-OS-D201 Sec.2, 9, 10', 'IACS UR E15', 'SI 1997/1509 reg 50'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
