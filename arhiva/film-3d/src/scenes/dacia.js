// Scene 3: mountains of the Orăștie range, then the sanctuaries of Sarmizegetusa Regia; low flight through mist.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { SceneBase, setCam } from './base.js';
import { lathe, merge } from '../core/geo.js';
import { stone, smoke, wood } from '../core/textures.js';
import { rig } from '../core/stage.js';
import { ridged2, fbm2, rng, range, smooth, easeInOut, clamp, lerp } from '../core/noise.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const TER = 1.9; // terrace height

function terrainH(x, z) {
  const r = ridged2(x * 0.045 + 3, z * 0.045 + 7, 5);
  const big = fbm2(x * 0.02, z * 0.02, 3);
  let h = r * 9 + big * 4 - 1.5;
  // valleys get deeper away from the sanctuary ridge
  h += Math.min(0, Math.abs(z + 18) * 0.05 - 1.2);
  // flatten the sanctuary terrace
  const d = Math.hypot(x * 0.8, z);
  const f = smooth(range(d, 9.5, 15));
  return lerp(TER + fbm2(x * 0.3, z * 0.3, 2) * 0.05, h, f);
}

export class DaciaScene extends SceneBase {
  constructor(ctx) { super(ctx, { dissolveScale: 0.9 }); this.particleColor = '#e9c47a'; }

