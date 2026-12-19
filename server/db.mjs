// Database: SQLite file built into Node (node:sqlite), no extra packages.
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const SCHEMA = `
PRAGMA journal_mode = WAL;
PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS results (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  name       TEXT    NOT NULL,
  score      INTEGER NOT NULL CHECK (score >= 0),
  total      INTEGER NOT NULL CHECK (total > 0),
  created_at TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
);
CREATE TABLE IF NOT EXISTS answers (
  result_id INTEGER NOT NULL REFERENCES results(id) ON DELETE CASCADE,
  question  INTEGER NOT NULL,
  chosen    INTEGER NOT NULL,
  correct   INTEGER NOT NULL CHECK (correct IN (0, 1)),
  PRIMARY KEY (result_id, question)
);
CREATE INDEX IF NOT EXISTS results_rank ON results (score DESC, id ASC);
`;

export function openDb(file) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const db = new DatabaseSync(file);
  db.exec(SCHEMA);

  const insResult = db.prepare('INSERT INTO results (name, score, total) VALUES (?, ?, ?)');
  const insAnswer = db.prepare('INSERT INTO answers (result_id, question, chosen, correct) VALUES (?, ?, ?, ?)');
  // same order as the leaderboard: higher score first, then whoever saved earlier
  const rankOf = db.prepare('SELECT COUNT(*) + 1 AS rank FROM results WHERE score > ? OR (score = ? AND id < ?)');
  const topQ = db.prepare('SELECT name, score, total, created_at FROM results ORDER BY score DESC, id ASC LIMIT ?');
  const summary = db.prepare('SELECT COUNT(*) AS count, ROUND(AVG(score), 1) AS average FROM results');
  const perQuestion = db.prepare('SELECT question, ROUND(100.0 * AVG(correct)) AS percent FROM answers GROUP BY question ORDER BY question');

  return {
    // one result and its 10 answers, written together
    saveResult(name, score, total, chosen, marks) {
      db.exec('BEGIN');
      try {
        const { lastInsertRowid: id } = insResult.run(name, score, total);
        chosen.forEach((c, i) => insAnswer.run(id, i, c, marks[i]));
        db.exec('COMMIT');
        return { id: Number(id), score, total, rank: rankOf.get(score, score, id).rank };
      } catch (e) { db.exec('ROLLBACK'); throw e; }
    },
    top(limit) { return topQ.all(limit); },
    stats(total) {
      const s = summary.get();
      const per = perQuestion.all();
      return { count: s.count, average: s.average, total, perQuestion: per.map((r) => ({ question: r.question, percent: r.percent })) };
    },
    close() { db.close(); },
  };
}
