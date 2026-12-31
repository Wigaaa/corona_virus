(function () {
  const { heading: H, stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const OL = a => `<ol class="steps">${a.map(x => `<li>${x}</li>`).join('')}</ol>`;
  const GOV = 'https://assets.publishing.service.gov.uk/', IM = 'https://www.imca-int.com/resources/safety/safety-flashes/';
  const U = {
    ga: 'https://www.gambica.org.uk/static/uploaded/227dbe3a-7ecf-472f-b2e2221cf6b22673.pdf',
    nf: 'https://ehs.media.uconn.edu/wp-content/uploads/sites/3238/2025/04/2024-NFPA-70E-Tables-Accessible-1.pdf',
    ie: 'https://r7.ieee.org/sas-pesias/wp-content/uploads/sites/47/2020/02/Introduction-to-the-2018-Edition-of-IEEE-1584.pdf',
    am: 'https://library.e.abb.com/public/53de1e8dfbed4e34a58d9aca1b288b00/1SFC170004B0201%20revD_Arc%20Flash%20Mitigation%20Solutions.pdf',
    tp: 'https://library.e.abb.com/public/21bc577350b3fd9485257d82006d8d12/1SXU170177L0201_Arc%20Guard_Product%20Sheet.pdf',
    tm: 'https://library.e.abb.com/public/1d8baba80feb5dc485257be4006f5efb/Arc%20Guard%20Install%20Manual_1SXU170170M0201.pdf',
    h8: 'https://www.hse.gov.uk/pubns/priced/hsg85.pdf',
    ho: 'https://www.hse.gov.uk/Offshore/assets/docs/electrical-power-systems.pdf',
    pl: GOV + 'media/547c71aa40f0b60244000143/PrideofLeHavre_98.pdf',
    qm: GOV + 'media/547c6fa6ed915d4c10000031/QM2Report.pdf',
    sf: 'https://www.havtil.no/contentassets/89b708f44b7a4a09b22523f22717512b/2020_1643-eng-rapport-gransking-statfjord-b.pdf',
    sc: GOV + 'government/uploads/system/uploads/attachment_data/file/840188/mcga-shs_capt_guide_chap1.pdf',
    i1: IM + '2621-electrician-suffered-flash-burn-to-hand', i2: IM + '2823-uk-maib-electrician-injured-in-explosion',
    i3: IM + '620-short-circuit-on-440v-ac-bus-bars-arc-flash/', i4: IM + '1814-near-miss-inadequate-insulation-of-690v-bus-bars/',
    os: 'https://osha.gov/sites/default/files/publications/OSHA4474.pdf',
    ts: 'https://webstore.iec.ch/en/publication/83393', cl: 'https://webstore.iec.ch/en/publication/5498',
    lb: 'https://iaeimagazine.org/2016/november2016/service-equipment-labeling-nec-2017-110-16b/'
  };
  const X = (k, t) => `<a href="${U[k]}" target="_blank" rel="noopener">${t}</a>`, SO = '(<b>search only</b>)';
  const NF = t => X('nf', t || 'NFPA 70E tables'), GA = X('ga', 'GAMBICA'), SFB = X('sf', 'Havtil report'), AM = X('am', 'ABB');
  const SRC = [
    ['GAMBICA – Internal arc fault capability of assemblies in accordance with IEC/TR 61641 (2017): causes, arc current, arcing classes, limits of the test', U.ga],
    ['University of Connecticut – NFPA 70E-2024 tables: tasks, categories, boundaries, clothing', U.nf],
    ['IEEE – Introduction to the 2018 edition of IEEE 1584: range, inputs, electrode configurations, two-second rule', U.ie],
    ['ABB – IEC low- and medium-voltage arc flash mitigation solutions, 1SFC170004B0201 rev. D: dangers, clearing times, zone interlocking, dual settings, maintenance switch', U.am],
    ['ABB – Arc Guard System TVOC-2 product sheet, 1SXU170177L0201: trip time, total time, number of detectors', U.tp],
    ['ABB – Arc Guard System TVOC-2 installation and maintenance guide, 1SXU170170M0201: placing and testing the detectors', U.tm],
    ['HSE – HSG85 Electricity at work: safe working practices: arc burns, precautions for live work. Contains public sector information licensed under the Open Government Licence', U.h8],
    ['HSE – Electrical power systems, offshore inspection guide (2026): arc flash assessment, labels', U.ho],
    ['MAIB – Pride of Le Havre: electrical explosion at the 660 V switchboard, 27 July 1998', U.pl],
    ['MAIB – Queen Mary 2, report 28/2011: explosion in the harmonic filter room; section 1.12 on arc flash', U.qm],
    ['Petroleum Safety Authority Norway (now Havtil) – Statfjord B: arc flash in a 690 V switchboard, 18 August 2020', U.sf],
    ['IMCA – Electrician injured in explosion (from MAIB Safety Digest 2/2023), 440 V', U.i2],
    ['IMCA – Electrician suffered flash burn to hand, 690 V, vessel in dry dock', U.i1],
    ['IMCA – Short circuit on 440 V AC bus bars: arc flash', U.i3],
    ['IMCA – Near miss: inadequate insulation of 690 V bus bars', U.i4],
    ['The Ship Captain’s Medical Guide, chapter 1: burning clothes, burns, electrical burns. Withdrawn edition, kept as an archive copy', U.sc],
    ['OSHA – publication 4474: arc flash boundary at 1.2 cal/cm². Search only', U.os],
    ['IEC TS 61641 – web shop page: replaces IEC TR 61641:2014. Search only', U.ts],
    ['IEC 61482-1-2 – web shop page: box test for clothing, two classes. Search only', U.cl],
    ['IAEI Magazine – what is written on a label. Search only', U.lb]];
  const NOTE = '<p>General guidance for the ETO. Categories and boundaries come from the American NFPA 70E, because many labels on board use its words. What has no source is common practice. <b>The arc flash study, the labels and the live-work rules of your own vessel govern.</b></p>';

  // ---------- helpers for the drawings ----------
  const RD = '#dc2626', OR = '#f59e0b', G = '#16a34a', BL = '#2563eb', CU = '#b87333', STL = 'color-mix(in srgb,var(--mut) 34%,var(--card))', PALE = 'color-mix(in srgb,var(--mut) 13%,var(--card))';
  // person seen from the side, looking to the left. f = floor line, h = [x, y] of the hand, suit = arc suit with hood
  const man = (x, f, c, hp, suit, k = 1, flip) => { const h = [x + (flip ? -1 : 1) * (hp[0] - x) / k, f + (hp[1] - f) / k]; return `<g stroke-linecap="round" transform="translate(${x} ${f}) scale(${flip ? -k : k} ${k}) translate(${-x} ${-f})"><path d="M${x - 5} ${f - 66}L${x - 9} ${f - 6}M${x + 6} ${f - 66}L${x + 11} ${f - 6}" stroke="${c}" stroke-width="13" fill="none"/><path d="M${x - 9} ${f - 4}h-9M${x + 11} ${f - 4}h-9" stroke="#1f2937" stroke-width="8"/>` +
    `<rect x="${x - 16}" y="${f - 134}" width="33" height="76" rx="13" fill="${c}"/><path d="M${x} ${f - 120}L${h[0]} ${h[1]}" stroke="${c}" stroke-width="11"/><circle cx="${h[0]}" cy="${h[1]}" r="7" fill="${suit ? '#7c2d12' : '#d6a981'}"/>` +
    (suit ? `<rect x="${x - 18}" y="${f - 176}" width="36" height="46" rx="12" fill="${c}"/><rect x="${x - 19}" y="${f - 166}" width="15" height="18" rx="4" fill="#0f172a"/>` : `<circle cx="${x}" cy="${f - 150}" r="14" fill="#d6a981"/><path d="M${x - 19} ${f - 154}h35a16 16 0 0 0-30-6z" fill="${OR}"/>`) + '</g>'; };
  const mk = (id, c) => `<marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="14" markerHeight="14" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L10 5L0 10z" fill="${c}"/></marker>`;
  const star = (x, y, r, n = 12) => { let p = ''; for (let i = 0; i < n * 2; i++) { const a = Math.PI * i / n, q = i % 2 ? r * 0.52 : r * (i % 4 ? 1 : 0.84); p += (i ? 'L' : 'M') + (x + q * Math.cos(a)).toFixed(1) + ' ' + (y + q * Math.sin(a)).toFixed(1); } return `<path d="${p}Z" fill="#fde047" stroke="${RD}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="${(r * 0.34).toFixed(1)}" fill="#fff"/>`; };

  // ---------- 1 arc inside a cubicle ----------
  const F1 = () => { const D = ETO.D, ys = [150, 200, 250];
    const feed = ys.map(y => D.hbrk(130, 250, y, 'q', 'Q1', 'u') + `<path class="w" data-p="b" d="M250 ${y}H372"/>`).join('');
    const bars = D.hs('bb', ys.map(y => `<rect class="sym" data-p="b" x="372" y="${y - 9}" width="18" height="18"/>`).join('') + `<rect class="hit" x="350" y="130" width="52" height="140"/>`) + ys.map((y, i) => D.t(322, y - 7, 'L' + (i + 1), 'lb', 'end')).join('');
    const box = D.hs('cu', `<path d="M480 96V92H456M344 92H300V390H480" fill="none" stroke="var(--ink-2)" stroke-width="5"/><rect class="hit" x="292" y="86" width="16" height="306"/>`) +
      D.hs('dr', `<path d="M480 96V390" stroke="var(--mut)" stroke-width="2" stroke-dasharray="7 6"/><rect class="hit" x="472" y="280" width="16" height="110"/>`) + D.t(470, 372, 'door is open', 'bs', 'end');
    const flap = (d) => `<path d="${d}" stroke="#0d9488" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    const gas = (d) => `<path d="${d}" fill="none" stroke="${RD}" stroke-width="3.6" marker-end="url(#agr)"/>`;
    const tool = `<g fill="#94a3b8" stroke="#334155" stroke-width="1.4"><rect x="392" y="146" width="9" height="84" rx="3"/><circle cx="396.500" cy="146" r="9"/></g>`;
    const drops = [[500, 176], [522, 214], [508, 262], [548, 238], [470, 300], [440, 330], [420, 310], [536, 280]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="3.600" fill="${RD}"/>`).join('');
    const tx = [70, 250, 420, 590, 770], mark = i => `<g data-v="t${i + 1}"><circle cx="${tx[i]}" cy="440" r="9" fill="${RD}"/></g>`;
    const s = `<defs>${mk('agr', RD)}</defs>` + D.box(20, 126, 110, 148, 'Generators', 'supply', 'g', 'u') + feed + D.t(190, 118, 'Q1, upstream', 'lb') + bars + box +
      `<g data-v="fc">${flap('M344 92H456')}</g><g data-v="fo">${flap('M344 92L374 34')}</g>` + D.hs('fl', '<rect class="hit" x="340" y="60" width="120" height="40"/>') + D.t(400, 24, 'pressure flap', 'bs') +
      `<path d="M280 390H840" stroke="var(--mut)" stroke-width="2"/>` +
      D.hs('m', man(590, 390, BL, [400, 226], 0, 1.34)) + `<g data-v="tl">${tool}</g>` +
      D.hs('a', `<g data-v="a1">${star(396, 164, 17, 9)}${star(396, 202, 17, 9)}</g><g data-v="a3">${star(398, 200, 70, 16)}</g>`) +
      `<g data-v="ps">${gas('M398 122V104')}${gas('M330 250L312 282')}${gas('M452 252L468 280')}</g>` +
      `<g data-v="go">${gas('M418 88V40')}${gas('M472 146H540')}${gas('M472 184H540')}${drops}</g>` +
      `<g data-v="en"><path d="M392 120q-14-14 0-28t0-28M430 130q-14-14 0-28t0-28" fill="none" stroke="var(--mut)" stroke-width="4" stroke-linecap="round" opacity=".7"/></g>` +
      `<path d="M60 440H800" stroke="var(--ink-2)" stroke-width="2"/>` + tx.map((x, i) => `<path d="M${x} 432v16" stroke="var(--ink-2)" stroke-width="2"/>` + D.t(x, 468, ['0', 'under 1 ms', 'some ms', 'as long as it burns', '50 ms … seconds'][i], 'lb') + mark(i)).join('') + D.t(60, 420, 'time, not to scale', 'bs', 'start');
    return ETO.fig({ id: 'arcbox', title: 'Arc inside a cubicle, seen from the side', w: 860, h: 480, minw: 680, svg: s,
      steps: [
        { t: 'Contact', d: 'The spanner slips and touches L1 and L2. Now the short-circuit current of all running generators can flow through it.', live: ['u', 'b'], show: ['fc', 'tl', 'a1', 't1'] },
        { t: 'The arc takes all three phases', d: 'The metal melts and an arc burns in the air. The hot gas conducts, so in less than 1/1000 of a second the arc burns between all three phases. The arc column has 5,000 to 20,000 K.', live: ['u', 'b'], show: ['fc', 'a3', 't2'] },
        { t: 'Pressure', d: 'Copper turns to vapour and needs up to 64,000 times more space. Air and vapour push on every wall. A tested board opens its pressure flap on top.', live: ['u', 'b'], show: ['fo', 'a3', 'ps', 't3'] },
        { t: 'Gas comes out', d: 'Hot gas, light, noise and drops of metal take the easiest way. With the door open, that way is the person. A closed and locked door would send most of it up.', live: ['u', 'b'], show: ['fo', 'a3', 'go', 't4'] },
        { t: 'The breaker opens', d: 'Only now the arc stops. With arc light detection this takes about 50 ms, without it often 200 to 400 ms, and in one real case 2 to 3 seconds. The burn grows with this time.', live: ['u'], open: ['Q1'], show: ['fo', 'en', 't5'] }],
      keys: {
        g: ['Supply', 'All generators on the busbar feed the arc. More generators give more current. Fewer give less current, but then the breaker may wait longer.'],
        q: ['Upstream breaker Q1', 'The breaker before the arc. Its clearing time decides how long the arc burns. The breaker of the cubicle itself cannot help when the arc is on its supply side.'],
        bb: ['Busbars', 'Three copper bars, seen from the end. The arc often runs along the bars, away from the supply, to the far end of the board.'],
        cu: ['Cubicle', 'Steel box. It throws heat and pressure back, so an arc in a box is worse for the person in front than an arc in open air.'],
        dr: ['Door', 'Here open for work. Every arc test of a board is done with closed and locked doors. With an open door the test means nothing.'],
        fl: ['Pressure flap', 'Opens upwards on boards made for it. Never put boxes, cables or a deck plate on it.'],
        m: ['Person', 'Too near, no hood, no arc clothing. Normal overalls can catch fire and go on burning.'],
        a: ['Arc', 'Heat, ultraviolet light, blast, noise up to 160 dB, poisonous gas and metal drops at the same time.'] } }); };

  // ---------- 2 boundaries ----------
  const F2 = () => { const D = ETO.D, f = 372, px = 150, x0 = 150, wd = x0 + 0.455 * px, bd = x0 + 1.5 * px;
    const dim = (y, x1, x2, t, c) => `<path d="M${x1} ${y}H${x2}" stroke="${c}" stroke-width="2.4" fill="none"/><path d="M${x1} ${y - 7}v14M${x2} ${y - 7}v14" stroke="${c}" stroke-width="2.4"/>` + D.t((x1 + x2) / 2, y + 20, t, 'lb');
    const s = `<defs><linearGradient id="abz" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="${RD}" stop-opacity=".34"/><stop offset="1" stop-color="${OR}" stop-opacity=".1"/></linearGradient></defs>` +
      D.hs('zo', `<rect x="${x0}" y="56" width="${bd - x0}" height="${f - 56}" fill="url(#abz)"/>`) + D.hs('ou', `<rect class="hit" x="${bd}" y="80" width="${740 - bd}" height="${f - 80}"/>`) +
      `<path d="M20 ${f}H740" stroke="var(--ink-2)" stroke-width="2.400"/>` +
      D.hs('pa', `<rect x="30" y="66" width="116" height="${f - 66}" fill="${STL}" stroke="var(--ink-2)" stroke-width="2"/><rect x="44" y="84" width="98" height="184" fill="${PALE}" stroke="var(--ink-2)" stroke-width="1.6"/><rect x="60" y="292" width="56" height="34" rx="3" fill="#fff" stroke="#c2410c" stroke-width="2"/><rect x="60" y="292" width="56" height="11" fill="#ea580c"/>`) + D.t(88, 348, 'label', 'bs') +
      `<g stroke="${CU}" stroke-width="7">${[130, 172, 214].map(y => `<path d="M52 ${y}H136"/>`).join('')}</g>` + D.t(88, 54, 'MCC, door open', 'lb') +
      D.hs('p1', man(wd + 26, f, '#475569', [x0 + 2, 214], 1, 1.48)) +
      D.hs('ba', `<path d="M${bd} ${f}V236" stroke="${RD}" stroke-width="5"/><path d="M${bd - 16} ${f}h32" stroke="${RD}" stroke-width="6"/><circle cx="${bd}" cy="234" r="7" fill="${RD}"/><path d="M${bd} 246q42 34 84 0" fill="none" stroke="${RD}" stroke-width="4" stroke-dasharray="12 7"/><path d="M${bd + 84} ${f}V240" stroke="${RD}" stroke-width="5"/><path d="M${bd + 68} ${f}h32" stroke="${RD}" stroke-width="6"/><circle cx="${bd + 84}" cy="238" r="7" fill="${RD}"/>`) +
      D.hs('p2', man(620, f, BL, [592, 262], 0, 1.48)) +
      D.t(x0 + (bd - x0) / 2, 78, 'arc flash zone', 'zn') + D.t(620, 104, 'standby person', 'lb') + D.t(500, 78, 'outside', 'zn') +
      dim(398, x0, wd, '', BL) + D.t(wd + 10, 403, '455 mm working distance: live part to face and chest', 'lb', 'start') + dim(440, x0, bd, '1.5 m: arc flash boundary', RD);
    return ETO.fig({ id: 'arcbound', title: 'Boundaries at a panel (example: 600 V motor control centre, category 2), to scale', w: 760, h: 470, minw: 620, svg: s, keys: {
      pa: ['Panel', 'The distance starts at the live part where an arc could start, not at the door.'],
      zo: ['Arc flash zone', 'Inside this line an arc can cause a second-degree burn on bare skin. Everybody inside wears arc clothing, also a helper who only holds the lamp.'],
      p1: ['The person who works', 'Category 2 here: arc-rated clothing of at least 8 cal/cm², face shield with balaclava or a hood, helmet, safety glasses, ear plugs, gloves, leather shoes. Drawn with a hood.'],
      ba: ['Barrier', 'Chain or tape at the arc flash boundary or further out. The person working cannot watch the passage at the same time.'],
      p2: ['Standby person', 'Outside the line, in sight, knows which breaker to open and how to call for help. Nothing else to do.'],
      ou: ['Outside', 'At the line the energy is 1.2 cal/cm². That is where a second-degree burn on bare skin begins. It is not zero: stay as far away as you can.'] } }); };

  // ---------- 3 the label ----------
  const F3 = () => { const D = ETO.D;
    const row = (y, h, k, a, b) => D.hs(k, `<rect class="hit" x="40" y="${y}" width="380" height="${h}"/>` + `<text x="56" y="${y + h / 2 + 5}" style="fill:#111827;font-size:14px;font-weight:600">${a}</text><text x="404" y="${y + h / 2 + 5}" text-anchor="end" style="fill:#111827;font-size:16px;font-weight:800">${b}</text>`);
    const R = [['na', 'Panel', 'MCC 2, panel 4', 'Which panel', 'Same name as on the drawing'], ['vo', 'Nominal voltage', '690 V AC', 'Voltage', 'For meter, gloves and tools'], ['bo', 'Arc flash boundary', '1.2 m', 'Boundary', 'Where the barrier stands'], ['en', 'Incident energy', '6.2 cal/cm²', 'Heat on face and chest', 'Your clothing must be rated higher'], ['wd', 'at working distance', '455 mm', 'Distance', 'Nearer means much more heat'], ['pp', 'Clothing, at least', '8 cal/cm²', 'What to wear', 'Rated clothing and hood'], ['co', 'Valid for', '2 gen., tie closed', 'Condition', 'Other set-up: ask first'], ['da', 'Study, date', 'No. 17, 05-2026', 'Study and date', 'Settings changed later?']];
    const s = `<rect x="40" y="16" width="380" height="${66 + R.length * 46 + 6}" rx="10" fill="#fff" stroke="#111827" stroke-width="2.400"/>` + D.hs('hd', `<path d="M40 74V26a10 10 0 0 1 10-10H410a10 10 0 0 1 10 10V74Z" fill="#ea580c"/><path d="M68 62L88 28L108 62Z" fill="#fde047" stroke="#111827" stroke-width="2.200"/><path d="M90 36l-7 13h8l-4 10" fill="none" stroke="#111827" stroke-width="2.600"/><text x="244" y="44" text-anchor="middle" style="fill:#fff;font-size:21px;font-weight:800">WARNING</text><text x="244" y="65" text-anchor="middle" style="fill:#fff;font-size:14px;font-weight:700">Arc flash and shock hazard</text>`) +
      R.map((r, i) => { const y = 80 + i * 46; return row(y, 46, r[0], r[1], r[2]) + (i ? `<path d="M52 ${y}H408" stroke="#d1d5db" stroke-width="1.2"/>` : '') + `<path d="M424 ${y + 23}H478" stroke="var(--mut)" stroke-width="1.6"/><circle cx="478" cy="${y + 23}" r="3.200" fill="var(--mut)"/>` + D.t(490, y + 19, r[3], 'bl', 'start') + D.t(490, y + 37, r[4], 'bs', 'start'); }).join('');
    return ETO.fig({ id: 'arclabel', title: 'Reading an arc flash label (example numbers)', w: 760, h: 476, minw: 620, svg: s, keys: {
      hd: ['Warning', 'The colour and the words differ from maker to maker. The numbers below are what counts.'],
      na: ['Panel', 'One label belongs to one panel. The incomer panel of the same board can have much more energy, because the arc there is cleared by a slower breaker.'],
      vo: ['Nominal voltage', 'Gives the class of insulating gloves, tools and tester. It does not tell the arc energy: 440 V can burn worse than 6.6 kV.'],
      bo: ['Arc flash boundary', 'Distance where the energy has dropped to 1.2 cal/cm². Nobody without arc clothing inside this line while there is an arc hazard.'],
      en: ['Incident energy', 'Heat that reaches the skin or the clothing at the working distance. 1 cal/cm² is 4.19 J/cm², so 6.2 cal/cm² is 26 J/cm².'],
      wd: ['Working distance', 'From the arc to face and chest. The hands are nearer and get more. If you put your head into the panel, the number is no longer valid.'],
      pp: ['Clothing', 'Some labels give a minimum rating, some a category 1 to 4. A label does not give energy and category together.'],
      co: ['Condition', 'Not on every label, but very useful on a ship: the fault level changes with the number of generators, the bus-tie and the shore supply.'],
      da: ['Study and date', 'If generators, breakers or settings were changed after this date, the label can be wrong. On one platform the label said 2.5 cal/cm². The real energy was above 100.'] } }); };

  // ---------- 4 ways to lower energy ----------
  const F4 = () => { const D = ETO.D, by = 210;
    const dash = (d, c) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="2.200" stroke-dasharray="7 5" marker-end="url(#a${c.slice(1)})"/>`, LI = '#c026d3', ZS = '#0284c7', MM = '#d97706';
    const wire = (x, y1, y2) => `<path class="w c1" d="M${x} ${y1}V${y2}"/>`;
    const s = `<defs>${[LI, ZS, MM].map(c => mk('a' + c.slice(1), c)).join('')}</defs><g class="c1" style="color:#16a34a">` + D.brk(200, 79, by, 'q1') + D.brk(640, 79, by, 'q1') + D.brk(250, by, 340, 'q3') + D.brk(590, by, 340, 'q4') + '</g>' +
      D.gen(200, 60, 'G1', 'g') + D.gen(640, 60, 'G2', 'g') + D.hs('bus', `<path d="M120 ${by}H740" stroke="${G}" stroke-width="7" stroke-linecap="round"/><rect class="hit" x="120" y="${by - 10}" width="620" height="20"/>`) + D.t(748, by + 5, 'main busbar', 'lb', 'start') +
      [200, 640, 250, 590, 410].map(x => `<circle cx="${x}" cy="${by}" r="4.200" fill="${G}"/>`).join('') +
      D.t(222, 118, 'Q1', 'lb', 'start') + D.t(618, 118, 'Q2', 'lb', 'end') + D.t(266, 262, 'Q3', 'lb', 'start') + D.t(574, 262, 'Q4', 'lb', 'end') +
      // light detection
      D.box(350, 104, 140, 48, 'Arc relay', 'light + current', 'lr') + dash('M350 144H216', LI) + dash('M490 144H624', LI) +
      D.hs('ls', [372, 468].map(x => `<circle cx="${x}" cy="186" r="9" fill="var(--card)" stroke="${LI}" stroke-width="2.600"/><circle cx="${x}" cy="186" r="3.200" fill="${LI}"/>`).join('')) + `<path d="M372 177V152M468 177V152" stroke="${LI}" stroke-width="2.200" stroke-dasharray="7 5" fill="none"/>` + D.t(330, 176, 'light sensors', 'bs', 'end') +
      // quencher
      wire(410, by, 262) + D.box(366, 262, 88, 42, 'Quencher', '', 'aq') + D.earth(410, 304) + dash('M436 152V260', LI) +
      // zone interlocking
      dash('M238 275H156V144H186', ZS) + dash('M602 275H684V144H654', ZS) + D.t(148, 170, '“wait”', 'bs', 'end') + D.t(692, 170, '“wait”', 'bs', 'start') +
      // maintenance switch
      D.box(326, 348, 168, 48, 'Maintenance switch', 'with lamp, at the MCC', 'ms') + `<path d="M410 348V336H310V275" fill="none" stroke="${MM}" stroke-width="2.200" stroke-dasharray="7 5"/>` + dash('M310 275H264', MM) +
      D.box(190, 340, 120, 62, 'MCC', 'work is here', 'mc') + D.box(530, 340, 120, 62, 'Other loads', '', 'ol') + D.hs('p', man(120, 402, '#475569', [186, 356], 1, 0.96, 1)) +
      `<path d="M40 402H740" stroke="var(--mut)" stroke-width="1.600"/>` +
      `<g transform="translate(60 432)">${[[0, G, 0, 'power, live'], [150, LI, 1, 'arc light: trip'], [320, ZS, 1, 'zone interlock'], [490, MM, 1, 'maintenance mode']].map(([x, c, d, t]) => `<path d="M${x} 0h34" stroke="${c}" stroke-width="${d ? 2.4 : 4}" ${d ? 'stroke-dasharray="7 5"' : ''}/>` + D.t(x + 42, 4, t, 'bs', 'start')).join('')}</g>`;
    return ETO.fig({ id: 'arclower', title: 'Ways to lower the energy, in one drawing (typical)', w: 860, h: 452, minw: 700, svg: s, keys: {
      g: ['Generators', 'For work near live parts, run only what the vessel needs. Less fault current is good only if the breaker still trips fast. Ask for the numbers of that set-up.'],
      q1: ['Incoming breakers Q1 and Q2', 'They clear an arc on the busbar. Without extra help they must wait, so that Q3 or Q4 can clear faults further down first.'],
      q3: ['Feeder breaker Q3', 'Clears an arc in the MCC. It sends “wait” to Q1 and Q2 when it sees a fault itself. In maintenance mode it trips without delay.'],
      q4: ['Feeder breaker Q4', 'Same duty for its own loads.'], bus: ['Main busbar', 'The worst place for an arc: the full fault current and the slowest breakers.'],
      lr: ['Arc relay', 'Sees the light of the arc and trips Q1 and Q2 without any delay. Often it also needs overcurrent, so that a camera flash does not black out the ship.'],
      ls: ['Light sensors', 'Lenses or bare fibre inside the cubicles. One sensor in every cubicle is best. Dirt, cables or new parts in front of the lens make them blind.'],
      aq: ['Arc quencher', 'Makes a hard three-phase short circuit in about 4 ms. The current leaves the arc and flows in the quencher until the breaker opens. Rare on ships and hard on the generators. Usually for one shot only.'],
      ms: ['Maintenance switch', 'You turn it on before you work downstream. The breaker then trips without delay. A lamp must show that it is really on. Turn it off after work, or the board loses its selectivity.'],
      mc: ['MCC, place of work', 'Dead is always better. Maintenance mode is for the work that cannot be done dead, such as testing.'],
      p: ['Person at the MCC', 'In arc clothing as the label says. Maintenance mode lowers the energy only if somebody has calculated it for that mode.'],
      ol: ['Other loads', 'With zone interlocking they stay alive when the fault is in the MCC.'] } }); };

  const S = [
    ['what', '🔥', 'What happens in an arc', () =>
      `<p>An arc flash is a short circuit <b>through the air</b>. Normal short-circuit current runs in copper. An arc runs in hot gas, and all its energy comes out as heat, light, pressure and noise, right in front of the person.</p>` + F1() +
      H('Numbers to remember') + TB(['What', 'How much', 'From'], [
        ['Arc column', '5,000 to 20,000 K', 'MAIB, Queen Mary 2'],
        ['Copper to vapour', 'Up to 64,000 times the volume', 'MAIB, Queen Mary 2'],
        ['One phase to earth becomes three-phase', 'Less than 1/1000 s', 'MAIB, Queen Mary 2'],
        ['Noise', 'Up to 160 dB', 'ABB'], ['Metal drops', 'Up to 1600 km/h', 'ABB'],
        ['Arc without protection', '0.2 to 0.4 s until it is cleared', 'ABB'],
        ['Steel burns', 'After about 0.2 s', 'ABB'], ['Copper burns', 'After about 0.15 s', 'ABB'], ['Cables burn', 'After about 0.1 s', 'ABB']]) +
      `<p>Sources: ${X('qm', 'MAIB report on Queen Mary 2')}, section 1.12, and ${AM}.</p>` +
      H('Shock and arc are two dangers') + L([
        '<b>Shock</b> needs contact or a very small gap. <b>Arc flash</b> reaches you at one metre and more.',
        'Rubber gloves stop the shock. They do not stop the arc. In one real case the electrician wore rubber gloves and was burnt on face and chest (' + X('i2', 'IMCA') + ').',
        'The ultraviolet light harms the eyes, also of people who only look (' + X('h8', 'HSG85') + ').']) +
      H('Does it happen at low voltage?') + `<p>Yes. Most ship cases in this guide are at 440 to 690 V. ${X('ie', 'IEEE')} writes that a lasting arc is possible but less likely at 240 V or below when the fault current is under 2,000 A. A small lighting panel is a low risk. A 440 V main switchboard is a high one.</p>` + NOTE
    ],
    ['causes', '🔎', 'Causes on board', () =>
      TB(['Cause', 'How it looks on a ship', 'What helps'], [
        ['<b>Tool or metal part</b>', 'Spanner slips, screw falls in, washer left behind', 'Work dead. Count the tools'],
        ['<b>Loose end of a cable</b>', 'New earth wire touches the busbar', 'Cover live parts, fix the far end first'],
        ['<b>Wrong meter or leads</b>', 'Two bare probes on two phases, leads mixed up', 'Fused leads, rated meter'],
        ['<b>Racking a breaker</b>', 'Bent contact, foreign body, breaker not open', 'Door closed, busbar dead if possible'],
        ['<b>Loose joint</b>', 'Heat for months, then an arc', 'Thermal camera, torque check'],
        ['<b>Dirt and water</b>', 'Salt, oil mist, carbon dust, leak from above', 'Clean, heaters on, tight cover'],
        ['<b>Vibration</b>', 'Cable rubs through on an edge', 'Clamps, edge protection'],
        ['<b>Missing parts</b>', 'Arc chutes or blank plates not put back', 'Checklist before closing'],
        ['<b>Capacitor or insulation fails</b>', 'Harmonic filter, old insulation', 'Condition checks, protection alarm'],
        ['<b>Animals</b>', 'Rat or cockroach on the bars', 'Close every hole']]) +
      `<p>General causes: ${GA} and ${AM}. The ship examples come from the reports in “Real accidents” or are common practice.</p>` +
      H('When is it most dangerous?') + L([
        'When a panel is <b>partly live</b> and somebody works inside. Most injuries happen then, says ' + GA + '.',
        'When a breaker is racked in or out, also with a closed door (' + NF() + ').',
        'When something is switched on for the <b>first time</b> after work.',
        'When covers are taken off next to live bars, or temporary earths are fitted.',
        'At night, in a hurry, without permit. That was the case on Statfjord B (' + SFB + ').']) +
      H('Signs before the bang') + L(['Hissing or buzzing from a cubicle.', 'Smell of ozone or burnt plastic.', 'Blue light through the vents.', 'Warm door, brown paint, warm cable.', 'Earth fault alarm that comes and goes.']) +
      `<p>On Statfjord B the electrician saw light and heard a high-frequency noise, and stepped away. The bang came next. <b>If you hear or see something, let go, walk away, then call.</b> Do not open the door to look.</p>` + NOTE
    ],
    ['energy', '⏱️', 'Fault current & clearing time', () =>
      `<p>The heat that reaches you depends on four things: the <b>arc current</b>, the <b>time</b> until the breaker opens, the <b>distance</b>, and the <b>box</b> around the arc. Time is the one you can change most.</p>` +
      H('Current: the arc takes less than a bolted fault') + `<p>At 400 V the arc current is typically <b>60 %</b> of the calculated short-circuit current (${GA}). The breaker sees this smaller current. If it is below the instantaneous setting, the breaker waits.</p>` +
      H('Example, calculated') + L([
        'Short-circuit current at the board: 50 kA. Arc current: 0.6 × 50 = <b>30 kA</b>.',
        'Breaker 3200 A, instantaneous trip at 12 × In = <b>38.4 kA</b>.',
        '30 kA is less than 38.4 kA. The fast trip does not see the arc. The breaker waits for its short-time delay, for example 0.4 s.',
        'With one generator only, the current is lower again. The breaker may then need seconds.']) +
      `<p>This is why <b>less fault current is not always less danger</b>. On Statfjord B the protection needed 2 to 3 seconds, because the current was too small for the fast part of the curve (${SFB}).</p>` +
      H('Time is energy') + TB(['How the arc is cleared', 'Total time', 'From'], [
        ['Quencher with light detection, medium voltage', 'About 4 ms', 'ABB'],
        ['Maintenance mode on a modern air breaker', '28 to 42 ms', 'ABB, Emax 2 at 60 Hz'],
        ['Light detection and low-voltage breaker', '45 to 50 ms', 'ABB, TVOC-2'],
        ['Ordinary settings', '200 to 400 ms', 'ABB'],
        ['Statfjord B', '2,000 to 3,000 ms', 'Havtil']]) +
      `<p>The energy is directly proportional to time and current (${AM}). Take Statfjord B as an example: more than 100 cal/cm² in about 2.5 s. With the same current cleared in 50 ms: 100 × 0.05 ÷ 2.5 = <b>2 cal/cm²</b> (calculated).</p>` +
      H('How a study is made') + `<p>IEEE 1584-2018 is used from 208 V to 15 kV, three-phase. It is based on more than 1,800 tests. It needs: one-line diagram, all running conditions, short-circuit current, clearing time, size of the box, working distance and how the bars stand in the box. It does not cover DC or single-phase, and it does not choose the clothing (${X('ie', 'IEEE introduction')}). If a person can get out of the way, two seconds is often used as the longest time.</p>` +
      `<p>This handbook has <b>no arc flash calculator</b>. A short formula can be badly wrong. For the short-circuit current see ${A('protection.html', 'Short-circuit &amp; Protection')}, for settings ${A('protrelays.html', 'Protection Relays &amp; Coordination')} and the ${A('protsim.html', 'Protection Settings Simulator')}.</p>` +
      H('What the ETO gives to the study engineer') + L(['The real settings of every breaker, read on the breaker and not from the drawing.', 'All operating modes: sea, port, manoeuvring, one generator, shore supply, bus-tie open and closed.', 'Fuse types and sizes that are really fitted.', 'Photos of the cubicles.', 'Every later change of generator, breaker or setting.']) + NOTE
    ],
    ['bound', '📏', 'Boundaries', () =>
      `<p>The <b>arc flash boundary</b> is the distance where the heat has dropped to <b>1.2 cal/cm²</b> (5 J/cm²). There a second-degree burn on bare skin can begin (${X('os', 'OSHA')}, search only).</p>` + F2() +
      H('Distances from the NFPA 70E tables') + TB(['Equipment', 'Limits of the table', 'Category', 'Boundary'], [
        ['Panel up to 240 V', '25 kA, 0.03 s', '1', '485 mm'],
        ['Panel 240 to 600 V', '25 kA, 0.03 s', '2', '900 mm'],
        ['MCC 600 V, fast trip', '65 kA, 0.03 s', '2', '1.5 m'],
        ['MCC 600 V, slow trip', '42 kA, 0.33 s', '4', '4.3 m'],
        ['Switchboard 600 V', '35 kA, 0.5 s', '4', '6 m'],
        ['Metal-clad 1 to 15 kV', '35 kA, 0.24 s', '4', '12 m']]) +
      `<p>From the ${NF()}. The working distance is 455 mm for the low-voltage rows and 910 mm for 1 to 15 kV. <b>Look at the two MCC rows:</b> less current but ten times the time gives category 4 instead of 2. The tables are valid only inside their limits. 690 V is above the 600 V class, so a 690 V board needs a study.</p>` +
      H('DC and batteries') + TB(['DC, 150 to 600 V', 'Category', 'Boundary'], [
        ['Under 1.5 kA', '2', '900 mm'], ['1.5 to 3 kA', '2', '1.2 m'], ['3 to 7 kA', '3', '1.8 m'], ['7 to 10 kA', '4', '2.5 m']]) +
      `<p>For 2 seconds at 455 mm (${NF()}). Think of battery rooms, UPS and DC links of drives.</p>` +
      H('In practice') + L([
        'Measure the distance once with a tape. In a narrow switchboard room 4.3 m can mean: <b>nobody else in the room</b>.',
        'Think of the escape way. Never let the open door block it. Stand so that you can step back.',
        'The gas goes up and to the sides too. Look what is above and behind the board.',
        'The <b>shock boundary</b> is another, usually shorter distance. Your company rules give it. See ' + A('safety.html', 'Electrical Safety &amp; Isolation') + '.']) + NOTE
    ],
    ['label', '🏷️', 'Reading the label', () =>
      F3() + `<p>The numbers in the drawing are an example and belong to no real panel. According to NFPA 70E a label gives the voltage, the arc flash boundary and <b>one</b> of these: energy with working distance, category, or clothing (${X('lb', 'IAEI')}, search only). The British HSE expects offshore labels to show energy and boundary (${X('ho', 'HSE offshore guide')}).</p>` +
      H('Read it in this order') + OL(['Is it the right panel?', 'Is the ship in the condition the label was made for?', 'Were settings changed after the date?', 'Boundary: where does the barrier go?', 'Energy: is my clothing rated higher?', 'Can the work be done dead? Then do it dead.']) +
      H('No label?') + L(['Many ships have none. Then nobody has calculated the energy, and nobody knows if your clothing is enough.', 'Treat the main switchboard as the worst case: no live work inside.', 'Ask the company for a study. Write it in the next inspection report.', 'Do not guess a number, and do not copy a label from a sister ship with other settings.']) +
      H('A wrong label is worse than none') + `<p>On Statfjord B the label said 2.5 cal/cm². After a change in the supply the real energy was calculated at <b>more than 100 cal/cm²</b> (${SFB}). So: every change of transformer, generator, breaker or setting must start a new look at the labels.</p>` + NOTE
    ],
    ['ppe', '🧥', 'Clothing', () =>
      `<p><b>Clothing is the last line of defence, not the first</b> (${X('ho', 'HSE offshore guide')}). It is made so that you survive with a burn that can heal. It does not protect you from pressure and flying parts.</p>` +
      TB(['Category', 'At least', 'What you wear'], [
        ['<b>1</b>', '4 cal/cm²', 'Arc-rated shirt and trousers or coverall, face shield or hood'],
        ['<b>2</b>', '8 cal/cm²', 'As 1, and face shield <b>with balaclava</b>, or hood'],
        ['<b>3</b>', '25 cal/cm²', 'Arc suit: jacket, trousers, hood, arc-rated gloves'],
        ['<b>4</b>', '40 cal/cm²', 'Heavy arc suit with hood and arc-rated gloves']]) +
      `<p>In all categories: helmet, safety glasses, ear plugs <b>in</b> the ear, leather gloves or insulating gloves with leather over them, leather shoes (${NF()}). Above 40 cal/cm² do not work near live parts at all.</p>` +
      H('European clothing') + `<p>IEC 61482 clothing often shows a class instead of calories: <b>APC 1</b> or <b>APC 2</b>, from a box test. APC 2 is the higher one. The class does not give a value in cal/cm² (${X('cl', 'IEC 61482-1-2')}, search only). Look for the arc rating (ATPV or EBT) on the same label, or ask the maker.</p>` +
      H('Common mistakes') + L([
        '<b>Flame-retardant is not arc-rated.</b> Look for the rating on the inside label.',
        '<b>Nylon or polyester under the suit.</b> It melts into the skin. Wear cotton or arc-rated underwear.',
        '<b>Sleeves rolled up</b>, collar open, trousers in low shoes.',
        '<b>Oil or grease</b> on the coverall. It burns.',
        '<b>Metal:</b> ring, watch, chain, keys, belt buckle.',
        '<b>Welding shield</b> instead of an arc face shield. It has no arc rating.',
        '<b>Hi-vis vest</b> of plastic over the arc suit.',
        '<b>Washing</b> with bleach or softener. Follow the maker’s label.']) +
      H('Check before use') + L(['Holes, burnt spots, broken zip, missing label.', 'Window of the hood clean and without cracks.', 'Insulating gloves: date, air test by hand, leather gloves over them.', 'Can you still see, hear, breathe and move? If not, change the plan of the work.']) + NOTE
    ],
    ['lower', '🔻', 'Lowering the energy', () =>
      F4() + H('From best to weakest') + OL([
        '<b>Make it dead.</b> The only way that takes the danger away.',
        '<b>Get away.</b> Switch from the control room, rack with a remote tool or a long handle, read values on the screen.',
        '<b>Close the door.</b> Switch and rack only with the door closed and bolted.',
        '<b>Make it faster.</b> Light detection, zone interlock, maintenance mode.',
        '<b>Clothing.</b>']) +
      H('Compare') + TB(['Method', 'Works', 'Good to know'], [
        ['<b>Zone interlock</b>', 'Always', 'Incomers wait only if a lower breaker says “I see it too”. The unit itself then needs about 40 ms (ABB)'],
        ['<b>Second setting group</b>', 'When selected', 'By switch or door contact. Changes over in 5 to 7 ms (ABB)'],
        ['<b>Maintenance switch</b>', 'When selected', 'Own fast trip with lamp. Whole clearing 28 to 42 ms (ABB, Emax 2)'],
        ['<b>Light detection</b>', 'Always', 'Relay in 1 to 2 ms, breaker included 45 to 50 ms (ABB)'],
        ['<b>Quencher</b>', 'Always', 'About 4 ms. Heavy short circuit for the generators'],
        ['<b>Current-limiting fuse or MCCB</b>', 'Always', 'Very fast at high current. At low arc current it can be slow']]) +
      `<p>Values: ${AM}, product data of one maker. Your breakers have their own.</p>` +
      H('Light detection: what the ETO checks') + L([
        'A detector sees an arc within <b>3 m</b>. One for each cubicle is best. It must not look at the opening of a breaker, where normal switching light comes out (' + X('tm', 'ABB manual') + ').',
        '<b>Test:</b> camera flash 1.5 to 2 m in front of each detector. The unit trips and the breaker opens. So plan it: the board goes dark.',
        'After work in the cubicle: is a cable, a sticker or paint now in front of the lens?',
        'With the current condition switched on, a flash alone gives no trip. Then follow the test method of the maker.',
        'Write down which breaker each unit trips. After an arc trip <b>do not reset and close</b>. Find the place first.']) +
      H('Maintenance mode: how to use it') + OL([
        'Know which breaker feeds the panel where you work. The mode must be on <b>that</b> breaker.',
        'Tell the engineer on watch: a start of a big motor could now trip it.',
        'Turn it on. See the lamp or the message on the trip unit.',
        'Work.',
        'Turn it off. See that the lamp is out. Write it in the log.']) +
      `<p>Zone interlock and settings: ${A('protrelays.html', 'Protection Relays &amp; Coordination')}. The breaker itself: ${A('acb3d.html', 'Air Circuit Breaker 3D Model')}.</p>` + NOTE
    ],
    ['board', '🗄️', 'Arc-tested switchboards', () =>
      `<p>Some boards are tested with a real arc inside. Low voltage: <b>IEC TR 61641</b>, now replaced by IEC TS 61641 (${X('ts', 'IEC')}, search only). High voltage: <b>IAC</b> after IEC 62271-200, see ${A('hvsystems.html', 'High-Voltage Systems')}.</p>` +
      TB(['Low-voltage class', 'What it promises'], [
        ['<b>A</b>', 'People in front are protected'],
        ['<b>B</b>', 'As A, and the arc stays in one zone'],
        ['<b>C</b>', 'As B, and the rest can run again after the faulty part is isolated'],
        ['<b>I</b>', 'Bars are insulated, so that an arc should not start there']]) +
      `<p>From ${GA}. In the test, cotton squares in front of the board must not catch fire. The test lasts up to 0.5 s, 0.3 s is recommended.</p>` +
      H('What the test does not say') + L([
        'It is done with <b>all doors and covers closed and locked</b>. With an open door it is worth nothing.',
        'Poisonous gas and noise are not tested.',
        'It is valid only for the tested current and time. If your protection is slower than the test, the board can open.',
        'A “form 4” board with many partitions is <b>not</b> automatically arc-proof.']) +
      H('Keep it as good as new') + L([
        'All door bolts in, also the ones that are hard to reach.',
        'Flap on top free. Nothing stored on the board.',
        'Holes closed with the right plugs. No tape, no cardboard.',
        'Arc chutes back in every breaker. On Pride of Le Havre they had been taken out (' + X('pl', 'MAIB') + ').',
        'Blank plates and bus covers where a breaker is missing. IMCA reports a 690 V board where breakers <b>and</b> their bases had been taken as spares and bare bars were left (' + X('i4', 'IMCA') + ').',
        'New breaker, new cable entry, new hole: ask if the board keeps its class.']) + NOTE
    ],
    ['work', '✅', 'Before & after work', () =>
      H('Before') + OL([
        '<b>Can it be dead?</b> Almost always yes: wait for port, change over, plan a short blackout.',
        'Permit, risk assessment, talk with everybody. Also with the engineer on watch.',
        'Read the label. Set the barrier at the boundary.',
        'Isolate, lock, earth where needed, prove dead: ' + A('safety.html', 'Electrical Safety &amp; Isolation') + '. <b>Testing for dead is live work.</b> Wear the clothing until zero is proved.',
        'A switch in “off” or “manual” is <b>not</b> isolation. Rack the breaker out and lock it. The PMS can close it.',
        'Cover live parts that remain. Look for the back of the panel and the supply side of the breaker.',
        'Meter: right category, fused leads, probes with short tips, tested before and after. See ' + A('metertricks.html', 'Multimeter &amp; Clamp-Meter Tricks') + '.',
        'Insulated tools. Empty your pockets.',
        'Standby person knows which breaker to open.']) +
      H('While testing live') + L(['Stand to the side of the opening, not in front.', 'One hand if possible, the other behind your back.', 'Clip the first probe on before the second touches.', 'Never lean into the panel. Face and chest stay at the working distance.', 'Interrupted? Start again with the check. Things change during lunch.']) +
      H('Racking a breaker') + OL(['Breaker open? Look at the flag, not only at the lamp.', 'Best: busbar dead. On Statfjord B it was live.', 'Look at the breaker first: contacts straight, no foreign body.', 'Door closed and bolted. Rack through the hole in the door.', 'Stand beside, turn slowly. Too heavy or strange noise: stop, go back, isolate.', 'Stop in the test position and test it there before you go to “connected”.']) +
      H('Before you switch on again') + OL(['Count tools, screws, washers. All there?', 'All covers, arc chutes, partitions, blank plates back.', 'Temporary earths off.', 'Insulation test. Compare with the old value.', 'Doors closed, all bolts in.', 'Maintenance mode or old settings back to normal, <b>after</b> the first switching.', 'Everybody out. Switch from far away.']) +
      `<p>The first switching after work is one of the tasks where the ${NF()} expect an arc. Treat it like that.</p>` + NOTE
    ],
    ['aid', '🚑', 'First aid', () =>
      `<p><b>Call the officer in charge of medical care and radio medical advice at once.</b> This is only the first minutes.</p>` +
      OL([
        '<b>Stop the supply first.</b> The arc can start again. Do not run into smoke without breathing apparatus.',
        '<b>Clothing on fire:</b> dry powder extinguisher at once, or lay the person down and smother the flames with a blanket, or use much water. Not a blanket of plastic fibre.',
        '<b>Still touching something live?</b> Switch off. Do not touch the person before that.',
        '<b>Breathing and heart.</b> No normal breathing: CPR and AED.',
        '<b>Cool the burn</b> with cool running water, sea or fresh, at least 10 minutes. Not the whole body: when the burn is large (more than about 15 %), the person gets too cold.',
        '<b>Clothes off gently.</b> Leave what sticks to the skin. Take off rings and watch before the hand swells.',
        '<b>Cover</b> with a clean, dry dressing without fluff. No cream, no oil.',
        '<b>Eyes:</b> do not rub. Cover both, keep the person lying down and calm. Eye doctor.',
        '<b>Tell the doctor:</b> voltage, how near, how long, inside a room or not, smoke breathed in.']) +
      `<p>Points 2, 4, 5, 6 and 7 follow the ${X('sc', 'Ship Captain’s Medical Guide')}, chapter 1. That edition is withdrawn, so use the medical guide you have on board. Newer advice often says <b>20 minutes</b> of cooling.</p>` +
      H('It looks small and is not') + L([
        'Arc burns are deep and heal slowly (' + X('h8', 'HSG85') + ').',
        'In one 440 V case the person first felt only shaken and was sent to the cabin. Blisters on the hands came later, and a doctor found burns on the face (' + X('i3', 'IMCA') + ').',
        'Pain in the eyes from ultraviolet light often begins hours later.',
        'Trouble with breathing, a hoarse voice or soot around the mouth: burnt airway. Very urgent.',
        '<b>Every arc flash goes to medical care and is reported, also without a visible burn.</b>']) +
      H('And the ship') + L(['Alarm, fire team, CO₂ or powder for a live board. No water.', 'Do not open the burning cubicle. On Statfjord B the door was opened to use CO₂, and the person stood in the smoke.', 'Blackout? See ' + A('emergency.html', 'Emergency First Actions') + '.', 'Leave everything as it is for the investigation. Take photos.']) + NOTE
    ],
    ['cases', '📰', 'Real accidents', () =>
      H('Pride of Le Havre, 1998, 660 V') + L([
        'An ETO tested a fan supply at a fuse switch in the open back of the main switchboard, with a private multimeter.',
        'The two black leads were not fused and lay tangled. Both ends of the <b>same</b> lead went on two phases. That is a dead short circuit.',
        'The arc chutes of the switch had been removed. The arc went on to the supply side and seemed to last 2 to 3 seconds.',
        'The clothing caught fire. The ETO died six days later. Two others were burnt.',
        'The meter was rated only 500 V AC. The fan itself was healthy.',
        '<b>Lesson:</b> only tested company instruments, fused leads, and a voltage indicator instead of a multimeter to look for voltage.']) + `<p>${X('pl', 'MAIB report')}</p>` +
      H('Statfjord B, 2020, 690 V') + L([
        'A 3200 A breaker was racked in on a live busbar at night, without permit.',
        'Probably a foreign metal part made the arc. The protection needed 2 to 3 s.',
        'Closed and bolted door, and an electrician who stepped back at the first noise. Both kept the person away from the worst of the heat.',
        'No arc detection fitted. The label was wrong by a factor of 40 or more (calculated: 100 ÷ 2.5).']) + `<p>${SFB}</p>` +
      H('440 V breaker base, MAIB Safety Digest 2/2023') + L([
        'The breaker could be pulled out without isolating the base. The electrician did not know this design and loosened a live connection.',
        'While the bolt was tightened again, the nut turned and the spanner touched the next conductor.',
        'Burns on face and chest. The chief engineer had said twice: do not work in the switchboard.',
        '<b>Lesson:</b> no instruction, no work. If you do not know the design, read the manual first.']) + `<p>${X('i2', 'IMCA summary')}</p>` +
      H('Vessel in dry dock, 690 V') + L([
        'A shipyard electrician tested the insulation of a busbar that was believed dead.',
        'During lunch somebody turned the bus-tie switch from “off” to “auto”. The PMS closed the breaker. It was not racked out and not locked.',
        '<b>Lesson:</b> a selector switch is not isolation. Prove dead again after every break.']) + `<p>${X('i1', 'IMCA')}</p>` +
      H('Queen Mary 2, 2010') + L([
        'Explosion in the aft harmonic filter room near Barcelona, then blackout. Nobody was hurt.',
        'Old capacitors failed inside. One burst, the vapour of its liquid burnt, and most likely that started an arc at the 11 kV bars.',
        'The report lists more ships with arc accidents: Regent Star 1990, Union Rotorua 1993, Celebration 1995, Columbia 2000, Statendam 2002.',
        'The only device that watches these capacitors had not worked for years.'
        ,'<b>Lesson:</b> a protection that is not tested is not there. Test it, and repair it at once.']) + `<p>${X('qm', 'MAIB report 28/2011')}. The whole story with a drawing: ${A('accidents.html', 'Real Accidents for the ETO')}.</p>` + NOTE
    ],
    ['check', '📋', 'Checklist', () =>
      TB(['Question', 'Good answer'], [
        ['Arc flash study on board?', 'Yes, with date and all operating modes'],
        ['Labels on every main panel?', 'Readable, and newer than the last change'],
        ['Settings on the breakers', 'Same as in the study'],
        ['Clothing', 'Enough sizes, rating above the label, clean'],
        ['Hoods, shields, ear plugs', 'Next to the switchboard, not in a locked store'],
        ['Fused leads, rated meters', 'On every meter that touches 440 V and more'],
        ['Light sensors', 'Tested, lens free'],
        ['Maintenance mode', 'Known, with lamp, everybody can use it'],
        ['Doors, bolts, flaps, blank plates', 'All there'],
        ['Thermal pictures', 'Every year, compared'],
        ['Rescue drill', 'Arc accident trained once a year'],
        ['Shore workers', 'Know the ship’s permit and lock rules']]) +
      H('Say no') + `<p>A stopped fan, pump or crane is never worth an arc. If somebody says “just quickly, live”, ask for the permit and for the name of the person who signs it.</p>` +
      `<p>Heat pictures: ${A('condition.html', 'Thermography &amp; Condition Monitoring')}. After an accident: ${A('faultrca.html', 'Fault Investigation &amp; Root Cause')}.</p>` + NOTE
    ],
    ['refs', '🔗', 'References', () => sourceList(SRC) + '<p>“Search only”: the page was not opened, or the site refused it. These points come from the text shown by the search engine.</p>' + NOTE]
  ];
  ETO.page({
    title: 'Arc Flash (Guide)', icon: '💥', accent: '#c2410c',
    subtitle: 'Arc flash on board: what happens, causes, fault current and clearing time, boundaries, reading the label, clothing, lowering the energy, arc-tested switchboards, work before and after, first aid and real accidents.',
    refs: ['IEEE 1584', 'NFPA 70E', 'IEC TS 61641', 'IEC 61482', 'IEC 62271-200', 'HSE HSG85'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
