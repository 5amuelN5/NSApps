// Proyectos: una sala de museo de tres paredes, inspirada en las galerías del Prado: paredes azul grisáceo, cornisa clara,
// bóveda de cañón con casetones y un lucernario a lo largo, marcos dorados y suelo de piedra clara.
//   izquierda → Juegos (un cuadro por juego) · fondo → la Mona Lisa (porque esto es un museo)
//   derecha → Herramientas (un cuadro por herramienta). Sobre cada pared, su rótulo de sala. En las esquinas del fondo, dos plantas.
// Paradas del recorrido: entrada, cada pared y cada cuadro. La cámara va de una a otra; un foco sigue al cuadro elegido.
// Los cuadros no son enlaces: tocarlos no hace nada. A cada proyecto se entra con los botones de su ficha.
// Las portadas se ven con su color tal cual (sin luz que las queme): solo se atenúan un poco cuando no se miran.
import * as THREE from 'three';
import { canvasTex, ease, clamp, damp } from '../../core/util.js';
import { concrete, plaster, wood, tiled, box, roomEnv } from '../../core/real.js';
import { rectLight } from '../../core/arealight.js';
import { mergeStatic } from '../../core/merge.js';
import MONA from '../../assets/mona-lisa.webp';

const V = (x, y, z) => new THREE.Vector3(x, y, z);

/* medidas (metros) */
const CH = 2.7;                  // techo bajo: los cuadros se ven grandes y cerca
const RW = 5.2;                  // ancho de la sala (pared del fondo)
const GAP = 1.45;                // distancia entre cuadros
const FY = 1.52;                 // centro de los cuadros
const IW = 1, IH = .75;          // portada 4:3
const MAT = .08, RAIL = .035;    // paspartú y moldura
const MW = .64, MH = .64 * 763 / 512;   // la Mona Lisa (vertical, con su proporción)
const SIGN_Y = 2.46;             // rótulo de sala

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
function drawMonaLabel(g, w, h) {
  g.fillStyle = '#efebe2'; g.fillRect(0, 0, w, h);
  g.textBaseline = 'alphabetic'; g.textAlign = 'left'; spaced(g, 2);
  g.fillStyle = '#1c1a17'; g.font = `600 64px ${HAND}`; g.fillText('MONA LISA', 44, 100); spaced(g, 0);
  g.textAlign = 'right'; g.fillStyle = '#9a9387'; g.font = `500 34px ${HAND}`; g.fillText('C. 1503–1519', w - 40, 100);
  g.textAlign = 'left'; g.fillStyle = '#5d574d'; g.font = `400 30px ${SANS}`; g.fillText('Leonardo da Vinci · Óleo sobre tabla (reproducción)', 44, 160);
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
  const load = url => loader.loadAsync(url).then(t => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = A; return t; });
  // si la carátula en WebP no está, se prueba con el JPG de siempre
  const get = url => url ? Promise.race([load(url).catch(() => /\.webp/.test(url) ? load(url.replace(/\.webp/, '.jpg')) : null).catch(() => null), new Promise(r => setTimeout(() => r(null), 6000))]) : null;
  const covers = Promise.all(walls.map(w => w.side === 'back' ? [] : Promise.all(w.items.map(i => get(i.cover)))));
  const [, c, mona] = await Promise.all([Promise.race([fonts, new Promise(r => setTimeout(r, 3000))]), covers, get(MONA)]);
  return { covers: c, mona };
}

