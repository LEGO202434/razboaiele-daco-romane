// Build-time renderer for the encyclopedia pages (pagini/*.html). Pure string templates.
import { picture } from './art.js';
import { PLACES, project, DANUBE, CARPATHIANS, COAST, PROVINCE, MURES, OLT } from './geo.js';

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const strip = (h) => h.replace(/<[^>]+>/g, ' ');
const words = (p) => strip([p.lede, ...(p.sections || []).map((s) => s.html)].join(' ')).split(/\s+/).filter(Boolean).length;
export const minutes = (p) => Math.max(2, Math.round(words(p) / 180));

export const CATS = [
  { id: 'oameni', name: 'Oameni', desc: 'Regii, împărații și oamenii care au făcut istoria.' },
  { id: 'razboaie', name: 'Războaie', desc: 'Campaniile, bătăliile și păcile, pas cu pas.' },
  { id: 'locuri', name: 'Locuri și monumente', desc: 'Cetăți, poduri și monumente care se văd și azi.' },
  { id: 'armate', name: 'Armate', desc: 'Cum luptau legionarii și cum se apărau dacii.' },
  { id: 'daci', name: 'Lumea dacilor', desc: 'Credințe, meșteșuguri, aur și viața de zi cu zi.' },
  { id: 'dacia', name: 'Dacia romană', desc: 'Provincia, orașele, minele și retragerea.' },
  { id: 'unelte', name: 'Instrumente', desc: 'Cronologie, hartă, personaje, glosar și surse.' },
];

const head = (title, desc, depth = '../') => `<!doctype html>
<html lang="ro">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#0B0A09">
<meta name="color-scheme" content="dark light">
<link rel="icon" href="${depth}assets/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="${depth}css/fonts.css">
<link rel="stylesheet" href="${depth}css/pages.css">
</head>
<body>
<a class="skip" href="#continut">Sari la conținut</a>
<div class="prog" aria-hidden="true"><i></i></div>
<header class="pt">
  <a class="pt__brand" href="${depth}index.html" translate="no">Războaiele <em>daco-romane</em></a>
  <nav class="pt__nav" aria-label="Navigare principală">
    <a href="../index.html#poveste">Povestea</a>
    <a href="${depth}index.html#lectie">Lecția</a>
    <a href="index.html"${depth === '../' ? '' : ''}>Enciclopedia</a>
  </nav>
</header>`;

const foot = (depth = '../') => `<footer class="pf">
  <p>Un proiect educațional pentru elevi. Faptele sunt verificate în cel puțin două surse; ilustrațiile sunt desene originale.</p>
  <p><a href="index.html">Toate paginile</a> · <a href="${depth}index.html">Filmul și lecția</a> · <a href="#continut">Sus</a></p>
</footer>
<script src="${depth}js/pages.js"></script>
</body>
</html>`;

const card = (p, extra = '') => `<li class="card rv" data-cat="${p.cat}" data-q="${esc((p.title + ' ' + p.summary + ' ' + (p.tags || []).join(' ')).toLowerCase())}">
  <a href="${p.slug}.html" class="card__a">
    <span class="card__art">${picture(p.art)}</span>
    <span class="card__body"><span class="card__k">${esc(p.kicker)}</span><span class="card__t">${p.h1Short || esc(p.title)}</span><span class="card__s">${esc(p.summary)}</span><span class="card__m">${minutes(p)} min de citit${extra}</span></span>
  </a>
</li>`;

function quizHTML(qs, id) {
  if (!qs?.length) return '';
  return `<section class="mq rv" aria-labelledby="${id}-h" data-quiz>
  <h2 id="${id}-h">Verifică-te</h2>
  <p class="mq__intro">${qs.length} întrebări rapide. Alege un răspuns ca să vezi explicația.</p>
  <ol class="mq__list">${qs.map((q, i) => `<li class="mq__q" data-a="${q.a}">
    <p class="mq__text">${esc(q.q)}</p>
    <div class="mq__opts" role="group" aria-label="Variante pentru întrebarea ${i + 1}">${q.options.map((o, k) => `<button type="button" class="mq__opt" data-k="${k}">${esc(o)}</button>`).join('')}</div>
    <p class="mq__why" aria-live="polite" hidden>${esc(q.why)}</p>
  </li>`).join('')}</ol>
  <p class="mq__score" aria-live="polite"></p>
</section>`;
}

