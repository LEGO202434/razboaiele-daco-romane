// Testul de 10 intrebari. Intrebarile sunt in intrebari.js.

const zonaIntrebare = document.querySelector('.test-intrebare');
const butonUrmatoarea = document.querySelector('.test-urmatoarea');
const zonaRezultat = document.querySelector('.test-rezultat');
const bara = document.querySelector('.test-bara span');

let nr = 0; // la ce intrebare suntem
let corecte = 0;
let raspunsuri = []; // ce a ales elevul la fiecare intrebare

function arataIntrebarea() {
  const q = intrebari[nr];

  let butoane = '';
  for (let i = 0; i < q.variante.length; i++) {
    butoane += '<button type="button" class="varianta">' + q.variante[i] + '</button>';
  }

  zonaIntrebare.innerHTML =
    '<p class="test-numar">Întrebarea ' + (nr + 1) + ' din ' + intrebari.length + '</p>' +
    '<h3 tabindex="-1">' + q.intrebare + '</h3>' +
    '<div class="variante">' + butoane + '</div>' +
    '<div class="test-explicatie" aria-live="polite"></div>';

  zonaIntrebare.querySelectorAll('.varianta').forEach(function (buton, i) {
    buton.addEventListener('click', function () {
      verifica(i);
    });
  });

  butonUrmatoarea.disabled = true;
  butonUrmatoarea.textContent = nr === intrebari.length - 1 ? 'Vezi rezultatul' : 'Întrebarea următoare';
  bara.style.width = (nr / intrebari.length) * 100 + '%';
}

function verifica(ales) {
  const q = intrebari[nr];
  const butoane = zonaIntrebare.querySelectorAll('.varianta');
  const explicatie = zonaIntrebare.querySelector('.test-explicatie');

  raspunsuri.push(ales);
  for (const buton of butoane) {
    buton.disabled = true;
  }
  butoane[q.corect].classList.add('corect');

  if (ales === q.corect) {
    corecte++;
    explicatie.innerHTML = '<p class="verdict-bun">Corect.</p><p>' + q.explicatie + '</p>';
  } else {
    butoane[ales].classList.add('gresit');
    explicatie.innerHTML = '<p class="verdict-rau">Nu chiar.</p><p>' + q.explicatie + '</p>';
  }

  butonUrmatoarea.disabled = false;
  butonUrmatoarea.focus({ preventScroll: true });
}

function arataRezultatul() {
  let mesaj = 'Recitește lecția de mai sus, apoi reia testul.';
  if (corecte >= 4) mesaj = 'Ești pe drumul bun. Recitește lecția și încearcă din nou.';
  if (corecte >= 7) mesaj = 'Foarte bine. Recitește explicațiile la întrebările greșite.';
  if (corecte === intrebari.length) mesaj = 'Perfect. Știi lecția foarte bine.';

  document.querySelector('.test-scor').textContent =
    'Ai răspuns corect la ' + corecte + ' din ' + intrebari.length + ' întrebări.';
  document.querySelector('.test-mesaj').textContent = mesaj;
  bara.style.width = '100%';
  zonaIntrebare.hidden = true;
  butonUrmatoarea.hidden = true;
  zonaRezultat.hidden = false;
  pregatesteSalvarea(raspunsuri); // functia e in clasament.js
}

function incepeTestul() {
  nr = 0;
  corecte = 0;
  raspunsuri = [];
  zonaIntrebare.hidden = false;
  butonUrmatoarea.hidden = false;
  zonaRezultat.hidden = true;
  arataIntrebarea();
}

butonUrmatoarea.addEventListener('click', function () {
  nr++;
  if (nr < intrebari.length) {
    arataIntrebarea();
    zonaIntrebare.querySelector('h3').focus({ preventScroll: true });
  } else {
    arataRezultatul();
  }
});

document.querySelector('.test-reia').addEventListener('click', incepeTestul);
incepeTestul();
