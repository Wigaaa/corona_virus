(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const OL = arr => `<ol class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ol>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const X = (u, t) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}&nbsp;↗</a>`;
  const NOTE = '<p>General guidance only. Switching off circuits at sea needs permission from the chief engineer and, for anything affecting navigation or propulsion, the bridge. The vessel’s electrical safety procedures, permit to work, maker manuals and class rules always govern.</p>';
  const RED = '#dc2626';
  const ZZ = (x, y1, y2) => { const m = (y1 + y2) / 2; return `<path d="M${x} ${y1}V${m - 14}l8 4-16 8 16 8-8 4V${y2}" fill="none" stroke="${RED}" stroke-width="2.4"/>`; };
  const CAP = (x, y1, y2) => `<polyline class="w" points="${x},${y1} ${x},${(y1 + y2) / 2 - 5}"/><line x1="${x - 10}" y1="${(y1 + y2) / 2 - 5}" x2="${x + 10}" y2="${(y1 + y2) / 2 - 5}" stroke="var(--ink-2)" stroke-width="2.4"/><line x1="${x - 10}" y1="${(y1 + y2) / 2 + 5}" x2="${x + 10}" y2="${(y1 + y2) / 2 + 5}" stroke="var(--ink-2)" stroke-width="2.4"/><polyline class="w" points="${x},${(y1 + y2) / 2 + 5} ${x},${y2}"/>`;
  const F1 = () => { const D = ETO.D; const PH = [[70, 'L1'], [95, 'L2'], [120, 'L3']];
    return ETO.fig({ id: 'efi', title: 'IT (insulated) 440 V system – first and second earth fault (typical)', w: 880, h: 390, minw: 700,
      svg: D.gen(70, 95, '', 'gen', 'bus') + D.w('89,95 115,95', 'bus') + D.dot(115, 95) + D.w('115,95 115,70 140,70', 'bus') + D.w('115,95 140,95', 'bus') + D.w('115,95 115,120 140,120', 'bus') +
        PH.map(([y, n]) => `<line class="bus" data-p="bus" x1="140" y1="${y}" x2="840" y2="${y}" stroke-width="4"/>` + D.t(846, y + 4, n, 'lb', 'start')).join('') +
        D.hs('hull', `<line class="hull" x1="30" y1="330" x2="850" y2="330"/>`) + D.t(36, 350, 'hull', 'bs', 'start') +
        D.dot(220, 120) + D.w('220,120 220,190') + D.box(160, 190, 120, 50, 'Insulation', 'monitor (IMD)', 'imd') + D.w('220,240 220,330') + D.dot(220, 330) +
        D.hs('cap', [320, 345, 370].map((x, i) => D.dot(x, PH[i][0]) + CAP(x, PH[i][0], 330) + D.dot(x, 330)).join('')) + D.t(345, 350, 'system capacitance', 'bs') +
        [[490, 'f1', 'Feeder 1', 'deck equipment'], [690, 'f2', 'Feeder 2', 'galley']].map(([x, k, a, b]) => [0, 30, 60].map((d, i) => D.dot(x + d, PH[i][0]) + D.w(`${x + d},${PH[i][0]} ${x + d},190`)).join('') + D.box(x - 40, 190, 140, 50, a, b, k)).join('') +
        `<g data-v="f1 f2x">` + ZZ(470, 240, 330) + D.dot(470, 330) + D.t(480, 290, 'fault on L1', 'warn', 'start') + `</g>` +
        `<g data-v="f2x">` + ZZ(770, 240, 330) + D.dot(770, 330) + D.t(760, 290, 'fault on L2', 'warn', 'end') + `</g>` +
        `<g data-v="h">` + D.t(490, 44, 'each phase → hull ≈ 254 V  (440 ÷ √3)', 'lb') + `</g>` +
        `<g data-v="f1">` + D.t(490, 44, 'L1 → hull ≈ 0 V  ·  L2, L3 → hull ≈ 440 V', 'warn') + `<path d="M466 320H392" stroke="${RED}" stroke-width="2" fill="none" marker-end="url(#ah)" color="${RED}"/>` + D.t(430, 372, 'small capacitive current – system keeps running', 'warn') + `</g>` +
        `<g data-v="f2x">` + D.t(490, 44, 'L1 and L2 both earthed = short circuit through the hull', 'warn') + `<path d="M760 320H484" stroke="${RED}" stroke-width="3" fill="none" marker-end="url(#ah)" color="${RED}"/>` + D.t(620, 372, 'fault current → breakers trip', 'warn') + `</g>`,
      steps: [
        { t: 'Healthy IT system', d: 'The system is insulated from the hull. Each phase sits at about 254 V to the hull (440 V ÷ √3) through the system capacitance. The insulation monitor reads high.', live: ['bus'], show: ['h'] },
        { t: 'First earth fault – alarm, no trip', d: 'L1 touches the hull in feeder 1. L1 → hull falls to about 0 V and L2, L3 → hull rise to about 440 V. Only a small current flows (through the system capacitance), so nothing trips – the insulation monitor alarms and the system keeps running.', live: ['bus'], show: ['f1'] },
        { t: 'Second fault on another phase – short circuit', d: 'If L2 now faults to the hull somewhere else, L1 and L2 are connected through the hull: a short circuit. Protection trips – possibly essential services. This is why the first fault must be found quickly.', live: ['bus'], show: ['f2x'] }],
      keys: {
        gen: ['Generator', '440 V 3-phase source with an insulated (unearthed) neutral.'], hull: ['Hull', 'Earth reference of the ship.'],
        imd: ['Insulation monitor (IMD)', 'Continuously measures insulation resistance to earth and gives an alarm (SOLAS II-1 Reg. 45). It does not trip.'],
        cap: ['System capacitance', 'Every cable and filter has capacitance to the hull. It lets a small current flow on the first fault and makes phase voltages to earth shift.'],
        f1: ['Feeder 1', 'Deck equipment – moisture after rain or wash-down is a classic earth-fault source.'], f2: ['Feeder 2', 'Galley – heating elements and wet areas.'] } }); };
  const F2 = () => { const D = ETO.D; const SB = [[340, 'C1', 'c1', 'Deck lights'], [450, 'C2', 'c2', 'Winch heater'], [560, 'C3', 'c3', 'Sockets']];
    return ETO.fig({ id: 'efh', title: 'Hunting the fault – feeder by feeder, then down the distribution board (typical)', w: 880, h: 400, minw: 700,
      svg: D.bus(40, 840, 60, 'b', '440 V switchboard (IT)') + D.dot(80, 60) + D.w('80,60 80,120') + D.box(30, 120, 110, 50, 'IMD', 'reading', 'imd') + D.w('80,170 80,370') + D.dot(80, 370) +
        D.hs('hull', `<line class="hull" x1="30" y1="370" x2="850" y2="370"/>`) + D.t(36, 390, 'hull', 'bs', 'start') +
        D.dot(220, 60) + D.brk(220, 60, 140, 'fb', 'F1', 'f1') + D.box(170, 140, 100, 44, 'Feeder 1', '', 'fd', 'f1') +
        D.dot(450, 60) + D.brk(450, 60, 140, 'fb', 'F2', 'f2') + D.box(380, 140, 140, 44, 'DB-2', 'distribution board', 'db', 'f2') + D.w('450,184 450,210', 'f2') + D.bus(310, 590, 210, 'f2') + D.dot(450, 210) +
        SB.map(([x, b, p, n]) => D.dot(x, 210) + D.brk(x, 210, 280, 'cb', b, 'f2 ' + p) + D.box(x - 50, 280, 100, 44, n, '', 'ld', 'f2 ' + p)).join('') +
        D.dot(700, 60) + D.brk(700, 60, 140, 'fb', 'F3', 'f3') + D.box(650, 140, 100, 44, 'Feeder 3', '', 'fd', 'f3') +
        ZZ(470, 324, 370) + D.dot(470, 370) + D.t(482, 352, 'moisture', 'warn', 'start') +
        `<g data-v="lo">` + D.t(150, 104, 'LOW', 'warn', 'start') + `</g><g data-v="ok">` + D.t(150, 104, 'normal', 'lb', 'start') + `</g>` +
        `<g data-v="n1">` + D.t(220, 206, 'no change → restore', 'lb') + `</g>` +
        `<g data-v="n2">` + D.t(640, 206, 'reading recovers → F2', 'lb', 'start') + `</g>` +
        `<g data-v="n3">` + D.t(640, 300, 'C2 off → recovers', 'lb', 'start') + `</g>` +
        `<g data-v="mg">` + D.t(640, 300, 'megger the heater and cable', 'lb', 'start') + `</g>`,
      steps: [
        { t: 'Alarm – note the reading', d: 'The IMD reads low. Note the value and time, and what was just started or whether it rained. If an insulation fault location system is fitted, read the faulty feeder from it.', live: ['b', 'f1', 'f2', 'c1', 'c2', 'c3', 'f3'], show: ['lo'] },
        { t: 'Switch off one feeder at a time', d: 'With permission, open a non-essential feeder and watch the IMD. No change: close it again before trying the next.', live: ['b', 'f2', 'c1', 'c2', 'c3', 'f3'], open: ['F1'], show: ['lo', 'n1'] },
        { t: 'Reading recovers – feeder found', d: 'With F2 open the reading returns to normal: the fault is somewhere on F2.', live: ['b', 'f1', 'f3'], open: ['F2'], show: ['ok', 'n2'] },
        { t: 'Go down the distribution board', d: 'Close F2 again and repeat on DB-2: open its circuits one at a time. With C2 open the reading recovers – the winch heater circuit.', live: ['b', 'f1', 'f2', 'c1', 'c3', 'f3'], open: ['C2'], show: ['ok', 'n3'] },
        { t: 'Isolate and megger', d: 'Keep C2 isolated and locked off, disconnect any electronics and megger the cable and the heater separately to find which one is faulty.', live: ['b', 'f1', 'f2', 'c1', 'c3', 'f3'], open: ['C2'], show: ['ok', 'mg'] }],
      keys: {
        imd: ['Insulation monitor', 'Watch its reading while switching – it may need some seconds to settle.'], hull: ['Hull', 'Earth reference.'],
        fb: ['Feeder breaker', 'Open one at a time with permission; essential services only by changing over to the standby or the other switchboard side.'],
        db: ['Distribution board', 'Once the feeder is found, repeat the same method on its circuits.'], cb: ['Circuit breaker', 'Final circuit to one consumer.'],
        fd: ['Feeder', 'Other outgoing feeders.'], ld: ['Consumer', 'Deck equipment, heaters and wet-area equipment are the usual culprits.'] } }); };
  const F3 = () => { const D = ETO.D;
    const vm = (y, k) => D.hs(k, `<circle class="sym" cx="300" cy="${y}" r="17"/>` + D.t(300, y + 5, 'V', 'sy'));
    return ETO.fig({ id: 'efd', title: 'DC earth fault – which pole? (24 V example, same for 110 / 220 V DC)', w: 760, h: 300, minw: 600,
      svg: D.box(30, 120, 120, 80, 'Battery /', 'charger 24 V DC', 'src') + D.w('90,120 90,80', 'dc') + D.bus(90, 720, 80, 'dc', '+ 24 V') + D.w('90,200 90,240', 'dc') + D.bus(90, 720, 240, 'dc') + D.t(96, 262, '− (0 V)', 'lb', 'start') +
        D.hs('hull', `<line class="hull" x1="230" y1="160" x2="740" y2="160"/>`) + D.t(736, 152, 'hull / earth', 'bs', 'end') +
        D.dot(300, 80) + D.w('300,80 300,103') + vm(120, 'vp') + D.w('300,137 300,160') + D.dot(300, 160) +
        D.dot(300, 240) + D.w('300,240 300,217') + vm(200, 'vn') + D.w('300,183 300,160') +
        `<g data-v="p">` + D.dot(560, 80) + ZZ(560, 80, 160) + D.dot(560, 160) + D.t(572, 124, '+ pole earthed', 'warn', 'start') + `</g>` +
        `<g data-v="n">` + D.dot(620, 240) + ZZ(620, 160, 240) + D.dot(620, 160) + D.t(632, 204, '− pole earthed', 'warn', 'start') + `</g>` +
        `<g data-v="h">` + D.t(330, 125, '+ → earth ≈ +12 V', 'lb', 'start') + D.t(330, 205, '− → earth ≈ −12 V', 'lb', 'start') + `</g>` +
        `<g data-v="p">` + D.t(330, 125, '+ → earth ≈ 0 V', 'warn', 'start') + D.t(330, 205, '− → earth ≈ −24 V', 'lb', 'start') + `</g>` +
        `<g data-v="n">` + D.t(330, 125, '+ → earth ≈ +24 V', 'lb', 'start') + D.t(330, 205, '− → earth ≈ 0 V', 'warn', 'start') + `</g>`,
      steps: [
        { t: 'Healthy', d: 'With good insulation on both poles, each pole reads about half the system voltage to earth.', live: ['dc'], show: ['h'] },
        { t: '+ pole earthed', d: 'The + pole to earth falls to about 0 V and the − pole reads the full −24 V. The faulty point is on the + side of a circuit.', live: ['dc'], show: ['p'] },
        { t: '− pole earthed', d: 'The − pole to earth falls to about 0 V and the + pole reads +24 V. Then isolate circuits one at a time, as on AC.', live: ['dc'], show: ['n'] }],
      keys: {
        src: ['Battery / charger', 'Insulated DC system: neither pole is connected to the hull.'], hull: ['Hull / earth', 'Earth reference.'],
        vp: ['+ pole to earth', 'Voltmeter (or the earth-fault meter) between the + pole and the hull.'], vn: ['− pole to earth', 'Voltmeter between the − pole and the hull.'] } }); };
  const F4 = () => { const D = ETO.D; const M = 150, S = 435;
    return ETO.fig({ id: 'efw', title: 'Earth fault hunt – flowchart (AC IT system)', w: 560, h: 610, minw: 520,
      svg: D.box(20, 20, 260, 46, 'Insulation alarm', 'low reading on the monitor', 'q1') + D.pa(`${M},66 ${M},86`) +
        D.box(20, 90, 260, 46, 'Note the reading', 'time, weather, what was just started', 'q2') + D.pa(`${M},136 ${M},156`) +
        D.box(20, 160, 260, 46, 'Fault locator fitted?', 'insulation fault location system', 'q3', '', 'dsh') +
        D.pa(`280,183 326,183`) + D.t(303, 175, 'yes', 'bs') + D.box(330, 160, 210, 46, 'Read the feeder', 'shown on the locator', 'q3y') + D.pa(`540,183 552,183 552,433 284,433`) +
        D.pa(`${M},206 ${M},246`) + D.t(M + 10, 230, 'no', 'bs', 'start') +
        D.box(20, 250, 260, 46, 'Open feeders one at a time', 'with permission – non-essential first', 'q4') + D.pa(`${M},296 ${M},316`) +
        D.box(20, 320, 260, 46, 'Reading recovers?', 'watch the monitor', 'q5', '', 'dsh') +
        D.pa(`280,343 326,343`) + D.t(303, 335, 'no', 'bs') + D.box(330, 320, 210, 46, 'Restore it', 'then open the next feeder', 'q5n') + D.pa(`${S},320 ${S},273 284,273`) +
        D.pa(`${M},366 ${M},406`) + D.t(M + 10, 390, 'yes', 'bs', 'start') +
        D.box(20, 410, 260, 46, 'Feeder found', 'go down: DB → circuits → device', 'q6') + D.pa(`${M},456 ${M},476`) +
        D.box(20, 480, 260, 46, 'Isolate and megger', 'electronics disconnected', 'q7') + D.pa(`${M},526 ${M},546`) +
        D.box(20, 550, 260, 46, 'Repair, re-test, log', 'confirm the reading is normal', 'q8'),
      keys: {
        q1: ['Insulation alarm', 'The insulation monitor reading has fallen below its set point.'],
        q2: ['Note the reading', 'Value, time, weather and recent switching help find intermittent faults.'],
        q3: ['Question', 'Dashed boxes are decisions.'], q3y: ['Locator', 'An insulation fault location system shows the faulty feeder without switching off.'],
        q4: ['Open feeders', 'Never switch off steering, navigation, propulsion auxiliaries or fire and emergency systems without agreement – change over to standby where possible.'],
        q5: ['Question', 'Allow the monitor a few seconds to settle after each switching.'], q5n: ['Restore', 'Close the feeder again before opening the next one.'],
        q6: ['Feeder found', 'Repeat the same method on the distribution board and its circuits.'], q7: ['Isolate and megger', 'Lock off, prove dead, disconnect electronics, then insulation-test cable and consumer separately.'],
        q8: ['Repair, re-test, log', 'Record the fault, the cause and the insulation values after repair.'] } }); };
  const SRC = [
    ['Bender – Ships: insulation monitoring and fault location (ISOMETER, EDS)', 'https://www.bender.de/en/solutions/ships-and-ports/ships/'],
    ['Bender – Maritime systems brochure (IEC 61557-8 / -9, IEC 60092)', 'https://www.bender.de/fileadmin/content/Products/b/e/Maritime-Systems_B_en.pdf'],
    ['Bender – Insulation monitoring on ships (article, incl. the 3-lamp method)', 'https://www.bender.de/fileadmin/content/BenderGroup/Documents/Article/en/Schiffe_2013_en_8er.pdf'],
    ['Bender – Insulation fault location in coupled systems', 'https://www.bender.de/en/know-how/technology/it-system/insulation-fault-location-in-coupled-systems/'],
    ['Schneider Electric – IT system: fault protection', 'https://www.electrical-installation.org/enwiki/IT_system_-_Fault_protection'],
    ['Schneider Electric – Permanent insulation monitoring & insulation test in marine', 'https://download.schneider-electric.com/doc/SE-LV-MarinePowerSystems/Permanent%20Insulation%20Monitoring%20&%20Insulation%20Test%20in%20Marine%2002.pdf'],
    ['ABB – Insulation monitoring relays', 'https://new.abb.com/low-voltage/products/electronicrelays/monitors/insulation-monitoring-relays'],
    ['Fluke – Leakage current measurement basics (clamp all conductors)', 'https://www.fluke.com/en/learn/blog/clamps/leakage-current-measurement-basics'],
    ['Megger – DCM305E earth leakage clamp meter (data sheet)', 'https://cdn.shopify.com/s/files/1/2180/7251/files/DCM305E_DS_EN_1.pdf'],
    ['Megger – Maritime test equipment', 'https://www.megger.com/en/products/job/transportation/maritime'],
    ['Marine Insight – How to find an earth fault on board ships', 'https://www.marineinsight.com/marine-electrical/how-to-find-an-earth-fault-on-board-ships/'],
    ['Merchant Navy Decoded – 440 V / 220 V low insulation alarm (SOLAS II-1/45)', 'https://www.merchantnavydecoded.com/440v-220v-low-insulation-alarm/'],
    ['UK HSE – Offshore information sheet 2/2011: safe operation and maintenance of unearthed electrical distribution systems', 'https://www.hse.gov.uk/offshore/infosheets/is2-2011.htm']];
  const S = [
    ['systems', '🌐', 'Earthing systems & the first fault', () =>
      TB(['System', 'Earthing', 'First earth fault'], [
        ['IT (insulated)', 'Neutral not connected to the hull – usual for ship LV systems (440 V, 230 V)', 'Small current, no trip – alarm from the insulation monitor; supply continues'],
        ['TN (earthed)', 'Neutral solidly earthed – some shore-type or offshore installations', 'Large fault current – protection trips the circuit'],
        ['HV, resistance earthed', 'Neutral earthed through a resistor that limits the fault current', 'Alarm or trip depending on the design – check the protection settings']]) +
      F1() +
      L([
        '<b>Requirement:</b> where a distribution system is not earthed, SOLAS II-1 Reg. 45 requires a device that continuously monitors the insulation level to earth with an audible or visual indication when it is abnormally low.',
        '<b>Insulation monitoring devices</b> are covered by IEC 61557-8 and insulation fault location systems by IEC 61557-9.',
        '<b>Earth lamps:</b> older switchboards use three lamps from the phases to earth – the lamp on the faulty phase goes dim or dark. Bender points out that the 3-lamp method is neither safe nor in line with the standards; use the insulation monitor.',
        `<b>HV systems:</b> see the ${A('hvsystems.html', 'High-Voltage Systems')} guide for neutral earthing resistors and earth-fault protection.`]) + NOTE
    ],
    ['hunt', '🔎', 'Step-by-step hunt (AC IT system)', () =>
      F2() +
      OL([
        '<b>Read and record</b> the insulation monitor value, time and what was happening (rain, wash-down, a machine just started). A fault that comes and goes with the weather is usually on deck.',
        '<b>Use the locator first</b> if an insulation fault location system is fitted – it shows the faulty feeder without switching anything off.',
        '<b>Agree the plan</b> with the chief engineer (and the bridge if navigation or propulsion could be affected). Make a list of feeders to try.',
        '<b>Switch off one feeder at a time</b>, non-essential first. Watch the reading; if no change, switch it back on before the next.',
        '<b>Essential services:</b> never simply switch off steering gear, navigation equipment, propulsion auxiliaries, fire pumps or emergency systems – change over to the standby unit or the other switchboard side, with agreement.',
        '<b>When the reading recovers</b>, the fault is on that feeder. Close it again and repeat the method on its distribution board and circuits.',
        '<b>Isolate, lock off and prove dead</b> the faulty circuit, disconnect electronics, then insulation-test cable and consumer separately.',
        '<b>Repair, re-test and log</b> the fault, its cause and the insulation values.']) + F4() + NOTE
    ],
    ['dc', '🔋', 'DC systems (24 / 110 / 220 V)', () =>
      F3() +
      L([
        '<b>Which pole:</b> measure each pole to earth, or read the earth-fault meter. The pole near 0 V to earth is the faulted one.',
        '<b>Then isolate</b> circuits one at a time, as on AC – with permission, because DC feeds control, alarm and emergency systems.',
        '<b>Typical culprits:</b> solenoid valves and junction boxes on deck, wet cable glands, sensors in bilges, relay coils, damaged cables in cable trays.',
        '<b>24 V control and IAS systems:</b> one earthed signal loop can raise an alarm for the whole 24 V supply – isolate loops at the terminals one at a time. See the ' + A('iasplc.html', 'IAS, PLC & Alarms') + ' guide.',
        '<b>Electronics:</b> disconnect electronic cards before insulation testing a DC circuit – the test voltage can damage them.']) +
      `<p>The ${A('troubleshoot.html', 'Troubleshooting Assistant')} has a feeder-by-feeder DC example as well.</p>` + NOTE
    ],
    ['tools', '🧰', 'Tools & intermittent faults', () =>
      TB(['Tool', 'What it does', 'Tips'], [
        ['Insulation monitor (IMD)', 'Measures the insulation resistance of the whole system to earth, continuously', 'Trend the reading; a slow fall means moisture or ageing'],
        ['Insulation fault location system', 'Injects a locating signal; current transformers on each feeder find the faulty one', 'Finds the feeder without switching off'],
        ['Earth-leakage clamp meter', 'Clamp all phase conductors (and neutral) together: load current cancels, the reading is the leakage', 'Compare feeders; the faulty one shows more leakage'],
        ['Insulation tester (megger)', 'Measures insulation resistance of an isolated circuit, usually 500 V DC on 440 V circuits', 'Disconnect electronics, discharge after the test']]) +
      H('Maker examples') +
      TB(['Maker', 'Product family', 'Notes'], [
        ['Bender', 'ISOMETER insulation monitors, EDS fault location', 'Marine IT systems, IEC 61557-8 / -9'],
        ['Schneider Electric', 'Vigilohm', 'Insulation monitoring for marine systems'],
        ['ABB', 'Insulation monitoring relays', 'Ship-approved versions for AC and DC'],
        ['Megger', 'DCM305E leakage clamp, MIT insulation testers', 'DCM305E resolution 0.001 mA']]) +
      `<p>Maker pages: ${X(SRC[0][1], 'Bender ships')}, ${X(SRC[5][1], 'Schneider marine insulation monitoring')}, ${X(SRC[6][1], 'ABB insulation monitoring relays')}, ${X(SRC[9][1], 'Megger maritime')}.</p>` +
      H('Intermittent faults') + L([
        'Log the reading with time, weather and what was running – a pattern often points to deck equipment, heaters or a machine that only runs sometimes.',
        'Typical intermittent sources: rain and wash-down on deck equipment, condensation in junction boxes, heaters and heating cables, galley and laundry equipment, cables that move (cranes, hatches, winches).',
        'Use the leakage clamp on feeders while the fault is present; compare with the same feeders when it has gone.',
        'Dry out and re-test before closing the job – a fault that “went away” after the rain will come back.']) +
      `<p>Meter tips: ${A('metertricks.html', 'Multimeter & Clamp-Meter Tricks (Guide)')}; insulation test values: ${A('starters.html', 'Motor Starters & Insulation Testing')}.</p>` + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'Whether each system on board is <b>IT, TN or resistance-earthed</b>, and what happens at the first earth fault on each.',
        'Where every <b>insulation monitor</b> is, its alarm setting and its normal reading, so you notice a change early.',
        'Whether an <b>insulation fault location system</b> is fitted, and how to read it.',
        'Which feeders are essential and must not simply be switched off – steering gear, navigation, propulsion auxiliaries, fire pumps, emergency systems – and how to change over to standby with the chief engineer’s and bridge’s agreement.',
        'On DC systems, how to find the faulted pole by measuring each pole to earth.',
        'The usual suspects on your ship: deck equipment, wet junction boxes and glands, heaters and heating cables, galley and laundry, moving cables on cranes, hatches and winches.',
        'How to use the earth-leakage clamp and the insulation tester – and to disconnect electronics before insulation testing.',
        'Log each fault with time, weather, what was running, the cause and the insulation values.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>Public sources used to check the facts in this guide. Links open the publisher’s or maker’s own page in a new tab; pages can move or change.</p>' +
      `<ol class="srcs">${SRC.map(([t, u]) => `<li>${X(u, t)}</li>`).join('')}</ol>`
    ]
  ];
  ETO.page({
    title: 'Earth Fault Hunting (Guide)', icon: '🔎', accent: '#16a34a',
    subtitle: 'Finding earth faults on ships step by step: IT, TN and HV earthing, what a first fault does, feeder-by-feeder hunting, DC systems, tools and intermittent faults.',
    refs: ['SOLAS II-1 Reg. 45', 'IEC 61557-8', 'IEC 61557-9', 'IEC 60092', 'Maker manuals'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
