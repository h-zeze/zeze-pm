import { chromium } from 'playwright';
import { readFileSync } from 'fs';

const execPath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const browser = await chromium.launch({ executablePath: execPath, args: ['--no-sandbox'] });

// 封面：920x520
const coverPage = await browser.newPage({ viewport: { width: 920, height: 520 }, deviceScaleFactor: 2 });
await coverPage.setContent(readFileSync('scripts/figs/case4-cover.html', 'utf8'), { waitUntil: 'networkidle' });
await coverPage.waitForTimeout(200);
await coverPage.screenshot({ path: 'public/images/case4-cover.png' });
console.log('shot case4-cover');
await coverPage.close();

// 详情页图：980x640 fullPage
const figs = ['case4-flow', 'case4-arch', 'case4-data'];
for (const name of figs) {
  const p = await browser.newPage({ viewport: { width: 980, height: 640 }, deviceScaleFactor: 2 });
  await p.setContent(readFileSync(`scripts/figs/${name}.html`, 'utf8'), { waitUntil: 'networkidle' });
  await p.waitForTimeout(200);
  await p.screenshot({ path: `public/images/${name}.png`, fullPage: true });
  console.log('shot', name);
  await p.close();
}

await browser.close();
console.log('DONE — 4 case4 images');
