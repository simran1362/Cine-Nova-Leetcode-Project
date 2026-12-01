// Header menu. On phones the navigation and the header controls (search, sign-in, language)
// sit behind the menu button. The same elements are moved between the header and the menu
// so their existing event listeners keep working.
const header = document.querySelector('.site-header');
const toggle = document.getElementById('menu-toggle');
const nav = document.getElementById('site-nav');
const actions = document.querySelector('.nav-actions');
const phone = window.matchMedia('(max-width: 680px)');

function placeActions() {
  if (phone.matches) nav.appendChild(actions);
  else nav.after(actions);
}

function setOpen(open) {
  header.classList.toggle('menu-open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

placeActions();
phone.addEventListener('change', placeActions);
toggle.addEventListener('click', () => setOpen(!header.classList.contains('menu-open')));
nav.addEventListener('click', event => { if (event.target.closest('a, #account-button')) setOpen(false); });
document.addEventListener('keydown', event => { if (event.key === 'Escape') setOpen(false); });
window.addEventListener('hashchange', () => setOpen(false));
