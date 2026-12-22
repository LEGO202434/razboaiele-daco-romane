// Renderer, post-processing, shared light rig, background and adaptive quality.
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export function detectTier() {
  const small = Math.min(window.innerWidth, window.innerHeight) < 600;
  const coarse = matchMedia('(pointer: coarse)').matches;
  const cores = navigator.hardwareConcurrency || 4;
  if (small || coarse) return 'low';
  if (cores <= 4) return 'mid';
  return 'high';
}

export const TIERS = {
  high: { dpr: 2, bloom: true, shadows: true, shadowSize: 2048, particles: 11000, terrain: 240, msaa: 4, tex: 1024 },
  mid: { dpr: 1.5, bloom: true, shadows: true, shadowSize: 1024, particles: 8000, terrain: 180, msaa: 2, tex: 512 },
  low: { dpr: 1.5, bloom: false, shadows: false, shadowSize: 512, particles: 4500, terrain: 128, msaa: 0, tex: 512 },
};

const BG_VERT = /* glsl */`
varying vec3 vDir;
void main(){ vDir = normalize(position); vec4 p = modelViewMatrix*vec4(position,1.0); gl_Position = projectionMatrix*p; gl_Position.z = gl_Position.w*0.9999; }`;
const BG_FRAG = /* glsl */`
uniform vec3 uTop; uniform vec3 uBottom; uniform vec3 uGlow; uniform float uGlowY; uniform float uGlowAmt; uniform float uGlowW; uniform float uTime;
varying vec3 vDir;
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
void main(){
  float y = vDir.y;
  vec3 c = mix(uBottom, uTop, smoothstep(-0.35, 0.65, y));
  float g = exp(-pow((y-uGlowY)*uGlowW, 2.0)) * uGlowAmt;
  float side = 0.6 + 0.4*smoothstep(-1.0, 1.0, -vDir.z);
  c += uGlow * g * side;
  c += (h(gl_FragCoord.xy + uTime) - 0.5) * 0.012; // dithering against banding
  gl_FragColor = vec4(c, 1.0);
  #include <colorspace_fragment>
}`;

export class Stage {
  constructor(canvas, tierName) {
    this.tierName = tierName;
    this.tier = { ...TIERS[tierName] };
    const r = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', alpha: false });
    r.outputColorSpace = THREE.SRGBColorSpace;
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = 1;
    r.shadowMap.enabled = this.tier.shadows;
    r.shadowMap.type = THREE.PCFShadowMap;
    this.renderer = r;
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(35, 1, 0.05, 400);
    this.scene.add(this.camera);
    this.scene.fog = new THREE.FogExp2(0x000000, 0.02);

    const pmrem = new THREE.PMREMGenerator(r);
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();

    // background dome
    this.bgUniforms = {
      uTop: { value: new THREE.Color() }, uBottom: { value: new THREE.Color() }, uGlow: { value: new THREE.Color() },
      uGlowY: { value: 0 }, uGlowAmt: { value: 0 }, uGlowW: { value: 3.2 }, uTime: { value: 0 },
    };
    const bg = new THREE.Mesh(new THREE.SphereGeometry(200, 32, 16), new THREE.ShaderMaterial({
      uniforms: this.bgUniforms, vertexShader: BG_VERT, fragmentShader: BG_FRAG, side: THREE.BackSide, depthWrite: false, fog: false,
    }));
    bg.renderOrder = -10;
    bg.frustumCulled = false;
    this.bg = bg;
    this.camera.add(bg); // follows camera

    // light rig (fixed light count → no shader recompiles while scrolling)
    const L = {};
    L.hemi = new THREE.HemisphereLight(0xffffff, 0x000000, 0);
    L.key = new THREE.DirectionalLight(0xffffff, 1);
    L.key.castShadow = this.tier.shadows;
    L.key.shadow.mapSize.set(this.tier.shadowSize, this.tier.shadowSize);
    L.key.shadow.bias = -0.0004;
    L.key.shadow.normalBias = 0.02;
    L.key.shadow.radius = 4;
    L.rimA = new THREE.DirectionalLight(0xffffff, 0);
    L.rimB = new THREE.DirectionalLight(0xffffff, 0);
    L.point = new THREE.PointLight(0xffffff, 0, 30, 1.6);
    for (const k in L) this.scene.add(L[k]);
    this.scene.add(L.key.target, L.rimA.target, L.rimB.target);
    this.lights = L;

    this.size = { w: 1, h: 1 };
    this.dpr = Math.min(window.devicePixelRatio || 1, this.tier.dpr);
    this.buildComposer();
    this.frames = [];
    this.degradeStep = 0;
  }

