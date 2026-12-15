// Inversión: sala de forex de noche. Ventanal de suelo a techo con la ciudad, mesa negra con un muro de
// 3×2 pantallas, relojes de las cuatro sesiones (Sídney, Tokio, Londres, Nueva York) y una cinta de cotizaciones.
// De momento todo es decorativo: los datos de la cartera se meterán más adelante.
import * as THREE from 'three';
import { rng, canvasTex, damp, clamp } from '../../core/util.js';
import { wood, fabric, brushed, tiled, box, roundBox, tube, roomEnv, screenMat } from '../../core/real.js';
import { rectLight } from '../../core/arealight.js';
import { mergeStatic } from '../../core/merge.js';
import { SW, SH, makeCandles, drawChart, drawMain, drawHeat, makeBook, tickBook, drawBook, drawWatch, drawTicker, tickerWidth, drawDial, drawLabel, drawCity } from './pantallas.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);

/* medidas (metros) */
const DY = .74;          // tablero de la mesa
const CH = 2.42;         // techo
const BZ = -1.7;         // ventanal (fondo)
const RX = 2.3;          // paredes laterales (±)
const GX = 1.75;         // ancho del ventanal (±); a los lados, listones de nogal
const HB = 1.92;         // parte alta del ventanal = parte baja del dintel con los relojes (bajo: las pantallas ganan protagonismo)
const FZ = -1.45;        // cara del dintel

const CITIES = [
  { name: 'SÍDNEY', tz: 'Australia/Sydney', open: [7, 16] },
  { name: 'TOKIO', tz: 'Asia/Tokyo', open: [9, 18] },
  { name: 'LONDRES', tz: 'Europe/London', open: [8, 17] },
  { name: 'NUEVA YORK', tz: 'America/New_York', open: [8, 17] },
];

async function fontsReady() {
  if (!document.fonts) return;
  const list = ['500 40px Oswald', '500 30px Geist', '600 30px Geist', '700 30px Geist'].map(s => document.fonts.load(s).catch(() => 0));
  await Promise.race([Promise.all(list), new Promise(r => setTimeout(r, 3000))]);
}

