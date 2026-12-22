// Master timeline: global progress p (0..1) → visible scene(s), camera, lights, particle morphs.
import * as THREE from 'three';
import { rig as mkRig, blendRig, cloneRig } from './core/stage.js';
import { MorphParticles } from './core/fx.js';
import { range, smooth, easeInOut } from './core/noise.js';

export class Film {
  constructor(stage, data, modules) {
    this.stage = stage;
    this.data = data;
    this.modules = modules; // [{ scene, entries: ['hero','draco'] }]
    this.layout();
    this.particles = new MorphParticles(stage.tier.particles);
    stage.scene.add(this.particles.points);
    modules.forEach((m) => stage.scene.add(m.scene.group));
    this.rigTmp = cloneRig(mkRig());
    this.camA = { pos: new THREE.Vector3(), target: new THREE.Vector3(), fov: 35 };
    this.tmpTarget = new THREE.Vector3();
  }

  layout() {
    const total = this.data.reduce((a, s) => a + s.vh, 0);
    this.totalVh = total;
    let acc = 0;
    this.entries = this.data.map((s) => {
      const e = { id: s.id, start: acc / total, end: (acc + s.vh) / total };
      acc += s.vh; return e;
    });
    const byId = Object.fromEntries(this.entries.map((e) => [e.id, e]));
    this.tw = 95 / total; // transition window ≈ one screen of scrolling
    this.modules.forEach((m, i) => {
      m.start = byId[m.entries[0]].start;
      m.end = byId[m.entries[m.entries.length - 1]].end;
      m.a = i === 0 ? m.start : m.start + this.tw / 2;
      m.b = i === this.modules.length - 1 ? m.end : m.end - this.tw / 2;
    });
  }

  // sample particle shapes for every boundary (called during loading)
  prepareShapes(i) {
    const A = this.modules[i], B = this.modules[i + 1];
    const n = this.particles.n;
    A.endShape = A.scene.sample(1, n, 100 + i);
    B.startShape = B.scene.sample(B.scene.sampleStartT ?? 0, n, 200 + i);
  }

  local(m, p) { return Math.min(1, Math.max(0, (p - m.a) / (m.b - m.a))); }

  update(p, time, dt) {
    const M = this.modules;
    let i = M.findIndex((m) => p < m.end);
    if (i < 0) i = M.length - 1;
    let A = M[i], B = null, k = 0;
    if (i < M.length - 1 && p > A.b) { B = M[i + 1]; k = (p - A.b) / (B.a - A.b); }
    else if (i > 0 && p < A.a) { B = A; A = M[i - 1]; k = (p - A.b) / (B.a - A.b); }
    k = Math.min(1, Math.max(0, k));
    this.current = B && k > 0.5 ? B : A;
    this.currentIndex = M.indexOf(this.current);

    for (const m of M) if (m !== A && m !== B) m.scene.group.visible = false;
    const st = this.stage, cam = st.camera;
    const part = this.particles;

    if (!B) {
      A.scene.group.visible = true;
      A.scene.setDissolve(0);
      const t = this.local(A, p);
      A.scene.update(t, time, dt);
      this.applyCam(A.scene.cam(t));
      st.applyRig(A.scene.rig(t));
      part.points.visible = false;
      this.transition = null;
      return;
    }

    // transition A → B
    const showA = k < 0.72, showB = k > 0.28;
    A.scene.group.visible = showA; B.scene.group.visible = showB;
    A.scene.setDissolve(smooth(range(k, 0.03, 0.7)));
    B.scene.setDissolve(1 - smooth(range(k, 0.3, 0.97)));
    if (showA) A.scene.update(1, time, dt);
    if (showB) B.scene.update(0, time, dt);
    const e = easeInOut(k);
    const ca = A.scene.cam(1);
    this.camA.pos.copy(ca.pos); this.camA.target.copy(ca.target); this.camA.fov = ca.fov;
    const cb = B.scene.cam(0);
    this.camA.pos.lerp(cb.pos, e); this.camA.target.lerp(cb.target, e); this.camA.fov += (cb.fov - this.camA.fov) * e;
    this.applyCam(this.camA);
    blendRig(A.scene.rig(1), B.scene.rig(0), smooth(k), this.rigTmp);
    st.applyRig(this.rigTmp);

    if (A.endShape && B.startShape) {
      part.setShapes(M.indexOf(A), A.endShape, B.startShape);
      part.points.visible = true;
      part.u.uMix.value = smooth(range(k, 0.12, 0.88));
      part.u.uOpacity.value = smooth(range(k, 0.0, 0.18)) * (1 - smooth(range(k, 0.82, 1.0)));
      part.u.uTime.value = time;
      part.u.uPR.value = st.dpr;
      const ink = B.scene.particleColor || A.scene.particleColor;
      if (ink) part.u.uColA.value.set(ink);
      else part.u.uColA.value.set('#E0B252');
    }
    this.transition = { A, B, k };
  }

  applyCam(c) {
    const cam = this.stage.camera;
    const { w, h } = this.stage.size;
    const aspect = w / h;
    // narrow screens: step back along the view line so the subject keeps its width
    const k = Math.min(c.kMax || 1.9, Math.max(1, 1.05 / aspect));
    cam.position.copy(c.pos).sub(c.target).multiplyScalar(k).add(c.target);
    cam.lookAt(c.target);
    if (Math.abs(cam.fov - c.fov) > 0.01) { cam.fov = c.fov; cam.updateProjectionMatrix(); }
  }
}
