// The opening on one foreground page: time until lit, frame cost, contrast of the text over the real pixels. Usage: node tools/light.mjs <outdir>
import puppeteer from 'puppeteer-core'; import path from 'node:path'; import { pathToFileURL } from 'node:url'; import { PNG } from 'pngjs';
const out = process.argv[2] || '.', wait = (t) => new Promise((r) => setTimeout(r, t));
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
for (const [width, height] of [[1440, 900], [390, 844], [1910, 930]]) {
  const p = await b.newPage(); await p.setViewport({ width, height }); const t0 = Date.now(); await p.goto(pathToFileURL(path.resolve('index.html')).href); await p.waitForSelector('html.is-lit', { timeout: 15000 }); const lit = Date.now() - t0; await wait(3000);
  await p.screenshot({ path: path.join(out, `light${width}.png`) });
  const fps = await p.evaluate(() => new Promise((ok) => { const h = document.querySelector('.hero'); let n = 0, t0 = performance.now(); (function f(t) { h.dispatchEvent(new PointerEvent('pointermove', { clientX: innerWidth * (0.5 + 0.4 * Math.sin(n / 9)), clientY: 300, bubbles: true })); n++; if (t - t0 < 1200) requestAnimationFrame(f); else ok(Math.round(n / ((t - t0) / 1000))); })(t0); }));
  // brightest torch position for the text: directly above it
  const rs = await p.evaluate(() => { const h = document.querySelector('.hero__lead').getBoundingClientRect(), k = document.querySelector('.hero__hint').getBoundingClientRect(); document.querySelector('.hero').dispatchEvent(new PointerEvent('pointermove', { clientX: h.left + h.width / 2, clientY: h.top - 40, bubbles: true })); document.head.insertAdjacentHTML('beforeend', '<style>.hero__lead,.hero__hint{color:transparent!important}</style>'); return [h, k].map((r) => ({ x: r.x, y: r.y, width: r.width, height: r.height })); });
  await wait(1500); const L = (c) => { const f = (v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); }, res = [];
  for (const [i, col] of [[0, [242, 236, 226]], [1, [207, 196, 178]]]) { const g = PNG.sync.read(Buffer.from(await p.screenshot({ clip: rs[i] }))); const a = []; for (let k = 0; k < g.data.length; k += 4) a.push(L([g.data[k], g.data[k + 1], g.data[k + 2]])); a.sort((x, y) => x - y); res.push(+((L(col) + 0.05) / (a[Math.floor(a.length * 0.99)] + 0.05)).toFixed(2)); }
  console.log(`${width}: lit after ${lit} ms, ${fps} fps while moving, worst text contrast lead ${res[0]} hint ${res[1]}`, res.every((c) => c >= 4.5) ? 'PASS' : 'FAIL'); await p.close();
}
await b.close();
