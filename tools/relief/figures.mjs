// People, trees, walls and gear carved with Slab. All drawn for this site; none is a copy of a scene on the Column.
import { rng, lerp, fbm, noise } from './slab.mjs';
const mix = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];

// Joints for a man facing right. n = near side, f = far side.
const POSES = {
  stand: { hip: [0, 0.5], sh: [0, 0.8], head: [0.015, 0.92], kn: [0.01, 0.27], an: [-0.025, 0.04], kf: [0.07, 0.27], af: [0.085, 0.04], en: [-0.07, 0.65], hn: [0.02, 0.56], ef: [0.1, 0.66], hf: [0.17, 0.7] },
  march: { hip: [0, 0.5], sh: [0.02, 0.8], head: [0.045, 0.92], kn: [-0.01, 0.27], an: [-0.12, 0.065], kf: [0.11, 0.29], af: [0.13, 0.04], en: [-0.07, 0.66], hn: [0.02, 0.6], ef: [0.12, 0.66], hf: [0.18, 0.7] },
  strike: { hip: [-0.02, 0.46], sh: [0.05, 0.75], head: [0.095, 0.865], kn: [-0.12, 0.25], an: [-0.25, 0.06], kf: [0.15, 0.28], af: [0.15, 0.04], en: [-0.08, 0.87], hn: [0.03, 0.99], ef: [0.17, 0.64], hf: [0.24, 0.68] },
  thrust: { hip: [-0.01, 0.46], sh: [0.06, 0.75], head: [0.1, 0.865], kn: [-0.1, 0.25], an: [-0.24, 0.06], kf: [0.16, 0.28], af: [0.17, 0.04], en: [-0.05, 0.62], hn: [0.09, 0.6], ef: [0.17, 0.66], hf: [0.23, 0.62] },
  reel: { hip: [0.02, 0.45], sh: [-0.07, 0.72], head: [-0.115, 0.825], kn: [0.12, 0.27], an: [0.05, 0.04], kf: [0.16, 0.26], af: [0.24, 0.05], en: [-0.17, 0.8], hn: [-0.1, 0.94], ef: [0.06, 0.62], hf: [0.15, 0.66] },
  kneel: { hip: [-0.03, 0.3], sh: [0.04, 0.58], head: [0.075, 0.695], kn: [0.02, 0.05], an: [-0.2, 0.045], kf: [0.15, 0.27], af: [0.13, 0.04], en: [0.08, 0.42], hn: [0.22, 0.47], ef: [0.15, 0.47], hf: [0.27, 0.53] },
  carry: { hip: [0, 0.5], sh: [0.02, 0.8], head: [0.05, 0.915], kn: [0.08, 0.28], an: [0.09, 0.04], kf: [-0.01, 0.27], af: [-0.12, 0.06], en: [-0.06, 0.72], hn: [0.0, 0.9], ef: [0.11, 0.7], hf: [0.13, 0.84] },
  speak: { hip: [0, 0.5], sh: [0, 0.8], head: [0.015, 0.92], kn: [0.01, 0.27], an: [-0.03, 0.04], kf: [0.06, 0.27], af: [0.09, 0.04], en: [0.09, 0.72], hn: [0.21, 0.82], ef: [0.06, 0.62], hf: [0.09, 0.55] },
};

function head(S, p, kind, rnd) {
  const [hx, hy] = p.head, r = 0.056;
  const neck = mix(p.sh, p.head, 0.35);
  S.cone(neck[0], neck[1] - 0.01, 0.042, hx - 0.005, hy - 0.02, 0.038, { z: 0.01 }).done(0.03);
  // skull + face in profile
  S.ell(hx - 0.004, hy + 0.008, r, r * 1.08, { flat: 0.75 }).ell(hx + 0.018, hy - 0.024, 0.036, 0.04, { flat: 0.8 })
    .cone(hx + 0.045, hy + 0.012, 0.009, hx + 0.062, hy - 0.012, 0.0115, { z: 0.012, k: 0.012 }) // nose
    .cone(hx + 0.026, hy + 0.021, 0.009, hx + 0.05, hy + 0.019, 0.008, { z: 0.026, k: 0.01 }) // brow
    .cone(hx + 0.04, hy - 0.052, 0.012, hx + 0.036, hy - 0.052, 0.013, { z: 0.012, k: 0.012 }) // chin
    .ell(hx + 0.049, hy - 0.031, 0.0085, 0.006, { z: 0.014, k: 0.006 });
  S.groove([[hx + 0.03, hy + 0.008], [hx + 0.047, hy + 0.007]], 0.006, 0.012).groove([[hx + 0.034, hy - 0.032], [hx + 0.055, hy - 0.032]], 0.004, 0.008);
  S.ell(hx + 0.036, hy + 0.005, 0.008, 0.006, { z: 0.036, k: 0.003 });
  S.done(0.035);
  if (kind === 'roman' || kind === 'aux') {
    S.ell(hx - 0.007, hy + 0.026, 0.067, 0.06, { flat: 0.75, z: 0.006 }).cone(hx - 0.068, hy - 0.012, 0.012, hx + 0.055, hy + 0.03, 0.012, { z: 0.03, k: 0.012 });
    S.mod((x, y, v) => (y < hy + 0.012 + (x - hx) * 0.2 && x > hx - 0.03 ? -1e9 : v));
    S.cone(hx - 0.055, hy - 0.022, 0.015, hx - 0.082, hy - 0.043, 0.012, { z: 0.01 }) // neck guard
      .cone(hx + 0.004, hy + 0.0, 0.021, hx + 0.016, hy - 0.04, 0.015, { z: 0.02 }) // cheek piece
      .ell(hx - 0.005, hy + 0.09, 0.011, 0.014, { z: 0.02 }).cone(hx - 0.06, hy + 0.012, 0.008, hx + 0.058, hy + 0.034, 0.008, { z: 0.034, k: 0.004 });
    S.done(0.042);
  } else if (kind === 'emperor') {
    for (let i = 0; i < 9; i++) S.ell(hx - 0.045 + i * 0.011, hy + 0.045 - Math.abs(i - 4) * 0.004, 0.013, 0.02, { rot: 0.5, z: 0.02 + (i % 2) * 0.006, k: 0.003 });
    S.ell(hx - 0.03, hy + 0.005, 0.03, 0.045, { z: 0.02 }); S.done(0.04);
  } else {
    // long hair and full beard
    const strands = (x, y, v) => v + 0.0055 * Math.sin((x * 0.9 + y * 0.3) * 430 + 2.2 * noise(x * 26, y * 26));
    S.ell(hx - 0.028, hy + 0.002, 0.048, 0.066, { flat: 0.7 }).cone(hx - 0.03, hy - 0.02, 0.04, hx - 0.045, hy - 0.075, 0.024, { z: 0.01 }).mod(strands).done(0.045);
    S.cone(hx + 0.022, hy - 0.045, 0.026, hx + 0.042, hy - 0.09, 0.016, { flat: 0.8 }).cone(hx - 0.004, hy - 0.03, 0.018, hx + 0.03, hy - 0.06, 0.024, { flat: 0.8 }).cone(hx + 0.044, hy - 0.026, 0.007, hx + 0.03, hy - 0.036, 0.008, { z: 0.014, k: 0.004 }).mod(strands).done(0.05);
    if (kind === 'noble') { // pileus, the felt cap with the tip bent forward
      S.ell(hx - 0.01, hy + 0.04, 0.062, 0.046, { flat: 0.8 }).cone(hx - 0.012, hy + 0.065, 0.045, hx - 0.002, hy + 0.108, 0.026, { flat: 0.8 }).cone(hx - 0.002, hy + 0.108, 0.026, hx + 0.032, hy + 0.118, 0.016, { flat: 0.8 });
      S.mod((x, y, v) => (y < hy + 0.024 + (x - hx) * 0.15 ? -1e9 : v)); S.groove([[hx - 0.07, hy + 0.033], [hx + 0.055, hy + 0.05]], 0.006, 0.01); S.done(0.055);
    } else {
      S.ell(hx - 0.008, hy + 0.03, 0.06, 0.048, { flat: 0.75 }).mod((x, y, v) => (y < hy + 0.018 + (x - hx) * 0.35 ? -1e9 : strands(y, x, v))).done(0.045);
    }
  }
}

