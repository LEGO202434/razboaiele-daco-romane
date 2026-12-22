// Scene 4: a gold Roman coin spinning over pale marble; each half turn reveals one cause.
import * as THREE from 'three';
import { SceneBase, setCam } from './base.js';
import { lathe } from '../core/geo.js';
import { canvas, readHeight, heightToNormal, makeTex, marble, radialShadow } from '../core/textures.js';
import { rig } from '../core/stage.js';
import { range, smooth, easeInOut, lerp } from '../core/noise.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const RAD = 1.55, THICK = 0.16;

function textArc(ctx, text, cx, cy, r, start, size) {
  ctx.font = `600 ${size}px 'Cormorant Garamond', serif`;
  let a = start;
  for (const ch of text) {
    const w = ctx.measureText(ch).width;
    const da = (w + size * 0.12) / r;
    ctx.save(); ctx.translate(cx + Math.cos(a + da / 2) * r, cy + Math.sin(a + da / 2) * r); ctx.rotate(a + da / 2 + Math.PI / 2);
    ctx.fillText(ch, -w / 2, 0); ctx.restore();
    a += da;
  }
}

function beads(ctx, cx, cy, r, n, s) {
  for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; ctx.beginPath(); ctx.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r, s, 0, Math.PI * 2); ctx.fill(); }
}

// Obverse: an original laureate profile in the manner of imperial portraits, with Trajan's pre-war titles
function obverse(N) {
  const c = canvas(N), x = c.getContext('2d'), s = N / 512;
  x.fillStyle = '#000'; x.fillRect(0, 0, N, N);
  x.fillStyle = '#5a5a5a'; beads(x, N / 2, N / 2, 236 * s, 120, 3.2 * s);
  x.fillStyle = '#6e6e6e';
  textArc(x, 'IMP CAES NERVA TRAIAN AVG GERM', N / 2, N / 2, 206 * s, Math.PI * 0.62, 30 * s);
  // bust: neck + draped shoulders (truncated like imperial coin portraits)
  x.save(); x.translate(N / 2 - 4 * s, N / 2 + 2 * s); x.scale(s, s);
  const shade = (path, a, b) => { const g = x.createRadialGradient(-10, -30, 10, -10, -30, 190); g.addColorStop(0, a); g.addColorStop(1, b); x.fillStyle = g; x.fill(path); };
  const bust = new Path2D('M-40 80 C -46 112 -70 132 -112 150 C -120 166 -116 182 -110 190 L 112 190 C 112 168 96 150 72 138 C 54 128 46 112 44 92 Z');
  shade(bust, '#c8c8c8', '#8e8e8e');
  x.strokeStyle = '#7c7c7c'; x.lineWidth = 4;
  for (let i = 0; i < 5; i++) { x.beginPath(); x.moveTo(-90 + i * 34, 190); x.quadraticCurveTo(-70 + i * 30, 160, -40 + i * 26, 142); x.stroke(); }
  // head profile facing right: cranium, brow, nose, lips, chin, jaw, neck
  const head = new Path2D('M-44 96 C -70 60 -92 10 -88 -40 C -84 -96 -36 -132 22 -128 C 70 -124 98 -96 104 -58 C 106 -44 104 -36 112 -22 C 122 -6 130 6 124 12 C 118 16 112 18 113 26 C 115 36 109 40 112 48 C 116 56 106 62 98 64 C 96 80 88 92 70 94 C 58 96 50 98 46 108 L 44 92 Z');
  shade(head, '#f4f4f4', '#9a9a9a');
  // short hair: curls clipped to the cranium
  x.save(); x.clip(new Path2D('M-92 40 C -92 -60 -40 -134 30 -130 C 66 -128 88 -110 96 -88 C 70 -92 40 -86 16 -70 C -6 -52 -18 -20 -30 20 C -40 40 -60 54 -92 40 Z'));
  x.fillStyle = '#dedede'; x.strokeStyle = '#8a8a8a'; x.lineWidth = 3;
  for (let i = 0; i < 70; i++) { const a = (i * 2.399) % 6.283, r = 14 + (i * 7) % 120; const cx = -10 + Math.cos(a) * r * 0.8, cy = -50 + Math.sin(a) * r * 0.7; x.beginPath(); x.arc(cx, cy, 9, 0.4, 5.6); x.fill(); x.stroke(); }
  x.restore();
  // laurel wreath from the forehead around the back of the head, ribbons at the nape
  x.fillStyle = '#ffffff'; x.strokeStyle = '#a0a0a0'; x.lineWidth = 2;
  for (let i = 0; i < 13; i++) {
    const t = i / 12, ax = 70 - t * 150, ay = -104 + Math.sin(t * Math.PI) * -10 + t * 96;
    for (const sgn of [-1, 1]) { x.save(); x.translate(ax, ay); x.rotate(-0.4 - t * 1.3 + sgn * 0.55); x.beginPath(); x.ellipse(-12, 0, 16, 6, 0, 0, Math.PI * 2); x.fill(); x.stroke(); x.restore(); }
  }
  x.strokeStyle = '#e6e6e6'; x.lineWidth = 7; x.lineCap = 'round';
  x.beginPath(); x.moveTo(-82, -6); x.bezierCurveTo(-104, 20, -96, 52, -112, 78); x.stroke();
  x.beginPath(); x.moveTo(-80, -2); x.bezierCurveTo(-92, 26, -80, 54, -88, 86); x.stroke();
  // ear, eye, brow, mouth, jaw line (incised)
  x.strokeStyle = '#7a7a7a'; x.lineWidth = 5; x.lineCap = 'round';
  x.beginPath(); x.ellipse(-12, 6, 13, 21, 0.15, 0, Math.PI * 2); x.stroke();
  x.beginPath(); x.moveTo(-14, -4); x.quadraticCurveTo(-6, 6, -14, 16); x.stroke();
  x.beginPath(); x.moveTo(62, -30); x.quadraticCurveTo(76, -36, 90, -30); x.stroke();
  x.beginPath(); x.moveTo(66, -18); x.quadraticCurveTo(78, -24, 88, -16); x.quadraticCurveTo(78, -12, 66, -18); x.stroke();
  x.beginPath(); x.moveTo(98, 50); x.lineTo(112, 50); x.stroke();
  x.lineWidth = 3; x.beginPath(); x.moveTo(30, 60); x.quadraticCurveTo(60, 86, 92, 66); x.stroke();
  x.restore();
  return c;
}

