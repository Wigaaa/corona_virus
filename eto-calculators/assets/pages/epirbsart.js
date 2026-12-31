(function () {
  const { heading: H, stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const NOTE = '<p>Summary for orientation only. SOLAS Chapters III and IV as amended, the IMO performance standards, the flag Administration’s requirements, the radio surveyor and the maker’s manual always govern. Values labelled “common practice” must be confirmed with the maker or company procedure.</p>';
  const SG = (pts, p) => `<polyline class="ar dash" data-p="${p}" points="${pts}" marker-end="url(#ah)"/>`;
  const SRC = [
    ['IMO – Resolution MSC.471(101), performance standards for float-free EPIRBs operating on 406 MHz (installed on or after 1 July 2022)', 'https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/MSCResolutions/MSC.471(101).pdf'],
    ['IMO – Resolution A.810(19), performance standards for float-free satellite EPIRBs on 406 MHz (installed before 1 July 2022)', 'https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/AssemblyDocuments/A.810(19).pdf'],
    ['IMO – MSC.1/Circ.1040/Rev.2, guidelines on annual testing of EPIRBs (18 October 2021)', 'https://wwwcdn.imo.org/localresources/en/OurWork/Safety/Documents/Documents%20relevant%20to%20GMDSS/MSC.1-Circ.1040-Rev.2.pdf'],
    ['IMO – MSC.1/Circ.1039/Rev.1, guidelines for shore-based maintenance of EPIRBs (18 October 2021)', 'https://wwwcdn.imo.org/localresources/en/OurWork/Safety/Documents/Documents%20relevant%20to%20GMDSS/MSC.1-Circ.1039-Rev.1.pdf'],
    ['IMO – Resolution A.802(19), performance standards for survival craft radar transponders (SART)', 'https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/AssemblyDocuments/A.802(19).pdf'],
    ['IMO – Resolution MSC.247(83), amendments to A.802(19) (SARTs installed on or after 1 January 2010)', 'https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/MSCResolutions/MSC.247(83).pdf'],
    ['IMO – Resolution MSC.246(83), performance standards for survival craft AIS-SARTs', 'https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/MSCResolutions/MSC.246(83).pdf'],
    ['IMO – Resolution MSC.515(105), performance standards for survival craft portable two-way VHF radiotelephones (installed on or after 1 January 2024)', 'https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/MSCResolutions/MSC.515(105).pdf'],
    ['IMO – Resolution MSC.149(77), earlier portable two-way VHF standard (installed 1 July 2005 to 31 December 2023)', 'https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/MSCResolutions/MSC.149(77).pdf']];

  // ---------- Figure 3 (new): EPIRB in its float-free bracket ----------
  const FIG3 = () => { const D = ETO.D;
    const s =
      D.hs('plate', `<rect class="hit" x="70" y="50" width="200" height="300"/><rect x="70" y="50" width="200" height="300" rx="8" style="fill:var(--card);stroke:currentColor;stroke-width:1.6"/>`) +
      D.hs('pic', `<rect x="82" y="62" width="30" height="36" rx="3" style="fill:color-mix(in srgb,#2563eb 14%,var(--card));stroke:#2563eb;stroke-width:1.4"/>` + D.t(97, 86, 'i', 'sy')) +
      D.hs('ep', `<line x1="170" y1="120" x2="170" y2="72" stroke="currentColor" stroke-width="3"/><rect x="125" y="120" width="90" height="180" rx="18" style="fill:#f59e0b;stroke:#b45309;stroke-width:1.8"/>` + `<text x="170" y="215" text-anchor="middle" style="fill:#1c1917;font-weight:700;font-size:15px">EPIRB</text>`) +
      D.hs('cov', `<rect class="hit" x="114" y="100" width="12" height="208"/><rect x="118" y="104" width="104" height="204" rx="22" fill="none" stroke="currentColor" stroke-width="2"/>`) +
      D.w('170,308 170,312') + D.dot(170, 310) +
      D.hs('hru', `<rect x="140" y="312" width="60" height="22" rx="4" style="fill:color-mix(in srgb,#2563eb 22%,var(--card));stroke:#2563eb;stroke-width:1.6"/>` + D.t(170, 328, 'HRU', 'bs')) +
      D.w('215,268 245,268') + D.dot(215, 268) +
      D.hs('lan', `<rect class="hit" x="240" y="258" width="30" height="30"/><path d="M245 268c0-8 20-8 20 0s-20 8-20 0M245 276c0-8 20-8 20 0s-20 8-20 0" fill="none" stroke="#b45309" stroke-width="2"/>`) +
      D.t(170, 372, 'Float-free bracket (simplified)', 'lb') +
      D.box(420, 108, 190, 40, 'ID label', 'Hex ID · MMSI · AIS ID', 'id') + D.w('420,128 215,128') + D.dot(215, 128) +
      D.box(420, 156, 190, 40, 'Battery expiry date', 'on the beacon', 'bat') + D.w('420,176 215,176') + D.dot(215, 176) +
      D.box(420, 204, 190, 40, 'Next SBM due', 'service provider label', 'sbm') + D.w('420,224 215,224') + D.dot(215, 224) +
      D.box(420, 252, 190, 40, 'Lanyard', 'stowed – not tied to ship', 'lanb') + D.w('420,272 265,272') + D.dot(265, 272) +
      D.box(420, 303, 190, 40, 'HRU expiry / service', 'date on the unit', 'hrub') + D.w('420,323 200,323') + D.dot(200, 323) +
      D.box(640, 40, 190, 50, 'Bridge remote activation', 'optional', 'rem') + SG('735,40 735,22 240,22 240,48', 'r');
    return ETO.fig({ id: 'brk', title: 'EPIRB in its float-free bracket – what to check (simplified, tap a part)', w: 860, h: 390, minw: 640, svg: s,
      keys: {
        plate: ['Float-free bracket', 'Mounted where the EPIRB can float free without obstruction (annual test item 4.1). An installed EPIRB must release itself and float free before reaching a depth of 4 m at any list or trim (MSC.471(101) 2.6.3).'],
        pic: ['Pictorial instructions', 'Pictorial instructions for manual operation must be visible at the beacon location (MSC.1/Circ.1040/Rev.2 4.17).'],
        ep: ['EPIRB', 'Automatic float-free type, activated automatically after floating free and also by hand. Manual activation needs at least two independent actions, and the beacon must not activate automatically after it has been removed from the bracket by hand (MSC.471(101) 3.3–3.4).'],
        cov: ['Cover / retaining arrangement', 'Holds the EPIRB in the bracket until the HRU releases it. Arrangement varies by maker – follow the maker’s installation drawing.'],
        hru: ['Hydrostatic release unit', 'Releases the EPIRB at depth if the ship sinks.'],
        lan: ['Buoyant lanyard', 'For tethering to a liferaft, lifeboat or person in the water – not to the ship (MSC.471(101) 2.3.10).'],
        id: ['Identification label', 'The 15 Hex ID (first-generation) or 23 Hex ID (second-generation), other required identity data and, if fitted, the AIS User ID must be clearly marked; the annual test checks that the decoded signal matches the label (Circ.1040/Rev.2 4.4–4.5). The AIS User ID has the format 974XXYYYY (Circ.1039/Rev.1 12.1).'],
        bat: ['Battery expiry date', 'Marked on the outside of the beacon (MSC.471(101) Part A 5.2). Checked at the annual test (Circ.1040/Rev.2 4.8).'],
        sbm: ['Next shore-based maintenance', 'After shore-based maintenance the provider fixes a label with its name and the date the next SBM is due; the report is kept on board (Circ.1039/Rev.1 13.1).'],
        lanb: ['Lanyard check', 'Firmly attached, in good condition, neatly stowed and not tied to the vessel or the bracket (Circ.1040/Rev.2 4.15).'],
        hrub: ['HRU expiry or service date', 'Disposable HRUs are replaced when their expiry date has passed; others are serviced at intervals not exceeding 12 months (SOLAS III/20.9). The annual EPIRB test checks the HRU and its expiry date (Circ.1040/Rev.2 4.9).'],
        rem: ['Remote activation (optional)', 'Local manual activation is required; remote activation from the navigating bridge may also be provided while the EPIRB is in its float-free mounting (MSC.471(101) 2.6.1).'] } });
  };

  const FIG1 = () => { const D = ETO.D; const ep = (x, y) => `<rect x="${x - 7}" y="${y - 16}" width="14" height="30" rx="4" style="fill:#f59e0b;stroke:#b45309;stroke-width:1.6"/><line x1="${x}" y1="${y - 16}" x2="${x}" y2="${y - 32}" stroke="currentColor" stroke-width="2"/>`;
const hull = `<path class="blk" d="M40 120H420L390 175H70Z"/><rect class="blk" x="300" y="72" width="80" height="48" rx="3"/>`;
return ETO.fig({ id: 'gep', title: 'Float-free EPIRB – from release to rescue', w: 860, h: 380, minw: 680,
  svg: `<rect x="0" y="150" width="480" height="230" style="fill:color-mix(in srgb,#2563eb 9%,transparent)"/>` + D.hs('sea', `<path d="M0 150q20-8 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0" fill="none" stroke="#2563eb" stroke-width="2"/>`) + D.t(12, 142, 'sea', 'bs', 'start') +
    `<g data-v="a">` + D.hs('ship', hull) + D.hs('ep', ep(340, 56) + `<rect x="330" y="62" width="20" height="10" fill="currentColor" opacity=".6"/>`) + D.t(360, 44, 'EPIRB in bracket', 'lb', 'start') + D.t(360, 60, 'with HRU', 'bs', 'start') + `</g>` +
    `<g data-v="b c d"><g transform="translate(0 175) rotate(-8 230 120)" opacity=".55">${hull}</g>` + D.hs('ep2', ep(250, 140)) + D.t(270, 128, 'floats free · activates', 'lb', 'start') + D.t(90, 200, 'HRU releases at depth', 'bs', 'start') + `</g>` +
    D.hs('sat', `<rect x="548" y="40" width="26" height="18" rx="3" class="sym"/><rect x="516" y="44" width="28" height="10" style="fill:#2563eb;opacity:.6"/><rect x="578" y="44" width="28" height="10" style="fill:#2563eb;opacity:.6"/>`) + D.t(561, 82, 'Cospas-Sarsat satellite', 'bs') +
    `<g data-v="c d"><line class="ar dash c2" x1="258" y1="110" x2="540" y2="58" marker-end="url(#ah)"/>` + D.t(410, 72, '406 MHz alert', 'lb') + `</g>` +
    `<polyline class="ar" data-p="g" points="606,50 740,50 740,168" marker-end="url(#ah)"/>` + D.box(640, 170, 200, 50, 'Ground segment', 'receiving station → MCC', 'gs', 'g') +
    `<polyline class="ar" data-p="r" points="740,220 740,258" marker-end="url(#ah)"/>` + D.box(640, 260, 200, 50, 'RCC', 'rescue co-ordination centre', 'rcc', 'r', 'grn') +
    `<polyline class="ar" data-p="r" points="640,285 620,285" marker-end="url(#ah)"/>` + D.box(450, 260, 170, 50, 'SAR units', 'aircraft · ships', 'sar', 'r') +
    `<g data-v="d"><line class="ar dash" x1="262" y1="156" x2="466" y2="258" marker-end="url(#ah)"/>` + D.t(432, 190, '121.5 MHz homing', 'bs', 'start') + `</g>`,
  steps: [
    { t: 'Stowed', d: 'Float-free EPIRB in its bracket with a hydrostatic release unit (HRU), where it can float free. It can also be activated manually.', show: ['a'] },
    { t: 'Ship sinks', d: 'At depth the HRU releases the EPIRB; it floats to the surface and activates automatically.', show: ['b'] },
    { t: 'Distress alert', d: 'The EPIRB transmits a 406 MHz distress message through the Cospas-Sarsat system, with the beacon identity and – for GNSS-equipped beacons – the position. The battery must run it for at least 48 hours (IMO performance standard).', show: ['c'] },
    { t: 'Rescue', d: 'The alert is passed through the Cospas-Sarsat ground segment to the rescue co-ordination centre, which tasks SAR units. They home in on the 121.5 MHz signal; EPIRBs installed on or after 1 July 2022 also send an AIS locating signal (MSC.471(101)).', show: ['d'], live: ['g', 'r'] }],
  keys: {
    sea: ['Sea surface', 'The EPIRB floats on the surface after release.'],
    ship: ['Ship', 'Mount the EPIRB where it can float free, clear of obstructions.'],
    ep: ['EPIRB in bracket with HRU', 'Check the battery and HRU expiry dates, registration and coding. Disposable HRUs replaced when expired; serviceable HRUs serviced at intervals not exceeding 12 months (SOLAS III/20).'],
    ep2: ['EPIRB floating', 'Transmitting on 406 MHz with a 121.5 MHz homing signal.'],
    sat: ['Cospas-Sarsat satellite', 'Receives the 406 MHz distress message.'],
    gs: ['Ground segment', 'Ground receiving stations and mission control centres pass the alert to the responsible RCC.'],
    rcc: ['Rescue co-ordination centre', 'Uses the registration data – it must match the ship (checked at survey and in the annual test).'],
    sar: ['Search and rescue units', 'Home in on the 121.5 MHz signal.'] } }); };
  const FIG2 = () => { const D = ETO.D; const cx = 190, cy = 175, b = 50 * Math.PI / 180, P = r => [cx + r * Math.sin(b), cy - r * Math.cos(b)];
const dots = [...Array(12)].map((_, i) => { const p = P(80 + i * 6); return `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="2.6" fill="#16a34a"/>`; }).join('');
const S = P(80);
return ETO.fig({ id: 'gsr', title: 'How a SART and an AIS-SART appear on the displays (qualitative)', w: 860, h: 340, minw: 640,
  svg: D.t(190, 18, 'RADAR (9 GHz X-band)', 'zn') + D.hs('ppi', `<circle cx="${cx}" cy="${cy}" r="150" style="fill:color-mix(in srgb,#16a34a 6%,var(--card));stroke:currentColor;stroke-width:1.6"/>`) +
    D.hs('own', `<circle cx="${cx}" cy="${cy}" r="6" style="fill:var(--card);stroke:var(--accent);stroke-width:2.4"/>`) + D.t(cx - 10, cy + 20, 'own ship', 'bs', 'end') +
    D.hs('dots', dots + `<line class="hitp" x1="${S[0]}" y1="${S[1]}" x2="${P(150)[0]}" y2="${P(150)[1]}"/>`) + D.hs('sp', `<circle cx="${S[0].toFixed(1)}" cy="${S[1].toFixed(1)}" r="7" fill="none" stroke="#dc2626" stroke-width="2"/>`) +
    `<line x1="${cx}" y1="${cy}" x2="${P(150)[0].toFixed(1)}" y2="${P(150)[1].toFixed(1)}" stroke="currentColor" stroke-dasharray="3 5" opacity=".5"/>` +
    D.t(S[0] - 12, S[1] + 4, 'SART', 'warn', 'end') + D.t(276, 46, 'dots lead outward', 'bs', 'start') + D.t(276, 60, 'along its bearing', 'bs', 'start') +
    `<line x1="430" y1="20" x2="430" y2="330" stroke="currentColor" stroke-dasharray="4 6" opacity=".45"/>` +
    D.t(640, 18, 'AIS DISPLAY / ECDIS', 'zn') + `<rect x="470" y="30" width="340" height="230" rx="10" style="fill:var(--card);stroke:var(--line-2)"/>` +
    D.hs('own2', `<path d="M600 210l8 -22 8 22z" class="sym"/>`) + D.t(624, 214, 'own ship', 'bs', 'start') +
    D.hs('as', `<circle cx="640" cy="100" r="13" fill="none" stroke="#dc2626" stroke-width="2.6"/><path d="M631 91l18 18M649 91l-18 18" stroke="#dc2626" stroke-width="2.6"/>`) + D.t(662, 96, 'AIS-SART', 'warn', 'start') + D.t(662, 112, '“SART ACTIVE”', 'bs', 'start') +
    D.t(640, 286, 'Test transmissions show “SART TEST”.', 'bs') + D.t(640, 306, 'Symbol per the display standard (IEC 62288).', 'bs'),
  keys: {
    ppi: ['Radar display', 'A radar SART replies when it is interrogated by a 9 GHz X-band radar.'],
    own: ['Own ship', 'Centre of the display.'],
    dots: ['SART reply', 'A line of 12 dots leading outward from the SART position along its bearing.'],
    sp: ['SART position', 'The SART is at the dot nearest own ship.'],
    own2: ['Own ship', 'On the AIS display or ECDIS.'],
    as: ['AIS-SART', 'Transmits position and identity on the AIS channels; reported as an AIS-SART on AIS displays and ECDIS.'] } }); };
  const S = [
    ['overview', '🆘', 'Overview', () =>
      '<p>Three pieces of GMDSS equipment go with the crew when the ship is abandoned: the <b>satellite EPIRB</b> raises the alarm and gives the position, the <b>SART or AIS-SART</b> lets rescue units find the survival craft on radar or AIS, and the <b>portable two-way VHF</b> gives voice contact on scene. The ETO usually looks after their tests, batteries, expiry dates and records.</p>' +
      TB(['Equipment', 'What it does', 'Carriage'], [
        ['Float-free satellite EPIRB', '406 MHz distress alert via Cospas-Sarsat, 121.5 MHz homing, GNSS position, AIS locating signal (newer beacons)', 'SOLAS Chapter IV (all sea areas)'],
        ['Radar SART / AIS-SART', 'Shows the survival craft on a 9 GHz radar (SART) or on AIS displays and ECDIS (AIS-SART)', 'SOLAS III/6'],
        ['Portable two-way VHF', 'Voice on channel 16 and at least one other channel between survival craft, ship and rescue units', 'SOLAS III/6']]) +
      L([
        'The rest of the GMDSS – sea areas, fixed radio, power and the radio survey: ' + A('gmdss.html', 'GMDSS &amp; Radio Equipment') + '.',
        'Fixed VHF and MF/HF installations: ' + A('vhfmfhf.html', 'VHF &amp; MF/HF Radio') + '. AIS targets and symbols: ' + A('ais.html', 'AIS') + '.',
        'Lifeboats and davits: ' + A('lsadavit.html', 'Lifeboat &amp; Rescue Boat Launching') + '.']) + NOTE
    ],
    ['epirb', '📡', 'Satellite EPIRB', () =>
      FIG1() +
      H('Which standard applies') + L([
        'Float-free EPIRBs installed on or after <b>1 July 2022</b>: <b>MSC.471(101)</b>.',
        'Installed before 1 July 2022: <b>A.810(19)</b> as amended by MSC.56(66) and MSC.120(74).',
        'Both work on <b>406 MHz</b> through the Cospas-Sarsat system.']) +
      H('What MSC.471(101) requires') + L([
        'Automatic <b>float-free</b> type, activated automatically after floating free, and capable of manual activation and deactivation.',
        'A <b>GNSS receiver</b> with an indication that GNSS reception is satisfactory or not. When activated, the position is updated at least every <b>5 minutes</b>.',
        'A <b>121.5 MHz homing</b> signal, mainly for aircraft, with a duty cycle of at least 50 %.',
        'An <b>AIS locating signal</b>, which starts after the first 406 MHz satellite message. It sends the beacon’s 15 Hex ID in AIS message 14, alternating with the text “EPIRB ACTIVE”, and shows when the position is more than 5 minutes old.',
        'Battery capacity for at least <b>48 hours</b>.',
        'Releases and floats free <b>before reaching 4 m</b> depth at any list or trim. Watertight at 10 m for 5 minutes, survives a 20 m drop into water.',
        'Yellow / orange with retroreflective material, a low duty-cycle light (0.75 cd) at night, and a buoyant lanyard for tethering to a liferaft, lifeboat or person – <b>not to the ship</b>.',
        'Operates at −20 °C to +55 °C; stowage −30 °C to +70 °C.']) +
      H('Activation') + L([
        'Manual distress alert only by a dedicated, clearly marked activator protected against inadvertent operation, needing at least <b>two independent actions</b>.',
        'The EPIRB must <b>not</b> activate automatically after it has been removed from the bracket by hand – so a beacon carried to a survival craft has to be switched on.',
        'Local manual activation is required; remote activation from the bridge may also be provided while the EPIRB is in its bracket.']) +
      H('Identity and registration') + L([
        'Each 406 MHz message carries a unique beacon identification code. For C/S T.001 beacons it starts with the 3-digit <b>MID</b> of the country of registration, followed preferably by the trailing 6 digits of the ship’s MMSI (or a serial number or call sign).',
        'Second-generation (C/S T.018) beacons use a 23 Hex ID; first-generation beacons a 15 Hex ID.',
        'The labels must show brief instructions, the <b>battery expiry date</b> and the programmed identity codes.',
        'The beacon must be registered in the national database or the International Beacon Registration Database – checked at every annual test.']) + NOTE
    ],
    ['sart', '📍', 'SART & AIS-SART', () =>
      FIG2() +
      H('Radar SART (A.802(19))') + L([
        'A 9 GHz transponder. When a search radar interrogates it, it replies and shows on the radar display as a line of equally spaced dots leading outward from its position.',
        'Battery: <b>96 hours on standby</b>, then <b>8 hours</b> of transmissions while continuously interrogated.',
        'Must respond to a ship’s navigation radar (antenna 15 m high) at up to at least <b>5 nautical miles</b>, and to an aircraft radar at 3,000 ft at up to <b>30 nautical miles</b>.',
        'The antenna should be at least <b>1 m above sea level</b> – use the pole supplied to fit the survival craft’s antenna pocket.',
        'Visual and / or audible indication of correct operation and that a radar has triggered it; standby indication.',
        'SARTs installed on or after 1 January 2010 may use horizontal or circular polarisation (MSC.247(83)).',
        'If it is tested with the ship’s own 9 GHz radar, keep the test to <b>a few seconds</b> to avoid interference with other radars and save the battery (A.802(19) footnote).']) +
      H('AIS-SART (MSC.246(83))') + L([
        'Sends position, static and safety information on AIS. It has its own position source, and is shown on AIS displays and ECDIS, clearly different from a ship’s AIS.',
        'Transmits within <b>1 minute</b> of activation and reports every minute or less. It keeps transmitting even if its position source fails.',
        'Battery: <b>96 hours</b>, plus enough for testing.',
        'Detectable at <b>5 nautical miles</b> over water. The antenna should be at least 1 m above sea level.',
        'Can be tested for all functions using specific test information. Test transmissions show as “SART TEST”.']) +
      H('How many (SOLAS III/6)') + L([
        'Passenger ships and cargo ships of 500 GT and upwards: at least one SART (radar or AIS) on each side of the ship.',
        'Cargo ships of 300 GT up to 500 GT: at least one.',
        'Stow them so they can be quickly placed in any survival craft, and mark the stowage positions.']) + NOTE
    ],
    ['vhf', '📻', 'Portable two-way VHF', () =>
      H('Which standard applies') + TB(['Installed', 'Performance standard'], [
        ['On or after 1 January 2024', 'MSC.515(105)'],
        ['1 July 2005 – 31 December 2023', 'MSC.149(77)'],
        ['23 November 1996 – 30 June 2005', 'A.809(19), annex 1'],
        ['Before 23 November 1996', 'A.762(18), annex 1']]) +
      H('Main requirements (MSC.515(105))') + L([
        'Channel <b>16</b> (156.800 MHz) and at least one other channel, single-frequency voice only. It must be possible to see that channel 16 is selected in any light.',
        'Effective radiated power at least <b>0.25 W</b>. Above 1 W, a switch must reduce it to 1 W or less. On on-board channels, output must not exceed 1 W.',
        'Ready within 5 seconds of switching on. Usable with immersion-suit gloves and single-handed (except channel selection).',
        'Watertight at 1 m for 5 minutes; survives a 1 m drop onto a hard surface. Yellow / orange, or with a yellow / orange strip.',
        'Wrist or neck strap with a weak link so the user cannot be trapped.']) +
      H('Primary battery') + L([
        'A dedicated <b>primary battery</b> for distress use, with a non-replaceable <b>seal</b> showing it has not been used.',
        'Capacity for <b>8 hours</b> at the highest rated power with a 1:9 duty cycle (6 s transmit, 6 s receive above squelch, 48 s receive below squelch).',
        'Shelf life at least 2 years. <b>Expiry date = date of manufacture of the cells + shelf life</b>, printed on the outside. A broken seal makes the expiry date void.',
        'Rechargeable batteries for everyday use must have a colour or marking so they cannot be confused with the distress battery.',
        'Common practice: do not use the GMDSS portables for daily cargo or mooring work unless they have a separate rechargeable battery – follow flag guidance.']) +
      H('How many (SOLAS III/6)') + L([
        'At least <b>three</b> on every passenger ship and on cargo ships of 500 GT and upwards.',
        'At least <b>two</b> on cargo ships of 300 GT up to 500 GT.']) + NOTE
    ],
    ['hru', '🔩', 'Bracket, HRU & lanyard', () =>
      FIG3() +
      H('Hydrostatic release units (SOLAS III/20.9)') + L([
        'Disposable HRUs are <b>replaced when their expiry date has passed</b>. The expiry date is marked on the unit.',
        'Non-disposable HRUs are <b>serviced at intervals not exceeding 12 months</b> at a competent servicing station. The Administration may extend this to 17 months where that is proper and reasonable.',
        'Install the HRU exactly as the maker’s drawing shows – the wrong unit or a wrong installation can stop the EPIRB floating free.']) +
      H('Installation checks') + L([
        'Bracket positioned so the EPIRB can float free without obstruction – clear of masts, rails and structure above it.',
        'Lanyard firmly attached, in good condition, neatly stowed, and <b>not tied to the vessel or the bracket</b>.',
        'Pictorial instructions for manual operation visible at the beacon location, and the operating manual on board.',
        'Some brackets have an interlock that prevents activation before release; follow the maker for testing with the beacon in the bracket.']) + NOTE
    ],
    ['annual', '📋', 'Annual test & shore-based maintenance', () =>
      H('Intervals') + TB(['What', 'Interval', 'Basis'], [
        ['Annual test of the EPIRB', 'Not exceeding 12 months (Administration may extend to 17 months)', 'SOLAS IV/15.9; MSC.1/Circ.1040/Rev.2'],
        ['Shore-based maintenance (SBM)', 'As set by the flag State, not exceeding 5 years', 'SOLAS IV/15; MSC.1/Circ.1039/Rev.1 4.2'],
        ['EPIRB battery', 'At expiry date, and recommended at each SBM', 'MSC.1/Circ.1039/Rev.1 4.2'],
        ['Disposable HRU', 'When its expiry date has passed', 'SOLAS III/20.9'],
        ['Non-disposable HRU', 'Not exceeding 12 months', 'SOLAS III/20.9']]) +
      H('Annual test – what is checked (Circ.1040/Rev.2)') +
      '<p>Normally done by the radio surveyor at the annual radio survey, using test equipment and the beacon’s self-test mode so that no distress call reaches the satellites.</p>' +
      L([
        'Bracket position and mounting for free float-off; visual check of beacon and bracket for damage, cracks or water ingress.',
        'Self-test, including the GNSS self-test where fitted.',
        'Identity marked on the outside (15 or 23 Hex ID, AIS User ID); decoded signal matches the label; MMSI or call sign matches the ship.',
        'Registration verified in the national or international beacon database.',
        'Battery expiry date; HRU and its expiry date.',
        'Emission on 406 MHz, on 121.5 MHz where possible, and on AIS where fitted – in self-test mode or with a suitable device.',
        'SBM done by an approved provider at the required interval.',
        'Beacon refitted in its bracket and <b>no transmission started</b>; lanyard checked; manual and pictorial instructions present.']) +
      H('Shore-based maintenance (Circ.1039/Rev.1)') + L([
        'Done by an approved provider with calibrated test equipment, maker’s manuals and original-specification batteries. All live tests in an RF-screened room.',
        'Self-test before and after, battery and service-part change, live checks of the 406 MHz signal and coding, 121.5 MHz sweep tone, AIS message and GNSS position, and a waterproof test.',
        'The provider fixes a label with its name and the next SBM due date, and issues a report – <b>keep a copy on board</b>.',
        'A service exchange EPIRB must be coded to match the ship’s registration – check the label and decode before fitting it.']) + NOTE
    ],
    ['checks', '🗓️', 'Routine checks & expiry dates', () =>
      TB(['Item', 'Check', 'Basis'], [
        ['EPIRB', 'Self-test, visual check of bracket, HRU, lanyard and labels, expiry dates', 'Common practice / flag radio log format – confirm with company procedure'],
        ['SART / AIS-SART', 'Self-test (radar SART only briefly with own radar), battery expiry date, stowage marked', 'Common practice; A.802(19) footnote'],
        ['Portable VHF', 'Working check on a working channel, primary battery seal intact, expiry date, chargers', 'Common practice; MSC.515(105) 12–13'],
        ['Records', 'Annual test report and SBM report on board; dates in the radio log', 'Circ.1039/Rev.1 13.1']]) +
      L([
        'Make a list of every expiry date: EPIRB battery, HRU, SART and AIS-SART batteries, VHF primary batteries. Order replacements well before they expire, and check that spares are not close to expiry themselves.',
        'Never carry out a live test of the EPIRB on board. If a distress signal is sent by accident, stop it at once and inform the nearest RCC and the Cospas-Sarsat MCC (Circ.1040/Rev.2 3).',
        'Planned maintenance: ' + A('maintenance.html', 'Preventive Maintenance &amp; Spares') + '.']) + NOTE
    ],
    ['trouble', '🔧', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely causes', 'Check'], [
        ['EPIRB self-test fails', 'Battery depleted or expired, internal fault', 'Check expiry; repeat per maker; send to an approved station – a failed EPIRB affects the certificate'],
        ['GNSS self-test fails', 'GNSS reception poor during the test, GNSS fault', 'Repeat per maker (common practice: with a clear view of the sky); if it still fails, send for service'],
        ['Decoded ID does not match the label', 'Beacon reprogrammed or exchanged, wrong label', 'Do not fit it; have it recoded by an approved provider and update the registration'],
        ['SART self-test fails', 'Battery depleted or expired, unit fault', 'Replace battery or unit per maker; record and inform the Master'],
        ['Portable VHF dead in an emergency check', 'Everyday battery flat, primary battery expired or seal broken', 'Fit a sealed primary battery in date; separate everyday batteries from distress batteries'],
        ['Inadvertent EPIRB alert', 'Button pressed during testing or cleaning, beacon activated when removed', 'Switch off, inform the RCC and the Cospas-Sarsat MCC at once, log it – see the GMDSS false alerts section']]) +
      L(['General method: ' + A('troubleshoot.html', 'Troubleshooting Assistant') + '.']) + NOTE
    ],
    ['survey', '🔍', 'Survey points', () =>
      TB(['Item', 'What the surveyor looks at'], [
        ['EPIRB', 'Registration, coding matching the ship, annual test report, SBM report and label, battery and HRU expiry dates, mounting for free float-off, lanyard'],
        ['SART / AIS-SART', 'Number per SOLAS III/6, self-test, battery expiry, stowage and marking'],
        ['Portable VHF', 'Number per SOLAS III/6, primary batteries sealed and in date, working check'],
        ['Documents', 'EPIRB operating manual, pictorial instructions at the beacon, radio log entries']]) +
      L(['The full radio survey: ' + A('gmdss.html', 'GMDSS &amp; Radio Equipment') + '. Surveys and certificates: ' + A('survey.html', 'Surveys, Audits &amp; Class') + '.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'Which standard each unit was built to – it depends on the installation date.',
        'How to read the EPIRB label: Hex ID, MMSI, AIS User ID (974…), battery expiry and next SBM date.',
        'A beacon taken out of the bracket by hand does not switch itself on – the crew must activate it.',
        'Test the radar SART with the ship’s radar only for a few seconds.',
        'The portable VHF primary battery is for distress only: keep it sealed and in date.',
        'Keep the annual test report and SBM report on board for the surveyor.',
        'After an accidental alert: stop it, inform the RCC and the Cospas-Sarsat MCC, record it.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>Documents used to check the facts on this page. SOLAS Chapter III and IV references are as quoted in these IMO documents and in the GMDSS guide. Links open in a new tab; pages can move or change.</p>' + sourceList(SRC)
    ]
  ];
  ETO.page({
    title: 'EPIRB, SART & Portable VHF (Guide)', icon: '🆘', accent: '#1d4ed8',
    subtitle: 'Survival craft GMDSS equipment for the ETO: 406 MHz EPIRB (MSC.471(101)), float-free bracket and HRU, radar SART and AIS-SART, portable two-way VHF (MSC.515(105)), annual test, shore-based maintenance, expiry dates and survey points.',
    refs: ['SOLAS III/6, III/20.9', 'SOLAS IV/15.9', 'MSC.471(101)', 'MSC.1/Circ.1040/Rev.2', 'MSC.1/Circ.1039/Rev.1', 'A.802(19)', 'MSC.246(83)', 'MSC.515(105)'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
