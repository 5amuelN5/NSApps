// Inicio: une la escena del bingo con su interfaz HTML (cartón accesible y bola que sale).
// Al salir la bola, la sala se prepara mientras se mira y se entra sola a los 2 s.
// Al llegar desde la entrada sale, encima del cartón, una bienvenida que se va sola a los 5 s (no al volver de una sala).
// El «Selecciona a dónde quieres ir» va impreso bajo el cartón 3D y el aviso de la bola sale justo debajo de la bola.
import { createBingo, SECTIONS } from './bingo.js';

export function create(ctx) {
  const $ = s => document.querySelector(s);
  const cap = $('#ball'), list = $('#salas'), hello = $('#welcome');
  let helloT = 0, welcomed = false;
  let current = null, autoGo = 0;
  const lock = on => list.querySelectorAll('button').forEach(b => { b.disabled = on; });
  const ui = {
    onPick(s) { if (!s.href && ctx.preload) ctx.preload(s.id); cap.classList.remove('on'); lock(true); },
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
    onReset() { clearTimeout(autoGo); current = null; cap.classList.remove('on'); lock(false); },
    onCard(x, top, w) {   // la bienvenida, centrada sobre el cartón y sin salirse de la pantalla
      const hw = hello.offsetWidth / 2 || 0, l = Math.min(Math.max(x, hw + 12), innerWidth - hw - 12);
      hello.style.left = Math.round(l) + 'px'; hello.style.top = Math.round(top - 18) + 'px';
    },
    onBallPos(x, y) {   // debajo de la bola, sin salirse de la pantalla
      const w = cap.offsetWidth || 0, l = Math.min(Math.max(x, w / 2 + 10), innerWidth - w / 2 - 10);
      cap.style.left = Math.round(l) + 'px'; cap.style.top = Math.round(y + 18) + 'px';
    },
  };
  const room = createBingo({ ...ctx, ui });

  // botones accesibles del cartón (invisibles salvo con el teclado, sincronizados con el resaltado 3D)
  SECTIONS.forEach((s, i) => {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = `${s.n} · ${s.name}`;
    b.addEventListener('focus', () => room.hover(i)); b.addEventListener('blur', () => room.hover(-1));
    b.addEventListener('click', () => room.pick(i));
    list.appendChild(b);
  });

  { const b = document.createElement('button'); b.type = 'button'; b.textContent = '← Volver al inicio'; b.addEventListener('focus', () => room.hover(99)); b.addEventListener('blur', () => room.hover(-1)); b.addEventListener('click', () => room.pick(99)); list.appendChild(b); }
  // al volver atrás desde nunezsouto.com, el cartón vuelve a estar listo
  addEventListener('pageshow', e => { if (e.persisted) { room.back(); const f = document.getElementById('fade'); if (f) f.classList.remove('on'); } });
  room.key = e => { if (e.key === 'Escape') room.back(); };
  room.leave = () => { room.back(); hello.classList.remove('on'); clearTimeout(helloT); };
  // bienvenida: solo la primera vez que se entra en el bingo (al llegar desde la entrada), y se va sola a los 5 s
  room.enter = () => { if (welcomed) return; welcomed = true; hello.classList.add('on'); clearTimeout(helloT); helloT = setTimeout(() => hello.classList.remove('on'), 5450); };
  const ownPick = ui.onPick; ui.onPick = s => { hello.classList.remove('on'); ownPick(s); };
  return room;
}
