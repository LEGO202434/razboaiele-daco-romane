// HTML string builders. Used at build time (Node) to prerender real text into index.html.
import { film, lessonHTML, lessonToc, timeline, compare, glossary, facts, quiz, recap, sources, causes, stops, frieze, fallbackAlt } from '../data/content.js';
import { stillArt } from './stillart.js';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const title = (parts) => parts.map(([t, it]) => (it ? `<em>${esc(t)}</em>` : esc(t))).join('');

export function stillsHTML() {
  return film.map((s, i) => {
    let body = '';
    s.beats.forEach((b) => {
      if (b.cause !== undefined) { const c = causes[b.cause]; body += `<p><strong>${esc(c.title)}</strong> <span class="tag tag--${c.tag === 'Sigur' ? 'sure' : 'debated'}">${c.tag}</span><br>${esc(c.text)}</p>`; }
      else if (b.stop !== undefined) { const c = stops[b.stop]; body += `<p><strong>${esc(c.title)}.</strong> ${esc(c.text)}${c.note ? ` <span class="note">${esc(c.note)}</span>` : ''}</p>`; }
      else if (b.frieze) { body += `<ol class="still__frieze">${frieze.map((f) => `<li><strong>${esc(f.title)}.</strong> ${esc(f.text)}</li>`).join('')}</ol>`; }
      else body += b.text.map((t) => `<p>${esc(t)}</p>`).join('');
    });
    if (s.labels) body += `<ul class="still__labels">${s.labels.map((l) => `<li><strong>${esc(l.title)}.</strong> ${esc(l.text)}</li>`).join('')}</ul>`;
    return `<section class="still still--${s.theme}" data-id="${s.id}" aria-labelledby="still-${s.id}">
      <figure class="still__art" data-art="${s.id}">${stillArt(s.id)}<figcaption class="sr-only">${esc(fallbackAlt[s.id])}</figcaption></figure>
      <div class="still__text">
        <p class="still__n" aria-hidden="true">${String(i + 1).padStart(2, '0')} / ${String(film.length).padStart(2, '0')}</p>
        <h2 class="still__title" id="still-${s.id}">${title(s.title)}</h2>
        ${body}
      </div>
    </section>`;
  }).join('');
}

