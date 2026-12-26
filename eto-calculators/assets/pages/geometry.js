(function () {
  const { R, lvl } = ETO;
  const PI = Math.PI, D = 180 / PI, RAD = PI / 180;
  const sh = (...a) => v => a.includes(v.s);
  // volume of liquid (m³) in a horizontal cylinder of radius r, length L, filled to height h
  const hcyl = (r, L, h) => { h = Math.min(Math.max(h, 0), 2 * r); return L * (r * r * Math.acos((r - h) / r) - (r - h) * Math.sqrt(Math.max(0, 2 * r * h - h * h))); };
  ETO.page({
    title: 'Geometry & Tanks', icon: '🔺', accent: '#0891b2',
    subtitle: 'Areas, volumes, circle segments, partly-filled tanks, pipes and distances.',
    refs: ['Plane & solid geometry'],
    calcs: [
      {
        fig: () => { const D = ETO.D; const SF = `fill="color-mix(in srgb,var(--accent) 16%,var(--card))" stroke="var(--ink-2)" stroke-width="2.2"`;
const SN = `fill="none" stroke="var(--ink-2)" stroke-width="2.2"`;
const DL = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--mut)" stroke-width="1.4" stroke-dasharray="5 4"/>`;
const DM = (x1, y1, x2, y2, t, tx, ty, a = 'middle') => `<line class="ar" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" marker-start="url(#ah)" marker-end="url(#ah)"/>` + (t ? D.t(tx, ty, t, 'lb', a) : '');
const GR = (k, inner) => `<g class="shp sh-${k}">` + D.hs(k, inner) + `</g>`;
const CSS = (id, key, ks) => `<style>#fg-${id} .shp{display:none}` + ks.map(k => `#fg-${id}[data-in-${key}="${k}"] .sh-${k}`).join(',') + `{display:inline}</style>`;
const NOTE = D.t(20, 258, 'Letters match the input boxes – not to scale', 'bs', 'start');

const sec = (() => { const r = 150, a = 60 * Math.PI / 180; return `M200 210L${200 + r} 210A${r} ${r} 0 0 0 ${200 + r * Math.cos(a)} ${210 - r * Math.sin(a)}Z`; })();
const hex = Array.from({ length: 6 }, (_, i) => { const a = Math.PI / 6 + i * Math.PI / 3; return `${300 + 95 * Math.cos(a)},${130 + 95 * Math.sin(a)}`; }).join(' ');
return ETO.fig({ id: 'gar', title: 'The selected 2-D shape and its dimensions', w: 600, h: 270, minw: 400,
  svg: CSS('gar', 's', ['circle', 'rect', 'tri', 'tri3', 'trap', 'para', 'ell', 'ring', 'sect', 'poly']) +
    GR('circle', `<circle cx="300" cy="125" r="95" ${SF}/>` + D.dot(300, 125) + `<line x1="300" y1="125" x2="395" y2="125" stroke="var(--ink-2)" stroke-width="2"/>` + D.t(348, 117, 'r', 'lb')) +
    GR('rect', `<rect x="190" y="50" width="220" height="140" ${SF}/>` + DM(190, 212, 410, 212, 'w', 300, 234) + DM(432, 50, 432, 190, 'h', 444, 125, 'start')) +
    GR('tri', `<polygon points="170,200 430,200 340,50" ${SF}/>` + DL(340, 50, 340, 200) + D.t(350, 130, 'h', 'lb', 'start') + DM(170, 222, 430, 222, 'w (base)', 300, 244)) +
    GR('tri3', `<polygon points="170,200 430,200 340,50" ${SF}/>` + D.t(300, 222, 'c', 'lb') + D.t(244, 118, 'a', 'lb') + D.t(398, 118, 'b', 'lb')) +
    GR('trap', `<polygon points="160,200 440,200 370,70 230,70" ${SF}/>` + D.t(300, 60, 'a', 'lb') + D.t(300, 222, 'b', 'lb') + DL(300, 70, 300, 200) + D.t(310, 140, 'h', 'lb', 'start') + D.t(170, 130, 'legs (sum)', 'bs', 'end')) +
    GR('para', `<polygon points="160,200 380,200 440,70 220,70" ${SF}/>` + DL(220, 70, 220, 200) + D.t(210, 140, 'h', 'lb', 'end') + D.t(270, 222, 'w', 'lb') + D.t(424, 140, 'slant', 'lb', 'start')) +
    GR('ell', `<ellipse cx="300" cy="125" rx="160" ry="85" ${SF}/>` + D.dot(300, 125) + `<line x1="300" y1="125" x2="460" y2="125" stroke="var(--ink-2)" stroke-width="2"/><line x1="300" y1="125" x2="300" y2="40" stroke="var(--ink-2)" stroke-width="2"/>` + D.t(380, 117, 'a', 'lb') + D.t(290, 85, 'b', 'lb', 'end')) +
    GR('ring', `<circle cx="300" cy="125" r="100" ${SF}/><circle cx="300" cy="125" r="55" fill="var(--card)" stroke="var(--ink-2)" stroke-width="2.2"/>` + D.dot(300, 125) + `<line x1="300" y1="125" x2="400" y2="125" stroke="var(--ink-2)" stroke-width="2"/><line x1="300" y1="125" x2="261" y2="86" stroke="var(--ink-2)" stroke-width="2"/>` + D.t(406, 129, 'r (outer)', 'lb', 'start') + D.t(256, 82, 'inner', 'lb', 'end')) +
    GR('sect', `<path d="${sec}" ${SF}/>` + D.t(280, 228, 'r', 'lb') + `<path d="M240 210A40 40 0 0 0 220 175.4" fill="none" stroke="var(--ink-2)" stroke-width="1.6"/>` + D.t(250, 196, 'angle', 'bs', 'start')) +
    GR('poly', `<polygon points="${hex}" ${SF}/>` + D.t(300, 244, 'side length (here n = 6)', 'lb')) + NOTE,
  keys: { circle: ['Circle', 'A = πr², circumference 2πr.'], rect: ['Rectangle', 'A = w·h, perimeter 2(w + h).'], tri: ['Triangle (base, height)', 'A = ½·w·h; h is square to the base.'], tri3: ['Triangle (three sides)', 'Heron: A = √(s(s−a)(s−b)(s−c)), s = half the perimeter.'], trap: ['Trapezoid', 'A = ½(a + b)·h; a and b are the parallel sides.'], para: ['Parallelogram', 'A = w·h (height, not the slant side).'], ell: ['Ellipse', 'A = πab; a and b are the semi-axes.'], ring: ['Ring', 'A = π(R² − r²).'], sect: ['Sector', 'A = πr²·angle / 360.'], poly: ['Regular polygon', 'A = n·s² / (4·tan(180°/n)).'] } }); },
        id: 'area', icon: '⬛', title: 'Area & perimeter (2-D shapes)', desc: 'Pick a shape and enter its dimensions (any consistent unit).',
        formula: 'Circle πr²   Rectangle w·h   Triangle ½b·h   Trapezoid ½(a+b)h   Ellipse πab   Ring π(R²−r²)',
        inputs: [{ k: 's', l: 'Shape', opts: [['circle', 'Circle'], ['rect', 'Rectangle'], ['tri', 'Triangle (base, height)'], ['tri3', 'Triangle (three sides)'], ['trap', 'Trapezoid'], ['para', 'Parallelogram'], ['ell', 'Ellipse'], ['ring', 'Ring / annulus'], ['sect', 'Circular sector'], ['poly', 'Regular polygon']], v: 'circle' },
          { k: 'r', l: 'Radius r (outer R for ring)', v: 5, min: 0.0001, show: sh('circle', 'ring', 'sect') }, { k: 'ri', l: 'Inner radius', v: 3, min: 0, show: sh('ring') }, { k: 'ang', l: 'Sector angle', u: '°', v: 60, min: 0.01, max: 360, show: sh('sect') },
          { k: 'w', l: 'Width / base', v: 4, min: 0.0001, show: sh('rect', 'tri', 'para') }, { k: 'h', l: 'Height', v: 3, min: 0.0001, show: sh('rect', 'tri', 'trap', 'para') }, { k: 'sl', l: 'Slant side (parallelogram)', v: 3.5, min: 0.0001, show: sh('para') },
          { k: 'a', l: 'Side a / parallel side a / semi-axis a', v: 6, min: 0.0001, show: sh('trap', 'tri3', 'ell') }, { k: 'b', l: 'Side b / parallel side b / semi-axis b', v: 4, min: 0.0001, show: sh('trap', 'tri3', 'ell') }, { k: 'c', l: 'Side c', v: 5, min: 0.0001, show: sh('tri3') }, { k: 'sd', l: 'Slant side (trapezoid legs sum)', v: 6, min: 0.0001, show: sh('trap') },
          { k: 'n', l: 'Number of sides', v: 6, min: 3, step: 1, show: sh('poly') }, { k: 'len', l: 'Side length', v: 2, min: 0.0001, show: sh('poly') }],
        run: v => {
          let A, P, note = '';
          switch (v.s) {
            case 'circle': A = PI * v.r ** 2; P = 2 * PI * v.r; break;
            case 'rect': A = v.w * v.h; P = 2 * (v.w + v.h); break;
            case 'tri': A = v.w * v.h / 2; P = NaN; note = 'Perimeter needs all three sides.'; break;
            case 'tri3': { if (v.a + v.b <= v.c || v.a + v.c <= v.b || v.b + v.c <= v.a) throw new Error('Not a triangle'); const s = (v.a + v.b + v.c) / 2; A = Math.sqrt(s * (s - v.a) * (s - v.b) * (s - v.c)); P = 2 * s; break; }
            case 'trap': A = (v.a + v.b) * v.h / 2; P = v.a + v.b + v.sd; break;
            case 'para': A = v.w * v.h; P = 2 * (v.w + v.sl); break;
            case 'ell': A = PI * v.a * v.b; P = PI * (3 * (v.a + v.b) - Math.sqrt((3 * v.a + v.b) * (v.a + 3 * v.b))); note = 'Ellipse perimeter by Ramanujan\'s approximation.'; break;
            case 'ring': if (v.ri >= v.r) throw new Error('Inner radius must be smaller'); A = PI * (v.r ** 2 - v.ri ** 2); P = 2 * PI * (v.r + v.ri); break;
            case 'sect': A = PI * v.r ** 2 * v.ang / 360; P = 2 * v.r + 2 * PI * v.r * v.ang / 360; break;
            default: A = v.n * v.len ** 2 / (4 * Math.tan(PI / v.n)); P = v.n * v.len;
          }
          const res = [R('Area', A, '', 'auto', null, true)]; if (isFinite(P)) res.push(R('Perimeter / circumference', P, '', 'auto'));
          if (v.s === 'poly') res.push(R('Circumradius', v.len / (2 * Math.sin(PI / v.n)), '', 'auto'), R('Apothem', v.len / (2 * Math.tan(PI / v.n)), '', 'auto'));
          return { results: res, notes: note ? [note] : [] };
        }
      },
      {
        fig: () => { const D = ETO.D; const SF = `fill="color-mix(in srgb,var(--accent) 16%,var(--card))" stroke="var(--ink-2)" stroke-width="2.2"`;
const SN = `fill="none" stroke="var(--ink-2)" stroke-width="2.2"`;
const DL = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--mut)" stroke-width="1.4" stroke-dasharray="5 4"/>`;
const DM = (x1, y1, x2, y2, t, tx, ty, a = 'middle') => `<line class="ar" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" marker-start="url(#ah)" marker-end="url(#ah)"/>` + (t ? D.t(tx, ty, t, 'lb', a) : '');
const GR = (k, inner) => `<g class="shp sh-${k}">` + D.hs(k, inner) + `</g>`;
const CSS = (id, key, ks) => `<style>#fg-${id} .shp{display:none}` + ks.map(k => `#fg-${id}[data-in-${key}="${k}"] .sh-${k}`).join(',') + `{display:inline}</style>`;
const NOTE = D.t(20, 258, 'Letters match the input boxes – not to scale', 'bs', 'start');

const E = (cx, cy, rx, ry, back) => back ? `<path d="M${cx - rx} ${cy}A${rx} ${ry} 0 0 1 ${cx + rx} ${cy}" fill="none" stroke="var(--ink-2)" stroke-width="1.6" stroke-dasharray="5 4"/><path d="M${cx - rx} ${cy}A${rx} ${ry} 0 0 0 ${cx + rx} ${cy}" fill="none" stroke="var(--ink-2)" stroke-width="2.2"/>` : `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" ${SF}/>`;
const side = (x1, y1, x2, y2, x3, y3, x4, y4) => `<polygon points="${x1},${y1} ${x2},${y2} ${x3},${y3} ${x4},${y4}" fill="color-mix(in srgb,var(--accent) 10%,var(--card))" stroke="none"/><line x1="${x1}" y1="${y1}" x2="${x4}" y2="${y4}" stroke="var(--ink-2)" stroke-width="2.2"/><line x1="${x2}" y1="${y2}" x2="${x3}" y2="${y3}" stroke="var(--ink-2)" stroke-width="2.2"/>`;
const R = (x1, y, x2, t) => `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="var(--ink-2)" stroke-width="1.8"/>` + D.dot(x1, y) + D.t((x1 + x2) / 2, y - 6, t, 'lb');
return ETO.fig({ id: 'gvo', title: 'The selected solid and its dimensions', w: 600, h: 270, minw: 400,
  svg: CSS('gvo', 's', ['cyl', 'cone', 'sph', 'hem', 'box', 'fru', 'pyr', 'tor', 'pipe']) +
    GR('cyl', side(220, 60, 380, 60, 380, 210, 220, 210) + E(300, 210, 80, 20, 1) + E(300, 60, 80, 20) + R(300, 60, 380, 'r') + DM(410, 60, 410, 210, 'h', 420, 140, 'start')) +
    GR('cone', `<polygon points="300,40 210,210 390,210" fill="color-mix(in srgb,var(--accent) 10%,var(--card))" stroke="none"/><line x1="300" y1="40" x2="210" y2="210" stroke="var(--ink-2)" stroke-width="2.2"/><line x1="300" y1="40" x2="390" y2="210" stroke="var(--ink-2)" stroke-width="2.2"/>` + E(300, 210, 90, 22, 1) + DL(300, 40, 300, 210) + R(300, 210, 390, 'r') + D.t(292, 130, 'h', 'lb', 'end')) +
    GR('sph', `<circle cx="300" cy="125" r="95" ${SF}/>` + `<path d="M205 125A95 24 0 0 0 395 125" fill="none" stroke="var(--ink-2)" stroke-width="1.6"/><path d="M205 125A95 24 0 0 1 395 125" fill="none" stroke="var(--mut)" stroke-width="1.4" stroke-dasharray="5 4"/>` + R(300, 125, 395, 'r')) +
    GR('hem', `<path d="M205 190A95 95 0 0 1 395 190" ${SF}/>` + E(300, 190, 95, 24, 1) + R(300, 190, 395, 'r')) +
    GR('box', `<polygon points="190,90 370,90 370,210 190,210" ${SF}/><polygon points="190,90 240,50 420,50 370,90" ${SF}/><polygon points="370,90 420,50 420,170 370,210" ${SF}/>` + D.t(280, 230, 'l', 'lb') + D.t(408, 200, 'w', 'lb', 'start') + D.t(178, 155, 'h', 'lb', 'end')) +
    GR('fru', side(250, 70, 350, 70, 400, 210, 200, 210) + E(300, 210, 100, 24, 1) + E(300, 70, 50, 13) + R(300, 70, 350, 'r₂') + R(300, 210, 400, 'r₁') + DM(430, 70, 430, 210, 'h', 440, 140, 'start')) +
    GR('pyr', `<polygon points="210,200 330,220 400,180 280,165" fill="color-mix(in srgb,var(--accent) 10%,var(--card))" stroke="var(--ink-2)" stroke-width="1.6" stroke-dasharray="5 4"/><polygon points="305,40 210,200 330,220" ${SF}/><polygon points="305,40 330,220 400,180" ${SF}/>` + DL(305, 40, 305, 192) + D.t(296, 120, 'h', 'lb', 'end') + D.t(268, 232, 'a', 'lb')) +
    GR('tor', `<ellipse cx="300" cy="130" rx="170" ry="70" ${SF}/><ellipse cx="300" cy="130" rx="70" ry="24" fill="var(--card)" stroke="var(--ink-2)" stroke-width="2.2"/>` + D.dot(300, 130) + `<line x1="300" y1="130" x2="420" y2="130" stroke="var(--ink-2)" stroke-width="1.8"/>` + D.t(376, 150, 'R (centre to tube)', 'bs', 'start') + DM(420, 182, 470, 182, '', 0, 0) + D.t(445, 204, 'tube r', 'lb')) +
    GR('pipe', side(220, 60, 380, 60, 380, 210, 220, 210) + E(300, 210, 80, 20, 1) + E(300, 60, 80, 20) + `<ellipse cx="300" cy="60" rx="56" ry="14" fill="var(--card)" stroke="var(--ink-2)" stroke-width="2"/>` + R(300, 60, 380, '') + D.t(392, 50, 'r (outer)', 'lb', 'start') + D.t(300, 92, 'inner radius', 'bs') + DM(410, 60, 410, 210, 'h', 420, 140, 'start')) + NOTE,
  keys: { cyl: ['Cylinder', 'V = πr²h.'], cone: ['Cone', 'V = ⅓πr²h.'], sph: ['Sphere', 'V = 4/3·πr³.'], hem: ['Hemisphere', 'V = 2/3·πr³.'], box: ['Box', 'V = l·w·h.'], fru: ['Cone frustum', 'V = ⅓πh(r₁² + r₁r₂ + r₂²).'], pyr: ['Square pyramid', 'V = ⅓·a²·h.'], tor: ['Torus', 'V = 2π²·R·r²; enter r as the radius and R as the large radius.'], pipe: ['Pipe wall', 'V = π(r² − inner²)·h.'] } }); },
        id: 'vol', icon: '🧊', title: 'Volume & surface area (solids)', desc: 'Cylinder, cone, sphere, box, pipe wall and more. Results in the cube of your input unit; litres shown for metre inputs.',
        formula: 'Cylinder πr²h   Cone ⅓πr²h   Sphere 4/3πr³   Frustum ⅓πh(r₁²+r₁r₂+r₂²)   Torus 2π²Rr²',
        inputs: [{ k: 's', l: 'Solid', opts: [['cyl', 'Cylinder'], ['cone', 'Cone'], ['sph', 'Sphere'], ['hem', 'Hemisphere'], ['box', 'Rectangular box'], ['fru', 'Cone frustum'], ['pyr', 'Square pyramid'], ['tor', 'Torus'], ['pipe', 'Hollow cylinder (pipe)']], v: 'cyl' },
          { k: 'r', l: 'Radius r (outer for pipe / small radius torus)', v: 1, min: 0.0001, show: sh('cyl', 'cone', 'sph', 'hem', 'pipe', 'tor') }, { k: 'ri', l: 'Inner radius (pipe) / large radius R (torus)', v: 0.9, min: 0.0001, show: sh('pipe', 'tor') }, { k: 'r2', l: 'Second radius r₂ (frustum)', v: 0.5, min: 0, show: sh('fru') }, { k: 'r1', l: 'First radius r₁ (frustum)', v: 1, min: 0.0001, show: sh('fru') },
          { k: 'h', l: 'Height / length', v: 2, min: 0.0001, show: sh('cyl', 'cone', 'fru', 'pyr', 'pipe', 'box') }, { k: 'l', l: 'Length (box)', v: 3, min: 0.0001, show: sh('box') }, { k: 'w', l: 'Width (box)', v: 2, min: 0.0001, show: sh('box') }, { k: 'a', l: 'Base side (pyramid)', v: 2, min: 0.0001, show: sh('pyr') }],
        run: v => {
          let V, S;
          switch (v.s) {
            case 'cyl': V = PI * v.r ** 2 * v.h; S = 2 * PI * v.r * (v.r + v.h); break;
            case 'cone': { const sl = Math.hypot(v.r, v.h); V = PI * v.r ** 2 * v.h / 3; S = PI * v.r * (v.r + sl); break; }
            case 'sph': V = 4 / 3 * PI * v.r ** 3; S = 4 * PI * v.r ** 2; break;
            case 'hem': V = 2 / 3 * PI * v.r ** 3; S = 3 * PI * v.r ** 2; break;
            case 'box': V = v.l * v.w * v.h; S = 2 * (v.l * v.w + v.l * v.h + v.w * v.h); break;
            case 'fru': { const sl = Math.hypot(v.r1 - v.r2, v.h); V = PI * v.h / 3 * (v.r1 ** 2 + v.r1 * v.r2 + v.r2 ** 2); S = PI * (v.r1 ** 2 + v.r2 ** 2 + (v.r1 + v.r2) * sl); break; }
            case 'pyr': { const sl = Math.hypot(v.h, v.a / 2); V = v.a ** 2 * v.h / 3; S = v.a ** 2 + 2 * v.a * sl; break; }
            case 'tor': V = 2 * PI * PI * v.ri * v.r ** 2; S = 4 * PI * PI * v.ri * v.r; break;
            default: if (v.ri >= v.r) throw new Error('Inner radius must be smaller than outer radius'); V = PI * (v.r ** 2 - v.ri ** 2) * v.h; S = 2 * PI * (v.r + v.ri) * v.h + 2 * PI * (v.r ** 2 - v.ri ** 2);
          }
          return { results: [R('Volume', V, '', 'auto', null, true), R('Surface area', S, '', 'auto'), R('Volume if input in m → litres', V * 1000, 'L', 'auto')] };
        }
      },
      {
        id: 'circ', icon: '⭕', title: 'Circle quick converter', desc: 'Give any one of diameter, radius, circumference or area.',
        formula: 'C = πD     A = πr² = πD²/4',
        inputs: [{ k: 'g', l: 'Known', opts: [['d', 'Diameter'], ['r', 'Radius'], ['c', 'Circumference'], ['a', 'Area']], v: 'd' }, { k: 'x', l: 'Value', v: 100, min: 0.0001 }],
        run: v => { const r = v.g === 'd' ? v.x / 2 : v.g === 'r' ? v.x : v.g === 'c' ? v.x / (2 * PI) : Math.sqrt(v.x / PI); return { results: [R('Diameter', 2 * r, '', 'auto', null, true), R('Radius', r, '', 'auto'), R('Circumference', 2 * PI * r, '', 'auto'), R('Area', PI * r * r, '', 'auto')] }; }
      },
      {
        fig: () => { const D = ETO.D; const SF = `fill="color-mix(in srgb,var(--accent) 16%,var(--card))" stroke="var(--ink-2)" stroke-width="2.2"`;
const SN = `fill="none" stroke="var(--ink-2)" stroke-width="2.2"`;
const DL = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--mut)" stroke-width="1.4" stroke-dasharray="5 4"/>`;
const DM = (x1, y1, x2, y2, t, tx, ty, a = 'middle') => `<line class="ar" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" marker-start="url(#ah)" marker-end="url(#ah)"/>` + (t ? D.t(tx, ty, t, 'lb', a) : '');
const GR = (k, inner) => `<g class="shp sh-${k}">` + D.hs(k, inner) + `</g>`;
const CSS = (id, key, ks) => `<style>#fg-${id} .shp{display:none}` + ks.map(k => `#fg-${id}[data-in-${key}="${k}"] .sh-${k}`).join(',') + `{display:inline}</style>`;
const NOTE = D.t(20, 258, 'Letters match the input boxes – not to scale', 'bs', 'start');

const cx = 200, cy = 160, r = 115, a1 = 40 * Math.PI / 180, a2 = 140 * Math.PI / 180, p1 = [cx + r * Math.cos(a1), cy - r * Math.sin(a1)], p2 = [cx + r * Math.cos(a2), cy - r * Math.sin(a2)];
return ETO.fig({ id: 'gsg', title: 'Circle segment – chord, arc, segment height and central angle', w: 600, h: 290, minw: 420,
  svg: `<circle cx="${cx}" cy="${cy}" r="${r}" ${SN}/>` + D.hs('sg', `<path d="M${p2[0]} ${p2[1]}A${r} ${r} 0 0 1 ${p1[0]} ${p1[1]}Z" fill="#f59e0b" opacity=".35"/>`) +
    D.hs('ch', `<line x1="${p2[0]}" y1="${p2[1]}" x2="${p1[0]}" y2="${p1[1]}" stroke="var(--ink-2)" stroke-width="2.6"/>`) + D.t(cx, p1[1] + 18, 'chord', 'lb') +
    D.hs('arc', `<path d="M${p2[0]} ${p2[1]}A${r} ${r} 0 0 1 ${p1[0]} ${p1[1]}" fill="none" stroke="#dc2626" stroke-width="3"/>`) + D.t(cx, cy - r - 10, 'arc', 'lb') +
    `<line x1="${cx}" y1="${cy}" x2="${p1[0]}" y2="${p1[1]}" stroke="var(--ink-2)" stroke-width="1.8"/><line x1="${cx}" y1="${cy}" x2="${p2[0]}" y2="${p2[1]}" stroke="var(--ink-2)" stroke-width="1.8"/>` + D.dot(cx, cy) + D.t(cx + 72, cy - 34, 'r', 'lb') +
    D.hs('th', `<path d="M${cx + 30 * Math.cos(a1)} ${cy - 30 * Math.sin(a1)}A30 30 0 0 0 ${cx + 30 * Math.cos(a2)} ${cy - 30 * Math.sin(a2)}" fill="none" stroke="var(--ink-2)" stroke-width="1.6"/>`) + D.t(cx, cy - 38, 'θ', 'lb') +
    D.hs('ht', DM(cx, p1[1], cx, cy - r, '', 0, 0)) + D.t(cx + 12, (p1[1] + cy - r) / 2 + 4, 'h', 'lb', 'start') +
    D.t(360, 80, 'chord = 2r·sin(θ/2)', 'lb', 'start') + D.t(360, 104, 'arc = r·θ (θ in radians)', 'lb', 'start') + D.t(360, 128, 'h = r·(1 − cos(θ/2))', 'lb', 'start') + D.t(360, 152, 'segment = r²(θ − sin θ)/2', 'lb', 'start') + D.t(360, 182, 'Drawn with θ = 100°', 'bs', 'start'),
  keys: { sg: ['Segment', 'The area between the chord and the arc (shaded).'], ch: ['Chord', 'Straight line joining the ends of the arc.'], arc: ['Arc', 'The curved edge; length r·θ.'], th: ['Central angle θ', 'Angle at the centre between the two radii.'], ht: ['Segment height (sagitta)', 'From the middle of the chord to the arc.'] } }); },
        id: 'seg', icon: '🌙', title: 'Circle segment, chord & arc', desc: 'Chord length, arc length and segment area from the radius and one more value.',
        formula: 'chord = 2r·sin(θ/2)    arc = rθ    segment area = r²(θ − sinθ)/2',
        inputs: [{ k: 'r', l: 'Radius', v: 10, min: 0.0001 }, { k: 'by', l: 'Second value is', opts: [['ang', 'Central angle (°)'], ['ch', 'Chord length'], ['ht', 'Segment height (sagitta)']], v: 'ang' }, { k: 'x', l: 'Value', v: 60, min: 0.0001 }],
        run: v => {
          let th;
          if (v.by === 'ang') { if (v.x > 360) throw new Error('Angle cannot exceed 360°'); th = v.x * RAD; } else if (v.by === 'ch') { if (v.x > 2 * v.r) throw new Error('Chord cannot exceed the diameter'); th = 2 * Math.asin(v.x / (2 * v.r)); } else { if (v.x > 2 * v.r) throw new Error('Height cannot exceed the diameter'); th = 2 * Math.acos((v.r - v.x) / v.r); }
          const r = v.r;
          return { results: [R('Central angle', th * D, '°', 3), R('Chord length', 2 * r * Math.sin(th / 2), '', 'auto', null, true), R('Arc length', r * th, '', 'auto'), R('Segment height', r * (1 - Math.cos(th / 2)), '', 'auto'), R('Segment area', r * r * (th - Math.sin(th)) / 2, '', 'auto', null, true), R('Sector area', r * r * th / 2, '', 'auto')] };
        }
      },
      {
        fig: () => { const D = ETO.D; const SF = `fill="color-mix(in srgb,var(--accent) 16%,var(--card))" stroke="var(--ink-2)" stroke-width="2.2"`;
const SN = `fill="none" stroke="var(--ink-2)" stroke-width="2.2"`;
const DL = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--mut)" stroke-width="1.4" stroke-dasharray="5 4"/>`;
const DM = (x1, y1, x2, y2, t, tx, ty, a = 'middle') => `<line class="ar" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" marker-start="url(#ah)" marker-end="url(#ah)"/>` + (t ? D.t(tx, ty, t, 'lb', a) : '');
const GR = (k, inner) => `<g class="shp sh-${k}">` + D.hs(k, inner) + `</g>`;
const CSS = (id, key, ks) => `<style>#fg-${id} .shp{display:none}` + ks.map(k => `#fg-${id}[data-in-${key}="${k}"] .sh-${k}`).join(',') + `{display:inline}</style>`;
const NOTE = D.t(20, 258, 'Letters match the input boxes – not to scale', 'bs', 'start');

const r = 90, cx = 150, cy = 150, hp = r * 2 * 0.9 / 2.4, yl = cy + r - hp, hw = Math.sqrt(r * r - (yl - cy) ** 2);
const x = (r - hp) / r, fr = (Math.acos(x) - x * Math.sqrt(1 - x * x)) / Math.PI;
const seg = `M${cx - hw} ${yl}A${r} ${r} 0 0 0 ${cx + hw} ${yl}Z`;
return ETO.fig({ id: 'ght', title: 'Horizontal cylindrical tank – end view drawn to the defaults (Ø 2.4 m, sounding 0.9 m)', w: 600, h: 285, minw: 420,
  svg: D.t(150, 18, 'END VIEW', 'zn') + D.hs('liq', `<path d="${seg}" fill="#2563eb" opacity=".3"/><line x1="${cx - hw}" y1="${yl}" x2="${cx + hw}" y2="${yl}" stroke="#2563eb" stroke-width="2"/>`) + `<circle cx="${cx}" cy="${cy}" r="${r}" ${SN}/>` +
    DM(cx + r + 18, yl, cx + r + 18, cy + r, 'h', cx + r + 26, (yl + cy + r) / 2 + 4, 'start') + DM(cx - r, cy - r - 12, cx + r, cy - r - 12, 'D', cx, cy - r - 18) +
    D.t(420, 18, 'SIDE VIEW', 'zn') + `<rect x="310" y="60" width="220" height="180" rx="10" ${SN}/>` + `<clipPath id="ghtc"><rect x="310" y="60" width="220" height="180" rx="10"/></clipPath><rect x="310" y="${yl}" width="220" height="${cy + r - yl}" fill="#2563eb" opacity=".3" clip-path="url(#ghtc)"/>` + DM(310, 256, 530, 256, 'L (flat ends)', 420, 276) +
    D.t(420, 110, 'volume ≈ ' + (fr * 100).toFixed(1) + ' % full', 'lb') + D.t(420, 128, 'at 37.5 % of the height', 'bs'),
  keys: { liq: ['Liquid', 'At 0.9 m in a 2.4 m tank: 37.5 % of the height but only ' + (fr * 100).toFixed(1) + ' % of the volume – the tank is narrow at the bottom, so volume is not proportional to the sounding.'] } }); },
        id: 'hcyl', icon: '🛢️', title: 'Horizontal cylindrical tank – partial volume', desc: 'Volume at a measured liquid level (sounding), or the level for a given fill percentage. Flat ends assumed.',
        formula: 'V = L·[r²·acos((r−h)/r) − (r−h)·√(2rh − h²)]',
        inputs: [{ k: 'm', l: 'Calculate', opts: [['v', 'Volume from liquid height'], ['h', 'Height from fill %']], v: 'v' }, { k: 'dia', l: 'Tank diameter', u: 'm', v: 2.4, min: 0.01 }, { k: 'len', l: 'Tank length', u: 'm', v: 6, min: 0.01 }, { k: 'h', l: 'Liquid height', u: 'm', v: 0.9, min: 0, show: v => v.m === 'v' }, { k: 'p', l: 'Fill', u: '%', v: 40, min: 0, max: 100, show: v => v.m === 'h' }],
        run: v => {
          const r = v.dia / 2, Vt = PI * r * r * v.len; let h;
          if (v.m === 'v') { if (v.h > v.dia) throw new Error('Liquid height exceeds the tank diameter'); h = v.h; } else { const tgt = v.p / 100 * Vt; let lo = 0, hi = v.dia; for (let i = 0; i < 80; i++) { const mid = (lo + hi) / 2; if (hcyl(r, v.len, mid) < tgt) lo = mid; else hi = mid; } h = (lo + hi) / 2; }
          const V = hcyl(r, v.len, h);
          return { results: [R('Liquid volume', V, 'm³', 4, null, true), R('Liquid volume', V * 1000, 'litres', 1), R('Fill', V / Vt * 100, '%', 2), R('Liquid height', h, 'm', 4, null, v.m === 'h'), R('Total capacity', Vt, 'm³', 3)], notes: ['Dished / conical heads and trim or heel are ignored – use the vessel\'s tank calibration table for custody figures.'] };
        }
      },
      {
        fig: () => { const D = ETO.D; const SF = `fill="color-mix(in srgb,var(--accent) 16%,var(--card))" stroke="var(--ink-2)" stroke-width="2.2"`;
const SN = `fill="none" stroke="var(--ink-2)" stroke-width="2.2"`;
const DL = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--mut)" stroke-width="1.4" stroke-dasharray="5 4"/>`;
const DM = (x1, y1, x2, y2, t, tx, ty, a = 'middle') => `<line class="ar" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" marker-start="url(#ah)" marker-end="url(#ah)"/>` + (t ? D.t(tx, ty, t, 'lb', a) : '');
const GR = (k, inner) => `<g class="shp sh-${k}">` + D.hs(k, inner) + `</g>`;
const CSS = (id, key, ks) => `<style>#fg-${id} .shp{display:none}` + ks.map(k => `#fg-${id}[data-in-${key}="${k}"] .sh-${k}`).join(',') + `{display:inline}</style>`;
const NOTE = D.t(20, 258, 'Letters match the input boxes – not to scale', 'bs', 'start');

return ETO.fig({ id: 'gvt', title: 'Upright tank – the selected shape', w: 600, h: 270, minw: 400,
  svg: CSS('gvt', 't', ['c', 'b']) +
    GR('c', `<rect x="220" y="50" width="160" height="170" fill="none" stroke="none"/><path d="M220 50V210A80 18 0 0 0 380 210V50" ${SN}/><rect x="221" y="110" width="158" height="100" fill="#2563eb" opacity=".25"/><ellipse cx="300" cy="110" rx="80" ry="18" fill="#2563eb" opacity=".25" stroke="#2563eb" stroke-width="1.6"/><ellipse cx="300" cy="50" rx="80" ry="18" ${SN}/>` + DM(220, 24, 380, 24, 'D', 300, 18) + DL(166, 50, 218, 50) + DL(166, 210, 218, 210) + DM(160, 50, 160, 210, 'H', 150, 134, 'end') + DL(382, 110, 456, 110) + DL(382, 210, 456, 210) + DM(450, 110, 450, 210, 'h (liquid)', 460, 164, 'start')) +
    GR('b', `<polygon points="200,70 360,70 360,220 200,220" ${SN}/><polygon points="200,70 250,40 410,40 360,70" ${SN}/><polygon points="360,70 410,40 410,190 360,220" ${SN}/><polygon points="201,126 359,126 359,219 201,219" fill="#2563eb" opacity=".25"/><polygon points="360,126 409,96 409,189 360,219" fill="#2563eb" opacity=".18"/>` + D.t(280, 240, 'L', 'lb') + D.t(396, 222, 'W', 'lb', 'start') + DL(412, 40, 446, 40) + DL(412, 190, 446, 190) + DM(440, 40, 440, 190, 'H', 450, 120, 'start') + DL(176, 126, 198, 126) + DL(176, 220, 198, 220) + DM(182, 126, 182, 220, 'h (liquid)', 172, 177, 'end')) + D.t(20, 258, 'Letters match the input boxes – not to scale', 'bs', 'start'),
  keys: { c: ['Vertical cylinder', 'V = π(D/2)²·h.'], b: ['Box tank', 'V = L·W·h.'] } }); },
        id: 'vtank', icon: '🗄️', title: 'Vertical cylindrical & rectangular tank', desc: 'Contents and fill level of upright round tanks or box tanks.',
        formula: 'Cylinder: V = π(D/2)²·h     Box: V = L·W·h',
        inputs: [{ k: 't', l: 'Tank shape', opts: [['c', 'Vertical cylinder'], ['b', 'Rectangular box']], v: 'c' }, { k: 'dia', l: 'Diameter', u: 'm', v: 3, min: 0.01, show: v => v.t === 'c' }, { k: 'l', l: 'Length', u: 'm', v: 4, min: 0.01, show: v => v.t === 'b' }, { k: 'w', l: 'Width', u: 'm', v: 3, min: 0.01, show: v => v.t === 'b' }, { k: 'H', l: 'Tank height', u: 'm', v: 4, min: 0.01 }, { k: 'h', l: 'Liquid height', u: 'm', v: 2.5, min: 0 }, { k: 'd', l: 'Liquid density (for mass)', u: 'kg/L', v: 0.85, min: 0.1, step: 0.01 }],
        run: v => {
          if (v.h > v.H) throw new Error('Liquid height exceeds tank height');
          const A = v.t === 'c' ? PI * (v.dia / 2) ** 2 : v.l * v.w, V = A * v.h, Vt = A * v.H;
          return { results: [R('Contents', V, 'm³', 3, null, true), R('Contents', V * 1000, 'litres', 0), R('Contents mass', V * v.d, 'tonnes', 3), R('Fill', V / Vt * 100, '%', 1), R('Capacity per metre of height', A, 'm³/m', 3), R('Ullage (empty space)', Vt - V, 'm³', 3)] };
        }
      },
      {
        id: 'pipe', icon: '🪈', title: 'Pipe volume & weight', desc: 'Internal volume, steel weight and weight when full.',
        formula: 'ID = OD − 2t     V = π/4·ID²·L     m_steel = π/4·(OD² − ID²)·L·ρ_steel',
        inputs: [{ k: 'od', l: 'Outside diameter', u: 'mm', v: 114.3, min: 1 }, { k: 't', l: 'Wall thickness', u: 'mm', v: 6.02, min: 0.1 }, { k: 'l', l: 'Length', u: 'm', v: 6, min: 0.01 }, { k: 'rs', l: 'Steel density', u: 'kg/m³', v: 7850, min: 1000 }, { k: 'rf', l: 'Fluid density', u: 'kg/m³', v: 1000, min: 0 }],
        run: v => {
          const id = v.od - 2 * v.t; if (id <= 0) throw new Error('Wall thickness too large');
          const ai = PI / 4 * (id / 1000) ** 2, as = PI / 4 * ((v.od / 1000) ** 2 - (id / 1000) ** 2), vol = ai * v.l, ms = as * v.l * v.rs;
          return { results: [R('Inside diameter', id, 'mm', 2), R('Internal volume', vol * 1000, 'L', 1, null, true), R('Volume per metre', ai * 1000, 'L/m', 3), R('Steel weight', ms, 'kg', 1), R('Steel weight per metre', as * v.rs, 'kg/m', 2), R('Weight when full', ms + vol * v.rf, 'kg', 1)] };
        }
      },
      {
        id: 'slope', icon: '⛰️', title: 'Slope / gradient / gangway angle', desc: 'Rise and run to percent, degrees and ratio.',
        formula: 'gradient % = rise/run × 100     angle = atan(rise/run)',
        inputs: [{ k: 'rise', l: 'Rise', v: 1, min: 0 }, { k: 'run', l: 'Run (horizontal)', v: 12, min: 0.0001 }],
        run: v => ({ results: [R('Gradient', v.rise / v.run * 100, '%', 2, null, true), R('Angle', Math.atan(v.rise / v.run) * D, '°', 2, null, true), R('Ratio 1 : n', v.rise === 0 ? 'flat' : '1 : ' + ETO.fmt(v.run / v.rise, 2), ''), R('Slope length', Math.hypot(v.rise, v.run), '', 'auto')] })
      },
      {
        id: 'dist', icon: '📍', title: 'Distance between two points (2-D / 3-D)', desc: 'Straight-line distance, midpoint and bearing.',
        formula: 'd = √((x₂−x₁)² + (y₂−y₁)² + (z₂−z₁)²)',
        inputs: [{ k: 'x1', l: 'x₁', v: 0 }, { k: 'y1', l: 'y₁', v: 0 }, { k: 'z1', l: 'z₁', v: 0 }, { k: 'x2', l: 'x₂', v: 30 }, { k: 'y2', l: 'y₂', v: 40 }, { k: 'z2', l: 'z₂', v: 0 }],
        run: v => {
          const dx = v.x2 - v.x1, dy = v.y2 - v.y1, dz = v.z2 - v.z1;
          return { results: [R('Distance', Math.sqrt(dx * dx + dy * dy + dz * dz), '', 'auto', null, true), R('Horizontal distance', Math.hypot(dx, dy), '', 'auto'), R('Bearing (from +y, clockwise)', (Math.atan2(dx, dy) * D + 360) % 360, '°', 2), R('Midpoint', `(${ETO.fmt((v.x1 + v.x2) / 2, 3)}, ${ETO.fmt((v.y1 + v.y2) / 2, 3)}, ${ETO.fmt((v.z1 + v.z2) / 2, 3)})`, '')] };
        }
      }
    ]
  });
})();
