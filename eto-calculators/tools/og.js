// Social preview image (Open Graph, 1200 × 627) from the built single file:
//   node tools/og.js  →  marketing/og-image.png   (then: convert marketing/og-image.png -quality 85 marketing/og-image.jpg)
// The home hero is shown as it is, with the site address in place of the menu buttons.
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const root = path.join(__dirname, '..');
  const b = await chromium.launch({ executablePath: process.env.CHROME || undefined }).catch(() => chromium.launch());
  const ctx = await b.newContext({ viewport: { width: 1200, height: 627 }, colorScheme: 'light', reducedMotion: 'reduce' });
  await ctx.addInitScript(() => { try { localStorage.setItem('eto:theme', 'light'); localStorage.removeItem('eto:recent'); } catch (e) { /* ignore */ } });
  const pg = await ctx.newPage();
  await pg.route(/cloudflareinsights/, r => r.abort());
  await pg.goto('file://' + path.join(root, 'ETO-Handbook.html'));
  await pg.waitForTimeout(1200);
  await pg.evaluate(() => {
    const h = document.querySelector('#indexView header.top') || document.querySelector('header.top');
    [...h.children].slice(1).forEach(e => { e.style.display = 'none'; });
    const s = document.createElement('span');
    s.textContent = 'handbook.eto-wagdy-business.workers.dev · Free online';
    s.style.cssText = 'margin-left:auto;font:600 17px Inter,system-ui,sans-serif;color:#e2e8f0;letter-spacing:.01em';
    h.appendChild(s);
  });
  await pg.screenshot({ path: path.join(root, 'marketing', 'og-image.png') });
  await b.close();
  console.log('marketing/og-image.png written');
})();
