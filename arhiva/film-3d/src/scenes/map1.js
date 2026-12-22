// Scene 5: the coin melts into the Danube; a relief map; routes of the first war draw themselves.
import * as THREE from 'three';
import { SceneBase, setCam } from './base.js';
import { buildTerrain, surfaceCurve, routeTube, arrowHead, at, DANUBE } from './terrain.js';
import { rig } from '../core/stage.js';
import { places } from '../data/content.js';
import { range, smooth, easeInOut, lerp } from '../core/noise.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);

export class Map1Scene extends SceneBase {
  constructor(ctx) { super(ctx, { dissolveScale: 1.6 }); }

  build() {
    const terrain = buildTerrain(this.ctx.tierName === 'low' ? 200 : 320, { low: '#231c15', mid: '#3d3022', high: '#7a5c38', sea: '#0f0d0b', line: '#E0B252', metal: 0.3, rough: 0.72 });
    terrain.userData.sampleWeight = 0.25;
    this.group.add(terrain);
    const sea = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.MeshStandardMaterial({ color: '#0c0b0a', roughness: 0.35, metalness: 0.2 }));
    sea.rotation.x = -Math.PI / 2; sea.position.set(8, -0.06, 0); sea.userData.noSample = true;
    this.group.add(sea);

    // the Danube: a molten gold river
    const river = surfaceCurve(DANUBE, 0.02, 10);
    const rMesh = new THREE.Mesh(new THREE.TubeGeometry(river, 500, 0.045, 6, false), new THREE.MeshStandardMaterial({ color: '#E0B252', emissive: '#c88a2a', emissiveIntensity: 0.75, metalness: 1, roughness: 0.25 }));
    rMesh.scale.y = 0.5; rMesh.userData.sampleWeight = 60;
    this.group.add(rMesh);
    this.river = river;

    const P = places;
    const routes = [
      { pts: [P.viminacium, [21.45, 45.0], [21.75, 45.3], P.tibiscum, [22.45, 45.52], P.tapae], color: '#F2ECE2', dashed: true, at: [0.04, 0.42] },
      { pts: [[27.6, 45.25], [27.9, 44.75], [28.0, 44.45], P.adamclisi], color: '#ff7a3d', dashed: true, at: [0.5, 0.64] },
      { pts: [[27.4, 44.95], [26.6, 44.3], [26.0, 43.8], P.nicopolis], color: '#ff7a3d', dashed: true, at: [0.52, 0.66] },
      { pts: [[24.4, 43.75], [24.35, 44.4], [24.3, 45.0], [24.27, 45.55], [23.9, 45.65], P.regia], color: '#F2ECE2', dashed: true, at: [0.74, 0.88] },
    ];
    this.routes = routes.map((r) => {
      const curve = surfaceCurve(r.pts, 0.06, 10);
      const mesh = routeTube(curve, { color: r.color, dashed: r.dashed });
      const head = arrowHead(curve, r.color, 0.11);
      mesh.userData.noSample = head.userData.noSample = true;
      this.group.add(mesh, head);
      return { mesh, head, at: r.at };
    });

