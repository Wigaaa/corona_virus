// Loading time of the website build (site/) on a slow ship line. node tests/speed.js [kbit/s 400] [delay ms 600] [folder site]
// A small server sends the files compressed, as the real host does; the browser is slowed down. Google Fonts, if a page still asks for them, answer after three round trips.
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), zlib = require('zlib');
const kb = +process.argv[2] || 400, rtt = +process.argv[3] || 600, root = path.resolve(__dirname, '..', process.argv[4] || 'site');
const MIME = { html: 'text/html', js: 'text/javascript', css: 'text/css', webp: 'image/webp', jpg: 'image/jpeg', woff2: 'font/woff2' }, zip = {};
(async () => {
  const srv = http.createServer((q, r) => {
    const f = path.join(root, q.url.split('?')[0].replace(/\/$/, '/index.html')), x = f.split('.').pop();
    if (!f.startsWith(root) || !fs.existsSync(f)) { r.writeHead(404); r.end(); return; }
    const t = /^(html|js|css)$/.test(x), b = zip[f] || (zip[f] = t ? zlib.gzipSync(fs.readFileSync(f), { level: 6 }) : fs.readFileSync(f));
    r.writeHead(200, Object.assign({ 'content-type': MIME[x] || 'application/octet-stream', 'content-length': b.length, 'cache-control': x === 'html' ? 'no-cache' : 'public, max-age=31536000, immutable' }, t ? { 'content-encoding': 'gzip' } : {})); r.end(b);
  }).listen(0); await new Promise(r => srv.once('listening', r)); const url = `http://127.0.0.1:${srv.address().port}/`;
  const b = await chromium.launch({ args: ['--disable-gpu', '--disable-3d-apis'] });
  const visit = async (hash, ready, act) => {
    const c = await b.newContext({ viewport: { width: 390, height: 800 } }), p = await c.newPage(), cdp = await c.newCDPSession(p); let n = 0, sum = 0;
    await c.route(/fonts\.(googleapis|gstatic)\.com/, async r => { await new Promise(z => setTimeout(z, 3 * rtt)); r.fulfill({ status: 200, contentType: 'text/css', body: '' }).catch(() => {}); });
    await cdp.send('Network.enable'); cdp.on('Network.loadingFinished', e => { n++; sum += e.encodedDataLength; });
    await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: rtt, downloadThroughput: kb * 125, uploadThroughput: 16000 });
    const t0 = Date.now(); await p.goto(url + hash, { waitUntil: 'commit', timeout: 90000 }); await p.waitForFunction(ready, null, { timeout: 90000, polling: 50 });
    let t = Date.now() - t0, k = sum; if (act) { const t1 = Date.now(); k = sum; t = await act(p, t1); k = sum - k; }
    const fcp = await p.evaluate(() => { const e = performance.getEntriesByName('first-contentful-paint')[0]; return e ? Math.round(e.startTime) : 0; }); await c.close(); return { fcp, t, kb: Math.round(k / 1024), n };
  };
  const shown = () => { const h = document.querySelector('#panel h2'); return !!h && getComputedStyle(document.getElementById('app')).display !== 'none'; };
  const J = [['home page', '', () => !!document.querySelector('#ctabs a')], ['calculator (power)', '#power.html', shown], ['guide (pmsguide)', '#pmsguide.html', shown], ['guide (waps)', '#waps.html', shown], ['3D model (ups3d)', '#ups3d.html', shown], ['simulator (upssim)', '#upssim.html', shown],
    ['search “blackout”: first answer', '', () => !!document.querySelector('#ctabs a'), async (p, t) => { await p.click('#q'); await p.keyboard.type('blackout'); await p.waitForFunction(() => !!document.querySelector('#dd .cols a'), null, { timeout: 90000, polling: 50 }); return Date.now() - t; }],
    ['search “purifier vibration”: full', '', () => !!document.querySelector('#ctabs a'), async (p, t) => { await p.click('#q'); await p.keyboard.type('purifier vibration'); await p.waitForFunction(() => (/separator|purifier/i.test((document.querySelector('#dd') || {}).textContent) && !/Searching/.test(document.querySelector('#dd').textContent)) && (!window.ETO.searchFull || window.ETO.searchFull()), null, { timeout: 90000, polling: 50 }); return Date.now() - t; }]];
  console.log(`${kb} kbit/s, ${rtt} ms delay, ${path.basename(root)}`); const o = {}; for (const [n, h, r, a] of J) { try { const x = await visit(h, r, a); o[n] = x; console.log(n.padEnd(36), a ? '' : `first picture ${(x.fcp / 1000).toFixed(1)} s`.padEnd(24), `ready ${(x.t / 1000).toFixed(1)} s`.padEnd(15), x.kb + ' KB'); } catch (e) { console.log(n, e.message.split('\n')[0]); } }
  await b.close(); srv.close();
})();
