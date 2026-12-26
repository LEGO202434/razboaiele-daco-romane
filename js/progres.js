const numePagina = location.pathname.split('/').pop().replace('.html', '') || 'index';

let progres = {};
try {
  progres = JSON.parse(localStorage.getItem('dacia-pasaport')) || {};
} catch {}
progres.read = progres.read || {};
progres.quiz = progres.quiz || {};

function salveazaProgresul() {
  try {
    localStorage.setItem('dacia-pasaport', JSON.stringify(progres));
  } catch {}
}

function faraDiacritice(text) {
  return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}
