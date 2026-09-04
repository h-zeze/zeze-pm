import { chromium } from 'playwright';
import { readFileSync } from 'fs';
const b = await chromium.launch({ executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', args: ['--no-sandbox'] });
const map = [
  ['arch-bigtech-sample', 'arch-bigtech-sample.png'],
  ['arch-aliyun-sample', 'arch-aliyun-sample.png'],
  ['arch-topo-sample', 'arch-topo-sample.png'],
  ['arch-biz-sample', 'arch-biz-sample.png'],
];
for (const [h, p] of map) {
  const pg = await b.newPage({ viewport: { width: 1000, height: 560 }, deviceScaleFactor: 2 });
  await pg.setContent(readFileSync(`scripts/figs/${h}.html`, 'utf8'), { waitUntil: 'networkidle' });
  await pg.waitForTimeout(220);
  await pg.screenshot({ path: `scripts/figs/${p}`, fullPage: true });
  console.log('shot', p);
  await pg.close();
}
await b.close();
console.log('DONE');