function leg(S, hip, knee, ank, kind, z, toe = 1) {
  const daci = kind === 'dac' || kind === 'noble';
  if (daci) {
    S.cone(hip[0], hip[1], 0.066, knee[0], knee[1], 0.05, { flat: 0.65 }).cone(knee[0], knee[1], 0.05, ank[0], ank[1] + 0.035, 0.036, { flat: 0.65 });
    const ax = ank[0] - knee[0], ay = ank[1] - knee[1], l = Math.hypot(ax, ay) || 1; // folds across the trouser leg
    S.mod((x, y, v) => { const t = ((x - knee[0]) * ax + (y - knee[1]) * ay) / l; const u = ((x - knee[0]) * ay - (y - knee[1]) * ax) / l; return v + 0.0055 * Math.sin(t * 88 + u * 60 + 4 * noise(x * 13 + 3, y * 11)) * (0.75 + 0.5 * noise(x * 9, y * 17)); });
    S.done(z);
    S.cone(ank[0] - 0.01, ank[1] + 0.03, 0.03, ank[0] - 0.012, ank[1] - 0.005, 0.03, { flat: 0.7 }).cone(ank[0] - 0.012, ank[1] - 0.012, 0.027, ank[0] + 0.08 * toe, ank[1] - 0.022, 0.018, { flat: 0.7 }).done(z + 0.004);
  } else {
    const mid = mix(knee, ank, 0.3);
    S.cone(hip[0], hip[1], 0.062, knee[0], knee[1], 0.04, { flat: 0.7 }).cone(knee[0], knee[1], 0.036, mid[0] - 0.012, mid[1], 0.041, { flat: 0.7 }).cone(mid[0] - 0.012, mid[1], 0.041, ank[0], ank[1] + 0.01, 0.023, { flat: 0.7 }).ell(knee[0] + 0.012, knee[1], 0.026, 0.03, { z: 0.012 });
    S.cone(ank[0] - 0.014, ank[1] - 0.008, 0.023, ank[0] + 0.075 * toe, ank[1] - 0.022, 0.015, { flat: 0.7 });
    for (let i = 0; i < 4; i++) S.groove([[ank[0] - 0.03, ank[1] + i * 0.018], [ank[0] + 0.03, ank[1] + 0.006 + i * 0.018]], 0.004, 0.006);
    S.done(z);
  }
}

function arm(S, sh, el, ha, kind, z, open = false) {
  const sleeve = kind === 'dac' || kind === 'noble';
  S.cone(sh[0], sh[1], 0.05, el[0], el[1], 0.037, { flat: 0.7 }).cone(el[0], el[1], 0.037, ha[0], ha[1], sleeve ? 0.03 : 0.024, { flat: 0.7 });
  if (sleeve) S.mod((x, y, v) => v + 0.006 * Math.sin((x * 0.8 - y) * 110 + 2 * noise(x * 18, y * 18)));
  S.done(z);
  if (open) { const l = Math.hypot(ha[0] - el[0], ha[1] - el[1]) || 1, ux = (ha[0] - el[0]) / l, uy = (ha[1] - el[1]) / l; S.ell(ha[0], ha[1], 0.023, 0.021, { flat: 0.8 }); for (let i = 0; i < 4; i++) { const q = (i - 1.5) * 0.0105, a = q * 7; S.cone(ha[0] + ux * 0.012 - uy * q, ha[1] + uy * 0.012 + ux * q, 0.0072, ha[0] + (ux - uy * a) * 0.058, ha[1] + (uy + ux * a) * 0.058, 0.0052, { flat: 1, k: 0.002 }); } S.cone(ha[0] - uy * 0.012, ha[1] + ux * 0.012, 0.0085, ha[0] + ux * 0.024 - uy * 0.036, ha[1] + uy * 0.024 + ux * 0.036, 0.0055, { flat: 1, k: 0.002 }); S.done(z + 0.012); }
  else { S.ell(ha[0], ha[1], 0.026, 0.024, { flat: 0.85 }); for (let i = -1; i < 2; i++) S.groove([[ha[0] - 0.005, ha[1] + i * 0.012], [ha[0] + 0.03, ha[1] + i * 0.012]], 0.0035, 0.006); S.done(z + 0.012); }
  if (!sleeve) { const m = mix(sh, el, 0.55); S.cone(sh[0], sh[1], 0.057, m[0], m[1], 0.05, { flat: 0.7 }).mod((x, y, v) => v + 0.005 * Math.sin((x + y * 0.4) * 160)).done(z + 0.004); }
}

