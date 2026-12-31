/* ETO Handbook – AVR and excitation faults simulator, calculation core (no screen, tested by tests/avr.js).
   One generating set with a brushless alternator: AVR → exciter field → exciter armature → rotating diodes → main field → stator. The AVR is fed by two auxiliary windings (X, Z) and measures between L2 and L3.
   From makers: Leroy-Somer LSA 44.2 M95 with AREP and AVR R438 (stator 0.024 ohm L-N, main field 3.32 ohm, X 0.17, Z 0.28, exciter field 4.6, exciter armature 0.5 ohm, field current 1.2 A no load and 4 A rated load; terminals, P2, P3, P5, ST3, F1 8 A, ceiling 7.5 A for 10 s, then below 1 A;
   test with a battery on E+ / E-, separate excitation test with 12 V, 50 ohm rheostat and diode, limits 10 V and 15 V at E+ / E-, 1 % balance), auxiliary windings about 70 V and 10 V at no load (from the bigger LSA 46.2), diodes 0.3 to 0.9 V forward (Stamford HC manual).
   Examples by us: shape of the no load curve, time constants, gain of the regulator, range of P2, residual voltage, all fault values, engine behaviour. */
(function () {
  const C = { Un: 400, fn: 50, In: 217, Rf: 4.6, Ra: 0.5, Rm: 3.32, Rs: 0.024, Rx: 0.17, Rz: 0.28, i0: 1.2, i1: 4, ceil: 7.5, tc: 10, low: 0.7, Xv: 70, Zv: 10, Vb: 12, Vd: 0.7, kmin: 5, kmax: 50, K0: 4, K1: 1.6, Te: 0.12, T0: 2.2, Ti: 1.3, Ts: 0.05, xd: 0.12, knee: 48, dr: 0.025, wake: 1.5, dv: 0.45, ov: 1.2 };
  const oc = x => x + 0.2 * Math.pow(Math.max(0, x), 9), kl = C.i1 - oc(1 / (1 - C.xd)); // field current for the voltage, and for the load
  const MD = ['V~', 'V=', 'Ω', 'D'];
  // measuring points: open terminal box with the AVR (box) and the open non-drive end with the rotating diodes (rot)
  const S = { box: ['U', 'V', 'W', 'N', 'X1', 'X2', 'Z1', 'Z2', 'E+', 'E-', '0V', '380', 'F1:1', 'F1:2'], rot: ['P', 'M', 'D1', 'D2', 'D3', 'D4', 'D5', 'D6', 'R+', 'R-'] }, ST = {}; Object.keys(S).forEach(k => S[k].forEach(p => { ST[p] = k; }));
  const ANS = {
    avr: { t: 'AVR', a: { fuse: 'Fuse F1 has blown', avrdead: 'AVR gives nothing any more', avrhi: 'AVR gives full field all the time' } },
    set: { t: 'Settings', a: { p2low: 'P2: voltage set too low', p3: 'P3: stability set wrong', jump: 'Jumper ST3: 60 Hz instead of 50' } },
    wir: { t: 'Wires', a: { sens: 'Sensing wire T2 is broken', loose: 'Sensing wire T2 is loose', ctrev: 'S1 and S2 of the current transformer swapped' } },
    alt: { t: 'Alternator', a: { resid: 'Residual magnetism is lost', fopen: 'Exciter field is open', mopen: 'Main field (rotor) is open', dshort: 'A rotating diode has a short circuit', dopen: 'A rotating diode is open' } },
    eng: { t: 'Engine', a: { slow: 'Engine speed is too low', ghunt: 'Engine speed is hunting' } },
    ok: { t: 'All good', a: { good: 'Everything is good' } }
  };
  const F = {
    resid: { g: 'alt', say: 'No voltage after 8 months in the yard.', why: 'Only 1 or 2 V between the phases. After 2 to 3 seconds with a battery at E+ and E– the voltage comes and stays: only the residual magnetism was lost.' },
    fuse: { g: 'avr', say: 'No voltage since the last start.', why: 'The residual voltage is there, but F1 is open. With a new 8 A fuse everything works again.' },
    avrdead: { g: 'avr', say: 'The voltage was gone in one moment.', why: 'With the battery the voltage comes, without it goes away. F1 is good, and with separate excitation the alternator gives its full voltage. So the alternator is good and the AVR is not.' },
    fopen: { g: 'alt', say: 'No voltage. The spare AVR did not help.', why: 'Between the wires 5+ and 6– there is no way through. It should be 4.6 Ω. No current in the exciter field, no voltage.' },
    mopen: { g: 'alt', say: 'No voltage. AVR and fuse look good.', why: 'The exciter takes its current from the battery, but the stator gives nothing. The main field is open: no way through between R+ and R–, it should be 3.3 Ω.' },
    sens: { g: 'wir', say: 'After the start far too much voltage, then it falls.', why: '0 V between 0V and 380 at the AVR, but full voltage at U, V, W. The AVR is blind and gives full field. After 10 s its limiter takes the field away.' },
    loose: { g: 'wir', say: 'The voltage jumps when the engine shakes.', why: 'At the AVR the sensing voltage is gone for moments, and in the same moment the output goes up. The terminals of the alternator are steady contacts: the wire T2 is loose.' },
    avrhi: { g: 'avr', say: 'Voltage much too high. Stopped by hand.', why: 'The sensing voltage arrives at the AVR, but turning P2 changes nothing. The transistor lets everything through. New AVR.' },
    p2low: { g: 'set', say: 'After painting the voltage is too low.', why: 'Frequency is right and the voltage follows P2. Somebody has only turned it.' },
    p3: { g: 'set', say: 'New AVR fitted. Now the voltage swings.', why: 'The frequency stands still and only the voltage swings. With P3 turned back it is calm.' },
    jump: { g: 'set', say: 'New AVR fitted. Only 345 V.', why: 'The jumper ST3 stands at 60 Hz. The AVR then lowers the voltage below 58 Hz, and this machine runs with 50 Hz.' },
    ctrev: { g: 'wir', say: 'With load the voltage goes up.', why: 'For parallel running the voltage must fall 2 to 3 % with load. Here it goes up: S1 and S2 are swapped.' },
    dshort: { g: 'alt', say: 'Good without load. With load it breaks down.', why: 'Without load already 16 V at E+ and E–, normal is 5.5 V. One diode has a short circuit and loads the exciter. For the full load the limiter stops the AVR.' },
    dopen: { g: 'alt', say: 'Yearly check: the field voltage is higher than in the book.', why: 'The voltage is right, but the field needs 8 V and not 5.5 V. One diode is open and the other five do the work. Change all six.' },
    slow: { g: 'eng', say: 'The voltage is too low.', why: 'Only 45 Hz. Below 48 Hz the AVR lowers the voltage together with the speed. Correct the speed and not P2.' },
    ghunt: { g: 'eng', say: 'Voltage and lamps swing.', why: 'The frequency swings too and P3 changes nothing. The engine speed hunts: look at governor and fuel.' },
    good: { g: 'ok', say: 'With load it falls from 400 to 390 V. Is it faulty?', why: 'This is the droop for parallel running, 2 to 3 % at full load. 5.5 V at the field without load and about 18 V with full load are the values of the book.' }
  };
  function lin(G, I) { const n = G.length, A = G.map((r, i) => [...r, I[i]]); for (let i = 0; i < n; i++) { let k = i; for (let j = i + 1; j < n; j++) if (Math.abs(A[j][i]) > Math.abs(A[k][i])) k = j; [A[i], A[k]] = [A[k], A[i]]; for (let j = i + 1; j < n; j++) { const f = A[j][i] / A[i][i]; if (f) for (let c = i; c <= n; c++) A[j][c] -= f * A[i][c]; } } const x = Array(n).fill(0); for (let i = n - 1; i >= 0; i--) { let s = A[i][n]; for (let j = i + 1; j < n; j++) s -= A[i][j] * x[j]; x[i] = s / A[i][i]; } return x; }

  function make(o) {
    const f = o.fault || '', M = { C, f, st: o.s || 'box', t: 0, eng: 0, n: 0, sp: f === 'slow' ? 45 : 50, load: 0, dip: 0, p2: f === 'p2low' ? 1 : 5, p3: f === 'p3' ? 8.5 : 3.5, st3: f === 'jump' ? 60 : 50, av: 1, f1: f === 'fuse' ? 0 : 1, dead: 0, lock: 0, leads: 1, kit: 0, kon: 0, kr: C.kmax, md: 0, r: '', b: '', psi: 0, ife: 0, ve: 0, I: 0, vf: 0, V: 0, res: f === 'resid' ? 0.004 : 0.033, tc: 0, cut: 0, hi: 0, bl: 0, bt: 1, ot: 0, ft: 0, N: [], bad: [], ev: [], seen: {}, hist: [] };
    const gain = () => f === 'mopen' ? 0 : f === 'dshort' ? 1 / 2.9 : f === 'dopen' ? 1 / 1.5 : 1, once = (k, t, c = 'bad') => { if (!M.bad.includes(k)) M.ev.push([c, t]); M.bad.push(k); }, info = t => { M.ev.push(['info', t]); return false; };
    M.f = f; M.hz = () => M.n * 50; M.vout = () => M.V * C.Un; M.vset = () => (340 + 12 * M.p2) / C.Un; M.ikit = () => M.kit && M.kon ? f === 'fopen' ? 0 : (C.Vb - C.Vd) / (C.Rf + M.kr) : 0; M.amps = () => M.load * M.V * C.In; M.aok = () => M.av && M.f1 && !M.dead && f !== 'avrdead';
    M.alive = () => M.aok() && C.Xv * M.psi * M.n > C.wake; // the AVR works only when its supply is there
    function sub(dt) {
      // engine: speed with a dip at every load step
      const h = f === 'ghunt' && M.eng ? 0.055 * Math.sin(M.t * 2.1) : 0, to = M.eng ? M.sp / 50 : 0; M.nb = (M.nb || 0) + Math.max(-dt * 0.55, Math.min(dt * 0.42, to - (M.nb || 0))); M.dip *= Math.exp(-dt / 0.7); M.n = Math.max(0, M.nb * (1 + h) - M.dip); if (!M.eng && M.nb < 0.004) M.nb = 0;
      // sensing: broken or loose wire
      if (f === 'loose') { M.bt -= dt; if (M.bt < 0) { M.bl = M.bl ? 0 : 1; const q = Math.abs(Math.sin(M.t * 91.7)); M.bt = M.bl ? 0.18 + 0.3 * q : 0.5 + 1.6 * q; } } const vs = f === 'sens' || (f === 'loose' && M.bl) ? 0 : M.V; M.vf += (vs - M.vf) * dt / C.Ts;
      // AVR: set value, less below the knee of the frequency, droop with load; PI regulator; ceiling
      let i = 0; const lim = 0.9 * (C.Xv + C.Zv) * M.psi * M.n / C.Rf; if (M.alive()) { const kn = M.st3 === 60 ? 58 : C.knee, d = C.dr * M.load * (f === 'ctrev' ? 1 : -1), ref = M.vset() * Math.min(1, M.hz() / kn) * (1 + d), e = ref - M.vf, kp = C.K0 * Math.pow(C.K1, M.p3), top = Math.min(lim, M.cut ? C.low : C.ceil); let u = kp * e + M.I; if (u < top && u > 0 || u >= top && e < 0 || u <= 0 && e > 0) M.I += kp * e * dt / C.Ti; M.I = Math.max(0, Math.min(top, M.I)); i = Math.max(0, Math.min(top, u)); if (f === 'avrhi') i = 7.4; i = Math.min(i, lim); M.tc = i > C.ceil - 0.15 ? M.tc + dt : Math.max(0, M.tc - dt * 0.3); if (M.tc > C.tc && !M.cut) { M.cut = 1; M.ev.push(['info', 'The limiter P5 of the AVR has worked: 10 s at 7.5 A, now less than 1 A until the engine stops.']); } } else { M.I = 0; M.tc = 0; }
      M.ve = f === 'fopen' ? (M.alive() ? lim * C.Rf : 0) : i * C.Rf; if (f === 'fopen') i = 0; i = Math.max(i, M.ikit()); M.ife += (i - M.ife) * dt / C.Te;
      // alternator: flux follows the exciter, less the need of iron and load
      const v0 = M.psi * (1 - C.xd * M.load) * M.n, need = oc(M.psi) + kl * M.load * v0 * (M.n > 0.05 ? 1 : 0); M.psi = Math.max(0, M.psi + (gain() * Math.max(M.n, 0) * M.ife + M.res - need) * dt / C.T0); if (M.n < 0.02) M.psi = Math.min(M.psi, M.res + (M.psi - M.res) * Math.exp(-dt * 2)); if (M.psi > 0.5) M.res = 0.033; M.V = M.psi * (1 - C.xd * M.load) * M.n;
    }
    M.step = dt => {
      const k = Math.max(1, Math.ceil(dt / 0.005)); for (let i = 0; i < k; i++) { M.t += dt / k; sub(dt / k); }
      if (M.load && M.eng && M.n > 0.9 && (M.V < 0.7 || M.V > 1.25)) { M.uv = (M.uv || 0) + dt; if (M.uv > 1.2) { M.uv = 0; M.load = 0; M.seen.trip = 1; M.ev.push(['trip', `The breaker has opened: ${M.V < 0.9 ? 'voltage too low' : 'voltage too high'}.`]); } } else M.uv = 0;
      if (M.eng && M.V > C.ov) { M.ot += dt; if (M.ot > 16 && M.f !== 'sens') { M.ot = -60; once('ov', 'More than 480 V for a long time. Everything on this voltage can burn. Press stop!'); } } else if (M.ot > 0) M.ot = 0;
      // battery at the field while the AVR is connected: what happens after it is switched off
      if (M.av && M.kit) { if (M.kon) { M.ft += dt; M.fb = M.V; if (M.ft > 1.2 && M.n > 0.9) M.fo = 0.001; } else if (M.fo) { M.fo += dt; if (M.fo > 2.5) { const up = M.V > 0.5; M.N.push({ k: 'f', up, was: M.fb * C.Un, now: M.vout() }); M.seen.fl = up ? 'up' : 'gone'; M.fo = 0; } } if (!M.kon) M.ft = 0; }
      // separate excitation: a steady point goes to the notes
      if (!M.av && M.kit && M.kon && M.n > 0.9) { const q = [M.kr, M.sp].join(); if (q !== M.sk || Math.abs(M.V - M.sv) > 0.002) { M.sk = q; M.sv = M.V; M.s0 = 0; } else if ((M.s0 += dt) > 0.6 && M.sl !== q) { M.sl = q; M.N.push({ k: 's', i: M.ikit(), V: M.vout(), n: M.hz() }); M.seen.sep = Math.max(M.seen.sep || 0, M.ikit()); } } else M.sl = '';
      // running values with this load
      if (M.n > 0.8 && M.av) { const q = [M.load, M.sp, M.p2, M.p3, M.st3, M.cut].join(); if (q !== M.lk) { M.lk = q; M.l0 = 0; M.lo = 9; M.hi0 = 0; } M.l0 += dt; if (M.l0 > 4) { M.lo = Math.min(M.lo, M.V); M.hi0 = Math.max(M.hi0, M.V); } if (M.l0 > 7 && M.ll !== q) { M.ll = q; if (M.load) M.seen['l' + M.load] = 1; M.N.push({ k: 'l', load: M.load, a: M.lo * C.Un, z: M.hi0 * C.Un, n: M.hz(), p2: M.p2, p3: M.p3, E: M.N.length && M.eread }); } }
    };
    // ---- controls ----
    M.start = () => { if (M.eng) return true; if (M.lock) return info('The start is locked. Take the lock away first.'); if (!M.leads) return info('The leads of the diodes are off. Put them back first.'); if (M.st === 'rot') return info('The cover is open and somebody stands at the rotor. Go back to the terminal box first.'); M.eng = 1; M.cut = 0; return true; };
    M.stop = () => { M.eng = 0; M.load = 0; M.lk = M.ll = ''; M.cut = 0; if (M.dead) { M.dead = 0; M.ev.push(['info', 'A new AVR has been fitted, with the same settings.']); } };
    M.speed = d => { M.sp = Math.max(42, Math.min(53, Math.round((M.sp + d) * 10) / 10)); M.seen.sp = 1; };
    M.setLoad = l => { if (l === M.load) return true; if (l && !(M.eng && M.n > 0.8)) return info('The engine does not run.'); if (l && !M.load && (M.V < 0.88 || M.V > 1.12)) { M.bad.push('cb'); return info('The breaker does not close with this voltage. Never put wrong voltage on the consumers.'); } M.dip += 0.045 * (l - M.load); M.load = l; return true; };
    M.pot = (k, d) => { M[k] = Math.max(0, Math.min(10, Math.round((M[k] + d) * 10) / 10)); M.seen[k] = (M.seen[k] || 0) + Math.abs(d); };
    const quiet = t => (M.eng || M.n > 0.02 ? info(t) : true);
    M.jump = () => { if (!quiet('Stop the engine first. The jumper stands beside live parts.')) return; M.st3 = M.st3 === 50 ? 60 : 50; M.seen.st3 = 1; };
    M.fuse = () => { if (!quiet('Stop the engine first, then change F1.')) return false; if (M.f1) return info('F1 is not blown. Prove it with the ohm range.'); M.f1 = 1; M.seen.fus = 1; M.ev.push(['info', 'New fuse 8 A in F1.']); return true; };
    M.wires = () => { if (M.av) { if (M.n > 0.05 && M.aok() && M.ife > 0.05) { M.av = 0; M.dead = 1; M.ev.push(['avr', 'The AVR is destroyed. A field circuit that opens under current makes a high voltage. The maker warns: never leave E+ and E– open while the machine runs.']); M.bad.push('avr'); } else if (M.n > 0.05) return info('Stop the engine first.'); else M.av = 0; } else { if (!quiet('Stop the engine first, then connect the AVR again.')) return; if (M.kit) return info('Take the battery off first.'); M.av = 1; } };
    M.lockk = () => { if (!M.lock && (M.eng || M.n > 0.02)) return info('Stop the engine first.'); if (M.lock && (!M.leads || M.st === 'rot')) return info('First finish the work at the rotor: leads on, back to the terminal box.'); M.lock = M.lock ? 0 : 1; };
    M.kitc = () => { M.kon = 0; M.ft = M.fo = 0; M.kit = M.kit ? 0 : 1; };
    M.kits = () => { if (!M.kit) return info('First connect the battery to 5+ and 6–.'); M.kon = M.kon ? 0 : 1; };
    M.rheo = d => { M.kr = Math.max(C.kmin, Math.min(C.kmax, M.kr + d)); };
    const safe = () => { if (!M.lock) once('lock', 'You work at the rotor and the engine can start: remote start, automatic start. First lock the start.'); };
    M.lead = () => { if (M.st !== 'rot') return; safe(); M.leads = M.leads ? 0 : 1; };
    M.place = p => { if (p === M.st) return true; if (p === 'rot' && !quiet('Stop the engine first. Behind this cover everything turns.')) return false; M.st = p; M.lift(); return true; };
    // ---- multimeter ----
    M.mode = m => { M.md = m; };
    M.lift = () => { M.r = M.b = ''; };
    M.probe = (w, p) => { if (p && ST[p] !== M.st && !M.place(ST[p])) return; const x = w === 'r' ? 'b' : 'r'; if (p && M[x] === p) M[x] = ''; M[w] = p; if (p && M.st === 'rot') safe(); };
    M.swap = () => { [M.r, M.b] = [M.b, M.r]; };
    // resistors and diodes between the points, engine stopped: [a, b, ohm] and [anode, cathode]
    function parts() {
      const R = [['U', 'N', C.Rs], ['V', 'N', C.Rs], ['W', 'N', C.Rs], ['X1', 'X2', C.Rx], ['Z1', 'Z2', C.Rz], ['W', '0V', 0.05]], D = [], L = M.leads; if (f !== 'sens' && !(f === 'loose' && M.bl)) R.push(['V', '380', 0.05]); if (f !== 'fopen') R.push(['E+', 'E-', C.Rf]); if (M.av) { R.push(['E+', 'E-', 2200]); R.push(['X2', 'F1:1', 0.02]); } if (M.f1) R.push(['F1:1', 'F1:2', 0.08]); if (M.kit && !M.av) R.push(['E+', 'E-', 1e6]);
      if (f !== 'mopen') R.push(['R+', 'R-', C.Rm]); if (L) { R.push(['R+', 'P', 0.01], ['R-', 'M', 0.01], ['D1', 'D4', 0.01], ['D2', 'D5', 0.01], ['D3', 'D6', 0.01], ['D1', 'D2', C.Ra], ['D2', 'D3', C.Ra], ['D1', 'D3', C.Ra]); }
      for (let i = 1; i < 7; i++) { if (f === 'dshort' && i === 2) R.push(['D2', 'P', 0.1]); else if (!(f === 'dopen' && i === 5)) D.push(i < 4 ? ['D' + i, 'P'] : ['M', 'D' + i]); } return { R, D };
    }
    M.ohm = (a, b) => { const { R } = parts(), P = S[ST[a]], n = P.length, G = P.map((p, i) => P.map((q, j) => (i === j ? 1e-9 : 0))), I = Array(n).fill(0); R.forEach(([x, y, r]) => { const i = P.indexOf(x), j = P.indexOf(y); if (i < 0 || j < 0) return; const g = 1 / r; G[i][i] += g; G[j][j] += g; G[i][j] -= g; G[j][i] -= g; }); I[P.indexOf(a)] = 1; I[P.indexOf(b)] = -1; const u = lin(G, I); return u[P.indexOf(a)] - u[P.indexOf(b)]; };
    M.dio = (a, b) => { const { R, D } = parts(), E = {}, add = (x, y, d) => (E[x] = E[x] || []).push([y, d]); R.forEach(([x, y, r]) => { if (r < 900) { add(x, y, r / 1000); add(y, x, r / 1000); } }); D.forEach(([x, y]) => add(x, y, C.dv)); const d = { [a]: 0 }, Q = [a]; while (Q.length) { Q.sort((p, q) => d[p] - d[q]); const x = Q.shift(); (E[x] || []).forEach(([y, w]) => { if (d[y] === undefined || d[x] + w < d[y] - 1e-9) { d[y] = d[x] + w; Q.push(y); } }); } return d[b] === undefined ? Infinity : d[b]; };
    // voltage between two points: alternating (rms) and direct
    M.volt = (a, b) => {
      const V = M.vout(), up = { V: 0, 380: 0, U: 1, W: 2, '0V': 2, N: 3 }, gone = p => p === '380' && (f === 'sens' || (f === 'loose' && M.bl)); let ac = 0, dc = 0;
      if (a in up && b in up) { if (gone(a) || gone(b)) ac = 0; else { const i = up[a], j = up[b]; ac = i === j ? 0 : i === 3 || j === 3 ? V / Math.sqrt(3) : V; } }
      const X = C.Xv * M.psi * M.n, Z = C.Zv * M.psi * M.n * (1 + 0.8 * M.load), s = [a, b].sort().join('|'), fx = M.av ? { 'X1|X2': X, 'F1:1|X1': X, 'F1:2|X1': M.f1 ? X : 0, 'F1:1|F1:2': M.f1 ? 0 : X * 0.97 } : { 'X1|X2': X }; if (s in fx) ac = fx[s]; if (s === 'Z1|Z2') ac = Z;
      if (s === 'E+|E-' || s === 'E-|E+') { const k = M.kit && M.kon ? f === 'fopen' ? C.Vb - C.Vd : M.ikit() * C.Rf : 0; dc = Math.max(M.av ? f === 'fopen' ? M.ve : M.ife * C.Rf : 0, k); ac = M.av && dc > 0.5 ? dc * 0.11 : 0; if (a === 'E-') dc = -dc; } return { ac, dc };
    };
    M.read = () => {
      const m = MD[M.md], q = M.r && M.b; if (!q) return { m, tx: m === 'V~' || m === 'V=' ? '0.0' : 'OL', u: m === 'Ω' ? 'MΩ' : m === 'D' ? 'V' : 'V', v: m === 'V~' || m === 'V=' ? 0 : Infinity, id: 1, hz: 0 }; const { ac, dc } = M.volt(M.r, M.b), fx = v => (Math.abs(v) < 6 ? v.toFixed(3) : Math.abs(v) < 60 ? v.toFixed(2) : v.toFixed(1));
      if (m === 'V~') return { m, tx: fx(ac), u: 'V', v: ac, hz: ac > 0.6 ? M.hz() : 0 }; if (m === 'V=') return { m, tx: fx(dc), u: 'V', v: dc, hz: 0 }; if (Math.max(ac, Math.abs(dc)) > 0.4) return { m, tx: 'OL', u: '', v: Infinity, live: Math.max(ac, Math.abs(dc)), hz: 0 };
      if (m === 'Ω') { const r = M.ohm(M.r, M.b); return r > 5e7 ? { m, tx: 'OL', u: 'MΩ', v: Infinity, hz: 0 } : r > 900 ? { m, tx: (r / 1000).toFixed(2), u: 'kΩ', v: r, hz: 0 } : { m, tx: r < 6 ? r.toFixed(2) : r.toFixed(1), u: 'Ω', v: r, hz: 0 }; } const d = M.dio(M.r, M.b); return d > 2 ? { m, tx: 'OL', u: 'V', v: Infinity, hz: 0 } : { m, tx: d.toFixed(3), u: 'V', v: d, hz: 0 };
    };
    M.log = () => { const d = M.read(); if (d.id) return; if (d.live) { if (d.live > 30) once('ohm', 'Ohm and diode test on a live circuit. Stop the engine first, or the meter breaks.'); else info('There is still some voltage. Ohm and diode test only when the engine stands still.'); return; } const e = { k: 'e', m: d.m, r: M.r, b: M.b, tx: d.tx, u: d.u, v: d.v, hz: d.hz, run: M.n > 0.8 ? 1 : 0, load: M.load, av: M.av, leads: M.leads }, L = M.N[M.N.length - 1]; if (/^E/.test(M.r) && /^E/.test(M.b) && d.m === 'V=' && e.run) M.eread = Math.abs(d.v); if (L && L.k === 'e' && ['m', 'r', 'b', 'run', 'load', 'av', 'leads'].every(k => L[k] === e[k])) Object.assign(L, e); else M.N.push(e); };
    // ---- what a careful technician still has to do before the answer ----
    const any = (...x) => () => x.some(q => q()), on = (m, p, q, x) => () => M.N.some(e => e.k === 'e' && m.includes(e.m) && ((e.r === p && e.b === q) || (e.r === q && e.b === p)) && (!x || x(e))), sen = () => M.seen, fld = on(['V='], 'E+', 'E-', e => e.run), snV = on(['V~'], '0V', '380', e => e.run), DD = n => () => ['V'].length && M.N.some(e => e.k === 'e' && e.m !== 'V~' && e.m !== 'V=' && !e.leads && (e.r === n || e.b === n)) && true, P2 = () => (sen().p2 || 0) >= 0.5, P3 = () => (sen().p3 || 0) >= 1, f1 = on(['Ω', 'D'], 'F1:1', 'F1:2');
    const NEED = { resid: [['the voltage after some seconds with the battery', () => sen().fl === 'up']], fuse: [['fuse F1 (Ω)', any(f1, () => sen().fus)]], avrdead: [['fuse F1 (Ω)', f1], ['the battery at the field', any(() => sen().fl, () => sen().sep > 0.8)]], fopen: [['the resistance of the exciter field, 5+ to 6–', on(['Ω', 'D'], 'E+', 'E-')]], mopen: [['the resistance of the main field', any(on(['Ω', 'D'], 'R+', 'R-'), on(['Ω'], 'P', 'M'))]], sens: [['the sensing voltage at the AVR, 0V to 380', snV]], loose: [['the sensing voltage at the AVR, 0V to 380', snV]], avrhi: [['the sensing voltage at the AVR, 0V to 380', snV], ['the effect of P2', P2]], p2low: [['the effect of P2', P2]], p3: [['the effect of P3', P3]], jump: [['the jumper ST3', any(() => sen().st3, () => sen().look3)]], ctrev: [['the voltage with full load', () => sen().l1]], dshort: [['the field voltage, E+ to E–', fld], ['the diodes, with the leads off', DD('D2')]], dopen: [['the field voltage, E+ to E–', fld], ['the diodes, with the leads off', DD('D5')]], slow: [], ghunt: [['the effect of P3', P3]], good: [['the voltage with full load', () => sen().l1], ['the field voltage, E+ to E–', fld]] };
    M.miss = () => (NEED[f] || []).filter(q => !q[1]()).map(q => q[0]);
    M.left = () => [[!M.av, 'the AVR is not connected'], [M.kit, 'the battery is still connected'], [!M.leads, 'the leads of the diodes are off'], [M.lock, 'the start is still locked']].filter(q => q[0]).map(q => q[1]);
    if (o.run) { M.eng = 1; M.nb = M.n = M.sp / 50; for (let i = 0; i < 400; i++) M.step(0.02); if (f === 'sens' || f === 'avrhi') { M.stop(); M.nb = M.n = 0; M.psi = 0.033; M.ife = 0; M.cut = 0; } M.ev.length = 0; M.N.length = 0; M.bad.length = 0; M.seen = {}; M.lk = M.ll = ''; M.l0 = 0; }
    return M;
  }
  ETO.AvrCore = Object.assign(make, { C, MD, S, ST, F, ANS, oc, kl });
})();
