/* ETO Handbook – blackout recovery simulator, the power plant without pictures.
   Layout and rules after a real container ship, from the public accident report NTSB MIR-25-40: four generators (4,320 / 3,840 / 3,840 / 4,320 kW) on one 6.6 kV switchboard, two transformers to 440 V with a breaker on each side (HR1, LR1, HR2, LR2), change-over Automatic (about 10 s) or Manual, emergency generator 200 kW with three switches that must stand right, order of the automatic start (tie breaker opens, damper opens, limit switch, engine, breaker), main engine cooling pumps 45 s after the power is back, flushing pump that never starts again by itself.
   Our own choice (example): run-up times, time of the damper, load, how fast the fuel pressure falls (set so that the engines stop after about 2 minutes, as on that ship). */
(function () {
  const C = { TR: 10, CW: 45, FU: 118, PA: 0.6, PT: 0.25, TIE: 1, DAM: 9, RUN: 7, VOK: 3, BACK: 10, DGR: 8, DBC: 3, MES: 8, SOL: 45, KW: [0, 4320, 3840, 3840, 4320], HVL: 1500, LVL: 1100, EGL: 95 };
  const EM = ['sel', 'eng', 'ven', 'lsw', 'bat', 'tie'];
  const FAULTS = {
    uvr: { g: 'tr', say: 'Dark! The generators still run, but the 440 V is gone.', why: 'A loose wire in the circuit of the undervoltage release opened HR1 by itself. No relay had tripped, so there was no flag. You take the other transformer first and look for the wire later, with the breaker drawn out.' },
    man: { g: 'tr', say: 'Transformer 1 got too hot and was switched off. That is right. But transformer 2 did not come by itself!', why: 'The change-over switch stood on MANUAL. Then nobody closes the other transformer, only you. On AUTOMATIC it is done after about 10 seconds.' },
    spr: { g: 'tr', say: 'Transformer 1 got too hot and was switched off. The change-over stands on AUTOMATIC, but it is still dark!', why: 'The closing spring of HR2 was not charged: the fuse of its small motor was blown. Without the spring the breaker cannot close. You can charge it by hand with the lever.' },
    sc: { g: 'tr', say: 'Dark for 10 seconds, then the light came back by itself. What happened?', why: 'Transformer 1 had a short circuit. The relay opened HR1 and left a red flag. Such a breaker is never closed again: first find the damage. Transformer 2 carries the ship.' },
    flu: { g: 'fu', say: 'Ten seconds dark after a change of transformers. Now the light is back. Is everything good?', why: 'The flushing pump fed generators 3 and 4, but it never starts again by itself. The engines run on for about two minutes with the oil in the pipes, then comes the second blackout. The real supply and booster pumps start again by themselves: use them.' },
    dg2: { g: 'fu', say: 'Total blackout! Generator 3 stopped with low lubricating oil pressure. The standby generator did not start.', why: 'Generator 2 stood on LOCAL at its own panel. The power management can start it only on REMOTE. A standby generator on LOCAL is no standby.' },
    qcv: { g: 'fu', say: 'Total blackout! All generators lose their fuel, one after another. Generator 2 does not start.', why: 'The quick-closing valve of the gas oil service tank was shut. All engines take their fuel from this tank. After a test of these valves every one must be opened again by hand.' },
    sel: { g: 'em', say: 'Blackout, and even the emergency light is dark! The others work on the main generators.', why: 'The selector on the emergency switchboard stood on MAN. Then the tie breaker does not open and nothing starts by itself.' },
    eng: { g: 'em', say: 'Blackout, and the emergency generator does not start! The others work on the main generators.', why: 'The panel on the engine stood on MANUAL. The damper was open and the start order came, but the engine did not listen.' },
    ven: { g: 'em', say: 'Blackout. The emergency generator stands still! The others work on the main generators.', why: 'The ventilation panel stood on MANUAL. The damper stayed shut, and without an open damper the engine gets no start order.' },
    lsw: { g: 'em', say: 'Blackout. All three switches are right, but the emergency generator does not start! The others work on the main generators.', why: 'The damper was open, but its limit switch did not say so. The start order waits for this small contact. By hand, at the engine, it starts without it.' },
    bat: { g: 'em', say: 'Blackout. The emergency generator only clicks! The others work on the main generators.', why: 'The starting battery was flat. This is why there must be a second way to start: here a spring starter that you wind by hand.' },
    tie: { g: 'em', say: 'Blackout. The emergency generator runs, but the emergency switchboard is still dead! The others work on the main generators.', why: 'The tie breaker to the main switchboard did not open. As long as it is closed, the interlock keeps the generator breaker open. Open it by hand.' }
  };
  const ANS = { tr: { t: 'Transformers', a: { uvr: 'Loose wire: HR1 opened by itself', man: 'Change-over stood on MANUAL', spr: 'Closing spring of HR2 not charged', sc: 'Short circuit in transformer 1' } }, fu: { t: 'Generators and fuel', a: { flu: 'Flushing pump did not start again', dg2: 'Standby generator stood on LOCAL', qcv: 'Quick-closing valve of the tank shut' } }, em: { t: 'Emergency generator', a: { sel: 'Selector of the switchboard on MAN', eng: 'Engine panel on MANUAL', ven: 'Ventilation panel on MANUAL', lsw: 'Limit switch of the damper', bat: 'Starting battery is flat', tie: 'Tie breaker did not open' } } };
  // repairs: fault, name, what must be done first: 'r' = HR1 drawn out, 't' = tie breaker open, 'e' = emergency switchboard has power, '' = nothing
  const REP = { term: ['uvr', 'Push the wire into its terminal', 'r'], fuse: ['spr', 'New fuse, spring motor of HR2', ''], lims: ['lsw', 'Adjust the damper limit switch', 'e'], batt: ['bat', 'New starting battery', 'e'], coil: ['tie', 'New opening coil, tie breaker', 't'] };
  const LOOK = { rl1: 'Relay of HR1', ter: 'Terminals behind the HR1 door', mdl: 'Change-over switch', spr: 'Spring of HR2', dp2: 'Panel of generator 2', fp: 'Fuel pressure', flp: 'Flushing pump', qv: 'Quick-closing valve', swE: 'Selector on the switchboard', swP: 'Switch on the engine panel', swV: 'Switch on the ventilation panel', dam: 'Damper', lim: 'Limit switch of the damper', bat: 'Starting battery', tiv: 'Tie breaker' };
  const AL = { hv: '6.6 kV SWITCHBOARD DEAD', lv: '440 V SWITCHBOARD DEAD', es: 'EMERGENCY SWITCHBOARD DEAD', t1: 'TRANSFORMER 1 TRIPPED', tt: 'TRANSFORMER 1 TEMPERATURE', fp: 'FUEL PRESSURE LOW', lo: 'GENERATOR 3 LUB. OIL PRESSURE', sf: 'GENERATOR 2 START FAILURE', ef: 'EMERGENCY GENERATOR START FAILURE', st: 'STEERING GEAR: NO PUMP RUNS', me: 'MAIN ENGINE SHUTDOWN' };

  function Core(o = {}) {
    const f0 = o.fault || ''; let f = f0; const F = k => f === k, em = EM.includes(f0);
    const M = { f: f0, x: 1, t: 0, mn: 1, // mn 0: the main generators are out of order, others work on them
      g: [0, 1, 2, 3, 4].map(n => ({ on: 0, sp: 0, cb: 0, loc: n === 1 ? 1 : 0, p: 1, kw: 0, ok: n === 1 ? 0 : 1, try: 0 })), hr1: 1, lr1: 1, hr2: 0, lr2: 0, fl1: '', sg1: 1, sg2: 1, md: 'A', rk1: 0,
      tie: 1, egc: 0, eg: 0, ego: 0, se: 'N', en: 'A', ve: 'A', dam: 0, damh: 0, bt: 1, sw: 0, wind: 0, fs: 'sb', fl: 0, sb: 1, qv: 1, cw: 1, cwt: 0, sp: [0, 1, 1, 1], me: 1, res: 0,
      hv: 1, lv: 1, es: 1, dl: 0, de: 0, dh: 0, sum: 0, al: {}, new: 0, N: [], ev: [], bad: [], rep: [], seen: {}, xr: 0, evt: 'none', last: 1, hvl: 0 };
    [3, 4].forEach(n => Object.assign(M.g[n], { on: 1, sp: 1, cb: 1 }));
    if (F('uvr') || F('man')) M.md = 'M'; if (F('spr')) M.sg2 = 0; if (F('flu')) M.fs = 'fl'; if (F('sel')) M.se = 'M'; if (F('eng')) M.en = 'M'; if (F('ven')) M.ve = 'M'; if (F('bat')) M.bt = 0.15;
    if (F('dg2')) { M.g[2].loc = 1; M.g[4] = Object.assign(M.g[4], { on: 0, sp: 0, cb: 0, ok: 0 }); }
    M.evt = { uvr: 'open', man: 'temp', spr: 'temp', sc: 'short', flu: 'change', dg2: 'loil', qcv: 'tank' }[f0] || (em ? 'main' : 'none');
    Object.assign(M, o.set || {}); if (M.fs === 'fl') { M.fl = 1; M.sb = 0; }
    const say = (k, t) => { M.ev.push([k, t]); }, stop = (k, t) => { if (!M.bad.includes(k)) M.bad.push(k); say('bad', t); return false; }, Q = { tr: 0, tie: 0, eg: 0, back: 0, cool: 0, dg: 0, me: 0, uv: 0 };
    const run = n => M.g[n].sp > 0.95, egr = () => M.eg > 0.95; M.run = run; M.egr = egr; M.flag = k => !!(M.seen[k + 'b']);
    M.auto = () => M.se === 'N' && M.en === 'A' && M.ve === 'A'; M.limit = () => M.dam > 0.95 && !F('lsw'); M.steers = () => M.sp[1] || M.sp[2] || M.sp[3];
    M.feed = n => (n >= 3 ? (M.fs === 'fl' ? M.fl : M.sb || !M.lv) : 1) && M.qv; // pressure at the engine; without 440 V an air-driven pump helps the engines on the normal pumps
    const note = e => { M.N.push(e); }, open1 = () => { M.hr1 = 0; M.lr1 = 0; }, open2 = () => { M.hr2 = 0; M.lr2 = 0; };

    function trip(k) { // the event that starts it all
      M.did = k; if (k === 'open') { open1(); M.uv = 1; } else if (k === 'temp') { open1(); M.fl1 = 'T'; } else if (k === 'short') { open1(); M.fl1 = 'I'; } else if (k === 'change') { open1(); } else if (k === 'loil') { M.g[3].cb = 0; M.g[3].on = 0; M.g[3].ok = 0; alarm('lo', 1); } else if (k === 'tank') M.qv = 0; else if (k === 'main') { M.mn = 0; [1, 2, 3, 4].forEach(n => { const g = M.g[n]; g.cb = 0; g.on = 0; }); }
    }
    M.trip = trip;
    M.step = dt0 => {
      let left = Math.min(2, dt0 * M.x); while (left > 1e-6) {
        const dt = Math.min(0.02, left); left -= dt; M.t += dt; if (M.evt !== 'none' && !M.did && M.t >= 3) trip(M.evt);
        // engines, fuel and the power management
        const dead0 = !M.hv;
        [1, 2, 3, 4].forEach(n => { const g = M.g[n], fd = M.feed(n); g.p = Math.max(0, Math.min(1, g.p + (fd ? dt / 4 : -dt * 0.75 / (M.qv ? C.FU : 22) * (g.sp > 0.3 ? 1 : 0.2)))); const go = g.on && g.ok && M.mn && g.p > C.PT; g.sp = Math.max(0, Math.min(1, g.sp + (go ? dt / C.DGR : -dt / (g.on ? 9 : 14))));
          if (g.cb && g.sp < 0.82) { g.cb = 0; if (g.on) { g.on = 0; say('bad', `Generator ${n} has no fuel. Its breaker opens.`); } } else if (g.on && g.p <= C.PT && g.sp < 0.3) { g.on = 0; if (n === 2) alarm('sf', 1); } });
        // standby start: dead bus bars, or an engine that dies
        const weak = [3, 4].some(n => M.g[n].cb && M.g[n].p <= C.PT + 0.02), g2 = M.g[2]; if (M.mn && (dead0 || weak) && !g2.on && !g2.loc && g2.ok && !g2.cb && !g2.hold) { Q.dg += dt; if (Q.dg > 1) { Q.dg = 0; if (g2.try < 3 || g2.p > 0.5) { g2.on = 1; g2.try++; say('info', 'The power management starts generator 2.'); } } } else Q.dg = 0;
        [1, 2, 3, 4].forEach(n => { const g = M.g[n]; if (g.on && run(n) && !g.cb && !g.loc && !g.keep && (dead0 || g.want)) { g.w = (g.w || 0) + dt; if (g.w > C.DBC) { g.w = 0; g.cb = 1; g.want = 0; say('good', `Generator ${n} is on the 6.6 kV switchboard.`); } } else g.w = 0; });
        M.hv = [1, 2, 3, 4].some(n => M.g[n].cb && M.g[n].sp > 0.8) ? 1 : 0;
        // transformers: no voltage opens them, on AUTOMATIC the other one closes after 10 s
        if (!M.hv && (M.hr1 || M.lr1 || M.hr2 || M.lr2)) { open1(); open2(); M.hvl = 1; }
        if (M.uv && M.hr1 && F('uvr')) { Q.uv += dt; if (Q.uv > 40) { Q.uv = 0; open1(); say('bad', 'HR1 has opened again, by itself, without a flag!'); } } else Q.uv = 0;
        M.lv = M.hv && (M.hr1 && M.lr1 || M.hr2 && M.lr2) ? 1 : 0;
        if (M.lv) { M.last = M.lr2 ? 2 : 1; M.hvl = 0; }
        if (M.md === 'A' && M.hv && !M.lv) { Q.tr += dt; if (Q.tr > C.TR) { let n = M.hvl ? M.last : 3 - M.last; if (n === 1 && (M.fl1 || M.rk1)) n = 2; const k = 'hr' + n; if (!M[k] && !M['hr' + (3 - n)]) { if (M['sg' + n]) M[k] = 1; else M.nsp = 1; } if (Q.tr > C.TR + 1) { if (M.hr2) M.lr2 = 1; else if (M.hr1) M.lr1 = 1; } } } else Q.tr = 0;
        // pumps on 440 V
        if (!M.lv) { M.fl = 0; M.sb = 0; M.cw = 0; M.cwt = 0; M.sp[1] = M.sp[2] = 0; } else { M.sp[1] = M.sp[2] = 1; if (M.fs === 'sb') M.sb = 1; M.cwt += dt; if (M.cwt >= C.CW && !M.cw) { M.cw = 1; say('info', 'The cooling water pumps of the main engine start.'); } }
        // emergency side
        M.es = M.tie && M.lv || M.egc && egr() ? 1 : 0; M.sp[3] = M.es ? 1 : 0;
        if (M.se === 'N' && !M.es && M.tie && !M.lv) { Q.tie += dt; if (Q.tie > C.TIE) { if (F('tie')) { M.stuck = 1; } else M.tie = 0; } } else if (M.lv || !M.tie) Q.tie = 0;
        const want = M.se === 'N' && !M.lv && (!M.tie || M.stuck) || M.se === 'T'; // start order from the switchboard
        M.want = want ? 1 : 0; if (want && M.ve === 'A' || M.damh) M.dam = Math.min(1, M.dam + dt / (M.tdam || C.DAM)); else if (M.eg < 0.05 && !M.ego && M.ve === 'A' && !want) M.dam = Math.max(0, M.dam - dt / C.DAM);
        if (want && M.en === 'A' && M.limit() && !M.ego && M.eg < 0.05) { if (M.bt > 0.5) { M.ego = 1; Q.cool = 0; } else { Q.eg += dt; if (Q.eg > 6) alarm('ef', 1); } }
        if (M.ego && M.dam < 0.3 && M.eg > 0.9) { Q.hot = (Q.hot || 0) + dt; if (Q.hot > 40) { M.ego = 0; stop('hot', 'The emergency engine is too hot and has stopped: the damper is shut!'); } } else Q.hot = 0;
        M.eg = Math.max(0, Math.min(1, M.eg + (M.ego ? dt / C.RUN : -dt / 9))); if (M.eg < 0.8) M.egc = 0;
        if (M.se === 'N' && egr() && !M.egc && !M.tie && !M.lv) { Q.v = (Q.v || 0) + dt; if (Q.v > C.VOK) M.egc = 1; } else Q.v = 0;
        // the main power is back: automatic return
        if (M.se === 'N' && M.lv && !M.tie) { Q.back += dt; if (Q.back > C.BACK) { M.egc = 0; if (Q.back > C.BACK + 0.6) { M.tie = 1; Q.back = 0; say('info', 'The emergency switchboard takes its power from the main switchboard again.'); } } } else Q.back = 0;
        if (M.se === 'N' && M.en === 'A' && M.ego && M.tie && M.lv) { Q.cool += dt; if (Q.cool > 60) { M.ego = 0; Q.cool = 0; } } else Q.cool = 0;
        // main engine
        if (M.me && !M.cw) { Q.me += dt; if (Q.me > C.MES) { M.me = 0; M.res = 1; alarm('me', 1); } } else Q.me = 0;
        // load, clocks
        const L = M.hv ? C.HVL + (M.lv ? C.LVL : 0) : 0, on = [1, 2, 3, 4].filter(n => M.g[n].cb), cap = on.reduce((a, n) => a + C.KW[n], 0); [1, 2, 3, 4].forEach(n => { const to = M.g[n].cb ? L * C.KW[n] / cap : 0; M.g[n].kw += (to - M.g[n].kw) * Math.min(1, dt * 3); });
        clock('lv', 'dl', M.lv, dt); clock('es', 'de', M.es, dt);
        ['hv', 'lv', 'es'].forEach(k => alarm(k, M[k] ? 0 : 1)); alarm('t1', M.fl1 === 'I' ? 1 : 0); alarm('tt', M.fl1 === 'T' ? 1 : 0); alarm('fp', [3, 4].some(n => M.g[n].cb && M.g[n].p < C.PA) || !M.qv && M.g[2].p < C.PA ? 1 : 0); alarm('st', M.steers() ? 0 : 1); if (M.g[2].p > 0.9 && run(2)) alarm('sf', 0); if (egr()) alarm('ef', 0);
      }
    };
    function clock(k, d, live, dt) { if (!live) { M[d] += dt; if (k === 'lv') M.sum += dt; } else if (M[d] > 0.5) { const s = Math.round(M[d]); note({ k: 't', w: k, s }); M['r' + k] = s; if (k === 'es') M.res0 = s; M[d] = 0; if (k === 'lv') { M.n2 = (M.n2 || 0) + 1; say('good', `440 V is back after ${s} seconds.`); } else say(s <= C.SOL ? 'good' : 'info', `The emergency switchboard has power after ${s} seconds.`); } else M[d] = 0; }
    function alarm(k, on) { if (on && !M.al[k]) { M.al[k] = 1; M.new = 1; if (k === 'fp') M.fpa = 1; if (k === 'hv') { M.nh = (M.nh || 0) + 1; if (f0 === 'flu') stop('second', 'Second blackout! Generators 3 and 4 had no fuel pressure.'); } } else if (!on && M.al[k]) delete M.al[k]; }
    M.ack = () => { M.new = 0; };

    // ---- what you can do ----
    M.close = k => {
      if (M[k]) return false; const n = +k[2], hi = k[0] === 'h';
      if (hi && !M.hv) { say('bad', 'No 6.6 kV. The undervoltage release does not let the breaker close.'); return false; } if (n === 1 && M.rk1) { say('info', 'HR1 is drawn out.'); return false; }
      if (hi && !M['sg' + n]) { say('bad', 'It does not close: the spring is not charged.'); M.nsp = 1; return false; } if (hi && (n === 1 ? M.hr2 : M.hr1) || !hi && (n === 1 ? M.lr2 : M.lr1)) { say('bad', 'The other transformer is still on. Only one at a time.'); return false; } if (!hi && !M['hr' + n]) { say('bad', `First close HR${n}. The transformer is dead.`); return false; }
      if (hi && n === 1 && M.fl1) { M.boom = (M.boom || 0) + 1; return stop('flag', M.fl1 === 'I' ? 'BANG! It trips again. You closed onto a short circuit. Never close a breaker with a red flag before you know why.' : 'It trips again at once: the transformer is still too hot.'); }
      M[k] = 1; if (hi && M.md === 'M') M.byh = 1; return true;
    };
    M.open = k => { if (!M[k]) return false; const n = +k[2]; M[k] = 0; if (k[0] === 'h') M['lr' + n] = 0; if (M.g.some((g, i) => i && g.cb)) say('info', `${k.toUpperCase()} open: the 440 V is dead.`); return true; };
    M.mode = v => { if (M.md === v) return false; M.md = v; if (F('man') && v === 'A') fix(); return true; };
    M.charge = () => { if (M.sg2) { say('info', 'The spring of HR2 is already charged.'); return false; } M.sg2 = 1; say('good', 'The spring of HR2 is charged by hand. Now it can close once.'); return true; };
    M.rack = () => { if (M.rk1) { M.rk1 = 0; return true; } if (M.hr1) { say('bad', 'First open HR1.'); return false; } M.rk1 = 1; if (F('sc')) { fix(); } say('good', 'HR1 is drawn out and has your padlock.'); return true; };
    M.dgs = n => { const g = M.g[n]; if (g.on) return false; if (!M.mn) { say('info', 'The main generators are out of order. The others work on them.'); return false; } if (!g.ok) { say('bad', { 1: 'Generator 1 is not ready: it is still being warmed up.', 3: 'Generator 3 has no oil pressure. Leave it.', 4: 'Generator 4 is open for repair.' }[n]); return false; } g.on = 1; g.hold = 0; g.keep = 0; g.want = 1; if (M.feed(n) && g.p < 0.5) g.p = 0.6; return true; };
    M.dgx = n => { const g = M.g[n]; if (!g.on) return false; if (g.cb && [1, 2, 3, 4].filter(i => M.g[i].cb).length < 2) return stop('last', 'This is the only generator on the switchboard! If you stop it, all is dark.'); g.on = 0; g.cb = 0; g.hold = 1; return true; };
    M.dgl = v => { const g = M.g[2]; if (g.loc === v) return false; g.loc = v; if (F('dg2') && !v) fix(); return true; };
    M.dgc = n => { const g = M.g[n]; if (g.cb) return false; if (!run(n)) { say('bad', `Generator ${n} does not run.`); return false; } if (g.loc && M.hv) { say('info', 'On LOCAL nobody synchronises for you. Take it to REMOTE.'); return false; } g.cb = 1; return true; };
    M.pump = v => { if (v && !M.lv) { say('bad', 'No 440 V. The flushing pump cannot run.'); return false; } if (M.fl === v) return false; M.fl = v; if (v && M.fs === 'fl') { if (F('flu')) fix(); M.pok = 1; } return true; };
    M.norm = () => { if (M.fs === 'sb') return false; M.fs = 'sb'; M.fl = 0; if (M.lv) M.sb = 1; if (F('flu')) fix(); M.pok = 1; say('good', 'Generators 3 and 4 now take their fuel from the supply and booster pumps. These start again by themselves.'); return true; };
    M.valve = () => { if (M.qv) { say('info', 'The quick-closing valve is open.'); return false; } M.qv = 1; M.g[2].try = 0; M.g[2].p = Math.max(M.g[2].p, 0.6); if (F('qcv')) fix(); return true; };
    M.sels = v => { if (M.se === v) return false; M.se = v; if (F('sel') && v === 'N') fix(); return true; };
    M.engs = v => { if (M.en === v) return false; M.en = v; if (F('eng') && v === 'A') fix(); return true; };
    M.vens = v => { if (M.ve === v) return false; M.ve = v; M.damh = 0; if (F('ven') && v === 'A') fix(); return true; };
    M.damp = () => { if (M.dam > 0.5 || M.damh) { say('info', 'The damper is open.'); return false; } M.damh = 1; return true; };
    const pre = () => { if (M.ego || M.eg > 0.05) return false; if (M.en !== 'M') { say('bad', 'First turn the engine panel to MANUAL.'); return false; } if (M.dam < 0.5 && !M.damh) { say('bad', 'The damper is shut. Without air the engine gets too hot in minutes. Open it first.'); return false; } return true; };
    M.egs = () => { if (!pre()) return false; if (M.bt < 0.5) { say('bad', 'It only clicks. The battery is flat.'); M.clk = 1; return false; } M.ego = 1; return true; };
    M.wnd = () => { if (M.sw) { say('info', 'The spring starter is ready.'); return false; } M.sw = 1; return true; };
    M.sps = () => { if (!pre()) return false; if (!M.sw) { say('bad', 'First wind the spring starter.'); return false; } M.sw = 0; M.ego = 1; M.spg = 1; return true; };
    M.egx = () => { if (!M.ego) return false; if (M.egc && !M.lv) return stop('eoff', 'The emergency switchboard has only this generator! Leave it running.'); M.ego = 0; M.egc = 0; return true; };
    M.ecl = () => { if (M.egc) return false; if (!egr()) { say('bad', 'The emergency generator does not run yet.'); return false; } if (M.tie) { say('bad', 'The interlock blocks it: the tie breaker is still closed.'); return false; } M.egc = 1; return true; };
    M.eop = () => { if (!M.egc) return false; if (!M.lv) return stop('eoff', 'The emergency switchboard has only this generator! Leave the breaker closed.'); M.egc = 0; return true; };
    M.tio = () => { if (!M.tie) return false; M.tie = 0; M.stuck = 0; M.tih = 1; return true; };
    M.tic = () => { if (M.tie) return false; if (M.egc) { say('bad', 'The interlock blocks it: the generator breaker is still closed.'); return false; } M.tie = 1; return true; };
    M.mer = () => { if (M.me) return false; if (!M.cw) { say('bad', M.lv ? 'No cooling water yet: the pumps start 45 seconds after the 440 V.' : 'No 440 V, no pumps, no main engine.'); return false; } M.res = 0; delete M.al.me; M.me = 1; M.mst = 1; say('good', 'Shutdown reset, start, the main engine runs again.'); return true; };
    const fix = () => { f = ''; M.fixed = 1; };
    M.look = k => {
      const e = { k: 'l', w: k }; e.b = !!{ rl1: M.fl1 || f0 === 'uvr' && !M.hr1, ter: F('uvr'), mdl: M.md === 'M', spr: !M.sg2, dp2: M.g[2].loc, fp: [3, 4].some(n => M.g[n].p < 0.95 && M.g[n].on) || !M.qv, flp: M.fs === 'fl' && !M.fl, qv: !M.qv, swE: M.se !== 'N', swP: M.en !== 'A', swV: M.ve !== 'A', dam: M.dam < 0.5 && (M.want || M.ego), lim: F('lsw') && M.dam > 0.5, bat: M.bt < 0.5, tiv: M.tie && !M.lv }[k];
      const i = M.N.findIndex(q => q.k === 'l' && q.w === k && q.b === e.b); if (i >= 0) M.N.splice(i, 1); note(e); M.seen[k] = 1; if (e.b) M.seen[k + 'b'] = 1; return e;
    };
    M.repair = k => {
      const [ft, , need] = REP[k]; if (M.rep.includes(k)) return false; if (need === 'r' && !M.rk1) return stop('live', 'Stop! The breaker behind this door can close at any time. First draw HR1 out and lock it.'); if (need === 'e' && !M.es) { say('bad', 'Later. First the emergency switchboard needs power.'); return false; } if (need === 't' && M.tie) { say('bad', 'First open the tie breaker by hand.'); return false; }
      M.rep.push(k); if (f === ft) { if (k === 'fuse') M.sg2 = 1; if (k === 'batt') M.bt = 1; if (k === 'term') M.uv = 0; fix(); say('good', `${REP[k][1]}: done.`); } else { M.xr++; say('bad', `${REP[k][1]}: this part was good.`); } return true;
    };
    M.fault = () => f;
    // what is not yet proved for each fault
    const lvb = [() => M.lv, 'the 440 V back'], esb = [() => M.es || M.res0, 'the emergency switchboard with power'], sn = (k, t) => [() => M.seen[k + 'b'] || M.seen[k] && M.fixed, t];
    const W = { uvr: [sn('rl1', 'the relay of HR1: is there a flag?'), lvb, sn('ter', 'the terminals behind the door')], man: [sn('mdl', 'the change-over switch'), lvb], spr: [sn('spr', 'the spring of HR2'), lvb], sc: [sn('rl1', 'the relay of HR1')], flu: [sn('flp', 'the flushing pump')], dg2: [sn('dp2', 'the panel of generator 2'), [() => M.hv, 'the 6.6 kV back']], qcv: [sn('qv', 'the quick-closing valve'), [() => M.hv, 'the 6.6 kV back']], sel: [sn('swE', 'the selector on the emergency switchboard'), esb], eng: [sn('swP', 'the switch on the engine panel'), esb], ven: [[() => M.seen.damb || M.seen.swVb, 'the damper'], sn('swV', 'the switch on the ventilation panel'), esb], lsw: [[() => M.seen.dam, 'the damper'], sn('lim', 'the limit switch of the damper'), esb], bat: [sn('bat', 'the starting battery'), esb], tie: [sn('tiv', 'the tie breaker'), esb] };
    M.miss = () => (W[f0] || []).filter(([q]) => !q()).map(q => q[1]);
    M.left = () => { const a = []; if (em) { if (!M.es) a.push('the emergency switchboard is dead'); if (/^(sel|eng|ven)$/.test(f0) && !M.auto()) a.push('the three switches do not stand on automatic'); return a; } if (!M.lv) a.push('the 440 V is dead'); if (f0 === 'sc' && !M.rk1) a.push('HR1 is not drawn out and locked'); if (f0 === 'man' && M.md !== 'A') a.push('the change-over still stands on MANUAL'); if (f0 === 'flu' && !M.pok) a.push('generators 3 and 4 have no fuel pump'); if (f0 === 'dg2' && M.g[2].loc) a.push('generator 2 still stands on LOCAL'); return a; };
    return M;
  }
  // seconds that have already passed when a hidden fault is given to you
  Core.PRE = f => ({ uvr: 6, man: 17, spr: 17, sc: 17, flu: 18, dg2: 24, qcv: 50 }[f] || (EM.includes(f) ? 51 : 0));
  Object.assign(Core, { C, F: FAULTS, ANS, REP, LOOK, AL, EM });
  ETO.BoCore = Core;
})();
