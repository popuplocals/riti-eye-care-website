/* Riti Eye Care - "Our Services" moving dot pictures (2026-11-30).
   The 18 dot-grid drawings are copied unchanged from the first website (riti-eye-care, site/js/svc-art.js):
   same 14 px grid, shapes, sizes and colours (iris in the old cyan-teal, as on the first site's treatment cards).
   Added here: movement, in the style of the reference screen recording:
   - switching service: the dots sweep from left to right into the next picture
   - always: lit dots shimmer softly, the coloured parts (teal / amber / red) pulse, a faint scan band crosses
   Reduced motion: the picture is drawn once, no animation. Draws only while on screen.
   Use: RitiDots.mount(canvas); RitiDots.show('cataract'); */
(function () {
  'use strict';
  const W = 640, H = 400, G = 14; // coarse grid so the dots read boldly (as on the first site)
  const COL = { ink: [238, 233, 224], teal: [52, 186, 172], amber: [255, 138, 61], red: [229, 72, 77], cloud: [214, 222, 226], white: [255, 255, 255] };
  const ACCENT = { teal: 1, amber: 1, red: 1 };

  /* ---------- shapes (pixel space) - from the first website ---------- */
  const almond = (cx, cy, w, h) => (x, y) => { const u = (x - cx) / w; return Math.abs(u) < 1 && Math.abs(y - cy) < h * (1 - u * u); };
  const almondEdge = (cx, cy, w, h, t = G * 1.05, upperOnly = false) => (x, y) => {
    const u = (x - cx) / w; if (Math.abs(u) >= 1.04) return false;
    if (upperOnly && y > cy) return false;
    const lim = Math.max(0, h * (1 - u * u)), d = Math.abs(y - cy);
    return d >= lim && d < lim + t;
  };
  const circle = (cx, cy, r) => (x, y) => (x - cx) ** 2 + (y - cy) ** 2 < r * r;
  const ring = (cx, cy, r1, r2) => (x, y) => { const d = Math.hypot(x - cx, y - cy); return d >= r1 && d < r2; };
  const ell = (cx, cy, rx, ry) => (x, y) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 < 1;
  const seg = (x1, y1, x2, y2, t) => (x, y) => {
    const dx = x2 - x1, dy = y2 - y1, L2 = dx * dx + dy * dy;
    const k = Math.max(0, Math.min(1, ((x - x1) * dx + (y - y1) * dy) / L2));
    return Math.hypot(x - (x1 + k * dx), y - (y1 + k * dy)) < t;
  };
  const drop = (cx, cy, r) => (x, y) => {
    if (y >= cy) return Math.hypot(x - cx, y - cy) < r;
    const k = (cy - y) / (r * 2.2); return k < 1 && Math.abs(x - cx) < r * (1 - k);
  };
  const spots = (pts, r) => (x, y) => pts.some(([px, py]) => Math.hypot(x - px, y - py) < r);
  const and = (...f) => (x, y) => f.every(g => g(x, y));
  const not = f => (x, y) => !f(x, y);
  const any = (...f) => (x, y) => f.some(g => g(x, y));
  const L = (t, c, a = 0.85, s = 0.42) => ({ t, c, a, s });

  // front-facing eye; o.iris/o.pupil/o.lid colour overrides, o.dx shifts the iris (squint)
  function front(cx = 320, cy = 205, w = 210, h = 112, o = {}) {
    const ir = h * 0.72, pr = ir * 0.4, ix = cx + (o.dx || 0), A = almond(cx, cy, w, h);
    return [
      L(almondEdge(cx, cy, w, h, o.lidT || G * 1.05, false), o.lid || 'ink', 0.9, o.lid ? 0.5 : 0.46),
      L(and(A, circle(ix - pr * 0.45, cy - pr * 0.45, pr * 0.32)), 'white', 1, 0.5),
      L(and(A, circle(ix, cy, pr)), o.pupil || null, o.pupil ? 1 : 0, 0.6),
      L(and(A, circle(ix, cy, ir)), o.iris || 'teal', 0.95, 0.5),
      L(A, 'ink', 0.5, 0.38)
    ];
  }
  // side view (cut through the eye), cornea on the right
  function side(o = {}, cx = 300, cy = 200, r = 132) {
    const body = circle(cx, cy, r);
    return [
      L(seg(cx - r + 4, cy + 6, cx - r - 92, cy + 20, 15), o.nerve || 'ink', o.nerve ? 0.9 : 0.55, 0.42),
      L(and(ring(cx + r * 0.7, cy, r * 0.4, r * 0.4 + (o.cornea ? 24 : 11)), not(body)), o.cornea || 'ink', o.cornea ? 1 : 0.75, o.cornea ? 0.6 : 0.44),
      L(ell(cx + r * 0.58, cy, r * 0.12, r * 0.3), o.lens || 'cloud', o.lens ? 0.9 : 0.6, 0.42),
      L(and(ring(cx, cy, r - 34, r - 14), x => x < cx + r * 0.35), o.retina || 'ink', o.retina ? 1 : 0.3, 0.55),
      L(ring(cx, cy, r - 14, r), 'ink', 0.9, 0.5),
      L(body, o.inside || 'ink', o.insideA || 0.12, o.inside ? 0.45 : 0.28)
    ];
  }
  const pair = (o1 = {}, o2 = {}, w = 120, h = 64) => [...front(198, 205, w, h, o1), ...front(442, 205, w, h, o2)];

  const SCENES = {
    checkup: () => [
      L(and(ring(320, 205, 158, 167), (x, y) => { const a = Math.abs(Math.atan2(y - 205, x - 320)) % (Math.PI / 2); return a < 0.42 || a > 1.15; }), 'teal', 0.95, 0.46),
      ...front()
    ],
    cataract: () => front(320, 205, 210, 112, { pupil: 'cloud' }),
    glaucoma: () => side({ nerve: 'amber' }),
    retina: () => [L(spots([[200, 150], [186, 232], [222, 268], [214, 120], [244, 300]], 9), 'red', 0.95, 0.48), ...side({ retina: 'teal' })],
    medretina: () => [L(circle(186, 200, 17), 'amber', 0.95, 0.48), ...side({ retina: 'teal' })],
    vitreo: () => [L(spots([[270, 160], [300, 240], [330, 190], [250, 220]], 7), 'ink', 0.9, 0.46), ...side({ inside: 'teal', insideA: 0.35 })],
    cornea: () => side({ cornea: 'teal' }, 270, 200, 132),
    kids: () => [L(seg(250, 318, 390, 318, 5), 'teal', 0.8, 0.4), ...pair({}, {}, 100, 56)],
    squint: () => pair({ dx: 0 }, { dx: 34 }),
    myopia: () => [
      L(any(seg(620, 150, 240, 200, 3.2), seg(620, 250, 240, 200, 3.2), seg(620, 200, 240, 200, 3.2)), 'amber', 0.9, 0.42),
      L(circle(240, 200, 10), 'amber', 1, 0.5),
      ...side({})
    ],
    dryeye: () => [L(any(drop(262, 336, 20), drop(334, 364, 16), drop(400, 332, 18)), 'teal', 0.95, 0.55), ...front(320, 170, 210, 100)],
    uveitis: () => [L(spots([[280, 184], [358, 218], [302, 248], [350, 170], [262, 228]], 13), 'red', 1, 0.6), ...front()],
    neuro: () => [
      L(any(seg(168, 206, 40, 232, 6), seg(110, 218, 70, 150, 5), seg(110, 218, 60, 300, 5)), 'teal', 0.9, 0.46),
      ...side({ nerve: 'teal' })
    ],
    oculoplastics: () => [L(almondEdge(320, 205, 210, 112, G * 2.2, true), 'teal', 0.95, 0.5), ...front()],
    contactlens: () => [L(ring(320, 205, 84, 100), 'white', 0.95, 0.5), ...front()],
    lowvision: () => [L(any(ring(456, 168, 74, 86), seg(516, 228, 590, 302, 9)), 'teal', 0.95, 0.5), ...front(280, 215, 200, 106)],
    orthoptics: () => [
      L(any(seg(198, 205, 320, 52, 3), seg(442, 205, 320, 52, 3)), 'teal', 0.75, 0.4),
      L(circle(320, 52, 11), 'amber', 1, 0.5),
      ...pair()
    ],
    optical: () => [
      L(any(ring(198, 205, 98, 108), ring(442, 205, 98, 108), seg(290, 188, 350, 188, 5), seg(100, 190, 40, 172, 5), seg(540, 190, 600, 172, 5)), 'teal', 0.95, 0.48),
      ...pair({}, {}, 96, 52)
    ]
  };

  /* ---------- dots ---------- */
  const BG_A = 0.07, BG_S = 0.18;                     // the faint background grid, as on the first site
  const dots = [];
  for (let y = G / 2; y < H; y += G) for (let x = G / 2; x < W; x += G) {
    dots.push({ x, y, ph: Math.random() * 6.283, rn: Math.random(),
      r: 238, g: 233, b: 224, a: BG_A, s: BG_S,                // now
      tr: 238, tg: 233, tb: 224, ta: BG_A, ts: BG_S, acc: 0,   // target
      at: 0 });                                                // when this dot starts moving
  }
  const cache = {};
  function target(key) {
    if (cache[key]) return cache[key];
    const layers = (SCENES[key] || SCENES.checkup)();
    return (cache[key] = dots.map(d => {
      const hit = layers.find(l => l.t(d.x, d.y));
      if (!hit) return [COL.ink, BG_A, BG_S, 0];
      if (!hit.c || !hit.a) return [COL.ink, 0, BG_S, 0];       // a hole (pupil)
      return [COL[hit.c], Math.min(1, hit.a * 1.1), Math.min(0.72, hit.s * 1.2), ACCENT[hit.c] ? 1 : 0];
    }));
  }

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let canvas, ctx, dpr = 1, visible = false, raf = 0, key = 'checkup';

  function show(k, instant) {
    key = SCENES[k] ? k : 'checkup';
    const T = target(key), now = performance.now();
    dots.forEach((d, i) => {
      const [c, a, s, acc] = T[i];
      d.tr = c[0]; d.tg = c[1]; d.tb = c[2]; d.ta = a; d.ts = s; d.acc = acc;
      d.at = now + (d.x / W) * 380 + d.rn * 160;                 // left-to-right sweep
      if (instant || reduce) { d.r = d.tr; d.g = d.tg; d.b = d.tb; d.a = d.ta; d.s = d.ts; }
    });
    if (reduce || !visible) draw(now, true);
  }

  function draw(t, still) {
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const scanX = ((t * 0.1) % (W + 300)) - 150;                 // faint band crossing every ~9 s
    for (const d of dots) {
      if (!still && t > d.at) {
        const k = 0.16;
        d.r += (d.tr - d.r) * k; d.g += (d.tg - d.g) * k; d.b += (d.tb - d.b) * k;
        d.a += (d.ta - d.a) * k; d.s += (d.ts - d.s) * k;
      }
      let a = d.a, s = d.s;
      if (!still && !reduce) {
        if (d.ta > 0.25) a *= 0.93 + 0.07 * Math.sin(t * 0.003 + d.ph);                                   // soft shimmer
        if (d.acc) { const p = 0.5 + 0.5 * Math.sin(t * 0.004 + d.x * 0.012); a *= 0.8 + 0.2 * p; s *= 0.94 + 0.1 * p; } // pulse
        const band = Math.abs(d.x - scanX);
        if (band < 70 && d.ta > 0.1) a = Math.min(1, a + 0.14 * (1 - band / 70));
      }
      if (a < 0.01) continue;
      const q = G * s;
      ctx.fillStyle = `rgba(${d.r | 0},${d.g | 0},${d.b | 0},${a.toFixed(3)})`;
      ctx.fillRect(d.x - q / 2, d.y - q / 2, q, q);
    }
  }

  function loop(t) { draw(t, false); raf = visible ? requestAnimationFrame(loop) : 0; }

  function mount(c) {
    canvas = c;
    ctx = canvas.getContext('2d');
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr; canvas.height = H * dpr;
    show(key, true);
    if (reduce) { draw(performance.now(), true); return; }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(es => {
        visible = es.some(e => e.isIntersecting);
        if (visible && !raf) raf = requestAnimationFrame(loop);
      }).observe(canvas);
    } else { visible = true; raf = requestAnimationFrame(loop); }
  }

  window.RitiDots = { mount, show, keys: Object.keys(SCENES) };
})();