export function learnHTML(enc = []) {
  const tl = timeline.map((e, i) => `<li style="--x:${e.x}"><button type="button" class="tl__dot" data-i="${i}" aria-pressed="${i === 0}" aria-controls="tl-detail"${i ? ' tabindex="-1"' : ''}><span class="tl__year">${esc(e.year)}</span><span class="tl__name">${esc(e.title)}</span></button></li>`).join('');
  const cmpRows = (side) => compare.rows.map((r) => `<div class="cmp__row"><dt>${esc(r[0])}</dt><dd>${esc(side === 'l' ? r[1] : r[2])}</dd></div>`).join('');
  const quizQ = quiz.map((q, i) => {
    const opts = q.type === 'tf' ? ['Adevărat', 'Fals'] : q.options;
    const kind = q.type === 'tf' ? 'Adevărat sau fals' : q.type === 'year' ? 'Alege anii' : 'Alege răspunsul';
    return `<fieldset class="q" data-i="${i}" data-type="${q.type}"${i ? ' hidden' : ''}>
      <legend><span class="q__n">Întrebarea ${i + 1} din ${quiz.length}. ${kind}</span><span class="q__text">${esc(q.q)}</span></legend>
      <div class="q__opts q__opts--${q.type}">${opts.map((o, k) => `<button type="button" class="q__opt" data-k="${k}">${esc(o)}</button>`).join('')}</div>
      <div class="q__fb" aria-live="polite"></div>
    </fieldset>`;
  }).join('');

  return `
<nav class="learn__nav" aria-label="Secțiunile lecției">
  <a href="#lectia">Lecția</a><a href="#cronologie">Cronologie</a><a href="#fata-in-fata">Față în față</a><a href="#dictionar">Dicționar</a><a href="#stiai-ca">Știai că…?</a><a href="#test">Test</a><a href="#rezultate">Clasament</a><a href="#enciclopedie">Enciclopedia</a><a href="#recapitulare">În 60 de secunde</a><a href="#surse">Surse</a>
</nav>

<section class="learn__intro" aria-labelledby="learn-h">
  <h2 id="learn-h">Lecția, pe <em>îndelete</em></h2>
  <p>Filmul s-a terminat. Aici găsești totul scris, cu calm: lecția, o cronologie, un dicționar, curiozități verificate și un test.</p>
</section>

<section id="lectia" class="lesson" aria-labelledby="lectia-h">
  <aside class="lesson__toc" aria-label="Cuprinsul lecției">
    <h2 id="lectia-h">Lecția</h2>
    <ol>${lessonToc.map(([id, t]) => `<li><a href="#${id}">${esc(t)}</a></li>`).join('')}</ol>
  </aside>
  <article class="lesson__body">${lessonHTML}</article>
</section>

<section id="cronologie" class="tl" aria-labelledby="tl-h">
  <header class="sec-head"><h2 id="tl-h">Cronologie</h2><p>Alege un an. Poți folosi și săgețile de la tastatură.</p></header>
  <div class="tl__track"><ol class="tl__list" role="list">${tl}</ol></div>
  <div class="tl__detail" id="tl-detail" aria-live="polite"><p class="tl__dyear">${esc(timeline[0].year)}</p><h3>${esc(timeline[0].title)}</h3><p>${esc(timeline[0].text)}</p></div>
</section>

<section id="fata-in-fata" class="cmp" aria-labelledby="cmp-h">
  <header class="sec-head"><h2 id="cmp-h">Decebal și <em>Traian</em></h2><p>Trage de mâner ca să vezi mai bine una dintre părți. Pe telefon sau cu tastatura, folosește cursorul de sub tabel.</p></header>
  <div class="cmp__stage" style="--split:50%">
    <div class="cmp__side cmp__side--l"><p class="cmp__role">${esc(compare.left.role)}</p><h3>${esc(compare.left.name)}</h3><dl>${cmpRows('l')}</dl></div>
    <div class="cmp__side cmp__side--r"><p class="cmp__role">${esc(compare.right.role)}</p><h3>${esc(compare.right.name)}</h3><dl>${cmpRows('r')}</dl></div>
    <div class="cmp__handle" aria-hidden="true"><span></span></div>
  </div>
  <label class="cmp__range"><span>Echilibru între Decebal și Traian</span><input type="range" min="15" max="85" value="50" step="1"></label>
</section>

<section id="dictionar" class="dict" aria-labelledby="dict-h">
  <header class="sec-head"><h2 id="dict-h">Dicționar</h2>
  <label class="dict__search"><span>Caută un termen</span><input type="search" name="termen" autocomplete="off" spellcheck="false" placeholder="de exemplu, castru…"></label></header>
  <dl class="dict__list">${glossary.map(([t, d]) => `<div class="dict__item"><dt>${esc(t)}</dt><dd>${esc(d)}</dd></div>`).join('')}</dl>
  <p class="dict__empty" hidden>Niciun termen găsit. Încearcă alt cuvânt.</p>
</section>

<section id="stiai-ca" class="facts" aria-labelledby="facts-h">
  <header class="sec-head"><h2 id="facts-h">Știai <em>că…?</em></h2><p>Șase lucruri verificate. Apasă pe o carte ca s-o întorci.</p></header>
  <ul class="facts__grid">${facts.map((f, i) => `<li class="fact fact--${f.size}"><button type="button" class="fact__btn" aria-pressed="false"><span class="fact__face fact__front"><span class="fact__k" aria-hidden="true">${i + 1}</span><span class="fact__t">${esc(f.front)}</span><span class="fact__hint">Întoarce</span></span><span class="fact__face fact__back">${esc(f.back)}</span></button></li>`).join('')}</ul>
</section>

<section id="test" class="quiz" aria-labelledby="quiz-h">
  <header class="sec-head"><h2 id="quiz-h">Testează-te</h2><p>Zece întrebări. Afli imediat dacă ai răspuns corect și de ce.</p></header>
  <div class="quiz__bar" aria-hidden="true"><span></span></div>
  <form class="quiz__form" novalidate>${quizQ}
    <div class="quiz__nav"><button type="button" class="btn btn--primary quiz__next" disabled>Întrebarea următoare</button></div>
  </form>
  <div class="quiz__result" hidden aria-live="polite"><p class="quiz__score"></p><p class="quiz__msg"></p>
    <form class="quiz__save" hidden novalidate>
      <label for="q-name">Numele tău, pentru clasamentul clasei</label>
      <div class="quiz__saverow"><input id="q-name" name="nume" type="text" autocomplete="nickname" maxlength="40" spellcheck="false" placeholder="de exemplu, Ana M.…"><button type="submit" class="btn btn--primary">Salvează rezultatul</button></div>
      <p class="quiz__saved" aria-live="polite"></p>
    </form>
    <button type="button" class="btn quiz__retry">Reia testul</button></div>
</section>

<section id="rezultate" class="board" aria-labelledby="board-h">
  <header class="sec-head"><h2 id="board-h">Clasamentul <em>clasei</em></h2><p>Primele 10 rezultate salvate și cât de grele au fost întrebările pentru toată clasa.</p></header>
  <div class="board__body" hidden>
    <ol class="board__list"></ol>
    <p class="board__empty" hidden>Încă nu a salvat nimeni un rezultat. Fă testul și fii primul.</p>
    <dl class="board__stats"></dl>
  </div>
  <p class="board__off">Clasamentul funcționează când site-ul este pornit cu serverul inclus (comanda <code>npm start</code>). Deschis direct din fișier, testul merge, dar rezultatele nu se salvează.</p>
</section>

<section id="enciclopedie" class="enc" aria-labelledby="enc-h">
  <header class="sec-head"><h2 id="enc-h">Mergi <em>mai departe</em></h2><p>${enc.length} de pagini verificate despre oameni, bătălii, cetăți, credințe și provincia romană. Fiecare are un mini-test.</p></header>
  <ul class="enc__list">${enc.map((p) => `<li><a href="pagini/${p.slug}.html"><span>${esc(p.kicker)}</span><b>${esc(p.title)}</b></a></li>`).join('')}</ul>
  <p><a class="btn btn--primary" href="pagini/index.html">Deschide enciclopedia</a></p>
</section>

<section id="recapitulare" class="recap" aria-labelledby="recap-h">
  <header class="sec-head"><h2 id="recap-h">Lecția în <em>60 de secunde</em></h2><button type="button" class="btn recap__print">Tipărește recapitularea</button></header>
  <dl class="recap__list">${recap.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
</section>

<section id="surse" class="src" aria-labelledby="src-h">
  <header class="sec-head"><h2 id="src-h">Surse și credite</h2><p>Fiecare dată, nume și cifră de pe site a fost verificată în cel puțin două surse. Lista completă, cu nivelul de încredere, este în fișierul research.md.</p></header>
  <ol class="src__list">${sources.map(([t, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join('')}</ol>
  <h3>Imagini, fonturi și cod</h3>
  <ul class="src__credits">
    <li>Toate imaginile și scenele 3D sunt originale, generate în cod (Three.js, canvas, SVG). Reliefurile de pe friză sunt desene noi, nu copii ale Columnei.</li>
    <li>Fonturi: Cormorant Garamond și Source Sans 3, licență SIL Open Font License.</li>
    <li>Biblioteci: three.js (licență MIT) și GSAP cu ScrollTrigger (licență standard GSAP, gratuită).</li>
    <li>Sunetul ambiental este generat în browser, nu este o înregistrare.</li>
  </ul>
</section>`;
}
