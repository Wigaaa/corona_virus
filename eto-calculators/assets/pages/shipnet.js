(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const NOTE = '<p>General guidance only. SOLAS, the LSA Code, flag and class requirements, the company’s IT / cyber-security procedures and the equipment makers’ documentation always govern. Values labelled “common practice” must be confirmed with the maker / company procedure.</p>';

  const S = [
    ['overview', '🌐', 'Overview', () =>
      `<p>A modern ship or offshore unit carries several networks side by side: <b>satellite communications</b> to shore, a <b>business / office LAN</b>, <b>crew internet and Wi-Fi</b>, <b>operational technology (OT)</b> networks for automation, navigation and power management, <b>CCTV</b>, <b>telephones</b> and the safety-critical <b>general emergency alarm (GA) and public address (PA)</b> systems. The ETO is usually the person on board who keeps these working, even where IT support is ashore.</p>` +
      H('How the pieces fit together') + L([
        '<b>Satcom</b> (VSAT, LEO service, L-band backup) → satcom modems / terminals → <b>router / firewall</b> that selects the active link (failover).',
        'Firewall → <b>core switch</b> → <b>access switches</b> in each zone (bridge, ECR, accommodation, cargo / process areas) over copper or fibre.',
        'Traffic is separated into <b>VLANs / zones</b>: business, crew, OT, guest, CCTV, voice – with the firewall controlling what may cross between them.',
        'Edge devices: PCs, Wi-Fi access points, IP cameras, IP phones, printers – many powered by <b>PoE</b> (IEEE 802.3).',
        'Safety systems (GA, PA, sound-powered telephones) are designed to work <b>independently</b> of the IT network and of the main power supply – see the Telephones and PA / GA tabs.']) +
      H('Related pages') + L([
        'IPv4 subnetting and PoE budgets: ' + A('network.html', 'Network &amp; Serial Calculators') + '.',
        'Cyber risk management, IACS UR E26 / E27, OT security: ' + A('cyber.html', 'Cyber &amp; OT Security guide') + '.',
        'GMDSS equipment, radio surveys and L-band safety services: ' + A('gmdss.html', 'GMDSS &amp; Radio guide') + '.',
        'Ex equipment in hazardous areas (cameras, APs, phones): ' + A('hazardous.html', 'Ex / Hazardous Area Guide') + '.',
        'UPS for network racks, satcom and PA amplifiers: ' + A('upsguide.html', 'Battery &amp; UPS guide') + '.']) + NOTE
    ],
    ['satcom', '🛰️', 'Satcom: VSAT, LEO & L-band', () =>
      `<p>Most vessels now combine a high-throughput primary link (geostationary <b>VSAT</b> and / or a <b>LEO</b> service) with a lower-throughput but very robust <b>L-band</b> backup. The router / firewall decides which link carries which traffic.</p>` +
      H('VSAT (geostationary, Ku / Ka / C band)') + TB(['Part', 'Function / what to know'], [
        ['Stabilised antenna (above-deck unit, ADU)', 'Parabolic dish on a motorised, gyro-stabilised pedestal under a radome; keeps pointing at a geostationary satellite while the ship rolls, pitches and turns'],
        ['ACU (antenna control unit)', 'Below-deck controller: satellite selection, tracking, heading input (usually NMEA from the gyro), blockage-zone settings, diagnostics and transmit mute'],
        ['BUC (block up-converter)', 'Converts the transmit IF from the modem up to the satellite RF band and amplifies it; it is the transmitting part – a source of RF exposure'],
        ['LNB (low-noise block down-converter)', 'Amplifies the weak received signal and converts it down to an IF that can run on coax to the modem'],
        ['Rotary joint / IF cables', 'Carry TX / RX IF, DC power for BUC / LNB and reference signals between the above-deck and below-deck units; connectors and water ingress are common fault points'],
        ['Satellite modem', 'Modulates / demodulates, holds the service provider configuration, controls transmit authorisation; hands traffic to the router'],
        ['Heading input', 'Antenna needs a correct and stable heading (gyro) to acquire and track; loss of heading causes search or loss of lock']]) +
      H('Blockage zones and RF radiation hazard') + L([
        'Masts, funnels, cranes and other antennas shadow the dish at certain bearings and elevations. These sectors are programmed in the ACU as <b>blockage zones</b> so the antenna mutes transmission and, on dual-antenna installations, hands over to the other antenna.',
        'The BUC transmits high RF power through the dish. Each maker defines an <b>RF radiation hazard zone</b> in front of the antenna. Use the maker’s figures for that zone – no generic distance applies.',
        'Before working aloft near any transmitting antenna (VSAT, radar, MF/HF, L-band), get the antenna <b>muted or switched off</b> and tagged under the permit-to-work / aloft procedure.',
        'Transmit mute is also set for sectors where the beam would hit the bridge wing, helideck or other manned areas, if the maker’s installation guide calls for it.']) +
      H('LEO services (low-earth-orbit constellations)') + L([
        'Use <b>flat-panel, electronically steered (phased-array) terminals</b> – the beam is steered electronically, so there is <b>no moving dish</b> and no mechanical stabilisation.',
        'Satellites move across the sky, so the terminal needs a <b>wide clear view of the sky</b>; partial obstruction causes short, repeated drop-outs rather than a fixed blind sector.',
        'Power is supplied through the maker’s power supply / router or PoE-type cable depending on the model – use only the maker’s cable type and length limits.',
        'Mounting: rigid, vibration-free, as high and clear as practical, away from radar beams and other transmitting antennas, with cable glands and drip loops per the maker’s marine installation guide.',
        'Treat LEO terminals like any other external network connection: they must go through the ship firewall, not straight into a switch.']) +
      H('L-band backup (e.g. Inmarsat FleetBroadband, Iridium Certus)') + L([
        'Small terminals with low data rates compared with VSAT / LEO, but less affected by rain fade and with wide coverage. FleetBroadband uses geostationary satellites; Iridium Certus uses a LEO constellation with pole-to-pole coverage.',
        'Typical use: backup data and voice, e-mail when the main link is down, telemetry and alerts.',
        'Some L-band terminals also provide GMDSS / maritime safety services – those are covered by radio survey requirements; see the ' + A('gmdss.html', 'GMDSS &amp; Radio guide') + '.']) +
      H('Failover and routing') + L([
        'A <b>multi-WAN router / firewall</b> monitors each link (link state and reachability checks) and moves traffic to the next link when the primary fails.',
        'Routing policy usually sends business and OT-remote-support traffic over the most reliable link and keeps crew internet off the expensive L-band backup.',
        'Test failover deliberately (unplug primary, observe switchover and return) – a failover that has never been tested often does not work when needed.',
        'Keep the satcom equipment, router and core switch on <b>UPS</b> – see the ' + A('upsguide.html', 'Battery &amp; UPS guide') + '.']) + NOTE
    ],
    ['lan', '🔀', 'Ship LAN design', () =>
      `<p>A ship LAN is usually a <b>star / tree</b>: a core switch (often redundant) in the IT / server room, with access switches in each zone. Distances between zones and electrical noise from drives and HV equipment favour <b>fibre</b> backbones.</p>` +
      H('Building blocks') + TB(['Element', 'Design notes'], [
        ['Core switch', 'Managed Layer 3 switch or pair of switches; carries VLAN trunks to the access switches; may route between VLANs or leave that to the firewall'],
        ['Access switches', 'Managed switches near the users (bridge, ECR, accommodation decks); PoE versions feed APs, cameras and phones'],
        ['Structured cabling', 'Copper twisted pair to the outlets; per IEEE 802.3 a copper Ethernet / PoE channel is limited to 100 m (common design: 90 m permanent link plus patch cords)'],
        ['Fibre between zones', 'Immune to EMI and earth-potential differences between distant parts of the ship; multimode for shorter runs, single-mode for long runs – match transceivers and fibre type'],
        ['Patch panels and labels', 'Every cable labelled at both ends and on the drawing; unlabelled cabling is the main cause of long fault-finding'],
        ['Power', 'Racks on UPS; separate supplies for redundant core switches where fitted'],
        ['Cable routing', 'Data cables segregated from power cables per class / installation rules; marine-approved cable types, glands at bulkhead penetrations to keep fire and watertight integrity']]) +
      H('VLANs – separating traffic') + TB(['VLAN / zone', 'Typical content', 'Notes'], [
        ['Business / office', 'Master, chief engineer and office PCs, mail, planned-maintenance and reporting software', 'Access to shore office via satcom, controlled by firewall'],
        ['Crew', 'Crew welfare internet, crew Wi-Fi', 'No access to business or OT; often bandwidth-limited'],
        ['OT / automation', 'IAS / alarm and monitoring, PMS, navigation network, engine controls', 'Most protected; no direct internet; remote access only by controlled means'],
        ['Guest / visitors / contractors', 'Service engineers, charterers, surveyors', 'Internet only; isolated from all ship systems'],
        ['CCTV', 'IP cameras and NVR', 'Separate VLAN; cameras should not reach the internet'],
        ['Voice', 'IP phones and IP-PABX', 'Separate VLAN, often with priority (QoS)']]) +
      H('IP addressing, DHCP and DNS') + L([
        'Use private address ranges (RFC 1918: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16) inside the ship and give each VLAN its own subnet – plan subnets with the ' + A('network.html', 'Network &amp; Serial Calculators') + ' (IPv4 subnet calculator).',
        'A device can only talk directly to devices in the same subnet; anything else goes via its default gateway (router / firewall). Wrong mask or gateway is a classic fault.',
        '<b>DHCP</b> hands out addresses to PCs, phones and crew devices; give servers, switches, cameras, NVRs and OT equipment <b>fixed addresses or DHCP reservations</b> and record them.',
        '<b>DNS</b> resolves names to addresses; if “internet is down” but pinging an IP address works, suspect DNS.',
        'Keep an up-to-date <b>IP address list and network drawing</b> on board; it is also an asset-inventory item for cyber-security (IACS UR E26).',
        'Navigation equipment networked to IEC 61162-450 uses its own dedicated network rules (multicast datagrams); do not connect it to general office switches.']) + NOTE
    ],
    ['wifi', '📶', 'Wi-Fi', () =>
      `<p>Wi-Fi (IEEE 802.11) on ships is difficult because <b>steel bulkheads and decks block radio signals</b> very effectively. Coverage has to be designed cabin by cabin and space by space rather than with a few powerful access points.</p>` +
      H('Access points (APs)') + L([
        'Many low-power APs placed in corridors or inside cabins work better than a few high-power ones – the signal rarely passes more than one steel bulkhead usefully.',
        'Fire doors, steel cabin doors and machinery casings form hard boundaries; open-plan areas (mess rooms, bridge) are easier.',
        'APs are usually PoE-powered from access switches and managed by a controller (hardware or software) for consistent settings, roaming and firmware.',
        'In hazardous areas only certified Ex equipment may be used – see the ' + A('hazardous.html', 'Ex / Hazardous Area Guide') + '.',
        'Do a <b>site survey</b> (signal-strength walk test) after installation and after refits.']) +
      H('Channel planning') + L([
        '<b>2.4 GHz</b>: longer range but few channels; with 20 MHz channels only three do not overlap (commonly 1, 6 and 11). Neighbouring APs must use different non-overlapping channels.',
        '<b>5 GHz</b> (and <b>6 GHz</b> on newer equipment): many more channels, less range – well suited to dense AP layouts in cabins.',
        'Use narrower channel widths where APs are dense; wide channels look fast on paper but increase interference between neighbours.',
        'Permitted channels and transmit power depend on the national radio regulations of the flag / port state – set the correct country code in the controller.',
        'Keep AP transmit power moderate so clients roam to the nearest AP instead of sticking to a distant one.']) +
      H('Crew Wi-Fi separation') + L([
        'Crew Wi-Fi uses its own SSID mapped to the <b>crew VLAN</b>, with client isolation so crew devices cannot see each other.',
        'Business and OT networks are never reachable from crew or guest SSIDs; personal devices are a common entry route for malware – see the ' + A('cyber.html', 'Cyber &amp; OT Security guide') + '.',
        'Use WPA2 / WPA3 encryption with strong passphrases; change guest passwords regularly (common practice – confirm with company procedure).',
        'Captive portal / voucher systems are often used to control crew data allowances.']) + NOTE
    ],
    ['firewall', '🧱', 'Firewalls & segmentation', () =>
      `<p>Segmentation means dividing the network into <b>zones</b> and allowing only the traffic that is needed between them. IACS UR E26 (cyber resilience of ships) requires ships in its scope to group computer-based systems into <b>security zones</b> with controlled communication (“conduits”) between them. Details of UR E26 / E27 are in the ${A('cyber.html', 'Cyber &amp; OT Security guide')}.</p>` +
      H('Why OT is separated') + L([
        'OT systems (alarm and monitoring, PMS, propulsion and steering controls, navigation) affect <b>safety of the ship</b> – a malware infection or misconfiguration can cause blackout or loss of control.',
        'OT equipment often runs old operating systems that cannot be patched quickly and must not be scanned or updated without maker approval.',
        'OT traffic is predictable, so strict “allow only what is needed” rules are practical.',
        'Remote maintenance by makers must go through a controlled, logged path that is enabled only when needed – never a permanently open connection or a modem / 4G router fitted by a service engineer.']) +
      H('Typical zones') + TB(['Zone', 'Purpose'], [
        ['Outside (WAN)', 'Satcom links – untrusted'],
        ['DMZ', 'Servers that must be reached from outside or from several zones (e.g. mail relay, update server, remote-access gateway); a compromise there does not give direct access to internal zones'],
        ['Business', 'Office systems'],
        ['Crew / guest', 'Internet only'],
        ['OT', 'Automation and navigation – no internet, tightly controlled conduits'],
        ['CCTV / voice', 'Own zones, limited access to viewing stations / PABX']]) +
      H('Rules review') + L([
        'Default rule: <b>deny everything</b>, then allow specific sources, destinations and ports with a recorded reason.',
        'Review the rule set periodically and after every change or service visit; remove temporary rules opened for service engineers.',
        'Check that the firewall’s firmware is supported and updated per company procedure; change default passwords.',
        'Keep backups of the firewall and switch configurations, and a record of who changed what.',
        'Watch for <b>bypasses</b>: dual-homed PCs bridging two networks, USB sticks, unauthorised Wi-Fi or mobile routers.']) + NOTE
    ],
    ['cctv', '📹', 'CCTV', () =>
      `<p>Shipboard CCTV covers engine room, steering gear, cargo / process areas, gangway, mooring stations, lifeboat stations and helideck. Most new systems use <b>IP cameras</b> on a separate VLAN with a <b>network video recorder (NVR)</b>.</p>` +
      H('Components') + TB(['Part', 'What to know'], [
        ['IP camera', 'Fixed or PTZ (pan-tilt-zoom); marine housings with suitable IP rating, heaters and wipers where exposed; set a fixed IP address and change default passwords'],
        ['NVR / video server', 'Records streams to disk; check disk health, retention period and time synchronisation (correct timestamps matter for investigations)'],
        ['Viewing stations', 'Bridge, ECR, CCR / cargo control room; client software or monitors fed from the NVR'],
        ['PoE switch', 'Powers the cameras; total PoE load must stay within the switch budget'],
        ['Fibre / media converters', 'For long runs to masts, cranes and the forecastle']]) +
      H('PoE budget') + L([
        'IEEE 802.3 PoE classes: 802.3af up to 15.4 W per port at the switch, 802.3at up to 30 W, 802.3bt up to 60 W (Type 3) or 90 W (Type 4) at the switch. Cameras with heaters, IR illuminators or PTZ motors often need 802.3at or 802.3bt.',
        'Sum the worst-case port powers and compare with the switch’s total PoE budget – use the PoE power budget calculator on ' + A('network.html', 'Network &amp; Serial Calculators') + '.',
        'Cable length per copper channel is limited to 100 m (IEEE 802.3); beyond that use fibre and a local PoE switch or injector.',
        'Cold weather: heater start-up raises power demand – a camera that works in summer may reboot in winter if the budget is tight.']) +
      H('Cameras in hazardous areas') + L([
        'Cameras on tanker decks, in pump rooms, near gas handling or drilling areas must be <b>certified Ex equipment</b> for the zone, gas group and temperature class.',
        'Ex cameras use flameproof or other protected housings and certified cable glands; do not open them or alter glands outside the Ex maintenance rules.',
        'PoE / data circuits entering a hazardous area also have to comply with the Ex installation concept – see the ' + A('hazardous.html', 'Ex / Hazardous Area Guide') + '.']) + NOTE
    ],
    ['phones', '☎️', 'Telephones & talk-back', () =>
      `<p>Ships carry several independent voice systems so that orders can still be passed when one system fails.</p>` +
      H('Automatic telephone exchange (PABX / IP-PABX)') + L([
        'Connects cabins, offices, bridge, ECR and workshops; may also route calls to satcom lines.',
        'IP-PABX systems run on the ship LAN (voice VLAN, PoE phones) – they depend on switches, PoE and the UPS, so they are <b>not</b> a replacement for the independent systems below.',
        'Keep the extension list and emergency numbers posted and current.']) +
      H('Sound-powered telephones') + L([
        'Generate their own speech signal from the handset (and often a hand-cranked generator for the ringer) – they work <b>without any ship power supply</b>.',
        'Typically link the bridge, engine control room, steering gear compartment, emergency generator room and other key stations.',
        'SOLAS II-1/37 requires at least two independent means of communicating orders from the navigation bridge to the engine control position (one of them an engine-room telegraph), and SOLAS II-1/29 requires a means of communication between the bridge and the steering gear compartment. Sound-powered telephones are a common way of providing an independent means – the approved arrangement for each ship is set by flag / class.',
        'Common faults: corroded or wet terminals in exposed stations, damaged cords, failed ringer generators.']) +
      H('Talk-back / intercom') + L([
        'Loudspeaker-based systems for hands-free communication, e.g. bridge to mooring stations, ECR to engine room, cargo control.',
        'Often powered from the emergency switchboard or a battery-backed supply – check the drawings for each ship.',
        'In noisy spaces, use acoustic hoods, headsets or visual call indication.']) +
      H('Portable radios') + L([
        'UHF / VHF handheld radios are widely used for operational communication; GMDSS two-way VHF radiotelephone apparatus is a separate, surveyed requirement – see the ' + A('gmdss.html', 'GMDSS &amp; Radio guide') + '.']) + NOTE
    ],
    ['pa_ga', '📢', 'PA / GA alarm', () =>
      `<p>The <b>general emergency alarm (GA)</b> and the <b>public address (PA)</b> system are life-saving appliances. SOLAS Chapter III, Regulation 6 requires a general emergency alarm system complying with the LSA Code (chapter 7, section 7.2.1) on all ships, and a public address system complying with the LSA Code (section 7.2.2) on passenger ships. Many cargo ships use a combined PA / GA system.</p>` +
      H('General emergency alarm – LSA Code 7.2.1 (key points)') + L([
        'Capable of sounding the general emergency alarm signal: <b>seven or more short blasts followed by one long blast</b> on the ship’s whistle or siren, and additionally on an electrically operated bell, klaxon or equivalent warning system.',
        'Powered from the ship’s <b>main supply and the emergency source of electrical power</b>.',
        'Operable from the <b>navigation bridge</b> and (except for the ship’s whistle) also from other strategic points.',
        'Audible throughout all accommodation and normal crew working spaces.',
        'Once activated, it continues to sound until it is manually turned off or is temporarily interrupted by a message on the public address system.',
        'Sound level (LSA Code 7.2.1): at least <b>80 dB(A)</b> and at least <b>10 dB(A) above ambient</b> noise (normal equipment operation, ship underway in moderate weather) in interior and exterior spaces; in cabins without loudspeakers an electronic alarm transducer is fitted, and at the sleeping position in cabins and in cabin bathrooms at least <b>75 dB(A)</b> and at least 10 dB(A) above ambient.',
        'In high-noise spaces (engine room) flashing lights / beacons supplement the audible alarm.']) +
      H('Public address – LSA Code 7.2.2 (key points)') + L([
        'A loudspeaker installation able to broadcast messages into all spaces where crew or passengers are normally present and to muster stations, from the navigation bridge and other places on board as the Administration deems necessary.',
        'Protected against unauthorised use, and with an <b>override</b> so that emergency messages are broadcast even if a loudspeaker has been switched off or turned down or the system is in use for other purposes.',
        'Passenger ships have additional SOLAS III/6.5 requirements for the PA system arrangement – check the ship’s approved drawings and flag / class.']) +
      H('Supplies, loops and zones') + L([
        'Main and emergency supplies as above; the emergency source must supply the general alarm for the period required by SOLAS II-1 (18 h on cargo ships under II-1/43, 36 h on passenger ships under II-1/42). Amplifiers are often backed by their own batteries / UPS as well – see the ' + A('upsguide.html', 'Battery &amp; UPS guide') + '.',
        '<b>Loop / line monitoring</b>: the amplifier supervises loudspeaker lines for open circuit, short circuit and earth fault and gives a fault alarm – a fault alarm on a PA / GA loop must be followed up immediately.',
        'Loudspeakers are usually split over two or more loops / amplifiers so that one cable or amplifier failure does not silence a whole area (design per approved drawings).',
        '<b>Zone selection</b>: routine announcements can be made to selected zones; GA activation and emergency calls override zone selection and volume controls.',
        'Fire-resistant cable or routing that avoids high-risk spaces may be required for these circuits – per class / approved drawings.']) +
      H('Testing') + L([
        'SOLAS III/20.6: the general emergency alarm system shall be tested <b>weekly</b>.',
        'Drills (SOLAS III/19) start with the general alarm – use them to confirm audibility in all spaces, including engine room and on deck.',
        'Periodically check each loop’s fault monitoring (simulate open / short at a test point if the maker provides one), emergency override and operation on emergency power – common practice, confirm with maker / company procedure.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'Where every rack, switch, satcom unit, PABX, NVR and PA / GA amplifier is located, how each is powered (main, emergency, UPS) and how to restart it in the right order.',
        'The network drawing, VLAN plan and IP address list – and how to keep them updated after every change.',
        'How satcom failover works on board and how to check which link is active.',
        'How to mute / switch off VSAT, LEO and L-band transmitters before work aloft, and where the maker’s RF hazard zone information is.',
        'How to read ACU, modem and router status (signal level, lock, transmit enable, blockage).',
        'Basic network fault-finding: link lights, ping, IP / mask / gateway, DHCP lease, DNS, switch port status, PoE status.',
        'Which networks are OT and must not be touched without the maker / company procedure; never connect personal laptops or USB sticks to OT.',
        'Crew Wi-Fi and guest access are separated from business and OT, and how that separation is enforced.',
        'PA / GA: operation from the bridge and other stations, meaning of fault alarms, weekly test and drill duties, and operation on emergency power.',
        'Sound-powered telephone stations and how to test them; independent communication routes for steering gear and engine orders.',
        'PoE budget and cable-length limits when adding cameras or APs.',
        'Ex requirements for any network equipment in hazardous areas.',
        'Cyber-security responsibilities under the ship’s SMS / cyber plan – see the ' + A('cyber.html', 'Cyber &amp; OT Security guide') + '.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & testing', () =>
      TB(['Interval', 'Task'], [
        ['Weekly (SOLAS III/20.6)', 'Test the general emergency alarm system'],
        ['At each drill (SOLAS III/19)', 'General alarm used to summon crew – note any space where it is not audible and any loop fault'],
        ['Daily / each watch (common practice – confirm with maker / company procedure)', 'Check satcom status (active link, signal level, alarms), PA / GA fault panel, UPS status'],
        ['Weekly (common practice – confirm with maker / company procedure)', 'Test sound-powered telephones and talk-back stations; check NVR recording and camera images; check firewall / router logs for alerts'],
        ['Monthly (common practice – confirm with maker / company procedure)', 'Test satcom failover to backup link; check switch and AP status; back up switch, firewall and PABX configurations'],
        ['Quarterly (common practice – confirm with maker / company procedure)', 'Visual inspection of radomes, LEO panels, L-band antennas, cable glands and connectors; clean flat-panel terminals per maker'],
        ['Six-monthly / annually (common practice – confirm with maker / company procedure)', 'Firewall rule review; remove unused accounts and temporary rules; update firmware per company cyber procedure; Wi-Fi coverage check'],
        ['Per maker schedule', 'VSAT antenna pedestal service (belts, motors, sensors), ACU diagnostics, BUC / LNB checks'],
        ['Per maker / class', 'PA / GA amplifier, battery and loop-monitoring tests; operation from emergency power'],
        ['After any change or service visit', 'Update drawings and IP list; confirm no temporary connections or rules remain']]) + NOTE
    ],
    ['trouble', '🔧', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely causes', 'Checks / actions'], [
        ['VSAT no lock / searching', 'Heading input lost, blockage, wrong satellite parameters, LNB fault, IF cable or rotary joint fault', 'Check gyro input to ACU, ship heading vs blockage zones, ACU error log, LNB supply voltage per maker, cable connectors'],
        ['VSAT receives but cannot transmit', 'Transmit muted (blockage zone), BUC fault, modem not authorised, cable fault on TX path', 'Check ACU mute status, modem TX enable, BUC alarms; contact service provider NOC'],
        ['Satcom drops in heavy rain', 'Rain fade (worse at higher frequency bands)', 'Expected behaviour; confirm failover to backup link works'],
        ['LEO service short repeated drop-outs', 'Partial sky obstruction, power supply or cable fault', 'Check terminal obstruction diagnostics, mounting position, power cable and connectors'],
        ['Internet down but ship LAN works', 'Satcom link down, router failover not switching, DNS failure', 'Check active WAN link on router, ping a public IP vs a name, check DNS settings'],
        ['One PC has no network', 'Cable / port fault, wrong VLAN on switch port, DHCP failure, wrong IP / mask / gateway', 'Check link light, switch port status and VLAN, ipconfig / ifconfig, DHCP lease, subnet with the calculator'],
        ['Camera or AP keeps rebooting', 'PoE budget exceeded, cable too long or damaged, heater start-up load', 'Check switch PoE budget and port power, cable length (100 m limit), connectors'],
        ['Poor Wi-Fi in cabins', 'Too few APs for steel structure, co-channel interference, wrong country / power settings', 'Site survey, channel plan, add APs, reduce power / channel width'],
        ['Whole network slow or unstable', 'Switching loop, broadcast storm, failing switch, malware', 'Check switch logs and spanning-tree alarms, isolate segments, check firewall logs; inform company IT'],
        ['PA / GA loop fault alarm', 'Open, short or earth fault on loudspeaker line, water in a speaker, amplifier fault', 'Identify loop, isolate sections, check speakers in exposed areas, measure line per maker; report – GA is a safety item'],
        ['GA not audible in a space', 'Speaker / bell failure, volume set low, loop fault, ambient noise increased', 'Test speakers in that space, check override function, add flashing beacon if noise is high'],
        ['Sound-powered phone no ring / no speech', 'Corroded terminals, wet station, damaged cable or handset, ringer generator fault', 'Inspect and dry station, check continuity of the line, replace handset / cord']]) + NOTE
    ],
    ['survey', '📋', 'Survey & audit points', () =>
      L([
        '<b>PSC and flag inspections</b>: general alarm sounds correctly and is audible in accommodation, engine room and working spaces; PA works from the bridge; weekly GA tests recorded; drills carried out with the alarm.',
        '<b>Safety equipment survey</b> (class / flag on behalf of the Administration): general emergency alarm and PA systems, their supplies from main and emergency sources, and operation on emergency power.',
        '<b>Class survey of new ships under IACS UR E26</b>: inventory of computer-based systems, network zoning / segmentation, security of remote access and documented cyber-resilience measures.',
        '<b>ISM / company audits</b>: cyber risk management in the SMS, network drawing and asset list up to date, user accounts and passwords controlled, backups, incident response plan.',
        '<b>Radio surveys</b> cover GMDSS equipment, including any L-band terminal used for GMDSS – see the ' + A('gmdss.html', 'GMDSS &amp; Radio guide') + '.',
        'Communication between bridge and steering gear compartment and between bridge and engine control position (SOLAS II-1/29 and II-1/37) is checked at surveys and steering gear tests.',
        'Ex certification and condition of any network / camera equipment in hazardous areas.',
        'Typical findings: GA not audible in noisy spaces, PA / GA loop faults left unresolved, no records of tests, no network documentation, OT and business networks connected without a firewall, default passwords on cameras and switches.']) + NOTE
    ],
    ['refs', '📚', 'References', () =>
      TB(['Document', 'What this guide uses it for'], [
        ['SOLAS Chapter III – Life-saving appliances and arrangements (Reg. 6, 19, 20)', 'Requirement for general emergency alarm and (passenger ships) public address; drills; weekly GA test'],
        ['IMO International Life-Saving Appliance (LSA) Code – chapter 7', 'GA alarm signal, main and emergency supply, operation from bridge, sound levels; PA broadcast and override'],
        ['IACS UR E26 – Cyber resilience of ships', 'Security zones and conduits, network segmentation, asset inventory'],
        ['IEEE 802.3 – Ethernet (including PoE)', '100 m copper channel limit; PoE power classes 802.3af / at / bt'],
        ['IEEE 802.11 – Wireless LAN', 'Wi-Fi bands and channels'],
        ['IEC 61162-450 – Maritime navigation and radiocommunication equipment and systems: digital interfaces – multiple talkers and multiple listeners – Ethernet interconnection', 'Networking of navigation equipment, kept separate from office networks']]) +
      `<p>Also referred to in the text: SOLAS Chapter II-1 (Reg. 29 steering gear communication, Reg. 37 bridge to engine communication, Regs. 42 / 43 emergency source duration), IACS UR E27 (cyber resilience of on-board systems and equipment), RFC 1918 (private IPv4 address ranges). Makers’ manuals for satcom, network and PA / GA equipment give the actual settings and RF hazard zones for each installation.</p>` + NOTE
    ]
  ];
  ETO.page({
    title: 'Onboard Networks & Satcom (Guide)', icon: '🌐', accent: '#0891b2',
    subtitle: 'What the ETO should know about ship networks and communications – VSAT, LEO and L-band satcom, ship LAN and VLANs, Wi-Fi, firewalls and OT segmentation, CCTV, telephones, PA and general emergency alarm, maintenance and troubleshooting.',
    refs: ['SOLAS Ch. III', 'IMO LSA Code', 'IACS UR E26', 'IEEE 802.3', 'IEEE 802.11', 'IEC 61162-450'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
