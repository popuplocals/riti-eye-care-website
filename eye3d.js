// Riti Eye Care - "Our Services" 3D eye (2026-11-30).
// Ported from the first website's "Know your eyes" eye (riti-eye-care site/js/eye-age3d.js): same eyeball, textures,
// lighting and the cataract / glaucoma / diabetic / close-up focus views; new views added so every one of the
// 18 services has its own look (scan rings, macula glow, floaters, tears, inflamed ring, nerve signals, eyelids,
// myopia focus, contact lens, magnifier, moving target, spectacles).
// Loaded on demand by script.js (dynamic import) when the services section is near; if WebGL or the three.js download
// fails, the moving dot picture (spec-dots.js) stays. Kept light: one renderer, dpr <= 1.5, no env map, no post FX;
// renders only while on screen.
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const AMBER = 0xff8a3d, TEAL = 0x34baac, RED = 0xe5484d;

// what each service looks like (anything left out is 0)
const BASE = { turn: 0, cut: 0, zoom: 1, shift: 0, rays: 0, stiff: 0, lensVis: 0, cloud: 0, glau: 0, dr: 0,
  scan: 0, mac: 0, float: 0, star: 0, target: 0, corn: 0, tears: 0, inflame: 0, neuro: 0, lids: 0, myo: 0, contact: 0, mag: 0, follow: 0, specs: 0 };
const POSE = {
  checkup:       { turn: 0.12, scan: 1 },
  cataract:      { turn: 0.1, zoom: 1.16, cloud: 1 },
  glaucoma:      { turn: -1.0, cut: 1, shift: -0.12, glau: 1, lensVis: 1 },
  retina:        { turn: -0.72, cut: 1, shift: -0.12, dr: 1, lensVis: 0.7 },
  medretina:     { turn: -0.85, cut: 1, shift: -0.1, mac: 1, lensVis: 0.7 },
  vitreo:        { turn: -0.8, cut: 1, shift: -0.1, float: 1, lensVis: 0.7 },
  kids:          { turn: 0.2, zoom: 0.9, shift: 0.1, star: 1 },
  squint:        { turn: 0.62, target: 1 },
  cornea:        { turn: 0.95, zoom: 1.06, corn: 1 },
  dryeye:        { turn: 0.08, tears: 1 },
  uveitis:       { turn: 0.06, zoom: 1.1, inflame: 1 },
  neuro:         { turn: -1.0, cut: 1, shift: -0.12, neuro: 1, lensVis: 0.7 },
  oculoplastics: { turn: 0.06, zoom: 0.92, lids: 1 },
  myopia:        { turn: -1.25, cut: 1, shift: 0.3, zoom: 0.92, rays: 1, myo: 1, lensVis: 1 },
  contactlens:   { turn: 0.55, zoom: 1.04, contact: 1 },
  lowvision:     { turn: 0.08, zoom: 0.94, shift: -0.18, mag: 1 },
  orthoptics:    { turn: 0, zoom: 0.94, follow: 1 },
  optical:       { turn: 0.12, zoom: 0.94, specs: 1 }
};
const SHAPE = new Set(['turn', 'cut', 'zoom', 'shift']);
// rise times (s): effects build up so the change reads as "happening", and clear fast when leaving
const RISE = { rays: 0.5, stiff: 0.7, cloud: 1.1, glau: 1.1, dr: 1.5 };
const DELAY = { stiff: 1.5, cloud: 0.3, glau: 0.5, dr: 0.6, mac: 0.5, float: 0.5, neuro: 0.5, myo: 0.4 };

