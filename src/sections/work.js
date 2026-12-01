import { gsap } from 'gsap';

/**
 * Pin the section and slide the cards horizontally while the page scrolls,
 * with the big kanji parallaxing inside each card — on desktop and phones.
 * Reduced motion: a plain vertical stack.
 */
export function initWork(reduced) {
  const section = document.querySelector('.work');
  const track = section?.querySelector('.work__track');
  if (!track) return;
  const bar = section.querySelector('.work__bar');

  if (reduced) {
    section.classList.add('work--stack');
    return;
  }

  const phone = window.matchMedia('(max-width: 899px)');
  const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
  // Phones scroll a bit less for the same slide, so the section doesn't feel endless
  const scrollLength = () => distance() * (phone.matches ? 0.75 : 1);

  const slide = gsap.to(track, {
    x: () => -distance(),
    ease: 'none',
    scrollTrigger: {
      trigger: section,
      start: 'top top',
      end: () => `+=${scrollLength()}`,
      pin: true,
      anticipatePin: 1,               // avoids a jump as the pin starts on touch scrolling
      scrub: 1,
      invalidateOnRefresh: true,
      onUpdate: (self) => gsap.set(bar, { scaleX: self.progress }),
    },
  });

  track.querySelectorAll('.card__kanji').forEach((kanji) => {
    gsap.fromTo(kanji, { xPercent: -25 }, {
      xPercent: 25,
      ease: 'none',
      scrollTrigger: {
        trigger: kanji.closest('.card'),
        containerAnimation: slide,
        start: 'left right',
        end: 'right left',
        scrub: true,
      },
    });
  });
}
