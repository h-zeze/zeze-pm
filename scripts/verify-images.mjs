import { chromium } from 'playwright';
const b = await chromium.launch({ executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 1440, height: 1000 } });
const errs = [];
p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
p.on('response', (r) => { if (r.status() >= 400) errs.push('HTTP ' + r.status() + ' ' + r.url()); });
const go = async (u) => { await p.goto(u, { waitUntil: 'domcontentloaded', timeout: 60000 }); await p.waitForTimeout(3500); };

await go('http://localhost:5300/');
const covers = await p.evaluate(() => [...document.querySelectorAll('#cases img')].map((im) => ({ src: im.getAttribute('src'), ok: im.complete && im.naturalWidth > 0 })));
console.log('首页封面:', JSON.stringify(covers));
for (const s of ['case-1', 'case-2', 'case-3']) {
  await go('http://localhost:5300/cases/' + s);
  const r = await p.evaluate(() => ({
    imgs: [...document.querySelectorAll('article img')].map((im) => ({ ok: im.complete && im.naturalWidth > 0 })),
    dash: document.querySelectorAll('figure.border-dashed').length,
  }));
  console.log(s, '图数:', r.imgs.length, '全部加载:', r.imgs.every((i) => i.ok), '虚线占位:', r.dash);
}
console.log('错误:', errs.length ? [...new Set(errs)].join(' | ') : '(NONE)');
await b.close();
console.log('DONE');
