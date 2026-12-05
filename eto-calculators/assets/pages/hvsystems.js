(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const FIG2 = () => { const D = ETO.D; return ETO.fig({ id: 'iso', title: 'HV safe isolation – step by step', w: 780, h: 310, minw: 620,
  svg: D.hs('bus', `<rect class="hit" x="61" y="40" width="18" height="220"/><line class="bus" data-p="bus" x1="70" y1="40" x2="70" y2="260"/>`) + D.t(78, 34, 'HV busbar', 'zn', 'start') +
    D.w('70,150 100,150', 'bus') + D.w('270,150 600,150', 'cab') + D.mot(625, 150, 'HV motor', 'mot', 'cab') +
    `<g data-v="in">${D.hs('truck', `<rect class="blk" x="110" y="110" width="150" height="80" rx="10" style="fill:none;stroke-dasharray:5 4"/>`)}${D.w('100,150 130,150', 'bus')}${D.hbrk(130, 240, 150, 'vcb', 'vcb', 'bus cab')}${D.w('240,150 270,150', 'cab')}</g>` +
    `<g data-v="out">${D.hs('truck', `<rect class="blk" x="110" y="200" width="150" height="80" rx="10" style="fill:none;stroke-dasharray:5 4"/>`)}${D.hbrk(130, 240, 240, 'vcb', '', '', true)}${D.t(185, 298, 'racked out', 'bs')}</g>` +
    `<g data-v="sh"><rect x="96" y="132" width="8" height="36" rx="2" fill="#dc2626"/><rect x="266" y="132" width="8" height="36" rx="2" fill="#dc2626"/></g>` +
    `<g data-v="lk">${D.t(185, 104, '🔒 locked + notice', 'warn')}</g>` +
    D.brk(390, 150, 235, 'es', 'es', '') + D.earth(390, 235) + D.t(402, 210, 'earthing switch', 'bs', 'start') +
    `<g data-v="pd">${D.hs('det', `<rect class="blk alt" x="470" y="40" width="120" height="44" rx="8"/>${D.t(530, 60, 'HV detector', 'bl')}${D.t(530, 76, 'prove – test – prove', 'bs')}`)}${D.pa('530,84 530,142', 'dash')}</g>` +
    `<g data-v="pm">${D.hs('pm', `<rect class="blk grn" x="560" y="215" width="190" height="56" rx="8"/>${D.t(655, 240, '📄 Permit to work', 'bl')}${D.t(655, 258, 'AP → CP at the place of work', 'bs')}`)}</g>`,
  steps: [
    { t: 'In service', d: 'Breaker closed, motor running. Plan first: identify every source on the single-line diagram, prepare and approve the switching programme and permit.', live: ['bus', 'cab'], show: ['in'], open: ['es'] },
    { t: 'Disconnect', d: 'Open the circuit-breaker at every source end (including remote ends and LV back-feeds). Check the mechanical position indicator.', live: ['bus'], show: ['in'], open: ['vcb', 'es'] },
    { t: 'Isolate', d: 'Rack the truck to Disconnected / Withdrawn – a visible isolating gap. Confirm the shutters are closed.', live: ['bus'], show: ['out', 'sh'], open: ['es'] },
    { t: 'Secure', d: 'Lock the truck / racking mechanism and the shutters with safety locks, fit danger notices, keys in the key safe.', live: ['bus'], show: ['out', 'sh', 'lk'], open: ['es'] },
    { t: 'Prove dead', d: 'HV voltage detector to IEC 61243-1 rated for the system: prove it on a known live source, test each phase at the point of work, prove it again.', live: ['bus'], show: ['out', 'sh', 'lk', 'pd'], open: ['es'] },
    { t: 'Earth', d: 'Only after proving dead: close the earthing switch, then apply portable earths at the point of work if the job requires (earth end first).', live: ['bus'], show: ['out', 'sh', 'lk'] },
    { t: 'Issue the permit', d: 'Protect against adjacent live parts, then the AP issues the permit to the CP at the place of work, showing the isolation and earthing points.', live: ['bus'], show: ['out', 'sh', 'lk', 'pm'] }],
  keys: {
    bus: ['HV busbar', 'Stays live – the isolation is between the busbar and the circuit you work on.'],
    vcb: ['Vacuum circuit-breaker', 'Opening it is only the first step – a breaker alone is not an isolation.'],
    truck: ['Withdrawable truck', 'Racked between Service, Test and Disconnected. Racked out = visible / indicated isolating gap.'],
    es: ['Earthing switch', 'Interlocked so it cannot close on a live circuit. Close only after proving dead.'],
    det: ['HV voltage detector', 'Never use an LV tester or multimeter on HV conductors.'],
    pm: ['Permit to work', 'Issued by the Authorised Person to the Competent Person; cancelled only after everyone is clear and earths are removed and counted.'],
    mot: ['Circuit to be worked on', 'Motor, transformer or cable. Long cables and windings can hold charge after DC testing – discharge and re-earth.'] } }); };
  const FIG = () => { const D = ETO.D; return ETO.fig({ id: 'ner', title: 'HV earth fault with a neutral earthing resistor (NER)', w: 720, h: 330, minw: 580,
  svg: D.gen(130, 70, '', 'gen') + D.t(130, 36, 'HV generator', 'lb') + D.w('130,89 130,140') + D.res(130, 140, 200, 'ner', 'NER') + D.w('130,200 130,290') +
    D.hs('nct', `<ellipse class="sym" cx="130" cy="225" rx="16" ry="7"/>`) + D.t(152, 230, 'CT → 51N', 'bs', 'start') +
    D.w('149,70 200,70') + D.hbrk(200, 280, 70, 'vcb') + D.w('280,70 330,70') + `<line class="bus" x1="330" y1="40" x2="330" y2="200"/>` + D.t(338, 44, 'HV board', 'zn', 'start') +
    D.w('330,150 380,150') + D.hbrk(380, 460, 150, 'vcb') + D.w('460,150 615,150') +
    D.hs('cbct', `<ellipse class="sym" cx="510" cy="150" rx="9" ry="20"/>`) + D.t(510, 118, 'CBCT', 'bs') + D.pa('510,170 510,206', 'dash') +
    D.box(460, 208, 100, 44, 'EF relay', '50N / 51N', 'efr', '', 'red') + D.pa('460,230 420,230 420,166', 'dash') + D.t(414, 250, 'trip', 'warn', 'end') +
    D.mot(632, 150, 'HV motor', 'mot') +
    D.hs('flt', `<path class="flt" d="M585 128l-14 20h10l-12 22 22-26h-10l12-16z"/>`) + D.t(585, 118, 'earth fault', 'bs') +
    `<line class="hull" x1="60" y1="300" x2="680" y2="300"/>` + D.t(370, 322, 'Hull / earth', 'bs') +
    D.pa('569,171 569,292', 'fp') + D.pa('560,300 150,300', 'fp') + D.pa('130,292 130,204', 'fp'),
  keys: {
    gen: ['HV generator (star point)', 'The neutral (star point) is brought out and connected to earth through the NER.'],
    ner: ['Neutral earthing resistor (NER)', 'Limits the earth-fault current to a value set by the designer – damage at the fault is limited, yet the current is large enough for relays to detect.'],
    nct: ['Neutral CT', 'Measures current in the neutral–earth connection. Feeds a back-up / system earth-fault relay.'],
    vcb: ['Vacuum circuit-breaker', 'Tripped by its protection relay to clear the faulty circuit.'],
    cbct: ['Core-balance CT', 'Surrounds all three phase cores. Normally the currents cancel; an earth fault leaves a residual current that the CT detects.'],
    efr: ['Earth-fault relay', 'Trips (or alarms) the faulty feeder on residual current. Settings come from the earth-fault study – coordinate with the NER current.'],
    mot: ['HV consumer', 'Motor, transformer or thruster feeder.'],
    flt: ['Earth fault', 'One phase touches earth. Current returns through the hull to the NER and back to the star point (red dashed path).'] } }) +
  `<p class="ef-tip">On an <b>insulated-neutral</b> system there is no NER: only a small capacitive current flows, the supply can continue and the fault is shown by insulation / open-delta VT monitoring – it must be located and cleared quickly.</p>`; };
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const NOTE = '<p>General guidance only. The vessel’s HV safety rules / safety management system, permit-to-work system, class rules and the switchgear and cable makers’ documentation always govern. Values labelled “common practice” must be confirmed with the maker / company procedure.</p>';

  const S = [
    ['overview', '⚡', 'Overview', () =>
      `<p>A <b>high-voltage (HV)</b> installation on board is one with an AC system voltage <b>above 1 kV</b>. For ships, IEC 60092-503 covers AC supply systems <b>above 1 kV up to and including 15 kV</b>, and IACS UR E11 sets the classification requirements for systems in the same range. Typical shipboard and offshore system voltages are 3.3 kV, 6.6 kV and 11 kV; they are used where installed generating capacity and large motor loads (thrusters, cargo pumps, compressors, drilling drives) would make LV currents, cable sizes and fault levels impractical.</p>` +
      H('Why HV is different') + L([
        'For the same power, current is much lower (current is inversely proportional to voltage), so cables and busbars are smaller – but <b>insulation, clearances and creepage</b> become the critical design items.',
        'Air does not have to be touched to receive a shock or arc: at HV, approaching a live part can be enough. HV work is therefore controlled by <b>formal safety rules, authorised persons and permits</b>, not just by the LV isolate-and-test routine.',
        'HV cables and equipment store charge (cable capacitance). They must be <b>earthed</b> after isolation and before anyone touches them.',
        'Switchgear is metal-enclosed with vacuum (or SF6) switching devices, mechanical interlocks and earthing switches – see the switchgear tab.',
        'The system neutral is usually earthed through a <b>neutral earthing resistor (NER)</b> or is insulated, with earth-fault alarm or trip – see the earthing tab.']) +
      H('Typical HV single-line on a ship / unit') + L([
        'HV generators → HV main switchboard (often split into two or more sections with bus-tie breakers for redundancy).',
        'HV consumers: thrusters / propulsion drives (via transformers), large pumps and compressors (via vacuum contactors or breakers).',
        'Step-down transformers (HV/LV) feeding the LV main switchboard – see the ' + A('switchboards.html', 'Main &amp; Emergency Switchboards guide') + '.',
        'Protection relays on every incomer, bus-tie, transformer and motor feeder – see the ' + A('protrelays.html', 'Protection Relays &amp; Coordination guide') + '.']) +
      `<p>General isolation, LOTO, PPE and HV safety basics are on the ${A('safety.html', 'Electrical Safety &amp; Isolation')} page; insulation measurement and earthing principles on ${A('insulation.html', 'Earthing &amp; Insulation')}. This page focuses on HV equipment, HV switching and HV testing.</p>` + NOTE
    ],
    ['switchgear', '🗄️', 'HV switchgear & interlocks', () =>
      `<p>Shipboard HV switchboards are normally <b>metal-enclosed switchgear</b> to IEC 62271-200 (AC metal-enclosed switchgear and controlgear for rated voltages above 1 kV up to and including 52 kV), with circuit-breakers to IEC 62271-100 and earthing switches to IEC 62271-102.</p>` +
      H('Main components') + TB(['Component', 'Function / what to know'], [
        ['Vacuum circuit-breaker (VCB)', 'Makes, carries and breaks normal and short-circuit currents; contacts in sealed vacuum interrupters; spring-charged stored-energy mechanism; closed and tripped by coils or manually'],
        ['Vacuum contactor', 'For frequent switching of motors and transformers; not designed to break full short-circuit current – usually backed up by HV fuses; held closed electrically or mechanically latched (maker)'],
        ['Withdrawable (truck) unit', 'Breaker or contactor on a truck racked between Service, Test and Disconnected / Withdrawn positions; shutters cover the busbar and cable spouts when the truck is out'],
        ['Earthing switch', 'Connects the cable (or busbar) conductors to earth; may have short-circuit making capacity (classes per IEC 62271-102)'],
        ['Shutters', 'Automatic metal shutters close the fixed contacts when the truck is racked out; busbar shutters may be padlockable'],
        ['Voltage presence indication (VPIS / capacitive indicators)', 'Shows whether the cable side is live; it is an indication aid – not a substitute for proving dead with an approved detector unless company rules allow'],
        ['Protection relay and CT / VT', 'Detects faults and trips the breaker; relay usually mounted in the LV compartment of the panel'],
        ['Surge arresters / RC snubbers', 'Fitted where the maker requires them, e.g. on motor circuits switched by vacuum devices, to limit switching overvoltages']]) +
      H('Ratings you will see on the plate') + L([
        'Rated voltage, rated normal current, rated short-time withstand current and its duration, and rated peak withstand current (IEC 62271-200 / -100).',
        'Breaker: rated short-circuit breaking current and rated short-circuit making current. Per IEC 62271-100 the rated making current (peak) is 2.5 × the rated short-circuit breaking current (rms) for 50 Hz and 2.6 × for 60 Hz.',
        'Breaker rated operating sequence (IEC 62271-100), e.g. O – 3 min – CO – 3 min – CO, or O – 0.3 s – CO – 3 min – CO for breakers intended for rapid auto-reclosing.',
        'Earthing switch class (IEC 62271-102): E0 = no short-circuit making capacity; E1 / E2 = rated short-circuit making capacity (E2 with reduced maintenance).',
        'Internal-arc classification (IAC) – see below.']) +
      H('Internal-arc classified switchgear (IAC)') + L([
        'IEC 62271-200 defines an <b>internal arc classification</b>: the switchgear has been type-tested so that an internal arc fault does not endanger persons standing at the classified sides, under the test criteria of the standard.',
        'Accessibility type <b>A</b> = accessible to authorised personnel only; type <b>B</b> = unrestricted accessibility, including the general public.',
        'Classified sides: <b>F</b> = front, <b>L</b> = lateral, <b>R</b> = rear. The plate states the classified sides with the arc fault current and its duration (e.g. “IAC AFLR” with a kA value and a time).',
        'The classification is valid only with <b>all doors and covers closed and secured</b> and with the arc-venting / pressure-relief path and any exhaust duct as installed by the maker. Do not block pressure-relief flaps or modify ducts.',
        'Sides that are not classified (e.g. rear on an AF-classified board) must not be occupied during switching unless company rules allow.']) +
      H('Interlocks') + L([
        '<b>Mechanical interlocks</b> (built into the switchgear): the truck cannot be racked in or out with the breaker closed; the breaker cannot close unless the truck is fully in Service or Test position; the earthing switch cannot close unless the truck is out (Test / Disconnected); the truck cannot be racked in with the earthing switch closed; the cable compartment door cannot be opened unless the earthing switch is closed (design-dependent).',
        '<b>Key interlocks</b> (trapped-key systems): a key is released only when a device is in a safe state (e.g. breaker open and racked out) and is needed to operate the next device (e.g. the earthing switch, a transformer LV breaker or the remote end). Used between panels, transformers and remote switchboards.',
        '<b>Electrical interlocks</b>: e.g. bus-tie / incomer logic, generator synchronising permissive, closing blocked while a protection lockout is active.',
        'Never defeat, force or bypass an interlock. If an interlock prevents an operation, stop and find out why – the interlock is usually telling you the switching sequence is wrong.']) + NOTE
    ],
    ['earthing', '⏚', 'System earthing & earth faults', () =>
      FIG() + `<p>The way the HV neutral is (or is not) connected to earth decides what happens when one phase touches earth. IEC 60092-503 and IACS UR E11 accept both <b>earthed-neutral</b> (normally through an impedance / resistor) and <b>insulated-neutral</b> systems for ships, with requirements for earth-fault detection.</p>` +
      H('Neutral arrangements') + TB(['Arrangement', 'Behaviour on a single earth fault', 'Typical detection'], [
        ['Insulated (unearthed) neutral', 'Only a small capacitive current flows; supply can continue but the healthy phases rise towards line voltage to earth, stressing insulation', 'Earth-fault alarm by residual / neutral-displacement voltage (open-delta VT) or insulation monitoring; locate and clear promptly'],
        ['High-resistance earthed via NER', 'Fault current limited by the NER to a value set by design; damage at the fault point limited; transient overvoltages reduced compared with insulated neutral', 'Earth-fault relays (core-balance / residual CT, NER current) giving alarm or selective trip as designed'],
        ['Low-resistance / solid earthing', 'Higher fault current; fast selective tripping required', 'Earth-fault relays tripping the faulty feeder']]) +
      H('Requirements to know (check the current editions)') + L([
        'In systems with earthed neutral, the earth-fault current must be large enough for the earth-fault protection to operate reliably: IACS UR E11 requires it to be <b>not less than three times</b> the minimum current needed to operate any earth-fault protection device.',
        'Earth faults must be indicated (alarm) and, where the fault current makes it necessary, the faulty circuit must be tripped automatically – IEC 60092-503 / IACS UR E11 / class rules give the details.',
        'Where generators share a common neutral connection or several NERs are used, the arrangement (e.g. which generator neutral is connected, neutral switching, circulating-current concerns) is decided by the designer and class – <b>per class rules / maker</b>.']) +
      H('Neutral earthing resistor (NER) – what the ETO checks') + L([
        'Resistor elements and connections: no corrosion, overheating, broken elements or loose terminals; enclosure ventilation clear.',
        'Resistance value against the nameplate (measured with the NER isolated and per maker procedure).',
        'NER current transformer / monitoring relay healthy; any NER-open-circuit supervision working.',
        'Neutral isolator / earthing switch positions correct for the generator configuration.',
        'An open-circuit NER can turn a resistance-earthed system into an insulated one without anyone noticing – supervision and routine checks matter.']) +
      H('Earth-fault finding on HV') + L([
        'Read the relay event records: which feeder relay picked up, residual current / voltage values.',
        'On an insulated-neutral system, faulted feeders are usually located by selective (directional) earth-fault relays or by switching circuits off one at a time – this must be done as a planned <b>switching programme</b> under the HV rules, never by trial-and-error racking.',
        'Once the circuit is isolated and earthed under a permit, insulation tests locate the fault (cable, termination, motor, transformer).']) + NOTE
    ],
    ['cables', '🧵', 'Cables & terminations', () =>
      `<p>HV cables are normally <b>screened</b> (each core with a semiconducting conductor screen, insulation – usually XLPE or EPR – semiconducting insulation screen and metallic screen), so the electric field is confined inside the insulation and evenly distributed. Shipboard HV cables must be type-approved and installed to class rules (IACS UR E11 / IEC 60092-503 / cable standards referred to there).</p>` +
      H('Terminations and joints') + L([
        'Where the screen is cut back, the field concentrates at the screen edge. <b>Stress control</b> (stress-control tube, stress cone or geometric / refractive stress control in a pre-moulded termination) spreads the field; without it, partial discharge and tracking follow.',
        'Terminations are kits specific to cable size, insulation, voltage rating and indoor/outdoor use. Follow the kit instructions exactly: cut-back dimensions, semicon removal without nicking the insulation, cleaning direction (from insulation towards semicon), no contamination.',
        'Screen earthing: the metallic screen is bonded to earth as per the design (usually at both ends or one end – design decision). Make the screen earth connection as drawn.',
        'Lug crimping with the specified tool and die; torque bolted connections to the maker value.',
        'Separable (plug-in) connectors: seat fully, correct interface type, fit insulating caps on unused bushings.',
        'HV terminations are done by <b>trained / certified jointers</b> where company or class rules require.']) +
      H('Installation points (IACS UR E11 / class rules)') + L([
        'HV cables are kept separate from LV cables (separate cable runs or segregation as required by class) and are marked as HV.',
        'Minimum bending radius, support spacing and protection against mechanical damage per cable maker and class rules.',
        'After installation, and before a new HV cable or an addition to an existing installation is put into service, a <b>voltage withstand test</b> is required (IACS UR E11), carried out after an insulation-resistance test. Test voltage, AC / DC choice and duration are as given in UR E11 / class rules / cable maker – do not improvise them.']) +
      H('Air clearances') + `<p>IEC 60092-503 / IACS UR E11 give minimum clearances (phase–phase and phase–earth) for non-type-tested arrangements, increasing with voltage: 55 mm for 3.3 kV, 90 mm for 6.6 kV, 120 mm for 11 kV and 160 mm for 15 kV systems. Check the current edition before relying on these, and remember type-tested switchgear may use different (tested) values.</p>` + NOTE
    ],
    ['switching', '📋', 'Switching programmes & authorisation', () =>
      `<p>All HV operations on board are done under the vessel’s <b>HV safety rules</b> (part of the safety management system). The roles and documents below are common practice in marine and offshore HV rules – titles vary between companies; confirm with your company procedure.</p>` +
      H('Typical roles (common practice – confirm with company procedure)') + TB(['Role', 'Responsibility'], [
        ['Designated / Authorised Person (AP)', 'Appointed in writing as competent for HV; prepares and approves switching programmes, carries out or directs switching, issues and cancels permits'],
        ['Competent Person (CP)', 'Trained person who carries out work on HV equipment under a permit issued by the AP'],
        ['Person in charge / Master and Chief Engineer', 'Overall responsibility; authorise HV work and switching per SMS'],
        ['Safety observer / second person', 'Accompanies the AP during switching and testing as required by the rules']]) +
      H('Switching programme (switching schedule)') + L([
        'A <b>written, step-by-step sequence</b> of every operation: open breaker X, rack out truck Y, lock shutters, prove dead, close earthing switch Z, apply portable earths at A, etc., with the <b>reverse sequence</b> for restoration.',
        'Prepared from the current single-line diagram and checked by a second competent person; approved by the AP / chief engineer per SMS.',
        'Each step is ticked off and timed as it is done. If anything does not match the programme (labels, positions, an interlock blocking), <b>stop</b> – do not improvise.',
        'Considers power management: load transfer, generator availability, blackout risk, essential services and DP / operational status before switching.',
        'Identifies all possible sources of supply, including back-feed through transformers (LV side), generators, shore connection, and capacitors / drives.']) +
      H('Documents used') + TB(['Document', 'Purpose'], [
        ['Permit to work (electrical / HV)', 'Authorises a defined job on defined, isolated and earthed equipment; lists isolation points and earths'],
        ['Switching programme', 'Sequence of operations to isolate, earth and restore'],
        ['Sanction for test', 'Allows testing that requires removal of earths or energising, issued instead of a permit for that period'],
        ['Limitation of access', 'For work near (not on) HV equipment, e.g. cleaning around a switchboard'],
        ['Lock / key safe register and caution / danger notices', 'Controls locks and keys at isolation points and earths']]) +
      `<p>The general permit and LOTO system is described on ${A('safety.html', 'Electrical Safety &amp; Isolation')}.</p>` + NOTE
    ],
    ['isolation', '🔒', 'Safe isolation & earthing (step by step)', () =>
      `<p>The sequence below follows the widely used “five safety rules” (EN 50110-1: disconnect completely; secure against re-connection; verify absence of voltage; earth and short-circuit; protect against adjacent live parts) as applied on board under an HV switching programme and permit. Your company HV rules govern.</p>` +
      FIG2() + H('Step by step') + L([
        '<b>1. Plan</b> – define the job, identify all supply sources from the single-line diagram, prepare and approve the switching programme and the permit; brief everyone involved. Correct PPE for switching as required by company rules.',
        '<b>2. Disconnect</b> – open the circuit-breaker / contactor at every source end (including the remote end and any LV back-feed through a transformer). Check the mechanical position indicator.',
        '<b>3. Isolate</b> – rack the withdrawable unit to Disconnected / Withdrawn (or open the disconnector) so there is a visible / indicated isolating gap; confirm shutters are closed.',
        '<b>4. Secure</b> – lock the truck / racking mechanism and shutters with personal / safety locks, remove control fuses or racking handle if specified, fit danger / caution notices, put keys in the key safe.',
        '<b>5. Prove dead</b> – using an <b>HV voltage detector</b> to IEC 61243-1 rated for the system voltage: test the detector on a known live source or its proving unit, test each phase at the point of work, then test the detector again (prove – test – prove). Capacitive indicators on the panel help but follow company rules on whether they are sufficient.',
        '<b>6. Earth</b> – close the integral earthing switch (only after proving dead) and then, where the work requires, apply <b>portable earths</b> at the point of work: connect the earth end first, then the phase clamps with an insulated rod; remove in the reverse order.',
        '<b>7. Protect against adjacent live parts</b> – screens, barriers, lock busbar shutters, mark the safe working zone.',
        '<b>8. Issue the permit</b> – the AP issues the permit to the CP at the place of work, showing the isolation and earthing points; the CP signs to accept.',
        '<b>9. Restore</b> – the CP signs the permit clear, all persons and tools withdrawn, portable earths removed and counted, permit cancelled; restore by the reverse switching programme.']) +
      H('Sanction for test') + L([
        'Tests such as insulation resistance or withstand testing of a cable may need the earths removed. This is done only under a <b>sanction-for-test</b> (or equivalent) issued by the AP, which replaces the permit for that period.',
        'During the test, the test area is barriered and the far end guarded or locked; nobody else works on the circuit.',
        'After every test, the circuit is <b>discharged and re-earthed</b> before anyone touches it; long cables and machine windings can hold a dangerous charge after DC testing – discharge for at least as long as the maker / test-set instructions require.']) +
      H('Never') + L([
        'Close an earthing switch or apply portable earths before proving dead.',
        'Rely on a single breaker opening, a remote indication or someone’s word that the circuit is dead.',
        'Use an LV tester or multimeter on HV conductors.',
        'Leave a permit open with nobody responsible for it, or work outside the permit limits.']) + NOTE
    ],
    ['testing', '🧪', 'Testing', () =>
      H('Insulation resistance (IR) and polarisation index (PI) – IEEE 43-2013') +
      `<p>IEEE 43-2013 is the recommended practice for IR testing of <b>rotating machinery</b> (HV motors and generators). Use it for machines; cable acceptance follows the cable rules below.</p>` +
      TB(['Winding rated voltage (V)', 'DC test voltage (V) – IEEE 43-2013 guideline'], [
        ['< 1000', '500'],
        ['1000 – 2500', '500 – 1000'],
        ['2501 – 5000', '1000 – 2500'],
        ['5001 – 12 000', '2500 – 5000'],
        ['> 12 000', '5000 – 10 000']]) +
      L([
        '<b>PI</b> = IR at 10 min / IR at 1 min. IEEE 43-2013 recommended minimum PI: <b>1.5</b> for thermal class A insulation and <b>2.0</b> for class B, F and H.',
        'Recommended minimum IR at 1 min, corrected to 40 °C (IEEE 43-2013): <b>100 MΩ</b> for most AC windings built after about 1970 (form-wound coils); <b>kV + 1 MΩ</b> for most windings made before about 1970; <b>5 MΩ</b> for random-wound and form-wound machines below 1 kV.',
        'If the 1-min IR is very high (IEEE 43 gives above 5000 MΩ), the PI may not be meaningful and can be disregarded.',
        'IR depends strongly on temperature and humidity: record winding temperature and correct per IEEE 43; trend results over time rather than judging a single reading.',
        'Discharge the winding after the test (IEEE 43 recommends grounding for a time related to the test duration – follow the standard / maker).']) +
      `<p>Insulation testing basics and LV values: ${A('insulation.html', 'Earthing &amp; Insulation')}.</p>` +
      H('Cable withstand testing – IEEE 400 series') + L([
        '<b>IEEE 400</b> is the guide for field testing and evaluation of the insulation of shielded power cable systems rated 5 kV and above; it compares the methods (DC, VLF, damped AC, power-frequency AC, partial discharge, dissipation factor).',
        '<b>IEEE 400.2</b> covers <b>VLF</b> (very-low-frequency) testing, in the range <b>0.01 Hz to 1 Hz</b>; 0.1 Hz is the usual test frequency. VLF lets a small test set stress a long, high-capacitance cable with an AC waveform.',
        'IEEE 400 notes that <b>high-voltage DC testing of aged extruded (XLPE) cables</b> can leave space charge and may damage them; VLF or other AC methods are generally preferred for in-service XLPE cables.',
        'Test voltage levels and durations (installation, acceptance, maintenance) are given in IEEE 400.2 tables and in class rules / IACS UR E11 for shipboard acceptance – take the values from the document and the cable maker; do not copy them from memory.',
        'VLF tan-delta (dissipation factor) measurement, also in IEEE 400.2, gives a condition assessment in addition to pass / fail withstand.']) +
      H('Partial discharge (PD) as condition monitoring') + L([
        'PD is a small electrical discharge that only partly bridges the insulation (voids, surface tracking, poor terminations). It is an early sign of deterioration in HV cables, terminations, switchgear and machine windings.',
        'Measured online (TEV, ultrasonic / airborne acoustic, HFCT sensors) or offline (with VLF or AC source – IEEE 400.3 covers PD testing of shielded cable in the field).',
        'Trend the results: a rising PD level or a new PD source is more significant than one absolute value. Interpretation is specialist work – common practice is to use the maker or a specialist contractor.']) +
      H('Other routine HV tests') + TB(['Test', 'Purpose / notes'], [
        ['Contact (micro-ohm) resistance', 'DC micro-ohmmeter across each closed breaker / contactor pole and busbar joints; compare with maker values and previous results; high value indicates contact wear or poor joint'],
        ['Vacuum interrupter integrity', 'AC (or maker-specified) withstand test across open contacts at the maker’s voltage; a failed bottle has lost vacuum'],
        ['Breaker timing and mechanism', 'Opening / closing times, coil operation at minimum control voltage, spring charging – per maker'],
        ['Relay secondary injection', 'Inject current / voltage into the protection relay to verify pick-up and timing against the settings sheet; trip the breaker – see the Protection Relays guide'],
        ['Interlock function check', 'Confirm each mechanical and key interlock prevents the wrong operation'],
        ['Earthing switch and portable earths', 'Inspect clamps, leads and continuity; no damaged strands']]) +
      `<p>Relay testing details: ${A('protrelays.html', 'Protection Relays &amp; Coordination guide')}.</p>` + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'The vessel’s <b>HV safety rules</b>, who is appointed as Authorised Person, and whether you are authorised for HV switching – and only work within your appointment.',
        'The HV <b>single-line diagram</b>: generators, bus sections, bus-ties, transformers, motor feeders, NERs, shore connection and all possible back-feeds.',
        'How each HV panel’s truck, shutters, earthing switch, interlocks and key system work – practise on a de-energised panel in Test position.',
        'The <b>neutral earthing</b> arrangement and how earth faults are alarmed or tripped.',
        'How to prepare, check and execute a <b>switching programme</b>, and how permit, sanction-for-test and limitation-of-access documents work.',
        'How to use and check the <b>HV voltage detector</b> (IEC 61243-1, correct voltage range, proving unit) and the portable earths.',
        'IR / PI testing per IEEE 43-2013 for HV machines; the principles of VLF and PD testing (IEEE 400 series) – usually done with or by specialists.',
        'How to read protection relay event records after an HV trip – and never re-close on a fault without investigation.',
        'The ratings and IAC classification of your switchgear, and where the arc-venting path goes.',
        'STCW requires competence in operation and maintenance of power systems above 1000 V for engineer and ETO certificates – company HV training is usually required in addition.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance', () =>
      TB(['Interval (common practice – confirm with maker / company procedure / PMS)', 'Task'], [
        ['Daily / each watch', 'Switchboard room temperature and ventilation; no unusual noise, smell (ozone), heat or discharge sounds; relay healthy LEDs; earth-fault alarms; NER monitoring'],
        ['Monthly / quarterly', 'Visual inspection through windows; thermographic survey of accessible points where safe and designed for it; online PD check where equipment is fitted'],
        ['Periodically (per maker – often linked to number of operations or years)', 'Breaker / contactor maintenance with the unit withdrawn: clean, inspect, lubricate mechanism per maker, check contact wear indicator, micro-ohm test, vacuum integrity test, timing / coil tests'],
        ['At planned shutdown of a bus section', 'Busbar compartment inspection, joint torques, insulator cleaning, shutter and interlock checks, earthing switch operation, IR test of busbars'],
        ['Per PMS / class survey', 'Protection relay secondary injection and trip test; NER resistance check; IR / PI of HV generators and motors (IEEE 43-2013)'],
        ['After a fault or trip', 'Download relay records, inspect breaker, check contact wear, IR test of the faulted circuit before re-energising'],
        ['After cable / termination work', 'IR test and voltage withstand test per IACS UR E11 / class rules / cable maker before service']]) +
      H('Good practice') + L([
        'Record as-found and as-left values; trend IR, PI, micro-ohm and PD results.',
        'Use only maker spare parts and lubricants for breaker mechanisms; follow the maker’s operation counts for interrupter replacement.',
        'Keep the switchboard room clean, dry and ventilated; moisture and dust are the main causes of tracking.',
        'All maintenance inside HV compartments is done isolated and earthed under a permit – see the safe isolation tab.']) + NOTE
    ],
    ['trouble', '🧰', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely causes', 'Checks / actions'], [
        ['Breaker will not close', 'Spring not charged, interlock active (truck not fully in Service / Test, earthing switch closed), closing coil or control supply fault, protection lockout active, undervoltage release not energised', 'Check spring indicator, truck position, earthing switch, control fuses / DC supply, lockout relay and close-block signals, PMS permissives'],
        ['Breaker trips on closing', 'Real fault on the circuit, closing onto earths left on, protection setting or inrush issue', 'Do not re-close; read relay record; confirm all earths removed; isolate and test the circuit'],
        ['Truck will not rack in or out', 'Breaker closed, earthing switch closed, racking lock / padlock fitted, mechanical damage or misalignment', 'Check breaker open and earthing switch open; check locks; do not force – consult maker'],
        ['HV earth-fault alarm (insulated neutral)', 'Insulation failure in cable, termination, motor or transformer; moisture; VT / relay fault', 'Read relay values; follow a planned switching programme to locate; IR test the suspect circuit under permit'],
        ['Earth-fault trip on resistance-earthed system', 'Insulation failure on the tripped feeder', 'Keep isolated; IR test cable and equipment; inspect terminations; do not re-close until cleared'],
        ['No earth-fault indication although a fault is suspected', 'NER open-circuit, neutral isolator open, relay or CT fault', 'Check NER continuity and monitoring, neutral switch position, relay test'],
        ['Discharge noise, ozone smell or tracking marks', 'Partial discharge at terminations, contamination, moisture, damaged stress control', 'PD survey; plan isolation, inspect and clean or re-terminate'],
        ['Hot spot on thermography', 'Loose or corroded joint, worn contacts, overload', 'Micro-ohm test, re-torque or repair under permit; check load'],
        ['Low IR / low PI on HV motor or generator', 'Moisture, contamination, insulation ageing', 'Correct to 40 °C per IEEE 43; dry out with heaters; clean; retest and trend; consult maker'],
        ['Vacuum interrupter test failure', 'Loss of vacuum, contacts worn beyond limit', 'Replace interrupter / pole per maker; do not return to service']]) + NOTE
    ],
    ['safety', '🦺', 'Safety & lessons', () =>
      L([
        'HV accidents typically come from <b>wrong identification</b> (working on the wrong panel or cable), <b>back-feed</b> (transformer LV side, generator, shore supply), <b>not proving dead</b>, <b>earths left on</b> at restoration, and <b>bypassed interlocks</b>.',
        'Follow the switching programme exactly; if anything is unexpected, stop and re-plan.',
        'An HV circuit is dead only when it is isolated, locked, <b>proven dead with an HV detector</b> and <b>earthed</b> – in that order.',
        'Keep switchgear doors and covers closed and secured during switching – the internal-arc classification relies on it. Stand at a classified side, operate from the front, and use remote / extended racking where fitted.',
        'Charged cables: always discharge and earth after IR or withstand testing.',
        'Never assume a capacitive indicator, a PMS mimic or a relay display proves the circuit is dead.',
        'Keep the HV room locked; access only for authorised persons.',
        'In an electrical fire or electric shock, isolate the supply first and follow the emergency procedure – see ' + A('safety.html', 'Electrical Safety &amp; Isolation') + '.']) + NOTE
    ],
    ['refs', '📚', 'References', () =>
      TB(['Document', 'What this guide uses it for'], [
        ['IEC 60092-503 – Electrical installations in ships: special features – AC supply systems with voltages above 1 kV up to and including 15 kV', 'Scope of shipboard HV, earthed / insulated neutral systems, earth-fault indication, clearances'],
        ['IACS UR E11 – Unified Requirements for systems with voltages above 1 kV up to 15 kV', 'Earth-fault current at least three times the minimum operating current of earth-fault protection, clearances, cable withstand test after installation'],
        ['IEC 62271-200 – High-voltage switchgear and controlgear: AC metal-enclosed switchgear and controlgear for rated voltages above 1 kV and up to and including 52 kV', 'Metal-enclosed switchgear, internal-arc classification (IAC, accessibility types, F/L/R sides)'],
        ['IEC 61243-1 – Live working: voltage detectors – capacitive type for voltages exceeding 1 kV AC', 'HV voltage detectors for proving dead'],
        ['IEEE 43-2013 – Recommended Practice for Testing Insulation Resistance of Electrical Machinery', 'IR test voltages, minimum IR and PI values for HV machines'],
        ['IEEE 400.2 – Guide for field testing of shielded power cable systems using very low frequency (VLF)', 'VLF frequency range and VLF withstand / tan-delta testing']]) +
      `<p>Also referred to in the text: IEC 62271-100 (circuit-breakers – making current factor, operating sequences), IEC 62271-102 (earthing switch classes E0/E1/E2), IEEE 400 and IEEE 400.3 (cable field testing, PD), EN 50110-1 (five safety rules), IEC 61936-1 (power installations exceeding 1 kV AC – common rules). Class rules of the vessel’s classification society and the makers’ manuals give the actual values for each vessel.</p>` + NOTE
    ]
  ];
  ETO.page({
    title: 'High-Voltage Systems (Guide)', icon: '⚡', accent: '#b91c1c',
    subtitle: 'What the ETO should know about HV (>1 kV AC) systems on ships and offshore units – HV switchgear and interlocks, neutral earthing and earth faults, cables and terminations, switching programmes, safe isolation and earthing, HV testing, maintenance and troubleshooting.',
    refs: ['IEC 60092-503', 'IACS UR E11', 'IEC 62271-200', 'IEC 61243-1', 'IEEE 43-2013', 'IEEE 400.2'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
