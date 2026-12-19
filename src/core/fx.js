// Shared effects: dissolve shader patch, surface sampling, morphing particles, embers.
import * as THREE from 'three';
import { MeshSurfaceSampler } from 'three/examples/jsm/math/MeshSurfaceSampler.js';
import { rng } from './noise.js';
import { softDot } from './textures.js';

// ---------------------------------------------------------------- dissolve
const NOISE_GLSL = /* glsl */`
float dHash(vec3 p){ p = fract(p*0.3183099 + 0.1); p *= 17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float dNoise(vec3 x){ vec3 i = floor(x); vec3 f = fract(x); f = f*f*(3.0-2.0*f);
  return mix(mix(mix(dHash(i+vec3(0,0,0)),dHash(i+vec3(1,0,0)),f.x), mix(dHash(i+vec3(0,1,0)),dHash(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(dHash(i+vec3(0,0,1)),dHash(i+vec3(1,0,1)),f.x), mix(dHash(i+vec3(0,1,1)),dHash(i+vec3(1,1,1)),f.x),f.y), f.z); }
float dFbm(vec3 p){ return dNoise(p)*0.62 + dNoise(p*2.3)*0.38; }`;

export function makeDissolveUniforms(scale = 2.2, edge = '#E0B252') {
  return { uDissolve: { value: 0 }, uDScale: { value: scale }, uDEdge: { value: new THREE.Color(edge) } };
}

