/* =========================================================
   ROLEX concept showcase — script.js
   Vanilla JS only. Sections:
   1. Preloader
   2. Nav (scroll state, mobile toggle, active link)
   3. Hero canvas — scroll-driven ONLY (no timers, no clicks)
   4. Custom cursor
   5. Product data + dynamic grid + filters
   6. Scroll reveal (IntersectionObserver)
   7. Before/After slider
   8. Masonry gallery + lightbox
   9. Reviews carousel
   10. Contact form (demo)
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- 1. PRELOADER ---------- */
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => preloader.classList.add('done'), 400);
  });
  // fallback in case 'load' already fired
  setTimeout(() => preloader && preloader.classList.add('done'), 2500);

  /* ---------- 2. NAV ---------- */
  const nav = document.getElementById('siteNav');
  const navLinks = document.getElementById('navLinks');
  const navToggle = document.getElementById('navToggle');
  const linkEls = document.querySelectorAll('.nav-link');

  const setNavScrolled = () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', setNavScrolled, { passive: true });
  setNavScrolled();

  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
  linkEls.forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });

  const sections = document.querySelectorAll('section[id]');
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        linkEls.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + id));
      }
    });
  }, { rootMargin: '-45% 0px -45% 0px' });
  sections.forEach(s => navObserver.observe(s));

  /* ---------- 3. HERO CANVAS — driven strictly by scroll ---------- */
  const canvas = document.getElementById('heroCanvas');
  const ctx = canvas.getContext('2d');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let cw, ch;

  function resizeCanvas(){
    cw = canvas.clientWidth = canvas.offsetWidth;
    ch = canvas.clientHeight = canvas.offsetHeight;
    canvas.width = cw * dpr;
    canvas.height = ch * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  // rotation target comes ONLY from scroll position; clicks never touch this.
  let targetRotation = 0;
  let currentRotation = 0;

  function updateTargetFromScroll(){
    // scroll within the first viewport drives the whole rotation range
    const max = window.innerHeight || 1;
    const progress = Math.min(window.scrollY / max, 1.4);
    targetRotation = progress * Math.PI * 2.4;
  }
  window.addEventListener('scroll', updateTargetFromScroll, { passive: true });
  updateTargetFromScroll();

  function drawBezel(rotation){
    ctx.clearRect(0, 0, cw, ch);
    const cx = cw / 2;
    const cy = ch * 0.46;
    const radius = Math.min(cw, ch) * 0.34;

    // ambient glow
    const grad = ctx.createRadialGradient(cx, cy, radius * 0.2, cx, cy, radius * 1.5);
    grad.addColorStop(0, 'rgba(46,122,92,0.22)');
    grad.addColorStop(1, 'rgba(10,13,11,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, cw, ch);

    // rotating bezel ticks (like a rotating dive-bezel)
    const ticks = 60;
    for (let i = 0; i < ticks; i++) {
      const a = (i / ticks) * Math.PI * 2 + rotation;
      const isMajor = i % 5 === 0;
      const rIn = radius * (isMajor ? 0.92 : 0.96);
      const rOut = radius;
      const x1 = cx + Math.cos(a) * rIn;
      const y1 = cy + Math.sin(a) * rIn;
      const x2 = cx + Math.cos(a) * rOut;
      const y2 = cy + Math.sin(a) * rOut;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.lineWidth = isMajor ? 2 : 1;
      ctx.strokeStyle = isMajor ? 'rgba(201,162,75,0.55)' : 'rgba(201,162,75,0.22)';
      ctx.stroke();
    }

    // outer ring
    ctx.beginPath();
    ctx.arc(cx, cy, radius * 1.04, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(201,162,75,0.18)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // sweeping second hand — angle also purely a function of rotation (scroll)
    const handLen = radius * 0.86;
    const hx = cx + Math.cos(rotation * 1.6) * handLen;
    const hy = cy + Math.sin(rotation * 1.6) * handLen;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(hx, hy);
    ctx.strokeStyle = 'rgba(232,205,133,0.75)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, 3, 0, Math.PI * 2);
    ctx.fillStyle = 'var(--gilt)';
    ctx.fillStyle = '#c9a24b';
    ctx.fill();
  }

  function tick(){
    // ease current toward target — this is the ONLY motion source,
    // and target only changes on scroll, so the piece settles and stays
    // still whenever the visitor stops scrolling (or merely clicks).
    currentRotation += (targetRotation - currentRotation) * (prefersReduced ? 1 : 0.08);
    drawBezel(currentRotation);
    requestAnimationFrame(tick);
  }
  if (!prefersReduced) {
    requestAnimationFrame(tick);
  } else {
    drawBezel(0);
  }

  /* ---------- 4. CUSTOM CURSOR (desktop, decorative, no click animation) ---------- */
  const cursorDot = document.getElementById('cursorDot');
  if (window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
    window.addEventListener('mousemove', (e) => {
      cursorDot.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%,-50%)`;
    });
  }

  /* ---------- 5. PRODUCT DATA + DYNAMIC GRID ---------- */
  const products = [
    {
      ref: 'M126610LN',
      name: 'Submariner Date',
      category: 'sport',
      price: '$10,250',
      desc: 'The reference dive watch since 1953. 41mm Oystersteel, unidirectional rotatable bezel, waterproof to 300m.',
      img: 'https://images.unsplash.com/photo-1639006570490-79c0c53f1080?auto=format&fit=crop&w=900&q=80',
      alt: 'A black and gold Rolex-style watch on a white background'
    },
    {
      ref: 'M126334',
      name: 'Datejust 41',
      category: 'classic',
      price: '$8,950',
      desc: 'The archetype of the wristwatch, in Oystersteel and white gold with a fluted bezel and jubilee bracelet.',
      img: 'https://images.unsplash.com/photo-1600003014755-ba31aa59c4b6?auto=format&fit=crop&w=900&q=80',
      alt: 'A silver and gold round watch displayed in a boutique window'
    },
    {
      ref: 'M126710BLNR',
      name: 'GMT-Master II',
      category: 'complication',
      price: '$11,400',
      desc: 'A second time zone at a glance. The "Batman" bezel in blue and black ceramic, built for the traveller.',
      img: 'https://images.unsplash.com/photo-1730757679771-b53e798846cf?auto=format&fit=crop&w=900&q=80',
      alt: 'A blue and gold luxury watch displayed on a stand'
    },
    {
      ref: 'M126234',
      name: 'Datejust 36 — Heritage',
      category: 'classic',
      price: '$7,600',
      desc: 'A vintage-inspired case size, photographed here resting on the pages of an old book.',
      img: 'https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=900&q=80',
      alt: 'A vintage watch resting on the pages of an old book'
    },
    {
      ref: 'M126600',
      name: 'Sea-Dweller',
      category: 'sport',
      price: '$12,100',
      desc: 'Built for saturation diving, waterproof to 1,220m, with a helium escape valve and Cyclops date lens.',
      img: 'https://images.unsplash.com/photo-1633451238208-11c8e6c1fed4?auto=format&fit=crop&w=900&q=80',
      alt: 'Macro detail of an automatic watch movement'
    }
  ];

  const grid = document.getElementById('productGrid');

  function renderProducts(filter = 'all'){
    grid.innerHTML = '';
    const list = filter === 'all' ? products : products.filter(p => p.category === filter);
    list.forEach((p, i) => {
      const card = document.createElement('article');
      card.className = 'product-card';
      card.style.transitionDelay = (i * 60) + 'ms';
      card.innerHTML = `
        <div class="product-media">
          <img src="${p.img}" alt="${p.alt}" loading="lazy" />
          <span class="product-tag">${p.category}</span>
        </div>
        <div class="product-body">
          <div class="product-ref">Ref. ${p.ref}</div>
          <h3 class="product-name">${p.name}</h3>
          <p class="product-desc">${p.desc}</p>
          <div class="product-foot">
            <span class="product-price">${p.price}</span>
            <a href="#contact" class="product-more">Enquire →</a>
          </div>
        </div>`;
      grid.appendChild(card);
      revealObserver.observe(card);
    });
  }

  document.querySelectorAll('.chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      renderProducts(chip.dataset.filter);
    });
  });

  /* ---------- 6. SCROLL REVEAL ---------- */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  renderProducts('all');

  /* ---------- 7. BEFORE / AFTER SLIDER ---------- */
  const slider = document.getElementById('baSlider');
  const before = document.getElementById('baBefore');
  const handle = document.getElementById('baHandle');
  let dragging = false;

  function setSlider(pct){
    pct = Math.max(4, Math.min(96, pct));
    before.style.width = pct + '%';
    handle.style.left = pct + '%';
    // keep the underlying image visually stable while the mask width changes
    const sliderWidth = slider.getBoundingClientRect().width;
    before.querySelector('img').style.width = sliderWidth + 'px';
  }
  function pctFromEvent(clientX){
    const rect = slider.getBoundingClientRect();
    return ((clientX - rect.left) / rect.width) * 100;
  }
  slider.addEventListener('pointerdown', (e) => { dragging = true; setSlider(pctFromEvent(e.clientX)); });
  window.addEventListener('pointermove', (e) => { if (dragging) setSlider(pctFromEvent(e.clientX)); });
  window.addEventListener('pointerup', () => dragging = false);
  window.addEventListener('resize', () => setSlider(parseFloat(before.style.width) || 50));
  setSlider(50);

  /* ---------- 8. MASONRY GALLERY + LIGHTBOX ---------- */
  const galleryItems = [
    {
      img: 'https://images.unsplash.com/photo-1679953332630-62aaa6a51bb2?auto=format&fit=crop&w=800&q=80',
      caption: 'A wearer, watch on wrist — photo by Mohammad Hossein Mirzagol / Unsplash',
      tall: true
    },
    {
      img: 'https://images.unsplash.com/photo-1631729670375-7b9bc6ba6c07?auto=format&fit=crop&w=800&q=80',
      caption: 'Close on the wrist — photo by Taylor Beach / Unsplash'
    },
    {
      img: 'https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=800&q=80',
      caption: 'A heritage piece, at rest — photo by Ryan Waring / Unsplash'
    },
    {
      img: 'https://images.unsplash.com/photo-1639006570490-79c0c53f1080?auto=format&fit=crop&w=800&q=80',
      caption: 'Studio detail shot — photo by Daniel Hay / Unsplash',
      tall: true
    },
    {
      img: 'https://images.unsplash.com/photo-1730757679771-b53e798846cf?auto=format&fit=crop&w=800&q=80',
      caption: 'On a display stand — photo by Nicolás Pinilla / Unsplash'
    },
    {
      img: 'https://images.unsplash.com/photo-1600003014755-ba31aa59c4b6?auto=format&fit=crop&w=800&q=80',
      caption: 'Boutique window — photo by Laurenz Heymann / Unsplash',
      tall: true
    },
    {
      img: 'https://images.unsplash.com/photo-1633451238208-11c8e6c1fed4?auto=format&fit=crop&w=800&q=80',
      caption: 'The movement, up close — photo by Lukas Tennie / Unsplash'
    }
  ];

  const masonry = document.getElementById('masonryGrid');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  galleryItems.forEach((item) => {
    const fig = document.createElement('figure');
    fig.className = 'masonry-item';
    fig.innerHTML = `
      <img src="${item.img}" alt="${item.caption}" loading="lazy" style="${item.tall ? 'aspect-ratio:3/4;object-fit:cover;' : ''}" />
      <figcaption class="masonry-caption">${item.caption}</figcaption>`;
    fig.addEventListener('click', () => openLightbox(item.img, item.caption));
    masonry.appendChild(fig);
    revealObserver.observe(fig);
  });

  function openLightbox(src, caption){
    lightboxImg.src = src.replace('w=800', 'w=1600');
    lightboxImg.alt = caption;
    lightboxCaption.textContent = caption;
    lightbox.classList.add('open');
  }
  function closeLightbox(){ lightbox.classList.remove('open'); }
  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });

  /* ---------- 9. REVIEWS CAROUSEL ---------- */
  const reviews = [
    { name: 'A. Whitfield', role: 'Collector, London', stars: 5, quote: '“The site loads like the watch feels — unhurried, precise, no wasted motion.”' },
    { name: 'M. Delacroix', role: 'First-time buyer, Geneva', stars: 5, quote: '“I came for the pictures and stayed for the before/after slider. Genuinely fun to use.”' },
    { name: 'R. Osei', role: 'Watch forum moderator', stars: 4, quote: '“Clean dataset-driven build. Swapping the product list in script.js took me two minutes.”' },
    { name: 'S. Nakamura', role: 'Product designer', stars: 5, quote: '“The scroll-linked bezel in the hero is a nice touch — restrained, not gimmicky.”' },
    { name: 'J. Alvarez', role: 'Photographer', stars: 5, quote: '“Good to see proper photo credits. Refreshing for a concept page like this.”' }
  ];

  const track = document.getElementById('reviewTrack');
  const dotsWrap = document.getElementById('reviewDots');

  reviews.forEach((r, i) => {
    const card = document.createElement('article');
    card.className = 'review-card';
    const initials = r.name.split(' ').map(w => w[0]).join('');
    card.innerHTML = `
      <div class="review-stars">${'★'.repeat(r.stars)}${'☆'.repeat(5 - r.stars)}</div>
      <p class="review-quote">${r.quote}</p>
      <div class="review-person">
        <div class="review-avatar">${initials}</div>
        <div>
          <div class="review-name">${r.name}</div>
          <div class="review-role">${r.role}</div>
        </div>
      </div>`;
    track.appendChild(card);

    const dot = document.createElement('button');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => {
      track.scrollTo({ left: card.offsetLeft - 28, behavior: 'smooth' });
    });
    dotsWrap.appendChild(dot);
  });

  track.addEventListener('scroll', () => {
    const cards = Array.from(track.children);
    const dots = Array.from(dotsWrap.children);
    let closest = 0, closestDist = Infinity;
    cards.forEach((c, i) => {
      const dist = Math.abs(c.offsetLeft - track.scrollLeft - 28);
      if (dist < closestDist) { closestDist = dist; closest = i; }
    });
    dots.forEach((d, i) => d.classList.toggle('active', i === closest));
  }, { passive: true });

  /* ---------- 10. CONTACT FORM (demo submit) ---------- */
  const form = document.getElementById('contactForm');
  const formNote = document.getElementById('formNote');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    formNote.textContent = 'Thank you — this is a static demo, so nothing was actually sent. Wire this form up to your backend of choice.';
  });

  /* ---------- FOOTER YEAR ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();

});
