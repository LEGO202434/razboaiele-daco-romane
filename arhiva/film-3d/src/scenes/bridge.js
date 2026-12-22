// Scene 6: Apollodorus's bridge at Drobeta assembles (piers, timber arches, deck); the camera then travels along it.
import * as THREE from 'three';
import { SceneBase, setCam } from './base.js';
import { stone, wood, heightToNormal, makeTex } from '../core/textures.js';
import { rig } from '../core/stage.js';
import { fbm2, range, smooth, easeInOut, lerp, easeOutExpo } from '../core/noise.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const NP = 20, SPAN = 2.4, DECK_Y = 2.35, PIER_TOP = 1.35;

function rippleNormal(N) {
  const h = new Float32Array(N * N);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const u = x / N, v = y / N;
    h[y * N + x] = fbm2(Math.cos(u * 6.283) * 1.5 + u * 4, Math.sin(v * 6.283) * 1.5 + v * 12, 4) * 0.5 + Math.sin(v * 80 + fbm2(u * 4, v * 4, 2) * 6) * 0.08;
  }
  const t = makeTex(heightToNormal(h, N, N, 6), { repeat: true });
  return t;
}

export class BridgeScene extends SceneBase {
  constructor(ctx) { super(ctx, { dissolveScale: 1.4 }); this.sampleStartT = 0.5; }

