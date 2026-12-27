/* main.js — Global UI interactions */
(function () {
  /* ── Mobile nav toggle ── */
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobile-nav');

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      mobileNav.classList.toggle('open');
      const spans = hamburger.querySelectorAll('span');
      const isOpen = mobileNav.classList.contains('open');
      hamburger.setAttribute('aria-expanded', isOpen);
      if (isOpen) {
        spans[0].style.transform = 'rotate(45deg) translate(5px,5px)';
        spans[1].style.opacity   = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px,-5px)';
      } else {
        spans[0].style.transform = '';
        spans[1].style.opacity   = '';
        spans[2].style.transform = '';
      }
    });
  }

  /* ── Active nav link ── */
  const path  = window.location.pathname;
  const links = document.querySelectorAll('.nav-link');
  links.forEach(link => {
    const href = link.getAttribute('href');
    if (href && path === href) link.classList.add('active');
    else if (href && href !== '/' && path.startsWith(href)) link.classList.add('active');
  });
})();

/* Conserva el texto alternativo si el servidor de imágenes falla. */
document.querySelectorAll('main img[src]').forEach(img => {
  function ready() {
    img.classList.remove('loading-image');
    if (img.naturalWidth) return;
    if (img.hasAttribute('srcset')) {
      img.removeAttribute('srcset');
      return;
    }
    const label = document.createElement('span');
    label.className = 'image-error';
    label.textContent = img.alt ? 'Imagen no disponible · ' + img.alt : 'Imagen no disponible';
    img.hidden = true;
    img.after(label);
  }
  img.addEventListener('load', ready);
  img.addEventListener('error', ready);
  if (img.complete) ready();
  else img.classList.add('loading-image');
});
