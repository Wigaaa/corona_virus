#!/usr/bin/env python3
"""Build the handbook twice from the same sources:
  ETO-Handbook.html   everything in one file (tests, artifact, offline copy)
  site/               the website: a small index.html; pages, pictures, 3D library and word index are read when needed"""
import re, pathlib, os, shutil, subprocess, datetime, base64, io, json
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
print('home counters', _n)
css = rd('assets/style.css')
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
pages += ['tips.html', 'stats.html']  # extra pages, not listed on the home grid
SITE_PAGES = {f: rd('assets/pages/%s.js' % f[:-5]) for f in pages}
SITE_PAGES['pmssim.html'] = rd('assets/simeasy.js') + '\n' + rd('assets/pmseasy.js') + '\n' + SITE_PAGES['pmssim.html']
SITE_PAGES['syncsim.html'] = rd('assets/simsound.js') + '\n' + rd('assets/simroom.js') + '\n' + rd('assets/simeasy.js') + '\n' + rd('assets/synccore.js') + '\n' + rd('assets/synceasy.js') + '\n' + SITE_PAGES['syncsim.html']
SITE_PAGES['startsim.html'] = rd('assets/simsound.js') + '\n' + rd('assets/simroom.js') + '\n' + rd('assets/startcore.js') + '\n' + rd('assets/startboard.js') + '\n' + rd('assets/startplan.js') + '\n' + rd('assets/simeasy.js') + '\n' + rd('assets/starteasy.js') + '\n' + SITE_PAGES['startsim.html']  # the simulator carries its calculation and its cabinet
EASY = ('plc', 'pid', 'prot', 'ef', 'mm', 'loop', 'avr', 'ups')  # simulators with the simple screen (levels Easy, Normal, Expert)
for q in ('pid', 'plc', 'ef', 'prot', 'mm', 'loop', 'avr', 'ups'): SITE_PAGES[q + 'sim.html'] = '\n'.join(rd('assets/%s.js' % f) for f in ('simsound', 'simroom') + (('simeasy',) if q in EASY else ()) + ('simshell',) + (('startboard',) if q == 'mm' else ()) + (q + 'core', q + 'rig') + ((q + 'easy',) if q in EASY else ()) + ('pages/%ssim' % q,))
for js in SITE_PAGES.values(): assert '</script' not in js
with ThreadPoolExecutor(os.cpu_count() or 2) as ex: SAFE = dict(zip(pages, ex.map(protect, SITE_PAGES.values())))
COMMON = protect(rd('assets/common.js').replace("const BUILD = 'dev';", "const BUILD = '%s';" % build))
SHELL = ['<!doctype html>\n<!-- ETO Handbook – Marine Electrical Engineering, Guides & Tools. © 2026 Wagdy Mohamed Abdel Aziz (eto.wagdy@gmail.com). All rights reserved. Personal use only; copying, editing, selling or redistributing without the author\'s written permission is prohibited. -->\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="author" content="Wagdy Mohamed Abdel Aziz">\n<meta name="copyright" content="© 2026 Wagdy Mohamed Abdel Aziz. All rights reserved.">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n<meta name="description" content="Free ETO Handbook – marine &amp; offshore electrical engineering calculators, system guides, quizzes and tools for Electro-Technical Officers.">\n<meta property="og:type" content="website">\n<meta property="og:site_name" content="ETO Handbook">\n<meta property="og:title" content="ETO Handbook – Marine Electrical Engineering, Guides &amp; Tools">\n<meta property="og:description" content="Everything an ETO needs: calculators, system guides, quizzes and training simulators – free online.">\n<meta property="og:url" content="https://handbook.eto-wagdy-business.workers.dev/">\n<meta property="og:image" content="https://handbook.eto-wagdy-business.workers.dev/og-image.jpg">\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="627">\n<meta property="og:image:alt" content="ETO Handbook – Marine Electrical Engineering, Guides &amp; Tools">\n<meta name="twitter:card" content="summary_large_image">\n<meta name="twitter:image" content="https://handbook.eto-wagdy-business.workers.dev/og-image.jpg">\n<title>ETO Handbook – Marine Electrical Engineering, Guides &amp; Tools</title>\n<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap">\n<style>\n', css, '\n', extra_style, '\n</style>\n</head>\n<body>\n<div id="indexView">', body, '</div>\n<div id="aboutView" style="display:none">', about_body, '</div>\n<div id="app" style="display:none"></div>\n']
out = SHELL + ['<script>window.ETO_BUNDLE=true;</script>\n<script>\n', COMMON, '\n</script>\n<script>\n', protect(rd('assets/quiz.js')), '\n</script>\n<script>\n', protect(rd('assets/sources.js')), '\n</script>\n<script>\n', protect(rd('assets/v3d.js')), '\n</script>\n<script>\n', rd('assets/p3d.js'), '\n</script>\n<script>\n', protect(rd('assets/glossary.js')), '\n</script>\n<script>\n', rd('assets/searchidx.js'), '\n</script>\n']
for f in pages:
    out.append("<script>window.ETO_FILE='%s';</script>\n<script>\n%s\n</script>\n" % (f, SAFE[f]))
