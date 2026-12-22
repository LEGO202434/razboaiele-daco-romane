// Six original relief panels drawn as height maps (white = raised). Style inspired by Roman narrative reliefs,
// but every figure here is a new drawing, not a copy of Trajan's Column.
import { canvas } from '../core/textures.js';
import { rng } from '../core/noise.js';

const G = 318; // ground line (panel space 1024 × 384)
let R = rng(1);
const gray = (v) => { const c = Math.round(Math.max(0, Math.min(1, v)) * 255); return `rgb(${c},${c},${c})`; };

function human(x, h, kind, o = {}) {
  const { ctx } = o, v = o.v ?? 0.78, dir = o.dir ?? 1, g = o.g ?? G;
  const hip = g - h * 0.47, sh = g - h * 0.8, headY = g - h * 0.9, hr = h * 0.075;
  ctx.save(); ctx.translate(x, 0); ctx.scale(dir, 1);
  ctx.fillStyle = gray(v - 0.06); ctx.strokeStyle = gray(v - 0.06); ctx.lineCap = 'round';
  // legs
  const stride = o.stride ?? 0.12;
  ctx.lineWidth = h * 0.085;
  ctx.beginPath(); ctx.moveTo(-h * 0.04, hip); ctx.lineTo(-h * stride, g); ctx.moveTo(h * 0.04, hip); ctx.lineTo(h * stride * 0.9, g); ctx.stroke();
  if (kind === 'dacian' || kind === 'woman') { // trousers / long dress
    ctx.lineWidth = h * 0.09; ctx.stroke();
  }
  // torso (tunic / cuirass), dress for women
  ctx.fillStyle = gray(v);
  ctx.beginPath();
  if (kind === 'woman') { ctx.moveTo(-h * 0.12, sh); ctx.lineTo(h * 0.12, sh); ctx.lineTo(h * 0.2, g - 4); ctx.lineTo(-h * 0.2, g - 4); }
  else { ctx.moveTo(-h * 0.15, sh); ctx.quadraticCurveTo(0, sh - h * 0.04, h * 0.15, sh); ctx.lineTo(h * 0.19, hip + h * 0.1); ctx.quadraticCurveTo(0, hip + h * 0.14, -h * 0.19, hip + h * 0.1); }
  ctx.closePath(); ctx.fill();
  if (kind === 'trajan' || kind === 'officer') { // cloak
    ctx.fillStyle = gray(v + 0.04);
    ctx.beginPath(); ctx.moveTo(-h * 0.14, sh); ctx.quadraticCurveTo(-h * 0.3, hip, -h * 0.2, hip + h * 0.25); ctx.lineTo(-h * 0.08, hip); ctx.closePath(); ctx.fill();
  }
  // drapery folds (incised)
  ctx.strokeStyle = gray(v - 0.2); ctx.lineWidth = 2;
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-h * 0.08 + i * h * 0.06, sh + h * 0.06); ctx.quadraticCurveTo(-h * 0.06 + i * h * 0.07, hip, -h * 0.1 + i * h * 0.08, hip + h * 0.06); ctx.stroke(); }
  // head
  ctx.fillStyle = gray(v + 0.05);
  ctx.beginPath(); ctx.arc(0, headY, hr, 0, Math.PI * 2); ctx.fill();
  if (kind === 'roman' || kind === 'officer') { // helmet + crest
    ctx.fillStyle = gray(v + 0.1); ctx.beginPath(); ctx.arc(0, headY - hr * 0.1, hr * 1.08, Math.PI, 0); ctx.fill();
    ctx.fillRect(-hr * 1.1, headY - hr * 0.15, hr * 2.2, hr * 0.25);
    if (kind === 'officer') { ctx.fillRect(-hr * 0.2, headY - hr * 1.9, hr * 0.4, hr * 0.9); }
  }
  if (kind === 'dacian') { // pileus cap + beard
    ctx.fillStyle = gray(v + 0.08);
    ctx.beginPath(); ctx.moveTo(-hr, headY - hr * 0.2); ctx.quadraticCurveTo(-hr * 0.6, headY - hr * 2.2, hr * 0.9, headY - hr * 1.6); ctx.quadraticCurveTo(hr * 1.1, headY - hr * 0.6, hr, headY - hr * 0.2); ctx.closePath(); ctx.fill();
    ctx.fillStyle = gray(v); ctx.beginPath(); ctx.ellipse(hr * 0.5, headY + hr * 0.8, hr * 0.6, hr * 0.7, 0.3, 0, Math.PI * 2); ctx.fill();
  }
  if (kind === 'woman') { ctx.fillStyle = gray(v + 0.06); ctx.beginPath(); ctx.arc(-hr * 0.2, headY - hr * 0.2, hr * 1.15, Math.PI * 0.9, Math.PI * 2.1); ctx.fill(); }
  if (kind === 'trajan') { ctx.strokeStyle = gray(v + 0.15); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, headY, hr * 1.05, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke(); }
  // arms
  ctx.strokeStyle = gray(v + 0.02); ctx.lineWidth = h * 0.055;
  const arm = o.arm || 'down';
  ctx.beginPath(); ctx.moveTo(h * 0.1, sh + h * 0.03);
  if (arm === 'forward') ctx.lineTo(h * 0.34, sh + h * 0.02);
  else if (arm === 'up') ctx.lineTo(h * 0.22, sh - h * 0.22);
  else if (arm === 'raise') ctx.lineTo(h * 0.28, sh - h * 0.12);
  else ctx.lineTo(h * 0.16, hip);
  ctx.stroke();
  // weapons / shields
  if (o.spear) { ctx.strokeStyle = gray(v + 0.12); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(h * 0.25, g - 4); ctx.lineTo(h * 0.32, sh - h * 0.45); ctx.stroke(); }
  if (o.falx) { ctx.strokeStyle = gray(v + 0.14); ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(h * 0.24, sh - h * 0.2); ctx.quadraticCurveTo(h * 0.5, sh - h * 0.3, h * 0.52, sh + h * 0.02); ctx.stroke(); }
  if (o.shield === 'rect') { ctx.fillStyle = gray(v + 0.12); roundRect(ctx, h * 0.02, sh, h * 0.3, h * 0.5, 6); ctx.fill(); ctx.fillStyle = gray(v + 0.2); ctx.beginPath(); ctx.arc(h * 0.17, sh + h * 0.25, h * 0.04, 0, 6.3); ctx.fill(); }
  if (o.shield === 'oval') { ctx.fillStyle = gray(v + 0.12); ctx.beginPath(); ctx.ellipse(h * 0.17, sh + h * 0.2, h * 0.13, h * 0.22, 0, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = gray(v - 0.05); ctx.lineWidth = 2; ctx.stroke(); }
  if (o.standard) { ctx.strokeStyle = gray(v + 0.1); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(h * 0.2, g); ctx.lineTo(h * 0.2, sh - h * 0.6); ctx.stroke(); ctx.fillStyle = gray(v + 0.16); for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(h * 0.2, sh - h * 0.5 + i * h * 0.1, h * 0.04, 0, 6.3); ctx.fill(); } }
  if (o.draco) {
    ctx.strokeStyle = gray(v + 0.1); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(h * 0.2, g); ctx.lineTo(h * 0.2, sh - h * 0.55); ctx.stroke();
    ctx.fillStyle = gray(v + 0.18); ctx.beginPath(); ctx.moveTo(h * 0.2, sh - h * 0.62); ctx.lineTo(h * 0.42, sh - h * 0.58); ctx.lineTo(h * 0.3, sh - h * 0.52); ctx.lineTo(h * 0.16, sh - h * 0.5); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = gray(v + 0.06); ctx.lineWidth = h * 0.06;
    ctx.beginPath(); ctx.moveTo(h * 0.14, sh - h * 0.56); ctx.bezierCurveTo(-h * 0.05, sh - h * 0.7, -h * 0.2, sh - h * 0.45, -h * 0.4, sh - h * 0.55); ctx.stroke();
  }
  ctx.restore();
}