export const gear = {
  spear(S, x, y, ang, len = 1.25, z = 0.03) { const c = Math.cos(ang), s = Math.sin(ang), a = -len * 0.45, b = len * 0.55; S.cone(x + c * a, y + s * a, 0.0095, x + c * b, y + s * b, 0.0085, { flat: 1 }).cone(x + c * b, y + s * b, 0.017, x + c * (b + 0.1), y + s * (b + 0.1), 0.002, { flat: 0.7 }).done(z); },
  gladius(S, x, y, ang, z = 0.05) { const c = Math.cos(ang), s = Math.sin(ang); S.cone(x + c * 0.02, y + s * 0.02, 0.0165, x + c * 0.27, y + s * 0.27, 0.0135, { flat: 0.6 }).cone(x + c * 0.27, y + s * 0.27, 0.0135, x + c * 0.31, y + s * 0.31, 0.002, { flat: 0.6 }).groove([[x + c * 0.03, y + s * 0.03], [x + c * 0.28, y + s * 0.28]], 0.004, 0.005).cone(x + s * 0.03 + c * 0.02, y - c * 0.03 + s * 0.02, 0.009, x - s * 0.03 + c * 0.02, y + c * 0.03 + s * 0.02, 0.009, { z: 0.01 }).ell(x - c * 0.035, y - s * 0.035, 0.016, 0.016, { z: 0.008 }).done(z); },
  falx(S, x, y, ang, z = 0.05) { const c = Math.cos(ang), s = Math.sin(ang), P = (u, v) => [x + c * u - s * v, y + s * u + c * v]; const h = [P(-0.13, 0), P(0.16, 0)]; S.chain(h, 0.0125, { flat: 0.9 }).done(z); const pts = []; for (let i = 0; i <= 10; i++) { const t = i / 10; pts.push([...P(0.15 + 0.3 * t - 0.05 * t * t, -0.02 * t - 0.17 * t * t), lerp(0.021, 0.004, t * t)]); } S.chain(pts, 0.02, { flat: 0.55, k: 0.004 }); S.groove(pts.map((p) => [p[0], p[1]]), 0.005, 0.006); S.done(z + 0.004); },
  scutum(S, x, y, tilt = 0, z = 0.07, w = 0.25, h = 0.44) { // curved rectangular shield
    const c = Math.cos(tilt), s = Math.sin(tilt), P = (u, v) => [x + c * u - s * v, y + s * u + c * v], loc = (X, Y) => [(X - x) * c + (Y - y) * s, -(X - x) * s + (Y - y) * c];
    const a = w / 2, b = h / 2, r = 0.022, pts = []; for (const [sx, sy, st] of [[1, 1, 0], [-1, 1, 1], [-1, -1, 2], [1, -1, 3]]) for (let i = 0; i <= 4; i++) { const t = (st + i / 4) * Math.PI / 2; pts.push(P(sx * (a - r) + Math.cos(t) * r, sy * (b - r) + Math.sin(t) * r)); }
    S.poly(pts, { bev: 0.008, rise: 0.012, f: (X, Y) => { const [u, v] = loc(X, Y); let q = 0.05 * Math.sqrt(Math.max(0, 1 - (u / a) ** 2 * 0.85)); const e = Math.min(a - Math.abs(u), b - Math.abs(v)); if (e < 0.017) q += 0.009; // rim
      const bolt = Math.abs(Math.abs(u) - 0.0) < 0.008 && Math.abs(v) > 0.05 && Math.abs(v) < b - 0.045; if (bolt) q += 0.007;
      const wing = Math.abs(Math.abs(v) - (0.07 + 0.9 * Math.abs(u))) < 0.009 && Math.abs(u) < a - 0.03; if (wing) q += 0.007;
      const wing2 = Math.abs(Math.abs(v) - (0.12 + 0.6 * Math.abs(u))) < 0.007 && Math.abs(u) < a - 0.045; if (wing2) q += 0.006;
      const d = Math.hypot(u, v); if (d < 0.034) q += 0.03 * Math.sqrt(1 - (d / 0.034) ** 2) + 0.004; else if (d < 0.046) q += 0.006; return q; } }).done(z);
  },
  oval(S, x, y, tilt = 0, z = 0.07, a = 0.115, b = 0.2, motif = 0) {
    const c = Math.cos(tilt), s = Math.sin(tilt); S.ell(x, y, a, b, { rot: tilt, flat: 0.42 });
    S.mod((X, Y, v) => { const u = ((X - x) * c + (Y - y) * s) / a, w = (-(X - x) * s + (Y - y) * c) / b, d = Math.hypot(u, w); let q = 0; if (d > 0.84) q += 0.008; const D = Math.hypot(u * a, w * b); if (D < 0.032) q += 0.026 * Math.sqrt(1 - (D / 0.032) ** 2) + 0.003;
      const th = Math.atan2(w, u); if (d > 0.36 && d < 0.78) q += 0.007 * Math.max(0, Math.sin(motif ? th * 8 : th * 5 + d * 9)) ** 1.5; return v + q; });
    S.done(z);
  },
  // wolf-headed standard, tail streaming back
  draco(S, x, y, top, z = 0.02, wave = 0) {
    S.cone(x - 0.03, y, 0.0105, x, top, 0.0095, { flat: 1 }).done(z);
    const t = top + 0.03, body = []; for (let i = 0; i <= 22; i++) { const u = i / 22; body.push([x - 0.03 - u * 0.6, t + 0.012 + Math.sin(u * 8.5 + wave) * 0.05 * (0.25 + u) - u * 0.03, lerp(0.043, 0.012, u ** 1.3)]); }
    S.chain(body, 0.04, { flat: 0.75, k: 0.004 }).mod((X, Y, v) => v + 0.0065 * Math.sin((x - X) * 150)).done(z + 0.004);
    for (let i = 0; i < 3; i++) { const e = body[22], b2 = []; for (let j = 0; j <= 6; j++) b2.push([e[0] - j * 0.028, e[1] + (i - 1) * 0.012 * j + Math.sin(j * 1.1 + i) * 0.012, 0.008 - j * 0.001]); S.chain(b2, 0.007, { flat: 0.8, k: 0 }); } S.done(z + 0.002);
    // head: muzzle, open jaw, teeth, ear, mane
    S.ell(x + 0.0, t + 0.012, 0.062, 0.05, { flat: 0.8 }).cone(x + 0.03, t + 0.025, 0.036, x + 0.122, t + 0.034, 0.02, { flat: 0.8 }).cone(x + 0.02, t - 0.012, 0.026, x + 0.1, t - 0.042, 0.013, { flat: 0.8 }).ell(x + 0.126, t + 0.044, 0.014, 0.012, { z: 0.012 })
      .cone(x - 0.012, t + 0.05, 0.019, x - 0.052, t + 0.102, 0.003, { z: 0.02 }).cone(x + 0.02, t + 0.052, 0.012, x + 0.056, t + 0.047, 0.01, { z: 0.02, k: 0.008 });
    S.groove([[x + 0.03, t + 0.0], [x + 0.12, t - 0.004]], 0.009, 0.03).groove([[x + 0.022, t + 0.034], [x + 0.046, t + 0.033]], 0.007, 0.014);
    for (let i = 0; i < 4; i++) S.cone(x + 0.058 + i * 0.018, t + 0.014, 0.006, x + 0.06 + i * 0.018, t - 0.004, 0.001, { z: 0.02, k: 0 });
    for (let i = 0; i < 3; i++) S.cone(x + 0.056 + i * 0.016, t - 0.024 - i * 0.004, 0.005, x + 0.057 + i * 0.016, t - 0.006 - i * 0.003, 0.001, { z: 0.02, k: 0 });
    S.ell(x + 0.034, t + 0.034, 0.008, 0.007, { z: 0.04, k: 0 }); S.done(z + 0.02);
    for (let i = 0; i < 6; i++) S.cone(x - 0.03, t + 0.045 - i * 0.017, 0.012, x - 0.082, t + 0.06 - i * 0.023, 0.002, { z: 0.012, k: 0.004 }); S.done(z + 0.024);
  },
  vexillum(S, x, y, top, z = 0.02) {
    S.cone(x, y, 0.0105, x, top + 0.06, 0.009, { flat: 1 }).cone(x, top + 0.06, 0.016, x, top + 0.14, 0.002, { flat: 0.6 }).cone(x - 0.12, top, 0.009, x + 0.12, top, 0.009, { flat: 1 }).done(z);
    S.poly([[x - 0.105, top - 0.004], [x + 0.105, top - 0.004], [x + 0.1, top - 0.19], [x - 0.1, top - 0.19]], { bev: 0.006, rise: 0.006, f: (X, Y) => 0.01 * Math.sin((X - x) * 90 + (Y - top) * 9) + 0.008 }).done(z + 0.006);
    for (let i = 0; i < 9; i++) S.cone(x - 0.092 + i * 0.023, top - 0.19, 0.006, x - 0.092 + i * 0.023, top - 0.225, 0.004, { k: 0 }); S.done(z + 0.008);
  },
  signum(S, x, y, top, z = 0.02) { // discs, wreath and hand
    S.cone(x, y, 0.0115, x, top, 0.01, { flat: 1 }).done(z);
    for (let i = 0; i < 4; i++) { const yy = top - 0.05 - i * 0.092; S.ell(x, yy, 0.041, 0.041, { flat: 0.4 }).mod((X, Y, v) => { const d = Math.hypot(X - x, Y - yy); return v + (d > 0.031 ? 0.006 : 0) + (d < 0.013 ? 0.009 : 0); }).done(z + 0.008); }
    S.cone(x - 0.065, top + 0.005, 0.009, x + 0.065, top + 0.005, 0.009, { flat: 1 }).done(z + 0.008);
    S.ell(x, top + 0.04, 0.02, 0.025, { flat: 0.8 }); for (let i = 0; i < 4; i++) S.cone(x - 0.014 + i * 0.0095, top + 0.055, 0.0055, x - 0.015 + i * 0.0105, top + 0.1, 0.0045, { k: 0.002 }); S.cone(x + 0.018, top + 0.04, 0.006, x + 0.034, top + 0.068, 0.0045, { k: 0.002 }); S.done(z + 0.012);
  },
  aquila(S, x, y, top, z = 0.02) {
    S.cone(x, y, 0.0115, x, top, 0.01, { flat: 1 }).cone(x - 0.03, top, 0.012, x + 0.03, top, 0.012, { flat: 1 }).done(z);
    const t = top + 0.05; for (const d of [-1, 1]) for (let i = 0; i < 7; i++) S.cone(x + d * 0.012, t + 0.012, 0.012, x + d * (0.05 + i * 0.012), t + 0.115 - i * 0.021, 0.008, { flat: 0.8, k: 0.002 });
    S.ell(x, t, 0.024, 0.044, { z: 0.012 }).ell(x + 0.004, t + 0.055, 0.015, 0.017, { z: 0.016 }).cone(x + 0.012, t + 0.055, 0.007, x + 0.028, t + 0.047, 0.002, { z: 0.02, k: 0.004 }).cone(x, t - 0.03, 0.012, x, t - 0.06, 0.02, { z: 0.004 }); S.done(z + 0.01);
  },
};

