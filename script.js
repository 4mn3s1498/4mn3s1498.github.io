const toggle = document.querySelector('.theme-toggle');
const savedTheme = localStorage.getItem('theme');

if (savedTheme === 'dark') setTheme(true);

toggle.addEventListener('click', () => {
  setTheme(!document.body.classList.contains('dark'));
});

function setTheme(isDark) {
  document.body.classList.toggle('dark', isDark);
  toggle.setAttribute('aria-pressed', String(isDark));
  toggle.setAttribute('aria-label', isDark ? 'Attiva tema chiaro' : 'Attiva tema scuro');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
}
