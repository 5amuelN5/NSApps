/* NS Hub — catálogo y páginas.
 *
 * Para añadir algo nuevo basta con una entrada en CATALOG:
 *   id     carpeta donde vive (se abre en /<path || id>/)
 *   sec    'herramientas' | 'juegos' | 'apuntes'
 *   cover  imagen (opcional; sin ella se genera una portada)
 *   date   para ordenar por novedad
 *   soon   true = aparece como "Próximamente" sin enlace
 */
(() => {
'use strict';

const SECTIONS = {
  herramientas: {
    name: 'Herramientas', color: 'var(--c-herramientas)', hex: '#4f8cff',
    title: 'Herramientas', tagline: 'Utilidades para el día a día',
    lead: 'Aplicaciones que funcionan en el navegador, sin instalar nada y sin cuentas. Tus datos se quedan en tu dispositivo.',
    one: 'herramienta', many: 'herramientas', cta: 'Abrir',
  },
  juegos: {
    name: 'Juegos', color: 'var(--c-juegos)', hex: '#ff7a45',
    title: 'Juegos', tagline: 'Estrategia, arcade y puzles',
    lead: 'Partidas online con amigos, bots que aprenden y juegos para echar un rato. Todo en el navegador, sin anuncios.',
    one: 'juego', many: 'juegos', cta: 'Jugar',
  },
  apuntes: {
    name: 'Apuntes', color: 'var(--c-apuntes)', hex: '#2fd49a',
    title: 'Apuntes', tagline: 'Material de estudio interactivo',
    lead: 'Resúmenes y guías de estudio de la carrera, en formato web: fáciles de leer, buscar y repasar desde cualquier dispositivo.',
    one: 'documento', many: 'documentos', cta: 'Leer',
  },
};

const CATALOG = [
  { id: 'planta-libre', sec: 'herramientas', name: 'Planta Libre', date: '2026-11-16', cover: '/covers/planta-libre.jpg', label: '3D',
    desc: 'Dibuja tu piso a escala, amuéblalo con más de 40 muebles y recórrelo por dentro en 3D.',
    long: 'Dibuja los muros con medidas reales y las estancias aparecen solas con sus m². Puertas, ventanas y más de 40 muebles que se pegan a las paredes y avisan si no caben. Prueba distribuciones y recorre tu casa en 3D.',
    tags: ['Planos', '3D', 'Interiorismo'] },

  { id: 'dominium', sec: 'juegos', name: 'Dominium', date: '2026-11-14', cover: '/covers/dominium.jpg', label: 'Online',
    desc: 'Conquista el mundo por turnos con dados, cartas y alianzas. Salas online con amigos o bots de 4 niveles.',
    long: 'Refuerza territorios, ataca con los dados, canjea cartas y domina continentes. Doce mapas, de 2 a 8 jugadores, con modos cortos, equipos y pactos. Crea una sala y pasa el código a tus amigos, o juega contra bots de recluta a mariscal.',
    tags: ['Estrategia', 'Multijugador'] },
  { id: 'hexopolis', sec: 'juegos', name: 'Hexópolis', date: '2026-11-13', cover: '/covers/hexopolis.jpg', label: 'Online',
    desc: 'Coloniza una isla que cambia en cada partida. Comercia, construye y gana en salas online o contra bots.',
    tags: ['Estrategia', 'Multijugador'] },
  { id: 'minemergematic', sec: 'juegos', name: 'MineMergeMatic', date: '2026-10-10', cover: '/covers/minemergematic.jpg',
    desc: 'Mina, fusiona y automatiza tu cueva hasta encontrar el legendario Galactium.',
    tags: ['Idle', 'Automatización'] },
  { id: 'bills-must-be-paid', sec: 'juegos', name: 'Bills Must Be Paid', date: '2026-10-09', cover: '/covers/bills-must-be-paid.jpg',
    desc: 'Rompe cerditos hucha a martillazos para pagar todas tus facturas antes de que te ahoguen.',
    tags: ['Arcade', 'Clicker'] },
  { id: '2048', sec: 'juegos', name: '2048', date: '2026-10-06', cover: '/covers/2048.jpg',
    desc: 'Une fichas iguales hasta llegar a 2048 y entrena a un bot que aprende a jugar solo.',
    tags: ['Puzle', 'IA'] },

  { id: 'sostenibilidad', path: 'apuntes/sostenibilidad', sec: 'apuntes', name: 'Sostenibilidad', date: '2026-12-12', cover: '/covers/sostenibilidad.jpg',
    icon: 'leaf', label: 'Examen final',
    desc: 'Preparador del final de Sostenibilidad y Economía Circular: 8 temas explicados, 493 preguntas de test, simulacros, 4 casos y 229 conceptos.',
    long: 'Todo lo necesario para el examen final en un sitio: el temario explicado con los ejemplos de clase, simulacros con el formato real, tests a medida por tema y dificultad, los 4 casos resueltos y un diccionario de conceptos. Guarda tu progreso en el navegador.',
    tags: ['Temario', 'Tests', 'CUNEF'] },
  { id: 'direccion-de-proyectos', path: 'apuntes/direccion-de-proyectos', sec: 'apuntes', name: 'Dirección de Proyectos', date: '2026-12-11', cover: '/covers/direccion-de-proyectos.jpg',
    icon: 'gantt', label: 'Simulador',
    desc: 'Simulador de examen de Project Management en español e inglés: 30 preguntas de caso con explicación y un diccionario de 131 conceptos.',
    long: 'Practica con preguntas tipo caso en modo práctica o examen, consulta las definiciones pulsando los términos resaltados, cambia entre español e inglés y revisa tu historial de intentos.',
    tags: ['Simulador', 'Bilingüe', 'CUNEF'] },
];

/* ---------- iconos ---------- */
const I = (d, extra = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${d}</svg>`;
const ICON = {
  herramientas: I('<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/>'),
  juegos: I('<rect x="2" y="6" width="20" height="12" rx="6"/><path d="M7 10v4M5 12h4"/><circle cx="16" cy="11" r=".8" fill="currentColor"/><circle cx="18" cy="13.5" r=".8" fill="currentColor"/>'),
  apuntes: I('<path d="M4 4.5A1.5 1.5 0 0 1 5.5 3H20v15H5.5A1.5 1.5 0 0 0 4 19.5z"/><path d="M4 19.5A1.5 1.5 0 0 0 5.5 21H20v-3M8 7h8M8 10.5h5"/>'),
  leaf: I('<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10z"/><path d="M2 21c0-3 1.9-5.4 5.1-6"/>'),
  gantt: I('<path d="M3 4v16h18"/><rect x="7" y="6" width="7" height="3" rx="1"/><rect x="10" y="11" width="8" height="3" rx="1"/><rect x="8" y="16" width="5" height="3" rx="1" transform="translate(0 -1)"/>'),
  search: I('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),
  arrow: I('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  ext: I('<path d="M7 17 17 7M8 7h9v9"/>'),
  chevron: I('<path d="m9 6 6 6-6 6"/>'),
  menu: I('<path d="M4 7h16M4 12h16M4 17h16"/>'),
  enter: I('<path d="M20 5v7a3 3 0 0 1-3 3H5M9 11l-4 4 4 4"/>'),
};

/* ---------- utilidades ---------- */
const $ = (s, r = document) => r.querySelector(s);
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const href = (it) => `/${it.path || it.id}/`;
const byNew = (a, b) => b.date.localeCompare(a.date);
const MONTHS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const fmtDate = (d) => { const [y, m] = d.split('-'); return `${MONTHS[+m - 1]} ${y}`; };
const isNew = (it) => (Date.now() - new Date(it.date)) / 864e5 < 21;
const inSec = (s) => CATALOG.filter((it) => it.sec === s).sort(byNew);
const ready = (it) => !it.soon;

function media(it, big = false) {
  const S = SECTIONS[it.sec];
  if (it.cover) return `<img src="${it.cover}" alt="" loading="${big ? 'eager' : 'lazy'}">`;
  return `<div class="gen" style="--g1:${it.g1 || S.hex};--g2:${it.g2 || S.hex}">
    <div class="g-top"><span>${esc(S.name)}</span><span>${esc(it.label || '')}</span></div>
    <div><div class="g-ico">${ICON[it.icon] || ICON[it.sec]}</div></div>
    <div class="g-title">${esc(it.name)}</div>
  </div>`;
}
function thumb(it) {
  const S = SECTIONS[it.sec];
  return it.cover ? `<img src="${it.cover}" alt="" loading="lazy">`
    : `<div style="width:100%;height:100%;display:grid;place-items:center;color:#fff;background:linear-gradient(135deg,${it.g1 || S.hex},${it.g2 || S.hex})">${(ICON[it.icon] || ICON[it.sec]).replace('<svg', '<svg style="width:18px;height:18px"')}</div>`;
}

/* ---------- cabecera y pie ---------- */
const page = document.body.dataset.page || 'home';
const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

function header() {
  const links = Object.entries(SECTIONS).map(([k, S]) =>
    `<a href="/${k}/" style="--dot:${S.color}" ${page === k ? 'aria-current="page"' : ''}><span class="dot"></span>${S.name}</a>`).join('');
  return `<div class="wrap">
    <a class="brand" href="/" aria-label="NS Hub, inicio"><img src="/assets/logo.svg" alt="" width="32" height="32"><span class="brand-name">NS <span>Hub</span></span></a>
    <nav class="nav" id="nav" aria-label="Secciones">${links}</nav>
    <button class="search-btn" type="button" id="openSearch" aria-label="Buscar">${ICON.search}<span class="lbl">Buscar…</span><kbd>${isMac ? '⌘' : 'Ctrl'} K</kbd></button>
    <button class="menu-btn" type="button" id="menuBtn" aria-label="Menú" aria-expanded="false" aria-controls="nav">${ICON.menu}</button>
  </div>`;
}
function footer() {
  return `<div class="wrap">
    <a class="brand" href="/"><img src="/assets/logo.svg" alt="" width="24" height="24"><span class="brand-name">NS <span>Hub</span></span></a>
    <nav>${Object.entries(SECTIONS).map(([k, S]) => `<a href="/${k}/">${S.name}</a>`).join('')}<a href="https://github.com/5amuelN5/NSApps" rel="noopener">GitHub</a></nav>
    <span>© ${new Date().getFullYear()} Samuel Núñez · hub.nunezsouto.com</span>
  </div>`;
}

/* ---------- portada ---------- */
function home() {
  const total = CATALOG.filter(ready).length;
  const areas = Object.entries(SECTIONS).map(([k, S]) => {
    const items = inSec(k);
    const rows = items.slice(0, 3).map((it) => `<div class="row"><div class="thumb">${thumb(it)}</div><div><b>${esc(it.name)}</b><span>${esc(it.soon ? 'Próximamente' : it.desc)}</span></div></div>`).join('');
    return `<a class="area reveal" href="/${k}/" style="--c:${S.color}">
      <div class="area-ico">${ICON[k]}</div>
      <h3>${S.name} <small>${String(items.length).padStart(2, '0')}</small></h3>
      <p>${esc(S.lead)}</p>
      <div class="area-preview">${rows}</div>
      <div class="area-foot"><span>Ver ${S.name.toLowerCase()}</span>${ICON.arrow}</div>
    </a>`;
  }).join('');
  const recent = [...CATALOG].sort(byNew).slice(0, 6).map((it) => {
    const S = SECTIONS[it.sec];
    const inner = `<div class="thumb">${thumb(it)}</div>
      <div class="min"><b>${esc(it.name)}</b> <span class="label" style="--c:${S.color};margin-left:8px">${it.soon ? 'Próximamente' : S.name}</span><p>${esc(it.desc)}</p></div>
      <time datetime="${it.date}">${fmtDate(it.date)}</time>
      <span class="arrow">${ICON.arrow}</span>`;
    return it.soon ? `<a aria-disabled="true" style="cursor:default;opacity:.75">${inner}</a>` : `<a href="${href(it)}">${inner}</a>`;
  }).join('');

  return `<section class="hero wrap">
      <span class="eyebrow reveal"><i></i>hub.nunezsouto.com</span>
      <h1 class="display reveal">Herramientas, juegos y apuntes.<br><em>Todo en un solo sitio.</em></h1>
      <p class="lead reveal">Mi espacio personal en la web: aplicaciones útiles, juegos para jugar con amigos y material de estudio. Sin instalar nada, sin anuncios y desde cualquier dispositivo.</p>
      <div class="hero-cta reveal">
        <a class="btn primary" href="/herramientas/">Explorar el hub ${ICON.arrow}</a>
        <button class="btn" type="button" data-search>${ICON.search} Buscar <kbd style="margin-left:4px">${isMac ? '⌘' : 'Ctrl'} K</kbd></button>
      </div>
      <div class="stats reveal">
        <div class="stat"><b>${total}</b><span>Proyectos publicados</span></div>
        ${Object.entries(SECTIONS).map(([k, S]) => `<div class="stat"><b>${inSec(k).length}</b><span>${S.name}</span></div>`).join('')}
      </div>
    </section>
    <section class="wrap" aria-labelledby="h-areas">
      <div class="section-head reveal"><div><h2 id="h-areas">Secciones</h2><p>Tres espacios, un mismo sitio.</p></div></div>
      <div class="areas">${areas}</div>
    </section>
    <section class="wrap" aria-labelledby="h-recent">
      <div class="section-head reveal"><div><h2 id="h-recent">Lo último</h2><p>Lo más reciente en todas las secciones.</p></div></div>
      <div class="recent reveal">${recent}</div>
    </section>`;
}

/* ---------- páginas de sección ---------- */
function section(k) {
  const S = SECTIONS[k];
  const items = inSec(k);
  const feat = items.find(ready) || items[0];
  const tags = [...new Set(items.flatMap((it) => it.tags))];
  const count = (t) => items.filter((it) => it.tags.includes(t)).length;
  return `<section class="page-head wrap">
      <div class="crumbs reveal"><a href="/">Inicio</a>${ICON.chevron}<span>${S.name}</span></div>
      <h1 class="display reveal">${S.title}<span class="count">${String(items.length).padStart(2, '0')}</span></h1>
      <p class="lead reveal">${esc(S.lead)}</p>
    </section>
    <section class="wrap">
      ${feat && items.length > 2 ? featured(feat, S) : ''}
      <div class="toolbar">
        <div class="chips" id="chips" role="group" aria-label="Filtrar">
          <button class="chip" type="button" data-t="" aria-pressed="true">Todo<span class="n">${items.length}</span></button>
          ${tags.length > 1 ? tags.map((t) => `<button class="chip" type="button" data-t="${esc(t)}" aria-pressed="false">${esc(t)}<span class="n">${count(t)}</span></button>`).join('') : ''}
        </div>
        <label class="filter-input">${ICON.search}<input id="q" type="search" placeholder="Filtrar ${S.many}…" autocomplete="off"></label>
      </div>
      <div class="grid" id="grid"></div>
    </section>`;
}
function featured(it, S) {
  return `<a class="feature reveal" href="${href(it)}">
    <div class="media">${media(it, true)}</div>
    <div class="txt">
      <div class="labels"><span class="label">Destacado</span>${isNew(it) ? '<span class="label">Nuevo</span>' : ''}${it.tags.map((t) => `<span class="label" style="--c:var(--muted)">${esc(t)}</span>`).join('')}</div>
      <h2>${esc(it.name)}</h2>
      <p>${esc(it.long || it.desc)}</p>
      <span class="btn primary">${S.cta} ${ICON.arrow}</span>
    </div>
  </a>`;
}
function card(it, i) {
  const tag = it.soon ? 'div' : 'a';
  const label = it.soon ? 'Próximamente' : it.label || (isNew(it) ? 'Nuevo' : '');
  return `<${tag} class="card${it.soon ? ' soon' : ''}" ${it.soon ? 'aria-disabled="true"' : `href="${href(it)}"`} style="--i:${i}">
    <div class="media">${media(it)}${label ? `<span class="label">${esc(label)}</span>` : ''}</div>
    <div class="body">
      <h3>${esc(it.name)}${it.soon ? '' : ICON.ext}</h3>
      <p>${esc(it.desc)}</p>
      <div class="meta"><div class="tags">${it.tags.map((t) => `<span class="label" style="--c:var(--muted)">${esc(t)}</span>`).join('')}</div><time datetime="${it.date}">${fmtDate(it.date)}</time></div>
    </div>
  </${tag}>`;
}
function bindSection(k) {
  const S = SECTIONS[k];
  const items = inSec(k);
  let tag = '', q = '';
  const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const draw = () => {
    const nq = norm(q.trim());
    const shown = items.filter((it) => (!tag || it.tags.includes(tag)) && (!nq || norm(`${it.name} ${it.desc} ${it.tags.join(' ')}`).includes(nq)));
    $('#grid').innerHTML = shown.length ? shown.map(card).join('') : `<div class="empty">No hay ${S.many} que coincidan.</div>`;
  };
  $('#chips').addEventListener('click', (e) => {
    const b = e.target.closest('.chip'); if (!b) return;
    tag = b.dataset.t;
    document.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', String(c === b)));
    draw();
  });
  $('#q').addEventListener('input', (e) => { q = e.target.value; draw(); });
  draw();
}

/* ---------- buscador global (⌘K) ---------- */
function palette() {
  let box = null, sel = 0, results = [];
  const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const pages = Object.entries(SECTIONS).map(([k, S]) => ({ name: S.name, desc: S.tagline, url: `/${k}/`, sec: k, page: true }));
  const open = () => {
    if (box) return;
    box = document.createElement('div');
    box.className = 'palette';
    box.innerHTML = `<div class="palette-box" role="dialog" aria-modal="true" aria-label="Buscar en el hub">
      <div class="palette-in">${ICON.search}<input id="pq" placeholder="Buscar herramientas, juegos y apuntes…" autocomplete="off" role="combobox" aria-expanded="true" aria-controls="pl"><kbd>Esc</kbd></div>
      <div class="palette-list" id="pl" role="listbox"></div>
      <div class="palette-foot"><span><kbd>↑</kbd><kbd>↓</kbd> moverse</span><span><kbd>↵</kbd> abrir</span><span><kbd>Esc</kbd> cerrar</span></div>
    </div>`;
    document.body.appendChild(box);
    document.body.style.overflow = 'hidden';
    const input = $('#pq', box);
    input.addEventListener('input', () => { sel = 0; draw(input.value); });
    input.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); sel = Math.min(sel + 1, results.length - 1); mark(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(sel - 1, 0); mark(); }
      else if (e.key === 'Enter' && results[sel]) { go(results[sel]); }
    });
    box.addEventListener('click', (e) => {
      const it = e.target.closest('.palette-item');
      if (it) return go(results[+it.dataset.i]);
      if (e.target === box) close();
    });
    box.addEventListener('mousemove', (e) => { const it = e.target.closest('.palette-item'); if (it && +it.dataset.i !== sel) { sel = +it.dataset.i; mark(); } });
    draw('');
    input.focus();
  };
  const close = () => { if (!box) return; box.remove(); box = null; document.body.style.overflow = ''; };
  const go = (r) => { if (r && !r.soon) location.href = r.url; };
  const mark = () => {
    box.querySelectorAll('.palette-item').forEach((n) => n.setAttribute('aria-selected', String(+n.dataset.i === sel)));
    const cur = box.querySelector(`.palette-item[data-i="${sel}"]`); if (cur) cur.scrollIntoView({ block: 'nearest' });
  };
  const draw = (q) => {
    const nq = norm(q.trim());
    const match = (s) => !nq || norm(s).includes(nq);
    const items = [...CATALOG].sort(byNew).map((it) => ({ ...it, url: href(it) })).filter((it) => match(`${it.name} ${it.desc} ${it.tags.join(' ')} ${SECTIONS[it.sec].name}`));
    const secs = pages.filter((p) => match(`${p.name} ${p.desc}`));
    results = [];
    let html = '';
    const group = (title, arr) => {
      if (!arr.length) return;
      html += `<div class="palette-group">${title}</div>`;
      arr.forEach((r) => {
        const i = results.push(r) - 1;
        const S = SECTIONS[r.sec];
        html += `<div class="palette-item" role="option" data-i="${i}" aria-selected="${i === sel}" style="--c:${S.color}">
          <div class="sw">${ICON[r.icon] || ICON[r.sec]}</div>
          <div><b>${esc(r.name)}</b><span>${esc(r.page ? r.desc : (r.soon ? 'Próximamente · ' : S.name + ' · ') + r.desc)}</span></div>
          <kbd>↵</kbd></div>`;
      });
    };
    group('Secciones', secs);
    group(nq ? 'Resultados' : 'Todo el contenido', items);
    $('#pl', box).innerHTML = html || '<div class="palette-empty">Sin resultados.</div>';
  };
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); box ? close() : open(); }
    else if (e.key === 'Escape') close();
    else if (e.key === '/' && !box && !/input|textarea|select/i.test(document.activeElement.tagName)) { e.preventDefault(); open(); }
  });
  document.addEventListener('click', (e) => { if (e.target.closest('#openSearch, [data-search]')) open(); });
}

/* ---------- montaje ---------- */
// enlaces antiguos de la portada (#juegos, #herramientas)
if (page === 'home' && /^#(juegos|herramientas|apuntes)$/.test(location.hash)) location.replace(`/${location.hash.slice(1)}/`);

const top = document.createElement('header');
top.className = 'topbar';
top.innerHTML = header();
document.body.prepend(top);
const bg = document.createElement('div');
bg.className = 'backdrop'; bg.setAttribute('aria-hidden', 'true');
document.body.prepend(bg);
if (SECTIONS[page]) document.documentElement.style.setProperty('--accent', SECTIONS[page].color);

const main = $('#main');
main.innerHTML = page === 'home' ? home() : section(page);
if (SECTIONS[page]) bindSection(page);
const foot = document.createElement('footer');
foot.className = 'footer';
foot.innerHTML = footer();
document.body.appendChild(foot);

palette();

$('#menuBtn').addEventListener('click', () => {
  const open = top.classList.toggle('open');
  $('#menuBtn').setAttribute('aria-expanded', String(open));
});
const onScroll = () => top.classList.toggle('scrolled', scrollY > 8);
addEventListener('scroll', onScroll, { passive: true }); onScroll();

// luz que sigue al ratón en los bloques de sección
document.addEventListener('pointermove', (e) => {
  const a = e.target.closest && e.target.closest('.area'); if (!a) return;
  const r = a.getBoundingClientRect();
  a.style.setProperty('--mx', `${e.clientX - r.left}px`); a.style.setProperty('--my', `${e.clientY - r.top}px`);
});

// aparición suave
const io = 'IntersectionObserver' in window ? new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -40px' }) : null;
document.querySelectorAll('.reveal').forEach((el, i) => { el.style.transitionDelay = `${Math.min(i, 6) * 60}ms`; io ? io.observe(el) : el.classList.add('in'); });
})();
