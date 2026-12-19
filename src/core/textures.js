// Procedural textures (no image files: everything works on file://).
import * as THREE from 'three';
import { n2, fbm2, rng, clamp } from './noise.js';

export function canvas(w, h = w) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return c;
}

function tex(c, { srgb = false, repeat = false, aniso = 4 } = {}) {
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = aniso;
  t.needsUpdate = true;
  return t;
}

// Height (Float32Array 0..1) → tangent-space normal map canvas
export function heightToNormal(h, w, hh, strength = 2, wrap = true) {
  const c = canvas(w, hh);
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(w, hh);
  const d = img.data;
  const at = (x, y) => {
    if (wrap) { x = (x + w) % w; y = (y + hh) % hh; } else { x = clamp(x, 0, w - 1); y = clamp(y, 0, hh - 1); }
    return h[y * w + x];
  };
  for (let y = 0; y < hh; y++) {
    for (let x = 0; x < w; x++) {
      const dx = (at(x + 1, y) - at(x - 1, y)) * strength;
      const dy = (at(x, y + 1) - at(x, y - 1)) * strength;
      let nx = -dx, ny = dy, nz = 1;
      const l = Math.hypot(nx, ny, nz);
      nx /= l; ny /= l; nz /= l;
      const i = (y * w + x) * 4;
      d[i] = (nx * 0.5 + 0.5) * 255; d[i + 1] = (ny * 0.5 + 0.5) * 255; d[i + 2] = (nz * 0.5 + 0.5) * 255; d[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return c;
}

// read a grayscale canvas into a Float32Array (0..1)
export function readHeight(c) {
  const { width: w, height: h } = c;
  const d = c.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, w, h).data;
  const out = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) out[i] = d[i * 4] / 255;
  return out;
}

function strokeLayer(w, h, draw) {
  const c = canvas(w, h);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, w, h);
  draw(ctx);
  return readHeight(c);
}

function hex(c) { const v = new THREE.Color(c); return [v.r * 255, v.g * 255, v.b * 255]; }
function mix3(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }

function finish(w, h, fill) {
  const col = canvas(w, h), rough = canvas(w, h);
  const cc = col.getContext('2d'), rc = rough.getContext('2d');
  const ci = cc.createImageData(w, h), ri = rc.createImageData(w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = (y * w + x) * 4;
    const [r, g, b, ro] = fill(x, y, y * w + x);
    ci.data[i] = r; ci.data[i + 1] = g; ci.data[i + 2] = b; ci.data[i + 3] = 255;
    const rv = clamp(ro) * 255;
    ri.data[i] = rv; ri.data[i + 1] = rv; ri.data[i + 2] = rv; ri.data[i + 3] = 255;
  }
  cc.putImageData(ci, 0, 0); rc.putImageData(ri, 0, 0);
  return { col, rough };
}

