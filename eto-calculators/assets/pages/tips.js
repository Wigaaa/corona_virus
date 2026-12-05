(function () {
  const { esc } = ETO;
  const L = arr => `<ul class="steps">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const S = [
    ['use', '💡', 'Using the calculators', () => L([
      'Every calculator shows the <b>formula used</b>. Green / amber / red tiles flag acceptable, borderline and unacceptable values.',
      'Fields marked with a table (load lists, DG sharing, blackout steps) can have rows added or removed.',
      'Use <b>📋 Copy results</b> to paste into a requisition / report, or <b>☰ menu → 🖨 Print this page</b> for a PDF record.',
      'Default values are typical examples (440 V / 60 Hz marine system) – replace them with your vessel\'s nameplate data.',
      'Cable / breaker tables and class rules differ by vessel: the vessel\'s design documents and class society rules are always the authority.'])],
    ['nav', '🧭', 'Finding your way', () => L([
      'The home page shows <b>topics</b>: 📘 Guides &amp; Knowledge first, then 🧮 Calculators. Tap a topic to see all its pages; the topic name at the top of every page takes you back to it.',
      'Type in the <b>search box</b> at the top of the home page (e.g. “voltage drop”, “megger”, “DP”) to find any page – matching <b>📖 Glossary</b> terms are shown first.',
      '<b>Continue where you left off</b> on the home page lists the pages you opened last (kept only in your browser).',
      'Not sure what an abbreviation means? Open <b>📖 Glossary</b> from the top bar. The <b>☰ menu</b> holds the 🎓 Academy training simulators, dark mode and print.',
      'Inside a page, use the <b>Sections</b> list to switch between calculators or topics, and the page menu in the top bar to jump to any other page.',
      'The ◀ ▶ buttons at the bottom of every page step through the handbook in order.'])],
    ['app', '📱', 'Phone & dark mode', () => L([
      'The handbook is online at <b>handbook.eto-wagdy-business.workers.dev</b> – it works in any browser on a phone, tablet or laptop.',
      'Your inputs are remembered on your own device only; nothing is sent anywhere.',
      'Turn on <b>Dark mode</b> from the ☰ menu in the top bar – easier on the eyes during night watches.',
      'On a phone, open the link in the browser and use “Add to Home screen” for one-tap access.'])]
  ];
  ETO.page({
    title: 'Quick Tips', icon: '💡', accent: '#4f46e5',
    subtitle: 'How to get the most out of the ETO Handbook – calculators, navigation, phone use and dark mode.',
    refs: [],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
