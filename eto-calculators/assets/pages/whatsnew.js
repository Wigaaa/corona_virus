(function () {
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const WA = 'https://wa.me/201067686499?text=' + encodeURIComponent('Hi Wagdy, topic suggestion for the ETO Handbook: ');
  const suggest = `<p class="wnsuggest">💬 Missing something or found a mistake? <a href="${WA}" target="_blank" rel="noopener">Suggest a topic on WhatsApp ↗</a></p>`;
  // releases, newest first: [id, version, date, title, items]
  const REL = [
    ['v2026125', 'v2026.12.5', 'December 2026', 'Fix: home link', [
      'The <b>◀ ETO Handbook</b> link at the top of every page now opens the home page directly, without a “page not found” notice.',
      'Old links ending in <b>#index.html</b> also open the home page normally.']],
    ['v2026124', 'v2026.12.4', 'December 2026', 'New: Glossary & Abbreviations', [
      '<b>📖 Glossary & Abbreviations</b> – 324 ETO abbreviations and terms (ACB to ZSI) with full names, a one-line meaning and a link to the page that explains each one.',
      'Search, A–Z letter bar and topic filters (power, protection, machines, automation, navigation, radio & ICT, DP & offshore, safety & Ex, auxiliary systems, rules & bodies).',
      'The <b>home search</b> now shows matching glossary terms above the page results – type e.g. “AVR” or “IMD”.',
      'Open the glossary from the new <b>📖 Glossary</b> button in the top bar on every page, or from the Tips & Tricks topic.']],
    ['v2026123', 'v2026.12.3', 'December 2026', 'New home page – find any topic in two taps', [
      'The home page is now a <b>hub of topics</b>: 9 Guides & Knowledge topics and 7 Calculator topics, each with its own page, breadcrumbs and Previous / Next topic buttons.',
      '<b>Search moved to the top</b> of the home page with one-tap popular searches; press <b>/</b> on a keyboard to jump to it.',
      '<b>Continue where you left off</b> – the pages you opened last are shown first on the home page (kept only in your browser; tap Clear to remove them).',
      'The topic name at the top of every page now links back to its topic.']],
    ['v2026122', 'v2026.12.2', 'December 2026', 'One guide per navigation equipment', [
      'The <b>🧭 Navigation Equipment</b> section now has a separate guide for each piece of equipment (13 guides): Gyrocompass & Heading Systems · GNSS Receivers · Speed Log · Anemometer & Wind Sensors · Echo Sounder · Radar & ARPA · ECDIS · AIS · Autopilot · BNWAS · Bridge Alert Management · VDR / S-VDR · Navigation Lights.',
      'Each has its own References tab, Interfaces & dependencies tab and 8-question quick quiz.',
      'Old links to the three combined navigation guides open the matching new guide automatically.']],
    ['v2026121', 'v2026.12.1', 'December 2026', 'New sections: Navigation Equipment and ICT & Communications', [
      '<b>🧭 Navigation Equipment</b> section: Gyro, GNSS & Navigation Sensors · Radar, ECDIS & AIS · Autopilot, BNWAS, VDR & Navigation Lights.',
      '<b>💻 ICT & Communications</b> section: Cyber & OT Security (IACS UR E26 / E27) · GMDSS & Radio Equipment · Onboard Networks & Satcom · Industrial Communications (moved here).',
      'Navigation and signal lights moved from the Lighting guide to the new Navigation Lights guide; helideck and obstruction lights stay in Lighting.',
      'Every new guide has a <b>References</b> tab and an 8-question <b>quick quiz</b>.']],
    ['v202612', 'v2026.12', 'December 2026', 'Six new system guides & quality updates', [
      '<b>6 new guides</b> with quick quizzes: High-Voltage Systems · Protection Relays & Coordination · Steering Gear · Deck Machinery & Hydraulics · Motor Starters & Insulation Testing · Hybrid Power, Batteries & Shore Power.',
      'Each new guide ends with a <b>References</b> tab listing the rules and standards it is based on.',
      '<b>“Verify with class rules and OEM manuals”</b> note under every calculator result.',
      '<b>💬 Suggest a topic</b> (WhatsApp) and this <b>What’s new</b> page.',
      'Link preview image for LinkedIn / WhatsApp sharing.',
      'The handbook is now <b>online only</b> – offline / saved-file wording removed.',
      '“Communications & Networks” renamed <b>Network & Serial Calculators</b>; long values (IP addresses, masks) no longer split in the result boxes.',
      'Reference badges checked on every page and corrected where needed (IEC/IEEE 80005-3, ITS-90, HART, IMO MSC.1/Circ.1580).']],
    ['v202611', 'v2026.11', 'November 2026', 'Training & simulators, new home banner', [
      '<b>Jacking Training & Simulator</b> and <b>Encoders Training & Simulator</b> added next to DP Training & Simulator.',
      '<b>🎓 Academy</b> menu in the top bar and a Training & Simulators row on the home page.',
      'New “bridge console” home banner with single-line title and a “3 training simulators” figure.']],
    ['v2026102', 'v2026.10.2', 'October 2026', 'DP Training & Simulator', [
      'Link to <b>DP Training & Simulator</b> on the home page, in the DP System guide and on the About page.']],
    ['v202610', 'v2026.10', 'October 2026', 'First public release – ETO Handbook', [
      '<b>29 calculator pages</b> (power, cables, motors, generators, protection, harmonics, instrumentation, maths & conversions) with formulas and verdicts.',
      '<b>32 system guides</b> (DP, thrusters, jacking, PMS, MSB & ESB, ESD, fire & gas, pumps, cranes and more) with <b>quick quizzes</b>.',
      'Troubleshooting assistant, preventive maintenance guide, safety & Ex guides, tips & tricks and offshore interview preparation.',
      'Dark mode, copyright protection and print-ready results.']]
  ];
  ETO.page({
    title: 'What’s New', icon: '🆕', accent: '#4f46e5',
    subtitle: 'Release notes of the ETO Handbook – what was added and improved in each version.',
    refs: [],
    calcs: REL.map(([id, v, date, title, items], i) => ({
      id, icon: i === 0 ? '🆕' : '🗓️', title: `${v} – ${date}`, noActions: true, inputs: [],
      run: () => { try { localStorage.setItem('eto:seen', ETO.VERSION); } catch (e) { /* ignore */ } return { head: '<span></span>', html: `<h3>${title}</h3>` + L(items) + suggest }; }
    }))
  });
})();
