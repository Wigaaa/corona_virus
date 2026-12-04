(function () {
  const { esc } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const NOTE = '<p>General guidance only. SOLAS, the flag Administration, class rules, the IMO performance standards, the type-approval documents and the maker’s manuals always govern. Items labelled “common practice” must be confirmed with the maker / company procedure.</p>';

  const NF1 = () => { const D = ETO.D; const ins = [['Bridge microphones', 'workstations', 'mic'], ['Sensor data', 'GNSS · gyro · log · AIS …', 'sen'], ['Radar / ECDIS', 'screen images', 'img'], ['VHF audio', 'radiotelephone', 'vhf']];
const outs = [['Fixed capsule', 'survives with the wreck', 'fix', 'alt'], ['Float-free capsule', 'floats free if she sinks', 'ff', 'alt'], ['Long-term medium', 'internal · longer period', 'lt', ''], ['Playback / download', 'network / USB', 'pb', ''], ['Bridge panel', 'status · alarms · save', 'pnl', 'grn']];
return ETO.fig({ id: 'vdc', title: 'VDR – inputs, main unit, capsules and power', w: 860, h: 400, minw: 680,
  svg: ins.map((o, i) => { const c = 110 + i * 46; return D.box(20, c - 20, 200, 40, o[0], o[1], o[2]) + D.pa(`220,${c} 300,${c}`); }).join('') +
    D.box(300, 86, 200, 168, 'Main unit', 'collects · time-stamps · writes', 'mu') +
    D.box(20, 284, 200, 44, 'Ship supply', 'main / UPS / emergency (design)', 'sup', '', 'alt') + D.w('220,306 380,306 380,254') +
    D.box(20, 342, 200, 44, 'Reserve battery', 'dedicated · 2 h bridge audio', 'res', '', 'alt') + D.w('220,364 420,364 420,254') +
    D.w('500,175 560,175') + D.dot(560, 175) + D.w('560,44 560,324') + outs.map((o, i) => { const c = 44 + i * 70; return D.pa(`560,${c} 610,${c}`) + (i > 0 && i < 4 ? D.dot(560, c) : '') + D.box(610, c - 24, 220, 48, o[0], o[1], o[2], '', o[3]); }).join(''),
  keys: {
    mic: ['Bridge microphones', 'Placed so that conversation at the workstations is recorded.'],
    sen: ['Sensor data', 'Navigation and ship data from the bridge equipment – see the data tab.'],
    img: ['Radar / ECDIS images', 'Screen images recorded from the radar and ECDIS.'],
    vhf: ['VHF audio – radiotelephone', 'Audio of VHF communications is recorded. At the annual test check the level and that the channel is alive.'],
    mu: ['Main / concentrator unit', 'Collects sensor data, audio and images; time-stamps them and writes to the storage media in a rolling loop.'],
    sup: ['Ship supply', 'The main VDR supply may come from a UPS or emergency board – installation design.'],
    res: ['Dedicated reserve source', 'Battery that keeps the VDR recording bridge audio for 2 hours after loss of ship’s power. Separate from the bridge UPS; replacement date marked by the maker.'],
    fix: ['Fixed protective capsule', 'Hardened capsule on deck built to survive fire, impact, penetration and deep-water pressure; underwater locating device. Do not open it.'],
    ff: ['Float-free capsule', 'Released automatically and floats free if the ship sinks, with a means of indicating its location. Keep it free of paint, lashings and obstructions; check release-unit and battery dates.'],
    lt: ['Long-term recording medium', 'Internal storage for a longer recording period, accessible from inside the ship (current performance standard).'],
    pb: ['Playback / download', 'Network or USB port and maker software for saving and replaying data.'],
    pnl: ['Bridge alarm / control panel', 'VDR status and alarms; often carries the save / data-protect function.'] } }); };
  const NF2 = () => { const D = ETO.D; const ap = (pts, p) => `<polyline class="ar" data-p="${p}" points="${pts}" marker-end="url(#ah)"/>`;
return ETO.fig({ id: 'vdp', title: 'VDR power – ship supply and the 2-hour reserve', w: 800, h: 300, minw: 620,
  svg: D.box(20, 40, 170, 50, 'Ship supply', 'main / UPS / emergency', 'sup', 'sup', 'alt') + D.w('190,65 300,65', 'sup') +
    D.box(20, 170, 170, 50, 'Reserve battery', 'dedicated to the VDR', 'res', 'res', 'alt') + D.w('190,195 300,195', 'res') +
    D.box(300, 40, 170, 180, 'VDR main unit', '', 'mu', 'mu') +
    ap('470,70 550,70', 'aud') + D.box(550, 46, 200, 48, 'Bridge audio', 'microphones', 'aud', 'aud', 'grn') +
    ap('470,130 550,130', 'dat') + D.box(550, 106, 200, 48, 'Sensor data', '', 'dat', 'dat', 'grn') +
    ap('470,190 550,190', 'dat') + D.box(550, 166, 200, 48, 'Radar / ECDIS images', '', 'img', 'dat', 'grn') +
    `<g data-v="b c"><rect x="300" y="250" width="${'170'}" height="20" rx="4" style="fill:color-mix(in srgb,#d97706 25%,var(--card));stroke:#d97706"/>` + D.t(385, 265, '2 h reserve', 'bs') + `</g>` +
    `<g data-v="c">` + D.t(560, 262, 'recording stops automatically', 'warn', 'start') + `</g>` +
    `<g data-v="d">` + D.t(510, 262, 'check: normal recording, no power alarm', 'lb', 'start') + `</g>`,
  steps: [
    { t: 'Normal', d: 'The VDR runs from the ship’s supply and records bridge audio, sensor data and radar / ECDIS images.', live: ['sup', 'mu', 'aud', 'dat'] },
    { t: 'Ship’s power lost', d: 'The dedicated reserve source takes over and keeps the VDR recording bridge audio (IMO VDR performance standard). It is separate from the bridge UPS.', live: ['res', 'mu', 'aud'], show: ['b'] },
    { t: 'After 2 hours', d: 'Recording stops automatically when the 2-hour reserve period ends. The exhausted reserve no longer feeds anything.', live: [], show: ['c'] },
    { t: 'Power restored', d: 'After a blackout, check that the VDR has come back to normal recording and has no power alarm. Check the reserve battery replacement date at rounds and at the annual test.', live: ['sup', 'mu', 'aud', 'dat'], show: ['d'] }],
  keys: {
    sup: ['Ship supply', 'Main VDR supply – may itself come from a UPS or emergency board (installation design). See the MSB & ESB and Battery & UPS guides.'],
    res: ['Reserve power source', 'Dedicated battery: 2 hours of bridge audio after loss of ship’s power, then recording stops.'],
    mu: ['VDR main unit', 'Records in a rolling loop.'],
    aud: ['Bridge audio', 'The one thing recorded on the reserve source.'],
    dat: ['Sensor data', 'Recorded while ship’s power is available.'],
    img: ['Radar / ECDIS images', 'Recorded while ship’s power is available.'] } }); };
  const NF3 = () => { const D = ETO.D; const cx = 170, cy = 160, R = 100, seg = (a1, a2, st) => { const p = a => [(cx + R * Math.sin(a * Math.PI / 180)).toFixed(1), (cy - R * Math.cos(a * Math.PI / 180)).toFixed(1)]; const s = p(a1), e = p(a2); return `<path d="M${s[0]} ${s[1]}A${R} ${R} 0 0 1 ${e[0]} ${e[1]}" fill="none" ${st}/>`; };
const ap = (pts, p) => `<polyline class="ar" data-p="${p}" points="${pts}" marker-end="url(#ah)"/>`;
return ETO.fig({ id: 'vds', title: 'Saving VDR data after an incident', w: 860, h: 330, minw: 680,
  svg: D.hs('ring', [...Array(24)].map((_, i) => seg(i * 15 + 1, i * 15 + 14, 'stroke="var(--line-2)" stroke-width="18"')).join('')) +
    D.t(cx, cy - 6, 'rolling loop', 'lb') + D.t(cx, cy + 12, 'oldest data overwritten', 'bs') +
    `<g data-v="a" class="spin s" style="transform-origin:${cx}px ${cy}px"><line class="ptr" x1="${cx}" y1="${cy - 70}" x2="${cx}" y2="${cy - 116}"/></g><g data-v="a">` + D.t(cx, 300, 'write head moves round', 'bs') + `</g>` +
    `<g data-v="b c d e">` + D.hs('sv', seg(-90, 0, 'stroke="#16a34a" stroke-width="18"')) + D.t(cx - 92, cy - 96, 'saved', 'lb', 'end') + `</g>` +
    ''+
    D.box(360, 20, 220, 50, 'Incident', 'collision · grounding · fire …', 'inc', 'a', 'red') +
    ap('470,70 470,100', 'b') + D.box(360, 100, 220, 50, 'SAVE / data-protect', 'bridge panel · master decides', 'sv2', 'b', 'grn') +
    ap('470,150 470,180', 'c') + D.box(360, 180, 220, 50, 'Keep powered & recording', 'no switch-off · reset · reboot', 'kp', 'c', 'alt') +
    ap('470,230 470,260', 'd') + D.box(360, 260, 220, 50, 'Backup copy', 'maker software · log who / when', 'bk', 'd') +
    ap('580,285 630,285', 'e') + D.box(630, 260, 210, 50, 'Authority / company', 'per flag & investigation rules', 'au', 'e') +
    D.box(630, 100, 210, 50, 'VDR clock', 'check against GNSS time', 'clk', 'd', 'alt') + `<polyline class="ar dash" data-p="d" points="735,150 735,240 580,276" marker-end="url(#ah)"/>`,
  steps: [
    { t: 'Incident', d: 'The VDR records in a rolling loop – older data is overwritten. After an incident (or a near miss if company procedure requires) the data must be saved promptly.', live: ['a'], show: ['a'] },
    { t: 'Save', d: 'Use the VDR’s save / data-protect function (often a key-switch or button on the bridge panel) as the master’s / company emergency procedure says. The master decides; the ETO assists.', live: ['b'], show: ['b'] },
    { t: 'Do not switch off', d: 'Do not switch off, reset, reboot or remove storage after an incident unless instructed – it may destroy evidence. Keep the VDR powered and recording; the original unit or capsule may be required.', live: ['c'], show: ['c'] },
    { t: 'Backup copy', d: 'If the procedure requires, copy to an external medium with the maker’s software and record date, time and who did it. Note the incident time against VDR time – check the VDR clock against GNSS time.', live: ['d'], show: ['d'] },
    { t: 'Hand over only with authority', d: 'Ownership and access are governed by flag State / investigation rules and company policy – do not give data to third parties without authority.', live: ['e'], show: ['e'] }],
  keys: {
    ring: ['Rolling loop', 'Recording space is reused: the oldest data is overwritten by new data.'],
    sv: ['Saved period', 'Protected from being overwritten.'],
    inc: ['Incident', 'Collision, grounding, fire, serious machinery failure, near miss as company procedure requires.'],
    sv2: ['Save / data-protect', 'Know where it is before you need it.'],
    kp: ['Keep it running', 'Switching off or resetting may destroy evidence.'],
    bk: ['Backup copy', 'Know where the download software and a suitable external medium are kept.'],
    clk: ['VDR clock', 'Should be synchronised to GNSS time.'],
    au: ['Authority / company', 'Investigating authority or company may require the original unit or capsule.'] } }); };
  const S = [
    ['overview', '📼', 'Overview', () =>
      `<p>The <b>voyage data recorder (VDR)</b> keeps a secure, retrievable record of the position, movement, physical status, command and control of the ship over the period leading up to and following an incident. Investigators use it to reconstruct what happened on the bridge. The <b>simplified VDR (S-VDR)</b> records a reduced data set and was allowed for certain existing cargo ships.</p>` +
      H('Where the VDR sits in the rules') + TB(['Item', 'Source'], [
        ['Carriage of VDR / S-VDR', 'SOLAS V/20 – passenger ships, and ships other than passenger ships of 3,000 GT and upwards, with construction-date conditions in the regulation'],
        ['Annual performance test including all sensors', 'SOLAS V/18 – by an approved testing or servicing facility'],
        ['Functional requirements (data items, capsules, reserve power, recording periods)', 'IMO performance standards for VDRs / S-VDRs (the version the unit was approved to)'],
        ['Type-approval testing', 'IEC 61996-1 – Shipborne voyage data recorder (VDR) – performance requirements, methods of testing and required test results']]) +
      H('What the ETO is expected to do') + L([
        'Keep the VDR free of standing alarms: every sensor input, microphone and the VHF audio channel working.',
        'Know where the main unit, the capsules, the microphones and the reserve battery are, and how to read the status / alarm log.',
        'Prepare for and assist the <b>annual performance test</b>; keep the certificate of compliance on board.',
        'Know how to <b>save the data after an incident</b> on the master’s instruction – see the data preservation tab.']) +
      H('Related guides') + L([
        'Sensors feeding the VDR: ' + A('gyro.html', 'Gyrocompass &amp; Heading Systems') + ', ' + A('gnss.html', 'GNSS Receivers') + ', ' + A('speedlog.html', 'Speed Log') + ', ' + A('echosounder.html', 'Echo Sounder') + ', ' + A('anemometer.html', 'Anemometer &amp; Wind Sensors') + '.',
        'Displays and systems recorded: ' + A('radar.html', 'Radar &amp; ARPA') + ', ' + A('ecdis.html', 'ECDIS') + ', ' + A('ais.html', 'AIS') + ', ' + A('autopilot.html', 'Autopilot – Heading &amp; Track Control') + ', ' + A('bam.html', 'Bridge Alert Management') + '.',
        'Bridge power and batteries: ' + A('upsguide.html', 'Battery &amp; UPS guide') + '.']) + NOTE
    ],
    ['components', '🧱', 'Components & capsules', () =>
      H('Main components') + TB(['Component', 'Function'], [
        ['Main / concentrator unit', 'Collects sensor data, audio and radar / ECDIS images; time-stamps and writes to the storage media'],
        ['Fixed protective capsule', 'Hardened capsule on deck built to survive fire, impact, penetration and deep-water pressure; carries an underwater locating device'],
        ['Float-free capsule', 'Released and floats free if the ship sinks; fitted with means of indicating its location (required on VDRs to the current IMO performance standard)'],
        ['Long-term recording medium', 'Internal storage giving a longer recording period, accessible from inside the ship (current performance standard)'],
        ['Bridge microphones', 'Placed so that conversation at the workstations is recorded – see the data tab'],
        ['Dedicated reserve power source', 'Battery that keeps the VDR recording bridge audio for 2 hours after loss of ship’s power – see the power tab'],
        ['Bridge alarm / control panel', 'Shows VDR status and alarms; often carries the save / data-protect function'],
        ['Playback / download interface', 'Network or USB port and software for saving and replaying data']]) +
      NF1() + H('Fixed vs float-free capsule') + TB(['Item', 'Fixed capsule', 'Float-free capsule'], [
        ['Purpose', 'Survives with the wreck so the data can be recovered from the seabed', 'Floats to the surface if the ship sinks so it can be found and recovered'],
        ['Locating aid', 'Underwater locating device (acoustic beacon)', 'Means of indicating its location on the surface'],
        ['Release', 'Stays fixed to the ship', 'Released automatically when the ship sinks (release mechanism per maker)'],
        ['Items with expiry dates', 'Locator beacon battery (per maker)', 'Release unit and locating-device battery (per maker)']]) +
      H('Recording periods and survival figures') + `<p>Minimum recording durations, capsule survival tests and locator-beacon details depend on the performance standard the unit was approved to (older and newer VDRs differ). Take them from the type-approval certificate and maker’s manual rather than from memory.</p>` +
      H('Handling rules') + L([
        'Do <b>not</b> open a protective capsule – capsule work is for the approved service facility.',
        'Check the dates marked on capsule batteries and the float-free release unit during rounds.',
        'Keep the float-free capsule free of paint, lashings and obstructions so it can actually float free.']) + NOTE
    ],
    ['data', '🎙️', 'Data recorded & microphones', () =>
      H('Data items recorded (generic)') + L([
        'Date and time, ship’s position, speed and heading (from GNSS, log and gyro).',
        'Bridge audio from the microphones and VHF communications.',
        'Radar picture and ECDIS display (as fitted), AIS data.',
        'Echo sounder depth, main alarms on the bridge, rudder order and response, engine / propeller orders and response.',
        'Status of hull openings and watertight and fire doors, wind speed and direction, and other items where the sensors are fitted – the exact list depends on the performance standard the VDR was approved to.']) +
      `<p>The S-VDR records a reduced set of these items; check the type-approval documents for what your unit must record.</p>` +
      H('Bridge microphones') + L([
        'Placed so that conversation at the workstations – <b>conning position, radar, chart table, radio and bridge wings</b> – is recorded.',
        'Bridge-wing microphones are exposed to weather; check housings and cable glands.',
        'A dead or noisy microphone is a VDR defect, not a nuisance: it means missing evidence when it is needed.',
        'Common practice – confirm with maker / company procedure: use the VDR’s microphone self-test / playback function to confirm each channel after any work on the bridge.']) +
      H('Keep the record usable') + L([
        'The VDR clock should be synchronised to GNSS time so recorded events line up with other records.',
        'A sensor that has stopped sending data shows as a VDR channel alarm – fix the sensor, not only the VDR.']) + NOTE
    ],
    ['power', '🔋', 'Power & reserve source', () =>
      `<p>The VDR runs from the ship’s supply and has a <b>dedicated reserve power source</b>.</p>` +
      L([
        'On loss of ship’s power the reserve source keeps the VDR recording <b>bridge audio for 2 hours</b>, after which recording stops automatically (IMO VDR performance standard).',
        'The reserve source is dedicated to the VDR – it is separate from the bridge UPS, although the main VDR supply may itself come from a UPS or emergency board (installation design).',
        'The reserve battery has a replacement date marked by the maker – check it during rounds and at the annual test.',
        'After a blackout, check the VDR has come back to normal recording and has no power alarm.']) +
      NF2() + H('Interfaces with other power systems') + L([
        'Main and emergency supplies on board: ' + A('switchboards.html', 'Main &amp; Emergency Switchboards guide') + '.',
        'Batteries and UPS on the bridge: ' + A('upsguide.html', 'Battery &amp; UPS guide') + '.']) + NOTE
    ],
    ['test', '📝', 'Annual test & carriage', () =>
      H('Annual performance test (SOLAS V/18)') + L([
        'The VDR system, <b>including all sensors</b>, shall be subjected to an <b>annual performance test</b> conducted by an <b>approved testing or servicing facility</b> to verify the accuracy, duration and recoverability of the recorded data. The same applies to the S-VDR.',
        'The test also checks the protective enclosures and the devices fitted to aid location.',
        'A <b>certificate of compliance</b> is issued and kept on board for the surveyor.',
        'The ETO prepares and assists – clears known alarms, makes sensors and the bridge available, shows the status log – but does not issue the certificate.']) +
      H('Carriage (SOLAS V/20)') + L([
        'Passenger ships, and ships other than passenger ships of <b>3,000 GT and upwards</b>, must carry a VDR, with construction-date conditions set out in the regulation.',
        'The S-VDR was permitted for certain existing cargo ships, as set out in SOLAS V/20.',
        'Which performance standard applies depends on the installation date – check the type-approval certificate.']) +
      H('Preparing for the test (common practice – confirm with maker / company procedure)') + L([
        'Review the VDR alarm / status log and clear outstanding faults beforehand.',
        'Check that all sensors listed for the installation are delivering data.',
        'Check marked dates on reserve battery, beacon batteries and float-free release unit; order spares in time.',
        'Have the previous certificate and service report available.']) + NOTE
    ],
    ['preserve', '💾', 'Saving data after an incident', () =>
      NF3() + L([
        'The VDR records in a <b>rolling loop</b>: older data is overwritten. After an incident (collision, grounding, fire, serious machinery failure, near miss as company procedure requires) the data must be <b>saved promptly</b> before it is overwritten.',
        'Use the VDR’s <b>save / data-protect</b> function (often a key-switch or button on the bridge panel) as instructed in the master’s / company emergency procedure – the master decides; the ETO assists.',
        'Do <b>not</b> switch off, reset, reboot or remove storage from the VDR after an incident unless instructed – it may destroy evidence.',
        'Make a backup copy to an external medium if the procedure requires, using the maker’s software; record date, time and who did it.',
        'Keep the VDR powered and recording; the investigating authority or company may require the original unit or capsule.',
        'Note the time of the incident relative to VDR time – check the VDR clock is synchronised to GNSS time.',
        'Ownership and access to the data are governed by flag State / investigation rules and company policy – do not hand data to third parties without authority.']) +
      H('Be ready before it happens') + L([
        'Know where the save function is and how the company procedure describes its use.',
        'Know where the maker’s download software and a suitable external medium are kept.',
        'Data exchanged over the bridge network is also a cyber-security topic – see ' + A('cyber.html', 'Cyber Security') + '.']) + NOTE
    ],
    ['interfaces', '🔌', 'Interfaces & dependencies', () =>
      TB(['Interface', 'Direction', 'Typical connection'], [
        ['Gyro / THD heading', 'In', 'Serial data per IEC 61162 (NMEA) or bridge network'],
        ['GNSS position, time, speed', 'In', 'Serial data per IEC 61162 (NMEA) or bridge network; also used for VDR time'],
        ['Speed log, echo sounder, anemometer', 'In', 'Serial data per IEC 61162 (NMEA) or bridge network'],
        ['AIS', 'In', 'Serial data per IEC 61162 or bridge network'],
        ['Radar and ECDIS display images', 'In', 'Video or network per maker'],
        ['Autopilot, rudder and engine orders / responses', 'In', 'Serial data, analogue or digital signals via interface units per installation'],
        ['Bridge alarms, doors and hull openings', 'In', 'Digital inputs or data from the alarm systems per installation'],
        ['Bridge microphones and VHF audio', 'In', 'Analogue audio channels to the main unit'],
        ['VDR status and alarms', 'Out', 'To the VDR bridge panel and the bridge alarm / alert system'],
        ['Main power', 'In', 'Ship’s supply per installation design'],
        ['Dedicated reserve power source', 'Internal', 'Keeps bridge audio recording for 2 hours after loss of ship’s power']]) +
      `<p>Protocol details, sentence structure and serial / network troubleshooting are in ${A('indcomms.html', 'Industrial Communications')} and ${A('network.html', 'Network &amp; Serial Calculators')}. Which sentences and signals your VDR actually takes is in the installation interface list from the maker.</p>` +
      H('Dependencies to remember') + L([
        'The VDR can only record what the sensors send: a sensor fault becomes a VDR channel alarm.',
        'Replacing or re-configuring any bridge sensor or display can break the VDR input – check the VDR status after the work.',
        'Bridge alerts from the VDR reach the OOW via the alarm panel or BAM – see ' + A('bam.html', 'Bridge Alert Management') + '.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'Where the main unit, both capsules, the microphones, the VDR panel and the reserve battery are.',
        'How to read the VDR alarm / self-test log and which sensor each channel comes from.',
        'That the reserve power source keeps <b>bridge audio recording for 2 hours</b> after loss of ship’s power, then recording stops.',
        'That the <b>annual performance test, including all sensors</b>, is done by an <b>approved</b> testing or servicing facility (SOLAS V/18) – the ETO prepares and assists.',
        'How to <b>save data after an incident</b> on the master’s instruction, and that switching off, resetting or rebooting the VDR may destroy evidence.',
        'The marked replacement dates of the reserve battery, locator beacon batteries and the float-free release unit.',
        'That work on any bridge sensor can affect the VDR – check VDR status afterwards.',
        'Never leave a VDR alarm standing without logging it, informing the master and raising a defect report.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance & testing', () =>
      TB(['Interval', 'Task'], [
        ['Annually', 'VDR / S-VDR performance test, including all sensors, by an approved testing or servicing facility (SOLAS V/18); certificate of compliance kept on board'],
        ['Daily / each watch (common practice – confirm with maker / company procedure)', 'Check the VDR status / alarm display on the bridge; no standing alarms'],
        ['Periodically (common practice – confirm with maker / company procedure)', 'Microphone self-test or playback check of each audio channel; check bridge-wing microphone housings'],
        ['Per maker (common practice – confirm with maker / company procedure)', 'Replace reserve battery, locator beacon battery and float-free capsule hydrostatic release per the dates marked on them'],
        ['During rounds (common practice – confirm with maker / company procedure)', 'Inspect capsules, mountings and cables; float-free capsule unobstructed and not painted over'],
        ['After any bridge sensor or network work', 'Confirm the VDR receives data from the affected sensor and shows no channel alarm'],
        ['After a blackout', 'Confirm the VDR is back to normal recording with no power alarm']]) +
      H('Good practice') + L([
        'Record results in the PMS; keep the VDR certificate of compliance and the latest service report on board.',
        'Check expiry dates on the VDR capsule items when doing rounds – they are easy to miss until the survey.']) + NOTE
    ],
    ['trouble', '🧰', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely causes', 'Checks / actions'], [
        ['VDR alarm: sensor channel failure', 'Sensor not sending data, interface or network fault, sensor replaced or re-configured', 'Read the VDR status log; check the sensor’s own output and wiring; see the guide for that sensor'],
        ['VDR alarm: audio channel failure', 'Microphone faulty, cable or gland damage (bridge wings), audio interface fault', 'Run the microphone test; check cable and housing; replace microphone per maker'],
        ['VHF audio not recorded', 'Audio connection from the VHF to the VDR lost or wrong level', 'Check the VHF audio connection and VDR channel per installation drawing'],
        ['Radar / ECDIS image channel alarm', 'Video or network link fault, display changed or software updated', 'Check the link and maker settings; call service if the image interface needs re-configuring'],
        ['VDR alarm: storage / capsule fault', 'Capsule connection or medium fault, power fault, expired items', 'Check connections and status log; call the approved service – do not open the capsule'],
        ['Reserve power / battery alarm', 'Reserve battery at end of life or past its marked date, charger fault', 'Check the marked date and status; replace per maker'],
        ['VDR not recording after blackout', 'Main supply not restored, breaker tripped, unit did not restart', 'Check the supply and VDR status; restart per maker only if no incident data needs protecting'],
        ['VDR time differs from ship’s time', 'Lost GNSS time input', 'Check the GNSS input to the VDR; recorded events must line up with other records'],
        ['Capsule item past its marked date', 'Battery or release unit not replaced in time', 'Order and fit per maker; record; inform master if it affects the certificate'],
        ['Data cannot be downloaded after save', 'Wrong software version, network / USB port fault', 'Use the maker’s software and procedure; do not power-cycle the unit; contact the maker or approved service']]) + NOTE
    ],
    ['survey', '📋', 'Survey & audit points', () =>
      L([
        '<b>VDR certificate of compliance</b> from the annual performance test by an approved facility (SOLAS V/18) is on board and in date.',
        'VDR has no standing alarms; all sensor inputs present; microphones and VHF audio work.',
        'Capsule items (batteries, release unit) are within their marked dates; float-free capsule unobstructed.',
        'Crew know how to save the data after an incident; the procedure is in the SMS.',
        'VDR fitted where required by SOLAS V/20 and of the type the certificate states.',
        'Defects that cannot be fixed are recorded, reported to the company and, where required, to flag / class – PSC may detain for inoperative required navigation equipment.']) + NOTE
    ],
    ['refs', '📚', 'References', () =>
      TB(['Document', 'What this guide uses it for'], [
        ['SOLAS Chapter V – Safety of Navigation (Regs. 18 and 20)', 'Annual VDR / S-VDR performance test including all sensors by an approved facility (V/18), VDR carriage (V/20)'],
        ['IEC 61996-1 – Shipborne voyage data recorder (VDR) – Performance requirements, methods of testing and required test results', 'VDR type-approval test standard'],
        ['IEC 61162 series – Maritime navigation and radiocommunication equipment and systems – Digital interfaces', 'Sensor data interfaces to the VDR (NMEA)']]) +
      `<p>Also referred to in the text: the IMO performance standards for VDRs and S-VDRs (cited by title) for data items, capsules, the 2-hour reserve power for bridge audio and recording periods. The type-approval certificate and the maker’s manual give the actual values for each unit.</p>` + NOTE
    ]
  ];
  ETO.page({
    title: 'VDR / S-VDR (Guide)', icon: '📼', accent: '#7c3aed',
    subtitle: 'The ETO’s view of the voyage data recorder – components, fixed and float-free capsules, data recorded and microphones, reserve power, annual performance test and carriage, saving data after an incident, interfaces, maintenance, troubleshooting and survey points.',
    refs: ['SOLAS V/18', 'SOLAS V/20', 'IEC 61996-1', 'IEC 61162'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
