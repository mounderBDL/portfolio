import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';

/** よろしく rises in character by character; the CTA is magnetic. */
export function initContact(reduced) {
  const big = document.querySelector('.contact__big');
  if (big && !reduced) {
    const split = SplitText.create(big, { type: 'chars' });
    gsap.from([...split.chars, big.querySelector('.contact__dot')], {
      yPercent: 110,
      rotate: 6,
      duration: 1.3,
      stagger: 0.07,
      ease: 'expo.out',
      scrollTrigger: { trigger: big, start: 'top 80%' },
    });
  }

  const wrap = document.querySelector('.magnetic-wrap');
  const btn = wrap?.querySelector('.magnetic');
  if (!btn || reduced || !window.matchMedia('(hover: hover)').matches) return;

  const label = btn.querySelector('.magnetic__label');
  const opts = { duration: 0.6, ease: 'power3.out' };
  let follow = null;   // quickTo setters — rebuilt after each spring-back, which kills them

  wrap.addEventListener('pointermove', (e) => {
    if (!follow) {
      gsap.killTweensOf([btn, label]);   // stop the spring-back if it's still running
      follow = {
        bx: gsap.quickTo(btn, 'x', opts), by: gsap.quickTo(btn, 'y', opts),
        lx: gsap.quickTo(label, 'x', opts), ly: gsap.quickTo(label, 'y', opts),
      };
    }
    const r = wrap.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    follow.bx(dx * 0.35); follow.by(dy * 0.35);
    follow.lx(dx * 0.15); follow.ly(dy * 0.15);
  });
  wrap.addEventListener('pointerleave', () => {
    follow = null;
    gsap.to([btn, label], { x: 0, y: 0, duration: 1, ease: 'elastic.out(1, 0.4)', overwrite: true });
  });
}
