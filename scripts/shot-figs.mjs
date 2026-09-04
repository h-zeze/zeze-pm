import { chromium } from 'playwright';
import { readFileSync } from 'fs';
const b = await chromium.launch({ executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', args: ['--no-sandbox'] });
const targets = ['case1-arch', 'case2-arch', 'case3-arch', 'case1-compare', 'case2-compare', 'case3-compare', 'case1-data', 'case2-data', 'case3-data'];
for (const n of targets) {
  const p = await b.newPage({ viewport: { width: 980, height: 640 }, deviceScaleFactor: 2 });
  await p.setContent(readFileSync(`scripts/figs/${n}.html`, 'utf8'), { waitUntil: 'networkidle' });
  await p.waitForTimeout(200);
  await p.screenshot({ path: `public/images/${n}.png`, fullPage: true });
  console.log('shot', n);
  await p.close();
}
await b.close();
console.log('DONE');
