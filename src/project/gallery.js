import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const DEG = Math.PI / 180;
const clamp = gsap.utils.clamp;

/**
 * 3D fly-to gallery (any number of pictures).
 *
 * The pictures stand on an arc around the viewer: picture i is placed with
 *   rotateY(-angle_i) translateZ(-R)
 * so it faces the centre. The "camera" is the scene's transform:
 *   translateZ(zoom * R) rotateY(phi)
 *  - phi turns the arc (which picture is in front)
 *  - zoom 0 = overview, 1 = flown in (the front picture lands on the screen
 *    plane at full size), negative = further away (entrance)
 * Flying to a picture = tweening phi to its angle and zoom to 1 together.
 */
export function initGallery(reduced, lenis) {
  const root = document.querySelector('[data-gallery]');
  if (!root) return;

  const stage = root.querySelector('.gallery__stage');
  const scene = root.querySelector('.gallery__scene');
  const items = [...scene.querySelectorAll('.g-item')];
  const n = items.length;
  if (!n) return;

  const captionEl = root.querySelector('.gallery__caption');
  const countEl = root.querySelector('.gallery__count b');
  const [prevBtn, nextBtn] = root.querySelectorAll('.gallery__btn');
  const pad = (v) => String(v).padStart(2, '0');

  const state = { phi: 0, zoom: 0 };
  let angles = [];
  let R = 1000;       // arc radius
  let P = 1000;       // perspective
  let current = 0;
  let focused = false;
  let tween = null;

  /* ── Layout: angles from each picture's width, so wide and tall shots never overlap ── */
  function layout() {
    const widths = items.map((el) => el.offsetWidth);
    const maxW = Math.max(...widths);
    P = Math.max(700, maxW * 1.25);
    R = P * 1.3;
    stage.style.perspective = `${P}px`;

    const gap = maxW * 0.12;
    angles = [0];
    for (let i = 1; i < n; i++) angles[i] = angles[i - 1] + (widths[i - 1] / 2 + gap + widths[i] / 2) / R;
    items.forEach((el, i) => { el.style.transform = `rotateY(${-angles[i]}rad) translateZ(${-R}px)`; });

    if (!tween?.isActive()) state.phi = angles[current];
    render();
  }

  /* ── Draw the camera; pictures far round the arc fade out (and never pass the camera).
        Only pictures whose fade actually changed are touched, to keep frames cheap. ── */
  const shown = items.map(() => -1);
  function render() {
    scene.style.transform = `translateZ(${state.zoom * R}px) rotateY(${state.phi}rad)`;
    const limit = (100 - 45 * clamp(0, 1, state.zoom)) * DEG;
    items.forEach((el, i) => {
      const o = Math.round(clamp(0, 1, (limit - Math.abs(angles[i] - state.phi)) / (15 * DEG)) * 20) / 20;
      if (o === shown[i]) return;
      if ((o > 0) !== (shown[i] > 0)) el.style.visibility = o > 0 ? 'visible' : 'hidden';
      el.style.opacity = o;
      shown[i] = o;
    });
  }

  const nearest = () => {
    let best = 0;
    angles.forEach((a, i) => { if (Math.abs(a - state.phi) < Math.abs(angles[best] - state.phi)) best = i; });
    return best;
  };

  function setCurrent(i) {
    current = i;
    countEl.textContent = pad(i + 1);
    captionEl.textContent = items[i].dataset.caption || '';
    prevBtn.disabled = i === 0;
    nextBtn.disabled = i === n - 1;
    items.forEach((el, j) => el.classList.toggle('is-current', j === i));
  }

  function animateTo(phi, zoom, duration) {
    tween?.kill();
    tween = gsap.to(state, { phi, zoom, duration: reduced ? 0 : duration, ease: 'power3.inOut', onUpdate: render });
  }

  /* ── Camera moves ── */
  function browse(i) {
    const target = clamp(0, n - 1, i);
    setCurrent(target);
    animateTo(angles[target], focused ? 1 : 0, focused ? 0.9 : 0.8);
  }

  function bringIntoView() {
    const r = stage.getBoundingClientRect();
    if (r.top >= 0 && r.bottom <= window.innerHeight) return;
    const offset = -(window.innerHeight - r.height) / 2;
    if (lenis) lenis.scrollTo(stage, { offset, duration: 1 });
    else window.scrollBy({ top: r.top + offset, behavior: reduced ? 'auto' : 'smooth' });
  }

  function focusOn(i) {
    focused = true;
    root.classList.add('is-focused');
    setCurrent(i);
    bringIntoView();
    animateTo(angles[i], 1, 1.1);
  }

  function zoomOut() {
    focused = false;
    root.classList.remove('is-focused');
    animateTo(angles[current], 0, 0.9);
  }

  /* ── Click: fly to a picture · click it again (or the empty space) to fly back ── */
  let moved = false;
  stage.addEventListener('click', (e) => {
    if (moved) { moved = false; return; }   // that was a drag, not a click
    const el = e.target.closest('.g-item');
    if (!el) { if (focused) zoomOut(); return; }
    const i = items.indexOf(el);
    if (focused && i === current) zoomOut();
    else focusOn(i);
  });

  prevBtn.addEventListener('click', () => browse(current - 1));
  nextBtn.addEventListener('click', () => browse(current + 1));
  root.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); browse(current + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); browse(current - 1); }
    if (e.key === 'Escape' && focused) zoomOut();
  });

  /* ── Drag / swipe: turns the arc (overview) or flies to the next picture (zoomed in) ── */
  let drag = null;
  stage.addEventListener('dragstart', (e) => e.preventDefault());
  stage.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    drag = { x: e.clientX, y: e.clientY, phi: state.phi };
    moved = false;
  });
  window.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (!moved) {
      if (Math.abs(dx) < 6) return;
      if (Math.abs(e.clientY - drag.y) > Math.abs(dx)) { drag = null; return; }   // vertical: let the page scroll
      moved = true;
      stage.classList.add('is-dragging');
      tween?.kill();
    }
    if (focused) return;                     // zoomed in: the swipe is judged on release
    const scale = P / (P + R * (1 - state.zoom));   // on-screen size of the front picture
    state.phi = clamp(angles[0] - 0.15, angles[n - 1] + 0.15, drag.phi - dx / (scale * R));
    render();
    setCurrent(nearest());
  });
  const release = (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    drag = null;
    if (!moved) return;
    stage.classList.remove('is-dragging');
    if (focused) {
      if (Math.abs(dx) > 50) browse(current + (dx < 0 ? 1 : -1));
      else browse(current);
    } else {
      browse(nearest());
    }
  };
  window.addEventListener('pointerup', release);
  window.addEventListener('pointercancel', release);

  /* ── Init ── */
  layout();
  setCurrent(0);
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(layout, 150);
  });

  // Entrance: the scene flies in from far away when the gallery scrolls into view
  if (!reduced) {
    state.zoom = -0.8;
    render();
    gsap.set(stage, { autoAlpha: 0 });
    ScrollTrigger.create({
      trigger: root,
      start: 'top 75%',
      once: true,
      onEnter: () => {
        gsap.to(stage, { autoAlpha: 1, duration: 0.8 });
        animateTo(angles[current], 0, 1.6);
      },
    });
  }
}
