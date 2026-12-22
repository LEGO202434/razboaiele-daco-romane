// Approximate geography of the Lower Danube region as a relief map (used by scenes 5 and 9).
// Shapes are simplified on purpose; routes drawn on it are marked "aproximativ".
import * as THREE from 'three';
import { ridged2, fbm2, clamp } from '../core/noise.js';

export const K = 2.5;        // map units per degree of latitude
const COS = Math.cos((45.5 * Math.PI) / 180);
export const proj = (lon, lat) => [(lon - 25) * K * COS, -(lat - 45.5) * K];
export const unproj = (x, z) => [x / (K * COS) + 25, -z / K + 45.5];

const CARPATHIANS = [[21.5, 44.75], [22.1, 45.05], [22.7, 45.35], [23.5, 45.42], [24.5, 45.5], [25.4, 45.42], [26.1, 45.52], [26.55, 45.85], [26.35, 46.45], [25.95, 46.98], [25.5, 47.5], [25.0, 47.95], [24.3, 48.35], [23.3, 48.5]];
const BALKANS = [[22.3, 43.4], [23.4, 42.95], [24.6, 42.75], [25.7, 42.75], [26.8, 42.8], [27.7, 42.72]];
export const DANUBE = [[19.6, 45.0], [20.45, 44.82], [21.2, 44.75], [21.6, 44.63], [22.05, 44.55], [22.5, 44.62], [22.66, 44.63], [22.85, 44.3], [22.93, 43.99], [23.6, 43.82], [24.5, 43.72], [25.37, 43.63], [25.97, 43.88], [26.64, 44.07], [27.33, 44.17], [28.03, 44.34], [28.0, 44.85], [27.97, 45.27], [28.2, 45.42], [28.8, 45.18], [29.3, 45.2], [29.65, 45.2]];
const COAST = [[28.6, 43.0], [28.62, 43.5], [28.67, 44.0], [28.66, 44.4], [28.85, 44.75], [29.15, 44.95], [29.65, 45.05], [29.75, 45.35], [30.2, 45.9], [30.6, 46.4]];

function segDist(px, py, ax, ay, bx, by) {
  const dx = bx - ax, dy = by - ay;
  const t = clamp(((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy));
  return Math.hypot(px - ax - dx * t, py - ay - dy * t);
}
export function polyDist(lon, lat, poly) {
  let d = 1e9;
  for (let i = 0; i < poly.length - 1; i++) d = Math.min(d, segDist(lon, lat * 1.4, poly[i][0], poly[i][1] * 1.4, poly[i + 1][0], poly[i + 1][1] * 1.4));
  return d;
}
function coastLon(lat) {
  for (let i = 0; i < COAST.length - 1; i++) {
    const [a0, b0] = COAST[i], [a1, b1] = COAST[i + 1];
    if (lat >= b0 && lat <= b1) return a0 + ((lat - b0) / (b1 - b0)) * (a1 - a0);
  }
  return lat < COAST[0][1] ? COAST[0][0] : 31;
}

// height in map units (≈ 0 plains, ≈ 1 high mountains, < 0 sea)
export function height(lon, lat) {
  const ridge = ridged2(lon * 1.6, lat * 1.6, 5);
  const carp = Math.exp(-Math.pow(polyDist(lon, lat, CARPATHIANS) / 0.45, 2)) * (0.6 + ridge * 0.5);
  const apu = Math.exp(-Math.pow(Math.hypot(lon - 22.8, (lat - 46.45) * 1.4) / 0.75, 2)) * (0.42 + ridge * 0.45);
  const ban = Math.exp(-Math.pow(Math.hypot(lon - 21.9, (lat - 45.15) * 1.4) / 0.55, 2)) * (0.35 + ridge * 0.35);
  const ors = Math.exp(-Math.pow(Math.hypot(lon - 23.3, (lat - 45.6) * 1.4) / 0.35, 2)) * 0.25;
  const balk = Math.exp(-Math.pow(polyDist(lon, lat, BALKANS) / 0.38, 2)) * (0.45 + ridge * 0.5);
  const plateau = Math.exp(-Math.pow(Math.hypot(lon - 24.3, (lat - 46.6) * 1.3) / 1.2, 2)) * 0.16;
  const hills = (fbm2(lon * 1.3, lat * 1.3, 4) * 0.5 + 0.5) * 0.08;
  let h = Math.max(carp, apu, ban, balk) + ors + plateau + hills;
  // the Danube carves its bed
  const dd = polyDist(lon, lat, DANUBE);
  h *= clamp(dd / 0.35, 0.15, 1);
  h -= Math.exp(-Math.pow(dd / 0.05, 2)) * 0.06;
  // Black Sea
  const sea = lon - coastLon(lat);
  if (sea > -0.05) h = Math.min(h, -0.12 - clamp(sea * 0.3) * 0.2);
  return h * 1.25;
}

export const VSCALE = 0.38;

// terrain mesh with vertex colors and engraved contour lines
const HCACHE = {};
export function buildTerrain(seg, palette) {
  const [x0, z0] = proj(19.6, 48.6), [x1, z1] = proj(30.3, 42.3);
  const W = x1 - x0, D = z1 - z0;
  const g = new THREE.PlaneGeometry(W, D, seg, Math.round(seg * D / W));
  g.rotateX(-Math.PI / 2);
  g.translate(x0 + W / 2, 0, z0 + D / 2);
  const pos = g.attributes.position;
  const col = new Float32Array(pos.count * 3);
  const c = new THREE.Color(), lo = new THREE.Color(palette.low), mid = new THREE.Color(palette.mid), hi = new THREE.Color(palette.high), sea = new THREE.Color(palette.sea);
  const cache = HCACHE[seg] || (HCACHE[seg] = new Float32Array(pos.count).fill(NaN));
  for (let i = 0; i < pos.count; i++) {
    const [lon, lat] = unproj(pos.getX(i), pos.getZ(i));
    const h = Number.isNaN(cache[i]) ? (cache[i] = height(lon, lat)) : cache[i];
    pos.setY(i, Math.max(h, -0.2) * VSCALE);
    if (h < -0.05) c.copy(sea);
    else if (h < 0.35) c.copy(lo).lerp(mid, h / 0.35);
    else c.copy(mid).lerp(hi, clamp((h - 0.35) / 0.6));
    if (palette.tint) palette.tint(lon, lat, h, c);
    col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.computeVertexNormals();
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: palette.rough ?? 0.75, metalness: palette.metal ?? 0.35 });
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uLine = { value: new THREE.Color(palette.line || '#E0B252') };
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying float vH;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvH = position.y;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vH; uniform vec3 uLine;')
      .replace('#include <color_fragment>', `#include <color_fragment>
        float ch = vH * 22.0; float fw = fwidth(ch);
        float dist = 0.5 - abs(fract(ch) - 0.5);
        float line = 1.0 - smoothstep(fw * 0.5, fw * 1.6, dist);
        if (vH > 0.02) diffuseColor.rgb = mix(diffuseColor.rgb, uLine, line * 0.35);`);
  };
  m.customProgramCacheKey = () => 'terrain';
  const mesh = new THREE.Mesh(g, m);
  mesh.receiveShadow = true;
  return mesh;
}

