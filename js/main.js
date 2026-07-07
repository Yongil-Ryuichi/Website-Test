/* ============================================================
   Samuel Kammerman — Portfolio
   Cursor, preloader, reveals, counters, clocks, nav state.
   ============================================================ */

(function () {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Preloader ---------- */
  const preloader = document.getElementById('preloader');
  const preloaderCount = document.getElementById('preloaderCount');

  if (preloader && preloaderCount) {
    let n = 0;
    const tick = setInterval(() => {
      n = Math.min(100, n + Math.ceil(Math.random() * 14));
      preloaderCount.textContent = String(n).padStart(2, '0');
      if (n >= 100) {
        clearInterval(tick);
        setTimeout(() => preloader.classList.add('is-done'), 200);
        setTimeout(() => preloader.remove(), 1400);
      }
    }, reduceMotion ? 10 : 55);
  }

  /* ---------- Split hero words into chars ---------- */
  document.querySelectorAll('[data-split]').forEach((el) => {
    const chars = el.textContent.split('');
    el.textContent = '';
    chars.forEach((ch, i) => {
      const span = document.createElement('span');
      span.className = 'char';
      span.style.setProperty('--i', i);
      span.textContent = ch;
      el.appendChild(span);
    });
  });

  /* ---------- Custom cursor ---------- */
  const dot = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  const label = document.getElementById('cursorLabel');
  const finePointer = window.matchMedia('(pointer: fine)').matches;

  if (dot && ring && finePointer) {
    let mx = -100, my = -100;   // mouse
    let rx = -100, ry = -100;   // ring (lags behind)

    window.addEventListener('mousemove', (e) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.left = mx + 'px';
      dot.style.top = my + 'px';
    }, { passive: true });

    (function animateRing() {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ring.style.left = rx + 'px';
      ring.style.top = ry + 'px';
      requestAnimationFrame(animateRing);
    })();

    // Hover states via delegation so dynamically added elements work too
    document.addEventListener('mouseover', (e) => {
      const target = e.target.closest('[data-cursor]');
      ring.classList.remove('is-hover', 'is-view');
      if (!target) return;
      const mode = target.getAttribute('data-cursor');
      if (mode === 'view') {
        ring.classList.add('is-view');
        label.textContent = 'VIEW';
      } else {
        ring.classList.add('is-hover');
      }
    }, { passive: true });

    document.addEventListener('mouseleave', () => {
      dot.style.opacity = '0';
      ring.style.opacity = '0';
    });
    document.addEventListener('mouseenter', () => {
      dot.style.opacity = '1';
      ring.style.opacity = '1';
    });
  }

  /* ---------- Nav scroll state ---------- */
  const nav = document.getElementById('nav');
  if (nav) {
    const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Reveal on scroll ---------- */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });

  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  /* ---------- Animated counters ---------- */
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      counterObserver.unobserve(el);
      const target = parseFloat(el.dataset.target);
      if (reduceMotion) { el.textContent = target; return; }
      const duration = 1600;
      const start = performance.now();
      (function step(now) {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 4);
        el.textContent = Math.round(target * eased);
        if (p < 1) requestAnimationFrame(step);
      })(start);
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.counter').forEach((el) => counterObserver.observe(el));

  /* ---------- Clocks ---------- */
  const navTime = document.getElementById('navTime');
  const footerTime = document.getElementById('footerTime');

  function updateClocks() {
    const now = new Date();
    const hhmm = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
    if (navTime) navTime.textContent = hhmm;
    if (footerTime) footerTime.textContent = 'LOCAL ' + hhmm;
  }
  updateClocks();
  setInterval(updateClocks, 30000);
})();