/* ---------------- textures (small canvases, drawn once) ---------------- */
function canvasTex(w, h, paint, color = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  paint(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  if (color) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
const rnd = (a, b) => a + Math.random() * (b - a);

function irisTexture() {
  return canvasTex(512, 512, (g, S) => {
    const cx = S / 2, R = S / 2;
    let grd = g.createRadialGradient(cx, cx, R * 0.12, cx, cx, R);
    grd.addColorStop(0, '#7a4a22'); grd.addColorStop(0.32, '#5a3416'); grd.addColorStop(0.75, '#2e1a0b'); grd.addColorStop(1, '#0c0603');
    g.fillStyle = grd; g.beginPath(); g.arc(cx, cx, R, 0, Math.PI * 2); g.fill();
    for (let i = 0; i < 900; i++) {
      const a = Math.random() * Math.PI * 2, r0 = R * rnd(0.3, 0.38), r1 = R * rnd(0.55, 0.98), w = rnd(-0.045, 0.045);
      g.strokeStyle = `hsla(${rnd(22, 40)},${rnd(35, 70)}%,${rnd(22, 62)}%,${rnd(0.12, 0.52)})`;
      g.lineWidth = rnd(0.6, 1.9);
      g.beginPath(); g.moveTo(cx + Math.cos(a) * r0, cx + Math.sin(a) * r0);
      g.quadraticCurveTo(cx + Math.cos(a + w) * (r0 + r1) / 2, cx + Math.sin(a + w) * (r0 + r1) / 2, cx + Math.cos(a + w * 2) * r1, cx + Math.sin(a + w * 2) * r1);
      g.stroke();
    }
    g.strokeStyle = 'rgba(214,150,70,.38)'; g.lineWidth = R * 0.035; g.beginPath(); g.arc(cx, cx, R * 0.46, 0, Math.PI * 2); g.stroke();
    grd = g.createRadialGradient(cx, cx, R * 0.8, cx, cx, R);
    grd.addColorStop(0, 'rgba(0,0,0,0)'); grd.addColorStop(1, 'rgba(0,0,0,.9)');
    g.fillStyle = grd; g.beginPath(); g.arc(cx, cx, R, 0, Math.PI * 2); g.fill();
    grd = g.createRadialGradient(cx, cx, R * 0.31, cx, cx, R * 0.4);
    grd.addColorStop(0, 'rgba(4,3,2,.95)'); grd.addColorStop(1, 'rgba(4,3,2,0)');
    g.fillStyle = grd; g.beginPath(); g.arc(cx, cx, R * 0.4, 0, Math.PI * 2); g.fill();
    g.globalCompositeOperation = 'destination-out';   // the pupil is a real hole, so the lens behind it shows
    g.beginPath(); g.arc(cx, cx, R * 0.32, 0, Math.PI * 2); g.fill();
  });
}

function scleraTexture() {
  return canvasTex(512, 256, (g, w, h) => {
    const grd = g.createLinearGradient(0, 0, 0, h);
    grd.addColorStop(0, '#efe6de'); grd.addColorStop(0.25, '#f6f0ea'); grd.addColorStop(1, '#ead9cf');
    g.fillStyle = grd; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 46; i++) {
      let x = Math.random() * w, y = h * 0.45 + Math.random() * h * 0.55;
      g.beginPath(); g.moveTo(x, y);
      for (let k = 0; k < 30; k++) { x += rnd(-6, 6); y -= rnd(1.5, 6); g.lineTo(x, y); if (y < 16) break; }
      g.strokeStyle = `rgba(${rnd(170, 210) | 0},${rnd(35, 65) | 0},${rnd(40, 70) | 0},${rnd(0.1, 0.32)})`;
      g.lineWidth = rnd(0.4, 1.3); g.stroke();
    }
    const lg = g.createLinearGradient(0, 0, 0, 24);
    lg.addColorStop(0, 'rgba(80,70,66,.5)'); lg.addColorStop(1, 'rgba(80,70,66,0)');
    g.fillStyle = lg; g.fillRect(0, 0, w, 24);
  });
}

function retinaTexture() {
  return canvasTex(512, 256, (g, w, h) => {
    const grd = g.createLinearGradient(0, 0, 0, h);
    grd.addColorStop(0, '#7a1f14'); grd.addColorStop(0.6, '#c2502e'); grd.addColorStop(0.93, '#e88a4a'); grd.addColorStop(1, '#f6d08a');
    g.fillStyle = grd; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 14; i++) {
      let x = (i / 14) * w + Math.random() * 20, y = h;
      g.beginPath(); g.moveTo(x, y);
      for (let k = 0; k < 36; k++) { x += rnd(-5, 5); y -= rnd(3, 5); g.lineTo(x, y); if (y < h * 0.15) break; }
      g.strokeStyle = `rgba(120,10,10,${rnd(0.35, 0.7)})`; g.lineWidth = rnd(0.8, 2.2); g.stroke();
    }
  });
}

function bleedMaps() {
  const W = 512, H = 256, spots = [];
  for (let i = 0; i < 28; i++) spots.push({ x: Math.random() * W, y: H * rnd(0.4, 0.96), r: rnd(2.5, i < 5 ? 11 : 6.5), v: rnd(0.35, 1), sx: rnd(0.8, 1.6) });
  const color = canvasTex(W, H, (g) => {
    g.fillStyle = '#7a1510'; g.fillRect(0, 0, W, H);
    for (const s of spots) {
      const grd = g.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 2.2);
      grd.addColorStop(0, '#5a0b08'); grd.addColorStop(0.5, '#7c1812'); grd.addColorStop(1, '#962a1c');
      g.fillStyle = grd; g.beginPath(); g.ellipse(s.x, s.y, s.r * 2.2 * s.sx, s.r * 2.2, 0, 0, Math.PI * 2); g.fill();
    }
  });
  const order = canvasTex(W, H, (g) => {
    g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
    g.globalCompositeOperation = 'lighten';
    for (const s of spots) {
      const grd = g.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 2);
      const c = Math.round(s.v * 255);
      grd.addColorStop(0, `rgb(${c},${c},${c})`); grd.addColorStop(1, 'rgb(0,0,0)');
      g.fillStyle = grd; g.beginPath(); g.ellipse(s.x, s.y, s.r * 2 * s.sx, s.r * 2, 0, 0, Math.PI * 2); g.fill();
    }
  }, false);
  return { color, order };
}

