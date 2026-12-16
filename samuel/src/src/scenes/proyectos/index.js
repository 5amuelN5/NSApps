// Proyectos: une la sala 3D con su ficha (texto y enlaces), los botones de salas y cuadros, el teclado y la rueda.
import { createGaleria } from './galeria.js';
import { loadWalls, COLLAGE } from './data.js';

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ext = (href, text, solid) => `<a class="pill${solid ? ' solid' : ''}" href="${esc(href)}" target="_blank" rel="noopener">${esc(text)} ↗</a>`;
const count = (w, n = w.items.length) => `${n} ${n === 1 ? w.one : w.many}`;

function cardHTML(s, walls) {
  if (s.type === 'entry') return `
    <p class="kick">Proyectos</p>
    <h2>Tres salas</h2>
    <p>Juegos a la izquierda, apuntes al fondo y herramientas a la derecha. Toca una pared o elige una sala abajo.</p>`;
  const w = walls[s.wall], kick = `<b>Sala ${w.roman}</b>`;
  if (s.type === 'wall') return `
    <p class="kick" style="--c:${w.col}">${kick} · ${count(w)}</p>
    <h2>${esc(w.name)}</h2>
    ${w.desc ? `<p>${esc(w.desc)}</p>` : ''}
    <div class="pj-actions">${ext(w.home, w.all)}</div>
    ${w.items.length ? '<p class="where">Elige un cuadro para verlo de cerca.</p>' : ''}`;
  if (s.type === 'collage') return `
    <p class="kick" style="--c:${w.col}">${kick} · Los primeros apuntes</p>
    <h2>${esc(w.name)}</h2>
    <p>${count(w)} en apuntes.nunezsouto.com. El collage guarda los ${COLLAGE.tiles.length} primeros: toca uno para abrirlo.</p>
    <ul class="pj-list">${w.items.map(i => `<li><a href="${esc(i.url)}" target="_blank" rel="noopener">${esc(i.name)} <span>↗</span></a></li>`).join('')}</ul>
    <div class="pj-actions">${ext(w.home, w.all, true)}</div>`;
  const it = w.items[s.item], n = w.items.length;
  return `
    <p class="kick" style="--c:${w.col}">${kick}${n > 1 ? ` · ${String(s.item + 1).padStart(2, '0')}/${String(n).padStart(2, '0')}` : ''}${it.kind ? ` · ${esc(it.kind)}` : ''}</p>
    <h2>${esc(it.name)}</h2>
    ${it.desc ? `<p>${esc(it.desc)}</p>` : ''}
    <div class="pj-actions">${ext(it.url, w.open, true)}${ext(w.home, w.all)}</div>`;
}

export async function create(ctx) {
  const walls = await loadWalls();
  const room = await createGaleria(ctx, walls);
  const $ = s => document.querySelector(s);
  const nav = $('#pj-nav'), sub = $('#pj-sub'), card = $('#pj-card'), hint = $('#pj-hint'), label = hint.querySelector('.t');
  const touch = matchMedia('(pointer: coarse)').matches, narrow = matchMedia('(max-width: 760px), (max-aspect-ratio: 1/1)');
  const { stops } = room;

  // salas (siempre) y cuadros de la sala actual (si tiene varios)
  nav.innerHTML = [`<button type="button" data-stop="0" aria-label="Entrada"><span class="t">Entrada</span><span class="s">Entrada</span></button>`,
    ...walls.map((w, i) => `<button type="button" data-stop="${room.firstOf(i)}" data-wall="${i}" aria-label="Sala ${w.roman}: ${esc(w.name)}"><span class="n">${w.roman}</span><span class="t">${esc(w.name)}</span><span class="s">${esc(w.name)}</span></button>`)].join('');
  document.querySelector('[data-ui="proyectos"]').addEventListener('click', e => { const b = e.target.closest('[data-stop]'); if (b && b.closest('#pj-nav, #pj-sub')) room.go(+b.dataset.stop); });
  hint.addEventListener('click', () => room.step(1));

  let subWall = -1;
  function subNav(s) {
    const wi = s.type === 'entry' ? -1 : s.wall, wallStop = stops.findIndex(x => x.type === 'wall' && x.wall === wi);
    if (wallStop < 0) { sub.hidden = true; subWall = -1; document.body.classList.remove('pj-has-sub'); return; }
    if (subWall !== wi) {
      sub.innerHTML = `<button type="button" data-stop="${wallStop}"><span class="t">Toda la sala</span><span class="s">Todo</span></button>` +
        stops.map((x, j) => x.type === 'item' && x.wall === wi ? `<button type="button" data-stop="${j}"><span class="t">${esc(walls[wi].items[x.item].name)}</span><span class="s">${esc(walls[wi].items[x.item].name)}</span></button>` : '').join('');
      subWall = wi;
    }
    sub.hidden = false; document.body.classList.add('pj-has-sub');
  }
  // cuánto tapa la ficha: a la derecha en pantallas anchas, abajo en las estrechas
  function insets() {
    const r = card.getBoundingClientRect(), s = stops[room.section];
    if (s.type !== 'item' && s.type !== 'collage') return room.setInsets({ r: 0, b: 0 });
    room.setInsets(narrow.matches ? { r: 0, b: innerHeight - r.top + 8 } : { r: innerWidth - r.left + 12, b: 0 });
  }
  addEventListener('resize', () => requestAnimationFrame(insets));

  function sync(i) {
    const s = stops[i], wi = s.type === 'entry' ? -1 : s.wall;
    nav.querySelectorAll('button').forEach(b => b.setAttribute('aria-current', (b.dataset.wall === undefined ? wi < 0 : +b.dataset.wall === wi) ? 'true' : 'false'));
    subNav(s);
    sub.querySelectorAll('button').forEach(b => b.setAttribute('aria-current', +b.dataset.stop === i ? 'true' : 'false'));
    card.innerHTML = cardHTML(s, walls); card.dataset.type = s.type;
    card.classList.remove('in'); void card.offsetWidth; card.classList.add('in');
    label.textContent = s.type === 'entry' ? (touch ? 'Toca una pared o desliza' : 'Haz clic en una pared o desliza')
      : i === stops.length - 1 ? 'Final de la visita · Esc para volver' : 'Desliza para seguir la visita';
    const cur = sub.querySelector('[aria-current="true"]'); if (cur && sub.scrollWidth > sub.clientWidth) cur.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
    insets();
  }
  room.onSection = sync; sync(0);

  room.key = e => {
    const t = e.target, typing = t && /^(BUTTON|A|INPUT|TEXTAREA|SELECT)$/.test(t.tagName);
    if (['ArrowDown', 'PageDown', 'ArrowRight'].includes(e.key) || (e.key === ' ' && !typing)) { e.preventDefault(); room.step(1); }
    else if (['ArrowUp', 'PageUp', 'ArrowLeft'].includes(e.key)) { e.preventDefault(); room.step(-1); }
    else if (e.key === 'Home') room.go(0);
    else if (e.key === 'End') room.go(stops.length - 1);
    else if (/^[1-3]$/.test(e.key)) room.go(room.firstOf(+e.key - 1));
    else if (e.key === 'Escape') { if (room.section > 0) room.go(room.parent(room.section)); else ctx.go('inicio'); }
  };
  return room;
}
