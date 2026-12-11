(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const X = (u, t) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}&nbsp;↗</a>`;
  const NOTE = '<p>Knowledge guide for ETOs. Reefer sockets carry 440 V class voltages on open deck and in holds: isolate, lock and prove dead before touching a socket, plug or cable. Work inside a reefer unit follows the maker’s manual and the carrier’s instructions. Your class rules, the ship’s drawings and the maker’s manuals govern.</p>';
  const GP = '<p class="muted"><b>General practice:</b> the points in this list are common practice, not taken from one rule or maker’s manual – your ship’s drawings and manuals govern.</p>';
  const TL = 'Türk Loydu RCP rules (2025)';
  const RED = '#dc2626', GRN = '#16a34a', AMB = '#d97706', BLU = '#2563eb';
  const ln = (pts, c = 'var(--ink-2)', w = 2.2, dash = '') => `<polyline points="${pts}" fill="none" stroke="${c}" stroke-width="${w}" ${dash ? 'stroke-dasharray="6 4"' : ''}/>`;
  const ac = (pts, c = 'var(--ink-2)', dash = '', w = 2.2) => `<polyline points="${pts}" fill="none" stroke="${c}" style="color:${c}" stroke-width="${w}" ${dash ? 'stroke-dasharray="6 4"' : ''} marker-end="url(#ah)"/>`;

  // ---------- Figure 1: reefer power distribution (tap) ----------
  const F1 = () => { const D = ETO.D;
    let s = D.box(20, 40, 130, 50, 'Main switchboard', '440 V bus', 'ms') +
      D.w('150,65 190,65') + D.box(190, 40, 130, 50, 'Transformer', 'reefer, isolating', 'tr') +
      D.w('320,65 360,65 360,40 400,40') + D.w('360,65 360,150 400,150') + D.dot(360, 65) +
      D.box(400, 16, 140, 48, 'Reefer board 1', 'deck bay', 'db') + D.box(400, 126, 140, 48, 'Reefer board 2', 'hold', 'db2') +
      D.w('255,90 255,120') + D.box(205, 120, 100, 40, 'Insulation', 'monitor', 'im') +
      D.w('540,40 580,40') + D.box(580, 16, 150, 48, 'Final circuit', '≤ 10 sockets', 'fc') +
      D.w('655,64 655,86') + D.box(580, 86, 150, 42, 'Group switch', '+ warning sign', 'gs') +
      D.w('655,128 655,150') + D.hs('sk', `<rect class="sym" x="630" y="150" width="50" height="30" rx="6"/>`) + D.t(655, 170, 'socket', 'bs') +
      D.w('655,180 655,202') + D.box(600, 202, 110, 44, 'Plug + cable', '32 A 3P+E', 'pl') +
      D.w('655,246 655,268') + D.box(590, 268, 130, 44, 'Reefer unit', 'on the container', 'ru') +
      D.w('470,174 470,214') + D.t(470, 232, 'to hold final circuits', 'bs') + D.t(470, 248, '(same chain)', 'bs');
    return ETO.fig({ id: 'rpd', title: 'Reefer power distribution – switchboard to container (typical arrangement)', w: 750, h: 324, minw: 620, svg: s,
      keys: {
        ms: ['Main switchboard', 'Feeds the reefer system. Türk Loydu RCP rules treat reefer sockets and their hold fans as secondary essential equipment (E.4.1).'],
        tr: ['Reefer transformer', `The supply to the reefer sockets should be galvanically isolated from the ship mains, so an insulation fault in a container does not affect the main system (${TL} E.4.8). Some older ships feed reefers straight from the main bus – then a reefer earth fault shows as an earth on the main bus (practice reported by marine engineers).`],
        im: ['Insulation monitor', 'Watches the insulation of the isolated reefer network and alarms on an earth fault (general practice on isolated systems – see the Earth Fault guide).'],
        db: ['Reefer distribution board', `Sub-distribution boards are fed independently of each other, so one failure takes out as few reefers as possible (${TL} E.4.6). Supply to each board is indicated locally, and its failure is alarmed – one common alarm per board is enough (E.5.1, E.5.3).`],
        db2: ['Reefer board – hold', 'Same rules as the deck boards. Hold reefers also need the hold ventilation fans running – those fan boards are also fed independently (E.4.7).'],
        fc: ['Final circuit', `No more than 10 container sockets on one final circuit (${TL} E.4.6). Each circuit has its own breaker or fuses in the board.`],
        sk: ['Reefer socket', 'IEC 60309-2 socket, 32 A, 380–440 V, 3 poles + earth with the earth contact at the 3 o’clock position (maker catalogues, e.g. MENNEKES and Bals). Usually IP67 when closed.'],
        pl: ['Plug and cable', 'The container’s own cable and plug. Check for crushed cable, a cracked plug and a missing cap before plugging in.'],
        ru: ['Reefer unit', 'The refrigeration machine built into the container end – see the refrigeration cycle drawing.'],
        gs: ['Group switch and sign', 'US rule: a switch near each group of reefer receptacles that cuts the power to all of them, with a sign to open the switch before connecting or disconnecting cables (46 CFR 111.79-15, one of its alternatives).'] } }); };

  // ---------- Figure 2: refrigeration cycle (stepper) ----------
  const F2 = () => { const D = ETO.D;
    let s = D.box(300, 24, 150, 50, 'Compressor', 'electric motor', 'cp', 'p1') +
      D.box(560, 130, 150, 50, 'Condenser', 'fan, to outside air', 'cd', 'p2') +
      D.box(300, 236, 150, 50, 'Expansion valve', 'metering', 'ev', 'p3') +
      D.box(40, 130, 150, 50, 'Evaporator', 'fan, cargo air', 'evp', 'p4') +
      ac('450,49 635,49 635,130', RED) + ac('635,180 635,261 450,261', AMB) + ac('300,261 170,261 170,180', BLU) + ac('115,130 115,49 300,49', BLU) +
      D.t(540, 40, 'hot gas', 'bs') + D.t(540, 252, 'liquid', 'bs') + D.t(235, 252, 'cold liquid + gas', 'bs') + D.t(210, 40, 'cool gas', 'bs') +
      `<g data-v="d">${D.w('85,180 85,200')}${D.box(20, 200, 130, 30, 'Defrost heaters', '', 'df', '', 'red')}</g>` +
      `<g data-v="a">${ac('190,155 262,155', GRN)}${D.t(226, 146, 'cargo air', 'bs')}</g>`;
    return ETO.fig({ id: 'rrc', title: 'Reefer refrigeration cycle – how the unit makes cold (vapour compression)', w: 750, h: 300, minw: 620, svg: s,
      steps: [
        { t: 'Compression', live: ['p1'], d: 'The compressor raises the pressure and temperature of the refrigerant gas. It is the biggest electrical load in the unit.' },
        { t: 'Condensing', live: ['p2'], d: 'The hot gas gives its heat to outside air (condenser fan) – or to ship’s cooling water on units with a water-cooled condenser – and becomes liquid. In a hold, this heat must be carried away by the hold ventilation.' },
        { t: 'Expansion', live: ['p3'], d: 'The expansion valve drops the pressure; the liquid becomes very cold.' },
        { t: 'Evaporation – cooling the cargo', live: ['p4'], show: ['a'], d: 'In the evaporator the refrigerant boils and takes heat from the cargo air, which the evaporator fans blow through the container. The controller holds the set point: in chilled (perishable) mode it controls on the supply-air probe, in frozen mode on the return-air probe (Carrier PrimeLINE manual).' },
        { t: 'Defrost', show: ['d'], d: 'Ice builds up on the evaporator. The controller stops cooling and switches on electric defrost heaters until the coil is clear (Carrier manuals show a DEFROST indicator for this). An earth fault in a defrost heater is a common cause of reefer earth faults (practice reported by marine engineers).' }],
      keys: {
        cp: ['Compressor', 'Driven by a 3-phase motor from the reefer socket supply.'],
        cd: ['Condenser', 'Rejects the heat. Air-cooled on most units; water-cooled options use the ship’s cooling water system.'],
        ev: ['Expansion valve', 'Meters refrigerant into the evaporator.'],
        evp: ['Evaporator', 'Cools the air circulated through the cargo.'],
        df: ['Defrost heaters', 'Electric heaters on the evaporator coil, used during defrost.'] } }); };

  // ---------- Figure 3: reefer load and load shedding (stepper) ----------
  const F3 = () => { const D = ETO.D;
    const gen = (x, k, p, lab) => D.box(x, 20, 110, 46, lab, 'online', k, p);
    let s = gen(40, 'g1', 'p1 p2 p3 p4', 'DG 1') + gen(170, 'g2', 'p1', 'DG 2') + gen(300, 'g3', 'p1 p2 p3 p4', 'DG 3') +
      `<g data-v="x"><path d="M180 26l90 34M270 26l-90 34" stroke="${RED}" stroke-width="3"/></g>` +
      D.w('95,66 95,100') + D.w('225,66 225,100') + D.w('355,66 355,100') + D.bus(40, 700, 100, 'p1 p2 p3 p4') + D.t(700, 92, 'main bus', 'lb', 'end') +
      D.w('470,100 470,140') + D.w('560,100 560,140') + D.w('650,100 650,140') +
      D.box(420, 140, 100, 46, 'Group A', 'reefers', 'ra', 'p1 p2 p3 p4') + D.box(510, 200, 100, 46, 'Group B', 'reefers', 'rb', 'p1 p2') + D.box(600, 140, 100, 46, 'Group C', 'reefers', 'rc', 'p1 p2 p4') +
      D.w('560,140 560,200') +
      D.box(40, 160, 160, 46, 'PMS', 'load monitoring', 'pm') + D.w('200,183 420,163', '', 'dsh') +
      `<g data-v="sh">${D.t(650, 214, 'shed', 'lb')}</g>` + `<g data-v="sb">${D.t(560, 264, 'shed', 'lb')}</g>` + `<g data-v="nx">${D.t(560, 264, 'restarts next', 'lb')}</g>`;
    return ETO.fig({ id: 'rls', title: 'Reefer load and load shedding – what the PMS does when power is short (typical)', w: 740, h: 280, minw: 620, svg: s,
      steps: [
        { t: 'Normal – all groups on', live: ['p1'], d: `Three generators online carry the ship and all reefer groups. Class sizing (${TL} E.4.3, E.4.4): with any one generator out of order, the rest must still supply sea-going load and all certified reefer sockets with their hold fans; all generators together must cover reefers and hold fans on top of manoeuvring load.` },
        { t: 'Generator trips – overload', live: ['p2'], show: ['x'], d: 'DG 2 trips (crossed out, grey). The remaining sets are now overloaded. The PMS starts the standby set and, if the load is still too high, trips non-essential and then less important loads to keep the bus alive (see the PMS guide).' },
        { t: 'Reefer group shed', live: ['p3'], show: ['x', 'sh', 'sb'], d: 'On many ships the PMS sheds reefer groups in stages when the bus is overloaded (general practice – reefers are secondary essential under the RCP rules, so check the shedding list and its order in your PMS settings). A loaded reefer holds its temperature for a while without power, but not for long – restore it quickly.' },
        { t: 'Gradual restart', live: ['p4'], show: ['x', 'nx'], d: `When power is back, reefers are restarted step by step, not all at once: thousands of compressors starting together would overload the generators again. Gradual restart after a blackout should be possible from a central location, dependent on available power (${TL} E.4.9).` }],
      keys: {
        g1: ['Diesel generator', 'Sized with the reefer load in mind – see Class sizing in step 1.'], g2: ['Diesel generator 2', 'The set that trips in this example.'], g3: ['Diesel generator 3', 'Takes extra load after the trip.'],
        ra: ['Reefer group A', 'Kept on to the last.'], rb: ['Reefer group B', 'Shed with group C in this example, and restarted after it.'], rc: ['Reefer group C', 'Shed in this example, then restarted first when power is back.'],
        pm: ['Power management system', 'Measures bus load and frequency, starts standby sets and sheds load groups (see the PMS guide).'] } }); };

  // ---------- Figure 4: remote monitoring link (tap) ----------
  const F4 = () => { const D = ETO.D;
    let s = D.box(20, 40, 140, 50, 'Reefer controller', 'set point, temps', 'rc') + D.w('160,65 200,65', '', 'dsh') +
      D.box(200, 40, 130, 50, 'Modem in unit', 'RCD', 'rm') + D.w('330,65 450,65') + D.t(390, 56, 'power cable', 'bs') + D.t(390, 86, '+ data', 'bs') +
      D.box(450, 40, 130, 50, 'Reefer board', 'power + data', 'db') + D.w('515,90 515,140', '', 'dsh') +
      D.box(450, 140, 130, 50, 'Master modem', 'at the board', 'mm') + D.w('450,165 330,165', '', 'dsh') +
      D.box(160, 140, 170, 50, 'Monitoring PC', 'control room', 'pc') + D.w('245,190 245,230', '', 'dsh') +
      D.box(160, 230, 170, 44, 'Shore / carrier', 'reports', 'sh') +
      D.w('580,65 640,65 640,230', '', 'dsh') + D.box(570, 230, 150, 44, 'Ship alarm system', 'board power fail', 'al');
    return ETO.fig({ id: 'rrm', title: 'Reefer remote monitoring – data rides on the power cable (power-line, ISO 10368)', w: 740, h: 286, minw: 620, svg: s,
      keys: {
        rc: ['Reefer controller', 'Holds the set point and reads supply / return air temperatures, alarms and logs.'],
        rm: ['Remote communication device (RCD)', 'Modem in the reefer unit. ISO 10368 sets the interfaces so monitoring systems and devices of different makers work together over the power line (ISO 10368:2006 scope). Maker modems can also change the set point, start defrost and run a pre-trip inspection remotely (Emerson RMM leaflet).'],
        db: ['Reefer distribution board', 'Carries the power – and the data superimposed on it – to every socket.'],
        mm: ['Master modem', 'Couples the data on and off the power cables at the board (master / slave power-line design, as in US patent 4,885,564).'],
        pc: ['Monitoring PC', `Shows every reefer’s temperatures and alarms. Under the Türk Loydu RCP class notation, ships designed for more than 150 reefer positions must have a remote condition monitoring system to a recognised standard such as ISO 10368 (${TL} E.5.2).`],
        sh: ['Shore / carrier', 'Reports go to the carrier; some systems add GPS and cellular tracking (Emerson RMM+).'],
        al: ['Ship alarm system', `Loss of power to the reefer boards and hold fan boards is alarmed – one common alarm per board is enough – shown locally and in a control station, integrated with the ship’s alarm system, audible and visual (${TL} E.5.3, E.5.4).`] } }); };

  const S = [
    ['overview', '🧭', 'Overview', () =>
      '<p>A container ship can carry hundreds or thousands of refrigerated containers (reefers). Each one is a small refrigeration plant on a plug. The ETO keeps the reefer power system, sockets, monitoring and alarms healthy, and works with the carrier’s reefer technicians on the units.</p>' +
      L(['Reefer power supply – transformers, boards, sockets, plugs and earth faults.', 'The reefer unit and its controller – how it makes cold, chilled and frozen modes.', 'Load and PMS – generator sizing, load shedding and restart after blackout.', 'Monitoring, alarms and fault-finding.']) +
      `<p>Related: ${A('pmsguide.html', 'Power Management')} · ${A('earthfault.html', 'Earth Fault Hunting')} · ${A('chiller.html', 'Chillers')} · ${A('safety.html', 'Electrical Safety & Isolation')}.</p>` + NOTE
    ],
    ['power', '🔌', 'Reefer power supply', () =>
      F1() +
      L([
        `<b>Class notation</b> – Türk Loydu’s RCP x/y notation, for example RCP 480/30: x = certified reefer positions (in FEU), y = % of them that may carry fruit / chilled cargo (${TL} B).`,
        '<b>Secondary essential</b> – reefer sockets and their hold fans are treated as secondary essential equipment (E.4.1).',
        '<b>Isolated supply</b> – should be galvanically isolated from the ship mains to avoid influence from insulation faults (E.4.8).',
        '<b>Independent boards</b> – sub-distribution boards for sockets and for hold fans are fed independently of each other; no more than 10 sockets per final circuit (E.4.6, E.4.7).',
        '<b>Sockets and plugs</b> – IEC 60309-2, 32 A, 380–440 V, 3P+E, earth at 3 o’clock (maker catalogues). The RCP rules also call up ISO 1496-2 for the electrical side of the containers.',
        '<b>Group switch</b> – the US rule offers a switch near each group of receptacles that disconnects them all, with a warning sign (46 CFR 111.79-15).']) +
      H('ETO checks on the reefer supply') +
      L(['Sockets: caps in place, no burn marks, no water inside; spring lid closes.', 'Cables and plugs of plugged-in containers: not crushed by lashings or hatch covers.', 'Boards: breaker states, heaters on, door seals, indication of supply (E.5.1).', 'Insulation monitor reading on the reefer network – a falling value means a fault is coming.', 'Before cargo: test each circuit and its power-fail alarm.']) + GP + NOTE
    ],
    ['unit', '❄️', 'Reefer unit & controller', () =>
      F2() +
      L([
        '<b>Vapour compression</b> – compressor, condenser, expansion valve, evaporator; fans move air through the cargo and over the condenser.',
        '<b>Chilled vs frozen</b> – Carrier manuals split the range at −10 °C (some units −5 °C): above it is the perishable (chilled) range, below it the frozen range.',
        '<b>Control probe</b> – perishable mode controls on supply air, frozen mode on return air (Carrier PrimeLINE controller manual).',
        '<b>Defrost</b> – electric heaters clear the evaporator coil; the controller shows when defrost is running.',
        '<b>Water-cooled condensers</b> – some units can reject heat into ship’s cooling water; the RCP rules then require a cooling water system with two 100 % pumps and two 60 % heat exchangers (E.2.1.3).',
        `<b>Holds</b> – air-cooled units in holds need hold ventilation, for guidance 4500 m³/h per 40′ reefer, with no more than 16 reefers per supply fan (${TL} E.1.1.1, E.1.2.2).`]) + NOTE
    ],
    ['load', '⚡', 'Load & PMS impact', () =>
      F3() +
      L([
        `<b>Power per reefer</b> – the RCP rules calculate reefer power from a cargo mix (chilled / frozen) using their power-demand diagrams. Their worked example uses 11.0 kW for a 40′ reefer at 20 % deep frozen / 80 % fruit (${TL} Annex B).`,
        '<b>Generator sizing</b> – with any one generator out of order, the rest must still supply sea-going conditions plus all certified reefer sockets and hold fans (E.4.3); all generators together must cover reefers and fans on top of manoeuvring load (E.4.4).',
        '<b>Diversity</b> – a simultaneous factor for group supply cables and transformers may be agreed case by case (E.4.5).',
        '<b>Restart</b> – gradual restart of reefers after a blackout should be possible from a central location, dependent on available power (E.4.9).',
        `<b>Shedding</b> – which reefer groups the PMS trips, and in what order, is set in the PMS (general practice). See ${A('pmsguide.html', 'Power Management')}.`]) +
      H('Derived example – how fast reefers add up') +
      '<p class="muted">Derived arithmetic, not a rule: 300 forty-foot reefers × 11.0 kW (the RCP worked-example figure) = 3300 kW – the output of several diesel generators. This is why reefer load drives how many sets run in port and at sea.</p>' + NOTE
    ],
    ['monitor', '📡', 'Monitoring, alarms & faults', () =>
      F4() +
      L([
        `<b>Remote monitoring</b> – under the Türk Loydu RCP class notation, ships designed for more than 150 reefer positions need a remote condition monitoring system to a recognised standard, e.g. ISO 10368 (${TL} E.5.2). This is one class society’s notation, not a universal rule – check your own class.`,
        '<b>Power-fail alarms</b> – loss of supply to reefer and hold fan boards is alarmed (one common alarm per board is enough), shown locally and in a control station, integrated with the ship’s alarm system (E.5.3, E.5.4).',
        '<b>Earth faults</b> – sea-water ingress is reported by marine engineers as the most common reefer fault, often ending in an earth fault; defrost heaters are a usual suspect.']) +
      H('Fault-finding – symptom → likely causes → checks') +
      TB(['Symptom', 'Likely causes', 'Checks'], [
        ['Reefer shows no power', 'Plug not fully in or not locked; circuit breaker tripped; group switch off; board supply lost', 'Check plug, breaker, group switch, board power-fail alarm'],
        ['Breaker trips when the reefer is plugged in', 'Earth fault or short in the unit or its cable – water ingress, defrost heater', 'Leave it off; tell the reefer technician; IR test the cable and unit isolated, per the maker'],
        ['Earth fault alarm on the reefer network', 'Water in a socket, plug or unit; damaged cable', '1. Watch the insulation monitor trend (when did it fall, does it follow rain, washing or defrost?). 2. Locate it with a clamp-type leakage meter on live circuits – no switching needed. 3. Only then, short planned switch-offs agreed with the cargo officer, watching cargo temperatures (see Earth Fault Hunting)'],
        ['Temperature alarm on monitoring', 'Unit fault, door open, defrost stuck, condenser not getting air', 'Read the controller alarm code with the maker’s list; check hold fans'],
        ['Several hold reefers alarm high temperature', 'Hold ventilation fan stopped or trip', 'Check the hold fan board and its alarm'],
        ['No data from one reefer', 'Modem in unit not fitted or faulty; plug contact poor', 'Check the unit has a modem; reseat the plug'],
        ['No data from a whole board', 'Master modem or its coupling at the board faulty', 'Check the master modem and its supply']]) +
      `<p>Earth faults on a reefer network: switching circuits off interrupts cargo cooling, so locate first with the insulation monitor trend and a clamp leakage meter – see ${A('earthfault.html', 'Earth Fault Hunting')}.</p>` + GP + NOTE
    ],
    ['eto', '🎓', 'What to remember', () =>
      L([
        'Reefer sockets: IEC 60309-2, 32 A, 380–440 V, 3P+E, earth at 3 o’clock.',
        'Isolated reefer network, independent boards, max 10 sockets per final circuit (RCP rules).',
        'One generator out: the rest must still carry sea-going load + all certified reefers + hold fans.',
        'Restart reefers gradually after a blackout.',
        'Türk Loydu RCP notation: more than 150 reefer positions – remote monitoring to e.g. ISO 10368 (check your own class).',
        'Chilled mode controls on supply air, frozen mode on return air.',
        `Related: ${A('pmsguide.html', 'Power Management')} · ${A('earthfault.html', 'Earth Fault Hunting')}.`]) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>Rules and references for the values and methods used here. Links open in a new tab; pages can move or change. Your class society and flag state may have their own rules.</p>' +
      `<ol class="srcs">${SRC.map(([t, u]) => `<li>${X(u, t)}</li>`).join('')}</ol>`
    ]
  ];
  const SRC = [
    ['Türk Loydu – Carriage of Refrigerated Containers on Ships (class notation RCP), January 2025', 'https://turkloydu.org/pdf-files/turk-loydu-kurallari/cilt-c/Chapter-29-Carriage-of-Refrigerated-Containers-on-Ships-2025-JAN.pdf'],
    ['46 CFR 111.79-15 – Receptacles for refrigerated containers', 'https://www.law.cornell.edu/cfr/text/46/111.79-15'],
    ['ISO 10368:2006 – Freight thermal containers – Remote condition monitoring (catalogue page)', 'https://standards.iteh.ai/catalog/standards/iso/0e6a68a5-2d76-45b6-94cd-55f90c144ca7/iso-10368-2006'],
    ['MENNEKES – Plugs and sockets for reefer containers (IEC 60309-2, earth at 3 h)', 'https://t3.lappcdn.com/fileadmin/DAM/Lapp_Ukraine/Cataloques/MENNEKES/Flyer%20MENNEKES%20ENG%202008%20for%20containers.pdf'],
    ['Bals – Reefer container plugs and sockets (32 A, 380–440 V, IP67)', 'https://www.bals.com/website/Messestand2018/pdfs/999361_Reefer_Container_Plugs_and_Sockets_web.pdf'],
    ['Carrier Transicold – PrimeLINE controller (supply / return air control, defrost indicator)', 'https://www.transcentral.carrier.com/CPGTechPubs/ops_service/t365_primeline_edge/t365_PLEDGE_Book/Microprocessor/Microprocessor.htm'],
    ['Emerson – Remote Monitoring Modem (ISO 10368 device)', 'https://climate.emerson.com/en-gb/products/controls-monitoring-systems/proact-transport-monitoring/remote-monitoring-modem'],
    ['US patent 4,885,564 – Power line carrier communication system for monitoring refrigerated containers', 'https://patents.google.com/patent/US4885564'],
    ['Wärtsilä Encyclopedia – Transport of reefer containers', 'https://www.wartsila.com/encyclopedia/term/transport-of-reefer-containers'],
    ['IET Engineering Communities – reefer socket supply and earth faults (practitioner discussion)', 'https://engx.theiet.org/f/wiring-and-regulations/22356/any-similarity-between-an-evc-point-and-a-socket-for-a-refrigerated-cargo-container']
  ];
  ETO.page({
    title: 'Reefer Containers (Guide)', icon: '🧊', accent: '#0369a1',
    subtitle: 'Reefer power for the ETO: isolated supply, boards and IEC 60309 sockets, the refrigeration unit and controller, generator sizing and load shedding, ISO 10368 monitoring, alarms and fault-finding.',
    refs: ['RCP rules', 'IEC 60309-2', 'ISO 10368', '46 CFR 111.79-15'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