// kind: roman | aux | emperor | dac | noble
export function man(S, x, { y = 0, f = 1, s = 1, z = 0, kind = 'roman', pose = 'stand', p: over = {}, cloak = false, hold = null, seed = 1, open: wantOpen = false } = {}) {
  const p = { ...POSES[pose], ...over }, r = rng(seed * 7919), daci = kind === 'dac' || kind === 'noble';
  S.at(x, y, f, s, z);
  const nearSh = [p.sh[0] - 0.022, p.sh[1] - 0.012], farSh = [p.sh[0] + 0.05, p.sh[1] - 0.012];
  hold?.behind?.(S, p);
  const open = (pose === 'speak' || pose === 'kneel' || wantOpen) && !hold;
  arm(S, farSh, p.ef, p.hf, kind, 0.0, open);
  leg(S, [p.hip[0] + 0.03, p.hip[1] - 0.03], p.kf, p.af, kind, 0.004);
  leg(S, [p.hip[0] - 0.015, p.hip[1] - 0.03], p.kn, p.an, kind, 0.02);
  if (cloak) { // hangs from the shoulders behind the body
    const bk = Math.min(p.an[0], p.hip[0]) - 0.1, sx = p.sh[0], sy = p.sh[1];
    S.poly([[sx + 0.07, sy + 0.05], [sx - 0.06, sy + 0.05], [sx - 0.135, sy - 0.12], [bk - 0.05, p.hip[1] - 0.14], [bk - 0.02, p.hip[1] - 0.22], [bk + 0.09, p.hip[1] - 0.2], [sx - 0.02, sy - 0.2]], { bev: 0.02, rise: 0.024, f: (X, Y) => { const a = Math.atan2(X - sx - 0.05, sy + 0.2 - Y); return 0.013 * Math.sin(a * 34 + 1.4 * noise(X * 7, Y * 7)); } }).done(0.026);
  }
  // tunic skirt
  const kl = Math.min(p.kn[0], p.kf[0], p.hip[0] - 0.02), kr = Math.max(p.kn[0], p.kf[0], p.hip[0] + 0.02), bot = Math.max(0.1, p.hip[1] - (daci ? 0.17 : 0.155)), hx = p.hip[0], hy = p.hip[1];
  const t = 0.62;
  S.poly([[hx - 0.082, hy + 0.07], [hx + 0.088, hy + 0.07], [lerp(hx, kr, t) + 0.105, bot + 0.02], [lerp(hx, (kl + kr) / 2, t) + 0.01, bot - 0.018], [lerp(hx, kl, t) - 0.095, bot + 0.012]], { bev: 0.03, rise: 0.034, f: (X, Y) => { const a = Math.atan2(X - hx, hy + 0.3 - Y); return (0.004 + 0.045 * Math.max(0, hy + 0.05 - Y)) * Math.sin(a * 42 + 1.2 * noise(X * 9 + seed, Y * 6)); } }).done(0.03);
  // torso
  const w = p.sh[0] - p.hip[0], h = p.sh[1] - p.hip[1], C = mix(p.hip, p.sh, 0.72), A = mix(p.hip, p.sh, 0.1);
  S.cone(A[0], A[1], 0.082, C[0], C[1], 0.105, { flat: 0.55 }).ell(p.sh[0] + 0.012, p.sh[1] - 0.02, 0.105, 0.05, { rot: -0.1, flat: 0.8, z: 0.012 });
  const L = Math.hypot(w, h), nx = -h / L, ny = w / L, along = (k, d) => { const m = mix(p.hip, p.sh, k); return [m[0] + nx * d, m[1] + ny * d]; };
  if (kind === 'roman') {
    for (let i = 0; i < 6; i++) { const k = 0.18 + i * 0.115; S.groove([along(k, -0.12), along(k - 0.04, 0), along(k, 0.12)], 0.0065, 0.013); }
    S.groove([along(0.15, -0.035), along(0.78, -0.03)], 0.004, 0.008);
  } else if (kind === 'emperor') {
    S.ell(...along(0.72, -0.045), 0.05, 0.045, { z: 0.03, k: 0.03 }).ell(...along(0.72, 0.04), 0.05, 0.045, { z: 0.03, k: 0.03 }).groove([along(0.28, -0.1), along(0.18, 0), along(0.28, 0.1)], 0.006, 0.01).groove([along(0.35, 0), along(0.8, 0)], 0.006, 0.01);
  } else if (kind === 'aux') S.mod((X, Y, v) => v + 0.0032 * Math.sin(X * 420) * Math.sin(Y * 420 + Math.floor(X * 67) * 1.5));
  else S.mod((X, Y, v) => { const a = Math.atan2(X - p.sh[0] - 0.05, p.sh[1] + 0.12 - Y); return v + 0.0075 * Math.sin(a * 30 + 2.4 * noise(X * 10 + seed, Y * 8)) * (0.8 + 0.6 * noise(X * 8 + seed, Y * 6 + 4)); });
  { const [bx, by] = along(0.1, 0); S.mod((X, Y, v) => ((X - bx) * w + (Y - by) * h < 0 ? -1e9 : v)); }
  S.done(0.035);
  S.chain([along(0.13, 0.092), along(0.09, 0), along(0.13, -0.092)], 0.0145, { flat: 0.8 }).ell(...along(0.085, -0.02), 0.016, 0.014, { z: 0.012 }).done(0.068); // belt
  if (kind === 'roman') { for (let i = 0; i < 4; i++) { const b = along(0.05, -0.045 + i * 0.013); S.cone(b[0], b[1], 0.0055, b[0] + 0.004, b[1] - 0.095, 0.0065, { flat: 1, k: 0 }); } S.done(0.066); }
  head(S, p, kind, r);
  if (cloak || kind === 'emperor') { // cloak edge over the chest, pinned at the shoulder
    S.chain([[p.sh[0] - 0.075, p.sh[1] + 0.03, 0.014], [p.sh[0] - 0.045, p.sh[1] - 0.025, 0.03], [p.sh[0] + 0.03, p.sh[1] - 0.05, 0.032], [p.sh[0] + 0.07, p.sh[1] + 0.005, 0.018]], 0.026, { flat: 0.7 }).mod((X, Y, v) => v + 0.006 * Math.sin(Y * 190 + X * 60)).done(0.06);
    S.ell(p.sh[0] + 0.06, p.sh[1] - 0.004, 0.0145, 0.0145, { flat: 0.6 }).done(0.078);
  }
  hold?.mid?.(S, p);
  arm(S, nearSh, p.en, p.hn, kind, 0.062, open);
  if (kind === 'roman') { // shoulder plates, over the sleeve
    const [ax, ay] = nearSh, dx = p.en[0] - ax, dy = p.en[1] - ay, l = Math.hypot(dx, dy) || 1, ux = dx / l, uy = dy / l;
    for (let i = 3; i >= 0; i--) { const cx = ax + ux * (0.004 + i * 0.021), cy = ay + uy * (0.004 + i * 0.021), b = 0.06 - i * 0.003; S.chain([[cx - uy * b, cy + ux * b], [cx + ux * 0.016, cy + uy * 0.016], [cx + uy * b, cy - ux * b]], 0.0155, { flat: 0.9, z: 0.02 - i * 0.003, k: 0 }); }
    S.done(0.08);
  }
  hold?.front?.(S, p);
  S.at(0, 0);
}

