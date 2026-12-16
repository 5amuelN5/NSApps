// Núñez Souto Journal: genera todas las páginas de nunezsouto.com a partir del catálogo y de los datos curiosos.
//   node tools/diario.mjs
// Lee  assets/catalog.js, assets/facts.js y assets/facts-detail.js
// Crea index.html (portada), <seccion>/index.html, <seccion>/<proyecto>/index.html, sabias-que/<dato>/index.html,
//      redaccion/index.html, 404.html, sitemap.xml y robots.txt
// Los proyectos en sí (…/jugar/, …/usar/, …/revisar/) no se tocan.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://nunezsouto.com';
const load = f => { const w = { window: {} }; vm.runInNewContext(readFileSync(join(ROOT, f), 'utf8'), w); return w.window; };
const { NS_CATALOG: CAT } = load('assets/catalog.js');
const { NS_FACTS: FACTS } = load('assets/facts.js');
const { NS_FACT_DETAIL: DETAIL } = load('assets/facts-detail.js');

const SEC = Object.fromEntries(CAT.SECTIONS.map(s => [s.id, s]));
const IT = CAT.ITEMS.map(i => ({ ...i, firma: i.firma || 'Samuel Núñez', titular: i.titular || i.name, entradilla: i.entradilla || i.desc }))
  .sort((a, b) => b.date.localeCompare(a.date));
IT.forEach(i => { i.page = `/${i.sec}/${i.id}/`; i.app = `${i.page}${SEC[i.sec].sub}/`; });
const bySec = s => IT.filter(i => i.sec === s);

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const MES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const corto = d => { const [y, m, dd] = d.split('-').map(Number); return `${dd} ${MES[m - 1].slice(0, 3)}. ${y}`; };
const NT = '<span class="sr"> (se abre en otra pestaña)</span>';
const out = (rel, html) => { const f = join(ROOT, rel); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, html); };
const V = Date.now().toString(36);   // versión de los estilos y el script: el navegador no usa una copia vieja