// ------------------------------------------------------------ bronze
// opts.fur: engraved fur strokes (for the wolf head); opts.scales: engraved scale plates
export function bronze(size = 512, opts = {}) {
  const R = rng(opts.seed || 3);
  const w = size, h = size;
  const scratches = strokeLayer(w, h, (ctx) => {
    ctx.lineCap = 'round';
    for (let i = 0; i < 260; i++) {
      ctx.strokeStyle = `rgba(255,255,255,${0.15 + R() * 0.35})`;
      ctx.lineWidth = 0.5 + R() * 1.1;
      const x = R() * w, y = R() * h, a = R() * Math.PI, l = 6 + R() * 50;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); ctx.stroke();
    }
  });
  const engr = strokeLayer(w, h, (ctx) => {
    if (opts.fur) {
      ctx.lineCap = 'round';
      const rows = 26;
      for (let r = 0; r < rows; r++) for (let k = 0; k < 40; k++) {
        const x = (k / 40) * w + (r % 2) * (w / 80) + R() * 4, y = (r / rows) * h + R() * 4;
        ctx.strokeStyle = `rgba(255,255,255,${0.6 + R() * 0.4})`;
        ctx.lineWidth = 1.6 + R();
        ctx.beginPath(); ctx.moveTo(x, y);
        ctx.quadraticCurveTo(x + 5, y + 7, x + 2 + R() * 3, y + 16 + R() * 4);
        ctx.stroke();
      }
    }
    if (opts.scales) {
      const cols = 18, rows = 12, sw = w / cols, sh = h / rows;
      ctx.lineWidth = 2.2;
      for (let r = 0; r < rows + 1; r++) for (let k = 0; k < cols + 1; k++) {
        const x = k * sw + (r % 2) * sw * 0.5, y = r * sh;
        ctx.strokeStyle = 'rgba(255,255,255,0.9)';
        ctx.beginPath(); ctx.arc(x, y, sw * 0.55, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
      }
    }
  });
  const H = new Float32Array(w * h);
  const base = hex(opts.color || '#A8733A'), dark = hex('#4a2f16'), patina = hex('#3f4a35'), bright = hex('#e3b46a');
  const { col, rough } = finish(w, h, (x, y, i) => {
    const u = x / w, v = y / h;
    const big = fbm2(u * 3, v * 3, 3);
    const fine = n2(u * 60, v * 60) * 0.5 + 0.5;
    const s = scratches[i], e = engr[i];
    H[i] = 0.5 + big * 0.15 + fine * 0.05 - s * 0.12 - e * 0.35;
    let c = mix3(base, dark, clamp(0.35 - big * 0.8 + e * 0.55));
    c = mix3(c, patina, clamp((big - 0.25) * 1.6) * (opts.patina ?? 0.45));
    c = mix3(c, bright, s * 0.45);
    const ro = 0.32 + big * 0.18 + fine * 0.08 + e * 0.25 - s * 0.12;
    return [c[0], c[1], c[2], ro];
  });
  const nrm = heightToNormal(H, w, h, opts.strength || 3.2);
  return { map: tex(col, { srgb: true, repeat: true }), roughnessMap: tex(rough, { repeat: true }), normalMap: tex(nrm, { repeat: true }) };
}

// ------------------------------------------------------------ marble
export function marble(size = 512, opts = {}) {
  const w = size, h = size;
  const H = new Float32Array(w * h);
  const base = hex(opts.color || '#ECE4D6'), vein = hex(opts.vein || '#b9ab95'), warm = hex('#d9c9ad');
  const { col, rough } = finish(w, h, (x, y, i) => {
    const u = x / w, v = y / h;
    const t = fbm2(u * 3.2, v * 3.2, 5);
    const ve = Math.abs(Math.sin((u * 5 + v * 2 + t * 3.2) * Math.PI));
    const vline = Math.pow(1 - ve, 18);
    const cloud = fbm2(u * 8 + 3, v * 8, 3) * 0.5 + 0.5;
    H[i] = 0.5 - vline * 0.05 + cloud * 0.02;
    let c = mix3(base, warm, cloud * 0.5);
    c = mix3(c, vein, vline * 0.8);
    return [c[0], c[1], c[2], 0.35 + cloud * 0.25 + vline * 0.1];
  });
  return { map: tex(col, { srgb: true, repeat: true }), roughnessMap: tex(rough, { repeat: true }), normalMap: tex(heightToNormal(H, w, h, 1.2), { repeat: true }) };
}

// ------------------------------------------------------------ wood
export function wood(size = 256, opts = {}) {
  const w = size, h = size;
  const H = new Float32Array(w * h);
  const a = hex(opts.color || '#6b4a2c'), b = hex('#3a2615');
  const { col, rough } = finish(w, h, (x, y, i) => {
    const u = x / w, v = y / h;
    const warp = fbm2(u * 2, v * 8, 3);
    const g = Math.sin((u * 40 + warp * 6) * Math.PI) * 0.5 + 0.5;
    const fine = n2(u * 200, v * 8) * 0.5 + 0.5;
    H[i] = g * 0.3 + fine * 0.2;
    const c = mix3(a, b, g * 0.55 + fine * 0.2);
    return [c[0], c[1], c[2], 0.7 + fine * 0.2];
  });
  return { map: tex(col, { srgb: true, repeat: true }), roughnessMap: tex(rough, { repeat: true }), normalMap: tex(heightToNormal(H, w, h, 2.5), { repeat: true }) };
}

