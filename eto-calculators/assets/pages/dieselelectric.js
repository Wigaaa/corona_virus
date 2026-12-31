(function () {
  const { heading: H, stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const NOTE = '<p>General guidance for the ETO. Figures marked “MAN” come from MAN’s diesel-electric chapter and are typical design values, not limits for your ship. Points marked “common practice” or “typical” are general practice; numbers marked “example” are made up to show the idea. The maker’s manuals, class rules and your vessel’s FMEA always govern.</p>';
  const SRC = [
    ['MAN Energy Solutions (now Everllence) – L21/31 GenSet project guide, chapter B 52 00 0 “Diesel-electric propulsion plants” (components, losses, voltage choice, motors, converters, drive control, power management, example ship types) and B 17 00 0 “Load curves for diesel electric propulsion”', 'https://man-es.com/applications/projectguides/4stroke/Genset/PG_G-III_L2131.pdf'],
    ['Everllence – L32/40CD GenSet project guide, 2.11.3 “Generator operation/electric propulsion – Power management” (what to do when one engine fails)', 'https://www.everllence.com/applications/projectguides/4stroke/Genset/PG_G-II_L3240CD%20NR.pdf'],
    ['DNV – Rules for Ships / High Speed, Light Craft and Naval Surface Craft, Pt.4 Ch.8 Sec.12 “Electric Propulsion” (January 2011, amended July 2011). An older edition, read for this page – check the current DNV-RU-SHIP Pt.4 Ch.8 for your ship', 'https://rules.dnv.com/docs/pdf/DNVPM/rulesship/2011-07/ts408.pdf'],
    ['IMO – Resolution MSC.57(67), 5 December 1996: SOLAS II-1/41.5, II-1/42.3.4 and II-1/43.3.4 for ships constructed on or after 1 July 1998. Later SOLAS amendments may apply – check the consolidated edition', 'https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/MSCResolutions/MSC.57(67).pdf'],
    ['MDPI, Journal of Marine Science and Engineering 7(6):168 (2019) – Large-Scale Electric Propulsion Systems in Ships Using an Active Front-End Rectifier (12-pulse, 24-pulse and AFE compared by simulation)', 'https://www.mdpi.com/2077-1312/7/6/168'],
    ['Wärtsilä Encyclopedia of Marine and Energy Technology – Diesel-electric propulsion', 'https://www.wartsila.com/encyclopedia/term/diesel-electric-propulsion']];

  // ---------- single-line diagram (tap) ----------
  const F1 = () => { const D = ETO.D; let s = '';
    s += D.bush(40, 400, 112, 'bs') + D.bush(460, 820, 112, 'bs') + D.hbrk(400, 460, 112, 'bt');
    s += D.t(330, 100, 'Main bus A', 'lb') + D.t(530, 100, 'Main bus B', 'lb');
    [[110, 'G1'], [230, 'G2'], [630, 'G3'], [750, 'G4']].forEach(([x, n]) => { s += D.gen(x, 34, n, 'g') + D.brk(x, 53, 112, 'gb') + D.dot(x, 112); });
    [[110, 'Port'], [750, 'Stbd']].forEach(([x, n]) => {
      s += D.dot(x, 112) + D.brk(x, 112, 176, 'pf') + D.box(x - 68, 176, 136, 44, 'Transformer', 'phase-shifting', 'tr') + D.w(`${x},220 ${x},244`) +
        D.box(x - 68, 244, 136, 44, 'Propulsion drive', 'rectifier · DC · inverter', 'dr') + D.w(`${x},288 ${x},318`) + D.mot(x, 334, '', 'pm') +
        `<line x1="${x}" y1="350" x2="${x}" y2="380" stroke="var(--ink-2)" stroke-width="6"/>` +
        D.hs('pr', `<rect class="hit" x="${x - 44}" y="366" width="88" height="30"/><ellipse cx="${x - 20}" cy="384" rx="20" ry="7" fill="var(--ink-2)"/><ellipse cx="${x + 20}" cy="384" rx="20" ry="7" fill="var(--ink-2)"/>`) + D.t(x, 412, n + ' propeller', 'bs'); });
    [[300, 250, 400], [560, 460, 610]].forEach(([x, a, b], i) => {
      s += D.dot(x, 112) + D.brk(x, 112, 176, 'sf') + D.box(x - 60, 176, 120, 44, 'Ship transformer', 'HV / LV', 'st') + D.w(`${x},220 ${x},262`) + D.dot(x, 262) + D.bush(a, b, 262, 'lv');
      const l = i ? 545 : 315; s += D.dot(l, 262) + D.brk(l, 262, 316, 'lf') + D.box(l - 52, 316, 104, 34, 'Ship loads', '', 'ld'); });
    s += D.hbrk(400, 460, 262, 'lt') + D.t(430, 292, 'LV bus-tie', 'bs') + D.t(430, 142, 'bus-tie', 'bs');
    s += D.box(330, 382, 200, 46, 'PMS + drive control', 'power available → limit', 'pc', '', 'alt') +
      '<polyline class="ar dash" points="330,405 212,405 212,266 181,266" marker-end="url(#ah)"/><polyline class="ar dash" points="530,405 648,405 648,266 679,266" marker-end="url(#ah)"/>' + D.t(430, 446, 'dashed = power-limit signal to the drives', 'bs');
    return ETO.fig({ id: 'dep', title: 'Diesel-electric plant with two propulsion lines (tap any part)', w: 860, h: 456, minw: 700, svg: s, keys: {
      g: ['Generator sets', 'All sets feed one power station for propulsion and ship service. MAN advises an even number of sets, so both bus sections carry equal load.'],
      gb: ['Generator breaker', 'Connects the set to the bus after synchronising; opens on a protection trip.'],
      bs: ['Main bus sections A and B', 'SOLAS II-1/41.5 requires the main busbar to be split into at least two parts where the main source of power is needed for propulsion.'],
      bt: ['Bus-tie breaker', 'Joins or splits the two sections. Open: a fault stays on one side. Closed: fewer engines can run, but both sides share a fault until the protection clears it.'],
      pf: ['Propulsion feeder', 'Feeds one propulsion line. Typical protection: short circuit, over-current, earth fault, thermal overload, under-voltage (MAN).'],
      tr: ['Supply transformer', 'Two secondary windings 30° apart cancel the 5th and 7th harmonic currents (MAN). Not needed with an Active Front End drive.'],
      dr: ['Propulsion drive (frequency converter)', 'Changes fixed bus frequency into variable frequency, so motor speed can be controlled. Usually water-cooled at high power (typical).'],
      pm: ['Propulsion motor', 'Induction or synchronous. Drives the propeller directly or through a gearbox.'],
      pr: ['Propeller', 'Often fixed pitch, because the drive controls speed. Can also be an azimuth thruster or a pod.'],
      sf: ['Ship service feeder', 'Feeds the ship service transformer.'], st: ['Ship service transformer', 'Steps the main voltage down for normal ship loads.'],
      lv: ['Low-voltage bus', 'Hotel, engine room and deck loads, and the pumps and fans that serve the propulsion line.'], lt: ['LV bus-tie', 'Lets one transformer feed both LV sections. Follow the maker’s and FMEA rules for its normal position.'],
      lf: ['LV feeder breaker', 'Can be opened by the load-shedding system if the load is not essential.'], ld: ['Ship loads', 'Includes propulsion auxiliaries: cooling pumps, fans, lubricating oil pumps. Lose these and you can lose the propulsion line.'],
      pc: ['PMS and drive control', 'The PMS knows how much power is free. The drive control keeps propulsion within that limit.'] } }); };

  // ---------- loss chain (tap) ----------
  const F2 = () => { const D = ETO.D; const B = [['Generator', '3 %', 'gn'], ['Switchboard', '0.2 %', 'sb'], ['Transformer', '1 %', 'tf'], ['Converter', '1.5 %', 'cv'], ['Motor', '3–4 %', 'mo']];
    let s = D.t(44, 44, 'Engine', 'lb') + D.t(44, 60, '100 %', 'lb') + D.pa('14,82 86,82');
    B.forEach(([n, l, k], i) => { const x = 86 + 140 * i; s += D.box(x, 54, 112, 56, n, 'loss ' + l, k) + D.pa(i < 4 ? `${x + 112},82 ${x + 140},82` : `${x + 112},82 ${x + 180},82`) +
      `<polyline class="ar" style="color:#dc2626;stroke:#dc2626" points="${x + 56},110 ${x + 56},158" marker-end="url(#ah)"/>`; });
    s += D.t(802, 44, 'Shaft', 'lb') + D.t(802, 60, '90.3–92.3 %', 'lb') + D.box(86, 158, 672, 40, 'Losses leave as heat – in cooling water and room air', '', 'ht', '', 'red');
    return ETO.fig({ id: 'del', title: 'Where the power goes – typical losses from engine to propeller shaft (MAN)', w: 860, h: 214, minw: 680, svg: s, keys: {
      gn: ['Generator – 3 %', 'About 2.9 % goes to cooling water and 0.1 % to air on a water-cooled machine (MAN).'], sb: ['Main switchboard – 0.2 %', 'All of it to room air (MAN).'],
      tf: ['Supply transformer – 1 %', 'To air in MAN’s example. Zero when an Active Front End drive needs no transformer.'], cv: ['Frequency converter – 1.5 %', 'To cooling water in MAN’s example. This is why loss of drive cooling stops propulsion so fast.'],
      mo: ['Propulsion motor – 3 to 4 %', 'Synchronous about 3 %, induction about 4 % (MAN).'], ht: ['Heat', 'The cooling water and ventilation must carry this away all the time. Example: 10 MW of engine power with 8 % loss is 800 kW of heat (derived).'] } }); };

  // ---------- generator trip (stepper) ----------
  const F3 = () => { const D = ETO.D; const X = [90, 220, 350, 480];
    let s = D.bush(40, 560, 126, 'bus', 'bus');
    X.forEach((x, i) => { s += D.gen(x, 44, 'G' + (i + 1), 'g', 'g' + (i + 1)) + D.brk(x, 63, 126, 'gb', 'b' + (i + 1), 'g' + (i + 1)) + D.dot(x, 126); });
    s += D.t(285, 16, 'Example: each set 4 MW', 'bs');
    s += D.dot(170, 126) + D.brk(170, 126, 196, 'pf', '', 'bus') + D.box(95, 196, 150, 46, 'Propulsion drives', '', 'dr', 'bus') + D.dot(430, 126) + D.brk(430, 126, 196, 'sf', '', 'bus') + D.box(360, 196, 140, 46, 'Ship loads', '', 'sl', 'bus');
    s += D.t(430, 262, '2 MW', 'lb') + `<g data-v="a b d">${D.t(170, 262, '8 MW', 'lb')}</g><g data-v="c">${D.t(170, 262, 'limited to 5.6 MW', 'lb')}</g>`;
    s += D.box(210, 296, 150, 42, 'PMS / drive control', '', 'pc', '', 'alt') + `<polyline class="ar dash" points="210,317 62,317 62,219 92,219" marker-end="url(#ah)"/>` + D.t(136, 336, 'power-limit signal', 'bs');
    // meter: 18 px per MW, base y 310
    const y = m => 310 - 18 * m, bar = (x, m0, m1, f) => `<rect x="${x}" y="${y(m1)}" width="64" height="${18 * (m1 - m0)}" fill="${f}" stroke="var(--ink-2)" stroke-width="1.5"/>`;
    s += `<line x1="620" y1="310" x2="836" y2="310" stroke="var(--ink-2)" stroke-width="2"/>` + D.t(676, 328, 'Available', 'lb') + D.t(776, 328, 'Demand', 'lb');
    const G = 'color-mix(in srgb,#16a34a 32%,var(--card))', P = 'color-mix(in srgb,#0284c7 34%,var(--card))', Q = 'color-mix(in srgb,#94a3b8 45%,var(--card))';
    [['a d', 12, 8, '83 % loaded', 'lb'], ['b', 8, 8, '125 % – overload', 'lb'], ['c', 8, 5.6, '95 % loaded', 'lb']].forEach(([v, a, p, t]) => {
      s += `<g data-v="${v}">` + bar(644, 0, a, G) + D.t(676, y(a) - 7, a + ' MW', 'lb') + bar(744, 0, 2, Q) + bar(744, 2, 2 + p, P) + D.t(776, y(2 + p) - 7, (2 + p) + ' MW', 'lb') + D.t(776, y(1) + 5, 'ship', 'bs') + D.t(776, y(2 + p / 2) + 5, 'propulsion', 'bs') + D.t(726, 350, t, 'bl') +
        (v === 'b' ? `<line x1="636" y1="${y(8)}" x2="820" y2="${y(8)}" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="6 4"/>` : '') + '</g>'; });
    return ETO.fig({ id: 'det', title: 'One generator trips – how fast load reduction stops a blackout (example numbers)', w: 860, h: 364, minw: 700, svg: s, steps: [
      { t: 'Normal – three sets on line', d: 'Three 4 MW sets give 12 MW. Propulsion takes 8 MW and the ship 2 MW: 10 of 12 MW, 83 % loaded. G4 is on standby.', show: ['a'], live: ['g1', 'g2', 'g3', 'bus'], open: ['b4'] },
      { t: 'G2 trips', d: 'Only 8 MW is left for a demand of 10 MW. The two remaining sets are at 125 %. If nothing happens, speed and frequency fall and they trip as well: blackout.', show: ['b'], live: ['g1', 'g3', 'bus'], open: ['b2', 'b4'] },
      { t: 'Drives cut propulsion power', d: 'The drives receive a power limit and reduce to 5.6 MW at once. Total 7.6 of 8 MW: 95 % loaded. The ship slows a little but keeps power and steering.', show: ['c'], live: ['g1', 'g3', 'bus'], open: ['b2', 'b4'] },
      { t: 'Standby set on line', d: 'The PMS starts G4, synchronises it and loads it. 12 MW is available again, the limit is lifted and propulsion ramps back to 8 MW. Now find out why G2 tripped.', show: ['d'], live: ['g1', 'g3', 'g4', 'bus'], open: ['b2'] }],
      keys: { bus: ['Main bus', 'Drawn as one bus to keep it simple. With an open bus-tie, each side needs its own reserve.'], g: ['Generator sets', 'Example rating 4 MW each.'], gb: ['Generator breaker', 'Opens on a trip. The breaker signal can also be the fast trigger for the power limit (typical).'],
        pf: ['Propulsion feeder', 'Stays closed. The load is reduced by the drive, not by tripping it.'], sf: ['Ship service feeder', 'Non-essential loads on this side can be shed if the drives cannot cut enough.'], dr: ['Propulsion drives', 'The largest load and the fastest one to reduce.'],
        sl: ['Ship loads', 'Includes essential loads that must stay on.'], pc: ['PMS / drive control', 'Compares available power with demand and sends the limit. Some drives also react on their own to falling frequency (typical).'] } }); };

  const S = [
    ['overview', '⚡', 'What diesel-electric propulsion is', () =>
      `<p>In a diesel-electric ship the engines do not turn the propeller. They drive <b>generators</b>, the generators feed a common switchboard, and <b>electric motors</b> turn the propellers. One power station supplies both propulsion and the ship.</p>` + F1() +
      H('Why ships use it (MAN)') + L([
        '<b>Engines run at a good load.</b> Sets are started and stopped to suit the demand. This helps most where demand changes a lot, such as an offshore vessel between transit and DP.',
        '<b>Redundancy.</b> One engine can fail and the ship still has power.',
        '<b>Free layout.</b> Power goes through cables, so engines need not be beside the propellers.',
        '<b>Full torque at low speed,</b> which helps in ice.',
        '<b>Low noise and vibration,</b> important on cruise ships.']) +
      H('The price') + `<p>There are more steps between engine and propeller, so more is lost on the way: about 8 to 10 % (MAN). A ship that sails at one steady speed gains little. Wärtsilä gives the opposite case: an FPSO spends about 80 % of its time on production at low power, so diesel-electric is almost an automatic choice.</p>` +
      TB(['Ship type', 'Typical arrangement (MAN examples)'], [
        ['Offshore support vessel', 'Active Front End drives, induction motors, no supply transformers'],
        ['LNG carrier', 'Two high-speed synchronous motors on one gearbox, 24-pulse drives, about 40 MW of generators'],
        ['Cruise ship', 'Slow-speed synchronous motors (about 150 rpm) without gearbox, 24-pulse; pods are also used'],
        ['RoPax ferry', 'Induction motors at 900 or 1,200 rpm with gearbox, 12-pulse drives']]) +
      `<p>Related pages: ${A('pmsguide.html', 'Power Management System')}, ${A('hvsystems.html', 'High-Voltage Systems')}, ${A('thrusterpod.html', 'Pods &amp; Rim-Driven Thrusters')}, ${A('hybrid.html', 'Hybrid Power, Batteries &amp; Shore Power')} (DC-grid and battery plants), ${A('shaftgen.html', 'Shaft Generators')}.</p>` + NOTE
    ],
    ['chain', '🔥', 'Power chain, losses & cooling', () =>
      F2() + `<p>For a first estimate MAN uses 91 % for the whole electrical chain.</p>` +
      H('What this means for the ETO') + L([
        'All the lost power becomes heat. On a large plant this is hundreds of kilowatts, every hour.',
        'Treat drive cooling pumps, fans and heat exchangers as propulsion equipment. If they stop, propulsion is reduced or stops.',
        'Watch deionised water conductivity on water-cooled drives (typical). High conductivity is an insulation risk, not only a cooling matter.',
        'Watch for leaks. A water-to-air cooler sits right beside live windings, so leak detectors must work.',
        'Keep transformer and drive rooms cool and clean. Check room fans and filters on rounds.']) + NOTE
    ],
    ['drives', '🎚️', 'Drives, transformers & harmonics', () =>
      `<p>A propulsion drive takes power in pulses, which puts harmonics on the bus. The rectifier type decides how much.</p>` +
      TB(['Drive input', 'Transformer', 'Main harmonics (derived: k × pulses ± 1)', 'Notes'], [
        ['6-pulse diode', 'Not for harmonics', '5, 7, 11, 13 …', 'High distortion; filters are usually needed (MAN)'],
        ['12-pulse diode', 'Two secondaries, 30° apart', '11, 13, 23, 25 …', 'With a PWM drive normally within class limits (MAN). Robust, but heavy'],
        ['24-pulse diode', 'Phase-shifted in 15° steps', '23, 25, 47, 49 …', 'Lowest harmonics of the diode types; complex and heavy transformer set'],
        ['Active Front End (AFE)', 'Can be left out', 'Low orders controlled; switching frequency remains', 'Saves space and weight; a harmonic filter is usually needed (MAN). Can also send power back to the bus (typical)']]) +
      L([
        '<b>If one winding or rectifier bridge of a 12- or 24-pulse set is lost,</b> the harmonics no longer cancel. Distortion rises even if the ship still moves. Check the maker’s limit for this mode.',
        '<b>If a harmonic filter trips,</b> check whether the drive may continue at full power. Often it may not (typical).',
        '<b>Fewer generators on line means more distortion</b> for the same drive load, because the supply is weaker.',
        '<b>LCI drives</b> (thyristor type with a synchronous motor) are found on some large ships; they need reactive power from the generators (typical).']) +
      `<p>More: ${A('harmguide.html', 'Harmonics &amp; Power Quality')}, ${A('vfd.html', 'VFDs &amp; Drives')}, ${A('trafoguide.html', 'Transformers')}.</p>` + NOTE
    ],
    ['motors', '🌀', 'Propulsion motors & propellers', () =>
      TB(['Motor', 'Where used (MAN)', 'ETO points (typical)'], [
        ['Induction', 'Usually up to about 7 MW per motor; efficiency about 96 %', 'Simple rotor. Watch bearings, winding temperature, cooling and insulation'],
        ['Synchronous', 'Usually above 7 MW, and slow-speed, ice and pod drives; efficiency about 97 %', 'Needs excitation. Exciter, rotating diodes or slip rings add work'],
        ['Permanent magnet', 'Not in the MAN table; found in some pods, rim-driven thrusters and slow-speed motors', 'Makes voltage whenever the shaft turns, even with the drive off. Lock the shaft before touching the terminals']]) +
      H('Safety: a turning propeller can drive the motor') + L([
        'Water flow can turn a stopped propeller (windmilling). A permanent-magnet motor, or a motor that is still excited, then makes a dangerous voltage.',
        'Isolate, prove dead, earth and <b>stop the shaft turning</b> with the turning gear or brake before work. Follow the permit and the maker’s procedure.',
        'DC-link capacitors stay charged after the drive is switched off. Wait the maker’s discharge time and prove dead.']) +
      H('Braking power') + `<p>In a crash stop the propeller drives the motor and power flows back. A diode drive cannot return it to the bus, so a <b>braking resistor</b> absorbs it. An AFE drive can return it, but then the ship loads must be large enough to use it, or a generator sees reverse power. The DNV text read for this page says returned power shall not cause alarms in the propulsion system, and asks for braking resistors where necessary.</p>` +
      `<p>Two independent stator windings, each with its own drive, let one motor keep running at reduced power when one half fails.</p>` +
      `<p>More: ${A('motorguide.html', 'Electric Motors')}, ${A('safety.html', 'Electrical Safety &amp; Isolation')}.</p>` + NOTE
    ],
    ['limits', '🛑', 'Power limits & blackout prevention', () =>
      `<p>Propulsion is the largest load on the ship, so it is also the best tool to save the plant. The drives must cut power <b>before</b> the remaining generators are pulled down.</p>` + F3() +
      H('Layers that protect the plant') + TB(['Layer', 'What it does'], [
        ['Power reserve', 'The PMS starts the next set when free power stays below a limit for a set time (MAN)'],
        ['Power available limit', 'The drive control never lets propulsion ask for more than the sets on line can give'],
        ['Load ramp', 'Limits how fast propulsion load rises, to suit the engine’s load curve'],
        ['Fast load reduction', 'A generator trip, or falling frequency, cuts drive power at once'],
        ['Load shedding', 'Non-essential consumers are tripped if the drives cannot cut enough'],
        ['Split bus', 'An open bus-tie keeps one half alive when the other is lost']]) +
      L([
        'MAN: class rules require 45 seconds for starting, synchronising and beginning to share load. An overloaded engine cannot wait that long, so the drives must act first.',
        'MAN: engines in diesel-electric service normally run in <b>isochronous load sharing</b>, with a proper load curve set in the propulsion system.',
        'Do not raise a power limit or bypass a ramp to “get more speed”. Ask why the limit is active.']) +
      `<p>More: ${A('pmsguide.html', 'Power Management System')}, ${A('dpsystem.html', 'Dynamic Positioning – DP')}; practise on the ${A('pmssim.html', 'PMS / DP / Blackout Simulator')}.</p>` + NOTE
    ],
    ['design', '📐', 'Voltage, sizing & a worked example', () =>
      H('Voltage – MAN’s rule of thumb') + TB(['Total generator power', 'Bus voltage', 'Breaker breaking capacity'], [
        ['Below 10–12 MW (single motor below 3.5 MW)', '440 V', '100 kA'], ['Below 13–15 MW (single motor below 4.5 MW)', '690 V', '100 kA'], ['Below 48 MW', '6,600 V', '30 kA'], ['Below 130 MW', '11,000 V', '50 kA']]) +
      `<p>The reason is short-circuit current. More generators on a low-voltage bus give more fault current than the breakers can clear. Frequency converters add nothing to it (MAN).</p>` +
      H('MAN’s example – offshore construction vessel') + TB(['Step', 'Working', 'Result'], [
        ['Propulsion', '7,200 kW at the shaft ÷ 0.91', '7,912 kW'], ['Ship loads', '1,800 kW ÷ 0.96', '1,875 kW'], ['Total engine power', '7,912 + 1,875', '9,787 kW'],
        ['Installed', '4 engines × 2,970 kW', '11,880 kW'], ['Loading', '9,787 ÷ 11,880', '82.4 % (MAN’s limit in the example: 90 %)']]) +
      `<p><b>With one engine out (derived):</b> three engines give 8,910 kW. The 9,787 kW demand is 110 % of that, so propulsion must be reduced. That is what the power limit does.</p>` +
      `<p>Calculators: ${A('plant.html', 'Power Plant &amp; Load Balance')}, ${A('protection.html', 'Short-circuit &amp; Protection')}.</p>` + NOTE
    ],
    ['rules', '📜', 'What the rules ask for', () =>
      H('SOLAS (MSC.57(67), ships constructed on or after 1 July 1998)') + L([
        '<b>II-1/41.5.1.1:</b> supply to the equipment needed for propulsion, steering and safety is maintained or immediately restored if any one generator in service is lost.',
        '<b>II-1/41.5.1.2:</b> load shedding or an equivalent protects the generators against sustained overload.',
        '<b>II-1/41.5.1.3:</b> where the main source of power is needed for propulsion, the main busbar is split into at least two parts, normally connected by circuit breakers or other approved means, with generators and duplicated equipment divided equally as far as practicable.',
        '<b>II-1/42.3.4 and 43.3.4:</b> where electrical power is needed to restore propulsion, it must be possible to do so from dead ship within 30 minutes after blackout.']) +
      H('Class – example from DNV (2011 edition, read for this page)') + TB(['Subject', 'Requirement in short'], [
        ['One unit out', 'With two or more motors and converters, any one can be taken out and disconnected without affecting the others'],
        ['Emergency control', 'A way to control propulsion that is independent of the normal remote control'],
        ['Control failure', 'Loss of remote control must not change thrust much, and must not stop local control'],
        ['Power limit', 'Remote control includes a way to limit thrust when there is not enough power'],
        ['Emergency stop', 'At every control location, independent of the normal stop and separate for each propulsion line'],
        ['PMS failure', 'If the automatic control fails, no generator starts or stops because of it'],
        ['Safety shutdowns', 'Avoid automatic shutdown if the equipment can still run for a time; automatic power reduction is accepted; pre-warning alarm where possible'],
        ['Bridge and control room', 'Show power used and power available for propulsion'],
        ['Sea trial', 'Test normal and abnormal conditions, crash stop, safety functions, all control modes from all positions, and the required redundancy']]) +
      `<p><b>This DNV edition is old.</b> Use the current rules of your ship’s class for real decisions.</p><p>More: ${A('solasel.html', 'SOLAS Electrical Rules')}.</p>` + NOTE
    ],
    ['alarms', '🚨', 'Protection & alarms', () =>
      TB(['Part', 'Typical protection (MAN example)'], [
        ['Generator', 'Short circuit, over-current, earth fault, reverse power, phase unbalance, differential, frequency, voltage, winding and bearing temperature, cooling temperature, synchronising check, over- and under-excitation'],
        ['Bus-tie', 'Short circuit, earth fault, synchronising check; differential in ring networks'],
        ['Transformer feeder', 'Short circuit, over-current, earth fault, thermal overload, under-voltage; differential on large units'],
        ['Motor feeder', 'Short circuit, over-current, earth fault, under-voltage, thermal overload, winding, bearing and cooling temperature']]) +
      H('Alarms the DNV text asks for') + L([
        'High winding temperature on every propulsion generator and motor.',
        'High temperature of the cooling medium, and loss of coolant flow, for machines and converters.',
        'Leakage in water-to-air heat exchangers.',
        'Low lubricating oil pressure where oil is forced.',
        'Earth fault on main propulsion and excitation circuits.',
        'Blown fuses in filter units.']) +
      `<p>Low oil pressure, high winding temperature or lost cooling must give either an <b>automatic load reduction</b> or a clear request on the bridge to reduce load by hand.</p>` +
      `<p>More: ${A('protrelays.html', 'Protection Relays &amp; Coordination')}, ${A('earthfault.html', 'Earth Fault Hunting')}.</p>` + NOTE
    ],
    ['eto', '🛠️', 'Daily checks & maintenance', () =>
      `<p>Common practice – your maker’s schedule and planned maintenance system decide the intervals.</p>` + TB(['When', 'What to check'], [
        ['Every watch or day', 'Power used against power available, load sharing, active limits, winding and bearing temperatures, drive cooling temperature, pressure and conductivity, earth-fault readings'],
        ['Weekly', 'Drive event log – read the warnings too, not only the trips. Room fans, filters, leaks'],
        ['Monthly', 'Change over cooling pumps and fans; standby start of each generator; bus-tie position against the FMEA'],
        ['Planned stop', 'Tighten to the maker’s torque, clean, check capacitors and fans by age, insulation resistance with the drive disconnected, back up drive parameters'],
        ['Trials (approved plan only)', 'Generator trip with propulsion on load, loss of one propulsion line, emergency propulsion control, blackout recovery']]) +
      L([
        '<b>Never megger a motor cable with the drive connected.</b> The test voltage can destroy the power semiconductors.',
        '<b>Save the drive parameters</b> before and after any change, and record who changed what.',
        '<b>Know emergency propulsion control.</b> Practise local control with the bridge.',
        '<b>Tell the bridge and engine room</b> before any test that can reduce thrust.']) + `<p>More: ${A('instruments.html', 'Test Instruments &amp; How to Use Them')}.</p>` + NOTE
    ],
    ['trouble', '🧰', 'Troubleshooting', () =>
      `<p>Common causes from general practice. The drive’s own fault code comes first.</p>` + TB(['Symptom', 'Likely causes', 'Check first'], [
        ['Ship will not reach full speed, no trip', 'Power limit active, too few sets on line, one drive half or motor winding out, temperature derating', 'Which limit is active; available power; drive warnings'],
        ['Drive trips on DC over-voltage', 'Braking power with nowhere to go, braking resistor or chopper fault, fast speed reduction', 'Resistor circuit, ramp time, bus voltage at the trip'],
        ['Drive trips on DC under-voltage', 'Voltage dip on the bus, another large load starting, pre-charge or rectifier fault', 'Trend of bus voltage; what else happened at the same time'],
        ['Drive over-temperature', 'Cooling pump, blocked strainer or filter, high sea or room temperature, failed fan', 'Flow and temperature in and out; standby pump'],
        ['Generators hunt when propulsion load changes', 'Load ramp too fast, governor or load sharing fault, rough sea', 'Load curve setting, load sharing, power control mode'],
        ['Second generator trips after the first', 'Fast load reduction too slow, or its signal failed', 'Event times in the PMS and the drive log; test the signal path'],
        ['Rising harmonics, hot transformers or motors', 'One rectifier bridge or filter out, fewer sets on line', 'Drive input currents per bridge, filter fuses, THD reading'],
        ['Earth-fault alarm on the propulsion circuit', 'Damp motor or cable, water leak, drive filter fault', 'Which section; leak detector; maker’s limit for continued running']]) +
      `<p>After any loss of propulsion, keep the logs before they are overwritten: ${A('faultrca.html', 'Fault Investigation & Root Cause')}.</p>` + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () => '<p>All of these were opened and read for this page. Links open in a new tab; pages can move or change.</p>' + sourceList(SRC)]
  ];
  ETO.page({
    title: 'Diesel-Electric Propulsion (Guide)', icon: '⚡', accent: '#be123c',
    subtitle: 'Diesel-electric ships for the ETO: single-line diagram, losses and cooling, propulsion drives and harmonics, motors, power limits and blackout prevention, voltage choice, SOLAS and class rules, alarms, checks and troubleshooting.',
    refs: ['SOLAS II-1/41.5', 'SOLAS II-1/42–43', 'MAN project guide', 'DNV Pt.4 Ch.8 Sec.12'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
