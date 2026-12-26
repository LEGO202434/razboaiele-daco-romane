// Ce pagini a citit elevul si ce teste a facut. Se tine minte doar in browserul lui.

const numePagina = location.pathname.split('/').pop().replace('.html', '') || 'index';

let progres = {};
try {
  progres = JSON.parse(localStorage.getItem('dacia-pasaport')) || {};
} catch {
  // in modul privat localStorage poate fi blocat, atunci progresul nu se salveaza
}
progres.read = progres.read || {}; // read['decebal'] = 1 daca pagina a fost citita
progres.quiz = progres.quiz || {}; // quiz['decebal'] = [raspunsuri corecte, cate intrebari]

function salveazaProgresul() {
  try {
    localStorage.setItem('dacia-pasaport', JSON.stringify(progres));
  } catch {
    // la fel ca mai sus
  }
}

function faraDiacritice(text) {
  return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}
