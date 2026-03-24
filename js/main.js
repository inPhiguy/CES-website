/* =========================================
   CHRIST EPISCOPAL SCHOOL — Main JavaScript
   Handles: component loading, photo slots,
   navigation, hero, tabs, testimonials, stats
   ========================================= */

'use strict';

// ---- Detect base path (works on GitHub Pages and locally) ----
const BASE_PATH = (() => {
  const s = document.querySelector('script[src*="main.js"]');
  if (!s) return './';
  return s.src.replace(/js\/main\.js.*$/, '');
})();

// =========================================
// COMPONENT LOADER
// Fetches shared header.html and footer.html
// and injects them into every page.
// =========================================
async function loadComponents() {
  const headerEl = document.getElementById('header-placeholder');
  const footerEl = document.getElementById('footer-placeholder');

  try {
    const [headerHTML, footerHTML] = await Promise.all([
      fetch(BASE_PATH + 'components/header.html').then(r => r.text()),
      fetch(BASE_PATH + 'components/footer.html').then(r => r.text())
    ]);

    if (headerEl) headerEl.outerHTML = headerHTML;
    if (footerEl) footerEl.outerHTML = footerHTML;
  } catch (e) {
    console.warn('Could not load components. Make sure you view the site via a web server or GitHub Pages, not by opening the file directly.');
  }
}

// =========================================
// PHOTO SLOT SYSTEM
// =========================================
// How it works:
//   1. Add class "photo-slot" to any div that should show a photo
//   2. Add data-photo="images/your-filename.jpg" to tell it which file to load
//   3. Add data-label="Descriptive name" for the placeholder badge
//   4. Upload the matching photo file to the images/ folder
//   5. The photo automatically appears — no code changes needed!
// =========================================
function initPhotoSlots() {
  document.querySelectorAll('.photo-slot').forEach(slot => {
    const src = slot.dataset.photo;
    if (!src) {
      slot.classList.add('photo-slot--empty');
      return;
    }

    const img = new Image();

    img.onload = () => {
      // Photo found — display it
      slot.style.backgroundImage = `url('${BASE_PATH}${src}')`;
      slot.classList.remove('photo-slot--empty');
      slot.classList.add('photo-slot--loaded');
    };

    img.onerror = () => {
      // Photo not found — show placeholder with helpful label
      slot.classList.add('photo-slot--empty');
    };

    img.src = BASE_PATH + src;
  });
}

// =========================================
// ANNOUNCEMENT BAR
// =========================================
window.closeAnnouncement = function() {
  const bar = document.getElementById('announcementBar');
  if (!bar) return;
  bar.style.transition = 'max-height 0.35s ease, padding 0.35s ease, opacity 0.35s ease';
  bar.style.overflow = 'hidden';
  bar.style.maxHeight = bar.offsetHeight + 'px';
  requestAnimationFrame(() => {
    bar.style.maxHeight = '0';
    bar.style.paddingTop = '0';
    bar.style.paddingBottom = '0';
    bar.style.opacity = '0';
  });
  setTimeout(() => bar.remove(), 380);
};

// =========================================
// HEADER — scroll shadow
// =========================================
function initHeader() {
  const header = document.getElementById('siteHeader');
  if (!header) return;
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });
}

// =========================================
// MOBILE MENU
// =========================================
function initMobileMenu() {
  const btn      = document.getElementById('mobileMenuBtn');
  const closeBtn = document.getElementById('mobileCloseBtn');
  const overlay  = document.getElementById('mobileNavOverlay');
  if (!btn || !overlay) return;

  const open = () => {
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    btn.setAttribute('aria-expanded', 'true');
  };
  const close = () => {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
    btn.setAttribute('aria-expanded', 'false');
  };

  btn.addEventListener('click', open);
  if (closeBtn) closeBtn.addEventListener('click', close);
  overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
}

// =========================================
// ACTIVE NAV HIGHLIGHTING
// Automatically marks the current page's
// nav link as active based on the URL.
// =========================================
function initActiveNav() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link[data-nav]').forEach(link => {
    const href = link.getAttribute('href') || '';
    if (href && path.startsWith(href.split('.')[0])) {
      link.classList.add('nav-active');
    }
  });
}

