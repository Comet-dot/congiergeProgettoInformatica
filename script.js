(() => {
  'use strict';

  // ─── NAV SCROLL ───

  const nav = document.getElementById('nav');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;
    nav.classList.toggle('scrolled', currentScroll > 60);
    lastScroll = currentScroll;
  }, { passive: true });

  // ─── REVEAL ON SCROLL ───

  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  revealElements.forEach(el => revealObserver.observe(el));

  // (chat demo is now static — no JS needed)

  // ─── DESCRIVI IL MOMENTO (accordion) ───

  document.querySelectorAll('.moment-card-header').forEach(header => {
    header.addEventListener('click', () => {
      const card = header.parentElement;
      const wasOpen = card.classList.contains('open');

      document.querySelectorAll('.moment-card.open').forEach(c => c.classList.remove('open'));

      if (!wasOpen) {
        card.classList.add('open');
      }
    });
  });

  // ─── SMOOTH SCROLL FOR ANCHOR LINKS ───

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

})();
