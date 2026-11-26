import './styles/main.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

import { initSmoothScroll } from './sections/smooth.js';
import { initNav } from './sections/nav.js';
import { runPreloader } from './sections/preloader.js';
import { initHeroMask, heroIntro } from './sections/hero.js';
import { initReveals } from './sections/reveal.js';
import { initAbout } from './sections/about.js';
import { initWork } from './sections/work.js';
import { initSkills } from './sections/skills.js';
import { initExperience } from './sections/experience.js';
import { initContact } from './sections/contact.js';

gsap.registerPlugin(ScrollTrigger, SplitText);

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
  ScrollTrigger.refresh();
});
