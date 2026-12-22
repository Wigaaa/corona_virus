/* ETO Handbook – 3D model viewer (used by the pages in the “3D Models” section).
   A page calls ETO.v3d.model({ id, title, alt, poster, parts, path, views, build }) to get the HTML; the page engine calls
   ETO.v3d.scan(container) after a section is drawn, and the viewer starts itself. The 3D library (three.min.js) is
   read only when a model is opened, so other pages are not slowed down. */
(function () {
  const REG = {}; let cur = null, libP = null;
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const reduced = () => { try { return matchMedia('(prefers-reduced-motion:reduce)').matches; } catch (e) { return false; } };

  function lib() {
    if (window.T3) return Promise.resolve(window.T3);
    if (!libP) libP = new Promise((ok, no) => {
      const s = document.createElement('script'), src = document.getElementById('t3src');
      if (src) { s.textContent = src.textContent; document.head.appendChild(s); window.T3 ? ok(window.T3) : no(new Error('3D library blocked')); }
      else { s.src = 'assets/three.min.js'; s.onload = () => ok(window.T3); s.onerror = () => no(new Error('3D library not found')); document.head.appendChild(s); }
    });
    return libP;
  }

  function model(o) {
    REG[o.id] = o;
    const tb = (a, i, t, on) => `<button type="button" class="v3-b${on ? ' on' : ''}" data-a="${a}" aria-pressed="${!!on}"><span aria-hidden="true">${i}</span> ${t}</button>`;
    const ar = (m, n, d) => `<button type="button" class="v3-a ${n}" data-m="${m}" aria-label="Arrow ${n}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg></button>`;
    const md = (a, t, d, on) => `<button type="button" data-a="${a}" class="${on ? 'on' : ''}" aria-pressed="${!!on}" title="Arrows ${t.toLowerCase()} the model"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg><span>${t}</span></button>`;
    return `<figure class="v3" data-v3="${o.id}"><figcaption><button type="button" class="v3-bk" data-a="back" aria-label="Back to the whole machine">◀ Back</button><b class="v3-ti">${esc(o.title)}</b><button type="button" class="v3-fs" data-a="fs" aria-label="Full screen" title="Full screen">⤢</button><small>${esc(o.sub || '')}</small></figcaption>
<div class="v3-w"><div class="v3-st" tabindex="0" role="img" aria-label="${esc(o.alt)}"><img class="v3-p" src="${o.poster || ''}" alt=""><div class="v3-tag" hidden></div><div class="v3-ms">Loading the 3D model…</div></div>
<div class="v3-ov"><div class="v3-ar" role="group" aria-label="Arrows: hold to keep moving">${ar('0,1', 'up', 'M5 15l7-7 7 7')}${ar('-1,0', 'left', 'M15 5l-7 7 7 7')}${ar('0,-1', 'down', 'M5 9l7 7 7-7')}${ar('1,0', 'right', 'M9 5l7 7-7 7')}</div>
<div class="v3-md" role="group" aria-label="What the arrows do">${md('mv', 'Move', 'M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3', 1)}${md('tn', 'Turn', 'M19.5 12a7.5 7.5 0 1 1-2.4-5.5M17.5 2.5v4.3h-4.3')}</div>
<div class="v3-z"><button type="button" data-a="out" aria-label="Zoom out">−</button><button type="button" data-a="in" aria-label="Zoom in">＋</button></div></div></div>
<p class="v3-h"></p>
<div class="v3-bar" role="group" aria-label="Model controls">${tb('cut', '✂️', 'Cut open', 1)}${tb('ex', '🧩', 'Take apart')}${tb('run', '▶', 'Run')}${tb('reset', '↺', 'Reset')}</div>
<div class="v3-sb" role="group" aria-label="Part controls"><button type="button" class="v3-b" data-a="pp" aria-label="Previous part">◀ Prev</button><button type="button" class="v3-b" data-a="dt">ℹ️ Details</button><button type="button" class="v3-b" data-a="wh" aria-label="Show where it sits in the machine">📍 Where</button><button type="button" class="v3-b" data-a="pn" aria-label="Next part">Next ▶</button></div>
<div class="v3-pw"><b>${esc(o.pathTitle)}</b><div class="v3-sr"><button type="button" class="v3-b" data-a="pv" aria-label="Previous step">◀</button><button type="button" class="v3-b v3-pl" data-a="play">▶ Play</button><button type="button" class="v3-b" data-a="nx" aria-label="Next step">▶</button><span class="v3-dt" aria-hidden="true">${o.path.map((s, i) => `<i data-i="${i}"></i>`).join('')}</span></div></div>
<div class="v3-in" aria-live="polite"></div>
<div class="v3-ls"><b>Parts – tap one to open it on its own</b><div>${o.parts.map(([k, n], i) => `<button type="button" class="v3-c" data-k="${k}"><i>${i + 1}</i>${esc(n)}</button>`).join('')}</div></div></figure>`;
  }

  // ---- geometry kit: everything is built along the X axis (shaft line), Y is up, +Z is towards the viewer ----
  function kit(T) {
    const groups = [], leads = {};
    const mats = {};
    const mat = (k, c, m = 0.55, r = 0.45) => mats[k + c] || (mats[k + c] = Object.assign(new T.MeshStandardMaterial({ color: c, metalness: m, roughness: r }), { userData: { k } }));
    const K = {
      T, groups, leads, mats,
      ext: (shape, x0, len, seg = 24) => { const g = new T.ExtrudeGeometry(shape, { depth: len, bevelEnabled: false, curveSegments: seg }); g.rotateY(Math.PI / 2); g.translate(x0, 0, 0); return g; },
      // ring sector; angles in degrees, 90 = top, 180 = towards the viewer
      sector: (ri, ro, a0 = 0, a1 = 360) => { const R = Math.PI / 180, s = new T.Shape();
        if (a1 - a0 >= 360) { s.absarc(0, 0, ro, 0, 2 * Math.PI, false); if (ri > 0) { const h = new T.Path(); h.absarc(0, 0, ri, 0, 2 * Math.PI, true); s.holes.push(h); } return s; }
        s.absarc(0, 0, ro, a0 * R, a1 * R, false); s.absarc(0, 0, ri, a1 * R, a0 * R, true); s.closePath(); return s; },
      poly: pts => { const s = new T.Shape(); pts.forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y)); s.closePath(); return s; },
      cyl: (r, x0, len, y = 0, z = 0, seg = 24, r2) => { const g = new T.CylinderGeometry(r2 === undefined ? r : r2, r, len, seg); g.rotateZ(-Math.PI / 2); g.translate(x0 + len / 2, y, z); return g; },
      lathe: (pts, seg = 40) => { const g = new T.LatheGeometry(pts.map(([x, r]) => new T.Vector2(r, x)), seg); g.rotateZ(-Math.PI / 2); return g; },
      box: (x0, y0, z0, x1, y1, z1) => { const g = new T.BoxGeometry(x1 - x0, y1 - y0, z1 - z0); g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); return g; },
      tube: (pts, r, n = 14, rs = 6) => new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p => new T.Vector3(p[0], p[1], p[2]))), n, r, rs, false),
      at: (g, deg) => g.rotateX(deg * Math.PI / 180),
      // position on a circle around the shaft (same angle convention as sector)
      pol: (x, r, deg) => { const a = deg * Math.PI / 180; return [x, r * Math.sin(a), -r * Math.cos(a)]; },
      // ex = where the group goes when taken apart, so = where it goes when only this part is shown (parts made of several pieces)
      group: (k, ex, spin, so) => { const G = { k, ex, spin, so: so || [0, 0, 0], b: {}, add(g, c, m, r, mode) { const M = mat(k, c, m, r), id = M.uuid + (mode || 'a'); (G.b[id] || (G.b[id] = { M, mode: mode || 'a', gs: [] })).gs.push(g); return G; } }; groups.push(G); return G; },
      lead: (id, pts, c, o = {}) => { (leads[id] || (leads[id] = [])).push(Object.assign({ pts, c }, o)); }
    };
    return K;
  }

  function mount(fig) {
    const o = REG[fig.dataset.v3], st = fig.querySelector('.v3-st'), info = fig.querySelector('.v3-in'), tag = fig.querySelector('.v3-tag'), ms = fig.querySelector('.v3-ms'), hint = fig.querySelector('.v3-h');
    // solo = the part shown on its own, wh = “where it sits” (the other parts as ghosts), mode = what the arrows do, det = text open
    const S = { cut: true, ex: false, run: false, sel: null, step: -1, play: 0, fs: false, solo: null, wh: false, mode: 'mv', det: innerWidth >= 900 };
    const part = k => o.parts.find(p => p[0] === k), idx = k => o.parts.findIndex(p => p[0] === k);
    let V = null, dead = false, was = null, skip = false; const lay = [];
    const IDLE = `<span class="v3-id">${o.idle}</span>`, ti = fig.querySelector('.v3-ti'), fsB = fig.querySelector('.v3-fs');
    const text = k => { const [, n, does, fails, check] = part(k); return `<b>${esc(n)}</b><p>${does}</p><p><em>What fails</em>${fails}</p><p><em>What to check</em>${check}</p>`; };

    function paint() { // buttons, chips, info box
      const p = S.solo && part(S.solo);
      fig.classList.toggle('solo', !!p); fig.classList.toggle('nocut', !!(p && V && !V.cuts(S.solo))); fig.classList.toggle('nodet', !!(p && !S.det));
      ti.innerHTML = p ? `${esc(p[1])} <span class="v3-no">${idx(S.solo) + 1} of ${o.parts.length}</span>` : esc(o.title);
      const on = (b, x) => { b.classList.toggle('on', !!x); b.setAttribute('aria-pressed', !!x); };
      fig.querySelectorAll('.v3-bar .v3-b').forEach(b => { const a = b.dataset.a; if (a === 'reset') return; on(b, S[a]); if (a === 'run') b.innerHTML = S.run ? '<span aria-hidden="true">⏸</span> Stop' : '<span aria-hidden="true">▶</span> Run'; });
      on(fig.querySelector('[data-a=dt]'), S.det); on(fig.querySelector('[data-a=wh]'), S.wh); on(fig.querySelector('[data-a=mv]'), S.mode === 'mv'); on(fig.querySelector('[data-a=tn]'), S.mode === 'tn');
      fig.querySelectorAll('.v3-c').forEach(b => b.classList.toggle('on', b.dataset.k === S.sel));
      fig.querySelectorAll('.v3-dt i').forEach((d, i) => d.classList.toggle('on', i === S.step));
      fig.querySelector('.v3-pl').textContent = S.play ? '⏸ Pause' : '▶ Play';
      hint.textContent = S.fs ? 'Drag to turn, two fingers to zoom. Tap a part to open it.' : 'Drag sideways to turn. Hold an arrow to move. Tap a part to open it on the full screen.';
      if (S.step >= 0) { const s = o.path[S.step]; info.innerHTML = `<b>Step ${S.step + 1} of ${o.path.length} – ${s.t}</b>${s.d}`; }
      else if (S.solo || S.sel) info.innerHTML = text(S.solo || S.sel);
      else info.innerHTML = S.run && o.runText ? `<b>Running</b>${o.runText}` : IDLE;
    }

    function act(a) {
      if (a === 'in' || a === 'out') { if (V) V.zoom(a === 'in' ? 0.8 : 1.25); return; }
      if (a === 'mv' || a === 'tn') { S.mode = a; paint(); return; }
      if (a === 'back') { endSolo(); return; }
      if (S.solo) { // buttons of the single-part view
        if (a === 'pp' || a === 'pn') { const n = o.parts.length; solo(o.parts[(idx(S.solo) + (a === 'pn' ? 1 : n - 1)) % n][0]); return; }
        if (a === 'cut') S.cut = !S.cut; else if (a === 'dt') S.det = !S.det; else if (a === 'wh') { S.wh = !S.wh; S.cut = S.wh || soloCut(S.solo); } else if (a === 'reset') { S.wh = false; S.cut = soloCut(S.solo); }
        paint(); if (V) { V.apply(); if (a === 'wh' || a === 'reset') V.home(); if (a === 'dt') { V.size(); V.home(true); } }
        return;
      }
      if (a === 'cut') { S.cut = !S.cut; if (!S.cut) stop(); }
      else if (a === 'ex') { S.ex = !S.ex; if (S.ex) { S.run = false; stop(); } if (V) V.home(); }
      else if (a === 'run') { S.run = !S.run; if (S.run && S.ex) { S.ex = false; if (V) V.home(); } if (!S.run) stop(); }
      else if (a === 'reset') { stop(); Object.assign(S, { cut: true, ex: false, run: false, sel: null }); if (V) V.home(); }
      else if (a === 'fs') { full(!S.fs); return; }
      else if (a === 'nx' || a === 'pv') { pause(); step(S.step + (a === 'nx' ? 1 : -1)); return; }
      else if (a === 'play') { if (S.play) { pause(); paint(); } else { step(S.step + 1 >= o.path.length ? 0 : S.step + 1); S.play = setInterval(() => { if (dead) return pause(); if (S.step + 1 >= o.path.length) { pause(); paint(); } else step(S.step + 1); }, 6000); paint(); } return; }
      paint(); if (V) V.apply();
    }
    function pause() { if (S.play) clearInterval(S.play); S.play = 0; }
    function stop() { pause(); S.step = -1; }
    function step(i) {
      const n = o.path.length, from = S.step; S.step = (i + n) % n; S.sel = null; S.cut = true; S.run = !reduced();
      const wasEx = S.ex; S.ex = false; paint(); if (V) { V.apply(); if (from < 0 || wasEx) V.home(); }
    }

    // ---- full screen and single-part view. Each one adds a step to the history, so the phone's back button closes it
    const push = () => { let h = false; try { history.pushState({ v3: 1 }, '', location.href); h = true; } catch (e) { /* ignore */ } lay.push(h); };
    const pop = via => { if (lay.pop() && !via) { skip = true; setTimeout(() => { skip = false; }, 500); try { history.back(); } catch (e) { /* ignore */ } } };
    function screen(on) { S.fs = on; fig.classList.toggle('fs', on); document.documentElement.classList.toggle('v3-on', on); fsB.textContent = on ? '✕' : '⤢'; fsB.setAttribute('aria-label', on ? 'Close full screen' : 'Full screen'); }
    function full(on, via) { if (on === S.fs) return; on ? push() : pop(via); screen(on); paint(); if (V) { V.touch(); V.size(); V.home(true); } }
    const soloCut = k => !!(o.soloCut && o.soloCut.includes(k)); // parts that show nothing when closed (terminal box)
    function solo(k) {
      if (!V) { S.sel = S.sel === k ? null : k; stop(); paint(); return; } // no 3D: text only
      if (!S.solo) { pause(); was = { cut: S.cut, ex: S.ex, run: S.run, step: S.step, fs: S.fs, cam: V.cam(), el: document.activeElement }; push(); if (!S.fs) screen(true); }
      Object.assign(S, { solo: k, sel: null, cut: soloCut(k), run: false, step: -1, wh: false });
      paint(); V.touch(); V.size(); V.apply(); V.home(true); fig.querySelector('.v3-bk').focus({ preventScroll: true });
    }
    function endSolo(via) {
      if (!S.solo) return; const w = was; was = null; pop(via);
      Object.assign(S, { solo: null, wh: false, cut: w.cut, ex: w.ex, run: w.run, step: w.step }); if (!w.fs) screen(false);
      paint(); if (V) { V.touch(); V.size(); V.apply(); V.cam(w.cam); } if (w.el && w.el.focus) w.el.focus({ preventScroll: true });
    }
    const onPop = () => { if (skip) { skip = false; return; } if (S.solo) endSolo(true); else if (S.fs) full(false, true); };
    const onKey = e => { if (e.key !== 'Escape') return; if (S.solo) endSolo(); else if (S.fs) full(false); };
    window.addEventListener('popstate', onPop); document.addEventListener('keydown', onKey);

    fig.addEventListener('click', e => {
      const b = e.target.closest('[data-a]'), c = e.target.closest('.v3-c'), d = e.target.closest('.v3-dt i'), m = e.target.closest('[data-m]');
      if (b) act(b.dataset.a); else if (c) solo(c.dataset.k); else if (d) { pause(); step(+d.dataset.i); }
      else if (m && e.detail === 0 && V) nudge(m.dataset.m); // keyboard: one short push
    });
    // arrows: one touch = one step, hold = keep going
    const nudge = m => { const [x, y] = m.split(',').map(Number); V.push(x, y); setTimeout(() => { if (V) V.push(0, 0); }, 160); };
    fig.querySelectorAll('.v3-a').forEach(b => {
      let t0 = 0; const end = () => { if (!t0) return; const w = Math.max(0, 160 - (performance.now() - t0)); t0 = 0; b.classList.remove('dn'); setTimeout(() => { if (V && !fig.querySelector('.v3-a.dn')) V.push(0, 0); }, w); };
      b.addEventListener('pointerdown', e => { if (!V || e.button) return; t0 = performance.now(); b.classList.add('dn'); try { b.setPointerCapture(e.pointerId); } catch (x) { /* ignore */ } const [x, y] = b.dataset.m.split(',').map(Number); V.push(x, y); });
      ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(n => b.addEventListener(n, end)); b.addEventListener('contextmenu', e => e.preventDefault());
    });
    st.addEventListener('keydown', e => { if (!V) return; const m = { ArrowLeft: '-1,0', ArrowRight: '1,0', ArrowUp: '0,1', ArrowDown: '0,-1' }[e.key]; if (m) { e.preventDefault(); nudge(m); } else if (e.key === '+' || e.key === '=') V.zoom(0.8); else if (e.key === '-') V.zoom(1.25); });
    paint();

    const api = { fig, S, act, solo, endSolo, step, get V() { return V; }, dispose() { dead = true; pause(); window.removeEventListener('popstate', onPop); document.removeEventListener('keydown', onKey); document.documentElement.classList.remove('v3-on'); if (V) V.dispose(); V = null; } };

    const fail = m => { ms.hidden = false; ms.className = 'v3-ms v3-er'; ms.textContent = m; fig.classList.add('no3d'); st.classList.remove('on'); };
    // let the page paint first, then read the library
    setTimeout(() => {
      if (dead) return;
      const probe = document.createElement('canvas'), gl = window.WebGL2RenderingContext && probe.getContext('webgl2');
      if (!gl) return fail('This device or browser cannot show 3D. The picture and the parts list still work.');
      const lose = gl.getExtension('WEBGL_lose_context'); if (lose) lose.loseContext();
      lib().then(T => { if (!dead) { V = view(T); ms.hidden = true; st.classList.add('on'); paint(); } }).catch(e => { console.warn('3D model: ' + e.message); fail('The 3D model could not start here. The picture and the parts list still work.'); });
    }, 60);

    function view(T) {
      const K = kit(T); o.build(K);
      const R = new T.WebGLRenderer({ antialias: true, alpha: true });
      R.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.05; R.outputColorSpace = T.SRGBColorSpace;
      const cv = R.domElement; cv.setAttribute('aria-hidden', 'true'); st.insertBefore(cv, tag);
      const sc = new T.Scene(), pm = new T.PMREMGenerator(R), room = new T.RoomEnvironment(); sc.environment = pm.fromScene(room, 0.04).texture; sc.environmentIntensity = 0.75; pm.dispose();
      sc.add(new T.HemisphereLight(0xffffff, 0x8090a0, 0.7)); const sun = new T.DirectionalLight(0xffffff, 1.7); sun.position.set(4, 7, 6); sc.add(sun);
      const cam = new T.PerspectiveCamera(32, 1, 0.05, 200), C = new T.OrbitControls(cam, cv);
      C.enableDamping = true; C.dampingFactor = 0.12; C.minDistance = 1.2; C.maxDistance = 60; C.rotateSpeed = 0.9;
      const meshes = [];
      K.groups.forEach(G => {
        G.o = new T.Group(); G.o.userData.G = G; sc.add(G.o);
        Object.values(G.b).forEach(b => {
          const gs = b.gs.map(g => { const n = g.index ? g.toNonIndexed() : g; Object.keys(n.attributes).forEach(a => { if (a !== 'position' && a !== 'normal') n.deleteAttribute(a); }); return n; });
          const m = new T.Mesh(T.mergeGeometries(gs), b.M); m.userData = { k: G.k, mode: b.mode }; G.o.add(m); meshes.push(m); gs.forEach(g => g.dispose());
        }); delete G.b;
      });
      // leads (current paths) and air arrows: tube + arrow head + moving beads
      const L = [];
      Object.entries(K.leads).forEach(([id, arr]) => arr.forEach(l => {
        const cu = new T.CatmullRomCurve3(l.pts.map(p => new T.Vector3(p[0], p[1], p[2])), false, 'centripetal'), g = new T.Group(), r = l.r || 0.028;
        const M = new T.MeshStandardMaterial({ color: l.c, emissive: l.c, emissiveIntensity: 0.3, roughness: 0.6, metalness: 0 });
        if (l.dash) { const n = l.dash; for (let i = 0; i < n; i++) { const a = i / n, b = (i + 0.55) / n; const sub = new T.CatmullRomCurve3([0, 0.5, 1].map(q => cu.getPointAt(a + (b - a) * q))); g.add(new T.Mesh(new T.TubeGeometry(sub, 4, r, 6, false), M)); } } else g.add(new T.Mesh(new T.TubeGeometry(cu, 40, r, 8, false), M));
        const hd = new T.Mesh(new T.CylinderGeometry(0, r * 3.4, r * 8, 14), M), tn = cu.getTangentAt(1); hd.position.copy(cu.getPointAt(1)).addScaledVector(tn, r * 1.5); hd.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), tn); g.add(hd);
        const beads = [0, 1, 2].map(() => { const b = new T.Mesh(new T.SphereGeometry(r * 2, 12, 8), M); g.add(b); return b; });
        g.visible = false; (l.spin ? K.groups.find(G => G.spin).o : sc).add(g); L.push({ id, g, cu, beads });
      }));

      const v = {}, box = new T.Box3(), tmp = new T.Vector3(), UP = new T.Vector3(0, 1, 0);
      let raf = 0, last = 0, exT = S.ex ? 1 : 0, exE = exT, ang = 0, fly = null, seen = true, ph = 0;
      const alone = () => S.solo && !S.wh; // only one part on the screen
      const set = (G, e, a) => { const q = alone() ? G.so : G.ex, f = alone() ? 1 : S.solo ? 0 : e; G.o.position.set(q[0] * f, q[1] * f, q[2] * f); if (G.spin) G.o.rotation.x = S.solo ? 0 : a; };
      const place = () => K.groups.forEach(G => set(G, exE, ang));
      const visBox = (keys, t) => { box.makeEmpty(); K.groups.forEach(G => { if (keys ? !keys.includes(G.k) : !G.o.visible) return; set(G, t, 0); G.o.updateMatrixWorld(true); G.o.children.forEach(m => { if (m.isMesh && m.visible) box.expandByObject(m); }); set(G, exE, ang); }); return box.clone(); };
      // camera distance so that the whole box is inside the picture
      const fit = (b, dir, mg, mw) => { const c = b.getCenter(new T.Vector3()), d = dir.clone().normalize(), rt = new T.Vector3(0, 1, 0).cross(d).normalize(), up = d.clone().cross(rt), tv = Math.tan(cam.fov * Math.PI / 360), th = tv * cam.aspect; let D = 0;
        for (let i = 0; i < 8; i++) { tmp.set(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z).sub(c); const f = tmp.dot(d); D = Math.max(D, (Math.abs(tmp.dot(rt)) / th + f) * mw, (Math.abs(tmp.dot(up)) / tv + f) * mg); }
        return { t: c, p: c.clone().addScaledVector(d, D), r: b.getSize(new T.Vector3()).length() / 2 }; };
      // the arrows and two-finger moves cannot push the model out of the picture
      const hold = q => { C.cursor.copy(q.t); C.maxTargetRadius = q.r; };
      const go = (q, quick) => { C.minDistance = Math.min(1.2, q.r * 0.6); C.maxTargetRadius = Infinity; if (quick || reduced()) { cam.position.copy(q.p); C.target.copy(q.t); hold(q); C.update(); fly = null; } else fly = { t: 0, q, p0: cam.position.clone(), t0: C.target.clone() }; kick(); };
      const land = () => { if (fly) { hold(fly.q); fly = null; } };
      v.home = quick => { const pv = alone() && o.views.parts && o.views.parts[S.solo], d = alone() ? pv || o.views.part : o.views[S.ex && !S.solo ? 'ex' : 'home']; vis(); place(); go(fit(visBox(null, S.ex ? 1 : 0), new T.Vector3(d[0], d[1], d[2]), alone() ? 1.04 : S.ex && !S.solo ? 0.93 : 0.86, alone() ? 1.04 : 1), quick); };
      v.cam = c => { if (c) { fly = null; C.minDistance = c.m; cam.position.copy(c.p); C.target.copy(c.t); C.cursor.copy(c.c); C.maxTargetRadius = c.r; C.update(); kick(); return c; } const q = fly && fly.q; return { p: (q ? q.p : cam.position).clone(), t: (q ? q.t : C.target).clone(), c: (q ? q.t : C.cursor).clone(), r: q ? q.r : C.maxTargetRadius, m: C.minDistance }; };
      v.cuts = k => meshes.some(m => m.userData.k === k && m.userData.mode === 'c');
      v.zoom = f => { land(); tmp.copy(cam.position).sub(C.target); const l = Math.min(Math.max(tmp.length() * f, C.minDistance), C.maxDistance); cam.position.copy(C.target).add(tmp.setLength(l)); kick(); };
      const orbit = (a, p) => { tmp.copy(cam.position).sub(C.target); tmp.applyAxisAngle(UP, -a); const rt = UP.clone().cross(tmp).normalize(), pol = tmp.angleTo(UP); if (pol + p > 0.1 && pol + p < 3.04) tmp.applyAxisAngle(rt, p); cam.position.copy(C.target).add(tmp); };
      const pan = (x, y) => { tmp.copy(cam.position).sub(C.target); const h = 2 * tmp.length() * Math.tan(cam.fov * Math.PI / 360), rt = UP.clone().cross(tmp).normalize(), up = tmp.normalize().cross(rt), d = rt.multiplyScalar(-x * h).addScaledVector(up, -y * h); cam.position.add(d); C.target.add(d); };
      const vel = { x: 0, y: 0, tx: 0, ty: 0 }; // arrow speed now and wanted
      v.push = (x, y) => { land(); vel.tx = x; vel.ty = y; if (x || y) { vel.x = x * 0.6; vel.y = y * 0.6; if (!raf) last = performance.now(); } kick(); }; // speed follows real time, so a slow phone moves as far as a fast one
      v.touch = () => { cv.style.touchAction = S.fs ? 'none' : 'pan-y'; C.enablePan = S.fs; };
      v.size = () => { const w = st.clientWidth, h = st.clientHeight; if (!w || !h) return; R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); kick(); };
      const vis = () => meshes.forEach(m => { m.visible = m.userData.mode === 'a' || (m.userData.mode === 'c') === S.cut; }) || K.groups.forEach(G => { G.o.visible = !alone() || G.k === S.solo; });
      const skin = () => {
        const s = S.step >= 0 ? o.path[S.step] : null, on = s ? s.on : S.wh ? [S.solo] : [], gh = s || S.wh;
        Object.values(K.mats).forEach(M => {
          const k = M.userData.k, hit = on.includes(k), g = gh && !hit;
          M.emissive.set(hit ? (s ? 0x16a34a : 0xf59e0b) : 0x000000); M.emissiveIntensity = hit ? (s ? 0.16 : 0.1) : 0;
          if (M.transparent !== !!g) { M.transparent = !!g; M.depthWrite = !g; M.needsUpdate = true; } M.opacity = g ? (s ? 0.13 : 0.1) : 1;
        });
        L.forEach(l => { l.g.visible = s ? !!(s.leads && s.leads.includes(l.id)) : l.id === 'air' && S.run && !S.ex && !S.solo; });
      };
      v.apply = () => { vis(); skin(); kick(); };
      const label = () => {
        const k = S.wh && S.solo; if (!k) { tag.hidden = true; return; }
        const b = visBox([k], exE), w = st.clientWidth, h = st.clientHeight; b.getCenter(tmp); tmp.y = b.max.y; tmp.project(cam);
        tag.hidden = false; tag.textContent = part(k)[1]; const tw = tag.offsetWidth / 2 + 6, x = Math.min(Math.max((tmp.x + 1) / 2 * w, tw), w - tw), y = Math.min(Math.max((1 - tmp.y) / 2 * h - 8, 34), h - 8); tag.style.transform = `translate(${x}px,${y}px) translate(-50%,-100%)`;
      };
      const frame = now => {
        raf = 0; if (dead) return; if (!st.isConnected) { api.dispose(); if (cur === api) cur = null; return; }
        const real = Math.min(Math.max((now - last) / 1000, 0), 0.3), dt = Math.min(real, 0.05) || 0.016; last = now; let more = false;
        const want = S.ex ? 1 : 0; if (exT !== want && !S.solo) { exT = reduced() ? want : want > exT ? Math.min(1, exT + dt * 1.1) : Math.max(0, exT - dt * 1.4); more = true; }
        if (S.run) { ang += dt * 1.5; ph = (ph + dt * 0.45) % 1; more = true; }
        exE = exT * exT * (3 - 2 * exT); place();
        L.forEach(l => { if (l.g.visible) l.beads.forEach((b, i) => b.position.copy(l.cu.getPointAt((ph + i / 3) % 1))); });
        if (fly) { fly.t = Math.min(1, fly.t + dt * 1.5); const q = fly.t * fly.t * (3 - 2 * fly.t); cam.position.lerpVectors(fly.p0, fly.q.p, q); C.target.lerpVectors(fly.t0, fly.q.t, q); if (fly.t >= 1) land(); more = true; }
        if (vel.tx || vel.ty || vel.x || vel.y) { const f = 1 - Math.exp(-real * 12); vel.x += (vel.tx - vel.x) * f; vel.y += (vel.ty - vel.y) * f; if (!vel.tx && !vel.ty && Math.hypot(vel.x, vel.y) < 0.02) vel.x = vel.y = 0; else if (S.mode === 'mv') pan(vel.x * real * 0.5, vel.y * real * 0.5); else orbit(vel.x * real * 1.3, vel.y * real * 1.1); more = true; }
        if (C.update()) more = true;
        R.render(sc, cam); label();
        if (more && seen && st.clientWidth) kick();
      };
      const kick = () => { if (!raf && !dead) raf = requestAnimationFrame(frame); };
      C.addEventListener('change', kick); C.addEventListener('start', () => { land(); kick(); });
      // the page keeps scrolling with the mouse wheel; the wheel zooms only in full screen or with Ctrl
      const wheel = e => { if (!S.fs && !e.ctrlKey) e.stopPropagation(); }; st.addEventListener('wheel', wheel, { capture: true, passive: true });
      // tap = pick a part
      let dn = null; const ray = new T.Raycaster();
      cv.addEventListener('pointerdown', e => { dn = { x: e.clientX, y: e.clientY, t: e.timeStamp }; });
      cv.addEventListener('pointerup', e => {
        if (!dn || Math.hypot(e.clientX - dn.x, e.clientY - dn.y) > 8 || e.timeStamp - dn.t > 700) return; dn = null;
        const r = cv.getBoundingClientRect(); ray.setFromCamera(new T.Vector2((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2), cam);
        if (alone()) return;
        const h = ray.intersectObjects(meshes.filter(m => m.visible && m.material.opacity > 0.5), false)[0] || ray.intersectObjects(meshes.filter(m => m.visible), false)[0];
        if (h) solo(h.object.userData.k);
      });
      cv.addEventListener('webglcontextlost', e => { e.preventDefault(); if (!dead) { const f = fail; api.dispose(); f('The 3D view was stopped by the device. Reopen this section to start it again.'); } });
      const ro = new ResizeObserver(() => v.size()); ro.observe(st);
      const io = new IntersectionObserver(x => { seen = x[x.length - 1].isIntersecting; if (seen) { last = performance.now(); kick(); } }); io.observe(st);
      v.dispose = () => { ro.disconnect(); io.disconnect(); if (raf) cancelAnimationFrame(raf); C.dispose(); meshes.forEach(m => m.geometry.dispose()); Object.values(K.mats).forEach(m => m.dispose()); L.forEach(l => l.g.children.forEach(m => m.geometry.dispose())); sc.environment && sc.environment.dispose(); R.dispose(); cv.remove(); if (R.forceContextLoss) R.forceContextLoss(); };
      v.seen = () => { const b = visBox(null, exE), q = { keys: [...new Set(K.groups.filter(G => G.o.visible).map(G => G.k))], x: 0, y: 0, w: 0, h: 0, a: Math.atan2(cam.position.x - C.target.x, cam.position.z - C.target.z) }; let x0 = 9, x1 = -9, y0 = 9, y1 = -9; cam.updateMatrixWorld();
        for (let i = 0; i < 8; i++) { tmp.set(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z).project(cam); x0 = Math.min(x0, tmp.x); x1 = Math.max(x1, tmp.x); y0 = Math.min(y0, tmp.y); y1 = Math.max(y1, tmp.y); }
        q.x = (x0 + x1) / 2; q.y = (y0 + y1) / 2; q.w = (x1 - x0) / 2; q.h = (y1 - y0) / 2; return q; };
      v.stats = () => ({ tris: R.info.render.triangles, calls: R.info.render.calls });
      v.snap = (w, h, type, q) => { R.setPixelRatio(1); R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); exE = exT = S.ex ? 1 : 0; place(); v.home(true); v.zoom(1.12); C.update(); R.render(sc, cam); const u = cv.toDataURL(type, q); R.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); v.size(); return u; };
      v.touch(); v.size(); vis(); skin(); place(); v.home(true); R.render(sc, cam);
      return v;
    }
    return api;
  }

  function scan(el) { if (cur) { cur.dispose(); cur = null; } const f = el && el.querySelector && el.querySelector('.v3'); if (f) cur = mount(f); }
  ETO.v3d = { model, scan, get cur() { return cur; } };
})();
