/* Dead Rig: page about the game. The game itself is a website of its own (address and level names: GAMES in assets/common.js).
   Names, texts and time limits of the levels, the controls and the settings are those of the game, version 3.46. */
(function () {
  const { esc, at, nameOf, PAGES } = ETO, G = ETO.GAMES.find(g => g.f === 'deadrig.html');
  // level: text, limit in minutes, pages of the handbook that help
  const LV = [
    ['Find a light, then get your hands on the electrical tools.', 6, 'metertricks workshop'],
    ['Three faults: a blown fuse, one dead cell and a corroded cable link. Fix them and get the lights on.', 9, 'upsguide upssim vrla3d'],
    ['The engine is dry. Fill the day tank, open the fuel line and prime it.', 5, 'dieselgen'],
    ['Fuel is ready. Fault-find the 24 V start circuit, start the engine and put it on the board.', 7, 'dieselgen metertricks'],
    ['Test every feeder, share 60 kW sensibly and light up the rig.', 9, 'switchboards irtesting esb3d'],
    ['The antenna feeder is broken. Climb the mast in rising wind, repair it and send the MAYDAY.', 10, 'gmdss vhfmfhf'],
    ['Rescue comes after the peak. Secure the rig, keep the power on and get off alive.', 0, 'emergency'],
    ['Everything below is dead. Air-start a main generator and close it onto the dead bus.', 7, 'aircomp dieselgen compressor3d'],
    ['DG 1 is on the bus alone. Feed bus B, then bring in the second set and share the load.', 7, 'syncsim msb3d'],
    ['Thruster 2 has tripped on an earth fault. Read the code, isolate, prove dead and find the bad phase.', 8, 'earthfault safety vfd3d'],
    ['The V phase of the cable is bad at the motor junction box. Repair it, prove it, put it all back and test-run.', 7, 'thrusterguide irtesting'],
    ['Lock out the drowned bilge pump, pump the room down with a portable pump, dry the motor and bring it back.', 13, 'pumps irtesting subpump3d'],
    ['A helicopter is waiting ashore for a lit deck. Find the wet circuit, change the light and switch the helideck on.', 8, 'helideck'],
    ['The lights are on and the helicopter is inbound. Clear the deck, ready the foam and bring it in.', 8, 'helideck firepumps']];
  const PARTS = [['Emergency power', 1, 5], ['Rescue', 6, 7], ['Main machinery', 8, 12], ['Helideck', 13, 14]];
  const kind = f => ({ guide: '', model: ' 3D Model' }[(PAGES.find(p => p.f === f) || {}).t] ?? ' Simulator');
  const help = s => s.split(' ').map(k => `<span><a href="${at(k + '.html')}">${esc(nameOf(k + '.html') + kind(k + '.html'))}</a>${kind(k + '.html') ? '' : ' <i>guide</i>'}</span>`).join('');
  const play = `<a class="gm-p" href="${G.url}" target="_blank" rel="noopener">Play Dead Rig</a>`;
  const pic = (src, t) => `<figure><img loading="lazy" ${src} alt="" width="840" height="525"><figcaption>${t}</figcaption></figure>`;
  const KEYS = [['Move', 'W A S D, Shift to run', 'Slide the left thumb'], ['Look around', 'Mouse', 'Drag the right thumb'], ['Use, open, pick up', 'E', 'USE'], ['Flashlight', 'F', 'LIGHT'], ['Tool bag', 'Tab', 'BAG'], ['Hint', 'H', '?'], ['Tasks', 'T', 'List button'], ['Pause, save, settings', 'P', 'II']], MORE = 'On a computer also: M multimeter, J logbook, G next target, N map, K shows all keys. On a phone, HOLD grips a handrail.';
  const html = () => `<div class="gm">
    <div class="gm-h"><img src="assets/home/deadrig.webp" alt="The jack-up Orion-7 at sea, seen in the intro of the game" width="1280" height="635"><div><p>You are the ETO. You wake up in your cabin to silence: no generators, no ventilation, no voices. A storm comes in 72 hours. <b>Get the power back. Call for help. Survive.</b></p><div class="gm-b">${play}</div><small>The game opens in a new tab.</small></div></div>
    <div class="gm-g">${pic('src="assets/home/drboard.webp"', 'Emergency switchboard')}${pic('src="assets/home/drengine.webp"', 'Main generators')}${pic('src="assets/home/drthruster.webp"', 'Thruster 2 drive, tripped')}${pic('src="assets/home/drradio.webp"', 'GMDSS console')}</div>
    <h3>Two ways to play</h3>
    <ul class="gm-w"><li><b>The story</b>Six chapters, from the dark cabin to the rescue. Choose <b>Wake up</b>.</li><li><b>Training levels</b>Fourteen short jobs with tasks, time limit and stars. Choose <b>Levels</b>. Each level opens when you finish the one before it. An instructor can open them all with the button under the list.</li></ul>
    <h3>Training levels</h3><p>Read the page beside a level first, then play it. The faults are ones that an ETO meets on board.</p>
    ${PARTS.map(([t, a, b]) => `<h4>${t}</h4><ol class="gm-l" start="${a}">${LV.slice(a - 1, b).map(([d, m, k], i) => `<li id="gm-l${a + i}" tabindex="-1"><b class="n" aria-hidden="true">${a + i}</b><div><h5>${esc(G.lv[a + i - 1])}</h5><p>${esc(d)}</p><small>${m ? `Limit ${m} minutes` : 'Storm finale'}</small></div><nav aria-label="Pages that help with level ${a + i}">${help(k)}</nav></li>`).join('')}</ol>`).join('')}
    <h3>Controls</h3><table class="gm-k"><thead><tr><th scope="col">Action</th><th scope="col">Computer</th><th scope="col">Phone or tablet</th></tr></thead><tbody>${KEYS.map(([a, k, t]) => `<tr><th scope="row">${a}</th><td>${k}</td><td>${t}</td></tr>`).join('')}</tbody></table><p class="gm-m">${MORE}</p>
    <h3>Good to know</h3><ul class="gm-n"><li>Difficulty Easy, Normal or Hard. The storm clock of the story runs 45, 30 or 21 minutes.</li><li>Graphics Low, Medium or High. Low suits an older laptop.</li><li>Install the game from its start page, and it also plays without internet.</li><li>Saved games and stars stay in the browser where you play.</li><li>The rig Orion-7 and its story are invented. On board, follow the permit to work and the procedures of your vessel.</li></ul>
    <div class="gm-b">${play}<a class="gm-s" href="${window.ETO_BUNDLE ? '' : 'index.html'}#simulators">Practise in the simulators</a></div></div>`;
  ETO.page({
    title: 'Dead Rig', icon: '🎮', accent: '#b45309', one: true,
    subtitle: 'An offshore survival game for ETOs. You are alone on a jack-up without power, and a storm is coming.',
    refs: ['Game', '6 chapters', '14 levels'],
    onId: id => { const m = /^l(\d+)$/.exec(id || ''); if (m) setTimeout(() => { const e = document.getElementById('gm-' + id); if (e) { e.scrollIntoView({ block: 'center', behavior: 'instant' }); e.focus({ preventScroll: true }); } }, 60); },
    calcs: [{ id: 'game', icon: '🎮', title: 'About the game', noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html() }) }]
  });
})();
