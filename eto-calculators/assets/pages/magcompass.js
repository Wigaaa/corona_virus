(function () {
  const { heading: H, stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const NOTE = '<p>Summary for orientation only. SOLAS Chapter V as amended, the IMO performance standards, the flag Administration’s requirements, the compass adjuster and the maker’s manual always govern. Values labelled “common practice” must be confirmed with the maker or company procedure.</p>';
  const SG = (pts, p) => `<polyline class="ar dash" data-p="${p}" points="${pts}" marker-end="url(#ah)"/>`;
  const DL = pts => `<polyline class="ar dash" points="${pts}"/>`;
  const SRC = [
    ['IMO – Resolution A.382(X), magnetic compasses: carriage and performance standards (1977)', 'https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/AssemblyDocuments/A.382(10).pdf'],
    ['IMO – Resolution MSC.116(73), performance standards for marine transmitting heading devices (THDs), installed on or after 1 July 2002', 'https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/MSCResolutions/MSC.116(73).pdf'],
    ['IMO – Resolution A.694(17), general requirements for shipborne radio equipment and electronic navigational aids (compass safe distance marking, 6.3)', 'https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/AssemblyDocuments/A.694(17).pdf']];

  const FIG1 = () => { const D = ETO.D; const cx = 190, cy = 200, P = (r, a) => [(cx + r * Math.sin(a * Math.PI / 180)).toFixed(1), (cy - r * Math.cos(a * Math.PI / 180)).toFixed(1)];
const arc = (r, a1, a2) => { const p = P(r, a1), q = P(r, a2); return `M${p[0]} ${p[1]}A${r} ${r} 0 0 1 ${q[0]} ${q[1]}`; };
const ln = (a, r) => { const q = P(r, a); return `M${cx} ${cy}L${q[0]} ${q[1]}`; };
const tk = [...Array(12)].map((_, i) => { const p = P(150, i * 30), q = P(142, i * 30); return `M${p[0]} ${p[1]}L${q[0]} ${q[1]}`; }).join('');
return ETO.fig({ id: 'cmp', title: 'Compass, magnetic and true heading', w: 800, h: 380, minw: 620,
  svg: `<circle cx="${cx}" cy="${cy}" r="150" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="${tk}" stroke="currentColor" stroke-width="1.6"/>` +
    D.t(352, 205, 'E', 'zn') + D.t(cx, 368, 'S', 'zn') + D.t(28, 205, 'W', 'zn') +
    D.hs('tn', `<path class="crv c1" style="stroke-width:2.6" d="${ln(0, 150)}"/><path class="hitp" d="${ln(0, 150)}"/>`) + D.t(cx, 40, 'TN', 'lb') +
    D.hs('mn', `<path class="crv c2" style="stroke-width:2.6" d="${ln(-12, 150)}"/><path class="hitp" d="${ln(-12, 150)}"/>`) + D.t(P(162, -12)[0], P(162, -12)[1], 'MN', 'lb') +
    D.hs('cn', `<path class="crv c3" style="stroke-width:2.6" d="${ln(-24, 150)}"/><path class="hitp" d="${ln(-24, 150)}"/>`) + D.t(P(164, -25)[0], P(164, -25)[1], 'CN', 'lb') +
    D.hs('var', `<path class="crv c2" style="stroke-width:5" d="${arc(118, -12, 0)}"/><path class="hitp" d="${arc(118, -12, 0)}"/>`) +
    D.hs('dev', `<path class="crv c3" style="stroke-width:5" d="${arc(118, -24, -12)}"/><path class="hitp" d="${arc(118, -24, -12)}"/>`) +
    D.t(16, 24, 'angles exaggerated', 'bs', 'start') + D.t(16, 40, '– not to scale', 'bs', 'start') + D.t(212, 72, 'variation', 'bs', 'start') + D.t(112, 96, 'deviation', 'bs', 'end') +
    D.hs('sh', `<path class="crv" style="stroke:var(--ink);stroke-width:3.4" d="${ln(60, 140)}" marker-end="url(#ah)"/><path class="hitp" d="${ln(60, 140)}"/>`) + D.t(P(150, 60)[0], +P(150, 60)[1] - 8, 'ship’s head', 'lb', 'start') +
    D.hs('th', `<path class="crv c1" style="stroke-width:2" d="${arc(62, 0, 60)}"/><path class="hitp" d="${arc(62, 0, 60)}"/>`) + D.t(198, 128, 'true heading', 'bs', 'start') +
    `<circle cx="${cx}" cy="${cy}" r="4" fill="currentColor"/>` +
    D.box(440, 30, 230, 48, 'Compass heading', 'read on the compass / THD', 'ch', '', 'alt') +
    D.pa('555,78 555,136') + D.t(567, 104, 'deviation (E +, W −)', 'lb', 'start') + D.t(567, 120, 'from the deviation card', 'bs', 'start') +
    D.box(440, 138, 230, 48, 'Magnetic heading', '', 'mh', '', 'alt') +
    D.pa('555,186 555,244') + D.t(567, 212, 'variation (E +, W −)', 'lb', 'start') + D.t(567, 228, 'from the chart / GNSS model', 'bs', 'start') +
    D.box(440, 246, 230, 48, 'True heading', '', 'thb', '', 'grn') +
    D.t(440, 326, 'THD sentence HDG: heading + deviation + variation fields', 'bs', 'start') + D.t(440, 346, 'HDT / THS: true heading', 'bs', 'start'),
  keys: {
    tn: ['True north (TN)', 'The geographic meridian – what a settled gyrocompass points to.'],
    mn: ['Magnetic north (MN)', 'Direction of the earth’s magnetic field at the ship’s position.'],
    cn: ['Compass north (CN)', 'Where the compass card actually points: magnetic north disturbed by the ship’s own magnetism.'],
    var: ['Variation', 'Angle between true and magnetic north – depends on position; taken from the chart or the GNSS receiver’s model. A wrong variation shifts the “true” heading by the same amount.'],
    dev: ['Deviation', 'Angle between magnetic and compass north – caused by the ship’s own magnetism and changes with heading. Reduced by the compass adjuster; the residual is on the deviation card. Respect every equipment’s compass safe distance (IEC 60945).'],
    sh: ['Ship’s head', 'The direction the ship is heading.'],
    th: ['True heading', 'Angle from true north to the ship’s head.'],
    ch: ['Compass heading', 'What the standard magnetic compass (or a THD on it) indicates.'],
    mh: ['Magnetic heading', 'Compass heading corrected for deviation.'],
    thb: ['True heading', 'Magnetic heading corrected for variation. Only this may be fed to equipment that expects true heading (HDT / THS).'] } }); };
  // ---------- Figure 2 (new): transmitting magnetic compass to its users ----------
  const FIG2 = () => { const D = ETO.D;
    const users = [['Radar / plotting aid', 'heading for stabilisation', 'rad'], ['AIS', 'heading in own report', 'ais'], ['ECDIS', 'heading line', 'ecd'], ['Autopilot', 'heading source', 'ap'], ['Bridge alert management', 'THD failure alarm', 'bam']];
    let s =
      D.box(20, 30, 160, 50, 'Compass lighting', 'primary + emergency', 'lgt') + D.w('100,80 100,128') +
      D.box(20, 130, 160, 56, 'Standard compass', 'in its binnacle', 'comp') +
      SG('100,186 100,228', 'h') +
      D.box(20, 230, 160, 50, 'Heading sensor', 'on the compass', 'sen') +
      D.box(240, 110, 160, 50, 'Variation', 'manual or GNSS', 'var') + SG('320,160 320,213', 'h') +
      SG('180,255 238,255', 'h') +
      D.box(240, 215, 160, 80, 'THD electronics', 'outputs true heading', 'thd') +
      DL('400,255 450,255') + DL('450,65 450,345') + D.dot(450, 255) +
      D.t(456, 30, 'IEC 61162 output', 'bs', 'start');
    users.forEach(([t, sub, k], i) => { const y = 40 + i * 70; s += D.dot(450, y + 25) + SG(`450,${y + 25} 498,${y + 25}`, 'h') + D.box(500, y, 230, 50, t, sub, k); });
    return ETO.fig({ id: 'thd', title: 'Transmitting magnetic compass – from compass card to the users (simplified, tap a part)', w: 760, h: 380, minw: 620, svg: s,
      keys: {
        lgt: ['Compass lighting', 'Primary and emergency illumination so the card can be read at all times, with dimming (A.382(X) 7.1). Apart from the lighting, no electrical supply is needed to use the compass (7.2).'],
        comp: ['Standard compass', 'Magnetic compass for navigation in a binnacle with the correcting devices and an azimuth reading device (A.382(X) 1.2). Works without power.'],
        sen: ['Heading sensor', 'Picks up the compass heading, e.g. a fluxgate or optical pick-up. A magnetic sensing part must meet A.382(X) and is tested separately (MSC.116(73) footnote).'],
        var: ['Variation', 'Needed to turn magnetic heading into true heading. Entered by hand or taken from GNSS. Manually set correction values must be shown and protected against inadvertent change (MSC.116(73) 4.1.3, 4.2.2).'],
        thd: ['THD electronics', 'Receives the heading and makes the output signal. All outputs indicate true heading (MSC.116(73) 4.2.1). Alarm on malfunction or power failure (section 6).'],
        rad: ['Radar / plotting aid', 'Uses heading for the heading line and true-motion / target stabilisation. A THD is the SOLAS V/19 heading source for radar on ships of 300 GT and upwards without a gyro.'],
        ais: ['AIS', 'Sends the heading in the own-ship report – see the AIS guide.'],
        ecd: ['ECDIS', 'Heading line and vector on the chart.'],
        ap: ['Autopilot', 'Common practice: may use the THD as a back-up heading source. Check the autopilot type approval and set-up.'],
        bam: ['Bridge alert management', 'THD malfunction or power failure alarm (MSC.116(73) 6), handled per the bridge alert management set-up.'] } });
  };

  const S = [
    ['overview', '🧲', 'Overview & SOLAS carriage', () =>
      '<p>The <b>magnetic compass</b> is the one heading reference that works with no electrical power. A <b>transmitting heading device (THD)</b> sends its heading – corrected to true – to radar, AIS and ECDIS, and on smaller ships it is the main electronic heading source. On larger ships it is the usual back-up to the gyro.</p>' +
      TB(['Applies to (SOLAS V/19)', 'Equipment'], [
        ['All ships irrespective of size', 'Properly adjusted standard magnetic compass (or other means independent of any power supply), with the reading displayed at the main steering position; a pelorus or compass bearing device; means of correcting heading and bearings to true at all times'],
        ['150 GT and upwards and passenger ships', 'Spare magnetic compass interchangeable with the standard compass (or other means)'],
        ['300 GT and upwards and passenger ships', 'Properly adjusted THD (or other means) to transmit heading to the radar, plotting aid and AIS'],
        ['500 GT and upwards', 'Gyrocompass – see the gyro guide']]) +
      L([
        'Gyrocompass, heading distribution, repeaters and rate of turn: ' + A('gyro.html', 'Gyrocompass &amp; Heading Systems') + '.',
        'GNSS (satellite) compasses: ' + A('gnss.html', 'GNSS Receivers') + '.',
        'Heading users: ' + A('radar.html', 'Radar &amp; ARPA') + ', ' + A('ais.html', 'AIS') + ', ' + A('ecdis.html', 'ECDIS') + ', ' + A('autopilot.html', 'Autopilot – Heading &amp; Track Control') + '.']) + NOTE
    ],
    ['compass', '🧭', 'Standard, steering & spare compass', () =>
      H('Definitions (A.382(X))') + L([
        '<b>Standard compass</b>: used for navigation, mounted in a binnacle with the correcting devices and an azimuth reading device for taking bearings.',
        '<b>Steering compass</b>: used for steering, in a binnacle with correcting devices. A transmitted image of the standard compass can count as the steering compass if at least 15° each side of the lubber mark is clearly readable at the main steering position, by day and by artificial light.',
        '<b>Spare compass</b>: interchangeable with the standard compass (SOLAS V/19, 150 GT and upwards and passenger ships). Keep it stowed and protected.']) +
      H('Performance (A.382(X) annex II)') + L([
        'Card graduated in 360 single degrees, numbered every 10°. Directional error of the card no more than <b>0.5°</b> on any heading.',
        'Steering compass card readable at <b>1.4 m</b> by day and by artificial light (a magnifier is allowed).',
        'Standard compass in gimbals so the verge ring stays horizontal with the binnacle tilted up to <b>40°</b>.',
        'Installed on the ship’s centre line where practicable; the lubber mark shows the heading within <b>±0.5°</b>. The standard compass needs as clear a view as possible for bearings.',
        'Binnacle correcting devices for the ship’s permanent magnetism, heeling error, and induced horizontal and vertical magnetism.']) +
      H('Power and lighting') + L([
        'No electrical power is needed to use the compass, except for the lighting.',
        'Primary <b>and</b> emergency illumination, with dimming, so the card can be read at all times.',
        'If an electrical repeat of the standard compass is used as the steering compass, its transmitting system needs both primary and emergency supplies (A.382(X) 7.3).',
        'Common practice: compass lighting failures are a frequent defect and PSC finding – include both lamps in routine checks.']) + NOTE
    ],
    ['deviation', '📐', 'Deviation, variation & the deviation card', () =>
      FIG1() +
      L([
        '<b>Variation</b>: angle between true and magnetic north at the ship’s position, from the chart or a GNSS model.',
        '<b>Deviation</b>: angle between magnetic north and where the compass actually points, caused by the ship’s own magnetism. It changes with heading.',
        'True heading = compass heading ± deviation ± variation (east positive, west negative).',
        'Each magnetic compass must be properly compensated, and its table or curve of <b>residual deviations</b> kept on board near the compass at all times (A.382(X) annex I 3).',
        'Adjustment is done by a compass adjuster using the binnacle correctors. When it is done is set by flag and company requirements.',
        'Deviation can change after structural work, magnetic cargo, or new electrical equipment and cables near the compass – see the next section.']) + NOTE
    ],
    ['safedist', '📏', 'Compass safe distance', () =>
      L([
        'Every unit normally installed near a standard or steering compass must be marked with the <b>minimum safe distance</b> at which it may be mounted from those compasses (A.694(17) 6.3; tested to IEC 60945).',
        'The distance from the magnetic compass to electrical or magnetic equipment must be at least that equipment’s safe distance, to the satisfaction of the Administration (A.382(X) 8.4).',
        'Compasses are installed as far as possible from magnetic material. A.382(X) gives a diagram of minimum desirable distances from the standard compass, depending on ship length and type of steel part.',
        'For a steering compass these distances may be cut to 65 % of the standard compass values, but never below 1 m.',
        'Before fitting anything on the bridge front, wheelhouse top or monkey island – speakers, displays, radios, motors, lighting – check its marked safe distance against the compass position.',
        'Common practice: keep go and return conductors of DC circuits near the compass together, so their magnetic fields cancel. After any installation near the compass, compare compass error before and after and report changes for adjustment.']) + NOTE
    ],
    ['thd', '📡', 'Transmitting heading device (THD)', () =>
      FIG2() +
      H('What MSC.116(73) requires (THDs installed on or after 1 July 2002)') + L([
        'A THD is an electronic device that provides the ship’s <b>true heading</b>. It has a sensing part (for example on the magnetic compass) and a transmitting part.',
        'All displays except the sensor, and <b>all heading outputs, indicate true heading</b>. So deviation and variation are applied inside the THD.',
        'Manually set correction values must be shown and protected against inadvertent change.',
        'Operates at least from 70° S to 70° N, unless the sensing-part standard says otherwise.',
        'At least one output to the marine interface standard (IEC 61162).',
        'An <b>alarm</b> for THD malfunction or power supply failure.']) +
      H('Accuracy at the output') + TB(['Error', 'Limit'], [
        ['Transmission and resolution', 'less than ±0.2°'],
        ['Static', 'less than ±1.0°'],
        ['Dynamic (roll, pitch, vibration)', 'amplitude less than ±1.5°; period not shorter than 30 s if the amplitude exceeds ±0.5°'],
        ['Follow-up, turning up to 10°/s', 'less than ±0.5°'],
        ['Follow-up, 10°/s to 20°/s', 'less than ±1.5°']]) +
      H('Set-up points') + L([
        'Check which sentence each user expects. HDT / THS carry true heading. HDG carries heading with deviation and variation fields.',
        'A wrong or missing variation shifts the “true” heading by the same amount on every user.',
        'Record the deviation and variation settings, and re-check them after any THD replacement or software update.']) + NOTE
    ],
    ['maint', '🛠️', 'Maintenance', () =>
      TB(['Interval', 'Task', 'Basis'], [
        ['Each watch / daily', 'Compass error found and recorded by the navigating officers; ETO follows up any trend', 'Seamanship practice; company procedure'],
        ['Daily', 'Compare THD heading with the gyro and the compass; check for THD alarms', 'Common practice – confirm with company procedure'],
        ['Periodically', 'Primary and emergency compass lighting and dimming; binnacle and bowl condition (no bubble, clear liquid); sensor connections', 'Common practice; A.382(X) 7.1'],
        ['After any change near the compass', 'Check deviation after structural or electrical changes', 'A.382(X) 8.4; common practice'],
        ['Per flag / company', 'Compass adjustment and a new deviation table by a compass adjuster', 'Flag / company requirements'],
        ['After THD repair or update', 'Check settings, alarm and output on every user', 'Common practice']]) +
      L(['Planned maintenance: ' + A('maintenance.html', 'Preventive Maintenance &amp; Spares') + '.']) + NOTE
    ],
    ['trouble', '🔧', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely causes', 'Checks / actions'], [
        ['THD heading differs from gyro by a steady amount', 'Variation wrong or missing, deviation changed, magnetic vs true confusion', 'Check variation source and value, deviation table, HDG vs HDT set-up'],
        ['Magnetic compass deviation changed', 'New equipment or cables near compass, structural work, magnetic cargo', 'Check safe distances of recent installations; report for compass adjustment'],
        ['THD alarm', 'THD malfunction or power supply failure', 'Check supply and fuse, sensor cable, then the maker’s diagnostics; use the gyro or compass meanwhile'],
        ['THD heading lags in turns', 'Damping or filter setting, sensor fault', 'Common practice: compare against the gyro in a steady turn; check settings per maker'],
        ['Compass card not lit', 'Lamp, supply, dimmer or changeover to the emergency supply', 'Check both primary and emergency lighting and the dimmer'],
        ['Bubble in the compass bowl', 'Liquid loss, leaking seal', 'Common practice: report; refill or service per maker or compass adjuster']]) +
      L(['General method: ' + A('troubleshoot.html', 'Troubleshooting Assistant') + '.']) + NOTE
    ],
    ['survey', '🔍', 'Survey & PSC points', () =>
      L([
        '<b>Safety equipment survey</b>: standard and spare magnetic compass and THD on the Record of Equipment are examined.',
        '<b>Port State Control</b> commonly checks: compass error records, the deviation table near the compass, compass lighting, heading correct on radar, ECDIS and AIS.',
        'Type approval: equipment must be type-approved to the IMO performance standards (SOLAS V/18).',
        'Safe distance markings on bridge equipment, and installation records for anything recently fitted near the compass.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'Which compasses and THD the ship carries, and which SOLAS V/19 row applies.',
        'Deviation, variation and the deviation table – and that a wrong variation setting moves the heading on every user.',
        'THD outputs are true heading; check which sentence each user reads.',
        'Check the compass safe distance before installing anything near the compass.',
        'Compass lighting has primary and emergency supplies – test both.',
        'When the gyro fails, the THD is usually the heading source for radar and AIS.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>Documents used to check the facts on this page. SOLAS Chapter V carriage rows are as summarised in the gyro guide. Links open in a new tab; pages can move or change.</p>' + sourceList(SRC)
    ]
  ];
  ETO.page({
    title: 'Magnetic Compass & THD (Guide)', icon: '🧲', accent: '#1d4ed8',
    subtitle: 'The magnetic compass and transmitting heading device for the ETO: SOLAS V/19 carriage, standard, steering and spare compass (A.382(X)), deviation and variation, compass safe distance, THD (MSC.116(73)), maintenance, troubleshooting and survey points.',
    refs: ['SOLAS V/18, V/19', 'A.382(X)', 'MSC.116(73)', 'A.694(17)'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
