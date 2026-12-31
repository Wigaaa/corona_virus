/* ETO Handbook – sound of the simulators. No sound files: everything is made by the browser (Web Audio): engines follow the frequency, motors the speed, relays and breakers click when they really move.
   ETO.SimSound(root, get): get() gives null or { id, v: { name: [kind, level 0–1, value] }, e: { name: [state, sound when it changes, sound when it goes to 0] }, al: alarm on }. An alarm sounds for 5 s, as if somebody presses silence. */
(function () {
  let cx = null, out = null, noise = null, on = true; try { on = localStorage.getItem('eto:snd') !== '0'; } catch (e) { /* ignore */ }
  const boot = () => {
    if (cx || !on) return !!cx; const A = window.AudioContext || window.webkitAudioContext; if (!A) return false; try { cx = new A(); } catch (e) { return false; }
    out = cx.createGain(); out.gain.value = 0.8; const c = cx.createDynamicsCompressor(); c.threshold.value = -16; c.ratio.value = 6; out.connect(c); c.connect(cx.destination);
    noise = cx.createBuffer(1, cx.sampleRate * 2, cx.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return true;
  };
  const G = (v, to) => { const g = cx.createGain(); g.gain.value = v; if (to) g.connect(to); return g; }, F = (t, f, q, to) => { const b = cx.createBiquadFilter(); b.type = t; b.frequency.value = f; b.Q.value = q; b.connect(to); return b; };
  const O = (t, f, to) => { const o = cx.createOscillator(); o.type = t; o.frequency.value = f; o.connect(to); o.start(); return o; }, N = to => { const n = cx.createBufferSource(); n.buffer = noise; n.loop = true; n.connect(to); n.start(0, Math.random()); return n; };
  // sounds that last: build(output) -> { all: things to stop, set(value, time) }
  const KIND = {
    // diesel engine, value = ignitions per second
    eng: g => { const lp = F('lowpass', 420, 0.8, g), a = O('sawtooth', 36, G(0.5, lp)), b = O('triangle', 18, G(0.5, lp)), m = G(0.12, F('bandpass', 900, 0.7, g)), n = N(m), k = O('sawtooth', 36, G(0.2, m.gain)); return { all: [a, b, n, k], set: (f, t) => { a.frequency.setTargetAtTime(f, t, 0.08); b.frequency.setTargetAtTime(f / 2, t, 0.08); k.frequency.setTargetAtTime(f, t, 0.08); } }; },
    // electric motor with its fan, value = speed 0–1
    mot: g => { const h = O('sine', 120, G(0.16, g)), a = O('triangle', 90, G(0.2, g)), b = F('bandpass', 700, 0.8, G(0.45, g)), n = N(b); return { all: [h, a, n], set: (s, t) => { a.frequency.setTargetAtTime(40 + 250 * s, t, 0.08); b.frequency.setTargetAtTime(140 + 760 * s, t, 0.08); } }; },
    // hum of the mains, value = share of the harmonics
    hum: g => { const a = O('sine', 120, G(0.6, g)), q = G(0.2, g), b = O('triangle', 240, q), c = O('sawtooth', 120, G(0.6, F('bandpass', 600, 1.2, q))); return { all: [a, b, c], set: (s, t) => q.gain.setTargetAtTime(0.1 + 0.9 * s, t, 0.03) }; },
    // contactor that does not hold
    buzz: g => { const f = F('bandpass', 520, 0.9, g), m = G(0.7, f), a = O('sawtooth', 120, m), l = O('square', 17, G(0.3, m.gain)); return { all: [a, l], set: () => {} }; },
    // piston compressor, value = strokes per second
    comp: g => { const m = G(0.05, F('bandpass', 420, 0.6, g)), n = N(m), k = O('sawtooth', 20, G(0.7, m.gain)), a = O('triangle', 40, G(0.35, F('lowpass', 300, 0.8, g))); return { all: [n, k, a], set: (f, t) => { k.frequency.setTargetAtTime(f, t, 0.1); a.frequency.setTargetAtTime(f * 2, t, 0.1); } }; },
    air: g => { const n = N(F('highpass', 2300, 0.5, G(0.5, g))); return { all: [n], set: () => {} }; },
    water: g => { const n = N(F('bandpass', 480, 0.5, G(0.6, g))); return { all: [n], set: () => {} }; },
    servo: g => { const a = O('sawtooth', 210, F('bandpass', 700, 2, g)); return { all: [a], set: () => {} }; },
    horn: g => { const m = G(0.5, F('lowpass', 2600, 0.7, g)), a = O('square', 820, m), l = O('square', 2.2, G(0.5, m.gain)); return { all: [a, l], set: () => {} }; },
    tone: g => { const a = O('sine', 2400, G(0.5, g)); return { all: [a], set: (f, t) => a.frequency.setTargetAtTime(f || 2400, t, 0.01) }; }
  };
  // short sounds: [kind, start frequency, end frequency, seconds, level, delay]
  const HIT = {
    tap: [['n', 2600, 1800, 0.02, 0.1]], step: [['s', 1050, 1050, 0.07, 0.07], ['s', 1400, 1400, 0.1, 0.07, 0.07]], done: [['s', 660, 660, 0.12, 0.13], ['s', 880, 880, 0.12, 0.13, 0.12], ['s', 1320, 1320, 0.25, 0.13, 0.24]], beep: [['s', 2400, 2400, 0.12, 0.14]],
    sw: [['n', 3200, 1500, 0.035, 0.45], ['s', 300, 160, 0.04, 0.25]], rel: [['n', 4200, 2600, 0.018, 0.35], ['s', 900, 500, 0.02, 0.14]], con: [['n', 1900, 700, 0.05, 0.75], ['s', 190, 80, 0.08, 0.75], ['n', 1300, 900, 0.03, 0.35, 0.045]], cof: [['n', 1500, 600, 0.04, 0.5], ['s', 150, 80, 0.06, 0.45]],
    cb: [['n', 1200, 260, 0.13, 1], ['s', 120, 42, 0.22, 1], ['n', 900, 500, 0.08, 0.5, 0.09]], bang: [['n', 3000, 120, 0.7, 1.7], ['s', 95, 28, 0.5, 1.5], ['n', 7000, 2500, 0.12, 1.1]]
  };
  const hit = k => {
    if (!on || !cx || cx.state !== 'running' || !HIT[k]) return; const t0 = cx.currentTime + 0.005;
    for (const [w, a, b, d, v, l] of HIT[k]) { const t = t0 + (l || 0), g = G(0, out); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + 0.003); g.gain.exponentialRampToValueAtTime(0.0008, t + d + 0.01); let s; if (w === 's') { s = cx.createOscillator(); s.frequency.setValueAtTime(a, t); s.frequency.exponentialRampToValueAtTime(b, t + d); s.connect(g); s.start(t); } else { const f = F('bandpass', a, 0.7, g); f.frequency.setValueAtTime(a, t); f.frequency.exponentialRampToValueAtTime(b, t + d); s = cx.createBufferSource(); s.buffer = noise; s.connect(f); s.start(t, Math.random()); } s.stop(t + d + 0.05); }
  };
  const SV = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5l5 4v-13l-5 4z"/><path d="${d}"/></svg>`;
  ETO.SimSound = (root, get) => {
    let V = {}, P = null, id, al = 0, res = true, st = '';
    const b = document.createElement('button'); b.type = 'button'; b.className = 'ib'; b.dataset.x = 'snd'; const tl = root.querySelector('.sy-tl'); tl.insertBefore(b, tl.children[1] || null);
    const face = () => { b.innerHTML = SV(on ? 'M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11' : 'M16.5 9.5l5 5M21.5 9.5l-5 5'); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); b.setAttribute('aria-label', 'Sound'); b.title = 'Sound: ' + (on ? 'on' : 'off'); };
    const quiet = () => { const t = cx && cx.currentTime; Object.values(V).forEach(v => { v.g.gain.setTargetAtTime(0, t, 0.05); v.all.forEach(o => { try { o.stop(t + 0.35); } catch (e) { /* ignore */ } }); }); V = {}; };
    const wake = e => { if (!on || !boot()) return; if (cx.state !== 'running') cx.resume().catch(() => {}); const q = e.target.closest && e.target.closest('button'); if (q && q !== b && root.classList.contains('on')) hit('tap'); };
    root.addEventListener('pointerdown', wake, true); root.addEventListener('keydown', wake, true); root.addEventListener('click', e => { if (!e.target.closest('[data-x=snd]')) { if (on && boot() && cx.state !== 'running') cx.resume().catch(() => {}); return; } e.stopPropagation(); on = !on; try { localStorage.setItem('eto:snd', on ? '1' : '0'); } catch (x) { /* ignore */ } face(); if (on) { if (boot()) cx.resume().then(() => hit('beep')).catch(() => {}); } else quiet(); }, true); face();
    const T = setInterval(() => {
      if (!root.isConnected) { clearInterval(T); if (cx) quiet(); return; } if (!on || !cx) return;
      const s = root.classList.contains('on') && !document.hidden && root.getClientRects().length ? get() : null; if (!s) { if (Object.keys(V).length) quiet(); P = null; return; }
      const t = cx.currentTime, e = s.e || {}; if (s.id !== id) { id = s.id; P = null; al = 0; } if (P) Object.keys(e).forEach(k => { if (k in P && P[k] !== e[k][0]) hit(e[k][0] || e[k].length < 3 ? e[k][1] : e[k][2]); }); const f = !P; P = {}; Object.keys(e).forEach(k => { P[k] = e[k][0]; });
      const r = root.querySelector('.sy-res').hidden, m = root.querySelector('.sy-msg i'), n = root.dataset.m === 'learn' && m ? m.textContent : ''; if (!f && !r && res) hit('done'); res = r; if (!f && n && st && n !== st && r) hit('step'); st = n;
      al = s.al ? al || t : 0; const v = Object.assign({}, s.v); if (al && t - al < 5) v.horn = ['horn', 0.1]; if (!r) Object.keys(v).forEach(k => { v[k] = [v[k][0], v[k][1] * 0.25, v[k][2]]; });
      Object.keys(v).forEach(k => { const [w, l, x] = v[k]; let q = V[k]; if (!q) { if (!(l > 0.002)) return; const g = G(0, out); q = V[k] = Object.assign({ g }, KIND[w](g)); } q.g.gain.setTargetAtTime(l > 0.002 ? l : 0, t, w === 'tone' || w === 'horn' ? 0.01 : 0.09); if (x !== undefined) q.set(x, t); }); Object.keys(V).forEach(k => { if (!v[k]) V[k].g.gain.setTargetAtTime(0, t, 0.06); });
    }, 90);
    return { hit, get level() { return V; }, get cx() { return cx; }, get out() { return out; } };
  };
  // text for the section "How to use it"
  ETO.SimSound.help = Q => { const q = Q.find(x => x[0] === 'use'), f = q[3]; q[3] = () => f() + '<h3>Sound</h3><p>Engines, motors, contactors, breakers and alarms are heard when they really work in the simulator. The loudspeaker button on the picture switches the sound off and on. Alarms stop by themselves after 5 seconds. The sounds are made by us with the browser, not recorded on board.</p>'; };
})();
