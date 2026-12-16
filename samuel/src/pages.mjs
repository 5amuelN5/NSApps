// Genera las páginas planas de samuel.nunezsouto.com a partir de los datos del CV (src/scenes/sobre-mi/cv.js)
// y del catálogo de nunezsouto.com (assets/catalog.js):
//   ../public/index.html                  la entrada: foto, bienvenida y elección entre la versión creativa y la formal
//   ../public/formal/index.html           la versión formal: una web clásica con el CV y los proyectos
//   ../public/cv-samuel-nunez-souto.pdf   el CV en PDF (solo «Sobre mí»), impreso con el Chromium de Playwright
//   ../public/foto.webp                   la foto, más pequeña
// La versión creativa (el bingo 3D) la compila build.mjs y se publica en ../public/creativa/.
// Uso: node pages.mjs
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { createRequire } from 'node:module';
import vm from 'node:vm';
import { PERSON, ABOUT, JOBS, SKILLS, STUDY, QUALITIES, monthName } from './src/scenes/sobre-mi/cv.js';

const OUT = '../public', SITE = 'https://samuel.nunezsouto.com', HUB = 'https://nunezsouto.com';
const PDF = 'cv-samuel-nunez-souto.pdf';
const hub = { window: {} }; vm.runInNewContext(readFileSync('../../assets/catalog.js', 'utf8'), hub);
const CAT = hub.window.NS_CATALOG;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ROLE = 'Estudiante de Empresa y Tecnología en CUNEF';
const V = Date.now().toString(36);

const FONTS = `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Oswald:wght@500;600&family=Source+Serif+4:opsz,wght@8..60,400;8..60,600&display=swap" rel="stylesheet">`;
const head = ({ title, desc, path, theme }) => `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="${theme}">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${SITE}${path}">
<link rel="icon" type="image/svg+xml" href="/logo.svg">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/manifest.webmanifest">
<meta property="og:type" content="profile">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${SITE}${path}">
<meta property="og:image" content="${SITE}/og.jpg?v=sn2">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Samuel Núñez Souto, con su monograma SN">
<meta property="og:site_name" content="Samuel Núñez Souto">
<meta property="og:locale" content="es_ES">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${SITE}/og.jpg?v=sn2">
${FONTS}`;

/* ---------- textos comunes ---------- */
const dates = j => `${monthName(j.from)} – actualidad`;
const DESC = 'Samuel Núñez Souto: estudiante de Empresa y Tecnología en CUNEF, CTO de Doyfi, en prácticas en Azenea y en el equipo de ZARA desde 2022. Su CV y sus proyectos.';
const ICON = {
  dl: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 3v12m0 0-5-5m5 5 5-5M4 19h16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 12h14m0 0-6-6m6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};

/* gráfico de velas (de fondo en la entrada y en la cabecera de la versión formal) */
const FX = `
/* gráfico de velas de forex inventado que se desplaza a la izquierda; con «reducir movimiento» se queda quieto */
document.querySelectorAll('canvas[data-fx]').forEach(c => {
  const x = c.getContext('2d');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const W = 14, candles = []; let price = 1.0850, w = 0, h = 0, off = 0, last = 0;
  function next() {
    const o = price, drift = (Math.random() - .5) * .0016 + Math.sin(candles.length / 23) * .00025;
    const cl = o + drift, hi = Math.max(o, cl) + Math.random() * .0006, lo = Math.min(o, cl) - Math.random() * .0006;
    price = cl; candles.push({ o, c: cl, hi, lo });
  }
  function size() {
    const r = Math.min(devicePixelRatio || 1, 1.5);
    w = c.clientWidth; h = c.clientHeight; c.width = w * r; c.height = h * r; x.setTransform(r, 0, 0, r, 0, 0);
    while (candles.length < w / W + 4) next();
  }
  function draw() {
    x.clearRect(0, 0, w, h);
    const view = candles.slice(-Math.ceil(w / W) - 3);
    let mn = Infinity, mx = -Infinity; for (const k of view) { mn = Math.min(mn, k.lo); mx = Math.max(mx, k.hi); }
    const pad = (mx - mn) * .25, Y = v => h * .15 + (1 - (v - mn + pad) / (mx - mn + 2 * pad)) * h * .7;
    // media móvil
    x.beginPath(); x.strokeStyle = 'rgba(237,230,216,.55)'; x.lineWidth = 2;
    view.forEach((k, i) => { const a = view.slice(Math.max(0, i - 8), i + 1), m = a.reduce((s, q) => s + q.c, 0) / a.length, px = i * W - off + W / 2; i ? x.lineTo(px, Y(m)) : x.moveTo(px, Y(m)); });
    x.stroke();
    view.forEach((k, i) => {
      const px = i * W - off, up = k.c >= k.o;
      x.fillStyle = x.strokeStyle = up ? 'rgba(70,190,140,.9)' : 'rgba(220,90,80,.9)';
      x.lineWidth = 1.5; x.beginPath(); x.moveTo(px + W / 2, Y(k.hi)); x.lineTo(px + W / 2, Y(k.lo)); x.stroke();
      const y1 = Y(Math.max(k.o, k.c)), y2 = Y(Math.min(k.o, k.c)); x.fillRect(px + 3, y1, W - 6, Math.max(2, y2 - y1));
    });
  }
  function loop(t) {
    if (!document.hidden) {
      const dt = Math.min(64, t - (last || t)); off += dt * .012;   // unos 12 px por segundo
      while (off >= W) { off -= W; next(); if (candles.length > 600) candles.splice(0, 200); }
      draw();
    }
    last = t; requestAnimationFrame(loop);
  }
  size(); addEventListener('resize', () => { size(); draw(); });
  still ? draw() : requestAnimationFrame(loop);
});
`;

