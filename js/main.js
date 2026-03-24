/* =========================================
   CHRIST EPISCOPAL SCHOOL — Main JavaScript
   ========================================= */

'use strict';

// ---- Announcement Bar ----
function closeAnnouncement() {
  const bar = document.getElementById('announcementBar');
  if (bar) {
    bar.style.maxHeight = bar.offsetHeight + 'px';
    bar.style.overflow = 'hidden';
    bar.style.transition = 'max-height 0.35s ease, padding 0.35s ease, opacity 0.35s ease';
    requestAnimationFrame(() => {
      bar.style.maxHeight = '0';
      bar.style.paddingTop = '0';
      bar.style.paddingBottom = '0';
      bar.style.opacity = '0';
    });
    setTimeout(() => bar.remove(), 380);
  }
}

// ---- Header scroll effect ----
(function() {
  const header = document.getElementById('siteHeader');
  if (!header) return;
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });
})();

// ---- Mobile Menu ----
(function() {
  const btn     = document.getElementById('mobileMenuBtn');
  const closeBtn = document.getElementById('mobileCloseBtn');
  const overlay = document.getElementById('mobileNavOverlay');
  if (!btn || !overlay) return;

  function open() {
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    btn.setAttribute('aria-expanded', 'true');
  }
  function close() {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
    btn.setAttribute('aria-expanded', 'false');
  }

  btn.addEventListener('click', open);
  if (closeBtn) closeBtn.addEventListener('click', close);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
})();

// ---- Hero Slideshow ----
(function() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots   = document.querySelectorAll('#heroSlideDots .dot');
  if (!slides.length) return;

  let current = 0;
  let timer;

  function goTo(index) {
    slides[current].classList.remove('active');
    if (dots[current]) dots[current].classList.remove('active');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('active');
    if (dots[current]) dots[current].classList.add('active');
  }

  function next() { goTo(current + 1); }

  function start() { timer = setInterval(next, 5500); }
  function pause() { clearInterval(timer); }

  start();

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => { pause(); goTo(i); start(); });
  });

  const hero = document.getElementById('hero');
  if (hero) {
    hero.addEventListener('mouseenter', pause);
    hero.addEventListener('mouseleave', start);
  }
})();

// ---- Pillar Tabs ----
(function() {
  const tabs   = document.querySelectorAll('.pillar-tab');
  const panels = document.querySelectorAll('.pillar-panel');
  if (!tabs.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;

      tabs.forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
      panels.forEach(p => p.classList.remove('active'));

      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      const panel = document.getElementById('tab-' + target);
      if (panel) panel.classList.add('active');
    });
  });
})();

// ---- Testimonials Carousel ----
(function() {
  const items  = document.querySelectorAll('.testimonial');
  const dots   = document.querySelectorAll('.testimonial-dots .dot');
  const prev   = document.getElementById('testimonialPrev');
  const next   = document.getElementById('testimonialNext');
  if (!items.length) return;

  let current = 0;
  let timer;

  function goTo(index) {
    items[current].classList.remove('active');
    if (dots[current]) dots[current].classList.remove('active');
    current = (index + items.length) % items.length;
    items[current].classList.add('active');
    if (dots[current]) dots[current].classList.add('active');
  }

  function start() { timer = setInterval(() => goTo(current + 1), 7000); }
  function pause() { clearInterval(timer); }

  start();

  if (prev) prev.addEventListener('click', () => { pause(); goTo(current - 1); start(); });
  if (next) next.addEventListener('click', () => { pause(); goTo(current + 1); start(); });
  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => { pause(); goTo(i); start(); });
  });
})();

// ---- Stats Counter Animation ----
(function() {
  const statNumbers = document.querySelectorAll('.stat-number');
  if (!statNumbers.length) return;

  const options = { threshold: 0.4 };
  let animated = false;

  function animateCount(el, target, duration) {
    const start = performance.now();
    function step(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out quad
      const eased = 1 - (1 - progress) * (1 - progress);
      el.textContent = Math.floor(eased * target).toLocaleString();
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target.toLocaleString();
    }
    requestAnimationFrame(step);
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        animated = true;
        statNumbers.forEach(el => {
          const target = parseInt(el.dataset.target, 10);
          animateCount(el, target, 1800);
        });
      }
    });
  }, options);

  const statsSection = document.querySelector('.stats-section');
  if (statsSection) observer.observe(statsSection);
})();

// ---- Scroll Fade-In Animations ----
(function() {
  const fadeEls = document.querySelectorAll(
    '.division-card, .news-card, .stat-item, .event-item, .testimonial-photo, .pillar-tab, .mission-content'
  );

  fadeEls.forEach(el => el.classList.add('fade-in'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  fadeEls.forEach(el => observer.observe(el));
})();
