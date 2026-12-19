// Approximate geography (lon, lat) shared with the 3D maps, used for the SVG map pages.
export const DANUBE = [[19.6, 45.0], [20.45, 44.82], [21.2, 44.75], [21.6, 44.63], [22.05, 44.55], [22.5, 44.62], [22.66, 44.63], [22.85, 44.3], [22.93, 43.99], [23.6, 43.82], [24.5, 43.72], [25.37, 43.63], [25.97, 43.88], [26.64, 44.07], [27.33, 44.17], [28.03, 44.34], [28.0, 44.85], [27.97, 45.27], [28.2, 45.42], [28.8, 45.18], [29.3, 45.2], [29.65, 45.2]];
export const CARPATHIANS = [[21.5, 44.75], [22.1, 45.05], [22.7, 45.35], [23.5, 45.42], [24.5, 45.5], [25.4, 45.42], [26.1, 45.52], [26.55, 45.85], [26.35, 46.45], [25.95, 46.98], [25.5, 47.5], [25.0, 47.95], [24.3, 48.35], [23.3, 48.5]];
export const COAST = [[28.6, 43.0], [28.62, 43.5], [28.67, 44.0], [28.66, 44.4], [28.85, 44.75], [29.15, 44.95], [29.65, 45.05], [29.75, 45.35], [30.2, 45.9], [30.6, 46.4]];
export const PROVINCE = [[21.25, 44.78], [20.95, 45.35], [21.3, 46.05], [22.2, 46.75], [22.9, 47.25], [23.6, 47.4], [24.4, 47.2], [25.3, 46.85], [25.85, 46.25], [25.65, 45.75], [24.6, 45.55], [24.45, 45.0], [24.38, 44.4], [24.35, 43.76], [23.6, 43.82], [22.93, 43.99], [22.66, 44.63], [22.05, 44.55], [21.6, 44.63], [21.25, 44.78]];
export const MURES = [[25.6, 46.8], [25.0, 46.6], [24.4, 46.45], [23.9, 46.25], [23.55, 46.05], [23.1, 45.95], [22.5, 45.95], [21.9, 46.05], [21.3, 46.15], [20.3, 46.15]];
export const OLT = [[25.8, 46.5], [25.75, 46.0], [25.2, 45.85], [24.6, 45.8], [24.3, 45.5], [24.35, 45.0], [24.4, 44.5], [24.6, 43.8]];

// Places: [lon, lat] (approximate, rounded) + Romanian label + what it was
export const PLACES = {
  regia: { ll: [23.31, 45.62], name: 'Sarmizegetusa Regia', note: 'Capitala lui Decebal, în Munții Orăștiei.' },
  costesti: { ll: [23.25, 45.69], name: 'Costești', note: 'Două cetăți dacice: Cetățuie și Blidaru.' },
  piatra: { ll: [23.17, 45.66], name: 'Piatra Roșie', note: 'Cetate dacică pe un vârf de calcar.' },
  tapae: { ll: [22.66, 45.5], name: 'Tapae', note: 'Trecătoarea unde s-au dat bătălii în 88 și 101.' },
  drobeta: { ll: [22.66, 44.63], name: 'Drobeta', note: 'Capătul nordic al podului lui Apolodor.' },
  ulpia: { ll: [22.79, 45.51], name: 'Ulpia Traiana Sarmizegetusa', note: 'Prima colonie romană și capitala provinciei.' },
  apulum: { ll: [23.57, 46.07], name: 'Apulum', note: 'Tabăra Legiunii a XIII-a Gemina (azi Alba Iulia).' },
  potaissa: { ll: [23.76, 46.56], name: 'Potaissa', note: 'Tabăra Legiunii a V-a Macedonica (azi Turda).' },
  napoca: { ll: [23.6, 46.77], name: 'Napoca', note: 'Oraș roman, azi Cluj-Napoca.' },
  porolissum: { ll: [23.18, 47.18], name: 'Porolissum', note: 'Oraș și fortificație la granița de nord-vest.' },
  romula: { ll: [24.43, 44.12], name: 'Romula', note: 'Oraș roman în Oltenia (azi Reșca, Dobrosloveni).' },
  rosia: { ll: [23.13, 46.31], name: 'Alburnus Maior', note: 'Minele romane de aur (azi Roșia Montană).' },
  adamclisi: { ll: [27.95, 44.09], name: 'Tropaeum Traiani', note: 'Monumentul victoriei, ridicat în Dobrogea.' },
  viminacium: { ll: [21.21, 44.74], name: 'Viminacium', note: 'De aici armata romană a trecut Dunărea în 101.' },
};

// Simple equirectangular projection into an 800×600 box (centre ≈ 25°E, 45.5°N)
export function project(lon, lat) {
  const kx = 68.6, ky = 98;
  return [400 + (lon - 25.0) * kx, 300 - (lat - 45.5) * ky];
}
