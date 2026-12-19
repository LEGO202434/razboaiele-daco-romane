// Original SVG illustrations for the encyclopedia pages. Palette "Bronz, piatră și foc".
import { DANUBE, CARPATHIANS, COAST, PROVINCE, PLACES, project } from './geo.js';

const G = '#E0B252', B = '#A8733A', M = '#E9E1D3', E = '#E2541B', F = '#18211B', N = '#0B0A09';
const DEFS = `<defs>
<radialGradient id="pg-glow" cx="55%" cy="42%" r="62%"><stop offset="0" stop-color="${G}" stop-opacity=".30"/><stop offset="1" stop-color="${G}" stop-opacity="0"/></radialGradient>
<radialGradient id="pg-ember" cx="50%" cy="70%" r="60%"><stop offset="0" stop-color="${E}" stop-opacity=".35"/><stop offset="1" stop-color="${E}" stop-opacity="0"/></radialGradient>
<linearGradient id="pg-bronze" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f0c97a"/><stop offset=".45" stop-color="${B}"/><stop offset="1" stop-color="#4a2f16"/></linearGradient>
<linearGradient id="pg-gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbe3a0"/><stop offset=".5" stop-color="${G}"/><stop offset="1" stop-color="#8a5a1c"/></linearGradient>
<linearGradient id="pg-marble" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4eee4"/><stop offset="1" stop-color="#bfb39e"/></linearGradient>
<linearGradient id="pg-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b1712"/><stop offset="1" stop-color="#3a2a16"/></linearGradient>
</defs>`;

const svg = (bg, inner, label = '') => `<svg viewBox="0 0 800 600" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'} focusable="false" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">${DEFS}<rect width="800" height="600" fill="${bg}"/>${inner}</svg>`;

// deterministic pseudo-random
const rnd = (s) => () => ((s = Math.imul(s ^ (s >>> 15), 2246822507) ^ Math.imul(s ^ (s >>> 13), 3266489909)) >>> 0) / 4294967296;
const stars = (n, seed = 7, h = 300) => { const r = rnd(seed); return `<g fill="${M}">${Array.from({ length: n }, () => `<circle cx="${(r() * 800).toFixed(0)}" cy="${(r() * h).toFixed(0)}" r="${(r() * 1.6 + 0.4).toFixed(1)}" opacity="${(r() * 0.6 + 0.2).toFixed(2)}"/>`).join('')}</g>`; };
const ridge = (y, amp, seed, fill) => { const r = rnd(seed); let d = `M0 ${y}`; for (let x = 0; x <= 800; x += 40) d += ` L${x} ${(y - r() * amp).toFixed(0)}`; return `<path d="${d} L800 600 L0 600 Z" fill="${fill}"/>`; };
const spiralPath = (cx, cy, r0, turns, dir = 1) => { let d = ''; const n = 120; for (let i = 0; i <= n; i++) { const t = i / n, a = dir * t * turns * Math.PI * 2, rr = r0 * (1 - t) + 2; d += `${i ? 'L' : 'M'}${(cx + Math.cos(a) * rr).toFixed(1)} ${(cy + Math.sin(a) * rr).toFixed(1)}`; } return d; };

