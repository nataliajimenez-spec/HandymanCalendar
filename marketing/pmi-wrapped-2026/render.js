const { chromium } = require('playwright');
(async () => {
  const dir = process.argv[2], scale = +process.argv[3];
  const b = await chromium.launch();
  const p = await b.newPage({ deviceScaleFactor: scale, viewport:{width:1200,height:1400} });
  await p.goto('file://' + dir + '/wrapped.html');
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(800);
  const s = await p.$$('section.s');
  for (let i = 0; i < s.length; i++) await s[i].screenshot({ path: `${dir}/${process.argv[4]}${String(i+1).padStart(2,'0')}.png` });
  await b.close();
})();