const tlHTML = (items) => items?.length ? `<ol class="mtl rv">${items.map(([y, t]) => `<li><span class="mtl__y">${esc(y)}</span><span class="mtl__t">${t}</span></li>`).join('')}</ol>` : '';

export function pageHTML(p, all, i) {
  const prev = all[(i - 1 + all.length) % all.length], next = all[(i + 1) % all.length];
  const rel = (p.related || []).map((s) => all.find((x) => x.slug === s)).filter(Boolean);
  const cat = CATS.find((c) => c.id === p.cat);
  const toc = (p.sections || []).map((s) => `<li><a href="#${s.id}">${esc(s.h)}</a></li>`).join('');
  const body = (p.sections || []).map((s, k) => `<section id="${s.id}" class="ps rv" aria-labelledby="${s.id}-h"><h2 id="${s.id}-h">${esc(s.h)}</h2>${s.html}${k === 0 && p.timeline ? tlHTML(p.timeline) : ''}${k === 1 && p.quote ? `<figure class="qt"><blockquote><p>${esc(p.quote.text)}</p></blockquote><figcaption>${esc(p.quote.ref)}</figcaption></figure>` : ''}</section>`).join('');
  return `${head(p.title + ' · Războaiele daco-romane', p.summary)}
<main id="continut" tabindex="-1">
<article>
<header class="ph">
  <div class="ph__text">
    <p class="ph__crumb"><a href="index.html">Enciclopedia</a> <span aria-hidden="true">/</span> <a href="index.html#${cat.id}">${esc(cat.name)}</a></p>
    <p class="ph__k">${esc(p.kicker)}</p>
    <h1>${p.h1}</h1>
    <p class="ph__lede">${p.lede}</p>
    <p class="ph__meta"><span>${minutes(p)} min de citit</span><span>Pentru clasele V–X</span></p>
  </div>
  <div class="ph__art" aria-hidden="true">${picture(p.art)}</div>
  ${p.stats ? `<dl class="ph__stats">${p.stats.map(([k, v]) => `<div><dt>${esc(v)}</dt><dd>${esc(k)}</dd></div>`).join('')}</dl>` : ''}
</header>
<div class="pb">
  <nav class="toc" aria-label="Cuprinsul paginii"><p class="toc__h">Cuprins</p><ol>${toc}${p.quiz ? '<li><a href="#verifica">Verifică-te</a></li>' : ''}</ol></nav>
  <div class="prose">
    ${body}
    ${p.facts?.length ? `<aside class="dyk rv" aria-labelledby="dyk-h"><h2 id="dyk-h">Știai că…?</h2><ul>${p.facts.map((f) => `<li>${f}</li>`).join('')}</ul></aside>` : ''}
    ${p.recap?.length ? `<section class="recap rv" aria-labelledby="recap-h"><h2 id="recap-h">Pe scurt</h2><ul>${p.recap.map((r) => `<li>${r}</li>`).join('')}</ul></section>` : ''}
    <div id="verifica">${quizHTML(p.quiz, 'q')}</div>
    ${p.debate ? `<aside class="deb rv"><h2>Ce nu se știe sigur</h2>${p.debate}</aside>` : ''}
  </div>
</div>
</article>
${rel.length ? `<section class="rel" aria-labelledby="rel-h"><h2 id="rel-h">Citește <em>mai departe</em></h2><ul class="grid">${rel.map((r) => card(r)).join('')}</ul></section>` : ''}
<section class="srcs" aria-labelledby="src-h"><h2 id="src-h">Surse</h2><ol>${(p.sources || []).map(([l, u]) => `<li>${u ? `<a href="${esc(u)}" rel="noopener" target="_blank">${esc(l)}</a>` : esc(l)}</li>`).join('')}</ol></section>
<nav class="pager" aria-label="Pagina anterioară și următoare">
  <a class="pager__a" href="${prev.slug}.html" rel="prev"><span>Înapoi</span><b>${esc(prev.title)}</b></a>
  <a class="pager__a pager__a--next" href="${next.slug}.html" rel="next"><span>Înainte</span><b>${esc(next.title)}</b></a>
</nav>
</main>
${foot()}`;
}

