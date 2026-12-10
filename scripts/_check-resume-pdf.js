const puppeteer = require('puppeteer-core');
const fs = require('fs');
const files = process.argv.slice(2);
(async () => {
  const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--no-sandbox'] });
  for (const f of files) {
    const page = await browser.newPage();
    await page.setViewport({ width: 794, height: 1123 });
    await page.goto('file:///' + f.replace(/\\/g, '/'), { waitUntil: 'networkidle0' });
    await page.emulateMediaType('print');
    await new Promise(r => setTimeout(r, 400));
    const h = await page.evaluate(() => ({
      bodyH: document.body.scrollHeight,
      docH: document.documentElement.scrollHeight,
      a4: 1122.5,
      overflowX: [...document.querySelectorAll('body *')].filter(e => e.getBoundingClientRect().right > 795).length
    }));
    const pdfPath = f.replace(/\.html$/, '.pdf');
    await page.pdf({ path: pdfPath, format: 'A4', printBackground: true, margin: { top: '0', bottom: '0', left: '0', right: '0' } });
    const size = fs.statSync(pdfPath).size;
    const buf = fs.readFileSync(pdfPath).toString('latin1');
    const m = buf.match(/\/Count\s+(\d+)/g);
    console.log(JSON.stringify({ file: f.split(/[\\\/]/).pop(), ...h, pdfKB: Math.round(size/1024), counts: m }));
    await page.close();
  }
  await browser.close();
})();
