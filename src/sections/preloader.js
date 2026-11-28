import { gsap } from 'gsap';

// Kanji that flash while counting: ink, dream, light, motion, create, begin
const GLYPHS = ['墨', '夢', '光', '動', '創', '始'];

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

/**
 * Counts 000 → 100 while flashing kanji, waits for fonts, then slides the
 * shoji doors apart. Resolves just as the doors open so the hero intro overlaps.
 */
export function runPreloader({ reduced, lenis, fontsReady }) {
  const el = document.querySelector('.preloader');

  const finish = () => {
    el?.remove();
    document.body.classList.remove('is-loading');
    lenis?.start();
  };

  // Play the full intro once per browser session (not when returning from a project page)
  let seen = false;
  try {
    seen = sessionStorage.getItem('mb:intro') === '1';
    sessionStorage.setItem('mb:intro', '1');
  } catch { /* storage blocked — just play it */ }

  if (!el || reduced || seen) {
    finish();
    return Promise.resolve();
  }

  lenis?.stop();

  const count = el.querySelector('.preloader__count');
  const kanji = el.querySelector('.preloader__kanji');
  const state = { v: 0 };
  let lastGlyph = -1;

  return new Promise((resolve) => {
    const tl = gsap.timeline({ onComplete: finish });

    tl.from('.preloader__center', { autoAlpha: 0, y: 20, duration: 0.6, ease: 'expo.out' })
      .to(state, {
        v: 100,
        duration: 2.5,
        ease: 'power1.inOut',   // gentle: every number and kanji stays readable
        onUpdate: () => {
          count.textContent = String(Math.round(state.v)).padStart(3, '0');
          const i = Math.min(GLYPHS.length - 1, Math.floor((state.v / 100) * GLYPHS.length));
          if (i !== lastGlyph) {
            lastGlyph = i;
            kanji.textContent = GLYPHS[i];
            gsap.fromTo(kanji, { scale: 1.18, autoAlpha: 0.3 }, { scale: 1, autoAlpha: 1, duration: 0.35, ease: 'power2.out' });
          }
        },
      }, '<')
      // Hold here until fonts are ready (max 3s) so the hero never flashes fallback fonts
      .add(() => {
        tl.pause();
        Promise.race([fontsReady, wait(3000)]).then(() => tl.resume());
      })
      .to('.preloader__center', { autoAlpha: 0, scale: 0.92, duration: 0.5, ease: 'power2.in' }, '+=0.4')   // short hold on 100
      .addLabel('open')
      .to('.shoji--left', { xPercent: -100, duration: 1.2, ease: 'expo.inOut' }, 'open')
      .to('.shoji--right', { xPercent: 100, duration: 1.2, ease: 'expo.inOut' }, 'open')
      .add(resolve, 'open+=0.5');
  });
}
