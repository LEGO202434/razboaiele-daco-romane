// Serverul site-ului. Pornire: npm start
// Trimite paginile catre browser si salveaza rezultatele testului in baza de date.
const http = require('http');
const fs = require('fs');
const os = require('os');
const path = require('path');
const baza = require('./baza.js');
const intrebari = require('../js/intrebari.js');

const PORT = 8765;
const RADACINA = path.join(__dirname, '..');

// doar fisierele astea pot fi vazute din browser (nu si baza de date)
const PERMISE = ['index.html', 'css', 'js', 'imagini', 'pagini', 'arhiva'];

const TIPURI = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
};

function trimiteJson(res, cod, date) {
  res.writeHead(cod, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(date));
}

function trimiteFisier(res, adresa) {
  let cale = path.normalize(decodeURIComponent(adresa)).replace(/^[\\/]+/, '');
  if (cale === '' || cale === '.') cale = 'index.html';

  const primulFolder = cale.split(path.sep)[0];
  let fisier = path.join(RADACINA, cale);
  if (cale.endsWith(path.sep)) fisier = path.join(fisier, 'index.html');

  if (!PERMISE.includes(primulFolder)) {
    trimiteJson(res, 404, { error: 'Pagina nu există.' });
    return;
  }
  fs.readFile(fisier, function (eroare, continut) {
    if (eroare) {
      trimiteJson(res, 404, { error: 'Pagina nu există.' });
      return;
    }
    res.writeHead(200, { 'Content-Type': TIPURI[path.extname(fisier)] || 'application/octet-stream' });
    res.end(continut);
  });
}

// nu ma bazez pe ce trimite browserul: verific numele si calculez scorul aici
function salveazaRezultat(res, text) {
  let date;
  try {
    date = JSON.parse(text);
  } catch {
    trimiteJson(res, 400, { error: 'Cererea nu a putut fi citită.' });
    return;
  }

  const nume = String(date?.name || '').trim();
  const raspunsuri = date?.answers;
  if (nume.length < 2 || nume.length > 40) {
    trimiteJson(res, 400, { error: 'Scrie un nume între 2 și 40 de caractere.' });
    return;
  }
  if (!Array.isArray(raspunsuri) || raspunsuri.length !== intrebari.length || !raspunsuri.every(Number.isInteger)) {
    trimiteJson(res, 400, { error: 'Răspunsurile nu sunt complete.' });
    return;
  }

  const corecte = raspunsuri.map((ales, i) => (ales === intrebari[i].corect ? 1 : 0));
  const loc = baza.salveaza(nume, raspunsuri, corecte);
  trimiteJson(res, 201, { rank: loc });
}

// cel mult 10 salvari pe minut de la acelasi calculator
let salvari = {};
setInterval(function () {
  salvari = {};
}, 60000);

const server = http.createServer(function (req, res) {
  const adresa = req.url.split('?')[0];

  if (adresa === '/api/health') {
    trimiteJson(res, 200, { ok: true });
  } else if (adresa === '/api/results' && req.method === 'GET') {
    trimiteJson(res, 200, baza.clasament());
  } else if (adresa === '/api/results' && req.method === 'POST') {
    const ip = req.socket.remoteAddress;
    salvari[ip] = (salvari[ip] || 0) + 1;
    if (salvari[ip] > 10) {
      trimiteJson(res, 429, { error: 'Prea multe salvări într-un minut. Mai așteaptă puțin.' });
      return;
    }

    // corpul cererii vine pe bucati
    let text = '';
    req.setEncoding('utf8');
    req.on('data', function (bucata) {
      text += bucata;
      if (text.length > 4000) req.destroy(); // un test normal are sub 200 de caractere
    });
    req.on('end', function () {
      salveazaRezultat(res, text);
    });
  } else {
    try {
      trimiteFisier(res, adresa);
    } catch {
      trimiteJson(res, 400, { error: 'Adresă greșită.' });
    }
  }
});

server.listen(PORT, function () {
  console.log('Site pornit: http://localhost:' + PORT);

  // adresa pentru telefoanele de pe acelasi Wi-Fi
  for (const placa of Object.values(os.networkInterfaces()).flat()) {
    if (placa.family === 'IPv4' && !placa.internal) {
      console.log('De pe telefon: http://' + placa.address + ':' + PORT);
    }
  }
  console.log('Oprești serverul cu Ctrl+C.');
});
