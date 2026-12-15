// Deporte: une la sala de entrenamiento con sus botones (General · Ciclismo · Carrera), el teclado y la pista.
import { createGimnasio } from './gimnasio.js';

const SECS = [
  { name: 'Vista general', short: 'General' },
  { name: 'Ciclismo', short: 'Ciclismo' },
  { name: 'Carrera', short: 'Carrera' },
];

export async function create(ctx) {
  const room = await createGimnasio(ctx);
  const $ = s => document.querySelector(s);
  const nav = $('#dep-nav'), hint = $('#dep-hint'), label = hint.querySelector('.t');
  const touch = matchMedia('(pointer: coarse)').matches;

  nav.innerHTML = SECS.map((s, i) => `<button type="button" data-sec="${i}" aria-label="${s.name}"><span class="n">${String(i).padStart(2, '0')}</span><span class="t">${s.name}</span><span class="s">${s.short}</span></button>`).join('');
  const btns = [...nav.querySelectorAll('button')];
  nav.addEventListener('click', e => { const b = e.target.closest('[data-sec]'); if (b) room.go(+b.dataset.sec); });
  hint.addEventListener('click', () => room.go(room.section === 0 ? 1 : 0));

  function sync(i) {
    btns.forEach((b, k) => b.setAttribute('aria-current', k === i ? 'true' : 'false'));
    label.textContent = i === 0 ? (touch ? 'Elige ciclismo o carrera · o toca la bici o la cinta' : 'Elige ciclismo o carrera · o haz clic en la bici o la cinta')
      : (touch ? 'Desliza para cambiar · «General» para bajarte' : 'Desliza para cambiar · Esc para bajarte');
  }
  room.onSection = sync; sync(0);

  room.key = e => {
    if (['ArrowDown', 'PageDown', 'ArrowRight'].includes(e.key)) { e.preventDefault(); room.step(1); }
    else if (['ArrowUp', 'PageUp', 'ArrowLeft'].includes(e.key)) { e.preventDefault(); room.step(-1); }
    else if (/^[0-2]$/.test(e.key)) room.go(+e.key);
    else if (e.key === 'Escape') { if (room.section > 0) room.go(0); else ctx.go('inicio'); }
  };
  return room;
}