function roundRect(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }

function tree(ctx, x, h, v = 0.55) {
  ctx.fillStyle = gray(v - 0.05); ctx.fillRect(x - 6, G - h * 0.45, 12, h * 0.45);
  ctx.fillStyle = gray(v);
  for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.ellipse(x + (R() - 0.5) * h * 0.35, G - h * 0.55 - R() * h * 0.35, h * 0.2, h * 0.16, R(), 0, Math.PI * 2); ctx.fill(); }
  ctx.strokeStyle = gray(v - 0.15); ctx.lineWidth = 2;
  for (let i = 0; i < 14; i++) { const a = x + (R() - 0.5) * h * 0.45, b = G - h * 0.5 - R() * h * 0.4; ctx.beginPath(); ctx.arc(a, b, 6, 0.2, 2.6); ctx.stroke(); }
}

function waves(ctx, x0, x1, y0, y1, v = 0.5) {
  ctx.strokeStyle = gray(v); ctx.lineWidth = 5;
  for (let y = y0; y < y1; y += 12) { ctx.beginPath(); for (let x = x0; x <= x1; x += 6) { const yy = y + Math.sin(x * 0.06 + y) * 4; x === x0 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } ctx.stroke(); }
}

function boat(ctx, x, w, y, v = 0.62) {
  ctx.fillStyle = gray(v); ctx.beginPath(); ctx.moveTo(x - w / 2, y - 18); ctx.quadraticCurveTo(x, y + 22, x + w / 2, y - 18); ctx.lineTo(x + w / 2 - 6, y - 26); ctx.lineTo(x - w / 2 + 6, y - 26); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = gray(v - 0.15); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - w / 2 + 8, y - 12); ctx.quadraticCurveTo(x, y + 8, x + w / 2 - 8, y - 12); ctx.stroke();
}

