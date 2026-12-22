// Screenshots of the opening and story over file://. Usage: node tools/shot.mjs <outdir> [WxH,WxH…] [selectors…|top]  (add --reduced for reduced motion)
import puppeteer from 'puppeteer-core'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
const a = process.argv.slice(2), red = a.includes('--reduced'), [out, sizes = '1440x900', ...sel] = a.filter((x) => !x.startsWith('--'));
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
await Promise.all(sizes.split(',').map(async (z) => {
  const [width, height] = z.split('x').map(Number), p = await b.newPage(); p.on('pageerror', (e) => console.log(z, 'ERR', e.message)); p.on('console', (m) => { if (m.type() !== 'log') console.log(z, m.type(), m.text()); });
  await p.setViewport({ width, height, deviceScaleFactor: width < 800 ? 2 : 1, hasTouch: width < 800, isMobile: width < 800 }); if (red) await p.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  await p.goto(pathToFileURL(path.resolve('index.html')).href); await new Promise((r) => setTimeout(r, 4500));
  for (const s of sel.length ? sel : ['top']) { if (s !== 'top') { await p.evaluate((q) => document.querySelector(q).scrollIntoView({ behavior: 'instant', block: 'start' }), s); await new Promise((r) => setTimeout(r, 1800)); } await p.screenshot({ path: path.join(out, `s${width}-${s.replace(/\W/g, '')}${red ? '-red' : ''}.png`) }); }
  console.log(z, 'overflow', await p.evaluate(() => document.documentElement.scrollWidth - innerWidth));
}));
await b.close();
