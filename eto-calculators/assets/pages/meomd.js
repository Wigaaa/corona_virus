(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const NOTE = '<p>General, maker-independent guidance for ETOs. Detector types, set points and alarm actions are engine-specific – the engine maker’s and detector maker’s manuals, class rules and the safety management system always govern.</p>';
  const GP = '<p class="muted"><b>General practice:</b> the points in this list are common practice, not taken from one rule or maker’s manual – your system’s manuals govern.</p>';
  const GRN = '#16a34a', RED = '#dc2626', MIST = '#94a3b8';
  const box = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="color-mix(in srgb,${c} 12%,var(--card))" stroke="${c}"/>`;
  const st = (t, sub, c) => box(40, 286, 720, 50, c) + ETO.D.t(400, 306, t, 'lb') + ETO.D.t(400, 325, sub, 'bs');

  // ---------- Figure 1: hot spot → explosion (stepper) ----------
  const F1 = () => { const D = ETO.D;
    const mist = [[260, 90], [300, 120], [350, 80], [400, 130], [450, 95], [500, 125], [540, 85], [330, 160], [430, 165], [520, 170], [280, 190], [380, 200]]
      .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="${MIST}" opacity=".55"/>`).join('');
    const s = D.hs('cc', `<rect x="200" y="50" width="380" height="210" rx="10" fill="color-mix(in srgb,var(--accent) 6%,var(--card))" stroke="var(--ink-2)" stroke-width="2.4"/>`) +
      D.t(390, 250, 'crankcase', 'bs') +
      D.hs('br', `<circle cx="300" cy="225" r="20" fill="var(--card)" stroke="var(--ink-2)" stroke-width="3"/><circle cx="300" cy="225" r="7" fill="var(--ink-2)"/>`) + D.t(338, 230, 'bearing', 'bs', 'start') +
      `<g data-v="hot"><circle cx="300" cy="225" r="29" fill="none" stroke="${RED}" stroke-width="5" opacity=".75"/></g>` +
      `<g data-v="mist">${mist}</g>` +
      `<g data-v="fire"><path d="M300 196 L318 150 L334 186 L360 120 L372 180 L404 140 L392 200 Z" fill="#f97316" stroke="${RED}" stroke-width="2" opacity=".9"/></g>` +
      // relief valve on the right wall
      D.hs('rv', `<rect x="574" y="110" width="12" height="80" fill="var(--card)" stroke="var(--ink-2)" stroke-width="2"/>`) +
      `<g data-v="vc"><rect x="590" y="104" width="8" height="92" rx="2" fill="${GRN}"/></g>` +
      `<g data-v="vo"><rect x="622" y="104" width="8" height="92" rx="2" fill="${RED}"/><path d="M604 112V66M604 188V234" stroke="${RED}" stroke-width="3" fill="none" marker-end="url(#ah)"/></g>` +
      `<g data-v="air"><path d="M690 150H606" stroke="#0ea5e9" stroke-width="3" fill="none" marker-end="url(#ah)"/><path d="M638 136L662 164M662 136L638 164" stroke="${RED}" stroke-width="3"/>` + D.t(700, 130, 'air kept out', 'bs', 'start') + `</g>` +
      D.t(640, 100, 'relief valve', 'bs', 'start') +
      // detector on the left wall
      D.hs('od', `<rect x="70" y="100" width="100" height="50" rx="8" fill="var(--card)" stroke="var(--ink-2)" stroke-width="2"/>`) + D.t(120, 122, 'Oil mist', 'lb') + D.t(120, 139, 'detector', 'bs') +
      `<line x1="170" y1="125" x2="200" y2="125" stroke="var(--ink-2)" stroke-width="3"/>` + D.dot(200, 125) +
      `<g data-v="al"><rect x="66" y="96" width="108" height="58" rx="10" fill="none" stroke="${RED}" stroke-width="4"/>` + D.t(120, 176, 'ALARM', 'lb') + `</g>` +
      `<g data-v="s1">${st('A bearing or rubbing part overheats – a hot spot', 'parts above about 300–400 °C can ignite oil mist (Ivanov et al. 2023)', RED)}</g>` +
      `<g data-v="s2">${st('Oil evaporates at the hot spot and condenses into a fine mist', 'the mist fills the crankcase (Wärtsilä)', RED)}</g>` +
      `<g data-v="s3">${st('The detector alarms at not more than 5 % of the LEL (≈ 2.5 mg/l)', 'LEL of oil mist ≈ 50 mg/l (IACS UR M67)', GRN)}</g>` +
      `<g data-v="s4">${st('Mist at the LEL meets the hot spot: explosion → relief valve opens', 'fully open at not more than 0.2 bar · flame arrester stops the flame (UR M9)', RED)}</g>` +
      `<g data-v="s5">${st('The valve closes again so air cannot rush back in', 'self-closing, to prevent the inrush of air (UR M9.4)', GRN)}</g>`;
    return ETO.fig({ id: 'mox', title: 'From hot spot to crankcase explosion', w: 800, h: 348, minw: 640, svg: s,
      steps: [
        { t: 'Hot spot', d: 'Something in the crankcase runs hot – typically a bearing with poor lubrication or a rubbing part. Hot blow-by gas past the piston rings or stuffing box and static discharge are other possible ignition sources (Ivanov et al. 2023).', show: ['hot', 'vc', 's1'] },
        { t: 'Oil mist', d: 'Lube oil splashed on the hot spot evaporates; the vapour condenses into a very fine mist in the cooler crankcase (Wärtsilä). This mist – not the normal coarse oil splash – is what can explode.', show: ['hot', 'mist', 'vc', 's2'] },
        { t: 'Detector alarms', d: 'The oil mist detector sees the concentration rise and alarms long before an explosive mixture: the alarm set point is not more than 5 % of the lower explosive limit (LEL), about 2.5 mg/l; the LEL is about 50 mg/l (IACS UR M67). The engine is slowed down or shut down automatically – see the last section.', show: ['hot', 'mist', 'vc', 'al', 's3'] },
        { t: 'Explosion', d: 'If the mist reaches the LEL and meets the hot spot, it ignites. The pressure rises; the relief valves open fully at not more than 0.02 N/mm² (0.2 bar) and their flame arresters stop the flame leaving the engine (IACS UR M9.6, M9.7).', show: ['hot', 'fire', 'vo', 'al', 's4'] },
        { t: 'Valve recloses', d: 'After the explosion the crankcase pressure falls. The valve discs are self-closing to prevent the inrush of air (UR M9.4) and ventilation pipes are kept small for the same reason (UR M10.5.1): fresh air on the remaining mist and the still-hot spot could feed a second explosion.', show: ['hot', 'mist', 'vc', 'air', 'al', 's5'] }],
      keys: {
        cc: ['Crankcase', 'Holds the crankshaft, bearings and connecting rods. Normally full of oil splash and vapour; ventilation that lets outside air flow in is in principle not permitted (UR M10.5).'],
        br: ['Bearing', 'Main, crankpin and crosshead bearings are the usual hot-spot sources. Their temperatures or the oil outlet temperatures are often monitored too (UR M35).'],
        rv: ['Explosion relief valve', 'Spring-loaded, self-closing, with a flame arrester – see the drawing in “Explosion relief & other protection”.'],
        od: ['Oil mist detector', 'Measures the mist concentration in mg/l; alarm at ≤ 5 % of LEL. Each engine has its own detector arrangement and dedicated alarm (UR M10.12).'] } }); };

  // ---------- Figure 2: OMD system layout ----------
  const F2 = () => { const D = ETO.D;
    const comp = (y0) => Array.from({ length: 6 }, (_, i) => `<rect x="${60 + i * 56}" y="${y0}" width="50" height="56" rx="4" fill="color-mix(in srgb,var(--accent) 8%,var(--card))" stroke="var(--ink-2)" stroke-width="1.6"/>` + D.t(85 + i * 56, y0 + 34, String(i + 1), 'bs')).join('');
    // Panel A: detector on each compartment
    const heads = Array.from({ length: 6 }, (_, i) => `<rect x="${73 + i * 56}" y="86" width="24" height="18" rx="3" fill="#facc15" stroke="var(--ink-2)" stroke-width="1.4"/><line x1="${85 + i * 56}" y1="86" x2="${85 + i * 56}" y2="70" stroke="var(--ink-2)" stroke-width="2"/>` + D.dot(85 + i * 56, 70)).join('');
    // Panel B: sampling pipes to one detector
    const pipes = Array.from({ length: 6 }, (_, i) => `<line x1="${85 + i * 56}" y1="260" x2="${85 + i * 56}" y2="240" stroke="${MIST}" stroke-width="4"/>` + D.dot(85 + i * 56, 240)).join('');
    const s = D.t(40, 30, 'A · Detector on each crankcase compartment', 'lb', 'start') +
      comp(104) + D.t(225, 182, 'crankcase compartments (6-cyl. example)', 'bs') + D.hs('dh', heads) +
      `<polyline points="85,70 440,70" fill="none" stroke="var(--ink-2)" stroke-width="2"/>` + D.t(262, 62, 'cable / bus', 'bs') +
      D.box(440, 44, 150, 56, 'OMD control unit', 'evaluates heads', 'cu') +
      `<path d="M590 72H636" stroke="var(--ink-2)" stroke-width="2" stroke-dasharray="6 4" fill="none" marker-end="url(#ah)"/>` +
      D.box(640, 44, 140, 56, 'Outputs', 'see below', 'ou') +
      `<line x1="20" y1="200" x2="780" y2="200" stroke="var(--ink-2)" stroke-width="1" stroke-dasharray="3 5" opacity=".5"/>` +
      D.t(40, 226, 'B · Sampling pipes to one detector', 'lb', 'start') +
      comp(260) + D.t(225, 338, 'crankcase compartments (6-cyl. example)', 'bs') + D.hs('sp', pipes + `<line x1="85" y1="240" x2="440" y2="240" stroke="${MIST}" stroke-width="4"/>`) +
      D.box(440, 212, 150, 70, 'Detector unit', 'selector · suction', 'su') + D.t(515, 298, 'one sample at a time', 'bs') +
      `<path d="M590 247H636" stroke="var(--ink-2)" stroke-width="2" stroke-dasharray="6 4" fill="none" marker-end="url(#ah)"/>` +
      D.box(640, 219, 140, 56, 'Outputs', 'see below', 'ou') +
      D.t(400, 368, 'Outputs (both types): oil mist alarm · slowdown or shutdown · detector fault alarm · display away from the engine', 'bs');
    return ETO.fig({ id: 'mol', title: 'Oil mist detection – two common layouts', w: 800, h: 380, minw: 640, svg: s,
      keys: {
        dh: ['Detector heads (A)', 'A detector mounted on each compartment measures the mist where it forms. Its openings must not block under oil splash and it must work with water vapour and condensation from the crankcase (type test, IACS UR M67 6.8–6.9).'],
        cu: ['OMD control unit', 'Compares each reading with the alarm level and with the other compartments, gives the alarms and the slowdown / shutdown outputs, and supervises the heads and cabling.'],
        sp: ['Sampling pipes (B)', 'Mist is drawn from each compartment through pipes. The time from the sample leaving the crankcase to the alarm is type-tested for the longest and shortest pipes; pipes must be laid so oil condensate cannot pool and block them (UR M67 6.7).'],
        su: ['Detector unit with selector (B)', 'A suction device draws the samples; a selector lets one measuring cell check the compartments in turn. For such sequential systems the sampling frequency and time must be as short as reasonably practicable (UR M10.20).'],
        ou: ['Outputs', 'High oil mist: alarm and slowdown (low-speed engines) or shutdown (medium / high-speed) – UR M10.8. Detector fault alarm (UR M10.15) and lens-obscured indication (UR M10.16). Readable from a safe place away from the engine (UR M10.11).'] } }); };

  // ---------- Figure 3: explosion relief valve (stepper) ----------
  const F3 = () => { const D = ETO.D;
    const mesh = Array.from({ length: 9 }, (_, i) => `<line x1="262" y1="${104 + i * 12}" x2="290" y2="${104 + i * 12}" stroke="var(--ink-2)" stroke-width="1.4"/>`).join('') +
      [266, 274, 282].map(x => `<line x1="${x}" y1="100" x2="${x}" y2="204" stroke="var(--ink-2)" stroke-width="1.2"/>`).join('');
    const spring = (x1, x2) => { const n = 8, dx = (x2 - x1) / n; let p = `M${x1} 152`; for (let i = 0; i < n; i++) p += ` L${x1 + dx * (i + .5)} ${i % 2 ? 162 : 142}`; return `<path d="${p} L${x2} 152" fill="none" stroke="var(--ink-2)" stroke-width="2"/>`; };
    const s = D.hs('dr', `<rect x="290" y="40" width="16" height="56" fill="color-mix(in srgb,var(--ink-2) 30%,var(--card))" stroke="var(--ink-2)"/><rect x="290" y="208" width="16" height="56" fill="color-mix(in srgb,var(--ink-2) 30%,var(--card))" stroke="var(--ink-2)"/>`) +
      D.t(298, 30, 'crankcase door', 'bs') + D.t(100, 152, 'crankcase', 'lb') + D.t(100, 170, '(inside)', 'bs') + D.t(620, 204, 'engine room (outside)', 'bs', 'start') +
      D.hs('fa', `<rect x="260" y="96" width="32" height="112" fill="none" stroke="var(--ink-2)" stroke-width="2"/>` + mesh) + D.t(248, 228, 'flame arrester', 'bs', 'end') +
      // stopper / cover frame
      D.hs('cv', `<path d="M420 90H470V214H420" fill="none" stroke="var(--ink-2)" stroke-width="2.4"/><line x1="470" y1="152" x2="456" y2="152" stroke="var(--ink-2)" stroke-width="4"/>`) + D.t(480, 96, 'cover / stopper', 'bs', 'start') +
      `<g data-v="cl">` + D.hs('vd', `<rect x="308" y="92" width="10" height="120" rx="2" fill="${GRN}" stroke="var(--ink-2)"/>`) + spring(318, 456) + `</g>` +
      `<g data-v="op">` + `<rect x="380" y="92" width="10" height="120" rx="2" fill="${RED}" stroke="var(--ink-2)"/>` + spring(390, 456) +
                `<path d="M330 104V60H560" stroke="${RED}" stroke-width="3" fill="none" marker-end="url(#ah)"/><path d="M330 200V250H560" stroke="${RED}" stroke-width="3" fill="none" marker-end="url(#ah)"/>` +
        `<path d="M200 152 L220 128 L234 150 L252 122 L260 170 L236 168 L220 182 Z" fill="#f97316" stroke="${RED}" stroke-width="1.6"/>` + D.t(570, 64, 'gas escapes', 'bs', 'start') + D.t(570, 254, 'no flame passes', 'bs', 'start') + `</g>` +
      `<g data-v="air"><path d="M600 152H486" stroke="#0ea5e9" stroke-width="3" fill="none" marker-end="url(#ah)"/><path d="M528 138L552 166M552 138L528 166" stroke="${RED}" stroke-width="3"/>` + D.t(610, 156, 'air blocked', 'bs', 'start') + `</g>` +
      `<g data-v="s1">${st('Normal running: the spring holds the disc shut on the door opening', 'no air in, no oil out', GRN)}</g>` +
      `<g data-v="s2">${st('Explosion: the disc opens fully at not more than 0.2 bar (UR M9.6)', 'gas escapes; the arrester stops the flame (UR M9.7)', RED)}</g>` +
      `<g data-v="s3">${st('Pressure falls: the spring snaps the disc shut again', 'self-closing – stops the inrush of air (UR M9.4)', GRN)}</g>`;
    return ETO.fig({ id: 'mrv', title: 'Crankcase explosion relief valve – closed, open, reclosed', w: 800, h: 348, minw: 640, svg: s,
      steps: [
        { t: 'Closed', d: 'The relief valve sits on the crankcase door. A lightweight spring-loaded disc closes the opening; inside it, an oil-wetted flame arrester covers the whole flow path.', show: ['cl', 's1'] },
        { t: 'Explosion', d: 'The pressure pushes the disc open against the spring – fully open at not more than 0.02 N/mm² (0.2 bar). The gas flows through the arrester, which cools the flame so it cannot pass, and the cover deflects the discharge. The disc hits the stopper, so it must be ductile (UR M9.5). Even with the valve open the pressure can keep rising for a short time – a CFD study found peaks up to about twice the opening pressure (Ivanov et al. 2023).', show: ['op', 's2'] },
        { t: 'Recloses', d: 'As the pressure falls the spring closes the disc again, so air cannot be drawn into the hot crankcase (UR M9.4). The doors themselves must be strong and fastened so an explosion does not displace them (UR M10.1).', show: ['cl', 'air', 's3'] }],
      keys: {
        dr: ['Crankcase door', 'Must withstand the expected explosion pressure and be fastened so it is not readily displaced (UR M10.1).'],
        fa: ['Flame arrester', 'Lets the gas pass to relieve pressure but prevents passage of flame (UR M9.7). Keep it clean and undamaged – follow the valve maker’s manual.'],
        vd: ['Valve disc', 'Lightweight, spring-loaded, quick-acting and self-closing (UR M9.4); made of ductile material (UR M9.5).'],
        cv: ['Cover / stopper', 'Stops the disc at full opening and deflects the discharge away from people. Shielding of this kind must be type tested with the valve (UR M9.9).'] } }); };

  // ---------- Figure 4: alarm response flowchart ----------
  const F4 = () => { const D = ETO.D;
    const ar = (pts) => `<polyline points="${pts}" fill="none" stroke="var(--ink-2)" stroke-width="2" marker-end="url(#ah)"/>`;
    const ln = (pts) => `<polyline points="${pts}" fill="none" stroke="var(--ink-2)" stroke-width="2"/>`;
    const s = D.box(290, 20, 220, 50, 'High oil mist alarm', 'from the detector', 'f1', '', 'red') +
      ar('400,70 400,88') +
      D.hs('f2', `<polygon points="400,90 520,120 400,150 280,120" fill="var(--card)" stroke="var(--ink-2)" stroke-width="2"/>`) + D.t(400,118, 'Engine type?', 'lb') + D.t(400, 134, '(rated speed)', 'bs') +
      ln('280,120 190,120') + ar('190,120 190,178') + D.t(236, 112, 'low-speed', 'bs') +
      ln('520,120 610,120') + ar('610,120 610,178') + D.t(564, 112, 'medium / high', 'bs') +
      D.box(80, 180, 220, 50, 'Alarm + slowdown', 'automatic', 'f3', '', 'red') +
      D.box(500, 180, 220, 50, 'Alarm + shutdown', 'automatic', 'f4', '', 'red') +
      ln('190,230 190,250 400,250') + ln('610,230 610,250 400,250') + D.dot(400, 250) + ar('400,250 400,268') +
      D.box(290, 270, 220, 50, 'Keep people clear', 'crankcase doors · relief valves', 'f5') + ar('400,320 400,338') +
      D.box(290, 340, 220, 50, 'Stop the engine', 'when the ship’s safety allows', 'f6') + ar('400,390 400,408') +
      D.box(290, 410, 220, 50, 'Wait until it has cooled', 'doors stay shut (UR M10.7)', 'f7') + ar('400,460 400,478') +
      D.box(290, 480, 220, 50, 'Find and fix the cause', 'inspect for the hot spot', 'f8') + ar('400,530 400,548') +
      D.box(290, 550, 220, 50, 'Test the OMD, then restart', 'after the cause is cleared', 'f9', '', 'grn') +
      `<rect x="560" y="340" width="220" height="190" rx="10" fill="none" stroke="var(--ink-2)" stroke-width="1.4" stroke-dasharray="6 5"/>` + D.t(670, 360, 'separate: detector fault', 'bs') +
      D.box(575, 372, 190, 50, 'OMD fault / lens alarm', 'UR M10.15 · M10.16', 'g1', '', 'red') + ar('670,422 670,448') +
      D.box(575, 450, 190, 56, 'Protection reduced', 'repair · extra watch', 'g2') +
      D.t(400, 626, 'Actions after the automatic response are general practice – your SMS and the engine maker’s instructions govern', 'bs');
    return ETO.fig({ id: 'mof', title: 'Oil mist alarm – what happens and what to do', w: 800, h: 640, minw: 600, svg: s,
      keys: {
        f1: ['High oil mist alarm', 'The detector’s alarm level is not more than 5 % of the LEL (≈ 2.5 mg/l, UR M67). The alarm must be readable from a safe place away from the engine (UR M10.11).'],
        f2: ['Engine type', 'IACS UR M10.8: low-speed = rated speed below 300 rpm; medium-speed = 300 to below 1400 rpm; high-speed = 1400 rpm and above. Applies to engines of 2250 kW and above or with cylinder bore over 300 mm.'],
        f3: ['Low-speed engine', 'Oil mist detection (or bearing temperature monitors / equivalent) gives alarm and slowdown (UR M10.8, MSC.1/Circ.1345). The slowdown may be overridable from the bridge – the consequences of override must be documented (MSC.1/Circ.1345).'],
        f4: ['Medium / high-speed engine', 'Oil mist detection is part of the automatic shut-off arrangements (SOLAS II-1/27.5 as interpreted in MSC.1/Circ.1345; UR M10.8).'],
        f5: ['Keep people clear', 'An explosion can still follow; relief valves discharge hot gas and flame-stopped products outwards. Keep people away from the engine sides and relief valves. (General practice.)'],
        f6: ['Stop the engine', 'After a slowdown, the engine is normally stopped as soon as navigation allows – the master / bridge decides. (General practice; follow the SMS.)'],
        f7: ['Wait until cooled', 'IACS UR M10.7 requires a warning notice: when overheating is suspected, crankcase doors or sight holes must not be opened before a reasonable time to cool after stopping. Opening early lets air in onto the hot spot.'],
        f8: ['Find the cause', 'Check bearings, crosshead guides, piston rod stuffing box (blow-by), lube oil supply and temperatures. A false alarm is only accepted once proven. (General practice.)'],
        f9: ['Test and restart', 'Prove the detector works (test per its maker’s manual, UR M10.13) before running again; restart with the chief engineer’s approval. (General practice.)'],
        g1: ['Detector fault alarm', 'Required for foreseeable functional failures (UR M10.15) and when lenses are so obscured that readings are unreliable (UR M10.16).'],
        g2: ['Protection reduced', 'While the OMD is faulty the engine is not protected against mist build-up: repair it promptly and follow the SMS for any extra monitoring. (General practice.)'] } }); };

  const S = [
    ['why', '💥', 'Why crankcase explosions', () =>
      `<p>A crankcase explosion is caused by ignition of oil mist, itself created by a hot spot that evaporated lube oil which then condensed into a mist (Wärtsilä). Its consequences can be severe – death and serious injury, and extensive engine damage. Oil mist detection is the prime protection; explosion relief valves are the main means of limiting the effects (Wärtsilä). Part of the <b>Diesel Engines</b> group – see ${A('mesafety.html', 'Engine Safety & Alarm System')} for the slowdowns and shutdowns.</p>` +
      F1() +
      TB(['Value', 'Figure', 'Source'], [
        ['Lower explosive limit (LEL) of oil mist', '≈ 50 mg/l (≈ 4.1 % weight of oil in air)', 'IACS UR M67 6.3'],
        ['OMD alarm level', 'not more than 5 % of LEL ≈ 2.5 mg/l', 'IACS UR M67 6.4'],
        ['Relief valve fully open', 'not more than 0.02 N/mm² (0.2 bar)', 'IACS UR M9.6'],
        ['Hot surface able to ignite mist', 'above about 300–400 °C', 'Ivanov et al. 2023 (JMSE)'],
        ['Max. vacuum if mist is extracted', '2.5 mbar', 'IACS UR M10.5.2']]) +
      L([
        'Possible ignition sources: a hot spot from poor lubrication (bearings, rubbing parts), hot combustion gas past the piston rings or a faulty stuffing box, and electrostatic discharge (Ivanov et al. 2023).',
        'Air is the other half of the problem: crankcase ventilation that lets outside air flow in is in principle not permitted (except dual-fuel engines under UR M59), vent pipes are kept as small as practicable, and each engine’s vent and drain pipes are independent of other engines (UR M10.5).',
        'Lube oil drain pipes from the sump to the drain tank end below the oil level (UR M10.6), so they cannot act as an air path or carry flame between spaces.']) + NOTE
    ],
    ['omd', '🔎', 'OMD types & how they work', () =>
      F2() +
      TB(['', 'A · Detector on each compartment', 'B · Sampling pipes to one detector'], [
        ['Where it measures', 'In or at each compartment', 'In a central unit; samples are drawn through pipes'],
        ['Speed', 'Continuous for every compartment', 'One compartment at a time – the cycle must be as short as reasonably practicable (UR M10.20)'],
        ['Delay', 'None from piping', 'Pipe transport time – type tested for the longest and shortest pipes (UR M67 6.7)'],
        ['Typical problems', 'Oil splash and condensation on the optics (UR M67 6.8–6.9)', 'Condensate pooling and blocking pipes, leaks, suction faults (UR M67 6.7)']]) +
      L([
        'Measuring principle: the detector shines light through the sample and measures how much is blocked (obscuration) or scattered by the oil droplets (light scattering); it is type tested to read the concentration in mg/l (IACS UR M67 6.3, 6.6).',
        'Oil mist detectors must be of a type approved by class and type tested to IACS UR M67 (power failure, vibration, EMC, dry and damp heat, insulation …).',
        'When required: low-speed engines of 2250 kW and above or bore over 300 mm need OMD (or bearing temperature monitors or equivalent) for alarm and slowdown; medium- and high-speed engines of the same size for alarm and automatic shut-off (UR M10.8).',
        'Each engine has its own independent arrangement and a dedicated alarm; readings and alarms can be read from a safe place away from the engine (UR M10.11, M10.12).',
        'The detector must alarm on its own foreseeable failures and when its lenses are dirty enough to make readings unreliable (UR M10.15, M10.16).',
        'The engine and detector makers’ instructions give the sample point locations, with a study justifying them, plus the maintenance and test manual – a copy must be on board (UR M10.9, M10.10).',
        'Some detectors also compare each compartment with the average of the others (a deviation alarm) – check your maker’s manual for what your unit does.']) +
      GP.replace('this list', 'the last point of this list') + NOTE
    ],
    ['relief', '🛡️', 'Explosion relief & other protection', () =>
      F3() +
      TB(['Rule (IACS UR M9 / M10)', 'Requirement'], [
        ['When required', 'Engines with cylinder bore ≥ 200 mm or crankcase volume ≥ 0.6 m³ (M9.1)'],
        ['How many', 'Bore ≤ 250 mm: one valve near each end, plus one near the middle over eight crankthrows · 250–300 mm: one at each alternate crankthrow, minimum two · > 300 mm: one at each main crankthrow (M9.1.1–M9.1.3)'],
        ['Size', 'Each valve ≥ 45 cm² free area; together ≥ 115 cm² per m³ of crankcase gross volume (M9.2, M9.3)'],
        ['Opening', 'Quick-acting, self-closing, fully open at ≤ 0.2 bar (M9.4, M9.6)'],
        ['Flame', 'Flame arrester that lets the flow through but stops flame (M9.7)'],
        ['Other spaces', 'Extra valves on separate spaces such as camshaft gear / chain cases above 0.6 m³, and on scavenge spaces open to the cylinders (M10.2, M10.3)'],
        ['On board', 'Maker’s installation and maintenance manual for the valve; marking includes the approved installation orientation (M9.11, M9.13)']]) +
      '<p class="muted">Example of the area rule (derived): a crankcase of 8 m³ gross volume needs at least 8 × 115 = 920 cm² of total free relief area.</p>' +
      H('Other protection') + L([
        'Bearing temperature monitoring – engine bearing temperature monitors or equivalent devices can be used instead of, or with, oil mist detection, if type approved for that purpose (UR M10.8). Where other methods are used to prevent mist build-up – bearing or oil splash temperature, crankcase pressure monitoring, recirculation – the details go to class for consideration (UR M10.21).',
        'Inert gas injection into the crankcase may be proposed to minimise an explosion; arrangements are considered by class case by case (UR M10.22).',
        'Warning notice at the control stand or on the crankcase doors: do not open doors or sight holes until the engine has had time to cool when overheating is suspected (UR M10.7).',
        'Strong, well-fastened crankcase doors (UR M10.1).']) +
      L(['IACS issued a revised UR M10 in 2024 (for example on crankcase relief, gas engines and bearing monitors) – check the edition your class applies to your ship.']) + NOTE
    ],
    ['response', '🚨', 'Alarm response & testing', () =>
      F4() +
      H('Testing the detector') + L([
        'OMD systems must be testable on the test bed and on board, with the engine stopped and running at normal conditions, using test procedures acceptable to class (UR M10.13); the installed system is tested on the test bed and on board to show it works (UR M10.19).',
        'Use the maker’s test method – typically a test function in the control unit and / or a test medium (smoke or test gas) applied to a head or sample point – and check that the alarm reaches the alarm system and, where agreed, that the slowdown / shutdown output operates.',
        'Agree any test with the engineer on watch and the bridge: a real slowdown or shutdown output must be blocked or prepared as the SMS requires.',
        'Clean lenses and filters, check sample pipes, fans or air supplies and heater functions at the maker’s intervals; record readings (zero / reference values) so drift is noticed.',
        'After work on a detector head or cable, check its address / compartment number – an alarm must point to the right compartment.']) +
      GP.replace('this list', 'the last four points of this list') +
      H('Related guides') + L([
        A('mesafety.html', 'Engine Safety & Alarm System') + ' – slowdowns, shutdowns and override.',
        A('mesensors.html', 'Engine Sensors & Instrumentation') + ' – bearing and oil temperature sensors.',
        A('dieselbasics.html', 'Diesel Engine Basics') + ' – crankcase, bearings and lube oil system.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () => '<p>Public sources used to check the facts in this guide. Links open the publisher’s own page in a new tab; pages can move or change. The engine maker’s manuals and class rules always come first.</p><ol class="srcs">' +
      [['https://www.turkloydu.org/pdf-files/iacs-karar-ve-csr-degisimleri/iacs-es-gereklilikleri/UR_M10.pdf', 'IACS UR M10 (Rev.4, 2013) – Protection of internal combustion engines against crankcase explosions (copy published by Türk Loydu). Current revision: Rev.5 (Nov 2024, applies from 1 Jan 2026) – adds requirements for engines burning gas and low-flashpoint fuels; check your class society’s current text'],
        ['https://www.classnk.or.jp/hp/en/info_service/iacs_ur_and_ui/index.aspx', 'ClassNK – IACS Unified Requirements and Interpretations: current revisions and texts (UR M10 Rev.5)'],
        ['https://turkloydu.org/pdf-files/turk-loydu-kurallari/Requirements/TL-R-M-JAN%202023.pdf', 'Türk Loydu Requirements M (Jan 2023) – TL-R M9 relief valves and TL-R M67 OMD type testing, numbered as the IACS URs'],
        ['https://www.traficom.fi/files/media/regulation/22629-MSC_1-Circ_1345_-_Tulkinta_SOLAS_II-1_27_5.pdf', 'IMO MSC.1/Circ.1345 (2010) – Unified interpretation of SOLAS II-1/27.5 (OMD and shut-off arrangements; Traficom copy)'],
        ['https://www.wartsila.com/encyclopedia/term/crankcase-explosion', 'Wärtsilä Encyclopedia of Marine and Energy Technology – Crankcase explosion'],
        ['https://www.mdpi.com/2077-1312/12/1/82', 'Ivanov, Frolov, Semenov, Belotserkovskaya (2023) – Crankcase Explosions in Marine Diesel Engines: unvented and vented explosions of lubricating oil mist, J. Mar. Sci. Eng. 12(1) 82'],
        ['https://www.marinelink.com/news/iacs-updates-unified-requirement-519775', 'MarineLink – IACS updates Unified Requirement on crankcase explosions (2024 revision of UR M10)']]
        .map(([u, t]) => `<li><a href="${u}" target="_blank" rel="noopener">${esc(t)} ↗</a></li>`).join('') +
      '</ol>'
    ]
  ];
  ETO.page({
    title: 'Oil Mist Detection & Crankcase Safety (Guide)', icon: '💥', accent: '#92400e',
    subtitle: 'How crankcase explosions start, oil mist detector types, explosion relief valves and other protection, and what to do on an oil mist alarm.',
    refs: ['IACS UR M9 · M10 · M67', 'SOLAS II-1/27.5 · MSC.1/Circ.1345', 'Wärtsilä', 'J. Mar. Sci. Eng. 2023'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
