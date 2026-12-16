// Proyectos: una sala de museo de tres paredes y techo bajo.
//   izquierda → Juegos (un cuadro por juego) · fondo → Apuntes (un collage fijo con los primeros apuntes)
//   derecha → Herramientas (un cuadro por herramienta). Sobre cada pared, su rótulo de sala.
// Paradas del recorrido: entrada, cada pared y cada cuadro. La cámara va de una a otra; un foco sigue al cuadro elegido.
// Las portadas se ven con su color tal cual (sin luz que las queme): solo se atenúan un poco cuando no se miran.
import * as THREE from 'three';
import { canvasTex, ease, clamp, damp } from '../../core/util.js';
import { concrete, plaster, wood, tiled, box, roomEnv } from '../../core/real.js';
import { rectLight } from '../../core/arealight.js';
import { mergeStatic } from '../../core/merge.js';
import { COLLAGE } from './data.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);

/* medidas (metros) */
const CH = 2.7;                  // techo bajo: los cuadros se ven grandes y cerca
const RW = 5.2;                  // ancho de la sala (pared del fondo)
const GAP = 1.45;                // distancia entre cuadros
const FY = 1.42;                 // centro de los cuadros
const IW = 1, IH = .75;          // portada 4:3
const MAT = .08, RAIL = .035;    // paspartú y moldura
const TW = .68, TH = .51, TG = .035;   // teselas del collage
const SIGN_Y = 2.36;             // rótulo de sala

const SANS = '"Geist", ui-sans-serif, system-ui, sans-serif', HAND = '"Oswald", "Arial Narrow", sans-serif';
const spaced = (g, px) => { if ('letterSpacing' in g) g.letterSpacing = px + 'px'; };

/* ---------- texturas impresas ---------- */
function fitFont(g, text, max, size, weight, fam) { let f = size; do { g.font = `${weight} ${f}px ${fam}`; f -= 2; } while (g.measureText(text).width > max && f > 16); }
function drawLabel(g, w, h, it, n, total) {
  g.fillStyle = '#efebe2'; g.fillRect(0, 0, w, h);
  g.textBaseline = 'alphabetic'; g.textAlign = 'left'; spaced(g, 0);
  g.fillStyle = '#1c1a17'; fitFont(g, it.name.toUpperCase(), w - 170, 64, 600, HAND); g.fillText(it.name.toUpperCase(), 40, 96);
  g.fillStyle = '#5d574d'; fitFont(g, it.kind, w - 80, 30, 400, SANS); g.fillText(it.kind, 40, 150);
  g.textAlign = 'right'; g.fillStyle = '#9a9387'; g.font = `500 32px ${HAND}`; g.fillText(`${n}/${total}`, w - 36, 96);
}
function drawCollageLabel(g, w, h, wall) {
  g.fillStyle = '#efebe2'; g.fillRect(0, 0, w, h);
  g.textBaseline = 'alphabetic'; g.textAlign = 'left';
  g.fillStyle = '#1c1a17'; spaced(g, 2); g.font = `600 58px ${HAND}`; g.fillText('LOS PRIMEROS APUNTES', 44, 92);
  g.textAlign = 'right'; g.fillStyle = '#9a9387'; g.font = `500 36px ${HAND}`; g.fillText(String(COLLAGE.year), w - 40, 92);
  spaced(g, 0);
  const n = wall.items.length, names = wall.items.map(i => i.name);
  g.textAlign = 'left'; g.fillStyle = '#5d574d'; g.font = `500 30px ${SANS}`;
  g.fillText(`${n} ${n === 1 ? wall.one : wall.many} en apuntes.nunezsouto.com`, 44, 148);
  // nombres en líneas, cortando entre asignaturas; si no caben todos, «y N más»
  g.font = `400 27px ${SANS}`; g.fillStyle = '#6d665b';
  const max = Math.floor((h - 170) / 36), lines = [];
  let cur = '', used = 0;
  for (const nm of names) {
    const t = cur ? `${cur} · ${nm}` : nm;
    if (g.measureText(t).width > w - 88 && cur) { lines.push(cur); cur = nm; } else cur = t;
    if (lines.length === max) break;
    used++;
  }
  if (lines.length < max && cur) lines.push(cur);
  if (used < names.length) lines[lines.length - 1] += ` · y ${names.length - used} más`;
  lines.forEach((l, i) => g.fillText(l, 44, 194 + i * 36));
}
function drawSign(g, w, h, wall) {
  g.clearRect(0, 0, w, h);
  g.textBaseline = 'alphabetic'; g.textAlign = 'center';
  g.fillStyle = '#' + new THREE.Color(wall.col).lerp(new THREE.Color(0xffffff), .35).getHexString(); spaced(g, 14); g.font = `500 44px ${HAND}`; g.fillText(`SALA ${wall.roman}`, w / 2 + 7, 62);
  g.fillStyle = '#ece6da'; spaced(g, 30); g.font = `500 150px ${HAND}`; g.fillText(wall.name.toUpperCase(), w / 2 + 15, 232);
  g.fillStyle = wall.col; g.fillRect(w / 2 - 60, 266, 120, 5);
  spaced(g, 0);
}
function drawMissing(g, w, h, it, col) {
  const bg = g.createLinearGradient(0, 0, w, h); bg.addColorStop(0, '#15171b'); bg.addColorStop(1, '#22252b'); g.fillStyle = bg; g.fillRect(0, 0, w, h);
  g.fillStyle = col; g.fillRect(w / 2 - 50, h * .62, 100, 6);
  g.fillStyle = '#ece6da'; g.textAlign = 'center'; g.textBaseline = 'middle'; fitFont(g, it.name.toUpperCase(), w * .8, 96, 600, HAND); g.fillText(it.name.toUpperCase(), w / 2, h * .48);
}

