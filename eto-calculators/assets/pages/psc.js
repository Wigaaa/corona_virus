(function () {
  const { stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const NOTE = '<p>Summary for orientation only. Each PSC regime has its own procedures and targeting rules, and the PSC officer’s professional judgement decides each case. The flag State’s law and the ship’s own procedures always govern.</p>';
  const AR = (pts, p) => `<polyline class="ar" data-p="${p}" points="${pts}" marker-end="url(#ah)"/>`;

  // ---------- Figure 1: the PSC inspection, step by step ----------
  const FIG1 = () => { const D = ETO.D;
    const s =
      D.box(20, 30, 150, 56, 'Ship selected', 'targeting / risk', 'sel', 'a') + AR('170,58 208,58', 'a1') +
      D.box(210, 30, 170, 56, 'Initial inspection', 'certificates, condition', 'ini', 'b') + AR('380,58 418,58', 'b1') +
      D.box(420, 30, 150, 56, 'Clear grounds?', 'found by the PSCO', 'cg', 'c') + AR('570,58 608,58', 'c0') + D.t(589, 50, 'no', 'bs') +
      D.box(610, 30, 130, 56, 'Report', 'copy to the master', 'rep', 'd') +
      AR('495,86 495,188', 'c1') + D.t(503, 140, 'yes', 'bs', 'start') +
      D.box(420, 190, 150, 56, 'More detailed', 'tests & crew drills', 'mdi', 'e') + AR('418,218 382,218', 'e1') +
      D.box(210, 190, 170, 56, 'Deficiencies', 'rectify before sailing', 'def', 'f') + AR('208,218 172,218', 'f1') +
      D.box(20, 190, 150, 56, 'Detention', 'clearly hazardous', 'det', 'g') +
      D.w('95,246 95,276 675,276', 'r') + D.w('295,246 295,276', 'r') + D.dot(295, 276) + AR('675,276 675,88', 'r') +
      D.t(470, 270, 'rectified → released', 'bs');
    return ETO.fig({ id: 'flow', title: 'A Port State Control inspection, step by step', w: 760, h: 300, minw: 620, svg: s,
      steps: [
        { t: 'Ship selected', d: 'Each regime picks ships by risk-based targeting. Under the Paris MoU (as applied in the UK) high-risk ships, and passenger ships, oil, gas and chemical tankers and bulk carriers over 12 years old, get an expanded inspection at their periodic inspection.', live: ['a'] },
        { t: 'Initial inspection', d: 'The PSC officer (PSCO) checks the certificates and documents, the overall condition of the ship – including the engine room and accommodation – and that deficiencies from the last inspection were put right.', live: ['a1', 'b'] },
        { t: 'Clear grounds?', d: 'If the certificates are valid and the ship looks well maintained, the inspection is generally confined to reported or observed deficiencies and ends with the report. Evidence of serious non-compliance, or crew not familiar with essential procedures, is “clear grounds”.', live: ['b1', 'c'] },
        { t: 'More detailed inspection', d: 'The master is told the clear grounds and may invite the flag State or the recognized organization on board. The PSCO may ask for running tests and for crew to show essential procedures – for example starting the emergency generator.', live: ['c1', 'e'] },
        { t: 'Deficiencies', d: 'Deficiencies are recorded. The PSCO decides, having regard to the intended voyage, whether the ship may sail with some deficiencies or must put them right before departure.', live: ['e1', 'f'] },
        { t: 'Detention', d: 'Deficiencies clearly hazardous to safety, health or the environment lead to detention. The detention is not lifted until it is verified that the ship can sail safely; the ship may be allowed to go to the nearest repair yard.', live: ['f1', 'g'] },
        { t: 'Report and release', d: 'The master receives a written report of the inspection. Once rectification is verified, the ship is released and may sail.', live: ['r', 'd'] }],
      keys: {
        sel: ['Selection', 'Targeting differs between regimes. Under the Paris MoU it uses a ship risk profile; the USCG runs its own system.'],
        ini: ['Initial inspection', 'Certificates and documents, overall condition including engine room and accommodation, and follow-up of earlier deficiencies.'],
        cg: ['Clear grounds', 'Examples in the IMO procedures: missing principal equipment, invalid certificates, serious deficiencies in safety or navigation equipment, crew not familiar with essential operations, false distress alerts not cancelled, or a complaint.'],
        rep: ['Inspection report', 'A written report is given to the master after every inspection.'],
        mdi: ['More detailed inspection', 'Not every item is checked every time – the scope follows the clear grounds. Expect running tests and crew demonstrations.'],
        def: ['Deficiencies', 'Recorded against the convention requirement. A combination of less serious deficiencies may also warrant detention.'],
        det: ['Detention', 'For deficiencies clearly hazardous to safety, health or the environment. Not issued for accidental damage on the voyage if the flag State / RO were notified and repairs are under way to the port State’s satisfaction.'] } }); };

  // ---------- Figure 2: where electrical deficiencies are found ----------
  const FIG2 = () => { const D = ETO.D;
    const s =
      D.w('20,140 744,140') + D.w('20,140 34,256 700,256 744,140') + D.w('60,140 60,36 200,36 200,140') +
      D.box(68, 44, 124, 40, 'Bridge', 'nav, GMDSS, VDR', 'br') +
      D.box(68, 92, 124, 40, 'Accommodation', 'fire alarm, lighting', 'acc') +
      D.box(214, 100, 140, 40, 'Emergency gen.', 'EG, ESB', 'eg') +
      D.box(366, 100, 120, 40, 'Battery room', 'emergency, radio', 'bat') +
      D.box(590, 100, 140, 40, 'Deck & mast', 'nav lights, signals', 'fwd') +
      D.box(44, 156, 96, 40, 'Steering', 'main + aux', 'sg') +
      D.box(150, 156, 110, 40, 'ECR & MSB', 'power, breakers', 'ecr') +
      D.box(44, 204, 216, 40, 'Engine room', 'machinery, alarms, trips', 'er') +
      D.box(290, 170, 400, 60, 'Cargo area', 'tankers & gas carriers: certified safe equipment', 'cargo');
    return ETO.fig({ id: 'ship', title: 'Where PSC officers find electrical deficiencies – tap a space', w: 760, h: 270, minw: 620, svg: s,
      keys: {
        br: ['Bridge', 'Radio for distress and safety (GMDSS), navigation equipment and charts/ECDIS can all be detainable. In the UK a ship must be detained if a compulsory voyage data recorder (VDR) is not working.'],
        acc: ['Accommodation', 'Fire detection and alarm systems; emergency stops and stored-energy operation of fire and watertight doors; emergency and low-location lighting, which the PSCO may test during abandon-ship drills.'],
        eg: ['Emergency generator room', 'Failure of the emergency generator, lighting, batteries and switches is a detainable deficiency. Crew may be asked what to do before starting, which starting methods and stored energy are available, and what to do if the first starts fail.'],
        bat: ['Battery room', 'Emergency batteries and the emergency and independent power sources for radio. Crew may be asked about battery maintenance.'],
        fwd: ['Deck and mast', 'Absent, non-compliant or seriously deteriorated lights, shapes or sound signals can lead to detention.'],
        sg: ['Steering gear', 'Main and auxiliary steering gear must work. Crew may be asked which system is fitted, how the running unit is shown, and how to bring the auxiliary gear into operation.'],
        ecr: ['ECR and main switchboard', 'The electrical installation must give continuous power for propulsion and auxiliaries. With a generator out of service the PSCO checks that essential and emergency services can be kept, and may test circuit breakers if neglect is evident. Crew may be asked about standby start, blackout procedures and load sharing.'],
        er: ['Engine room', 'Inoperative or disconnected safety or control devices and malfunctioning automatic equipment or alarm systems lead the PSCO to the logbook, the failure record and running tests.'],
        cargo: ['Cargo area', 'On chemical and gas carriers: electrical installations not intrinsically safe or not to the Code, ignition sources in hazardous locations, defective gas detection. Missing non-sparking exhaust fans for cargo pump rooms. A failed inert gas system can stop cargo operations.'] } }); };

  const SRC = [
    ['UK – Merchant Shipping (Port State Control) Regulations 2026 (S.I. 2026/563): inspections, clear grounds, expanded inspections, detention, VDR rule, Schedule 3 criteria for detention', 'https://www.legislation.gov.uk/uksi/2026/563/made'],
    ['IMO – Resolution A.1185(33), Procedures for Port State Control, 2023 (clear grounds 2.4; detention ch. 3; machinery-space guidance; operational checks on emergency sources of power)', 'https://wwwcdn.imo.org/localresources/en/OurWork/IIIS/Documents/A%2033-Res.1185%20-%20PROCEDURES%20FOR%20PORT%20STATE%20CONTROL%2C%202023%20(Secretariat)%20(1).pdf'],
    ['IMO – Port State Control: nine regional regimes, the USCG, and resolution A.1206(34), Procedures for Port State Control, 2025', 'https://www.imo.org/en/ourwork/iiis/pages/port%20state%20control.aspx'],
    ['Paris MoU – 2025 Annual Report highlights (deficiency shares by area)', 'https://parismou.org/2026/07/2025-paris-mou-annual-report-port-state-control-progress-and-performance-highlights-paris'],
    ['Paris MoU / Tokyo MoU – 2019 Concentrated Inspection Campaign on emergency systems and procedures', 'https://parismou.org/sites/default/files/CIC%20report%20Emergency%20Systems%20and%20procedures%20%28public%20report%29.pdf']];

  const S = [
    ['overview', '🛂', 'What Port State Control is', () =>
      '<p><b>Port State Control (PSC)</b> is the inspection of foreign ships in a country’s ports to check that the ship, its equipment and its crew meet the international conventions. IMO calls it a “second line of defence” behind the flag State. The IMO guidance for PSC officers is resolution A.1206(34), <i>Procedures for Port State Control, 2025</i>.</p>' +
      TB(['Regime', 'Region'], [
        ['Paris MoU', 'Europe and the north Atlantic'], ['Tokyo MoU', 'Asia and the Pacific'], ['Acuerdo de Viña del Mar', 'Latin America'],
        ['Caribbean MoU', 'Caribbean'], ['Abuja MoU', 'West and Central Africa'], ['Black Sea MoU', 'Black Sea'],
        ['Mediterranean MoU', 'Mediterranean'], ['Indian Ocean MoU', 'Indian Ocean'], ['Riyadh MoU', 'Persian Gulf'],
        ['US Coast Guard', 'United States – its own PSC regime']]) +
      FIG1() +
      L([
        '<b>Three levels of inspection</b> (UK / Paris MoU terms): initial, more detailed (when there are clear grounds) and expanded (periodic inspection of high-risk ships and of older passenger ships, tankers and bulk carriers).',
        'A combination of less serious deficiencies may also lead to detention – a long list of small electrical faults counts.',
        'All equipment can fail. If spares are not available, the PSCO should not cause undue delay where safe alternative arrangements have been made.',
        'Deficiencies from one inspection are checked at the next one, possibly in another country of the same regime.',
        'Before arrival, prepare as for any survey – see ' + A('survey.html', 'Surveys, Audits &amp; Class') + '.']) + NOTE
    ],
    ['deficiencies', '⚠️', 'Electrical deficiencies that can detain a ship', () =>
      '<p>The UK regulations list deficiencies serious enough that they <b>may</b> warrant detention on their own (Schedule 3, taken from the Paris MoU). The electrical ones are below. The PSCO also asks whether the ship can, for the coming voyage, operate the engine room safely, keep propulsion and steering, fight fires, abandon ship and communicate in distress.</p>' +
      FIG2() +
      TB(['Area', 'Deficiency that may warrant detention'], [
        ['Machinery and power', 'Failure of the proper operation of propulsion and other essential machinery, as well as electrical installations'],
        ['Emergency power', 'Failure of the proper operation of the emergency generator, lighting, batteries and switches'],
        ['Steering', 'Failure of the proper operation of the main and auxiliary steering gear'],
        ['Fire safety', 'Absence, non-compliance or substantial deterioration of the fire detection system and fire alarms (and other fire equipment) so that they cannot do their job'],
        ['Navigation lights', 'Absence, non-compliance or serious deterioration of lights, shapes or sound signals'],
        ['Radio', 'Absence or failure of the proper operation of the radio equipment for distress and safety communication'],
        ['Navigation equipment', 'Absence or failure of the proper operation of navigation equipment (taking SOLAS V/16.2 into account); in the UK, a compulsory VDR that is not working always means detention'],
        ['Tankers', 'Absence of non-sparking exhaust ventilation for cargo pump rooms'],
        ['Chemical and gas carriers', 'Electrical installations not intrinsically safe or not to the Code; sources of ignition in hazardous locations (chemical); defective gas or toxic gas detection (gas)'],
        ['Pollution', 'Failure of the oily-water filtering equipment, oil discharge monitoring or 15 ppm alarm – see ' + A('owsguide.html', 'Oily Water Separator &amp; 15 ppm Alarm')]]) +
      L([
        'Fire safety (SOLAS II-2) and structural and electrical items (SOLAS II-1) are among the largest shares of deficiencies in the Paris MoU 2025 annual report – about 17 % and 12 % respectively.',
        'Emergency systems were the subject of a joint Paris / Tokyo MoU concentrated inspection campaign in 2019, because detainable deficiencies in this area had been among the most frequent for years.',
        'The PSCO watches for signs of poor maintenance: disconnected safety devices, malfunctioning alarms, many temporary repairs. Where neglect is evident the inspection may widen to steering gear tests, overspeed trips and circuit breakers.']) + NOTE
    ],
    ['checklist', '✅', 'ETO pre-arrival checklist', () =>
      '<p>A checklist built from the detention criteria and the IMO PSC procedures above – what a PSCO may test or ask about. It adds to the ship’s own pre-arrival and survey checklists; it does not replace them.</p>' +
      TB(['Check', 'Why the PSCO may look at it'], [
        ['Emergency generator starts automatically, connects to the ESB and runs on load; the engineers can explain pre-start actions, the starting methods and stored energy, and what to do if the first starts fail', 'Emergency generator failure is detainable; crew familiarity with it is a listed check'],
        ['Standby generator starts automatically and by hand; blackout recovery and load sharing work and the crew know them', 'Listed familiarity check; power for essential and emergency services with a generator out of service'],
        ['Emergency lighting, low-location lighting, emergency batteries and switches work; battery maintenance is recorded', 'Detainable; may be tested during the abandon-ship drill'],
        ['GMDSS works, including on its emergency and independent power sources', 'Radio failure is detainable; familiarity with radio power sources is a listed check'],
        ['Navigation equipment and the VDR work; ECDIS/charts corrected', 'Detainable; in the UK a VDR not working means detention'],
        ['Main and auxiliary steering gear work; the crew know how to change over to the auxiliary gear', 'Detainable; listed familiarity check'],
        ['Fire detection and alarms work; no zones isolated without reason; emergency stops and stored-energy operation of fire and watertight doors work', 'Detainable; listed familiarity check'],
        ['Navigation lights, shapes and sound signals complete and working', 'Detainable'],
        ['Machinery alarms, safety devices and trips connected and working – nothing left bypassed', 'Disconnected devices and failed alarms are signs of neglect that widen the inspection'],
        ['Tankers / gas / chemical carriers: certified equipment in hazardous areas, no ignition sources, gas detection and pump-room fans working', 'Detainable under the IBC / IGC items'],
        ['Known defects reported, spares ordered and a safe alternative arrangement in place; any accidental damage reported to the flag State and class before arrival', 'Shows the defect is under control; accidental damage reported in time is not a ground for detention']]) +
      L([
        'Related guides: ' + A('emergency.html', 'Emergency First Actions') + ', ' + A('solasel.html', 'SOLAS Electrical Rules') + ', ' + A('gmdss.html', 'GMDSS &amp; Radio Equipment') + ', ' + A('vdr.html', 'VDR / S-VDR') + ', ' + A('firedet.html', 'Fire Detection – Ships') + ', ' + A('steering.html', 'Steering Gear') + ', ' + A('hazardous.html', 'Hazardous Areas &amp; Ex Equipment') + '.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>Regulations and IMO / MoU documents used to check the facts on this page. The current IMO procedures are A.1206(34) (2025); the details here were checked against the UK 2026 regulations and A.1185(33), which A.1206(34) replaced. Links open in a new tab; pages can move or change.</p>' + sourceList(SRC)
    ]
  ];
  ETO.page({
    title: 'Port State Control (Guide)', icon: '🛂', accent: '#475569',
    subtitle: 'Port State Control for the ETO: the nine regional regimes and the USCG, how a PSC inspection runs (initial, more detailed, expanded, detention), the electrical deficiencies that can detain a ship, and a pre-arrival checklist.',
    refs: ['S.I. 2026/563', 'IMO A.1185(33)', 'IMO A.1206(34)'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