// Profile heads: Dacian noble with pileus cap and beard / Roman emperor with laurel
function coin(kind) {
  const dac = kind === 'king';
  const head = dac
    ? `<path d="M318 400 C 300 330, 318 250, 372 215 C 395 200, 430 196, 452 205 C 470 212, 478 230, 476 250 L 492 286 L 474 292 C 480 312, 474 326, 462 330 L 470 350 C 450 380, 430 395, 400 398 Z" fill="#c89442" stroke="#f3d48a" stroke-width="2"/>
       <path d="M360 222 C 380 170, 440 165, 468 205 C 440 196, 400 200, 360 222 Z" fill="#a87734" stroke="#f3d48a" stroke-width="2"/>
       <path d="M462 330 C 470 360, 455 400, 420 420 C 400 400, 405 360, 430 345 Z" fill="#8f6229" stroke="#f3d48a" stroke-width="1.5"/>`
    : `<path d="M330 400 C 316 330, 336 255, 392 228 C 430 212, 462 228, 465 262 L 482 296 L 464 301 C 472 326, 458 346, 432 349 L 428 382 Z" fill="#c89442" stroke="#f3d48a" stroke-width="2"/>
       <g fill="none" stroke="#6f8f3a" stroke-width="7" stroke-linecap="round">${Array.from({ length: 7 }, (_, i) => { const a = Math.PI * (1.05 + i * 0.11); return `<path d="M${400 + Math.cos(a) * 70} ${282 + Math.sin(a) * 70} l ${Math.cos(a + 1.2) * 22} ${Math.sin(a + 1.2) * 22}"/>`; }).join('')}</g>
       <path d="M360 330 C 380 300, 400 290, 420 300" fill="none" stroke="#f3d48a" stroke-width="2" opacity=".6"/>`;
  return svg(N, `<rect width="800" height="600" fill="url(#pg-glow)"/>
  <ellipse cx="400" cy="530" rx="180" ry="22" fill="#000" opacity=".4"/>
  <circle cx="400" cy="300" r="200" fill="url(#pg-bronze)"/>
  <circle cx="400" cy="300" r="182" fill="none" stroke="#f3d48a" stroke-width="3" stroke-dasharray="2 7"/>
  <circle cx="400" cy="300" r="150" fill="none" stroke="#f3d48a" stroke-width="1" opacity=".35"/>${head}`);
}
function twoCoins() {
  return svg(N, `<rect width="800" height="600" fill="url(#pg-glow)"/>
  <g transform="translate(-170 20) scale(.75)"><circle cx="400" cy="300" r="200" fill="url(#pg-bronze)"/><circle cx="400" cy="300" r="182" fill="none" stroke="#f3d48a" stroke-width="3" stroke-dasharray="2 7"/>
  <path d="M318 400 C 300 330, 318 250, 372 215 C 395 200, 430 196, 452 205 C 470 212, 478 230, 476 250 L 492 286 L 474 292 C 480 312, 474 326, 462 330 L 470 350 C 450 380, 430 395, 400 398 Z" fill="#c89442" stroke="#f3d48a" stroke-width="2"/><path d="M360 222 C 380 170, 440 165, 468 205 C 440 196, 400 200, 360 222 Z" fill="#a87734" stroke="#f3d48a" stroke-width="2"/></g>
  <g transform="translate(830 20) scale(-.75 .75)"><circle cx="400" cy="300" r="200" fill="url(#pg-bronze)"/><circle cx="400" cy="300" r="182" fill="none" stroke="#f3d48a" stroke-width="3" stroke-dasharray="2 7"/>
  <path d="M330 400 C 316 330, 336 255, 392 228 C 430 212, 462 228, 465 262 L 482 296 L 464 301 C 472 326, 458 346, 432 349 L 428 382 Z" fill="#c89442" stroke="#f3d48a" stroke-width="2"/></g>
  <path d="M400 120 L400 480" stroke="${G}" stroke-width="1" stroke-dasharray="3 9" opacity=".6"/>`);
}
function fortress() {
  const r = rnd(11);
  const blocks = Array.from({ length: 8 }, (_, row) => Array.from({ length: 16 }, (_, c) => { const w = 24 + r() * 10; return `<rect x="${200 + c * 26 + (row % 2) * 12}" y="${380 + row * 17}" width="${w.toFixed(0)}" height="14" rx="1.5" fill="${r() > 0.85 ? '#a59a86' : '#cfc4b0'}" opacity=".92"/>`; }).join('')).join('');
  return svg('url(#pg-sky)', `${stars(60, 3, 220)}<circle cx="620" cy="120" r="46" fill="${M}" opacity=".85"/>
  ${ridge(300, 120, 5, '#141a15')}${ridge(380, 60, 9, '#0e130f')}
  <path d="M150 520 L 230 360 L 610 360 L 690 520 Z" fill="#1d2620"/>
  <g clip-path="inset(0)">${blocks}</g>
  <rect x="190" y="320" width="60" height="70" fill="#b9ad97"/><rect x="560" y="320" width="60" height="70" fill="#b9ad97"/>
  <path d="M182 322 L 220 290 L 258 322 Z M552 322 L 590 290 L 628 322 Z" fill="#6b4a2c"/>
  <g stroke="#6b4a2c" stroke-width="3">${Array.from({ length: 9 }, (_, i) => `<line x1="${270 + i * 34}" y1="372" x2="${270 + i * 34}" y2="352"/>`).join('')}</g>
  <rect x="0" y="520" width="800" height="80" fill="#0b0f0c"/>`);
}
function sanctuary() {
  const posts = Array.from({ length: 30 }, (_, i) => { const a = (i / 30) * Math.PI * 2, x = 470 + Math.cos(a) * 210, y = 430 + Math.sin(a) * 55; return { x, y, f: Math.sin(a) }; }).sort((a, b) => a.y - b.y);
  const sun = Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2; return `<path d="M${200 + Math.cos(a) * 30} ${440 + Math.sin(a) * 12} L${200 + Math.cos(a) * 92} ${440 + Math.sin(a) * 34} L${200 + Math.cos(a + 0.31) * 92} ${440 + Math.sin(a + 0.31) * 34} Z" fill="#a59a86" stroke="#7d735f"/>`; }).join('');
  return svg(F, `<rect width="800" height="600" fill="url(#pg-glow)" opacity=".7"/>${stars(70, 21, 240)}
  ${ridge(330, 90, 4, '#101712')}<rect x="0" y="390" width="800" height="210" fill="#0c120e"/>
  <ellipse cx="470" cy="430" rx="230" ry="66" fill="#1a231c"/>
  ${posts.map((p) => `<rect x="${(p.x - 6).toFixed(0)}" y="${(p.y - 58 - p.f * 6).toFixed(0)}" width="12" height="${(58 + p.f * 6).toFixed(0)}" rx="2" fill="${p.f < 0 ? '#9d927d' : '#d9cfbc'}"/>`).join('')}
  <ellipse cx="200" cy="440" rx="100" ry="38" fill="#cfc4b0"/>${sun}<ellipse cx="200" cy="440" rx="30" ry="12" fill="#e9e1d3"/>
  <circle cx="610" cy="110" r="5" fill="${G}"/><circle cx="610" cy="110" r="20" fill="${G}" opacity=".15"/>`);
}
function bridge() {
  const piers = Array.from({ length: 10 }, (_, i) => { const x = 20 + i * 82; return `<path d="M${x + 12} 330 q 35 -52 70 0" fill="none" stroke="${G}" stroke-width="4"/><path d="M${x + 12} 330 q 35 -38 70 0" fill="none" stroke="${B}" stroke-width="2"/><rect x="${x + 72}" y="326" width="22" height="170" fill="#8a8170"/><rect x="${x + 68}" y="322" width="30" height="10" fill="#a59a86"/>`; }).join('');
  return svg('url(#pg-sky)', `<rect width="800" height="600" fill="url(#pg-glow)"/>${stars(40, 31, 200)}
  ${ridge(300, 70, 13, '#16130f')}<rect x="0" y="440" width="800" height="160" fill="#0f0d0b"/>
  <g opacity=".35">${Array.from({ length: 14 }, (_, i) => `<path d="M${i * 60} ${470 + (i % 3) * 30} h40" stroke="${G}" stroke-width="2"/>`).join('')}</g>
  ${piers}<rect x="10" y="300" width="780" height="14" fill="#6b4a2c"/><g stroke="#6b4a2c" stroke-width="2">${Array.from({ length: 40 }, (_, i) => `<line x1="${14 + i * 20}" y1="300" x2="${14 + i * 20}" y2="286"/>`).join('')}</g><rect x="10" y="284" width="780" height="4" fill="#6b4a2c"/>`);
}
function column() {
  const band = Array.from({ length: 13 }, (_, i) => `<path d="M340 ${530 - i * 34} L 460 ${508 - i * 34}" stroke="${B}" stroke-width="2"/><g fill="#a59a86">${Array.from({ length: 5 }, (_, k) => `<rect x="${348 + k * 22}" y="${514 - i * 34 - k * 4}" width="7" height="12" rx="2"/>`).join('')}</g>`).join('');
  return svg('#2a2620', `<rect width="800" height="600" fill="${M}" opacity=".06"/><rect width="800" height="600" fill="url(#pg-glow)"/>
  <rect x="300" y="530" width="200" height="60" fill="#cfc4b0"/><rect x="320" y="520" width="160" height="16" fill="#bfb39e"/>
  <rect x="340" y="90" width="120" height="432" fill="url(#pg-marble)"/>${band}
  <rect x="326" y="74" width="148" height="20" fill="#cfc4b0"/><rect x="384" y="30" width="32" height="46" rx="10" fill="url(#pg-bronze)"/>
  <rect x="40" y="250" width="190" height="90" fill="#cfc4b0" opacity=".5"/><rect x="570" y="250" width="190" height="90" fill="#cfc4b0" opacity=".5"/>`);
}
function trophy() {
  const metopes = Array.from({ length: 9 }, (_, i) => `<rect x="${222 + i * 40}" y="392" width="34" height="34" fill="#d9cfbc" stroke="#8a8170"/><circle cx="${239 + i * 40}" cy="409" r="8" fill="#a59a86"/>`).join('');
  return svg('url(#pg-sky)', `${stars(70, 41, 260)}<rect width="800" height="600" fill="url(#pg-glow)"/>
  ${ridge(470, 40, 17, '#141a15')}
  <path d="M200 470 L 600 470 L 590 380 L 210 380 Z" fill="url(#pg-marble)"/>${metopes}
  <path d="M205 382 L 400 300 L 595 382 Z" fill="#8a8170"/><g stroke="#6d665a" stroke-width="2">${Array.from({ length: 8 }, (_, i) => `<path d="M${230 + i * 48} 378 L 400 304"/>`).join('')}</g>
  <rect x="370" y="250" width="60" height="56" fill="#bfb39e"/><rect x="390" y="130" width="20" height="124" fill="url(#pg-bronze)"/>
  <path d="M360 160 L 440 160 L 432 210 L 368 210 Z" fill="url(#pg-bronze)" stroke="${G}"/><circle cx="400" cy="140" r="18" fill="url(#pg-bronze)" stroke="${G}"/>
  <path d="M368 190 L 330 230 M432 190 L 470 230" stroke="${G}" stroke-width="5"/><rect x="0" y="470" width="800" height="130" fill="#0b0f0c"/>`);
}
function legion() {
  const row = (y, s, c) => Array.from({ length: 8 }, (_, i) => `<rect x="${60 + i * 88}" y="${y}" width="${80 * s}" height="${140 * s}" rx="10" fill="${c}" stroke="${G}" stroke-width="3"/><circle cx="${60 + i * 88 + 40 * s}" cy="${y + 70 * s}" r="${12 * s}" fill="${G}"/><path d="M${60 + i * 88 + 10} ${y + 70 * s} h${60 * s}" stroke="${G}" stroke-width="2" opacity=".6"/>`).join('');
  return svg('#1a0b06', `<rect width="800" height="600" fill="url(#pg-ember)"/>${ridge(300, 80, 23, '#2a160e')}
  <g opacity=".5" fill="${E}">${Array.from({ length: 26 }, (_, i) => `<circle cx="${(i * 131) % 800}" cy="${60 + (i * 71) % 220}" r="${1 + (i % 3)}"/>`).join('')}</g>
  ${row(270, 1, '#5e1a10')}${row(330, 1, '#7b1e12')}
  <rect x="380" y="90" width="8" height="190" fill="#6b4a2c"/><path d="M360 100 L 408 100 L 400 70 Z" fill="url(#pg-gold)"/><circle cx="384" cy="130" r="22" fill="none" stroke="${G}" stroke-width="5"/>`);
}
function falx() {
  return svg(N, `<rect width="800" height="600" fill="url(#pg-glow)"/><rect width="800" height="600" fill="url(#pg-ember)" opacity=".5"/>
  <g transform="rotate(-28 400 300)"><rect x="392" y="300" width="16" height="240" rx="5" fill="#6b4a2c"/><path d="M400 300 C 400 200, 450 110, 560 90 C 500 130, 430 200, 418 300 Z" fill="#c9cdd1" stroke="${M}" stroke-width="2"/></g>
  <g transform="rotate(28 400 300)"><rect x="392" y="300" width="16" height="240" rx="5" fill="#6b4a2c"/><path d="M400 300 C 400 200, 350 110, 240 90 C 300 130, 370 200, 382 300 Z" fill="#c9cdd1" stroke="${M}" stroke-width="2"/></g>
  <ellipse cx="400" cy="420" rx="120" ry="150" fill="#3c2a1a" stroke="${G}" stroke-width="3" opacity=".9"/><circle cx="400" cy="420" r="18" fill="${G}"/>
  <g fill="none" stroke="${G}" stroke-width="2" opacity=".6"><path d="${spiralPath(355, 380, 26, 2.2)}"/><path d="${spiralPath(445, 380, 26, 2.2, -1)}"/></g>`);
}
function draco() {
  return svg(N, `<rect width="800" height="600" fill="url(#pg-glow)"/>
  <path d="M300 300 C 220 330, 160 300, 90 360 C 60 390, 40 430, 20 470 L 60 470 C 90 420, 140 380, 210 370 C 250 365, 290 350, 310 330 Z" fill="#7b1e12" stroke="${G}" stroke-width="1.5"/>
  <path d="M300 250 C 330 200, 420 190, 480 215 L 560 240 C 600 250, 620 265, 615 285 L 540 300 L 600 330 C 560 350, 500 345, 460 330 C 420 350, 360 350, 310 330 Z" fill="url(#pg-bronze)" stroke="${G}" stroke-width="2"/>
  <path d="M360 215 L 380 160 L 410 210 Z" fill="url(#pg-bronze)" stroke="${G}" stroke-width="1.5"/><circle cx="470" cy="245" r="6" fill="${E}"/>
  <path d="M540 300 l12 12 l8 -14 l10 14 l10 -12" fill="none" stroke="${M}" stroke-width="2"/><rect x="318" y="330" width="10" height="260" fill="#6b4a2c"/>`);
}
function village() {
  const houses = Array.from({ length: 6 }, (_, i) => { const x = 90 + i * 110, y = 400 - (i % 3) * 40; return `<rect x="${x}" y="${y}" width="70" height="46" fill="#6b4a2c"/><path d="M${x - 10} ${y} L${x + 35} ${y - 42} L${x + 80} ${y} Z" fill="#8a6a3a"/><rect x="${x + 28}" y="${y + 18}" width="14" height="28" fill="#2a1d12"/><path d="M${x + 50} ${y - 30} c 10 -30, -10 -40, 6 -70" fill="none" stroke="${M}" stroke-width="3" opacity=".25"/>`; }).join('');
  return svg('#1f1a12', `<rect width="800" height="600" fill="${G}" opacity=".12"/><circle cx="660" cy="120" r="56" fill="${G}" opacity=".7"/>
  ${ridge(300, 100, 29, '#2a3a2c')}${ridge(380, 50, 33, '#1e2a20')}
  <path d="M0 470 L 800 430 L 800 600 L 0 600 Z" fill="#141c16"/>${houses}
  <g stroke="#c8a85a" stroke-width="2" opacity=".6">${Array.from({ length: 30 }, (_, i) => `<path d="M${20 + i * 26} 560 l4 -22 M${26 + i * 26} 560 l-3 -18"/>`).join('')}</g>`);
}
function bracelet() {
  const coil = (cx, cy, s) => `<g transform="translate(${cx} ${cy}) scale(${s})"><ellipse cx="0" cy="0" rx="120" ry="60" fill="none" stroke="url(#pg-gold)" stroke-width="16"/><ellipse cx="0" cy="-16" rx="120" ry="60" fill="none" stroke="url(#pg-gold)" stroke-width="16"/><ellipse cx="0" cy="-32" rx="120" ry="60" fill="none" stroke="url(#pg-gold)" stroke-width="16"/>
  <path d="M110 -40 C 170 -60, 190 -10, 150 10 C 130 20, 120 0, 135 -10" fill="none" stroke="url(#pg-gold)" stroke-width="10"/><path d="M-110 -40 C -170 -60, -190 -10, -150 10 C -130 20, -120 0, -135 -10" fill="none" stroke="url(#pg-gold)" stroke-width="10"/>
  <circle cx="160" cy="-30" r="10" fill="${G}"/><circle cx="-160" cy="-30" r="10" fill="${G}"/></g>`;
  return svg(N, `<rect width="800" height="600" fill="url(#pg-glow)"/><ellipse cx="400" cy="470" rx="260" ry="30" fill="#000" opacity=".5"/>${coil(400, 360, 1.3)}`);
}
function scroll() {
  const lines = Array.from({ length: 11 }, (_, i) => `<path d="M260 ${190 + i * 24} h${240 + ((i * 37) % 60)}" stroke="#6e4519" stroke-width="3" opacity=".55" stroke-linecap="round"/>`).join('');
  return svg('#1b1610', `<rect width="800" height="600" fill="url(#pg-glow)"/>
  <rect x="230" y="150" width="340" height="320" fill="#e6d9bd"/><path d="M230 150 h340 v320 h-340 z" fill="none" stroke="#c8b48a"/>${lines}
  <rect x="200" y="132" width="30" height="356" rx="15" fill="url(#pg-bronze)"/><rect x="570" y="132" width="30" height="356" rx="15" fill="url(#pg-bronze)"/>
  <circle cx="215" cy="126" r="12" fill="${G}"/><circle cx="215" cy="494" r="12" fill="${G}"/><circle cx="585" cy="126" r="12" fill="${G}"/><circle cx="585" cy="494" r="12" fill="${G}"/>`);
}
function mine() {
  const gal = Array.from({ length: 5 }, (_, i) => { const x = 150 + i * 120, y = 340 + (i % 2) * 70; return `<path d="M${x} ${y + 60} L${x + 10} ${y} L${x + 50} ${y} L${x + 60} ${y + 60} Z" fill="#0b0907" stroke="${G}" stroke-width="2" opacity=".9"/><circle cx="${x + 30}" cy="${y + 30}" r="4" fill="${E}" opacity=".8"/>`; }).join('');
  return svg('#1e1a14', `<rect width="800" height="600" fill="url(#pg-glow)" opacity=".5"/>${ridge(200, 120, 37, '#4a3a28')}${ridge(280, 60, 41, '#3a2e20')}
  <rect x="0" y="300" width="800" height="300" fill="#2e251a"/>
  <g stroke="#4a3a28" stroke-width="2">${Array.from({ length: 12 }, (_, i) => `<path d="M0 ${320 + i * 24} Q 400 ${300 + i * 26} 800 ${330 + i * 24}" fill="none"/>`).join('')}</g>${gal}
  <g fill="url(#pg-gold)">${Array.from({ length: 16 }, (_, i) => `<circle cx="${100 + (i * 173) % 620}" cy="${330 + (i * 89) % 230}" r="${2 + (i % 3)}"/>`).join('')}</g>`);
}
function river() {
  return svg('#2a1f14', `<rect width="800" height="600" fill="${G}" opacity=".14"/><rect width="800" height="600" fill="url(#pg-glow)"/>
  ${ridge(200, 80, 43, '#3a3020')}<rect x="0" y="250" width="800" height="350" fill="#2e2618"/>
  <path d="M0 360 C 200 330, 300 400, 500 370 C 650 350, 720 390, 800 380 L 800 450 C 700 460, 620 420, 480 440 C 300 470, 180 400, 0 430 Z" fill="#3c4f4a"/>
  <g fill="none" stroke="${M}" stroke-width="3" stroke-linecap="round">${[200, 400, 600].map((x) => `<path d="M${x} 250 L${x} 520"/><path d="M${x - 14} 500 L${x} 522 L${x + 14} 500"/>`).join('')}</g>
  <g stroke="${G}" stroke-width="1.5" opacity=".5">${Array.from({ length: 12 }, (_, i) => `<path d="M${30 + i * 66} ${398 + (i % 3) * 8} h30"/>`).join('')}</g>`);
}
function helmet() {
  return svg(N, `<rect width="800" height="600" fill="url(#pg-glow)"/><ellipse cx="400" cy="510" rx="200" ry="24" fill="#000" opacity=".5"/>
  <path d="M260 470 L 270 260 C 280 150, 520 150, 530 260 L 540 470 Z" fill="url(#pg-gold)" stroke="#fbe3a0" stroke-width="2"/>
  <path d="M290 260 C 320 230, 360 230, 380 262 M420 262 C 440 230, 480 230, 510 260" fill="none" stroke="#7a4e17" stroke-width="5"/>
  <g fill="#7a4e17"><circle cx="335" cy="285" r="22"/><circle cx="465" cy="285" r="22"/></g><g fill="#fbe3a0"><circle cx="335" cy="285" r="9"/><circle cx="465" cy="285" r="9"/></g>
  <g stroke="#7a4e17" stroke-width="3" fill="none" opacity=".8">${Array.from({ length: 6 }, (_, i) => `<path d="M${286 + i * 46} 360 l18 26 l18 -26"/>`).join('')}<path d="M276 420 H 524"/><path d="M280 440 H 520"/></g>`);
}
function timeline() {
  const r = 230; const yrs = ['−82', '87', '101', '105', '106', '113', '271'];
  const dots = yrs.map((y, i) => { const a = Math.PI * (1.1 + i * 0.13); return `<circle cx="${400 + Math.cos(a) * r}" cy="${520 + Math.sin(a) * r}" r="10" fill="${i === 4 ? E : G}"/><text x="${400 + Math.cos(a) * (r + 40)}" y="${528 + Math.sin(a) * (r + 40)}" fill="${M}" font-size="24" text-anchor="middle" font-family="Georgia, serif">${y}</text>`; }).join('');
  return svg(N, `<rect width="800" height="600" fill="url(#pg-glow)"/><circle cx="400" cy="520" r="${r}" fill="none" stroke="${B}" stroke-width="3" stroke-dasharray="3 8"/>${dots}
  <path d="${spiralPath(400, 520, 120, 3.2)}" fill="none" stroke="${G}" stroke-width="2" opacity=".7"/>`);
}
function letters() {
  return svg('#1b1610', `<rect width="800" height="600" fill="url(#pg-glow)"/>
  <text x="400" y="380" fill="url(#pg-gold)" font-size="300" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic">A–Z</text>
  <path d="M120 450 H 680" stroke="${B}" stroke-width="2"/><path d="M160 470 H 640" stroke="${B}" stroke-width="1" opacity=".5"/>`);
}
function people() {
  return svg(F, `<rect width="800" height="600" fill="url(#pg-glow)"/>${Array.from({ length: 5 }, (_, i) => { const x = 120 + i * 140, s = i === 2 ? 1.2 : 0.9; return `<g transform="translate(${x} ${i === 2 ? 300 : 330}) scale(${s})"><circle cx="0" cy="-60" r="42" fill="${i % 2 ? '#a59a86' : 'url(#pg-bronze)'}"/><path d="M-70 120 C -70 20, 70 20, 70 120 Z" fill="${i % 2 ? '#a59a86' : 'url(#pg-bronze)'}"/></g>`; }).join('')}
  <rect x="0" y="480" width="800" height="120" fill="#0e130f"/>`);
}
function mapArt(dawn = false) {
  const P = (pts) => pts.map(([lo, la], i) => { const [x, y] = project(lo, la); return `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`; }).join(' ');
  const pins = ['regia', 'ulpia', 'apulum', 'napoca', 'porolissum', 'drobeta', 'romula', 'potaissa', 'adamclisi'].map((k) => { const [x, y] = project(...PLACES[k].ll); return `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="7" fill="${k === 'regia' ? E : M}" stroke="${N}" stroke-width="2"/>`; }).join('');
  return svg(dawn ? '#2a1f14' : '#120f0c', `${dawn ? `<rect width="800" height="600" fill="${G}" opacity=".14"/>` : ''}
  <path d="${P(PROVINCE)} Z" fill="${B}" opacity=".28" stroke="${G}" stroke-width="2"/>
  <path d="${P(CARPATHIANS)}" fill="none" stroke="#5f5242" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" opacity=".6"/>
  <path d="${P(DANUBE)}" fill="none" stroke="${G}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="${P(COAST)}" fill="none" stroke="#6d8a8a" stroke-width="3"/>${pins}`);
}

const ART = {
  king: () => coin('king'), emperor: () => coin('emperor'), duel: twoCoins, fortress, sanctuary, bridge, column, trophy, legion, falx, draco,
  village, bracelet, scroll, mine, river, helmet, timeline, letters, people, map: () => mapArt(false), mapDawn: () => mapArt(true),
};
export const art = (k) => (ART[k] || ART.draco)();
export const artKeys = Object.keys(ART);
