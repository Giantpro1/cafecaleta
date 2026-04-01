// ============================================================
// CAFÉ CALETA — main.js
// ============================================================

document.addEventListener('DOMContentLoaded', () => {

  // ─── CUSTOM CURSOR ───
  const cursor     = document.getElementById('cursor');
  const cursorRing = document.getElementById('cursor-ring');
  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    if (cursor) { cursor.style.left = mx + 'px'; cursor.style.top = my + 'px'; }
  });

  function animateRing() {
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    if (cursorRing) { cursorRing.style.left = rx + 'px'; cursorRing.style.top = ry + 'px'; }
    requestAnimationFrame(animateRing);
  }
  animateRing();

  document.querySelectorAll('a, button, .masonry-item, .menu-item').forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });

  // ─── PAGE LOADER ───
  const loader = document.getElementById('loader');
  document.body.classList.add('loading-state'); // lock scroll

  function hideLoader() {
    if (!loader) return;
    loader.classList.add('out');
    document.body.classList.remove('loading-state');
    // Start hero image parallax fade
    const heroImg = document.querySelector('.hero-img');
    if (heroImg) heroImg.classList.add('loaded');
  }

  window.addEventListener('load', () => setTimeout(hideLoader, 2200));
  setTimeout(hideLoader, 3500); // absolute fallback

  // ─── NAVBAR ───
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('solid', window.scrollY > 80);
  }, { passive: true });

  // ─── MOBILE NAV ───
  const hamburger   = document.getElementById('hamburger');
  const mobileNav   = document.getElementById('mobile-nav');
  const mobileClose = document.getElementById('mobile-close');

  if (hamburger) {
    hamburger.addEventListener('click', () => mobileNav.classList.add('open'));
  }
  if (mobileClose) {
    mobileClose.addEventListener('click', () => mobileNav.classList.remove('open'));
  }
  if (mobileNav) {
    mobileNav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => mobileNav.classList.remove('open'));
    });
  }

  // ─── SMOOTH SCROLL ───
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const offset = (navbar ? navbar.offsetHeight : 0) + 20;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  // ─── SCROLL REVEAL ───
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  const revealObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        revealObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });
  revealEls.forEach(el => revealObs.observe(el));

  // ─── MENU CATEGORY TABS ───
  const catBtns  = document.querySelectorAll('.menu-cat-btn');
  const catPanes = document.querySelectorAll('.menu-cat-pane');

  catBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      catBtns.forEach(b => b.classList.remove('active'));
      catPanes.forEach(p => { p.style.display = 'none'; p.style.opacity = '0'; });
      btn.classList.add('active');
      const target = document.getElementById('cat-' + btn.dataset.cat);
      if (target) {
        target.style.display = 'block';
        requestAnimationFrame(() => { target.style.opacity = '1'; });
      }
    });
  });

  // ─── RESERVATION FORM ───
  const resForm = document.getElementById('res-form');
  if (resForm) {
    const dateInput = resForm.querySelector('#res-date');
    if (dateInput) dateInput.min = new Date().toISOString().split('T')[0];

    resForm.addEventListener('submit', e => {
      e.preventDefault();
      const btn = resForm.querySelector('.res-submit');
      const successEl = document.getElementById('res-success');
      const t = window.CALETA_LANG[window.currentLang || 'es'];

      btn.disabled = true;
      btn.querySelector('span').textContent = '...';

      setTimeout(() => {
        btn.disabled = false;
        btn.querySelector('span').setAttribute('data-t', 'btn_reservar');
        btn.querySelector('span').textContent = t.btn_reservar;

        if (successEl) {
          successEl.textContent = t.res_success;
          successEl.style.display = 'block';
          setTimeout(() => { successEl.style.display = 'none'; }, 7000);
        }
        resForm.reset();
      }, 1600);
    });
  }

  // ─── GALLERY LIGHTBOX ───
  const lightbox    = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lbClose     = document.getElementById('lightbox-close');

  document.querySelectorAll('.masonry-item').forEach(item => {
    item.addEventListener('click', () => {
      const src = item.querySelector('img').src;
      if (lightboxImg) lightboxImg.src = src;
      if (lightbox) lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeLightbox() {
    if (lightbox) lightbox.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(() => { if (lightboxImg) lightboxImg.src = ''; }, 400);
  }

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lightbox) lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

  // ─── HERO PARALLAX ───
  const heroContent = document.querySelector('.hero-content');
  window.addEventListener('scroll', () => {
    if (heroContent && window.scrollY < window.innerHeight) {
      heroContent.style.transform = `translateY(${window.scrollY * 0.25}px)`;
    }
  }, { passive: true });

  // ─── LIVE TOASTS ───
  const toasts = [
    { es: '✅ Mesa reservada hace 6 minutos',      en: '✅ Table booked 6 minutes ago' },
    { es: '👥 14 personas viendo ahora',           en: '👥 14 people viewing now' },
    { es: '⭐ Valoración 4.9/5 en Google',         en: '⭐ Rated 4.9/5 on Google' },
    { es: '🥐 Brunch disponible hasta las 3pm',    en: '🥐 Brunch available until 3pm' },
    { es: '🍷 Nueva carta de vinos disponible',    en: '🍷 New wine list available' },
    { es: '☕ Café de Adjuntas, Puerto Rico',       en: '☕ Coffee from Adjuntas, Puerto Rico' },
  ];
  let toastIdx = 0;

  function showToast() {
    const lang = window.currentLang || 'es';
    const t = toasts[toastIdx % toasts.length];
    toastIdx++;
    const text = lang === 'es' ? t.es : t.en;

    const el = document.createElement('div');
    el.className = 'toast-notification';
    el.textContent = text;
    document.body.appendChild(el);
    requestAnimationFrame(() => el.classList.add('show'));

    setTimeout(() => {
      el.classList.remove('show');
      setTimeout(() => el.remove(), 400);
    }, 4500);
  }

  setTimeout(showToast, 4000);
  setInterval(showToast, 13000);

  // ─── NUMBER COUNTER ANIMATION ───
  function animateCounter(el, target, suffix = '') {
    let start = 0;
    const duration = 1800;
    const step = timestamp => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = target.includes('.') ? (parseFloat(target) * eased).toFixed(1) : Math.floor(parseFloat(target) * eased);
      el.textContent = val + suffix;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  const statObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const val = el.dataset.val;
        const suf = el.dataset.suf || '';
        animateCounter(el, val, suf);
        statObs.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('[data-val]').forEach(el => statObs.observe(el));

});