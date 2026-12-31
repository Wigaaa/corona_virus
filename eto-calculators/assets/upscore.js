/* ETO Handbook – UPS and battery simulator, calculation core (no screen, tested by tests/ups.js).
   One online double conversion UPS of 8 kVA with a battery module of 20 blocks of 12 V in series, an external manual bypass box, a small distribution board with six consumers.
   From makers: Eaton 9PX 8000 manual (8000 VA / 7200 W, input 176 to 276 V, bypass limits -20 / +15 %, efficiency 94.5 % online and 91 % on battery, overload times, beeps, lamps, menu, battery test of 25 s, warning at 20 %, 48 h of charging, no battery / battery fault / overtemperature / RPO);
   HotSwap MBP guide of the same maker (two positions, make before break, green and red light, order of the steps, 30 s waiting); run time 16 min with 3600 W and 5 min with 7200 W (product pages, seen in search results);
   battery: float 2.275 V a cell, open voltage by state of charge (Panasonic handbook), about 20 milliohm for a 9 Ah high rate block (CSB HR1234W data sheet, search result), end voltage 1.67 V a cell.
   Examples by us: consumers and their power, all fault values, temperatures, the limit at which the battery test fails, blocks that grow weak. */
(function () {
  const C = { S: 8000, P: 7200, pf: 0.9, Un: 230, n: 20, eo: 0.945, eb: 0.91, ulo: 176, uhi: 276, blo: 184, bhi: 264.5, t50: 16, t100: 5, P50: 3600, low: 0.2, test: 25, cell: 2.275, r0: 0.02, vend: 200.4, RL: 4, tw: 50, tb: 60, tn: 45, chg: 3 * 3600 / 2.303 };
  const EX = Math.log(C.t50 / C.t100) / Math.log(2); // run time falls faster than the load rises: from the two values of the maker
  const LD = [['a', 'Navigation', 1000], ['b', 'Automation', 1200], ['c', 'Radio', 600], ['d', 'CCTV, office', 800], ['e', 'Heater', 2000], ['f', 'Kettle', 3000]], OV = [[1.5, 0.5], [1.25, 10], [1.1, 60], [1.02, 120]];
  const PT = { mains: ['Board, L–N', 0], box: ['To the bypass box, L–N', 0], out: ['Consumers, L–N', 0], ups: ['UPS terminals, L–N', 0], bat: ['Battery plug, + –', 1] }; for (let i = 1; i <= C.n; i++) PT['B' + i] = ['Block ' + i, 1]; PT.PA = ['Pack A, 10 blocks', 1]; PT.PB = ['Pack B, 10 blocks', 1];
  const place = p => (/^(B\d|P[AB])/.test(p) ? 'tab' : p === 'ups' || p === 'bat' ? 'rear' : 'rack');
  const ANS = {
    bat: { t: 'Battery', a: { old: 'All blocks are old', weak: 'One block is weak', short: 'One block has a dead cell', fuse: 'Battery fuse has blown', plug: 'Battery plug is not in' } },
    sup: { t: 'Supply', a: { brk: 'Breaker Q0 is off', low: 'Mains voltage too low' } },
    ups: { t: 'UPS', a: { bypm: 'Somebody left it in bypass mode', rpo: 'RPO plug is missing', dust: 'Air intake full of dust', fan: 'A fan stands still' } },
    con: { t: 'Connection', a: { mbp: 'Bypass box still on BYPASS', over: 'Too much load' } },
    ok: { t: 'All good', a: { good: 'Everything is good' } }
  };
  const F = {
    old: { g: 'bat', say: 'Last blackout: everything dark after two minutes.', why: 'The test fails, and under load all blocks are low, not only one. They are at the end of their life. Change all 20 together.' },
    weak: { g: 'bat', say: '“Battery fault” on the display.', why: 'Without load every block looks good. Under load one block falls far below the others. One weak block stops the whole row.' },
    short: { g: 'bat', say: 'One side of the battery box is warmer than last month.', why: 'One block has about 2 V less than its neighbours: one of its six cells is dead. The other blocks now get too much. Change it before it gets hot.' },
    fuse: { g: 'bat', say: '“No battery” and a beep that does not stop.', why: 'The plug is in, but there are 0 V on it. The packs give 260 V. Between them is the fuse. First ask why it blew.' },
    plug: { g: 'bat', say: '“No battery” since the battery change.', why: 'At the plug there are more than 260 V. It was only not pushed home. Now charge and test.' },
    brk: { g: 'sup', say: 'The UPS runs on battery, but the ship has power.', why: 'The board has 230 V, behind breaker Q0 there is nothing. The UPS did its job. When the battery is empty, it gets dark.' },
    low: { g: 'sup', say: 'The UPS runs on battery. All breakers are on.', why: 'Only 168 V on the board. Below 176 V the UPS does not take the mains. Look at the generator and its AVR.' },
    bypm: { g: 'ups', say: 'An orange lamp burns. Everybody says it works.', why: 'Bypass mode: the consumers get raw mains. At a blackout they go dark at once. Nobody has gone back to normal.' },
    rpo: { g: 'ups', say: 'After the yearly check the UPS does not start.', why: 'The display says “Remote Power Off”. The small plug at the back was not put in again.' },
    dust: { g: 'ups', say: 'A beep every 3 seconds since the morning.', why: 'Too hot. Both fans turn, but the front is full of dust. After cleaning it cools down.' },
    fan: { g: 'ups', say: 'It gets too hot. The front was cleaned yesterday.', why: 'The front is clean, but at the back only one fan turns. Take the UPS out over the bypass box and change the fan.' },
    mbp: { g: 'con', say: 'At the blackout the radar went dark at once. But the UPS is green.', why: 'The red light on the bypass box: the consumers hang on the mains and not on the UPS. After the last work nobody turned the switch back.' },
    over: { g: 'con', say: 'It goes to bypass again and again.', why: 'The load is over 100 %. A heater and a kettle hang on the UPS. They do not belong there.' },
    good: { g: 'ok', say: 'It clicks, and the display shows a battery test. Is it faulty?', why: 'The UPS tests its battery by itself. Test passed, all blocks good, lamp green. Nothing to do.' }
  };
  const MENU = ['Measurements', 'Control', 'Settings', 'Event log', 'Fault log', 'Identification'];

  function make(o) {
    const f = o.fault || '', bad1 = 1 + Math.floor((o.rnd === undefined ? Math.random() : o.rnd) * C.n), M = { C, f, bad1, t: 0, rt: 0, x: 1, um: f === 'low' ? 168 : C.Un, hz: 50, q0: 1, qn: 1, rot: 0, on: 1, by: 0, ab: 0, st: 0, run: 0, hot: 0, T: 32, dirt: f === 'dust' ? 1 : 0, fan: f === 'fan' ? 0 : 1, rpo: f === 'rpo' ? 0 : 1, bp: f === 'plug' ? 0 : 1, bf: f === 'fuse' ? 0 : 1, pin: 1, out: 0, rl: '', ld: { a: 1, b: 1, c: 1, d: 1, e: 0, f: 0 }, ovt: 0, abt: 0, abn: [], stop: 0, dis: 1, sil: '', bft: 0, pk: 0, pt: 0, pt0: '', rg: 0, scr: { p: 'home', i: 0 }, N: [], ev: [], bad: [], seen: {}, log: [], flog: [], dark: 0, dk: 0 };
    const B = M.B = Array.from({ length: C.n }, (_, i) => { const w = 0.97 + 0.06 * Math.abs(Math.sin(i * 7.3 + 1)); return { cap: w, r: C.r0 * (2 - w), z: 1, sh: 0 }; });
    if (f === 'old') B.forEach((b, i) => { b.cap = 0.13 + 0.03 * Math.abs(Math.sin(i * 5.1)); b.r = 0.085 + 0.02 * Math.abs(Math.sin(i * 3.7)); }); if (f === 'weak') Object.assign(B[bad1 - 1], { cap: 0.015, r: 0.12 }); if (f === 'short') B[bad1 - 1].sh = 1;
    const once = (k, t) => { if (!M.bad.includes(k)) M.ev.push(['bad', t]); M.bad.push(k); }, info = t => { M.ev.push(['info', t]); return false; }, L = t => { M.log.unshift([M.t, t]); M.log.length = Math.min(M.log.length, 12); }, FL = t => { if (M.flog[0] && M.flog[0][1] === t && M.t - M.flog[0][0] < 60) return; M.flog.unshift([M.t, t]); M.flog.length = Math.min(M.flog.length, 12); L(t); };
    // ---- power ----
    M.watt = () => LD.reduce((a, [k, , w]) => a + (M.ld[k] ? w : 0), 0); M.ubox = () => (M.q0 ? M.um : 0); M.uin = () => (M.qn && !M.out ? M.ubox() : 0);
    const inOK = () => { const u = M.uin(); return u >= C.ulo && u <= C.uhi; }, byOK = () => { const u = M.uin(); return u >= C.blo && u <= C.bhi; };
    M.has = () => M.bp && M.bf && M.pin; // battery is there
    M.wups = () => (M.rot ? 0 : M.watt()); M.pct = () => M.wups() / C.P;
    M.mins = w => C.t50 * Math.pow(C.P50 / Math.max(300, w), EX); // full battery, minutes
    M.soc = () => Math.max(0, Math.min(1, B.reduce((a, b) => a + b.z, 0) / C.n));
    // voltage of one block: at rest, on the charger, under load
    const ocv = z => 11.7 + 1.3 * Math.max(0, Math.min(1, z)), vb = (b, I, fl) => { const sh = b.sh ? 2.15 : 0; if (fl) return b.sh ? 13.76 - 2.28 : 12.4 + 1.25 * Math.min(1, b.z) + (fl > 1 ? 0.11 : 0); if (I < 0.2) return ocv(b.z) - sh; const v = ocv(b.z) - sh - 0.3 - I * b.r - 0.74 * Math.exp(-Math.max(0, b.z) / 0.08); return Math.max(-0.6, b.z < 0 ? v + b.z * 40 : v); };
    const flt = () => (M.has() && M.uin() && M.dis && !M.dq && (M.mode === 'on' || M.mode === 'stby' || M.mode === 'byp') ? f === 'short' ? 2 : 1 : 0);
    const amps = w => { if (w <= 0) return 0; let I = w / C.eb / 240; for (let i = 0; i < 6; i++) I = Math.min(80, w / C.eb / Math.max(60, B.reduce((a, b) => a + vb(b, I), 0))); return I; }, vt = (I, a = 0, z = C.n) => B.slice(a, z).reduce((s, b) => s + vb(b, I, I < 0.2 ? flt() : 0), 0);
    M.ibat = () => (M.dq ? amps(Math.max(60, M.wups())) : 0); M.vbat = () => vt(M.ibat());
    const drain = (w, dt, a = 0, z = C.n) => { const k = dt / 60 / M.mins(w); for (let i = a; i < z; i++) B[i].z = Math.max(-0.3, B[i].z - k / B[i].cap); };
    const pI = (a, z) => { let I = 30; for (let i = 0; i < 5; i++) I = Math.max(0, B.slice(a, z).reduce((s, b) => s + vb(b, I), 0)) / C.RL; return I; }; M.irl = () => (M.rl === 'A' ? pI(0, 10) : M.rl === 'B' ? pI(10, 20) : 0);
    // ---- alarms ----
    M.alarm = () => { if (!M.dis) return ''; if (M.dis && M.on && !M.st && !M.has() && !M.dq) return 'nobat'; if (M.bft && M.on) return 'bfault'; if (M.on && M.pct() > 1.02 && M.mode !== 'stby') return 'over'; if (M.hot) return 'hot'; if (M.mode === 'bat' && M.soc() < C.low) return 'low'; if (!M.rpo && !M.on) return 'rpo'; return ''; };
    M.led = () => (M.dis ? { g: M.mode === 'on' && !M.st ? 1 : 0, b: M.mode === 'bat' ? 1 : 0, y: M.mode === 'byp' ? 1 : 0, r: /^(nobat|bfault|over|hot)$/.test(M.alarm()) ? 1 : 0 } : { g: 0, b: 0, y: 0, r: 0 });
    M.beep = () => { const a = M.alarm() || (M.mode === 'bat' ? 'bat' : ''); if (a !== M.ba) { M.ba = a; M.sil = 0; } if (!a || a === 'rpo' || M.sil || !M.dis) return 0; return /^(nobat|bfault|over)$/.test(a) ? 1 : M.rt % (a === 'bat' ? 10 : 3) < 0.22 ? 1 : 0; };
    M.uout = () => (M.mode === 'on' || M.mode === 'bat' ? C.Un : M.mode === 'byp' || M.mode === 'stby' ? M.uin() : 0); M.vload = () => (M.rot ? M.ubox() : M.uout()); M.green = () => (M.uout() > 150 && !M.out ? 1 : 0); M.red = () => (M.rot && M.ubox() > 150 ? 1 : 0); M.safe = () => M.vload() > 150 && !M.rot && M.mode === 'on' && M.has() && !M.alarm();
    // ---- which way the power takes ----
    function way() {
      const was = M.mode; M.dq = 0; const bt = M.has() && !M.emp;
      if (M.out) { M.mode = 'dead'; M.dis = 0; return; }
      if (!M.on) { M.mode = M.uin() > 150 && M.dis ? 'stby' : 'dead'; if (M.uin() > 150) M.dis = 1; else M.dis = 0; if (M.dis) M.mode = 'stby'; }
      else if (M.st) M.mode = M.uin() > 150 ? 'stby' : 'dead';
      else if (M.by || M.ab) { if (byOK()) { M.mode = 'byp'; M.dis = 1; M.stop = 0; } else M.mode = 'dead'; }
      else if (M.run || !inOK()) { if (bt) { M.mode = M.run ? 'on' : 'bat'; M.dq = 1; M.dis = 1; } else { M.run = 0; M.mode = inOK() ? 'on' : 'dead'; if (M.mode === 'dead') M.emp = M.emp || 0; } }
      else { M.mode = 'on'; M.dis = 1; M.stop = 0; }
      if (was !== M.mode) { if (M.mode === 'bat') L('Battery mode'); if (M.mode === 'on' && was) L('Online mode'); if (M.mode === 'byp') L('Bypass mode'); if (M.mode === 'stby') L('Standby mode'); }
    }
    M.step = dt0 => {
      M.rt += dt0; if (M.pk && !M.on && !M.out) { M.pt += dt0; if (M.pt >= 3) { M.pk = 0; go(); } } const n = Math.max(1, Math.ceil(dt0 * M.x / 0.25)); for (let i = 0; i < n; i++) sub(dt0 * M.x / n);
    };
    function sub(dt) {
      M.t += dt; if (M.st) { M.st -= dt; if (M.st <= 0) { M.st = 0; L('UPS on'); } } way();
      // without supply the display goes out: in bypass mode after 30 s, as the maker writes
      if (M.mode === 'dead' && M.dis) { M.stop += dt; if (M.stop > 30) { M.dis = 0; M.scr = { p: 'home', i: 0 }; } } else M.stop = 0;
      const w = M.wups(), p = M.pct();
      // overload
      const lim = M.on && !M.st && (M.mode === 'on' || M.mode === 'bat') ? OV.find(q => p > q[0]) : null; if (lim) { M.ovt += dt / lim[1]; if (M.ovt >= 1) { M.ovt = 0; M.run = 0; FL('Power overload'); if (byOK()) { M.ab = 1; M.abt = 0; M.abn = M.abn.filter(q => M.t - q < 1200).concat(M.t); M.seen.ob = 1; M.ev.push(['info', 'Overload for too long: the UPS has gone to bypass.']); } else { M.on = 0; M.ev.push(['info', 'Overload on battery: the UPS has stopped.']); } } } else M.ovt = Math.max(0, M.ovt - dt / 30);
      if (M.mode === 'byp') { const o2 = p > 1.5 ? 1 : p > 1.25 ? 60 : 0; if (o2) { M.bo = (M.bo || 0) + dt / o2; if (M.bo >= 1) { M.bo = 0; M.on = 0; M.dis = 1; M.q0 = 0; M.ev.push(['info', 'Much too much load in bypass mode: breaker Q0 has opened.']); } } else M.bo = 0; }
      if (M.ab) { M.abt += dt; const hot = M.ab === 2; if (hot ? M.T < C.tn : M.abt > 5 && p <= 1 && M.abn.length < 3) { M.ab = 0; } }
      // battery: discharge, charge, end
      if (M.dq) { drain(Math.max(60, w), dt); M.dqt = (M.dqt || 0) + dt; if (M.vbat() < C.vend || M.soc() <= 0.005) { if (M.run) endTest(0); else { M.emp = 1; const T = M.dqt / 60; M.N.push({ k: 'r', min: T, w }); M.ev.push(['bad', `The battery is empty after ${T < 1 ? Math.round(T * 60) + ' s' : T.toFixed(1) + ' min'}. The UPS has stopped.`]); FL('End of backup time'); M.dis = 0; } } } else { if (M.dqt && !M.run && !M.emp) M.N.push({ k: 'r', min: M.dqt / 60, w, ok: 1 }); M.dqt = 0; if (flt()) { M.emp = 0; B.forEach(b => { b.z += (1.02 - Math.max(0, b.z)) * dt / C.chg; b.z = Math.max(0, Math.min(1, b.z)); }); } }
      if (M.emp && inOK() && M.has()) M.emp = 0;
      if (M.rl) { const a = M.rl === 'A' ? 0 : 10, I = M.irl(); drain(Math.max(60, I * 240 * C.eb), dt, a, a + 10); M.rt1 = (M.rt1 || 0) + dt; if (M.rt1 > 180) { M.rl = ''; info('The resistor is off again. One or two minutes under load are enough.'); } } else M.rt1 = 0;
      // battery test: 25 s under load, compared with a healthy battery
      if (M.run) { M.run += dt; const I = M.ibat(), good = C.n * (ocv(M.soc()) - 0.3 - I * 0.024); M.tv = Math.min(M.tv, M.vbat() - good); if (M.tv < -8) endTest(0); else if (M.run > C.test) endTest(1); }
      // temperature
      if (M.dis) { const g = 28 + 10 * Math.min(1, p) + (M.dirt ? 34 : 0) + (M.fan ? 0 : 34); M.T += (g - M.T) * dt / 140; } else M.T += (26 - M.T) * dt / 140; if (!M.hot && M.T > C.tw) { M.hot = 1; FL('UPS overtemperature'); } if (M.hot && M.T < C.tn) M.hot = 0; if (M.T > C.tb && M.on && !M.ab && !M.by) { if (byOK()) { M.ab = 2; M.abt = 0; M.run = 0; M.ev.push(['info', 'Too hot: the UPS has gone to bypass.']); } }
      // are the consumers dark?
      const v = M.vload(); if (v < 150 && M.watt() > 0) { M.dark += dt; if (!M.dk) { M.dk = 1; M.nd = (M.nd || 0) + 1; L('Output off'); M.ev.push(['dark', M.um < 100 && M.rot ? 'Blackout, and the consumers hang directly on the mains: everything is dark.' : 'The consumers are dark. Navigation, automation and radio are off.']); } } else if (M.dk) { M.dk = 0; }
      if (M.seen.w0 !== M.watt()) { if (M.seen.w0 !== undefined) M.seen.wc = 1; M.seen.w0 = M.watt(); }
    }
    function endTest(ok) { M.run = 0; M.bft = ok ? 0 : 1; M.N.push({ k: 't', ok, w: M.wups(), u: M.vbat() }); M.seen.test = ok ? 'ok' : 'no'; M.scr = { p: 'home', i: 0 }; if (ok) { L('Battery test OK'); M.ev.push(['good', 'Battery test passed.']); } else { FL('Battery fault'); M.ev.push(['bad', 'Battery test failed: “Battery fault”.']); } }
    function go() { M.pt = 0; if (M.on) return; if (!M.rpo) { M.scr = { p: 'home', i: 0 }; return info('It does not start: “Remote Power Off”.'); } const u = M.uin() > 150; if (!u && !(M.has() && !M.emp)) return info('No mains and no battery: nothing happens.'); M.on = 1; M.dis = 1; M.st = 4; M.by = M.ab = 0; M.scr = { p: 'home', i: 0 }; }
    // ---- the five keys and the menu ----
    const LIST = { menu: () => MENU, Control: () => [M.by || M.ab ? 'Go back normal' : 'Go to Bypass', 'Start battery test', 'Reset fault state'], Settings: () => ['Auto restart: on', 'Bypass standby: on', 'Battery test: auto', 'Low battery: 20 %'] };
    const h = t => { const m = Math.floor(t / 60); return `${String(8 + Math.floor(m / 60) % 24).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; };
    M.pages = () => { const w = M.wups(), va = w / 0.95, u = M.uin(); return [['Load', [`${w} W`, `${va.toFixed(0)} VA`, `${(va / C.Un).toFixed(1)} A`, 'pf 0.95']], ['Input / Bypass', [`${u.toFixed(0)} V`, u > 20 ? '50.0 Hz' : '– Hz']], ['Output', [`${M.uout().toFixed(0)} V`, M.uout() ? '50.0 Hz' : '– Hz']], ['Battery', [M.has() ? `${Math.round(M.soc() * 100)} %` : '0 %', M.has() ? `${M.left0()} min` : '0 min', `${M.has() ? M.vbat().toFixed(0) : 0} V`, `${M.pin && M.bp ? 1 : 0} EBM`]]]; };
    M.left0 = () => { const t = M.mins(M.wups()) * (M.dq || M.soc() < 0.99 ? M.soc() : 1); return t < 10 ? Math.max(0, Math.round(t)) : Math.min(999, Math.round(t)); };
    M.lcd = () => {
      if (!M.dis) return { off: 1 }; const a = M.alarm(), s = M.scr, rd = /^(nobat|bfault|over|hot)$/.test(a) ? 1 : 0; if (M.st) return { k: 'txt', t: 'UPS starting…' }; if (M.run) return { k: 'test', p: Math.min(100, Math.round(M.run / C.test * 100)) };
      if (s.p === 'menu' || LIST[s.p]) return { k: 'list', t: s.p === 'menu' ? 'Main menu' : s.p, it: LIST[s.p](), i: s.i, ro: s.p === 'Settings' }; if (s.p === 'Measurements') { const P = M.pages(); return { k: 'page', t: P[s.i][0], r: P[s.i][1], n: `${s.i + 1}/${P.length}` }; } if (/log$/.test(s.p)) { const q = s.p === 'Event log' ? M.log : M.flog; return { k: 'log', t: s.p, r: q.slice(s.i, s.i + 4).map(([t, x]) => [h(t), x]) }; } if (s.p === 'Identification') return { k: 'page', t: s.p, r: ['Online UPS', '8000 VA / 7200 W', 'Battery 240 V', M.bp && M.pin ? '1 EBM' : 'no EBM'], n: '' };
      const nm = { nobat: 'No battery', bfault: 'Battery fault', over: 'Power overload', hot: 'Overtemperature', low: 'Battery low', rpo: 'Remote Power Off' }, md = { on: 'Online mode', bat: 'Battery mode', byp: 'Bypass mode', stby: 'Standby mode', dead: 'Input missing' }; const w = M.wups();
      return { k: 'home', t: nm[a] || md[M.mode], ic: rd ? 'al' : a === 'rpo' ? 'al' : M.mode, red: rd, load: Math.round(M.pct() * 100), kw: w / 1000, kva: w / 950, bat: M.has() ? Math.round(M.soc() * 100) : 0, min: M.has() ? M.left0() : 0, ebm: M.bp && M.pin ? 1 : 0, eff: M.mode === 'on' ? 'Efficiency: 95 %' : M.mode === 'byp' || M.mode === 'stby' ? 'NOT PROTECTED' : M.mode === 'bat' ? `Battery ${M.vbat().toFixed(0)} V` : '' };
    };
    M.key = k => {
      if (k === 'pw') { if (M.out) return info('The UPS is taken out.'); if (M.on && !M.st) { M.on = 0; M.by = M.ab = M.run = 0; L('UPS off'); M.scr = { p: 'home', i: 0 }; way(); if (M.uin() < 150) M.dis = 0; return; } if (!M.on) { M.pk = 1; M.pt = 0; } return; }
      if (!M.dis || M.st || M.run && k !== 'esc') return; const s = M.scr; if (k === 'esc') { M.sil = 1; if (s.p !== 'home') M.scr = s.p === 'menu' ? { p: 'home', i: 0 } : { p: 'menu', i: Math.max(0, MENU.indexOf(s.p)) }; return; }
      if (s.p === 'home') { M.scr = { p: 'menu', i: 0 }; return; } const n = s.p === 'Measurements' ? 4 : LIST[s.p] ? LIST[s.p]().length : /log$/.test(s.p) ? Math.max(1, (s.p === 'Event log' ? M.log : M.flog).length - 3) : 1; if (k === 'up') s.i = (s.i + n - 1) % n; else if (k === 'dn') s.i = (s.i + 1) % n; else if (k === 'ok') { if (s.p === 'menu') { M.scr = { p: MENU[s.i], i: 0 }; M.seen['m' + MENU[s.i][0]] = 1; } else if (s.p === 'Control') ctl(s.i); }
      if (M.scr.p === 'Measurements') M.seen['me' + M.scr.i] = 1;
    };
    M.keyUp = () => { if (M.pk && M.pt < 3) info('Hold the key for 3 seconds.'); M.pk = 0; M.pt = 0; };
    function ctl(i) {
      if (i === 2) { M.bft = 0; if (M.abn.length >= 3) { M.abn = []; } L('Fault state reset'); M.scr = { p: 'home', i: 0 }; return; } if (!M.on) return info('The UPS is off. First switch it on.');
      if (i === 0) { if (M.by || M.ab) { if (M.ab === 2 && M.T > C.tn) return info('Still too hot.'); if (M.pct() > 1) return info('First take load away.'); M.by = M.ab = 0; M.abn = []; M.seen.nor = 1; } else { if (!byOK()) return info('No good mains for the bypass. It stays on battery.'); M.by = 1; M.seen.byp = 1; } M.scr = { p: 'home', i: 0 }; way(); return; }
      if (M.mode !== 'on' || /^(nobat|over|hot)$/.test(M.alarm())) return info('No test now: only in online mode and without another alarm.'); if (M.soc() < 0.95) return info(`No test: the battery has only ${Math.round(M.soc() * 100)} %. First charge it.`); M.bft = 0; M.run = 0.01; M.tv = 0; L('Battery test'); M.scr = { p: 'home', i: 0 };
    }
    // ---- board and consumers, mains, bypass box ----
    M.load = k => { M.ld[k] = M.ld[k] ? 0 : 1; }; M.black = on => { M.um = on ? 0 : f === 'low' && !M.fixl ? 168 : C.Un; if (on) M.seen.bo = 1; else if (M.seen.bo) M.seen.back = 1; }; M.brk = () => { M.q0 = M.q0 ? 0 : 1; M.seen.q0 = 1; };
    M.norm = () => { M.qn = M.qn ? 0 : 1; if (M.qn && !M.dis) { M.dis = M.ubox() > 150 && !M.out ? 1 : 0; } };
    M.rotary = () => { const bad = M.on && !M.st && (M.mode === 'on' || M.mode === 'bat') && M.uout() && M.ubox() > 150 && !M.out; M.rot = M.rot ? 0 : 1; M.seen.rot = 1; if (bad) { once('par', 'The switch joins both ways for a moment: inverter and mains against each other. The maker says: always “Go to Bypass” first.'); M.ab = 1; M.abt = 0; FL('Bypass box switched in online mode'); } way(); };
    M.clean = () => { if (!M.dirt) return info('The front is clean.'); M.dirt = 0; M.seen.cl = 1; info('Vacuum cleaner over the front: the air can come in again.'); };
    M.rpoIn = () => { if (M.rpo) return info('The RPO plug is in.'); M.rpo = 1; M.seen.rpo = 1; info('The RPO plug is in again. Now you can start.'); };
    // ---- UPS out, battery ----
    M.pull = () => { if (M.out) { if (M.qn) { once('live', 'The cables to the UPS are live. First the normal AC switch on the bypass box to O.'); return false; } M.out = 0; M.on = 0; M.dis = 0; M.scr = { p: 'home', i: 0 }; return true; } if (M.uin() > 20) { once('live', 'The terminals of the UPS are still live. First the normal AC switch on the bypass box to O.'); return false; } if (M.dis) return info('The UPS still runs. Wait until the display goes out.'); if (M.bp) return info('First take the battery plug out.'); M.out = 1; M.seen.out = 1; return true; };
    M.plug = () => { if (M.bp) { if (M.mode === 'bat' || M.run) { once('arc', 'Battery plug pulled under load: arc, and the UPS has no supply any more. Never in battery mode!'); } M.bp = 0; M.run = 0; } else { if (M.out) return info('First put the UPS in.'); if (!M.pin) return info('First push the packs in.'); M.bp = 1; M.seen.bp = 1; } way(); return true; };
    M.packs = () => { if (M.pin) { if (M.bp) return info('First take the battery plug out.'); M.pin = 0; M.seen.pin = 1; } else { if (M.rl) return info('First take the resistor off.'); M.pin = 1; if (/^(B\d|P)/.test(M.pt0)) M.pt0 = ''; } return true; };
    M.res = k => { if (M.pin) return info('First pull the packs out.'); M.rl = M.rl === k ? '' : k; };
    M.fuse = () => { if (M.bp) return info('First take the battery plug out.'); if (M.bf) return info('The fuses are good.'); M.bf = 1; M.seen.fu = 1; info('New fuses, 63 A, in the battery module.'); };
    M.fresh = () => { if (M.pin) return info('First pull the packs out.'); if (M.rl) return info('First take the resistor off.'); B.forEach((b, i) => { b.cap = 1 + 0.03 * Math.sin(i * 4.1); b.r = C.r0 * (1 + 0.05 * Math.sin(i * 2.9)); b.z = 0.6; b.sh = 0; }); M.seen.new = 1; info('20 new blocks, same type, all together. They must be charged first.'); return true; };
    M.wait = () => { if (!(M.dis && M.uin() > 150 && M.has() && !M.dq)) return info('The battery only charges when the UPS has mains and the battery is plugged in.'); M.t += 48 * 3600; B.forEach(b => { b.z = 1; }); M.emp = 0; M.seen.ch = 1; info('48 hours later: the battery is full.'); return true; };
    // ---- multimeter ----
    M.pts = () => ['mains', 'box', 'out', 'ups', 'bat'].concat(M.pin ? [] : Array.from({ length: C.n }, (_, i) => 'B' + (i + 1)), M.pin ? [] : ['PA', 'PB']); M.at = p => { if (p && !M.pts().includes(p)) return info('First pull the packs out.'); M.pt0 = p; };
    M.volt = p => { const I = M.irl(); if (p === 'mains') return M.um; if (p === 'box') return M.ubox(); if (p === 'out') return M.vload(); if (p === 'ups') return M.qn ? M.ubox() : 0; if (p === 'bat') return M.pin && M.bf ? M.vbat() : 0; if (p[0] === 'B') { const i = +p.slice(1) - 1; return vb(B[i], (M.rl === 'A' && i < 10) || (M.rl === 'B' && i > 9) ? I : 0); } const a = p === 'PA' ? 0 : 10; return B.slice(a, a + 10).reduce((s, b) => s + vb(b, M.rl === p[1] ? I : 0), 0); };
    M.read = () => { const p = M.pt0, dc = p ? PT[p][1] : 0; if (!p) return { id: 1, v: 0, tx: '0.0', u: 'V', m: M.rg }; let v = M.volt(p); if (dc !== M.rg) v = dc && p === 'bat' ? 0.1 : 0; return { v, tx: Math.abs(v) < 60 ? v.toFixed(2) : v.toFixed(1), u: 'V', m: M.rg, hz: !dc && !M.rg && v > 20 ? 50 : 0, wr: dc !== M.rg ? 1 : 0 }; };
    M.note = () => { const d = M.read(), p = M.pt0; if (d.id) return; if (d.wr) { info(PT[p][1] ? 'This is direct current: use V⎓.' : 'This is alternating current: use V~.'); return; } const e = { k: 'm', p, v: d.v, tx: d.tx, dc: PT[p][1], rl: M.rl && place(p) === 'tab' && (M.rl === 'A' ? /^(PA|B[1-9]$|B10$)/.test(p) : /^(PB|B1[1-9]$|B20$)/.test(p)) ? 1 : 0 }, i = M.N.findIndex(q => q.k === 'm' && q.p === p && q.rl === e.rl); if (i >= 0) M.N.splice(i, 1); M.N.push(e); };
    // ---- what a careful technician still has to do before the answer ----
    const me = (p, x) => () => M.N.some(q => q.k === 'm' && p.test(q.p) && (!x || x(q))), any = (...a) => () => a.some(q => q()), S = k => () => M.seen[k];
    const NEED = { old: [['three blocks under load', () => M.N.filter(q => q.k === 'm' && /^B/.test(q.p) && q.rl).length > 2]], weak: [['the weak block under load', me(new RegExp(`^B${bad1}$`), q => q.rl)]], short: [['the bad block', me(new RegExp(`^B${bad1}$`))]], fuse: [['the voltage at the battery plug', any(me(/^bat$/), S('fu'))]], plug: [['the voltage at the battery plug', any(me(/^bat$/), S('bp'))]], brk: [['the voltage before and after Q0', any(me(/^box$/), S('q0'))]], low: [['the mains voltage', any(me(/^(mains|box)$/), S('me1'))]], bypm: [['go back to normal', S('nor')]], rpo: [['a look at the back', S('rear')]], dust: [['clean the front', S('cl')]], fan: [['a look at the back', S('rear')]], mbp: [['a look at the bypass box', S('mbp')]], over: [['take load away', S('wc')]], good: [['a battery test', S('test')]] };
    M.miss = () => (NEED[f] || []).filter(q => !q[1]()).map(q => q[0]); M.left = () => [[M.rl, 'the resistor is still on'], [!M.pin, 'the packs are on the table'], [M.pin && !M.bp && f !== 'plug', 'the battery plug is out'], [M.out, 'the UPS is out'], [!M.qn, 'the normal AC switch is off'], [M.rot && f !== 'mbp', 'the bypass box is on BYPASS'], [M.um < 100, 'the blackout is still on']].filter(q => q[0]).map(q => q[1]);
    M.fillB = z => B.forEach(b => { b.z = z; });
    // ---- how it begins ----
    if (f === 'brk') { M.q0 = 0; M.fillB(0.72); } if (f === 'low') M.fillB(0.8); if (f === 'over') { M.ld.e = M.ld.f = 1; M.ab = 1; M.abn = [-300]; } if (f === 'dust' || f === 'fan') { M.T = 53; M.hot = 1; } if (f === 'rpo' || o.off) M.on = 0; if (f === 'bypm') M.by = 1; if (f === 'mbp') M.rot = 1; if (f === 'weak') M.bft = 1; if (o.load) Object.assign(M.ld, o.load); if (o.dark) M.um = 0;
    if (o.s === 'out') { M.on = 0; M.dis = 0; M.rot = 1; M.qn = 0; M.bp = 0; M.out = 1; } if (o.s === 'byp') { M.on = 0; M.dis = 0; M.rot = 1; M.qn = 0; } M.mode = ''; way(); if (f === 'good') M.run = 4, M.tv = 0; M.log = [[0, M.f === 'over' ? 'Power overload' : 'UPS on']]; M.ev.length = 0; return M;
  }
  ETO.UpsCore = Object.assign(make, { C, LD, PT, ANS, F, MENU, EX, place });
})();