  build() {
    const T = this.ctx.tier.tex >> 1;
    const st = stone(T, { color: '#8f8574', dark: '#4e473c', rows: 8, cols: 3, seed: 21 });
    [st.map, st.normalMap, st.roughnessMap].forEach((x) => x.repeat.set(0.9, 0.9));
    const mStone = new THREE.MeshStandardMaterial({ ...st, roughness: 1 });
    const wd = wood(256, { color: '#7a5634' });
    const mWood = new THREE.MeshStandardMaterial({ ...wd, roughness: 1 });
    const L = NP * SPAN;
    this.L = L;
    const x0 = -L / 2;

    // water
    this.waterN = rippleNormal(256);
    this.waterN.repeat.set(10, 10);
    const water = new THREE.Mesh(new THREE.PlaneGeometry(260, 260), new THREE.MeshStandardMaterial({ color: '#17130f', roughness: 0.42, metalness: 0.1, normalMap: this.waterN, normalScale: new THREE.Vector2(0.2, 0.2) }));
    water.rotation.x = -Math.PI / 2; water.userData.noSample = true; water.receiveShadow = true;
    this.group.add(water);

    // far banks: low hills in haze
    const hillMat = new THREE.MeshStandardMaterial({ color: '#2a2118', roughness: 1, side: THREE.DoubleSide });
    for (const sx of [-1, 1]) {
      const hg = new THREE.PlaneGeometry(60, 80, 60, 40); hg.rotateX(-Math.PI / 2);
      const hp = hg.attributes.position;
      for (let i = 0; i < hp.count; i++) { const x = hp.getX(i), z = hp.getZ(i); const d = (x + 30) / 60; hp.setY(i, Math.max(-0.5, d * 4 - 0.6 + fbm2(x * 0.08 + sx * 9, z * 0.08, 4) * 3 * d)); }
      hg.computeVertexNormals();
      const hill = new THREE.Mesh(hg, hillMat);
      hill.scale.x = sx; hill.position.set(sx * (L / 2 + 31), 0, 0); hill.receiveShadow = true; hill.userData.noSample = true;
      this.group.add(hill);
    }

    // piers: extruded plan with pointed cutwaters (river flows along z)
    const plan = new THREE.Shape();
    const w = 0.38, l = 0.62, tip = 0.95;
    plan.moveTo(-w, -l); plan.lineTo(0, -tip); plan.lineTo(w, -l); plan.lineTo(w, l); plan.lineTo(0, tip); plan.lineTo(-w, l); plan.closePath();
    const pierGeo = new THREE.ExtrudeGeometry(plan, { depth: PIER_TOP + 1.2, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04, bevelSegments: 2 });
    pierGeo.rotateX(-Math.PI / 2); pierGeo.translate(0, -1.2, 0);
    const cap = new THREE.BoxGeometry(0.95, 0.12, 1.4);
    this.piers = [];
    for (let i = 0; i <= NP; i++) {
      const g = new THREE.Group();
      const pm = new THREE.Mesh(pierGeo, mStone); pm.castShadow = pm.receiveShadow = true;
      const cm = new THREE.Mesh(cap, mStone); cm.position.y = PIER_TOP + 0.06; cm.castShadow = true;
      g.add(pm, cm);
      g.position.x = x0 + i * SPAN;
      this.group.add(g);
      this.piers.push(g);
    }

    // timber arch ribs (box-section beams extruded along arcs) + struts
    const beam = new THREE.Shape(); beam.moveTo(-0.045, -0.06); beam.lineTo(0.045, -0.06); beam.lineTo(0.045, 0.06); beam.lineTo(-0.045, 0.06); beam.closePath();
    const archPts = [];
    for (let k = 0; k <= 24; k++) { const t = k / 24, a = Math.PI * t; archPts.push(V(-SPAN / 2 + 0.42 + (SPAN - 0.84) * t, PIER_TOP + 0.12 + Math.sin(a) * 0.62, 0)); }
    const archCurve = new THREE.CatmullRomCurve3(archPts);
    const ribGeo = new THREE.ExtrudeGeometry(beam, { steps: 40, bevelEnabled: false, extrudePath: archCurve });
    const strutGeo = new THREE.BoxGeometry(0.06, 1, 0.06);
    this.arches = [];
    for (let i = 0; i < NP; i++) {
      const g = new THREE.Group();
      g.position.x = x0 + (i + 0.5) * SPAN;
      for (const z of [-0.42, 0, 0.42]) { const r = new THREE.Mesh(ribGeo, mWood); r.position.z = z; r.castShadow = true; g.add(r); }
      const struts = new THREE.InstancedMesh(strutGeo, mWood, 7 * 3);
      const m = new THREE.Matrix4();
      let k = 0;
      for (let s = 0; s < 7; s++) {
        const t = (s + 0.5) / 7, x = -SPAN / 2 + 0.42 + (SPAN - 0.84) * t, y = PIER_TOP + 0.12 + Math.sin(Math.PI * t) * 0.62;
        const hgt = DECK_Y - y;
        for (const z of [-0.42, 0, 0.42]) { m.makeScale(1, hgt, 1).setPosition(x, y + hgt / 2, z); struts.setMatrixAt(k++, m); }
      }
      struts.castShadow = true;
      g.add(struts);
      // horizontal stringer under the deck
      const str = new THREE.Mesh(new THREE.BoxGeometry(SPAN, 0.1, 1.1), mWood); str.position.y = DECK_Y - 0.05; g.add(str);
      this.group.add(g);
      this.arches.push(g);
    }

    // deck planks + railings (one piece per span so it can slide in)
    const deckGeo = new THREE.BoxGeometry(SPAN, 0.08, 1.25);
    const railPost = new THREE.BoxGeometry(0.05, 0.32, 0.05);
    const rail = new THREE.BoxGeometry(SPAN, 0.04, 0.04);
    const wd2 = wood(256, { color: '#8a6640' });
    [wd2.map, wd2.normalMap, wd2.roughnessMap].forEach((x) => { x.repeat.set(1, 10); x.rotation = Math.PI / 2; });
    const mDeck = new THREE.MeshStandardMaterial({ ...wd2, roughness: 1 });
    this.decks = [];
    for (let i = 0; i < NP; i++) {
      const g = new THREE.Group();
      g.position.set(x0 + (i + 0.5) * SPAN, DECK_Y + 0.04, 0);
      const d = new THREE.Mesh(deckGeo, mDeck); d.receiveShadow = d.castShadow = true; g.add(d);
      const posts = new THREE.InstancedMesh(railPost, mWood, 12);
      const m = new THREE.Matrix4(); let k = 0;
      for (let s = 0; s < 6; s++) for (const z of [-0.6, 0.6]) { m.makeTranslation(-SPAN / 2 + (s + 0.5) * (SPAN / 6), 0.2, z); posts.setMatrixAt(k++, m); }
      g.add(posts);
      for (const z of [-0.6, 0.6]) { const r = new THREE.Mesh(rail, mWood); r.position.set(0, 0.34, z); g.add(r); }
      this.group.add(g);
      this.decks.push(g);
    }

    // end portals (masonry gates)
    const gate = new THREE.Shape(); gate.moveTo(-0.9, 0); gate.lineTo(0.9, 0); gate.lineTo(0.9, 1.8); gate.lineTo(-0.9, 1.8); gate.closePath();
    const hole = new THREE.Path(); hole.moveTo(-0.45, 0); hole.lineTo(0.45, 0); hole.lineTo(0.45, 0.9); hole.absarc(0, 0.9, 0.45, 0, Math.PI, false); hole.lineTo(-0.45, 0);
    gate.holes.push(hole);
    const gateGeo = new THREE.ExtrudeGeometry(gate, { depth: 0.6, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 1 });
    gateGeo.rotateY(Math.PI / 2); gateGeo.translate(-0.3, 0, 0);
    this.gates = [];
    for (const sx of [-1, 1]) {
      const gm = new THREE.Mesh(gateGeo, mStone); gm.position.set(sx * (L / 2 + 0.2), DECK_Y, 0); gm.castShadow = true;
      this.group.add(gm); this.gates.push(gm);
      const abut = new THREE.Mesh(new THREE.BoxGeometry(2.2, DECK_Y + 1.2, 2.2), mStone);
      abut.position.set(sx * (L / 2 + 1.0), (DECK_Y - 1.2) / 2, 0); abut.castShadow = abut.receiveShadow = true; abut.userData.noSample = true;
      this.group.add(abut);
    }
    this.finalize();
  }