// ------------------------------------------------------------ ashlar stone (blocks + mortar)
export function stone(size = 512, opts = {}) {
  const w = size, h = size, R = rng(opts.seed || 11);
  const rows = opts.rows || 6, cols = opts.cols || 3;
  const tint = [];
  for (let i = 0; i < 200; i++) tint.push(R());
  const base = hex(opts.color || '#8c8476'), dark = hex(opts.dark || '#4b463e');
  const H = new Float32Array(w * h);
  const { col, rough } = finish(w, h, (x, y, i) => {
    const u = x / w, v = y / h;
    const ry = v * rows, row = Math.floor(ry);
    const off = (row % 2) * 0.5;
    const rx = u * cols + off, c0 = Math.floor(rx);
    const fx = rx - c0, fy = ry - row;
    const edge = Math.min(fx, 1 - fx, (fy) * (cols / rows) * 1.2, (1 - fy) * (cols / rows) * 1.2);
    const mortar = clamp(1 - edge / 0.025);
    const k = tint[(row * 7 + c0 * 13 + 1000) % 200];
    const nn = fbm2(u * 10, v * 10, 4);
    H[i] = 0.6 - mortar * 0.5 + nn * 0.12 - clamp(0.06 - edge) * 2;
    let c = mix3(base, dark, k * 0.45 + clamp(nn * 0.6 + 0.2) * 0.35);
    c = mix3(c, dark, mortar * 0.7);
    return [c[0], c[1], c[2], 0.82 + nn * 0.1];
  });
  return { map: tex(col, { srgb: true, repeat: true }), roughnessMap: tex(rough, { repeat: true }), normalMap: tex(heightToNormal(H, w, h, 4), { repeat: true }) };
}

// ------------------------------------------------------------ draco fabric tail
export function fabric(w = 512, h = 128) {
  const R = rng(5);
  const c = canvas(w, h);
  const ctx = c.getContext('2d');
  // long tail: u along length, v around
  const bands = ['#7b1e12', '#b8562a', '#7b1e12', '#3a1a10', '#c99540'];
  const n = 9;
  for (let i = 0; i < n; i++) {
    ctx.fillStyle = bands[i % bands.length];
    ctx.fillRect((i / n) * w, 0, w / n + 1, h);
  }
  // scale motif
  ctx.globalAlpha = 0.28;
  ctx.strokeStyle = '#f0c46b'; ctx.lineWidth = 1.2;
  for (let y = 0; y < h + 10; y += 10) for (let x = 0; x < w + 12; x += 12) {
    ctx.beginPath(); ctx.arc(x + ((y / 10) % 2) * 6, y, 6, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();
  }
  // weave noise
  ctx.globalAlpha = 1;
  const img = ctx.getImageData(0, 0, w, h);
  for (let i = 0; i < w * h; i++) {
    const x = i % w, y = (i / w) | 0;
    const k = 0.82 + 0.18 * ((x + y) % 2) + (R() - 0.5) * 0.08;
    img.data[i * 4] *= k; img.data[i * 4 + 1] *= k; img.data[i * 4 + 2] *= k;
  }
  ctx.putImageData(img, 0, 0);
  // golden hem near head
  ctx.fillStyle = '#c99540'; ctx.fillRect(0, 0, 6, h);
  return tex(c, { srgb: true, repeat: true });
}

// ------------------------------------------------------------ soft sprites
export function softDot(size = 64) {
  const c = canvas(size);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.25, 'rgba(255,255,255,0.6)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, size, size);
  return tex(c);
}

export function smoke(size = 256, seed = 9) {
  const c = canvas(size);
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(size, size);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const u = x / size - 0.5, v = y / size - 0.5;
    const r = Math.hypot(u, v) * 2;
    const f = fbm2(u * 4 + seed, v * 4, 5) * 0.5 + 0.5;
    const a = clamp((1 - r) * 1.4) * clamp(f * 1.6 - 0.25);
    const i = (y * size + x) * 4;
    img.data[i] = img.data[i + 1] = img.data[i + 2] = 255; img.data[i + 3] = a * 255;
  }
  ctx.putImageData(img, 0, 0);
  return tex(c);
}

export function radialShadow(size = 128) {
  const c = canvas(size);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, 'rgba(0,0,0,0.55)'); g.addColorStop(0.5, 'rgba(0,0,0,0.25)'); g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, size, size);
  return tex(c);
}

export function makeTex(c, o) { return tex(c, o); }
