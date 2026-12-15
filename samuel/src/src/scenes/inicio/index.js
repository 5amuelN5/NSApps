// Inicio: une la escena del bingo con su interfaz HTML (cartón accesible, bola que sale, volver).
import { createBingo, SECTIONS } from './bingo.js';

const READY = new Set(['sobre-mi', 'inversion', 'deporte']);   // salas ya construidas: su bola lleva a la página

export function create(ctx) {
  const $ = s => document.querySelector(s);
  const cap = $('#ball'), hint = $('#hint'), list = $('#salas'), enter = $('#ball-enter'), soon = $('#ball-soon');
  let current = null, autoGo = 0;
  const ui = {
    onPick(s) { if (s && READY.has(s.id) && ctx.preload) ctx.preload(s.id);   // la sala se prepara mientras sale la bola
      hint.classList.add('off'); cap.classList.remove('on'); list.querySelectorAll('button').forEach(b => b.disabled = true); },
    onBall(s) {
      current = s;
      $('#ball-n').textContent = String(s.n);
      $('#ball-name').textContent = s.name;
      cap.style.setProperty('--c', s.c);
      const ready = READY.has(s.id);
      enter.hidden = true; soon.hidden = false; soon.textContent = ready ? 'Entrando en la sala…' : 'Próximamente';
      $('#back').hidden = ready;
      cap.classList.add('on');
      // la bola tarda 2 s en salir; las salas hechas se abren solas 2 s después
      clearTimeout(autoGo);
      if (ready) autoGo = setTimeout(() => { if (current === s) ctx.go(s.id); }, 2000);   // 2 s mirando la bola y se entra
      else setTimeout(() => $('#back').focus({ preventScroll: true }), 300);
    },
    onReset() { clearTimeout(autoGo); current = null; $('#back').hidden = false; cap.classList.remove('on'); hint.classList.remove('off'); list.querySelectorAll('button').forEach(b => b.disabled = false); },
  };
  const room = createBingo({ ...ctx, ui });

  // botones accesibles del cartón (invisibles salvo con el teclado, sincronizados con el resaltado 3D)
  SECTIONS.forEach((s, i) => {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = `${s.n} · ${s.name}${s.soon ? ' (próximamente)' : ''}`;
    b.addEventListener('focus', () => room.hover(i)); b.addEventListener('blur', () => room.hover(-1));
    b.addEventListener('click', () => room.pick(i));
    list.appendChild(b);
  });
  $('#back').addEventListener('click', () => room.back());
  enter.addEventListener('click', () => { if (current) ctx.go(current.id); });

  room.key = e => { if (e.key === 'Escape') room.back(); };
  room.leave = () => { room.back(); };
  return room;
}
