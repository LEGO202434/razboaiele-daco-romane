// The slabs used on the site. x runs left → right in man-heights.
import { Slab, blur, fbm, lerp } from './slab.mjs';
import { man, gear, tree, pine, rocks, ashlar, tower, palisade, water, boat, rider, sheep, woman } from './figures.mjs';

const falx = (a) => (S, p) => gear.falx(S, p.hn[0], p.hn[1], a);
const scut = (S, p, t = 0) => gear.scutum(S, p.hf[0] + 0.01, p.hf[1] - 0.05, t, 0.09);
const legion = (S, x, o = {}) => man(S, x, { kind: 'roman', pose: 'march', ...o, hold: { behind: o.std ? (S) => gear[o.std](S, 0.0, 0.3, o.top || 1.24, 0) : o.pilum === false ? null : (S, p) => gear.spear(S, p.hn[0] + 0.05, 0.72, 1.45, 1.15, 0), front: (S, p) => { if (o.sword) gear.gladius(S, p.hn[0], p.hn[1], o.sword); scut(S, p, o.tilt || 0); } } });
const dacian = (S, x, o = {}) => man(S, x, { kind: 'dac', pose: 'strike', ...o, hold: { behind: o.draco ? (S, p) => gear.draco(S, p.hf[0], 0.2, o.top || 1.2, 0, o.wave || 0) : null, mid: o.falx ? falx(o.falx) : null, front: (S, p) => o.shield !== false && gear.oval(S, p.hf[0] + 0.02, p.hf[1] - 0.03, 0.08, 0.09, 0.115, 0.2, o.motif) } });
const fallen = (S, x, y, f, z, kind = 'dac') => { // lying figure
  man(S, x, { y, f, s: 0.95, z, kind, p: { hip: [0.02, 0.1], sh: [-0.27, 0.13], head: [-0.4, 0.13], kn: [0.22, 0.2], an: [0.34, 0.06], kf: [0.26, 0.1], af: [0.45, 0.06], en: [-0.2, 0.02], hn: [-0.05, 0.03], ef: [-0.42, 0.06], hf: [-0.52, 0.03] } });
};

