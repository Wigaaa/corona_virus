(function () {
  const { heading: H, stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const NOTE = '<p>General guidance for all DP vessels. The vessel’s DP FMEA, operations manual, ASOG / WSOG, maker documentation and class rules always govern.</p>';

  const SRC = [
    ['Türk Loydu – Chapter 22, Dynamic Positioning Systems (January 2018): definitions, class notations and system arrangement (Section 1.D–E, Section 2.A–B, Table 2.1). An older edition – check your own class', 'https://www.turkloydu.org/pdf-files/turk-loydu-kurallari/cilt-c/chapter-22-dynamic-positioning-systems-2018-JAN.pdf'],
    ['OCIMF / IMCA / MTS – JDP01, Unified Approach to the Verification, Validation and Assurance of DP Systems, Rev 1, Section 5 (drift-off, drive-off, force-off)', 'https://www.imca-int.com/media/ambdgyl1/jdp01-unified-approach-to-the-verification-validation-and-assurance-of-dp-systems-rev1.pdf'],
    ['IMCA DPE 04/18 – Position reference systems, a timely reminder (which IMO guideline applies to which vessel)', 'https://www.imca-int.com/resources/dp/dp-incidents/position-reference-systems-a-timely-reminder/'],
    ['IMCA DPE 03/23 – Important PRS considerations when operating close to an asset that is not rigidly fixed to the seabed (follow-target mode)', 'https://www.imca-int.com/resources/dp/dp-incidents/important-prs-considerations-when-operating-close-to-an-asset-that-is-not-rigidly-fixed-to-the-seabed/'],
    ['IMCA – DP event bulletins (free to read)', 'https://www.imca-int.com/resources/dp/dp-incidents/']];
  const MORE = `<p>The DP guides: ${A('dpcontrol.html', 'DP Control System, Networks &amp; UPS')}, ${A('dpsensors.html', 'DP Sensors &amp; Position Reference Systems')}, ${A('dppower.html', 'DP Power, Thrusters &amp; Redundancy')}, ${A('dpfmea.html', 'DP FMEA, Trials &amp; ASOG')}.</p>`;

  const NF1 = () => { const D = ETO.D; return ETO.fig({ id: 'dov', title: 'DP control loop – measure, calculate, act (typical)', w: 860, h: 350, minw: 680,
  svg: D.box(250, 10, 160, 40, 'Set-point', 'DPO console', 'sp') + D.pa('330,50 330,74') +
    D.box(700, 10, 140, 40, 'Power plant', 'PMS', 'pw') + D.pa('770,50 770,74') +
    D.box(20, 76, 160, 70, 'Measure', 'refs · gyro · MRU · wind', 'ms') + D.pa('180,111 238,111') +
    D.box(240, 76, 180, 70, 'Calculate', 'model · Kalman filter', 'ca') + D.pa('420,111 478,111') +
    D.box(480, 76, 160, 70, 'Allocate', 'thrust allocation', 'al') + D.pa('640,111 698,111') +
    D.box(700, 76, 140, 70, 'Thrusters', 'propellers · rudders', 'th') +
    D.pa('770,146 770,240 562,240') + D.box(360, 210, 200, 60, 'Vessel', 'position & heading', 'vs') + D.pa('360,240 100,240 100,148') +
    D.t(230, 232, 'measured again', 'bs') + D.t(660, 232, 'forces & moment', 'bs') +
    D.box(360, 300, 200, 40, 'Wind · waves · current', '', 'env') + D.pa('460,300 460,272'),
  keys: {
    sp: ['Set-point', 'Position and heading (or a track) chosen by the DPO.'],
    pw: ['Power plant & PMS', 'Must always supply enough power for the thrusters – power and DP are one system.'],
    ms: ['Measure', 'Position references (DGNSS, acoustics, laser, radar, taut wire), heading (gyros), motion (MRU) and wind sensors.'],
    ca: ['Calculate', 'DP controller with a mathematical vessel model (Kalman filter): estimates position, velocity and the unknown “current” force; wind is fed forward.'],
    al: ['Allocate', 'Thrust allocation distributes the required force and moment among thrusters, propellers and rudders.'],
    th: ['Thrusters', 'Act on the vessel – see the Thrusters guide for the readiness chain.'],
    vs: ['Vessel', 'Its new position and heading are measured again – a closed loop.'],
    env: ['Environment', 'Wind, waves and current push the vessel; the DP counters them. Wind is measured and fed forward.'] } }); };
  const NF2 = () => { const D = ETO.D; const grp = (o, g) => `<rect x="${20 + o}" y="94" width="390" height="226" rx="12" fill="none" stroke="var(--mut)" stroke-dasharray="6 4"/>` + D.t(236 + o, 112, 'REDUNDANCY GROUP ' + g, 'zn', 'start') +
  D.box(40 + o, 124, 150, 50, 'DP controller ' + g, '', 'ctl') + D.box(40 + o, 194, 150, 50, 'I/O ' + g, 'sensors · refs', 'io') +
  D.box(230 + o, 124, 160, 50, 'Thrusters ' + g, 'control systems', 'thr') + D.box(230 + o, 194, 100, 50, 'UPS ' + g, '≥ 30 min', 'ups') +
  D.w(`${280 + o},244 ${280 + o},280`) + D.dot(280 + o, 280) + D.w(`${370 + o},174 ${370 + o},280`) + D.dot(370 + o, 280) +
  D.w(`${230 + o},219 ${190 + o},219`) + D.dot(210 + o, 219) + D.w(`${210 + o},219 ${210 + o},149 ${190 + o},149`) +
  D.w(`${100 + o},124 ${100 + o},66`) + D.dot(100 + o, 66) + D.w(`${130 + o},124 ${130 + o},80`) + D.dot(130 + o, 80) +
  D.w(`${115 + o},174 ${115 + o},194`);
return ETO.fig({ id: 'dar', title: 'DP architecture – everything split into redundancy groups (typical DP2)', w: 860, h: 348, minw: 680,
  svg: D.hs('net', `<polyline class="w dsh" points="40,66 820,66"/><polyline class="w dsh" points="40,80 820,80"/>`) + D.t(36, 60, 'DP networks A and B', 'bs', 'start') + D.t(826, 70, 'A', 'bs', 'start') + D.t(826, 84, 'B', 'bs', 'start') +
    D.box(330, 8, 200, 44, 'Operator stations', 'bridge consoles', 'os') + D.w('400,52 400,66') + D.dot(400, 66) + D.w('460,52 460,80') + D.dot(460, 80) +
    D.box(560, 8, 180, 44, 'Back-up DP station', 'DP3 – other fire zone', 'bk') + D.w('630,52 630,66') + D.dot(630, 66) + D.w('690,52 690,80') + D.dot(690, 80) + D.box(762, 8, 70, 44, 'UPS C', 'sensors', 'bu') + D.w('740,30 762,30') +
    grp(0, 'A') + grp(430, 'B') +
    D.bush(40, 390, 280, 'swa', '', '') + D.bush(470, 820, 280, 'swb', '', '') + D.hbrk(390, 470, 280, 'bt') + D.t(430, 338, 'bus-tie', 'bs') +
    D.t(215, 306, 'switchboard section A – generators', 'bs') + D.t(645, 306, 'switchboard section B – generators', 'bs'),
  keys: {
    net: ['DP network A / B', 'Dual network linking controllers, consoles, I/O and thruster interfaces. A failed switch or cable on one network must not stop DP.'],
    os: ['Operator stations', 'DPO interface – modes, set-points, alarms; two or more on the bridge. An independent joystick (IJS) with auto-heading is required as the fallback, independent of the DP computers.'],
    bk: ['Back-up DP station (DP3)', 'Separate DP control in another fire zone (A60) – used if the main bridge is lost. The change-over is made by hand at the back-up station. Connected to both networks.'],
    bu: ['Back-up station UPS and sensors', 'The back-up station has its own UPS and its own sensor / reference connections, so the loss of the main bridge area does not take them with it.'],
    ctl: ['DP controllers', 'DP1 one, DP2 two, DP3 two or more plus a separate back-up.'],
    io: ['I/O and serial interfaces', 'Sensor and reference inputs, thruster commands / feedback – split per redundancy group.'],
    thr: ['Thrusters of the group', 'Each thruster belongs to one redundancy group – power, auxiliaries and control follow the same split.'],
    ups: ['UPS per group', 'Powers the group’s controller, I/O, sensors and references (≥ 30 min). A shared UPS or shared 24 V DC would be a hidden common point.'],
    swa: ['Switchboard section A', 'Generators and thrusters of group A. Cables of different groups run on separate routes; on DP3 in different fire / flood zones.'],
    swb: ['Switchboard section B', 'Generators and thrusters of group B.'],
    bt: ['Bus-tie breaker', 'Open bus: groups fully independent. Closed bus: needs proven protection against fault propagation – see the DP Power, Thrusters & Redundancy guide.'] } }); };
  const NF7 = () => { const D = ETO.D; const hull = (dx, c) => `<g transform="translate(${dx} 0)"><path d="M280 125H550Q600 140 612 160Q600 180 550 195H280Z" fill="${c}" stroke="var(--ink-2)" stroke-width="2"/></g>`;
const RA = pts => `<polyline class="ar" style="color:#dc2626;stroke:#dc2626;stroke-width:3.4" points="${pts}" marker-end="url(#ah)"/>`;
return ETO.fig({ id: 'ddo', title: 'Drift-off, drive-off and force-off – top view (typical)', w: 860, h: 300, minw: 680,
  svg: `<g fill="none" stroke="var(--mut)" stroke-width="1.6" stroke-dasharray="5 4"><path d="M280 125H550Q600 140 612 160Q600 180 550 195H280Z"/></g>` +
    `<path d="M430 148v24M418 160h24" stroke="var(--mut)" stroke-width="2"/>` + D.t(430, 112, 'set-point', 'bs') + D.t(60, 46, 'wind · waves · current', 'bs', 'start') +
    `<g data-v="d">` + D.pa('60,60 200,60', 'c3') + D.pa('60,260 200,260', 'c3') + hull(130, 'color-mix(in srgb,#dc2626 12%,var(--card))') + D.pa('752,160 830,160', 'c3') + D.t(430, 240, 'no thrust – the vessel drifts with wind and current', 'warn') + `</g>` +
    `<g data-v="v">` + D.pa('60,60 200,60', 'c3') + D.pa('60,260 200,260', 'c3') + hull(-110, 'color-mix(in srgb,#dc2626 12%,var(--card))') + RA('150,160 90,160') + D.t(430, 240, 'thrusters push the vessel away – wrong reference or thruster at full thrust', 'warn') + `</g>` +
    `<g data-v="f">` + `<g style="stroke-width:5">` + D.pa('40,60 220,60', 'c3') + D.pa('40,260 220,260', 'c3') + `</g>` + hull(90, 'color-mix(in srgb,#f59e0b 16%,var(--card))') + D.pa('380,160 340,160', 'c1') + D.t(430, 240, 'weather exceeds the thruster capability', 'warn') + `</g>`,
  steps: [
    { t: 'Drift-off', d: 'Loss of thrust; the vessel drifts with wind and current – e.g. blackout or thrusters lost. Secure power first.', show: ['d'] },
    { t: 'Drive-off', d: 'Thrusters push the vessel away – e.g. a wrong position reference or a thruster failing to full thrust. Fast reaction: deselect the reference / emergency-stop the thruster.', show: ['v'] },
    { t: 'Force-off', d: 'Environmental forces exceed the thruster capability. The consequence analysis and capability plots warn before this happens.', show: ['f'] }] }); };
  const S = [
    ['overview', '🛰️', 'DP overview', () =>
      ETO.promoDP('PRACTISE') + `<p><b>Dynamic Positioning (DP)</b> keeps a vessel at a fixed position and heading (or on a planned track) using only its own thrusters and propellers. A computer compares the measured position and heading with the set-point, calculates the forces needed against wind, waves and current, and commands the thrusters.</p>` +
      H('How it works') + L([
        '<b>Measure</b>: position reference systems (DGNSS, acoustics, laser, radar, taut wire), heading (gyros), motion (MRU) and wind sensors.',
        '<b>Calculate</b>: DP controller with a mathematical vessel model (Kalman filter) estimates position, velocity and the unknown “current” force; wind is fed forward.',
        '<b>Act</b>: thrust allocation distributes the required force and moment among thrusters, propellers and rudders.',
        '<b>Power</b>: the power plant and PMS must always supply enough power for the thrusters – power and DP are one system.']) +
      MORE + H('DP equipment classes (IMO)') + TB(['Class', 'Requirement', 'Typical use'], [
        ['DP 1', 'No redundancy – loss of position may occur after a single fault', 'Low-risk operations'],
        ['DP 2', 'Redundancy of active components – no single fault of an active component (generator, thruster, switchboard, controller, remote-controlled valve…) causes loss of position', 'Supply, ROV, construction, drilling support'],
        ['DP 3', 'As DP 2, plus loss of any one compartment by fire or flood (A60 / watertight separation) must not cause loss of position', 'Drilling, diving, high-risk work close to installations']]) +
      H('Rules & guidance') + L([
        '<b>IMO MSC.1/Circ.1580</b> – guidelines for vessels and units with DP systems. The earlier <b>MSC/Circ.645</b> may still apply to vessels built from 1 July 1994 to 8 June 2017, but the operational part of the new one is recommended for all (IMCA).',
        'Class notations: e.g. DNV DPS 1/2/3 (formerly DYNPOS AUT / AUTR / AUTRO), ABS DPS-1/2/3, LR DP(AM)/(AA)/(AAA), BV DYNAPOS.',
        '<b>IMCA</b> guidance (e.g. M 103 design &amp; operation, M 166 FMEA, M 190 annual trials) and <b>MTS DP Operations guidance</b>.',
        'Client / charterer requirements and the vessel’s own DP operations manual.']) +
      `<p>Related pages: ${A('thruster.html', 'Thrusters')} (calculations), ${A('plant.html', 'Power Plant &amp; Load Balance')}, ${A('pmssim.html', 'PMS / DP / Blackout Simulator')}.</p>` + NF1() + NOTE
    ],
    ['arch', '🏗️', 'System architecture', () =>
      TB(['Component', 'Function', 'Redundancy (typical)'], [
        ['DP controllers', 'Run the DP software (model, filters, thrust allocation)', 'DP1 one, DP2 two, DP3 two or more plus a separate back-up'],
        ['Operator stations (consoles)', 'DPO interface – modes, set-points, alarms', 'Two or more on the bridge'],
        ['Independent joystick (IJS)', 'Manual thruster control with auto-heading, independent of the DP computers and of their UPSs', 'Required as fallback'],
        ['Back-up DP station (DP3)', 'Separate DP control in another fire zone (A60). Always updated by its own sensors and references', 'The change-over is made by hand, at the back-up station'],
        ['DP network', 'Links controllers, consoles, I/O and thruster interfaces', 'Dual network A / B'],
        ['I/O and serial interfaces', 'Sensor and reference inputs, thruster commands / feedback', 'Split per redundancy group'],
        ['UPS', 'Power to controllers, consoles, sensors and references', 'One per redundancy group (≥ 30 min); extra UPS for the DP3 back-up'],
        ['Thruster control systems', 'Local drive / pitch / azimuth control receiving DP commands', 'Each thruster belongs to one redundancy group']]) +
      H('Key points') + L([
        'Every component is allocated to a <b>redundancy group</b> (e.g. port / starboard or A / B / C) – power supply, cables, I/O and thrusters follow the same split.',
        'Cables of different redundancy groups run on <b>separate routes</b>; on DP3 they are in different fire / flood zones.',
        'A single failure in one group must not disable the other group(s) – watch for hidden “common points” (shared UPS, shared 24 V DC, shared network switch, shared cooling water).',
        'Changes to software, I/O or wiring are made only under <b>Management of Change</b> and may require class approval and re-testing.']) + `<p>Computers, networks and UPS in detail: ${A('dpcontrol.html', 'DP Control System, Networks &amp; UPS')}.</p>` + NF2() + NOTE
    ],
    ['sensors', '📡', 'Sensors & position references', () =>
      `<p>The DP needs position references, gyros, motion sensors and wind sensors. These points decide how the vessel is set up:</p>` + L([
        'DP 2 and DP 3 need at least <b>three position references</b> available at the same time, not all based on the same principle.',
        'When the DP depends fully on a sensor signal, it must come from <b>three</b> units, so the system can reject the one that differs.',
        'Sensors and references are spread over the UPSs in the same way as the control systems they serve.',
        'Beside a moving asset, mixing absolute and relative references wrongly can drive the vessel off station.']) +
      `<p>The full guide, with drawings, checks, fault finding and real events: ${A('dpsensors.html', 'DP Sensors &amp; Position Reference Systems')}.</p>` + NOTE
    ],
    ['power', '⚡', 'Power, thrusters & redundancy', () =>
      `<p>The power plant and thrusters are split into <b>redundancy groups</b>. Losing one group must leave enough thrust to hold position until the work is stopped safely.</p>` + L([
        '<b>Open bus</b>: each group stands alone. <b>Closed bus</b>: groups share power, and protection must stop every fault that could cross the bus-tie.',
        'The <b>worst-case failure</b> decides how much thrust remains, and so the weather the vessel may work in.',
        'A thruster fault must not increase the thrust or change its direction. A thruster at full thrust causes a drive-off.',
        'Hidden failures and common points are the usual reason why redundancy does not work on the day.']) +
      `<p>The full guide, with drawings, checks, fault finding and real events: ${A('dppower.html', 'DP Power, Thrusters &amp; Redundancy')}.</p>` + NOTE
    ],
    ['modes', '🎮', 'Operating modes', () =>
      `<p>Names differ between makers. These are the usual ones.</p>` + TB(['Mode', 'What the DP controls', 'Typical use'], [
        ['Manual levers', 'Nothing. Each thruster has its own lever', 'Last fallback, close manoeuvring'],
        ['Independent joystick', 'One stick for all thrusters. Heading can be automatic', 'Fallback when the DP control system is lost'],
        ['DP joystick', 'The operator moves the vessel; the DP can hold heading, or one direction', 'Approach, leaving, moving between places'],
        ['Auto position', 'Position and heading held at the set-point', 'Drilling, diving, cargo beside an installation'],
        ['Auto track', 'Follows a line at low speed', 'Cable and pipe laying, survey, trenching'],
        ['Follow target', 'Keeps its place beside something that moves', 'ROV, FPSO, another vessel'],
        ['Weathervane / minimum power', 'Turns the bow into the weather to need less thrust', 'Shuttle tankers, long waiting'],
        ['Simulation or training', 'Nothing real moves', 'Never select it, or leave it, by mistake']]) +
      H('What the ETO should notice') + L([
        'Türk Loydu’s rules ask for the active mode to be <b>clearly displayed</b>, and for no single wrong action on a DP 2 or DP 3 panel to cause loss of position.',
        'Ask which mode the DP is in before any work. The same fault has a different effect in joystick and in auto position.',
        'When a thruster is not under DP control, find out <b>who</b> took it: local panel, lever, joystick, or a button pressed by mistake.',
        `Beside a moving asset, the mode and the references must fit together. See ${A('dpsensors.html', 'DP Sensors &amp; Position Reference Systems')}.`]) + NOTE
    ],
    ['fmea', '📑', 'FMEA, trials & ASOG', () =>
      L([
        'The <b>DP FMEA</b> says what happens when each part fails, and what the worst-case failure is.',
        '<b>Proving, annual and five-yearly trials</b> show that the FMEA is true on the real vessel.',
        'The <b>consequence analysis</b> checks all the time whether the vessel would stay in position after the worst-case failure in the present weather.',
        'The <b>ASOG</b> tells everybody what to do when equipment, weather or position changes: green, blue, yellow or red.']) +
      `<p>The full guide, with drawings, the ETO’s part in trials and real events: ${A('dpfmea.html', 'DP FMEA, Trials &amp; ASOG')}.</p>` + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'The <b>single-line diagram</b>, redundancy groups and which consumers belong to which group.',
        'The <b>DP FMEA</b>: WCF, common points, and expected effects of electrical failures.',
        'The <b>ASOG / CAM</b> and what electrical conditions change the alert status.',
        'PMS functions: blackout prevention, fast load reduction, heavy-consumer start, blackout recovery.',
        'UPS: which UPS feeds which DP equipment, battery autonomy (≥ 30 min), bypass operation and tests.',
        'Sensors and references: power supplies, interfaces, how to deselect safely and settling times.',
        'Thruster readiness chain and emergency stop circuits.',
        'Closed / open bus protection philosophy on your vessel.',
        'Software and configuration backups (DP controllers, PMS, drives) and Management of Change.',
        'Earth-fault handling on DP-critical systems – find faults quickly, but isolate only with DPO agreement.',
        'Communication: report early, report clearly, and log everything.',
        'Training: DP courses for ETOs and maker training are valued by employers and clients.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & testing', () =>
      TB(['Interval (typical)', 'Task'], [
        ['Daily / each watch', 'DP alarm list, UPS status and battery voltage, sensor and reference status and deviations, thruster drive alarms, IMD readings'],
        ['Before DP operations', 'DP checklist with the DPO: references, sensors, thrusters, power configuration, consequence analysis, joystick and emergency stop'],
        ['Weekly', 'UPS alarms / battery visual; DGNSS correction status; wind sensor check; back-up station status (DP3)'],
        ['Monthly', 'Thruster emergency stop tests (as planned), UPS battery check (voltage / internal resistance), network redundancy check'],
        ['Yearly', 'Annual DP trials, UPS autonomy (discharge) test, protection relay checks, insulation tests of DP-critical cables and motors, gyro service per maker'],
        ['After any modification', 'Update FMEA / drawings, back up configurations, test the affected functions']]) +
      L(['Keep records of all DP-related maintenance – they are checked at trials, audits and client inspections.', 'Plan maintenance outside critical activities and agree it with the DPO.']) + NOTE
    ],
    ['trouble', '🧰', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely causes', 'Checks / actions'], [
        ['Gyro, wind sensor or position reference fault', 'Many causes', 'See fault finding in ' + A('dpsensors.html', 'DP Sensors &amp; Position Reference Systems')],
        ['Thruster, generator or power limitation fault', 'Many causes', 'See fault finding in ' + A('dppower.html', 'DP Power, Thrusters &amp; Redundancy')],
        ['DP computer, operator station, network or I/O fault', 'Many causes', 'See fault finding in ' + A('dpcontrol.html', 'DP Control System, Networks &amp; UPS')],
        ['UPS on battery', 'Input supply lost, charger / rectifier fault', 'Input breaker, charger alarms, battery autonomy; inform DPO'],
        ['Consequence analysis alarm', 'Weather increased or equipment lost', 'Inform DPO; check available thrust and generators'],
        ['Earth fault on DP-related supply', 'Insulation failure', 'Locate with care, isolate only with DPO agreement and ASOG check']]) +
      H('Drift-off / drive-off') + L([
        '<b>Drift-off</b> – loss of thrust; the vessel drifts with wind and current (e.g. blackout, thrusters lost).',
        '<b>Drive-off</b> – thrusters push the vessel away (e.g. wrong reference, thruster failure to full thrust).',
        '<b>Force-off</b> – environmental forces exceed thruster capability.',
        'Electrical faults (blackout, thruster drive failures, faulty references) are common causes – fast, correct reaction and clear communication with the DPO are critical.']) + NF7() + NOTE
    ],
    ['lessons', '📚', 'DP incidents & lessons', () =>
      H('Common causes of DP incidents') + L([
        'Power generation and distribution faults (generator, governor / AVR, protection, switchboard).',
        'Thruster and drive faults.',
        'Position reference problems (DGNSS shadowing, acoustic interference, wrong offsets).',
        'Sensor faults (gyro, wind).',
        'Control system / software / network faults.',
        'Human factors: wrong configuration, work on equipment during operations, poor communication.']) +
      H('Lessons for the ETO') + L([
        'Never work on DP-related equipment without informing the DPO and checking the ASOG.',
        'Hidden failures (protection that does not work, a UPS battery that cannot carry the load) are found only by testing – do the tests.',
        'Avoid creating common points: temporary cables, shared supplies, jumpers across redundancy groups.',
        'After maintenance, test before returning to DP service.',
        'Keep configuration backups and update the FMEA after changes.',
        'Report near-misses. IMCA publishes DP event bulletins that are free to read; several are explained in the DP guides below.',
        'Stay calm in an incident: secure power first, communicate, then investigate.']) +
      H('Go deeper') + MORE + ETO.promoDP('NEXT STEP') + NOTE
    ],
    ['sources', '🔗', 'Sources', () => sourceList(SRC) + '<p>MSC.1/Circ.1580 itself was not read for this page. Points without a source are general practice.</p>' + NOTE]
  ];
  ETO.page({
    title: 'Dynamic Positioning – DP (Guide)', icon: '🛰️', accent: '#0369a1',
    subtitle: 'The starting point for DP: how it works, classes, system architecture, operating modes, what the ETO should know, maintenance, troubleshooting, drift-off and drive-off, and lessons. Four more guides cover the control system, sensors, power and FMEA.',
    refs: ['IMO MSC/Circ.645', 'MSC.1/Circ.1580', 'Türk Loydu Ch. 22 (DP)', 'OCIMF / IMCA / MTS JDP01', 'IMCA DP event bulletins'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
