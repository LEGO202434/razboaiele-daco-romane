// Back end: serves the site and a small JSON API that stores quiz results in SQLite.
// Start with:  npm start   (then open the address it prints, also from a phone on the same Wi‑Fi)
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { openDb } from './db.mjs';
import { quiz } from '../src/data/content.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PORT = Number(process.env.PORT) || 8765;
const HOST = process.env.HOST || '0.0.0.0'; // 0.0.0.0 = reachable from other devices on the local network
const db = openDb(path.join(ROOT, 'data', 'site.db'));

// ---------------------------------------------------------------- static files (only the site's own folders)
const PUBLIC = ['index.html', 'css/', 'js/', 'assets/', 'pagini/'];
const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.json': 'application/json' };

function serveStatic(req, res, urlPath) {
  let rel = decodeURIComponent(urlPath).replace(/^\/+/, '') || 'index.html';
  if (rel.endsWith('/')) rel += 'index.html';
  if (rel === 'pagini') rel = 'pagini/index.html';
  const file = path.resolve(ROOT, rel);
  rel = path.relative(ROOT, file).split(path.sep).join('/');
  if (rel.startsWith('..') || !PUBLIC.some((p) => (p.endsWith('/') ? rel.startsWith(p) : rel === p))) return send(res, 404, { error: 'Pagina nu există.' });
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) return send(res, 404, { error: 'Pagina nu există.' });
    res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream', 'Content-Length': st.size, 'Cache-Control': 'no-cache', 'X-Content-Type-Options': 'nosniff' });
    if (req.method === 'HEAD') return res.end();
    fs.createReadStream(file).pipe(res);
  });
}

// ---------------------------------------------------------------- helpers
function send(res, status, body) {
  const json = JSON.stringify(body);
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Content-Length': Buffer.byteLength(json), 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
  res.end(json);
}

function readJson(req, limit = 4096) {
  return new Promise((resolve, reject) => {
    let size = 0; const chunks = [];
    req.on('data', (c) => { size += c.length; if (size > limit) { reject(new Error('too_big')); req.destroy(); } else chunks.push(c); });
    req.on('end', () => { try { resolve(JSON.parse(Buffer.concat(chunks).toString('utf8'))); } catch { reject(new Error('bad_json')); } });
    req.on('error', reject);
  });
}

// at most 10 saved results per minute from one address
const hits = new Map();
function limited(ip) {
  const now = Date.now(), list = (hits.get(ip) || []).filter((t) => now - t < 60000);
  list.push(now); hits.set(ip, list);
  return list.length > 10;
}

// the score is computed here from the answer key, never trusted from the browser
const KEY = quiz.map((q) => (q.type === 'tf' ? (q.answer ? 0 : 1) : q.answer));
const NAME_RE = /^[\p{L}\p{N} .'-]{2,40}$/u;

function validate(body) {
  if (!body || typeof body !== 'object') return 'Date lipsă.';
  const name = typeof body.name === 'string' ? body.name.normalize('NFC').trim().replace(/\s+/g, ' ') : '';
  if (!NAME_RE.test(name)) return 'Scrie un nume între 2 și 40 de caractere (litere, cifre, spații).';
  const a = body.answers;
  if (!Array.isArray(a) || a.length !== KEY.length || !a.every((x, i) => Number.isInteger(x) && x >= 0 && x < (quiz[i].type === 'tf' ? 2 : quiz[i].options.length))) return 'Răspunsurile nu sunt complete.';
  return { name, answers: a };
}

// ---------------------------------------------------------------- API
async function api(req, res, url) {
  const route = `${req.method} ${url.pathname}`;
  if (route === 'GET /api/health') return send(res, 200, { ok: true, questions: KEY.length });

  if (route === 'POST /api/results') {
    const ip = req.socket.remoteAddress || '';
    if (limited(ip)) return send(res, 429, { error: 'Prea multe salvări într-un minut. Mai încearcă puțin mai târziu.' });
    let body;
    try { body = await readJson(req); } catch (e) { return send(res, e.message === 'too_big' ? 413 : 400, { error: 'Cererea nu a putut fi citită.' }); }
    const v = validate(body);
    if (typeof v === 'string') return send(res, 400, { error: v });
    const marks = v.answers.map((x, i) => (x === KEY[i] ? 1 : 0));
    const saved = db.saveResult(v.name, marks.reduce((s, m) => s + m, 0), KEY.length, v.answers, marks);
    return send(res, 201, saved);
  }

  if (route === 'GET /api/results') {
    const limit = Math.min(50, Math.max(1, parseInt(url.searchParams.get('limit'), 10) || 10));
    return send(res, 200, { top: db.top(limit), stats: db.stats(KEY.length) });
  }

  return send(res, 404, { error: 'Adresa API nu există.' });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  try {
    if (url.pathname.startsWith('/api/')) return await api(req, res, url);
    if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, { error: 'Metodă nepermisă.' });
    return serveStatic(req, res, url.pathname);
  } catch (err) {
    console.error(err);
    if (!res.headersSent) send(res, 500, { error: 'Eroare pe server.' });
  }
});

server.listen(PORT, HOST, () => {
  console.log(`\nSite pornit. Deschide în browser:\n  pe acest calculator:  http://localhost:${PORT}`);
  if (HOST === '0.0.0.0') {
    for (const [ifname, list] of Object.entries(os.networkInterfaces())) for (const n of list || []) {
      if (n.family === 'IPv4' && !n.internal && !/vEthernet|WSL|VirtualBox|VMware|docker/i.test(ifname)) console.log(`  pe telefon (același Wi‑Fi): http://${n.address}:${PORT}`);
    }
  }
  console.log('\nBaza de date: data/site.db   Oprește serverul cu Ctrl+C.\n');
});

for (const sig of ['SIGINT', 'SIGTERM']) process.on(sig, () => { server.close(); db.close(); process.exit(0); });
