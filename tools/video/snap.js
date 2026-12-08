// usage: node snap.js <build> <outdir> <t1> <t2> ...   (stills to review a build)
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
(async () => {
  const [build, out, ...ts] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch(); const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  await page.addInitScript(`window.STORY = ${fs.readFileSync(path.join(build, 'story.json'), 'utf8')};`);
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  await page.goto('file://' + path.join(__dirname, 'stage.html')); await page.evaluate(() => document.fonts.ready);
  for (const t of ts) { await page.evaluate(x => window.pose(x), +t); await page.screenshot({ path: path.join(out, `t${t}.png`) }); }
  if (errs.length) console.log('ERRORS', errs); await browser.close();
})();
