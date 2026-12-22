(function () {
  const { heading: H, stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const NOTE = '<p>General guidance for the ETO. Points marked <b>MTS</b> come from the MTS DP Committee’s guidance or conference papers, <b>IMCA</b> from its bulletins and <b>KM</b> from a Kongsberg Maritime training manual. Points marked <b>search only</b> were read in search results, not in the document. Everything else is common practice. The maker’s manual for your exact model, the DP FMEA and class rules always govern.</p>';
  const MT = '<b>MTS</b>', KM = '<b>KM</b>', IM = '<b>IMCA</b>', SO = '<b>search only</b>';
  const P = 'https://dynamic-positioning.com/', I = 'https://www.imca-int.com/resources/', K = 'https://www.kongsberg.com/';
  const SRC = [
    ['MTS DP Committee – TECHOP D-09, PRS and DPCS handling of PRS (Rev 1, 2021): weak points, minimum targets and transponders, water depth limits', P + 'files_mailing/TECHOP%20(D-09%20-%20Rev1%20-%20Jan21)%20PRS%20AND%20DPCS%20HANDLING%20OF%20PRS.pdf'],
    ['MTS DP Committee – DP Operations Guidance, Part 2 Appendix 2 (Rev 3, 2021): prisms, taut wire angle, “perfect” reference, wire care', P + 'wp-content/uploads/2025/05/DP-OPERATIONS-GUIDANCE-PART-2-APP-2-Rev3-Apr21-VESSELS.pdf'],
    ['Phillips & Haycock – Taut Wire (MTS DP Conference 2014): principle, accuracy table, tensioning, failure modes', P + 'proceedings/dp2014/backup_sensors_phillips.pdf'],
    ['Kongsberg Maritime Training – DP Operator Course, Taut Wire (January 2010): types, limits, operation, power supply', 'https://mcorner.s3.eu-north-1.amazonaws.com/media/shuttle/5_TautWire_jan_2010.pdf'],
    ['Vickery (Sonardyne) – Acoustic Positioning Systems, a practical overview (MTS DP Conference 1998): USBL, SBL, LBL, frequency bands, noise', P + 'wp-content/uploads/2025/12/SVickerT.pdf'],
    ['Davis – acoustics paper (MTS DP Conference 2002): noise, transponder battery life', P + 'proceedings/dp2002/acoustics_flexible_davis.pdf'],
    ['Carter – DP-INS, a paradigm shift? (MTS DP Conference 2011): bending of the transducer pole', P + 'proceedings/dp2011/sensors2_carter.pdf'],
    ['Miles – Laser target ambiguity (MTS DP Conference 2016): staring and rotating lasers, false targets', P + 'proceedings/dp2016/Sensors_Miles_2016.pdf'],
    ['Pearce – RadaScan paper (MTS DP Conference 2010): radar principle, coded transponders, range', P + 'proceedings/dp2010/operations_pearce.pdf'],
    ['Pearce – RadaScan paper (MTS DP Conference 2005): transponder types and battery', P + 'wp-content/uploads/2025/12/sensors_pearce-1.pdf'],
    ['IMCA DPE 02/22 – Relative PRS, a reflection! (laser locked on to a crane hook)', I + 'dp/dp-incidents/relative-prs-a-reflection/'],
    ['IMCA DPE 02/21 – DP2 service operation vessel (laser target changed beside a wind turbine)', I + 'dp/dp-incidents/dp2-service-operations-vessel-sov/'],
    ['IMCA Safety Flash 03/06 – Recent DP incident onboard a DSV (five references rejected in 8 seconds)', I + 'safety/safety-flashes/0306-recent-dp-incident-onboard-a-dsv/'],
    ['IMCA DPE 01/22 – Solitons, be mindful!', I + 'dp/dp-incidents/solitons-be-mindful/'],
    ['IMCA DP Event Bulletin 04/23 – acoustic references in 25 m of water', 'https://imcaweb.blob.core.windows.net/wp-uploads/2024/01/DP-Event-Bulletin-04-23.pdf'],
    ['DNV – Rules for Ships, Pt.6 Ch.7 (July 2011, amended January 2012), Sec.3 E: UPS supply for references, hoists and heave compensation. An older edition', 'https://rules.dnv.com/docs/pdf/dnvpm/rulesship/2012-01/ts607.pdf'],
    ['Kongsberg – HiPAP hull units, instruction manual (hoist, gate valve, interlocks, greasing). Search only', K + 'contentassets/0e45972c424641b2b6deddf33624ecb5/311046ah_hipap_501_451_351_101_hlu_inm.pdf'],
    ['Kongsberg – cNODE transponder manuals (batteries, recovery, transport). Search only', K + 'globalassets/kongsberg/1.-what-we-do/2.-ocean-space/6.-navigation--positioning/cnode/documents/cnode-maxi/322217h-cnode-maxi-midi-mf-inm.pdf']];
  const RD = '#dc2626';
  const cross = (x, y) => `<path d="M${x - 9} ${y - 9}l18 18M${x + 9} ${y - 9}l-18 18" stroke="${RD}" stroke-width="3.4" stroke-linecap="round"/>`;
  const SEA = 'color-mix(in srgb,#0ea5e9 9%,transparent)', MET = 'color-mix(in srgb,var(--mut) 26%,var(--card))';

  // ---------- USBL / SBL / LBL ----------
  const F1 = () => { const D = ETO.D; const td = x => `<path d="M${x - 9} 116h18v9a9 9 0 0 1 -18 0z" fill="var(--ink-2)"/>`;
    const tp = (x, c) => `<g><path d="M${x} 292V306" stroke="var(--ink-2)" stroke-width="2"/><rect x="${x - 13}" y="306" width="26" height="10" fill="var(--ink-2)"/><circle cx="${x}" cy="284" r="9" fill="${c || '#16a34a'}"/></g>`;
    const ray = (x1, x2, c) => `<path d="M${x1} 136L${x2} 272" stroke="${c || '#16a34a'}" stroke-width="2.4" stroke-dasharray="7 5"/>`;
    const cap = (v, inner, t, c) => `<g data-v="${v}">` + inner + D.t(430, 340, t, c) + `</g>`;
    const s = `<rect x="0" y="72" width="860" height="244" fill="${SEA}"/>` + `<path d="M20 316H840" stroke="var(--mut)" stroke-width="3"/><path d="M20 72H222M640 72H840" stroke="#0ea5e9" stroke-width="2"/>` +
      D.hs('hu', `<path d="M222 40H640L606 98Q600 114 580 114H262Q240 114 234 98Z" fill="${MET}" stroke="var(--ink-2)" stroke-width="2"/>` + D.t(430, 82, 'vessel, seen from the side', 'bs')) +
      cap('u', td(430) + tp(530) + ray(430, 530) + D.t(452, 132, 'one transducer', 'bs', 'start') + D.t(552, 288, 'one transponder', 'bs', 'start'), 'USBL – range from time, direction from tiny phase differences', 'lb') +
      cap('s', td(290) + td(430) + td(560) + tp(470) + ray(290, 464) + ray(430, 469) + ray(560, 476) + D.t(582, 132, 'three transducers, metres apart', 'bs', 'start') + D.t(492, 288, 'one transponder', 'bs', 'start'), 'SBL – compares arrival times at several points of the hull', 'lb') +
      cap('l', td(430) + tp(150) + tp(390) + tp(700) + ray(430, 156) + ray(430, 391) + ray(430, 694) + D.t(452, 132, 'one transducer', 'bs', 'start') + D.t(128, 288, 'known position', 'bs', 'end') + D.t(722, 288, 'known position', 'bs', 'start'), 'LBL – several ranges to transponders at known places', 'lb') +
      cap('n', td(430) + tp(530, '#94a3b8') + `<path d="M430 136L464 182" stroke="${RD}" stroke-width="2.4" stroke-dasharray="7 5"/><path d="M500 231L526 268" stroke="var(--mut)" stroke-width="2" stroke-dasharray="3 6"/>` +
        `<g fill="none" stroke="${RD}" stroke-width="1.8">` + [[300, 140, 6], [326, 152, 8], [352, 144, 5], [376, 168, 9], [404, 176, 6], [428, 194, 9], [452, 200, 7], [476, 212, 10], [496, 200, 6]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('') + `</g>` +
        `<path d="M262 118v22M250 122l24 14M274 122l-24 14" stroke="${RD}" stroke-width="3"/>` + D.t(262, 162, 'thruster', 'warn') + D.t(330, 214, 'air bubbles & noise', 'warn'), 'the answer does not come back – weak or lost signal', 'warn');
    return ETO.fig({ id: 'dha', title: 'Hydro-acoustic positioning – USBL, SBL and LBL (principle)', w: 860, h: 350, minw: 700, svg: s, steps: [
      { t: 'USBL (also SSBL)', d: 'The transducer sends a pulse and the transponder answers. The time gives the range. Many small elements in one transducer head give the direction. Simple, but it needs an exact gyro and motion sensor.', show: ['u'] },
      { t: 'SBL', d: 'Three or more transducers sit far apart on the hull. The small difference in arrival time gives the direction. It also needs gyro and motion data.', show: ['s'] },
      { t: 'LBL', d: 'The vessel measures ranges to several transponders on the seabed. Their positions were calibrated before. Accuracy does not depend on water depth, but it needs more equipment and time.', show: ['l'] },
      { t: 'Noise and air bubbles', d: 'Thruster wash carries air under the hull. Bubbles block the sound and the thruster makes noise in the same band. The reference drops out just when the thrusters work hardest.', show: ['n'] }], keys: { hu: ['Vessel hull', 'The transducer must hang below the hull, in clean water, away from thrusters and outlets.'] } }); };

  // ---------- hoist and gate valve ----------
  const F2 = () => { const D = ETO.D;
    const tr = (y, c) => `<path d="M430 ${y - 154}V${y - 12}" stroke="var(--ink-2)" stroke-width="7"/><path d="M430 ${y - 154}H490" stroke="var(--ink-2)" stroke-width="5"/><circle cx="430" cy="${y}" r="15" fill="${c}" stroke="var(--ink-2)" stroke-width="2"/>`;
    const G = '#16a34a', gate = o => `<rect x="${o ? 466 : 401}" y="212" width="58" height="16" fill="${o ? G : 'var(--ink-2)'}"/>`;
    const wet = o => o ? `<rect x="402" y="152" width="56" height="102" fill="color-mix(in srgb,#0ea5e9 24%,transparent)"/>` : `<rect x="402" y="236" width="56" height="18" fill="color-mix(in srgb,#0ea5e9 24%,transparent)"/>`;
    const cap = (v, inner, t, c) => `<g data-v="${v}">` + inner + D.t(200, 338, t, c || 'lb') + `</g>`;
    const s = `<rect x="0" y="258" width="860" height="92" fill="color-mix(in srgb,#0ea5e9 14%,transparent)"/>` + `<path d="M20 256H400M460 256H840" stroke="var(--ink-2)" stroke-width="6"/>` + D.t(60, 246, 'ship’s bottom', 'bs', 'start') + D.t(820, 338, 'sea', 'bs', 'end') +
      D.hs('tk', `<path d="M400 256V152M460 256V152" stroke="var(--ink-2)" stroke-width="4"/>`) +
      `<g data-v="c1">` + wet(0) + `</g><g data-v="op">` + wet(1) + `</g>` +
      D.hs('gv', `<rect x="388" y="205" width="142" height="30" rx="4" fill="none" stroke="var(--ink-2)" stroke-width="2.4"/>`) + `<g data-v="c1">` + gate(0) + `</g><g data-v="op">` + gate(1) + `</g>` + D.t(378, 225, 'gate valve', 'bs', 'end') +
      cap('s1', tr(178, '#94a3b8'), 'stowed – valve closed, sea shut out') + cap('s2', tr(178, '#94a3b8'), 'valve fully open – lowering is now allowed') + cap('s3', tr(306, G), 'lowered – transducer in clean water') + cap('s4', tr(178, '#94a3b8'), 'raised – the valve is still open!', 'warn') + cap('s5', tr(178, '#94a3b8'), 'closed again – proved closed before any work') +
      D.hs('sl', `<rect x="396" y="144" width="68" height="14" fill="#0f766e"/>`) + D.t(386, 156, 'shaft sleeve & seals', 'bs', 'end') +
      `<path d="M490 14V166" stroke="var(--mut)" stroke-width="5"/>` + D.box(560, 62, 130, 44, 'Hoist motor', '', 'mo', 'm') + D.w('492,84 560,84', 'm') + D.dot(490, 84) +
      D.box(560, 11, 110, 28, 'Up switch', '', 'us') + D.w('490,25 560,25') + D.dot(490, 25) + D.box(560, 138, 110, 28, 'Down switch', '', 'ds') + D.w('490,152 560,152') + D.dot(490, 152) +
      D.box(690, 122, 156, 48, 'Hoist control', 'local / remote', 'hc', 'm') + D.w('690,84 768,84 768,122', 'm') + `<polyline class="ar dash" points="532,220 768,220 768,172" marker-end="url(#ah)"/>` + D.t(752, 208, '“valve open” interlock', 'bs', 'end');
    return ETO.fig({ id: 'dhv', title: 'Transducer hoist with gate valve (typical)', w: 860, h: 350, minw: 700, svg: s, steps: [
      { t: 'Stowed', d: 'The transducer is in the trunk above the gate valve. The valve keeps the sea out. This is the position for passage.', show: ['c1', 's1'] },
      { t: 'Open the gate valve', d: 'Open it fully. Only then does the interlock allow the hoist to go down. The sea now stands up to the shaft sleeve, so the seals carry the pressure.', show: ['op', 's2'] },
      { t: 'Lower', d: 'The hoist runs until the down switch stops it. Check the lamp, the position and the current. The transducer must be locked in the same alignment every time.', live: ['m'], show: ['op', 's3'] },
      { t: 'Raise', d: 'The hoist runs until the up switch stops it. The valve must not be closed before the transducer is really up. The interlock blocks that too.', live: ['m'], show: ['op', 's4'] },
      { t: 'Close the gate valve', d: 'Close it and check the position by the valve itself, not only by the lamp. A person may work on the unit only when the valve is proved closed and tight.', show: ['c1', 's5'] }], keys: {
      gv: ['Gate valve', 'The barrier between ship and sea. Operate it regularly: MTS lists leaking or unused gate valves as a cause of bad acoustic references.'], sl: ['Shaft sleeve and seals', 'The space between the seals is filled with grease (search only). With the valve open, only these seals keep the water out.'], mo: ['Hoist motor', 'Raises and lowers the shaft. Know the manual method for a power failure.'], hc: ['Hoist control', 'Local panel near the unit, and a remote panel on the bridge.'],
      us: ['Up limit switch', 'Stops the motor and gives “up” to the interlock and the bridge.'], ds: ['Down limit switch', 'Stops the motor and gives “down”. A loose switch means a wrong position and a wrong alignment.'], tk: ['Trunk', 'Steel tube welded to the ship’s bottom.'] } }); };

  // ---------- taut wire ----------
  const F3 = () => { const D = ETO.D; const G = '#16a34a';
    const wt = (x, y, c) => `<path d="M${x - 14} ${y - 26}h28l6 26h-40z" fill="${c || 'var(--ink-2)'}"/>`;
    const wr = (d, c) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="2.8"/>`;
    const cap = (v, inner, t, c) => `<g data-v="${v}">` + inner + D.t(184, 262, t, c || 'lb') + `</g>`;
    const s = `<rect x="0" y="92" width="860" height="228" fill="${SEA}"/><path d="M10 92H150M410 92H850" stroke="#0ea5e9" stroke-width="2"/><path d="M10 320H850" stroke="var(--mut)" stroke-width="3"/>` +
      D.hs('hl', `<path d="M150 56H410V102Q410 136 376 136H184Q150 136 150 102Z" fill="${MET}" stroke="var(--ink-2)" stroke-width="2"/>`) + D.t(270, 104, 'vessel, seen from astern', 'bs') +
      D.box(210, 14, 110, 42, 'Winch', 'constant tension', 'wi') + `<path d="M396 56L480 32" stroke="var(--ink-2)" stroke-width="6"/>` + wr('M320 30H480', 'var(--ink-2)') + D.hs('gi', `<circle cx="480" cy="32" r="12" fill="var(--card)" stroke="#0f766e" stroke-width="3"/>`) + D.t(500, 26, 'gimbal head with angle sensors', 'bs', 'start') +
      cap('a', wr('M480 44V194', 'var(--ink-2)') + wt(480, 220) + D.pa('520,190 520,240'), 'lowering – divers and ROV clear?') +
      cap('b', wr('M480 44V294', G) + wt(480, 320), 'on the seabed, tension on, wire upright') +
      cap('c', wr('M480 44L570 294', G) + wt(570, 320) + `<path d="M480 44V170" stroke="var(--mut)" stroke-width="1.6" stroke-dasharray="4 4"/>` + `<path d="M480 150Q500 152 517 146" fill="none" stroke="#d97706" stroke-width="2.4"/>` + D.t(462, 172, 'angle', 'warn', 'end'), 'the angle tells how far the vessel has moved') +
      cap('d', wr('M480 44L570 294', RD) + wt(570, 320, RD) + `<g opacity=".4">` + wt(650, 320) + `</g>` + D.pa('632,304 596,304') + D.t(690, 306, 'was here', 'warn', 'start'), 'the weight slides – the DP thinks the vessel moved', 'warn') +
      cap('e', wr('M480 44L411 110Q408 128 396 135L372 294', RD) + wt(368, 320, RD) + cross(411, 112) + D.t(430, 128, 'wire touches the hull', 'warn', 'start'), 'the angle stays the same – a false “perfect” reference', 'warn');
    return ETO.fig({ id: 'dtw', title: 'Taut wire – how it works and how it lies', w: 860, h: 334, minw: 700, svg: s, steps: [
      { t: 'Lower the weight', d: 'The weight goes down in a controlled way. Tell divers and ROV first, and know what is on the seabed below.', show: ['a'] },
      { t: 'Constant tension', d: 'The winch now pays out and pulls in with the waves, so the wire stays tight. Wire length and two angles go to the DP.', show: ['b'] },
      { t: 'The vessel moves', d: 'The angle grows. MTS: keep the wire near vertical, normally not more than 10°. Beyond that, move the weight.', show: ['c'] },
      { t: 'The weight drags', d: 'Too much tension, too much angle, a hard seabed or a weight that is too light in water. The position moves although the vessel does not.', show: ['d'] },
      { t: 'The wire touches the hull', d: 'The gimbal no longer moves, so the signal looks perfectly steady. The DP may trust it most of all, and push the vessel off position.', show: ['e'] }], keys: {
      wi: ['Constant-tension winch', 'Electric or hydraulic. The tension is about half of the weight on the seabed (MTS paper).'], gi: ['Gimbal head', 'One sensor for fore–aft and one for port–starboard. If they measure against the davit, roll and pitch must be corrected.'], hl: ['Hull', 'Know at which angle the wire touches it on your vessel.'] } }); };

  // ---------- laser and microwave ----------
  const F4 = () => { const D = ETO.D; const G = '#16a34a', T = [[80, 'P1'], [150, 'P2'], [266, 'P3']];
    const pr = (y, n, c) => `<path d="M652 ${y - 13}l-20 13l20 13z" fill="${c || G}"/>`;
    const ln = (y, c, x2, y2) => `<path d="M148 170L${x2 || 628} ${y2 || y}" stroke="${c || G}" stroke-width="2.4"/>`;
    const cap = (v, inner, t, c) => `<g data-v="${v}">` + inner + D.t(400, 322, t, c || 'lb') + `</g>`;
    const s = D.hs('pl', `<rect x="652" y="40" width="190" height="256" rx="6" fill="${MET}" stroke="var(--ink-2)" stroke-width="2"/>`) + D.t(760, 216, 'Platform', 'lb') +
      `<g data-v="la">` + D.box(20, 144, 128, 52, 'Laser scanner', 'on the vessel', 'ls') + `</g><g data-v="mw">` + D.box(20, 144, 128, 52, 'Radar sensor', 'on the vessel', 'rs') + `</g>` +
      cap('g', T.map(([y]) => ln(y) + pr(y)).join('') + D.t(664, 84, 'prism 1', 'bs', 'start') + D.t(664, 154, 'prism 2', 'bs', 'start') + D.t(664, 270, 'prism 3', 'bs', 'start'), 'three prisms, not equally spaced – the pattern is unique') +
      cap('f', pr(150, '', '#94a3b8') + D.t(664, 154, 'prism', 'bs', 'start') + `<path d="M148 170L628 150" stroke="var(--mut)" stroke-width="1.8" stroke-dasharray="4 6"/>` + ln(0, RD, 420, 214) + D.box(420, 196, 130, 40, 'Crane hook', 'reflective tape', 'ch', '', 'red') + D.pa('485,238 485,278') + D.t(500, 270, 'moving', 'warn', 'start'), 'locked on to the wrong target – the vessel follows the hook', 'warn') +
      cap('o', ln(80) + ln(266) + pr(80) + pr(150, '', '#94a3b8') + pr(266) + ln(0, RD, 408, 159) + D.box(410, 134, 110, 46, 'Hanging load', '', 'hl', '', 'red') + D.t(664, 84, 'seen', 'bs', 'start') + D.t(664, 154, 'hidden', 'warn', 'start') + D.t(664, 270, 'seen', 'bs', 'start'), 'one prism hidden – the other two still give the position') +
      cap('m', [[100, 'ID 4'], [240, 'ID 7']].map(([y, n]) => `<polyline points="148,170 560,${y}" fill="none" stroke="${G}" stroke-width="2.4" stroke-dasharray="8 5"/>` + D.box(560, y - 20, 92, 40, n, 'battery', 'tp')).join('') + `<g stroke="#0ea5e9" stroke-width="2">` + [[300, 60], [330, 74], [360, 56], [390, 72], [300, 250], [330, 266], [360, 246], [390, 262]].map(([x, y]) => `<path d="M${x} ${y}l-7 18"/>`).join('') + `</g>` + D.t(345, 48, 'rain or fog', 'bs'), 'each transponder answers with its own code – no wrong target');
    return ETO.fig({ id: 'dlt', title: 'Laser and microwave targets (top view)', w: 860, h: 332, minw: 700, svg: s, steps: [
      { t: 'Good laser targets', d: 'Prisms, clear of traffic, at unequal distances. MTS: at least 3 on each working side. The scanner checks that the pattern fits.', show: ['la', 'g'] },
      { t: 'False target', d: 'Reflective tape on a hook, a jacket or a shiny pipe also sends the light back. With one target only, the laser may follow the wrong one. This happened, see Real events.', show: ['la', 'f'] },
      { t: 'Target hidden', d: 'A load or a railing blocks the view. With several targets the position stays. With one target it is lost.', show: ['la', 'o'] },
      { t: 'Microwave', d: 'Radar works through fog and rain. Every transponder has a code, so the sensor knows which one it hears. The weak point is the transponder battery. MTS: at least 2 on each working side.', show: ['mw', 'm'] }], keys: {
      ls: ['Laser scanner', 'Rotates or searches, and measures range and bearing.'], rs: ['Radar sensor', 'A rotating antenna under a dome, or a fixed panel, depending on the type.'], ch: ['Crane hook', 'With reflective tape. Never let the target area include moving things.'], hl: ['Hanging load', 'Any load, railing, person or cloud of steam can block the beam.'], tp: ['Transponder', 'Sends the signal back with its own code. Needs a charged battery or a supply.'], pl: ['Platform', 'May be fixed or may move. The DPO must set the target type to match.'] } }); };

  const S = [
    ['overview', '🧰', 'Overview & choosing', () =>
      `<p>This guide is about the <b>equipment</b> of four reference systems: how it is built, what fails and what the ETO does. How the DP mixes and votes references is in ${A('dpsensors.html', 'DP Sensors &amp; Position Reference Systems')}. Satellite systems have their own guide: ${A('gnss.html', 'GNSS Receivers')}.</p>` +
      TB(['', 'Hydro-acoustic', 'Taut wire', 'Laser', 'Microwave'], [
        ['Needs outside the vessel', 'Transponder on the seabed', 'Nothing but a clear seabed', 'Reflectors on the other structure', 'Transponders on the other structure'],
        ['Best at', 'Deep water, no structure near', 'Shallow to medium depth', 'Close range, clear air', 'Close range, bad weather'],
        ['Worst enemy', 'Noise and air bubbles', 'Current, dragging, hull contact', 'Fog, dirt, false targets', 'Empty battery, blocked view'],
        ['Moving parts for the ETO', 'Hoist, gate valve', 'Winch, davit, gimbal', 'Scanner bearings, tilt', 'Antenna drive, on some types'],
        ['Also needs', 'Gyro and motion sensor', 'Motion sensor, on some types', 'Gyro, level mounting', 'Gyro']]) +
      H('Numbers from the MTS guidance') + TB(['Item', 'Value'], [
        ['Taut wire', 'Water depth below 350 m; inaccurate deeper than that, more so in strong current'],
        ['USBL', 'Depth-dependent; listed for less than 700 m'],
        ['Laser', 'Prisms, at least 3 on each working side, spread out and not equally spaced'],
        ['Microwave', 'At least 2 transponders on each working side, spread out']]) +
      H('Supply') + L([
        'References are fed from the UPS of their own redundancy group.',
        'DNV’s older edition did not ask for UPS supply for the transducer hoist, or for taut wire heave compensation as long as another reference on UPS is available. So a blackout may stop the winch. Know what your DP does with a taut wire whose winch has stopped.',
        'Kongsberg’s training manual says the taut wire takes much power and is wired straight to the main switchboard (' + KM + ').']) + NOTE
    ],
    ['acoustic', '🔊', 'Hydro-acoustic: how it works', () =>
      F1() + TB(['', 'USBL / SSBL', 'SBL', 'LBL'], [
        ['Baseline', 'Below 10 cm, inside one head', '20–50 m, across the hull', '100 m to 6 km or more, on the seabed'],
        ['Good', 'Simple, one hoist', 'Spare measurements', 'Accurate at any depth'],
        ['Weak', 'Error grows with depth; needs exact alignment', 'Needs three or more transducers and hoists', 'Expensive, needs calibration at every new place']]) +
      `<p>Baselines from the 1998 MTS conference overview.</p>` +
      H('How the error grows with depth') + L([
        'USBL accuracy is given as a share of the slant range (the straight distance to the transponder). Example, derived: 0.2 % of 1,000 m is 2 m; of 3,000 m it is 6 m.',
        'A small angle error counts a lot. In a trial, thruster wash bent the transducer pole by up to 0.3°. At 3,000 m that is about 15 m of position error (' + MT + ' paper, 2011).',
        'So a new gyro, motion sensor or transducer means new alignment and calibration.']) +
      H('Noise') + L([
        'From your own vessel: thruster cavitation, hydraulic pumps, echo sounders, speed log.',
        'From others: vessels alongside, ROVs, seismic surveys, flow in pipelines, other acoustic systems on the same channel (' + MT + ').',
        'Very shallow water gives reflections from surface and seabed. In an IMCA case, 25 m was not suitable.',
        'Bad signal in heavy weather is often air under the hull and not a fault. Compare with thruster load and heading before you open anything.']) + NOTE
    ],
    ['hoist', '⚓', 'Transducer, hoist & gate valve', () =>
      `<p>This is the only DP sensor behind a hole in the ship’s bottom. <b>First think of flooding, then of the signal.</b></p>` + F2() +
      H('Before any work on the hull unit') + L([
        'Tell the bridge. The reference is out, and the DP class may change.',
        'Transducer fully up, gate valve closed and <b>proved</b> closed and tight. The maker’s manual asks this before any work that opens the watertight parts (' + SO + ').',
        'Use a drain or test cock, if fitted, to prove that no water stands behind the valve.',
        'Isolate and lock the hoist motor, and the remote control. Somebody on the bridge can start it.',
        'Bilge alarm working, pump ready, a second person outside the space. Treat the compartment as an enclosed space if your procedure says so.',
        'Ask class and the chief engineer before removing the unit from the valve.']) +
      H('Maintenance') + TB(['Part', 'Work'], [
        ['Gate valve', 'Open and close it fully at fixed intervals, also when the system is not used. Check the open and closed switches and the interlock'],
        ['Shaft sleeve', 'Grease level. A thin film on the shaft is normal (' + SO + '). Drops of water: plan a seal job'],
        ['Hoist', 'Chain or screw, gearbox oil, brake, limit switches, corrosion. Motor current up and down'],
        ['Transducer', 'Clean off marine growth at docking or by diver. Soft tools only. <b>No paint</b> on the face unless the maker allows it'],
        ['Cable', 'Free movement, no sharp bend, gland tight. Insulation test only as the maker says, with the electronics disconnected'],
        ['Interlock test', 'Valve closed: hoist must not go down. Hoist down: valve must not close']]) +
      H('Typical mistakes') + L([
        'Sailing with the transducer down. It can bend the shaft, and then neither the hoist nor the valve will close. Put it on the departure checklist, with the maker’s speed limit.',
        'Docking with the transducer down.',
        'Bypassing the valve switch because the lamp was faulty.']) + NOTE
    ],
    ['transponders', '🛟', 'Transponders & batteries', () =>
      H('Before deployment') + L([
        'Right type, right channel or address, not the same as any other vessel nearby.',
        'Battery: enough hours for the whole job plus reserve. Write the start date on the log.',
        'Test on deck as the manual says. Many units must not transmit at full power in air.',
        'O-rings, sacrificial anodes, floating collar, release, strop and shackles.',
        'Note the seabed position, and ask the survey team about pipelines.']) +
      H('What empties the battery') + L([
        'Fast update rate, long pulses and high power. Each 3 dB more output halves the battery life (' + MT + ' paper, 2002).',
        'A slower update saves the battery, but MTS warns against slowing it too far, because the reference gets worse.',
        'Expect the first sign as weak or missing answers, often at the greatest distance.']) +
      H('Lithium batteries') + L([
        'A unit that has leaked is <b>dangerous</b>. Water on a lithium battery can make gas, pressure and an explosion.',
        'Kongsberg’s manual for one large type says: after recovery, keep it on deck in a safe, shielded place for at least 2 hours, and watch for water and a rising housing temperature (' + SO + ').',
        'If it gets hot: keep people away, warn the bridge, cool with plenty of water as the manual says. Do not open it.',
        'Never open a unit without the maker’s lithium procedure. Pressure can blow the end cap out: stay out of line.',
        'Do not mix battery types. Explosion-proof versions have their own batteries, never changed in a hazardous area (' + SO + ').',
        'Transport is dangerous goods. New lithium batteries may fly on cargo aircraft only, according to the maker’s data sheet (' + SO + ').']) +
      `<p>General battery safety: ${A('upsguide.html', 'Battery &amp; UPS Systems')}.</p>` + NOTE
    ],
    ['tautwire', '🧵', 'Taut wire: how it works', () =>
      F3() + H('The calculation') + `<p><b>Offset = (water depth + height of the gimbal above the sea) × tan (angle)</b>, once for each direction (${MT} paper, 2014).</p>` + TB(['Example (derived), 100 m + 10 m', 'Offset'], [
        ['1°', '1.9 m'], ['5°', '9.6 m'], ['10°', '19.4 m']]) +
      `<p>So a sensor that is wrong by 1° moves the vessel by about 2 m at this depth. A wrong water depth changes every result and can make the DP unstable (${MT} paper).</p>` +
      H('Typical accuracy (300 kp tension, MTS paper 2014)') + TB(['Water depth', '0°, no current', '10°, no current', '0°, current 0.5 m/s', '10°, current 0.5 m/s'], [
        ['100 m', '0 m', '0.5 m', '2.0 m', '2.5 m'], ['200 m', '0 m', '1.5 m', '8.0 m', '9.5 m'], ['300 m', '0 m', '3.5 m', '18.0 m', '20 m']]) +
      `<p>The current bends the wire into a curve. When the tide changes, the taut wire slowly walks away from the other references. That is physics and not a fault. The DPO can deselect and reselect it.</p>` +
      H('Types') + TB(['Type', 'Where', 'Note'], [
        ['Light-weight', 'Over the side, davit or A-frame', 'The usual one. Wire 5–6 mm, weight 400–500 kg'],
        ['Moonpool', 'Through the ship’s bottom', 'The gimbal is nearer the seabed, so there is less room to move in shallow water (' + KM + ')'],
        ['Surface', 'Horizontal wire to a platform', 'Range about 50 m (' + KM + ')']]) + NOTE
    ],
    ['winch', '⚙️', 'Winch, wire & angle sensors', () =>
      TB(['Part', 'Typical fault', 'Check'], [
        ['Wire', 'Wear at the sheave and guide blocks, kinks, bad spooling, corrosion at the socket', 'Look along the whole working length. Cut and re-socket regularly, because the wear is always at the same spot (' + MT + ')'],
        ['Tension control', 'Load cell or pressure sensor drift, wrong calibration', 'Compare with a test weight or gauge as the manual says. Tension is about half of the weight on the seabed'],
        ['Winch drive', 'Brake, encoder, drive trip, hydraulic oil level', 'Drive alarm log, brake gap, braking resistor (it takes the energy while lowering)'],
        ['Gimbal', 'Stiff bearings, salt, worn guide', 'Move it by hand in both directions, with the system isolated. It must fall back freely'],
        ['Angle sensors', 'Potentiometer with a dead spot, inclinometer offset, water in the plug', 'Compare zero and a known angle, in both directions. Look for jumps while moving slowly'],
        ['Line length', 'Slipping measuring wheel, wrong zero', 'Compare with the known depth at touchdown'],
        ['Limit switches', 'Seized or bypassed', 'Up, slack wire, end of wire, maximum angle']]) +
      H('Zero and direction check') + L([
        'Wire hanging free and vertical, vessel level: both angles near zero.',
        'Pull the wire forward, then to starboard. The DP screen must move the right way. A swapped plug makes the DP push in the wrong direction.',
        'Write the values down and compare them with last time.']) +
      H('Safety') + L([
        'A tight 6 mm wire that breaks can kill. Nobody stands in line with it or below the weight.',
        'The winch starts by itself in constant-tension mode. Isolate and lock before touching wire, sheave or gimbal. Release the tension first.',
        'Never use the taut wire as a lifting winch (' + MT + ').',
        'A home-made concrete weight looks heavy on deck, but it is much lighter in water, and it drags (' + MT + ' paper).']) + NOTE
    ],
    ['laser', '🔦', 'Laser systems', () =>
      F4() + H('Two kinds of scanner (' + MT + ' paper, 2016)') + TB(['Kind', 'How it behaves', 'Risk'], [
        ['Staring', 'Finds one reflector and follows it', 'If the view is blocked or another reflector passes in front, it may follow the wrong one'],
        ['Rotating', 'Sees the whole scene on every turn', 'Can compare several targets and reject reflections that do not fit']]) +
      H('Targets') + L([
        '<b>Prisms</b>, not tape. The prism is much brighter, so weak false reflections can be filtered out (' + MT + ').',
        'Clear of crane work and of people with reflective jackets (' + IM + ').',
        'Several, at unequal distances, and not all behind the same railing.',
        'Upright, clean, facing the vessel. Salt, frost and paint spots cost range.']) +
      H('Maintenance') + L([
        'Clean the window with a lint-free cloth and the cleaner that the maker names. Never dry-wipe salt: it scratches.',
        'Look for water or mist inside the window. Check the seal and the desiccant.',
        'Firm, level mounting, no vibration. Tilt range free on both sides.',
        'Blanking sectors set, so that the laser does not look at your own mast, deck crew or bridge windows.',
        'Listen to the scanner. A rising bearing noise is an early warning.',
        'Check the laser class on the label. Do not look into the beam with binoculars.',
        'Low sun, fog, heavy rain, snow and steam make it blind. Tell the bridge that this is normal, and which reference takes over.']) + NOTE
    ],
    ['microwave', '📶', 'Microwave systems', () =>
      TB(['System', 'Principle', 'Data from sources'], [
        ['RadaScan type', 'Radar around 9.25 GHz. Transponders reflect the signal with their own code', 'Tracks to 750 m and more (' + MT + ' paper, 2010)'],
        ['RADius type', 'Fixed panels without moving parts, coded transponders', '5.51–5.61 GHz; range depends on the transponder (' + SO + ')'],
        ['Artemis type', 'Two stations that point at each other', '9.2–9.3 GHz, long range (' + SO + ')']]) +
      H('Transponders') + L([
        'A passive type needs its battery only to make the code. One maker gave 2 years of continuous use (' + MT + ' paper, 2005). Others need charging or a fixed supply. Read the label.',
        'Hazardous area: only certified units, and charge or change batteries only in a safe area.',
        'Mount them upright, in clear view, away from large flat steel surfaces that make mirror images.',
        'Note ID, position and battery date for each. Two units with the same ID in view is a trap.',
        'At close range and high above the vessel, the transponder may be outside the antenna’s vertical beam.']) +
      H('Sensor on board') + L([
        'Do not paint the dome or panel. Wash off salt with fresh water.',
        'Keep clear of the ship’s own X-band radar beam. Ask the maker for the distance.',
        'Switch off and lock before you open a rotating type.',
        'Check the bearing alignment after any work on the mast.']) + NOTE
    ],
    ['setup', '📍', 'New location & offsets', () =>
      `<p>A reference can be healthy and still wrong, because the DP was told a wrong place for it.</p>` +
      H('Offsets') + L([
        'All sensors are measured from <b>one</b> common reference point: transducers, antennas, laser heads, gimbals (' + MT + ').',
        'After moving or replacing a unit: measure again, enter, and let a second person check, sign included.',
        'Quick proof: turn the vessel slowly by 90° in a safe place. References with right offsets stay together. One that draws a circle has a wrong offset.',
        'A wrong angle (alignment) shows differently: the error grows with distance.']) +
      H('Arriving at a new place') + L([
        'Ask the DPO: water depth, seabed, structures, other vessels, planned heading, and which side is the working side.',
        'Hoist down and transducer lamp on. Transponder answers from the seabed, signal quality noted.',
        'Taut wire: free zone on the seabed agreed, angle zero, tension steady.',
        'Laser and microwave: targets identified <b>one by one</b>, by name or ID, not only “four targets seen”.',
        'Let the references run and compare before the DPO selects them.',
        'Two different principles at least. Two acoustic systems share the same water, and two satellite systems share the same sky.']) +
      H('Leaving') + L(['Recover transponders, or note them as left with position and battery date.', 'Taut wire up and secured. Transducer up, gate valve closed. Both on the departure checklist.', 'Laser covered, if the maker supplies a cover.']) + NOTE
    ],
    ['trouble', '🔎', 'Fault finding', () =>
      `<p>First ask: <b>did the sensor change, or did the world change?</b> Weather, current, distance, a new vessel alongside and a moved target cause more trouble than electronics.</p>` + TB(['Symptom', 'Likely cause', 'First checks'], [
        ['Acoustic signal lost at high thrust', 'Air and noise', 'Thruster direction, heading, compare in calm periods'],
        ['Acoustic signal weak all the time', 'Battery low, growth on the transducer, transducer not fully down', 'Battery log, second transponder, down switch and hoist position'],
        ['Acoustic position turns with the heading', 'Alignment or offset, gyro input', 'Which gyro feeds it? Offset table, last work done'],
        ['Hoist will not lower', 'Gate valve not fully open, valve switch, limit switch', 'Look at the valve itself before the switch. <b>Never bypass</b>'],
        ['Taut wire very steady while the others move', '<b>False “perfect” reference</b>', 'Deselect. Wire against the hull? Gimbal stuck? Sensor supply?'],
        ['Taut wire jumps', 'Weight skipping, potentiometer, slack wire', 'Tension, angle, seabed, sensor plug'],
        ['Taut wire walks slowly', 'Current changes the curve of the wire', 'Tide table. Normal, tell the DPO'],
        ['Laser jumps to another place', 'Wrong target', 'Deselect. Identify each reflection, look for hooks, jackets, tape'],
        ['Laser loses targets every morning', 'Low sun or dew on the window', 'Clean, note time and heading'],
        ['Microwave lost, others good', 'Transponder battery, blocked view, wrong ID', 'Ask the other side to look at the unit'],
        ['Two references fail together', 'Same UPS, same converter, same network', 'Supply list'],
        ['All references rejected together in heavy weather', 'Vessel moved faster than the DP model accepts', 'Bridge action. See the diving vessel case. Save the logs']]) + NOTE
    ],
    ['events', '📚', 'Real events', () =>
      `<p>From IMCA’s published bulletins and safety flashes. The vessels are not named.</p>` +
      H('The laser followed the crane hook') + L([
        'A supply vessel worked beside an FPSO in follow target mode, with two satellite references and <b>one</b> laser. No other relative reference was available.',
        'During a lift, the thrusters suddenly ran up and the vessel moved off. The laser had changed to the reflective tape on the crane hook.',
        'The DPO took joystick control and left the 500 m zone.',
        '<b>Lesson:</b> one relative reference is no redundancy. Targets must be away from crane work and reflective jackets.']) +
      H('Changing the laser target beside a wind turbine') + L([
        'A walk-to-work vessel started its last move 40 m from the tower. Close in, railings would hide the laser target, so the DPO chose another one. Shortly after, the laser disagreed with both satellite references.',
        'It was taken out. The vessel moved about 2 m towards the turbine and was stopped. The laser’s blanking zones were then adjusted.',
        'Taut wire and acoustic were not allowed in the field, and there were no microwave transponders on the turbines.',
        '<b>Lesson:</b> a small structure gives few good targets. Plan them before the approach.']) +
      H('Five references rejected in 8 seconds') + L([
        'A diving vessel had two divers at 90 m, three satellite references and two moonpool taut wires. Some larger waves pushed it astern, and the DP rejected <b>all five</b> on prediction error. It had moved about 40 m before position was stabilised.',
        'The references were healthy. A software upgrade had added limits that could be set to narrow, normal or wide, and healthy references had already been rejected in rough weather before.',
        '<b>For the ETO:</b> after an upgrade, ask which new settings exist, what they mean, and who decides them.']) +
      H('Solitons') + L([
        'Large underwater waves can bring a sudden strong current, travelling at two to four knots. IMCA has several reports of lost position.',
        'Both taut wire and acoustic references get worse at the same moment, through current, noise and air from the thrusters.',
        '<b>For the ETO:</b> in areas known for solitons, do not count two subsea references as two safe ones.']) +
      `<p>The acoustic references that drifted in 25 m of water, and the recalibration that made it worse, are in ${A('dpdrills.html', 'DP Emergencies &amp; Drills')}.</p>` + NOTE
    ],
    ['sources', '🔗', 'Sources', () => sourceList(SRC) + '<p>IMCA M 252 (position reference systems and sensors) is a members’ document and was not read. Kongsberg’s website refused automatic download, so its equipment manuals are marked “search only”.</p>' + NOTE]
  ];
  ETO.page({
    title: 'DP Reference Equipment (Guide)', icon: '📍', accent: '#0f766e',
    subtitle: 'Hydro-acoustic, taut wire, laser and microwave reference systems: how they work, transducer hoist and gate valve, transponder batteries, winch and angle sensors, targets, offsets, fault finding and real events.',
    refs: ['MTS TECHOP D-09', 'MTS DP Operations Guidance', 'MTS DP Conference papers', 'IMCA DP event bulletins', 'Kongsberg training manual'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
