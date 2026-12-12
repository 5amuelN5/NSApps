/* nunezsouto.com — dibuja la portada y cada sección a partir de assets/catalog.js. Diseño en DESIGN.md. */
(() => {
'use strict';

const { FOLDERS, ITEMS } = window.NS_CATALOG;
const FACTS = window.NS_FACTS || [];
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
const textColor = (p) => `var(--${TOKEN[topOf(p)] || 'ink'}-d, ${(F[topOf(p)] || {}).color || 'var(--ink)'})`;

const NOUN = { herramientas: ['herramienta', 'herramientas'], juegos: ['juego', 'juegos'], apuntes: ['apunte', 'apuntes'] };
const VERB = { herramientas: 'Abrir', juegos: 'Jugar', apuntes: 'Estudiar' };
const FEM = { herramientas: true };
const allOf = (p) => `${FEM[topOf(p)] ? 'Todas las' : 'Todos los'} ${nounOf(p)[1]}`;
const theOf = (p) => `${FEM[topOf(p)] ? 'Las' : 'Los'} ${nounOf(p)[1]}`;
const nounOf = (p) => NOUN[topOf(p)] || ['elemento', 'elementos'];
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
const hostOf = (p) => (p ? `${topOf(p)}.nunezsouto.com` : 'www.nunezsouto.com');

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
  shuffle: svg('<path d="M4 12a8 8 0 0 1 14-5.3L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.3L4 15M4 20v-5h5"/>'),
  sun: svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>', 'sun'),
  moon: svg('<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>', 'moon'),
  folder: svg('<path d="M3 7.5A1.5 1.5 0 0 1 4.5 6H9l2 2h8.5A1.5 1.5 0 0 1 21 9.5v8a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5z"/>'),
};
const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

/* ---------- piezas comunes ---------- */
const LOGO = `<svg class="logo" viewBox="0 0 64 64" aria-hidden="true">
  <rect class="frame" width="64" height="64" rx="15"/>
  <path class="stroke" d="M19 45V19l26 26V19" fill="none" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" pathLength="100"/>
  <circle cx="19" cy="45" r="5.4" fill="#2E5BFF"/><circle cx="19" cy="19" r="5.4" fill="#F2A900"/>
  <circle cx="45" cy="45" r="5.4" fill="#1FA37A"/><circle class="n4" cx="45" cy="19" r="5.4"/>
</svg>`;

function header() {
  return `<a class="skip" href="#main">Saltar al contenido</a>
  <header class="bar" id="bar"><div class="bar-in container">
    <a class="brand" href="${urlOf('')}" translate="no">${LOGO}<span>Núñez Souto</span></a>
    <nav class="nav" id="nav" aria-label="Secciones">${TOPS.map((f) =>
      `<a href="${urlOf(f.path)}" ${tone(f.path)} ${topOf(here) === f.path ? 'aria-current="page"' : ''}><span class="dot"></span>${esc(f.name)}</a>`).join('')}</nav>
    <div class="tools">
      <button class="search-btn" type="button" data-search aria-label="Buscar">${ICON.search}<span class="lbl">Buscar…</span><kbd>${isMac ? '⌘' : 'Ctrl'} K</kbd></button>
      <button class="icon-btn theme-btn" type="button" id="themeBtn" aria-label="Cambiar entre tema claro y oscuro">${ICON.moon}${ICON.sun}</button>
      <button class="icon-btn menu-btn" type="button" id="menuBtn" aria-label="Abrir menú" aria-expanded="false" aria-controls="nav">${ICON.menu}</button>
    </div>
  </div></header>`;
}

function footer() {
  const word = [...'Núñez Souto'].map((ch) => (ch === ' ' ? '<span class="sp"></span>' : `<span>${ch}</span>`)).join('');
  return `<footer class="foot"><div class="container">
    <div class="wordmark" aria-hidden="true" translate="no">${word}</div>
    <div class="foot-row">
      <span>© ${new Date().getFullYear()} Núñez Souto</span>
      <nav aria-label="Pie">${TOPS.map((f) => `<a href="${urlOf(f.path)}">${esc(f.name)}</a>`).join('')}<a href="https://github.com/5amuelN5/NSApps" rel="noopener">Código en GitHub</a></nav>
    </div>
  </div></footer>`;
}

function card(i, { big = false, where = false } = {}) {
  const top = topOf(i.folder);
  const place = where ? trail(i.folder).slice(1).map((x) => x.name).join(' / ') : '';
  return `<a class="card${big ? ' big' : ''} rv" href="${href(i.url)}" ${tone(i.folder)}>
    ${isNew(i.date) ? '<span class="badge-new">Nuevo</span>' : ''}
    <span class="card-media"><img src="${i.cover}" alt="" width="960" height="720" loading="lazy" decoding="async"></span>
    <span class="card-body">
      <span class="card-meta mono"><span class="dot"></span><span>${esc(i.kind)} · <time datetime="${i.date}">${fmtDate(i.date)}</time></span></span>
      <span class="card-title">${esc(i.name)}</span>
      ${place ? `<span class="card-where">${esc(place)}</span>` : ''}
      <span class="card-desc">${esc(i.desc)}</span>
      <span class="card-go mono">${VERB[top] || 'Abrir'} ${ICON.arrow}</span>
    </span>
  </a>`;
}

function folderRow(f, n, small = false) {
  const covers = itemsUnder(f.path).slice(0, 3).map((i) => i.cover);
  return `<li class="rv" style="--d:${n * 0.06}s"><a class="row${small ? ' sm' : ''}" href="${urlOf(f.path)}" ${tone(f.path)} data-peek="${covers.join('|')}">
    <span class="row-n mono">${String(n + 1).padStart(2, '0')}</span>
    <span class="row-name"><span class="dot"></span>${esc(f.name)}</span>
    <span class="row-desc">${esc(f.desc || '')}</span>
    <span class="row-count mono">${summary(f.path)}</span>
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
  return `<section class="hero" aria-labelledby="h1">
    <canvas class="field" aria-hidden="true"></canvas>
    <div class="hero-in container">
      <div>
        <p class="kicker mono"><span class="live"></span>${hello} · Los Núñez Souto</p>
        <h1 class="display" id="h1"><span class="sr">Hacemos ${words.join(', ')} para el navegador.</span><span aria-hidden="true">Hacemos<br><span class="rot" id="rot"><span class="w">${words[0]}</span></span><span class="soft">para el navegador.</span></span></h1>
        <p class="lead">Herramientas, juegos y apuntes hechos por los Núñez Souto. Todo se abre en el navegador, sin instalar nada.</p>
        <div class="counts">${TOPS.map((f) => { const n = itemsUnder(f.path).length; return `<a class="count" href="${urlOf(f.path)}" ${tone(f.path)}><span class="dot"></span><b>${n}</b> ${esc(nounOf(f.path)[n === 1 ? 0 : 1])} ${ICON.arrow}</a>`; }).join('')}</div>
      </div>
      ${factCard()}
    </div>
  </section>

  <section class="block container" aria-labelledby="h-sec">
    <div class="h-sec rv"><span class="mono">01</span><h2 id="h-sec">Secciones</h2></div>
    <ol class="index">${TOPS.map((f, n) => folderRow(f, n)).join('')}</ol>
  </section>

  <section class="block container" aria-labelledby="h-new">
    <div class="h-sec rv"><span class="mono">02</span><h2 id="h-new">Lo último</h2>
      <div class="end"><button class="icon-btn" type="button" data-rail="-1" aria-label="Anterior">${ICON.left}</button><button class="icon-btn" type="button" data-rail="1" aria-label="Siguiente">${ICON.arrow}</button></div></div>
    <div class="rail" id="rail" tabindex="0" role="region" aria-label="Lo último, desplazable con las flechas">${recent.map((i) => card(i, { where: true })).join('')}</div>
    <div class="rail-bar" aria-hidden="true"><i id="railBar"></i></div>
  </section>

  <section class="block container" aria-labelledby="h-people">
    <div class="h-sec rv"><span class="mono">03</span><h2 id="h-people">Quiénes somos</h2></div>
    <div class="people">${['Samuel', 'Gabriel'].map((n, k) => `<div class="person rv" style="--d:${k * 0.08}s">
      <span class="initial" aria-hidden="true">${n[0]}</span>
      <span class="mono">${n.toLowerCase()}.nunezsouto.com</span>
      <span class="person-name">${n}</span>
      <span class="person-state"><span class="dot"></span>Página personal en preparación</span>
    </div>`).join('')}</div>
  </section>`;
}

/* ---------- dato curioso ---------- */
const FACT_TONE = { Espacio: 'herramientas', 'Tecnología': 'herramientas', Juegos: 'juegos', Historia: 'juegos', Naturaleza: 'apuntes', Sostenibilidad: 'apuntes' };
let factIdx = -1;
function pickFact() {
  if (!FACTS.length) return -1;
  let last = -1; try { last = +localStorage.getItem('ns_fact'); } catch (e) { /* sin almacenamiento */ }
  let i; do { i = Math.floor(Math.random() * FACTS.length); } while (FACTS.length > 1 && (i === last || i === factIdx));
  try { localStorage.setItem('ns_fact', i); } catch (e) { /* sin almacenamiento */ }
  return (factIdx = i);
}
function factInner(i) {
  const d = FACTS[i];
  const k = FACT_TONE[d.t];
  return `<p class="note-topic" ${k ? tone(k) : ''}><span class="dot"></span>${esc(d.t)}</p><p class="note-text">${esc(d.f)}</p>`;
}
function factCard() {
  const i = pickFact();
  if (i < 0) return '';
  return `<aside class="note rv" aria-labelledby="fact-h">
    <div class="note-top"><h2 class="mono" id="fact-h">¿Sabías que…?</h2><span class="mono" id="factN">${i + 1} / ${FACTS.length}</span></div>
    <div class="note-body" id="factBody" aria-live="polite">${factInner(i)}</div>
    <div class="note-foot"><button class="btn-quiet" type="button" id="factNext">${ICON.shuffle} Otro dato</button><span class="progress" id="factSeen" aria-hidden="true"></span></div>
  </aside>`;
}
function bindFact() {
  const btn = $('#factNext'); if (!btn) return;
  const seen = new Set([factIdx]);
  const dots = () => { $('#factSeen').innerHTML = Array.from({ length: 5 }, (_, k) => `<i class="${k < Math.min(seen.size, 5) ? 'on' : ''}"></i>`).join(''); };
  dots();
  btn.addEventListener('click', () => {
    const body = $('#factBody');
    const i = pickFact(); seen.add(i);
    body.classList.remove('swap'); void body.offsetWidth; body.classList.add('swap');
    body.innerHTML = factInner(i);
    $('#factN').textContent = `${i + 1} / ${FACTS.length}`;
    dots();
  });
}

/* ---------- sección ---------- */
const state = { kind: '', sort: 'new' };
function sectionView(p) {
  const f = F[p];
  if (!f) {
    return `<section class="hero s-hero" aria-labelledby="h1"><div class="hero-in container"><div>
      <nav class="crumbs mono" aria-label="Ruta"><a href="${urlOf('')}">nunezsouto</a></nav>
      <h1 class="display s-title" id="h1">No encontrada</h1>
      <p class="lead">Esta carpeta no existe. <a href="${urlOf('')}" style="text-decoration:underline">Vuelve al inicio</a> para ver todo el contenido.</p>
    </div></div></section>`;
  }
  const t = trail(p);
  const all = itemsUnder(p);
  const subs = subfolders(p);
  const crumbs = [`<a href="${urlOf('')}">nunezsouto</a>`, ...t.slice(0, -1).map((x) => `<a href="${urlOf(x.path)}">${esc(x.name.toLowerCase())}</a>`), `<span aria-current="page">${esc(f.name.toLowerCase())}</span>`]
    .join('<span class="sep" aria-hidden="true">/</span>');
  const last = all[0];
  return `<section class="hero s-hero" ${tone(p)} aria-labelledby="h1">
    <canvas class="field" aria-hidden="true"></canvas>
    <div class="hero-in container">
      <div>
        <nav class="crumbs mono" aria-label="Ruta">${crumbs}</nav>
        <h1 class="display s-title" id="h1"><span class="mark" aria-hidden="true"></span>${esc(f.name)}</h1>
        <p class="lead">${esc(f.desc || '')}</p>
      </div>
      <div class="s-meta rv"><dl>
        <div><dt>Contenido</dt><dd>${summary(p)}</dd></div>
        ${last ? `<div><dt>Lo último</dt><dd>${esc(last.name)}</dd></div><div><dt>Actualizado</dt><dd>${fmtDate(last.date)}</dd></div>` : ''}
        <div><dt>Dirección</dt><dd class="mono" style="font-size:11px">${hostOf(p)}</dd></div>
      </dl></div>
    </div>
  </section>
  ${subs.length ? `<section class="block container" aria-labelledby="h-subs">
    <div class="h-sec rv"><span class="mono">01</span><h2 id="h-subs">Carpetas</h2></div>
    <ol class="index">${subs.map((s, n) => folderRow(s, n, true)).join('')}</ol>
  </section>` : ''}
  <section class="block container" aria-labelledby="h-items">
    <div class="h-sec rv"><span class="mono">${subs.length ? '02' : '01'}</span><h2 id="h-items">${subs.length ? 'Todo lo que hay dentro' : esc(allOf(p))}</h2></div>
    ${all.length ? toolbar(all) : ''}
    <div class="grid" id="grid"></div>
  </section>`;
}
function toolbar(all) {
  const kinds = [...new Set(all.map((i) => i.kind))];
  const chips = kinds.length > 1
    ? `<div class="chips" role="group" aria-label="Filtrar por tipo"><button class="chip" type="button" data-kind="" aria-pressed="true">Todo<span class="n">${all.length}</span></button>${kinds.map((k) =>
        `<button class="chip" type="button" data-kind="${esc(k)}" aria-pressed="false">${esc(k)}<span class="n">${all.filter((i) => i.kind === k).length}</span></button>`).join('')}</div>`
    : '<span></span>';
  return `<div class="toolbar rv">${chips}${all.length > 1 ? `<label class="sort">Ordenar<select id="sort"><option value="new">Más recientes</option><option value="az">A–Z</option></select></label>` : ''}</div>`;
}
function drawGrid() {
  const grid = $('#grid'); if (!grid) return;
  const hasSubs = subfolders(here).length > 0;
  let list = itemsUnder(here).filter((i) => !state.kind || i.kind === state.kind);
  if (state.sort === 'az') list = [...list].sort(byName);
  const feature = state.sort === 'new' && !state.kind && list.length >= 3;
  grid.innerHTML = list.length
    ? list.map((i, n) => card(i, { big: feature && n === 0, where: hasSubs })).join('')
    : `<div class="empty"><b>Aún no hay nada aquí</b>${esc(theOf(here))} que se suban a esta carpeta aparecerán en esta página.</div>`;
  reveal(grid);
  spotlight(grid);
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
  const GAP = 26, R = 160;
  let w = 0, h = 0, pts = [], mx = -1e4, my = -1e4, tx = -1e4, ty = -1e4, raf = 0, visible = true, dotCol = '#ccc', accCol = '#000';
  const readColors = () => {
    const s = getComputedStyle(c);
    dotCol = s.getPropertyValue('--line-2').trim() || '#ccc';
    accCol = s.getPropertyValue('--rc').trim() || '#000';
    // --rc puede ser var(...): se resuelve leyendo el color calculado de un elemento
    const probe = document.createElement('i'); probe.style.color = accCol; probe.style.display = 'none'; host.appendChild(probe);
    accCol = getComputedStyle(probe).color; probe.remove();
  };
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
      const r = 1 + k * 2.4 + Math.max(0, wave - 0.55) * 1.6;
      const push = d > 0 ? (k * 14) / d : 0;
      ctx.globalAlpha = k > 0.04 ? 0.35 + 0.65 * k : 0.85;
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

/* palabra que rota en el titular, con el color de su sección */
function setAccent(p) { document.documentElement.style.setProperty('--rc', textColor(p)); document.dispatchEvent(new Event('ns:colors')); }
function rotator() {
  const el = $('#rot'); if (!el) return;
  let k = 0;
  setAccent(TOPS[0].path);
  if (reduce) return;
  setInterval(() => {
    if (document.hidden) return;
    const cur = $('.w', el);
    cur.classList.add('out');
    setTimeout(() => {
      k = (k + 1) % TOPS.length;
      cur.textContent = TOPS[k].name.toLowerCase(); cur.classList.remove('out'); cur.classList.add('in');
      setAccent(TOPS[k].path);
      setTimeout(() => cur.classList.remove('in'), 460);
    }, 300);
  }, 2800);
}

/* vista previa de carátulas que sigue al cursor */
function peek() {
  if (!finePointer) return;
  const rows = $$('[data-peek]').filter((r) => r.dataset.peek); if (!rows.length) return;
  const box = document.createElement('div');
  box.className = 'peek'; box.setAttribute('aria-hidden', 'true'); box.innerHTML = '<div class="peek-in"></div>';
  document.body.appendChild(box);
  const inner = box.firstChild;
  let x = 0, y = 0, cx = 0, cy = 0, on = false, raf = 0;
  const loop = () => {
    cx += (x - cx) * 0.2; cy += (y - cy) * 0.2;
    box.style.transform = `translate(${cx + 28}px, ${cy - 90}px)`;
    raf = on || Math.abs(x - cx) > 0.5 ? requestAnimationFrame(loop) : 0;
  };
  rows.forEach((row) => {
    row.addEventListener('pointerenter', (e) => {
      inner.innerHTML = row.dataset.peek.split('|').reverse().map((s) => `<img src="${s}" alt="">`).join('');
      x = cx = e.clientX; y = cy = e.clientY; on = true; box.classList.add('on'); if (!raf) loop();
    });
    row.addEventListener('pointermove', (e) => { x = e.clientX; y = e.clientY; });
    row.addEventListener('pointerleave', () => { on = false; box.classList.remove('on'); });
  });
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
    bar.style.width = `${Math.max(12, vis * 100)}%`;
    const room = 100 / Math.max(12, vis * 100) - 1;
    bar.style.transform = `translateX(${max > 0 ? (r.scrollLeft / max) * room * 100 : 0}%)`;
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

/* tema claro u oscuro, compartido por todos los subdominios */
function theme() {
  const btn = $('#themeBtn');
  btn.addEventListener('click', () => {
    const root = document.documentElement;
    const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    const next = dark ? 'light' : 'dark';
    root.dataset.theme = next;
    document.cookie = `ns_theme=${next}; path=/; max-age=31536000; SameSite=Lax${LIVE ? '; domain=.nunezsouto.com' : ''}`;
    $('meta[name="theme-color"]')?.setAttribute('content', next === 'dark' ? '#0E0F11' : '#F6F6F3');
    document.dispatchEvent(new Event('ns:colors'));
  });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => document.dispatchEvent(new Event('ns:colors')));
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

document.body.insertAdjacentHTML('afterbegin', header());
const main = $('#main');
main.innerHTML = here ? sectionView(here) : home();
document.body.insertAdjacentHTML('beforeend', footer());
if (here) { setAccent(here); if (F[here]) { bindToolbar(); drawGrid(); } }
theme(); menu(); palette(); bindFact(); rotator(); field(); peek(); rail(); spotlight(); reveal();
})();
