(function () {
  const { heading: H, stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const NOTE = '<p>General guidance only. The maker’s instructions, class rules, the vessel’s procedures and the standards named on this page always govern – test voltages and acceptance values come from them. Values called “common practice” must be confirmed.</p>';
  const FIG4 = () => { const D = ETO.D; return ETO.fig({ id: 'ir', title: 'Insulation resistance test of a motor winding', w: 720, h: 280, minw: 580,
  svg: D.box(400, 80, 200, 120, 'Motor', 'windings to frame', 'mot') +
    D.hs('link', `<rect class="blk alt" x="430" y="40" width="140" height="30" rx="6"/>${D.t(500, 60, 'U – V – W linked', 'bs')}`) + D.w('500,70 500,80') +
    D.hs('cab', `<path class="w" d="M60 55H250"/>${D.t(268, 60, '✂', 'warn')}`) + D.t(150, 45, 'supply cable – disconnected', 'bs') +
    D.box(40, 90, 170, 60, 'VFD / soft starter', 'PF caps, surge arresters', 'elec', '', 'alt') + D.t(125, 170, 'disconnect before testing', 'warn') +
    D.box(150, 200, 160, 56, 'Insulation tester', 'IEEE 43 DC voltage', 'meg', '', 'grn') +
    D.hs('line', `<path class="w" d="M310 215H370V30H500V40"/>`) + D.t(362, 120, 'Line lead', 'bs', 'end') +
    D.hs('earth', `<path class="w" d="M310 245H600V200"/>`) + D.earth(600, 245) + D.t(470, 262, 'Earth lead to frame', 'bs'),
  keys: {
    mot: ['Motor', 'Isolated, locked out, proved dead, and the winding earthed to discharge it before connecting the tester.'],
    link: ['Phases linked', 'Test all three phases together to frame (or each phase separately as required). Remove the link afterwards.'],
    cab: ['Supply cable disconnected', 'Testing at the motor terminals separates motor and cable, so a low reading can be traced to one of them.'],
    elec: ['Electronics disconnected', 'Soft starters, VFDs, PF capacitors, surge arresters, heater and thermistor circuits not under test – the DC test voltage can damage them or falsify the reading.'],
    meg: ['Insulation tester', 'Test voltage from IEEE 43-2013 Table 1 (e.g. 500 V DC for windings below 1000 V). Record the 1-minute value and temperature.'],
    line: ['Line lead', 'To the linked winding terminals.'],
    earth: ['Earth lead', 'To the motor frame. After the test, discharge the winding to earth.'] } }); };
  // ---------- Figure: IR against time (dry vs wet) ----------
  const FIGC = () => { const D = ETO.D, X = t => 90 + 58 * t, Y = v => (260 - 55 * Math.log10(v)).toFixed(1);
    const dry = [[0.25, 250], [0.5, 360], [1, 500], [2, 700], [3, 850], [4, 980], [6, 1180], [8, 1350], [10, 1500]];
    const wet = [[0.25, 16], [0.5, 18], [1, 20], [2, 21.5], [4, 22.5], [6, 23.2], [8, 23.7], [10, 24]];
    const pl = (a, st) => `<polyline class="w" style="${st}" points="${a.map(([t, v]) => X(t) + ',' + Y(v)).join(' ')}"/>`;
    let s = `<line x1="90" y1="40" x2="90" y2="260" stroke="var(--ink-2)"/><line x1="90" y1="260" x2="680" y2="260" stroke="var(--ink-2)"/>` +
      D.t(90, 28, 'MΩ (log scale)', 'bs', 'start') + D.t(680, 294, 'minutes', 'bs', 'end');
    [[1, '1'], [10, '10'], [100, '100'], [1000, '1000'], [10000, '10 000']].forEach(([v, l]) => { s += `<line x1="86" y1="${Y(v)}" x2="90" y2="${Y(v)}" stroke="var(--ink-2)"/>` + D.t(82, +Y(v) + 4, l, 'bs', 'end'); });
    [0, 2, 4, 6, 8, 10].forEach(t => { s += D.t(X(t), 276, String(t), 'bs'); });
    s += D.hs('ir1', `<rect class="hit" x="${X(1) - 22}" y="40" width="44" height="22"/>` + D.t(X(1), 56, 'IR1', 'lb')) + `<line x1="${X(1)}" y1="64" x2="${X(1)}" y2="260" stroke="var(--line-2)" stroke-dasharray="5 4"/>` +
      D.hs('ir10', `<rect class="hit" x="${X(10) - 26}" y="40" width="44" height="22"/>` + D.t(X(10) - 4, 56, 'IR10', 'lb')) + `<line x1="${X(10)}" y1="64" x2="${X(10)}" y2="260" stroke="var(--line-2)" stroke-dasharray="5 4"/>` +
      D.hs('dry', `<rect class="hit" x="92" y="66" width="560" height="64"/>` + pl(dry, 'stroke:var(--accent)') + D.t(330, 80, 'clean & dry: PI = 1500 ÷ 500 = 3.0', 'lb', 'start')) +
      D.dot(X(1), Y(500)) + D.dot(X(10), Y(1500)) +
      D.hs('wet', `<rect class="hit" x="92" y="160" width="560" height="66"/>` + pl(wet, 'stroke:#dc2626') + D.t(330, 214, 'wet or dirty: PI = 24 ÷ 20 = 1.2', 'lb', 'start')) +
      D.dot(X(1), Y(20)) + D.dot(X(10), Y(24));
    return ETO.fig({ id: 'irt', title: 'Insulation resistance against time – a clean, dry winding and a wet one (illustrative values)', w: 720, h: 300, minw: 560, svg: s,
      keys: {
        ir1: ['IR1 – reading at 1 minute', 'The value compared with the minimum (after correction to 40 °C) and with earlier tests.'],
        ir10: ['IR10 – reading at 10 minutes', 'Taken at the end of a 10-minute test at the same voltage. PI = IR10 ÷ IR1 (IEEE 43).'],
        dry: ['Clean, dry insulation', 'The absorption current dies away slowly, so the reading keeps rising during the test and the PI is high. Values here are made up to show the shape.'],
        wet: ['Wet or contaminated insulation', 'The leakage current through moisture or dirt is large and steady, so it swamps the absorption current: the reading is low and hardly rises, and the PI is close to 1.'] } }); };

  // ---------- Figure: testing a cable core by core ----------
  const FIGK = () => { const D = ETO.D, ys = [100, 150, 200], ends = [620, 590, 560];
    let s = D.t(400, 40, 'Breaker open and locked out · far end disconnected from the load', 'bs') +
      D.box(40, 215, 120, 60, 'Insulation', 'tester', 'tst') + D.t(170, 222, 'L', 'lb', 'start') + D.t(170, 256, 'E', 'lb', 'start') +
      D.w('160,230 200,230 200,100', 'ld') + D.dot(200, 150) + D.dot(200, 200) +
      D.w('160,262 680,262', 'eb') + D.earth(680, 262);
    ys.forEach((y, i) => { const n = i + 1;
      s += D.hbrk(200, 240, y, 'sel' + n, 'a' + n, 'c' + n) + D.dot(240, y) + D.w(`240,${y} ${ends[i]},${y}`, 'c' + n) + D.t(290, y - 8, 'L' + n, 'lb') +
        D.brk(ends[i], y, 262, 'lk' + n, 'e' + n, 'k' + n) + D.dot(ends[i], 262); });
    s += D.t(560, 300, 'earth links on the cores not under test', 'bs');
    const st = (n, others) => ({ t: 'Core L' + n + ' to earth', d: 'Tester L lead on core L' + n + '; the other two cores (' + others + ') linked to earth. One reading covers L' + n + ' to earth and L' + n + ' to the other cores. Read at 1 minute and record.', live: ['ld', 'c' + n], open: ['a1', 'a2', 'a3', 'e' + n].filter(b => b !== 'a' + n) });
    return ETO.fig({ id: 'cab', title: 'Insulation test of a three-core cable, one core at a time', w: 720, h: 310, minw: 580, svg: s,
      steps: [st(1, 'L2, L3'), st(2, 'L1, L3'), st(3, 'L1, L2'),
        { t: 'Discharge and record', d: 'Tester off and disconnected; all cores linked to earth long enough to remove the stored charge – a long cable holds charge like a capacitor. Then remove the links and record the three readings, the test voltage and the temperature.', live: [], open: ['a1', 'a2', 'a3'] }],
      keys: {
        tst: ['Insulation tester', 'DC test voltage from the table below for the circuit’s rated voltage. Check the tester on a known open and short before use.'],
        sel1: ['L lead on L1', 'Move the L lead from core to core.'], sel2: ['L lead on L2', 'Move the L lead from core to core.'], sel3: ['L lead on L3', 'Move the L lead from core to core.'],
        lk1: ['Earth link L1', 'Links the core to earth while another core is tested.'], lk2: ['Earth link L2', 'Links the core to earth while another core is tested.'], lk3: ['Earth link L3', 'Links the core to earth while another core is tested.'] } }); };

  const SRC = [
    ['IEEE 43-2013 – Recommended Practice for Testing Insulation Resistance of Electric Machinery (status page)', 'https://standards.ieee.org/ieee/43/4791'],
    ['MCA – MSIS 27 Chapter 6, Electrical equipment and installations (insulation resistance, test voltages; quotes the Lloyd’s Register table)', 'https://assets.publishing.service.gov.uk/media/63a1b221d3bf7f376474f832/MSIS27.6_R12.22.pdf'],
    ['IACS – UR E11 Rev.3 Corr.1, Unified requirements for systems with voltages above 1 kV up to 15 kV (7.2.6 test after installation; copy hosted by Türk Loydu)', 'https://www.turkloydu.org/pdf-files/iacs-karar-ve-csr-degisimleri/iacs-es-gereklilikleri/UR_E11_REV3_CORR1_TR_EN.pdf'],
    ['Megger – A guide to diagnostic insulation testing above 1 kV (PI, DAR, step voltage, IEEE 95)', 'https://www.testequipmentdepot.com/media/pdfs/a-guide-to-diagnostic-insulation-testing_article.pdf'],
    ['Megger – Insulation testing above 1 kV, brochure', 'https://core.instrumart.com/assets/Megger-Insulation-Testing-Above-1kV-Brochure.pdf']];

  const S = [
    ['overview', '🧪', 'Overview & safety', () =>
      '<p>The <b>insulation resistance (megger) test</b> applies a DC voltage between the conductors and earth (or between conductors) and measures the small current that flows through and over the insulation. It is the most common preventive test an ETO makes on motors, generators, cables and switchboards – and one reading means little on its own: the <b>trend</b> of the same item over time is what shows a problem coming.</p>' +
      H('Safety first') + L([
        'Isolate, lock out and tag; prove dead; <b>earth and discharge</b> the circuit before connecting the tester.',
        '<b>Disconnect electronics</b>: VFDs, soft starters, AVRs, PLC cards, insulation monitors, surge arresters, capacitors, electronic meters and relays – the test voltage can destroy them or falsify the reading.',
        'The test voltage is dangerous. Keep others away, cover exposed conductors and warn anyone working at the far end of a cable.',
        'Long cables and large windings store charge. <b>Discharge after the test</b> and keep them earthed long enough – longer than the test itself for large machines.',
        'In hazardous areas the tester can cause a spark: use it only under the permit system (gas-free / hot-work permit). See ' + A('hazardous.html', 'Hazardous Areas &amp; Ex Equipment') + '.']) +
      H('What this guide covers') + L([
        'Testing motors and generators to <b>IEEE 43-2013</b>: test voltages, procedure and temperature correction.',
        'IR against time, <b>PI and DAR</b>.',
        'Minimum values, interpreting a test and trending.',
        '<b>Cables, switchboards and the ship installation</b>: test values used by class and the MCA.',
        '<b>HV machines and cables</b>: withstand tests after installation and the step-voltage test.',
        'Finding the cause of a low reading.']) +
      `<p>Test leads on motor, alternator, heater and transformer, drawn: ${A('testmot.html', 'Testing Motors, Generators &amp; Transformers')}. Related: ${A('insulation.html', 'Earthing &amp; Insulation')} (calculators for correction to 40 °C and PI / DAR), ${A('instruments.html', 'Test Instruments &amp; How to Use Them')} (using the tester), ${A('earthfault.html', 'Earth Fault Hunting')} (live systems with an insulation monitor), ${A('cablefault.html', 'Cable Fault Location')}, ${A('condition.html', 'Thermography &amp; Condition Monitoring')}, ${A('motorguide.html', 'Electric Motors')}, ${A('hvsystems.html', 'High-Voltage Systems')} and ${A('starters.html', 'Motor Starters')}.</p>` + NOTE
    ],
    ['irtest', '🔩', 'Testing motors & generators (IEEE 43)', () =>
      `<p><b>IEEE 43-2013</b> (Recommended Practice for Testing Insulation Resistance of Electric Machinery) applies to the windings of rotating machines. The tester itself and its safe use are described on ${A('instruments.html', 'Test Instruments &amp; How to Use Them')}.</p>` +
      H('Recommended DC test voltage (IEEE 43-2013, Table 1)') + TB(['Winding rated voltage (V)', 'Insulation resistance test direct voltage (V)'], [
        ['Less than 1000', '500'],
        ['1000 – 2500', '500 – 1000'],
        ['2501 – 5000', '1000 – 2500'],
        ['5001 – 12 000', '2500 – 5000'],
        ['Greater than 12 000', '5000 – 10 000']]) +
      `<p>Rated voltage is the line-to-line voltage for three-phase machines. Test voltages for cables, switchboards and control circuits are not in IEEE 43 – see Cables, switchboards &amp; the ship installation.</p>` +
      FIG4() + H('Procedure') + L([
        'Isolate, lock out and tag; prove dead; <b>earth the winding</b> to discharge any stored charge before connecting the tester.',
        '<b>Disconnect electronics</b>: soft starters, VFDs, capacitors (PF correction), surge arresters, space-heater and thermistor circuits that are not to be tested, and anything the maker says must be removed.',
        'Preferably test at the motor terminals with the supply cable disconnected, so a low reading can be traced to the motor or to the cable.',
        'Apply the DC test voltage between the winding (all phases together, or each phase with the others earthed) and the frame.',
        'Read the insulation resistance at <b>1 minute (IR1)</b> and at <b>10 minutes (IR10)</b>; PI = IR10 / IR1 (IEEE 43).',
        'After the test, <b>earth the winding</b> and keep it earthed long enough for the absorbed charge to dissipate – for large windings this takes longer than the test itself. Many testers discharge automatically: wait until the display shows the voltage is gone.',
        'Restore all connections and electronics and record the results.']) +
      H('Temperature correction') + L([
        'Insulation resistance falls strongly as winding temperature rises. IEEE 43-2013 refers the 1-minute value to a <b>common base temperature of 40 °C</b> before comparing it with the minimum value or with previous tests.',
        'IEEE 43 prefers correction based on the insulation’s own measured temperature behaviour; the rule that IR roughly halves for every 10 °C rise is a widely used approximation – <i>common practice – confirm with maker</i>.',
        'PI is a ratio of two readings at the same temperature and is less sensitive to temperature – but avoid testing while the winding is cooling or heating quickly.']) +
      `<p>🧪 Practise the test in 3D: ${A('mmsim.html', 'Multimeter &amp; Insulation Tester Simulator')}.</p>` +
      `<p>Correction to 40 °C and PI calculation: ${A('insulation.html', 'Earthing &amp; Insulation')}.</p>` + NOTE
    ],
    ['pidar', '⏳', 'IR against time, PI & DAR', () =>
      '<p>When the DC voltage is applied, the current through the insulation has several parts (IEEE 43): a <b>capacitive charging</b> current that dies away in seconds, an <b>absorption</b> current that dies away slowly over minutes, and a steady <b>leakage (conduction)</b> current through and over the insulation. The tester divides voltage by total current, so the reading rises as the first two die away.</p>' +
      FIGC() +
      TB(['Ratio', 'Definition', 'Limits'], [
        ['Polarisation index (PI)', 'IR at 10 min ÷ IR at 1 min (IEEE 43)', 'IEEE 43 minimum: 1.5 for thermal class A, 2.0 for class B, F and H. If IR1 at 40 °C is above 5000 MΩ the PI may be disregarded'],
        ['Dielectric absorption ratio (DAR)', 'IR at 60 s ÷ IR at 30 s', 'Not an IEEE 43 limit. Common field guide: below 1.0 poor, 1.0–1.25 questionable, 1.25–1.6 good, above 1.6 excellent']]) +
      L([
        'PI is a ratio of two readings of the same winding at the same temperature, so it is much less affected by temperature than the IR value itself.',
        'A low PI with a low IR points to moisture or contamination. A falling reading during the test is a warning – see Reading &amp; trending.',
        'DAR is quicker (one minute) and handy for small machines or a quick check; PI is the IEEE 43 measure for windings.',
        'Testers for higher voltages often have a <b>guard (G)</b> terminal: connected to a guard ring on a dirty bushing or cable end, it carries the surface leakage past the measurement so only the current through the insulation is read.',
        'Calculators: ' + A('insulation.html', 'Earthing &amp; Insulation') + ' (PI and DAR, correction to 40 °C).']) + NOTE
    ],
    ['reading', '📈', 'Reading & trending results', () =>
      H('Recommended minimum values (IEEE 43-2013)') + TB(['Test / winding', 'Recommended minimum (IEEE 43-2013)'], [
        ['IR1 at 40 °C – most windings made before about 1970, all field windings, others not listed below', 'kV + 1 MΩ (kV = rated line-to-line voltage in kV)'],
        ['IR1 at 40 °C – most DC armature and AC windings built after about 1970 (form-wound coils)', '100 MΩ'],
        ['IR1 at 40 °C – most machines with random-wound stator coils and form-wound coils rated below 1 kV', '5 MΩ'],
        ['PI – thermal class A (105)', '1.5'],
        ['PI – thermal class B (130)', '2.0'],
        ['PI – thermal class F (155)', '2.0'],
        ['PI – thermal class H (180)', '2.0']]) +
      L([
        'IEEE 43 notes that if IR1 (corrected to 40 °C) is above <b>5000 MΩ</b>, the PI may not indicate insulation condition and may be disregarded.',
        'These are minimum values for deciding whether a winding is fit for an over-voltage test or for operation. A value just above the minimum is not “good” – compare with the history of the same machine.',
        'Most shipboard LV motors (440 V / 690 V, random-wound) fall in the 5 MΩ line – but the maker or class may specify a different acceptance value; theirs governs.']) +
      H('Interpreting a test') + TB(['Observation', 'Possible meaning'], [
        ['IR high and rising during the 10 min test, PI above the minimum', 'Clean, dry insulation'],
        ['IR low, little rise with time, PI low', 'Moisture or contamination (oil, salt, carbon dust) – clean and dry, then retest'],
        ['IR low on one phase only', 'Local damage in that phase or its connection / cable – test phases separately'],
        ['IR low with cable connected, normal at motor terminals', 'Cable or terminal box insulation fault'],
        ['Reading unstable or falling during the test', 'Possible surface leakage, tracking or a weak spot – investigate before energising'],
        ['Large drop compared with previous tests at the same conditions', 'Deterioration – investigate even if above the minimum']]) +
      H('Trending and recording') + L([
        'Record for every test: date, machine and circuit, <b>test voltage</b>, <b>IR at 1 min</b> and <b>10 min</b>, PI, <b>winding temperature</b>, <b>ambient temperature and humidity</b>, whether the cable was connected, the tester used and who tested.',
        'Correct IR to 40 °C before plotting the trend; a steady downward trend is more important than one value.',
        'Test under similar conditions each time (temperature, humidity, same configuration) so the readings are comparable.']) + NOTE
    ],
    ['install', '🔌', 'Cables, switchboards & the ship installation', () =>
      '<p>IEEE 43 covers machine windings only. For the ship’s installation – cables, switchboards, distribution boards and final circuits – the values come from class rules. The UK MCA’s instructions to surveyors (MSIS 27) quote the Lloyd’s Register table:</p>' +
      TB(['Rated voltage Un (V)', 'Minimum test voltage (DC)', 'Minimum insulation resistance'], [
        ['Un ≤ 250', '2 × Un', '1 MΩ'],
        ['250 < Un ≤ 1000', '500 V', '1 MΩ']]) +
      L([
        'Measure between all current-carrying parts connected together and earth, and – as far as practical – between parts of different phase or polarity.',
        'If the first result is low, the installation may be split into sections and appliances disconnected to find where the low value is.',
        'The 1 MΩ minimum is an acceptance limit, not a good value. Your own class society’s rules and the maker’s instructions govern – check them.',
        'Low test voltages on 24 V and other control circuits protect sensitive equipment; use the voltage the drawing or maker gives.']) +
      FIGK() +
      H('Cables') + L([
        'Disconnect both ends, then test each core to earth with the other cores earthed, as in the drawing. Screened cables: test the cores to the screen and the screen to earth separately where the screen is insulated.',
        'A cable’s insulation resistance falls as it gets longer – the leakage paths along it are in parallel. Compare a cable with its own earlier readings, not with a shorter one.',
        'Testing a motor or load together with its cable, then each alone, shows which part is low.']) +
      H('Switchboards and distribution boards') + L([
        'Open all outgoing breakers and isolate incoming supplies; test each busbar section phase to earth and phase to phase.',
        'Disconnect everything connected to the busbars that the test voltage could damage or that would give a false low reading: insulation monitors, voltage transformers and meters, surge protection, electronic relays and AVR sensing. The maker’s test instruction lists them.',
        'Restore every disconnection afterwards and check that the insulation monitor reads normally again.']) + NOTE
    ],
    ['hv', '⚡', 'HV machines & cables', () =>
      L([
        'HV motors and generators are tested to IEEE 43 at the higher test voltages in its table (for example 2500–5000 V DC for a 6.6 kV winding). The minimum IR1 for most form-wound windings built after about 1970 is 100 MΩ at 40 °C.',
        'Generators: IACS UR E11 requires a means of disconnecting the neutral earthing connection of each HV generator so that it can be disconnected for maintenance and for insulation resistance measurement.',
        'Before an HV machine test, earth and discharge, apply the HV permit rules and keep the area barriered – see ' + A('hvsystems.html', 'High-Voltage Systems') + '.']) +
      H('HV cables after installation (IACS UR E11, 7.2.6)') + L([
        'Before a new HV cable, or an addition to an existing installation, is put into service, each completed cable and its accessories must pass a <b>voltage withstand test</b>, carried out <b>after an insulation resistance test</b>.',
        'Cables up to 1.8/3 kV: DC test at 4 × U0 for 15 minutes.',
        'Cables above 1.8/3 kV: an AC test on the cable maker’s advice – 5 minutes at the system phase-to-phase voltage between conductor and screen, or 24 hours at the normal operating voltage – or alternatively DC at 4 × U0 for 15 minutes.',
        'Afterwards the conductors are earthed long enough to remove trapped charge, and the insulation resistance test is repeated.',
        'These are shipyard / commissioning tests, normally done by the yard or a specialist with the class surveyor – not routine ETO maintenance.']) +
      H('Step-voltage test') + L([
        'A <b>step-voltage test</b> applies the DC voltage in steps (Megger names 500 V and 1 kV steps as common) and watches the current at each step. It is described in <b>IEEE 95</b> for AC machines rated 2300 V and above as a controlled overvoltage test.',
        'In good insulation the current rises smoothly and almost in proportion to the voltage. A sudden rise in current, or IR falling as the voltage rises, points to cracks, voids, moisture or contamination – insulation that may be near breakdown.',
        'It stresses the insulation more than a normal IR test – do it only when the maker, the class or a specialist asks for it.']) + NOTE
    ],
    ['trouble', '🔍', 'Finding a low reading', () =>
      TB(['Step', 'What to do'], [
        ['1. Repeat', 'Check the tester leads and connections, clean the terminals and repeat – a dirty or damp terminal board alone can give a low value'],
        ['2. Split', 'Separate the machine from its cable, and a long circuit into sections, to find which part is low'],
        ['3. Phase by phase', 'Test each phase alone with the others earthed – one low phase points to local damage'],
        ['4. Look', 'Open the terminal box: water, oil, salt or carbon dust, damaged lead insulation, a cracked terminal board'],
        ['5. Dry and clean', 'Switch on the space heater or dry with warm air or a maker-approved method; clean contamination; then retest'],
        ['6. Compare', 'Correct to 40 °C, compare with the IEEE 43 minimum and the history; decide with the chief engineer whether it may run']]) +
      L([
        'A winding that has been washed down, flooded or idle without its heater for a long time often only needs drying – do not energise it while it is below the minimum.',
        'If the value stays low after drying and cleaning, the insulation is damaged – plan a repair or rewind (see ' + A('motorguide.html', 'Electric Motors') + ').',
        'On a live system the insulation monitor shows a falling value first – then hunt it down as in ' + A('earthfault.html', 'Earth Fault Hunting') + '.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'The safety steps: isolate, prove dead, discharge before and after, disconnect electronics, permits in hazardous areas.',
        'IEEE 43 test voltages for windings, the 1-minute reading and the 40 °C base.',
        'Minimum IR (5 MΩ for most LV ship motors; kV + 1 MΩ and 100 MΩ for the other cases) and minimum PI (2.0 for class B, F and H).',
        'PI = IR10 ÷ IR1 and DAR = IR60s ÷ IR30s, and what a low ratio means.',
        'The installation values (2 × Un for Un ≤ 250 V, 500 V for 250–1000 V, 1 MΩ minimum) and that class rules govern.',
        'How to test a cable core by core and why its reading depends on its length.',
        'That HV cables get a withstand test after installation (IACS UR E11) and what a step-voltage test shows.',
        'To record every test with voltage, time, temperature and humidity, and to trend the results.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>Standards, class requirements and maker documents used to check the facts on this page. Standards are paid documents – the links go to official or reference pages. Links open in a new tab; pages can move or change.</p>' + sourceList(SRC)
    ]
  ];
  ETO.page({
    title: 'Insulation Resistance Testing (Guide)', icon: '🧪', accent: '#16a34a',
    subtitle: 'Megger testing of motors, generators, cables and switchboards: safety, IEEE 43 test voltages and minimum values, temperature correction, PI and DAR, ship installation values, HV withstand and step-voltage tests, trending and finding a low reading.',
    refs: ['IEEE 43-2013', 'IEEE 95', 'IACS UR E11', 'MSIS 27'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
