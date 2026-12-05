(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const FIG2 = () => { const D = ETO.D; return ETO.fig({ id: 'ctvt', title: 'CT and VT secondary circuits', w: 780, h: 315, minw: 620,
  svg: D.hs('prim', `<rect class="hit" x="30" y="55" width="330" height="30"/><path class="w thick" d="M30 70H360"/>`) + D.t(40, 60, 'P1', 'lb', 'start') + D.t(350, 60, 'P2', 'lb', 'end') + D.arrow(90, 50, 150, 50) + D.t(120, 40, 'primary current', 'bs') +
    D.hs('ct', `<ellipse class="sym" cx="200" cy="70" rx="14" ry="30"/>`) + D.t(200, 118, 'CT', 'lb') +
    D.t(178, 140, 'S1', 'bs', 'end') + D.t(222, 140, 'S2', 'bs', 'start') + D.w('190,98 190,190') + D.w('210,98 210,190') +
    D.hs('link', `<rect class="hit" x="180" y="140" width="40" height="30"/><circle class="jn" cx="190" cy="162" r="3"/><circle cx="210" cy="162" r="3" fill="none" stroke="currentColor" stroke-width="1.6"/><path class="w" d="M190 162L205 147"/>`) + D.t(222, 160, 'shorting link – open in service', 'bs', 'start') +
    D.box(140, 190, 120, 50, 'Relay / meter', 'ratio set to match', 'relay') + D.w('210,240 210,262') + D.hs('earth', D.earth(210, 262).replace('class="w"', 'class="w"'))  +
    D.t(200, 306, '⚠ never open-circuit a loaded CT', 'warn') +
    D.hs('hv', `<rect class="hit" x="430" y="55" width="330" height="30"/><path class="w thick" d="M430 70H760"/>`) + D.t(440, 60, 'busbar / line', 'bs', 'start') +
    D.w('590,70 590,95') + D.hs('vtf', `<rect class="blk red" x="582" y="95" width="16" height="26" rx="3"/>`) + D.w('590,121 590,135') + D.tx(590, 155, '', 'vt') + D.t(612, 162, 'VT', 'lb', 'start') +
    D.t(574, 142, '●', 'bs', 'end') + D.t(574, 172, '●', 'bs', 'end') + D.t(560, 130, 'A–N', 'bs', 'end') + D.t(576, 200, 'a–n', 'bs', 'end') +
    D.w('590,175 590,186') + D.hs('vtf2', `<rect class="blk red" x="582" y="186" width="16" height="20" rx="3"/>`) + D.w('590,206 590,218') + D.w('598,178 640,178 640,190') + D.hs('vte', D.earth(640, 190)) +
    D.box(530, 218, 120, 50, 'Relay / meter', 'VT secondary', 'relay2') + D.t(590, 306, '⚠ never short-circuit a VT', 'warn'),
  keys: {
    prim: ['Primary conductor (P1 → P2)', 'Current through the CT. Polarity marks P1 / P2 and S1 / S2 matter for directional (32, 67), differential (87) and residual earth-fault measurement.'],
    ct: ['Current transformer', 'Ratio e.g. 1000/1 A or 1000/5 A. Protective class (5P / 10P with accuracy limit factor) or PX for differential schemes.'],
    link: ['Shorting link / test block', 'Open in normal service, so the CT current flows through the relay. Close it (short the secondary) before removing a relay or meter. Never leave the CT secondary open while primary current flows – dangerous high voltage.'],
    relay: ['Relay / meter (CT input)', 'Configured with the same ratio and secondary rating as the CT. Burden (relay + leads) must not exceed the CT rating.'],
    earth: ['Single-point earth', 'Earth the CT secondary circuit at one point only, as per the drawings.'],
    hv: ['Busbar / line', 'Voltage measured by the VT.'],
    vtf: ['VT primary fuse', 'Protects the system from a VT fault.'],
    vt: ['Voltage transformer', 'Reduces system voltage to a standard secondary voltage for relays and meters. Polarity marks (● / A–N, a–n) must match the drawings – wrong polarity upsets directional, power and synchronising functions.'],
    vtf2: ['VT secondary fuse / MCB', 'Protects the VT against a short circuit in the secondary wiring. Its auxiliary contact can feed VT-supervision (fuse-failure) logic.'],
    vte: ['Secondary earth', 'The VT secondary circuit is earthed at one point only, as per the drawings.'],
    relay2: ['Relay / meter (VT input)', 'Fed through the secondary fuse / MCB. A blown VT fuse can cause false 27, 32 or 40 operation – VT-supervision logic can block these.'] } }); };
  const FIG3 = () => { const D = ETO.D; return ETO.fig({ id: 'idmt', title: 'IEC inverse-time curve families (shape only)', w: 730, h: 290, minw: 540,
  svg: `<path class="ax" d="M70 20V260H640"/>` + D.t(64, 32, 'time (log)', 'bs', 'end') + D.t(640, 282, 'current (multiple of Is, log) →', 'bs', 'end') +
    D.hs('is', `<path class="w dsh" d="M115 20V260"/><rect class="hit" x="105" y="20" width="20" height="240"/>`) + D.t(118, 276, 'Is', 'lb') +
    D.hs('si', `<path class="crv c3" d="M125 45C170 150 280 190 620 205"/><path class="hitp" d="M125 45C170 150 280 190 620 205"/>`) + D.t(628, 205, 'SI', 'lb', 'start') +
    D.hs('vi', `<path class="crv c2" d="M122 40C150 165 230 222 620 238"/><path class="hitp" d="M122 40C150 165 230 222 620 238"/>`) + D.t(628, 236, 'VI', 'lb', 'start') +
    D.hs('ei', `<path class="crv c1" d="M120 35C135 175 190 242 620 250"/><path class="hitp" d="M120 35C135 175 190 242 620 250"/>`) + D.t(628, 254, 'EI', 'lb', 'start') +
    D.hs('tms', `<path class="crv c3 dsh" d="M130 25C180 110 290 150 620 165"/><path class="hitp" d="M130 25C180 110 290 150 620 165"/>`) + D.t(628, 165, 'SI, higher TMS', 'bs', 'start') + D.arrow(420, 195, 420, 168),
  keys: {
    si: ['Standard inverse (SI)', 'Gentle curve – general feeder protection where the fault level varies with the number of generators online.'],
    vi: ['Very inverse (VI)', 'Steeper – where fault current falls considerably along the system.'],
    ei: ['Extremely inverse (EI)', 'Steepest – grading with fuses, loads with high inrush (transformers, motor groups).'],
    tms: ['Time multiplier (TMS)', 'Shifts the whole curve up or down without changing its shape – used to grade with downstream devices.'],
    is: ['Pick-up current (Is)', 'Above the maximum load current (including allowed overload) and below the minimum fault current. Below Is the relay never operates.'] } }); };
  const FIG4 = () => { const D = ETO.D; return ETO.fig({ id: 'lsig', title: 'ACB trip unit – L, S, I and G regions (shape only)', w: 700, h: 290, minw: 540,
  svg: `<path class="ax" d="M70 20V260H640"/>` + D.t(64, 32, 'time (log)', 'bs', 'end') + D.t(640, 282, 'current (log) →', 'bs', 'end') +
    D.hs('L', `<path class="crv c3" d="M120 30C150 110 220 140 330 150V185"/><path class="hitp" d="M120 30C150 110 220 140 330 150V185"/>`) + D.t(215, 112, 'L – long time', 'lb', 'start') +
    D.hs('S', `<path class="crv c2" d="M330 185H450"/><path class="hitp" d="M330 185H450"/>`) + D.t(390, 175, 'S – short time', 'lb') +
    D.hs('I', `<path class="crv c1" d="M450 185V245H620"/><path class="hitp" d="M450 185V245H620"/>`) + D.t(540, 236, 'I – instantaneous', 'lb') +
    D.hs('G', `<path class="crv dsh" style="stroke:#8b5cf6" d="M150 30V160H620"/><path class="hitp" d="M150 30V160H620"/>`) + D.t(625, 156, 'G (Ig, tg)', 'bs', 'start'),
  keys: {
    L: ['L – Long time (overload)', 'Inverse-time overload protection. Settings Ir (current) and tr (time band).'],
    S: ['S – Short time', 'Short-circuit with an intentional delay so downstream breakers can clear first. Settings Isd, tsd, optional I²t.'],
    I: ['I – Instantaneous', 'High-level short-circuit, no intentional delay. Set Ii – or off where time discrimination is needed.'],
    G: ['G – Ground fault', 'Definite time: no operation below the pick-up Ig (vertical line), then trips after the fixed delay tg (horizontal line). Earth fault on earthed-neutral systems. Settings Ig and tg. Not used for earth faults on insulated (IT) systems.'] } }); };
  const FIG = () => { const D = ETO.D; return ETO.fig({ id: 'disc', title: 'Time-graded discrimination (qualitative)', w: 790, h: 320, minw: 600,
  svg: `<path class="ax" d="M70 20V270H540"/>` + D.t(64, 30, 'time', 'bs', 'end') + D.t(540, 290, 'current (log) →', 'bs', 'end') +
    D.hs('fdr', `<path class="crv c1" d="M110 30C140 120 200 185 290 205H320V250H530"/><path class="hitp" d="M110 30C140 120 200 185 290 205H320V250H530"/>`) +
    D.hs('tie', `<path class="crv c2" d="M150 30C180 110 240 160 340 172H390V218H530"/><path class="hitp" d="M150 30C180 110 240 160 340 172H390V218H530"/>`) +
    D.hs('gen', `<path class="crv c3" d="M190 30C220 95 290 135 400 140H450V186H530"/><path class="hitp" d="M190 30C220 95 290 135 400 140H450V186H530"/>`) +
    D.hs('mar', `<rect class="hit" x="490" y="214" width="30" height="40"/><line class="ar" x1="505" y1="222" x2="505" y2="246" marker-end="url(#ah)" marker-start="url(#ah)"/>`) + D.t(500, 265, 'margin', 'bs', 'end') +
    D.hs('inst', `<rect class="hit" x="300" y="235" width="40" height="30"/>`) + D.t(325, 264, 'inst.', 'bs') +
    D.gen(660, 40, '', 'gen') + D.hs('gen', `<path class="crv c3" d="M660 59V130"/><path class="hitp" d="M660 59V130"/><rect x="653" y="88" width="14" height="14" rx="2" style="fill:var(--card);stroke:#2563eb;stroke-width:2.4"/>`) +
    `<line class="bus" x1="600" y1="130" x2="720" y2="130"/>` +
    D.hs('tie', `<path class="crv c2" d="M620 130V220"/><path class="hitp" d="M620 130V220"/><rect x="613" y="158" width="14" height="14" rx="2" style="fill:var(--card);stroke:#d97706;stroke-width:2.4"/>`) + D.t(608, 200, 'upstream', 'bs', 'end') +
    D.hs('fdr', `<path class="crv c1" d="M700 130V240"/><path class="hitp" d="M700 130V240"/><rect x="693" y="158" width="14" height="14" rx="2" style="fill:var(--card);stroke:#16a34a;stroke-width:2.4"/>`) + D.t(712, 200, 'feeder', 'bs', 'start') +
    D.hs('flt', `<path class="flt" d="M705 236l-12 18h9l-10 20 19-24h-9l10-14z"/>`),
  keys: {
    fdr: ['Feeder device (green)', 'Nearest to the fault – lowest settings, fastest. For a fault on its circuit it must trip before anything upstream.'],
    tie: ['Upstream / bus-tie device (amber)', 'Set above the feeder in current and/or time so it waits for the feeder to clear the fault.'],
    gen: ['Generator breaker (blue)', 'Highest in the ladder: trips only if the downstream devices fail to clear the fault, or for a fault on the busbar.'],
    mar: ['Grading margin', 'Time gap between neighbouring curves – covers breaker opening time, relay overshoot and tolerances. Values come from the coordination study.'],
    inst: ['Instantaneous / short-time region', 'At high fault current the feeder trips instantaneously; upstream devices use a short-time delay so they do not trip first.'],
    flt: ['Fault', 'Only the device nearest to the fault should operate – the rest of the board stays on line.'] } }); };
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const NOTE = '<p>General guidance only. The vessel’s approved coordination (discrimination) study, relay settings sheet, maker documentation and class rules always govern. Values labelled “common practice” must be confirmed with the coordination study / maker.</p>';

  const S = [
    ['overview', '🛡️', 'Overview & principles', () =>
      `<p><b>Protection</b> detects abnormal conditions (short-circuit, overload, earth fault, reverse power, abnormal voltage or frequency) and isolates <b>only the faulty part</b> of the system as quickly as needed, so that the rest of the ship’s supply – especially essential services – keeps running. On board, IEC 60092-202 sets out the system-design requirements for protection; class rules add their own requirements.</p>` +
      H('The four qualities of a protection scheme') + TB(['Quality', 'Meaning'], [
        ['Selectivity (discrimination)', 'Only the protective device nearest to the fault operates; upstream devices stay closed'],
        ['Speed', 'Clear the fault fast enough to limit damage, arc energy, voltage dip and loss of stability'],
        ['Sensitivity', 'Detect the minimum fault current (e.g. one generator online, arcing fault) as well as the maximum'],
        ['Reliability', 'Operate when required (dependability) and never operate when not required (security)']]) +
      H('Key ideas') + L([
        'Every protective device has a <b>zone</b> it protects; zones overlap at breakers so that no part of the system is unprotected.',
        '<b>Main and back-up</b>: if the nearest device fails, the next upstream device must clear the fault, with a time delay.',
        'The <b>maximum</b> fault level governs breaker breaking capacity; the <b>minimum</b> fault level governs whether the trip settings will actually detect the fault.',
        'Protection settings are a <b>system</b> decision documented in the coordination study – never change one setting in isolation.']) +
      `<p>Calculations (fault level, breaker capacity, LSI settings, selectivity, IDMT curves, CT burden / ALF) are on the ${A('protection.html', 'Short-circuit &amp; Protection calculators')} page. See also ${A('generator.html', 'Generator calculations')}, ${A('switchboards.html', 'Main &amp; Emergency Switchboards guide')} and ${A('hvsystems.html', 'High-Voltage Systems guide')}.</p>` + NOTE
    ],
    ['types', '🔧', 'Relay types', () =>
      TB(['Type', 'How it works', 'Points for the ETO'], [
        ['Electromechanical', 'Induction disc or attracted armature driven by CT / VT currents; disc travel gives the inverse-time characteristic', 'No self-supervision; wear, friction and dust change timing; settings by plug bridge and time dial; needs regular injection testing'],
        ['Static (solid-state)', 'Analogue / discrete electronics measure and time the signal', 'Needs an auxiliary supply; components drift with age and temperature; limited or no event records'],
        ['Numerical / IED', 'Microprocessor samples the CT / VT signals and runs protection functions in software', 'Many functions in one unit, event and disturbance records, self-supervision (watchdog) contact, settings files, communication to PMS / SCADA; needs firmware and settings management']]) +
      H('Practical consequences') + L([
        'A numerical relay that loses its <b>auxiliary supply</b> cannot trip – the watchdog / relay-fail contact must be wired to an alarm.',
        'One numerical relay may contain 50/51, 50N/51N, 27, 59, 81, 32, 46, 49 and more – a single failure removes all of them. Know what each relay on board actually does.',
        'Read the <b>event / fault record</b> before resetting: it shows which function picked up, the measured values and the time.',
        'Older electromechanical relays may still protect emergency and auxiliary systems – they need the most frequent testing.']) + NOTE
    ],
    ['ansi', '🔢', 'ANSI device numbers', () =>
      `<p>Device function numbers are defined in <b>IEEE C37.2</b> (Standard for Electrical Power System Device Function Numbers). They appear on single-line diagrams and relay front panels. Suffixes such as N (neutral / earth) and G (ground) are common.</p>` +
      TB(['Number', 'Function (IEEE C37.2)', 'Typical use on board'], [
        ['25', 'Synchronizing or synchronism-check device', 'Generator / bus-tie breaker closing permissive'],
        ['27', 'Undervoltage relay', 'Generator breaker undervoltage, motor restart logic, bus monitoring'],
        ['32', 'Directional power relay', 'Generator reverse power (motoring) protection'],
        ['40', 'Field (loss of excitation) relay', 'Generator loss of field / excitation, mostly larger and HV machines'],
        ['46', 'Reverse-phase or phase-balance current relay', 'Negative-sequence / unbalance protection of generators and motors'],
        ['49', 'Machine or transformer thermal relay', 'Thermal overload of motors, transformers, generators'],
        ['50', 'Instantaneous overcurrent relay', 'Short-circuit protection'],
        ['51', 'AC inverse-time overcurrent relay', 'Overload / overcurrent with IDMT or definite-time delay'],
        ['50N / 51N', 'Instantaneous / time overcurrent on neutral or residual current', 'Earth-fault protection (mainly HV and earthed-neutral systems)'],
        ['52', 'AC circuit breaker', 'Generator, bus-tie and feeder breakers'],
        ['59', 'Overvoltage relay', 'Generator AVR failure, bus overvoltage'],
        ['67', 'AC directional overcurrent relay', 'Bus-tie / parallel feeders where fault direction matters'],
        ['81O / 81U', 'Frequency relay – over / under frequency', 'Governor failure, overload, load shedding'],
        ['86', 'Lockout relay', 'Latches a trip (e.g. after 87) and blocks re-closing until manually reset'],
        ['87', 'Differential protective relay', 'Generator, transformer, large motor or bus differential (mainly HV)']]) +
      L(['Check the actual relay manual: the same number may be implemented with different curves, delays and logic by different makers.']) + NOTE
    ],
    ['ctvt', '🔌', 'CTs & VTs', () =>
      FIG2() + H('Current transformers (IEC 61869-2)') + L([
        '<b>Ratio</b>: e.g. 1000/1 A or 1000/5 A – rated secondary current is 1 A or 5 A (IEC 61869-2). The relay must be configured with the same ratio and secondary rating.',
        '<b>Measuring classes</b> (e.g. 0.2, 0.5, 1) are accurate around rated current; <b>protective classes</b> 5P and 10P are specified by composite error (5 % or 10 %) up to the <b>accuracy limit factor (ALF)</b> – e.g. <b>5P10</b> = 5 % composite error at 10 × rated primary current with rated burden connected.',
        '<b>Class PX</b> (low-leakage, defined by knee-point voltage) is used for differential and other schemes where the maker specifies it.',
        '<b>Burden</b> (VA) = relay input + leads. A higher burden than rated reduces the effective ALF – the CT may saturate during a fault and the relay may under-reach or operate late. Check with the CT burden / ALF calculator on the protection page.',
        '<b>Polarity</b>: primary terminals P1 / P2, secondary S1 / S2 (IEC 61869-2 marking). Wrong polarity reverses directional (32, 67) and differential (87) relays and corrupts residual earth-fault measurement.',
        'Earth the CT secondary circuit at <b>one point only</b> (per the drawings).']) +
      `<p><b>⚠️ Never open-circuit the secondary of a CT while primary current flows.</b> With no secondary current to oppose it, the primary current magnetises the core into saturation and very high voltages appear across the open secondary – danger to life, insulation breakdown and CT damage. Short-circuit the secondary with the test block / shorting links <b>before</b> disconnecting a relay or meter.</p>` +
      H('Voltage transformers (IEC 61869-3)') + L([
        'Reduce system voltage to a standard secondary voltage for relays and meters (e.g. HV systems; on LV switchboards relays often measure directly or through small VTs).',
        'Opposite rule to a CT: <b>never short-circuit a VT secondary</b> – it is protected by fuses or MCBs.',
        'A blown VT fuse can cause false under-voltage (27), reverse power (32) or loss-of-field (40) operation – numerical relays often have VT-supervision (fuse-failure) logic to block these functions.']) + NOTE
    ],
    ['idmt', '⏲️', 'IDMT curves & settings', () =>
      `<p>An <b>IDMT</b> (Inverse Definite Minimum Time) relay operates faster as the current increases. IEC 60255-151 defines the standard inverse-time characteristics:</p>` +
      `<p><b>t = TMS × k / ((I / Is)<sup>α</sup> − 1)</b> &nbsp; where Is = current setting (pick-up), TMS = time multiplier setting.</p>` +
      TB(['Curve (IEC 60255-151)', 'k', 'α', 'Typical application'], [
        ['Standard inverse (SI)', '0.14', '0.02', 'General feeder protection where fault level varies with generation'],
        ['Very inverse (VI)', '13.5', '1', 'Where fault current falls considerably along the system'],
        ['Extremely inverse (EI)', '80', '2', 'Grading with fuses; loads with high inrush (transformers, motor groups)']]) +
      FIG3() + H('The settings') + L([
        '<b>Is (pick-up / plug setting)</b> – above the maximum load current (including allowed overload) and below the minimum fault current.',
        '<b>TMS (time multiplier / time dial)</b> – shifts the curve up or down to grade with downstream devices.',
        '<b>Curve type</b> – chosen to run parallel to the devices it must discriminate with.',
        '<b>High-set / instantaneous (50)</b> – a definite-time element for close-in faults, set above the through-fault current seen for downstream faults.',
        '<b>Definite-time</b> (DT) elements: fixed delay above pick-up – common on generator short-circuit protection.']) +
      `<p>Operating time, TMS calculation and curve plotting: use ${A('protection.html', 'Short-circuit &amp; Protection calculators')} (IDMT relay). This page does not repeat that maths.</p>` +
      L(['Older and some ANSI/IEEE-curve relays use different curve equations – check which family the relay is set to before comparing timings.']) + NOTE
    ],
    ['coord', '📈', 'Discrimination & coordination study', () =>
      FIG() + H('Discrimination methods') + TB(['Method', 'Principle', 'Limitations'], [
        ['Current discrimination', 'Downstream device trips at a current the upstream device does not reach (fault current falls along cables / through transformers)', 'Works only where fault levels differ significantly between the two locations'],
        ['Time discrimination', 'Upstream device has a longer delay (short-time delay or IDMT grading) than downstream', 'Clearing time grows towards the source – the generator side clears slowest'],
        ['Energy / let-through', 'Current-limiting downstream breaker or fuse limits the energy so the upstream device does not trip', 'Must be proven by maker selectivity tables'],
        ['Logic / zone-selective interlocking (ZSI)', 'Downstream device sends a blocking signal upstream; the upstream device trips fast only if not blocked', 'Needs wiring or communication and its supervision; must be tested'],
        ['Unit (differential) protection', 'Compares current in and out of a zone (87); operates only for faults inside the zone', 'Needs matched CTs; covers its zone only – back-up still required']]) +
      H('Coordination study') + L([
        'Calculates maximum and minimum fault levels (e.g. per IEC 61363-1 for ships, or IEC 60909), lists every protective device and its settings, and plots <b>time-current curves</b> on log-log paper per voltage level.',
        'For each pair of devices it checks that the curves do not cross within the possible fault-current range and that there is a <b>grading margin</b> between them. A margin of roughly 0.3–0.4 s between IDMT relays is <i>common practice – confirm with the coordination study / maker</i>; modern numerical relays and breakers may allow less.',
        'It also checks that cables and equipment are protected against overload and short-circuit (thermal withstand) and that the minimum fault still trips the device.',
        'Breakers used for time discrimination must withstand the fault for the delay: IEC 60947-2 <b>utilisation category B</b> breakers have a rated short-time withstand current (Icw); category A breakers have no intended short-time delay.',
        'The study is part of the approved electrical documentation; it must be updated after modifications (new loads, generators, transformers, breakers).']) +
      `<p>Check two devices quickly with the selectivity calculator on ${A('protection.html', 'Short-circuit &amp; Protection calculators')}.</p>` + NOTE
    ],
    ['gen', '⚙️', 'Generator & feeder protection set', () =>
      H('Generator protection (typical set)') + TB(['Function', 'Purpose', 'Setting source'], [
        ['Overcurrent / overload (51)', 'Protects generator and cable against overload; coordinated with preferential trip', 'Class rules and coordination study'],
        ['Short-circuit (50 / short-time delay)', 'Fast clearance with delay to allow downstream discrimination', 'Coordination study'],
        ['Reverse power (32)', 'Detects the generator motoring (prime-mover failure) when in parallel and prevents the other sets driving it', 'Class rules and engine maker (diesel and turbine values differ)'],
        ['Undervoltage (27)', 'Trips / prevents closing of the generator breaker on low or no voltage', 'Class rules'],
        ['Overvoltage (59)', 'AVR failure, over-excitation', 'Class rules / maker'],
        ['Under / over frequency (81U / 81O)', 'Governor failure, overload, overspeed', 'Class rules / maker'],
        ['Loss of excitation (40)', 'Machine absorbs reactive power when excitation fails', 'Maker / study (more common on larger and HV machines)'],
        ['Negative sequence (46)', 'Unbalanced load or open phase heats the rotor', 'Generator maker'],
        ['Differential (87)', 'Internal stator faults – fast, selective', 'Typically on HV / large machines per class rules and study'],
        ['Earth fault (51N / 64)', 'Earth faults in earthed systems; insulation monitoring in insulated systems', 'System earthing design and class rules']]) +
      L([
        'IEC 60092-202 and class rules state which functions are required for a generator of a given type, rating and voltage – the <b>values</b> are given by class rules, the maker and the coordination study, not by this guide.',
        'Several functions (e.g. 27, 81) may trip the breaker through the <b>undervoltage release</b> or shunt trip – know which coil each function uses.']) +
      H('Feeder, transformer and motor protection') + L([
        'Feeders: overcurrent / short-circuit (50/51), with earth fault (50N/51N) on earthed systems.',
        'Transformers: overcurrent on primary, often thermal (49) via winding temperature; differential (87) on large / HV units per study.',
        'Motors: thermal overload (49), short-circuit (50), unbalance / phase loss (46), stall / locked rotor, undervoltage (27) and earth fault – see the motor protection calculator on the protection page.']) +
      `<p>Generator ratings, load sharing and related calculations: ${A('generator.html', 'Generator calculations')}.</p>` + NOTE
    ],
    ['acb', '🔋', 'ACB trip units (LSIG) & preferential trip', () =>
      FIG4() + `<p>Air circuit breakers (ACBs) and many MCCBs to IEC 60947-2 have <b>electronic trip units</b>. The functions are commonly labelled LSIG (maker terminology):</p>` +
      TB(['Letter', 'Function', 'Settings (names vary by maker)'], [
        ['L – Long time', 'Overload, inverse-time', 'Ir (current) and tr (time band)'],
        ['S – Short time', 'Short-circuit with intentional delay for discrimination', 'Isd (current), tsd (delay), optional I²t on / off'],
        ['I – Instantaneous', 'High-level short-circuit, no intentional delay', 'Ii, or off where time discrimination is needed (category B breakers)'],
        ['G – Ground fault', 'Earth fault on earthed-neutral systems', 'Ig (current), tg (delay)']]) +
      L([
        'Generator ACB trip units may also include protection functions such as reverse power or under-voltage – check whether these are in the trip unit or in a separate relay.',
        'Trip units have a <b>test socket</b> for secondary injection with the maker’s test set; record the settings before and after.',
        'The settings dial positions and the coordination study must match – take a photograph and compare with the settings sheet.',
        'Calculate L and S settings with the LSI calculator on the protection page.']) +
      H('Preferential trip') + L([
        'When a generator is overloaded, <b>non-essential consumers</b> (e.g. galley, air conditioning, cargo-related loads as defined in the drawings) are disconnected automatically, normally in stages, so the generator breaker does not trip and essential services stay supplied. Class rules require arrangements of this kind.',
        'Preferential trip operates <b>before</b> the generator overcurrent protection – its current and time settings must be below / faster than the generator 51 curve (see the coordination study).',
        'Can be a separate relay, a function in the generator protection relay or the PMS / load-shedding function.',
        'Test it periodically by injection or with the PMS test function, and confirm which breakers actually open.']) +
      `<p>Switchboard arrangement and breaker types: ${A('switchboards.html', 'Main &amp; Emergency Switchboards guide')}.</p>` + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'The <b>single-line diagram</b> and which relay / trip unit protects each generator, bus-tie, transformer and main feeder.',
        'Where the approved <b>coordination study</b> and the current <b>relay settings sheet</b> are kept, and their revision.',
        'The IEEE C37.2 numbers on the drawings and what each function does on your relays.',
        'CT safety: shorting links / test blocks, never open a loaded CT secondary; VT fuses and supervision.',
        'How to read a numerical relay’s <b>event and fault records</b> and download them before resetting.',
        'The generator protection set and which functions trip, alarm, or start preferential trip.',
        'How lockout (86) works and who may reset it after a trip.',
        'Settings management: no setting change without authorisation from the chief engineer / company, a revised settings sheet and, where required, class acceptance.',
        'Keep backups of relay setting files and the software / firmware version for each relay.',
        'On HV systems: the HV safety rules and permits apply – see the ' + A('hvsystems.html', 'High-Voltage Systems guide') + '.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & testing', () =>
      TB(['Interval (typical – follow the PMS / maker / class)', 'Task'], [
        ['Daily / each watch', 'Relay healthy / watchdog LEDs, alarms, auxiliary supply; no unexplained trips or pick-ups in the event list'],
        ['After every trip', 'Download event and fault records, identify the function and fault value, inspect the breaker before re-closing'],
        ['Periodically (per planned maintenance)', 'Trip-circuit supervision check; functional test of preferential trip and generator protection with the PMS / test facilities'],
        ['At class survey intervals / as required', 'Secondary injection of generator protection (32, 51, 50, 27, 81 etc.) and ACB trip units, with results recorded against the settings sheet'],
        ['After a setting change or relay replacement', 'Secondary injection of the changed functions, trip test of the breaker, update and sign the settings sheet'],
        ['After CT / wiring work or new installation', 'CT ratio and polarity checks, primary injection where required, insulation tests of secondary wiring']]) +
      H('Test methods') + L([
        '<b>Secondary injection</b>: a test set injects current / voltage into the relay inputs (CT / VT disconnected and CTs shorted via the test block) to verify pick-up and timing against the settings sheet and curve.',
        '<b>Primary injection</b>: high current is passed through the primary conductor to prove the whole chain – CT ratio, polarity, wiring, relay and trip. Used at commissioning or after CT / wiring changes.',
        '<b>Trip-circuit check</b>: prove that the relay output actually opens the breaker – trip coil / undervoltage release, wiring, DC supply. Many relays provide continuous trip-circuit supervision.',
        'Use the maker’s procedure and test set; record as-found and as-left values; restore all links and test blocks and confirm the relay is back in service before finishing.']) + NOTE
    ],
    ['trouble', '🧰', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely causes', 'Checks / actions'], [
        ['Nuisance trip of a feeder or generator', 'Setting too low for actual load or inrush, wrong curve, wrong CT ratio in relay, harmonic or transient currents', 'Read event record; compare measured values with settings sheet; check CT ratio and relay configuration; review with coordination study'],
        ['Upstream breaker trips instead of downstream (loss of selectivity)', 'Settings changed, grading margin too small, downstream device slow or failed, ZSI wiring fault', 'Compare both settings with the study; test downstream device; check ZSI signals'],
        ['Failure to trip on a fault', 'Relay auxiliary supply lost, trip circuit open, trip coil failed, CT saturated, function disabled', 'Check watchdog, DC supply, trip-circuit supervision, function enable status; secondary injection test'],
        ['Reverse power trip of a generator in parallel', 'Prime-mover fuel / governor problem, load-sharing fault, setting or delay too sensitive', 'Check engine and governor, load sharing; review event record; confirm setting with class / maker values'],
        ['Directional or differential relay mal-operation', 'CT polarity reversed (S1 / S2), wrong CT ratio or class, mixed CT wiring', 'Check polarity and ratio; primary injection or on-load phasor check with the relay measurement page'],
        ['Under-voltage or loss-of-field trip with healthy bus', 'VT fuse blown, VT wiring loose, VT supervision disabled', 'Check VT fuses / MCBs and wiring; relay VT-supervision alarms'],
        ['Lockout (86) will not reset', 'Initiating trip still present, reset done before trip signal cleared, lockout relay coil / mechanism fault, DC supply', 'Identify and clear the initiating function first; check DC supply and lockout relay; follow the reset authority'],
        ['Earth-fault relay trips repeatedly', 'Real insulation fault, residual CT polarity / wiring error, capacitive currents in long cables', 'Insulation tests; check residual connection and polarity; review setting with study'],
        ['Preferential trip does not shed load', 'Settings above generator protection, output wiring fault, shunt-trip coil fault, PMS function disabled', 'Function test; check each shed breaker trips; compare settings with study'],
        ['Relay shows “relay fail” / watchdog alarm', 'Internal hardware fault, firmware fault, auxiliary supply problem', 'Treat the protected item as unprotected; check supply; replace or repair per maker and reload settings from the approved file']]) +
      H('Common mal-operations – root causes') + L([
        'Wrong settings (typing error, wrong CT ratio, settings group active by mistake).',
        'CT problems: polarity, saturation, open or loose secondary links.',
        'Trip-circuit and DC supply faults.',
        'Test links / blocks left in the wrong position after testing.',
        'Modifications to the system without updating the coordination study.']) + NOTE
    ],
    ['refs', '📚', 'References', () =>
      TB(['Document', 'What this guide uses it for'], [
        ['IEEE C37.2 – Standard for Electrical Power System Device Function Numbers', 'Device function numbers (25, 27, 32, 40, 46, 49, 50, 51, 52, 59, 67, 81, 86, 87)'],
        ['IEC 60255-151 – Measuring relays and protection equipment: functional requirements for over/under current protection', 'IDMT equation and SI / VI / EI curve constants'],
        ['IEC 61869-2 – Instrument transformers: current transformers', 'CT rated secondary currents, measuring and protective classes (5P, 10P, PX), ALF, terminal markings'],
        ['IEC 61869-3 – Instrument transformers: inductive voltage transformers', 'VT principles and use with relays'],
        ['IEC 60947-2 – Low-voltage switchgear and controlgear: circuit-breakers', 'Electronic trip units, utilisation categories A and B, short-time withstand Icw'],
        ['IEC 60092-202 – Electrical installations in ships: system design – protection', 'Shipboard protection and discrimination requirements, generator protection functions']]) +
      `<p>Class rules (of the vessel’s classification society) and the maker’s relay manuals give the actual setting values and test requirements for each vessel.</p>` + NOTE
    ]
  ];
  ETO.page({
    title: 'Protection Relays & Coordination (Guide)', icon: '🛡️', accent: '#dc2626',
    subtitle: 'What the ETO should know about protection relays – principles, relay types, ANSI device numbers, CTs and VTs, IDMT curves, discrimination and coordination studies, generator protection, ACB trip units, preferential trip, testing and troubleshooting.',
    refs: ['IEEE C37.2', 'IEC 60255-151', 'IEC 61869-2', 'IEC 61869-3', 'IEC 60947-2', 'IEC 60092-202'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
