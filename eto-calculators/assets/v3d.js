/* ETO Handbook – 3D model viewer (used by the pages in the “3D Models” section).
   A page calls ETO.v3d.model({ id, title, alt, poster, parts, path, views, build }) to get the HTML; the page engine calls
   ETO.v3d.scan(container) after a section is drawn, and the viewer starts itself. The 3D library (three.min.js) is
   read only when a model is opened, so other pages are not slowed down.

   STANDARD FOR EVERY 3D MODEL (see README, “3D model standard”): realistic look. Use the materials of LOOKS below
   (paint, cast, lam, lamf, wind, bare, turned, zinc, galv, plastic, rubber, glass, pcb, label) and not plain colours for metal parts,
   real small parts (bolts, cables with lugs and glands, labels), bevelled edges, the shared studio light and shadows. */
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
    return `<figure class="v3" data-v3="${o.id}"><figcaption><button type="button" class="v3-bk" data-a="back" aria-label="Back to the whole machine">◀ Back</button><b class="v3-ti">${esc(o.title)}</b><button type="button" class="v3-fs" data-a="fs" aria-label="Close full screen" title="Close full screen">✕</button><small>${esc(o.sub || '')}</small></figcaption>
<div class="v3-w"><div class="v3-st" tabindex="0" role="img" aria-label="${esc(o.alt)}"><img class="v3-p" src="${o.poster || ''}" alt=""><div class="v3-lbs" aria-hidden="true" hidden><svg><path class="a"/><path class="b"/><path class="c"/><path class="d"/></svg></div><div class="v3-tag" hidden></div><div class="v3-ms">Loading the 3D model…</div></div>
<div class="v3-ov"><div class="v3-ar" role="group" aria-label="Arrows: hold to keep moving">${ar('0,1', 'up', 'M5 15l7-7 7 7')}${ar('-1,0', 'left', 'M15 5l-7 7 7 7')}${ar('0,-1', 'down', 'M5 9l7 7 7-7')}${ar('1,0', 'right', 'M9 5l7 7-7 7')}</div>
<select class="v3-vw" aria-label="Choose a view"><option value="">View</option>${(o.views.quick || []).map((q, i) => `<option value="${i}">${esc(q[0])}</option>`).join('')}</select><button type="button" class="v3-lt" data-a="lab" aria-pressed="false" title="Names on the model: on or off"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 11.5v-7h7l10 10-7 7zM8 8.9v.2"/></svg>Labels</button><button type="button" class="v3-fv" data-a="fv" title="Only the 3D view, on the whole screen"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"/></svg><span>Full screen</span></button><button type="button" class="v3-fx" data-a="fx" title="Back to the page"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg><span>Close</span></button><button type="button" class="v3-fc" data-a="fc" title="Show the buttons, the steps and the text"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14M5 12h14M5 17h14"/></svg><span>Buttons &amp; steps</span></button><button type="button" class="v3-hd" data-a="show" hidden></button>
<div class="v3-md" role="group" aria-label="What the arrows do">${md('mv', 'Move', 'M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3', 1)}${md('tn', 'Turn', 'M19.5 12a7.5 7.5 0 1 1-2.4-5.5M17.5 2.5v4.3h-4.3')}</div>
${o.mm ? `<div class="v3-sc" title="${esc(o.scale || 'Real size')}, true at the middle of the view" aria-hidden="true"><b></b><i></i></div>` : ''}
<div class="v3-z"><button type="button" data-a="out" aria-label="Zoom out">−</button><button type="button" data-a="in" aria-label="Zoom in">＋</button></div></div></div>
<p class="v3-h"></p>
<div class="v3-bar" role="group" aria-label="Model controls">${tb('cut', '✂️', 'Cut open', 1)}${tb('ex', '🧩', 'Take apart')}${tb('run', '▶', 'Run')}<button type="button" class="v3-b" data-a="hide"></button>${tb('reset', '↺', 'Reset')}</div>
<div class="v3-sb" role="group" aria-label="Part controls"><button type="button" class="v3-b" data-a="pp" aria-label="Previous part">◀ Prev</button><button type="button" class="v3-b" data-a="dt">ℹ️ Details</button><button type="button" class="v3-b" data-a="wh" aria-label="Show where it sits in the machine">📍 Where</button><button type="button" class="v3-b" data-a="pn" aria-label="Next part">Next ▶</button></div>
<div class="v3-pw"><b>${esc(o.pathTitle)}</b><div class="v3-sr"><button type="button" class="v3-b" data-a="pv" aria-label="Previous step">◀</button><button type="button" class="v3-b v3-pl" data-a="play">▶ Play</button><button type="button" class="v3-b" data-a="nx" aria-label="Next step">▶</button><span class="v3-dt" aria-hidden="true">${o.path.map((s, i) => `<i data-i="${i}"></i>`).join('')}</span></div></div>
<div class="v3-in" aria-live="polite"></div>
<div class="v3-ls"><b>Parts – tap one to open it on its own</b><div>${o.parts.map(([k, n], i) => `<button type="button" class="v3-c" data-k="${k}"><i>${i + 1}</i>${esc(n)}</button>`).join('')}</div></div></figure>`;
  }

  /* Every model gives `mm` = how many real millimetres one unit is: the scale bar in the picture is made from it. `about: true` puts “≈” in front (typical machine, sizes near the one named in `scale`). */
  /* Machines that do not turn (breakers, valves): give the model `flat: true` (no shaft line) and `motion: { start, speed, run }`.
     start = resting state, e.g. { closed: 0, spring: 0 }; speed = how fast each value moves (per second; [up, down] when they differ); run(t) = wanted state while “Run” is on.
     A step of the path has its own wanted state in `st` (an object, or a function of the time in seconds).
     group.mv = (object, state, a) => {…} puts a group in its place for that state; a lead with `when: state => true/false` shows only then.
     a = angle of the main shaft in radians. It grows while “Run” is on and during the steps, so pistons, gears and a second shaft follow it: K.about(object, 'y', a * 4.2, x, y, z).
     motion.turn = state => factor sets how fast the main shaft turns (1 = normal, 0 = stands still). A lead can follow a moving part with the same kind of function in `mv`.
   Parts on another axis than the shaft line: build them along X as usual (turn, ext, sector, cut faces), then K.put(g, 'y', x, y, z) stands them upright
     (built x becomes height; sector angle 90 = left, 180 = towards the viewer, 270 = right); 'z' lays them towards the viewer. Texture, round shading and red cut faces stay right. */
  // ---- geometry kit: everything is built along the X axis (shaft line), Y is up, +Z is towards the viewer ----
  function kit(T) {
    const groups = [], leads = {};
    const mats = {};
    // c = colour number, or a look: { look: 'paint', c: 0x1d4f6e }, or a label made by K.label
    const mat = (k, c, m = 0.05, r = 0.55) => { const l = c.look ? c : { c }, id = [k, l.look || '', l.c, l.id || ''].join(); return mats[id] || (mats[id] = Object.assign(new T.MeshStandardMaterial({ color: l.c, metalness: m, roughness: r }), { userData: { k, l } })); };
    // marks the small bevel faces of an extruded shape (before it is turned): paint wears off there first
    const bev = g => { const q = g.attributes.normal, e = new Float32Array(q.count); for (let i = 0; i < q.count; i++) { const z = Math.abs(q.getZ(i)); e[i] = z > 0.15 && z < 0.97 ? 1 : 0; } g.userData.edge = e; return g; }; // (no wear along a cut, see cutSplit)
    // own geometry from triangles: list of [three points, three normals, edge]
    const tris = L => { const N = L.length, p = new Float32Array(N * 9), q = new Float32Array(N * 9), e = new Float32Array(N * 3); let v = 0;
      for (const [[A, B, C], [a, b, c], w] of L) { const ux = B[0] - A[0], uy = B[1] - A[1], uz = B[2] - A[2], vx = C[0] - A[0], vy = C[1] - A[1], vz = C[2] - A[2], x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx; if (x * x + y * y + z * z < 1e-18) continue;
        const f = x * (a[0] + b[0] + c[0]) + y * (a[1] + b[1] + c[1]) + z * (a[2] + b[2] + c[2]) < 0, P = f ? [A, C, B] : [A, B, C], Q = f ? [a, c, b] : [a, b, c]; for (let i = 0; i < 3; i++, v++) { p.set(P[i], v * 3); q.set(Q[i], v * 3); e[v] = w || 0; } }
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p.subarray(0, v * 3), 3)); g.setAttribute('normal', new T.Float32BufferAttribute(q.subarray(0, v * 3), 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(v * 2), 2)); g.userData.edge = e.slice(0, v); return g; };
    // a painted or cast part cut open: the faces of the cut (they stand upright on the shaft line) are taken out and become red
    // K.cuts = [angle, angle]: only faces at these angles count (when a part also has openings with upright edges)
    // userData.cutZ: the cut is a flat face looking to the viewer at this depth (boxes and lids); userData.cutX: the same, looking to the right (+X)
    const cutSplit = g => { const cx = g.userData.cutX, cz = cx !== undefined ? cx : g.userData.cutZ, N = cx !== undefined ? 'getX' : 'getZ', n = g.index ? g.toNonIndexed() : g, p = n.attributes.position, q = n.attributes.normal, A = [], B = []; for (let i = 0; i < p.count; i += 3) { let c = true; for (let j = i; j < i + 3 && c; j++) { if (cz !== undefined) { c = q[N](j) > 0.9 && Math.abs(p[N](j) - cz) < 0.002; continue; } const y = p.getY(j), z = p.getZ(j), l = Math.hypot(y, z) || 1; c = Math.abs(q.getX(j)) < 0.02 && Math.abs((q.getY(j) * y + q.getZ(j) * z) / l) < 0.012 && (!K.cuts || K.cuts.some(a => Math.abs(y * Math.cos(a * Math.PI / 180) + z * Math.sin(a * Math.PI / 180)) < 0.004)); } if (cz !== undefined && g.userData.edge && Math.max(p[N](i), p[N](i + 1), p[N](i + 2)) > cz - 0.002) g.userData.edge.fill(0, i, i + 3); (c ? B : A).push(i, i + 1, i + 2); }
      if (!B.length) return [g]; const pick = I => { const o = new T.BufferGeometry(); [['position', 3], ['normal', 3], ['uv', 2]].forEach(([k, m]) => { const a = n.attributes[k].array, r = new Float32Array(I.length * m); I.forEach((v, i) => { for (let j = 0; j < m; j++) r[i * m + j] = a[v * m + j]; }); o.setAttribute(k, new T.Float32BufferAttribute(r, m)); }); const e = g.userData.edge; if (e) o.userData.edge = Float32Array.from(I, v => e[v]); return o; }; return [A.length && pick(A), pick(B)]; };
    const CUT = { look: 'cutface', c: 0x8f241e };
    const own = (g, su = 1, sv = 1) => { g.userData.uv = [su, sv]; return g; }; // keep the texture direction of the shape itself (tubes, coils)
    const K = {
      T, groups, leads, mats,
      ext: (shape, x0, len, seg = 24, b = 0) => { const g = new T.ExtrudeGeometry(shape, { depth: len - 2 * b, bevelEnabled: b > 0, bevelThickness: b, bevelSize: b, bevelOffset: -b, bevelSegments: 1, curveSegments: seg }); if (b) bev(g); g.rotateY(Math.PI / 2); g.translate(x0 + b, 0, 0); return g; },
      // ring sector; angles in degrees, 90 = top, 180 = towards the viewer
      sector: (ri, ro, a0 = 0, a1 = 360) => { const R = Math.PI / 180, s = new T.Shape();
        if (a1 - a0 >= 360) { s.absarc(0, 0, ro, 0, 2 * Math.PI, false); if (ri > 0) { const h = new T.Path(); h.absarc(0, 0, ri, 0, 2 * Math.PI, true); s.holes.push(h); } return s; }
        s.absarc(0, 0, ro, a0 * R, a1 * R, false); s.absarc(0, 0, ri, a1 * R, a0 * R, true); s.closePath(); return s; },
      poly: pts => { const s = new T.Shape(); pts.forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y)); s.closePath(); return s; },
      cyl: (r, x0, len, y = 0, z = 0, seg = 24, r2) => { const g = new T.CylinderGeometry(r2 === undefined ? r : r2, r, len, seg); g.rotateZ(-Math.PI / 2); g.translate(x0 + len / 2, y, z); return g; },
      lathe: (pts, seg = 40) => { const g = new T.LatheGeometry(pts.map(([x, r]) => new T.Vector2(r, x)), seg); g.rotateZ(-Math.PI / 2); return g; },
      box: (x0, y0, z0, x1, y1, z1) => { const g = new T.BoxGeometry(x1 - x0, y1 - y0, z1 - z0); g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); return g; },
      // box with bevelled edges (b) – for housings, covers and electronic parts
      rbox: (x0, y0, z0, x1, y1, z1, b = 0.012) => { const w = x1 - x0, h = y1 - y0, s = new T.Shape(); s.moveTo(0, 0); s.lineTo(w, 0); s.lineTo(w, h); s.lineTo(0, h); s.closePath(); const g = new T.ExtrudeGeometry(s, { depth: z1 - z0 - 2 * b, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelOffset: -b, bevelSegments: 1 }); bev(g); g.translate(x0, y0, z0 + b); return g; },
      // outline with rounded corners: a point [x, y, radius] becomes an arc
      round: (pts, n = 5) => { const o = [], N = pts.length; pts.forEach((p, i) => { const r = p[2]; if (!r) { o.push([p[0], p[1]]); return; } const a = pts[(i + N - 1) % N], b = pts[(i + 1) % N], la = Math.hypot(a[0] - p[0], a[1] - p[1]), lb = Math.hypot(b[0] - p[0], b[1] - p[1]), ra = Math.min(r, la * 0.5) / la, rb = Math.min(r, lb * 0.5) / lb, A = [p[0] + (a[0] - p[0]) * ra, p[1] + (a[1] - p[1]) * ra], B = [p[0] + (b[0] - p[0]) * rb, p[1] + (b[1] - p[1]) * rb];
        for (let j = 0; j <= n; j++) { const t = j / n, u = 1 - t; o.push([u * u * A[0] + 2 * u * t * p[0] + t * t * B[0], u * u * A[1] + 2 * u * t * p[1] + t * t * B[1], r < 0.05 ? i + 1 : 0]); } }); return o; }, // third value: number of a tight corner
      // casting or pressed sheet: a closed outline [x, r] turned around the shaft from a0 to a1; joints below 45° are shaded round, tight outer corners count as edges
      turn: (pts, a0 = 0, a1 = 360, seg = 72) => { const R = Math.PI / 180, N = pts.length; let ar = 0; pts.forEach((p, i) => { const q = pts[(i + 1) % N]; ar += p[0] * q[1] - q[0] * p[1]; }); if (ar < 0) pts = pts.slice().reverse(); // counter-clockwise: outside is on the right
        const nm = pts.map((p, i) => { const q = pts[(i + 1) % N], l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return [(q[1] - p[1]) / l, -(q[0] - p[0]) / l]; }), mix = (a, b) => { if (a[0] * b[0] + a[1] * b[1] < 0.7) return null; const x = a[0] + b[0], y = a[1] + b[1], l = Math.hypot(x, y); return [x / l, y / l]; };
        const full = a1 - a0 >= 360, k = Math.max(3, Math.round(seg * (a1 - a0) / 360)), L = [], P = (p, a) => [p[0], p[1] * Math.sin(a), -p[1] * Math.cos(a)], D = (n, a) => [n[0], n[1] * Math.sin(a), -n[1] * Math.cos(a)];
        pts.forEach((p, i) => { const q = pts[(i + 1) % N]; if (Math.hypot(q[0] - p[0], q[1] - p[1]) < 1e-6 || (p[1] < 1e-6 && q[1] < 1e-6)) return; const h = nm[(i + N - 1) % N], f = nm[(i + 1) % N], n0 = mix(nm[i], h) || nm[i], n1 = mix(nm[i], f) || nm[i], w = p[2] && q[2] === p[2] && h[0] * nm[i][1] - h[1] * nm[i][0] >= -1e-6 ? 1 : 0;
          let A = P(p, a0 * R), B = P(q, a0 * R), Na = D(n0, a0 * R), Nb = D(n1, a0 * R); for (let j = 1; j <= k; j++) { const b = (a0 + (a1 - a0) * j / k) * R, E = P(p, b), C = P(q, b), Ne = D(n0, b), Nc = D(n1, b); L.push([[A, B, C], [Na, Nb, Nc], w], [[A, C, E], [Na, Nc, Ne], w]); A = E; B = C; Na = Ne; Nb = Nc; } });
        if (!full) { const V2 = pts.map(p => new T.Vector2(p[0], p[1])); T.ShapeUtils.triangulateShape(V2, []).forEach(t => [[a0, -1], [a1, 1]].forEach(([d, s]) => { const a = d * R, n = [0, s * Math.cos(a), s * Math.sin(a)]; L.push([t.map(i => P(pts[i], a)), [n, n, n]]); })); }
        const g = tris(L); g.userData.round = true; return g; },
      // slab standing on the XZ plane: outline [x, z], from y0 upwards, with holes – for boxes, lids and seats with round corners
      slab: (pts, y0, h, b = 0.01, holes = []) => { const s = K.poly(pts.map(([x, z]) => [x, -z])); holes.forEach(q => { const o = new T.Path(); q.forEach(([x, z], i) => i ? o.lineTo(x, -z) : o.moveTo(x, -z)); o.closePath(); s.holes.push(o); }); const g = new T.ExtrudeGeometry(s, { depth: h - 2 * b, bevelEnabled: b > 0, bevelThickness: b, bevelSize: b, bevelOffset: -b, bevelSegments: 1 }); if (b) bev(g); g.rotateX(-Math.PI / 2); g.translate(0, y0 + b, 0); return g; },
      // rib, fin or blade: outline [x, r] in the plane of the shaft, t thick; tap(r) makes it thinner towards the tip. Turn it into place with at()
      fin: (pts, t, b = 0.008, tap) => { const g = bev(new T.ExtrudeGeometry(K.poly(pts), { depth: t - 2 * b, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelOffset: -b, bevelSegments: 1 })); g.translate(0, 0, b - t / 2); if (tap) { const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, p.getZ(i) * tap(p.getY(i))); } return g; },
      // rounded lump: weld, grease, boss
      blob: (x, y, z, a, b, c, seg = 14) => { const g = new T.SphereGeometry(1, seg, Math.round(seg * 0.7)); g.scale(a, b, c); g.translate(x, y, z); return g; },
      // rod or disc along x, y or z, starting at (x, y, z)
      rod: (ax, r, x, y, z, len, seg = 16, r2) => { const g = new T.CylinderGeometry(r2 === undefined ? r : r2, r, len, seg); g.translate(0, len / 2, 0); if (ax === 'x') g.rotateZ(-Math.PI / 2); if (ax === 'z') g.rotateX(Math.PI / 2); g.translate(x, y, z); return g; },
      tube: (pts, r, n = 14, rs = 6) => { const g = own(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p => new T.Vector3(p[0], p[1], p[2]))), n, r, rs, false), 1, 1); g.userData.ends = [pts[0], pts[pts.length - 1]].map(p => [p, r]); return g; }, // plastic and rubber cables get closed ends by themselves
      ring: (x, R, r, seg = 48) => { const g = new T.TorusGeometry(R, r, 10, seg); g.rotateY(Math.PI / 2); g.translate(x, 0, 0); return own(g, 1, 1); },
      // wound coil: the shape is the loop, d its height; wires run along the loop on the sides, the faces stay smooth (varnish)
      coil: (shape, d, seg = 6, b = 0.008) => { const g = new T.ExtrudeGeometry(shape, { depth: d - 2 * b, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelOffset: -b, bevelSegments: 1, curveSegments: seg }), u = g.attributes.uv, q = g.attributes.normal, p = g.attributes.position; g.translate(0, 0, b); for (let i = 0; i < u.count; i++) u.setXY(i, 0, Math.abs(q.getZ(i)) > 0.5 ? 0.0625 : p.getZ(i) * 5); return own(g); },
      // label or name plate: draw(ctx, w, h) paints it; face = 'x', 'y' or 'z' (the side it looks to)
      label: (id, w, h, draw) => ({ look: 'label', c: 0xffffff, id, w, h, draw }),
      plate: (l, x, y, z, face = 'z') => { const g = new T.PlaneGeometry(l.w, l.h); if (face === 'x') g.rotateY(Math.PI / 2); if (face === 'y') g.rotateX(-Math.PI / 2); g.translate(x, y, z); return own(g); },
      // twist around the shaft, degrees per unit of length (skewed rotor bars)
      twist: (g, d, x0 = 0) => { const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const a = (p.getX(i) - x0) * d * Math.PI / 180, y = p.getY(i), z = p.getZ(i); p.setXYZ(i, p.getX(i), y * Math.cos(a) - z * Math.sin(a), y * Math.sin(a) + z * Math.cos(a)); } g.computeVertexNormals(); return g; },
      at: (g, deg) => g.rotateX(deg * Math.PI / 180),
      // put = place a part that was built along X on another axis (see above); about = turn a moving object around a line through x, y, z
      put: (g, ax, x = 0, y = 0, z = 0) => { const m = new T.Matrix4(); if (ax === 'y') m.makeRotationZ(Math.PI / 2); if (ax === 'z') m.makeRotationY(-Math.PI / 2); m.setPosition(x, y, z); g.userData.fr = m; return g; },
      about: (o, ax, a, x = 0, y = 0, z = 0) => { const v = new T.Vector3(+(ax === 'x'), +(ax === 'y'), +(ax === 'z')), p = new T.Vector3(x, y, z), q = o.quaternion.clone().setFromAxisAngle(v, a); o.position.sub(p).applyQuaternion(q).add(p); o.quaternion.premultiply(q); return o; },
      // position on a circle around the shaft (same angle convention as sector)
      pol: (x, r, deg) => { const a = deg * Math.PI / 180; return [x, r * Math.sin(a), -r * Math.cos(a)]; },
      // ex = where the group goes when taken apart, so = where it goes when only this part is shown (parts made of several pieces)
      group: (k, ex, spin, so) => { const G = { k, ex, spin, so: so || [0, 0, 0], b: {}, add(g, c, m, r, mode) { if (typeof m === 'string') { mode = m; m = undefined; } const fr = g.userData.fr; if (mode === 'c' && (g.userData.cutX !== undefined || /^(paint|castp|cast)$/.test(c.look))) { const [A, B] = cutSplit(g); if (fr) [A, B].forEach(q => { if (q) q.userData.fr = fr; }); if (B) { G.add(B, CUT, 'c'); if (!A) return G; g = A; } } if (g.userData.ends && /plastic|rubber/.test(c.look)) g.userData.ends.forEach(([p, q]) => { if (q < 0.009) return; const e = new T.SphereGeometry(q * 0.995, 14, 10); e.translate(p[0], p[1], p[2]); if (fr) e.userData.fr = fr; G.add(e, c, mode); }); const M = mat(k, c, m, r), id = M.uuid + (mode || 'a'); (G.b[id] || (G.b[id] = { M, mode: mode || 'a', gs: [] })).gs.push(g); return G; } }; groups.push(G); return G; },
      lead: (id, pts, c, o = {}) => { (leads[id] || (leads[id] = [])).push(Object.assign({ pts, c }, o)); }
    };
    // ---- shapes from flat outlines, for sheets, housings, castings with flat sides ----
    // rr = rectangle with round corners, ell = ellipse, hull = outline around several circles [x, y, r]; sz(outline [x, y], holes, z, thickness, bevel) and sx(outline [z, y], holes, x, thickness, bevel) make the solid,
    // slab does the same lying flat; screw(group, axis, x, y, z, r, direction 1 or -1, mode, look) = hexagon socket screw with washer; nut(group, axis, x, y, z, r, mode, direction, look) = nut with washer
    const ZN = { look: 'zinc', c: 0xd2d6da }, BK = { look: 'plastic', c: 0x17191c };
    const rr = (cx, cy, w, h, r = 0) => K.round([[cx - w / 2, cy - h / 2, r], [cx + w / 2, cy - h / 2, r], [cx + w / 2, cy + h / 2, r], [cx - w / 2, cy + h / 2, r]]);
    const ell = (cx, cy, rx, ry, n = 24) => Array.from({ length: n }, (_, i) => [cx + rx * Math.cos(i / n * 2 * Math.PI), cy + ry * Math.sin(i / n * 2 * Math.PI)]);
    const shp = (pts, holes = []) => { const s = K.poly(pts); holes.forEach(q => { const o = new T.Path(); q.forEach(([x, y], i) => i ? o.lineTo(x, y) : o.moveTo(x, y)); o.closePath(); s.holes.push(o); }); return s; };
    // round outlines: faces that meet at a small angle are shaded as one curved face
    const soft = g => { const p = g.attributes.position, q = g.attributes.normal, m = new Map(), key = i => Math.round(p.getX(i) * 4000) + '_' + Math.round(p.getY(i) * 4000) + '_' + Math.round(p.getZ(i) * 4000), o = new Float32Array(q.count * 3), K1 = []; for (let i = 0; i < q.count; i++) { const k = key(i); K1.push(k); (m.get(k) || m.set(k, []).get(k)).push(i); }
      for (let i = 0; i < q.count; i++) { const x = q.getX(i), y = q.getY(i), z = q.getZ(i); let a = 0, b = 0, c = 0; for (const j of m.get(K1[i])) { const u = q.getX(j), v = q.getY(j), w = q.getZ(j); if (x * u + y * v + z * w > 0.82) { a += u; b += v; c += w; } } const l = Math.hypot(a, b, c) || 1; o[i * 3] = a / l; o[i * 3 + 1] = b / l; o[i * 3 + 2] = c / l; } q.array.set(o); return g; };
    // sheets and blocks: outline in the front view (x, y) with thickness along z, or in the side view (z, y) with thickness along x
    const sz = (pts, holes, z, t, b = 0) => { const g = new T.ExtrudeGeometry(shp(pts, holes), { depth: t - 2 * b, bevelEnabled: b > 0, bevelThickness: b, bevelSize: b, bevelOffset: -b, bevelSegments: 1, curveSegments: 12 }); if (b) bev(g); g.translate(0, 0, z + b); return pts.length > 8 ? soft(g) : g; };
    const fl = q => q.map(([z, y]) => [-z, y]);
    const sx = (pts, holes, x, t, b = 0) => { const g = new T.ExtrudeGeometry(shp(fl(pts), (holes || []).map(fl)), { depth: t - 2 * b, bevelEnabled: b > 0, bevelThickness: b, bevelSize: b, bevelOffset: -b, bevelSegments: 1, curveSegments: 12 }); if (b) bev(g); g.rotateY(Math.PI / 2); g.translate(x + b, 0, 0); return pts.length > 8 ? soft(g) : g; };
    const hull = (cs, n = 48) => { const o = []; for (let i = 0; i < n; i++) { const a = i / n * 2 * Math.PI, c = Math.cos(a), s = Math.sin(a); let best = -1e9, p; cs.forEach(([x, y, r]) => { const v = x * c + y * s + r; if (v > best) { best = v; p = [x + r * c, y + r * s]; } }); o.push(p); } return o; };
    const screw = (g, ax, x, y, z, r, d = 1, mode, c = ZN) => { const h = r * 0.9, u = (q, l) => d > 0 ? q : q - l; const P = { x: () => [K.rod('x', r * 1.5, u(x, r * 0.3), y, z, r * 0.3, 18), K.rod('x', r, u(x, h), y, z, h, 18), K.rod('x', r * 0.55, d > 0 ? x + h - 0.001 : x - h - 0.003, y, z, 0.004, 6)], y: () => [K.rod('y', r * 1.5, x, u(y, r * 0.3), z, r * 0.3, 18), K.rod('y', r, x, u(y, h), z, h, 18), K.rod('y', r * 0.55, x, d > 0 ? y + h - 0.001 : y - h - 0.003, z, 0.004, 6)], z: () => [K.rod('z', r * 1.5, x, y, u(z, r * 0.3), r * 0.3, 18), K.rod('z', r, x, y, u(z, h), h, 18), K.rod('z', r * 0.55, x, y, d > 0 ? z + h - 0.001 : z - h - 0.003, 0.004, 6)] }[ax](); g.add(P[0], c, mode); g.add(P[1], c, mode); g.add(P[2], BK, mode); };
    const nut = (g, ax, x, y, z, r, mode, d = 1, c = ZN) => { const t = r * 0.25, h = r * 0.9, q = (v, on, a, l) => on ? (d > 0 ? v + a : v - a - l) : v, at = (a, l) => [q(x, ax === 'x', a, l), q(y, ax === 'y', a, l), q(z, ax === 'z', a, l)]; g.add(K.rod(ax, r * 1.45, ...at(0, t), t, 20), c, mode); g.add(K.rod(ax, r, ...at(t, h), h, 6), c, mode); };
    Object.assign(K, { rr, ell, shp, soft, sz, sx, hull, screw, nut });
    return K;
  }

  // ---- the look of real materials: small drawn textures (no photo files) ----
  function looks(T, R) {
    let a = 7; const rnd = () => { a = (a * 16807) % 2147483647; return a / 2147483647; }, an = Math.min(8, R.capabilities.getMaxAnisotropy()), all = [];
    const tex = (w, h, f, wrap = true) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); if (wrap) t.wrapS = t.wrapT = 1000; t.anisotropy = an; all.push(t); return t; };
    const sized = (t, x, y) => { const q = t.clone(); q.repeat.set(x, y); q.needsUpdate = true; all.push(q); return q; };
    const grain = n => (g, w, h) => { const d = g.createImageData(w, h); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = 40 + rnd() * 175; d.data[i + 3] = 255; } g.putImageData(d, 0, 0); g.globalAlpha = 0.5; for (let i = 1; i <= n; i++) { g.drawImage(g.canvas, i, 0); g.drawImage(g.canvas, 0, i); g.drawImage(g.canvas, i - w, 0); g.drawImage(g.canvas, 0, i - h); } g.globalAlpha = 1; };
    const lazy = f => { let t; return () => t || (t = f()); };
    const skin = lazy(() => tex(256, 256, grain(2))), rough = lazy(() => tex(256, 256, grain(1)));
    // thin steel sheets, seen from the edge: fine lines across the shaft
    const sheets = lazy(() => tex(512, 4, (g, w, h) => { const n = 64; for (let i = 0; i < n; i++) { const v = 205 + rnd() * 50; g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(i * w / n, 0, w / n, h); g.fillStyle = 'rgb(118,118,120)'; g.fillRect(i * w / n, 0, 2.2, h); } }));
    const turned = lazy(() => tex(512, 4, (g, w, h) => { for (let i = 0; i < w; i++) { const v = 222 + rnd() * 33; g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(i, 0, 1, h); } }));
    const wires = lazy(() => tex(4, 256, (g, w, h) => { const n = 8; for (let i = 0; i < n; i++) { const y = i * h / n, l = g.createLinearGradient(0, y, 0, y + h / n); l.addColorStop(0, '#6f6f6f'); l.addColorStop(0.22, '#e6e6e6'); l.addColorStop(0.5, '#fff'); l.addColorStop(0.78, '#e6e6e6'); l.addColorStop(1, '#6f6f6f'); g.fillStyle = l; g.fillRect(0, y, w, h / n); } }));
    const tracks = lazy(() => tex(256, 256, (g, w, h) => { g.fillStyle = '#d9d9d9'; g.fillRect(0, 0, w, h); g.strokeStyle = '#fff'; g.lineWidth = 3; for (let i = 0; i < 26; i++) { let x = rnd() * w, y = rnd() * h; g.beginPath(); g.moveTo(x, y); for (let j = 0; j < 4; j++) { if (j % 2) x += (rnd() - 0.5) * 120; else y += (rnd() - 0.5) * 120; g.lineTo(x, y); } g.stroke(); g.beginPath(); g.arc(x, y, 4, 0, 7); g.fillStyle = '#fff'; g.fill(); } }));
    const set = (M, o) => { Object.assign(M, o); };
    const LOOKS = {
      paint: M => set(M, { metalness: 0, roughness: 0.4, bumpMap: sized(skin(), 3, 3), bumpScale: 0.0011 }),          // machinery paint
      castp: M => set(M, { metalness: 0, roughness: 0.5, bumpMap: sized(skin(), 1.7, 1.7), bumpScale: 0.0042 }),       // painted casting: rough skin under the paint
      cutface: M => set(M, { metalness: 0, roughness: 0.62, bumpMap: sized(turned(), 2, 1), bumpScale: 0.0012 }),       // where a casting is cut open: red, as in makers' section drawings
      grease: M => set(M, { metalness: 0, roughness: 0.14 }),
      cast: M => set(M, { metalness: 0.65, roughness: 0.52, bumpMap: sized(rough(), 4, 4), bumpScale: 0.0018 }),       // cast aluminium, cast iron
      lam: M => { const t = sized(sheets(), 0.55, 1); set(M, { metalness: 0.6, roughness: 0.47, map: t, bumpMap: t, bumpScale: 0.004 }); }, // laminated core
      lamf: M => { const t = sized(sheets(), 1.15, 1); set(M, { metalness: 0.6, roughness: 0.47, map: t, bumpMap: t, bumpScale: 0.003 }); }, // the same with finer sheets, for small cores
      wind: M => { const t = sized(wires(), 1, 1); set(M, { metalness: 0.35, roughness: 0.32, map: t, bumpMap: t, bumpScale: 0.006 }); },    // varnished winding
      bare: M => set(M, { metalness: 0.95, roughness: 0.3 }),                                                            // bare copper, brass
      turned: M => set(M, { metalness: 1, roughness: 0.27, map: sized(turned(), 1.5, 1) }),                              // machined steel
      zinc: M => set(M, { metalness: 0.9, roughness: 0.36, bumpMap: sized(rough(), 5, 5), bumpScale: 0.0006 }),          // plated bolts, eyes
      galv: M => set(M, { metalness: 0.62, roughness: 0.4, bumpMap: sized(rough(), 3, 3), bumpScale: 0.0005 }),         // zinc-plated steel sheet (large flat faces)
      plastic: M => set(M, { metalness: 0, roughness: 0.52 }), rubber: M => set(M, { metalness: 0, roughness: 0.78 }), glass: M => set(M, { metalness: 0, roughness: 0.06 }), // glass: seen through, no shadow
      pcb: M => set(M, { metalness: 0.05, roughness: 0.45, map: sized(tracks(), 2.4, 2.4) }),
      label: (M, l) => set(M, { metalness: 0, roughness: 0.5, map: Object.assign(tex(Math.round(l.w * 900), Math.round(l.h * 900), l.draw, false), { colorSpace: T.SRGBColorSpace }) })
    };
    // Age and depth, worked out on the graphics card: dark corners (from a small 3D map of the part itself), dirt that collects there, stains, and paint worn off at the edges.
    // [dirt, wear] for each look; labels, grease and red cut faces stay clean
    const AGE = { paint: [0.5, 0.7], castp: [0.62, 1], cast: [0.55, 0], lam: [0.3, 0], lamf: [0.3, 0], wind: [0.35, 0], bare: [0.22, 0], turned: [0.16, 0], zinc: [0.3, 0], galv: [0.34, 0], plastic: [0.22, 0], rubber: [0.3, 0], pcb: [0.1, 0] };
    const cloud = lazy(() => { const n = 32, d = new Uint8Array(n * n * n); for (let i = 0; i < d.length; i++) d[i] = rnd() * 255; const t = new T.Data3DTexture(d, n, n, n); t.format = T.RedFormat; t.minFilter = t.magFilter = T.LinearFilter; t.wrapS = t.wrapT = t.wrapR = T.RepeatWrapping; t.unpackAlignment = 1; t.needsUpdate = true; all.push(t); return t; });
    const blank = lazy(() => { const t = new T.Data3DTexture(new Uint8Array(1), 1, 1, 1); t.format = T.RedFormat; t.unpackAlignment = 1; t.needsUpdate = true; all.push(t); return t; });
    // the 3D map of a part starts empty and is filled in after the first picture, so that the model appears sooner
    const depth = () => ({ eV: { value: blank() }, eO: { value: new T.Vector3() }, eS: { value: new T.Vector3(1, 1, 1) }, eC: { value: 0 } });
    const age = (M, vol) => { const a = AGE[M.userData.l.look] || [0, -1]; // -1 = no dark corners either
      M.defines = Object.assign(M.defines || {}, { ETO_AGE: 1 });
      M.customProgramCacheKey = () => 'eto-age'; M.onBeforeCompile = h => { Object.assign(h.uniforms, { eN: { value: cloud() }, eA: { value: a } }, vol);
        h.vertexShader = '#ifdef ETO_AGE\nattribute float edge; varying vec3 eP, eM; varying float eE;\n#endif\n' + h.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n#ifdef ETO_AGE\neP = position; eM = normal; eE = edge;\n#endif');
        h.fragmentShader = `#ifdef ETO_AGE
uniform highp sampler3D eN; uniform vec2 eA; varying vec3 eP, eM; varying float eE; float eDirt = 0.0, eWear = 0.0, eRg = 0.0;
uniform highp sampler3D eV; uniform vec3 eO, eS; uniform float eC;
#endif
` + h.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
#ifdef ETO_AGE
{ float deep = 0.0, n1 = texture(eN, eP * 0.13).r, n2 = texture(eN, eP * 0.55 + 0.37).r, n3 = texture(eN, eP * 2.3).r;
  vec3 q = normalize(eM); float d1 = texture(eV, (eP + q * eC * 1.6 - eO) * eS).r, d2 = texture(eV, (eP + q * eC * 3.4 - eO) * eS).r; deep = clamp(smoothstep(0.24, 0.72, d1) * 0.6 + smoothstep(0.10, 0.50, d2) * 0.55, 0.0, 1.0) * step(-0.5, eA.y);
  eDirt = eA.x * smoothstep(0.50, 0.95, n1 * 0.55 + n2 * 0.30 + deep * 0.55);
  float grit = n2 * 0.45 + n3 * 0.55, spot = smoothstep(0.50, 0.66, n1); eWear = max(eA.y, 0.0) * max(smoothstep(0.52, 0.66, n1 * 0.62 + grit * 0.38) * smoothstep(0.3, 0.9, eE) * 0.62, smoothstep(0.84, 0.88, grit) * spot * 0.7); // worn in patches, not in dots
  diffuseColor.rgb *= 1.0 - 0.62 * deep;
  diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.50, 0.43, 0.34) + vec3(0.010, 0.007, 0.004), eDirt);
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.34, 0.33, 0.32) * (1.0 - 0.5 * deep), eWear); eRg = eDirt * 0.22 + (n2 - 0.5) * 0.14 * smoothstep(0.5, 1.0, eA.y); }
#endif`).replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n#ifdef ETO_AGE\nroughnessFactor = clamp(roughnessFactor + eRg - eWear * 0.1, 0.06, 1.0);\n#endif').replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\n#ifdef ETO_AGE\nmetalnessFactor = mix(metalnessFactor, 0.75, eWear);\n#endif'); }; };
    // small 3D map of one part: which cells hold material, softened. Parts that are too small for the grid go without it.
    const volume = L => { const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; L.forEach(p => { for (let i = 0; i < p.count; i++) for (let k = 0; k < 3; k++) { const v = p.array[i * 3 + k]; if (v < lo[k]) lo[k] = v; if (v > hi[k]) hi[k] = v; } });
      const dm = lo.map((v, k) => hi[k] - v), c = Math.max(...dm) / 58, mid = dm.slice().sort((x, y) => x - y)[1]; if (mid < c * 9) return null;
      const o = lo.map(v => v - 4 * c), n = dm.map(v => Math.ceil(v / c) + 8), N = n[0] * n[1] * n[2]; let A = new Uint8Array(N), B = new Uint8Array(N);
      const q = 1 / c, n0 = n[0], n01 = n[0] * n[1], [ox, oy, oz] = o, put = (x, y, z) => { A[((x - ox) * q | 0) + n0 * ((y - oy) * q | 0) + n01 * ((z - oz) * q | 0)] = 255; };
      L.forEach(({ array: r, count }) => { for (let i = 0; i < count * 3; i += 9) { let a = i, b = i + 3, d = i + 6; const len = (u, v) => Math.sqrt((r[u] - r[v]) ** 2 + (r[u + 1] - r[v + 1]) ** 2 + (r[u + 2] - r[v + 2]) ** 2); let ab = len(a, b), bd = len(b, d), da = len(d, a);
        if (bd > ab && bd >= da) { [a, b, d] = [b, d, a]; [ab, bd, da] = [bd, da, ab]; } else if (da > ab) { [a, b, d] = [d, a, b]; [ab, bd, da] = [da, ab, bd]; } // ab is the longest side: walk along it and across it
        if (ab < c) { put(r[a], r[a + 1], r[a + 2]); put(r[b], r[b + 1], r[b + 2]); put(r[d], r[d + 1], r[d + 2]); continue; }
        const h = Math.ceil(Math.min(bd, da) * q); for (let j = 0; j <= h; j++) { const t = h ? j / h : 0, w = 1 - t, u = Math.ceil(ab * w * q) || 1; for (let k = 0; k <= u; k++) { const f = k / u * w, g = w - f; put(r[a] * g + r[b] * f + r[d] * t, r[a + 1] * g + r[b + 1] * f + r[d + 1] * t, r[a + 2] * g + r[b + 2] * f + r[d + 2] * t); } } } });
      const st = [1, n[0], n[0] * n[1]]; for (let w = 0; w < 2; w++) st.forEach(m => { for (let i = m; i < N - m; i++) B[i] = (A[i - m] + 2 * A[i] + A[i + m]) >> 2; [A, B] = [B, A]; });
      const t = new T.Data3DTexture(A, ...n); t.format = T.RedFormat; t.minFilter = t.magFilter = T.LinearFilter; t.unpackAlignment = 1; t.needsUpdate = true; all.push(t);
      return { t, o: new T.Vector3(...o), s: new T.Vector3(...n.map(v => 1 / (v * c))), c }; };
    return { age, depth, volume, on: M => { const l = M.userData.l; if (l.look) { if (!LOOKS[l.look]) throw new Error('unknown look ' + l.look); LOOKS[l.look](M, l); } }, tex, all };
  }
  // round surfaces around the shaft: true round normals instead of flat strips
  function smooth(n) {
    const p = n.attributes.position, q = n.attributes.normal;
    for (let i = 0; i < p.count; i += 3) { const v = []; for (let j = i; j < i + 3; j++) { const y = p.getY(j), z = p.getZ(j), l = Math.hypot(y, z) || 1, d = (q.getY(j) * y + q.getZ(j) * z) / l; if (Math.abs(d) < 0.9955) break; v.push(Math.sign(d) * y / l, Math.sign(d) * z / l); } if (v.length === 6) for (let k = 0; k < 3; k++) q.setXYZ(i + k, 0, v[k * 2], v[k * 2 + 1]); }
  }
  // texture position of every corner: along and around the shaft for sheets, windings and turned steel; flat from the nearest side for the rest
  function texAt(n, look, own, flat) {
    const p = n.attributes.position, q = n.attributes.normal, o = n.attributes.uv, u = new Float32Array(p.count * 2), shaft = !flat && /^(lamf?|wind|turned)$/.test(look);
    for (let i = 0; i < p.count; i += 3) {
      const nx = Math.abs(q.getX(i) + q.getX(i + 1) + q.getX(i + 2)), ny = Math.abs(q.getY(i) + q.getY(i + 1) + q.getY(i + 2)), nz = Math.abs(q.getZ(i) + q.getZ(i + 1) + q.getZ(i + 2)); let a0 = 0;
      for (let j = i; j < i + 3; j++) { const x = p.getX(j), y = p.getY(j), z = p.getZ(j); let s, t;
        if (own) { s = o.getX(j) * own[0]; t = o.getY(j) * own[1]; }
        else if (shaft && nx > 2.1) { s = 0.018; t = look === 'wind' ? Math.hypot(y, z) * 5 : 0; }
        else if (shaft) { let a = Math.atan2(z, y); if (j === i) a0 = a; else if (a - a0 > Math.PI) a -= 2 * Math.PI; else if (a0 - a > Math.PI) a += 2 * Math.PI; s = x; t = a * Math.max(0.15, Math.hypot(y, z)) * 5; }
        else if (nx >= ny && nx >= nz) { s = z; t = y; } else if (ny >= nz) { s = x; t = z; } else { s = x; t = y; }
        u[j * 2] = s; u[j * 2 + 1] = t; }
    }
    return u;
  }

  function mount(fig) {
    const o = REG[fig.dataset.v3], st = fig.querySelector('.v3-st'), info = fig.querySelector('.v3-in'), tag = fig.querySelector('.v3-tag'), ms = fig.querySelector('.v3-ms'), hint = fig.querySelector('.v3-h');
    // solo = the part shown on its own, wh = “where it sits” (the other parts as ghosts), mode = what the arrows do, det = text open
    const S = { cut: true, ex: false, run: false, sel: null, step: -1, play: 0, fs: false, fv: false, solo: null, wh: false, mode: 'mv', det: innerWidth >= 900, hid: new Set(), lab: null };
    try { const q = localStorage.getItem('eto:v3lab'); if (q) S.lab = q === '1'; } catch (e) { /* ignore */ }
    const labOn = () => !S.solo && (S.lab === null ? S.step >= 0 : S.lab); // labels: until the button is used they come only with the steps
    const part = k => o.parts.find(p => p[0] === k), idx = k => o.parts.findIndex(p => p[0] === k);
    let V = null, dead = false, was = null, skip = false; const lay = [];
    const IDLE = `<span class="v3-id">${o.idle}</span>`, ti = fig.querySelector('.v3-ti');
    const text = k => { const [, n, does, fails, check] = part(k); return `<b>${esc(n)}</b><p>${does}</p><p><em>What fails</em>${fails}</p><p><em>What to check</em>${check}</p>`; };

    function paint() { // buttons, chips, info box
      const p = S.solo && part(S.solo);
      fig.classList.toggle('solo', !!p); fig.classList.toggle('nocut', !!(p && V && !V.cuts(S.solo))); fig.classList.toggle('nodet', !!(p && !S.det)); fig.classList.toggle('fv', S.fs && S.fv);
      ti.innerHTML = p ? `${esc(p[1])} <span class="v3-no">${idx(S.solo) + 1} of ${o.parts.length}</span>` : esc(o.title);
      const on = (b, x) => { b.classList.toggle('on', !!x); b.setAttribute('aria-pressed', !!x); };
      fig.querySelectorAll('.v3-bar .v3-b').forEach(b => { const a = b.dataset.a; if (a === 'reset') return; if (a === 'hide') { b.innerHTML = S.hid.has(S.solo) ? '<span aria-hidden="true">👁</span> Show part' : '<span aria-hidden="true">🚫</span> Hide part'; return; } on(b, S[a]); if (a === 'run') b.innerHTML = S.run ? '<span aria-hidden="true">⏸</span> Stop' : '<span aria-hidden="true">▶</span> Run'; });
      fig.querySelector('.v3-fx span').textContent = p ? 'Back' : 'Close'; on(fig.querySelector('[data-a=dt]'), S.det); on(fig.querySelector('[data-a=wh]'), S.wh); on(fig.querySelector('[data-a=lab]'), labOn()); on(fig.querySelector('[data-a=mv]'), S.mode === 'mv'); on(fig.querySelector('[data-a=tn]'), S.mode === 'tn');
      fig.querySelectorAll('.v3-c').forEach(b => { b.classList.toggle('on', b.dataset.k === S.sel); b.classList.toggle('hid', S.hid.has(b.dataset.k)); });
      const hd = fig.querySelector('.v3-hd'); hd.hidden = !!p || !S.hid.size; hd.textContent = `Show all (${S.hid.size} hidden)`;
      fig.querySelectorAll('.v3-dt i').forEach((d, i) => d.classList.toggle('on', i === S.step));
      fig.querySelector('.v3-pl').textContent = S.play ? '⏸ Pause' : '▶ Play';
      hint.textContent = S.fs ? 'Drag to turn. Tap a part to open it, tap twice to zoom in.' : 'Drag sideways to turn. Tap a part to open it, tap twice to zoom in.';
      if (S.step >= 0) { const s = o.path[S.step]; info.innerHTML = `<b>Step ${S.step + 1} of ${o.path.length} – ${s.t}</b>${s.d}`; }
      else if (S.solo || S.sel) info.innerHTML = text(S.solo || S.sel);
      else info.innerHTML = S.run && o.runText ? `<b>Running</b>${o.runText}` : IDLE;
    }

    function act(a) {
      if (a === 'in' || a === 'out') { if (V) V.zoom(a === 'in' ? 0.8 : 1.25); return; }
      if (a === 'mv' || a === 'tn') { S.mode = a; paint(); return; }
      if (a === 'lab') { S.lab = !labOn(); try { localStorage.setItem('eto:v3lab', S.lab ? '1' : '0'); } catch (e) { /* ignore */ } paint(); if (V) { V.apply(); V.refit(); } return; }
      if (a === 'fv') { S.fv = true; if (S.fs) { paint(); fitNow(); } else full(true); native(true); return; } // only the 3D view on the whole screen
      if (a === 'fc') { S.fv = false; paint(); fitNow(); return; }
      if (a === 'fx') { if (!S.solo) full(false); else if (was.fv) endSolo(); else { S.fv = false; native(false); paint(); fitNow(); } return; }
      if (a === 'back') { endSolo(); return; }
      if (a === 'show') { S.hid.clear(); paint(); if (V) V.apply(); return; }
      if (a === 'hide') { if (S.hid.delete(S.solo)) paint(); else { S.hid.add(S.solo); endSolo(); } return; } // hide one part after the other to look inside
      if (S.solo) { // buttons of the single-part view
        if (a === 'pp' || a === 'pn') { const n = o.parts.length; solo(o.parts[(idx(S.solo) + (a === 'pn' ? 1 : n - 1)) % n][0]); return; }
        if (a === 'cut') S.cut = !S.cut; else if (a === 'dt') S.det = !S.det; else if (a === 'wh') { S.wh = !S.wh; S.cut = S.wh || soloCut(S.solo); } else if (a === 'reset') { S.wh = false; S.cut = soloCut(S.solo); }
        paint(); if (V) { V.apply(); if (a === 'wh' || a === 'reset') V.home(); if (a === 'dt') { V.size(); V.home(true); } }
        return;
      }
      if (a === 'cut') { S.cut = !S.cut; if (!S.cut) stop(); }
      else if (a === 'ex') { S.ex = !S.ex; if (S.ex) { S.run = false; stop(); } if (V) V.home(); }
      else if (a === 'run') { S.run = !S.run; if (S.run && S.ex) { S.ex = false; if (V) V.home(); } if (!S.run) stop(); }
      else if (a === 'reset') { stop(); Object.assign(S, { cut: true, ex: false, run: false, sel: null }); S.hid.clear(); if (V) V.home(); }
      else if (a === 'fs') { full(!S.fs); return; }
      else if (a === 'nx' || a === 'pv') { pause(); step(S.step + (a === 'nx' ? 1 : -1)); return; }
      else if (a === 'play') { if (S.play) { pause(); paint(); } else { step(S.step + 1 >= o.path.length ? 0 : S.step + 1); S.play = setInterval(() => { if (dead) return pause(); if (S.step + 1 >= o.path.length) { pause(); paint(); } else step(S.step + 1); }, 6000); paint(); } return; }
      paint(); if (V) V.apply();
    }
    function pause() { if (S.play) clearInterval(S.play); S.play = 0; }
    function stop() { pause(); S.step = -1; }
    function step(i) {
      const n = o.path.length, from = S.step; S.step = (i + n) % n; S.sel = null; S.cut = !o.path[S.step].whole; S.hid.clear(); S.run = !reduced();
      const wasEx = S.ex; S.ex = false; paint(); if (V) { V.apply(); const to = o.path[S.step].view, had = from >= 0 && o.path[from].view; const zm = o.path[S.step].zoom; if (to) V.look(to, false, zm ? 1.14 : 0.93, zm ? 1.22 : 1, zm); else if (from < 0 || wasEx || had) V.home(); } // a step may bring its own viewing side, and the parts, or the box [[x, y, z], [x, y, z]], to frame (zoom)
    }

    // ---- full screen and single-part view. Each one adds a step to the history, so the phone's back button closes it
    const push = () => { let h = false; try { history.pushState({ v3: 1 }, '', location.href); h = true; } catch (e) { /* ignore */ } lay.push(h); };
    const pop = via => { if (lay.pop() && !via) { skip = true; setTimeout(() => { skip = false; }, 500); try { history.back(); } catch (e) { /* ignore */ } } };
    function screen(on) { S.fs = on; fig.classList.toggle('fs', on); document.documentElement.classList.toggle('v3-on', on); if (!on) { S.fv = false; native(false); } }
    const fitNow = () => { if (V) { V.size(); V.home(true); } };
    // where the browser allows it, its own bars go away too (not on iPhone)
    const own = () => document.fullscreenElement === fig || document.webkitFullscreenElement === fig;
    function native(on) { try { const f = on ? fig.requestFullscreen || fig.webkitRequestFullscreen : own() && (document.exitFullscreen || document.webkitExitFullscreen); if (f) { mine = !on; const q = f.call(on ? fig : document); if (q && q.catch) q.catch(() => { /* not allowed here: the view still fills the page */ }); } } catch (e) { /* ignore */ } }
    let isOwn = false, mine = false; const onOwn = () => { const n = own(), me = mine; mine = false; if (n === isOwn) return; isOwn = n; if (n) setTimeout(() => { if (V && !dead && !S.solo) V.home(true); }, 120); else if (!dead && !me && S.fs) { if (S.solo) endSolo(); if (S.fs) full(false); } }; // closed with Esc or the back button
    ['fullscreenchange', 'webkitfullscreenchange'].forEach(n => document.addEventListener(n, onOwn));
    function full(on, via) { if (on === S.fs) return; on ? push() : pop(via); screen(on); paint(); if (V) { V.touch(); V.size(); V.home(true); } }
    const soloCut = k => !!(o.soloCut && o.soloCut.includes(k)); // parts that show nothing when closed (terminal box)
    function solo(k) {
      if (!V) { S.sel = S.sel === k ? null : k; stop(); paint(); return; } // no 3D: text only
      if (!S.solo) { pause(); was = { cut: S.cut, ex: S.ex, run: S.run, step: S.step, fs: S.fs, fv: S.fv, cam: V.cam(), el: document.activeElement }; push(); if (!S.fs) screen(true); }
      Object.assign(S, { solo: k, sel: null, cut: soloCut(k), run: false, step: -1, wh: false });
      paint(); V.touch(); V.size(); V.apply(); V.home(true); fig.querySelector('.v3-bk').focus({ preventScroll: true });
    }
    function endSolo(via) {
      if (!S.solo) return; const w = was; was = null; pop(via);
      Object.assign(S, { solo: null, wh: false, cut: w.cut, ex: w.ex, run: w.run, step: w.step, fv: w.fv }); if (!w.fs) screen(false);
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
    const vw = fig.querySelector('.v3-vw'); vw.addEventListener('change', () => { const q = o.views.quick[+vw.value]; if (vw.value !== '' && q && V) V.look(q[1]); vw.value = ''; });
    // arrows: one touch = one step, hold = keep going
    const nudge = m => { const [x, y] = m.split(',').map(Number); V.push(x, y); setTimeout(() => { if (V) V.push(0, 0); }, 160); };
    fig.querySelectorAll('.v3-a').forEach(b => {
      let t0 = 0; const end = () => { if (!t0) return; const w = Math.max(0, 160 - (performance.now() - t0)); t0 = 0; b.classList.remove('dn'); setTimeout(() => { if (V && !fig.querySelector('.v3-a.dn')) V.push(0, 0); }, w); };
      b.addEventListener('pointerdown', e => { if (!V || e.button) return; t0 = performance.now(); b.classList.add('dn'); try { b.setPointerCapture(e.pointerId); } catch (x) { /* ignore */ } const [x, y] = b.dataset.m.split(',').map(Number); V.push(x, y); });
      ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(n => b.addEventListener(n, end)); b.addEventListener('contextmenu', e => e.preventDefault());
    });
    st.addEventListener('keydown', e => { if (!V) return; const m = { ArrowLeft: '-1,0', ArrowRight: '1,0', ArrowUp: '0,1', ArrowDown: '0,-1' }[e.key]; if (m) { e.preventDefault(); nudge(m); } else if (e.key === '+' || e.key === '=') V.zoom(0.8); else if (e.key === '-') V.zoom(1.25); });
    paint();

    const api = { fig, S, act, solo, endSolo, step, get V() { return V; }, dispose() { dead = true; pause(); window.removeEventListener('popstate', onPop); document.removeEventListener('keydown', onKey); ['fullscreenchange', 'webkitfullscreenchange'].forEach(n => document.removeEventListener(n, onOwn)); native(false); document.documentElement.classList.remove('v3-on'); if (V) V.dispose(); V = null; } };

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
      const cv = R.domElement; cv.setAttribute('aria-hidden', 'true'); st.insertBefore(cv, st.querySelector('.v3-lbs'));
      const sc = new T.Scene(), pm = new T.PMREMGenerator(R), room = new T.RoomEnvironment(); const env = pm.fromScene(room, 0.04); sc.environment = env.texture; sc.environmentIntensity = 0.42; pm.dispose();
      // studio light: warm main light with shadows, soft light from the front, cool light from behind
      const lamp = (c, i, x, y, z) => { const l = new T.DirectionalLight(c, i); l.position.set(x, y, z); sc.add(l); return l; };
      sc.add(new T.HemisphereLight(0xffffff, 0x4b5563, 0.22)); const sun = lamp(0xfff3e2, 3.0, 2.2, 8.5, 5); const soft = [lamp(0xffffff, 0.5, -3, 1, 7), lamp(0xc4ddff, 1.1, -5, 3, -4)];
      R.shadowMap.enabled = true; R.shadowMap.type = 1; R.shadowMap.autoUpdate = false; sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.normalBias = 0.02; sun.shadow.bias = -0.0006; sun.shadow.radius = 5;
      const LK = looks(T, R);
      const cam = new T.PerspectiveCamera(32, 1, 0.05, 200), C = new T.OrbitControls(cam, cv);
      C.enableDamping = true; C.dampingFactor = 0.12; C.minDistance = 1.2; C.maxDistance = 60; C.rotateSpeed = 0.9;
      const meshes = [];
      K.groups.forEach(G => {
        G.o = new T.Group(); G.o.userData.G = G; sc.add(G.o);
        Object.values(G.b).forEach(b => {
          const gs = b.gs.map(g => { const w = g.userData.uv, n = g.index ? g.toNonIndexed() : g, fr = g.userData.fr, uv = texAt(n, b.M.userData.l.look, w, o.flat && !fr); Object.keys(n.attributes).forEach(a => { if (a !== 'position' && a !== 'normal') n.deleteAttribute(a); }); if (!w && (!o.flat || fr)) smooth(n); n.setAttribute('uv', new n.attributes.position.constructor(uv, 2)); n.setAttribute('edge', new T.Float32BufferAttribute(g.userData.edge || new Float32Array(n.attributes.position.count), 1)); if (fr) n.applyMatrix4(fr); return n; });
          const m = new T.Mesh(T.mergeGeometries(gs), b.M); m.userData = { k: G.k, mode: b.mode }; m.castShadow = m.receiveShadow = true; G.o.add(m); meshes.push(m); gs.forEach(g => g.dispose());
        }); delete G.b;
      });
      Object.values(K.mats).forEach(LK.on);
      const by = {}, deep = {}; meshes.forEach(m => m.userData.mode === 'f' && o.soloCut && o.soloCut.includes(m.userData.k) || (by[m.userData.k] || (by[m.userData.k] = [])).push(m.geometry.attributes.position)); Object.values(K.mats).forEach(M => LK.age(M, deep[M.userData.k] || (deep[M.userData.k] = LK.depth())));
      const todo = Object.keys(by), dig = () => { const k = todo.pop(), w = k && LK.volume(by[k]), u = deep[k]; if (w && u) { u.eV.value = w.t; u.eO.value = w.o; u.eS.value = w.s; u.eC.value = w.c; } return todo.length; };
      // floor: soft dark patch and the machine's own shadow; the shadow light covers the whole machine
      const all = new T.Box3(); sc.updateMatrixWorld(true); meshes.forEach(m => all.expandByObject(m)); const mid = all.getCenter(new T.Vector3()), dim = all.getSize(new T.Vector3()), rad = dim.length() / 2;
      Object.assign(sun.shadow.camera, { left: -rad, right: rad, top: rad, bottom: -rad, near: 0.5, far: 24 }); sun.position.add(mid); sun.target.position.copy(mid); sc.add(sun.target);
      const floor = new T.Group(), flat = (w, h, M, y) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), M); m.rotation.x = -Math.PI / 2; m.position.set(mid.x, all.min.y + y, mid.z); floor.add(m); return m; }; sc.add(floor);
      flat(dim.x * 1.5, dim.z * 2, new T.MeshStandardMaterial({ color: 0x000000, roughness: 1, metalness: 0, transparent: true, depthWrite: false, envMapIntensity: 0, map: LK.tex(128, 128, (g, w, h) => { const q = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); q.addColorStop(0, 'rgba(0,0,0,.42)'); q.addColorStop(0.55, 'rgba(0,0,0,.2)'); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(0, 0, w, h); }, false) }), -0.008);
      flat(rad * 6, rad * 6, new T.ShadowMaterial({ opacity: 0.2, depthWrite: false }), -0.004).receiveShadow = true;
      // leads (current paths) and air arrows: tube + arrow head + moving beads
      const L = [];
      Object.entries(K.leads).forEach(([id, arr]) => arr.forEach(l => {
        // geo = own shape instead of a line (a magnetic pole); rate = turning speed, 1 = as fast as the shaft
        if (l.geo) { const g = new T.Group(), M = new T.MeshStandardMaterial({ color: l.c, emissive: l.c, emissiveIntensity: 0.25, roughness: 0.5, metalness: 0, transparent: !!l.op, opacity: l.op || 1, depthWrite: !l.op }); l.geo.forEach(q => g.add(new T.Mesh(q, M))); g.visible = false; sc.add(g); L.push({ id, g, rate: l.rate || 0, beads: [], when: l.when, run: l.run, mv: l.mv }); if (l.glow) M.emissiveIntensity = l.glow; return; }
        const cu = new T.CatmullRomCurve3(l.pts.map(p => new T.Vector3(p[0], p[1], p[2])), false, 'centripetal'), g = new T.Group(), r = l.r || 0.028;
        const M = new T.MeshStandardMaterial({ color: l.c, emissive: l.c, emissiveIntensity: 0.3, roughness: 0.6, metalness: 0 });
        if (l.dash) { const n = l.dash; for (let i = 0; i < n; i++) { const a = i / n, b = (i + 0.55) / n; const sub = new T.CatmullRomCurve3([0, 0.5, 1].map(q => cu.getPointAt(a + (b - a) * q))); g.add(new T.Mesh(new T.TubeGeometry(sub, 4, r, 6, false), M)); } } else g.add(new T.Mesh(new T.TubeGeometry(cu, 40, r, 8, false), M));
        const hd = new T.Mesh(new T.CylinderGeometry(0, r * 3.4, r * 8, 14), M), tn = cu.getTangentAt(1); hd.position.copy(cu.getPointAt(1)).addScaledVector(tn, r * 1.5); hd.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), tn); g.add(hd);
        const beads = [0, 1, 2].map(() => { const b = new T.Mesh(new T.SphereGeometry(r * 2, 12, 8), M); g.add(b); return b; });
        g.visible = false; (l.spin ? K.groups.find(G => G.spin).o : sc).add(g); L.push({ id, g, cu, beads, when: l.when, run: l.run, mv: l.mv });
      }));

      const v = {}, box = new T.Box3(), tmp = new T.Vector3(), UP = new T.Vector3(0, 1, 0);
      let raf = 0, last = 0, exT = S.ex ? 1 : 0, exE = exT, ang = 0, fly = null, seen = true, ph = 0;
      const alone = () => !!S.solo && !S.wh; // only one part on the screen
      // moving parts: every value of the state walks to its wanted value
      const MO = o.motion, ST = MO ? Object.assign({}, MO.start) : {}; let mt = 0, mk = '';
      const move = t => { if (!MO) return false; const k = S.step + (S.run ? 'r' : ''); if (k !== mk) { mk = k; mt = 0; } mt += t; const f = S.ex || alone() ? null : S.step >= 0 ? o.path[S.step].st : S.run ? MO.run : null, jump = reduced(), w = typeof f === 'function' ? f(jump && S.step >= 0 ? 99 : mt) : f; let on = false;
        Object.keys(MO.start).forEach(q => { const to = w && w[q] !== undefined ? w[q] : MO.start[q], d = to - ST[q], sp = MO.speed[q] || 2, m = (sp.length ? sp[d > 0 ? 0 : 1] : sp) * t; if (!d) return; ST[q] = jump || Math.abs(d) <= m ? to : ST[q] + Math.sign(d) * m; on = true; }); return on; };
      const set = (G, e, a) => { const q = alone() ? G.so : G.ex, f = alone() ? 1 : S.solo ? 0 : e; G.o.position.set(q[0] * f, q[1] * f, q[2] * f); (G.ft || (G.ft = new T.Vector3())).copy(G.o.position); if (G.spin) G.o.rotation.x = S.solo ? 0 : a; if (G.mv) { G.o.rotation.set(0, 0, 0); G.o.scale.set(1, 1, 1); const at = G.o.position.clone(); G.o.position.set(0, 0, 0); G.mv(G.o, alone() ? MO.start : ST, S.solo ? 0 : a); G.o.position.add(at); if (Math.abs(G.o.quaternion.w) < 0.99999) G.rot = true; if ((!G.rot && !G.o.userData.hold) || G.o.userData.slide) G.ft.copy(G.o.position); } }; // userData.slide: turns about its own long axis while it moves, the label follows; userData.hold: a part that only bends (scale) keeps its label // ft = what a label follows: the way of a sliding part, but not the turning of a wheel
      const place = () => K.groups.forEach(G => set(G, exE, ang));
      const visBox = (keys, t) => { box.makeEmpty(); K.groups.forEach(G => { if (keys ? !keys.includes(G.k) : !G.o.visible) return; set(G, t, 0); G.o.updateMatrixWorld(true); G.o.children.forEach(m => { if (m.isMesh && m.visible) box.expandByObject(m); }); set(G, exE, ang); }); return box.clone(); };
      // camera distance so that the whole box is inside the picture
      const fit = (b, dir, mg, mw) => { const c = b.getCenter(new T.Vector3()), d = dir.clone().normalize(), rt = new T.Vector3(0, 1, 0).cross(d).normalize(), up = d.clone().cross(rt), tv = Math.tan(cam.fov * Math.PI / 360), th = tv * cam.aspect; let D = 0;
        for (let i = 0; i < 8; i++) { tmp.set(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z).sub(c); const f = tmp.dot(d); D = Math.max(D, (Math.abs(tmp.dot(rt)) / th + f) * mw, (Math.abs(tmp.dot(up)) / tv + f) * mg); }
        return { t: c, p: c.clone().addScaledVector(d, D), r: b.getSize(new T.Vector3()).length() / 2 }; };
      // the arrows and two-finger moves cannot push the model out of the picture
      let base = null, dirty = true;
      const hold = q => { C.cursor.copy(q.c || q.t); C.maxTargetRadius = q.r; };
      const go = (q, quick) => { C.minDistance = Math.min(1.2, q.r * 0.6); C.maxTargetRadius = Infinity; if (quick || reduced()) { cam.position.copy(q.p); C.target.copy(q.t); hold(q); C.update(); fly = null; } else fly = { t: 0, q, p0: cam.position.clone(), t0: C.target.clone() }; kick(); };
      const land = () => { if (fly) { hold(fly.q); fly = null; } };
      v.home = quick => { const pv = alone() && o.views.parts && o.views.parts[S.solo], d = alone() ? pv || o.views.part : o.views[S.ex && !S.solo ? 'ex' : 'home']; const f = cam.aspect > 1.1 && o.views.fit || 1; v.look(d, quick, alone() ? 1.04 : 0.93 * f, alone() ? 1.04 : f); }; // fit below 1 = nearer on a wide picture, for a slim machine that leaves the corners of its box empty
      v.look = (d, quick, mg = 1.06, mw = 1.06, keys = null) => { vis(); place(); dirty = true; asked = [mg, mw, keys]; const w = st.clientWidth; base = fit(keys && typeof keys[0] !== 'string' ? new T.Box3(new T.Vector3(...keys[0]), new T.Vector3(...keys[1])) : visBox(keys, S.ex ? 1 : 0), new T.Vector3(d[0], d[1], d[2]), mg, mw * (labOn() && w >= WIDE ? w / (w - 2 * Math.min(170, w * 0.23)) : 1)); go(base, quick); }; // names stand left and right: leave room for them
      let asked = null; v.refit = () => { if (!asked || !base || st.clientWidth < WIDE) return; land(); tmp.copy(cam.position).sub(C.target); if (tmp.length() < base.p.distanceTo(base.t) * 0.85) return; v.look([tmp.x, tmp.y, tmp.z], false, ...asked); };
      // tap twice: closer to that point; tap twice again (also beside the model): back
      v.near = pt => { land(); if (!base) return; tmp.copy(cam.position).sub(C.target); const full = base.p.distanceTo(base.t); if (tmp.length() < full * 0.6) return v.home(); if (pt) go({ t: pt.clone(), p: pt.clone().addScaledVector(tmp, 0.45), r: base.r, c: base.t }); };
      v.cam = c => { if (c) { fly = null; base = c.b; C.minDistance = c.m; cam.position.copy(c.p); C.target.copy(c.t); C.cursor.copy(c.c); C.maxTargetRadius = c.r; C.update(); kick(); return c; } const q = fly && fly.q; return { p: (q ? q.p : cam.position).clone(), t: (q ? q.t : C.target).clone(), c: (q ? q.t : C.cursor).clone(), r: q ? q.r : C.maxTargetRadius, m: C.minDistance, b: base }; };
      v.cuts = k => meshes.some(m => m.userData.k === k && /[cy]/.test(m.userData.mode));
      v.zoom = f => { land(); tmp.copy(cam.position).sub(C.target); const l = Math.min(Math.max(tmp.length() * f, C.minDistance), C.maxDistance); cam.position.copy(C.target).add(tmp.setLength(l)); kick(); };
      const orbit = (a, p) => { tmp.copy(cam.position).sub(C.target); tmp.applyAxisAngle(UP, -a); const rt = UP.clone().cross(tmp).normalize(), pol = tmp.angleTo(UP); if (pol + p > 0.1 && pol + p < 3.04) tmp.applyAxisAngle(rt, p); cam.position.copy(C.target).add(tmp); };
      const pan = (x, y) => { tmp.copy(cam.position).sub(C.target); const h = 2 * tmp.length() * Math.tan(cam.fov * Math.PI / 360), rt = UP.clone().cross(tmp).normalize(), up = tmp.normalize().cross(rt), d = rt.multiplyScalar(-x * h).addScaledVector(up, -y * h); cam.position.add(d); C.target.add(d); };
      const vel = { x: 0, y: 0, tx: 0, ty: 0 }; // arrow speed now and wanted
      v.push = (x, y) => { land(); vel.tx = x; vel.ty = y; if (x || y) { vel.x = x * 0.6; vel.y = y * 0.6; if (!raf) last = performance.now(); } kick(); }; // speed follows real time, so a slow phone moves as far as a fast one
      v.touch = () => { cv.style.touchAction = S.fs ? 'none' : 'pan-y'; C.enablePan = S.fs; };
      v.size = () => { const w = st.clientWidth, h = st.clientHeight; if (!w || !h) return; R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); old = 2; kick(); };
      const vis = () => meshes.forEach(m => { const q = m.userData.mode, own = alone() && S.cut; m.visible = q === 'a' || (q === 'x' ? !own : q === 'y' ? own : (q === 'c') === S.cut); }) || K.groups.forEach(G => { G.o.visible = S.solo === G.k || (!alone() && !S.hid.has(G.k)); });
      const skin = () => {
        const s = S.step >= 0 ? o.path[S.step] : null, on = s ? s.on : S.wh ? [S.solo] : [], gh = s || S.wh;
        Object.values(K.mats).forEach(M => {
          const k = M.userData.k, hit = on.includes(k), g = gh && !hit;
          M.emissive.set(hit ? (s ? 0x16a34a : 0xf59e0b) : 0x000000); M.emissiveIntensity = hit ? (s ? 0.045 : 0.1) * (!o.flat ? 1 : M.userData.l.look === 'label' ? 0.2 : Math.min(1, 0.22 + M.color.r + M.color.g)) : 0; // dark plastic would turn all green
          const b = M.userData.l.look === 'glass' ? 0.2 : 1, q = g || b < 1; if (M.transparent !== !!q) { M.transparent = !!q; M.depthWrite = !q; M.needsUpdate = true; } M.opacity = g ? (s ? 0.13 : 0.1) * b : b;
        });
        meshes.forEach(m => { m.castShadow = !(S.ex && !S.solo) && !(gh && !on.includes(m.userData.k)) && m.material.opacity > 0.5; }); floor.visible = !S.solo && !S.ex; floor.children[1].visible = !gh; dirty = true;
        L.forEach(l => { l.on = s ? !!(s.leads && s.leads.includes(l.id)) : (l.id === 'air' || !!l.run) && S.run && !S.ex && !S.solo; l.g.visible = !!(l.on && (!l.when || l.when(ST))); });
      };
      v.apply = () => { vis(); skin(); old = 2; kick(); };
      const label = () => {
        const k = S.wh && S.solo; if (!k) { tag.hidden = true; return; }
        const b = visBox([k], exE), w = st.clientWidth, h = st.clientHeight; b.getCenter(tmp); tmp.y = b.max.y; tmp.project(cam);
        tag.hidden = false; tag.textContent = part(k)[1]; const tw = tag.offsetWidth / 2 + 6, x = Math.min(Math.max((tmp.x + 1) / 2 * w, tw), w - tw), y = Math.min(Math.max((1 - tmp.y) / 2 * h - 8, 34), h - 8); tag.style.transform = `translate(${x}px,${y}px) translate(-50%,-100%)`;
      };
      /* Labels. The parts are drawn once more, very small and each in its own flat colour. This tells which parts can be seen and where there is most of them:
         there the label is fixed, so it never points at a part that is behind another one. On a wide picture the names stand in two columns with a line to the part;
         on a narrow one there are numbers (names in the steps, where only a few parts are shown). A name without room becomes a number. */
      const WIDE = 520, lbs = st.querySelector('.v3-lbs'), LP = [...lbs.querySelectorAll('path')], idM = {}, rayL = new T.Raycaster();
      const LT = o.parts.map(([k, n], i) => { const el = document.createElement('div'); el.className = 'v3-lb'; el.innerHTML = `<i>${i + 1}</i><span>${esc(n)}</span>`; el.hidden = true; lbs.appendChild(el); return { k, el, on: false, G: null, p: new T.Vector3() }; });
      let idT = null, idB = null, old = 2, labT = 0, was0 = ''; // old: 1 = something moves, 2 = the state has changed
      const see = q => { tmp.copy(q.p).add(q.G.ft).project(cam); q.ax = (tmp.x + 1) / 2 * st.clientWidth; q.ay = (1 - tmp.y) / 2 * st.clientHeight; };
      const scan = moving => {
        const w = st.clientWidth, h = st.clientHeight, tw = 264, th = tw, want = S.step >= 0 ? o.path[S.step].on : null;
        if (!idT) { idT = new env.constructor(tw, th); idB = new Uint8Array(tw * th * 4); } // square; the camera stretches the picture into it
        const ms = meshes.map(m => m.material), gv = K.groups.map(G => G.o.visible), lv = L.map(l => l.g.visible), fv = floor.visible;
        meshes.forEach(m => { const i = idx(m.userData.k), sd = m.material.side, q = i + '/' + sd; if (!idM[q]) { const M = idM[q] = new T.MeshStandardMaterial({ side: sd }); M.emissive.setRGB((i + 1) / 255, ((i + 1) * 37 % 256) / 255, 1); M.onBeforeCompile = c => { c.fragmentShader = c.fragmentShader.replace('#include <dithering_fragment>', 'gl_FragColor = vec4(emissive, 1.0);'); }; } m.material = idM[q]; });
        K.groups.forEach(G => { if (want && !want.includes(G.k)) G.o.visible = false; }); L.forEach(l => { l.g.visible = false; }); floor.visible = false;
        R.setRenderTarget(idT); R.render(sc, cam); R.readRenderTargetPixels(idT, 0, 0, tw, th, idB); R.setRenderTarget(null);
        meshes.forEach((m, i) => { m.material = ms[i]; }); K.groups.forEach((G, i) => { G.o.visible = gv[i]; }); L.forEach((l, i) => { l.g.visible = lv[i]; }); floor.visible = fv;
        // how far is every point from the edge of its part
        const id = new Uint8Array(tw * th), ds = new Uint16Array(tw * th), n = LT.length, mx = new Uint16Array(n + 1), ar = new Uint32Array(n + 1), pt = new Int32Array(n + 1);
        for (let i = 0; i < id.length; i++) { const a = idB[i * 4]; id[i] = a && a <= n && idB[i * 4 + 1] === a * 37 % 256 ? a : 0; }
        for (let y = 1; y < th - 1; y++) for (let x = 1; x < tw - 1; x++) { const i = y * tw + x, a = id[i]; if (a) { ar[a]++; ds[i] = 1 + Math.min(id[i - 1] === a ? ds[i - 1] : 0, id[i - tw] === a ? ds[i - tw] : 0, id[i - tw - 1] === a ? ds[i - tw - 1] : 0, id[i - tw + 1] === a ? ds[i - tw + 1] : 0); } }
        for (let y = th - 2; y > 0; y--) for (let x = tw - 2; x > 0; x--) { const i = y * tw + x, a = id[i]; if (a) { ds[i] = Math.min(ds[i], 1 + Math.min(id[i + 1] === a ? ds[i + 1] : 0, id[i + tw] === a ? ds[i + tw] : 0, id[i + tw + 1] === a ? ds[i + tw + 1] : 0, id[i + tw - 1] === a ? ds[i + tw - 1] : 0)); if (ds[i] > mx[a]) { mx[a] = ds[i]; pt[a] = i; } } }
        const aim = (q, a) => { q.G = null; if (mx[a] < (ar[a] > 60 ? 1 : 2) || ar[a] < 12) return; /* thin but long, like an O-ring, is good too */ rayL.setFromCamera(new T.Vector2((pt[a] % tw + 0.5) / tw * 2 - 1, (Math.floor(pt[a] / tw) + 0.5) / th * 2 - 1), cam);
          const hit = rayL.intersectObjects(meshes.filter(m => m.userData.k === q.k && m.visible && m.parent.visible), false)[0]; if (hit) { q.G = hit.object.parent.userData.G; q.p.copy(hit.point).sub(q.G.ft); see(q); } };
        const at = q => { see(q); const x = Math.floor(q.ax / w * tw), y = Math.floor((1 - q.ay / h) * th); return x > 0 && y > 0 && x < tw - 1 && y < th - 1 ? y * tw + x : 0; };
        // machine running, camera still: the labels stay where they are; only the end of a line moves when its part has moved away
        const now0 = [...cam.position.toArray(), ...C.target.toArray(), exE].map(x => x.toFixed(3)).join(), hold = moving && old !== 2 && now0 === was0; was0 = now0;
        if (hold) { LT.forEach((q, j) => { if (!q.on) return; q.miss = id[at(q)] === j + 1 ? 0 : (q.miss || 0) + 1; if (q.miss > 2) { q.miss = 0; const x = q.ax, y = q.ay; aim(q, j + 1); if (!q.G) { q.on = false; q.el.hidden = true; } else if (!q.ab) { q.ox = q.cx += x - q.ax; q.oy = q.cy += y - q.ay; } } }); return; }
        LT.forEach((q, j) => { const a = j + 1; q.ar = ar[a]; q.miss = 0; if (q.G && mx[a] > 1) { const i = at(q); if (i && id[i] === a && ds[i] >= Math.max(2, mx[a] * 0.45)) return; } aim(q, a); }); // stay where it was, if that is still a good place
        LT.forEach(q => { q.hit = 0; if (q.G) { const a = id[at(q)]; q.hit = a ? LT[a - 1].k : 0; } });
        arrange(w, h);
      };
      const arrange = (w, h) => {
        const r0 = st.getBoundingClientRect(), cross = (a, b, p) => a.x0 < b.x1 + p && b.x0 < a.x1 + p && a.y0 < b.y1 + p && b.y0 < a.y1 + p;
        const no = [...fig.querySelectorAll('.v3-ov button, .v3-ov select, .v3-ov .v3-sc')].filter(b => b.offsetWidth).map(b => { const r = b.getBoundingClientRect(); return { x0: r.left - r0.left, x1: r.right - r0.left, y0: r.top - r0.top, y1: r.bottom - r0.top }; });
        const live = LT.filter(q => q.G), wide = w >= WIDE, names = wide || S.step >= 0, put = [];
        const size = (q, num) => { q.num = num; q.el.hidden = false; q.el.classList.toggle('num', num); q.w = q.el.offsetWidth; q.h = q.el.offsetHeight; };
        lbs.classList.toggle('narrow', !wide); live.forEach(q => size(q, !names)); let rest = live;
        if (wide) {
          const mid = live.reduce((a, q) => [Math.min(a[0], q.ax), Math.max(a[1], q.ax)], [w, 0]), cx = Math.min(Math.max((mid[0] + mid[1]) / 2, w * 0.35), w * 0.65), sd = [[], []], ST5 = 5, N = Math.floor(h / ST5); rest = [];
          live.forEach(q => sd[q.ax < cx ? 0 : 1].push(q)); sd.forEach(a => a.sort((p, q) => p.ay - q.ay));
          // best heights for one column in the given order: short lines, no overlap, not on a button
          const col = (a, side) => { if (!a.length) return []; const mw = Math.max(...a.map(q => q.w)), x0 = side ? w - 10 - mw : 10, bad = no.filter(b => b.x0 < x0 + mw + 4 && b.x1 > x0 - 4); let F = null; const from = [];
            a.forEach((q, i) => { const E = new Float64Array(N).fill(Infinity), B = new Int16Array(N).fill(-1); let best = Infinity, bi = -1, u = 0; const gap = i ? (a[i - 1].h + q.h) / 2 + 5 : 0;
              for (let y = 0; y < N; y++) { const c = y * ST5; if (i) for (; u < N && u * ST5 <= c - gap; u++) if (F[u] < best) { best = F[u]; bi = u; } if (c - q.h / 2 < 6 || c + q.h / 2 > h - 6 || bad.some(b => c + q.h / 2 + 5 > b.y0 && c - q.h / 2 - 5 < b.y1)) continue; const g = i ? best : 0; if (g < Infinity) { E[y] = g + Math.abs(c - q.ay); B[y] = bi; } } F = E; from.push(B); });
            let y = F.indexOf(Math.min(...F)); if (F[y] === Infinity) return null; const Y = []; for (let i = a.length - 1; i >= 0; i--) { Y[i] = y * ST5; y = from[i][y]; } return Y; };
          const end = (q, side) => side ? w - 10 - q.w : 10 + q.w, turn = (a, b, c, d, e, f) => Math.sign((c - a) * (f - b) - (d - b) * (e - a));
          for (let t = 0; t < 60; t++) { const Y = [col(sd[0], 0), col(sd[1], 1)], f = Y.indexOf(null);
            if (f < 0) { let sw = false; [0, 1].forEach(s => { const a = sd[s]; for (let i = 0; i < a.length && !sw && t < 30; i++) for (let j = i + 1; j < a.length && !sw; j++) { const p = a[i], q = a[j], x1 = end(p, s), x2 = end(q, s); if (turn(x1, Y[s][i], p.ax, p.ay, x2, Y[s][j]) !== turn(x1, Y[s][i], p.ax, p.ay, q.ax, q.ay) && turn(x2, Y[s][j], q.ax, q.ay, x1, Y[s][i]) !== turn(x2, Y[s][j], q.ax, q.ay, p.ax, p.ay)) { a[i] = q; a[j] = p; sw = true; } } }); if (sw) continue; // two lines cross: change places
              [0, 1].forEach(s => sd[s].forEach((q, i) => { q.ab = true; q.tx = s ? w - 10 - q.w / 2 : 10 + q.w / 2; q.ty = Y[s][i]; put.push(q); })); break; }
            const a = sd[f], b = sd[1 - f]; // no room: the part nearest to the middle goes to the other side, or the smallest part gets only its number
            if (b.length + 1 < a.length) { const q = a.reduce((p, c) => Math.abs(c.ax - cx) < Math.abs(p.ax - cx) ? c : p); a.splice(a.indexOf(q), 1); b.push(q); b.sort((p, c) => p.ay - c.ay); } else { const q = a.reduce((p, c) => c.ar < p.ar ? c : p); a.splice(a.indexOf(q), 1); rest.push(q); } }
          rest.forEach(q => size(q, true));
        }
        // labels close to their part: the first free place around it, small parts first
        const bx = q => ({ x0: q.tx - q.w / 2, x1: q.tx + q.w / 2, y0: q.ty - q.h / 2, y1: q.ty + q.h / 2 }), used = put.map(bx);
        const near = (q, hard) => { for (const d of q.num ? [0, 14, 24, 36, 50, 66, 86, 110] : [12, 22, 34, 48, 64, 84, 110, 140]) for (let i = 0; i < (d ? 16 : 1); i++) { const a = i * Math.PI / 8 - Math.PI / 2; q.tx = q.ax + (d ? Math.cos(a) * (q.w / 2 + d) : 0); q.ty = q.ay + (d ? Math.sin(a) * (q.h / 2 + d) : 0); const b = bx(q);
          if (b.x0 < 4 || b.y0 < 4 || b.x1 > w - 4 || b.y1 > h - 4 || no.some(n => cross(n, b, 3)) || used.some(n => cross(n, b, 3)) || (hard && live.some(n => n !== q && n.ax > b.x0 - 5 && n.ax < b.x1 + 5 && n.ay > b.y0 - 5 && n.ay < b.y1 + 5))) continue; return true; } return false; };
        rest.sort((p, q) => p.ar - q.ar); // a name without room is placed first in a second try; only then it becomes a number
        for (let t = 0, n0 = used.length, ok; t < 4; t++) { used.length = n0; ok = true; for (const q of rest) { if (q.num) continue; if (near(q, true) || near(q, false)) used.push(bx(q)); else { ok = false; if (t < 3) { rest.splice(rest.indexOf(q), 1); rest.unshift(q); } break; } } used.length = n0; if (ok) break; }
        rest.forEach(q => { q.ab = false; let ok = near(q, true) || near(q, false); if (!ok && !q.num) { size(q, true); ok = near(q, true) || near(q, false); } if (ok) { put.push(q); used.push(bx(q)); q.ox = q.tx - q.ax; q.oy = q.ty - q.ay; } });
        LT.forEach(q => { const on = put.includes(q); if (!on || !q.on || q.was !== q.ab) q.nw = true; q.on = on; q.was = q.ab; q.el.hidden = !on; });
      };
      const labels = (t, moving) => {
        const on = labOn(); lbs.hidden = !on; if (!on) { labT = 0; old = 2; return false; } if (moving && !old) old = 1;
        if (!st.clientWidth) return false; labT -= t; if (old && (!moving || labT <= 0)) { scan(moving); labT = fly || vel.x || vel.y || !S.run ? 0.25 : 0.5; old = moving ? 1 : 0; }
        const f = reduced() ? 1 : 1 - Math.exp(-Math.min(t, 0.1) * 11), w = st.clientWidth, h = st.clientHeight, d = ['', '']; let go = false;
        LT.forEach(q => { if (!q.on) return; see(q); const out = q.ax < 0 || q.ay < 0 || q.ax > w || q.ay > h; q.el.hidden = out; if (out) return;
          const gx = q.ab ? q.tx : q.ox, gy = q.ab ? q.ty : q.oy; if (q.nw) { q.cx = gx; q.cy = gy; q.nw = false; } q.cx += (gx - q.cx) * f; q.cy += (gy - q.cy) * f; if (Math.abs(gx - q.cx) + Math.abs(gy - q.cy) > 0.4) go = true; else { q.cx = gx; q.cy = gy; }
          q.x = q.ab ? q.cx : q.ax + q.cx; q.y = q.ab ? q.cy : q.ay + q.cy; q.el.style.transform = `translate(${(q.x - q.w / 2).toFixed(1)}px,${(q.y - q.h / 2).toFixed(1)}px)`;
          const ex = Math.min(Math.max(q.ax, q.x - q.w / 2), q.x + q.w / 2), ey = q.ab ? q.y : Math.min(Math.max(q.ay, q.y - q.h / 2), q.y + q.h / 2); if (Math.hypot(ex - q.ax, ey - q.ay) > 3) { const e = `M${q.ax.toFixed(1)} ${q.ay.toFixed(1)}`; d[0] += `${e}L${ex.toFixed(1)} ${ey.toFixed(1)}`; d[1] += e + 'h.01'; } });
        LP.forEach((p, i) => p.setAttribute('d', d[i >> 1])); return go;
      };
      const labAt = (x, y) => { let k = null, b = 1e9; if (!lbs.hidden) LT.forEach(q => { const p = q.num ? 7 : 3, e = Math.hypot(x - q.x, y - q.y); if (q.on && !q.el.hidden && Math.abs(x - q.x) < q.w / 2 + p && Math.abs(y - q.y) < q.h / 2 + p && e < b) { b = e; k = q.k; } }); return k; };
      // slow device: first fewer pixels and a still shadow, then a plain light without shadow and surface relief
      let level = 0, n = 0, sum = 0;
      const ease = l => { level = l; R.setPixelRatio(l > 1 ? 1 : Math.min(window.devicePixelRatio || 1, 1.25)); if (l > 1) { sun.castShadow = false; soft.forEach(q => sc.remove(q)); sc.environmentIntensity = 0.6; Object.values(K.mats).forEach(m => { m.bumpMap = null; if (m.defines) { delete m.defines.ETO_AGE; } m.needsUpdate = true; }); LK.all.forEach(t => { if (t.anisotropy > 1) { t.anisotropy = 1; t.needsUpdate = true; } }); } v.size(); };
      const pace = t => { if (!t || level > 1 || window.ETO_3DQ === 'high') { n = sum = 0; return; } n++; sum += t; if (n < 12 && (n < 4 || sum < 1)) return; /* very slow: do not wait for 12 pictures */ const a = sum / n; n = sum = 0; if (a > 0.045) ease(a > 0.09 ? 2 : level + 1); };
      const frame = now => {
        raf = 0; if (dead) return; if (!st.isConnected) { api.dispose(); if (cur === api) cur = null; return; }
        const real = Math.min(Math.max((now - last) / 1000, 0), 0.3), dt = Math.min(real, 0.05) || 0.016; last = now; let more = false;
        const want = S.ex ? 1 : 0; if (exT !== want && !S.solo) { exT = reduced() ? want : want > exT ? Math.min(1, exT + dt * 1.1) : Math.max(0, exT - dt * 1.4); more = dirty = true; }
        if (S.run) { ang += dt * 1.5 * (MO && MO.turn ? MO.turn(ST) : 1); ph = (ph + dt * 0.45) % 1; more = true; }
        if (move(real)) { more = true; if (level < 1) dirty = true; }
        exE = exT * exT * (3 - 2 * exT); place();
        L.forEach(l => { if (l.when) l.g.visible = !!(l.on && l.when(ST)); if (l.rate) l.g.rotation.x = ang * l.rate; if (l.mv && l.g.visible) { l.g.position.set(0, 0, 0); l.g.rotation.set(0, 0, 0); l.mv(l.g, ST, ang); } if (l.g.visible) l.beads.forEach((b, i) => b.position.copy(l.cu.getPointAt((ph + i / 3) % 1))); });
        if (fly) { fly.t = Math.min(1, fly.t + dt * 1.5); const q = fly.t * fly.t * (3 - 2 * fly.t); cam.position.lerpVectors(fly.p0, fly.q.p, q); C.target.lerpVectors(fly.t0, fly.q.t, q); if (fly.t >= 1) land(); more = true; }
        if (vel.tx || vel.ty || vel.x || vel.y) { const f = 1 - Math.exp(-real * 12); vel.x += (vel.tx - vel.x) * f; vel.y += (vel.ty - vel.y) * f; if (!vel.tx && !vel.ty && Math.hypot(vel.x, vel.y) < 0.02) vel.x = vel.y = 0; else if (S.mode === 'mv') pan(vel.x * real * 0.5, vel.y * real * 0.5); else orbit(vel.x * real * 1.3, vel.y * real * 1.1); more = true; }
        if (C.update()) more = true;
        if (dirty || (S.run && level < 1)) { R.shadowMap.needsUpdate = true; dirty = false; }
        R.render(sc, cam); label(); ruler(); pace(more ? real : 0); if (labels(real, more)) more = true;
        if (more && seen && st.clientWidth) kick();
      };
      // scale bar: a round length (1, 2, 5, 10 …) in real size at the middle of the view; it changes with every zoom
      const rl = fig.querySelector('.v3-sc'), scT = rl && rl.firstChild, scB = rl && rl.lastChild; let sc0 = '';
      v.scale = () => 2 * cam.position.distanceTo(C.target) * Math.tan(cam.fov * Math.PI / 360) / (st.clientHeight || 1) * (o.mm || 0); // millimetres on one pixel
      const ruler = () => { if (!rl || !st.clientHeight) return; const k = v.scale(), top = k * (st.clientWidth < 500 ? 88 : 128), e = Math.pow(10, Math.floor(Math.log10(top))), L = [5, 2, 1].find(q => q * e <= top) * e, w = (L / k).toFixed(1), id = w + L; if (id === sc0) return; sc0 = id; scB.style.width = w + 'px'; scT.textContent = (o.about ? '≈ ' : '') + (L >= 1000 ? L / 1000 + ' m' : +L.toPrecision(2) + ' mm'); };
      const kick = () => { if (!raf && !dead) raf = requestAnimationFrame(frame); };
      C.addEventListener('change', kick); C.addEventListener('start', () => { land(); kick(); });
      // the page keeps scrolling with the mouse wheel; the wheel zooms only in full screen or with Ctrl
      const wheel = e => { if (!S.fs && !e.ctrlKey) e.stopPropagation(); }; st.addEventListener('wheel', wheel, { capture: true, passive: true });
      // tap = pick a part
      let dn = null, one = 0; const ray = new T.Raycaster();
      cv.addEventListener('pointerdown', e => { dn = { x: e.clientX, y: e.clientY, t: e.timeStamp }; });
      cv.addEventListener('pointerup', e => {
        if (!dn || Math.hypot(e.clientX - dn.x, e.clientY - dn.y) > 8 || e.timeStamp - dn.t > 700) return; dn = null;
        const r = cv.getBoundingClientRect(), lk = labAt(e.clientX - r.left, e.clientY - r.top); if (lk) { if (one) { clearTimeout(one); one = 0; } solo(lk); return; }
        ray.setFromCamera(new T.Vector2((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2), cam);
        const seenM = meshes.filter(m => m.visible && m.parent.visible), h = ray.intersectObjects(seenM.filter(m => m.material.opacity > 0.5), false)[0] || ray.intersectObjects(seenM, false)[0];
        if (one) { clearTimeout(one); one = 0; v.near(h && h.point); return; }
        one = setTimeout(() => { one = 0; if (h && !dead && !alone()) solo(h.object.userData.k); }, 260);
      });
      cv.addEventListener('pointermove', e => { if (!e.buttons && e.pointerType === 'mouse') { const r = cv.getBoundingClientRect(); cv.style.cursor = labAt(e.clientX - r.left, e.clientY - r.top) ? 'pointer' : ''; } });
      cv.addEventListener('webglcontextlost', e => { e.preventDefault(); if (!dead) { const f = fail; api.dispose(); f('The 3D view was stopped by the device. Reopen this section to start it again.'); } });
      const ro = new ResizeObserver(() => v.size()); ro.observe(st);
      const io = new IntersectionObserver(x => { seen = x[x.length - 1].isIntersecting; if (seen) { last = performance.now(); kick(); } }); io.observe(st);
      v.dispose = () => { ro.disconnect(); io.disconnect(); if (raf) cancelAnimationFrame(raf); C.dispose(); meshes.forEach(m => m.geometry.dispose()); Object.values(K.mats).forEach(m => m.dispose()); LK.all.forEach(t => t.dispose()); floor.children.forEach(m => { m.geometry.dispose(); m.material.dispose(); }); if (sun.shadow.map) sun.shadow.map.dispose(); L.forEach(l => l.g.children.forEach(m => m.geometry.dispose())); env.dispose(); if (idT) idT.dispose(); Object.values(idM).forEach(m => m.dispose()); LT.forEach(q => q.el.remove()); lbs.hidden = true; R.dispose(); cv.remove(); if (R.forceContextLoss) R.forceContextLoss(); };
      v.seen = () => { const b = visBox(null, exE), q = { keys: [...new Set(K.groups.filter(G => G.o.visible).map(G => G.k))], x: 0, y: 0, w: 0, h: 0, a: Math.atan2(cam.position.x - C.target.x, cam.position.z - C.target.z) }; let x0 = 9, x1 = -9, y0 = 9, y1 = -9; cam.updateMatrixWorld();
        for (let i = 0; i < 8; i++) { tmp.set(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z).project(cam); x0 = Math.min(x0, tmp.x); x1 = Math.max(x1, tmp.x); y0 = Math.min(y0, tmp.y); y1 = Math.max(y1, tmp.y); }
        q.x = (x0 + x1) / 2; q.y = (y0 + y1) / 2; q.w = (x1 - x0) / 2; q.h = (y1 - y0) / 2; return q; };
      v.std = () => ({ looks: [...new Set(Object.values(K.mats).map(m => m.userData.l.look).filter(Boolean))], plain: Object.values(K.mats).filter(m => !m.userData.l.look).length, shadow: R.shadowMap.enabled && meshes.every(m => m.receiveShadow) }); // for tools/qa3d.js
      v.labels = () => lbs.hidden ? [] : LT.filter(q => q.on).map(q => ({ k: q.k, num: q.num, x: q.x, y: q.y, w: q.w, h: q.h, ax: q.ax, ay: q.ay, at: q.hit })); // for tools/qa3d.js
      v.stats = () => ({ tris: R.info.render.triangles, calls: R.info.render.calls, level, programs: R.info.programs.length });
      v.snap = (w, h, type, q, eye) => { R.setPixelRatio(1); R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); exE = exT = S.ex ? 1 : 0; place(); while (todo.length) dig(); v.home(true); v.zoom(1.12); if (eye) { C.target.set(...eye.to); cam.position.set(...eye.from); } C.update(); R.shadowMap.needsUpdate = true; R.render(sc, cam); const u = cv.toDataURL(type, q); R.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); v.size(); return u; };
      v.touch(); v.size(); vis(); skin(); place(); v.home(true); R.shadowMap.needsUpdate = true; R.render(sc, cam);
      const later = () => { if (dead || level > 1) return; if (dig()) setTimeout(later, 0); else kick(); }; setTimeout(later, 60);
      return v;
    }
    return api;
  }

  function scan(el) { if (cur) { cur.dispose(); cur = null; } const f = el && el.querySelector && el.querySelector('.v3'); if (f) cur = mount(f); }
  ETO.v3d = { model, scan, get cur() { return cur; } };
})();
