/* nunezsouto.com — dibuja la portada y cada sección a partir de assets/catalog.js. Diseño en DESIGN.md. */
(() => {
'use strict';

const { FOLDERS, ITEMS } = window.NS_CATALOG;
const FACTS = window.NS_FACTS || [];
const PHOTOS = window.NS_PHOTOS || {};
const here = document.body.dataset.folder || '';
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

/* ---------- datos ---------- */
const F = Object.fromEntries(FOLDERS.map((f) => [f.path, f]));
const parentOf = (p) => p.split('/').slice(0, -1).join('/');
const topOf = (p) => p.split('/')[0];
const TOPS = FOLDERS.filter((f) => !f.path.includes('/'));
const byNew = (a, b) => b.date.localeCompare(a.date);
const byName = (a, b) => a.name.localeCompare(b.name, 'es');
const subfolders = (p) => FOLDERS.filter((f) => parentOf(f.path) === p);
const itemsUnder = (p) => ITEMS.filter((i) => !p || i.folder === p || i.folder.startsWith(p + '/')).sort(byNew);
const trail = (p) => { const out = []; let cur = p; while (cur) { if (F[cur]) out.unshift(F[cur]); cur = parentOf(cur); } return out; };
const tone = (p) => { const t = F[topOf(p)] || {}; return `data-s="${topOf(p)}" style="--c:${t.color || 'var(--ink)'};--on:${t.on || '#fff'}"`; };
const TOKEN = { herramientas: 'tools', juegos: 'games', apuntes: 'notes' };
const accentOf = (p) => `var(--${TOKEN[topOf(p)] || 'ink'}-d, ${(F[topOf(p)] || {}).color || 'var(--ink)'})`;

const NOUN = { herramientas: ['herramienta', 'herramientas'], juegos: ['juego', 'juegos'], apuntes: ['apunte', 'apuntes'] };
const VERB = { herramientas: 'Abrir', juegos: 'Jugar', apuntes: 'Estudiar' };
const FEM = { herramientas: true };
const nounOf = (p) => NOUN[topOf(p)] || ['elemento', 'elementos'];
const allOf = (p) => `${FEM[topOf(p)] ? 'Todas las' : 'Todos los'} ${nounOf(p)[1]}`;
const theOf = (p) => `${FEM[topOf(p)] ? 'Las' : 'Los'} ${nounOf(p)[1]}`;
const plural = (n, [one, many]) => `${n} ${n === 1 ? one : many}`;
function summary(p) {
  const subs = subfolders(p).length, n = itemsUnder(p).length;
  if (!subs && !n) return 'Vacía';
  if (!subs) return plural(n, nounOf(p));
  return n ? `${plural(n, nounOf(p))} en ${plural(subs, ['carpeta', 'carpetas'])}` : plural(subs, ['carpeta', 'carpetas']);
}
const monthFmt = new Intl.DateTimeFormat('es-ES', { month: 'short', year: 'numeric' });
const fmtDate = (d) => monthFmt.format(new Date(d + 'T12:00:00')).replace('.', '');
const isNew = (d) => (Date.now() - new Date(d + 'T12:00:00')) / 864e5 <= 21;

/* Cada sección vive en su subdominio: /juegos/x/ se abre en juegos.nunezsouto.com/x/.
   En local (localhost, archivo) se usan las rutas tal cual. */
const SECTIONS = ['juegos', 'herramientas', 'apuntes'];
const LIVE = /(^|\.)nunezsouto\.com$/.test(location.hostname);
const href = (u) => {
  if (!LIVE) return u;
  const m = u.match(/^\/([^/]+)(\/.*)?$/);
  if (m && SECTIONS.includes(m[1])) return `https://${m[1]}.nunezsouto.com${m[2] || '/'}`;
  return `https://www.nunezsouto.com${u}`;
};
const urlOf = (p) => href(p ? `/${p}/` : '/');

/* ---------- utilidades ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const svg = (d, cls = '') => `<svg${cls ? ` class="${cls}"` : ''} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICON = {
  search: svg('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),
  menu: svg('<path d="M4 8h16M4 16h16"/>'),
  close: svg('<path d="M6 6l12 12M18 6 6 18"/>'),
  arrow: svg('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  left: svg('<path d="M19 12H5M11 6l-6 6 6 6"/>'),
  down: svg('<path d="m6 9 6 6 6-6"/>'),
  shuffle: svg('<path d="M4 12a8 8 0 0 1 14-5.3L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.3L4 15M4 20v-5h5"/>'),
  sun: svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>', 'sun'),
  moon: svg('<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>', 'moon'),
  folder: svg('<path d="M3 7.5A1.5 1.5 0 0 1 4.5 6H9l2 2h8.5A1.5 1.5 0 0 1 21 9.5v8a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5z"/>'),
};
const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

/* ---------- piezas comunes ---------- */
const LOGO = `<svg class="logo" viewBox="10 10 44 44" aria-hidden="true">
  <path class="q1" d="M12 31.2L12 12A19.2 19.2 0 0 1 31.2 31.2Z"/>
  <path class="q2" d="M32.8 31.2L32.8 12A19.2 19.2 0 0 1 52 31.2Z"/>
  <path class="q3" d="M31.2 32.8L31.2 52A19.2 19.2 0 0 1 12 32.8Z"/>
  <path class="q4" d="M52 32.8L52 52A19.2 19.2 0 0 1 32.8 32.8Z"/>
</svg>`;

function header() {
  return `<a class="skip" href="#main">Saltar al contenido</a>
  <header class="bar" id="bar"><div class="bar-in container">
    <a class="brand" href="${urlOf('')}" translate="no">${LOGO}<span>Núñez Souto</span></a>
    <nav class="nav" id="nav" aria-label="Secciones">${TOPS.map((f) =>
      `<a href="${urlOf(f.path)}" ${tone(f.path)} ${topOf(here) === f.path ? 'aria-current="page"' : ''}><span class="dot"></span>${esc(f.name)}</a>`).join('')}</nav>
    <div class="tools">
      <button class="search-btn" type="button" data-search aria-label="Buscar">${ICON.search}<span class="lbl">Buscar…</span><kbd>${isMac ? '⌘' : 'Ctrl'} K</kbd></button>
      <button class="icon-btn theme-btn" type="button" id="themeBtn" aria-label="Cambiar entre tema oscuro y claro">${ICON.sun}${ICON.moon}</button>
      <button class="icon-btn menu-btn" type="button" id="menuBtn" aria-label="Abrir menú" aria-expanded="false" aria-controls="nav">${ICON.menu}</button>
    </div>
  </div></header>`;
}

function footer() {
  const word = (w, cls = '') => [...w].map((ch) => `<span${cls ? ` class="${cls}"` : ''}>${ch}</span>`).join('');
  return `<footer class="foot"><div class="container">
    <p class="foot-lead">Gracias por pasarte por aquí.</p>
    <div class="wordmark" aria-hidden="true" translate="no">${word('Núñez')}<span class="sp"></span>${word('Souto', 'it')}</div>
    <div class="foot-row">
      <span>© ${new Date().getFullYear()} Núñez Souto</span>
      <nav aria-label="Pie">${TOPS.map((f) => `<a href="${urlOf(f.path)}">${esc(f.name)}</a>`).join('')}</nav>
    </div>
  </div></footer>`;
}

/* foto de cabecera con velo, grano y retícula viva */
function backdrop(key, { tint = false } = {}) {
  const p = PHOTOS[key];
  return `${p ? `<div class="photo reveal"><img src="${p.src}-2000.webp" srcset="${p.src}-1100.webp 1100w, ${p.src}-2000.webp 2000w" sizes="100vw" alt="" fetchpriority="high" decoding="async"${p.pos ? ` style="object-position:${p.pos}"` : ''}></div>` : '<div class="photo"></div>'}
    ${tint ? '<div class="tint" aria-hidden="true"></div>' : ''}
    <div class="veil" aria-hidden="true"></div><div class="grain" aria-hidden="true"></div>
    <canvas class="field" aria-hidden="true"></canvas>
    ${p ? `<p class="credit">Foto: ${p.by ? `<a href="${esc(p.page)}" rel="noopener">${esc(p.by)}</a> en ` : ''}<a href="https://unsplash.com/" rel="noopener">Unsplash</a></p>` : ''}`;
}

function card(i, { where = false } = {}) {
  const top = topOf(i.folder);
  const place = where ? trail(i.folder).slice(1).map((x) => x.name).join(' / ') : '';
  return `<a class="card rv" href="${href(i.url)}" ${tone(i.folder)}>
    ${isNew(i.date) ? '<span class="badge-new">Nuevo</span>' : ''}
    <span class="card-media"><img src="${i.cover}" alt="" width="960" height="720" loading="lazy" decoding="async"></span>
    <span class="card-body">
      <span class="card-meta"><span class="dot"></span><span>${esc(i.kind)} · <time datetime="${i.date}">${fmtDate(i.date)}</time></span></span>
      <span class="card-title">${esc(i.name)}</span>
      ${place ? `<span class="card-where">${esc(place)}</span>` : ''}
      <span class="card-desc">${esc(i.desc)}</span>
      <span class="card-go">${VERB[top] || 'Abrir'} ${ICON.arrow}</span>
    </span>
  </a>`;
}

/* lámina: ficha de las secciones, todas iguales */
function plate(i, { where = false } = {}) {
  const top = topOf(i.folder);
  const place = where ? trail(i.folder).slice(1).map((x) => x.name).join(' / ') : '';
  return `<a class="plate rv" href="${href(i.url)}" ${tone(i.folder)}>
    <span class="plate-rule" aria-hidden="true"></span>
    <span class="plate-meta"><span class="plate-kind"><span class="dot"></span>${esc(i.kind)}</span><span class="plate-date">${isNew(i.date) ? '<b>Nuevo</b> · ' : ''}<time datetime="${i.date}">${fmtDate(i.date)}</time></span></span>
    <span class="plate-mat"><img src="${i.cover}" alt="" width="960" height="720" loading="lazy" decoding="async"></span>
    <span class="plate-title">${esc(i.name)}</span>
    ${place ? `<span class="plate-where">${esc(place)}</span>` : ''}
    <span class="plate-desc">${esc(i.desc)}</span>
    <span class="plate-go"><span>${VERB[top] || 'Abrir'}</span><span class="plate-line" aria-hidden="true"></span><span class="plate-arrow">${ICON.arrow}</span></span>
  </a>`;
}

function folderRow(f, n, small = false) {
  const covers = itemsUnder(f.path).slice(0, 3).map((i) => i.cover);
  return `<li class="rv" style="--d:${n * 0.07}s"><a class="row${small ? ' sm' : ''}" href="${urlOf(f.path)}" ${tone(f.path)}>
    <span class="row-name"><span class="dot"></span>${esc(f.name)}</span>
    <span class="row-desc">${esc(f.desc || '')}</span>
    <span class="row-count">${summary(f.path)}</span>
    <span class="row-go">${ICON.arrow}</span>
    ${covers.length ? `<span class="row-thumbs" aria-hidden="true">${covers.map((c) => `<img src="${c}" alt="" loading="lazy">`).join('')}</span>` : ''}
  </a></li>`;
}

/* ---------- portada ---------- */
function home() {
  const h = new Date().getHours();
  const hello = h >= 6 && h < 13 ? 'Buenos días' : h >= 13 && h < 21 ? 'Buenas tardes' : 'Buenas noches';
  const words = TOPS.map((f) => f.name.toLowerCase());
  const recent = [...ITEMS].sort(byNew);
  return `<section class="hero hero-home" aria-labelledby="h1">
    ${backdrop('home')}
    <div class="hero-in container">
      <p class="kicker rise"><span class="live"></span>${hello}. Esto es lo que hacemos los Núñez Souto.</p>
      <h1 class="display rise" id="h1" style="--d:.1s"><span class="sr">Hacemos ${words.join(', ')} que caben en una pestaña.</span><span aria-hidden="true">Hacemos <span class="rot" id="rot"><span class="w">${words[1] || words[0]}</span></span><br>que caben en una pestaña.</span></h1>
      <p class="lead rise" style="--d:.2s">Juegos para echar una partida con amigos, herramientas que resuelven algo concreto y apuntes para preparar exámenes. Sin instalar nada: abres el enlace y funciona.</p>
      ${headline()}
    </div>
  </section>
  <section class="story" id="story" aria-label="El dato, explicado"><div><div class="story-in container" id="storyIn"></div></div></section>

  <section class="block container" aria-labelledby="h-people">
    <div class="h-sec rv"><h2 id="h-people">Quiénes somos</h2><p>Dos hermanos, dos páginas.</p></div>
    <div class="people">${PEOPLE.map((m, k) => {
      const tag = m.url ? 'a' : 'div';
      return `<${tag} class="person rv${m.url ? ' live' : ''}${m.photo ? ' has-photo' : ''}" style="--d:${k * 0.08}s"${m.url ? ` href="${m.url}"` : ''}>
      ${m.photo ? `<img class="person-photo" src="${m.photo}" alt="${esc(m.name)} Núñez Souto" width="240" height="240" loading="lazy" decoding="async">` : `<span class="initial" aria-hidden="true">${m.name[0]}</span>`}
      <span class="label">${m.name.toLowerCase()}.nunezsouto.com</span>
      <span class="person-name">${m.name} <em>Núñez</em></span>
      <span class="person-state"><span class="dot"></span>${m.url ? `Ver su página ${ICON.arrow}` : 'Página personal en preparación'}</span>
    </${tag}>`;
    }).join('')}</div>
  </section>

  <section class="block container" aria-labelledby="h-sec">
    <div class="h-sec rv"><h2 id="h-sec">Secciones</h2><p>Elige por dónde empezar.</p></div>
    <ol class="index">${TOPS.map((f, n) => folderRow(f, n)).join('')}</ol>
  </section>

  <section class="block container" aria-labelledby="h-new">
    <div class="h-sec rv"><h2 id="h-new">Lo último</h2><p>Lo más reciente que hemos subido.</p>
      <div class="end"><button class="icon-btn" type="button" data-rail="-1" aria-label="Anterior">${ICON.left}</button><button class="icon-btn" type="button" data-rail="1" aria-label="Siguiente">${ICON.arrow}</button></div></div>
    <div class="rail" id="rail" tabindex="0" role="region" aria-label="Lo último, desplazable con las flechas">${recent.map((i) => card(i, { where: true })).join('')}</div>
    <div class="rail-bar" aria-hidden="true"><i id="railBar"></i></div>
  </section>`;
}

/* las páginas personales; photo: retrato cuadrado en /photos (null = inicial dibujada) */
const PEOPLE = [
  { name: 'Samuel', url: 'https://samuel.nunezsouto.com/', photo: '/photos/samuel-480.webp' },
  { name: 'Gabriel', url: 'https://gabriel.nunezsouto.com/', photo: null },
];

/* ---------- el dato curioso: titular que se despliega en una ficha ---------- */
const FACT_TONE = { Espacio: 'herramientas', 'Tecnología': 'herramientas', Economía: 'herramientas', Juegos: 'juegos', Historia: 'juegos', Ciencia: 'juegos', Naturaleza: 'apuntes', Sostenibilidad: 'apuntes' };
let factIdx = -1;
function pickFact() {
  if (!FACTS.length) return -1;
  let last = -1; try { last = +localStorage.getItem('ns_fact'); } catch (e) { /* sin almacenamiento */ }
  let i; do { i = Math.floor(Math.random() * FACTS.length); } while (FACTS.length > 1 && (i === last || i === factIdx));
  try { localStorage.setItem('ns_fact', i); } catch (e) { /* sin almacenamiento */ }
  return (factIdx = i);
}
const factTitle = (d) => d.h || d.f;
function headline() {
  const i = pickFact();
  if (i < 0) return '';
  const d = FACTS[i];
  return `<div class="headline rise" style="--d:.3s"><div class="headline-in">
    <span class="headline-tag" id="factTag" ${FACT_TONE[d.t] ? tone(FACT_TONE[d.t]) : ''}><span class="dot"></span>¿Sabías que…? · ${esc(d.t)}</span>
    <button class="headline-btn" type="button" id="factBtn" aria-expanded="false" aria-controls="story">
      <span class="headline-h" id="factH">${esc(factTitle(d))}</span>
      <span class="headline-more">Descúbrelo ${ICON.down}</span>
    </button>
    <button class="headline-next" type="button" id="factNext">${ICON.shuffle} Otro dato</button>
  </div></div>`;
}
let detailP = null;
const loadDetail = () => detailP || (detailP = new Promise((ok) => {
  if (window.NS_FACT_DETAIL) return ok(window.NS_FACT_DETAIL);
  const s = document.createElement('script');
  s.src = '/assets/facts-detail.js?v=13'; s.onload = () => ok(window.NS_FACT_DETAIL || {}); s.onerror = () => ok({});
  document.head.appendChild(s);
}));
async function renderStory() {
  const d = FACTS[factIdx], k = FACT_TONE[d.t];
  const all = await loadDetail();
  const x = (all[d.id] || {});
  const paras = (x.intro || '').split(/\n\n+/).filter(Boolean);
  const accent = k ? accentOf(k) : 'var(--ink)';
  $('#story').style.setProperty('--rc', accent);
  $('#storyIn').innerHTML = `<div>
      <div class="story-top"><span class="headline-tag" ${k ? tone(k) : ''}><span class="dot"></span>${esc(d.t)}</span>
        <button class="close-btn" type="button" id="storyClose">${ICON.close} Cerrar</button></div>
      <h2 class="story-h" tabindex="-1" id="storyH">${esc(factTitle(d))}</h2>
      <p class="story-f">${esc(d.f)}</p>
      ${paras.length ? `<div class="story-body">${paras.map((p) => `<p>${esc(p)}</p>`).join('')}</div>` : ''}
      ${x.nums && x.nums.length ? `<div class="story-nums">${x.nums.map((n) => `<div class="num"><b>${esc(n.v)}<small>${esc(n.u || '')}</small></b><span>${esc(n.l)}</span></div>`).join('')}</div>` : ''}
      ${x.ex && x.ex.length ? `<ol class="story-ex">${x.ex.map((e, n) => `<li data-n="${n + 1}">${esc(e)}</li>`).join('')}</ol>` : ''}
      ${x.src ? `<p class="story-src">Fuente: ${esc(x.src)}</p>` : ''}
      ${x.fix ? `<p class="story-fix">Nota: ${esc(x.fix)}</p>` : ''}
    </div>
    ${x.viz ? `<figure class="story-viz"><div class="frame viz">${x.viz}</div>${x.cap ? `<figcaption>${esc(x.cap)}</figcaption>` : ''}</figure>` : ''}`;
  $('#storyClose').addEventListener('click', () => toggleStory(false));
}
function toggleStory(open) {
  const story = $('#story'), btn = $('#factBtn');
  btn.setAttribute('aria-expanded', String(open));
  if (open) {
    renderStory().then(() => {
      story.classList.add('open');
      setTimeout(() => { story.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }); $('#storyH')?.focus({ preventScroll: true }); }, 250);
    });
  } else {
    story.classList.remove('open');
    btn.focus({ preventScroll: true });
    $('.headline').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
  }
}
function bindFact() {
  const btn = $('#factBtn'); if (!btn) return;
  btn.addEventListener('click', () => toggleStory(btn.getAttribute('aria-expanded') !== 'true'));
  btn.addEventListener('pointerenter', loadDetail, { once: true });
  $('#factNext').addEventListener('click', () => {
    const d = FACTS[pickFact()], k = FACT_TONE[d.t];
    const h = $('#factH'), tag = $('#factTag');
    h.classList.remove('headline-swap'); void h.offsetWidth; h.classList.add('headline-swap');
    h.textContent = factTitle(d);
    tag.innerHTML = `<span class="dot"></span>¿Sabías que…? · ${esc(d.t)}`;
    const t = k ? F[k] : null;
    tag.style.setProperty('--c', t ? t.color : 'var(--ink)');
    if (btn.getAttribute('aria-expanded') === 'true') renderStory();
  });
}

