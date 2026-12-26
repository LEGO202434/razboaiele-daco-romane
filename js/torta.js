// Lumina de pe sculpturi.
// Fiecare sculptura are 3 poze puse una peste alta: luminata din mijloc, din stanga si din dreapta.
// Poza din mijloc se vede mereu, pe celelalte doua le fac mai vizibile sau mai transparente.

const sculpturi = document.querySelectorAll('.inceput-sculptura, .scena-sculptura');

// x si y sunt in procente: x = 0 e in stanga, x = 100 e in dreapta
function lumineaza(sculptura, x, y) {
  const stanga = sculptura.querySelector('.lumina-stanga');
  const dreapta = sculptura.querySelector('.lumina-dreapta');
  const umbra = sculptura.querySelector('.umbra');

  if (x < 50) {
    stanga.style.opacity = 1 - x / 50;
    dreapta.style.opacity = 0;
  } else {
    stanga.style.opacity = 0;
    dreapta.style.opacity = x / 50 - 1;
  }

  // mut si cercul de lumina (e facut in style.css, la .umbra)
  umbra.style.setProperty('--x', x + '%');
  umbra.style.setProperty('--y', y + '%');
}

// cand misti mouse-ul sau degetul, lumina vine dupa el
sculpturi.forEach(function (sculptura) {
  sculptura.addEventListener('pointermove', function (e) {
    const x = (e.offsetX / sculptura.offsetWidth) * 100;
    const y = (e.offsetY / sculptura.offsetHeight) * 100;
    lumineaza(sculptura, x, y);
  });
});

// cand derulezi pagina, lumina trece peste sculpturi de la stanga la dreapta
window.addEventListener('scroll', function () {
  sculpturi.forEach(function (sculptura) {
    const sus = sculptura.getBoundingClientRect().top;
    if (sus > 0 && sus < window.innerHeight) {
      lumineaza(sculptura, 100 - (sus / window.innerHeight) * 100, 30);
    }
  });
});
