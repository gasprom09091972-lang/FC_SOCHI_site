/* ═══════════════════════════════════════════
   НАВИГАЦИЯ: бургер + тень при скролле + активный пункт
═══════════════════════════════════════════ */

const navHeader = document.getElementById('nav-header');
const navBurger = document.getElementById('nav-burger');
const navLinks  = document.getElementById('nav-links');

// Тень на навигации после скролла
window.addEventListener('scroll', () => {
  navHeader.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

// Бургер-меню
navBurger.addEventListener('click', () => {
  navBurger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// Закрывать меню при клике на ссылку
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navBurger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// Активный пункт навигации
const sections  = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

const highlightNav = () => {
  const scrollY = window.scrollY + 100;
  let current = '';

  sections.forEach(sec => {
    if (scrollY >= sec.offsetTop) {
      current = sec.getAttribute('id');
    }
  });

  navAnchors.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
  });
};

window.addEventListener('scroll', highlightNav, { passive: true });
highlightNav();


/* ═══════════════════════════════════════════
   REVEAL — ПЛАВНОЕ ПОЯВЛЕНИЕ СЕКЦИЙ
═══════════════════════════════════════════ */

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

document.querySelectorAll('.reveal').forEach((el, i) => {
  el.style.transitionDelay = `${(i % 6) * 0.08}s`;
  revealObserver.observe(el);
});


/* ═══════════════════════════════════════════
   ПЛАВНЫЙ СКРОЛЛ ДЛЯ ЯКОРЕЙ
═══════════════════════════════════════════ */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const targetId = anchor.getAttribute('href');
    if (targetId === '#') return;

    const target = document.querySelector(targetId);
    if (!target) return;

    e.preventDefault();
    const navH = parseInt(
      getComputedStyle(document.documentElement).getPropertyValue('--nav-h'),
      10
    ) || 64;
    const top = target.getBoundingClientRect().top + window.scrollY - navH;

    window.scrollTo({ top, behavior: 'smooth' });
  });
});
