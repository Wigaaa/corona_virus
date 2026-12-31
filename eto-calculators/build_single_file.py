#!/usr/bin/env python3
"""Build the handbook twice from the same sources:
  ETO-Handbook.html   everything in one file (tests, artifact, offline copy)
  site/               the website: a small index.html; pages, pictures, 3D library and word index are read when needed"""
import re, hashlib, pathlib, os, shutil, subprocess, datetime, base64, io, json
from concurrent.futures import ThreadPoolExecutor
outname = 'ETO-Handbook.html'
build = datetime.date.today().isoformat()
# optional code scrambling (minify + mangle) with terser: set TERSER=/path/to/terser or have it on PATH
terser = os.environ.get('TERSER') or shutil.which('terser')
def protect(js):
    if not terser:
        return js
    r = subprocess.run([terser, '--compress', '--mangle', '--comments', 'false'], input=js, capture_output=True, text=True)
    if r.returncode != 0:
        raise SystemExit('terser failed: ' + r.stderr[:500])
    return r.stdout

root = pathlib.Path(__file__).parent
subprocess.run(['python3', str(root / 'tools/build_search_index.py')], check=True)  # refresh the section search index
subprocess.run(['node', str(root / 'tools/build_faults.js')], check=True)  # refresh the list of alarms and symptoms
rd = lambda p: (root / p).read_text(encoding='utf-8')
# Cloudflare Web Analytics (cookieless). Public site token.
CF_BEACON = '<!-- Cloudflare Web Analytics --><script type=\'module\' src=\'https://static.cloudflareinsights.com/beacon.min.js\' data-cf-beacon=\'{"token": "a3d13539ab32447cb13b05362314cae0"}\'></script><!-- End Cloudflare Web Analytics -->'
idx = rd('index.html')
# the numbers on the home page, the About page and in README.md: counted from the code by tools/counts.js, never typed by hand
_n = json.loads(subprocess.run(['node', str(root / 'tools/counts.js')], check=True, capture_output=True, text=True).stdout)
def _put(name, text, pairs):  # every place must exist exactly once, so a changed page cannot keep an old number in silence
    new = text
    for pat, val in pairs:
        new, k = re.subn(pat, lambda m, v=val: m.group(0).replace(m.group(1), str(v)), new); assert k == 1, (name, pat, k)
    if new != text: (root / name).write_text(new, encoding='utf-8')
    return new
idx = _put('index.html', idx, [(r'id="%s">(\d+)<' % i, _n[k]) for i, k in dict(nPages='pages', nGuide='guides', sGuide='guides', nFigs='figs', nModels='models', sModels='models', nCalcs='calcs', sCalcs='calcs',
    nCalc='calcPages', nSims='sims', sSims='sims', gGuide='gGuide', gCalc='gCalc', gModel='gModel').items()])
