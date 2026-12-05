(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const OL = arr => `<ol class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ol>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const X = (u, t) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}&nbsp;↗</a>`;
  const NOTE = '<p>General guidance. Work on dead, isolated and proved-dead cables under the permit system unless the instrument and procedure are made for live use. Maker manuals govern.</p>';
  const F1 = () => { const D = ETO.D, Hh = 82, M = 170;
    const st = [
      ['q1', 'Cable isolated and proved dead?', 'both ends, permit in place', 'yes', 'Isolate first', 'lock, tag, prove – test – prove', 'See Electrical Safety: safe isolation. Disconnect electronics and equipment at both ends before testing.'],
      ['q2', 'Every core continuous end to end?', 'continuity / loop test', 'yes', 'Open circuit', 'broken core or loose termination', 'Check terminals and junction boxes first. To find a break along the route: tracer, or the TDR (an open shows a positive reflection).'],
      ['q3', 'IR core-to-core OK?', 'insulation test between cores', 'yes', 'Short / low IR between cores', 'damage, water, crushed cable', 'Look at junction boxes, glands and places with mechanical damage. A TDR shows a short as a negative reflection.'],
      ['q4', 'IR core-to-earth OK?', 'each core to earth / armour', 'yes', 'Earth fault', 'split the cable at junction boxes', 'Disconnect at each junction box and test each part separately to narrow it down. See Earth Fault Hunting.']];
    let s = '', keys = {};
    st.forEach(([k, q, sub, ok, ft, fs, fd], i) => { const y = 20 + i * Hh, bad = ok === 'yes' ? 'no' : 'yes';
      s += D.box(20, y, 300, 52, q, sub, k, '', 'dsh neu') + D.pa(`320,${y + 26} 386,${y + 26}`) + D.t(353, y + 18, bad, 'warn') + D.box(390, y, 290, 52, ft, fs, k + 'f');
      s += D.pa(`${M},${y + 52} ${M},${y + Hh - 4}`) + D.t(M + 10, y + 70, ok, 'bs', 'start');
      keys[k] = ['Question', q + ' – ' + sub + '. Dashed boxes are decisions.']; keys[k + 'f'] = [ft, fd]; });
    const y = 20 + st.length * Hh;
    s += D.box(20, y, 300, 52, 'Cable is healthy', 'look for the fault in the equipment', 'ok', '', 'alt');
    keys.ok = ['Cable is healthy', 'Continuity and insulation are good – the fault is probably in the connected equipment or its control circuit.'];
    return ETO.fig({ id: 'cff', title: 'Cable fault – which kind is it? (typical flowchart)', w: 700, h: y + 72, minw: 600, svg: s, keys }); };
  const SRC = [
    ['Wikipedia – Cable fault location (test first, then pre-locate, then pinpoint)', 'https://en.wikipedia.org/wiki/Cable_fault_location'],
    ['Electrical Technology – How to locate faults in cables', 'https://electricaltechnology.org/?p=3198'],
    ['Fluke – 2042 cable locator', 'https://www.fluke.com/en-ie/product/electrical-testing/basic-testers/fluke-2042'],
    ['Megger – Basic TDR operation (application note)', 'https://res.cloudinary.com/iwh/image/upload/q_auto,g_center/assets/1/26/Megger_Basic_TDR_Operation.pdf'],
    ['Megger – TDR theory and applications', 'https://res.cloudinary.com/iwh/image/upload/q_auto,g_center/assets/3/7/TDR_Theory-and-Applications.pdf'],
    ['Wikipedia – Time-domain reflectometer', 'https://en.wikipedia.org/wiki/Time-domain_reflectometer']];
  const S = [
    ['overview', '🧵', 'Overview', () =>
      '<p>Finding a cable fault goes in three stages: <b>test</b> to find out what kind of fault it is, <b>locate</b> roughly where it is, then <b>pinpoint</b> it. On board most cables run in trays and through junction boxes, so splitting the cable at junction boxes is often the fastest locating method.</p>' +
      TB(['Fault type', 'What it is', 'Found with'], [
        ['Open circuit', 'A broken core or loose termination – very high or infinite resistance end to end', 'Continuity / loop test'],
        ['Short circuit', 'Two cores touching – low resistance between cores', 'Insulation test between cores'],
        ['Earth fault / low insulation', 'A core touching earth, armour or screen – anything from near 0 Ω to several MΩ', 'Insulation test core to earth']]) +
      F1() +
      `<p>See also: ${A('earthfault.html', 'Earth Fault Hunting')}, ${A('insulation.html', 'Earthing & Insulation')}, ${A('safety.html', 'Electrical Safety & Isolation')}.</p>` + NOTE
    ],
    ['tests', '🧪', 'Insulation & continuity tests first', () =>
      OL([
        '<b>Isolate both ends</b>, lock and tag, prove dead. Disconnect electronics, drives and equipment so the test only sees the cable.',
        '<b>Continuity:</b> at the far end join the cores together (or each core to earth), then measure end to end from the near end with a low-resistance ohmmeter. All cores should read low and about the same.',
        '<b>Insulation core to core:</b> insulation tester between every pair of cores, far end left open.',
        '<b>Insulation core to earth:</b> each core to earth / armour.',
        '<b>Discharge</b> the cable after every insulation test – long cables hold charge.',
        '<b>Record</b> the values; they classify the fault and give a baseline for after the repair.']) +
      TB(['Result', 'Fault', 'Next step'], [
        ['One core open end to end', 'Open circuit', 'Check terminations and junction boxes; trace the route'],
        ['Low IR between two cores', 'Short / low insulation between cores', 'Junction boxes, glands, damaged sections'],
        ['Low IR from a core to earth', 'Earth fault', 'Split at junction boxes and test each part'],
        ['All good', 'Cable healthy', 'Fault is in the equipment']]) +
      `<p>Minimum insulation values and test voltages: ${A('insulation.html', 'Earthing & Insulation')}.</p>` + NOTE
    ],
    ['trace', '📡', 'Cable tracing (tone / tracer)', () =>
      L([
        '<b>How it works:</b> a transmitter is connected to the cable and sends a signal; a hand-held receiver picks the signal up without contact and follows the route.',
        '<b>Coded signals:</b> some tracers send a selectable code that the receiver shows, so you know which cable you are on – useful to find the right breaker or fuse for a circuit.',
        '<b>Live or dead:</b> some sets work on live and dead circuits (for example the Fluke 2042, rated CAT III 300 V). Prefer a dead cable under a permit; connect to a live circuit only if the instrument is rated for it.',
        '<b>Connection:</b> on a dead cable, connect the transmitter between the core and earth (or a second core) as the manual shows; the signal then follows that core.',
        '<b>Finding one cable in a bundle:</b> trace along the tray and compare signal strength on each cable; the strongest is usually yours – confirm by switching the transmitter off and on.',
        '<b>Breaks and shorts:</b> Fluke lists locating interruptions and short circuits in unshielded cables as a use of its tracer.',
        '<b>Limits:</b> screened or armoured cables and metal trays can affect the signal – check the instrument manual.',
        '<b>Afterwards:</b> label the cable at both ends and at junction boxes.']) +
      `<p>Example: ${X(SRC[2][1], 'Fluke 2042 cable locator')}.</p>` + NOTE
    ],
    ['tdr', '〰️', 'TDR – a short note', () =>
      L([
        'A <b>time-domain reflectometer (TDR)</b> sends a short pulse into the cable and measures the time until the echo returns from a change in impedance.',
        'It converts that time to distance with the cable’s <b>velocity factor (VF)</b> – the speed of the pulse in the cable compared with the speed of light. Distance to fault = VF × speed of light × time ÷ 2 (the pulse travels there and back).',
        'Unknown VF: test a cable of known length and adjust the VF until the TDR shows the correct length (Megger).',
        'Reading the trace: an <b>open circuit</b> gives a positive (upward) reflection, a <b>short circuit</b> a negative (downward) one.',
        'Useful for long runs where splitting at junction boxes is not practical, for example cables to deck equipment or along the length of the ship.']) +
      `<p>Example: ${X(SRC[3][1], 'Megger – Basic TDR operation')}.</p>` + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'The cable routes on your ship: <b>cable schedule</b>, cable numbers, drawings and where the <b>junction boxes</b> are – splitting at junction boxes is often the fastest way to locate a fault.',
        'The three fault types – open circuit, short circuit, earth fault / low insulation – and which test finds each.',
        'How to isolate <b>both ends</b> under the permit, lock, tag and prove dead, and disconnect electronics, drives and equipment so the test only sees the cable.',
        'The right insulation-test voltage and the minimum values for the circuit’s rated voltage.',
        'To <b>discharge</b> the cable after every insulation test – long cables hold charge.',
        'How your cable tracer works: whether it is rated for live circuits, how to connect the transmitter, and whether it sends coded signals.',
        'When a TDR helps (long runs where splitting is not practical) and that it needs the cable’s velocity factor – set it on a cable of known length if it is unknown.',
        'Record the test values before and after the repair, and label the cable at both ends and at junction boxes.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>Public sources used to check the facts in this guide. Links open in a new tab; pages can move or change.</p>' +
      `<ol class="srcs">${SRC.map(([t, u]) => `<li>${X(u, t)}</li>`).join('')}</ol>`
    ]
  ];
  ETO.page({
    title: 'Cable Fault Location (Guide)', icon: '🧵', accent: '#0e7490',
    subtitle: 'Find out what kind of cable fault it is with continuity and insulation tests, trace cables with a tone tracer, and a short note on TDR.',
    refs: ['Test → locate → pinpoint', 'Maker manuals govern'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