// a curve on the terrain surface through [lon, lat] points
export function surfaceCurve(lonlats, lift = 0.05, samples = 8) {
  const pts = [];
  for (let i = 0; i < lonlats.length - 1; i++) {
    const [a0, b0] = lonlats[i], [a1, b1] = lonlats[i + 1];
    for (let k = 0; k < samples; k++) {
      const t = k / samples, lon = a0 + (a1 - a0) * t, lat = b0 + (b1 - b0) * t;
      const [x, z] = proj(lon, lat);
      pts.push(new THREE.Vector3(x, Math.max(0, height(lon, lat)) * VSCALE + lift, z));
    }
  }
  const [lx, lz] = proj(...lonlats[lonlats.length - 1]);
  pts.push(new THREE.Vector3(lx, Math.max(0, height(...lonlats[lonlats.length - 1])) * VSCALE + lift, lz));
  return new THREE.CatmullRomCurve3(pts, false, 'centripetal');
}

export function at(lon, lat, lift = 0) {
  const [x, z] = proj(lon, lat);
  return new THREE.Vector3(x, Math.max(0, height(lon, lat)) * VSCALE + lift, z);
}

// route tube that draws itself (uDraw 0..1) and can be dashed
export function routeTube(curve, { radius = 0.035, color = '#F2ECE2', dashed = false, glow = 1.6 } = {}) {
  const segs = 240;
  const g = new THREE.TubeGeometry(curve, segs, radius, 6, false);
  const len = curve.getLength();
  const U = { uDraw: { value: 0 }, uLen: { value: len }, uDash: { value: dashed ? 1 : 0 } };
  const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(glow), toneMapped: true, transparent: true });
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vRU;').replace('#include <uv_vertex>', '#include <uv_vertex>\nvRU = uv;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vRU; uniform float uDraw; uniform float uLen; uniform float uDash;')
      .replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
        if (vRU.x > uDraw) discard;
        if (uDash > 0.5 && fract(vRU.x * uLen * 3.2) > 0.58) discard;`);
  };
  m.customProgramCacheKey = () => 'route';
  const mesh = new THREE.Mesh(g, m);
  mesh.userData.noDissolve = true;
  mesh.userData.U = U;
  return mesh;
}

// arrow head (cone) placed at the end of a curve
export function arrowHead(curve, color, size = 0.12) {
  const m = new THREE.Mesh(new THREE.ConeGeometry(size * 0.6, size * 1.6, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(1.6) }));
  m.userData.noDissolve = true;
  const p = curve.getPoint(1), t = curve.getTangent(1);
  m.position.copy(p);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), t.normalize());
  return m;
}

export function placeAlong(obj, curve, u) {
  obj.position.copy(curve.getPoint(u));
  obj.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), curve.getTangent(u).normalize());
}
