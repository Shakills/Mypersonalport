// Small, accessible mobile navigation. The page works without JavaScript.
document.documentElement.classList.add('js');
const menu = document.querySelector('.menu-toggle');
const links = document.querySelector('#nav-links');

function closeMenu() {
  if (!menu || !links) return;
  menu.setAttribute('aria-expanded', 'false');
  menu.setAttribute('aria-label', 'Open navigation');
  links.classList.remove('open');
}

if (menu && links) {
  menu.addEventListener('click', () => {
    if (menu.getAttribute('aria-expanded') === 'true') {
      closeMenu();
    } else {
      links.classList.add('open');
      menu.setAttribute('aria-expanded', 'true');
      menu.setAttribute('aria-label', 'Close navigation');
    }
  });
  links.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menu.focus();
    }
  });
  document.addEventListener('click', event => {
    if (!event.target.closest('.nav')) closeMenu();
  });
  window.matchMedia('(min-width: 761px)').addEventListener('change', closeMenu);
}
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
