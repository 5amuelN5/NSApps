// Genera index.html para la portada y cada carpeta de assets/catalog.js.
// Uso: node tools/hub-pages.mjs
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'assets/catalog.js'), 'utf8'), ctx);
const { FOLDERS } = ctx.window.NS_CATALOG;
const F = Object.fromEntries(FOLDERS.map((f) => [f.path, f]));
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const page = (folder) => {
  const f = F[folder];
  const title = f ? `${f.name} · Núñez Souto` : 'Núñez Souto · Herramientas, juegos y apuntes';
  const desc = f ? f.desc : 'Herramientas, juegos y apuntes de los Núñez Souto. Todo se abre en el navegador, sin instalar nada.';
  return `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#0D0E10">
<meta name="color-scheme" content="dark light">
<script>/* tema guardado en todos los subdominios */try{if(/(?:^|; )ns_theme=light/.test(document.cookie)){document.documentElement.dataset.theme='light';document.querySelector('meta[name=theme-color]').content='#F5F4EF'}}catch(e){}</script>
<link rel="icon" type="image/svg+xml" href="/assets/logo.svg">
<link rel="icon" type="image/png" sizes="32x32" href="/icons/favicon-32.png">
<link rel="apple-touch-icon" href="/icons/apple-touch-icon.png">
<link rel="manifest" href="/manifest.webmanifest">
<meta name="apple-mobile-web-app-title" content="Núñez Souto">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Núñez Souto">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="https://www.nunezsouto.com/icons/og.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Schibsted+Grotesk:wght@400..700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/hub.css?v=11">
</head>
<body data-folder="${esc(folder)}">
<main id="main" tabindex="-1"></main>
<noscript><p style="padding:40px;text-align:center">Esta página necesita JavaScript para mostrar su contenido.</p></noscript>
<script src="/assets/catalog.js?v=11"></script>
<script src="/assets/photos.js?v=11"></script>
${folder ? '' : '<script src="/assets/facts.js?v=11"></script>\n'}<script src="/assets/hub.js?v=11"></script>
</body>
</html>
`;
};

for (const folder of ['', ...FOLDERS.map((f) => f.path)]) {
  const dir = path.join(root, folder);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), page(folder));
  console.log('ok', '/' + (folder ? folder + '/' : ''));
}
