/* ETO Handbook – steering gear simulator, calculation core (no screen, tested by tests/sg.js).
   From the maker: Kawasaki RV21-063, one ram, two cylinders, two pump units, one pump in normal use, 65° in 28 s, tiller arm 580 mm, motors 18.5 kW, valves A and B belong to unit 1, C and D to unit 2 (catalogue 2014, p. 15–16). Limit switches at about 36°, hydraulic lock alarm 2 s after order and spool differ, LED table of the lock detector, about 1 to 2.5 MPa when the ship is stopped, slow steering when the air release valve is not closed (maintenance manual 2021, p. 9–22).
   From the rules: supply from the main and the emergency switchboard, start again after a power failure, second supply within 45 s, overload gives an alarm and no trip (SOLAS II-1/29 and 30).
   Calculated by us: ram = 580 mm × tan(angle), same oil flow all the time, so the rudder is a little slower at a large angle; motor current about 31 A at 18.5 kW, 440 V.
   Examples by us: 27 s for a good gear, 20 s for the emergency generator, mechanical stop at 37°, currents, level of the alarm, how fast oil is lost, all faults, how the ship turns. */
(function () {
  const R = Math.PI / 180, ARM = 580, MM = a => ARM * Math.tan(a * R), DEG = x => Math.atan(x / ARM) / R, C = { T: 27, TMAX: 28, LIM: 36, STOP: 37, HLD: 2, EG: 20, EGMAX: 45, LOW: 0.75, DRY: 0.3, IN: 31, VMAX: 35 };
  C.V0 = (MM(35) + MM(30)) / C.T; // ram speed with one good pump, mm/s
  const FAULTS = {
    amp: { g: 'ctl', say: 'The bridge calls: “I turn the wheel, but the rudder does not follow!”', why: 'The FU control card of system No. 1 was dead. The lever (NFU) goes around this card, straight to the valve. So: lever first, then change to system No. 2, then repair.' },
    cp1: { g: 'ctl', say: 'Alarm on the bridge: CONTROL POWER No. 1. Wheel and lever do nothing.', why: 'The fuse of the control supply No. 1 was blown. The pump runs, but no order can come through. System No. 2 has its own supply. This is why there are two.' },
    both: { g: 'ctl', say: 'The bridge calls by phone: “Wheel and lever are dead, on both systems!”', why: 'The cable from the bridge was broken. Pumps, valves and ram were good. Then you steer in the steering gear room: switch to local, push the pin at the valve, read the scale, talk to the bridge.' },
    v1a: { g: 'vlv', say: 'The bridge calls: “She goes to port, but not to starboard. Lock alarm No. 1!”', why: 'The starboard coil of valve No. 1 was burnt. Order there, but the spool stayed in the middle: the detector sees the difference and gives the alarm after 2 s. The pin moved the valve by hand, so only the electric part was bad.' },
    lk1: { g: 'vlv', say: 'The bridge calls: “The rudder goes to starboard by itself!”', why: 'The main spool No. 1 was stuck on starboard. The coil cannot bring it back, and your finger on the pin cannot either. With two pumps the good one only holds against it: hydraulic lock. Stop the unit with the stuck spool.' },
    fb1: { g: 'mec', say: 'The bridge calls: “A small order, and the rudder runs all the way to the side!”', why: 'The rod of repeat back unit No. 1 had fallen off. The control never saw the rudder move, so it never stopped the order. Only the limit switch stopped it at 36°. The lever does not need the repeat back.' },
    ls: { g: 'mec', say: 'The bridge calls: “Nothing to starboard. Both systems, wheel and lever!” No alarm.', why: 'The seat of the starboard limit switches was loose. The switches were pressed all the time and cut every order to starboard. The valve itself was good: the pin moved the rudder.' },
    ind: { g: 'mec', say: 'The bridge calls: “The ship turns, but the rudder indicator does not move!”', why: 'The rod of the rudder angle transmitter was loose. The rudder was always good, only the indicator on the bridge was wrong. The scale on the gear shows the truth.' },
    ph1: { g: 'mot', say: 'Alarm in the engine control room: STEERING GEAR No. 1 PHASE FAILURE.', why: 'One fuse in the motor supply No. 1 was open. A running motor goes on with two phases, but with much more current, and it gets hot. It cannot start again. Start No. 2 first, then stop No. 1.' },
    ov1: { g: 'mot', say: 'Alarm in the engine control room: STEERING GEAR No. 1 OVERLOAD. The rudder still works.', why: 'The bearing of pump No. 1 was stiff. The overload of a steering gear motor gives only an alarm and does not trip: steering is more important than the motor. You change to No. 2 yourself.' },
    blk: { g: 'mot', say: 'Blackout! The pump has stopped. The ship is still moving fast.', why: 'The main switchboard was dead. Unit No. 2 gets its power from the emergency switchboard. The emergency generator must do this by itself within 45 seconds.' },
    leak: { g: 'oil', say: 'Alarm on the bridge: LOW OIL LEVEL No. 1.', why: 'A pipe of unit No. 1 was broken. Both units are joined at the cylinders: so stop No. 1 and close its valves A and B. Only then No. 2 keeps its oil.' },
    wear: { g: 'oil', say: 'The bridge says: “Steering has become slow.” No alarm.', why: 'Pump No. 1 was worn inside: a part of its oil leaks back. With No. 2 the time was good. Nothing gives an alarm for this. Only your stopwatch finds it.' },
    air: { g: 'oil', say: 'After work on the oil system the steering is slow, with both pumps. No alarm.', why: 'The air release valve on the cylinder was not fully closed after bleeding. Oil goes back to the tank through it. This is on the cylinder, so both units are slow.' }
  };
  const ANS = { ctl: { t: 'Control and bridge', a: { amp: 'FU control card No. 1', cp1: 'Control supply No. 1 lost', both: 'Cable from the bridge broken' } }, vlv: { t: 'Valve', a: { v1a: 'Starboard coil of valve No. 1', lk1: 'Main spool No. 1 is stuck' } }, mec: { t: 'Rods and switches', a: { fb1: 'Rod of repeat back unit No. 1 off', ls: 'Limit switch starboard is loose', ind: 'Rod of the indicator is loose' } }, mot: { t: 'Motor and power', a: { ph1: 'One phase of motor No. 1 missing', ov1: 'Pump No. 1 is stiff', blk: 'Main switchboard is dead' } }, oil: { t: 'Oil', a: { leak: 'Pipe of unit No. 1 is broken', wear: 'Pump No. 1 is worn', air: 'Air release valve not closed' } } };
  // repairs: fault, name, what must be safe first: 1 = unit 1 stopped and locked, 'v' = also valves A and B closed, 'a' = both units stopped and locked, ship stopped, 'b' = nothing, bridge side
  const REP = { card: ['amp', 'New FU card No. 1', 'b'], fuse: ['cp1', 'New fuse, control No. 1', 'b'], cable: ['both', 'Repair the bridge cable', 'b'], coil: ['v1a', 'New coil at valve No. 1', 1], spool: ['lk1', 'Overhaul main valve No. 1', 'v'], rodf: ['fb1', 'Refit the repeat back rod', 'a'], swb: ['ls', 'Tighten the limit switches', 'a'], rodi: ['ind', 'Refit the indicator rod', 'a'], phase: ['ph1', 'New motor fuse No. 1', 1], brg: ['ov1', 'Overhaul pump No. 1 (bearing)', 'v'], pipe: ['leak', 'New pipe, fill oil', 'v'], pump: ['wear', 'Overhaul pump No. 1 (worn)', 'v'], avl: ['air', 'Close the air release valve', 'b'] };
  const LOOK = { sc: 'Rudder angle scale', a1: 'Ammeter of motor No. 1', a2: 'Ammeter of motor No. 2', led: 'Lock detector', l1: 'Oil level No. 1', l2: 'Oil level No. 2', fb: 'Repeat back rods', sw: 'Limit switches', av: 'Air release valve', pp: 'High pressure pipes' };
  const AL = { cp1: ['CONTROL POWER No. 1', 'b'], cp2: ['CONTROL POWER No. 2', 'b'], pw1: ['POWER FAILURE No. 1', 'b'], pw2: ['POWER FAILURE No. 2', 'b'], lk1: ['HYDRAULIC LOCK No. 1', 'b'], lk2: ['HYDRAULIC LOCK No. 2', 'b'], lv1: ['LOW OIL LEVEL No. 1', 'b'], lv2: ['LOW OIL LEVEL No. 2', 'b'], dv: ['RUDDER DOES NOT FOLLOW', 'b'], ph1: ['PHASE FAILURE No. 1', 'e'], ov1: ['OVERLOAD No. 1', 'e'] };

  function Core(o = {}) {
    const f0 = o.fault || ''; let f = f0; const F = k => f === k;
    const M = { f: f0, x: 1, t: 0, tm: 0, a: 0, v: [0, 0, 0], ord: [0, 0, 0], on: [0, 1, 0], sp: [0, 0, 0], lk: [0, 0, 0], iso: [0, 0, 0], lvl: [0, 1, 1], wh: 0, mode: 'FU', sel: 1, loc: 0, lev: 0, pin: [0, 0], msb: 1, esb: 1, eg: 0, at: 0, sea: 1, hd: 90, r: 0, ri: 0, al: {}, new: 0, N: [], ev: [], bad: [], rep: [], seen: {}, tt: null, xr: 0, now: '', q: 0, mt: 0 };
    Object.assign(M, o.set || {}); M.on = M.on.slice(); M.lk = M.lk.slice(); if (F('lk1')) M.lk1 = 0; M.fb0 = M.a; M.ri = M.ri0 = M.a; [1, 2].forEach(n => { M.sp[n] = M.on[n]; });
    const say = (k, t) => { M.ev.push([k, t]); }, stop = (k, t) => { if (!M.bad.includes(k)) M.bad.push(k); say('bad', t); return false; };
    const sup = n => (n === 1 ? M.msb : M.esb), run = n => M.sp[n] > 0.6, still = () => !M.on[1] && !M.on[2] && M.sp[1] < 0.05 && M.sp[2] < 0.05;
    const cs = n => (sup(n) && !(F('cp1') && n === 1) && !F('both') ? 1 : 0); // control supply of a system
    M.cs = cs; M.run = run; M.sup = sup; M.still = still;
    // what an order from the bridge becomes: through the control system and the limit switches
    const limit = c => (c > 0 && (M.a >= C.LIM || F('ls')) ? 0 : c < 0 && M.a <= -C.LIM ? 0 : c);
    const fb = () => (F('fb1') && M.sel === 1 ? M.fb0 : M.a);
    function bridge(dir) { if (M.loc || !cs(M.sel)) return 0; let c = dir; if (c === undefined) { if (M.mode === 'NFU') c = M.lev; else if (F('amp') && M.sel === 1) c = 0; else { const e = M.wh - fb(), s = Math.sign(e); c = Math.abs(e) > (M.fu === s ? 0.35 : 0.9) ? s : 0; M.fu = c; } } else if (M.mode === 'FU' && F('amp') && M.sel === 1) c = 0; return limit(c); }
    // where a spool stands for an order: burnt coil, stuck spool, pin pushed by hand
    const spool = (n, c, pin) => { if (F('lk1') && n === 1) return M.lk1 ? 1 : 0; if (pin) return pin; if (F('v1a') && n === 1 && c > 0) return 0; return c; };
    // oil that reaches the ram, in parts of one good pump
    const eff = n => { if (!run(n) || M.iso[n]) return 0; let k = M.sp[n]; if (M.lvl[n] < C.DRY) return 0; if (F('wear') && n === 1) k *= 0.52; if (F('air')) k *= 0.6; if (F('leak') && n === 1) k *= 0.45; if (F('leak') && n === 2 && !M.iso[1]) k *= 0.5; return k; };
    M.eff = eff;
    // can the rudder be moved to both sides with the switches as they are now?
    M.able = s => { const local = M.loc; let q = 0; [1, 2].forEach(n => { if (!run(n)) return; const c = local ? 0 : bridge(s); q += eff(n) * spool(n, c, local ? s : 0); }); return Math.sign(q) === s && Math.abs(q) > 0.3; };
    M.steers = () => { const k = M.fu, a = M.a; M.a = Math.max(-30, Math.min(30, a)); const r = M.able(1) && M.able(-1) && !(M.mode === 'FU' && !M.loc && F('fb1') && M.sel === 1); M.a = a; M.fu = k; return r; };
    M.amps = n => { if (!sup(n) || !M.on[n] && M.sp[n] < 0.05) return [0, 0, 0]; if (M.sp[n] < 0.5 && M.on[n]) { const s = C.IN * 6; return F('ph1') && n === 1 ? [0, s * 0.87, s * 0.87] : [s, s, s]; } let i = 11 + (Math.abs(M.v[n]) > 0.5 ? 6 + 9 * M.sea : 0) + (M.v[1] * M.v[2] < -0.3 || M.iso[n] && Math.abs(M.v[n]) > 0.5 ? 18 : 0); if (F('ov1') && n === 1) i += 27; return F('ph1') && n === 1 ? [0, i * 1.73, i * 1.73] : [i, i, i]; };
    // pressure in the cylinders [starboard side fills, port side fills], MPa; example, from the maker only: 1 to 2.5 MPa when the ship is stopped
    M.press = () => { const q = M.q, lock = run(1) && run(2) && M.v[1] * M.v[2] < -0.3, p = lock ? 23 : Math.abs(q) > 0.05 ? (Math.abs(M.a) >= C.STOP - 0.05 && q * M.a > 0 ? 29.4 : 2 + M.sea * (3 + Math.abs(M.a) * 0.28)) : 0.8 + M.sea * Math.abs(M.a) * 0.12; return lock ? [p, p] : q > 0.05 ? [p, 0.8] : q < -0.05 ? [0.8, p] : [M.a > 0 ? p : 0.8, M.a < 0 ? p : 0.8]; };
    // LEDs of the lock detector as in the maker's table: order P, order S, valve P, valve S. In the middle both valve LEDs are on
    M.led = n => { const v = M.v[n] > 0.5 ? 1 : M.v[n] < -0.5 ? -1 : 0, c = M.ord[n]; return [c < 0, c > 0, v >= 0, v <= 0].map(Number); };
    const T = { lk: [0, 0, 0], mv: 0, dv: 0, t0: null, a0: 0 };

    // ---- one move, written down ----
    const how = () => (M.loc ? (M.pin[1] ? { h: 'pin', s: M.pin[1], n: M.pin[0] } : null) : !cs(M.sel) && M.mode === 'NFU' && !M.lev ? null : M.mode === 'NFU' ? (M.lev ? { h: 'NFU', s: M.lev, n: M.sel } : null) : Math.abs(M.wh - M.a) > 1.5 && !(F('fb1') && M.sel === 1) || F('fb1') && M.sel === 1 && Math.abs(M.wh) > 1 ? { h: 'FU', s: F('fb1') && M.sel === 1 ? Math.sign(M.wh - M.fb0) : Math.sign(M.wh - M.a), n: M.sel } : null);
    function record(dt, da) {
      const w = how(), k = w ? [w.h, w.s, w.n, run(1) ? 1 : 0, run(2) ? 1 : 0, M.iso[1], f].join() : ''; if (k !== T.k) { T.k = k; T.d = 0; T.ts = 0; } if (!w) return; T.d += da; T.ts += dt; if (T.ts < 1.6 || T.w === k) return; const p = (run(1) ? '1' : '') + (run(2) ? '2' : ''), sp = T.d / T.ts * w.s, one = C.V0 / ARM / R * Math.cos(M.a * R) ** 2 * Math.max(1, p.length), away = w.h === 'FU' && F('fb1') && M.sel === 1 && sp > 0.5;
      if (away && Math.abs(M.a) < 30) return; T.w = k; const e = { k: 'm', h: w.h, s: w.s, n: w.n, p, r: away ? 'away' : sp < 0.2 ? 'no' : sp < one * 0.75 ? 'slow' : 'ok' }; const old = M.N.find(q => q.k === 'm' && q.h === e.h && q.s === e.s && q.n === e.n && q.p === p && q.r === e.r); if (old) return; M.N.push(e);
    }
    const mvd = (q) => M.N.some(e => e.k === 'm' && Object.keys(q).every(k => (Array.isArray(q[k]) ? q[k].includes(e[k]) : e[k] === q[k]))); M.moved = mvd;

    M.step = dt0 => {
      let left = Math.min(1.5, dt0 * M.x); while (left > 1e-6) {
        const dt = Math.min(0.02, left); left -= dt; M.t += dt; M.tm += dt;
        // power: the emergency generator takes over by itself
        if (!M.msb) { if (!M.esb) { M.eg += dt; if (M.eg >= C.EG) { M.esb = 1; M.egt = M.eg; say('good', `The emergency generator has taken over after ${Math.round(M.eg)} seconds.`); } } } else M.esb = 1;
        [1, 2].forEach(n => { const w0 = run(n), go = M.on[n] && sup(n) && !M.lk[n] && !(F('ph1') && n === 1 && M.sp[1] < 0.5); M.sp[n] = Math.max(0, Math.min(1, M.sp[n] + (go ? dt / 1.6 : -dt / 2.2))); if (!w0 && run(n) && T.pw === n) { T.pw = 0; } });
        const c = bridge(); [1, 2].forEach(n => { M.ord[n] = run(n) && !M.loc ? c : 0; if (F('lk1') && n === 1 && M.ord[1] > 0 && run(1)) M.lk1 = 1; const pin = M.pin[0] === n ? M.pin[1] : 0, to = spool(n, M.ord[n], pin && !M.lkp ? pin : 0); M.v[n] += Math.sign(to - M.v[n]) * Math.min(Math.abs(to - M.v[n]), dt / 0.14); });
        // ram and rudder
        const hv = n => (M.v[n] > 0.5 ? 1 : M.v[n] < -0.5 ? -1 : 0); let q = eff(1) * hv(1) + eff(2) * hv(2); if (Math.abs(q) < 0.06) q = 0; M.q = q; const a0 = M.a, x = Math.max(MM(-C.STOP), Math.min(MM(C.STOP), MM(M.a) + C.V0 * q * dt)); M.a = DEG(x); const da = M.a - a0; M.ri = F('ind') ? M.ri0 : M.a; M.da = da / dt;
        // stopwatch: 35° on one side to 30° on the other
        if (Math.abs(M.a) >= 34.4) { T.t0 = 0; T.s = Math.sign(M.a); T.p = ''; } else if (T.t0 !== null && T.s) { const p = (run(1) ? '1' : '') + (run(2) ? '2' : ''); T.t0 += dt; if (!T.p) T.p = p; if (p !== T.p || da * T.s > 0.0005 || T.t0 > 120) { T.t0 = null; } else if (M.a * T.s <= -30) { M.tt = { s: T.t0 + 4.4 * 0.07, p, d: T.s }; M.N.push({ k: 't', s: M.tt.s, p, d: T.s }); T.t0 = null; } } M.sw = T.t0;
        // oil
        if (F('leak')) { if (!M.iso[1] || run(1)) { M.lvl[1] = Math.max(0, M.lvl[1] - dt * (run(1) ? 0.012 : 0.004)); if (!M.iso[1] && run(2)) M.lvl[2] = Math.max(0, M.lvl[2] - dt * 0.009); } }
        // hydraulic lock: order and spool differ for 2 s
        [1, 2].forEach(n => { const d = run(n) && M.ord[n] !== hv(n) && !(M.pin[1] && M.pin[0] === n); T.lk[n] = d ? T.lk[n] + dt : 0; if (T.lk[n] >= C.HLD) alarm('lk' + n, 1); if (!run(n)) alarm('lk' + n, 0); });
        [1, 2].forEach(n => { alarm('cp' + n, !cs(n) && sup(n) ? 1 : 0); alarm('pw' + n, M.on[n] && !sup(n) ? 1 : 0); alarm('lv' + n, M.lvl[n] < C.LOW ? 1 : 0); }); alarm('ph1', F('ph1') && M.on[1] ? 1 : 0); alarm('ov1', F('ov1') && run(1) ? 1 : 0);
        T.dv = !M.loc && M.mode === 'FU' && Math.abs(M.wh - M.a) > 5 && Math.sign(M.wh - M.a) * da <= 1e-4 ? T.dv + dt : 0; alarm('dv', T.dv > 5 ? 1 : T.dv === 0 && (M.loc || M.mode === 'NFU' || Math.abs(M.wh - M.a) < 3) ? 0 : undefined);
        // the ship turns (example ship)
        M.r += (0.032 * M.sea * M.a - M.r) * dt / 14; M.hd = (M.hd + M.r * dt + 360) % 360; record(dt, da);
        if (M.steers()) M.up = (M.up || 0) + dt; else { M.no = (M.no || 0) + dt; M.up = 0; }
      }
    };
    function alarm(k, on) { if (on === undefined) return; if (on && !M.al[k]) { M.al[k] = 1; M.new = 1; say('al', `Alarm: ${AL[k][0]}`); } else if (!on && M.al[k]) delete M.al[k]; }
    M.ack = () => { M.new = 0; };

    // ---- what you can do ----
    M.start = n => { if (M.on[n]) return false; if (M.lk[n]) { say('info', `Your padlock is on the switch of motor No. ${n}.`); return false; } if (!sup(n)) { M.on[n] = 1; say('bad', `No voltage. Pump No. ${n} starts by itself when the power comes back.`); return true; } M.on[n] = 1; if (F('ph1') && n === 1) { say('bad', 'It only hums: one phase is missing. Stop it.'); } return true; };
    M.halt = n => { if (!M.on[n]) return false; const o2 = 3 - n; M.on[n] = 0; if (!run(o2) && M.sea && !M.on[o2]) stop('dead', 'Now no pump runs and the ship cannot be steered! Always start the other pump first.'); return true; };
    M.setMode = m => { if (M.mode === m) return false; M.mode = m; M.lev = 0; M.fu = 0; return true; };
    M.setSel = n => { if (M.sel === n) return false; M.sel = n; M.fu = 0; return true; };
    M.setLoc = v => { if (M.loc === v) return false; M.loc = v; M.lev = 0; M.pin = [0, 0]; M.seen.loc = 1; return true; };
    M.wheel = a => { M.wh = Math.max(-C.VMAX, Math.min(C.VMAX, Math.round(a))); };
    M.lever = s => { M.lev = s; };
    M.push = (n, s) => { if (!s) { M.pin = [0, 0]; return true; } if (!M.loc) { say('bad', 'First switch to LOCAL. Else the bridge and you can work against each other.'); M.pin = [0, 0]; return false; } M.pin = [n, s]; if (!run(n)) say('info', `Pump No. ${n} does not run, so nothing moves.`); else if (F('lk1') && n === 1) say('bad', 'The pin moves, but the big spool does not: it is stuck.'); return true; };
    M.lock = n => { if (M.lk[n]) { M.lk[n] = 0; return true; } if (M.on[n] || M.sp[n] > 0.05) { say('bad', `First stop pump No. ${n}.`); return false; } M.lk[n] = 1; return true; };
    M.shut = n => { M.iso[n] = M.iso[n] ? 0 : 1; if (M.iso[n] && run(n)) say('bad', `Pump No. ${n} still runs against closed valves. Stop it.`); if (M.iso[1] && M.iso[2]) stop('iso', 'Now both units are closed off and the rudder cannot move.'); return true; };
    M.ship = v => { if (M.sea === v) return false; M.sea = v; say('info', v ? 'The bridge: “Engine ahead.”' : 'The bridge: “The ship is stopped, you can work.”'); return true; };
    M.look = k => { const e = { k: 'l', w: k }; if (k === 'sc') { e.a = M.a; e.ri = M.ri; } else if (k === 'a1' || k === 'a2') e.i = M.amps(+k[1]).map(Math.round); else if (k === 'led') { e.d = [M.led(1), M.led(2)]; e.lk = !!(M.al.lk1 || M.al.lk2); } else if (k === 'l1' || k === 'l2') e.v = M.lvl[+k[1]]; e.b = { fb: F('fb1'), sw: F('ls'), av: F('air'), pp: F('leak'), sc: F('ind') && Math.abs(M.a - M.ri) > 2, a1: F('ph1') || F('ov1'), l1: F('leak') && M.lvl[1] < 0.95, led: !!(M.al.lk1 || M.al.lk2) }[k] || false; const i = M.N.findIndex(q => q.k === 'l' && q.w === k && q.b === e.b); if (i >= 0) M.N.splice(i, 1); M.N.push(e); M.seen[k] = 1; if (e.b) M.seen[k + 'b'] = 1; return e; };
    M.repair = k => {
      const [ft, , need] = REP[k], unit = () => !M.on[1] && M.sp[1] < 0.05; if (M.rep.includes(k)) return false;
      if (need === 1 || need === 'v') { if (!unit()) return stop('hot', 'Unit No. 1 still runs. Oil at high pressure, live motor: stop it first.'); if (!M.lk[1]) return stop('nolock', 'First your padlock on the switch of motor No. 1. The bridge can start it at any time.'); if (need === 'v' && !M.iso[1]) return stop('noiso', 'First close valves A and B. Unit No. 2 keeps the pipes of No. 1 under pressure.'); }
      if (need === 'a') { if (M.sea) return stop('ram', 'Nobody goes near the ram and the tiller at sea. Ask the bridge to stop the ship.'); if (!still()) return stop('ram', 'The ram can move without warning. Stop both pumps first.'); if (!M.lk[1] || !M.lk[2]) return stop('nolock', 'First a padlock on both motor switches.'); }
      M.rep.push(k); if (f === ft) { if (k === 'pipe') M.lvl[1] = 1; if (k === 'rodi') M.ri = M.a; f = ''; M.fixed = 1; M.lk1 = 0; say('good', `${REP[k][1]}: done.`); } else { M.xr++; say('bad', `${REP[k][1]}: this part was good.`); } return true;
    };
    M.fault = () => f;
    // what is not yet proved for each fault
    const W = { amp: [[() => mvd({ h: 'FU', n: 1, r: 'no' }), 'the wheel on system No. 1'], [() => mvd({ h: 'NFU', n: 1, r: 'ok' }) || mvd({ h: 'FU', n: 2, r: 'ok' }), 'the lever, or the other system']], cp1: [[() => mvd({ n: 1, r: 'no', h: ['FU', 'NFU'] }), 'wheel or lever on system No. 1'], [() => mvd({ n: 2, r: 'ok', h: ['FU', 'NFU'] }), 'the other system']], both: [[() => mvd({ n: 1, r: 'no', h: ['FU', 'NFU'] }) && mvd({ n: 2, r: 'no', h: ['FU', 'NFU'] }), 'both systems from the bridge'], [() => mvd({ h: 'pin', r: 'ok' }), 'the pin at the valve']], v1a: [[() => mvd({ s: 1, r: 'no', p: '1' }), 'steering to starboard with unit No. 1'], [() => mvd({ h: 'pin', n: 1, s: 1, r: 'ok' }), 'the starboard pin at valve No. 1']], lk1: [[() => M.seen.ledb, 'the LEDs of the lock detector'], [() => !run(1) || M.fixed, 'unit No. 1 stopped']], fb1: [[() => mvd({ h: 'FU', n: 1, r: 'away' }), 'the wheel on system No. 1'], [() => M.seen.fb || mvd({ h: 'NFU', r: 'ok' }), 'the lever, or the rods of the repeat back units']], ls: [[() => mvd({ s: 1, r: 'no' }), 'steering to starboard'], [() => M.seen.sw || mvd({ h: 'pin', s: 1, r: 'ok' }), 'the starboard pin, or the limit switches']], ind: [[() => M.seen.scb, 'the scale on the gear against the indicator, with the rudder at an angle']], ph1: [[() => M.seen.a1, 'the current of motor No. 1']], ov1: [[() => M.seen.a1, 'the current of motor No. 1']], blk: [[() => run(2), 'pump No. 2 with emergency power']], leak: [[() => M.seen.l1b || M.seen.pp, 'the oil level or the pipes']], wear: [[() => slow('1'), 'the time with pump No. 1 alone'], [() => good('2'), 'the time with pump No. 2 alone']], air: [[() => slow('1') && slow('2'), 'the time with each pump alone']] };
    const slow = p => M.N.some(q => q.p === p && (q.k === 't' && q.s > 28.5 || q.k === 'm' && q.r === 'slow')), good = p => M.N.some(q => q.p === p && (q.k === 't' && q.s <= 28.5 || q.k === 'm' && q.r === 'ok')); M.slow = slow; M.good = good;
    M.miss = () => (W[f0] || []).filter(([q]) => !q()).map(q => q[1]);
    // what is still open when you give the answer
    M.left = () => { const a = []; if (M.fixed) return a; if (!M.steers()) a.push('the ship cannot be steered to both sides'); if (/^(ph1|ov1|lk1|leak)$/.test(f0) && M.on[1]) a.push('unit No. 1 still runs'); if (f0 === 'leak' && !M.iso[1]) a.push('valves A and B are open'); return a; };
    if (F('blk')) { M.msb = 0; M.esb = 0; M.eg = 0; } if (F('leak')) M.lvl[1] = 0.76; if (F('lk1')) { M.lk1 = 1; } if (F('ind')) { M.ri0 = 0; }
    return M;
  }
  Object.assign(Core, { C, F: FAULTS, ANS, REP, LOOK, AL, MM, DEG });
  ETO.SgCore = Core;
})();
