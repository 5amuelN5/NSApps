// Sobre mí: el CV dentro de un cubículo de oficina por la tarde-noche.
//   pantalla izquierda → sobre mí · pantalla derecha → experiencia · corcho → aptitudes en pósits
//   folio a la izquierda del teclado → formación
// La cámara viaja de una sección a otra al deslizar, con las flechas o con los botones.
import * as THREE from 'three';
import { rng, canvasTex, ease, clamp } from '../../core/util.js';
import { brushed, box, roundBox, tube, roomEnv } from '../../core/real.js';
import { rectLight } from '../../core/arealight.js';
import { mergeStatic } from '../../core/merge.js';
import { SKILLS } from './cv.js';
import { drawProfile, drawExperience, drawProfileP, drawExperienceP, drawFormation, drawNote, drawCard, drawTape, drawCorkCaption, rr as roundRect } from './paint.js';
import fotoURL from '../../assets/foto.webp';

const V = (x, y, z) => new THREE.Vector3(x, y, z);

/* medidas (metros) */
const PH = 1.5;          // alto de los paneles
const DY = .755;         // superficie de la mesa
const BZ = -.78;         // panel del fondo
const SX = .95;          // paneles laterales (±)

// fuentes y foto listas antes de pintar las texturas (con un tope para no bloquear)
async function assets() {
  const img = new Image(); img.src = fotoURL;
  const fonts = document.fonts ? Promise.all(['700 64px Caveat', '600 40px Oswald', '500 40px Oswald', '400 30px Geist', '500 30px Geist', '600 30px Geist'].map(f => document.fonts.load(f).catch(() => 0))) : 0;
  const photo = img.decode().then(() => img, () => null);
  const res = await Promise.race([Promise.all([fonts, photo]), new Promise(r => setTimeout(() => r(null), 3500))]);
  return { photo: res ? res[1] : (img.complete && img.naturalWidth ? img : null) };
}

