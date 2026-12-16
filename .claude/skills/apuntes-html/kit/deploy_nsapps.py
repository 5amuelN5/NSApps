#!/usr/bin/env python3
"""Publica el repositorio NSApps (nunezsouto.com) en el Worker «inicio» de Cloudflare.

Uso:  python3 deploy_nsapps.py RUTA_REPO [archivo_nuevo ...]

1. Intenta `npx wrangler deploy` (lo normal). Si funciona, vacía worker/bridge.json.
2. Si Cloudflare rechaza la subida de archivos estáticos (pasa en las sesiones en la nube de Claude: 401 en
   /workers/assets/upload), usa un «puente»: sube el código del Worker con los archivos nuevos dentro y conserva
   los estáticos que ya había (keep_assets). Los archivos del puente se apuntan en worker/bridge.json para que el
   siguiente puente los incluya también; el próximo `wrangler deploy` que funcione lo deja todo normal.
   Los archivos nuevos son rutas relativas al repositorio, p. ej.
   apuntes/4-empresa-y-tecnologia/1-cuatrimestre/x/index.html assets/catalog.js covers/x.jpg
"""
import json, os, re, subprocess, sys, tempfile, time

if len(sys.argv) < 2:
    sys.exit(__doc__)
R = os.path.abspath(sys.argv[1])
new = sys.argv[2:]
bridge_f = os.path.join(R, 'worker', 'bridge.json')
env = dict(os.environ)
env.setdefault('CLOUDFLARE_API_TOKEN', 'proxy-injected')  # en la nube el proxy pone la credencial real
API = 'https://api.cloudflare.com/client/v4'

def api(path):
    return json.loads(subprocess.check_output(['curl', '-s', API + path]))

acc = api('/accounts')['result'][0]['id']
env.setdefault('CLOUDFLARE_ACCOUNT_ID', acc)

for intento in range(4):  # Cloudflare limita la frecuencia (código 971): espera lo que pida y reintenta
    print('→ wrangler deploy…', flush=True)
    p = subprocess.run(['npx', '-y', 'wrangler@4', 'deploy'], cwd=R, env=env, capture_output=True, text=True)
    out = p.stdout + p.stderr
    if p.returncode == 0 or '971' not in out:
        break
    m = re.search(r'wait (\d+) second', out)
    w = int(m.group(1)) + 5 if m else 90
    print(f'  Cloudflare pide esperar {w} s…', flush=True)
    time.sleep(w)
if p.returncode == 0:
    json.dump([], open(bridge_f, 'w'))
    print(p.stdout[-800:])
    print('OK: publicado con wrangler. worker/bridge.json vaciado (súbelo al repositorio).')
    sys.exit(0)
if 'assets/upload' not in (p.stdout + p.stderr):
    print(p.stdout[-3000:], p.stderr[-3000:])
    sys.exit('wrangler falló por otro motivo: revisa el error de arriba.')

print('→ La subida de estáticos está bloqueada: uso el puente.', flush=True)
files = json.load(open(bridge_f)) if os.path.exists(bridge_f) else []
for f in new:
    f = f.lstrip('/')
    if f not in files:
        files.append(f)
for f in files:
    if not os.path.isfile(os.path.join(R, f)):
        sys.exit('No existe en el repositorio: ' + f)
CT = {'.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
      '.json': 'application/json', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png',
      '.webp': 'image/webp', '.webmanifest': 'application/manifest+json'}
TEXT = ('.html', '.js', '.css', '.json', '.svg', '.webmanifest', '.txt')
tmp = tempfile.mkdtemp()
imports, table, parts = [], [], []
for i, f in enumerate(files):
    ext = os.path.splitext(f)[1].lower()
    mod = f'f{i}.' + ('txt' if ext in TEXT else 'bin')
    imports.append(f"import F{i} from './{mod}';")
    url = '/' + f
    keys = [url]
    if url.endswith('/index.html'):
        keys.append(url[:-len('index.html')])
    for k in keys:
        table.append(f"  {json.dumps(k)}: [F{i}, {json.dumps(CT.get(ext, 'application/octet-stream'))}],")
    parts += ['-F', f"{mod}=@{os.path.join(R, f)};filename={mod};type={'text/plain' if ext in TEXT else 'application/octet-stream'}"]
wrapper = f"""// Puente temporal (deploy_nsapps.py): sirve desde el Worker los archivos de worker/bridge.json.
import inner from './worker.js';
{chr(10).join(imports)}
const FILES = {{
{chr(10).join(table)}
}};
export default {{
  fetch(request, env, ctx) {{
    const assets = {{
      fetch(req) {{
        const u = new URL(req.url);
        if (FILES[u.pathname + '/']) return new Response(null, {{ status: 307, headers: {{ location: u.pathname + '/' + u.search }} }});
        const f = FILES[u.pathname];
        if (f) return new Response(f[0], {{ headers: {{ 'content-type': f[1], 'cache-control': 'public, max-age=0, must-revalidate' }} }});
        return env.ASSETS.fetch(req);
      }},
    }};
    return inner.fetch(request, {{ ...env, ASSETS: assets }}, ctx);
  }},
}};
"""
open(os.path.join(tmp, 'index.js'), 'w').write(wrapper)
w = json.loads(subprocess.check_output(['node', '-e', 'const fs=require("fs");const t=fs.readFileSync(process.argv[1],"utf8").replace(/\\/\\/.*$/mg,"");console.log(JSON.stringify(eval("("+t+")")))', os.path.join(R, 'wrangler.jsonc')]))
a = w.get('assets', {})
meta = {'main_module': 'index.js', 'compatibility_date': w['compatibility_date'],
        'bindings': [{'type': 'assets', 'name': a.get('binding', 'ASSETS')}],
        'assets': {'config': {k: a[k] for k in ('html_handling', 'not_found_handling', 'run_worker_first') if k in a}},
        'keep_assets': True, 'observability': w.get('observability', {'enabled': True})}
open(os.path.join(tmp, 'meta.json'), 'w').write(json.dumps(meta))
cmd = ['curl', '-s', '-X', 'PUT', f"{API}/accounts/{acc}/workers/scripts/{w['name']}",
       '-F', f"metadata=@{tmp}/meta.json;type=application/json",
       '-F', f"index.js=@{tmp}/index.js;filename=index.js;type=application/javascript+module",
       '-F', f"worker.js=@{os.path.join(R, w['main'])};filename=worker.js;type=application/javascript+module"] + parts
for intento in range(4):
    res = json.loads(subprocess.check_output(cmd))
    if res.get('success') or not any(e.get('code') == 971 for e in res.get('errors') or []):
        break
    print('  Cloudflare pide esperar 90 s…', flush=True)
    time.sleep(90)
if not res.get('success'):
    sys.exit('Cloudflare rechazó el puente: ' + json.dumps(res.get('errors')))
json.dump(files, open(bridge_f, 'w'), indent=1)
print('OK: publicado con puente. Archivos servidos desde el Worker:')
for f in files:
    print('  /' + f)
print('Sube worker/bridge.json al repositorio junto con el resto de cambios.')