/* suelo de losas de piedra clara, con vetas suaves y juntas finas */
function stoneFloor(w, l) {
  const t = canvasTex(1024, 1024, (g, W, H) => {
    let k = 7; const r = () => ((k = (k * 9301 + 49297) % 233280) / 233280), n = 4;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const v = 214 + r() * 18 | 0; g.fillStyle = `rgb(${v},${v - 3},${v - 9})`; g.fillRect(i * W / n, j * H / n, W / n, H / n);
      g.strokeStyle = 'rgba(120,112,100,.18)'; g.lineWidth = 2;
      for (let q = 0; q < 3; q++) { g.beginPath(); let x = i * W / n + r() * W / n, y = j * H / n; g.moveTo(x, y); for (let s = 0; s < 6; s++) { x += (r() - .5) * 70; y += H / n / 6; g.lineTo(x, y); } g.stroke(); }
    }
    g.strokeStyle = 'rgba(70,64,56,.55)'; g.lineWidth = 3; for (let i = 0; i <= n; i++) { g.beginPath(); g.moveTo(i * W / n, 0); g.lineTo(i * W / n, H); g.stroke(); g.beginPath(); g.moveTo(0, i * H / n); g.lineTo(W, i * H / n); g.stroke(); }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(w / 2.4, l / 2.4); return t;
}
/* casetones de la bóveda: hundidos en tres escalones, con filete dorado (nv: cuántos caben a lo largo) */
function coffers(nv) {
  const t = canvasTex(1024, 1024, (g, W, H) => {
    g.fillStyle = '#efe9de'; g.fillRect(0, 0, W, H);
    const step = (m, top, bot, fill) => {   // un escalón: luz arriba e izquierda, sombra abajo y derecha
      const x = m, y = m, w = W - m * 2, h = H - m * 2, b = 22;
      g.fillStyle = fill; g.fillRect(x, y, w, h);
      g.fillStyle = top; g.beginPath(); g.moveTo(x, y); g.lineTo(x + w, y); g.lineTo(x + w - b, y + b); g.lineTo(x + b, y + b); g.lineTo(x + b, y + h - b); g.lineTo(x, y + h); g.fill();
      g.fillStyle = bot; g.beginPath(); g.moveTo(x + w, y + h); g.lineTo(x, y + h); g.lineTo(x + b, y + h - b); g.lineTo(x + w - b, y + h - b); g.lineTo(x + w - b, y + b); g.lineTo(x + w, y); g.fill();
    };
    step(70, '#f8f4ec', '#c9bfad', '#e6dfd2');
    step(150, '#f5f0e6', '#c2b7a3', '#dfd7c8');
    step(230, '#f1ebe0', '#b9ad98', '#d8cfbe');
    // fondo del casetón: un poco más oscuro hacia los bordes
    const gr = g.createRadialGradient(W / 2, H / 2, 40, W / 2, H / 2, 300); gr.addColorStop(0, '#e2dacb'); gr.addColorStop(1, '#cbc0ad'); g.fillStyle = gr; g.fillRect(252, 252, W - 504, H - 504);
    g.strokeStyle = '#b8954d'; g.lineWidth = 6; g.strokeRect(150, 150, W - 300, H - 300);   // filete dorado
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(12, nv); t.anisotropy = 8; return t;
}
/* lucernario: cristal claro con su retícula */
function skylight(l) {
  const t = canvasTex(256, 256, (g, W, H) => {
    const gr = g.createLinearGradient(0, 0, W, 0); gr.addColorStop(0, '#dfe7ef'); gr.addColorStop(.5, '#ffffff'); gr.addColorStop(1, '#dfe7ef'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.strokeStyle = '#9aa3ad'; g.lineWidth = 6; g.strokeRect(0, 0, W, H); g.lineWidth = 3; [1, 2, 3].forEach(i => { g.beginPath(); g.moveTo(i * W / 4, 0); g.lineTo(i * W / 4, H); g.stroke(); });
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1, l / .8); return t;
}

/* escultura sobre peana de mármol */
function sculpture(kind, x, z, base) {   // base: material de la peana (el mismo nogal que el banco)
  const g = new THREE.Group(); g.position.set(x, 0, z);
  const ph = kind === 'bird' ? .86 : 1.02;   // alto de la peana
  const add = (geo, m, y) => { const o = new THREE.Mesh(geo, m); o.position.y = y; o.castShadow = o.receiveShadow = true; g.add(o); return o; };
  add(new THREE.BoxGeometry(.5, .06, .5), base, .03);
  add(new THREE.BoxGeometry(.4, ph - .12, .4), base, .06 + (ph - .12) / 2);
  add(new THREE.BoxGeometry(.48, .06, .48), base, ph - .03);
  if (kind === 'bird') {
    // como «Pájaro en el espacio»: una pluma de bronce pulido, alta y estrecha
    const prof = [[0, 0], [.045, 0], [.05, .02], [.022, .05], [.018, .1], [.028, .22], [.05, .45], [.062, .62], [.058, .74], [.04, .88], [.018, .98], [0, 1.03]].map(([r, y]) => new THREE.Vector2(r, y));
    const bronze = new THREE.MeshStandardMaterial({ color: 0xc8a062, metalness: 1, roughness: .18, envMapIntensity: 1.5 });
    const b = add(new THREE.LatheGeometry(prof, 48), bronze, ph); b.rotation.z = .1; b.scale.set(1, 1, .72);
  } else {
    const k = add(new THREE.TorusKnotGeometry(.16, .05, 220, 28, 2, 3), new THREE.MeshStandardMaterial({ color: 0xf3efe8, roughness: .32, envMapIntensity: .7 }), ph + .23);
    k.rotation.set(.4, .6, 0);
  }
  return g;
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
  const VY_TOP = () => CH + .22 + RW / 2;
  const at = (side, t, y, off = 0) => WALL[side].c.clone().addScaledVector(WALL[side].r, t).setY(y).addScaledVector(WALL[side].n, off);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x07080a);
  scene.environment = roomEnv(renderer); scene.environmentIntensity = .38;
  const camera = new THREE.PerspectiveCamera(50, 1, .03, 40);

  /* ---------- materiales ---------- */
  const L = D + EXT, zc = L / 2;
  // la bóveda va por tramos iguales: dos casetones por tramo y un arco en cada junta (los arcos nunca cortan un casetón)
  const NV = Math.max(2, Math.round((L - RW / 2) / 2.2) * 2), BAY = (L - RW / 2) / NV * 2;
  const M = {
    floor: new THREE.MeshStandardMaterial({ map: stoneFloor(RW, L), roughness: .32, envMapIntensity: .7 }),
    wall: new THREE.MeshStandardMaterial({ ...tiled(plaster('#5b6c84', 6), 3, 1.5), roughness: .95, envMapIntensity: .15 }),
    cornice: new THREE.MeshStandardMaterial({ color: 0xece6da, roughness: .8, envMapIntensity: .3 }),
    vault: new THREE.MeshStandardMaterial({ map: coffers(NV), roughness: .9, envMapIntensity: .3, side: THREE.BackSide }),
    skirt: new THREE.MeshStandardMaterial({ color: 0xd9d3c7, roughness: .4, envMapIntensity: .5 }),
    frame: new THREE.MeshStandardMaterial({ color: 0xc19a4b, metalness: .85, roughness: .32, envMapIntensity: 1 }),
    brass: new THREE.MeshStandardMaterial({ color: 0xb89155, metalness: 1, roughness: .28, envMapIntensity: 1.2 }),
    glow: new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 2.1, 1.6), side: THREE.DoubleSide }),
    mat: new THREE.MeshStandardMaterial({ color: 0xdcd7cc, roughness: .92, envMapIntensity: .1 }),
    track: new THREE.MeshStandardMaterial({ color: 0x0d0d0e, roughness: .5, metalness: .4, envMapIntensity: .5 }),
    bench: new THREE.MeshStandardMaterial({ ...tiled(wood('walnut'), 1, .5), roughness: .5, envMapIntensity: .4 }),
    steel: new THREE.MeshStandardMaterial({ color: 0x1b1c1e, metalness: .7, roughness: .35, envMapIntensity: .6 }),
    lens: new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 1.95, 1.6) }),
  };

  /* ---------- sala ---------- */
  const room = new THREE.Group(); scene.add(room);
  {
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(RW, L), M.floor); floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0, zc); floor.receiveShadow = true; room.add(floor);
    for (const side of ['left', 'back', 'right']) {
      const w = WALL[side], len = side === 'back' ? RW : L;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(len, CH), M.wall); m.rotation.y = w.ry; m.receiveShadow = true;
      m.position.copy(side === 'back' ? w.c : V(w.c.x, 0, zc)).setY(CH / 2); room.add(m);
      const sk = box(len, .14, .02, M.skirt, 0, 0, 0, room); sk.rotation.y = w.ry; sk.position.copy(m.position).setY(.07).addScaledVector(w.n, .01);   // zócalo de piedra
      // cornisa clara en lo alto: tres molduras escalonadas
      [[.1, .03, CH + .05], [.06, .07, CH + .13], [.05, .12, CH + .19]].forEach(([h, d, y]) => { const c = box(len, h, d, M.cornice, 0, 0, 0, room); c.rotation.y = w.ry; c.position.copy(m.position).setY(y).addScaledVector(w.n, d / 2); });
    }
    // bóveda de cañón con casetones, sobre la cornisa, y el tímpano del fondo
    const VR = RW / 2, VY = CH + .22;
    const vault = new THREE.Mesh(new THREE.CylinderGeometry(VR, VR, L - VR, 72, 1, true, Math.PI / 2, Math.PI), M.vault);
    vault.rotation.x = Math.PI / 2; vault.position.set(0, VY, (VR + L) / 2); room.add(vault);
    // sobre la pared del fondo el techo no acaba en vertical: se curva hacia quien mira (bóveda de rincón, como una buhardilla)
    {
      const NX = 64, NZ = 40, pos = [], uv = [], idx = [];
      for (let j = 0; j <= NZ; j++) for (let i = 0; i <= NX; i++) {
        const x = -VR + 2 * VR * i / NX, z = VR * j / NZ, y = VY + Math.min(Math.sqrt(Math.max(0, VR * VR - x * x)), Math.sqrt(Math.max(0, VR * VR - (VR - z) * (VR - z))));
        pos.push(x, y, z); uv.push((Math.asin(clamp(x / VR, -1, 1)) + Math.PI / 2) / Math.PI, VR * Math.acos(clamp((VR - z) / VR, -1, 1)) / (L - VR));   // a lo largo, medido sobre la curva
      }
      for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) { const a = j * (NX + 1) + i, b = a + NX + 1; idx.push(a, a + 1, b, a + 1, b + 1, b); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
      const endM = M.vault.clone(); endM.side = THREE.DoubleSide; room.add(new THREE.Mesh(g, endM));
      // nervios en las aristas donde se encuentran las dos bóvedas
      [-1, 1].forEach(sx => {
        const pts = []; for (let k = 0; k <= 32; k++) { const z = VR * k / 32, x = sx * (VR - z) * .995; pts.push(V(x, VY + Math.sqrt(Math.max(0, VR * VR - x * x)) - .01, z)); }
        room.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, .04, 8), M.cornice));
      });
    }
    const lunW = new THREE.Mesh(new THREE.PlaneGeometry(RW, VY - CH), M.cornice); lunW.position.set(0, CH + (VY - CH) / 2, .002); room.add(lunW);
    // arcos fajones que cortan la bóveda cada pocos metros
    for (let z = VR; z < L - .3; z += BAY) { const a = new THREE.Mesh(new THREE.TorusGeometry(VR - .02, .05, 10, 64, Math.PI), M.cornice); a.position.set(0, VY, z); room.add(a); }
    // lucernario a lo largo de la clave
    const sky = new THREE.Mesh(new THREE.PlaneGeometry(1.1, L - VR - .3), new THREE.MeshBasicMaterial({ map: skylight(L - VR), color: new THREE.Color(1.6, 1.6, 1.6) }));
    sky.rotation.x = Math.PI / 2; sky.position.set(0, VY + VR - .04, (VR + .3 + L) / 2); room.add(sky);
    // banco en el centro
    const bz = D * .58;
    box(.42, .05, 1.6, M.bench, 0, .44, bz, room);
    for (const s of [-1, 1]) { box(.36, .42, .04, M.steel, 0, .21, bz + s * .68, room); box(.36, .02, .04, M.steel, 0, .01, bz + s * .68, room); }
  }
  // dos esculturas sobre peana en las esquinas del fondo: un «pájaro» de bronce pulido y un nudo de mármol
  scene.add(sculpture('bird', -RW / 2 + .62, .62, M.bench), sculpture('knot', RW / 2 - .62, .62, M.bench));

  /* ---------- cuadros, cartelas y rótulos ---------- */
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
    // lamparita de cuadro: brazo de latón y una pantalla alargada que se ilumina por debajo
    const lw = Math.min(.62, ow * .55), ly = oh / 2 + .05;
    box(.07, .05, .012, M.brass, 0, ly, .006, g);
    [-1, 1].forEach(sx => { const arm = new THREE.Mesh(new THREE.CylinderGeometry(.006, .006, .16, 8), M.brass); arm.rotation.x = Math.PI / 2 - .5; arm.position.set(sx * .025, ly + .03, .07); g.add(arm); });
    const shade = new THREE.Mesh(new THREE.CylinderGeometry(.028, .028, lw, 24), M.brass); shade.rotation.z = Math.PI / 2; shade.position.set(0, ly + .062, .14); g.add(shade);
    const glow = new THREE.Mesh(new THREE.PlaneGeometry(lw * .96, .022), M.glow); glow.rotation.x = Math.PI / 2; glow.position.set(0, ly + .033, .14); g.add(glow);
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
      // la Mona Lisa, sola en su pared
      const ow = MW + MAT * 2 + RAIL * 2, oh = MH + MAT * 2 + RAIL * 2;
      const g = frame(side, 0, ow, oh);
      const s = { type: 'mona', wall: wi, side, t: 0, fw: ow + .3, ow, oh: oh + .06 };
      const { p } = print(side, 0, 0, MW, MH, imgs.mona || tex(512, 763, (c, w, h) => drawMissing(c, w, h, { name: 'Mona Lisa' }, wall.col))); s.prints = [p];
      label(g, ow, oh, .42, .12, 1100, 300, (c, w, h) => drawMonaLabel(c, w, h));
      stops.push(s);
      return;
    }
    const n = wall.items.length, ts = wall.items.map((_, i) => (i - (n - 1) / 2) * GAP);
    let wallStop = null;
    if (n !== 1) { wallStop = { type: 'wall', wall: wi, side, t: 0, span: Math.max(1.6, n * GAP), prints: [] }; stops.push(wallStop); }
    wall.items.forEach((it, i) => {
      const g = frame(side, ts[i], OW, OH);
      const map = imgs.covers[wi][i] || tex(960, 720, (c, w, h) => drawMissing(c, w, h, it, wall.col));
      const s = { type: 'item', wall: wi, item: i, side, t: ts[i], fw: OW + .02, ow: OW, oh: OH };
      const { p } = print(side, ts[i], 0, IW, IH, map); s.prints = [p];
      if (wallStop) wallStop.prints.push(p);
      label(g, OW, OH, .32, .1, 768, 240, (c, w, h) => drawLabel(c, w, h, it, i + 1, n));
      stops.push(s);
    });
  });
  if (document.fonts) document.fonts.ready.then(() => redraw.forEach(([t, draw]) => { const c = t.userData.c; draw(t.userData.g, c.width, c.height); t.needsUpdate = true; }));
  /* ---------- luces ---------- */
  // un bañador cálido por pared (con un toque de su color), un foco que sigue al cuadro elegido y un relleno suave
  const wash = walls.map(wall => {
    const w = WALL[wall.side], len = wall.side === 'back' ? RW - .6 : D - .8;
    const col = new THREE.Color(0xffe8d0).lerp(new THREE.Color(wall.col), .12);
    const l = rectLight(col, 3, len, .2); l.position.copy(w.c).setY(CH - .03).addScaledVector(w.n, .75); l.lookAt(w.c.clone().setY(FY - .25)); scene.add(l);
    return l;
  });
  const spot = new THREE.SpotLight(0xfff2e2, 0, 0, .42, .6, 2);
  spot.castShadow = true; spot.shadow.mapSize.set(mobile ? 1024 : 2048, mobile ? 1024 : 2048); spot.shadow.bias = -.0003; spot.shadow.normalBias = .004;
  spot.shadow.camera.near = .3; spot.shadow.camera.far = 5;
  scene.add(spot, spot.target);
  scene.add(new THREE.HemisphereLight(0xeef1f6, 0x3a3530, 1.05));
  // la luz del lucernario cae a lo largo de la galería
  { const l = rectLight(0xf4f6fa, 3.4, 1.1, L - RW / 2); l.position.set(0, VY_TOP() - .06, (RW / 2 + L) / 2); l.up.set(0, 0, 1); l.lookAt(0, 0, zc + .001); scene.add(l); }

  mergeStatic(room);

  /* ---------- cámara ---------- */
  let W = 1, H = 1, cur = 0, ins = { r: 0, b: 0 };
  const pose = { p: V(), l: V(), fov: 50 }, from = { p: V(), l: V(), fov: 50 }, to = { p: V(), l: V(), fov: 50 };
  let k = 1, dur = 1.4, camMoving = false;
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
    const navs = document.body.classList.contains('pj-has-sub') ? 150 : 100;   // menús de abajo y, encima, «Desliza para seguir la visita»
    const y0 = TOP / H, y1 = ins.b > 0 ? clamp((H - ins.b) / H, y0 + .3, 1) : (H - navs) / H;
    // el cuadro va justo en el centro de la pantalla y tan grande como deje la ficha de la derecha (sin taparse)
    // el cuadro, justo en el centro de la pantalla y tan grande como deje la ficha de la derecha sin taparlo
    const half = nw ? .48 : clamp((W / 2 - ins.r - 14) / W, .18, .48);
    const bh = top - bot, visH = Math.max(bh / ((y1 - y0) * .99), s.fw / (half * 2) / asp), visW = visH * asp;
    const sx = 0, camY = (bot + top) / 2 - (.5 - (y0 + y1) / 2) * visH;
    let d = visH / 2 / tn, f = fov;
    if (d > w.maxD) { d = w.maxD; f = 2 * Math.atan(visH / 2 / d) * 180 / Math.PI; }
    const c = at(s.side, s.t, camY).addScaledVector(w.r, sx);
    out.p.copy(c).addScaledVector(w.n, d); out.l.copy(c); out.fov = f;
    const cut = camY + visH / 2 > SIGN.b && Math.abs(s.t + sx) - visW / 2 < SIGN.w;   // ¿se vería el rótulo?
    return cut;
  }
  function facing(s, out) {
    const bot = FY - s.oh / 2 - .15, top = FY + s.oh / 2 + .1;   // la cartela abajo y la lamparita (casi entera) arriba
    if (fit(s, bot, top, out)) fit(s, bot, SIGN.t, out);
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
    // la ficha empieza a desvanecerse en el mismo instante del clic (no un fotograma después)
    if (!instant && !camMoving) { camMoving = true; if (api.onMove) api.onMove(true); }
    if (changed && api.onSection) api.onSection(i);
  }
  // parada «de arriba»: de un cuadro a su pared (si la tiene) y de ahí a la entrada
  const parent = i => { const s = stops[i]; if (s.type !== 'item') return 0; const w = stops.findIndex(x => x.type === 'wall' && x.wall === s.wall); return w > 0 ? w : 0; };
  const firstOf = wi => stops.findIndex(s => s.wall === wi);

  /* ---------- entrada ---------- */
  // en la escena solo se desliza (rueda, gesto o teclado): los cuadros y las paredes no se pueden tocar
  let wheelAcc = 0, lockUntil = 0, lastWheel = 0, lastAbs = 0, consumed = false, down = null;
  function step(dir) { const n = clamp(cur + dir, 0, stops.length - 1); if (n !== cur) { go(n); lockUntil = performance.now() + 650; } }

  const spotAt = V(0, FY, 0), spotFrom = V(0, CH - .1, 1.1); let moving = 3;
  const api = {
    scene, camera, stops, parent, firstOf,
    look: { exposure: 1.18, bloom: .04, thr: [1.6, .8], vig: .24, grain: .008, lift: 1, tint: [1, 1, 1], ao: [0, 0], aoMix: 0, dof: [0, 2, 0], edge: 0, fx: [0, 0], soft: 0, sharp: .35 },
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
      if ((k < 1) !== camMoving) { camMoving = k < 1; if (api.onMove) api.onMove(camMoving); }   // avisa al empezar y al acabar cada viaje
      if (k < 1) {
        k = Math.min(1, k + dt / dur); const e = ease(k);
        pose.p.lerpVectors(from.p, to.p, e); pose.l.lerpVectors(from.l, to.l, e); pose.fov = from.fov + (to.fov - from.fov) * e;
      }
      camera.position.copy(pose.p); camera.fov = pose.fov; camera.updateProjectionMatrix(); camera.lookAt(pose.l);
      const s = stops[cur], focusWall = s.type === 'entry' ? -1 : s.wall;
      // imágenes a su color real las que se miran y algo atenuadas las demás (nunca por encima de 1: no se queman)
      const lit = new Set(s.prints || []);
      prints.forEach(p => { p.k = damp(p.k, s.type === 'entry' || lit.has(p) ? 1 : .72, 4, dt); p.mat.color.setScalar(p.k); });
      wash.forEach((l, i) => { l.intensity = damp(l.intensity, focusWall < 0 ? 3.2 : i === focusWall ? 3.8 : 2.4, 3, dt); });
      const on = s.type === 'item' || s.type === 'mona';
      // borde derecho y centro del cuadro en pantalla: la ficha se coloca a su lado, con un hueco
      if (on && api.onFrame) {
        const w = WALL[s.side], ctr = at(s.side, s.t, FY), r = ctr.clone().addScaledVector(w.r, s.ow / 2);
        const pc = ctr.clone().project(camera), pr = r.project(camera);
        api.onFrame((pr.x + 1) / 2 * W, (1 - pc.y) / 2 * H);
      }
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
      if (type === 'cancel') { down = null; return; }
      if (type === 'down') { down = { x: e.clientX, y: e.clientY }; return; }
      if (type === 'up' && down) {
        const dx = e.clientX - down.x, dy = e.clientY - down.y; down = null;
        if (Math.max(Math.abs(dx), Math.abs(dy)) > 45) step((Math.abs(dx) > Math.abs(dy) ? dx : dy) < 0 ? 1 : -1);
      }
    },
    enter() { go(0, true); spot.position.copy(spotFrom); spot.target.position.copy(spotAt); spot.intensity = 0; },
    leave() { down = null; },
    lowQuality() { spot.shadow.mapSize.set(1024, 1024); if (spot.shadow.map) { spot.shadow.map.dispose(); spot.shadow.map = null; } },
  };
  return api;
}
