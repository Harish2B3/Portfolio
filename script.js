/* =====================================================
   HARISH — Portfolio interactions (ES module)
   GSAP + ScrollTrigger (global), Three.js scenes via modules
   ===================================================== */
import { PROJECTS, LAYERS, CERTS, HERO_IMAGE } from './data.js?v=23';

const html = document.documentElement;
const body = document.body;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const hasGSAP = typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined';
const finePointer = window.matchMedia('(pointer: fine)').matches;

document.getElementById('year').textContent = new Date().getFullYear();
if (HERO_IMAGE && HERO_IMAGE.desktop) {
  const img = document.getElementById('heroImg');
  const src = document.getElementById('heroSrcMobile');
  img.src = HERO_IMAGE.desktop;
  if (HERO_IMAGE.mobile) src.srcset = HERO_IMAGE.mobile; else src.remove();
  img.classList.remove('is-sketch');
  document.querySelector('.hero').classList.add('hero--photo');
}

/* ---------- Helpers ---------- */
const splitTitle = (el) => {
  const text = el.textContent.trim();
  el.textContent = '';
  el.setAttribute('aria-label', text);
  text.split(/\s+/).forEach((word, i, arr) => {
    const w = document.createElement('span');
    w.className = 'w';
    w.setAttribute('aria-hidden', 'true');
    [...word].forEach((ch) => {
      const s = document.createElement('span');
      s.className = 'ch';
      s.textContent = ch;
      w.appendChild(s);
    });
    el.appendChild(w);
    if (i < arr.length - 1) {
      const sp = document.createElement('span');
      sp.className = 'sp';
      el.appendChild(sp);
    }
  });
  return el.querySelectorAll('.ch');
};
const splitWords = (el) => {
  const words = el.textContent.trim().split(/\s+/);
  el.textContent = '';
  words.forEach((w, i) => {
    const span = document.createElement('span');
    span.className = 'word';
    span.textContent = w;
    el.appendChild(span);
    if (i < words.length - 1) el.appendChild(document.createTextNode(' '));
  });
  return el.querySelectorAll('.word');
};

/* ---------- Projects: typographic index + case sheet ---------- */
const plist = document.getElementById('plist');
plist.innerHTML = PROJECTS.map((p, i) => `
  <li class="prow" data-id="${p.id}" tabindex="0" role="button" aria-label="Open ${p.title}">
    <div class="prow__thumb ${p.mediaClass}">${p.media}</div>
    <span class="prow__num">${String(i + 1).padStart(2, '0')}</span>
    <div class="prow__main">
      <h3 class="prow__title">${p.title}</h3>
      <p class="prow__short">${p.short}</p>
    </div>
    <span class="prow__tag">${p.tag}</span>
    <span class="prow__arrow" aria-hidden="true">→</span>
  </li>`).join('');

const modal = document.getElementById('modal');
const modalCard = document.getElementById('modalCard');
const modalBackdrop = document.getElementById('modalBackdrop');
const modalContent = document.getElementById('modalContent');
const modalMedia = document.getElementById('modalMedia');
let lastFocus = null;
let currentIndex = -1;

