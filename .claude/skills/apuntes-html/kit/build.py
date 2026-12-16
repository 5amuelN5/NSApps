#!/usr/bin/env python3
"""Compila una web de apuntes en un solo index.html.

Uso:  python3 build.py CARPETA_CURSO [--recolor] [--hue N]

CARPETA_CURSO contiene curso.js, data/T*.js, pdfs.json y, si hay simuladores propios, widgets.js y widgets.css.
La primera vez elige un color al azar y lo guarda en paleta.json (las siguientes compilaciones lo reutilizan).
--recolor elige otro color al azar; --hue N fuerza el tono (0-359).
El color al azar evita los tonos de las webs que ya existen (Privacidad 255, Ágiles 18, Sostenibilidad 165)
y los que pases en la variable APUNTES_EVITAR="120,300".
"""
import base64, colorsys, json, os, random, subprocess, sys

KIT = os.path.dirname(os.path.abspath(__file__))
args = [a for a in sys.argv[1:] if not a.startswith('--')]
if not args:
    sys.exit(__doc__)
C = os.path.abspath(args[0])
r = lambda f: open(f, encoding='utf-8').read()

# ---------- datos del curso ----------
info = json.loads(subprocess.check_output(['node', '-e', '''
global.DATA={};const fs=require("fs");const vm=require("vm");
const ctx={DATA:{}};vm.createContext(ctx);
vm.runInContext(fs.readFileSync(process.argv[1]+"/curso.js","utf8")+";this.COURSE=COURSE",ctx);
const C=ctx.COURSE;const out={temas:C.temas.map(t=>t.id),titulo:C.titulo,busqueda:C.busqueda,marca:C.marca,marcaSub:C.marcaSub,slides:{}};
for(const t of C.temas){vm.runInContext(fs.readFileSync(process.argv[1]+"/data/"+t.id+".js","utf8"),ctx);out.slides[t.id]=(ctx.DATA[t.id].slides||[]).map(s=>s[0])}
console.log(JSON.stringify(out))''', C]))

# ---------- paleta aleatoria ----------
def hx(h, s, l):
    rr, gg, bb = colorsys.hls_to_rgb((h % 360) / 360, l / 100, s / 100)
    return '#%02x%02x%02x' % (round(rr * 255), round(gg * 255), round(bb * 255))

def rgb(h, s, l):
    rr, gg, bb = colorsys.hls_to_rgb((h % 360) / 360, l / 100, s / 100)
    return '%d,%d,%d' % (round(rr * 255), round(gg * 255), round(bb * 255))

pfile = os.path.join(C, 'paleta.json')
force = next((int(a.split('=')[1]) for a in sys.argv if a.startswith('--hue=')), None)
if '--hue' in sys.argv:
    force = int(sys.argv[sys.argv.index('--hue') + 1])
if force is not None:
    hue = force % 360
elif os.path.exists(pfile) and '--recolor' not in sys.argv:
    hue = json.load(open(pfile))['hue']
else:
    # tonos ya usados por otras webs de apuntes: el nuevo se aleja al menos 30° de todos
    AVOID = [255, 18, 165] + [int(x) for x in os.environ.get('APUNTES_EVITAR', '').split(',') if x.strip()]
    ok = [h for h in range(360) if all(min(abs(h - a) % 360, 360 - abs(h - a) % 360) >= 30 for a in AVOID)]
    hue = random.choice(ok or list(range(360)))
json.dump({'hue': hue}, open(pfile, 'w'))
H = hue
light = (f' --bg:{hx(H,35,96)};--bg2:{hx(H,30,92.5)};--surface:#fff;--surface2:{hx(H,40,98.5)};--fg:{hx(H,30,10)};--muted:{hx(H,12,38)};'
         f'--faint:{hx(H,10,60)};--line:{hx(H,25,87)};--line2:{hx(H,30,92)};\n'
         f' --accent:{hx(H,72,44)};--accent2:{hx(H+40,78,44)};--ok:#14915a;--ok-soft:#dcf4e7;--bad:#d4372c;--bad-soft:#fde4e1;--warn:#b8740a;--warn-soft:#fff1d9;\n'
         f' --h1:{hx(H,45,7)};--h2:{hx(H,50,17)};--hfg:{hx(H,100,96)};--hmuted:{hx(H,30,76)};--g1:{hx(H+40,95,66)};--g2:{hx(H,95,63)};--g3:{hx(H-40,90,66)};--shrgb:{rgb(H,30,10)};')
