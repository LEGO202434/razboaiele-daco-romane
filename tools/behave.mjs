// Behaviour tests over file:// in installed Edge. Usage: node tools/behave.mjs <screenshot-dir>
import puppeteer from 'puppeteer-core';
import path from 'node:path';
const out = process.argv[2] || '.';
const URL = 'file:///E:/claude/razboaiele-daco-romane/index.html';
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', headless: 'new', args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
const results = [];
const ok = (name, pass, info = '') => { results.push(`${pass ? 'PASS' : 'FAIL'}  ${name}${info ? '  — ' + info : ''}`); };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

async function open(vp, query = '', media) {
  const page = await browser.newPage();
  const logs = [];
  page.on('console', (m) => { if (['error', 'warning'].includes(m.type())) logs.push(m.type() + ': ' + m.text()); });
  page.on('pageerror', (e) => logs.push('pageerror: ' + e.message));
  await page.setViewport(vp);
  if (media) await page.emulateMediaFeatures(media);
  await page.goto(URL + query);
  await page.waitForFunction(() => (window.film && window.film.seek) || document.documentElement.classList.contains('is-stills'), { timeout: 90000 });
  await wait(800);
  return { page, logs };
}

// 1. fast scroll forward and back
{
  const { page, logs } = await open({ width: 1440, height: 900 });
  const H = await page.evaluate(() => document.querySelector('#film').offsetHeight - innerHeight);
  for (let y = 0; y <= H; y += H / 12) { await page.evaluate((y) => scrollTo(0, y), y); await wait(60); }
  await wait(1500);
  const pEnd = await page.evaluate(() => film.p);
  for (let y = H; y >= 0; y -= H / 12) { await page.evaluate((y) => scrollTo(0, y), y); await wait(60); }
  await wait(1500);
  const pStart = await page.evaluate(() => film.p);
  const cap = await page.evaluate(() => [...document.querySelectorAll('.cap.is-on')].map((c) => c.dataset.id).join(','));
  ok('fast scroll forward reaches the end', pEnd > 0.98, 'p=' + pEnd.toFixed(3));
  ok('fast scroll back rewinds to the start', pStart < 0.01, 'p=' + pStart.toFixed(3) + ' captions on: ' + cap);
  ok('hero caption visible again after rewind', cap === 'hero', cap);
  // 2. scroll speed is native (never hijacked): wheel moves the page immediately
  await page.mouse.move(700, 450);
  const y0 = await page.evaluate(() => scrollY);
  await page.mouse.wheel({ deltaY: 600 }); await wait(250);
  const y1 = await page.evaluate(() => scrollY);
  ok('wheel scroll is native (not trapped)', y1 - y0 >= 500, `moved ${y1 - y0}px`);
  // 3. resize mid-film
  await page.evaluate(() => film.seek(0.45)); await wait(500);
  await page.setViewport({ width: 900, height: 1000 }); await wait(800);
  await page.setViewport({ width: 1440, height: 900 }); await wait(800);
  const pr = await page.evaluate(() => film.p);
  ok('resize keeps the film position', Math.abs(pr - 0.45) < 0.03, 'p=' + pr.toFixed(3));
  ok('no console errors (desktop run)', logs.length === 0, logs.join(' | '));
  await page.close();
}

// 4. refresh mid-page jumps straight to the right scene
{
  const { page, logs } = await open({ width: 1440, height: 900 });
  await page.evaluate(() => film.seek(0.62)); await wait(600);
  await page.reload();
  await page.waitForFunction(() => window.film && window.film.seek, { timeout: 90000 });
  await wait(400);
  const p = await page.evaluate(() => film.p);
  const cap = await page.evaluate(() => [...document.querySelectorAll('.cap.is-on')].map((c) => c.dataset.id).join(','));
  ok('refresh mid-page restores position without replaying', p > 0.55 && p < 0.7, `p=${p.toFixed(3)} caption=${cap}`);
  ok('no console errors (reload)', logs.length === 0, logs.join(' | '));
  await page.close();
}

