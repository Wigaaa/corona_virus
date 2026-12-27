/* UPS and battery simulator. Calculation: assets/upscore.js. 3D scene: assets/upsrig.js. Frame: assets/simshell.js. */
(function () {
  const { heading: H, stepList: L, table: tbl, pageLink: A, sourceList } = ETO.ui, E = ETO.UpsCore, RG = ETO.UpsRig, SH = ETO.SimShell, F = E.F, C = E.C;
  const X = (u, t) => `<a href="${u}" target="_blank" rel="noopener noreferrer">${t}</a>`, OL = a => `<ol class="steps">${a.map(x => `<li>${x}</li>`).join('')}</ol>`, TB = (h, r) => `<div class="v3-tb">${tbl(h, r)}</div>`;
  const SRC = { man: 'https://docs.rs-online.com/6345/A700000014717813.pdf', mbp: 'https://docs.rs-online.com/f795/A700000016094493.pdf', bro: 'https://docs.rs-online.com/409c/A700000009049673.pdf', run: 'https://www.eaton.com/mx/en-us/skuPage.9PX8K.html', ebm: 'https://www.eaton.com/my/en-us/skuPage.9PXEBM240.html', pan: 'https://hallaweb.jlab.org/tech/Detectors/public_html/manuals/data_sheets-manuals/O-R/P/panasonic/Panasonic_VRLA_Overview.pdf', csb: 'https://csb-battery.com/wp-content/uploads/2026/03/CSB-Datasheet-HR1234W-01312026.pdf', flu: 'https://www.fluke.com/en-gb/learn/blog/energy-efficiency/recommended-battery-tests' };
  const pn = p => (E.PT[p] || [p])[0], KN = { esc: 'ESC', up: '▲', dn: '▼', ok: '↵', pw: '⏻' };

  // ---------- lessons: t title, d text, g what must be set (the yellow ring shows the next thing), ok = extra condition, nx = Next button, v = view, w = panel on the phone ----------
  const mi = M => `<b>${M.left0()} min</b>`, rd = M => { const d = M.read(); return `<b>${d.tx} V</b>`; }, OFFM = { t: 'Cut the mains', d: 'Press “Blackout”.', g: { um: 0 }, v: 'home' }, ONM = { t: 'Mains back', d: 'Press “Mains on”.', g: { um: 1 } }, bk = M => 'B' + M.bad1, nb = M => 'B' + (M.bad1 % 10 === 0 ? M.bad1 - 1 : M.bad1 + 1), rw = M => (M.bad1 > 10 ? 'B' : 'A');
  const LES = {
    look: { t: 'What a UPS does all day', s: [
      { t: 'The green lamp', d: '<b>Online mode.</b> Mains → rectifier → inverter → consumers. The inverter always works, not only at a blackout.', nx: 1, v: 'ups' },
      { t: 'Read the load', d: 'Press ↵ for the menu, ↵ again for Measurements.', g: { scr: 'Measurements' }, v: 'ups' },
      { t: 'Turn the pages', d: 'Press ▼ until you see the battery.', g: { page: 3 } },
      { t: 'Remember this', d: M => `${mi(M)} with 3.6 kW. <b>273 V</b> on the charger: 20 blocks of 12 V in one row.`, nx: 1 },
      OFFM,
      { t: 'Did you see a break?', d: 'No. <b>0 ms.</b> The inverter only takes its power from another side. Orange lamp, one beep every 10 seconds.', nx: 1, v: 'home' }, ONM,
      { t: 'Green again', d: 'The battery is charging now. It needs hours, not minutes.', nx: 1 }], end: 'Green = protected. Orange battery = on battery. Orange bypass = not protected. Red = fault.' },
    time: { t: 'Less load, more minutes', s: [
      { t: 'Look at the minutes', d: M => `${M.watt() / 1000} kW: ${mi(M)}.`, nx: 1, v: 'ups' },
      { t: 'Somebody plugs a heater in', d: 'Switch on Q5, the heater of 2 kW.', g: { ld: { e: 1 } }, v: 'brd' },
      { t: 'What does it cost?', d: M => `Only ${mi(M)} left. A small battery gives much less when you take much at once.`, nx: 1, v: 'ups' },
      { t: 'Heater off', d: 'It has no place on a UPS.', g: { ld: { e: 0 } }, v: 'brd' }, OFFM,
      { t: 'Let the time run', d: 'Press “Time ×20” and wait for the warning “Battery low”.', g: { x: 20 }, ok: M => M.soc() < 0.2, v: 'ups' },
      { t: 'Time ×1', d: 'A beep every 3 seconds: under 20 %.', g: { x: 1 } },
      { t: 'Save minutes', d: M => `${mi(M)} left. Switch off what the bridge does not need: Q4, CCTV and office.`, g: { ld: { d: 0 } }, v: 'brd' },
      { t: 'Better', d: M => `Now ${mi(M)}. On board a list tells which consumers go first.`, nx: 1, v: 'ups' }, ONM], end: 'Double load is not half the time, but about one third.' },
    over: { t: 'Overload', s: [
      { t: 'Too much', d: 'Switch on heater and kettle, Q5 and Q6.', g: { ld: { e: 1, f: 1 } }, v: 'brd' },
      { t: 'Red lamp and a long beep', d: M => `<b>${Math.round(M.pct() * 100)} %.</b> Now a clock runs: at 110 to 125 % the UPS holds it for 1 minute.`, ok: M => M.seen.ob, g: {}, v: 'ups' },
      { t: 'Bypass', d: 'The mains carries the load alone. Everything works, but a blackout now means <b>dark</b>.', nx: 1 },
      { t: 'Kettle off', d: 'Q6.', g: { ld: { f: 0 } }, v: 'brd' },
      { t: 'It goes back by itself', d: 'After 5 seconds. But three times in 20 minutes and it stays in bypass.', ok: M => M.mode === 'on', g: {}, v: 'ups' },
      { t: 'Heater off too', d: 'Q5.', g: { ld: { e: 0 } }, v: 'brd' }], end: '102 % 2 min, 110 % 1 min, 125 % 10 s, 150 % half a second. Then bypass.' },
    test: { t: 'Battery test', s: [
      { t: 'When?', d: 'Battery full, green lamp, no alarm. Tell the bridge first.', nx: 1, v: 'ups' },
      { t: 'Menu, Control, Start battery test', d: 'Follow the yellow ring.', g: { run: 1 } },
      { t: '25 seconds on battery', d: 'The consumers stay on. The UPS looks how far the voltage falls.', ok: M => M.seen.test, g: {} },
      { t: 'Passed', d: 'Write the date and the load in the log. With almost no load the test says nothing.', nx: 1 },
      { t: 'What it does not see', d: 'One dead cell in one of 120. For this you measure block by block, once a year.', nx: 1 }], end: 'Test under real load, battery full. Failed = “Battery fault”, red lamp.' },
    start: { t: 'Switch off and on', s: [
      { t: 'Off', d: 'Press ⏻ once.', g: { on: 0 }, v: 'ups' },
      { t: 'Standby', d: 'The consumers are still on: the UPS lets the raw mains through. <b>Powered, but not protected.</b>', nx: 1, v: 'home' },
      { t: 'On', d: 'Hold ⏻ for 3 seconds.', g: { on: 1 }, v: 'ups' },
      { t: 'Wait for green', d: '“UPS starting…”', ok: M => M.mode === 'on', g: {} }], end: 'Before you leave: green lamp? It is the only one that says “protected”.' },
    out: { t: 'Take the UPS out, nothing goes dark', s: [
      { t: 'The box above the UPS', d: 'The <b>manual bypass box</b>. It can lead the mains around the UPS. The order of the steps is everything.', nx: 1, v: 'mbp' },
      { t: '1. Go to Bypass', d: 'On the UPS: menu, Control, Go to Bypass.', g: { by: 1 }, v: 'ups' },
      { t: '2. Orange bypass lamp?', d: 'Only now is the switch allowed. Turn it to <b>BYPASS</b>.', g: { by: 1, rot: 1 }, v: 'mbp' },
      { t: 'Red light', d: 'The consumers now hang directly on the mains. The switch makes the new contact before it opens the old one.', nx: 1 },
      { t: '3. Normal AC to O', d: 'This cuts the supply of the UPS.', g: { rot: 1, qn: 0 } },
      { t: '4. Wait 30 seconds', d: 'Until the display goes out.', ok: M => !M.dis, g: {}, v: 'ups' },
      { t: '5. Battery plug out', d: 'At the back.', g: { qn: 0, bp: 0 }, v: 'rear' },
      { t: '6. Test for no voltage', d: 'V~ on the terminals of the UPS.', g: { qn: 0, pt: 'ups', rg: 0 } },
      { t: '7. Take it out', d: 'Lock the switch in O, wires off, then pull. 19 kg, two persons.', g: { qn: 0, out: 1 }, v: 'home' },
      { t: 'Nobody noticed', d: 'All lamps of the consumers are on. But now: no blackout, please.', nx: 1 }], end: 'Bypass on the UPS first, then the switch, then the supply. Never another order.' },
    back: { t: 'Put it back in', st: 'out', s: [
      { t: 'New fan, clean, ready', d: 'Normal AC is still O. Push the UPS in.', g: { out: 0 }, v: 'home' },
      { t: 'Battery plug in', d: 'Quick and firm. A small spark is normal.', g: { bp: 1 }, v: 'rear' },
      { t: 'Normal AC to I', d: 'The display lights up.', g: { qn: 1 }, v: 'mbp' },
      { t: 'Start', d: 'Hold ⏻ for 3 seconds.', g: { on: 1 }, ok: M => M.mode === 'on', v: 'ups' },
      { t: 'Go to Bypass', d: 'Menu, Control.', g: { by: 1 } },
      { t: 'Green light on the box?', d: 'It says: the UPS gives voltage. Without green light the consumers go dark in the next step.', nx: 1, v: 'mbp', ok: M => M.green() },
      { t: 'Switch to UPS', d: 'Red light off.', g: { rot: 0 } },
      { t: 'Go back normal', d: 'Menu, Control.', g: { by: 0 }, v: 'ups' },
      { t: 'Green lamp', d: 'Protected again. Now start a battery test when the battery is full.', nx: 1, v: 'home' }], end: 'Green light on the box, then the switch. Green lamp on the UPS, then go home.' },
    trap: { t: 'The mistake that makes it dark', st: 'byp', s: [
      { t: 'The UPS is off, the box is on BYPASS', d: 'Do it wrong once, only here.', nx: 1, v: 'mbp' },
      { t: 'Turn the switch to UPS', d: 'The green light is off. Turn it anyway.', g: { rot: 0 }, wr: 1, ok: M => M.dk },
      { t: 'Dark', d: 'Radar, automation, radio: all restart. This takes minutes.', nx: 1, v: 'home' },
      { t: 'Back to BYPASS', d: 'Quick.', g: { rot: 1 }, v: 'mbp' },
      { t: 'Remember', d: 'Green light first. And never turn it while the UPS is in online mode: inverter and mains would work against each other.', nx: 1 }], end: 'No green light, no switching.' },
    supply: { t: 'On battery, but the ship has power', f: 'brk', s: [
      { t: 'It beeps', d: M => `Orange battery lamp, ${mi(M)} left. So the UPS gets no good mains.`, nx: 1, v: 'ups' },
      { t: 'The board', d: 'V~ on BOARD.', g: { pt: 'mains', rg: 0 }, v: 'brd' },
      { t: 'Behind the breaker', d: M => (M.pt0 === 'mains' ? `${rd(M)}, good. ` : '') + 'Now TO BYPASS BOX.', g: { pt: 'box', rg: 0 } },
      { t: 'Found', d: 'Nothing. Between them is only Q0. Ask why it is off, then switch it on.', g: { q0: 1 } },
      { t: 'Green', d: 'Mains voltage outside 176 to 276 V does the same: battery mode with all breakers on.', nx: 1, v: 'ups' }], end: 'Measure from the board to the UPS, one point after the other.' },
    nobat: { t: '“No battery”', f: 'fuse', s: [
      { t: 'Red lamp, long beep', d: 'ESC makes it quiet. The fault stays.', g: { sil: 1 }, v: 'ups' },
      { t: 'At the back', d: 'The free socket of the battery module is good for measuring. V⎓!', g: { pt: 'bat', rg: 1 }, v: 'rear' },
      { t: 'Nothing', d: M => `${rd(M)}. It should be more than 240 V. The plug is in, so look inside.`, nx: 1 },
      { t: 'Plug out', d: 'Allowed, because the UPS is not in battery mode.', g: { bp: 0 } },
      { t: 'Packs out', d: 'On a table of the same height. Heavy: two persons.', g: { pin: 0 }, v: 'pack' },
      { t: 'Pack A', d: 'First plus to last minus.', g: { pt: 'PA', rg: 1 } },
      { t: 'The battery is good', d: M => `${rd(M)} for ten blocks. So the fuse in the module is open. Look for the reason: short circuit, wrong plug?`, nx: 1 },
      { t: 'New fuse', d: 'Same type: 63 A.', g: { bf: 1 } },
      { t: 'Close up', d: 'Packs in, plug in.', g: { pin: 1, bp: 1 }, v: 'rear' },
      { t: 'Quiet', d: 'Green lamp. Charge, then test.', nx: 1, v: 'ups' }], end: 'Plug, fuse, packs: in this order.' },
    block: { t: 'Find the weak block', f: 'weak', s: [
      { t: '“Battery fault”', d: 'The battery test has failed. Which of the 20 blocks is it?', nx: 1, v: 'ups' },
      { t: 'Packs on the table', d: 'Battery plug out, then the packs.', g: { bp: 0, pin: 0 }, v: 'pack' },
      { t: M => `Block ${M.bad1} without load`, d: 'V⎓. Tap the block.', g: M => ({ pt: bk(M), rg: 1 }) },
      { t: 'And its neighbour', d: M => (M.pt0 === bk(M) ? `${rd(M)}. ` : '') + `Block ${nb(M).slice(1)}.`, g: M => ({ pt: nb(M), rg: 1 }) },
      { t: 'Both look good', d: M => `${rd(M)} too. Without load even a dead block can show 13 V.`, nx: 1 },
      { t: 'Give it load', d: M => `Resistor on pack ${rw(M)}: about 30 A, like the UPS at full load.`, g: M => ({ rl: rw(M) }) },
      { t: 'The neighbour', d: 'Holds about 12 V.', g: M => ({ rl: rw(M), pt: nb(M), rg: 1 }) },
      { t: M => `Block ${M.bad1}`, d: 'Now look at this one.', g: M => ({ rl: rw(M), pt: bk(M), rg: 1 }) },
      { t: 'Here it is', d: M => `${rd(M)}. It falls and falls. All blocks are in one row, so one weak block stops them all.`, nx: 1 },
      { t: 'Resistor off', d: 'One minute is enough.', g: { rl: '' } }], end: 'Measure blocks under load. More than 20 % more inner resistance than when new is a bad sign.' },
    fresh: { t: 'Change the battery', f: 'old', s: [
      { t: 'How old is it?', d: 'The maker says: change at least every 4 years. In a hot room earlier.', nx: 1, v: 'ups' },
      { t: 'No battery now', d: 'Tell the bridge: during this work a blackout means dark. Then plug out, packs out.', g: { bp: 0, pin: 0 }, v: 'pack' },
      { t: '20 new blocks', d: 'Same type, same number, all together. Never mix old and new.', g: { nw: 1 } },
      { t: 'Close up', d: 'Packs in, plug in.', g: { pin: 1, bp: 1 }, v: 'rear' },
      { t: 'Charge for 48 hours', d: 'Press “Wait 48 h”.', g: { ch: 1 }, v: 'ups' },
      { t: 'Battery test', d: 'Menu, Control, Start battery test.', g: { run: 1 }, ok: M => M.seen.test === 'ok' },
      { t: 'Good', d: M => `${mi(M)} again. Write the date on the box. Old blocks go ashore: lead and acid.`, nx: 1 }], end: 'All together, 48 h charging, then the test.' },
    hot: { t: 'Too hot', f: 'dust', s: [
      { t: 'A beep every 3 seconds', d: '“Overtemperature”. If it gets 10 °C hotter, the UPS goes to bypass.', nx: 1, v: 'ups' },
      { t: 'Do both fans turn?', d: 'Look at the back.', nx: 1, v: 'rear' },
      { t: 'Yes. Then the way of the air', d: 'The air comes in at the front. Clean it.', g: { cl: 1 }, v: 'ups' },
      { t: 'Let it cool', d: '“Time ×20”.', g: { x: 20 }, ok: M => !M.hot },
      { t: 'Quiet', d: 'Time ×1. Heat also kills the battery: 10 °C more is about half its life.', g: { x: 1 } }], end: 'Free vents, turning fans, cool room.' }
  }, LK = Object.keys(LES), LEARN = { old: 'fresh', weak: 'block', short: 'block', fuse: 'nobat', plug: 'nobat', brk: 'supply', low: 'supply', bypm: 'start', rpo: 'start', dust: 'hot', fan: 'hot', mbp: 'back', over: 'over', good: 'test' };
  const CLS = { bat: ['old', 'weak', 'short', 'fuse', 'plug'], run: ['brk', 'low', 'mbp', 'bypm'], dev: ['rpo', 'dust', 'fan', 'over', 'good'] };
  const VW = [['home', 'Work place'], ['ups', 'Display of the UPS'], ['mbp', 'Bypass box'], ['brd', 'Distribution board'], ['rear', 'Behind the rack'], ['pack', 'Battery on the table'], ['met', 'Multimeter'], ['zoom', 'Close to the tips'], ['rack', 'Everything']], TAB = [['ups', 'UPS'], ['pow', 'Power'], ['box', 'Bypass'], ['bat', 'Battery']];
  const O = { key: 'ups', pic: 'upssim', head: 'Blackout in 3, 2, 1. Does your UPS hold?', text: 'Work on a real 8 kVA UPS: blackout, overload, battery test. Take it out over the bypass box and nothing goes dark. Find the weak one of 20 battery blocks.', pk: ['Lesson', 'Practice'], learn: LK.map(k => [k, LES[k].t]), free: [['', 'Any hidden fault'], ['bat', 'Battery'], ['run', 'Supply and bypass'], ['dev', 'UPS and load'], ['free', 'No fault, only try']], md: { learn: `${LK.length} short lessons`, free: `${Object.keys(F).length} hidden problems, with help`, test: 'One problem, 100 points' }, views: VW, panes: [['me', 'Controls'], ['nb', 'Notes']],
    side: `<div class="lp-me"><div class="lp-tl" role="group" aria-label="Controls">${TAB.map(([k, t]) => `<button type="button" data-g="tab:${k}">${t}</button>`).join('')}</div><canvas class="lp-lc" role="img" aria-label="Display of the UPS"></canvas><div class="lp-ky"></div></div><div class="lp-nb"><h4>My readings</h4><div class="lp-ls"></div><div class="lp-an"></div></div>`,
    inst: '<div class="lp-pr"><select data-p2="p" aria-label="Measure at"></select><button type="button" data-k="m0" aria-label="AC volts">V~</button><button type="button" data-k="m1" aria-label="DC volts">V⎓</button><output aria-label="Multimeter">0.0 V</output></div>',
    ct: '<div class="lp-ct"><button type="button" data-k="blk"></button><button type="button" data-k="fast"></button><button type="button" data-k="turn"></button></div>' };

  function sim(root) {
    let M = null, T = null, S = null, T0 = '', cv = null; const U = RG.U, $ = q => root.querySelector(q), les = () => S && S.mode === 'learn' ? LES[S.ls] : null, view = () => $('.sy-vw').value, G = s => (typeof s.g === 'function' ? s.g(M) : s.g), tx = q => (typeof q === 'function' ? q(M, T) : q);
    const pick = a => { const b = a.filter(k => k !== T0); return T0 = (b.length ? b : a)[Math.floor(Math.random() * (b.length || a.length))]; }, see = v => { if (v && view() !== v) S.go(v); else if (S) S.look(); if (M && v === 'rear') M.seen.rear = 1; if (M && v === 'mbp') M.seen.mbp = 1; };
    const h = { U,
      start(m, v) { const l = m === 'learn' ? LES[v] : null, f = l ? l.f || '' : v === 'free' && m !== 'test' ? '' : pick(m === 'test' || !CLS[v] ? Object.keys(F) : CLS[v]); M = E({ fault: f, s: l ? l.st : '' }); T = { i: 0, f, bad: 0, st: 0, tab: 'ups', hc: 0, v: v || '' }; return l ? l.s[0].v || 'home' : 'home'; },
      model: () => ({ id: 'simups', title: 'UPS with battery module, bypass box and distribution board', alt: '3D work place: open rack with a small distribution board, a manual bypass box, a UPS with blue display and a battery module, beside it a table with a multimeter and the opened battery packs', build: RG.build, motion: { start: Object.assign({}, RG.S0), speed: {}, turn: () => 0 } }),
      box: v => RG.BOX(v, M.pt0, M.pin),
      picks: () => { const v = view(), u = (id, p, r) => ({ id, p: p.map(q => q * U), r: r * U }), mid = p => { const [a, b] = RG.at(p); return a.map((q, i) => (q + b[i]) / 2); }, Z = M.out ? 330 : 0; if (v === 'rear') return ['ups', 'bat'].map(p => u('p:' + p, mid(p), p === 'bat' ? 22 : 16)).concat([u('bp', M.bp ? [54, 19, -390] : [54, -130, -480], 26), u('rpo', [77, 104, -358], 12), u('fans', [146, 65, -356], 50), u('fans', [-64, 65, -356], 50)]);
        const a = []; if (v !== 'pack') { a.push(u('rot', [RG.ROT[0], RG.ROT[1], 420], 22), u('qn', [RG.QN[0], RG.QN[1], 420], 20), u('q0', [RG.QX.q0, RG.PY, 366], 18)); E.LD.forEach(([k]) => a.push(u('l' + k, [RG.QX[k], RG.PY, 366], 12))); ['mains', 'box', 'out'].forEach(p => a.push(u('p:' + p, mid(p), 14))); Object.keys(KN).forEach((k, i) => a.push(u(k, [RG.KX[i], RG.KY, 351 + Z], 8.4))); a.push(u('lcd', [0, 68, 351 + Z], 32), u('cl', [146, 65, 348 + Z], 50), u('cl', [-146, 65, 348 + Z], 50), u('ins', [398, 82, 200], 60)); }
        if (!M.pin) for (let i = 1; i < 21; i++) { const [p, q] = RG.at('B' + i); a.push(u('p:B' + i, [p[0] + 18, p[1] - 8, (p[2] + q[2]) / 2], 30)); } return a; },
      name: k => { const i = k.indexOf(':'); return i > 0 ? pn(k.slice(i + 1)) : { rot: 'Manual bypass switch', qn: 'Normal AC switch', q0: 'Breaker Q0, mains to the bypass box', lcd: 'Display', ins: 'Multimeter', bp: 'Battery plug', rpo: 'RPO plug, remote power off', fans: 'Fan', cl: 'Front, air intake', esc: 'ESC', up: 'Up', dn: 'Down', ok: 'Enter', pw: 'On / off: hold 3 s to start' }[k] || (E.LD.find(q => 'l' + q[0] === k) || [0, k])[1]; },
      live(s) { const d = T.d || M.read(), p = M.pt0; Object.assign(s, { st: p ? (E.place(p) === 'rear' ? 'rear' : 'rack') : view() === 'rear' ? 'rear' : 'rack', pt: p, kn: RG.KN[M.rg], dsp: { tx: d.tx, u: d.u, md: M.rg ? '⎓' : '~', hz: d.hz ? '50.0' : '' }, um: M.um, ul: M.vload(), q0: M.q0, qn: M.qn, rt: M.rot, lr: M.red(), lg: M.green(), ld: M.ld, dis: M.dis, fan: M.fan, dirt: M.dirt, rpo: M.rpo, bp: M.bp, pin: M.pin, out: M.out, rl: M.rl, irl: M.irl(), nw: M.seen.new ? 1 : 0, led: M.led(), lcd: M.lcd() }); },
      step(dt) { M.step(dt); T.bp = M.beep(); ev(); T.d = M.read(); note(dt); adv(); },
      sound: () => ({ id: M, v: { m: ['mot', M.dis ? (M.fan ? 0.07 : 0.045) + (M.T > 45 ? 0.03 : 0) : 0, 0.5], b: ['tone', T.bp ? 0.1 : 0, 2400] }, e: { l: [JSON.stringify(M.ld) + M.q0, 'cb', 'cb'], r: [M.rot + '' + M.qn, 'sw', 'sw'], o: [/^(bat|byp)$/.test(M.mode) || M.run ? 1 : 0, 'rel', 'rel'], p: [M.pt0 + M.rg, 'tap', 'tap'], b: [M.bp + '' + M.pin + M.out + M.bf + M.rpo, 'step', 'step'], s: [M.rl, 'sw', 'rel'], k: [M.scr.p + M.scr.i + (M.pk ? 1 : 0), 'tap', 'tap'], u: [M.um, 'con', 'cof'] } }),
      paint, down, up: () => { if (M) M.keyUp(); T.dn = ''; root.querySelectorAll('.dn').forEach(b => b.classList.remove('dn')); ev(); }, size: paint, click
    };
    // ---- what must be done for a goal, first thing first ----
    const menu = i => { const s = M.scr; if (s.p === 'home') return ['ok']; if (s.p === 'menu') return [s.i === 1 ? 'ok' : s.i > 3 ? 'up' : s.i ? 'up' : 'dn']; if (s.p === 'Control') return [s.i === i ? 'ok' : s.i > i ? 'up' : 'dn']; return ['esc']; };
    function todo(g) {
      if (!g) return []; if (g.um !== undefined && (M.um > 100 ? 1 : 0) !== g.um) return ['blk']; if (g.x && M.x !== g.x) return ['fast']; if (g.sil && !M.sil) return ['esc']; if (g.scr && M.scr.p !== g.scr) return M.scr.p === 'home' ? ['ok'] : M.scr.p === 'menu' ? [M.scr.i ? 'up' : 'ok'] : ['esc']; if (g.page !== undefined && !(M.scr.p === 'Measurements' && M.scr.i === g.page)) return M.scr.p === 'Measurements' ? ['dn'] : M.scr.p === 'home' ? ['ok'] : M.scr.p === 'menu' ? [M.scr.i ? 'up' : 'ok'] : ['esc'];
      if (g.ld) for (const k of Object.keys(g.ld)) if (M.ld[k] !== g.ld[k]) return ['l' + k]; if (g.q0 !== undefined && M.q0 !== g.q0) return ['q0']; if (g.on !== undefined && M.on !== g.on) return ['pw'];
      if (g.by !== undefined && (M.by ? 1 : 0) !== g.by) return !M.dis || M.st ? ['wait'] : menu(0); if (g.rot !== undefined && M.rot !== g.rot) return ['rot']; if (g.out === 0 && M.out) return M.qn ? ['qn'] : ['pull']; if (g.qn !== undefined && M.qn !== g.qn) return ['qn'];
      if (g.rl !== undefined && M.rl !== g.rl) return [g.rl ? 'r' + g.rl : 'r' + M.rl]; if (g.bp === 0 && M.bp) return ['bp']; if (g.pin === 0 && M.pin) return ['pin']; if (g.bf && !M.bf) return ['bf']; if (g.nw && !M.seen.new) return ['nw']; if (g.pin === 1 && !M.pin) return ['pin']; if (g.bp === 1 && !M.bp) return ['bp']; if (g.ch && !M.seen.ch) return ['ch']; if (g.cl && !M.seen.cl) return ['cl'];
      if (g.pt) { if (M.pt0 !== g.pt) return ['p:' + g.pt]; if (M.rg !== g.rg) return ['m' + g.rg]; } if (g.out === 1 && !M.out) return M.dis ? ['wait'] : M.bp ? ['bp'] : ['pull']; if (g.run && !M.run && !M.seen.test) return menu(1); return [];
    }
    function adv() { const l = les(), st = l && l.s[T.i]; if (!st || st.nx) return; const g = G(st); if ((!todo(g).length || (st.wr && st.ok(M, T))) && (!st.ok || st.ok(M, T)) && (!g || !g.pt || T.lg === T.sk)) { T.i++; T.st = 0; T.lg = ''; ent(l); } }
    function ent(l) { const s = l && l.s[T.i]; if (!s || !S) return; if (s.v) see(s.v); if (!S.wide() && s.w) S.pane(s.w); T.pk = ''; }
    // a reading that stands still for a moment goes to the notes
    function note(dt) { const d = T.d, k = [M.pt0, M.rg, M.rl, M.mode, M.um, M.q0].join(); if (k !== T.sk) { T.sk = k; T.st = 0; T.lg = ''; return; } T.st += dt; if (!d.id && T.st > (M.rl ? 1.4 : 0.6) && T.lg !== k) { T.lg = k; M.note(); } }
    function ev() { while (M.ev.length) { const [k, t] = M.ev.shift(); if (k === 'dark') S.bang(); S.say(k === 'info' ? 'info' : k === 'good' ? 'good' : 'bad', t); } }
    function down(k) { if (!M || S.over) return; T.dn = k; root.querySelectorAll(`[data-k="${k}"]`).forEach(b => b.classList.add('dn')); act(k); T.d = M.read(); ev(); adv(); paint(); }
    const tab = t => { T.tab = t; };
    function act(k) {
      if (k === 'lcd') { tab('ups'); see(view() === 'ups' ? 'home' : 'ups'); } else if (k === 'ins') see(view() === 'met' ? 'home' : 'met'); else if (k === 'fans') { M.seen.rear = 1; S.say('info', 'A fan. Look: do both turn?'); } else if (KN[k]) { tab('ups'); M.key(k); }
      else if (k === 'blk') M.black(M.um > 100 ? 1 : 0); else if (k === 'fast') M.x = M.x === 1 ? 20 : 1; else if (k === 'turn') see(view() === 'rear' ? 'home' : 'rear'); else if (k === 'q0') { tab('pow'); M.brk(); } else if (/^l[a-f]$/.test(k)) { tab('pow'); M.load(k[1]); } else if (k === 'rot') { tab('box'); M.rotary(); } else if (k === 'qn') { tab('box'); M.norm(); }
      else if (k === 'pull') { tab('box'); if (M.pull()) see('home'); } else if (k === 'cl') { tab('box'); M.clean(); } else if (k === 'rpo') { tab('box'); see('rear'); M.rpoIn(); } else if (k === 'bp') { tab('bat'); see('rear'); M.plug(); } else if (k === 'pin') { tab('bat'); if (M.packs()) see(M.pin ? 'home' : 'pack'); } else if (k === 'bf') M.fuse(); else if (k === 'nw') M.fresh(); else if (k === 'ch') M.wait(); else if (/^r[AB]$/.test(k)) { M.res(k[1]); }
      else if (/^m[01]$/.test(k)) M.rg = +k[1]; else if (k.slice(0, 2) === 'p:') { const p = k.slice(2); M.at(p); if (M.pt0 === p && p) { const pl = E.place(p); if (pl === 'rear' && view() !== 'zoom') see('rear'); else if (pl === 'tab' && view() !== 'zoom') see('pack'); else if (pl === 'rack' && /^(rear|pack|ups|mbp)$/.test(view())) see('brd'); else if (view() === 'zoom') S.look(); } }
    }
    function click(d) { const g = d.g || ''; if (g === 'next') { const st = les().s[T.i]; if (st.ok && !st.ok(M, T)) { S.say('info', 'Wait a moment.'); return; } T.i++; T.st = 0; ent(les()); } else if (g === 'free') { S.begin('free', ''); return; } else if (g.slice(0, 4) === 'tab:') tab(g.slice(4)); else if (g.slice(0, 4) === 'grp:') T.grp = T.grp === g.slice(4) ? '' : g.slice(4); else if (g.slice(0, 4) === 'ans:') answer(g.slice(4)); else if (d.x === 'help') { if (S.mode === 'test') { finish(1); return; } T.helped = 1; S.say('info', hint()); } paint(); }
    const JOB = { bat: 'Read the display. Measure V⎓ at the battery plug. Then plug out, packs on the table, and measure the blocks without and with the resistor.', run: 'Which lamp burns on the UPS and on the bypass box? Measure V~ on the board: BOARD, TO BYPASS BOX, CONSUMERS.', dev: 'Read the display and the load. Look at the front, and behind the rack: fans and plugs.' };
    function hint() { if (!T.f) return 'Press “Blackout”, switch consumers on, or open the menu with ↵.'; const w = M.miss(); return T.hc++ && w.length ? `Still missing: ${w[0]}.` : JOB[Object.keys(CLS).find(k => CLS[k].includes(T.f))]; }
    function answer(a) { if (!T.f || S.over) return; if (a === T.f) { finish(); return; } T.bad++; const n = Object.values(E.ANS).find(g => g.a[a]).a[a]; S.say('bad', `No. What you found does not show “${n}”.${S.mode === 'free' ? ' ' + hint() : ''}`); if (S.mode === 'test' && T.bad > 2) finish(); }
    function finish(up) {
      S.over = true; const q = F[T.f], w = up ? [] : M.miss(), lf = up ? [] : M.left(), n = k => (M.bad.includes(k) ? 1 : 0), cut = up ? [] : [[T.bad, 20, 'Wrong answer'], [w.length ? 1 : 0, 15, `Not done: ${w.join('; ')}`], [M.nd ? 1 : 0, 35, 'The consumers went dark'], [n('par'), 25, 'Bypass box switched while the UPS was in online or battery mode'], [n('arc'), 25, 'Battery plug pulled under load'], [n('live'), 20, 'UPS moved with live terminals'], [lf.length ? 1 : 0, 10, `Not put back: ${lf.join('; ')}`], [T.helped ? 1 : 0, 20, 'Help used']].filter(c => c[0]).map(([k, p, t]) => [t, k > 1 ? `${k} times` : '', -k * p]), sum = up ? 0 : Math.max(0, 100 + cut.reduce((a, c) => a + c[2], 0)), nm = E.ANS[q.g].a[T.f]; if (S.mode === 'test' && !up) S.best('upsbest', sum);
      S.sheet(SH.result(sum, '', `<p><b>${nm}${T.f === 'weak' || T.f === 'short' ? `: block ${M.bad1}` : ''}.</b> ${q.why}</p>`, cut, `<button type="button" class="pri" data-m="${S.mode}">Next problem</button><button type="button" data-n="${LEARN[T.f]}">Learn more about it</button>`));
    }
    const over = () => { S.over = true; const l = les(), i = LK.indexOf(S.ls); S.sheet(`<h3>${l.t}: done</h3><p>${l.end}</p><div class="sy-bt">${i < LK.length - 1 ? `<button type="button" class="pri" data-n="${LK[i + 1]}">Next lesson</button>` : ''}<button type="button" data-g="free"${i < LK.length - 1 ? '' : ' class="pri"'}>Practice</button></div>`); };

    // ---- drawing ----
    const fill = (q, html, v) => { const e = $(q); if (e.dataset.h !== html) { e.dataset.h = html; e.innerHTML = html; } if (e.value !== v) e.value = v; };
    function lcd() { const c = $('.lp-lc'), y = T.tab === 'ups'; if (c.hidden === y) c.hidden = !y; if (!y) return; const w = c.clientWidth; if (!w) return; const d = M.lcd(), l = M.led(), r = Math.min(2, window.devicePixelRatio || 1) * w / 82, key = JSON.stringify([d, l, r]); if (cv === key) return; cv = key; c.width = Math.round(82 * r); c.height = Math.round(64 * r); const g = c.getContext('2d'), k = c.width / 82; g.fillStyle = '#1d1f21'; g.fillRect(0, 0, c.width, c.height); g.save(); g.translate(11 * k, k); RG.upsLed(g, k, l); g.restore(); g.save(); g.translate(0, 12 * k); RG.upsLcd(g, k, d); g.restore(); c.setAttribute('aria-label', `Display of the UPS: ${d.off ? 'off' : d.t || 'battery test'}`); }
    const kb = (k, x, s, on, dis, c) => `<button type="button" data-k="${k}" class="${on ? 'on ' : ''}${c || ''}" aria-pressed="${!!on}"${dis ? ' disabled' : ''}><b>${x}</b>${s ? `<small>${s}</small>` : ''}</button>`;
    function keys() {
      if (T.tab === 'ups') return `<div class="lp-k n5">${Object.entries(KN).map(([k, t]) => `<button type="button" data-k="${k}" class="dk${k === 'pw' ? ' pw' : ''}" aria-label="${{ esc: 'Escape', up: 'Up', dn: 'Down', ok: 'Enter', pw: 'On or off' }[k]}"><b>${t}</b></button>`).join('')}</div><p class="lp-n">↵ opens the menu and chooses. ESC goes back and stops the beep. Hold ⏻ for 3 s to start${M.pk ? `: <b>${Math.max(0, 3 - M.pt).toFixed(1)}</b>` : ''}.</p>`;
      if (T.tab === 'pow') return `<p class="lp-n">Load on the UPS <b>${(M.wups() / 1000).toFixed(1)} kW, ${Math.round(M.pct() * 100)} %</b></p><div class="lp-k n3">${E.LD.map(([k, n, w], i) => kb('l' + k, n.split(',')[0], `Q${i + 1}, ${w / 1000} kW`, M.ld[k])).join('')}</div><div class="lp-k n2">${kb('q0', 'Q0', M.q0 ? 'on, to the bypass box' : 'OFF', M.q0)}${kb('blk', M.um > 100 ? 'Blackout' : 'Mains on', M.um > 100 ? 'cut the mains' : 'end the blackout', M.um < 100, 0, 'wn')}</div>`;
      if (T.tab === 'box') return `<p class="lp-n">${M.rot ? 'Consumers hang on the <b>mains</b>.' : 'Consumers hang on the <b>UPS</b>.'} ${M.green() ? 'Green light on.' : '<b>Green light off!</b>'}</p><div class="lp-k n2">${kb('rot', M.rot ? 'BYPASS' : 'UPS', 'turn the switch', M.rot)}${kb('qn', 'Normal AC: ' + (M.qn ? 'I' : 'O'), 'supply of the UPS', M.qn)}</div><div class="lp-k n3">${kb('pull', M.out ? 'UPS in' : 'UPS out', M.out ? 'push it in' : 'pull it out', M.out)}${kb('cl', 'Clean front', 'vacuum')}${kb('rpo', 'RPO plug', 'at the back')}</div>`;
      return `<div class="lp-k n2">${kb('bp', M.bp ? 'Plug out' : 'Plug in', 'battery cable', !M.bp)}${kb('pin', M.pin ? 'Packs out' : 'Packs in', M.pin ? 'to the table' : 'into the module', !M.pin)}</div><div class="lp-k n2">${kb('rA', 'Pack A', 'resistor 4 Ω', M.rl === 'A', M.pin)}${kb('rB', 'Pack B', 'resistor 4 Ω', M.rl === 'B', M.pin)}</div><p class="lp-n">Resistor: <b>${M.irl().toFixed(0)} A</b></p><div class="lp-k n3">${kb('bf', 'New fuse', '63 A')}${kb('nw', 'New blocks', 'all 20', 0, M.pin)}${kb('ch', 'Wait 48 h', 'charge')}</div>`;
    }
    const rowE = q => q.k === 't' ? `<tr><td>Battery test<small>${(q.w / 1000).toFixed(1)} kW, 25 s</small></td><td>${q.ok ? 'passed' : 'failed'}</td></tr>` : q.k === 'r' ? `<tr><td>${q.ok ? 'On battery' : 'Until empty'}<small>${(q.w / 1000).toFixed(1)} kW</small></td><td>${q.min < 1 ? Math.round(q.min * 60) + ' s' : q.min.toFixed(1) + ' min'}</td></tr>` : `<tr><td>${pn(q.p)}<small>${q.dc ? 'V⎓' : 'V~'}${q.rl ? ', with resistor' : ''}</small></td><td>${q.tx} V</td></tr>`;
    function paint() {
      if (!M || !S) return; const l = les(), st = l && l.s[T.i], d = T.d = M.read(); if (l && !st && !S.over) { over(); return; }
      // yellow ring: the first thing that is missing; the panel with this thing opens
      const k9 = st ? todo(G(st)) : [], tabOf = k => KN[k] ? 'ups' : /^(q0|l[a-f])$/.test(k) ? 'pow' : /^(rot|qn|pull|cl|rpo)$/.test(k) ? 'box' : /^(bp|pin|r[AB]|bf|nw|ch)$/.test(k) ? 'bat' : '', mk = (k9[0] ? tabOf(k9[0]) + (KN[k9[0]] ? '' : k9[0]) : '') + T.i; if (st && T.pk !== mk) { T.pk = mk; const t = k9[0] && tabOf(k9[0]); if (t) T.tab = t; if (!S.wide() && k9[0] !== 'wait') { if (k9.length) S.pane(t && !/^(rot|qn|q0|l[a-f])$/.test(k9[0]) ? 'me' : '3d'); else if (!st.w) S.pane('3d'); } }
      lcd(); S.htm('.lp-ky', keys()); TAB.forEach(([k]) => { const b = $(`[data-g="tab:${k}"]`); S.cls(b, 'on', T.tab === k); b.setAttribute('aria-pressed', T.tab === k); });
      const ee = M.N.slice().reverse(); S.htm('.lp-ls', (ee.length ? `<table><tbody>${ee.slice(0, 40).map(rowE).join('')}</tbody></table>` : '<p class="lp-n">Every steady reading is written down here.</p>') + '<h4>When it was new</h4><table class="av-bk"><tbody><tr><td>Time with 3.6 kW</td><td>16 min</td></tr><tr><td>Battery, charging</td><td>273 V</td></tr><tr><td>One block, at rest</td><td>13.0 V</td></tr><tr><td>One block, resistor on</td><td>about 12 V</td></tr></tbody></table>');
      S.htm('.lp-an', l || !T.f ? '' : `<h4>Where is the problem?</h4><div class="lp-g">${Object.entries(E.ANS).map(([k, g]) => `<button type="button" data-g="grp:${k}"${T.grp === k ? ' class="on"' : ''} aria-expanded="${T.grp === k}">${g.t}</button>`).join('')}</div>${T.grp ? `<h4>What is it?</h4><div class="lp-a">${Object.entries(E.ANS[T.grp].a).map(([k, x]) => `<button type="button" data-g="ans:${k}">${x}</button>`).join('')}</div>` : ''}`);
      fill('[data-p2=p]', `<option value="">Measure at…</option>${M.pts().map(p => `<option value="${p}">${pn(p)}</option>`).join('')}`, M.pt0); [0, 1].forEach(i => { const b = $(`.lp-pr [data-k="m${i}"]`); S.cls(b, 'on', M.rg === i); b.setAttribute('aria-pressed', M.rg === i); }); S.htm('.lp-pr output', `${d.tx} V`);
      const w = (k, x, on) => { const b = $(`.lp-ct [data-k="${k}"]`); if (b.textContent !== x) b.textContent = x; S.cls(b, 'on', !!on); }; w('blk', M.um > 100 ? 'Blackout' : 'Mains on', M.um < 100); w('fast', M.x > 1 ? 'Time ×1' : 'Time ×20', M.x > 1); w('turn', view() === 'rear' ? 'To the front' : 'Behind the rack');
      S.hl(k9); S.cls($('[data-p2=p]'), 'hl', k9.some(k => k.slice(0, 2) === 'p:'));
      if (st) S.htm('.sy-msg', `<i>${T.i + 1}/${l.s.length}</i> <b>${tx(st.t)}${/[?!…]$/.test(tx(st.t)) ? '' : '.'}</b> <span>${tx(st.d)}</span>${!st.nx ? '' : st.ok && !st.ok(M, T) ? ' <i>Wait…</i>' : ' <button type="button" class="sx-nx" data-g="next">Next</button>'}`); else if (!l) S.htm('.sy-msg', T.f ? `<b>${F[T.f].say}</b> <span>Look, measure, then choose your answer under the notes.</span>` : '<b>Try what you like.</b> <span>This UPS is good. Blackout, overload, battery test, bypass box: nothing can break here.</span>');
      const md = { on: 'ONLINE', bat: 'ON BATTERY', byp: 'BYPASS', stby: 'STANDBY', dead: 'UPS OFF' }[M.mode], dk = M.vload() < 150; S.htm('.sf-st b', dk ? 'DARK' : M.rot ? 'MAINS DIRECT' : md); S.htm('.sf-st small', `${(M.watt() / 1000).toFixed(1)} kW${M.dis && M.mode !== 'dead' && M.has() ? `, battery ${Math.round(M.soc() * 100)} %` : ''}${M.x > 1 ? ', ×20' : ''}`); S.cls($('.sf-st'), 'al', dk || M.led().r);
    }
    root.addEventListener('change', e => { const q = e.target; if (!q.dataset.p2) return; q.blur(); if (!M || S.over) return; down('p:' + q.value); });
    $('.sy-vw').addEventListener('change', () => { if (M) { if (view() === 'rear') M.seen.rear = 1; if (view() === 'mbp') M.seen.mbp = 1; } });
    S = SH.shell(root, O, h); root.sim = { get M() { return M; }, get T() { return T; }, get S() { return S; }, get api() { return S.api; }, begin: S.begin, act: down, down, up: h.up, click, hint, answer, todo: g => todo(typeof g === 'function' ? g(M) : g), pane: S.pane, view: see, LES };
  }

  // ---------- the other sections ----------
  const Q = [], NOTE = '<p class="note"><b>For practice only.</b> On board: permit to work, tell the bridge, tests with a proven meter. A battery of 240 V DC is always live: insulated tools, gloves, no rings. The manual of your own UPS and bypass box governs.</p>', MAN = X(SRC.man, 'Eaton UPS manual'), MBP = X(SRC.mbp, 'Eaton bypass guide');
  Q.push(['sim', '🔋', 'Simulator', () => SH.mark(O), out => sim(out.querySelector('.sy'))]);
  Q.push(['use', '🕹️', 'How to use it', () => H('Three pictures') + L(['<b>3D:</b> tap the keys of the UPS, the switches, the breakers, the measuring points, the plug behind the rack, or a battery block on the table.', '<b>Controls:</b> UPS display and keys, power, bypass box, battery.', '<b>Notes:</b> your readings, the values from when it was new, and your answer.']) +
    H('Controls') + TB(['Control', 'Does'], [['ESC ▲ ▼ ↵', 'Menu of the UPS: measurements, control, logs. ESC also stops the beep'], ['⏻', 'Off: press. On: hold 3 seconds'], ['Blackout', 'Cuts the mains of the ship, and gives it back'], ['Time ×20', 'For long runs on battery and for cooling down'], ['Q0, Q1 to Q6', 'Breakers for the bypass box and for the consumers'], ['UPS / BYPASS', 'Switch of the bypass box'], ['Normal AC', 'Supply of the UPS, on the same box'], ['Packs out', 'Brings the 20 blocks to the table. First the plug'], ['Pack A, Pack B', 'Puts a resistor of 4 Ω on ten blocks, about 30 A'], ['Wait 48 h', 'Charges the battery'], ['V~, V⎓', 'Range of the multimeter. Mains: V~. Battery: V⎓']]) +
    H('Points') + TB(['What', 'Points'], [['Start with', '100'], ['The consumers went dark', '−35'], ['Bypass box switched in online or battery mode', '−25'], ['Battery plug pulled under load', '−25'], ['Wrong answer', '−20'], ['UPS moved with live terminals', '−20'], ['Help used', '−20'], ['Something important not checked', '−15'], ['Something not put back', '−10']]) + NOTE]);
  Q.push(['val', '📏', 'Values and faults', () => H('Lamps and beeps') + TB(['Lamp', 'Beep', 'Means'], [['Green', '–', '<b>Online.</b> Protected'], ['Orange, battery', 'Every 10 s', 'On battery'], ['Orange, battery', 'Every 3 s', 'Battery low, 20 %'], ['Orange, bypass', '–', 'Raw mains. <b>Not protected</b>'], ['Red', 'Does not stop', 'No battery, battery fault, overload'], ['Red', 'Every 3 s', 'Too hot']]) + `<p>From the ${MAN}.</p>` +
    H('Values of this UPS') + TB(['Measure', 'Good value', 'From'], [['Power', '8000 VA / 7200 W', MAN], ['Mains for normal work', '176 to 276 V', MAN], ['Mains for bypass', '−20 / +15 %: 184 to 264 V', MAN], ['Run time, half and full load', '16 and 5 min', `${X(SRC.run, 'product page')} (search result)`], ['Battery on the charger', '273 V, 13.65 V a block', `calculated from 2.275 V a cell, ${X(SRC.pan, 'Panasonic')}`], ['Block at rest, full', '12.8 to 13.2 V', X(SRC.pan, 'Panasonic')], ['Inner resistance of a block', 'about 20 mΩ', `${X(SRC.csb, 'CSB data sheet')} (search result)`], ['Battery fuse', '63 A', MAN], ['Change the battery', 'at least every 4 years', MAN]]) +
    H('Overload') + TB(['Load', 'Goes to bypass after'], [['102 to 110 %', '2 min'], ['110 to 125 %', '1 min'], ['125 to 150 %', '10 s'], ['Over 150 %', '0.5 s']]) + `<p>From the ${MAN}. It goes back by itself after at least 5 s. After three times in 20 minutes it stays in bypass.</p>` +
    H('Find it') + TB(['You see', 'Look for'], [['On battery, but the ship has power', 'Breaker before the UPS, mains voltage too low or too high'], ['“No battery”', 'Plug, fuse, links between the packs'], ['“Battery fault” after a test', 'One weak block, or all blocks old'], ['Run time much too short', 'Load has grown, battery old, not yet charged for 48 h'], ['One block warmer than the others', 'Dead cell in this row'], ['Goes to bypass again and again', 'Overload: heater, kettle, printer'], ['Stays in bypass', 'Somebody chose it, overload three times, too hot, UPS fault'], ['Beep every 3 s, mains good', 'Too hot: dust, fan, room'], ['Does not start', 'No mains, RPO plug missing'], ['UPS green, but consumers go dark at a blackout', 'Bypass box still on BYPASS'], ['Clicks once a month, test on the display', 'Nothing. The automatic battery test']]) +
    H('Is the block still good?') + L([`Capacity below <b>80 %</b>: change the battery (${X(SRC.flu, 'Fluke')}).`, `Inner resistance <b>20 %</b> above the first value: a warning (${X(SRC.flu, 'Fluke')}).`, 'Under load much lower than its neighbours: bad.', 'Swollen, wet or warm: out.', 'All blocks together, same type, same date.']) + NOTE]);
  Q.push(['byp', '🔀', 'Bypass box, step by step', () => H('UPS out') + OL(['UPS: Control, <b>Go to Bypass</b>.', 'Display shows bypass mode.', 'Box: switch to <b>BYPASS</b>. Red light on.', 'Box: normal AC to <b>O</b>. Wait 30 seconds, the UPS stops.', 'Lock the normal AC switch in O.', 'Battery plug out.', 'Test for no voltage on the terminals of the UPS.', 'Wires and signal cable off. Take the UPS out.']) +
    H('UPS in') + OL(['Connect all wires, the signal cable and the battery plug. Unlock.', 'Box: normal AC to <b>I</b>. The display lights up.', 'Start the UPS.', 'UPS: <b>Go to Bypass</b>.', 'Box: is the <b>green light</b> on? If not, stop here.', 'Box: switch to <b>UPS</b>. Red light off.', 'UPS: <b>Go back normal</b>.', 'Green lamp on the UPS.']) + `<p>Order after the ${MBP}. The step with the battery plug is ours, for this UPS with a separate battery module.</p>` +
    H('Why this order?') + L(['The switch makes the new contact before it opens the old one. So for a moment both ways are joined. In bypass mode both ways carry the same mains, and nothing happens.', 'In online mode the inverter makes its own voltage. Then two sources work against each other.', 'No green light = the UPS gives no voltage. Turn the switch, and it gets dark.']) +
    `<p>More to read: ${A('upsguide.html', 'Battery & UPS Systems')}, ${A('ups3d.html', 'UPS 3D Model')}, ${A('vrla3d.html', 'Sealed Lead-Acid Battery 3D Model')}. Calculate it: ${A('battery.html', 'Battery & UPS')}.</p>` + NOTE]);
  Q.push(['model', '🧮', 'How it calculates', () => H('From makers’ documents') + TB(['What', 'Value', 'Source'], [['UPS', 'Eaton 9PX 8000: limits, overload times, lamps, beeps, menu, test of 25 s, warning at 20 %, 48 h of charging, RPO, overtemperature', MAN], ['Bypass box', 'Eaton HotSwap MBP 11 kVA: two positions, make before break, lights, order of the steps, 30 s', MBP], ['Efficiency', '94.5 % online, 91 % on battery', MAN], ['Run time', '16 min with 3600 W, 5 min with 7200 W', `${X(SRC.run, 'product page')} (search result)`], ['Battery', '20 blocks of 12 V, 9 Ah in one row', `${X(SRC.ebm, 'product page')} (search result)`], ['Float and rest voltage', '2.275 V a cell; 11.5 to 13.2 V a block', X(SRC.pan, 'Panasonic handbook')], ['Inner resistance, end voltage', 'about 20 mΩ; 1.67 V a cell', `${X(SRC.csb, 'CSB HR1234W')} (search result)`], ['When to change', '80 % capacity, 20 % more resistance', X(SRC.flu, 'Fluke')]]) +
    H('Every moment, at least 4 times a second') + OL(['Where does the power come from: rectifier, battery, bypass or nothing?', 'Load of the consumers on the UPS, in % of 7200 W.', `Time: t = 16 min × (3600 W / load)<sup>${E.EX.toFixed(2)}</sup>. The number ${E.EX.toFixed(2)} is calculated from the two run times.`, 'Every block has its own charge, capacity and resistance. Current = power / 91 % / battery voltage.', 'Block voltage: rest voltage − 0.3 V − current × resistance, and a steep fall near the end.', 'End at 1.67 V a cell for the whole row: 200 V.', 'Temperature, alarms, lamps, beeps.']) +
    H('Our own values') + '<p>Consumers and their power, power factor 0.95, load resistor 4 Ω, all fault values, temperatures and how fast they change, the limit where the battery test fails (8 V below a good battery), clean mains without dips. If the switch of the box is turned in online mode, our UPS goes to bypass with an alarm. A real one can be destroyed. The battery module here opens as one drawer. On the real one the packs come out one after the other. Not included: parallel UPS, network card, harmonics, ageing over years, cold start in the menu.</p>' +
    H('The 3D scene') + '<p>UPS, battery module and multimeter are our own 3D models of real types. The bypass box is our own drawing after the pictures in the maker’s guide. Rack, distribution board, cables, terminals behind the rack, trays, table and load resistor are our own idea. In a real installation covers close the terminals. No maker made or checked this simulator.</p>']);
  Q.push(['src', '📚', 'Sources', () => sourceList([['Eaton – 9SX/9PX 8 to 11 kVA, installation and user manual: limits, lamps, beeps, menu, battery test, faults', SRC.man], ['Eaton – HotSwap MBP 6 and 11 kVA, advanced user guide: lights, switch, order of the steps', SRC.mbp], ['Eaton – 9PX UPS 5 to 11 kVA, product brochure', SRC.bro], ['Eaton – 9PX8K product page: run time with half and full load (search result only)', SRC.run], ['Eaton – 9PXEBM240 product page: 20 blocks of 12 V, 9 Ah (search result only)', SRC.ebm], ['Panasonic – VRLA batteries, general information: float and rest voltage', SRC.pan], ['CSB – HR1234W data sheet: constant power and inner resistance (search result only)', SRC.csb], ['Fluke – recommended battery tests: limits for capacity and resistance', SRC.flu]]) + '<p>The simulator was not made or checked by these makers.</p>']);

  ETO.SimSound.help(Q);
  ETO.page({
    title: 'UPS & Battery Simulator', icon: '🔋', accent: '#4338ca',
    subtitle: `Blackout, bypass, battery test on a real 8 kVA UPS in 3D. ${LK.length} lessons and ${Object.keys(F).length} hidden problems.`,
    refs: ['Eaton 9PX 8000', 'HotSwap MBP', 'Panasonic VRLA'],
    calcs: Q.map(([id, icon, title, html, ready]) => ({ id, icon, title, noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: html(), ready }) }))
  });
})();
