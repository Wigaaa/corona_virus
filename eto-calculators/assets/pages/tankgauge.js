(function () {
  const { heading: H, stepList: L, table: TB, pageLink: A, sourceList } = ETO.ui;
  const NOTE = '<p>General guidance on remote tank gauging of the ship’s own tanks (ballast, fuel, lube oil, fresh water, bilge and sludge, draught). Cargo tank gauging is not covered. The class society, the flag State and the system maker’s manual always govern. Points marked “typical” or “common practice” are general practice, not quoted rules; worked numbers marked “derived” are example arithmetic.</p>';
  const SRC = [
    ['IACS – SSE 10/12/1, proposal for a unified interpretation on level gauges with self-closing valves (quotes SOLAS II-2/4.2.2.3.5 on ascertaining the amount of oil fuel in tanks)', 'https://iacs.s3.af-south-1.amazonaws.com/wp-content/uploads/2024/02/19142813/SSE-10-12-1-Proposal-for-a-unified-interpretation-relating-to-level-gauges-with-self-closing-valvesfor.-IACS.pdf'],
    ['IMO – MSC.145(77), performance standards for water level detectors on bulk carriers (later revised as MSC.188(79)) – see Level & Flow Measurement', 'https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/MSCResolutions/MSC.145(77).pdf'],
    ['IMO – Resolution A.211(VII), periodically unattended machinery spaces (bilge-well alarms)', 'https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/AssemblyDocuments/A.211(7).pdf'],
    ['Control.com – Hydrostatic pressure level measurement, including the bubbler method', 'https://control.com/textbook/continuous-level-measurement/hydrostatic-pressure/']];
  const DL = pts => `<polyline class="ar dash" points="${pts}"/>`;
  const PIPE = 'style="fill:none;stroke:#0284c7;stroke-width:2.4"';

  // ---------- Figure 1: remote tank gauging system (tap) ----------
  const FIG1 = () => { const D = ETO.D;
    const tank = (x, k, lab, lvl, col) => D.hs(k, `<rect x="${x}" y="${lvl}" width="200" height="${380 - lvl}" style="fill:${col};opacity:.35"/><rect x="${x}" y="220" width="200" height="160" style="fill:none;stroke:#64748b;stroke-width:3"/>`) + D.t(x + 100, 316, lab, 'lb');
    let s = tank(40, 't1', 'Ballast tank', 270, '#38bdf8') + tank(300, 't2', 'Fuel oil tank', 250, '#a16207') + tank(560, 't3', 'Fresh water tank', 300, '#7dd3fc');
    s += D.box(300, 30, 210, 50, 'IAS / tank gauging PC', 'tank tables, alarms', 'ias');
    s += D.box(600, 30, 200, 50, 'Trim & list sensor', 'or draught sensors', 'inc', '', 'alt');
    s += D.box(300, 112, 210, 48, 'Junction box', 'IS barriers where needed', 'jb', '', 'alt');
    s += DL('405,112 405,80') + DL('600,55 510,55');
    // ballast: pressure transmitter at the bottom
    s += D.hs('pt', `<circle cx="70" cy="364" r="10" style="fill:var(--card);stroke:#334155;stroke-width:2"/>`) + D.t(88, 368, 'pressure transmitter', 'bs', 'start');
    s += D.w('70,354 70,136 300,136');
    // fuel: radar on top, separate high-level switch
    s += D.hs('rd', `<path d="M393 220L405 204L417 220Z" style="fill:#94a3b8;stroke:#334155;stroke-width:1.4"/>`) + D.t(424, 206, 'radar', 'bs', 'start') + D.w('405,204 405,160');
    s += D.hs('hl', `<rect x="462" y="238" width="16" height="12" rx="3" style="fill:#ef4444;stroke:#7f1d1d"/>`) + D.w('470,238 470,160') + D.t(456, 248, 'high-level switch', 'bs', 'end');
    // fresh water: bubbler
    s += D.box(690, 120, 150, 44, 'Purge air', 'regulator + flow', 'air', '', 'alt');
    s += `<polyline points="765,164 765,190 738,190 738,366" ${PIPE}/>` + D.dot(738, 190) + D.t(728, 352, 'dip tube', 'bs', 'end');
    s += `<polyline points="738,190 652,190" ${PIPE}/>` + D.hs('bt', `<circle cx="640" cy="190" r="10" style="fill:var(--card);stroke:#334155;stroke-width:2"/>`) + D.t(626, 194, 'transmitter', 'bs', 'end');
    s += D.w('640,180 640,140 510,140');
    return ETO.fig({ id: 'tg', title: 'Remote tank gauging of the ship’s own tanks – three common sensor types (tap a part)', w: 880, h: 400, minw: 680, svg: s,
      keys: {
        t1: ['Ballast tank', 'Sea water ballast – level and volume matter for stability, trim and ballast water records (typical).'],
        t2: ['Fuel oil tank', 'SOLAS II-2/4.2.2.3.5 requires safe and efficient means of ascertaining the amount of oil fuel in any oil fuel tank (as quoted by IACS SSE 10/12/1).'],
        t3: ['Fresh water tank', 'Domestic and technical water – often bubbler or pressure transmitters (typical).'],
        pt: ['Pressure transmitter', 'Measures the liquid head at the bottom: p = ρ·g·h, so the reading depends on the density set for the tank’s liquid. Principle and ranging: ' + A('levelflow.html', 'Level &amp; Flow Measurement') + '.'],
        rd: ['Radar gauge', 'Measures the distance to the surface from the tank top; no contact with the liquid. Needs a clear path or a still pipe (typical) – see Level & Flow Measurement.'],
        hl: ['High-level switch', 'A separate switch, so one failure does not lose both the reading and the alarm (common design, see Level & Flow Measurement). Important during bunkering and ballasting.'],
        air: ['Purge air', 'Regulated instrument air bubbles slowly out of the dip tube; the back-pressure equals the liquid head (bubbler method, control.com). Keep the flow small and steady.'],
        bt: ['Bubbler transmitter', 'Reads the purge-air back-pressure, so it can be mounted away from the tank.'],
        jb: ['Junction box', 'Collects the sensor cables. For sensors in hazardous areas the loop passes through IS barriers or isolators (typical) – ' + A('hazardous.html', 'Hazardous Areas &amp; Ex Equipment') + '.'],
        ias: ['IAS / tank gauging computer', 'Converts readings to level, applies trim and list correction and the tank tables, shows volume and mass, and raises high / low alarms (typical) – ' + A('iasplc.html', 'IAS, PLC &amp; Alarms') + '.'],
        inc: ['Trim & list input', 'An inclinometer or the draught readings give trim and list so the system can correct each tank reading (typical).'] } });
  };

  // ---------- Figure 2: from sensor reading to tonnes (stepper, derived example) ----------
  const FIG2 = () => { const D = ETO.D;
    const B = [['Sensor', '0.250 bar', 'pressure at the bottom'], ['Level at sensor', '2.49 m', 'h = p ÷ (ρ·g)'], ['Mean level', '2.43 m', '− 0.06 m for trim'], ['Volume', '182 m³', 'tank table (10 × 7.5 m box)'], ['Mass', '187 t', '× 1.025 t/m³']];
    const cols = ['#64748b', '#0284c7', '#ca8a04', '#16a34a', '#7c3aed'];
    let s = '';
    B.forEach(([t, v, f], i) => {
      const x = 20 + i * 172, show = ['v0 v1 v2 v3 v4', 'v1 v2 v3 v4', 'v2 v3 v4', 'v3 v4', 'v4'][i];
      s += `<g data-v="${show}">` + D.hs('b' + i, `<rect x="${x}" y="110" width="150" height="86" rx="8" style="fill:color-mix(in srgb,${cols[i]} 16%,var(--card));stroke:${cols[i]};stroke-width:2"/>`) +
        D.t(x + 75, 136, t, 'lb') + `<text x="${x + 75}" y="170" text-anchor="middle" style="font-size:20px;font-weight:800;fill:${cols[i]}">${v}</text>` + D.t(x + 75, 220, f, 'bs') +
        (i ? D.pa(`${x - 20},153 ${x - 2},153`) : '') + `</g>`;
    });
    s += D.t(440, 60, 'Derived example: ballast tank, sea water 1.025 t/m³, trim 1 m by the stern over 100 m', 'bs');
    s += D.t(440, 78, 'sensor 6 m aft of the tank centre, box-shaped tank 10 m × 7.5 m', 'bs');
    return ETO.fig({ id: 'vol', title: 'From a sensor reading to tonnes in the tank – derived example', w: 880, h: 250, minw: 680, svg: s,
      steps: [
        { t: 'Sensor reading', d: 'The pressure transmitter at the bottom of a ballast tank reads 0.250 bar (25,000 Pa) above atmosphere (example value).', show: ['v0'] },
        { t: 'Level at the sensor', d: 'h = p ÷ (ρ·g) = 25,000 ÷ (1025 × 9.81) ≈ 2.49 m (derived). The density set in the system must match the liquid – sea water here; the wrong density gives the wrong level.', show: ['v1'] },
        { t: 'Trim correction', d: 'With 1 m trim by the stern over 100 m, the surface slopes 1 : 100. A sensor 6 m aft of the tank’s centre sees 6 × 0.01 = 0.06 m more than the mean level: 2.49 − 0.06 ≈ 2.43 m (derived). List is corrected the same way across the tank. Real systems use the tank tables for the trim instead (typical).', show: ['v2'] },
        { t: 'Tank table', d: 'The tank table (sounding or ullage table from the ship’s documents) gives the volume for that level and trim. For this box-shaped example tank: 2.43 m × 10 m × 7.5 m ≈ 182 m³ (derived). Real tanks narrow at the bilge and the table handles that.', show: ['v3'] },
        { t: 'Mass', d: '182 m³ × 1.025 t/m³ ≈ 187 t (derived). For fuel the density is taken from the bunker delivery note and corrected for temperature (common practice).', show: ['v4'] }],
      keys: {
        b0: ['Raw reading', 'What the sensor sends – here 4–20 mA scaled to bar (typical) – ' + A('signals.html', 'Signals &amp; Loops') + '.'],
        b1: ['Level', 'Depends on density – check the density setting per tank.'],
        b2: ['Corrected level', 'Trim and list move the surface relative to the sensor; the correction depends on where the sensor sits in the tank.'],
        b3: ['Volume', 'From the approved tank tables, not from a simple box formula.'],
        b4: ['Mass', 'Volume × density.'] } });
  };

  const S = [
    ['overview', '🛢️', 'Overview', () =>
      FIG1() +
      L([
        'Remote tank gauging shows the contents of the ship’s tanks in the control room or on the IAS: ballast, fuel, diesel, lube oil, fresh water, bilge and sludge tanks, and sometimes the draught (typical).',
        'It is used for ballast operations and stability, bunkering, fuel consumption and records (typical).',
        'The <b>manual sounding</b> with a tape through the sounding pipe stays the reference – remote readings are checked against it (common practice).',
        'Sensor principles (hydrostatic, bubbler, radar, switches) are explained in ' + A('levelflow.html', 'Level &amp; Flow Measurement') + ' – this guide covers the system on board.']) + NOTE
    ],
    ['types', '📏', 'Sensor types on ship’s tanks', () =>
      TB(['Type', 'Where it is used (typical)', 'Strong points', 'Watch out for'], [
        ['Submersible / bottom pressure transmitter', 'Ballast, fresh water, double-bottom fuel tanks', 'Simple, accurate, no moving parts', 'Density setting; sensor in the tank – hard to reach; cable damage in the tank'],
        ['Bubbler (purge air)', 'Ballast and service tanks on older ships', 'Transmitter outside the tank; easy to replace', 'Needs dry, steady purge air; dip tube blocking or leaking'],
        ['Radar (non-contact)', 'Fuel and lube oil service tanks, sludge', 'No wetted parts; not affected by density', 'Foam, condensation, obstructions; still pipe in some tanks'],
        ['Float / magnetic gauge', 'Small tanks, expansion tanks, day tanks', 'Local reading without power', 'Sticking float; glass or magnetic indicator damage'],
        ['Level switches', 'High / low alarms, bilge wells', 'Independent alarm', 'Test regularly – a stuck switch hides an overflow']]) + NOTE
    ],
    ['volume', '🧮', 'From reading to volume and mass', () =>
      FIG2() +
      L([
        'Level depends on the <b>density</b> set for each tank (pressure-type sensors) – a ballast tank set for sea water reads wrongly when filled with fresh water (typical).',
        'Trim and list change the reading at a sensor that is not at the tank’s centre; the system corrects with the trim and list input and the tank tables (typical).',
        '<b>Tank tables</b> (sounding / ullage tables) come with the ship’s approved documents; the gauging computer holds a copy – after any change, check it against the paper tables (common practice).',
        'Fuel quantity in tonnes uses the density from the bunker delivery note and a temperature correction (common practice) – ' + A('fuelpurifier.html', 'Fuel Oil System &amp; Purifiers') + '.']) + NOTE
    ],
    ['rules', '📜', 'Rules', () =>
      TB(['Item', 'Requirement', 'Source'], [
        ['Oil fuel tanks', 'Safe and efficient means of ascertaining the amount of oil fuel in any oil fuel tank. Gauges must not need penetration below the tank top where SOLAS 4.2.2.3.5.2.1 applies; cargo ships may use oil-level gauges with flat glasses and self-closing valves', 'SOLAS II-2/4.2.2.3.5, as quoted by IACS SSE 10/12/1'],
        ['Small hydraulic / lube oil tanks', 'IACS proposed accepting flat magnetic gauges with self-closing valves on passenger ships for tanks under 500 l outside the engine room, protected from damage (proposal, not yet a rule)', 'IACS SSE 10/12/1'],
        ['Bulk carrier holds, forward ballast and dry spaces', 'Water level detectors and alarms', 'SOLAS XII/12 – see ' + A('levelflow.html', 'Level &amp; Flow Measurement')],
        ['Bilge wells in unattended machinery spaces', 'Alarms at abnormal level or rate', 'IMO A.211(VII); class UMS rules – ' + A('ums.html', 'Unmanned Machinery Space – UMS')],
        ['Sounding pipes and remote gauging', 'Arrangement, sizes and where remote gauging may replace sounding pipes', 'Class rules for piping systems (check your class)']]) + NOTE
    ],
    ['alarms', '🔔', 'Alarms & overflow protection', () =>
      L([
        'High-level alarms on fuel, sludge and bilge holding tanks warn before an overflow – most important during bunkering and transfers (typical).',
        'A <b>separate</b> high-level switch gives an alarm even if the gauge fails (common design – see ' + A('levelflow.html', 'Level &amp; Flow Measurement') + ').',
        'Low-level alarms on service and day tanks protect the engines and generators from running dry (typical).',
        'Alarm set points and delays are set in the IAS; record any change and test after changing (common practice) – ' + A('iasplc.html', 'IAS, PLC &amp; Alarms') + '.']) + NOTE
    ],
    ['cal', '🎯', 'Checking & calibration', () =>
      L([
        'Compare each remote reading with a manual sounding at a steady level and even keel where possible; note trim and list (common practice).',
        'Pressure transmitters: check zero with the tank empty or by venting the sensor, and span with a known level or a pressure calibrator (typical) – ' + A('calibration.html', 'Calibration &amp; Loop Check') + '.',
        'Bubbler: check purge air pressure and flow, drain water from the air supply, and blow the dip tube through (typical).',
        'Radar: check the tank height and reference settings and the echo curve with the maker’s software (typical).',
        'Check the density setting for each tank after a change of contents (typical).',
        'Record readings, corrections and the date – the PMS and class may ask for them (common practice).']) + NOTE
    ],
    ['faults', '🔍', 'Troubleshooting', () =>
      TB(['Symptom', 'Likely causes', 'Checks / actions'], [
        ['Reading frozen or at maximum / minimum', 'Open or short circuit in the 4–20 mA loop, failed sensor, IS barrier fuse', 'Measure loop current; check junction box and barrier; ' + A('signals.html', 'Signals &amp; Loops')],
        ['Reading differs from sounding by a fixed amount', 'Zero offset, wrong tank height or sensor position setting', 'Re-zero; check configuration'],
        ['Error grows with level', 'Wrong density or span', 'Check density setting and span'],
        ['Bubbler reads high', 'Dip tube partly blocked, purge flow too high', 'Blow through the tube; reduce flow'],
        ['Bubbler reads low or zero', 'Dip tube broken or leaking, no purge air', 'Check air supply and tube'],
        ['Radar reading jumps', 'Foam, condensation, false echo from structure', 'Check echo curve; mapping of false echoes per maker'],
        ['Earth fault on the gauging system', 'Water in a junction box or sensor cable in the tank', 'Find it – ' + A('earthfault.html', 'Earth Fault Hunting')]]) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'Which sensor type each tank has and where it sits.',
        'That pressure-type readings depend on the density setting.',
        'How trim and list affect a reading, and that the tank tables are the reference.',
        'How to check a gauge against a manual sounding and calibrate it.',
        'That high-level alarms must work before bunkering and transfers.',
        'How to find loop and barrier faults.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>Documents used to check the facts on this page. The IACS paper quoting SOLAS II-2/4.2.2.3.5 was read for this page; the IMO resolutions and the control.com page are the sources already used in Level &amp; Flow Measurement. Most of this guide is common practice and maker information – the gauging system maker’s manual and the ship’s tank tables govern. Worked numbers are derived examples. Links open in a new tab; pages can move or change.</p>' + sourceList(SRC)
    ]
  ];
  ETO.page({
    title: 'Tank Gauging & Remote Sounding (Guide)', icon: '🛢️', accent: '#0f766e',
    subtitle: 'Remote tank gauging of the ship’s own tanks for the ETO: sensor types on ballast, fuel and water tanks, the system from sensor to IAS, density, trim and tank tables, rules (SOLAS fuel tank gauges), alarms and overflow protection, checking against soundings, calibration and troubleshooting.',
    refs: ['SOLAS II-2/4.2.2.3.5', 'IMO A.211(VII)', 'Maker practice'],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
