// Scene 7: ember light and smoke; Roman shields lock into a wall before a Dacian rampart; the siege.
import * as THREE from 'three';
import { SceneBase, setCam } from './base.js';
import { paramSurface } from '../core/geo.js';
import { canvas, makeTex, stone, smoke, wood } from '../core/textures.js';
import { rig } from '../core/stage.js';
import { Embers } from '../core/fx.js';
import { rng, fbm2, range, smooth, easeInOut, lerp } from '../core/noise.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);

function shieldTex() {
  const c = canvas(256, 384), x = c.getContext('2d');
  x.fillStyle = '#6d1a10'; x.fillRect(0, 0, 256, 384);
  const g = x.createLinearGradient(0, 0, 256, 384); g.addColorStop(0, 'rgba(255,255,255,0.06)'); g.addColorStop(1, 'rgba(0,0,0,0.25)');
  x.fillStyle = g; x.fillRect(0, 0, 256, 384);
  x.strokeStyle = '#c99540'; x.lineWidth = 10; x.strokeRect(14, 14, 228, 356);
  x.fillStyle = '#c99540';
  // stylized wings and lightning (generic legionary motif, original drawing)
  for (const s of [-1, 1]) {
    x.save(); x.translate(128, 192); x.scale(s, 1);
    for (let i = 0; i < 5; i++) { x.beginPath(); x.ellipse(40 + i * 14, -30 - i * 12, 34 - i * 4, 8, -0.6, 0, Math.PI * 2); x.fill(); }
    x.beginPath(); x.moveTo(20, 30); x.lineTo(70, 70); x.lineTo(55, 74); x.lineTo(100, 130); x.lineTo(48, 86); x.lineTo(62, 82); x.closePath(); x.fill();
    x.restore();
  }
  // wear
  const img = x.getImageData(0, 0, 256, 384);
  for (let i = 0; i < 256 * 384; i++) { const k = 0.86 + (fbm2((i % 256) * 0.05, ((i / 256) | 0) * 0.05, 3) * 0.2) + Math.random() * 0.05; img.data[i * 4] *= k; img.data[i * 4 + 1] *= k; img.data[i * 4 + 2] *= k; }
  x.putImageData(img, 0, 0);
  return makeTex(c, { srgb: true });
}

export class War2Scene extends SceneBase {
  constructor(ctx) { super(ctx, { dissolveScale: 1.8, edge: '#ff7a3d' }); this.particleColor = '#ff8a4c'; }