function lensTexture() {
  return canvasTex(256, 128, (g, w, h) => {
    g.fillStyle = '#f2ead8'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 70; i++) {
      g.fillStyle = `rgba(${rnd(200, 255) | 0},${rnd(190, 235) | 0},${rnd(150, 200) | 0},${rnd(0.15, 0.45)})`;
      g.beginPath(); g.arc(Math.random() * w, Math.random() * h, rnd(3, 14), 0, Math.PI * 2); g.fill();
    }
    g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 2;
    for (let i = 0; i < 14; i++) { const x = (i / 14) * w; g.beginPath(); g.moveTo(x, 0); g.lineTo(x + rnd(-6, 6), h * rnd(0.25, 0.5)); g.stroke(); }
  });
}

const glowTex = () => canvasTex(128, 128, (g, S) => {
  const grd = g.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  grd.addColorStop(0, 'rgba(255,255,255,1)'); grd.addColorStop(0.35, 'rgba(255,255,255,.45)'); grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd; g.fillRect(0, 0, S, S);
});
// soft ring (for the inflamed band around the iris)
const ringTex = () => canvasTex(256, 256, (g, S) => {
  const grd = g.createRadialGradient(S / 2, S / 2, S * 0.2, S / 2, S / 2, S / 2);
  grd.addColorStop(0, 'rgba(255,255,255,0)'); grd.addColorStop(0.18, 'rgba(255,255,255,.95)'); grd.addColorStop(0.55, 'rgba(255,255,255,.35)'); grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd; g.fillRect(0, 0, S, S);
});
const starTex = () => canvasTex(128, 128, (g, S) => {
  const c = S / 2; g.translate(c, c); g.beginPath();
  for (let i = 0; i < 10; i++) { const r = i % 2 ? S * 0.18 : S * 0.44, a = -Math.PI / 2 + i * Math.PI / 5; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
  g.closePath(); g.fillStyle = '#ffd25a'; g.shadowColor = 'rgba(255,200,80,.9)'; g.shadowBlur = 14; g.fill();
});

/* ---------------- the eye ---------------- */
function buildEye(plane) {
  const clip = [plane];
  const group = new THREE.Group();

  const scleraGeo = new THREE.SphereGeometry(1, 64, 48, 0, Math.PI * 2, 0.445, Math.PI - 0.445);
  scleraGeo.rotateX(Math.PI / 2);
  group.add(new THREE.Mesh(scleraGeo, new THREE.MeshPhysicalMaterial({
    map: scleraTexture(), roughness: 0.4, clearcoat: 1, clearcoatRoughness: 0.12, side: THREE.DoubleSide, clippingPlanes: clip
  })));

  const retinaGeo = new THREE.SphereGeometry(0.962, 48, 32, 0, Math.PI * 2, 0.95, Math.PI - 0.95);
  retinaGeo.rotateX(Math.PI / 2);
  group.add(new THREE.Mesh(retinaGeo, new THREE.MeshStandardMaterial({
    map: retinaTexture(), roughness: 0.75, side: THREE.DoubleSide, clippingPlanes: clip, emissive: 0x401008, emissiveIntensity: 0.45
  })));

  const bm = bleedMaps();
  const bleedGeo = new THREE.SphereGeometry(0.952, 48, 32, 0, Math.PI * 2, 0.95, Math.PI - 0.95);
  bleedGeo.rotateX(Math.PI / 2);
  const bleed = new THREE.Mesh(bleedGeo, new THREE.MeshStandardMaterial({
    map: bm.color, alphaMap: bm.order, alphaTest: 0.999, roughness: 0.6, side: THREE.DoubleSide, clippingPlanes: clip
  }));
  group.add(bleed);

  const disc = new THREE.Mesh(new THREE.CircleGeometry(0.16, 32), new THREE.MeshStandardMaterial({ color: 0xf0b27a, roughness: 0.7, emissive: 0x3a1a08, emissiveIntensity: 0.4 }));
  disc.position.z = -0.948; group.add(disc);
  const cup = new THREE.Mesh(new THREE.CircleGeometry(0.13, 32), new THREE.MeshStandardMaterial({ color: 0xfbf1dc, roughness: 0.6, emissive: 0x4a4030, emissiveIntensity: 0.4 }));
  cup.position.z = -0.944; group.add(cup);

  // macula (medical retina): a warm glow beside the disc
  const macula = new THREE.Mesh(new THREE.CircleGeometry(0.22, 32), new THREE.MeshBasicMaterial({ map: glowTex(), color: AMBER, transparent: true, opacity: 0, depthWrite: false, clippingPlanes: clip }));
  macula.position.set(0.3, 0.02, -0.9); macula.lookAt(0, 0, 0); macula.renderOrder = 4; group.add(macula);

  const iris = new THREE.Mesh(new THREE.CircleGeometry(0.44, 64), new THREE.MeshStandardMaterial({ map: irisTexture(), roughness: 0.55, alphaTest: 0.5 }));
  iris.position.z = 0.882; group.add(iris);

  const backing = new THREE.Mesh(new THREE.CircleGeometry(0.24, 32), new THREE.MeshBasicMaterial({ color: 0x050403 }));
  backing.position.z = 0.5; group.add(backing);

  const lens = new THREE.Mesh(new THREE.SphereGeometry(0.34, 40, 24), new THREE.MeshStandardMaterial({
    map: lensTexture(), color: 0xc9e4ea, roughness: 0.3, transparent: true, opacity: 0.2, depthWrite: false, emissive: 0x6b5a3a, emissiveIntensity: 0
  }));
  lens.scale.z = 0.45; lens.position.z = 0.66; group.add(lens);

  const nerveGeo = new THREE.CylinderGeometry(0.15, 0.18, 0.72, 32); nerveGeo.rotateX(Math.PI / 2);
  const nerve = new THREE.Mesh(nerveGeo, new THREE.MeshStandardMaterial({ color: 0xe9b8a2, roughness: 0.6, emissive: TEAL, emissiveIntensity: 0 }));
  nerve.position.z = -1.26; group.add(nerve);

  const corGeo = new THREE.SphereGeometry(0.5, 48, 24, 0, Math.PI * 2, 0, 1.0); corGeo.rotateX(Math.PI / 2);
  const cornea = new THREE.Mesh(corGeo, new THREE.MeshPhysicalMaterial({
    color: 0xffffff, transparent: true, opacity: 0.16, roughness: 0.04, clearcoat: 1, clearcoatRoughness: 0.03, depthWrite: false, emissive: TEAL, emissiveIntensity: 0
  }));
  cornea.position.z = 0.58; cornea.renderOrder = 2; group.add(cornea);

  // contact lens: a thin tinted shell that slides onto the cornea
  const clGeo = new THREE.SphereGeometry(0.54, 48, 20, 0, Math.PI * 2, 0, 0.92); clGeo.rotateX(Math.PI / 2);
  const contact = new THREE.Mesh(clGeo, new THREE.MeshPhysicalMaterial({
    color: 0x7fe0d4, transparent: true, opacity: 0, roughness: 0.05, clearcoat: 1, depthWrite: false, side: THREE.DoubleSide
  }));
  contact.position.z = 0.6; contact.renderOrder = 3; group.add(contact);

  const glint = new THREE.Mesh(new THREE.CircleGeometry(0.06, 20), new THREE.MeshBasicMaterial({ map: glowTex(), transparent: true, depthWrite: false, opacity: 0.9 }));
  glint.position.set(-0.14, 0.16, 1.07); glint.renderOrder = 3; group.add(glint);

  // pressure haze inside (glaucoma)
  const haze = new THREE.Mesh(new THREE.SphereGeometry(0.9, 32, 20), new THREE.MeshBasicMaterial({
    color: AMBER, transparent: true, opacity: 0, side: THREE.BackSide, depthWrite: false, clippingPlanes: clip
  }));
  group.add(haze);

  // check-up: two teal rings sweeping out from the iris
  const scan = [0, 1].map(() => {
    const m = new THREE.Mesh(new THREE.RingGeometry(0.43, 0.46, 72), new THREE.MeshBasicMaterial({ color: TEAL, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide }));
    m.position.z = 1.0; m.renderOrder = 5; group.add(m); return m;
  });

  // uveitis: red inflamed band around the iris
  const inflame = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.7), new THREE.MeshBasicMaterial({ map: ringTex(), color: RED, transparent: true, opacity: 0, depthWrite: false }));
  inflame.position.z = 0.93; inflame.renderOrder = 4; group.add(inflame);

  // vitreo-retina: floaters drifting inside
  const floaters = Array.from({ length: 7 }, () => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(rnd(0.03, 0.055), 12, 8), new THREE.MeshStandardMaterial({ color: 0x2b2420, roughness: 0.8, transparent: true, opacity: 0, clippingPlanes: clip }));
    m.userData = { a: rnd(0, 6.28), r: rnd(0.15, 0.55), z: rnd(-0.6, 0.3), sp: rnd(0.0002, 0.0005) };
    group.add(m); return m;
  });

  // neuro: signals travelling along the optic nerve
  const pulses = Array.from({ length: 3 }, (_, i) => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), color: TEAL, transparent: true, opacity: 0, depthWrite: false }));
    s.scale.set(0.55, 0.55, 1); s.userData.ph = i / 3; s.renderOrder = 6; group.add(s); return s;
  });

  // dry eye: tear drops falling from the lower edge
  const tears = Array.from({ length: 4 }, (_, i) => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.05, 16, 12), new THREE.MeshPhysicalMaterial({ color: 0x9fe3ff, transparent: true, opacity: 0, roughness: 0.02, clearcoat: 1, depthWrite: false }));
    m.scale.set(0.8, 1.25, 0.8); m.userData = { x: lerp(-0.32, 0.32, i / 3) + rnd(-0.05, 0.05), ph: i * 0.27 };
    m.renderOrder = 5; group.add(m); return m;
  });

  // oculoplastics: upper and lower eyelids (the upper one lifts)
  const lidMat = new THREE.MeshStandardMaterial({ color: 0xd59a82, roughness: 0.7, transparent: true, opacity: 0 });
  const upper = new THREE.Mesh(new THREE.TorusGeometry(1.02, 0.09, 14, 60, Math.PI * 0.8), lidMat);
  const lower = new THREE.Mesh(new THREE.TorusGeometry(1.02, 0.07, 14, 60, Math.PI * 0.7), lidMat);
  upper.rotation.z = Math.PI * 0.1; lower.rotation.z = Math.PI + Math.PI * 0.15;
  const upperPivot = new THREE.Group(); upperPivot.add(upper); upperPivot.position.z = 0.3; group.add(upperPivot);
  lower.position.z = 0.3; group.add(lower);
  const lidLine = new THREE.Mesh(new THREE.TorusGeometry(1.1, 0.012, 8, 60, Math.PI * 0.6), new THREE.MeshBasicMaterial({ color: TEAL, transparent: true, opacity: 0, depthWrite: false }));
  lidLine.rotation.z = Math.PI * 0.2; upperPivot.add(lidLine);

  // focus rays (myopia): ribbons in the eye's own y-z plane, rebuilt each frame
  const RAYS = [-0.27, -0.1, 0.1, 0.27], quads = RAYS.length * 3;
  const pos = new Float32Array(quads * 4 * 3), idx = [];
  for (let q = 0; q < quads; q++) { const o = q * 4; idx.push(o, o + 1, o + 2, o, o + 2, o + 3); }
  const rayGeo = new THREE.BufferGeometry();
  rayGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); rayGeo.setIndex(idx);
  const rays = new THREE.Mesh(rayGeo, new THREE.MeshBasicMaterial({ color: AMBER, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false }));
  rays.renderOrder = 4; rays.frustumCulled = false; group.add(rays);
  const blur = new THREE.Mesh(new THREE.CircleGeometry(1, 32), new THREE.MeshBasicMaterial({ map: glowTex(), color: AMBER, transparent: true, opacity: 0, depthWrite: false }));
  blur.position.z = -0.935; blur.renderOrder = 4; group.add(blur);

  return { group, lens, nerve, cup, backing, glint, bleed, haze, rays, RAYS, blur, cornea, contact, macula, scan, inflame, floaters, pulses, tears, lidMat, upperPivot, lidLine };
}