/* ---------- 1. la entrada ---------- */
const entrada = `${head({ title: 'Samuel Núñez Souto', desc: DESC, path: '/', theme: '#000000' })}
<script>/* los enlaces antiguos a las salas (#/sobre-mi, #/proyectos) siguen funcionando: van a la versión creativa */if(/^#\\/./.test(location.hash))location.replace('/creativa/'+location.hash)</script>
<style>
:root{color-scheme:dark;--bg:#000;--ink:#EDE6D8;--ink2:rgba(237,230,216,.72);--ink3:rgba(237,230,216,.55);--line:rgba(237,230,216,.22)}
*{box-sizing:border-box}
html,body{margin:0;min-height:100%;background:var(--bg);color:var(--ink);font:400 16px/1.55 "Geist",system-ui,sans-serif;-webkit-font-smoothing:antialiased}
body{min-height:100svh;display:grid;place-items:center;padding:clamp(28px,6vh,64px) 20px;background:radial-gradient(ellipse 70% 55% at 50% 0%,rgba(255,226,170,.10),transparent 70%),var(--bg)}
main{position:relative;z-index:1;width:min(640px,100%);text-align:center;animation:in .8s ease both}
/* fondo: un gráfico de forex que avanza despacio, muy difuminado para que no distraiga */
#fx{position:fixed;inset:-40px;width:calc(100% + 80px);height:calc(100% + 80px);z-index:0;pointer-events:none;filter:blur(3.5px);opacity:.3}
body::after{content:'';position:fixed;inset:0;z-index:0;pointer-events:none;background:radial-gradient(ellipse 50% 62% at 50% 50%,rgba(0,0,0,.72),transparent 80%)}
@keyframes in{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
.foto{width:clamp(112px,26vw,148px);height:auto;aspect-ratio:1;border-radius:50%;object-fit:cover;object-position:50% 18%;display:block;margin:0 auto 22px;border:1px solid var(--line);box-shadow:0 0 0 8px rgba(237,230,216,.04)}
.kick{margin:0 0 10px;font:500 12px/1.3 "Oswald",sans-serif;letter-spacing:.26em;text-transform:uppercase;color:var(--ink3)}
h1{margin:0;font:600 clamp(32px,6.4vw,52px)/1.08 "Oswald",sans-serif;letter-spacing:.02em;text-transform:uppercase}
.lead{margin:18px auto 0;max-width:33em;text-align:center;text-wrap:balance;line-height:1.65;}
/* en pirámide invertida: cada línea más corta que la anterior, nunca más ancha que el título */
@media (min-width:640px){.lead span{display:block;white-space:nowrap}}
.lead{color:var(--ink2);font-size:clamp(15px,2.2vw,17px)}
.choose{margin:28px 0 0;font:500 12px/1.3 "Oswald",sans-serif;letter-spacing:.24em;text-transform:uppercase;color:var(--ink3)}
.opts{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:14px;text-align:left}
.opt{display:flex;flex-direction:column;justify-content:center;min-height:64px;padding:0 22px;border:1px solid var(--line);border-radius:14px;color:inherit;text-decoration:none;background:rgba(237,230,216,.03);transition:border-color .2s,background .2s,transform .2s}
.opt:hover,.opt:focus-visible{border-color:var(--ink);background:rgba(237,230,216,.08);transform:translateY(-2px);outline:none}
.opt:focus-visible{box-shadow:0 0 0 3px rgba(237,230,216,.35)}
.opt b{display:flex;align-items:center;justify-content:space-between;gap:10px;font:600 18px/1.1 "Oswald",sans-serif;letter-spacing:.08em;text-transform:uppercase}
.opt span{color:var(--ink2);font-size:14px;line-height:1.45}
.cv{display:inline-flex;align-items:center;gap:10px;margin-top:22px;min-height:48px;padding:0 22px;border-radius:999px;background:var(--ink);color:#15130f;text-decoration:none;font:600 14px/1 "Geist",sans-serif;letter-spacing:.02em;transition:background .2s}
.cv:hover{background:#fff}.cv:focus-visible{outline:2px solid var(--ink);outline-offset:3px}
@media (max-width:560px){.opts{grid-template-columns:1fr}}
@media (prefers-reduced-motion:reduce){main{animation:none}.opt{transition:none}}
</style>
</head>
<body>
<canvas id="fx" data-fx aria-hidden="true"></canvas>
<main>
  <img class="foto" src="/foto.webp?v=${V}" alt="Foto de Samuel Núñez Souto" width="480" height="480">
  <h1>Bienvenido a mi página personal</h1>
  <p class="lead">${[`Soy ${PERSON.name}. Me gusta el punto en el que se unen`, 'el negocio y la tecnología, y crear las herramientas', 'que llevan a una empresa al siguiente nivel.', 'Aquí encontrarás mi trayectoria y', 'los proyectos que he creado.'].map(l => `<span>${esc(l)}</span>`).join(' ')}</p>
  <p class="choose" id="elige">¿Cómo quieres verla?</p>
  <nav class="opts" aria-labelledby="elige">
    <a class="opt" href="/creativa/"><b>Forma creativa ${ICON.arrow}</b></a>
    <a class="opt" href="/formal/"><b>Forma clásica ${ICON.arrow}</b></a>
  </nav>
  <a class="cv" href="/${PDF}" download>${ICON.dl} Descargar CV</a>
</main>
<script>${FX}</script>
</body>
</html>
`;

