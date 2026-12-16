// Inicio: une la escena del bingo con su interfaz HTML (cartón accesible y bola que sale).
// Al salir la bola, la sala se prepara mientras se mira y se entra sola a los 2 s.
// Al entrar sale una bienvenida que se va sola a los 5 s; bajo el cartón, «Selecciona a dónde quieres ir».
import { createBingo, SECTIONS } from './bingo.js';

export function create(ctx) {
  const $ = s => document.querySelector(s);
  const cap = $('#ball'), hint = $('#hint'), list = $('#salas'), hello = $('#welcome');
  let helloT = 0;
  let current = null, autoGo = 0;
  const lock = on => list.querySelectorAll('button').forEach(b => { b.disabled = on; });
  const ui = {
    onPick(s) { if (!s.href && ctx.preload) ctx.preload(s.id); hint.classList.add('off'); cap.classList.remove('on'); lock(true); },
    onBall(s) {
      current = s;
      $('#ball-n').textContent = String(s.n);
      $('#ball-name').textContent = s.name;
      cap.style.setProperty('--c', s.c);
      $('#ball-soon').textContent = s.href ? 'Yendo a nunezsouto.com…' : 'Entrando en la sala…';
      cap.classList.add('on');
      clearTimeout(autoGo);
      autoGo = setTimeout(() => { if (current !== s) return; if (s.href) location.href = s.href; else ctx.go(s.id); }, 2000);
    },
    onReset() { clearTimeout(autoGo); current = null; cap.classList.remove('on'); hint.classList.remove('off'); lock(false); },
    onCard(x, y, w) { hint.style.transform = `translate(${Math.round(x)}px, ${Math.round(y + 10)}px) translateX(-50%)`; hint.style.maxWidth = Math.max(150, Math.round(w * 1.2)) + 'px'; },
  };
  const room = createBingo({ ...ctx, ui });

  // botones accesibles del cartón (invisibles salvo con el teclado, sincronizados con el resaltado 3D)
  SECTIONS.forEach((s, i) => {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = `${s.n} · ${s.name}`;
    b.addEventListener('focus', () => room.hover(i)); b.addEventListener('blur', () => room.hover(-1));
    b.addEventListener('click', () => room.pick(i));
    list.appendChild(b);
  });

  // al volver atrás desde nunezsouto.com, el cartón vuelve a estar listo
  addEventListener('pageshow', e => { if (e.persisted) room.back(); });
  room.key = e => { if (e.key === 'Escape') room.back(); };
  room.leave = () => { room.back(); hello.classList.remove('on'); clearTimeout(helloT); };
  // bienvenida: aparece al entrar en el bingo y se va sola a los 5 segundos (o al tocar el cartón)
  room.enter = () => { hello.classList.add('on'); clearTimeout(helloT); helloT = setTimeout(() => hello.classList.remove('on'), 5450); };   // 5 s desde que se ve (tras el fundido)
  const ownPick = ui.onPick; ui.onPick = s => { hello.classList.remove('on'); ownPick(s); };
  return room;
}