export function tree(S, x, y, s, z, seed = 1, f = 1) { // oak with carved leaves
  const r = rng(seed * 104729); S.at(x, y, f, s, z);
  const tr = [[0, 0, 0.05], [0.012, 0.2, 0.042], [-0.018, 0.42, 0.036], [0.015, 0.62, 0.028], [0, 0.85, 0.018]];
  S.chain(tr, 0.04, { flat: 0.8 }); const tips = [[0.0, 0.98]];
  for (let i = 0; i < 7; i++) { const d = i % 2 ? 1 : -1, y0 = 0.34 + i * 0.075, l = 0.24 - i * 0.017, tx = d * (l + r() * 0.05), ty = y0 + 0.14 + r() * 0.05; S.chain([[0, y0, 0.024], [d * l * 0.5, y0 + 0.04, 0.017], [tx, ty, 0.01]], 0.02, { flat: 0.8 }); tips.push([tx, ty], [tx * 0.55, ty + 0.02]); }
  S.mod((X, Y, v) => v + 0.004 * Math.sin(X * 260 + 3 * noise(X * 20, Y * 8))).done(0);
  for (const [tx, ty] of tips) { const n = 12; for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2 + r() * 0.5, d = 0.028 + r() * 0.05; S.ell(tx + Math.cos(a) * d, ty + Math.sin(a) * d * 0.85, 0.036, 0.0165, { rot: a, flat: 0.75, k: 0 }); S.groove([[tx + Math.cos(a) * (d - 0.028), ty + Math.sin(a) * (d - 0.028) * 0.85], [tx + Math.cos(a) * (d + 0.03), ty + Math.sin(a) * (d + 0.03) * 0.85]], 0.0035, 0.004).done(0.012 + r() * 0.022); } }
  S.at(0, 0);
}
export function pine(S, x, y, s, z, seed = 1) {
  const r = rng(seed * 7717); S.at(x, y, 1, s, z); S.cone(0, 0, 0.03, 0, 0.9, 0.01, { flat: 0.9 }).done(0);
  for (let i = 0; i < 9; i++) { const yy = 0.94 - i * 0.092, w = 0.045 + i * 0.026; for (let j = -4; j <= 4; j++) { const u = j / 4; S.cone(u * w * 0.3, yy + 0.05, 0.012, u * w * 1.25 + (r() - 0.5) * 0.01, yy - 0.045 + Math.abs(u) * 0.022, 0.0125, { z: 0.02 - Math.abs(u) * 0.012, flat: 0.8, k: 0 }); } S.done(0.01 + i * 0.004); }
  S.at(0, 0);
}