/* ---------- 2. la versión formal ---------- */
// en la web personal solo van juegos y herramientas (los apuntes están en nunezsouto.com/campus/)
const SECS = CAT.SECTIONS.filter(s => s.id !== 'campus').map(s => ({ ...s, items: CAT.ITEMS.filter(i => i.sec === s.id) })).filter(s => s.items.length);
const SALA = { ocio: 'Juegos', tecnologia: 'Herramientas', campus: 'Apuntes' };
const nav = [['sobre-mi', 'Sobre mí'], ['experiencia', 'Experiencia'], ['formacion', 'Formación'], ['aptitudes', 'Aptitudes'], ['proyectos', 'Proyectos']];

const nums = ['01', '02', '03', '04', '05'];
// aptitudes: un color sobrio y un icono por grupo (negocio, tecnología, finanzas)
const SK_COL = ['#9a7431', '#2f6f95', '#3f7d4a'];
const SK_ICON = [
  '<path d="M4 20V10m6 10V4m6 16v-7m6 7H2" />',
  '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16" />',
  '<path d="M3 17l6-6 4 4 8-8M15 7h6v6" />',
].map(d => `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`);
const shead = (i, id, title, sub) => `<header class="shead"><span class="num" aria-hidden="true">${nums[i]}</span><div><h2 id="h-${id}">${title}</h2><p class="sub">${sub}</p></div></header>`;
const ring = pct => { const r = 34, L = 2 * Math.PI * r; return `<svg class="ring" viewBox="0 0 84 84" role="img" aria-label="${pct} % del grado completado"><circle cx="42" cy="42" r="${r}" fill="none" stroke="var(--acc2)" stroke-width="8"/><circle cx="42" cy="42" r="${r}" fill="none" stroke="var(--acc)" stroke-width="8" stroke-linecap="round" stroke-dasharray="${(L * pct / 100).toFixed(1)} ${L.toFixed(1)}" transform="rotate(-90 42 42)"/><text x="42" y="47" text-anchor="middle">${pct}%</text></svg>`; };
const CHECK = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

