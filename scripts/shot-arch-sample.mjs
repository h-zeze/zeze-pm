import { chromium } from 'playwright';
import { readFileSync } from 'fs';
const b = await chromium.launch({ executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', args: ['--no-sandbox'] });
for (const n of ['arch-A-sample', 'arch-B-sample']) {
  const p = await b.newPage({ viewport: { width: 980, height: 560 }, deviceScaleFactor: 2 });
  await p.setContent(readFileSync(`scripts/figs/${n}.html`, 'utf8'), { waitUntil: 'networkidle' });
  await p.waitForTimeout(200);
  await p.screenshot({ path: `scripts/figs/${n}.png`, fullPage: true });
  console.log('shot', n);
  await p.close();
}
await b.close();
console.log('DONE');