/* ---------- sección ---------- */
const state = { kind: '', sort: 'new' };
function sectionView(p) {
  const f = F[p];
  if (!f) {
    return `<section class="hero hero-sec" aria-labelledby="h1">${backdrop('home')}<div class="hero-in container">
      <nav class="crumbs" aria-label="Ruta"><a href="${urlOf('')}">nunezsouto</a></nav>
      <h1 class="display s-title" id="h1">No encontrada</h1>
      <p class="lead">Esta carpeta no existe. <a href="${urlOf('')}" style="text-decoration:underline">Vuelve al inicio</a> para ver todo el contenido.</p>
    </div></section>`;
  }
  const t = trail(p);
  const all = itemsUnder(p);
  const subs = subfolders(p);
  const crumbs = [`<a href="${urlOf('')}">nunezsouto</a>`, ...t.slice(0, -1).map((x) => `<a href="${urlOf(x.path)}">${esc(x.name.toLowerCase())}</a>`), `<span aria-current="page">${esc(f.name.toLowerCase())}</span>`]
    .join('<span class="sep" aria-hidden="true">/</span>');
  const last = all[0];
  return `<section class="hero hero-sec" ${tone(p)} aria-labelledby="h1">
    ${backdrop(topOf(p), { tint: true })}
    <div class="hero-in container">
      <nav class="crumbs rise" aria-label="Ruta">${crumbs}</nav>
      <h1 class="display s-title rise" id="h1" style="--d:.08s"><span class="mark" aria-hidden="true"></span>${esc(f.name)}</h1>
      <p class="lead rise" style="--d:.16s">${esc(f.desc || '')}</p>
      <div class="s-stats rise" style="--d:.24s"><span><b>${summary(p)}</b></span>${last ? `<span>Lo último: <b>${esc(last.name)}</b>, ${fmtDate(last.date)}</span>` : ''}</div>
    </div>
  </section>
  ${subs.length ? `<section class="block container" aria-labelledby="h-subs">
    <div class="h-sec rv"><h2 id="h-subs">Carpetas</h2><p>${plural(subs.length, ['carpeta', 'carpetas'])}</p></div>
    <ol class="index">${subs.map((s, n) => folderRow(s, n, true)).join('')}</ol>
  </section>` : ''}
  ${subs.length ? '' : `<section class="block container" aria-labelledby="h-items">
    <div class="h-sec rv"><h2 id="h-items">${esc(allOf(p))}</h2></div>
    ${all.length ? toolbar(all) : ''}
    <div class="plates" id="grid"></div>
  </section>`}`;
}
/* filtros: en Juegos, por modo de juego; en el resto, por tipo */
const MODOS = ['Multijugador', 'Individual'];
const facet = (i) => (topOf(i.folder) === 'juegos' && i.modo) || i.kind;
function toolbar(all) {
  const isGames = topOf(here) === 'juegos';
  const kinds = isGames ? MODOS.filter((m) => all.some((i) => facet(i) === m)) : [...new Set(all.map(facet))];
  const chips = kinds.length > 1
    ? `<div class="chips" role="group" aria-label="${isGames ? 'Filtrar por modo de juego' : 'Filtrar por tipo'}"><button class="chip" type="button" data-kind="" aria-pressed="true">${isGames ? 'Todos' : 'Todo'}<span class="n">${all.length}</span></button>${kinds.map((k) =>
        `<button class="chip" type="button" data-kind="${esc(k)}" aria-pressed="false">${esc(k)}<span class="n">${all.filter((i) => facet(i) === k).length}</span></button>`).join('')}</div>`
    : '<span></span>';
  return `<div class="toolbar rv">${chips}${all.length > 1 ? `<label class="sort">Ordenar<select id="sort"><option value="new">Más recientes</option><option value="az">A–Z</option></select></label>` : ''}</div>`;
}
function drawGrid() {
  const grid = $('#grid'); if (!grid) return;
  const hasSubs = subfolders(here).length > 0;
  let list = itemsUnder(here).filter((i) => !state.kind || facet(i) === state.kind);
  if (state.sort === 'az') list = [...list].sort(byName);
  grid.innerHTML = list.length
    ? list.map((i) => plate(i, { where: hasSubs })).join('')
    : `<div class="empty"><b>Aún no hay nada aquí</b>${esc(theOf(here))} que se suban a esta carpeta aparecerán en esta página.</div>`;
  reveal(grid);
}
function bindToolbar() {
  $$('.chip').forEach((b) => b.addEventListener('click', () => {
    state.kind = b.dataset.kind;
    $$('.chip').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    drawGrid();
  }));
  const s = $('#sort'); if (s) s.addEventListener('change', () => { state.sort = s.value; drawGrid(); });
}

