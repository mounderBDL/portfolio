/** Fullscreen image viewer for the project gallery: click, arrows, Esc, swipe. */
export function initLightbox(lenis) {
  const box = document.querySelector('.lightbox');
  const triggers = [...document.querySelectorAll('.shot__open')];
  if (!box || !triggers.length) return;

  const stage = box.querySelector('.lightbox__stage');
  const count = box.querySelector('.lightbox__count');
  let current = 0;
  let lastFocus = null;

  const render = () => {
    const src = triggers[current];
    const img = src.querySelector('img');
    stage.innerHTML = '';
    if (img) {
      const big = new Image();
      big.src = img.dataset.full || img.currentSrc || img.src;
      big.alt = img.alt;
      stage.appendChild(big);
    } else {
      stage.appendChild(src.firstElementChild.cloneNode(true));   // placeholder
    }
    count.textContent = `${current + 1} / ${triggers.length}`;
  };

  const open = (i) => {
    current = i;
    lastFocus = document.activeElement;
    render();
    box.hidden = false;
    lenis?.stop();
    document.documentElement.style.overflow = 'hidden';
    box.querySelector('.lightbox__close').focus();
  };
  const close = () => {
    box.hidden = true;
    stage.innerHTML = '';
    lenis?.start();
    document.documentElement.style.overflow = '';
    lastFocus?.focus();
  };
  const go = (step) => {
    current = (current + step + triggers.length) % triggers.length;
    render();
  };

  triggers.forEach((t, i) => t.addEventListener('click', () => open(i)));
  box.querySelector('.lightbox__close').addEventListener('click', close);
  box.querySelector('.lightbox__prev').addEventListener('click', () => go(-1));
  box.querySelector('.lightbox__next').addEventListener('click', () => go(1));
  box.addEventListener('click', (e) => { if (e.target === box) close(); });

  document.addEventListener('keydown', (e) => {
    if (box.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowRight') go(1);
    if (e.key === 'ArrowLeft') go(-1);
  });

  let startX = 0;
  box.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
  }, { passive: true });
}
