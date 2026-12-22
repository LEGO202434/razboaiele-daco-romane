// Small slabs (4:3) used as illustrations in the encyclopedia. `from` = crop of a big scene [x0, x1] in man-heights.
import { lerp, noise, fbm } from './slab.mjs';
import { man, gear, tree, pine, rocks, ashlar, tower, palisade, sheep, woman } from './figures.mjs';
const C = (build, w = 1.9) => ({ w, h: (w * 3) / 4, px: 960, build });
const spiral = (cx, cy, r, turns, dir = 1, a0 = 0) => { const p = []; for (let i = 0; i <= 90; i++) { const t = i / 90, a = a0 + dir * t * turns * 6.283, q = r * (1 - t * 0.93); p.push([cx + Math.cos(a) * q, cy + Math.sin(a) * q]); } return p; };
const letter = { A: [[[0, 0], [0.5, 1], [1, 0]], [[0.2, 0.38], [0.8, 0.38]]], E: [[[0.8, 1], [0.1, 1], [0.1, 0], [0.8, 0]], [[0.1, 0.52], [0.65, 0.52]]], I: [[[0.5, 0], [0.5, 1]]], L: [[[0.1, 1], [0.1, 0], [0.85, 0]]], M: [[[0, 0], [0.12, 1], [0.5, 0.2], [0.88, 1], [1, 0]]], N: [[[0.05, 0], [0.05, 1], [0.95, 0], [0.95, 1]]], T: [[[0, 1], [1, 1]], [[0.5, 1], [0.5, 0]]], V: [[[0, 1], [0.5, 0], [1, 1]]], X: [[[0, 0], [1, 1]], [[0, 1], [1, 0]]] };
const arc = (cx, cy, rx, ry, a, b, n = 12) => Array.from({ length: n + 1 }, (_, i) => { const t = (a + ((b - a) * i) / n) * Math.PI; return [cx + Math.cos(t) * rx, cy + Math.sin(t) * ry]; });
Object.assign(letter, { O: [arc(0.5, 0.5, 0.5, 0.5, 0, 2, 24)], Q: [arc(0.5, 0.5, 0.5, 0.5, 0, 2, 24), [[0.55, 0.12], [1.05, -0.18]]], P: [[[0.1, 0], [0.1, 1], ...arc(0.45, 0.74, 0.4, 0.26, 0.5, -0.5), [0.1, 0.48]]], R: [[[0.1, 0], [0.1, 1], ...arc(0.45, 0.74, 0.4, 0.26, 0.5, -0.5), [0.1, 0.48]], [[0.42, 0.48], [0.95, 0]]], S: [[...arc(0.5, 0.75, 0.36, 0.25, 0.15, 1.5), ...arc(0.5, 0.25, 0.4, 0.25, 0.5, -0.85)]] });
const carveText = (S, s, x, y, h, w, dw) => { [...s].forEach((c, i) => (letter[c] || []).forEach((l) => S.groove(l.map(([a, b]) => [x + i * dw + a * w, y + b * h]), h * 0.085, h * 0.1))); };

