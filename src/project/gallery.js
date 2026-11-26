import { gsap } from 'gsap';

/**
 * Horizontal swipe gallery.
 *  - touch / trackpad: native scrolling with scroll-snap
 *  - mouse: click-and-drag (a drag never opens the lightbox)
 *  - arrows, ← → keys when focused, counter + progress bar
 */
export function initGallery(reduced) {
  const root = document.querySelector('[data-gallery]');
  if (!root) return;

  const track = root.querySelector('.gallery__track');
  const slides = [...track.querySelectorAll('.shot')];
  const countEl = root.querySelector('.gallery__count b');
  const bar = root.querySelector('.gallery__bar span');
  const [prevBtn, nextBtn] = root.querySelectorAll('.gallery__btn');
  const pad = (n) => String(n).padStart(2, '0');
  const behavior = reduced ? 'auto' : 'smooth';

  const maxScroll = () => track.scrollWidth - track.clientWidth;
  const slideLeft = (i) => Math.min(slides[i].offsetLeft - parseFloat(getComputedStyle(track).paddingLeft), maxScroll());

  /** Index of the slide closest to the current scroll position */
  const nearest = () => {
    if (track.scrollLeft >= maxScroll() - 2) return slides.length - 1;
    let best = 0;
    slides.forEach((_, i) => {
      if (Math.abs(slideLeft(i) - track.scrollLeft) < Math.abs(slideLeft(best) - track.scrollLeft)) best = i;
    });
    return best;
  };

  const update = () => {
    const max = maxScroll();
    const ratio = max > 0 ? track.scrollLeft / max : 1;
    countEl.textContent = pad(nearest() + 1);
    bar.style.transform = `scaleX(${1 / slides.length + ratio * (1 - 1 / slides.length)})`;
    prevBtn.disabled = track.scrollLeft <= 2;
    nextBtn.disabled = track.scrollLeft >= max - 2;
  };

  const goTo = (i) => {
    const target = Math.max(0, Math.min(slides.length - 1, i));
    track.scrollTo({ left: slideLeft(target), behavior });
  };

  prevBtn.addEventListener('click', () => goTo(nearest() - 1));
  nextBtn.addEventListener('click', () => goTo(nearest() + 1));
  track.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); goTo(nearest() + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(nearest() - 1); }
  });
  track.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();

  /* ── Mouse drag ── */
  let down = false;
  let dragged = false;
  let startX = 0;
  let startLeft = 0;
  let startIndex = 0;

  track.addEventListener('dragstart', (e) => e.preventDefault());
  track.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    down = true;
    dragged = false;
    startX = e.clientX;
    startLeft = track.scrollLeft;
    startIndex = nearest();
  });
  window.addEventListener('pointermove', (e) => {
    if (!down) return;
    const dx = e.clientX - startX;
    if (!dragged && Math.abs(dx) > 6) {
      dragged = true;
      track.classList.add('is-dragging');      // snapping off while dragging
    }
    if (dragged) track.scrollLeft = startLeft - dx;
  });
  window.addEventListener('pointerup', (e) => {
    if (!down) return;
    down = false;
    if (!dragged) return;

    // A short flick still moves one slide in the drag direction
    const dx = e.clientX - startX;
    let target = nearest();
    if (target === startIndex && Math.abs(dx) > 50) target += dx < 0 ? 1 : -1;
    goTo(target);

    // Turn snapping back on once the glide has settled (no jump)
    const settle = () => track.classList.remove('is-dragging');
    if ('onscrollend' in window) track.addEventListener('scrollend', settle, { once: true });
    else setTimeout(settle, 600);
  });
  // A drag must not count as a click on a screenshot (which opens the lightbox)
  track.addEventListener('click', (e) => {
    if (dragged) { e.stopPropagation(); e.preventDefault(); dragged = false; }
  }, true);

  /* ── Entrance: slides glide in from the right ── */
  if (!reduced) {
    gsap.from(slides, {
      x: 140,
      autoAlpha: 0,
      duration: 1.3,
      stagger: 0.08,
      ease: 'expo.out',
      scrollTrigger: { trigger: root, start: 'top 80%' },
    });
  }
}
