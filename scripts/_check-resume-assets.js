const puppeteer = require('puppeteer-core');
(async () => {
  const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--no-sandbox'] });
  const page = await browser.newPage();
  const fails = [];
  page.on('requestfailed', r => fails.push(r.url().slice(0,90)));
  page.on('response', r => { if (r.status() >= 400) fails.push(r.status()+' '+r.url().slice(0,90)); });
  await page.setViewport({ width: 794, height: 1123 });
  await page.goto('file:///' + process.argv[2].replace(/\\/g,'/'), { waitUntil: 'networkidle0' });
  const imgs = await page.evaluate(() => [...document.images].map(i => ({ src: i.currentSrc ? i.currentSrc.slice(0,60) : i.src.slice(0,60), ok: i.complete && i.naturalWidth > 0, w: i.naturalWidth })));
  console.log(JSON.stringify({ fails, imgs }, null, 1));
  await browser.close();
})();
