// Redraws the still pictures of the 3D models (shown while a model loads, in print, and where 3D is not available).
//   node tools/poster3d.js      – opens every *3d.html page of the development version and writes assets/p3d.js
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
(async () => {
  const root = path.join(__dirname, '..'), b = await chromium.launch({ executablePath: process.env.CHROME || undefined }).catch(() => chromium.launch()), P = {};
  for (const f of fs.readdirSync(root).filter(x => /3d\.html$/.test(x))) {
    const pg = await b.newPage({ viewport: { width: 1000, height: 800 } }); await pg.route(/^https?:/, r => r.abort());
    await pg.goto('file://' + path.join(root, f)); await pg.waitForSelector('.v3-st.on', { timeout: 30000 });
    const [id, u] = await pg.evaluate(() => [document.querySelector('.v3').dataset.v3, ETO.v3d.cur.V.snap(840, 600, 'image/webp', 0.82)]);
    P[id] = u; console.log(id, Math.round(u.length / 1024) + ' KB', u.slice(0, 22)); await pg.close();
  }
  fs.writeFileSync(path.join(root, 'assets/p3d.js'), '/* still pictures of the 3D models – made by tools/poster3d.js */\nwindow.ETO_P3D = ' + JSON.stringify(P) + ';\n'); await b.close();
})();
