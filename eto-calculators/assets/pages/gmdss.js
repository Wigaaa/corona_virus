(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const NOTE = '<p>General guidance only. SOLAS Chapter IV as amended, the flag Administration’s requirements, the ITU Radio Regulations, the radio surveyor / class and the equipment makers’ documentation always govern. Values labelled “common practice” must be confirmed with the maker / company procedure.</p>';

  const S = [
    ['overview', '📻', 'Overview', () =>
      `<p>The <b>Global Maritime Distress and Safety System (GMDSS)</b> is the internationally agreed system of equipment, procedures and services for distress, urgency and safety communications at sea. Its carriage requirements are in <b>SOLAS Chapter IV</b> (Radiocommunications); the operating procedures and frequencies are in the <b>ITU Radio Regulations</b>. SOLAS Chapter IV applies to all passenger ships and to cargo ships of <b>300 gross tonnage and upwards</b> on international voyages (SOLAS IV/1).</p>` +
      H('Where the ETO fits in') + L([
        'Operation of GMDSS equipment for distress traffic is the job of the <b>certificated radio operators</b> on the bridge (SOLAS IV/16) – usually the Master and deck officers holding a GMDSS operator certificate.',
        'The ETO is typically responsible for the <b>technical side</b>: power supplies and the reserve source of energy, batteries and chargers, antennas and cabling, fault-finding, planned maintenance, support to the radio surveyor and – where the ship relies on it – the <b>at-sea electronic maintenance capability</b> (SOLAS IV/15).',
        'If you hold a GMDSS operator certificate yourself, you may also be designated for radio duties – check the company / flag manning arrangements.',
        'The ETO must never cause a false distress alert while testing – see the false alerts tab.']) +
      H('Main building blocks') + TB(['Block', 'Purpose'], [
        ['Terrestrial radio (VHF, MF, HF with DSC)', 'Alerting and voice communication with coast stations and ships; digital selective calling (DSC) carries the alert'],
        ['Recognised mobile satellite service', 'Ship-to-shore alerting and communications via a ship earth station of a service recognised by IMO'],
        ['Maritime Safety Information (MSI)', 'Navigational and meteorological warnings and forecasts received by NAVTEX and by EGC satellite receivers'],
        ['Locating devices', 'Satellite EPIRB (406 MHz with 121.5 MHz homing) and SART / AIS-SART for locating survivors'],
        ['Survival craft equipment', 'Portable two-way VHF radiotelephones and SARTs carried to the survival craft'],
        ['Power and maintenance', 'Supply from main and emergency source plus a reserve source of energy; maintenance methods chosen per sea area']]) +
      `<p>Related pages: ${A('upsguide.html', 'Battery &amp; UPS guide')}, ${A('switchboards.html', 'MSB &amp; ESB guide')}, ${A('shipnet.html', 'Onboard Networks &amp; Satcom guide')} and ${A('cyber.html', 'Cyber &amp; OT Security guide')}.</p>` + NOTE
    ],
    ['areas', '🌍', 'Functions, sea areas & 2024 modernisation', () =>
      H('Functional requirements (SOLAS IV/4)') +
      `<p>Every ship, while at sea, shall be capable of the following functions:</p>` + L([
        'Transmitting <b>ship-to-shore distress alerts</b> by at least <b>two separate and independent means</b>, each using a different radiocommunication service.',
        'Receiving <b>shore-to-ship</b> distress alerts.',
        'Transmitting and receiving <b>ship-to-ship</b> distress alerts.',
        'Transmitting and receiving search and rescue co-ordinating communications.',
        'Transmitting and receiving on-scene communications.',
        'Transmitting and receiving signals for locating.',
        'Transmitting and receiving maritime safety information.',
        'Transmitting and receiving general radiocommunications to and from shore-based radio systems or networks.',
        'Transmitting and receiving bridge-to-bridge communications.']) +
      H('Sea areas (SOLAS IV/2)') + TB(['Sea area', 'Definition (summary)', 'Typical additional equipment'], [
        ['A1', 'Within radiotelephone coverage of at least one VHF coast station in which continuous DSC alerting is available, as defined by a Contracting Government', 'VHF DSC installation (SOLAS IV/7 and IV/8)'],
        ['A2', 'Excluding A1, within radiotelephone coverage of at least one MF coast station in which continuous DSC alerting is available, as defined by a Contracting Government', 'MF radiotelephony and MF DSC in addition (SOLAS IV/9)'],
        ['A3', 'Excluding A1 and A2, within coverage of a recognised mobile satellite service supported by the ship earth station carried on board, in which continuous alerting is available', 'Either a ship earth station of a recognised mobile satellite service, or MF/HF with DSC, as SOLAS IV/10 allows'],
        ['A4', 'An area outside sea areas A1, A2 and A3', 'MF/HF with DSC (SOLAS IV/11); polar coverage depends on the satellite service used']]) +
      `<p>The sea areas a ship trades in are stated on the <b>Record of Equipment</b> of its radio certificate. The actual coast station coverage is published by the coastal states (ITU and IMO GMDSS publications / Master Plan) – the ship may only rely on an area if its equipment fits that area.</p>` +
      H('Key frequencies (ITU Radio Regulations)') + TB(['Use', 'Frequency / channel'], [
        ['VHF DSC distress, urgency, safety', 'Channel 70 (156.525 MHz)'],
        ['VHF distress and safety radiotelephony', 'Channel 16 (156.8 MHz)'],
        ['VHF bridge-to-bridge / navigation safety', 'Channel 13 (156.65 MHz)'],
        ['VHF on-scene / aircraft communication', 'Channel 6 (156.3 MHz)'],
        ['MF DSC distress', '2187.5 kHz'],
        ['MF distress radiotelephony', '2182 kHz'],
        ['HF DSC distress', '4207.5, 6312, 8414.5, 12577 and 16804.5 kHz'],
        ['NAVTEX', '518 kHz international service; 490 kHz national services'],
        ['Satellite EPIRB', '406 MHz band (Cospas-Sarsat), with 121.5 MHz homing signal'],
        ['SART (radar)', '9 GHz X-band, responds to the ship / aircraft X-band radar'],
        ['AIS-SART', 'Transmits on the AIS channels (AIS 1 and AIS 2)']]) +
      H('The GMDSS modernisation (in force 1 January 2024)') + L([
        'IMO completed a review and modernisation of the GMDSS and adopted amendments to SOLAS (including Chapter IV) at MSC 105 in 2022; they <b>entered into force on 1 January 2024</b>.',
        'Sea area A3 is now defined by the coverage of a <b>recognised mobile satellite service</b> rather than by one named satellite operator, so more than one provider can be used for GMDSS.',
        'IMO has recognised mobile satellite services of <b>Inmarsat</b> and of <b>Iridium</b>. Iridium is a low-earth-orbit constellation and also covers the polar regions; geostationary services do not cover the high polar latitudes. Always check which service the ship’s terminal supports and the coverage stated in IMO documentation.',
        '<b>NBDP (radio telex) is no longer a carriage requirement</b> for MF/HF installations under the modernised rules; existing NBDP equipment may still be fitted.',
        'The requirements were restructured so that ships must carry equipment able to perform the SOLAS IV functions in their sea areas; the exact equipment options per area are in SOLAS IV/7–11 as amended – check the current consolidated text and flag interpretations.',
        'Existing installations are generally not required to be replaced solely because of the modernisation; flag Administrations publish their own implementation guidance.']) + NOTE
    ],
    ['equipment', '🗼', 'Shipboard GMDSS equipment', () =>
      TB(['Equipment', 'What it does', 'ETO points'], [
        ['VHF radio with DSC', 'Radiotelephony on channels 6, 13 and 16 and DSC on channel 70; continuous DSC watch on channel 70 (SOLAS IV/7 and IV/12)', 'DSC watch receiver may be separate or integrated; check MMSI programmed, GNSS position input, handset and loudspeaker, antenna VSWR'],
        ['MF or MF/HF radio with DSC', 'Radiotelephony and DSC on MF (A2) and on MF/HF (A3 / A4); DSC watch receiver scanning the distress frequencies', 'Separate transmit antenna and DSC watch receiver antenna; antenna tuning unit; transmitter output and tuning checks'],
        ['Ship earth station of a recognised mobile satellite service', 'Ship-to-shore distress alerting and communications; on many terminals also EGC reception', 'Antenna clear of obstructions and radar beam; GNSS input; distress button cover; log-in status to the satellite service'],
        ['NAVTEX receiver', 'Receives MSI on 518 kHz (and 490 kHz where fitted) in coastal areas', 'Set station and message type selection per the voyage; certain message types cannot be deselected; check antenna and noise'],
        ['EGC receiver', 'Receives MSI over a recognised satellite service (Inmarsat SafetyNET or the Iridium service) where there is no NAVTEX coverage', 'Often part of the satellite terminal; check log-in and position for area-based broadcasts'],
        ['Satellite EPIRB', '406 MHz distress alert via Cospas-Sarsat, 121.5 MHz homing; many units include a GNSS receiver to send position', 'Float-free with hydrostatic release; battery and HRU expiry; registration; annual test; shore-based maintenance'],
        ['SART / AIS-SART', 'Locating of survival craft by radar (SART) or AIS (AIS-SART)', 'Battery expiry; self-test; stowage so that it can be quickly carried to survival craft'],
        ['Portable two-way VHF radiotelephone', 'On-scene communication between survival craft, ship and rescue units', 'Primary (non-rechargeable, sealed) battery with expiry date for emergency use; separate rechargeable battery for daily use where provided'],
        ['Reserve source of energy', 'Supplies the radio installations if main and emergency sources fail (SOLAS IV/13)', 'Battery bank, charger, changeover and monitoring – see power tab'],
        ['Radio log and publications', 'Record of radio events and tests (SOLAS IV/17); ITU and IMO publications for the maritime mobile service', 'Electronic or paper as allowed by flag; keep available for the surveyor']]) +
      H('Installation requirements worth knowing (SOLAS IV/6)') + L([
        'Radio installations shall be located so that <b>no harmful interference</b> of mechanical, electrical or other origin affects their proper use, and so as to ensure electromagnetic compatibility with other equipment.',
        'They shall be located to ensure the greatest possible degree of safety and operational availability, protected against water, extremes of temperature and other adverse environmental conditions.',
        'A reliable, permanently arranged electrical <b>light, independent of the main and emergency sources</b>, shall illuminate the radio controls.',
        'Distress alert controls must be clearly marked, protected against inadvertent operation, and – for the primary installation – operable from the position from which the ship is normally navigated.',
        'The ship’s position must be available to the DSC and satellite equipment (usually automatically from the GNSS); SOLAS IV/18 deals with position updating.',
        'Equipment shall conform to IMO performance standards and be type approved; IEC 61097 series gives the GMDSS equipment test standards, IEC 60945 the general environmental and EMC requirements for navigation and radiocommunication equipment.']) + NOTE
    ],
    ['survival', '🛟', 'EPIRB, SART & survival craft VHF', () =>
      H('Satellite EPIRB') + L([
        'Transmits a <b>406 MHz</b> distress message through the <b>Cospas-Sarsat</b> system, which carries the beacon identity (coded with the ship’s MMSI or other approved coding) and – for GNSS-equipped beacons – the position.',
        'A low-power <b>121.5 MHz homing signal</b> lets aircraft and rescue units home in on the beacon; newer beacons may also carry an AIS locating signal.',
        'Float-free type, mounted in a bracket with a <b>hydrostatic release unit (HRU)</b> so that it releases and activates automatically if the ship sinks; it can also be activated manually.',
        'IMO performance standards require the battery to operate the EPIRB for at least <b>48 hours</b>.',
        'The beacon must be <b>registered</b> with the flag State (or its nominated registry) and the registration and coding must match the ship – checked at survey and in the annual test.',
        'SOLAS IV/15: satellite EPIRBs shall be tested at intervals not exceeding <b>12 months</b> (Administration may extend to <b>17 months</b>) and subjected to <b>shore-based maintenance</b> at intervals not exceeding <b>5 years</b> – see the maintenance tab.']) +
      H('SART and AIS-SART') + L([
        'Radar SART: when interrogated by a 9 GHz X-band radar it replies with a series of dots on the radar display, leading outward from the SART position along its bearing.',
        'AIS-SART: transmits position and an identity reported as an AIS-SART on AIS displays and ECDIS.',
        'Per IMO performance standards a radar SART must operate for <b>96 hours in standby</b> followed by <b>8 hours</b> of transmission while being interrogated.',
        'SOLAS III/6: at least one SART (radar or AIS) on each side of every passenger ship and of every cargo ship of 500 GT and upwards; at least one on cargo ships of 300 GT up to 500 GT.',
        'Stow so they can be rapidly placed in any survival craft; mark the position. Battery expiry date marked on the unit.']) +
      H('Portable two-way VHF radiotelephones') + L([
        'SOLAS III/6: at least <b>three</b> on every passenger ship and every cargo ship of 500 GT and upwards; at least <b>two</b> on cargo ships of 300 GT up to 500 GT.',
        'Per IMO performance standards the primary battery is sized for at least <b>8 hours</b> operation at the specified duty cycle; the sealed primary battery is kept for emergency use and replaced by its expiry date.',
        'Channel 16 and at least one other channel are required; the units must be watertight and suitable for use in survival craft per the IMO performance standard.',
        'Portable VHFs used daily for cargo or mooring work should not be the GMDSS units unless they are fitted with a separate rechargeable battery – common practice, follow flag guidance.']) +
      H('Hydrostatic release units (SOLAS III/20)') + L([
        'Disposable HRUs shall be <b>replaced when their date of expiry has passed</b>; the expiry date is marked by the maker.',
        'Non-disposable (serviceable) HRUs shall be <b>serviced at intervals not exceeding 12 months</b> at an approved servicing station (extension to 17 months possible per SOLAS III/20 where the Administration allows).',
        'Check the HRU is the type approved for the EPIRB bracket and that the weak link and lanyard arrangement is correct per the maker.']) + NOTE
    ],
    ['power', '🔋', 'Power supply & reserve source', () =>
      H('Supply arrangements (SOLAS IV/13)') + L([
        'There shall be available at all times while the ship is at sea a supply of electrical energy sufficient to operate the radio installations and to charge any batteries used as part of a reserve source.',
        'The radio installations are supplied from the <b>main source</b> and from the <b>emergency source</b> of electrical power. SOLAS II-1/43 (cargo ships) lists the VHF, MF, MF/HF and ship earth station among consumers to be supplied by the emergency source for <b>18 hours</b>; for passenger ships SOLAS II-1/42 gives <b>36 hours</b>.',
        'A <b>reserve source of energy</b> shall be provided to supply the radio installations for distress and safety communications in case of failure of the main and emergency sources.',
        'Reserve source duration (SOLAS IV/13): at least <b>1 hour</b> on ships provided with an emergency source of electrical power complying fully with SOLAS II-1/42 or 43 (including supply to the radio installations); at least <b>6 hours</b> on ships not so provided.',
        'The reserve source need not supply independent HF and MF installations at the same time; it shall be independent of the propelling power of the ship and of the ship’s electrical system.',
        'Where the reserve source is a rechargeable battery, a means of <b>automatically charging</b> it shall be provided, able to recharge it to the minimum capacity requirements within <b>10 hours</b>.',
        'The capacity of the battery shall be checked, using an appropriate method, at intervals not exceeding <b>12 months</b>, when the ship is not at sea.',
        'Batteries shall be installed to ensure the highest degree of service, a reasonable lifetime and reasonable safety; battery temperature should stay within the maker’s limits whether charging or idle.',
        'If equipment needs an uninterrupted input from the ship’s navigational or other equipment (for example GNSS position), means shall be provided so that this input continues if the main or emergency source fails.']) +
      H('Typical arrangement (common practice – confirm with maker / company procedure)') + TB(['Item', 'What to check'], [
        ['GMDSS console power supply / charger', 'AC supplies from main and emergency switchboards, automatic changeover to battery, charger output voltage and current, alarms to the bridge'],
        ['Battery bank (often 24 V DC)', 'Type (sealed / VRLA or vented), date installed, terminal condition, ventilation, temperature, labelled for GMDSS use only'],
        ['Battery monitoring', 'Voltage and charge / discharge current display; low voltage and charger fault alarms; record readings in the radio log'],
        ['Distribution', 'Dedicated fuses or breakers per radio unit; no non-GMDSS loads on the reserve source unless the arrangement is approved'],
        ['Emergency light for radio controls', 'Independent of main and emergency sources (SOLAS IV/6); test with the battery supply'],
        ['GNSS / UPS', 'Position source kept powered as required; UPS units for computer-based terminals maintained and battery-tested']]) +
      `<p>Battery types, charging regimes and capacity testing in more depth: ${A('upsguide.html', 'Battery &amp; UPS guide')}. Emergency switchboard supplies: ${A('switchboards.html', 'MSB &amp; ESB guide')}.</p>` +
      H('Annual battery capacity check – practical points') + L([
        'Agree the method in advance with the company / surveyor: usually a controlled <b>discharge test</b> against the required load and duration, or a method recommended by the battery maker.',
        'Do it in port (SOLAS requires the check when the ship is not at sea) and make sure the batteries are <b>recharged</b> before sailing.',
        'Record the method, load, duration, end voltage and result in the radio log / maintenance records.']) + NOTE
    ],
    ['antennas', '📡', 'Antennas, earthing & interference', () =>
      H('Antennas') + TB(['Antenna', 'ETO points (common practice – confirm with maker / company procedure)'], [
        ['VHF (radiotelephone and DSC)', 'Vertical whips mounted as high and clear as practicable; separation from other VHF and AIS antennas per maker; check connectors and radials, VSWR with an in-line meter'],
        ['MF/HF transmit', 'Whip or wire antenna with an antenna tuning unit (coupler) at its base; insulators kept clean of salt and soot; feed-through and coupler box sealed'],
        ['MF/HF DSC watch receiver', 'Separate receive antenna so the watch is kept while transmitting; often an active antenna with DC supplied over the coax'],
        ['Satellite terminal', 'Clear view of the sky over the required elevation range; out of the radar beam; away from funnel exhaust; distance from other satcom antennas per maker'],
        ['NAVTEX', 'Active or passive antenna away from noise sources such as switching power supplies and LED lighting; check preamplifier supply'],
        ['GNSS', 'Clear sky view; feeds DSC, satellite terminal and EPIRB programming; a lost GNSS input affects the position in a distress alert']]) +
      H('Coax, connectors and couplers') + L([
        'Use the cable type and maximum length specified by the maker; long or wrong coax raises loss and can make the transmitter or receiver fail its tests.',
        'Weatherproof outdoor connectors (self-amalgamating tape plus UV-resistant cover, or the maker’s kit); water in the coax is a frequent cause of high VSWR and low output.',
        'Keep minimum bend radius; protect cables where they pass through decks and near hot surfaces.',
        'The antenna tuning unit retunes for each frequency; failing to tune usually points to a damaged antenna, wet coupler or broken RF earth.']) +
      H('Earthing and bonding') + L([
        'MF/HF transmitters need a <b>low-impedance RF earth</b> – usually a wide copper strap from the antenna coupler and transceiver to the hull. Corroded or painted-over earth points reduce output and increase interference.',
        'Bond equipment cases per the maker; do not rely on the coax screen as the only earth.',
        'Lightning / surge protection where the maker provides it.']) +
      H('Interference') + L([
        'Typical sources: switching power supplies, variable frequency drives, LED lighting drivers, poorly bonded cable screens, and other on-board transmitters.',
        'SOLAS IV/6 requires radio installations to be located so that no harmful interference affects their proper use; IEC 60945 covers EMC of the navigation and radio equipment itself.',
        'Find the source by switching suspect circuits off one at a time (with permission) while listening on the affected receiver; fix with filtering, screening, re-routing or proper bonding.']) +
      `<p>Satcom networking and IP terminals: ${A('shipnet.html', 'Onboard Networks &amp; Satcom guide')}. Remote access and software updates of radio equipment: ${A('cyber.html', 'Cyber &amp; OT Security guide')}.</p>` + NOTE
    ],
    ['methods', '🧭', 'Maintenance methods & radio log', () =>
      H('Maintenance requirements (SOLAS IV/15)') + L([
        'Equipment shall be designed so that main units can be replaced readily, without elaborate recalibration or readjustment.',
        'Equipment shall be constructed and installed so that it is readily accessible for inspection and on-board maintenance.',
        'Adequate information shall be provided to enable the equipment to be properly operated and maintained.',
        'Adequate tools and spares shall be provided to enable the equipment to be maintained.',
        'Availability shall be ensured by methods such as <b>duplication of equipment</b>, <b>shore-based maintenance</b> or <b>at-sea electronic maintenance capability</b>, or a combination of these, as approved by the Administration.']) +
      TB(['Sea areas', 'Minimum number of methods (SOLAS IV/15)'], [
        ['A1 and A2', 'At least one of the three methods, or a combination as approved by the Administration'],
        ['A3 and A4', 'A combination of at least two of the three methods, as approved by the Administration']]) +
      TB(['Method', 'Meaning for the ETO'], [
        ['Duplication of equipment', 'Additional equipment installed per IMO radio maintenance guidelines (for example a second VHF DSC and a second means of long-range alerting); must be kept operational and is tested like the primary units'],
        ['Shore-based maintenance', 'A contract / arrangement with a shore service organisation able to repair the equipment; keep the agreement on board for the surveyor'],
        ['At-sea electronic maintenance capability', 'A qualified person on board (holder of a GMDSS maintenance qualification acceptable to the flag) with spares, tools and documentation – often the ETO']]) +
      `<p>IMO radio maintenance guidelines for the GMDSS for sea areas A3 and A4 describe what duplication and at-sea maintenance mean in practice; the flag Administration states which combination it accepts.</p>` +
      H('GMDSS radio log (SOLAS IV/17 and ITU Radio Regulations)') + L([
        'SOLAS IV/17 requires a record to be kept, as required by the Radio Regulations and satisfactory to the Administration, of all incidents connected with the radiocommunication service which appear to be of importance to safety of life at sea.',
        'Typical entries: distress, urgency and safety traffic; tests and their results; battery checks; faults and repairs; changes of watch; ship’s position as required by the flag / Radio Regulations.',
        'The log is usually in a flag-approved format, paper or electronic; it is checked by the radio surveyor and by PSC.',
        'ETO entries: maintenance done, spares used, battery capacity test, EPIRB annual test, antenna work – signed and dated.']) + NOTE
    ],
    ['falsealert', '🚫', 'False distress alerts', () =>
      `<p>False distress alerts load search and rescue services and can mask real distress. IMO has issued <b>guidelines for the avoidance of false distress alerts</b> (IMO Assembly resolution A.814(19)), and cancellation procedures are given in IMO guidance and in the IAMSAR Manual Volume III carried on board.</p>` +
      H('Avoiding false alerts – ETO points') + L([
        'Never press a distress button to “test” it. Use only the maker’s self-test / test call functions, and make sure everybody on the bridge knows tests are in progress.',
        'When servicing or removing an <b>EPIRB</b>, make sure it cannot activate: follow the maker’s procedure, take it out of the bracket carefully (removing it can activate some beacons when wet), and keep it away from water.',
        'Test EPIRBs and SARTs only with their self-test function, or in a screened environment / by an approved station.',
        'When disposing of old EPIRBs and SARTs, remove or disable the battery per the maker and update the registration.',
        'Protective covers over distress buttons must be intact; damaged covers are a survey and PSC finding.',
        'After software updates or replacing a DSC unit, check the <b>MMSI</b> and test call settings before using it.']) +
      H('Cancelling a false alert (summary of IMO guidance)') + TB(['Alert sent by', 'Action (qualitative – follow the bridge card / IAMSAR Vol. III)'], [
        ['VHF DSC', 'Reset / cancel the alert on the equipment immediately; then cancel by voice on channel 16 addressed to all stations giving ship name, call sign, MMSI, position and stating that the distress alert of the given date and time is cancelled'],
        ['MF DSC', 'Reset / cancel immediately; then cancel by voice on 2182 kHz in the same way'],
        ['HF DSC', 'Reset / cancel immediately; then cancel by voice on the radiotelephone distress frequency associated with each HF band on which the alert was sent'],
        ['Satellite ship earth station', 'Notify the appropriate rescue co-ordination centre via the satellite service that the alert is cancelled, giving ship identity, position and time of the false alert'],
        ['EPIRB', 'Switch it off if possible, then contact the nearest coast station or rescue co-ordination centre and cancel the alert; record in the log'],
        ['Any false alert', 'Record the event and the cancellation in the radio log; report as required by company procedure']]) +
      `<p>What matters is that the shore side is told quickly, so that search and rescue resources are not committed to a false alert.</p>` + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'The ship’s <b>sea areas</b> as stated on the Record of Equipment, and what equipment is required for each.',
        'Which <b>maintenance methods</b> the ship uses (SOLAS IV/15) – if at-sea electronic maintenance is one of them, you may be the nominated person and need the qualification the flag requires.',
        'The <b>power supply</b> single-line: main and emergency supplies to the GMDSS console, the reserve battery, charger, changeover and alarms, and the independent emergency light.',
        'Reserve source duration that applies to the ship (1 hour or 6 hours per SOLAS IV/13) and how the annual capacity check is done.',
        'The ship’s <b>MMSI</b>, call sign and EPIRB identity, and that they match the registration and the equipment programming.',
        'Expiry dates: EPIRB battery, EPIRB HRU, SART batteries, portable VHF primary batteries – and the dates of the last EPIRB annual test and shore-based maintenance.',
        'How to run equipment <b>self-tests and DSC test calls</b> without sending a distress alert.',
        'Antenna locations, coax runs, couplers and earth points; how to measure VSWR / forward and reflected power.',
        'Typical interference sources on board and how to find them.',
        'What the radio surveyor will check, so the ship is ready – see the survey tab.',
        'How GMDSS equipment connects to ship networks, and the cyber rules for updates and remote access – see ' + A('cyber.html', 'Cyber &amp; OT Security guide') + '.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & testing', () =>
      TB(['Interval', 'Task'], [
        ['Daily (common practice / flag radio log format – confirm with company procedure)', 'Internal test of DSC equipment without radiation where provided; check reserve battery voltage and charger; check printers / displays; confirm satellite terminal logged in and position updating'],
        ['Weekly (common practice / flag radio log format – confirm with company procedure)', 'DSC test call to a coast station where the coast station supports it, or per flag instructions; check reserve source operation on load as the log format requires'],
        ['Monthly (common practice / flag radio log format – confirm with company procedure)', 'EPIRB and SART self-tests and visual inspection (bracket, HRU, expiry dates, lanyard); portable VHF check; battery terminals and enclosure; antenna and insulator visual check'],
        ['Not exceeding 12 months, ship not at sea (SOLAS IV/13)', 'Capacity check of the reserve source batteries using an appropriate method'],
        ['Not exceeding 12 months, may be extended to 17 months by the Administration (SOLAS IV/15; IMO MSC/Circ.1040 as revised)', 'Annual test of satellite EPIRB: emission on operational frequencies, coding and registration; may be done on board or at an approved station'],
        ['Not exceeding 5 years (SOLAS IV/15; IMO MSC/Circ.1039)', 'Shore-based maintenance of the satellite EPIRB at an approved shore-based maintenance facility'],
        ['Not exceeding 12 months (SOLAS III/20)', 'Servicing of non-disposable hydrostatic release units at an approved station'],
        ['At expiry date marked by the maker', 'Replace disposable HRU, EPIRB battery, SART battery and portable VHF primary batteries'],
        ['Annual (SOLAS I/9 periodical / renewal survey windows)', 'Prepare for the radio survey – see survey tab'],
        ['Per maker / PMS (common practice – confirm with maker / company procedure)', 'Antenna, coupler and connector inspection; VSWR and output power checks; software updates per maker and cyber procedure; cleaning of insulators']]) +
      H('Good practice') + L([
        'Record all tests in the GMDSS radio log with time (UTC), result and signature.',
        'Keep EPIRB annual test reports and shore-based maintenance certificates on board for the surveyor.',
        'Plan battery and HRU replacements well before the expiry dates; check spares are not themselves near expiry.',
        'After any repair to a radio unit, carry out the full functional test (including DSC test call) before declaring it operational.']) + NOTE
    ],
    ['trouble', '🧰', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely causes', 'Checks / actions'], [
        ['DSC alert / call shows no position', 'GNSS input lost, wrong interface setting, GNSS unit unpowered', 'Check GNSS status and NMEA input, cabling and power; enter position manually if needed and record in the log'],
        ['VHF transmits but range is poor', 'Antenna or coax damaged, water in connector, high VSWR, wrong antenna', 'Measure forward / reflected power; inspect connectors; test with a known good antenna'],
        ['MF/HF will not tune or shows tuning fault', 'Damaged antenna, wet or faulty coupler, broken RF earth, coax fault', 'Inspect antenna and insulators; check coupler box for water; check earth strap to hull; test coax'],
        ['DSC watch receiver not receiving', 'Receive antenna or active antenna supply fault, interference, receiver fault', 'Check antenna and DC feed; run internal test; listen for noise; test call with a coast station'],
        ['High noise on NAVTEX or MF receivers', 'Local interference from switching supplies, drives, LED lighting; poor screening or bonding', 'Switch off suspect circuits one at a time with permission; improve screening, filtering, bonding'],
        ['Satellite terminal not logged in', 'Antenna obstructed, GNSS position missing, subscription / commissioning issue, cable fault', 'Check sky view, GNSS, cable and terminal status; contact the service provider per procedure'],
        ['Reserve battery low voltage alarm', 'Charger fault, AC supply lost, battery aged, load left on', 'Check AC supplies and charger output; measure cell / block voltages; check loads; plan capacity test or replacement'],
        ['Charger output but battery not charging', 'Open fuse or breaker, loose or corroded terminal, faulty changeover', 'Check fuses and terminals; measure charge current; inspect changeover circuit'],
        ['EPIRB self-test fails', 'Battery depleted or expired, internal fault, GNSS test failure', 'Check expiry; repeat per maker; send to approved station; arrange replacement – a failed EPIRB affects the certificate'],
        ['SART self-test fails', 'Battery depleted or expired, unit fault', 'Replace battery or unit per maker; record and inform the Master'],
        ['DSC equipment shows wrong MMSI', 'Unit replaced or reset, wrong programming', 'Do not transmit; have it reprogrammed per maker / flag procedure; check EPIRB coding too'],
        ['Inadvertent distress alert transmitted', 'Button pressed during test or cleaning, EPIRB activated when removed', 'Cancel immediately per the false alerts tab; record in log; report per company procedure']]) + NOTE
    ],
    ['survey', '🔍', 'Survey & audit points', () =>
      H('Radio survey (SOLAS Chapter I)') + L([
        'Cargo ships: the radio installations are surveyed for the <b>Cargo Ship Safety Radio Certificate</b> (SOLAS I/9) – initial, periodical and renewal surveys. Its validity is not more than <b>5 years</b> (SOLAS I/14). Under the harmonised system, the periodical survey is held within <b>3 months before or after each anniversary date</b>.',
        'Passenger ships: radio installations are covered by the <b>Passenger Ship Safety Certificate</b> and surveyed at its annual renewal survey (SOLAS I/7).',
        'The certificate is supplemented by a <b>Record of Equipment</b> (Form R for the radio certificate) listing the sea areas, the equipment and the maintenance methods – the surveyor checks the ship against it.']) +
      H('What radio surveyors, class and PSC typically check') + TB(['Item', 'What is looked at'], [
        ['Certificates and records', 'Valid radio certificate and Record of Equipment; ship station licence; operator certificates of the radio personnel'],
        ['Radio log', 'Kept up to date; daily, weekly and monthly tests recorded; distress / safety events recorded'],
        ['VHF, MF and MF/HF', 'Operational test including DSC test call where possible; correct MMSI; position input; distress button covers'],
        ['Satellite terminal and EGC', 'Logged in to the recognised service; test function; MSI reception'],
        ['NAVTEX', 'Operational; correct station selection; message reception'],
        ['EPIRB', 'Registration, coding matching the ship, annual test report, shore-based maintenance record, battery and HRU expiry dates, correct mounting'],
        ['SART / AIS-SART and portable VHF', 'Number per SOLAS III/6, self-test, battery expiry, stowage'],
        ['Reserve source of energy', 'Battery condition, automatic charging, alarms, record of annual capacity check; changeover to battery demonstrated'],
        ['Emergency light for radio controls', 'Works independent of main and emergency sources'],
        ['Maintenance methods', 'Duplicated equipment working, shore-based maintenance agreement on board, or qualified person / spares for at-sea maintenance as stated on the Record of Equipment'],
        ['Antennas and installation', 'Condition of antennas, insulators, cables and earthing; equipment location and protection'],
        ['Operator familiarity (PSC)', 'Officers can demonstrate distress procedures and cancellation of a false alert']]) + NOTE
    ],
    ['refs', '📚', 'References', () =>
      TB(['Document', 'What this guide uses it for'], [
        ['SOLAS Chapter IV – Radiocommunications (as amended, including the GMDSS modernisation in force 1 January 2024)', 'Application, sea areas, functional requirements, equipment, watches, sources of energy (IV/13), maintenance methods and EPIRB testing (IV/15), radio personnel and records'],
        ['SOLAS Chapter I – General provisions', 'Radio survey and Cargo Ship Safety Radio Certificate (I/9), passenger ship survey (I/7), certificate validity (I/14)'],
        ['ITU Radio Regulations', 'Distress and safety frequencies, DSC and radiotelephony procedures, radio records and station licences'],
        ['IMO MSC/Circ.1039 – Guidelines for shore-based maintenance of satellite EPIRBs', 'Shore-based maintenance of satellite EPIRBs at intervals not exceeding 5 years'],
        ['IMO MSC/Circ.1040 (as revised) – Guidelines on annual testing of 406 MHz satellite EPIRBs', 'Content of the annual EPIRB test'],
        ['IEC 61097 series – Global maritime distress and safety system (GMDSS)', 'Test standards for type approval of GMDSS equipment']]) +
      `<p>Also referred to in the text: SOLAS Chapter II-1 (emergency source of electrical power, regulations 42 and 43), SOLAS Chapter III (regulation 6 – SARTs and two-way VHF; regulation 20 – hydrostatic release units), IMO resolution A.814(19) on avoidance of false distress alerts, IAMSAR Manual Volume III, IMO radio maintenance guidelines for the GMDSS (sea areas A3 and A4), IMO performance standards for GMDSS equipment, and IEC 60945 (general requirements for maritime navigation and radiocommunication equipment). The flag Administration’s instructions and the equipment makers’ manuals give the actual procedures for each vessel.</p>` + NOTE
    ]
  ];
  ETO.page({
    title: 'GMDSS & Radio Equipment (Guide)', icon: '📻', accent: '#0369a1',
    subtitle: 'The ETO’s view of GMDSS – sea areas and functions, VHF / MF / HF DSC, recognised satellite services, NAVTEX and EGC, EPIRB, SART and portable VHF, the 2024 modernisation, reserve source of energy and batteries, antennas and earthing, maintenance methods, tests, false alerts and the radio survey.',
    refs: ['SOLAS Ch. IV', 'SOLAS Ch. I', 'ITU Radio Regulations', 'IMO MSC/Circ.1039', 'IMO MSC/Circ.1040', 'IEC 61097 series'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
