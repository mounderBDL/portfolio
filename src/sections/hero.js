import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';

/**
 * Cursor mask reveal: a circle that trails the pointer cuts through the top
 * layer (CSS mask driven by --x / --y / --r on .hero). The circle opens wide
 * over the name and the samurai, and a glowing ring traces its edge.
 * On touch devices the circle drifts on its own and follows your finger.
 */
export function initHeroMask(reduced) {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  const ring = hero.querySelector('.hero__ring');
  const arts = hero.querySelectorAll('.hero__art');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const vmin = () => Math.min(window.innerWidth, window.innerHeight);
  const SMALL = () => vmin() * 0.1;
  // Hover zones and how wide the mask opens over each
  const zones = [
    { el: hero.querySelector('.hero__base .hero__title'), size: () => vmin() * 0.32 },
    { el: hero.querySelector('.hero__base .hero__art'), size: () => vmin() * 0.38 },
  ];

  const client = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
  const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
  let r = 0;
  let targetR = 0;
  let hovering = false;
  let visible = true;
  let manualUntil = 0;

  if (finePointer) {
    // Subtle depth: both art layers drift together, so they stay aligned
    const driftX = gsap.quickTo(arts, 'x', { duration: 1.2, ease: 'power3.out' });
    const driftY = gsap.quickTo(arts, 'y', { duration: 1.2, ease: 'power3.out' });

    hero.addEventListener('pointermove', (e) => {
      client.x = e.clientX;
      client.y = e.clientY;
      if (!hovering) targetR = SMALL();
      if (!reduced) {
        driftX((e.clientX / window.innerWidth - 0.5) * -24);
        driftY((e.clientY / window.innerHeight - 0.5) * -14);
      }
    });
    hero.addEventListener('pointerleave', () => { targetR = 0; });
    zones.forEach(({ el, size }) => {
      if (!el) return;
      el.addEventListener('pointerenter', () => { hovering = true; targetR = size(); });
      el.addEventListener('pointerleave', () => { hovering = false; targetR = SMALL(); });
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

    hero.style.setProperty('--x', `${pos.x.toFixed(1)}px`);
    hero.style.setProperty('--y', `${pos.y.toFixed(1)}px`);
    hero.style.setProperty('--r', `${Math.max(0, r).toFixed(1)}px`);
    if (ring) ring.style.opacity = r > 4 ? '1' : '0';
  });
}

/** Name rises in while the engineer scan "boots up", then the hero parallaxes away. */
export function heroIntro(reduced) {
  if (reduced) return;

  const base = document.querySelector('.hero__base');
  const split = SplitText.create(base.querySelectorAll('.hero__title .line'), { type: 'chars' });

  gsap.timeline({ defaults: { ease: 'expo.out' } })
    .from(split.chars, { yPercent: 115, duration: 1.4, stagger: 0.035 })
    // Scan boots: revealed top → bottom behind a glowing bar, then flickers on
    .fromTo('.hero__base .hero__art',
      { clipPath: 'inset(0% 0% 100% 0%)' },
      // clearProps: once booted, drop the clip so the code window can overhang the box
      { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.8, ease: 'power2.inOut', clearProps: 'clipPath' }, 0.1)
    .fromTo('.hero__boot',
      { top: '0%', autoAlpha: 1 },
      { top: '100%', duration: 1.8, ease: 'power2.inOut' }, 0.1)
    .to('.hero__boot', { autoAlpha: 0, duration: 0.3 }, 1.9)
    .to('.hero__img--engineer', { opacity: 0.35, duration: 0.06, repeat: 5, yoyo: true, ease: 'none' }, 1.9)
    .from('.hero__label, .hero__code', { autoAlpha: 0, y: 10, duration: 0.8, stagger: 0.12 }, 2.1)
    .from(base.querySelectorAll('.hero__eyebrow, .hero__sub'), { y: 24, autoAlpha: 0, duration: 1, stagger: 0.12 }, 0.45)
    .from('.hero__scroll, .hero__hint, .hero__side', { autoAlpha: 0, duration: 1 }, 0.9);

  // Both layers move together so the mask stays aligned
  const out = { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true };
  gsap.to('.hero__inner', { yPercent: -18, autoAlpha: 0.15, ease: 'none', scrollTrigger: out });
  gsap.to('.hero__art', { yPercent: 10, ease: 'none', scrollTrigger: { ...out } });
}
