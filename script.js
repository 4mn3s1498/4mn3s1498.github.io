const themeToggle = document.querySelector('.theme-toggle');
const themeColor = document.querySelector('meta[name="theme-color"]');

function readTheme() {
  try {
    return localStorage.getItem('theme');
  } catch {
    return null;
  }
}

function applyTheme(isDark, persist = true) {
  document.body.classList.toggle('dark', isDark);
  themeToggle.setAttribute('aria-pressed', String(isDark));
  themeToggle.setAttribute('aria-label', isDark ? 'Attiva tema chiaro' : 'Attiva tema scuro');
  themeColor?.setAttribute('content', isDark ? '#16121f' : '#fcfbff');

  if (persist) {
    try {
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    } catch {
      // Il tema resta utilizzabile anche senza accesso a localStorage.
    }
  }
}

if (themeToggle) {
  applyTheme(readTheme() === 'dark', false);
  themeToggle.addEventListener('click', () => {
    applyTheme(!document.body.classList.contains('dark'));
  });
}

document.querySelectorAll('.treat-button').forEach((button) => {
  const caption = button.querySelector('.treat-caption');
  const technology = button.querySelector('.treat-tech');

  button.addEventListener('click', () => {
    const isCode = button.classList.toggle('is-code');
    const foodName = button.dataset.food;
    const codeName = button.dataset.code;
    button.setAttribute('aria-pressed', String(isCode));
    button.setAttribute('aria-label', isCode
      ? `Ripristina ${foodName.toLowerCase()}`
      : `Trasforma ${foodName.toLowerCase()} in ${codeName}`);
    caption.textContent = isCode ? codeName : '';
    technology.textContent = isCode ? button.dataset.technology : '';
  });
});

const emailAddress = 'ele24980@gmail.com';
const actionToast = document.querySelector('#action-toast');
const toastMessage = actionToast?.querySelector('[data-toast-message]');
const toastCopyButton = actionToast?.querySelector('.toast-copy');
let toastTimer;

function showMailToast(message, allowCopy = true) {
  if (!actionToast || !toastMessage || !toastCopyButton) return;
  toastMessage.textContent = message;
  toastCopyButton.hidden = !allowCopy;
  actionToast.hidden = false;
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    actionToast.hidden = true;
  }, 7000);
}

async function copyEmailAddress() {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(emailAddress);
    } else {
      throw new Error('Clipboard API non disponibile');
    }
    showMailToast('Indirizzo copiato: ' + emailAddress, false);
  } catch {
    const copyField = document.createElement('textarea');
    copyField.value = emailAddress;
    copyField.setAttribute('readonly', '');
    copyField.style.position = 'fixed';
    copyField.style.opacity = '0';
    document.body.append(copyField);
    copyField.select();
    const copied = document.execCommand?.('copy') ?? false;
    copyField.remove();
    showMailToast(copied ? 'Indirizzo copiato: ' + emailAddress : 'Puoi scrivermi a ' + emailAddress, false);
  }
}

document.querySelectorAll('a[href^="mailto:"]').forEach((link) => {
  link.addEventListener('click', () => {
    showMailToast('Se non si apre il programma di posta, copia qui il mio indirizzo:', true);
  });
});

toastCopyButton?.addEventListener('click', copyEmailAddress);

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealItems = document.querySelectorAll('.reveal');

if (!prefersReducedMotion && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('js');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

const navLinks = [...document.querySelectorAll('.main-nav a[href^="#"]')];
const navSections = navLinks
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

function setActiveSection(sectionId) {
  navLinks.forEach((link) => {
    if (link.getAttribute('href') === `#${sectionId}`) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

if ('IntersectionObserver' in window && navSections.length) {
  const sectionObserver = new IntersectionObserver((entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => Math.abs(a.boundingClientRect.top) - Math.abs(b.boundingClientRect.top));
    if (visible[0]) setActiveSection(visible[0].target.id);
  }, { rootMargin: '-18% 0px -68% 0px', threshold: 0 });

  navSections.forEach((section) => sectionObserver.observe(section));
  setActiveSection(navSections[0].id);
}
