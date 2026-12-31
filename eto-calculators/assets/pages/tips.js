(function () {
  const { heading: H, stepList: L, pageLink: A } = ETO.ui, home = ETO.at('index.html', '').replace(/#$/, '');
  const C = (id, t) => `<a href="${home}#${id}">${t}</a>`; // a list of the main page: guides, calculators, models, simulators, games
  const S = [
    ['nav', '🧭', 'Find a page', () => L([
      `<b>Five sections</b> on the main page: ${C('guides', 'Guides')}, ${C('calculators', 'Calculators')}, ${C('3d-models', '3D Models')}, ${C('simulators', 'Simulators')} and ${C('games', 'Games')}.`,
      '<b>Search</b> on the main page finds faults, guides, calculators, 3D models and glossary words together. On a computer, press <b>/</b> to start typing.',
      '<b>☆ Favourite</b> at the top of a page keeps it under <b>My favourites</b> on the main page.',
      '<b>Continue where you left off</b> on the main page shows the last pages you opened.',
      '<b>The line above the title</b> shows the section and the topic. Tap the topic to see its other pages.',
      `<b>An abbreviation you do not know?</b> Look in the ${A('glossary.html', 'Glossary &amp; Abbreviations')}.`,
      `<b>All statistics</b> on the main page opens ${A('stats.html', 'Handbook in Numbers')}: totals, a list of the standards with the pages that name them, and your own numbers.`])],
    ['fault', '🚨', 'When something fails', () => L([
      '<b>What is the problem?</b> on the main page: tap Blackout, Breaker trips, Motor will not start and others. You go straight to the right page.',
      '<b>Search all alarms:</b> type the alarm or what you see, for example “low insulation”.',
      `<b>Which part is bad?</b> Open the ${C('topic/guide-testing', 'Testing')} group in Guides. A drawing shows where the test leads go. Beside it: make it safe, meter setting, good reading, bad reading, common mistake.`,
      '<b>In a hurry?</b> Each testing guide has the section <b>All readings on one page</b>.',
      `<b>Learn from others:</b> ${A('accidents.html', 'Real Accidents for the ETO')}.`])],
    ['guides', '📘', 'Guides and drawings', () => L([
      '<b>▶ Play</b> runs a drawing step by step. ◀ and ▶ go one step back or on. You can also tap a part of the drawing.',
      '<b>⤢</b> opens the drawing on the full screen.',
      '<b>Practise it</b> at the top of a page: lessons, 3D models and calculators about the same equipment.',
      '<b>Quick quiz</b> is the last section of a guide. Your result goes to My training.',
      '<b>References</b> lists the sources. Always follow the manual of your own equipment.'])],
    ['models', '🧊', '3D models', () => L([
      '<b>Turn</b> with a finger or the mouse. Zoom with two fingers, the wheel, or − and ＋.',
      '<b>Arrows</b> move the model. Tap <b>Move</b> in the middle to change them to <b>Turn</b>.',
      '<b>Tap a part</b> to see it alone: what it does, what fails, what to check. <b>Where</b> shows its place in the machine. <b>◀ Back</b> returns to the whole model.',
      '<b>Cut open</b> shows the inside. <b>Disassemble</b> takes the machine apart, <b>Assemble</b> puts it together again.',
      '<b>Run</b> shows it working. <b>Steps</b> explains it one step at a time.',
      '<b>View</b> looks from another side, <b>Labels</b> shows or hides the names, <b>Reset</b> goes back to the start.',
      '<b>The scale bar</b> in the corner shows the real size. It changes when you zoom.'])],
    ['sims', '🕹️', 'Simulators', () => H('Choose a level') + L([
      '<b>Easy:</b> one step at a time, a ring shows the part.',
      '<b>Normal:</b> you search, <b>Hint</b> and <b>Show me</b> help.',
      '<b>Expert:</b> all controls, and a test with 100 points.']) + H('Choose what to do') + L([
      '<b>Learn:</b> press <b>Watch first</b>. The simulator does the lesson, then it is your turn.',
      '<b>Find the fault:</b> a hidden problem. A wrong answer costs nothing in Easy.',
      '<b>Try freely:</b> tap any part. Nothing can break.']) + H('Good to know') + L([
      'The simulator starts on the full screen. Close it with <b>✕</b>.',
      'The menu <b>☰</b> has the lessons, the faults and the level.',
      'Arrows at the edges move the picture. The round arrow brings it back.',
      'Sound on or off: the loudspeaker button.',
      `A laptop, tablet or desktop is best. A phone also works. ${C('simulators', 'Open the simulators')}.`])],
    ['train', '🎓', 'My training', () => L([
      `${A('training.html', 'My training')} in the top bar shows the lessons you did, the faults you found, your quiz results and what to do next.`,
      '<b>Quiz below 70 %?</b> It is listed under <b>Do these again</b>.',
      '<b>New phone or computer?</b> Press <b>Copy my progress</b>, send the text to yourself, then use <b>Paste progress</b> on the other device.',
      'Your progress stays in your browser. Nobody else can see it. If you clear the browser data, it is gone.'])],
    ['use', '🧮', 'Calculators', () => L([
      '<b>Type the values of your ship.</b> The values already there are only examples.',
      '<b>Green, amber, red:</b> good, on the limit, not acceptable.',
      'Every calculator shows the <b>formula used</b>.',
      '<b>Lists</b>, like loads or generators: add or remove rows.',
      '<b>📋 Copy results</b> puts the result into a report. <b>🖨 Print this page</b> is at the bottom.',
      'The drawings of the vessel and the class rules always come first.'])],
    ['game', '🎮', 'Game', () => L([
      `${A('deadrig.html', 'Dead Rig')}: you are the ETO on a dead rig, and a storm is coming.`,
      '<b>Fourteen training levels.</b> Beside each level you find the handbook pages that help. Read first, then play.',
      'The game opens in a new tab.'])],
    ['app', '📱', 'Phone & dark mode', () => L([
      'On the main page of a phone, the sections are in the bar at the bottom.',
      'Inside a page, that bar shows the section you read. Tap it for the list, or ◀ ▶ for the next one.',
      '<b>Dark mode:</b> the sun / moon switch in the top bar. Easier on the eyes at night.',
      'Use “Add to Home screen” in your browser to open the handbook with one tap.',
      'The handbook is online at <b>handbook.academy4eto.workers.dev</b>. It needs internet.',
      'Something missing or wrong? Tap <b>💬 Suggest</b> in the top bar of the main page.'])]
  ];
  ETO.page({
    title: 'Quick Tips', icon: '💡', accent: '#4f46e5',
    subtitle: 'How to use the handbook: search, faults, drawings, 3D models, simulators, training, calculators and the game.',
    refs: [],
    calcs: S.map(([id, icon, title, html]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }))
  });
})();