/* ---------- vida: retícula de puntos que reacciona al cursor ---------- */
function field() {
  const c = $('.field'); if (!c) return;
  const host = c.parentElement;
  const ctx = c.getContext('2d');
  const GAP = 28, R = 170;
  let w = 0, h = 0, pts = [], mx = -1e4, my = -1e4, tx = -1e4, ty = -1e4, raf = 0, visible = true, dotCol = '#888', accCol = '#fff';
  const resolve = (v) => { const i = document.createElement('i'); i.style.color = v; i.style.display = 'none'; host.appendChild(i); const out = getComputedStyle(i).color; i.remove(); return out; };
  const readColors = () => { const s = getComputedStyle(c); dotCol = resolve(s.getPropertyValue('--dot').trim() || '#888'); accCol = resolve(s.getPropertyValue('--rc').trim() || '#fff'); };
  const size = () => {
    const r = c.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
    w = r.width; h = r.height; c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    pts = []; for (let y = GAP / 2; y < h; y += GAP) for (let x = GAP / 2; x < w; x += GAP) pts.push(x, y);
  };
  const draw = (now) => {
    mx += (tx - mx) * 0.14; my += (ty - my) * 0.14;
    const t = now / 1000;
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < pts.length; i += 2) {
      const x = pts[i], y = pts[i + 1], dx = x - mx, dy = y - my, d = Math.sqrt(dx * dx + dy * dy);
      let k = d < R ? 1 - d / R : 0; k *= k;
      const wave = reduce ? 0 : Math.sin(x * 0.011 + t * 0.8) * Math.sin(y * 0.014 - t * 0.6);
      const r = 0.9 + k * 2.6 + Math.max(0, wave - 0.55) * 1.6;
      const push = d > 0 ? (k * 16) / d : 0;
      ctx.globalAlpha = k > 0.04 ? 0.4 + 0.6 * k : 1;
      ctx.fillStyle = k > 0.04 ? accCol : dotCol;
      ctx.beginPath(); ctx.arc(x + dx * push, y + dy * push, r, 0, 6.2832); ctx.fill();
    }
    ctx.globalAlpha = 1;
    raf = !reduce && visible ? requestAnimationFrame(draw) : 0;
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(draw); };
  readColors(); size(); kick();
  new ResizeObserver(() => { size(); kick(); }).observe(host);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) kick(); }).observe(host);
  host.addEventListener('pointermove', (e) => { const r = c.getBoundingClientRect(); tx = e.clientX - r.left; ty = e.clientY - r.top; if (mx < -1e3) { mx = tx; my = ty; } kick(); });
  host.addEventListener('pointerleave', () => { tx = -1e4; ty = -1e4; kick(); });
  document.addEventListener('ns:colors', () => { readColors(); kick(); });
}

