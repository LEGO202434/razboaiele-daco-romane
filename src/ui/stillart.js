// Designed still illustrations (SVG) used when WebGL is unavailable. Original artwork.
const G = '#E0B252', B = '#A8733A', M = '#E9E1D3', E = '#E2541B', F = '#18211B', N = '#0B0A09';

const wrap = (bg, inner, defs = '') => `<svg viewBox="0 0 800 600" role="img" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs><radialGradient id="glow" cx="55%" cy="45%" r="60%"><stop offset="0" stop-color="${G}" stop-opacity=".28"/><stop offset="1" stop-color="${G}" stop-opacity="0"/></radialGradient>
<linearGradient id="bronze" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f0c97a"/><stop offset=".45" stop-color="${B}"/><stop offset="1" stop-color="#4a2f16"/></linearGradient>${defs}</defs>
<rect width="800" height="600" fill="${bg}"/>${inner}</svg>`;

function draco() {
  return wrap(N, `<rect width="800" height="600" fill="url(#glow)"/>
  <path d="M300 300 C 220 330, 160 300, 90 360 C 60 390, 40 430, 20 470 L 60 470 C 90 420, 140 380, 210 370 C 250 365, 290 350, 310 330 Z" fill="#7b1e12" stroke="${G}" stroke-width="1.5"/>
  <path d="M300 250 C 330 200, 420 190, 480 215 L 560 240 C 600 250, 620 265, 615 285 L 540 300 L 600 330 C 560 350, 500 345, 460 330 C 420 350, 360 350, 310 330 Z" fill="url(#bronze)" stroke="${G}" stroke-width="2"/>
  <path d="M360 215 L 380 160 L 410 210 Z" fill="url(#bronze)" stroke="${G}" stroke-width="1.5"/>
  <circle cx="470" cy="245" r="6" fill="${E}"/>
  <path d="M540 300 l12 12 l8 -14 l10 14 l10 -12" fill="none" stroke="${M}" stroke-width="2"/>
  <rect x="318" y="330" width="10" height="260" fill="#6b4a2c"/>
  <path d="M290 260 a 40 50 0 0 0 0 80" fill="none" stroke="${G}" stroke-width="3"/>`);
}
function mountains() {
  return wrap(F, `<rect width="800" height="600" fill="url(#glow)" opacity=".5"/>
  <path d="M0 380 L120 250 L200 320 L330 180 L450 300 L560 210 L690 320 L800 260 L800 600 L0 600 Z" fill="#101712"/>
  <path d="M0 450 L150 360 L300 420 L420 350 L560 430 L700 370 L800 420 L800 600 L0 600 Z" fill="#0c120e"/>
  <g fill="${M}" opacity=".85">${Array.from({ length: 13 }, (_, i) => `<rect x="${200 + i * 32}" y="470" width="14" height="34" rx="3"/>`).join('')}</g>
  <ellipse cx="560" cy="540" rx="150" ry="28" fill="none" stroke="${M}" stroke-width="3" stroke-dasharray="6 7" opacity=".7"/>
  <rect x="0" y="400" width="800" height="70" fill="${M}" opacity=".06"/>`);
}
function coin() {
  return wrap(M, `<ellipse cx="400" cy="520" rx="170" ry="22" fill="#000" opacity=".12"/>
  <circle cx="400" cy="290" r="190" fill="url(#bronze)"/><circle cx="400" cy="290" r="172" fill="none" stroke="#f3d48a" stroke-width="3" stroke-dasharray="2 7"/>
  <path d="M330 380 C 320 320, 340 250, 400 225 C 440 210, 470 235, 465 270 L 480 300 L 462 305 C 470 330, 455 350, 430 352 L 425 385 Z" fill="#c89442" stroke="#f3d48a" stroke-width="2"/>
  <path d="M360 230 q 20 -30 60 -25" fill="none" stroke="#5a8a3a" stroke-width="0"/>`, '');
}
function map(dawn) {
  const bg = dawn ? '#3a2a16' : '#120f0c';
  return wrap(bg, `${dawn ? `<rect width="800" height="600" fill="${G}" opacity=".18"/>` : ''}
  <path d="M120 120 C 260 80, 380 120, 470 150 C 560 180, 600 250, 610 330 C 560 300, 470 300, 400 330 C 320 350, 250 330, 200 300 C 150 270, 120 200, 120 120 Z" fill="${dawn ? G : B}" opacity="${dawn ? 0.35 : 0.25}" stroke="${G}" stroke-width="1.5" ${dawn ? '' : 'stroke-dasharray="4 6"'}/>
  <path d="M40 330 C 140 350, 200 380, 260 420 C 330 470, 450 470, 560 455 C 630 445, 660 400, 690 380 C 720 360, 740 380, 770 380" fill="none" stroke="${G}" stroke-width="5"/>
  ${dawn ? '' : `<path d="M150 380 C 200 330, 230 300, 300 270" fill="none" stroke="${M}" stroke-width="3" stroke-dasharray="10 8"/><path d="M640 300 C 650 360, 660 420, 670 470" fill="none" stroke="${E}" stroke-width="3" stroke-dasharray="10 8"/>`}
  <g fill="${M}">${[[300, 270], [270, 400], [670, 480], [330, 250]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6"/>`).join('')}</g>`);
}
function bridge() {
  const arches = Array.from({ length: 9 }, (_, i) => { const x = 40 + i * 82; return `<path d="M${x} 330 q 41 -60 82 0" fill="none" stroke="${G}" stroke-width="4"/><rect x="${x + 70}" y="330" width="24" height="120" fill="#6d665a"/>`; }).join('');
  return wrap('#1c1712', `<rect width="800" height="600" fill="url(#glow)"/><rect x="0" y="420" width="800" height="180" fill="#0f0d0b"/>${arches}<rect x="30" y="300" width="760" height="14" fill="#6b4a2c"/>`);
}
function shields() {
  const s = Array.from({ length: 7 }, (_, i) => `<rect x="${100 + i * 88}" y="330" width="80" height="140" rx="10" fill="#7b1e12" stroke="${G}" stroke-width="3"/><circle cx="${140 + i * 88}" cy="400" r="12" fill="${G}"/>`).join('');
  return wrap('#1a0b06', `<rect width="800" height="600" fill="${E}" opacity=".14"/><path d="M0 300 L 200 220 L 400 250 L 600 200 L 800 260 L 800 330 L 0 330 Z" fill="#2a160e"/><g fill="${M}" opacity=".5">${Array.from({ length: 30 }, (_, i) => `<circle cx="${(i * 97) % 800}" cy="${60 + (i * 53) % 240}" r="2"/>`).join('')}</g>${s}`);
}
function column() {
  const bands = Array.from({ length: 12 }, (_, i) => `<path d="M330 ${520 - i * 36} L 470 ${500 - i * 36}" stroke="${B}" stroke-width="2"/>`).join('');
  return wrap('#2a2620', `<rect width="800" height="600" fill="${M}" opacity=".08"/><rect x="290" y="520" width="220" height="60" fill="#cfc4b0"/><rect x="330" y="80" width="140" height="440" fill="#d9cfbc"/>${bands}<rect x="315" y="60" width="170" height="24" fill="#cfc4b0"/>
  <rect x="40" y="250" width="200" height="90" fill="#cfc4b0" opacity=".9"/><rect x="560" y="250" width="200" height="90" fill="#cfc4b0" opacity=".9"/>`);
}

export function stillArt(id) {
  switch (id) {
    case 'hero': case 'draco': return draco();
    case 'dacia': return mountains();
    case 'causes': return coin();
    case 'war1': return map(false);
    case 'bridge': return bridge();
    case 'war2': return shields();
    case 'column': return column();
    case 'after': return map(true);
    default: return '';
  }
}
