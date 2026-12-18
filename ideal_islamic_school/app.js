'use strict';
const menu = document.querySelector('#menu');
const nav = document.querySelector('#navigation');
if (menu && nav) {
  menu.hidden = false;
  nav.classList.add('nav-collapsed');
  function setMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('nav-collapsed', !open);
  }
  menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      if (menu.getClientRects().length) menu.focus();
    }
  });
}

