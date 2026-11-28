/* Riti Eye Care Hospital — homepage behaviour
   All hospital copy below is verbatim from Riti-Eye-Care-Homepage-Content.pdf */
(function () {
  'use strict';

  const SPECIALITIES = [
    ['General Eye Check-up & Vision Testing', 'Complete eye examination with accurate glasses prescription, eye pressure screening and early detection of eye disease.'],
    ['Cataract Treatment', 'Advanced, stitch-less cataract surgery with premium lens options for clear vision and quick recovery.'],
    ['Glaucoma', 'Early detection, eye pressure management, laser and surgical treatment to prevent permanent vision loss.'],
    ['Diabetic Retinopathy', 'Retina screening, OCT scans, laser treatment and injections to protect the sight of patients with diabetes.'],
    ['Medical Retina', 'Diagnosis and medical management of retinal diseases including macular degeneration and vascular disorders.'],
    ['Vitreo-Retina', 'Surgical care for retinal detachment, vitreous haemorrhage, macular holes and other complex retinal conditions.'],
    ['Pediatric Ophthalmology', 'Child-friendly eye care for refractive errors, lazy eye and developmental eye problems in children.'],
    ['Squint (Strabismus)', 'Evaluation and correction of misaligned eyes in children and adults, including surgical treatment.'],
    ['Cornea', 'Treatment of corneal infections, injuries, keratoconus and dry eye, including corneal transplant procedures.'],
    ['Dry Eye & Allergy Management', 'Relief from burning, watering, itching and red eyes through tear film evaluation and targeted therapy.'],
    ['Uveitis', 'Specialised care for inflammation inside the eye, with treatment to control flare-ups and protect vision.'],
    ['Neuro-Ophthalmology', 'Care for optic nerve disorders, double vision and vision problems linked to the brain and nervous system.'],
    ['Oculoplastics', 'Surgery for droopy eyelids, blocked tear ducts, orbital conditions and cosmetic corrections around the eye.'],
    ['Myopia Management', 'Programmes to slow the progression of short-sightedness in children and young adults.'],
    ['Contact Lens', 'Expert fitting for soft, rigid and specialty contact lenses with training for safe, comfortable wear.'],
    ['Low Vision', 'Aids, devices and rehabilitation to help patients with permanent vision impairment make the most of their sight.'],
    ['Orthoptics', 'Eye exercises and therapies to improve coordination, binocular vision and eye muscle control.'],
    ['Optical & Diagnostic Services', 'In-house optical shop with branded frames and lenses, plus OCT, visual field, pachymetry and biometry tests.']
  ];

  const FAQS = [
    ['Do I need an appointment, or can I walk in?', 'Walk-ins are welcome during working hours. Booking ahead helps you avoid waiting.'],
    ['How long does cataract surgery take?', 'The surgery itself usually takes 15-20 minutes. Plan to spend a few hours at the hospital on the day.'],
    ['Is cataract surgery painful?', 'No. The eye is numbed with drops or a small injection, so you feel little to no pain.'],
    ['Do you accept health insurance?', 'Yes, we accept most health insurance policies. Call us to check your policy.'],
    ['At what age should children get their first eye test?', "Get one before your child starts school, or earlier if you notice squinting, rubbing of eyes or sitting too close to the TV."],
    ['Do you offer home visits?', 'Yes. Book a home visit through our website or call us.'],
    ['Which cities do you have hospitals in?', 'Rewari, Lucknow and Prayagraj.']
  ];

  /* Package prices are blank (₹[__]) in the source PDF. Fill these in once
     the hospital confirms them; the section and the hero "View Packages"
     button stay hidden while any price is null. */
  const PACKAGES = [
    ['Comprehensive Eye Check-up', null],
    ['Cataract Surgery', null],
    ['Glaucoma Treatment', null],
    ['Retina Check-up & Treatment', null],
    ['Pediatric Eye Check-up', null]
  ];

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pad = n => String(n).padStart(2, '0');
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

  /* ---------- packages gate ---------- */
  const pricesReady = PACKAGES.every(p => p[1]);
  if (pricesReady) {
    const sec = document.getElementById('packages');
    sec.hidden = false;
    document.getElementById('pk-list').innerHTML = PACKAGES.map(p =>
      `<li><span>${esc(p[0])}</span><strong>Starting ₹${esc(p[1])}</strong></li>`).join('');
    document.querySelectorAll('[data-fallback="packages"]').forEach(el => el.remove());
  } else {
    document.querySelectorAll('[data-requires="packages"]').forEach(el => el.remove());
  }

  /* ---------- specialities ---------- */
  const list = document.getElementById('spec-list');
  list.innerHTML = SPECIALITIES.map((s, i) => `
    <li class="spec__item">
      <button class="spec__btn" type="button" aria-expanded="${i === 0}" aria-controls="spec-d-${i}" data-i="${i}">
        <span class="n">${pad(i + 1)}</span><span>${esc(s[0])}</span><span class="chev" aria-hidden="true"></span>
      </button>
      <div class="spec__desc" id="spec-d-${i}"><div><p>${esc(s[1])}</p><a class="link-btn" href="#book" data-disease="${esc(s[0])}">Book an Appointment</a></div></div>
    </li>`).join('');

  const panelInner = document.querySelector('.spec__panel-inner');
  const ring = document.querySelector('.spec__ring');
  const pNum = document.getElementById('spec-num');
  const pTitle = document.getElementById('spec-title');
  const pDesc = document.getElementById('spec-desc');
  const pBook = document.getElementById('spec-book');
  const mqMobile = window.matchMedia('(max-width: 900px)');

  function showPanel(i, animate) {
    const s = SPECIALITIES[i];
    const apply = () => {
      pNum.textContent = pad(i + 1);
      pTitle.textContent = s[0];
      pDesc.textContent = s[1];
      pBook.dataset.disease = s[0];
      panelInner.classList.remove('is-swapping');
    };
    const ap = document.querySelector('.spec__aperture svg');
    if (ap) ap.style.transform = `rotate(${i * 20}deg)`;
    if (ring) ring.style.transform = `rotate(${i * 20}deg) translate(${(i % 3) * -12}px, ${(i % 4) * 10}px)`;
    if (animate && !reduceMotion) { panelInner.classList.add('is-swapping'); setTimeout(apply, 180); }
    else apply();
  }
  showPanel(0, false);

  list.addEventListener('click', e => {
    const btn = e.target.closest('.spec__btn');
    if (!btn) return;
    const i = +btn.dataset.i;
    const wasOpen = btn.getAttribute('aria-expanded') === 'true';
    list.querySelectorAll('.spec__btn').forEach(b => b.setAttribute('aria-expanded', 'false'));
    // On mobile, tapping an open item closes it; on desktop one item is always selected.
    btn.setAttribute('aria-expanded', mqMobile.matches && wasOpen ? 'false' : 'true');
    if (!mqMobile.matches) showPanel(i, true);
  });
  // keyboard: arrow keys move through the index
  list.addEventListener('keydown', e => {
    if (!['ArrowDown', 'ArrowUp'].includes(e.key)) return;
    const btns = [...list.querySelectorAll('.spec__btn')];
    const idx = btns.indexOf(document.activeElement);
    if (idx < 0) return;
    e.preventDefault();
    const next = btns[(idx + (e.key === 'ArrowDown' ? 1 : -1) + btns.length) % btns.length];
    next.focus();
  });

  /* ---------- speciality ticker (decorative copy of the list above) ---------- */
  const tick = document.getElementById('ticker');
  if (tick) {
    const row = SPECIALITIES.map(sp => `<span>${esc(sp[0])}</span><i></i>`).join('');
    tick.innerHTML = row + row;
  }

  /* ---------- Welcome: colour-vision test plate with RITI hidden in dots ---------- */
  (function plate() {
    const cv = document.getElementById('ishihara');
    const box = document.getElementById('plate');
    if (!cv || !box) return;
    const ctx = cv.getContext('2d'), N = 1000, C = N / 2, R = N / 2 - 8;
    let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647, (seed - 1) / 2147483646);
    const INSIDE = ['#066131', '#0b6b38', '#4aaa30', '#3f929d', '#2f8a3c'];
    const OUTSIDE = ['#c6dfe3', '#d9d9d9', '#e2eef0', '#d8e5d4', '#eef2f0', '#b9d6dc'];
    let dots = [], shown = 0, faded = false, raf = 0;
    function build() {
      const m = document.createElement('canvas'); m.width = m.height = N; const mc = m.getContext('2d');
      mc.textAlign = 'center'; mc.textBaseline = 'middle'; mc.fillStyle = '#000'; mc.strokeStyle = '#000';
      mc.font = '600 320px Poppins, Arial, sans-serif'; mc.lineWidth = 26; mc.lineJoin = 'round';
      mc.strokeText('RITI', C, C + 20); mc.fillText('RITI', C, C + 20);
      const mask = mc.getImageData(0, 0, N, N).data;
      const CELL = 30, G = Math.ceil(N / CELL), grid = Array.from({ length: G * G }, () => []);
      let tries = 0;
      while (dots.length < 7000 && tries < 160000) {
        tries++;
        const r = 3 + rnd() * 9, a = rnd() * Math.PI * 2, d = Math.sqrt(rnd()) * (R - r);
        const x = C + Math.cos(a) * d, y = C + Math.sin(a) * d;
        const gx = Math.floor(x / CELL), gy = Math.floor(y / CELL);
        let ok = true;
        for (let j = gy - 1; j <= gy + 1 && ok; j++) for (let i = gx - 1; i <= gx + 1 && ok; i++) {
          if (i < 0 || j < 0 || i >= G || j >= G) continue;
          for (const o of grid[j * G + i]) { const dx = o[0] - x, dy = o[1] - y; if (dx * dx + dy * dy < (o[2] + r + 2) ** 2) { ok = false; break; } }
        }
        if (!ok) continue;
        grid[gy * G + gx].push([x, y, r]);
        const hit = mask[((Math.round(y) * N) + Math.round(x)) * 4 + 3] > 40;
        const pal = hit ? INSIDE : OUTSIDE;
        dots.push({ x, y, r, hit, c: pal[Math.floor(rnd() * pal.length)] });
      }
      // draw order: random, so the plate "prints" in
      for (let i = dots.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [dots[i], dots[j]] = [dots[j], dots[i]]; }
    }
    function paint(fade) {
      ctx.clearRect(0, 0, N, N);
      for (let i = 0; i < shown; i++) {
        const d = dots[i];
        ctx.globalAlpha = fade && !d.hit ? 0.18 : 1;
        ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2); ctx.fillStyle = d.c; ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
    function printIn() {
      if (reduceMotion) { shown = dots.length; paint(false); return; }
      const t0 = performance.now(), dur = 1600;
      (function step(now) {
        const p = Math.min(1, (now - t0) / dur);
        shown = Math.floor(dots.length * (1 - Math.pow(1 - p, 2)));
        paint(faded);
        if (p < 1) raf = requestAnimationFrame(step);
      })(t0);
    }
    function setFade(on) { faded = on; if (shown >= dots.length) paint(on); }
    const start = () => {
      build();
      if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { printIn(); io.disconnect(); } }), { threshold: 0.3 });
        io.observe(box);
      } else printIn();
    };
    (document.fonts && document.fonts.load ? document.fonts.load('600 100px Poppins') : Promise.resolve()).then(start, start);
    box.addEventListener('mouseenter', () => setFade(true));
    box.addEventListener('mouseleave', () => setFade(false));
    box.addEventListener('focus', () => setFade(true));
    box.addEventListener('blur', () => setFade(false));
    box.addEventListener('click', () => setFade(!faded));
  })();

  /* ---------- Welcome title: one line, fitted to the full width ---------- */
  (function fitTitle() {
    const box = document.querySelector('.welcome--iris .chart');
    const h = box && box.querySelector('.chart__title');
    if (!h) return;
    function fit() {
      const W = box.clientWidth;
      h.style.fontSize = '100px';
      const w = h.getBoundingClientRect().width;
      if (w) h.style.fontSize = Math.min(180, 100 * W / w).toFixed(2) + 'px';
    }
    fit();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    let t; window.addEventListener('resize', () => { clearTimeout(t); t = setTimeout(fit, 120); });
  })();

  /* ---------- Signs: tap a card to see clear vision ---------- */
  document.querySelectorAll('.sym__btn').forEach(b => b.addEventListener('click', () => {
    b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
  }));

  /* ---------- FAQ (eye-test chart) ---------- */
  const ACUITY = ['6/60', '6/36', '6/24', '6/18', '6/12', '6/9', '6/6'];
  const faqList = document.getElementById('faq-list');
  faqList.innerHTML = FAQS.map((f, i) => `
    <div class="faq__item reveal" style="--d:${Math.min(i, 3)};--row:${i}">
      <h3 class="chart__row"><button class="faq__q chart__q" type="button" aria-expanded="false" aria-controls="faq-a-${i}" id="faq-q-${i}">
        <span class="chart__ac" aria-hidden="true">${ACUITY[i] || ''}</span><span class="chart__txt">${esc(f[0])}</span><span class="chart__plus" aria-hidden="true"></span></button></h3>
      <div class="faq__a chart__ans" id="faq-a-${i}" role="region" aria-labelledby="faq-q-${i}" hidden><p>${esc(f[1])}</p></div>
    </div>`).join('');
  faqList.addEventListener('click', e => {
    const q = e.target.closest('.faq__q');
    if (!q) return;
    const open = q.getAttribute('aria-expanded') !== 'true';
    faqList.querySelectorAll('.faq__q[aria-expanded="true"]').forEach(o => {
      o.setAttribute('aria-expanded', 'false');
      document.getElementById(o.getAttribute('aria-controls')).hidden = true;
    });
    if (!open) return;
    q.setAttribute('aria-expanded', 'true');
    const a = document.getElementById(q.getAttribute('aria-controls'));
    a.hidden = false;
    if (!reduceMotion) { a.classList.remove('is-focusing'); void a.offsetWidth; a.classList.add('is-focusing'); }
  });

  /* ---------- booking form ----------
     No booking backend exists. The form validates, then opens a pre-filled
     email to the hospital's published address. */
  const dis = document.getElementById('f-dis');
  SPECIALITIES.forEach(s => { const o = document.createElement('option'); o.textContent = s[0]; dis.appendChild(o); });
  const city = document.getElementById('f-city');

  document.addEventListener('click', e => {
    const a = e.target.closest('[data-disease]');
    if (a && a.dataset.disease) dis.value = a.dataset.disease;
  });

  function check(sel, errId) {
    const ok = !!sel.value;
    sel.closest('.field').classList.toggle('has-error', !ok);
    sel.setAttribute('aria-invalid', String(!ok));
    document.getElementById(errId).hidden = ok;
    return ok;
  }
  city.addEventListener('change', () => check(city, 'e-city'));
  dis.addEventListener('change', () => check(dis, 'e-dis'));
  document.getElementById('book-form').addEventListener('submit', e => {
    e.preventDefault();
    const a = check(city, 'e-city'), b = check(dis, 'e-dis');
    if (!a) { city.focus(); return; }
    if (!b) { dis.focus(); return; }
    const subject = `Book an Appointment - ${city.value} - ${dis.value}`;
    const body = `Select City: ${city.value}\nSelect Disease: ${dis.value}\n`;
    window.location.href = `mailto:appointment@ritieyecare.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });

  /* ---------- header & nav ---------- */
  const header = document.querySelector('.header');
  const burger = document.querySelector('.burger');
  const nav = document.getElementById('nav');
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  function setNav(open) {
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    nav.classList.toggle('is-open', open);
    document.body.classList.toggle('nav-open', open);
  }
  burger.addEventListener('click', () => setNav(burger.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', e => { if (e.target.closest('a')) setNav(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('is-open')) { setNav(false); burger.focus(); } });

  // links without a confirmed destination do nothing (see CONTENT-REVIEW.md)
  document.querySelectorAll('a[data-pending]').forEach(a => {
    a.setAttribute('aria-disabled', 'true');
    a.addEventListener('click', e => e.preventDefault());
  });

  // active nav state
  const navLinks = [...document.querySelectorAll('.nav ul a[href^="#"]')].filter(a => a.getAttribute('href').length > 1);
  const targets = navLinks.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const navIO = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        navLinks.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + en.target.id));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    targets.forEach(t => navIO.observe(t));
  }

  /* ---------- motion ---------- */
  requestAnimationFrame(() => {
    document.querySelector('.hero').classList.add('is-ready');
    document.querySelectorAll('.hero .reveal-up').forEach(el => el.classList.add('in'));
  });

  function countUp(el) {
    const target = +el.dataset.count, suffix = el.dataset.suffix || '';
    if (reduceMotion) { el.textContent = target + suffix; return; }
    const dur = 1400, t0 = performance.now();
    const tick = now => {
      const p = Math.min(1, (now - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  const revealEls = document.querySelectorAll('.reveal, .reveal-mask');
  const counters = document.querySelectorAll('[data-count]');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        en.target.classList.add('in');
        io.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealEls.forEach(el => io.observe(el));

    const cio = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        countUp(en.target);
        cio.unobserve(en.target);
      });
    }, { threshold: 0.6 });
    counters.forEach(el => cio.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in'));
  }

  // subtle parallax on the technology photo
  const par = document.querySelector('[data-parallax]');
  if (par && !reduceMotion) {
    let ticking = false;
    const update = () => {
      const r = par.parentElement.getBoundingClientRect();
      const vh = window.innerHeight;
      if (r.bottom > 0 && r.top < vh) {
        const prog = (vh - r.top) / (vh + r.height);
        par.style.transform = `translate3d(0, ${(prog - 0.5) * -60 - 40}px, 0)`;
      }
      ticking = false;
    };
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  }
})();

/* Technology story animations: show the finished "result" frame when motion is reduced */
(function () {
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('.mc svg.anim').forEach(function (svg) {
    try { svg.pauseAnimations(); svg.setCurrentTime(5.6); } catch (e) {}
  });
})();
