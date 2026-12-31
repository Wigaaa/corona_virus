(function () {
  const { stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const NOTE = '<p>Summary for orientation only. The STCW Convention and Code as amended, and the rules of the Administration that issues your certificate, always govern. National routes, course lists and sea-time rules differ between countries.</p>';

  const SRC = [
    ['IMO – STCW/CONF.2/33, Resolution 1 (2010 Manila amendments to the STCW Convention annex): regulation III/6 electro-technical officers, III/7 electro-technical ratings, I/11 revalidation', 'https://wwwcdn.imo.org/localresources/en/OurWork/HumanElement/Documents/33.pdf'],
    ['IMO – STCW Convention overview and amendments', 'https://www.imo.org/en/OurWork/HumanElement/Pages/STCW-Convention.aspx'],
    ['UK MCA – MSN 1860 (M), Training and certification guidance: UK requirements for Electro-technical Officers (routes, sea service, ancillary courses, oral examination syllabus in Annex C)', 'https://assets.publishing.service.gov.uk/government/uploads/system/uploads/attachment_data/file/852367/MSN1860.pdf'],
    ['UK MCA – MSN 1861 (M) Amendment 1, UK procedure for the revalidation of certificates of competency', 'https://assets.publishing.service.gov.uk/media/63a072378fa8f53911cfccfa/Merchant_Shipping_Notice_1861__Amendment_1_.pdf'],
    ['UK – Merchant Shipping (Standards of Training, Certification and Watchkeeping) Regulations 2022', 'https://www.legislation.gov.uk/uksi/2022/1342/contents'],
    ['UK – Merchant Shipping (Port State Control) Regulations 2026, Schedule 3 para 4(11): STCW deficiencies that may warrant detention', 'https://www.legislation.gov.uk/uksi/2026/563/made']];

  const S = [
    ['cert', '🎓', 'The ETO certificate – regulation III/6', () =>
      '<p>STCW regulation III/6 (added by the 2010 Manila amendments, in force from 1 January 2012) says that every electro-technical officer serving on a seagoing ship with main propulsion of <b>750 kW or more</b> must hold a certificate of competency.</p>' +
      TB(['Every candidate must', 'Detail'], [
        ['Age', 'Be not less than 18 years of age'],
        ['Sea service – training route', 'At least 12 months of combined workshop skills training and approved seagoing service, of which at least 6 months at sea as part of an approved training programme meeting section A-III/6, documented in an approved training record book'],
        ['Sea service – otherwise', 'At least 36 months of combined workshop skills training and approved seagoing service, of which at least 30 months at sea in the engine department'],
        ['Education and competence', 'Complete approved education and training and meet the standard of competence in section A-III/6 of the STCW Code'],
        ['Safety training', 'Meet the standards in A-VI/1 para 2 (basic safety training), A-VI/2 paras 1–4 (survival craft and rescue boats), A-VI/3 paras 1–4 (advanced fire fighting) and A-VI/4 paras 1–3 (medical first aid)']]) +
      L([
        'Paragraph 5: a suitably qualified person may be considered by a Party able to perform certain functions of section A-III/6 without the ETO certificate.',
        'The electro-technical <b>rating</b> (ETR) is a separate certificate under regulation III/7.',
        '<b>UK example (MSN 1860):</b> a ship need not carry an ETO unless agreed with the flag Administration and shown on the Safe Manning Document – but anyone employed as ETO must hold the ETO certificate. Others may work as electrician or systems engineer under paragraph 5.',
        '<b>UK example:</b> the cadet route needs at least 6 months at sea on ships of 750 kW or more and 3 months of workshop skills training, an approved HND or Foundation Degree, the safety courses, an HV management-level course, a valid ENG1 medical and an MCA oral examination.',
        '<b>UK example:</b> without the AMERC navigation equipment (ENEM) and GMDSS radio maintenance courses the certificate carries limitations.',
        'Interview preparation and the wider career path: ' + A('interview.html', 'ETO Interview Preparation – Offshore') + '.']) + NOTE
    ],
    ['competences', '🧩', 'What the ETO must be competent in', () =>
      '<p>Section A-III/6 of the STCW Code sets the competences at the <b>operational level</b> in three functions. The UK numbers them as function 3, 5 and 6. The UK oral examination syllabus (MSN 1860, Annex C) follows column 1 of Table A-III/6; its topics are listed below with the handbook guides that cover them. The guide links are the handbook’s own mapping, not part of STCW.</p>' +
      TB(['Function', 'Competence (UK oral syllabus topic)', 'Handbook guides'], [
        ['Electrical, electronic and control engineering', 'Monitor the operation of electrical, electronic and control systems', A('motorguide.html', 'Electric Motors') + ', ' + A('ctrlcomp.html', 'Control Components &amp; Relays')],
        ['', 'Monitor the operation of automatic control systems of propulsion and auxiliary machinery', A('iasplc.html', 'IAS, PLC &amp; Alarms') + ', ' + A('ums.html', 'Unmanned Machinery Space – UMS')],
        ['', 'Operate generators and distribution systems', A('pmsguide.html', 'Power Management System') + ', ' + A('switchboards.html', 'Main &amp; Emergency Switchboards')],
        ['', 'Operate and maintain power systems in excess of 1 000 V', A('hvsystems.html', 'High-Voltage Systems')],
        ['', 'Operate computers and computer networks on ships', A('shipnet.html', 'Onboard Networks &amp; Satcom')],
        ['', 'Use internal communication systems', A('indcomms.html', 'Industrial Communications')],
        ['Maintenance and repair', 'Maintenance and repair of electrical and electronic equipment', A('safety.html', 'Electrical Safety &amp; Isolation') + ', ' + A('troubleshoot.html', 'Troubleshooting Assistant') + ', ' + A('firedet.html', 'Fire Detection – Ships')],
        ['', 'Maintenance and repair of automation and control systems of main propulsion and auxiliary machinery', A('pidcontrol.html', 'PID &amp; Closed-Loop Control') + ', ' + A('instruments.html', 'Test Instruments &amp; How to Use Them')],
        ['', 'Maintenance and repair of bridge navigation equipment and ship communication systems', A('radar.html', 'Radar &amp; ARPA') + ', ' + A('ecdis.html', 'ECDIS') + ', ' + A('gmdss.html', 'GMDSS &amp; Radio Equipment')],
        ['', 'Maintenance and repair of electrical, electronic and control systems of deck machinery and cargo-handling equipment', A('deckmach.html', 'Deck Machinery &amp; Hydraulics') + ', ' + A('craneguide.html', 'Cranes')],
        ['', 'Maintenance and repair of control and safety systems of hotel equipment', A('chiller.html', 'Chiller &amp; Refrigeration Plant')],
        ['Controlling the operation of the ship and care for persons on board', 'Safety-related competences, together with the chapter VI safety training listed in the certificate section', A('safety.html', 'Electrical Safety &amp; Isolation') + ', ' + A('psc.html', 'Port State Control')]]) +
      L([
        'The HV topic in the UK syllabus includes permit to work and sanction to test, switching plans to isolate a fault, earthing, circuit-breaker checks, polarisation index and trending of insulation tests.',
        'The maintenance topics repeat the same core skills: safe isolation, reading drawings (' + A('drawings.html', 'Electrical Drawings &amp; Symbols') + '), using test instruments, fault finding and function tests of protective devices.']) + NOTE
    ],
    ['reval', '🔄', 'Keeping the certificate valid', () =>
      '<p>Regulation I/11: every officer serving at sea, or returning to sea, must <b>at intervals not exceeding five years</b> meet the medical fitness standard (regulation I/9) and establish continued professional competence (section A-I/11).</p>' +
      TB(['UK requirement (MSN 1861 Amendment 1)', 'Detail'], [
        ['Seagoing service – one of', 'At least 12 months in total in the 5 years before revalidation; or at least 3 months in total in the 6 months before; or at least 3 months as a supernumerary immediately before'],
        ['Which service counts for an ETO', 'In the engine department, as ETO, on seagoing ships of at least 750 kW'],
        ['Refresher training within the last 5 years', 'Personal survival techniques (A-VI/1-1), fire prevention and fire fighting (A-VI/1-2), survival craft and rescue boats (A-VI/2-1), advanced fire fighting (A-VI/3)'],
        ['Medical', 'A valid ENG1 or accepted equivalent'],
        ['After revalidation', 'The certificate is revalidated for 5 years'],
        ['Away from sea too long', 'An alternative route with an oral examination exists for expired certificates (form MSF 4258)']]) +
      L([
        'Port State Control officers may ask for documentary evidence that you have kept the required standard of competence – keep refresher certificates on board. See ' + A('psc.html', 'Port State Control') + '.',
        'A seafarer without the right certificate or proof of proficiency for the assigned duties is itself a deficiency that may detain a ship.',
        'Track your own expiry dates: certificate of competency, ENG1, each safety course and any flag endorsement.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>Convention text and UK notices used to check the facts on this page. MSN 1860 was written under the UK 2015 STCW Regulations, which the 2022 Regulations replaced – check the MCA for the latest version. Links open in a new tab; pages can move or change.</p>' + sourceList(SRC)
    ]
  ];
  ETO.page({
    title: 'STCW ETO Competences (Guide)', icon: '🎓', accent: '#475569',
    subtitle: 'STCW for the electro-technical officer: regulation III/6 certificate requirements (age, sea service, training, safety courses), the Table A-III/6 competences mapped to handbook guides, and revalidation every five years.',
    refs: ['STCW III/6', 'STCW I/11', 'MSN 1860', 'MSN 1861'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
