// Canvas drawing buffer must keep the same aspect as its on-screen box, at load and after resizes.
import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', headless: 'new' });
const p = await b.newPage();
const check = async (label) => { await new Promise((r) => setTimeout(r, 600)); const r = await p.evaluate(() => { const c = document.querySelector('.gl'); return { buf: c.width / c.height, box: c.clientWidth / c.clientHeight }; }); const ok = Math.abs(r.buf - r.box) < 0.01; console.log(ok ? 'PASS' : 'FAIL', label, r.buf.toFixed(3), r.box.toFixed(3)); return ok; };
await p.setViewport({ width: 1200, height: 900 });
await p.goto('file:///E:/claude/razboaiele-daco-romane/index.html');
await p.waitForFunction(() => window.film && window.film.seek, { timeout: 90000 });
let ok = await check('load 1200x900');
for (const [w, h] of [[1910, 930], [390, 844], [768, 1024], [2560, 1080]]) { await p.setViewport({ width: w, height: h }); ok = (await check(`resize ${w}x${h}`)) && ok; }
await b.close(); process.exit(ok ? 0 : 1);
