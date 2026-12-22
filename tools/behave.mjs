// Behaviour tests over file:// in installed Chrome. Usage: node tools/behave.mjs <screenshot-dir>
import puppeteer from 'puppeteer-core';
import path from 'node:path';
const out = process.argv[2] || '.';
const URL = 'file:///E:/claude/razboaiele-daco-romane/index.html';
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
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
  await page.waitForFunction((q) => q.includes('nogl') || document.documentElement.classList.contains('is-lit'), { timeout: 30000 }, query);
  await wait(800);
  return { page, logs };
}

// 1. opening and story: scroll through, every frieze gets lit, wheel is native, resize keeps the stone undistorted
async function story() {
  const { page, logs } = await open({ width: 1440, height: 900 });
  await page.mouse.move(700, 450); const y0 = await page.evaluate(() => scrollY); await page.mouse.wheel({ deltaY: 600 }); await wait(250);
  const y1 = await page.evaluate(() => scrollY); ok('wheel scroll is native (not trapped)', y1 - y0 >= 500, `moved ${y1 - y0}px`);
  for (const id of ['regat', 'dunare', 'tapae', 'pace', 'pod', 'asediu', 'dupa']) { await page.evaluate((i) => document.querySelector(`[data-id=${i}]`).scrollIntoView({ behavior: 'instant' }), id); await page.waitForSelector(`[data-id=${id}] .scene__gl.is-on`, { timeout: 8000 }).catch(() => {}); }
  const lit = await page.evaluate(() => [...document.querySelectorAll('.scene__gl.is-on')].length); ok('all 7 friezes are lit live', lit === 7, String(lit));
  const box = () => page.evaluate(() => [...document.querySelectorAll('canvas')].every((c) => Math.abs(c.width / c.height - c.clientWidth / c.clientHeight) < 0.02));
  await page.setViewport({ width: 900, height: 1000 }); await wait(500); const a = await box(); await page.setViewport({ width: 1440, height: 900 }); await wait(500); ok('canvases keep their proportions on resize', a && (await box()));
  ok('no console errors (story)', logs.length === 0, logs.join(' | ')); await page.close();
}

// 2. keyboard: tab order, skip link, quiz by keyboard
async function keyboard() {
  const { page } = await open({ width: 1440, height: 900 });
  const order = [];
  for (let i = 0; i < 6; i++) { await page.keyboard.press('Tab'); order.push(await page.evaluate(() => { const a = document.activeElement; return (a.textContent || a.getAttribute('aria-label') || a.tagName).trim().replace(/\s+/g, ' ').slice(0, 28); })); }
  ok('tab order starts with skip link', /Sari direct/.test(order[0]), order.join(' → '));
  const vis = await page.evaluate(() => { const a = document.activeElement; const s = getComputedStyle(a); return s.outlineStyle + ' ' + s.outlineWidth; });
  ok('focused element shows a visible outline', !/none/.test(vis), vis);
  await page.evaluate(() => document.querySelector('.go--quiet').focus());
  await page.keyboard.press('Enter'); await wait(1200);
  const top = await page.evaluate(() => document.querySelector('#lectie').getBoundingClientRect().top);
  ok('"Direct la lecție" jumps to the lesson', Math.abs(top) < 120, 'lesson top at ' + top.toFixed(0) + 'px');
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

// 3. responsive: no overflow, headings fit
async function responsive(vp) {
  const { page, logs } = await open(vp), w = vp.width;
  ok(`${w}px: no horizontal overflow`, await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  const fit = await page.evaluate(() => [...document.querySelectorAll('.hero__title span, h2, .scene__year')].filter((h) => h.getBoundingClientRect().right > innerWidth + 1).map((h) => h.textContent)); ok(`${w}px: headings fit`, !fit.length, fit.join(','));
  const cta = await page.evaluate(() => document.querySelector('.go').getBoundingClientRect().bottom <= innerHeight); ok(`${w}px: the start button is visible without scrolling`, cta);
  ok(`${w}px: body text ≥ 18px`, await page.evaluate(() => [...document.querySelectorAll('.lesson__body p, .scene__text p, .hero__lead')].every((p) => parseFloat(getComputedStyle(p).fontSize) >= 18)));
  ok(`${w}px: no console errors`, logs.length === 0, logs.join(' | ')); await page.close();
}

// 4. reduced motion, and no WebGL at all
async function fallbacks() {
  const { page, logs } = await open({ width: 1440, height: 900 }, '', [{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  const shot = () => page.screenshot({ clip: { x: 0, y: 70, width: 1440, height: 450 }, encoding: 'base64' }); const a = await shot(); await wait(700); ok('reduced motion: the light stands still', a === (await shot())); ok('no console errors (reduced)', logs.length === 0, logs.join(' | ')); await page.close();
  const p = await browser.newPage(); await p.setViewport({ width: 1440, height: 900 }); await p.evaluateOnNewDocument(() => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...r) { return /webgl/.test(t) ? null : g.call(this, t, ...r); }; });
  await p.goto(URL); await wait(1200); const r = await p.evaluate(() => ({ img: getComputedStyle(document.querySelector('.hero__art img')).opacity, title: getComputedStyle(document.querySelector('.hero__title')).color, w: document.querySelector('.hero__art img').naturalWidth }));
  ok('no WebGL: picture and gold title are shown', r.img === '1' && r.w === 2700 && r.title === 'rgb(224, 178, 82)', JSON.stringify(r)); await p.screenshot({ path: path.join(out, 'nogl.png') }); await p.close();
}

await Promise.all([story(), keyboard(), fallbacks(), ...[[390, 844], [360, 640], [768, 1024], [1440, 900], [1920, 1080], [2560, 1080], [844, 390]].map(([width, height]) => responsive({ width, height }))]);
await browser.close();
console.log(results.join('\n'));
if (results.some((r) => r.startsWith('FAIL'))) process.exit(1);
