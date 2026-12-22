/* ETO Handbook – 3D model viewer (used by the pages in the “3D Models” group).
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
    return `<figure class="v3" data-v3="${o.id}"><figcaption><b>${esc(o.title)}</b><button type="button" class="v3-fs" data-a="fs" aria-label="Full screen" title="Full screen">⤢</button><small>${esc(o.sub || '')}</small></figcaption>
<div class="v3-st" tabindex="0" role="img" aria-label="${esc(o.alt)}"><img class="v3-p" src="${o.poster || ''}" alt=""><div class="v3-tag" hidden></div><div class="v3-ms">Loading the 3D model…</div></div>
<div class="v3-z"><p class="v3-h"></p><button type="button" data-a="in" aria-label="Zoom in">＋</button><button type="button" data-a="out" aria-label="Zoom out">−</button></div>
<div class="v3-bar" role="group" aria-label="Model controls">${tb('cut', '✂️', 'Cut open', 1)}${tb('ex', '🧩', 'Take apart')}${tb('run', '▶', 'Run')}${tb('reset', '↺', 'Reset')}</div>
<div class="v3-pw"><b>${esc(o.pathTitle)}</b><div class="v3-sr"><button type="button" class="v3-b" data-a="pv" aria-label="Previous step">◀</button><button type="button" class="v3-b v3-pl" data-a="play">▶ Play</button><button type="button" class="v3-b" data-a="nx" aria-label="Next step">▶</button><span class="v3-dt" aria-hidden="true">${o.path.map((s, i) => `<i data-i="${i}"></i>`).join('')}</span></div></div>
<div class="v3-in" aria-live="polite"></div>
<div class="v3-ls"><b>Parts – tap one to find it</b><div>${o.parts.map(([k, n], i) => `<button type="button" class="v3-c" data-k="${k}"><i>${i + 1}</i>${esc(n)}</button>`).join('')}</div></div></figure>`;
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
      group: (k, ex, spin) => { const G = { k, ex, spin, b: {}, add(g, c, m, r, mode) { const M = mat(k, c, m, r), id = M.uuid + (mode || 'a'); (G.b[id] || (G.b[id] = { M, mode: mode || 'a', gs: [] })).gs.push(g); return G; } }; groups.push(G); return G; },
      lead: (id, pts, c, o = {}) => { (leads[id] || (leads[id] = [])).push(Object.assign({ pts, c }, o)); }
    };
    return K;
  }

  function mount(fig) {
    const o = REG[fig.dataset.v3], st = fig.querySelector('.v3-st'), info = fig.querySelector('.v3-in'), tag = fig.querySelector('.v3-tag'), ms = fig.querySelector('.v3-ms'), hint = fig.querySelector('.v3-h');
    const S = { cut: true, ex: false, run: false, sel: null, step: -1, play: 0, fs: false };
    const part = k => o.parts.find(p => p[0] === k);
    let V = null, dead = false;
    const IDLE = `<span class="v3-id">${o.idle}</span>`;
    const setHint = () => { hint.textContent = S.fs ? 'Drag to turn, two fingers to zoom. Tap a part to read about it.' : 'Drag sideways to turn. Tap a part to read about it. ⤢ gives full screen.'; };
    setHint(); info.innerHTML = IDLE;

    function paint() { // buttons, chips, info box
      fig.querySelectorAll('.v3-bar .v3-b').forEach(b => { const a = b.dataset.a; if (a === 'reset') return; const on = !!S[a]; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); if (a === 'run') b.innerHTML = on ? '<span aria-hidden="true">⏸</span> Stop' : '<span aria-hidden="true">▶</span> Run'; });
      fig.querySelectorAll('.v3-c').forEach(b => b.classList.toggle('on', b.dataset.k === S.sel));
      fig.querySelectorAll('.v3-dt i').forEach((d, i) => d.classList.toggle('on', i === S.step));
      fig.querySelector('.v3-pl').textContent = S.play ? '⏸ Pause' : '▶ Play';
      if (S.step >= 0) { const s = o.path[S.step]; info.innerHTML = `<b>Step ${S.step + 1} of ${o.path.length} – ${s.t}</b>${s.d}`; }
      else if (S.sel) { const [, n, does, fails, check] = part(S.sel); info.innerHTML = `<b>${esc(n)}</b><p>${does}</p><p><em>What fails</em>${fails}</p><p><em>What to check</em>${check}</p>`; }
      else info.innerHTML = S.run && o.runText ? `<b>Running</b>${o.runText}` : IDLE;
    }

    function act(a) {
      if (a === 'cut') { S.cut = !S.cut; if (!S.cut) stop(); }
      else if (a === 'ex') { S.ex = !S.ex; if (S.ex) { S.run = false; stop(); } S.sel = null; if (V) V.home(); }
      else if (a === 'run') { S.run = !S.run; if (S.run && S.ex) { S.ex = false; if (V) V.home(); } if (!S.run) stop(); else if (S.step < 0) S.sel = null; }
      else if (a === 'reset') { stop(); Object.assign(S, { cut: true, ex: false, run: false, sel: null }); if (V) V.home(); }
      else if (a === 'in' || a === 'out') { if (V) V.zoom(a === 'in' ? 0.8 : 1.25); return; }
      else if (a === 'fs') { full(!S.fs); return; }
      else if (a === 'nx' || a === 'pv') { pause(); step(S.step + (a === 'nx' ? 1 : -1)); return; }
      else if (a === 'play') { if (S.play) { pause(); paint(); } else { step(S.step + 1 >= o.path.length ? 0 : S.step + 1); S.play = setInterval(() => { if (dead) return pause(); if (S.step + 1 >= o.path.length) { pause(); paint(); } else step(S.step + 1); }, 6000); paint(); } return; }
      paint(); if (V) V.apply();
    }
    function pause() { if (S.play) clearInterval(S.play); S.play = 0; }
    function stop() { pause(); S.step = -1; }
    function step(i) {
      const n = o.path.length, was = S.step; S.step = (i + n) % n; S.sel = null; S.cut = true; S.run = !reduced();
      const wasEx = S.ex; S.ex = false; paint(); if (V) { V.apply(); if (was < 0 || wasEx) V.home(); }
    }
    function select(k, fly) {
      stop(); S.sel = S.sel === k && fly ? null : k; paint();
      if (V) { V.ghost = !!(fly && S.sel); V.apply(); if (fly) S.sel ? V.focus(S.sel) : V.home(); }
    }
    function full(on, viaBack) {
      if (on === S.fs) return; S.fs = on; fig.classList.toggle('fs', on); document.documentElement.classList.toggle('v3-on', on);
      fig.querySelector('.v3-fs').textContent = on ? '✕' : '⤢'; fig.querySelector('.v3-fs').setAttribute('aria-label', on ? 'Close full screen' : 'Full screen');
      if (on) { try { history.pushState({ v3: 1 }, '', location.href); } catch (e) { /* ignore */ } } else if (!viaBack) { try { history.back(); } catch (e) { /* ignore */ } }
      setHint(); if (V) { V.touch(); V.size(); V.home(true); }
    }
    const onPop = () => { if (S.fs) full(false, true); };
    const onKey = e => { if (e.key === 'Escape' && S.fs) full(false); };
    window.addEventListener('popstate', onPop); document.addEventListener('keydown', onKey);

    fig.addEventListener('click', e => {
      const b = e.target.closest('[data-a]'), c = e.target.closest('.v3-c'), d = e.target.closest('.v3-dt i');
      if (b) act(b.dataset.a); else if (c) { select(c.dataset.k, true); if (S.fs || innerWidth < 760) st.scrollIntoView({ block: 'nearest', behavior: reduced() ? 'auto' : 'smooth' }); } else if (d) { pause(); step(+d.dataset.i); }
    });
    st.addEventListener('keydown', e => { if (!V) return; const m = { ArrowLeft: [-0.15, 0], ArrowRight: [0.15, 0], ArrowUp: [0, -0.12], ArrowDown: [0, 0.12] }[e.key]; if (m) { e.preventDefault(); V.orbit(m[0], m[1]); } else if (e.key === '+' || e.key === '=') V.zoom(0.8); else if (e.key === '-') V.zoom(1.25); });

    const api = { fig, S, act, select, step, get V() { return V; }, dispose() { dead = true; pause(); window.removeEventListener('popstate', onPop); document.removeEventListener('keydown', onKey); document.documentElement.classList.remove('v3-on'); if (V) V.dispose(); V = null; } };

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
      const cam = new T.PerspectiveCamera(32, 1, 0.1, 200), C = new T.OrbitControls(cam, cv);
      C.enableDamping = true; C.dampingFactor = 0.12; C.minDistance = 1.2; C.maxDistance = 60; C.rotateSpeed = 0.9;
      const meshes = [];
      K.groups.forEach(G => {
        G.o = new T.Group(); sc.add(G.o);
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

      const v = { ghost: false }, box = new T.Box3(), tmp = new T.Vector3();
      let raf = 0, last = 0, exT = S.ex ? 1 : 0, exE = exT, ang = 0, fly = null, seen = true, ph = 0;
      const place = () => K.groups.forEach(G => { G.o.position.set(G.ex[0] * exE, G.ex[1] * exE, G.ex[2] * exE); if (G.spin) G.o.rotation.x = ang; });
      const visBox = (keys, t) => { box.makeEmpty(); K.groups.forEach(G => { if (keys && !keys.includes(G.k)) return; const p = G.o.position.clone(), r = G.o.rotation.x; G.o.position.set(G.ex[0] * t, G.ex[1] * t, G.ex[2] * t); G.o.rotation.x = 0; G.o.updateMatrixWorld(true); G.o.children.forEach(m => { if (m.isMesh && m.visible) box.expandByObject(m); }); G.o.position.copy(p); G.o.rotation.x = r; }); return box.clone(); };
      // camera distance so that the whole box is inside the picture
      const fit = (b, dir, mg) => { const c = b.getCenter(new T.Vector3()), d = dir.clone().normalize(), rt = new T.Vector3(0, 1, 0).cross(d).normalize(), up = d.clone().cross(rt), tv = Math.tan(cam.fov * Math.PI / 360), th = tv * cam.aspect; let D = 0;
        for (let i = 0; i < 8; i++) { tmp.set(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z).sub(c); const f = tmp.dot(d); D = Math.max(D, Math.abs(tmp.dot(rt)) / th + f, Math.abs(tmp.dot(up)) / tv + f); }
        return { t: c, p: c.clone().addScaledVector(d, D * mg) }; };
      const go = (q, quick) => { if (quick || reduced()) { cam.position.copy(q.p); C.target.copy(q.t); C.update(); fly = null; } else fly = { t: 0, p0: cam.position.clone(), t0: C.target.clone(), p1: q.p, t1: q.t }; kick(); };
      v.home = quick => { const d = o.views[S.ex ? 'ex' : 'home']; v.ghost = false; vis(); go(fit(visBox(null, S.ex ? 1 : 0), new T.Vector3(d[0], d[1], d[2]), S.ex ? 0.93 : 0.86), quick); };
      v.focus = k => { const d = (o.views.parts && o.views.parts[k]) || o.views[S.ex ? 'ex' : 'home']; vis(); go(fit(visBox([k], S.ex ? 1 : 0), new T.Vector3(d[0], d[1], d[2]), k === o.big ? 1 : 1.55)); };
      v.zoom = f => { tmp.copy(cam.position).sub(C.target); const l = Math.min(Math.max(tmp.length() * f, C.minDistance), C.maxDistance); cam.position.copy(C.target).add(tmp.setLength(l)); fly = null; kick(); };
      v.orbit = (a, p) => { tmp.copy(cam.position).sub(C.target); tmp.applyAxisAngle(new T.Vector3(0, 1, 0), -a); const rt = new T.Vector3(0, 1, 0).cross(tmp).normalize(), pol = tmp.angleTo(new T.Vector3(0, 1, 0)); if (pol + p > 0.1 && pol + p < 3.04) tmp.applyAxisAngle(rt, p); cam.position.copy(C.target).add(tmp); fly = null; kick(); };
      v.touch = () => { cv.style.touchAction = S.fs ? 'none' : 'pan-y'; C.enablePan = S.fs; };
      v.size = () => { const w = st.clientWidth, h = st.clientHeight; if (!w || !h) return; R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); kick(); };
      const vis = () => meshes.forEach(m => { m.visible = m.userData.mode === 'a' || (m.userData.mode === 'c') === S.cut; });
      const skin = () => {
        const s = S.step >= 0 ? o.path[S.step] : null, on = s ? s.on : S.sel ? [S.sel] : [], gh = s || v.ghost;
        Object.values(K.mats).forEach(M => {
          const k = M.userData.k, hit = on.includes(k), g = gh && !hit;
          M.emissive.set(hit ? (s ? 0x16a34a : 0xf59e0b) : 0x000000); M.emissiveIntensity = hit ? (s ? 0.16 : gh ? 0.1 : 0.42) : 0;
          if (M.transparent !== !!g) { M.transparent = !!g; M.depthWrite = !g; M.needsUpdate = true; } M.opacity = g ? (s ? 0.13 : 0.1) : 1;
        });
        L.forEach(l => { l.g.visible = s ? !!(s.leads && s.leads.includes(l.id)) : l.id === 'air' && S.run && !S.ex; });
      };
      v.apply = () => { if (!S.sel) v.ghost = false; vis(); skin(); kick(); };
      const label = () => {
        const k = S.sel; if (!k) { tag.hidden = true; return; }
        const b = visBox([k], exE), w = st.clientWidth, h = st.clientHeight; b.getCenter(tmp); tmp.y = b.max.y; tmp.project(cam);
        tag.hidden = false; tag.textContent = part(k)[1]; const tw = tag.offsetWidth / 2 + 6, x = Math.min(Math.max((tmp.x + 1) / 2 * w, tw), w - tw), y = Math.min(Math.max((1 - tmp.y) / 2 * h - 8, 34), h - 8); tag.style.transform = `translate(${x}px,${y}px) translate(-50%,-100%)`;
      };
      const frame = now => {
        raf = 0; if (dead) return; if (!st.isConnected) { api.dispose(); if (cur === api) cur = null; return; }
        const dt = Math.min((now - last) / 1000, 0.05) || 0.016; last = now; let more = false;
        const want = S.ex ? 1 : 0; if (exT !== want) { exT = reduced() ? want : want > exT ? Math.min(1, exT + dt * 1.1) : Math.max(0, exT - dt * 1.4); more = true; }
        if (S.run) { ang += dt * 1.5; ph = (ph + dt * 0.45) % 1; more = true; }
        exE = exT * exT * (3 - 2 * exT); place();
        L.forEach(l => { if (l.g.visible) l.beads.forEach((b, i) => b.position.copy(l.cu.getPointAt((ph + i / 3) % 1))); });
        if (fly) { fly.t = Math.min(1, fly.t + dt * 1.5); const q = fly.t * fly.t * (3 - 2 * fly.t); cam.position.lerpVectors(fly.p0, fly.p1, q); C.target.lerpVectors(fly.t0, fly.t1, q); if (fly.t >= 1) fly = null; more = true; }
        if (C.update()) more = true;
        R.render(sc, cam); label();
        if (more && seen && st.clientWidth) kick();
      };
      const kick = () => { if (!raf && !dead) raf = requestAnimationFrame(frame); };
      C.addEventListener('change', kick); C.addEventListener('start', () => { fly = null; kick(); });
      // the page keeps scrolling with the mouse wheel; the wheel zooms only in full screen or with Ctrl
      const wheel = e => { if (!S.fs && !e.ctrlKey) e.stopPropagation(); }; st.addEventListener('wheel', wheel, { capture: true, passive: true });
      // tap = pick a part
      let dn = null; const ray = new T.Raycaster();
      cv.addEventListener('pointerdown', e => { dn = { x: e.clientX, y: e.clientY, t: e.timeStamp }; });
      cv.addEventListener('pointerup', e => {
        if (!dn || Math.hypot(e.clientX - dn.x, e.clientY - dn.y) > 8 || e.timeStamp - dn.t > 700) return; dn = null;
        const r = cv.getBoundingClientRect(); ray.setFromCamera(new T.Vector2((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2), cam);
        const h = ray.intersectObjects(meshes.filter(m => m.visible && m.material.opacity > 0.5), false)[0] || ray.intersectObjects(meshes.filter(m => m.visible), false)[0];
        if (h) select(h.object.userData.k, false); else { stop(); S.sel = null; paint(); v.apply(); }
      });
      cv.addEventListener('webglcontextlost', e => { e.preventDefault(); if (!dead) { const f = fail; api.dispose(); f('The 3D view was stopped by the device. Reopen this section to start it again.'); } });
      const ro = new ResizeObserver(() => v.size()); ro.observe(st);
      const io = new IntersectionObserver(x => { seen = x[x.length - 1].isIntersecting; if (seen) { last = performance.now(); kick(); } }); io.observe(st);
      v.dispose = () => { ro.disconnect(); io.disconnect(); if (raf) cancelAnimationFrame(raf); C.dispose(); meshes.forEach(m => m.geometry.dispose()); Object.values(K.mats).forEach(m => m.dispose()); L.forEach(l => l.g.children.forEach(m => m.geometry.dispose())); sc.environment && sc.environment.dispose(); R.dispose(); cv.remove(); if (R.forceContextLoss) R.forceContextLoss(); };
      v.stats = () => ({ tris: R.info.render.triangles, calls: R.info.render.calls });
      v.snap = (w, h, type, q) => { R.setPixelRatio(1); R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); exE = exT = S.ex ? 1 : 0; place(); v.home(true); C.update(); R.render(sc, cam); const u = cv.toDataURL(type, q); R.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); v.size(); return u; };
      v.touch(); v.size(); vis(); skin(); place(); v.home(true); R.render(sc, cam);
      return v;
    }
    return api;
  }

  function scan(el) { if (cur) { cur.dispose(); cur = null; } const f = el && el.querySelector && el.querySelector('.v3'); if (f) cur = mount(f); }
  ETO.v3d = { model, scan, get cur() { return cur; } };
})();
