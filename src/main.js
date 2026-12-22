// Entry point: the lit stone opening, then the learning area.
import { initLearning } from './ui/learning.js';
import { initCursorLight, Ambient } from './ui/extras.js';
import { initOpening } from './ui/opening.js';

const html = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
html.classList.remove('no-js');

initLearning();
initCursorLight(reduced);
const ambient = new Ambient(document.querySelector('.sound'));
initOpening({ reduced, onWar: (on) => ambient.setMood(on ? 1 : 0) });

// header gets a solid bar after the opening
new IntersectionObserver(([en]) => html.classList.toggle('past-hero', !en.isIntersecting), { rootMargin: '-80px 0px 0px 0px' }).observe(document.querySelector('.hero'));
// header turns to marble once the lesson is on screen
new IntersectionObserver(([en]) => html.classList.toggle('in-learn', en.isIntersecting || en.boundingClientRect.top < 0), { rootMargin: '0px 0px -92% 0px' }).observe(document.querySelector('#lectie'));
