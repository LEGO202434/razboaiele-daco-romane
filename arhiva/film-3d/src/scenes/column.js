// Scene 8 (signature): Trajan's Column rises, the camera spirals up, then the carved band peels away
// and unrolls into a horizontal frieze of six original relief scenes.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { SceneBase, setCam } from './base.js';
import { lathe } from '../core/geo.js';
import { marble, readHeight, heightToNormal, makeTex, canvas } from '../core/textures.js';
import { rig } from '../core/stage.js';
import { drawFrieze } from './relief.js';
import { range, smooth, easeInOut, lerp, clamp } from '../core/noise.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const RC = 0.56, HS = 8.2, TURNS = 23, PITCH = HS / TURNS, REP = 14;
const HF = 2.3, CYCLE = 16 * HF; // flat frieze: band height and length of one 6-panel cycle
const X0 = -0.6, YF = 6.4, ZF = 3.6;
const S0 = 1 - 1 / REP;

function colorFromHeight(hc) {
  const { width: w, height: h } = hc;
  const H = readHeight(hc);
  const c = canvas(w, h), x = c.getContext('2d'), img = x.createImageData(w, h);
  const base = [222, 210, 190], warm = [196, 178, 150];
  for (let i = 0; i < w * h; i++) {
    const v = H[i], ao = 0.8 + v * 0.3;
    const k = Math.max(0, Math.min(1, (0.4 - v) * 1.6)) * 0.6;
    img.data[i * 4] = (base[0] + (warm[0] - base[0]) * k) * ao;
    img.data[i * 4 + 1] = (base[1] + (warm[1] - base[1]) * k) * ao;
    img.data[i * 4 + 2] = (base[2] + (warm[2] - base[2]) * k) * ao;
    img.data[i * 4 + 3] = 255;
  }
  x.putImageData(img, 0, 0);
  return { color: c, H };
}

export class ColumnScene extends SceneBase {
  constructor(ctx) { super(ctx, { dissolveScale: 2.0 }); this.friezeIndex = -1; this.particleColor = '#efe3cc'; this.sampleStartT = 0.18; }