/* foto con profundidad al hacer scroll y cabecera que se vuelve sólida */
function scrollFx() {
  const bar = $('#bar'), img = $('.photo img'), hero = $('.hero');
  let ticking = false;
  const run = () => {
    ticking = false;
    const y = window.scrollY;
    bar.classList.toggle('solid', y > 24);
    if (img && !reduce && hero && y < hero.offsetHeight) img.style.setProperty('--py', `${y * 0.28}px`);
  };
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(run); } }, { passive: true });
  run();
}

/* palabra que rota en el titular, con el color de su sección */
function setAccent(p) { document.documentElement.style.setProperty('--rc', accentOf(p)); document.dispatchEvent(new Event('ns:colors')); }
function rotator() {
  const el = $('#rot'); if (!el) return;
  let k = TOPS.length > 1 ? 1 : 0;
  setAccent(TOPS[k].path);
  if (reduce) return;
  setInterval(() => {
    if (document.hidden) return;
    const cur = $('.w', el);
    cur.classList.add('out');
    setTimeout(() => {
      k = (k + 1) % TOPS.length;
      cur.textContent = TOPS[k].name.toLowerCase(); cur.classList.remove('out'); cur.classList.add('in');
      setAccent(TOPS[k].path);
      setTimeout(() => cur.classList.remove('in'), 520);
    }, 300);
  }, 3000);
}

