// Codul comun pentru paginile din enciclopedie.

// ---------- bara de sus arata cat ai citit, iar cuprinsul arata unde esti ----------
const baraCitire = document.querySelector('.bara-citire i');
const linkuriCuprins = document.querySelectorAll('.cuprins a');

function laDerulare() {
  const pagina = document.documentElement;
  const inaltime = pagina.scrollHeight - innerHeight;
  baraCitire.style.width = (scrollY / inaltime) * 100 + '%';

  // sectiunea curenta e ultima care a trecut de primii 200 de pixeli ai ecranului
  let curent = null;
  for (const link of linkuriCuprins) {
    const sectiune = document.querySelector(link.getAttribute('href'));
    if (sectiune.getBoundingClientRect().top < 200) curent = link;
  }
  for (const link of linkuriCuprins) {
    link.classList.toggle('activ', link === curent);
  }

  // am ajuns la surse, deci pagina a fost citita
  const surse = document.querySelector('.surse');
  if (surse && surse.getBoundingClientRect().top < innerHeight && !progres.read[numePagina]) {
    progres.read[numePagina] = 1;
    salveazaProgresul();
  }
}
addEventListener('scroll', laDerulare);
laDerulare();

// ---------- mini-testul de la sfarsitul paginii ----------
const intrebariPagina = document.querySelectorAll('.mini-intrebare');
let raspunse = 0;
let corecte = 0;

for (const intrebare of intrebariPagina) {
  const butoane = intrebare.querySelectorAll('button');
  const corect = Number(intrebare.dataset.corect);

  butoane.forEach(function (buton, i) {
    buton.addEventListener('click', function () {
      for (const b of butoane) b.disabled = true;
      butoane[corect].classList.add('corect');

      const explicatie = intrebare.querySelector('.mini-explicatie');
      explicatie.hidden = false;
      if (i === corect) {
        corecte++;
        explicatie.prepend('Corect. ');
      } else {
        buton.classList.add('gresit');
        explicatie.prepend('Nu chiar. ');
      }

      raspunse++;
      if (raspunse === intrebariPagina.length) terminaMiniTestul();
    });
  });
}

function terminaMiniTestul() {
  let mesaj = 'Mai citește o dată pagina și încearcă din nou.';
  if (corecte >= raspunse / 2) mesaj = 'Bine! Recitește ce ți-a scăpat.';
  if (corecte === raspunse) mesaj = 'Excelent!';
  document.querySelector('.mini-scor').textContent = 'Ai răspuns corect la ' + corecte + ' din ' + raspunse + '. ' + mesaj;

  // pastrez doar cel mai bun rezultat
  const vechi = progres.quiz[numePagina];
  if (!vechi || corecte >= vechi[0]) {
    progres.quiz[numePagina] = [corecte, raspunse];
  }
  progres.read[numePagina] = 1;
  salveazaProgresul();
}
