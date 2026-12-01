/* Riti Eye Care Hospital — homepage behaviour
   All hospital copy below is verbatim from Riti-Eye-Care-Homepage-Content.pdf */
(function () {
  'use strict';

  /* [name, description, label, photo, photo alt]. Photos: free-licence Unsplash photos hot-linked from
     images.unsplash.com, the same ones as the v2 site's service cards (credits listed in v2 site/js/content.js). */
  const SPECIALITIES = [
    ['General Eye Check-up & Vision Testing', 'Complete eye examination with accurate glasses prescription, eye pressure screening and early detection of eye disease.',
      'Whole eye', 'https://images.unsplash.com/photo-1758206524001-56b1b1ec72cf?w=800&q=75&auto=format&fit=crop', 'Eye doctor pointing to a letter on an eye chart during a vision test'],
    ['Cataract Treatment', 'Advanced, stitch-less cataract surgery with premium lens options for clear vision and quick recovery.',
      'Lens', 'https://images.unsplash.com/photo-1551601651-bc60f254d532?w=800&q=75&auto=format&fit=crop', 'Surgeon in a mask and magnifying surgical loupes at work'],
    ['Glaucoma', 'Early detection, eye pressure management, laser and surgical treatment to prevent permanent vision loss.',
      'Optic nerve', 'https://images.unsplash.com/photo-1766310549795-dd0fc75d499f?w=800&q=75&auto=format&fit=crop', 'Doctor examining a patient\'s eye at a slit lamp'],
    ['Diabetic Retinopathy', 'Retina screening, OCT scans, laser treatment and injections to protect the sight of patients with diabetes.',
      'Retina', 'https://images.unsplash.com/photo-1632054224659-280be3239aff?w=800&q=75&auto=format&fit=crop', 'Doctor checking the back of a smiling patient\'s eye with an ophthalmoscope'],
    ['Medical Retina', 'Diagnosis and medical management of retinal diseases including macular degeneration and vascular disorders.',
      'Retina', 'https://images.unsplash.com/photo-1483519173755-be893fab1f46?w=800&q=75&auto=format&fit=crop', 'Macro close-up of a human eye and pupil'],
    ['Vitreo-Retina', 'Surgical care for retinal detachment, vitreous haemorrhage, macular holes and other complex retinal conditions.',
      'Retina', 'https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=800&q=75&auto=format&fit=crop', 'Surgical team in scrubs operating under bright theatre lights'],
    ['Pediatric Ophthalmology', 'Child-friendly eye care for refractive errors, lazy eye and developmental eye problems in children.',
      'Growing eyes', 'https://images.unsplash.com/photo-1632054226038-ed6997bfce1f?w=800&q=75&auto=format&fit=crop', 'Young girl having her eyes checked by a doctor with an ophthalmoscope'],
    ['Squint (Strabismus)', 'Evaluation and correction of misaligned eyes in children and adults, including surgical treatment.',
      'Eye muscles', 'https://images.unsplash.com/photo-1536248387525-e4730d1feda3?w=800&q=75&auto=format&fit=crop', 'Close-up of a child\'s eye looking to the side'],
    ['Cornea', 'Treatment of corneal infections, injuries, keratoconus and dry eye, including corneal transplant procedures.',
      'Cornea', 'https://images.unsplash.com/photo-1542647879-d84f68115c67?w=800&q=75&auto=format&fit=crop', 'Close-up of a clear blue eye held open'],
    ['Dry Eye & Allergy Management', 'Relief from burning, watering, itching and red eyes through tear film evaluation and targeted therapy.',
      'Tear film', 'https://images.unsplash.com/photo-1750125625145-7be950011e4c?w=800&q=75&auto=format&fit=crop', 'Hand holding a bottle of eye drops'],
    ['Uveitis', 'Specialised care for inflammation inside the eye, with treatment to control flare-ups and protect vision.',
      'Inside the eye', 'https://images.unsplash.com/photo-1758061410087-1990dd62f8eb?w=800&q=75&auto=format&fit=crop', 'Close-up of a blue eye with a detailed iris'],
    ['Neuro-Ophthalmology', 'Care for optic nerve disorders, double vision and vision problems linked to the brain and nervous system.',
      'Optic nerve & brain', 'https://images.unsplash.com/photo-1631563019676-dade0dbdb8fc?w=800&q=75&auto=format&fit=crop', 'Rows of brain MRI scans on a light box'],
    ['Oculoplastics', 'Surgery for droopy eyelids, blocked tear ducts, orbital conditions and cosmetic corrections around the eye.',
      'Eyelids', 'https://images.unsplash.com/photo-1530707114297-4af4b3cafe16?w=800&q=75&auto=format&fit=crop', 'Close-up of an eye and eyelid'],
    ['Myopia Management', 'Programmes to slow the progression of short-sightedness in children and young adults.',
      'Growing eyes', 'https://images.unsplash.com/photo-1593194777536-e155e6d100b2?w=800&q=75&auto=format&fit=crop', 'Smiling girl wearing pink glasses'],
    ['Contact Lens', 'Expert fitting for soft, rigid and specialty contact lenses with training for safe, comfortable wear.',
      'Vision correction', 'https://images.unsplash.com/photo-1582143434535-eba55a806718?w=800&q=75&auto=format&fit=crop', 'Clear contact lenses laid out on a white surface'],
    ['Low Vision', 'Aids, devices and rehabilitation to help patients with permanent vision impairment make the most of their sight.',
      'Vision support', 'https://images.unsplash.com/photo-1786840506907-f4911c1ee3b0?w=800&q=75&auto=format&fit=crop', 'Magnifying glass resting on a page of printed text'],
    ['Orthoptics', 'Eye exercises and therapies to improve coordination, binocular vision and eye muscle control.',
      'Eye coordination', 'https://images.unsplash.com/photo-1539036776273-021ec1d78bec?w=800&q=75&auto=format&fit=crop', 'Child looking through a phoropter during an eye test'],
    ['Optical & Diagnostic Services', 'In-house optical shop with branded frames and lenses, plus OCT, visual field, pachymetry and biometry tests.',
      'Riti Opticals', 'https://images.unsplash.com/photo-1788347101988-bf40abcbb2c7?w=800&q=75&auto=format&fit=crop', 'Rows of eyeglass frames on lit shelves in an optical store']
  ];

  const FAQS = [
    ['Do I need an appointment, or can I walk in?', 'Walk-ins are welcome during working hours. Booking ahead helps you avoid waiting.'],
    ['How long does cataract surgery take?', 'The surgery itself usually takes 15-20 minutes. Plan to spend a few hours at the hospital on the day.'],
    ['Is cataract surgery painful?', 'No. The eye is numbed with drops or a small injection, so you feel little to no pain.'],
    ['Do you accept health insurance?', 'Yes, we accept most health insurance policies. Call us to check your policy.'],
    ['At what age should children get their first eye test?', "Get one before your child starts school, or earlier if you notice squinting, rubbing of eyes or sitting too close to the TV."],
    ['Do you offer home visits?', 'Yes. Book a home visit through our website or call us.'],
    ['Which cities do you have hospitals in?', 'Lucknow, Prayagraj and Rewari.']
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
      <div class="spec__desc" id="spec-d-${i}"><div><p>${esc(s[1])}</p><a class="link-btn" href="#book" data-disease="${esc(s[0])}">Book an Appointment</a><div class="spec__pic" aria-hidden="true"></div></div></div>
    </li>`).join('');

  const panelInner = document.querySelector('.spec__panel-inner');
  const pNum = document.getElementById('spec-num');
  const pPart = document.getElementById('spec-part');
  const pTitle = document.getElementById('spec-title');
  const pDesc = document.getElementById('spec-desc');
  const pBook = document.getElementById('spec-book');
  const mqMobile = window.matchMedia('(max-width: 900px)');

  // moving dot picture for each service (spec-dots.js; drawings from the first website), same order as SPECIALITIES
  const DOT_KEYS = ['checkup', 'cataract', 'glaucoma', 'retina', 'medretina', 'vitreo', 'kids', 'squint', 'cornea',
    'dryeye', 'uveitis', 'neuro', 'oculoplastics', 'myopia', 'contactlens', 'lowvision', 'orthoptics', 'optical'];
  const dotCanvas = document.getElementById('spec-canvas');
  const legend = document.getElementById('spec-legend');
  if (legend) legend.innerHTML = SPECIALITIES.map(() => '<li></li>').join('');
  const legendDots = legend ? [...legend.children] : [];
  if (dotCanvas && window.RitiDots) window.RitiDots.mount(dotCanvas);

  /* 3D eye (user 2026-11-30: "i want this type insted of that doted black drwaing", the first website's three.js eye):
     eye3d.js + three.js load only when the services section comes near; until then (or if WebGL is missing)
     the moving dot picture shows. Every service has its own 3D view (keys = DOT_KEYS). */
  let eye3d = null, shownKey = DOT_KEYS[0];
  const stageBox = document.querySelector('.spec-dots__stage');
  const specSection = document.getElementById('specialities');
  if (stageBox && specSection && 'IntersectionObserver' in window) {
    const near = new IntersectionObserver(es => {
      if (!es.some(e => e.isIntersecting)) return;
      near.disconnect();
      import('./eye3d.js?v=116').then(m => {
        eye3d = m.createEye3D(stageBox);
        eye3d.setCondition(shownKey, true);
        stageBox.classList.add('has-3d');
        makeStills();
      }).catch(() => { list.classList.add('no-3d'); /* no WebGL / offline: keep the dots */ });
    }, { rootMargin: '700px 0px' });
    near.observe(specSection);
  } else list.classList.add('no-3d');
  function showArt(key, instant) {
    shownKey = key;
    if (window.RitiDots) window.RitiDots.show(key, instant);
    if (eye3d) eye3d.setCondition(key, instant);
  }
  /* phones (user 2026-12-01 "make this section like right side open all not just title only in mobile"): every
     service is open (title, text, Book link, picture). Each picture box gets a still of that service's 3D view;
     the one live, moving eye sits in the box nearest the middle of the screen and moves along while scrolling. */
  let stillsDone = false;
  function makeStills() {
    if (stillsDone || !eye3d || !mqMobile.matches) return;
    stillsDone = true;
    let k = 0;
    const step = () => {
      if (!mqMobile.matches) { stillsDone = false; return; }
      const pic = document.querySelector(`#spec-d-${k} .spec__pic`);
      if (pic && !pic.querySelector('img')) {
        try {
          const img = new Image();
          img.alt = ''; img.decoding = 'async'; img.src = eye3d.snapshot(DOT_KEYS[k]);
          pic.prepend(img); pic.classList.add('has-still');
        } catch (e) { /* keep the box empty */ }
      }
      if (++k < DOT_KEYS.length) setTimeout(step, 30);
    };
    step();
  }
  function syncExpanded() {   // phones: every service open; wider screens: only the selected one
    list.querySelectorAll('.spec__btn').forEach(b => b.setAttribute('aria-expanded', String(mqMobile.matches || +b.dataset.i === current)));
  }

  let swapTimer, current = 0, liveIdx = 0;
  function showPanel(i, animate) {
    const s = SPECIALITIES[i];
    const apply = () => {
      pNum.textContent = pad(i + 1);
      if (pPart) pPart.textContent = s[2];
      pTitle.textContent = s[0];
      pDesc.textContent = s[1];
      pBook.dataset.disease = s[0];
      // replay the staggered entrance (photo, label, title, text, link) for the new item
      panelInner.classList.remove('is-swapping', 'is-in');
      if (animate && !reduceMotion) { void panelInner.offsetWidth; panelInner.classList.add('is-in'); }
    };
    // the dots start sweeping into the new picture straight away; the text follows a moment later
    showArt(DOT_KEYS[i], !animate);
    legendDots.forEach((d, k) => { d.classList.toggle('is-on', k === i); d.classList.toggle('is-done', k < i); });
    clearTimeout(swapTimer);   // moving fast over the list: only the last item hovered is shown
    if (animate && !reduceMotion) { panelInner.classList.add('is-swapping'); swapTimer = setTimeout(apply, 70); }
    else apply();
  }
  showPanel(0, false);

  // desktop: as the list scrolls past the middle of the screen, the card follows (like the reference recording);
  // pointing at a row still wins while the mouse is over the list
  let overList = false, specTick = false;
  list.addEventListener('mouseenter', () => { overList = true; });
  list.addEventListener('mouseleave', () => { overList = false; });
  function followScroll() {
    specTick = false;
    if (mqMobile.matches) { mobileFollow(); return; }
    if (overList) return;
    const r = list.getBoundingClientRect(), mid = window.innerHeight * 0.5;
    if (r.bottom < 0 || r.top > window.innerHeight) return;
    const btns = list.querySelectorAll('.spec__btn');
    let best = 0, dist = Infinity;
    btns.forEach((b, k) => { const br = b.getBoundingClientRect(); const d = Math.abs(br.top + br.height / 2 - mid); if (d < dist) { dist = d; best = k; } });
    select(best);
  }
  function mobileFollow() {   // phones: move the live eye into the picture nearest the middle of the screen
    if (list.classList.contains('no-3d')) return;
    const r = list.getBoundingClientRect(), mid = window.innerHeight * 0.5;
    if (r.bottom < 0 || r.top > window.innerHeight) return;
    let best = liveIdx, dist = Infinity;
    list.querySelectorAll('.spec__pic').forEach((p, k) => { const b = p.getBoundingClientRect(); const d = Math.abs(b.top + b.height / 2 - mid); if (d < dist) { dist = d; best = k; } });
    if (best !== liveIdx) placeStage(best, false);
  }
  window.addEventListener('scroll', () => { if (!specTick) { specTick = true; requestAnimationFrame(followScroll); } }, { passive: true });

  // desktop: pointing at (or tabbing to) a service shows its details in the card, no click needed
  function select(i) {
    if (i === current) return;
    current = i;
    list.querySelectorAll('.spec__btn').forEach(b => b.setAttribute('aria-expanded', String(+b.dataset.i === i)));
    showPanel(i, true);
  }
  list.addEventListener('mouseover', e => {
    if (mqMobile.matches) return;
    const btn = e.target.closest('.spec__btn');
    if (btn) select(+btn.dataset.i);
  });
  list.addEventListener('focusin', e => {
    if (mqMobile.matches) return;
    const btn = e.target.closest('.spec__btn');
    if (btn) select(+btn.dataset.i);
  });

  list.addEventListener('click', e => {
    const btn = e.target.closest('.spec__btn');
    if (!btn || mqMobile.matches) return;   // phones: every service is already open
    const i = +btn.dataset.i;
    list.querySelectorAll('.spec__btn').forEach(b => b.setAttribute('aria-expanded', String(b === btn)));
    if (i !== current) { current = i; showPanel(i, true); }
  });

  /* phones (user 2026-11-30 "Yes, on phones too"): the one moving dot picture moves into the service that is open,
     above its text; back in the card on wider screens */
  const stage = document.querySelector('.spec-dots__stage');
  const stageHome = stage && stage.parentNode, stageNext = stage && stage.nextSibling;
  function placeStage(i, animate) {
    if (!stage) return;
    if (mqMobile.matches) {
      const box = document.querySelector(`#spec-d-${i} .spec__pic`);
      if (box && stage.parentNode !== box) box.appendChild(stage);
      liveIdx = i;
      showArt(DOT_KEYS[i], !animate);
    } else if (stage.parentNode !== stageHome) {
      stageHome.insertBefore(stage, stageNext);
      showArt(DOT_KEYS[current], true);
    }
    if (eye3d) eye3d.resize();
  }
  syncExpanded();
  placeStage(0, false);
  mqMobile.addEventListener('change', () => {
    syncExpanded();
    placeStage(mqMobile.matches ? liveIdx : current, false);
    if (mqMobile.matches) { makeStills(); mobileFollow(); }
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

  /* ---------- looping Riti eye (header + services card) ----------
     The eye animation (riti-eye-intro.webp) builds the logo and stops on the clean frame.
     Where the browser can decode it (ImageDecoder), we draw it on a canvas as a smooth loop:
     build -> hold on the clean logo -> un-build in reverse -> build again (no jump, no crossfade).
     Elsewhere, and with "reduce motion" on, the <img> plays once and stays on the clean logo. */
  (async function eyeLoop() {
    const imgs = [...document.querySelectorAll('img[data-eye-loop]')];
    if (!imgs.length || reduceMotion || !('ImageDecoder' in window)) return;
    try {
      const buf = await (await fetch(imgs[0].getAttribute('src'))).arrayBuffer();
      const dec = new ImageDecoder({ data: buf, type: 'image/webp' });
      await dec.tracks.ready;
      const n = dec.tracks.selectedTrack.frameCount;
      const frames = [];
      for (let k = 0; k < n; k++) {
        const { image } = await dec.decode({ frameIndex: k });
        frames.push(await createImageBitmap(image));
        image.close();
      }
      dec.close();
      const W = frames[0].width, H = frames[0].height;
      const ctxs = imgs.map(img => {
        const c = document.createElement('canvas');
        c.width = W; c.height = H; c.className = 'eye-canvas';
        c.setAttribute('aria-hidden', 'true');
        img.replaceWith(c);
        return c.getContext('2d');
      });
      // timeline: frames 0..last (42 ms each), hold the clean logo, then last-1..1 back down
      const STEP = 42, HOLD = 2400, last = n - 1;
      const seq = [];
      for (let k = 0; k <= last; k++) seq.push([k, k === last ? HOLD : STEP]);
      for (let k = last - 1; k >= 1; k--) seq.push([k, STEP]);
      let at = 0, shown = -1, t0 = performance.now();
      const draw = k => { if (k === shown) return; shown = k; ctxs.forEach(g => { g.clearRect(0, 0, W, H); g.drawImage(frames[k], 0, 0); }); };
      const tick = now => {
        if (now - t0 > 6000) { t0 = now; at = 0; }   // back from a hidden tab: restart instead of fast-forwarding
        while (now - t0 >= seq[at][1]) { t0 += seq[at][1]; at = (at + 1) % seq.length; }
        draw(seq[at][0]);
        requestAnimationFrame(tick);
      };
      draw(0);
      requestAnimationFrame(tick);
    } catch (err) { /* keep the play-once <img> */ }
  })();

  /* ---------- Insurance & empanelments: partners per centre ----------
     Lucknow: insurance & TPA only (user 2026-11-30: no Ayushman / CGHS / Pandit Deen Dayal there); the 19 names
       are the v2 list (Prayagraj + Rewari combined; Lucknow is not on ritieyecare.com/empanelment).
     Prayagraj: v2 list (ritieyecare.com/empanelment).
     Rewari: from Riti's Instagram post of 13 Oct 2026 (GIC empanelment): GIC, ECHS, Haryana Government,
       Ayushman Bharat (PM-JAY) + the insurers named there, "& many more".
     Logos are hot-linked (Wikimedia Commons, the schemes' own sites, Google site icons); a partner without a logo,
     or whose logo fails to load, gets a letter badge. */
  (function insurance() {
    const box = document.getElementById('ins-list');
    if (!box) return;
    const INSURANCE = [
      { city: 'Lucknow', govt: [],
        tpa: ['Acko General Insurance', 'Aditya Birla Health Insurance', 'Bajaj Allianz Health Insurance', 'Cafe Gramin', 'Care Health Insurance', 'Chola MS General Insurance', 'HDFC Health Insurance', 'ICICI Lombard', 'IFFCO Tokio', 'Manipal Cigna', 'Medi Assist TPA', 'Niva Bupa Insurance (Max Bupa)', 'Reliance General Insurance', 'Safeway TPA (Health Assist TPA)', 'SBI General Insurance', 'Star Health Insurance', 'Tata AIG', 'Universal Sompo General Insurance', 'Vidal Health TPA'],
        more: true },
      { city: 'Prayagraj', govt: ['Ayushman Bharat', 'CGHS', 'Pandit Deen Dayal'],
        tpa: ['Acko General Insurance', 'Aditya Birla Group Insurance', 'Cafe Gramin', 'IFFCO Tokio', 'ICICI Lombard', 'Niva Bupa Insurance', 'SBI General Insurance', 'Care Health Insurance', 'Chola MS General Insurance', 'Reliance General Insurance', 'Manipal Cigna', 'Medi Assist TPA', 'Tata AIG'],
        more: true },
      { city: 'Rewari', govt: ['General Insurance Corporation of India (GIC)', 'ECHS', 'Haryana Government', 'Ayushman Bharat (PM-JAY)'],
        tpa: ['Bajaj Allianz', 'Bharti AXA', 'Chola MS', 'Kotak General Insurance', 'SBI General Insurance', 'Magma HDI', 'Digit', 'Edelweiss (now Zuno)', 'COGO by DHFL', 'ICICI Lombard'],
        more: true }
    ];
    const LOGOS = [
      ['ayushman', 'https://nha.gov.in/images/82f9210ecaf9bc53ac14.png'],
      ['cghs', 'https://cghs.mohfw.gov.in/AHIMSG5/hissso/portal/images/logo.jpg'],
      ['acko', 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/ACKO_new_logo.svg/330px-ACKO_new_logo.svg.png'],
      ['bajaj', 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/81/Bajaj_Allianz_Insurance.svg/330px-Bajaj_Allianz_Insurance.svg.png'],
      ['care health', 'https://upload.wikimedia.org/wikipedia/commons/d/dc/Care_Health_Insurance_Logo.png'],
      ['chola', 'https://upload.wikimedia.org/wikipedia/commons/e/e7/Cholainsurancelogo.jpg'],
      ['hdfc', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/HDFC-Ergo-logo.png/330px-HDFC-Ergo-logo.png'],
      ['iffco', 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/IFFCO_TOKIO_Logo.svg/330px-IFFCO_TOKIO_Logo.svg.png'],
      ['star health', 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ed/Star_Health_and_Allied_Insurance.svg/330px-Star_Health_and_Allied_Insurance.svg.png'],
      ['universal sompo', 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/Usgi-logo.svg/330px-Usgi-logo.svg.png'],
      ['tata aig', 'https://upload.wikimedia.org/wikipedia/commons/0/03/TATA_AIG_logo.png'],
      ['reliance', 'https://upload.wikimedia.org/wikipedia/commons/1/17/Logo-reliance-general-insurance-1.png'],
      ['bupa', 'https://upload.wikimedia.org/wikipedia/commons/1/14/Niva_Bupa_Logo.jpg'],
      ['icici', 'https://www.google.com/s2/favicons?domain=icicilombard.com&sz=128'],
      ['aditya birla', 'https://www.google.com/s2/favicons?domain=adityabirlacapital.com&sz=128'],
      ['haryana', 'https://www.google.com/s2/favicons?domain=haryana.gov.in&sz=128'],
      ['magma', 'https://www.google.com/s2/favicons?domain=www.magmainsurance.com&sz=128'],
      ['dhfl', 'https://www.google.com/s2/favicons?domain=www.dhflinsurance.com&sz=128'],
      // added 2026-11-30 ("place img for all these")
      ['general insurance corporation', 'https://upload.wikimedia.org/wikipedia/en/thumb/f/fa/General_Insurance_Corporation_of_India.svg/330px-General_Insurance_Corporation_of_India.svg.png'],
      ['sbi', 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/SBI-logo.svg/330px-SBI-logo.svg.png'],
      ['kotak', 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/11/Zurich-Kotak-Logo2024.png/330px-Zurich-Kotak-Logo2024.png'],
      ['digit', 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/Digit_Insurance.jpg/330px-Digit_Insurance.jpg'],
      ['bharti', 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/AXA_Logo.svg/330px-AXA_Logo.svg.png'],
      ['medi assist', 'https://www.google.com/s2/favicons?domain=www.mediassist.in&sz=128'],
      ['vidal', 'https://www.google.com/s2/favicons?domain=www.vidalhealth.com&sz=128'],
      // local copies, resized from the organisations' own sites: echs.gov.in crest, hizuno.com (Edelweiss General
      // Insurance is now Zuno), manipalcigna.com, safewaytpa.in (Safeway now trades as Health Assist TPA)
      ['echs', 'assets/insurance/echs.webp'],
      ['edelweiss', 'assets/insurance/zuno.svg'],
      ['manipal', 'assets/insurance/manipalcigna.webp'],
      ['safeway', 'assets/insurance/health-assist.webp'],
      // Pandit Deen Dayal Upadhyay cashless scheme (UP govt): no scheme logo exists; the UP government seal, as on sects.up.gov.in
      ['pandit deen dayal', 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Seal_of_Uttar_Pradesh.svg']
    ];
    const logoFor = name => (LOGOS.find(([k]) => name.toLowerCase().includes(k)) || [])[1];
    const badge = name => {   // SBI, CGHS / Vidal -> VI / Medi Assist -> MA / "... (GIC)" -> GIC
      const short = name.match(/\(([A-Z]{2,5})\)/);
      if (short) return short[1];
      const words = name.replace(/\(.*?\)/g, '').split(/\s+/).filter(w => /^[A-Za-z]/.test(w) && !/^(insurance|general|health|company|tpa|and|of|ins)$/i.test(w));
      if (/^[A-Z]{2,4}$/.test(words[0] || '')) return words[0];
      if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
      return words.slice(0, 2).map(w => w[0].toUpperCase()).join('');
    };
    const tile = (name, gov) => {
      const src = logoFor(name);
      return `<li class="ins__tile${gov ? ' ins__tile--gov' : ''}${src ? '' : ' no-logo'}"><span class="ins__logo">${src
        ? `<img src="${src}" alt="" loading="lazy" referrerpolicy="no-referrer">` : ''}<i aria-hidden="true">${badge(name)}</i></span><b>${esc(name)}</b></li>`;
    };
    const more = '<li class="ins__tile ins__more"><b>&amp; many more</b><span>All recognised TPAs and health insurers accepted</span></li>';
    // every centre in one grid like Lucknow (user 2026-11-30 "make them like in lucknow combine all"):
    // government schemes / empanelments first (green edge), then insurers & TPAs, then "& many more"
    const panel = c => {
      const n = c.govt.length + c.tpa.length;
      const label = c.govt.length ? 'Schemes, insurance &amp; TPA' : 'Insurance &amp; TPA';
      return `
      <div class="ins__tpa"><p class="ins__label">${label} · ${n}${c.more ? '+' : ''} partners</p><ul class="is-collapsed" id="ins-ul">${c.govt.map(g => tile(g, true)).join('')}${c.tpa.map(t => tile(t)).join('')}${c.more ? more : ''}</ul>
      <button class="show-more" type="button" aria-controls="ins-ul" aria-expanded="false" data-label="Show all ${n} partners">Show all ${n} partners</button></div>`;
    };
    box.innerHTML = `
      <div class="ins__tabs" role="tablist" aria-label="Choose a centre">${INSURANCE.map((c, i) =>
        `<button class="ins__tab" role="tab" type="button" id="ins-tab-${i}" aria-controls="ins-panel" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-i="${i}">${c.city}</button>`).join('')}</div>
      <div class="ins__panel ins__panel--solo" id="ins-panel" role="tabpanel" aria-labelledby="ins-tab-0">${panel(INSURANCE[0])}</div>`;
    const tabs = [...box.querySelectorAll('.ins__tab')];
    const pane = box.querySelector('.ins__panel');
    // a logo that fails to load (or Google's blank 16 px default icon) turns into the letter badge
    const toBadge = img => { img.closest('.ins__tile').classList.add('no-logo'); img.remove(); };
    box.addEventListener('error', e => { if (e.target.tagName === 'IMG') toBadge(e.target); }, true);
    box.addEventListener('load', e => { if (e.target.tagName === 'IMG' && e.target.naturalWidth <= 16) toBadge(e.target); }, true);
    const show = t => {
      tabs.forEach(x => { const on = x === t; x.setAttribute('aria-selected', String(on)); x.tabIndex = on ? 0 : -1; });
      pane.setAttribute('aria-labelledby', t.id);
      pane.innerHTML = panel(INSURANCE[+t.dataset.i]);
    };
    tabs.forEach(t => t.addEventListener('click', () => show(t)));
    box.querySelector('.ins__tabs').addEventListener('keydown', e => {
      if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
      const i = tabs.indexOf(document.activeElement);
      if (i < 0) return;
      const n = tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
      n.focus(); show(n);
    });
  })();

  /* ---------- Google profile cards: live open / closed from the hospital hours ----------
     All centres: Mon to Sat 9 AM to 8 PM, Sunday closed. Worked out on India time (UTC+5:30)
     whatever the visitor's own time zone, and refreshed every minute. */
  (function gmbHours() {
    const cards = document.querySelectorAll('.gmb');
    if (!cards.length) return;
    const OPEN = 9, CLOSE = 20;
    function state() {
      const ist = new Date(Date.now() + 330 * 60000);           // shift UTC to IST, read with getUTC*
      const day = ist.getUTCDay(), mins = ist.getUTCHours() * 60 + ist.getUTCMinutes();
      const workday = day >= 1 && day <= 6;
      if (workday && mins >= OPEN * 60 && mins < CLOSE * 60) {
        return { open: true, html: (CLOSE * 60 - mins <= 60 ? '<b>Closing soon</b>' : '<b>Open now</b>') + ' · Closes 8 PM' };
      }
      let when;
      if (workday && mins < OPEN * 60) when = '9 AM';
      else if (day === 6 || day === 0) when = '9 AM Mon';          // Saturday evening or Sunday
      else when = '9 AM tomorrow';
      return { open: false, html: '<b>Closed</b> · Opens ' + when };
    }
    function paint() {
      const s = state();
      cards.forEach(card => {
        card.classList.toggle('is-open', s.open);
        card.classList.toggle('is-closed', !s.open);
        const el = card.querySelector('[data-gmb-status]');
        if (el) el.innerHTML = s.html;
      });
    }
    paint();
    setInterval(paint, 60000);
  })();

  /* ---------- Directions: route starts from where the visitor is ----------
     Phones: the link opens the Google Maps app, which already starts from "Your location".
     Desktop: Google Maps leaves "From" empty, so ask the browser for the visitor's location first
     and pass it as the starting point. Denied, unsupported or slow (8 s): open the plain link. */
  (function directionsFromHere() {
    const desktop = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!desktop || !('geolocation' in navigator)) return;
    document.addEventListener('click', e => {
      const a = e.target.closest('a[data-directions]');
      if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      if (a.classList.contains('is-locating')) return;
      a.classList.add('is-locating');
      a.setAttribute('aria-busy', 'true');
      let done = false;
      const open = url => {
        if (done) return; done = true;
        clearTimeout(timer);
        a.classList.remove('is-locating');
        a.removeAttribute('aria-busy');
        const win = window.open(url, '_blank', 'noopener');
        if (!win) location.href = url;                 // pop-up blocked: open it in this tab instead
      };
      const timer = setTimeout(() => open(a.href), 8000);
      navigator.geolocation.getCurrentPosition(pos => {
        const u = new URL(a.href);
        u.searchParams.set('origin', pos.coords.latitude.toFixed(5) + ',' + pos.coords.longitude.toFixed(5));
        u.searchParams.set('travelmode', 'driving');
        open(u.toString());
      }, () => open(a.href), { enableHighAccuracy: false, timeout: 7000, maximumAge: 600000 });
    });
  })();

  /* ---------- How it works: the dot travels the path as you scroll ----------
     Scroll down and it moves forward, scroll up and it moves back, stop and it stops.
     Progress = how far the path has moved through the screen (bottom 85% -> top 30%). */
  (function journeyDot() {
    const path = document.getElementById('jrPath');
    const dot = document.querySelector('.jr__dot');
    const track = document.querySelector('.jr__track');
    if (!path || !dot || !track) return;
    const stations = [...document.querySelectorAll('.jr__st')];
    const stops = [0.166, 0.5, 0.833];
    const len = path.getTotalLength();
    let queued = false;
    const place = () => {
      queued = false;
      const r = track.getBoundingClientRect(), vh = window.innerHeight;
      if (!vh) return;                       // window not laid out yet (hidden tab / zero height)
      const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (vh * 0.55)));
      const pt = path.getPointAtLength(p * len);
      dot.setAttribute('cx', pt.x); dot.setAttribute('cy', pt.y);
      stations.forEach((st, k) => st.classList.toggle('is-on', p >= stops[k] - 0.02));
    };
    const onScroll = () => { if (!queued) { queued = true; requestAnimationFrame(place); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    place();
  })();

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
      <div class="faq__a chart__ans" id="faq-a-${i}" role="region" aria-labelledby="faq-q-${i}" aria-hidden="true" inert><div><p>${esc(f[1])}</p></div></div>
    </div>`).join('');
  // answers slide open/closed (css: .faq__item.is-open); closed ones are inert for keyboards + screen readers
  function setFaq(q, open) {
    const item = q.closest('.faq__item'), a = document.getElementById(q.getAttribute('aria-controls'));
    q.setAttribute('aria-expanded', String(open));
    item.classList.toggle('is-open', open);
    a.setAttribute('aria-hidden', String(!open));
    a.inert = !open;
  }
  function openFaq(q) {
    faqList.querySelectorAll('.faq__q[aria-expanded="true"]').forEach(o => { if (o !== q) setFaq(o, false); });
    setFaq(q, true);
  }
  faqList.addEventListener('click', e => {
    const q = e.target.closest('.faq__q');
    if (!q) return;
    if (q.getAttribute('aria-expanded') === 'true') setFaq(q, false); else openFaq(q);
  });
  // desktop with a mouse: resting the pointer on a question opens it. Uses real pointer movement plus a
  // short pause, so the list moving under a still cursor (as answers open/close) never chains openings.
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)');
  let faqHoverTimer;
  faqList.addEventListener('pointermove', e => {
    if (!canHover.matches || e.pointerType !== 'mouse') return;
    const q = e.target.closest('.faq__q');
    clearTimeout(faqHoverTimer);
    if (!q || q.getAttribute('aria-expanded') === 'true') return;
    faqHoverTimer = setTimeout(() => openFaq(q), 150);
  });
  faqList.addEventListener('pointerleave', () => clearTimeout(faqHoverTimer));

  /* ---------- booking form ----------
     No booking backend exists. Short form (user 2026-11-30: "only ask necessary details"): name, phone,
     branch, what it is about; the hospital calls back to fix the day and time. The form validates, then opens
     WhatsApp chat with the hospital (+91 73981 77735) with everything already typed in. */
  const WHATSAPP = '917398177735';
  const QUICK = ['OPD consultation', 'Home visit', 'Surgery booking', 'Eye investigation'];
  const dis = document.getElementById('f-dis');
  const group = (label, items) => {
    const g = document.createElement('optgroup'); g.label = label;
    items.forEach(t => { const o = document.createElement('option'); o.textContent = t; g.appendChild(o); });
    dis.appendChild(g);
  };
  group('Type of visit', QUICK);
  group('Eye problem / service', SPECIALITIES.map(s => s[0]));
  const city = document.getElementById('f-city');
  const fName = document.getElementById('f-name');
  const fPhone = document.getElementById('f-phone');

  document.addEventListener('click', e => {
    const a = e.target.closest('[data-disease]');
    if (a && a.dataset.disease) dis.value = a.dataset.disease;
  });
  // quick cards above the form: pick the visit type, then go to the name field
  document.addEventListener('click', e => {
    const a = e.target.closest('a[data-concern]');
    if (!a) return;
    dis.value = a.dataset.concern;
    document.querySelectorAll('.bk__qcard').forEach(c => c.classList.toggle('is-picked', c === a));
    setTimeout(() => fName.focus({ preventScroll: true }), 450);
  });
  // doctor cards: "Book appointment" picks that doctor's city and names the doctor in the WhatsApp message
  let chosenDoctor = '';
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href="#book"]');
    if (!a) return;
    chosenDoctor = a.dataset.doctor || '';
    if (a.dataset.city) { city.value = a.dataset.city; check(city, 'e-city'); }
  });

  function check(el, errId, valid) {
    const ok = valid ? valid(el.value) : !!el.value;
    el.closest('.field').classList.toggle('has-error', !ok);
    el.setAttribute('aria-invalid', String(!ok));
    document.getElementById(errId).hidden = ok;
    return ok;
  }
  // Indian mobile: 10 digits, allowing +91 / 0 in front and spaces or dashes
  const phoneDigits = v => { let d = v.replace(/\D/g, ''); if (d.length > 10) d = d.replace(/^(91|0)/, ''); return d; };
  const okName = v => v.trim().length >= 2;
  const okPhone = v => /^[6-9]\d{9}$/.test(phoneDigits(v));
  city.addEventListener('change', () => check(city, 'e-city'));
  dis.addEventListener('change', () => check(dis, 'e-dis'));
  fName.addEventListener('blur', () => { if (fName.value) check(fName, 'e-name', okName); });
  fPhone.addEventListener('blur', () => { if (fPhone.value) check(fPhone, 'e-phone', okPhone); });
  document.getElementById('book-form').addEventListener('submit', e => {
    e.preventDefault();
    const checks = [
      [fName, check(fName, 'e-name', okName)],
      [fPhone, check(fPhone, 'e-phone', okPhone)],
      [city, check(city, 'e-city')],
      [dis, check(dis, 'e-dis')],
    ];
    const bad = checks.find(c => !c[1]);
    if (bad) { bad[0].focus(); return; }
    const msg = [
      `Hello Riti Eye Care, I'd like to book a visit.`,
      `Name: ${fName.value.trim()}`,
      `Phone: ${phoneDigits(fPhone.value)}`,
      `Branch: ${city.value}`,
      `About: ${dis.value}`,
    ].concat(chosenDoctor ? [`Doctor: ${chosenDoctor}`] : []).join('\n');
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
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

  /* "Show all" buttons (user 2026-12-01 "only show some then give option to show more"): on phones the insurance
     logos (first 6) and the doctors (first 4) start shortened; CSS hides the rest while the list has .is-collapsed */
  document.addEventListener('click', e => {
    const b = e.target.closest('.show-more');
    if (!b) return;
    const list = document.getElementById(b.getAttribute('aria-controls'));
    if (!list) return;
    const open = list.classList.toggle('is-collapsed') === false;
    b.setAttribute('aria-expanded', String(open));
    b.textContent = open ? 'Show fewer' : b.dataset.label;
    if (!open) {   // folding back up: bring the list top back on screen if it scrolled away
      const top = list.getBoundingClientRect().top;
      if (top < 0) window.scrollBy({ top: top - 90, behavior: 'smooth' });
    }
  });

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