    // markers: small bronze obelisks at key places
    const mk = new THREE.MeshStandardMaterial({ color: '#E0B252', metalness: 1, roughness: 0.3, emissive: '#7a4a12', emissiveIntensity: 0.4 });
    const ob = new THREE.ConeGeometry(0.06, 0.32, 4); ob.translate(0, 0.16, 0);
    this.marks = {};
    for (const k of ['viminacium', 'tibiscum', 'tapae', 'regia', 'adamclisi', 'nicopolis']) {
      const m = new THREE.Mesh(ob, mk); m.position.copy(at(...P[k], 0)); m.userData.noSample = true;
      this.group.add(m); this.marks[k] = m;
    }
    // peace ring around Sarmizegetusa Regia
    this.ring = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.018, 8, 64), new THREE.MeshBasicMaterial({ color: new THREE.Color('#E0B252').multiplyScalar(2), transparent: true }));
    this.ring.rotation.x = -Math.PI / 2; this.ring.position.copy(at(...P.regia, 0.06)); this.ring.userData.noSample = this.ring.userData.noDissolve = true;
    this.group.add(this.ring);

    // camera keys per stop: [pos, target]
    const f = (lon, lat) => at(lon, lat, 0);
    this.keys = [
      [V(-2.0, 9.5, 10.5), f(23.4, 45.2)],
      [V(-4.6, 4.2, 5.4), f(21.9, 45.1)],
      [V(-2.6, 3.8, 3.4), f(22.5, 45.4)],
      [V(2.6, 6.8, 10.4), f(26.6, 44.25)],
      [V(-0.8, 5.2, 4.6), f(23.6, 45.25)],
    ];
    this.finalize();
  }

  update(t, time) {
    const fade = 1 - this.U.uDissolve.value;
    this.routes.forEach((r) => {
      const d = easeInOut(range(t, r.at[0], r.at[1]));
      r.mesh.userData.U.uDraw.value = d;
      r.mesh.material.opacity = fade;
      r.head.visible = d > 0.98 && fade > 0.5;
    });
    const peace = range(t, 0.8, 0.95);
    this.ring.material.opacity = peace * fade * (0.6 + 0.4 * Math.sin(time * 2.4));
    this.ring.scale.setScalar(1 + 0.15 * Math.sin(time * 2.4));
    this.t = t;
  }

  cam(t) {
    // 0..0.08 establishing, then 4 stops
    const stops = [0, 0.1, 0.33, 0.58, 0.82, 1];
    let i = 0;
    while (i < stops.length - 2 && t > stops[i + 1]) i++;
    const a = this.keys[Math.min(i, this.keys.length - 1)], b = this.keys[Math.min(i + 1, this.keys.length - 1)];
    const k = easeInOut(range(t, stops[i] + (stops[i + 1] - stops[i]) * 0.55, stops[i + 1]));
    const p = a[0].clone().lerp(b[0], k), tg = a[1].clone().lerp(b[1], k);
    return setCam(this.camOut, p.x, p.y, p.z, tg.x, tg.y, tg.z, 40);
  }

  pins() {
    const t = this.t || 0, P = places;
    const o = (a, b) => smooth(range(t, a, a + 0.05)) * (b === undefined ? 1 : 1 - smooth(range(t, b, b + 0.05)));
    return [
      { text: 'Dunărea', pos: at(24.6, 43.6, 0.15), cls: 'river', o: o(0.0) },
      { text: 'Dacia', pos: at(24.6, 46.5, 0.4), cls: 'region', o: o(0.0) },
      { text: 'Moesia', pos: at(24.5, 43.25, 0.3), cls: 'region', o: o(0.0) },
      { text: 'Viminacium', pos: at(...P.viminacium, 0.35), cls: 'key', o: o(0.06, 0.32) },
      { text: 'Tibiscum', pos: at(...P.tibiscum, 0.35), o: o(0.2, 0.55) },
      { text: 'Tapae', pos: at(...P.tapae, 0.35), cls: 'key', o: o(0.3, 0.55) },
      { text: 'traseu aproximativ', pos: at(21.55, 45.12, 0.2), cls: 'note', o: o(0.12, 0.45) },
      { text: 'Adamclisi', pos: at(...P.adamclisi, 0.35), cls: 'key', o: o(0.55, 0.8) },
      { text: 'Nicopolis ad Istrum', pos: at(...P.nicopolis, 0.35), o: o(0.58, 0.8) },
      { text: 'dacii și roxolanii', pos: at(27.35, 45.15, 0.3), cls: 'enemy', o: o(0.5, 0.8) },
      { text: 'Sarmizegetusa Regia', pos: at(...P.regia, 0.4), cls: 'key', o: o(0.76) },
      { text: 'traseu aproximativ', pos: at(24.45, 44.7, 0.2), cls: 'note', o: o(0.76) },
    ];
  }

  rig(t) {
    return rig({
      bgTop: '#17120d', bgBottom: '#070605', bgGlow: '#5a3a18', glowY: 0.1, glowAmt: 0.5,
      fogColor: '#100d0a', fogDensity: 0.03,
      hemiSky: '#c9a77a', hemiGround: '#0b0907', hemiInt: 0.35,
      key: { color: '#ffd9a6', int: 2.2, pos: V(-12, 5, 8) },
      rimA: { color: '#E0B252', int: 1.6, pos: V(10, 4, -12) },
      rimB: { color: '#ffffff', int: 0.2, pos: V(0, 10, 0) },
      point: { int: 0 },
      target: V(0, 0, 0), shadowSize: 12, env: 0.35, exposure: 1.0, bloom: 0.32,
    });
  }
}
