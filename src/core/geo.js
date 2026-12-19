// Geometry helpers.
import * as THREE from 'three';

// parametric surface: fn(u, v, out:Vector3)
export function paramSurface(fn, nu, nv, { uRep = 1, vRep = 1 } = {}) {
  const pos = new Float32Array((nu + 1) * (nv + 1) * 3);
  const uv = new Float32Array((nu + 1) * (nv + 1) * 2);
  const idx = [];
  const p = new THREE.Vector3();
  let k = 0;
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
    fn(i / nu, j / nv, p);
    pos[k * 3] = p.x; pos[k * 3 + 1] = p.y; pos[k * 3 + 2] = p.z;
    uv[k * 2] = (i / nu) * uRep; uv[k * 2 + 1] = (j / nv) * vRep;
    k++;
  }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
    const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 1, d = c + 1;
    idx.push(a, c, b, b, c, d);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

// tube along points
export function tubeAlong(points, radius, tubular = 64, radial = 8, closed = false) {
  const curve = new THREE.CatmullRomCurve3(points, closed, 'centripetal');
  return new THREE.TubeGeometry(curve, tubular, radius, radial, closed);
}

// lathe from [[r, y], ...]
export function lathe(profile, segs = 48) {
  return new THREE.LatheGeometry(profile.map(([r, y]) => new THREE.Vector2(r, y)), segs);
}

// smooth piecewise curve through key points [[u, value], ...]
export function curve1(keys) {
  return (u) => {
    if (u <= keys[0][0]) return keys[0][1];
    for (let i = 0; i < keys.length - 1; i++) {
      const [u0, a] = keys[i], [u1, b] = keys[i + 1];
      if (u <= u1) { let t = (u - u0) / (u1 - u0); t = t * t * (3 - 2 * t); return a + (b - a) * t; }
    }
    return keys[keys.length - 1][1];
  };
}

// a rounded plate made from a 2D shape, extruded with bevel
export function plate(shape, depth = 0.04, bevel = 0.015, segs = 3) {
  const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: segs, curveSegments: 16 });
  g.translate(0, 0, -depth / 2);
  return g;
}

export function leafShape(w, h) {
  const s = new THREE.Shape();
  s.moveTo(0, 0);
  s.bezierCurveTo(w * 0.6, h * 0.15, w * 0.55, h * 0.75, 0, h);
  s.bezierCurveTo(-w * 0.55, h * 0.75, -w * 0.6, h * 0.15, 0, 0);
  return s;
}

export function roundRectShape(w, h, r) {
  const s = new THREE.Shape();
  const x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

// merge simple non-indexed/indexed geometries with the same attributes
export function merge(geos) {
  const list = geos.map((g) => (g.index ? g.toNonIndexed() : g));
  const names = ['position', 'normal', 'uv'];
  const out = new THREE.BufferGeometry();
  for (const n of names) {
    if (!list.every((g) => g.attributes[n])) continue;
    const size = list[0].attributes[n].itemSize;
    const total = list.reduce((a, g) => a + g.attributes[n].count, 0);
    const arr = new Float32Array(total * size);
    let o = 0;
    for (const g of list) { arr.set(g.attributes[n].array, o); o += g.attributes[n].array.length; }
    out.setAttribute(n, new THREE.BufferAttribute(arr, size));
  }
  return out;
}
