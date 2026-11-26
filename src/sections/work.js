import { gsap } from 'gsap';

/**
 * Desktop: pin the section and slide the cards horizontally, with the big
 * kanji parallaxing inside each card. Mobile / reduced motion: vertical stack.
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

  const mm = gsap.matchMedia();

  mm.add('(min-width: 900px)', () => {
    const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);

    const slide = gsap.to(track, {
      x: () => -distance(),
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: () => `+=${distance()}`,
        pin: true,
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
  });

  mm.add('(max-width: 899px)', () => {
    section.classList.add('work--stack');
    track.querySelectorAll('.card').forEach((card) => {
      gsap.from(card, {
        y: 60,
        autoAlpha: 0,
        duration: 1.1,
        ease: 'expo.out',
        scrollTrigger: { trigger: card, start: 'top 88%' },
      });
    });
    return () => section.classList.remove('work--stack');
  });
}