/* foco de luz en las tarjetas */
function spotlight(root = document) {
  if (!finePointer) return;
  $$('.card', root).forEach((el) => el.addEventListener('pointermove', (e) => {
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`); el.style.setProperty('--my', `${e.clientY - r.top}px`);
  }));
}

/* carril horizontal: flechas, teclado, arrastre y barra de progreso */
function rail() {
  const r = $('#rail'); if (!r) return;
  const bar = $('#railBar');
  const update = () => {
    const max = r.scrollWidth - r.clientWidth;
    const vis = Math.min(1, r.clientWidth / r.scrollWidth);
    const wpc = Math.max(12, vis * 100);
    bar.style.width = `${wpc}%`;
    bar.style.transform = `translateX(${max > 0 ? (r.scrollLeft / max) * (100 / wpc - 1) * 100 : 0}%)`;
    $$('[data-rail]').forEach((b) => { b.disabled = max <= 0; b.style.opacity = max <= 0 ? '.4' : ''; });
  };
  r.addEventListener('scroll', update, { passive: true });
  new ResizeObserver(update).observe(r);
  $$('[data-rail]').forEach((b) => b.addEventListener('click', () => r.scrollBy({ left: +b.dataset.rail * r.clientWidth * 0.8, behavior: reduce ? 'auto' : 'smooth' })));
  r.addEventListener('keydown', (e) => { if (e.target === r && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) { e.preventDefault(); r.scrollBy({ left: (e.key === 'ArrowRight' ? 1 : -1) * 300, behavior: reduce ? 'auto' : 'smooth' }); } });
  let down = false, sx = 0, sl = 0, moved = false;
  r.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse' || e.button !== 0) return; down = true; moved = false; sx = e.clientX; sl = r.scrollLeft; });
  window.addEventListener('pointermove', (e) => {
    if (!down) return;
    const dx = e.clientX - sx;
    if (!moved && Math.abs(dx) > 6) { moved = true; r.classList.add('drag'); }
    if (moved) r.scrollLeft = sl - dx;
  });
  window.addEventListener('pointerup', () => { if (!down) return; down = false; r.classList.remove('drag'); setTimeout(() => { moved = false; }, 0); });
  r.addEventListener('click', (e) => { if (moved) e.preventDefault(); }, true);
  r.addEventListener('dragstart', (e) => e.preventDefault());
  update();
}

/* entrada al hacer scroll */
const io = 'IntersectionObserver' in window && !reduce
  ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px' })
  : null;
function reveal(root = document) { $$('.rv', root).forEach((el) => (io ? io.observe(el) : el.classList.add('in'))); }

/* tema oscuro (por defecto) o claro, compartido por todos los subdominios */
function theme() {
  $('#themeBtn').addEventListener('click', () => {
    const root = document.documentElement;
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    if (next === 'dark') delete root.dataset.theme; else root.dataset.theme = 'light';
    document.cookie = `ns_theme=${next}; path=/; max-age=31536000; SameSite=Lax${LIVE ? '; domain=.nunezsouto.com' : ''}`;
    $('meta[name="theme-color"]')?.setAttribute('content', next === 'dark' ? '#0D0E10' : '#F5F4EF');
    document.dispatchEvent(new Event('ns:colors'));
  });
}

function menu() {
  const bar = $('#bar'), btn = $('#menuBtn');
  const set = (open) => { bar.classList.toggle('open', open); btn.setAttribute('aria-expanded', String(open)); btn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú'); btn.innerHTML = open ? ICON.close : ICON.menu; };
  btn.addEventListener('click', () => set(!bar.classList.contains('open')));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && bar.classList.contains('open')) { set(false); btn.focus(); } });
}

/* ---------- buscador (Ctrl/⌘ K o /) ---------- */
function palette() {
  let box = null, sel = 0, results = [], opener = null;
  const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const entries = [
    ...[...ITEMS].sort(byNew).map((i) => ({ type: 'Contenido', name: i.name, sub: `${i.kind} · ${F[i.folder].name}`, url: href(i.url), cover: i.cover, path: i.folder, hay: `${i.name} ${i.kind} ${i.desc} ${trail(i.folder).map((x) => x.name).join(' ')}` })),
    ...FOLDERS.map((f) => ({ type: 'Carpetas', name: f.name, sub: trail(f.path).slice(0, -1).map((x) => x.name).join(' / ') || summary(f.path), url: urlOf(f.path), path: f.path, hay: `${f.name} ${f.desc || ''}` })),
  ];
  const open = () => {
    if (box) return;
    opener = document.activeElement;
    box = document.createElement('div');
    box.className = 'palette';
    box.innerHTML = `<div class="palette-box" role="dialog" aria-modal="true" aria-label="Buscar en nunezsouto.com">
      <div class="palette-in">${ICON.search}<input id="pq" type="text" name="q" placeholder="Busca juegos, herramientas o apuntes…" autocomplete="off" spellcheck="false" role="combobox" aria-expanded="true" aria-controls="pl" aria-label="Buscar"><kbd>Esc</kbd></div>
      <div class="palette-list" id="pl" role="listbox"></div>
      <div class="palette-foot"><span><kbd>↑</kbd> <kbd>↓</kbd> moverse</span><span><kbd>↵</kbd> abrir</span><span><kbd>Esc</kbd> cerrar</span></div>
    </div>`;
    document.body.appendChild(box);
    document.documentElement.style.overflow = 'hidden';
    const input = $('#pq', box);
    input.addEventListener('input', () => { sel = 0; draw(input.value); });
    input.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); sel = Math.min(sel + 1, results.length - 1); mark(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(sel - 1, 0); mark(); }
      else if (e.key === 'Enter' && results[sel]) location.href = results[sel].url;
      else if (e.key === 'Tab') e.preventDefault();
    });
    box.addEventListener('click', (e) => {
      const it = e.target.closest('.palette-item');
      if (it) location.href = results[+it.dataset.i].url;
      else if (e.target === box) close();
    });
    box.addEventListener('pointermove', (e) => { const it = e.target.closest('.palette-item'); if (it && +it.dataset.i !== sel) { sel = +it.dataset.i; mark(); } });
    draw('');
    input.focus();
  };
  const close = () => { if (!box) return; box.remove(); box = null; document.documentElement.style.overflow = ''; if (opener) opener.focus(); };
  const mark = () => {
    box.querySelectorAll('.palette-item').forEach((n) => n.setAttribute('aria-selected', String(+n.dataset.i === sel)));
    const cur = box.querySelector(`.palette-item[data-i="${sel}"]`);
    if (cur) { cur.scrollIntoView({ block: 'nearest' }); $('#pq', box).setAttribute('aria-activedescendant', cur.id); }
  };
  const draw = (q) => {
    const nq = norm(q.trim());
    const hits = entries.filter((e) => !nq || norm(e.hay).includes(nq));
    results = [];
    let html = '';
    for (const type of ['Contenido', 'Carpetas']) {
      const group = hits.filter((x) => x.type === type);
      if (!group.length) continue;
      html += `<div class="palette-group" role="presentation">${type}</div>`;
      for (const r of group) {
        const i = results.push(r) - 1;
        html += `<div class="palette-item" id="po${i}" role="option" data-i="${i}" aria-selected="${i === sel}" ${tone(r.path)}>
          <span class="sw">${r.cover ? `<img src="${r.cover}" alt="">` : ICON.folder}</span>
          <div><b>${esc(r.name)}</b><span class="sub">${esc(r.sub)}</span></div><kbd>↵</kbd></div>`;
      }
    }
    $('#pl', box).innerHTML = html || `<div class="palette-empty">Nada coincide con «${esc(q.trim())}». Prueba con otra palabra.</div>`;
    if (results.length) mark();
  };
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); box ? close() : open(); }
    else if (e.key === 'Escape') close();
    else if (e.key === '/' && !box && !/input|textarea|select/i.test(document.activeElement.tagName)) { e.preventDefault(); open(); }
  });
  document.addEventListener('click', (e) => { if (e.target.closest('[data-search]')) open(); });
}

/* ---------- montaje ---------- */
// enlaces antiguos de la portada (#juegos, #herramientas, #apuntes)
if (!here && /^#(juegos|herramientas|apuntes)$/.test(location.hash)) location.replace(urlOf(location.hash.slice(1)));

/* ---------- tarjetas con foto: el nombre llena el hueco hasta la foto ----------
 * El espacio entre el final del nombre y la foto es el mismo que el margen izquierdo
 * de la tarjeta. Si para eso el nombre tuviera que quedar demasiado pequeño (móvil),
 * la foto pasa encima del nombre (.stacked) y el nombre recupera su tamaño. */
const NAME_MIN = 34, NAME_MAX = 100;
function fitPeople() {
  const rest = $$('.person:not(.has-photo) .person-name');
  rest.forEach((n) => { n.style.fontSize = ''; });
  let fitted = 0;
  $$('.person.has-photo').forEach((c) => {
    const n = $('.person-name', c), ph = $('.person-photo', c);
    if (!n || !ph) return;
    c.classList.remove('stacked'); n.style.fontSize = '';
    const pad = parseFloat(getComputedStyle(c).paddingLeft);
    const base = parseFloat(getComputedStyle(n).fontSize);
    const r = document.createRange(); r.selectNodeContents(n);
    const scale = n.getBoundingClientRect().width / (n.offsetWidth || 1) || 1;
    const textW = r.getBoundingClientRect().width / scale;
    const avail = ph.offsetLeft - pad - pad;
    if (!textW || avail <= 0) return;
    const size = Math.min(base * avail / textW, NAME_MAX);
    if (size < NAME_MIN) { c.classList.add('stacked'); return; }
    n.style.fontSize = size.toFixed(2) + 'px';
    fitted = fitted || size;
  });
  // Los demás nombres de la fila, al mismo tamaño para que se vean iguales.
  if (fitted) rest.forEach((n) => { n.style.fontSize = fitted.toFixed(2) + 'px'; });
}
function people() {
  if (!$('.person.has-photo')) return;
  fitPeople();
  if (document.fonts) {
    if (document.fonts.ready) document.fonts.ready.then(fitPeople);
    document.fonts.addEventListener?.('loadingdone', fitPeople);
  }
  let raf = 0;
  addEventListener('resize', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(fitPeople); });
}

document.body.insertAdjacentHTML('afterbegin', header());
const main = $('#main');
main.innerHTML = here ? sectionView(here) : home();
document.body.insertAdjacentHTML('beforeend', footer());
if (here) { setAccent(here); if (F[here]) { bindToolbar(); drawGrid(); } }
theme(); menu(); palette(); bindFact(); rotator(); field(); scrollFx(); rail(); spotlight(); reveal(); people();
})();
