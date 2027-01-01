(function () {
  const { stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const NOTE = '<p>Summary for orientation only. The ship’s approved drawings, the flag State and class rules, the company procedures and the maker’s manuals always govern.</p>';

  // ---------- Figure 1: accommodation supply ----------
  const FIG1 = () => { const D = ETO.D;
    const C = [[60, 'Cabin lighting', 'lights & reading light', 'lt'], [140, 'Socket outlets', 'desk and bed', 'so'], [220, 'Space heater', 'fixed, guarded', 'ht'], [300, 'Shaver supply unit', 'isolating transformer', 'sh']];
    let s =
      D.box(20, 152, 140, 56, 'Main switchboard', 'or section board', 'msb') +
      D.w('160,180 180,180') + D.hbrk(180, 220, 180, 'fb', 'fb') + D.w('220,180 240,180') +
      D.box(240, 152, 160, 56, 'Accommodation DB', 'distribution board', 'adb') +
      D.w('400,180 450,180') + D.w('450,60 450,300') + D.dot(450, 180);
    C.forEach(([y, lab, sub, k]) => { s += D.dot(450, y) + D.w(`450,${y} 480,${y}`) + D.hbrk(480, 520, y, 'cb' + k, '') + D.w(`520,${y} 550,${y}`) + D.box(550, y - 26, 190, 52, lab, sub, k); });
    return ETO.fig({ id: 'supply', title: 'Accommodation supply – board to cabin (simplified – tap a part)', w: 760, h: 340, minw: 620, svg: s,
      keys: {
        msb: ['Main switchboard', 'Feeds the accommodation distribution boards, directly or through section boards, as shown on the ship’s single-line diagram.'],
        fb: ['Feeder breaker', 'Protects the cable to the accommodation board against short circuit and overload. Its rating or setting must be marked near it.'],
        adb: ['Accommodation distribution board', 'Feeds the final circuits for a group of cabins. Keep the circuit list inside the door up to date so each circuit can be found and isolated.'],
        cblt: ['Final circuit breaker', 'Every circuit is protected against short circuit and overload, with the circuit capacity and the device rating marked on or near it (MSN 1671 Sch. 11).'],
        cbso: ['Final circuit breaker', 'Socket circuits are where personal appliances and overloads show up first.'],
        cbht: ['Final circuit breaker', 'Heater circuits carry a steady high load – check terminals for heat.'],
        cbsh: ['Final circuit breaker', 'Feeds the shaver supply unit.'],
        lt: ['Cabin lighting', 'Lighting design and emergency lighting are in the Lighting Systems guide. MGN 481: a reading light in a sleeping room should give at least 200 lumens.'],
        so: ['Socket outlets', 'Where sockets are supplied at different voltages, they must be marked and the plugs must not be interchangeable.'],
        ht: ['Space heater', 'Must be fixed in position, with no element exposed so that clothing or curtains can be scorched or set on fire (MSN 1671 Sch. 11 para 10).'],
        sh: ['Shaver supply unit', 'A safety isolating transformer supplying one device – one of the cases where exposed metal need not be earthed (MSN 1671 Sch. 11 para 1(b)).'] } }); };

  // ---------- Figure 2: typical cabin ----------
  const FIG2 = () => { const D = ETO.D;
    const s =
      D.w('20,20 740,20 740,320 20,320 20,20') + D.w('520,20 520,320') +
      D.t(270, 306, 'Cabin', 'lb') + D.t(630, 306, 'Bathroom', 'lb') +
      D.box(40, 40, 200, 80, 'Bed', 'reading light', 'bed') +
      D.box(40, 190, 200, 70, 'Desk', 'sockets & desk light', 'desk') +
      D.box(290, 40, 190, 50, 'Fire detector', 'see fire detection', 'det') +
      D.box(290, 210, 190, 50, 'Space heater', 'fixed, guarded', 'heat') +
      D.box(550, 50, 170, 50, 'Shaver supply unit', 'at the mirror', 'shav') +
      D.box(550, 170, 170, 60, 'Shower', 'wet area', 'show');
    return ETO.fig({ id: 'cabin', title: 'A typical cabin – what the ETO looks at (tap an item)', w: 760, h: 340, minw: 600, svg: s,
      keys: {
        bed: ['Bed and reading light', 'MGN 481: a reading light in a sleeping room should give at least 200 lumens. Check the lamp, switch and that nothing is hung over it.'],
        desk: ['Desk and socket outlets', 'Most personal appliances are used here. COSWP: do not overload circuits, particularly in cabins, and do not connect personal appliances without a responsible officer’s approval.'],
        det: ['Fire detector', 'Covered in the Fire Detection guide. Make sure it is not covered or disconnected.'],
        heat: ['Space heater', 'Fixed in position with a guard. COSWP: fixed heaters need suitable guards that stay in position; drying clothes on or above heaters is a fire risk.'],
        shav: ['Shaver supply unit', 'Fed through a safety isolating transformer. Shaver outlets take only shaver plugs – not a general socket.'],
        show: ['Shower and wet area', 'Electrical fittings here need an IP rating suited to water splashing, as shown on the approved drawings. Report water getting into light fittings at once.'] } }); };

  const SRC = [
    ['UK – Merchant Shipping (Cargo Ship Construction) Regulations 1997, reg. 51 general precautions against shock, fire and other hazards', 'https://www.legislation.gov.uk/uksi/1997/1509/regulation/51'],
    ['UK MCA – MSN 1671, Schedule 11: earthing of exposed metal (50 V, safety isolating transformer, double insulation), short-circuit and overload protection and marking, batteries not in sleeping spaces, fixed space heaters, insulation monitoring', 'https://assets.publishing.service.gov.uk/government/uploads/system/uploads/attachment_data/file/282016/msn1671.pdf'],
    ['UK MCA – MGN 481 (M) Amendment 1, MLC crew accommodation: reading light 200 lm, lighting levels in sleeping rooms, mess rooms and hospitals, heaters', 'https://assets.publishing.service.gov.uk/media/5aba5692e5274a1aa2d4188e/MGN_481_Amd_1_final.pdf'],
    ['UK MCA – Code of Safe Working Practices for Merchant Seafarers, 2024 edition: 3.3.4 e-cigarettes, 3.10.1 cabin circuits, 3.12.12–3.12.14 personal appliances, drying clothes, irons, 5.2.5–5.2.11 lithium-ion charging, portable appliances, heaters', 'https://assets.publishing.service.gov.uk/media/6604028ff9ab41001aeea37b/1385-WL-12464_MCA_COSWP_BLACK_AND_WHITE_v1_0-ACCESSIBLE_P2.pdf'],
    ['UK MCA – MGN 629 Part 8 (fishing vessels 15–24 m), electrical installations: sockets marked with voltage, non-interchangeable plugs, IP ratings by exposure', 'https://assets.publishing.service.gov.uk/media/5efa0fdee90e075c5582f542/MGN629_Part_8_Electrical_installations_R07.20.pdf'],
    ['US – 46 CFR 111.79-13, receptacles of different voltages or power types must not accept a plug of a different supply (from search results)', 'https://www.law.cornell.edu/cfr/text/46/111.79-13'],
    ['Shaver socket-outlets and shaver supply units to EN 61558-2-5 (Voltimum; from search results)', 'https://www.voltimum.co.uk/news/socket-outlets-shavers']];

  const S = [
    ['overview', '🛏️', 'Overview', () =>
      '<p>The accommodation has more electrical outlets, and more people plugging things in, than any other part of the ship. The installation is ordinary – lights, sockets, heaters, shaver units – but shock and fire risks rise with moisture, personal appliances and overloaded circuits.</p>' +
      TB(['Part', 'What it covers', 'ETO focus'], [
        ['Distribution boards', 'Final circuits for groups of cabins', 'Circuit list, protection, marking, insulation'],
        ['Socket outlets', 'Desk, bed, public rooms', 'Voltage marking, condition, overload'],
        ['Wet spaces', 'Bathrooms, showers, laundries', 'IP rating, shaver supply units'],
        ['Personal appliances', 'Chargers, laptops, kettles, e-cigarettes', 'Approval, inspection, charging'],
        ['Heaters', 'Fixed cabin heaters', 'Fixing, guards, nothing hung on them']]) +
      L([
        'Lighting design, emergency and self-contained lighting: ' + A('lightingguide.html', 'Lighting Systems') + '.',
        'Fire detectors in the accommodation: ' + A('firedet.html', 'Fire Detection – Ships') + '.',
        'Heating and hot water: ' + A('hotwater.html', 'Hot Water, Heating &amp; Legionella') + '.']) + NOTE
    ],
    ['dist', '🔌', 'Distribution boards & final circuits', () =>
      FIG1() +
      L([
        'Accommodation distribution boards are fed from the main switchboard or a section board, as shown on the single-line diagram.',
        'Every separate circuit must be protected against short circuit, and against overload; the circuit’s current capacity and the rating or setting of the device must be marked on or near it (MSN 1671 Sch. 11 paras 7–8).',
        'On an insulated (IT) system, the insulation must be continuously monitored (Sch. 11 para 12). A single cabin earth fault gives an earth-fault alarm, not a trip – see ' + A('earthfault.html', 'Earth Fault Hunting') + '.',
        'Keep the circuit list in each board current, so the right cabin circuit can be isolated quickly.']) + NOTE
    ],
    ['sockets', '🔋', 'Socket outlets & shaver units', () =>
      L([
        'Where sockets are supplied at different voltages or kinds of supply, they must be clearly marked and a plug for one supply must not fit another (US rule 46 CFR 111.79-13; UK small fishing vessel standard MGN 629 8.1.8 says the same).',
        'Shaver supply units use a safety isolating transformer feeding one device – MSN 1671 Sch. 11 para 1(b) accepts this instead of earthing, up to 250 V.',
        'A shaver outlet is for shavers only. Report crew using adaptors to run other appliances from it.',
        'Check sockets for cracked faceplates, loose fixing, scorch marks and plugs that fall out.',
        'Exposed metal parts that could become live under fault must be earthed unless the equipment is at 50 V or below, fed by a safety isolating transformer for one device, or double insulated (Sch. 11 para 1).']) + NOTE
    ],
    ['wet', '🚿', 'Bathrooms & wet spaces', () =>
      FIG2() +
      L([
        'Where lamps, tools or other apparatus are used in damp spaces, special provision must be made so far as practicable to reduce the danger of shock to a minimum (MSN 1671 Sch. 11 para 2).',
        'Fittings in showers and bathrooms need an IP rating for the water they will meet. As an example, the UK standard for 15–24 m fishing vessels asks IP54 for equipment exposed to splashing and IP40 in protected areas – your ship’s drawings and class rules give the actual ratings. What the digits mean: ' + A('ipcodes.html', 'IP Protection Codes') + '.',
        'Water in a light fitting or a heater in a wet space is a shock risk – isolate it and report it.',
        'Batteries must not be installed in sleeping accommodation spaces (Sch. 11 para 9).']) + NOTE
    ],
    ['personal', '💻', 'Personal appliances & portable equipment', () =>
      L([
        'COSWP: do not connect any personal electrical appliance to the ship’s supply without a responsible officer’s approval. Some companies run vetting or portable appliance testing for items brought on board.',
        'COSWP: inspect portable electrical appliances before every use and isolate them after use; consider measuring insulation resistance before first use and regularly after that.',
        'COSWP: do not overload electrical circuits, particularly in cabins.',
        'Lithium-ion devices – laptops, phones, e-cigarettes – must not be left charging unattended (COSWP 5.2.5, 3.3.4). Use the correct charger.',
        'Hand irons must not be left standing on combustible material; switch off after use and stow safely (COSWP 3.12.14).']) + NOTE
    ],
    ['fire', '🔥', 'Cabin fire risks', () =>
      TB(['Risk', 'What COSWP / the rules say'], [
        ['Clothes drying on heaters or lights', 'Dry clothing only in designated areas – not over or close to heaters or light bulbs (COSWP 3.12.13, 5.2.11)'],
        ['Fixed heaters', 'Fixed in position; no exposed element that can scorch clothing or curtains (MSN 1671 Sch. 11 para 10); guards kept in place (COSWP 5.2.8)'],
        ['Portable heaters', 'Avoid except as temporary heating; guard them, stand them on a non-combustible sheet away from furniture (COSWP 5.2.10)'],
        ['Lithium-ion charging', 'Never leave on charge unattended (COSWP 5.2.5)'],
        ['Overloaded circuits', 'Do not overload circuits, particularly in cabins (COSWP 3.10.1)']]) +
      L(['Lithium-ion battery hazards in general: ' + A('upsguide.html', 'Battery &amp; UPS Systems') + '.']) + NOTE
    ],
    ['rules', '📜', 'Rules & guidance', () =>
      TB(['Requirement', 'Source'], [
        ['Equipment must not cause injury when handled in a proper manner', 'SI 1997/1509 reg. 51; MSN 1671 Sch. 11 para 1'],
        ['Earthing of exposed metal, with the 50 V / isolating transformer / double insulation exceptions', 'MSN 1671 Sch. 11 para 1'],
        ['Short-circuit and overload protection, ratings marked', 'MSN 1671 Sch. 11 paras 7–8'],
        ['No batteries in sleeping spaces; fixed, safe space heaters', 'MSN 1671 Sch. 11 paras 9–10'],
        ['Insulation monitoring of unearthed systems', 'MSN 1671 Sch. 11 para 12'],
        ['Lighting levels in sleeping rooms, mess rooms, hospitals', 'MGN 481 Amd 1, 7 and annex'],
        ['Personal appliances, cabin circuits, heaters, charging', 'COSWP (2024) ch. 3 and 5'],
        ['Sockets of different voltages not interchangeable', '46 CFR 111.79-13 (US); MGN 629 8.1.8 (UK fishing vessels)']]) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'Where each accommodation distribution board is, what feeds it, and which circuits serve which cabins.',
        'The company rules for personal appliances and any appliance testing scheme.',
        'How to find a cabin earth fault on an insulated system without disturbing more crew than needed.',
        'Which sockets are on which voltage, and how they are marked.',
        'That cabin rounds and safety inspections are a chance to spot overloaded adaptors, covered heaters and unattended charging.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & tests', () =>
      TB(['Check', 'Notes'], [
        ['Distribution boards', 'Circuit list current, ratings marked, terminals tight, no heat marks'],
        ['Insulation resistance of final circuits', 'With appliances unplugged – see ' + A('irtesting.html', 'Insulation Resistance Testing')],
        ['Socket outlets', 'Faceplates, fixing, scorch marks, voltage marking'],
        ['Shaver supply units', 'Output, casing, outlet condition'],
        ['Fixed heaters', 'Fixing, guards, thermostat, nothing stored on or over them'],
        ['Wet-space fittings', 'Seals, water ingress, corrosion'],
        ['Personal appliances', 'As the company scheme says (inspection / testing)']]) +
      L(['Plan the jobs in the PMS – see ' + A('maintenance.html', 'Preventive Maintenance &amp; Spares') + '.']) + NOTE
    ],
    ['trouble', '🧰', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely causes', 'Check'], [
        ['Cabin circuit trips when a kettle or heater is used', 'Overload – too many appliances on one circuit', 'Load on the circuit; personal appliances'],
        ['Breaker trips at once on reset', 'Short circuit in wiring or an appliance', 'Unplug everything, reset, then reconnect one by one'],
        ['Earth-fault alarm, traced to an accommodation board', 'Wet fitting, damaged appliance or cable', 'Open circuits one at a time; check wet spaces first'],
        ['Shaver unit dead', 'Supply, unit fuse or thermal protection, transformer', 'Supply at the unit; unit protection'],
        ['Warm socket or plug', 'Loose terminal, worn contacts, overload', 'Isolate; check terminals and contacts; replace damaged parts'],
        ['Light flickers in a bathroom', 'Water ingress, loose connection, failing driver', 'Isolate; check seals and terminals']]) +
      L(['General method: ' + A('troubleshoot.html', 'Troubleshooting Assistant') + '.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>Regulations, notices and codes used to check the facts on this page. Links open in a new tab; pages can move or change.</p>' + sourceList(SRC)
    ]
  ];
  ETO.page({
    title: 'Cabin & Accommodation Electrical (Guide)', icon: '🛏️', accent: '#b45309',
    subtitle: 'The accommodation electrical installation for the ETO: distribution boards and final circuits, socket outlets and shaver supply units, bathrooms and wet spaces, personal appliances, cabin fire risks, the rules, maintenance and troubleshooting.',
    refs: ['MSN 1671 Sch. 11', 'MGN 481', 'COSWP'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
