'use strict';
document.documentElement.classList.add('js-ready');
const menu = document.querySelector('#menu');
const nav = document.querySelector('#navigation');
const mobile = window.matchMedia('(max-width: 800px)');
if (menu && nav) {
  const label = menu.querySelector('.menu-toggle-label');
  const blocked = [document.querySelector('#main'), document.querySelector('.foot'), document.querySelector('.notice'), document.querySelector('.skip')].filter(Boolean);
  menu.hidden = false;
  nav.classList.add('nav-collapsed');
  const isOpen = () => menu.getAttribute('aria-expanded') === 'true';
  function setMenu(open) {
    const active = Boolean(open && mobile.matches);
    menu.setAttribute('aria-expanded', String(active));
    menu.setAttribute('aria-label', active ? 'Close navigation' : 'Open navigation');
    label.textContent = active ? 'Close' : 'Menu';
    nav.classList.toggle('nav-collapsed', !active);
    document.body.classList.toggle('menu-open', active);
    if (active) {
      nav.setAttribute('role', 'dialog');
      nav.setAttribute('aria-modal', 'true');
      blocked.forEach(el => { el.inert = true; });
      const first = nav.querySelector('a');
      if (first) first.focus();
    } else {
      nav.removeAttribute('role');
      nav.removeAttribute('aria-modal');
      blocked.forEach(el => { el.inert = false; });
      if (mobile.matches && nav.contains(document.activeElement)) menu.focus();
    }
  }
  menu.addEventListener('click', () => setMenu(!isOpen()));
  nav.addEventListener('click', event => {
    if (event.target === nav || event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (!isOpen()) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      setMenu(false);
      menu.focus();
    }
    if (event.key === 'Tab') {
      const focusables = [...nav.querySelectorAll('a')].filter(el => el.getClientRects().length);
      focusables.unshift(menu);
      const first = focusables[0], last = focusables.at(-1);
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault(); last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault(); first.focus();
      }
    }
  });
  mobile.addEventListener('change', () => setMenu(false));
}
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('js-motion');
  const targets = document.querySelectorAll('.band .stage-copy, .band .stage-visual');
  const initiallyVisible = new WeakSet();
  targets.forEach(el => { const r = el.getBoundingClientRect(); if (r.top < window.innerHeight && r.bottom > 0) initiallyVisible.add(el); });
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const el = entry.target;
      if (!initiallyVisible.has(el)) {
        el.classList.add('reveal-item');
        requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('is-visible')));
      }
      observer.unobserve(el);
    }
  }, { threshold: .1, rootMargin: '0px 0px -7% 0px' });
  targets.forEach(el => observer.observe(el));
}
