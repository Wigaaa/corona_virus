(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const NOTE = '<p>General guidance only. The company’s safety management system (SMS) and cyber security plan, the class rules and the system makers’ documentation always govern. Items labelled “common practice” must be confirmed with the maker / company procedure. Never change OT network, firewall or control-system settings without authorisation and change management.</p>';

  const NF1 = () => { const D = ETO.D; const cd = pts => `<polyline class="w dsh" points="${pts}"/>`;
return ETO.fig({ id: 'czc', title: 'Zones and conduits – how the ship network is divided', w: 860, h: 490, minw: 680,
  svg: D.box(330, 20, 200, 44, 'Shore / internet', 'untrusted (WAN)', 'wan', '', 'alt') + D.w('430,64 430,84') +
    D.box(330, 84, 200, 44, 'Satcom link', 'VSAT · LEO · L-band', 'sat', '', 'alt') + D.w('430,128 430,150') +
    D.box(330, 150, 200, 52, 'Ship firewall', 'default: deny all', 'fw') +
    cd('330,164 276,164 276,126 220,126') + D.box(20, 104, 200, 44, 'Crew / welfare', 'internet only · isolated', 'crew') +
    cd('330,190 276,190 276,198 220,198') + D.box(20, 176, 200, 44, 'Office IT', 'internet · no route to OT', 'off') +
    D.hs('cnd', cd('530,176 640,176') + `<rect class="hit" x="530" y="166" width="110" height="20"/>`) + D.t(585, 168, 'conduit', 'bs') +
    D.box(640, 150, 200, 52, 'DMZ / ship-shore', 'remote access · updates · export', 'dmz') + cd('740,202 740,252') +
    D.box(640, 252, 200, 48, 'OT firewall / gateway', 'the way into OT', 'otg') + cd('640,276 530,276') +
    D.box(330, 252, 200, 48, 'Monitoring – ICMS / IAS', 'alarm stations · historians', 'mon') + `<polyline class="fp" points="430,202 430,224" fill="none" stroke-width="2"/><path d="M424 226l12 12M436 226l-12 12" stroke="#dc2626" stroke-width="3" stroke-linecap="round"/>` + D.t(444, 237, 'no direct route', 'warn', 'start') +
    cd('740,300 740,350') + D.box(640, 350, 200, 52, 'Navigation / bridge', 'ECDIS · radar · autopilot · VDR', 'nav') +
    D.w('110,350 110,322 340,322', '', 'dsh') + D.w('400,322 430,322 430,300', '', 'dsh') + D.w('310,322 310,350', '', 'dsh') + D.dot(310, 322) +
    D.hs('gw2', `<rect x="340" y="312" width="60" height="20" rx="4" class="sym"/>`) + D.t(370, 326, 'gateway', 'bs') +
    D.box(20, 350, 180, 52, 'Power & propulsion', 'PMS · switchboards · drives', 'pwr') + D.box(220, 350, 180, 52, 'DP control', 'controllers · operator stations', 'dp') +
    D.box(420, 350, 190, 52, 'Safety systems', 'ESD · fire & gas', 'sfy', '', 'red') +
    D.hs('ow', `<polyline class="ar fp" points="515,350 515,302" marker-end="url(#ah)"/><rect class="hit" x="505" y="302" width="20" height="48"/>`) + D.t(524, 332, 'one-way', 'bs', 'start') +
    D.t(20, 432, 'Every link between zones is a conduit – the firewall / gateway on it carries documented rules.', 'bs', 'start') + D.t(20, 452, 'Target security level (SL 1–4) for each zone: from the risk assessment (IEC 62443-3-2).', 'bs', 'start') + D.t(20, 472, 'Each control zone keeps its own redundant networks (e.g. DP network A and B).', 'bs', 'start'),
  keys: {
    wan: ['Shore / internet', 'Untrusted. Shore connections end in the DMZ – never directly in an OT zone.'],
    sat: ['Satcom link', 'VSAT, LEO or L-band terminals – see the Ship Networks & Satcom guide.'],
    fw: ['Ship firewall', 'Controls every crossing between zones: “deny all” by default, then only the specific hosts, ports and directions needed, each with a recorded reason.'],
    crew: ['Crew / welfare', 'Crew Wi-Fi and entertainment. Internet only; fully isolated from all other zones.'],
    off: ['Office IT', 'Master / admin PCs, e-mail, planned-maintenance software. Internet via the satcom firewall; no route to OT.'],
    cnd: ['Conduit', 'Every link between zones is a conduit with a firewall or gateway and a documented rule set (IACS UR E26 zones and conduits). Each zone gets a target security level (SL 1–4) from the risk assessment (IEC 62443-3-2) – not chosen from a drawing.'],
    dmz: ['DMZ / ship-shore', 'Remote-access gateway, data export server, update server – the only place where shore connections terminate.'],
    otg: ['OT firewall / gateway', 'Controlled conduit between the DMZ and the OT zones. Common practice – confirm the actual design with the maker / drawings.'],
    mon: ['Monitoring – ICMS / IAS', 'Reads data from the control zones; exports to shore only through the DMZ / firewall. No direct route from office or crew networks.'],
    nav: ['Navigation / bridge', 'Separate zone; chart and update traffic via a controlled path.'],
    pwr: ['Control – power and propulsion', 'PMS, generator and switchboard controllers, propulsion / thruster drives. Own redundant control networks; link to ICMS via a defined gateway; no direct internet.'],
    dp: ['Control – DP', 'DP controllers, operator stations, position reference and sensor interfaces. Own redundant network; data to monitoring / logging via a controlled conduit. Cyber hardening must not reduce redundancy.'],
    sfy: ['Safety systems', 'ESD, fire & gas, emergency shutdown logic. Ideally standalone.'],
    gw2: ['Gateway – control zones to monitoring', 'Defined gateway between the power / propulsion and DP control networks and ICMS – a conduit with documented rules like every other zone crossing.'],
    ow: ['One-way / read-only link', 'At most a one-way or read-only link from the safety systems to monitoring, through a defined conduit.'] } }); };
  const NF2 = () => { const D = ETO.D; const ap = (pts, p, c = '') => `<polyline class="ar ${c}" data-p="${p}" points="${pts}" marker-end="url(#ah)"/>`;
return ETO.fig({ id: 'cra', title: 'Maker remote access – one controlled, logged, time-limited session', w: 860, h: 330, minw: 680,
  svg: D.box(20, 40, 150, 50, 'Maker / service', 'ashore', 'mk', 'mk', 'alt') + ap('170,65 200,65', 'pth') +
    D.box(200, 40, 140, 50, 'Satcom', 'internet', 'st', 'pth') + ap('340,65 370,65', 'pth') +
    D.box(370, 40, 150, 50, 'Ship firewall', '', 'fw', 'pth') + ap('520,65 550,65', 'pth') +
    D.box(550, 40, 150, 50, 'DMZ gateway', 'remote access', 'gw', 'pth') + ap('700,65 720,65', 'pth') +
    D.box(720, 40, 130, 50, 'OT system', 'e.g. PMS', 'ot', 'pth') +
    `<g data-v="off">` + D.t(590, 110, 'disabled', 'warn', 'end') + `</g><g data-v="on">` + D.t(590, 110, 'enabled · agreed time', 'lb', 'end') + `</g>` +
    ap('95,90 95,148', 'rq') + D.box(20, 150, 180, 50, 'Request in advance', 'what · which system · when', 'rq', 'rq') +
    ap('200,175 248,175', 'au') + D.box(250, 150, 200, 50, 'Authorise on board', 'Master / CE / ETO per SMS', 'au', 'au', 'grn') +
    ap('450,175 600,175 600,90', 'au', 'dash') +
    ap('650,90 650,240', 'wr', 'dash') + D.box(470, 240, 240, 50, 'Watch & record', 'who · when · system · what changed', 'wr', 'wr') +
    D.box(720, 150, 130, 60, 'Modem / 4G', 'never on OT', 'bad', '', 'red') + `<polyline class="fp" points="785,150 785,114" fill="none" stroke-width="2"/><path d="M779 96l12 12M791 96l-12 12" stroke="#dc2626" stroke-width="3" stroke-linecap="round"/>` +
    `<g data-v="cl">` + D.t(590, 314, 'session closed · log kept', 'lb') + `</g>`,
  steps: [
    { t: 'Request', d: 'The maker requests the session in advance: purpose, which system, when and how long.', live: ['mk', 'rq'], show: ['off'] },
    { t: 'Authorise', d: 'Authorised on board by the Master / Chief Engineer / ETO as the SMS says. Until then the remote-access path stays disabled.', live: ['au'], show: ['off'] },
    { t: 'Open for the agreed time', d: 'The session uses the designed path only – satcom, firewall, DMZ gateway, individual account, strong authentication – and is opened for the agreed time only.', live: ['mk', 'pth'], show: ['on'] },
    { t: 'Watch and record', d: 'Someone on board watches the session where practical and records who, when, which system and what was changed. Any change follows the same change management and testing as an on-board change – especially on PMS and DP.', live: ['mk', 'pth', 'wr'], show: ['on'] },
    { t: 'Close', d: 'Close the session and disable the connection – not just leave it idle. Remote access is never permanent.', live: ['wr'], show: ['off', 'cl'] }],
  keys: {
    mk: ['Maker / service engineer', 'Works ashore and connects only through the designed path.'],
    st: ['Satcom', 'The ship’s internet link – untrusted.'],
    fw: ['Ship firewall', 'Lets the session through only to the DMZ gateway, only while it is authorised.'],
    gw: ['DMZ remote-access gateway', 'Individual accounts and strong authentication; enabled for the agreed time, then disabled. Logs the session.'],
    ot: ['OT system', 'The one system agreed for this session – e.g. PMS. No other OT system is reachable.'],
    rq: ['Request in advance', 'Purpose, system, time window and who will connect.'],
    au: ['Authorise on board', 'Master / Chief Engineer / ETO as the SMS says.'],
    wr: ['Watch and record', 'Who, when, which system, what was changed. Remote changes follow normal change management and testing.'],
    bad: ['Never: modem, 4G router or ad-hoc tools', 'No ad-hoc remote-desktop tools, no modem or 4G / satcom router on the OT network, no permanently open connection.'] } }); };
  const NF3 = () => { const D = ETO.D; const ap = (pts, p, c = '') => `<polyline class="ar ${c}" data-p="${p}" points="${pts}" marker-end="url(#ah)"/>`;
const X = (x, y) => `<path d="M${x - 8} ${y - 8}l16 16M${x + 8} ${y - 8}l-16 16" stroke="#dc2626" stroke-width="3.2" stroke-linecap="round"/>`;
return ETO.fig({ id: 'cin', title: 'Cyber incident on board – safe, isolate, record, report, recover', w: 860, h: 370, minw: 680,
  svg: D.box(20, 30, 130, 48, 'Shore / internet', '', 'sh') + D.w('150,54 185,54', '', 'dsh') +
    D.box(185, 30, 150, 48, 'Firewall / DMZ', '', 'fw') + D.w('335,54 360,54', '', 'dsh') +
    D.box(360, 30, 120, 48, 'OT gateway', '', 'otg') + D.w('480,54 520,54', '', 'dsh') +
    D.box(520, 30, 150, 48, 'OT monitoring', 'ICMS / IAS', 'mon') + D.w('260,78 260,130', '', 'dsh') +
    D.box(180, 130, 160, 48, 'Office PC', 'infected', 'pc', '', 'red') +
    D.w('595,78 595,130', 'ct', 'dsh') + D.box(520, 130, 150, 48, 'Critical control', 'PMS · DP · propulsion', 'crit', 'ct') +
    D.w('670,154 700,154', 'loc') + D.box(700, 130, 140, 48, 'Local / back-up', 'manual · standby', 'loc', 'loc', 'alt') +
    `<g data-v="x">` + X(167, 54) + X(347, 54) + X(260, 104) + `</g>` +
    `<g data-v="s">` + D.t(770, 198, 'safe mode', 'lb') + `</g>` +
    ap('260,178 260,226 95,226 95,258', 'rp', 'dash') + D.t(178, 220, 'alert', 'bs') +
    D.box(20, 260, 150, 52, 'Recognise & report', 'OOW · DPO · CE · Master', 'rp', 'rp') + D.pa('170,286 200,286') +
    D.box(200, 260, 150, 52, 'Record', 'timeline · photos · actions', 'rc', 'rc') + D.pa('350,286 380,286') +
    D.box(380, 260, 160, 52, 'Report ashore', 'company DPA · maker', 'ra', 'ra') + D.pa('540,286 570,286') +
    D.box(570, 260, 270, 52, 'Recover', 'known-good backup · reconnect one by one', 'rv', 'rv', 'grn') +
    D.t(20, 350, 'Do not power-cycle blindly – isolate the network first and keep the evidence.', 'warn', 'start'),
  steps: [
    { t: 'Recognise and report', d: 'Tell the OOW / DPO / Chief Engineer / Master immediately. Is anything safety-critical affected – propulsion, DP, power, steering, ESD / F&G, navigation?', live: ['rp'] },
    { t: 'Make safe', d: 'Put affected critical functions into a safe mode: manual / local control, independent back-up systems, standby generators, DP to a safe operating mode or stop the operation per the DP operations manual and the Master’s decision.', live: ['loc'], show: ['s'] },
    { t: 'Isolate', d: 'Disconnect the affected zone from the others and from shore – open the conduits (remote-access gateway, satcom link to OT, the infected PC’s network cable) in a controlled way that does not drop a running critical process.', live: ['loc', 'ct'], show: ['x', 's'] },
    { t: 'Record – do not power-cycle blindly', d: 'A reboot can destroy evidence and may not come back up. Record the timeline, symptoms, photos of screens, what was disconnected and who did what.', live: ['rc'], show: ['x', 's'] },
    { t: 'Report', d: 'Report per SMS to the company (DPA / designated cyber contact) and the maker; external reporting as required by the company procedure.', live: ['ra'], show: ['x', 's'] },
    { t: 'Recover', d: 'Recover only from known-good backups or maker media after the cause is removed. Change exposed passwords, test functions before return to service, reconnect zones one at a time and monitor.', live: ['rv', 'ct'] }],
  keys: {
    sh: ['Shore / internet', 'Disconnect the link to OT if the infection could spread or be controlled from outside.'],
    fw: ['Firewall / DMZ', 'Where conduits are opened (disconnected) in a controlled way.'],
    otg: ['OT gateway', 'The conduit into the OT zones – the same arrangement as in the zones and conduits figure. Open (disconnect) it to isolate OT from the office and shore.'],
    mon: ['OT monitoring', 'Watch for spread to other zones.'],
    pc: ['Infected device', 'Example: an office PC. Isolate its network cable – do not power it off blindly.'],
    crit: ['Critical control', 'PMS, DP, propulsion. Keep the running process safe – do not drop it while isolating.'],
    loc: ['Local / back-up control', 'Manual or local control, independent back-up systems, standby generators.'],
    rp: ['Recognise and report', 'Treat unexplained OT behaviour as a possible technical fault and a possible cyber event.'],
    rc: ['Record', 'Timeline, symptoms, screenshots or photos, what was disconnected, who did what.'],
    ra: ['Report ashore', 'Company DPA / designated cyber contact and the maker; external reporting per company procedure.'],
    rv: ['Recover', 'Known-good backups or maker media; change exposed passwords; test before return to service (for DP and PMS per FMEA, company procedure and class); reconnect zones one at a time; update the risk assessment.'] } }); };
  const S = [
    ['overview', '🔐', 'Overview & IT vs OT', () =>
      `<p>Modern ships and offshore units are full of <b>computer-based systems (CBS)</b>: power management (PMS), dynamic positioning (DP), integrated control and monitoring (ICMS / IAS), ESD and fire &amp; gas, propulsion and thruster drives, navigation, cargo and ballast control, and the office, crew-welfare and satcom networks. A cyber incident on board is not just “an IT problem” – it can stop a generator, freeze a DP console or disable alarms. This guide is the practical ETO view: what the rules expect, how the network should be built, and what to do on board day to day and when something goes wrong.</p>` +
      H('IT vs OT – why they are treated differently') + TB(['Aspect', 'IT (office, crew, admin)', 'OT (PMS, DP, ICMS, ESD / F&G, drives)'], [
        ['Main priority', 'Confidentiality and integrity of data', 'Availability and safety – the process must keep running safely'],
        ['Consequence of failure', 'Lost data, lost e-mail, business disruption', 'Blackout, loss of position, loss of propulsion or steering, missed alarms, safety system not available'],
        ['Lifetime', 'A few years; frequent refresh', 'Often the life of the vessel; old operating systems are common'],
        ['Patching', 'Frequent, often automatic', 'Only maker-approved, tested, planned – a reboot may stop a running process'],
        ['Antivirus / scanning', 'Standard, automatic updates', 'Only as approved by the maker; active scanning can disturb real-time controllers'],
        ['Protocols', 'Standard office protocols, encrypted web traffic', 'Industrial protocols (Modbus, Profibus / Profinet, CAN, proprietary) often without authentication'],
        ['Who changes it', 'IT department / shore IT', 'System maker, class-approved changes, ETO under change management']]) +
      H('The ETO’s role') + L([
        'The ETO is usually the person on board who knows the <b>OT networks physically</b>: which switches, firewalls, cables, serial links and remote-access boxes exist and where they are.',
        'The ETO typically keeps the <b>asset inventory</b> and network drawings up to date, controls maker access and USB use on OT, supports patching and backups, and is first responder when an OT system behaves strangely.',
        'Cyber security is part of safety: treat an unexplained OT behaviour as a possible technical fault <b>and</b> a possible cyber event until shown otherwise.']) +
      `<p>Related pages: ${A('indcomms.html', 'Industrial Communications')}, ${A('shipnet.html', 'Onboard Networks &amp; Satcom guide')}, ${A('dpsystem.html', 'DP System guide')}, ${A('pmsguide.html', 'PMS guide')} and the ${A('network.html', 'Network &amp; Serial Calculators')}.</p>` + NOTE
    ],
    ['iacs', '🏛️', 'IACS UR E26 & UR E27', () =>
      `<p>IACS has two unified requirements on cyber resilience. They work together: <b>UR E26</b> is about the <b>ship as a whole</b> (shipyard / integrator and owner), <b>UR E27</b> is about the <b>systems and equipment</b> delivered by suppliers.</p>` +
      H('Applicability') + L([
        'UR E26 and UR E27 apply to <b>new ships contracted for construction on or after 1 July 2024</b> (IACS UR E26 / E27, current revisions).',
        'The exact ship types and the CBS covered are defined in the URs and the class rules – confirm with your classification society whether and how they apply to your vessel or unit. For existing ships they may be used as guidance or be required by owner / charterer.',
        'Even where they do not formally apply, the IMO requirement to address cyber risk in the SMS (see the IMO tab) applies to the company.']) +
      H('UR E26 – Cyber resilience of ships (ship level)') + `<p>UR E26 is organised around five functional elements – the same as in the IMO guidelines:</p>` +
      TB(['Function', 'What it means on board'], [
        ['Identify', 'Know what you have: vessel asset inventory of CBS (hardware, software, versions, network connections), zones and conduits, who is responsible'],
        ['Protect', 'Segmentation into security zones, controlled conduits / firewalls, access control and accounts, removable media control, controlled remote access, secure configuration, wireless control'],
        ['Detect', 'Ability to notice anomalies: network monitoring, logs, alarms on loss of communication, verification of system integrity'],
        ['Respond', 'Incident response plan; ability to isolate zones; local, independent and/or manual operation of essential functions'],
        ['Recover', 'Backups, restore procedures, recovery plan, tested ability to return systems to a known good state']]) +
      H('Typical UR E26 deliverables and survey') + L([
        '<b>Zones and conduits diagram</b> – which CBS sit in which security zone and how zones are connected.',
        '<b>Cyber security design description</b> and <b>vessel asset inventory</b> prepared by the yard / integrator.',
        '<b>Ship cyber resilience test procedure</b> – demonstrated at commissioning in the presence of class.',
        'The owner’s <b>ship cyber security and resilience programme</b> (procedures for management of change, software updates, remote access, removable media, incident response and recovery) used in operation.',
        'Class verifies at design approval, commissioning and periodic surveys – the details and survey intervals are per the UR and class rules.']) +
      H('UR E27 – Cyber resilience of on-board systems and equipment (supplier level)') + L([
        'Sets the security capabilities a supplier’s CBS must have, largely derived from <b>IEC 62443</b> system / component requirements: identification and authentication, use control, system integrity, data confidentiality, restricted data flow, event logging, availability and backup.',
        'Requires documentation from the supplier (system description, security capabilities, hardening guidelines, how to update and back up) and testing – usually through class <b>type approval</b> and system-level approval.',
        'Covers the supplier’s secure development and update processes so that patches can be delivered and verified in a controlled way.',
        'For the ETO this means new equipment should arrive with <b>user account management, logging, documented ports / services and a defined update and backup method</b> – ask for these documents at delivery.']) + NOTE
    ],
    ['imo', '⚓', 'IMO, SMS & IEC 62443', () =>
      H('IMO – cyber risk in the SMS') + L([
        '<b>IMO Resolution MSC.428(98)</b> (Maritime cyber risk management in safety management systems) affirms that an approved SMS should take cyber risk into account in accordance with the ISM Code, and encourages administrations to ensure this is done no later than the <b>first annual verification of the company’s Document of Compliance after 1 January 2021</b>.',
        '<b>MSC-FAL.1/Circ.3</b> – Guidelines on maritime cyber risk management – gives high-level recommendations and the five functional elements <b>Identify, Protect, Detect, Respond, Recover</b> (the circular has been revised; use the current revision).',
        'In practice this means the SMS contains cyber procedures (risk assessment, roles, removable media, remote access, passwords, backups, incident reporting) and ISM audits / PSC can check that they exist and are followed.',
        'Industry guidance: <b>“The Guidelines on Cyber Security Onboard Ships”</b> (BIMCO and other industry associations) gives practical detail and is widely used to build company procedures.']) +
      H('IEC 62443 – key concepts (conceptual only)') + `<p>IEC 62443 is the international series on security for industrial automation and control systems. UR E26 / E27 borrow its ideas. Parts commonly referenced: 62443-2-1 (asset owner security programme), 62443-3-2 (risk assessment and zones / conduits for system design), 62443-3-3 (system security requirements and security levels), 62443-4-1 (secure product development) and 62443-4-2 (component requirements).</p>` +
      TB(['Concept', 'Meaning for the ETO'], [
        ['Zone', 'A group of assets with the same security requirements, e.g. PMS / ICMS zone, DP zone, ESD / F&G zone, navigation zone, office IT zone, crew zone'],
        ['Conduit', 'The controlled communication path between zones – e.g. a firewall, a data diode or a dedicated gateway. All traffic between zones should go through a defined conduit'],
        ['Security level (SL)', 'SL 1 to SL 4 describe protection against increasingly capable attackers – from casual or coincidental violation (SL 1) up to sophisticated attacks with extended resources (SL 4). SL 0 means no special protection'],
        ['Foundational requirements', 'Seven groups: identification and authentication control, use control, system integrity, data confidentiality, restricted data flow, timely response to events, resource availability'],
        ['Defence in depth', 'Several independent layers (physical locks, segmentation, accounts, hardening, monitoring, backups) so that one failure does not expose the whole system'],
        ['Least privilege', 'Each user, account and connection gets only the access it needs – no shared admin accounts, no any-to-any firewall rules']]) + NOTE
    ],
    ['network', '🧱', 'Network segmentation & firewalls', () =>
      `<p>Segmentation is the single most effective technical control on board: if the crew Wi-Fi or office PC is infected, it must not be able to reach the PMS, DP or ESD. Physical networks are described in the ${A('shipnet.html', 'Onboard Networks &amp; Satcom guide')} and fieldbuses in ${A('indcomms.html', 'Industrial Communications')}.</p>` +
      H('Typical zone layout') + TB(['Zone', 'Typical contents', 'Connections allowed (common practice – confirm with design / maker)'], [
        ['Safety systems', 'ESD, fire & gas, emergency shutdown logic', 'Ideally standalone; at most a one-way / read-only link to monitoring through a defined conduit'],
        ['Control – power and propulsion', 'PMS, generator and switchboard controllers, propulsion / thruster drives', 'Own redundant control networks; link to ICMS via defined gateway; no direct internet'],
        ['Control – DP', 'DP controllers, operator stations, position reference and sensor interfaces', 'Own redundant network; data to monitoring / logging via controlled conduit'],
        ['Monitoring – ICMS / IAS', 'Alarm and monitoring stations, historians', 'Read data from control zones; export to shore only through DMZ / firewall'],
        ['Navigation / bridge', 'ECDIS, radar, autopilot, VDR', 'Separate zone; chart and update traffic via controlled path'],
        ['DMZ / ship-shore', 'Remote-access gateway, data export server, update server', 'The only place where shore connections terminate'],
        ['Office IT', 'Master / admin PCs, e-mail, PMS-planned-maintenance software', 'Internet via satcom firewall; no route to OT'],
        ['Crew / welfare', 'Crew Wi-Fi, entertainment', 'Internet only; fully isolated from all other zones']]) +
      NF1() + H('Practical rules') + L([
        'Every link between zones is a <b>conduit with a firewall or gateway</b> and a documented rule set: “deny all” by default, then only the specific hosts, ports and directions needed.',
        'No <b>dual-homed PCs</b> (one PC with one NIC on IT and one on OT) and no “temporary” cables patched between networks.',
        'Keep <b>unused switch ports disabled</b> or physically blocked, and network cabinets locked.',
        'Wireless access points must not be connected to OT zones unless designed and approved for it.',
        'Separate the redundant OT networks physically as designed (e.g. DP network A and B) – cyber hardening must not reduce redundancy.',
        'Keep the <b>zones and conduits diagram</b> and firewall rule documentation current; every change goes through management of change.',
        'Do not add switches, media converters, routers or 4G / satcom modems to OT networks without approval – unrecorded connections are a classic audit finding.']) + NOTE
    ],
    ['access', '🔑', 'USB, remote access & accounts', () =>
      H('USB / removable media') + L([
        'Removable media (USB sticks, external drives, laptops, maker service PCs, phones on USB charging) is one of the most common infection paths into OT.',
        'Use only <b>company-controlled media</b>; scan on a dedicated standalone scanning station before connecting to any OT system (common practice – confirm with company procedure).',
        '<b>Never charge phones</b> or other personal devices from OT consoles or PMS / DP operator stations.',
        'Disable or physically lock USB ports on OT stations where the maker allows; keep a log of media used on OT systems.',
        'Maker engineers’ laptops: check before connection (scan, purpose, which system), connect only to the agreed system, supervise, record.']) +
      H('Remote access by makers') + L([
        'Remote access must be <b>controlled, logged, time-limited and never permanent</b>.',
        'Session is requested in advance, authorised on board (Master / Chief Engineer / ETO per SMS), opened for the agreed time only and <b>closed afterwards</b> – the connection is disabled, not just idle.',
        'Use the designed remote-access path (DMZ / gateway, individual accounts, strong authentication) – never ad-hoc remote-desktop tools or a modem on the OT network.',
        'Someone on board watches the session where practical and records what was done (who, when, which system, what was changed).',
        'Any change made remotely follows the same change management and testing as an on-board change – especially on PMS and DP.']) +
      NF2() + H('User accounts & passwords') + L([
        'Change <b>default passwords</b> on switches, firewalls, controllers and operator stations at commissioning; keep them in the company-approved password store, not on a label on the console.',
        '<b>Individual accounts</b> where the system supports it; separate operator, engineer and administrator levels (least privilege).',
        'Remove or disable accounts of people who have left the vessel and temporary maker accounts after use.',
        'Lock screens on engineering stations; operator stations that must stay available follow the maker’s design (they are usually protected by physical access to the space).',
        'Password length / complexity and change intervals: per company SMS and system capability.']) + NOTE
    ],
    ['patch', '💾', 'Patching, backups & logging', () =>
      H('Patching / updates without breaking PMS or DP') + L([
        'Install only <b>maker-approved</b> software, firmware and antivirus updates for OT systems – a standard OS patch can break a control application.',
        'Apply through <b>management of change</b>: what is changed, why, risk assessment, who approves, rollback plan, and class notification where the change affects class-approved software (per class rules).',
        '<b>Backup first</b> – full image / configuration of the system to be updated, verified readable.',
        'Prefer testing on a maker test bench or on one redundant unit first; update redundant controllers one at a time, confirming the updated unit is healthy before touching the other.',
        'Plan the timing: DP and PMS updates in port or in a safe, low-risk condition agreed with the Master / DPO / Chief Engineer, not during critical operations.',
        'For DP: assess the effect on the <b>DP FMEA</b> and redundancy concept; after software changes the relevant <b>DP trials / proving tests</b> are carried out as required by the FMEA, company procedures and class – see the ' + A('dpsystem.html', 'DP System guide') + '.',
        'For PMS: after updates verify blackout prevention, load sharing, standby start and breaker logic as appropriate – see the ' + A('pmsguide.html', 'PMS guide') + '.',
        'Update the asset inventory with new software / firmware versions.']) +
      H('Backups & recovery') + TB(['What to back up', 'Notes (common practice – confirm with maker / company procedure)'], [
        ['Controller programs and parameters', 'PLC / controller application, parameter sets, setpoints – after every change'],
        ['Operator / engineering station images', 'Full disk images where the maker provides the tool; restore media and licence keys kept together'],
        ['Network device configurations', 'Switches, firewalls, routers, remote-access gateway'],
        ['Documentation', 'Asset inventory, zones and conduits diagram, IP address list, passwords (in approved secure store)'],
        ['Storage', 'At least one copy offline / disconnected and labelled, stored securely; one copy ashore where company procedure requires'],
        ['Restore test', 'Periodically prove that a backup can actually be restored – an untested backup is not a recovery plan']]) +
      H('Logging and detection') + L([
        'Keep and periodically review firewall, remote-access and system event logs as required by the SMS / cyber plan.',
        'Make sure <b>time synchronisation</b> is correct – logs with wrong time are of little use in an investigation.',
        'Typical indicators: unexpected logins, new devices on the network, network load spikes, communication-loss alarms between controllers, slow operator stations, unknown processes or pop-ups, settings changed without a record.',
        'Where network intrusion detection / monitoring is installed, know who receives its alerts (ship and / or shore).']) + NOTE
    ],
    ['incident', '🚨', 'Cyber incident response on board', () =>
      `<p>Follow the vessel’s <b>cyber incident response plan</b> in the SMS. The priority is always the <b>safety of people, vessel and environment</b> – then containment, then recovery and evidence.</p>` +
      H('First actions (typical sequence)') + L([
        '<b>Recognise and report</b>: tell the OOW / DPO / Chief Engineer / Master immediately. Is anything safety-critical affected (propulsion, DP, power, steering, ESD / F&G, navigation)?',
        '<b>Make safe</b>: put affected critical functions into a safe mode – <b>manual / local control</b>, independent back-up systems, standby generators, DP to a safe operating mode or stop the operation per the DP operations manual and Master’s decision.',
        '<b>Isolate</b>: disconnect the affected zone from others and from shore (open the conduit – remote-access gateway, satcom link to OT, the infected PC’s network cable) in a controlled way that does not drop a running critical process.',
        '<b>Do not power-cycle blindly</b>: a reboot can destroy evidence (memory, logs) and may not come back up. Isolate the network first; restart only when needed for safety or agreed with company / maker.',
        '<b>Record</b>: time line, symptoms, screenshots / photos of screens, what was disconnected, who did what.',
        '<b>Report</b> per SMS to the company (DPA / designated cyber contact) and the maker; external reporting (flag, class, authorities) as required by the company procedure.']) +
      NF3() + H('Recovery') + L([
        'Recover only from known-good backups or maker-supplied media, after the cause is understood and removed.',
        'Change passwords that may have been exposed; check other systems for the same infection path (e.g. the same USB stick).',
        'Test functions before return to service – for DP and PMS the appropriate tests / trials per FMEA, company procedure and class.',
        'Reconnect zones one at a time and monitor.',
        'Lessons learned: update the risk assessment, the asset inventory and the procedures.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'The difference between IT and OT priorities – <b>availability and safety come first</b> on OT.',
        'Whether your vessel falls under <b>IACS UR E26 / E27</b> (new ships contracted for construction on or after 1 July 2024) and where its zones and conduits diagram, asset inventory and cyber resilience test procedure are kept.',
        'The company cyber procedures in the <b>SMS</b> (IMO MSC.428(98), MSC-FAL.1/Circ.3 guidelines): roles, reporting, removable media, remote access, passwords, backups, incident response.',
        'The physical OT network: switches, firewalls, gateways, remote-access boxes, satcom connections and which zone each system is in.',
        'IEC 62443 concepts: zones, conduits, security levels, defence in depth, least privilege.',
        'How to authorise, supervise, log and close a <b>maker remote-access</b> session.',
        'How to prepare an OT software update: maker approval, MoC, backup, test, DP / PMS checks.',
        'Where the backups are, how old they are and whether a restore has been tested.',
        'How each critical system can be operated in <b>manual / local / independent</b> mode if its network is lost or isolated.',
        'First actions in a cyber incident: make safe, isolate, don’t reboot blindly, record, report.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & testing', () =>
      TB(['Interval (common practice – confirm with maker / company procedure, unless a source is named)', 'Task'], [
        ['Each maker visit / remote session', 'Authorise, supervise, log and close the session; scan media and laptops; record changes'],
        ['After every OT change', 'Backup controller / station configuration; update asset inventory and drawings; MoC records'],
        ['Periodically (e.g. monthly – common practice)', 'Review remote-access, firewall and event logs; check for unknown devices; check that remote access is disabled when not in use'],
        ['Periodically (common practice)', 'Review user accounts – remove leavers and temporary accounts; check that default passwords are not in use'],
        ['Periodically (common practice)', 'Verify backups are readable; carry out a test restore on a non-critical system or test hardware'],
        ['As released by maker', 'Assess and apply maker-approved patches, firmware and antivirus definitions through MoC'],
        ['Periodically (per SMS – drills)', 'Cyber incident drill / table-top exercise including manual / local operation of critical systems'],
        ['Commissioning and class surveys (per UR E26 and class rules)', 'Ship cyber resilience test procedure, demonstration of security functions, documentation update'],
        ['Annual ISM verification (per ISM Code / MSC.428(98))', 'Cyber risk management covered within the SMS audit']]) +
      H('Good practice') + L([
        'Keep a simple cyber logbook on board for media use, remote sessions, account changes and backups.',
        'Label network cables and switch ports at both ends; keep the IP address list current.',
        'Physically secure network cabinets, server rooms and engineering stations.']) + NOTE
    ],
    ['trouble', '🧰', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely causes', 'Checks / actions'], [
        ['OT operator station very slow / frozen', 'Hardware or disk fault, network storm, malware, failed update', 'Check redundant station works; check network load and switch LEDs; isolate the station if suspicious; report; restore from backup per maker'],
        ['Communication-loss alarms between controllers', 'Cable / connector / switch fault, broadcast storm or loop, misconfigured device added', 'Check physical layer and switch status; look for newly connected devices or patch cables; see Industrial Communications page'],
        ['Unknown device or IP on OT network', 'Unauthorised laptop, maker device left connected, new equipment not in inventory', 'Identify physically by switch port; disconnect if not authorised; update inventory; report'],
        ['Remote access found open when no session was planned', 'Session not closed, permanent access left configured, compromise', 'Close / disable; check logs for activity; inform company and maker; change credentials'],
        ['Antivirus alert on OT station', 'Infected USB / laptop, false positive', 'Do not delete blindly; isolate from network; record details; report per SMS; consult maker'],
        ['Settings / setpoints changed without record', 'Undocumented maintenance, wrong user level, unauthorised access', 'Compare with last backup; check event log and user accounts; restore authorised values via MoC; report'],
        ['System does not restart after update', 'Incompatible patch, incomplete install, licence issue', 'Use redundant unit; roll back using pre-update backup; contact maker; do not try further changes on the remaining unit'],
        ['Backup will not restore', 'Corrupt or incomplete backup, wrong version, missing licence / key', 'Use another backup copy; contact maker; review backup procedure and restore testing'],
        ['Satcom / internet very slow, high data usage', 'Infected office or crew device, unauthorised streaming, misconfigured updates', 'Check satcom firewall statistics; isolate offending device; confirm crew network is separated from OT'],
        ['GNSS position jumps or time errors on several systems', 'Interference / spoofing, antenna or receiver fault', 'Cross-check with other references and radar; report; DP: reject affected reference per DPO procedures'],
        ['Ransom message or encrypted files on office PC', 'Ransomware', 'Disconnect PC from network immediately; do not power-cycle unless instructed; check OT separation; report per SMS']]) + NOTE
    ],
    ['survey', '🔍', 'Survey & audit points', () =>
      `<p>Class surveyors (UR E26 / E27 ships), ISM auditors, PSC officers and charterer / vetting inspectors increasingly ask cyber questions. Typical questions and checks:</p>` +
      L([
        'Is cyber risk addressed in the <b>SMS</b>? Show the procedures and who is responsible on board (MSC.428(98)).',
        'Show the <b>asset inventory</b> – is it up to date with current software / firmware versions?',
        'Show the <b>zones and conduits diagram</b> / network drawing – does it match what is installed?',
        'How is <b>remote access</b> controlled? Show the log of recent sessions and prove access is closed now.',
        'How is <b>removable media</b> controlled? Show the scanning station and log.',
        'Are default passwords changed? How are accounts managed and leavers removed?',
        'When were the critical systems last <b>backed up</b>? Where are the backups? Has a restore been tested?',
        'How are <b>software updates</b> managed – MoC records, maker approval, class notification where required?',
        'Show the <b>incident response plan</b> and evidence of a drill; how would you operate PMS / DP / steering manually if the network is lost?',
        'Is the crew network separated from OT? Any unused switch ports open, unlocked network cabinets, phones charging on consoles?',
        'Crew awareness: do crew know how to recognise and report a cyber incident?']) + NOTE
    ],
    ['refs', '📚', 'References', () =>
      TB(['Document', 'What this guide uses it for'], [
        ['IACS UR E26 – Cyber resilience of ships', 'Ship-level requirements: identify, protect, detect, respond, recover; asset inventory; zones and conduits; documentation; testing and survey; applicability to new ships contracted for construction on or after 1 July 2024'],
        ['IACS UR E27 – Cyber resilience of on-board systems and equipment', 'Supplier / system-level security capabilities, documentation and type approval testing'],
        ['IEC 62443 series – Security for industrial automation and control systems', 'Zones and conduits, security levels SL 1–4, seven foundational requirements, defence in depth'],
        ['IMO Resolution MSC.428(98) – Maritime cyber risk management in safety management systems', 'Cyber risk in the SMS no later than the first annual DOC verification after 1 January 2021'],
        ['IMO MSC-FAL.1/Circ.3 – Guidelines on maritime cyber risk management (current revision)', 'Five functional elements; high-level approach used in company procedures'],
        ['The Guidelines on Cyber Security Onboard Ships (BIMCO and industry associations)', 'Practical on-board measures: removable media, remote access, segmentation, incident response']]) +
      `<p>Related pages: ${A('indcomms.html', 'Industrial Communications')}, ${A('shipnet.html', 'Onboard Networks &amp; Satcom guide')}, ${A('dpsystem.html', 'DP System guide')}, ${A('pmsguide.html', 'PMS guide')}, ${A('network.html', 'Network &amp; Serial Calculators')}. The class rules of the vessel’s classification society and the makers’ documentation give the actual requirements for each vessel.</p>` + NOTE
    ]
  ];
  ETO.page({
    title: 'Cyber & OT Security (Guide)', icon: '🔐', accent: '#7c3aed',
    subtitle: 'Practical ETO view of cyber and OT security on ships and offshore units – IT vs OT, IACS UR E26 / E27, IMO cyber risk management in the SMS, IEC 62443 zones and conduits, segmentation, removable media, maker remote access, patching without breaking PMS / DP, backups, incident response and audit points.',
    refs: ['IACS UR E26', 'IACS UR E27', 'IEC 62443', 'IMO MSC.428(98)', 'MSC-FAL.1/Circ.3', 'BIMCO Cyber Guidelines'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
