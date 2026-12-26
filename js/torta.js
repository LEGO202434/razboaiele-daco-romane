// Torta de pe pagina principala.
// Fiecare sculptura are 3 poze identice, una luminata din stanga, una din mijloc si una din dreapta.
// Poza din mijloc se vede mereu, iar pe celelalte le fac mai vizibile cand torta ajunge in partea lor.

const faraAnimatii = matchMedia('(prefers-reduced-motion: reduce)').matches;

// x si y sunt intre 0 si 1 (0 = stanga sau sus, 1 = dreapta sau jos)
function mutaTorta(sculptura, x, y) {
  sculptura.querySelector('.lumina-stanga').style.opacity = Math.max(0, 1 - x * 2);
  sculptura.querySelector('.lumina-dreapta').style.opacity = Math.max(0, x * 2 - 1);

  const umbra = sculptura.querySelector('.umbra');
  umbra.style.setProperty('--x', x * 100 + '%');
  umbra.style.setProperty('--y', y * 100 + '%');
}

function urmaresteMouseul(sculptura) {
  sculptura.addEventListener('pointermove', function (e) {
    const cutie = sculptura.getBoundingClientRect();
    const x = (e.clientX - cutie.left) / cutie.width;
    const y = (e.clientY - cutie.top) / cutie.height;
    mutaTorta(sculptura, x, y);
  });
}

// sculptura mare de la inceput
const inceput = document.querySelector('.inceput-sculptura');
urmaresteMouseul(inceput);
mutaTorta(inceput, faraAnimatii ? 0.5 : 0, 0.3);
if (!faraAnimatii) {
  // torta intra din stanga si se opreste la mijloc
  setTimeout(function () {
    mutaTorta(inceput, 0.5, 0.3);
  }, 400);
}

// scenele din poveste: lumina trece peste ele cand derulezi pagina
const scene = document.querySelectorAll('.scena-sculptura');

function lumineazaScenele() {
  for (const scena of scene) {
    const cutie = scena.getBoundingClientRect();
    const seVede = cutie.bottom > 0 && cutie.top < innerHeight;
    if (seVede) {
      const x = 1 - cutie.bottom / (innerHeight + cutie.height);
      mutaTorta(scena, x, 0.3);
    }
  }
}

for (const scena of scene) {
  urmaresteMouseul(scena);
  mutaTorta(scena, 0.5, 0.3);
}
if (!faraAnimatii) {
  addEventListener('scroll', lumineazaScenele);
  lumineazaScenele();
}
