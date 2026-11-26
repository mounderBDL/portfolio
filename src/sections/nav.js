import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function initNav(lenis) {
  const nav = document.querySelector('.nav');

  // Hide on scroll down, show on scroll up
  ScrollTrigger.create({
    start: 'top -80',
    end: 'max',
    onUpdate: (self) => nav.classList.toggle('is-hidden', self.direction === 1),
    onLeaveBack: () => nav.classList.remove('is-hidden'),
  });

  // Smooth anchor links
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href');
      if (id === '#') return;
      const target = id === '#top' ? 0 : document.querySelector(id);
      if (target === null) return;
      e.preventDefault();
      if (lenis) {
        lenis.scrollTo(target, { duration: 1.6 });
      } else if (target === 0) {
        window.scrollTo({ top: 0 });
      } else {
        target.scrollIntoView();
      }
    });
  });
}
