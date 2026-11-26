import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';

/** Paragraph lights up word by word as you scroll through it. */
export function initAbout(reduced) {
  const text = document.querySelector('.about__text');
  if (!text || reduced) return;

  const split = SplitText.create(text, { type: 'words' });

  gsap.fromTo(split.words, { opacity: 0.12 }, {
    opacity: 1,
    ease: 'none',
    stagger: 0.1,
    scrollTrigger: { trigger: text, start: 'top 80%', end: 'bottom 50%', scrub: true },
  });
}
