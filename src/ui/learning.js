// Interactions of the learning area.
import { timeline, quiz } from '../data/content.js';
import { initBoard, offerSave, hideSave } from './board.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

export function initLearning() {
  initTimeline();
  initCompare();
  initDictionary();
  initFacts();
  initQuiz();
  initRecap();
  initBoard();
}

function initTimeline() {
  const dots = $$('.tl__dot');
  const det = $('#tl-detail');
  if (!dots.length) return;
  const select = (i, focus) => {
    dots.forEach((d, k) => { d.setAttribute('aria-pressed', String(k === i)); d.tabIndex = k === i ? 0 : -1; });
    const e = timeline[i];
    det.innerHTML = `<p class="tl__dyear">${e.year}</p><h3>${e.title}</h3><p>${e.text}</p>`;
    if (focus) { dots[i].focus(); dots[i].scrollIntoView({ block: 'nearest', inline: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
  };
  dots.forEach((d, i) => {
    d.addEventListener('click', () => select(i));
    d.addEventListener('keydown', (ev) => {
      const k = ev.key;
      if (k === 'ArrowRight' || k === 'ArrowDown') { ev.preventDefault(); select(Math.min(dots.length - 1, i + 1), true); }
      if (k === 'ArrowLeft' || k === 'ArrowUp') { ev.preventDefault(); select(Math.max(0, i - 1), true); }
      if (k === 'Home') { ev.preventDefault(); select(0, true); }
      if (k === 'End') { ev.preventDefault(); select(dots.length - 1, true); }
    });
  });
}

function initCompare() {
  const stage = $('.cmp__stage'), range = $('.cmp__range input'), handle = $('.cmp__handle');
  if (!stage) return;
  const set = (v) => {
    v = Math.min(85, Math.max(15, v));
    stage.style.setProperty('--split', v + '%');
    stage.dataset.focus = v > 62 ? 'l' : v < 38 ? 'r' : '';
    range.value = Math.round(v);
  };
  range.addEventListener('input', () => set(+range.value));
  let drag = false;
  const move = (e) => {
    if (!drag) return;
    const r = stage.getBoundingClientRect();
    set(((e.clientX - r.left) / r.width) * 100);
  };
  handle.addEventListener('pointerdown', (e) => { drag = true; handle.setPointerCapture(e.pointerId); stage.classList.add('is-drag'); move(e); });
  handle.addEventListener('pointermove', move);
  const end = () => { drag = false; stage.classList.remove('is-drag'); };
  handle.addEventListener('pointerup', end); handle.addEventListener('pointercancel', end);
  stage.addEventListener('click', (e) => {
    if (e.target.closest('.cmp__handle')) return;
    const r = stage.getBoundingClientRect();
    set(((e.clientX - r.left) / r.width) < 0.5 ? 72 : 28);
  });
  set(50);
}

function initDictionary() {
  const input = $('.dict__search input'), items = $$('.dict__item'), empty = $('.dict__empty');
  if (!input) return;
  const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  input.addEventListener('input', () => {
    const q = norm(input.value.trim());
    let n = 0;
    items.forEach((it) => { const show = !q || norm(it.textContent).includes(q); it.hidden = !show; if (show) n++; });
    empty.hidden = n > 0;
  });
}

function initFacts() {
  $$('.fact__btn').forEach((b) => b.addEventListener('click', () => {
    const on = b.getAttribute('aria-pressed') !== 'true';
    b.setAttribute('aria-pressed', String(on));
  }));
}

function initQuiz() {
  const form = $('.quiz__form');
  if (!form) return;
  const qs = $$('.q', form), next = $('.quiz__next'), bar = $('.quiz__bar span');
  const result = $('.quiz__result'), score = $('.quiz__score'), msg = $('.quiz__msg'), retry = $('.quiz__retry');
  let cur = 0, correct = 0;
  const chosen = new Array(qs.length).fill(-1);
  const show = (i) => {
    qs.forEach((q, k) => { q.hidden = k !== i; });
    next.disabled = true;
    next.textContent = i === qs.length - 1 ? 'Vezi rezultatul' : 'Întrebarea următoare';
    bar.style.transform = `scaleX(${i / qs.length})`;
  };
  qs.forEach((q, i) => {
    const data = quiz[i];
    const opts = $$('.q__opt', q), fb = $('.q__fb', q);
    opts.forEach((o) => o.addEventListener('click', () => {
      if (q.dataset.done) return;
      q.dataset.done = '1';
      const k = +o.dataset.k;
      chosen[i] = k;
      const right = data.type === 'tf' ? (k === 0) === data.answer : k === data.answer;
      const rightIdx = data.type === 'tf' ? (data.answer ? 0 : 1) : data.answer;
      if (right) correct++;
      opts.forEach((b, j) => {
        b.setAttribute('aria-disabled', 'true');
        if (j === rightIdx) b.classList.add('is-right');
        if (j === k && !right) b.classList.add('is-wrong');
        if (j === k) b.setAttribute('aria-pressed', 'true');
      });
      fb.innerHTML = `<p class="q__verdict ${right ? 'ok' : 'no'}">${right ? 'Corect.' : 'Nu chiar.'}</p><p>${data.why}</p>`;
      next.disabled = false;
      next.focus({ preventScroll: true });
    }));
  });
  next.addEventListener('click', () => {
    if (cur < qs.length - 1) { cur++; show(cur); $('.q__opt', qs[cur]).focus({ preventScroll: true }); return; }
    form.hidden = true; result.hidden = false;
    bar.style.transform = 'scaleX(1)';
    score.textContent = `Ai răspuns corect la ${correct} din ${qs.length} întrebări.`;
    msg.textContent = correct === qs.length ? 'Perfect. Știi lecția foarte bine.' : correct >= 7 ? 'Foarte bine. Recitește explicațiile la întrebările greșite.' : correct >= 4 ? 'Ești pe drumul bun. Recitește lecția și încearcă din nou.' : 'Recitește lecția de mai sus, apoi reia testul.';
    retry.focus({ preventScroll: true });
    offerSave(chosen.slice());
  });
  retry.addEventListener('click', () => {
    cur = 0; correct = 0; chosen.fill(-1); hideSave();
    qs.forEach((q) => {
      delete q.dataset.done;
      $('.q__fb', q).innerHTML = '';
      $$('.q__opt', q).forEach((b) => { b.classList.remove('is-right', 'is-wrong'); b.removeAttribute('aria-disabled'); b.removeAttribute('aria-pressed'); });
    });
    result.hidden = true; form.hidden = false;
    show(0);
    $('.q__opt', qs[0]).focus();
  });
  show(0);
}

function initRecap() {
  const b = $('.recap__print');
  if (!b) return;
  let framed = false; try { framed = window.top !== window.self; } catch { framed = true; }
  if (framed) { b.hidden = true; return; }
  b.addEventListener('click', () => {
    document.documentElement.classList.add('print-recap');
    window.print();
    setTimeout(() => document.documentElement.classList.remove('print-recap'), 500);
  });
  window.addEventListener('afterprint', () => document.documentElement.classList.remove('print-recap'));
}