dark = (f' --bg:{hx(H,35,5)};--bg2:{hx(H,32,7)};--surface:{hx(H,25,10)};--surface2:{hx(H,22,13)};--fg:{hx(H,30,93)};--muted:{hx(H,15,67)};'
        f'--faint:{hx(H,10,48)};--line:{hx(H,20,19)};--line2:{hx(H,22,14)};\n'
        f' --accent:{hx(H,92,68)};--accent2:{hx(H+40,90,66)};--ok:#4fd197;--ok-soft:#10291d;--bad:#ff8a7e;--bad-soft:#2f1717;--warn:#ffc35c;--warn-soft:#2c2210;')
n = len(info['temas'])
start = H + 180 / max(n, 2)
temas = [hx(start + k * 360 / max(n, 1), 68, 46) for k in range(n)]
PAL = {'hue': H, 'temas': temas, 'nav': [hx(H + k * 72, 68, 46) for k in range(5)],
       'confeti': [hx(H + 40, 95, 66), hx(H, 95, 63), hx(H - 40, 90, 66), '#ffd84d', '#4fd197', hx(H + 180, 70, 55)]}

# ---------- diapositivas ----------
pdfs = json.load(open(os.path.join(C, 'pdfs.json'))) if os.path.exists(os.path.join(C, 'pdfs.json')) else {}
cache = os.path.join(C, '.slides')
os.makedirs(cache, exist_ok=True)
IMG = {}
for tid, pages in info['slides'].items():
    n_ = tid[1:].lower()
    for p in sorted(set(pages)):
        out = f'{cache}/t{n_}_p{p}'
        if not os.path.exists(out + '.jpg'):
            if tid not in pdfs:
                sys.exit(f'Falta el PDF de {tid} en pdfs.json')
            subprocess.check_call(['pdftoppm', '-f', str(p), '-l', str(p), '-singlefile', '-jpeg', '-jpegopt', 'quality=62',
                                   '-scale-to', '1000', pdfs[tid], out])
        IMG[f't{n_}_p{p}'] = 'data:image/jpeg;base64,' + base64.b64encode(open(out + '.jpg', 'rb').read()).decode()

# ---------- ensamblado ----------
esc = lambda s: (s or '').replace('&', '&amp;').replace('"', '&quot;').replace('<', '&lt;')
head = r(f'{KIT}/head.html')
head = (head.replace('/*@@PAL_LIGHT@@*/', light).replace('/*@@PAL_DARK@@*/', dark)
        .replace('@@TITLE@@', esc(info['titulo'])).replace('@@SEARCH@@', esc(info['busqueda']))
        .replace('@@BRAND@@', esc(info['marca'])).replace('@@BRANDSUB@@', esc(info['marcaSub'])))
wcss = os.path.join(C, 'widgets.css')
head = head.replace('/*@@WIDGET_CSS@@*/', r(wcss) if os.path.exists(wcss) else '')
eng = r(f'{KIT}/engine.js')
wjs = os.path.join(C, 'widgets.js')
eng = eng.replace('/*@@WIDGETS@@*/', r(wjs) if os.path.exists(wjs) else '')
html = head + '<script>\nconst DATA={};\nconst CASOS=[];\nconst PAL=' + json.dumps(PAL) + ';\n' + r(f'{C}/curso.js') + '\n'
cdir = os.path.join(C, 'casos')
if os.path.isdir(cdir):  # casos prácticos: primero los oficiales (oficial*.js), luego el resto por orden alfabético
    for f in sorted(os.listdir(cdir), key=lambda x: (not x.startswith('oficial'), x)):
        if f.endswith('.js'):
            html += r(os.path.join(cdir, f)) + '\n'
for tid in info['temas']:
    html += r(f'{C}/data/{tid}.js') + '\n'
html += 'const IMG=' + json.dumps(IMG) + ';\n' + r(f'{KIT}/assemble.js') + '</script>\n<script>\n' + eng + '</script>\n</body>\n</html>\n'
open(os.path.join(C, 'index.html'), 'w', encoding='utf-8').write(html)
print(f'OK {C}/index.html · tono {H} · {len(IMG)} diapositivas · {len(html.encode()) // 1024} KB')
