// Scenes 1–2: the Dacian draco (wolf-headed bronze standard with a fabric tail), then its exploded view.
import * as THREE from 'three';
import { SceneBase, setCam } from './base.js';
import { paramSurface, curve1, lathe, plate, leafShape, tubeAlong } from '../core/geo.js';
import { bronze, wood, fabric } from '../core/textures.js';
import { rig } from '../core/stage.js';
import { Embers } from '../core/fx.js';
import { range, smooth, easeInOut, lerp, rng } from '../core/noise.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);

// head profile along u (0 = neck, 1 = nose)
const X = (u) => lerp(-0.55, 1.18, u);
const RZ = curve1([[0, 0.52], [0.16, 0.62], [0.3, 0.64], [0.48, 0.43], [0.7, 0.29], [0.9, 0.21], [1, 0.1]]);
const RT = curve1([[0, 0.5], [0.18, 0.7], [0.36, 0.62], [0.48, 0.42], [0.72, 0.3], [0.95, 0.22], [1, 0.12]]);
const RB = curve1([[0, 0.4], [0.2, 0.3], [0.5, 0.12], [1, 0.06]]);
const CY = curve1([[0, 0], [0.5, -0.04], [1, -0.12]]);
const TH0 = -0.32, TH1 = Math.PI + 0.32; // upper shell angular range

function headPoint(u, th, out, inflate = 0) {
  const s = Math.sin(th);
  const ry = s >= 0 ? RT(u) : RB(u);
  // brow ridges and a slight nose bridge
  const brow = Math.exp(-Math.pow((u - 0.43) / 0.05, 2)) * Math.exp(-Math.pow((Math.abs(Math.cos(th)) - 0.55) / 0.25, 2)) * 0.07 * Math.max(0, s);
  const k = 1 + inflate;
  out.set(X(u), CY(u) + (ry * s + brow) * k, RZ(u) * Math.cos(th) * k);
  return out;
}

export class DracoScene extends SceneBase {
  constructor(ctx) { super(ctx, { dissolveScale: 3.2 }); this.cursor = new THREE.Vector2(); this.turn = new THREE.Vector2(); }

