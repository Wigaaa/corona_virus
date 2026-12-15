// Counts calculators for the home-page counter: sections on calculator pages that have at least one input.
// Runs common.js and the page files in a sandbox (bundle mode, so pages only register their config).
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const noop = new Proxy(function () {}, { get: (t, k) => k === Symbol.toPrimitive ? () => '' : noop, apply: () => noop, construct: () => noop });
const win = { ETO_BUNDLE: true, addEventListener() {}, matchMedia: () => ({ matches: false, addEventListener() {} }), localStorage: { getItem: () => null, setItem() {} },
  location: { hash: '', pathname: '/index.html', search: '' }, navigator: { userAgent: '' }, document: noop, setTimeout() {}, console };
win.window = win; win.self = win; win.globalThis = win;
const ctx = vm.createContext(win);
vm.runInContext(fs.readFileSync(path.join(root, 'assets/common.js'), 'utf8').replace('const BUNDLE = !!window.ETO_BUNDLE, REG = {};', 'const BUNDLE = true, REG = window.__REG = {};'), ctx);
const calc = win.ETO.PAGES.filter(p => p.t === 'calc').map(p => p.f);
let n = 0;
for (const f of calc) {
  win.ETO_FILE = f;
  vm.runInContext(fs.readFileSync(path.join(root, 'assets/pages', f.replace('.html', '.js')), 'utf8'), ctx);
  const cfg = win.__REG[f];
  if (!cfg) throw new Error('page did not register: ' + f);
  n += (cfg.calcs || []).filter(c => Array.isArray(c.inputs) && c.inputs.length).length;
}
process.stdout.write(String(n));
