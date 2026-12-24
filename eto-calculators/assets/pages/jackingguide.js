(function () {
  const { heading: H, stepList: L, table: TB, pageLink: A } = ETO.ui;
  const NOTE = '<p>General guidance only – values are typical. The jacking system maker’s manuals, the unit’s operations / marine operations manual, site-specific assessment and class rules always govern.</p>';

  const NF1 = () => { const D = ETO.D; const teeth = Array.from({ length: 23 }, (_, i) => `M150 ${30 + i * 14}h9l-3 7h-6`).join('');
const gear = Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6, c = Math.cos(a), s = Math.sin(a); return `M${(186 + 20 * c).toFixed(1)} ${(200 + 20 * s).toFixed(1)}L${(186 + 27 * c).toFixed(1)} ${(200 + 27 * s).toFixed(1)}`; }).join('');
return ETO.fig({ id: 'jrp', title: 'One electric jacking unit – pinion on the chord rack (side view)', w: 860, h: 380, minw: 680,
  svg: `<rect x="40" y="14" width="660" height="340" rx="12" fill="none" stroke="var(--line-2)" stroke-dasharray="6 5"/>` + D.t(690, 344, 'jack-house / leg well', 'zn', 'end') +
    D.hs('rack', `<rect class="blk" x="110" y="20" width="40" height="330"/><path class="w" d="${teeth}"/>`) + D.t(130, 12, 'leg chord + rack', 'lb') +
    D.hs('pin', `<path d="${gear}" stroke="var(--accent)" stroke-width="6"/><circle class="sym" cx="186" cy="200" r="21"/><circle cx="186" cy="200" r="5" fill="currentColor"/>`) + D.t(186, 248, 'pinion', 'lb') +
    D.w('212,200 230,200') + D.box(230, 160, 130, 80, 'Gearbox', 'planetary reduction', 'gb') +
    D.w('360,200 380,200') + D.box(380, 170, 120, 60, 'AC motor', 'induction', 'mot') +
    D.w('500,200 512,200') + D.box(512, 175, 80, 50, 'Brake', 'NDE', 'brk', '', 'alt') +
    D.w('592,200 604,200') + D.box(604, 182, 76, 36, 'Encoder', '', 'enc') +
    D.box(380, 40, 220, 50, 'VFD (inverter)', 'closed-loop vector control', 'vfd') +
    D.w('440,90 440,170') + D.t(448, 134, 'power', 'bs', 'start') +
    D.pa('552,90 552,173', 'dash') + D.t(560, 134, 'brake release', 'bs', 'start') +
    D.pa('642,182 642,65 602,65', 'dash') + D.t(650, 124, 'speed', 'bs', 'start') + D.t(650, 138, 'feedback', 'bs', 'start') +
    D.box(200, 290, 160, 46, 'Rack chock / lock', 'fixation system', 'fix', '', 'grn') + D.w('200,313 159,313') + D.dot(159, 313) +
    D.t(380, 278, 'Jacking speed: typically well under 1 m/min', 'bs', 'start') +
    D.t(380, 296, 'Often 12–24 pinions per leg on a 3-chord leg', 'bs', 'start') +
    D.t(380, 314, '(grouping per chord / leg depends on design)', 'bs', 'start'),
  keys: {
    rack: ['Leg chord with rack', 'Each chord carries a rack (one- or two-sided). Tooth wear, lubrication, alignment and backlash are checked regularly.'],
    pin: ['Pinion', 'Converts the gearbox torque into vertical force on the chord. Pinion load comes from motor torque (drive) or from load pins / strain gauges.'],
    gb: ['Gearbox', 'Large (planetary) reduction for high torque at low pinion speed. Oil level, temperature and condition monitoring.'],
    mot: ['AC induction motor', 'Squirrel-cage, often IP56 or better, with space heaters and thermistors / PT100.'],
    brk: ['Motor brake', 'Fail-safe: spring-applied, electrically released, usually on the non-drive end. Holds the load when de-energised and must hold static and dynamic loads.'],
    enc: ['Encoder / speed sensor', 'Speed feedback for closed-loop vector control and slip / brake monitoring. Cable and connector faults are frequent.'],
    vfd: ['VFD', 'One VFD may drive one motor, a group in parallel, or all motors of a chord – depends on design. It balances torque between chords so no single pinion is overloaded.'],
    fix: ['Fixation system', 'Rack chocks or leg locks clamp the chords and take the elevated hull load off the pinions / gears (design dependent). Jacking is blocked while they are engaged.'] } }); };
  const NF2 = () => { const D = ETO.D; const slot = y => `<rect x="100" y="${y - 7}" width="60" height="14" rx="3" fill="var(--field)" stroke="var(--line-2)"/>`;
const pin = (y, inn) => inn ? `<rect x="66" y="${y - 5}" width="84" height="10" rx="3" fill="#f59e0b" stroke="#b45309"/>` : `<rect x="24" y="${y - 5}" width="48" height="10" rx="3" fill="#f59e0b" stroke="#b45309"/>`;
const yoke = (y, k) => D.hs(k, `<rect class="blk alt" x="60" y="${y - 12}" width="140" height="24" rx="5"/>`);
const rods = yk => `<path class="w" d="M72 252V${yk + 12}M188 252V${yk + 12}"/>`;
const mk = y => `<rect x="100" y="${y}" width="60" height="8" fill="#2563eb" opacity=".75"/>`;
return ETO.fig({ id: 'jpy', title: 'Pin-and-yoke jacking – one stroke cycle (hull fixed in this view)', w: 860, h: 400, minw: 680,
  svg: D.hs('leg', `<rect class="blk" x="100" y="20" width="60" height="350"/>` + [112, 212, 312].map(slot).join('')) + D.t(94, 30, 'leg', 'lb', 'end') +
    `<g data-v="mk1">${mk(160)}</g><g data-v="mk2">${mk(60)}</g>` + D.t(170, 30, 'leg mark', 'bs', 'start') +
    D.hs('cyl', `<rect class="sym" x="64" y="252" width="16" height="48"/><rect class="sym" x="180" y="252" width="16" height="48"/>`) +
    `<g data-v="y1">${rods(212)}${yoke(212, 'my')}</g><g data-v="y2">${rods(112)}${yoke(112, 'my')}</g>` +
    yoke(312, 'fy') + D.t(210, 330, 'fixed yoke (hull)', 'bs', 'start') +
    `<g data-v="m1i">${pin(212, 1)}</g><g data-v="m1o">${pin(212, 0)}</g><g data-v="m2i">${pin(112, 1)}</g><g data-v="m2o">${pin(112, 0)}</g>` +
    `<g data-v="fi">${pin(312, 1)}</g><g data-v="fo">${pin(312, 0)}</g>` +
    `<g data-v="ar">` + D.pa('230,212 230,118', 'c2') + D.t(240, 170, 'stroke', 'lb', 'start') + `</g>` +
    D.box(330, 40, 170, 48, 'HPU', 'duty / standby pumps', 'hpu') + D.w('415,88 415,140') +
    D.box(330, 140, 170, 48, 'Valves', 'directional / proportional', 'vlv') + D.w('330,164 240,164 240,276 196,276') + D.dot(196, 276) + D.dot(240, 276) + D.w('240,276 240,384 14,384 14,276 64,276') + D.dot(64, 276) +
    D.t(250, 290, 'counterbalance valve', 'bs', 'start') + D.t(250, 304, 'on each cylinder', 'bs', 'start') +
    D.box(600, 40, 200, 48, 'Sequence PLC', 'at least one pin set in', 'plc') + D.pa('598,164 502,164', 'dash') + D.w('700,88 700,164 598,164', '', 'dsh') +
    D.box(600, 250, 200, 48, 'Pin-in / pin-out sensors', 'on every pin', 'sns', '', 'alt') + D.pa('760,250 760,92', 'dash') +
    D.w('600,312 200,312', '', 'dsh') + D.dot(202, 312) +
    D.t(330, 360, 'As drawn: the leg moves up relative to the hull = jack down (hull lowering) or leg raising.', 'bs', 'start'),
  steps: [
    { t: 'Moving pins in', d: 'With the fixed pins holding the leg, the moving-yoke pins are inserted into the next pin-hole.', show: ['y1', 'm1i', 'fi', 'mk1'] },
    { t: 'Fixed pins out', d: 'Only after the moving pins prove "in" may the fixed pins be withdrawn – the PLC checks the pin sensors.', show: ['y1', 'm1i', 'fo', 'mk1'] },
    { t: 'Stroke', d: 'The cylinders stroke: hull and leg move relative to each other by one stroke (see the leg mark). As drawn this is the jack-down direction; for jack up the stroke is reversed. Counterbalance valves hold the load if pressure is lost.', show: ['y2', 'm2i', 'fo', 'mk2', 'ar'] },
    { t: 'Fixed pins in', d: 'The fixed pins engage the hole now level with the fixed yoke.', show: ['y2', 'm2i', 'fi', 'mk2'] },
    { t: 'Moving pins out', d: 'With the fixed pins proven in, the moving pins are withdrawn.', show: ['y2', 'm2o', 'fi', 'mk2'] },
    { t: 'Yoke returns', d: 'The cylinders return the empty yoke to the next hole, ready for the next cycle. Leg position is counted in pin-hole steps plus cylinder stroke.', show: ['y1', 'm1o', 'fi', 'mk2'] }],
  keys: {
    leg: ['Leg with pin-holes', 'The pins engage holes in the leg. Leg position is often counted in pin-hole steps plus cylinder stroke.'],
    my: ['Moving yoke', 'Carries the moving pins and travels with the cylinder stroke.'],
    fy: ['Fixed yoke', 'Holds the leg while the moving yoke is repositioned. Must be engaged before the moving pins are withdrawn.'],
    cyl: ['Main jacking cylinders', 'Provide the lifting force between hull and yoke; several per leg, often with position transducers. Counterbalance / load-holding valves are mounted on them.'],
    hpu: ['HPU', 'Electric motor-driven pumps (usually duty / standby, often variable displacement). Large consumers – starting sequence and PMS permission apply.'],
    vlv: ['Directional and proportional valves', 'Control cylinder direction and speed: solenoid coils, amplifier cards, spool feedback. Oil cleanliness is critical – contamination makes valves stick.'],
    plc: ['Sequence PLC', 'Ensures at least one set of pins is always engaged. A pin sensor fault stops the sequence.'],
    sns: ['Pin-in / pin-out sensors', 'Limit switches or proximity sensors on every pin – critical interlocks.'] } }); };
  const NF3 = () => { const D = ETO.D; const tr = (pts, c) => `<polyline points="${pts}" fill="none" stroke="${c}" stroke-width="2.8" stroke-linejoin="round"/>`;
const band = (x1, x2, k) => `<g data-v="${k}"><rect x="${x1}" y="40" width="${x2 - x1}" height="250" fill="color-mix(in srgb,#f59e0b 18%,transparent)"/></g>`;
const ev = (x, a, b) => `<line x1="${x}" y1="44" x2="${x}" y2="290" stroke="var(--line-2)" stroke-dasharray="3 4"/>` + D.t(x, 306, a, 'bs') + (b ? D.t(x, 320, b, 'bs') : '');
return ETO.fig({ id: 'jbr', title: 'Brake and torque sequence of one jacking drive (typical, not to scale)', w: 860, h: 380, minw: 680,
  svg: band(180, 255, 'b1') + band(288, 320, 'b2') + band(320, 402, 'b3') + band(556, 624, 'b4') + band(632, 722, 'b5') +
    D.t(150, 22, 'START', 'zn', 'start') + D.t(556, 22, 'STOP', 'zn', 'start') +
    ev(180, 'start') + ev(290, 'release', 'command') + ev(320, '', '') + D.t(320, 336, 'released', 'bs') + D.t(320, 350, 'feedback', 'bs') + ev(560, 'stop') + ev(640, 'brake', 'applied') + ev(720, 'torque', 'removed') +
    D.hs('tq', D.t(20, 96, 'Drive torque', 'lb', 'start') + tr('150,116 190,116 250,70 690,70 720,116 840,116', '#2563eb')) +
    D.hs('bk', D.t(20, 176, 'Brake released', 'lb', 'start') + tr('150,196 296,196 312,150 640,150 656,196 840,196', '#d97706')) +
    D.hs('sp', D.t(20, 256, 'Speed', 'lb', 'start') + tr('150,276 340,276 400,230 560,230 620,276 840,276', '#16a34a')) +
    `<g data-v="bad">` + `<polyline class="fp" points="560,70 600,70 610,116 650,116" fill="none" stroke-width="2.6"/>` + D.t(548, 100, 'torque gone before brake holds', 'warn', 'end') + D.t(548, 116, '→ load can slip', 'warn', 'end') + `</g>` +
    D.t(20, 372, 'Brakes are spring-applied: loss of power or E-stop applies all brakes.', 'bs', 'start'),
  steps: [
    { t: 'Build holding torque', d: 'The drive magnetises the motor and builds holding torque at zero speed while the brake is still applied (closed-loop vector control gives full torque at zero speed).', show: ['b1'] },
    { t: 'Release the brake', d: 'Brake release command. The load is now held by the drive torque.', show: ['b2'] },
    { t: 'Feedback, then ramp', d: 'Brake-released feedback (where fitted), then the speed ramps up.', show: ['b3'] },
    { t: 'Ramp to zero', d: 'Stop: the drive ramps to zero speed while holding torque.', show: ['b4'] },
    { t: 'Brake on, then torque off', d: 'The brake is applied, a short delay follows, then the torque is removed.', show: ['b5'] },
    { t: 'What brake / torque proving prevents', d: 'If torque is removed before the brake holds – or the brake opens before torque is established – the load can slip. Brake / torque proving logic prevents this on many systems.', show: ['bad'] }],
  keys: {
    tq: ['Drive torque', 'Holding torque is established before the brake opens and kept until the brake holds again.'],
    bk: ['Brake released', 'Spring-applied, electrically released. Check air gap, coil resistance and release supply (often via a rectifier module).'],
    sp: ['Speed', 'Speed only ramps up after the brake is released and is back at zero before the brake is applied.'] } }); };
  const NF4 = () => { const D = ETO.D; const X = (x, y) => `<path d="M${x - 8} ${y - 8}l16 16M${x + 8} ${y - 8}l-16 16" stroke="#dc2626" stroke-width="3.2" stroke-linecap="round"/>`;
return ETO.fig({ id: 'jrg', title: 'Where the energy goes – jacking up and jacking down', w: 860, h: 400, minw: 680,
  svg: D.gen(60, 60, '', 'gen') + D.gen(130, 60, '', 'gen') + D.w('60,79 60,170') + D.w('130,79 130,170') +
    D.box(20, 170, 150, 60, 'Switchboard', 'generators online', 'swb') + D.w('170,200 210,200') +
    D.box(210, 170, 130, 60, 'Rectifier', 'diode or AFE', 'rec') + D.w('340,200 390,200') +
    D.box(390, 170, 90, 60, 'DC bus', 'capacitors', 'dc') + D.w('480,200 530,200') +
    D.box(530, 170, 140, 60, 'Inverter', 'one per motor / group', 'inv') + D.w('670,200 724,200') +
    D.mot(740, 200, '', 'mot') + D.t(740, 246, 'jacking motor', 'lb') + D.t(740, 262, '(+ brake)', 'bs') +
    D.w('420,230 420,290') + D.dot(420, 230) + D.box(370, 290, 100, 46, 'Chopper', 'IGBT', 'chp') + D.w('470,313 530,313') +
    D.box(530, 290, 140, 46, 'Braking resistor', 'air / water cooled', 'res', '', 'alt') +
    `<g data-v="m">` + D.pa('170,150 710,150', 'c1') + D.t(430, 140, 'energy to the motors (motoring)', 'lb') + `</g>` +
    `<g data-v="r">` + D.pa('470,302 528,302', 'c2') + D.pa('440,236 440,288', 'c2') + D.t(600, 360, 'regenerated energy → heat', 'lb') + D.pa('724,184 724,150 488,150', 'c2') + `</g>` +
    `<g data-v="d">` + `<polyline class="fp" fill="none" points="388,150 350,150"/>` + X(368, 150) + D.t(270, 140, 'diode: no way back', 'bs') + `</g>` +
    `<g data-v="f">` + X(500, 313) + D.t(420, 380, 'DC bus over-voltage → drive trips, brakes apply, lowering stops', 'warn') + `</g>` +
    `<g data-v="a">` + D.pa('710,150 172,150', 'c2') + D.t(430, 140, 'energy returned to the switchboard (AFE)', 'lb') + D.t(200, 40, 'reverse power risk', 'warn', 'start') + D.t(200, 56, 'at low ship load → PMS', 'bs', 'start') + `</g>`,
  steps: [
    { t: 'Jack up – motoring', d: 'Lifting the hull: energy flows from the generators through the rectifier and DC bus to the motors. Jacking is one of the largest loads on board.', show: ['m'] },
    { t: 'Jack down – diode front end', d: 'Lowering the hull (or legs under load): the motors act as generators and feed the DC bus. A diode rectifier cannot return it, so the chopper switches it into the braking resistors.', show: ['r', 'd'] },
    { t: 'Chopper or resistor failed', d: 'Without the chopper / resistor the DC bus over-voltage trips the drive – lowering stops. Check resistor cooling and over-temperature switches.', show: ['d', 'f'] },
    { t: 'Active front end', d: 'An AFE returns the energy to the switchboard. At low ship load the generators may see reverse power – the PMS must handle this.', show: ['a'] }],
  keys: {
    gen: ['Generators', 'Run enough generators with margin for the peaks (breakaway, preload, extraction). During jack down they may be lightly loaded.'],
    swb: ['Main switchboard', 'Avoid starting other heavy consumers during jacking. A blackout applies all brakes – plan for recovery.'],
    rec: ['Rectifier', 'Diode (energy one way only) or active front end (AFE, energy both ways).'],
    dc: ['Common DC bus', 'Several inverters share it. Check capacitor condition, voltage during regeneration and fuses.'],
    inv: ['Inverter', 'One per motor or per group, closed-loop vector / torque control.'],
    mot: ['Jacking motor', 'Acts as a generator when lowering under load.'],
    chp: ['Brake chopper', 'Switches surplus DC bus energy into the resistor. Check IGBT, resistor value and insulation, over-temperature sensor.'],
    res: ['Braking resistor', 'Burns regenerated energy as heat; check its cooling (air or water) and over-temperature switches.'] } }); };
  const NF5 = () => { const D = ETO.D; const brace = [40, 100, 160, 220].map(y => `M100 ${y}L240 ${y + 30}L100 ${y + 60}`).join('');
return ETO.fig({ id: 'jrpd', title: 'Rack phase difference and hull level – what the jacking PLC watches', w: 860, h: 400, minw: 680,
  svg: `<path d="M170 20V250" stroke="var(--mut)" stroke-width="2" stroke-dasharray="5 5"/>` + D.t(176, 16, 'chord C (behind)', 'bs', 'start') +
    D.hs('chd', `<path class="w" d="M100 20V250M240 20V250${brace}"/>`) + D.t(92, 30, 'A', 'lb', 'end') + D.t(250, 30, 'B', 'lb', 'start') +
    D.hs('rpd', `<path d="M88 120h24M228 146h24" stroke="#dc2626" stroke-width="4"/><path d="M112 120H300M252 146H300" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="4 3"/>` + D.pa('300,133 300,120', 'fp') + D.pa('300,133 300,146', 'fp')) + D.t(308, 138, 'RPD', 'warn', 'start') +
    D.hs('hull', `<rect class="blk" x="40" y="250" width="290" height="70" rx="8"/>`) + D.t(185, 300, 'hull / jack-house', 'bl') +
    `<circle class="sym" cx="100" cy="268" r="10"/><circle class="sym" cx="240" cy="268" r="10"/>` +
    D.pa('330,268 360,268 360,180 398,180', 'dash') + D.pa('330,306 380,306 380,286 398,286', 'dash') +
    D.box(400, 156, 170, 48, 'Leg / chord position', 'encoders · counting', 'pos') +
    D.box(400, 262, 170, 48, 'Inclinometers', 'hull trim and heel', 'inc') +
    D.box(620, 156, 180, 48, 'Pinion / chord loads', 'drive torque or load pins', 'lds') +
    D.box(560, 40, 200, 56, 'Jacking PLC / HMI', 'compares with limits', 'plc') +
    D.pa('485,156 485,68 558,68', 'dash') + D.pa('710,156 710,98', 'dash') + D.pa('570,286 600,286 600,98', 'dash') +
    D.box(620, 262, 200, 48, 'Alarm · stop / restrict', 'direction or jacking', 'out', '', 'red') + D.pa('760,68 810,68 810,260', 'dash') +
    D.t(40, 350, 'RPD limits are set by the leg designer. High RPD = the leg is bending / inclined and chord loads are uneven.', 'bs', 'start') +
    D.t(40, 368, 'Hull level is kept within limits by jacking the legs individually.', 'bs', 'start'),
  keys: {
    chd: ['Leg chords', 'A 3-chord truss leg: each chord has its own rack and pinions in the jack-house.'],
    rpd: ['Rack phase difference (RPD)', 'The difference in vertical position between the racks of the chords of one leg. Limits come from the leg designer and trigger alarms and stop functions.'],
    hull: ['Hull / jack-house', 'Pinions on every chord. Fixation / locks must be released before jacking.'],
    pos: ['Leg and chord position', 'Leg travel / penetration and per-chord position, from encoders on idler pinions, counting systems or motor encoders.'],
    inc: ['Inclinometers', 'Hull trim and heel; legs are jacked to keep the hull level within limits.'],
    lds: ['Pinion / chord loads', 'From drive torque or load sensors; alarms on overload and imbalance between chords and legs.'],
    plc: ['Jacking PLC / HMI', 'Coordinates all legs and compares position, load, RPD and inclination with the limits.'],
    out: ['Interlock action', 'Overload, RPD and inclination limits stop jacking or restrict direction. Loss of encoder, brake feedback or communication stops the affected group.'] } }); };
  const NF6 = () => { const D = ETO.D; const leg = (x, cy) => `<rect x="${x - 10}" y="${Math.max(4, cy - 330)}" width="20" height="${cy - 10 - Math.max(4, cy - 330)}" fill="color-mix(in srgb,var(--accent) 10%,var(--card))" stroke="var(--accent)" stroke-width="1.8"/><path d="M${x - 38} ${cy - 10}H${x + 38}L${x + 26} ${cy + 10}H${x - 26}Z" fill="color-mix(in srgb,var(--accent) 22%,var(--card))" stroke="var(--accent)" stroke-width="1.8"/>`;
const hull = y => `<rect class="blk" x="170" y="${y}" width="520" height="40" rx="8"/>` + D.t(430, y + 25, 'hull', 'bl');
const sc = (k, hy, cy, extra) => `<g data-v="${k}">${leg(250, cy)}${leg(610, cy)}${hull(hy)}${extra || ''}</g>`;
const lk = y => `<rect x="236" y="${y - 6}" width="28" height="8" fill="#16a34a"/><rect x="596" y="${y - 6}" width="28" height="8" fill="#16a34a"/>` + D.t(700, y + 2, 'locks engaged', 'lb', 'start');
const jet = cy => [250, 610].map(x => `<path d="M${x - 30} ${cy + 14}l-10 12M${x} ${cy + 14}v14M${x + 30} ${cy + 14}l10 12M${x - 34} ${cy - 14}l-8 -10M${x + 34} ${cy - 14}l8 -10" stroke="#2563eb" stroke-width="2"/>`).join('');
return ETO.fig({ id: 'jops', title: 'Jack-up operation sequence (side view, not to scale)', w: 860, h: 400, minw: 680,
  svg: D.hs('sea', `<rect x="0" y="200" width="860" height="140" fill="color-mix(in srgb,#2563eb 12%,var(--field))"/><path d="M0 200H860" stroke="#2563eb" stroke-width="1.6"/>`) + D.t(850, 194, 'sea level', 'bs', 'end') +
    D.hs('bed', `<rect x="0" y="340" width="860" height="60" fill="color-mix(in srgb,#a16207 22%,var(--field))"/><path d="M0 340H860" stroke="#a16207" stroke-width="1.6"/>`) + D.t(850, 390, 'seabed', 'bs', 'end') +
    sc('s1', 180, 290, D.pa('300,250 300,300', 'c2') + D.pa('660,250 660,300', 'c2')) +
    sc('s2', 180, 330, D.t(430, 290, 'touch-down: load increase', 'lb')) +
    sc('s3', 150, 356, D.t(430, 236, 'preload · hold · watch penetration', 'lb') + D.pa('430,110 430,146', 'c2')) +
    sc('s4', 60, 356, D.pa('720,150 720,102', '') + D.pa('720,150 720,198', '') + D.t(730, 155, 'air gap', 'lb', 'start')) +
    sc('s5', 60, 356, lk(60)) +
    sc('s6', 180, 356, D.pa('720,66 720,176', 'c2') + D.t(730, 120, 'regeneration', 'lb', 'start')) +
    sc('s7', 180, 326, jet(326) + D.pa('300,330 300,290', 'c1') + D.pa('660,330 660,290', 'c1') + D.t(430, 290, 'hull buoyancy pulls · jetting', 'lb')),
  steps: [
    { t: 'Lower legs', d: 'On location, within the weather and sea-state limits: legs are lowered with the hull afloat; the legs carry only their own weight.', show: ['s1'] },
    { t: 'Touch-down', d: 'Seabed contact is detected by the load increase. Leg impact on the seabed in waves can damage legs and pinions.', show: ['s2'] },
    { t: 'Preload at minimum air gap', d: 'Legs are loaded to the specified preload (typically above the maximum expected storm leg load) by ballast and / or jacking, with the hull at minimum air gap – if a leg punches through, the hull settles in the water. Hold for the required time and watch penetration.', show: ['s3'] },
    { t: 'Jack up', d: 'All legs lift the hull to the planned air gap, keeping it level and RPD within limits. Peak electrical load – run enough generators.', show: ['s4'] },
    { t: 'Locks engaged', d: 'Fixation / locks hold the hull; the jacking drives are stopped or isolated as the procedures require.', show: ['s5'] },
    { t: 'Jack down', d: 'Locks released, hull lowered into the water. The motors regenerate – resistors or AFE; watch for low generator load / reverse power.', show: ['s6'] },
    { t: 'Leg extraction', d: 'Hull buoyancy provides the main pull-out force; jetting may be needed. Watch for sudden release and keep the hull level.', show: ['s7'] }],
  keys: {
    sea: ['Sea', 'Touch-down, preload and extraction only within the wave height, period, wind and current limits of the operations manual.'],
    bed: ['Seabed', 'Penetration is compared with the expected values from the site-specific assessment.'] } }); };
  const S = [
    ['overview', '🏗️', 'Overview', () =>
      `<p>A <b>jack-up</b> is a self-elevating unit (drilling rig, liftboat, wind-turbine installation vessel, accommodation unit) with three or more legs that are lowered to the seabed so the hull can be lifted clear of the sea. The <b>jacking system</b> moves the legs relative to the hull: it lowers the legs, preloads the soil, lifts the hull to the working air gap, holds it there, and later lowers the hull and extracts the legs.</p>` +
      H('Two main technologies') + TB(['Type', 'Principle', 'Typical use'], [
        ['Rack-and-pinion (electric)', 'Many electric motors with gearboxes drive pinions engaging racks on the leg chords; continuous motion', 'Most drilling rigs and modern wind-installation vessels; truss legs (3 or 4 chords) or some cylindrical legs'],
        ['Rack-and-pinion (hydraulic motors)', 'As above but pinions driven by hydraulic motors fed from an HPU', 'Some liftboats and smaller units'],
        ['Pin-and-yoke / hydraulic cylinder', 'Hydraulic cylinders move a yoke; pins engage holes in the leg; stepwise (climbing) motion', 'Liftboats, older and smaller units, many cylindrical-leg designs']]) +
      `<p>🧊 See one in 3D, cut open, jacking up and down: ${A('jacking3d.html', 'Jacking Unit 3D Model')}. The spring brake alone: ${A('brake3d.html', 'Motor Brake 3D Model')}.</p>` +
      H('Main sub-systems') + L([
        '<b>Jacking units</b> per leg (motors / gearboxes / brakes / pinions, or cylinders / yokes / pins).',
        '<b>Drives / power</b>: VFDs and DC bus for electric systems; HPU, pumps, valves and accumulators for hydraulic systems.',
        '<b>Fixation / locking system</b> (rack chocks, leg locks, pins) to hold the hull in the elevated condition without loading the gearing.',
        '<b>Jacking control system</b>: PLC, HMI, leg position, load monitoring, RPD, inclination, alarms and interlocks.',
        '<b>Power plant</b>: generators and switchboard supplying the large jacking load.']) +
      H('Why it matters') + L([
        'Jacking operations are among the most critical operations on a jack-up – leg damage, punch-through or loss of hull level can lead to loss of the unit.',
        'The ETO is responsible for most of the drives, brakes, control and monitoring – reliability during a jacking window is essential.']) +
      `<p>Related pages: ${A('jacking.html', 'Jacking System')}, ${A('vfd.html', 'VFDs & Drives')}, ${A('plant.html', 'Power Plant &amp; Load Balance')}.</p>` + NOTE
    ],
    ['electric', '⚙️', 'Electric rack-and-pinion system', () =>
      `<p>🧊 A whole vessel with four lattice legs, 48 motors, drives, braking resistors and ratchet chocks: ${A('liftboat3d.html', 'Lattice-Leg Jack-Up 3D Model')}.</p>` +
      `<p>Each leg chord carries a <b>rack</b> (one or two-sided). Each leg has a number of <b>jacking units</b> (pinions) arranged on the chords inside the jack-house / leg well. Large units may have many pinions per leg (often in the order of 12–24 per leg on a 3-chord truss leg – design dependent).</p>` +
      TB(['Component', 'Function', 'Typical notes'], [
        ['AC induction motor', 'Drives one pinion through a gearbox', 'Squirrel-cage, often IP56 or better, with space heaters and thermistors / PT100'],
        ['Motor brake', 'Fail-safe spring-applied, electrically released brake on the motor shaft (usually on the non-drive end)', 'Holds the load when de-energised; released by the drive sequence; must be able to hold static and dynamic loads'],
        ['Gearbox', 'Large reduction (planetary) to give high torque at low pinion speed', 'Oil level, temperature, condition monitoring; slow jacking speed (typically well under 1 m/min)'],
        ['Pinion and rack', 'Converts torque into vertical force on the chord', 'Tooth wear, lubrication, alignment and backlash checked regularly'],
        ['Encoder / speed sensor', 'Motor speed feedback for closed-loop vector control and slip / brake monitoring', 'Incremental encoders common; cable and connector faults are frequent'],
        ['Load measurement', 'Pinion load from motor torque (drive) or load pins / strain gauges', 'Used for overload alarms and load balancing between chords and legs'],
        ['Leg position sensors', 'Measure leg travel / penetration relative to hull', 'Encoders on idler pinions, counting systems, or calculated from motor encoders'],
        ['Inclinometers', 'Hull trim and heel', 'Used to keep the hull level during jacking'],
        ['Fixation system', 'Rack chocks or leg locks clamping the chords', 'Takes the elevated hull load off the pinions / gears (design dependent)']]) +
      NF1() + H('Grouping') + L([
        'Motors are grouped per <b>chord</b> and per <b>leg</b>; one VFD may drive one motor, a group of motors in parallel, or all motors of a chord – depends on design.',
        'Motors on the same chord must share load evenly; the drive / control system balances torque between chords to prevent overloading a single pinion.',
        'Leg <b>chord numbering</b>, motor numbering and the cabling from jack-house to drive room must be known – drawings are essential when fault finding.']) + NOTE
    ],
    ['hydraulic', '🛢️', 'Hydraulic jacking system', () =>
      `<p>🧊 See a whole barge jack itself up with pins and yokes in 3D: ${A('jackup3d.html', 'Jack-up Barge 3D Model')}.</p>` +
      `<p><b>Pin-and-yoke</b> (also called pin-hole) systems move the hull by hydraulic cylinders acting on a yoke (or ring) that engages the leg via pins. The motion is a series of strokes: engage pins, stroke the cylinders, engage the fixed pins, retract the moving pins, return the yoke – and repeat.</p>` +
      TB(['Component', 'Function', 'Typical notes'], [
        ['HPU (hydraulic power unit)', 'Electric motor-driven pumps supplying oil pressure', 'Usually duty / standby pumps; variable-displacement pumps common; tank, filters, coolers'],
        ['Main jacking cylinders', 'Provide the lifting force between hull and yoke', 'Several per leg; position transducers on cylinders on many systems'],
        ['Moving yoke / upper ring', 'Carries pins that engage the leg holes', 'Travels with cylinder stroke'],
        ['Fixed yoke / lower pins', 'Hold the leg while the moving yoke is repositioned', 'Must be engaged before moving pins are withdrawn'],
        ['Pin cylinders', 'Insert and withdraw pins', 'Pin-in / pin-out limit switches or proximity sensors – critical interlocks'],
        ['Directional and proportional valves', 'Control cylinder direction and speed', 'Solenoid coils, amplifier cards, spool feedback'],
        ['Counterbalance / load-holding valves', 'Prevent uncontrolled lowering if pressure is lost', 'Pilot-operated check valves mounted on cylinders'],
        ['Accumulators', 'Store energy for pin operation, emergency functions or pressure smoothing', 'Gas precharge (nitrogen) must be checked; pressure vessels'],
        ['Hydraulic motor rack-and-pinion (variant)', 'Hydraulic motors with brakes drive pinions instead of cylinders', 'Brakes often hydraulically released, spring applied']]) +
      NF2() + H('Key points') + L([
        'The sequence logic (PLC) ensures that <b>at least one set of pins is always engaged</b> – pin sensor faults stop the sequence.',
        'Oil cleanliness is critical: contamination causes valve sticking and cylinder damage.',
        'Leg position is often counted in pin-hole steps plus cylinder stroke.',
        'The HPU electric motors are large consumers – starting sequence and PMS permission apply.']) + NOTE
    ],
    ['drives', '🔌', 'Drives, brakes & regeneration', () =>
      H('Variable frequency drives') + L([
        'Jacking motors are normally controlled by <b>VFDs</b> in closed-loop (encoder) vector / torque control to give full torque at zero speed – essential to hold a load before the brake opens.',
        'Typical architecture: a common <b>DC bus</b> fed by a rectifier (diode or active front end) with several inverters connected – one per motor or per group.',
        'Drive parameters (torque limits, speed ramps, brake timing, load sharing) are set by the maker – changes only under Management of Change.',
        'More details in ' + A('vfd.html', 'VFDs & Drives') + '.']) +
      H('Brake sequence (typical)') + L([
        '<b>Start</b>: drive magnetises the motor and builds holding torque at zero speed → brake release command → brake-released feedback (where fitted) → speed ramp.',
        '<b>Stop</b>: ramp to zero speed while holding torque → brake applied → short delay → torque removed.',
        'If torque is removed before the brake holds, or the brake opens before torque is established, the load can slip – <b>brake / torque proving</b> logic prevents this on many systems.',
        'Brakes are <b>fail-safe</b> (spring-applied): loss of power or E-stop applies all brakes.']) +
      NF3() + H('Regeneration when lowering') + L([
        'When lowering the hull (jack down) or lowering legs under load, the motors act as <b>generators</b> and feed energy back into the DC bus.',
        'With a diode rectifier this energy cannot return to the network – <b>brake choppers</b> switch it into <b>braking resistors</b>; without them the DC bus over-voltage trips the drive.',
        'Active front-end (AFE) drives can return energy to the switchboard – then generators may see reverse power if load is low; PMS must handle this.',
        'Check braking-resistor cooling (air or water) and over-temperature switches; a failed chopper stops the lowering operation.']) +
      NF4() + TB(['Item', 'Typical check'], [
        ['Brake air gap', 'Measured to maker limits; adjust or replace friction disc'],
        ['Brake release voltage / coil', 'Coil resistance and supply (often via rectifier module); release confirmed'],
        ['Brake chopper', 'IGBT, resistor value and insulation, over-temperature sensor'],
        ['DC bus', 'Capacitor condition, voltage during regeneration, fuses'],
        ['Encoder', 'Signal quality, shielding, connector, pulse count']]) + NOTE
    ],
    ['control', '🖥️', 'Control system, modes & monitoring', () =>
      `<p>The <b>jacking control system</b> (usually PLC-based with one or more HMI panels in the jacking control room and local panels at each leg) coordinates all legs, protects the structure and gives the operator the information needed to jack safely.</p>` +
      TB(['Mode', 'Purpose'], [
        ['Leg lowering (afloat)', 'Lower legs to the seabed; hull afloat, legs carry only their own weight'],
        ['Preload', 'Load the legs (often one or two at a time, or with ballast water) to test the soil beyond the expected operational load'],
        ['Jack up (hull lifting)', 'All legs lift the hull together while keeping it level'],
        ['Jack down (hull lowering)', 'Lower the hull back to the water – regenerative operation'],
        ['Leg extraction / pulling', 'Pull legs out of the soil using the hull buoyancy; may need jetting'],
        ['Single leg / single chord', 'Maintenance or correction of individual legs or chords – restricted, often key-switch protected'],
        ['Local / maintenance', 'Control from local panels at the leg for testing']]) +
      H('Monitoring functions') + L([
        '<b>Leg position</b> and <b>penetration</b> – relative movement of each leg; compared to the expected values from the site assessment.',
        '<b>Pinion / chord loads</b> – load per pinion or chord from drive torque or load sensors; alarms on overload and imbalance.',
        '<b>Rack Phase Difference (RPD)</b> – the difference in vertical position between the racks of the chords of one leg. High RPD means the leg is bending / inclined and chord loads are uneven; limits are set by the leg designer and trigger alarms and stop functions.',
        '<b>Hull inclination</b> – trim and heel; legs are jacked to keep the hull level within limits.',
        '<b>Leg inclination / leg-hull guide loads</b> on some units.',
        '<b>Motor / drive status</b>: running, faults, temperature, brake status, encoder faults.',
        '<b>Hydraulic systems</b>: pressure, oil level and temperature, filter differential pressure, pin position.']) +
      NF5() + H('Interlocks (typical)') + L([
        'Fixation / locks must be released before jacking; jacking blocked while locks are engaged.',
        'Overload, RPD and inclination limits stop jacking or restrict direction.',
        'Loss of encoder, brake feedback or communication stops the affected group.',
        'Emergency stop applies brakes and removes drive torque on all legs.']) + NOTE
    ],
    ['ops', '🚦', 'Operations & power plant', () =>
      H('Typical operation sequence') + L([
        '<b>Approach & positioning</b> – move on location (tow, DP or anchors); check site survey, weather window and sea state limits.',
        '<b>Lower legs</b> – legs lowered until seabed contact (touch-down detected by load increase).',
        '<b>Preload</b> – legs loaded to the specified preload (typically above the maximum expected storm leg load) by ballast and / or jacking; hold for the required time while monitoring penetration.',
        '<b>Jack up</b> – lift the hull clear of the water to the planned air gap, keeping the hull level and RPD within limits.',
        '<b>Engage fixation / locks</b> – hold the hull; stop or isolate the jacking drives as required by procedures.',
        '<b>Jack down</b> – release locks, lower the hull into the water (regeneration).',
        '<b>Leg extraction</b> – pull legs out of the soil; jetting may be required; watch for sudden release.']) +
      NF6() + H('Punch-through awareness') + L([
        'A <b>punch-through</b> is a sudden, uncontrolled penetration of a leg when a strong soil layer over a weak layer fails – the hull may tilt severely.',
        'Preload is done with the hull at minimum air gap (just clear of or in the water) so that if a leg punches through, the hull settles in the water and damage is limited.',
        'Watch leg penetration and loads closely; keep jacking ready to react; follow the site-specific procedures.']) +
      H('Power plant and generator loading') + L([
        'Jacking is one of the largest electrical loads on board – total jacking motor power may be several MW on large units.',
        'Run enough generators with margin for the peak (start / breakaway torque, preload, extraction); agree the configuration before the operation.',
        'During <b>jack down</b> regenerated energy is burned in resistors or returned (AFE) – low generator load and reverse power may become an issue.',
        'Avoid starting other heavy consumers during jacking; blackout during jacking applies all brakes – plan for recovery.',
        'See ' + A('plant.html', 'Power Plant &amp; Load Balance') + ' for load calculations and ' + A('jacking.html', 'Jacking System') + '.']) +
      H('Weather and sea-state limits') + L([
        'Jacking (leg touch-down, preload, extraction) is allowed only within the wave height, period, wind and current limits of the operations manual – leg impact on the seabed in waves can damage legs and pinions.',
        'Elevated survival limits and afloat limits differ; check the marine operations manual and the site-specific assessment.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'The jacking <b>single-line diagram</b>: supply from the switchboard, rectifiers / DC bus, drives per leg, brake choppers and resistors.',
        'Motor, brake and encoder numbering per leg and chord – and the cabling routes through the jack-house.',
        'The <b>brake sequence</b> and how brake release and torque proving work on your system.',
        'Where load, RPD and position signals come from, how they are calibrated and what the alarm / stop limits are.',
        'The jacking PLC / HMI: modes, interlocks, overrides (and who may use them), alarm history and event logs.',
        'Hydraulic systems: HPU motors and starters, valve solenoids, pin sensors, accumulators and their electrical interlocks.',
        'Fixation / locking system interlocks with the jacking system.',
        'Generator configuration required for jacking and the effect of regeneration on the plant.',
        'How to isolate a single motor / pinion safely (and its effect on the leg capacity) per the maker procedure.',
        'Backups of PLC programs and drive parameter sets; spare drives / encoders / brake parts on board.',
        'Being on standby during every jacking operation – faults must be fixed quickly within the weather window.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & testing', () =>
      TB(['Interval (typical)', 'Task'], [
        ['Before each jacking operation', 'Pre-jacking checklist: drives and HMI healthy, all motors and brakes ready, encoders OK, E-stops tested, generators online, locks status, hydraulic pressures and oil levels, communications'],
        ['During jacking', 'Monitor loads, RPD, inclination, motor temperatures, brake faults, DC bus and resistor temperatures; log readings'],
        ['After jacking', 'Review alarm and event logs, check brakes and resistors, record running hours'],
        ['Weekly (when elevated)', 'Space heaters on idle motors, HMI / PLC status, UPS for control, HPU oil level and leaks'],
        ['Monthly / per jacking cycle', 'Brake air gap and wear checks (sampled), encoder connectors, cable glands, rack and pinion lubrication and visual tooth inspection'],
        ['3–6 monthly', 'Insulation resistance of jacking motors and brake coils, gearbox oil sampling, hydraulic oil sampling and filter change, accumulator precharge check'],
        ['Yearly', 'Brake holding (static) tests, load-measurement calibration, emergency stop function tests of all legs, thermographic survey of drives and switchgear, protection settings check'],
        ['Class / 5-yearly', 'Jacking system survey with class, brake tests and load tests as required, gearbox and pinion inspections, NDT of racks / pinions per class']]) +
      H('Brake testing') + L([
        '<b>Static holding test</b>: the drive applies a defined torque against the closed brake (typically above the rated holding requirement) and checks that the motor does not rotate – encoder movement indicates slip.',
        'Many systems have an automatic brake test function in the HMI; results should be logged per motor.',
        'Failed brakes must be repaired or the motor isolated per maker procedure; check the effect on leg capacity before jacking.',
        'Brake tests are normally done with the hull afloat or with locks engaged, as stated in the maker procedure.']) + NOTE
    ],
    ['trouble', '🧰', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely causes', 'Checks / actions'], [
        ['Drive trips on overcurrent at start', 'Brake not releasing, mechanical binding, wrong motor phase, encoder fault', 'Check brake release voltage and feedback, encoder signals, motor insulation and phases'],
        ['DC bus overvoltage trip during jack down', 'Brake chopper or resistor failure, resistor over-temperature, ramp too fast', 'Check chopper IGBT, resistor value and cooling, temperature switch, drive parameters'],
        ['Encoder fault / speed deviation alarm', 'Damaged cable, loose connector, moisture, failed encoder', 'Check signal with scope or drive diagnostics, shield earthing, connector condition'],
        ['Brake slip detected / brake test failed', 'Worn lining, wrong air gap, oil contamination, weak springs', 'Measure air gap, inspect disc, replace per maker, retest'],
        ['Brake does not release', 'Coil open circuit, rectifier module failed, supply contactor, mechanical seizure', 'Measure coil resistance and supply voltage, check rectifier and contactor'],
        ['High RPD alarm', 'Uneven chord loads, a motor or chord not running, position sensor error', 'Stop, check which chord lags, motor and drive status, verify position sensor; correct per procedure'],
        ['Uneven pinion loads / overload alarm', 'Load sharing settings, motor isolated, calibration drift, rack damage', 'Compare torque readings, check calibrations and isolated motors, inspect rack'],
        ['Motor high temperature', 'Overload, blocked ventilation, failed fan, long jacking periods', 'Check load, cooling, thermistor circuit, allow cool-down'],
        ['HPU pressure low', 'Pump wear, relief valve set low or leaking, low oil level, motor fault', 'Check oil level, pump and relief settings, leaks, motor current'],
        ['Hydraulic sequence stops at pin step', 'Pin position sensor failed or misaligned, pin jammed, solenoid fault', 'Check sensor signal and target, solenoid coil and supply, pin mechanically'],
        ['Hydraulic cylinder creeps when holding', 'Leaking load-holding valve or cylinder seal', 'Engage locks / fixed pins, check counterbalance valve and seals'],
        ['Communication loss PLC – drives / remote I/O', 'Network cable, switch, node power supply, termination', 'Check network diagnostics and LEDs, supplies, connectors']]) + NOTE
    ],
    ['safety', '⛑️', 'Safety', () =>
      L([
        'Jacking is a <b>critical operation</b>: follow the operations manual, checklists and permit system; only authorised personnel operate the jacking system.',
        'Never override interlocks, load or RPD limits without the authority defined in the procedures (OIM / barge master) and a risk assessment.',
        'Work on jacking motors, brakes or drives only under <b>isolation and permit to work</b> – a released brake on a loaded pinion can let the leg or hull move.',
        'Hydraulic systems: release stored pressure and accumulators before opening; high-pressure oil injection injuries are serious.',
        'DC bus capacitors stay charged after isolation – wait the discharge time and verify zero voltage.',
        'Jack-house and leg-well areas: restricted access during jacking, risk of crushing between leg and hull, working at height.',
        'Brake resistors become very hot during jack down.',
        'Keep communication clear between the jacking control room, engine control room, bridge and the leg watch persons.',
        'Be ready for blackout or emergency stop during jacking – know the recovery procedure.']) + NOTE
    ],
    ['lessons', '📚', 'Common failures & lessons', () =>
      H('Common failures') + L([
        'Encoder cables and connectors in the jack-house (vibration, moisture, salt).',
        'Brake rectifier modules and brake coils; worn brake discs.',
        'Brake choppers and resistors during jack down.',
        'Drive IGBT / power module failures after long periods of inactivity or condensation.',
        'Motor insulation degradation when space heaters are off for long periods.',
        'Hydraulic pin sensors, solenoid valves and contaminated oil.',
        'Load measurement drift giving false overload or imbalance alarms.']) +
      H('Lessons learned') + L([
        'Test before the operation – brakes, E-stops, drives and HMI – not during the weather window.',
        'Keep the jack-house dry and heated: most electrical faults start with moisture.',
        'Keep spare drives, encoders, brake parts and PLC cards on board and know how to exchange them.',
        'Back up drive parameters and PLC programs; document every change.',
        'Do not ignore small RPD or load imbalances – they can indicate a failed motor, brake drag or leg damage.',
        'Punch-through and leg damage incidents are often linked to inadequate preload, poor site data or jacking outside limits – respect the procedures.',
        'Log all faults and actions – trends help predict failures.']) + NOTE
    ]
  ];
  ETO.page({
    title: 'Jacking Systems (Guide)', icon: '🏗️', accent: '#0284c7',
    subtitle: 'Jack-up jacking systems for the ETO – electric rack-and-pinion and hydraulic pin-and-yoke systems, drives, brakes and regeneration, control and monitoring (RPD, loads, position), operations, power plant, maintenance, troubleshooting and safety.',
    refs: ['Jacking system maker manuals', 'Unit operations / marine operations manual', 'Class rules for self-elevating units', 'SNAME 5-5A site-specific assessment'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