function animal(ctx, x, s, kind, v = 0.66) {
  ctx.fillStyle = gray(v); ctx.strokeStyle = gray(v - 0.04); ctx.lineCap = 'round';
  const by = G - s * 0.62;
  ctx.beginPath(); ctx.ellipse(x, by, s * (kind === 'sheep' ? 0.42 : 0.55), s * 0.24, 0, 0, Math.PI * 2); ctx.fill();
  ctx.lineWidth = s * 0.08;
  for (const dx of [-0.35, -0.2, 0.25, 0.4]) { ctx.beginPath(); ctx.moveTo(x + dx * s, by + s * 0.1); ctx.lineTo(x + dx * s, G); ctx.stroke(); }
  ctx.beginPath(); ctx.ellipse(x + s * 0.62, by - s * 0.18, s * 0.16, s * 0.12, -0.4, 0, Math.PI * 2); ctx.fill();
  if (kind === 'cow') { ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x + s * 0.6, by - s * 0.28); ctx.lineTo(x + s * 0.5, by - s * 0.42); ctx.stroke(); }
  if (kind === 'sheep') { ctx.strokeStyle = gray(v - 0.14); ctx.lineWidth = 2; for (let i = 0; i < 10; i++) { ctx.beginPath(); ctx.arc(x + (R() - 0.5) * s * 0.6, by + (R() - 0.5) * s * 0.3, 4, 0, 6); ctx.stroke(); } }
}

function wallBlocks(ctx, x0, x1, top, v = 0.6) {
  ctx.fillStyle = gray(v); ctx.fillRect(x0, top, x1 - x0, G - top);
  ctx.strokeStyle = gray(v - 0.2); ctx.lineWidth = 2;
  for (let y = top; y < G; y += 22) { ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke(); for (let x = x0 + ((y / 22) % 2) * 20; x < x1; x += 40) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 22); ctx.stroke(); } }
}