export const SCENES = {
  hero: { w: 5.4, h: 1.78, px: 2700, build(S) {
    // Dacian side: fortress on the rock, trees, standards
    rocks(S, -0.1, 1.25, 0.42, 0.16, 0.0, 4, 4);
    ashlar(S, [[-0.1, 0.5], [-0.1, 0.92], [0.78, 0.92], [0.78, 0.5]], { z: 0.02, seed: 2, timber: true, ch: 0.055, cw: 0.12 });
    palisade(S, -0.05, 0.62, 0.92, 0.09, 0.02); tower(S, 0.55, 0.85, 0.5, 1.1, 0.045, 3); tower(S, 0.08, 0.32, 0.6, 1.16, 0.035, 5);
    tree(S, 1.32, 0.1, 1.28, 0.0, 3); pine(S, -0.02, 0.05, 0.62, 0.05, 4);
    rocks(S, -0.1, 5.5, 0.0, 0.035, 0.015, 2, 4.5);
    dacian(S, 1.3, { z: 0.03, pose: 'march', draco: true, top: 1.24, wave: 1, motif: 1 });
    dacian(S, 1.83, { z: 0.025, pose: 'march', draco: true, top: 1.3, wave: 2.6, falx: 1.25, p: { en: [-0.1, 0.84], hn: [-0.03, 0.97] } });
    // Roman side: standards in the back rank
    for (const [x, std, top] of [[3.35, 'vexillum', 1.24], [3.66, 'aquila', 1.32], [3.98, 'signum', 1.36]]) legion(S, x, { f: -1, z: 0.02, std, top });
    rider(S, 4.72, { f: -1, s: 1.08, z: 0.05, kind: 'emperor', cloak: true, gait: 1, p: { en: [0.1, 0.72], hn: [0.22, 0.84] } });
    legion(S, 4.02, { f: -1, z: 0.09, tilt: 0.02 }); legion(S, 3.6, { f: -1, z: 0.085, pilum: false, sword: 0.2, pose: 'thrust', p: { en: [-0.1, 0.62], hn: [0.02, 0.58] } });
    man(S, 0.72, { z: 0.07, s: 1.06, kind: 'noble', cloak: true, pose: 'speak', hold: { front: (S, p) => gear.falx(S, 0.12, 0.5, -1.2, 0.06) } });
    dacian(S, 1.6, { z: 0.085, falx: 1.0, pose: 'strike', motif: 1 });
    fallen(S, 2.72, -0.02, 1, 0.06);
    dacian(S, 2.28, { z: 0.1, s: 1.05, falx: 0.75 });
    man(S, 3.02, { f: -1, z: 0.1, s: 1.05, kind: 'roman', pose: 'thrust', p: { en: [-0.09, 0.76], hn: [-0.02, 0.9] }, hold: { mid: (S, p) => gear.gladius(S, p.hn[0], p.hn[1], 0.95), front: (S, p) => gear.scutum(S, 0.2, 0.62, -0.12, 0.09) } });
  } },
  regat: { w: 3.5, h: 1.5, px: 1700, build(S) {
    rocks(S, -0.1, 3.6, 0.5, 0.2, 0, 7, 3.6); pine(S, 0.16, 0.5, 0.85, 0.01, 2); pine(S, 3.3, 0.5, 0.8, 0.01, 6); pine(S, 3.05, 0.45, 0.62, 0.02, 9);
    ashlar(S, [[0.55, 0.45], [0.55, 0.96], [2.75, 0.96], [2.75, 0.45]], { z: 0.02, seed: 4, timber: true }); palisade(S, 0.85, 2.45, 0.96, 0.1, 0.02);
    tower(S, 0.42, 0.78, 0.42, 1.12, 0.05, 1); tower(S, 2.5, 2.86, 0.42, 1.12, 0.05, 8); tower(S, 1.45, 1.85, 0.42, 1.16, 0.045, 6);
    rocks(S, -0.1, 3.6, 0.0, 0.03, 0.03, 3, 4.5);
    man(S, 1.62, { z: 0.09, s: 0.98, kind: 'noble', cloak: true, pose: 'speak' }); man(S, 1.12, { z: 0.07, s: 0.92, kind: 'noble', cloak: true });
    dacian(S, 0.66, { z: 0.06, s: 0.92, pose: 'march', draco: true, top: 1.16 }); dacian(S, 0.24, { z: 0.07, s: 0.9, pose: 'stand', motif: 1 });
    dacian(S, 2.2, { z: 0.08, s: 0.93, f: -1, pose: 'stand' }); man(S, 2.62, { z: 0.07, s: 0.92, f: -1, kind: 'dac', cloak: true, pose: 'speak' }); woman(S, 3.05, { z: 0.08, s: 0.88, f: -1 });
  } },
  dunare: { w: 3.5, h: 1.72, px: 1700, build(S) {
    rocks(S, 2.75, 3.7, 0.38, 0.12, 0, 5, 4); tree(S, 3.32, 0.35, 0.95, 0.01, 8); ashlar(S, [[-0.1, 0.55], [-0.1, 1.0], [0.42, 1.0], [0.42, 0.55]], { z: 0.01, seed: 3 }); tower(S, 0.02, 0.36, 0.55, 1.12, 0.02, 2);
    water(S, -0.1, 3.6, 0.3, 0.01, 1);
    for (let i = 0; i < 5; i++) boat(S, 0.28 + i * 0.66, 0.24 - i * 0.004, 0.62, 0.05, i);
    S.at(0, 0, 1, 1, 0.07); S.poly([[-0.1, 0.355], [-0.1, 0.405], [3.1, 0.42], [3.1, 0.37]], { bev: 0.008, rise: 0.02, f: (X) => ((X * 17) % 1 < 0.1 ? -0.01 : 0) }).done(0);
    const y = 0.4, s = 0.86; [[0.3, null], [0.78, 'signum'], [1.24, null], [1.7, 'vexillum'], [2.14, null]].forEach(([x, std]) => legion(S, x, { y, s, z: 0.05, std, top: 1.18 }));
    legion(S, 0.53, { y: y - 0.02, s, z: 0.1 }); legion(S, 1.02, { y: y - 0.02, s, z: 0.1 }); legion(S, 1.48, { y: y - 0.02, s, z: 0.1 }); legion(S, 1.96, { y: y - 0.02, s, z: 0.1 });
    man(S, 2.58, { y, s: 0.9, z: 0.1, kind: 'emperor', cloak: true, pose: 'speak' });
  } },
  tapae: { w: 3.5, h: 1.6, px: 1700, build(S) {
    rocks(S, -0.1, 3.6, 0.12, 0.12, 0, 9, 3.8); tree(S, 0.35, 0.1, 1.2, 0, 11); tree(S, 1.72, 0.12, 1.22, 0, 5, -1); tree(S, 3.2, 0.12, 1.18, 0, 7);
    rocks(S, -0.1, 3.6, 0.0, 0.035, 0.02, 6, 4.5);
    dacian(S, 0.28, { z: 0.05, pose: 'march', draco: true, top: 1.18, falx: 1.3, p: { en: [-0.1, 0.84], hn: [-0.03, 0.97] } }); dacian(S, 0.98, { z: 0.05, pose: 'strike', falx: 1.1, motif: 1 });
    legion(S, 2.75, { f: -1, z: 0.05, std: 'signum', top: 1.22 }); legion(S, 3.12, { f: -1, z: 0.07 }); legion(S, 2.42, { f: -1, z: 0.06, pose: 'thrust', pilum: false, sword: 0.35 });
    fallen(S, 1.72, -0.02, -1, 0.07); dacian(S, 0.62, { z: 0.1, falx: 0.8 }); man(S, 1.32, { z: 0.1, kind: 'dac', pose: 'reel', hold: { front: (S, p) => gear.oval(S, 0.17, 0.62, -0.3, 0.09) } });
    man(S, 2.05, { f: -1, z: 0.11, kind: 'roman', pose: 'strike', hold: { mid: (S, p) => gear.gladius(S, p.hn[0], p.hn[1], 0.7), front: (S, p) => gear.scutum(S, 0.2, 0.62, -0.1, 0.09) } });
  } },
  pace: { w: 3.5, h: 1.5, px: 1700, build(S) {
    rocks(S, -0.1, 1.7, 0.35, 0.16, 0, 12, 3.8); tower(S, 0.12, 0.44, 0.4, 0.98, 0.01, 4); ashlar(S, [[0.44, 0.4], [0.44, 0.78], [0.95, 0.72], [0.95, 0.4]], { z: 0.008, seed: 7, timber: true });
    S.at(0, 0, 1, 1, 0.0); for (const x of [2.42, 2.95, 3.44]) { S.cone(x, 0.2, 0.012, x, 1.34, 0.01, { flat: 1 }); } S.done(0.0);
    S.poly([[2.28, 1.32], [3.6, 1.36], [3.6, 0.96], [2.28, 0.92]], { bev: 0.02, rise: 0.02, f: (X, Y) => 0.014 * Math.sin(X * 48 + 2 * Math.sin(Y * 9)) }).done(0.004); // tent cloth
    rocks(S, -0.1, 3.6, 0.0, 0.03, 0.02, 8, 4.5); ashlar(S, [[2.28, -0.05], [2.28, 0.2], [3.6, 0.2], [3.6, -0.05]], { z: 0.05, seed: 9, ch: 0.1, cw: 0.24 });
    legion(S, 3.28, { y: 0.19, f: -1, s: 0.9, z: 0.05, std: 'aquila', top: 1.2 }); legion(S, 2.95, { y: 0.19, f: -1, s: 0.9, z: 0.055, std: 'vexillum', top: 1.14 });
    man(S, 2.56, { y: 0.19, f: -1, s: 0.98, z: 0.09, kind: 'emperor', cloak: true, pose: 'speak' });
    man(S, 0.32, { z: 0.06, s: 0.95, kind: 'dac', pose: 'speak' }); man(S, 0.68, { z: 0.06, s: 0.95, kind: 'noble', cloak: true, pose: 'stand' });
    for (const [x, t, m] of [[1.98, 1.2, 0], [2.14, 1.45, 1]]) { S.at(0, 0, 1, 1, 0.06); gear.oval(S, x, 0.09, t, 0, 0.1, 0.18, m); } S.at(0, 0, 1, 1, 0.07); gear.falx(S, 1.98, 0.05, 0.12, 0.06);
    const beg = { en: [0.14, 0.55], hn: [0.27, 0.66], ef: [0.17, 0.54], hf: [0.31, 0.62] }; man(S, 1.06, { z: 0.09, kind: 'dac', pose: 'kneel', p: beg }); man(S, 1.52, { z: 0.1, s: 1.02, kind: 'noble', cloak: true, pose: 'kneel', p: beg });
  } },
  pod: { w: 3.5, h: 1.62, px: 1700, build(S) {
    rocks(S, -0.1, 3.6, 0.72, 0.13, 0, 14, 3); water(S, -0.1, 3.6, 0.52, 0.01, 2);
    const deck = 0.83, step = 0.56;
    for (let i = 0; i < 7; i++) { const x = 0.06 + i * step; // arches: three nested timbers, then the pier
      for (const [q, r] of [[0, 0.015], [0.045, 0.012], [0.09, 0.0105]]) { const a = []; for (let j = 0; j <= 16; j++) { const t = (j / 16) * Math.PI; a.push([x + step / 2 - Math.cos(t) * (step / 2 - 0.05), 0.56 + q + Math.sin(t) * (0.2 - q * 0.62)]); } S.at(0, 0, 1, 1, 0.05); S.chain(a, r, { flat: 1, k: 0 }).done(0.012 - q * 0.05); }
      for (let j = 1; j < 9; j++) { const u = j / 9, yy = 0.56 + Math.sin(u * Math.PI) * 0.2; S.cone(x + 0.05 + u * (step - 0.1), yy, 0.0075, x + 0.05 + u * (step - 0.1), deck, 0.0075, { flat: 1, k: 0 }); } S.done(0.008);
    }
    for (let i = 0; i < 7; i++) { const x = 0.06 + i * step; ashlar(S, [[x - 0.085, 0.02], [x - 0.072, 0.6], [x + 0.072, 0.6], [x + 0.085, 0.02]], { z: 0.075, seed: 20 + i, ch: 0.062, cw: 0.085 }); ashlar(S, [[x - 0.095, 0.585], [x - 0.095, 0.635], [x + 0.095, 0.635], [x + 0.095, 0.585]], { z: 0.09, seed: i, ch: 0.2, cw: 0.4 }); }
    S.at(0, 0, 1, 1, 0.075); S.poly([[-0.1, deck], [-0.1, deck + 0.04], [3.6, deck + 0.04], [3.6, deck]], { bev: 0.007, rise: 0.022, f: (X) => ((X * 22) % 1 < 0.12 ? -0.01 : 0) }).done(0);
    for (let i = 0; i < 36; i++) { const x = i * 0.1; S.cone(x, deck + 0.03, 0.0065, x, deck + 0.14, 0.0065, { flat: 1, k: 0 }); if (i % 1 === 0) S.cone(x, deck + 0.04, 0.005, x + 0.1, deck + 0.135, 0.005, { flat: 1, k: 0 }).cone(x, deck + 0.135, 0.005, x + 0.1, deck + 0.04, 0.005, { flat: 1, k: 0 }); } S.cone(-0.1, deck + 0.142, 0.008, 3.6, deck + 0.142, 0.008, { flat: 1, k: 0 }).done(0.03);
    // small figures on the deck, behind the railing
    const y = deck + 0.035, s = 0.42; for (let i = 0; i < 7; i++) legion(S, 0.3 + i * 0.24, { y, s, z: 0.05, std: i === 2 ? 'signum' : i === 5 ? 'vexillum' : null, top: 1.18 });
    rider(S, 2.28, { y, s: 0.46, z: 0.055, kind: 'emperor', cloak: true, gait: 1 }); for (let i = 0; i < 3; i++) legion(S, 2.74 + i * 0.24, { y, s, z: 0.05 });
    S.at(0, 0, 1, 1, 0.1); S.cone(-0.1, deck + 0.142, 0.0085, 3.6, deck + 0.142, 0.0085, { flat: 1, k: 0 }); for (let i = 0; i < 36; i++) S.cone(i * 0.1, deck + 0.03, 0.0065, i * 0.1, deck + 0.14, 0.0065, { flat: 1, k: 0 }); S.done(0);
    boat(S, 1.46, 0.23, 0.6, 0.075, 3);
  } },
  asediu: { w: 3.5, h: 1.66, px: 1700, build(S) {
    rocks(S, 1.5, 3.7, 0.3, 0.12, 0, 16, 3.6); 
    // defenders behind the wall top
    dacian(S, 2.3, { y: 0.62, f: -1, s: 0.72, z: 0.02, falx: 0.9 }); dacian(S, 2.72, { y: 0.62, f: -1, s: 0.72, z: 0.02, pose: 'march', draco: true, top: 1.12, wave: 2, shield: true, motif: 1 }); man(S, 3.2, { y: 0.62, f: -1, s: 0.72, z: 0.02, kind: 'noble', cloak: true, pose: 'speak' });
    ashlar(S, [[1.96, 0.05], [2.03, 0.98], [3.6, 0.98], [3.6, 0.05]], { z: 0.06, seed: 15, timber: true, ch: 0.075, cw: 0.16 }); tower(S, 3.28, 3.62, 0.1, 1.2, 0.07, 2);
    rocks(S, -0.1, 3.6, 0.0, 0.03, 0.03, 18, 4.5);
    // testudo: bodies, side shields, roof of shields
    for (let i = 0; i < 4; i++) man(S, 0.92 + i * 0.27, { z: 0.05, s: 0.86, kind: 'roman', pose: 'march' });
    for (let i = 0; i < 5; i++) { S.at(0, 0, 1, 1, 0.07); gear.scutum(S, 0.78 + i * 0.262, 0.5 + (i % 2) * 0.008, (i % 2 ? 1 : -1) * 0.015, 0.03 + (i % 2) * 0.012, 0.275, 0.46); }
    for (let i = 0; i < 6; i++) { S.at(0, 0, 1, 1, 0.09); gear.scutum(S, 0.7 + i * 0.235, 0.8 + i * 0.004, Math.PI / 2 - 0.16, 0.02 + (5 - i) * 0.004, 0.13, 0.29); }
    legion(S, 0.32, { z: 0.07, s: 0.95, std: 'vexillum', top: 1.24 }); S.at(0, 0, 1, 1, 0.1); S.chain([[2.02, 1.3], [1.86, 1.12]], 0.05, { flat: 0.7 }).done(0); S.ell(1.72, 1.02, 0.055, 0.045, { flat: 0.8 }).ell(1.52, 1.12, 0.045, 0.038, { flat: 0.8 }).mod((x, y, v) => v + 0.012 * fbm(x * 22, y * 22, 3)).done(0);
    fallen(S, 2.32, -0.03, -1, 0.09);
  } },
  dupa: { w: 3.5, h: 1.5, px: 1700, build(S) {
    rocks(S, -0.1, 3.6, 0.22, 0.12, 0, 21, 3.4);
    // Roman town: colonnaded gate and walls
    ashlar(S, [[-0.1, 0.2], [-0.1, 0.98], [1.0, 0.98], [1.0, 0.2]], { z: 0.012, seed: 11, ch: 0.075, cw: 0.17 }); S.at(0, 0, 1, 1, 0.03);
    const arch = (x, w, h) => { const a = [[x - w, 0.1], [x - w, h]]; for (let j = 0; j <= 12; j++) { const t = Math.PI - (j / 12) * Math.PI; a.push([x + Math.cos(t) * w, h + Math.sin(t) * w]); } a.push([x + w, 0.1]); S.poly(a, { bev: 0.006, rise: -0.045 }).done(0); S.chain(a.slice(1, -1), 0.015, { flat: 0.9 }).done(0.0); };
    arch(0.24, 0.15, 0.55); arch(0.68, 0.15, 0.55);
    for (const x of [0.02, 0.46, 0.9]) { S.cone(x, 0.18, 0.034, x, 0.88, 0.029, { flat: 0.9 }).mod((X, Y, v) => v + 0.005 * Math.sin((X - x) * 420)).done(0.02); S.poly([[x - 0.05, 0.86], [x - 0.06, 0.92], [x + 0.06, 0.92], [x + 0.05, 0.86]], { bev: 0.01, rise: 0.02 }).done(0.03); }
    S.poly([[-0.1, 0.92], [-0.1, 0.99], [1.04, 0.99], [1.04, 0.92]], { bev: 0.01, rise: 0.02 }).done(0.03); S.poly([[-0.06, 1.0], [0.46, 1.24], [0.99, 1.0]], { bev: 0.018, rise: 0.022 }).done(0.02); S.ell(0.46, 1.09, 0.05, 0.05, { flat: 0.6 }).done(0.045);
    tree(S, 3.2, 0.2, 1.08, 0.01, 13); pine(S, 1.32, 0.25, 0.8, 0.0, 3); rocks(S, -0.1, 3.6, 0.0, 0.03, 0.03, 22, 4.5);
    legion(S, 0.34, { z: 0.06, s: 0.92, f: -1 }); man(S, 0.86, { z: 0.07, s: 0.92, f: 1, kind: 'emperor', pose: 'speak', cloak: true });
    man(S, 2.72, { z: 0.07, s: 0.95, kind: 'dac', cloak: true, pose: 'march', hold: { front: (S, p) => gear.spear(S, 0.06, 0.6, 1.5, 1.1, 0.08) } }); woman(S, 2.2, { z: 0.08, s: 0.92 }); man(S, 2.45, { z: 0.1, s: 0.55, kind: 'dac', pose: 'march' });
    sheep(S, 1.86, -0.01, 0.95, 0.11, 1, 3); sheep(S, 1.45, 0.02, 0.9, 0.1, 1, 5); sheep(S, 3.12, -0.01, 0.98, 0.11, 1, 8);
  } },
};