async function loadImages(renderer, walls) {
  const fonts = document.fonts ? Promise.all(['600 60px Oswald', '500 40px Oswald', '400 30px Geist', '500 30px Geist'].map(f => document.fonts.load(f).catch(() => 0))) : 0;
  const loader = new THREE.TextureLoader(), A = renderer.capabilities.getMaxAnisotropy();
  const get = url => url ? Promise.race([loader.loadAsync(url).then(t => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = A; return t; }, () => null), new Promise(r => setTimeout(() => r(null), 6000))]) : null;
  const covers = Promise.all(walls.map(w => w.side === 'back' ? [] : Promise.all(w.items.map(i => get(i.cover)))));
  const tiles = Promise.all(COLLAGE.tiles.map(t => get(t.img)));
  const [, c, t] = await Promise.all([Promise.race([fonts, new Promise(r => setTimeout(r, 3000))]), covers, tiles]);
  return { covers: c, tiles: t };
}

export async function createGaleria(ctx, walls) {
  const { renderer, mobile } = ctx;
  const imgs = await loadImages(renderer, walls);
  const ANISO = renderer.capabilities.getMaxAnisotropy();
  const tex = (w, h, draw) => { const t = canvasTex(w, h, draw); t.anisotropy = ANISO; return t; };

  const bySide = Object.fromEntries(walls.map(w => [w.side, w]));
  const D = Math.max(6.4, bySide.left.items.length * GAP + 2.4, bySide.right.items.length * GAP + 2.4);   // la sala crece con los cuadros
  const EXT = 3;   // la sala sigue un poco por detrás de la entrada (para los planos en escorzo)

  /* cada pared: centro (a ras de suelo), normal hacia la sala, giro, «derecha» vista de frente y distancia máxima */
  const WALL = {
    left: { c: V(-RW / 2, 0, D / 2), n: V(1, 0, 0), ry: Math.PI / 2, r: V(0, 0, -1), maxD: RW - .45 },
    back: { c: V(0, 0, 0), n: V(0, 0, 1), ry: 0, r: V(1, 0, 0), maxD: D - .3 },
    right: { c: V(RW / 2, 0, D / 2), n: V(-1, 0, 0), ry: -Math.PI / 2, r: V(0, 0, 1), maxD: RW - .45 },
  };
  const at = (side, t, y, off = 0) => WALL[side].c.clone().addScaledVector(WALL[side].r, t).setY(y).addScaledVector(WALL[side].n, off);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x07080a);
  scene.environment = roomEnv(renderer); scene.environmentIntensity = .12;
  const camera = new THREE.PerspectiveCamera(50, 1, .03, 40);

  /* ---------- materiales ---------- */
  const L = D + EXT, zc = L / 2;
  const M = {
    floor: new THREE.MeshStandardMaterial({ ...tiled(concrete(.62), 2.5, 4), roughness: .4, envMapIntensity: .5 }),
    wall: new THREE.MeshStandardMaterial({ ...tiled(plaster('#57534d', 6), 3, 1.5), roughness: .95, envMapIntensity: .1 }),
    ceiling: new THREE.MeshStandardMaterial({ color: 0x141416, roughness: 1 }),
    frame: new THREE.MeshStandardMaterial({ color: 0x121212, roughness: .55, envMapIntensity: .6 }),
    mat: new THREE.MeshStandardMaterial({ color: 0xdcd7cc, roughness: .92, envMapIntensity: .1 }),
    track: new THREE.MeshStandardMaterial({ color: 0x0d0d0e, roughness: .5, metalness: .4, envMapIntensity: .5 }),
    bench: new THREE.MeshStandardMaterial({ ...tiled(wood('walnut'), 1, .5), roughness: .5, envMapIntensity: .4 }),
    steel: new THREE.MeshStandardMaterial({ color: 0x1b1c1e, metalness: .7, roughness: .35, envMapIntensity: .6 }),
    lens: new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 1.95, 1.6) }),
  };

  /* ---------- sala ---------- */
  const room = new THREE.Group(); scene.add(room);
  const wallMesh = {};
  {
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(RW, L), M.floor); floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0, zc); floor.receiveShadow = true; room.add(floor);
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(RW, L), M.ceiling); ceil.rotation.x = Math.PI / 2; ceil.position.set(0, CH, zc); room.add(ceil);
    for (const side of ['left', 'back', 'right']) {
      const w = WALL[side], len = side === 'back' ? RW : L;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(len, CH), M.wall); m.rotation.y = w.ry; m.receiveShadow = true;
      m.position.copy(side === 'back' ? w.c : V(w.c.x, 0, zc)).setY(CH / 2); scene.add(m); wallMesh[side] = m;   // fuera del grupo: sirve para el ratón
      const sk = box(len, .09, .014, M.frame, 0, 0, 0, room); sk.rotation.y = w.ry; sk.position.copy(m.position).setY(.045).addScaledVector(w.n, .007);   // zócalo
    }
    // carril perimetral en el techo, a 0,9 m de las paredes
    const o = .9;
    box(.05, .035, D - o, M.track, -RW / 2 + o, CH - .02, (D + o) / 2, room); box(.05, .035, D - o, M.track, RW / 2 - o, CH - .02, (D + o) / 2, room);
    box(RW - o * 2, .035, .05, M.track, 0, CH - .02, o, room);
    // banco en el centro
    const bz = D * .58;
    box(.42, .05, 1.6, M.bench, 0, .44, bz, room);
    for (const s of [-1, 1]) { box(.36, .42, .04, M.steel, 0, .21, bz + s * .68, room); box(.36, .02, .04, M.steel, 0, .01, bz + s * .68, room); }
  }

  /* ---------- cuadros, collage, cartelas y rótulos ---------- */
  const art = [];      // lo que se puede tocar: { mesh, stop, url? } (url: teselas del collage)
  const prints = [];   // materiales de las imágenes, con su brillo actual
  const redraw = [];   // texturas que se vuelven a imprimir cuando llegan las fuentes
  const cans = [];     // proyectores del carril: [posición, pared]
  function frame(side, t, ow, oh) {
    const g = new THREE.Group(); g.position.copy(at(side, t, FY)); g.rotation.y = WALL[side].ry; room.add(g);
    box(ow, oh, .02, M.frame, 0, 0, .01, g);
    box(ow, RAIL, .045, M.frame, 0, oh / 2 - RAIL / 2, .0225, g); box(ow, RAIL, .045, M.frame, 0, -oh / 2 + RAIL / 2, .0225, g);
    box(RAIL, oh - RAIL * 2, .045, M.frame, ow / 2 - RAIL / 2, 0, .0225, g); box(RAIL, oh - RAIL * 2, .045, M.frame, -ow / 2 + RAIL / 2, 0, .0225, g);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(ow - RAIL * 2, oh - RAIL * 2), M.mat); m.position.z = .021; m.receiveShadow = true; g.add(m);
    cans.push([at(side, t, CH - .1, .9), side, t]);
    return g;
  }
  function print(side, t, y, w, h, map) {   // imagen colgada: fuera del grupo que se une, para el ratón y el brillo
    const mat = new THREE.MeshBasicMaterial({ map, color: new THREE.Color(.8, .8, .8) });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    m.position.copy(at(side, t, FY + y, .024)); m.rotation.y = WALL[side].ry; scene.add(m);
    const p = { mat, k: .8 }; prints.push(p); return { mesh: m, p };
  }
  function label(g, ow, oh, w, h, pw, ph, draw) {
    const t = tex(pw, ph, draw); redraw.push([t, draw]);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, roughness: .85, envMapIntensity: .1 }));
    m.position.set(ow / 2 - w / 2, -oh / 2 - h / 2 - .035, .004); m.receiveShadow = true; g.add(m);
  }
  const stops = [{ type: 'entry' }];
  const OW = IW + MAT * 2 + RAIL * 2, OH = IH + MAT * 2 + RAIL * 2;
  walls.forEach((wall, wi) => {
    const side = wall.side;
    {   // rótulo de sala, pintado en la pared
      const draw = (g, w, h) => drawSign(g, w, h, wall), t = tex(1600, 300, draw); redraw.push([t, draw]);
      const m = new THREE.Mesh(new THREE.PlaneGeometry(1.6, .3), new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: .7, envMapIntensity: .1, depthWrite: false }));
      m.position.copy(at(side, 0, SIGN_Y, .003)); m.rotation.y = WALL[side].ry; scene.add(m);
    }
    if (side === 'back') {
      // collage fijo: los primeros apuntes en un solo marco; cada uno lleva a su web
      const cw = TW * 2 + TG, chh = TH * 2 + TG, ow = cw + MAT * 2 + RAIL * 2, oh = chh + MAT * 2 + RAIL * 2;
      const g = frame(side, 0, ow, oh);
      const s = { type: 'collage', wall: wi, side, t: 0, fw: ow + .04, oh: oh + .06, prints: [] };
      COLLAGE.tiles.forEach((tile, i) => {
        const map = imgs.tiles[i] || tex(960, 720, (c, w, h) => drawMissing(c, w, h, tile, wall.col));
        const { mesh, p } = print(side, (i % 2 ? 1 : -1) * (TW + TG) / 2, (i < 2 ? 1 : -1) * (TH + TG) / 2, TW, TH, map);
        s.prints.push(p); art.push({ mesh, url: tile.url, stop: s });
      });
      label(g, ow, oh, .5, .17, 1200, 408, (c, w, h) => drawCollageLabel(c, w, h, wall));
      stops.push(s);
      return;
    }
    const n = wall.items.length, ts = wall.items.map((_, i) => (i - (n - 1) / 2) * GAP);
    let wallStop = null;
    if (n !== 1) { wallStop = { type: 'wall', wall: wi, side, t: 0, span: Math.max(1.6, n * GAP), prints: [] }; stops.push(wallStop); }
    wall.items.forEach((it, i) => {
      const g = frame(side, ts[i], OW, OH);
      const map = imgs.covers[wi][i] || tex(960, 720, (c, w, h) => drawMissing(c, w, h, it, wall.col));
      const s = { type: 'item', wall: wi, item: i, side, t: ts[i], fw: OW + .08, oh: OH };
      const { mesh, p } = print(side, ts[i], 0, IW, IH, map); s.prints = [p];
      if (wallStop) wallStop.prints.push(p);
      art.push({ mesh, stop: s });
      label(g, OW, OH, .32, .1, 768, 240, (c, w, h) => drawLabel(c, w, h, it, i + 1, n));
      stops.push(s);
    });
  });
  if (document.fonts) document.fonts.ready.then(() => redraw.forEach(([t, draw]) => { const c = t.userData.c; draw(t.userData.g, c.width, c.height); t.needsUpdate = true; }));
  // un proyector del carril sobre cada cuadro, apuntando a él
  cans.forEach(([p, side, t]) => {
    const aimAt = at(side, t, FY), dir = aimAt.clone().sub(p).normalize();
    const can = new THREE.Mesh(new THREE.CylinderGeometry(.035, .045, .14, 20), M.track); can.position.copy(p);
    can.quaternion.setFromUnitVectors(V(0, -1, 0), dir); room.add(can);
    const lens = new THREE.Mesh(new THREE.CircleGeometry(.036, 20), M.lens); lens.position.copy(p).addScaledVector(dir, .071); lens.lookAt(aimAt); scene.add(lens);
  });

  /* ---------- luces ---------- */
  // un bañador cálido por pared (con un toque de su color), un foco que sigue al cuadro elegido y un relleno suave
  const wash = walls.map(wall => {
    const w = WALL[wall.side], len = wall.side === 'back' ? RW - .6 : D - .8;
    const col = new THREE.Color(0xffe8d0).lerp(new THREE.Color(wall.col), .12);
    const l = rectLight(col, 2.2, len, .2); l.position.copy(w.c).setY(CH - .03).addScaledVector(w.n, .75); l.lookAt(w.c.clone().setY(FY - .25)); scene.add(l);
    return l;
  });
  const spot = new THREE.SpotLight(0xfff2e2, 0, 0, .42, .6, 2);
  spot.castShadow = true; spot.shadow.mapSize.set(mobile ? 1024 : 2048, mobile ? 1024 : 2048); spot.shadow.bias = -.0003; spot.shadow.normalBias = .004;
  spot.shadow.camera.near = .3; spot.shadow.camera.far = 5;
  scene.add(spot, spot.target);
  scene.add(new THREE.HemisphereLight(0xd8dde6, 0x1d1a16, .22));

  mergeStatic(room);

  /* ---------- cámara ---------- */
  let W = 1, H = 1, cur = 0, ins = { r: 0, b: 0 };
  const pose = { p: V(), l: V(), fov: 50 }, from = { p: V(), l: V(), fov: 50 }, to = { p: V(), l: V(), fov: 50 };
  let k = 1, dur = 1.4;
  const copy = (a, b) => { a.p.copy(b.p); a.l.copy(b.l); a.fov = b.fov; return a; };
  const narrow = () => W < 760 || W / H < 1;
  const TOP = 60;   // barra de arriba (nombre y «volver»)
  // desde P, ángulo vertical necesario para ver a la vez A y B mirando a su bisectriz
  function aim(P, A, B, asp, out) {
    const a = A.clone().sub(P).setY(0).normalize(), b = B.clone().sub(P).setY(0).normalize();
    const half = Math.acos(clamp(a.dot(b), -1, 1)) / 2 + .05, mid = a.add(b).normalize();
    out.p.copy(P); out.l.copy(P).addScaledVector(mid, 4).setY(FY + .05);
    out.fov = 2 * Math.atan(Math.tan(half) / asp) * 180 / Math.PI; return out;
  }
  // de frente a un cuadro, centrado en el hueco que dejan libre la ficha y las barras. Si el rótulo de la sala
  // fuera a asomar cortado por arriba, el encuadre lo incluye entero.
  const SIGN = { b: SIGN_Y - .16, t: SIGN_Y + .17, w: .85 };
  function fit(s, bot, top, out) {
    const asp = W / H, w = WALL[s.side], nw = narrow(), fov = nw ? 46 : 34, tn = Math.tan(fov / 2 * Math.PI / 180);
    const navs = document.body.classList.contains('pj-has-sub') ? 120 : 72;
    const x1 = nw ? 1 : clamp((W - ins.r) / W, .45, 1), y0 = TOP / H, y1 = nw ? clamp((H - ins.b) / H, y0 + .3, 1) : (H - navs) / H;
    const bh = top - bot, visH = Math.max(bh / ((y1 - y0) * .92), s.fw / (x1 * (nw ? .96 : .82)) / asp), visW = visH * asp;
    const sx = (.5 - x1 / 2) * visW, camY = (bot + top) / 2 - (.5 - (y0 + y1) / 2) * visH;
    let d = visH / 2 / tn, f = fov;
    if (d > w.maxD) { d = w.maxD; f = 2 * Math.atan(visH / 2 / d) * 180 / Math.PI; }
    const c = at(s.side, s.t, camY).addScaledVector(w.r, sx);
    out.p.copy(c).addScaledVector(w.n, d); out.l.copy(c); out.fov = f;
    const cut = camY + visH / 2 > SIGN.b && Math.abs(s.t + sx) - visW / 2 < SIGN.w;   // ¿se vería el rótulo?
    return cut;
  }
  function facing(s, out) {
    const bot = FY - s.oh / 2 - .2, top = FY + s.oh / 2 + .03;
    if (s.type === 'collage' || fit(s, bot, top, out)) fit(s, bot, SIGN.t, out);
    return out;
  }
  function shotFor(i, out) {
    const s = stops[i], asp = W / H, nw = narrow();
    if (s.type === 'entry') { out.p.set(0, 1.6, D - .2); out.l.set(0, nw ? FY - .1 : FY + .12, 0); out.fov = nw ? 60 : 50; return out; }
    if (s.type === 'wall') {
      // la pared entera: de frente si cabe; si no, en escorzo desde el lado de la entrada
      const w = WALL[s.side], A = at(s.side, -s.span / 2, FY), B = at(s.side, s.span / 2, FY), lim = nw ? 70 : 58;
      const entr = s.side === 'left' ? -1 : 1;   // hacia dónde queda la entrada a lo largo de esta pared
      const cands = [at(s.side, 0, 1.6, w.maxD), ...[1, 2.2, 3.6].map(v => at(s.side, entr * (s.span / 2 + v), 1.6, w.maxD * .92))];
      for (const P of cands) { aim(P, A, B, asp, out); if (out.fov <= lim) break; }
      out.fov = clamp(out.fov, 40, 74); return out;
    }
    return facing(s, out);
  }
  function go(i, instant = false) {
    i = clamp(i, 0, stops.length - 1); const changed = i !== cur; cur = i;
    copy(from, pose); shotFor(i, to);
    if (instant) { copy(pose, to); k = 1; }
    else { const dist = from.p.distanceTo(to.p) + from.l.distanceTo(to.l) * .3; dur = clamp(.8 + dist * .16, .9, 1.8); k = 0; }
    if (changed && api.onSection) api.onSection(i);
  }
  // parada «de arriba»: de un cuadro a su pared (si la tiene) y de ahí a la entrada
  const parent = i => { const s = stops[i]; if (s.type !== 'item') return 0; const w = stops.findIndex(x => x.type === 'wall' && x.wall === s.wall); return w > 0 ? w : 0; };
  const firstOf = wi => stops.findIndex(s => s.wall === wi);

  /* ---------- entrada ---------- */
  let wheelAcc = 0, lockUntil = 0, lastWheel = 0, lastAbs = 0, consumed = false, down = null, hovWall = -1;
  function step(dir) { const n = clamp(cur + dir, 0, stops.length - 1); if (n !== cur) { go(n); lockUntil = performance.now() + 650; } }
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  function hitAt(e) {
    const r = renderer.domElement.getBoundingClientRect();
    ndc.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); ray.setFromCamera(ndc, camera);
    const h = ray.intersectObjects([...art.map(a => a.mesh), ...Object.values(wallMesh)], false)[0]; if (!h) return null;
    const a = art.find(x => x.mesh === h.object); if (a) return { ...a, wall: a.stop.wall };
    const side = Object.keys(wallMesh).find(s => wallMesh[s] === h.object);
    return side === 'back' || h.point.z < D ? { wall: walls.findIndex(w => w.side === side) } : null;
  }
  // a qué parada lleva tocar algo: -2 abre la tesela del collage, -1 nada
  function target(h) {
    if (!h) return -1;
    if (h.url && stops[cur] === h.stop) return -2;
    if (h.stop) return stops.indexOf(h.stop);
    return cur === 0 || stops[cur].wall !== h.wall ? firstOf(h.wall) : -1;
  }

  const spotAt = V(0, FY, 0), spotFrom = V(0, CH - .1, 1.1); let moving = 3;
  const api = {
    scene, camera, stops, parent, firstOf,
    look: { exposure: 1.06, bloom: .04, thr: [1.6, .8], vig: .24, grain: .008, lift: 1, tint: [1, 1, 1], ao: [0, 0], aoMix: 0, dof: [0, 2, 0], edge: 0, fx: [0, 0], soft: 0, sharp: .35 },
    staticShadows: true,
    shadowsDirty: f => moving > 0 && f % 2 === 0,   // el foco se desplaza: sombras cada 2 fotogramas mientras se mueve
    get section() { return cur; }, get count() { return stops.length; }, go: i => go(i), step, onSection: null,
    // la ficha HTML dice cuánto tapa (a la derecha o abajo) para encuadrar el cuadro en el hueco libre
    setInsets(o) {
      ins = o; shotFor(cur, to);
      if (k >= 1) { copy(from, pose); k = 0; dur = .5; }
    },
    resize(w, h) { W = w; H = h; shotFor(cur, to); if (k >= 1) copy(pose, to); },
    update(dt) {
      if (k < 1) {
        k = Math.min(1, k + dt / dur); const e = ease(k);
        pose.p.lerpVectors(from.p, to.p, e); pose.l.lerpVectors(from.l, to.l, e); pose.fov = from.fov + (to.fov - from.fov) * e;
      }
      camera.position.copy(pose.p); camera.fov = pose.fov; camera.updateProjectionMatrix(); camera.lookAt(pose.l);
      const s = stops[cur], focusWall = s.type === 'entry' ? hovWall : s.wall;
      // imágenes a su color real las que se miran y algo atenuadas las demás (nunca por encima de 1: no se queman)
      const lit = new Set(s.prints || []);
      prints.forEach(p => { p.k = damp(p.k, s.type === 'entry' || lit.has(p) ? 1 : .72, 4, dt); p.mat.color.setScalar(p.k); });
      wash.forEach((l, i) => { l.intensity = damp(l.intensity, focusWall < 0 ? 2.2 : i === focusWall ? 2.8 : 1.1, 3, dt); });
      const on = s.type === 'item' || s.type === 'collage';
      if (on) { spotAt.copy(at(s.side, s.t, FY)); spotFrom.copy(at(s.side, s.t, CH - .1, 1.1)); }
      const before = spot.position.clone(), a = 1 - Math.exp(-3.5 * dt);
      spot.position.lerp(spotFrom, a); spot.target.position.lerp(spotAt, a); spot.target.updateMatrixWorld();
      moving = spot.position.distanceToSquared(before) > 1e-8 ? 3 : Math.max(0, moving - 1);
      spot.intensity = damp(spot.intensity, on ? 6 : 0, 3, dt);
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
        if (!down && e.pointerType === 'mouse' && e.target === renderer.domElement) {
          const h = k >= 1 ? hitAt(e) : null, t = target(h);
          hovWall = cur === 0 && h ? h.wall : -1;
          renderer.domElement.style.cursor = t === -2 || (t >= 0 && t !== cur) ? 'pointer' : '';
        }
        return;
      }
      if (type === 'up' && down) {
        const dx = e.clientX - down.x, dy = e.clientY - down.y; down = null;
        if (Math.max(Math.abs(dx), Math.abs(dy)) > 45) { step((Math.abs(dx) > Math.abs(dy) ? dx : dy) < 0 ? 1 : -1); return; }
        if (Math.hypot(dx, dy) < 8 && k >= 1) {
          const h = hitAt(e), t = target(h);
          if (t === -2) window.open(h.url, '_blank', 'noopener'); else if (t >= 0 && t !== cur) go(t);
        }
      }
    },
    enter() { go(0, true); spot.position.copy(spotFrom); spot.target.position.copy(spotAt); spot.intensity = 0; },
    leave() { renderer.domElement.style.cursor = ''; hovWall = -1; },
    lowQuality() { spot.shadow.mapSize.set(1024, 1024); if (spot.shadow.map) { spot.shadow.map.dispose(); spot.shadow.map = null; } },
  };
  return api;
}
