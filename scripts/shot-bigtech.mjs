import { chromium } from 'playwright';
import { readFileSync } from 'fs';
const b = await chromium.launch({ executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 1000, height: 600 }, deviceScaleFactor: 2 });
await p.setContent(readFileSync('scripts/figs/arch-bigtech-sample.html', 'utf8'), { waitUntil: 'networkidle' });
await p.waitForTimeout(250);
await p.screenshot({ path: 'scripts/figs/arch-bigtech-sample.png', fullPage: true });
console.log('shot arch-bigtech-sample');
await b.close();
