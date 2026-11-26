import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

import { initSmoothScroll } from './sections/smooth.js';
import { initNav } from './sections/nav.js';
import { initReveals, initWordLight } from './sections/reveal.js';
import { initLightbox } from './project/lightbox.js';
import { initGallery } from './project/gallery.js';

gsap.registerPlugin(ScrollTrigger, SplitText);

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const lenis = initSmoothScroll(reduced);
initNav(lenis);
initLightbox(lenis);

// Light nav text while it sits over the dark hero, dark text after
ScrollTrigger.create({
  trigger: '.p-hero',
  start: 'top top',
  end: 'bottom top+=80',
  toggleClass: { targets: '.nav', className: 'nav--light' },
});

const fontsReady =document.fonts ? document.fonts.ready : Promise.resolve();

fontsReady.then(() => {
  initReveals(reduced);
  initGallery(reduced);
  document.querySelectorAll('.p-overview__text p').forEach((p) => initWordLight(p, reduced));

  if (!reduced) {
    // Hero text: title rises letter by letter, details follow
    const split = SplitText.create('.p-hero__title', { type: 'chars' });
    gsap.timeline({ defaults: { ease: 'expo.out' } })
      .from(split.chars, { yPercent: 115, duration: 1.3, stagger: 0.04 })
      .from('.p-back, .p-hero__num, .p-hero__tagline, .p-hero__scroll', { y: 20, autoAlpha: 0, duration: 1, stagger: 0.08 }, 0.2);

    // Hero card reacts to scroll (both directions): the card eases back, the
    // image inside drifts down, zooms in and darkens, the text lifts away faster
    gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: '.p-hero', start: 'top top', end: 'bottom top', scrub: true },
    })
      .to('.p-hero__card', { scale: 0.94, transformOrigin: '50% 100%' }, 0)
      .fromTo('.p-hero__media', { yPercent: 0, scale: 1.04 }, { yPercent: 22, scale: 1.2 }, 0)
      .to('.p-hero__shade', { '--dim': 0.6 }, 0)
      .to('.p-hero__content', { yPercent: -35, autoAlpha: 0 }, 0);

    // Meta + links come up under the hero
    gsap.from('.p-meta > div, .p-links', {
      y: 30,
      autoAlpha: 0,
      duration: 1,
      stagger: 0.06,
      ease: 'expo.out',
      scrollTrigger: { trigger: '.p-info', start: 'top 90%' },
    });
  }

  ScrollTrigger.refresh();
});
