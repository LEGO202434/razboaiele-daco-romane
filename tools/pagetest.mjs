// Opens encyclopedia pages over file:// in Edge: console errors, broken internal links, overflow, screenshots.
// usage: node tools/pagetest.mjs <outdir> [slug,slug|all] [widths]
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
import path from 'node:path';
const root = 'E:/claude/razboaiele-daco-romane/';
const out = process.argv[2] || '.';
const slugs = (process.argv[3] || 'index').split(',');
const widths = (process.argv[4] || '1440').split(',').map(Number);
const all = slugs[0] === 'all' ? fs.readdirSync(root + 'pagini').filter((f) => f.endsWith('.html')).map((f) => f.slice(0, -5)) : slugs;
const shoot = !process.argv.includes('--noshot');
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new' });
const page = await browser.newPage();
const logs = [];
page.on('console', (m) => { if (['error', 'warning'].includes(m.type())) logs.push(m.type() + ': ' + m.text()); });
page.on('pageerror', (e) => logs.push('pageerror: ' + e.message));
let bad = 0;
for (const w of widths) {
  await page.setViewport({ width: w, height: w < 500 ? 844 : 900, deviceScaleFactor: 1 });
  for (const s of all) {
    logs.length = 0;
    await page.goto(`file:///${root}pagini/${s}.html`);
    await new Promise((r) => setTimeout(r, 300));
    await page.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += 500) { scrollTo({ top: y, behavior: 'instant' }); await new Promise((r) => setTimeout(r, 30)); } scrollTo({ top: 0, behavior: 'instant' }); await new Promise((r) => setTimeout(r, 1000)); });
    const r = await page.evaluate(() => {
      const links = [...document.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')).filter((h) => !/^(https?:|#|mailto:)/.test(h));
      const ids = [...document.querySelectorAll('a[href^="#"]')].map((a) => a.getAttribute('href').slice(1)).filter((id) => id && !document.getElementById(id));
      return { links, missingIds: ids, overflow: document.documentElement.scrollWidth - innerWidth, h1: document.querySelectorAll('h1').length, small: [...document.querySelectorAll('.prose p, .prose li')].filter((e) => parseFloat(getComputedStyle(e).fontSize) < 16).length };
    });
    const broken = r.links.map((h) => h.split('#')[0]).filter((h) => h && !fs.existsSync(path.resolve(root + 'pagini', h)));
    const issues = [];
    if (broken.length) issues.push('broken links: ' + [...new Set(broken)].join(', '));
    if (r.missingIds.length) issues.push('missing anchors: ' + r.missingIds.join(', '));
    if (r.overflow > 1) issues.push('horizontal overflow ' + r.overflow + 'px');
    const noimg = await page.evaluate(() => [...document.images].filter((i) => i.complete && !i.naturalWidth).length); if (noimg) issues.push(noimg + ' broken images');
    if (r.h1 !== 1) issues.push('h1 count ' + r.h1);
    if (r.small) issues.push(r.small + ' small text nodes');
    if (logs.length) issues.push(logs.join(' | '));
    if (issues.length) { bad++; console.log(`FAIL ${s} @${w}: ${issues.join('; ')}`); }
    if (shoot) await page.screenshot({ path: path.join(out, `pg_${s}_${w}.png`), fullPage: process.argv.includes('--full') });
  }
}
console.log(bad ? `${bad} page/width combos with issues` : `all ${all.length * widths.length} page/width combos OK`);
await browser.close();
