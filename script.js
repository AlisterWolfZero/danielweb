/* =========================================================
   Año dinámico en footer
   ========================================================= */
const currentYear = document.getElementById('currentYear');
if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

/* =========================================================
   Header con efecto al hacer scroll
   ========================================================= */
const siteHeader = document.getElementById('siteHeader');

const updateHeader = () => {
  if (!siteHeader) return;
  siteHeader.classList.toggle('scrolled', window.scrollY > 20);
};

updateHeader();
window.addEventListener('scroll', updateHeader);

/* =========================================================
   Menú móvil
   ========================================================= */
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('active');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

/* =========================================================
   Animaciones sutiles al entrar en pantalla
   ========================================================= */
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

revealElements.forEach((element) => revealObserver.observe(element));

/* =========================================================
   Acordeón de tratamientos
   ========================================================= */
const accordionItems = document.querySelectorAll('.accordion-item');

accordionItems.forEach((item) => {
  const button = item.querySelector('.accordion-button');

  if (!button) return;

  button.addEventListener('click', () => {
    const isActive = item.classList.contains('active');

    accordionItems.forEach((otherItem) => {
      otherItem.classList.remove('active');
      const otherButton = otherItem.querySelector('.accordion-button');
      if (otherButton) otherButton.setAttribute('aria-expanded', 'false');
    });

    if (!isActive) {
      item.classList.add('active');
      button.setAttribute('aria-expanded', 'true');
    }
  });
});
