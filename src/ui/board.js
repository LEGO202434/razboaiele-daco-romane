// Talks to the back end (server/server.mjs): saves quiz results and shows the class leaderboard.
// Opened as a file (file://) or inside claude.ai there is no server: the quiz still works, nothing is saved.
import { quiz } from '../data/content.js';

const $ = (s, r = document) => r.querySelector(s);
let online = null; // null = not checked yet

async function call(path, opts = {}) {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), 6000);
  try {
    const res = await fetch(path, { ...opts, signal: ctl.signal, headers: { 'Content-Type': 'application/json' } });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(body.error || 'Serverul nu a răspuns corect.');
    return body;
  } finally { clearTimeout(t); }
}

export async function checkBackend() {
  if (online !== null) return online;
  if (!/^https?:$/.test(location.protocol)) return (online = false);
  try { const h = await call('api/health'); online = !!h.ok; } catch { online = false; }
  return online;
}

const fmtDate = new Intl.DateTimeFormat('ro-RO', { day: 'numeric', month: 'short' });

function renderBoard(data) {
  const list = $('.board__list'), stats = $('.board__stats'), empty = $('.board__empty');
  list.replaceChildren();
  empty.hidden = data.top.length > 0;
  data.top.forEach((r) => {
    const li = document.createElement('li');
    const name = document.createElement('span'); name.className = 'board__name'; name.textContent = r.name;
    const sc = document.createElement('span'); sc.className = 'board__score'; sc.textContent = `${r.score} / ${r.total}`;
    const d = document.createElement('span'); d.className = 'board__date'; d.textContent = fmtDate.format(new Date(r.created_at));
    li.append(name, sc, d);
    list.appendChild(li);
  });
  const s = data.stats;
  stats.replaceChildren();
  const add = (k, v) => { const w = document.createElement('div'); const dt = document.createElement('dt'); dt.textContent = k; const dd = document.createElement('dd'); dd.textContent = v; w.append(dt, dd); stats.appendChild(w); };
  add('Teste salvate', String(s.count));
  if (s.count) {
    add('Media clasei', `${String(s.average).replace('.', ',')} din ${s.total}`);
    const hardest = s.perQuestion.slice().sort((a, b) => a.percent - b.percent)[0];
    if (hardest) add('Cea mai grea întrebare', `${quiz[hardest.question].q} (${hardest.percent}% au răspuns corect)`);
  }
}

export async function refreshBoard() {
  if (!(await checkBackend())) return;
  try { renderBoard(await call('api/results?limit=10')); } catch { /* keep the last list */ }
}

export async function initBoard() {
  const sec = $('#rezultate');
  if (!sec) return;
  const on = await checkBackend();
  $('.board__body').hidden = !on;
  $('.board__off').hidden = on;
  if (on) refreshBoard();
}

// called when the quiz ends; `chosen` = index picked for each question
export async function offerSave(chosen) {
  const f = $('.quiz__save');
  if (!f) return;
  const msg = $('.quiz__saved'), input = $('#q-name'), btn = $('button', f);
  msg.textContent = ''; btn.disabled = false; input.disabled = false;
  f.hidden = !(await checkBackend());
  f.onsubmit = async (e) => {
    e.preventDefault();
    const name = input.value.trim();
    if (name.length < 2) { msg.textContent = 'Scrie un nume de cel puțin 2 litere.'; input.focus(); return; }
    btn.disabled = true; msg.textContent = 'Se salvează…';
    try {
      const r = await call('api/results', { method: 'POST', body: JSON.stringify({ name, answers: chosen }) });
      msg.textContent = `Salvat. Ești pe locul ${r.rank} în clasament.`;
      input.disabled = true;
      refreshBoard();
    } catch (err) {
      msg.textContent = err.name === 'AbortError' ? 'Serverul nu răspunde. Verifică dacă e pornit și încearcă din nou.' : err.message;
      btn.disabled = false;
    }
  };
}

export function hideSave() { const f = $('.quiz__save'); if (f) f.hidden = true; }
