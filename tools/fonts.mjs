// Embeds the needed woff2 subsets (latin + latin-ext) as base64 into css/fonts.css
import fs from 'node:fs';
import path from 'node:path';
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, '$1')), '..');
const fam = [
  ['Cormorant Garamond', 'cormorant-garamond', 500, 'normal'],
  ['Cormorant Garamond', 'cormorant-garamond', 500, 'italic'],
  ['Source Sans 3', 'source-sans-3', 400, 'normal'],
  ['Source Sans 3', 'source-sans-3', 600, 'normal'],
  ['Source Sans 3', 'source-sans-3', 400, 'italic'],
];
const ranges = {
  latin: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD',
  'latin-ext': 'U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF',
};
let css = '/* Embedded fonts (SIL Open Font License): Cormorant Garamond, Source Sans 3 — via @fontsource */\n';
for (const [name, dir, w, st] of fam) {
  for (const sub of ['latin-ext', 'latin']) {
    const f = path.join(root, 'node_modules/@fontsource', dir, 'files', `${dir}-${sub}-${w}-${st}.woff2`);
    const b64 = fs.readFileSync(f).toString('base64');
    css += `@font-face{font-family:'${name}';font-style:${st};font-weight:${w};font-display:swap;src:url(data:font/woff2;base64,${b64}) format('woff2');unicode-range:${ranges[sub]};}\n`;
  }
}
fs.writeFileSync(path.join(root, 'css/fonts.css'), css);
console.log('fonts.css', (css.length / 1024).toFixed(0), 'KB');