function fillProject(i) {
  const p = PROJECTS[i];
  modalMedia.className = `modal__media ${p.mediaClass}`;
  modalMedia.innerHTML = p.media;
  document.getElementById('modalNum').textContent = `${String(i + 1).padStart(2, '0')} / ${String(PROJECTS.length).padStart(2, '0')}`;
  document.getElementById('modalTag').textContent = p.tag;
  document.getElementById('modalTitle').textContent = p.title;
  document.getElementById('modalList').innerHTML = p.long.map((l) => `<li>${l}</li>`).join('');
  document.getElementById('modalStack').innerHTML = p.stack.map((s) => `<span>${s}</span>`).join('');
  currentIndex = i;
}
function openProject(id) {
  const i = PROJECTS.findIndex((x) => x.id === id);
  if (i < 0) return;
  lastFocus = document.activeElement;
  fillProject(i);
  modal.classList.add('is-open');
  html.classList.add('is-locked');
  if (hasGSAP) {
    gsap.fromTo(modalBackdrop, { opacity: 0 }, { opacity: 1, duration: 0.4 });
    gsap.fromTo(modalCard, { opacity: 0, y: 60, scale: 0.97 }, { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: 'expo.out' });
  } else {
    modalBackdrop.style.opacity = 1; modalCard.style.opacity = 1;
  }
  document.getElementById('modalClose').focus();
}
function stepProject(dir) {
  const next = (currentIndex + dir + PROJECTS.length) % PROJECTS.length;
  if (!hasGSAP) { fillProject(next); return; }
  gsap.to([modalContent, modalMedia], {
    opacity: 0, x: -24 * dir, duration: 0.22, ease: 'power2.in',
    onComplete: () => {
      fillProject(next);
      gsap.fromTo([modalContent, modalMedia], { opacity: 0, x: 24 * dir }, { opacity: 1, x: 0, duration: 0.5, ease: 'expo.out' });
    },
  });
}
function closeProject() {
  const done = () => { modal.classList.remove('is-open'); html.classList.remove('is-locked'); lastFocus && lastFocus.focus(); };
  if (hasGSAP) {
    gsap.to(modalCard, { opacity: 0, y: 30, scale: 0.98, duration: 0.3 });
    gsap.to(modalBackdrop, { opacity: 0, duration: 0.3, onComplete: done });
  } else done();
}
plist.addEventListener('click', (e) => { const r = e.target.closest('.prow'); if (r) openProject(r.dataset.id); });
plist.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') { const r = e.target.closest('.prow'); if (r) { e.preventDefault(); openProject(r.dataset.id); } }
});
document.getElementById('modalClose').addEventListener('click', closeProject);
document.getElementById('modalPrev').addEventListener('click', () => stepProject(-1));
document.getElementById('modalNext').addEventListener('click', () => stepProject(1));
modalBackdrop.addEventListener('click', closeProject);
window.addEventListener('keydown', (e) => {
  if (!modal.classList.contains('is-open')) return;
  if (e.key === 'Escape') closeProject();
  if (e.key === 'ArrowRight') stepProject(1);
  if (e.key === 'ArrowLeft') stepProject(-1);
});

/* ---------- Skills: exploded stack ---------- */
const stack = document.getElementById('stack');
const scene = document.getElementById('stackScene');
const layersEl = document.getElementById('layers');
const N = LAYERS.length;
// Plates: index 0 is the base (bottom), N-1 the top. LAYERS is listed top-first.
scene.innerHTML = LAYERS.map((l, i) => `
  <div class="plate plate--${l.kind}" data-id="${l.id}" style="--i:${N - 1 - i}; --c:${l.color}">
    <span class="plate__label">${l.name}</span>
  </div>`).join('');
layersEl.innerHTML = LAYERS.map((l, i) => `
  <article class="layer" data-id="${l.id}" style="--c:${l.color}">
    <div class="layer__head"><span class="layer__dot"></span><span class="layer__num">${String(i + 1).padStart(2, '0')} / ${String(N).padStart(2, '0')}</span></div>
    <h3 class="layer__title">${l.name}<small>${l.tagline}</small></h3>
    <p class="layer__text">${l.text}</p>
    <div class="pills">${l.skills.map((s) => `<span>${s}</span>`).join('')}</div>
  </article>`).join('');
document.getElementById('certs').innerHTML = CERTS.map((c) => `<span class="cert">${c}</span>`).join('');

const plates = [...scene.querySelectorAll('.plate')];
const layerRows = [...layersEl.querySelectorAll('.layer')];
let activeLayer = null, scrollLayer = null;
function setLayer(id) {
  activeLayer = id;
  stack.classList.toggle('has-active', !!id);
  plates.forEach((p) => p.classList.toggle('is-active', p.dataset.id === id));
  layerRows.forEach((r) => r.classList.toggle('is-active', r.dataset.id === id));
}
plates.forEach((p) => {
  p.addEventListener('pointerenter', () => setLayer(p.dataset.id));
  p.addEventListener('pointerleave', () => setLayer(scrollLayer));
  p.addEventListener('click', () => {
    const row = layerRows.find((r) => r.dataset.id === p.dataset.id);
    row && window.scrollTo({ top: row.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.45, behavior: 'smooth' });
  });
});
layerRows.forEach((r) => r.addEventListener('click', () => { scrollLayer = r.dataset.id; setLayer(r.dataset.id); }));