// 5. keyboard: tab order, skip link, "Sari la lecție", quiz by keyboard
{
  const { page } = await open({ width: 1440, height: 900 });
  const order = [];
  for (let i = 0; i < 6; i++) { await page.keyboard.press('Tab'); order.push(await page.evaluate(() => { const a = document.activeElement; return (a.textContent || a.getAttribute('aria-label') || a.tagName).trim().replace(/\s+/g, ' ').slice(0, 28); })); }
  ok('tab order starts with skip link, brand, sound, jump', /Sari direct/.test(order[0]), order.join(' → '));
  const vis = await page.evaluate(() => { const a = document.activeElement; const s = getComputedStyle(a); return s.outlineStyle + ' ' + s.outlineWidth; });
  ok('focused element shows a visible outline', !/none/.test(vis), vis);
  await page.evaluate(() => document.querySelector('.jump').focus());
  await page.keyboard.press('Enter'); await wait(1200);
  const top = await page.evaluate(() => document.querySelector('#lectie').getBoundingClientRect().top);
  ok('"Sari la lecție" jumps to the lesson', Math.abs(top) < 120, 'lesson top at ' + top.toFixed(0) + 'px');
  // timeline arrows
  await page.evaluate(() => document.querySelector('.tl__dot').focus());
  await page.keyboard.press('ArrowRight'); await page.keyboard.press('ArrowRight');
  const tl = await page.evaluate(() => document.querySelector('#tl-detail h3').textContent);
  ok('timeline responds to arrow keys', tl === 'Decebal devine rege', tl);
  // flip card with keyboard
  await page.evaluate(() => document.querySelector('.fact__btn').focus()); await page.keyboard.press('Enter');
  ok('fact card flips with Enter', await page.evaluate(() => document.querySelector('.fact__btn').getAttribute('aria-pressed') === 'true'));
  // compare slider with keyboard
  await page.evaluate(() => document.querySelector('.cmp__range input').focus());
  for (let i = 0; i < 20; i++) await page.keyboard.press('ArrowRight');
  ok('comparison slider works with keyboard', await page.evaluate(() => document.querySelector('.cmp__stage').dataset.focus === 'l'));
  // quiz by keyboard: answer all correctly
  const answers = [1, 1, 1, 2, 1, 2, 0, 1, 1, 2];
  for (let i = 0; i < 10; i++) {
    await page.evaluate((i, k) => document.querySelectorAll('.q')[i].querySelectorAll('.q__opt')[k].focus(), i, answers[i]);
    await page.keyboard.press('Enter'); await wait(50);
    await page.evaluate(() => document.querySelector('.quiz__next').focus()); await page.keyboard.press('Enter'); await wait(50);
  }
  const score = await page.evaluate(() => document.querySelector('.quiz__score').textContent);
  ok('quiz: 10/10 reachable by keyboard', /10 din 10/.test(score), score);
  await page.evaluate(() => document.querySelector('.quiz__retry').click());
  ok('quiz retry resets', await page.evaluate(() => !document.querySelector('.q').hidden && !document.querySelector('.q').dataset.done));
  // links
  const links = await page.evaluate(() => [...document.querySelectorAll('a[href^="http"]')].map((a) => [a.href, a.target, a.rel]));
  ok('external links open safely in a new tab', links.every(([h, t, r]) => h.startsWith('https://') && t === '_blank' && /noopener/.test(r)), links.length + ' links');
  const anchors = await page.evaluate(() => [...document.querySelectorAll('a[href^="#"]')].map((a) => a.getAttribute('href')).filter((h) => h.length > 1 && !document.querySelector(h)));
  ok('all in-page anchors have a target', anchors.length === 0, anchors.join(','));
  await page.close();
}

// 6. responsive: no horizontal overflow, headlines fit, screenshots
for (const vp of [{ width: 390, height: 844 }, { width: 768, height: 1024 }, { width: 1440, height: 900 }, { width: 1920, height: 1080 }]) {
  const { page, logs } = await open(vp);
  let worst = '';
  for (const p of [0.03, 0.2, 0.35, 0.47, 0.58, 0.68, 0.8, 0.88, 0.95]) {
    await page.evaluate((p) => film.seek(p), p); await wait(1300);
    const bad = await page.evaluate(() => [...document.querySelectorAll('.cap.is-on .cap__title .w')].filter((w) => w.getBoundingClientRect().right > innerWidth + 1).map((w) => w.textContent));
    if (bad.length) worst += `p${p}:${bad.join('/')} `;
    if ([0.03, 0.35, 0.58, 0.88].includes(p)) await page.screenshot({ path: path.join(out, `vp${vp.width}_${p}.png`) });
  }
  const over = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  await page.evaluate(() => document.querySelector('#lectie').scrollIntoView()); await wait(300);
  const over2 = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  const lw = await page.evaluate(() => [...document.querySelectorAll('.learn h2, .still__title')].filter((h) => h.scrollWidth > h.clientWidth + 2).map((h) => h.textContent.slice(0, 20)));
  ok(`${vp.width}px: no horizontal overflow`, over <= 0 && over2 <= 0, `${over}/${over2}`);
  ok(`${vp.width}px: film headlines fit the screen`, !worst, worst);
  ok(`${vp.width}px: learning headings fit`, lw.length === 0, lw.join(','));
  ok(`${vp.width}px: body text ≥ 18px in lesson`, await page.evaluate(() => parseFloat(getComputedStyle(document.querySelector('.lesson__body p')).fontSize) >= 18));
  ok(`${vp.width}px: no console errors`, logs.length === 0, logs.join(' | '));
  await page.close();
}

// 7. reduced motion (real media query) and no WebGL
{
  const { page, logs } = await open({ width: 1440, height: 900 }, '', [{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  await page.waitForFunction(() => document.querySelectorAll('.still__art img').length === 9, { timeout: 90000 }).catch(() => {});
  const r = await page.evaluate(() => ({ stills: document.documentElement.classList.contains('is-stills'), imgs: document.querySelectorAll('.still__art img').length, film: document.querySelector('#film').hidden, text: document.querySelectorAll('.still__text p').length }));
  ok('reduced motion: film replaced by still scenes with all text', r.stills && r.film && r.imgs === 9 && r.text > 20, JSON.stringify(r));
  await page.screenshot({ path: path.join(out, 'reduced.png') });
  ok('no console errors (reduced)', logs.length === 0, logs.join(' | '));
  await page.close();
  const n = await open({ width: 1440, height: 900 }, '?nowebgl=1');
  ok('no WebGL: designed SVG stills shown', await n.page.evaluate(() => document.querySelectorAll('.still__art svg').length === 9));
  await n.page.close();
}

await browser.close();
console.log(results.join('\n'));
