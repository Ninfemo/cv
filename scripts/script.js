/* ══════════════════════════════════════════════════════════
   PORTFOLIO — script.js
   Interactividad: cursor, nav activa, scroll suave, animaciones
   ══════════════════════════════════════════════════════════ */

'use strict';

/* ─── 1. CURSOR PERSONALIZADO ───────────────────────────── */
(function initCursor() {
  const cursor   = document.getElementById('cursor');
  const follower = document.getElementById('cursor-follower');
  if (!cursor || !follower) return;

  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;
  let rafId = null;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top  = mouseY + 'px';
  });

  function animateFollower() {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    follower.style.left = followerX + 'px';
    follower.style.top  = followerY + 'px';
    rafId = requestAnimationFrame(animateFollower);
  }
  animateFollower();

  // Hover effect on interactive elements
  const hoverTargets = 'a, button, .glass-card, .tool-icon, .pill-link, .btn-cv';
  document.querySelectorAll(hoverTargets).forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });

  // Hide cursor when leaving window
  document.addEventListener('mouseleave', () => {
    cursor.style.opacity   = '0';
    follower.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    cursor.style.opacity   = '1';
    follower.style.opacity = '1';
  });
})();


/* ─── 2. SMOOTH SCROLL + NAV ACTIVA ────────────────────── */
(function initNav() {
  const pillLinks = document.querySelectorAll('.pill-link[data-section]');
  const sections  = document.querySelectorAll('section[id]');

  // Smooth scroll al hacer clic
  pillLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      const target   = document.querySelector(targetId);
      if (!target) return;

      const navHeight = 80;
      const targetY   = target.getBoundingClientRect().top + window.scrollY - navHeight;

      window.scrollTo({ top: targetY, behavior: 'smooth' });
    });
  });

  // Actualizar link activo al hacer scroll
  function updateActiveLink() {
    const scrollMid = window.scrollY + window.innerHeight * 0.4;

    let activeSection = null;
    sections.forEach(section => {
      const top    = section.offsetTop;
      const bottom = top + section.offsetHeight;
      if (scrollMid >= top && scrollMid < bottom) {
        activeSection = section.id;
      }
    });

    pillLinks.forEach(link => {
      const isActive = link.getAttribute('data-section') === activeSection;
      link.classList.toggle('active', isActive);
    });
  }

  window.addEventListener('scroll', updateActiveLink, { passive: true });
  updateActiveLink(); // run once on load
})();


/* ─── 3. INTERSECTION OBSERVER — SCROLL ANIMATIONS ──────── */
(function initScrollAnimations() {
  // Añadir atributo data-scroll a los elementos que queremos animar
  const animatables = [
    { selector: '.glass-card',     delay: null },
    { selector: '.timeline-item',  delay: true  },
    { selector: '.project-card',   delay: true  },
    { selector: '.section-title',  delay: null },
    { selector: '.section-label',  delay: null },
    { selector: '.summary-text',   delay: null },
    { selector: '.summary-aside .glass-card', delay: true },
    { selector: '.footer-inner',   delay: null },
  ];

  animatables.forEach(({ selector, delay }) => {
    document.querySelectorAll(selector).forEach((el, i) => {
      if (!el.hasAttribute('data-scroll')) {
        el.setAttribute('data-scroll', '');
        if (delay) {
          const d = Math.min(i + 1, 4);
          el.setAttribute('data-scroll-delay', d);
        }
      }
    });
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // animar solo una vez
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  document.querySelectorAll('[data-scroll]').forEach(el => observer.observe(el));
})();


/* ─── 4. PILL NAV — STICKY AL HACER SCROLL ──────────────── */
(function initStickyNav() {
  const nav    = document.getElementById('pill-nav');
  const hero   = document.getElementById('home');
  if (!nav || !hero) return;

  let isFixed = false;

  function onScroll() {
    const heroBottom = hero.getBoundingClientRect().bottom;
    const shouldFix  = heroBottom < 0;

    if (shouldFix !== isFixed) {
      isFixed = shouldFix;
      if (isFixed) {
        nav.style.position = 'fixed';
        nav.style.bottom   = '28px';
        nav.style.left     = '50%';
        nav.style.transform = 'translateX(-50%)';
        nav.style.zIndex   = '1000';
        nav.style.animation = 'navPop 0.4s cubic-bezier(0.23,1,0.32,1) both';
      } else {
        nav.style.position = 'absolute';
        nav.style.bottom   = '40px';
        nav.style.animation = '';
      }
    }
  }

  // Añadir animación CSS
  const style = document.createElement('style');
  style.textContent = `
    @keyframes navPop {
      from { opacity: 0; transform: translateX(-50%) translateY(16px) scale(0.95); }
      to   { opacity: 1; transform: translateX(-50%) translateY(0)    scale(1); }
    }
  `;
  document.head.appendChild(style);

  window.addEventListener('scroll', onScroll, { passive: true });
})();


/* ─── 5. PARALLAX SUAVE EN LOS ORBES ────────────────────── */
(function initParallax() {
  const orb1 = document.querySelector('.orb-1');
  const orb2 = document.querySelector('.orb-2');
  const orb3 = document.querySelector('.orb-3');
  if (!orb1 || !orb2 || !orb3) return;

  let ticking = false;

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const sy = window.scrollY;
        orb1.style.transform = `translate(${sy * 0.04}px, ${sy * 0.08}px) scale(1)`;
        orb2.style.transform = `translate(${-sy * 0.03}px, ${sy * 0.05}px) scale(1)`;
        orb3.style.transform = `translate(${sy * 0.02}px, ${-sy * 0.04}px) scale(1)`;
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
})();


/* ─── 6. HOVER EN TARJETAS DE PROYECTOS ─────────────────── */
(function initCardTilt() {
  const cards = document.querySelectorAll('.project-card, .glass-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect  = card.getBoundingClientRect();
      const cx    = rect.left + rect.width  / 2;
      const cy    = rect.top  + rect.height / 2;
      const dx    = (e.clientX - cx) / (rect.width  / 2);
      const dy    = (e.clientY - cy) / (rect.height / 2);
      const maxR  = 4; // grados máx

      card.style.transform = `perspective(900px) rotateY(${dx * maxR}deg) rotateX(${-dy * maxR}deg) translateY(-3px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
})();


/* ─── 7. AÑO DINÁMICO EN EL FOOTER ──────────────────────── */
(function setYear() {
  const el = document.getElementById('year');
  if (el) el.textContent = new Date().getFullYear();
})();


/* ─── 8. ANIMACIÓN DE BARRAS AL ENTRAR EN VISTA ─────────── */
(function initBarAnimations() {
  const bars = document.querySelectorAll('.lang-fill, .skill-fill');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animationPlayState = 'running';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  bars.forEach(bar => {
    bar.style.animationPlayState = 'paused';
    observer.observe(bar);
  });
})();
