/* nunezsouto.com — dibuja la portada y cualquier carpeta a partir de assets/catalog.js. */
(() => {
'use strict';

const { FOLDERS, ITEMS } = window.NS_CATALOG;
const here = document.body.dataset.folder || '';

/* ---------- datos ---------- */
const F = Object.fromEntries(FOLDERS.map((f) => [f.path, f]));
const parentOf = (p) => p.split('/').slice(0, -1).join('/');
const topOf = (p) => p.split('/')[0];
const tone = (p) => { const t = F[topOf(p)] || {}; return { c: t.color || '#14161B', on: t.on || '#fff' }; };
const subfolders = (p) => FOLDERS.filter((f) => parentOf(f.path) === p);
const itemsIn = (p) => ITEMS.filter((i) => i.folder === p).sort(byNew);
const itemsUnder = (p) => ITEMS.filter((i) => !p || i.folder === p || i.folder.startsWith(p + '/')).sort(byNew);
const byNew = (a, b) => b.date.localeCompare(a.date);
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
const trail = (p) => { const out = []; let cur = p; while (cur) { out.unshift(F[cur]); cur = parentOf(cur); } return out; };

const NOUN = { herramientas: ['herramienta', 'herramientas'], juegos: ['juego', 'juegos'], apuntes: ['apunte', 'apuntes'] };
const plural = (n, [one, many]) => `${n} ${n === 1 ? one : many}`;
const nounOf = (p) => NOUN[topOf(p)] || ['elemento', 'elementos'];
function summary(p) {
  const subs = subfolders(p).length, n = itemsUnder(p).length;
  if (!subs && !n) return 'Vacía';
  if (!subs) return plural(n, nounOf(p));
  return n ? `${plural(subs, ['carpeta', 'carpetas'])} con ${plural(n, nounOf(p))}` : plural(subs, ['carpeta', 'carpetas']);
}
const month = new Intl.DateTimeFormat('es-ES', { month: 'short', year: 'numeric' });
const fmtDate = (d) => month.format(new Date(d + 'T12:00:00')).replace('.', '');

/* ---------- utilidades ---------- */
const $ = (s, r = document) => r.querySelector(s);
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const svg = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICON = {
  search: svg('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),
  menu: svg('<path d="M4 7h16M4 12h16M4 17h16"/>'),
  shuffle: svg('<path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>'),
  folder: svg('<path d="M3 7.5A1.5 1.5 0 0 1 4.5 6H9l2 2h8.5A1.5 1.5 0 0 1 21 9.5v8a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5z"/>'),
};
const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

/* ---------- piezas ---------- */
function folderEl(f) {
  const { c, on } = tone(f.path);
  const inside = itemsUnder(f.path).slice(0, 3).reverse();
  const papers = inside.length
    ? inside.map((i) => `<span class="f-paper"><img src="${i.cover}" alt="" width="1200" height="900" loading="lazy"></span>`).join('')
    : '<span class="f-paper blank"></span><span class="f-paper blank"></span>';
  const empty = !inside.length && !subfolders(f.path).length;
  return `<a class="folder${empty ? ' empty' : ''}" href="${urlOf(f.path)}" style="--c:${c};--on:${on}">
    <span class="f-tab" aria-hidden="true"></span><span class="f-back" aria-hidden="true"></span>
    <span class="f-papers" aria-hidden="true">${papers}</span>
    <span class="f-front"><span class="f-name">${esc(f.name)}</span><span class="f-meta">${summary(f.path)}</span></span>
  </a>`;
}
function fileEl(i) {
  const { c } = tone(i.folder);
  return `<a class="file" href="${href(i.url)}" style="--c:${c}">
    <span class="sheet"><img src="${i.cover}" alt="" width="1200" height="900" loading="lazy"></span>
    <span class="name"><b>${esc(i.name)}</b><time datetime="${i.date}">${fmtDate(i.date)}</time></span>
    <span class="kind">${esc(i.kind)}</span>
    <p>${esc(i.desc)}</p>
  </a>`;
}

/* ---------- cabecera y pie ---------- */
function header() {
  const tops = FOLDERS.filter((f) => !f.path.includes('/'));
  return `<a class="skip" href="#main">Saltar al contenido</a>
  <header class="topbar wrap" id="topbar">
    <a class="brand" href="${urlOf('')}" translate="no"><img src="/assets/logo.svg" alt="" width="30" height="30">Núñez Souto</a>
    <nav class="nav" id="nav" aria-label="Secciones">${tops.map((f) =>
      `<a href="${urlOf(f.path)}" style="--dot:${f.color}" ${topOf(here) === f.path ? 'aria-current="page"' : ''}>${esc(f.name)}</a>`).join('')}</nav>
    <button class="search-btn" type="button" data-search aria-label="Buscar en nunezsouto.com">${ICON.search}<span class="lbl">Buscar…</span><kbd>${isMac ? '⌘' : 'Ctrl'}&nbsp;K</kbd></button>
    <button class="menu-btn" type="button" id="menuBtn" aria-label="Abrir menú" aria-expanded="false" aria-controls="nav">${ICON.menu}</button>
  </header>`;
}
function footer() {
  return `<footer class="footer wrap">
    <span>Núñez Souto · <span translate="no">nunezsouto.com</span></span>
    <nav aria-label="Pie">${FOLDERS.filter((f) => !f.path.includes('/')).map((f) => `<a href="${urlOf(f.path)}">${esc(f.name)}</a>`).join('')}<a href="https://github.com/5amuelN5/NSApps" rel="noopener">Código en GitHub</a></nav>
  </footer>`;
}

/* ---------- portada ---------- */
function rootView() {
  const tops = FOLDERS.filter((f) => !f.path.includes('/'));
  const rows = [...ITEMS].sort(byNew).slice(0, 6).map((i) => {
    const { c } = tone(i.folder);
    const where = trail(i.folder).map((f) => `<a href="${urlOf(f.path)}">${esc(f.name)}</a>`).join(' / ');
    return `<tr style="--c:${c}">
      <td><a class="item" href="${href(i.url)}"><img src="${i.cover}" alt="" width="56" height="42" loading="lazy"><span>${esc(i.name)}</span></a></td>
      <td class="where"><span class="dot" aria-hidden="true"></span>${where}</td>
      <td><time datetime="${i.date}">${fmtDate(i.date)}</time></td></tr>`;
  }).join('');
  const h = new Date().getHours();
  const hello = h >= 6 && h < 13 ? 'Buenos días.' : h >= 13 && h < 21 ? 'Buenas tardes.' : 'Buenas noches.';
  return `<section class="root wrap">
      <div class="root-head">
        <div>
          <div class="path" data-depth="0"><span class="root-seg" translate="no">nunezsouto</span><span class="sep" aria-hidden="true">/</span><h1>inicio</h1></div>
          <div class="intro"><p><strong>${hello}</strong> Aquí están nuestras herramientas, juegos y apuntes. Todo se abre en el navegador, sin instalar nada.</p></div>
        </div>
        ${factCard()}
      </div>
      <div class="cabinet">${tops.map(folderEl).join('')}</div>
    </section>
    <section class="recent wrap" aria-labelledby="h-recent">
      <h2 id="h-recent">Recientes</h2>
      <table class="table"><thead><tr><th scope="col">Nombre</th><th scope="col">Ubicación</th><th scope="col">Fecha</th></tr></thead><tbody>${rows}</tbody></table>
    </section>`;
}

/* ---------- dato curioso (uno distinto en cada visita) ---------- */
const FACTS = window.NS_FACTS || [];
const FACT_TONE = { Espacio: '#2E5BFF', 'Tecnología': '#2E5BFF', Juegos: '#F2A900', Historia: '#F2A900', Naturaleza: '#127A5B', Sostenibilidad: '#127A5B' };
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
  return `<div class="fact-top"><span class="fact-topic" style="--t:${FACT_TONE[d.t] || '#14161B'}">${esc(d.t)}</span><span class="fact-n">${i + 1} de ${FACTS.length}</span></div>
    <p class="fact-text">${esc(d.f)}</p>`;
}
function factCard() {
  const i = pickFact();
  if (i < 0) return '';
  return `<aside class="fact" aria-labelledby="fact-h">
    <h2 id="fact-h">¿Sabías que…?</h2>
    <div class="fact-body" id="factBody" aria-live="polite">${factInner(i)}</div>
    <button class="fact-next" type="button" id="factNext">${ICON.shuffle} Otro dato</button>
  </aside>`;
}
function bindFact() {
  const btn = $('#factNext'); if (!btn) return;
  btn.addEventListener('click', () => {
    const body = $('#factBody');
    body.classList.remove('swap'); void body.offsetWidth; body.classList.add('swap');
    body.innerHTML = factInner(pickFact());
  });
}

/* ---------- carpeta ---------- */
function folderView(p) {
  const f = F[p];
  if (!f) return `<section class="folder-view wrap"><div class="path"><a href="${urlOf('')}">inicio</a><span class="sep">/</span><h1>No encontrada</h1></div><div class="intro"><p>Esta carpeta no existe. Vuelve al inicio para ver todo el contenido.</p></div></section>`;
  const { c } = tone(p);
  const t = trail(p);
  const crumbs = `<span class="trail">${[`<a href="${urlOf('')}">inicio</a>`, ...t.slice(0, -1).map((x) => `<a href="${urlOf(x.path)}">${esc(x.name)}</a>`)]
    .join('<span class="sep" aria-hidden="true">/</span>')}<span class="sep" aria-hidden="true">/</span></span><h1>${esc(f.name)}</h1>`;
  const subs = subfolders(p), items = itemsIn(p);
  const label = nounOf(p)[1];
  let body = '';
  if (subs.length) body += `<div class="block"><h2 class="block-title">Carpetas</h2><div class="cabinet sub">${subs.map(folderEl).join('')}</div></div>`;
  if (items.length) body += `<div class="block"><h2 class="block-title">${label[0].toUpperCase() + label.slice(1)}</h2><div class="files">${items.map(fileEl).join('')}</div></div>`;
  if (!body) body = `<div class="block"><div class="empty-note"><b>Esta carpeta está vacía</b>Los ${label} que se suban aquí aparecerán en esta página.</div></div>`;
  return `<section class="folder-view wrap" style="--c:${c}">
      <nav aria-label="Ruta"><div class="path" data-depth="${t.length}">${crumbs}</div></nav>
      <div class="intro"><p>${esc(f.desc || '')}</p><span class="count">${summary(p)}</span></div>
      ${body}
    </section>`;
}

/* ---------- buscador (Ctrl/⌘ K o /) ---------- */
function palette() {
  let box = null, sel = 0, results = [], opener = null;
  const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const entries = [
    ...FOLDERS.map((f) => ({ type: 'Carpetas', name: f.name, sub: trail(f.path).slice(0, -1).map((x) => x.name).join(' / ') || summary(f.path), url: urlOf(f.path), path: f.path, hay: `${f.name} ${f.desc || ''}` })),
    ...[...ITEMS].sort(byNew).map((i) => ({ type: 'Contenido', name: i.name, sub: `${i.kind} en ${F[i.folder].name}`, url: href(i.url), cover: i.cover, path: i.folder, hay: `${i.name} ${i.kind} ${i.desc} ${trail(i.folder).map((x) => x.name).join(' ')}` })),
  ];
  const open = () => {
    if (box) return;
    opener = document.activeElement;
    box = document.createElement('div');
    box.className = 'palette';
    box.innerHTML = `<div class="palette-box" role="dialog" aria-modal="true" aria-label="Buscar en nunezsouto.com">
      <div class="palette-in">${ICON.search}<input id="pq" type="text" name="q" placeholder="Busca carpetas, juegos o apuntes…" autocomplete="off" spellcheck="false" role="combobox" aria-expanded="true" aria-controls="pl" aria-label="Buscar"><kbd>Esc</kbd></div>
      <div class="palette-list" id="pl" role="listbox" aria-live="polite"></div>
      <div class="palette-foot"><span><kbd>↑</kbd><kbd>↓</kbd> moverse</span><span><kbd>↵</kbd> abrir</span><span><kbd>Esc</kbd> cerrar</span></div>
    </div>`;
    document.body.appendChild(box);
    document.documentElement.style.overflow = 'hidden';
    const input = $('#pq', box);
    input.addEventListener('input', () => { sel = 0; draw(input.value); });
    input.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); sel = Math.min(sel + 1, results.length - 1); mark(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(sel - 1, 0); mark(); }
      else if (e.key === 'Enter' && results[sel]) location.href = results[sel].url;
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
    const cur = box.querySelector(`.palette-item[data-i="${sel}"]`); if (cur) cur.scrollIntoView({ block: 'nearest' });
  };
  const draw = (q) => {
    const nq = norm(q.trim());
    const hits = entries.filter((e) => !nq || norm(e.hay).includes(nq));
    results = [];
    let html = '';
    for (const type of ['Carpetas', 'Contenido']) {
      const group = hits.filter((h) => h.type === type);
      if (!group.length) continue;
      html += `<div class="palette-group">${type}</div>`;
      for (const r of group) {
        const i = results.push(r) - 1;
        const { c, on } = tone(r.path);
        html += `<div class="palette-item" role="option" data-i="${i}" aria-selected="${i === sel}" style="--c:${c};--on:${on}">
          <span class="sw">${r.cover ? `<img src="${r.cover}" alt="" width="34" height="34">` : ICON.folder}</span>
          <div><b>${esc(r.name)}</b><span>${esc(r.sub)}</span></div><kbd>↵</kbd></div>`;
      }
    }
    $('#pl', box).innerHTML = html || `<div class="palette-empty">Nada coincide con “${esc(q.trim())}”. Prueba con otra palabra.</div>`;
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
main.innerHTML = here ? folderView(here) : rootView();
document.body.insertAdjacentHTML('beforeend', footer());
palette();
bindFact();

const top = $('#topbar'), menuBtn = $('#menuBtn');
menuBtn.addEventListener('click', () => {
  const open = top.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
});
})();
