(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const NOTE = '<p>General guidance only. SOLAS Chapter V as amended, the flag State, the classification society, the equipment type approval and the makers’ manuals always govern. Values labelled “common practice” must be confirmed with the maker / company procedure.</p>';

  const NF1 = () => { const D = ETO.D; const arc = (y, up) => `<path d="M200 ${y}q30 ${up ? -14 : 14} 60 0M190 ${y + (up ? 10 : -10)}q40 ${up ? -18 : 18} 80 0" fill="none" stroke="#16a34a" stroke-width="3" stroke-linecap="round"/>`;
return ETO.fig({ id: 'esp', title: 'Echo sounder – pulse, echo and depth', w: 820, h: 340, minw: 640,
  svg: D.hs('sea', `<path d="M20 60q20-6 40 0t40 0M400 60q20-6 30 0t30 0" fill="none" stroke="#2563eb" stroke-width="2"/>`) + D.t(24, 52, 'sea surface', 'bs', 'start') +
    D.hs('hull', `<path class="blk" d="M100 40H400V96Q400 112 380 112H120Q100 112 100 96Z"/>`) + D.t(130, 84, 'hull', 'bs', 'start') +
    D.hs('tdr', `<path class="sym" d="M212 112h36l-6 10h-24z"/>`) +
    D.hs('beam', `<path d="M222 122L170 300H290L238 122Z" style="fill:color-mix(in srgb,#2563eb 8%,transparent);stroke:#2563eb;stroke-dasharray:4 5"/>`) +
    D.hs('bed', `<path d="M20 304q25-8 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0" fill="none" stroke="#d97706" stroke-width="3"/>`) + D.t(30, 326, 'seabed', 'bs', 'start') +
    `<g data-v="a">` + arc(140, false) + `<line class="ar" style="color:#16a34a" x1="230" y1="156" x2="230" y2="196" marker-end="url(#ah)"/>` + D.t(290, 150, 'pulse down', 'lb', 'start') + `</g>` +
    `<g data-v="b">` + arc(282, false) + D.t(300, 284, 'reflects', 'lb', 'start') + `</g>` +
    `<g data-v="c">` + arc(150, true) + `<line class="ar" style="color:#16a34a" x1="230" y1="200" x2="230" y2="160" marker-end="url(#ah)"/>` + D.t(290, 160, 'echo up', 'lb', 'start') + `</g>` +
    D.hs('dep', `<line class="ar" x1="370" y1="122" x2="370" y2="300" marker-end="url(#ah)" marker-start="url(#ah)"/>`) + D.t(378, 222, 'depth below', 'bs', 'start') + D.t(378, 236, 'transducer', 'bs', 'start') +
    D.w('230,112 230,24 470,24 470,40') + D.box(470, 40, 320, 110, '', '', 'pr') + D.t(630, 66, 'Transceiver / processor', 'bl') + D.t(630, 92, 'depth = speed of sound × t ÷ 2', 'lb') +
    `<g data-v="d">` + D.t(630, 120, '1500 m/s × 0.02 s ÷ 2 = 15 m', 'lb') + D.t(630, 138, '(example from this guide)', 'bs') + `</g>` +
    `<path class="ax" d="M480 250H790"/>` + D.t(790, 272, 'time →', 'bs', 'end') +
    `<g data-v="a b c d"><line x1="500" y1="250" x2="500" y2="200" stroke="#16a34a" stroke-width="4"/>` + D.t(500, 192, 'transmit', 'bs') + `</g>` +
    `<g data-v="c d"><line x1="740" y1="250" x2="740" y2="214" stroke="#16a34a" stroke-width="4"/>` + D.t(740, 206, 'echo', 'bs') + `<line class="ar" x1="502" y1="286" x2="738" y2="286" marker-end="url(#ah)" marker-start="url(#ah)"/>` + D.t(620, 304, 'two-way travel time t', 'lb') + `</g>`,
  steps: [
    { t: 'Transmit', d: 'The transducer sends a short acoustic pulse vertically downwards and the timer starts.', show: ['a'] },
    { t: 'Reflection', d: 'The pulse reflects from the seabed. The beam has a width: on a sloping or rough seabed the first echo comes from the nearest point within the beam, not necessarily straight below.', show: ['b'] },
    { t: 'Echo received', d: 'The echo returns to the transducer. The processor measures the two-way travel time t.', show: ['c'] },
    { t: 'Depth calculated', d: 'Depth below transducer = speed of sound × t ÷ 2. The speed of sound in seawater is about 1500 m/s and varies with temperature, salinity and pressure – the sounder uses a fixed or set value.', show: ['d'] }],
  keys: {
    sea: ['Sea surface', 'Depth below surface needs the draft offset – see the depth reference drawing.'],
    hull: ['Hull', 'The transducer is fitted in the bottom plating, in a tank or behind a window (per maker).'],
    tdr: ['Transducer', 'Converts the electrical pulse to sound and the echo back to an electrical signal. Common frequencies are in the tens to hundreds of kHz.'],
    beam: ['Beam', 'Lower frequency reaches deeper water; higher frequency gives better shallow-water resolution (common practice – confirm with maker).'],
    bed: ['Seabed', 'A hard bottom gives a strong echo; soft mud gives a weak or thick echo.'],
    dep: ['Depth below transducer', 'What the sounder actually measures.'],
    pr: ['Transceiver / processor', 'Sets pulse length, gain and range (automatically or by the operator). Too much gain shows noise and false echoes; too little loses a soft bottom.'] } }); };
  const NF2 = () => { const D = ETO.D; const dim = (x, y1, y2, k, lab, c) => D.hs(k, `<line class="crv ${c}" style="stroke-width:2.6" x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" marker-end="url(#ah)" marker-start="url(#ah)"/><line class="hitp" x1="${x}" y1="${y1}" x2="${x}" y2="${y2}"/>`) + D.t(x, y2 + 22, lab, 'lb');
return ETO.fig({ id: 'eso', title: 'Depth references – surface, transducer and keel (cross-section)', w: 760, h: 400, minw: 600,
  svg: D.hs('wl', `<line x1="20" y1="80" x2="700" y2="80" stroke="#2563eb" stroke-width="2.4"/>`) + D.t(700, 72, 'waterline', 'bs', 'end') +
    D.hs('hull', `<path class="blk" d="M120 30V190Q140 222 240 252Q340 222 360 190V30"/>`) + D.t(240, 140, 'hull', 'bs') +
    D.hs('tdr', `<path class="sym" d="M316 214l20-8v10l-20 8z"/>`) + D.t(312, 238, 'transducer', 'bs', 'start') +
    D.hs('keel', `<circle cx="240" cy="252" r="5" fill="currentColor"/>`) + D.t(232, 272, 'keel', 'bs', 'end') +
    `<line x1="336" y1="212" x2="700" y2="212" stroke="currentColor" stroke-dasharray="4 5" opacity=".55"/><line x1="240" y1="252" x2="700" y2="252" stroke="currentColor" stroke-dasharray="4 5" opacity=".55"/>` +
    D.hs('bed', `<path d="M20 340q25-8 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0" fill="none" stroke="#d97706" stroke-width="3"/>`) + D.t(24, 364, 'seabed', 'bs', 'start') +
    dim(500, 82, 336, 'dbs', 'DBS', 'c2') + dim(580, 214, 336, 'dbt', 'DBT', 'c3') + dim(660, 254, 336, 'dbk', 'DBK', 'c1') +
    D.hs('ow', `<line class="crv c2" style="stroke-width:2.6" x1="400" y1="82" x2="400" y2="210" marker-end="url(#ah)" marker-start="url(#ah)"/><line class="hitp" x1="400" y1="82" x2="400" y2="210"/>`) + D.t(408, 150, '+ offset', 'lb', 'start') +
    D.hs('ok', `<line class="crv c1" style="stroke-width:2.6" x1="428" y1="214" x2="428" y2="250" marker-end="url(#ah)" marker-start="url(#ah)"/><line class="hitp" x1="428" y1="214" x2="428" y2="250"/>`) + D.t(442, 238, '− offset', 'lb', 'start') +
    D.t(500, 388, 'surface', 'bs') + D.t(580, 388, 'transducer', 'bs') + D.t(660, 388, 'keel', 'bs'),
  keys: {
    wl: ['Waterline', 'Moves with loading, so the waterline-to-transducer distance changes with draft.'],
    hull: ['Hull', 'Trim, squat and hull shape mean the clearance at the bow or stern can be less than at the transducer.'],
    tdr: ['Transducer', 'Measures depth below the transducer only.'],
    keel: ['Keel', 'Lowest point of the hull – what under-keel clearance is measured from.'],
    bed: ['Seabed', 'All three depths are measured to here.'],
    dbs: ['Depth below surface (DBS)', 'DBT plus the waterline-to-transducer distance (positive offset). Changes with loading – the offset must be updated with the draft.'],
    dbt: ['Depth below transducer (DBT)', 'The raw measurement, offset 0.'],
    dbk: ['Depth below keel (DBK)', 'DBT minus the transducer-to-keel distance (negative offset). What the bridge normally wants for under-keel clearance – a keel offset left at zero shows more water than there is.'],
    ow: ['Positive offset', 'In the DPT sentence a positive offset is the distance from transducer to waterline.'],
    ok: ['Negative offset', 'In the DPT sentence a negative offset is the distance from transducer to keel – fixed by hull geometry. Check and record offsets after docking, transducer or display replacement and software resets.'] } }); };
  const NF3 = () => { const D = ETO.D; let r = 7; const rnd = () => (r = (r * 9301 + 49297) % 233280) / 233280;
const bedPts = [], dblPts = []; for (let x = 60; x <= 580; x += 10) { const y = 160 + 12 * Math.sin(x / 55); bedPts.push([x, y]); dblPts.push([x, 60 + 2 * (y - 60)]); }
const seg = (pts, a, b) => pts.filter(p => p[0] >= a && p[0] <= b).map(p => p.join(',')).join(' ');
const noise = [...Array(70)].map(() => `<circle cx="${(470 + rnd() * 100).toFixed(0)}" cy="${(70 + rnd() * 270).toFixed(0)}" r="1.6" fill="currentColor"/>`).join('');
return ETO.fig({ id: 'esi', title: 'Echo history – what false echoes look like (qualitative)', w: 800, h: 380, minw: 620,
  svg: `<rect x="50" y="50" width="540" height="300" rx="6" style="fill:var(--card);stroke:var(--line-2)"/>` + `<line x1="50" y1="60" x2="590" y2="60" stroke="currentColor" opacity=".5"/>` + D.t(54, 44, 'transducer', 'bs', 'start') + D.t(590, 374, '← older        time        newer →', 'bs', 'end') + D.t(40, 200, 'depth ↓', 'bs', 'end') +
    D.hs('bed', `<polyline class="crv" style="stroke:#d97706;stroke-width:5" points="${seg(bedPts, 60, 290)}"/><polyline class="crv" style="stroke:#d97706;stroke-width:5" points="${seg(bedPts, 350, 580)}"/><polyline class="hitp" points="${seg(bedPts, 60, 580)}"/>`) + D.t(70, 140, 'seabed', 'lb', 'start') +
    D.hs('dbl', `<polyline class="crv" style="stroke:#d97706;stroke-width:3;opacity:.55" points="${seg(dblPts, 60, 290)}"/><polyline class="crv" style="stroke:#d97706;stroke-width:3;opacity:.55" points="${seg(dblPts, 350, 580)}"/><polyline class="hitp" points="${seg(dblPts, 60, 580)}"/>`) + D.t(70, 300, 'second echo – twice the depth', 'lb', 'start') +
    D.hs('aer', `<rect x="294" y="62" width="52" height="286" style="fill:color-mix(in srgb,#dc2626 10%,transparent);stroke:#dc2626;stroke-dasharray:4 4"/>`) + D.t(320, 204, 'aeration', 'warn') + D.t(320, 220, 'lost bottom', 'bs') +
    D.hs('fish', `<ellipse cx="160" cy="104" rx="8" ry="4" fill="currentColor"/><ellipse cx="184" cy="112" rx="7" ry="4" fill="currentColor"/><ellipse cx="200" cy="98" rx="6" ry="3" fill="currentColor"/><path d="M380 112q30-6 60 0" fill="none" stroke="currentColor" stroke-width="2" opacity=".6"/>`) + D.t(180, 86, 'fish / thermocline', 'bs') +
    D.hs('str', [400, 430, 460].map(x => `<line x1="${x}" y1="64" x2="${x}" y2="346" stroke="#2563eb" stroke-width="2" stroke-dasharray="3 6"/>`).join('')) + D.t(430, 44, 'stripes – other sounder / log', 'bs') +
    D.hs('nz', noise + `<rect class="hit" x="470" y="64" width="104" height="282"/>`) + D.t(522, 204, 'electrical', 'bs') + D.t(522, 218, 'noise', 'bs') +
    D.box(620, 150, 160, 60, 'Echo sounder', 'gain · range · freq.', 'es') + D.w('590,180 620,180'),
  keys: {
    bed: ['Seabed echo', 'The real bottom trace. Never ignore a sudden change in depth near the coast – treat it as real until proved false.'],
    dbl: ['Multiple echo', 'In shallow water the echo bounces hull–seabed twice and shows a second trace at twice the depth. Reduce gain / range; read the first echo.'],
    aer: ['Aeration', 'Air bubbles from the bow, propeller wash, manoeuvring or heavy weather: lost bottom, intermittent depth. Compare at steady speed; check transducer siting.'],
    fish: ['Mid-water echoes', 'Fish, thermoclines or suspended sediment. Interpret with the seabed trace; adjust gain.'],
    str: ['Acoustic interference', 'A second sounder, Doppler log or sonar at a similar frequency gives regular stripes or spikes. Switch the other unit off briefly to confirm; synchronise or use different frequencies per maker.'],
    nz: ['Electrical noise', 'Noise across the picture from bad screens or earthing, VFDs or thrusters. Check screens and earthing; separate from power cables.'],
    es: ['Settings', 'Soft (mud) bottom gives a weak or thick echo – adjust gain, use lower frequency where available. A fouled or painted transducer or air in the tank gives weak echoes everywhere.'] } }); };
  const S = [
    ['overview', '🌊', 'Overview', () =>
      `<p>The <b>echo sounder</b> (echo-sounding device) measures and displays the depth of water under the ship. It is the bridge team’s direct check against grounding and a cross-check of the ship’s position against the chart. The navigating officers use the information; the <b>ETO</b> normally looks after the transducer, transceiver, display, offsets, alarms, power supply and distribution of depth data.</p>` +
      H('Main parts') + TB(['Part', 'Function'], [
        ['Transducer', 'Converts electrical pulses to sound and the returning echo back to an electrical signal; fitted in the hull bottom'],
        ['Transceiver', 'Generates the transmit pulse, amplifies and processes the echo; often near the transducer'],
        ['Display / recorder unit', 'Shows depth, echo history and alarms on the bridge; holds the offset and alarm settings'],
        ['Interface outputs', 'Depth sentences to ECDIS, VDR and other consumers']]) +
      H('Why the ETO cares') + L([
        'The value shown depends on a <b>draft offset</b> that someone has to set correctly – a wrong offset gives a wrong under-keel figure without any alarm.',
        'The transducer is in the hull bottom – inspection and replacement are linked to dry-docking and watertight integrity.',
        'Depth is recorded by the VDR and often shown on ECDIS; a lost link affects both.']) +
      `<p>Related guides: ${A('speedlog.html', 'Speed Log')}, ${A('ecdis.html', 'ECDIS')}, ${A('vdr.html', 'VDR / S-VDR')}, ${A('bam.html', 'Bridge Alert Management')}, ${A('gnss.html', 'GNSS Receivers')}.</p>` + NOTE
    ],
    ['solas', '📜', 'SOLAS V carriage', () =>
      `<p>SOLAS Chapter V, <b>Regulation 19</b> sets the carriage requirements for shipborne navigational equipment; <b>Regulation 18</b> requires type approval to IMO performance standards and maintenance. The echo-sounder row is:</p>` +
      TB(['Applies to (SOLAS V/19)', 'Requirement'], [
        ['300 GT and upwards and passenger ships irrespective of size', 'An echo-sounding device (or other electronic means) to measure and display the available depth of water']]) +
      L([
        'The IMO performance standards for echo-sounding equipment set the depth ranges, accuracy, display, recording / retrievable depth history, alarm and output requirements – check the standard itself for the values.',
        'The emergency source of electrical power must supply the navigational aids required by Regulation V/19 (SOLAS II-1 Reg. 43 for cargo ships – 18 hours; Reg. 42 for passenger ships – 36 hours).',
        'Equipment fitted beyond the minimum (e.g. a second transducer or a navigational sonar) still has to be kept working if it is listed on the Record of Equipment.']) + NOTE
    ],
    ['principle', '🔊', 'Principle', () =>
      `<p>The transducer sends a short acoustic pulse vertically downwards. The pulse reflects from the seabed and returns. The equipment measures the <b>two-way travel time</b> <i>t</i> and calculates:</p>` +
      `<p><b>depth below transducer = speed of sound in water × t ÷ 2</b></p>` +
      NF1() + L([
        'The speed of sound in seawater is about 1500 m/s and varies with temperature, salinity and pressure; the sounder uses a fixed or set value, so very warm, cold or fresh water gives a small error (per maker).',
        'Example: an echo returning after 0.02 s with 1500 m/s gives 1500 × 0.02 ÷ 2 = 15 m below the transducer.',
        'Frequency: common frequencies are in the tens to hundreds of kHz – lower frequency reaches deeper water, higher frequency gives better shallow-water resolution (common practice – confirm with maker).',
        '<b>Pulse length, gain and range</b> are set automatically or by the operator: too much gain shows noise and false echoes; too little loses a soft bottom.',
        'The beam has a width, so on a sloping or rough seabed the first echo comes from the nearest point within the beam, not necessarily straight below.']) + NOTE
    ],
    ['transducer', '🔩', 'Transducer, tank & window', () =>
      H('Mounting arrangements') + TB(['Arrangement', 'Notes'], [
        ['Flush through-hull', 'Transducer face flush with the bottom plating; serviced in dry dock'],
        ['In a tank behind an acoustic window', 'Transducer inside a small fluid-filled tank welded to the hull, sound passing through a window or the plating; the tank fluid and any trapped air affect performance – per maker'],
        ['Through a sea valve (some designs)', 'Can be withdrawn afloat per maker’s procedure'],
        ['Two transducers (some ships)', 'E.g. forward and aft, or for different frequencies; selected at the display']]) +
      L([
        'Siting avoids air bubbles from the bow and propeller wash, and noisy areas such as sea chests and thrusters (per yard / maker).',
        'The transducer face must not be painted with ordinary antifouling unless the maker allows it – paint and fouling weaken the signal.',
        'Air trapped under the transducer or in a tank stops the sound almost completely – after docking check that tanks are refilled and vented per maker.',
        'Hull penetrations and cable glands are watertight-integrity items; inspect them at docking.',
        'Record the <b>transducer position</b>: vertical distance from the keel and from the waterline at the reference draft – needed for the offsets.']) + NOTE
    ],
    ['offset', '📏', 'Draft offset & depth reference', () =>
      `<p>The sounder measures <b>depth below the transducer</b>. An <b>offset</b> converts this to the reference the bridge wants. Always check which reference is displayed.</p>` +
      TB(['Reference', 'How it is obtained', 'Changes with loading?'], [
        ['Depth below transducer (DBT)', 'Raw measurement, offset 0', 'No'],
        ['Depth below keel (DBK)', 'DBT minus the vertical distance from transducer to keel (negative offset)', 'No – the transducer-to-keel distance is fixed by the hull geometry (trim and hull shape aside)'],
        ['Depth below surface (DBS)', 'DBT plus the distance from waterline to transducer (positive offset)', 'Yes – the waterline-to-transducer distance changes with draft, so the offset must be updated']]) +
      NF2() + L([
        'In the NMEA <b>DPT</b> sentence, depth is given relative to the transducer plus an <b>offset field</b>: positive = distance from transducer to waterline, negative = distance from transducer to keel. Consumers that use DPT must apply the offset correctly.',
        'Older sentences <b>DBT</b>, <b>DBK</b> and <b>DBS</b> each carry one reference.',
        'For under-keel clearance the bridge normally wants <b>depth below keel</b>. A keel offset set to zero shows more water than there really is under the keel.',
        'Squat and trim reduce the real clearance at the bow or stern compared with the transducer position – the sounder shows the depth only at the transducer.',
        'Check the offset after docking, transducer replacement, software reset or display replacement, and record it.']) + NOTE
    ],
    ['display', '📈', 'Display, recording & alarm', () =>
      H('Display') + L([
        'Shows the current depth digitally and an <b>echo history</b> (scrolling picture of seabed profile), with range scale, units (metres, feet, fathoms) and the active reference / offset.',
        'Older equipment used a paper recorder; modern units store the history electronically and allow retrieval per the IMO performance standard.',
        'Check that the date / time on the sounder matches the ship’s clock (often set from GNSS) so recorded history lines up with the VDR.']) +
      H('Shallow-water alarm') + L([
        'The operator sets a <b>shallow-depth alarm</b> limit; when the measured depth (in the displayed reference) falls below it, the sounder raises an audible and visual alert.',
        'Some units also have a deep-water alarm or a “lost bottom” indication.',
        'On newer bridges the alarm is handled in line with the IMO performance standard for bridge alert management – see ' + A('bam.html', 'Bridge Alert Management') + '.',
        'The alarm limit refers to the displayed reference – a limit set for depth below keel is wrong if the display is switched to depth below surface.']) +
      H('Depth on other displays') + L([
        'ECDIS can show the sounder depth alongside the chart – a useful cross-check of position; see ' + A('ecdis.html', 'ECDIS') + '.',
        'The VDR records depth – see ' + A('vdr.html', 'VDR / S-VDR') + '.']) + NOTE
    ],
    ['interference', '📡', 'False echoes & interference', () =>
      NF3() + TB(['Cause', 'What you see', 'What to do'], [
        ['Aeration (air bubbles) from bow, propeller wash, manoeuvring, heavy weather', 'Lost bottom, intermittent depth', 'Compare at steady speed; check transducer siting; note conditions'],
        ['Second sounder, Doppler log or sonar at a similar frequency', 'Regular stripes or spikes on the echo history', 'Switch off the other unit briefly to confirm; use synchronisation or different frequencies per maker'],
        ['Multiple echoes in shallow water', 'Second echo at twice the depth', 'Reduce gain / range; read the first echo'],
        ['Fish, thermoclines, suspended sediment', 'Echoes in mid-water', 'Interpret with the seabed trace; adjust gain'],
        ['Electrical noise (bad screen, earthing, VFDs, thrusters)', 'Noise across the whole picture', 'Check cable screens and earthing; separate from power cables'],
        ['Soft bottom (mud)', 'Weak or thick bottom echo', 'Adjust gain; use lower frequency where available'],
        ['Fouled or painted transducer, air in tank', 'Weak echoes everywhere', 'Inspect at docking; refill / vent tank per maker']]) +
      L([
        'Never ignore a sudden change in depth reading near the coast – treat it as real until proved false.']) + NOTE
    ],
    ['deps', '🕸️', 'Interfaces & dependencies', () =>
      `<p>Depth is sent mainly as <b>IEC 61162-1</b> (NMEA 0183) serial sentences – talker ID <b>SD</b> (sounder, depth) – and on newer bridges over Ethernet (<b>IEC 61162-450</b>). Wiring, RS-422 and network detail are in ${A('indcomms.html', 'Industrial Communications')}; decode a sentence with the ${A('network.html', 'Network &amp; Serial Calculators')} (NMEA decoder).</p>` +
      H('Outputs') + TB(['Output', 'Notes'], [
        ['DPT', 'Depth below transducer plus offset (and on newer versions the range scale in use)'],
        ['DBT / DBK / DBS', 'Depth below transducer / keel / surface (older sentences)'],
        ['Alarm output / alert sentences', 'Shallow-depth alarm to BAM or the central alert system where connected'],
        ['Time input', 'UTC from GNSS on some units']]) +
      H('Users') + TB(['Consumer', 'Use'], [
        ['ECDIS', 'Depth display and position cross-check against the chart'],
        ['VDR', 'Depth recorded'],
        ['Bridge alert management', 'Shallow-depth alarm'],
        ['DP / autopilot (some systems)', 'Depth shown for information (per maker)']]) +
      H('Power supply') + L([
        'Normally fed from the bridge navigation distribution panel (main and emergency); some installations have UPS back-up – see ' + A('upsguide.html', 'Battery &amp; UPS') + '.',
        'As a SOLAS V/19 navigational aid it must be supplied by the emergency source (SOLAS II-1 Reg. 43 – 18 hours cargo ships; Reg. 42 – 36 hours passenger ships).',
        'The transceiver may have its own supply near the transducer – know both breakers.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'Where the transducer(s) and transceiver are, how they are mounted (flush, tank, valve) and the transducer position relative to keel and waterline.',
        'The offset set for each displayed reference, and which reference the bridge expects (normally depth below keel).',
        'How the shallow-depth alarm is set and where the alert goes (local, BAM, VDR).',
        'Frequency, gain and range settings, and how to recognise false echoes and interference.',
        'Output sentences, baud rate and distribution – and how to check them read-only with a serial listener and the ' + A('network.html', 'NMEA decoder') + '.',
        'Power supply, emergency supply and breakers.',
        'What must be done at dry-docking: transducer inspection, no paint on the face, tank refilling, offset check.',
        'That the officers are the users: agree every change, test or isolation with the OOW / Master and record it.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & testing', () =>
      TB(['Interval', 'Task'], [
        ['Daily / when in use', 'Check depth plausible against chart; check offset and reference shown; check alarm setting (common practice – confirm with maker / company procedure)'],
        ['Weekly / monthly', 'Test shallow-depth alarm; check depth on ECDIS and VDR status; check clock (common practice – confirm with maker / company procedure)'],
        ['Periodically / per maker', 'Check cable connections, screens and earthing; check transceiver'],
        ['When dry-docked / per maker', 'Inspect and clean transducer face; no ordinary paint on face; check tank / window, hull glands; refill and vent tank'],
        ['After docking or transducer work', 'Check depth against measured depth (e.g. lead line or known berth depth) and check offsets (common practice – confirm with maker / company procedure)'],
        ['Annual (SOLAS V/18)', 'VDR annual performance test – includes checking that depth is recorded correctly'],
        ['At safety equipment survey', 'Echo sounder listed on the Record of Equipment examined by the surveyor']]) +
      L([
        'Keep software / firmware versions and settings recorded; re-check offsets after any update or reset.']) + NOTE
    ],
    ['trouble', '🧰', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely causes', 'Checks / actions'], [
        ['Depth wrong by a constant amount', 'Wrong offset, wrong reference displayed', 'Check offset and reference against draft and transducer position'],
        ['Depth below surface wrong after loading', 'Waterline offset not updated for new draft', 'Update offset or use depth below keel'],
        ['No bottom / lost depth', 'Aeration, depth beyond range, gain too low, transducer fault, air in tank', 'Check range and gain; slow down; check transducer and cable'],
        ['Intermittent depth at speed', 'Aeration from bow or propeller', 'Compare at lower speed; note for siting review'],
        ['Stripes or spikes on echo history', 'Interference from another sounder, log or sonar', 'Switch other unit off briefly to confirm; change frequency or synchronise'],
        ['Noise over whole picture', 'Bad cable screen or earthing, electrical noise', 'Check screens, earthing and cable routing'],
        ['Weak echoes after docking', 'Paint on transducer, tank not refilled, air trapped', 'Check docking report; refill / vent tank per maker'],
        ['Shallow alarm not sounding', 'Alarm disabled, limit set too low, wrong reference', 'Check alarm settings and test'],
        ['ECDIS or VDR shows no depth', 'Serial link lost, wrong sentence or port configuration', 'Check data at the port with a listener; check wiring and set-up'],
        ['ECDIS depth differs from sounder display', 'Consumer ignores DPT offset or uses different sentence', 'Check which sentence and offset each consumer uses']]) + NOTE
    ],
    ['survey', '🔍', 'Survey & audit points', () =>
      L([
        '<b>Safety equipment survey</b>: the echo-sounding device on the Record of Equipment is examined.',
        '<b>Port State Control</b> commonly checks that the sounder works, the offset and reference are known to the OOW, the shallow-depth alarm is set and works, and that the depth history can be retrieved.',
        'Consistency: same depth on sounder, ECDIS and VDR.',
        'Type approval: equipment must be type-approved to IMO performance standards (SOLAS V/18); on EU-flag ships marine equipment carries the wheel mark under the Marine Equipment Directive.',
        'Records: PMS entries, docking reports on the transducer, defect reports.',
        '<b>VDR annual performance test</b> (SOLAS V/18) – the report shows whether depth was recorded.',
        'Defects that affect required equipment should be reported per company procedure and flag / class requirements.']) + NOTE
    ],
    ['refs', '📚', 'References', () =>
      TB(['Document', 'What this guide uses it for'], [
        ['SOLAS Chapter V – Safety of Navigation (Regulations 18, 19)', 'Carriage requirement (300 GT and passenger ships), type approval, VDR annual performance test'],
        ['IMO performance standards for echo-sounding equipment', 'Display, recording, alarm and output requirements – summarised qualitatively'],
        ['SOLAS Chapter II-1 Regulations 42 and 43', 'Emergency source of power for navigational aids (36 h / 18 h)'],
        ['IMO Resolution MSC.333(90) – Revised performance standards for shipborne voyage data recorders (VDRs)', 'Depth recorded by the VDR'],
        ['IEC 61162 series (Parts 1, 450) – Maritime navigation and radiocommunication equipment and systems: digital interfaces', 'DPT, DBT, DBK, DBS sentences, SD talker ID, serial and Ethernet distribution'],
        ['IEC 60945 – Maritime navigation and radiocommunication equipment and systems: general requirements', 'Environmental and EMC requirements for bridge equipment']]) +
      `<p>Also referred to in the text: the IMO performance standard for bridge alert management (BAM). The maker’s manual gives frequencies, tank filling, offsets and set-up values for each installation.</p>` + NOTE
    ]
  ];
  ETO.page({
    title: 'Echo Sounder (Guide)', icon: '🌊', accent: '#0e7490',
    subtitle: 'The ETO’s view of the echo sounder – principle, transducer and tank / window, draft offset and depth reference, display, recording and shallow-water alarm, interference, outputs, SOLAS V carriage, maintenance and troubleshooting.',
    refs: ['SOLAS Chapter V', 'IMO echo-sounder performance standards', 'SOLAS II-1 Reg. 42/43', 'IMO MSC.333(90)', 'IEC 61162 series', 'IEC 60945'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
