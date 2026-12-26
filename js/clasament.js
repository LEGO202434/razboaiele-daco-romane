// Clasamentul clasei.
// Daca site-ul e pornit cu "npm start", rezultatele merg pe server, in baza de date.
// Altfel le tin in localStorage, adica doar in browserul de pe acest dispozitiv.

const formular = document.querySelector('.test-salveaza');
const campNume = document.querySelector('#nume-elev');
const mesajSalvare = document.querySelector('.test-salvat');
const listaClasament = document.querySelector('.clasament-lista');

let areServer = false;

// ---------- varianta fara server ----------
function citesteLocal() {
  try {
    return JSON.parse(localStorage.getItem('dacia-rezultate')) || [];
  } catch {
    return [];
  }
}

function salveazaLocal(nume, raspunsuri) {
  const rezultate = citesteLocal();
  // 1 pentru raspuns bun, 0 pentru raspuns gresit
  const marks = raspunsuri.map((ales, i) => (ales === intrebari[i].corect ? 1 : 0));
  const score = marks.filter((m) => m === 1).length;

  rezultate.push({ name: nume, score: score, total: intrebari.length, marks: marks, created_at: new Date().toISOString() });
  localStorage.setItem('dacia-rezultate', JSON.stringify(rezultate));

  // locul in clasament = cati au un scor cel putin la fel de bun (eu sunt ultimul venit)
  return rezultate.filter((r) => r.score >= score).length;
}

function clasamentLocal() {
  const rezultate = citesteLocal();
  let suma = 0;
  const greseli = intrebari.map(() => 0);

  for (const r of rezultate) {
    suma += r.score;
    r.marks.forEach((m, i) => {
      if (m === 0) greseli[i]++;
    });
  }

  const ceaMaiGrea = greseli.indexOf(Math.max(...greseli));
  return {
    primii: rezultate.sort((a, b) => b.score - a.score).slice(0, 10),
    numar: rezultate.length,
    media: rezultate.length ? suma / rezultate.length : 0,
    intrebareGrea: ceaMaiGrea,
    procent: rezultate.length ? Math.round(100 - (greseli[ceaMaiGrea] / rezultate.length) * 100) : 0,
  };
}

// ---------- afisarea ----------
function adauga(parinte, tag, text) {
  const element = document.createElement(tag);
  element.textContent = text; // textContent, nu innerHTML, pentru ca numele e scris de utilizator
  parinte.append(element);
  return element;
}

async function arataClasamentul() {
  let date = clasamentLocal();
  if (areServer) {
    const raspuns = await fetch('api/results');
    date = await raspuns.json();
  }

  listaClasament.innerHTML = '';
  for (const r of date.primii) {
    const rand = adauga(listaClasament, 'li', '');
    adauga(rand, 'span', r.name);
    adauga(rand, 'b', r.score + ' / ' + r.total);
  }
  document.querySelector('.clasament-gol').hidden = date.numar > 0;

  const statistici = document.querySelector('.clasament-statistici');
  statistici.innerHTML = '';
  adauga(statistici, 'dt', 'Teste salvate');
  adauga(statistici, 'dd', date.numar);
  if (date.numar > 0) {
    adauga(statistici, 'dt', 'Media clasei');
    adauga(statistici, 'dd', date.media.toFixed(1).replace('.', ',') + ' din ' + intrebari.length);
    adauga(statistici, 'dt', 'Cea mai grea întrebare');
    adauga(statistici, 'dd', intrebari[date.intrebareGrea].intrebare + ' (' + date.procent + '% au răspuns corect)');
  }
}

// ---------- salvarea, dupa ce se termina testul ----------
let raspunsuriDeSalvat = [];

function pregatesteSalvarea(raspunsuri) {
  raspunsuriDeSalvat = raspunsuri;
  mesajSalvare.textContent = '';
  formular.querySelector('button').disabled = false;
}

formular.addEventListener('submit', async function (e) {
  e.preventDefault(); // sa nu se reincarce pagina
  const nume = campNume.value.trim();
  if (nume.length < 2) {
    mesajSalvare.textContent = 'Scrie un nume de cel puțin 2 litere.';
    return;
  }

  try {
    let loc;
    if (areServer) {
      const raspuns = await fetch('api/results', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: nume, answers: raspunsuriDeSalvat }),
      });
      const date = await raspuns.json();
      if (!raspuns.ok) {
        mesajSalvare.textContent = date.error;
        return;
      }
      loc = date.rank;
    } else {
      loc = salveazaLocal(nume, raspunsuriDeSalvat);
    }
    formular.querySelector('button').disabled = true;
    mesajSalvare.textContent = 'Salvat. Ești pe locul ' + loc + ' în clasament.';
    arataClasamentul();
  } catch {
    mesajSalvare.textContent = 'Nu am putut salva rezultatul. Mai încearcă o dată.';
  }
});

// ---------- la pornire verific daca exista server ----------
async function pornesteClasamentul() {
  const poateAveaServer = location.protocol === 'http:'; // GitHub Pages e pe https, iar fisierul pe file://
  if (poateAveaServer) {
    try {
      const raspuns = await fetch('api/health');
      areServer = raspuns.ok;
    } catch {
      areServer = false;
    }
  }
  if (areServer) {
    document.querySelector('.clasament-nota').hidden = true;
  }
  arataClasamentul();
}
pornesteClasamentul();
