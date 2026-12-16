// Proyectos: una galería de noche. Los proyectos cuelgan enmarcados en una pared larga, con su cartela debajo.
//   0 vista general (en escorzo, a lo largo de la pared) · 1…N cada proyecto, de frente
// Un foco del techo sigue al proyecto elegido; la cámara se desliza de un cuadro a otro.
import * as THREE from 'three';
import { canvasTex, ease, clamp, damp } from '../../core/util.js';
import { concrete, plaster, wood, tiled, box, roomEnv } from '../../core/real.js';
import { rectLight } from '../../core/arealight.js';
import { mergeStatic } from '../../core/merge.js';
import { PROJECTS } from './data.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);

/* medidas (metros) */
const N = PROJECTS.length;
const CH = 3.4;                 // techo
const WZ = -1.6;                // cara de la pared de los cuadros
const GAP = 1.6;                // distancia entre cuadros
const FY = 1.56;                // centro de los cuadros
const IW = .8, IH = .6;         // imagen (4:3)
const MAT = .075, RAIL = .035;  // paspartú y moldura
const OW = IW + MAT * 2 + RAIL * 2, OH = IH + MAT * 2 + RAIL * 2;
const XS = PROJECTS.map((_, i) => i * GAP);
const X0 = XS[0], X1 = XS[N - 1], XC = (X0 + X1) / 2;
const LX = X0 - 3.6, RX = X1 + 2.6;   // paredes laterales

const SANS = '"Geist", ui-sans-serif, system-ui, sans-serif', HAND = '"Oswald", "Arial Narrow", sans-serif';

async function load(renderer) {
  const fonts = document.fonts ? Promise.all(['600 60px Oswald', '400 30px Geist'].map(f => document.fonts.load(f).catch(() => 0))) : 0;
  const loader = new THREE.TextureLoader(), ANISO = renderer.capabilities.getMaxAnisotropy();
  const covers = Promise.all(PROJECTS.map(p => loader.loadAsync(p.cover).then(t => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = ANISO; return t; }, () => null)));
  const res = await Promise.race([Promise.all([fonts, covers]), new Promise(r => setTimeout(() => r(null), 6000))]);
  return res ? res[1] : PROJECTS.map(() => null);
}

/* cartela: nombre, tipo y número, impresos sobre cartón */
function drawLabel(g, w, h, p, i) {
  g.fillStyle = '#efebe2'; g.fillRect(0, 0, w, h);
  g.fillStyle = p.col; g.fillRect(0, 0, 10, h);
  g.textBaseline = 'alphabetic'; g.textAlign = 'left';
  g.fillStyle = '#1c1a17'; let f = 64; do { g.font = `600 ${f}px ${HAND}`; f -= 2; } while (g.measureText(p.name.toUpperCase()).width > w - 150 && f > 30);
  g.fillText(p.name.toUpperCase(), 40, 92);
  g.fillStyle = '#5d574d'; g.font = `400 30px ${SANS}`; g.fillText(p.kind, 40, 146);
  g.textAlign = 'right'; g.fillStyle = '#9a9387'; g.font = `500 34px ${HAND}`; g.fillText(String(i + 1).padStart(2, '0'), w - 34, 92);
}

