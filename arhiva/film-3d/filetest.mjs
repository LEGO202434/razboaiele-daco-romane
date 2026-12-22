// Opens index.html over file:// in installed Edge, records console errors, screenshots a few film positions.
import puppeteer from 'puppeteer-core';
import path from 'node:path';
const out = process.argv[2] || '.';
const url = 'file:///E:/claude/razboaiele-daco-romane/index.html' + (process.argv[3] || '');
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', headless: 'new', args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--window-size=1440,900'] });
const page = await browser.newPage();
await page.setViewport({ width: +(process.env.VW || 1440), height: +(process.env.VH || 900), deviceScaleFactor: 1 });
const logs = [];
page.on('console', (m) => { if (['error', 'warning'].includes(m.type())) logs.push(m.type() + ': ' + m.text()); });
page.on('pageerror', (e) => logs.push('pageerror: ' + e.message));
const t0 = Date.now();
await page.goto(url);
await page.waitForFunction(() => (window.film && window.film.seek) || document.documentElement.classList.contains('is-stills'), { timeout: 90000 });
console.log('ready in', Date.now() - t0, 'ms; mode:', await page.evaluate(() => document.documentElement.className));
for (const p of (process.argv[4] || '0.01,0.5').split(',').map(Number)) {
  await page.evaluate((p) => window.film && window.film.seek(p), p);
  await new Promise((r) => setTimeout(r, 1500));
  await page.screenshot({ path: path.join(out, `file_${p}.png`) });
}
const fps = await page.evaluate(() => new Promise((res) => { let n = 0; const t = performance.now(); const f = () => { n++; if (performance.now() - t < 2000) requestAnimationFrame(f); else res(n / 2); }; requestAnimationFrame(f); }));
console.log('fps (headless, approx):', fps);
console.log('console errors/warnings:', logs.length ? '\n' + logs.join('\n') : 'none');
await browser.close();