  build() {
    const low = this.ctx.tierName === 'low';
    const PW = low ? 512 : 1024, PH = low ? 192 : 384;
    const hc = drawFrieze(PW, PH);
    const { color, H } = colorFromHeight(hc);
    const W = PW * 6;
    const map = makeTex(color, { srgb: true, repeat: true, aniso: 8 });
    const nmap = makeTex(heightToNormal(H, W, PH, low ? 4 : 7), { repeat: true, aniso: 8 });
    map.wrapT = nmap.wrapT = THREE.ClampToEdgeWrapping;

    const mb = marble(this.ctx.tier.tex >> 1, { color: '#ddd2bf', vein: '#b3a68f' });
    const mMarble = new THREE.MeshStandardMaterial({ ...mb, roughness: 0.9 });
    this.col = new THREE.Group();
    this.group.add(this.col);

    // pedestal, laurel torus, core shaft, capital
    const ped = new THREE.Mesh(new RoundedBoxGeometry(2.7, 2.2, 2.7, 3, 0.06), mMarble); ped.position.y = -1.1;
    const cornice = new THREE.Mesh(new RoundedBoxGeometry(3.0, 0.26, 3.0, 2, 0.05), mMarble); cornice.position.y = -0.1;
    const plinth = new THREE.Mesh(new RoundedBoxGeometry(3.1, 0.3, 3.1, 2, 0.05), mMarble); plinth.position.y = -2.1;
    const torus = new THREE.Mesh(new THREE.TorusGeometry(RC + 0.1, 0.14, 16, 64), mMarble); torus.rotation.x = Math.PI / 2; torus.position.y = 0.12;
    const core = new THREE.Mesh(new THREE.CylinderGeometry(RC - 0.03, RC - 0.02, HS, 64, 1, true), mMarble); core.position.y = HS / 2 + 0.1;
    const capital = new THREE.Mesh(lathe([[RC - 0.02, 0], [RC + 0.06, 0.06], [RC + 0.28, 0.26], [RC + 0.3, 0.32], [0, 0.32]], 64), mMarble); capital.position.y = HS + 0.1;
    const abacus = new THREE.Mesh(new RoundedBoxGeometry(1.55, 0.28, 1.55, 2, 0.04), mMarble); abacus.position.y = HS + 0.56;
    const drum = new THREE.Mesh(lathe([[0.42, 0], [0.45, 0.05], [0.4, 0.5], [0.44, 0.56], [0, 0.56]], 48), mMarble); drum.position.y = HS + 0.7;
    [ped, cornice, plinth, torus, core, capital, abacus, drum].forEach((m) => { m.castShadow = m.receiveShadow = true; this.col.add(m); });

    // ---------------- the carved ribbon (helix ↔ flat)
    const NS = low ? 1400 : 2600, NW = 8;
    const nv = (NS + 1) * (NW + 1);
    const pos = new Float32Array(nv * 3), flat = new Float32Array(nv * 3), nH = new Float32Array(nv * 3), nF = new Float32Array(nv * 3), aS = new Float32Array(nv), uv = new Float32Array(nv * 2);
    const sampleH = (u, w) => {
      const x = Math.floor((((u % 1) + 1) % 1) * (W - 1)), y = Math.floor((1 - w) * (PH - 1));
      return H[y * W + x];
    };
    let k = 0;
    for (let i = 0; i <= NS; i++) {
      const s = i / NS;
      const th = Math.PI / 2 - 2 * Math.PI * TURNS * s;
      // flat / rolled state
      let fx, fz, fnx, fnz;
      if (s >= S0) { fx = X0 + ((s - S0) / (1 - S0)) * CYCLE; fz = ZF; fnx = 0; fnz = 1; }
      else {
        const a = ((S0 - s) / (1 - S0)) * CYCLE * 0.11;
        let phi = 0, r = 0.75, acc = 0;
        while (acc < a && r > 0.2) { const dphi = 0.05; acc += r * dphi; phi += dphi; r = Math.max(0.2, 0.75 - phi * 0.006); }
        fx = X0 - r * Math.sin(phi); fz = ZF - 0.75 + r * Math.cos(phi); fnx = -Math.sin(phi); fnz = Math.cos(phi);
      }
      for (let j = 0; j <= NW; j++, k++) {
        const w = j / NW;
        const u = s * REP;
        const d = (sampleH(u, w * 0.98 + 0.01) - 0.3) * 0.05;
        const y = s * HS + w * PITCH + 0.1;
        const cx = Math.cos(th), cz = Math.sin(th);
        pos[k * 3] = cx * (RC + d); pos[k * 3 + 1] = y; pos[k * 3 + 2] = cz * (RC + d);
        nH[k * 3] = cx; nH[k * 3 + 1] = 0; nH[k * 3 + 2] = cz;
        flat[k * 3] = fx + fnx * d * 4; flat[k * 3 + 1] = YF - HF / 2 + w * HF; flat[k * 3 + 2] = fz + fnz * d * 4;
        nF[k * 3] = fnx; nF[k * 3 + 1] = 0; nF[k * 3 + 2] = fnz;
        aS[k] = s;
        uv[k * 2] = u; uv[k * 2 + 1] = w;
      }
    }
    const idx = [];
    for (let i = 0; i < NS; i++) for (let j = 0; j < NW; j++) {
      const a = i * (NW + 1) + j, b = a + 1, c = a + NW + 1, d = c + 1;
      idx.push(a, b, c, b, d, c);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('normal', new THREE.BufferAttribute(nH.slice(), 3));
    g.setAttribute('aFlat', new THREE.BufferAttribute(flat, 3));
    g.setAttribute('aNH', new THREE.BufferAttribute(nH, 3));
    g.setAttribute('aNF', new THREE.BufferAttribute(nF, 3));
    g.setAttribute('aS', new THREE.BufferAttribute(aS, 1));
    g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    g.setIndex(idx);
    this.peelU = { uPeel: { value: 0 }, uDelay: { value: 1.6 } };
    const rm = new THREE.MeshStandardMaterial({ map, normalMap: nmap, normalScale: new THREE.Vector2(1.4, 1.4), roughness: 0.82, side: THREE.DoubleSide });
    rm.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, this.peelU);
      sh.vertexShader = sh.vertexShader
        .replace('#include <common>', '#include <common>\nattribute vec3 aFlat; attribute vec3 aNH; attribute vec3 aNF; attribute float aS; uniform float uPeel; uniform float uDelay;')
        .replace('#include <beginnormal_vertex>', `float pe = smoothstep(0.0, 1.0, clamp(uPeel * (1.0 + uDelay) - uDelay * (1.0 - aS), 0.0, 1.0));
          vec3 objectNormal = normalize(mix(aNH, aNF, pe));
          #ifdef USE_TANGENT
            vec3 objectTangent = vec3( tangent.xyz );
          #endif`)
        .replace('#include <begin_vertex>', `float arcK = sin(3.14159265 * pe);
          vec3 transformed = mix(position, aFlat, pe) + aNH * arcK * 1.4 + vec3(0.0, arcK * 0.5, 0.0);`);
    };
    rm.customProgramCacheKey = () => 'ribbon';
    const ribbon = new THREE.Mesh(g, rm);
    ribbon.frustumCulled = false;
    ribbon.receiveShadow = true;
    this.ribbon = ribbon;
    this.col.add(ribbon);
    this.finalize();
  }

  update(t) {
    const rise = easeInOut(range(t, 0, 0.16));
    this.col.position.y = -13 * (1 - rise);
    this.peelU.uPeel.value = easeInOut(range(t, 0.58, 0.78));
    const pan = this.pan(t);
    this.friezeIndex = t > 0.78 ? clamp(Math.floor((pan - X0) / (CYCLE / 6)), 0, 5) : -1;
  }

  // the unrolled frieze breaks into fragments: sample the flat strip directly
  sample(t, n, seed) {
    if (t < 0.99) return super.sample(t, n, seed);
    const out = new Float32Array(n * 3);
    let r = seed * 9301 + 49297;
    const rnd = () => { r = (r * 9301 + 49297) % 233280; return r / 233280; };
    for (let i = 0; i < n; i++) {
      out[i * 3] = this.pan(1) + (rnd() - 0.5) * 11; out[i * 3 + 1] = YF - HF / 2 + rnd() * HF; out[i * 3 + 2] = ZF + rnd() * 0.08;
    }
    return out;
  }

  pan(t) { return lerp(X0 + CYCLE / 12, X0 + CYCLE - CYCLE / 12, easeInOut(range(t, 0.8, 1))); }

  cam(t) {
    const portrait = this.ctx.stage.portrait;
    const back = 1;
    // rise: wide, low view
    let p = V(0.6, 2.6, 13.5 * back), tg = V(0, 4.6, 0), fov = 40;
    // spiral climb
    const sp = range(t, 0.14, 0.58);
    if (sp > 0) {
      const e = easeInOut(sp);
      const phi = Math.PI / 2 + e * Math.PI * 2 * 1.3;
      const r = lerp(13.5, 3.6, smooth(range(sp, 0, 0.3))) * back;
      const y = lerp(2.6, HS + 0.6, e);
      const ps = V(Math.cos(phi) * r * (sp < 0.3 ? 0.08 + 0.92 * smooth(range(sp, 0, 0.3)) : 1) + 0.6 * (1 - smooth(range(sp, 0, 0.3))), y, Math.sin(phi) * r);
      const ts = V(0, lerp(4.6, y + 0.2, smooth(range(sp, 0, 0.3))), 0);
      const k = smooth(range(sp, 0, 0.12));
      p.lerp(ps, k); tg.lerp(ts, k);
    }
    // move to face the unrolled frieze, then pan along it
    // pull back to watch the band peel off, then face the unrolled frieze and pan along it
    const pb = smooth(range(t, 0.56, 0.64)) * (1 - smooth(range(t, 0.72, 0.8)));
    if (pb > 0) { p.lerp(V(6.5 * back, 6.2, 9.5 * back), pb); tg.lerp(V(0.8, 5.6, 1.2), pb); fov = lerp(fov, 42, pb); }
    const pe = smooth(range(t, 0.72, 0.8));
    if (pe > 0) {
      const x = this.pan(t);
      const dist = 6.4;
      p.lerp(V(x, YF - 0.7, ZF + dist), pe); tg.lerp(V(x, YF - 0.95, ZF), pe); fov = lerp(fov, portrait ? 38 : 34, pe);
    }
    setCam(this.camOut, p.x, p.y, p.z, tg.x, tg.y, tg.z, fov);
    this.camOut.kMax = lerp(1.9, 2.8, pe);
    return this.camOut;
  }

  rig(t) {
    const pe = range(t, 0.6, 0.8);
    const fr = smooth(range(t, 0.7, 0.8));
    const keyPos = V(-6, 14, 9).lerp(V(this.pan(t) - 9, YF + 7, ZF + 6), fr);
    return rig({
      bgTop: '#3a342c', bgBottom: '#0e0c0a', bgGlow: '#e9dcc4', glowY: 0.25, glowAmt: 0.35,
      fogColor: '#1b1814', fogDensity: lerp(0.02, 0.028, pe),
      hemiSky: '#efe3cc', hemiGround: '#2a2219', hemiInt: 0.55,
      key: { color: '#ffe6c2', int: lerp(3.0, 3.6, fr), pos: keyPos },
      rimA: { color: '#E0B252', int: 2.2, pos: V(5, 6, -8) },
      rimB: { color: '#ffffff', int: 0.35, pos: V(8, 4, 8) },
      point: { int: 0 },
      target: V(this.pan(t) * fr, lerp(4, YF, fr), lerp(0, ZF, fr)), shadowSize: 7, env: lerp(0.4, 0.25, fr), exposure: 1.0, bloom: 0.18,
    });
  }
}
