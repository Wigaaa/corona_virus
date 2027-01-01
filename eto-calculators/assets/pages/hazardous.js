(function () {
  const { esc } = ETO;
  const { heading: H, stepList: L } = ETO.ui;
  const T = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  // card layout for wide reference data: rows = [title, subtitle, ...values], labels = names of the values
  const C = (labels, rows) => `<div class="icards">${rows.map(r => `<div class="icard"><div class="ih"><b>${esc(r[0])}</b> – ${esc(r[1])}</div><dl>${labels.map((l, i) => `<dt>${esc(l)}</dt><dd>${esc(r[i + 2])}</dd>`).join('')}</dl></div>`).join('')}</div>`;
  const NF1 = () => { const D = ETO.D; const sd = (k, p, c) => D.hs(k, `<polyline class="hitp" points="${p}"/><polyline points="${p}" fill="none" stroke="${c}" stroke-width="8" stroke-linecap="round"/>`);
return ETO.fig({ id: 'hft', title: 'The explosion triangle – remove one side and no explosion can occur', w: 860, h: 436, minw: 680,
  svg: `<path d="M430 40L250 330H610Z" fill="color-mix(in srgb,#dc2626 6%,var(--card))"/>` +
    sd('fu', '430,40 250,330', '#d97706') + sd('ox', '430,40 610,330', '#2563eb') + sd('ig', '250,330 610,330', '#dc2626') +
    D.t(430, 236, 'explosion', 'bl') + D.t(430, 254, 'fuel within LEL – UEL', 'bs') +
    D.box(20, 150, 210, 56, 'Fuel', 'gas · vapour · mist · dust', 'fu') + D.t(125, 226, 'remove it: ventilation, gas-freeing', 'bs') + D.w('230,178 336,184') + D.dot(338, 185) +
    D.box(630, 150, 210, 56, 'Oxygen', 'normally from air', 'ox') + D.t(735, 226, 'remove it: inerting (cargo tanks)', 'bs') + D.w('630,178 524,184') + D.dot(522, 185) +
    D.w('430,330 430,350') + D.box(300, 350, 260, 56, 'Ignition source', 'arcs · sparks · hot surfaces · static', 'ig') + D.t(430, 424, 'remove it: Ex equipment', 'bs'),
  keys: {
    fu: ['Fuel', 'Flammable gas, vapour, mist or combustible dust, mixed with air between its lower and upper explosive limits (LEL / UEL). Ventilation and gas-freeing reduce the fuel.'],
    ox: ['Oxygen', 'Normally from air. Inerting (e.g. cargo tanks) removes the oxygen.'],
    ig: ['Ignition source', 'Electrical arcs and sparks, hot surfaces, static discharge, mechanical friction sparks, lightning, radio-frequency energy, optical radiation. Ex equipment removes the ignition source.'] } }); };
  const NF2 = () => { const D = ETO.D; return ETO.fig({ id: 'hzn', title: 'Zones around a cargo tank vent (typical illustration, not to scale)', w: 860, h: 414, minw: 680,
  svg: `<defs><clipPath id="hzn-cl"><rect x="0" y="0" width="860" height="260"/></clipPath></defs>` +
    D.hs('z2', `<circle cx="420" cy="150" r="125" clip-path="url(#hzn-cl)" fill="color-mix(in srgb,#facc15 22%,var(--card))" stroke="#ca8a04" stroke-dasharray="6 4"/>`) + D.t(420, 52, 'Zone 2', 'lb') +
    D.hs('z1', `<circle cx="420" cy="150" r="60" fill="color-mix(in srgb,#f97316 26%,var(--card))" stroke="#ea580c"/>`) + D.t(420, 116, 'Zone 1', 'lb') +
    D.hs('vt', `<rect class="hit" x="408" y="146" width="24" height="114"/>` + D.w('420,260 420,150', '', 'thick') + `<path class="w" d="M406 150h28"/>`) + D.t(410, 236, 'vent', 'bs', 'end') +
    D.w('20,260 840,260', '', 'thick') + D.t(30, 250, 'open deck', 'bs', 'start') + D.t(250, 250, 'Zone 2 on deck', 'bs', 'end') +
    D.hs('z0', `<rect x="120" y="262" width="380" height="118" fill="color-mix(in srgb,#dc2626 20%,var(--card))" stroke="#dc2626"/>`) + D.t(310, 316, 'Cargo tank', 'bl') + D.t(310, 336, 'Zone 0 – inside', 'bs') +
    D.hs('pr', `<rect x="520" y="262" width="140" height="118" fill="color-mix(in srgb,#f97316 22%,var(--card))" stroke="#ea580c"/>`) + D.t(590, 316, 'Pump room', 'bl') + D.t(590, 336, 'Zone 1', 'bs') +
    D.box(700, 140, 140, 118, 'Safe area', 'accommodation', 'sa', '', 'grn') +
    D.t(20, 404, 'The approved hazardous-area drawing gives the real zones and their extents (IEC 60092-502).', 'bs', 'start'),
  keys: {
    z0: ['Zone 0', 'Inside cargo tanks and cargo piping (oil / chemical tankers) – explosive atmosphere present continuously or for long periods. Needs EPL Ga equipment (e.g. Ex ia).'],
    z1: ['Zone 1', 'Around the cargo tank openings / vents on open deck – likely to occur in normal operation. EPL Gb or better.'],
    z2: ['Zone 2', 'Open deck surrounding the Zone 1 areas, down to the deck – not likely in normal operation, short periods only. EPL Gc or better.'],
    vt: ['Cargo tank vent', 'Release source – the zones are set around its outlet by the area classification.'],
    pr: ['Cargo pump room', 'Zone 1 (IEC 60092-502).'],
    sa: ['Safe (non-hazardous) area', 'Keep doors and air-locks between hazardous and safe areas closed – they are part of the area classification.'] } }); };
  const NF3 = () => { const D = ETO.D; const r1 = [['CE 0344', 90, 'ce', 'notified body (ATEX)'], ['', 56, 'hex', 'ATEX Ex mark'], ['II', 36, 'g2', 'surface (not mines)'], ['2G', 44, 'cat', 'cat. 2 gas → Zone 1'], ['Ex', 40, 'ex', 'IEC / EN 60079'], ['db eb', 72, 'tp', 'flameproof + incr. safety'], ['IIC', 48, 'gg', 'gas group'], ['T4', 40, 'tc', 'max. 135 °C'], ['Gb', 42, 'epl', 'EPL → Zone 1']];
const r2 = [['–40 °C ≤ Ta ≤ +60 °C', 236, 'ta', 'ambient range (default –20 to +40 °C)', 0], ['IECEx BAS 12.0034', 200, 'cert', 'certificate: scheme, body, year, number', 0], ['X', 40, 'x', 'special conditions – read the certificate', 1]];
const mono = (x, y, s) => `<text x="${x}" y="${y}" text-anchor="middle" style="font-size:18px;font-weight:800;font-family:ui-monospace,Menlo,Consolas,monospace">${s}</text>`;
const chip = (x, y, w, s, k) => D.hs(k, `<rect class="blk" x="${x}" y="${y}" width="${w}" height="40" rx="8"/>` + (s ? mono(x + w / 2, y + 27, s) :
  `<path d="M${x + w / 2 - 12} ${y + 6}h24l10 14-10 14h-24l-10-14z" fill="none" stroke="var(--ink)" stroke-width="2"/>` + `<text x="${x + w / 2}" y="${y + 25}" text-anchor="middle" style="font-size:13px;font-weight:800">Ex</text>`));
let x = 36, o = '', c = [];
r1.forEach((r, i) => { const cx = x + r[1] / 2, ly = 142 + (i % 3) * 22; c.push([x, x + r[1]]);
  o += chip(x, 70, r[1], r[0], r[2]) + `<polyline class="ar" points="${cx},110 ${cx},${ly - 12}"/>` + D.t(cx, ly, r[3], 'bs'); x += r[1] + 40; });
const br = (a, b, s) => `<path class="w" d="M${c[a][0]} 62v-6H${c[b][1]}v6" style="stroke-width:1.5"/>` + D.t((c[a][0] + c[b][1]) / 2, 48, s, 'zn');
x = 152;
r2.forEach(r => { const cx = x + r[1] / 2, ly = 296 + r[4] * 24; o += chip(x, 220, r[1], r[0], r[2]) + `<polyline class="ar" points="${cx},260 ${cx},${ly - 12}"/>` + D.t(cx, ly, r[3], 'bs'); x += r[1] + 40; });
return ETO.fig({ id: 'hmk', title: 'Reading an Ex marking – tap each part (example nameplate)', w: 860, h: 336, minw: 680,
  svg: br(0, 3, 'ATEX PART') + br(4, 8, 'IEC Ex PART') + o,
  keys: {
    ce: ['CE 0344', 'CE mark + number of the notified body auditing the factory (ATEX).'],
    hex: ['⟨Ex⟩ hexagon', 'ATEX explosion-protection mark.'],
    g2: ['II', 'Equipment group II = surface industries (not mines).'],
    cat: ['2G', 'ATEX category 2, Gas → suitable for Zone 1 (and 2).'],
    ex: ['Ex', 'Explosion-protected equipment to IEC / EN 60079.'],
    tp: ['db eb', 'Types of protection: flameproof (level b) + increased safety (level b).'],
    gg: ['IIC', 'Gas group – suitable for IIC, IIB and IIA.'],
    tc: ['T4', 'Maximum surface temperature 135 °C.'],
    epl: ['Gb', 'Equipment protection level – Zone 1.'],
    ta: ['–40 °C ≤ Ta ≤ +60 °C', 'Ambient range – if not shown, the default is –20 °C to +40 °C.'],
    cert: ['IECEx BAS 12.0034', 'Certificate: scheme, certification body, year, number.'],
    x: ['X (suffix)', 'Specific conditions of use – read the certificate before installing. (A U suffix means an Ex component only – never used alone.)'] } }); };
  const NF4 = () => { const D = ETO.D; return ETO.fig({ id: 'his', title: 'Intrinsically safe loop – barrier in the safe area, field device in the hazardous area (typical)', w: 860, h: 346, minw: 680,
  svg: `<rect x="440" y="30" width="400" height="250" fill="color-mix(in srgb,#f59e0b 8%,var(--card))"/>` +
    `<line x1="440" y1="30" x2="440" y2="280" stroke="var(--mut)" stroke-width="2" stroke-dasharray="8 5"/>` +
    D.t(220, 50, 'SAFE AREA', 'zn') + D.t(640, 50, 'HAZARDOUS AREA', 'zn') + D.t(640, 68, 'Zone 0 / 1 / 2', 'bs') +
    D.box(20, 140, 150, 60, 'Control system', 'PLC / DCS input', 'cs') + D.w('170,170 230,170') +
    D.box(230, 120, 170, 100, 'Barrier / isolator', 'associated apparatus', 'ba') + D.t(315, 206, 'Uo · Io · Po · Co · Lo', 'bs') +
    D.hs('cab', `<polyline class="hitp" points="400,170 640,170"/><polyline points="400,170 640,170" stroke="#38bdf8" stroke-width="4" fill="none"/>`) + D.t(520, 160, 'IS cable – light blue', 'bs') + D.t(520, 190, 'cable C and L count', 'bs') +
    D.box(640, 120, 190, 100, 'Field device', 'transmitter · detector', 'fd') + D.t(735, 206, 'Ui · Ii · Pi · Ci · Li', 'bs') +
    D.w('260,220 260,250') + D.hs('ise', D.earth(260, 250) + D.t(276, 262, 'IS earth ≤ 1 Ω', 'bs', 'start') + D.t(276, 278, 'zener barriers only', 'bs', 'start')) +
    D.hs('seg', D.t(540, 246, '≥ 50 mm from non-IS cables', 'bs')) +
    D.hs('ent', `<rect x="120" y="292" width="620" height="40" rx="8" fill="color-mix(in srgb,var(--accent) 10%,var(--card))" stroke="var(--accent)"/>` + D.t(430, 317, 'Uo ≤ Ui · Io ≤ Ii · Po ≤ Pi · Co ≥ Ci + C cable · Lo ≥ Li + L cable', 'lb')),
  keys: {
    cs: ['Control system input', 'Non-IS equipment in the safe area.'],
    ba: ['Associated apparatus', 'Barrier or isolator in the safe area that limits voltage, current and power. Zener barriers need an IS earth; galvanic isolators do not, tolerate earth faults and are preferred on ships.'],
    cab: ['IS cable', 'Light-blue cables and terminals. Typical instrument cable ≈ 100–200 nF/km and ≈ 0.5–1 mH/km – long cables quickly use up Co / Lo in group IIC.'],
    fd: ['Field device', 'Certified IS apparatus with its entity parameters, or simple apparatus (≤ 1.5 V, 100 mA, 25 mW) in a certified loop.'],
    ise: ['IS earth', 'Dedicated, low-resistance earth (≤ 1 Ω to the main earth) for zener barriers.'],
    seg: ['Segregation', 'IS circuits separate from non-IS circuits: ≥ 50 mm or an earthed screen / partition.'],
    ent: ['Entity check', 'The loop is safe when Uo ≤ Ui, Io ≤ Ii, Po ≤ Pi, Co ≥ Ci + C cable and Lo ≥ Li + L cable (or use the L/R ratio).'] } }); };
  const S = [
    ['basics', '🔥', 'Hazardous-area basics', () =>
      H('What makes an explosion') + L(['<b>Fuel</b> – flammable gas, vapour, mist or combustible dust, mixed with air between its lower and upper explosive limits (LEL / UEL).', '<b>Oxygen</b> – normally from air.', '<b>Ignition source</b> – electrical arcs and sparks, hot surfaces, static discharge, mechanical friction sparks, lightning, radio-frequency energy, optical radiation.', 'Remove any one side of the triangle and no explosion can occur. Ex equipment removes the <b>ignition source</b>; ventilation and gas-freeing reduce the <b>fuel</b>; inerting (e.g. cargo tanks) removes the <b>oxygen</b>.']) +
      NF1() + H('Explosive limits (typical)') + T(['Substance', 'LEL (vol %)', 'UEL (vol %)'], [['Methane / natural gas', '4.4', '17'], ['Propane', '1.7', '10.9'], ['Hydrogen', '4.0', '77'], ['Petrol (gasoline) vapour', '≈ 1.4', '≈ 7.6'], ['Acetylene', '2.3', '100 (decomposes)']]) +
      H('Area classification') + L(['A hazardous area is any place where an explosive atmosphere may be present in quantities requiring special precautions for equipment.', 'Areas are classified into <b>zones</b> by how often and how long an explosive atmosphere is present (grade of release + ventilation) – IEC 60079-10-1 (gas) and IEC 60079-10-2 (dust).', 'On ships and offshore units the zones are shown on the <b>hazardous-area classification drawing</b> approved by class – this drawing always governs, not general rules.'])
    ],
    ['zones', '🗺️', 'Zones (gas & dust)', () =>
      T(['Zone', 'Atmosphere', 'Definition', 'Rule-of-thumb duration'], [['Zone 0', 'Gas / vapour', 'Explosive atmosphere present continuously, for long periods or frequently', '> 1000 h / year'], ['Zone 1', 'Gas / vapour', 'Likely to occur occasionally in normal operation', '10 – 1000 h / year'], ['Zone 2', 'Gas / vapour', 'Not likely in normal operation; if it occurs, only for a short period', '< 10 h / year'], ['Zone 20', 'Dust', 'Dust cloud present continuously, for long periods or frequently', '—'], ['Zone 21', 'Dust', 'Dust cloud likely to occur occasionally in normal operation', '—'], ['Zone 22', 'Dust', 'Dust cloud not likely; if it occurs, only for a short period', '—'], ['Non-hazardous (safe) area', '—', 'No explosive atmosphere expected in quantities requiring precautions', '—']]) +
      NF2() + H('North-American equivalent (equipment from US / Canada)') + T(['Class / Division', 'Approximate zone'], [['Class I Division 1 (gases)', 'Zone 0 + Zone 1'], ['Class I Division 2', 'Zone 2'], ['Class II Div 1 / Div 2 (dusts)', 'Zone 20 + 21 / Zone 22'], ['Class I groups A / B / C / D', 'IIC (acetylene) / IIC (hydrogen) / IIB / IIA']])
    ],
    ['groups', '🧪', 'Gas groups & temperature classes', () =>
      H('Equipment groups') + T(['Group', 'Where / what', 'Representative substance', 'Note'], [['I', 'Mines (firedamp)', 'Methane in mines', 'Not used on ships'], ['IIA', 'Surface industries – gases', 'Propane', 'Least easily ignited'], ['IIB', 'Gases', 'Ethylene', 'IIB equipment may be used in IIA areas'], ['IIC', 'Gases', 'Hydrogen, acetylene, carbon disulphide', 'Most easily ignited – IIC equipment suits IIB & IIA'], ['IIIA', 'Dust', 'Combustible flyings (fibres)', ''], ['IIIB', 'Dust', 'Non-conductive dust', 'IIIB equipment suits IIIA'], ['IIIC', 'Dust', 'Conductive dust (metal)', 'IIIC suits IIIB & IIIA']]) +
      H('Temperature classes (gas)') + T(['T-class', 'Max. surface temperature', 'Suitable for gases with auto-ignition temperature above'], [['T1', '450 °C', '450 °C'], ['T2', '300 °C', '300 °C'], ['T3', '200 °C', '200 °C'], ['T4', '135 °C', '135 °C'], ['T5', '100 °C', '100 °C'], ['T6', '85 °C', '85 °C']]) +
      `<p>A <b>lower</b> maximum surface temperature is <b>safer</b>: T6 equipment may be used where T1–T5 is required, never the other way round. Dust equipment is marked with the actual surface temperature, e.g. <b>T85 °C</b>.</p>` +
      H('Typical marine / offshore substances (check the SDS and IEC 60079-20-1)') + T(['Substance', 'Group', 'Auto-ignition temp. (typical)', 'Required T-class'], [['Methane / LNG', 'IIA', '≈ 600 °C', 'T1'], ['Propane / LPG', 'IIA', '≈ 450 °C', 'T2'], ['Butane', 'IIA', '≈ 365 °C', 'T2'], ['Methanol', 'IIA', '≈ 440 °C', 'T2'], ['Ammonia', 'IIA', '≈ 630 °C', 'T1'], ['Marine gas oil / diesel vapour', 'IIA', '≈ 220–260 °C', 'T3'], ['Gasoline / petrol', 'IIA', '≈ 250–280 °C', 'T3'], ['Kerosene / jet fuel (helideck)', 'IIA', '≈ 210 °C', 'T3'], ['Hydrogen sulphide (H₂S)', 'IIB', '≈ 260 °C', 'T3'], ['Ethylene', 'IIB', '≈ 425 °C', 'T2'], ['Hydrogen (battery rooms)', 'IIC', '≈ 560 °C', 'T1'], ['Acetylene (gas-cylinder store)', 'IIC', '≈ 305 °C', 'T2']])
    ],
    ['epl', '🛡️', 'Equipment protection levels (EPL) & ATEX categories', () =>
      T(['Zone', 'EPL (IEC)', 'ATEX category', 'Level of protection', 'Safe with …'], [['Zone 0', 'Ga', '1G', 'Very high', 'Two independent faults'], ['Zone 1', 'Gb', '2G', 'High', 'Normal operation + expected faults'], ['Zone 2', 'Gc', '3G', 'Enhanced', 'Normal operation'], ['Zone 20', 'Da', '1D', 'Very high', 'Two independent faults'], ['Zone 21', 'Db', '2D', 'High', 'Expected faults'], ['Zone 22', 'Dc', '3D', 'Enhanced', 'Normal operation'], ['Mines', 'Ma / Mb', 'M1 / M2', '—', 'Not used on ships']]) +
      L(['Equipment with a <b>higher</b> EPL may always be used in a zone needing a lower one (Ga in Zone 1 or 2, Gb in Zone 2).', 'Equipment for a gas zone is <b>not</b> automatically suitable for a dust zone – it must carry the dust marking as well.', 'IECEx (international) and ATEX (EU) certificates both use the same EPL concept; class societies accept either for ships.'])
    ],
    ['types', '🧰', 'Types of protection (Ex concepts)', () =>
      C(['Principle', 'EPL / zones', 'Typical use on board', 'Key points for the ETO'], [
        ['Ex d (da / db / dc)', 'Flameproof enclosure', 'Enclosure contains an internal explosion; flame paths cool escaping gases', 'db → Gb (Zone 1, 2)', 'Motors, junction boxes, switches, light fittings, control stations', 'Never paint, grease (except approved), gasket or damage flame paths; check gap with feeler gauge; all bolts fitted and tight; certified glands / stopping plugs only; never open live'],
        ['Ex e (eb / ec)', 'Increased safety', 'No arcs, sparks or hot surfaces in normal operation; robust terminals, IP54 or better', 'eb → Gb, ec → Gc', 'Terminal boxes, motors, luminaires', 'Correct terminal torque and number of conductors per terminal; keep IP rating (gaskets, glands); no extra components added inside'],
        ['Ex i (ia / ib / ic)', 'Intrinsic safety', 'Energy limited so a spark or hot surface cannot ignite, even with faults', 'ia → Ga (2 faults), ib → Gb (1 fault), ic → Gc', 'Transmitters, gas detectors, level gauges, portable radios, instrumentation loops', 'Check entity parameters, segregation (≥ 50 mm from non-IS), blue cables / terminals, IS earth for zener barriers; may be worked on live with care'],
        ['Ex p (pxb / pyb / pzc)', 'Pressurisation / purging', 'Enclosure kept above atmospheric pressure with clean air or inert gas', 'px, py → Gb; pz → Gc', 'Analyser houses, control cabinets, local equipment rooms on rigs, large motors', 'Purge time before energising; loss-of-pressure alarm (pz) or trip (px); keep doors closed; air intake from a safe area'],
        ['Ex m (ma / mb / mc)', 'Encapsulation', 'Ignition parts sealed in resin compound', 'ma → Ga, mb → Gb, mc → Gc', 'Solenoid-valve coils, sensors, small electronics', 'Not repairable – replace complete; check cable tails not damaged'],
        ['Ex o (ob / oc)', 'Liquid immersion', 'Parts immersed in protective liquid (oil)', 'ob → Gb, oc → Gc', 'Rare – some transformers / switchgear', 'Check liquid level and leaks'],
        ['Ex q (qb)', 'Powder filling', 'Enclosure filled with quartz sand', 'qb → Gb', 'Capacitors, ballasts, sensors', 'Do not open; replace complete'],
        ['Ex nA / nR / nC (older), now ec / nR / nC', 'Type n (Zone 2 only)', 'Non-sparking (nA → now ec), restricted breathing (nR), enclosed break (nC)', 'Gc (Zone 2)', 'Lighting, motors and junction boxes in Zone 2', 'nR: seals must be intact – test port where fitted'],
        ['Ex t (ta / tb / tc)', 'Protection by enclosure (dust)', 'Dust-tight (IP6X) enclosure and limited surface temperature', 'ta → Da, tb → Db, tc → Dc', 'Equipment in dust zones (grain / cement cargo, powder stores)', 'Keep IP rating; remove dust layers (they insulate and heat up)'],
        ['Ex op is / pr / sh', 'Optical radiation', 'Limits optical power of fibre optics / lasers', 'per marking', 'Fibre-optic links, optical sensors', 'Do not replace with higher-power transmitters'],
        ['Ex s', 'Special protection', 'Concept not covered by the other standards, assessed specially', 'per certificate', 'Special devices', 'Follow the certificate exactly']]) +
      `<p>Equipment often combines concepts – e.g. <b>Ex db eb</b> = flameproof motor with increased-safety terminal box.</p>`
    ],
    ['marking', '🏷️', 'Reading an Ex marking', () =>
      `<p><b>Example nameplate:</b> <code>CE 0344 ⟨Ex⟩ II 2G Ex db eb IIC T4 Gb  –40 °C ≤ Ta ≤ +60 °C  IECEx BAS 12.0034X</code></p>` +
      NF3() + T(['Part', 'Meaning'], [['CE 0344', 'CE mark + number of the notified body auditing the factory (ATEX)'], ['⟨Ex⟩ (hexagon)', 'ATEX explosion-protection mark'], ['II', 'Equipment group II = surface industries (not mines)'], ['2G', 'ATEX category 2, Gas → suitable for Zone 1 (and 2)'], ['Ex', 'Explosion-protected equipment to IEC / EN 60079'], ['db eb', 'Types of protection: flameproof (level b) + increased safety (level b)'], ['IIC', 'Gas group – suitable for IIC, IIB and IIA'], ['T4', 'Max. surface temperature 135 °C'], ['Gb', 'Equipment protection level – Zone 1'], ['–40 °C ≤ Ta ≤ +60 °C', 'Ambient range – if not shown, the default is –20 °C to +40 °C'], ['IECEx BAS 12.0034', 'Certificate: scheme, certification body, year, number'], ['X (suffix)', 'Specific conditions of use – read the certificate before installing'], ['U (suffix)', 'Ex component only – must be built into certified equipment, never used alone']]) +
      `<p><b>Dust example:</b> <code>Ex tb IIIC T85°C Db IP66</code> – dust enclosure, conductive dust group, surface 85 °C, Zone 21. An IP number alone never makes equipment Ex: ${ETO.ui.pageLink('ipcodes.html', 'IP Protection Codes')}.</p>` +
      `<p><b>Older markings</b> such as <code>EEx de IIB T4</code> (CENELEC / EN 50014 era) remain valid for existing installations certified at the time; replacements must meet current rules.</p>`
    ],
    ['install', '🔧', 'Installation rules (IEC 60079-14)', () =>
      L(['<b>Select by three checks</b>: EPL ≥ zone requirement, group ≥ gas group, T-class / surface temperature < auto-ignition temperature – and the ambient range Ta covers the location.', '<b>Cable entries</b>: use glands certified for the type of protection (Ex d glands on flameproof enclosures, Ex e glands keeping IP54+ on increased-safety boxes). Use barrier (compound) glands where the IEC 60079-14 selection rules or the certificate require them.', '<b>Unused entries</b>: close with certified blanking / stopping plugs – never leave open or use ordinary plugs.', '<b>Threads</b>: thread type and size must match; Ex d entries need full thread engagement (typically ≥ 5 full threads); adaptors only if certified.', '<b>Cables</b>: sheathed cables suitable for the location; armour or mechanical protection where damage is possible; terminate armour / screens as specified.', '<b>Intrinsically safe circuits</b>: separate from non-IS circuits (≥ 50 mm or an earthed screen / partition); light-blue cables and terminals; cable C and L within the loop limits.', '<b>Earthing & bonding</b>: all exposed metal parts bonded; IS earth (zener barriers) ≤ 1 Ω to the main earth; static bonding of pipes and tanks.', '<b>Luminaires</b>: never fit a lamp of higher power than marked – the T-class depends on it.', '<b>Documentation</b>: keep a hazardous-area equipment register with certificates, drawings and inspection records.']) +
      '<p>🧊 See a flameproof gland cut open and fit it step by step: <a href="gland3d.html">Ex d Cable Gland 3D Model</a>.</p>'
    ],
    ['is', '🔐', 'Intrinsic safety explained', () =>
      L(['An IS loop has a <b>field device</b> (in the hazardous area) and an <b>associated apparatus</b> (barrier or isolator, in the safe area) that limits voltage, current and power.', '<b>Zener barriers</b> – simple and cheap but need a dedicated, low-resistance IS earth (≤ 1 Ω).', '<b>Galvanic isolators</b> – no IS earth needed, tolerate earth faults, preferred on ships.', '<b>Simple apparatus</b> (switches, thermocouples, RTDs, LEDs, junction boxes) generating ≤ 1.5 V, 100 mA and 25 mW need no certificate but must be in a certified loop.', 'Live work on IS circuits is permitted (they cannot ignite gas) but never connect non-IS test equipment – use IS-certified meters.']) +
      NF4() + H('Entity check – the loop is safe when') + T(['Associated apparatus (barrier)', 'Rule', 'Field device + cable'], [['Uo (max. output voltage)', '≤', 'Ui (max. input voltage)'], ['Io (max. output current)', '≤', 'Ii (max. input current)'], ['Po (max. output power)', '≤', 'Pi (max. input power)'], ['Co (max. allowed capacitance)', '≥', 'Ci + C cable'], ['Lo (max. allowed inductance)', '≥', 'Li + L cable  (or use L/R ratio)']]) +
      `<p>Typical instrument cable: ≈ 100–200 nF/km and ≈ 0.5–1 mH/km – long cables quickly use up Co / Lo in group IIC.</p>`
    ],
    ['inspect', '📋', 'Inspection & maintenance (IEC 60079-17 / -19)', () =>
      H('Types of inspection') + T(['Type', 'When'], [['Initial', 'Before first use / after installation or modification'], ['Periodic', 'At regular intervals – typically not exceeding 3 years (shorter on exposed decks)'], ['Sample', 'A proportion of items, to verify condition between periodic inspections'], ['Continuous supervision', 'Frequent attendance by skilled personnel, recorded']]) +
      H('Grades of inspection') + T(['Grade', 'What it involves', 'Finds'], [['Visual', 'No tools, no opening, no access equipment', 'Obvious defects: missing bolts, broken glass, damaged cables'], ['Close', 'Visual plus access equipment and tools, enclosure not opened', 'Loose glands / bolts, corrosion, wrong labels'], ['Detailed', 'Close plus opening the enclosure and test equipment', 'Terminal tightness, flame-path condition, internal damage, IR']]) +
      H('Key checks') + L(['Equipment matches the zone, group and T-class; marking legible.', 'Enclosures, glass and seals undamaged; no unauthorised modifications.', 'All bolts present and tight; certified glands and blanking plugs.', 'Flame paths clean, not painted or corroded (Ex d).', 'IP / gaskets intact – no water ingress (Ex e, Ex t).', 'Correct lamp type and rating in luminaires.', 'Earthing and bonding connections tight.', 'Pressurisation alarms / trips working (Ex p).', 'Certificate “X” conditions met.']) +
      H('Rules for the ETO') + L(['Work only with a permit; gas-test before opening Ex d enclosures or any hot work.', 'Never open an Ex d enclosure while energised.', 'Use only manufacturer-approved spare parts; repairs and overhaul per IEC 60079-19 – no modifications.', 'Competence: Ex work requires trained / certified persons (e.g. CompEx or equivalent company scheme).', 'Record every inspection, defect and repair in the hazardous-area register.'])
    ],
    ['marine', '⚓', 'Hazardous areas on ships & offshore units', () =>
      `<p>Typical classifications – the vessel's approved hazardous-area drawing always governs.</p>` +
      T(['Location', 'Typical classification', 'Reference'], [['Inside cargo tanks & cargo piping (oil / chemical tankers)', 'Zone 0', 'IEC 60092-502'], ['Cargo pump rooms; spaces adjacent to cargo tanks; open deck near cargo tank openings / vents', 'Zone 1', 'IEC 60092-502'], ['Open deck surrounding Zone 1 areas', 'Zone 2', 'IEC 60092-502'], ['Gas carriers – cargo areas', 'Per IGC Code + IEC 60092-502', 'IGC Code'], ['Battery rooms / lockers (vented batteries – hydrogen)', 'Hazardous – equipment suitable for IIC T1 typical', 'Class rules'], ['Paint lockers & flammable-liquid stores', 'Hazardous – typically IIB T3', 'Class rules / SOLAS'], ['Acetylene / gas-cylinder stores', 'Hazardous – IIC', 'Class rules'], ['Helideck refuelling area', 'Zone 1 / 2 around fuel equipment', 'Class / CAP 437 practice'], ['Drilling units: mud pits, shale shakers, drill floor, well test areas', 'Zone 1 / 2 per area', 'IMO MODU Code'], ['Enclosed spaces with access from hazardous areas', 'Air-locks / pressurisation needed to remain safe', 'MODU Code / class']]) +
      L(['On drilling units, gas detection triggers an <b>emergency shutdown (ESD)</b> of non-Ex equipment; equipment that must keep running after ESD (e.g. emergency lighting) must be suitable for Zone 2.', 'Keep doors and air-locks between hazardous and safe areas closed – they are part of the area classification.', 'Portable electrical equipment (radios, torches, phones, cameras) taken into hazardous areas must be Ex-certified.'])
    ]
  ];
  ETO.page({
    title: 'Hazardous Areas & Ex Equipment (Guide)', icon: '💥', accent: '#ea580c',
    subtitle: 'Everything an ETO needs to know about explosive atmospheres: zones, gas groups and temperature classes, protection types, Ex markings, installation, intrinsic safety, inspection and marine hazardous areas.',
    refs: ['IEC 60079 series', 'ATEX 2014/34/EU', 'IECEx', 'IEC 60092-502', 'IMO MODU Code'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
