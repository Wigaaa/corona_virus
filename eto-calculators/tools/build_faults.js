// Builds assets/faults.js – every alarm and symptom of the handbook in one list, for “Search by alarm or symptom” and the home search.
// Nothing is written here: the rows are read from the fault tables of the guides (columns like “Symptom | Likely causes | Checks”) and from the
// Troubleshooting Assistant. Run by build_single_file.py.   node tools/build_faults.js [list]
const fs = require('fs'), path = require('path'), vm = require('vm'), root = path.join(__dirname, '..'), rd = f => fs.readFileSync(path.join(root, f), 'utf8');
const noop = new Proxy(function () {}, { get: (t, k) => k === Symbol.toPrimitive ? () => '' : noop, apply: () => noop, construct: () => noop });
const win = { ETO_BUNDLE: true, innerWidth: 1200, innerHeight: 900, addEventListener() {}, matchMedia: () => ({ matches: false, addEventListener() {} }), localStorage: { getItem: () => null, setItem() {} }, MutationObserver: function () { this.observe = () => {}; }, location: { hash: '', pathname: '/index.html', search: '' }, navigator: { userAgent: '' }, document: noop, setTimeout() {}, console };
win.window = win.self = win.globalThis = win; let KB = null; win.ETO_GRAB = k => { KB = k; };
const ctx = vm.createContext(win), run = (f, t) => vm.runInContext(t || rd(f), ctx, { filename: f });
run('assets/common.js', rd('assets/common.js').replace('const BUNDLE = !!window.ETO_BUNDLE, REG = {};', 'const BUNDLE = true, REG = window.__REG = {};')); run('assets/glossary.js'); run('assets/sources.js'); run('assets/testkit.js');
const strip = h => String(h).replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<br\s*\/?>|<\/li>|<\/p>/g, ' ').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
// first column: what you see. The second is the cause, unless the table has only two columns and the second tells where to look
const SEE = /^(symptom|what you see|problem|alarm|alarm \(typical.*|fault)$/i, SKIP = /^troubleshoot$/, NOT = /typical effect|effect|typical action|purpose|sensor/i;
// practise it: page, start of the symptom, simulator:lesson. Written one by one, only where the lesson really shows this fault. A text that is no longer in the guide stops the build.
const PR = `
starters|Motor will not start, contactor|start:volt
starters|Contactor pulls in but drops out|start:open
starters|Contactor chatters or hums|start:load
starters|Overload trips during start|start:trip
starters|Overload trips while running|start:trip
starters|Star-delta: large current|start:star
starters|Star-delta: motor runs in star|start:delta
starters|Low insulation resistance on a motor|mm:ins
steering|Rudder does not follow in FU mode but|sg:nfu
steering|Rudder moves slowly|sg:time
steering|Phase failure alarm on steering gear|sg:phase
steering|Hydraulic low-level|sg:pipe
steering|Rudder indicator disagrees|sg:ind
singlephase|Motor hums but does not turn, shaft is free|sp:scap
singlephase|Motor is silent, no hum|mm:wind
singlephase|Starts only when turned by hand|sp:open
singlephase|Earth fault alarm when the motor starts|sp:earth
singlephase|Motor hums, shaft is hard to turn|sp:jam
singlephase|Starts, then trips after some seconds|sp:stuck
singlephase|Starts slowly and only without load|sp:volt
singlephase|Runs, but hot and weak|sp:rcap
singlephase|Does not start again after a short stop|sp:quick
singlephase|Turns the wrong way after repair|sp:rev
troubleshoot|Motor will not start|start:volt
troubleshoot|Motor hums but does not turn|start:phase
troubleshoot|Overload relay trips repeatedly|start:trip
troubleshoot|Earth fault / low insulation on motor|mm:ins
troubleshoot|Runs at speed but no|avr:flash
troubleshoot|Voltage too low / too high|avr:sep
troubleshoot|Will not synchronize|sync:close
troubleshoot|Generator / bus earth fault|ef:gen
troubleshoot|UPS on bypass|ups:over
troubleshoot|Battery fault / short autonomy|ups:block
troubleshoot|Over-temperature / fan alarm|ups:hot
troubleshoot|Nuisance / unexplained trips|prot:load
troubleshoot|Low insulation / earth fault alarm|ef:loc
dieselgen|No voltage build-up|avr:flash
dieselgen|Voltage high or unstable|avr:sens
dieselgen|Will not share kW|sync:share
dieselgen|Will not share kVAr|avr:droop
dieselgen|Will not synchronise|sync:close
switchboards|Nuisance tripping of feeder|prot:load
switchboards|Earth fault alarm (IMD low)|ef:loc
switchboards|Synchronising fails|sync:close
switchboards|ESB not taking load|bo:three
switchboards|Hot spot on thermography|th:lug
switchboards|Preferential trip operated|pms:trip
pmsguide|Generator starts but does not synchronise|sync:equal
pmsguide|Breaker will not close after sync|sync:close
pmsguide|Unequal kW sharing|sync:share
pmsguide|Unequal kVAr|avr:droop
pmsguide|Heavy consumer blocked|pms:reserve
pmsguide|No automatic recovery|bo:total
protrelays|Nuisance trip of a feeder|prot:load
protrelays|Upstream breaker trips|prot:first
upsguide|UPS on static bypass|ups:over
upsguide|UPS on battery|ups:supply
upsguide|Short autonomy|ups:block
upsguide|Battery overheating|ups:hot
upsguide|Frequent UPS fan|ups:hot
pidcontrol|PV swings|pid:hunt
pidcontrol|PV slow to return|pid:pband
pidcontrol|PV settles but not|pid:integ
pidcontrol|Output jumps about|pid:deriv
ctrlvalves|Loop cycles, valve moves in jumps|pid:stick
iasplc|AI reads 0 mA|loop:wire
deckmach|4–20 mA pressure signal reads zero|loop:wire
levelflow|Hydrostatic level drifts|loop:zero
aircomp|Compressor will not start|plc:b1
aircomp|Will not stop / unload|plc:unl
aircomp|Motor overload trip at start|plc:unl
aircomp|Auto drain solenoid|plc:drn
pumps|Low insulation resistance|mm:ins
pumps|Pump did not restart after blackout|bo:flush
craneguide|Earth fault when crane slews|ef:cg
slipringguide|Earth fault only when the crane turns|ef:cg
reefer|Earth fault alarm on the reefer|ef:loc
galley|Low insulation alarm when|ef:cg
laundry|Low insulation alarm with|ef:cg
hotwater|Earth fault alarm when heater|ef:cg
cabinelec|Earth-fault alarm, traced|ef:down
lightingguide|Earth fault alarm on lighting|ef:lv
navlights|Earth fault alarm when lights|ef:cg
rawwater|Earth fault alarm on IMD|ef:cg
jetting|Earth fault alarm on start|ef:cg
thrusterpod|Earth fault alarm|ef:loc
dppower|Earth fault on a DP supply|ef:loc
dppower|Two sets do not share load|sync:share`.trim().split('\n').map(l => l.split('|'));
const rows = [], pages = win.ETO.PAGES.filter(p => p.t === 'guide'); win.ETO.v3d = { model: () => '' };
for (const p of pages) {
  const k = p.f.slice(0, -5); win.ETO_FILE = p.f; run('assets/pages/' + k + '.js'); if (SKIP.test(k)) continue;
  for (const c of win.__REG[p.f].calcs || []) {
    const v = {}; (c.inputs || []).forEach(i => { v[i.k] = i.v; }); const r = c.run ? c.run(v) : null, h = (c.fig ? c.fig() : '') + (r ? r.html : '');
    for (const t of h.matchAll(/<table[\s\S]*?<\/table>/g)) {
      const T = [...t[0].matchAll(/<tr[\s\S]*?<\/tr>/g)].map(x => [...x[0].matchAll(/<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/g)].map(y => strip(y[1]))), H = T[0] || [];
      if (!SEE.test(H[0] || '') || H.length < 2 || H.some(x => NOT.test(x))) continue;
      T.slice(1).filter(x => x[0] && x[1]).forEach(x => rows.push([k, c.id, x[0], H.length > 2 ? (H.length > 3 ? x.slice(1, -1).join('. ') : x[1]) : /look|check/i.test(H[1]) ? '' : x[1], H.length > 2 ? x[x.length - 1] : /look|check/i.test(H[1]) ? x[1] : '']));
    }
  }
}
for (const [id, e] of Object.entries(KB)) for (const [s, x] of Object.entries(e.sym)) rows.push(['troubleshoot', id + '~' + s, x.t, x.c.slice(0, 4).join('; '), x.k.slice(0, 5).join('; ')]);
const seen = new Set(), out = rows.filter(r => { const k = r[0] + r[2]; if (seen.has(k)) return false; seen.add(k); return true; }).map(r => { const q = PR.find(x => x[0] === r[0] && r[2].startsWith(x[1])); if (q) q.n = 1; return q ? r.concat(q[2]) : r; });
PR.forEach(x => { if (!x.n) throw new Error('symptom not found: ' + x.join(' | ')); });
for (const r of out) if (r[5]) { const [s, l] = r[5].split(':'); if (!win.ETO_LEARN[s].l.some(x => x[0] === l)) throw new Error('no lesson ' + r[5]); }
if (process.argv[2] === 'list') { out.forEach(r => console.log(r.join(' | ').slice(0, 260))); process.exit(); }
const js = '/* Generated by tools/build_faults.js – do not edit. [page, section, symptom, causes, first checks, simulator:lesson] */\nwindow.ETO_FAULTS = [\n' + out.map(r => JSON.stringify(r)).join(',\n') + '];\n';
fs.writeFileSync(path.join(root, 'assets/faults.js'), js); console.log('faults.js', out.length, 'symptoms from', new Set(out.map(r => r[0])).size, 'pages', js.length >> 10, 'KB,', out.filter(r => r[5]).length, 'with a lesson');
