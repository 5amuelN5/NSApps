// Proyectos: une la galería 3D con su ficha (nombre, descripción y enlace), los botones de abajo, el teclado y la rueda.
import { createGaleria } from './galeria.js';
import { PROJECTS } from './data.js';

const host = url => new URL(url).host;

function cardHTML(i) {
  if (i === 0) return `
    <p class="kick">Proyectos · ${PROJECTS.length}</p>
    <h2>Cosas que he construido</h2>
    <p>Juegos, herramientas y webs de estudio que funcionan en el navegador, sin instalar nada. Elige uno en la pared o con los botones de abajo.</p>
    <a class="pill" href="https://www.nunezsouto.com/" target="_blank" rel="noopener">Verlos todos en nunezsouto.com ↗</a>`;
  const p = PROJECTS[i - 1];
  return `
    <p class="kick" style="--c:${p.col}"><b>${String(i).padStart(2, '0')} / ${String(PROJECTS.length).padStart(2, '0')}</b> · ${p.kind}</p>
    <h2>${p.name}</h2>
    <p>${p.desc}</p>
    <a class="pill solid" href="${p.url}" target="_blank" rel="noopener">Abrir ${p.name} ↗</a>
    <p class="where">${host(p.url)}</p>`;
}

export async function create(ctx) {
  const room = await createGaleria(ctx);
  const $ = s => document.querySelector(s);
  const nav = $('#pj-nav'), card = $('#pj-card'), hint = $('#pj-hint'), label = hint.querySelector('.t');
  const touch = matchMedia('(pointer: coarse)').matches;

  const secs = [{ name: 'Vista general', short: 'General' }, ...PROJECTS];
  nav.innerHTML = secs.map((s, i) => `<button type="button" data-sec="${i}" aria-label="${s.name}"><span class="n">${String(i).padStart(2, '0')}</span><span class="t">${i ? s.name : 'General'}</span><span class="s">${s.short}</span></button>`).join('');
  const btns = [...nav.querySelectorAll('button')];
  nav.addEventListener('click', e => { const b = e.target.closest('[data-sec]'); if (b) room.go(+b.dataset.sec); });
  hint.addEventListener('click', () => room.step(room.section < PROJECTS.length ? 1 : -PROJECTS.length));

  function sync(i) {
    btns.forEach((b, k) => b.setAttribute('aria-current', k === i ? 'true' : 'false'));
    card.innerHTML = cardHTML(i); card.dataset.i = i;
    card.classList.remove('in'); void card.offsetWidth; card.classList.add('in');
    label.textContent = i === 0 ? (touch ? 'Desliza o toca un cuadro' : 'Desliza o haz clic en un cuadro')
      : i < PROJECTS.length ? 'Desliza para ver el siguiente' : 'Último proyecto · vuelve a la vista general';
    if (nav.scrollWidth > nav.clientWidth) btns[i].scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
  }
  room.onSection = sync; sync(0);

  room.key = e => {
    const t = e.target, typing = t && /^(BUTTON|A|INPUT|TEXTAREA|SELECT)$/.test(t.tagName);
    if (['ArrowDown', 'PageDown', 'ArrowRight'].includes(e.key) || (e.key === ' ' && !typing)) { e.preventDefault(); room.step(1); }
    else if (['ArrowUp', 'PageUp', 'ArrowLeft'].includes(e.key)) { e.preventDefault(); room.step(-1); }
    else if (e.key === 'Home') room.go(0);
    else if (e.key === 'End') room.go(PROJECTS.length);
    else if (/^[0-9]$/.test(e.key) && +e.key <= PROJECTS.length) room.go(+e.key);
    else if (e.key === 'Escape') { if (room.section > 0) room.go(0); else ctx.go('inicio'); }
  };
  return room;
}
