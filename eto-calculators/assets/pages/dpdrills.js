(function () {
  const { heading: H, stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const NOTE = '<p>General guidance for the ETO. Points marked <b>IMCA</b>, <b>JDP01</b>, <b>TL</b> (Türk Loydu, 2018) and <b>DNV</b> (older edition, January 2012) come from the documents under Sources. Everything else is common practice. The vessel’s own DP emergency procedures, ASOG and the orders of the Master come first.</p>';
  const TL = '<b>TL</b>', DN = '<b>DNV</b>', IM = '<b>IMCA</b>', JD = '<b>JDP01</b>';
  const B = 'https://imcaweb.blob.core.windows.net/wp-uploads/', I = 'https://www.imca-int.com/resources/dp/dp-incidents/';
  const SRC = [
    ['IMCA DP Event Bulletin 03/21 – blackout near a platform; pitch control failure; drill: recovery from full blackout', B + '2021/08/03-21-MASTER.pdf'],
    ['IMCA DP Event Bulletin 02/21 – drill: action required during a drive-off', B + '2021/06/DPE02-21-60cc6dda85be7.pdf'],
    ['IMCA DP Event Bulletin 01/23 – closed bus and failed blackout recovery; drill: loss of a redundant group', B + '2023/01/01-23-63d3e19e61305.pdf'],
    ['IMCA DP Event Bulletin 02/23 – all thrusters lost through a common supply; drill: loss of all position references', B + '2023/06/02-23.pdf'],
    ['IMCA DP Event Bulletin 03/23 – drill: loss of main DP system UPS', B + '2023/09/03-23_MASTER.pdf'],
    ['IMCA DP Event Bulletin 04/23 – thruster restarted three times; references recalibrated during a problem; drill: loss of seawater cooling pump redundancy', B + '2024/01/DP-Event-Bulletin-04-23.pdf'],
    ['IMCA DP Event Bulletin 02/24 – drill: recovery from full blackout (repeated, with more questions)', B + '2024/07/IMCA-DPE-02-24.pdf'],
    ['IMCA DPE 03/26 – DP drill scenario, consequence analysis class DP2 and DP3', I + 'dpe-0326-dp-drill-scenario-consequence-analysis-class-dp2-dp3/'],
    ['IMCA – Importance of familiarisation and paying attention (DP on standby without anybody knowing)', I + 'importance-of-familiarisation-and-paying-attention/'],
    ['OCIMF / IMCA / MTS – JDP01, Unified Approach to the Verification, Validation and Assurance of DP Systems, Rev 1: Section 5 (drift-off, drive-off, force-off), E.4.9 (blackout recovery tests)', 'https://www.imca-int.com/media/ambdgyl1/jdp01-unified-approach-to-the-verification-validation-and-assurance-of-dp-systems-rev1.pdf'],
    ['Türk Loydu – Chapter 22, Dynamic Positioning Systems (January 2018): time to safely terminate, thruster emergency stops (3.6), back-up station', 'https://www.turkloydu.org/pdf-files/turk-loydu-kurallari/cilt-c/chapter-22-dynamic-positioning-systems-2018-JAN.pdf'],
    ['DNV – Rules for Ships, Pt.6 Ch.7 “Dynamic Positioning Systems” (July 2011, amended January 2012): back-up control system, Sec.3 C300 and D100. An older edition', 'https://rules.dnv.com/docs/pdf/dnvpm/rulesship/2012-01/ts607.pdf']];
  const cross = (x, y) => `<path d="M${x - 9} ${y - 9}l18 18M${x + 9} ${y - 9}l-18 18" stroke="#dc2626" stroke-width="3.4" stroke-linecap="round"/>`;

  // ---------- drift-off / drive-off ----------
  const F1 = () => { const D = ETO.D;
    const hull = (x, c) => `<path d="M${x - 110} 120H${x + 55}Q${x + 95} 132 ${x + 110} 150Q${x + 95} 168 ${x + 55} 180H${x - 110}Z" fill="${c}" stroke="var(--ink-2)" stroke-width="2"/>`;
    const G = 'color-mix(in srgb,#16a34a 14%,var(--card))', R = 'color-mix(in srgb,#dc2626 14%,var(--card))', Y = 'color-mix(in srgb,#f59e0b 18%,var(--card))';
    const ar = (pts, c) => { const [[a, y], [b]] = pts.split(' ').map(q => q.split(',').map(Number)); const k = b > a ? -1 : 1; return `<path d="M${a} ${y}H${b + k * 10}" stroke="${c}" stroke-width="3.6"/><path d="M${b} ${y}l${k * 12} -7v14z" fill="${c}"/>`; };
    const cap = (v, inner, t, c) => `<g data-v="${v}">` + inner + D.t(400, 284, t, c) + `</g>`;
    const s = `<g fill="none" stroke="var(--mut)" stroke-width="1.6" stroke-dasharray="5 4"><path d="M270 120H435Q475 132 490 150Q475 168 435 180H270Z"/></g>` + D.t(380, 108, 'set-point', 'bs') +
      D.t(40, 50, 'wind · waves · current', 'bs', 'start') + `<g data-v="w">` + D.pa('40,70 150,70') + D.pa('40,230 150,230') + `</g>` + D.box(764, 104, 84, 92, 'Platform', '', 'pf') +
      cap('n', hull(380, G) + ar('262,150 196,150', '#16a34a') + D.t(229, 134, 'thrust', 'bs'), 'thrust = weather, the vessel stays', 'lb') +
      cap('d', hull(560, R) + ar('680,150 752,150', '#dc2626'), 'no thrust – the weather decides the direction', 'warn') +
      cap('dr', hull(500, Y) + ar('382,150 316,150', '#16a34a') + D.t(349, 134, 'thrust', 'bs'), 'some thrust back – by joystick or levers, away from the platform', 'lb') +
      cap('v', hull(230, R) + ar('112,150 34,150', '#dc2626'), 'wrong thrust – it can go in any direction, also towards the platform', 'warn') +
      cap('vr', hull(270, Y) + cross(182, 150) + ar('386,150 452,150', '#16a34a'), 'bad thruster stopped, the others under control again', 'lb') +
      cap('f', D.pa('40,70 210,70') + D.pa('40,230 210,230') + `<g style="stroke-width:5"><path d="M40 70H200M40 230H200" stroke="var(--ink-2)"/></g>` + hull(500, Y) + ar('382,150 346,150', '#16a34a') + D.pa('620,150 690,150'), 'nothing is broken – the weather is stronger than the thrusters', 'warn');
    return ETO.fig({ id: 'ddo', title: 'Drift-off, drive-off and force-off – top view (typical)', w: 860, h: 298, minw: 700, svg: s, steps: [
      { t: 'On position', d: 'The thrusters push as hard as wind, waves and current. The vessel stays at the set-point.', show: ['w', 'n'] },
      { t: 'Drift-off', d: 'The thrust is gone, for example after a blackout. The vessel moves with the weather. In a redundant vessel this normally needs faults in more than one group (JDP01).', show: ['w', 'd'] },
      { t: 'Drift-off – the answer', d: 'Get any thrust back quickly. One or two thrusters on levers or joystick may be enough to miss the platform. Full DP comes later.', show: ['w', 'dr'] },
      { t: 'Drive-off', d: 'The power is there, but the thrust is wrong: a thruster at full pitch, or a false position. One fault in one group is enough (JDP01).', show: ['w', 'v'] },
      { t: 'Drive-off – the answer', d: 'Stop the wrong thrust: emergency-stop the bad thruster, or reject the false reference, and take over by joystick or levers. Here less thrust is safer.', show: ['w', 'vr'] },
      { t: 'Force-off', d: 'All equipment is healthy, but the weather is too strong. The answer is planning: capability plots, consequence analysis and leaving in time.', show: ['f'] }], keys: { pf: ['Platform', 'Any asset close by. Which side it is on decides how much time you have.'] } }); };

  // ---------- first minutes ----------
  const F2 = () => { const D = ETO.D; const X = i => 112 + i * 149;
    const T = [['Alarm', 'A'], ['Who controls?', 'B'], ['Stop the loss', 'C'], ['Common point?', 'D'], ['Restore & report', 'E']];
    const R = [[78, 'Bridge', [['Call it out', 'ECR, deck, Master'], ['DP, joystick or', 'levers? Take it'], ['Alert light, stop', 'work, move clear'], ['Hold or leave', 'tell the ECR'], ['Test thrusters', 'then back to DP']]],
      [152, 'ECR', [['Read the boards', 'what is dead?'], ['Give the bridge', 'the facts'], ['Protect the good', 'group, free power'], ['Isolate the bad', 'group'], ['One unit at', 'a time']]],
      [226, 'ETO', [['Go to your place', 'radio on'], ['Which thrusters', 'are ready?'], ['Hands off the', 'good side'], ['Board, UPS, 24 V', 'network, cooling?'], ['Save the logs', 'write it down']]]];
    let s = '';
    T.forEach(([n, p], i) => { s += D.box(X(i), 14, 125, 38, n, '', '', p); if (i < 4) s += D.pa(`${X(i) + 125},33 ${X(i) + 147},33`); });
    R.forEach(([y, n, c]) => { s += D.t(12, y + 33, n, 'lb', 'start'); c.forEach(([a, b], i) => { s += D.box(X(i), y, 125, 56, a, b, 'BCE'[Math.round((y - 78) / 74)] + i, 'ABCDE'[i]); if (i < 4) s += D.w(`${X(i) + 125},${y + 28} ${X(i) + 149},${y + 28}`); }); });
    return ETO.fig({ id: 'dfm', title: 'The first minutes – who does what (example, use your vessel’s procedure)', w: 860, h: 296, minw: 720, svg: s, steps: [
      { t: 'Alarm', d: 'Say it out loud and short. Everybody goes to the agreed place. Nobody presses reset yet.', live: ['A'] },
      { t: 'Who controls?', d: 'The first real question is not “what failed?” but “who is steering the vessel now?” The bridge decides. The ETO gives one fact: which thrusters are ready.', live: ['B'] },
      { t: 'Stop the loss', d: 'The bridge sets the alert and stops the work. The engine control room protects what still runs. No starts of large consumers, no work on the healthy group.', live: ['C'] },
      { t: 'Find the common point', d: 'What do all the dead things share? Look at the pattern before you open a cabinet.', live: ['D'] },
      { t: 'Restore and report', d: 'Bring back one unit at a time, with the bridge’s agreement. Save the logs before anybody restarts a computer.', live: ['E'] }], keys: {
      E0: ['Go to your place', 'Know in advance where that is: engine control room, thruster room or bridge.'], E1: ['Which thrusters are ready?', 'The most useful sentence you can give the bridge: “Thruster 2 and 4 ready, 1 and 3 not”.'], E2: ['Hands off the good side', 'It is now the only thing that holds the vessel.'], E3: ['Common point', 'Same switchboard, UPS, 24 V supply, network, cooling pump or stop circuit.'], E4: ['Save the logs', 'Alarm list, DP data, photos of panels.'],
      C0: ['Read the boards', 'Which board is dead, which generator runs, what does the PMS show?'], C1: ['Give the bridge the facts', 'Power left, thrusters left, and for how long.'], C2: ['Protect the good group', 'Remove unneeded load. No tests, no transfers, bus-tie stays as the ASOG says.'], C3: ['Isolate the bad group', 'So that the fault cannot spread when power returns.'], C4: ['One unit at a time', 'Start, watch, tell the bridge, then the next.'],
      B0: ['Call it out', 'Engine control room, deck or dive or gangway team, Master.'], B1: ['Take control', 'Joystick or levers if the DP does not hold.'], B2: ['Alert and stop work', 'As the ASOG says.'], B3: ['Hold or leave', 'The escape route was chosen before the work started.'], B4: ['Back to DP', 'After a test of each thruster, and with the Master’s agreement.'], } }); };

  // ---------- blackout recovery ----------
  const F3 = () => { const D = ETO.D; const Y = 130;
    const th = (x, n) => D.dot(x, Y) + D.brk(x, Y, 210, 'cb', 'Q' + n, 't' + n) + D.box(x - 42, 210, 84, 40, 'Thruster ' + n, '', 'th', 't' + n);
    const s = D.gen(110, 36, 'DG1', 'g1', 'g1') + D.brk(110, 55, Y, 'cb', 'C1', 'g1') + D.dot(110, Y) + D.gen(270, 36, 'DG2', 'g2', 'g2') + D.brk(270, 55, Y, 'cb', 'C2', 'g2') + D.dot(270, Y) +
      D.bush(40, 480, Y, 'mb', 'm') + D.t(384, 116, 'Main board', 'lb') + th(110, 1) + th(270, 2) + th(420, 3) +
      D.hbrk(480, 590, Y, 'cb', 'TB', 'ti') + D.bush(590, 820, Y, 'eb', 'e') + D.t(806, 158, 'Emergency board', 'lb', 'end') + D.gen(640, 36, 'EG', 'eg', 'eg') + D.brk(640, 55, Y, 'cb', 'CE', 'eg') + D.dot(640, Y) +
      D.dot(604, Y) + D.w(`604,${Y} 604,190`, 'e') + D.box(580, 190, 100, 40, 'UPS', 'battery', 'up', 'u') + D.w('680,210 720,210', 'u') + D.box(720, 190, 120, 40, 'DP system', 'computers', 'dp', 'u') +
      `<g data-v="b">` + cross(134, 16) + D.t(430, 290, 'all thrust lost – the UPS keeps the DP computers alive', 'warn') + `</g>` +
      [['n', 'one diesel generator, 3 thrusters', 'lb'], ['e', 'light and auxiliaries come back, still no thrust', 'warn'], ['s', 'main board live again – now the auxiliaries', 'lb'], ['t', 'first thruster to the bridge – by lever or joystick', 'lb'], ['f', 'all back, tested one by one', 'lb']].map(([v, t, c]) => `<g data-v="${v}">` + D.t(430, 290, t, c) + `</g>`).join('');
    return ETO.fig({ id: 'dbr', title: 'Blackout recovery on a DP vessel (example)', w: 860, h: 304, minw: 720, svg: s, steps: [
      { t: 'Before', d: 'Only one generator feeds everything. That is no redundant set-up: one fault takes all.', live: ['g1', 'm', 't1', 't2', 't3', 'ti', 'e', 'u'], open: ['C2', 'CE'], show: ['n'] },
      { t: 'Blackout', d: 'DG1 trips. Every thruster stops. The UPS holds the DP computers and sensors, so the DPO still sees where the vessel goes.', live: ['u'], open: ['C1', 'C2', 'CE', 'TB', 'Q1', 'Q2', 'Q3'], show: ['b'] },
      { t: 'Emergency generator', d: 'It feeds the emergency board, and the UPS charger is alive again. It normally does not feed the main thrusters.', live: ['eg', 'e', 'u'], open: ['C1', 'C2', 'TB', 'Q1', 'Q2', 'Q3'], show: ['e'] },
      { t: 'Standby generator', d: 'DG2 starts and closes on the dead board. Pumps, cooling and hydraulics must run before a thruster can start. Trips that locked out must be reset, after you know why they tripped.', live: ['g2', 'm', 'eg', 'e', 'u'], open: ['C1', 'TB', 'Q1', 'Q2', 'Q3'], show: ['s'] },
      { t: 'First thruster', d: 'One ready thruster now is worth more than three in five minutes. Tell the bridge at once.', live: ['g2', 'm', 't2', 'eg', 'e', 'u'], open: ['C1', 'TB', 'Q1', 'Q3'], show: ['t'] },
      { t: 'Back in DP', d: 'The rest follows one by one. The emergency board returns to the main supply. DG1 stays off until its fault is found. The vessel is still not redundant: leave, do not restart the work.', live: ['g2', 'm', 't1', 't2', 't3', 'ti', 'e', 'u'], open: ['C1', 'CE'], show: ['f'] }], keys: {
      g1: ['DG1', 'The running generator that tripped.'], g2: ['DG2', 'Standby generator. Is the start automatic, and is the closing automatic? Know both answers.'], mb: ['Main board', 'Drawn as one section here. With an open bus-tie, only one section should go dark.'], eg: ['Emergency generator', 'Starts by itself and feeds the emergency board only.'], eb: ['Emergency board', 'Feeds essential services. The DP UPS supply differs from vessel to vessel.'],
      up: ['UPS', 'Its battery bridges the time. 30 minutes minimum by class rules.'], dp: ['DP system', 'Computers, screens and sensors.'], th: ['Thruster', 'Needs its supply, its auxiliaries, its reset and its “ready” signal.'], cb: ['Breaker', 'Drawn open when the step needs it open.'] } }); };

  // ---------- drill cycle ----------
  const F4 = () => { const D = ETO.D; const X = [20, 235, 450, 665], W = 175;
    const b = (i, y, n, sub, k) => D.box(X[i], y, W, 54, n, sub, k);
    const s = b(0, 24, '1 · Choose', 'one failure, one goal', 'c1') + b(1, 24, '2 · Plan', 'expected result, risks', 'c2') + b(2, 24, '3 · Brief', 'roles, radio, stop word', 'c3') + b(3, 24, '4 · Safe place', 'clear of any asset', 'c4') +
      b(3, 144, '5 · Run', 'one person only watches', 'c5') + b(2, 144, '6 · Restore', 'prove all is normal', 'c6') + b(1, 144, '7 · Debrief', 'what surprised us?', 'c7') + b(0, 144, '8 · Correct', 'owner and date', 'c8') +
      [0, 1, 2].map(i => D.pa(`${X[i] + W},51 ${X[i + 1] - 2},51`) + D.pa(`${X[i + 1]},171 ${X[i] + W + 2},171`)).join('') + D.pa(`752,78 752,142`) + D.pa(`107,144 107,80`);
    return ETO.fig({ id: 'ddc', title: 'The drill cycle (tap a box)', w: 860, h: 216, minw: 720, svg: s, keys: {
      c1: ['1 · Choose', 'Take a failure from the FMEA, from an IMCA bulletin, or from your own alarm list.'], c2: ['2 · Plan', 'Write down the expected result first. IMCA asks: who is involved, what equipment is affected, what are the risks, what position loss is expected?'],
      c3: ['3 · Brief', 'Bridge, engine control room, ETO and the mission team. Agree the word that stops the drill.'], c4: ['4 · Safe place', 'IMCA’s live drills start with “vessel in a safe location”. If you cannot be safe, do it as a talk-through.'],
      c5: ['5 · Run', 'One person takes the times and writes. Do not help, unless safety needs it.'], c6: ['6 · Restore', 'Every breaker, inhibit and selector back. A forgotten “not standby” is a real failure waiting.'],
      c7: ['7 · Debrief', 'Same day, no blame. What did we expect, and what happened?'], c8: ['8 · Correct', 'Change the checklist, the ASOG, the label or the training. Then repeat the drill.'] } }); };

  const S = [
    ['first', '⏱️', 'The first minutes', () =>
      `<p>In a DP emergency, minutes matter and there are many alarms. The bridge saves the position. The engine side saves the power. The ETO connects the two with facts.</p>` + F2() +
      H('What the ETO says') + TB(['Good', 'Not useful'], [
        ['“Thrusters 2 and 4 are ready. 1 and 3 are not. Port board is dead.”', '“There are a lot of alarms.”'],
        ['“UPS 2 is on battery. You have about 30 minutes. Gyro 2 will go with it.”', '“UPS problem.”'],
        ['“I need 5 minutes. Please do not select thruster 3.”', '(silence)'],
        ['“I do not know yet. I will call you in 2 minutes.”', 'A guess that sounds like a fact']]) +
      H('Never') + L([
        'Never reset before you have read and noted the alarm.',
        'Never open, test or switch anything on the healthy group.',
        'Never restart a thruster, computer or generator without telling the bridge.',
        'Never restart the same unit again and again. See the thruster case under Real events.',
        'Never stay silent when you have made a mistake. The bridge needs to know at once.']) +
      H('Two terms') + L([
        '<b>Time to safely terminate:</b> the time needed in an emergency to stop the work safely (' + TL + '). IMCA adds: and to be fully able to move to a safe place. Ask for this number before the work starts.',
        '<b>Escape route:</b> the direction in which the vessel can leave without hitting anything.']) + NOTE
    ],
    ['driftdrive', '🧭', 'Drift-off & drive-off', () =>
      F1() + TB(['', 'Drift-off', 'Drive-off'], [
        ['Meaning', 'Too little thrust', 'Wrong thrust: too much, too little or in the wrong direction'],
        ['Direction', 'With the weather', 'Any direction'],
        ['Speed', 'Depends on weather and remaining thrust', 'Can be the full force of the thrusters'],
        ['Typical causes', 'Blackout, thrusters lost, control lost', 'Thruster to full pitch or speed, false position or heading, computer error'],
        ['Faults needed', 'Normally in more than one group', 'One is enough'],
        ['First answer', 'Get thrust back', 'Take the wrong thrust away'],
        ['ETO’s part', 'Power, auxiliaries, resets, “ready” signals', 'Name the bad thruster or signal; confirm that it has really stopped']]) +
      `<p>Definitions and causes from ${JD}, Section 5.</p>` +
      H('How to see a drive-off early') + L([
        'Thruster command and feedback do not agree on one thruster.',
        'All thrusters work harder in calm weather.',
        'One reference walks away from the others, or two references of the same type walk together.',
        'The vessel moves against the weather.']) +
      H('The emergency stop') + L([
        'Each thruster has its own emergency stop in the DP control station. On DP 2 and DP 3 the circuit should have loop monitoring (' + TL + ').',
        'IMCA’s DP committee: DPOs should not hesitate to use it if the alarms show a thruster control problem.',
        'After a pitch failure, <b>deselecting</b> a thruster may not be enough. It can go on pushing. Check pitch, speed and current locally.',
        'Test the stops as the programme says, and check the loop fault alarm too.']) + NOTE
    ],
    ['blackout', '🌑', 'Blackout & partial blackout', () =>
      F3() + H('Full blackout – ETO’s order') + L([
        'Report: “Blackout”. Go to your place. Take a torch and a radio.',
        'Look at the boards: which generator tripped, and on what alarm? Note it.',
        'Emergency generator on? UPSs on battery and healthy?',
        'Standby generator started and connected? If not: start blocked, breaker locked out, low air, or a fault still on the board?',
        '<b>Before anybody closes a breaker by hand:</b> is the cause a fault on this board? Closing on a short circuit makes it worse.',
        'Auxiliaries for the first thruster: cooling, hydraulics, lubrication, ventilation.',
        'Reset the thruster drive, wait for ready, and tell the bridge its number.',
        'Repeat for the next one. Watch the load on the single generator. Keep large consumers off.']) +
      H('Partial blackout') + L([
        'One group is dead and the other holds the vessel. Look after the <b>live</b> group first: load, temperature, alarms.',
        'Keep the bus-tie open. Do not connect the dead board to the live one before the fault is known.',
        'Expect more losses: the UPS of the dead group is now on battery.',
        'The vessel is no longer redundant. The ASOG decides, and that normally means stop and leave.']) +
      H('Know these answers before you need them') + L([
        'Is the recovery automatic, partly automatic, or by hand? Which breakers need a reset, and where are they?',
        'Do thrusters go back into DP by themselves, or must the DPO select them?',
        'Which phones and radios work without main power?',
        'What do crane, gangway, winches or clamps do when power is lost, and when it <b>comes back</b>?',
        'Is there a flow chart on the bridge and in the engine control room? Is it still right?']) +
      `<p>The questions are based on IMCA’s blackout drill. General ship blackout: ${A('emergency.html', 'Emergency First Actions')}. How one trip becomes two: ${A('dppower.html', 'DP Power, Thrusters &amp; Redundancy')}. Practise on the ${A('pmssim.html', 'PMS / DP / Blackout Simulator')}.</p>` + NOTE
    ],
    ['thruster', '🌀', 'Thruster failure', () =>
      TB(['What happens', 'Danger', 'Bridge', 'ETO'], [
        ['Stops', 'Less thrust', 'Checks consequence analysis and ASOG', 'Alarm on the drive, breaker, auxiliaries. One reset at most, then find the cause'],
        ['Freezes at the last value', 'Slowly wrong as the weather changes', 'Deselects, watches position', 'Command signal, I/O, pitch or steering hydraulics'],
        ['Goes to full thrust', '<b>Drive-off</b>', 'Emergency stop', 'Confirm locally that it has stopped. Keep it stopped'],
        ['Points in the wrong direction', '<b>Drive-off</b>', 'Emergency stop', 'Steering feedback, encoder coupling, wiring'],
        ['Feedback alarm, thrust looks right', 'You do not know which signal is true', 'Deselects', 'Compare local pointer, panel and DP screen']]) +
      H('Before it goes back into DP') + L([
        'The cause is found, not only the alarm cleared.',
        'It has been run in local or manual at low and high thrust, with command and feedback compared.',
        'The bridge has agreed, and the vessel is in a safe position.',
        'If it trips again with the same alarm, it stays out.']) +
      `<p>Thruster types, failures and checks: ${A('dppower.html', 'DP Power, Thrusters &amp; Redundancy')} and ${A('thrusterguide.html', 'Thruster Systems – Overview')}.</p>` + NOTE
    ],
    ['control', '🧠', 'UPS, network or computer lost', () =>
      TB(['Loss', 'First', 'ETO’s work', 'Do not'], [
        ['One UPS on battery', 'Tell the bridge how long, and what goes dark', 'Supply breaker, charger alarm, load. Restore the supply', 'Switch to bypass without agreement'],
        ['One UPS dead', 'Read the consumer list aloud to the bridge', 'Keep the dead group dead until you know why. Then restore step by step', 'Feed it from the other group with a temporary cable'],
        ['One DP computer', 'Confirm that the other one is online and holding', 'Its supply, I/O and alarm page. Save the logs', 'Restart the online one'],
        ['Several operator stations', 'Is the vessel holding? Use another station or the joystick', 'Ask what was pressed just before', 'Repeat the action that froze them'],
        ['One network', 'Confirm that the other is clean', 'Switch supply, cable, port counters', 'Connect a laptop to the good one'],
        ['All thrusters out of DP at once', 'Levers', 'Mode selection, thruster network, UPS and low-frequency alarms', 'Reset everything at the same time']]) +
      `<p>More detail and drawings: ${A('dpcontrol.html', 'DP Control System, Networks &amp; UPS')}.</p>` + NOTE
    ],
    ['refs', '📡', 'References or sensors lost', () =>
      H('All position references lost') + L([
        'The DP goes to <b>dead reckoning</b>: it keeps position by its model only. It looks calm on the screen, but the real position slowly walks away.',
        'IMCA’s drill sheet gives an example: no more than 20 m in 5 minutes is generally considered acceptable. Your vessel’s own figure comes from its trials.',
        'The bridge watches an independent position, prepares joystick or levers, and stops the work.',
        'ETO: look for the common point. Same UPS, same antenna area, same interface unit?']) +
      H('One reference is wrong, but not lost') + L([
        'This is more dangerous than a loss, because the DP may believe it.',
        'Take out the bad one, not the good one. If two of the same type agree and are wrong, they can win the vote.',
        'Do not recalibrate references during the problem. Each recalibration sets a new origin and can walk the vessel away. See Real events.']) +
      H('Heading, motion or wind') + TB(['Lost', 'Effect', 'ETO'], [
        ['One gyro of three', 'No voting between the last two if they differ', 'Supply first, then data line'],
        ['All gyros', 'Heading control and most references suffer', 'Common supply or interface; bridge on levers'],
        ['Motion sensor', 'Wrong correction of acoustic, laser or antenna positions', 'Which references used it?'],
        ['Wind sensor', 'Sudden wrong thrust if a false gust is accepted', 'Bridge deselects it; check shadow, ice, water, helicopter downwash']]) +
      `<p>All sensors and references: ${A('dpsensors.html', 'DP Sensors &amp; Position Reference Systems')}. Divers or ROV in the water: ${A('rovdive.html', 'ROV &amp; Diving Support Electrics')}.</p>` + NOTE
    ],
    ['fire', '🔥', 'Fire & the DP 3 back-up station', () =>
      `<p>Class DP 3 is built to hold position after the loss of any one compartment by fire or flooding. That only works if people know how to use what is left.</p>` +
      H('Facts') + L([
        'The back-up DP system must always be ready to take over and hold position from that moment (' + DN + ').',
        'It is activated by the operator, at the main or at the back-up station, and it must stay selectable even if the bridge mode selector burns (' + DN + ').',
        'It has at least one reference and one set of sensors of its own (' + DN + ').',
        'The change is a decision, not an automatic action. Somebody has to go there.']) +
      H('ETO’s part in a fire on a DP vessel') + L([
        'Before you isolate power for the fire party, tell the bridge what else that breaker feeds. A thruster, a UPS or a gyro may hang on it.',
        'Before ventilation or dampers are stopped: which switchboard, drive or UPS room gets hot, and how fast?',
        'Before gas is released into a space: is there an engine, a drive or a DP cabinet in it that the other group needs?',
        'Emergency shutdown buttons near a DP room must be known. One wrong button can take a complete group.',
        'Smoke in a cable space can damage both groups if they were not kept apart. Report any cable that crosses.']) +
      H('On DP 1 and DP 2') + `<p>There is no back-up station. Position may be lost, so the plan is to stop the work and move away <b>before</b> the fire reaches power or control.</p>` +
      H('Practise') + L(['Walk from the bridge to the back-up station in the dark with a torch. Time it.', 'Take command there and hold position for some minutes, in a safe place.', 'Check phone, radio, lights and emergency stops there.']) + NOTE
    ],
    ['drills', '🎯', 'Running a drill – with drill cards', () =>
      F4() + H('Drill cards') + TB(['Drill', 'How', 'Watch for', 'Basis'], [
        ['Recovery from full blackout', 'Workshop first. Live only if it is safe and manageable', 'First reaction, flow charts, resets, which phones work, what the mission equipment does when power returns', 'IMCA 03/21, 02/24'],
        ['Loss of one group', 'Safe place, normal DP set-up. Trip the running generators of one group', 'Position and heading, load on the other group, crew reaction', 'IMCA 01/23'],
        ['Loss of a main DP UPS', 'Safe place. Isolate all its outputs at the same time', 'Does the dark equipment match the consumer list?', 'IMCA 03/23'],
        ['Drive-off', 'Safe place. A large, fast position move, and the DPO regains control by joystick or levers', 'Time until somebody says “drive-off”; use of the emergency stop', 'IMCA 02/21'],
        ['Loss of all references', 'Let the model settle for 30 minutes, deselect all, log an independent position each minute for 5 minutes', 'Metres lost, and does everybody understand the picture?', 'IMCA 02/23'],
        ['Cooling pump redundancy', 'Safe place. Stop the duty pump, see the standby start. Repeat with the standby isolated', 'Alarms, temperatures, how much time you have', 'IMCA 04/23'],
        ['Consequence analysis', 'Take out thrusters one by one until the alarm comes, then one more', 'Does everybody know what the alarm means?', 'IMCA 03/26'],
        ['Change to the back-up station (DP 3)', 'Safe place. The main station is declared lost', 'Time, route, communication, own sensors', 'Common practice']]) +
      H('Rules for a safe drill') + L([
        'The Master approves. Everybody knows it is a drill, including the deck, gangway or dive team.',
        'Clear of any asset, with sea room on the drift side and calm enough weather.',
        'One failure at a time. The rest of the plant is healthy and no other work is going on.',
        'Agree in advance when you stop, for example at a distance or a heading change.',
        'A list of every breaker, inhibit and mode changed for the drill. Signed off when all are back.',
        'If the result is different from the FMEA, that is a finding. Do not repeat it until you know why.']) +
      H('Questions afterwards') + L(['Did we follow the procedure, and was it right?', 'Were we distracted by radio, visitors or other jobs?', 'What would we do differently beside a platform?', 'What must change in the checklist, ASOG, labels or training? Who does it, and by when?']) + NOTE
    ],
    ['after', '📝', 'After the event', () =>
      H('In the first hour') + L([
        'Vessel safe, people safe, work stopped. Only then look for the cause.',
        'Save before you restart: DP data log, alarm lists of all stations, PMS and drive histories, protection relay records, UPS log.',
        'Photograph panels, breaker positions, lamps and selector switches.',
        'Note the clock difference between the systems.',
        'Each person writes a few lines of what they saw and did, alone, before talking it through.',
        'Keep failed parts. Label them with position, date and time.']) +
      H('Before going back to DP work') + L([
        'Cause found and repaired, or the equipment is out and the ASOG accepts it.',
        'Failure test of the repaired part, and of the redundancy.',
        'Ask: could the other group have the same fault? Same part, same age, same software, same person?',
        'DP checklist done again from the start. Master and, where needed, the client agree.']) +
      H('Report') + L([
        'Follow the company’s system. Class and flag may also need to know.',
        'IMCA collects DP station keeping events and publishes them without names. The cases on this page exist because somebody reported them.',
        'If the FMEA did not predict what happened, tell the FMEA provider.']) +
      `<p>Methods for finding the real cause: ${A('faultrca.html', 'Fault Investigation &amp; Root Cause')}. FMEA and ASOG: ${A('dpfmea.html', 'DP FMEA, Trials &amp; ASOG')}.</p>` + NOTE
    ],
    ['events', '📚', 'Real events', () =>
      `<p>From IMCA’s published bulletins. The vessels are not named.</p>` +
      H('One generator, one missing cover') + L([
        'A DP 2 supply vessel waited 750 m from a platform with the bus-tie closed and <b>one</b> generator. Wind 30–40 knots blew towards the platform.',
        'During daily checks an engineer touched the emergency stop of the running engine. Its protective cover was missing. Blackout.',
        'The standby generators started and connected, but the recovery was manual: breakers to reset, machinery to start. An anchor stopped the vessel 200 m from the platform.',
        '<b>For the ETO:</b> report missing covers the same day. Do not do checks on the only running generator. Know which resets are manual.']) +
      H('“It always came back in 30 seconds”') + L([
        'A construction vessel with a closed bus tested its blackout recovery often. All six thrusters were normally back within 25–30 seconds.',
        'One pole of a generator’s vacuum breaker was breaking down while open. The faulty generator was kept running, disconnected. Over-voltage destroyed voltage transformers, and the surges tripped the protection on all switchboards. Automatic recovery and manual control were both dead, and the vessel drifted.',
        'Control came back when the voltage transformer breakers were reset.',
        '<b>Lesson:</b> a tested recovery only covers the faults you tested. An open breaker does not always isolate. Stop a faulty generator, and if in doubt open the bus-ties.']) +
      H('Three UPSs, one supply') + L([
        'A vessel followed a pipelayer on DP. All six thrusters stopped being available, and it drifted towards the other vessel. Two thrusters in manual control saved it.',
        'An air shut-off valve on one engine had closed, and the frequency of that bus fell. That bus fed the emergency switchboard, and the emergency switchboard fed <b>all three</b> switchboard UPSs. They gave inverter alarms, communication failed and all thrusters dropped out.',
        '<b>For the ETO:</b> three separate UPSs with one supply are one UPS. Trace the input of each.']) +
      H('Reset, reset, reset') + L([
        'A port azimuth thruster tripped with a DC over-voltage alarm. The boards looked healthy, the alarm was reset and the thruster went back into DP. This happened again, and again.',
        'At the next restart the port switchboard blacked out. A power transistor module (IGBT) in the drive had failed. The vessel held position on the other group, with an ROV and a crane load at depth.',
        '<b>Lesson from IMCA:</b> machinery that has failed must not go back until the vessel is stable and the cause is found and corrected.']) +
      H('A worn key') + L([
        'A key in the coupling of a pitch feedback motor was worn, and the pitch moved by itself. The thruster was deselected from DP, but it was still pushing and had to be shut down.',
        'The position loss was 8 m. IMCA: use the emergency stop before the movement becomes too large, and test controllable pitch propellers every year.']) +
      H('Recalibrating in the middle of a problem') + L([
        'A diving vessel in 25 m of water had two satellite and two acoustic references. The acoustic ones began to drift. The DPO took out a <b>satellite</b> reference to recalibrate it, so the two wrong ones won.',
        'Over 40 minutes all references were recalibrated, each time with a new origin. 40 m of position was lost.']) +
      H('DP on standby, and nobody knew') + L([
        'On a class 3 drilling unit the DP was put on standby by accident. The references dropped out without an alarm. The DPO had just joined and was busy with several tasks.',
        'The DP was inactive for 3 minutes 52 seconds and the unit moved 34 m.',
        '<b>For the ETO:</b> if a mode can be changed by accident and without an alarm, that is a technical finding. Propose a cover or a confirmation step to the maker.']) + NOTE
    ],
    ['sources', '🔗', 'Sources', () => sourceList(SRC) + '<p>IMCA’s guide to conducting DP drills and IMCA M 117 (training of key DP personnel) are named in the bulletins and were not read. The fire section has no drill source; apart from the marked DNV points it is common practice.</p>' + NOTE]
  ];
  ETO.page({
    title: 'DP Emergencies & Drills (Guide)', icon: '🚨', accent: '#dc2626',
    subtitle: 'What to do when DP goes wrong: the first minutes, drift-off and drive-off, blackout, thruster, UPS, network and reference failures, fire and the back-up station, drill cards, evidence and real events.',
    refs: ['IMCA DP event bulletins', 'JDP01 (OCIMF / IMCA / MTS)', 'Türk Loydu Ch. 22 (DP)', 'DNV Pt.6 Ch.7 (2012 edition)'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
