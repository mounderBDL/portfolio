import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';

/** A block of text that lights up word by word as you scroll through it. */
export function initWordLight(el, reduced) {
  if (!el || reduced) return;
  const split = SplitText.create(el, { type: 'words' });
  gsap.fromTo(split.words, { opacity: 0.12 }, {
    opacity: 1,
    ease: 'none',
    stagger: 0.1,
    scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 50%', scrub: true },
  });
}

/** Shared reveals: section headings + anything marked [data-reveal]. */
export function initReveals(reduced) {
  if (reduced) return;

  document.querySelectorAll('.section__head').forEach((head) => {
    const num = head.querySelector('.section__num');
    const title = head.querySelector('.section__title');
    const jp = head.querySelector('.section__jp');
    const split = SplitText.create(title, { type: 'words, chars' });   // words keep each word on one line

    gsap.timeline({ scrollTrigger: { trigger: head, start: 'top 85%' } })
      .from(num, { rotate: -90, scale: 0.4, autoAlpha: 0, duration: 1.1, ease: 'expo.out' })
      .from(split.chars, { yPercent: 110, duration: 1, stagger: 0.03, ease: 'expo.out' }, '<0.1')
      .from(jp, { autoAlpha: 0, x: 24, duration: 0.8, ease: 'power2.out' }, '<0.3');
  });

  gsap.utils.toArray('[data-reveal]').forEach((el) => {
    gsap.from(el, {
      y: 50,
      autoAlpha: 0,
      duration: 1.1,
      ease: 'expo.out',
      scrollTrigger: { trigger: el, start: 'top 88%' },
    });
  });
}
