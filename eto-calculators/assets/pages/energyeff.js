(function () {
  const { esc, R } = ETO;
  const H = t => `<h3>${esc(t)}</h3>`;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const TB = (head, rows) => `<table class="rt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${esc(c)}</b>` : `<span class="kb">${esc(c)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const A = (f, t) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${f}">${t}</a>`;
  const NOTE = '<p>Summary for ETOs, not a legal text. These rules change often – the ship’s approved SEEMP, the flag State, class and the company’s procedures always govern. Status as of December 2026.</p>';
  const SRC = [
    ['IMO – Resolution MEPC.395(82): 2024 Guidelines for the development of a SEEMP (MEPC.1/Circ.925)', 'https://wwwcdn.imo.org/localresources/en/OurWork/Environment/Documents/MEPC.1-Circ.925%20-%202024%20Guidelines%20For%20The%20Development%20Of%20A%20Ship%20Energy%20Efficiency%20Management%20Plan%20(Seemp),%20A...%20(Secretariat)%20(1).pdf'],
    ['IMO – EEXI and CII: ship carbon intensity and rating system (FAQ)', 'https://www.imo.org/en/MediaCentre/HotTopics/Pages/EEXI-CII-FAQ.aspx'],
    ['IMO – MEPC 83 report, Annex 4: CII reduction factors 2027–2030 (MEPC.400(83))', 'https://wwwcdn.imo.org/localresources/en/OurWork/Environment/Documents/MEPC%2083-17-Add.1%20-%20Annex%204.pdf'],
    ['IMO – MEPC 83 meeting summary (April 2025)', 'https://www.imo.org/en/MediaCentre/MeetingSummaries/Pages/MEPC-83rd-session.aspx'],
    ['Lloyd’s Register – SEEMP overview', 'https://www.lr.org/en/services/statutory-compliance/marpol-international-convention-for-the-prevention-of-pollution/seemp/'],
    ['DNV – EEXI and CII requirements taking effect from 1 January 2023', 'https://www.dnv.com/news/eexi-and-cii-requirements-taking-effect-from-1-january-2023-237817/'],
    ['DNV – Propulsion power limitation: EEXI documentation requirements', 'https://www.dnv.com/news/2025/propulsion-power-limitation-eexi-documentation-requirements/'],
    ['DNV – Decision on the IMO Net-Zero Framework delayed for one year', 'https://www.dnv.com/news/2025/decision-on-the-imo-net-zero-framework-delayed-for-one-year/'],
    ['IMO – Net-zero shipping talks to resume in 2026', 'https://www.imo.org/en/mediacentre/pressbriefings/pages/imo-net-zero-shipping-talks-to-resume-in-2026.aspx'],
    ['European Commission – Reducing emissions from the shipping sector (EU ETS)', 'https://climate.ec.europa.eu/eu-action/transport-decarbonisation/reducing-emissions-shipping-sector_en'],
    ['European Commission – FuelEU Maritime', 'https://transport.ec.europa.eu/transport-modes/maritime/decarbonising-maritime-transport-fueleu-maritime_en'],
    ['EU Regulation 2015/757 (MRV), Annex I – default emission factors', 'https://legislation.gov.uk/eur/2015/757/annex/I/data.pdf'],
    ['ABB – Energy efficiency handbook: variable frequency drives for cooling systems', 'https://new.abb.com/marine/energy-efficiency/energy-handbook/variable-frequency-drive-for-cooling-systems'],
    ['ABB – VFD energy efficiency white paper (affinity laws, 10 % speed ≈ 27 % power)', 'https://library.e.abb.com/public/86bbdd23cf36ec3085257acb00619d48/VFD%20EnergyEfficiency%20White%20Paper%2020120424%20.pdf']];
  const S = [
    ['overview', '🌱', 'Overview', () =>
      `<p>Energy efficiency on ships is driven by IMO rules under MARPOL Annex VI and, in Europe, by EU rules. Most of the paperwork sits with the master, chief engineer and company, but the ETO owns much of the equipment that saves energy and produces the data – drives, power management, lighting, flow meters, torque meters and power-limitation systems.</p>` +
      TB(['Rule', 'What it is', 'Applies to (summary)'], [
        ['EEDI', 'Design efficiency index for new ships', 'New ships, at design'],
        ['EEXI', 'The same idea for existing ships – a one-time technical check', 'Ships of 400 GT and above, from 1 January 2023'],
        ['SEEMP Part I', 'Ship-specific energy efficiency management plan', 'Ships of 400 GT and above'],
        ['SEEMP Part II / IMO DCS', 'Fuel oil consumption data collection and reporting', 'Ships of 5000 GT and above'],
        ['SEEMP Part III / CII', 'Yearly operational carbon intensity rating A–E with an improvement plan', 'Ships of 5000 GT and above of the listed types'],
        ['EU MRV / EU ETS', 'Monitoring, reporting and paying for CO2 emissions on EU voyages', 'Ships of 5000 GT and above on EU voyages'],
        ['FuelEU Maritime', 'Limit on the GHG intensity of energy used; shore power at berth', 'Ships above 5000 GT calling at EU ports, from 1 January 2025']]) +
      `<p><b>IMO Net-Zero Framework:</b> the global fuel standard and GHG pricing approved at MEPC 83 was <b>not adopted</b> – the extraordinary session in October 2025 adjourned for one year, and as of December 2026 it had still not been adopted. Check the current status before relying on it.</p>` + NOTE
    ],
    ['seemp', '📘', 'SEEMP Parts I–III', () =>
      TB(['Part', 'Content', 'ETO involvement'], [
        ['Part I – energy efficiency plan', 'Measures the ship uses to save energy and how they are monitored', 'Drives, lighting, PMS settings, HVAC, maintenance that keeps them efficient'],
        ['Part II – data collection', 'Method for measuring and reporting fuel consumption, distance and hours (IMO DCS)', 'Flow meters, tank gauging, data loggers – calibration and records'],
        ['Part III – CII plan', 'Three-year implementation plan to reach the required CII rating; verified by the Administration or RO', 'The equipment behind each measure; data quality']]) +
      L([
        'Current guidance: 2024 SEEMP Guidelines, resolution MEPC.395(82), which replaced the 2022 guidelines (MEPC.346(78)).',
        'A ship rated <b>D for three consecutive years or E for one year</b> must add a corrective action plan to SEEMP Part III showing how it will reach C or better.',
        'Keep evidence: measures in the SEEMP need records that they are actually carried out – logs, work orders, meter readings.']) + NOTE
    ],
    ['eexicii', '📊', 'EEXI & CII', () =>
      H('EEXI – power limitation') + L([
        'EEXI is a one-time design check of existing ships. Many ships met it by limiting propulsion power: <b>EPL</b> (engine power limitation, by limiting fuel) or <b>ShaPoLi</b> (shaft power limitation, measured on the shaft).',
        'ShaPoLi uses the <b>shaft power (torque) meter</b>; the measured power is compared with the limit in the engine automation. The meter and its calibration matter.',
        'Overridable limits are covered by an approved Onboard Management Manual (OMM): an override is only for safety or to save life, and it must be recorded and reported as the OMM requires.']) +
      H('CII – yearly rating') + `<p>The attained CII (grams of CO2 per cargo capacity and distance) is compared with a required value that tightens each year by a reduction factor Z from the 2019 reference line:</p>` +
      TB(['Year', 'Z (from 2019)', 'Set by'], [['2023', '5 %', '2021 CII reduction factor guidelines'], ['2024', '7 %', '2021 CII reduction factor guidelines'], ['2025', '9 %', '2021 CII reduction factor guidelines'], ['2026', '11 %', '2021 CII reduction factor guidelines'], ['2027', '13.625 %', 'MEPC.400(83)'], ['2028', '16.25 %', 'MEPC.400(83)'], ['2029', '18.875 %', 'MEPC.400(83)'], ['2030', '21.5 %', 'MEPC.400(83)']]) +
      '<p>Ships are rated A, B, C, D or E. Electrical energy saved on board means less generator fuel and so a lower attained CII.</p>' + NOTE
    ],
    ['measures', '⚡', 'Electrical saving measures', () =>
      TB(['Measure', 'Why it saves', 'ETO points'], [
        ['Drives on pumps and fans', 'Power falls roughly with the cube of speed – ABB: 10 % less speed ≈ 27 % less power', 'Sea-water cooling pumps and engine-room fans are the usual targets; drives for essential services need type approval'],
        ['Power management', 'Run the fewest generators that safely carry the load, at a good load point', 'Start / stop limits, standby logic, avoid long light-load running'],
        ['Shaft generator', 'Main engine makes the electrical power instead of auxiliary engines', `See ${A('shaftgen.html', 'Shaft Generators')}`],
        ['Shore power', 'Generators stopped at berth; FuelEU requires it for container and passenger ships in covered EU ports from 1 January 2030', `See ${A('hybrid.html', 'Hybrid Power, Batteries & Shore Power')}`],
        ['Batteries / hybrid', 'Spinning reserve and peak shaving with fewer generators running', 'Battery health, PMS integration'],
        ['LED lighting and controls', 'Lower load and less heat in the HVAC', `See ${A('lightingguide.html', 'Lighting Systems')}`],
        ['HVAC and refrigeration', 'Compressors and fans are large continuous loads', `Set points, drives, condenser cleaning – see ${A('chiller.html', 'Chillers')}`],
        ['Switch off what is not needed', 'Standby pumps, deck lighting, galley and laundry equipment', 'Clear labelling and routines']]) +
      `<p>The ${A('vfd.html', 'VFD calculator')} has the affinity laws; the next section estimates fuel and CO2 savings.</p>` + NOTE
    ]
  ];
  const CF = [[3.206, 'MGO / MDO (3.206)'], [3.151, 'LFO (3.151)'], [3.114, 'HFO (3.114)'], [2.750, 'LNG (2.750)']];
  const calc = {
    id: 'saving', icon: '🧮', title: 'Pump / fan drive saving estimate', desc: 'Fuel and CO2 saved by running a centrifugal pump or fan slower on a drive (ideal affinity law).',
    formula: 'P₂ = P₁ × (n₂/n₁)³ ÷ η_drive    fuel = ΔP × h × SFOC    CO2 = fuel × Cf',
    inputs: [
      { k: 'p', l: 'Absorbed power at full speed', u: 'kW', v: 75, min: 0.1 },
      { k: 's', l: 'Reduced speed', u: '% of full', v: 80, min: 10, max: 100 },
      { k: 'h', l: 'Running hours at reduced speed per year', u: 'h', v: 6000, min: 0 },
      { k: 'e', l: 'Drive efficiency (from the drive data sheet)', u: '%', v: 97, min: 50, max: 100 },
      { k: 'f', l: 'Generator SFOC (from shop test / maker)', u: 'g/kWh', v: 210, min: 100 },
      { k: 'c', l: 'Fuel type (Cf, t CO2 / t fuel)', opts: CF, v: 3.206 }],
    run: v => {
      const p2 = v.p * Math.pow(v.s / 100, 3) / (v.e / 100), dp = v.p - p2, kwh = dp * v.h, fuel = kwh * v.f / 1e6, co2 = fuel * v.c;
      if (dp <= 0) return { results: [R('Power with drive', p2, 'kW', 1), R('Power saved', dp, 'kW', 1, 'bad')], verdict: { s: 'bad', t: 'No saving at this speed – the drive losses are larger than the speed reduction gives.' } };
      return { results: [R('Power with drive', p2, 'kW', 1), R('Power saved', dp, 'kW', 1), R('Energy saved per year', kwh, 'kWh', 0), R('Fuel saved per year', fuel, 't', 1, null, true), R('CO2 avoided per year', co2, 't', 1)],
        notes: ['Ideal cube law – systems with static head (for example a cooling system that must keep a minimum pressure) save less. Use measured power where possible.', 'Example inputs: replace the SFOC and drive efficiency with your own equipment data.'] };
    }
  };
  const S2 = [
    ['data', '📈', 'Fuel & data collection', () =>
      L([
        '<b>IMO DCS (SEEMP Part II):</b> ships of 5000 GT and above report fuel consumption, distance and hours each year. The method – flow meters, bunker delivery notes or tank soundings – is set in SEEMP Part II.',
        '<b>EU MRV:</b> similar monitoring for EU voyages, and the basis for EU ETS.',
        '<b>Flow meters:</b> keep calibration records, check the meter alarms and bypass valves, and note any meter fault in the log – a gap in data has to be filled by the backup method.',
        '<b>Shaft power meter:</b> needed for ShaPoLi and useful for hull and propeller performance monitoring; zero it as the maker says.',
        '<b>Energy monitoring:</b> per-consumer kW logging from the PMS or power analysers shows where savings are possible.']) +
      TB(['Fuel', 'Cf (t CO2 / t fuel)'], [['Diesel / gas oil', '3.206'], ['Light fuel oil', '3.151'], ['Heavy fuel oil', '3.114'], ['LNG', '2.750']]) +
      '<p>Default carbon factors from EU Regulation 2015/757 (MRV), Annex I; the IMO uses 3.114 for HFO in the same way.</p>' + NOTE
    ],
    ['eu', '🇪🇺', 'EU ETS & FuelEU', () =>
      L([
        '<b>EU ETS (shipping):</b> companies surrender allowances for a share of reported emissions – 40 % of 2024 emissions (in 2025), 70 % of 2025 emissions (in 2026), 100 % from 2027. Methane and nitrous oxide are covered from 2026.',
        '<b>FuelEU Maritime:</b> applies since 1 January 2025 to ships above 5000 GT calling at EU ports – it limits the yearly average GHG intensity of the energy used.',
        '<b>Shore power under FuelEU:</b> container and passenger ships at berth must use on-shore power supply or a zero-emission alternative from 1 January 2030 in ports covered by AFIR Article 9, and from 2035 in all EU ports that have shore power.',
        '<b>ETO points:</b> shore connection equipment, its testing and the records that the connection was used.']) + NOTE
    ],
    ['eto', '🎓', 'What the ETO should know', () =>
      L([
        'Which rules apply to your ship – by size, type and trading area (EU voyages) – and where the approved <b>SEEMP</b> is kept.',
        'Which SEEMP measures depend on electrical equipment (drives, PMS settings, lighting, HVAC) and the <b>records</b> that prove they are carried out.',
        'The fuel-measurement method in SEEMP Part II, the <b>flow meters</b> and their calibration records, and the backup method when a meter fails.',
        'If EPL or ShaPoLi is fitted: how the limit works, the shaft power meter, and the OMM rules for an override.',
        'The ship’s CII rating and whether a corrective action plan is in force.',
        'The PMS settings that affect fuel: how many generators run, start / stop limits, and avoiding long light-load running.',
        'Which pumps and fans have drives, and their set points.',
        'Shore-connection equipment, its testing, and the records that the connection was used.']) + NOTE
    ],
    ['sources', '📚', 'Sources & further reading', () =>
      '<p>Public sources used to check the facts in this guide. Links open the publisher’s own page in a new tab; pages can move or change, and the rules are revised often.</p>' +
      `<ol class="srcs">${SRC.map(([t, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}&nbsp;↗</a></li>`).join('')}</ol>`
    ]
  ];
  const G = ([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) });
  ETO.page({
    title: 'SEEMP & Energy Efficiency (Guide)', icon: '🌱', accent: '#15803d',
    subtitle: 'SEEMP Parts I–III, EEXI and power limitation, CII ratings, IMO DCS, EU ETS and FuelEU, and the electrical measures an ETO can use to save fuel – with a drive saving estimate.',
    refs: ['MARPOL Annex VI', 'MEPC.395(82)', 'MEPC.400(83)', 'EU 2015/757 (MRV)', 'FuelEU Maritime'],
    calcs: S.map(G).concat([calc], S2.map(G))
  });
})();
