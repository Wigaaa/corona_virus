(function () {
  const { heading: H, stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const NOTE = '<p>General guidance on the ISM Code for the ETO. Section numbers follow the ISM Code as amended (A.741(18) with later MSC amendments) – check the current consolidated edition. The company’s own SMS manual, the flag State and the recognized organization always govern. Points marked “typical” or “common practice” are general practice, not quoted rules.</p>';
  const IMO = 'https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/';
  const SRC = [
    ['IMO – Resolution A.741(18) (4 November 1993), International Safety Management (ISM) Code – original text, sections 1 – 13', IMO + 'AssemblyDocuments/A.741(18).pdf'],
    ['IMO – Resolution MSC.104(73) (5 December 2000), ISM Code amendments: certification and verification (section 13), interim certification (14), forms of certificates', IMO + 'MSCResolutions/MSC.104(73).pdf'],
    ['IMO – Resolution MSC.273(85), ISM Code amendments: 1.2.2.2 “assess all identified risks”, master to review the SMS periodically (5.1.5)', IMO + 'MSCResolutions/MSC.273(85).pdf'],
    ['IMO – Resolution MSC.353(92) (21 June 2013, in force 1 January 2015), ISM Code amendments: manning 6.2, verification of delegated ISM tasks 12.2', IMO + 'MSCResolutions/MSC.353(92).pdf']];
  const DL = pts => `<polyline class="ar dash" points="${pts}" marker-end="url(#ah)"/>`;

  // ---------- Figure 1: ISM chain (tap) ----------
  const FIG1 = () => { const D = ETO.D;
    let s = D.box(330, 20, 200, 50, 'Flag State / RO', 'issues DOC and SMC', 'adm');
    s += D.box(40, 120, 220, 56, 'Company', 'holds the DOC', 'co', '', 'alt');
    s += D.box(40, 230, 220, 56, 'Designated person', 'ashore – the DPA', 'dpa', '', 'alt');
    s += D.box(330, 230, 200, 56, 'Master', 'overriding authority', 'ms');
    s += D.box(330, 334, 200, 50, 'Crew incl. ETO', 'work to the SMS', 'cr');
    s += D.box(40, 334, 220, 50, 'Reports', 'non-conformities, accidents', 'rp', '', 'red');
    s += D.box(600, 230, 220, 56, 'Internal audits', 'company checks on board', 'au', '', 'alt');
    s += D.box(600, 334, 220, 50, 'Maintenance (section 10)', 'PMS, critical equipment', 'mt', '', 'grn');
    s += D.pa('330,45 150,45 150,120') + D.t(240, 38, 'DOC', 'lb');
    s += D.pa('430,70 430,230') + D.t(440, 150, 'SMC', 'lb', 'start');
    s += D.w('150,176 150,230') + D.t(160, 208, 'designates', 'bs', 'start');
    s += `<polyline class="ar dash" points="260,258 330,258"/>`;
    s += D.pa('430,286 430,334');
    s += DL('330,359 260,359') + DL('150,334 150,286');
    s += D.pa('600,258 530,258') + D.w('530,359 600,359');
    return ETO.fig({ id: 'ism', title: 'Who does what under the ISM Code (tap a part)', w: 860, h: 400, minw: 660, svg: s,
      keys: {
        adm: ['Flag State / recognized organization', 'Issues the Document of Compliance to the company and the Safety Management Certificate to the ship, after verifying that the company and the ship operate to the approved SMS (13.2, 13.7).'],
        co: ['Company', 'The owner, or the manager or bareboat charterer who has taken over responsibility for operating the ship and all ISM duties (1.1.2). Defines responsibilities and authority (3.2) and gives the DPA resources and shore support (3.3).'],
        dpa: ['Designated person(s) ashore – DPA', 'The link between the company and those on board, with direct access to the highest level of management; monitors the safety and pollution-prevention side of each ship’s operation and makes sure resources and shore support are applied (section 4).'],
        ms: ['Master', 'Implements the policy, motivates the crew, issues clear orders, verifies that requirements are observed and periodically reviews the SMS and reports its deficiencies ashore (5.1). Has the overriding authority to decide on safety and pollution prevention (5.2).'],
        cr: ['Crew – including the ETO', 'Qualified, certificated and medically fit; familiarised with their duties before sailing; trained for the SMS; information in a working language they understand (section 6).'],
        rp: ['Reports', 'Non-conformities, accidents and hazardous situations are reported to the company, investigated and analysed to improve safety; corrective action follows (section 9).'],
        au: ['Internal audits', 'The company audits on board to check that safety and pollution-prevention work follows the SMS; auditors independent of the area where practicable; results go to those responsible, who correct deficiencies in time (section 12).'],
        mt: ['Maintenance – section 10', 'Ship kept to the rules; inspections at set intervals, non-conformities reported, corrective action, records kept; critical equipment identified and stand-by equipment tested regularly – the ETO’s biggest ISM area.'] } });
  };

  const S = [
    ['what', '📘', 'What the ISM Code is', () =>
      FIG1() +
      L([
        'The International Safety Management (ISM) Code is the international standard for the safe management and operation of ships and for pollution prevention (Preamble 1). It is mandatory through SOLAS chapter IX.',
        '“The cornerstone of good safety management is commitment from the top” – and the commitment, competence, attitudes and motivation of individuals at all levels decide the result (Preamble 6).',
        'Objectives: safety at sea, prevention of injury or loss of life, and avoidance of damage to the environment and to property (1.2.1).',
        'The company should provide safe practices and a safe working environment, <b>assess all identified risks</b> to its ships, personnel and the environment and establish safeguards, and continuously improve safety management skills (1.2.2, as amended by MSC.273(85)).',
        'The SMS ensures compliance with mandatory rules, and takes into account codes, guidelines and standards from IMO, Administrations, class societies and industry (1.2.3).']) +
      H('The six functional requirements of an SMS (1.4)') + L([
        'A safety and environmental protection policy.',
        'Instructions and procedures for safe operation and environmental protection.',
        'Defined levels of authority and lines of communication ashore and on board.',
        'Procedures for reporting accidents and non-conformities.',
        'Procedures to prepare for and respond to emergencies.',
        'Procedures for internal audits and management reviews.']) + NOTE
    ],
    ['certs', '📄', 'Certificates & verification', () =>
      TB(['Certificate', 'Who holds it', 'Validity and checks'], [
        ['Document of Compliance (DOC)', 'The company – a copy on board', 'Up to 5 years; annual verification within 3 months before or after the anniversary date; valid only for the ship types listed (13.2 – 13.4)'],
        ['Safety Management Certificate (SMC)', 'The ship', 'Up to 5 years; at least one intermediate verification – if only one, between the 2nd and 3rd anniversary dates (13.7, 13.8)'],
        ['Interim DOC / Interim SMC', 'New company / new ship, new to the company, or change of flag', 'Interim SMC up to 6 months; may be extended by up to 6 months in special cases (14.2, 14.3)']]) +
      L([
        'A copy of the DOC is kept on board so the master can produce it for verification (13.3 of the original Code).',
        'Major non-conformities found at verification can lead to the DOC or SMC being withdrawn (13.5 – 13.9) – which stops the ship.',
        'Inspectors check ISM evidence during class surveys and PSC inspections – ' + A('survey.html', 'Surveys, Audits &amp; Class') + ', ' + A('psc.html', 'Port State Control') + '.']) + NOTE
    ],
    ['people', '👥', 'Company, DPA, master & crew', () =>
      TB(['Who', 'ISM duties', 'Section'], [
        ['Company', 'Defines and documents responsibility, authority and how people work together; gives the DPA resources and shore support', '3'],
        ['Designated person (DPA)', 'Link between company and ship, direct access to top management, monitors safety and pollution prevention of each ship', '4'],
        ['Master', 'Implements the policy, motivates the crew, clear orders, verifies compliance, periodically reviews the SMS; overriding authority on safety and pollution prevention', '5'],
        ['Resources & personnel', 'Qualified master; ship manned with qualified, certificated, medically fit seafarers and appropriately manned for all aspects of safe operation (6.2 as amended by MSC.353(92))', '6']]) +
      L([
        'New crew and crew in new duties get <b>familiarisation</b>; instructions essential before sailing are identified, documented and given (6.3) – an ETO joining a ship should expect a documented familiarisation.',
        'Training needed for the SMS is identified and provided (6.5); SMS information is in a working language the crew understands (6.6).',
        'Any crew member can contact the DPA on safety matters (typical SMS arrangement – check your company’s procedure).',
        'ETO competences under STCW: ' + A('stcw.html', 'STCW ETO Competences') + '.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & critical equipment (section 10)', () =>
      TB(['ISM 10', 'Requirement', 'What it means for the ETO'], [
        ['10.1', 'Ship maintained to the rules and any extra company requirements', 'Class and SOLAS items, maker recommendations, company standards'],
        ['10.2', 'Inspections at appropriate intervals; non-conformities reported with possible cause; corrective action; <b>records kept</b>', 'Planned maintenance jobs done and signed off; defects reported, not just fixed quietly'],
        ['10.3', 'Identify equipment and systems whose <b>sudden failure</b> may cause hazardous situations; specific measures for their reliability, including <b>regular testing of stand-by arrangements</b> and equipment not in continuous use', 'Know your ship’s critical equipment list; test stand-by pumps, emergency generator, emergency lighting and alarms as the SMS sets'],
        ['10.4', 'Inspections and reliability measures built into the operational maintenance routine', 'They live in the planned maintenance system (PMS)']]) +
      L([
        'Companies typically list as critical: steering gear, main and emergency power, emergency generator starting, fire detection and fire pumps, navigation equipment, watertight doors and alarms (typical – the list is company-specific).',
        'Planned maintenance, spares and records: ' + A('maintenance.html', 'Preventive Maintenance &amp; Spares') + '.']) + NOTE
    ],
    ['reports', '📝', 'Reports, non-conformities & near misses (section 9)', () =>
      L([
        'The SMS includes procedures so that <b>non-conformities, accidents and hazardous situations</b> are reported to the company, investigated and analysed to improve safety and pollution prevention (9.1).',
        'The company has procedures for corrective action (9.2).',
        'A defect found during maintenance is reported with its possible cause (10.2.2).']) +
      H('Writing a useful report (common practice)') + L([
        'What happened, where, when, which equipment (tag number) and what the plant was doing.',
        'Immediate action taken and the present condition – safe, temporary repair, or out of service.',
        'Possible cause as far as known; evidence (alarm list, trend, photos, readings).',
        'What is needed: spares, service engineer, class involvement, drawings.',
        'How to investigate and find the root cause: ' + A('faultrca.html', 'Fault Investigation &amp; Root Cause') + '.']) + NOTE
    ],
    ['emerg', '🚨', 'Emergency preparedness (section 8)', () =>
      L([
        'Procedures to identify, describe and respond to potential emergency situations on board (8.1).',
        'Programmes for drills and exercises (8.2), and a company organisation that can respond at any time (8.3).',
        'Electrical emergencies the ETO should know by heart (typical): blackout recovery, emergency generator manual start, steering gear failure, fire in a switchboard or battery room – ' + A('emergency.html', 'Emergency First Actions') + '.',
        'Enclosed space entry and rescue drills every two months: ' + A('gasentry.html', 'Gas Detectors &amp; Enclosed Space Entry') + '.']) + NOTE
    ],
    ['docs', '📂', 'Documents & records (section 11)', () =>
      L([
        'The company controls all documents and data relevant to the SMS (11.1).',
        '<b>Valid documents are available at all relevant locations</b>; changes are reviewed and approved by authorised people; <b>obsolete documents are promptly removed</b> (11.2).',
        'The documents may be called the Safety Management Manual; each ship carries all documentation relevant to that ship (11.3).']) +
      H('For the ETO (common practice)') + L([
        'Keep the latest revision of drawings, manuals and PLC / relay settings where they are used; mark up changes and send them for approval – ' + A('handover.html', 'Handover &amp; Documentation') + ', ' + A('drawings.html', 'Electrical Drawings &amp; Symbols') + '.',
        'Remove old copies so nobody works from an out-of-date drawing.',
        'Keep checklists and forms in the version the SMS currently uses.']) + NOTE
    ],
    ['audits', '🔍', 'Audits & reviews (section 12)', () =>
      L([
        'The company carries out <b>internal safety audits</b> to verify that activities follow the SMS (12.1).',
        'It periodically verifies that everyone doing delegated ISM tasks acts in line with the company’s responsibilities (12.2, added by MSC.353(92)).',
        'It periodically evaluates and reviews the SMS (12.3); audits and corrective actions follow documented procedures (12.4).',
        'Auditors should be independent of the area audited where practicable (12.5); results go to those responsible, who take timely corrective action (12.6 – 12.7).']) +
      H('What auditors usually ask the ETO (typical)') + TB(['Question', 'Evidence'], [
        ['Show me the critical equipment list and the last stand-by tests', 'PMS records, test logs'],
        ['How do you report a defect?', 'Defect / non-conformity reports and their follow-up'],
        ['Show me a permit to work and a risk assessment for electrical work', 'Signed permits, isolation records – ' + A('safety.html', 'Electrical Safety &amp; Isolation')],
        ['Are these the current drawings and procedures?', 'Document control: revision numbers, old copies removed'],
        ['What did you do in the last drill?', 'Drill records, your role on the muster list']]) + NOTE
    ],
    ['know', '🎓', 'What the ETO should know', () =>
      L([
        'Who the DPA is and how to contact them.',
        'Which equipment on your ship is listed as critical and how it is tested.',
        'How to report a non-conformity, accident or near miss in your company’s system.',
        'The DOC / SMC cycle and what happens at audits.',
        'Where the current SMS procedures and forms are, and that old copies must go.',
        'That the master has the overriding authority on safety and pollution prevention.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>Documents used to check the facts on this page – all were read for this page. The ISM Code has been amended several times; the section numbers here follow the amended Code. Check the current consolidated edition and your company’s SMS manual. Links open in a new tab; pages can move or change.</p>' + sourceList(SRC)
    ]
  ];
  ETO.page({
    title: 'ISM Code & SMS for the ETO (Guide)', icon: '📘', accent: '#475569',
    subtitle: 'The International Safety Management Code for the ETO: objectives and the six SMS requirements, DOC and SMC certificates and verification, company, DPA, master and crew, maintenance and critical equipment (section 10), reports and non-conformities, emergency preparedness, document control, audits and what auditors ask.',
    refs: ['ISM Code (A.741(18))', 'MSC.104(73)', 'MSC.273(85), MSC.353(92)'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
