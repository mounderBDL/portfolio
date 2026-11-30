import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Nav text colour follows the section under it. Sections declare their
 * background with data-theme="light" | "dark"; with none active, the nav
 * inherits the page's own text colour. The line checked is the nav's
 * middle (44px). Later sections win, so a layered sheet beats what it covers.
 */
export function initNavTheme() {
  const nav = document.querySelector('.nav');
  const zones = [];
  const update = () => {
    const active = [...zones].reverse().find((z) => z.st.isActive);
    nav.classList.toggle('nav--on-dark', active?.theme === 'dark');
    nav.classList.toggle('nav--on-light', active?.theme === 'light');
  };
  gsap.utils.toArray('[data-theme]').forEach((el) => {
    zones.push({
      theme: el.dataset.theme,
      st: ScrollTrigger.create({ trigger: el, start: 'top 44px', end: 'bottom 44px', onToggle: update }),
    });
  });
  update();
  ScrollTrigger.addEventListener('refresh', update);
}

/** Phone menu: the toggle opens a full-screen list of the sections. */
function initMenu(nav, lenis) {
  const toggle = nav.querySelector('.nav__toggle');
  const menu = document.getElementById('menu');
  if (!toggle || !menu) return;

  let open = false;
  const set = (v) => {
    if (open === v) return;
    open = v;
    menu.classList.toggle('is-open', v);
    nav.classList.toggle('nav--menu-open', v);
    menu.inert = !v;
    toggle.setAttribute('aria-expanded', String(v));
    toggle.setAttribute('aria-label', v ? 'Close menu' : 'Open menu');
    if (v) { lenis?.stop(); menu.querySelector('a')?.focus({ preventScroll: true }); }
    else lenis?.start();
  };

  toggle.addEventListener('click', () => {
    const wasOpen = open;
    set(!open);
    if (wasOpen) toggle.focus();
  });
  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => set(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && open) { set(false); toggle.focus(); }
  });
  // Close it if the screen grows past phone size (rotation, resize)
  window.matchMedia('(min-width: 701px)').addEventListener('change', (e) => { if (e.matches) set(false); });
}

export function initNav(lenis) {
  const nav = document.querySelector('.nav');

  // Hide on scroll down, show on scroll up
  ScrollTrigger.create({
    start: 'top -80',
    end: 'max',
    onUpdate: (self) => nav.classList.toggle('is-hidden', self.direction === 1),
    onLeaveBack: () => nav.classList.remove('is-hidden'),
  });

  initMenu(nav, lenis);

  // Smooth anchor links
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href');
      if (id === '#') return;
      const target = id === '#top' ? 0 : document.querySelector(id);
      if (target === null) return;
      e.preventDefault();
      if (lenis) {
        lenis.scrollTo(target, { duration: 1.6 });
      } else if (target === 0) {
        window.scrollTo({ top: 0 });
      } else {
        target.scrollIntoView();
      }
    });
  });
}
