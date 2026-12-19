// file:// = no server: answer quiz, save twice, expect on-device board with 2 rows and ranks.
import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', headless: 'new' });
const p = await b.newPage(); const errs = []; p.on('pageerror', (e) => errs.push(e.message));
await p.goto('file:///E:/claude/razboaiele-daco-romane/index.html?reduced=1#test');
await new Promise((r) => setTimeout(r, 2500));
const run = async (name, pick) => {
  await p.evaluate(async (pick) => {
    const retry = document.querySelector('.quiz__retry'); if (retry && retry.offsetParent) retry.click();
    for (const fs of document.querySelectorAll('.q')) {
      const opts = fs.querySelectorAll('.q__opt'); opts[pick].click();
      const nx = document.querySelector('.quiz__next'); await new Promise((r) => setTimeout(r, 50)); nx.click(); await new Promise((r) => setTimeout(r, 50));
    }
  }, pick);
  await new Promise((r) => setTimeout(r, 300));
  await p.evaluate((n) => { document.querySelector('#q-name').value = n; document.querySelector('.quiz__save button').click(); }, name);
  await new Promise((r) => setTimeout(r, 300));
  return p.evaluate(() => document.querySelector('.quiz__saved').textContent);
};
console.log(await run('Ana Popescu', 1));
console.log(await run('Ștefan Țepeș', 0));
console.log(await p.evaluate(() => [...document.querySelectorAll('.board__list li')].map((l) => l.textContent).join(' | ')));
console.log(await p.evaluate(() => document.querySelector('.board__off').textContent.slice(0, 60)), 'errors:', errs.length);
await b.close();