/* ---------- piezas comunes ---------- */
function head({ title, desc, path, image = '/icons/og.png', type = 'website' }) {
  const full = title === 'Núñez Souto Journal' ? title : `${title} · Núñez Souto Journal`;
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(full)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${SITE}${path}">
<meta name="theme-color" content="#f6f2e8" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#171512" media="(prefers-color-scheme: dark)">
<script>/* edición de día o de noche, guardada para todo nunezsouto.com */try{var m=document.cookie.match(/(?:^|; )ns_theme=(light|dark)/);if(m)document.documentElement.dataset.theme=m[1]}catch(e){}</script>
<link rel="icon" type="image/svg+xml" href="/logo.svg">
<link rel="icon" type="image/png" sizes="32x32" href="/icons/favicon-32.png">
<link rel="apple-touch-icon" href="/icons/apple-touch-icon.png">
<link rel="manifest" href="/manifest.webmanifest">
<meta name="apple-mobile-web-app-title" content="NS Journal">
<meta property="og:type" content="${type}">
<meta property="og:site_name" content="Núñez Souto Journal">
<meta property="og:locale" content="es_ES">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${SITE}${path}">
<meta property="og:image" content="${SITE}${image.split('?')[0]}">
<meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=UnifrakturMaguntia&family=Libre+Caslon+Text:ital,wght@0,400;0,700;1,400&family=Libre+Franklin:wght@400;600;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/diario.css?v=${V}">
</head>`;
}
// carátula en WebP (más ligera) con el JPG de siempre de reserva; las redes sociales siguen usando el JPG
const webp = src => src.replace(/\.jpg(\?.*)?$/, '.webp$1');
const pic = (src, attrs) => `<picture><source type="image/webp" srcset="${webp(src)}"><img src="${src}" ${attrs}></picture>`;
const NAV = [['', 'Portada'], ['ocio', 'Ocio'], ['tecnologia', 'Tecnología'], ['campus', 'Campus'], ['redaccion', 'La redacción']];
function page({ title, desc, path, image, here = '', body, scripts = '' }) {
  const items = NAV.map(([k, n]) => `<a class="s" href="/${k ? k + '/' : ''}"${k === here ? ' aria-current="page"' : ''} style="--c:var(--${k || 'ink'})">${n}</a>`).join('');
  return `${head({ title, desc, path, image })}
<body>
<button class="skip" type="button" data-skip>Saltar al contenido</button>
<header class="wrap">
  <div class="topline"><span data-today></span><span id="count">${IT.length} proyectos en 3 secciones</span></div>
  <div class="mast"><p class="h1"><a href="/" aria-label="Núñez Souto Journal, ir a la portada">Núñez Souto Journal</a></p></div>
  <div class="dateline"><i>«Todo lo que cabe en una pestaña»</i><span data-madrid></span><button type="button" id="theme" class="theme" aria-pressed="false">Edición de noche</button></div>
</header>
<nav class="secnav" id="secnav" aria-label="Secciones"><div class="wrap"><a class="mini" href="/">Núñez Souto Journal</a><button type="button" class="menu" aria-expanded="false" aria-controls="secitems"><span class="burger" aria-hidden="true"></span><span>Secciones</span></button><div class="items" id="secitems">${items}</div></div></nav>
<main id="v" class="wrap" tabindex="-1">
${body}
</main>
<footer><div class="wrap"><div class="m">Núñez Souto Journal</div><nav aria-label="Secciones del pie">${NAV.map(([k, n]) => `<a href="/${k ? k + '/' : ''}">${n}</a>`).join('')}</nav><p>Fundado en 2026 · Se publica solo cada vez que sale algo nuevo en nunezsouto.com</p></div></footer>
${scripts}<script src="/assets/diario.js?v=${V}"></script>
</body>
</html>
`;
}
const kick = i => `${SEC[i.sec].name} · ${esc(i.kind)}${i.modo ? ' · ' + i.modo : ''}`;
const card = i => `<a class="card" href="${i.page}" style="--c:var(--${i.sec})"${i.modo ? ` data-modo="${i.modo}"` : ''}>
  ${pic(i.cover, 'alt="" loading="lazy" width="960" height="600"')}
  <p class="kick">${kick(i)}</p><h3>${esc(i.titular)}</h3><p class="deck">${esc(i.entradilla)}</p>
  <p class="meta">Por ${esc(i.firma)} · ${corto(i.date)}</p><span class="go">Ver ${esc(i.name)} →</span></a>`;
const howTo = i => i?.pasos ? `<h3 class="kick" style="--c:var(--${i.sec});font-size:13px">Cómo funciona ${esc(i.name)}</h3><ol class="steps row">${i.pasos.map(p => `<li>${esc(p)}</li>`).join('')}</ol>` : '';
const masPronto = s => `<p class="nx">Pronto, más ${SEC[s].sala}. ${s === 'tecnologia' ? 'Como las que ya hay, funcionarán en el navegador, sin instalar nada y sin cuentas.' : ''}</p>`;
const bandhead = (s, h = 'h2') => { const n = bySec(s).length; return `<div class="bandhead" style="--c:var(--${s})"><${h}><a href="/${s}/">${SEC[s].name}</a></${h}><p>${esc(SEC[s].desc)}</p><a class="all" href="/${s}/" aria-label="Ver la sección ${SEC[s].name}">${n === 1 ? 'Ver la sección' : `Ver los ${n}`} →</a></div>`; };
const redac = () => `<div class="box redac"><h2 class="rh">La redacción</h2>${CAT.PEOPLE.map(p => `<a href="${p.url}">${p.photo ? `<img src="${p.photo}" alt="" width="140" height="140">` : `<span class="mono" aria-hidden="true">${esc(p.mono)}</span>`}<span><b>${esc(p.name)}</b><small>${esc(p.bio)}</small><em>Su página →</em></span></a>`).join('')}<a class="more" href="/redaccion/">Conoce a la redacción →</a></div>`;
const factBox = f => `<a class="box fact" href="/sabias-que/${f.id}/" data-fact><p class="kick fk">¿Sabías que…? · ${esc(f.t)}</p><h3>${esc(f.h)}</h3><p>${esc(f.f)}</p><span class="go" style="--c:var(--ink)">Más información →</span></a>`;
const DESC = 'El diario de los Núñez Souto: juegos, herramientas y apuntes que funcionan en el navegador, sin instalar nada.';

/* ---------- portada ---------- */
{
  const lead = IT[0], ticker = IT[1];
  const sectionBand = s => {
    const list = bySec(s), shown = s === 'campus' ? list.filter(x => x !== lead).slice(0, 4) : list.slice(0, 4);
    const fill = shown.length < 4 ? `<div class="panel" style="grid-column:span ${4 - shown.length}">${howTo(shown[0])}${masPronto(s)}</div>` : '';
    return `<section class="band">${bandhead(s)}<div class="cards">${shown.map(card).join('')}${fill}</div></section>`;
  };
  out('index.html', page({
    title: 'Núñez Souto Journal', desc: DESC, path: '/', here: '',
    body: `<a class="ticker" href="${ticker.page}"><b>ÚLTIMA HORA</b><span>${esc(ticker.titular)}</span></a>
<h1 class="sr">Núñez Souto Journal: portada</h1>
<section class="lead" aria-label="Noticia principal">
  <a class="txt" href="${lead.page}" style="--c:var(--${lead.sec})"><p class="kick">${SEC[lead.sec].name} · Lo último</p><h2>${esc(lead.titular)}</h2><p class="deck">${esc(lead.entradilla)}</p><p class="meta">Por ${esc(lead.firma)} · ${corto(lead.date)}</p><span class="go">Ver ${esc(lead.name)} →</span></a>
  <figure><a href="${lead.page}" tabindex="-1" aria-hidden="true">${pic(lead.cover, 'alt="" width="1200" height="750" fetchpriority="high"')}</a><figcaption>${esc(lead.name)}, en ${SEC[lead.sec].name}</figcaption></figure>
  <div class="rail">${redac()}<p class="lema">Dos hermanos, una web.</p></div>
  <div class="factrow" id="factrow">${factBox(FACTS[0])}</div>
</section>
${['ocio', 'tecnologia', 'campus'].map(sectionBand).join('\n')}
<section class="band last" aria-labelledby="h-ult"><h2 class="kick" id="h-ult" style="font-size:13px">Lo último en el diario</h2><div class="latest">${IT.slice(0, 6).map(i => `<a href="${i.page}" style="--c:var(--${i.sec})"><span><small>${SEC[i.sec].name} · ${corto(i.date)}</small><b>${esc(i.titular)}</b></span></a>`).join('')}</div></section>`,
    // el dato curioso cambia en cada visita: el script elige uno de facts.js
    scripts: '<script src="/assets/facts.js"></script>\n',
  }));
}

/* ---------- secciones ---------- */
for (const s of CAT.SECTIONS) {
  const list = bySec(s.id);
  const chips = s.id === 'ocio' ? `<div class="chips" role="group" aria-label="Filtrar juegos">${[['Todos', ''], ['Multijugador', 'Multijugador'], ['Individual', 'Individual']].map(([n, v], k) => `<button type="button" data-filter="${v}" aria-pressed="${k === 0}">${n} · ${v ? list.filter(i => i.modo === v).length : list.length}</button>`).join('')}</div>` : '';
  let body;
  if (s.id === 'campus') {
    const groups = [...new Set(list.map(i => i.grupo || 'Otros'))];
    body = groups.map(g => `<h2 class="sub">${esc(g)}</h2><div class="cards c3">${list.filter(i => (i.grupo || 'Otros') === g).map(card).join('')}</div>`).join('');
  } else {
    const fill = list.length < 3 ? `<div class="panel span2">${howTo(list[0])}${masPronto(s.id)}</div>` : '';
    body = `<h2 class="sr">Todos los ${s.sala}</h2><div class="cards c3" style="margin-top:24px" data-cards>${list.map(card).join('')}${fill}</div><p class="none" data-none hidden>No hay juegos con ese filtro.</p>`;
  }
  out(`${s.id}/index.html`, page({
    title: s.name, desc: `${s.name}: ${s.desc}`, path: `/${s.id}/`, here: s.id,
    body: `<header class="sechead" style="--c:var(--${s.id})"><p class="kick">Sección · ${list.length} ${list.length === 1 ? s.uno : s.sala}</p><h1 class="h2">${s.name}</h1><p>${esc(s.desc)}</p>${chips}</header>
${body}
<div style="padding:22px 0 34px"></div>`,
  }));
}

/* ---------- cada proyecto ---------- */
for (const i of IT) {
  const S = SEC[i.sec], others = bySec(i.sec).filter(x => x !== i).slice(0, 3);
  const incluye = i.incluye || (i.sec === 'campus' ? CAT.INCLUYE_APUNTES : null);
  const ficha = [['Sección', S.name], ['Tipo', i.kind], ...(i.modo ? [['Modo', i.modo]] : []), ...(i.grupo ? [['Curso', i.grupo]] : []), ['Publicado', corto(i.date)], ['Firma', i.firma], ...(i.extra || [])];
  out(`${i.sec}/${i.id}/index.html`, page({
    title: i.name, desc: i.desc, path: i.page, here: i.sec, image: i.cover,
    body: `<nav class="crumbs" aria-label="Estás en"><a href="/">Portada</a><span aria-hidden="true">›</span><a href="/${i.sec}/">${S.name}</a><span aria-hidden="true">›</span><span aria-current="page">${esc(i.name)}</span></nav>
<article class="proj" style="--c:var(--${i.sec})">
  <header class="phead"><p class="kick">${kick(i)}</p><h1 class="h2">${esc(i.name)}</h1><p class="dlead">${esc(i.entradilla)}</p></header>
  <div class="pbody">
    <figure class="pfig">${pic(i.cover, `alt="Captura de ${esc(i.name)}" width="1200" height="750"`)}</figure>
    <div class="ptext">${(i.cuerpo || [i.desc]).map(p => `<p>${esc(p)}</p>`).join('')}
      ${i.pasos ? `<h2 class="kick" style="margin-top:1.4em">Cómo funciona</h2><ol class="steps">${i.pasos.map(p => `<li>${esc(p)}</li>`).join('')}</ol>` : ''}
      ${incluye ? `<h2 class="kick" style="margin-top:1.4em">Qué incluye</h2><ul class="inc">${incluye.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}</div>
    <div class="pside">
      <dl class="ficha">${ficha.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
      <a class="cta" href="${i.app}">${S.act} <span aria-hidden="true">→</span></a>
      <p class="host">nunezsouto.com${i.app}</p>
    </div>
  </div>
</article>
<div class="ctabar" data-ctabar><a href="${i.app}" style="--c:var(--${i.sec})"><span class="n">${esc(i.name)}</span><span class="b">${S.act} <span aria-hidden="true">→</span></span></a></div>
${others.length ? `<section class="band last" aria-labelledby="h-more"><div class="bandhead" style="--c:var(--${i.sec})"><h2 id="h-more">Más en ${S.name}</h2><a class="all" href="/${i.sec}/">Ver la sección →</a></div><div class="cards c3">${others.map(card).join('')}</div></section>` : ''}`,
  }));
}

