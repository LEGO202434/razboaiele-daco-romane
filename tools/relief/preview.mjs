// light a slab on the CPU: returns RGB bytes, or writes a PNG when `file` is given
import fs from 'node:fs'; import { PNG } from 'pngjs'; import { blur, fbm } from './slab.mjs';
export function light(S, file, { lx = 0.25, ly = 0.85, lz = 0.35, gain = 1, ember = false } = {}) {
  const warm = ember ? [1, 0.62, 0.34] : [1, 0.86, 0.66], rgb = file ? null : Buffer.alloc(S.W * S.Hh * 3), w = S.W, h = S.Hh, H = S.h, k = S.k, png = new PNG({ width: w, height: h }), near = blur(H, w, h, Math.round(0.02 * k)), far = blur(H, w, h, Math.round(0.07 * k));
  const Lx = lx * w, Ly = (1 - ly) * h, Lz = lz * h;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x, xl = Math.max(0, x - 1), xr = Math.min(w - 1, x + 1), yu = Math.max(0, y - 1), yd = Math.min(h - 1, y + 1);
    const nx = -(H[y * w + xr] - H[y * w + xl]) * k / 2, ny = -(H[yd * w + x] - H[yu * w + x]) * k / 2, l = Math.hypot(nx, ny, 1);
    let vx = Lx - x, vy = Ly - y; const vz = Lz - H[i] * k, d = Math.hypot(vx, vy, vz); let df = Math.max(0, (nx * vx + ny * vy + vz) / l / d);
    let sh = 1; const dl = Math.hypot(vx, vy) || 1, sx = vx / dl, sy = vy / dl, sl = vz / dl; for (let t = 2; t < 0.3 * k; t += Math.max(1, t * 0.05)) { const X = Math.round(x + sx * t), Y = Math.round(y + sy * t); if (X < 0 || Y < 0 || X >= w || Y >= h) break; const g = H[Y * w + X] * k - (H[i] * k + sl * t); if (g > 0) sh = Math.min(sh, Math.max(0, 1 - g / (t * 0.12 + 1))); }
    const ao = Math.min(1.12, Math.max(0.25, 1 + (H[i] - near[i]) * 9 + (H[i] - far[i]) * 5)), fall = 1 / (1 + (d / (h * 0.9)) ** 2), t = 0.93 + 0.16 * fbm(x / k * 9, y / k * 9, 4);
    const e = (df * (0.2 + 0.8 * sh) * fall * 2.1 * gain + 0.07) * ao * t, base = [0.9, 0.84, 0.75]; for (let c = 0; c < 3; c++) { const v = 255 * Math.min(1, (1 - Math.exp(-e * 1.5 * base[c] * lerp1(warm[c], 1, 0.35))) ** 0.8); if (rgb) rgb[i * 3 + c] = v; else png.data[i * 4 + c] = v; } png.data[i * 4 + 3] = 255;
  }
  if (rgb) return rgb;
  fs.writeFileSync(file, PNG.sync.write(png));
}
const lerp1 = (a, b, t) => a + (b - a) * t;
