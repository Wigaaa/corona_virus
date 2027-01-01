(function () {
  const { heading: H, stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const NOTE = '<p>General guidance, maker-neutral. The motor nameplate, the maker’s manual, class rules and the vessel’s procedures always govern – greasing data, test voltages and limits come from them.</p>';
  const red = (pts, arrow = true) => `<polyline class="ar fp" style="stroke-dasharray:none;stroke-width:2.6" points="${pts}"${arrow ? ' marker-end="url(#ah)"' : ''}/>`;
  const amb = (pts, arrow = true) => `<polyline class="ar c2" style="stroke-width:2.6" points="${pts}"${arrow ? ' marker-end="url(#ah)"' : ''}/>`;

  // ---------- Figure 1: motor cut-away ----------
  const F1 = () => { const D = ETO.D;
    const brg = (x, k) => D.hs(k, `<rect class="sym" x="${x - 10}" y="140" width="20" height="40" rx="3"/><circle cx="${x}" cy="148" r="4" fill="none" stroke="var(--accent)" stroke-width="1.6"/><circle cx="${x}" cy="172" r="4" fill="none" stroke="var(--accent)" stroke-width="1.6"/>`);
    const s = D.hs('fr', `<rect class="blk" x="170" y="80" width="360" height="180" rx="8"/>` + [92, 100, 108].map(y => `<line x1="236" y1="${y - 8}" x2="464" y2="${y - 8}" stroke="var(--line)" stroke-width="1.4"/>`).join('')) +
      D.hs('st', `<rect class="sym" x="236" y="96" width="228" height="38" rx="3"/><rect class="sym" x="236" y="186" width="228" height="38" rx="3"/>` + D.t(350, 120, 'Stator core + winding', 'bs')) +
      D.hs('ew', `<rect class="blk alt" x="214" y="98" width="20" height="34" rx="8"/><rect class="blk alt" x="466" y="98" width="20" height="34" rx="8"/><rect class="blk alt" x="214" y="188" width="20" height="34" rx="8"/><rect class="blk alt" x="466" y="188" width="20" height="34" rx="8"/>`) +
      D.hs('sh', `<rect class="hit" x="60" y="152" width="560" height="16"/><line x1="70" y1="160" x2="620" y2="160" stroke="var(--ink-2)" stroke-width="7" stroke-linecap="round"/>`) + D.t(612, 146, 'shaft → load', 'bs', 'end') +
      D.hs('ro', `<rect class="blk" x="244" y="142" width="212" height="36" rx="3" style="fill:color-mix(in srgb,#16a34a 10%,var(--card));stroke:#15803d"/>` + D.t(350, 165, 'Rotor (cage)', 'bs')) +
      brg(200, 'nde') + brg(500, 'de') +
      D.hs('fan', `<rect x="92" y="100" width="70" height="120" rx="10" fill="none" stroke="var(--mut)" stroke-width="1.6"/><path class="w" d="M127 128v64M110 140l34 40M144 140l-34 40"/>`) +
      D.hs('tb', `<rect class="blk alt" x="320" y="40" width="80" height="40" rx="5"/>` + D.w('360,40 360,14')) + D.t(410, 64, 'Terminal box', 'lb', 'start') + D.t(372, 22, 'cable', 'bs', 'start') +
      `<line class="ar" x1="200" y1="180" x2="200" y2="276"/><line class="ar" x1="500" y1="180" x2="500" y2="276"/>` +
      D.t(127, 240, 'Fan + cowl', 'bs') + D.t(200, 292, 'NDE bearing', 'bs') + D.t(500, 292, 'DE bearing', 'bs') + D.t(350, 278, 'Frame with cooling fins', 'bs');
    return ETO.fig({ id: 'mca', title: 'Induction motor (TEFC) – main parts, cut-away (simplified)', w: 660, h: 300, minw: 560, svg: s,
      keys: {
        fr: ['Frame and cooling fins', 'Totally enclosed frame – the fan blows air over the fins (TEFC, IC 411). Keep the fins clean: dirt and paint layers raise the winding temperature.'],
        st: ['Stator core and winding', 'Laminated core with the three-phase winding in its slots. Insulation class (e.g. F) and temperature rise are on the nameplate.'],
        ew: ['End windings', 'The winding ends outside the core – where contamination, vibration damage and phase-to-phase faults are often found.'],
        ro: ['Rotor (squirrel cage)', 'Laminated core with bars shorted by end rings. Broken bars show as current sidebands and vibration (condition monitoring).'],
        sh: ['Shaft', 'Drive end (DE) carries the coupling or pulley to the load.'],
        nde: ['Non-drive-end (NDE) bearing', 'Often the locating or the free bearing depending on design. On larger inverter-fed motors often insulated to stop circulating bearing currents.'],
        de: ['Drive-end (DE) bearing', 'Carries the load-side forces – belt drives need a suitable (often roller) bearing. Greased per the lubrication plate.'],
        fan: ['Fan and cowl', 'Shaft-mounted fan: cooling falls at low speed – important for motors on VFDs running slowly (separate fan may be needed).'],
        tb: ['Terminal box', 'Winding ends U1–U2, V1–V2, W1–W2, the cable entry and the earth terminal. Gland and gasket keep the IP rating.'] } }); };

  // ---------- Figure 2: terminal box star / delta ----------
  const F2 = () => { const D = ETO.D;
    const T = (x, y, l) => `<circle class="sym" cx="${x}" cy="${y}" r="9"/>` + (y < 120 ? D.t(x - 14, y + 5, l, 'lb', 'end') : D.t(x, y + 30, l, 'lb'));
    const panel = (x0, star) => { const c = [x0 + 50, x0 + 130, x0 + 210];
      return `<rect class="blk" x="${x0}" y="60" width="260" height="150" rx="10"/>` +
        c.map((x, i) => D.w(`${x},20 ${x},91`) + D.t(x + 8, 32, ['L1', 'L2', 'L3'][i], 'bs', 'start')).join('') +
        (star ? D.hs('ky', `<polyline class="w" style="stroke-width:6;color:#d97706" points="${c[0]},170 ${c[2]},170"/>`) : D.hs('kd', c.map(x => `<polyline class="w" style="stroke-width:6;color:#d97706" points="${x},100 ${x},170"/>`).join(''))) +
        D.hs('tm', T(c[0], 100, 'U1') + T(c[1], 100, 'V1') + T(c[2], 100, 'W1') + T(c[0], 170, 'W2') + T(c[1], 170, 'U2') + T(c[2], 170, 'V2')) +
        D.t(x0 + 130, 238, star ? 'Star (Y): one link across W2 – U2 – V2' : 'Delta (Δ): three vertical links', 'bl'); };
    const s = panel(40, true) + panel(400, false);
    return ETO.fig({ id: 'mtb', title: 'Terminal box links – star and delta (IEC terminal marking)', w: 700, h: 260, minw: 560, svg: s,
      keys: {
        tm: ['Terminals', 'Winding U is U1–U2, V is V1–V2, W is W1–W2. The bottom row is offset (W2 U2 V2) so that straight vertical links give delta.'],
        ky: ['Star link', 'One bar joins W2, U2 and V2 – the star point. Each winding sees line voltage ÷ √3.'],
        kd: ['Delta links', 'Three bars: U1–W2, V1–U2, W1–V2. Each winding sees the full line voltage.'] } }); };

  // ---------- Figure 3: winding fault types ----------
  const F3 = () => { const D = ETO.D, ys = [70, 140, 210], ph = ['U', 'V', 'W'];
    const num = (x, y, n) => `<circle cx="${x}" cy="${y}" r="10" fill="#dc2626"/>` + D.t(x, y + 4, n, '') .replace('<text', '<text style="fill:#fff;font-weight:800;font-size:12px"');
    const s = ys.map((y, i) => D.t(50, y + 5, ph[i], 'lb', 'end') + D.dot(60, y) + (i === 1 ? D.w(`60,${y} 104,${y}`) + D.w(`126,${y} 180,${y}`) : D.w(`60,${y} 180,${y}`)) +
        `<rect class="sym" x="180" y="${y - 12}" width="240" height="24" rx="4"/>` + D.t(300, y + 4, `${ph[i]}1 – ${ph[i]}2`, 'bs') + D.w(`420,${y} 520,${y}`) + D.dot(520, y)).join('') +
      D.w('520,70 520,210') + D.t(530, 145, 'star point', 'bs', 'start') +
      D.hs('fe', `<line class="hull" x1="160" y1="262" x2="560" y2="262"/>` + D.t(560, 252, 'frame / earth', 'bs', 'end')) + D.w('360,262 360,270') + D.earth(360, 270) +
      D.hs('f1', `<path class="flt" d="M262 224l-10 16h8l-9 18 17-22h-8l9-12z"/>` + num(286, 244, 1)) +
      D.hs('f2', `<path class="flt" d="M232 84l-10 18h8l-9 22 17-26h-8l9-14z"/>` + num(212, 105, 2)) +
      D.hs('f3', `<rect class="blk red" x="350" y="${ys[0] - 12}" width="40" height="24" rx="3"/>` + num(402, 44, 3)) +
      D.hs('f4', `<path d="M106 132l18 16M124 132l-18 16" stroke="#dc2626" stroke-width="3"/>` + num(115, 112, 4)) +
      D.t(590, 70, 'Fault types', 'bl', 'start') + [['1', 'Earth fault'], ['2', 'Phase-to-phase'], ['3', 'Inter-turn (shorted turns)'], ['4', 'Open circuit']].map(([n, t], i) => D.t(590, 96 + 22 * i, `${n}  ${t}`, 'bs', 'start')).join('');
    return ETO.fig({ id: 'mwf', title: 'Stator winding faults – where they occur (star-connected, simplified)', w: 780, h: 300, minw: 600, svg: s,
      keys: {
        fe: ['Frame / earth', 'The stator core and frame are earthed through the protective earth conductor.'],
        f1: ['1 – Earth fault', 'Insulation between a winding and the core fails. Found with an insulation-resistance test (low reading to earth); trips earth-fault protection or shows on the insulation monitor (IT system).'],
        f2: ['2 – Phase-to-phase fault', 'Insulation between two phases fails – often in the end windings. Large fault current; IR test between phases (star point opened) and winding resistance show it.'],
        f3: ['3 – Inter-turn fault', 'A few turns of one coil short together. Often starts small and grows quickly. Normal IR to earth may still be good – a surge comparison test or winding-resistance / inductance imbalance finds it.'],
        f4: ['4 – Open circuit', 'A broken lead, connection or coil – the motor single-phases: high current in the other phases, overheating, no start. Winding resistance test shows it.'] } }); };

  // ---------- Figure 4: bearing currents on VFD motors ----------
  const F4 = () => { const D = ETO.D;
    const brg = (x, k) => D.hs(k, `<rect class="sym" x="${x - 9}" y="132" width="18" height="36" rx="3"/>`);
    const s = D.box(20, 112, 120, 76, 'VFD', 'PWM output', 'vfd', '', 'alt') + D.w('140,150 230,150') + D.t(185, 186, 'motor cable', 'bs') +
      D.hs('mo', `<rect class="blk" x="230" y="90" width="240" height="120" rx="8"/>` + D.t(350, 108, 'Motor', 'bl')) +
      `<line x1="245" y1="150" x2="572" y2="150" stroke="var(--ink-2)" stroke-width="6" stroke-linecap="round"/>` +
      `<rect class="blk" x="282" y="136" width="136" height="28" rx="3" style="fill:color-mix(in srgb,#16a34a 10%,var(--card));stroke:#15803d"/>` + D.t(350, 154, 'rotor', 'bs') +
      brg(258, 'nde') + brg(442, 'de') + D.t(258, 186, 'NDE', 'bs') + D.t(442, 186, 'DE', 'bs') +
      D.hs('ld', `<rect class="sym" x="572" y="136" width="18" height="28" rx="3"/><rect class="blk" x="600" y="110" width="130" height="80" rx="9"/>`) + D.w('590,150 600,150') + D.t(665, 154, 'Pump / load', 'bl') +
      D.hs('eb', `<line class="w" x1="40" y1="272" x2="520" y2="272" style="stroke-width:3"/>`) + D.t(530, 276, 'hull / earth', 'bs', 'start') +
      D.w('80,188 80,272') + D.dot(80, 272) + D.w('350,210 350,272') + D.dot(350, 272) +
      `<g data-v="cm">${D.hs('cm', D.t(350, 128, 'shaft voltage', 'lb'))}</g>` +
      `<g data-v="pn">${D.hs('pn', red('258,168 258,226') + D.t(250, 244, 'via NDE', 'bs', 'end'))}</g>` +
      `<g data-v="pd">${D.hs('pd', red('442,168 442,226') + D.t(450, 244, 'via DE – pits the races', 'bs', 'start'))}</g>` +
      `<g data-v="ins">${D.hs('ins', `<rect x="245" y="127" width="26" height="46" rx="5" fill="none" stroke="#d97706" stroke-width="3.4"/>` + D.t(258, 202, 'insulated', 'bs'))}</g>` +
      `<g data-v="br">${D.hs('br', `<rect class="sym" x="500" y="154" width="14" height="18" rx="2"/>` + D.w('507,172 507,272') + D.dot(507, 272) + D.t(520, 214, 'shaft earthing brush', 'bs', 'start'))}${amb('507,222 507,262')}</g>` +
      `<g data-v="ft">${D.hs('ft', `<rect class="blk grn" x="160" y="132" width="50" height="36" rx="5"/>` + D.t(185, 154, 'filter', 'bs'))}</g>`;
    return ETO.fig({ id: 'mbc', title: 'Bearing currents on inverter-fed motors – path and mitigation (simplified)', w: 760, h: 300, minw: 600, svg: s,
      steps: [
        { t: 'The problem', d: 'Fast PWM switching leaves a common-mode voltage on the windings that couples to the rotor and shaft. When the bearing grease film breaks down, the current discharges through the bearings to the earthed frame (red) – spark erosion (EDM) pits the races and causes fluting. Large motors can also have circulating currents through both bearings.', show: ['cm', 'pn', 'pd'] },
        { t: 'Insulated NDE bearing', d: 'An insulated bearing (or insulated housing) at the non-drive end breaks the circulating current loop through the shaft and frame. A vendor summary of IEC TS 60034-25 recommends this for larger inverter-fed machines. ABB warns that with only one insulated bearing, the current can concentrate on the other one.', show: ['cm', 'ins', 'pd'] },
        { t: 'Shaft earthing brush', d: 'A shaft earthing brush or ring at the drive end gives the current a low-impedance path to earth around the bearing (amber). It does not remove the common-mode voltage – it diverts it away from the bearing.', show: ['cm', 'ins', 'br'] },
        { t: 'Drive-side measures', d: 'Reduce the source: common-mode or dv/dt filters at the drive, symmetrical shielded motor cable with 360° glands, and good high-frequency earthing between drive, motor and hull – as the drive and motor makers recommend.', show: ['cm', 'ins', 'br', 'ft'] }],
      keys: {
        vfd: ['Variable frequency drive', 'Its PWM output has fast voltage edges and a common-mode voltage – the source of bearing currents.'],
        mo: ['Motor', 'Inverter-duty motors may come with an insulated bearing and / or a shaft earthing device from the factory.'],
        nde: ['NDE bearing', 'Non-drive-end bearing.'],
        de: ['DE bearing', 'Drive-end bearing.'],
        ld: ['Coupling and load', 'If the load is earthed through its own bearings, current can also flow through the coupling into the load bearings.'],
        eb: ['Hull / earth', 'Return path of the high-frequency current back to the drive.'],
        cm: ['Shaft voltage', 'Common-mode voltage coupled capacitively to the rotor and shaft.'],
        pn: ['Current through the NDE bearing', 'Discharges through the grease film to the frame.'],
        pd: ['Current through the DE bearing', 'Repeated discharges cause pitting, then the washboard pattern called fluting – noise and vibration, then failure.'],
        ins: ['Insulated bearing', 'Insulated outer ring, ceramic balls or insulated housing. Keep the insulation intact – a tool, pipe or sensor that bridges it defeats it.'],
        br: ['Shaft earthing brush / ring', 'Low-impedance path from the shaft to earth; needs inspection and cleaning.'],
        ft: ['Filter', 'Common-mode or dv/dt filter at the drive output – per the drive maker.'] } }); };

  const S = [
    ['overview', '🔩', 'Overview', () =>
      `<p>Three-phase cage induction motors drive most of the ship: pumps, fans, compressors, separators, winches, thrusters. They are robust, but bearings, insulation and cooling decide how long they last – and inverter-fed motors add bearing-current problems.</p>` +
      H('Related pages') + L([
        `Calculations – full-load and starting current, slip, torque, overload settings, thermal capacity: ${A('motor.html', 'Motors')}.`,
        `Starters: ${A('starters.html', 'Motor Starters')}; the insulation test method (IEEE 43, PI, trending): ${A('irtesting.html', 'Insulation Resistance Testing')}.`,
        `Drives: ${A('vfd.html', 'VFDs & Drives')}. Vibration and thermography: ${A('condition.html', 'Thermography & Condition Monitoring')}.`]) + NOTE
    ],
    ['rating', '🏷️', 'Ratings & nameplate', () =>
      F1() + `<p>🧊 See it in 3D, cut open and turning: ${A('motor3d.html', 'Induction Motor 3D Model')}. A DC motor with commutator and brushes: ${A('dcmotor3d.html', 'DC Motor 3D Model')}. A spring brake for such a motor: ${A('brake3d.html', 'Motor Brake 3D Model')}. Rings and carbon brushes of a wound-rotor motor: ${A('slipring3d.html', 'Slip Rings & Brushes 3D Model')}, care and faults: ${A('slipringguide.html', 'Slip Rings &amp; Brushes')}. Small motors for one phase, with capacitor or start switch: ${A('singlephase.html', 'Single-Phase Motors')}.</p>` + H('Nameplate – what to read') + L([
        'Rated power (kW), voltage, current, frequency, speed (rpm), power factor, efficiency (and IE class).',
        'Connection (Δ / Y) and voltage for each, duty type, insulation (thermal) class, ambient rating, IP and IC codes.',
        'Bearing types (DE / NDE) and the lubrication plate: grease type, quantity and interval.']) +
      H('Duty types (IEC 60034-1)') + TB(['Duty', 'Meaning'], [
        ['S1', 'Continuous running at constant load – the most common rating'],
        ['S2', 'Short-time duty – runs for a stated time, then cools to ambient'],
        ['S3', 'Intermittent periodic duty – identical cycles of running and rest'],
        ['S4', 'Intermittent periodic duty with starting – starting heat counts too'],
        ['S5 – S8', 'Other periodic duties (with electric braking, continuous-operation variants) – see IEC 60034-1'],
        ['S9', 'Non-periodic load and speed variations – typical of inverter-fed drives'],
        ['S10', 'Discrete constant loads and speeds']]) +
      H('Insulation (thermal) class') + TB(['Class', 'Max. temperature', 'Temperature-rise limit (40 °C ambient, resistance method)'], [
        ['130 (B)', '130 °C', '80 K'],
        ['155 (F)', '155 °C', '105 K'],
        ['180 (H)', '180 °C', '125 K']]) +
      L([
        'Values as summarised from IEC 60034-1 (TU Darmstadt lecture citing ABB) – check the edition in force; a hot-spot allowance is added on top of the average rise.',
        'A common rule of thumb: every 10 °C hotter halves the insulation life.',
        '<b>Ship motors:</b> IEC 60092-301 covers generators and motors for ships, alongside the class rules. <b>Marine ambient:</b> ABS rates equipment for a maximum 45 °C ambient (higher where expected); US 46 CFR 111.01-15 assumes 50 °C for rotating machines in machinery spaces unless 45 °C can be shown. Class type approvals list the motor’s ambient rating (e.g. 45, 50, 55 °C) – a motor in a hotter place than its rating must be derated per the maker.']) +
      H('Protection, cooling and efficiency codes') + TB(['Code', 'Meaning'], [
        ['IP (IEC 60034-5)', 'Degree of protection – first digit solids / dust, second digit water. IP55 is a common rating for IEC motors – the required IP depends on where the motor is installed (class rules). All digits explained: ' + A('ipcodes.html', 'IP Protection Codes')],
        ['IC (IEC 60034-6)', 'Cooling method – IC 411 = totally enclosed, fan cooled (TEFC). Motors running slowly on a VFD may need a separately driven fan – per the maker'],
        ['IE (IEC 60034-30-1)', 'Efficiency classes IE1 to IE5 (IE5 added in the 2025 edition) for line-operated single-speed motors on 50 / 60 Hz']]) + NOTE
    ],
    ['connect', '🔌', 'Terminal box & connection', () =>
      F2() + L([
        'The nameplate gives the voltage for each connection, e.g. “690 Y / 400 Δ” – connect for the ship’s supply voltage.',
        'Star-delta starting needs a motor rated for delta at the line voltage, with all six ends brought to the starter.',
        'Direction of rotation: swap any two supply leads. Check rotation uncoupled after any reconnection.',
        'Tighten links and lugs to the maker’s torque; check the gasket and gland after closing – the IP rating depends on them.',
        `More on star-delta starting and its circuit: ${A('starters.html', 'Motor Starters')} and the star-delta drawing on ${A('motor.html', 'Motors')}.`]) + NOTE
    ],
    ['bearings', '🛞', 'Bearings & lubrication', () =>
      H('Greasing') + L([
        'Follow the lubrication plate or manual: grease type, quantity per bearing and interval. The interval depends on bearing type and size, grease type, speed and temperature.',
        'Over-greasing is a common fault: a bearing packed full churns the grease and heats up, the oil separates, and grease can pass into the windings – where it hinders cooling and degrades the insulation. One lubrication guide suggests bearings only about one-third full.',
        'Under-greasing thins the oil film and raises friction and temperature.',
        'Do not mix incompatible greases. Clean the nipple, open the drain plug if fitted, grease slowly with the motor running (if safe and the manual allows) and close the drain after the excess has come out.',
        'Sealed-for-life bearings are not greased – they are replaced.']) +
      H('Checks') + L([
        'Bearing temperature and noise; vibration trend (velocity and bearing condition values) – see the condition monitoring guide.',
        'Shaft alignment and belt tension – most bearing failures start with load problems, not the bearing itself.',
        'After replacement: correct fits, heating (not hammering) to mount, correct clearance class, and the insulated bearing replaced with an insulated one.']) +
      H('Bearing currents (inverter-fed motors)') + F4() + NOTE
    ],
    ['faults', '⚡', 'Winding faults & testing', () =>
      F3() + H('Tests') + TB(['Test', 'Finds'], [
        ['Insulation resistance and PI (IEEE 43)', 'Earth faults, moisture and contamination – phase-to-phase too with the star point opened'],
        ['Winding resistance (low-ohm meter)', 'Open circuits, loose connections, shorted turns – compare the three phases (balance) at the same temperature'],
        ['Surge comparison test', 'Turn-to-turn (inter-turn) insulation – the three phase waveforms should overlay; a different trace shows a weakness. Normally done in workshops'],
        ['Running current and voltage balance', 'Supply problems, single-phasing, rotor faults – compare with the nameplate and earlier readings'],
        ['Thermography and vibration', 'Hot connections, blocked cooling, bearing and rotor faults']]) +
      L([
        `Test voltages, minimum values, PI and temperature correction: ${A('irtesting.html', 'Insulation Resistance Testing')}. Where the test leads go, with drawings: ${A('testmot.html', 'Testing Motors, Generators &amp; Transformers')}.`,
        'Isolate and lock out under a permit, prove dead, discharge after IR tests. Disconnect VFDs, soft starters and capacitors before IR testing the motor cable.',
        'A motor that was flooded or long idle: dry it out (heater, low-voltage heating or oven per maker) until IR and PI recover before starting.']) + NOTE
    ],
    ['rewind', '♻️', 'Repair or rewind decisions', () =>
      H('Rewind or replace?') + L([
        '<b>IEC 60034-23:2019</b> covers repair, overhaul and reclamation of rotating machines – including the tests before and after repair. It incorporates the EASA / AEMT good-practice rewind guide.',
        'EASA / AEMT tests (2003) found that good-practice repairs kept efficiency within the accuracy of the test method; a 2019 study on IE3 motors found an average change within ±0.2 %.',
        'Consider: age and condition of the core and frame, cost and lead time of a rewind vs a new motor, the efficiency class of a new motor, standard frame / mounting, and a spare on board.',
        'Motors for hazardous areas (Ex) must be repaired to the Ex repair standard (IEC 60079-19) by a qualified workshop – see the hazardous areas guide.',
        'Essential-service motors: check whether class needs to be informed or must witness tests after a major repair.']) +
      H('After a rewind or repair – check') + L([
        'Workshop test report: IR / PI, winding resistance balance, surge test, high-voltage test, no-load current and vibration.',
        'Nameplate data unchanged (or a new plate), connection and terminal marking correct.',
        'On board: IR test with the cable, direction of rotation uncoupled, then no-load and load current, bearing temperature and vibration as a new baseline.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'How to read the nameplate: voltage and connection, current, duty type, insulation class, IP / IC, ambient rating, bearings and greasing.',
        'How to connect star / delta and change the direction of rotation.',
        'The greasing plan – correct grease, quantity and interval – and the danger of over-greasing.',
        'Why inverter-fed motors get bearing currents, and the insulated bearings and earthing brushes on board.',
        'The winding fault types and which test finds each: IR / PI, winding resistance, surge test.',
        'When to rewind, when to replace, and what to check after the motor comes back.',
        'Keep test records and trends for every important motor.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>The standards and public pages used to check the facts in this guide. Most standards are paid documents – the links go to official or reference pages. Links open in a new tab; pages can move or change.</p>' +
      sourceList(SRC)
    ]
  ];
  const SRC = [
    ['IEC 60034-1:2022 Rotating electrical machines – Rating and performance (catalogue)', 'https://standards.iteh.ai/catalog/standards/iec/ccb3b031-e8f0-4cf7-8c8a-e2fe50eaf31e/iec-60034-1-2022'],
    ['TU Darmstadt – lecture notes on temperature-rise limits (IEC 60034-1, citing ABB)', 'https://www.etit.tu-darmstadt.de/media/ew/rd/ew_vorlesungen/lv_cad/CAD_Dynamics_Chapter_3_20201211.pdf'],
    ['IEC 60034-30-1:2025 Efficiency classes of line operated AC motors (catalogue)', 'https://standards.iteh.ai/catalog/standards/iec/d855fd0b-1b61-42be-b9d8-f31878fb1ec0/iec-60034-30-1-2025'],
    ['IEC 60034-5 Degrees of protection (IP code) (catalogue)', 'https://standards.iteh.ai/catalog/standards/iec/5430eac8-d71b-4af2-9557-ea3ef7aace57/iec-60034-5-2020'],
    ['IEC – IEC 60034-6 Methods of cooling (IC code)', 'https://webstore.iec.ch/publication/143'],
    ['IEC 60034 (Wikipedia overview)', 'https://en.wikipedia.org/wiki/IEC_60034'],
    ['ABS – motors rated above 100 kW for essential services (vendor rule book)', 'https://ww2.eagle.org/content/dam/eagle/rules-and-resources/vendor-rule-books/Motors%20rated%20above%20100kW%20for%20Essential%20Services.pdf'],
    ['46 CFR 111.01-15 – Temperature ratings', 'https://www.law.cornell.edu/cfr/text/46/111.01-15'],
    ['VEM – DNV type approval certificate (ambient ratings)', 'https://vem-group.com/files/downloads/zertifikate/schiffbau/VEM-Zertifikat-DNV_en.pdf'],
    ['ABB – bearing currents and how to beat them', 'https://new.abb.com/motors-generators/media/bearing-currents-and-how-to-beat-them'],
    ['Nidec – technical white paper on bearing currents', 'https://acim.nidec.com/motors/usmotors/-/media/usmotors/documents/techdocs/whitepapers/technicalwhitepaper_bearingcurrents.ashx?la=en'],
    ['Fabrico – VFD bearing currents (IEC TS 60034-25 summary)', 'https://www.fabrico.io/hu/blog/vfd-bearing-currents/'],
    ['Machinery Lubrication – electric motor regreasing program', 'https://machinerylubrication.com/Articles/Print/749?id=749'],
    ['Mobil – electric motor bearing lubrication guide', 'https://www.mobil.com/lubricants/-/media/Files/global/us/industrial/tech-topics/tt-electric-motor-bearing-lubrication-guide.pdf'],
    ['Megger – surge testing electric motors', 'https://www.megger.com/en/et-online/may-2019/surge-testing-electric-motors-cooling-the-debate'],
    ['Pumps & Systems – what is surge comparison testing', 'https://www.pumpsandsystems.com/what-surge-comparison-testing'],
    ['EASA – effect of repair / rewinding on IE3 motors', 'https://easa.com/training/webinar-recordings/article/the-effect-of-repairrewinding-on-premium-efficiencyie3-motors'],
    ['IPE – effect of repairs on efficiency (EASA / AEMT study, IEC 60034-23)', 'https://www.ipesearch.co.uk/effect-of-repairs-on-efficiency']
  ];
  ETO.page({
    title: 'Electric Motors (Guide)', icon: '🔩', accent: '#0369a1',
    subtitle: 'Shipboard induction motors: nameplate, duty types, insulation classes and marine ambient, IP / IC / IE codes, terminal connections, bearings and greasing, bearing currents on VFD motors, winding faults and tests, rewind or replace.',
    refs: ['IEC 60034-1', 'IEC 60034-30-1', 'IEC 60034-23', 'IEC 60092-301', 'IEEE 43'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
