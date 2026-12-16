// Construye la web:
//   dist/                 → la web lista para subir (index.html + assets/ con el código partido por páginas)
//   preview/web.html      → un único HTML con todo dentro, para abrir con doble clic sin servidor
// Uso: node build.mjs            (una vez)
//      node build.mjs --serve    (servidor local en http://localhost:8000 que reconstruye al guardar)
import * as esbuild from 'esbuild';
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, existsSync } from 'node:fs';
import vm from 'node:vm';

const serve = process.argv.includes('--serve');
// copia del catálogo de nunezsouto.com (por si en la visita no se puede leer el publicado)
const hub = { window: {} }; vm.runInNewContext(readFileSync('../../assets/catalog.js', 'utf8'), hub);
const common = { define: { CATALOGO: JSON.stringify(hub.window.NS_CATALOG) }, bundle: true, minify: !serve && !process.env.SIN_MINIFICAR, target: 'es2020', legalComments: 'none', logLevel: 'info', loader: { '.webp': 'dataurl', '.jpg': 'dataurl' } };

rmSync('dist', { recursive: true, force: true });
mkdirSync('dist/assets', { recursive: true });
writeFileSync('dist/index.html', readFileSync('index.html', 'utf8'));
if (existsSync('public')) cpSync('public', 'dist', { recursive: true });

const site = {
  ...common, entryPoints: { main: 'src/main.js', style: 'src/styles/style.css' }, outdir: 'dist/assets',
  format: 'esm', splitting: true, chunkNames: 'chunks/[name]-[hash]',
  // las portadas de proyectos van como archivos aparte (en la vista previa de un solo archivo, dentro del HTML)
  loader: { ...common.loader, '.jpg': 'file' }, assetNames: 'chunks/[name]-[hash]', publicPath: '/assets',
};

if (serve) {
  const c = await esbuild.context(site);
  await c.watch();
  const { port } = await c.serve({ servedir: 'dist', port: 8000 });
  console.log(`\n  Web en http://localhost:${port}\n`);
} else {
  const { metafile } = await esbuild.build({ ...site, metafile: true });
  // versión en las rutas sin hash para que el navegador no use una copia vieja tras publicar
  const v = Date.now().toString(36);
  // precarga en paralelo todo lo que necesita la portada (three, código común y el bingo) en vez de en cascada
  const outs = metafile.outputs, rel = p => './' + p.replace(/^dist\//, '');
  const statics = p => (outs[p]?.imports || []).filter(i => i.kind === 'import-statement').map(i => i.path);
  const inicio = Object.keys(outs).find(p => outs[p].entryPoint === 'src/scenes/inicio/index.js');
  const pre = [...new Set([...statics('dist/assets/main.js'), inicio, ...statics(inicio)])].filter(Boolean);
  const links = pre.map(p => `<link rel="modulepreload" href="${rel(p)}">`).join('\n');
  writeFileSync('dist/index.html', readFileSync('dist/index.html', 'utf8')
    .replace(/\.\/assets\/(main\.js|style\.css)/g, (m) => `${m}?v=${v}`)
    .replace(/(<link rel="modulepreload" href="\.\/assets\/main\.js[^"]*">)/, (m) => `${m}\n${links}`));
  // versión de un solo archivo (las páginas se cargan dentro del mismo HTML)
  const one = await esbuild.build({ ...common, entryPoints: ['src/main.js'], format: 'iife', write: false, logLevel: 'warning' });
  const js = one.outputFiles[0].text.replace(/<\/script/gi, '<\\/script');
  const css = readFileSync('dist/assets/style.css', 'utf8');
  let html = readFileSync('index.html', 'utf8')
    .replace(/<link rel="stylesheet" href="\.\/assets\/style\.css">/, () => `<style>${css}</style>`)
    .replace(/<link rel="modulepreload"[^>]*>\n?/, '')
    .replace(/<script type="module" src="\.\/assets\/main\.js"><\/script>/, () => `<script>${js}</script>`);
  mkdirSync('preview', { recursive: true });
  writeFileSync('preview/web.html', html);
  console.log('preview/web.html', (html.length / 1024).toFixed(0) + ' KB');
}