/* ---------- datos curiosos ---------- */
for (const f of FACTS) {
  const d = DETAIL[f.id] || {};
  const paras = (d.intro || '').split(/\n\n+/).filter(Boolean).map(p => `<p>${esc(p)}</p>`).join('');
  out(`sabias-que/${f.id}/index.html`, page({
    title: f.h, desc: f.f, path: `/sabias-que/${f.id}/`,
    body: `<nav class="crumbs" aria-label="Estás en"><a href="/">Portada</a><span aria-hidden="true">›</span><span aria-current="page">¿Sabías que…?</span></nav>
<header class="sechead" style="--c:var(--ink)"><p class="kick">¿Sabías que…? · ${esc(f.t)}</p><h1 class="dh">${esc(f.h)}</h1><p class="dlead">${esc(f.f)}</p></header>
<article class="dato">
  <div class="dtext">${paras}</div>
  ${d.nums ? `<dl class="dnums">${d.nums.map(n => `<div><dt>${esc(n.l)}</dt><dd><b>${esc(n.v)}</b> ${esc(n.u || '')}</dd></div>`).join('')}</dl>` : ''}
  ${d.viz ? `<figure class="viz">${d.viz}${d.cap ? `<figcaption class="cap">${esc(d.cap)}</figcaption>` : ''}</figure>` : ''}
  ${d.ex ? `<section class="dex" aria-labelledby="h-ex"><h2 class="kick" id="h-ex">Para hacerse una idea</h2><ul>${d.ex.map(x => `<li>${esc(x)}</li>`).join('')}</ul></section>` : ''}
  ${d.fix ? `<div class="box errata"><p class="kick">Fe de erratas</p><p>${esc(d.fix)}</p></div>` : ''}
  ${d.src ? `<p class="src">Fuente: ${esc(d.src)}</p>` : ''}
  <p><a class="go" style="--c:var(--ink);text-decoration:none" href="/">← Volver a la portada</a></p>
</article>`,
  }));
}

