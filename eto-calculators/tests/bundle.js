// Tests the built single file (ETO-Handbook.html), including the scrambled release build:
// every page and section renders without errors, the integrity check stays quiet on the genuine file,
// and it blocks a copy where the author's name was replaced.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
(async () => {
  const file = path.join(__dirname, '..', 'ETO-Handbook.html');
  const b = await chromium.launch({ executablePath: process.env.CHROME || undefined }).catch(async () => chromium.launch());
  const pg = await b.newPage({ viewport: { width: 1280, height: 900 } });
  const errs = [];
  pg.on('pageerror', e => errs.push('PAGEERR ' + e.message));
  pg.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errs.push('CONSOLE ' + m.text()); });
  await pg.goto('file://' + file);
  const pages = await pg.evaluate(() => ETO.PAGES.map(p => p.f).concat(['tips.html', 'stats.html', 'training.html']));
  let total = 0, bad = 0;
  for (const f of pages) {
    await pg.goto('file://' + file + '#' + f);
    const ids = await pg.$$eval('#tabs .tab', a => a.map(x => x.dataset.id));
    for (const id of ids) {
      total++;
      await pg.evaluate(h => { location.hash = h; }, f + ':' + id);
      const r = await pg.evaluate(() => ({
        txt: document.getElementById('panel').innerText,
        out: (document.querySelector('#panel .out') || {}).innerHTML || '',
        raw: (document.getElementById('panel').innerText.match(/<\/?(b|i|em|strong|span|a|p|br|sub|sup|li|ul|td|tr|code|small)(\s[^>]*)?\/?>|&(amp|nbsp|lt|gt|quot);/) || [''])[0], // code shown as text
        flds: document.querySelectorAll('#panel .fld').length,
        tamper: !!document.getElementById('eto-tamper'),
        copy: [...document.querySelectorAll('#app .eto-copy')].some(e => e.textContent.includes('Wagdy Mohamed Abdel Aziz'))
      }));
      if (r.raw || r.tamper || !r.copy || /NaN|Calculation error|undefined|Infinity/.test(r.txt) || (r.flds && !/tile|verdict|class="ro"/.test(r.out))) { bad++; console.log('BAD', f, id, r.tamper ? 'TAMPER' : '', r.copy ? '' : 'NO-COPYRIGHT', r.raw ? 'RAW ' + r.raw.slice(0, 60) : '', r.txt.slice(0, 160).replace(/\n/g, ' | ')); }
    }
  }
  await pg.goto('file://' + file);
  const home = await pg.evaluate(() => ({ tamper: !!document.getElementById('eto-tamper'), copy: document.getElementById('etoCopy').textContent }));
  console.log('bundle sections', total, 'bad', bad, '| home tamper:', home.tamper, '| version line:', home.copy.slice(0, 60));
  // the page's ◀ home link and old #index.html links must open the home page without the "page not found" notice
  await pg.goto('file://' + file + '#motor.html'); await pg.waitForTimeout(200);
  await pg.click('#app a.home'); await pg.waitForTimeout(300);
  const h1 = await pg.evaluate(() => !document.getElementById('etoNotFound') && document.getElementById('indexView').style.display !== 'none');
  await pg.goto('file://' + file + '#index.html'); await pg.waitForTimeout(300);
  const h2 = await pg.evaluate(() => !document.getElementById('etoNotFound') && location.hash === '');
  console.log('home link ok:', h1 && h2);
  if (!(h1 && h2)) errs.push('HOME LINK shows not-found notice');
  // the logo always brings the five sections back: with finished lessons, spoiled saved data and an old list of lessons
  await pg.goto('file://' + file); const h3 = await pg.evaluate(async () => {
    const w = t => new Promise(r => setTimeout(r, t)), o = [], go = async n => { location.hash = '#simulators'; await w(60); [...document.querySelectorAll('a.home')].find(a => a.getClientRects().length).click(); await w(120); if ([...document.querySelectorAll('#board .cub')].filter(c => c.getClientRects().length).length !== 5) o.push(n); };
    await go('empty'); localStorage.setItem('eto:done:ups', '["time"]'); await go('lesson'); const L = window.ETO_LEARN; window.ETO_LEARN = { ups: L.ups }; await go('old lessons'); window.ETO_LEARN = L; for (const v of ['null', '{', '7', '["gone.html"]']) { for (const k of ['eto:recent', 'eto:fav', 'eto:done:ups', 'eto:done:sp']) localStorage.setItem(k, v); await go('saved ' + v); } localStorage.clear(); return o; });
  console.log('five sections after the logo:', h3.length ? 'MISSING ' + h3 : 'ok'); if (h3.length) errs.push('HOME sections hidden: ' + h3);
  // rebranded copy must be blocked
  const fake = path.join(require('os').tmpdir(), 'eto-rebranded.html');
  fs.writeFileSync(fake, fs.readFileSync(file, 'utf8').split('Wagdy Mohamed Abdel Aziz').join('Someone Else'));
  await pg.goto('file://' + fake);
  await pg.waitForTimeout(300);
  console.log('rebranded copy blocked:', await pg.evaluate(() => !!document.getElementById('eto-tamper')));
  fs.unlinkSync(fake);
  // the numbers on the home page, the About page and in README.md must be the numbers in the code
  try { console.log('counts:', require('child_process').execFileSync('node', [path.join(__dirname, '..', 'tools', 'counts.js'), 'check'], { encoding: 'utf8' }).trim()); } catch (e) { errs.push('COUNTS ' + e.stdout); }
  console.log(errs.join('\n') || 'no console errors');
  await b.close();
})();
