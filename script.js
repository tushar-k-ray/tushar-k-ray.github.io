const menu = document.querySelector('#menu');
const links = document.querySelector('#links');
const year = document.querySelector('#year');

function setMenuOpen(open) {
  if (!menu || !links) return;
  links.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.textContent = open ? '×' : '☰';
}

if (menu && links) {
  menu.addEventListener('click', () => {
    setMenuOpen(!links.classList.contains('open'));
  });

  links.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && links.classList.contains('open')) {
      setMenuOpen(false);
      menu.focus();
    }
  });

  document.addEventListener('click', (event) => {
    if (
      links.classList.contains('open') &&
      !links.contains(event.target) &&
      !menu.contains(event.target)
    ) {
      setMenuOpen(false);
    }
  });
}

if (year) {
  year.textContent = String(new Date().getFullYear());
}
