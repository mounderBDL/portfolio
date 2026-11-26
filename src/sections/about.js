import { initWordLight } from './reveal.js';

/** About paragraph lights up word by word as you scroll through it. */
export function initAbout(reduced) {
  initWordLight(document.querySelector('.about__text'), reduced);
}
