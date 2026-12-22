// The opening wall and the story friezes: decides when each stone is lit and where the torch is.
import { stone } from './stone.js';
const $ = (s, r = document) => r.querySelector(s);

export async function initOpening({ reduced, onWar }) {
  const hero = $('.hero'), html = document.documentElement;
  const where = (el, e) => { const r = el.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };
  try {
    await Promise.all(['600 1em "Cormorant Garamond"', '500 1em "Cormorant Garamond"'].map((f) => document.fonts.load(f, 'ĂA1–')));
    const canvas = $('.hero__gl'), art = $('.hero__art');
    const S = await stone({
      canvas, id: 'hero', focus: [0.487, 0.6], text: [...hero.querySelectorAll('[data-carve]')],
      band: () => { const a = art.getBoundingClientRect(), c = canvas.getBoundingClientRect(); return { x: a.left - c.left, y: a.top - c.top, w: a.width, h: a.height }; },
      fadeFrom: () => $('.hero__foot').getBoundingClientRect().top - canvas.getBoundingClientRect().top - 30,
    });
    const rest = () => [0.5, innerWidth < 768 ? 0.3 : 0.26];
    if (reduced) S.set(...rest()); else { S.set(-0.1, 0.5, 0.25); S.to(...rest(), 1, 0.045); } // the torch enters from the left
    html.classList.add('is-lit');
    const move = (e) => { const [x, y] = where(canvas, e); S.to(x, Math.min(0.92, y), 1, reduced ? 1 : 0.1); };
    hero.addEventListener('pointermove', move, { passive: true }); hero.addEventListener('pointerdown', move, { passive: true });
    hero.addEventListener('pointerleave', () => S.to(...rest(), 1, 0.04));
  } catch (err) { console.info('Relieful rămâne imagine statică:', err.message); return; }

  // friezes: loaded just before they scroll in; the light travels with the scroll, or follows the pointer
  document.querySelectorAll('.scene').forEach((li) => {
    const fig = $('.scene__stone', li), ember = li.dataset.id === 'asediu'; let S = null, held = false, seen = false;
    const follow = () => { if (!S || held) return; const r = fig.getBoundingClientRect(), t = 1 - (r.top + r.height) / (innerHeight + r.height); S.to(reduced ? 0.42 : 0.08 + 0.84 * Math.min(1, Math.max(0, t)), 0.16, 1, 0.12); };
    new IntersectionObserver(async ([en], io) => {
      if (!en.isIntersecting) return; io.disconnect();
      const canvas = document.createElement('canvas'); canvas.className = 'scene__gl'; canvas.setAttribute('aria-hidden', 'true'); fig.append(canvas);
      try { S = await stone({ canvas, id: li.dataset.id, ember, focus: [+(li.dataset.focus || 0.5), 1] }); S.set(0.1, 0.16, 1); follow(); canvas.classList.add('is-on'); } catch { canvas.remove(); }
    }, { rootMargin: '120% 0px' }).observe(fig);
    new IntersectionObserver(([en]) => { seen = en.isIntersecting; if (ember) onWar(seen); if (seen) follow(); }).observe(fig);
    if (!reduced) addEventListener('scroll', () => { if (seen) follow(); }, { passive: true });
    const move = (e) => { if (!S) return; held = true; const [x, y] = where(fig, e); S.to(x, y, 1, reduced ? 1 : 0.12); };
    fig.addEventListener('pointermove', move, { passive: true }); fig.addEventListener('pointerleave', () => { held = false; follow(); });
  });
}