  build() {
    const T = this.ctx.tier.tex;
    const bHead = bronze(T, { fur: true, seed: 3 });
    const bPlain = bronze(T >> 1, { seed: 8, scales: false });
    const bScales = bronze(T >> 1, { seed: 12, scales: true, patina: 0.3 });
    const mHead = new THREE.MeshPhysicalMaterial({ ...bHead, metalness: 1, roughness: 1, side: THREE.DoubleSide, normalScale: new THREE.Vector2(1.1, 1.1) });
    mHead.map.repeat.set(2, 1); mHead.roughnessMap.repeat.set(2, 1); mHead.normalMap.repeat.set(2, 1);
    const mPlain = new THREE.MeshPhysicalMaterial({ ...bPlain, metalness: 1, roughness: 1 });
    const mScales = new THREE.MeshPhysicalMaterial({ ...bScales, metalness: 1, roughness: 1, side: THREE.DoubleSide });
    const mGold = new THREE.MeshPhysicalMaterial({ color: '#d4a75a', metalness: 1, roughness: 0.32, normalMap: bPlain.normalMap, normalScale: new THREE.Vector2(0.3, 0.3) });
    const wd = wood(256);
    const mWood = new THREE.MeshStandardMaterial({ ...wd, roughness: 1 });
    wd.map.repeat.set(1, 6); wd.normalMap.repeat.set(1, 6); wd.roughnessMap.repeat.set(1, 6);
    const mEye = new THREE.MeshPhysicalMaterial({ color: '#120804', roughness: 0.05, metalness: 0, clearcoat: 1, emissive: '#e2541b', emissiveIntensity: 0.35 });
    const mThroat = new THREE.MeshStandardMaterial({ color: '#120a06', roughness: 1, side: THREE.DoubleSide });
    this.mats = { mHead, mPlain, mScales, mGold, mWood };

    const root = new THREE.Group(); // overall pose
    const draco = new THREE.Group(); // spin
    root.add(draco);
    this.group.add(root);
    this.root = root; this.draco = draco;
    this.parts = {};
    const part = (name, obj, explode, rot = V(0, 0, 0)) => {
      const g = new THREE.Group(); g.add(obj); draco.add(g);
      this.parts[name] = { g, explode, rot, base: g.position.clone() };
      return g;
    };

    // --- head plates: skull (back) and snout (front) as separate shells with rolled rims
    const shell = (u0, u1, inflate, nu, nv) => paramSurface((u, v, o) => headPoint(lerp(u0, u1, u), lerp(TH0, TH1, v), o, inflate), nu, nv, { uRep: 1, vRep: 1 });
    const skull = new THREE.Mesh(shell(0.0, 0.47, 0.0, 60, 48), mHead);
    const snout = new THREE.Mesh(shell(0.44, 1.0, 0.012, 70, 40), mHead);
    const rimPts = (u0, u1, side, inflate) => {
      const pts = []; const p = V();
      for (let i = 0; i <= 24; i++) { headPoint(lerp(u0, u1, i / 24), side, p, inflate); pts.push(p.clone()); }
      return pts;
    };
    const rimMat = mGold;
    const skullRim = new THREE.Group();
    skullRim.add(new THREE.Mesh(tubeAlong(rimPts(0.47, 0.47, 0, 0.01).map((_, i) => { const p = V(); headPoint(0.47, lerp(TH0, TH1, i / 24), p, 0.012); return p; }), 0.018, 64, 8), rimMat));
    skull.add(skullRim);
    const snoutRims = new THREE.Group();
    snoutRims.add(new THREE.Mesh(tubeAlong(rimPts(0.44, 0.995, TH0, 0.012), 0.016, 64, 6), rimMat));
    snoutRims.add(new THREE.Mesh(tubeAlong(rimPts(0.44, 0.995, TH1, 0.012), 0.016, 64, 6), rimMat));
    snout.add(snoutRims);
    // nose
    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.085, 24, 16), mPlain);
    nose.scale.set(1, 0.7, 1.25); nose.position.copy(headPoint(0.985, Math.PI / 2, V(), 0)).add(V(0.02, -0.02, 0));
    snout.add(nose);
    // eyes + brow
    for (const sgn of [1, -1]) {
      const p = headPoint(0.455, Math.PI / 2 - sgn * 0.95, V(), 0.0);
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.055, 20, 14), mEye);
      eye.scale.set(1.5, 0.7, 0.6); eye.position.copy(p); eye.lookAt(p.clone().multiplyScalar(2)); eye.rotateZ(0.3 * sgn);
      skull.add(eye);
    }
    part('skull', skull, V(-0.2, 0.75, 0), V(0, 0, 0.25));
    part('snout', snout, V(0.95, 0.35, 0), V(0, 0, -0.15));

    // ears
    const earShape = new THREE.Shape();
    earShape.moveTo(-0.16, 0); earShape.quadraticCurveTo(-0.1, 0.28, 0.02, 0.42); earShape.quadraticCurveTo(0.12, 0.22, 0.16, 0); earShape.quadraticCurveTo(0, 0.05, -0.16, 0);
    const earGeo = plate(earShape, 0.05, 0.02);
    const ears = new THREE.Group();
    for (const sgn of [1, -1]) {
      const e = new THREE.Mesh(earGeo, mHead);
      const p = headPoint(0.14, Math.PI / 2 - sgn * 0.5, V(), 0);
      e.scale.setScalar(1.35);
      e.position.copy(p).add(V(0, -0.06, 0)); e.rotation.set(sgn * 0.3, sgn * 0.3, 0.3);
      ears.add(e);
    }
    part('ears', ears, V(-0.35, 1.25, 0), V(0, 0, 0.5));

    // lower jaw (open)
    const jawG = new THREE.Group();
    const jaw = new THREE.Mesh(paramSurface((u, v, o) => {
      const uu = lerp(0.14, 0.95, u), th = lerp(Math.PI + 0.36, 2 * Math.PI - 0.36, v);
      o.set(X(uu), CY(uu) - 0.02 + Math.sin(th) * (RB(uu) + 0.05), RZ(uu) * 0.93 * Math.cos(th));
      return o;
    }, 56, 24), mHead);
    const hinge = V(X(0.18), CY(0.18) - 0.05, 0);
    jaw.position.sub(hinge); jawG.position.copy(hinge); jawG.rotation.z = -0.42; jawG.add(jaw);
    const throat = new THREE.Mesh(new THREE.CircleGeometry(0.36, 32), mThroat);
    throat.position.set(X(0.06), 0.02, 0); throat.rotation.y = Math.PI / 2; throat.scale.set(1, 0.75, 1);
    draco.add(throat);
    this.throat = throat;
    part('jaw', jawG, V(0.25, -1.0, 0.35), V(0, 0, -0.35));

    // teeth (instanced cones along the lips)
    const toothGeo = new THREE.ConeGeometry(0.03, 0.13, 10, 1); toothGeo.translate(0, -0.065, 0);
    const upper = [], lower = [];
    for (const sgn of [1, -1]) {
      for (let i = 0; i < 9; i++) {
        const u = lerp(0.52, 0.96, i / 8);
        const p = headPoint(u, sgn > 0 ? TH0 + 0.06 : TH1 - 0.06, V(), -0.04);
        upper.push({ p, s: i === 7 ? 1.9 : 1 - i * 0.03, flip: false });
        const pl = V(X(u), CY(u) - 0.02 - RB(u) * 0.3, RZ(u) * 0.86 * sgn);
        lower.push({ p: pl, s: i === 6 ? 1.7 : 0.85, flip: true });
      }
    }
    const mkTeeth = (list, parent) => {
      const im = new THREE.InstancedMesh(toothGeo, mGold, list.length);
      const m = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = V();
      list.forEach((t, i) => { q.setFromEuler(new THREE.Euler(0, 0, t.flip ? Math.PI : 0)); sc.setScalar(t.s); m.compose(t.p, q, sc); im.setMatrixAt(i, m); });
      parent.add(im); return im;
    };
    const teethUp = new THREE.Group(); mkTeeth(upper, teethUp);
    part('teeth', teethUp, V(0.7, -0.15, 0.9), V(0.2, 0, 0));
    const lowerTeeth = new THREE.Group(); lowerTeeth.position.sub(hinge); mkTeeth(lower, lowerTeeth); jawG.add(lowerTeeth);

    // metal tongues fanned in the mouth
    const tongues = new THREE.Group();
    const tGeo = plate(leafShape(0.12, 0.62), 0.012, 0.008, 2);
    for (let i = 0; i < 3; i++) {
      const t = new THREE.Mesh(tGeo, mGold);
      t.position.set(X(0.45), CY(0.45) - 0.1, (i - 1) * 0.08);
      t.rotation.set(Math.PI / 2, (i - 1) * 0.2, -Math.PI / 2 + 0.25 - (i - 1) * 0.06);
      tongues.add(t);
    }
    part('tongues', tongues, V(1.25, -0.55, -0.55), V(0.4, 0.3, 0));

    // collar (neck sleeve) with plates and rings
    const collarProfile = [[0.46, -0.04], [0.5, 0], [0.5, 0.08], [0.47, 0.1], [0.47, 0.38], [0.5, 0.4], [0.5, 0.48], [0.46, 0.5]];
    const collar = new THREE.Mesh(lathe(collarProfile, 64), mPlain);
    collar.rotation.z = Math.PI / 2; collar.position.set(-0.52, 0, 0);
    const collarG = new THREE.Group(); collarG.add(collar);
    part('collar', collarG, V(-0.6, 0.15, 0), V(0, 0, 0));

    // overlapping scale plates around the collar (instanced)
    const scaleGeo = plate(leafShape(0.16, 0.24), 0.016, 0.01, 2);
    scaleGeo.rotateX(-Math.PI / 2);
    const nPer = 16, rows = 3;
    const plates = new THREE.InstancedMesh(scaleGeo, mScales, nPer * rows);
    this.plateData = [];
    for (let r = 0; r < rows; r++) for (let i = 0; i < nPer; i++) {
      const a = (i + (r % 2) * 0.5) / nPer * Math.PI * 2;
      this.plateData.push({ a, x: -0.62 - r * 0.13, r: 0.52 + r * 0.005 });
    }
    const platesG = new THREE.Group(); platesG.add(plates);
    this.plates = plates;
    part('plates', platesG, V(-0.4, 0, 0), V(0, 0, 0));
    this.updatePlates(0);

    // rings: two torus bands + beaded ring
    const rings = [];
    for (const [x, r] of [[-1.03, 0.47], [-0.5, 0.51]]) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.032, 14, 72), mGold);
      ring.rotation.y = Math.PI / 2; ring.position.x = x;
      const g = new THREE.Group(); g.add(ring); rings.push(g);
    }
    const bead = new THREE.InstancedMesh(new THREE.SphereGeometry(0.024, 10, 8), mGold, 28);
    const bm = new THREE.Matrix4();
    for (let i = 0; i < 28; i++) { const a = (i / 28) * Math.PI * 2; bm.makeTranslation(-0.78, Math.sin(a) * 0.53, Math.cos(a) * 0.53); bead.setMatrixAt(i, bm); }
    rings[1].add(bead);
    part('ring1', rings[0], V(-0.25, -1.45, 0), V(0, 0, 0));
    part('ring2', rings[1], V(-0.1, -2.05, 0), V(0, 0, 0));

    // pole: wooden shaft with bronze socket, ferrules and butt spike
    const pole = new THREE.Group();
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.06, 3.6, 20, 1), mWood);
    shaft.position.y = -2.25; pole.add(shaft);
    const socket = new THREE.Mesh(lathe([[0, 0], [0.09, 0], [0.1, 0.05], [0.075, 0.1], [0.075, 0.32], [0.1, 0.36], [0.085, 0.42], [0, 0.42]], 32), mPlain);
    socket.position.y = -0.85; pole.add(socket);
    const ferrule = new THREE.Mesh(lathe([[0, 0], [0.08, 0], [0.09, 0.04], [0.065, 0.12], [0.07, 0.2], [0, 0.2]], 28), mPlain);
    ferrule.position.y = -2.4; pole.add(ferrule);
    const spike = new THREE.Mesh(lathe([[0, -0.36], [0.03, -0.2], [0.07, 0], [0.065, 0.06], [0, 0.06]], 24), mPlain);
    spike.position.y = -4.05; pole.add(spike);
    // bracket from socket to collar
    const bracket = new THREE.Mesh(tubeAlong([V(0, -0.45, 0), V(-0.05, -0.38, 0), V(-0.3, -0.42, 0), V(-0.52, -0.46, 0)], 0.035, 24, 8), mPlain);
    pole.add(bracket);
    pole.position.x = -0.15;
    part('pole', pole, V(0, -1.2, 0), V(0, 0, 0.08));

    // fabric tail: CPU-animated tube (wind), double sided
    this.tailSeg = this.ctx.tierName === 'low' ? 70 : 110;
    this.tailRad = 22;
    const tailGeo = new THREE.BufferGeometry();
    const nv = (this.tailSeg + 1) * (this.tailRad + 1);
    tailGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(nv * 3), 3));
    tailGeo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(nv * 3), 3));
    const uv = new Float32Array(nv * 2); const idx = [];
    for (let i = 0; i <= this.tailSeg; i++) for (let j = 0; j <= this.tailRad; j++) {
      const k = i * (this.tailRad + 1) + j; uv[k * 2] = i / this.tailSeg; uv[k * 2 + 1] = j / this.tailRad;
      if (i < this.tailSeg && j < this.tailRad) { const a = k, b = k + 1, c = k + this.tailRad + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
    }
    tailGeo.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); tailGeo.setIndex(idx);
    const fab = fabric(512, 128);
    const mFab = new THREE.MeshPhysicalMaterial({ map: fab, roughness: 0.88, sheen: 0.7, sheenColor: new THREE.Color('#e0b252'), sheenRoughness: 0.5, side: THREE.DoubleSide });
    const tail = new THREE.Mesh(tailGeo, mFab);
    tail.castShadow = true;
    tail.frustumCulled = false;
    this.tail = tail;
    const tailG = new THREE.Group(); tailG.add(tail);
    part('tail', tailG, V(-1.6, -0.15, -0.6), V(0, 0.15, 0));
    this.updateTail(0, 0);

    draco.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    root.position.set(0.55, 0.35, 0);
    root.rotation.set(0.05, -0.5, 0.06);

    // ambient embers around the hero
    this.embers = new Embers(this.ctx.tierName === 'low' ? 120 : 260, [12, 9, 7], '#ffa04a');
    this.embers.points.position.set(0, 0, -1);
    this.group.add(this.embers.points);

    this.anchorObjs = { head: skull, teeth: teethUp, tail: tailG, pole };
    this.anchorLocal = { head: V(0.2, 0.5, 0.1), teeth: V(0.9, -0.15, 0.25), tail: V(-3.0, -0.6, 0), pole: V(0, -2.8, 0) };
    this.finalize();
  }

  updatePlates(spread) {
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
    this.plateData.forEach((d, i) => {
      const r = d.r * (1 + spread * 1.1);
      const pos = V(d.x - spread * 0.25 * (i % 3), Math.sin(d.a) * r, Math.cos(d.a) * r);
      e.set(d.a - Math.PI / 2, 0, -Math.PI / 2 + 0.3, 'XYZ');
      q.setFromEuler(new THREE.Euler(-d.a, 0, 0)).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, Math.PI / 2 + 0.25)));
      m.compose(pos, q, V(1, 1, 1));
      this.plates.setMatrixAt(i, m);
    });
    this.plates.instanceMatrix.needsUpdate = true;
  }

  // wind in the tail; `stretch` straightens it during the explosion
  updateTail(time, stretch) {
    const g = this.tail.geometry, P = g.attributes.position.array;
    const S = this.tailSeg, Rd = this.tailRad, L = 4.6;
    const p = V(), tan = V(), nrm = V(), bin = V(), up = V(0, 1, 0), prev = V();
    const spine = (s, out) => {
      const w = 1 - stretch * 0.7;
      const a = 0.42 * s * w;
      out.set(-1.05 - L * s, -0.55 * s * s + a * Math.sin(4.2 * s - time * 2.6) * 0.8, a * Math.cos(3.1 * s - time * 2.1 + 0.6) * 0.9 - 0.35 * s * s);
      return out;
    };
    for (let i = 0; i <= S; i++) {
      const s = i / S;
      spine(s, p); spine(Math.min(1, s + 0.01), prev);
      tan.subVectors(prev, p); if (i === S) { spine(s - 0.01, prev); tan.subVectors(p, prev); }
      tan.normalize(); bin.crossVectors(tan, up).normalize(); nrm.crossVectors(bin, tan).normalize();
      const flutter = 1 + 0.07 * Math.sin(18 * s - time * 7.0) * s;
      const r = (0.47 * (1 - 0.72 * Math.pow(s, 0.9)) + 0.02) * flutter * (1 + 0.15 * Math.sin(s * Math.PI) * (0.5 + 0.5 * Math.sin(time * 1.3)));
      for (let j = 0; j <= Rd; j++) {
        const th = (j / Rd) * Math.PI * 2;
        const fold = 1 + 0.05 * Math.sin(th * 5 + s * 12 - time * 4) * s;
        const c = Math.cos(th) * r * fold, sn = Math.sin(th) * r * fold;
        const k = (i * (Rd + 1) + j) * 3;
        P[k] = p.x + nrm.x * sn + bin.x * c; P[k + 1] = p.y + nrm.y * sn + bin.y * c; P[k + 2] = p.z + nrm.z * sn + bin.z * c;
      }
    }
    g.attributes.position.needsUpdate = true;
    g.computeVertexNormals();
  }

  // t: 0..1 across hero (0..0.42) + explode (0.42..1)
  update(t, time, dt) {
    this.time = time;
    const H = 0.42;
    const ex = range(t, H, 1);
    // cursor follow (idle), fades out during the explosion
    const follow = 1 - range(ex, 0, 0.2);
    this.turn.x += (this.cursor.x - this.turn.x) * Math.min(1, dt * 2.5);
    this.turn.y += (this.cursor.y - this.turn.y) * Math.min(1, dt * 2.5);
    const spin = easeInOut(range(ex, 0.02, 0.38)) * Math.PI;
    this.draco.rotation.set(-this.turn.y * 0.12 * follow, spin + this.turn.x * 0.22 * follow, 0);
    const bob = Math.sin(time * 0.8) * 0.06 * follow;
    this.root.position.y = 0.35 + bob;
    this.root.position.x = this.ctx.stage.portrait ? 0.15 : 0.55;
    // hero: slow settle; explode: parts separate
    const sep = easeInOut(range(ex, 0.3, 0.72));
    for (const k in this.parts) {
      const P = this.parts[k];
      P.g.position.copy(P.base).addScaledVector(P.explode, sep);
      P.g.rotation.set(P.rot.x * sep, P.rot.y * sep, P.rot.z * sep);
    }
    this.throat.visible = sep < 0.05;
    this.updatePlates(sep);
    if (this.group.visible) this.updateTail(time, sep);
    this.embers.u.uTime.value = time;
    this.embers.u.uOpacity.value = 1 - range(ex, 0.2, 0.6) * 0.7;
    this.embers.u.uPR.value = this.ctx.stage.dpr;
    this.ex = ex;
  }

  cam(t) {
    const ex = range(t, 0.42, 1);
    const hero = range(t, 0, 0.42);
    const intro = smooth(range(this.time || 0, 0.2, 2.6));
    const d = lerp(10.2, 9.4, smooth(hero)) + smooth(range(ex, 0.25, 0.75)) * 1.6 + (1 - intro) * 1.4;
    const px = lerp(-0.2, 0.3, smooth(ex));
    return setCam(this.camOut, px, 0.35 + smooth(ex) * 0.4, d, 0.05, -0.35, 0, 35);
  }

  rig(t) {
    const ex = range(t, 0.42, 1);
    const intro = smooth(range(this.time || 0, 0.1, 2.4)), rim = smooth(range(this.time || 0, 0.0, 1.4));
    return rig({
      bgTop: '#120f0c', bgBottom: '#050404', bgGlow: '#3a2410', glowY: 0.05, glowAmt: 0.55 + ex * 0.2,
      fogColor: '#0B0A09', fogDensity: 0.012,
      hemiSky: '#6b5a45', hemiGround: '#000000', hemiInt: 0.12,
      key: { color: '#ffd9a8', int: 1.1 * intro, pos: V(3.5 + this.turn.x * 1.5, 2.0 + this.turn.y, 6) },
      rimA: { color: '#E0B252', int: 5.5 * rim, pos: V(-4, 3.5, -6) },
      rimB: { color: '#ffb35c', int: 3.4 * intro, pos: V(6, 1, -5) },
      point: { color: '#E2541B', int: 2.0, pos: V(1.5, -2.6, 2.5) },
      target: V(0, 0, 0), shadowSize: 5, env: 0.55 * intro, exposure: lerp(0.7, 1.05, intro), bloom: 0.42,
    });
  }

  anchors() {
    const out = {};
    for (const k in this.anchorObjs) out[k] = this.anchorObjs[k].localToWorld(this.anchorLocal[k].clone());
    return out;
  }
}
