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
import { PERSON, ABOUT, JOBS, SKILLS, STUDY, monthName } from './src/scenes/sobre-mi/cv.js';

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
<meta property="og:type" content="profile">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${SITE}${path}">
<meta property="og:image" content="${SITE}/og.jpg">
${FONTS}`;

/* ---------- textos comunes ---------- */
const dates = j => `${monthName(j.from)} – actualidad`;
const DESC = 'Samuel Núñez Souto: estudiante de Empresa y Tecnología en CUNEF, CTO de Doyfi, en prácticas en Azenea y en el equipo de ZARA desde 2022. Su CV y sus proyectos.';
const ICON = {
  dl: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 3v12m0 0-5-5m5 5 5-5M4 19h16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 12h14m0 0-6-6m6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};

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
#fx{position:fixed;inset:-40px;width:calc(100% + 80px);height:calc(100% + 80px);z-index:0;pointer-events:none;filter:blur(9px);opacity:.26}
body::after{content:'';position:fixed;inset:0;z-index:0;pointer-events:none;background:radial-gradient(ellipse 60% 70% at 50% 50%,rgba(0,0,0,.55),transparent 75%)}
@keyframes in{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
.foto{width:clamp(112px,26vw,148px);height:auto;aspect-ratio:1;border-radius:50%;object-fit:cover;object-position:50% 18%;display:block;margin:0 auto 22px;border:1px solid var(--line);box-shadow:0 0 0 8px rgba(237,230,216,.04)}
.kick{margin:0 0 10px;font:500 12px/1.3 "Oswald",sans-serif;letter-spacing:.26em;text-transform:uppercase;color:var(--ink3)}
h1{margin:0;font:600 clamp(32px,6.4vw,52px)/1.08 "Oswald",sans-serif;letter-spacing:.02em;text-transform:uppercase}
.lead{margin:16px auto 0;max-width:34em;color:var(--ink2);font-size:clamp(15px,2.2vw,17px)}
.choose{margin:28px 0 0;font:500 12px/1.3 "Oswald",sans-serif;letter-spacing:.24em;text-transform:uppercase;color:var(--ink3)}
.opts{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:14px;text-align:left}
.opt{display:flex;flex-direction:column;gap:6px;padding:20px 20px 18px;border:1px solid var(--line);border-radius:14px;color:inherit;text-decoration:none;background:rgba(237,230,216,.03);transition:border-color .2s,background .2s,transform .2s}
.opt:hover,.opt:focus-visible{border-color:var(--ink);background:rgba(237,230,216,.08);transform:translateY(-2px);outline:none}
.opt:focus-visible{box-shadow:0 0 0 3px rgba(237,230,216,.35)}
.opt b{display:flex;align-items:center;justify-content:space-between;gap:10px;font:600 20px/1.1 "Oswald",sans-serif;letter-spacing:.08em;text-transform:uppercase}
.opt span{color:var(--ink2);font-size:14px;line-height:1.45}
.cv{display:inline-flex;align-items:center;gap:10px;margin-top:22px;min-height:48px;padding:0 22px;border-radius:999px;background:var(--ink);color:#15130f;text-decoration:none;font:600 14px/1 "Geist",sans-serif;letter-spacing:.02em;transition:background .2s}
.cv:hover{background:#fff}.cv:focus-visible{outline:2px solid var(--ink);outline-offset:3px}
.note{margin:10px 0 0;color:var(--ink3);font-size:12.5px}
footer{margin-top:40px;color:var(--ink3);font-size:12.5px}
footer a{color:var(--ink2)}
@media (max-width:560px){.opts{grid-template-columns:1fr}.opt{padding:18px}}
@media (prefers-reduced-motion:reduce){main{animation:none}.opt{transition:none}}
</style>
</head>
<body>
<canvas id="fx" aria-hidden="true"></canvas>
<main>
  <img class="foto" src="/foto.webp?v=${V}" alt="Foto de Samuel Núñez Souto" width="480" height="480">
  <p class="kick">${esc(ROLE)}</p>
  <h1>Bienvenido a mi página personal</h1>
  <p class="lead">Soy ${esc(PERSON.name)}. Aquí encontrarás información sobre mí y sobre los proyectos que he construido.</p>
  <p class="choose" id="elige">¿Cómo quieres verla?</p>
  <nav class="opts" aria-labelledby="elige">
    <a class="opt" href="/creativa/"><b>Creativa ${ICON.arrow}</b><span>Una sala en 3D con un bingo: marca una casilla del cartón y entra en cada sección.</span></a>
    <a class="opt" href="/formal/"><b>Formal ${ICON.arrow}</b><span>La misma información en una web clásica, ordenada y fácil de leer.</span></a>
  </nav>
  <a class="cv" href="/${PDF}" download>${ICON.dl} Descargar CV</a>
  <p class="note">PDF · ${esc(ROLE)}</p>
  <footer>Forma parte de <a href="${HUB}/">nunezsouto.com</a></footer>
</main>
<script>
/* gráfico de velas de forex inventado que se desplaza a la izquierda; con «reducir movimiento» se queda quieto */
(() => {
  const c = document.getElementById('fx'), x = c.getContext('2d');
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
})();
</script>
</body>
</html>
`;