/* ---------- Mobile menu ---------- */
const menuBtn = document.getElementById('fabBtn');
const mmenu = document.getElementById('mobileMenu');
function setMenu(open) {
  mmenu.classList.toggle('is-open', open);
  menuBtn.classList.toggle('is-open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
  mmenu.setAttribute('aria-hidden', String(!open));
  html.classList.toggle('is-locked', open);
}
menuBtn.addEventListener('click', () => setMenu(!mmenu.classList.contains('is-open')));
mmenu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
window.addEventListener('keydown', (e) => { if (e.key === 'Escape' && mmenu.classList.contains('is-open')) setMenu(false); });
window.addEventListener('resize', () => { if (window.innerWidth > 640 && mmenu.classList.contains('is-open')) setMenu(false); });

/* ---------- Static fallback (no GSAP or reduced motion) ---------- */
function showEverythingStatic() {
  body.classList.add('no-js');
  document.querySelector('.hero__cover').remove();
  document.querySelectorAll('.hero__eyebrow, .hero__sub, .hero__actions, .hero__meta, .hero__scroll').forEach((el) => (el.style.opacity = 1));
  document.querySelector('.hero__img').style.transform = 'none';
  document.querySelector('.nav').style.transform = 'none';
  document.querySelectorAll('.statement .word').forEach((w) => (w.style.color = 'inherit'));
  document.querySelectorAll('.step').forEach((s) => s.classList.add('is-active'));
  scene.style.setProperty('--explode', 1);
  layerRows.forEach((r) => r.classList.add('is-active'));
  document.querySelectorAll('[data-count]').forEach((el) => (el.textContent = el.dataset.count));
  document.getElementById('timelineProgress').style.transform = 'scaleY(1)';
  html.classList.remove('is-locked');
}
if (!hasGSAP || reduceMotion) {
  showEverythingStatic();
} else {
  boot();
}

function boot() {
  gsap.registerPlugin(ScrollTrigger);
  gsap.defaults({ ease: 'power3.out' });

  /* ---- Intro: cinematic reveal ---- */
  const nav = document.getElementById('nav');
  const chars = splitTitle(document.querySelector('.hero__title'));
  const heroImg = document.getElementById('heroImg');
  gsap.set(chars, { yPercent: 115, opacity: 0 });
  html.classList.add('is-locked');
  window.scrollTo(0, 0);

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  tl.fromTo(heroImg, { scale: 1.12, x: 60, opacity: 0 }, { scale: 1, x: 0, opacity: 1, duration: 2.6, ease: 'expo.out' }, 0.1)
    .fromTo('.hero__glow', { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 2.4, ease: 'power2.out' }, 0.2)
    .to('.hero__cover', { opacity: 0, duration: 1.6, ease: 'power2.inOut' }, 0.2)
    .to('.hero__eyebrow', { opacity: 1, y: 0, duration: 0.8 }, 1.0)
    .to(chars, { yPercent: 0, opacity: 1, duration: 1.1, stagger: 0.05, ease: 'expo.out' }, 1.1)
    .fromTo('.hero__sub', { y: 24 }, { opacity: 1, y: 0, duration: 0.9 }, 1.9)
    .fromTo('.hero__actions', { y: 24 }, { opacity: 1, y: 0, duration: 0.9 }, 2.05)
    .to('.hero__meta', { opacity: 1, duration: 0.9 }, 2.25)
    .to('.nav', { y: 0, duration: 0.9 }, 2.0)
    .to('.hero__scroll', { opacity: 1, duration: 0.8 }, 2.5)
    .add(() => { html.classList.remove('is-locked'); ScrollTrigger.refresh(); }, 2.3);
  window.addEventListener('load', () => ScrollTrigger.refresh());

  /* ---- Hero scroll-out (wide screens only: on phones the text sits below the photo and must stay readable) ---- */
  const mm = gsap.matchMedia();
  mm.add('(min-width: 961px)', () => {
    gsap.to(heroImg, { yPercent: 10, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.6 } });
    gsap.to('.hero__inner', {
      yPercent: -20, opacity: 0, ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: '70% top', scrub: 0.6 },
    });
    gsap.to('.hero__scroll', { opacity: 0, y: 20, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: '25% top', scrub: true } });
  });

  /* ---- Nav state + active section ---- */
  ScrollTrigger.create({
    start: 0, end: 'max',
    onUpdate: (self) => {
      const y = self.scroll();
      nav.classList.toggle('is-scrolled', y > 20);
    },
  });
  document.querySelectorAll('[data-nav]').forEach((link) => {
    const section = document.getElementById(link.dataset.nav);
    if (!section) return;
    ScrollTrigger.create({ trigger: section, start: 'top 50%', end: 'bottom 50%', onToggle: (self) => link.classList.toggle('is-active', self.isActive) });
  });

  /* ---- Generic reveals ---- */
  gsap.utils.toArray('[data-reveal]').forEach((el) => {
    gsap.fromTo(el, { opacity: 0, y: 36 }, { opacity: 1, y: 0, duration: 1, scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
  });
  gsap.utils.toArray('[data-reveal-group]').forEach((group) => {
    gsap.fromTo(group.children, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1, stagger: 0.12, scrollTrigger: { trigger: group, start: 'top 85%', once: true } });
  });

  /* ---- About statement + counters ---- */
  const words = splitWords(document.getElementById('statement'));
  gsap.to(words, { color: '#1d1d1f', stagger: 0.05, ease: 'none', scrollTrigger: { trigger: '#statement', start: 'top 80%', end: 'bottom 45%', scrub: 0.4 } });
  document.querySelectorAll('[data-count]').forEach((el) => {
    const target = parseFloat(el.dataset.count);
    const obj = { v: 0 };
    ScrollTrigger.create({
      trigger: el, start: 'top 90%', once: true,
      onEnter: () => gsap.to(obj, { v: target, duration: 1.8, ease: 'power3.out', onUpdate: () => (el.textContent = Math.round(obj.v)) }),
    });
  });

  /* ---- Approach: pinned visual follows the active step ---- */
  const visual = document.getElementById('approachVisual');
  const num = document.getElementById('approachNum');
  const steps = gsap.utils.toArray('.step');
  const setStep = (n) => {
    visual.dataset.step = n;
    num.textContent = String(n).padStart(2, '0');
    steps.forEach((s) => s.classList.toggle('is-active', s.dataset.step === String(n)));
  };
  setStep(1);
  steps.forEach((step) => {
    ScrollTrigger.create({ trigger: step, start: 'top 60%', end: 'bottom 60%', onEnter: () => setStep(step.dataset.step), onEnterBack: () => setStep(step.dataset.step) });
  });

  /* ---- Skills: explode on scroll, activate layer rows as they pass centre ---- */
  gsap.to(scene, { '--explode': 1, ease: 'none', scrollTrigger: { trigger: '.stackgrid', start: 'top 75%', end: 'top 15%', scrub: 0.6 } });
  layerRows.forEach((row) => {
    ScrollTrigger.create({
      trigger: row, start: 'top 55%', end: 'bottom 55%',
      onEnter: () => { scrollLayer = row.dataset.id; setLayer(scrollLayer); },
      onEnterBack: () => { scrollLayer = row.dataset.id; setLayer(scrollLayer); },
    });
  });
  ScrollTrigger.create({
    trigger: '.stackgrid', start: 'top 75%', end: 'bottom 25%',
    onLeave: () => { scrollLayer = null; setLayer(null); },
    onLeaveBack: () => { scrollLayer = null; setLayer(null); },
  });

  /* ---- Timeline progress ---- */
  gsap.to('#timelineProgress', { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.timeline', start: 'top 70%', end: 'bottom 60%', scrub: 0.5 } });

  /* ---- Pointer-driven depth: tilt cards, parallax layers, magnetic buttons ---- */
  if (finePointer) {
    document.querySelectorAll('[data-tilt]').forEach((card) => {
      const qx = gsap.quickTo(card, 'rotationX', { duration: 0.6, ease: 'power3.out' });
      const qy = gsap.quickTo(card, 'rotationY', { duration: 0.6, ease: 'power3.out' });
      gsap.set(card, { transformPerspective: 1200 });
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        qx((0.5 - py) * 8); qy((px - 0.5) * 8);
      });
      card.addEventListener('pointerleave', () => { qx(0); qy(0); });
    });

    const depthEls = gsap.utils.toArray('[data-depth]').map((el) => ({
      el, d: parseFloat(el.dataset.depth) || 0.3,
      x: gsap.quickTo(el, 'x', { duration: 1.2, ease: 'power3.out' }),
      y: gsap.quickTo(el, 'y', { duration: 1.2, ease: 'power3.out' }),
    }));
    window.addEventListener('pointermove', (e) => {
      const nx = e.clientX / window.innerWidth - 0.5, ny = e.clientY / window.innerHeight - 0.5;
      depthEls.forEach(({ x, y, d }) => { x(nx * 40 * d); y(ny * 40 * d); });
    }, { passive: true });

    document.querySelectorAll('[data-spot]').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`);
        card.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`);
      });
    });

    document.querySelectorAll('.btn--primary, .nav__cta').forEach((btn) => {
      const mx = gsap.quickTo(btn, 'x', { duration: 0.5, ease: 'power3.out' });
      const my = gsap.quickTo(btn, 'y', { duration: 0.5, ease: 'power3.out' });
      btn.addEventListener('pointermove', (e) => {
        const r = btn.getBoundingClientRect();
        mx((e.clientX - (r.left + r.width / 2)) * 0.18);
        my((e.clientY - (r.top + r.height / 2)) * 0.25);
      });
      btn.addEventListener('pointerleave', () => { mx(0); my(0); });
    });
  }

  /* ---- Anchor scroll with nav offset ---- */
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href').slice(1);
      const target = id && document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 64;
      window.scrollTo({ top, behavior: 'smooth' });
      history.replaceState(null, '', `#${id}`);
    });
  });
}
