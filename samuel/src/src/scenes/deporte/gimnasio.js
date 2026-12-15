// Deporte: sala de entrenamiento en casa, de madrugada. A la izquierda una cinta de correr; a la derecha una bici
// de carretera sobre un rodillo de transmisión directa, con su ventilador y una tele delante.
// 0 vista general · 1 ciclismo (te subes a la bici y se enciende la tele) · 2 carrera (te subes a la cinta y se
// enciende su pantalla). De momento las pantallas solo dicen «Próximamente».
import * as THREE from 'three';
import { rng, canvasTex, ease, clamp, damp } from '../../core/util.js';
import { concrete, plaster, fabric, brushed, carbon, tiled, box, roundBox, tube, roomEnv } from '../../core/real.js';
import { rectLight } from '../../core/arealight.js';
import { mergeStatic } from '../../core/merge.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);

/* medidas (metros) */
const CH = 2.6;            // techo
const BZ = -2.3;           // pared del fondo
const RX = 2.6;            // paredes laterales (±)
const BX = 1.05, BZ0 = -.15;   // bici: centro y posición del rodillo
const TX = -1.15;          // cinta
const TVZ = -1.75;         // tele delante de la bici

const HAND = '"Oswald", "Arial Narrow", sans-serif', SANS = '"Geist", ui-sans-serif, system-ui, sans-serif';

async function fontsReady() {
  if (!document.fonts) return;
  const list = ['600 60px Oswald', '500 40px Oswald', '500 30px Geist'].map(s => document.fonts.load(s).catch(() => 0));
  await Promise.race([Promise.all(list), new Promise(r => setTimeout(r, 3000))]);
}

/* pantalla encendida: de momento solo «Próximamente» */
function drawSoon(g, w, h, kind, accent) {
  const bg = g.createLinearGradient(0, 0, w, h); bg.addColorStop(0, '#0d1117'); bg.addColorStop(1, '#141a22');
  g.fillStyle = bg; g.fillRect(0, 0, w, h);
  // trazo suave de fondo: un perfil (bici) o una pista (carrera)
  g.strokeStyle = 'rgba(255,255,255,.05)'; g.lineWidth = h * .012;
  if (kind === 'bici') {
    g.beginPath(); const r = rng(5); let y = h * .78; g.moveTo(0, y);
    for (let x = 0; x <= w; x += w / 40) { y = Math.max(h * .55, Math.min(h * .9, y + (r() - .45) * h * .05)); g.lineTo(x, y); } g.stroke();
  } else {
    g.beginPath(); g.ellipse(w / 2, h * .52, w * .38, h * .3, 0, 0, 7); g.stroke();
    g.beginPath(); g.ellipse(w / 2, h * .52, w * .33, h * .24, 0, 0, 7); g.stroke();
  }
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillStyle = accent; g.font = `500 ${h * .06}px ${HAND}`;
  if ('letterSpacing' in g) g.letterSpacing = `${h * .02}px`;
  g.fillText(kind === 'bici' ? 'CICLISMO' : 'CARRERA', w / 2, h * .33);
  g.fillStyle = '#f1ece2'; g.font = `600 ${h * .16}px ${HAND}`;
  if ('letterSpacing' in g) g.letterSpacing = `${h * .012}px`;
  g.fillText('PRÓXIMAMENTE', w / 2, h * .5);
  g.fillStyle = accent; g.fillRect(w / 2 - h * .06, h * .64, h * .12, h * .008);
  if ('letterSpacing' in g) g.letterSpacing = '0px';
}