/* ---------- 2. la versión formal ---------- */
const SECS = CAT.SECTIONS.map(s => ({ ...s, items: CAT.ITEMS.filter(i => i.sec === s.id) })).filter(s => s.items.length);
const SALA = { ocio: 'Juegos', tecnologia: 'Herramientas', campus: 'Apuntes' };
const nav = [['sobre-mi', 'Sobre mí'], ['experiencia', 'Experiencia'], ['formacion', 'Formación'], ['aptitudes', 'Aptitudes'], ['proyectos', 'Proyectos']];

const formal = `${head({ title: 'Samuel Núñez Souto · CV y proyectos', desc: DESC, path: '/formal/', theme: '#fbfaf7' })}
<style>
:root{color-scheme:light;--bg:#fbfaf7;--card:#fff;--ink:#16181d;--ink2:#4c5160;--ink3:#6b7080;--line:#e3e1da;--acc:#1f3a5f;--acc2:#e9eef5;--max:1080px}
*{box-sizing:border-box}
html{scroll-behavior:smooth;scroll-padding-top:76px}
body{margin:0;background:var(--bg);color:var(--ink);font:400 16px/1.6 "Geist",system-ui,sans-serif;-webkit-font-smoothing:antialiased}
a{color:var(--acc)}
a:focus-visible,button:focus-visible{outline:2px solid var(--acc);outline-offset:3px;border-radius:4px}
.wrap{max-width:var(--max);margin:0 auto;padding:0 clamp(18px,4vw,36px)}
.skip{position:absolute;left:12px;top:-60px;z-index:50;padding:12px 16px;background:var(--ink);color:#fff;border-radius:6px}.skip:focus{top:12px}
/* barra superior */
.bar{position:sticky;top:0;z-index:20;background:rgba(251,250,247,.92);backdrop-filter:blur(8px);border-bottom:1px solid var(--line)}
.bar .wrap{display:flex;align-items:center;gap:20px;min-height:64px}
.bar .me{font:600 17px/1 "Oswald",sans-serif;letter-spacing:.06em;text-transform:uppercase;color:var(--ink);text-decoration:none;white-space:nowrap}
.bar nav{display:flex;gap:2px;margin-left:auto}
.bar nav a{padding:10px 12px;border-radius:8px;color:var(--ink2);text-decoration:none;font-size:14.5px;font-weight:500}
.bar nav a:hover{background:var(--acc2);color:var(--acc)}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;padding:0 18px;border-radius:10px;border:1px solid var(--acc);background:var(--acc);color:#fff;text-decoration:none;font:600 14.5px/1 "Geist",sans-serif;white-space:nowrap}
.btn:hover{background:#16304f}
.btn.ghost{background:transparent;color:var(--acc)}.btn.ghost:hover{background:var(--acc2)}
/* cabecera */
.hero{display:grid;grid-template-columns:auto 1fr;gap:clamp(22px,4vw,44px);align-items:center;padding:clamp(36px,6vw,64px) 0 clamp(30px,5vw,48px);border-bottom:1px solid var(--line)}
.hero img{width:clamp(120px,18vw,184px);height:auto;aspect-ratio:1;border-radius:50%;object-fit:cover;object-position:50% 18%;border:1px solid var(--line)}
.hero .k{margin:0 0 6px;font:600 12.5px/1.3 "Geist",sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--acc)}
.hero h1{margin:0;font:600 clamp(34px,5.4vw,54px)/1.05 "Oswald",sans-serif;letter-spacing:.01em}
.hero .t{margin:12px 0 0;max-width:40em;font:400 clamp(17px,2vw,20px)/1.5 "Source Serif 4",Georgia,serif;color:var(--ink2)}
.hero .acts{display:flex;flex-wrap:wrap;gap:10px;margin-top:22px}
/* secciones */
section{padding:clamp(40px,6vw,64px) 0;border-bottom:1px solid var(--line)}
section:last-of-type{border-bottom:0}
h2{margin:0 0 6px;font:600 clamp(24px,3vw,30px)/1.15 "Oswald",sans-serif;letter-spacing:.02em}
.sub{margin:0 0 28px;color:var(--ink3)}
h3{margin:0;font:600 18px/1.3 "Geist",sans-serif}
.cols{display:grid;grid-template-columns:1.5fr 1fr;gap:clamp(24px,4vw,48px);align-items:start}
.prose p{margin:0 0 1em;font:400 17.5px/1.65 "Source Serif 4",Georgia,serif;color:#262a33}
.prose p.intro{font-size:19px;color:var(--ink)}
.facts{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:0}
.facts div{padding:16px;border:1px solid var(--line);border-radius:12px;background:var(--card)}
.facts dt{font-size:12.5px;color:var(--ink3);text-transform:uppercase;letter-spacing:.08em;font-weight:600}
.facts dd{margin:4px 0 0;font:600 18px/1.3 "Geist",sans-serif}
.pillars{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:28px 0 0;padding:0;list-style:none}
.pillars li{padding:16px;border-left:3px solid var(--acc);background:var(--card);border-radius:0 10px 10px 0}
.pillars b{display:block;font:600 16px/1.3 "Geist",sans-serif}.pillars span{font-size:14px;color:var(--ink3)}
/* experiencia */
.jobs{list-style:none;margin:0;padding:0;display:grid;gap:14px}
.job{display:grid;grid-template-columns:190px 1fr;gap:24px;padding:22px;border:1px solid var(--line);border-radius:14px;background:var(--card)}
.job .when{font-size:14px;color:var(--ink3);font-weight:500}
.job .org{margin:2px 0 8px;color:var(--acc);font-weight:600}
.job p{margin:0;color:var(--ink2)}
.tags{display:flex;flex-wrap:wrap;gap:6px;margin:12px 0 0;padding:0;list-style:none}
.tags li{padding:4px 10px;border-radius:999px;background:var(--acc2);color:var(--acc);font-size:13px;font-weight:500}
.badge{display:inline-block;margin-top:10px;font-size:13px;font-weight:600;color:#7a4b00;background:#fbf0d9;padding:3px 10px;border-radius:999px}
/* formación */
.edu{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.box{padding:22px;border:1px solid var(--line);border-radius:14px;background:var(--card)}
.box h3+p{margin:2px 0 0;color:var(--ink2)}
.meta{font-size:14px;color:var(--ink3)}
.list{list-style:none;margin:0;padding:0}
.list li{padding:12px 0;border-top:1px solid var(--line)}.list li:first-child{border-top:0;padding-top:0}
.live{font-size:12px;font-weight:600;color:#0f6b4f;background:#e3f3ec;padding:2px 8px;border-radius:999px;margin-left:6px}
.bar-pct{height:6px;border-radius:3px;background:var(--acc2);margin:14px 0 6px;overflow:hidden}.bar-pct i{display:block;height:100%;background:var(--acc)}
/* aptitudes */
.skills{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
.skills ul{list-style:none;margin:12px 0 0;padding:0}
.skills li{display:flex;justify-content:space-between;gap:10px;padding:9px 0;border-top:1px solid var(--line);font-size:15px}
.skills li span{color:var(--ink3);font-size:13.5px;text-align:right}
/* proyectos */
.pgroup+.pgroup{margin-top:34px}
.pgroup h3{display:flex;align-items:baseline;gap:10px;margin-bottom:14px;font-size:19px}
.pgroup h3 small{font-weight:500;color:var(--ink3);font-size:14px}
.pcards{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:14px}
.pcard{display:flex;flex-direction:column;border:1px solid var(--line);border-radius:14px;background:var(--card);overflow:hidden;color:inherit;text-decoration:none;transition:border-color .2s,box-shadow .2s}
.pcard:hover{border-color:#c9c6bc;box-shadow:0 8px 24px -14px rgba(22,24,29,.35)}
.pcard img{width:100%;height:auto;aspect-ratio:16/10;object-fit:cover;object-position:top;display:block;background:#eee;border-bottom:1px solid var(--line)}
.pcard div{padding:14px 16px 16px}
.pcard b{display:block;font-size:16px}.pcard span{display:block;margin-top:4px;color:var(--ink2);font-size:14px;line-height:1.45}
.pcard em{display:block;margin-top:8px;font-style:normal;font-size:12.5px;color:var(--ink3);text-transform:uppercase;letter-spacing:.08em;font-weight:600}
footer{padding:34px 0 46px;border-top:1px solid var(--line);color:var(--ink3);font-size:14px}
footer .wrap{display:flex;flex-wrap:wrap;gap:10px 24px;justify-content:space-between}
@media (max-width:900px){.bar nav{display:none}.bar .btn{margin-left:auto}.cols,.edu{grid-template-columns:1fr}.skills{grid-template-columns:1fr}.job{grid-template-columns:1fr;gap:6px}}
@media (max-width:600px){.hero{grid-template-columns:1fr;text-align:left}.pillars{grid-template-columns:1fr}.facts{grid-template-columns:1fr 1fr}.bar .btn span{display:none}.bar .btn{padding:0 14px}}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
</style>
</head>
<body>
<a class="skip" href="#contenido">Saltar al contenido</a>
<header class="bar"><div class="wrap">
  <a class="me" href="/">Samuel Núñez Souto</a>
  <nav aria-label="Secciones">${nav.map(([id, n]) => `<a href="#${id}">${n}</a>`).join('')}</nav>
  <a class="btn" href="/${PDF}" download aria-label="Descargar CV en PDF">${ICON.dl}<span>Descargar CV</span></a>
</div></header>
<main id="contenido" class="wrap">
  <div class="hero">
    <img src="/foto.webp?v=${V}" alt="Foto de Samuel Núñez Souto" width="480" height="480">
    <div>
      <p class="k">${esc(ROLE)}</p>
      <h1>${esc(PERSON.name)}</h1>
      <p class="t">${esc(ABOUT.thesis)} ${esc(ABOUT.intro)}</p>
      <div class="acts"><a class="btn" href="/${PDF}" download>${ICON.dl} Descargar CV</a><a class="btn ghost" href="/creativa/">Ver la versión creativa</a></div>
    </div>
  </div>

  <section id="sobre-mi" aria-labelledby="h-sobre">
    <h2 id="h-sobre">Sobre mí</h2>
    <p class="sub">${esc(PERSON.place)}</p>
    <div class="cols">
      <div class="prose">${ABOUT.paras.map(p => `<p>${esc(p)}</p>`).join('')}</div>
      <dl class="facts">${ABOUT.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
    </div>
    <ul class="pillars" aria-label="En qué me centro">${ABOUT.pillars.map(p => `<li><b>${esc(p.t)}</b><span>${esc(p.s)}</span></li>`).join('')}</ul>
  </section>

  <section id="experiencia" aria-labelledby="h-exp">
    <h2 id="h-exp">Experiencia</h2>
    <p class="sub">${JOBS.length} posiciones abiertas, de la más reciente a la más antigua.</p>
    <ol class="jobs">${JOBS.map(j => `<li class="job"><div class="when">${esc(dates(j))}</div><div><h3>${esc(j.role)}</h3><p class="org">${esc(j.org)}</p><p>${esc(j.text)}</p>${j.badge ? `<span class="badge">${esc(j.badge)}</span>` : ''}<ul class="tags">${j.tags.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div></li>`).join('')}</ol>
  </section>

  <section id="formacion" aria-labelledby="h-for">
    <h2 id="h-for">Formación</h2>
    <p class="sub">Grado, cursos y certificaciones.</p>
    <div class="edu">
      <div class="box">
        <h3>${esc(STUDY.degree.t)}</h3><p>${esc(STUDY.degree.s)}</p><p class="meta">${esc(STUDY.degree.d)}</p>
        <div class="bar-pct" role="img" aria-label="${STUDY.degree.pct} % del grado completado"><i style="width:${STUDY.degree.pct}%"></i></div><p class="meta">${STUDY.degree.pct} % completado</p>
      </div>
      <div class="box"><h3 style="margin-bottom:12px">Cursos</h3><ul class="list">${STUDY.courses.map(c => `<li><b>${esc(c.t)}</b>${c.live ? '<span class="live">En curso</span>' : ''}<br><span class="meta">${esc(c.s)} · ${esc(c.d)}</span></li>`).join('')}</ul></div>
      <div class="box" style="grid-column:1/-1"><h3 style="margin-bottom:12px">Certificaciones</h3><ul class="list">${STUDY.certs.map(c => `<li>${esc(c)}</li>`).join('')}</ul></div>
    </div>
  </section>

  <section id="aptitudes" aria-labelledby="h-apt">
    <h2 id="h-apt">Aptitudes</h2>
    <p class="sub">Qué sé hacer y dónde lo he aprendido.</p>
    <div class="skills">${SKILLS.map(g => `<div class="box"><h3>${esc(g.g)}</h3><ul>${g.items.map(([a, b]) => `<li>${esc(a)}<span>${esc(b)}</span></li>`).join('')}</ul></div>`).join('')}</div>
  </section>

  <section id="proyectos" aria-labelledby="h-pro">
    <h2 id="h-pro">Proyectos</h2>
    <p class="sub">Lo que he construido. Todo funciona en el navegador y está publicado en <a href="${HUB}/">nunezsouto.com</a>.</p>
    ${SECS.map(s => `<div class="pgroup"><h3>${SALA[s.id] || s.name} <small>${s.items.length} ${s.items.length === 1 ? s.uno : s.sala}</small></h3><div class="pcards">${s.items.map(i => `<a class="pcard" href="${HUB}/${s.id}/${i.id}/"><img src="${HUB}${i.cover}" alt="" loading="lazy" width="1200" height="750"><div><b>${esc(i.name)}</b><span>${esc(i.desc)}</span><em>${esc(i.kind)}</em></div></a>`).join('')}</div></div>`).join('\n    ')}
  </section>
</main>
<footer><div class="wrap"><span>© ${new Date().getFullYear()} ${esc(PERSON.name)}</span><span><a href="/">Entrada</a> · <a href="/creativa/">Versión creativa</a> · <a href="/${PDF}" download>CV en PDF</a> · <a href="${HUB}/">nunezsouto.com</a></span></div></footer>
</body>
</html>
`;

// la cifra va pegada a la primera frase y el aviso detrás: «… desde 2024 (+67 % en 2 años). Rentabilidades pasadas…»
const withBadge = j => { if (!j.badge) return j.text; const k = j.text.indexOf('. '); return k < 0 ? `${j.text} (${j.badge}).` : `${j.text.slice(0, k)} (${j.badge})${j.text.slice(k)}`; };

/* ---------- 3. el CV en PDF (solo «Sobre mí») ---------- */
const cvHtml = `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><title>CV · ${esc(PERSON.name)}</title>${FONTS}
<style>
@page{size:A4;margin:16mm 16mm 16mm}
*{box-sizing:border-box}
body{margin:0;color:#16181d;font:400 10pt/1.5 "Geist",sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact}
header{display:grid;grid-template-columns:30mm 1fr;gap:7mm;align-items:center;padding-bottom:6mm;border-bottom:1.5pt solid #1f3a5f}
header img{width:30mm;height:30mm;border-radius:50%;object-fit:cover;object-position:50% 18%}
h1{margin:0;font:600 25pt/1.05 "Oswald",sans-serif;letter-spacing:.01em}
.role{margin:3pt 0 0;font-weight:600;color:#1f3a5f;font-size:11pt}
.place{margin:2pt 0 0;color:#4c5160}
.web{margin:4pt 0 0;color:#4c5160;font-size:9pt}
h2{break-after:avoid;page-break-after:avoid;margin:7mm 0 3mm;font:600 12.5pt/1.2 "Oswald",sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#1f3a5f;border-bottom:.6pt solid #d6d4cc;padding-bottom:1.5mm}
p{margin:0 0 2.2mm}
.thesis{font:400 11.5pt/1.45 "Source Serif 4",Georgia,serif;color:#16181d}
.item{display:grid;grid-template-columns:36mm 1fr;gap:5mm;margin-bottom:4mm;break-inside:avoid}
.item .when{color:#6b7080;font-size:9pt;padding-top:1pt}
.item h3{margin:0;font:600 10.5pt/1.3 "Geist",sans-serif}
.item .org{margin:0 0 1mm;color:#1f3a5f;font-weight:500}
.item p{margin:0;color:#33373f}
.tags{margin-top:1mm;color:#6b7080;font-size:8.5pt}
.grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:5mm}
.grid3 h3{margin:0 0 1.5mm;font:600 10pt/1.3 "Geist",sans-serif}
.grid3 ul{margin:0;padding:0;list-style:none}
.grid3 li{padding:1mm 0;border-top:.5pt solid #e3e1da;font-size:9.2pt}
.grid3 li span{display:block;color:#6b7080;font-size:8.2pt}
ul.plain{margin:0;padding-left:4mm}ul.plain li{margin:0 0 1mm}
.foot{margin-top:8mm;padding-top:3mm;border-top:.5pt solid #e3e1da;color:#6b7080;font-size:8pt}
</style></head><body>
<header><img src="__FOTO__" alt=""><div><h1>${esc(PERSON.name)}</h1><p class="role">${esc(ROLE)}</p><p class="place">${esc(PERSON.place)}</p><p class="web">samuel.nunezsouto.com</p></div></header>
<h2>Perfil</h2>
<p class="thesis">${esc(ABOUT.thesis)} ${esc(ABOUT.intro)}</p>
${ABOUT.paras.map(p => `<p>${esc(p)}</p>`).join('')}
<h2>Experiencia</h2>
${JOBS.map(j => `<div class="item"><div class="when">${esc(dates(j))}</div><div><h3>${esc(j.role)}</h3><p class="org">${esc(j.org)}</p><p>${esc(withBadge(j))}</p><p class="tags">${j.tags.map(esc).join(' · ')}</p></div></div>`).join('')}
<h2>Formación</h2>
<div class="item"><div class="when">${esc(STUDY.degree.d)}</div><div><h3>${esc(STUDY.degree.t)}</h3><p class="org">${esc(STUDY.degree.s)}</p><p>${STUDY.degree.pct} % del grado completado.</p></div></div>
${STUDY.courses.map(c => `<div class="item"><div class="when">${esc(c.d)}</div><div><h3>${esc(c.t)}${c.live ? ' (en curso)' : ''}</h3><p class="org">${esc(c.s)}</p></div></div>`).join('')}
<h2>Certificaciones</h2>
<ul class="plain">${STUDY.certs.map(c => `<li>${esc(c)}</li>`).join('')}</ul>
<h2>Aptitudes</h2>
<div class="grid3">${SKILLS.map(g => `<div><h3>${esc(g.g)}</h3><ul>${g.items.map(([a, b]) => `<li>${esc(a)}<span>${esc(b)}</span></li>`).join('')}</ul></div>`).join('')}</div>
<p class="foot">Más información y proyectos en samuel.nunezsouto.com</p>
</body></html>`;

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
await page.pdf({ path: `${OUT}/${PDF}`, format: 'A4', printBackground: true, preferCSSPageSize: true });
await browser.close();
console.log('Páginas generadas: entrada, formal, foto y CV en PDF.');
