(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const X = (u, t) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}&nbsp;↗</a>`;
  const NOTE = '<p>General guidance, maker-neutral. SOLAS, the LSA Code, the flag State, class rules, the approved drawings and the maker’s manual always govern – levels, times and settings come from them.</p>';
  const dat = (pts, p = '') => `<polyline class="ar dash" ${p ? `data-p="${p}"` : ''} points="${pts}"/>`;
  const bolt = (x, y) => `<path class="flt" d="M${x} ${y}l-12 18h9l-10 20 19-24h-9l10-14z"/>`;
  // loudspeaker symbol, mouth pointing down (dn) or up
  const spk = (x, y, p, dn = true) => dn
    ? `<path class="sym" ${p ? `data-p="${p}"` : ''} d="M${x - 6} ${y}h12v8h-12zM${x - 6} ${y + 8}l-8 12h28l-8-12z"/>`
    : `<path class="sym" ${p ? `data-p="${p}"` : ''} d="M${x - 6} ${y}h12v-8h-12zM${x - 6} ${y - 8}l-8 -12h28l-8 12z"/>`;

  // ---------- Figure 1: system overview ----------
  const F1 = () => { const D = ETO.D;
    const zone = (x, w, lab, sub, k) => D.hs(k, `<rect class="blk alt" x="${x}" y="214" width="${w}" height="62" rx="6"/>` + D.t(x + w / 2, 244, lab, 'bl') + D.t(x + w / 2, 260, sub, 'bs')) +
      D.w(`${x + 30},190 ${x + 30},214`) + D.dot(x + 30, 190) + spk(x + 30, 216) +
      D.w(`${x + w - 30},300 ${x + w - 30},276`) + D.dot(x + w - 30, 300) + spk(x + w - 30, 274, '', false);
    const s = D.box(20, 20, 170, 56, 'GA / PA panel', 'bridge – alarm + mic', 'brp') +
      D.hs('dat', `<rect class="hit" x="190" y="40" width="70" height="16"/>` + dat('190,48 260,48')) +
      D.hs('rack', `<rect class="blk" x="260" y="20" width="200" height="120" rx="8"/>` + D.t(360, 44, 'PA / GA controller', 'bl') + D.t(360, 60, 'tone generator, priority', 'bs')) +
      D.box(275, 80, 80, 40, 'Amp A', '', 'amp') + D.box(365, 80, 80, 40, 'Amp B', '', 'amp') +
      D.box(20, 104, 170, 44, 'Ship’s whistle', 'and / or siren', 'whs') + D.hs('dat', `<rect class="hit" x="190" y="118" width="70" height="16"/>` + dat('260,126 190,126')) +
      D.box(560, 20, 180, 56, 'Power supply', 'main · emergency · battery', 'pwr') + D.w('560,48 460,48') + D.dot(460, 48) +
      D.hs('la', `<rect class="hit" x="40" y="182" width="680" height="16"/>` + D.w('315,120 315,190') + D.w('40,190 720,190')) + D.dot(315, 190) + D.t(40, 182, 'Loop A', 'lb', 'start') +
      D.hs('lb', `<rect class="hit" x="40" y="292" width="710" height="16"/>` + D.w('445,100 745,100 745,300 40,300')) + D.t(40, 318, 'Loop B', 'lb', 'start') +
      zone(60, 200, 'Cabins', 'accommodation', 'acc') + zone(290, 200, 'Engine room', 'noisy spaces', 'er') + zone(520, 200, 'Open deck', 'muster stations', 'mus');
    return ETO.fig({ id: 'gpo', title: 'General alarm and public address – system overview (simplified)', w: 760, h: 330, minw: 600, svg: s,
      keys: {
        brp: ['GA / PA panel on the bridge', 'General alarm push-button, microphone and zone selection. Remote microphone stations (for example the fire control station) are often added – see the approved drawing.'],
        dat: ['Control lines (dashed)', 'Commands from the bridge panel to the controller, and from the controller to the whistle / siren.'],
        rack: ['PA / GA controller', 'Generates the alarm tone, sets priority (the general alarm and emergency announcements override everything else) and monitors the amplifiers and loudspeaker lines.'],
        amp: ['Amplifiers A and B', 'Passenger ships: MSC/Circ.808 asks for multiple amplifiers with segregated cable routes so one failure does not silence an area.'],
        whs: ['Ship’s whistle or siren', 'The general emergency alarm signal is sounded on the whistle or siren as well as on bells, klaxons or loudspeakers (LSA Code 7.2.1.1).'],
        pwr: ['Power supply', 'From the main and the emergency source of power (LSA Code 7.2.1.1). For a passenger-ship PA system MSC/Circ.808 also lists the transitional source – often a battery.'],
        la: ['Loudspeaker loop A', 'One amplifier, one cable route.'],
        lb: ['Loudspeaker loop B', 'Second amplifier on a separate route. Speakers of both loops in the same spaces, so a single cable or amplifier fault does not leave a space silent.'],
        acc: ['Accommodation and cabins', 'At least 75 dB(A) at the sleeping position in cabins and cabin bathrooms, and 10 dB(A) above ambient (LSA Code 7.2.1.3).'],
        er: ['Engine room and other noisy spaces', 'At least 80 dB(A) and 10 dB(A) above the ambient noise. Where that is hard to reach, flashing lights are commonly added – check the approved design.'],
        mus: ['Open decks and muster stations', 'At least 80 dB(A) and 10 dB(A) above ambient (LSA Code 7.2.1.2). Announcements must be heard at the muster stations.'] } }); };

  // ---------- Figure 2: alarm signal ----------
  const F2 = () => { const D = ETO.D;
    const row = (y, k, cls) => D.hs(k, [0, 1, 2, 3, 4, 5, 6].map(i => `<rect class="blk ${cls}" x="${140 + 40 * i}" y="${y}" width="22" height="26" rx="3"/>`).join('') + `<rect class="blk ${cls}" x="${140 + 40 * 7 + 20}" y="${y}" width="220" height="26" rx="3"/>`);
    const s = D.t(130, 63, 'Whistle / siren', 'lb', 'end') + row(46, 'wh', 'red') +
      D.t(130, 113, 'Bells / klaxons', 'lb', 'end') + row(96, 'bl', 'alt') +
      `<line class="ax" x1="140" y1="150" x2="660" y2="150"/>` + D.pa('660,150 700,150') + D.t(706, 154, 'time', 'bs', 'start') +
      D.hs('sh', `<rect class="hit" x="140" y="156" width="262" height="40"/><path class="w" d="M140 162v8h262v-8M271 170v8"/>`) + D.t(271, 194, '7 or more short blasts', 'bs') +
      D.hs('lg', `<rect class="hit" x="440" y="156" width="220" height="40"/><path class="w" d="M440 162v8h220v-8M550 170v8"/>`) + D.t(550, 194, 'one long blast', 'bs') +
      D.hs('ms', `<rect class="blk grn" x="430" y="214" width="240" height="40" rx="6"/>` + D.t(550, 239, 'Go to muster station', 'bl')) + D.pa('550,200 550,214');
    return ETO.fig({ id: 'gps', title: 'The general emergency alarm signal (not to scale)', w: 760, h: 270, minw: 560, svg: s,
      keys: {
        wh: ['On the whistle or siren', 'Seven or more short blasts followed by one long blast (LSA Code 7.2.1.1; SOLAS III/6.4).'],
        bl: ['On bells, klaxons or loudspeakers', 'The same signal on the electric bells or klaxons (or an equivalent warning system) throughout the accommodation and working spaces.'],
        sh: ['Short blasts', 'Seven or more. The LSA Code does not give a blast length; for comparison, COLREG Rule 32 defines a short blast as about 1 second.'],
        lg: ['Long blast', 'One. COLREG Rule 32 defines a prolonged blast as 4 to 6 seconds – the ship’s own procedure sets how the alarm is given.'],
        ms: ['Then', 'Everyone goes to the muster station shown on the muster list and follows the announcements on the PA. The alarm continues until the muster is complete or the master stops it, per the ship’s procedure.'] } }); };

  // ---------- Figure 3: loudspeaker loop faults (stepper) ----------
  const F3 = () => { const D = ETO.D;
    const s = D.box(20, 40, 100, 44, 'Amp A', '', 'amp', 'a1') + D.box(20, 170, 100, 44, 'Amp B', '', 'amp', 'lb') +
      D.hs('la', `<rect class="hit" x="120" y="54" width="580" height="16"/>` + D.w('120,62 330,62', 'a1') + D.w('330,62 700,62', 'a2')) +
      D.w('200,62 200,92', 'a1') + D.dot(200, 62) + spk(200, 92, 'a1') + D.w('420,62 420,92', 'a2') + D.dot(420, 62) + spk(420, 92, 'a2') + D.w('620,62 620,92', 'a2') + D.dot(620, 62) + spk(620, 92, 'a2') +
      D.box(700, 50, 46, 24, 'EOL', '', 'eol', 'a2') +
      D.hs('lb', `<rect class="hit" x="120" y="184" width="580" height="16"/>` + D.w('120,192 700,192', 'lb')) +
      D.w('310,192 310,162', 'lb') + D.dot(310, 192) + spk(310, 162, 'lb', false) + D.w('520,192 520,162', 'lb') + D.dot(520, 192) + spk(520, 162, 'lb', false) + D.w('700,192 700,180', 'lb') + D.box(700, 156, 46, 24, 'EOL', '', 'eol', 'lb') +
      D.t(430, 133, 'speakers of both loops in the same spaces', 'bs') +
      `<g data-v="op">${bolt(334, 22)}${D.t(346, 36, 'open circuit', 'bs', 'start')}</g>` +
      `<g data-v="sc">${bolt(334, 22)}${D.t(346, 36, 'short circuit', 'bs', 'start')}</g>` +
      `<g data-v="ef">${bolt(334, 22)}${D.w('330,62 330,40')}${D.t(346, 36, 'earth fault', 'bs', 'start')}</g>` +
      `<g data-v="ok">${D.t(70, 244, 'monitoring: healthy', 'bs')}</g>` +
      `<g data-v="fa">${D.t(70, 244, '⚠ fault alarm – loop A', 'bs')}</g>` +
      `<g data-v="fe">${D.t(70, 244, '⚠ earth-fault alarm', 'bs')}</g>`;
    return ETO.fig({ id: 'gpl', title: 'Loudspeaker loops – what different cable faults do (simplified)', w: 760, h: 260, minw: 600, svg: s,
      steps: [
        { t: 'Healthy', d: 'Two amplifiers, two loops on separate routes. The controller watches each line (for example by line impedance or an end-of-line unit) and reports any change as a fault.', live: ['a1', 'a2', 'lb'], show: ['ok'] },
        { t: 'Open circuit on loop A', d: 'A cut cable silences the speakers beyond the break. The line monitoring raises a fault alarm. Loop B still covers the same spaces – this is why the loops are split and routed apart.', live: ['a1', 'lb'], show: ['op', 'fa'] },
        { t: 'Short circuit on loop A', d: 'A short loads amplifier A until its protection trips – the whole of loop A goes silent, unless the loop has short-circuit isolators. Fault alarm; loop B still works.', live: ['lb'], open: [], show: ['sc', 'fa'] },
        { t: 'Earth fault on loop A', d: 'The loop still works, but an earth-fault alarm is raised where the system has earth monitoring. A second earth fault could become a short – find it, as on any other circuit.', live: ['a1', 'a2', 'lb'], show: ['ef', 'fe'] }],
      keys: {
        amp: ['Amplifier', 'One per loop (at least). It has its own protection and reports faults to the controller.'],
        la: ['Loop A', 'Loudspeaker line, typically a 100 V line with speakers connected in parallel.'],
        lb: ['Loop B', 'Separate cable route from loop A.'],
        eol: ['End-of-line unit', 'Used by some systems to monitor the line. Others measure the line impedance – see the maker’s manual.'] } }); };

  // ---------- Figure 4: power changeover (stepper) ----------
  const F4 = () => { const D = ETO.D;
    const s = D.bush(40, 240, 60, 'msb', 'm', 'MSB') + D.hbrk(240, 340, 60, 'ic', 'ic', 'm') + D.bush(340, 600, 60, 'esb', 'e', 'ESB') +
      D.brk(70, 60, 131, 'mcb', 'mcb', 'm') + D.gen(70, 150, '', 'mg', 'm') + D.t(70, 188, 'Main generator', 'bs') +
      D.brk(440, 60, 131, 'egb', 'egb', 'g') + D.gen(440, 150, '', 'eg', 'g') + D.t(440, 188, 'Emergency gen.', 'bs') +
      D.brk(560, 60, 110, 'fb', '', 'e') + D.box(510, 110, 100, 44, 'Charger', 'UPS', 'ups', 'u') +
      D.w('560,154 560,190', 'bt') + D.box(510, 190, 100, 40, 'Battery', '', 'bat', 'bt') +
      D.w('610,132 640,132', 'u') + D.box(640, 108, 110, 48, 'GA / PA', 'system', 'gapa', 'u');
    return ETO.fig({ id: 'gpw', title: 'Power for the GA / PA system through a blackout – step by step (simplified)', w: 760, h: 240, minw: 600, svg: s,
      steps: [
        { t: 'Normal', d: 'The main generator supplies the MSB; the emergency switchboard (ESB) is fed through the interconnector. The charger feeds the GA / PA system and keeps the battery charged.', live: ['m', 'e', 'u'], open: ['egb'] },
        { t: 'Blackout', d: 'The main supply is lost and the ESB goes dead (the interconnector opens). The battery (transitional source) carries the GA / PA system at once – the alarm and announcements must work right through a blackout.', live: ['bt', 'u'], open: ['mcb', 'egb', 'ic'] },
        { t: 'Emergency generator on line', d: 'The emergency generator starts and closes onto the ESB (the interconnector is open). The charger is supplied again and recharges the battery.', live: ['g', 'e', 'u'], open: ['mcb', 'ic'] },
        { t: 'Main power restored', d: 'The main generator is back, the interconnector closes and the emergency generator is stopped. Check the battery is charging and no supply fault is left on the GA / PA panel.', live: ['m', 'e', 'u'], open: ['egb'] }],
      keys: {
        msb: ['Main switchboard', 'Normal source.'],
        ic: ['Interconnector breaker', 'Feeds the ESB from the MSB in normal service; open when the emergency generator supplies the ESB.'],
        esb: ['Emergency switchboard', 'Supplies the emergency services – the general alarm among them (SOLAS II-1/42 passenger ships, II-1/43 cargo ships; durations in the regulation).'],
        mg: ['Main generator', 'Shown as one set for clarity.'],
        mcb: ['Generator breaker', 'Trips on the blackout in step 2.'],
        eg: ['Emergency generator', 'Starts automatically on loss of main power.'],
        egb: ['Emergency generator breaker', 'Closes onto the dead ESB.'],
        ups: ['Charger / UPS', 'Supplies the system and charges the battery. Watch its alarms.'],
        bat: ['Battery', 'Transitional source – bridges the gap until the emergency generator is on line. Check its condition and autonomy test per the maker.'],
        gapa: ['GA / PA system', 'Controller, amplifiers and alarms. A supply failure alarm should show on the panel.'] } }); };

  const S = [
    ['overview', '📢', 'Overview', () =>
      `<p>The general emergency alarm calls everyone to muster; the public address (PA) system tells them what is happening. Both must work in every space, in a blackout, and above the noise of the machinery. On many ships one combined system does both. The ETO keeps it working: amplifiers, loudspeaker lines, power supplies and the weekly test.</p>` +
      F1() +
      H('Related pages') + L([
        `Emergency power: ${A('switchboards.html', 'Switchboards (MSB & ESB)')}, ${A('upsguide.html', 'UPS & Batteries')}.`,
        `Other alarm systems: ${A('firegas.html', 'Fire & Gas')}, ${A('bam.html', 'Bridge Alert Management')}.`,
        `Earth faults on the loops: ${A('earthfault.html', 'Earth Fault Hunting')}.`]) + NOTE
    ],
    ['rules', '📜', 'Rules & signals', () =>
      F2() +
      TB(['Rule', 'What it covers (summary – read the text in force)'], [
        ['SOLAS III/6.4', 'General emergency alarm system – all ships.'],
        ['SOLAS III/6.5', 'Public address system – passenger ships.'],
        ['LSA Code 7.2.1', 'General emergency alarm: the signal, power from the main and emergency source, sound levels.'],
        ['LSA Code 7.2.2', 'Public address system.'],
        ['MSC/Circ.808', 'Performance standards for PA systems on passenger ships: audibility, override, power supplies, multiple amplifiers and segregated cables.'],
        ['MSC.1/Circ.1530', 'Unified interpretations of SOLAS III/6.4, III/6.5 and LSA Code 7.2 (2016).'],
        ['Res. A.1021(26)', 'Code on Alerts and Indicators – audible signals not above 120 dB(A) in any space.'],
        ['SOLAS III/20.6', 'Weekly test of the general emergency alarm, recorded in the log.'],
        ['EN 50695:2021', 'Equipment standard for marine PA, general alarm and combined systems (supports MED approval).']]) +
      H('Sound levels (LSA Code 7.2.1)') +
      TB(['Where', 'Minimum level'], [
        ['Interior and exterior spaces', '80 dB(A), and at least 10 dB(A) above the ambient noise (normal machinery running, ship underway in moderate weather)'],
        ['Cabins and cabin bathrooms', '75 dB(A) at the sleeping position, and at least 10 dB(A) above ambient'],
        ['Any space – upper limit', 'Not above 120 dB(A) (Code on Alerts and Indicators)']]) +
      H('Good to know') + L([
        'Cargo ships: only the general emergency alarm is needed in vehicle spaces, and no PA is needed in cargo spaces (MSC.1/Circ.1530).',
        'The general alarm and emergency announcements must override volume controls and other programmes – a speaker turned down in a cabin must still give the alarm.',
        'Other alarms (fire, CO₂ release) have their own signals – make sure crew can tell them apart.']) + NOTE
    ],
    ['design', '⚙️', 'System design & power', () =>
      `<p>The aim of the design is simple: no single failure – a cable, an amplifier, a supply – leaves a space without the alarm.</p>` +
      L([
        'Power from the main and the emergency source (LSA Code 7.2.1.1); for passenger-ship PA also the transitional source (MSC/Circ.808) – usually a battery.',
        'Multiple amplifiers with segregated cable routes (MSC/Circ.808); loudspeakers of different loops in the same spaces.',
        'Priority: general alarm and emergency announcements first, then other paging, then music.',
        'Line and amplifier monitoring, with fault alarms at the panel.',
        'Loudspeaker lines are typically 100 V lines with speakers in parallel; the amplifier is sized for the total speaker power on its loop plus a margin given by the maker.',
        'Flashing lights where noise is too high for the alarm to be heard – check the approved design.']) +
      F4() + NOTE
    ],
    ['test', '🧪', 'Testing & drills', () =>
      L([
        'Weekly: test the general emergency alarm (SOLAS III/20.6) and record it in the log; many ships test the PA with it.',
        'At each drill: the alarm is sounded and the muster is called on the PA – note any space where it was not heard.',
        'After changes to a space (new machinery, insulation, refit) check the sound level is still above the minimum.',
        'Battery: check charging and autonomy as the maker states.',
        'Check the override: a speaker turned down still gives the alarm.']) +
      TB(['Check', 'How'], [
        ['Sound level', 'Sound level meter, A-weighted, at the positions and conditions in the approved test programme'],
        ['Cabins', 'At the sleeping position with the door closed'],
        ['Speech', 'Announcements understandable in each space, not only audible'],
        ['Faults', 'Open a loop / remove a speaker line and confirm the fault alarm'],
        ['Power', 'Run on the emergency supply and on the battery during the blackout test']]) + NOTE
    ],
    ['faults', '🔧', 'Faults & troubleshooting', () =>
      F3() +
      TB(['Symptom', 'Look at'], [
        ['No sound in one area', 'Loop open circuit, blown speaker, junction box, a tap set to 0, a zone switched off'],
        ['Whole loop silent', 'Short circuit, amplifier protection tripped, amplifier failure'],
        ['Line fault alarm, all speakers work', 'End-of-line unit, line impedance drift, a speaker added or removed'],
        ['Earth-fault alarm', 'Wet junction boxes on open deck, damaged cable, speaker water ingress'],
        ['Distorted sound', 'Amplifier overloaded (too many speakers on a loop), speaker damage, wrong tap'],
        ['Supply fault alarm', 'Charger, battery, supply breaker on the MSB / ESB'],
        ['Alarm not heard in cabin', 'Volume override, speaker tap, door closed – measure the level']]) +
      L([
        'Before working on a loop, tell the bridge – the area may lose the alarm. Use the other loop or a temporary means if the work is long.',
        'Measure loop impedance or insulation with the amplifier disconnected, as the maker allows.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'The general emergency alarm signal: seven or more short blasts and one long blast, on whistle or siren and bells / klaxons.',
        'The sound levels: 80 dB(A) and 10 dB(A) above ambient; 75 dB(A) at the sleeping position; never above 120 dB(A).',
        'How the system is powered in a blackout – main, emergency, battery – and how long the battery lasts.',
        'Where the amplifiers, the loop junction boxes and the end-of-line units are.',
        'How to find an open, a short or an earth fault on a loudspeaker line.',
        'Weekly test and records.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>The public pages used to check the facts in this guide. The SOLAS and LSA Code texts are IMO publications – some links are to copies, interpretations or national rules that quote them. Links open in a new tab; pages can move or change.</p>' +
      `<ol class="srcs">${SRC.map(([t, u]) => `<li>${X(u, t)}</li>`).join('')}</ol>`
    ]
  ];
  const SRC = [
    ['LSA Code 7.2.1 – General emergency alarm system (imorules)', 'https://www.imorules.com/GUID-DE8F8ADA-4F8D-4BD9-840C-1056080D099C.html'],
    ['IMO Res. MSC.48(66) – International Life-Saving Appliance (LSA) Code', 'https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/MSCResolutions/MSC.48(66).pdf'],
    ['IMO Res. A.1021(26) – Code on Alerts and Indicators, 2009', 'https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/AssemblyDocuments/A.1021(26).pdf'],
    ['MSC.1/Circ.1530 – Unified interpretations of SOLAS III/6.4, III/6.5 and LSA Code 7.2', 'https://www.traficom.fi/files/media/regulation/22699-MSC_1-Circ_1530_-_UI_OF_SOLAS_REGULATIONS_III_6_4_AND_III_6_5_AND_SECTION_7_2_OF_THE_LSA_CODE.pdf'],
    ['MSC/Circ.808 – Performance standards for public address systems on passenger ships (copy)', 'https://pdfcoffee.com/download/msc-circ-808-pdf-free.html'],
    ['IMO Res. MSC.152(78) – SOLAS amendments (weekly test wording)', 'https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/MSCResolutions/MSC.152(78).pdf'],
    ['EN 50695:2021 – PA, general emergency alarm and combined systems for marine applications', 'https://standards.iteh.ai/catalog/standards/clc/3ddac57b-2fb1-418a-9d35-99a83374fc06/en-50695-2021'],
    ['UK MCA – MSIS 14 Chapter 19 (PA and general alarm interpretations)', 'https://assets.publishing.service.gov.uk/media/5efb1d61d3bf7f768e27c627/MSIS_14_Chapter_19.pdf'],
    ['46 CFR 113.25 – General emergency alarm systems (US)', 'https://www.ecfr.gov/current/title-46/chapter-I/subchapter-J/part-113/subpart-113.25'],
    ['Wikipedia – General emergency signal', 'https://en.wikipedia.org/wiki/General_emergency_signal'],
    ['COLREG Rule 32 – Definitions (sound signals)', 'https://ialacolreg.com/en/colreg/rule-32']
  ];
  ETO.page({
    title: 'General Alarm & Public Address (Guide)', icon: '📢', accent: '#c2410c',
    subtitle: 'The general emergency alarm and the PA system: the signal, sound levels and rules, system design and power through a blackout, weekly tests and drills, loudspeaker loop faults.',
    refs: ['SOLAS III/6', 'LSA Code 7.2', 'MSC/Circ.808', 'MSC.1/Circ.1530', 'A.1021(26)'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
