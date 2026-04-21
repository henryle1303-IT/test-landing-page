/* =====================================================
   DLA LANDING PAGE — MAIN JS
===================================================== */
(function () {
  'use strict';

  /* ── DOM refs ─────────────────────────────────── */
  const header    = document.getElementById('main-header');
  const mobileNav = document.getElementById('mobile-nav');
  const hamburger = document.getElementById('hamburger-btn');
  const sideNav   = document.getElementById('side-nav');
  const floatCta  = document.getElementById('float-cta');

  /* ── HEADER ON SCROLL ─────────────────────────── */
  function onScroll() {
    const y = window.scrollY;

    // Scrolled class
    if (y > 40)  header.classList.add('scrolled');
    else         header.classList.remove('scrolled');

    // Side nav visibility
    if (y > 300) sideNav.classList.add('visible');
    else         sideNav.classList.remove('visible');

    // Active section detection
    updateActiveSection();
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ── ACTIVE SECTION DETECTION ─────────────────── */
  const navDots = document.querySelectorAll('.side-dot-wrap');
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  const sections = Array.from(navDots).map(d => ({
    el: document.getElementById(d.dataset.section),
    dot: d,
    links: [...navLinks].filter(l => l.getAttribute('href') === '#' + d.dataset.section)
  })).filter(s => s.el);

  function updateActiveSection() {
    const mid = window.scrollY + window.innerHeight / 3;
    let active = sections[0];
    sections.forEach(s => {
      if (s.el.offsetTop <= mid) active = s;
    });
    sections.forEach(s => {
      s.dot.classList.remove('active');
      s.links.forEach(l => l.classList.remove('active'));
    });
    if (active) {
      active.dot.classList.add('active');
      active.links.forEach(l => l.classList.add('active'));
    }
  }

  /* ── SMOOTH SCROLL ────────────────────────────── */
  function smoothScrollTo(id) {
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h'));
    window.scrollTo({ top, behavior: 'smooth' });
  }

  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      const id = a.getAttribute('href').replace('#', '');
      smoothScrollTo(id);
      // Close mobile nav
      if (mobileNav) mobileNav.classList.remove('open');
      if (hamburger)  hamburger.classList.remove('open');
    });
  });

  navDots.forEach(dot => {
    dot.addEventListener('click', () => smoothScrollTo(dot.dataset.section));
  });

  /* ── HAMBURGER ────────────────────────────────── */
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileNav.classList.toggle('open');
    });
  }

  /* ── TABS ─────────────────────────────────────── */
  const tabBtns   = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      tabBtns.forEach(b => b.classList.remove('active'));
      tabPanels.forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      const panel = document.getElementById('tab-' + target);
      if (panel) panel.classList.add('active');
    });
  });

  /* ── FAQ ACCORDION ────────────────────────────── */
  document.querySelectorAll('.faq-question').forEach(q => {
    q.addEventListener('click', () => {
      const item = q.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      // Close all
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      // Toggle clicked
      if (!isOpen) item.classList.add('open');
    });
  });

  /* ── FORM SUBMISSION ──────────────────────────── */
  const form = document.getElementById('lead-form');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      let valid = true;
      form.querySelectorAll('[required]').forEach(field => {
        if (!field.value.trim()) {
          valid = false;
          field.style.borderColor = 'var(--red)';
          field.addEventListener('input', () => field.style.borderColor = '', { once: true });
        }
      });
      if (!valid) {
        alert('Vui lòng điền đầy đủ các thông tin bắt buộc (*)');
        return;
      }
      // Success feedback
      const btn = form.querySelector('[type="submit"]');
      btn.innerHTML = '<i class="fa-solid fa-check"></i> Đã gửi thành công!';
      btn.style.background = 'var(--teal)';
      btn.disabled = true;
      // Reset after 3s
      setTimeout(() => {
        form.reset();
        btn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Gửi đăng ký';
        btn.style.background = '';
        btn.disabled = false;
      }, 3000);
    });
  }

  /* ── COUNTER ANIMATION ────────────────────────── */
  function animateCount(el) {
    const target = parseInt(el.dataset.count || el.textContent);
    if (isNaN(target)) return;
    const suffix = el.dataset.suffix || '';
    const duration = 1600;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = (current < 10 ? current.toFixed(1) : Math.floor(current)) + suffix;
      if (current >= target) {
        el.textContent = target + suffix;
        clearInterval(timer);
      }
    }, 16);
  }

  const countEls = document.querySelectorAll('[data-count]');
  if (countEls.length) {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: .3 });
    countEls.forEach(el => obs.observe(el));
  }

  /* ── SCROLL-REVEAL ────────────────────────────── */
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    const revealObs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revealObs.unobserve(entry.target);
        }
      });
    }, { threshold: .1 });
    revealEls.forEach(el => revealObs.observe(el));
  }

  /* ── INIT ─────────────────────────────────────── */
  onScroll();

})();
