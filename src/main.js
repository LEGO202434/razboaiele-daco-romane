// Entry point: decides film vs. stills, runs the real loading progress, wires scroll → film.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { film as filmData } from './data/content.js';
import { Stage, detectTier } from './core/stage.js';
import { Film } from './film.js';
import { Captions } from './ui/captions.js';
import { initLearning } from './ui/learning.js';
import { initMagnetic, initCursorLight, Ambient } from './ui/extras.js';
import { SCENES } from './scenes/index.js';

gsap.registerPlugin(ScrollTrigger);

const $ = (s) => document.querySelector(s);
const params = new URLSearchParams(location.search);
const reduced = params.has('reduced') || matchMedia('(prefers-reduced-motion: reduce)').matches;
const forceNoGL = params.has('nowebgl');
const html = document.documentElement;
html.classList.remove('no-js');

function hasWebGL() {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; }
}
const nextFrame = () => new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0)));

// ---------------------------------------------------------------- loader (real progress)
const loader = {
  el: $('.loader'), path: $('.loader__spiral path'), pct: $('.loader__pct'), len: 0,
  init() { this.len = this.path.getTotalLength(); this.path.style.strokeDasharray = this.len; this.set(0); },
  set(v) { this.path.style.strokeDashoffset = this.len * (1 - v); this.pct.textContent = Math.round(v * 100) + '%'; },
  done() { this.set(1); this.el.classList.add('is-done'); setTimeout(() => { this.el.hidden = true; }, 900); },
};

async function runTasks(tasks) {
  loader.init();
  for (let i = 0; i < tasks.length; i++) {
    await tasks[i]();
    loader.set((i + 1) / tasks.length);
    await nextFrame();
  }
}

// ---------------------------------------------------------------- build the 3D film
async function buildFilm(canvas, tierName, extraTasks = []) {
  let stage, film;
  const ctx = { tierName };
  const modules = [];
  const tasks = [
    async () => { await Promise.all(['500 1em "Cormorant Garamond"', 'italic 500 1em "Cormorant Garamond"', '400 1em "Source Sans 3"'].map((f) => document.fonts.load(f, 'ăâîșț'))); },
    async () => { stage = new Stage(canvas, tierName); ctx.stage = stage; ctx.tier = stage.tier; stage.resize(canvas.clientWidth || innerWidth, canvas.clientHeight || innerHeight); },
  ];
  SCENES.forEach((S) => tasks.push(async () => {
    const scene = new S.Scene(ctx);
    scene.id = S.id;
    scene.build();
    modules.push({ scene, entries: S.entries });
  }));
  tasks.push(async () => { film = new Film(stage, filmData, modules); });
  for (let i = 0; i < SCENES.length - 1; i++) tasks.push(async () => film.prepareShapes(i));
  tasks.push(async () => {
    // compile every program once, so scrolling never stalls on shader compilation
    modules.forEach((m) => { m.scene.group.visible = true; m.scene.update(0.5, 0, 0.016); });
    film.particles.points.visible = true;
    stage.renderer.compile(stage.scene, stage.camera);
    film.update(0, 0, 0.016);
  });
  tasks.push(...extraTasks.map((f) => () => f(stage, film)));
  await runTasks(tasks);
  return { stage, film };
}