export function ashlar(S, pts, { z = 0.02, ch = 0.06, cw = 0.13, seed = 1, rise = 0.02, timber = false } = {}) { // dressed-stone wall
  S.at(0, 0, 1, 1, z);
  S.poly(pts, { bev: 0.012, rise, f: (X, Y) => { const row = Math.floor(Y / ch), fy = Y / ch - row, xx = X / cw + (row % 2 ? 0.5 : 0) + 0.12 * noise(row * 3.1, seed), col = Math.floor(xx), fx = xx - col; const e = Math.min(fy * ch, (1 - fy) * ch, fx * cw, (1 - fx) * cw); let v = -0.016 * (1 - Math.min(1, e / 0.009)) + 0.008 * noise(col * 7.7 + seed, row * 5.3) + 0.004 * fbm(X * 22, Y * 22, 3); if (timber) { const q = Math.hypot((fx - 0.5) * cw, (fy - 0.5) * ch); if (row % 2 && col % 2 === 0 && q < 0.022) v += 0.018 * Math.sqrt(1 - (q / 0.022) ** 2); } return v; } }).done(0);
}
export function rocks(S, x0, x1, base, amp, z, seed = 1, fr = 5) { // rocky ground, the way relief carvers piled it
  S.at(0, 0, 1, 1, z); const top = [], n = 60; for (let i = 0; i <= n; i++) { const x = lerp(x0, x1, i / n); top.push([x, base + amp * (0.5 + 0.7 * fbm(x * fr * 0.5 + seed * 9, seed, 3))]); }
  S.poly([[x0, S.y0 - 0.1], ...top, [x1, S.y0 - 0.1]].reverse(), { bev: 0.035, rise: 0.035, f: (X, Y) => { const u = X * fr + 0.5 * noise(X * 6, Y * 6 + seed), v = Y * fr * 1.8 + 0.5 * noise(X * 6 + 5, Y * 6); let d1 = 9, d2 = 9, id = 0; const iu = Math.floor(u), iv = Math.floor(v); for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const cx = iu + a, cy = iv + b, r1 = 0.5 + 0.45 * noise(cx * 3.7 + 0.5 + seed, cy * 5.1 + 0.5), r2 = 0.5 + 0.45 * noise(cx * 2.3 + 9.5, cy * 4.7 + 0.5 + seed), d = Math.hypot(cx + r1 - u, cy + r2 - v); if (d < d1) { d2 = d1; d1 = d; id = r1; } else if (d < d2) d2 = d; } return 0.03 * Math.min(1, (d2 - d1) * 1.6) + 0.02 * id + 0.004 * fbm(X * 30, Y * 30, 2); } }).done(0);
}
export function water(S, x0, x1, top, z, seed = 1) {
  S.at(0, 0, 1, 1, z); const e = []; for (let i = 0; i <= 80; i++) { const x = lerp(x0, x1, i / 80); e.push([x, top + 0.012 * Math.sin(x * 17 + seed)]); }
  S.poly([[x0, S.y0 - 0.1], ...e, [x1, S.y0 - 0.1]].reverse(), { bev: 0.01, rise: 0.008, f: (X, Y) => { const w = Y * 120 + 2.1 * Math.sin(X * 13 + Y * 9) + 1.1 * Math.sin(X * 31 + 2); const r = Math.sin(w); return 0.013 * (r > 0 ? Math.sqrt(r) : r * 0.4); } }).done(0);
}