export async function createCubiculo(ctx) {
  const { renderer, mobile } = ctx;
  const { photo } = await assets();
  const ANISO = renderer.capabilities.getMaxAnisotropy();
  const Q = 1;   // texturas a resolución completa: también en el móvil se lee en la escena (con zoom)
  // textura de canvas dibujada en unidades de diseño (w×h) y escalada a Q
  const tex = (w, h, draw, q = Q) => {
    const t = canvasTex(Math.round(w * q), Math.round(h * q), g => { g.scale(q, q); g.textBaseline = 'top'; draw(g, w, h); });
    t.anisotropy = ANISO; return t;
  };
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x050608);
  scene.environment = roomEnv(renderer); scene.environmentIntensity = .12;
  const camera = new THREE.PerspectiveCamera(42, 1, .03, 40);
  const R = rng(21);

  /* ---------- materiales ---------- */
  const M = {
    panel: new THREE.MeshStandardMaterial({ color: 0x4a5058, roughness: .95, envMapIntensity: .2 }),
    alu: new THREE.MeshStandardMaterial({ color: 0xa9adb2, metalness: 1, roughness: .38, roughnessMap: brushed().roughnessMap, envMapIntensity: .8 }),
    kick: new THREE.MeshStandardMaterial({ color: 0x24272b, roughness: .7 }),
    top: new THREE.MeshStandardMaterial({ color: 0xcfc8bc, roughnessMap: brushed().roughnessMap, roughness: .55, envMapIntensity: .45 }),   // laminado claro de oficina
    edge: new THREE.MeshStandardMaterial({ color: 0xd9cfbf, roughness: .45 }),
    steel: new THREE.MeshStandardMaterial({ color: 0x2a2c30, metalness: .7, roughness: .4, envMapIntensity: .6 }),
    grey: new THREE.MeshStandardMaterial({ color: 0x6d7177, metalness: .4, roughness: .5, envMapIntensity: .5 }),
    black: new THREE.MeshStandardMaterial({ color: 0x0e0f10, metalness: .2, roughness: .45, envMapIntensity: .6 }),
    bezel: new THREE.MeshStandardMaterial({ color: 0x08090a, metalness: .3, roughness: .32, envMapIntensity: .8 }),
    carpet: new THREE.MeshStandardMaterial({ color: 0x24272c, roughness: 1, envMapIntensity: .05 }),
    ceiling: new THREE.MeshStandardMaterial({ color: 0x1a1b1d, roughness: 1 }),
    paper: new THREE.MeshStandardMaterial({ color: 0xe4e1da, roughness: .9, envMapIntensity: .1 }),
    ceramic: new THREE.MeshPhysicalMaterial({ color: 0xe9e5dd, roughness: .25, clearcoat: .6, envMapIntensity: .6 }),
    leaf: new THREE.MeshStandardMaterial({ color: 0x2f4f2c, roughness: .5, envMapIntensity: .35 }),
  };

  /* ---------- suelo, techo y oficina al fondo ---------- */
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), M.carpet); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  const ceil = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), M.ceiling); ceil.rotation.x = Math.PI / 2; ceil.position.y = 2.75; scene.add(ceil);
  // paneles de techo lejanos (unos encendidos, otros apagados) y ventanal con la ciudad de noche
  const farLights = new THREE.Group(); scene.add(farLights);
  {
    const on = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 1.55, 1.45) }), off = new THREE.MeshBasicMaterial({ color: 0x141517 });
    for (let x = -4; x <= 4; x += 1.6) for (let z = -6; z <= -1.4; z += 1.5) {
      const lit = R() < .35, m = new THREE.Mesh(new THREE.PlaneGeometry(1.1, .55), lit ? on : off);
      m.rotation.x = Math.PI / 2; m.position.set(x, 2.74, z); farLights.add(m);
    }
    const city = canvasTex(2048, 512, (g, w, h) => {
      const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#0a1020'); gr.addColorStop(.7, '#141a2a'); gr.addColorStop(1, '#2a2430');
      g.fillStyle = gr; g.fillRect(0, 0, w, h);
      const r = rng(5);
      for (let i = 0; i < 70; i++) {
        const bw = 30 + r() * 90, bh = 80 + r() * 300, x = r() * w, y = h - bh;
        g.fillStyle = `rgb(${8 + r() * 10},${10 + r() * 10},${16 + r() * 12})`; g.fillRect(x, y, bw, bh);
        for (let k = 0; k < bw * bh / 260; k++) if (r() < .35) { g.fillStyle = r() < .8 ? `rgba(255,${200 + r() * 40},${140 + r() * 60},${.4 + r() * .5})` : 'rgba(170,200,255,.6)'; g.fillRect(x + 4 + r() * (bw - 8), y + 6 + r() * (bh - 10), 3, 4); }
      }
    });
    const win = new THREE.Mesh(new THREE.PlaneGeometry(12, 2.4), new THREE.MeshBasicMaterial({ map: city, color: new THREE.Color(.55, .55, .6) }));
    win.position.set(0, 1.4, -6.8); scene.add(win);
    // mullions del ventanal
    const far = new THREE.Group(); scene.add(far);
    for (let x = -6; x <= 6; x += 1.5) box(.05, 2.5, .05, M.black, x, 1.4, -6.75, far);
    // filas de cubículos vacíos en la penumbra
    for (let k = 0; k < 6; k++) {
      const x = -4.2 + k * 1.7, z = -2.6 - (k % 2) * 1.6;
      box(1.6, 1.3, .05, M.panel, x, .65, z, far); box(1.6, .02, .06, M.alu, x, 1.31, z, far);
    }
    mergeStatic(farLights); mergeStatic(far);   // 45 piezas lejanas → 5 llamadas de dibujo
  }

  /* ---------- el cubículo: tres paneles de tela con marco de aluminio ---------- */
  const cub = new THREE.Group(); scene.add(cub);
  function panel(w, x, z, ry) {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; cub.add(g);
    box(w - .03, PH - .1, .05, M.panel, 0, .08 + (PH - .1) / 2, 0, g);
    box(w, .025, .066, M.alu, 0, PH - .0125, 0, g);
    box(w - .03, .08, .056, M.kick, 0, .04, 0, g);
    [-1, 1].forEach(s => box(.03, PH, .066, M.alu, s * (w / 2 - .015), PH / 2, 0, g));
    return g;
  }
  panel(SX * 2 + .07, 0, BZ, 0);
  panel(1.45, -SX, BZ + .725 + .03, Math.PI / 2);
  panel(1.45, SX, BZ + .725 + .03, Math.PI / 2);

  /* ---------- mesa ---------- */
  const desk = new THREE.Group(); scene.add(desk);
  const DW = SX * 2 - .07, DD = .78, DZ = BZ + .03 + DD / 2;
  box(DW, .028, DD, M.top, 0, DY - .014, DZ, desk);
  box(DW, .028, .004, M.edge, 0, DY - .014, DZ + DD / 2 + .002, desk);
  [-1, 1].forEach(s => { desk.add(tube(V(s * (DW / 2 - .06), 0, DZ + DD / 2 - .07), V(s * (DW / 2 - .06), DY - .028, DZ + DD / 2 - .07), .022, .022, M.steel, 20)); });
  box(DW - .1, .03, .04, M.steel, 0, DY - .045, BZ + .06, desk);
  // cajonera bajo la mesa
  {
    const px = -DW / 2 + .26, pz = DZ - .02;
    box(.42, .6, .58, M.grey, px, .3 + .01, pz, desk);
    [[.06, .17], [.24, .17], [.47, .23]].forEach(([y, h]) => {
      box(.4, h - .012, .006, M.grey, px, y + h / 2 - .03 + .02, pz + .292, desk);
      box(.12, .012, .014, M.alu, px, y + h - .045, pz + .3, desk);
    });
  }

  /* ---------- balda con libros sobre el panel del fondo (izquierda) ---------- */
  const shelf = new THREE.Group(); scene.add(shelf);
  const SH = { x0: -SX + .06, x1: -.16, y: 1.255, d: .28, h: .236 };   // por encima de las pantallas
  {
    const w = SH.x1 - SH.x0, cx = (SH.x0 + SH.x1) / 2, z = BZ + .03 + SH.d / 2;
    box(w, .018, SH.d, M.grey, cx, SH.y, z, shelf);
    box(w, .018, SH.d, M.grey, cx, SH.y + SH.h, z, shelf);
    [SH.x0, SH.x1].forEach(x => box(.018, SH.h, SH.d, M.grey, x, SH.y + SH.h / 2, z, shelf));
    box(w, .05, .006, M.grey, cx, SH.y + SH.h - .02, z + SH.d / 2, shelf);
  }
  const spineCols = ['#1f2f4a', '#6a2025', '#28412f', '#e6dccb', '#141414', '#a87a2c', '#3d4f63', '#7a3d22', '#e2d2b0', '#2e2a3d', '#5b6b4a', '#b9452f'];
  const pagesMat = new THREE.MeshStandardMaterial({ color: 0xebe4d3, roughness: .95 });
  const spineMats = {};
  function bookMat(col) {
    if (spineMats[col]) return spineMats[col];
    const c = new THREE.Color(col), light = c.getHSL({}).l > .6;
    const spine = canvasTex(64, 256, (g, w, h) => {
      g.fillStyle = col; g.fillRect(0, 0, w, h);
      const ink = light ? 'rgba(40,30,20,.55)' : 'rgba(225,190,110,.75)';
      g.fillStyle = ink; g.fillRect(0, h * .08, w, 3); g.fillRect(0, h * .9, w, 3);
      g.fillRect(w * .3, h * .25, w * .4, h * .42);          // franja de título sin texto
      g.fillStyle = col; g.fillRect(w * .36, h * .27, w * .28, h * .38);
    });
    const cover = new THREE.MeshStandardMaterial({ color: col, roughness: .7 });
    return (spineMats[col] = [cover, cover, pagesMat, pagesMat, new THREE.MeshStandardMaterial({ map: spine, roughness: .65 }), pagesMat]);
  }
  function book(t, h, d, col, parent) { const m = new THREE.Mesh(new THREE.BoxGeometry(t, h, d), bookMat(col)); m.castShadow = m.receiveShadow = true; parent.add(m); return m; }
  {
    let x = SH.x0 + .03; const zb = BZ + .03 + .02;
    for (let i = 0; i < 13 && x < SH.x1 - .12; i++) {
      const t = .022 + R() * .03, h = .165 + R() * .05, d = .15 + R() * .05;
      const b = book(t, h, d, spineCols[i % spineCols.length], shelf);
      b.position.set(x + t / 2, SH.y + .009 + h / 2, zb + d / 2); x += t + .002;
    }
    // el último, inclinado
    const t = .03, h = .2, b = book(t, h, .17, '#2b3b55', shelf); b.rotation.z = -.32; b.position.set(x + .06, SH.y + .009 + h / 2 * Math.cos(.32) + .012, zb + .085);
    // archivadores tumbados
    [0, 1].forEach(k => { const a = book(.2, .05, .27, k ? '#1c1d1f' : '#3a3d42', shelf); a.position.set(SH.x1 - .115, SH.y + .009 + .025 + k * .05, BZ + .03 + .15); });
  }

  /* ---------- corcho en el panel derecho: aptitudes en pósits ---------- */
  // dos versiones: apaisado (ordenador) y vertical (móvil, para que llene la pantalla). Se crean cuando hacen falta.
  const corkTex = canvasTex(768, 768, (g, w, h) => {
    g.fillStyle = '#a87c4f'; g.fillRect(0, 0, w, h);
    const r = rng(9);
    for (let i = 0; i < 38000; i++) { const v = r(); g.fillStyle = v < .5 ? `rgba(92,58,30,${.22 + r() * .3})` : `rgba(210,166,116,${.18 + r() * .3})`; g.fillRect(r() * w, r() * h, 1 + r() * 2.2, 1 + r() * 2.2); }
    for (let i = 0; i < 60; i++) { g.fillStyle = 'rgba(40,24,12,.5)'; g.beginPath(); g.arc(r() * w, r() * h, 1.4, 0, 7); g.fill(); }
  });
  const corkMat = new THREE.MeshStandardMaterial({ map: corkTex, roughness: .95, envMapIntensity: .15 });
  const pinMats = [0xd23b2f, 0x2f6fd2, 0xf0c43a, 0x2fa35c, 0xf2f2f2].map(c => new THREE.MeshPhysicalMaterial({ color: c, roughness: .25, clearcoat: 1 }));
  const pinGeo = new THREE.SphereGeometry(.0062, 14, 10), pinNeedle = new THREE.CylinderGeometry(.0012, .0012, .012, 6);
  const noteTex = new Map();
  const noteMap = (it, col) => { const k = it[0]; if (!noteTex.has(k)) noteTex.set(k, tex(320, 320, (g, w, h) => drawNote(g, w, h, it, col))); return noteTex.get(k); };
  const cardTex = new Map();
  const cardMap = grp => { if (!cardTex.has(grp.g)) cardTex.set(grp.g, tex(470, 116, (g, w, h) => drawCard(g, w, h, grp.g, grp.col))); return cardTex.get(grp.g); };
  let tapeTex = null;
  function buildCork(portrait) {
    const CK = portrait ? { w: .42, h: .711, x: SX - .03, y: DY + .006 + .3555, z: -.05 } : { w: .84, h: .56, x: SX - .03, y: 1.17, z: -.08 };
    const group = new THREE.Group(); scene.add(group);
    const board = new THREE.Group(); board.position.set(CK.x - .006, CK.y, CK.z); board.rotation.y = -Math.PI / 2; group.add(board);
    const back = new THREE.Mesh(new THREE.PlaneGeometry(CK.w, CK.h), corkMat);
    const uv = back.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * CK.w / .84, uv.getY(i) * CK.h / .84);
    corkTex.wrapS = corkTex.wrapT = THREE.RepeatWrapping;
    back.receiveShadow = true; board.add(back);
    [-1, 1].forEach(sg => {
      box(CK.w + .032, .016, .02, M.alu, 0, sg * (CK.h / 2 + .008), .002, board);
      box(.016, CK.h, .02, M.alu, sg * (CK.w / 2 + .008), 0, .002, board);
    });
    const pin = (x, y, z, k) => {
      const p = new THREE.Mesh(pinGeo, pinMats[k % pinMats.length]); p.position.set(x, y, z + .008); p.castShadow = true; board.add(p);
      const n = new THREE.Mesh(pinNeedle, M.steel); n.rotation.x = Math.PI / 2; n.position.set(x, y, z + .002); board.add(n);
    };
    // papel sobre el corcho: unos milímetros separado y con la parte de abajo algo levantada
    const stuck = (w, h, map, x, y, z, rot, curl) => {
      const geo = new THREE.PlaneGeometry(w, h, 1, 6), pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) { const t = clamp((h * .15 - pos.getY(i)) / (h * .65), 0, 1); pos.setZ(i, curl * t * t); }
      geo.computeVertexNormals();
      const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map, roughness: .85, envMapIntensity: .12, side: THREE.DoubleSide }));
      m.position.set(x, y, z); m.rotation.z = rot; m.castShadow = m.receiveShadow = true; board.add(m); return m;
    };
    const R2 = rng(33);
    tapeTex = tapeTex || tex(600, 88, (g, w, h) => drawTape(g, w, h, 'APTITUDES'));
    if (!portrait) {
      stuck(.3, .044, tapeTex, -.21, .232, .003, -.012, 0);
      stuck(.3, .052, tex(600, 104, drawCorkCaption), .2, .232, .003, .01, .002); pin(.2, .248, .003, 4);
      const colX = [-.275, 0, .275], NS = .108;
      SKILLS.forEach((grp, gi) => {
        const cx = colX[gi];
        stuck(.235, .058, cardMap(grp), cx, .15, .004, (R2() - .5) * .03, .001); pin(cx, .165, .004, gi);
        const rows = Math.ceil(grp.items.length / 2), y0 = .055 - (3 - rows) * .058;
        grp.items.forEach((it, i) => {
          const row = Math.floor(i / 2), last = i === grp.items.length - 1 && grp.items.length % 2;
          const x = cx + (last ? 0 : (i % 2 ? .06 : -.06)) + (R2() - .5) * .006, y = y0 - row * .118 + (R2() - .5) * .006;
          stuck(NS, NS, noteMap(it, grp.col), x, y, .005 + i * .0004, (R2() - .5) * .1, .006);
        });
      });
    } else {
      // en vertical: cada sector es una fila de hasta cuatro pósits
      const NS = .085, STEP = .094, PER = 4;
      let y = CK.h / 2 - .02;
      stuck(.24, .036, tapeTex, 0, y - .018, .003, -.01, 0); y -= .044;
      SKILLS.forEach((grp, gi) => {
        stuck(.22, .036, cardMap(grp), 0, y - .02, .004, (R2() - .5) * .02, .001); pin(0, y - .008, .004, gi); y -= .046;
        const n = grp.items.length;
        grp.items.forEach((it, i) => {
          const row = Math.floor(i / PER), inRow = Math.min(PER, n - row * PER), k = i % PER;
          const x = (k - (inRow - 1) / 2) * STEP + (R2() - .5) * .004, yy = y - NS / 2 - .002 - row * STEP + (R2() - .5) * .004;
          stuck(NS, NS, noteMap(it, grp.col), x, yy, .005 + i * .0004, (R2() - .5) * .09, .005);
        });
        y -= Math.ceil(n / PER) * STEP + .008;
      });
    }
    mergeStatic(group);
    const hit = new THREE.Mesh(new THREE.PlaneGeometry(CK.w, CK.h)); hit.position.copy(board.position); hit.rotation.copy(board.rotation); hit.updateMatrixWorld(true);
    return { group, CK, hit };
  }
  const corks = {};
  // un par de notas adhesivas en el panel del fondo
  [['#f3d65a', .68, 1.22, .05], ['#f29bb0', .77, 1.19, -.06]].forEach(([c, x, y, r]) => { const n = new THREE.Mesh(new THREE.PlaneGeometry(.075, .075), noteMat(c)); n.position.set(x, y, BZ + .028); n.rotation.z = r; scene.add(n); });

  /* ---------- dos pantallas: sobre mí (izquierda) y experiencia (derecha) ---------- */
  // en el móvil las pantallas giran a vertical (como un monitor pivotable) con un diseño de letra grande
  const SCR = { w: .58, h: .327 };
  const texCache = {};
  const screenTex = key => texCache[key] || (texCache[key] = {
    pL: () => tex(2048, 1152, (g, w, h) => drawProfile(g, w, h, photo)), eL: () => tex(2048, 1152, drawExperience),
    pP: () => tex(1152, 2048, (g, w, h) => drawProfileP(g, w, h, photo)), eP: () => tex(1152, 2048, drawExperienceP),
  }[key]());
  function monitor(kind, x, ry, glowAt, webcam) {
    const g = new THREE.Group(); g.position.set(x, DY, -.41); g.rotation.y = ry; scene.add(g);
    const foot = roundBox(.22, .16, .012, .01, M.alu); foot.rotation.x = -Math.PI / 2; foot.position.set(0, .006, -.04); foot.castShadow = true; g.add(foot);
    g.add(tube(V(0, .1, -.085), V(.02, -.02, -.2), .004, .004, M.black, 8));   // cable que baja por detrás
    const heads = {};
    function head(portrait) {
      const h = new THREE.Group(); g.add(h);
      const sw = portrait ? SCR.h : SCR.w, sh = portrait ? SCR.w : SCR.h, cy = .12 + sh / 2 + .03;
      const body = roundBox(sw + .016, sh + .016, .022, .006, M.bezel); body.position.set(0, cy, -.011); body.castShadow = true; h.add(body);
      const back = roundBox(sw * .7, sh * .7, .03, .02, M.black); back.position.set(0, cy, -.035); h.add(back);
      const neckTop = cy - sh * .35 + .01; box(.045, neckTop - .01, .02, M.alu, 0, .01 + (neckTop - .01) / 2, -.07, h);
      const panelMesh = new THREE.Mesh(new THREE.PlaneGeometry(sw, sh), new THREE.MeshBasicMaterial({ map: screenTex(kind + (portrait ? 'P' : 'L')), toneMapped: false }));
      panelMesh.position.set(0, cy, .0012); h.add(panelMesh);
      const led = new THREE.Mesh(new THREE.CircleGeometry(.0018, 10), new THREE.MeshBasicMaterial({ color: new THREE.Color(.5, 1.6, .9) })); led.position.set(sw / 2 - .02, cy - sh / 2 - .004, .0005); h.add(led);
      if (webcam) {
        const cam = roundBox(.07, .022, .025, .008, M.black); cam.position.set(0, cy + sh / 2 + .019, -.004); h.add(cam);
        const lens = new THREE.Mesh(new THREE.CircleGeometry(.0055, 20), new THREE.MeshPhysicalMaterial({ color: 0x0a0c12, roughness: .05, clearcoat: 1, metalness: .5 })); lens.position.set(0, cy + sh / 2 + .019, .0087); h.add(lens);
      }
      const glow = rectLight(0x9fb8e0, 1.2, sw, sh); glow.position.set(0, cy, .02); h.add(glow);
      g.updateMatrixWorld(true); glow.lookAt(glowAt);   // luz de la pantalla sobre la mesa y el teclado
      h.userData.panel = panelMesh;
      return h;
    }
    g.userData.set = portrait => {
      if (!heads[portrait]) heads[portrait] = head(portrait);
      Object.entries(heads).forEach(([k, h]) => { h.visible = String(portrait) === k; });
      g.position.z = portrait ? -.36 : -.41;   // en vertical, un poco adelantada para no tocar la balda
      g.userData.panel = heads[portrait].userData.panel;
    };
    return g;
  }
  const monL = monitor('p', -.32, .2, V(-.2, DY, .4), true), monR = monitor('e', .32, -.2, V(.2, DY, .4), false);
  /* ---------- teclado, ratón y alfombrilla ---------- */
  {
    // teclado español con sus letras (filas de 15 unidades)
    const ROWS = [
      [['º'], ['1'], ['2'], ['3'], ['4'], ['5'], ['6'], ['7'], ['8'], ['9'], ['0'], ["'"], ['¡'], ['⌫', 2]],
      [['⇥', 1.5], ['Q'], ['W'], ['E'], ['R'], ['T'], ['Y'], ['U'], ['I'], ['O'], ['P'], ['`'], ['+'], ['↵', 1.5]],
      [['Bloq Mayús', 1.75], ['A'], ['S'], ['D'], ['F'], ['G'], ['H'], ['J'], ['K'], ['L'], ['Ñ'], ['´'], ['Ç'], ['', 1.25]],
      [['⇧', 1.25], ['<'], ['Z'], ['X'], ['C'], ['V'], ['B'], ['N'], ['M'], [','], ['.'], ['-'], ['⇧', 2.75]],
      [['Ctrl', 1.25], ['◆', 1.25], ['Alt', 1.25], ['', 6.25], ['Alt Gr', 1.25], ['Fn', 1.25], ['☰', 1.25], ['Ctrl', 1.25]],
    ];
    const keys = tex(2048, 640, (g, w, h) => {
      g.fillStyle = '#141517'; g.fillRect(0, 0, w, h);
      const pad = 18, u = (w - 2 * pad) / 15, rh = (h - 2 * pad) / 5;
      ROWS.forEach((row, r) => {
        let x = pad;
        row.forEach(([lab, size = 1]) => {
          const kw = size * u, y = pad + r * rh;
          const gr = g.createLinearGradient(0, y, 0, y + rh); gr.addColorStop(0, '#34363b'); gr.addColorStop(1, '#25272b');
          g.fillStyle = gr; roundRect(g, x + 5, y + 5, kw - 10, rh - 10, 12); g.fill();
          g.fillStyle = 'rgba(255,255,255,.06)'; g.fillRect(x + 14, y + 8, kw - 28, 3);
          if (lab) {
            const small = lab.length > 2 || size > 1;
            g.font = `${small ? 500 : 500} ${small ? 26 : 44}px "Geist", system-ui, sans-serif`; g.fillStyle = 'rgba(236,238,242,.9)';
            g.textBaseline = 'top'; g.textAlign = small ? 'left' : 'center';
            g.fillText(lab, small ? x + 22 : x + kw / 2, y + (small ? 24 : 20));
            g.textAlign = 'left';
          }
          if (lab === 'F' || lab === 'J') { g.fillStyle = 'rgba(236,238,242,.55)'; g.fillRect(x + kw / 2 - 14, y + rh - 30, 28, 4); }   // muescas de F y J
          x += kw;
        });
      });
    });
    const kb = roundBox(.44, .145, .016, .006, M.black); kb.rotation.x = -Math.PI / 2 + .03; kb.position.set(-.05, DY + .009, -.12); scene.add(kb);
    const kt = new THREE.Mesh(new THREE.PlaneGeometry(.43, .135), new THREE.MeshStandardMaterial({ map: keys, roughness: .6 })); kt.rotation.x = -Math.PI / 2 + .03; kt.position.set(-.05, DY + .0175, -.12); kt.receiveShadow = true; scene.add(kt);
    const pad = roundBox(.28, .23, .003, .015, new THREE.MeshStandardMaterial({ color: 0x1b1d21, roughness: .95 })); pad.rotation.x = -Math.PI / 2; pad.position.set(.33, DY + .0015, -.1); scene.add(pad);
    const mouse = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 20), M.black); mouse.scale.set(.032, .018, .055); mouse.position.set(.33, DY + .008, -.09); mouse.rotation.y = -.1; mouse.castShadow = true; scene.add(mouse);
  }

  /* ---------- folios, libreta, libros y taza ---------- */
  {
    // folio de formación, a la izquierda del teclado
    const FS = { w: .21, h: .297, x: -.5, z: -.15, r: .04 };
    const formTex = tex(1240, 1754, drawFormation);
    const fgeo = new THREE.PlaneGeometry(FS.w, FS.h, 4, 6), fp = fgeo.attributes.position;
    for (let i = 0; i < fp.count; i++) { const x = fp.getX(i) / FS.w, y = fp.getY(i) / FS.h; fp.setZ(i, .0016 * (x * x * 4) + .001 * Math.max(0, y - .3)); }   // el papel no está del todo plano
    fgeo.computeVertexNormals();
    var formSheet = new THREE.Mesh(fgeo, new THREE.MeshStandardMaterial({ map: formTex, color: 0xe2e0db, roughness: .88, envMapIntensity: .1 }));
    formSheet.rotation.set(-Math.PI / 2, 0, FS.r); formSheet.position.set(FS.x, DY + .0012, FS.z); formSheet.receiveShadow = true; scene.add(formSheet);
    // fluorescente amarillo junto al folio
    const hl = new THREE.Group(); hl.position.set(FS.x + .145, DY + .009, FS.z + .06); hl.rotation.y = .5; scene.add(hl);
    const body = roundBox(.016, .016, .11, .006, new THREE.MeshStandardMaterial({ color: 0xf2df2c, roughness: .45 })); body.castShadow = true; hl.add(body);
    const capH = roundBox(.0175, .0175, .04, .006, new THREE.MeshStandardMaterial({ color: 0x2a2b2e, roughness: .5 })); capH.position.z = -.07; capH.castShadow = true; hl.add(capH);
    // libreta azul con su bolígrafo, entera sobre la mesa a la derecha
    {
      const NB = { w: .15, d: .21, t: .013, x: .67, z: -.16, r: -.15 };
      const nb = new THREE.Group(); nb.position.set(NB.x, DY, NB.z); nb.rotation.y = NB.r; scene.add(nb);
      const blue = new THREE.MeshStandardMaterial({ color: 0x23324a, roughness: .7 }), pages = new THREE.MeshStandardMaterial({ color: 0xe9e4d6, roughness: .95 });
      const book_ = new THREE.Mesh(new THREE.BoxGeometry(NB.w, NB.t, NB.d), [pages, blue, blue, blue, pages, pages]);
      book_.position.y = NB.t / 2; book_.castShadow = book_.receiveShadow = true; nb.add(book_);
      box(.008, NB.t + .002, NB.d + .001, M.black, NB.w / 2 - .022, NB.t / 2, 0, nb);       // goma elástica
      const penY = NB.t + .0046;
      nb.add(tube(V(-.03, penY, .085), V(-.03, penY, -.06), .0045, .0045, M.steel, 14));    // cuerpo
      nb.add(tube(V(-.03, penY, -.06), V(-.03, penY, -.085), .0048, .0048, M.black, 14));   // capuchón
      nb.add(tube(V(-.03, penY, .085), V(-.03, penY, .095), .0045, .0012, M.alu, 10));     // punta
    }
    // libros apilados en la esquina del fondo a la derecha
    let y = DY; [['#e2d2b0', .035], ['#1f2f4a', .028], ['#6a2025', .04]].forEach(([c, t]) => {
      const b = book(t, .23, .16, c, scene); b.rotation.set(0, Math.PI / 2 + (R() - .5) * .1, Math.PI / 2); b.position.set(.8, y + t / 2, -.6); y += t;
    });
    // taza con bolígrafos entre las dos pantallas
    const MX = 0, MZ = -.38;
    const prof = [[0, 0], [.038, 0], [.04, .004], [.04, .095], [.036, .095], [.036, .006], [0, .006]].map(([r, h]) => new THREE.Vector2(r, h));
    const mug = new THREE.Mesh(new THREE.LatheGeometry(prof, 40), M.ceramic); mug.position.set(MX, DY, MZ); mug.castShadow = mug.receiveShadow = true; scene.add(mug);
    const handle = new THREE.Mesh(new THREE.TorusGeometry(.025, .006, 10, 24, Math.PI * 1.2), M.ceramic); handle.position.set(MX + .042, DY + .05, MZ); handle.rotation.z = -Math.PI * .6; scene.add(handle);
    [[0xd23b2f, .01, .005, .1], [0x1d1e22, -.012, .008, -.08], [0x2f6fd2, .004, -.012, .05]].forEach(([c, dx, dz, tilt]) => {
      scene.add(tube(V(MX + dx, DY + .01, MZ + dz), V(MX + dx + tilt * .25, DY + .132, MZ + dz + tilt * .2), .0042, .0042, new THREE.MeshStandardMaterial({ color: c, roughness: .4 }), 10));
    });
  }

  /* ---------- lámpara de brazo: a la izquierda, iluminando el folio de formación ---------- */
  const lampHead = new THREE.Group();
  {
    const bx = -.84, bz = -.66;
    const base = new THREE.Mesh(new THREE.CylinderGeometry(.068, .074, .018, 40), M.black); base.position.set(bx, DY + .009, bz); base.castShadow = true; scene.add(base);
    const elbow = V(bx - .02, DY + .3, bz + .01), head = V(-.8, DY + .44, -.47);
    scene.add(tube(V(bx, DY + .018, bz), elbow, .007, .007, M.black, 12));
    scene.add(tube(elbow, head, .006, .006, M.black, 12));
    const j = new THREE.Mesh(new THREE.SphereGeometry(.012, 16, 10), M.black); j.position.copy(elbow); scene.add(j);
    lampHead.position.copy(head); scene.add(lampHead);
    const shade = new THREE.Mesh(new THREE.CylinderGeometry(.022, .058, .11, 32, 1, true), new THREE.MeshStandardMaterial({ color: 0x0e0f10, metalness: .3, roughness: .4, side: THREE.DoubleSide }));
    shade.position.y = -.05; shade.castShadow = true; lampHead.add(shade);
    const bulb = new THREE.Mesh(new THREE.CircleGeometry(.05, 24), new THREE.MeshBasicMaterial({ color: new THREE.Color(4.5, 3.6, 2.5) })); bulb.rotation.x = Math.PI / 2; bulb.position.y = -.09; lampHead.add(bulb);
    lampHead.lookAt(V(-.5, DY, -.15)); lampHead.rotateX(-Math.PI / 2);
  }
  const lampLight = new THREE.SpotLight(0xffc98f, .85, 0, .75, .9, 2);
  lampLight.position.copy(lampHead.position).add(V(.02, -.07, .03)); lampLight.target.position.set(-.48, DY, -.13);
  lampLight.castShadow = !mobile; lampLight.shadow.mapSize.set(1024, 1024); lampLight.shadow.radius = 4; lampLight.shadow.bias = -.0002; lampLight.shadow.normalBias = .003; lampLight.shadow.camera.near = .03;
  scene.add(lampLight, lampLight.target);

  /* ---------- luz del techo: panel LED encima del cubículo ---------- */
  {
    const lp = new THREE.Mesh(new THREE.PlaneGeometry(1.2, .6), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 2.15, 2.05) }));
    lp.rotation.x = Math.PI / 2; lp.position.set(0, 2.745, -.2); scene.add(lp);
    const area = rectLight(0xfff3e6, 3.2, 1.2, .6); area.position.set(0, 2.74, -.2); area.lookAt(0, 0, -.2); scene.add(area);
  }
  const sun = new THREE.SpotLight(0xfff1e2, 16, 0, .95, .8, 2);   // da las sombras del panel del techo
  sun.position.set(.1, 2.7, .1); sun.target.position.set(0, DY, -.35);
  sun.castShadow = true; sun.shadow.mapSize.set(mobile ? 1024 : 2048, mobile ? 1024 : 2048); sun.shadow.radius = 6; sun.shadow.bias = -.0002; sun.shadow.normalBias = .004; sun.shadow.camera.near = .5; sun.shadow.camera.far = 4;
  scene.add(sun, sun.target);
  scene.add(new THREE.HemisphereLight(0x9fb0c8, 0x1a1612, .12));

  // menos llamadas de dibujo: unir lo que no se mueve
  mergeStatic(cub); mergeStatic(desk); mergeStatic(shelf);

  /* ---------- cámara por secciones ---------- */
  // 0 vista general · 1 sobre mí · 2 experiencia · 3 aptitudes · 4 formación
  const screenTarget = (mon, fov) => {
    const pm = mon.userData.panel, c = pm.getWorldPosition(V()), n = V(0, 0, 1).applyQuaternion(pm.getWorldQuaternion(new THREE.Quaternion()));
    const pw = pm.geometry.parameters.width, ph = pm.geometry.parameters.height;
    return { c, n, w: pw + .02, h: ph + .02, fov };
  };
  const TARGETS = [null, null, null, null, { c: formSheet.getWorldPosition(V()), n: V(0, 1, .36).normalize(), w: .222, h: .305, fov: 36 }];
  const HITS = [null, null, null, null, formSheet];
  let variant = null;
  // apaisado en el ordenador, vertical en el móvil: pantallas y corcho se adaptan a la forma de la pantalla
  function setVariant(narrow) {
    if (narrow === variant) return; variant = narrow;
    monL.userData.set(narrow); monR.userData.set(narrow);
    if (!corks[narrow]) corks[narrow] = buildCork(narrow);
    Object.entries(corks).forEach(([kk, c]) => { c.group.visible = String(narrow) === kk; });
    scene.updateMatrixWorld(true);
    const ck = corks[narrow];
    TARGETS[1] = screenTarget(monL, 36); TARGETS[2] = screenTarget(monR, 36);
    TARGETS[3] = { c: ck.hit.getWorldPosition(V()), n: V(-1, 0, 0), w: ck.CK.w + .03, h: ck.CK.h + .03, fov: narrow ? 44 : 50 };
    HITS[1] = monL.userData.panel; HITS[2] = monR.userData.panel; HITS[3] = ck.hit;
  }
  setVariant(innerWidth < 760 || innerWidth / innerHeight < 1);

  let W = 1, H = 1, sec = 0;
  const pose = { p: V(), l: V(), fov: 42, ox: 0, oy: 0 }, from = { p: V(), l: V(), fov: 42, ox: 0, oy: 0 }, to = { p: V(), l: V(), fov: 42, ox: 0, oy: 0 };
  let k = 1, dur = 1.2, arc = 0;
  const copyPose = (a, b) => { a.p.copy(b.p); a.l.copy(b.l); a.fov = b.fov; a.ox = b.ox; a.oy = b.oy; return a; };
  // zona libre de interfaz donde debe caber lo que enfoca la cámara
  function frameRect() {
    if (W < 760 || W / H < 1) return { x: 6, y: 52, w: W - 12, h: H - 52 - 100, narrow: true };
    return { x: 90, y: 62, w: W - 180, h: H - 62 - 92, narrow: false };
  }
  function shotFor(i, out) {
    const r = frameRect(), asp = W / H;
    out.ox = W / 2 - (r.x + r.w / 2); out.oy = H / 2 - (r.y + r.h / 2);
    if (i === 0 && !r.narrow) {
      if (asp < 1.4) { out.p.set(.05, 1.52, 1.75); out.l.set(0, .97, -.45); out.fov = 46; }
      else { out.p.set(.08, 1.46, 1.5); out.l.set(0, .96, -.45); out.fov = 42; }
      out.ox = out.oy = 0; return out;
    }
    const t = i === 0 ? { c: V(0, .98, -.3), n: V(.03, .62, 1).normalize(), w: 1.72, h: 1.0, fov: 46 } : TARGETS[i];
    const n = t.n, cw = t.w;
    const tn = Math.tan(t.fov / 2 * Math.PI / 180), fw = r.w / W, fh = r.h / H;
    const d = Math.max(t.h / 2 / (tn * fh), cw / 2 / (tn * asp * fw));
    out.p.copy(t.c).addScaledVector(n, d); out.l.copy(t.c); out.fov = t.fov;
    return out;
  }
  // zoom de lectura: tocar lo que se está viendo lo acerca; arrastrar mueve; otro toque lo aleja
  const zoom = { v: 1, to: 1, px: 0, py: 0, tx: 0, ty: 0 };
  const zMax = () => (W < 760 || W / H < 1 ? 2.6 : 1.8);
  const clampPan = () => { const mx = (zoom.to - 1) * W / 2, my = (zoom.to - 1) * H / 2; zoom.tx = clamp(zoom.tx, -mx, mx); zoom.ty = clamp(zoom.ty, -my, my); };
  function zoomAt(sx, sy) { zoom.to = zMax(); zoom.tx = (sx - W / 2) * (zoom.to - 1); zoom.ty = (sy - H / 2) * (zoom.to - 1); clampPan(); if (room.onZoom) room.onZoom(true); }
  function zoomOut() { zoom.to = 1; zoom.tx = zoom.ty = 0; if (room.onZoom) room.onZoom(false); }
  function apply() {
    camera.position.copy(pose.p); camera.fov = pose.fov;
    const z = zoom.v;
    if (z > 1.001 || Math.abs(pose.ox) > .5 || Math.abs(pose.oy) > .5) camera.setViewOffset(W * z, H * z, pose.ox * z + (W * z - W) / 2 + zoom.px, pose.oy * z + (H * z - H) / 2 + zoom.py, W, H); else camera.clearViewOffset();
    camera.updateProjectionMatrix(); camera.lookAt(pose.l);
  }
  function goSection(i, instant = false) {
    i = clamp(i, 0, TARGETS.length - 1);
    const changed = i !== sec; sec = i;
    if (zoom.to > 1) zoomOut();
    copyPose(from, pose); shotFor(i, to);
    if (instant) { copyPose(pose, to); k = 1; apply(); }
    else {
      const dist = from.p.distanceTo(to.p);
      dur = clamp(.75 + dist * .45, .8, 1.5); arc = clamp(dist * .22, 0, .3); k = 0;
    }
    if (changed && room.onSection) room.onSection(i);
  }

  /* ---------- entrada: rueda, deslizar, clic ---------- */
  let wheelAcc = 0, lockUntil = 0, lastWheel = 0, lastAbs = 0, consumed = false;
  function step(dir) { const n = clamp(sec + dir, 0, TARGETS.length - 1); if (n !== sec) { goSection(n); lockUntil = performance.now() + 650; } }
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  function hitAt(e, withCurrent = false) {
    const rect = renderer.domElement.getBoundingClientRect();
    ndc.set((e.clientX - rect.left) / rect.width * 2 - 1, -(e.clientY - rect.top) / rect.height * 2 + 1);
    ray.setFromCamera(ndc, camera);
    let best = -1, bd = Infinity;
    HITS.forEach((m, i) => { if (!m || (i === sec && !withCurrent)) return; const h = ray.intersectObject(m, false)[0]; if (h && h.distance < bd) { bd = h.distance; best = i; } });
    return best;
  }
  let down = null;

  const room = {
    scene, camera,
    look: { exposure: 1.06, bloom: .03, thr: [2.6, 1], vig: .14, grain: 0, lift: 1, tint: [1.01, 1, .98], ao: [.1, .55], aoMix: 1, dof: [0, 2, 0], edge: 0, fx: [0, 0], soft: 0, sharp: .35 },   // limpio y nítido
    staticShadows: true,   // nada se mueve: sombras calculadas una vez
    get section() { return sec; },
    count: TARGETS.length,
    go: i => goSection(i),
    step,
    onSection: null,
    resize(w, h) {
      W = w; H = h; setVariant(w < 760 || w / h < 1); zoom.v = zoom.to = 1; zoom.px = zoom.py = zoom.tx = zoom.ty = 0; farLights.visible = w / h >= 1;   // en vertical se verían como un destello arriba
      shotFor(sec, to); if (k >= 1) { copyPose(pose, to); apply(); }
    },
    update(dt) {
      if (Math.abs(zoom.v - zoom.to) > .0005 || Math.abs(zoom.px - zoom.tx) > .3 || Math.abs(zoom.py - zoom.ty) > .3) {
        const f = 1 - Math.exp(-12 * dt); zoom.v += (zoom.to - zoom.v) * f; zoom.px += (zoom.tx - zoom.px) * f; zoom.py += (zoom.ty - zoom.py) * f;
        if (k >= 1) apply();
      }
      if (k < 1) {
        k = Math.min(1, k + dt / dur); const e = ease(k);
        pose.p.lerpVectors(from.p, to.p, e); pose.l.lerpVectors(from.l, to.l, e);
        pose.fov = from.fov + (to.fov - from.fov) * e; pose.ox = from.ox + (to.ox - from.ox) * e; pose.oy = from.oy + (to.oy - from.oy) * e;
        // en mitad del viaje la cámara se separa un poco: se entiende mejor el recorrido
        if (arc) { const away = V().subVectors(pose.p, pose.l).normalize(); pose.p.addScaledVector(away, Math.sin(Math.PI * e) * arc); }
        apply();
      }
    },
    // un gesto de rueda o de trackpad (con su inercia) avanza una sola sección
    wheel(e) {
      const now = performance.now(), a = Math.abs(e.deltaY), gap = now - lastWheel; lastWheel = now;
      const fresh = gap > 220 || (a > lastAbs * 1.8 + 8 && now > lockUntil);   // gesto nuevo: pausa o un empujón más fuerte
      lastAbs = a;
      if (!fresh && consumed) return;   // cola del gesto que ya cambió de sección
      if (zoom.to > 1) { if (fresh) { zoomOut(); consumed = true; lockUntil = now + 400; } return; }
      if (fresh) { consumed = false; wheelAcc = 0; }
      if (now < lockUntil) { consumed = true; return; }
      wheelAcc += e.deltaMode === 1 ? e.deltaY * 30 : e.deltaY;
      if (Math.abs(wheelAcc) > 40) { step(Math.sign(wheelAcc)); wheelAcc = 0; consumed = true; }
    },
    pointer(type, e) {
      if (type === 'cancel') { down = null; return; }
      if (type === 'down') { down = { x: e.clientX, y: e.clientY, tx: zoom.tx, ty: zoom.ty, moved: false }; return; }
      if (type === 'move') {
        if (down && zoom.to > 1) {   // arrastrar con zoom: mover la vista
          const dx = e.clientX - down.x, dy = e.clientY - down.y; if (Math.hypot(dx, dy) > 6) down.moved = true;
          zoom.tx = down.tx - dx; zoom.ty = down.ty - dy; clampPan(); zoom.px = zoom.tx; zoom.py = zoom.ty; apply();
        } else if (!down && e.pointerType === 'mouse' && e.target === renderer.domElement) {
          const h = k >= 1 ? hitAt(e, true) : -1;
          renderer.domElement.style.cursor = zoom.to > 1 ? 'zoom-out' : h > 0 ? (h === sec ? 'zoom-in' : 'pointer') : '';
        }
        return;
      }
      if (type === 'up' && down) {
        const dx = e.clientX - down.x, dy = e.clientY - down.y, moved = down.moved || Math.hypot(dx, dy) > 8; down = null;
        if (zoom.to > 1) { if (!moved) zoomOut(); return; }
        if (Math.abs(dy) > 45 && Math.abs(dy) > Math.abs(dx)) { step(dy < 0 ? 1 : -1); return; }   // deslizar hacia arriba → siguiente
        if (!moved && k >= 1) { const i = hitAt(e, true); if (i > 0 && i === sec) zoomAt(e.clientX, e.clientY); else if (i > 0) goSection(i); }
      }
    },
    onZoom: null,
    get zoomed() { return zoom.to > 1; },
    zoomOut,
    enter() { goSection(0, true); },
    leave() { renderer.domElement.style.cursor = ''; },
    lowQuality() { lampLight.castShadow = false; sun.shadow.mapSize.set(1024, 1024); if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; } },
  };
  return room;

  /* ---------- texturas de papel ---------- */
  function noteMat(col) {
    const tex = canvasTex(128, 128, (g, w, h) => { g.fillStyle = col; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(0,0,0,.06)'; g.fillRect(0, 0, w, 18); });
    return new THREE.MeshStandardMaterial({ map: tex, roughness: .85, side: THREE.DoubleSide });
  }
  function photoMat() {
    const tex = canvasTex(200, 140, (g, w, h) => {
      g.fillStyle = '#f7f5f0'; g.fillRect(0, 0, w, h);
      const gr = g.createLinearGradient(0, 8, 0, h - 8); gr.addColorStop(0, '#7ea3c6'); gr.addColorStop(.6, '#c9b48e'); gr.addColorStop(1, '#5d6b4a');
      g.fillStyle = gr; g.fillRect(8, 8, w - 16, h - 16);
    });
    return new THREE.MeshStandardMaterial({ map: tex, roughness: .4, side: THREE.DoubleSide });
  }
}

