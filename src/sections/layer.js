import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * "Layer" effect, shared by the home page and project pages.
 *
 *   <div class="layer">
 *     <section class="layer__under">…</section>   sticks, then sinks back
 *     <section class="layer__over">…</section>    rounded sheet sliding over it
 *   </div>
 *
 * The under-section is CSS-sticky (smooth, handled by the browser). --stick
 * makes it stick once its bottom reaches the bottom of the screen, whatever
 * its height. It's released when the wrapper ends.
 */
export function initLayers(reduced) {
  gsap.utils.toArray('.layer').forEach((wrap) => {
    const under = wrap.querySelector('.layer__under');
    const over = wrap.querySelector('.layer__over');
    if (!under || !over) return;

    const setStick = () =>
      under.style.setProperty('--stick', `${Math.min(0, window.innerHeight - under.offsetHeight)}px`);
    setStick();
    ScrollTrigger.addEventListener('refreshInit', setStick);

    if (reduced) return;
    const dim = document.createElement('div');
    dim.className = 'layer__dim';
    dim.setAttribute('aria-hidden', 'true');
    under.appendChild(dim);

    gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: over, start: 'top bottom', end: 'top top', scrub: 0.4 },
    })
      .fromTo(under, { scale: 1 }, { scale: 0.92 }, 0)
      .fromTo(dim, { opacity: 0 }, { opacity: 0.55 }, 0);
  });
}
