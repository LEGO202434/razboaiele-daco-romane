// Fiecare sculptura are 2 poze una peste alta: una luminata din stanga si una luminata din dreapta.
// Cand mut mouse-ul spre dreapta, poza de deasupra se vede din ce in ce mai tare.

const sculpturi = document.querySelectorAll('.sculptura');

for (const sculptura of sculpturi) {
  const dreapta = sculptura.querySelector('.lumina-dreapta');

  sculptura.addEventListener('pointermove', function (e) {
    dreapta.style.opacity = e.offsetX / sculptura.offsetWidth; // 0 = stanga, 1 = dreapta
  });
}
