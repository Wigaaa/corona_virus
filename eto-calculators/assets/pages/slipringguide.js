(function () {
  const { heading: H, stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const OL = a => `<ol class="steps">${a.map(x => `<li>${x}</li>`).join('')}</ol>`;
  const WG = 'https://static.weg.net/medias/downloadcenter/', MO = 'https://www.moog.com/', ME = 'https://de.mersen.com/sites/default/files/files_imported/';
  const U = {
    w1: WG + 'h73/h0f/WEG-low-and-high-voltage-three-phase-induction-motors-slip-ring-rotor-11171307-manual-english-dc.pdf',
    w2: WG + 'h7a/hc0/WEG-Low-and-high-voltage-three-phase-induction-motors-slip-ring-rotor-fixed-brush-holder-m-line-14583796-manual-english.pdf',
    mf: MO + 'products/slip-rings/slip-ring-faqs.html', mp: MO + 'content/dam/moog/literature/products/slip-rings/FAQ_SlipRings.pdf',
    fp: MO + 'content/dam/moog/literature/products/slip-rings/Installation-FlowPack-F7370-en.pdf', fo: MO + 'content/dam/moog/literature/MCG/Moog-Focal-ElectricOpticalSlipRingHandbook-Manual-en.pdf',
    ae: 'https://mm.digikey.com/Volume0/opasdata/d220001/medias/docus/696/200,300,400_SlipRingManual.pdf',
    ub: 'https://webarchive.library.unt.edu/web/20121017092118/http:/www.usbr.gov/power/data/fist/fist_vol_3/vol3-14.pdf',
    m1: ME + '30-ptt-aspects-of-commutator-slip-ring-films-mersen.pdf', m2: ME + '30-ptt-motor-maintenance-mersen.pdf', m3: ME + 'ptt-tds-11-pressure-on-carbon-brushes-mersen-en-2008.pdf', m4: ME + 'ae-tds-22-gb.pdf', m5: ME + 'ae-tds-23-gb.pdf',
    mc: 'https://www.tempco.com/Tempco/Resources/Individual-Catalog-Pages/12-17.pdf',
    ot: 'https://safety.oktedi.com/wp-content/uploads/2023/03/221203_HAZCOM-CR01-Motor-Slip-Rings-Arc-Flash.pdf'
  };
  U.ns = 'https://www.vic.gov.au/sites/default/files/2023-10/329-mo-2017-003-final.pdf';
  const X = (k, t) => `<a href="${U[k]}" target="_blank" rel="noopener">${t}</a>`;
  const W1 = p => `${X('w1', 'WEG manual A')}, p. ${p}`, W2 = p => `${X('w2', 'WEG manual B')}, p. ${p}`, SO = '(<b>search only</b>)';
  const T1 = p => `manual A, p. ${p}`, T2 = p => `manual B, p. ${p}`; // tables: plain text
  const SRC = [
    ['WEG – slip ring motor with brush lifting, manual 11171307 (“manual A”): insulation tests (p. 20–21), cleaning (p. 42), slip rings and brushes (p. 44)', U.w1],
    ['WEG – slip ring motor with fixed brushes, manual 14583796 (“manual B”): film and brush life (p. 38), cleaning (p. 39), slip rings (p. 40), brushes and springs (p. 41), spare parts (p. 52), plan (p. 53), faults (p. 54–56)', U.w2],
    ['Moog – Slip Ring FAQs, web page: drum and pancake, mercury, brush dust', U.mf],
    ['Moog – Slip Ring Frequently Asked Questions, MS3307 rev. 2: brush shapes, contact noise, factory tests, fibre optics', U.mp],
    ['Moog – Flow Pack F 7370 C installation and maintenance guideline (2026): maintenance steps and intervals, insulation and contact resistance', U.fp],
    ['Aero-Motive – 200, 300 and 400 series slip ring service manual SM952001C (cable reels): wiring, fuses, brush position, grease', U.ae],
    ['US Bureau of Reclamation – FIST 3-14, Commutator and Collector Ring Performance (1991): film, positive and negative ring, dry air', U.ub],
    ['Moog Focal – Electrical Optical Slip Ring Handbook, 700-0096-00: oil-filled and flameproof units. Search only', U.fo],
    ['Mersen – Aspects of commutator and slip ring films. Search only', U.m1],
    ['Mersen – Motor maintenance guide: run-out, groove edges, humidity. Search only', U.m2],
    ['Mersen – TDS-11, pressure on carbon brushes. Search only', U.m3],
    ['Mersen – AE-TDS 22 (brush images on rings) and AE-TDS 23 (silicone, condensation). Search only', U.m4],
    ['Tempco – catalogue page on mercury rotating connectors: position, vibration, disposal. Search only', U.mc],
    ['ATSB – MO-2017-003, Loss of propulsion, Norwegian Star (2018). Search only', U.ns],
    ['Ok Tedi Mining – hazard notice, crusher motor slip rings arc flash (December 2022). Search only', U.ot]];
  const NOTE = '<p>General guidance for the ETO. The page numbers belong to two WEG motor manuals. What has no source is common practice. <b>The manual of your own unit governs.</b></p>';
  const G = '#16a34a', RD = '#dc2626', CU = '#b87333', BR = '#8a5a3c', IN = '#d6c7a1', STL = 'color-mix(in srgb,var(--mut) 34%,var(--card))', PALE = 'color-mix(in srgb,var(--mut) 13%,var(--card))';

  // ---------- 1 the unit ----------
  const F1 = () => { const D = ETO.D;
    const PW = [[112, 'L1', 406], [142, 'L2', 413], [172, 'L3', 420]], SG = [[236, 434], [256, 441], [276, 448]];
    const brushL = y => `<rect x="334" y="${y - 6}" width="38" height="12" fill="#3b4252" stroke="#0b0f17" stroke-width="1"/><rect x="320" y="${y - 9}" width="26" height="18" rx="2" fill="none" stroke="var(--ink-2)" stroke-width="1.8"/>`;
    const brushR = y => `<rect x="488" y="${y - 4}" width="26" height="8" fill="#3b4252" stroke="#0b0f17" stroke-width="1"/><rect x="506" y="${y - 6}" width="18" height="12" rx="2" fill="none" stroke="var(--ink-2)" stroke-width="1.6"/>`;
    const ring = (y, h, c) => `<rect x="372" y="${y - h / 2}" width="116" height="${h}" fill="${c}" stroke="var(--ink-2)" stroke-width="1"/>`;
    const disc = y => `<rect x="362" y="${y - 3}" width="136" height="6" fill="${IN}" stroke="var(--ink-2)" stroke-width=".8"/>`;
    const w = (d, c, x = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="2.4" ${x}/>`, dash = 'stroke-dasharray="7 5"';
    const nd = (x, y, c) => `<circle cx="${x}" cy="${y}" r="3.4" fill="${c}"/>`;
    const s =
      // fixed pedestal and turning platform
      D.hs('pe', `<path d="M250 384H610V398H250Z" fill="${STL}" stroke="var(--ink-2)" stroke-width="1.6"/>`) + D.t(244, 396, 'pedestal, stands still', 'bs', 'end') +
      D.hs('pl', `<path d="M250 60H610V74H250Z" fill="${STL}" stroke="var(--ink-2)" stroke-width="1.6"/>`) + D.t(620, 71, 'crane platform, turns', 'bs', 'start') +
      // housing (fixed)
      D.hs('ho', `<path d="M396 86H304V384M464 86H556V384" fill="none" stroke="var(--ink-2)" stroke-width="5"/><rect class="hit" x="296" y="82" width="16" height="300"/><rect class="hit" x="548" y="82" width="16" height="300"/>`) +
      // core (turns with the platform)
      D.hs('co', `<rect x="400" y="74" width="60" height="244" fill="${PALE}" stroke="var(--ink-2)" stroke-width="1.6"/>`) +
      `<g fill="${STL}" stroke="var(--ink-2)" stroke-width="1.4"><rect x="384" y="81" width="16" height="10"/><rect x="460" y="81" width="16" height="10"/></g>` +
      D.hs('di', [97, 127, 157, 187, 217, 226, 246, 266, 286].map(disc).join('')) +
      D.hs('pr', PW.map(p => ring(p[0], 20, CU)).join('')) + D.hs('pg', ring(202, 20, '#a3a3a3')) + D.hs('sr', SG.map(p => ring(p[0], 10, '#d4a72c')).join('')) +
      // leads inside the core
      PW.map(p => w(`M${p[2]} ${p[0]}V44`, G) + nd(p[2], p[0], G)).join('') + w('M427 202V44', 'var(--ink-2)') + nd(427, 202, 'var(--ink-2)') +
      SG.map(p => w(`M${p[1]} ${p[0]}V44`, '#0284c7', dash) + nd(p[1], p[0], '#0284c7')).join('') + w('M455 322V44', '#c026d3', 'stroke-dasharray="3 4"') +
      // brushes
      D.hs('pb', PW.map(p => brushL(p[0])).join('') + brushL(202)) + D.hs('sb', SG.map(p => brushR(p[0])).join('')) +
      // cables on the fixed side
      PW.map(p => w(`M320 ${p[0]}H190`, G)).join('') + w('M320 202H190', 'var(--ink-2)') + SG.map(p => w(`M524 ${p[0]}H670`, '#0284c7', dash)).join('') +
      D.t(250, 106, 'L1', 'bs') + D.t(250, 136, 'L2', 'bs') + D.t(250, 166, 'L3', 'bs') + D.t(250, 196, 'PE', 'bs') +
      D.box(40, 96, 150, 124, 'Ship supply', 'fused, 3-phase + PE', 'ss') + D.box(670, 220, 150, 72, 'Ship signals', 'control, alarms, data', 'sg') +
      D.box(330, 4, 200, 40, 'Crane: power, control, light', '', 'cr') +
      // fibre joint
      D.hs('fj', `<rect x="412" y="322" width="52" height="30" rx="4" fill="${PALE}" stroke="#c026d3" stroke-width="2.4"/>`) + w('M438 352V412H670', '#c026d3', 'stroke-dasharray="3 4"') + D.box(670, 392, 150, 40, 'Fibre-optic cable', '', 'fc') +
      D.t(474, 342, 'fibre joint', 'bs', 'start') +
      // heater
      D.hs('he', `<path d="M318 366h8l4-9 8 18 8-18 8 18 4-9h8" fill="none" stroke="${RD}" stroke-width="2.6"/><rect class="hit" x="314" y="352" width="60" height="28"/>`) + D.t(342, 346, 'heater', 'bs') +
      D.t(170, 262, 'fixed housing with brushes', 'bs') + `<path d="M170 268L296 300" stroke="var(--mut)" stroke-width="1.4" fill="none"/>` + `<circle cx="296" cy="300" r="2.6" fill="var(--mut)"/>` +
      D.t(690, 150, 'core with rings turns', 'bs') + `<path d="M690 156L500 180" stroke="var(--mut)" stroke-width="1.4" fill="none"/><circle cx="498" cy="180" r="2.6" fill="var(--mut)"/>` +
      `<path class="ar" d="M636 48Q690 16 744 46" fill="none" marker-end="url(#ah)"/>` ;
    return ETO.fig({ id: 'sru', title: 'Slip ring unit of a crane, cut open (typical)', w: 860, h: 440, minw: 700, svg: s, keys: {
      pr: ['Power rings', 'One ring for each phase. The current goes from the ship cable to the brush, the ring, the lead in the core and up to the crane.'],
      pg: ['Earth ring', 'Carries the protective earth. The most important ring: if it is open, the whole crane can become live at one fault.'],
      sr: ['Signal rings', 'Small rings, often silver or gold alloy. They carry milliamps, so a thin dirty film is enough to disturb them.'],
      pb: ['Power brushes', 'Carbon or copper-graphite blocks. They wear and make conducting dust.'], sb: ['Signal brushes', 'Small silver-graphite blocks, spring wires or gold fibre bundles.'],
      di: ['Insulating discs', 'Keep the rings apart. Carbon dust and water make a bridge over them: this is the usual earth fault.'],
      co: ['Core', 'Turns with the crane. All leads run inside it. On some units the core stands still and the housing turns. The work is the same.'],
      ho: ['Housing', 'Holds the brushes and keeps water and hands out. Look at the seal, the glands and the drain.'],
      fj: ['Fibre-optic rotary joint', 'Light passes from one lens to another. No brush. It must sit exactly on the turning axis.'],
      he: ['Heater', 'Keeps the inside dry. It often has its own supply and stays live when the crane is off.'],
      ss: ['Ship supply', 'From the main or emergency switchboard. Isolate and lock it here.'], sg: ['Ship signals', 'Other supplies, for example 24 V or 230 V control. They stay live when only the main breaker is off.'],
      cr: ['Crane side', 'Can feed back: UPS, batteries, a second supply. Prove dead on this side too.'], pe: ['Pedestal', 'Fixed part of the crane.'], pl: ['Platform', 'Turns without limit. That is the reason for the slip ring.'], fc: ['Fibre-optic cable', 'Do not look into the open end. Keep caps on it.'] } }); };

  // ---------- 2 ring surface patterns ----------
  const F2 = () => { const D = ETO.D;
    const grad = `<defs><linearGradient id="srsh" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".5"/><stop offset=".3" stop-color="#fff" stop-opacity=".16"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".52"/></linearGradient><radialGradient id="srpt"><stop offset="0" stop-color="#1b120c" stop-opacity=".95"/><stop offset=".55" stop-color="#1b120c" stop-opacity=".6"/><stop offset="1" stop-color="#1b120c" stop-opacity="0"/></radialGradient></defs>`;
    const tile = (i, k, ok, name, sub, inner, base) => { const x = 20 + (i % 2) * 290, y = 14 + Math.floor(i / 2) * 172;
      return D.hs(k, `<rect x="${x}" y="${y}" width="270" height="158" rx="10" fill="var(--card)" stroke="${ok ? G : 'var(--line,#cbd5e1)'}" stroke-width="${ok ? 2.6 : 1.4}"/><svg x="${x + 20}" y="${y + 14}" width="230" height="84" viewBox="0 0 230 84"><rect width="230" height="84" rx="4" fill="${base || BR}"/>${inner}<rect width="230" height="84" rx="4" fill="url(#srsh)"/></svg>`) +
        D.t(x + 135, y + 122, name, ok === 1 ? 'lb' : 'lb') + D.t(x + 135, y + 142, sub, ok ? 'bs' : 'bs'); };
    const lines = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
    const s = grad +
      tile(0, 'p1', 1, 'Good film', 'even brown or grey, shiny', '') +
      tile(1, 'p2', 1, 'Fine lines', 'normal, a little dust', lines(15, i => `<path d="M0 ${5 + i * 5.3}H230" stroke="${i % 3 ? '#a8745a' : '#6b4229'}" stroke-width="${i % 4 ? 0.8 : 1.3}"/>`)) +
      tile(2, 'p3', 0, 'Grooves', 'bare metal, ring is cut', [[10, 9], [30, 12], [52, 7], [68, 9]].map(([y, h]) => `<rect y="${y}" width="230" height="${h}" fill="#d08a4e"/><path d="M0 ${y}H230" stroke="#2f1b0f" stroke-width="2.4"/><path d="M0 ${y + h}H230" stroke="#f3c393" stroke-width="1.4"/>`).join('')) +
      tile(3, 'p4', 0, 'Brush images', 'the brush left its shape', [[40, 10], [40, 48], [138, 10], [138, 48]].map(([x, y]) => `<rect x="${x}" y="${y}" width="44" height="26" fill="#1b120c" opacity=".82"/><rect x="${x}" y="${y}" width="44" height="26" fill="none" stroke="#c98d5e" stroke-width="1.4"/>`).join('')) +
      tile(4, 'p5', 0, 'One dark patch per turn', 'ring is not round', `<ellipse cx="122" cy="42" rx="74" ry="62" fill="url(#srpt)"/>`) +
      tile(5, 'p6', 0, 'Burnt and rough', 'sparks at the brush edge', lines(26, i => { const x = 14 + (i * 47) % 204, y = 9 + (i * 29) % 68, r = 2 + (i % 4) * 1.1; return `<circle cx="${x}" cy="${y}" r="${r + 1.8}" fill="#14100d"/><circle cx="${x + 0.8}" cy="${y - 0.6}" r="${r * 0.55}" fill="#e2a56a"/>`; }));
    return ETO.fig({ id: 'srp', title: 'What the ring surface tells you (drawn, not photos)', w: 600, h: 530, minw: 340, svg: s, keys: {
      p1: ['Good film', 'This thin layer is called film or patina. Leave it alone. Do not polish it away.'], p2: ['Fine lines', 'Very fine lines around the ring are normal. Clean out the dust and look again next month.'],
      p3: ['Grooves', 'Hard dust, a wrong brush or a ring that runs out of round. The bare bands are attacked metal. The ring must be machined.'],
      p4: ['Brush images', 'Dark marks with the shape of the brush. From a short heavy overload, or from standing still in damp air. They grow into flat spots.'],
      p5: ['One dark patch per turn', 'The brush lifts at the same place each turn. Measure the run-out and look for vibration.'], p6: ['Burnt and rough', 'The brush jumps, is stuck or is too short. This gets worse quickly. Stop, find the reason, then repair the surface.'] } }); };

  // ---------- 3 brush and holder ----------
  const F3 = () => { const D = ETO.D;
    const ringArc = (cx, top, r, id, x1, x2, bot) => `<clipPath id="${id}"><rect x="${x1}" y="${top - 6}" width="${x2 - x1}" height="${bot - top + 6}"/></clipPath><g clip-path="url(#${id})"><circle cx="${cx}" cy="${top + r}" r="${r}" fill="${CU}" stroke="#6b4229" stroke-width="3"/><circle cx="${cx}" cy="${top + r}" r="${r - 34}" fill="${IN}" stroke="var(--ink-2)" stroke-width="1.4"/></g>`;
    const cross = (x, y) => `<path d="M${x - 9} ${y - 9}l18 18M${x + 9} ${y - 9}l-18 18" stroke="${RD}" stroke-width="3.6" stroke-linecap="round"/>`;
    const small = (x, k, t1, t2, inner) => D.hs(k, `<rect x="${x}" y="40" width="132" height="262" rx="10" fill="var(--card)" stroke="var(--line,#cbd5e1)" stroke-width="1.4"/>` + inner) + cross(x + 114, 60) + D.t(x + 66, 326, t1, 'lb') + D.t(x + 66, 345, t2, 'bs');
    const wall = (x, y, w, h, gap) => `<rect x="${x - w / 2 - 9}" y="${y - gap - h}" width="7" height="${h}" fill="var(--ink-2)"/><rect x="${x + w / 2 + 2}" y="${y - gap - h}" width="7" height="${h}" fill="var(--ink-2)"/>`;
    const spr = (x, y1, y2) => { const n = 6, d = (y2 - y1) / n; let p = `M${x} ${y1}`; for (let i = 0; i < n; i++) p += `L${x + (i % 2 ? -9 : 9)} ${(y1 + d * (i + 0.5)).toFixed(1)}`; return `<path d="${p}L${x} ${y2}" fill="none" stroke="#0284c7" stroke-width="3"/>`; };
    const s =
      // big one, correct
      `<path d="M186 74H290" stroke="var(--ink-2)" stroke-width="8"/>` + D.hs('sp', spr(238, 78, 136) + `<rect class="hit" x="222" y="78" width="32" height="56"/>`) +
      D.hs('br', `<path d="M204 136H272V262Q238 256 204 262Z" fill="#3b4252" stroke="#0b0f17" stroke-width="1"/>`) +
      D.hs('hd', `<rect x="188" y="124" width="13" height="118" fill="var(--ink-2)"/><rect x="275" y="124" width="13" height="118" fill="var(--ink-2)"/>`) +
      D.hs('ld', `<path d="M258 142C262 104 300 96 330 108" fill="none" stroke="${CU}" stroke-width="6"/><path d="M258 142C262 104 300 96 330 108" fill="none" stroke="${G}" stroke-width="2"/>`) + D.box(330, 90, 96, 38, 'Terminal', '', 'te') +
      ringArc(238, 257, 290, 'srb', 60, 418, 302) + D.hs('rg', `<rect class="hit" x="70" y="268" width="330" height="34"/>`) +
      `<path d="M290 242H332M290 260H332" stroke="var(--mut)" stroke-width="1.4"/><path d="M322 228V242M322 274V261" stroke="var(--ink-2)" stroke-width="1.8"/>` + D.t(338, 246, '2 to 3 mm', 'lb', 'start') + D.t(338, 264, 'never above 4', 'bs', 'start') +
      D.t(180, 102, 'spring', 'bs', 'end') + `<path d="M184 98L228 104" stroke="var(--mut)" stroke-width="1.4"/>` +
      D.t(150, 180, 'holder', 'bs', 'end') + `<path d="M154 176H188" stroke="var(--mut)" stroke-width="1.4"/>` + `<text x="238" y="200" text-anchor="middle" style="fill:#fff;font-weight:700;font-size:15px">brush</text>` +
      D.t(238, 326, 'Correct', 'lb') + D.t(238, 345, 'slides freely, whole face on the ring', 'bs') + D.t(110, 238, 'ring turns', 'bs') + D.pa('74,250 146,250') +
      // three mistakes
      small(440, 'w1', 'Holder too high', 'brush tilts and chips', `<g transform="rotate(11 506 208)"><path d="M489 118H523V212H489Z" fill="#3b4252" stroke="#0b0f17" stroke-width="1"/></g>` + wall(506, 208, 44, 66, 42) + ringArc(506, 206, 170, 'src1', 442, 570, 300)) +
      small(582, 'w2', 'Worn too short', 'spring no longer presses', wall(648, 208, 34, 96, 8) + `<path d="M631 176H665V212H631Z" fill="#3b4252" stroke="#0b0f17" stroke-width="1"/>` + `<path d="M610 92H686" stroke="var(--ink-2)" stroke-width="6"/>` + spr(648, 95, 150) + ringArc(648, 206, 170, 'src2', 584, 712, 300)) +
      small(724, 'w3', 'Not seated', 'only the middle touches', wall(790, 200, 60, 78, 8) + `<path d="M760 112H820V206H760Z" fill="#3b4252" stroke="#0b0f17" stroke-width="1"/>` + ringArc(790, 206, 70, 'src3', 726, 854, 300));
    return ETO.fig({ id: 'srh', title: 'Brush and holder – correct and wrong', w: 876, h: 360, minw: 720, svg: s, keys: {
      br: ['Carbon brush', 'Must slide freely in the holder, with a little play. Check the length against the wear limit.'], hd: ['Brush holder', 'Points straight to the middle of the ring. 2 to 3 mm away (WEG), never more than 4 mm.'],
      sp: ['Spring', 'Presses all brushes equally, within ± 10 %. A weak spring makes sparks; its brothers then carry too much current.'], ld: ['Flexible lead', 'Carries the current. If its screw is loose, the current goes through spring and holder and burns them.'],
      te: ['Terminal', 'Clean and tight. A blue lead was too hot.'], rg: ['Ring', 'Clean, smooth and round.'],
      w1: ['Holder too high', 'The brush tilts in the box, its edge chips and it chatters.'], w2: ['Worn too short', 'The spring is at its end stop. The brush only lies on the ring and sparks. The metal parts may touch the ring.'], w3: ['Not seated', 'A new flat brush touches only on a narrow line. All the current goes through it and it burns.'] } }); };

  const S = [
    ['how', '💡', 'How it works', () =>
      `<p>A slip ring carries <b>power and signals between a part that stands still and a part that turns</b>. A metal ring turns, a brush slides on it. That is all. But everything on the turning side depends on it.</p>` + F1() +
      H('Where you find it') + TB(['Place', 'What it carries', 'More'], [
        ['Crane', 'Supply, control, data', A('craneguide.html', 'Cranes')],
        ['Azimuth thruster, pod', 'Supply, sensors. In some pods the full motor power', A('thrusterpod.html', 'Pods &amp; Rim-Driven Thrusters')],
        ['Wound-rotor motor', 'Rotor current to the start resistor', A('motorguide.html', 'Electric Motors')],
        ['Older alternator', 'DC to the rotor field', A('dieselgen.html', 'Diesel Generators')],
        ['Cable reel', 'Supply for a moving machine or lamp', '–'],
        ['Radar, searchlight, camera', 'Small supply, data', '–'],
        ['Propeller shaft', 'Small current from shaft to hull', A('cathodic.html', 'Cathodic Protection &amp; Antifouling')]]) +
      `<p>🧊 Turn a real unit and cut it open: ${A('slipring3d.html', 'Slip Rings &amp; Brushes 3D Model')}. See where it sits in a crane: ${A('pedestal3d.html', 'Offshore Pedestal Crane 3D Model')}.</p>` +
      H('Three things to remember') + L([
        'The contact is never perfect. The contact resistance changes a little as the ring turns, typically 10 to 20 mΩ (' + X('mp', 'Moog') + '). Power does not notice it. Weak signals can.',
        'Ring, circuit and “way” mean the same thing: one path. A return line or an earth needs its own ring (' + X('mf', 'Moog') + ').',
        'If the machine turns only a part of a circle, a cable loop can do the same job without brushes. Its enemy is the broken wire.']) + NOTE
    ],
    ['types', '🗂️', 'Types', () =>
      TB(['Type', 'How it is built', 'What to watch'], [
        ['<b>Motor rings</b>', 'Three rings on the shaft, many carbon brushes, high speed', 'Dust, brush length, film'],
        ['<b>Crane unit</b>', 'Stack of power and signal rings in a housing, very slow', 'Water, dust, heater, seals'],
        ['<b>Thruster or pod unit</b>', 'As a crane unit, but larger. Some are cooled by a fan', 'Filters, dust, temperature'],
        ['<b>Cable reel unit</b>', 'A few rings and brushes on the reel shaft', 'Rust, loose lugs, fuse size'],
        ['<b>Signal unit</b>', 'Closed capsule with gold or silver contacts', 'Usually replaced, not opened'],
        ['<b>Fibre-optic joint</b>', 'Light goes from lens to lens. No electrical contact', 'Dirt on the plugs, sharp bends'],
        ['<b>Liquid metal</b>', 'Mercury joins the two halves. No brush, no wear', 'Poison if it leaks. Old units'],
        ['<b>Oil-filled HV unit</b>', 'Rings run in insulating oil', 'Oil condition. Maker’s work']]) +
      H('Drum or pancake?') + L([
        '<b>Drum:</b> the rings sit above each other. The usual form.',
        '<b>Pancake:</b> the rings lie inside each other on a flat disc. It is flat and saves height, but it is heavier for the same number of rings, wears the brushes more and collects dust more easily (' + X('mf', 'Moog') + ').']) +
      H('Liquid metal: be careful') + L([
        'Mercury is toxic. ' + X('mf', 'Moog') + ' names safety as the main reason to choose precious metal instead.',
        'It freezes at about −39 °C. Do not mount it upside down, and never use it as a bearing ' + SO + '.',
        'Never open or cut it. Do not put it in the garbage. It goes ashore as mercury waste ' + SO + '.']) +
      H('Fibre-optic joint') + L([
        'Used when a slip ring is too slow for the data, or when there is too much noise.',
        'A media converter on each side changes the signal from copper to light. If the data stops, look at the converter and its supply first.',
        'Never look into a fibre or an open plug. The light can be invisible.']) + NOTE
    ],
    ['brush', '🧱', 'Brushes & springs', () =>
      F3() + TB(['Brush', 'Used for', 'Good to know'], [
        ['Carbon, graphite', 'Motors, older alternators', 'Builds a good film. Makes black dust'],
        ['Copper-graphite', 'Power rings with high current', 'Carries more current, wears the ring more'],
        ['Silver-graphite', 'Small signals, shaft earthing', 'Low contact resistance'],
        ['Spring wire, gold fibre', 'Closed signal units', 'Hardly any dust. Very easy to bend']]) +
      `<p>The reel maker ${X('ae', 'Aero-Motive')} fits copper-graphite brushes as standard and silver-tipped ones as an option. ${X('mf', 'Moog')} says its fibre brushes make almost no dust.</p>` +
      H('Numbers') + TB(['Item', 'Value', 'From'], [
        ['Holder to ring', '2 to 3 mm, at most 4 mm', T2('41')],
        ['Spring pressure', '2.1 N/cm²', T2('41')],
        ['Pressure in general', '180 to 250 g/cm² (derived: 1.8 to 2.5 N/cm²)', 'Mersen' + ' ' + SO],
        ['Difference of springs', 'Not more than ± 10 %', T1('44')],
        ['Check of springs', 'Every 8,000 hours', T2('41')],
        ['New springs', 'Every year', T2('41')],
        ['Brush life', 'About 3,600 hours, fixed brushes', T2('38')],
        ['Different wear', 'Up to 20 % is normal', T2('41')]]) +
      `<p>These are values for motors. A slow crane unit has its own values in its own manual.</p>` +
      H('Example: spring force') + `<p>A brush of 2 × 3.2 cm has a face of 6.4 cm². 2.1 N/cm² × 6.4 cm² = <b>13.4 N</b>, which is 1.37 kg on a spring scale. Allowed from 12.1 to 14.8 N (± 10 %). The brush size is an example.</p>` +
      H('Never') + L([
        'Never mix brush types, not even on different rings of one motor. (' + W1('44') + ')',
        'Never change type or number of brushes without the maker. Fewer brushes at low load is a known trick, but it is the maker’s decision.',
        'Never hang a brush by its lead, and never touch the contact face with greasy fingers.']) + NOTE
    ],
    ['surface', '👀', 'Reading the ring surface', () =>
      F2() + TB(['What you see', 'Likely reason', 'Do'], [
        ['Even brown or grey', '<b>Good.</b> About 0.03 mm thick (' + T2('38') + ')', 'Leave it'],
        ['Bright bare metal', 'No film: very dry air, oil, wrong brush, dust', 'Find the reason. Do not polish'],
        ['Thick black film', 'Low load, damp air, oil vapour', 'Clean, ask the maker'],
        ['Grooves', 'Hard dust, sharp groove edge, wrong brush', 'Machine the ring'],
        ['Brush images', 'Overload, or standing still in damp air', 'Light polish by the maker’s method'],
        ['One dark patch', 'Ring not round, vibration', 'Measure run-out'],
        ['One ring different', 'Uneven current, loose lead', 'Leads, springs, current']]) +
      `<p>Grooves, brush images and their reasons: ${X('m1', 'Mersen')} ${SO}. The rest is common practice.</p>` +
      H('Why the film matters') + L([
        'The film is made of oxide, graphite and <b>moisture from the air</b>. It works like a lubricant.',
        'In very dry air the film dries out. The brushes then wear fast. The Bureau of Reclamation gives a lower limit of <b>3.43 g water per m³ of air</b> (' + X('ub', 'FIST 3-14') + ').',
        'A good film survives one to three months of dry air. So the damage shows long after the reason.',
        'Mersen gives 8 to 15 g/m³ as the best range ' + SO + '. Example, calculated: air of 25 °C with 35 % humidity holds about 8 g/m³.',
        '<b>Silicone</b> spray, grease or sealant near the rings is poison for brushes. The vapour turns to hard sand in the sparks ' + SO + '.']) +
      H('Rings with DC') + L([
        'On an older alternator with DC rings, one ring is plus and one is minus. They wear differently. The minus ring often wears more, the plus ring builds more film (' + X('ub', 'FIST 3-14') + ').',
        'Some plants change plus and minus every one to three months. Do this only if the maker of alternator and AVR allows it.']) +
      H('Run-out') + L([
        'Dial gauge on the ring, turn the shaft slowly by hand, read highest minus lowest.',
        'WEG allows <b>0.05 mm</b> after fitting (' + W2('40') + '). Mersen gives less than 0.03 mm for a new or repaired machine ' + SO + '.',
        'Turn the shaft only when it is isolated, and take the gauge off before anything moves.']) + NOTE
    ],
    ['care', '🧽', 'Inspection & cleaning', () =>
      H('Look, before you clean') + OL([
        'Isolate, lock, prove dead on <b>both sides</b>. See Safety.',
        'Take a photo before you touch anything.',
        'Smell and look: water, rust, oil, burnt parts, black tracks on the insulation.',
        'Measure all brushes. Write the length in a table, ring by ring.',
        'Lift each brush a little and let it go. It must slide back softly by itself.',
        'Look at the whole ring. Turn the crane or shaft in small steps, with the unit locked each time.',
        'Check leads and lugs for blue colour and loose screws.',
        'Check heater, seals, glands, drain and filter.']) +
      H('Clean') + OL([
        'Vacuum cleaner with a <b>plastic</b> nozzle. Between the rings, holders, insulators, floor of the box.',
        'Dry cloth without lint for rings and discs.',
        'Grooves in the ring: soft tool, never metal.',
        'Vacuum again. Insulation test. Compare with the last value.']) +
      TB(['Do not use', 'Why'], [
        ['Compressed air', 'It blows the dust into every gap and into the winding'],
        ['Solvent on the rings', 'The vapour harms film and brushes (' + T1('42') + ')'],
        ['Contact spray, oil', 'Can destroy a closed unit (' + 'Moog Flow Pack' + ')'],
        ['Emery cloth', 'Its grains stay in the brush and cut the ring'],
        ['Silicone', 'Turns to hard sand in the sparks']]) +
      `<p>Grease goes only on bearings, and only if the manual says so. On cable reels, ${X('ae', 'Aero-Motive')} says: wipe off extra grease and never treat the ring surface with a lubricating cleaner.</p>` +
      H('How often') + TB(['When', 'Motor (WEG)', 'Crane, thruster (practice)'], [
        ['Weekly', 'Look at the brushes and the filter', 'Listen, look at alarms'],
        ['Monthly', 'Clean box and rings, new filter', 'Heater working? Water?'],
        ['3-monthly', '–', 'Open, clean, measure brushes, insulation test'],
        ['Yearly', 'New springs', 'Seals, all screws, drain, thermal picture']]) +
      `<p>WEG values: ${W2('39 to 41 and 53')}. As a comparison, Moog asks for its small Flow Pack unit: after 50 million turns, then every 100 million, but <b>at least once a year</b> (${X('fp', 'guideline')}). A crane never reaches such numbers. Water and dust decide here, not the turns.</p>` + NOTE
    ],
    ['insul', '🔎', 'Insulation tests', () =>
      `<p>How to use the insulation tester: ${A('irtesting.html', 'Insulation Resistance Testing')}. This is only what is special for slip rings.</p>` +
      H('Before the test') + L([
        '<b>Disconnect the electronics at both ends:</b> PLC, encoder, load cell, drive, network. 500 V kills them.',
        'Write down which wire was on which terminal. Take a photo.',
        'Heater, fan and lamp inside the unit: disconnect them too, or test them alone.']) +
      H('The test') + OL([
        'All cables on, brushes on the rings: each ring to earth. This is the value of the <b>whole line</b>.',
        'Good? Then test each ring to its neighbour.',
        'Bad? Take the cables off on both sides. Test again. If it is good now, the fault is in a cable.',
        'Still bad? Lift all brushes. Test the core alone, then the brush rods alone.',
        'Discharge after every test.',
        'Turn the unit a quarter turn and test again. Dust and water are not the same all around.']) +
      H('Values') + TB(['Item', 'Value', 'From'], [
        ['Test voltage, below 1,000 V', '500 V DC', T1('20')],
        ['Winding up to 1,000 V', 'At least 5 MΩ at 40 °C', T1('21') + ', after IEEE 43'],
        ['Winding above 1,000 V', 'At least 100 MΩ at 40 °C', T1('21') + ', after IEEE 43'],
        ['Heater in the box', '500 V DC', T1('21')],
        ['Small unit, as new', '100 MΩ at 500 V DC', 'Moog Flow Pack']]) +
      `<p>The winding values are for motors. For a crane unit use the maker’s limit. Without one, the <b>trend</b> and the comparison of the rings tell you more than a single number.</p>` +
      H('Rotor of a wound-rotor motor') + L([
        'Lift the brushes or take them out.',
        'Measure in the brush box: from the rings to the <b>shaft</b>.',
        'The test current must not go through the bearings. So connect to the shaft, not to the motor frame. (' + W1('21') + ')',
        'The three rings are joined by the winding. Zero ohms between them is normal.']) +
      H('Contact test') + L([
        'Measure from the fixed terminal to the turning terminal of each ring with a low-ohm meter. All power rings should be nearly the same.',
        'Turn slowly and watch. Jumps mean dirt, a stuck brush or a bad ring.',
        'For small signals this test finds more than the insulation test. The Flow Pack data gives 100 mΩ contact resistance.',
        '<b>Always test the earth ring.</b> It carries no current in normal service, so nobody notices when it is open.']) + NOTE
    ],
    ['change', '🔄', 'Changing brushes', () =>
      OL([
        'Isolate, lock, prove dead on both sides. The motor resistor and the actuator too.',
        'Compare the new brush with the old one: type, size, lead, bevel. The number must be the same.',
        'Change <b>one brush at a time</b>. So you never mix up leads and springs.',
        'Lift the spring with a hook. Do not let it snap back on the brush.',
        'Clean the holder with the vacuum cleaner. Push the new brush in: it must slide freely.',
        'Put a strip of sandpaper between ring and brush, rough side to the brush. Pull it <b>only in the running direction</b>. Lift the brush for the way back.',
        'Stop when the whole face has the curve of the ring.',
        'Remove sandpaper dust with the vacuum cleaner. Then wipe with a dry cloth.',
        'Tighten the lead. Check that it cannot touch the next ring or the housing.',
        'Check holder distance and spring pressure.',
        'Insulation test, contact test. Count the tools. Close the cover.',
        'Start and watch for sparks. Look again after one week.']) +
      `<p>The seating direction is for motors that always turn the same way (${W1('44')}). A crane turns both ways: seat the brush in both directions with light pressure. Grit and more photos: see “New brushes” in the ${A('slipring3d.html', 'Slip Rings &amp; Brushes 3D Model')}.</p>` +
      H('How many to change?') + L([
        'All brushes worn evenly: change the full set.',
        'One brush much shorter than the others: <b>find the reason first</b>. Loose lead on its neighbour, strong spring, stuck neighbour.',
        'WEG wants to look at the reason before a single brush is replaced (' + W2('41') + ').',
        'On large rings many ships change a part of the brushes at a time, so that enough seated faces stay. Follow the maker.']) +
      H('Closed signal units') + L([
        'Do not open a closed capsule. Gold wires bend at the first touch, and nobody can bend them back.',
        'Moog Focal writes that its units are normally not repaired in the field and go back to the maker ' + SO + '.',
        'Change the whole unit. Mark all wires first, on both sides.']) + NOTE
    ],
    ['faults', '🛠️', 'Faults', () =>
      TB(['What you see', 'Look here first', 'Then'], [
        ['Earth fault only when the crane turns', 'Dust and water on the discs', 'Rubbed cable, loose brush lead'],
        ['Earth fault after rain or washing', 'Seal, glands, drain, heater', 'Dry it, then find the leak'],
        ['Signal comes and goes while turning', 'Signal ring dirty, weak brush', 'Loose screen, noise from power rings'],
        ['Signal bad always, at every position', 'Not the ring. Cable, supply, card', 'Plug on both sides'],
        ['One phase missing on the crane', 'Fuse, stuck or short brush', 'Loose lug, burnt ring'],
        ['One ring hot', 'Lead and lug of this ring', 'Weak springs, too few brushes touch'],
        ['Sparks at one brush', 'Stuck, short, not seated', 'Weak spring'],
        ['Sparks at all brushes', 'Ring rough or not round', 'Vibration, overload'],
        ['Brushes wear very fast', 'Dry air, silicone, rough ring', 'Wrong type, wrong pressure'],
        ['Brushes chatter', 'Holder too high or loose', 'Ring not round'],
        ['Data by fibre is lost', 'Converter supply, dirty plug', 'Joint worn or not on the axis'],
        ['Motor does not start or hums', 'Brushes touching?', 'Resistor, rotor winding']]) +
      `<p>Motor rows from ${W2('54 to 56')}. The rest is common practice.</p>` +
      H('Find it by turning') + `<p>The best test for a slip ring costs nothing: <b>turn it slowly and watch</b>. A fault that comes back at the same angle is on the ring or in the turning cable. A fault that does not care about the angle is somewhere else. Write the angle down.</p>` +
      H('Find the earth fault ring by ring') + OL([
        'Open all breakers on the turning side. Is the fault gone? Then it is on the crane, not in the slip ring.',
        'Still there? Isolate the supply of the slip ring and lock it.',
        'Test each ring to earth, then ring to ring.',
        'Clean the lowest one and test again. If the value jumps up, it was dust.']) +
      `<p>More: ${A('earthfault.html', 'Earth Fault Hunting')}. Umbilical winches: ${A('rovdive.html', 'ROV &amp; Diving Support Electrics')}.</p>` + NOTE
    ],
    ['safe', '🦺', 'Safety', () =>
      L([
        '<b>Many supplies in one box.</b> Main power, control voltage, heater, UPS, signals from other systems. Switch off and lock all of them. Check the drawing, then test every ring.',
        '<b>Both sides can be live.</b> The turning side can feed back from a UPS, a battery or a second supply.',
        '<b>Rotor voltage</b> of a wound-rotor motor is highest at the start. The resistor belongs to the same circuit. Isolate it too (' + W2('38') + ').',
        '<b>Never touch or sand a brush while it turns</b>, and do not work on live rings.',
        '<b>Stop the turning.</b> Lock the slewing drive, tell the crane driver, take the key. A shaft can turn by wind, load or current of the sea.',
        '<b>Carbon dust</b> conducts and is bad for the lungs. Mask, gloves, vacuum cleaner with fine filter.',
        '<b>Ex d housing:</b> never open it live or in gas. Protect the flame path. No paint, no damage, all bolts back. See ' + A('hazardous.html', 'Hazardous Areas &amp; Ex Equipment') + '.',
        '<b>Work at height</b> or in a narrow pedestal: permit, rescue plan, light.',
        '<b>Old mercury unit:</b> do not open. Spilled? Leave, air the space, call the officer in charge.']) +
      `<p>Isolation step by step: ${A('safety.html', 'Electrical Safety &amp; Isolation')}.</p>` +
      H('Two real events') + L([
        '<b>Norwegian Star, 2017.</b> The cruise ship lost propulsion near Australia. The exciter of a pod had been changed from brushless to slip rings and brushes. The investigators found arc marks on the outer ring, a sign that the brush holders had touched it. Their main finding was a design error in an earlier repair of the propulsion unit. (' + X('ns', 'ATSB report') + ', search only)',
        '<b>Crusher motor in a mine, December 2022.</b> The slip rings flashed over and the motor failed. The notice names a build-up of carbon dust, and a brush lifting system that was never put into service, so the dust had to be cleaned out often. (' + X('ot', 'company notice') + ', search only)']) +
      `<p><b>For the ETO:</b> check that nothing except the brush can touch the ring. And if your motor lifts its brushes after the start, check that it really does.</p>` + NOTE
    ],
    ['spares', '📋', 'Spares & checklist', () =>
      H('Spares on board') + TB(['Part', 'How many', 'Note'], [
        ['Brushes', 'One full set for each unit', 'Same type and size, in a dry box'],
        ['Springs', 'One set', 'They get weak from heat'],
        ['Brush holders', 'One of each kind', 'Complete with screws'],
        ['Seals, gaskets', 'One set', 'Cover, shaft, glands'],
        ['Heater', '1', 'Right voltage'],
        ['Closed signal unit', '1, if the crane or thruster needs it', 'Long delivery time'],
        ['Media converter', '1 pair', 'With settings written down']]) +
      `<p>WEG lists for its motors: set of brushes, set of holders, set of springs, space heater (${W2('52')}). The numbers above are practice, not a rule. Write maker, type and serial number of the unit into your spares list now, not on the day it fails.</p>` +
      H('Tools') + L(['Vacuum cleaner with plastic nozzle and fine filter.', 'Spring scale, vernier, dial gauge.', 'Insulation tester and low-ohm meter.', 'Lamp, mirror or small camera.', 'Sandpaper, grit 100 and 240. No emery cloth.', 'Mask, gloves, lint-free cloth, paint marker.']) +
      H('Checklist') + TB(['Check', 'Good if'], [
        ['All supplies locked, both sides dead', 'Every ring tested'],
        ['Water, rust, oil', 'None'],
        ['Brush length', 'Above the wear limit, all alike'],
        ['Brushes slide', 'All by themselves'],
        ['Springs', 'Equal, none blue'],
        ['Leads and lugs', 'Tight, no blue colour'],
        ['Ring surface', 'Even film, no grooves'],
        ['Holder to ring', 'As in the manual, 2 to 3 mm on WEG motors'],
        ['Insulation, each ring', 'Written down, like last time'],
        ['Earth ring', 'Low ohms in every position'],
        ['Heater, seals, drain, filter', 'Working, clean'],
        ['Inside', 'No tool, no cloth, no dust'],
        ['Slow turn after closing', 'No alarm, no noise']]) + NOTE
    ],
    ['refs', '🔗', 'References', () => sourceList(SRC) + '<p>“Search only”: the maker’s site refused the download, or the file could not be opened. These points come from the text shown by the search engine.</p>' + NOTE]
  ];
  ETO.page({
    title: 'Slip Rings & Brushes (Guide)', icon: '⭕', accent: '#b45309',
    subtitle: 'Slip rings on cranes, thrusters, motors, cable reels and signal systems: how they work, types, brushes and springs, reading the ring surface, cleaning, insulation tests, changing brushes, faults, safety and spares.',
    refs: ['WEG slip ring motor manuals', 'Moog slip ring FAQs', 'USBR FIST 3-14', 'Aero-Motive SM952001C', 'IEEE 43 (values quoted by WEG)'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
