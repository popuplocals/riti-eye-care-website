/* Riti Eye Care — "see clearly" interactions.
   Decorative only: every effect is skipped for touch screens and for
   visitors who prefer reduced motion, and content stays readable without it. */
(function () {
  'use strict';
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (reduce) return;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  /* 0. Intro: phoropter lens readings click to 0.00 while the page comes into focus */
  (function intro() {
    const root = document.documentElement;
    const box = document.getElementById('intro');
    if (!root.classList.contains('intro-on') || !box) return;
    const nums = box.querySelectorAll('.ph-num');
    const pills = box.querySelectorAll('.ph-pill');
    const arcs = box.querySelectorAll('.ph-arcs');
    const steps = ['−2.00', '−1.50', '−1.00', '−0.50', '0.00'];
    const blurs = [16, 11, 7, 3.5, 0];
    let i = 0, done = false, timer;
    root.style.setProperty('--intro-blur', blurs[0] + 'px');
    function finish() {
      if (done) return; done = true; clearTimeout(timer);
      root.style.setProperty('--intro-blur', '0px');
      box.classList.add('is-leaving');
      try { sessionStorage.setItem('ritiIntro', '1'); } catch (e) {}
      setTimeout(() => document.dispatchEvent(new Event('riti:introdone')), 200);
      setTimeout(() => {
        root.classList.remove('intro-on');
        root.style.removeProperty('--intro-blur');
        box.remove();
      }, 700);
    }
    function tick() {
      i++;
      if (i >= steps.length) return;
      nums.forEach(n => n.textContent = steps[i]);
      pills.forEach(p => { p.classList.add('is-tick'); setTimeout(() => p.classList.remove('is-tick'), 160); });
      arcs.forEach((a, k) => a.style.transform = `rotate(${(k ? -1 : 1) * i * 32}deg)`);
      root.style.setProperty('--intro-blur', blurs[i] + 'px');
      if (i === steps.length - 1) { box.classList.add('is-clear'); timer = setTimeout(finish, 560); }
      else timer = setTimeout(tick, 290);
    }
    timer = setTimeout(tick, 480);
    document.getElementById('intro-skip').addEventListener('click', finish);
    window.addEventListener('keydown', e => { if (e.key === 'Escape') finish(); }, { once: true });
  })();

  /* 1. Focus-pull headline: words sharpen one after another on load */
  const h1 = document.querySelector('.hero__title');
  if (h1) {
    const wrapWords = node => {
      [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(part => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            const w = document.createElement('span'); w.className = 'fw'; w.textContent = part; frag.appendChild(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) wrapWords(n);
      });
    };
    wrapWords(h1);
    h1.classList.add('is-pulling');
    h1.querySelectorAll('.fw').forEach((w, i) => w.style.setProperty('--i', i));
    const sharpen = () => requestAnimationFrame(() => requestAnimationFrame(() => h1.classList.add('is-sharp')));
    if (document.documentElement.classList.contains('intro-on')) document.addEventListener('riti:introdone', sharpen, { once: true });
    else sharpen();
  }

  /* 2. Eye chart rows come into focus as the section reaches the middle of the screen */
  const rows = [...document.querySelectorAll('.chart .chart__row')];
  const dial = document.querySelector('.chart__dial');
  const parallaxEls = [...document.querySelectorAll('[data-speed]')];
  const welcomeSec = document.querySelector('.welcome');
  const welcomeImg = document.querySelector('.welcome .ea-look image');
  const chart = document.querySelector('.chart');
  /* 3. Iris opening on the Best-In-class background */
  const best = document.querySelector('.best');
  const bestBg = best && best.querySelector('.best__bg');

  let ticking = false;
  function onScroll() {
    const vh = window.innerHeight;
    if (chart) {
      const r = chart.getBoundingClientRect();
      // 0 when the chart top enters the bottom of the screen, 1 when it sits at 35% height
      const p = clamp((vh - r.top) / (vh * 0.65), 0, 1);
      rows.forEach((row, i) => {
        const local = clamp(p * (rows.length + 1) - i, 0, 1);
        row.style.setProperty('--blur', ((1 - local) * 10).toFixed(2) + 'px');
        row.style.setProperty('--op', (0.25 + local * 0.75).toFixed(3));
      });
    }
    if (welcomeImg && welcomeSec) {
      const r = welcomeSec.getBoundingClientRect();
      const p = clamp((window.innerHeight - r.top) / (window.innerHeight + r.height), 0, 1);
      welcomeImg.style.setProperty('--zoom', (1 + p * 0.28).toFixed(3));
    }
    if (window.innerWidth > 900) parallaxEls.forEach(el => {
      const r = el.getBoundingClientRect();
      const off = (r.top + r.height / 2) - window.innerHeight / 2;
      el.style.transform = `translate3d(0, ${(off * parseFloat(el.dataset.speed)).toFixed(1)}px, 0)`;
    });
    if (dial && chart) {
      const r = chart.getBoundingClientRect();
      dial.style.transform = `translate(-50%, -50%) rotate(${((window.innerHeight - r.top) * 0.06).toFixed(2)}deg)`;
    }
    if (bestBg) {
      const r = best.getBoundingClientRect();
      const p = clamp((vh - r.top) / (vh * 0.9), 0, 1);
      bestBg.style.setProperty('--iris', (10 + p * 80).toFixed(1) + '%');
    }
    ticking = false;
  }
  document.documentElement.classList.add('has-fx');
  /* 5. Logo-eye artwork: draws in when it comes into view */
  const eyeArt = document.querySelector('.eye-art');
  if (eyeArt && 'IntersectionObserver' in window) {
    const eio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { eyeArt.classList.add('is-drawn'); eio.disconnect(); } }), { threshold: 0.3 });
    eio.observe(eyeArt);
  } else if (eyeArt) eyeArt.classList.add('is-drawn');
  /* 7. Trial lenses rise out of the case when the set comes into view */
  const tset = document.querySelector('.trial-set');
  if (tset && 'IntersectionObserver' in window) {
    const tio = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      tset.classList.add('is-in'); tio.disconnect();
      setTimeout(() => tset.classList.add('is-done'), 1800);
    }), { threshold: 0.25 });
    tio.observe(tset);
  } else if (tset) tset.classList.add('is-in', 'is-done');
  if (chart) chart.classList.add('is-focusing');
  if (bestBg) bestBg.classList.add('is-iris');
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  if (!finePointer) return;

  /* 6. The eye looks at the mouse: the iris photo shifts a few units toward it */
  const look = document.querySelector('.ea-look');
  const eyeBall = document.querySelector('.ea-bg');
  if (look && eyeBall) {
    window.addEventListener('mousemove', e => {
      const r = eyeBall.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
      const d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 420) * 14;
      look.style.transform = `translate(${(dx / d * k).toFixed(1)}px, ${(dy / d * k).toFixed(1)}px)`;
    }, { passive: true });
  }

  /* 8. Trial lenses magnify what is under the pointer */
  document.querySelectorAll('.tl__lens').forEach(lens => {
    lens.addEventListener('mouseenter', () => lens.classList.add('is-mag'));
    lens.addEventListener('mouseleave', () => lens.classList.remove('is-mag'));
    lens.addEventListener('mousemove', e => {
      const r = lens.getBoundingClientRect();
      lens.style.setProperty('--ox', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
      lens.style.setProperty('--oy', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
    }, { passive: true });
  });

  /* 4. Lens cursor: a ring that follows the mouse; over photos it opens into a lens
        and everything outside it goes soft */
  const cursor = document.createElement('div');
  cursor.className = 'lens-cursor';
  cursor.setAttribute('aria-hidden', 'true');
  cursor.innerHTML = '<svg viewBox="0 0 100 100"><circle class="lc-ring" cx="50" cy="50" r="46"/><path class="lc-t" d="M14 70 A40 40 0 0 1 50 10"/><path class="lc-g" d="M60 11 A40 40 0 0 1 76 82"/></svg>';
  document.body.appendChild(cursor);
  document.documentElement.classList.add('has-lens-cursor');

  let mx = -200, my = -200, cx = -200, cy = -200, size = 36, target = 36;
  window.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; cursor.classList.add('is-on'); }, { passive: true });
  document.addEventListener('mouseleave', () => cursor.classList.remove('is-on'));

  // city bands: lens circle over the big city photo is back (user 2026-11-30 "keep this circle like old one");
  // the Google profile card sits above the photo, so the lens closes while the mouse is on the card
  const lensTargets = document.querySelectorAll('.lens, .city__scene, .about__media, .signs__media, .tech__media, .centre__photo, .city__photo');
  lensTargets.forEach(el => {
    el.classList.add('lensable');
    const veil = document.createElement('span');
    veil.className = 'lens-veil';
    veil.setAttribute('aria-hidden', 'true');
    el.appendChild(veil);
    el.addEventListener('mouseenter', () => { el.classList.add('is-looking'); cursor.classList.add('is-lens'); target = 220; });
    el.addEventListener('mouseleave', () => { el.classList.remove('is-looking'); cursor.classList.remove('is-lens'); target = 36; });
    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      el.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }, { passive: true });
  });
  document.querySelectorAll('a, button, select, .spec__btn, .faq__q').forEach(el => {
    el.addEventListener('mouseenter', () => { if (!cursor.classList.contains('is-lens')) { cursor.classList.add('is-link'); target = 58; } });
    el.addEventListener('mouseleave', () => { cursor.classList.remove('is-link'); if (!cursor.classList.contains('is-lens')) target = 36; });
  });

  (function loop() {
    cx += (mx - cx) * 0.45; cy += (my - cy) * 0.45; size += (target - size) * 0.18;
    cursor.style.transform = `translate3d(${cx - size / 2}px, ${cy - size / 2}px, 0)`;
    cursor.style.width = cursor.style.height = size + 'px';
    requestAnimationFrame(loop);
  })();
})();
