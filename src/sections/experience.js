import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/** The timeline line draws itself on scroll; each entry lights up as it's reached. */
export function initExperience(reduced) {
  const timeline = document.querySelector('.timeline');
  if (!timeline) return;
  const jobs = timeline.querySelectorAll('.job');

  if (reduced) {
    jobs.forEach((j) => j.classList.add('is-active'));
    gsap.set('.timeline__progress', { scaleY: 1 });
    return;
  }

  gsap.to('.timeline__progress', {
    scaleY: 1,
    ease: 'none',
    scrollTrigger: { trigger: timeline, start: 'top 70%', end: 'bottom 70%', scrub: true },
  });

  jobs.forEach((job) => {
    ScrollTrigger.create({
      trigger: job,
      start: 'top 70%',
      toggleClass: { targets: job, className: 'is-active' },
    });
    gsap.from(job.children, {
      x: -30,
      autoAlpha: 0,
      duration: 1,
      stagger: 0.1,
      ease: 'expo.out',
      scrollTrigger: { trigger: job, start: 'top 85%' },
    });
  });
}
