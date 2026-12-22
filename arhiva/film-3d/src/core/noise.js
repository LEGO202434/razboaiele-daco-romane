// Small deterministic noise toolkit (CPU side).
import { SimplexNoise } from 'three/examples/jsm/math/SimplexNoise.js';

export function rng(seed = 1) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const simplex = new SimplexNoise({ random: rng(7) });
export const n2 = (x, y) => simplex.noise(x, y);
export const n3 = (x, y, z) => simplex.noise3d(x, y, z);

export function fbm2(x, y, oct = 5, lac = 2.03, gain = 0.5) {
  let a = 0.5, f = 1, s = 0;
  for (let i = 0; i < oct; i++) { s += a * n2(x * f, y * f); f *= lac; a *= gain; }
  return s;
}
export function ridged2(x, y, oct = 5) {
  let a = 0.5, f = 1, s = 0, w = 1;
  for (let i = 0; i < oct; i++) {
    let v = 1 - Math.abs(n2(x * f, y * f));
    v *= v; v *= w; w = Math.min(1, Math.max(0, v * 1.6));
    s += v * a; f *= 2.05; a *= 0.5;
  }
  return s;
}
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (t) => { t = clamp(t); return t * t * (3 - 2 * t); };
export const smoother = (t) => { t = clamp(t); return t * t * t * (t * (t * 6 - 15) + 10); };
export const range = (t, a, b) => clamp((t - a) / (b - a));
export const easeOutExpo = (t) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));
export const easeInOut = (t) => { t = clamp(t); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
