// Web de Samuel Núñez Souto: un renderer, un post-procesado y una escena 3D por página.
// Rutas con almohadilla (#/sobre-mi) para que funcione igual en local, en un servidor o en un único HTML.
import * as THREE from 'three';
import { Post, LOOK } from './core/post.js';

const PAGES = {
  inicio: { title: 'Samuel Núñez Souto', load: () => import('./scenes/inicio/index.js') },
  'sobre-mi': { title: 'Sobre mí · Samuel Núñez Souto', load: () => import('./scenes/sobre-mi/index.js') },
};

const $ = s => document.querySelector(s);
const mobile = matchMedia('(max-width: 760px), (pointer: coarse)').matches;
const canvas = $('#gl');

let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); }
catch (e) { document.body.classList.add('nogl'); }

if (renderer) {
  // pantalla a resolución nativa (hasta 2x) para que lo que va encima del post se vea nítido;
  // la escena con post se calcula a una resolución propia que baja sola si el equipo va justo
  const SCREEN_DPR = Math.min(devicePixelRatio, 2);
  let sceneDPR = Math.min(devicePixelRatio, mobile ? 1.5 : 2), lowQ = false;   // empieza a resolución nativa; baja sola si hace falta
  renderer.setPixelRatio(SCREEN_DPR);
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  const post = new Post(renderer, { mobile });

  const ctx = { renderer, mobile, go };
  const rooms = {};
  let cur = null, room = null, busy = false, W = 0, H = 0, t = 0;

  function routeFromHash() { const id = location.hash.replace(/^#\/?/, ''); return PAGES[id] ? id : 'inicio'; }
  async function getRoom(id) {
    if (!rooms[id]) {
      const mod = await PAGES[id].load();
      const r = await mod.create(ctx);
      r.look = Object.assign({}, LOOK, r.look);
      if (lowQ) applyLow(r);
      rooms[id] = r;
    }
    return rooms[id];
  }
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
    room.update(0, t); renderFrame();      // primer fotograma listo antes de quitar el fundido
    fade.classList.remove('on'); document.body.classList.add('ready');
    await wait(450); busy = false;
    if (routeFromHash() !== cur) activate(routeFromHash());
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
  }
  let rq = 0; addEventListener('resize', () => { cancelAnimationFrame(rq); rq = requestAnimationFrame(resize); });
  resize();

  /* calidad adaptativa: si los fotogramas van lentos, baja la resolución de la escena y luego quita el AO */
  function applyLow(r) { r.look.ao = [0, 0]; r.look.aoMix = 0; if (r.lowQuality) r.lowQuality(); }
  let acc = 0, n = 0, warm = 0;
  function adapt(dt) {
    if (busy || (warm += dt) < 2.5 || document.hidden) return;
    acc += dt; n++; if (n < 90) return;
    const ms = acc / n * 1000; acc = 0; n = 0;
    if (ms < 24) return;                                  // por debajo de ~42 fps → bajar un escalón
    if (sceneDPR > .75) { sceneDPR = Math.max(.75, sceneDPR - .25); post.setSize(W, H, sceneDPR); }
    else if (!lowQ) { lowQ = true; Object.values(rooms).forEach(applyLow); }
  }

  /* bucle */
  const timer = new THREE.Timer();
  function renderFrame() {
    post.render(room.scene, room.camera, t);
    if (room.overlay) { renderer.autoClear = false; renderer.clearDepth(); renderer.render(room.overlay, room.ocam); renderer.autoClear = true; }
  }
  renderer.setAnimationLoop(ts => {
    timer.update(ts); let raw = timer.getDelta(); raw = Number.isFinite(raw) ? Math.max(raw, 0) : 0;
    if (!room) return;
    const dt = Math.min(raw, .05); t += dt;
    room.update(dt, t); renderFrame();
    adapt(Math.min(raw, .25));
  });

  activate(routeFromHash(), true);

  // ganchos para pruebas automáticas
  window.__proto = {
    get cur() { return cur; }, get busy() { return busy; }, room: () => room, go,
    info: () => ({ calls: renderer.info.render.calls, sceneDPR, lowQ }),
    sim(sec) { for (let i = 0; i < sec / .05; i++) { t += .05; room.update(.05, t); } },
  };
}
