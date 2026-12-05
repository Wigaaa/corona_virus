(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const NOTE = '<p>General guidance only. COLREG, SOLAS, the flag Administration, class rules, the lantern type approval and the panel and lantern makers’ manuals always govern. Items labelled “common practice” must be confirmed with the maker / company procedure.</p>';

  const NF1 = () => { const D = ETO.D; const cx = 300, cy = 200, P = (r, a) => [(cx + r * Math.sin(a * Math.PI / 180)).toFixed(1), (cy - r * Math.cos(a * Math.PI / 180)).toFixed(1)];
const sec = (r, a1, a2, col, k) => { const s = P(r, a1), e = P(r, a2); return D.hs(k, `<path d="M${cx} ${cy}L${s[0]} ${s[1]}A${r} ${r} 0 ${a2 - a1 > 180 ? 1 : 0} 1 ${e[0]} ${e[1]}Z" style="fill:color-mix(in srgb,${col} 20%,transparent);stroke:${col};stroke-width:2"/>`); };
const lbl = (r, a, t, s) => D.t(P(r, a)[0], P(r, a)[1], t, 'lb') + D.t(P(r, a)[0], +P(r, a)[1] + 15, s, 'bs');
return ETO.fig({ id: 'nlc', title: 'COLREG Rule 21 arcs (plan view, ranges not to scale)', w: 820, h: 400, minw: 620,
  svg: sec(180, -112.5, 112.5, '#94a3b8', 'mh') + sec(110, 0, 112.5, '#16a34a', 'sb') + sec(110, -112.5, 0, '#dc2626', 'pt') + sec(110, 112.5, 247.5, '#64748b', 'st') +
    `<line x1="${P(196, 90)[0]}" y1="${cy}" x2="${P(196, -90)[0]}" y2="${cy}" stroke="currentColor" stroke-dasharray="3 5" opacity=".5"/>` + D.t(P(200, 90)[0], cy - 6, 'beam', 'bs', 'start') +
    D.hs('ship', `<path class="sym" d="M${cx} ${cy - 40}C${cx + 14} ${cy - 24} ${cx + 14} ${cy - 6} ${cx + 14} ${cy + 10}V${cy + 36}H${cx - 14}V${cy + 10}C${cx - 14} ${cy - 6} ${cx - 14} ${cy - 24} ${cx} ${cy - 40}Z"/>`) +
    lbl(150, 0, 'Masthead', 'white 225°') + lbl(76, 60, 'Starboard', 'green 112.5°') + lbl(76, -60, 'Port', 'red 112.5°') + lbl(80, 180, 'Stern', 'white 135°') +
    D.t(P(170, 112.5)[0], +P(170, 112.5)[1] + 22, '22.5° abaft the beam', 'bs', 'middle') +
    D.box(560, 60, 240, 130, '', '', 'rng') + D.t(680, 86, 'Vessel ≥ 50 m (Rule 22)', 'bl') + D.t(680, 112, 'Masthead – 6 nm', 'lb') + D.t(680, 134, 'Sidelights – 3 nm', 'lb') + D.t(680, 156, 'Sternlight – 3 nm', 'lb') + D.t(680, 178, 'All-round – 3 nm', 'lb') +
    D.t(680, 240, 'Annex I: positions, horizontal', 'bs') + D.t(680, 256, 'and vertical sectors, colour,', 'bs') + D.t(680, 272, 'intensity – type-approved', 'bs') + D.t(680, 288, 'lantern, filter and mounting', 'bs'),
  keys: {
    mh: ['Masthead light', 'White, 225° – from right ahead to 22.5° abaft the beam on either side. Vessel ≥ 50 m: 6 nm (Rule 22).'],
    sb: ['Starboard sidelight', 'Green, 112.5° – from right ahead to 22.5° abaft the beam on the starboard side. Vessel ≥ 50 m: 3 nm.'],
    pt: ['Port sidelight', 'Red, 112.5° – from right ahead to 22.5° abaft the beam on the port side. Vessel ≥ 50 m: 3 nm.'],
    st: ['Sternlight', 'White, 135° aft. Vessel ≥ 50 m: 3 nm. (A towing light is yellow over the same arc.)'],
    ship: ['Own ship', 'Bow up. A lantern out of level or turned on its bracket shows the wrong sectors; shipyard screens and mountings set the sectors – do not modify them.'],
    rng: ['Ranges', 'Minimum visibility for vessels of 50 m or more (Rule 22). Smaller vessels have shorter required ranges. Annex I covers positions, sectors, colour and intensity.'] } }); };
  const NF2 = () => { const D = ETO.D; const rows = [['Masthead', 'mh'], ['Sidelight stbd', 'sl'], ['Sidelight port', 'sp'], ['Sternlight', 'sn'], ['Anchor light(s)', 'an']];
return ETO.fig({ id: 'nlp', title: 'Navigation light panel – two supplies, one circuit per light, failure alarm', w: 860, h: 424, minw: 680,
  svg: D.box(20, 40, 130, 44, 'MSB supply', 'main', 'msb', '', 'alt') + D.box(20, 110, 130, 44, 'ESB supply', 'emergency', 'esb', '', 'alt') +
    D.w('150,62 175,62 175,88 198,88') + D.w('150,132 175,132 175,104 198,104') + D.box(200, 66, 110, 60, 'Changeover', 'auto / manual', 'co') +
    D.w('310,96 360,96') + D.hs('bus', `<rect class="hit" x="351" y="40" width="18" height="312"/><line class="bus" x1="360" y1="40" x2="360" y2="352"/>`) + D.t(360, 30, 'panel', 'zn') +
    rows.map((r, i) => { const y = 66 + i * 56; return D.hbrk(360, 430, y, 'cb') + D.w(`430,${y} 470,${y}`) + D.hs('cm', `<rect x="470" y="${y - 14}" width="50" height="28" rx="5" style="fill:var(--card);stroke:currentColor;stroke-width:1.8"/>`) + D.t(495, y + 5, 'I', 'lb') +
      (i === 0 ? D.w(`520,${y} 560,${y}`) + D.hs('dbl', `<line x1="560" y1="${y}" x2="588" y2="${y - 12}" stroke="currentColor" stroke-width="2.2"/><circle cx="592" cy="${y - 14}" r="3" fill="currentColor"/><circle cx="592" cy="${y + 14}" r="3" fill="currentColor"/>`) + D.w(`592,${y - 14} 650,${y - 14}`) + D.w(`592,${y + 14} 650,${y + 14}`) +
        D.hs(r[1], `<circle class="sym" cx="664" cy="${y - 14}" r="12"/><circle class="sym" cx="664" cy="${y + 14}" r="12"/>`) + D.t(684, y - 10, 'primary', 'bs', 'start') + D.t(684, y + 18, 'spare', 'bs', 'start') + D.t(740, y + 4, r[0], 'lb', 'start')
       : D.w(`520,${y} 650,${y}`) + D.hs(r[1], `<circle class="sym" cx="664" cy="${y}" r="12"/>`) + D.t(684, y + 5, r[0], 'lb', 'start')) +
      (i < 4 ? `<line x1="495" y1="${y + 14}" x2="495" y2="${y + 42}" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4 4"/>` : ''); }).join('') +
    D.hbrk(360, 430, 346, 'cb') + D.w('430,346 470,346') + D.box(470, 324, 370, 44, 'Signal lights – NUC / RAM', 'each lantern on its own circuit · see Signal lights tab', 'sig') +
    `<polyline class="ar fp" points="495,304 495,316 850,316 850,398 255,398 255,312" marker-end="url(#ah)"/>` + D.t(560, 414, 'lamp / circuit failure', 'bs') +
    `<polyline class="ar fp" points="255,126 255,248" marker-end="url(#ah)"/>` + D.t(262, 190, 'supply failure', 'bs', 'start') +
    D.box(180, 250, 150, 60, 'Failure alarm', 'audible + visual', 'al', '', 'red'),
  keys: {
    msb: ['Supply from the MSB', 'One of typically two independent supplies – class rules govern.'],
    esb: ['Supply from the ESB', 'Navigation lights are among the services the emergency source must supply (SOLAS II-1).'],
    co: ['Changeover', 'Automatic or manual. Test it: with the main supply off, all lights must stay lit or be restored as the panel design intends.'],
    bus: ['Navigation light panel', 'Dedicated panel on the bridge controlling the COLREG lights.'],
    cb: ['Circuit switch / protection', 'Each light has its own circuit with switch, protection and status indication.'],
    cm: ['Current monitor', 'Detects lamp / circuit failure by current monitoring and raises the failure alarm. Prove it by actually disconnecting a lantern – the panel test only proves indicators and buzzer.'],
    dbl: ['Primary / spare selector', 'Double lanterns are selected primary or spare from the panel.'],
    mh: ['Masthead lanterns (double)', 'Primary and spare lantern, selected from the panel.'],
    sl: ['Starboard sidelight', 'Own circuit and failure alarm.'], sp: ['Port sidelight', 'Own circuit and failure alarm.'], sn: ['Sternlight', 'Own circuit and failure alarm.'],
    an: ['Anchor light(s)', 'Own circuit, switch and failure indication – forward and, depending on vessel size, aft (Rule 30).'],
    sig: ['Signal lights (NUC / RAM)', 'Each all-round signal lantern on its own circuit, switched from this panel or an adjacent signal light panel – see the Signal lights tab and figure.'],
    al: ['Failure alarm', 'Audible and visual on the bridge, for each main navigation light circuit; loss of a panel supply is normally also alarmed (panel design / class).'] } }); };
  const NF3 = () => { const D = ETO.D; const L = (x, y, col, v, sk = col) => `<circle cx="${x}" cy="${y}" r="11" style="fill:var(--card);stroke:var(--mut);stroke-width:2"/><g data-v="${v}"><circle cx="${x}" cy="${y}" r="17" style="fill:${sk};opacity:.25"/><circle cx="${x}" cy="${y}" r="11" style="fill:${col};stroke:${sk};stroke-width:2"/></g>`;
return ETO.fig({ id: 'nls', title: 'Signal lights – vertical all-round lights (positions qualitative)', w: 820, h: 340, minw: 640,
  svg: D.hs('hull', `<path class="blk" d="M40 270H700L660 320H90Z"/><rect class="blk" x="480" y="200" width="160" height="70" rx="4"/>`) + D.t(380, 300, 'side view', 'bs') +
    D.hs('mast', `<rect x="536" y="40" width="8" height="160" fill="currentColor" opacity=".55"/>`) +
    D.hs('r1', L(562, 70, '#dc2626', 'n r g')) + D.hs('w1', L(562, 110, '#fefce8', 'r', '#ca8a04')) + D.hs('r2', L(562, 150, '#dc2626', 'n r g')) +
    D.t(584, 74, 'red', 'bs', 'start') + D.t(584, 114, 'white', 'bs', 'start') + D.t(584, 154, 'red', 'bs', 'start') +
    D.hs('fm', `<rect x="116" y="130" width="6" height="140" fill="currentColor" opacity=".55"/>`) + D.hs('af', L(119, 120, '#fefce8', 'a g', '#ca8a04')) + D.t(140, 124, 'anchor (fwd)', 'bs', 'start') +
    D.hs('aa', L(670, 190, '#fefce8', 'a g', '#ca8a04')) + D.t(690, 194, 'anchor (aft)', 'bs', 'start') +
    D.box(240, 60, 200, 60, 'Signal light panel', 'switches + indication', 'pnl') + D.w('440,90 548,90') + D.w('240,90 119,90 119,104') + D.w('340,60 340,24 670,24 670,174') +
    D.box(240, 160, 200, 50, 'Signalling lamp', 'own battery on many ships', 'ml', '', 'alt'),
  steps: [
    { t: 'Not under command (NUC)', d: 'Two all-round red lights in a vertical line (COLREG Rule 27), switched from the panel. Rarely used – test regularly so they work when needed.', show: ['n'] },
    { t: 'Restricted in ability to manoeuvre (RAM)', d: 'All-round red – white – red in a vertical line (COLREG Rule 27), switched from the panel.', show: ['r'] },
    { t: 'At anchor', d: 'All-round white anchor light(s) (COLREG Rule 30) – forward and, depending on vessel size, aft.', show: ['a'] },
    { t: 'Aground', d: 'Anchor light(s) plus two all-round red lights in a vertical line (COLREG Rule 30(d)) – the same two-red arrangement as NUC.', show: ['g'] }],
  keys: {
    hull: ['Ship', 'Side view – exact positions follow COLREG Annex I and the ship’s drawings.'],
    mast: ['Signal mast', 'Carries the vertical all-round signal lights.'],
    r1: ['Upper red', 'Used for NUC, RAM and aground.'], w1: ['White', 'Middle light of RAM (red – white – red).'], r2: ['Lower red', 'Used for NUC, RAM and aground.'],
    fm: ['Foremast', 'Carries the forward anchor light.'],
    af: ['Forward anchor light', 'All-round white (Rule 30).'], aa: ['Aft anchor light', 'All-round white, lower than the forward one (Rule 30).'],
    pnl: ['Signal light panel', 'The navigation light panel or an adjacent signal panel switches the signal lights, plus canal, whistle and other special lights as fitted.'],
    ml: ['Morse / daylight signalling lamp', 'Independent battery supply on many ships – battery and charger are easy to forget; include them in the PMS.'] } }); };
  const S = [
    ['overview', '💡', 'Overview', () =>
      `<p>The navigation lights required by <b>COLREG</b> show the vessel’s type, size, status and aspect to other vessels at night and in restricted visibility. The Rules (Part C) say which lights are shown; <b>COLREG Annex I</b> (Positioning and technical details of lights and shapes) gives their positioning, vertical and horizontal sectors, colour specification and intensity. Light characteristics must therefore come from COLREG and the lantern type approval – never from guesswork.</p>` +
      H('What the ETO looks after') + L([
        'The <b>navigation light control panel</b> on the bridge, its <b>two supplies and changeover</b>, and the <b>failure alarms</b> for each light.',
        'The <b>lanterns</b> – single or double, incandescent or LED – their lamps, filters, seals and cables.',
        '<b>Signal lights</b>: not-under-command (NUC), restricted-in-ability-to-manoeuvre (RAM), Morse / daylight signalling lamp and other special lights.',
        '<b>LED retrofits</b>, where the panel’s failure detection must suit the low LED current.']) +
      H('Where the requirements come from') + TB(['Item', 'Source'], [
        ['Which lights a vessel shows', 'COLREG Part C (Rules 20 to 31)'],
        ['Arcs of visibility', 'COLREG Rule 21'],
        ['Minimum visibility ranges', 'COLREG Rule 22'],
        ['Positioning, sectors, colour and intensity', 'COLREG Annex I'],
        ['Panel, supplies, changeover and alarms', 'Class rules and the flag Administration']]) +
      `<p>Helideck and obstruction lights on offshore units are covered in the ${A('lightingguide.html', 'Lighting Systems guide (helideck &amp; obstruction lights)')}.</p>` + NOTE
    ],
    ['colreg', '📐', 'COLREG Rules 21/22 & Annex I', () =>
      H('Main COLREG lights (Rule 21 arcs, Rule 22 ranges for vessels of 50 m or more)') + TB(['Light', 'Colour / arc (COLREG Rule 21)', 'Minimum visibility, vessel ≥ 50 m (Rule 22)'], [
        ['Masthead light', 'White, 225° forward – from right ahead to 22.5° abaft the beam on either side', '6 nautical miles'],
        ['Sidelights', 'Green starboard, red port, each 112.5° – from right ahead to 22.5° abaft the beam on its own side', '3 nautical miles'],
        ['Sternlight', 'White, 135° aft', '3 nautical miles'],
        ['Towing light', 'Yellow, 135° aft', '3 nautical miles'],
        ['All-round light (e.g. anchor, NUC, RAM)', 'White, red or green as required, 360°', '3 nautical miles']]) +
      NF1() + `<p>Smaller vessels have shorter required ranges (COLREG Rule 22). Exact cut-off angles, vertical sector requirements and intensity calculation are in Annex I.</p>` +
      H('COLREG Annex I – what it covers (qualitative)') + L([
        '<b>Positioning and spacing</b> of lights on the vessel – vertical and horizontal positions of masthead lights, sidelights and all-round lights.',
        '<b>Horizontal sectors</b> – how sharply the light must cut off at the edges of its arc, so another vessel sees the correct aspect.',
        '<b>Vertical sectors</b> – the light must be visible above and below the horizontal so it is seen when the vessel rolls or pitches.',
        '<b>Colour specification</b> – limits for each colour of light; a faded or wrong filter can take a light outside them.',
        '<b>Intensity</b> – the luminous intensity needed for the Rule 22 range.',
        'Lantern type approval shows compliance with these items – that is why lamp type, filter and mounting must not be changed on board.']) +
      H('ETO consequences') + L([
        'A lantern mounted out of level or turned on its bracket shows the wrong sectors.',
        'Screens and mountings fitted by the shipyard set the sectors – do not modify them.',
        'Replacement lanterns must be of a type approved for the same light and vessel size.']) + NOTE
    ],
    ['panel', '🎛️', 'Control panel, supplies & alarms', () =>
      H('Navigation light control panel') + L([
        'COLREG lights (masthead, sidelights, stern, anchor, NUC / RAM, towing, etc.) are controlled from a dedicated <b>navigation light control panel</b> on the bridge.',
        'Each light has its own circuit with switch, protection and status indication on the panel.',
        'Double lanterns are selected primary / spare from the panel – see the lanterns tab.']) +
      NF2() + H('Two supplies and changeover') + L([
        'Typically <b>two independent supplies</b>: one from the MSB and one from the ESB (or main + emergency), with automatic or manual changeover – class rules govern.',
        'Navigation lights are among the services the emergency source of power must supply (SOLAS Chapter II-1 emergency source requirements) – see the ' + A('switchboards.html', 'Main &amp; Emergency Switchboards guide') + '.',
        'Test the changeover periodically: with the main supply off, all lights must stay lit or be restored as the panel design intends.']) +
      H('Failure alarms') + L([
        'Each main navigation light circuit has a <b>failure alarm</b> (lamp / circuit failure detected by current monitoring) – audible and visual on the bridge.',
        'Loss of a panel supply is normally also alarmed (panel design / class).',
        'The panel lamp / alarm test function proves indicators and buzzer, not every lantern – prove lantern failure detection by actually disconnecting a lantern (see LED retrofit tab).']) + NOTE
    ],
    ['signal', '🚨', 'Signal lights', () =>
      `<p>Besides the main COLREG lights, the panel (or an adjacent signal light panel) switches the signal lights.</p>` +
      TB(['Light', 'Notes'], [
        ['Not under command (NUC)', 'Two all-round red lights in a vertical line (COLREG Rule 27); switched from the panel'],
        ['Restricted in ability to manoeuvre (RAM)', 'All-round red – white – red in a vertical line (COLREG Rule 27); switched from the panel'],
        ['Anchor light(s)', 'All-round white (COLREG Rule 30)'],
        ['Aground', 'Anchor light(s) plus two all-round red lights in a vertical line (COLREG Rule 30(d))'],
        ['Morse / daylight signalling lamp', 'Independent battery supply on many ships; check lamp and battery'],
        ['Signal mast lights', 'Other all-round signal lights as fitted for the vessel’s trade'],
        ['Suez / Panama canal lights', 'Special lights required by the canal authorities, as fitted'],
        ['Whistle lights and other special signals', 'As fitted']]) +
      NF3() + H('ETO points') + L([
        'NUC and RAM lights are rarely used – test them regularly so they work when needed.',
        'Signalling lamp battery and charger are easy to forget; include them in the PMS.',
        'Helideck and obstruction lights: ' + A('lightingguide.html', 'Lighting Systems guide (helideck &amp; obstruction lights)') + '.']) + NOTE
    ],
    ['lanterns', '🏮', 'Lantern types & double lanterns', () =>
      H('Lantern types (generic)') + TB(['Type', 'Notes'], [
        ['Single incandescent lantern', 'One lamp per lantern; failure alarmed by the panel; lamp of the type and wattage stated in the lantern’s type approval'],
        ['Double (duplex) incandescent lantern', 'Two lamps / two lanterns stacked; primary and spare selected from the panel, sometimes with automatic changeover on failure'],
        ['LED lantern', 'Long life, low power; built-in driver; must be type-approved as a COLREG navigation light – colour and intensity are part of the approval'],
        ['Double LED lantern', 'Two independent LED modules in one housing, primary and spare, each with its own supply circuit']]) +
      H('Double lanterns') + L([
        'Many lanterns are <b>double</b> (two lamps or two LED modules, primary and spare) selectable from the panel.',
        'Each half needs its own working circuit and failure alarm; a spare that has never been switched on may already be defective.',
        'Common practice – confirm with maker / company procedure: switch to the spare periodically to prove it.']) +
      H('Rules when replacing a lamp or lantern') + L([
        'A navigation lantern is type-approved together with its light source. Fit only the lamp type and rating marked on the lantern – a different lamp changes intensity and colour and can invalidate the approval.',
        'Keep the lens and coloured filter clean and undamaged; a cracked or faded filter changes the colour.',
        'Check the lantern is mounted level and in its correct position / orientation, so the horizontal and vertical sectors are as Annex I requires.',
        'Spare lamps / LED modules of the <b>approved</b> type are carried, and spare fuses for the panel.']) + NOTE
    ],
    ['led', '🔆', 'LED retrofit', () =>
      H('LED retrofit – the alarm problem') + L([
        'Classic panels detect a failed lamp by <b>current monitoring</b>, set for the current of an incandescent lamp.',
        'An LED lantern draws a <b>much lower current</b>. A panel designed for incandescent lamps may see the LED current as “lamp failed” all the time, or – worse – may <b>not detect</b> when an LED lantern fails, so a dark light goes unalarmed.',
        'Therefore: use <b>type-approved LED lanterns</b> together with a <b>compatible panel</b> (or a panel modification approved by the maker / class) whose failure detection suits the low LED current.',
        'After retrofit, <b>prove the alarm</b>: disconnect each lantern (or its LED module) in turn and confirm the panel gives the failure alarm.',
        'Mixed systems (some LED, some incandescent) need each channel set for its own lantern type – follow the panel maker’s settings.']) +
      H('Retrofit checklist') + L([
        'Lanterns type-approved for the light and vessel size; approval markings visible.',
        'Panel compatible with LED lanterns or modified as the maker / class approves.',
        'Failure alarm proven on <b>every</b> channel, primary and spare.',
        'Supply changeover tested with the new load.',
        'Panel settings and test results recorded; inform class where required.']) + NOTE
    ],
    ['interfaces', '🔌', 'Interfaces & dependencies', () =>
      TB(['Interface', 'Direction', 'Notes'], [
        ['Main supply (MSB)', 'In', 'One of the two independent supplies to the panel'],
        ['Emergency supply (ESB)', 'In', 'Second supply; keeps the lights available on loss of main power'],
        ['Lantern circuits', 'Out', 'One circuit per light (two for double lanterns); current monitored for failure detection'],
        ['Failure and supply alarms', 'Out', 'Audible and visual on the panel; on some installations also to the bridge alarm / alert system'],
        ['Signalling lamp battery', 'Internal', 'Independent supply for the Morse / daylight signalling lamp on many ships'],
        ['Data link (where fitted)', 'Out', 'Some modern panels report status over serial or network – per maker']]) +
      `<p>Where the panel has a data link, protocol detail is in ${A('indcomms.html', 'Industrial Communications')} and ${A('network.html', 'Network &amp; Serial Calculators')}. Alert handling on the bridge: ${A('bam.html', 'Bridge Alert Management')}. Main and emergency supplies: ${A('switchboards.html', 'Main &amp; Emergency Switchboards guide')}.</p>` + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'Where both panel supplies come from, how the changeover works and how to test it.',
        'Which lanterns are double, and how primary / spare is selected.',
        'How failure detection works on the panel – <b>especially after LED retrofit</b>, where the panel must detect the low LED current.',
        'The COLREG Rule 21 arcs and Rule 22 ranges, and that Annex I fixes positioning, sectors, colour and intensity – the reason lamps, filters and mountings must not be changed.',
        'How to switch NUC, RAM and other signal lights, and where the signalling lamp battery is.',
        'Spare lamps / LED modules of the <b>approved</b> type are carried, and spare fuses for the panel.',
        'Never leave a navigation light failed or alarmed without logging it, informing the master and raising a defect report.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & testing', () =>
      TB(['Interval', 'Task'], [
        ['Daily / before switching on (common practice – confirm with maker / company procedure)', 'Navigation light panel lamp / alarm test; check all lights burning'],
        ['Weekly / monthly (common practice – confirm with maker / company procedure)', 'NUC and signal lights test; signalling lamp and its battery'],
        ['Periodically (common practice – confirm with maker / company procedure)', 'Supply changeover test (main / emergency); switch double lanterns to the spare'],
        ['Periodically (common practice – confirm with maker / company procedure)', 'Lantern seals and cable glands, filters and lenses, mounting and level; spare lamp stock'],
        ['After LED retrofit or panel work', 'Prove the failure alarm on every channel by disconnecting each lantern / module in turn; record settings and results'],
        ['After replacing a lamp or lantern', 'Check lamp type against the lantern marking; check light burning and alarm clear']]) +
      H('Good practice') + L([
        'Record results in the PMS and log book where required.',
        'After an LED retrofit, record the panel settings and the result of the lantern-failure alarm test.']) + NOTE
    ],
    ['trouble', '🧰', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely causes', 'Checks / actions'], [
        ['After retrofitting LED nav lanterns, failed lights are not alarmed', 'Panel current monitoring set for incandescent lamps cannot detect the low LED current', 'Use type-approved LED lanterns with a compatible panel or approved modification; prove failure alarm on every channel'],
        ['Permanent failure alarm on an LED lantern that is lit', 'Panel channel set for incandescent current sees the LED current as a failed lamp', 'Set the channel for LED per the panel maker or use a compatible panel'],
        ['Navigation light failure alarm with lamp burning', 'Wrong lamp rating, high-resistance connection, corroded lantern terminal, alarm setting', 'Check lamp type against lantern marking, terminals and glands, panel setting'],
        ['Lights go out on blackout', 'Changeover to the second supply not working, emergency supply fuse blown', 'Test the supply changeover; check the emergency supply circuit'],
        ['Repeated lamp failures on one lantern', 'Water ingress, vibration, wrong lamp, voltage at the lantern', 'Check seals and glands, lamp type, mounting and supply voltage at the lantern'],
        ['Light appears dim or wrong colour', 'Dirty or faded filter / lens, wrong lamp, low voltage', 'Clean or replace filter / lens with approved parts; check lamp type and voltage'],
        ['Spare half of a double lantern does not light', 'Lamp or LED module failed unnoticed, circuit or selector fault', 'Test the spare regularly; check lamp, circuit and selector'],
        ['NUC / RAM lights do not work', 'Rarely used circuit, lamp failed, switch or fuse fault', 'Test regularly; check lamps, fuses and switches'],
        ['Signalling lamp dead on battery', 'Battery at end of life, charger fault', 'Check battery and charger; replace per maker'],
        ['Earth fault alarm when lights switched on', 'Water in a lantern or junction box, damaged cable', 'Isolate circuits in turn to find the faulty one; dry and reseal']]) + NOTE
    ],
    ['survey', '📋', 'Survey & audit points', () =>
      L([
        'All lights shown correctly for the vessel’s status; arcs not obstructed.',
        'Failure alarm works for every lantern – <b>especially after LED retrofit</b>.',
        'Both supplies available and the changeover works.',
        'Spare lamps of the approved type on board; spare fuses for the panel.',
        'NUC and other signal lights operable from the panel; signalling lamp and its independent supply work.',
        'Lanterns carry type approval markings; no improvised fittings or wrong lamps.',
        'Defects that cannot be fixed are recorded, reported to the company and, where required, to flag / class – PSC may detain for inoperative required equipment.']) + NOTE
    ],
    ['refs', '📚', 'References', () =>
      TB(['Document', 'What this guide uses it for'], [
        ['COLREG – International Regulations for Preventing Collisions at Sea, Rules (Part C)', 'Which lights are shown, arcs (Rule 21), visibility ranges (Rule 22), NUC / RAM lights (Rule 27), anchor and aground lights (Rule 30)'],
        ['COLREG Annex I – Positioning and technical details of lights and shapes', 'Positioning, horizontal and vertical sectors, colour specification and intensity of lights'],
        ['SOLAS Chapter II-1 – emergency source of electrical power', 'Navigation lights among the services supplied by the emergency source']]) +
      `<p>Class rules give the requirements for the navigation light panel, its supplies, changeover and failure alarms. The lantern type approval and the panel and lantern makers’ manuals give the actual values for each vessel.</p>` + NOTE
    ]
  ];
  ETO.page({
    title: 'Navigation Lights (Guide)', icon: '💡', accent: '#ca8a04',
    subtitle: 'The ETO’s view of navigation lights – the control panel, two supplies and changeover, failure alarms, double lanterns, signal lights, COLREG arcs, ranges and Annex I, lantern types and LED retrofit, maintenance, troubleshooting and survey points.',
    refs: ['COLREG Rules 21–22', 'COLREG Annex I', 'SOLAS Ch. II-1'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
