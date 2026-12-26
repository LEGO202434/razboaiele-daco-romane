const meniu = document.querySelector('.meniu');
const lectie = document.querySelector('#lectie');

function coloreazaMeniul() {
  const inceputulLectiei = lectie.getBoundingClientRect().top;
  meniu.classList.toggle('meniu-negru', scrollY > innerHeight - 100);
  meniu.classList.toggle('meniu-alb', inceputulLectiei < 70);
}
addEventListener('scroll', coloreazaMeniul);
coloreazaMeniul();

const ani = document.querySelectorAll('.cronologie-punct');
const detalii = document.querySelector('#cronologie-detalii');

for (const an of ani) {
  an.addEventListener('click', function () {
    for (const altul of ani) {
      altul.setAttribute('aria-pressed', altul === an);
    }
    detalii.querySelector('.cronologie-an-mare').textContent = an.querySelector('.cronologie-an').textContent;
    detalii.querySelector('h3').textContent = an.querySelector('.cronologie-nume').textContent;
    detalii.querySelector('.cronologie-text').textContent = an.dataset.text;
  });
}

const cursor = document.querySelector('.comparatie-cursor input');
const comparatie = document.querySelector('.comparatie-tabel');

cursor.addEventListener('input', function () {
  comparatie.style.setProperty('--stanga', cursor.value + '%');
  comparatie.classList.toggle('doar-decebal', cursor.value > 62);
  comparatie.classList.toggle('doar-traian', cursor.value < 38);
});

const cautare = document.querySelector('#cauta-termen');
const termeni = document.querySelectorAll('.dictionar-termen');

function faraDiacritice(text) {
  return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

cautare.addEventListener('input', function () {
  const cuvant = faraDiacritice(cautare.value.trim());
  let gasite = 0;
  for (const termen of termeni) {
    const sePotriveste = faraDiacritice(termen.textContent).includes(cuvant);
    termen.hidden = !sePotriveste;
    if (sePotriveste) gasite++;
  }
  document.querySelector('.dictionar-gol').hidden = gasite > 0;
});

for (const cartonas of document.querySelectorAll('.cartonas-buton')) {
  cartonas.addEventListener('click', function () {
    const intors = cartonas.getAttribute('aria-pressed') === 'true';
    cartonas.setAttribute('aria-pressed', !intors);
  });
}

document.querySelector('.recapitulare-tipar').addEventListener('click', function () {
  document.body.classList.add('doar-recapitularea');
  print();
  document.body.classList.remove('doar-recapitularea');
});
