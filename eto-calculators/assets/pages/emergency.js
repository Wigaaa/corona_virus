(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const OL = arr => `<ol class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ol>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const X = (u, t) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}&nbsp;↗</a>`;
  const DONT = arr => `<div class="verdict warn"><span>⛔</span><span><b>Do not:</b> ${arr.join(' · ')}</span></div>`;
  const NOTE = '<p>First actions only. The ship’s emergency procedures, muster list, drills and the master’s and chief engineer’s orders always govern.</p>';
  const F1 = () => { const D = ETO.D;
    return ETO.fig({ id: 'xbo', title: 'Blackout recovery – typical sequence', w: 880, h: 300, minw: 680,
      svg: D.box(30, 40, 220, 56, '1 · Blackout', 'tell the bridge, call the CE', 'b1', 'b1') + D.box(330, 40, 220, 56, '2 · Emergency power', 'emergency generator on the ESB', 'b2', 'b2') + D.box(630, 40, 220, 56, '3 · Standby generator', 'auto start – or start by hand', 'b3', 'b3') +
        D.box(630, 200, 220, 56, '4 · Restart essentials', 'one at a time, in sequence', 'b4', 'b4') + D.box(330, 200, 220, 56, '5 · Find the cause, log', 'before normal operation', 'b5', 'b5') +
        D.pa('250,68 326,68') + D.pa('550,68 626,68') + D.pa('740,96 740,196') + D.pa('630,228 554,228'),
      steps: [
        { t: 'Blackout', d: 'Stay calm, tell the bridge briefly what has happened and call the chief engineer and extra hands (Marine Insight).', live: ['b1'] },
        { t: 'Emergency power', d: 'The emergency generator should start automatically and feed the emergency switchboard – SOLAS sets a maximum of 45 seconds for supplying the required load. Check that emergency lighting, steering and the emergency fire pump are available.', live: ['b2'] },
        { t: 'Standby generator', d: 'The standby generator should start and take load automatically. If it has not, start it by hand (ICS emergency checklist). Check its breaker closed onto the dead bus.', live: ['b3'] },
        { t: 'Restart essentials', d: 'Start essential machinery one at a time in the order of the ship’s procedure (ICS checklist: sequential start), so the generator is not overloaded and trips again.', live: ['b4'] },
        { t: 'Find the cause, log', d: 'Read the generator and breaker trip flags and the PMS event log. CHIRP reports a case where the standby generator had been left out of “Auto”, which stopped automatic recovery.', live: ['b5'] }],
      keys: { b1: ['Blackout', 'Loss of all main power.'], b2: ['Emergency power', 'Emergency generator and emergency switchboard.'], b3: ['Standby generator', 'Auto start or manual start.'], b4: ['Restart essentials', 'One at a time, ship’s order.'], b5: ['Find the cause', 'Trip flags, PMS log, record.'] } }); };
  const F2 = () => { const D = ETO.D;
    return ETO.fig({ id: 'xsb', title: 'Main and emergency switchboard link – typical arrangement', w: 860, h: 440, minw: 680,
      svg: D.bush(40, 470, 70, 'msb', 'm', 'Main switchboard (MSB)') + D.bush(520, 830, 70, 'esb', 'esb', 'Emergency switchboard (ESB)') +
        D.dot(130, 70) + D.brk(130, 70, 171, 'g1b', 'g1b', 'm') + D.gen(130, 190, 'G1', 'g1', 'm') +
        D.dot(290, 70) + D.brk(290, 70, 171, 'g2b', 'g2b', 'm') + D.gen(290, 190, 'G2', 'g2', 'm') +
        D.dot(420, 70) + D.brk(420, 70, 140, 'icb', 'icb', 'ic') + D.w('420,140 420,160 570,160 570,140', 'ic') + D.brk(570, 70, 140, 'iec', 'iec', 'ic') + D.dot(570, 70) + D.hs('icl', D.t(495, 182, 'interconnector', 'bs')) +
        D.dot(780, 70) + D.brk(780, 70, 171, 'egb', 'egb', 'eg') + D.gen(780, 190, '', 'eg', 'eg') + D.t(780, 232, 'Emergency gen.', 'lb') +
        D.dot(615, 70) + D.brk(615, 70, 250, 'esf', '', 'esl') + D.box(535, 250, 160, 46, 'Emergency services', 'steering, fire pump, lights', 'esl', 'esl') +
        D.dot(720, 70) + D.brk(720, 70, 200, 'trf', '', 'esl') + D.w('720,200 720,300', 'esl') + D.box(700, 300, 150, 46, 'Transitional loads', 'e.g. emergency lighting', 'trl', 'esl bat') + D.w('775,384 775,346', 'bat') + D.box(700, 384, 150, 44, 'Battery / UPS', 'transitional supply', 'bat', 'bat'),
      steps: [
        { t: 'Normal operation', d: 'The main generators feed the main switchboard, and the emergency switchboard is fed from it through the interconnector. The emergency generator is on standby.', live: ['m', 'ic', 'esb', 'esl'], open: ['egb'] },
        { t: 'Blackout', d: 'The main generator breakers have tripped and both switchboards are dead. Batteries keep the transitional loads (for example emergency lighting) going until the emergency generator is on.', live: ['bat'], open: ['g1b', 'g2b', 'egb'] },
        { t: 'Emergency generator on', d: 'The emergency generator starts and its breaker closes onto the emergency switchboard. The interconnector is open, so the emergency generator feeds only the emergency switchboard.', live: ['eg', 'esb', 'esl'], open: ['g1b', 'g2b', 'iec'] },
        { t: 'Main power restored', d: 'A main generator is back on the main switchboard. The emergency switchboard is fed through the interconnector again – changeover per the ship’s system – and the emergency generator is stopped and returned to Auto.', live: ['m', 'ic', 'esb', 'esl'], open: ['egb'] }],
      keys: {
        msb: ['Main switchboard', 'Fed by the main generators.'], esb: ['Emergency switchboard', 'Feeds the emergency services. Located away from the main machinery spaces.'],
        g1: ['Main generator', 'One of the main diesel generators.'], g2: ['Main generator', 'One of the main diesel generators.'],
        g1b: ['Generator breaker', 'Opens on a fault or blackout.'], g2b: ['Generator breaker', 'Opens on a fault or blackout.'],
        icb: ['Interconnector breaker (MSB end)', 'Feeds the emergency switchboard from the main switchboard in normal operation.'], iec: ['Interconnector breaker (ESB end)', 'Typically opens on loss of main power so the emergency generator does not feed back into the main switchboard. Check your own single-line diagram.'], icl: ['Interconnector', 'Cable link between the two switchboards.'],
        eg: ['Emergency generator', 'Starts automatically on loss of main power. SOLAS II-1 regulations 42 (passenger) and 43 (cargo) set its duties.'], egb: ['Emergency generator breaker', 'Closes onto the dead emergency switchboard.'],
        esf: ['Feeder', 'Outgoing feeder to emergency services.'], trf: ['Feeder', 'Feeder to the transitional loads; the battery takes over when the switchboard is dead.'], trl: ['Transitional loads', 'Loads kept alive by batteries until the emergency generator is on, for example emergency lighting. In normal operation they are fed from the emergency switchboard (typical).'], esl: ['Emergency services', 'For example steering gear, emergency fire pump, emergency lighting, communications – see the ship’s load list.'],
        bat: ['Battery / UPS', 'Transitional or battery supply for the first seconds. When a transitional source is required, and for how long, is set in SOLAS II-1/42–43 – check the text and the ship’s documents.'] } }); };
  const F3 = () => { const D = ETO.D;
    return ETO.fig({ id: 'xsg', title: 'Steering gear supplies and changeover – typical arrangement', w: 860, h: 380, minw: 680,
      svg: D.bush(40, 380, 60, 'msb', 'mb', 'Main switchboard') + D.bush(480, 820, 60, 'esb', 'eb', 'Emergency switchboard') +
        D.dot(200, 60) + D.brk(200, 60, 140, 'f1', 'f1', 'm1') + D.box(130, 140, 140, 44, 'Starter 1', 'in steering gear room', 'st1', 'm1') + D.w('200,184 200,214', 'm1') + D.box(130, 214, 140, 44, 'Pump unit 1', '', 'p1', 'm1') +
        D.dot(660, 60) + D.brk(660, 60, 140, 'f2', 'f2', 'm2') + D.box(590, 140, 140, 44, 'Starter 2', 'in steering gear room', 'st2', 'm2') + D.w('660,184 660,214', 'm2') + D.box(590, 214, 140, 44, 'Pump unit 2', '', 'p2', 'm2') +
        D.box(330, 310, 200, 50, 'Rudder actuator', 'hydraulic', 'ra', 'sg') +
        `<g data-v="a">` + D.pa('200,258 200,335 326,335') + `</g><g data-v="b">` + D.pa('660,258 660,335 534,335') + `</g>` +
        `<g data-v="b">` + D.t(430, 140, 'pump 1 lost', 'warn') + D.t(430, 160, 'start pump 2', 'bs') + `</g>`,
      steps: [
        { t: 'Normal – pump unit 1 running', d: 'Pump unit 1 is fed from the main switchboard and moves the rudder. Pump unit 2 is ready on its own feeder.', show: ['a'], live: ['mb', 'm1', 'eb', 'sg'], open: [] },
        { t: 'Pump 1 lost – change over', d: 'With the main supply or pump 1 lost, start pump unit 2 at once (from the bridge or locally). SOLAS requires an alternative power supply to come on automatically within 45 seconds where it applies, from the emergency source or an independent source in the steering gear room.', show: ['b'], live: ['eb', 'm2', 'sg'], open: ['f1'] }],
      keys: {
        msb: ['Main switchboard', 'Feeds one steering gear circuit.'], esb: ['Emergency switchboard', 'Can feed the other circuit (typical arrangement – check the single-line diagram).'],
        f1: ['Feeder 1', 'Steering gear circuit from the main switchboard.'], f2: ['Feeder 2', 'Steering gear circuit via the emergency switchboard.'],
        st1: ['Starter 1', 'Local start / stop in the steering gear room; remote start from the bridge.'], st2: ['Starter 2', 'Local start / stop in the steering gear room; remote start from the bridge.'],
        p1: ['Pump unit 1', 'Electric motor and hydraulic pump.'], p2: ['Pump unit 2', 'Electric motor and hydraulic pump.'],
        ra: ['Rudder actuator', 'Hydraulic rams or rotary vane moving the rudder.'] } }); };
  const F4 = () => { const D = ETO.D;
    const cyl = (x, lab, ok, line1, line2, k) => D.hs(k, `<rect x="${x - 26}" y="70" width="52" height="130" rx="18" fill="color-mix(in srgb,var(--ink-2) 16%,var(--card))" stroke="var(--ink-2)" stroke-width="1.6"/><rect x="${x - 8}" y="52" width="16" height="20" rx="3" fill="var(--ink-2)"/>`) +
      D.t(x, 140, lab, 'bl') + `<text x="${x}" y="246" text-anchor="middle" style="font-size:30px;font-weight:800;fill:${ok === 1 ? '#2563eb' : ok === 2 ? '#d97706' : '#dc2626'}">${ok === 1 ? '✓' : ok === 2 ? '!' : '✗'}</text>` + D.t(x, 274, line1, 'lb') + D.t(x, 292, line2, 'bs');
    return ETO.fig({ id: 'xfx', title: 'Extinguishers on live electrical equipment', w: 860, h: 320, minw: 680,
      svg: D.t(430, 30, 'WHICH EXTINGUISHER ON LIVE ELECTRICAL EQUIPMENT?', 'zn') +
        cyl(120, 'CO₂', 1, 'Yes – first choice', 'fire may re-ignite; confined space', 'co') + cyl(330, 'Powder', 2, 'Yes, with care', 'mess, poor cooling', 'pw') +
        cyl(540, 'Water', 0, 'No', 'conducts – shock risk', 'wa') + cyl(750, 'Foam', 0, 'No', 'unless dielectric-tested', 'fo'),
      keys: {
        co: ['CO₂', 'The usual extinguisher for electrical risks. The gas disperses quickly, so the fire can re-ignite if the heat source remains; avoid using it in a small confined space.'],
        pw: ['Dry powder', 'Some fire services state powder can be used on electrical equipment up to 1000 V; it makes a mess and cools poorly. Follow the ship’s fire plan.'],
        wa: ['Water', 'Do not use on live electrical equipment – risk of electric shock.'],
        fo: ['Foam', 'Standard foam is not for live electrical equipment. Only extinguishers marked as dielectrically tested may be used near live equipment, as marked.'] } }); };
  const SRC = [
    ['Marine Insight – Blackout situation on a ship: first steps', 'https://www.marineinsight.com/guidelines/blackout-situation-on-a-ship-what-are-the-first-steps-that-should-be-taken/'],
    ['ICS – Emergency checklists (ERPG2)', 'https://www.ics-shipping.org/crm_common/assets/resources/ics_erpg2_c_emergency_checklists.pdf'],
    ['DNV – Blackouts: causes, prevention, effective recovery', 'https://www.dnv.com/news/2024/11-statutory-blackouts-causes-prevention-effective-recovery/'],
    ['CHIRP Maritime – standby generator not left on Auto (report)', 'https://chirp.co.uk/?p=19038'],
    ['Professional Mariner – Safety alert: restoring main power supply after blackout', 'https://professionalmariner.com/safety-alert-restoring-main-power-supply-after-blackout/'],
    ['Maritime Page – Ship blackout at sea: SOLAS bridge procedures', 'https://maritimepage.com/what-happens-if-a-ship-loses-power/'],
    ['IMO MSC.1/Circ.1416 – Unified interpretations of SOLAS II-1/28 and 29 (Traficom copy)', 'https://www.traficom.fi/files/media/regulation/22635-MSC_1-Circ_1416_-_Tulkinta_SOLAS_II-1_28_seka_II-1_29.pdf'],
    ['SOLAS II-1 regulation 43 – emergency source in cargo ships (Dutch government copy)', 'https://wetten-overheid.nl/wet/BWBV0003264/artikel/43'],
    ['Johnson Controls – How to extinguish electrical fires', 'https://johnsoncontrols.co.uk/insights/2022/blogs/how-to-extinguish-electrical-fires'],
    ['Safelincs – Extinguisher types for live electrical equipment', 'https://www.safelincs.co.uk/blog/2025/06/18/fire-extinguisher-types-electrical-equipment/'],
    ['FIA – The 2023 revision of BS 5306-8', 'https://www.fia.uk.com/static/7c8375da-f4fc-4247-a2de44505dcaa05d/The-2023-revision-of-BS-5306-8.pdf'],
    ['St John Ambulance – Electrocution first aid', 'https://www.sja.org.uk/first-aid-advice/electrocution/'],
    ['Better Health Channel (Victoria) – Electric shock', 'https://www.betterhealth.vic.gov.au/health/HealthyLiving/electric-shock'],
    ['UCL – Electrical shock contingency plan', 'https://intranet.ee.ucl.ac.uk/safety/accidents-injuries-and-emergencies/contingency-plans/electrical-shock']];
  const S = [
    ['overview', '🚨', 'Overview', () =>
      '<p>Short first-action cards for the electrical emergencies an ETO is most likely to face. Read them before you need them, and match them to the ship’s own procedures and drills.</p>' +
      TB(['Rule', 'What it says (summary)', 'Where'], [
        ['Emergency source', 'Supplies the required load as quickly as safe and practicable, maximum 45 seconds', 'SOLAS II-1/42 (passenger), 43 (cargo)'],
        ['Endurance (cargo ships)', '18 hours for the listed emergency loads, e.g. navigation lights', 'SOLAS II-1/43'],
        ['Steering gear', 'Alternative power supply automatically within 45 seconds, from the emergency source or an independent source in the steering gear room', 'SOLAS II-1/29'],
        ['Steering duration', 'At least 30 minutes for ships of 10,000 GT and upwards, 10 minutes for others', 'MSC.1/Circ.1416']]) +
      '<p>Summaries from secondary copies of the texts – check the current consolidated SOLAS and the ship’s documents for the exact wording.</p>' +
      TB(['Card', 'Section'], [['Blackout', 'Blackout'], ['Electrical fire', 'Electrical fire'], ['Electric shock casualty', 'Electric shock'], ['Steering gear / propulsion power loss', 'Steering & propulsion']]) +
      `<p>See also: ${A('troubleshoot.html', 'Troubleshooting Assistant')} (generator and breaker flowcharts), ${A('pmsguide.html', 'Power Management (PMS)')}, ${A('earthfault.html', 'Earth Fault Hunting')}.</p>` + NOTE
    ],
    ['blackout', '🌑', 'Blackout', () =>
      OL([
        '<b>Tell the bridge</b> what has happened and call the chief engineer and extra hands.',
        '<b>Check emergency power:</b> emergency generator running and on the emergency switchboard, emergency lighting, steering gear and emergency fire pump available.',
        '<b>Standby generator:</b> if it has not started and taken load, start it by hand and close its breaker (ICS checklist).',
        '<b>Before reclosing anything</b>, look at the trip flags on the generator breakers and the PMS alarms – do not close again and again onto the same fault.',
        '<b>Restart essential machinery one at a time</b> in the ship’s order (for example lube oil, cooling water and fuel pumps, steering gear, control air).',
        '<b>Main engine</b> restart only on the chief engineer’s and bridge’s instructions, per the procedure.',
        '<b>Afterwards:</b> stop the emergency generator and return it to Auto, return the standby generator to Auto, record and investigate the cause.']) +
      DONT(['close a breaker repeatedly onto a fault', 'start all large consumers at once', 'leave the standby or emergency generator out of Auto']) +
      F1() + F2() + NOTE
    ],
    ['fire', '🔥', 'Electrical fire', () =>
      OL([
        '<b>Raise the alarm</b> and tell the bridge – location and what is burning.',
        '<b>Isolate the supply</b> if you can do it safely – from the feeder breaker on the switchboard or remotely, not by reaching into the fire.',
        '<b>Fight it only if it is small and you have an escape route</b>, with a CO₂ or other extinguisher suitable for electrical equipment.',
        '<b>Never use water or standard foam</b> on live electrical equipment.',
        '<b>After CO₂</b> keep watch for re-ignition; ventilate before anyone works there, and do not stay in a small space full of CO₂.',
        '<b>Switchboard room or larger fire:</b> withdraw and follow the fire plan and muster list – fixed systems are released only per the ship’s procedure.']) +
      DONT(['use water or standard foam on live equipment', 'open a burning switchboard panel', 'stay in a confined space after discharging CO₂']) +
      F4() + NOTE
    ],
    ['shock', '⚡', 'Electric shock', () =>
      OL([
        '<b>Do not touch the casualty</b> until the supply is switched off.',
        '<b>Switch off or isolate the supply</b> – the nearest switch, breaker or emergency stop.',
        '<b>If you cannot switch off</b>, stand on dry insulating material and move the source or the casualty away with a dry non-conducting object (wood, plastic, cardboard).',
        '<b>Raise the alarm:</b> bridge, the ship’s medical officer, and radio medical advice as the ship’s procedure says.',
        '<b>Once contact is broken</b>, check breathing and response and start CPR if needed; treat burns.',
        '<b>Everyone who has had an electric shock needs medical attention</b>, even if they seem unharmed.',
        '<b>High voltage:</b> do not approach until the HV system has been isolated and earthed by an authorised person.']) +
      DONT(['touch the casualty while the supply is on', 'use anything wet or metal to move the source', 'let the casualty go back to work without medical advice']) + NOTE
    ],
    ['steering', '🧭', 'Steering & propulsion', () =>
      H('Steering gear power loss') + OL([
        '<b>Tell the bridge at once</b> – they must know steering is affected.',
        '<b>Start the other pump unit</b> from the bridge or locally in the steering gear room.',
        '<b>If remote control fails</b>, go to local (emergency) steering in the steering gear room, with communication to the bridge.',
        '<b>Check the feeders:</b> steering gear breakers on the main and emergency switchboards, starter overloads and alarms.',
        '<b>Find the cause</b> before returning the failed unit to service; record the event.']) +
      F3() +
      H('Propulsion power loss') + OL([
        '<b>Tell the bridge</b> and the chief engineer immediately.',
        '<b>Check the power supply first:</b> partial blackout, propulsion or main engine auxiliaries tripped (lube oil, cooling, fuel pumps) – restart standby pumps.',
        '<b>Read the alarms and trip flags</b> on the propulsion drive or main engine control system before resetting.',
        '<b>Restart</b> only per the maker’s and the ship’s procedure and with the bridge informed.']) +
      DONT(['reset a propulsion or steering trip without telling the bridge', 'leave the steering gear room unmanned during local steering']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'Where the <b>emergency generator</b> and <b>emergency switchboard</b> are, how the emergency generator starts automatically, and how to start it by hand and put it on the emergency switchboard.',
        'How the emergency switchboard is fed – from the main switchboard through the interconnector, and from the emergency generator when the main supply fails – and what the <b>transitional source</b> (battery / UPS) feeds.',
        'How the standby generator starts and closes automatically, and how to do it by hand.',
        'How to read the generator breaker <b>trip flags</b> and PMS alarms before reclosing anything.',
        'The ship’s order for restarting essential machinery after a blackout.',
        'Steering gear: where the pump-unit breakers are on the main and emergency switchboards, how to start the other pump unit, and how <b>local (emergency) steering</b> works with communication to the bridge.',
        'Electrical fire: how to isolate each switchboard section and feeder from a safe place, and where the extinguishers suitable for electrical equipment are.',
        'Electric shock: where to switch off the supply, the first-aid and radio medical advice procedure – and that HV casualties are approached only after an authorised person has isolated and earthed the system.',
        'Your duties on the muster list, and the SOLAS emergency-power and steering requirements summarised in the overview. Practise the cards in drills.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>Public sources used to check the facts in this guide. Links open in a new tab; pages can move or change.</p>' +
      `<ol class="srcs">${SRC.map(([t, u]) => `<li>${X(u, t)}</li>`).join('')}</ol>`
    ]
  ];
  ETO.page({
    title: 'Emergency First Actions (Guide)', icon: '🚨', accent: '#be185d',
    subtitle: 'First-action cards for blackout, electrical fire, electric shock and steering / propulsion power loss – with the emergency switchboard link, blackout recovery and steering gear supplies drawn.',
    refs: ['SOLAS II-1/29, 42, 43', 'MSC.1/Circ.1416', 'ICS checklists'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
