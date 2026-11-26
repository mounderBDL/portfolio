import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';

/**
 * Cursor mask reveal: a circle that trails the pointer cuts through the top
 * layer (CSS mask driven by --x / --y / --r). Grows when hovering the name.
 * On touch devices the circle drifts on its own and follows your finger.
 */
export function initHeroMask(reduced) {
  const hero = document.querySelector('.hero');
  const reveal = hero?.querySelector('.hero__reveal');
  if (!reveal) return;

  const titles = hero.querySelectorAll('.hero__base .hero__title');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const vmin = () => Math.min(window.innerWidth, window.innerHeight);
  const SMALL = () => vmin() * 0.1;
  const BIG = () => vmin() * 0.32;

  const client = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
  const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
  let r = 0;
  let targetR = 0;
  let hovering = false;
  let visible = true;
  let manualUntil = 0;

  if (finePointer) {
    hero.addEventListener('pointermove', (e) => {
      client.x = e.clientX;
      client.y = e.clientY;
      if (!hovering) targetR = SMALL();
    });
    hero.addEventListener('pointerleave', () => { targetR = 0; });
    titles.forEach((t) => {
      t.addEventListener('pointerenter', () => { hovering = true; targetR = BIG(); });
      t.addEventListener('pointerleave', () => { hovering = false; targetR = SMALL(); });
    });
  } else {
    const onTouch = (e) => {
      const t = e.touches[0];
      if (!t) return;
      client.x = t.clientX;
      client.y = t.clientY;
      targetR = vmin() * 0.24;
      manualUntil = performance.now() + 2500;
    };
    hero.addEventListener('touchstart', onTouch, { passive: true });
    hero.addEventListener('touchmove', onTouch, { passive: true });
    if (!reduced) targetR = vmin() * 0.24;
  }

  // Pause the loop while the hero is off-screen
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }).observe(hero);

  const follow = reduced ? 1 : 0.14;
  const grow = reduced ? 1 : 0.1;

  gsap.ticker.add((time) => {
    if (!visible) return;
    const rect = hero.getBoundingClientRect();
    let tx;
    let ty;

    if (!finePointer && !reduced && performance.now() > manualUntil) {
      // Autopilot on touch: a slow lissajous drift
      tx = rect.width / 2 + Math.cos(time * 0.6) * rect.width * 0.3;
      ty = rect.height / 2 + Math.sin(time * 0.9) * rect.height * 0.22;
    } else {
      // Client coords → hero coords (stays correct while scrolling)
      tx = client.x - rect.left;
      ty = client.y - rect.top;
    }

    pos.x += (tx - pos.x) * follow;
    pos.y += (ty - pos.y) * follow;
    r += (targetR - r) * grow;

    reveal.style.setProperty('--x', `${pos.x.toFixed(1)}px`);
    reveal.style.setProperty('--y', `${pos.y.toFixed(1)}px`);
    reveal.style.setProperty('--r', `${Math.max(0, r).toFixed(1)}px`);
  });
}

/** Letters rise in, details fade up, then the hero parallaxes away on scroll. */
export function heroIntro(reduced) {
  if (reduced) return;

  const base = document.querySelector('.hero__base');
  const split = SplitText.create(base.querySelectorAll('.hero__title .line'), { type: 'chars' });

  gsap.timeline({ defaults: { ease: 'expo.out' } })
    .from(split.chars, { yPercent: 115, duration: 1.4, stagger: 0.035 })
    .from('.hero__bgkanji', { scale: 1.25, autoAlpha: 0, duration: 2.2 }, 0)
    .from(base.querySelectorAll('.hero__eyebrow, .hero__sub'), { y: 24, autoAlpha: 0, duration: 1, stagger: 0.12 }, 0.45)
    .from('.hero__scroll, .hero__hint, .hero__side', { autoAlpha: 0, duration: 1 }, 0.9);

  // Both layers move together so the mask stays aligned
  gsap.to('.hero__inner', {
    yPercent: -18,
    autoAlpha: 0.15,
    ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
  });
}
