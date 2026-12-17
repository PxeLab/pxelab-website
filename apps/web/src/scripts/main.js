// Functional navigation state only — no scroll-reveal animations.
const nav = document.getElementById('nav');
if (nav) {
  const setScrolled = () => nav.classList.toggle('scrolled', window.scrollY > 8);
  setScrolled();
  window.addEventListener('scroll', setScrolled, { passive: true });
}

const navHamburger = document.getElementById('navHamburger');
const navMobile = document.getElementById('navMobile');
if (navHamburger && navMobile) {
  const setMenu = (open) => {
    navMobile.classList.toggle('open', open);
    navHamburger.classList.toggle('active', open);
    navHamburger.setAttribute('aria-expanded', String(open));
  };
  navHamburger.addEventListener('click', () => setMenu(!navMobile.classList.contains('open')));
  navMobile.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navMobile.classList.contains('open')) setMenu(false);
  });
}

// Highlight the current section in the desktop nav.
const navLinks = Array.from(document.querySelectorAll('.nav-center a[href^="#"]'));
const linkedSections = navLinks
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

if (navLinks.length && linkedSections.length && 'IntersectionObserver' in window) {
  const setActive = (id) => {
    navLinks.forEach((link) => {
      const active = link.getAttribute('href') === `#${id}`;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  };
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) setActive(entry.target.id);
    });
  }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });
  linkedSections.forEach((section) => sectionObserver.observe(section));
}
