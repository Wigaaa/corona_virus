(function () {
  const { stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const NOTE = '<p>Summary for orientation only. The ship’s approved drawings, fire control plan, cause-and-effect, the flag State and class rules always govern. SOLAS details differ by ship type and build date.</p>';
  const SG = (pts, p) => `<polyline class="ar dash" data-p="${p}" points="${pts}" marker-end="url(#ah)"/>`;

  // ---------- Figure 1: fire door hold-back release ----------
  const FIG1 = () => { const D = ETO.D;
    const s =
      D.box(20, 40, 140, 50, 'Supply', 'to the door holders', 'psu', 's') +
      D.w('160,65 240,65', 's') + D.hbrk(240, 320, 65, 'rel', 'r', 's') + D.t(280, 30, 'release contact', 'bs') +
      D.w('320,65 420,65', 's') +
      D.box(420, 40, 150, 50, 'Door holder', 'fail-safe hold-back', 'hold', 's') +
      D.w('570,65 600,65', 's') +
      D.box(600, 40, 140, 50, 'Fire door', 'self-closing', 'door', 'd') +
      D.box(170, 150, 220, 56, 'Control panel', 'remote release + indication', 'ctl') +
      SG('280,150 280,84', 'a') +
      D.box(600, 150, 140, 56, 'Door switch', 'door closed', 'dsw', 'i') +
      D.w('670,90 670,150', 'd') +
      SG('600,178 392,178', 'i');
    return ETO.fig({ id: 'hold', title: 'Fire door with fail-safe hold-back – remote release (simplified)', w: 760, h: 230, minw: 620, svg: s,
      steps: [
        { t: 'Held open', d: 'The door holder is energised through the closed release contact and holds the self-closing door open.', live: ['s'], open: [] },
        { t: 'Release', d: 'A fire alarm output or the release switch at the control station opens the contact. The holder loses its supply – fail-safe: loss of power also releases the door.', live: ['a'], open: ['r'] },
        { t: 'Door closes', d: 'The door closes by its own self-closing device. Passenger ship doors in main vertical zone bulkheads, galley boundaries and stairway enclosures must close against 3.5° inclination; hinged doors in 10–40 s.', live: ['a', 'd'], open: ['r'] },
        { t: 'Indicated closed', d: 'Where required (passenger ships), the control station shows whether each door is closed.', live: ['a', 'd', 'i'], open: ['r'] }],
      keys: {
        psu: ['Supply', 'Supply for the door holders. Check the drawings for where it comes from and how it is backed up.'],
        rel: ['Release contact', 'Opened by the fire alarm system or a release switch. On passenger ships the release switches have an on-off function so the system does not reset automatically.'],
        hold: ['Door holder', 'Hold-back hooks are not allowed on self-closing doors; hold-back arrangements with remote release of the fail-safe type may be used (SOLAS II-2/9.4.2.2). A common type is an electromagnetic holder.'],
        door: ['Fire door', 'Self-closing. It must be possible to open and close it from each side by one person.'],
        ctl: ['Control panel', 'On passenger ships with more than 36 passengers: remote release from the continuously manned central control station, simultaneously or in groups, and door position indication.'],
        dsw: ['Door switch', 'Gives the closed indication at the control panel.'] } }); };

  // ---------- Figure 2: ventilation shutdown layout ----------
  const FIG2 = () => { const D = ETO.D;
    const G = [[30, 'Accommodation fans', 'service spaces too', 'acc', 'Close inlets / outlets', 'from outside the space', 'dacc'],
      [100, 'Galley exhaust fans', 'also stop in the galley', 'gal', 'Galley duct dampers', 'lower + upper end', 'dgal'],
      [170, 'Cargo space fans', 'stop from a safe position', 'cgo', 'Close inlets / outlets', 'from outside the space', 'dcgo'],
      [226, 'Machinery space fans', 'separate stop', 'ms', 'Dampers, skylights', 'funnel openings', 'dms']];
    let s =
      D.box(20, 40, 170, 56, 'Fire control station', 'or other stop position', 'st1') +
      D.box(20, 220, 170, 56, 'Stop outside the', 'machinery space', 'st2') +
      SG('190,52 300,52', 'x') + `<polyline class="ar dash" points="245,52 245,192"/>` + D.dot(245, 52) + D.dot(245, 122) +
      SG('245,122 300,122', 'x') + SG('245,192 300,192', 'x') +
      SG('190,248 300,248', 'x');
    G.forEach(([y, lab, sub, k, dl, ds, dk]) => { s += D.box(300, y, 180, 44, lab, sub, k) + D.w(`480,${y + 22} 560,${y + 22}`) + D.box(560, y, 180, 44, dl, ds, dk); });
    return ETO.fig({ id: 'vent', title: 'Ventilation stops and closing appliances (simplified – tap a part)', w: 760, h: 290, minw: 620, svg: s,
      keys: {
        st1: ['Stop position', 'Power ventilation of accommodation, service and cargo spaces, control stations and machinery spaces can be stopped from an easily accessible position outside the space served, not readily cut off by a fire there (SOLAS II-2/5.2.1.2). On passenger ships with more than 36 passengers all these fans can be stopped from either of two positions as far apart as practicable.'],
        st2: ['Machinery space fan stops', 'Grouped so they can be operated from two positions, one outside the space, and entirely separate from the stops for other spaces (SOLAS II-2/5.2.2.2).'],
        acc: ['Accommodation fans', 'Stopped from outside the spaces served. See the fire control plan for which fan serves which section.'],
        gal: ['Galley exhaust', 'Cargo ships and smaller passenger ships: the exhaust fans can be shut off from within the galley (SOLAS II-2/9.7.5.2). Larger passenger ships: remote controls near the galley entrance.'],
        cgo: ['Cargo space fans', 'Stopped from a safe position outside the cargo spaces.'],
        ms: ['Machinery space fans', 'Also: stops for forced and induced draught fans, fuel oil transfer and unit pumps, lube oil service pumps, thermal oil pumps and purifiers, outside the space (SOLAS II-2/5.2.2.3) – see the ESD guide.'],
        dacc: ['Closing appliances', 'Main inlets and outlets of all ventilation systems can be closed from outside the spaces, are prominently marked and show whether open or closed (SOLAS II-2/5.2.1.1).'],
        dgal: ['Galley exhaust duct', 'Grease trap, a fire damper in the lower end and one in the upper end, and a fixed means of extinguishing a fire in the duct (SOLAS II-2/9.7.5.2).'],
        dcgo: ['Closing appliances', 'Main inlets and outlets closed from outside the space, marked and showing open or closed (SOLAS II-2/5.2.1.1). Close them before a fixed gas system is released – see the Fixed CO₂ guide.'],
        dms: ['Machinery space closures', 'Means of control for skylights, funnel openings and ventilator dampers, located outside the space (SOLAS II-2/5.2.2).'] } }); };

  const SRC = [
    ['UK MCA – MSN 1901(M), SOLAS II-2 regulations 2 to 23 in Convention form for ships built 1 July 2002 – 1 July 2012 (Annex C): regs 5, 7, 9, 14, 15', 'https://assets.publishing.service.gov.uk/government/uploads/system/uploads/attachment_data/file/1091126/Annex_C_-_MSN_1901.pdf'],
    ['UK MCA – SOLAS II-2 regulation 9, containment of fire (2002 edition)', 'https://assets.publishing.service.gov.uk/media/5a7f48cae5274a2e8ab4b3e4/Regulation_9_-_Containment_of_Fire.pdf'],
    ['IMO – Resolution MSC.550(108), amendments to SOLAS chapter II-2 (checked: no changes to the fire door and damper paragraphs used here)', 'https://wwwcdn.imo.org/localresources/en/MediaCentre/Documents/Resolution%20MSC.550(108).pdf']];

  const S = [
    ['overview', '🚪', 'Overview', () =>
      '<p>A fire is contained by closing it in and starving it of air: fire doors close, fire dampers and ventilation openings close and the fans stop. Most of these are mechanical, but the ETO looks after the door holders, release circuits, damper actuators and indication, fan stop circuits and their links to the fire alarm system.</p>' +
      L([
        'Fire alarm outputs: ' + A('firedet.html', 'Fire Detection – Ships') + '.',
        'Fuel pump and purifier stops and shutdown groups: ' + A('esd.html', 'Emergency Shutdown – ESD') + '.',
        'Watertight doors are a different system: ' + A('wtdoors.html', 'Watertight Doors') + '.',
        'Before CO₂ release the ventilation must be stopped and openings closed: ' + A('co2fixed.html', 'Fixed CO₂ Fire-Extinguishing') + '.']) + NOTE
    ],
    ['doors', '🚪', 'Fire doors', () =>
      FIG1() +
      TB(['Passenger ships – doors in main vertical zone bulkheads, galley boundaries and stairway enclosures (SOLAS II-2/9.4.1.1.5)', ''], [
        ['Closing', 'Self-closing against 3.5° inclination; hinged doors close in 10–40 s, sliding doors at 0.1–0.2 m/s'],
        ['Remote release', 'From the continuously manned central control station, all together or in groups; also individually at both sides of the door'],
        ['Release switches', 'On-off function to prevent automatic resetting'],
        ['After remote closing', 'Can be re-opened locally from both sides and then closes again automatically'],
        ['Indication', 'Whether each door is closed, at the fire door indicator panel in the central control station'],
        ['Fail-safe', 'Door closes automatically if the control system or central power supply is disrupted; a fault at one door must not affect the others'],
        ['Power-operated doors', 'Local power accumulators for at least ten operations after loss of central power; alarm 5–10 s after remote release, before the door moves, until fully closed'],
        ['Obstruction', 'A door that re-opens on contact re-opens not more than 1 m']]) +
      L([
        'Cargo ships: doors in machinery space of category A boundaries are reasonably gastight and self-closing; self-closing doors have no hold-back hooks, but fail-safe hold-back arrangements with remote release may be used (SOLAS II-2/9.4.2).',
        'Machinery spaces: means of control outside the space to close power-operated doors or actuate the release of other doors (SOLAS II-2/9.5.2.3).',
        'Passenger ship cabin doors in “B” class divisions are self-closing, with no hold-back hooks.']) + NOTE
    ],
    ['dampers', '🌬️', 'Fire dampers', () =>
      TB(['Where', 'Requirement'], [
        ['Steel ducts over 0.075 m² through “A” class bulkheads or decks', 'Fire damper: operates automatically, can also be closed manually from both sides, with an indicator showing open or closed (SOLAS II-2/9.7.3.1.2)'],
        ['Dampers behind ceilings or linings', 'Inspection door marked with the damper identification number; the number also on any remote control'],
        ['Duct through a main vertical zone division (passenger ships)', 'Fail-safe automatic closing fire damper next to the division, manual closing from each side, operating position marked in red light-reflecting colour (SOLAS II-2/9.4.1.1.9)'],
        ['Galley ventilation from a shared unit', 'Automatic fire damper in the galley duct near the unit (SOLAS II-2/9.7.2.1)'],
        ['Galley range exhaust ducts', 'Fire dampers in the lower and upper ends (SOLAS II-2/9.7.5)'],
        ['Machinery space, galley, ro-ro ducts through accommodation', 'Automatic fire dampers close to the boundaries penetrated, where that option is used (SOLAS II-2/9.7.2)']]) +
      L([
        'Fire dampers and their means of operation are tested under the Fire Test Procedures (FTP) Code (SOLAS II-2/9.7.1.2).',
        'How a damper closes automatically and how its position is signalled depends on the maker – check the damper list and drawings.',
        'The fire control plan shows the fan control positions, the dampers and the fan identification numbers for each section (SOLAS II-2/15.2.4).']) + NOTE
    ],
    ['stops', '🛑', 'Ventilation stops', () =>
      FIG2() +
      L([
        'Main inlets and outlets of all ventilation systems can be closed from outside the spaces; marked, with open / closed shown (SOLAS II-2/5.2.1.1).',
        'The machinery space fans themselves – starters, speed control and the CO₂ interlock – are in ' + A('ervent.html', 'Engine Room Ventilation &amp; Fans') + '.',
        'Power ventilation of accommodation, service and cargo spaces, control stations and machinery spaces: stopped from an easily accessible position outside the space, not readily cut off by a fire there (SOLAS II-2/5.2.1.2).',
        'Machinery spaces: stops grouped and operable from two positions, one outside; entirely separate from the stops for other spaces (SOLAS II-2/5.2.2.2).',
        'Passenger ships with more than 36 passengers: all other fans can be stopped from either of two positions as far apart as practicable (SOLAS II-2/5.2.1.3).']) + NOTE
    ],
    ['alarm', '🔔', 'Link to fire detection', () =>
      L([
        'Fire detection panels can release fire doors and stop fans as outputs – which ones, and whether automatically or only by hand, is set by the approved cause-and-effect. See ' + A('firedet.html', 'Fire Detection – Ships') + '.',
        'Passenger ships with more than 36 passengers: the controls for remote closing of fire doors and stopping fans are centralised in the continuously manned central control station with the fire alarms; fans can be restarted from there; the panel shows door positions and fan status (SOLAS II-2/7.9.3).',
        'Before testing detectors, agree which outputs (doors, fans) are isolated and restore them afterwards.']) + NOTE
    ],
    ['power', '🔋', 'Power supply & fail-safe', () =>
      L([
        'Fire door release is fail-safe: loss of control or central power closes the doors (SOLAS II-2/9.4.1.1.5.7 for passenger ships; fail-safe hold-back for cargo ships).',
        'Passenger ships with more than 36 passengers: the central control station panel is continuously powered, from the main and emergency sources, with automatic change-over to stand-by supply (SOLAS II-2/7.9.3).',
        'Fan stop circuits: check on the drawings whether a stop works by opening a circuit (a broken wire stops the fans) or by energising a stop relay (a broken wire stops nothing) – and test them.',
        'Battery and UPS back-up: ' + A('upsguide.html', 'Battery &amp; UPS Systems') + '. Relays and contacts: ' + A('ctrlcomp.html', 'Control Components &amp; Relays') + '.']) + NOTE
    ],
    ['rules', '📜', 'Rules', () =>
      TB(['Requirement', 'SOLAS II-2'], [
        ['Closing of ventilation openings and stopping of fans', 'Reg. 5.2.1'],
        ['Machinery space closures and stops', 'Reg. 5.2.2'],
        ['Central control station (passenger ships > 36 passengers)', 'Reg. 7.9.3'],
        ['Fire doors – passenger ships', 'Reg. 9.4.1'],
        ['Fire doors – cargo ships', 'Reg. 9.4.2'],
        ['Machinery space openings and door release', 'Reg. 9.5'],
        ['Ducts, dampers, galley exhaust', 'Reg. 9.7'],
        ['Maintenance plan including dampers, fans and fire doors', 'Reg. 14.2.2'],
        ['Training on fire doors and dampers; fire control plans', 'Reg. 15']]) +
      '<p>Paragraph numbers are from the SOLAS II-2 text as reproduced by the UK MCA for ships built 2002–2012. Check the current consolidated SOLAS for your ship.</p>' + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'Where the fire door release and indication panel is, what releases each door group and how doors are reset.',
        'Where every fan stop position is and which fans each stop covers – compare with the fire control plan.',
        'How automatic fire dampers are operated and indicated on your ship, and where their remote controls are.',
        'The cause-and-effect between fire detection, door release and fan stops.',
        'That a door wedged or tied open, or a fan stop that does not work, is a safety defect to report.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & tests', () =>
      TB(['Item', 'Check'], [
        ['Fire doors', 'Release from the control station and locally; closing and latching; closed indication'],
        ['Door holders', 'Doors are released when supply is lost'],
        ['Fire dampers', 'Manual and remote / automatic closing; position indication; identification plates'],
        ['Fan stops', 'Each stop position stops the right fans; machinery space stops separate from others'],
        ['Closing appliances', 'Inlets and outlets close and are marked']]) +
      L(['The maintenance plan must include ventilation systems with fire and smoke dampers, fans and their controls, and fire doors with their controls (SOLAS II-2/14.2.2.3). Intervals: the ship’s plan, often based on MSC.1/Circ.1432 (from search results). See ' + A('maintenance.html', 'Preventive Maintenance &amp; Spares') + '.']) + NOTE
    ],
    ['trouble', '🧰', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely causes', 'Check'], [
        ['Door will not stay open', 'Holder supply off, holder fault, release circuit open', 'Supply at the holder, release contact, wiring'],
        ['Door does not close on release', 'Closer fault, obstruction, wrong wiring of holder', 'Closer, door path, holder releases when de-energised'],
        ['No closed indication', 'Door switch, wiring', 'Switch adjustment and contact'],
        ['Fans do not stop from a stop position', 'Stop circuit, relay, wrong group', 'Stop relay and wiring against the drawing'],
        ['Fans stop unexpectedly', 'Broken wire in a fail-safe stop loop, fire alarm output', 'Loop continuity, alarm panel log'],
        ['Damper shows wrong position', 'Limit switch, actuator, damper stuck', 'Damper and switch at the inspection hatch']]) +
      L(['General method: ' + A('troubleshoot.html', 'Troubleshooting Assistant') + '.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>SOLAS chapter II-2 texts used to check the facts on this page. Links open in a new tab; pages can move or change.</p>' + sourceList(SRC)
    ]
  ];
  ETO.page({
    title: 'Fire Doors, Dampers & Ventilation Shutdown (Guide)', icon: '🚪', accent: '#dc2626',
    subtitle: 'Fire doors, fire dampers and ventilation stops for the ETO: hold-back and remote release, door indication, automatic dampers, fan stop positions, link to fire detection, fail-safe supply, SOLAS II-2 rules, maintenance and troubleshooting.',
    refs: ['SOLAS II-2/5', 'SOLAS II-2/9', 'SOLAS II-2/7.9'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
