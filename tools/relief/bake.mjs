// Bake the slabs → assets/relief/*.webp (lit pictures) and js/relief/*.js (normal + height maps the browser lights live).
// Usage: node tools/relief/bake.mjs [ids|all]    Needs Python with Pillow for the WebP files. ~20 s for everything.
import fs from 'node:fs'; import path from 'node:path'; import os from 'node:os'; import { fileURLToPath } from 'node:url'; import { spawn, spawnSync } from 'node:child_process';
import { carve, SCENES } from './scenes.mjs'; import { ART } from './art.mjs'; import { light } from './preview.mjs';
const here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../..'), me = fileURLToPath(import.meta.url);
const all = [...Object.keys(SCENES), ...Object.keys(ART).map((k) => 'art:' + k)];
const ask = process.argv[2] || 'all';
const webp = (raw, w, h, mode, q, out) => { const r = spawnSync('python', ['-I', '-c', 'import sys;from PIL import Image;a=sys.argv;Image.frombytes(a[1],(int(a[2]),int(a[3])),sys.stdin.buffer.read()).save(a[5],"WEBP",quality=int(a[4]),method=6)', mode, w, h, q, out].map(String), { input: raw, maxBuffer: 1e9 }); if (r.status) throw new Error(String(r.stderr)); };

if (process.argv[3] !== '--one') {
  const ids = ask === 'all' ? all : ask.split(','), n = Math.max(1, Math.min(6, os.cpus().length - 2)); let i = 0, bad = 0;
  await Promise.all(Array.from({ length: n }, async () => { while (i < ids.length) { const id = ids[i++]; await new Promise((ok) => spawn(process.execPath, [me, id, '--one'], { stdio: 'inherit' }).on('exit', (c) => { if (c) bad++; ok(); })); } }));
  if (bad) process.exit(1);
} else if (ask.startsWith('art:')) {
  const k = ask.slice(4), a = ART[k]; let S;
  if (a.from) { const [id, x0, x1] = a.from, c = SCENES[id], W = Math.round((960 * c.w) / (x1 - x0)), F = carve(id, 2, W), hh = Math.min(720, F.Hh), ox = Math.round(x0 * F.k), oy = F.Hh - hh, h = new Float32Array(960 * hh); for (let y = 0; y < hh; y++) for (let x = 0; x < 960; x++) h[y * 960 + x] = F.h[(y + oy) * F.W + Math.min(F.W - 1, x + ox)]; S = { W: 960, Hh: hh, k: F.k, h }; } else S = carve(a, 2);
  const px = light(S, null, { lx: 0.3, ly: 0.95, lz: 0.55, gain: 1.25 }); fs.mkdirSync(path.join(root, 'assets/art'), { recursive: true }); webp(px, S.W, S.Hh, 'RGB', 80, path.join(root, `assets/art/${k}.webp`)); console.log(ask, S.W + '×' + S.Hh);
} else {
  const S = carve(ask, 2), { W, Hh, h, k } = S, n = Buffer.alloc(W * Hh * 2);
  for (let y = 0; y < Hh; y++) for (let x = 0; x < W; x++) { const xl = Math.max(0, x - 1), xr = Math.min(W - 1, x + 1), yu = Math.max(0, y - 1), yd = Math.min(Hh - 1, y + 1), nx = (-(h[y * W + xr] - h[y * W + xl]) * k) / 2, ny = (-(h[yd * W + x] - h[yu * W + x]) * k) / 2, l = Math.hypot(nx, ny, 1); n[y * W + x] = Math.round(127.5 + (nx / l) * 127); n[(y + Hh) * W + x] = Math.round(127.5 + (ny / l) * 127); }
  let lo = 1e9, hi = -1e9; for (const v of h) { if (v < lo) lo = v; if (v > hi) hi = v; } const w2 = W >> 1, h2 = Hh >> 1, z = Buffer.alloc(w2 * h2); for (let y = 0; y < h2; y++) for (let x = 0; x < w2; x++) z[y * w2 + x] = Math.round(((h[y * 2 * W + x * 2] + h[(y * 2 + 1) * W + x * 2 + 1]) / 2 - lo) / (hi - lo) * 255);
  const tn = path.join(os.tmpdir(), `n-${ask}.webp`), tz = path.join(os.tmpdir(), `z-${ask}.webp`); webp(n, W, Hh * 2, 'L', 72, tn); webp(z, w2, h2, 'L', 82, tz); const uri = (f) => 'data:image/webp;base64,' + fs.readFileSync(f).toString('base64');
  for (const d of ['js/relief', 'assets/relief']) fs.mkdirSync(path.join(root, d), { recursive: true });
  fs.writeFileSync(path.join(root, `js/relief/${ask}.js`), `(window.RELIEF=window.RELIEF||{})[${JSON.stringify(ask)}]=${JSON.stringify({ w: W, h: Hh, k: +k.toFixed(2), lo: +lo.toFixed(4), hi: +hi.toFixed(4), n: uri(tn), z: uri(tz) })};`);
  webp(light(S, null, { lx: 0.42, ly: 0.95, lz: 0.6, ember: ask === 'asediu' }), W, Hh, 'RGB', 76, path.join(root, `assets/relief/${ask}.webp`)); fs.rmSync(tn); fs.rmSync(tz); console.log(ask, W + '×' + Hh, Math.round(fs.statSync(path.join(root, `js/relief/${ask}.js`)).size / 1024) + ' KB');
}