export async function createGimnasio(ctx) {
  const { renderer, mobile } = ctx;
  await fontsReady();
  const ANISO = renderer.capabilities.getMaxAnisotropy();
  const tex = (w, h, draw) => { const t = canvasTex(w, h, draw); t.anisotropy = ANISO; return t; };

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0b0c0e);
  scene.environment = roomEnv(renderer); scene.environmentIntensity = .22;
  const camera = new THREE.PerspectiveCamera(42, 1, .03, 40);
  const R = rng(13);

  /* ---------- materiales ---------- */
  const rubberTex = tex(512, 512, (g, w) => {
    g.fillStyle = '#17181a'; g.fillRect(0, 0, w, w);
    const r = rng(3); for (let i = 0; i < 5000; i++) { g.fillStyle = r() < .5 ? 'rgba(255,255,255,.05)' : 'rgba(0,0,0,.25)'; g.fillRect(r() * w, r() * w, 2, 2); }
    g.fillStyle = '#0b0c0d'; g.fillRect(0, 0, w, 3); g.fillRect(0, 0, 3, w);
  });
  rubberTex.wrapS = rubberTex.wrapT = THREE.RepeatWrapping; rubberTex.repeat.set(4.6, 3);
  const beltTex = tex(256, 1024, (g, w, h) => {
    g.fillStyle = '#121314'; g.fillRect(0, 0, w, h);
    const r = rng(9); for (let i = 0; i < 2500; i++) { g.fillStyle = 'rgba(255,255,255,.035)'; g.fillRect(r() * w, r() * h, 2, 1); }
    g.strokeStyle = 'rgba(255,255,255,.05)'; g.lineWidth = 2; for (let y = 0; y < h; y += 26) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y + 30); g.stroke(); }
  });
  beltTex.wrapS = beltTex.wrapT = THREE.RepeatWrapping; beltTex.repeat.set(1, 2);
  const M = {
    floor: new THREE.MeshStandardMaterial({ ...tiled(concrete(.9), 3, 3), roughness: .55, envMapIntensity: .35 }),
    rubber: new THREE.MeshStandardMaterial({ map: rubberTex, roughness: .95, envMapIntensity: .1 }),
    back: new THREE.MeshStandardMaterial({ ...tiled(plaster('#3b4249', 3), 3, 2), roughness: .95, envMapIntensity: .15 }),
    side: new THREE.MeshStandardMaterial({ ...tiled(plaster('#c9c3b8', 4), 3, 2), roughness: .95, envMapIntensity: .15 }),
    ceiling: new THREE.MeshStandardMaterial({ color: 0x2a2b2d, roughness: 1 }),
    frame: new THREE.MeshPhysicalMaterial({ color: 0xb8501e, metalness: .3, roughness: .35, clearcoat: 1, clearcoatRoughness: .08, envMapIntensity: .9 }),
    black: new THREE.MeshStandardMaterial({ color: 0x0f1012, roughness: .45, envMapIntensity: .5 }),
    matte: new THREE.MeshStandardMaterial({ color: 0x1a1b1e, roughness: .75, envMapIntensity: .3 }),
    carbon: new THREE.MeshStandardMaterial({ ...carbon(), roughness: .3, metalness: .2, envMapIntensity: .8 }),
    tyre: new THREE.MeshStandardMaterial({ color: 0x141414, roughness: .85 }),
    alu: new THREE.MeshStandardMaterial({ color: 0xb3b6ba, metalness: 1, roughness: .32, roughnessMap: brushed().roughnessMap, envMapIntensity: .8 }),
    steel: new THREE.MeshStandardMaterial({ color: 0x2a2c30, metalness: .7, roughness: .4, envMapIntensity: .6 }),
    plastic: new THREE.MeshStandardMaterial({ color: 0x24262a, roughness: .5, envMapIntensity: .5 }),
    belt: new THREE.MeshStandardMaterial({ map: beltTex, roughness: .85, envMapIntensity: .1 }),
    towel: new THREE.MeshStandardMaterial({ ...tiled(fabric('#8e9196'), 3, 3), roughness: 1, side: THREE.DoubleSide }),
    bottle: new THREE.MeshPhysicalMaterial({ color: 0xe9ece8, roughness: .35, transmission: 0, clearcoat: .3, envMapIntensity: .6 }),
    accent: new THREE.MeshStandardMaterial({ color: 0xb97a1f, roughness: .45, envMapIntensity: .5 }),
    wood: new THREE.MeshStandardMaterial({ color: 0x8a6a4a, roughness: .6, envMapIntensity: .3 }),
    iron: new THREE.MeshStandardMaterial({ color: 0x1c1d1f, metalness: .5, roughness: .55, envMapIntensity: .5 }),
  };

  /* ---------- sala ---------- */
  const room = new THREE.Group(); scene.add(room);
  const L = 9.5, zc = BZ + L / 2;
  {
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(RX * 2, L), M.floor); floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0, zc); floor.receiveShadow = true; room.add(floor);
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(RX * 2, L), M.ceiling); ceil.rotation.x = Math.PI / 2; ceil.position.set(0, CH, zc); room.add(ceil);
    const back = new THREE.Mesh(new THREE.PlaneGeometry(RX * 2, CH), M.back); back.position.set(0, CH / 2, BZ); back.receiveShadow = true; room.add(back);
    // pared derecha entera; la izquierda con una ventana grande
    const right = new THREE.Mesh(new THREE.PlaneGeometry(L, CH), M.side); right.rotation.y = -Math.PI / 2; right.position.set(RX, CH / 2, zc); right.receiveShadow = true; room.add(right);
    const W0 = -1.7, W1 = .3, Y0 = .85, Y1 = 2.25;   // hueco de la ventana (z y alturas)
    const seg = (z0, z1, y0, y1) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(z1 - z0, y1 - y0), M.side); m.rotation.y = Math.PI / 2; m.position.set(-RX, (y0 + y1) / 2, (z0 + z1) / 2); m.receiveShadow = true; room.add(m); };
    seg(BZ, W0, 0, CH); seg(W1, BZ + L, 0, CH); seg(W0, W1, 0, Y0); seg(W0, W1, Y1, CH);
    // marco y parteluz
    for (const z of [W0, (W0 + W1) / 2, W1]) box(.08, Y1 - Y0, .05, M.black, -RX + .02, (Y0 + Y1) / 2, z, room);
    for (const y of [Y0, Y1]) box(.08, .05, W1 - W0 + .05, M.black, -RX + .02, y, (W0 + W1) / 2, room);
    box(.16, .03, W1 - W0 + .1, M.side, -RX + .08, Y0 - .015, (W0 + W1) / 2, room);   // alféizar
    // zócalo
    box(RX * 2, .08, .012, M.matte, 0, .04, BZ + .006, room);
    // suelo de caucho bajo las máquinas
    const mat = new THREE.Mesh(new THREE.BoxGeometry(4.8, .012, 3.1), M.rubber); mat.position.set(0, .006, -.8); mat.receiveShadow = true; room.add(mat);
    // exterior: amanecer sobre árboles
    const out = tex(1024, 512, (g, w, h) => {
      const sky = g.createLinearGradient(0, 0, 0, h * .7); sky.addColorStop(0, '#6d8db3'); sky.addColorStop(.55, '#c3ccd5'); sky.addColorStop(1, '#f4d6b0');
      g.fillStyle = sky; g.fillRect(0, 0, w, h);
      const r = rng(21);
      // copas hechas de muchas hojas pequeñas: de lejos (claras, azuladas) a cerca (oscuras)
      const trees = (base, size, cols, n) => {
        for (let i = 0; i < n; i++) {
          const x = r() * w, s = size * (.6 + r() * .8), cy = base - s * .7;
          for (let j = 0; j < 46; j++) {
            const a = r() * Math.PI * 2, d = Math.sqrt(r()), px = x + Math.cos(a) * d * s * .6, py = cy + Math.sin(a) * d * s * .8;
            g.fillStyle = cols[(r() * cols.length) | 0]; g.beginPath(); g.arc(px, py, s * (.08 + r() * .1), 0, 7); g.fill();
          }
        }
        g.fillStyle = cols[cols.length - 1]; g.fillRect(0, base - size * .05, w, h);
      };
      trees(h * .7, h * .07, ['#8a9a9a', '#7b8c8c', '#71817f'], 90);
      trees(h * .78, h * .11, ['#5d7066', '#53665b', '#485a50'], 60);
      trees(h * .9, h * .17, ['#3d5045', '#33463b', '#2a3a31'], 34);
    });
    const ex = new THREE.Mesh(new THREE.PlaneGeometry(32, 8), new THREE.MeshBasicMaterial({ map: out, color: new THREE.Color(1.3, 1.3, 1.3) }));
    ex.rotation.y = Math.PI / 2; ex.position.set(-RX - 6, 1.2, (W0 + W1) / 2); scene.add(ex);
    const win = rectLight(0xdbe6f5, 8, W1 - W0, Y1 - Y0); win.position.set(-RX + .02, (Y0 + Y1) / 2, (W0 + W1) / 2); win.lookAt(0, (Y0 + Y1) / 2 - .4, (W0 + W1) / 2); scene.add(win);
  }

  /* ---------- pared del fondo: lámina con un perfil, medallas y una balda ---------- */
  {
    const poster = tex(600, 800, (g, w, h) => {
      g.fillStyle = '#ede8dd'; g.fillRect(0, 0, w, h);
      const r = rng(17), pts = []; let y = .62;
      for (let i = 0; i <= 80; i++) { y = Math.max(.22, Math.min(.74, y + (r() - .52) * .05)); pts.push([60 + i / 80 * (w - 120), h * y]); }
      g.fillStyle = '#b97a1f'; g.beginPath(); g.moveTo(60, h * .8); pts.forEach(([x, yy]) => g.lineTo(x, yy)); g.lineTo(w - 60, h * .8); g.fill();
      g.strokeStyle = '#2a2620'; g.lineWidth = 3; g.beginPath(); pts.forEach(([x, yy], i) => i ? g.lineTo(x, yy) : g.moveTo(x, yy)); g.stroke();
      g.fillStyle = '#2a2620'; for (let i = 0; i <= 8; i++) g.fillRect(60 + i / 8 * (w - 120), h * .8, 2, 12);
      g.fillRect(60, h * .8, w - 120, 2);
    });
    const pg = new THREE.Group(); pg.position.set(-.05, 1.55, BZ + .012); scene.add(pg);
    box(.64, .84, .025, M.black, 0, 0, 0, pg);
    const pm = new THREE.Mesh(new THREE.PlaneGeometry(.56, .76), new THREE.MeshStandardMaterial({ map: poster, roughness: .8 })); pm.position.z = .014; pg.add(pm);
    // medallas colgadas de una tabla
    const mb = new THREE.Group(); mb.position.set(-1.15, 1.95, BZ + .015); scene.add(mb);
    box(.9, .07, .025, M.wood, 0, 0, 0, mb);
    const ribbons = [0xb4382c, 0x2c4f86, 0x2f6e5a, 0xb97a1f];
    [-.3, -.1, .1, .3].forEach((x, i) => {
      const len = .2 + R() * .12;
      const rib = new THREE.Mesh(new THREE.PlaneGeometry(.035, len), new THREE.MeshStandardMaterial({ color: ribbons[i], roughness: .7, side: THREE.DoubleSide }));
      rib.position.set(x, -.03 - len / 2, .016 + i * .001); rib.rotation.z = (R() - .5) * .08; mb.add(rib);
      const md = new THREE.Mesh(new THREE.CylinderGeometry(.035, .035, .006, 32), i === 3 ? M.accent : M.alu); md.rotation.x = Math.PI / 2; md.position.set(x + Math.sin(rib.rotation.z) * len, -.06 - len, .02); mb.add(md);
    });
    // balda a la derecha con casco y botes
    const sh = new THREE.Group(); sh.position.set(2.05, 1.45, BZ + .13); scene.add(sh);
    box(.75, .025, .24, M.wood, 0, 0, 0, sh);
    const helmet = new THREE.Mesh(new THREE.SphereGeometry(.13, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), M.frame); helmet.scale.set(.85, .8, 1.15); helmet.position.set(-.18, .013, 0); sh.add(helmet);
    for (const [x, c] of [[.12, 0xe9ece8], [.22, 0x1d1e20]]) { const b = new THREE.Mesh(new THREE.CylinderGeometry(.037, .037, .2, 24), new THREE.MeshStandardMaterial({ color: c, roughness: .4 })); b.position.set(x, .113, 0); sh.add(b); }
    box(.12, .08, .17, M.towel, .02, .053, 0, sh);
    shadowsOn(sh); shadowsOn(mb);
  }

  /* ---------- cinta de correr ---------- */
  const tread = new THREE.Group(); tread.position.set(TX, 0, 0); scene.add(tread);
  let console_ = null, tScreen = null;
  {
    const Z0 = -1.45, Z1 = .35, DH = .2;
    for (const s of [-1, 1]) {
      box(.09, .13, Z1 - Z0, M.black, s * .37, .085, (Z0 + Z1) / 2, tread);           // largueros
      box(.1, .012, Z1 - Z0 - .45, M.plastic, s * .33, DH + .004, (Z0 + Z1) / 2 + .2, tread);   // reposapiés
      box(.06, .03, .1, M.black, s * .34, .015, Z1 - .08, tread); box(.06, .03, .1, M.black, s * .34, .015, Z0 + .1, tread);
    }
    box(.62, .04, Z1 - Z0 - .35, M.steel, 0, DH - .02, (Z0 + Z1) / 2 + .15, tread);
    const belt = new THREE.Mesh(new THREE.PlaneGeometry(.52, Z1 - Z0 - .4), M.belt); belt.rotation.x = -Math.PI / 2; belt.position.set(0, DH + .002, (Z0 + Z1) / 2 + .17); tread.add(belt);
    const hood = roundBox(.82, .2, .36, .04, M.matte); hood.position.set(0, .17, Z0 + .1); tread.add(hood);
    box(.74, .06, .05, M.plastic, 0, .13, Z1 - .02, tread);
    // postes y consola
    const top = V(0, 1.2, -1.3);
    for (const s of [-1, 1]) {
      tread.add(tube(V(s * .37, .2, Z0 + .12), V(s * .35, 1.1, -1.32), .028, .028, M.black, 14));
      tread.add(tube(V(s * .37, 1.07, -1.22), V(s * .37, 1.06, -.78), .016, .016, M.alu, 12));     // pasamanos
      tread.add(tube(V(s * .37, 1.06, -.78), V(s * .37, 1.02, -.72), .016, .016, M.black, 12));
    }
    console_ = new THREE.Group(); console_.position.copy(top); console_.rotation.x = -.62; tread.add(console_);
    const body = roundBox(.8, .4, .07, .025, M.matte); console_.add(body);
    // botones de velocidad e inclinación
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) box(.06, .045, .012, M.plastic, s * .35, .1 - i * .07, .036, console_);
    const key = new THREE.Mesh(new THREE.CylinderGeometry(.018, .018, .012, 20), new THREE.MeshStandardMaterial({ color: 0xc8322a, roughness: .5 })); key.rotation.x = Math.PI / 2; key.position.set(.35, -.15, .04); console_.add(key);
    tScreen = makeScreen(.56, .315, 1120, 630, 'carrera'); tScreen.mesh.position.set(-.01, .02, .0365); console_.add(tScreen.mesh);
    tread.userData.belt = belt;
    shadowsOn(tread);
  }

  /* ---------- bici en el rodillo ---------- */
  const bike = new THREE.Group(); bike.position.set(BX, 0, BZ0); scene.add(bike);
  const crank = new THREE.Group(), fly = new THREE.Group();
  {
    const AY = .37, WR = .335;
    const RA = V(0, AY, .5), FA = V(0, AY, -.49), BB = V(0, .3, .09), ST = V(0, .8, .238), SP = V(0, 1.0, .295), HB0 = V(0, .78, -.33), HT = V(0, .93, -.375), SE = V(0, .955, -.48);
    const add = m => { bike.add(m); return m; };
    add(tube(BB, HB0, .024, .022, M.frame, 16)); add(tube(BB, ST, .017, .017, M.frame, 14)); add(tube(ST, V(0, .9, -.365), .016, .017, M.frame, 14));
    add(tube(HB0.clone().add(V(0, -.02, .006)), HT.clone().add(V(0, .015, -.004)), .024, .022, M.frame, 16));
    for (const s of [-1, 1]) {
      add(tube(BB.clone().add(V(s * .035, 0, 0)), RA.clone().add(V(s * .065, 0, 0)), .012, .009, M.frame, 10));
      add(tube(ST.clone().add(V(s * .018, -.02, 0)), RA.clone().add(V(s * .065, .01, 0)), .009, .008, M.frame, 10));
      add(tube(HB0.clone().add(V(s * .03, 0, 0)), FA.clone().add(V(s * .05, 0, 0)), .016, .01, M.frame, 10));
    }
    add(tube(ST, SP, .0135, .0135, M.carbon, 14));
    add(tube(HT, SE, .017, .017, M.black, 14));
    add(tube(V(-.21, SE.y, SE.z), V(.21, SE.y, SE.z), .013, .013, M.black, 14));
    for (const s of [-1, 1]) {
      const c = new THREE.CatmullRomCurve3([V(s * .21, SE.y, SE.z), V(s * .215, SE.y + .002, SE.z - .08), V(s * .215, SE.y - .035, SE.z - .125), V(s * .215, SE.y - .1, SE.z - .11), V(s * .215, SE.y - .125, SE.z - .05)]);
      add(new THREE.Mesh(new THREE.TubeGeometry(c, 24, .0125, 10), M.black));
      const hood = roundBox(.032, .05, .07, .012, M.black); hood.position.set(s * .215, SE.y + .022, SE.z - .095); hood.rotation.x = -.3; add(hood);
    }
    const saddle = roundBox(.135, .04, .27, .018, M.black); saddle.position.copy(SP).add(V(0, .028, .015)); saddle.rotation.x = .04; add(saddle);
    // rueda delantera sobre el taco
    const fw = new THREE.Group(); fw.position.copy(FA); add(fw);
    const tyre = new THREE.Mesh(new THREE.TorusGeometry(WR - .013, .013, 10, 72), M.tyre); tyre.rotation.y = Math.PI / 2; fw.add(tyre);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(WR - .05, .024, 8, 72), M.carbon); rim.rotation.y = Math.PI / 2; rim.scale.z = .45; fw.add(rim);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(.02, .02, .1, 16), M.alu); hub.rotation.z = Math.PI / 2; fw.add(hub);
    for (let i = 0; i < 20; i++) { const a = i / 20 * Math.PI * 2, s = i % 2 ? 1 : -1; fw.add(tube(V(s * .03, 0, 0), V(0, Math.sin(a) * (WR - .07), Math.cos(a) * (WR - .07)), .0012, .0012, M.alu, 4)); }
    box(.24, .035, .3, M.black, 0, .0175, FA.z, bike);   // taco
    // rodillo de transmisión directa: cuerpo, volante de inercia, patas, casete y cadena
    const tr = roundBox(.13, .26, .44, .04, M.matte); tr.position.set(.0, .24, .52); add(tr);
    fly.position.set(.1, .3, .52); add(fly);
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(.2, .2, .045, 48), M.black); disc.rotation.z = Math.PI / 2; fly.add(disc);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(.2, .006, 6, 48), M.accent); ring.rotation.y = Math.PI / 2; ring.position.x = .024; fly.add(ring);
    for (let i = 0; i < 3; i++) { const sp = box(.004, .32, .03, M.steel, .025, 0, 0, fly); sp.rotation.x = i / 3 * Math.PI; }
    for (const z of [.3, .76]) box(.78, .035, .07, M.black, 0, .0175, z, bike);
    const cas = new THREE.Mesh(new THREE.CylinderGeometry(.045, .045, .04, 24), M.alu); cas.rotation.z = Math.PI / 2; cas.position.set(.06, AY, .5); add(cas);
    add(tube(V(.062, BB.y + .1, BB.z), V(.062, AY + .045, .5), .004, .004, M.steel, 6));
    add(tube(V(.062, BB.y - .1, BB.z), V(.062, AY - .045, .5), .004, .004, M.steel, 6));
    // bielas (giran al pedalear)
    crank.position.copy(BB); add(crank);
    const ch = new THREE.Mesh(new THREE.CylinderGeometry(.105, .105, .006, 48), M.steel); ch.rotation.z = Math.PI / 2; ch.position.x = .062; crank.add(ch);
    for (const s of [-1, 1]) {
      const arm = box(.014, .17, .032, M.black, s * .085, s * .085, 0, crank);
      box(.09, .018, .06, M.black, s * .135, s * .17, 0, crank);
    }
    // bidón en el tubo diagonal
    const mid = BB.clone().lerp(HB0, .5), dir = HB0.clone().sub(BB).normalize();
    const bt = new THREE.Mesh(new THREE.CylinderGeometry(.036, .036, .2, 24), M.bottle); bt.position.copy(mid).add(V(0, .045, .02)); bt.quaternion.setFromUnitVectors(V(0, 1, 0), dir); add(bt);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(.018, .025, .03, 16), M.accent); cap.position.copy(bt.position).addScaledVector(dir, .115); cap.quaternion.copy(bt.quaternion); add(cap);
    shadowsOn(bike);
  }

  /* ---------- tele en su soporte delante de la bici ---------- */
  let tv = null; const tvGroup = new THREE.Group();
  {
    const g = tvGroup; g.position.set(BX, 0, TVZ); scene.add(g);
    box(.62, .03, .45, M.black, 0, .015, 0, g);
    g.add(tube(V(0, .03, -.05), V(0, 1.2, -.05), .03, .03, M.alu, 16));
    const body = roundBox(1.47, .845, .045, .01, M.black); body.position.set(0, 1.36, 0); g.add(body);
    tv = makeScreen(1.43, .805, 1280, 720, 'bici'); tv.mesh.position.set(0, 1.36, .0235); g.add(tv.mesh);
    shadowsOn(g);
  }

  /* ---------- ventilador de pie ---------- */
  const blades = new THREE.Group(), fanGroup = new THREE.Group();
  {
    const g = fanGroup; g.position.set(BX + .92, 0, -1.2); scene.add(g);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(.17, .19, .03, 32), M.black); base.position.y = .015; g.add(base);
    g.add(tube(V(0, .03, 0), V(0, .95, 0), .016, .016, M.alu, 12));
    const head = new THREE.Group(); head.position.set(0, 1.02, 0); g.add(head);
    head.lookAt(V(BX, 1.3, .1));   // apunta al ciclista
    const cage = new THREE.Mesh(new THREE.TorusGeometry(.2, .008, 8, 48), M.alu); head.add(cage);
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI; const w = box(.4, .003, .003, M.alu, 0, 0, .04, head); w.rotation.z = a; }
    const motor = new THREE.Mesh(new THREE.CylinderGeometry(.07, .08, .12, 24), M.black); motor.rotation.x = Math.PI / 2; motor.position.z = -.08; head.add(motor);
    blades.position.z = .015; head.add(blades);
    for (let i = 0; i < 3; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(.075, .17, .004), new THREE.MeshStandardMaterial({ color: 0x9aa0a6, roughness: .4, transparent: true, opacity: .9 })); b.geometry.translate(0, .1, 0); b.rotation.z = i / 3 * Math.PI * 2; b.rotation.y = .3; blades.add(b); }
    const nose = new THREE.Mesh(new THREE.SphereGeometry(.03, 16, 10), M.black); nose.position.z = .02; head.add(nose);
    shadowsOn(g);
  }

  /* ---------- pesas y rodillo de espuma ---------- */
  {
    const kb = (x, z, s) => { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); const b = new THREE.Mesh(new THREE.SphereGeometry(.1 * s, 24, 16), M.iron); b.position.y = .095 * s; g.add(b); const h = new THREE.Mesh(new THREE.TorusGeometry(.06 * s, .014 * s, 10, 24, Math.PI), M.iron); h.position.y = .17 * s; g.add(h); shadowsOn(g); };
    kb(-.05, -1.9, 1); kb(.22, -1.95, .85);
    const roller = new THREE.Mesh(new THREE.CylinderGeometry(.075, .075, .45, 24), M.accent); roller.rotation.z = Math.PI / 2; roller.rotation.y = .4; roller.position.set(-.1, .087, -.1); roller.castShadow = true; scene.add(roller);
  }

  /* ---------- luces ---------- */
  for (const x of [TX, BX]) {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(.08, .03, 1.3), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 2.3, 2.1) })); bar.position.set(x, CH - .015, -.7); scene.add(bar);
    const a = rectLight(0xfff1e0, 12, .1, 1.3); a.position.set(x, CH - .03, -.7); a.lookAt(x, 0, -.7); scene.add(a);
  }
  const sun = new THREE.SpotLight(0xfff0dc, 26, 0, 1.0, .9, 2);
  sun.position.set(-.1, CH - .05, .2); sun.target.position.set(0, 0, -.9);
  sun.castShadow = true; sun.shadow.mapSize.set(mobile ? 1024 : 2048, mobile ? 1024 : 2048); sun.shadow.radius = 6; sun.shadow.bias = -.0002; sun.shadow.normalBias = .004; sun.shadow.camera.near = .5; sun.shadow.camera.far = 5;
  scene.add(sun, sun.target);
  scene.add(new THREE.HemisphereLight(0xc8d4e6, 0x2a241e, .5));

  // menos llamadas de dibujo: unir lo que no se mueve (las piezas que giran se apartan antes y se devuelven luego)
  mergeStatic(room);
  { const p = crank.parent; p.remove(crank, fly); mergeStatic(bike); p.add(crank, fly); }
  mergeStatic(tread); mergeStatic(tvGroup);
  { fanGroup.updateMatrixWorld(true); fanGroup.attach(blades); fanGroup.remove(blades); mergeStatic(fanGroup); fanGroup.add(blades); }

  /* ---------- pantallas: apagadas (cristal negro) o encendidas («Próximamente») ---------- */
  function makeScreen(w, h, pw, ph, kind) {
    const t = tex(pw, ph, (g, W, H) => drawSoon(g, W, H, kind, '#d9963a'));
    const mat = new THREE.MeshStandardMaterial({ color: 0x030405, roughness: .1, metalness: .2, envMapIntensity: 1, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 0 });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    return { mesh, mat, to: 0, k: 0 };
  }
  function powerScreen(s, dt) {
    if (s.to > s.k) s.k = Math.min(1, s.k + dt / .55); else s.k = Math.max(0, s.k - dt / .25);
    const k = s.k;
    // al encender: destello breve y luego se asienta
    const f = s.to ? (k < .25 ? k / .25 * 1.9 : 1.9 - (k - .25) / .75 * .6) : k * 1.3;
    s.mat.emissiveIntensity = f;
  }

  /* ---------- cámara ---------- */
  const MODES = [
    null,
    { eye: V(BX, 1.55, .05), look: V(BX, 1.04, TVZ), fitW: 1.7, fitD: 1.8, fov: 58, screen: tv },       // ciclismo: sentado en la bici
    { eye: V(TX, 1.84, -.36), look: V(TX, 1.1, -1.32), fitW: .95, fitD: 1.15, fov: 52, screen: tScreen },   // carrera: de pie en la cinta
  ];
  let W = 1, H = 1, mode = 0;
  const pose = { p: V(), l: V(), fov: 42 }, from = { p: V(), l: V(), fov: 42 }, to = { p: V(), l: V(), fov: 42 };
  let k = 1, dur = 1.4, arc = 0;
  const copy = (a, b) => { a.p.copy(b.p); a.l.copy(b.l); a.fov = b.fov; return a; };
  const narrow = () => W < 760 || W / H < 1;
  function shotFor(i, out) {
    const asp = W / H;
    if (i === 0) {
      const nw = narrow(), fov = nw ? 52 : 40, c = nw ? V(0, .72, -.8) : V(.05, .8, -.55);
      const w = nw ? 2.95 : 4.7, h = nw ? 2.2 : 2.75, n = V(.05, nw ? .55 : .26, 1).normalize();
      const tn = Math.tan(fov / 2 * Math.PI / 180), d = Math.max(h / 2 / tn, w / 2 / (tn * asp));
      out.p.copy(c).addScaledVector(n, d); out.l.copy(c); out.fov = fov; return out;
    }
    const m = MODES[i];
    out.p.copy(m.eye); out.l.copy(m.look);
    // en pantallas estrechas se abre el ángulo para que la pantalla quepa entera a lo ancho
    const hf = 2 * Math.atan(m.fitW / 2 / m.fitD), need = 2 * Math.atan(Math.tan(hf / 2) / asp) * 180 / Math.PI;
    out.fov = clamp(Math.max(m.fov, need), 30, 80);
    if (need > 80) {   // ni con 80° cabe: la cámara se echa un poco hacia atrás (como si te incorporases)
      const hmax = 2 * Math.atan(Math.tan(40 * Math.PI / 180) * asp), d = m.fitW / 2 / Math.tan(hmax / 2);
      const back = V().subVectors(m.eye, m.look).setY(0).normalize();
      out.p.addScaledVector(back, d - m.fitD);
    }
    return out;
  }
  function apply(t = 0) {
    camera.position.copy(pose.p); camera.fov = pose.fov; camera.updateProjectionMatrix();
    // al pedalear o correr: leve balanceo
    if (k >= 1 && mode === 1) { camera.position.x += Math.sin(t * 4.7) * .01; camera.position.y += Math.abs(Math.sin(t * 4.7)) * .006; }
    if (k >= 1 && mode === 2) { camera.position.y += Math.abs(Math.sin(t * 8.4)) * .022 - .011; camera.position.x += Math.sin(t * 4.2) * .008; }
    camera.lookAt(pose.l);
  }
  function go(i, instant = false) {
    i = clamp(i, 0, 2); const changed = i !== mode; mode = i;
    copy(from, pose); shotFor(i, to);
    MODES.forEach((m, j) => { if (m) m.screen.to = 0; });
    if (instant) { copy(pose, to); k = 1; apply(); }
    else { const dist = from.p.distanceTo(to.p); dur = clamp(.9 + dist * .3, 1, 1.8); arc = clamp(dist * .12, 0, .35); k = 0; }
    if (changed && api.onSection) api.onSection(i);
  }

  /* ---------- entrada ---------- */
  let wheelAcc = 0, lockUntil = 0, lastWheel = 0, lastAbs = 0, consumed = false, down = null;
  function step(dir) { const n = clamp(mode + dir, 0, 2); if (n !== mode) { go(n); lockUntil = performance.now() + 700; } }
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  const HITS = [null, [bike, tvGroup], [tread]];
  function hitAt(e) {
    const r = renderer.domElement.getBoundingClientRect();
    ndc.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); ray.setFromCamera(ndc, camera);
    let best = -1, bd = Infinity;
    HITS.forEach((list, i) => { if (!list) return; list.forEach(o => { const h = ray.intersectObject(o, true)[0]; if (h && h.distance < bd) { bd = h.distance; best = i; } }); });
    return best;
  }

  const api = {
    scene, camera,
    look: { exposure: 1.12, bloom: .05, thr: [1.6, .8], vig: .16, grain: 0, lift: 1, tint: [1.01, 1, .99], ao: [.12, .6], aoMix: 1, dof: [0, 2, 0], edge: 0, fx: [0, 0], soft: 0, sharp: .3 },
    staticShadows: true,
    // las bielas y el ventilador se mueven: sombras cada 3 fotogramas solo mientras giran
    shadowsDirty: f => (spin.bike > .01 || spin.run > .01) && f % 3 === 0,
    get section() { return mode; }, count: 3, go: i => go(i), step, onSection: null,
    resize(w, h) { W = w; H = h; shotFor(mode, to); if (k >= 1) { copy(pose, to); apply(); } },
    update(dt, t) {
      if (k < 1) {
        k = Math.min(1, k + dt / dur); const e = ease(k);
        pose.p.lerpVectors(from.p, to.p, e); pose.l.lerpVectors(from.l, to.l, e); pose.fov = from.fov + (to.fov - from.fov) * e;
        if (arc) pose.p.y += Math.sin(Math.PI * e) * arc;   // al subirse, la cámara se eleva un poco en el trayecto
        if (k >= 1 && mode) MODES[mode].screen.to = 1;     // ya arriba: se enciende la pantalla
      }
      apply(t);
      powerScreen(tv, dt); powerScreen(tScreen, dt);
      // bici: bielas y volante a 90 rpm; ventilador. Cinta: la banda corre.
      const riding = mode === 1 && k >= 1, running = mode === 2 && k >= 1;
      spin.bike = damp(spin.bike, riding ? 1 : 0, 2.5, dt); spin.run = damp(spin.run, running ? 1 : 0, 2.5, dt);
      crank.rotation.x -= dt * Math.PI * 3 * spin.bike; fly.rotation.x -= dt * Math.PI * 9 * spin.bike;
      blades.rotation.z -= dt * 22 * spin.bike;
      beltTex.offset.y = (beltTex.offset.y + dt * 2.1 * spin.run) % 1;
    },
    wheel(e) {
      const now = performance.now(), a = Math.abs(e.deltaY), gap = now - lastWheel; lastWheel = now;
      const fresh = gap > 220 || (a > lastAbs * 1.8 + 8 && now > lockUntil); lastAbs = a;
      if (!fresh && consumed) return;
      if (fresh) { consumed = false; wheelAcc = 0; }
      if (now < lockUntil) { consumed = true; return; }
      wheelAcc += e.deltaMode === 1 ? e.deltaY * 30 : e.deltaY;
      if (Math.abs(wheelAcc) > 40) { step(Math.sign(wheelAcc)); wheelAcc = 0; consumed = true; }
    },
    pointer(type, e) {
      if (type === 'down') { down = { x: e.clientX, y: e.clientY }; return; }
      if (type === 'move') {
        if (!down && e.pointerType === 'mouse' && e.target === renderer.domElement) { const h = k >= 1 && mode === 0 ? hitAt(e) : -1; renderer.domElement.style.cursor = h > 0 ? 'pointer' : ''; }
        return;
      }
      if (type === 'up' && down) {
        const dx = e.clientX - down.x, dy = e.clientY - down.y; down = null;
        if (Math.abs(dy) > 45 && Math.abs(dy) > Math.abs(dx)) { step(dy < 0 ? 1 : -1); return; }
        if (Math.hypot(dx, dy) < 8 && k >= 1 && mode === 0) { const i = hitAt(e); if (i > 0) go(i); }
      }
    },
    enter() { go(0, true); },
    leave() { renderer.domElement.style.cursor = ''; MODES.forEach(m => { if (m) { m.screen.to = 0; m.screen.k = 0; m.screen.mat.emissiveIntensity = 0; } }); },
    lowQuality() { sun.shadow.mapSize.set(1024, 1024); if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; } },
  };
  const spin = { bike: 0, run: 0 };
  return api;
}

function shadowsOn(o) { o.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); }