// Reverse: SPQR in an oak wreath with OPTIMO PRINCIPI
function reverse(N) {
  const c = canvas(N), x = c.getContext('2d'), s = N / 512;
  x.fillStyle = '#000'; x.fillRect(0, 0, N, N);
  x.fillStyle = '#5a5a5a'; beads(x, N / 2, N / 2, 236 * s, 120, 3.2 * s);
  x.save(); x.translate(N / 2, N / 2);
  x.fillStyle = '#dcdcdc';
  for (let i = 0; i < 22; i++) for (const sgn of [-1, 1]) {
    const a = Math.PI / 2 + sgn * (0.35 + i * 0.12), rr = 150 * s;
    x.save(); x.translate(Math.cos(a) * rr, Math.sin(a) * rr); x.rotate(a + sgn * 1.1); x.beginPath(); x.ellipse(0, 0, 20 * s, 9 * s, 0, 0, Math.PI * 2); x.fill(); x.restore();
  }
  x.fillStyle = '#f4f4f4'; x.font = `600 ${92 * s}px 'Cormorant Garamond', serif`; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.fillText('S·P', 0, -34 * s); x.fillText('Q·R', 0, 58 * s);
  x.restore();
  return c;
}

function blurCanvas(src, px) {
  const c = canvas(src.width, src.height), x = c.getContext('2d');
  x.filter = `blur(${px}px)`; x.drawImage(src, 0, 0); x.filter = 'none';
  return c;
}