export function horse(S, x, { y = 0, f = 1, s = 1, z = 0, gait = 0 } = {}) {
  S.at(x, y, f, s, z);
  const L = (pts, zz) => { S.chain(pts, 0.03, { flat: 0.75 }); const e = pts[pts.length - 1]; S.cone(e[0], e[1], 0.026, e[0] + 0.022, e[1] - 0.028, 0.034, { flat: 0.7 }); S.done(zz); };
  L([[-0.3, 0.5, 0.075], [-0.24, 0.34, 0.045], [-0.31, 0.19, 0.027], [-0.27, 0.055, 0.022]], 0); // far hind
  L(gait ? [[0.27, 0.5, 0.07], [0.42, 0.44, 0.042], [0.43, 0.29, 0.027], [0.37, 0.2, 0.021]] : [[0.27, 0.5, 0.07], [0.31, 0.32, 0.038], [0.3, 0.18, 0.025], [0.3, 0.055, 0.021]], 0);
  const t = []; for (let i = 0; i <= 8; i++) { const u = i / 8; t.push([-0.4 - 0.1 * Math.sin(u * 2.2), 0.72 - u * 0.44, 0.03 + 0.022 * Math.sin(u * 3)]); } // tail
  S.chain(t, 0.03, { flat: 0.8 }).mod((X, Y, v) => v + 0.007 * Math.sin(X * 300 + Y * 60)).done(0.008);
  S.ell(-0.02, 0.6, 0.37, 0.155, { flat: 0.62 }).ell(-0.27, 0.62, 0.165, 0.165, { flat: 0.68 }).ell(0.24, 0.62, 0.15, 0.175, { flat: 0.68 });
  S.cone(0.27, 0.7, 0.13, 0.43, 0.95, 0.078, { flat: 0.68, k: 0.04 }).cone(0.43, 0.96, 0.076, 0.575, 0.865, 0.045, { flat: 0.75, z: 0.01 }).ell(0.44, 0.94, 0.062, 0.066, { z: 0.022 }).cone(0.415, 1.02, 0.02, 0.425, 1.07, 0.004, { z: 0.02 }).ell(0.59, 0.86, 0.034, 0.04, { z: 0.014 });
  S.groove([[0.565, 0.838], [0.61, 0.838]], 0.007, 0.012).ell(0.49, 0.955, 0.013, 0.01, { z: 0.052, k: 0.003 }).ell(0.602, 0.875, 0.008, 0.006, { z: 0.034, k: 0.002 }); S.done(0.018);
  for (let i = 0; i < 9; i++) { const u = i / 8, a = lerp(0.4, 0.17, u), b = lerp(1.05, 0.79, u); S.cone(a, b, 0.021, a - 0.05, b - 0.075, 0.009, { z: 0.01, k: 0.003 }); } S.mod((X, Y, v) => v + 0.004 * Math.sin((X + Y) * 330)).done(0.05); // mane
  S.chain([[0.55, 0.915], [0.565, 0.83]], 0.0075, { flat: 1, k: 0 }).chain([[0.43, 0.88], [0.49, 0.935], [0.56, 0.87]], 0.007, { flat: 1, k: 0 }).chain([[0.565, 0.855], [0.4, 0.78], [0.13, 0.86]], 0.0075, { flat: 1, k: 0 }).done(0.072); // bridle, reins
  L([[-0.26, 0.54, 0.1], [-0.33, 0.36, 0.05], [-0.4, 0.21, 0.029], [-0.4, 0.055, 0.023]], 0.03);
  L([[0.22, 0.53, 0.08], [0.23, 0.33, 0.041], [0.2, 0.19, 0.027], [0.17, 0.055, 0.022]], 0.03);
  S.poly([[-0.17, 0.785], [0.12, 0.785], [0.14, 0.56], [-0.02, 0.525], [-0.19, 0.55]], { bev: 0.015, rise: 0.014, f: (X, Y) => 0.008 * Math.sin(X * 85 + Y * 20) }).done(0.115); // saddle cloth
  S.chain([[0.12, 0.7], [0.25, 0.665], [0.36, 0.76]], 0.0095, { flat: 1 }).done(0.112);
  S.at(0, 0);
}
export function rider(S, x, o = {}) { // man on horseback
  const s = o.s || 1, f = o.f || 1; horse(S, x, o);
  man(S, x - 0.03 * s * f, { ...o, y: (o.y || 0) + 0.37 * s, z: (o.z || 0) + 0.075 * s, p: { hip: [0, 0.42], sh: [0.01, 0.71], head: [0.03, 0.83], kn: [0.13, 0.29], an: [0.05, 0.1], kf: [0.13, 0.3], af: [0.08, 0.12], en: [0.03, 0.54], hn: [0.15, 0.52], ...(o.p || {}) } });
}
export function boat(S, x, y, w, z, seed = 1) { // broad river boat, bow to the right
  S.at(x, y, 1, 1, z); const pts = [], n = 14; for (let i = 0; i <= n; i++) { const u = i / n; pts.push([(u - 0.5) * w, 0.075 + 0.1 * Math.abs(u * 2 - 1) ** 3]); } for (let i = n; i >= 0; i--) { const u = i / n; pts.push([(u - 0.5) * w * 0.9, -0.1 + 0.14 * Math.abs(u * 2 - 1) ** 3]); }
  S.poly(pts, { bev: 0.05, rise: 0.045, f: (X, Y) => { const c = Y - 0.09 * Math.abs((X / w) * 2) ** 3; return -0.009 * (Math.abs(((c * 26 + seed) % 1 + 1) % 1 - 0.5) < 0.09) + 0.003 * Math.sin(X * 60 + c * 300); } }).done(0);
  S.chain(pts.slice(0, n + 1), 0.0125, { flat: 1 }).done(0.03);
  S.ell(w * 0.36, 0.09, 0.02, 0.015, { flat: 0.7 }).done(0.06);
}
export function tower(S, x0, x1, y0, y1, z, seed = 1, roof = true) {
  ashlar(S, [[x0, y0], [x0, y1], [x1, y1], [x1, y0]], { z, ch: 0.05, cw: 0.1, seed, timber: true });
  const c = (x0 + x1) / 2, w = (x1 - x0) / 2; S.at(0, 0, 1, 1, z);
  S.poly([[c - 0.028, y1 - 0.13], [c - 0.028, y1 - 0.045], [c + 0.028, y1 - 0.045], [c + 0.028, y1 - 0.13]], { bev: 0.004, rise: -0.03 }).done(0.018);
  if (roof) S.poly([[x0 - 0.045, y1], [c, y1 + w * 0.95], [x1 + 0.045, y1]], { bev: 0.012, rise: 0.02, f: (X, Y) => { const r = Math.floor((Y - y1) * 34), g = ((X * 28 + (r % 2) * 0.5) % 1 + 1) % 1; return 0.012 * (1 - (((Y - y1) * 34) % 1)) + (g < 0.12 ? -0.006 : 0); } }).done(0.03);
}
export function palisade(S, x0, x1, y, h, z) { S.at(0, 0, 1, 1, z); for (let x = x0; x < x1; x += 0.034) S.cone(x, y, 0.0165, x, y + h, 0.0155, { flat: 0.8, k: 0 }).cone(x, y + h, 0.0155, x, y + h + 0.028, 0.002, { flat: 0.8, k: 0 }); S.cone(x0, y + h * 0.55, 0.009, x1, y + h * 0.55, 0.009, { z: 0.012, k: 0 }).done(0); }
export function sheep(S, x, y, s, z, f = 1, seed = 1) {
  const r = rng(seed * 37); S.at(x, y, f, s, z);
  for (const [a, zz] of [[-0.1, 0], [0.09, 0], [-0.14, 0.02], [0.13, 0.02]]) S.cone(a, 0.13, 0.022, a + 0.006, 0.015, 0.012, { flat: 0.8 }).done(zz);
  S.ell(0, 0.2, 0.19, 0.105, { flat: 0.7 }).done(0.02); for (let i = 0; i < 46; i++) { const a = r() * 6.283, d = Math.sqrt(r()); S.ell(Math.cos(a) * d * 0.175, 0.205 + Math.sin(a) * d * 0.095, 0.024, 0.02, { z: 0.05 * (1 - d * d), flat: 0.7, k: 0 }); } S.done(0.035);
  S.cone(0.17, 0.27, 0.042, 0.255, 0.225, 0.023, { flat: 0.8 }).cone(0.165, 0.29, 0.014, 0.13, 0.275, 0.008, { z: 0.024, k: 0 }).ell(0.2, 0.265, 0.007, 0.006, { z: 0.036, k: 0 }); S.done(0.05); S.at(0, 0);
}
export function woman(S, x, { y = 0, f = 1, s = 1, z = 0, child = false } = {}) { // Dacian woman in a long dress and headscarf
  S.at(x, y, f, s, z); const d = (X, Y, a) => 0.01 * Math.sin((X - 0.02) * (105 - 50 * (0.75 - Y)) + a * noise(X * 8, Y * 5));
  S.poly([[-0.08, 0.8], [0.09, 0.8], [0.095, 0.52], [0.15, 0.03], [-0.15, 0.03], [-0.095, 0.52]], { bev: 0.045, rise: 0.05, f: (X, Y) => d(X, Y, 1.6) }).done(0.01);
  S.cone(-0.12, 0.018, 0.02, 0.0, 0.012, 0.016, { flat: 0.8 }).cone(0.04, 0.018, 0.02, 0.14, 0.012, 0.016, { flat: 0.8 }).done(0.012);
  S.poly([[-0.1, 0.83], [0.08, 0.84], [0.12, 0.6], [0.08, 0.36], [-0.06, 0.3], [-0.14, 0.5]], { bev: 0.03, rise: 0.034, f: (X, Y) => 0.007 * Math.sin((X * 0.6 + Y) * 72 + 3 * noise(X * 8, Y * 7)) }).done(0.045);
  const p = { sh: [0.01, 0.8], head: [0.03, 0.915] }; S.cone(0.01, 0.82, 0.04, 0.025, 0.88, 0.036).done(0.04);
  const [hx, hy] = p.head; S.ell(hx, hy, 0.052, 0.058, { flat: 0.75 }).ell(hx + 0.02, hy - 0.026, 0.032, 0.036, { flat: 0.8 }).cone(hx + 0.045, hy + 0.008, 0.008, hx + 0.059, hy - 0.012, 0.01, { z: 0.012, k: 0.012 }).ell(hx + 0.034, hy + 0.003, 0.008, 0.006, { z: 0.034, k: 0.003 }).done(0.05);
  S.ell(hx - 0.014, hy + 0.012, 0.062, 0.066, { flat: 0.8 }).cone(hx - 0.05, hy - 0.01, 0.03, hx - 0.085, hy - 0.1, 0.018, { flat: 0.8 }).mod((X, Y, v) => (X > hx + 0.018 + (hy - Y) * 0.1 && Y < hy + 0.045 ? -1e9 : v + 0.005 * Math.sin((X - Y * 0.7) * 170))).done(0.056);
  arm(S, [0.0, 0.78], [0.05, 0.62], child ? [0.14, 0.45] : [0.13, 0.68], 'dac', 0.08);
  if (!child) { S.ell(0.1, 0.72, 0.05, 0.085, { rot: -0.5, flat: 0.7 }).mod((X, Y, v) => v + 0.006 * Math.sin((X + Y) * 120)).ell(0.135, 0.795, 0.03, 0.032, { z: 0.01 }).done(0.09); }
  S.at(0, 0);
}