export function patchDissolve(mat, U) {
  const prev = mat.onBeforeCompile;
  mat.onBeforeCompile = (sh, r) => {
    if (prev) prev(sh, r);
    Object.assign(sh.uniforms, U);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vDWorld;')
      .replace('#include <project_vertex>', `#include <project_vertex>
        vec4 dP = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          dP = instanceMatrix * dP;
        #endif
        vDWorld = (modelMatrix * dP).xyz;`);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec3 vDWorld; uniform float uDissolve; uniform float uDScale; uniform vec3 uDEdge;
        ${NOISE_GLSL}`)
      .replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
        float dn = dFbm(vDWorld * uDScale);
        float dth = uDissolve * 1.12 - 0.06;
        if (dn < dth) discard;
        float dEdge = (1.0 - smoothstep(0.0, 0.045, dn - dth)) * step(0.001, uDissolve) * (1.0 - smoothstep(0.85, 1.0, uDissolve));`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        totalEmissiveRadiance += uDEdge * dEdge * 2.6;`);
  };
  mat.customProgramCacheKey = () => 'dissolve-' + mat.type;
  return mat;
}

export function patchTree(root, U) {
  root.traverse((o) => {
    if (!o.material || o.userData.noDissolve) return;
    const ms = Array.isArray(o.material) ? o.material : [o.material];
    ms.forEach((m) => { if (!m.userData.dissolve && (m.isMeshStandardMaterial || m.isMeshPhysicalMaterial || m.isMeshLambertMaterial)) { patchDissolve(m, U); m.userData.dissolve = true; } });
  });
}

// ---------------------------------------------------------------- sampling
const _p = new THREE.Vector3(), _m = new THREE.Matrix4(), _n = new THREE.Vector3();
export function sampleObject(root, n, seed = 1) {
  root.updateMatrixWorld(true);
  const R = rng(seed);
  const items = [];
  root.traverse((o) => {
    if (!o.isMesh || !o.visible || o.userData.noSample) return;
    let vis = true; let q = o; while (q) { if (!q.visible) vis = false; q = q.parent; }
    if (!vis || !o.geometry.attributes.position) return;
    let g = o.geometry;
    if (!g.index && g.attributes.position.count < 3) return;
    if (g.index) { const p = new THREE.BufferGeometry(); p.setIndex(g.index); p.setAttribute('position', g.attributes.position); g = p.toNonIndexed(); }
    else { const p = new THREE.BufferGeometry(); p.setAttribute('position', g.attributes.position); g = p; }
    const sampler = new MeshSurfaceSampler(new THREE.Mesh(g)).setRandomGenerator(R).build();
    const area = sampler.distribution ? sampler.distribution[sampler.distribution.length - 1] : 1;
    const s = new THREE.Vector3(); o.matrixWorld.decompose(new THREE.Vector3(), new THREE.Quaternion(), s);
    const scale = Math.abs(s.x * s.y + s.y * s.z + s.x * s.z) / 3;
    const count = o.isInstancedMesh ? o.count : 1;
    items.push({ o, sampler, w: area * scale * count * (o.userData.sampleWeight ?? 1) });
  });
  const total = items.reduce((a, b) => a + b.w, 0) || 1;
  const out = new Float32Array(n * 3);
  let k = 0;
  items.forEach((it, idx) => {
    const cnt = idx === items.length - 1 ? n - k : Math.round((it.w / total) * n);
    for (let i = 0; i < cnt && k < n; i++, k++) {
      it.sampler.sample(_p, _n);
      if (it.o.isInstancedMesh) { it.o.getMatrixAt(Math.floor(R() * it.o.count), _m); _p.applyMatrix4(_m); }
      _p.applyMatrix4(it.o.matrixWorld);
      out[k * 3] = _p.x; out[k * 3 + 1] = _p.y; out[k * 3 + 2] = _p.z;
    }
  });
  for (; k < n; k++) { out[k * 3] = out[(k % Math.max(1, k)) * 3]; out[k * 3 + 1] = out[(k % Math.max(1, k)) * 3 + 1]; out[k * 3 + 2] = out[(k % Math.max(1, k)) * 3 + 2]; }
  // shuffle so that partial draw ranges stay spread over the surface
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(R() * (i + 1));
    for (let c = 0; c < 3; c++) { const t = out[i * 3 + c]; out[i * 3 + c] = out[j * 3 + c]; out[j * 3 + c] = t; }
  }
  return out;
}

// ---------------------------------------------------------------- morph particles
const P_VERT = /* glsl */`
attribute vec3 aFrom; attribute vec3 aTo; attribute vec4 aRand;
uniform float uMix; uniform float uTime; uniform float uSize; uniform float uSwirl; uniform float uLift; uniform float uPR;
varying float vGlow; varying float vA;
void main(){
  float d = aRand.x * 0.45;
  float m = smoothstep(d, d + 0.55, uMix);
  vec3 p = mix(aFrom, aTo, m);
  float arc = sin(m * 3.14159265);
  p += vec3(sin(aRand.y*6.283 + uTime*0.9 + m*5.0), cos(aRand.z*6.283 + uTime*0.7 + m*4.0), sin(aRand.w*6.283 + uTime*0.8)) * arc * uSwirl;
  p.y += arc * uLift * (0.4 + aRand.y);
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float twinkle = 0.65 + 0.35 * sin(uTime * (2.0 + aRand.z * 4.0) + aRand.w * 30.0);
  gl_PointSize = uSize * uPR * (0.55 + aRand.w * 0.9) * (1.0 + arc * 0.8) / max(0.5, -mv.z);
  vGlow = arc; vA = twinkle;
}`;
const P_FRAG = /* glsl */`
uniform sampler2D uTex; uniform vec3 uColA; uniform vec3 uColB; uniform float uOpacity;
varying float vGlow; varying float vA;
void main(){
  vec4 t = texture2D(uTex, gl_PointCoord);
  vec3 c = mix(uColA, uColB, vGlow);
  gl_FragColor = vec4(c * (0.75 + vGlow * 0.55), t.a * uOpacity * vA * 0.8);
}`;

export class MorphParticles {
  constructor(n) {
    this.n = n;
    const g = new THREE.BufferGeometry();
    const R = rng(21);
    const rand = new Float32Array(n * 4);
    for (let i = 0; i < n * 4; i++) rand[i] = R();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
    g.setAttribute('aFrom', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
    g.setAttribute('aTo', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
    g.setAttribute('aRand', new THREE.BufferAttribute(rand, 4));
    this.u = {
      uMix: { value: 0 }, uTime: { value: 0 }, uSize: { value: 24 }, uSwirl: { value: 0.35 }, uLift: { value: 0.6 },
      uPR: { value: 1 }, uTex: { value: softDot(64) }, uColA: { value: new THREE.Color('#E0B252') }, uColB: { value: new THREE.Color('#ffcf7a') }, uOpacity: { value: 0 },
    };
    this.points = new THREE.Points(g, new THREE.ShaderMaterial({
      uniforms: this.u, vertexShader: P_VERT, fragmentShader: P_FRAG, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    }));
    this.points.frustumCulled = false;
    this.points.renderOrder = 5;
    this.points.visible = false;
    this.key = null;
  }
  setShapes(key, from, to) {
    if (this.key === key) return;
    this.key = key;
    const g = this.points.geometry;
    g.attributes.aFrom.array.set(from.subarray(0, this.n * 3)); g.attributes.aFrom.needsUpdate = true;
    g.attributes.aTo.array.set(to.subarray(0, this.n * 3)); g.attributes.aTo.needsUpdate = true;
  }
}

// ---------------------------------------------------------------- embers (ambient, time based)
const E_VERT = /* glsl */`
attribute vec4 aRand; uniform float uTime; uniform float uSize; uniform float uPR; uniform vec3 uBox; uniform float uSpeed;
varying float vA;
void main(){
  float life = fract(aRand.w + uTime * uSpeed * (0.4 + aRand.x * 0.6));
  vec3 p = vec3((aRand.x - 0.5) * uBox.x, -uBox.y * 0.5 + life * uBox.y, (aRand.y - 0.5) * uBox.z);
  p.x += sin(uTime * 0.8 + aRand.z * 20.0 + life * 6.0) * 0.35;
  p.z += cos(uTime * 0.6 + aRand.x * 20.0) * 0.25;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  vA = smoothstep(0.0, 0.15, life) * (1.0 - smoothstep(0.6, 1.0, life)) * (0.5 + 0.5 * sin(uTime * 7.0 + aRand.z * 50.0));
  gl_PointSize = uSize * uPR * (0.4 + aRand.z) / max(0.5, -mv.z);
}`;
const E_FRAG = /* glsl */`
uniform sampler2D uTex; uniform vec3 uCol; uniform float uOpacity; varying float vA;
void main(){ vec4 t = texture2D(uTex, gl_PointCoord); gl_FragColor = vec4(uCol * 2.2, t.a * vA * uOpacity); }`;

export class Embers {
  constructor(n, box = [10, 8, 6], color = '#ff8a3a') {
    const g = new THREE.BufferGeometry();
    const R = rng(33);
    const rand = new Float32Array(n * 4);
    for (let i = 0; i < n * 4; i++) rand[i] = R();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
    g.setAttribute('aRand', new THREE.BufferAttribute(rand, 4));
    this.u = {
      uTime: { value: 0 }, uSize: { value: 18 }, uPR: { value: 1 }, uBox: { value: new THREE.Vector3(...box) }, uSpeed: { value: 0.07 },
      uTex: { value: softDot(32) }, uCol: { value: new THREE.Color(color) }, uOpacity: { value: 1 },
    };
    this.points = new THREE.Points(g, new THREE.ShaderMaterial({
      uniforms: this.u, vertexShader: E_VERT, fragmentShader: E_FRAG, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    }));
    this.points.frustumCulled = false;
    this.points.userData.noSample = true;
  }
}