function crowd(ctx, x0, x1, kind, v = 0.5, h = 120, g = G - 40) {
  for (let x = x0; x < x1; x += 46 + R() * 20) human(x, h * (0.9 + R() * 0.2), kind, { ctx, v, g, shield: kind === 'roman' ? 'rect' : kind === 'dacian' && R() > 0.5 ? 'oval' : null, stride: 0.05 });
}

const PANELS = [
  // 1 — crossing the Danube
  (ctx) => {
    waves(ctx, 0, 1024, 286, 336, 0.46);
    // river god rising from the water (left)
    // the river god (a personification, as in Roman reliefs): shoulders, bearded head, outstretched arm
    ctx.fillStyle = gray(0.62);
    ctx.beginPath(); ctx.moveTo(70, 330); ctx.bezierCurveTo(66, 260, 92, 205, 128, 196); ctx.bezierCurveTo(165, 186, 215, 188, 238, 206); ctx.bezierCurveTo(262, 226, 270, 280, 282, 330); ctx.closePath(); ctx.fill();
    ctx.fillStyle = gray(0.7); ctx.beginPath(); ctx.ellipse(178, 142, 27, 32, 0.15, 0, 6.3); ctx.fill();
    ctx.fillStyle = gray(0.66); ctx.beginPath(); ctx.moveTo(156, 150); ctx.quadraticCurveTo(170, 222, 196, 218); ctx.quadraticCurveTo(208, 186, 202, 150); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = gray(0.5); ctx.lineWidth = 2; for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.moveTo(162 + i * 5, 160); ctx.quadraticCurveTo(168 + i * 5, 190, 166 + i * 5, 212); ctx.stroke(); }
    for (let i = 0; i < 8; i++) { ctx.beginPath(); ctx.arc(160 + i * 6, 118 + Math.sin(i) * 3, 7, Math.PI, 0); ctx.stroke(); }
    ctx.strokeStyle = gray(0.66); ctx.lineWidth = 20; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(228, 212); ctx.quadraticCurveTo(300, 200, 372, 214); ctx.stroke();
    ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(110, 220); ctx.quadraticCurveTo(96, 270, 120, 300); ctx.stroke();
    ctx.strokeStyle = gray(0.54); ctx.lineWidth = 3; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(120 + i * 22, 236); ctx.quadraticCurveTo(130 + i * 22, 280, 118 + i * 24, 320); ctx.stroke(); }
    // pontoon bridge with boats
    for (let x = 430; x < 1010; x += 112) boat(ctx, x, 92, 300, 0.6);
    ctx.fillStyle = gray(0.66); ctx.fillRect(390, 262, 630, 12);
    for (let x = 400; x < 1010; x += 34) ctx.fillRect(x, 244, 4, 20);
    ctx.fillRect(390, 242, 630, 4);
    // soldiers marching across
    crowd(ctx, 440, 990, 'roman', 0.56, 110, 262);
    const xs = [470, 555, 640, 725, 810, 895];
    xs.forEach((x, i) => human(x, 150, 'roman', { ctx, g: 262, v: 0.8, shield: i % 2 ? 'rect' : null, spear: !(i % 2), standard: i === 2, stride: 0.14 }));
  },
  // 2 — Tapae: forest, rain, Romans vs Dacians
  (ctx) => {
    tree(ctx, 70, 230, 0.5); tree(ctx, 330, 200, 0.48); tree(ctx, 760, 220, 0.5); tree(ctx, 980, 240, 0.5);
    ctx.strokeStyle = gray(0.42); ctx.lineWidth = 2;
    for (let i = 0; i < 60; i++) { const x = R() * 1024, y = 30 + R() * 110; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 14, y + 40); ctx.stroke(); }
    crowd(ctx, 110, 460, 'roman', 0.55, 120); crowd(ctx, 580, 940, 'dacian', 0.55, 120);
    [140, 230, 320, 410].forEach((x, i) => human(x, 168, 'roman', { ctx, v: 0.82, shield: 'rect', arm: i % 2 ? 'raise' : 'forward', spear: i === 3, stride: 0.16 }));
    [600, 690, 780, 870].forEach((x, i) => human(x, 166, 'dacian', { ctx, v: 0.8, dir: -1, shield: i % 2 ? 'oval' : null, falx: !(i % 2), arm: i % 2 ? 'forward' : 'up', draco: i === 3, stride: 0.15 }));
  },
  // 3 — peace of 102: envoys before the emperor
  (ctx) => {
    wallBlocks(ctx, 30, 210, 190, 0.5);
    ctx.fillStyle = gray(0.5); for (let x = 34; x < 210; x += 22) ctx.fillRect(x, 170, 12, 22);
    ctx.fillStyle = gray(0.66); ctx.fillRect(700, 262, 270, 56); ctx.fillStyle = gray(0.72); ctx.fillRect(690, 254, 290, 10);
    human(800, 150, 'trajan', { ctx, g: 254, v: 0.86, dir: -1, arm: 'forward' });
    [880, 930, 975].forEach((x) => human(x, 150, 'officer', { ctx, g: 254, v: 0.7, dir: -1, spear: true }));
    crowd(ctx, 270, 660, 'dacian', 0.56, 116);
    [300, 380, 460, 540, 620].forEach((x, i) => human(x, 160, 'dacian', { ctx, v: 0.8, arm: i < 3 ? 'forward' : 'down', stride: 0.06 }));
  },
  // 4 — the bridge at Drobeta, an offering at an altar
  (ctx) => {
    waves(ctx, 0, 1024, 292, 336, 0.44);
    ctx.fillStyle = gray(0.5);
    for (let x = 40; x < 1024; x += 130) ctx.fillRect(x, 150, 34, 140);
    ctx.fillStyle = gray(0.56); ctx.fillRect(0, 118, 1024, 12);
    ctx.strokeStyle = gray(0.55); ctx.lineWidth = 7;
    for (let x = 74; x < 1024; x += 130) { ctx.beginPath(); ctx.arc(x + 48, 160, 48, Math.PI, 0); ctx.stroke(); ctx.beginPath(); ctx.arc(x + 48, 160, 36, Math.PI, 0); ctx.stroke(); }
    ctx.lineWidth = 3; for (let x = 0; x < 1024; x += 26) { ctx.beginPath(); ctx.moveTo(x, 130); ctx.lineTo(x, 150); ctx.stroke(); }
    ctx.fillStyle = gray(0.84); ctx.fillRect(480, 262, 70, 56); ctx.fillRect(470, 254, 90, 10);
    ctx.fillStyle = gray(0.9); ctx.beginPath(); ctx.moveTo(500, 254); ctx.quadraticCurveTo(515, 210, 530, 254); ctx.fill();
    human(420, 166, 'trajan', { ctx, v: 0.88, arm: 'forward' });
    human(620, 160, 'roman', { ctx, v: 0.8, dir: -1, arm: 'forward' });
    human(700, 160, 'roman', { ctx, v: 0.74, dir: -1, standard: true });
    human(330, 160, 'officer', { ctx, v: 0.72, spear: true });
  },
  // 5 — siege: shield roof against stone walls
  (ctx) => {
    wallBlocks(ctx, 600, 1010, 150, 0.62);
    ctx.fillStyle = gray(0.55); for (let x = 604; x < 1010; x += 18) ctx.fillRect(x, 118, 10, 34);
    ctx.fillStyle = gray(0.66); ctx.fillRect(850, 70, 90, 80); ctx.beginPath(); ctx.moveTo(840, 70); ctx.lineTo(895, 30); ctx.lineTo(950, 70); ctx.fill();
    [660, 740, 820].forEach((x) => { ctx.fillStyle = gray(0.76); ctx.beginPath(); ctx.arc(x, 132, 14, 0, 6.3); ctx.fill(); ctx.fillRect(x - 14, 140, 28, 12); });
    for (let i = 0; i < 6; i++) {
      const x = 130 + i * 70;
      ctx.strokeStyle = gray(0.7); ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(x, 250); ctx.lineTo(x - 12, G); ctx.moveTo(x + 18, 250); ctx.lineTo(x + 26, G); ctx.stroke();
    }
    for (let r = 0; r < 2; r++) for (let i = 0; i < 7; i++) { ctx.fillStyle = gray(0.86 - r * 0.06); roundRect(ctx, 100 + i * 66 + r * 30, 196 + r * 26, 74, 50, 6); ctx.fill(); ctx.strokeStyle = gray(0.66); ctx.lineWidth = 2; ctx.stroke(); }
    for (let i = 0; i < 7; i++) { ctx.fillStyle = gray(0.9); roundRect(ctx, 96 + i * 66, 236, 62, 80, 6); ctx.fill(); ctx.fillStyle = gray(0.98); ctx.beginPath(); ctx.arc(127 + i * 66, 276, 8, 0, 6.3); ctx.fill(); }
  },
  // 6 — leaving: families with their flocks toward the mountains
  (ctx) => {
    ctx.fillStyle = gray(0.44);
    ctx.beginPath(); ctx.moveTo(560, G); ctx.lineTo(720, 120); ctx.lineTo(830, 220); ctx.lineTo(920, 90); ctx.lineTo(1024, 200); ctx.lineTo(1024, G); ctx.fill();
    tree(ctx, 980, 210, 0.52); tree(ctx, 60, 220, 0.5);
    human(180, 164, 'dacian', { ctx, v: 0.82, spear: true, stride: 0.13 });
    human(260, 158, 'woman', { ctx, v: 0.8, stride: 0.08 });
    human(300, 92, 'dacian', { ctx, v: 0.82, stride: 0.1 });
    animal(ctx, 420, 110, 'cow', 0.74); animal(ctx, 560, 104, 'cow', 0.7);
    animal(ctx, 660, 70, 'sheep', 0.76); animal(ctx, 730, 66, 'sheep', 0.74); animal(ctx, 800, 70, 'sheep', 0.72);
    human(880, 160, 'dacian', { ctx, v: 0.78, stride: 0.13, arm: 'raise' });
  },
];