// ---------------------------------------------------------------- film mode
async function filmMode() {
  html.classList.add('is-film');
  // reserve the film's full scroll length before loading, so anchors below it (#test…) don't jump later
  $('#film').style.height = `calc(${filmData.reduce((a, s) => a + s.vh, 0)}svh + 100svh)`;
  const canvas = $('.gl');
  const tierName = params.get('tier') || detectTier();
  const { stage, film } = await buildFilm(canvas, tierName);
  const filmEl = $('#film');
  const stageEl = $('.stage');
  const caps = new Captions($('.captions'), filmData, film);
  const draco = film.modules.find((m) => m.scene.id === 'draco');

  const proxy = { p: 0 };
  const tween = gsap.to(proxy, {
    p: 1, ease: 'none',
    scrollTrigger: { trigger: filmEl, start: 'top top', end: 'bottom bottom', scrub: 0.8, invalidateOnRefresh: true },
  });
  ScrollTrigger.refresh();
  const st = tween.scrollTrigger;
  const seek = (p) => { window.scrollTo(0, st.start + p * (st.end - st.start)); ScrollTrigger.update(); tween.progress(p); proxy.p = p; };
  if (params.has('p')) seek(Math.min(1, Math.max(0, parseFloat(params.get('p')) || 0)));
  else tween.progress(st.progress); // refresh mid-page: jump, don't replay
  window.film = { seek, get p() { return proxy.p; }, stage, film };

  // size from the canvas's real box (not the window): catches late layout, scrollbars, mobile toolbars, zoom
  const fit = () => { const c = stage.renderer.domElement, w = c.clientWidth, h = c.clientHeight; if (w && h && (w !== stage.size.w || h !== stage.size.h)) stage.resize(w, h); };
  if ('ResizeObserver' in window) new ResizeObserver(fit).observe(stage.renderer.domElement);
  addEventListener('resize', fit);
  fit();
  addEventListener('pointermove', (e) => {
    if (draco) draco.scene.cursor.set((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1);
  }, { passive: true });
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); running = false; stillsMode(false); }, false);

  // pause the render loop when the film is off-screen
  let visible = true, running = true, last = performance.now(), time = 0;
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) { last = performance.now(); requestAnimationFrame(loop); } }, { rootMargin: '0px' }).observe(stageEl);

  let lastTheme = '';
  function loop(now) {
    if (!running || !visible) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now; time += dt;
    const p = proxy.p;
    film.update(p, time, dt);
    caps.update(p);
    const ent = film.entries.find((e) => p < e.end) || film.entries[film.entries.length - 1];
    const theme = filmData.find((d) => d.id === ent.id).theme;
    if (theme !== lastTheme) { stageEl.dataset.theme = theme; html.dataset.theme = theme; lastTheme = theme; }
    stageEl.classList.toggle('is-start', p < 0.012);
    ambient.setMood(theme === 'ember' ? 1 : 0);
    stage.render(dt);
    requestAnimationFrame(loop);
  }
  loader.done();
  requestAnimationFrame(loop);
}

// ---------------------------------------------------------------- stills (reduced motion or no WebGL)
async function stillsMode(snapshots) {
  html.classList.remove('is-film');
  html.classList.add('is-stills');
  $('#film').hidden = true;
  $('#stills').hidden = false;
  if (snapshots) {
    const canvas = document.createElement('canvas');
    canvas.className = 'gl gl--offscreen';
    document.body.appendChild(canvas);
    try {
      await buildFilm(canvas, 'mid', [async (stage, film) => {
        const w = 1280, h = 860;
        stage.resize(w, h);
        const picks = { hero: 0.45, draco: 0.62, dacia: 0.55, causes: 0.12, war1: 0.55, bridge: 0.4, war2: 0.3, column: 0.75, after: 0.5 };
        for (const e of film.entries) {
          const p = e.start + (e.end - e.start) * (picks[e.id] ?? 0.5);
          film.update(p, 2, 0.016); film.update(p, 2, 0.016);
          stage.composer.render(0.016);
          const url = canvas.toDataURL('image/jpeg', 0.86);
          const fig = document.querySelector(`.still__art[data-art="${e.id}"]`);
          const svg = fig && fig.querySelector('svg');
          if (svg) { const img = new Image(w, h); img.src = url; img.alt = ''; img.decoding = 'async'; svg.replaceWith(img); }
        }
        stage.renderer.dispose();
        stage.renderer.forceContextLoss();
      }]);
    } catch (err) { /* keep the SVG stills */ }
    canvas.remove();
  }
  loader.done();
  const io = new IntersectionObserver((ens) => ens.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } }), { threshold: 0.15 });
  document.querySelectorAll('.still').forEach((s) => io.observe(s));
}

// ---------------------------------------------------------------- boot
initLearning();
const ambient = new Ambient($('.sound'));
initMagnetic(reduced);
initCursorLight(reduced);

// "Sari la lecție" disappears once the lesson is on screen
const jump = $('.jump');
new IntersectionObserver(([en]) => {
  const inLearn = en.isIntersecting || en.boundingClientRect.top < 0;
  jump.classList.toggle('is-hidden', inLearn);
  html.classList.toggle('in-learn', inLearn);
}, { rootMargin: '0px 0px -40% 0px' }).observe($('#lectie'));

if (forceNoGL || !hasWebGL()) stillsMode(false);
else if (reduced) stillsMode(true);
else filmMode().catch((err) => { console.warn('Filmul 3D nu a putut porni:', err); stillsMode(false); });
