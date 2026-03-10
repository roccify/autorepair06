/* =====================================================
   PRECISION AUTO DIAGNOSTICS & REPAIR - main.js
   ===================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ===== MOBILE NAV =====
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');
  const mobilePhoneBar = document.getElementById('mobilePhoneBar');
  const servicesToggle = document.getElementById('servicesToggle');
  const mobileServicesSub = document.getElementById('mobileServicesSub');

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('open');
      hamburger.classList.toggle('open', isOpen);
      if (mobilePhoneBar) {
        mobilePhoneBar.classList.toggle('hidden', isOpen);
      }
    });
  }

  if (servicesToggle && mobileServicesSub) {
    servicesToggle.addEventListener('click', () => {
      mobileServicesSub.classList.toggle('open');
      const chevron = servicesToggle.querySelector('.nav__chevron');
      if (chevron) {
        chevron.style.transform = mobileServicesSub.classList.contains('open')
          ? 'rotate(180deg)' : 'rotate(0)';
      }
    });
  }

  // ===== ACCORDION =====
  document.querySelectorAll('.accordion-trigger').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.accordion-item');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.accordion-item.open').forEach(el => el.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  // Open first accordion by default
  const firstAccordion = document.querySelector('.accordion-item');
  if (firstAccordion) firstAccordion.classList.add('open');

  // ===== ACTIVE NAV LINK =====
  const currentPath = window.location.pathname;
  document.querySelectorAll('.nav__link, .nav__mobile-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href && currentPath.endsWith(href) && href !== '#') {
      link.classList.add('active');
    }
    if (href === 'index.html' && (currentPath === '/' || currentPath.endsWith('index.html'))) {
      link.classList.add('active');
    }
  });

  // ===== SCROLL ANIMATIONS =====
  const observerOptions = {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.fade-up, .fade-in').forEach(el => {
    observer.observe(el);
  });

  // ===== COUNTER ANIMATION =====
  function animateCounter(el, target, duration = 1800) {
    let start = 0;
    const suffix = el.dataset.suffix || '';
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        el.textContent = target.toLocaleString() + suffix;
        clearInterval(timer);
      } else {
        el.textContent = Math.floor(start).toLocaleString() + suffix;
      }
    }, 16);
  }

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.count);
        animateCounter(el, target);
        statsObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('[data-count]').forEach(el => statsObserver.observe(el));

  // ===== STICKY HEADER SHADOW =====
  window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (header) {
      header.style.boxShadow = window.scrollY > 20
        ? '0 4px 20px rgba(0,0,0,0.12)'
        : '0 2px 12px rgba(0,0,0,0.08)';
    }
  }, { passive: true });

  // ===== DYNAMIC YEAR =====
  document.querySelectorAll('.current-year').forEach(el => {
    el.textContent = new Date().getFullYear();
  });

});
