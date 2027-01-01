(function () {
  const { heading: H, stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const OL = a => `<ol class="steps">${a.map(x => `<li>${x}</li>`).join('')}</ol>`;
  const U = { framo: 'https://www.framo.com/media/azejuddh/framo-anti-heeling_system-brochure-small.pdf', hoppe: 'https://www.hurtigwiki.de/_media/schiffe/ms_spitsbergen/f-03301-00903-fs-anti-heeling.pdf',
    circor: 'https://pumps.circor.com/cn/node/3886', wart: 'https://www.wartsila.com/encyclopedia/term/intering-anti-heeling-systems', maib: 'https://assets.publishing.service.gov.uk/media/547c700b40f0b6024100006f/RiverdanceReport.pdf',
    ssm: 'https://www.steamshipmutual.com/publications/articles/ahs1008', kones: 'https://bibliotekanauki.pl/articles/244359.pdf' };
  const X = (k, t) => `<a href="${U[k]}" target="_blank" rel="noopener">${t}</a>`;
  const SRC = [
    ['Framo – Anti-Heeling Pumping System, brochure: automatic start, valve and pump order, leakage detection, start delay, sizes', U.framo],
    ['Hoppe Marine – Fact sheet F-03301-00903-FS Anti-Heeling System: PLC, level sensors, float switches, VFD or soft starter, valves, technical data', U.hoppe],
    ['CIRCOR – ALLTRIMM inline propeller pump with the motor inside the pump hub, cooled by the water', U.circor],
    ['Wärtsilä Encyclopedia – Intering anti-heeling systems: air blowers, real ferries', U.wart],
    ['MAIB report 18/2009 – Ro-ro cargo ship Riverdance: heeling tanks, cross-over valves, non-return valves (sections 1.10.3, 2.5.5, 2.5.6)', U.maib],
    ['Steamship Mutual, 2008 – Automatic Heeling System Maintenance: three flooded cargo holds', U.ssm],
    ['J. Herdzik, Journal of KONES Vol. 23 No. 3, 2016 – Utilization of anti-heeling systems and chosen malfunctions', U.kones]];
  const NOTE = '<p>General guidance for the ETO. <b>The maker’s manual, the approved stability papers of your ship and your safety management system govern.</b></p>';
  const WA = '#38bdf8', BL = '#0284c7', INK = 'var(--ink-2)';

  // ---------- 1 the ship, step by step ----------
  const F1 = () => { const D = ETO.D, cx = 380, cy = 232;
    const tank = (x, h, ang) => { const yc = 300 - h, s = Math.tan(ang * Math.PI / 180) * 36; return `<path d="M${x} ${(yc + s).toFixed(1)}L${x + 72} ${(yc - s).toFixed(1)}V300H${x}z" fill="${WA}" opacity=".75"/><rect x="${x}" y="170" width="72" height="130" fill="none" stroke="${INK}" stroke-width="2"/>`; };
    const scene = (v, ang, hp, hs, valve, pump, flow, box) => `<g data-v="${v}" transform="rotate(${ang} ${cx} ${cy})">` +
      `<path d="M170 140H590V290Q590 316 564 316H196Q170 316 170 290z" fill="var(--card)" stroke="${INK}" stroke-width="3"/>` + tank(180, hp, ang) + tank(508, hs, ang) +
      `<path d="M252 284H508" stroke="${flow || valve ? WA : INK}" stroke-width="9"/>` +
      `<path d="M300 272L326 296V272L300 296z" fill="${valve ? '#16a34a' : 'var(--card)'}" stroke="${INK}" stroke-width="2"/>` +
      `<circle cx="420" cy="284" r="16" fill="${pump ? '#16a34a' : 'var(--card)'}" stroke="${INK}" stroke-width="2.4"/><path d="M418 275V293L406 284zM422 275V293L434 284z" fill="${pump ? '#fff' : INK}"/>` + [['tk', 180, 170, 72, 130], ['tk', 508, 170, 72, 130], ['va', 284, 250, 58, 52], ['pu', 392, 248, 58, 56], ['cc', 312, 156, 136, 40]].map(([k, x, y, w, h]) => D.hs(k, `<rect class="hit" x="${x}" y="${y}" width="${w}" height="${h}"/>`)).join('') +
      D.t(313, 262, valve ? 'valve open' : 'valve shut', 'bs') + D.t(420, 260, pump ? 'pump runs' : 'pump', 'bs') +
      `<path d="M380 196V232H313V250M380 232H420V248" fill="none" stroke="${INK}" stroke-width="1.6" stroke-dasharray="5 4"/><rect x="312" y="156" width="136" height="40" rx="7" fill="var(--card)" stroke="${INK}" stroke-width="2"/>` + D.t(380, 173, 'control cabinet', 'bs') + D.t(380, 189, (ang ? Math.abs(ang) + '° stbd' : '0°'), 'lb') +
      (flow ? `<path d="M${flow < 0 ? '484 302H352' : '276 302H388'}" stroke="${BL}" stroke-width="3.4" fill="none"/><path d="M${flow < 0 ? '352 295L338 302L352 309z' : '388 295L402 302L388 309z'}" fill="${BL}"/>` : '') +
      (box ? `<rect x="470" y="104" width="84" height="36" fill="#ea580c" stroke="${INK}"/>` + D.t(512, 94, 'new cargo', 'bs') : '') + D.t(216, 160, 'port tank', 'bs') + D.t(544, 160, 'stbd tank', 'bs') + `</g>`;
    const s = `<g transform="translate(0 -60)"><rect x="20" y="222" width="720" height="140" fill="${WA}" opacity=".18"/><path d="M20 222H740" stroke="${BL}" stroke-width="2"/>` +
      scene('a', 0, 62, 62, 0, 0, 0, 0) + scene('b', 3, 62, 62, 0, 0, 0, 1) + scene('c', 3, 62, 62, 1, 0, 0, 1) + scene('d', 2, 78, 46, 1, 1, -1, 1) + scene('e', 0, 98, 26, 0, 0, 0, 1) + scene('f', 3, 54, 70, 1, 0, 1, 1) + scene('g', 12, 36, 88, 1, 0, 1, 0) + '</g>';
    return ETO.fig({ id: 'ahship', title: 'One pump, one pipe, two tanks: how it works', w: 760, h: 312, minw: 600, svg: s, keys: {
      tk: ['Heeling tank', 'One at each side, as far out as possible. At the start both are about half full.'], va: ['Valve', 'Butterfly valve with air or oil actuator and limit switches. Shut when the pump is stopped.'], pu: ['Reversible pump', 'Propeller in the pipe. Turned the other way round, it pumps the other way.'], cc: ['Control cabinet', 'PLC, screen, angle from the inclinometer, orders to valve and pump.'] }, steps: [
      { t: 'Ready', d: 'Both tanks are about half full. Valve shut, pump stopped. The inclinometer measures all the time.', show: ['a'] },
      { t: 'Cargo comes on starboard', d: 'The ship heels to starboard. The angle is now larger than the set value.', show: ['b'] },
      { t: 'The valve opens first', d: 'In the Framo system the pump may start only after the valve has left the closed position. So the pump never works against a shut valve.', show: ['c'] },
      { t: 'The pump runs', d: 'It pumps from starboard to port, to the high side. The angle gets smaller.', show: ['d'] },
      { t: 'Upright again', d: 'At the preset position the pump stops and the valve shuts. Now the port tank holds more water than the starboard tank. The water balances the cargo.', show: ['e'] },
      { t: 'Fault: valve open, pump does not start', d: 'The water runs by itself to the low side and makes the heel larger. So the control must shut the valve within a few seconds and give an alarm.', show: ['f'] },
      { t: 'Danger at sea: valve left open', d: 'A stopped propeller pump hardly holds the water back. In heavy rolling the water can go to the low side. Keep the cross-over shut at sea, if your procedures do not say something else.', show: ['g'] }] }); };

  // ---------- 2 start conditions ----------
  const F2 = () => { const D = ETO.D, c = (x, y, id, a, b) => `<path d="M${x} ${y}H${x + 30}M${x + 62} ${y}H${x + 92}" stroke="${INK}" stroke-width="2.4"/><path data-v="${id}0" d="M${x + 30} ${y}L${x + 60} ${y - 17}" stroke="#dc2626" stroke-width="3"/><path data-v="${id}1" d="M${x + 30} ${y}H${x + 62}" stroke="#16a34a" stroke-width="4"/>` + D.dot(x + 30, y) + D.dot(x + 62, y) + D.t(x + 46, y + 20, a, 'bs') + D.t(x + 46, y + 35, b, 'bs');
    const coil = (x, y, k, n, w) => D.hs(k, `<rect class="blk" x="${x}" y="${y - 17}" width="46" height="34" rx="4"/>`) + `<rect data-v="${k}1" x="${x}" y="${y - 17}" width="46" height="34" rx="4" fill="#16a34a" opacity=".45"/>` + D.t(x + 23, y + 5, n, 'lb') + D.t(x + 23, y + 34, w, 'bs') + `<path d="M${x + 46} ${y}H${x + 66}" stroke="${INK}" stroke-width="2.4"/>`;
    const s = D.hs('com', `<rect class="hit" x="30" y="100" width="190" height="80"/>`) + `<path d="M26 40V300M794 40V300" stroke="${INK}" stroke-width="4"/><path d="M26 140H36M220 140H232M232 80V230M232 80H240M232 230H240" stroke="${INK}" stroke-width="2.4" fill="none"/>` + D.dot(232, 140) +
      c(36, 140, 'au', 'AUTO on,', 'no stop') + c(128, 140, 'ol', 'motor', 'protection OK') +
      [[80, 'p', 'heel to stbd', 'stbd tank', 'port tank', 'K2 is out', 'K1', 'to port'], [230, 's', 'heel to port', 'port tank', 'stbd tank', 'K1 is out', 'K2', 'to stbd']].map(([y, r, h, t1, t2, k, n, w]) => c(240, y, r + 'h', h, 'over limit') + c(332, y, r + 'l', t1, 'not low') + c(424, y, r + 'f', t2, 'not full') + c(516, y, r + 'v', 'valve', 'is open') + c(608, y, r + 'k', k, '') + `<path d="M700 ${y}H728" stroke="${INK}" stroke-width="2.4"/>` + coil(728, y, n.toLowerCase(), n, w)).join('');
    const st = o => ['au', 'ol', 'ph', 'pl', 'pf', 'pv', 'pk', 'sh', 'sl', 'sf', 'sv', 'sk'].map(k => k + (o.includes(k) ? 1 : 0)), base = ['au', 'ol', 'pl', 'pf', 'pk', 'sl', 'sf', 'sk'];
    return ETO.fig({ id: 'ahstart', title: 'Why does the pump not start? All conditions in one line', w: 820, h: 310, minw: 660, svg: s, keys: {
      com: ['For both directions', 'Automatic mode, no stop button, motor protection not tripped.'], k1: ['K1', 'Contactor for the direction starboard to port.'], k2: ['K2', 'Contactor for the other direction. K1 and K2 block each other: both together would be a short circuit between two phases.'] },
      steps: [
        { t: 'Ready', d: 'All green contacts are closed. Missing: the heel and the valve.', show: st(base) },
        { t: 'Heel to starboard', d: 'The angle contact closes. The control first opens the valve. K1 still waits for the signal “valve is open”.', show: st([...base, 'ph']) },
        { t: 'Valve is open', d: 'K1 pulls in, the pump runs from starboard to port. At the same time K1 blocks K2.', show: [...st([...base.filter(k => k !== 'sk'), 'ph', 'pv', 'sv']), 'k11'] },
        { t: 'Starboard tank low', d: 'The float switch or the level sensor stops the pump, or it would run dry. Still a heel? Then the system has reached its end. The officer must correct the ballast or the loading.', show: st([...base.filter(k => k !== 'pl'), 'ph', 'pv', 'sv']) },
        { t: 'Fault: no valve signal', d: 'The valve is open but its limit switch does not say so. The pump does not start, the control shuts the valve again, alarm. Look at the limit switch, its plug and the cable.', show: st([...base, 'ph']) }] }); };

  // ---------- 3 air type ----------
  const F3 = () => { const D = ETO.D;
    const tk = (x, h, n, k) => `<rect x="${x}" y="${260 - h}" width="120" height="${h}" fill="${WA}" opacity=".75"/>` + D.hs(k, `<rect class="hit" x="${x}" y="90" width="120" height="170"/>`) + `<rect x="${x}" y="90" width="120" height="170" fill="none" stroke="${INK}" stroke-width="2.6"/>` + D.t(x + 60, 84, n, 'lb');
    const ar = (d, c) => D.pa(d).replace(/class="ar"/, `class="ar" style="stroke:${c}"`);
    const s = tk(70, 120, 'Port tank', 'tp') + tk(570, 60, 'Starboard tank', 'ts') + `<path d="M190 248H570" stroke="${WA}" stroke-width="12"/>` + D.hs('wp', `<rect class="hit" x="200" y="236" width="360" height="24"/>`) + ar('450,248 320,248', BL) + D.t(380, 276, 'water pipe, no pump and no valve needed in the water', 'bs') +
      D.box(330, 100, 100, 50, 'Blower', 'runs all the time', 'bl') + D.w('430,125 470,125') + D.box(470, 104, 60, 42, 'Air', 'valves', 'av') + D.pa('530,125 568,125') + D.pa('192,125 232,125') + D.box(234, 104, 60, 42, 'Vent', 'open', 've') +
      D.t(630, 150, 'air pressure', 'bs') + D.t(630, 166, 'pushes down', 'bs') + D.t(130, 120, 'air goes out', 'bs');
    return ETO.fig({ id: 'ahair', title: 'The other type: air blower', w: 760, h: 290, minw: 600, svg: s, keys: {
      bl: ['Blower', 'Runs the whole time during loading, so there are no start current peaks. On the ferry Mecklenburg-Vorpommern three blowers, 350 kW together.'], av: ['Air valves', 'They lead the air to one tank and open the other tank to the vent. They react at once.'], ve: ['Vent', 'The tank that fills must let its air out.'],
      ts: ['Starboard tank', 'Air pressure on top pushes the water out at the bottom.'], tp: ['Port tank', 'The water rises here and gives weight on this side.'], wp: ['Water pipe', 'No moving part touches the water.'] } }); };

  const S = [
    ['what', '⚖️', 'What it does', () => '<p>A box is set down on one side and the ship leans over. Containers jam in the cell guides, ramps twist, trucks damage their load. The anti-heeling system pumps water from one side tank to the other until the ship is upright again.</p>' +
      F1() + TB(['Ship', 'Why it needs the system'], [['Container ship', 'Boxes jam in the cell guides'], ['Ro-ro, ferry', 'The ramp twists, trucks and trains roll on at one side'], ['Heavy lift and crane ship', 'Load at the crane hook far outside the ship'], ['Offshore vessel', 'Crane work at sea'], ['Cruise ship, sailing ship', 'Wind from one side']]) +
      `<p>Sources: ${X('wart', 'Wärtsilä')}, ${X('framo', 'Framo')}, ${X('hoppe', 'Hoppe')}. It is not a stabiliser: it corrects a steady list, not the rolling. To show and record the rolling there is another instrument: ${A('inclinometer.html', 'Electronic Inclinometer')}.</p>` + NOTE],
    ['parts', '🧩', 'Parts & types', () => TB(['Part', 'What it does', 'Data of real makers'], [
        ['Inclinometer', 'Gives the angle to the analogue input of the PLC', 'One type: 0.07° static error'], ['Control cabinet', 'PLC with screen, automatic and manual', 'Modbus or serial link to the IAS'], ['Pump', 'Propeller pump, pumps in both directions', '200 to 2,300 m³/h, head up to 20 m'], ['Motor', 'Beside the pump with a gear, or inside the pump hub and cooled by the water', '20 to 150 kW, 380 to 690 V'],
        ['Starter', 'Soft starter, drive (VFD) or contactors', 'With several pumps: start one after the other'], ['Valve', 'Butterfly valve, pneumatic or hydraulic', 'By hand with a wrench or a hand pump'], ['Level sensors', 'Level of both tanks', '4–20 mA or RS485, IP68, 0–4000 mbar'], ['Float switches', 'Stop the pump before it runs dry', '–'], ['Leak detection', 'Water or oil in the chamber between the shaft seals', '–'], ['Zinc anode', 'Protects the pump against corrosion', '–']]) +
      `<p>Sources: ${X('framo', 'Framo')}, ${X('hoppe', 'Hoppe')}, ${X('circor', 'CIRCOR')}. More: ${A('valves.html', 'Remote Control Valve Systems')}, ${A('tankgauge.html', 'Tank Gauging &amp; Remote Sounding')}.</p>` +
      H('Pump or air') + F3() + `<p>Source: ${X('wart', 'Wärtsilä')}.</p>` +
      H('Centrifugal pump with more valves') + '<p>A normal centrifugal pump turns only in one direction. Then four valves change the way of the water. Two of them open for one direction, the other two for the other direction. More valves mean more limit switches, and more possible faults.</p>' + NOTE],
    ['control', '🎛️', 'Control & start conditions', () => F2() + '<p>In a real system most of this is inside the PLC. The drawing shows the logic, the names and details are different on every ship. K1 and K2 must also block each other by wiring or mechanically, not only in the program.</p>' +
      H('Settings') + TB(['Setting', 'Too small', 'Too large'], [['Start angle', 'Pump starts all the time, many motor starts', 'Ship leans too much, boxes jam'], ['Stop angle', 'Stops too early, starts again soon', 'Goes over to the other side'], ['Delay', 'Reacts to every short movement', 'Comes too late'], ['Alarm angle', 'Alarms for nothing', 'Nobody is warned']]) +
      '<p>Write down the settings before you change one. The chief officer must know and agree. On some ships the system first pumps before the heavy lift (pre-heeling).</p>' +
      H('Crane work') + `<p>With “load moment control” the system gets the load and the position from the crane and knows how much water it needs. A drive (VFD) then changes the flow, also down to zero flow. See ${A('craneguide.html', 'Cranes')} and ${A('vfd.html', 'VFDs &amp; Drives')}.</p>` + NOTE],
    ['calc', '🧮', 'How much water & how long', () => H('Example, calculated') + TB(['Step', 'Calculation', 'Result'], [['Load', 'box of 30 t, 15 m from the middle', '30 × 15 = 450 tm'], ['Water', 'tanks 25 m apart', '450 / 25 = <b>18 t</b>'], ['Volume', 'sea water 1.025 t/m³', '18 / 1.025 = 17.6 m³'], ['Time', 'pump 600 m³/h', '17.6 / 600 × 60 = <b>1.8 minutes</b>']]) +
      '<p>Moving 18 t over 25 m gives the same moment as the box. Starting and valve time come on top.</p>' + H('Load on the generator') +
      '<p>Example: motor 150 kW, 440 V, efficiency 0.94, power factor 0.86. Current = 150,000 / (√3 × 440 × 0.94 × 0.86) = <b>243 A</b>. With a direct start the starting current is several times higher. In port often only one generator runs, together with reefers and cranes. So check:</p>' +
      L([`Is there a start request to the power management? ${A('pmsguide.html', 'Power Management System')}`, 'With two pumps: does the start delay work?', `Soft starter or drive in order? ${A('starters.html', 'Motor Starters')}`, 'How many starts per hour does the motor maker allow?']) + NOTE],
    ['trouble', '🧰', 'Fault finding', () => '<p>First go to manual mode, only with the agreement of the officer. Valve first, then pump. If manual works, the fault is in the angle signal, the settings or the program.</p>' + TB(['Sign', 'Possible cause', 'Check'], [
        ['Pump does not start', 'Valve signal “open” missing, tank low, motor protection, no permission from the PMS', 'Input lamps of the PLC, one after the other'], ['Valve opens and shuts again, alarm', 'Pump did not start in the time', 'Contactor, soft starter fault, feedback contact'], ['Pump runs, angle does not change', 'Valve shut in reality, wrong limit switch, suction blocked, tank empty', 'Level of both tanks: do they move? Motor current'],
        ['Heel gets larger', 'Wrong direction: two phases swapped after work, or the inclinometer turned', '<b>Stop at once.</b> Test direction with a short start'], ['Starts and stops all the time', 'Start angle too small, inclinometer loose, valve or non-return valve leaks', 'Trend of the angle and of the levels'], ['Levels become equal when the pump is stopped', 'Valve does not close tight', 'Valve position on the spot, actuator air or oil pressure'],
        ['Leak alarm at the pump', 'Shaft seal', 'Stop the pump, tell the engineers. Water in the gear oil or motor'], ['Motor protection trips', 'Something in the propeller, low insulation, phase missing', 'Currents of three phases, insulation test'], ['Level stays the same value', 'Sensor blocked or cable wet', 'Compare with a hand sounding']]) +
      `<p>The table is common practice together with the functions in the makers’ papers. Pressure sensors and loops: ${A('testsens.html', 'Testing Sensors &amp; Field Devices')}. Phases and direction: ${A('motorguide.html', 'Electric Motors')}.</p>` + NOTE],
    ['cases', '📕', 'Real cases', () => H('Riverdance, 2008: cross-over valves open before the ship was in port') + `<p>The ro-ro cargo ship had two heeling tanks, a pipe of 300 mm and a reversible pump of 600 m³/h. By the checklist, the manual valves in the pipe stayed shut at sea. On that evening they were opened earlier than usual, at about the same time as the ship rolled heavily.</p>` +
      L(['The stopped pump gave almost no resistance to the water.', 'The non-return valves on the delivery side of both tanks were later found stuck in the open position.', 'So water could run from the starboard tank to the port tank. Together with the cargo that had moved, this could explain the large list to port.', 'MAIB says: the precise reasons cannot be established with certainty. A combination is probable.', 'Later the pump was used without a check of the tank levels.']) + `<p>Source: ${X('maib', 'MAIB report 18/2009')}.</p>` +
      H('Three flooded cargo holds') + `<p>An insurer reports three cases during automatic operation: a pipe joint failed, a pipe had a corrosion hole, a new valve body cracked. Each time ballast water ran into the hold. It did not stop with the pump: the water still came down from the tank by gravity. ${X('ssm', 'Steamship Mutual, 2008')}.</p>` +
      '<p><b>Lesson for the ETO:</b> the hold bilge alarm is the only one who sees this. Test it. And know which valve must be shut, and how to shut it by hand.</p>' + `<p>More cases: ${A('accidents.html', 'Real Accidents for the ETO')}.</p>` + NOTE],
    ['checks', '✅', 'Checks & handover', () => H('Before cargo work') + L(['Both tanks about half full, so that the system can work in both directions.', 'No alarm in the cabinet. Angle on the screen like the draught marks.', 'Short test to both sides in manual: valve, pump, direction, levels.', 'Who watches it? Automatic does not mean without a person.']) +
      H('After cargo work, before sea') + L(['System off, cross-over shut. Look at the valve itself, not only at the lamp.', 'Tank levels told to the chief officer: the water counts for the stability.']) +
      H('Maintenance') + L(['Look at pipe, joints, valves, and actuators. They are behind cargo and easily forgotten.', 'Test float switches, limit switches and emergency stop.', 'Test the hold bilge alarms.', 'Insulation of the motor, currents in both directions.', 'Compare level sensors with a hand sounding, inclinometer with the draught marks.', 'Save the PLC program and the list of settings.', 'Anode and seal at the next docking.']) +
      `<p>Tank entry only with a permit. Intervals: ${A('maintenance.html', 'Preventive Maintenance &amp; Spares')}.</p>` + NOTE],
    ['refs', '🔗', 'References', () => sourceList(SRC) + '<p>Makers are named only as sources of facts. We do not recommend one.</p>' + NOTE]
  ];
  ETO.page({
    title: 'Anti-Heeling System (Guide)', icon: '⚖️', accent: '#0f766e',
    subtitle: 'Keeps the ship upright while cargo moves: inclinometer, tanks, reversible pump, valves, automatic control, faults and real cases.',
    refs: ['Makers’ papers', 'MAIB 18/2009', 'Steamship Mutual'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