/* ---------- la redacción ---------- */
out('redaccion/index.html', page({
  title: 'La redacción', desc: 'Quiénes hacen el Núñez Souto Journal: dos hermanos, una web.', path: '/redaccion/', here: 'redaccion',
  body: `<header class="sechead" style="--c:var(--ink)"><p class="kick">Quiénes somos</p><h1 class="h2">La redacción</h1><p>Dos hermanos, una web. Cada uno tiene además su propia página.</p></header>
<section class="people">${CAT.PEOPLE.map(p => `<a href="${p.url}">${p.photo ? `<img src="${p.photo}" alt="" width="120" height="120">` : `<span class="mono" aria-hidden="true">${esc(p.mono)}</span>`}<div><h2>${esc(p.name)}</h2><p>${esc(p.bio)}</p><p class="go" style="--c:var(--ink)">${esc(p.url.replace('https://', '').replace(/\/$/, ''))} →</p></div></a>`).join('')}</section>`,
}));

/* ---------- página de error ---------- */
out('404.html', page({
  title: 'Esta noticia no existe', desc: 'La página que buscas no está en el Núñez Souto Journal.', path: '/404.html',
  body: `<header class="sechead" style="--c:var(--ink)"><p class="kick">Error 404</p><h1 class="dh">Esta noticia no existe</h1><p class="dlead">La página que buscas no está en el diario, o ha cambiado de sitio.</p></header>
<section class="band last"><h2 class="sr">Secciones</h2><p>Puedes volver a la <a href="/">portada</a> o mirar en una sección:</p><div class="cards c3">${CAT.SECTIONS.map(s => `<a class="card" href="/${s.id}/" style="--c:var(--${s.id})"><p class="kick">${s.name}</p><h3>${esc(s.desc)}</h3><span class="go">Ir a ${s.name} →</span></a>`).join('')}</div></section>`,
}));

/* ---------- para los buscadores ---------- */
const urls = ['/', ...CAT.SECTIONS.map(s => `/${s.id}/`), '/redaccion/', ...IT.flatMap(i => [i.page, i.app]), ...FACTS.map(f => `/sabias-que/${f.id}/`)];
out('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url><loc>${SITE}${u}</loc></url>`).join('\n')}\n</urlset>\n`);
out('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`Diario generado: portada, ${CAT.SECTIONS.length} secciones, ${IT.length} proyectos, ${FACTS.length} datos curiosos y la redacción.`);