function quad(pos, q, a, b, w) {
  const dy = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dy, dz) || 1, ny = (-dz / L) * w, nz = (dy / L) * w, o = q * 12;
  pos.set([0, a[0] + ny, a[1] + nz, 0, a[0] - ny, a[1] - nz, 0, b[0] - ny, b[1] - nz, 0, b[0] + ny, b[1] + nz], o);
}
// where a ray from p toward f meets the retina (sphere r .955), as a fraction of p->f (largest root)
function hitRetina(p, f) {
  const dy = f[0] - p[0], dz = f[1] - p[1];
  const A = dy * dy + dz * dz, B = 2 * (p[0] * dy + p[1] * dz), C = p[0] ** 2 + p[1] ** 2 - 0.955 ** 2;
  return { s: (-B + Math.sqrt(Math.max(0, B * B - 4 * A * C))) / (2 * A), dy, dz };
}

/* ---------------- public ---------------- */
export function createEye3D(host) {
  const canvas = document.createElement('canvas');
  canvas.className = 'eye-gl';
  canvas.setAttribute('aria-hidden', 'true');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' }); // throws without WebGL
  host.appendChild(canvas);
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.localClippingEnabled = true;

  const scene = new THREE.Scene();
  scene.add(new THREE.HemisphereLight(0xffffff, 0x4a5058, 0.75));
  const key = new THREE.DirectionalLight(0xffffff, 1.9); key.position.set(-2.5, 3, 4); scene.add(key);
  const fill = new THREE.DirectionalLight(0xfff4ea, 0.55); fill.position.set(3, 0.5, 3); scene.add(fill);
  const rim = new THREE.DirectionalLight(0x3f919d, 1.1); rim.position.set(2.5, -1, -3); scene.add(rim);
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 40);

  const plane = new THREE.Plane(new THREE.Vector3(0, 0, -1), 2);
  const eye = buildEye(plane);
  scene.add(eye.group);

  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), color: 0x3f919d, transparent: true, depthWrite: false, opacity: 0.16 }));
  halo.scale.set(4.4, 4.4, 1); halo.position.z = -2.2; halo.renderOrder = -1; scene.add(halo);

  // glaucoma pressure arrows
  const arrows = [];
  const coneGeo = new THREE.ConeGeometry(0.06, 0.16, 10);
  for (let i = 0; i < 7; i++) {
    const m = new THREE.Mesh(coneGeo, new THREE.MeshBasicMaterial({ color: AMBER, transparent: true, opacity: 0, depthWrite: false }));
    m.userData.ang = lerp(-1.25, 1.25, i / 6); m.userData.i = i; m.renderOrder = 6; scene.add(m); arrows.push(m);
  }
  // star (children), target (squint / orthoptics)
  const star = new THREE.Sprite(new THREE.SpriteMaterial({ map: starTex(), transparent: true, depthWrite: false, opacity: 0 }));
  star.scale.set(0.42, 0.42, 1); star.renderOrder = 7; scene.add(star);
  const target = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), color: TEAL, transparent: true, depthWrite: false, opacity: 0 }));
  target.scale.set(0.36, 0.36, 1); target.renderOrder = 7; scene.add(target);
  const targetDot = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), color: 0xffffff, transparent: true, depthWrite: false, opacity: 0 }));
  targetDot.scale.set(0.12, 0.12, 1); targetDot.renderOrder = 8; scene.add(targetDot);

  // low vision: a magnifying glass
  const mag = new THREE.Group();
  const magMetal = new THREE.MeshStandardMaterial({ color: 0x1e3b3a, metalness: 0.6, roughness: 0.3, transparent: true, opacity: 0 });
  mag.add(new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.04, 14, 60), magMetal));
  const glass = new THREE.Mesh(new THREE.CircleGeometry(0.45, 48), new THREE.MeshPhysicalMaterial({ color: 0xcff3ee, transparent: true, opacity: 0, roughness: 0.02, clearcoat: 1, depthWrite: false }));
  mag.add(glass);
  const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.7, 16), magMetal);
  handle.position.set(0.5, -0.5, 0); handle.rotation.z = Math.PI / 4; mag.add(handle);
  mag.position.z = 1.4; scene.add(mag);

  // optical: a spectacle frame
  const specs = new THREE.Group();
  const frameMat = new THREE.MeshStandardMaterial({ color: 0x14322c, metalness: 0.3, roughness: 0.35, transparent: true, opacity: 0 });
  specs.add(new THREE.Mesh(new THREE.TorusGeometry(0.78, 0.05, 14, 72), frameMat));
  const specGlass = new THREE.Mesh(new THREE.CircleGeometry(0.77, 60), new THREE.MeshPhysicalMaterial({ color: 0xd8f7f2, transparent: true, opacity: 0, roughness: 0.02, clearcoat: 1, depthWrite: false }));
  specs.add(specGlass);
  const bridge = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.5, 10), frameMat);
  bridge.rotation.z = Math.PI / 2; bridge.position.set(-1.0, 0.18, 0); specs.add(bridge);
  const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.6, 10), frameMat);
  arm.rotation.z = Math.PI / 2; arm.position.set(1.05, 0.12, -0.05); specs.add(arm);
  specs.position.z = 1.25; scene.add(specs);

  const S = { ...BASE }, T = { ...BASE };
  let since = 0, visible = false, raf = 0, last = 0;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function resize() {
    const W = Math.max(1, host.clientWidth), H = Math.max(1, host.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    const tan = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    camera.position.set(0, 0, Math.max(1.62 / tan, 2.3 / (tan * camera.aspect)));
    camera.updateProjectionMatrix();
    if (!visible || reduce) render(performance.now(), 0);
  }

  function setCondition(k, instant) {
    Object.assign(T, BASE, POSE[k] || {});
    since = 0;
    if (instant || reduce || !visible) { Object.assign(S, T); render(performance.now(), 0); }
  }

  // a still picture of one service's view (phones show one per service; the live eye moves to the one in view).
  // Renders that view, copies the canvas, then puts the current view straight back, all before the screen repaints.
  function snapshot(k) {
    const keepS = { ...S }, keepT = { ...T }, keepSince = since;
    Object.assign(T, BASE, POSE[k] || {}); Object.assign(S, T); since = 99;
    render(performance.now(), 0);
    const url = canvas.toDataURL('image/png');
    Object.assign(S, keepS); Object.assign(T, keepT); since = keepSince;
    render(performance.now(), 0);
    return url;
  }

  function render(t, dt) {
    since += dt;
    for (const k in S) {
      let tg = T[k];
      if (DELAY[k] && since < DELAY[k]) tg = Math.min(tg, S[k]);
      const up = tg > S[k];
      const tau = SHAPE.has(k) ? 0.32 : (up ? (RISE[k] || 0.9) / 3 : 0.16);
      if (dt > 0) S[k] += (tg - S[k]) * (1 - Math.exp(-dt / tau));
    }
    const e = eye, g = e.group, sway = reduce ? 0 : 1;
    const front = 1 - S.cut;
    const followX = reduce ? 0.6 : Math.sin(t * 0.0011) * 1.25;          // orthoptics target sweeps left-right

    g.rotation.y = S.turn + sway * (Math.sin(t * 0.00045) * 0.16 * front * (1 - S.follow) + Math.sin(t * 0.0007) * 0.035 * S.cut)
      + S.follow * Math.atan2(followX, 2.4) * 1.1;
    g.rotation.x = 0.06 * front + sway * Math.sin(t * 0.00031) * 0.07 * front - S.star * 0.18;
    g.position.set(S.shift, -0.1, 0);
    g.scale.setScalar(S.zoom);
    plane.constant = lerp(1.25, 0, S.cut);

    e.backing.visible = S.cut < 0.5;
    e.glint.material.opacity = 0.85 * front;
    e.glint.visible = front > 0.02;

    // myopia: far light focuses in front of the retina, then spreads into a blur
    e.lens.scale.set(0.95, 0.95, 0.45 + 0.12 * S.rays);
    e.rays.material.opacity = S.rays * 0.95;
    e.rays.visible = S.rays > 0.01;
    if (e.rays.visible) {
      const pos = e.rays.geometry.attributes.position.array, w = 0.011;
      let spread = 0;
      e.RAYS.forEach((y, i) => {
        const S0 = [y, 2.7], C0 = [y, 1.02], L0 = [y * 0.72, 0.66];
        const h = hitRetina(L0, [0, -0.36]);
        const end = [L0[0] + h.dy * h.s, L0[1] + h.dz * h.s];
        quad(pos, i * 3, S0, C0, w); quad(pos, i * 3 + 1, C0, L0, w); quad(pos, i * 3 + 2, L0, end, w);
        spread = Math.max(spread, Math.abs(end[0]));
      });
      e.rays.geometry.attributes.position.needsUpdate = true;
      e.blur.scale.setScalar(spread + 0.03);
    }
    e.blur.visible = e.rays.visible;
    if (e.blur.visible) e.blur.material.opacity = S.rays * S.myo * 0.7;

    // cataract
    const lm = e.lens.material;
    lm.opacity = clamp(0.16 + 0.42 * S.lensVis + 0.8 * S.cloud, 0, 0.97);
    lm.color.setRGB(lerp(0.79, 1, S.cloud), lerp(0.9, 0.93, S.cloud), lerp(0.93, 0.76, S.cloud));
    lm.emissiveIntensity = 0.55 * S.cloud;

    // glaucoma
    const nG = S.glau;
    e.nerve.scale.set(1 - 0.4 * nG, 1 - 0.4 * nG, 1);
    e.nerve.material.color.setRGB(lerp(0.91, 0.8, nG), lerp(0.72, 0.78, nG), lerp(0.63, 0.76, nG));
    e.cup.scale.setScalar(lerp(0.42, 1.08, nG));
    const pulse = reduce ? 0.6 : 0.5 + 0.5 * Math.sin(t * 0.005);
    e.haze.material.opacity = nG * (0.05 + 0.07 * pulse);
    e.haze.visible = nG > 0.01;
    arrows.forEach((a) => {
      const ph = reduce ? 0.5 : (t * 0.0006 + a.userData.i * 0.37) % 1, r = (0.46 + 0.28 * ph) * S.zoom, ang = a.userData.ang;
      a.visible = nG > 0.01;
      a.position.set(g.position.x + Math.cos(ang) * r * 0.95, g.position.y + Math.sin(ang) * r, 0.06);
      a.rotation.set(0, 0, ang - Math.PI / 2);
      a.material.opacity = nG * Math.sin(Math.PI * ph) * 0.95;
    });

    // diabetic retinopathy
    e.bleed.visible = S.dr > 0.01;
    e.bleed.material.alphaTest = clamp(1 - S.dr * 0.92, 0.06, 0.999);

    // medical retina: macula glow
    e.macula.material.opacity = S.mac * (0.55 + 0.35 * pulse);
    e.macula.visible = S.mac > 0.01;

    // check-up: scan rings
    e.scan.forEach((m, i) => {
      const ph = reduce ? 0.4 + i * 0.3 : (t * 0.00045 + i * 0.5) % 1;
      m.visible = S.scan > 0.01;
      m.scale.setScalar(lerp(0.95, 2.1, ph));
      m.material.opacity = S.scan * (1 - ph) * 0.9;
    });

    // uveitis: inflamed band
    e.inflame.visible = S.inflame > 0.01;
    e.inflame.material.opacity = S.inflame * (0.5 + 0.25 * pulse);

    // vitreo-retina: floaters
    e.floaters.forEach((m) => {
      const u = m.userData, a = u.a + (reduce ? 0 : t * u.sp);
      m.visible = S.float > 0.01;
      m.position.set(Math.cos(a) * u.r, Math.sin(a * 1.3) * u.r * 0.8, u.z + Math.sin(a) * 0.08);
      m.material.opacity = S.float * 0.9;
    });

    // neuro: nerve glows, signals run back along it
    e.nerve.material.emissiveIntensity = S.neuro * (0.6 + 0.4 * pulse);
    e.pulses.forEach((s) => {
      const ph = reduce ? s.userData.ph : (t * 0.0005 + s.userData.ph) % 1;
      s.visible = S.neuro > 0.01;
      s.position.set(0, 0, lerp(-0.92, -1.75, ph));
      s.material.opacity = S.neuro * Math.sin(Math.PI * ph);
    });

    // cornea: the front dome glows teal
    e.cornea.material.opacity = 0.16 + 0.42 * S.corn;
    e.cornea.material.color.setRGB(lerp(1, 0.55, S.corn), lerp(1, 0.9, S.corn), lerp(1, 0.86, S.corn));
    e.cornea.material.emissiveIntensity = S.corn * (0.25 + 0.2 * pulse);

    // contact lens: slides on
    e.contact.visible = S.contact > 0.01;
    e.contact.material.opacity = S.contact * 0.42;
    e.contact.position.set(lerp(1.4, 0, S.contact), lerp(0.4, 0, S.contact), 0.6);

    // dry eye: tears fall from the lower edge
    e.tears.forEach((m) => {
      const ph = reduce ? 0.3 : (t * 0.00045 + m.userData.ph) % 1;
      m.visible = S.tears > 0.01;
      m.position.set(m.userData.x, lerp(-0.72, -1.55, ph), 0.78);
      m.material.opacity = S.tears * (ph < 0.12 ? ph / 0.12 : 1 - (ph - 0.12) / 0.88) * 0.95;
    });

    // oculoplastics: lids; the upper one droops then lifts
    e.lidMat.opacity = S.lids;
    e.upperPivot.visible = S.lids > 0.01;
    const lift = reduce ? 0.5 : 0.5 + 0.5 * Math.sin(t * 0.0012);
    e.upperPivot.rotation.x = lerp(0.42, 0.08, lift);
    e.lidLine.material.opacity = S.lids * 0.9;

    // children: a bobbing star the eye looks up at
    star.visible = S.star > 0.01;
    star.material.opacity = S.star;
    star.position.set(-0.9 + (reduce ? 0 : Math.sin(t * 0.0015) * 0.12), 1.0 + (reduce ? 0 : Math.sin(t * 0.002) * 0.1), 1.2);
    star.material.rotation = reduce ? 0 : t * 0.0006;

    // squint (fixed target ahead) / orthoptics (target moving)
    const tVis = Math.max(S.target, S.follow);
    target.visible = targetDot.visible = tVis > 0.01;
    // squint: the target sits off to the left while the eye looks right, so the mismatch is easy to see
    const tx = S.follow > 0.5 ? followX : -1.55, tz = S.follow > 0.5 ? 2.3 : 1.2;
    target.position.set(tx, 0.05, tz); targetDot.position.set(tx, 0.05, tz + 0.01);
    target.material.opacity = tVis * (0.7 + 0.3 * pulse); targetDot.material.opacity = tVis;

    // low vision: magnifier drifts across
    mag.visible = S.mag > 0.01;
    magMetal.opacity = S.mag; glass.material.opacity = S.mag * 0.22;
    mag.position.set(0.55 + (reduce ? 0 : Math.sin(t * 0.0006) * 0.25), 0.22 + (reduce ? 0 : Math.cos(t * 0.0008) * 0.12), 1.4);

    // optical: spectacle frame drops into place
    specs.visible = S.specs > 0.01;
    frameMat.opacity = S.specs; specGlass.material.opacity = S.specs * 0.16;
    specs.position.set(g.position.x, lerp(1.6, -0.08, S.specs) + (reduce ? 0 : Math.sin(t * 0.001) * 0.02), 1.25);

    halo.position.x = g.position.x;
    renderer.render(scene, camera);
  }

  function loop(t) {
    const dt = last ? Math.min(0.05, (t - last) / 1000) : 0.016;
    last = t;
    render(t, dt);
    raf = visible ? requestAnimationFrame(loop) : 0;
    if (!raf) last = 0;
  }

  if ('ResizeObserver' in window) new ResizeObserver(resize).observe(host);
  resize();
  new IntersectionObserver((es) => {
    visible = es.some(x => x.isIntersecting);
    if (visible && !raf && !reduce) raf = requestAnimationFrame(loop);
  }).observe(host);

  return { canvas, setCondition, snapshot, resize };
}