  build() {
    const seg = this.ctx.tier.terrain;
    const S = 90;
    // ---------------- terrain
    const g = new THREE.PlaneGeometry(S, S, seg, seg);
    g.rotateX(-Math.PI / 2);
    const pos = g.attributes.position, col = new Float32Array(pos.count * 3);
    const cForest = new THREE.Color('#1d2a1f'), cRock = new THREE.Color('#4b4a42'), cHigh = new THREE.Color('#6a6a5e'), cEarth = new THREE.Color('#3d3a2d'), c = new THREE.Color();
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), z = pos.getZ(i), h = terrainH(x, z);
      pos.setY(i, h);
    }
    g.computeVertexNormals();
    const nrm = g.attributes.normal;
    for (let i = 0; i < pos.count; i++) {
      const h = pos.getY(i), slope = 1 - nrm.getY(i);
      c.copy(cForest).lerp(cRock, clamp(slope * 2.2)).lerp(cHigh, clamp((h - 7) / 5));
      if (Math.hypot(pos.getX(i) * 0.8, pos.getZ(i)) < 10) c.lerp(cEarth, 0.6);
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const terrain = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, metalness: 0 }));
    terrain.receiveShadow = true;
    this.group.add(terrain);
    this.terrain = terrain;

    // ---------------- forest (instanced firs)
    const cones = [];
    for (let k = 0; k < 5; k++) { const cg = new THREE.ConeGeometry(0.42 - k * 0.07, 0.7, 9, 1, true); cg.translate(0, 0.55 + k * 0.36, 0); cones.push(cg); }
    const trunk = new THREE.CylinderGeometry(0.04, 0.06, 0.6, 5); trunk.translate(0, 0.3, 0);
    const treeGeo = merge([...cones, trunk]);
    const nTrees = this.ctx.tierName === 'low' ? 1400 : 3600;
    const trees = new THREE.InstancedMesh(treeGeo, new THREE.MeshStandardMaterial({ color: '#16241a', roughness: 1, side: THREE.DoubleSide }), nTrees);
    const R = rng(4), m = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = V(), p = V(), tc = new THREE.Color();
    let n = 0;
    for (let tries = 0; tries < nTrees * 6 && n < nTrees; tries++) {
      const x = (R() - 0.5) * S * 0.92, z = (R() - 0.5) * S * 0.92;
      if (Math.hypot(x * 0.8, z) < 11) continue;
      const h = terrainH(x, z);
      const sl = Math.abs(terrainH(x + 0.5, z) - h) + Math.abs(terrainH(x, z + 0.5) - h);
      if (sl > 0.7 || h > 9.5) continue;
      const s = 0.45 + R() * 0.55;
      p.set(x, h - 0.05, z); q.setFromAxisAngle(V(0, 1, 0), R() * 6.28); sc.set(s, s * (0.9 + R() * 0.5), s);
      m.compose(p, q, sc); trees.setMatrixAt(n, m);
      tc.setHSL(0.37 + R() * 0.05, 0.22, 0.05 + R() * 0.05); trees.setColorAt(n, tc);
      n++;
    }
    trees.count = n;
    trees.castShadow = true;
    trees.userData.sampleWeight = 0.4;
    this.group.add(trees);

    // ---------------- sanctuaries (rise from the ground during the scene)
    const T = this.ctx.tier.tex >> 1;
    const andesite = stone(T, { color: '#6f6a62', dark: '#3c3934', rows: 1, cols: 1, seed: 2 });
    const limestone = stone(T, { color: '#b9ae98', dark: '#7d735f', rows: 1, cols: 1, seed: 5 });
    const mAnd = new THREE.MeshStandardMaterial({ ...andesite, roughness: 1 });
    const mLime = new THREE.MeshStandardMaterial({ ...limestone, roughness: 1 });
    const wd = wood(256, { color: '#5a3d24' });
    const mWood = new THREE.MeshStandardMaterial({ ...wd, roughness: 1 });
    this.sanct = new THREE.Group();
    this.group.add(this.sanct);
    this.rise = [];
    const addRise = (obj, delay) => { this.sanct.add(obj); this.rise.push({ obj, delay, y: obj.position.y }); };

    // great circular sanctuary
    const circ = new THREE.Group(); circ.position.set(-4.2, TER, 1.5);
    const curb = new THREE.InstancedMesh(new RoundedBoxGeometry(0.34, 0.16, 0.2, 2, 0.04), mAnd, 104);
    for (let i = 0; i < 104; i++) { const a = (i / 104) * Math.PI * 2; m.compose(V(Math.cos(a) * 3.2, 0.06, Math.sin(a) * 3.2), q.setFromAxisAngle(V(0, 1, 0), -a), V(1, 1, 1)); curb.setMatrixAt(i, m); }
    circ.add(curb);
    const posts = new THREE.InstancedMesh(new RoundedBoxGeometry(0.09, 0.8, 0.09, 1, 0.02), mWood, 84);
    for (let i = 0; i < 84; i++) { const a = (i / 84) * Math.PI * 2; m.compose(V(Math.cos(a) * 2.7, 0.4, Math.sin(a) * 2.7), q.setFromAxisAngle(V(0, 1, 0), -a), V(1, 0.85 + (i % 7 === 0 ? 0.35 : 0), 1)); posts.setMatrixAt(i, m); }
    circ.add(posts);
    const apse = new THREE.InstancedMesh(new RoundedBoxGeometry(0.11, 1.2, 0.11, 1, 0.02), mWood, 30);
    for (let i = 0; i < 30; i++) { const a = Math.PI * 0.15 + (i / 29) * Math.PI * 1.7; m.compose(V(Math.cos(a) * 1.3, 0.6, Math.sin(a) * 0.9), q.identity(), V(1, 1, 1)); apse.setMatrixAt(i, m); }
    circ.add(apse);
    addRise(circ, 0.0);

    // rectangular sanctuaries: andesite drums carrying weathered wooden columns
    const drumGeo = lathe([[0, 0], [0.28, 0], [0.31, 0.03], [0.31, 0.15], [0.28, 0.18], [0, 0.18]], 28);
    const colGeo = lathe([[0, 0], [0.13, 0], [0.12, 0.08], [0.11, 2.4], [0.13, 2.5], [0, 2.5]], 14);
    const rect = (cx, cz, rows, cols, gap, dl) => {
      const grp = new THREE.Group(); grp.position.set(cx, TER, cz);
      const drums = new THREE.InstancedMesh(drumGeo, mAnd, rows * cols);
      const pillars = new THREE.InstancedMesh(colGeo, mWood, rows * cols);
      let k = 0, kp = 0;
      for (let r = 0; r < rows; r++) for (let cc = 0; cc < cols; cc++) {
        const x = (cc - (cols - 1) / 2) * gap, z = (r - (rows - 1) / 2) * gap;
        m.compose(V(x, 0, z), q.identity(), V(1, 1, 1)); drums.setMatrixAt(k++, m);
        const keep = R();
        if (keep > 0.25) { const hgt = keep > 0.7 ? 1 : 0.35 + keep * 0.6; m.compose(V(x, 0.18, z), q.setFromAxisAngle(V(0, 1, 0), R() * 6), V(1, hgt, 1)); pillars.setMatrixAt(kp++, m); }
      }
      pillars.count = kp;
      drums.castShadow = pillars.castShadow = true;
      grp.add(drums, pillars);
      addRise(grp, dl);
    };
    rect(3.6, -2.6, 4, 10, 0.95, 0.12);
    rect(4.4, 3.4, 3, 6, 1.0, 0.2);

    // andesite sun disc: ring of sectors + center
    const disc = new THREE.Group(); disc.position.set(-0.4, TER, 6.2);
    const sector = new THREE.Shape();
    const r0 = 0.45, r1 = 1.7, a0 = 0.02, a1 = (Math.PI * 2) / 10 - 0.02;
    sector.moveTo(Math.cos(a0) * r0, Math.sin(a0) * r0);
    sector.absarc(0, 0, r1, a0, a1, false);
    sector.lineTo(Math.cos(a1) * r0, Math.sin(a1) * r0);
    sector.absarc(0, 0, r0, a1, a0, true);
    const secGeo = new THREE.ExtrudeGeometry(sector, { depth: 0.12, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.025, bevelSegments: 2, curveSegments: 12 });
    secGeo.rotateX(-Math.PI / 2);
    for (let i = 0; i < 10; i++) { const s = new THREE.Mesh(secGeo, mAnd); s.rotation.y = (i / 10) * Math.PI * 2; s.castShadow = s.receiveShadow = true; disc.add(s); }
    const center = new THREE.Mesh(lathe([[0, 0], [0.4, 0], [0.42, 0.06], [0.38, 0.16], [0, 0.18]], 32), mAnd);
    disc.add(center);
    addRise(disc, 0.25);

    // paved road of limestone slabs
    const slabs = new THREE.InstancedMesh(new RoundedBoxGeometry(0.7, 0.08, 0.5, 2, 0.03), mLime, 34);
    for (let i = 0; i < 34; i++) { const t = i / 33; const x = lerp(-8, 8, t), z = Math.sin(t * 3) * 1.2 - 0.6; m.compose(V(x + (R() - 0.5) * 0.1, TER + 0.02, z + (R() - 0.5) * 0.3), q.setFromAxisAngle(V(0, 1, 0), (R() - 0.5) * 0.3), V(1, 1, 1)); slabs.setMatrixAt(i, m); }
    slabs.receiveShadow = true;
    addRise(slabs, 0.05);

    // ---------------- mist sprites (never sampled, never dissolved)
    const mistTex = smoke(256, 4);
    this.mist = [];
    const nm = this.ctx.tierName === 'low' ? 10 : 18;
    for (let i = 0; i < nm; i++) {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: mistTex, color: '#9aa597', transparent: true, opacity: 0.16, depthWrite: false, fog: false }));
      const s = 10 + R() * 14;
      sp.scale.set(s, s * 0.45, 1);
      sp.userData = { noSample: true, noDissolve: true, x: (R() - 0.5) * 40, y: TER + 0.6 + R() * 2.5, z: (R() - 0.5) * 34, sp: 0.2 + R() * 0.5 };
      this.group.add(sp); this.mist.push(sp);
    }

    // camera path: aerial → descent → low between the columns
    this.camPath = new THREE.CatmullRomCurve3([V(3, 19, 27), V(10, 13, 20), V(12, 7.5, 12), V(9.5, 3.4, 3.2), V(7.6, 2.55, -1.2), V(4.4, 2.45, -2.7), V(0.6, 2.6, -3.4), V(-3.6, 3.4, -6.5)]);
    this.tgtPath = new THREE.CatmullRomCurve3([V(0, 2, 0), V(0, 2, 0), V(1, 2.2, 0), V(3.6, 2.3, -2.2), V(1.5, 2.4, -2.8), V(-2, 2.5, -2.6), V(-4.2, 2.3, 0.5), V(-4.2, 2.2, 1.5)]);
    this.finalize();
  }

  sample(t, n, seed) {
    if (t > 0.01) return super.sample(t, n, seed);
    const out = new Float32Array(n * 3), R = rng(seed);
    for (let i = 0; i < n; i++) {
      const x = (R() - 0.5) * 46, z = (R() - 0.5) * 40 - 2;
      out[i * 3] = x; out[i * 3 + 1] = terrainH(x, z) + 0.05; out[i * 3 + 2] = z;
    }
    return out;
  }

  update(t, time) {
    const r = easeInOut(range(t, 0.08, 0.42));
    for (const it of this.rise) {
      const k = smooth(range(r, it.delay, it.delay + 0.6));
      it.obj.position.y = it.y - (1 - k) * 3.2;
      it.obj.visible = k > 0.001;
    }
    for (const sp of this.mist) {
      const d = sp.userData;
      sp.position.set(((d.x + time * d.sp + 20) % 40) - 20, d.y, d.z);
      sp.material.opacity = 0.16 * (1 - this.U.uDissolve.value) * (0.4 + 0.6 * range(t, 0.2, 0.5));
    }
  }

  cam(t) {
    const u = easeInOut(t) * 0.94 + 0.03;
    const p = this.camPath.getPoint(u), tg = this.tgtPath.getPoint(Math.min(1, u + 0.02));
    return setCam(this.camOut, p.x, p.y, p.z, tg.x, tg.y, tg.z, lerp(42, 50, range(t, 0.4, 0.8)));
  }

  rig(t) {
    return rig({
      bgTop: '#18211B', bgBottom: '#0a0d0b', bgGlow: '#b98f4c', glowY: 0.0, glowAmt: 0.3,
      fogColor: '#18211B', fogDensity: lerp(0.016, 0.045, range(t, 0.3, 0.7)),
      hemiSky: '#8c9a84', hemiGround: '#120e0b', hemiInt: 0.4,
      key: { color: '#ffd29a', int: 2.4, pos: V(-30, 14, -22) },
      rimA: { color: '#E0B252', int: 1.4, pos: V(-20, 6, -30) },
      rimB: { color: '#9fb5a3', int: 0.4, pos: V(20, 10, 15) },
      point: { int: 0 },
      target: V(0, 0, 0), shadowSize: 16, env: 0.2, exposure: 1.0, bloom: 0.2,
    });
  }
}
