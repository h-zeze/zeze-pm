import { chromium } from 'playwright';
const b = await chromium.launch({ executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 1440, height: 1000 } });
const errs = [];
p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
p.on('response', (r) => { if (r.status() >= 400) errs.push('HTTP ' + r.status() + ' ' + r.url()); });
await p.goto('http://localhost:5400/cases/case-1', { waitUntil: 'domcontentloaded', timeout: 60000 });
await p.waitForTimeout(4000);
// 滚动到第一个图位
await p.evaluate(() => { const f = document.querySelector('article img'); if (f) f.scrollIntoView({ block: 'center' }); });
await p.waitForTimeout(800);
const info = await p.evaluate(() => {
  const imgs = [...document.querySelectorAll('article img')].map((im) => ({ src: im.getAttribute('src'), ok: im.complete && im.naturalWidth > 0, nat: im.naturalWidth + 'x' + im.naturalHeight, rend: Math.round(im.getBoundingClientRect().width) + 'x' + Math.round(im.getBoundingClientRect().height) }));
  return imgs;
});
console.log('案例1 图位:', JSON.stringify(info, null, 0));
await p.screenshot({ path: 'scripts/verify-case1-ref.png', fullPage: true });
console.log('错误:', errs.length ? [...new Set(errs)].join(' | ') : '(NONE)');
console.log('DONE');
await b.close();