export async function createGaleria(ctx) {
  const { renderer, mobile } = ctx;
  const covers = await load(renderer);
  const ANISO = renderer.capabilities.getMaxAnisotropy();

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x07080a);
  scene.environment = roomEnv(renderer); scene.environmentIntensity = .12;
  const camera = new THREE.PerspectiveCamera(40, 1, .03, 40);

  /* ---------- materiales ---------- */
  const L = 7, zc = WZ + L / 2;
  const M = {
    floor: new THREE.MeshStandardMaterial({ ...tiled(concrete(.62), 4, 2), roughness: .4, envMapIntensity: .5 }),
    wall: new THREE.MeshStandardMaterial({ ...tiled(plaster('#5d5953', 6), 6, 2), roughness: .95, envMapIntensity: .1 }),
    side: new THREE.MeshStandardMaterial({ ...tiled(plaster('#3b3936', 7), 3, 2), roughness: .95, envMapIntensity: .1 }),
    ceiling: new THREE.MeshStandardMaterial({ color: 0x141416, roughness: 1 }),
    frame: new THREE.MeshStandardMaterial({ color: 0x131313, roughness: .55, envMapIntensity: .6 }),
    mat: new THREE.MeshStandardMaterial({ color: 0xf1ede4, roughness: .92, envMapIntensity: .1 }),
    track: new THREE.MeshStandardMaterial({ color: 0x0d0d0e, roughness: .5, metalness: .4, envMapIntensity: .5 }),
    bench: new THREE.MeshStandardMaterial({ ...tiled(wood('walnut'), 1, .5), roughness: .5, envMapIntensity: .4 }),
    steel: new THREE.MeshStandardMaterial({ color: 0x1b1c1e, metalness: .7, roughness: .35, envMapIntensity: .6 }),
  };

  /* ---------- sala ---------- */
  const room = new THREE.Group(); scene.add(room);
  {
    const W = RX - LX, xm = (LX + RX) / 2;
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(W, L), M.floor); floor.rotation.x = -Math.PI / 2; floor.position.set(xm, 0, zc); floor.receiveShadow = true; room.add(floor);
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(W, L), M.ceiling); ceil.rotation.x = Math.PI / 2; ceil.position.set(xm, CH, zc); room.add(ceil);
    const back = new THREE.Mesh(new THREE.PlaneGeometry(W, CH), M.wall); back.position.set(xm, CH / 2, WZ); back.receiveShadow = true; room.add(back);
    const left = new THREE.Mesh(new THREE.PlaneGeometry(L, CH), M.side); left.rotation.y = Math.PI / 2; left.position.set(LX, CH / 2, zc); left.receiveShadow = true; room.add(left);
    const right = new THREE.Mesh(new THREE.PlaneGeometry(L, CH), M.side); right.rotation.y = -Math.PI / 2; right.position.set(RX, CH / 2, zc); right.receiveShadow = true; room.add(right);
    box(W, .09, .014, M.frame, xm, .045, WZ + .007, room);                                  // zócalo
    // carril del techo con un proyector sobre cada cuadro
    box(X1 - X0 + 1.4, .035, .05, M.track, XC, CH - .02, WZ + 1.25, room);
    XS.forEach(x => {
      const can = new THREE.Mesh(new THREE.CylinderGeometry(.035, .045, .14, 20), M.track);
      can.position.set(x, CH - .1, WZ + 1.25); can.rotation.x = .75; room.add(can);
      const lens = new THREE.Mesh(new THREE.CircleGeometry(.036, 20), new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 2.6, 2.1) }));
      lens.position.set(x, CH - .155, WZ + 1.2); lens.rotation.x = Math.PI / 2 + .75; lens.rotation.y = Math.PI; scene.add(lens);
    });
    // banco de madera en el centro de la sala
    const bx = XC, bz = WZ + 2.5;
    box(1.7, .05, .42, M.bench, bx, .44, bz, room);
    for (const s of [-1, 1]) { box(.04, .42, .36, M.steel, bx + s * .72, .21, bz, room); box(.04, .02, .36, M.steel, bx + s * .72, .01, bz, room); }
  }

  /* ---------- cuadros y cartelas ---------- */
  const art = [], labels = [];   // por proyecto: imagen (para el ratón) y textura de su cartela
  {
    const plaqueGeo = new THREE.PlaneGeometry(.3, .094);
    PROJECTS.forEach((p, i) => {
      const g = new THREE.Group(); g.position.set(XS[i], FY, WZ); room.add(g);
      box(OW, OH, .02, M.frame, 0, 0, .01, g);                                                   // trasera
      box(OW, RAIL, .045, M.frame, 0, OH / 2 - RAIL / 2, .0225, g); box(OW, RAIL, .045, M.frame, 0, -OH / 2 + RAIL / 2, .0225, g);
      box(RAIL, OH - RAIL * 2, .045, M.frame, OW / 2 - RAIL / 2, 0, .0225, g); box(RAIL, OH - RAIL * 2, .045, M.frame, -OW / 2 + RAIL / 2, 0, .0225, g);
      const mat = new THREE.Mesh(new THREE.PlaneGeometry(OW - RAIL * 2, OH - RAIL * 2), M.mat); mat.position.z = .021; mat.receiveShadow = true; g.add(mat);
      const label = canvasTex(768, 240, (c, w, h) => drawLabel(c, w, h, p, i)); label.anisotropy = ANISO; labels.push(label);
      const plq = new THREE.Mesh(plaqueGeo, new THREE.MeshStandardMaterial({ map: label, roughness: .85, envMapIntensity: .1 }));
      plq.position.set(OW / 2 - .15, -OH / 2 - .1, .004); plq.receiveShadow = true; g.add(plq);
      const img = new THREE.Mesh(new THREE.PlaneGeometry(IW, IH), new THREE.MeshStandardMaterial({ map: covers[i], color: covers[i] ? 0xffffff : p.col, roughness: .42, envMapIntensity: .25 }));
      img.position.set(XS[i], FY, WZ + .024); img.receiveShadow = true; scene.add(img);
      art.push(img);
    });
    // si las fuentes llegan tarde, las cartelas se vuelven a imprimir con ellas
    if (document.fonts) document.fonts.ready.then(() => labels.forEach((t, i) => { drawLabel(t.userData.g, 768, 240, PROJECTS[i], i); t.needsUpdate = true; }));
  }

  /* ---------- luces ---------- */
  // bañador de pared a lo largo de todo el carril, un foco que sigue al cuadro elegido y un relleno muy suave
  const wash = rectLight(0xffe6c8, 3.2, X1 - X0 + 2.6, .25); wash.position.set(XC, CH - .04, WZ + 1.1); wash.lookAt(XC, FY - .2, WZ); scene.add(wash);
  const spot = new THREE.SpotLight(0xfff0dc, 0, 0, .34, .55, 2);
  spot.castShadow = true; spot.shadow.mapSize.set(mobile ? 1024 : 2048, mobile ? 1024 : 2048); spot.shadow.radius = 4; spot.shadow.bias = -.0003; spot.shadow.normalBias = .004;
  spot.shadow.camera.near = .5; spot.shadow.camera.far = 6;
  spot.position.set(XC, CH - .12, WZ + 1.25); spot.target.position.set(XC, FY, WZ); scene.add(spot, spot.target);
  scene.add(new THREE.HemisphereLight(0xd8dde6, 0x1d1a16, .18));

  // menos llamadas de dibujo: todo lo que no se mueve, unido por material (cartelas incluidas)
  mergeStatic(room);

  /* ---------- cámara ---------- */
  let W = 1, H = 1, mode = 0;
  const pose = { p: V(), l: V(), fov: 40 }, from = { p: V(), l: V(), fov: 40 }, to = { p: V(), l: V(), fov: 40 };
  let k = 1, dur = 1.4;
  const copy = (a, b) => { a.p.copy(b.p); a.l.copy(b.l); a.fov = b.fov; return a; };
  const narrow = () => W < 760 || W / H < 1;
  const yaw = (p, x) => Math.atan2(x - p.x, -(WZ - p.z));
  function shotFor(i, out) {
    const asp = W / H, nw = narrow();
    if (i === 0) {
      // en escorzo: de pie junto a la pared izquierda, mirando a lo largo de la galería
      out.p.copy(nw ? V(X0 - 3.1, 1.62, WZ + 2.1) : V(X0 - 1.7, 1.62, WZ + 3.7));
      const a = yaw(out.p, X0 - OW * .7), b = yaw(out.p, X1 + OW * .7), mid = (a + b) / 2, half = (b - a) / 2 + .03;
      out.fov = clamp(2 * Math.atan(Math.tan(half) / asp) * 180 / Math.PI, 28, 72);
      out.l.set(out.p.x + Math.sin(mid) * 4, FY - .12, out.p.z - Math.cos(mid) * 4);
      return out;
    }
    // de frente al cuadro, dejando sitio a la ficha del proyecto (a la derecha, o abajo en pantallas estrechas)
    const x = XS[i - 1], fov = nw ? 50 : 34, tn = Math.tan(fov / 2 * Math.PI / 180);
    const fw = OW + .06, fh = OH + .26;   // cuadro con su cartela
    let visH, sx = 0, sy = 0;
    if (nw) {
      const pf = clamp(Math.min(H * .46, 360) / H, .3, .5);                 // alto de la ficha
      visH = Math.max(fw / .9 / asp, fh / ((1 - pf) * .85));
      sy = -(pf / 2) * visH;
    } else {
      const pf = clamp((Math.min(400, W * .36) + 56) / W, .2, .45);         // ancho de la ficha
      visH = Math.max(fh / .58, fw / ((1 - pf) * .78) / asp);
      sx = (pf / 2) * visH * asp;
    }
    const d = visH / 2 / tn, cy = FY - .05;
    out.p.set(x + sx, cy + sy, WZ + d); out.l.set(x + sx, cy + sy, WZ); out.fov = fov;
    return out;
  }
  function go(i, instant = false) {
    i = clamp(i, 0, N); const changed = i !== mode; mode = i;
    copy(from, pose); shotFor(i, to);
    if (instant) { copy(pose, to); k = 1; }
    else { const dist = from.p.distanceTo(to.p); dur = clamp(.8 + dist * .18, .9, 1.7); k = 0; }
    if (changed && api.onSection) api.onSection(i);
  }

  /* ---------- entrada ---------- */
  let wheelAcc = 0, lockUntil = 0, lastWheel = 0, lastAbs = 0, consumed = false, down = null;
  function step(dir) { const n = clamp(mode + dir, 0, N); if (n !== mode) { go(n); lockUntil = performance.now() + 650; } }
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  function hitAt(e) {
    const r = renderer.domElement.getBoundingClientRect();
    ndc.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); ray.setFromCamera(ndc, camera);
    const h = ray.intersectObjects(art, false)[0]; return h ? art.indexOf(h.object) + 1 : 0;
  }

  const spotAt = V(XC, FY, WZ); let moving = 3;
  const api = {
    scene, camera,
    look: { exposure: 1.1, bloom: .06, thr: [1.6, .8], vig: .26, grain: .01, lift: 1, tint: [1.01, 1, .98], ao: [0, 0], aoMix: 0, dof: [0, 2, 0], edge: 0, fx: [0, 0], soft: 0, sharp: .3 },
    staticShadows: true,
    shadowsDirty: f => moving > 0 && f % 2 === 0,   // el foco se desplaza: sombras cada 2 fotogramas mientras se mueve
    get section() { return mode; }, count: N + 1, go: i => go(i), step, onSection: null,
    resize(w, h) { W = w; H = h; shotFor(mode, to); if (k >= 1) copy(pose, to); },
    update(dt) {
      if (k < 1) {
        k = Math.min(1, k + dt / dur); const e = ease(k);
        pose.p.lerpVectors(from.p, to.p, e); pose.l.lerpVectors(from.l, to.l, e); pose.fov = from.fov + (to.fov - from.fov) * e;
      }
      camera.position.copy(pose.p); camera.fov = pose.fov; camera.updateProjectionMatrix(); camera.lookAt(pose.l);
      // foco: en la vista general apenas se nota; sobre un proyecto, lo recorta de la pared
      const tx = mode ? XS[mode - 1] : XC;
      const before = spotAt.x; spotAt.x = damp(spotAt.x, tx, 3.2, dt);
      moving = Math.abs(spotAt.x - before) > 1e-4 ? 3 : Math.max(0, moving - 1);
      spot.position.set(spotAt.x, CH - .12, WZ + 1.25); spot.target.position.set(spotAt.x, FY, WZ); spot.target.updateMatrixWorld();
      spot.intensity = damp(spot.intensity, mode ? 26 : 0, 3, dt);
      wash.intensity = damp(wash.intensity, mode ? 1.8 : 3.2, 3, dt);
    },
    wheel(e) {
      const now = performance.now(), a = Math.abs(e.deltaY || e.deltaX), gap = now - lastWheel; lastWheel = now;
      const fresh = gap > 220 || (a > lastAbs * 1.8 + 8 && now > lockUntil); lastAbs = a;
      if (!fresh && consumed) return;
      if (fresh) { consumed = false; wheelAcc = 0; }
      if (now < lockUntil) { consumed = true; return; }
      const dlt = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      wheelAcc += e.deltaMode === 1 ? dlt * 30 : dlt;
      if (Math.abs(wheelAcc) > 40) { step(Math.sign(wheelAcc)); wheelAcc = 0; consumed = true; }
    },
    pointer(type, e) {
      if (type === 'down') { down = { x: e.clientX, y: e.clientY }; return; }
      if (type === 'move') {
        if (!down && e.pointerType === 'mouse' && e.target === renderer.domElement) { const h = k >= 1 ? hitAt(e) : 0; renderer.domElement.style.cursor = h && h !== mode ? 'pointer' : ''; }
        return;
      }
      if (type === 'up' && down) {
        const dx = e.clientX - down.x, dy = e.clientY - down.y; down = null;
        // deslizar: en horizontal o en vertical, como en el CV
        if (Math.max(Math.abs(dx), Math.abs(dy)) > 45) { step((Math.abs(dx) > Math.abs(dy) ? dx : dy) < 0 ? 1 : -1); return; }
        if (Math.hypot(dx, dy) < 8 && k >= 1) { const i = hitAt(e); if (i && i !== mode) go(i); }
      }
    },
    enter() { go(0, true); spotAt.x = XC; spot.intensity = 0; },
    leave() { renderer.domElement.style.cursor = ''; },
    lowQuality() { spot.shadow.mapSize.set(1024, 1024); if (spot.shadow.map) { spot.shadow.map.dispose(); spot.shadow.map = null; } },
  };
  return api;
}
