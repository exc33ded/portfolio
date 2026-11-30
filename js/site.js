// Subfigure switches: (a)(b)(c) pick which screenshot a figure shows.
document.querySelectorAll('[data-shots]').forEach(fig => {
  const imgs = fig.querySelectorAll('.frame img');
  const btns = fig.querySelectorAll('.subs button');
  btns.forEach((b, i) => b.addEventListener('click', () => {
    imgs.forEach((img, j) => { img.hidden = j !== i; });
    btns.forEach((x, j) => x.setAttribute('aria-pressed', String(j === i)));
  }));
});

// Theme: follows the system until the visitor picks one; the pick is remembered.
const themeBtn = document.querySelector('.theme');
const isDark = () => (document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')) === 'dark';
const labelTheme = () => themeBtn.setAttribute('aria-label', isDark() ? 'Switch to light theme' : 'Switch to dark theme');
labelTheme();
themeBtn.addEventListener('click', () => {
  const next = isDark() ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem('theme', next); } catch (e) {}
  labelTheme();
});
