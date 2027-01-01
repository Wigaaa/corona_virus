(function () {
  const { heading: H, stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const OL = a => `<ol class="steps">${a.map(x => `<li>${x}</li>`).join('')}</ol>`;
  const IM = 'https://www.imca-int.com/resources/safety/safety-flashes/', NT = 'https://www.ntsb.gov/investigations/AccidentReports/Reports/';
  const U = {
    im: 'https://www.mardep.gov.hk/en/msnote/pdf/msin2361anx1.pdf',
    ab: 'https://ww2.eagle.org/content/dam/eagle/rules-and-guides/archives/conventional_ocean_service/2_steelvesselrules2007/part_7_e-nov07.pdf',
    al: NT + 'MAB1620.pdf', ir: NT + 'MAB2111.pdf',
    ty: 'https://assets.publishing.service.gov.uk/media/547c6f9840f0b60241000041/SBSTyphoonReport.pdf',
    i1: IM + '2621-electrician-suffered-flash-burn-to-hand', i2: IM + '1021-shipyard-worker-receives-electrical-shock', i3: IM + '0513-near-miss-exposed-live-electrical-cable/',
    i4: IM + '1225-near-miss-worker-suffers-electric-shock/', i5: IM + '0612-near-miss-live-electrical-cable/',
    os: 'https://www.osha.gov/laws-regs/regulations/standardnumber/1915/1915.83', kb: 'https://www.kongsberg.com/contentassets/5e174bf20700424bb9840e4297571247/420527ad_transducer_painting_instruction.pdf',
    wi: 'https://www.wilhelmsen.com/ships-service/welding--surface-preparation/electric-arc-welding-onboard-essential-safety-checks-and-precautions', tw: 'https://twi-global.com/technical-knowledge/job-knowledge/health-safety-and-accident-prevention-electrical-hazards-power-source-and-installation-028',
    mi: 'https://www.marineinsight.com/tech/procedure-take-shore-power-dry-docking-ships/', cm: 'https://manuals.online/furuno/rack-and-stand/cm54/instruction-manual/1lwd8'
  };
  const X = (k, t) => `<a href="${U[k]}" target="_blank" rel="noopener">${t}</a>`;
  const ABS = X('ab', 'ABS rules, 2007'), IMO = X('im', 'MSC.1/Circ.1675');
  const SRC = [
    ['IMO – MSC.1/Circ.1675, Interim guidelines on safe operation of onshore power supply (2023), copy of the Hong Kong Marine Department. Not written for docking periods: used here as good practice', U.im],
    ['ABS – Rules for Survey After Construction, Part 7, 2007 edition (archive): docking survey 7-4-1/1, electrical items of the special survey 7-6-2/3.1.3. An old edition: check the current rules of your class', U.ab],
    ['NTSB – MAB-16/20, Fire aboard freighter Alpena in dry dock, 11 December 2015', U.al],
    ['NTSB – MAB-21/11, Fire aboard dive support vessel Iron Maiden at a shipyard, 16 April 2020', U.ir],
    ['MAIB – SBS Typhoon: machinery trials alongside, contact with two vessels, 26 February 2011', U.ty],
    ['IMCA SF 26/21 – Electrician suffered flash burn to hand, 690 V, vessel in dry dock', U.i1],
    ['IMCA SF 10/21 – Shipyard worker receives electrical shock, 380 V welding supply, vessel in dry dock', U.i2],
    ['IMCA SF 05/13 – Exposed live electrical cable after a long dry docking', U.i3],
    ['IMCA SF 12/25 – Worker suffers electric shock from a cable left live by a yard', U.i4],
    ['IMCA SF 06/12 – Live electrical cable: lock removed by another person', U.i5],
    ['OSHA – 29 CFR 1915.83, Utilities: vessel grounded, circuits protected and inspected before shore power. Search only', U.os],
    ['Kongsberg – Transducer painting instruction. Search only', U.kb],
    ['Furuno – CM54 instruction manual: check for leaks right after launching. Search only', U.cm],
    ['Wilhelmsen – Electric arc welding on board, essential safety checks: the return cable', U.wi],
    ['TWI – Electrical hazards of welding: stray current. Search only', U.tw],
    ['Marine Insight – Procedure to take shore power in dry dock. Search only', U.mi]];
  const NOTE = '<p>General guidance for the ETO. What has no source is common practice on ships. <b>The docking specification, the makers’ manuals, the class rules in force and the permit system of ship and yard govern.</b></p>';
  const G = '#16a34a', RD = '#dc2626', BL = '#2563eb', PU = '#9333ea', AM = '#d97706', STL = 'color-mix(in srgb,var(--mut) 34%,var(--card))', PALE = 'color-mix(in srgb,var(--mut) 13%,var(--card))', HULL = 'color-mix(in srgb,#b91c1c 26%,var(--card))', TOP = 'color-mix(in srgb,#1e3a8a 24%,var(--card))';
  const mk = (id, c) => `<marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="13" markerHeight="13" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L10 5L0 10z" fill="${c}"/></marker>`;
  // ship from the side, bow to the right; keel at y = 290 when it stands on the blocks
  const ship = () => `<path d="M112 232H800L786 262Q776 290 744 290H214Q190 290 180 268L166 250L112 246Z" fill="${HULL}" stroke="var(--ink-2)" stroke-width="2"/><path d="M96 176H700L712 162H832L800 232H112L104 214Z" fill="${TOP}" stroke="var(--ink-2)" stroke-width="2"/>` +
    `<path d="M150 176V96H262V176Z" fill="var(--card)" stroke="var(--ink-2)" stroke-width="2"/><path d="M178 96V66H204V96M222 96V80H256V96" fill="${PALE}" stroke="var(--ink-2)" stroke-width="1.8"/><path d="M160 112H252M160 132H252M160 152H252" stroke="var(--mut)" stroke-width="5" stroke-dasharray="9 7"/>`;
  const prop = `<path d="M150 262H184" stroke="var(--ink-2)" stroke-width="5"/><ellipse cx="150" cy="250" rx="5" ry="13" fill="#b87333" stroke="var(--ink-2)"/><ellipse cx="150" cy="275" rx="5" ry="13" fill="#b87333" stroke="var(--ink-2)"/>`, rud = `<path d="M120 246H142V288H124Z" fill="${STL}" stroke="var(--ink-2)" stroke-width="1.8"/>`;
  const thr = `<circle cx="724" cy="262" r="15" fill="var(--card)" stroke="var(--ink-2)" stroke-width="2"/><path d="M724 249v26M711 262h26" stroke="#b87333" stroke-width="4"/>`;
  const dock = (y1) => `<path d="M20 120H64V330H846V120H890" fill="none" stroke="var(--ink-2)" stroke-width="4"/><path d="M20 120H64V330H846V120H890V${y1}H20Z" fill="${PALE}"/>`, blocks = [240, 330, 420, 510, 600, 690].map(x => `<rect x="${x - 13}" y="291" width="26" height="38" fill="#a16207" opacity=".75"/>`).join('');

  // ---------- 1 the ship in the dock ----------
  const F1 = () => { const D = ETO.D;
    const lead = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="var(--mut)" stroke-width="1.4"/><circle cx="${x1}" cy="${y1}" r="2.600" fill="var(--ink-2)"/>`;
    const s = dock(352) + blocks + ship() +
      D.hs('ru', rud) + D.hs('pr', prop) + D.hs('th', thr) +
      D.hs('sc', `<rect x="256" y="262" width="34" height="28" fill="${STL}" stroke="var(--ink-2)" stroke-width="1.8"/><path d="M263 270v14M273 270v14M283 270v14" stroke="var(--ink-2)" stroke-width="2"/>`) +
      D.hs('ic', `<ellipse cx="370" cy="262" rx="24" ry="7" fill="${AM}" stroke="var(--ink-2)" stroke-width="1.6"/><circle cx="440" cy="262" r="6" fill="${BL}" stroke="var(--ink-2)" stroke-width="1.6"/>`) +
      D.hs('an', `<g fill="#cbd5e1" stroke="var(--ink-2)" stroke-width="1.4"><rect x="194" y="252" width="22" height="8" rx="2"/><rect x="222" y="252" width="22" height="8" rx="2"/></g>`) +
      D.hs('tr', `<path d="M548 290v-12h20v12zM636 290v-12h20v12z" fill="${G}" stroke="var(--ink-2)" stroke-width="1.6"/>`) +
      D.hs('sb', `<rect x="300" y="146" width="30" height="30" rx="3" fill="${G}" stroke="var(--ink-2)" stroke-width="1.8"/>`) + D.hs('eg', `<rect x="222" y="80" width="34" height="16" fill="${AM}" stroke="var(--ink-2)" stroke-width="1.6"/>`) +
      D.hs('he', `<path d="M806 214Q836 214 836 170T866 124" fill="none" stroke="#65a30d" stroke-width="4"/><circle cx="806" cy="214" r="4.500" fill="#65a30d"/>`) + D.hs('ca', `<path d="M42 118Q42 40 180 34T315 146" fill="none" stroke="${G}" stroke-width="4"/>`) + D.hs('yb', `<rect x="28" y="94" width="28" height="26" fill="${STL}" stroke="var(--ink-2)" stroke-width="1.8"/>`) +
      lead(132, 270, 92, 366) + D.t(76, 382, 'rudder', 'lb') + lead(150, 280, 172, 366) + D.t(172, 382, 'propeller, shaft', 'lb') + lead(273, 280, 282, 366) + D.t(288, 382, 'sea chest', 'lb') + lead(372, 266, 384, 366) + D.t(392, 382, 'ICCP anode', 'lb') + lead(440, 266, 478, 366) + D.t(484, 382, 'ref. cell', 'lb') + lead(558, 285, 604, 366) + lead(646, 285, 616, 366) + D.t(612, 382, 'speed log, echo sounder', 'lb') + lead(724, 268, 762, 366) + D.t(768, 382, 'bow thruster', 'lb') +
      lead(205, 256, 440, 210) + D.t(448, 214, 'zinc or aluminium anodes', 'lb', 'start') + lead(256, 88, 352, 74) + D.t(360, 78, 'emergency generator', 'lb', 'start') + lead(330, 160, 420, 130) + D.t(428, 134, 'shore connection box', 'lb', 'start') + D.t(330, 40, 'shore cable', 'lb', 'start') + D.t(838, 108, 'hull earth', 'lb') + D.t(24, 144, 'yard', 'lb', 'start') + D.t(24, 160, 'box', 'lb', 'start');
    return ETO.fig({ id: 'dkship', title: 'Ship in the dock: where the ETO has work', w: 910, h: 396, minw: 720, svg: s, keys: {
      yb: ['Yard cabinet', 'Supply of the shipyard with its own breaker. Know where it is and who may switch it, also at night.'],
      ca: ['Shore cable', 'Hung up without tension, away from doors, vehicles and hot work.'], sb: ['Shore connection box', 'Check phase order, voltage and frequency here before you close anything.'],
      he: ['Hull earth', 'Cable from a clean, bare place on the hull to the earth point of the dock. In water the hull earths itself. On wooden blocks it does not.'],
      eg: ['Emergency generator', 'Usually with its own radiator, so it can run in a dry dock. Your best friend when shore power fails.'],
      ru: ['Rudder and steering gear', 'Never move the rudder while people or staging are near it. Lock the pumps, sign at every control place. Check the angle against the scale before the dock is flooded.'],
      pr: ['Propeller, shaft, shaft earthing', 'Turning gear locked out, sign on it. Clean the earthing ring, change the brushes, measure the shaft voltage later at sea. With a controllable propeller: test the pitch with people away.'],
      sc: ['Sea chest and its anodes', 'Growth protection (MGPS) anodes are changed here. Measure each cable to earth and mark them, because copper and aluminium anodes must not be mixed up.'],
      ic: ['ICCP anode and reference cell', 'Switch off and lock the rectifier before the water goes. Cover both during blasting and painting. Take the covers off before flooding.'],
      an: ['Sacrificial anodes', 'No cable, but write down how much is left. They tell you how well the ICCP works.'],
      tr: ['Speed log and echo sounder', 'Look at face, seals and gland. No sandblasting, no high-pressure water, no hull paint on the face. Only a paint the maker allows.'],
      th: ['Bow thruster', 'Lock the motor. Seal, oil, anodes in the tunnel, blades. Measure the insulation of the motor while it stands. Pod or azimuth thruster: also slip rings and leakage sensors.'] } }); };

  // ---------- 2 shore power ----------
  const F2 = () => { const D = ETO.D, by = 214;
    const s = `<defs>${mk('dkr', RD)}</defs><path d="M250 20V400" stroke="var(--mut)" stroke-width="1.6" stroke-dasharray="4 6"/>` + D.t(130, 24, 'SHIPYARD', 'zn') + D.t(560, 24, 'SHIP', 'zn') +
      D.box(30, 44, 130, 50, 'Yard supply', 'voltage? Hz?', 'ys', '', 'grn') + `<g style="color:${G}">` + D.brk(95, 94, 158, 'yb') + `<path class="w" d="M95 158V${by}H300"/></g>` + D.t(112, 132, 'yard breaker', 'lb', 'start') + D.t(196, by - 10, 'cable', 'lb') +
      D.box(300, by - 34, 128, 68, 'Shore box', 'phase order, V, Hz', 'sb', '', 'grn') + `<g style="color:${G}">` + D.hbrk(428, 520, by, 'q', '', '') + '</g>' + D.t(474, by - 18, 'Q shore', 'lb') +
      D.hs('bus', `<path d="M520 96V340" stroke="${G}" stroke-width="7" stroke-linecap="round"/><rect class="hit" x="510" y="96" width="20" height="244"/>`) + D.t(534, 242, 'main switchboard', 'lb', 'start') + D.dot(520, by).replace('class="jn"', `fill="${G}"`) +
      // generators, open
      D.hbrk(520, 640, 124, 'gb', '', '', true) + D.gen(660, 124, 'G1', 'ge') + D.hbrk(520, 640, 176, 'gb', '', '', true) + D.gen(660, 176, 'G2', 'ge') + D.t(720, 154, 'no sea water,', 'bs', 'start') + D.t(720, 169, 'no cooling', 'bs', 'start') +
      // interlock
      `<path d="M474 ${by - 34}V58H580V108" fill="none" stroke="${RD}" stroke-width="2.200" stroke-dasharray="7 5" marker-end="url(#dkr)"/>` + D.t(470, 52, 'interlock', 'lb', 'end') + D.hs('il', '<rect class="hit" x="464" y="48" width="126" height="20"/>') +
      // emergency board
      `<g style="color:${G}">` + D.hbrk(520, 650, 270, 'tb', '', '') + '</g>' + D.box(650, 246, 130, 48, 'Emergency board', 'fire alarm, light', 'eb', '', 'grn') + D.box(650, 330, 130, 44, 'Emergency gen.', 'ready to start', 'em', '', 'alt') + `<path class="w" d="M715 294V330"/>` +
      `<g style="color:${G}"><path class="w" d="M520 322H590V346"/></g>` + D.box(530, 346, 110, 44, 'Ship’s loads', 'only needed ones', 'ld', '', 'grn') +
      D.box(360, 292, 120, 44, 'Insulation', 'monitor', 'im') + `<path class="w" d="M480 306H520"/>` + D.earth(420, 336) +
      // hull earth and yard welding supply
      D.hs('he', `<path d="M95 300H300" fill="none" stroke="#65a30d" stroke-width="4"/><circle cx="300" cy="300" r="5" fill="#65a30d"/><rect class="hit" x="95" y="290" width="210" height="20"/>`) + D.t(196, 290, 'hull earth cable', 'lb') + `<g style="color:#65a30d"><path class="w" d="M95 300V312"/>${D.earth(95, 312)}</g>` + D.t(306, 292, 'hull', 'bs', 'start') +
      D.box(26, 350, 190, 46, 'Yard boards for welding', 'separate, with RCD', 'wb', '', 'neu') + `<path d="M216 373H296" class="w"/>` + D.box(296, 356, 104, 34, 'Tools on deck', '', 'to', '', 'neu');
    return ETO.fig({ id: 'dkshore', title: 'Shore power and hull earthing in dry dock (low voltage, typical)', w: 830, h: 410, minw: 700, svg: s, keys: {
      ys: ['Yard supply', 'Ask weeks before: voltage, frequency, breaker size, one cable or two, earthed or insulated neutral. A 60 Hz ship on 50 Hz needs a converter or a careful plan.'],
      yb: ['Yard breaker', 'Protects the cable. Its setting must be at or below what the cable can carry. Agree who opens it in an emergency.'],
      sb: ['Shore connection box', 'Phase order lamp, voltmeter, frequency meter. Wrong order turns every pump and fan backwards.'],
      q: ['Shore breaker on board', 'Closes only when the generator breakers are open. Its rating is the limit for the whole ship in dock.'],
      il: ['Interlock', 'Shore and generators must not be on the busbar together, unless the ship is built for it. Test the interlock before the docking.'],
      bus: ['Main switchboard', 'Live from the shore. Also the parts that you think are dead: bus-tie and PMS on auto can close.'],
      gb: ['Generator breakers', 'Open, racked out where possible, locked. PMS on manual.'],
      ge: ['Generators', 'Sea water cooled in most ships. Without sea water they cannot run, only for a very short time or with dock water from a hose if the maker agrees.'],
      tb: ['Tie to the emergency board', 'Closed in normal service. Opens when the main board goes dead, then the emergency generator can feed.'],
      eb: ['Emergency switchboard', 'Fire alarm, emergency light, alarms, communication. Keep it alive the whole time.'], em: ['Emergency generator', 'Fuel full, on auto, tested with load before the docking. Check first that it needs no sea water.'],
      ld: ['Ship’s loads', 'Make a list with kW. Lock out what is not needed: big pumps, winches, thrusters.'], im: ['Insulation monitor', 'Watches the ship’s net. If the yard net is earthed and there is no transformer between, it can give a permanent alarm. Ask before.'],
      he: ['Hull earth cable', 'Bare steel to dock earth, bolted, thick enough, checked every day. Connect it before the power. Remove it after the power.'],
      wb: ['Yard boards', 'The yard brings its own supply for welding and tools. It is not protected by your breakers. Know how to switch it off.'], to: ['Tools', 'Cables off the deck and out of the water. Damaged cable: out, at once.'] } }); };

  // ---------- 3 timeline ----------
  const F3 = () => { const D = ETO.D, W = 196, HH = 138;
    const P = [['m3', '3 months before', ['job list and budget', 'order long spares', 'ask yard for V, Hz, A'], ''], ['m1', '1 month before', ['load list for shore', 'photos and readings', 'book service people'], ''], ['w1', '1 week before', ['test emergency gen.', 'test shore interlock', 'label cables, tools ready'], ''], ['d0', 'Dock is pumped dry', ['earth cable on hull', 'shore power on', 'ICCP, MGPS, log off'], 'alt'],
      ['in', 'In dock', ['underwater jobs first', 'switchboard, motors', 'walk round every day'], 'alt'], ['bf', 'Before flooding', ['covers and staging off', 'all tests without water', 'openings closed, signed'], 'alt'], ['fl', 'Afloat', ['leak check', 'own generators on', 'ICCP, MGPS, log on'], 'grn'], ['st', 'Sea trial', ['steering, thrusters', 'blackout test', 'records to class'], 'grn']];
    const pos = i => i < 4 ? [16 + i * 214, 16] : [16 + (7 - i) * 214, 206];
    const s = `<defs>${mk('dkt', 'var(--ink-2)')}</defs>` + P.map((p, i) => { const [x, y] = pos(i); return D.hs(p[0], `<rect class="blk ${p[3]}" x="${x}" y="${y}" width="${W}" height="${HH}" rx="10"/><circle cx="${x + 20}" cy="${y + 22}" r="12" fill="var(--ink-2)"/><text x="${x + 20}" y="${y + 27}" text-anchor="middle" style="fill:var(--card);font-weight:800">${i + 1}</text>` + D.t(x + 38, y + 27, p[1], 'bl', 'start') + p[2].map((t, j) => D.t(x + 14, y + 60 + j * 26, '• ' + t, 'lb', 'start')).join('')); }).join('') +
      [0, 1, 2].map(i => `<path d="M${16 + i * 214 + W + 1} 85h15" stroke="var(--ink-2)" stroke-width="2.200" marker-end="url(#dkt)"/>`).join('') + `<path d="M756 155v48" stroke="var(--ink-2)" stroke-width="2.200" marker-end="url(#dkt)"/>` + [0, 1, 2].map(i => `<path d="M${16 + (3 - i) * 214 - 1} 275h-15" stroke="var(--ink-2)" stroke-width="2.200" marker-end="url(#dkt)"/>`).join('');
    return ETO.fig({ id: 'dktime', title: 'Timeline of a docking for the ETO (typical)', w: 870, h: 360, minw: 700, svg: s, keys: {
      m3: ['3 months before', 'Walk through the ship with the docking list. What can only be done in dock or with a dead ship? Order spares with long delivery now: transducer, seal kit, slip ring brushes, breaker parts.'],
      m1: ['1 month before', 'Write the load list. Take photos and insulation values of everything that will be opened. Confirm the dates of makers’ service people.'],
      w1: ['1 week before', 'Run the emergency generator with load. Test the interlock of the shore breaker. Prepare signs, locks, labels, temporary lamps.'],
      d0: ['Dock is pumped dry', 'Sea water is leaving. Before the suctions run dry: earth cable, shore power, generators off, underwater equipment off and locked.'],
      in: ['In dock', 'Underwater jobs first, because the flooding date does not move. Then switchboard and motors. A daily round with the yard foreman.'],
      bf: ['Before flooding', 'What is not tested now is tested with the ship in the water, when repair is ten times harder.'],
      fl: ['Afloat', 'Leak check first. Then sea water systems, own generators, shore power off.'], st: ['Sea trial', 'Prove that everything works together again. Compare with the values from before the docking.'] } }); };

  // ---------- 4 tests before flooding ----------
  const F4 = () => { const D = ETO.D, WT = 'color-mix(in srgb,#38bdf8 45%,transparent)';
    const w = (v, y) => `<g data-v="${v}"><rect x="66" y="${y}" width="778" height="${330 - y}" fill="${WT}"/><path d="M66 ${y}H844" stroke="#0284c7" stroke-width="2.400"/></g>`;
    const body = ship() + rud + prop + thr + `<rect x="256" y="262" width="34" height="28" fill="${STL}" stroke="var(--ink-2)" stroke-width="1.8"/><path d="M548 290v-12h20v12zM636 290v-12h20v12z" fill="${G}" stroke="var(--ink-2)" stroke-width="1.6"/><ellipse cx="370" cy="262" rx="24" ry="7" fill="${AM}" stroke="var(--ink-2)" stroke-width="1.6"/>`;
    const ring = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="4"/>`;
    const cable = `<path d="M42 118Q42 40 180 34T315 146" fill="none" stroke="${G}" stroke-width="4"/><rect x="300" y="146" width="30" height="30" rx="3" fill="${G}" stroke="var(--ink-2)" stroke-width="1.8"/>`, ear = `<path d="M806 214Q836 214 836 170T866 124" fill="none" stroke="#65a30d" stroke-width="4"/>`;
    const run = `<path d="M190 60q-10-10 0-20t0-20" fill="none" stroke="var(--mut)" stroke-width="4" stroke-linecap="round"/>`; const all = body;
    const s = dock(346) + D.hs('bl', blocks) + D.hs('sh', `<g data-v="on">${all}${ear}</g><g data-v="sp">${cable}</g><g data-v="up"><g transform="translate(0 -16)">${all}${run}</g></g>`) + D.hs('wa', w('w1', 298) + w('w2', 246) + w('w3', 212)) +
      `<g data-v="r1">${ring(724, 262, 24, BL)}${ring(136, 266, 30, BL)}${ring(600, 284, 66, 'none')}</g><g data-v="r2">${ring(273, 276, 27, AM)}${ring(370, 262, 30, AM)}${ring(558, 284, 18, AM)}${ring(646, 284, 18, AM)}</g><g data-v="r3">${ring(273, 276, 27, RD)}${ring(558, 284, 18, RD)}${ring(646, 284, 18, RD)}${ring(724, 262, 24, RD)}${ring(136, 266, 30, RD)}</g><g data-v="r4">${run}</g>` +
      `<g data-v="t1">${D.t(480, 130, 'test everything that needs no water', 'bl')}</g><g data-v="t2">${D.t(480, 130, 'openings closed, covers off, signed', 'bl')}</g><g data-v="t3">${D.t(480, 130, 'nobody left in the dock', 'bl')}</g><g data-v="t4">${D.t(480, 130, 'stop the water, look for leaks', 'bl')}</g><g data-v="t5">${D.t(480, 130, 'sea water in, own generator on, shore power off', 'bl')}</g><g data-v="t6">${D.t(480, 130, 'afloat: test with water', 'bl')}</g>`;
    return ETO.fig({ id: 'dkflood', title: 'From the last tests to the ship afloat', w: 910, h: 352, minw: 700, svg: s,
      steps: [
        { t: 'Tests without water', d: 'Rudder, thruster direction and pitch, all with nobody near and only as long as the maker allows without water. Insulation of every motor that was opened. Bilge alarms and bilge pumps. Remote valves.', show: ['on', 'sp', 'r1', 't1'] },
        { t: 'Close and sign', d: 'Sea chests, transducers, ICCP anodes and reference cells: covers and tape off, glands tight. Staging and tools away. Walk under the ship with the bridge, the engineer and the yard. Everybody signs for the own part.', show: ['on', 'sp', 'r2', 't2'] },
        { t: 'The water comes in', d: 'Dock clear of people. Yard cables for welding and light out of the dock. Persons with radio stand at every sea valve, transducer and thruster room.', show: ['on', 'sp', 'w1', 't3'] },
        { t: 'Stop at the openings', d: 'When the openings are under water the yard stops filling. Look at every sea valve, transducer gland, thruster seal and shaft seal. One leak: pump out and repair. This is the last cheap moment.', show: ['on', 'sp', 'w2', 'r3', 't4'] },
        { t: 'Own power', d: 'Open the sea valves one by one, vent the pumps, start sea water cooling, start a generator. Change over with a short blackout or as your ship allows. Shore cable off, then the hull earth.', show: ['on', 'w2', 'r4', 't5'] },
        { t: 'Afloat', d: 'Second leak check when the ship floats. Then ICCP and MGPS on, speed log and echo sounder on, short test of thrusters and steering before the tugs let go.', show: ['up', 'w3', 't6'] }],
      keys: { bl: ['Blocks', 'The ship stands here. The places under the blocks could not be painted and not be inspected.'], sh: ['Ship', 'Blue rings: test. Orange rings: close and uncover. Red rings: look for leaks.'], wa: ['Dock water', 'It rises slowly. The dock master can stop it at any time. Ask before what the signal is.'] } }); };

  const S = [
    ['plan', '🗓️', 'Planning & job list', () =>
      `<p>A docking is short and expensive. Most electrical trouble in dock starts because something was not planned, not because something was difficult.</p>` + F3() +
      H('Four lists') + TB(['List', 'What goes in'], [
        ['<b>Only in dock</b>', 'Transducers, ICCP and MGPS anodes, thruster seals, shaft earthing, sea valve actuators'],
        ['<b>Only with a dead ship</b>', 'Busbar joints, bus-tie, incoming breakers, main transformer'],
        ['<b>Easier in dock</b>', 'Generator overhaul, big motors to the workshop, cable work, navigation lights, cranes'],
        ['<b>Do not do in dock</b>', 'Anything you can do at sea. Your time is the smallest thing in the yard']]) +
      H('For every job write down') + L(['Place, drawing number, photo.', 'Who does it: crew, yard or maker.', 'What must be isolated, and what is dead because of it.', 'Spares, crane, staging, light.', 'How it is tested, and who signs.']) +
      H('Ask the yard early') + OL(['Voltage, frequency and amperes of the shore supply. One connection or two?', 'Plug or open cable ends? Length of cable?', 'Is the neutral of the yard earthed?', 'Cooling water or fire water from the shore?', 'Who may switch the yard breaker at night?', 'Permit system: whose permit is used, and does it have a lock-out rule for electricity?']) +
      `<p>The last question is not a detail. On one vessel in dry dock the yard permit was used, and it had <b>no electrical lock-out rule</b>. An electrician was burnt (${X('i1', 'IMCA SF 26/21')}).</p>` + NOTE
    ],
    ['spares', '📦', 'Spares & preparation', () =>
      TB(['Part', 'Why in dock'], [
        ['Transducer with seal kit', 'Cannot be changed afloat on many ships'], ['ICCP reference cell, anode', 'As above'], ['MGPS anodes, gaskets, cable', 'Changed at every docking'],
        ['Thruster: leak sensor, slip ring brushes', 'The unit is open and dry'], ['Shaft earthing brushes', 'The shaft is not turning'], ['Bearings for sea water pump motors', 'The pumps can stop'],
        ['Limit switches, solenoid valves', 'For the sea valve actuators'], ['Temporary lamps, cables, labels', 'You will lend many. Few come back']]) +
      H('Take home before the ship stops') + L([
        '<b>Insulation values</b> of all motors and generators, warm. You need them for comparison.',
        '<b>Photos</b> of every terminal box before it is opened.',
        '<b>Settings</b> of breakers, relays, drives. Backup of PLC, PMS, DP and drive parameters. A long time without power can empty a memory battery.',
        '<b>Running values:</b> current of thrusters and pumps, shaft voltage, ICCP current and millivolts.',
        '<b>Alarm list</b> of the last day. Old alarms will otherwise be new alarms after the docking.']) +
      H('Tools') + L(['Two insulation testers, two voltage testers, phase order tester.', 'Locks, tags, one key box for the docking.', 'Heat gun, dryer or lamps for wet motors.', 'Torque wrench, thermal camera.', 'Number rings and coloured tape for cables.']) +
      `<p>How to store parts and backups: ${A('maintenance.html', 'Preventive Maintenance &amp; Spares')}.</p>` + NOTE
    ],
    ['arrive', '⚓', 'Arriving in the dock', () =>
      `<p>When the dock is pumped out, the ship loses three things: <b>sea water cooling</b>, the <b>earth through the water</b>, and the <b>water around its sensors</b>.</p>` +
      H('In this order') + OL([
        'Emergency generator: tested, fuel full, on auto.',
        'Loads down to what the shore can carry. Big motors locked out.',
        'Speed log, echo sounder and sonar <b>off</b>. They should not transmit in air for long.',
        'ICCP and MGPS <b>off and locked</b>. People will touch the anodes.',
        'Thrusters, steering gear, turning gear: off, locked, sign at every control place.',
        'Hull earth cable on. Then the shore cable.',
        'Take shore power while the generators still have cooling water. Never wait until the suction runs dry.',
        'Stop the generators. PMS to manual, generator breakers open and locked.',
        'Heaters in generators, motors and switchboards <b>on</b>.',
        'Walk round: what is hot, what is silent, what alarms?']) +
      H('Systems that need sea water') + TB(['System', 'In dock'], [
        ['Main and auxiliary engines', 'Stopped. Preheating can stay on, if the shore can carry it'], ['Air conditioning, refrigeration', 'Need temporary cooling water or rented units'], ['Fresh water maker', 'Off'],
        ['Drives with water cooling', 'Off, or on the closed circuit only'], ['Fire pumps', 'No suction. The yard must connect fire water'], ['Hydraulic power units', 'Watch the oil temperature']]) +
      `<p>Fire water, emergency exits and alarm signal must be agreed with the yard <b>before</b> the first spark flies.</p>` + NOTE
    ],
    ['shore', '🔌', 'Shore power & hull earthing', () =>
      F2() + H('Hull earth first') + `<p>On the blocks the hull is not in water. Without an earth cable a fault can put the whole hull under voltage. American rules say: the vessel is <b>grounded before</b> shore power is connected, every circuit has protection not larger than its cable, and a qualified person has looked at the circuits (${X('os', '29 CFR 1915.83')}, search only).</p>` +
      H('How much can we take? Example, calculated') + L([
        'Shore breaker 400 A at 440 V: 1.732 × 440 × 400 = <b>305 kVA</b>.', 'At power factor 0.8 that is <b>244 kW</b>.', 'Stay at about 80 %: <b>195 kW</b> for the whole ship.', 'A 45 kW pump started direct takes about 6 times its current. That can trip the shore breaker, although the kW look small.']) +
      `<p>Your own numbers: ${A('plant.html', 'Power Plant &amp; Load Balance')}.</p>` +
      H('60 Hz ship on a 50 Hz yard') + TB(['Supply', 'V ÷ Hz (calculated)', 'What happens'], [
        ['440 V 60 Hz', '7.3', 'Normal'], ['380 V 50 Hz', '7.6', 'Nearly the same magnetism. Motors turn at 83 % speed. Pumps and fans give less'], ['440 V 50 Hz', '8.8', '20 % too much magnetism. Motors and transformers get hot. <b>Do not</b>']]) +
      `<p>Lamps, heaters and most electronic supplies do not mind. Clocks, some UPS units and transformers do. Look at each name plate.</p>` +
      H('Connect') + OL([
        'Yard breaker open and locked. Shore breaker on board open.', 'Prove the cable dead. Look at it over the whole length.', 'Earth cable, then phases. Tight, supported, dry, fenced.', 'Insulation test of the cable.',
        'Yard closes its breaker. On board read <b>voltage, frequency, phase order</b>.', 'Tell everybody. Generator breaker open: short blackout. Shore breaker closed.', 'First load: one small pump. <b>Does it turn the right way?</b>', 'Add loads slowly. Watch the ampere meter.', 'After one hour: feel or measure the temperature of plugs and lugs. Again after the first evening.']) +
      `<p>IMO wrote guidelines for shore power (${IMO}). They do <b>not</b> cover docking periods, but their checks are good practice: named person in charge on both sides, visual inspection, no earth fault, voltage and frequency, phase order, hull bonding, test of the emergency stop.</p>` +
      `<p>See the parts: ${A('shorebox3d.html', 'Shore Connection Box 3D Model')}. High-voltage shore power: ${A('hybrid.html', 'Hybrid Power, Batteries &amp; Shore Power')}.</p>` +
      H('Disconnect') + `<p>Own generator ready. Ship’s shore breaker open, yard breaker open and locked, cable proved dead, phases off, <b>earth cable last</b>.</p>` + NOTE
    ],
    ['black', '🔦', 'Blackout & emergency power', () =>
      `<p>In dock a blackout is normal: a digger cuts the cable, the yard has a fault, somebody switches the wrong breaker. The difference: <b>your generators cannot help</b>.</p>` +
      H('Before the first night') + L([
        'Emergency generator starts by itself when shore power fails. <b>Test it on the first day in dock.</b>', 'Its room is open to the air, nobody has covered the louvres with plastic, no paint work next to it.', 'Fuel for some days, not only for the rule.',
        'Torches at the gangway, in the engine room and in each cabin.', 'Emergency light on all escape ways, also where the yard has taken down ceilings.', 'UPS batteries are healthy. Many UPS alarms are ignored in dock.']) +
      H('If the emergency generator is itself in overhaul') + L(['Never at the same time as the emergency switchboard and the fire alarm.', 'Rent a small generator, or a second supply from the yard to the emergency board.', 'Tell the master, the yard and, if the rules ask for it, class.']) +
      H('Fire alarm and CO₂') + L([
        'Yard work makes dust and smoke. Isolate only the <b>loop section where work goes on</b>, for the hours of the work, and write it on the board.', 'Every evening: all sections back.',
        'CO₂ system: main valve secured against release while people work in the space, and put back at once when they leave. The chief engineer or master decides.', 'Fire rounds when nobody works, also at night.']) +
      `<p>The dive support vessel <b>Iron Maiden</b> burnt at a yard in 2020. The fire alarm was switched off for the work, shore power stayed on, nobody was on board and there were no rounds (${X('ir', 'NTSB')}).</p>` +
      H('When it goes dark') + OL(['Count the people. Are they safe, is anybody in a lift or tank?', 'Is the emergency generator running? Fire alarm alive?', 'Ship’s shore breaker <b>open</b>. It must not close by itself.', 'Call the yard. Never close the yard breaker yourself.', 'Before power comes back: voltage, frequency and <b>phase order again</b>. The yard may have changed a cable.', 'Close, small load first.']) +
      `<p>${A('emergency.html', 'Emergency First Actions')}</p>` + NOTE
    ],
    ['safe', '🦺', 'Permits & shipyard workers', () =>
      `<p>In dock there can be ten times more people on board than usual. They do not know your ship. <b>Your locks must be stronger than their hurry.</b></p>` +
      H('Rules that work') + OL([
        '<b>One</b> person of the ship is responsible for electrical isolation. The yard electrician comes to this person.', 'Agree on one permit system. If the yard permit has no lock-out, add yours.', 'Every worker has an own lock. Nobody removes the lock of somebody else.', 'A selector switch on “off” or “manual” is <b>not</b> isolation. Rack out, take the fuses, lock.', 'Prove dead <b>at the place of work</b>, and again after each break.', 'Show the yard people what stays <b>live</b> in their area. Mark it with tape.', 'Cables that are taken down: end cap, label at both ends, and dead at the supply. Tape is not an end cap.']) +
      H('Welding') + L([
        'The return cable goes <b>to the piece that is welded</b>, as near as possible to the weld. Never to a rail, a pipe or simply “the hull” (' + X('wi', 'Wilhelmsen') + ').', 'It carries as much current as the welding cable. Clamped somewhere on the hull, it makes the steel around the welder live. In wet clothes that can kill.', 'The current also looks for its own way: motor bearings, wire ropes, pipes, protective earth wires (' + X('tw', 'TWI') + ', search only).',
        'Before welding near electronics: switch off, unplug sensors and controllers near the weld. Ask the maker for engines with electronic control.', 'Welding on the shaft line, thruster or rudder: earthing brushes do <b>not</b> replace the return cable.', 'Cables behind the bulkhead burn too. Look on the other side, put a fire guard there.']) +
      H('Yard cables on deck') + L(['Hung up, not through doors that must close, not through water.', 'Residual current device in every yard board. In one case there was none, a cable was damaged, it had rained: the welder could not let go of 380 V (' + X('i2', 'IMCA SF 10/21') + ').', 'You may stop any cable or tool on your ship. Cut the plug off, then talk.']) +
      `<p>Isolation step by step: ${A('safety.html', 'Electrical Safety &amp; Isolation')}. Live boards: ${A('arcflash.html', 'Arc Flash')}. Tanks and thruster rooms: ${A('gasentry.html', 'Gas Detectors &amp; Enclosed Space Entry')}.</p>` + NOTE
    ],
    ['under', '🌊', 'Underwater equipment', () =>
      F1() + TB(['Equipment', 'Do in dock', 'Before flooding'], [
        ['<b>Echo sounder, speed log</b>', 'Clean with soft tools. Look at face, seal, gland. Insulation and resistance of the cable as the maker says', 'Tape off, face clean, right paint or none'],
        ['<b>ICCP</b>', 'Anodes, shield and reference cells: photo, resistance, cable to earth', 'Masking off. Do not paint anode or cell'],
        ['<b>MGPS</b>', 'New anodes, each cable measured and labelled', 'Gland tight. On after sea water flows'],
        ['<b>Shaft earthing</b>', 'Clean ring, new brushes, check millivolt meter', 'Brush touches, cover closed'],
        ['<b>Tunnel thruster</b>', 'Motor insulation, heater, oil sample, seal, anodes, blades', 'Oil level, tunnel empty, grids tight'],
        ['<b>Azimuth thruster, pod</b>', 'As above, and slip rings, leak and bilge sensors, steering angle', 'Leak alarm tested, angle right'],
        ['<b>Pitch propeller</b>', 'Pitch scale against feedback signal, zero pitch', 'Hub tight, oil full'],
        ['<b>Sea valve actuators</b>', 'Open, close, limit switches, position lamps', 'All closed, position checked at the valve'],
        ['<b>Draught and tank sensors</b>', 'Clean opening, zero point', 'Compare with the marks when afloat']]) +
      `<p>Transducers: no high-pressure water, no sandblasting, no metal tools and no strong solvents on the face. Traditional hull paint is wrong. Use only a paint from the maker’s list, in a thin layer (${X('kb', 'Kongsberg')}, search only).</p>` +
      H('Measure before you open') + L(['Insulation low on a thruster motor? First dry it with the heater, then measure again. See ' + A('irtesting.html', 'Insulation Resistance Testing') + '.', 'Never use a high test voltage on a transducer or reference cell. Follow the manual.', 'Disconnect electronics before any insulation test.']) +
      H('Turning in air') + `<p>A thruster or propeller may run dry only as the maker allows. Seals and water-lubricated bearings can burn within minutes. Often a short jog is enough to see the direction.</p>` +
      `<p>More: ${A('cathodic.html', 'Cathodic Protection &amp; Antifouling')}, ${A('echosounder.html', 'Echo Sounder')}, ${A('speedlog.html', 'Speed Log')}, ${A('thrustertunnel.html', 'Tunnel Thrusters')}, ${A('thrusterpod.html', 'Pods &amp; Rim-Driven Thrusters')}, ${A('cpp.html', 'Controllable Pitch Propeller – CPP')}.</p>` + NOTE
    ],
    ['board', '🗄️', 'Switchboard, generators & motors', () =>
      `<p>The docking is the best chance in years to work on a <b>dead</b> main switchboard. Plan one day for it with the emergency board fed another way.</p>` +
      H('Main switchboard') + OL(['Plan the blackout with everybody. Write what stays live: shore inlet, emergency board, UPS, control voltage from outside, heaters.', 'Isolate at the yard breaker, not only at your own. Lock. Prove dead. Earth.', 'Vacuum cleaner, dry cloth, look for heat marks and tracks.', 'Busbar joints: torque as the maker says, mark each bolt.', 'Breakers: clean, grease, arc chutes, contact wear, trip test.', 'Insulation between phases and to earth, with electronics disconnected.', 'Count tools. Second person looks inside. Close.', 'Power back. Thermal camera after some hours with load.']) +
      H('Generators') + L(['Insulation and windings, bearings, exciter, terminal box, heater.', 'Protection test: overcurrent, reverse power, under and over voltage.', 'Governor and AVR: do not change settings “because the engine is open”.']) +
      H('Motors to the workshop') + L(['Label the motor <b>and</b> the cable: name, U V W, direction arrow. Photo of the links in the box.', 'Cable ends: end caps, breaker locked, sign.', 'Workshop report: insulation, winding ohms, bearing type, balance, vibration.', 'Back on board: insulation, links as on the photo, direction <b>before</b> the coupling is closed, running current.']) +
      H('Humidity is the enemy') + L(['Dock and rain make a ship wet. Heaters stay on. If the shore cannot carry them: lamps or small heaters in the largest machines.', 'Open terminal boxes and cabinets get a cover, not “until tomorrow”.', 'Grinding dust conducts. Blasting sand is hard. Close and seal fans and louvres when they work near.']) +
      `<p>${A('msb3d.html', 'Main Switchboard 3D Model')}, ${A('switchboards.html', 'Main &amp; Emergency Switchboards')}, ${A('motorguide.html', 'Electric Motors')}.</p>` + NOTE
    ],
    ['class', '🏷️', 'Class survey items', () =>
      `<p>Many dockings are also the time of the class renewal survey. The surveyor wants to see tests, not only papers. The lists below are from an <b>old edition</b> of one class (${ABS}). They show what to expect. Your class has its own current list.</p>` +
      H('Underwater parts looked at in dock') + L(['Rudder, propeller, stern bearing and seal, with clearances.', 'Thrusters.', 'Sea chests, gratings, sea and overboard valves.', 'Rubber expansion pieces in the sea water system.']) +
      H('Electrical items of the renewal survey') + TB(['Item', 'What is asked'], [
        ['Switchboards, panels', 'Fittings and connections looked at. No circuit with too large fuses'], ['Cables', 'Looked at as far as possible'], ['Generators', 'All run <b>under load</b>, also the emergency generator. Load sharing, breakers and <b>reverse power trip</b> shown'],
        ['Circuits', 'Insulation between conductors and to earth, <b>compared with earlier values</b>'], ['Motors and generators for vital use', 'Insulation measured for at least 30 seconds'], ['Electric propulsion', 'Windings clean and dry, air ducts free, cable supports, insulation log with humidity and temperature']]) +
      H('Test voltage in that edition') + TB(['Machine', 'Test voltage DC'], [['Up to 550 V AC, and DC fields', '500 V'], ['551 to 4000 V AC', '1000 V'], ['4001 V AC and more', '2500 V']]) +
      `<p>The lowest value there is “of the order of one-half to one megohm”. Modern makers want much more. A falling trend is a finding, even above the limit.</p>` +
      H('Make it easy') + L(['One table with all insulation values of the last years.', 'Test plan with times, agreed the day before.', 'Certificates and drawings of everything that was changed. New equipment has a class certificate?', 'Open findings of the last survey: closed, with photo.']) +
      `<p>${A('survey.html', 'Surveys, Audits &amp; Class')}</p>` + NOTE
    ],
    ['test', '🚿', 'Tests before flooding', () =>
      F4() + H('Test table') + TB(['Test', 'Good if'], [
        ['Motors that were opened or moved', 'Insulation written down, direction right, current normal'], ['Bilge alarms, every one, at the switch', 'Right text on the alarm system'], ['Bilge pumps', 'Run and pump'],
        ['Remote sea valves', 'Lamp, screen and valve show the same'], ['Rudder', 'Scale at the stock, bridge and local show the same, both pumps'], ['Pitch and thruster', 'Command left is left. Zero is zero'],
        ['Leak sensors in thruster and pod', 'Alarm comes'], ['Watertight doors', 'Close from the bridge, alarm sounds'], ['Emergency generator', 'Starts by itself, takes the board'], ['Fire alarm', 'All loops back, one detector tested in each work area'], ['Speed log, echo sounder', 'Self-test only. Real test afloat']]) +
      H('The question for the walk under the ship') + L(['Is every hole that was opened closed again? Count them on the list.', 'Drain plugs, inspection covers, transducers, anodes: all there?', 'No tape, no plastic, no paint on sensors.', 'No cable, hose or staging left.', 'Is the earth cable long enough when the ship lifts?']) +
      `<p><b>No signature, no water.</b> The date of the flooding is made by the yard, but the ship decides if it is ready.</p>` + NOTE
    ],
    ['trial', '🚢', 'Afloat & sea trial', () =>
      H('First hours afloat') + OL(['Second leak check: transducers, sea valves, seals. A sensor maker says: right after the boat is in the water (' + X('cm', 'Furuno') + ', search only). Again after one hour and next morning.', 'Generators: cooling, voltage, frequency, load sharing.', 'Insulation monitor: value like before the docking?', 'ICCP and MGPS on. Write current and millivolts. New paint: start as the paint maker says.', 'Shore equipment gone, shore breaker locked open.']) +
      H('First test of propulsion alongside') + L(['Stop: agree with bridge and engine room, lines doubled, gangway up, nobody near the propeller, emergency stop <b>tested first</b>.', 'Start with the smallest command.', 'Test local control first, then the bridge, then joystick and DP.']) +
      `<p>In 2011 the supply vessel <b>SBS Typhoon</b> tested a new DP system alongside in Aberdeen. When DP mode was selected, both propellers went to full ahead pitch. The ship hit two others. One of the two emergency stops did not work (${X('ty', 'MAIB')}). <b>Lesson:</b> new control system: shafts not connected, or tugs and strong lines. And test the stop first.</p>` +
      H('Sea trial') + TB(['Test', 'What to look at'], [
        ['Steering', 'Time from side to side, both pumps, change-over, local control'], ['Thrusters', 'Current and noise compared with before'], ['Blackout', 'Standby generator, sequence, thrusters and steering back'], ['Reverse power, load sharing', 'If breakers or relays were touched'],
        ['Speed log, echo sounder', 'Against GPS and chart'], ['Gyro, autopilot, nav lights', 'After all mast and bridge work'], ['Shaft voltage', 'Low with new brushes'], ['Alarms', 'Compare with the list from before'], ['Thermal pictures', 'All joints that were opened']]) +
      H('Trouble after a docking') + TB(['What you see', 'Likely reason', 'Do'], [
        ['Pump runs but gives no pressure', 'Turns backwards, two phases changed', 'Stop, check direction, change two phases'], ['Earth fault alarm after flooding', 'Water in a box or gland, wet motor', 'Switch off circuits one by one, dry'], ['Echo sounder shows no bottom', 'Tape or hull paint on the face, air under the hull, cable', 'Wait for speed, test cable, ask the diver'],
        ['ICCP current at maximum', 'Paint damage, reference cell covered or broken', 'Compare the cells, check cables'], ['Drive has lost its settings', 'Long time without power, battery empty', 'Load the backup'], ['Breaker does not close', 'Interlock, undervoltage coil, not fully racked in', 'Read the flag, check position and control voltage'], ['Many new alarms', 'Sensor not connected again, loop open', 'Compare with the list from before the docking'], ['A cable is live that nobody knows', 'Left by the yard', 'Do not touch. Trace, isolate, remove']]) +
      `<p>${A('earthfault.html', 'Earth Fault Hunting')}, ${A('troubleshoot.html', 'Troubleshooting Assistant')}. A new ship: ${A('newbuild.html', 'Newbuilding &amp; Commissioning')}.</p>` + NOTE
    ],
    ['records', '🗂️', 'Records', () =>
      `<p>In one year nobody remembers who changed what. The best time to write is the same evening.</p>` +
      TB(['Record', 'Content'], [
        ['Daily log', 'Jobs, isolations, people, problems'], ['Isolation list', 'What, where, lock number, who, on and off'], ['Insulation table', 'Before, after, temperature, humidity, test voltage'], ['Cable list', 'New, removed, moved. Both ends'],
        ['Settings', 'Old and new, date, reason'], ['Yard and maker reports', 'Checked by you <b>before</b> you sign'], ['Photos', 'Before, during, after, with a label in the picture'], ['Drawings', 'Red pen on the ship’s copy, then to the company'], ['Spares used', 'Order new ones now'], ['Next docking', 'What was missing, what took too long']]) +
      H('When you sign for a yard job') + L(['You have seen it work.', 'The old cables are gone or made safe at both ends.', 'The place is clean, covers are closed, glands are tight.', 'Fire seals in bulkheads are closed again.', 'Certificates and drawings are in your hand.']) +
      `<p>On one vessel a cable was left energised with 220 V, open ends and a wrong label. A worker touched it <b>nearly a year</b> later. After that the crew searched the ship and found ten more loose cables (${X('i4', 'IMCA SF 12/25')}). Do this search before the yard people leave.</p>` + NOTE
    ],
    ['cases', '📰', 'Real accidents', () =>
      H('690 V busbar in dry dock') + L(['An electrician of another company tested the insulation of a busbar.', 'A bus-tie breaker was not racked out, only its switch was on “off”.', 'During lunch the switch was moved to “auto”. The PMS closed the breaker.', 'Flash burn to the hand.', '<b>Lesson:</b> rack out, lock, prove dead again after lunch.']) + `<p>${X('i1', 'IMCA SF 26/21')}</p>` +
      H('380 V welding cable') + L(['A yard welder pulled an extension cable through pools of water on deck.', 'The cable was damaged, the plug was broken, the gloves were wet, and there was no residual current device.', 'The welder could not let go. A colleague kicked the person free from the cable.', '<b>Lesson:</b> look at every cable every morning. RCD in every yard board.']) + `<p>${X('i2', 'IMCA SF 10/21')}</p>` +
      H('Alpena, 2015, fire in dry dock') + L(['Fire in the electrical control room aft. More than 80 firefighters.', 'Probable cause: a fault in the wiring to the aft anchor winch. The cable was melted over 3 to 4.5 metres.', 'Its insulation was old and rotten on the open deck. In the control room, wires went through sheet metal with sharp edges.', 'Welding on board had nothing to do with it.', '<b>Lesson:</b> old deck cables belong on the docking list. Lock out what you do not need.']) + `<p>${X('al', 'NTSB MAB-16/20')}. 10 to 15 feet in the report.</p>` +
      H('Iron Maiden, 2020, fire at a yard') + L(['Fire at night in the generator room. Nobody on board.', 'It began at the bulkhead with battery charger and alarm panel. An electrical short could not be excluded. The cause stayed open.', 'Fire alarm switched off for the work, shore power on, no rounds.', '<b>Lesson:</b> fire alarm back every evening, rounds at night, only needed circuits live.']) + `<p>${X('ir', 'NTSB MAB-21/11')}</p>` +
      H('Two cables that were forgotten') + L(['After a long docking a flood light had been removed. Its cable stayed live, wrapped in tape. A crew member saw smoke and sparks at the bulkhead (' + X('i3', 'IMCA SF 05/13') + ').', 'During demobilisation a worker took the lock off in the control room. The loose cable at the other end became live at 440 V. When a colleague moved it, it flashed close to the hand (' + X('i5', 'IMCA SF 06/12') + ').', '<b>Lesson:</b> who takes off a lock must first know the other end.']) + NOTE
    ],
    ['check', '📋', 'Checklists', () =>
      H('Before docking') + TB(['Check', 'Done if'], [['Job list with test and signature', 'Agreed with chief engineer and yard'], ['Shore supply', 'V, Hz, A, plug, neutral known in writing'], ['Load list', 'Below 80 % of the shore breaker'], ['Interlock, phase order lamp', 'Tested'], ['Emergency generator', 'With load, needs no sea water'], ['Backups, photos, insulation values', 'Copied off the ship too'], ['Spares, locks, tools', 'On board']]) +
      H('Every day in dock') + TB(['Check', 'Good if'], [['Hull earth cable', 'Bolted, not damaged'], ['Shore cable, plugs', 'Cool, dry, no tension'], ['Shore current', 'Below limit in all phases'], ['Insulation monitor', 'Like yesterday'], ['Locks and list', 'Agree'], ['Yard cables', 'Hung up, whole, through no fire door'], ['Heaters in idle machines', 'Warm'], ['Fire alarm in the evening', 'All loops on'], ['Night rounds', 'Name on the list']]) +
      H('Before flooding') + TB(['Check', 'Good if'], [['Holes in the hull', 'Same number opened and closed'], ['Transducers, cells, anodes', 'Free of tape and paint'], ['Bilge alarms and pumps', 'All tested'], ['Rudder, thruster, pitch', 'Direction and zero right'], ['Yard cables', 'Out of the dock'], ['People with radio', 'At every opening']]) +
      H('Before leaving the yard') + TB(['Check', 'Good if'], [['Blackout test', 'Passed'], ['Loose cables', 'Searched, none live'], ['Settings', 'As on the list'], ['Drawings', 'Changed'], ['Class items', 'Signed'], ['Borrowed lamps, tools, keys', 'Back']]) + NOTE
    ],
    ['refs', '🔗', 'References', () => sourceList(SRC) + '<p>“Search only”: the page was not opened, or the site refused it. These points come from the text shown by the search engine.</p>' + NOTE]
  ];
  ETO.page({
    title: 'Electrical Work in Dry Dock (Guide)', icon: '🛳️', accent: '#0369a1',
    subtitle: 'Dry docking for the ETO: planning and job list, arriving in dock, shore power and hull earthing, emergency power, shipyard workers, underwater equipment, switchboard and motors, class items, tests before flooding, sea trial, records and real accidents.',
    refs: ['IMO MSC.1/Circ.1675', 'ABS survey rules (2007 edition)', '29 CFR 1915.83', 'IMCA safety flashes', 'NTSB MAB-16/20'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
