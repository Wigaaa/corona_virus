(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const X = (u, t) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}&nbsp;↗</a>`;
  const NOTE = '<p>General guidance, maker-neutral. SOLAS II-2, the FSS Code, the flag State, class rules, the approved detector plan and the maker’s manual always govern – detector types, sections, settings and test methods come from them.</p>';
  const dat = (pts, p = '') => `<polyline class="ar dash" ${p ? `data-p="${p}"` : ''} points="${pts}"/>`;
  const bolt = (x, y) => `<path class="flt" d="M${x} ${y}l-12 18h9l-10 20 19-24h-9l10-14z"/>`;
  const dev = (x, y, l, k, p = '') => D0().hs(k, `<circle class="sym" ${p ? `data-p="${p}"` : ''} cx="${x}" cy="${y}" r="14"/>` + D0().t(x, y + 5, l, 'sy'));
  const D0 = () => ETO.D;
  const arr = (pts, p) => `<polyline class="w" data-p="${p}" points="${pts}" marker-end="url(#ah)"/>`;

  // ---------- Figure 1: system overview ----------
  const F1 = () => { const D = ETO.D;
    const s = D.box(300, 20, 160, 64, 'Fire alarm panel', 'bridge / fire control', 'pnl') +
      D.box(20, 20, 160, 44, 'Repeater panel', 'e.g. engine control room', 'rep') + D.hs('dat', `<rect class="hit" x="180" y="34" width="120" height="16"/>` + dat('180,42 300,42')) +
      D.box(580, 20, 160, 30, 'Main source', '', 'ps') + D.box(580, 60, 160, 30, 'Emergency source', '', 'ps') + D.w('580,35 460,35') + D.w('580,75 460,75') +
      D.hs('out', `<rect class="hit" x="170" y="92" width="150" height="166"/>` + dat('320,84 320,100 220,100 220,250 170,250') + dat('220,130 170,130') + dat('220,190 170,190')) + D.dot(220, 130) + D.dot(220, 190) +
      D.box(20, 110, 150, 40, 'Sounders / alarm', '', 'snd') + D.box(20, 170, 150, 40, 'Fire doors release', '', 'fdr') + D.box(20, 230, 150, 40, 'Ventilation stop', '', 'ven') +
      D.hs('loop', `<rect class="hit" x="380" y="84" width="20" height="210"/><rect class="hit" x="390" y="280" width="340" height="20"/><rect class="hit" x="420" y="160" width="310" height="20"/>` + D.w('390,84 390,290 720,290 720,170 430,170 430,84')) + D.t(398, 230, 'detector loop', 'bs', 'start') +
      dev(480, 290, 'S', 'sd') + dev(580, 290, 'H', 'hd') + dev(670, 290, 'M', 'mcp') + dev(520, 170, 'S', 'sd') + dev(640, 170, 'F', 'fl');
    return ETO.fig({ id: 'fdo', title: 'Fixed fire detection and fire alarm system – overview (simplified)', w: 760, h: 320, minw: 600, svg: s,
      keys: {
        pnl: ['Control panel', 'On the navigation bridge or in the fire control station. Shows which section (or which detector) is in alarm, and all faults.'],
        rep: ['Repeater / indicating unit', 'Shows alarms in another manned space. Its connection is monitored like any other circuit.'],
        dat: ['Data / control lines (dashed)', 'Panel to repeater, and panel outputs to other systems.'],
        ps: ['Two sources of power', 'FSS Code chapter 9: not less than two sources of power, one of them the emergency source.'],
        out: ['Outputs', 'Typical outputs from the panel: alarm sounders, release of fire doors, stop of ventilation fans – as the approved cause-and-effect allows.'],
        snd: ['Sounders', 'Fire alarm in the spaces; automatically extended if the alarm is not acknowledged in time (see the sequence drawing).'],
        fdr: ['Fire doors', 'Held-open fire doors are released to close.'],
        ven: ['Ventilation', 'Fans stopped to starve the fire and stop smoke spreading.'],
        loop: ['Detector loop', 'Detectors and call points wired in a loop (addressable) or in radial zones (conventional). The wiring is monitored for faults.'],
        sd: ['S – smoke detector', 'Required in stairways, corridors and escape routes in accommodation, and in many other spaces.'],
        hd: ['H – heat detector', 'Where smoke detectors would give false alarms – for example galleys and laundries.'],
        fl: ['F – flame detector', 'Fast detection of open flames – used in some machinery spaces.'],
        mcp: ['M – manually operated call point', 'Push-button for anyone who sees a fire. Fitted throughout accommodation, service spaces and control stations.'] } }); };

  // ---------- Figure 2: alarm sequence (stepper) ----------
  const F2 = () => { const D = ETO.D;
    const s = `<g data-v="sm"><circle cx="85" cy="40" r="8" fill="var(--mut)" opacity=".5"/><circle cx="100" cy="30" r="10" fill="var(--mut)" opacity=".4"/><circle cx="70" cy="28" r="7" fill="var(--mut)" opacity=".4"/></g>` +
      D.box(20, 60, 130, 50, 'Smoke detector', 'senses smoke', 'det', 'd') + arr('150,85 196,85', 'p') +
      D.box(200, 60, 140, 50, 'Control panel', 'section / address', 'pnl', 'p') + arr('340,85 386,85', 'b') +
      D.box(390, 60, 150, 50, 'Alarm at panel', 'audible + visual', 'brg', 'b') +
      `<g data-v="tm">${arr('540,85 586,85', 'ga')}${D.box(590, 60, 150, 50, 'Not acknowledged', 'within 2 minutes', 'tmr', 'ga')}${arr('665,110 665,166', 'ga')}${D.box(470, 170, 270, 56, 'Fire alarm throughout crew', 'accommodation & service spaces', 'ga', 'ga')}</g>` +
      `<g data-v="ack">${arr('465,110 465,150 310,150 310,166', 'b')}${D.box(160, 170, 300, 56, 'Crew acknowledges and investigates', 'fire team mustered if confirmed', 'ack', 'b')}</g>`;
    return ETO.fig({ id: 'fds', title: 'What happens when a detector goes into alarm – step by step (simplified)', w: 760, h: 240, minw: 600, svg: s,
      steps: [
        { t: 'Fire', d: 'Smoke reaches a detector in a cabin corridor. The detector passes its alarm threshold.', live: ['d'], show: ['sm'] },
        { t: 'Alarm at the panel', d: 'The panel shows the section (or the individual detector on an addressable system) and gives an audible and visual alarm at the control panel and indicating units.', live: ['d', 'p', 'b'], show: ['sm'] },
        { t: 'Acknowledged', d: 'The officer of the watch acknowledges the alarm and sends someone to investigate, following the fire plan and muster list. Do not reset until the cause is known.', live: ['d', 'p', 'b'], show: ['sm', 'ack'] },
        { t: 'Not acknowledged in 2 minutes', d: 'If nobody acknowledges the alarm within 2 minutes, an audible fire alarm sounds automatically throughout the crew accommodation and service spaces (FSS Code chapter 9) – so someone always reacts.', live: ['d', 'p', 'b', 'ga'], show: ['sm', 'tm'] }],
      keys: {
        det: ['Detector', 'Smoke, heat or flame detector, or a manual call point.'],
        pnl: ['Control panel', 'Identifies where the alarm is.'],
        brg: ['Alarm at the panel', 'On the bridge or in the fire control station – audible and visual.'],
        tmr: ['2-minute timer', 'Starts with the alarm; stopped by acknowledgement.'],
        ga: ['Extended alarm', 'Audible fire alarm in crew accommodation and service spaces.'],
        ack: ['Acknowledgement', 'Silences the timer – the alarm stays shown until the cause is cleared and the system reset.'] } }); };

  // ---------- Figure 3: addressable loop with isolators (stepper) ----------
  const F3 = () => { const D = ETO.D;
    const iso = (x, y, k) => D.hs(k, `<rect class="blk alt" x="${x - 12}" y="${y - 10}" width="24" height="20" rx="3"/>` + D.t(x, y + 4, 'I', 'bs'));
    const s = D.box(20, 100, 100, 60, 'Panel', 'loop card', 'pnl', 's1 s3') +
      D.hs('lp', `<rect class="hit" x="150" y="52" width="560" height="16"/><rect class="hit" x="150" y="192" width="560" height="16"/>` +
        D.w('120,115 150,115 150,60 420,60', 's1') + D.w('420,60 700,60 700,200 450,200', 's2') + D.w('450,200 150,200 150,145 120,145', 's3')) +
      dev(240, 60, 'S', 'dv', 's1') + dev(340, 60, 'S', 'dv', 's1') + dev(520, 60, 'S', 'dv', 's2') + dev(620, 60, 'H', 'dv', 's2') + dev(600, 200, 'M', 'dv', 's2') +
      dev(340, 200, 'S', 'dv', 's3') + dev(240, 200, 'S', 'dv', 's3') + iso(420, 60, 'iso') + iso(450, 200, 'iso') +
      `<g data-v="ob">${bolt(662, 22)}${D.t(650, 102, 'open circuit', 'bs', 'end')}</g>` +
      `<g data-v="sc">${bolt(662, 22)}${D.t(650, 102, 'short circuit', 'bs', 'end')}<rect x="404" y="46" width="32" height="28" rx="4" fill="none" stroke="#dc2626" stroke-width="2.4"/><rect x="434" y="186" width="32" height="28" rx="4" fill="none" stroke="#dc2626" stroke-width="2.4"/>${D.t(420, 92, 'open', 'bs')}${D.t(450, 176, 'open', 'bs')}</g>` +
      `<g data-v="ef">${bolt(662, 22)}${D.t(650, 102, 'earth fault', 'bs', 'end')}</g>` +
      `<g data-v="ok">${D.t(70, 238, 'panel: normal', 'bs')}</g><g data-v="f1">${D.t(70, 238, '⚠ fault: loop open – all devices still work', 'bs', 'start')}</g>` +
      `<g data-v="f2">${D.t(70, 238, '⚠ fault: short – isolators open, devices between them lost', 'bs', 'start')}</g><g data-v="f3">${D.t(70, 238, '⚠ earth fault – loop still works', 'bs', 'start')}</g>`;
    return ETO.fig({ id: 'fdl', title: 'Addressable detector loop with isolators – what faults do (simplified)', w: 760, h: 250, minw: 600, svg: s,
      steps: [
        { t: 'Healthy loop', d: 'Both ends of the loop return to the panel. The panel polls each device by its address and watches the wiring.', live: ['s1', 's2', 's3'], show: ['ok'] },
        { t: 'Open circuit (wire break)', d: 'The panel now feeds the loop from both ends, so every device still works. A fault is shown – repair it soon, because a second break would cut devices off.', live: ['s1', 's2', 's3'], show: ['ob', 'f1'] },
        { t: 'Short circuit', d: 'The short-circuit isolators either side of the fault open. Only the devices between those two isolators are lost; the rest of the loop works from both ends. Fault shown at the panel.', live: ['s1', 's3'], show: ['sc', 'f2'] },
        { t: 'Earth fault', d: 'The loop keeps working, but the panel shows an earth fault. Find and clear it before a second earth fault turns it into a short.', live: ['s1', 's2', 's3'], show: ['ef', 'f3'] }],
      keys: {
        pnl: ['Panel loop card', 'Drives the loop from both ends and monitors it.'],
        lp: ['Loop wiring', 'Out and back to the panel, ideally on different routes so one fire cannot damage both legs.'],
        dv: ['Addressable devices', 'S smoke, H heat, M manual call point – each with its own address, so the panel shows exactly which one is in alarm.'],
        iso: ['Short-circuit isolator (I)', 'Opens on a short so that only one segment of the loop is lost (see EN 54-17 for the device standard). Often built into the detector bases.'] } }); };

  // ---------- Figure 4: detector types ----------
  const F4 = () => { const D = ETO.D;
    const s = D.t(130, 24, 'Optical smoke', 'zn') + D.t(380, 24, 'Heat', 'zn') + D.t(630, 24, 'Flame', 'zn') +
      `<line x1="255" y1="36" x2="255" y2="250" stroke="var(--line)" stroke-dasharray="4 5"/><line x1="505" y1="36" x2="505" y2="250" stroke="var(--line)" stroke-dasharray="4 5"/>` +
      D.hs('ch', `<circle class="sym" cx="130" cy="130" r="70" style="fill:none"/>`) +
      D.hs('led', `<rect class="blk alt" x="70" y="170" width="32" height="20" rx="3"/>`) + D.t(86, 210, 'LED', 'bs') +
      D.hs('pd', `<rect class="blk alt" x="160" y="170" width="32" height="20" rx="3"/>`) + D.t(176, 210, 'receiver', 'bs') +
      `<line x1="86" y1="170" x2="122" y2="112" stroke="#f59e0b" stroke-width="2"/>` +
      D.hs('smk', [[120, 104], [132, 112], [126, 98], [140, 102]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.5" fill="var(--mut)"/>`).join('')) +
      `<polyline class="ar dash" points="134,110 172,166" marker-end="url(#ah)"/>` + D.t(130, 238, 'smoke scatters light onto the receiver', 'bs') +
      D.hs('hb', `<rect class="blk" x="320" y="60" width="120" height="44" rx="10"/>` + D.t(380, 87, 'detector', 'bl')) +
      D.hs('th', `<line x1="380" y1="104" x2="380" y2="122" stroke="var(--ink-2)" stroke-width="2"/><circle cx="380" cy="126" r="5" fill="#dc2626"/>`) + D.t(392, 130, 'thermistor', 'bs', 'start') +
      D.hs('hot', `<polyline class="ar c2" points="340,220 340,150" marker-end="url(#ah)"/><polyline class="ar c2" points="380,220 380,150" marker-end="url(#ah)"/><polyline class="ar c2" points="420,220 420,150" marker-end="url(#ah)"/>`) + D.t(380, 238, 'fixed temperature and / or rate of rise', 'bs') +
      D.hs('fd', `<rect class="blk" x="540" y="60" width="90" height="48" rx="6"/><circle cx="630" cy="84" r="10" class="sym"/>`) + D.t(585, 89, 'UV / IR', 'bl') +
      D.hs('flm', `<path d="M710 210c-20-14-14-40 0-58 4 16 14 18 10 32 8-6 10-16 8-24 12 14 12 40-6 50z" fill="#f59e0b" stroke="#dc2626" stroke-width="1.5"/>`) +
      `<polyline class="ar dash" points="700,160 644,92" marker-end="url(#ah)"/>` + D.t(630, 238, 'sensor sees radiation / flicker', 'bs');
    return ETO.fig({ id: 'fdt', title: 'How the main detector types sense a fire (simplified)', w: 760, h: 250, minw: 600, svg: s,
      keys: {
        ch: ['Optical chamber', 'A dark chamber that lets smoke in but keeps light out. Dust and insects in it cause false alarms.'],
        led: ['LED', 'Sends pulses of light across the chamber – not straight at the receiver.'],
        pd: ['Receiver (photodiode)', 'Normally sees almost no light. Smoke particles scatter light onto it – above the threshold the detector alarms.'],
        smk: ['Smoke particles', 'Detectors in stairways, corridors and escape routes in accommodation must respond between 2 % and 12.5 % obscuration per metre (FSS Code chapter 9).'],
        hb: ['Heat detector', 'Used where smoke or steam is normal (galleys, laundries) and smoke detectors would give false alarms.'],
        th: ['Heat-sensing element', 'Fixed temperature types alarm at a set temperature; rate-of-rise types alarm on a fast temperature increase. FSS Code chapter 9 asks heat detectors to operate between 54 °C and 78 °C when the temperature rises slowly.'],
        hot: ['Hot gases', 'Rise to the deckhead – detectors are fitted there.'],
        fd: ['Flame detector', 'Ultraviolet (UV), infrared (IR) or combined sensors. Very fast, but needs a line of sight to the fire.'],
        flm: ['Flame', 'Flickering radiation in the UV / IR bands that the detector looks for.'] } }); };

  const S = [
    ['overview', '🔥', 'Overview', () =>
      `<p>Every SOLAS ship has a fixed fire detection and fire alarm system: detectors and call points around the ship, a control panel on the bridge or in the fire control station, and alarms that call the crew. This guide covers the systems on cargo and passenger ships built to SOLAS II-2 and the FSS Code. The offshore fire &amp; gas systems are in ${A('firegas.html', 'Fire & Gas Systems')}.</p>` +
      F1() +
      H('Related pages') + L([
        `General alarm and PA: ${A('gapa.html', 'General Alarm & Public Address')}.`,
        `Emergency power: ${A('switchboards.html', 'Switchboards (MSB & ESB)')}, ${A('upsguide.html', 'UPS & Batteries')}.`,
        `Earth faults: ${A('earthfault.html', 'Earth Fault Hunting')}.`]) + NOTE
    ],
    ['rules', '📜', 'Rules & where required', () =>
      TB(['Rule', 'What it covers (summary – read the text in force)'], [
        ['SOLAS II-2/7', 'Detection and alarm: where fixed detection is required in machinery, accommodation, service and cargo spaces, and the protection methods for cargo ships.'],
        ['FSS Code chapter 9', 'Engineering specification of fixed fire detection and fire alarm systems: power, sections, detector performance, installation, control panel.'],
        ['MSC.1/Circ.1432', 'Revised guidelines for the maintenance and inspection of fire protection systems and appliances (with MSC.1/Circ.1516).'],
        ['MSC.550(108) / MSC.555(108)', 'Amendments to SOLAS II-2 and the FSS Code entering into force 1 January 2026 – check how they affect your ship.'],
        ['EN 54 / ISO 7240', 'Detector and equipment standards used for type approval.']]) +
      H('Cargo ships – accommodation protection methods (SOLAS II-2/7)') +
      TB(['Method', 'Protection'], [
        ['IC', 'Smoke detection in corridors, stairways and escape routes within accommodation spaces (plus control stations and cargo control rooms)'],
        ['IIC', 'Automatic sprinkler, fire detection and fire alarm system'],
        ['IIIC', 'Fixed fire detection and fire alarm system in accommodation and service spaces and control stations, as the regulation sets out']]) +
      H('Other spaces') + L([
        'Machinery spaces – fixed detection where the regulation requires it, notably periodically unattended machinery spaces.',
        'Passenger ships – wider requirements in accommodation and service spaces; the details depend on the number of passengers – check the regulation for your ship.',
        'Cargo spaces – detection or sample extraction smoke detection where the regulation or the cargo requires it.',
        'Manually operated call points throughout the accommodation, service spaces and control stations.']) + NOTE
    ],
    ['detect', '🔍', 'Detectors & panel', () =>
      F4() +
      TB(['Detector', 'Requirement / use'], [
        ['Smoke (stairways, corridors, escape routes in accommodation)', 'Operates before 12.5 % obscuration per metre, but not below 2 % per metre (FSS Code 9)'],
        ['Heat', 'Operates between 54 °C and 78 °C at a slow temperature rise (FSS Code 9); for galleys, laundries and similar'],
        ['Flame', 'Machinery spaces where the design calls for it – needs line of sight'],
        ['Manual call point', 'Throughout accommodation, service spaces and control stations']]) +
      H('Conventional or addressable') + L([
        '<b>Conventional</b> – detectors in radial zones; the panel shows which section is in alarm, not which detector.',
        '<b>Addressable</b> – each device has an address; the panel shows the exact detector. Loops with isolators survive a single fault.',
        'A section covering more than one deck in accommodation, service spaces and control stations is normally not allowed without individually identifiable detectors (enclosed stairways excepted).']) +
      F2() + NOTE
    ],
    ['power', '🔌', 'Power & fault monitoring', () =>
      L([
        'Not less than two sources of power, one of them the emergency source (FSS Code chapter 9). Most panels also have their own battery.',
        'Faults – loss of power, a broken or shorted loop, an earth fault, a removed detector – give a fault alarm at the panel, separate from the fire alarm.',
        'Disabled (isolated) detectors or sections must be clearly shown at the panel; keep a log and re-enable as soon as the work is done.',
        'Alarm not acknowledged in 2 minutes: an audible fire alarm sounds automatically in crew accommodation and service spaces.']) +
      F3() + NOTE
    ],
    ['test', '🧪', 'Testing & faults', () =>
      L([
        'SOLAS II-2/7: the system is tested after installation under varying conditions of ventilation, and periodically – using equipment that produces hot air, smoke or aerosol particles of the right kind.',
        'MSC.1/Circ.1432 sets the inspection and test routine; for example a weekly check that the indicators on the control panel work (lamp test). Follow the planned maintenance system and the flag State for the full list.',
        'Use the maker’s test tools: aerosol for smoke detectors, a heat gun for heat detectors, a test lamp for flame detectors.',
        'Tell the bridge before testing; isolate outputs (fire doors, fans, extinguishing release) if the procedure says so – and restore them afterwards.']) +
      TB(['Problem', 'Look at'], [
        ['False alarms from one detector', 'Dirt or insects in the chamber, steam, cooking fumes, wrong detector type for the space'],
        ['Many false alarms in an area', 'Ventilation changes, hot work, painting or dust from a refit'],
        ['Loop open fault', 'Loose terminal at a base or junction box, detector removed, damaged cable'],
        ['Loop short / isolator open', 'Water in a junction box or detector base, crushed cable'],
        ['Earth fault', 'Wet junction boxes, especially on open deck or in wet spaces'],
        ['Power fault', 'Supply breaker, charger, panel battery']]) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'Where the panel, repeaters and loop cards are, and how to read alarms, faults and disabled points.',
        'The 2-minute rule and what it triggers.',
        'Which spaces have which detectors, and why (smoke, heat, flame, call points).',
        'How to test a detector with the proper tool, and how to keep outputs safe while testing.',
        'How to find an open, short or earth fault on a loop.',
        'Never leave a detector or section disabled without a log entry and a plan to restore it.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>The public pages used to check the facts in this guide. The SOLAS and FSS Code texts are IMO publications – some links are to copies or national documents that quote them. Links open in a new tab; pages can move or change.</p>' +
      `<ol class="srcs">${SRC.map(([t, u]) => `<li>${X(u, t)}</li>`).join('')}</ol>`
    ]
  ];
  const SRC = [
    ['FSS Code chapter 9 – Fixed fire detection and fire alarm systems (imorules)', 'https://www.imorules.com/GUID-FAFED968-C4DC-4FBC-A8F3-07BA818F84CF.html'],
    ['FSS Code chapter 9 – engineering specifications (imorules)', 'https://www.imorules.com/GUID-0BA4C007-4D06-4262-9B52-CEA165246067.html'],
    ['FSS Code chapter 9 – text and summary (captaindamley.net)', 'https://captaindamley.net/e-modules/solas-2020/solas-chapter-ii-2/fss-code/fss-chapter-9/'],
    ['FSS Code chapter 9 – detector performance text (club.imarine.cn)', 'https://club.imarine.cn/ruletec/550385.html'],
    ['UK MCA – SOLAS II-2 Regulation 7, Detection and alarm', 'https://assets.publishing.service.gov.uk/media/5a802a5ced915d74e622cda8/Regulation_7_-_Detection_and_Alarm.pdf'],
    ['Hong Kong MARDEP – MSIN 2437 annex (SOLAS II-2 requirements)', 'https://www.mardep.gov.hk/filemanager/en/share/msnote/pdf/msin2437anx1.pdf'],
    ['ABS – Regulatory news: fire safety requirements (MSC.550(108), MSC.555(108))', 'https://ww2.eagle.org/content/dam/eagle/regulatory-news/2025/Regulatory%20News%20-%20Fire%20Safety%20Requirements%20for%20Ro-Ro%20Passenger%20and%20Cargo%20Ships.pdf'],
    ['Lloyd’s Register – MSC.1/Circ.1432 class news', 'https://www.lr.org/en/knowledge/class-news/06-13/'],
    ['MSC.1/Circ.1516 – amendments to MSC.1/Circ.1432', 'https://www.deutsche-flagge.de/de/redaktion/dokumente/interpretationen/solas/ii-2/msc-1-circ-1516-amendments-to-the-revised-guidelines-for-the-maintenance-and-inspection-of-fire-protection-systems-and-appliances-msc-1-circ-1432.pdf'],
    ['MPA Singapore – Shipping Circular 13 of 2021 (MSC.1/Circ.1432)', 'https://www.mpa.gov.sg/docs/mpalibraries/circulars-and-notices/shipping-circulars/-sc_no_13_of_2021'],
    ['Wikipedia – FSS Code', 'https://en.wikipedia.org/wiki/FSS_Code']
  ];
  ETO.page({
    title: 'Fire Detection – Ships (Guide)', icon: '🔥', accent: '#dc2626',
    subtitle: 'Fixed fire detection and fire alarm systems on cargo and passenger ships: SOLAS II-2/7 and FSS Code chapter 9, detector types, conventional and addressable panels, power and fault monitoring, the 2-minute rule, testing and faults.',
    refs: ['SOLAS II-2/7', 'FSS Code Ch. 9', 'MSC.1/Circ.1432', 'EN 54'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
