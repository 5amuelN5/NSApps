// Proyectos: une la sala 3D con su ficha (texto y enlaces), los botones de salas y cuadros, el teclado y la rueda.
import { createGaleria } from './galeria.js';
import { loadWalls } from './data.js';

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ext = (href, text, solid) => `<a class="pill${solid ? ' solid' : ''}" href="${esc(href)}" target="_blank" rel="noopener">${esc(text)} ↗</a>`;
const count = (w, n = w.items.length) => `${n} ${n === 1 ? w.one : w.many}`;

function cardHTML(s, walls) {
  if (s.type === 'entry') return `
    <p class="kick">Proyectos</p>
    <h2>Tres salas</h2>
    <p>Juegos a la izquierda, herramientas a la derecha y, al fondo, una pieza que no podía faltar. Elige una sala con los botones de abajo.</p>`;
  const w = walls[s.wall], kick = `<b>Sala ${w.roman}</b>`;
  if (s.type === 'wall') return `
    <p class="kick" style="--c:${w.col}">${kick} · ${count(w)}</p>
    <h2>${esc(w.name)}</h2>
    ${w.desc ? `<p>${esc(w.desc)}</p>` : ''}
    <div class="pj-actions">${ext(w.home, w.all)}</div>
    ${w.items.length ? '<p class="where">Usa los botones de abajo para ver cada cuadro de cerca.</p>' : ''}`;
  if (s.type === 'mona') return `
    <p class="kick" style="--c:${w.col}">${kick} · Leonardo da Vinci</p>
    <h2>Mona Lisa</h2>
    <p>Sí, es la Mona Lisa. No, no la he pintado yo.</p>
    <p>Pero esto es un museo, y un museo sin Mona Lisa no termina de ser un museo. Aquí, además, no hay cola.</p>`;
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
  const narrow = matchMedia('(max-width: 760px), (max-aspect-ratio: 1/1)');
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
    if (s.type !== 'item' && s.type !== 'mona') return room.setInsets({ r: 0, b: 0 });
    // abajo en el móvil; en el ordenador, al lado del cuadro: se reserva su ancho, el hueco (40 px) y el margen
    room.setInsets(narrow.matches ? { r: 0, b: innerHeight - r.top + 8 } : { r: card.offsetWidth + 40 + 24, b: 0 });
  }
  addEventListener('resize', () => requestAnimationFrame(insets));

  function sync(i) {
    const s = stops[i], wi = s.type === 'entry' ? -1 : s.wall;
    nav.querySelectorAll('button').forEach(b => b.setAttribute('aria-current', (b.dataset.wall === undefined ? wi < 0 : +b.dataset.wall === wi) ? 'true' : 'false'));
    subNav(s);
    sub.querySelectorAll('button').forEach(b => b.setAttribute('aria-current', +b.dataset.stop === i ? 'true' : 'false'));
    // si la ficha se está desvaneciendo, su contenido se cambia cuando ya no se ve (así no salta ni parpadea)
    clearTimeout(swapT);
    if (card.classList.contains('moving')) swapT = setTimeout(() => fill(s), 190); else fill(s);
    label.textContent = s.type === 'entry' ? 'Elige una sala abajo o desliza'
      : i === stops.length - 1 ? 'Final de la visita · Esc para volver' : 'Desliza para seguir la visita';
    const cur = sub.querySelector('[aria-current="true"]'); if (cur && sub.scrollWidth > sub.clientWidth) cur.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
  }
  function fill(s) {
    card.innerHTML = cardHTML(s, walls); card.dataset.type = s.type;
    if (s.type !== 'item' && s.type !== 'mona') card.style.left = card.style.top = '';
    if (!card.classList.contains('moving')) { card.classList.remove('in'); void card.offsetWidth; card.classList.add('in'); }
    insets();
  }
  let swapT = 0;
  room.onSection = sync; sync(0);
  // la ficha se desvanece mientras la cámara viaja y reaparece (con su entrada suave) cuando se queda quieta
  room.onMove = m => { card.classList.toggle('moving', m); if (!m) { card.classList.remove('in'); void card.offsetWidth; card.classList.add('in'); } };
  // en el ordenador, la ficha de cada cuadro va pegada a su marco (a la derecha, con 40 px de hueco) y sigue a la cámara
  room.onFrame = (x, y) => {
    const t = card.dataset.type;
    if (narrow.matches || (t !== 'item' && t !== 'mona')) { card.style.left = card.style.top = ''; return; }
    const left = Math.min(x + 40, innerWidth - card.offsetWidth - 16);
    card.style.left = Math.round(left) + 'px'; card.style.top = Math.round(y) + 'px';
  };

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
