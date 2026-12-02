(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const NOTE = '<p>General guidance only. COLREG, SOLAS, the flag Administration, class rules, the lantern type approval and the panel and lantern makers’ manuals always govern. Items labelled “common practice” must be confirmed with the maker / company procedure.</p>';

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
      `<p>Smaller vessels have shorter required ranges (COLREG Rule 22). Exact cut-off angles, vertical sector requirements and intensity calculation are in Annex I.</p>` +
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
      H('Two supplies and changeover') + L([
        'Typically <b>two independent supplies</b>: one from the MSB and one from the ESB (or main + emergency), with automatic or manual changeover – class rules govern.',
        'Navigation lights are among the services the emergency source of power must supply (SOLAS Chapter II-1 emergency source requirements) – see the ' + A('switchboards.html', 'MSB &amp; ESB guide') + '.',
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
        ['Morse / daylight signalling lamp', 'Independent battery supply on many ships; check lamp and battery'],
        ['Signal mast lights', 'Other all-round signal lights as fitted for the vessel’s trade'],
        ['Suez / Panama canal lights', 'Special lights required by the canal authorities, as fitted'],
        ['Whistle lights and other special signals', 'As fitted']]) +
      H('ETO points') + L([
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
      `<p>Where the panel has a data link, protocol detail is in ${A('indcomms.html', 'Industrial Communications')} and ${A('network.html', 'Network &amp; Serial Calculators')}. Alert handling on the bridge: ${A('bam.html', 'Bridge Alert Management')}. Main and emergency supplies: ${A('switchboards.html', 'MSB &amp; ESB guide')}.</p>` + NOTE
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
        ['COLREG – International Regulations for Preventing Collisions at Sea, Rules (Part C)', 'Which lights are shown, arcs (Rule 21), visibility ranges (Rule 22), NUC / RAM lights (Rule 27), anchor lights (Rule 30)'],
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
