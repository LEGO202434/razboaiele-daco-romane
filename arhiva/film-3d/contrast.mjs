// WCAG contrast of film captions against the real rendered pixels behind them (file://, Edge).
import puppeteer from 'puppeteer-core';
import { PNG } from 'pngjs';
const vp = { width: +(process.argv[2] || 1440), height: +(process.argv[3] || 900) };
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', headless: 'new', args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
const page = await browser.newPage();
await page.setViewport(vp);
await page.goto('file:///E:/claude/razboaiele-daco-romane/index.html');
await page.waitForFunction(() => window.film && window.film.seek, { timeout: 90000 });
await page.addStyleTag({ content: 'html.probe [data-probe], html.probe [data-probe] * { color: transparent !important; text-shadow: none !important; -webkit-text-fill-color: transparent !important; } html.probe .labels__svg { visibility: hidden; } html.probe .pin::before { display: none; }' });
const lin = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
const L = (r, g, b) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
const ratio = (a, b) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
const points = (process.argv[4] || '0.03,0.13,0.21,0.25,0.29,0.33,0.37,0.45,0.49,0.57,0.6,0.66,0.7,0.79,0.82,0.87,0.93,0.97').split(',').map(Number);
const rows = [];
for (const p of points) {
  await page.evaluate((p) => film.seek(p), p); await new Promise((r) => setTimeout(r, 2600));
  const els = await page.evaluate(() => {
    const pick = [...document.querySelectorAll('.cap.is-on .cap__title, .cap.is-on .beat.is-on p:not(.tag), .cap.is-on .beat.is-on h3, .cap.is-on .fz.is-on h3, .cap.is-on .fz.is-on p, .labels.is-on .lbl p, .labels.is-on .lbl h3, .pin')];
    return pick.filter((e) => { const s = getComputedStyle(e); const r = e.getBoundingClientRect(); return r.width > 4 && r.height > 4 && parseFloat(getComputedStyle(e.closest('.pin') || e).opacity) > 0.6 && s.visibility !== 'hidden' && r.bottom > 0 && r.top < innerHeight; }).map((e, i) => {
      e.dataset.probe = i;
      const r = e.getBoundingClientRect(); const c = getComputedStyle(e).color.match(/[\d.]+/g).map(Number);
      return { i, cls: e.className.trim() || e.tagName, text: e.textContent.trim().slice(0, 30), x: r.left, y: r.top, w: r.width, h: r.height, c, big: parseFloat(getComputedStyle(e).fontSize) >= 24 };
    });
  });
  await page.evaluate(() => document.documentElement.classList.add('probe'));
  const png = PNG.sync.read(Buffer.from(await page.screenshot({ type: 'png' })));
  await page.evaluate(() => { document.documentElement.classList.remove('probe'); document.querySelectorAll('[data-probe]').forEach((e) => delete e.dataset.probe); });
  for (const e of els) {
    const lt = L(...e.c.slice(0, 3)); const vals = [];
    const ix = /pin/.test(e.cls) ? e.h / 2 : 0, iy = /pin/.test(e.cls) ? 2 : 0;
    for (let y = Math.max(0, Math.floor(e.y + iy)); y < Math.min(png.height, e.y + e.h - iy); y += 2) for (let x = Math.max(0, Math.floor(e.x + ix)); x < Math.min(png.width, e.x + e.w - ix); x += 2) { const k = (y * png.width + x) * 4; vals.push(L(png.data[k], png.data[k + 1], png.data[k + 2])); }
    if (!vals.length) continue;
    vals.sort((a, b) => a - b);
    const worst = lt > 0.4 ? vals[Math.floor(vals.length * 0.92)] : vals[Math.floor(vals.length * 0.08)];
    const r = ratio(lt, worst), need = e.big ? 3 : 4.5;
    rows.push({ p, r, need, t: e.text, cls: e.cls });
  }
}
await browser.close();
const fails = rows.filter((r) => r.r < r.need);
console.log(`${vp.width}x${vp.height}: ${rows.length} text blocks checked, ${fails.length} below AA`);
for (const f of fails) console.log(`  p=${f.p}  ${f.r.toFixed(2)} < ${f.need}  [${f.cls}] ${f.t}`);
const min = rows.reduce((m, r) => Math.min(m, r.r / r.need), 9);
console.log('lowest ratio/required:', min.toFixed(2));