// =========================================
// HERO SLIDESHOW
// =========================================
function initHeroSlideshow() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots   = document.querySelectorAll('#heroSlideDots .dot');
  if (!slides.length) return;

  let current = 0;
  let timer;

  const goTo = index => {
    slides[current].classList.remove('active');
    if (dots[current]) dots[current].classList.remove('active');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('active');
    if (dots[current]) dots[current].classList.add('active');
  };

  const start = () => { timer = setInterval(() => goTo(current + 1), 5500); };
  const pause = () => clearInterval(timer);

  start();
  dots.forEach((dot, i) => dot.addEventListener('click', () => { pause(); goTo(i); start(); }));

  const hero = document.getElementById('hero');
  if (hero) {
    hero.addEventListener('mouseenter', pause);
    hero.addEventListener('mouseleave', start);
  }
}

// =========================================
// PILLAR TABS
// =========================================
function initPillarTabs() {
  const tabs   = document.querySelectorAll('.pillar-tab');
  const panels = document.querySelectorAll('.pillar-panel');
  if (!tabs.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
      panels.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      const panel = document.getElementById('tab-' + tab.dataset.tab);
      if (panel) panel.classList.add('active');
    });
  });
}

// =========================================
// TESTIMONIALS CAROUSEL
// =========================================
function initTestimonials() {
  const items  = document.querySelectorAll('.testimonial');
  const dots   = document.querySelectorAll('.testimonial-dots .dot');
  const prev   = document.getElementById('testimonialPrev');
  const next   = document.getElementById('testimonialNext');
  if (!items.length) return;

  let current = 0;
  let timer;

  const goTo = index => {
    items[current].classList.remove('active');
    if (dots[current]) dots[current].classList.remove('active');
    current = (index + items.length) % items.length;
    items[current].classList.add('active');
    if (dots[current]) dots[current].classList.add('active');
  };

  const start = () => { timer = setInterval(() => goTo(current + 1), 7000); };
  const pause = () => clearInterval(timer);

  start();
  if (prev) prev.addEventListener('click', () => { pause(); goTo(current - 1); start(); });
  if (next) next.addEventListener('click', () => { pause(); goTo(current + 1); start(); });
  dots.forEach((dot, i) => dot.addEventListener('click', () => { pause(); goTo(i); start(); }));
}

// =========================================
// STATS COUNTER ANIMATION
// =========================================
function initStatsCounter() {
  const statNumbers = document.querySelectorAll('.stat-number');
  if (!statNumbers.length) return;

  let animated = false;

  const animate = (el, target, duration) => {
    const start = performance.now();
    const step = now => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - (1 - p) * (1 - p);
      el.textContent = Math.floor(eased * target).toLocaleString();
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = target.toLocaleString();
    };
    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver(entries => {
    if (entries.some(e => e.isIntersecting) && !animated) {
      animated = true;
      statNumbers.forEach(el => animate(el, parseInt(el.dataset.target, 10), 1800));
    }
  }, { threshold: 0.4 });

  const section = document.querySelector('.stats-section');
  if (section) observer.observe(section);
}

// =========================================
// SCROLL FADE-IN ANIMATIONS
// =========================================
function initScrollAnimations() {
  const els = document.querySelectorAll(
    '.division-card, .news-card, .stat-item, .event-item, .pillar-tab, .mission-content, .testimonial-photo'
  );

  if (!els.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  els.forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
  });
}

// =========================================
// BOOT — runs on every page
// =========================================
(async function init() {
  // 1. Load shared header + footer
  await loadComponents();

  // 2. Wire up everything (runs after components are in the DOM)
  initPhotoSlots();
  initHeader();
  initMobileMenu();
  initActiveNav();
  initHeroSlideshow();
  initPillarTabs();
  initTestimonials();
  initStatsCounter();
  initScrollAnimations();
})();
