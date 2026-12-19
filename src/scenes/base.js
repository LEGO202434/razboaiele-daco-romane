import * as THREE from 'three';
import { makeDissolveUniforms, patchTree, sampleObject } from '../core/fx.js';

// Every scene is a pure function of its local progress t (0..1), plus idle time-based motion.
export class SceneBase {
  constructor(ctx, opts = {}) {
    this.ctx = ctx;
    this.group = new THREE.Group();
    this.group.visible = false;
    this.U = makeDissolveUniforms(opts.dissolveScale || 2.2, opts.edge || '#E0B252');
    this.camOut = { pos: new THREE.Vector3(), target: new THREE.Vector3(), fov: 35 };
  }
  // after build(): patch materials so they can dissolve
  finalize() { patchTree(this.group, this.U); }
  setDissolve(v) { this.U.uDissolve.value = v; }
  sample(t, n, seed) {
    const wasVisible = this.group.visible;
    this.group.visible = true;
    this.update(t, 0, 0);
    const s = sampleObject(this.sampleRoot || this.group, n, seed);
    this.group.visible = wasVisible;
    return s;
  }
  // overridables
  update(/* t, time, dt */) {}
  cam(/* t */) { return this.camOut; }
  rig(/* t */) { return null; }
  anchors() { return {}; }
}

export function setCam(out, px, py, pz, tx, ty, tz, fov = 35) {
  out.pos.set(px, py, pz); out.target.set(tx, ty, tz); out.fov = fov;
  return out;
}
