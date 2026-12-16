// Web de Samuel Núñez Souto: un renderer, un post-procesado y una escena 3D por página.
// Rutas con almohadilla (#/sobre-mi) para que funcione igual en local, en un servidor o en un único HTML.
import * as THREE from 'three';
import { Post, LOOK } from './core/post.js';

const PAGES = {
  inicio: { title: 'Samuel Núñez Souto', load: () => import('./scenes/inicio/index.js') },
  'sobre-mi': { title: 'Sobre mí · Samuel Núñez Souto', load: () => import('./scenes/sobre-mi/index.js') },
  proyectos: { title: 'Proyectos · Samuel Núñez Souto', load: () => import('./scenes/proyectos/index.js') },
};

const $ = s => document.querySelector(s);
const mobile = matchMedia('(max-width: 760px), (pointer: coarse)').matches;
const canvas = $('#gl');

let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); }
catch (e) { document.body.classList.add('nogl'); }

if (renderer) {
  // Nitidez: la pantalla va a resolución nativa (hasta 2x) y la escena también; si el equipo va justo se quitan
  // primero los efectos caros (AO, sombras finas) y solo al final se baja resolución, nunca por debajo de 1x.
  const SCREEN_DPR = Math.min(devicePixelRatio, 2), MIN_DPR = Math.min(1, SCREEN_DPR);
  let sceneDPR = SCREEN_DPR, level = 0;
  renderer.setPixelRatio(SCREEN_DPR);
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;   // las sombras se recalculan solo cuando algo se mueve (ver bucle)
  const post = new Post(renderer, { mobile });

  const ctx = { renderer, mobile, go, preload };
  const rooms = {}, pending = {}, timings = {};
  let cur = null, room = null, busy = false, W = 0, H = 0, t = 0, shadowFrames = 0, frame = 0;
  const nextFrame = () => new Promise(r => requestAnimationFrame(() => r()));

  function routeFromHash() { const id = location.hash.replace(/^#\/?/, ''); return PAGES[id] ? id : 'inicio'; }
  // sube las texturas a la GPU poco a poco (sin congelar lo que se esté viendo mientras tanto)
  async function upload(scene) {
    const seen = new Set();
    scene.traverse(o => { if (!o.material) return; [].concat(o.material).forEach(m => { for (const k in m) { const v = m[k]; if (v && v.isTexture) seen.add(v); } }); });
    let i = 0; for (const tx of seen) { renderer.initTexture(tx); if (++i % 4 === 0) await nextFrame(); }
  }
  async function build(id) {
    const T0 = performance.now();
    const mod = await PAGES[id].load(); const T1 = performance.now();
    const r = await mod.create(ctx); const T2 = performance.now();
    r.look = Object.assign({}, LOOK, r.look); applyLevel(r);
    r.camera.aspect = W / H; r.camera.updateProjectionMatrix(); if (r.resize) r.resize(W, H);
    // shaders compilados en paralelo (si el navegador lo permite) y texturas subidas antes de enseñar la sala
    try { await renderer.compileAsync(r.scene, r.camera); if (r.overlay) await renderer.compileAsync(r.overlay, r.ocam); } catch (e) { /* se compilan al dibujar */ }
    const T3 = performance.now();
    await upload(r.scene); if (r.overlay) await upload(r.overlay);
    timings[id] = { carga: Math.round(T1 - T0), crear: Math.round(T2 - T1), shaders: Math.round(T3 - T2), texturas: Math.round(performance.now() - T3) };
    rooms[id] = r; return r;
  }
  function getRoom(id) { return pending[id] || (pending[id] = build(id)); }
  // se llama al elegir una bola: la sala se prepara mientras la bola sale (4 s)
  function preload(id) { if (PAGES[id] && id !== cur) getRoom(id).catch(() => { delete pending[id]; }); }
  function showUI(id) {
    document.querySelectorAll('[data-ui]').forEach(el => { el.hidden = el.dataset.ui !== id; });
    document.body.dataset.page = id; document.title = PAGES[id].title;
  }
  const fade = $('#fade');
  const wait = ms => new Promise(r => setTimeout(r, ms));
  async function activate(id, first = false) {
    if (busy || id === cur) return;
    busy = true;
    if (!first) { fade.classList.add('on'); await wait(450); }
    const r = await getRoom(id);
    if (room && room.leave) room.leave();
    cur = id; room = r;
    r.camera.aspect = W / H; r.camera.updateProjectionMatrix(); if (r.resize) r.resize(W, H);
    if (r.enter) r.enter();
    post.look = r.look;
    showUI(id);
    shadowFrames = 3;
    room.update(0, t); renderFrame();      // primer fotograma listo antes de quitar el fundido
    fade.classList.remove('on'); document.body.classList.add('ready');
    await wait(450); busy = false;
    if (first) prefetch();
    if (routeFromHash() !== cur) activate(routeFromHash());
  }
  // con la portada ya a la vista, descarga en segundo plano el código de las demás salas
  function prefetch() {
    const run = () => Object.keys(PAGES).forEach(id => { if (id !== cur) PAGES[id].load().catch(() => 0); });
    if ('requestIdleCallback' in window) requestIdleCallback(run, { timeout: 3000 }); else setTimeout(run, 1500);
  }
  function go(id) { location.hash = id === 'inicio' ? '/' : '/' + id; }
  addEventListener('hashchange', () => activate(routeFromHash()));
  document.addEventListener('click', e => { const a = e.target.closest('[data-go]'); if (a) { e.preventDefault(); go(a.dataset.go); } });

  /* entrada de usuario → escena actual */
  const fwd = (type, e) => { if (room && room.pointer && !busy) room.pointer(type, e); };

  /* mirar alrededor y ampliar, un poco, en todas las salas:
   *   ratón: arrastrar para girar la vista · mantener el clic y girar la rueda (o, en el bingo, la rueda sola) para ampliar · trackpad: pellizcar
   *   móvil: dos dedos para ampliar y girar (en el bingo, también un dedo para girar) · doble toque o doble clic: vista inicial
   * Es un desvío sobre la cámara de la sala: se aplica justo antes de dibujar y se quita después. */
  const view = { yaw: 0, pitch: 0, zoom: 1, ty: 0, tp: 0, tz: 1 }, LIM = { yaw: .17, pitch: .09, zoom: 2 };
  const resetView = () => { view.ty = view.tp = 0; view.tz = 1; };
  const lookBy = (dx, dy) => { const k = .9 / (Math.min(W, H) * 1.6) / view.tz; view.ty = THREE.MathUtils.clamp(view.ty + dx * k, -LIM.yaw, LIM.yaw); view.tp = THREE.MathUtils.clamp(view.tp + dy * k, -LIM.pitch, LIM.pitch); };   // la escena sigue al dedo
  const zoomBy = f => { view.tz = THREE.MathUtils.clamp(view.tz * f, 1, LIM.zoom); };
  const pts = new Map(); let look = null, pinch = null, lastSec = null, lastTap = 0;
  const oneFingerLooks = () => cur === 'inicio';   // en el museo y la oficina, deslizar un dedo cambia de sección
  canvas.addEventListener('pointerdown', e => {
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pts.size === 2) {   // dos dedos: pellizco y giro; lo que hubiera empezado la sala se cancela
      const [a, b] = [...pts.values()]; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2 }; look = null;
      if (room && room.pointer) room.pointer('cancel', e); return;
    }
    if (e.pointerType === 'mouse' ? e.button === 0 : oneFingerLooks()) look = { x: e.clientX, y: e.clientY, moved: false };
    const now = performance.now(); if (now - lastTap < 300) resetView(); lastTap = now;
    fwd('down', e);
  });
  addEventListener('pointermove', e => {
    if (pts.has(e.pointerId)) pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pinch && pts.size >= 2) {
      const [a, b] = [...pts.values()], d = Math.hypot(a.x - b.x, a.y - b.y), mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
      if (pinch.d > 10) zoomBy(d / pinch.d); lookBy(mx - pinch.mx, my - pinch.my); pinch = { d, mx, my }; return;
    }
    if (look && !(room && room.zoomed)) {
      const dx = e.clientX - look.x, dy = e.clientY - look.y;
      if (!look.moved && Math.hypot(dx, dy) > 5) look.moved = true;
      if (look.moved) { lookBy(dx, dy); look.x = e.clientX; look.y = e.clientY; if (e.pointerType === 'mouse') canvas.style.cursor = 'grabbing'; return; }
    }
    fwd('move', e);
  });
  const end = e => {
    pts.delete(e.pointerId);
    if (pinch) { if (pts.size < 2) pinch = null; return; }
    const dragged = look && look.moved; look = null; canvas.style.cursor = '';
    if (dragged) { if (room && room.pointer) room.pointer('cancel', e); return; }   // fue mirar alrededor: no es un toque ni un deslizamiento
    if (e.type === 'pointerup') fwd('up', e);
  };
  canvas.addEventListener('pointerup', end); canvas.addEventListener('pointercancel', end);
  canvas.addEventListener('dblclick', resetView);
  addEventListener('keydown', e => { if (room && room.key && !busy) room.key(e); });
  addEventListener('wheel', e => {
    if (busy || !room) return;
    // ampliar: pellizco del trackpad (llega como Ctrl + rueda), rueda con el clic del ratón pulsado o, en el bingo, la rueda sola
    if (e.ctrlKey || (e.buttons & 1) || (cur === 'inicio' && e.target === canvas)) { e.preventDefault(); zoomBy(Math.exp(-e.deltaY * (e.ctrlKey ? .01 : .0015))); return; }
    if (room.wheel) room.wheel(e);
  }, { passive: false });
  const _q = new THREE.Quaternion(), _Y = new THREE.Vector3(0, 1, 0);
  let saved = null;
  function viewOn(dt) {
    const sec = room.section === undefined ? cur : cur + room.section;
    if (sec !== lastSec) { lastSec = sec; resetView(); }   // cada parada empieza con la vista recta
    const f = 1 - Math.exp(-10 * dt);
    view.yaw += (view.ty - view.yaw) * f; view.pitch += (view.tp - view.pitch) * f; view.zoom += (view.tz - view.zoom) * f;
    const cam = room.camera; saved = null;
    if (Math.abs(view.yaw) < 1e-4 && Math.abs(view.pitch) < 1e-4 && Math.abs(view.zoom - 1) < 1e-4) return;
    saved = { q: cam.quaternion.clone(), fov: cam.fov };
    cam.rotateOnWorldAxis(_Y, view.yaw); cam.rotateX(view.pitch); cam.fov = cam.fov / view.zoom; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  }
  function viewOff() { if (!saved) return; const cam = room.camera; cam.quaternion.copy(saved.q); cam.fov = saved.fov; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); saved = null; }

  /* tamaño */
  function resize() {
    W = innerWidth; H = innerHeight; renderer.setSize(W, H); post.setSize(W, H, sceneDPR);
    Object.values(rooms).forEach(r => { r.camera.aspect = W / H; r.camera.updateProjectionMatrix(); if (r.resize) r.resize(W, H); });
    shadowFrames = 3;
  }
  let rq = 0; addEventListener('resize', () => { cancelAnimationFrame(rq); rq = requestAnimationFrame(resize); });
  resize();

  /* calidad adaptativa: 1 sin AO · 2 sombras más ligeras · 3+ menos resolución (hasta 1x) · último recurso 0,8x */
  function applyLevel(r) {
    if (level >= 1) { r.look.ao = [0, 0]; r.look.aoMix = 0; }
    if (level >= 2 && r.lowQuality && !r._low) { r.lowQuality(); r._low = true; }
  }
  let acc = 0, n = 0, warm = 0;
  function adapt(dt) {
    if (busy || document.hidden) { warm = 0; acc = 0; n = 0; return; }
    if ((warm += dt) < 2) return;
    acc += dt; n++; if (n < 90) return;
    const ms = acc / n * 1000; acc = 0; n = 0;
    if (ms < 22) return;                                  // por debajo de ~45 fps → un escalón menos
    level++;
    if (level <= 2) { Object.values(rooms).forEach(applyLevel); shadowFrames = 3; return; }
    const floor = level >= 6 ? .8 : MIN_DPR;
    if (sceneDPR > floor) { sceneDPR = Math.max(floor, sceneDPR - .25); post.setSize(W, H, sceneDPR); }
  }

  /* bucle */
  const timer = new THREE.Timer();
  function renderFrame() {
    // sombras: las salas quietas solo las calculan al entrar o al cambiar de tamaño; las que se mueven, cuando toca
    renderer.shadowMap.needsUpdate = shadowFrames > 0 || !room.staticShadows || !!(room.shadowsDirty && room.shadowsDirty(frame));
    if (shadowFrames > 0) shadowFrames--;
    post.render(room.scene, room.camera, t);
    if (room.overlay) { renderer.autoClear = false; renderer.clearDepth(); renderer.render(room.overlay, room.ocam); renderer.autoClear = true; }
  }
  renderer.setAnimationLoop(ts => {
    timer.update(ts); let raw = timer.getDelta(); raw = Number.isFinite(raw) ? Math.max(raw, 0) : 0;
    if (!room) return;
    const dt = Math.min(raw, .05); t += dt; frame++;
    room.update(dt, t); viewOn(dt); renderFrame(); viewOff();
    adapt(Math.min(raw, .25));
  });

  activate(routeFromHash(), true);

  // ganchos para pruebas automáticas
  window.__proto = {
    get cur() { return cur; }, get busy() { return busy; }, room: () => room, go, timings,
    info: () => ({ calls: renderer.info.render.calls, sceneDPR, level }),
    // llamadas de dibujo y triángulos de un fotograma completo (sombras y postproceso incluidos)
    frameStats(shadows = false) {
      renderer.info.autoReset = false; renderer.info.reset(); if (shadows) shadowFrames = 1;
      renderFrame(); const i = renderer.info; const o = { calls: i.render.calls, tris: i.render.triangles, programs: i.programs.length, textures: i.memory.textures, geometries: i.memory.geometries };
      renderer.info.autoReset = true; return o;
    },
    sim(sec) { for (let i = 0; i < sec / .05; i++) { t += .05; room.update(.05, t); } },
  };
}
