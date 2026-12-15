// Web de Samuel Núñez Souto: un renderer, un post-procesado y una escena 3D por página.
// Rutas con almohadilla (#/sobre-mi) para que funcione igual en local, en un servidor o en un único HTML.
import * as THREE from 'three';
import { Post, LOOK } from './core/post.js';

const PAGES = {
  inicio: { title: 'Samuel Núñez Souto', load: () => import('./scenes/inicio/index.js') },
  'sobre-mi': { title: 'Sobre mí · Samuel Núñez Souto', load: () => import('./scenes/sobre-mi/index.js') },
  inversion: { title: 'Inversión · Samuel Núñez Souto', load: () => import('./scenes/inversion/index.js') },
  deporte: { title: 'Deporte · Samuel Núñez Souto', load: () => import('./scenes/deporte/index.js') },
};
// salas en construcción (EN_PRUEBA, ver build.mjs): se añaden aquí y solo existen en la vista previa local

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
  canvas.addEventListener('pointerdown', e => fwd('down', e));
  addEventListener('pointermove', e => fwd('move', e));
  canvas.addEventListener('pointerup', e => fwd('up', e));
  addEventListener('keydown', e => { if (room && room.key && !busy) room.key(e); });
  addEventListener('wheel', e => { if (room && room.wheel && !busy) room.wheel(e); }, { passive: true });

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
    room.update(dt, t); renderFrame();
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
