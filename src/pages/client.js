// Small runtime for encyclopedia pages: progress, TOC, reveal, quizzes, hub search, map, timeline filter, glossary filter.
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
document.documentElement.classList.add('js');
// Pașaportul dacic: progress saved only in this browser (no server, no account)
const PK = 'dacia-pasaport';
const prog = (() => { try { return JSON.parse(localStorage.getItem(PK)) || {}; } catch { return {}; } })();
prog.read = prog.read || {}; prog.quiz = prog.quiz || {};
const saveProg = () => { try { localStorage.setItem(PK, JSON.stringify(prog)); } catch { /* private mode: progress just isn't kept */ } };
const slugOf = (href) => decodeURIComponent(href.split('/').pop().split('#')[0].replace(/\.html$/, '')) || 'index';
const slug = slugOf(location.pathname);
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
      if (done === qs.length) {
        const best = prog.quiz[slug];
        if (!best || right / qs.length >= best[0] / best[1]) prog.quiz[slug] = [right, qs.length];
        prog.read[slug] = 1; saveProg();
      }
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

// mark a page as read once its sources list is reached
const srcs = $('.srcs');
if (srcs && slug !== 'index' && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { prog.read[slug] = 1; saveProg(); io.disconnect(); } });
  io.observe(srcs);
}

// hub: passport with ranks and badges
const pass = $('.pass');
if (pass) {
  const RANKS = [[0, 'Călător la Dunăre'], [3, 'Comatus, pletosul curajos'], [8, 'Pileatus, purtător de căciulă'], [15, 'Tarabostes, nobil dac'], [24, 'Mare preot al lui Zalmoxis'], [Infinity, 'Rege al Daciei']];
  const BADGES = { oameni: 'Sfetnicul regilor', razboaie: 'Veteran de la Tapae', locuri: 'Ucenicul lui Apolodor', armate: 'Purtătorul de draco', daci: 'Păzitorul aurului', dacia: 'Cetățean al Ulpiei', unelte: 'Cronicarul Columnei' };
  const keyOf = (c) => slugOf($('a', c).getAttribute('href'));
  const passed = (k) => !prog.quiz[k] || prog.quiz[k][0] * 2 >= prog.quiz[k][1];
  const draw = () => {
    const cards = $$('.card');
    const total = cards.length, read = cards.filter((c) => prog.read[keyOf(c)]).length;
    cards.forEach((c) => { const k = keyOf(c), q = prog.quiz[k]; c.classList.toggle('is-read', !!prog.read[k]); $('.card__m', c).dataset.done = prog.read[k] ? (q ? `✓ citit · test ${q[0]}/${q[1]}` : '✓ citit') : ''; });
    let rank = RANKS[0][1];
    for (const [n, name] of RANKS) if (read >= Math.min(n, total)) rank = name;
    const quizzes = Object.values(prog.quiz), perfect = quizzes.filter(([r, t]) => r === t).length;
    $('.pass__rank', pass).textContent = rank;
    $('.pass__sum', pass).textContent = `Ai citit ${read} din ${total} de pagini și ai rezolvat ${quizzes.length === 1 ? "un test" : quizzes.length + " teste"} (${perfect} fără nicio greșeală).`;
    pass.style.setProperty('--p', total ? read / total : 0);
    const list = [];
    $$('.hub__g').forEach((g) => {
      const ks = $$('.card', g).map(keyOf);
      list.push([BADGES[g.id] || g.id, ks.length > 0 && ks.every((k) => prog.read[k] && passed(k)), `Citește toate paginile din „${$('h2', g).textContent}” și treci testele.`]);
    });
    const fin = prog.quiz['test-final'];
    list.push(['Dacicus', !!fin && fin[0] === fin[1], 'Răspunde corect la toate întrebările din Testul final.']);
    list.push(['Optimus, cel mai bun', total > 0 && perfect >= total, 'Fă fără greșeală mini-testul de pe fiecare pagină.']);
    const ul = $('.pass__badges', pass); ul.replaceChildren();
    list.forEach(([name, ok, how]) => { const li = document.createElement('li'); if (ok) li.className = 'is-on'; const b = document.createElement('b'); b.textContent = name; const sm = document.createElement('small'); sm.textContent = ok ? 'Câștigată!' : how; li.append(b, sm); ul.appendChild(li); });
    pass.hidden = false;
  };
  $('.pass__reset', pass).addEventListener('click', () => { if (window.confirm('Ștergi tot progresul salvat în acest browser?')) { prog.read = {}; prog.quiz = {}; saveProg(); draw(); } });
  draw();
}
