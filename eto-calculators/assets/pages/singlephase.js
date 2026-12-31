(function () {
  const { heading: H, stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const OL = a => `<ol class="steps">${a.map(x => `<li>${x}</li>`).join('')}</ol>`;
  const U = {
    abb: 'https://library.e.abb.com/public/320a92e9e5cda07ec1257b130056f211/General%20Purpose%20Motors%20Single%20Phase%20GB%20092003.pdf',
    msu: 'https://www.maec.msu.edu/application/files/1116/4555/7425/Tech_Note_313_Single_Phase_Motors.pdf',
    com: 'https://www.comarcond.com/wp-content/uploads/2021/12/MOTOR-CAPACITORS.pdf',
    fra: 'https://www.geotechenv.com/Manuals/Franklin_AIM/Electric_Submersible_Motors_AIM.pdf',
    icp: 'https://www.shareddocs.com/hvac/docs/1009/Public/0B/SM10-13.pdf',
    ept: 'https://assets.danfoss.com/documents/28811/AN000086435240en-000201.pdf',
    lst: 'https://assets.danfoss.com/documents/latest/92394/AD000086436515en-000401.pdf',
    eat: 'https://es-assets.eaton.com/DRIVES/POWERXL/01_APPLICATION_NOTE/English/DC1/AP040037EN_DC1_Operating_single_phase_motors.pdf',
    wca: 'https://static.weg.net/medias/downloadcenter/hfa/h11/WEG-safety-application-and-maintenance-manual-for-ac-capacitors-1024-installation-guide-english.pdf',
    wmo: 'https://static.weg.net/medias/downloadcenter/hac/h39/WEG-WMO-safe-area-india-16267648-manual-en.pdf',
    mds: 'https://www.machinedesign.com/motors-drives/article/21834664/single-phase-electric-motors-characteristics-applications',
    lov: 'https://academy.lovatoelectric.com/faq-items/is-it-possible-to-use-the-motor-protection-circuit-breakers-to-protect-single-phase-motors/?lang=en',
    atk: 'https://www.atek.de/en/capacitor-motor-calculation-this-is-how-you-dimension-the-right-capacitor/'
  };
  const X = (k, t) => `<a href="${U[k]}" target="_blank" rel="noopener">${t}</a>`, SO = '(<b>search only</b>)';
  const AB = p => `${X('abb', 'ABB')}, p. ${p}`;
  const SRC = [
    ['ABB – General purpose motors, single phase section, catalogue GB 09-2003: motor types, wiring, start relay, reversing, no load (p. 192–193), data tables (p. 199–201)', U.abb],
    ['Michigan State University – Electrical Tech Note 313, Single-Phase Induction Motor Types (2010): types, switch speed, shaded pole, reversing', U.msu],
    ['COMAR Condensatori – Motor Capacitors, catalogue rev. 3 (10/2021): capacitor values, tolerance, duty of start capacitors, three-phase motor on one phase', U.com],
    ['Franklin Electric – AIM Manual, 60 Hz submersible systems: voltage relay (p. 12), finding the leads (p. 30), current checks (p. 31), resistance values (p. 32, 39–40)', U.fra],
    ['Small packaged air conditioners – Service Manual SM10-13: capacitor check, PTC (p. 9–10), compressor terminals C, S, R (p. 15–16)', U.icp],
    ['Danfoss – ePTC product description, 08.2005: how a PTC start device works', U.ept],
    ['Danfoss – R600a hermetic compressors, LST start devices: cooling time, pressure, safety with R600a', U.lst],
    ['Eaton – application note AP040037EN (2015): single-phase motors on a variable frequency drive', U.eat],
    ['WEG – Safety, application and maintenance manual for AC capacitors: discharge, safety class, mounting', U.wca],
    ['WEG – installation manual for low voltage motors, 16267648: capacitors after storage', U.wmo],
    ['Machine Design – Single-phase electric motors, characteristics and applications. Search only', U.mds],
    ['Lovato Electric – motor protection breakers on single-phase motors. Search only', U.lov],
    ['ATEK – sizing the capacitor for a three-phase motor on one phase. Search only', U.atk]];
  const NOTE = '<p>General guidance for the ETO. Numbers come from the documents in the last section. What has no source is common practice. <b>The rating plate and the manual of your own motor govern.</b></p>';
  const GR = '#16a34a', RD = '#dc2626', CU = '#b87333', BL = '#0284c7';

  // ---------- drawing parts ----------
  const P = p => p ? ` data-p="${p}"` : '';
  const coil = (x, y, p = '', n = 4, r = 9) => `<path class="w"${P(p)} d="M${x} ${y}${` a${r} ${r} 0 0 1 0 ${2 * r}`.repeat(n)}"/>`; // vertical, length 2·r·n
  const coilH = (x, y, p = '', n = 4, r = 9) => `<path class="w"${P(p)} d="M${x} ${y}${` a${r} ${r} 0 0 1 ${2 * r} 0`.repeat(n)}"/>`;
  const cap = (x, y, p = '') => `<path class="w"${P(p)} d="M${x - 14} ${y}h28M${x - 14} ${y + 10}h28" style="stroke-width:3.4"/>`; // plates, 10 high
  const swi = (x, y1, y2, b) => `<g class="brk" data-b="${b}"><line class="bc" data-p="s" x1="${x}" y1="${y2}" x2="${x}" y2="${y1}"/><line class="bo" x1="${x}" y1="${y2}" x2="${x - 17}" y2="${y1 + 3}"/></g><circle cx="${x}" cy="${y1}" r="3" fill="currentColor"/><circle cx="${x}" cy="${y2}" r="3" fill="currentColor"/>`;
  const term = (x, y) => `<circle cx="${x}" cy="${y}" r="5" fill="var(--card)" stroke="var(--ink-2)" stroke-width="2"/>`;
  const rotor = (x, y, r = 30) => { const D = ETO.D; return D.hs('ro', `<circle cx="${x}" cy="${y}" r="${r}" fill="color-mix(in srgb,var(--mut) 16%,var(--card))" stroke="var(--ink-2)" stroke-width="1.8"/>` + Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<circle cx="${(x + (r - 6) * Math.cos(a)).toFixed(1)}" cy="${(y + (r - 6) * Math.sin(a)).toFixed(1)}" r="2.6" fill="${CU}"/>`; }).join('') + D.t(x, y + 4, 'rotor', 'bs')); };
  const K = {
    ma: ['Main winding', 'Also called run winding. Thick wire, low resistance. It carries current all the time the motor runs.'],
    st: ['Start winding', 'Also called auxiliary winding. It sits at 90 electrical degrees to the main winding. Thinner wire, usually higher resistance.'],
    sw: ['Start switch', 'Closed when the motor stands still. It opens at about 80 % of full speed. This can be a centrifugal switch on the shaft or a relay.'],
    cs: ['Start capacitor', 'Large value, electrolytic, made for a few seconds only. If it stays connected it gets hot and bursts.'],
    cr: ['Run capacitor', 'Small value, plastic film, made to stay connected all the time.'],
    ro: ['Rotor', 'Squirrel cage, the same as in a three-phase motor. No connection to the supply.'],
    su: ['Supply', 'One phase, two wires. On many ships both wires are live to the hull. Isolate and test both.']
  };

  // ---------- 1 field ----------
  const F0 = () => { const D = ETO.D;
    const st = (x, two) => `<circle cx="${x}" cy="130" r="92" fill="color-mix(in srgb,var(--mut) 12%,var(--card))" stroke="var(--ink-2)" stroke-width="1.8"/><circle cx="${x}" cy="130" r="62" fill="var(--card)" stroke="var(--ink-2)" stroke-width="1.4"/>` +
      D.hs('ma', `<rect x="${x - 13}" y="42" width="26" height="22" rx="4" fill="${CU}"/><rect x="${x - 13}" y="196" width="26" height="22" rx="4" fill="${CU}"/>`) +
      (two ? D.hs('st', `<rect x="${x - 88}" y="117" width="22" height="26" rx="4" fill="${BL}"/><rect x="${x + 66}" y="117" width="22" height="26" rx="4" fill="${BL}"/>`) : '');
    const arr = (x, dx, dy, v) => `<g data-v="${v}"><line x1="${x - dx * 40}" y1="${130 - dy * 40}" x2="${x + dx * 46}" y2="${130 + dy * 46}" stroke="${GR}" stroke-width="7" marker-end="url(#spa)"/></g>`;
    const nul = (x, v) => `<g data-v="${v}">` + D.t(x, 135, 'no field', 'lb') + '</g>';
    const s = `<defs><marker id="spa" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="3.4" markerHeight="3.4" orient="auto"><path d="M0 0L10 5L0 10z" fill="${GR}"/></marker></defs>` +
      st(115, 0) + st(345, 1) + arr(115, 0, -1, 'a') + nul(115, 'b') + arr(115, 0, 1, 'c') + nul(115, 'd') + arr(345, 0, -1, 'a') + arr(345, 1, 0, 'b') + arr(345, 0, 1, 'c') + arr(345, -1, 0, 'd') +
      D.t(115, 248, 'Main winding only', 'lb') + D.t(115, 266, 'the field goes up and down', 'bs') + D.t(345, 248, 'Main + start winding', 'lb') + D.t(345, 266, 'the field turns', 'bs');
    return ETO.fig({ id: 'spf', title: 'Why one winding is not enough', w: 460, h: 276, minw: 330, svg: s, keys: { ma: K.ma, st: ['Start winding', 'It sits at 90 electrical degrees to the main winding. Its current must come earlier than the main current. That is the whole trick.'] },
      steps: [
        { t: 'Main current at its highest', d: 'Both fields point up.', show: ['a'] },
        { t: 'A quarter of a cycle later', d: 'The main current is zero. On the left there is no field. On the right the start winding now makes a field, to the side.', show: ['b'] },
        { t: 'Half a cycle', d: 'The main current flows the other way. Both fields point down.', show: ['c'] },
        { t: 'Three quarters', d: 'Again no field on the left. On the right the field points to the other side: it has turned in a circle, and the rotor follows it. (Shown for a perfect 90° shift. A real motor turns less smoothly.)', show: ['d'] }] }); };

  // ---------- 2 circuits ----------
  // o: sw start switch, cs start capacitor, cr run capacitor
  const CIRC = (id, title, o, steps) => { const D = ETO.D, a = 300, both = o.cs && o.cr, xr = both ? 372 : a, only = o.cr && !o.cs;
    const s = D.w('46,40 150,40', 'l') + D.w(`150,40 ${xr},40`, 'l') + D.w('46,270 150,270', 'l') + D.w(`150,270 ${a},270`, 'l') + D.hs('su', term(40, 40) + term(40, 270) + `<rect class="hit" x="22" y="24" width="36" height="260"/>`) + D.t(40, 24, 'L1', 'lb') + D.t(40, 294, 'L2', 'lb') + D.t(40, 160, '230 V', 'bs') +
      D.dot(150, 40) + D.dot(150, 270) + D.w('150,40 150,169', 'm') + D.hs('ma', coil(150, 169, 'm') + `<rect class="hit" x="138" y="166" width="24" height="78"/>`) + D.w('150,241 150,270', 'm') + D.t(134, 201, 'main', 'lb', 'end') + D.t(134, 217, 'winding', 'lb', 'end') +
      rotor(225, 205) +
      D.hs('st', coil(a, 169, only ? 'l' : both ? 'r' : 's') + `<rect class="hit" x="288" y="166" width="24" height="78"/>`) + D.w(`${a},241 ${a},270`, only ? 'l' : both ? 'r' : 's') + D.t(318, 201, 'start', 'lb', 'start') + D.t(318, 217, 'winding', 'lb', 'start') +
      (o.sw ? D.w(`${a},40 ${a},58`, 'l') + (both ? D.dot(a, 40) : '') + D.hs('sw', swi(a, 58, 82, 'sw') + `<rect class="hit" x="276" y="52" width="36" height="36"/>`) + D.t(a - 22, 74, 'start switch', 'lb', 'end') : '') +
      (o.cs ? D.w(`${a},82 ${a},108`, 's') + D.hs('cs', cap(a, 108, 's') + `<rect class="hit" x="282" y="100" width="36" height="26"/>`) + D.w(`${a},118 ${a},${both ? 146 : 169}`, 's') + D.t(a - 22, 112, 'start', 'lb', 'end') + D.t(a - 22, 128, 'capacitor', 'lb', 'end') : o.sw ? D.w(`${a},82 ${a},169`, 's') : '') +
      (both ? D.w(`${xr},40 ${xr},90`, 'r') + D.hs('cr', cap(xr, 90, 'r') + `<rect class="hit" x="354" y="82" width="36" height="26"/>`) + D.w(`${xr},100 ${xr},146 ${a},146 ${a},169`, 'r') + D.dot(a, 146) + D.t(xr + 20, 92, 'run', 'lb', 'start') + D.t(xr + 20, 108, 'capacitor', 'lb', 'start') : '') +
      (only ? D.w(`${a},40 ${a},98`, 'l') + D.hs('cr', cap(a, 98, 'l') + `<rect class="hit" x="282" y="90" width="36" height="26"/>`) + D.w(`${a},108 ${a},169`, 'l') + D.t(a + 20, 100, 'run', 'lb', 'start') + D.t(a + 20, 116, 'capacitor', 'lb', 'start') : '');
    const keys = { su: K.su, ma: K.ma, st: K.st, ro: K.ro }; if (o.sw) keys.sw = K.sw; if (o.cs) keys.cs = K.cs; if (o.cr) keys.cr = K.cr;
    return ETO.fig({ id, title, w: 460, h: 306, minw: 330, svg: s, keys, steps }); };
  const F1 = () => CIRC('sp1', 'Split-phase motor (no capacitor)', { sw: 1 }, [
    { t: 'Start', d: 'Switch closed. Both windings are live. The start winding has more resistance, so its current comes a little earlier.', live: ['l', 'm', 's'] },
    { t: 'Run', d: 'At about 80 % speed the switch opens. Only the main winding stays live.', live: ['l', 'm'], open: ['sw'] }]);
  const F2 = () => CIRC('sp2', 'Capacitor-start motor', { sw: 1, cs: 1 }, [
    { t: 'Start', d: 'Switch closed. The start capacitor moves the start current further ahead. This gives much more torque.', live: ['l', 'm', 's'] },
    { t: 'Run', d: 'At about 80 % speed the switch opens. Capacitor and start winding are off.', live: ['l', 'm'], open: ['sw'] }]);
  const F3 = () => CIRC('sp3', 'Capacitor-run motor (PSC)', { cr: 1 });
  const F4 = () => CIRC('sp4', 'Capacitor-start and capacitor-run motor', { sw: 1, cs: 1, cr: 1 }, [
    { t: 'Start', d: 'Both capacitors are connected, side by side. Their values add. High torque.', live: ['l', 'm', 's', 'r'] },
    { t: 'Run', d: 'The switch takes out only the start capacitor. Run capacitor and start winding stay live all the time.', live: ['l', 'm', 'r'], open: ['sw'] }]);
  const F5 = () => { const D = ETO.D, FE = 'color-mix(in srgb,var(--mut) 30%,var(--card))';
    const slot = (x, y) => `<rect x="${x}" y="${y}" width="6" height="22" rx="2" fill="var(--card)" stroke="var(--ink-2)" stroke-width="1"/>`;
    const s = D.hs('co', `<path d="M110 40H400V240H110ZM170 88V192H260V88Z" fill-rule="evenodd" fill="${FE}" stroke="var(--ink-2)" stroke-width="1.8"/><rect x="259" y="134" width="28" height="12" fill="var(--field,var(--card))"/><rect x="373" y="134" width="28" height="12" fill="var(--field,var(--card))"/><path d="M260 134H285M260 146H285M375 134H400M375 146H400" stroke="var(--ink-2)" stroke-width="1.4"/>`) +
      `<circle cx="330" cy="140" r="46" fill="var(--card)" stroke="var(--ink-2)" stroke-width="1.6"/>` + rotor(330, 140, 40) +
      `<path class="ar" d="M311 126A23 23 0 0 1 349 126" style="stroke-width:2.6;color:var(--ink-2)" marker-end="url(#ah)"/>` +
      D.hs('ma', `<rect x="96" y="100" width="88" height="80" rx="5" fill="${CU}"/>` + [112, 124, 136, 148, 160, 172].map(y => `<path d="M96 ${y - 4}H184" stroke="#7a4a1d" stroke-width="1.6"/>`).join('')) +
      D.w('46,112 96,112') + D.w('46,168 96,168') + D.hs('su', term(40, 112) + term(40, 168) + `<rect class="hit" x="24" y="100" width="32" height="80"/>`) + D.t(40, 98, 'L1', 'lb') + D.t(40, 192, 'L2', 'lb') +
      slot(352, 72) + slot(302, 186) + D.hs('sh', `<rect x="354" y="78" width="51" height="10" rx="4" fill="${CU}" stroke="#7a4a1d"/><rect x="255" y="192" width="51" height="10" rx="4" fill="${CU}" stroke="#7a4a1d"/><rect class="hit" x="350" y="66" width="58" height="32"/><rect class="hit" x="252" y="182" width="58" height="32"/>`) +
      `<path d="M406 82L428 72" stroke="var(--mut)" stroke-width="1.4"/>` + D.t(432, 68, 'copper', 'lb', 'start') + D.t(432, 84, 'ring', 'lb', 'start') + D.t(140, 204, 'one coil', 'lb') + D.t(424, 214, 'iron core', 'lb', 'start') + `<path d="M394 210H420" stroke="var(--mut)" stroke-width="1.4"/>`;
    return ETO.fig({ id: 'sp5', title: 'Shaded-pole motor (simple view)', w: 500, h: 260, minw: 340, svg: s, keys: { su: K.su, ma: ['Coil', 'The only winding. No switch, no capacitor, no start winding.'], ro: K.ro, co: ['Iron core', 'Carries the field of the coil to the rotor.'],
      sh: ['Copper ring (shading ring)', 'A closed ring around a part of the pole. A current flows in it and holds the field back there. So the field moves across the pole towards the ring, and the rotor follows in this direction.'] } }); };
  const F6 = () => { const D = ETO.D;
    const s = D.w('46,130 78,130') + D.hs('su', term(40, 130) + term(420, 130) + `<rect class="hit" x="24" y="114" width="32" height="32"/><rect class="hit" x="404" y="114" width="32" height="32"/>`) + D.t(40, 114, 'L1', 'lb') + D.t(420, 114, 'L2', 'lb') +
      D.hs('fi', coilH(78, 130, '', 3) + coilH(328, 130, '', 3) + `<rect class="hit" x="76" y="116" width="58" height="22"/><rect class="hit" x="326" y="116" width="58" height="22"/>`) + D.w('132,130 172,130') + D.w('288,130 328,130') + D.w('382,130 414,130') +
      D.hs('ar', `<circle cx="230" cy="130" r="44" fill="color-mix(in srgb,var(--mut) 16%,var(--card))" stroke="var(--ink-2)" stroke-width="1.8"/>` + D.t(230, 128, 'armature', 'lb') + D.t(230, 144, 'turns', 'bs')) +
      D.hs('br', `<rect x="172" y="120" width="14" height="20" fill="#3b4252" stroke="#0b0f17"/><rect x="274" y="120" width="14" height="20" fill="#3b4252" stroke="#0b0f17"/>`) + D.t(105, 158, 'field coil', 'bs') + D.t(355, 158, 'field coil', 'bs') + D.t(230, 196, 'brushes on a commutator', 'bs') + `<path d="M190 184L180 144M270 184L280 144" stroke="var(--mut)" stroke-width="1.3" fill="none"/>`;
    return ETO.fig({ id: 'sp6', title: 'Universal motor (AC or DC)', w: 460, h: 212, minw: 330, svg: s, keys: { su: K.su, fi: ['Field coils', 'In series with the armature. The same current flows through all parts.'], ar: ['Armature', 'The turning part with windings, as in a DC motor.'], br: ['Brushes', 'Carbon. They wear, spark a little and need care.'] } }); };

  // ---------- 3 curves ----------
  const F7 = () => { const D = ETO.D, x0 = 60, y0 = 250, sx = 3.6, sy = 74, p = (n, t) => `${(x0 + n * sx).toFixed(1)},${(y0 - t * sy).toFixed(1)}`;
    const pl = (pts, c, x = '') => `<polyline points="${pts.map(q => p(q[0], q[1])).join(' ')}" fill="none" stroke="${c}" stroke-width="3" stroke-linejoin="round" ${x}/>`;
    const end = [[82, 1.8], [86, 1.7], [90, 1.42], [94, 1], [97, 0.55], [100, 0]], psc = [[0, 0.45], [15, 0.5], [30, 0.65], [45, 0.88], [60, 1.2], [70, 1.45], [78, 1.66], [82, 1.7], [86, 1.6], [90, 1.36], [94, 1], [97, 0.55], [100, 0]];
    const s = `<path d="M${x0} 30V${y0}H436" fill="none" stroke="var(--ink-2)" stroke-width="1.8"/>` + [0, 1, 2].map(t => D.t(x0 - 8, y0 - t * sy + 4, t, 'bs', 'end') + `<path d="M${x0 - 4} ${y0 - t * sy}h4" stroke="var(--ink-2)" stroke-width="1.6"/>`).join('') + [0, 50, 100].map(n => D.t(x0 + n * sx, y0 + 18, n + ' %', 'bs') + `<path d="M${x0 + n * sx} ${y0}v4" stroke="var(--ink-2)" stroke-width="1.6"/>`).join('') +
      D.t(16, 20, 'Torque (1 = full load torque)', 'bs', 'start') + D.t(x0 + 180, y0 + 36, 'Speed', 'bs') +
      D.hs('l1', pl([[0, 1], [100, 1]], 'var(--mut)', 'stroke-dasharray="7 5"') + `<rect class="hit" x="${x0}" y="${y0 - sy - 7}" width="360" height="14"/>`) + D.hs('l2', pl([[0, 0.12], [10, 0.05], [30, 0.1], [50, 0.27], [70, 0.52], [85, 0.79], [94, 1]], 'var(--mut)', 'stroke-dasharray="2 5"')) +
      D.hs('c2', pl([[0, 2], [20, 2.12], [45, 2.32], [65, 2.48], [80, 2.55], [82, 2.5], [82, 1.8]], GR) + pl(end, GR)) + D.hs('c1', pl(psc, BL)) + D.hs('c0', pl([[0, 0], [15, 0.13], [30, 0.28], [45, 0.5], [60, 0.85], [70, 1.12], [78, 1.32], [82, 1.35], [87, 1.25], [92, 0.95], [96, 0.5], [99, 0]], RD, 'stroke-width="2"')) +
      D.t(66, 169, 'load: compressor', 'bs', 'start') + D.t(322, 228, 'load: fan', 'bs', 'start') + [[GR, 'start + run capacitor'], [BL, 'run capacitor only'], [RD, 'main winding only']].map(([c, n], i) => `<path d="M${60 + (i % 2) * 190} ${308 + (i >> 1) * 22}h26" stroke="${c}" stroke-width="3.4"/>` + D.t(94 + (i % 2) * 190, 312 + (i >> 1) * 22, n, 'lb', 'start')).join('') + D.t(366, 100, 'switch opens', 'bs', 'start') + `<path d="M364 96L357 93" stroke="var(--mut)" stroke-width="1.3"/>`;
    return ETO.fig({ id: 'sp7', title: 'Torque and speed of a 0.75 kW, 4-pole motor', w: 460, h: 344, minw: 330, svg: s, keys: {
      c2: ['Start and run capacitor (green)', 'Start torque 2.0, highest 1.8 with the run capacitor alone. It starts almost any load.'], c1: ['Run capacitor only (blue)', 'Start torque 0.45, highest 1.7. It cannot start the compressor line at 1.0, but it starts a fan easily.'],
      c0: ['Main winding only (red)', 'Start torque zero: the motor hums and stands still. If you turn it, it runs. This is what you get when the start circuit is open.'],
      l1: ['Load: compressor', 'Example line. It needs full torque from the first turn.'], l2: ['Load: fan', 'Example line. A fan needs almost nothing at low speed.'] } }); };

  // ---------- 4 voltage relay ----------
  const F8 = () => { const D = ETO.D;
    const s = D.w('46,40 130,40', 'l') + D.w('130,40 250,40', 'l') + D.w('46,270 130,270', 'l') + D.w('130,270 370,270', 'l') + D.hs('su', term(40, 40) + term(40, 270)) + D.t(40, 24, 'L1', 'lb') + D.t(40, 294, 'L2', 'lb') + D.dot(130, 40) + D.dot(130, 270) + D.w('130,40 130,169', 'l') + D.hs('ma', coil(130, 169, 'l') + `<rect class="hit" x="118" y="166" width="24" height="78"/>`) + D.w('130,241 130,270', 'l') + D.t(114, 209, 'main', 'lb', 'end') +
      D.w('250,40 250,56', 'l') + D.hs('cs', cap(250, 56, 's') + `<rect class="hit" x="232" y="48" width="36" height="26"/>`) + D.w('250,66 250,92', 's') + D.hs('sw', swi(250, 92, 118, 'sw') + `<rect class="hit" x="226" y="86" width="36" height="38"/>`) + D.w('250,118 250,146', 's') + D.dot(250, 146) + D.t(228, 60, 'start', 'lb', 'end') + D.t(228, 76, 'capacitor', 'lb', 'end') + D.t(228, 110, 'relay contact', 'lb', 'end') +
      D.w('250,146 250,169', 'w') + D.hs('st', coil(250, 169, 'w') + `<rect class="hit" x="238" y="166" width="24" height="78"/>`) + D.w('250,241 250,270', 'w') + D.dot(250, 270) + D.t(234, 209, 'start', 'lb', 'end') + D.t(234, 225, 'winding', 'lb', 'end') +
      D.w('250,146 370,146 370,184', 'w') + D.hs('rc', `<rect class="sym" data-p="w" x="350" y="184" width="40" height="42" rx="4"/>` + D.t(370, 210, 'K', 'sy')) + D.w('370,226 370,270', 'w') + D.t(398, 202, 'relay', 'lb', 'start') + D.t(398, 218, 'coil', 'lb', 'start') +
      `<path class="ar" d="M382 184V105H254" fill="none" stroke-dasharray="5 4"/>`;
    return ETO.fig({ id: 'sp8', title: 'Voltage relay (potential relay)', w: 460, h: 306, minw: 330, svg: s, keys: { su: K.su, ma: K.ma, st: K.st, cs: K.cs, sw: ['Relay contact', 'Normally closed. The grey dashed line shows that the coil moves it.'], rc: ['Relay coil', 'Connected across the start winding. It pulls in only at a high voltage. Example, 230 V box: 4.5 to 7.0 kΩ.'] },
      steps: [
        { t: 'Start', d: 'Contact closed. The voltage on the start winding is still low, too low for the coil.', live: ['l', 's', 'w'] },
        { t: 'Run', d: 'With speed the voltage on the start winding rises. The coil pulls and opens the contact. The start capacitor is out. The turning rotor keeps voltage on the start winding, so the relay stays pulled in.', live: ['l', 'w'], open: ['sw'] }] }); };

  // ---------- 5 reversing ----------
  const F9 = () => { const D = ETO.D;
    const pan = (x, rev, k) => { const T = rev ? ['Z2', 'Z1'] : ['Z1', 'Z2'];
      return `<rect x="${x}" y="8" width="215" height="296" rx="10" fill="none" stroke="var(--line,#cbd5e1)" stroke-width="1.4"/>` + D.w(`${x + 20},44 ${x + 160},44`) + D.w(`${x + 20},262 ${x + 160},262`) + D.t(x + 14, 34, 'L1', 'lb', 'start') + D.t(x + 14, 282, 'L2', 'lb', 'start') + term(x + 16, 44) + term(x + 16, 262) +
        D.dot(x + 66, 44) + D.dot(x + 66, 262) + D.w(`${x + 66},44 ${x + 66},149`) + D.hs('ma', coil(x + 66, 149) + `<rect class="hit" x="${x + 54}" y="146" width="24" height="78"/>`) + D.w(`${x + 66},221 ${x + 66},262`) + D.t(x + 58, 140, 'U1', 'lb', 'end') + D.t(x + 58, 238, 'U2', 'lb', 'end') +
        D.w(`${x + 160},44 ${x + 160},80`) + D.hs('cr', cap(x + 160, 80) + `<rect class="hit" x="${x + 142}" y="72" width="36" height="26"/>`) + D.w(`${x + 160},90 ${x + 160},149`) + D.hs('st', coil(x + 160, 149) + `<rect class="hit" x="${x + 148}" y="146" width="24" height="78"/>`) + D.w(`${x + 160},221 ${x + 160},262`) +
        `<text x="${x + 152}" y="140" text-anchor="end" class="lb"${rev ? ` style="fill:${RD}"` : ''}>${T[0]}</text><text x="${x + 152}" y="238" text-anchor="end" class="lb"${rev ? ` style="fill:${RD}"` : ''}>${T[1]}</text>` +
        `<circle cx="${x + 113}" cy="185" r="22" fill="color-mix(in srgb,var(--mut) 16%,var(--card))" stroke="var(--ink-2)" stroke-width="1.6"/><path class="ar" d="${rev ? `M${x + 103} 193A13 13 0 1 0 ${x + 103} 177` : `M${x + 123} 193A13 13 0 1 1 ${x + 123} 177`}" style="stroke-width:2.4" marker-end="url(#ah)"/>` + D.t(x + 107, 326, rev ? 'other direction' : 'one direction', 'lb'); };
    return ETO.fig({ id: 'sp9', title: 'Reversing: swap the ends of one winding only', w: 460, h: 336, minw: 330, svg: pan(8, 0) + pan(237, 1), keys: { ma: ['Main winding U1–U2', 'Stays as it is.'], st: ['Start winding Z1–Z2', 'Its two ends are swapped on the right side. Now the field turns the other way.'], cr: K.cr } }); };

  // ---------- 6 three-phase motor on one phase ----------
  const F10 = () => { const D = ETO.D, z = (x1, y1, x2, y2) => { const dx = x2 - x1, dy = y2 - y1, n = Math.hypot(dx, dy), a = Math.atan2(dy, dx) * 180 / Math.PI, m = (n - 72) / 2, k = m / n; return D.w(`${x1},${y1} ${(x1 + dx * k).toFixed(1)},${(y1 + dy * k).toFixed(1)}`) + `<g transform="translate(${(x1 + dx * k).toFixed(1)} ${(y1 + dy * k).toFixed(1)}) rotate(${a.toFixed(1)})">` + coilH(0, 0) + '</g>' + D.w(`${(x2 - dx * k).toFixed(1)},${(y2 - dy * k).toFixed(1)} ${x2},${y2}`); };
    const s = D.hs('wi', z(170, 240, 260, 90) + z(260, 90, 350, 240) + z(350, 240, 170, 240)) + D.dot(170, 240) + D.dot(260, 90) + D.dot(350, 240) + D.t(260, 78, 'W1', 'lb') + D.t(158, 236, 'U1', 'lb', 'end') + D.t(362, 236, 'V1', 'lb', 'start') +
      D.w('46,240 170,240') + D.w('350,240 414,240') + D.hs('su', term(40, 240) + term(420, 240)) + D.t(40, 264, 'L1', 'lb') + D.t(420, 264, 'L2', 'lb') + D.dot(100, 240) + D.w('100,240 100,60 170,60') + D.hs('cr', `<path class="w" d="M170 46v28M180 46v28" style="stroke-width:3.4"/><rect class="hit" x="160" y="42" width="30" height="36"/>`) + D.w('180,60 220,60 220,90 260,90') + D.t(175, 34, 'run capacitor', 'lb') + D.t(260, 284, 'three windings in delta', 'bs');
    return ETO.fig({ id: 'sp10', title: 'Three-phase motor on one phase (Steinmetz connection)', w: 460, h: 296, minw: 330, svg: s, keys: { su: K.su, wi: ['Motor windings', 'Delta, because each winding must get the full 230 V. The rating plate must say 230 V delta.'], cr: ['Run capacitor', 'Makes the missing third phase, but only roughly. Connected to L1 the motor turns one way, connected to L2 it turns the other way.'] } }); };

  // ---------- 7 finding the terminals ----------
  const F11 = () => { const D = ETO.D, Y = [70, 150, 230];
    const v = (n, h) => `<g data-v="${n}">${h}</g>`;
    const meter = (n, a, b, val) => v(n, `<path d="M60 ${a}H118" stroke="${RD}" stroke-width="3" fill="none"/><path d="M60 ${b}H118" stroke="#334155" stroke-width="3" fill="none"/><path d="M60 ${a}V${(a + b) / 2 - 24}" stroke="${RD}" stroke-width="3"/><path d="M60 ${b}V${(a + b) / 2 + 24}" stroke="#334155" stroke-width="3"/><rect x="12" y="${(a + b) / 2 - 24}" width="96" height="48" rx="7" fill="#facc15" stroke="#334155" stroke-width="1.6"/><rect x="20" y="${(a + b) / 2 - 16}" width="80" height="32" rx="3" fill="#dfe8d6" stroke="#334155"/><text x="60" y="${(a + b) / 2 + 6}" text-anchor="middle" style="font-size:17px;font-weight:700;fill:#111">${val}</text>`);
    const s = `<rect x="128" y="20" width="312" height="260" rx="14" fill="color-mix(in srgb,var(--mut) 9%,var(--card))" stroke="var(--ink-2)" stroke-width="1.8"/>` + D.t(424, 42, 'motor', 'bs', 'end') +
      v('q', D.t(300, 155, 'windings not known', 'bs')) +
      v('r', D.w(`138,150 330,150`) + D.w('330,150 330,160') + D.dot(330, 150) + D.hs('st', coil(330, 78, '', 4) + `<rect class="hit" x="318" y="74" width="24" height="78"/>`) + D.w('138,70 330,70 330,78') + D.hs('ma', coil(330, 160, '', 3, 9) + `<rect class="hit" x="318" y="156" width="24" height="60"/>`) + D.w('330,214 330,230 138,230') + D.t(350, 110, 'start', 'lb', 'start') + D.t(350, 126, '5.2 Ω', 'bs', 'start') + D.t(350, 186, 'main', 'lb', 'start') + D.t(350, 202, '0.6 Ω', 'bs', 'start')) +
      Y.map((y, i) => D.hs('t' + (i + 1), `<circle cx="128" cy="${y}" r="11" fill="var(--card)" stroke="var(--ink-2)" stroke-width="2.2"/>` + D.t(128, y + 5, i + 1, 'lb'))).join('') +
      v('C', D.t(148, 142, 'common', 'lb', 'start')) + v('S', D.t(148, 62, 'start', 'lb', 'start')) + v('R', D.t(148, 250, 'run', 'lb', 'start')) +
      meter('a', 70, 230, '5.8 Ω') + meter('b', 70, 150, '5.2 Ω') + meter('c', 150, 230, '0.6 Ω');
    return ETO.fig({ id: 'sp11', title: 'Finding common, start and run with a meter', w: 460, h: 300, minw: 330, svg: s, keys: { ma: K.ma, st: K.st, t1: ['Terminal 1', 'In this example: start.'], t2: ['Terminal 2', 'In this example: common.'], t3: ['Terminal 3', 'In this example: run (main).'] },
      steps: [
        { t: 'Highest reading', d: 'Measure all three pairs. The highest is 1–3 with 5.8 Ω. The terminal that is <b>not</b> in this pair is the common: number 2.', show: ['q', 'a', 'C'] },
        { t: 'From common, the higher one', d: '2–1 gives 5.2 Ω. This is the start winding, so 1 is start.', show: ['q', 'b', 'C', 'S'] },
        { t: 'From common, the lower one', d: '2–3 gives 0.6 Ω. This is the main winding, so 3 is run.', show: ['q', 'c', 'C', 'S', 'R'] },
        { t: 'Check', d: '5.2 + 0.6 = 5.8 Ω. The two small values add up to the highest one. If they do not, a winding is damaged or you measure through something else.', show: ['r', 'C', 'S', 'R'] }] }); };

  const S = [
    ['how', '💡', 'Why it needs help', () =>
      `<p>A three-phase motor starts by itself, because three currents make a <b>turning</b> field. One phase makes a field that only goes <b>up and down</b>. The rotor hums and stands still. When something gives it a turn, it runs on by itself in that direction (${X('msu', 'Michigan State University')}).</p>` + F0() +
      `<p>So every single-phase motor needs a second field for the start. <b>The motor types have their names from the way they make it.</b></p>` +
      H('Where you find them on board') + TB(['Place', 'Usual type', 'More'], [
        ['Refrigerator, freezer, small provision unit', 'Sealed compressor with PTC or relay', A('provref.html', 'Provision Refrigeration')],
        ['Cabin fans, extractor fans, fan coils', 'Capacitor-run or shaded pole', A('cabinelec.html', 'Cabin &amp; Accommodation Electrical')],
        ['Washing machine, dryer, galley machines', 'Capacitor-run. New machines often have a drive', A('laundry.html', 'Laundry Equipment') + ', ' + A('galley.html', 'Galley Equipment')],
        ['Small workshop compressor, grinder, pump', 'Capacitor start', '–'],
        ['Drill, vacuum cleaner, angle grinder', 'Universal motor', '–']]) +
      `<p>This is the usual picture, not a rule. Look at the plate and count the capacitors. Three-phase motors: ${A('motorguide.html', 'Electric Motors')}.</p>` + NOTE
    ],
    ['types', '🗂️', 'Types & how they start', () =>
      TB(['Type', 'Start help', 'After the start', 'Start torque'], [
        ['<b>Split-phase</b>', 'Start winding with high resistance', 'Switched off', 'Low to medium'],
        ['<b>Capacitor-start</b>', 'Start winding and start capacitor', 'Switched off', 'High'],
        ['<b>Capacitor-run (PSC)</b>', 'Start winding and run capacitor', 'Stays on', 'Low'],
        ['<b>Capacitor-start and run</b>', 'Both capacitors', 'Only the run capacitor stays', 'High'],
        ['<b>Shaded pole</b>', 'Copper rings on the poles', 'Nothing changes', 'Very low'],
        ['<b>Universal</b>', 'None needed: brushes and commutator', 'Nothing changes', 'High']]) +
      H('Split-phase') + F1() + L(['Cheap and simple. Only for easy loads.', 'The start winding is not made for long use. Many starts, or a switch that does not open, burn it.']) +
      H('Capacitor-start') + F2() + L(['The same motor, but with a capacitor in series with the start winding. More torque, and less start current than split-phase.', 'Too many starts burn the capacitor.']) +
      H('Capacitor-run (PSC)') + F3() + L(['PSC means permanent split capacitor. The capacitor stays in all the time. No switch, so nothing to stick.', 'Quiet, good power factor, many starts allowed. But low start torque: right for fans, wrong for a loaded compressor.']) +
      H('Capacitor-start and run') + F4() + L(['Strong start and a good run. Two capacitors, often in one box.', 'ABB calls it CSR. Compressor makers use short names: RSIR (split-phase), RSCR (split-phase with run capacitor), CSIR (capacitor-start), CSR (both).']) +
      H('Shaded pole') + F5() + L(['Small fans, pumps in ice machines, old timers. The simplest motor of all.', 'It always turns from the open part of the pole towards the copper ring.', 'The torque is so small that a dry bearing can stop it. Try oil before you buy a new one (' + X('msu', 'Tech Note 313') + ').']) +
      H('Universal') + F6() + L(['This is a DC series motor that also runs on AC. Very fast and strong for its size.', 'Without load it can run too fast. Never test one without its tool, gear or fan.', `Brushes and commutator are the weak points. See them in 3D: ${A('dcmotor3d.html', 'DC Motor 3D Model')}. How to test windings and capacitor: ${A('testmot.html', 'Testing Motors, Generators &amp; Transformers')}.`]) +
      `<p>On very old machines you may meet a <b>repulsion-start</b> motor: brushes on the rotor, and a switch that shorts the commutator at speed. It is no longer made.</p>` + NOTE
    ],
    ['numbers', '📈', 'Torque, current & capacitors', () =>
      F7() + `<p>The start values and highest values are from the ABB tables below. The shape of the lines between them is only drawn to show the idea.</p>` +
      H('The same motor, built two ways') + TB(['0.75 kW, 4-pole, 230 V 50 Hz', 'Start + run capacitor', 'Run capacitor only'], [
        ['Full load current', '4.9 A', '5.2 A'], ['Start current', '4.1 times', '3.6 times'], ['Start torque', '<b>2.0 times</b>', '<b>0.45 times</b>'], ['Highest torque', '1.8 times', '1.7 times'], ['Start capacitor', '80 µF', 'none'], ['Run capacitor', '20 µF', '30 µF'], ['Efficiency', '72 %', '68 %'], ['Power factor', '0.93', '0.92']]) +
      `<p>From ${AB('199–200')}. Almost the same motor, but more than four times the start torque with the second capacitor. <b>So never leave out a start capacitor “because the motor also runs without it”.</b></p>` +
      H('Current: there is no √3') + `<p>I = P ÷ (U × power factor × efficiency). Example with the motor above: 750 ÷ (230 × 0.93 × 0.72) = <b>4.9 A</b>, as in the table. A three-phase motor of the same power and voltage takes about 1.73 times less current in each wire. Calculate it for your motor: ${A('motor.html', 'Motors')}, choose “Single-phase”.</p>` +
      H('Types in general') + TB(['Type', 'Start torque', 'Start current'], [
        ['Split-phase', '100–175 %', '700–1000 %'], ['Capacitor-start', '200–400 %', '450–575 %'], ['Capacitor-run', '30–70 % (ABB)', 'Below 200 % (ABB table: 1.8 to 4.2 times)'], ['Capacitor-start and run', '140–160 % (ABB; table: 110 to 200 %)', 'ABB table: 2.8 to 4.9 times']]) +
      `<p>Rows without a name: ${X('mds', 'Machine Design')} ${SO}, for motors made in America. You see that the sources do not agree. Use the data sheet of your motor.</p>` +
      H('Capacitor values, 230 V 50 Hz') + TB(['Motor', 'Run capacitor, 4-pole', 'Start capacitor, 4-pole'], [
        ['0.18 kW', '12.5 µF (ABB: 6 or 8)', '20 µF'], ['0.37 kW', '16 µF (ABB: 8 or 20)', '60 µF'], ['0.55 kW', '20 µF (ABB: 16)', '60 µF'], ['0.75 kW', '25 µF (ABB: 20 or 30)', '80 µF'], ['1.1 kW', '32 µF (ABB: 30)', '100 µF'], ['1.5 kW', '40 µF (ABB: 40)', '130 µF']]) +
      `<p>Run values: ${X('com', 'COMAR')}, p. 2. In brackets and start values: ${AB('199–200')}. The numbers differ from maker to maker. <b>Fit the value from the plate, never the value from a table.</b></p>` +
      H('Which one for which load') + L(['Fan, small centrifugal pump: capacitor-run is enough.', 'Compressor, piston pump, pump that starts against pressure: start capacitor needed.', 'Many starts per hour: capacitor-run. A start capacitor is made for about 3 seconds on and 177 seconds off (' + X('com', 'COMAR') + ', p. 10). That is <b>20 starts per hour</b> (calculated).']) + NOTE
    ],
    ['startdev', '🔀', 'Start switches & relays', () =>
      `<p>Something must take out the start winding or the start capacitor when the motor is up to speed. There are five common ways.</p>` +
      TB(['Device', 'How it works', 'Usual fault'], [
        ['<b>Centrifugal switch</b>', 'Weights on the shaft fly out and open a contact at about 80 % speed. You hear a click when the motor slows down', 'Contact burnt or welded, dust, weak spring'],
        ['<b>Current relay</b>', 'Coil in series with the main winding. High start current pulls it in. It drops out when the current falls', 'Contact burnt, relay mounted the wrong way up'],
        ['<b>Voltage relay</b>', 'Coil across the start winding. Rising voltage opens the contact', 'Contact welded, coil open'],
        ['<b>PTC</b>', 'A resistor that is low when cold. The start current heats it, then it almost blocks', 'Cracked, or still hot when the motor starts again'],
        ['<b>Electronic relay</b>', 'A triac connects the capacitor for a short time only', 'Triac shorted or open']]) +
      F8() + `<p>Working of the relay and coil value: ${X('fra', 'Franklin Electric')}, p. 12 and 32.</p>` +
      H('PTC: wait before you start again') + L([
        'After a stop the PTC needs time to cool. Danfoss asks for <b>5 minutes</b>. If the motor starts too early it only hums and the thermal protector trips. This is normal, not a fault.',
        'The electronic version (ePTC) is ready again after about 6 seconds.',
        'With a small sealed compressor the pressure must also become equal first. This can take more than 10 minutes (' + X('lst', 'Danfoss') + ').',
        'Test: isolate, take it off, let it cool for 10 minutes, measure. The cold value should be 100 to 180 % of the printed ohms. Example: 12.5 Ω printed, 12.5 to 22.5 Ω measured (' + X('icp', 'service manual') + ', p. 10).',
        '<b>Refrigerant R600a or R290 burns.</b> Use only the original start device with its cover, and no replacement from the drawer.']) +
      H('Electronic relay in an ABB motor') + L([
        'It takes the start capacitor out when the motor reaches its highest torque, at the latest after <b>2 seconds</b>.',
        'It connects again only after the supply was off. So the motor can be protected by a normal thermal breaker (' + AB('192') + ').']) +
      H('Test a centrifugal switch') + OL(['Isolate, lock, prove dead. Discharge the capacitors.', 'Measure through the switch with the motor standing still. It must be <b>closed</b>, near 0 Ω.', 'Open the end cover. The weights must move freely and the contact must open when you push the sleeve.', 'Blow out dust, look for burnt contacts. A welded contact means: also check the start winding and the capacitor.']) + NOTE
    ],
    ['reverse', '🔄', 'Direction & speed', () =>
      F9() + `<p>Swapping L1 and L2 at the plug changes <b>nothing</b>. Both windings turn over together. You must turn over <b>one</b> winding against the other.</p>` +
      TB(['Type', 'How to reverse'], [
        ['Split-phase, all capacitor motors', 'Swap the two ends of the start winding (or of the main winding, not both)'],
        ['Capacitor-run with two equal windings', 'Move the supply wire to the other side of the capacitor. One change-over switch does it. Usual for small valve and door motors'],
        ['Shaded pole', 'Not possible by wiring. The copper rings decide'],
        ['Universal', 'Swap the brush wires against the field. Many are built for one direction only and then spark'],
        ['Sealed compressor', 'Do not reverse']]) +
      L([
        '<b>Let the motor stop first.</b> A running motor often just keeps its old direction when you change over (' + AB('193') + ').',
        'If only three wires come out, one end of both windings is joined inside. Then you cannot reverse a motor with unequal windings from outside.',
        'Take a photo and mark the wires before you change anything.']) +
      H('Speed') + L([
        'Speed follows frequency and poles, as with every induction motor.',
        'Fans with a capacitor-run or shaded-pole motor can be slowed with less voltage. ABB goes down to about 30 % speed with the right motor and load.',
        'A motor with a start switch must <b>not</b> run slowly: the switch closes again and the start winding burns.',
        'A drive (VFD) for single-phase motors exists. ' + X('eat', 'Eaton') + ' allows capacitor-run and shaded-pole motors, in general not below 50 % speed. For motors with two capacitors Eaton does not recommend it, because the capacitors can be destroyed.',
        'Better: change to a three-phase motor with a normal drive. Next section.']) + NOTE
    ],
    ['threeph', '🔺', 'Three-phase motor on one phase', () =>
      `<p>Sometimes only 230 V one-phase is there, but the spare motor is three-phase. There are two ways.</p>` +
      H('1. With a drive (best)') + L([
        'A small drive with <b>one-phase input and three-phase output</b>. The motor gets a real turning field and its full torque.',
        'The motor must be connected for the output voltage, usually 230 V delta.',
        'The input current is much higher than the motor current. Choose cable and fuse from the manual of the drive.',
        `The motor is no longer directly on the supply, so the earth leakage rises. More: ${A('vfd.html', 'VFDs & Drives')}.`]) +
      H('2. With a capacitor (emergency, small motors)') + F10() +
      TB(['Motor', 'Run capacitor at 230 V 50 Hz'], [['0.18 kW', '12.5 µF'], ['0.37 kW', '25 µF'], ['0.55 kW', '38 µF'], ['0.75 kW', '50 µF'], ['1.1 kW', '75 µF'], ['1.5 kW', '100 µF']]) +
      `<p>${X('com', 'COMAR')}, p. 2. That is about 68 µF for each kW (calculated).</p>` + L([
        'Expect only 70 to 80 % of the power and a weak start ' + X('atk', '(ATEK)') + ' ' + SO + '. Fine for a fan, bad for a compressor.',
        'Use a <b>run</b> capacitor for at least 400 V AC. The voltage on it is higher than the supply.',
        'With no load the motor gets hotter than with load. Do not let it run idle.',
        'Clamp all three wires at real load. None may be above the plate current.',
        'A motor with 440 V on its plate does not work this way.']) +
      `<p>A three-phase motor that <b>loses</b> a phase is something else: it hums at start, or runs on and burns. Practise it: ${A('startsim.html', 'Motor Starter Fault Finding Simulator')}.</p>` + NOTE
    ],
    ['test', '📏', 'Test windings & capacitor', () =>
      H('First') + L(['Isolate, lock and prove dead between the two wires <b>and</b> from each wire to earth.', 'Discharge the capacitors through a resistor and measure 0 V. Do not use a screwdriver.', 'Take off all wires from the motor terminals. Otherwise you measure through the capacitor and the relay.']) +
      H('Which terminal is which') + F11() + `<p>Example values from a compressor ${X('icp', 'service manual')}, p. 16. The same way is used for pump motors by ${X('fra', 'Franklin Electric')}, p. 30.</p>` +
      TB(['Real motor, 230 V', 'Main', 'Start'], [['0.37 kW', '4.2–5.2 Ω', '16.7–20.5 Ω'], ['0.75 kW', '2.2–2.7 Ω', '9.9–12.1 Ω'], ['1.5 kW', '1.8–2.3 Ω', '5.5–7.2 Ω'], ['2.2 kW', '1.1–1.4 Ω', '4.0–4.8 Ω']]) +
      `<p>Franklin submersible motors, p. 39–40. The main winding is always the lower one here. The bigger the motor, the lower the ohms.</p>` + L([
        '<b>Open circuit:</b> first let the motor cool. A thermal protector inside may be open. On a compressor this can take hours.',
        '<b>All three pairs equal:</b> then main and start winding are the same. Normal on motors made to run both ways.',
        '<b>Low ohms:</b> subtract the ohms of the leads. Touch the tips together and use REL.',
        `<b>Insulation to earth:</b> as on every motor: ${A('metertricks.html', 'Multimeter &amp; Clamp-Meter Tricks')}. Practise it: ${A('mmsim.html', 'Multimeter & Insulation Tester Simulator')}.`]) +
      H('Capacitor') + `<p>How to discharge and measure: ${A('metertricks.html', 'Multimeter &amp; Clamp-Meter Tricks')}, section “Testing capacitors”. Here only what is special for motors.</p>` + TB(['', 'Run capacitor', 'Start capacitor'], [
        ['Looks like', 'Smooth, plastic or metal', 'Black plastic, often with a vent'], ['Value', 'A few µF up to about 80 µF', 'About 16 to 550 µF'], ['Tolerance', '± 5 %', '± 10 %, or 0 to +25 %'], ['Allowed time', 'Always on', 'Seconds'], ['Replace', 'More than 10 % away from the printed value', 'Low value, bulge, black tar outside']]) + L([
        `Tolerance: ${X('com', 'COMAR')}. The 10 % limit: ${X('icp', 'service manual')}, p. 9.`,
        'While the motor runs: µF = 3183 × A ÷ V at 50 Hz, or 2650 × A ÷ V at 60 Hz. Example, calculated: 2.5 A and 400 V at 50 Hz give 19.9 µF. Clamp and meter must be fit for this voltage.',
        'A new capacitor: the same µF and the <b>same or higher voltage</b>. Never lower. A run capacitor can do the work of a start capacitor for a test, but a start capacitor can never stay in circuit.',
        `Run capacitors have a safety class. P2 fails open and is protected against fire. P0 has no protection inside (${X('wca', 'WEG')}). Prefer P2.`,
        `Do not strap a metal can near its top groove. It must be able to grow when it fails.`,
        `Start capacitors age on the shelf. After two years in store WEG says: change them (${X('wmo', 'manual')}).`]) + NOTE
    ],
    ['ship', '🛡️', 'Safety & protection on board', () =>
      H('Both wires can be live') + L([
        'Most ships feed 230 V from a transformer with no earthed neutral. <b>Both wires are live to the hull.</b>',
        'A thermostat, float switch or start switch often breaks only one wire. The motor stands still, but its winding is live. Isolate with a two-pole breaker and test both wires.',
        `One earth fault does not trip. It gives an alarm: ${A('earthfault.html', 'Earth Fault Hunting')}.`]) +
      H('It can start by itself') + L(['Many small motors have a thermal protector that <b>closes again</b> after cooling. The motor then starts without warning. Never work on a “dead” motor that is not isolated.', 'Fans and compressors can also be started by a thermostat or timer.']) +
      H('Overload protection') + L([
        'Set it to the plate current, not to a three-phase table.',
        'A three-pole motor breaker or overload relay wants current in <b>all three poles</b>. Lead one wire through two poles in series, the other through the third. Otherwise it thinks a phase is missing and trips (' + X('lov', 'Lovato') + ' ' + SO + ').',
        'Heavy start again and again burns the start winding long before the overload relay reacts. Limit the starts.',
        `How starters and overload relays work: ${A('starters.html', 'Motor Starters')}.`]) +
      H('50 Hz or 60 Hz') + L([
        'A ship net of 60 Hz turns a 50 Hz motor 20 % faster. A fan then needs about 1.73 times the power (1.2 × 1.2 × 1.2, calculated). It gets hot.',
        'The run capacitor also takes 20 % more current at the same voltage. A motor for the other frequency usually needs another capacitor. Ask the maker.',
        'Check volts, hertz and µF on the plate before you fit a motor bought ashore.']) +
      H('No load is not easy for them') + L(['A normal single-phase motor has <b>more losses without load</b> than at full load. It must not run idle for a long time (' + AB('193') + '). A belt that is off, or a dry pump, can cook it.']) + NOTE
    ],
    ['trouble', '🧰', 'Fault finding', () =>
      `<p>Listen first. <b>Silence, humming or running badly</b> are three different stories.</p>` + TB(['What you see', 'Likely reason', 'Look here first'], [
        ['Motor hums but does not turn, shaft is free', 'Start circuit open: capacitor, start switch, relay, PTC or start winding', 'Isolate. Measure the capacitor, then the switch, then the start winding'],
        ['Motor hums, shaft is hard to turn', 'Bearing, blocked pump or fan, brake', 'Isolate. Turn by hand, take off the load'],
        ['Motor is silent, no hum', 'No supply, thermal protector open, main winding open', 'Voltage at the motor. Let it cool. Ohms of the main winding'],
        ['Starts only when turned by hand', 'Same as humming: the start help is missing', 'Capacitor first. Do not start it by hand, your fingers are at risk'],
        ['Starts, then trips after some seconds', 'Start switch or relay does not open', 'Current of the start winding must fall within about one second'],
        ['Starts slowly and only without load', 'Start capacitor weak, voltage too low', 'µF of the capacitor, voltage at the motor during the start'],
        ['Runs, but hot and weak', 'Run capacitor open or weak, overload', 'µF. Main winding current too high and start winding current too low'],
        ['Start capacitor burst', 'Stayed in circuit too long, too many starts, or a type for too low voltage', 'Start switch before you fit the new one'],
        ['Does not start again after a short stop', 'PTC still hot, compressor pressure not equal, start capacitor still charged', 'Wait 5 to 10 minutes, then try once'],
        ['Turns the wrong way after repair', 'Ends of the start winding swapped', 'Photo, wiring diagram in the cover'],
        ['Hot without any load', 'Normal weakness of this motor type, or a wrong capacitor', 'Load, belt, µF on the plate'],
        ['Relay or switch chatters', 'Voltage too low, overload, earth fault', 'Voltage at the motor while it starts'],
        ['Small fan slows down or stops', 'Dry bearing of a shaded-pole motor', 'Isolate, clean, one drop of oil, turn by hand'],
        ['Drill or vacuum cleaner sparks and smells', 'Brushes worn, commutator dirty or damaged', 'Brush length, commutator, winding'],
        ['Earth fault alarm when the motor starts', 'Damp or damaged winding, burst capacitor, cable', 'Insulation test of motor and cable, capacitor can']]) +
      `<p>Current checks for start switch and run capacitor: ${X('fra', 'Franklin Electric')}, p. 31.</p>` +
      `<p>Practise these faults on a motor in 3D: ${A('spsim.html', 'Single-Phase Motor Simulator')}.</p>` + H('Hums and does not turn: five minutes') + OL([
        'Switch off at once. A humming motor takes its full start current and burns.', 'Isolate, lock, prove dead on both wires. Discharge the capacitors.', 'Turn the shaft by hand. If it is stiff, the fault is mechanical.', 'Look at the capacitor. If it has a bulge or tar, change it, and <b>find out why</b>.', 'Measure the µF, compare with the label.', 'Measure through the start switch or relay contact: closed at standstill.', 'Measure main and start winding. Open start winding: new motor or rewind.', 'Close up, start once, clamp the current. Write down the value.']) +
      H('Repair or replace?') + L(['Capacitor, switch, relay, brushes and bearings are worth a repair.', 'A burnt start winding in a small motor usually is not. Buy a new one with the same power, speed, voltage, hertz, mounting and direction.', 'Keep on board: run and start capacitors for the important motors, one PTC or relay for each type of refrigerator.']) + NOTE
    ],
    ['refs', '🔗', 'References', () => sourceList(SRC) + '<p>“Search only”: the page could not be opened from here. These points come from the text shown by the search engine.</p>' + NOTE]
  ];
  ETO.page({
    title: 'Single-Phase Motors (Guide)', icon: '🌀', accent: '#0f766e',
    subtitle: 'Why a single-phase motor needs help to start, all types with their circuits, start switches and relays, capacitors, reversing, a three-phase motor on one phase, finding the terminals, protection on board and fault finding.',
    refs: ['ABB single phase motors, GB 09-2003', 'Michigan State University Tech Note 313', 'COMAR motor capacitors (EN 60252-1, EN 60252-2)', 'Franklin Electric AIM manual', 'Eaton AP040037EN'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
