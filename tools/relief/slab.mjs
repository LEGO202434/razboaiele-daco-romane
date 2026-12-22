// A tiny digital sculptor: builds a bas-relief height field from soft primitives (Node only, used by bake.mjs).
// Units: 1 = height of a standing man. x → right, y → up from the ground line, z → out of the stone.
const NONE = -1e9;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, t) => a + (b - a) * t;
const sstep = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export const rng = (s) => () => { s |= 0; s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

const hash = (x, y) => { let h = Math.imul(x, 374761393) + Math.imul(y, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
export function noise(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y), u = sstep(0, 1, x - xi), v = sstep(0, 1, y - yi);
  return lerp(lerp(hash(xi, yi), hash(xi + 1, yi), u), lerp(hash(xi, yi + 1), hash(xi + 1, yi + 1), u), v) * 2 - 1;
}
export const fbm = (x, y, o = 4) => { let a = 0.5, s = 0; for (let i = 0; i < o; i++) { s += a * noise(x, y); x = x * 2.03 + 17; y = y * 2.03 + 9; a *= 0.5; } return s; };

export class Slab {
  constructor(wUnits, hUnits, wPx, y0 = -0.16) {
    this.W = wPx; this.k = wPx / wUnits; this.Hh = Math.round(hUnits * this.k); this.y0 = y0; this.wU = wUnits; this.hU = hUnits;
    this.h = new Float32Array(this.W * this.Hh);
    this.L = new Float32Array(this.W * this.Hh).fill(NONE);
    this.reset(); this.tf = { x: 0, y: 0, f: 1, s: 1, z: 0 };
  }
  reset() { this.bx0 = this.W; this.bx1 = -1; this.by0 = this.Hh; this.by1 = -1; }
  // world → pixel
  px(x) { return x * this.k; }
  py(y) { return this.Hh - (y - this.y0) * this.k; }
  // figure-local transform
  at(x, y, f = 1, s = 1, z = 0) { this.tf = { x, y, f, s, z }; return this; }
  X(x) { return this.px(this.tf.x + this.tf.f * x * this.tf.s); }
  Y(y) { return this.py(this.tf.y + y * this.tf.s); }
  each(x0, y0, x1, y1, fn) {
    x0 = Math.max(0, Math.floor(x0)); y0 = Math.max(0, Math.floor(y0)); x1 = Math.min(this.W - 1, Math.ceil(x1)); y1 = Math.min(this.Hh - 1, Math.ceil(y1));
    if (x1 < x0 || y1 < y0) return;
    this.bx0 = Math.min(this.bx0, x0); this.bx1 = Math.max(this.bx1, x1); this.by0 = Math.min(this.by0, y0); this.by1 = Math.max(this.by1, y1);
    for (let y = y0; y <= y1; y++) { let i = y * this.W + x0; for (let x = x0; x <= x1; x++, i++) fn(x + 0.5, y + 0.5, i); }
  }
  put(i, v, k) {
    const a = this.L[i];
    if (a === NONE) { this.L[i] = v; return; }
    if (k <= 0) { if (v > a) this.L[i] = v; return; }
    const e = Math.max(k - Math.abs(a - v), 0) / k; this.L[i] = Math.max(a, v) + e * e * k * 0.25;
  }
  // round cone between two joints
  cone(x1, y1, r1, x2, y2, r2, { z = 0, z2 = z, flat = 0.6, k = 0.02 } = {}) {
    const s = this.tf.s, u = this.k * s, ax = this.X(x1), ay = this.Y(y1), bx = this.X(x2), by = this.Y(y2), ra = r1 * u, rb = r2 * u, R = Math.max(ra, rb);
    const dx = bx - ax, dy = by - ay, L2 = dx * dx + dy * dy || 1e-6;
    this.each(Math.min(ax, bx) - R, Math.min(ay, by) - R, Math.max(ax, bx) + R, Math.max(ay, by) + R, (x, y, i) => {
      const t = clamp(((x - ax) * dx + (y - ay) * dy) / L2, 0, 1), r = ra + (rb - ra) * t, qx = x - ax - dx * t, qy = y - ay - dy * t, d2 = qx * qx + qy * qy;
      if (d2 < r * r) this.put(i, lerp(z, z2, t) * s + flat * Math.sqrt(r * r - d2) / this.k, k * s);
    });
    return this;
  }
  chain(pts, r, o = {}) { // pts [[x,y,r?],…]
    for (let i = 0; i < pts.length - 1; i++) this.cone(pts[i][0], pts[i][1], pts[i][2] ?? r, pts[i + 1][0], pts[i + 1][1], pts[i + 1][2] ?? r, o);
    return this;
  }
  ell(cx, cy, rx, ry, { rot = 0, z = 0, flat = 0.6, k = 0.02, pow = 2 } = {}) {
    const s = this.tf.s, u = this.k * s, x0 = this.X(cx), y0 = this.Y(cy), a = rx * u, b = ry * u, R = Math.max(a, b), c = Math.cos(rot * this.tf.f), n = Math.sin(rot * this.tf.f), m = Math.min(a, b) / this.k;
    this.each(x0 - R, y0 - R, x0 + R, y0 + R, (x, y, i) => {
      const dx = x - x0, dy = -(y - y0), p = (dx * c + dy * n) / a, q = (-dx * n + dy * c) / b;
      const d = pow === 2 ? p * p + q * q : Math.abs(p) ** pow + Math.abs(q) ** pow;
      if (d < 1) this.put(i, z * s + flat * m * Math.sqrt(1 - d), k * s);
    });
    return this;
  }
  // filled outline with a rounded edge and an optional surface function f(localX, localY) → extra height
  poly(pts, { z = 0, bev = 0.02, rise = bev, f = null, k = 0 } = {}) {
    const s = this.tf.s, P = pts.map(([x, y]) => [this.X(x), this.Y(y)]), n = P.length, B = bev * this.k * s, T = this.tf;
    const xs = P.map((p) => p[0]), ys = P.map((p) => p[1]);
    this.each(Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys), (x, y, i) => {
      let inside = false, d2 = 1e12;
      for (let a = 0, b = n - 1; a < n; b = a++) {
        const [ax, ay] = P[a], [bx, by] = P[b];
        if ((ay > y) !== (by > y) && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) inside = !inside;
        const ex = bx - ax, ey = by - ay, t = clamp(((x - ax) * ex + (y - ay) * ey) / (ex * ex + ey * ey || 1e-6), 0, 1), qx = x - ax - ex * t, qy = y - ay - ey * t;
        d2 = Math.min(d2, qx * qx + qy * qy);
      }
      if (!inside) return;
      const e = 1 - Math.min(1, Math.sqrt(d2) / B); let v = z * s + rise * s * Math.sqrt(1 - e * e);
      if (f) v += s * (1 - e * e) * f((x / this.k - T.x) / (T.f * s), ((this.Hh - y) / this.k + this.y0 - T.y) / s);
      this.put(i, v, k * s);
    });
    return this;
  }
  // chisel a groove into the part being carved (or, with slab=true, into the finished stone)
  groove(pts, w, depth, slab = false) {
    const s = this.tf.s, W = w * this.k * s, B = slab ? this.h : this.L;
    for (let j = 0; j < pts.length - 1; j++) {
      const ax = this.X(pts[j][0]), ay = this.Y(pts[j][1]), bx = this.X(pts[j + 1][0]), by = this.Y(pts[j + 1][1]), dx = bx - ax, dy = by - ay, L2 = dx * dx + dy * dy || 1e-6;
      this.each(Math.min(ax, bx) - W, Math.min(ay, by) - W, Math.max(ax, bx) + W, Math.max(ay, by) + W, (x, y, i) => {
        if (B[i] === NONE) return;
        const t = clamp(((x - ax) * dx + (y - ay) * dy) / L2, j ? 0.0001 : 0, 1), d = Math.hypot(x - ax - dx * t, y - ay - dy * t);
        if (d < W) { const e = 1 - d / W; this.G = this.G || new Float32Array(this.W * this.Hh); this.G[i] = Math.max(this.G[i], depth * s * e * e * (3 - 2 * e)); }
      });
    }
    if (this.G) { for (let y = Math.max(0, this.by0); y <= this.by1; y++) for (let x = this.bx0, i = y * this.W + x; x <= this.bx1; x++, i++) if (this.G[i]) { B[i] -= this.G[i]; this.G[i] = 0; } }
    if (slab) this.reset();
    return this;
  }
  // modulate the current part: fn(localX, localY, v) → v
  mod(fn) {
    const T = this.tf, s = T.s;
    for (let y = this.by0; y <= this.by1; y++) for (let x = this.bx0, i = y * this.W + x; x <= this.bx1; x++, i++) if (this.L[i] !== NONE) this.L[i] = fn((x / this.k - T.x) / (T.f * s), ((this.Hh - y) / this.k + this.y0 - T.y) / s, this.L[i]);
    return this;
  }
  // lay the finished part over the stone
  done(z = 0) {
    const zb = this.tf.z + z * this.tf.s;
    for (let y = this.by0; y <= this.by1; y++) for (let x = this.bx0, i = y * this.W + x; x <= this.bx1; x++, i++) if (this.L[i] !== NONE) { this.h[i] = this.L[i] + zb; this.L[i] = NONE; }
    this.reset(); return this;
  }
}

export function blur(src, w, h, r) { // 3 box passes ≈ gaussian
  let a = src; const b = new Float32Array(src.length), c = new Float32Array(src.length);
  for (let p = 0; p < 3; p++) {
    for (let y = 0; y < h; y++) { let s = 0; for (let x = -r; x <= r; x++) s += a[y * w + clamp(x, 0, w - 1)]; for (let x = 0; x < w; x++) { b[y * w + x] = s / (2 * r + 1); s += a[y * w + Math.min(w - 1, x + r + 1)] - a[y * w + Math.max(0, x - r)]; } }
    for (let x = 0; x < w; x++) { let s = 0; for (let y = -r; y <= r; y++) s += b[clamp(y, 0, h - 1) * w + x]; for (let y = 0; y < h; y++) { c[y * w + x] = s / (2 * r + 1); s += b[Math.min(h - 1, y + r + 1) * w + x] - b[Math.max(0, y - r) * w + x]; } }
    a = c.slice();
  }
  return a;
}