# 3D library: stored as plain text, read by assets/v3d.js only when a 3D model is opened
t3 = rd('assets/three.min.js')
assert '</script' not in t3 and '<!--' not in t3
out.append('<script type="text/plain" id="t3src">' + t3 + '</script>\n')
END = '<script>\n' + protect(about_script) + '\n</script>\n<script>\n' + protect(idx_script) + '\n</script>\n<script>ETO.start();</script>\n' + CF_BEACON + '\n</body>\n</html>\n'
out.append(END)
html = ''.join(out)
for f in sorted((root / 'assets/home').glob('*.webp')):  # the pictures of the main page go into the single file
    pic = 'src="assets/home/%s"' % f.name; assert html.count(pic) == 1, f.name
    html = html.replace(pic, 'src="data:image/webp;base64,%s"' % base64.b64encode(f.read_bytes()).decode())
(root / outname).write_text(html, encoding='utf-8')
print(outname, 'written', 'build ' + build, 'scrambled' if terser else 'NOT scrambled (terser not found)', len(''.join(out)) // 1024, 'KB')

# ---------- website: site/ ----------
site = root / 'site'
if site.exists(): shutil.rmtree(site)
for d in ('assets/pages', 'assets/p3d/s', 'assets/home'): (site / d).mkdir(parents=True)
put = lambda p, t: (site / p).write_text(t, encoding='utf-8')
# quiz questions go into the file of their page
QUIZ = json.loads(subprocess.run(['node', '-e', "global.window={};require(process.argv[1]);process.stdout.write(JSON.stringify(window.ETO_QUIZ))", str(root / 'assets/quiz.js')], check=True, capture_output=True, text=True).stdout)
for f in pages:
    q = QUIZ.pop(f[:-5], None)
    put('assets/pages/%s.js' % f[:-5], "window.ETO_FILE='%s';%s\n%s" % (f, '(window.ETO_QUIZ=window.ETO_QUIZ||{}).%s=%s;' % (f[:-5], json.dumps(q, ensure_ascii=False)) if q else '', SAFE[f]))
assert not QUIZ, 'quiz without a page: %s' % list(QUIZ)
put('assets/sources.js', protect(rd('assets/sources.js'))); put('assets/v3d.js', protect(rd('assets/v3d.js'))); put('assets/glossary.js', protect(rd('assets/glossary.js')))
shutil.copy(root / 'assets/searchidx.js', site / 'assets'); shutil.copy(root / 'assets/three.min.js', site / 'assets'); [shutil.copy(f, site / 'assets/home') for f in (root / 'assets/home').glob('*.webp')]
shutil.copy(root / 'marketing/og-image.jpg', site)
# still pictures of the 3D models: full size for the model page, small ones for the lists
from PIL import Image
P3D = json.loads(re.search(r'window\.ETO_P3D = (\{.*\});', rd('assets/p3d.js'), re.S).group(1))
def still(kv):
    k, u = kv; b = base64.b64decode(u.split(',', 1)[1]); (site / ('assets/p3d/%s.webp' % k)).write_bytes(b)
    im = Image.open(io.BytesIO(b)); im.resize((480, round(480 * im.height / im.width)), Image.LANCZOS).save(site / ('assets/p3d/s/%s.webp' % k), quality=80, method=4)
with ThreadPoolExecutor(os.cpu_count() or 2) as ex: list(ex.map(still, P3D.items()))
ks = json.dumps(list(P3D))
put('index.html', ''.join(SHELL) + '<script>window.ETO_BUNDLE=window.ETO_LAZY=true;window.ETO_P3D={};window.ETO_T3D={};%s.forEach(function(k){ETO_P3D[k]="assets/p3d/"+k+".webp";ETO_T3D[k]="assets/p3d/s/"+k+".webp"});</script>\n<script>\n' % ks + COMMON + '\n</script>\n' + END)
n = [p for p in site.rglob('*') if p.is_file()]
print('site/ written', len(n), 'files', sum(p.stat().st_size for p in n) // 1024, 'KB, index.html', (site / 'index.html').stat().st_size // 1024, 'KB', 'scrambled' if terser else 'NOT scrambled')