const formal = `${head({ title: 'Samuel Núñez Souto · CV y proyectos', desc: DESC, path: '/formal/', theme: '#101216' })}
<style>
:root{color-scheme:light;--bg:#fbfaf7;--card:#fff;--ink:#16181d;--ink2:#4c5160;--ink3:#686d7c;--line:#e3e1da;--acc:#1f3a5f;--acc2:#e9eef5;--gold:#9a7431;--dark:#101216;--cream:#EDE6D8;--max:1100px}
*{box-sizing:border-box}
html{scroll-behavior:smooth;scroll-padding-top:76px}
body{margin:0;background:var(--bg);color:var(--ink);font:400 16px/1.6 "Geist",system-ui,sans-serif;-webkit-font-smoothing:antialiased}
a{color:var(--acc)}
a:focus-visible,button:focus-visible{outline:2px solid var(--gold);outline-offset:3px;border-radius:4px}
.wrap{max-width:var(--max);margin:0 auto;padding:0 clamp(18px,4vw,36px)}
.skip{position:absolute;left:12px;top:-60px;z-index:50;padding:12px 16px;background:var(--ink);color:#fff;border-radius:6px}.skip:focus{top:12px}
/* barra superior */
.bar{position:sticky;top:0;z-index:20;background:rgba(16,18,22,.9);backdrop-filter:blur(10px);border-bottom:1px solid rgba(237,230,216,.12);color:var(--cream)}
.bar .wrap{display:flex;align-items:center;gap:20px;min-height:64px}
.bar .me img{width:30px;height:30px;border-radius:8px}
.bar .me{display:inline-flex;align-items:center;gap:12px;font:600 17px/1 "Oswald",sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--cream);text-decoration:none;white-space:nowrap}
.bar nav{display:flex;gap:2px;margin-left:auto}
.bar nav a{padding:10px 12px;border-radius:8px;color:rgba(237,230,216,.78);text-decoration:none;font-size:14.5px;font-weight:500}
.bar nav a:hover{background:rgba(237,230,216,.08);color:var(--cream)}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;padding:0 18px;border-radius:10px;border:1px solid var(--acc);background:var(--acc);color:#fff;text-decoration:none;font:600 14.5px/1 "Geist",sans-serif;white-space:nowrap}
.btn:hover{background:#16304f}
.btn.light{background:var(--cream);border-color:var(--cream);color:#15130f}.btn.light:hover{background:#fff}
.btn.line{background:transparent;border-color:rgba(237,230,216,.4);color:var(--cream)}.btn.line:hover{border-color:var(--cream);background:rgba(237,230,216,.06)}
/* cabecera oscura con el gráfico */
.hero{position:relative;overflow:hidden;background:var(--dark);color:var(--cream);isolation:isolate}
.hero canvas{position:absolute;inset:-20px;width:calc(100% + 40px);height:calc(100% + 40px);z-index:-1;filter:blur(2.5px);opacity:.32;pointer-events:none}
.hero::after{content:'';position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,rgba(16,18,22,.92) 0%,rgba(16,18,22,.6) 55%,rgba(16,18,22,.25) 100%)}
.hero .in{display:grid;grid-template-columns:auto 1fr;gap:clamp(22px,4vw,48px);align-items:center;padding:clamp(44px,7vw,84px) 0 clamp(30px,4vw,40px)}
.hero img{width:clamp(124px,17vw,180px);height:auto;aspect-ratio:1;border-radius:50%;object-fit:cover;object-position:50% 18%;border:2px solid rgba(237,230,216,.25);box-shadow:0 0 0 10px rgba(237,230,216,.04)}
.hero .k{margin:0 0 8px;font:500 12.5px/1.3 "Oswald",sans-serif;letter-spacing:.24em;text-transform:uppercase;color:#d8b874}
.hero h1{margin:0;font:600 clamp(38px,6vw,64px)/1 "Oswald",sans-serif;letter-spacing:.01em;text-transform:uppercase}
.hero .t span{display:block}
@media (min-width:1000px){.hero .t span{white-space:nowrap}}
.hero .t{margin:16px 0 0;font:400 clamp(17px,2vw,20px)/1.5 "Source Serif 4",Georgia,serif;color:rgba(237,230,216,.82)}
.hero .acts{display:flex;flex-wrap:wrap;gap:10px;margin-top:24px}
.stats{display:grid;grid-template-columns:repeat(4,1fr);border-top:1px solid rgba(237,230,216,.14);margin:0;padding:0}
.stats div{padding:18px 18px 22px 0}
.stats div+div{padding-left:18px;border-left:1px solid rgba(237,230,216,.14)}
.stats dt{font:500 11.5px/1.3 "Oswald",sans-serif;letter-spacing:.18em;text-transform:uppercase;color:rgba(237,230,216,.6)}
.stats dd{margin:6px 0 0;font:600 clamp(18px,2.2vw,24px)/1.15 "Oswald",sans-serif;letter-spacing:.02em}
/* secciones */
section{padding:clamp(48px,7vw,80px) 0;border-bottom:1px solid var(--line)}
section:last-of-type{border-bottom:0}
.shead{display:grid;grid-template-columns:auto 1fr;gap:18px;align-items:end;margin-bottom:30px}
.num{font:600 clamp(48px,7vw,76px)/.8 "Oswald",sans-serif;color:transparent;-webkit-text-stroke:1.5px var(--gold);letter-spacing:.02em}
h2{margin:0;font:600 clamp(26px,3.2vw,34px)/1.1 "Oswald",sans-serif;letter-spacing:.03em;text-transform:uppercase}
.sub{margin:4px 0 0;color:var(--ink3)}
h3{margin:0;font:600 18px/1.3 "Geist",sans-serif}
.cols{display:grid;grid-template-columns:1.55fr 1fr;gap:clamp(24px,4vw,56px);align-items:start}
.prose p{margin:0 0 1em;font:400 17.5px/1.7 "Source Serif 4",Georgia,serif;color:#262a33}
.prose p:first-child::first-letter{float:left;font:600 58px/.86 "Oswald",sans-serif;margin:6px 10px 0 0;color:var(--acc)}
.pillars{display:grid;gap:12px;margin:0;padding:0;list-style:none}
.pillars li{position:relative;padding:18px 18px 18px 20px;background:var(--card);border:1px solid var(--line);border-radius:14px;overflow:hidden}
.pillars li::before{content:'';position:absolute;left:0;top:0;bottom:0;width:4px;background:var(--gold)}
.pillars b{display:block;font:600 18px/1.3 "Oswald",sans-serif;letter-spacing:.05em;text-transform:uppercase}.pillars span{font-size:14px;color:var(--ink3)}
/* experiencia: línea de tiempo */
.tl{list-style:none;margin:0;padding:0;position:relative}
.tl::before{content:'';position:absolute;left:9px;top:8px;bottom:8px;width:2px;background:linear-gradient(var(--acc),var(--line))}
.tl li{position:relative;padding:0 0 26px 44px}
.tl li:last-child{padding-bottom:0}
.tl .dot{position:absolute;left:0;top:4px;width:20px;height:20px;border-radius:50%;background:var(--c);border:4px solid var(--bg);box-shadow:0 0 0 1.5px var(--acc)}
.tl .card{display:grid;grid-template-columns:1fr auto;gap:4px 18px;padding:20px 22px;border:1px solid var(--line);border-radius:14px;background:var(--card);transition:box-shadow .2s,transform .2s}
.tl .card:hover{box-shadow:0 10px 28px -18px rgba(22,24,29,.4);transform:translateY(-1px)}
.tl .when{grid-column:2;grid-row:1;font:500 13px/1.3 "Oswald",sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--gold);white-space:nowrap}
.tl .org{margin:0;color:var(--acc);font-weight:600}
.tl p.d{grid-column:1/-1;margin:8px 0 0;color:var(--ink2)}
.tags{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:6px;margin:12px 0 0;padding:0;list-style:none}
.tags li{padding:4px 10px;border-radius:999px;background:var(--acc2);color:var(--acc);font-size:13px;font-weight:500}
.badge{display:inline-block;margin-left:8px;font-size:12.5px;font-weight:600;color:#6e4a00;background:#fbf0d9;padding:2px 9px;border-radius:999px;vertical-align:2px}
/* formación */
.edu{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.box{padding:22px;border:1px solid var(--line);border-radius:14px;background:var(--card)}
.deg{display:grid;grid-template-columns:auto 1fr;gap:20px;align-items:center}
.ring{width:96px;height:96px}.ring text{font:600 17px "Oswald",sans-serif;fill:var(--acc)}
.deg p{margin:2px 0 0;color:var(--ink2)}
.meta{font-size:14px;color:var(--ink3)}
.list{list-style:none;margin:0;padding:0}
.list li{padding:12px 0;border-top:1px solid var(--line)}.list li:first-child{border-top:0;padding-top:0}
.live{font-size:12px;font-weight:600;color:#0f6b4f;background:#e3f3ec;padding:2px 8px;border-radius:999px;margin-left:6px}
.certs{display:grid;grid-template-columns:1fr 1fr;gap:10px 24px;list-style:none;margin:0;padding:0}
.certs li{display:flex;gap:10px;align-items:flex-start}
.certs svg{flex:none;margin-top:4px;color:#fff;background:var(--acc);border-radius:50%;padding:2px;width:20px;height:20px}
/* aptitudes */
.quals{display:flex;align-items:center;flex-wrap:wrap;gap:10px 16px;margin:0 0 18px;padding:18px 22px;border:1px solid var(--line);border-radius:14px;background:var(--card)}
.quals h3{margin:0;font:600 13px/1 "Oswald",sans-serif;letter-spacing:.18em;text-transform:uppercase;color:#7d5d24}
.quals ul{display:flex;flex-wrap:wrap;gap:8px;margin:0;padding:0;list-style:none}
.quals li{padding:8px 14px;border-radius:999px;background:var(--dark);color:var(--cream);font-size:14.5px;font-weight:500}
.skills{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
.skills .box{position:relative;overflow:hidden}
.skills .box::before{content:'';position:absolute;inset:0 0 auto;height:4px;background:var(--c)}
.skills .gh{display:flex;align-items:center;gap:12px;margin-bottom:14px}
.skills .gi{display:grid;place-items:center;width:40px;height:40px;border-radius:12px;color:var(--c);background:color-mix(in srgb,var(--c) 12%,#fff)}
.skills .gh small{display:block;color:var(--ink3);font-size:13px;font-weight:500}
.skills ul{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:8px}
.skills li{display:inline-flex;flex-direction:column;gap:1px;padding:8px 12px;border-radius:10px;background:#f6f4ef;border:1px solid var(--line);font-size:14.5px;font-weight:500;line-height:1.25}
.skills li span{color:var(--ink3);font-size:12px;font-weight:400}
/* proyectos */
.pgroup+.pgroup{margin-top:36px}
.pgroup h3{display:flex;align-items:center;gap:10px;margin-bottom:14px;font:600 20px/1.2 "Oswald",sans-serif;letter-spacing:.06em;text-transform:uppercase}
.pgroup h3::before{content:'';width:12px;height:12px;border-radius:3px;background:var(--c)}
.pgroup h3 small{font:500 14px "Geist",sans-serif;letter-spacing:0;text-transform:none;color:var(--ink3)}
.pcards{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:14px}
.pcard{display:flex;flex-direction:column;border:1px solid var(--line);border-radius:14px;background:var(--card);overflow:hidden;color:inherit;text-decoration:none;transition:border-color .2s,box-shadow .2s,transform .2s}
.pcard:hover{border-color:#c9c6bc;box-shadow:0 12px 28px -16px rgba(22,24,29,.4);transform:translateY(-2px)}
.pcard img{width:100%;height:auto;aspect-ratio:16/10;object-fit:cover;object-position:top;display:block;background:#eee;border-bottom:1px solid var(--line)}
.pcard div{padding:14px 16px 16px}
.pcard b{display:block;font-size:16px}.pcard span{display:block;margin-top:4px;color:var(--ink2);font-size:14px;line-height:1.45}
.pcard em{display:block;margin-top:8px;font-style:normal;font-size:12.5px;color:var(--ink3);text-transform:uppercase;letter-spacing:.08em;font-weight:600}
footer{background:var(--dark);color:rgba(237,230,216,.7);padding:34px 0 46px;font-size:14px}
footer a{color:var(--cream)}
footer .wrap{display:flex;flex-wrap:wrap;gap:10px 24px;justify-content:space-between}
/* aparecen al bajar (solo con JavaScript y si no se ha pedido reducir el movimiento) */
.js .rv{opacity:0;transform:translateY(14px);transition:opacity .6s ease,transform .6s ease}
.js .rv.on{opacity:1;transform:none}
@media (max-width:900px){.bar nav{display:none}.bar .btn{margin-left:auto}.cols,.edu{grid-template-columns:1fr}.skills{grid-template-columns:1fr}.stats{grid-template-columns:1fr 1fr}.stats div:nth-child(3){padding-left:0;border-left:0}.stats div:nth-child(n+3){border-top:1px solid rgba(237,230,216,.14)}}
@media (max-width:600px){.hero .in{grid-template-columns:1fr}.certs{grid-template-columns:1fr}.bar .btn span{display:none}.bar .btn{padding:0 14px}.tl .card{grid-template-columns:1fr}.tl .when{grid-column:1;grid-row:auto;order:-1}.deg{grid-template-columns:1fr}.shead{gap:12px}}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}.js .rv{opacity:1;transform:none;transition:none}.tl .card,.pcard{transition:none}}
</style>
<script>if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('js')</script>
</head>
<body>
<a class="skip" href="#contenido">Saltar al contenido</a>
<header class="bar"><div class="wrap">
  <a class="me" href="/"><img src="/logo.svg" alt="" width="30" height="30">Samuel Núñez Souto</a>
  <nav aria-label="Secciones">${nav.map(([id, n]) => `<a href="#${id}">${n}</a>`).join('')}</nav>
  <a class="btn light" href="/${PDF}" download aria-label="Descargar CV en PDF">${ICON.dl}<span>Descargar CV</span></a>
</div></header>
<div class="hero">
  <canvas data-fx aria-hidden="true"></canvas>
  <div class="wrap">
    <div class="in">
      <img src="/foto.webp?v=${V}" alt="Foto de Samuel Núñez Souto" width="480" height="480">
      <div>
        <h1>${esc(PERSON.name)}</h1>
        <p class="t"><span>Me apasiona el punto exacto en el que se cruzan el negocio y la tecnología.</span> <span>Construyo un perfil que une operaciones, datos y decisiones estratégicas.</span></p>
        <div class="acts"><a class="btn light" href="/${PDF}" download>${ICON.dl} Descargar CV</a><a class="btn line" href="/creativa/">Ver la versión creativa</a></div>
      </div>
    </div>
    <dl class="stats">${ABOUT.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
  </div>
</div>
<main id="contenido" class="wrap">
  <section id="sobre-mi" aria-labelledby="h-sobre">
    ${shead(0, 'sobre', 'Sobre mí', esc(PERSON.place))}
    <div class="cols rv">
      <div class="prose">${ABOUT.paras.map(p => `<p>${esc(p)}</p>`).join('')}</div>
      <ul class="pillars" aria-label="En qué me centro">${ABOUT.pillars.map(p => `<li><b>${esc(p.t)}</b><span>${esc(p.s)}</span></li>`).join('')}</ul>
    </div>
  </section>

  <section id="experiencia" aria-labelledby="h-exp">
    ${shead(1, 'exp', 'Experiencia', `${JOBS.length} posiciones abiertas, de la más reciente a la más antigua.`)}
    <ol class="tl">${JOBS.map(j => `<li class="rv" style="--c:${j.col}"><span class="dot" aria-hidden="true"></span><div class="card"><h3>${esc(j.org)}${j.badge ? `<span class="badge">${esc(j.badge)}</span>` : ''}</h3><span class="when">${esc(dates(j))}</span><p class="org">${esc(j.role)}</p><p class="d">${esc(j.text)}</p><ul class="tags">${j.tags.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div></li>`).join('')}</ol>
  </section>

  <section id="formacion" aria-labelledby="h-for">
    ${shead(2, 'for', 'Formación', 'Grado, cursos y certificaciones.')}
    <div class="edu rv">
      <div class="box deg">${ring(STUDY.degree.pct)}<div><h3>${esc(STUDY.degree.t)}</h3><p>${esc(STUDY.degree.s)}</p><p class="meta">${esc(STUDY.degree.d)} · ${STUDY.degree.pct} % completado</p></div></div>
      <div class="box"><h3 style="margin-bottom:12px">Cursos</h3><ul class="list">${STUDY.courses.map(c => `<li><b>${esc(c.t)}</b>${c.live ? '<span class="live">En curso</span>' : ''}<br><span class="meta">${esc(c.s)} · ${esc(c.d)}</span></li>`).join('')}</ul></div>
      <div class="box" style="grid-column:1/-1"><h3 style="margin-bottom:14px">Certificaciones</h3><ul class="certs">${STUDY.certs.map(c => `<li>${CHECK}<span>${esc(c)}</span></li>`).join('')}</ul></div>
    </div>
  </section>

  <section id="aptitudes" aria-labelledby="h-apt">
    ${shead(3, 'apt', 'Aptitudes', 'Qué sé hacer y dónde lo he aprendido.')}
    <div class="quals rv"><h3>Cualidades</h3><ul>${QUALITIES.map(q => `<li>${esc(q)}</li>`).join('')}</ul></div>
    <div class="skills rv">${SKILLS.map((g, i) => `<div class="box" style="--c:${SK_COL[i % 3]}"><div class="gh"><span class="gi">${SK_ICON[i % 3]}</span><div><h3>${esc(g.g)}</h3><small>${g.items.length} aptitudes</small></div></div><ul>${g.items.map(([a, b]) => `<li>${esc(a)}<span>${esc(b)}</span></li>`).join('')}</ul></div>`).join('')}</div>
  </section>

  <section id="proyectos" aria-labelledby="h-pro">
    ${shead(4, 'pro', 'Proyectos', `Lo que he construido. Todo funciona en el navegador y está publicado en <a href="${HUB}/">nunezsouto.com</a>.`)}
    ${SECS.map(s => `<div class="pgroup rv" style="--c:${s.color}"><h3>${SALA[s.id] || s.name} <small>${s.items.length} ${s.items.length === 1 ? s.uno : s.sala}</small></h3><div class="pcards">${s.items.map(i => `<a class="pcard" href="${HUB}/${s.id}/${i.id}/"><img src="${HUB}${i.cover.replace(/\.jpg(\?.*)?$/, '.webp$1')}" alt="" loading="lazy" width="960" height="600"><div><b>${esc(i.name)}</b><span>${esc(i.desc)}</span><em>${esc(i.kind)}</em></div></a>`).join('')}</div></div>`).join('\n    ')}
  </section>
</main>
<footer><div class="wrap"><span>© ${new Date().getFullYear()} ${esc(PERSON.name)}</span><span><a href="/">Entrada</a> · <a href="/creativa/">Versión creativa</a> · <a href="/${PDF}" download>CV en PDF</a> · <a href="${HUB}/">nunezsouto.com</a></span></div></footer>
<script>${FX}
if (document.documentElement.classList.contains('js')) {
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' }) : null;
  document.querySelectorAll('.rv').forEach(el => io ? io.observe(el) : el.classList.add('on'));
}
</script>
</body>
</html>
`;

// la cifra va pegada a la primera frase y el aviso detrás: «… desde 2024 (+67 % en 2 años). Rentabilidades pasadas…»
const withBadge = j => { if (!j.badge) return j.text; const k = j.text.indexOf('. '); return k < 0 ? `${j.text} (${j.badge}).` : `${j.text.slice(0, k)} (${j.badge})${j.text.slice(k)}`; };

/* ---------- 3. el CV en PDF (solo «Sobre mí») ---------- */
const cvHtml = `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><title>CV · ${esc(PERSON.name)}</title>${FONTS}
<style>
/* una sola tipografía (Geist) en todo el CV; la jerarquía sale del tamaño, el peso y el color */
@page{size:A4;margin:0}
*{box-sizing:border-box}
html,body{margin:0}
body{width:210mm;height:297mm;overflow:hidden;color:#16181d;font:400 9.2pt/1.5 "Geist",sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.page{display:grid;grid-template-columns:1fr 64mm;grid-template-rows:auto minmax(0,1fr);height:297mm}
.main,.side{overflow:hidden}
header{grid-column:1/-1;display:grid;grid-template-columns:27mm 1fr;gap:6mm;align-items:center;padding:11mm 13mm 8mm;background:#101216;color:#EDE6D8}
header img{width:27mm;height:27mm;border-radius:50%;object-fit:cover;object-position:50% 18%;border:.8pt solid rgba(237,230,216,.35)}
h1{margin:0;font:700 23pt/1.05 "Geist",sans-serif;letter-spacing:-.01em}
.place{margin:4pt 0 0;color:rgba(237,230,216,.85);font-size:9.6pt}
.web{margin:1.5pt 0 0;color:rgba(237,230,216,.65);font-size:8.4pt}
.main{padding:7mm 7mm 8mm 13mm}
.side{padding:7mm 10mm 6mm 6mm;background:#f2f0ea;border-left:.6pt solid #e3e1da}
h2{margin:0 0 2.6mm;padding-bottom:1.2mm;font:700 9pt/1.2 "Geist",sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#1f3a5f;border-bottom:.6pt solid #d6d4cc}
h2:not(:first-child){margin-top:5.5mm}
p{margin:0 0 1.8mm}
.thesis{font-size:10.4pt;font-weight:500;line-height:1.45;color:#16181d}
.job{margin-bottom:5.2mm}
.job .top{display:flex;justify-content:space-between;gap:4mm;align-items:baseline}
.job h3{margin:0;font:700 10.2pt/1.3 "Geist",sans-serif}
.job .when{color:#8a6a2c;font-size:8pt;font-weight:600;white-space:nowrap}
.job .role{margin:0 0 1mm;color:#1f3a5f;font-weight:600}
.job p{margin:0;color:#33373f}
.tags{margin-top:1mm!important;color:#6b7080!important;font-size:8pt}
.side h3{margin:0;font:600 9pt/1.3 "Geist",sans-serif}
.side .s{color:#4c5160;font-size:8.2pt}
.side .d{color:#8a6a2c;font-size:8pt;font-weight:600;white-space:nowrap}
.ed{margin-bottom:2.2mm}
.side h2:not(:first-child){margin-top:4.4mm}
ul{margin:0;padding:0;list-style:none}
.certs li{position:relative;padding-left:3.4mm;margin-bottom:1.3mm;font-size:8.4pt}
.certs li::before{content:'';position:absolute;left:0;top:1.6mm;width:1.4mm;height:1.4mm;border-radius:50%;background:#1f3a5f}
.quals{margin:0;color:#33373f}
.sk{margin-bottom:3mm}
.sk h3{margin:0 0 1mm;font:600 8.9pt/1.25 "Geist",sans-serif}
.sk li{display:flex;justify-content:space-between;align-items:baseline;gap:2mm;padding:.45mm 0;font-size:8.2pt;line-height:1.3}
.sk li span{flex:none;color:#7a7f8c;font-size:7.2pt}
</style></head><body><div class="page">
<header><img src="__FOTO__" alt=""><div><h1>${esc(PERSON.name)}</h1><p class="place">${esc(PERSON.place)}</p><p class="web">samuel.nunezsouto.com</p></div></header>
<div class="main">
<h2>Perfil</h2>
<p class="thesis">${esc(ABOUT.thesis)} ${esc(ABOUT.intro)}</p>
${ABOUT.paras.map(p => `<p>${esc(p)}</p>`).join('')}
<h2>Experiencia</h2>
${JOBS.map(j => `<div class="job"><div class="top"><h3>${esc(j.org)}</h3><span class="when">${esc(dates(j))}</span></div><p class="role">${esc(j.role)}</p><p>${esc(withBadge(j))}</p><p class="tags">${j.tags.map(esc).join(' · ')}</p></div>`).join('')}
<h2>Cualidades</h2>
<p class="quals">${QUALITIES.map(esc).join(' · ')}.</p>
</div>
<aside class="side">
<h2>Formación</h2>
<div class="ed"><h3>${esc(STUDY.degree.t)}</h3><div class="s">${esc(STUDY.degree.s)}</div><div class="d">${esc(STUDY.degree.d)}</div></div>
${STUDY.courses.map(c => `<div class="ed"><h3>${esc(c.t)}${c.live ? ' (en curso)' : ''}</h3><div class="s">${esc(c.s)}</div><div class="d">${esc(c.d)}</div></div>`).join('')}
<h2>Certificaciones</h2>
<ul class="certs">${STUDY.certs.map(c => `<li>${esc(c)}</li>`).join('')}</ul>
<h2>Aptitudes</h2>
<div class="skills">${SKILLS.map(g => `<div class="sk"><h3>${esc(g.g)}</h3><ul>${g.items.map(([a, b]) => `<li>${esc(a)}<span>${esc(b)}</span></li>`).join('')}</ul></div>`).join('')}</div>
</aside>
</div></body></html>`;

/* ---------- escribir ---------- */
mkdirSync(`${OUT}/formal`, { recursive: true });
writeFileSync(`${OUT}/index.html`, entrada);
writeFileSync(`${OUT}/formal/index.html`, formal);

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const browser = await chromium.launch();
const page = await browser.newPage();
// la foto, cuadrada y más ligera, para la web
const src = 'data:image/webp;base64,' + readFileSync('src/assets/foto.webp').toString('base64');
await page.setContent(`<canvas id="c" width="480" height="480"></canvas><img id="i" src="${src}">`);
const webp = await page.evaluate(async () => {
  const img = document.getElementById('i'); await img.decode();
  const c = document.getElementById('c'), x = c.getContext('2d'), s = Math.min(img.naturalWidth, img.naturalHeight);
  x.drawImage(img, (img.naturalWidth - s) / 2, Math.max(0, (img.naturalHeight - s) * .18), s, s, 0, 0, 480, 480);
  return c.toDataURL('image/webp', .86).split(',')[1];
});
writeFileSync(`${OUT}/foto.webp`, Buffer.from(webp, 'base64'));
await page.setContent(cvHtml.replace('__FOTO__', 'data:image/webp;base64,' + webp), { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
rmSync(`${OUT}/${PDF}`, { force: true });
await page.pdf({ path: `${OUT}/${PDF}`, format: 'A4', printBackground: true, preferCSSPageSize: true, pageRanges: '1' });
// todo tiene que caber en una cara: si algo se sale, avisa
const over = await page.evaluate(() => [...document.querySelectorAll('.main,.side')].some(e => e.scrollHeight > e.clientHeight + 1));
if (over) console.warn('Aviso: el CV no cabe en una página; acorta textos o baja el tamaño de letra.');
await browser.close();
console.log('Páginas generadas: entrada, formal, foto y CV en PDF.');