export async function createSala(ctx) {
  const { renderer, mobile } = ctx;
  await fontsReady();
  const ANISO = renderer.capabilities.getMaxAnisotropy();
  const tex = (w, h, draw) => { const t = canvasTex(w, h, draw); t.anisotropy = ANISO; return t; };

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x020306);
  scene.environment = roomEnv(renderer); scene.environmentIntensity = .08;
  const camera = new THREE.PerspectiveCamera(42, 1, .05, 60);
  const R = rng(8);

  /* ---------- materiales ---------- */
  const M = {
    felt: new THREE.MeshStandardMaterial({ color: 0x0d0e10, roughness: 1 }),
    slat: new THREE.MeshStandardMaterial({ ...wood('walnut'), color: 0x9a8a7c, roughness: .7, envMapIntensity: .3 }),
    floor: new THREE.MeshStandardMaterial({ ...tiled(wood('walnut'), 2.2, 3), color: 0x6d625a, roughness: .42, envMapIntensity: .5 }),
    rug: new THREE.MeshStandardMaterial({ ...tiled(fabric('#22252b'), 10, 8), roughness: 1, envMapIntensity: .05 }),
    ceiling: new THREE.MeshStandardMaterial({ color: 0x101113, roughness: 1 }),
    bulk: new THREE.MeshStandardMaterial({ color: 0x141518, roughness: .85, envMapIntensity: .2 }),
    frame: new THREE.MeshStandardMaterial({ color: 0x15161a, metalness: .6, roughness: .45, envMapIntensity: .6 }),
    desk: new THREE.MeshStandardMaterial({ color: 0x0e0f11, roughness: .5, roughnessMap: brushed().roughnessMap, envMapIntensity: .5 }),
    alu: new THREE.MeshStandardMaterial({ color: 0x9a9ea4, metalness: 1, roughness: .35, roughnessMap: brushed().roughnessMap, envMapIntensity: .8 }),
    steel: new THREE.MeshStandardMaterial({ color: 0x1c1d21, metalness: .7, roughness: .4, envMapIntensity: .6 }),
    bezel: new THREE.MeshStandardMaterial({ color: 0x07080a, metalness: .3, roughness: .35, envMapIntensity: .7 }),
    black: new THREE.MeshStandardMaterial({ color: 0x0b0c0e, metalness: .1, roughness: .4, envMapIntensity: .6 }),
    mat: new THREE.MeshStandardMaterial({ ...tiled(fabric('#2a2c31'), 6, 3), roughness: 1, envMapIntensity: .05 }),
    mug: new THREE.MeshPhysicalMaterial({ color: 0x1b1c1f, roughness: .3, clearcoat: .7, envMapIntensity: .7 }),
    coffee: new THREE.MeshStandardMaterial({ color: 0x1a0d06, roughness: .15 }),
    leather: new THREE.MeshStandardMaterial({ color: 0x1a1512, roughness: .7, envMapIntensity: .3 }),
    glass: new THREE.MeshStandardMaterial({ color: 0x0a0c10, metalness: .9, roughness: .06, transparent: true, opacity: .16, depthWrite: false, envMapIntensity: 1.2 }),
  };

  /* ---------- sala ---------- */
  const room = new THREE.Group(); scene.add(room);
  {
    const L = 6.2, z0 = BZ, zc = z0 + L / 2;
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(RX * 2, L), M.floor); floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0, zc); floor.receiveShadow = true; room.add(floor);
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(RX * 2, L), M.ceiling); ceil.rotation.x = Math.PI / 2; ceil.position.set(0, CH, zc); room.add(ceil);
    // paredes laterales: fieltro negro con listones de nogal
    for (const s of [-1, 1]) {
      const wall = new THREE.Mesh(new THREE.PlaneGeometry(L, CH), M.felt); wall.rotation.y = -s * Math.PI / 2; wall.position.set(s * RX, CH / 2, zc); room.add(wall);
      for (let z = z0 + .05; z < z0 + L - .1; z += .075) box(.022, CH, .032, M.slat, s * (RX - .012), CH / 2, z, room);
    }
    // dintel con los relojes y la cinta
    box(RX * 2, CH - HB, FZ - BZ, M.bulk, 0, (CH + HB) / 2, (FZ + BZ) / 2, room);
    box(RX * 2, .012, .02, M.alu, 0, HB - .006, FZ - .01, room);
    // ventanal: perfiles, vierteaguas y vidrio
    for (const x of [-GX, -GX / 3, GX / 3, GX]) box(.05, HB, .07, M.frame, x, HB / 2, BZ, room);
    box(GX * 2, .06, .1, M.frame, 0, .03, BZ, room);
    box(GX * 2, .04, .08, M.frame, 0, HB - .02, BZ, room);
    // a los lados del ventanal: fieltro y listones, como las paredes
    for (const s of [-1, 1]) {
      const pw = RX - GX, back = new THREE.Mesh(new THREE.PlaneGeometry(pw, HB), M.felt); back.position.set(s * (GX + pw / 2), HB / 2, BZ); room.add(back);
      for (let x = GX + .06; x < RX - .02; x += .075) box(.032, HB, .022, M.slat, s * x, HB / 2, BZ + .012, room);
    }
    // alfombra bajo la mesa
    const rug = new THREE.Mesh(new THREE.BoxGeometry(3.2, .008, 2.4), M.rug); rug.position.set(0, .004, -.35); rug.receiveShadow = true; room.add(rug);
  }
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(GX * 2, HB), M.glass); glass.position.set(0, HB / 2, BZ + .005); scene.add(glass);

  /* ---------- ciudad (lejos, para que tenga paralaje) ---------- */
  const CITY = { z: -16, w: 44, h: 22, cy: 1.4 };   // horizonte a la altura de los ojos
  let beacons = [];
  {
    const W = mobile ? 2048 : 4096, H = W / 2;
    let tops = [];
    const t = tex(W, H, (g, w, h) => { tops = drawCity(g, w, h); });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(CITY.w, CITY.h), new THREE.MeshBasicMaterial({ map: t, color: new THREE.Color(1.7, 1.65, 1.6), fog: false }));
    m.position.set(0, CITY.cy, CITY.z); scene.add(m);
    // balizas rojas en las azoteas de las torres (parpadean)
    const bm = new THREE.MeshBasicMaterial({ color: 0xff2a1a });
    beacons = tops.slice(0, 5).map(([u, v], i) => {
      const s = new THREE.Mesh(new THREE.SphereGeometry(.05, 8, 6), bm.clone());
      s.position.set((u - .5) * CITY.w, CITY.cy + (.5 - v) * CITY.h + .06, CITY.z + .1); s.userData.ph = i * 1.7; scene.add(s); return s;
    });
  }

  /* ---------- mesa ---------- */
  const desk = new THREE.Group(); scene.add(desk);
  {
    const DW = 2.5, DD = .85, dz = -.6;
    box(DW, .04, DD, M.desk, 0, DY - .02, dz, desk);
    box(DW, .012, .004, M.alu, 0, DY - .02, dz + DD / 2 + .002, desk);
    for (const s of [-1, 1]) box(.05, DY - .04, DD - .08, M.steel, s * (DW / 2 - .12), (DY - .04) / 2, dz, desk);
    box(DW - .3, .42, .02, M.steel, 0, DY - .26, dz - DD / 2 + .08, desk);   // faldón
    // tapete, teclado, ratón
    box(.92, .003, .4, M.mat, .04, DY + .0015, -.36, desk);
    box(.44, .016, .135, M.black, -.04, DY + .011, -.36, desk);
    const keys = tex(1024, 316, (g, w, h) => {
      g.fillStyle = '#0b0c0e'; g.fillRect(0, 0, w, h);
      const u = w / 15.4, rows = [[1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2], [1.5, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.5], [1.8, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.2], [2.3, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.7], [1.3, 1.3, 1.3, 6.2, 1.3, 1.3, 1.3, 1.3]];
      rows.forEach((row, j) => {
        let x = u * .2; row.forEach(k => {
          g.fillStyle = '#17181c'; g.beginPath(); g.roundRect(x + 3, 10 + j * (h - 14) / 5 + 3, k * u - 6, (h - 14) / 5 - 6, 7); g.fill();
          g.fillStyle = 'rgba(200,205,215,.35)'; g.fillRect(x + 12, 10 + j * (h - 14) / 5 + 14, 7, 7);
          x += k * u;
        });
      });
    });
    const kt = new THREE.Mesh(new THREE.PlaneGeometry(.43, .126), new THREE.MeshStandardMaterial({ map: keys, roughness: .6, envMapIntensity: .3 }));
    kt.rotation.x = -Math.PI / 2; kt.position.set(-.04, DY + .0195, -.36); scene.add(kt);
    const mouse = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), M.black); mouse.scale.set(.032, .016, .055); mouse.position.set(.36, DY + .004, -.34); mouse.castShadow = true; scene.add(mouse);
    // teléfono boca arriba, apagado
    const phone = roundBox(.074, .154, .008, .009, M.black); phone.rotation.x = -Math.PI / 2; phone.rotation.z = .18; phone.position.set(-.56, DY + .005, -.32); scene.add(phone);
    // libreta negra con goma y bolígrafo
    const nb = new THREE.Group(); nb.position.set(-.86, DY, -.4); nb.rotation.y = .12; scene.add(nb);
    box(.15, .016, .21, M.leather, 0, .008, 0, nb); box(.006, .017, .212, M.black, .055, .0085, 0, nb);
    nb.add(Object.assign(tube(V(-.04, .019, -.08), V(-.02, .019, .085), .004, .004, M.alu, 10)));
    // taza
    const mug = new THREE.Group(); mug.position.set(.72, DY, -.46); scene.add(mug);
    const body = new THREE.Mesh(new THREE.CylinderGeometry(.041, .037, .095, 32, 1, true), M.mug); body.position.y = .0475; mug.add(body);
    const inner = new THREE.Mesh(new THREE.CylinderGeometry(.037, .034, .09, 32, 1, true), M.mug); inner.material = M.mug.clone(); inner.material.side = THREE.BackSide; inner.position.y = .05; mug.add(inner);
    const bot = new THREE.Mesh(new THREE.CircleGeometry(.037, 32), M.mug); bot.rotation.x = -Math.PI / 2; bot.position.y = .001; mug.add(bot);
    const cof = new THREE.Mesh(new THREE.CircleGeometry(.037, 32), M.coffee); cof.rotation.x = -Math.PI / 2; cof.position.y = .078; mug.add(cof);
    const handle = new THREE.Mesh(new THREE.TorusGeometry(.024, .007, 10, 24, Math.PI), M.mug); handle.rotation.z = -Math.PI / 2; handle.position.set(.041, .05, 0); mug.add(handle);
    mug.traverse(o => { if (o.isMesh) o.castShadow = true; });
  }

  /* ---------- muro de pantallas 3×2 ---------- */
  const PW = .60, PHt = .3375, BW = PW + .022, BH = PHt + .024;
  const screens = [];
  function monitor(map, x, y, z, ry, rx) {
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.order = 'YXZ'; g.rotation.set(rx, ry, 0); scene.add(g);
    const b = roundBox(BW, BH, .022, .006, M.bezel); g.add(b);
    box(BW * .55, BH * .6, .03, M.bezel, 0, 0, -.025, g);
    const s = new THREE.Mesh(new THREE.PlaneGeometry(PW, PHt), screenMat(map, 1.25)); s.position.z = .0115; g.add(s);
    screens.push(s); return g;
  }
  const maps = {};
  const mk = (key, draw) => { maps[key] = tex(SW, SH, draw); return maps[key]; };
  const EU = makeCandles(3, 80, 1.0842, .0009), GB = makeCandles(11, 80, 1.2714, .0011), JP = makeCandles(7, 140, 151.32, .06);
  const live = { cs: JP, dec: 3, pair: 'USD/JPY', tf: '5 min', times: ['10:00', '10:30', '11:00', '11:30', '12:00', '12:30'] };
  const book = makeBook(4);
  mk('eu', g => drawChart(g, { pair: 'EUR/USD', tf: '1 hora', cs: EU, dec: 5, times: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie'] }));
  mk('heat', g => drawHeat(g));
  mk('gb', g => drawChart(g, { pair: 'GBP/USD', tf: '15 min', cs: GB, dec: 5, times: ['08:00', '10:00', '12:00', '14:00', '16:00'] }));
  mk('book', g => drawBook(g, book, 1.08425, 5));
  mk('main', g => drawMain(g, live));
  mk('watch', g => drawWatch(g));
  // dos montajes: 3×2 en pantallas apaisadas (ordenador) y 2×3 en vertical (móvil), para que en el móvil se vea más grande
  const Z0 = -.82, ROW = BH + .008, Y0 = DY + .14 + BH / 2;
  const LAYOUT = {
    wide: (() => {
      const A = .42, sx = BW / 2 + .003 + Math.cos(A) * BW / 2, sz = Math.sin(A) * BW / 2, Y1 = Y0 + ROW;
      return { cols: [[-sx, Z0 + sz, A], [0, Z0, 0], [sx, Z0 + sz, -A]], rows: [[Y0, 0], [Y1, .07]], top: Y1, order: ['book', 'main', 'watch', 'eu', 'heat', 'gb'], arm: sx, armZ: sz };
    })(),
    tall: (() => {
      const A = .14, sx = BW / 2 + .004, Y = DY + .07 + BH / 2;
      return { cols: [[-sx, Z0 + .03, A], [sx, Z0 + .03, -A]], rows: [[Y, 0], [Y + ROW, .05], [Y + ROW * 2, .11]], top: Y + ROW * 2, order: ['main', 'watch', 'heat', 'book', 'eu', 'gb'], arm: sx, armZ: .03 };
    })(),
  };
  const mons = {}; ['eu', 'heat', 'gb', 'book', 'main', 'watch'].forEach(k => { mons[k] = monitor(maps[k], 0, 0, 0, 0, 0); });
  const stands = {};
  function buildStand(L) {
    const g = new THREE.Group(); scene.add(g);
    g.add(tube(V(0, DY, Z0 - .1), V(0, L.top + .12, Z0 - .1), .022, .022, M.alu, 20));
    const base = new THREE.Mesh(new THREE.CylinderGeometry(.11, .12, .014, 32), M.alu); base.position.set(0, DY + .007, Z0 - .1); g.add(base);
    for (const [y] of L.rows) {
      box(.4, .035, .03, M.steel, 0, y, Z0 - .07, g);
      for (const s of [-1, 1]) g.add(tube(V(s * .16, y, Z0 - .07), V(s * (L.arm - .05), y, Z0 + L.armZ - .07), .012, .012, M.steel, 10));
    }
    g.traverse(o => { if (o.isMesh) o.castShadow = true; });
    mergeStatic(g); return g;
  }

  /* ---------- dintel: relojes, rótulos y cinta ---------- */
  const clocks = [], clockGroups = [];
  {
    const dial = tex(512, 512, (g, w) => drawDial(g, w));
    const xs = [-1.2, -.4, .4, 1.2], cy = HB + .31, r = .09;
    const handM = new THREE.MeshStandardMaterial({ color: 0xeae6dc, roughness: .4, emissive: 0x2a2924 });
    const secM = new THREE.MeshStandardMaterial({ color: 0xe0402a, roughness: .4, emissive: 0x401008 });
    CITIES.forEach((c, i) => {
      const g = new THREE.Group(); g.position.set(xs[i], cy, FZ + .004); scene.add(g); clockGroups.push(g);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(r + .006, .007, 12, 64), M.alu); g.add(ring);
      const face = new THREE.Mesh(new THREE.CircleGeometry(r, 64), new THREE.MeshStandardMaterial({ map: dial, roughness: .5, emissive: 0xffffff, emissiveMap: dial, emissiveIntensity: .25 })); g.add(face);
      const hand = (len, wd, m, z) => { const p = new THREE.Group(); p.position.z = z; const h = new THREE.Mesh(new THREE.BoxGeometry(wd, len + .015, .002), m); h.position.y = len / 2 - .015; p.add(h); g.add(p); return p; };
      const hh = hand(r * .52, .007, handM, .004), mm = hand(r * .78, .0045, handM, .006), ss = hand(r * .86, .0018, secM, .008);
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(.006, .006, .004, 16), secM); cap.rotation.x = Math.PI / 2; cap.position.z = .01; g.add(cap);
      const lt = tex(512, 80, (gg, w, h) => drawLabel(gg, w, h, c.name));
      const lab = new THREE.Mesh(new THREE.PlaneGeometry(.32, .05), new THREE.MeshBasicMaterial({ map: lt, transparent: true, color: new THREE.Color(.85, .85, .85) }));
      lab.position.set(.012, -r - .06, -.001); g.add(lab);
      // piloto de sesión abierta
      const dot = new THREE.Mesh(new THREE.CircleGeometry(.009, 20), new THREE.MeshBasicMaterial({ color: 0x333333 }));
      dot.position.set(-.15, -r - .06, -.001); g.add(dot);
      clocks.push({ ...c, hh, mm, ss, dot, off: 0 });
    });
    // cinta de cotizaciones a lo ancho del dintel
    const TH = 96, TW = tickerWidth(TH);
    const tt = tex(TW, TH, (g, w, h) => drawTicker(g, w, h));
    tt.wrapS = THREE.RepeatWrapping; tt.repeat.x = (RX * 2 - .1) / .062 * TH / TW;
    const tape = new THREE.Mesh(new THREE.PlaneGeometry(RX * 2 - .1, .062), new THREE.MeshBasicMaterial({ map: tt, color: new THREE.Color(1.5, 1.5, 1.5) }));
    tape.position.set(0, HB + .065, FZ + .007); scene.add(tape);
    box(RX * 2 - .08, .085, .008, M.black, 0, HB + .065, FZ + .002, scene);
    clocks.tape = tt;
  }
  // hora de cada ciudad: desfase respecto a UTC (se recalcula cada minuto, por los cambios de horario)
  function zoneOffsets() {
    const now = new Date();
    clocks.forEach(c => {
      try {
        const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: c.tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', weekday: 'short' }).formatToParts(now).map(x => [x.type, x.value]));
        const local = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute);
        c.off = Math.round((local - now.getTime()) / 60000) * 60000;
        const h = +p.hour, wk = !['Sat', 'Sun'].includes(p.weekday);
        const open = wk && h >= c.open[0] && h < c.open[1];
        c.dot.material.color.setHex(open ? 0x36d39a : 0x3a3c40);
      } catch (e) { c.off = 0; }
    });
  }
  zoneOffsets();
  let zoneT = 0;
  function tickClocks() {
    const now = Date.now();
    clocks.forEach(c => {
      const d = new Date(now + c.off), s = d.getUTCSeconds() + d.getUTCMilliseconds() / 1000, m = d.getUTCMinutes() + s / 60, h = (d.getUTCHours() % 12) + m / 60;
      c.ss.rotation.z = -s / 60 * Math.PI * 2; c.mm.rotation.z = -m / 60 * Math.PI * 2; c.hh.rotation.z = -h / 12 * Math.PI * 2;
    });
  }

  /* ---------- luces ---------- */
  // resplandor del muro de pantallas sobre la mesa
  const glow = rectLight(0xbfd6ff, 3.2, 1.9, .7); scene.add(glow);

  /* ---------- variante según la forma de la pantalla ---------- */
  let variant = null;
  function setVariant(narrow) {
    if (narrow === variant) return; variant = narrow;
    const L = narrow ? LAYOUT.tall : LAYOUT.wide, nc = L.cols.length;
    L.order.forEach((k, i) => {
      const [x, z, ry] = L.cols[i % nc], [y, rx] = L.rows[Math.floor(i / nc)];
      mons[k].position.set(x, y, z); mons[k].rotation.set(rx, ry, 0);
    });
    if (!stands[narrow]) stands[narrow] = buildStand(L);
    Object.entries(stands).forEach(([kk, g]) => { g.visible = String(narrow) === kk; });
    // relojes más juntos en vertical para que quepan los cuatro
    const xs = narrow ? [-.69, -.23, .23, .69] : [-1.2, -.4, .4, 1.2];
    clockGroups.forEach((g, i) => { g.position.x = xs[i]; });
    const h = L.top - L.rows[0][0] + BH;
    glow.width = narrow ? 1.3 : 1.9; glow.height = h * .8;
    glow.position.set(0, (L.rows[0][0] + L.top) / 2, Z0 + .07); glow.lookAt(0, DY - .1, .6);
  }
  setVariant(innerWidth < 760 || innerWidth / innerHeight < 1);
  // focos empotrados en el techo
  const downs = [];
  for (const x of [-1.1, 0, 1.1]) {
    const d = new THREE.Mesh(new THREE.CircleGeometry(.045, 24), new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 2.6, 2) }));
    d.rotation.x = Math.PI / 2; d.position.set(x, CH - .002, -.25); scene.add(d); downs.push(d);
    const ring = new THREE.Mesh(new THREE.RingGeometry(.045, .06, 24), M.alu); ring.rotation.x = Math.PI / 2; ring.position.set(x, CH - .003, -.25); scene.add(ring);
  }
  const key = new THREE.SpotLight(0xffd2a0, 14, 0, .66, .85, 2);
  key.position.set(0, CH - .02, -.25); key.target.position.set(0, DY, -.45);
  key.castShadow = true; key.shadow.mapSize.set(mobile ? 1024 : 2048, mobile ? 1024 : 2048); key.shadow.radius = 5; key.shadow.bias = -.0002; key.shadow.normalBias = .004; key.shadow.camera.near = .6; key.shadow.camera.far = 4;
  scene.add(key, key.target);
  for (const s of [-1, 1]) {
    const sp = new THREE.SpotLight(0xffc890, 7, 0, .6, .9, 2); sp.position.set(s * 1.1, CH - .02, -.25); sp.target.position.set(s * 1.25, DY, -.5); scene.add(sp, sp.target);
    // bañadores que rozan los listones de las paredes
    const ww = new THREE.SpotLight(0xffb878, 6, 0, .5, 1, 2); ww.position.set(s * (GX + .28), CH - .6, -1.2); ww.target.position.set(s * (GX + .3), 0, BZ); scene.add(ww, ww.target);
  }
  // tira LED bajo el dintel, sobre el vidrio
  {
    const strip = new THREE.Mesh(new THREE.PlaneGeometry(GX * 2, .012), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 1.9, 1.5) }));
    strip.rotation.x = Math.PI / 2; strip.position.set(0, HB - .002, FZ - .03); scene.add(strip);
  }
  scene.add(new THREE.HemisphereLight(0x6a7aa0, 0x1a130e, .4));

  mergeStatic(room); mergeStatic(desk);

  /* ---------- cámara: plano fijo con un leve paralaje ---------- */
  let W = 1, H = 1;
  const base = { p: V(), l: V() }, par = { x: 0, y: 0, tx: 0, ty: 0 };
  function frame() {
    const asp = W / H, narrow = W < 760 || asp < 1;
    // lo que debe caber: mesa y pantallas a lo ancho; del suelo cercano a los relojes a lo alto
    const fov = narrow ? 50 : 38, c = narrow ? V(0, 1.5, -1.1) : V(0, 1.38, -1.15);
    const w = narrow ? 1.62 : 3.1, h = narrow ? 2.1 : 2.2;
    const tn = Math.tan(fov / 2 * Math.PI / 180), d = Math.max(h / 2 / tn, w / 2 / (tn * asp));
    const n = V(0, narrow ? .12 : .16, 1).normalize();
    base.p.copy(c).addScaledVector(n, d); base.l.copy(c);
    camera.fov = fov; camera.updateProjectionMatrix();
  }
  function apply(t) {
    const drift = Math.sin(t * .23) * .02, lift = Math.sin(t * .17 + 1) * .012;
    camera.position.set(base.p.x + par.x * .12 + drift, base.p.y + par.y * .06 + lift, base.p.z);
    camera.lookAt(base.l.x + par.x * .03, base.l.y, base.l.z);
  }

  /* ---------- animación: precio en directo, libro y cinta ---------- */
  let liveT = 0, bookT = 0, candleT = 0, t0 = 0;
  const lr = rng(91);
  function tickLive(dt) {
    liveT += dt; candleT += dt; bookT += dt;
    if (liveT > .35) {
      liveT = 0; const c = JP[JP.length - 1];
      c.c += (lr() - .5) * .03; c.h = Math.max(c.h, c.c); c.l = Math.min(c.l, c.c); c.v += lr() * .05;
      if (candleT > 6) { candleT = 0; JP.shift(); JP.push({ o: c.c, h: c.c, l: c.c, c: c.c, v: .2 }); }
      const t = maps.main; t.userData.g.setTransform(1, 0, 0, 1, 0, 0); drawMain(t.userData.g, live); t.needsUpdate = true;
    }
    if (bookT > .5) { bookT = 0; tickBook(book); const t = maps.book; drawBook(t.userData.g, book, 1.08425, 5); t.needsUpdate = true; }
  }

  const roomAPI = {
    scene, camera,
    look: { exposure: 1.15, bloom: .06, thr: [1.3, .7], vig: .2, grain: 0, lift: 1, tint: [1, 1, 1.02], ao: [.12, .6], aoMix: 1, dof: [0, 2, 0], edge: 0, fx: [0, 0], soft: 0, sharp: .3 },
    staticShadows: true,
    resize(w, h) { W = w; H = h; setVariant(w < 760 || w / h < 1); frame(); apply(t0); },
    update(dt, t) {
      t0 = t;
      par.x = damp(par.x, par.tx, 3, dt); par.y = damp(par.y, par.ty, 3, dt);
      apply(t);
      tickClocks();
      if ((zoneT += dt) > 60) { zoneT = 0; zoneOffsets(); }
      clocks.tape.offset.x = (clocks.tape.offset.x + dt * .035) % 1;
      beacons.forEach(b => { const on = (Math.sin(t * 2.2 + b.userData.ph) > .6) ? 1 : .12; b.material.color.setRGB(2.4 * on, .35 * on, .2 * on); });
      if (dt > 0) tickLive(dt);
    },
    pointer(type, e) {
      if (type === 'move' && e.pointerType === 'mouse') { par.tx = clamp(e.clientX / W * 2 - 1, -1, 1); par.ty = clamp(-(e.clientY / H * 2 - 1), -1, 1); }
    },
    enter() { par.x = par.y = par.tx = par.ty = 0; frame(); },
    lowQuality() { key.shadow.mapSize.set(1024, 1024); if (key.shadow.map) { key.shadow.map.dispose(); key.shadow.map = null; } },
  };
  return roomAPI;
}
