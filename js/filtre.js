// Filtrele de pe paginile Cronologie si Glosar.

// butoanele care aleg perioada
const perioade = document.querySelectorAll('.perioade button');
const evenimente = document.querySelectorAll('.evenimente li');

for (const buton of perioade) {
  buton.addEventListener('click', function () {
    for (const b of perioade) {
      b.setAttribute('aria-pressed', b === buton);
    }
    for (const eveniment of evenimente) {
      const toate = buton.dataset.perioada === 'all';
      eveniment.hidden = !toate && eveniment.dataset.perioada !== buton.dataset.perioada;
    }
  });
}

// cautarea in glosar
const cautaGlosar = document.querySelector('.glosar-cauta');
if (cautaGlosar) {
  cautaGlosar.addEventListener('input', function () {
    const cuvant = faraDiacritice(cautaGlosar.value.trim());
    for (const termen of document.querySelectorAll('.glosar > div')) {
      termen.hidden = !faraDiacritice(termen.textContent).includes(cuvant);
    }
  });
}
