// Pictures for the encyclopedia: SVG maps, plus the baked stone reliefs. Palette "Bronz, piatră și foc".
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

function mapArt(dawn = false) {
  const P = (pts) => pts.map(([lo, la], i) => { const [x, y] = project(lo, la); return `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`; }).join(' ');
  const pins = ['regia', 'ulpia', 'apulum', 'napoca', 'porolissum', 'drobeta', 'romula', 'potaissa', 'adamclisi'].map((k) => { const [x, y] = project(...PLACES[k].ll); return `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="7" fill="${k === 'regia' ? E : M}" stroke="${N}" stroke-width="2"/>`; }).join('');
  return svg(dawn ? '#2a1f14' : '#120f0c', `${dawn ? `<rect width="800" height="600" fill="${G}" opacity=".14"/>` : ''}
  <path d="${P(PROVINCE)} Z" fill="${B}" opacity=".28" stroke="${G}" stroke-width="2"/>
  <path d="${P(CARPATHIANS)}" fill="none" stroke="#5f5242" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" opacity=".6"/>
  <path d="${P(DANUBE)}" fill="none" stroke="${G}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="${P(COAST)}" fill="none" stroke="#6d8a8a" stroke-width="3"/>${pins}`);
}

const ART = { map: () => mapArt(false), mapDawn: () => mapArt(true) };
// Everything else is a baked stone relief (tools/relief/bake.mjs → assets/art).
export const picture = (k, base = '../assets/art/') => (ART[k] ? ART[k]() : `<img src="${base}${k}.webp" width="960" height="720" alt="" loading="lazy" decoding="async">`);
