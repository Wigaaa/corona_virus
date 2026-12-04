(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const NOTE = '<p>General, maker-independent guidance with typical values only. The maker’s manuals, class rules, the vessel’s FMEA / operating documents and the safety management system always govern.</p>';
  const OV = A('thrusterguide.html', 'Thruster Systems – Overview');
  const NF1 = () => { const D = ETO.D; const FL = 'color-mix(in srgb,var(--accent) 14%,var(--card))';
const O = [620, 190], RR = 100, ANG = [0, 60, 120, 180, 240, 300];
// blade chord is at right angles to the line from the blade to the steering centre N
const BL = N => ANG.map(a => { const r = a * Math.PI / 180, px = O[0] + RR * Math.cos(r), py = O[1] + RR * Math.sin(r), t = Math.atan2(N[1] - py, N[0] - px) * 180 / Math.PI + 90;
  return `<rect x="${(px - 17).toFixed(1)}" y="${(py - 4).toFixed(1)}" width="34" height="8" rx="4" transform="rotate(${t.toFixed(1)} ${px.toFixed(1)} ${py.toFixed(1)})" fill="#94a3b8" stroke="var(--ink-2)" stroke-width="1.4"/>`; }).join('');
const NP = N => `<line x1="${O[0]}" y1="${O[1]}" x2="${N[0]}" y2="${N[1]}" stroke="#d97706" stroke-width="2" stroke-dasharray="5 4"/><circle cx="${N[0]}" cy="${N[1]}" r="5" fill="#f59e0b" stroke="#d97706"/>` + D.t(N[0] + 9, N[1] - 6, 'N', 'lb', 'start');
const TH = (x2, y2) => `<line x1="${O[0]}" y1="${O[1]}" x2="${x2}" y2="${y2}" stroke="#2563eb" stroke-width="5"/>` + `<polygon points="${x2 === O[0] ? `${x2 - 8},${y2 - 10} ${x2 + 8},${y2 - 10} ${x2},${y2 + 4}` : `${x2 - 10},${y2 - 8} ${x2 - 10},${y2 + 8} ${x2 + 4},${y2}`}" fill="#2563eb"/>`;
return ETO.fig({ id: 'tvs', title: 'Voith-Schneider propeller – side view and how the steering centre sets the thrust (typical, not to scale)', w: 860, h: 370, minw: 680,
  svg: D.t(200, 18, 'SIDE VIEW', 'zn') + D.box(120, 30, 110, 40, 'Drive', 'motor + gear', 'mo') + D.box(250, 30, 120, 40, 'Servomotors', '2 · hydraulic', 'sv') +
    `<line x1="175" y1="70" x2="175" y2="100" stroke="var(--ink-2)" stroke-width="4"/>` + D.w('310,70 310,86 240,86 240,100') +
    `<line x1="40" y1="100" x2="380" y2="100" stroke="var(--ink-2)" stroke-width="3"/>` + D.t(378, 94, 'hull', 'bs', 'end') +
    D.hs('rc', `<rect x="120" y="100" width="180" height="20" rx="6" fill="${FL}" stroke="var(--ink-2)" stroke-width="2"/>`) + D.t(324, 116, 'rotor casing', 'bs', 'start') +
    D.hs('bl', [140, 180, 240, 280].map(x => `<rect x="${x - 5}" y="120" width="10" height="82" rx="3" fill="#94a3b8" stroke="var(--ink-2)" stroke-width="1.4"/>`).join('')) + D.t(324, 170, 'blades', 'bs', 'start') +
    D.hs('gd', `<line x1="104" y1="100" x2="104" y2="236" stroke="var(--ink-2)" stroke-width="2"/><line x1="316" y1="100" x2="316" y2="236" stroke="var(--ink-2)" stroke-width="2"/><line x1="96" y1="236" x2="324" y2="236" stroke="var(--ink-2)" stroke-width="5"/>`) + D.t(210, 256, 'guard plate', 'bs') +
    `<line x1="440" y1="20" x2="440" y2="310" stroke="var(--line)" stroke-width="1.2" stroke-dasharray="4 5"/>` + D.t(620, 40, 'TOP VIEW (from above)', 'zn') +
    `<circle cx="${O[0]}" cy="${O[1]}" r="${RR}" fill="none" stroke="var(--mut)" stroke-width="1.4" stroke-dasharray="4 4"/>` + D.dot(O[0], O[1]) + D.t(O[0] - 10, O[1] + 18, 'O', 'lb', 'end') +
    `<path d="M${O[0] - 118 * Math.cos(Math.PI / 9)} ${O[1] + 118 * Math.sin(Math.PI / 9)}A118 118 0 0 0 ${O[0] - 118 * Math.cos(Math.PI / 2.4)} ${O[1] + 118 * Math.sin(Math.PI / 2.4)}" fill="none" stroke="var(--ink-2)" stroke-width="2" marker-end="url(#ah)"/>` + D.t(O[0] - 150, O[1] + 110, 'rotation', 'bs', 'end') +
    `<g data-v="a">` + D.hs('n', BL(O)) + D.t(745, 120, 'N at O:', 'lb', 'start') + D.t(745, 138, 'zero thrust', 'lb', 'start') + D.t(430, 340, 'Steering centre N on the rotor centre O: every blade runs along its path – no thrust', 'bs') + `</g>` +
    `<g data-v="b">` + D.hs('n', BL([O[0], O[1] - 40])) + NP([O[0], O[1] - 40]) + TH(O[0] + 70, O[1]) + D.t(745, 120, 'N moved up:', 'lb', 'start') + D.t(745, 138, 'thrust → right', 'lb', 'start') + D.t(430, 340, 'N moved off centre: the blades pitch through each turn – thrust acts at right angles to O–N', 'bs') + `</g>` +
    `<g data-v="c">` + D.hs('n', BL([O[0] + 40, O[1]])) + NP([O[0] + 40, O[1]]) + TH(O[0], O[1] + 70) + D.t(745, 120, 'N moved right:', 'lb', 'start') + D.t(745, 138, 'thrust ↓ down', 'lb', 'start') + D.t(430, 340, 'Move N the other way and the thrust turns with it – no slewing of the unit', 'bs') + `</g>` +
    D.t(430, 360, 'Distance O–N sets how much thrust, direction of O–N sets which way; the side depends on the rotation sense', 'bs'),
  steps: [
    { t: 'Zero thrust', d: 'With the steering centre N on the rotor centre O, each blade simply follows its circular path – no thrust, even though the rotor turns.', show: ['a'] },
    { t: 'Thrust one way', d: 'The servomotors move the control rod so that N moves off centre. Each blade now pivots as it goes round, and the rotor gives thrust at right angles to the line O–N. The further N moves, the more thrust.', show: ['b'] },
    { t: 'Thrust another way', d: 'Moving N in a different direction turns the thrust with it – in any direction, without turning the unit. This is why the VSP answers quickly in DP, on tugs and on double-ended ferries.', show: ['c'] }],
  keys: {
    mo: ['Drive', 'Conventional VSP: electric motor or engine through a speed-reduction gear. eVSP: a permanent-magnet synchronous motor built into the propeller, with no separate gearbox.'],
    sv: ['Hydraulic servomotors', 'Two servomotors move the control rod and so the steering centre N – one for each direction of movement. Their hydraulic supply and position feedback belong in the readiness chain.'],
    rc: ['Rotor casing', 'Turns with the drive, flush with the hull bottom, and carries the blades.'],
    bl: ['Blades', 'Hang vertically below the hull; each pivots about its own axis as the rotor turns.'],
    gd: ['Guard plate', 'Protects the blades from grounding and debris and helps at low speed.'],
    n: ['Blades (top view)', 'Each blade is set at right angles to the line from the blade to N – the cycloidal kinematics.'] } }); };
  const S = [
    ['overview', '🌀', 'Voith-Schneider overview', () =>
      `<p>The <b>Voith-Schneider propeller (VSP)</b> is a cycloidal propeller: a rotor turns about a vertical axis in the hull bottom, and its blades hang down into the water. As the rotor turns, every blade also pivots about its own axis, and that pivoting sets both how much thrust there is and which way it points. There is no preferred thrust direction and the unit itself never turns. The power train, readiness chain, emergency stop, protection and sea trials common to all thrusters are in the ${OV} guide.</p>` +
      TB(['Item', 'Voith-Schneider', 'Azimuth thruster'], [
        ['How the thrust direction changes', 'By changing the blade pivoting (steering centre N) – no part of the unit turns', 'By slewing the whole unit round with steering motors'],
        ['How the thrust amount changes', 'By how far N is moved from the rotor centre', 'By propeller speed (FP) or pitch (CP)'],
        ['Steering parts', 'Two hydraulic servomotors and the blade kinematics', 'Slewing bearing, steering motors, slip ring'],
        ['Underneath', 'Vertical blades with a guard plate below', 'Propeller, often in a nozzle'],
        ['Typical use', 'Tugs, double-ended ferries, offshore and wind service vessels (eVSP)', 'DP vessels, tugs, OSVs, propulsion']]) + NF1() + NOTE
    ],
    ['parts', '⚙️', 'Main parts & control', () =>
      L([
        '<b>Rotor casing</b> – flush with the hull bottom, carries the blades and turns with the drive.',
        '<b>Blades</b> – hang vertically; each pivots about its own axis through the kinematics as the rotor turns.',
        '<b>Kinematics and control rod</b> – a linkage passes the motion of the control rod to every blade. The position of the rod’s lower end – the steering centre N – sets the amplitude and phase of the blade pivoting.',
        '<b>Hydraulic servomotors</b> – two servomotors move the control rod in two directions; they are the “steering gear” of the VSP.',
        '<b>Position feedback</b> – sensors report the servomotor / steering-centre position back to the control system.',
        '<b>Drive</b> – conventional VSPs are driven by an electric motor or an engine through speed-reduction gearing; the electric eVSP has a permanent-magnet synchronous motor built into the propeller.',
        '<b>Guard plate</b> – under the blades; protects them from grounding and debris.']) +
      H('Control') + L([
        'Lever, joystick or DP commands are turned into two set-points for the servomotors (the position of N).',
        'Command and feedback are compared, as on an azimuth: a lasting difference gives a follow-up alarm and DP may deselect the unit.',
        'Know the designed safe state on loss of servo pressure or feedback for your vessel – it is maker- and installation-specific.']) + NOTE
    ],
    ['evsp', '🔌', 'Electric VSP (eVSP)', () =>
      L([
        'Voith launched the eVSP in 2020: a permanent-magnet synchronous motor is built into the propeller, so the separate motor and the two-stage speed reduction of a conventional VSP are no longer needed.',
        'Voith supplies eVSPs to offshore wind service vessels – for example eight units for four Østensjø vessels built by Gondan.',
        'ETO points: the motor is always VFD-fed; a PM motor generates voltage whenever it turns – the windmilling warning in the ' + A('thrusterpod.html', 'Pods & Rim-Driven') + ' guide applies; motor insulation and cooling are now part of the propeller.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'Whether you have a conventional VSP or an electric eVSP, and how it is driven.',
        'How the position of the <b>steering centre N</b> sets thrust amount and direction, and the two servomotors and feedback that move it.',
        'The designed safe state on loss of servo pressure or feedback on your vessel.',
        'How to check thrust direction and amount against the lever / joystick from every station – especially after maintenance.',
        'eVSP: the PM motor generates voltage whenever it turns – the windmilling precautions apply.',
        'Oil samples and seal condition: water in oil means a blade or casing seal leak.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & faults', () =>
      TB(['Interval (typical)', 'Task'], [
        ['Daily', 'Alarm list, servo and lube oil pressures and levels, leakage, noise and vibration'],
        ['Before manoeuvring / DP', 'Thrust direction and amount checked against the lever / joystick from every station'],
        ['3-monthly', 'Oil samples (water, metals), feedback calibration check'],
        ['Docking / per maker', 'Blades and blade seals, kinematics, guard plate, rotor casing seals, anodes']]) +
      TB(['Symptom', 'Likely causes', 'Checks'], [
        ['Thrust in the wrong direction', 'Feedback or calibration error, wrong sign after maintenance', 'Stop using the unit; check calibration and signs from every station'],
        ['Slow or no response', 'Low servo pressure, valve fault, feedback fault', 'Servo pressure and filters, valve operation, feedback signals'],
        ['Follow-up alarm', 'Servo or feedback problem, mechanical friction', 'Compare command and feedback; check servo pressure'],
        ['Water in oil', 'Blade or casing seal leakage', 'Oil sample; inform the chief engineer'],
        ['Vibration or noise', 'Blade damage, debris, damaged guard plate, bearing wear', 'Trend; inspect at the next opportunity']]) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () => '<p>Public sources used to check the facts in this guide. Links open the maker’s or publisher’s own page in a new tab; pages can move or change. Your vessel’s maker manuals, class rules and FMEA always come first.</p><ol class=\"srcs\"><li><a href=\"https://voith.com/corp-en/products-services/drives-transmissions/electric-voith-schneider-propeller.html\" target=\"_blank\" rel=\"noopener\">Voith – Electric Voith Schneider Propeller (eVSP)&nbsp;↗</a></li><li><a href=\"https://voith.com/corp-en/news-room/press-releases/2020-06-17_vt_voith-presents-innovative-electric-voith-schneider-propeller.html\" target=\"_blank\" rel=\"noopener\">Voith – Voith presents innovative electric Voith Schneider Propeller (press release, 17 June 2020)&nbsp;↗</a></li><li><a href=\"https://www.wartsila.com/encyclopedia/term/voith-schneider-propulsor-(vsp)-cycloidal-propeller\" target=\"_blank\" rel=\"noopener\">Wärtsilä Encyclopedia – Voith-Schneider propulsor (VSP), cycloidal propeller&nbsp;↗</a></li><li><a href=\"https://web.itu.edu.tr/takinaci/dersler/advpropsys/week_10/VoithScneiderProp.pdf\" target=\"_blank\" rel=\"noopener\">Istanbul Technical University, Advanced Propulsion Systems lecture notes – Voith-Schneider propeller&nbsp;↗</a></li><li><a href=\"https://www.marinelog.com/technology/ostensjo-offshore-wind-quartet-to-have-electric-voith-schneider-propellers/\" target=\"_blank\" rel=\"noopener\">Marine Log – Østensjø offshore wind quartet to have electric Voith Schneider propellers&nbsp;↗</a></li><li><a href=\"https://www.marinelink.com/news/first-ever-electric-voith-schneider-485897\" target=\"_blank\" rel=\"noopener\">MarineLink – First-ever electric Voith Schneider propeller delivered&nbsp;↗</a></li><li><a href=\"https://en.wikipedia.org/wiki/Voith_Schneider_propeller\" target=\"_blank\" rel=\"noopener\">Wikipedia – Voith Schneider propeller&nbsp;↗</a></li></ol>'
    ]
  ];
  ETO.page({
    title: 'Voith-Schneider Propellers (Guide)', icon: '🌀', accent: '#1e40af',
    subtitle: 'Cycloidal propellers: how blade pivoting and the steering centre set thrust and direction, main parts and control, the electric eVSP, maintenance and faults.',
    refs: ['Maker manuals', 'Class rules', 'Vessel FMEA / operating documents', 'Voith product information'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
