(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const NOTE = '<p>General, maker-independent guidance with typical values only. The maker’s manuals, class rules, the coating maker’s instructions and the safety management system always govern.</p>';
  const SEA = 'color-mix(in srgb,#2563eb 9%,var(--card))';
  const NF1 = () => { const D = ETO.D;
return ETO.fig({ id: 'cpi', title: 'Impressed current cathodic protection (ICCP) and shaft earthing – typical, not to scale', w: 880, h: 400, minw: 700,
  svg: `<rect x="20" y="110" width="520" height="250" rx="10" fill="${SEA}"/>` +
    D.hs('hull', `<path d="M80 50V250Q80 320 150 320H410Q480 320 480 250V50Z" fill="var(--card)" stroke="var(--ink-2)" stroke-width="3"/>`) +
    `<line x1="24" y1="110" x2="80" y2="110" stroke="#2563eb" stroke-width="2" stroke-dasharray="6 4"/><line x1="480" y1="110" x2="536" y2="110" stroke="#2563eb" stroke-width="2" stroke-dasharray="6 4"/>` + D.t(26, 102, 'waterline', 'bs', 'start') + D.t(280, 78, 'HULL SECTION', 'zn') +
    D.box(200, 128, 160, 56, 'ICCP controller', 'transformer-rectifier', 'ctl', 'pw') +
    D.w('200,160 120,160 120,240 80,240', 'pw') + D.w('360,160 440,160 440,240 480,240', 'pw') + D.t(128, 152, '+', 'lb', 'start') + D.t(432, 152, '+', 'lb', 'end') +
    D.hs('sh', `<line x1="77" y1="205" x2="77" y2="275" stroke="var(--ink-2)" stroke-width="7" stroke-linecap="round" opacity=".55"/><line x1="483" y1="205" x2="483" y2="275" stroke="var(--ink-2)" stroke-width="7" stroke-linecap="round" opacity=".55"/>`) +
    D.hs('an', `<rect x="64" y="226" width="10" height="28" rx="3" fill="#b45309"/><rect x="486" y="226" width="10" height="28" rx="3" fill="#b45309"/>`) + D.t(58, 222, 'anode', 'lb', 'end') + D.t(502, 222, 'anode', 'lb', 'start') +
    D.w('330,184 330,320', 'pw') + D.dot(330, 320) + D.t(338, 300, '− to hull', 'bs', 'start') +
    D.hs('re', D.w('250,320 250,184', '', 'dsh') + `<circle cx="250" cy="327" r="7" fill="#64748b"/>`) + D.t(236, 348, 'reference electrode', 'lb', 'end') +
    `<g data-v="a">` + D.pa('60,262 60,300 98,330') + D.pa('500,262 500,300 462,330') + D.t(280, 384, 'protective current: anode → seawater → hull', 'lb') + `</g>` +
    `<g data-v="b">` + D.pa('266,300 266,196') + D.t(280, 384, 'measured potential → controller adjusts the current to the set point', 'lb') + `</g>` +
    `<g data-v="c">` + D.t(280, 384, 'the shaft and propeller are bonded to the hull through the slip ring', 'lb') + `</g>` +
    D.t(715, 78, 'SHAFT EARTHING', 'zn') +
    D.hs('hull2', `<line x1="580" y1="100" x2="850" y2="100" class="hull"/>`) + D.t(846, 92, 'hull structure', 'bs', 'end') +
    D.hs('sf', `<line x1="580" y1="220" x2="850" y2="220" stroke="var(--ink-2)" stroke-width="7" stroke-linecap="round"/>`) + D.t(846, 248, 'propeller shaft', 'bs', 'end') +
    D.hs('sr', `<rect x="690" y="203" width="22" height="34" rx="3" fill="#94a3b8" stroke="var(--ink-2)" stroke-width="1.5"/>`) +
    D.hs('br', `<rect x="695" y="187" width="12" height="16" rx="2" fill="var(--ink-2)"/><rect x="695" y="237" width="12" height="16" rx="2" fill="var(--ink-2)"/>`) +
    D.w('701,187 701,100', 'se') + D.dot(701, 100) + D.t(686, 150, 'earthing brush', 'bs', 'end') +
    D.w('701,253 701,282 790,282 790,160', 'mv') + D.w('790,120 790,100', 'mv') + D.dot(790, 100) +
    D.hs('mv', `<circle class="sym" data-p="mv" cx="790" cy="140" r="20"/>` + D.t(790, 145, 'mV', 'lb')) + D.t(686, 274, 'monitoring brush', 'bs', 'end') +
    `<g data-v="c">` + D.pa('840,206 726,206') + `</g>`,
  steps: [
    { t: 'Protective current', d: 'The controller drives DC from its inert anodes through the seawater into the hull. The hull becomes the cathode of the circuit, so the steel stops corroding. The negative return is bonded to the hull.', show: ['a'], live: ['pw'] },
    { t: 'Measure and control', d: 'The reference electrode (dashed signal line) measures the hull potential against the seawater. In automatic mode the controller raises or lowers the anode current to hold the set point – too little current leaves the steel corroding, too much can damage the coating.', show: ['b'], live: ['pw'] },
    { t: 'Shaft earthing', d: 'The oil film in the bearings insulates the propeller shaft from the hull. A slip ring and earthing brush bond the shaft and propeller to the hull so they are protected too; a second brush and millivoltmeter show how good the contact is.', show: ['c'], live: ['se', 'mv'] }],
  keys: {
    hull: ['Hull', 'Steel hull plating. Under cathodic protection it is the cathode, so corrosion of the steel is suppressed.'],
    hull2: ['Hull structure', 'Earthing point on the hull for the shaft earthing brush and the millivoltmeter return.'],
    ctl: ['ICCP controller', 'Transformer-rectifier with automatic control. It feeds DC current to the anodes and adjusts it from the reference electrode signal. Shows anode current, voltage and hull potential.'],
    an: ['ICCP anode', 'Inert anode (for example platinised titanium) on the hull. It is not consumed – it only passes the current into the seawater.'],
    sh: ['Dielectric shield', 'Insulating coating or mastic around each hull anode so the current spreads over the hull instead of concentrating next to the anode.'],
    re: ['Reference electrode', 'Measures the hull potential against the seawater, usually silver / silver chloride (Ag/AgCl). The dashed line is the measuring signal to the controller. It must never be painted over.'],
    sf: ['Propeller shaft', 'Insulated from the hull by the oil film in the bearings unless it is earthed.'],
    sr: ['Slip ring', 'Ring on the shaft (often with a silver track) that the brushes run on.'],
    br: ['Brushes', 'Earthing brush bonds the shaft to the hull; the monitoring brush feeds the millivoltmeter.'],
    mv: ['Millivoltmeter', 'Shows the voltage between shaft and hull. Near zero at rest; a low, steady reading underway shows good contact – see the maker’s limits.'] } }); };
  const NF2 = () => { const D = ETO.D;
return ETO.fig({ id: 'cpm', title: 'Marine growth prevention system (MGPS) – copper / aluminium anodes in the sea chest (typical)', w: 880, h: 370, minw: 680,
  svg: D.box(40, 50, 200, 56, 'MGPS control panel', 'sets each anode current', 'cp') +
    D.hs('sc', `<rect x="40" y="220" width="220" height="90" rx="6" fill="${SEA}" stroke="var(--ink-2)" stroke-width="2.5"/><line x1="60" y1="310" x2="240" y2="310" stroke="var(--ink-2)" stroke-width="2" stroke-dasharray="4 4"/>`) + D.t(48, 236, 'SEA CHEST', 'zn', 'start') + D.w('97,106 97,250') + D.w('177,106 177,250') +
    D.hs('ca', `<rect x="90" y="250" width="14" height="38" rx="3" fill="#b45309"/>`) + D.t(97, 303, 'Cu', 'lb') +
    D.hs('aa', `<rect x="170" y="250" width="14" height="38" rx="3" fill="#94a3b8"/>`) + D.t(177, 303, 'Al', 'lb') +
    D.pa('150,352 150,318') + D.t(160, 346, 'seawater in through the grating', 'bs', 'start') +
    D.w('260,265 420,265', '', 'thick') + D.pa('290,250 390,250') + D.t(340, 238, 'ions carried with the water', 'bs') +
    D.box(420, 240, 100, 50, 'Strainer', '', 'st') + D.w('520,265 580,265', '', 'thick') +
    D.box(580, 240, 100, 50, 'SW pump', '', 'pu') + D.w('680,265 760,265 760,176', '', 'thick') + D.pa('776,240 776,190') +
    D.box(690, 120, 160, 56, 'Coolers & pipework', 'protected downstream', 'co'),
  keys: {
    cp: ['MGPS control panel', 'Supplies a set DC current to each anode and alarms if it cannot be held (for example a worn-out anode or broken cable).'],
    sc: ['Sea chest', 'Seawater intake recess in the hull. The anodes sit here (or in the strainer) so the ions reach all the pipework downstream.'],
    ca: ['Copper anode', 'Releases copper ions in very small concentration (Cathelco quotes less than 2 parts per billion) that stop barnacles and mussels settling in the system.'],
    aa: ['Aluminium anode', 'Its ions form an anti-corrosion film on the inside of steel pipework. For cupro-nickel pipework a ferrous (iron) anode is used instead.'],
    st: ['Strainer', 'Sea-water strainer. Some systems fit the anodes in the strainer body instead of the sea chest.'],
    pu: ['SW pump', 'Sea-water pump. Keep the MGPS running whenever there is flow, as the maker recommends.'],
    co: ['Coolers & pipework', 'Coolers, box coolers and pipework downstream are kept free of marine growth.'] } }); };
  const SRC = [
    ['Wikipedia – Galvanic anode (capacities and anode materials)', 'https://en.wikipedia.org/wiki/Galvanic_anode'],
    ['Marine Insight – Hull corrosion and ICCP on ships', 'https://www.marineinsight.com/tech/hull-corrosion-and-impressed-current-cathodic-protection-iccp-on-ships-construction-and-working/'],
    ['Evac (Cathelco) – ICCP reference electrodes', 'https://evac.com/products/cathelco-iccp-reference-electrodes/'],
    ['Evac (Cathelco) – Shaft earthing', 'https://evac.com/products/shaft-earthing/'],
    ['Wärtsilä Encyclopedia – Shaft earthing device', 'https://www.wartsila.com/encyclopedia/term/shaft-earthing-device'],
    ['Wärtsilä Encyclopedia – Cathelco anti-fouling system', 'https://wartsila.com/encyclopedia/term/cathelco-anti-fouling-system'],
    ['Evac – Marine growth prevention', 'https://evac.com/solutions/marine-growth-prevention'],
    ['Xylem – Marine growth prevention (electro-chlorination)', 'https://www.xylem.com/en-uk/applications/marine-growth-prevention/'],
    ['Wikipedia – Ultrasonic antifouling', 'https://en.wikipedia.org/wiki/Ultrasonic_antifouling'],
    ['ABS – Guidance Notes on Cathodic Protection of Ships', 'https://ww2.eagle.org/content/dam/eagle/rules-and-guides/current/conventional_ocean_service/289_cathodicprotectionofships_2017/cathodic-protection-gn-dec17.pdf'],
    ['DNV-RP-B401 Cathodic protection design (course summary, -800 mV Ag/AgCl criterion)', 'https://www.engr.mun.ca/~sbruneau/teaching/8751ocean/DNV%20cathode%20design.pdf'],
    ['EN 16222 – Cathodic protection of ship hulls (CEN)', 'https://standards.iteh.ai/catalog/standards/cen/0e2357f9-95c6-4116-9d33-120e125949fc/en-16222-2012'],
    ['IMO – International Convention on the Control of Harmful Anti-fouling Systems on Ships (AFS)', 'https://www.imo.org/en/about/conventions/pages/international-convention-on-the-control-of-harmful-anti-fouling-systems-on-ships-(afs).aspx'],
    ['DNV – Cybutryne banned in anti-fouling systems from 1 January 2023', 'https://www.dnv.com/news/2022/cybutryne-banned-in-anti-fouling-systems-from-1-january-2023-224593/']];
  const S = [
    ['overview', '🛡️', 'Overview', () =>
      `<p>Seawater attacks a ship in two ways: <b>corrosion</b> of the steel hull, tanks and pipework, and <b>fouling</b> – marine growth on the hull and inside the sea-water systems. Cathodic protection stops the corrosion; antifouling systems stop the growth. Several of these systems are electrical and fall to the ETO.</p>` +
      TB(['System', 'What it protects', 'How it works'], [
        ['Sacrificial (galvanic) anodes', 'Hull, rudder, stern area, sea chests, thruster tunnels, tanks', 'A more active metal (zinc, aluminium, magnesium) corrodes instead of the steel'],
        ['Impressed current (ICCP)', 'Underwater hull, propeller and rudder', 'A controller drives DC from inert anodes into the sea and onto the hull, regulated from reference electrodes'],
        ['Shaft & rudder earthing', 'Propeller, shaft and rudder', 'Slip ring and brushes or bonding straps connect them to the hull so they share its protection'],
        ['MGPS (copper / aluminium anodes)', 'Sea chests, strainers, coolers, sea-water pipework', 'Anodes with impressed current release ions that stop growth and corrosion'],
        ['Electro-chlorination', 'Sea-water systems', 'Electrolysis makes sodium hypochlorite from seawater for dosing'],
        ['Ultrasonic antifouling', 'Sea chests, box coolers, hull areas', 'Transducers send ultrasound that stops organisms settling'],
        ['Antifouling coatings', 'Underwater hull', 'Paint systems controlled by the IMO AFS Convention']]) +
      `<p>Related: anodes in thruster tunnels in the ${A('thrustertunnel.html', 'Tunnel Thrusters')} guide; sea-water systems in the ${A('pumps.html', 'Pumps')} guide.</p>` + NOTE
    ],
    ['galvanic', '🧱', 'Sacrificial anodes', () =>
      `<p>A sacrificial (galvanic) anode is a block of a more active metal electrically connected to the steel. It corrodes in place of the steel and needs no power supply.</p>` +
      TB(['Anode', 'Practical capacity in seawater', 'Use'], [
        ['Zinc', 'about 780 Ah/kg', 'Traditional hull, sea chest and tank anodes'],
        ['Aluminium alloy', 'about 2000 Ah/kg', 'Hull and tank anodes; lighter for the same life'],
        ['Magnesium', 'theoretical 2206 Ah/kg; self-corrodes fast in seawater', 'Highest driving voltage – for fresh, brackish or high-resistivity water, not normally on sea-going hulls']]) +
      `<p><b>Worked example (simple arithmetic, before any utilisation factor):</b> 1 A for one year is 1 × 8760 = 8760 Ah. That uses about 8760 / 780 ≈ 11.2 kg of zinc or 8760 / 2000 ≈ 4.4 kg of aluminium. Real designs (EN 16222, DNV-RP-B401) add a utilisation factor and the design current density – use the approved design figures.</p>` +
      L([
        '<b>Never paint anodes</b> – a painted anode gives no protection.',
        '<b>Electrical continuity:</b> anodes are welded or bolted; bolted anodes need clean contact faces or bonding straps.',
        '<b>Record consumption</b> at each docking and renew to the maker’s or class criteria.',
        '<b>Do not mix</b> anode materials on one system without checking the design.']) + NOTE
    ],
    ['iccp', '⚡', 'Impressed current (ICCP)', () =>
      NF1() +
      L([
        '<b>Principle:</b> the controller (transformer-rectifier) drives DC current from inert anodes, for example platinised titanium, through the seawater to the hull. The anodes are not consumed.',
        '<b>Dielectric shield:</b> each hull anode sits in an insulating shield so the current spreads over the hull instead of concentrating at the anode.',
        '<b>Reference electrodes:</b> usually silver / silver chloride (Ag/AgCl); some systems use zinc. Readings from the two types are not directly comparable – know which yours are.',
        '<b>Protection criterion:</b> −800 mV against Ag/AgCl / seawater is the usual criterion for carbon steel in seawater (DNV-RP-B401). The vessel’s set point comes from the ICCP maker.',
        '<b>Too negative is harmful:</b> over-protection can cause coating disbondment and hydrogen damage. Keep within the maker’s set point and limits.',
        '<b>Modes:</b> automatic (potential control) is normal; manual (constant current) only as the maker allows, for example with a faulty reference electrode.',
        '<b>Alongside:</b> follow the maker’s and company’s instructions when berthing next to ships or structures with their own ICCP – interaction can damage paint.']) +
      H('Dry dock') + L([
        'Inspect anodes, dielectric shields and reference electrodes; record the condition.',
        'Make sure anodes and reference electrodes are not painted and that protective covers are removed before undocking.',
        'Switch the system back on after flooding as the ICCP and coating makers instruct.']) + NOTE
    ],
    ['earthing', '🔩', 'Shaft & rudder earthing', () =>
      L([
        '<b>Why:</b> the oil film in the bearings insulates the propeller shaft from the hull, so without earthing the propeller is not part of the protected circuit, and shaft voltages can cause spark erosion of bearings.',
        '<b>Shaft earthing device:</b> a slip ring on the shaft with an earthing brush to the hull. A second (monitoring) brush and a millivoltmeter show the shaft-to-hull voltage.',
        '<b>Readings:</b> the meter reads about zero with the shaft stopped. Underway, a zero reading suggests a faulty meter or a loose or broken cable. Maker documents give limits – for example one maker asks for readings below 50 mV with clean brushes and cleaning of the ring and brushes above 80 mV. Use your maker’s values.',
        '<b>Rudder:</b> the rudder stock is bonded to the hull, usually with a flexible bonding strap.',
        '<b>Checks:</b> keep the slip ring and brushes clean and dry (no oil), check brush wear and spring pressure, and log the mV reading regularly.']) + NOTE
    ],
    ['antifouling', '🐚', 'Antifouling systems', () =>
      NF2() +
      H('Marine growth prevention (copper / aluminium anodes)') + L([
        'Pairs of copper and aluminium anodes in the sea chests or strainers, fed with a set current from a control panel.',
        'Copper ions – less than 2 parts per billion according to Cathelco – stop barnacles and mussels settling; aluminium ions form an anti-corrosion film inside steel pipework. Cupro-nickel pipework uses a ferrous anode instead of aluminium.',
        'Anode current is set for the sea-water flow; the panel alarms when it cannot hold the current. Anodes are consumed and must be renewed.']) +
      H('Electro-chlorination') + L([
        'An electrolyser makes sodium hypochlorite from seawater, which is dosed into the sea-water intakes.',
        'Electrolysis also produces hydrogen, which must be vented safely – check the degassing and ventilation interlocks.',
        'Designed for seawater only.']) +
      H('Ultrasonic antifouling') + L([
        'Transducers on sea chests, box coolers or hull areas, driven by an electronic control unit. No chemicals.',
        'Preventive: it stops organisms settling but does not remove established fouling.']) +
      H('Antifouling coatings and the AFS Convention') + L([
        'IMO AFS Convention: adopted 5 October 2001, in force 17 September 2008 – bans organotin (TBT) biocides in antifouling systems.',
        'Amendment MEPC.331(76): cybutryne banned from 1 January 2023; existing coatings with cybutryne must be removed or sealed with a barrier coat, normally at the first antifouling renewal after that date.',
        'Ships covered by the convention carry an International Anti-fouling System Certificate. ICCP and MGPS anodes must be masked during hull painting.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'Which systems are fitted: sacrificial anodes, ICCP, shaft and rudder earthing, MGPS, electro-chlorination, ultrasonic antifouling.',
        'ICCP: the maker’s <b>set point</b>, the reference electrode type (Ag/AgCl or zinc), the normal anode currents and hull potential, and when manual mode is allowed.',
        'That <b>over-protection</b> is harmful, and the instructions for berthing next to ships or structures with their own ICCP.',
        'Shaft earthing: the maker’s mV limits, cleaning the slip ring and brushes, and logging the reading.',
        'MGPS: the anode current setting for the sea-water flow, and when the anodes are due for renewal.',
        'Electro-chlorination: the hydrogen degassing and ventilation interlocks.',
        'Dry dock: anodes and reference electrodes never painted, ICCP and MGPS anodes masked during painting, covers removed before undocking, and the system switched on after flooding as instructed.',
        'Where the International Anti-fouling System Certificate is kept.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & faults', () =>
      TB(['Interval (typical)', 'Task'], [
        ['Daily / weekly', 'Log ICCP anode currents, voltage and hull potential; MGPS anode currents; shaft earthing mV reading; clear alarms'],
        ['Monthly', 'Check the reference electrode readings against each other; clean the slip ring and brushes; check brush wear'],
        ['Dry dock', 'Inspect and record all anodes, shields and reference electrodes; renew sacrificial and MGPS anodes; keep anodes unpainted']]) +
      TB(['Symptom', 'Likely causes', 'Checks'], [
        ['Hull potential not reached, current at maximum', 'Coating damage, anode failure, more bare steel (after grounding or in warm water)', 'Anode currents one by one, coating condition at the next docking'],
        ['Potential too negative', 'Reference electrode fault, wrong set point, manual mode left on', 'Compare reference electrodes, check the set point and mode'],
        ['One reference electrode reads differently', 'Electrode painted or fouled, cable fault, damaged electrode', 'Cable insulation and continuity; inspect at docking'],
        ['Anode current zero', 'Cable or connection broken, anode lost, output fuse', 'Controller output, cable continuity and insulation'],
        ['Shaft mV high', 'Dirty or oily slip ring, worn brushes, poor spring pressure', 'Clean ring and brushes, check brush wear and pressure'],
        ['MGPS current cannot be held', 'Anode consumed, cable fault, sea chest valve closed', 'Anode condition and cables; renew anodes']]) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>Public sources used to check the facts in this guide. Links open the publisher’s own page in a new tab; pages can move or change. Your vessel’s maker manuals, class rules and the approved cathodic protection design always come first.</p>' +
      `<ol class="srcs">${SRC.map(([t, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}&nbsp;↗</a></li>`).join('')}</ol>`
    ]
  ];
  ETO.page({
    title: 'Cathodic Protection & Antifouling (Guide)', icon: '🛡️', accent: '#b45309',
    subtitle: 'Sacrificial anodes, impressed current (ICCP), shaft and rudder earthing, marine growth prevention, electro-chlorination, ultrasonic and antifouling coatings – operation, checks and faults.',
    refs: ['EN 16222', 'DNV-RP-B401', 'IMO AFS Convention', 'Maker manuals'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
