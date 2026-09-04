import { chromium } from 'playwright';
import { readFileSync } from 'fs';

const execPath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const browser = await chromium.launch({ executablePath: execPath, args: ['--no-sandbox'] });

const covers = ['case1-cover', 'case2-cover', 'case3-cover'];
for (const name of covers) {
  const page = await browser.newPage({ viewport: { width: 920, height: 520 }, deviceScaleFactor: 2 });
  const html = readFileSync(`scripts/figs/${name}.html`, 'utf8');
  await page.setContent(html, { waitUntil: 'networkidle' });
  await page.waitForTimeout(200);
  await page.screenshot({ path: `public/images/${name}.png` });
  console.log('shot', name);
  await page.close();
}
await browser.close();
console.log('DONE');
