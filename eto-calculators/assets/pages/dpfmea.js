(function () {
  const { heading: H, stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const NOTE = '<p>General guidance for the ETO. Points marked <b>TL</b> come from Türk Loydu’s DP chapter and <b>JDP</b> from the joint OCIMF / IMCA / MTS document. Points marked <b>search only</b> were read in web search results, not in the document itself. The vessel’s own DP FMEA, trials programme, ASOG and class rules always govern.</p>';
  const TL = '<b>TL</b>', JD = '<b>JDP</b>', SO = '<b>search only</b>';
  const I = 'https://www.imca-int.com/resources/';
  const SRC = [
    ['Türk Loydu – Chapter 22, Dynamic Positioning Systems (January 2018): definitions (1.D), consequence analysis (2.B.4.2.4), operational requirements (2.C), surveys, testing and DPVAD (Section 3). An older edition – check your own class', 'https://www.turkloydu.org/pdf-files/turk-loydu-kurallari/cilt-c/chapter-22-dynamic-positioning-systems-2018-JAN.pdf'],
    ['OCIMF / IMCA / MTS – JDP01, Unified Approach to the Verification, Validation and Assurance of DP Systems, Rev 1: 2.8 (proving trials), 3.4 (hidden failures), 4.3 (gap analysis tools), 5.1 (why periodic tests are needed), Appendix E', 'https://www.imca-int.com/media/ambdgyl1/jdp01-unified-approach-to-the-verification-validation-and-assurance-of-dp-systems-rev1.pdf'],
    ['IMCA – Clarification of test requirements for DP annual trials programmes (annual, rolling and planned-maintenance tests; independent witness)', I + 'technical-library/imca-clarification-of-test-requirements-for-dp-annual-trials-programmes/'],
    ['IMCA N 1618 – ASOG, the decision support tool you need', I + 'technical-library/asog-the-decision-support-tool-you-need/'],
    ['IMCA DPE 04/23 – Follow the ASOG, it’s there for a reason (generator put back too early)', I + 'dp/dp-incidents/follow-the-asog-it-s-there-for-a-reason/'],
    ['IMCA – You’ve got the ASOG, so now you’ve got to follow it (thruster stopped for a pump job)', I + 'dp/dp-incidents/you-ve-got-the-asog-so-now-you-ve-got-to-follow-it/'],
    ['IMCA DPE 02/24 – Know your vessel capabilities and when to stop', I + 'dp/dp-incidents/know-your-vessel-capabilities-and-when-to-stop/'],
    ['IMCA DPE 03/26 – DP drill scenario, consequence analysis class DP2 and DP3', I + 'dp/dp-incidents/dpe-0326-dp-drill-scenario-consequence-analysis-class-dp2-dp3/'],
    ['MTS – DP Operations Guidance, Part 2 Appendix 1 (MODU), Rev 3: ASOG colours. Search only, the site could not be opened from here', 'https://dynamic-positioning.com/wp-content/uploads/2025/05/DP-OPERATIONS-GUIDANCE-PART-2-APP-1-Rev3-Apr21-MODU.pdf'],
    ['IMCA Information Note 1683 (July 2024) – Non-compliance with M 190, categorisation and recording of findings (A, B and C)', 'https://imcaweb.blob.core.windows.net/wp-uploads/2024/07/IMCA-InformationNote-1683-66826066105fe.pdf'],
    ['IMCA M 190 – Code of practice for developing and conducting DP annual trials programmes. Named here as further reading; members’ document, not read for this page', I + 'technical-library/document/a216b95b-c55b-ee11-8def-6045bdd2cf5f/']];

  // ---------- life of the FMEA ----------
  const F1 = () => { const D = ETO.D;
    return ETO.fig({ id: 'dfl', title: 'FMEA and trials through the vessel’s life (tap a box)', w: 860, h: 300, minw: 680,
      svg: D.box(20, 40, 170, 60, 'DP FMEA', 'analysis on paper', 'fm') + D.pa('190,70 228,70') + D.box(230, 40, 170, 60, 'Proving trials', 'is the paper right?', 'pt') + D.pa('400,70 438,70') +
        D.box(440, 40, 170, 60, 'Annual trials', 'is it still right?', 'at') + D.pa('610,70 648,70') + D.box(650, 40, 190, 60, '5-yearly trials', 'complete test', 'fy') +
        D.pa('780,40 780,16 525,16 525,38') + D.t(652, 11, 'next five years', 'bs') +
        D.box(440, 160, 170, 60, 'Findings', 'A · B · C', 'fi') + D.pa('525,100 525,158') +
        D.box(650, 160, 190, 60, 'Change or repair', 'settings, software, cables', 'mc') + D.box(230, 160, 170, 60, 'Correct & re-test', 'with evidence', 'cr') +
        D.pa('440,190 402,190') + D.w('745,220 745,262 105,262') + D.pa('315,220 315,262 105,262 105,102') + D.dot(315, 262) + D.t(210, 282, 'update the FMEA and drawings', 'bs'), keys: {
        fm: ['DP FMEA', 'Looks at every system in enough detail to show that no single failure loses position or heading, and what the worst-case failure is. Required for DP 2 and DP 3 (TL).'],
        pt: ['FMEA proving trials', 'Real tests that confirm the FMEA. Done at the initial survey (TL).'],
        at: ['Annual trials', 'Within three months before or after the anniversary date (TL). They look for redundancy that has been lost without anybody noticing.'],
        fy: ['Five-yearly', 'A complete test at intervals not longer than five years (TL).'],
        fi: ['Findings', 'Graded A, B or C and followed to the end.'], cr: ['Correct and re-test', 'A repair is closed by a test, not by a signature.'],
        mc: ['Change or repair', 'Any significant repair or alteration needs a survey and the necessary tests (TL). It also changes the FMEA.'] } }); };
  // ---------- consequence analysis ----------
  const F2 = () => { const D = ETO.D;
    const bar = (x, h, fill, dash) => `<rect x="${x}" y="${250 - h}" width="90" height="${h}" rx="4" fill="${fill}" stroke="var(--ink-2)" stroke-width="1.8" ${dash ? 'stroke-dasharray="5 4"' : ''}/>`;
    const need = (h, c) => `<path d="M90 ${250 - h}H560" stroke="${c}" stroke-width="2.6" stroke-dasharray="7 4"/>`;
    const ok = 'color-mix(in srgb,#16a34a 30%,var(--card))', off = 'color-mix(in srgb,var(--mut) 16%,var(--card))';
    const s = `<path d="M80 30V250H570" fill="none" stroke="var(--ink-2)" stroke-width="2"/>` + D.t(66, 24, 'thrust', 'bs', 'start') +
      D.hs('all', bar(140, 180, ok)) + D.t(185, 270, 'all thrusters', 'lb') + D.hs('wcf', bar(360, 180, off, 1) + bar(360, 90, ok)) + D.t(405, 270, 'after worst-case failure', 'lb') + D.t(405, 100, 'lost', 'bs') +
      `<g data-v="a">` + need(55, '#2563eb') + D.t(570, 199, 'thrust needed now', 'lb', 'start') + D.box(620, 60, 220, 60, 'No alarm', 'safe after the failure', 'an') + `</g>` +
      `<g data-v="b">` + need(125, '#dc2626') + D.t(570, 129, 'thrust needed now', 'warn', 'start') + D.box(620, 30, 220, 60, 'Consequence alarm', 'nothing has failed yet', 'an', '', 'red') + `</g>` +
      `<g data-v="c">` + need(125, '#dc2626') + D.t(570, 129, 'thrust needed now', 'warn', 'start') + `<path d="M172 60l26 26M198 60l-26 26" stroke="#dc2626" stroke-width="3.4" stroke-linecap="round"/>` + D.box(620, 30, 220, 60, 'Drift-off', 'not enough thrust left', 'an', '', 'red') + `</g>`;
    return ETO.fig({ id: 'dca', title: 'What the consequence analysis compares (example values)', w: 860, h: 286, minw: 680, svg: s, steps: [
      { t: 'Calm weather', d: 'The thrust needed is below what would be left after the worst-case failure. If that failure comes, the vessel stays in position.', show: ['a'] },
      { t: 'Weather goes up', d: 'All thrusters work and the vessel is in position, but the remaining thrust after a failure would be too small. The DP gives a consequence alarm. This is the time to stop the job.', show: ['b'] },
      { t: 'The failure comes', d: 'If the alarm was ignored, the worst-case failure now causes a drift-off.', show: ['c'] }], keys: {
      all: ['All thrusters', 'What the vessel can do while everything works.'], wcf: ['After the worst-case failure', 'What is left when the largest redundancy group is lost.'], an: ['Result', 'What the DP tells the DPO.'] } }); };
  // ---------- follow the ASOG ----------
  const F3 = () => { const D = ETO.D; const G = [[120, 'G1', 'a', 'g1'], [280, 'G2', 'a', 'g2'], [540, 'G3', 'b', 'g3'], [700, 'G4', 'b', 'g4']];
    const st = (c, a, b) => `<rect x="300" y="236" width="230" height="46" rx="9" fill="color-mix(in srgb,${c} 24%,var(--card))" stroke="${c}" stroke-width="2.4"/>` + D.t(415, 256, a, 'bl') + D.t(415, 273, b, 'bs');
    const s = G.map(([x, n, b, p]) => D.gen(x, 40, n, 'ge', p) + D.brk(x, 59, 126, 'cb', n, p) + D.dot(x, 126)).join('') + D.bush(60, 350, 126, 'pa', 'a') + D.bush(470, 760, 126, 'sb', 'b') + D.hbrk(350, 470, 126, 'bt', 'BT') +
      D.t(200, 112, 'Port', 'lb') + D.t(620, 112, 'Starboard', 'lb') + D.t(410, 156, 'bus-tie open', 'bs') +
      [[200, 'a', 'Port thrusters'], [620, 'b', 'Starboard thrusters']].map(([x, p, n]) => D.dot(x, 126) + D.w(`${x},126 ${x},172`, p) + D.box(x - 85, 172, 170, 40, n, '', 'th', p)).join('') +
      `<g data-v="a">` + st('#16a34a', 'GREEN', 'normal operation') + `</g><g data-v="b">` + st('#eab308', 'YELLOW', 'ROV recalled, vessel moves away') + `</g>` +
      `<g data-v="c">` + st('#eab308', 'YELLOW', 'still inside the 500 m zone') + D.t(330, 80, 'reconnected too early', 'warn', 'start') + `</g>` +
      `<g data-v="d">` + st('#dc2626', 'Port board blacked out', 'the worst-case failure has happened') + `<path d="M190 118l20 18M210 118l-20 18" stroke="#dc2626" stroke-width="3.4" stroke-linecap="round"/></g>`;
    return ETO.fig({ id: 'dfa', title: 'Follow the ASOG – a real event, simplified from IMCA DPE 04/23', w: 860, h: 296, minw: 700, svg: s, steps: [
      { t: 'ROV work beside a platform', d: 'Split bus, two generators on each switchboard. This is the vessel’s critical activity mode.', live: ['a', 'b', 'g1', 'g2', 'g3', 'g4'], open: ['BT'], show: ['a'] },
      { t: 'G2 trips', d: 'The other port generator takes the load and the vessel stays in position. The ASOG says yellow: the ROV returns to its cage and the vessel starts to move away. So far everything is right.', live: ['a', 'b', 'g1', 'g3', 'g4'], open: ['BT', 'G2'], show: ['b'] },
      { t: 'G2 is reconnected', d: 'The technical staff think they have found the fault and put the generator back. The ASOG said no machinery was to be put back before the vessel was in a safe position.', live: ['a', 'b', 'g1', 'g2', 'g3', 'g4'], open: ['BT'], show: ['c'] },
      { t: 'Port side blacks out', d: 'The faulty generator causes a voltage spike and the whole port switchboard is lost, inside the 500 m zone. The starboard side is all that is left.', live: ['b', 'g3', 'g4'], open: ['BT', 'G1', 'G2'], show: ['d'] }], keys: {
      ge: ['Generators', 'Two on each side.'], cb: ['Generator breaker', 'Putting it back is a decision for the bridge as well as the engine room.'], pa: ['Port switchboard', 'Port redundancy group.'], sb: ['Starboard switchboard', 'Starboard redundancy group. Not affected, because the bus-tie was open.'], bt: ['Bus-tie', 'Open in this mode.'], th: ['Thrusters', 'Each group feeds its own.'] } }); };

  const S = [
    ['overview', '📑', 'How it fits together', () =>
      `<p>DP 2 and DP 3 are a promise: one failure will not lose position. Four things keep that promise true.</p>` + TB(['Tool', 'Question it answers', 'Who uses it'], [
        ['DP FMEA', 'What happens when each part fails, and what is the worst case?', 'Designer, class, owner, crew'],
        ['DP trials', 'Is the FMEA true, today, on this vessel?', 'Witness, crew. The ETO does many of the tests'],
        ['Consequence analysis', 'If the worst case came now, in this weather, would we stay?', 'DPO, all the time'],
        ['ASOG', 'What do we do when something changes?', 'Everybody on watch']]) + F1() +
      H('Papers to know') + L([
        '<b>DPVAD</b>, the DP Verification Acceptance Document: issued by the flag State or its recognised organisation, for not more than five years. It lapses if the DP system is altered significantly without approval, or if the vessel changes flag (' + TL + ').',
        'The DP operations manual holds the checklists, operating instructions, annual and five-yearly tests, blackout recovery procedure, list of critical components, operating modes, ASOG and capability plots (' + TL + ').',
        'The FMEA and the proving trials report stay on board, and the FMEA must be kept up to date (' + TL + ').']) +
      `<p>Related guides: ${A('dpsystem.html', 'Dynamic Positioning – DP')}, ${A('dppower.html', 'DP Power, Thrusters &amp; Redundancy')}, ${A('dpsensors.html', 'DP Sensors &amp; Position Reference Systems')}, ${A('faultrca.html', 'Fault Investigation &amp; Root Cause')}.</p>` + NOTE
    ],
    ['fmea', '🔎', 'Reading the DP FMEA', () =>
      `<p>Failure Modes and Effects Analysis. For every part: how can it fail, what happens to its own system, what happens to the vessel, how is it noticed, and what protects against it?</p>` +
      H('Example line (made up)') + TB(['Part', 'Failure', 'Effect here', 'Effect on DP', 'How it is noticed', 'Test'], [
        ['24 V DC supply, port group', 'Short circuit or loss', 'Port generator controls go to battery', 'None while the battery lasts. Port group lost after that', 'Low-voltage and charger alarms', 'Open the charger input. Check the alarm and the battery time']]) +
      H('What counts as one failure') + TB(['Class', 'Single failures to survive (' + TL + ')'], [
        ['DP 1', 'None. Position may be lost'],
        ['DP 2', 'Any active component: generator, thruster, switchboard, network, remote-controlled valve. Also cables, pipes and manual valves if they are not properly protected'],
        ['DP 3', 'All of these, any static component, and everything in one compartment lost by fire or flooding'],
        ['DP 2 and DP 3', 'One wrong action by a person, if it is reasonably likely']]) +
      H('What the ETO should find in it') + L([
        'The redundancy groups, and the <b>worst-case failure</b> of your vessel in one sentence.',
        'The set-up it was written for: bus-ties, generators, valves, supplies. Any other set-up is <b>not analysed</b>.',
        'All common points and cross-connections between groups, and what protects them.',
        'Hidden failures and the tests that reveal them.',
        'Where the drawing and the vessel do not agree. Report every difference.']) +
      '<p>A good FMEA document is still only a document. Even a high score in the MTS gap analysis tools does not prove that the vessel is fault tolerant (' + JD + ').</p>' + NOTE
    ],
    ['trials', '🧪', 'Proving, annual & 5-yearly trials', () =>
      TB(['Trial', 'When (' + TL + ')', 'Purpose'], [
        ['FMEA proving trials', 'Initial survey, DP 2 and DP 3', 'Complete test of all systems, and position keeping after single failures'],
        ['Annual', 'Within 3 months before or after the anniversary date', 'Important systems tested. Confirms the FMEA and the operations manual'],
        ['Periodical', 'Not more than 5 years apart', 'Complete test as at the initial survey'],
        ['After a defect, accident, important repair or alteration', 'Each time', 'Survey, general or partial, with the necessary tests']]) +
      H('What may be in an annual programme (IMCA)') + TB(['Type of test', 'Meaning'], [
        ['Annual tests', 'Done every year, in a single period, with an independent witness'],
        ['Rolling tests', 'Chosen parts that do not need a yearly test, all done within five years. For example the many failure points inside one thruster drive'],
        ['Planned maintenance or survey records', 'May replace a test only under strict conditions, with a test sheet that names the evidence']]) +
      L(['Doing 20 % of the whole programme each year is <b>not</b> compliant with IMO and IMCA guidance (IMCA).',
        'The witness must be qualified and not part of the vessel’s daily operation (IMCA).']) +
      H('Findings (IMCA)') + TB(['Grade', 'Meaning'], [
        ['A – critical', 'A serious problem. Correct it before the vessel works on DP'],
        ['B – non-critical', 'Must be corrected, but no immediate threat to the vessel’s safety'],
        ['C – observation', 'May not affect safety directly, but still needs attention']]) +
      L(['Each finding must rest on evidence, and must say which code, class rule or IMO text is not met (IMCA).', 'IMCA warns against pressure on the witness to downgrade findings. A finding is a chance to improve, not a criticism.']) + NOTE
    ],
    ['eto', '👷', 'The ETO’s part in trials', () =>
      `<p>Common practice, except where marked. The trials programme and the witness decide the real method for each test.</p>` +
      H('Weeks before') + L([
        'Read last year’s report. Are all findings closed, with proof?',
        'UPS discharge tests done. Battery age and results ready.',
        'Protection settings and software versions recorded and <b>compared with the approved list</b>. JDP01 asks for this before proving trials: DP, PMS, relays, governors, AVRs, thruster drives and thruster control.',
        'Parameter back-ups made of drives, PLCs, PMS and DP.',
        'Test sets calibrated: secondary injection, insulation tester, meters.']) +
      H('Typical electrical tests') + TB(['Test', 'What must be seen'], [
        ['Trip one generator at load', 'Load is reduced or shared, no second trip, standby set starts'],
        ['Lose one switchboard section', 'Only that group is lost. Position held'],
        ['Fail each UPS and 24 V supply', 'Only the units listed in the FMEA go out. Alarm given. Battery carries the load'],
        ['Fail one DP computer, one network', 'Smooth change to the other. Alarm given'],
        ['Fail thruster command and feedback signals', 'No extra thrust and no wrong direction. Alarm given'],
        ['Break the emergency-stop loop', 'Loop alarm. The thruster behaves as the FMEA says'],
        ['Fail each sensor and reference', 'Rejected or alarmed. Position stable'],
        ['Blackout and recovery', 'Sequence and time as in the procedure']]) +
      H('During the test') + L([
        'One leader, one plan, and radio contact with the bridge at every step.',
        'Say the expected result <b>before</b> the test. If you cannot, the FMEA has not been understood yet.',
        'Fail the real thing where it is safe: pull the supply, not only a simulation on the screen.',
        'Look for what else changed. An unexpected alarm in the other group is a finding.',
        'Put everything back, check it with a second person, and log it: breakers, links, simulated signals, inhibited alarms.']) + NOTE
    ],
    ['consequence', '📈', 'Consequence analysis & capability', () =>
      `<p>A software function on DP 2 and DP 3. It checks all the time whether the vessel would stay in position if the worst-case failure happened <b>now</b> (${TL}).</p>` + F2() +
      H('Know this') + L([
        'The alarm comes while everything still works. That is its value: there is time to stop.',
        'DP 2 or DP 3 work should end when the vessel could no longer hold position after the single failure. Think also about worsening weather and the time needed to stop (' + TL + ').',
        'For work that takes long to stop, the function must be able to simulate the remaining thrust and power for weather typed in by hand (' + TL + ').',
        'Capability plots show the limits with everything working, and after the worst-case failure (' + TL + ').',
        'It is only as good as its inputs. A generator that cannot give full power, or a battery with a wrong state of charge, makes the answer too hopeful.']) +
      H('IMCA’s drill') + L([
        'In a safe place, on full auto DP, deselect thrusters step by step until the alarm comes, wait 3–4 minutes, then remove one more and watch position and heading.',
        'Do the same with generators.',
        'Afterwards ask: is this alarm in our ASOG? Is anyone cancelling it out of habit? What did we see in the engine control room?']) + NOTE
    ],
    ['asog', '🚦', 'ASOG, CAM & alert status', () =>
      `<p><b>Activity Specific Operating Guidelines</b>: a table of operational, environmental and equipment limits for <b>this job at this place</b>, with the action for each. Drilling units call it WSOG and shuttle tankers FSOG (IMCA).</p>` +
      TB(['Status', 'Meaning (' + SO + ')', 'Typical action'], [
        ['🟢 Green – normal', 'All conditions in the green column are met. DP work may start and continue only like this', 'Work'],
        ['🔵 Blue – advisory', 'Position keeping is not in direct danger, but something happened that could grow', 'Tell everybody, assess the risk, decide'],
        ['🟡 Yellow – reduced or actionable', 'Position is still held, but redundancy is lost', 'Stop the job safely and get ready to leave'],
        ['🔴 Red – emergency', 'Position is lost, or about to be lost', 'Emergency disconnect or leave at once']]) +
      H('CAM and TAM') + L([
        '<b>Critical Activity Mode (CAM)</b>: the set-up in which the vessel tolerates faults best. Used when a loss of position could cause serious harm.',
        '<b>Task Appropriate Mode (TAM)</b>: another set-up, accepted by a risk assessment for a job where a loss of position has smaller consequences.',
        'Both are lists: bus-ties, generators, transformers, thrusters, references, sensors, UPS. The ETO helps to set them and to check them.']) +
      H('Rules that make it work (IMCA)') + L([
        'Master, Chief Engineer and key DP people help to write it. It is signed, also by the charterer, and kept at every control station.',
        'Loss or failure of <b>any</b> DP-related equipment should trigger yellow, and everybody is told.',
        'No blame for calling it. The person on watch must feel free to stop the job.']) +
      H('Electrical items to look for in yours') + L([
        'Bus-tie position and number of generators. Loss of one.', 'UPS on battery, or any UPS alarm.', 'Earth fault on a DP supply.', 'Thruster, drive or cooling pump not available.', 'DP network or computer lost.', 'Consequence alarm.', 'When a tripped machine may be <b>put back</b>.']) + NOTE
    ],
    ['events', '📚', 'Real events', () =>
      `<p>From IMCA’s published DP event bulletins. The vessels are not named.</p>` +
      H('Generator put back too early') + F3() + L(['<b>For the ETO:</b> “I found the fault” is not enough. Ask what the ASOG says about putting machinery back, tell the bridge, and wait until the vessel is safe.']) +
      H('A small pump job') + L([
        'A drilling unit was working inside a platform’s 500 m zone. The cooling pump of thruster 1 was noisy, so the engineers asked the DPO to stop that thruster for a check.',
        'About half an hour later the starboard side blacked out and thrusters 2 and 3 were lost. A faulty generator control module had sent a wrong signal to the AVR, and both sets on that side were affected.',
        'The unit was held on <b>one</b> thruster while the crew disconnected.',
        '<b>Lesson:</b> stopping thruster 1 had already removed the redundancy. The ASOG called for the work to stop and the unit to leave, but nobody told all parties.']) +
      H('Working above the limit') + L([
        'A supply vessel lay beside a pipelay vessel in gusts of about 40 knots. Its thrusters were at 77 % and the master had complained about the other vessel’s thruster wash.',
        'One thruster failed. The vessel was pushed off and a container was dragged overboard with the load still on the hook.',
        '<b>Lesson:</b> the alarms had shown that the limits were exceeded, there was no ASOG for work beside another vessel, and nobody stopped the job.']) + NOTE
    ],
    ['sources', '🔗', 'Sources', () => sourceList(SRC) + '<p>MSC.1/Circ.1580 itself was not read for this page. Its points are taken from the documents above.</p>' + NOTE]
  ];
  ETO.page({
    title: 'DP FMEA, Trials & ASOG (Guide)', icon: '📑', accent: '#7c3aed',
    subtitle: 'How to read the DP FMEA, proving, annual and five-yearly trials, the ETO’s part in the tests, consequence analysis, ASOG, CAM and TAM, alert status and real events.',
    refs: ['Türk Loydu Ch. 22 (DP)', 'OCIMF / IMCA / MTS JDP01', 'IMCA M 190 / M 166', 'IMCA N 1618 (ASOG)', 'MSC.1/Circ.1580'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
