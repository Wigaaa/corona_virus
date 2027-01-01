(function () {
  const { heading: H, stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const OL = a => `<ol class="steps">${a.map(x => `<li>${x}</li>`).join('')}</ol>`;
  const U = { ip: 'https://law.resource.org/pub/us/cfr/ibr/inc/iec/iec.60529.2013.pdf', sh: 'https://law.resource.org/pub/us/cfr/ibr/inc/iec/iec.60092-201.2019.pdf',
    se: 'https://www.transportstyrelsen.se/sv/sjofart/fartyg/utrustning-pa-fartyg/elinstallationer/krav-pa-inkapsling-for-olika-utrymmen/', rs: 'https://rs-class.org/upload/iblock/315/315abdb5b439bda5e327e739ce6d981f.pdf', sc: 'https://schurter.com/en/knowledge/ip-protection' };
  const X = (k, t) => `<a href="${U[k]}" target="_blank" rel="noopener">${t}</a>`;
  const SRC = [
    ['IEC 60529, edition 2.2 (2013) – Degrees of protection provided by enclosures (IP Code): meaning of digits and letters, tests, double marking', U.ip],
    ['IEC 60092-201:2019 – Electrical installations in ships, system design: table 1, minimum degree of protection by location', U.sh],
    ['Russian Maritime Register of Shipping – Rules, part XI Electrical Equipment, 2017: an example of a class table of enclosures. Class rules change, use the edition of your ship', U.rs],
    ['Swedish Transport Agency – minimum IP by space on board (in Swedish)', U.se],
    ['Schurter – IP protection: where the letter K in IP69K comes from. Search only', U.sc]];
  const NOTE = '<p>General guidance for the ETO. <b>The IP ratings on your drawings, your class rules and the manual of the maker govern.</b></p>';
  const RD = '#dc2626', CU = '#b87333', WA = '#0284c7', G = '#16a34a', GR = 'var(--ink-2)', PALE = 'color-mix(in srgb,var(--mut) 13%,var(--card))', SEA = 'color-mix(in srgb,#0284c7 22%,var(--card))';
  const big = (x, y, s, a = 'start') => `<text x="${x}" y="${y}" text-anchor="${a}" style="font-size:19px;font-weight:800;fill:var(--ink)">${s}</text>`;

  // ---------- 1 first digit: what cannot get in ----------
  const F1 = () => { const D = ETO.D, cw = 250, ch = 186;
    // wall with an opening of height g, centre at y = 92; live bar behind it
    const cell = (n, g, probe, a, b) => { const ox = ((n - 1) % 3) * cw + 14, oy = Math.floor((n - 1) / 3) * ch + 14, w = ox + 130, c = oy + 88;
      return D.hs('d' + n, `<rect class="blk" x="${ox}" y="${oy}" width="${cw - 14}" height="${ch - 12}" rx="10"/>` + big(ox + 12, oy + 27, 'IP' + n + 'X') +
        `<path d="M${w + 92} ${oy + 36}H${w}V${c - g / 2}M${w} ${c + g / 2}V${oy + 134}H${w + 92}" fill="none" stroke="${GR}" stroke-width="6"/><rect x="${w + 66}" y="${oy + 52}" width="10" height="68" fill="${CU}"/>` + probe(w, c) +
        D.t(ox + (cw - 14) / 2, oy + 151, a, 'lb') + D.t(ox + (cw - 14) / 2, oy + 167, b, 'bs')); };
    const SK = '#d6a981', ST = '#64748b';
    const ball = r => (w, c) => `<circle cx="${w - r - 3 + 7}" cy="${c}" r="${r}" fill="${ST}"/>`;
    const dust = k => (w, c) => Array.from({ length: 22 }, (_, i) => `<circle cx="${w - 14 - (i * 37 % 62)}" cy="${c - 40 + (i * 23 % 82)}" r="2" fill="#a16207"/>`).join('') + (k ? [[20, 26], [34, 34], [48, 30], [26, 40], [44, 40]].map(p => `<circle cx="${w + p[0]}" cy="${c + p[1]}" r="2" fill="#a16207"/>`).join('') : '');
    const s = cell(1, 52, ball(29), 'ball 50 mm', 'back of the hand') +
      cell(2, 24, (w, c) => `<rect x="${w - 84}" y="${c - 9}" width="78" height="18" rx="9" fill="${SK}"/><path d="M${w - 18} ${c - 6}h9v12h-9" fill="#f3d9c4"/><path d="M${w - 84} ${c - 9}q-16 -8 -22 4v24q8 12 22 -2z" fill="${SK}"/>`, 'ball 12.5 mm', 'finger') +
      cell(3, 8, (w, c) => `<path d="M${w - 44} ${c - 5.500}h30l8 2v7l-8 2h-30z" fill="${ST}"/><rect x="${w - 100}" y="${c - 12}" width="58" height="24" rx="8" fill="${RD}"/>`, '2.5 mm', 'tool, screwdriver') +
      cell(4, 4, (w, c) => `<path d="M${w - 104} ${c + 12}q30 -22 62 -12h34" fill="none" stroke="${ST}" stroke-width="5"/>`, '1 mm', 'wire') +
      cell(5, 2, dust(1), 'dust-protected', 'a little dust, no harm') + cell(6, 0, dust(0), 'dust-tight', 'no dust at all');
    return ETO.fig({ id: 'ipsolid', title: 'First digit: what is kept out (not to scale)', w: 764, h: 386, minw: 620, svg: s, keys: {
      d1: ['1 – 50 mm', 'A ball of 50 mm does not pass. The back of a hand cannot touch live parts, but fingers can. Hardly used on board.'],
      d2: ['2 – 12.5 mm', 'A ball of 12.5 mm does not pass, and the jointed test finger (12 mm thick, 80 mm long) stays far enough from live parts. This is called finger-safe.'],
      d3: ['3 – 2.5 mm', 'A probe of 2.5 mm does not go in. Protects against screwdrivers and loose wire ends.'],
      d4: ['4 – 1 mm', 'A probe of 1 mm does not go in. Protects against a thin wire.'],
      d5: ['5 – dust-protected', 'Some dust may come in, but not enough to disturb the equipment or the safety.'],
      d6: ['6 – dust-tight', 'No dust comes in. 6 is the highest first digit.'] } }); };

  // ---------- 2 second digit: water ----------
  const F2 = () => { const D = ETO.D, cw = 250, ch = 158;
    const ar = (d, w = 2.4, c = WA) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" marker-end="url(#ipw${c === WA ? '' : 'r'})"/>`;
    const cell = (n, art, a, b) => { const ox = ((n - 1) % 3) * cw + 14, oy = Math.floor((n - 1) / 3) * ch + 14;
      return D.hs('w' + n, `<rect class="blk" x="${ox}" y="${oy}" width="${cw - 14}" height="${ch - 12}" rx="10"/>` + art(ox + 128, oy + 62) + big(ox + 12, oy + 27, 'IPX' + n) + D.t(ox + (cw - 14) / 2, oy + 122, a, 'lb') + D.t(ox + (cw - 14) / 2, oy + 138, b, 'bs')); };
    const bx = (x, y, r = 0) => `<g transform="rotate(${r} ${x} ${y})"><rect x="${x - 30}" y="${y - 20}" width="60" height="40" rx="4" fill="${PALE}" stroke="${GR}" stroke-width="3"/><path d="M${x + 4} ${y - 11}l-9 12h9l-5 11" fill="none" stroke="${GR}" stroke-width="2"/></g>`;
    const drops = (x, y) => [-24, -8, 8, 24].map(d => ar(`M${x + d} ${y - 46}v18`)).join('');
    const hose = (x, y, w) => `<path d="M${x - 112} ${y + 22}q14 4 26 -10" stroke="#334155" stroke-width="${w + 5}" fill="none"/>` + ar(`M${x - 84} ${y + 8}L${x - 36} ${y}`, w);
    const tank = (x, y, top) => `<rect x="${x - 56}" y="${y - top}" width="112" height="${top + 32}" fill="${SEA}"/><path d="M${x - 56} ${y - top}h112" stroke="${WA}" stroke-width="2.4"/>`;
    const s = `<defs><marker id="ipw" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L10 5L0 10z" fill="${WA}"/></marker><marker id="ipwr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L10 5L0 10z" fill="${RD}"/></marker></defs>` +
      cell(1, (x, y) => drops(x, y) + bx(x, y), 'falling drops', '10 minutes') +
      cell(2, (x, y) => drops(x, y) + bx(x, y, 15), 'drops, tilted by 15°', '2.5 minutes in each of 4 positions') +
      cell(3, (x, y) => bx(x, y) + ar(`M${x} ${y - 50}v22`) + ar(`M${x - 30} ${y - 46}l10 20`) + ar(`M${x + 30} ${y - 46}l-10 20`) + ar(`M${x - 62} ${y - 32}l24 14`) + ar(`M${x + 62} ${y - 32}l-24 14`), 'spray up to 60° from above', '10 minutes') +
      cell(4, (x, y) => bx(x, y) + [[0, -50, 0, -26], [-60, -32, -36, -19], [60, -32, 36, -19], [-64, 0, -36, 0], [64, 0, 36, 0], [-60, 32, -36, 19], [60, 32, 36, 19], [0, 46, 0, 26]].map(p => ar(`M${x + p[0]} ${y + p[1]}L${x + p[2]} ${y + p[3]}`)).join(''), 'splashes from all sides', '10 minutes') +
      cell(5, (x, y) => bx(x, y) + hose(x, y, 3), 'water jet, 12.5 litres a minute', 'nozzle 6.3 mm, 2.5 to 3 m away') +
      cell(6, (x, y) => bx(x, y) + hose(x, y, 7), 'strong jet, 100 litres a minute', 'nozzle 12.5 mm, 2.5 to 3 m away') +
      cell(7, (x, y) => tank(x, y, 36) + bx(x, y), 'under water, 30 minutes', 'bottom 1 m deep *') +
      cell(8, (x, y) => tank(x, y, 50) + bx(x, y + 4), 'under water for a long time', 'depth and time: ask the maker') +
      cell(9, (x, y) => bx(x, y) + `<path d="M${x - 92} ${y + 26}l26 -16" stroke="#334155" stroke-width="9"/>` + [-12, -2, 8].map(k => ar(`M${x - 62} ${y + 8}L${x - 36} ${y + k}`, 2.4, RD)).join(''), 'hot, high-pressure jet, 80 °C', 'nozzle 150 to 200 mm away');
    return ETO.fig({ id: 'ipwater', title: 'Second digit: what water does in the test', w: 764, h: 488, minw: 620, svg: s, keys: {
      w1: ['1 – falling drops', 'Water drips straight down on the box. Example: condensation from a pipe above, in calm weather.'],
      w2: ['2 – falling drops, tilted', 'The box is tilted by 15° to each side. A ship rolls, so 2 is the lowest useful water digit in an engine room.'],
      w3: ['3 – spray', 'Water sprayed from above, up to 60° from the vertical.'],
      w4: ['4 – splashes', 'Water splashed from every direction, also from below. Usual in wet machinery spaces.'],
      w5: ['5 – water jet', 'A hose with a 6.3 mm nozzle, from every direction, at least 3 minutes.'],
      w6: ['6 – strong water jet', 'A hose with a 12.5 mm nozzle and 100 litres a minute, at least 3 minutes. This is the digit for open deck.'],
      w7: ['7 – short time under water', '30 minutes. * Boxes lower than 850 mm: bottom 1 m below the surface. Higher boxes: top 0.15 m below the surface. It does not promise anything about a water jet.'],
      w8: ['8 – long time under water', 'Harder than 7, but the standard gives no numbers. Maker and buyer agree on depth and time. Read both in the data sheet.'],
      w9: ['9 – hot high-pressure jet', 'Cleaning with a high-pressure washer: 80 °C, 14 to 16 litres a minute, very near. Good for food and cleaning areas. It does not include jets of digit 5 or 6, nor immersion.'] } }); };

  // ---------- 3 where on the ship ----------
  const F3 = () => { const D = ETO.D, rm = (k, x, y, w, h, a, b, c) => D.hs(k, `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" stroke="${GR}" stroke-width="1.6"/>` + D.t(x + w / 2, y + h / 2 - 2, a, 'lb') + `<text x="${x + w / 2}" y="${y + h / 2 + 15}" text-anchor="middle" style="font-size:15px;font-weight:800;fill:var(--ink)">${b}</text>`);
    const c0 = 'color-mix(in srgb,#64748b 14%,var(--card))', c1 = 'color-mix(in srgb,#16a34a 18%,var(--card))', c2 = 'color-mix(in srgb,#f59e0b 24%,var(--card))', c3 = 'color-mix(in srgb,#ea580c 28%,var(--card))', c4 = 'color-mix(in srgb,#0284c7 26%,var(--card))';
    const s = `<rect x="0" y="330" width="900" height="120" fill="${SEA}"/><path d="M40 222H860L796 428H104Q60 420 40 330Z" fill="var(--card)" stroke="${GR}" stroke-width="4"/>` +
      `<path d="M0 330H42M836 330H900" stroke="${WA}" stroke-width="2.4"/>` +
      rm('br', 120, 30, 250, 44, 'Navigation bridge', 'IP22', c1) + rm('ca', 120, 78, 122, 66, 'Dry cabins', 'IP20', c0) + rm('ba', 246, 78, 124, 66, 'Bathrooms', 'IP34', c2) + rm('ga', 120, 148, 250, 70, 'Galley, laundry', 'IP44', c2) +
      rm('sg', 50, 228, 104, 84, 'Steering gear', 'IP22', c1) + rm('eu', 160, 228, 244, 90, 'Engine room above floor', 'IP22', c1) + rm('se', 298, 322, 106, 48, 'Separator room', 'IP44', c2) + rm('eb', 160, 322, 134, 48, 'Below floor', 'IP34 / IP44', c2) +
      rm('pt', 160, 376, 636, 44, 'Shaft and pipe tunnels in the double bottom', 'IP55', c3) + rm('ho', 410, 228, 386, 142, 'Cargo hold', 'see the text', c0) +
      D.hs('od', `<rect x="384" y="150" width="440" height="66" fill="${c4}" stroke="${WA}" stroke-width="1.6" stroke-dasharray="7 5"/><path d="M800 216V160M800 160h-16" stroke="${GR}" stroke-width="3"/><rect x="768" y="156" width="18" height="10" rx="2" fill="#f59e0b"/><rect x="410" y="196" width="34" height="18" rx="3" fill="${GR}"/><circle cx="458" cy="204" r="10" fill="${GR}"/>` + D.t(600, 180, 'Open deck', 'lb') + `<text x="600" y="198" text-anchor="middle" style="font-size:15px;font-weight:800;fill:var(--ink)">IP56</text>`);
    return ETO.fig({ id: 'ipship', title: 'Minimum IP by location (IEC 60092-201, table 1)', w: 900, h: 450, minw: 700, svg: s, keys: {
      br: ['Navigation bridge and control rooms', 'IP22, because of dripping water. Dry control rooms: IP20.'], ca: ['Dry cabins and dry control rooms', 'IP20: only the danger of touching live parts.'],
      ba: ['Bathrooms and showers', 'Lights IP34, heaters IP44, switches and small boxes IP55. No switchboards and no motors there.'], ga: ['Galley and laundry', 'IP44, but lights IP34. Cooking appliances also IP44.'],
      sg: ['Steering gear room', 'IP22. Switches and branch boxes IP44. The same for emergency machinery rooms.'], eu: ['Engine and boiler room above the floor', 'IP22. Switches and branch boxes IP44.'],
      eb: ['Engine room below the floor', 'Motors and heaters IP44, lights IP34, switches and boxes IP55. No switchboards, no transformers and no socket outlets there.'], se: ['Closed fuel or lubricating oil separator room', 'Switchboards, motors and heaters IP44, lights IP34, switches and boxes IP55. No socket outlets.'],
      pt: ['Shaft and pipe tunnels in the double bottom', 'IP55. Switches and boxes IP56.'], od: ['Open deck', 'IP56. Lights may be IP55. Switchboards, motors, heaters and boxes IP56.'],
      ho: ['Cargo holds', 'General cargo: no normal digit in the table, because of dust, hard knocks and fumes. Hazardous dust: IP66 or certified safe equipment. Other dangerous cargo: certified safe (Ex) equipment.'] } }); };

  // ---------- 4 a good box and a spoilt box ----------
  const F4 = () => { const D = ETO.D;
    const box = (x, bad) => { const y = 120, w = 240, h = 170, wire = (d, c = '#334155') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="11" stroke-linecap="round"/>`;
      const gl = (gx, loose) => `<rect x="${gx - 13}" y="${y + h}" width="26" height="12" fill="#94a3b8" stroke="${GR}"/><rect x="${gx - 16}" y="${y + h + (loose ? 24 : 12)}" width="32" height="14" rx="3" fill="#64748b" stroke="${GR}"/>`;
      return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${PALE}" stroke="${GR}" stroke-width="5"/>` +
        D.hs(bad ? 'b1' : 'g1', `<rect x="${x + 9}" y="${y + 9}" width="${w - 18}" height="${h - 18}" rx="5" fill="none" stroke="#0f766e" stroke-width="5" ${bad ? 'stroke-dasharray="86 16 44 22"' : ''}/>` + [[16, 16], [w - 16, 16], [16, h - 16], [w - 16, h - 16]].map((p, i) => bad && i === 1 ? '' : `<circle cx="${x + p[0]}" cy="${y + p[1]}" r="7" fill="#cbd5e1" stroke="${GR}"/>`).join('')) +
        `<rect x="${x + 50}" y="${y + 68}" width="140" height="26" rx="3" fill="#e5e7eb" stroke="${GR}"/>` + [0, 1, 2, 3].map(i => `<circle cx="${x + 68 + i * 34}" cy="${y + 81}" r="6" fill="${bad ? '#a16207' : CU}"/>`).join('') +
        (bad ? wire(`M${x + 70} 372V${y + h + 20}`) : '') + gl(x + 70, bad) + `<path d="M${x + 70} ${y + h}V${y + 92}" stroke="${GR}" stroke-width="4"/>` +
        (bad ? D.hs('b2', `<rect class="hit" x="${x + 48}" y="${y + h}" width="44" height="46"/>`) + D.hs('b3', `<path d="M${x + 156} ${y + h}h28" stroke="var(--card)" stroke-width="8"/><path d="M${x + 156} ${y + h - 6}v12M${x + 184} ${y + h - 6}v12" stroke="${RD}" stroke-width="2.4"/><rect class="hit" x="${x + 150}" y="${y + h - 14}" width="40" height="32"/>`) +
          D.hs('b4', wire(`M${x + 120} 40V${y - 14}`) + `<rect x="${x + 107}" y="${y - 14}" width="26" height="14" fill="#64748b" stroke="${GR}"/><path d="M${x + 120} ${y}V${y + 68}" stroke="${GR}" stroke-width="4"/>` + [[106, 56], [134, 74], [106, 92]].map(p => `<path d="M${x + p[0]} ${p[1]}q-6 9 0 12q6 -3 0 -12z" fill="${WA}"/>`).join('')) +
          D.hs('b5', `<path d="M${x + 16} ${y + h - 22}H${x + 154}V${y + h - 5}H${x + 16}z" fill="${WA}" opacity=".55"/><rect class="hit" x="${x + 16}" y="${y + h - 30}" width="138" height="26"/>`)
          : D.hs('g2', `<rect class="hit" x="${x + 48}" y="${y + h}" width="44" height="46"/>`) + D.hs('g3', `<rect x="${x + 157}" y="${y + h}" width="26" height="12" fill="#94a3b8" stroke="${GR}"/><rect x="${x + 153}" y="${y + h + 12}" width="34" height="9" rx="2" fill="#64748b" stroke="${GR}"/>`) +
          D.hs('g4', `<path d="M${x + w + 62} 40V330q0 34 -34 34H${x + 104}q-34 0 -34 -34V${y + h + 20}" fill="none" stroke="#334155" stroke-width="11"/>`)); };
    const nr = (x, y, n, c) => `<circle cx="${x}" cy="${y}" r="12" fill="${c}"/><text x="${x}" y="${y + 5}" text-anchor="middle" style="font-size:14px;font-weight:800;fill:#fff">${n}</text>`;
    const s = box(60, 0) + box(500, 1) + D.t(180, 28, 'Still IP56', 'bl') + D.t(620, 28, 'Was IP56', 'bl') +
      nr(276, 106, 1, G) + nr(104, 318, 2, G) + nr(232, 334, 3, G) + nr(386, 210, 4, G) + nr(716, 106, 1, RD) + nr(526, 318, 2, RD) + nr(670, 326, 3, RD) + nr(654, 54, 4, RD) + nr(484, 274, 5, RD);
    return ETO.fig({ id: 'ipbox', title: 'The same junction box: good and spoilt', w: 790, h: 392, minw: 620, svg: s, keys: {
      g1: ['1 Lid', 'Gasket clean and in one piece, all screws in place and evenly tight.'], g2: ['2 Gland', 'Size fits the cable, tightened, seals on the round outer sheath.'], g3: ['3 Spare hole', 'Closed with a plug that has the same IP rating as the box.'], g4: ['4 Cable', 'Comes from below with a drip loop. Water runs down and drops off before the gland.'],
      b1: ['1 Lid', 'Gasket torn or painted over, one screw missing. The digit on the label is now only a wish.'], b2: ['2 Gland', 'Loose, or too big for the cable.'], b3: ['3 Open hole', 'An old cable was taken out and no plug put in. The box is not even finger-safe.'], b4: ['4 Cable from above', 'Water runs along the cable straight into the gland.'], b5: ['5 Water inside', 'Stands at the bottom, rust and low insulation follow. Find the way in before you dry it.'] } }); };

  const F = { a: F1, b: F2, c: F3, d: F4 };
  const S = [
    ['code', '🔢', 'What the code says', () => '<p>IP stands on motors, lamps, sockets, panels and sensors. It tells you what the <b>enclosure</b> (the housing) keeps out. The first digit is for solid things and for fingers, the second digit is for water.</p>' +
      TB(['Part of the code', 'Values', 'Tells you'], [['IP', 'always', 'The rating follows IEC 60529'], ['First digit', '0 to 6', 'Fingers, tools, wires and dust'], ['Second digit', '0 to 9', 'Water'], ['X', 'in place of a digit', 'Not stated or not tested. X does not mean zero'], ['Extra letter A, B, C, D', 'may be missing', 'Touch protection is better than the first digit says'], ['Last letter H, M, S, W', 'may be missing', 'High voltage, water test with the machine running (M) or standing still (S), weather']]) +
      H('Read some examples') + TB(['Marking', 'In words'], [['IP20', 'Finger-safe, no protection against water'], ['IP22', 'Finger-safe, drops also when tilted by 15°'], ['IP44', 'No wire of 1 mm, splashes from all sides'], ['IP55', 'Almost no dust, water jet'], ['IP56', 'Almost no dust, strong water jet'], ['IP66', 'Dust-tight, strong water jet'], ['IP67', 'Dust-tight, 30 minutes under water. Nothing about jets'], ['IP66/IP67', 'Dust-tight, passes both the strong jet and the 30 minutes'], ['IPXXB', 'Only finger safety is stated']]) + `<p>All from ${X('ip', 'IEC 60529')}. Motors and generators use the same digits, with their own tests in IEC 60034-5: ${A('motorguide.html', 'Electric Motors')}.</p>` + NOTE],
    ['solid', '☝️', 'First digit: fingers & dust', () => F.a() + '<p>A box with first digit 4 also passes 3, 2 and 1. For solid things a higher digit always includes the lower ones.</p>' +
      H('Finger-safe does not mean safe') + L(['IP2X or IPXXB means: a finger does not reach the live part. A screwdriver, a thin test probe or a loose wire does.', 'The rating counts for the closed box. With the door open you have only the covers inside, and they can have a lower rating or be missing.', `Before you work inside: isolate, lock and prove dead. See ${A('safety.html', 'Electrical Safety &amp; Isolation')}.`]) + NOTE],
    ['water', '💧', 'Second digit: water', () => F.b() + H('The trap: 7 and 8 are not “better than 6”') + '<p>Up to digit 6, a higher digit includes all lower ones. This stops at 7. A box marked only IP67 was dipped into water. Nobody tested it with a jet, and the standard calls it <b>unsuitable</b> for water jets. The pressure of a jet comes from one side, lifts the lip of a seal and pushes water past it.</p>' +
      TB(['You need', 'Right marking', 'Not enough'], [['Open deck, green water, deck wash', 'IP56 or IP66', 'IP67 alone'], ['Bilge sensor that can be flooded', 'IP67 or IP68 with the right depth', 'IP66'], ['Both jet and flooding', 'Two codes: IP66/IP67 or IP66/IP68', 'One code alone'], ['Galley cleaning with a hot high-pressure washer', 'IP69, if needed with a second code', 'IP66']]) +
      `<p>The K in IP69K is not part of IEC 60529. It comes from the German DIN 40050-9 (${X('sc', 'Schurter')}, search only).</p>` + H('What the test does not cover') + L(['It is done with <b>fresh water</b>. Salt is not part of it.', 'The code says nothing about rust, sunlight, ice, vibration, oil or ageing of the gasket.', 'A little water may get in, if it does no harm and does not reach live parts.', 'Cleaning agents and high-pressure washers are outside digits 1 to 8.']) + NOTE],
    ['ship', '🚢', 'Which IP where on board', () => F.c() + TB(['Location', 'Basic rule', 'Lights', 'Switches, branch boxes', 'Not recommended there'], [
        ['Dry cabins, dry control rooms', 'IP20', 'IP20', 'IP20', 'Generators'], ['Navigation bridge, control rooms', 'IP22', 'IP22', 'IP22', 'Generators'], ['Engine room above floor, steering gear room', 'IP22', 'IP22', 'IP44', 'Cooking appliances in the steering gear room'], ['Bathrooms and showers', 'IP34', 'IP34', 'IP55', 'Switchboards, motors, transformers'], ['Engine room below floor', 'IP34, motors IP44', 'IP34', 'IP55', 'Switchboards, transformers, socket outlets'], ['Closed oil separator rooms', 'IP44', 'IP34', 'IP55', 'Transformers, socket outlets'], ['Ballast pump rooms', 'IP44', 'IP34', 'IP55', 'Generators'], ['Refrigerated rooms', 'IP44', 'IP34', 'IP55', 'Switchboards, transformers'], ['Galley, laundry', 'IP44', 'IP34', 'IP44', 'Generators'], ['Shaft and pipe tunnels in the double bottom', 'IP55', 'IP55', 'IP56', 'Generators'], ['Open deck', 'IP56', 'IP55', 'IP56', 'Generators, transformers']]) +
      `<p>From table 1 of ${X('sh', 'IEC 60092-201:2019')}, shortened. Battery rooms, paint stores and welding gas stores need certified safe equipment: in the table only lights and accessories are allowed there. Class rules have their own tables, for example ${X('rs', 'RS')}, and can ask for more: RS 2017 wants IP55 for all equipment in cargo holds, and for switches and boxes in galleys. National rules too, for example ${X('se', 'Sweden')}.</p>` +
      H('If the equipment has a lower rating') + '<p>The standard allows other means, if the result is the same: a cabinet around it, a spray cover, or another place. Write this on the drawing, so that nobody removes the cover later.</p>' + NOTE],
    ['lose', '🧰', 'How a box loses its IP', () => F.d() + H('The usual reasons') + TB(['What was done', 'What happens', 'Do it right'], [['New hole drilled, no plug in the old one', 'First digit falls to 1 or 0', 'Plug with the same rating, tightened'], ['Gland too big, tape around the cable', 'Water runs in along the cable', 'Gland for this cable diameter'], ['Flat or single wires through a round gland', 'Seal touches only at two places', 'Seal insert for this shape'], ['Gasket painted, hard, with sealant on it', 'Lid does not close', 'Clean groove, new gasket of the maker'], ['Screws left out because “two are enough”', 'Lid bends between the screws', 'All screws, tightened crosswise'], ['Drain plug at the lowest point painted over', 'Condensed water stays inside', 'Keep it as the maker says, and refit the motor the right way round'], ['Motor or lamp mounted in another position', 'Rating is not valid for this position', 'Look in the manual which positions are allowed']]) +
      `<p>This table is common practice, not a rule text. Glands step by step: ${A('cableguide.html', 'Marine Cables &amp; Cable Installation')}.</p>` + H('Water inside again and again?') + L(['Look for the way in from above: cable, conduit, a lamp on a hot and cold surface.', 'No way in? Then it is condensation: warm inside, cold at night. Anti-condensation heater, correct drain or breather.', 'Measure insulation before you close it: ' + A('irtesting.html', 'Insulation Resistance Testing') + '.']) + NOTE],
    ['ex', '💥', 'IP is not Ex', () => '<p>A high IP number does <b>not</b> keep gas out. Gas passes where dust and water do not. Equipment without an Ex marking has no place in a hazardous area, also if it is IP68.</p>' +
      TB(['', 'IP code', 'Ex marking'], [['Question', 'What gets into the box?', 'Can the box light gas or dust outside?'], ['Standard', 'IEC 60529', 'IEC 60079 series'], ['Shown as', 'IP66', 'for example Ex db IIC T4 Gb'], ['After a wrong gland', 'Water or dust gets in', 'The Ex protection is lost, danger of explosion']]) +
      `<p>Many Ex devices carry both. In a hazardous area both must be right: ${A('hazardous.html', 'Hazardous Areas &amp; Ex Equipment')}.</p>` + NOTE],
    ['eto', '✅', 'Choosing & checking', () => H('When you order a spare') + OL(['Read the IP on the old nameplate and on the drawing. The old part may already be a wrong one.', 'Look up the place in your class rules or in the table of this guide.', 'Same or higher in <b>both</b> digits. Check the trap with 7 and 8.', 'The rating must count for your mounting position and with the glands you use.', 'Plug and socket: many are only tight when plugged in and locked, or with the cap closed.']) +
      H('On your round') + L(['Lids closed, all screws there.', 'No open gland holes.', 'Caps on sockets and on spare plugs on deck.', 'Water traces under glands, green copper, white powder on aluminium.', 'Nothing hosed down that is only IP22: tell the deck and engine crew which panels must stay dry.']) +
      H('After your own work') + L(['Gasket lies in the groove, no wire trapped.', 'Glands tight, spare holes plugged.', 'Covers inside the panel are back in place.', 'The label can still be read.']) + NOTE],
    ['refs', '🔗', 'References', () => sourceList(SRC) + '<p>“Search only” means: we saw the statement in a search result and did not open the page itself. The pictures are simplified.</p>' + NOTE]
  ];
  ETO.page({
    title: 'IP Protection Codes (Guide)', icon: '💧', accent: '#0369a1',
    subtitle: 'What IP20, IP44, IP56 and IP67 really mean, which one is needed where on board, and how a good box loses its rating.',
    refs: ['IEC 60529', 'IEC 60092-201'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