export function hubHTML(all) {
  const groups = CATS.map((c) => {
    const items = all.filter((p) => p.cat === c.id);
    if (!items.length) return '';
    return `<section class="hub__g" id="${c.id}" aria-labelledby="g-${c.id}"><div class="hub__gh"><h2 id="g-${c.id}">${esc(c.name)}</h2><p>${esc(c.desc)}</p></div><ul class="grid">${items.map((p) => card(p)).join('')}</ul></section>`;
  }).join('');
  const total = all.reduce((a, p) => a + words(p), 0);
  return `${head('Enciclopedia războaielor daco-romane', 'Peste ' + all.length + ' de pagini verificate despre daci, romani, Decebal, Traian, cetăți, monumente și provincia Dacia.')}
<main id="continut" tabindex="-1">
<header class="hub__hero">
  <div class="hub__art" aria-hidden="true">${picture('column')}</div>
  <p class="ph__k">${all.length} pagini · aproximativ ${String(Math.round(total / 100) * 100).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0')} de cuvinte</p>
  <h1>Enciclopedia <em>dacică</em></h1>
  <p class="ph__lede">Tot ce n-a încăput în poveste: oameni, bătălii, cetăți, credințe, aur și provincia romană. Fiecare fapt este verificat în cel puțin două surse.</p>
  <form class="find" role="search" onsubmit="return false">
    <label for="find-q" class="sr-only">Caută în enciclopedie</label>
    <input id="find-q" type="search" placeholder="Caută: Decebal, pod, aur, Zalmoxis…" autocomplete="off" spellcheck="false">
    <p class="find__n" aria-live="polite"></p>
  </form>
  <nav class="chips" aria-label="Categorii">${CATS.filter((c) => all.some((p) => p.cat === c.id)).map((c) => `<a href="#${c.id}">${esc(c.name)}</a>`).join('')}</nav>
</header>
<section class="pass" aria-labelledby="pass-h" hidden>
  <div class="pass__head"><h2 id="pass-h">Pașaportul <em>dacic</em></h2><p>Rangul tău: <strong class="pass__rank"></strong></p></div>
  <p class="pass__sum"></p>
  <div class="pass__bar" aria-hidden="true"><i></i></div>
  <ul class="pass__badges"></ul>
  <p class="pass__note">Progresul se salvează automat, doar în acest browser. Nu ai nevoie de cont. <button type="button" class="pass__reset">Ia-o de la capăt</button></p>
</section>
${groups}
<p class="hub__none" hidden>Nicio pagină nu se potrivește. Încearcă alt cuvânt.</p>
</main>
${foot()}`;
}

// ---------- special interactive components used by tool pages ----------
export function mapSVG(keys) {
  const P = (pts) => pts.map(([lo, la], i) => { const [x, y] = project(lo, la); return `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`; }).join(' ');
  const pins = keys.map((k, i) => { const pl = PLACES[k]; const [x, y] = project(...pl.ll); return `<g class="pin" tabindex="0" role="button" aria-pressed="${i === 0}" data-k="${k}" aria-label="${esc(pl.name)}" transform="translate(${x.toFixed(0)} ${y.toFixed(0)})"><circle r="16" class="pin__hit"/><circle r="7" class="pin__dot"/><text y="-14" text-anchor="middle">${esc(pl.name.split(' ')[0])}</text></g>`; }).join('');
  return `<svg class="map__svg" viewBox="40 60 720 420" role="group" aria-label="Harta Daciei, cu locurile importante" xmlns="http://www.w3.org/2000/svg">
  <rect x="40" y="60" width="720" height="420" fill="#14110d"/>
  <path d="${P(PROVINCE)} Z" fill="#A8733A" fill-opacity=".22" stroke="#E0B252" stroke-width="1.5" stroke-dasharray="5 5"/>
  <path d="${P(CARPATHIANS)}" fill="none" stroke="#4d4236" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="${P(MURES)}" fill="none" stroke="#6d8a8a" stroke-width="2"/><path d="${P(OLT)}" fill="none" stroke="#6d8a8a" stroke-width="2"/>
  <path d="${P(DANUBE)}" fill="none" stroke="#7fa3a3" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="${P(COAST)}" fill="none" stroke="#7fa3a3" stroke-width="2"/>
  <text x="${project(27.2, 43.85)[0]}" y="${project(27.2, 43.85)[1] + 28}" class="map__lbl">Dunărea</text>
  <text x="${project(24.9, 46.3)[0]}" y="${project(24.9, 46.3)[1]}" class="map__lbl map__lbl--big">DACIA</text>
  <text x="${project(29.4, 43.6)[0]}" y="${project(29.4, 43.6)[1]}" class="map__lbl">Marea Neagră</text>
  ${pins}</svg>`;
}
export { PLACES };