export const ART = {
  king: C((S) => { rocks(S, -0.1, 2, 0.12, 0.2, 0, 5, 3); pine(S, 0.2, 0.1, 1.1, 0, 2); pine(S, 1.72, 0.05, 1.2, 0, 4); man(S, 0.9, { y: -1.02, s: 2.1, z: 0.02, kind: 'noble', cloak: true, pose: 'stand' }); }),
  burebista: C((S) => { rocks(S, -0.1, 2, 0.2, 0.25, 0, 15, 3); tower(S, 1.45, 1.8, 0.2, 0.95, 0.01, 3); palisade(S, 1.0, 1.45, 0.3, 0.4, 0.01); S.at(0.5, -0.3, 1, 1.5, 0.02); gear.draco(S, 0, 0, 0.72, 0, 1.4); man(S, 0.98, { y: -1.0, f: -1, s: 2.05, z: 0.05, kind: 'noble', cloak: true, pose: 'speak' }); }),
  emperor: C((S) => { S.at(0, 0, 1, 1, 0); S.poly([[-0.1, 1.24], [2, 1.24], [2, -0.3], [-0.1, -0.3]], { bev: 0.02, rise: 0.02, f: (X, Y) => 0.013 * Math.sin(X * 40 + 2 * Math.sin(Y * 5)) }).done(0); S.at(0, 0, 1, 1, 0.01); gear.aquila(S, 0.3, -0.2, 0.98, 0.02); man(S, 1.02, { y: -1.02, f: -1, s: 2.1, z: 0.05, kind: 'emperor', cloak: true, pose: 'stand' }); }),
  draco: C((S) => { S.at(1.2, -0.42, 1, 1.75, 0); gear.draco(S, 0, 0, 0.66, 0.02, 0.6); }),
  sanctuary: C((S) => {
    rocks(S, -0.1, 2, 0.62, 0.2, 0, 23, 3.4); pine(S, 0.16, 0.66, 0.6, 0.0, 3); pine(S, 1.74, 0.62, 0.68, 0.0, 6); pine(S, 1.5, 0.64, 0.45, 0, 8);
    S.at(0, 0, 1, 1, 0.02); S.poly([[-0.1, -0.3], [-0.1, 0.62], [2, 0.62], [2, -0.3]], { bev: 0.02, rise: 0.02, f: (X, Y) => 0.012 * fbm(X * 9, Y * 14, 4) }).done(0);
    const P = []; for (let i = 0; i < 28; i++) { const a = (i / 28) * 6.283; P.push([0.95 + Math.cos(a) * 0.72, 0.36 + Math.sin(a) * 0.2, i]); } P.sort((a, b) => b[1] - a[1]);
    for (const [x, y, i] of P) { const s = lerp(1.15, 0.75, (y - 0.16) / 0.4), h = (i % 7 === 0 ? 0.11 : 0.17) * s; S.poly([[x - 0.028 * s, y], [x - 0.026 * s, y + h], [x + 0.026 * s, y + h], [x + 0.028 * s, y]], { bev: 0.012, rise: 0.028, f: (X, Y) => 0.004 * noise(X * 60, Y * 40) }).done(0.02 + (0.6 - y) * 0.05); }
    S.ell(0.95, 0.03, 0.4, 0.105, { flat: 0.25 }).mod((X, Y, v) => { const u = (X - 0.95) / 0.4, w = (Y - 0.03) / 0.105, d = Math.hypot(u, w), a = Math.atan2(w, u); return 0.03 + (d > 0.3 && Math.abs(Math.sin(a * 5)) < 0.09 / Math.max(d, 0.2) ? -0.012 : 0) + (Math.abs(d - 0.3) < 0.03 ? -0.012 : 0) + 0.02 * Math.sqrt(1 - Math.min(1, d * d)); }).done(0.07);
  }),
  column: C((S) => {
    ashlar(S, [[0.55, -0.3], [0.55, 0.16], [1.35, 0.16], [1.35, -0.3]], { z: 0.04, seed: 3, ch: 0.11, cw: 0.22 }); S.at(0, 0, 1, 1, 0.03);
    S.poly([[0.64, 0.15], [0.64, 0.22], [1.26, 0.22], [1.26, 0.15]], { bev: 0.03, rise: 0.05 }).done(0.03);
    const cx = 0.95, R = 0.25; S.poly([[cx - R, 0.2], [cx - R * 0.94, 1.12], [cx + R * 0.94, 1.12], [cx + R, 0.2]], { bev: 0.004, rise: 0.004, f: (X, Y) => { const u = (X - cx) / R, b = Math.sqrt(Math.max(0, 1 - u * u)), th = Math.asin(Math.max(-1, Math.min(1, u))), t = (Y - 0.2 - th * 0.028) / 0.112, f = ((t % 1) + 1) % 1, row = Math.floor(t); let q = 0.11 * b; if (f < 0.1) q += 0.012; else { const c = th * 9.5 + row * 2.3, g = ((c % 1) + 1) % 1, id = noise(Math.floor(c) * 3.3, row * 7.7), hgt = 0.72 + 0.16 * id, bx = Math.abs(g - 0.5); if (f < hgt && bx < 0.3) q += 0.02 * Math.sqrt(1 - (bx / 0.3) ** 2) * (f > hgt - 0.17 ? (bx < 0.16 ? 1.1 : 0) : 0.85); } return q; } }).done(0.02);
    S.poly([[cx - 0.27, 1.1], [cx - 0.3, 1.17], [cx + 0.3, 1.17], [cx + 0.27, 1.1]], { bev: 0.03, rise: 0.07 }).done(0.05); man(S, cx, { y: 1.16, s: 0.21, z: 0.06, kind: 'emperor' });
    tree(S, 0.18, -0.1, 0.8, 0, 4); tree(S, 1.76, -0.1, 0.72, 0, 9);
  }),
  trophy: C((S) => {
    rocks(S, -0.1, 2, 0.06, 0.08, 0, 11, 4); S.at(0, 0, 1, 1, 0.02); ashlar(S, [[0.22, 0.05], [0.22, 0.52], [1.68, 0.52], [1.68, 0.05]], { z: 0.03, seed: 6, ch: 0.075, cw: 0.15 });
    S.at(0, 0, 1, 1, 0.05); for (let i = 0; i < 9; i++) { const x = 0.24 + i * 0.158; S.poly([[x, 0.36], [x, 0.5], [x + 0.142, 0.5], [x + 0.142, 0.36]], { bev: 0.008, rise: 0.02 }).done(0.02); man(S, x + 0.07, { y: 0.365, s: 0.122, z: 0.09, f: i % 2 ? 1 : -1, kind: i % 3 ? 'roman' : 'dac', pose: 'march' }); S.at(0, 0, 1, 1, 0.05); }
    S.poly([[0.16, 0.52], [0.95, 0.88], [1.74, 0.52]], { bev: 0.02, rise: 0.03, f: (X, Y) => { const r = (Y * 26) % 1; return 0.012 * (1 - r); } }).done(0.03);
    S.cone(0.95, 0.84, 0.028, 0.95, 1.2, 0.022, { flat: 0.9 }).cone(0.78, 1.08, 0.014, 1.12, 1.08, 0.014, { flat: 0.9 }).done(0.06); S.poly([[0.87, 1.1], [1.03, 1.1], [1.01, 0.93], [0.89, 0.93]], { bev: 0.02, rise: 0.03 }).ell(0.95, 1.19, 0.045, 0.045, { flat: 0.8, z: 0.02 }).done(0.09); gear.oval(S, 0.77, 1.03, 0.2, 0.1, 0.045, 0.075); gear.oval(S, 1.13, 1.03, -0.2, 0.1, 0.045, 0.075);
  }),
  village: C((S) => {
    rocks(S, -0.1, 2, 0.35, 0.2, 0, 31, 3); pine(S, 0.12, 0.45, 0.72, 0, 1); pine(S, 1.8, 0.4, 0.78, 0, 5);
    for (const [x, y, s, z] of [[1.42, 0.2, 0.8, 0.02], [0.55, 0.1, 1, 0.035]]) { S.at(x, y, 1, s, z); S.poly([[-0.24, 0], [-0.24, 0.32], [0.24, 0.32], [0.24, 0]], { bev: 0.01, rise: 0.02, f: (X, Y) => 0.012 * Math.sqrt(Math.abs(Math.sin(Y * 78))) }).done(0); S.poly([[-0.06, 0], [-0.06, 0.24], [0.06, 0.24], [0.06, 0]], { bev: 0.006, rise: -0.02 }).done(0.03); S.poly([[-0.34, 0.29], [0, 0.72], [0.34, 0.29]], { bev: 0.03, rise: 0.05, f: (X, Y) => 0.009 * Math.sin(X * 130 / (0.35 + (0.72 - Y)) + 2 * noise(X * 20, Y * 9)) - 0.016 * (((Y * 9) % 1) < 0.12) }).done(0.02); }
    rocks(S, -0.1, 2, -0.02, 0.03, 0.05, 6, 4.5); woman(S, 1.02, { z: 0.1, s: 0.78, y: -0.02 }); sheep(S, 1.42, -0.03, 0.9, 0.11, 1, 4); sheep(S, 0.28, -0.04, 0.85, 0.11, 1, 7);
  }),
  bracelet: C((S) => {
    S.at(0.95, 0.56, 1, 0.92, 0); const n = 5; for (let i = 0; i < n; i++) { const y = -0.2 + i * 0.105, p = []; for (let j = 0; j <= 40; j++) { const a = Math.PI + (j / 40) * Math.PI; p.push([Math.cos(a) * 0.46, y + Math.sin(a) * 0.16]); } S.chain(p, 0.044, { flat: 0.75, k: 0 }).mod((X, Y, v) => v + 0.004 * Math.sin(X * 150)).done(0.05 - i * 0.004); }
    for (const d of [-1, 1]) { const y = d < 0 ? 0.24 : -0.22, q = []; for (let j = 0; j <= 14; j++) { const t = j / 14; q.push([d * (0.46 + 0.2 * Math.sin(t * 3.1)), y + d * -1 * t * 0.36, lerp(0.05, 0.03, t)]); } S.chain(q, 0.04, { flat: 0.8, k: 0 }); for (let j = 1; j < 14; j++) S.groove([[q[j][0] - 0.045, q[j][1]], [q[j][0] + 0.045, q[j][1]]], 0.007, 0.012); S.done(0.075); const e = q[14]; S.ell(e[0], e[1] + (d < 0 ? 0.04 : -0.04), 0.055, 0.075, { flat: 0.7 }).ell(e[0] - 0.02, e[1] + (d < 0 ? 0.05 : -0.05), 0.011, 0.011, { z: 0.045, k: 0 }).ell(e[0] + 0.02, e[1] + (d < 0 ? 0.05 : -0.05), 0.011, 0.011, { z: 0.045, k: 0 }).done(0.09); }
  }),
  scroll: C((S) => { // first words of the inscription on Trajan's Column
    S.at(0.95, 0, 1, 1, 0.01); S.poly([[-0.62, -0.3], [-0.62, 1.12], [0.62, 1.12], [0.62, -0.3]], { bev: 0.03, rise: 0.05 }).done(0); S.poly([[-0.5, -0.3], [-0.5, 1.0], [0.5, 1.0], [0.5, -0.3]], { bev: 0.02, rise: -0.02, f: (X, Y) => 0.004 * fbm(X * 14, Y * 14, 3) }); [['SENATVS', 0.72], ['POPVLVS', 0.5], ['QVE', 0.28], ['ROMANVS', 0.06]].forEach(([l, y]) => carveText(S, l, -l.length * 0.0625 + 0.0125, y, 0.14, 0.088, 0.125)); S.done(0.05);
  }),
  letters: C((S) => { S.at(0, 0, 1, 1, 0); S.poly([[0.12, -0.02], [0.12, 1.16], [1.78, 1.16], [1.78, -0.02]], { bev: 0.02, rise: -0.03, f: (X, Y) => 0.004 * fbm(X * 12, Y * 12, 3) }); carveText(S, 'AEI', 0.26, 0.64, 0.4, 0.34, 0.5); carveText(S, 'LMN', 0.26, 0.1, 0.4, 0.34, 0.5); S.done(0.0); }),
  mine: C((S) => {
    rocks(S, -0.1, 2, 1.0, 0.25, 0.05, 41, 3.2); S.at(0, 0, 1, 1, 0); const a = [[0.3, -0.3], [0.38, 0.66], [0.52, 0.86], [1.38, 0.86], [1.52, 0.66], [1.62, -0.3]]; S.poly(a, { bev: 0.03, rise: -0.03, f: (X, Y) => 0.02 * fbm(X * 8, Y * 8, 4) }).done(0.04);
    for (const x of [0.42, 1.48]) S.cone(x, -0.1, 0.035, x, 0.74, 0.03, { flat: 0.9 }); S.cone(0.34, 0.77, 0.036, 1.56, 0.77, 0.036, { flat: 0.9 }).mod((X, Y, v) => v + 0.004 * Math.sin((X + Y) * 170)).done(0.05); rocks(S, -0.1, 2, -0.03, 0.03, 0.05, 6, 4.5);
    man(S, 0.86, { s: 0.7, z: 0.06, kind: 'dac', pose: 'strike', hold: { mid: (S, p) => { S.cone(p.hn[0] - 0.12, p.hn[1] - 0.1, 0.012, p.hn[0] + 0.24, p.hn[1] + 0.2, 0.012, { flat: 1 }).chain([[p.hn[0] + 0.12, p.hn[1] + 0.33, 0.006], [p.hn[0] + 0.23, p.hn[1] + 0.2, 0.022], [p.hn[0] + 0.3, p.hn[1] + 0.04, 0.006]], 0.02, { flat: 0.8, k: 0 }).done(0.05); } } });
    S.at(0, 0, 1, 1, 0.08); for (let i = 0; i < 16; i++) S.ell(1.22 + 0.17 * noise(i * 3.1, 2) + 0.03, 0.03 + (i % 4) * 0.028, 0.036, 0.03, { flat: 0.8, k: 0 }); S.done(0);
  }),
  bridge: { from: ['pod', 0.75, 2.75] }, fortress: { from: ['regat', 0.05, 2.0] }, legion: { from: ['dunare', 0.35, 2.45] }, falx: { from: ['tapae', 0.05, 2.0] }, duel: { from: ['hero', 1.6, 3.75] }, people: { from: ['pace', 0.85, 2.95] }, river: { from: ['dunare', 1.5, 3.5] }, timeline: { from: ['dupa', 1.3, 3.3] },
};
Object.values(ART).forEach((a, i) => { a.seed = 7 + i * 13; });