// Carve a scene, weather it, and downsample by `ss`.
export function carve(id, ss = 2, px) {
  const c = typeof id === 'string' ? SCENES[id] : id, S = new Slab(c.w, c.h, Math.round((px || c.px) * ss), c.y0 ?? -0.14); c.build(S);
  const { W, Hh, k, h } = S, seed = c.seed || 31 + Object.values(SCENES).indexOf(c) * 17, soft = blur(h, W, Hh, Math.max(1, Math.round(0.0016 * k)));
  for (let y = 0; y < Hh; y++) for (let x = 0; x < W; x++) { // worn edges, chips, faint chisel marks
    const i = y * W + x, u = x / k, v = y / k, chip = fbm(u * 4 + seed, v * 4 + seed * 3, 4), back = h[i] < 0.012; let q = lerp(h[i], soft[i], 0.75) + 0.0035 * fbm(u * 34, v * 34, 3) + 0.016 * fbm(u * 1.7, v * 1.7 + 8, 2); if (chip > 0.4) q -= (chip - 0.4) * (back ? 0.14 : 0.05); if (back) q += 0.0007 * Math.sin(u * 190 + v * 130 + 9 * fbm(u * 3 + seed, v * 3, 3)) * Math.max(0, 0.4 + 1.6 * fbm(u * 2 + 5, v * 2 + seed, 2)); h[i] = q;
  }
  if (ss === 1) return S;
  const w = Math.floor(W / ss), hh = Math.floor(Hh / ss), o = new Float32Array(w * hh); for (let y = 0; y < hh; y++) for (let x = 0; x < w; x++) { let s = 0; for (let a = 0; a < ss; a++) for (let b = 0; b < ss; b++) s += h[(y * ss + a) * W + x * ss + b]; o[y * w + x] = s / ss / ss; }
  return { W: w, Hh: hh, k: k / ss, h: o };
}