  buildComposer() {
    const r = this.renderer;
    const rt = new THREE.WebGLRenderTarget(2, 2, { type: THREE.HalfFloatType, samples: this.tier.msaa });
    this.composer = new EffectComposer(r, rt);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.35, 0.55, 0.82);
    this.bloom.enabled = this.tier.bloom;
    this.composer.addPass(this.bloom);
    this.composer.addPass(new OutputPass());
  }

  resize(w, h) {
    this.size = { w, h };
    this.renderer.setPixelRatio(this.dpr);
    this.renderer.setSize(w, h, false);
    this.composer.setPixelRatio(this.dpr);
    this.composer.setSize(w, h);
    this.bloom.resolution.set(w * 0.5, h * 0.5);
    this.camera.aspect = w / h;
    // portrait: push the subject up so captions sit below it
    const portrait = h > w * 1.1;
    this.portrait = portrait;
    if (portrait) this.camera.setViewOffset(w, h, 0, h * 0.16, w, h);
    else this.camera.clearViewOffset();
    this.camera.updateProjectionMatrix();
  }

  applyRig(s) {
    const L = this.lights, B = this.bgUniforms;
    B.uTop.value.copy(s.bgTop); B.uBottom.value.copy(s.bgBottom); B.uGlow.value.copy(s.bgGlow);
    B.uGlowY.value = s.glowY; B.uGlowAmt.value = s.glowAmt; B.uGlowW.value = s.glowW;
    this.scene.fog.color.copy(s.fogColor); this.scene.fog.density = s.fogDensity;
    L.hemi.color.copy(s.hemiSky); L.hemi.groundColor.copy(s.hemiGround); L.hemi.intensity = s.hemiInt;
    for (const k of ['key', 'rimA', 'rimB']) {
      L[k].color.copy(s[k].color); L[k].intensity = s[k].int; L[k].position.copy(s[k].pos); L[k].target.position.copy(s.target);
    }
    L.point.color.copy(s.point.color); L.point.intensity = s.point.int; L.point.position.copy(s.point.pos);
    const sc = L.key.shadow.camera;
    sc.left = -s.shadowSize; sc.right = s.shadowSize; sc.top = s.shadowSize; sc.bottom = -s.shadowSize; sc.near = 0.5; sc.far = 80;
    sc.updateProjectionMatrix();
    this.scene.environmentIntensity = s.env;
    this.renderer.toneMappingExposure = s.exposure;
    this.bloom.strength = s.bloom;
  }

  render(dt) {
    this.bgUniforms.uTime.value += dt;
    this.composer.render(dt);
    this.monitor(dt);
  }

  // adaptive quality: drop resolution, then bloom, if frames are slow
  monitor(dt) {
    if (document.hidden) return;
    this.frames.push(dt);
    if (this.frames.length < 90) return;
    const sorted = this.frames.slice().sort((a, b) => a - b);
    const med = sorted[sorted.length >> 1];
    this.frames.length = 0;
    if (med > 1 / 45) {
      if (this.dpr > 1) { this.dpr = Math.max(1, this.dpr - 0.25); this.resize(this.size.w, this.size.h); }
      else if (this.bloom.enabled) { this.bloom.enabled = false; }
      else if (this.renderer.shadowMap.enabled && this.lights.key.castShadow) { this.lights.key.castShadow = false; }
      this.degradeStep++;
      if (this.onDegrade) this.onDegrade(this.degradeStep);
    }
  }
}

// ---------------------------------------------------------------- rig settings
const C = (c) => new THREE.Color(c);
const V = (x, y, z) => new THREE.Vector3(x, y, z);
export function rig(o = {}) {
  return {
    bgTop: C(o.bgTop ?? '#0B0A09'), bgBottom: C(o.bgBottom ?? '#050404'), bgGlow: C(o.bgGlow ?? '#000000'),
    glowY: o.glowY ?? 0, glowAmt: o.glowAmt ?? 0, glowW: o.glowW ?? 3.2,
    fogColor: C(o.fogColor ?? '#0B0A09'), fogDensity: o.fogDensity ?? 0.02,
    hemiSky: C(o.hemiSky ?? '#ffffff'), hemiGround: C(o.hemiGround ?? '#000000'), hemiInt: o.hemiInt ?? 0.2,
    key: { color: C(o.key?.color ?? '#ffe7c4'), int: o.key?.int ?? 1, pos: o.key?.pos ?? V(4, 6, 5) },
    rimA: { color: C(o.rimA?.color ?? '#E0B252'), int: o.rimA?.int ?? 0, pos: o.rimA?.pos ?? V(-5, 3, -5) },
    rimB: { color: C(o.rimB?.color ?? '#E0B252'), int: o.rimB?.int ?? 0, pos: o.rimB?.pos ?? V(5, 2, -5) },
    point: { color: C(o.point?.color ?? '#E2541B'), int: o.point?.int ?? 0, pos: o.point?.pos ?? V(0, 1, 2) },
    target: o.target ?? V(0, 0, 0),
    shadowSize: o.shadowSize ?? 6,
    env: o.env ?? 0.5, exposure: o.exposure ?? 1, bloom: o.bloom ?? 0.35,
  };
}

export function blendRig(a, b, t, out) {
  const mix = (x, y, o) => {
    if (x instanceof THREE.Color) return o.copy(x).lerp(y, t);
    if (x instanceof THREE.Vector3) return o.copy(x).lerp(y, t);
    if (typeof x === 'number') return x + (y - x) * t;
    for (const k in x) o[k] = mix(x[k], y[k], o[k]);
    return o;
  };
  return mix(a, b, out);
}
export function cloneRig(r) {
  const c = (x) => {
    if (x instanceof THREE.Color || x instanceof THREE.Vector3) return x.clone();
    if (typeof x === 'number') return x;
    const o = {}; for (const k in x) o[k] = c(x[k]); return o;
  };
  return c(r);
}
