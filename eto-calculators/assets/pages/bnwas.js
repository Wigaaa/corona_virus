(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const NOTE = '<p>General guidance only. SOLAS, the flag Administration, class rules, IMO Res. MSC.128(75), the type-approval documents and the maker’s manuals always govern. Items labelled “common practice” must be confirmed with the maker / company procedure.</p>';

  const NF1 = () => { const D = ETO.D; const P = (a, r = 40) => [(170 + r * Math.sin(a * Math.PI / 180)).toFixed(1), (130 - r * Math.cos(a * Math.PI / 180)).toFixed(1)];
const ptr = (a, v) => `<g data-v="${v}"><line class="ptr" x1="170" y1="130" x2="${P(a, 34)[0]}" y2="${P(a, 34)[1]}"/></g>`;
const st = (v, txt, c) => `<g data-v="${v}">` + D.t(580, 186, txt, c) + `</g>`;
return ETO.fig({ id: 'bnm', title: 'BNWAS operating modes', w: 760, h: 300, minw: 600,
  svg: D.hs('sw', `<circle class="sym" cx="170" cy="130" r="50"/>` + [-50, 0, 50].map(a => `<circle cx="${P(a, 42)[0]}" cy="${P(a, 42)[1]}" r="4" fill="currentColor"/>`).join('')) +
    D.t(P(-50, 66)[0], P(-50, 66)[1], 'AUTO', 'zn') + D.t(P(0, 66)[0], P(0, 66)[1], 'ON', 'zn') + D.t(P(50, 66)[0], P(50, 66)[1], 'OFF', 'zn') +
    ptr(-50, 'a h') + ptr(0, 'o') + ptr(50, 'f') + `<circle cx="170" cy="130" r="6" fill="currentColor"/>` +
    D.hs('key', `<rect x="150" y="196" width="40" height="30" rx="5" style="fill:var(--card);stroke:currentColor;stroke-width:2"/><path d="M160 196v-10a10 10 0 0 1 20 0v10" fill="none" stroke="currentColor" stroke-width="2.4"/>`) + D.t(170, 248, 'key / password (master)', 'bs') +
    `<polyline class="ar" data-p="sw" points="220,130 298,130" marker-end="url(#ah)"/>` + D.box(300, 100, 130, 60, 'Mode logic', '', 'lg', 'sw') +
    D.box(290, 220, 150, 48, 'Autopilot', 'engaged?', 'ap', 'ap') + `<polyline class="ar" data-p="ap" points="365,220 365,162" marker-end="url(#ah)"/>` +
    `<polyline class="ar" data-p="out" points="430,130 488,130" marker-end="url(#ah)"/>` + D.box(490, 96, 180, 68, 'BNWAS', 'dormant period & alarms', 'bn', 'out') +
    st('a o', 'ACTIVE', 'lb') + st('h', 'INHIBITED – not protecting', 'warn') + st('f', 'OFF – no protection', 'warn'),
  steps: [
    { t: 'Automatic – autopilot engaged', d: 'In automatic mode the BNWAS becomes active when the heading or track control system is engaged.', live: ['sw', 'ap', 'out'], show: ['a'] },
    { t: 'Automatic – hand steering', d: 'With the autopilot not engaged, automatic mode inhibits the BNWAS. SOLAS V/19 requires the BNWAS in operation whenever the ship is underway at sea – so hand steering at sea in AUTO leaves the bridge unprotected.', live: ['sw'], show: ['h'] },
    { t: 'Manual ON', d: 'The BNWAS operates constantly, whatever the steering mode. Many companies require Manual ON at sea – the master decides per company procedure.', live: ['sw', 'out'], show: ['o'] },
    { t: 'Manual OFF', d: 'The BNWAS does not operate under any circumstances – for alongside or at anchor where the master permits. Left in Manual OFF at sea is a common audit / PSC finding.', live: ['sw'], show: ['f'] }],
  keys: {
    sw: ['Mode selector', 'Automatic, Manual ON, Manual OFF (MSC.128(75)). The current mode should be clear to the OOW at the BNWAS panel.'],
    key: ['Protected setting', 'Only the master (or someone authorised by the master) can change the mode and dormant period – typically by key or password.'],
    lg: ['Mode logic', 'Decides whether the BNWAS runs from the selected mode and the autopilot status.'],
    ap: ['Autopilot status', '“Heading / track control engaged” signal from the autopilot – used only in automatic mode. The ETO makes sure each mode actually works.'],
    bn: ['BNWAS', 'When active: dormant period, reset and alarm stages – see the next tab.'] } }); };
  const NF2 = () => { const D = ETO.D; const X = [40, 420, 520, 620, 800], seg = (i, p, c) => `<rect class="blk ${c}" data-p="${p}" x="${X[i]}" y="136" width="${X[i + 1] - X[i]}" height="28" rx="4"/>`;
const ev = (x, y, t, s, a = 'middle') => D.t(x, y, t, 'lb', a) + D.t(x, y + 15, s, 'bs', a);
return ETO.fig({ id: 'bns', title: 'Dormant period and alarm stages (MSC.128(75)) – not to scale', w: 860, h: 300, minw: 680,
  svg: D.hs('dp', seg(0, 'd', 'grn')) + D.t(230, 155, 'Dormant period: 3–12 min (adjustable)', 'bl') +
    D.hs('s1v', seg(1, 'v', 'alt')) + D.t(470, 155, '15 s', 'lb') + D.hs('s1a', seg(2, 'a', 'alt')) + D.t(570, 155, '15 s', 'lb') +
    D.hs('s2', seg(3, 'b', 'red')) + D.t(710, 155, '90 s (up to 3 min)', 'lb') + D.t(810, 155, '…', 'lb', 'start') +
    `<line x1="${X[1]}" y1="124" x2="${X[1]}" y2="176" stroke="currentColor"/><line x1="${X[2]}" y1="124" x2="${X[2]}" y2="176" stroke="currentColor"/><line x1="${X[3]}" y1="124" x2="${X[3]}" y2="176" stroke="currentColor"/><line x1="${X[4]}" y1="124" x2="${X[4]}" y2="176" stroke="currentColor"/>` +
    ev(X[1], 200, 'Stage 1 visual', 'bridge', 'middle') + ev(X[2], 236, 'Stage 1 audible', 'bridge', 'middle') + ev(X[3], 200, 'Stage 2', 'back-up officer / master', 'middle') + ev(X[4] - 4, 236, 'Stage 3', 'further crew', 'end') +
    D.hs('rst', `<path d="M470 124C470 60 40 60 40 124" fill="none" stroke="#16a34a" stroke-width="2.4" stroke-dasharray="6 4" marker-end="url(#ah)" style="color:#16a34a"/>`) + D.t(255, 58, 'reset by the OOW → dormant period restarts', 'lb') +
    `<g data-v="d"><circle cx="160" cy="150" r="5" fill="var(--ink)"/></g><g data-v="v"><circle cx="440" cy="150" r="5" fill="var(--ink)"/></g><g data-v="a"><circle cx="540" cy="150" r="5" fill="var(--ink)"/></g><g data-v="b"><circle cx="640" cy="150" r="5" fill="var(--ink)"/></g><g data-v="c"><circle cx="816" cy="150" r="5" fill="var(--ink)"/></g>`,
  steps: [
    { t: 'Dormant period', d: 'The BNWAS repeats a cycle: the OOW must show activity (reset) within the dormant period, adjustable from 3 to 12 minutes and set by the master. A very long setting reduces the protection.', live: ['d'], show: ['d'] },
    { t: 'Stage 1 – visual', d: 'At the end of the dormant period a visual indication shows on the bridge. A reset now restarts the dormant period.', live: ['v'], show: ['v'] },
    { t: 'Stage 1 – audible', d: '15 s after the visual indication, the first-stage audible alarm sounds on the bridge.', live: ['a'], show: ['a'] },
    { t: 'Stage 2', d: '15 s after the first-stage audible alarm, the remote audible alarm sounds at the back-up officer’s and/or master’s location.', live: ['b'], show: ['b'] },
    { t: 'Stage 3', d: '90 s after the second-stage alarm, the remote alarm sounds at the locations of further crew able to take corrective action. On larger vessels this delay may be set at installation up to 3 min.', live: [], show: ['c'] }],
  keys: {
    dp: ['Dormant period', 'Adjustable 3–12 min (MSC.128(75)), protected setting.'],
    s1v: ['Stage 1 visual → audible', 'Visual indication on the bridge; audible bridge alarm 15 s later.'],
    s1a: ['Stage 1 audible → stage 2', 'Stage 2 follows 15 s after the first-stage audible alarm.'],
    s2: ['Stage 2 → stage 3', '90 s, or longer up to 3 min on larger vessels – an installation setting, not changed by watchkeepers.'],
    rst: ['Reset', 'Activity by the OOW (reset device) restarts the dormant period. Exact indicators and tones per the type-approved equipment.'] } }); };
  const NF3 = () => { const D = ETO.D; const spk = (x, y, c, k) => D.hs(k, `<path d="M${x - 8} ${y - 5}h6l8-7v24l-8-7h-6z" style="fill:${c};stroke:${c}"/><path d="M${x + 10} ${y - 6}q6 6 0 12" fill="none" stroke="${c}" stroke-width="2"/>`);
return ETO.fig({ id: 'bnr', title: 'Where the BNWAS alarms sound (accommodation, side view)', w: 780, h: 350, minw: 620,
  svg: [[30, 'Bridge', 'brg'], [100, 'Master / officers', 'off'], [170, 'Crew cabins', 'crw'], [240, 'Mess / public', 'mes']].map((d, i) => D.hs(d[2], `<rect class="blk" x="${140 - i * 15}" y="${d[0]}" width="${560 + i * 30}" height="64" rx="4"/>`) + D.t(124 - i * 15, d[0] + 38, d[1], 'lb', 'end')).join('') +
    D.box(170, 42, 130, 40, 'BNWAS panel', 'stage 1 here', 'pnl', '', 'alt') + D.box(330, 42, 140, 40, 'Back-up officer', 'selector', 'sel') + D.w('300,62 330,62') +
    D.w('470,62 690,62 690,130 600,130') + D.w('235,42 235,20 730,20 730,270 600,270') + D.w('730,200 600,200') + D.dot(730, 200) +
    spk(240, 132, '#d97706', 'm') + D.t(240, 160, 'Master', 'bs') + spk(360, 132, '#d97706', 'o1') + D.t(360, 160, 'Officer', 'bs') + spk(480, 132, '#d97706', 'o2') + D.t(480, 160, 'Officer', 'bs') +
    D.w('600,130 252,130') + spk(320, 202, '#dc2626', 'c1') + D.t(320, 230, 'cabins (as set)', 'bs') + D.w('600,200 332,200') +
    spk(320, 272, '#dc2626', 'ms') + D.t(320, 296, 'mess room', 'bs') + spk(480, 272, '#dc2626', 'ms2') + D.t(480, 296, 'day room', 'bs') + D.w('600,270 332,270') +
    D.hs('lg2', `<rect x="140" y="326" width="12" height="12" rx="2" fill="#d97706"/>`) + D.t(158, 336, 'stage 2', 'bs', 'start') + D.hs('lg3', `<rect x="230" y="326" width="12" height="12" rx="2" fill="#dc2626"/>`) + D.t(248, 336, 'stage 3', 'bs', 'start') +
    '',
  keys: {
    brg: ['Bridge', 'Stage 1 visual and audible alarms; reset devices.'],
    pnl: ['BNWAS panel', 'Mode, dormant period, stage 1 indication and alarm.'],
    sel: ['Back-up officer selector', 'Chooses which officer’s cabin gets the stage 2 alarm (common practice – confirm with maker / company procedure). Test each position.'],
    off: ['Master / officers deck', 'Stage 2: location of the back-up officer and/or the master (MSC.128(75)).'],
    m: ['Master’s cabin', 'Stage 2 unit.'], o1: ['Officer’s cabin', 'Stage 2 unit when this officer is selected.'], o2: ['Officer’s cabin', 'Stage 2 unit when this officer is selected.'],
    crw: ['Crew cabins', 'Stage 3 where set at installation.'], c1: ['Cabin unit', 'Stage 3 – further crew members capable of taking corrective action.'],
    mes: ['Mess / public spaces', 'Typical stage 3 locations (common practice – confirm with maker / company procedure).'],
    ms: ['Mess room unit', 'Must be audible with normal background noise – doors closed, ventilation running.'], ms2: ['Day room unit', 'Not muted, covered or disconnected; volume controls must not allow silencing.'],
    lg2: ['Stage 2 units', 'Amber in this sketch.'], lg3: ['Stage 3 units', 'Red in this sketch. Check cable routes after refits or cabin changes.'] } }); };
  const S = [
    ['overview', '⏰', 'Overview', () =>
      `<p>The <b>bridge navigational watch alarm system (BNWAS)</b> monitors bridge activity and detects operator disability that could lead to marine accidents. It first alerts the officer of the watch (OOW) and, if he or she does not respond, alerts the master or another qualified officer, and then further crew members. Performance standard: <b>IMO Resolution MSC.128(75)</b>; test standard for type approval: <b>IEC 62616</b>.</p>` +
      H('Carriage (SOLAS V/19)') + L([
        'Required on cargo ships of <b>150 GT and upwards</b> and on <b>passenger ships irrespective of size</b>, with phased-in dates for existing ships set out in the regulation.',
        'SOLAS V/19 requires the BNWAS to be <b>in operation whenever the ship is underway at sea</b>.',
        'Ships outside these requirements may still carry a BNWAS by flag, class or company choice – check the ship’s safety equipment certificate / record of equipment.']) +
      H('Main parts (generic)') + TB(['Part', 'Function'], [
        ['Control / main unit', 'Holds the timer logic, the mode selector and the dormant-period setting; drives the alarm outputs'],
        ['Reset devices', 'Push-buttons at the conning positions and, where approved and fitted, motion sensors or interfaced bridge equipment'],
        ['Bridge visual and audible indication', 'First-stage visual indication and audible alarm on the bridge'],
        ['Remote alarm units', 'Audible alarms in the back-up officer’s and/or master’s location (stage 2) and in further crew locations (stage 3)'],
        ['Emergency call', 'Lets the OOW start the remote alarms at once to call for help'],
        ['Interfaces', 'Heading / track control status for Automatic mode; alarm and status outputs to the alert system and VDR as fitted']]) +
      H('Related guides') + L([
        'Automatic mode follows the ' + A('autopilot.html', 'Autopilot – Heading & Track Control') + ' guide’s “autopilot engaged” status.',
        'Alert handling on newer bridges: ' + A('bam.html', 'Bridge Alert Management') + '.',
        'Bridge alarms are recorded by the ' + A('vdr.html', 'VDR / S-VDR') + '.']) + NOTE
    ],
    ['modes', '🔀', 'Operating modes', () =>
      H('Modes (MSC.128(75))') + TB(['Mode', 'Function'], [
        ['Automatic', 'BNWAS becomes active automatically when the heading or track control system is engaged, and is inhibited when it is not'],
        ['Manual ON', 'BNWAS is in operation constantly'],
        ['Manual OFF', 'BNWAS does not operate under any circumstances']]) +
      NF1() + H('Protection of settings') + L([
        'The mode selector and the dormant-period setting should be protected so that only the master (or someone authorised by the master) can change them – typically by key or password.',
        'The current mode should be clear to the OOW at the BNWAS panel.']) +
      H('Choosing the mode – practical points') + L([
        'SOLAS V/19 requires the BNWAS in operation whenever the ship is underway at sea. <b>Automatic</b> mode only covers time when the autopilot is engaged; when steering by hand at sea the BNWAS is then inhibited.',
        'Many companies therefore require <b>Manual ON</b> at sea – the master decides according to company procedure; the ETO makes sure each mode actually works.',
        '<b>Manual OFF</b> is for use alongside or at anchor where the master permits. Leaving it in Manual OFF at sea is a common audit / PSC finding.']) + NOTE
    ],
    ['stages', '⏱️', 'Dormant period & alarm stages', () =>
      `<p>The BNWAS repeats a cycle: the OOW must show activity (reset) within the <b>dormant period</b>; if not, the alarm escalates in stages. All timings below are from <b>IMO Res. MSC.128(75)</b>.</p>` +
      TB(['Stage', 'What happens', 'Timing per MSC.128(75)'], [
        ['Dormant period', 'OOW must show activity (reset) within this period', 'Adjustable from 3 min to 12 min'],
        ['Stage 1 – visual', 'Visual indication on the bridge when the dormant period has elapsed', 'At the end of the dormant period'],
        ['Stage 1 – audible', 'First-stage audible alarm on the bridge if not reset', '15 s after the visual indication'],
        ['Stage 2', 'Remote audible alarm in the back-up officer’s and/or master’s location', '15 s after the first-stage audible alarm'],
        ['Stage 3', 'Remote audible alarm at the locations of further crew members capable of taking corrective action', '90 s after the second-stage alarm; on larger vessels it may be set at installation to a longer value, up to 3 min']]) +
      NF2() + H('Points to remember') + L([
        'A reset during stage 1 restarts the dormant period.',
        'The dormant period is set by the master (protected setting) within the 3 to 12 min range of MSC.128(75); a very long setting reduces the protection the system gives.',
        'The longer stage 3 delay is an installation setting for larger vessels, decided when the system is fitted – not a setting the watchkeepers change.',
        'Exact behaviour of indicators and alarm tones is per the type-approved equipment – see the maker’s manual.']) + NOTE
    ],
    ['reset', '👆', 'Reset devices & emergency call', () =>
      H('Reset (MSC.128(75))') + L([
        'Reset is by a deliberate single operator action on the bridge – dedicated reset push-buttons at the conning positions, and optionally by acknowledging other bridge equipment interfaced to the BNWAS or by approved motion sensors.',
        'Continuous activation of a reset device must <b>not</b> prevent the alarm sequence – a stuck or taped-down button must not silence the system.',
        'Reset devices should be placed so that the OOW must be at a proper lookout / conning position to reach them – their positions are set at installation and checked by the surveyor.']) +
      H('Motion sensors and interfaced equipment') + L([
        'Where motion sensors are used, they must be type-approved for the purpose and positioned so that only genuine activity at the workstations resets the timer (common practice – confirm with maker / company procedure).',
        'Badly placed sensors (seeing a moving curtain, a fan or the corridor) can reset the BNWAS with nobody on watch – check their coverage after any bridge modification.',
        'Where other equipment (e.g. radar, ECDIS) acts as a reset source, the interface must be the one approved for the installation – do not add reset inputs without maker / class agreement.']) +
      H('Emergency call') + L([
        'An <b>emergency call</b> function lets the OOW immediately initiate the remote alarms to call for assistance.',
        'Test it during routine BNWAS tests and make sure the bridge team knows where it is.']) + NOTE
    ],
    ['remote', '🔊', 'Remote alarm locations', () =>
      H('Stage 2 and stage 3 locations') + TB(['Stage', 'Where it sounds (MSC.128(75))', 'Practical notes'], [
        ['Stage 2', 'Location of the back-up officer and/or the master', 'Often the master’s cabin and officers’ cabins, with a selector on the bridge to choose the back-up officer on duty (common practice – confirm with maker / company procedure)'],
        ['Stage 3', 'Locations of further crew members capable of taking corrective action', 'Typically public spaces such as mess rooms and other cabins as set at installation (common practice – confirm with maker / company procedure)']]) +
      NF3() + H('ETO checks') + L([
        'Every remote unit is audible in the space where it is fitted, including with normal background noise (doors closed, ventilation running).',
        'The back-up officer selector actually routes the stage 2 alarm to the selected cabin – test each position.',
        'Remote units are not muted, covered or disconnected; volume controls, where fitted, cannot be turned down to silence.',
        'Cable routes to accommodation units are in good condition after refits or cabin changes.']) + NOTE
    ],
    ['install', '🔧', 'Installation & commissioning', () =>
      L([
        'Install the type-approved system (IEC 62616 test standard) according to the maker’s installation manual and the approved arrangement.',
        'Agree reset device positions with the master so that they can only be reached from proper lookout / conning positions (MSC.128(75)).',
        'Wire the heading / track control “engaged” status for Automatic mode, and check the BNWAS follows the autopilot on and off.',
        'Set the stage 3 delay at installation; on larger vessels it may be set longer, up to 3 min (MSC.128(75)).',
        'Connect alarm / failure outputs to the bridge alarm or alert management system and to the VDR where the installation requires.',
        'Supply arrangement per the maker’s and class requirements; supply failure should be alarmed (confirm with maker / class).',
        'Commissioning test: run the full sequence in each mode – dormant period, stage 1 visual and audible, stage 2 at every selectable back-up location, stage 3 at every remote unit, emergency call, and the continuous-reset test.',
        'Record the settings (dormant period, stage 3 delay, reset devices fitted) and give the master the access key / password arrangement.']) + NOTE
    ],
    ['misuse', '🚫', 'Typical misuse findings', () =>
      `<p>The BNWAS only protects the ship if it is allowed to work. The following are examples of misuse and defects that surveyors, PSC officers and company auditors look for. They are qualitative examples, not statistics.</p>` +
      TB(['Finding', 'Why it matters', 'What to do'], [
        ['Mode in Manual OFF at sea', 'SOLAS V/19 requires the BNWAS in operation whenever the ship is underway at sea', 'Inform the master; set the required mode; record'],
        ['Automatic mode while steering by hand at sea', 'BNWAS is inhibited when heading / track control is not engaged', 'Master to set Manual ON per company procedure'],
        ['Reset button taped or wedged down', 'Continuous reset must not stop the sequence (MSC.128(75)); if it does, the unit is faulty', 'Remove; test; repair if the sequence stops'],
        ['Remote alarm units muted, covered or disconnected', 'Stage 2 and stage 3 no longer call for help', 'Restore and test every unit'],
        ['Settings not protected (key left in, password known to all)', 'Mode or dormant period can be changed without the master', 'Restore protection per MSC.128(75)'],
        ['Motion sensor resets with nobody present', 'System never alarms even if the OOW is absent or incapacitated', 'Reposition / adjust per maker; retest'],
        ['Back-up officer selector left on an empty cabin', 'Stage 2 alarm goes to nobody', 'Bridge routine to set the selector each watch (company procedure)'],
        ['Fault alarm standing for a long time', 'System may not be working; defect not reported', 'Repair; raise a defect report; inform the master']]) + NOTE
    ],
    ['interfaces', '🔌', 'Interfaces & dependencies', () =>
      H('Signals in and out (generic)') + TB(['Signal', 'Direction', 'Notes'], [
        ['Heading / track control engaged', 'In', 'Dry contact or serial status from the autopilot; drives Automatic mode'],
        ['Reset from interfaced equipment', 'In', 'Acknowledgement on approved bridge equipment can count as a reset where the installation provides it (MSC.128(75))'],
        ['Motion sensors', 'In', 'Approved sensors only, as fitted'],
        ['Alarm / status / failure', 'Out', 'To the bridge alarm panel or alert management system and to the VDR, as fitted'],
        ['Remote alarm units', 'Out', 'Cabled to stage 2 and stage 3 locations']]) +
      L([
        'Older installations use dry contacts; newer ones may also exchange alerts and status as IEC 61162 (NMEA) sentences or over the bridge network – protocol details are in the ' + A('indcomms.html', 'Industrial Communications') + ' guide, and baud rates, cabling and checks in the ' + A('network.html', 'Networks & Serial Links') + '.',
        'Alert handling on bridges built to the BAM concept: see ' + A('bam.html', 'Bridge Alert Management') + '.',
        'Autopilot status and changeover: ' + A('autopilot.html', 'Autopilot – Heading & Track Control') + '; recording of bridge alarms: ' + A('vdr.html', 'VDR / S-VDR') + '.']) +
      H('Power supply') + L([
        'Supply source and any battery backup are per the maker’s design and class rules – check the drawings for main and emergency / reserve source.',
        'A supply failure should give an indication / alarm (confirm with maker / class); check it during tests.',
        'Bridge UPS arrangements are covered in the ' + A('upsguide.html', 'Battery & UPS Systems guide') + '.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'The three modes (Automatic, Manual ON, Manual OFF) and how the Automatic mode is triggered by the heading / track control system.',
        'The MSC.128(75) timings: dormant period 3 to 12 min; stage 1 audible 15 s after the visual; stage 2 15 s later; stage 3 90 s later (up to 3 min on larger vessels, set at installation).',
        'Where every reset device, motion sensor and remote alarm unit is fitted, and how the back-up officer selector routes stage 2.',
        'That continuous activation of a reset device must not prevent the alarm sequence.',
        'Who holds the key / password – the master decides the mode and dormant period; the ETO keeps the system working.',
        'How the BNWAS status and failure alarms reach the bridge alarm panel / BAM system and the VDR.',
        'That SOLAS V/19 requires the BNWAS in operation at sea – a defective BNWAS is a defect to log, report to the master and the company, and repair.',
        'Never bypass, link out or mute any part of the BNWAS to stop “nuisance” alarms.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & testing', () =>
      TB(['Interval', 'Task'], [
        ['Each watch / daily (common practice – confirm with maker / company procedure)', 'Check BNWAS mode correct for the condition (in operation at sea per SOLAS V/19); check no fault indication; back-up officer selector set'],
        ['Weekly / monthly (common practice – confirm with maker / company procedure)', 'Full function test through all stages, including every remote alarm location and the emergency call'],
        ['Periodically (common practice – confirm with maker / company procedure)', 'Continuous-reset test on each reset device; motion sensor coverage check; Automatic mode follows autopilot on / off; supply failure indication'],
        ['At surveys (flag / class)', 'Demonstration of the BNWAS to the surveyor as required for the safety equipment survey'],
        ['After any bridge or accommodation modification', 'Retest reset devices, sensors and every remote unit affected']]) +
      H('Good practice') + L([
        'Warn the master and the crew before a test reaches stage 2 / stage 3 so remote alarms are not mistaken for a real emergency.',
        'Record the tests in the PMS / log as the company requires.',
        'Keep spare reset push-buttons / lamps as recommended by the maker.']) + NOTE
    ],
    ['trouble', '🧰', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely causes', 'Checks / actions'], [
        ['BNWAS not active at sea', 'Mode set to Manual OFF, or Automatic mode with autopilot not engaged', 'Inform the master; set the mode the master requires (in operation at sea per SOLAS V/19)'],
        ['Automatic mode does not follow the autopilot', 'Autopilot status contact / signal fault, wiring, wrong configuration', 'Check the status signal at the BNWAS input while engaging / disengaging the autopilot'],
        ['BNWAS can be silenced by holding the reset', 'Faulty or non-compliant reset device, wiring fault', 'Continuous activation must not stop the sequence (MSC.128(75)) – repair; raise defect'],
        ['Reset button does not reset', 'Button or wiring fault, input module fault', 'Test each button; check wiring and input indication per maker'],
        ['System resets with nobody on the bridge', 'Motion sensor badly placed or too sensitive; faulty interfaced reset source', 'Check sensor coverage and settings; check interface inputs'],
        ['BNWAS remote alarms do not sound', 'Cabin / mess unit faulty, cable or selector for the back-up officer location wrong', 'Run the full stage test; check each remote unit and the officer selector'],
        ['Stage 2 goes to the wrong cabin', 'Selector set wrongly, cabling swapped after cabin changes', 'Test each selector position; correct wiring and labels'],
        ['Stage 3 timing differs from the expected value', 'Installation setting for larger vessels (up to 3 min) or configuration error', 'Compare with installation record and MSC.128(75); correct per maker'],
        ['Dormant period changed without the master knowing', 'Settings not protected', 'Restore key / password protection; master resets the value'],
        ['BNWAS fault or power failure indication', 'Supply fuse / breaker, power unit fault, internal fault', 'Check supply and fuses; read the fault indication per maker; raise defect'],
        ['BNWAS alarms not seen on alert panel / VDR', 'Output contact or interface fault, configuration after equipment change', 'Check the output and the receiving system input; see the BAM guide']]) + NOTE
    ],
    ['survey', '📋', 'Survey & audit points', () =>
      L([
        'BNWAS fitted where required (SOLAS V/19) and listed in the record of equipment.',
        'BNWAS <b>in operation at sea</b> (SOLAS V/19); the mode in use matches the steering mode and company procedure.',
        'Settings (mode, dormant period) protected so only the master or authorised person can change them (MSC.128(75)).',
        'Demonstration of the full alarm sequence including remote alarms at stage 2 and stage 3 – surveyors and PSC may ask for it.',
        'Reset devices only reachable from proper lookout / conning positions; no taped buttons; continuous reset does not stop the sequence.',
        'Remote units audible, not muted or disconnected; back-up officer selector in use.',
        'Test records in the PMS / log; defects recorded and reported to the company and, where required, flag / class – PSC may detain for inoperative required navigation equipment.']) + NOTE
    ],
    ['refs', '📚', 'References', () =>
      TB(['Document', 'What this guide uses it for'], [
        ['SOLAS Chapter V – Safety of Navigation (Reg. 19)', 'BNWAS carriage (cargo ships 150 GT and upwards, passenger ships irrespective of size) and BNWAS in operation whenever underway at sea'],
        ['IMO Resolution MSC.128(75) – Performance standards for a bridge navigational watch alarm system (BNWAS)', 'Modes, protected settings, dormant period, alarm stages and timings, reset devices, continuous-reset rule, emergency call'],
        ['IEC 62616 – Bridge navigational watch alarm system (BNWAS)', 'Test standard for BNWAS type approval'],
        ['IEC 61162 series – Digital interfaces for navigation and radiocommunication equipment', 'Serial / network interfaces where used']]) +
      `<p>Class rules and the maker’s manual give installation, supply and test details for each vessel. See also ${A('autopilot.html', 'Autopilot – Heading & Track Control')} and ${A('bam.html', 'Bridge Alert Management')}.</p>` + NOTE
    ]
  ];
  ETO.page({
    title: 'BNWAS – Bridge Watch Alarm (Guide)', icon: '⏰', accent: '#b45309',
    subtitle: 'The ETO’s view of the bridge navigational watch alarm system – carriage, modes, dormant period and alarm stages per MSC.128(75), reset devices and emergency call, remote alarm locations, installation, misuse findings, maintenance, troubleshooting and survey points.',
    refs: ['SOLAS Ch. V', 'IMO MSC.128(75)', 'IEC 62616', 'IEC 61162'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
