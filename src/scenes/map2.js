// Scene 9: stone fragments form a map of Roman Dacia at golden dawn: province, roads, cities, withdrawal.
import * as THREE from 'three';
import { SceneBase, setCam } from './base.js';
import { buildTerrain, surfaceCurve, routeTube, arrowHead, at, DANUBE } from './terrain.js';
import { rig } from '../core/stage.js';
import { places } from '../data/content.js';
import { range, smooth, easeInOut, lerp } from '../core/noise.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
// simplified outline of the province (Banat, Oltenia, Transylvania) — approximate
const PROVINCE = [[21.25, 44.78], [20.95, 45.35], [21.3, 46.05], [22.2, 46.75], [22.9, 47.25], [23.6, 47.4], [24.4, 47.2], [25.3, 46.85], [25.85, 46.25], [25.65, 45.75], [24.6, 45.55], [24.45, 45.0], [24.38, 44.4], [24.35, 43.76], [23.6, 43.82], [22.93, 43.99], [22.66, 44.63], [22.05, 44.55], [21.6, 44.63], [21.25, 44.78]];

function inside(lon, lat) {
  let c = false;
  for (let i = 0, j = PROVINCE.length - 1; i < PROVINCE.length; j = i++) {
    const [xi, yi] = PROVINCE[i], [xj, yj] = PROVINCE[j];
    if ((yi > lat) !== (yj > lat) && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
}

export class Map2Scene extends SceneBase {
  constructor(ctx) { super(ctx, { dissolveScale: 1.6 }); this.particleColor = '#f3c76f'; }

  build() {
    const gold = new THREE.Color('#E0B252');
    const terrain = buildTerrain(this.ctx.tierName === 'low' ? 200 : 320, {
      low: '#3e2f20', mid: '#6a5030', high: '#b48b55', sea: '#2b2016', line: '#fff0cc', metal: 0.2, rough: 0.8,
      tint: (lon, lat, h, c) => { if (inside(lon, lat) && h > -0.05) c.lerp(gold, 0.14); },
    });
    terrain.userData.sampleWeight = 0.3;
    this.group.add(terrain);
    const sea = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.MeshStandardMaterial({ color: '#3a2a18', roughness: 0.25, metalness: 0.3 }));
    sea.rotation.x = -Math.PI / 2; sea.position.set(8, -0.06, 0); sea.userData.noSample = true;
    this.group.add(sea);
    const river = surfaceCurve(DANUBE, 0.02, 10);
    const rMesh = new THREE.Mesh(new THREE.TubeGeometry(river, 500, 0.05, 6, false), new THREE.MeshStandardMaterial({ color: '#fff0c8', emissive: '#d9a24a', emissiveIntensity: 0.9, metalness: 0.6, roughness: 0.3 }));
    rMesh.scale.y = 0.5;
    this.group.add(rMesh);

    const border = surfaceCurve(PROVINCE, 0.05, 8);
    this.border = routeTube(border, { color: '#ffd98a', radius: 0.026, glow: 1.15 });
    this.border.userData.sampleWeight = 40; this.border.userData.noSample = false;
    this.group.add(this.border);

    const P = places;
    const roads = [[P.drobeta, P.ulpia, P.apulum, P.potaissa, P.napoca, P.porolissum], [P.romula, [24.35, 45.0], [24.27, 45.55], P.apulum]];
    this.roads = roads.map((r) => { const m = routeTube(surfaceCurve(r, 0.05, 10), { color: '#F2ECE2', radius: 0.022, glow: 1.4 }); m.userData.noSample = true; this.group.add(m); return m; });
    const back = surfaceCurve([P.apulum, [23.7, 45.4], [23.9, 44.6], [24.0, 43.9], [24.05, 43.35]], 0.12, 10);
    this.retreat = routeTube(back, { color: '#ff8a4c', radius: 0.04, dashed: true, glow: 1.8 });
    this.retreatHead = arrowHead(back, '#ff8a4c', 0.13);
    this.retreat.userData.noSample = this.retreatHead.userData.noSample = true;
    this.group.add(this.retreat, this.retreatHead);

    const mk = new THREE.MeshStandardMaterial({ color: '#fff3d6', metalness: 0.4, roughness: 0.4, emissive: '#b98a3a', emissiveIntensity: 0.4 });
    const ob = new THREE.CylinderGeometry(0.05, 0.07, 0.26, 8); ob.translate(0, 0.13, 0);
    for (const k of ['ulpia', 'apulum', 'napoca', 'porolissum', 'potaissa', 'drobeta', 'romula']) {
      const m = new THREE.Mesh(ob, mk); m.position.copy(at(...P[k], 0)); m.userData.noSample = true; this.group.add(m);
    }
    this.finalize();
  }

  update(t) {
    const fade = 1 - this.U.uDissolve.value;
    this.border.userData.U.uDraw.value = easeInOut(range(t, 0.0, 0.25));
    this.border.material.opacity = fade;
    this.roads.forEach((r, i) => { r.userData.U.uDraw.value = easeInOut(range(t, 0.34 + i * 0.05, 0.55 + i * 0.05)); r.material.opacity = fade; });
    const d = easeInOut(range(t, 0.68, 0.86));
    this.retreat.userData.U.uDraw.value = d; this.retreat.material.opacity = fade;
    this.retreatHead.visible = d > 0.98 && fade > 0.5;
    this.t = t;
  }

  cam(t) {
    const e = easeInOut(t);
    const portrait = this.ctx.stage.portrait;
    const p = V(lerp(-2.2, 0.4, e), lerp(9.4, 8.2, e), lerp(10.4, 9.2, e));
    const tg = at(lerp(23.3, 23.7, e), lerp(46.1, 45.6, e), 0);
    return setCam(this.camOut, p.x, p.y, p.z, tg.x, tg.y, tg.z, 40);
  }

  pins() {
    const t = this.t || 0, P = places;
    const o = (a, b) => smooth(range(t, a, a + 0.05)) * (b === undefined ? 1 : 1 - smooth(range(t, b, b + 0.05)));
    return [
      { text: 'Provincia Dacia (contur aproximativ)', pos: at(21.35, 46.0, 0.4), cls: 'region', o: o(0.08) },
      { text: 'Ulpia Traiana Sarmizegetusa, capitala', pos: at(...P.ulpia, 0.35), cls: 'key', o: o(0.06) },
      { text: 'dacii liberi (de exemplu, carpii)', pos: at(26.6, 47.2, 0.3), cls: 'region', o: o(0.12) },
      { text: 'Apulum', pos: at(...P.apulum, 0.35), o: o(0.36) },
      { text: 'Napoca', pos: at(...P.napoca, 0.35), o: o(0.4) },
      { text: 'Porolissum', pos: at(...P.porolissum, 0.35), o: o(0.42) },
      { text: 'Drobeta', pos: at(...P.drobeta, 0.35), o: o(0.36) },
      { text: 'Romula', pos: at(...P.romula, 0.35), o: o(0.4) },
      { text: 'drumuri romane (aproximativ)', pos: at(22.2, 45.0, 0.25), cls: 'note', o: o(0.4, 0.66) },
      { text: 'Dunărea', pos: at(25.6, 43.55, 0.15), cls: 'river', o: o(0.0) },
      { text: 'retragerea aureliană, 271–275', pos: at(24.25, 43.9, 0.3), cls: 'enemy', o: o(0.8) },
    ];
  }

  rig(t) {
    return rig({
      bgTop: '#a67a44', bgBottom: '#3a2614', bgGlow: '#f0c27a', glowY: 0.02, glowAmt: 0.3 + range(t, 0, 1) * 0.2, glowW: 6,
      fogColor: '#a7784a', fogDensity: 0.022,
      hemiSky: '#ffe3b0', hemiGround: '#3a2614', hemiInt: 0.7,
      key: { color: '#ffd59a', int: 3.0, pos: V(14, 5, -6) },
      rimA: { color: '#ffe2a8', int: 1.6, pos: V(-10, 6, -12) },
      rimB: { color: '#ffffff', int: 0.3, pos: V(0, 10, 8) },
      point: { int: 0 },
      target: V(0, 0, 0), shadowSize: 12, env: 0.4, exposure: 0.95, bloom: 0.18,
    });
  }
}
