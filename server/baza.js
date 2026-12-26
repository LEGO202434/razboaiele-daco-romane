const fs = require('fs');
const path = require('path');
const { DatabaseSync } = require('node:sqlite');

const folder = path.join(__dirname, '..', 'data');
fs.mkdirSync(folder, { recursive: true });
const db = new DatabaseSync(path.join(folder, 'site.db'));

db.exec(`
  CREATE TABLE IF NOT EXISTS results (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    name       TEXT    NOT NULL,
    score      INTEGER NOT NULL,
    total      INTEGER NOT NULL,
    created_at TEXT    NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
  CREATE TABLE IF NOT EXISTS answers (
    result_id INTEGER NOT NULL REFERENCES results(id),
    question  INTEGER NOT NULL,
    chosen    INTEGER NOT NULL,
    correct   INTEGER NOT NULL,
    PRIMARY KEY (result_id, question)
  );
`);

function salveaza(nume, raspunsuri, corecte) {
  const scor = corecte.filter((c) => c === 1).length;

  const rezultat = db
    .prepare('INSERT INTO results (name, score, total) VALUES (?, ?, ?)')
    .run(nume, scor, raspunsuri.length);

  const adaugaRaspuns = db.prepare('INSERT INTO answers (result_id, question, chosen, correct) VALUES (?, ?, ?, ?)');
  for (let i = 0; i < raspunsuri.length; i++) {
    adaugaRaspuns.run(rezultat.lastInsertRowid, i, raspunsuri[i], corecte[i]);
  }

  return db.prepare('SELECT COUNT(*) AS loc FROM results WHERE score >= ?').get(scor).loc;
}

function clasament() {
  const total = db.prepare('SELECT COUNT(*) AS numar, AVG(score) AS media FROM results').get();
  const grea = db
    .prepare('SELECT question, ROUND(AVG(correct) * 100) AS procent FROM answers GROUP BY question ORDER BY procent LIMIT 1')
    .get();

  return {
    primii: db.prepare('SELECT name, score, total FROM results ORDER BY score DESC, id LIMIT 10').all(),
    numar: total.numar,
    media: total.media || 0,
    intrebareGrea: grea ? grea.question : 0,
    procent: grea ? grea.procent : 0,
  };
}

module.exports = { salveaza, clasament };
