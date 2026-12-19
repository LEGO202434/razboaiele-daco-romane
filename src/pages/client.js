// Small runtime for encyclopedia pages: progress, TOC, reveal, quizzes, hub search, map, timeline filter, glossary filter.
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
document.documentElement.classList.add('js');
const fold = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

// reveal helper: anything whose top has entered the viewport is shown (catches fast scrolls / jumps)
const rvAll = [...document.querySelectorAll('.rv')];
function revealPassed() { for (const el of rvAll) if (!el.classList.contains('is-in') && el.getBoundingClientRect().top < innerHeight) el.classList.add('is-in'); }
addEventListener('hashchange', () => setTimeout(revealPassed, 50));
// reading progress
const bar = $('.prog');
if (bar) {
  let raf = 0;
  const upd = () => { raf = 0; revealPassed(); const h = document.documentElement; const max = h.scrollHeight - h.clientHeight; bar.style.setProperty('--p', max > 0 ? (h.scrollTop / max).toFixed(4) : 0); };
  addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(upd); }, { passive: true });
  upd();
}

// reveal on scroll
const rv = $$('.rv');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  rv.forEach((el) => io.observe(el));
} else rv.forEach((el) => el.classList.add('is-in'));
// anything already in view at load (or hash jump) shows immediately
setTimeout(() => rv.forEach((el) => { const r = el.getBoundingClientRect(); if (r.top < innerHeight) el.classList.add('is-in'); }), 60);

// TOC highlight
const tocLinks = $$('.toc a');
if (tocLinks.length && 'IntersectionObserver' in window) {
  const map = new Map(tocLinks.map((a) => [decodeURIComponent(a.hash.slice(1)), a]));
  const vis = new Set();
  const io = new IntersectionObserver((es) => {
    es.forEach((e) => (e.isIntersecting ? vis.add(e.target.id) : vis.delete(e.target.id)));
    const first = [...map.keys()].find((id) => vis.has(id));
    if (first) tocLinks.forEach((a) => { const on = map.get(first) === a; a.classList.toggle('is-on', on); on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); });
  }, { rootMargin: '-20% 0px -60% 0px' });
  map.forEach((_, id) => { const el = document.getElementById(id); if (el) io.observe(el); });
}

// mini quizzes
$$('[data-quiz]').forEach((qz) => {
  const qs = $$('.mq__q', qz), out = $('.mq__score', qz);
  let done = 0, right = 0;
  qs.forEach((q) => {
    const a = +q.dataset.a;
    $$('.mq__opt', q).forEach((b) => b.addEventListener('click', () => {
      const k = +b.dataset.k, ok = k === a;
      $$('.mq__opt', q).forEach((x) => { x.disabled = true; if (+x.dataset.k === a) x.classList.add('is-right'); });
      if (!ok) b.classList.add('is-wrong');
      const why = $('.mq__why', q); why.hidden = false; why.textContent = (ok ? 'Corect. ' : 'Nu chiar. ') + why.textContent;
      done++; if (ok) right++;
      if (done === qs.length) out.textContent = `Ai răspuns corect la ${right} din ${qs.length}. ${right === qs.length ? 'Excelent!' : right >= qs.length / 2 ? 'Bine! Recitește ce ți-a scăpat.' : 'Mai citește o dată pagina și încearcă din nou.'}`;
    }));
  });
});

// hub search
const find = $('#find-q');
if (find) {
  const cards = $$('.card'), groups = $$('.hub__g'), n = $('.find__n'), none = $('.hub__none');
  const run = () => {
    const q = fold(find.value.trim());
    let shown = 0;
    cards.forEach((c) => { const ok = !q || fold(c.dataset.q).includes(q); c.hidden = !ok; if (ok) { shown++; c.classList.add('is-in'); } });
    groups.forEach((g) => { g.hidden = !$$('.card:not([hidden])', g).length; });
    n.textContent = q ? (shown === 1 ? 'O pagină găsită.' : `${shown} pagini găsite.`) : '';
    none.hidden = shown > 0;
  };
  find.addEventListener('input', run);
}

// big timeline filter
$$('[data-btl]').forEach((w) => {
  const btns = $$('.btl__f button', w), items = $$('.btl li', w);
  btns.forEach((b) => b.addEventListener('click', () => {
    btns.forEach((x) => x.setAttribute('aria-pressed', x === b));
    items.forEach((li) => { li.hidden = b.dataset.era !== 'all' && li.dataset.era !== b.dataset.era; });
  }));
});

// map pins
$$('[data-map]').forEach((w) => {
  const info = $('.map__info', w), data = JSON.parse($('script[type="application/json"]', w).textContent);
  const pins = $$('.pin', w);
  const pick = (p) => {
    pins.forEach((x) => x.setAttribute('aria-pressed', x === p));
    const d = data[p.dataset.k];
    info.innerHTML = '';
    const b = document.createElement('b'); b.textContent = d.name;
    const t = document.createElement('p'); t.textContent = d.note;
    info.append(b, t);
    if (d.link) { const a = document.createElement('a'); a.href = d.link; a.textContent = 'Citește pagina'; a.className = 'map__link'; const pp = document.createElement('p'); pp.append(a); info.append(pp); }
  };
  pins.forEach((p) => {
    p.addEventListener('click', () => pick(p));
    p.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(p); } });
  });
  if (pins[0]) pick(pins[0]);
});

// glossary filter
const gf = $('.gls__f');
if (gf) {
  const rows = $$('.gls > div');
  gf.addEventListener('input', () => { const q = fold(gf.value.trim()); rows.forEach((r) => { r.hidden = q && !fold(r.textContent).includes(q); }); });
}
