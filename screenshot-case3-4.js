const puppeteer = require('puppeteer-core');
const path = require('path');
const fs = require('fs');

const chromePath = 'C:/Program Files/Google/Chrome/Application/chrome.exe';

const items = [
  { html: 'case3-arch.html', png: 'case3-arch.png' },
  { html: 'case3-ai.html', png: 'case3-ai.png' },
  { html: 'case3-datacenter.html', png: 'case3-datacenter.png' },
  { html: 'case4-flow.html', png: 'case4-flow.png' },
  { html: 'case4-arch.html', png: 'case4-arch.png' },
  { html: 'case4-data.html', png: 'case4-data.png' },
];

async function main() {
  const browser = await puppeteer.launch({
    executablePath: chromePath,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1600, height: 1000, deviceScaleFactor: 2 });

  for (const item of items) {
    const htmlPath = path.join(__dirname, 'prototypes', item.html);
    const pngPath = path.join(__dirname, 'public', 'images', item.png);

    if (!fs.existsSync(htmlPath)) {
      console.log(`跳过 ${item.html}: 文件不存在`);
      continue;
    }

    console.log(`截图 ${item.html} ...`);
    await page.goto(`file:///${htmlPath.replace(/\\/g, '/')}`, { waitUntil: 'networkidle0' });
    await new Promise(r => setTimeout(r, 800));

    const canvas = await page.$('.canvas');
    if (canvas) {
      await canvas.screenshot({ path: pngPath, type: 'png' });
      const size = fs.statSync(pngPath).size;
      console.log(`已保存 ${pngPath} (${(size/1024).toFixed(0)}KB)`);
    }
  }

  await browser.close();
  console.log('全部完成');
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
