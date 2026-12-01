import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

import { initSmoothScroll } from './sections/smooth.js';
import { initNav, initNavTheme } from './sections/nav.js';
import { initLayers } from './sections/layer.js';
import { runPreloader } from './sections/preloader.js';
import { initHeroMask, heroIntro } from './sections/hero.js';
import { initReveals } from './sections/reveal.js';
import { initAbout } from './sections/about.js';
import { initWork } from './sections/work.js';
import { initSkills } from './sections/skills.js';
import { initExperience } from './sections/experience.js';
import { initContact } from './sections/contact.js';

gsap.registerPlugin(ScrollTrigger, SplitText);
// Phones: the address bar showing/hiding changes the screen height — don't
// recalculate every pin for that (it makes pinned sections jump)
ScrollTrigger.config({ ignoreMobileResize: true });

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.toggle('reduced', reduced);

// Always start at the top so the intro plays from the hero
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
window.scrollTo(0, 0);

const lenis = initSmoothScroll(reduced);
initNav(lenis);
initHeroMask(reduced);

const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();

runPreloader({ reduced, lenis, fontsReady }).then(() => {
  heroIntro(reduced);
  initReveals(reduced);
  initAbout(reduced);
  initWork(reduced);
  initSkills(lenis, reduced);
  initExperience(reduced);
  initContact(reduced);
  initLayers(reduced);
  initNavTheme();
  ScrollTrigger.refresh();
  restorePosition();
});

/**
 * Coming back from a project page:
 *  - "/#work" links land on that section
 *  - the browser Back button returns to where you were
 */
function restorePosition() {
  const jump = (target) => {
    if (lenis) lenis.scrollTo(target, { immediate: true, force: true });
    else if (typeof target === 'number') window.scrollTo(0, target);
    else target.scrollIntoView();
  };

  const navEntry = performance.getEntriesByType('navigation')[0];
  let saved = null;
  try { saved = sessionStorage.getItem('mb:scroll'); } catch { /* ignore */ }

  const hashTarget = location.hash && document.querySelector(location.hash);
  if (hashTarget) jump(hashTarget);
  else if (navEntry?.type === 'back_forward' && saved) jump(Number(saved));
}

window.addEventListener('pagehide', () => {
  try { sessionStorage.setItem('mb:scroll', String(window.scrollY)); } catch { /* ignore */ }
});