function faceGeometry(hc, N, rings, segs, flip) {
  const H = readHeight(hc);
  const pos = [], uv = [], idx = [];
  for (let r = 0; r <= rings; r++) {
    const rr = (r / rings) * RAD * 0.93;
    const ns = r === 0 ? 1 : segs;
    for (let k = 0; k < (r === 0 ? 1 : segs); k++) {
      const a = (k / ns) * Math.PI * 2;
      const x = Math.cos(a) * rr, y = Math.sin(a) * rr;
      const u = x / (RAD * 2) + 0.5, v = 0.5 - y / (RAD * 2);
      const hx = Math.min(N - 1, Math.max(0, Math.round(u * (N - 1)))), hy = Math.min(N - 1, Math.max(0, Math.round(v * (N - 1))));
      const h = H[hy * N + hx] * 0.055;
      pos.push(flip ? -x : x, y, THICK / 2 - 0.012 + h);
      uv.push(u, 1 - v);
    }
  }
  for (let k = 0; k < segs; k++) idx.push(0, 1 + k, 1 + ((k + 1) % segs));
  for (let r = 1; r < rings; r++) {
    const a0 = 1 + (r - 1) * segs, a1 = 1 + r * segs;
    for (let k = 0; k < segs; k++) {
      const k1 = (k + 1) % segs;
      idx.push(a0 + k, a1 + k, a1 + k1, a0 + k, a1 + k1, a0 + k1);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

export class CoinScene extends SceneBase {
  constructor(ctx) { super(ctx, { dissolveScale: 4.5 }); this.particleColor = '#b8862e'; }

  build() {
    const N = this.ctx.tierName === 'low' ? 512 : 1024;
    const segs = this.ctx.tierName === 'low' ? 160 : 260, rings = this.ctx.tierName === 'low' ? 80 : 140;
    const oc = blurCanvas(obverse(N), N / 512 * 2.2), rc = blurCanvas(reverse(N), N / 512 * 2.2);
    const gold = (hc) => new THREE.MeshPhysicalMaterial({
      color: '#e0a83e', metalness: 1, roughness: 0.3,
      normalMap: makeTex(heightToNormal(readHeight(hc), N, N, 5, false)), normalScale: new THREE.Vector2(1, 1),
      clearcoat: 0.25, clearcoatRoughness: 0.3,
    });
    const coin = new THREE.Group();
    const front = new THREE.Mesh(faceGeometry(oc, N, rings, segs, false), gold(oc));
    const back = new THREE.Mesh(faceGeometry(rc, N, rings, segs, false), gold(rc));
    back.rotation.y = Math.PI;
    // rim with raised lip on both faces
    const half = THICK / 2;
    const rim = new THREE.Mesh(lathe([[RAD * 0.92, half - 0.01], [RAD * 0.95, half + 0.03], [RAD * 0.995, half + 0.025], [RAD, half - 0.01], [RAD, -half + 0.01], [RAD * 0.995, -half - 0.025], [RAD * 0.95, -half - 0.03], [RAD * 0.92, -half + 0.01]], 160),
      new THREE.MeshPhysicalMaterial({ color: '#d9a03a', metalness: 1, roughness: 0.34 }));
    rim.rotation.x = Math.PI / 2;
    coin.add(front, back, rim);
    coin.traverse((o) => { if (o.isMesh) o.castShadow = true; });
    this.coin = coin;
    const holder = new THREE.Group(); holder.add(coin); holder.position.set(0, 1.9, 0);
    this.holder = holder;
    this.group.add(holder);

    // marble floor + soft contact shadow
    const mb = marble(this.ctx.tier.tex >> 1);
    [mb.map, mb.roughnessMap, mb.normalMap].forEach((t) => t.repeat.set(3, 3));
    const floor = new THREE.Mesh(new THREE.CircleGeometry(30, 64), new THREE.MeshStandardMaterial({ ...mb, roughness: 0.9 }));
    floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true;
    floor.userData.noSample = true;
    this.group.add(floor);
    const sh = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 4.6), new THREE.MeshBasicMaterial({ map: radialShadow(128), transparent: true, depthWrite: false }));
    sh.rotation.x = -Math.PI / 2; sh.position.y = 0.01; sh.userData.noSample = true; sh.userData.noDissolve = true;
    this.shadow = sh;
    this.group.add(sh);
    this.finalize();
  }

  update(t, time) {
    const s = t * 5, i = Math.min(4, Math.floor(s)), f = s - i;
    const turn = i < 4 ? easeInOut(range(f, 0.7, 1)) : 0;
    this.coin.rotation.y = Math.PI * (i + turn) + Math.sin(time * 0.6) * 0.06;
    this.coin.rotation.x = -0.12 + Math.sin(time * 0.4) * 0.03;
    this.holder.position.y = 1.9 + Math.sin(time * 0.9) * 0.05;
    this.shadow.material.opacity = 0.8 * (1 - this.U.uDissolve.value);
    this.shadow.scale.setScalar(1 + Math.abs(Math.sin(this.coin.rotation.y)) * -0.25);
  }

  cam(t) {
    const d = lerp(6.4, 5.8, smooth(t));
    const narrow = this.ctx.stage.portrait;
    return setCam(this.camOut, narrow ? 0 : 1.55, narrow ? 2.0 : 2.35, d, narrow ? 0 : 0.95, narrow ? 1.45 : 1.9, 0, 35);
  }

  rig() {
    return rig({
      bgTop: '#f1ebe1', bgBottom: '#d8ccb8', bgGlow: '#fff6e6', glowY: 0.2, glowAmt: 0.25,
      fogColor: '#e3dacb', fogDensity: 0.012,
      hemiSky: '#fff7ea', hemiGround: '#8a7a62', hemiInt: 0.55,
      key: { color: '#fff1dc', int: 2.2, pos: V(-4, 8, 5) },
      rimA: { color: '#ffd28a', int: 4.0, pos: V(3, 3, -6) },
      rimB: { color: '#ffffff', int: 0.6, pos: V(6, 4, 4) },
      point: { int: 0 },
      target: V(0, 1.5, 0), shadowSize: 3.5, env: 0.6, exposure: 0.78, bloom: 0.05,
    });
  }
}
