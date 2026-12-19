// Pașaportul dacic: read a page + pass its quiz, then the hub must show progress, the card mark and the passport.
import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', headless: 'new' });
const p = await b.newPage(); const errs = []; p.on('pageerror', (e) => errs.push(e.message));
const base = 'file:///E:/claude/razboaiele-daco-romane/pagini/';
await p.goto(base + 'decebal.html');
await p.evaluate(async () => {
  for (const q of document.querySelectorAll('.mq__q')) q.querySelector(`.mq__opt[data-k="${q.dataset.a}"]`).click();
  document.querySelector('.srcs').scrollIntoView(); await new Promise((r) => setTimeout(r, 400));
});
await p.goto(base + 'index.html'); await new Promise((r) => setTimeout(r, 400));
const r = await p.evaluate(() => ({
  hidden: document.querySelector('.pass').hidden,
  rank: document.querySelector('.pass__rank').textContent,
  sum: document.querySelector('.pass__sum').textContent,
  mark: document.querySelector('.card a[href="decebal.html"]').closest('.card').querySelector('.card__m').dataset.done,
  badges: document.querySelectorAll('.pass__badges li').length,
}));
console.log(JSON.stringify(r), 'errors:', errs.length);
const ok = !r.hidden && r.sum.startsWith('Ai citit 1 din') && r.mark.includes('3/3') && r.badges === 9 && !errs.length;
console.log(ok ? 'PASS passport' : 'FAIL passport');
await b.close(); process.exit(ok ? 0 : 1);
