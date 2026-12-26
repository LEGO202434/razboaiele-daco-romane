const butonSunet = document.querySelector('.sunet');
let volum = null;
let pornit = false;

function creeazaVantul() {
  const audio = new AudioContext();

  const zgomot = audio.createBuffer(1, audio.sampleRate * 4, audio.sampleRate);
  const valori = zgomot.getChannelData(0);
  let ultima = 0;
  for (let i = 0; i < valori.length; i++) {
    ultima = (ultima + 0.02 * (Math.random() * 2 - 1)) / 1.02;
    valori[i] = ultima * 3;
  }
  const sursa = audio.createBufferSource();
  sursa.buffer = zgomot;
  sursa.loop = true;

  const filtru = audio.createBiquadFilter();
  filtru.type = 'lowpass';
  filtru.frequency.value = 500;

  volum = audio.createGain();
  volum.gain.value = 0;
  sursa.connect(filtru).connect(volum).connect(audio.destination);
  sursa.start();
}

butonSunet.addEventListener('click', function () {
  if (volum === null) creeazaVantul();
  pornit = !pornit;
  volum.gain.value = pornit ? 0.15 : 0;
  butonSunet.setAttribute('aria-pressed', pornit);
  butonSunet.querySelector('.sunet-stare').textContent = pornit ? 'pornit' : 'oprit';
});