  update(t, time) {
    const build = range(t, 0, 0.52);
    this.piers.forEach((g, i) => {
      const k = easeOutExpo(range(build, i * 0.012, 0.22 + i * 0.012));
      g.position.y = -3.2 * (1 - k); g.visible = k > 0.001;
    });
    this.arches.forEach((g, i) => {
      const k = easeOutExpo(range(build, 0.28 + i * 0.014, 0.42 + i * 0.014));
      g.scale.set(1, Math.max(0.001, k), 1); g.position.y = (1 - k) * 0.6; g.visible = k > 0.001;
    });
    this.decks.forEach((g, i) => {
      const k = easeOutExpo(range(build, 0.56 + i * 0.016, 0.66 + i * 0.016));
      g.position.z = (1 - k) * 4; g.position.y = DECK_Y + 0.04 + (1 - k) * 1.2; g.visible = k > 0.001;
    });
    this.gates.forEach((g) => { const k = easeOutExpo(range(build, 0.85, 1)); g.scale.y = Math.max(0.001, k); g.visible = k > 0.001; });
    this.waterN.offset.set(time * 0.006, time * 0.02);
  }

  cam(t) {
    const L = this.L;
    const fly = easeInOut(range(t, 0.55, 1));
    // wide orbit while it assembles
    const a = lerp(-0.62, -0.32, smooth(range(t, 0, 0.55)));
    const wide = V(Math.sin(a) * 26 - 4, lerp(7.5, 5.5, range(t, 0, 0.55)), Math.cos(a) * 26);
    const wideT = V(-2, 1.4, 0);
    // travel on the deck
    const px = lerp(-L / 2 - 1.5, L / 2 - 6, fly);
    const on = V(px, DECK_Y + 0.75, 0.1 + Math.sin(fly * 9) * 0.05);
    const onT = V(px + 6, DECK_Y + 0.55, 0.15);
    const k = smooth(range(t, 0.52, 0.66));
    const p = wide.lerp(on, k), tg = wideT.lerp(onT, k);
    const portrait = this.ctx.stage.portrait;
    return setCam(this.camOut, p.x, p.y, p.z, tg.x, tg.y, tg.z, lerp(34, 52, k));
  }

  rig(t) {
    return rig({
      bgTop: '#2a221c', bgBottom: '#0c0a08', bgGlow: '#c9853f', glowY: 0.0, glowAmt: 0.7, glowW: 9,
      fogColor: '#2b2017', fogDensity: 0.022,
      hemiSky: '#e8c99a', hemiGround: '#1a140e', hemiInt: 0.45,
      key: { color: '#ffc47e', int: 2.5, pos: V(-30, 9, -18) },
      rimA: { color: '#E0B252', int: 1.6, pos: V(10, 5, -25) },
      rimB: { color: '#ffe2b8', int: 0.5, pos: V(0, 8, 20) },
      point: { int: 0 },
      target: V(0, 0, 0), shadowSize: 26, env: 0.5, exposure: 1.05, bloom: 0.2,
    });
  }
}