  build() {
    const R = rng(9);
    const T = this.ctx.tier.tex >> 1;
    // ground: a rising slope toward the rampart
    const gg = new THREE.PlaneGeometry(80, 60, 120, 90); gg.rotateX(-Math.PI / 2);
    const gp = gg.attributes.position;
    for (let i = 0; i < gp.count; i++) { const x = gp.getX(i), z = gp.getZ(i); gp.setY(i, Math.max(0, -z - 3) * 0.28 + fbm2(x * 0.15, z * 0.15, 4) * 0.5 + Math.max(0, -z - 18) * 0.6); }
    gg.computeVertexNormals();
    const ground = new THREE.Mesh(gg, new THREE.MeshStandardMaterial({ color: '#2a1d15', roughness: 1 }));
    ground.receiveShadow = true; ground.userData.sampleWeight = 0.15;
    this.group.add(ground);
    this.groundH = (x, z) => Math.max(0, -z - 3) * 0.28 + fbm2(x * 0.15, z * 0.15, 4) * 0.5 + Math.max(0, -z - 18) * 0.6;

    // murus dacicus: ashlar wall with timber beam ends, a wooden tower
    const st = stone(T, { color: '#7d7466', dark: '#3d372f', rows: 5, cols: 4, seed: 31 });
    [st.map, st.normalMap, st.roughnessMap].forEach((x) => x.repeat.set(6, 1));
    const wallZ = -9;
    const wall = new THREE.Mesh(new THREE.BoxGeometry(26, 2.6, 1.4), new THREE.MeshStandardMaterial({ ...st, roughness: 1 }));
    wall.position.set(0, this.groundH(0, wallZ) + 1.1, wallZ); wall.castShadow = wall.receiveShadow = true;
    this.group.add(wall);
    const beamEnds = new THREE.InstancedMesh(new THREE.BoxGeometry(0.11, 0.11, 0.08), new THREE.MeshStandardMaterial({ color: '#140b06', roughness: 1 }), 120);
    const m = new THREE.Matrix4(); let k = 0;
    for (let r = 0; r < 4; r++) for (let c = 0; c < 30; c++) { m.makeTranslation(-12.6 + c * 0.87 + (r % 2) * 0.4, wall.position.y - 0.9 + r * 0.6, wallZ + 0.72); beamEnds.setMatrixAt(k++, m); }
    this.group.add(beamEnds);
    const wd = wood(256, { color: '#4a3220' });
    const mWood = new THREE.MeshStandardMaterial({ ...wd, roughness: 1 });
    const pal = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.09, 0.1, 1.4, 6), mWood, 90);
    for (let i = 0; i < 90; i++) { m.makeTranslation(-12.8 + i * 0.29, wall.position.y + 1.9, wallZ - 0.3); pal.setMatrixAt(i, m); }
    pal.castShadow = true;
    this.group.add(pal);
    const tower = new THREE.Group();
    const tb = new THREE.Mesh(new THREE.BoxGeometry(2.4, 3.6, 2.4), mWood); tb.position.y = 1.8; tb.castShadow = true;
    const roof = new THREE.Mesh(new THREE.ConeGeometry(2.0, 1.2, 4), mWood); roof.position.y = 4.2; roof.rotation.y = Math.PI / 4;
    tower.add(tb, roof); tower.position.set(5.5, wall.position.y + 1.2, wallZ - 0.5);
    this.group.add(tower);
    // mountains behind (silhouettes)
    const mg = new THREE.PlaneGeometry(140, 30, 140, 1);
    const mp = mg.attributes.position;
    for (let i = 0; i < mp.count; i++) if (mp.getY(i) > 0) mp.setY(i, 6 + Math.abs(fbm2(mp.getX(i) * 0.04, 1, 4)) * 22);
    const mts = new THREE.Mesh(mg, new THREE.MeshBasicMaterial({ color: '#1a0e09', fog: true }));
    mts.position.set(0, 0, -45); mts.userData.noSample = true;
    this.group.add(mts);

    // shields: curved scuta with rim and boss
    const sw = 0.62, sh = 1.02, bend = 0.14;
    const face = paramSurface((u, v, o) => { const x = (u - 0.5) * sw, y = (v - 0.5) * sh; o.set(x, y, -bend * Math.pow((u - 0.5) * 2, 2)); return o; }, 16, 4);
    const tex = shieldTex();
    const mShield = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7, metalness: 0.05, side: THREE.DoubleSide });
    const mMetal = new THREE.MeshStandardMaterial({ color: '#c99540', metalness: 1, roughness: 0.35 });
    const boss = new THREE.SphereGeometry(0.1, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2); boss.rotateX(Math.PI / 2); boss.translate(0, 0, 0.01);
    const rimPts = [];
    for (let i = 0; i <= 40; i++) {
      const t = i / 40; let u, v;
      if (t < 0.25) { u = t / 0.25; v = 0; } else if (t < 0.5) { u = 1; v = (t - 0.25) / 0.25; } else if (t < 0.75) { u = 1 - (t - 0.5) / 0.25; v = 1; } else { u = 0; v = 1 - (t - 0.75) / 0.25; }
      rimPts.push(V((u - 0.5) * sw, (v - 0.5) * sh, -bend * Math.pow((u - 0.5) * 2, 2)));
    }
    const rimGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rimPts, true, 'catmullrom', 0.05), 80, 0.018, 5, true);
    const cols = 7, rows = 5, n = cols * rows;
    this.nS = n;
    this.shields = new THREE.InstancedMesh(face, mShield, n);
    this.rims = new THREE.InstancedMesh(rimGeo, mMetal, n);
    this.bosses = new THREE.InstancedMesh(boss, mMetal, n);
    [this.shields, this.rims, this.bosses].forEach((im) => { im.castShadow = true; im.receiveShadow = true; this.group.add(im); });
    this.sData = [];
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const front = r === 0, side = c === 0 || c === cols - 1;
      const tx = (c - (cols - 1) / 2) * 0.64, tz = r * 0.66;
      // formation pose: front row upright, sides turned out, inner rows overhead (testudo)
      let rot;
      if (front) rot = new THREE.Euler(0, 0, 0);
      else if (side) rot = new THREE.Euler(0, (c === 0 ? 1 : -1) * Math.PI / 2, 0);
      else rot = new THREE.Euler(-Math.PI / 2 + 0.12, 0, 0);
      const ty = front || side ? 0.62 : 1.55;
      this.sData.push({
        to: V(tx + (side && !front ? (c === 0 ? -0.18 : 0.18) : 0), ty, tz), rotTo: new THREE.Quaternion().setFromEuler(rot),
        from: V(tx * 2.2 + (R() - 0.5) * 3, 0.6 + R() * 0.4, tz * 2 + 4 + R() * 4), rotFrom: new THREE.Quaternion().setFromEuler(new THREE.Euler((R() - 0.5) * 0.6, (R() - 0.5) * 1.6, (R() - 0.5) * 0.4)),
        delay: (rows - r) * 0.05 + R() * 0.12,
      });
    }
    this.formation = new THREE.Group();
    this.group.add(this.formation);

    // smoke + embers + fire glow
    const smk = smoke(256, 12);
    this.smoke = [];
    const ns = this.ctx.tierName === 'low' ? 10 : 22;
    for (let i = 0; i < ns; i++) {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: smk, color: '#4a342a', transparent: true, opacity: 0.5, depthWrite: false }));
      sp.userData = { noSample: true, x: (R() - 0.5) * 30, z: wallZ - 2 + (R() - 0.5) * 10, s: 6 + R() * 8, sp: 0.2 + R() * 0.3, ph: R() };
      this.group.add(sp); this.smoke.push(sp);
    }
    const glow = smoke(128, 30);
    this.fires = [];
    for (let i = 0; i < 6; i++) {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: '#ff6a2a', transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false }));
      sp.position.set(-10 + i * 4 + R(), wall.position.y + 2.2 + R(), wallZ - 1.5); sp.scale.set(4, 3, 1);
      sp.userData = { noSample: true, ph: R() * 10 };
      this.group.add(sp); this.fires.push(sp);
    }
    this.embers = new Embers(this.ctx.tierName === 'low' ? 200 : 420, [30, 14, 16], '#ff7a35');
    this.embers.points.position.set(0, 5, -4); this.embers.u.uSpeed.value = 0.05; this.embers.u.uSize.value = 26;
    this.group.add(this.embers.points);
    this.finalize();
  }

  update(t, time) {
    const asm = range(t, 0.0, 0.36), adv = easeInOut(range(t, 0.34, 0.75));
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), p = V(), one = V(1, 1, 1);
    const zBase = lerp(2.5, -3.4, adv), march = Math.sin(time * 5) * 0.025 * (adv > 0 && adv < 1 ? 1 : 0);
    this.sData.forEach((d, i) => {
      const k = easeInOut(range(asm, d.delay, d.delay + 0.55));
      p.copy(d.from).lerp(d.to, k); p.z += zBase; p.y += this.groundH(p.x, p.z) + march;
      q.copy(d.rotFrom).slerp(d.rotTo, k);
      m.compose(p, q, one);
      this.shields.setMatrixAt(i, m); this.rims.setMatrixAt(i, m); this.bosses.setMatrixAt(i, m);
    });
    this.shields.instanceMatrix.needsUpdate = this.rims.instanceMatrix.needsUpdate = this.bosses.instanceMatrix.needsUpdate = true;
    const fade = 1 - this.U.uDissolve.value;
    const thick = 0.35 + range(t, 0.3, 0.8) * 0.4;
    this.smoke.forEach((s) => {
      const d = s.userData, life = (time * d.sp * 0.1 + d.ph) % 1;
      s.position.set(d.x + life * 3, 2 + life * 9, d.z); s.scale.setScalar(d.s * (0.6 + life));
      s.material.opacity = thick * Math.sin(life * Math.PI) * fade;
    });
    this.fires.forEach((s) => { s.material.opacity = (0.55 + 0.3 * Math.sin(time * 9 + s.userData.ph) * Math.sin(time * 3.3 + s.userData.ph)) * fade; });
    this.embers.u.uTime.value = time; this.embers.u.uPR.value = this.ctx.stage.dpr; this.embers.u.uOpacity.value = fade;
    this.flicker = 0.85 + 0.15 * Math.sin(time * 11) * Math.sin(time * 4.7);
  }

  cam(t) {
    const adv = easeInOut(range(t, 0.34, 0.75)), up = easeInOut(range(t, 0.7, 1));
    const zf = lerp(2.5, -3.4, adv);
    const p = V(lerp(5.5, 4.2, adv), lerp(1.8, 2.5, adv), zf + lerp(8.0, 7.6, adv));
    const tg = V(lerp(-0.5, 0, adv), lerp(1.2, 1.8, adv), zf - 4);
    p.lerp(V(1.5, 2.4, zf + 6.5), up); tg.lerp(V(0, 7.5, -30), up);
    return setCam(this.camOut, p.x, p.y, p.z, tg.x, tg.y, tg.z, 42);
  }

  rig(t) {
    const f = this.flicker || 1, late = range(t, 0.7, 1);
    return rig({
      bgTop: '#2a0f07', bgBottom: '#090403', bgGlow: '#E2541B', glowY: 0.05, glowAmt: 0.9 - late * 0.35,
      fogColor: '#1d0b05', fogDensity: 0.035,
      hemiSky: '#ff8a4c', hemiGround: '#0a0504', hemiInt: 0.25,
      key: { color: '#ff8a3d', int: 3.2 * f * (1 - late * 0.4), pos: V(-4, 7, -16) },
      rimA: { color: '#E2541B', int: 3.5 * f, pos: V(6, 3, -14) },
      rimB: { color: '#ffd6a0', int: 0.45, pos: V(8, 6, 10) },
      point: { color: '#ff6a2a', int: 40 * f * (1 - late * 0.5), pos: V(0, 3.5, -7) },
      target: V(0, 0, -2), shadowSize: 12, env: 0.2, exposure: 1.0, bloom: 0.55,
    });
  }
}