_put('about.html', rd('about.html'), [(r'data-cnt="(\d+)" id="%s">\1<' % i, _n[k]) for i, k in dict(stC='calcs', stG='guides', stQ='quizzes', stS='standards').items()])
# the page “Handbook in numbers”: its data line
_st, _k = re.subn(r'/\*data\*/.*?/\*end\*/', lambda m: '/*data*/' + subprocess.run(['node', str(root / 'tools/counts.js'), 'data'], check=True, capture_output=True, text=True).stdout + '/*end*/', rd('assets/pages/stats.js')); assert _k == 1
if _st != rd('assets/pages/stats.js'): (root / 'assets/pages/stats.js').write_text(_st, encoding='utf-8')
_rd = rd('README.md')
_rd2, _k = re.subn(r'(?m)^\*\*\d+ pages · .*?-term glossary\*\*', '**{pages} pages · {calcPages} calculator pages ({calcs} calculators) + {guides} guides + {models} 3D models + {sims} simulators · {figs} interactive drawings · {quizzes} quizzes / {questions} questions · {standards} standards cited · {terms}-term glossary**'.format(**_n), _rd); assert _k == 1
if _rd2 != _rd: (root / 'README.md').write_text(_rd2, encoding='utf-8')
subprocess.run(['node', str(root / 'tools/progress.js')], check=True)  # the summary for the next work session: numbers, version, topics
print('home counters', _n)
css = rd('assets/style.css')
_part = r'/\*sim\.css.*?/\*end sim\.css\*/'; _slim = lambda c: re.sub(r'\n\s+', '\n', re.sub(r'\s*/\*.*?\*/', '', c, flags=re.S))
SIMCSS = _slim('\n'.join(re.findall(_part, css, re.S))); assert css.count('/*sim.css') == css.count('/*end sim.css*/') == 3
css_site = _slim(re.sub(_part, '', css, flags=re.S)); css = _slim(css)
fonts = rd('assets/fonts/fonts.css'); fonts = fonts[fonts.index('*/') + 3:]
mark = lambda b: hashlib.sha256(b if isinstance(b, bytes) else b.encode()).hexdigest()[:6]
extra_style = re.search(r'<style>(.*?)</style>', idx, re.S).group(1)
body = re.search(r'<body>(.*?)<script src="assets/common.js">', idx, re.S).group(1)
idx_script = re.search(r'<script>\n(.*?)</script>\s*</body>', idx, re.S).group(1)
about = rd('about.html')
about_body = re.search(r'<body>(.*?)<script>', about, re.S).group(1)
about_script = re.search(r'<script>\n(.*?)</script>\s*</body>', about, re.S).group(1)
about_body = about_body.replace('href="index.html"', 'href="#"')
body = body.replace('href="index.html"', 'href="#"')
# every link to a page file must become an in-file route (#page.html) in the single-file build
body = re.sub(r'href="([a-z0-9]+\.html)#([\w-]+)"', r'href="#\1:\2"', body)
body = re.sub(r'href="([a-z0-9]+\.html)"', r'href="#\1"', body)
about_body = re.sub(r'href="([a-z0-9]+\.html)"', r'href="#\1"', about_body)
idx_script = idx_script.replace('href="${p.f}"', 'href="#${p.f}"')
pages = [m for m in re.findall(r"\{ f: '([a-z0-9]+\.html)'", rd('assets/common.js'))]
pages += ['tips.html', 'stats.html', 'training.html']  # extra pages, not listed on the home grid
SITE_PAGES = {f: rd('assets/pages/%s.js' % f[:-5]) for f in pages}
SITE_PAGES['pmssim.html'] = rd('assets/simeasy.js') + '\n' + rd('assets/pmseasy.js') + '\n' + SITE_PAGES['pmssim.html']
SITE_PAGES['syncsim.html'] = rd('assets/simsound.js') + '\n' + rd('assets/simroom.js') + '\n' + rd('assets/simeasy.js') + '\n' + rd('assets/synccore.js') + '\n' + rd('assets/synceasy.js') + '\n' + SITE_PAGES['syncsim.html']
SITE_PAGES['startsim.html'] = rd('assets/simsound.js') + '\n' + rd('assets/simroom.js') + '\n' + rd('assets/startcore.js') + '\n' + rd('assets/startboard.js') + '\n' + rd('assets/startplan.js') + '\n' + rd('assets/simeasy.js') + '\n' + rd('assets/starteasy.js') + '\n' + SITE_PAGES['startsim.html']  # the simulator carries its calculation and its cabinet
EASY = ('plc', 'pid', 'prot', 'ef', 'mm', 'loop', 'avr', 'ups', 'sp', 'sg', 'bo', 'th')  # simulators with the simple screen (levels Easy, Normal, Expert)
for q in ('pid', 'plc', 'ef', 'prot', 'mm', 'loop', 'avr', 'ups', 'sp', 'sg', 'bo', 'th'): SITE_PAGES[q + 'sim.html'] = '\n'.join(rd('assets/%s.js' % f) for f in ('simsound', 'simroom') + (('simeasy',) if q in EASY else ()) + ('simshell',) + (('startboard',) if q == 'mm' else ()) + (q + 'core', q + 'rig') + ((q + 'easy',) if q in EASY else ()) + ('pages/%ssim' % q,))
TKIT = rd('assets/testkit.js')  # drawing kit of the Testing guides
assert '</script' not in TKIT
for js in SITE_PAGES.values(): assert '</script' not in js
with ThreadPoolExecutor(os.cpu_count() or 2) as ex: SAFE = dict(zip(pages, ex.map(protect, SITE_PAGES.values())))
COMMON = protect(rd('assets/common.js').replace("const BUILD = 'dev';", "const BUILD = '%s';" % build))
SHELL = ['<!doctype html>\n<!-- ETO Handbook – Marine Electrical Engineering, Guides & Tools. © 2026 Wagdy Mohamed Abdel Aziz (eto.wagdy@gmail.com). All rights reserved. Personal use only; copying, editing, selling or redistributing without the author\'s written permission is prohibited. -->\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="author" content="Wagdy Mohamed Abdel Aziz">\n<meta name="copyright" content="© 2026 Wagdy Mohamed Abdel Aziz. All rights reserved.">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n<meta name="description" content="Free ETO Handbook – marine &amp; offshore electrical engineering calculators, system guides, quizzes and tools for Electro-Technical Officers.">\n<meta property="og:type" content="website">\n<meta property="og:site_name" content="ETO Handbook">\n<meta property="og:title" content="ETO Handbook – Marine Electrical Engineering, Guides &amp; Tools">\n<meta property="og:description" content="Everything an ETO needs: calculators, system guides, quizzes and training simulators – free online.">\n<meta property="og:url" content="https://handbook.academy4eto.workers.dev/">\n<meta property="og:image" content="https://handbook.academy4eto.workers.dev/og-image.jpg">\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="627">\n<meta property="og:image:alt" content="ETO Handbook – Marine Electrical Engineering, Guides &amp; Tools">\n<meta name="twitter:card" content="summary_large_image">\n<meta name="twitter:image" content="https://handbook.academy4eto.workers.dev/og-image.jpg">\n<title>ETO Handbook – Marine Electrical Engineering, Guides &amp; Tools</title>\n', '<!--head-->', '<style>\n', fonts, css, '\n', extra_style, '\n</style>\n</head>\n<body>\n<div id="indexView">', body, '</div>\n<div id="aboutView" style="display:none">', about_body, '</div>\n<div id="app" style="display:none"></div>\n']
out = SHELL + ['<script>window.ETO_BUNDLE=true;</script>\n<script>\n', COMMON, '\n</script>\n<script>\n', protect(rd('assets/quiz.js')), '\n</script>\n<script>\n', protect(rd('assets/sources.js')), '\n</script>\n<script>\n', protect(rd('assets/v3d.js')), '\n</script>\n<script>\n', rd('assets/p3d.js'), '\n</script>\n<script>\n', protect(rd('assets/glossary.js')), '\n</script>\n<script>\n', rd('assets/searchidx.js'), '\n</script>\n<script>\n', rd('assets/faults.js'), '\n</script>\n<script>\n', protect(TKIT), '\n</script>\n']
for f in pages:
    out.append("<script>window.ETO_FILE='%s';</script>\n<script>\n%s\n</script>\n" % (f, SAFE[f]))
