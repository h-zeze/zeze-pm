import { chromium } from 'playwright';
import { readFileSync } from 'fs';
const b = await chromium.launch({ executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 1000, height: 560 }, deviceScaleFactor: 2 });
await p.setContent(readFileSync('scripts/figs/arch-fix2-sample.html', 'utf8'), { waitUntil: 'networkidle' });
await p.waitForTimeout(250);
await p.screenshot({ path: 'scripts/figs/arch-fix2-sample.png', fullPage: true });
console.log('shot arch-fix2-sample');
await b.close();
