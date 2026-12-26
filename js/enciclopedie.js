// Pagina cu toate articolele: cautarea si pasaportul dacic.

const carduri = document.querySelectorAll('.card');
const categorii = document.querySelectorAll('.categorie');

// ---------- cautarea ----------
const cauta = document.querySelector('#cauta');

cauta.addEventListener('input', function () {
  const cuvant = faraDiacritice(cauta.value.trim());
  let gasite = 0;

  for (const card of carduri) {
    card.hidden = !faraDiacritice(card.dataset.cuvinte).includes(cuvant);
    if (!card.hidden) gasite++;
  }
  // ascund si categoriile care au ramas goale
  for (const categorie of categorii) {
    categorie.hidden = categorie.querySelectorAll('.card:not([hidden])').length === 0;
  }

  let mesaj = '';
  if (cuvant !== '') mesaj = gasite === 1 ? 'O pagină găsită.' : gasite + ' pagini găsite.';
  document.querySelector('.cauta-numar').textContent = mesaj;
  document.querySelector('.cauta-nimic').hidden = gasite > 0;
});

// ---------- pasaportul ----------
const ranguri = [
  { pagini: 0, nume: 'Călător la Dunăre' },
  { pagini: 3, nume: 'Comatus, pletosul curajos' },
  { pagini: 8, nume: 'Pileatus, purtător de căciulă' },
  { pagini: 15, nume: 'Tarabostes, nobil dac' },
  { pagini: 24, nume: 'Mare preot al lui Zalmoxis' },
  { pagini: carduri.length, nume: 'Rege al Daciei' },
];

// o insigna pentru fiecare categorie (cheia e id-ul categoriei din HTML)
const insigne = {
  oameni: 'Sfetnicul regilor',
  razboaie: 'Veteran de la Tapae',
  locuri: 'Ucenicul lui Apolodor',
  armate: 'Purtătorul de draco',
  daci: 'Păzitorul aurului',
  dacia: 'Cetățean al Ulpiei',
  unelte: 'Cronicarul Columnei',
};

function numeCard(card) {
  return card.querySelector('a').getAttribute('href').replace('.html', '');
}

function testTrecut(pagina) {
  const test = progres.quiz[pagina];
  return !test || test[0] >= test[1] / 2;
}

function adaugaInsigna(nume, castigata, cum) {
  const li = document.createElement('li');
  if (castigata) li.className = 'castigata';
  li.innerHTML = '<b>' + nume + '</b><small>' + (castigata ? 'Câștigată!' : cum) + '</small>';
  document.querySelector('.pasaport-insigne').append(li);
}

function arataPasaportul() {
  // cate pagini sunt citite si cate teste sunt perfecte
  let citite = 0;
  for (const card of carduri) {
    const pagina = numeCard(card);
    const citita = pagina in progres.read;
    if (citita) citite++;
    card.classList.toggle('citit', citita);
  }
  const teste = Object.values(progres.quiz);
  const perfecte = teste.filter((t) => t[0] === t[1]).length;

  let rang = '';
  for (const r of ranguri) {
    if (citite >= r.pagini) rang = r.nume;
  }

  const textTeste = teste.length === 1 ? 'un test' : teste.length + ' teste';
  document.querySelector('.pasaport-rang').textContent = rang;
  document.querySelector('.pasaport-rezumat').textContent =
    'Ai citit ' + citite + ' din ' + carduri.length + ' de pagini și ai rezolvat ' + textTeste + ' (' + perfecte + ' fără nicio greșeală).';
  document.querySelector('.pasaport-bara i').style.width = (citite / carduri.length) * 100 + '%';

  document.querySelector('.pasaport-insigne').innerHTML = '';
  for (const categorie of categorii) {
    let toate = true;
    for (const card of categorie.querySelectorAll('.card')) {
      const pagina = numeCard(card);
      if (!(pagina in progres.read) || !testTrecut(pagina)) toate = false;
    }
    const titlu = categorie.querySelector('h2').textContent;
    adaugaInsigna(insigne[categorie.id], toate, 'Citește toate paginile din „' + titlu + '” și treci testele.');
  }

  const testFinal = progres.quiz['test-final'];
  adaugaInsigna('Dacicus', testFinal && testFinal[0] === testFinal[1], 'Răspunde corect la toate întrebările din Testul final.');
  adaugaInsigna('Optimus, cel mai bun', perfecte >= carduri.length, 'Fă fără greșeală mini-testul de pe fiecare pagină.');
}

document.querySelector('.pasaport-sterge').addEventListener('click', function () {
  if (confirm('Ștergi tot progresul salvat în acest browser?')) {
    progres = { read: {}, quiz: {} };
    salveazaProgresul();
    arataPasaportul();
  }
});
arataPasaportul();