# 3D library: stored as plain text, read by assets/v3d.js only when a 3D model is opened
t3 = rd('assets/three.min.js')
assert '</script' not in t3 and '<!--' not in t3
out.append('<script type="text/plain" id="t3src">' + t3 + '</script>\n')
END = '<script>\n' + protect(about_script) + '\n</script>\n<script>\n' + protect(idx_script) + '\n</script>\n<script>ETO.start();</script>\n' + CF_BEACON + '\n</body>\n</html>\n'
out.append(END)
html = ''.join(out).replace('<!--head-->', '')
html = re.sub(r"@font-face\{[^}]*inter-latin-ext[^}]*\}\n", '', html)  # rare letters: the system font in the single file
html = re.sub(r'url\((assets/fonts/[\w-]+\.woff2)\)', lambda m: 'url(data:font/woff2;base64,%s)' % base64.b64encode((root / m.group(1)).read_bytes()).decode(), html)
for f in sorted((root / 'assets/home').glob('*.webp')):  # the pictures of the main page go into the single file
    pic = 'src="assets/home/%s"' % f.name; assert html.count(pic) == 1, f.name
    html = html.replace(pic, 'src="data:image/webp;base64,%s"' % base64.b64encode(f.read_bytes()).decode())
(root / outname).write_text(html, encoding='utf-8')
print(outname, 'written', 'build ' + build, 'scrambled' if terser else 'NOT scrambled (terser not found)', len(''.join(out)) // 1024, 'KB')

# ---------- website: site/ ----------
site = root / 'site'
if site.exists(): shutil.rmtree(site)
for d in ('assets/pages', 'assets/p3d/s', 'assets/home', 'assets/img', 'assets/fonts'): (site / d).mkdir(parents=True)
MARK = {}  # file -> mark of its content; an address with ?v=mark may be kept by the browser for a day, then it asks in the background (_headers)
def put(p, t):
    if p != 'index.html': MARK[p] = mark(t)
    (site / p).write_text(t, encoding='utf-8')
def send(src, to): shutil.copy(src, site / to); MARK[to] = mark(src.read_bytes())
def pics(t):  # pictures inside the text become files of their own
    def one(m):
        b = base64.b64decode(m.group(2)); n = 'assets/img/%s.%s' % (mark(b), {'jpeg': 'jpg'}.get(m.group(1), m.group(1))); (site / n).write_bytes(b); return n
    return re.sub(r'data:image/(jpeg|png|webp);base64,([A-Za-z0-9+/=]{4000,})', one, t)
stamp = lambda t: re.sub(r'(assets/(?:home/\w+\.webp|fonts/[\w-]+\.woff2))(?!\?)', lambda m: m.group(1) + '?v=' + MARK[m.group(1)], t)
for f in (root / 'assets/home').glob('*.webp'): send(f, 'assets/home/' + f.name)
for f in (root / 'assets/fonts').glob('*'):
    if f.suffix != '.css': send(f, 'assets/fonts/' + f.name)
# quiz questions go into the file of their page
QUIZ = json.loads(subprocess.run(['node', '-e', "global.window={};require(process.argv[1]);process.stdout.write(JSON.stringify(window.ETO_QUIZ))", str(root / 'assets/quiz.js')], check=True, capture_output=True, text=True).stdout)
for f in pages:
    q = QUIZ.pop(f[:-5], None)
    put('assets/pages/%s.js' % f[:-5], "window.ETO_FILE='%s';%s\n%s" % (f, '(window.ETO_QUIZ=window.ETO_QUIZ||{}).%s=%s;' % (f[:-5], json.dumps(q, ensure_ascii=False)) if q else '', stamp(pics(SAFE[f]))))
assert not QUIZ, 'quiz without a page: %s' % list(QUIZ)
put('assets/sources.js', protect(rd('assets/sources.js'))); put('assets/v3d.js', protect(rd('assets/v3d.js'))); put('assets/glossary.js', protect(rd('assets/glossary.js'))); put('assets/testkit.js', protect(TKIT)); put('assets/faults.js', rd('assets/faults.js')); put('assets/sim.css', SIMCSS); send(root / 'assets/three.min.js', 'assets/three.min.js')
# search: the section titles in one small file, the words inside the pages in a second one (word list sorted, first character = letters shared with the word before; then the distances between the sections that hold the word)
SX = json.loads(re.search(r'window\.ETO_SIDX = (\[.*\]);', rd('assets/searchidx.js'), re.S).group(1)); post = {}
for i, s in enumerate(SX):
    for w in s[3].split(): post.setdefault(w, []).append(i)
front, last, dist = [], '', []
for w in sorted(post):
    k = 0
    while k < min(9, len(last), len(w)) and last[k] == w[k]: k += 1
    front.append(str(k) + w[k:]); last = w; q = -1; d = []
    for i in post[w]: d.append(str(i - q - 1) if i - q - 1 else ''); q = i
    dist.append(','.join(d))
put('assets/searchidx.js', 'window.ETO_SIDX=' + json.dumps([s[:3] + [''] for s in SX], ensure_ascii=False, separators=(',', ':')) + ';')
put('assets/searchwords.js', '(function(W,P){var S=window.ETO_SIDX,A=S.map(function(){return[]}),p="";P=P.split(";");W.split(" ").forEach(function(x,i){var q=-1;p=p.slice(0,+x[0])+x.slice(1);P[i].split(",").forEach(function(d){q+=1+(+d);A[q].push(p)})});S.forEach(function(s,i){s[3]=A[i].join(" ")});window.ETO_SWORDS=1})(%s,"%s");' % (json.dumps(' '.join(front), ensure_ascii=False), ';'.join(dist)))
shutil.copy(root / 'marketing/og-image.jpg', site)
# still pictures of the 3D models: full size for the model page, small ones for the lists
from PIL import Image
P3D = json.loads(re.search(r'window\.ETO_P3D = (\{.*\});', rd('assets/p3d.js'), re.S).group(1))
def still(kv):
    k, u = kv; b = base64.b64decode(u.split(',', 1)[1]); (site / ('assets/p3d/%s.webp' % k)).write_bytes(b)
    im = Image.open(io.BytesIO(b)); im.resize((480, round(480 * im.height / im.width)), Image.LANCZOS).save(site / ('assets/p3d/s/%s.webp' % k), quality=74, alpha_quality=50, method=4)
with ThreadPoolExecutor(os.cpu_count() or 2) as ex: list(ex.map(still, P3D.items()))
ks = json.dumps(list(P3D))
# marks of all files, and reading ahead: when the address names a page, its files are asked for before the rest of this file has arrived
marks = ' '.join((p[13:-3] if p.startswith('assets/pages/') else '+' + p[7:]) + '=' + m for p, m in sorted(MARK.items()) if p.endswith(('.js', '.css')))
HEAD = '<script>window.ETO_H={};"%s".split(" ").forEach(function(x){x=x.split("=");ETO_H[x[0]]=x[1]});(function(){var f=(location.hash.match(/^#([a-z0-9]+)\\.html/)||[])[1],s=/(3d|sim)$/.test(f||""),u=/sim$/.test(f||"")&&USE[f.slice(0,-3)];if(!f||!ETO_H[f])return;document.documentElement.classList.add("deep");["+sources.js",f].concat(s?["+sim.css"]:[],/3d$/.test(f)||u?["+v3d.js"]:[],(u||[]).map(function(x){return x+"3d"}),f==="glossary"?"+glossary.js":[],/^(test(sw|mot|sens|comp|pow|pcb)|enginelaptop)$/.test(f)?"+testkit.js":[],f==="troubleshoot"?"+faults.js":[]).forEach(function(k){var l=document.createElement("link");l.rel="preload";l.as=/css$/.test(k)?"style":"script";l.href="assets/"+(k[0]==="+"?k.slice(1):"pages/"+k+".js")+"?v="+ETO_H[k];document.head.appendChild(l)})})();</script>\n' % marks
HEAD = HEAD.replace('USE[f', re.search(r'const SIMUSE = (\{.*\});', rd('assets/common.js')).group(1) + '[f', 1)
shell = pics(stamp(''.join(SHELL).replace(css, css_site, 1))).replace('<!--head-->', HEAD); assert css_site in shell and HEAD in shell
def small(m):  # phones get a smaller picture of the five main cards
    n = m.group(1); im = Image.open(root / 'assets/home' / (n + '.webp')); w = 400; to = site / ('assets/home/%s-s.webp' % n)
    im.resize((w, round(w * im.height / im.width)), Image.LANCZOS).save(to, quality=72, alpha_quality=50, method=6); h = mark(to.read_bytes())
    return '%s srcset="assets/home/%s-s.webp?v=%s 400w, assets/home/%s.webp?v=%s %dw" sizes="(max-width:600px) %s, 330px"' % (m.group(0), n, h, n, MARK['assets/home/%s.webp' % n], im.width, '94vw' if n == 'games' else '45vw')
shell, _k = re.subn(r'src="assets/home/(guides|calculators|models|simulators|games)\.webp\?v=\w+"', small, shell); assert _k == 5
put('_headers', '/assets/*\n  Cache-Control: public, max-age=86400, stale-while-revalidate=2592000\n')
put('index.html', shell + '<script>window.ETO_BUNDLE=window.ETO_LAZY=true;window.ETO_P3D={};window.ETO_T3D={};%s.forEach(function(k){ETO_P3D[k]="assets/p3d/"+k+".webp?v=%s";ETO_T3D[k]="assets/p3d/s/"+k+".webp?v=%s"});</script>\n<script>\n' % (ks, *[mark(rd('assets/p3d.js') + 'q74')] * 2) + stamp( COMMON + '\n</script>\n' + END))
n = [p for p in site.rglob('*') if p.is_file()]
print('site/ written', len(n), 'files', sum(p.stat().st_size for p in n) // 1024, 'KB, index.html', (site / 'index.html').stat().st_size // 1024, 'KB', 'scrambled' if terser else 'NOT scrambled')
