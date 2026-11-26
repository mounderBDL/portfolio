import { gsap } from 'gsap';

/** Infinite marquee rows that speed up with scroll velocity. */
export function initSkills(lenis, reduced) {
  const rows = gsap.utils.toArray('.marquee__row');
  if (!rows.length || reduced) return;

  const tweens = rows.map((row, i) => {
    const inner = row.querySelector('.marquee__inner');
    // Duplicate the items so the loop is seamless (copies hidden from screen readers)
    [...inner.children].forEach((child) => {
      const copy = child.cloneNode(true);
      copy.setAttribute('aria-hidden', 'true');
      inner.appendChild(copy);
    });
    const reverse = i % 2 === 1;
    return gsap.fromTo(inner,
      { xPercent: reverse ? -50 : 0 },
      { xPercent: reverse ? 0 : -50, duration: 40, ease: 'none', repeat: -1 });
  });

  let boost = 1;
  let speed = 1;
  lenis?.on('scroll', ({ velocity }) => {
    boost = Math.max(boost, 1 + Math.min(Math.abs(velocity) * 0.3, 7));
  });

  gsap.ticker.add(() => {
    speed += (boost - speed) * 0.12;
    boost += (1 - boost) * 0.06;   // decays back to normal speed
    tweens.forEach((t) => t.timeScale(speed));
  });
}
