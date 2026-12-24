(function () {
  const { stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const NOTE = '<p>Summary for orientation only. The unit’s approved drawings, the drilling contractor’s procedures, the maker’s manuals and the class and flag rules always govern. Drilling drives carry high energy – work only under the permit-to-work and isolation procedures.</p>';
  const SG = (pts, p) => `<polyline class="ar dash" data-p="${p}" points="${pts}" marker-end="url(#ah)"/>`;
  const AR = (pts, p) => `<polyline class="ar" data-p="${p}" points="${pts}" marker-end="url(#ah)"/>`;

  // ---------- Figure 1: drilling power single-line ----------
  const FIG1 = () => { const D = ETO.D;
    const LA = [[80, 'Drawworks', 'motor 1', 'dw'], [190, 'Top drive', 'motor', 'td'], [300, 'Mud pump 1', 'motors', 'mp']];
    const LB = [[470, 'Drawworks', 'motor 2', 'dw'], [580, 'Mud pump 2', 'motors', 'mp'], [690, 'Other loads', 'drilling', 'ol']];
    let s =
      D.bus(40, 360, 110) + D.bus(420, 720, 110) + D.t(40, 134, 'Switchboard section A', 'lb', 'start') + D.t(430, 134, 'Section B', 'lb', 'start') +
      D.hbrk(360, 420, 110, 'bt') + D.t(390, 140, 'bus tie', 'bs') +
      D.gen(110, 40, 'G1', 'gen') + D.brk(110, 59, 110, 'gen') +
      D.gen(270, 40, 'G2', 'gen') + D.brk(270, 59, 110, 'gen') +
      D.gen(500, 40, 'G3', 'gen') + D.brk(500, 59, 110, 'gen') +
      D.gen(650, 40, 'G4', 'gen') + D.brk(650, 59, 110, 'gen') +
      D.brk(200, 110, 168, 'tr') + D.tx(200, 188, 'Drilling transformer', 'tr') + D.w('200,208 200,240') +
      D.brk(560, 110, 168, 'tr') + D.tx(560, 188, 'Drilling transformer', 'tr') + D.w('560,208 560,240') +
      D.box(120, 240, 160, 50, 'Drive line-up A', 'VFD (or SCR) house', 'du') +
      D.box(480, 240, 160, 50, 'Drive line-up B', 'separate room', 'du') +
      D.w('280,265 300,265') + D.box(300, 240, 110, 50, 'Braking', 'resistor', 'br') +
      D.w('200,290 200,305') + D.w('80,305 300,305') + D.dot(200, 305) +
      D.w('560,290 560,305') + D.w('470,305 690,305') + D.dot(560, 305);
    [...LA, ...LB].forEach(([x, lab, sub, k]) => { s += D.w(`${x},305 ${x},320`) + D.box(x - 50, 320, 100, 44, lab, sub, k); });
    return ETO.fig({ id: 'power', title: 'Drilling power – simplified single-line (tap a part)', w: 760, h: 380, minw: 640, svg: s,
      keys: {
        gen: ['Generators', 'Diesel generator sets supply the unit’s switchboard. On many units the drilling loads are the largest consumers – the power management system shares the load. See the PMS guide.'],
        bt: ['Bus tie', 'DNV-OS-E101: power distribution to drilling at least split into two rooms, so a single failure does not lose all essential drilling functions; essential systems powered from different switchboards in separate compartments.'],
        tr: ['Drilling transformer', 'Typically matches the switchboard voltage to the drive supply voltage – check your single-line. See the Transformers guide.'],
        du: ['Drive line-up', 'Variable-speed drives for the drilling motors – AC VFDs on newer units, SCR (thyristor) DC drives on older ones (from search results). Kept in a cooled drive room.'],
        br: ['Braking resistor', 'Takes the energy the drawworks gives back when lowering, when it is not used elsewhere. See the braking drawing below.'],
        dw: ['Drawworks motors', 'Several motors on one drawworks shaft are common, with load sharing by the drives (from search results). Split across both line-ups here to show the two-room principle.'],
        td: ['Top drive', 'Rotates the drill string from above. DNV: speed and torque shown at the drilling console; motor IP grade suitable for its location (IP44 normally enough).'],
        mp: ['Mud pumps', 'High-pressure piston pumps that circulate drilling fluid, usually driven by two motors each (from search results).'],
        ol: ['Other drilling loads', 'For example rotary table, cement unit pumps, pipe handling, HPUs – depends on the unit.'] } }); };

  // ---------- Figure 2: drawworks braking stepper ----------
  const FIG2 = () => { const D = ETO.D;
    const s =
      D.box(20, 60, 140, 56, 'Drilling', 'switchboard', 'sb') +
      AR('160,80 198,80', 'h') +
      D.box(200, 60, 160, 56, 'Drive', 'rectifier · DC link · inverter', 'dr') +
      AR('360,80 408,80', 'h') + AR('408,98 362,98', 'g') +
      D.box(410, 60, 130, 56, 'Motor', 'drawworks', 'mo') +
      AR('540,80 588,80', 'h') + AR('588,98 542,98', 'g') +
      D.box(590, 60, 150, 56, 'Drum', 'hoists / lowers', 'dm') +
      AR('280,116 280,178', 'r') +
      D.box(200, 180, 160, 56, 'Braking resistor', 'energy to heat', 'br') +
      D.w('665,116 665,180', 'b') +
      D.box(590, 180, 150, 56, 'Mechanical brake', 'holds the load', 'mb', 'b');
    return ETO.fig({ id: 'brake', title: 'Drawworks – hoisting, lowering and braking (simplified)', w: 760, h: 260, minw: 620, svg: s,
      steps: [
        { t: 'Hoisting', d: 'Power flows from the switchboard through the drive to the motor, which turns the drum and lifts the string.', live: ['h'] },
        { t: 'Lowering', d: 'The weight of the string drives the drum and motor. The drive holds the speed by braking electrically – the motor works as a generator and feeds energy back to the drive.', live: ['g'] },
        { t: 'Braking resistor', d: 'Energy the drive cannot send elsewhere is turned into heat in the braking resistor. Some systems can return it to the switchboard or store it.', live: ['g', 'r'] },
        { t: 'Brake holds', d: 'At standstill the mechanical brake holds the load. DNV-OS-E101: a mechanically operated main brake designed to hold the maximum design load, and an independent emergency stop system that can stop, hold and safely lower the load if the main brake fails.', live: ['b'] }],
      keys: {
        sb: ['Drilling switchboard', 'Supplies the drives. Regenerated power returned here must be absorbed by other loads – check how your system handles it.'],
        dr: ['Drive', 'Controls motor speed and torque in all four quadrants: driving and braking in both directions. See the VFDs &amp; Drives page.'],
        mo: ['Motor', 'Works as a motor when hoisting and as a generator when lowering under load.'],
        dm: ['Drum', 'The drilling line is wound on the drum and runs over the crown and travelling blocks.'],
        br: ['Braking resistor', 'Must be cooled and monitored. If electrical braking is lost the brakes must hold – DNV: tripping of motors in ordinary drilling mode should apply the brakes automatically.'],
        mb: ['Mechanical brake', 'DNV: brakes relying only on friction must give at least 200 % of the static torque at maximum rated load with full drum; protected against dirt and oil. Motor trips in ordinary drilling should apply the brakes automatically.'] } }); };

  // ---------- Figure 3: SCR vs VFD ----------
  const FIG3 = () => { const D = ETO.D;
    const s =
      D.t(20, 30, 'SCR DC drive (older units)', 'bs', 'start') +
      D.box(20, 40, 120, 50, 'AC supply', 'switchboard', 'ac') + AR('140,65 198,65') +
      D.box(200, 40, 200, 50, 'SCR bridge', 'thyristors: AC → variable DC', 'scr') + AR('400,65 458,65') +
      D.box(460, 40, 140, 50, 'DC motor', 'brushes, commutator', 'dcm') +
      D.t(20, 140, 'AC VFD (newer units)', 'bs', 'start') +
      D.box(20, 150, 120, 50, 'AC supply', 'switchboard', 'ac') + AR('140,175 178,175') +
      D.box(180, 150, 120, 50, 'Rectifier', 'AC → DC', 'rec') + AR('300,175 328,175') +
      D.box(330, 150, 110, 50, 'DC link', 'capacitors', 'dcl') + AR('440,175 468,175') +
      D.box(470, 150, 130, 50, 'Inverter', 'variable f, V', 'inv') + AR('600,175 628,175') +
      D.box(630, 150, 110, 50, 'AC motor', 'induction', 'acm');
    return ETO.fig({ id: 'drives', title: 'SCR DC drive and AC VFD compared (simplified – tap a part)', w: 760, h: 220, minw: 620, svg: s,
      keys: {
        ac: ['AC supply', 'From the drilling transformer.'],
        scr: ['SCR bridge', 'Thyristors convert AC into controlled DC by firing-angle control (from search results for drilling SCR systems). See the Electronics Basics guide.'],
        dcm: ['DC motor', 'Speed follows armature voltage. Brushes and commutator need regular inspection.'],
        rec: ['Rectifier', 'Converts AC to DC. Some drives have a regenerative front end that can return braking energy to the supply – check your drives.'],
        dcl: ['DC link', 'Smooths the DC. Braking energy raises its voltage – the braking chopper sends it to the resistor.'],
        inv: ['Inverter', 'Makes variable-frequency, variable-voltage AC for the motor.'],
        acm: ['AC motor', 'Induction motors need no brushes or commutator.'] } }); };

  const SRC = [
    ['DNV – DNV-OS-E101 Drilling Facilities, October 2013 edition (power split, emergency power functions, emergency stops, drawworks brakes, top drive, mud pumps, Ex on the drill floor)', 'https://rules.dnv.com/docs/pdf/DNVPM/codes/docs/2013-10/OS-E101.pdf'],
    ['MDPI Designs – Design of a hybrid electric power-split transmission for braking energy recovery in a drilling rig (drawworks lowering and regenerative braking)', 'https://www.mdpi.com/2411-9660/6/5/74']];

  const S = [
    ['overview', '🛢️', 'Overview', () =>
      '<p>A drilling unit has some of the biggest and most demanding electric drives offshore: the <b>drawworks</b> that hoists and lowers the drill string, the <b>top drive</b> that rotates it and the <b>mud pumps</b> that circulate drilling fluid. They are fed from the unit’s power plant through drilling transformers and variable-speed drives.</p>' +
      FIG1() +
      L([
        'Drive theory, DC link, braking resistor and regeneration calculations: ' + A('vfd.html', 'VFDs &amp; Drives') + '.',
        'Power plant and load sharing: ' + A('pmsguide.html', 'Power Management System') + ' and ' + A('hvsystems.html', 'High-Voltage Systems') + '.',
        'Jack-up systems: ' + A('jackingguide.html', 'Jacking Systems') + '.']) + NOTE
    ],
    ['power', '⚡', 'Power plant & drilling switchboard', () =>
      L([
        'DNV-OS-E101: electrical systems as DNV-OS-D201; other recognised codes (IEEE, IEC) may be used by prior agreement.',
        'Power distribution to drilling at least split into two rooms, so that a single failure does not lose all essential drilling functions; essential systems powered from different switchboards in separate compartments.',
        'If main power is lost it must be possible to secure the well. On emergency power, in relevant combinations: transfer and circulate drilling fluids, recharge the BOP control accumulators, hoist and lower the main hoisting system where the BOP has only one shear ram that cannot shear a tool joint, and adjust riser tension and heave compensation.',
        'DP units without dedicated emergency power: these functions apply while the unit can keep position with reduced power; the emergency disconnect system must stay operational. See ' + A('dpsystem.html', 'Dynamic Positioning – DP') + '.',
        'Emergency power systems and UPS must be self-contained and not vulnerable to events that affect the main supply – see ' + A('upsguide.html', 'Battery &amp; UPS Systems') + '.']) + NOTE
    ],
    ['drives', '🎛️', 'Drive types – SCR and VFD', () =>
      FIG3() +
      L([
        'Older drilling units use SCR systems: thyristor bridges turn AC from the generators into variable DC for DC motors on the drawworks, rotary table, top drive and mud pumps (from search results). See such a motor open: ' + A('dcmotor3d.html', 'DC Motor 3D Model') + '.',
        'Newer units use AC variable-frequency drives with induction motors, each drilling machine with its own drives (from search results).',
        'Both kinds can brake electrically; the energy goes to braking resistors or, with a suitable front end, back to the supply.',
        'Thyristors and rectifiers: ' + A('elecbasics.html', 'Electronics Basics') + '. Harmonics from large drives: ' + A('harmonics.html', 'Harmonics &amp; THD') + '.']) + NOTE
    ],
    ['drawworks', '🏗️', 'Drawworks', () =>
      FIG2() +
      TB(['DNV-OS-E101 requirement', 'Detail'], [
        ['Essential functions', 'Braking; hoisting or lowering where needed to disconnect from the well; heave compensation if done by the hoisting system'],
        ['Main / operating brake', 'Safely stops the maximum rated load at maximum allowable speed; a mechanically operated main brake designed to hold the maximum design load'],
        ['Friction-only brakes', 'At least 200 % of the static torque at maximum rated load with maximum wire layers on the drum'],
        ['Emergency stop system', 'Readily identifiable and accessible, independent of the main brake; can stop, hold and safely lower the load if the main brake fails'],
        ['Failures', 'Critical failures give an alarm and return to fail-safe mode; motor trips in ordinary drilling should apply the brakes automatically; drawworks moving without joystick input is stopped automatically (not active drawworks)'],
        ['Anti-collision', 'Means to stop the travelling block or top drive running into the crown where needed; on detection the system enters safe mode'],
        ['Monitoring', 'Including slack wire, brake cooling, electromagnetic brake coil current and earth leakage, primary power status, emergency stop activation']]) + NOTE
    ],
    ['topdrive', '🔄', 'Top drive', () =>
      L([
        'Rotates the drill string; it is carried by the travelling block in the hoisting system.',
        'DNV-OS-E101: rotating speed and torque monitored and shown at the drilling console.',
        'The top drive electric motor has an IP grade suitable for its use and location; IP44 normally enough (guidance note).',
        'It works in the derrick – check its Ex certification against the hazardous area drawing; see ' + A('hazardous.html', 'Hazardous Areas &amp; Ex Equipment') + '.']) + NOTE
    ],
    ['mudpumps', '💧', 'Mud pumps', () =>
      L([
        'High-pressure mud pumps circulate drilling fluid down the drill string and back. DNV: fitted with pulsation dampeners and safety relief valves set at the maximum allowable pressure.',
        'Monitoring at the drilling console: for example pump discharge pressure and rate, mud volume and return flow (DNV guidance).',
        'On emergency power it must be possible to transfer and circulate drilling fluids (see Power plant).',
        'Pump motors and starters in general: ' + A('pumps.html', 'Pumps') + '.']) + NOTE
    ],
    ['other', '🧰', 'Other drilling loads', () =>
      L([
        'Rotary table, pipe and riser handling, hydraulic power units (HPUs), cement unit, mud mixing and treatment – the list depends on the unit.',
        'BOP control system: its accumulators must be recharged on emergency power. DNV: one BOP control panel at the driller’s stand and a second at a suitable distance, showing BOP status and available pressure.',
        'Riser tensioners and heave compensation: a power failure during constant tension or heave compensation must not lead to critical conditions (DNV).',
        'Offshore cranes: ' + A('craneguide.html', 'Cranes') + '.']) + NOTE
    ],
    ['control', '🖥️', 'Drilling control & driller’s cabin', () =>
      L([
        'The driller must have a clear view of all activities on the drill floor and in the derrick – directly or by cameras (DNV-OS-E101).',
        'Alarms from control, monitoring and safety systems are released and acknowledged in the driller’s cabin, toolpusher’s office and central control room as appropriate; the station in command is clearly indicated.',
        'Safety systems detect power failures, sensor and actuator failures and loop failures (broken connections and short circuits) on normally de-energised safety circuits.',
        'The most probable failures – loss of power, cable or wire failures – must give the least critical new condition (fail-to-safety).',
        'Networks and PLCs: ' + A('iasplc.html', 'IAS, PLC &amp; Alarms') + '.']) + NOTE
    ],
    ['safety', '🛑', 'Emergency stops, ESD & hazardous areas', () =>
      L([
        'Emergency stops on machinery at convenient locations; they back up, but never replace, safeguarding and automatic safety devices.',
        'They stop either by removing power at once (with braking if needed) or by a controlled stop with power and then removal of power; they overrule other functions; restart only after each actuated device is reset manually.',
        'Non-hardwired emergency stops need self-check facilities.',
        'Lighting and other electrical equipment in the derrick: Ex-certified or tripped on gas detection. Equipment that must work during extended gas danger is Ex-rated; equipment needed in a gas release (e.g. well control) is certified for zone 2.',
        'See ' + A('esd.html', 'Emergency Shutdown – ESD') + ', ' + A('firegas.html', 'Fire &amp; Gas Systems – Offshore') + ' and ' + A('hazardous.html', 'Hazardous Areas &amp; Ex Equipment') + '.']) + NOTE
    ],
    ['rules', '📜', 'Rules & standards', () =>
      TB(['Topic', 'Standard'], [
        ['Drilling facilities', 'DNV-OS-E101 (this page uses the October 2013 edition)'],
        ['Electrical installations', 'DNV-OS-D201'],
        ['Automation, safety and telecommunication', 'DNV-OS-D202'],
        ['Safety principles and arrangement', 'DNV-OS-A101'],
        ['Other codes by agreement', 'IEEE, IEC, API']]) +
      '<p>Other class societies have their own drilling rules, and the coastal State may apply its own regime. Check the current edition for your unit.</p>' + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'The drilling single-line: which switchboard and room feed each drive line-up and each drilling motor.',
        'What must run on emergency power to secure the well on your unit.',
        'Where every drilling emergency stop is, what it stops and how it is reset.',
        'The drive room cooling, the braking resistors and their alarms.',
        'Which drilling equipment is Ex-certified and which is tripped on gas detection.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance', () =>
      TB(['Item', 'Check'], [
        ['Drive rooms', 'Cooling and ventilation working; filters clean; no alarms'],
        ['Drives', 'Maker’s inspections; thermography of connections – see ' + A('condition.html', 'Thermography &amp; Condition Monitoring')],
        ['Braking resistors', 'Cooling, connections, earth faults'],
        ['DC motors (SCR units)', 'Brushes and commutator as the maker requires'],
        ['Motors and cables', 'Insulation resistance – ' + A('irtesting.html', 'Insulation Resistance Testing')],
        ['Emergency stops', 'Function test and reset as the planned maintenance requires'],
        ['Ex equipment', 'Inspection in the derrick and on the drill floor']]) +
      L(['Testing of electrical installations: DNV-OS-D201; control and safety systems: DNV-OS-D202. Plan the jobs in the PMS – ' + A('maintenance.html', 'Preventive Maintenance &amp; Spares') + '.']) + NOTE
    ],
    ['trouble', '🧰', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely causes', 'Check'], [
        ['Drive trips on DC overvoltage when lowering', 'Braking resistor or chopper fault, lowering too fast', 'Resistor, chopper, drive fault log'],
        ['Drive trips on overtemperature', 'Drive room cooling, blocked filters', 'Cooling water / air, fans, filters'],
        ['Motor will not start', 'Emergency stop not reset, interlock, drive fault', 'E-stop chain, permissives, drive status'],
        ['Earth fault alarm on a drive', 'Motor, cable or resistor insulation', 'Isolate and test – ' + A('earthfault.html', 'Earth Fault Hunting')],
        ['Generators overloaded during drilling', 'Load sharing, too few sets online', 'PMS settings and sets online']]) +
      L(['General method: ' + A('troubleshoot.html', 'Troubleshooting Assistant') + '.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>Class standard and technical paper used to check the facts on this page. Drive architecture (SCR and VFD) is from search results. Links open in a new tab; pages can move or change.</p>' + sourceList(SRC)
    ]
  ];
  ETO.page({
    title: 'Drilling Rig Electrical Systems (Guide)', icon: '🛢️', accent: '#0e7490',
    subtitle: 'Drilling electrical systems for the ETO: power plant and two-room split, SCR and VFD drives, drawworks and braking, top drive, mud pumps, BOP and other loads, driller’s cabin, emergency stops and Ex, DNV-OS-E101, maintenance and troubleshooting.',
    refs: ['DNV-OS-E101', 'DNV-OS-D201', 'DNV-OS-D202'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
