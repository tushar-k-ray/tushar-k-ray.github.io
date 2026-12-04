const menu = document.querySelector('#menu');
const links = document.querySelector('#links');
const themeToggle = document.querySelector('#theme-toggle');
const year = document.querySelector('#year');
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project');
const copyEmailBtn = document.querySelector('#copy-email');
const copyFeedback = document.querySelector('#copy-feedback');
const resumeModal = document.querySelector('#resume-modal');
const openResumeBtns = document.querySelectorAll('[data-open-resume]');
const closeResumeBtn = document.querySelector('#close-resume');
const printResumeBtn = document.querySelector('#print-resume');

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

  links.querySelectorAll('a, button').forEach((item) => {
    item.addEventListener('click', () => setMenuOpen(false));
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

if (filterButtons.length && projectCards.length) {
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');

      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', String(active));
      });

      projectCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        const show = filter === 'all' || category === filter;
        card.hidden = !show;
      });
    });
  });
}

if (copyEmailBtn && copyFeedback) {
  let resetTimer = null;

  copyEmailBtn.addEventListener('click', async () => {
    const email = copyEmailBtn.getAttribute('data-email') || '';
    if (!email) return;

    let copied = false;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(email);
        copied = true;
      } catch (e) {}
    }

    if (!copied) {
      const textarea = document.createElement('textarea');
      textarea.value = email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        copied = document.execCommand('copy');
      } catch (e) {}
      document.body.removeChild(textarea);
    }

    copyFeedback.textContent = copied ? 'Copied to clipboard!' : email;
    if (resetTimer) clearTimeout(resetTimer);
    resetTimer = setTimeout(() => {
      copyFeedback.textContent = '';
    }, 2500);
  });
}

if (resumeModal) {
  openResumeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (typeof resumeModal.showModal === 'function') {
        resumeModal.showModal();
      } else {
        resumeModal.setAttribute('open', '');
      }
    });
  });

  if (closeResumeBtn) {
    closeResumeBtn.addEventListener('click', () => {
      if (typeof resumeModal.close === 'function') {
        resumeModal.close();
      } else {
        resumeModal.removeAttribute('open');
      }
    });
  }

  resumeModal.addEventListener('click', (event) => {
    if (event.target === resumeModal) {
      if (typeof resumeModal.close === 'function') {
        resumeModal.close();
      } else {
        resumeModal.removeAttribute('open');
      }
    }
  });

  if (printResumeBtn) {
    printResumeBtn.addEventListener('click', () => {
      window.print();
    });
  }
}

if (year) {
  year.textContent = String(new Date().getFullYear());
}
