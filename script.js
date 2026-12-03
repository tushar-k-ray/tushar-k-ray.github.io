const menu = document.querySelector('#menu');
const links = document.querySelector('#links');
const themeToggle = document.querySelector('#theme-toggle');
const year = document.querySelector('#year');

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  if (!themeToggle) return;
  const isDark = theme === 'dark';
  themeToggle.textContent = isDark ? '☀' : '☾';
  themeToggle.setAttribute(
    'aria-label',
    isDark ? 'Switch to light theme' : 'Switch to dark theme'
  );
  themeToggle.setAttribute('aria-pressed', String(isDark));
}

if (themeToggle) {
  const initialTheme =
    document.documentElement.getAttribute('data-theme') || 'light';
  applyTheme(initialTheme);

  themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
    applyTheme(nextTheme);
    try {
      localStorage.setItem('theme', nextTheme);
    } catch (e) {}
  });
}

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