// returns a grayscale height canvas: 6 panels side by side
export function drawFrieze(PW = 1024, PH = 384) {
  R = rng(77);
  const c = canvas(PW * 6, PH), x = c.getContext('2d');
  x.fillStyle = gray(0.3); x.fillRect(0, 0, PW * 6, PH);
  for (let i = 0; i < 6; i++) {
    x.save(); x.translate(i * PW, 0); x.scale(PW / 1024, PH / 384);
    x.save(); x.beginPath(); x.rect(0, 0, 1024, 384); x.clip();
    PANELS[i](x);
    x.restore();
    // ground line + fillets
    x.fillStyle = gray(0.6); x.fillRect(0, G, 1024, 6);
    x.fillStyle = gray(0.48); x.fillRect(0, 340, 1024, 44); x.fillRect(0, 0, 1024, 16);
    x.restore();
  }
  const k = PW / 1024;
  const out = canvas(PW * 6, PH), y = out.getContext('2d');
  y.filter = `blur(${7 * k}px)`; y.drawImage(c, 0, 0);
  y.globalAlpha = 0.55; y.filter = `blur(${Math.max(0.7, 1.4 * k)}px)`; y.drawImage(c, 0, 0);
  y.globalAlpha = 1; y.filter = 'none';
  return out;
}
