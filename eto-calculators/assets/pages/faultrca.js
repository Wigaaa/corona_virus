(function () {
  const { heading: H, stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const NOTE = '<p>General guidance on investigating electrical and automation faults on board. The IMO texts quoted here are the near-miss guidance (MSC-MEPC.7/Circ.7) and the Casualty Investigation Code (MSC.255(84)), which is written for flag-State safety investigations – the ship uses its ideas, not its procedures. Your company’s SMS procedures for reports and investigations always govern. Points marked “common practice” or “typical” are general practice, not quoted rules; numbers marked “example” are made up to show the method.</p>';
  const SRC = [
    ['IMO – MSC-MEPC.7/Circ.7 (10 October 2008), Guidance on near-miss reporting – definition (2.1), barriers and just culture (1.3, 3), investigation process and data to gather (4), completing the investigation and trends (5)', 'https://wwwcdn.imo.org/localresources/en/OurWork/HumanElement/Documents/MSC-MEPC7%20Circulars/7.pdf'],
    ['IMO – Resolution MSC.255(84) (16 May 2008), Casualty Investigation Code – purpose, no blame (1.1 – 1.2), causal factor definition (2.2), scope: immediate causal factors and underlying conditions (16.5)', 'https://wwwcdn.imo.org/localresources/en/OurWork/MSAS/Documents/Res.%20MSC.255(84)%20Casualty%20Iinvestigation%20Code.pdf'],
    ['IMO – Resolution A.741(18), ISM Code – reports and analysis of non-conformities, accidents and hazardous occurrences (section 9), maintenance and critical equipment (section 10)', 'https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/AssemblyDocuments/A.741(18).pdf'],
    ['IEC 62740:2015, Root cause analysis (RCA) – principles and process steps for analysing events that have occurred; techniques include fault tree and fishbone (Ishikawa) diagrams; not meant to assign responsibility (publisher summary – paid standard, checked by search only)', 'https://webstore.ansi.org/standards/iec/iec62740ed2015'],
    ['IEC 61025:2006, Fault tree analysis (FTA) – method, events, symbols (publisher page – paid standard, checked by search only)', 'https://webstore.iec.ch/publication/4311'],
    ['IEC 60812:2018, Failure modes and effects analysis (FMEA and FMECA) (publisher page – paid standard, checked by search only)', 'https://webstore.iec.ch/publication/26359']];
  const DL = pts => `<polyline class="ar dash" points="${pts}" marker-end="url(#ah)"/>`;

  // ---------- Figure 1: cause levels (tap) ----------
  const FIG1 = () => { const D = ETO.D;
    const X = [20, 235, 450, 665], W = 180;
    let s = D.t(X[0] + W / 2, 40, 'ROOT CAUSE', 'zn') + D.t(X[1] + W / 2, 40, 'UNDERLYING CAUSE', 'zn') + D.t(X[2] + W / 2, 40, 'IMMEDIATE CAUSE', 'zn') + D.t(X[3] + W / 2, 40, 'EVENT', 'zn');
    s += D.box(X[0], 54, W, 60, 'No greasing job', 'missing from the PMS', 'rc', '', 'alt');
    s += D.box(X[1], 54, W, 60, 'Bearing dry', 'seized – high current', 'uc', '', 'alt');
    s += D.box(X[2], 54, W, 60, 'Overload trips', 'relay works as set', 'ic', '', 'alt');
    s += D.box(X[3], 54, W, 60, 'Fan stops', '3 trips in a month', 'ev', '', 'red');
    s += D.pa(`${X[0] + W},84 ${X[1] - 2},84`) + D.pa(`${X[1] + W},84 ${X[2] - 2},84`) + D.pa(`${X[2] + W},84 ${X[3] - 2},84`);
    s += D.t(X[0] + W / 2, 168, 'FIX AT THIS LEVEL', 'zn') + D.t(X[1] + W / 2, 168, 'FIX AT THIS LEVEL', 'zn') + D.t(X[2] + W / 2, 168, 'FIX AT THIS LEVEL', 'zn');
    s += D.box(X[0], 182, W, 60, 'Add the job to PMS', 'no repeat – check fleet', 'fr', '', 'grn');
    s += D.box(X[1], 182, W, 60, 'Replace the bearing', 'this motor runs again', 'fu');
    s += D.box(X[2], 182, W, 60, 'Reset and restart', 'trips again in days', 'fi');
    [0, 1, 2].forEach(i => { s += DL(`${X[i] + W / 2},114 ${X[i] + W / 2},152`); });
    return ETO.fig({ id: 'lvl', title: 'Three levels of cause – the same fan trip (example, tap a box)', w: 860, h: 260, minw: 640, svg: s,
      keys: {
        rc: ['Root cause (example)', 'The deepest cause you can still act on: the motor was replaced at drydock and its greasing job was never added to the planned maintenance system. Fix this and the same fault cannot come back – on this motor or the others replaced the same way.'],
        uc: ['Underlying cause (example)', 'The condition behind the trip: a dry bearing that seized and made the motor draw high current. The Casualty Investigation Code asks investigators to go beyond the immediate evidence to such underlying conditions (MSC.255(84) 16.5).'],
        ic: ['Immediate cause (example)', 'What directly stopped the fan: the overload relay tripped – correctly, at its set value. The protection did its job; it is not the fault.'],
        ev: ['Event', 'What was seen: the supply fan stopped three times in a month. A repeat like this is the signal to investigate, not just reset.'],
        fr: ['Fix the root cause', 'Add the greasing job, and change the equipment-replacement procedure so the PMS is updated every time. Ask whether other replaced motors have the same gap.'],
        fu: ['Fix the underlying cause', 'Replacing the bearing repairs this motor – but without the PMS job it will run dry again.'],
        fi: ['Fix only the immediate cause', 'Resetting the overload gets the fan running, but the fault returns. Repeated resets without a report hide the problem (common practice).'] } });
  };

  // ---------- Figure 2: half-split on a 4–20 mA loop (stepper) ----------
  const FIG2 = () => { const D = ETO.D;
    const N = [['Transmitter', 'level, 4–20 mA', 'tx'], ['Field JB', 'on the tank top', 'jb'], ['Marshalling', 'cabinet terminals', 'ma'], ['Isolator', 'signal isolator', 'is'], ['AI card', 'PLC input', 'ai'], ['IAS display', 'alarm: signal fail', 'ia']];
    const X = i => 25 + 140 * i, Y = 150, BW = 110, BH = 56, WY = Y + 28;
    let s = '';
    N.forEach(([a, b, k], i) => { s += D.box(X(i), Y, BW, BH, a, b, k, '', i === 5 ? 'red' : ''); if (i) s += D.w(`${X(i - 1) + BW},${WY} ${X(i)},${WY}`); });
    // suspected zone per step
    const Z = (x1, x2, v, lab) => `<g data-v="${v}"><polyline class="ar dash" points="${x1},134 ${x2},134 ${x2},222 ${x1},222 ${x1},134"/>${D.t(x1 + 4, 126, lab, 'bs', 'start')}</g>`;
    s += Z(12, 848, 'z1', 'Still suspected: the whole loop') + Z(442, 848, 'z2', 'Still suspected: right half') + Z(437, 563, 'z3', 'Suspected: isolator');
    // meters
    const M = (x, v, val, k, c) => `<g data-v="${v}">` + D.box(x - 55, 38, 110, 48, 'mA meter', val, k, '', c) + D.w(`${x},86 ${x},${WY}`) + D.dot(x, WY) + '</g>';
    s += M(430, 'm1', '12.4 mA ✔', 'm1', 'grn') + M(578, 'm2', '0 mA ✖', 'm2', 'red');
    s += `<g data-v="m3"><circle class="flt" cx="562" cy="${WY}" r="6"/>${D.w(`562,${WY + 8} 562,236`)}${D.hs('ft', `<rect class="hit" x="477" y="234" width="170" height="30"/>${D.t(562, 254, '✖ Loose output terminal', 'bl')}`)}</g>`;
    return ETO.fig({ id: 'half', title: 'Half-split: finding a fault on a 4–20 mA level loop (example)', w: 860, h: 280, minw: 640, svg: s,
      steps: [
        { t: 'Define the problem', d: 'The IAS shows “signal fail” on a tank level. Write down what you see and when it started. The fault can be anywhere in six parts of the loop – check them one by one from the tank and it may take six checks.', show: ['z1'] },
        { t: 'Measure in the middle', d: 'Measure the loop current at the marshalling terminals – with a loop-current clamp or at the test terminals, not by opening a loop that a safety function uses (permit and bypass first). 12.4 mA is a sensible value: the transmitter, cable and field junction box are good. The fault is in the right half.', show: ['z2', 'm1'] },
        { t: 'Split the right half', d: 'Measure again at the input of the AI card: 0 mA. The current is there before the isolator and gone after it – only the isolator and its terminals are left.', show: ['z3', 'm1', 'm2'] },
        { t: 'Found – prove the fix', d: 'At the isolator the output wire has pulled out of its ferrule. Re-terminate, tug-test the wire, then prove it: the IAS now reads 52.5 % (derived: (12.4 − 4) ÷ 16 = 52.5 %) and agrees with a manual sounding. Record what you found and measured.', show: ['m1', 'm2', 'm3'] }],
      keys: {
        tx: ['Transmitter', 'Level transmitter on the tank, 4–20 mA. Start of the loop – see Level & Flow Measurement and Tank Gauging.'],
        jb: ['Field junction box', 'Terminals near the tank – water ingress and corrosion are common faults here (typical).'],
        ma: ['Marshalling cabinet', 'Where the field cables land in the control room – a good middle point for the first measurement.'],
        is: ['Signal isolator', 'Separates the field loop from the PLC input. Loose terminals and failed isolators are typical faults.'],
        ai: ['AI card', 'PLC analogue input. Its diagnostics show the current it sees on each channel.'],
        ia: ['IAS display', 'Where the fault was seen – the symptom, not the cause.'],
        m1: ['First measurement', '12.4 mA at the marshalling terminals: the left half works. One measurement cleared half the loop.'],
        m2: ['Second measurement', '0 mA at the AI card input: the fault is between the marshalling terminals and the card – the isolator.'],
        ft: ['The fault', 'Output wire pulled out of its ferrule at the isolator (example). Re-terminate and tug-test; check the neighbouring terminals too.'] } });
  };

  // ---------- Figure 3: fishbone for the worked example (tap) ----------
  const FIG3 = () => { const D = ETO.D;
    const T = [[110, 'Equipment', 'bearing dry, seized', 'eq', 'red'], [300, 'Maintenance', 'no greasing job', 'mt', 'red'], [490, 'Methods', 'no PMS update step', 'me', 'red']];
    const B = [[110, 'People', 'resets, no report', 'pe', 'alt'], [300, 'Environment', 'hot, humid – checked', 'en', ''], [490, 'Materials', 'spare motor – checked', 'ma', '']];
    let s = D.pa('40,200 646,200');
    T.forEach(([x, a, b, k, c]) => { s += D.box(x - 80, 30, 160, 52, a, b, k, '', c) + D.w(`${x},82 ${x + 60},200`) + D.dot(x + 60, 200); });
    B.forEach(([x, a, b, k, c]) => { s += D.box(x - 80, 318, 160, 52, a, b, k, '', c) + D.w(`${x},318 ${x + 60},200`) + D.dot(x + 60, 200); });
    s += D.box(650, 166, 190, 68, 'Fan motor trips', '3 times in a month', 'ef', '', 'red');
    return ETO.fig({ id: 'fish', title: 'Fishbone for the worked example (tap a box)', w: 860, h: 390, minw: 640, svg: s,
      keys: {
        ef: ['The effect', 'The problem you are explaining, written as a fact: the engine-room supply fan motor tripped on overload three times in a month (example).'],
        eq: ['Equipment – found', 'Drive-end bearing dry and rough; running current above the motor’s rated current (example). A cause, but not the deepest one.'],
        mt: ['Maintenance – found', 'The PMS had no greasing job for this motor, so it was never greased after it was fitted.'],
        me: ['Methods – found (root cause)', 'The procedure for replacing equipment had no step to update the PMS. Every motor replaced the same way can have the same gap.'],
        pe: ['People – contributing', 'The overload was reset twice before anyone reported it. Not blame: ask why resetting looked normal – no report form at hand, the fan was needed, it ran again.'],
        en: ['Environment – checked, not a cause', 'High temperature and humidity were checked: within the motor’s rating. Writing down what you ruled out is part of the evidence.'],
        ma: ['Materials – checked, not a cause', 'The replacement motor had the right rating and the grease type was correct.'] } });
  };

  const S = [
    ['overview', '🔬', 'Overview & when to investigate', () =>
      L([
        'Fault-finding gets the equipment running again. <b>Investigation</b> finds why it failed – so it does not fail again, here or on another ship.',
        'This guide is the method. For equipment checks use the ' + A('troubleshoot.html', 'Troubleshooting Assistant') + '; for engines see ' + A('metrouble.html', 'Engine Troubleshooting') + '; for reporting see ' + A('ismcode.html', 'ISM Code &amp; SMS for the ETO') + '.',
        'The ISM Code requires non-conformities, accidents and hazardous situations to be reported to the company, investigated and analysed, with corrective action (sections 9.1 – 9.2); defects found in maintenance are reported with their possible cause (10.2).']) +
      H('Near miss – the IMO definition') + L([
        '“A sequence of events and/or conditions that could have resulted in loss. This loss was prevented only by a fortuitous break in the chain of events and/or conditions” (MSC-MEPC.7/Circ.7, 2.1). The loss can be injury, environmental damage or a business impact such as repair cost or delay.',
        'Companies should investigate near misses as a requirement of the ISM Code’s hazardous occurrences part, and near misses can share the same underlying causes as losses (1.1).']) +
      H('How deep to go') + L([
        'At minimum gather: who and what was involved; what happened, where, when and in what order; the potential losses and how severe; how likely a loss was; and how likely the chain is to happen again (MSC-MEPC.7/Circ.7, 4.1).',
        'An in-depth investigation is needed for events likely to recur or that could have had severe consequences; otherwise a short report can be enough (4.2).',
        'Typical ETO triggers for a full investigation: blackout or partial blackout, a trip of critical equipment (steering, propulsion, emergency generator), a safety function that failed to act, an electrical fire or shock, and any <b>repeat fault</b> (common practice).']) + NOTE
    ],
    ['causes', '🪜', 'Immediate, underlying & root cause', () =>
      FIG1() +
      L([
        'The Casualty Investigation Code defines a <b>causal factor</b> as actions, omissions, events or conditions without which the casualty would not have occurred, or its consequences would probably not have been as serious, or another linked event would probably not have occurred (MSC.255(84), 2.2).',
        'It asks investigators to go “far beyond the immediate evidence”, looking for <b>underlying conditions</b> which may be remote from the site and may cause future events – not only immediate causal factors but failures in the whole chain (16.5).',
        'The <b>root cause</b> (common practice): the deepest cause in the chain that the ship or company can control and change. Below it you are fixing symptoms; above it you reach things nobody on board can act on.']) +
      TB(['Level', 'Question it answers', 'Fix it and…'], [
        ['Immediate cause', 'What directly made it happen?', 'It runs again – often for a short time'],
        ['Underlying cause', 'What condition allowed the immediate cause?', 'This item is repaired'],
        ['Root cause', 'Why did that condition exist – in maintenance, procedures, design, training or organisation?', 'The fault does not come back, here or on similar equipment']]) +
      H('Signs you stopped too early (common practice)') + L([
        'The “cause” is a part (“the fuse blew”, “the card failed”) – ask why the part failed.',
        'The “cause” is a person (“operator error”) – ask why the error was easy to make.',
        'The fix is a reset, a replacement or a reminder with nothing that changes how the work is done.']) + NOTE
    ],
    ['evidence', '📸', 'Evidence first – preserve & record', () =>
      L([
        'Data to gather for any near miss: <b>people, paper documents, electronic data, physical, and position/location</b> – by interviews and by collecting photographs, VDR recordings, charts, logs or damaged components (MSC-MEPC.7/Circ.7, 4.4).',
        'Also gather information about the safeguards that were in place and the systems involved (4.4).',
        'Make the equipment safe first – isolation comes before evidence: ' + A('safety.html', 'Electrical Safety &amp; Isolation') + '.']) +
      H('What the ETO saves – before anything is reset (common practice)') + TB(['Evidence', 'How'], [
        ['Alarm and event list', 'Export or photograph it with times; note the first-out alarm'],
        ['Protection relay and breaker trip records', 'Read the trip flags, fault currents and event log before resetting'],
        ['Drive, PLC and PMS fault history', 'Download or photograph the fault buffer – some are lost on power loss or reset'],
        ['Trends', 'Save the trend of the hour before the event (current, temperature, voltage, level)'],
        ['Photos', 'Of the equipment as found: terminals, burn marks, settings, indicators, switch positions'],
        ['Settings and parameters', 'Record them before any change – old and new values go in the report'],
        ['Failed parts', 'Keep and label them; do not throw away a burnt contactor or a failed card'],
        ['People', 'Talk to those on watch early, separately, while memory is fresh: what they saw, did and reset'],
        ['Documents', 'Drawings and manuals used, permits, the PMS history, the last test of the item']]) +
      L(['Write down measurements with the instrument and test point, so someone else can repeat them – see ' + A('handover.html', 'Handover &amp; Documentation') + '.']) + NOTE
    ],
    ['method', '🧭', 'Fault-finding method – half-split, one change at a time', () =>
      L([
        '<b>Define the problem</b> before touching anything: what is wrong, where, since when, and how much – and what still works (common practice).',
        'List the possible causes and test the most likely and easiest first.',
        '<b>Half-split</b>: measure in the middle of the signal or power path; the good half is cleared in one step. Six parts need at most three measurements instead of up to six (derived: 6 → 3 → 2 → 1).',
        '<b>Change one thing at a time</b> and note it – otherwise you cannot tell what fixed it (also in ' + A('metrouble.html', 'Engine Troubleshooting') + ').',
        'Never bypass or override a safety function to keep running without authorisation and a record.']) +
      FIG2() +
      H('Where to get equipment-specific checks') + L([
        A('troubleshoot.html', 'Troubleshooting Assistant') + ' – flowcharts: motor won’t start, breaker trips, generator won’t synchronise, no voltage.',
        A('earthfault.html', 'Earth Fault Hunting') + ' and ' + A('cablefault.html', 'Cable Fault Location') + '.',
        A('calibration.html', 'Calibration &amp; Loop Check') + ' for instrument loops.']) + NOTE
    ],
    ['tools', '🧰', 'Root-cause tools – timeline, 5-whys, fishbone, fault tree', () =>
      L([
        'IEC 62740 describes the principles and steps of root cause analysis for events that have occurred; its techniques include the fault tree and the fishbone (Ishikawa) diagram (publisher summary – paid standard).',
        'The analysis helps find what information is still missing, and its end goal is to identify all causal factors (MSC-MEPC.7/Circ.7, 4.5).']) +
      TB(['Tool', 'How it works', 'Use it when'], [
        ['Timeline', 'Every event, alarm and action in time order, with sources (alarm list, log, witnesses)', 'Always first – blackouts and trips with many alarms'],
        ['5-whys (common practice)', 'Ask “why?” again for each answer until you reach a cause you can change – often about five times', 'Single chain of causes, small events'],
        ['Fishbone (Ishikawa)', 'Causes sorted into categories (equipment, maintenance, methods, people, environment, materials) around the effect', 'Several possible causes – the team checks each and writes down what was ruled out'],
        ['Fault tree (IEC 61025)', 'The top event broken down through AND / OR gates into basic events', 'Redundant systems: what had to fail together for a blackout'],
        ['FMEA (IEC 60812)', 'Each failure mode and its effect, before it happens', 'Proactive – DP FMEA and trials, see ' + A('dpfmea.html', 'DP FMEA, Trials &amp; ASOG')]]) +
      H('Good practice with any tool (common practice)') + L([
        'Every cause on the chart needs evidence; mark “confirmed”, “ruled out” or “not yet checked”.',
        'There is often more than one cause – keep all that pass the “without which” test.',
        'Use the same names for causal factors across reports, so trends can be seen (MSC-MEPC.7/Circ.7, 5.3).']) + NOTE
    ],
    ['prove', '✅', 'Prove the fix & repeat faults', () =>
      L([
        'Prove the repair under the conditions in which it failed – the same load, temperature or sequence – not only on a bench (common practice).',
        'Test the protection, alarm or safety function involved after the repair, and record the test.',
        'Watch the trend for some days after: current, temperature, insulation resistance.',
        'ISM Code 10.3: equipment whose sudden failure may cause a hazardous situation is identified, and stand-by arrangements and systems not in continuous use are tested regularly; these are part of the maintenance system (10.4).']) +
      H('Repeat faults (common practice)') + L([
        'A <b>repeat fault</b> is the same fault on the same equipment coming back after a repair. It means the root cause was not found.',
        'Keep a short history per item: date, symptom, finding, action – so a repeat is visible.',
        'Escalate a repeat on critical equipment to the chief engineer and the company; ask for the maker’s service engineer or class if needed.',
        'Check similar equipment: the same fault on a sister motor, panel or ship.']) + NOTE
    ],
    ['actions', '🔁', 'Corrective & preventive action, lessons learned', () =>
      L([
        'Recommendations need to address all identified causal factors to improve organisational and shipboard policies, practices and procedures (MSC-MEPC.7/Circ.7, 4.7).',
        'Completion means a report – brief or extensive – stored in a way that supports long-term trend analysis (5.1). Reports should be shared, read and acted upon (5.2).',
        'The ISM Code requires procedures for corrective action (9.2).']) +
      TB(['Action', 'What it does', 'Example (fan trips)'], [
        ['Correction', 'Fixes this occurrence', 'Replace the bearing, restart the fan'],
        ['Corrective action', 'Removes the cause so it does not recur here', 'Add the greasing job to the PMS'],
        ['Preventive action', 'Stops the same cause elsewhere', 'Update the replacement procedure; check all replaced motors and the fleet']]) +
      H('Typical ETO follow-ups (common practice)') + L([
        'PMS jobs added or intervals changed – ' + A('maintenance.html', 'Preventive Maintenance &amp; Spares') + '.',
        'Spares added to the critical spares list.',
        'Drawings and settings records corrected – ' + A('handover.html', 'Handover &amp; Documentation') + '.',
        'Procedure or checklist changed, a toolbox talk or training for the crew.',
        'A clear note in the handover so the next ETO knows the history.']) + NOTE
    ],
    ['human', '🤝', 'Human factors & just culture', () =>
      L([
        'A safety investigation does not seek to apportion blame or determine liability – it aims to prevent future casualties (MSC.255(84), 1.1).',
        'A <b>just culture</b> is an atmosphere of responsible behaviour and trust where people give safety information without fear of retribution – while a distinction is still drawn between acceptable and unacceptable behaviour (MSC-MEPC.7/Circ.7, 1.3).',
        'Barriers to reporting include fear of blame, discipline, embarrassment or legal liability, and management that discourages reports (3.1). Confidentiality and follow-up on recommendations help overcome them (3.2).',
        'IEC 62740 states that its techniques are not designed to assign responsibility or liability (publisher summary).']) +
      H('Questions that find human factors (common practice)') + L([
        'Why did the action make sense to the person at the time?',
        'Was the procedure, drawing or label clear, current and at hand?',
        'Were time pressure, fatigue, alarm flooding, noise or poor lighting involved?',
        'Was the task handed over, and was anything lost in the handover?',
        'Had a workaround become normal – resets, bypasses, “it always does that”?']) + `<p>Three real cases to practise on: ${A('accidents.html', 'Real Accidents for the ETO')}.</p>` + NOTE
    ],
    ['example', '🧩', 'Worked example – fan motor trips', () =>
      '<p>All values are an <b>example</b> to show the method.</p>' +
      H('Timeline') + TB(['When', 'What'], [
        ['Day 1, 14:10', 'Engine-room supply fan No. 2 trips on overload; reset by the watch, runs'],
        ['Day 9, 03:40', 'Trips again; reset, runs; no report'],
        ['Day 24, 11:05', 'Trips a third time; ETO called, alarm list and trip record saved'],
        ['Day 24, 11:30', 'Running current measured above the rated current; drive-end bearing rough and hot']]) +
      H('5-whys') + TB(['Why?', 'Answer', 'Evidence'], [
        ['1. Why did the fan stop?', 'The overload relay tripped', 'Trip flag, alarm list'],
        ['2. Why did it trip?', 'The motor drew high current', 'Clamp-meter reading'],
        ['3. Why the high current?', 'The drive-end bearing was dry and seizing', 'Noise, temperature, bearing found dry'],
        ['4. Why was it dry?', 'It was never greased – no greasing job in the PMS', 'PMS history: no job for this motor'],
        ['5. Why no job?', 'The motor was replaced at drydock; the replacement procedure has no step to update the PMS', 'Procedure text; drydock records']]) +
      FIG3() +
      H('Actions') + L([
        '<b>Correction:</b> replace the bearings, grease, run and prove under load.',
        '<b>Corrective:</b> add the greasing job to the PMS.',
        '<b>Preventive:</b> add a “update PMS and spares list” step to the equipment-replacement procedure; check every item replaced at drydock; share with the fleet.',
        '<b>Human factor:</b> two resets without a report – make reporting easy and explain why repeat trips matter, without blame.']) + NOTE
    ],
    ['know', '🎓', 'What the ETO should know', () =>
      L([
        'Fault-finding restores; investigation prevents.',
        'Save evidence before you reset: alarm list, trip records, fault buffers, photos, settings.',
        'Half-split and change one thing at a time.',
        'Separate immediate, underlying and root cause – a failed part or “human error” is rarely the root cause.',
        'Prove the fix under real conditions and watch for repeats.',
        'Report near misses – the IMO definition and your company’s system.',
        'Use the timeline first; 5-whys or fishbone next; a fault tree for redundant systems.',
        'Corrective action fixes it here; preventive action fixes it everywhere.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>Documents used to check the facts on this page. The IMO documents were read for this page; the IEC standards are paid documents and were checked by publisher summaries only (marked). Links open in a new tab; pages can move or change.</p>' + sourceList(SRC)
    ]
  ];
  ETO.page({
    title: 'Fault Investigation & Root Cause (Guide)', icon: '🔬', accent: '#0f766e',
    subtitle: 'How the ETO investigates a fault or near miss: when to investigate, immediate, underlying and root cause, evidence, half-split fault-finding, timeline, 5-whys, fishbone and fault tree, proving the fix, repeat faults, corrective and preventive action, just culture and a worked example.',
    refs: ['MSC-MEPC.7/Circ.7', 'MSC.255(84)', 'ISM Code 9 & 10', 'IEC 62740'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
