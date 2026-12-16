// Inicio: sala a oscuras, mesa cuadrada de juego, bombo de bingo de latón bajo una lámpara colgante
// y un cartón con las salas. Al marcar una sala, el bombo gira y sale la bola de esa sección.
import * as THREE from 'three';
import { PRINT, rng, makeNoise, canvasTex, damp, clamp, ease } from '../../core/util.js';
import { wood, fabric, tiled, box, tube } from '../../core/real.js';
import { mergeStatic } from '../../core/merge.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);

export const HOME_URL = '/';
const HOME = 99;   // índice especial: el pie del cartón   // el pie del cartón vuelve a la entrada de samuel.nunezsouto.com
export const SECTIONS = [
  { id: 'sobre-mi', name: 'Sobre mí', n: 1, c: '#B4382C' },
  { id: 'proyectos', name: 'Proyectos', n: 2, c: '#2C4F86' },
];

/* medidas reales (metros) */
const TOP = .76;                       // altura del tablero
const DR = .19, DL = .31;             // radio y largo del bombo
const BR = .024;                       // radio de bola
const AX = V(0, TOP + .03 + DR + .06, -.07);   // eje del bombo

export function createBingo(ctx) {
  const { renderer, mobile } = ctx;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x000000);
  const camera = new THREE.PerspectiveCamera(30, 1, .02, 30); scene.add(camera);

  /* entorno de reflejos: negro con la lámpara encima (así el latón refleja algo real sin iluminar la sala) */
  {
    const env = new THREE.Scene(); env.background = new THREE.Color(0x000000);
    const hot = new THREE.Mesh(new THREE.CircleGeometry(.6, 32), new THREE.MeshBasicMaterial({ color: new THREE.Color(14, 11, 7) }));
    hot.position.set(0, 3, 0); hot.rotation.x = Math.PI / 2; env.add(hot);
    const warm = new THREE.Mesh(new THREE.PlaneGeometry(6, 6), new THREE.MeshBasicMaterial({ color: new THREE.Color(.05, .035, .02), side: THREE.DoubleSide }));
    warm.position.set(0, -1.5, 0); warm.rotation.x = Math.PI / 2; env.add(warm);
    const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(env, 0, .1, 20).texture; pm.dispose();
    scene.environmentIntensity = 1;
  }

  /* materiales */
  const walnut = wood('walnut'), oak = wood('oak');
  const M = {
    table: new THREE.MeshStandardMaterial({ ...tiled(walnut, .9, .9), roughness: .42, envMapIntensity: .6 }),
    felt: new THREE.MeshStandardMaterial({ ...tiled(fabric('#14382a'), 3, 3), roughness: 1, envMapIntensity: .1 }),
    floor: new THREE.MeshStandardMaterial({ ...tiled(oak, 3, 3), color: 0x15100c, roughness: .6, envMapIntensity: .05 }),
    brass: new THREE.MeshStandardMaterial({ color: 0xd8b26a, metalness: 1, roughness: .22, envMapIntensity: 1.2 }),
    brassDk: new THREE.MeshStandardMaterial({ color: 0xa8854a, metalness: 1, roughness: .35, envMapIntensity: 1 }),
    base: new THREE.MeshStandardMaterial({ ...tiled(walnut, .35, .35), roughness: .3, envMapIntensity: .8 }),
    knob: new THREE.MeshStandardMaterial({ color: 0x2a160c, roughness: .35, envMapIntensity: .8 }),
    enamel: new THREE.MeshPhysicalMaterial({ color: 0x1f4a35, roughness: .32, metalness: .1, clearcoat: 1, clearcoatRoughness: .12, envMapIntensity: .25, side: THREE.BackSide }),
    shadeIn: new THREE.MeshStandardMaterial({ color: 0xf1ebe0, roughness: .6, side: THREE.FrontSide, emissive: 0xffe3b8, emissiveIntensity: .35 }),
    cable: new THREE.MeshStandardMaterial({ color: 0x121212, roughness: .6 }),
    bulb: new THREE.MeshBasicMaterial({ color: new THREE.Color(24, 17, 9) }),
  };

  /* suelo y mesa */
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(12, 12), M.floor); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  const table = new THREE.Group(); scene.add(table);
  const S = .8, rim = .055;
  const felt = new THREE.Mesh(new THREE.PlaneGeometry(S - rim * 2, S - rim * 2), M.felt); felt.rotation.x = -Math.PI / 2; felt.position.y = TOP + .001; felt.receiveShadow = true; table.add(felt);
  box(S - rim * 2, .03, S - rim * 2, M.table, 0, TOP - .015, 0, table);
  [[0, (S - rim) / 2, S, rim], [0, -(S - rim) / 2, S, rim], [(S - rim) / 2, 0, rim, S - rim * 2], [-(S - rim) / 2, 0, rim, S - rim * 2]].forEach(([x, z, w, d]) => box(w, .045, d, M.table, x, TOP + .007, z, table));
  box(S - .06, .08, S - .06, M.table, 0, TOP - .07, 0, table);
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => { const l = tube(V(a * S * .42, 0, b * S * .42), V(a * S * .42, TOP - .1, b * S * .42), .02, .03, M.table, 4); l.rotation.y = Math.PI / 4; table.add(l); });

  /* lámpara colgante */
  const LY = 1.42, CEIL = 3;
  const lamp = new THREE.Group(); lamp.position.y = CEIL; scene.add(lamp);
  const lampIn = new THREE.Group(); lampIn.position.y = -CEIL; lamp.add(lampIn);
  {
    const prof = [[.012, .16], [.03, .15], [.05, .12], [.1, .07], [.17, .02], [.215, 0]].map(([r, y]) => new THREE.Vector2(r, y));
    const shade = new THREE.Mesh(new THREE.LatheGeometry(prof, 64), M.enamel); shade.position.y = LY; shade.castShadow = true; lampIn.add(shade);
    const inner = new THREE.Mesh(new THREE.LatheGeometry(prof.map(p => new THREE.Vector2(p.x * .985, p.y - .002)), 64), M.shadeIn); inner.position.y = LY; lampIn.add(inner);
    const lip = new THREE.Mesh(new THREE.TorusGeometry(.215, .004, 8, 64), M.brass); lip.rotation.x = Math.PI / 2; lip.position.y = LY; lampIn.add(lip);
    lampIn.add(tube(V(0, LY + .15, 0), V(0, CEIL + .1, 0), .004, .004, M.cable, 8));
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(.02, .02, .05, 20), M.brass); cap.position.y = LY + .17; lampIn.add(cap);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(.035, 24, 16), M.bulb); bulb.position.y = LY + .06; lampIn.add(bulb);
  }
  const spot = new THREE.SpotLight(0xffd9a6, 5, 0, .74, .45, 2);
  spot.position.set(0, LY + .05, 0); spot.target.position.set(0, 0, 0);
  spot.castShadow = true; spot.shadow.mapSize.set(mobile ? 1024 : 2048, mobile ? 1024 : 2048); spot.shadow.radius = 5; spot.shadow.bias = -.00015; spot.shadow.normalBias = .004; spot.shadow.camera.near = .1;
  lampIn.add(spot, spot.target);
  const glow = new THREE.PointLight(0xffcf98, .25, 3, 2); glow.position.set(0, LY - .05, 0); lampIn.add(glow);   // rebote suave
  // cono de luz con polvo en suspensión
  const cone = new THREE.Mesh(new THREE.ConeGeometry(.5, LY - TOP + .05, 48, 1, true), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    uniforms: { uTop: { value: LY }, uH: { value: LY - TOP } },
    vertexShader: 'varying vec3 vW; varying vec3 vN; void main(){ vec4 w = modelMatrix*vec4(position,1.); vW = w.xyz; vN = normalize(mat3(modelMatrix)*normal); gl_Position = projectionMatrix*viewMatrix*w; }',
    fragmentShader: `uniform float uTop, uH; varying vec3 vW; varying vec3 vN;
      void main(){ float t = clamp((uTop - vW.y)/uH, 0., 1.); vec3 V = normalize(cameraPosition - vW);
        float edge = pow(1. - abs(dot(V, vN)), 1.5);
        float a = (1. - edge) * (1. - t*.7) * smoothstep(0., .15, t) * .014;
        gl_FragColor = vec4(vec3(1., .82, .58)*a, 1.); }`,
  }));
  cone.position.y = (LY + TOP) / 2 - .02; cone.visible = false;   // sin haz visible: solo la luz
  const dust = (() => {
    const n = 260, pos = new Float32Array(n * 3), r = rng(5);
    for (let i = 0; i < n; i++) { const a = r() * 6.28, rr = Math.sqrt(r()) * .45, y = TOP + .1 + r() * (LY - TOP - .2); const sc = (.15 + (LY - y) / (LY - TOP)) * .8; pos.set([Math.cos(a) * rr * sc, y, Math.sin(a) * rr * sc], i * 3); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const p = new THREE.Points(g, new THREE.PointsMaterial({ color: new THREE.Color(1.2, 1, .75), size: .0018, transparent: true, opacity: .35, depthWrite: false, blending: THREE.AdditiveBlending }));
    p.visible = false; scene.add(p); return p;
  })();

  /* el bombo */
  const stand = new THREE.Group(); scene.add(stand);
  box(.48, .028, .58, M.base, 0, TOP + .014, AX.z + .08, stand);
  box(.49, .006, .59, M.brassDk, 0, TOP + .003, AX.z + .08, stand);
  [-1, 1].forEach(s => {
    const x = s * (DL / 2 + .035);
    stand.add(tube(V(x, TOP + .028, AX.z - .12), V(x, AX.y, AX.z), .007, .007, M.brass, 12));
    stand.add(tube(V(x, TOP + .028, AX.z + .12), V(x, AX.y, AX.z), .007, .007, M.brass, 12));
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(.012, .014, .008, 20), M.brass); foot.position.set(x, TOP + .032, AX.z - .12); stand.add(foot);
    const foot2 = foot.clone(); foot2.position.z = AX.z + .12; stand.add(foot2);
    const bear = new THREE.Mesh(new THREE.CylinderGeometry(.014, .014, .02, 20), M.brass); bear.rotation.z = Math.PI / 2; bear.position.set(x, AX.y, AX.z); stand.add(bear);
  });
  stand.add(tube(V(-DL / 2 - .05, AX.y, AX.z), V(DL / 2 + .07, AX.y, AX.z), .004, .004, M.brass, 10));
  const drum = new THREE.Group(); drum.position.copy(AX); scene.add(drum);
  {
    const ring = x => { const t = new THREE.Mesh(new THREE.TorusGeometry(DR, .0028, 8, 96), M.brass); t.rotation.y = Math.PI / 2; t.position.x = x; drum.add(t); };
    [-DL / 2, -DL / 4, 0, DL / 4, DL / 2].forEach(ring);
    const rods = 22;
    for (let i = 0; i < rods; i++) { const a = i / rods * Math.PI * 2; drum.add(tube(V(-DL / 2, Math.cos(a) * DR, Math.sin(a) * DR), V(DL / 2, Math.cos(a) * DR, Math.sin(a) * DR), .0016, .0016, M.brass, 5)); }
    [-1, 1].forEach(s => {
      for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2 + .2; drum.add(tube(V(s * DL / 2, 0, 0), V(s * DL / 2, Math.cos(a) * DR, Math.sin(a) * DR), .0022, .0022, M.brass, 5)); }
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(.018, .018, .012, 24), M.brass); hub.rotation.z = Math.PI / 2; hub.position.x = s * DL / 2; drum.add(hub);
    });
    // puerta de la bola: marco en el costado
    const door = new THREE.Group(); drum.add(door);
    [[-1], [1]].forEach(([s]) => door.add(tube(V(s * .035, Math.cos(.32) * DR * 1.005, Math.sin(.32) * DR * 1.005), V(s * .035, Math.cos(-.32) * DR * 1.005, Math.sin(-.32) * DR * 1.005), .0024, .0024, M.brass, 5)));
    door.rotation.x = Math.PI;
    // manivela
    const crank = new THREE.Group(); crank.position.x = DL / 2 + .07; drum.add(crank);
    crank.add(tube(V(0, 0, 0), V(.006, -.085, 0), .006, .005, M.brass, 10));
    crank.add(tube(V(.006, -.085, 0), V(.04, -.085, 0), .004, .004, M.brass, 8));
    const k = new THREE.Mesh(new THREE.CapsuleGeometry(.009, .035, 6, 16), M.knob); k.rotation.z = Math.PI / 2; k.position.set(.045, -.085, 0); crank.add(k);
  }
  // rampa de salida: un canal de latón pulido con bordes enrollados, sobre dos columnas torneadas, que deja la bola
  // en una cuna de latón forrada de fieltro rojo
  const CR = V(0, TOP + .028 + BR * .7, AX.z + .3);
  {
    const p0 = V(0, AX.y - DR - .012, AX.z + .02), p1 = V(0, AX.y - DR - .03, AX.z + .12), p2 = V(0, CR.y - BR * .2, CR.z - .05);
    stand.userData.path = [p0, p1, p2, CR.clone()];
    const lift = BR * .55, RT = BR * 1.12, A0 = 1.95;   // radio del canal y apertura (±112°)
    const path = new THREE.CatmullRomCurve3([p0.clone().add(V(0, 0, -.012)), p0, p1, p1.clone().lerp(p2, .5).add(V(0, -.004, 0)), p2, p2.clone().lerp(CR, .45).add(V(0, BR * .1, 0))]);
    const X = V(1, 0, 0), T = V(), up = V(), c = V(), edgeL = [], edgeR = [];
    // superficie del canal (radio r): por fuera de latón, por dentro forrada de terciopelo rojo
    const trough = (r, edges) => {
      const N = 90, M2 = 22, pos = [], idx = [];
      for (let i = 0; i <= N; i++) {
        const u = i / N; path.getPointAt(u, c); path.getTangentAt(u, T); up.crossVectors(T, X).normalize(); if (up.y < 0) up.negate();
        const cc = c.clone().addScaledVector(up, lift);
        for (let j = 0; j <= M2; j++) {
          const th = -A0 + 2 * A0 * j / M2, q = cc.clone().addScaledVector(X, Math.sin(th) * r).addScaledVector(up, -Math.cos(th) * r);
          pos.push(q.x, q.y, q.z);
          if (edges && j === 0) edgeL.push(q); if (edges && j === M2) edgeR.push(q);
        }
      }
      for (let i = 0; i < N; i++) for (let j = 0; j < M2; j++) { const a = i * (M2 + 1) + j, b = a + M2 + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
    };
    const polished = new THREE.MeshStandardMaterial({ color: 0xe2bd74, metalness: .92, roughness: .2, envMapIntensity: 1.4, side: THREE.DoubleSide });
    const velvet = new THREE.MeshStandardMaterial({ ...fabric('#7a1a14'), roughness: 1, envMapIntensity: .05, side: THREE.DoubleSide });
    const chute = new THREE.Mesh(trough(RT, true), polished); chute.castShadow = chute.receiveShadow = true; stand.add(chute);
    const lining = new THREE.Mesh(trough(RT * .955, false), velvet); lining.receiveShadow = true; stand.add(lining);
    [edgeL, edgeR].forEach(e => { const t = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(e), 80, .0026, 10), M.brass); t.castShadow = true; stand.add(t); });
    // remate en la boca del canal
    const mouth = new THREE.Mesh(new THREE.TorusGeometry(RT, .003, 10, 40, A0 * 2), M.brass);
    path.getPointAt(0, c); mouth.position.copy(c).add(V(0, lift, 0)); mouth.rotation.set(0, Math.PI / 2, -Math.PI / 2 - A0); stand.add(mouth);
    // dos columnas torneadas que sostienen el canal
    const col = (u, h0) => {
      path.getPointAt(u, c); const y1 = c.y + lift - RT - .001;
      const prof = [[.0001, 0], [.012, 0], [.012, .003], [.007, .006], [.0045, .012], [.0045, (y1 - h0) - .012], [.007, (y1 - h0) - .007], [.006, (y1 - h0) - .003], [.009, y1 - h0]].map(([r, y]) => new THREE.Vector2(r, y));
      const m = new THREE.Mesh(new THREE.LatheGeometry(prof, 24), M.brass); m.position.set(0, h0, c.z); m.castShadow = true; stand.add(m);
      const k = new THREE.Mesh(new THREE.SphereGeometry(.006, 16, 12), M.brass); k.position.set(0, h0 + (y1 - h0) * .55, c.z); stand.add(k);
    };
    col(.33, TOP + .028); col(.66, TOP + .028);
    // la cuna: cuenco de latón con fieltro rojo dentro, sobre un pie de nogal
    const bowlP = [[BR * .5, 0], [BR * .95, .002], [BR * 1.08, .008], [BR * 1.12, .014], [BR * 1.06, .0155], [BR * .96, .01], [BR * .7, .006], [.0001, .005]].map(([r, y]) => new THREE.Vector2(r, y));
    const bowl = new THREE.Mesh(new THREE.LatheGeometry(bowlP, 40), polished); bowl.position.set(0, TOP + .028, CR.z); bowl.castShadow = true; stand.add(bowl);
    const feltIn = new THREE.Mesh(new THREE.CircleGeometry(BR * .98, 32), new THREE.MeshStandardMaterial({ ...fabric('#6b1712'), roughness: 1, envMapIntensity: .05 })); feltIn.rotation.x = -Math.PI / 2; feltIn.position.set(0, TOP + .0335, CR.z); stand.add(feltIn);
  }
  // placa de latón grabada en el frente de la base y cantoneras en las esquinas
  {
    const zf = AX.z + .08 + .29;
    const plate = canvasTex(1024, 160, (g, w, h) => {
      const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#caa05a'); gr.addColorStop(.5, '#f1d494'); gr.addColorStop(1, '#b88f4c'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      g.strokeStyle = '#6e5124'; g.lineWidth = 6; g.strokeRect(14, 14, w - 28, h - 28);
      g.fillStyle = '#3d2c12'; g.font = `600 84px ${PRINT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; if ('letterSpacing' in g) g.letterSpacing = '22px';
      g.fillText('SAMUEL · NÚÑEZ · SOUTO', w / 2 + 11, h / 2 + 4);
    });
    const pm = new THREE.Mesh(new THREE.PlaneGeometry(.2, .0175), new THREE.MeshStandardMaterial({ map: plate, metalness: .85, roughness: .3, envMapIntensity: 1.1 }));
    pm.position.set(0, TOP + .014, zf + .0008); stand.add(pm);
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => box(.016, .0292, .016, M.brass, a * (.24 - .0075), TOP + .0146, AX.z + .08 + b * (.29 - .0075), stand));
    // remates del eje: bolas de latón
    [-DL / 2 - .05, DL / 2 + .07].forEach(x => { const k = new THREE.Mesh(new THREE.SphereGeometry(.0075, 16, 12), M.brass); k.position.set(x + Math.sign(x) * .004, AX.y, AX.z); stand.add(k); });
  }

  mergeStatic(drum); mergeStatic(stand); mergeStatic(table);

  /* bolas: marfil con el número impreso dos veces */
  // bolas del bombo con menos polígonos (se ven pequeñas tras la rejilla); la que sale y se ve de cerca, en alta
  const ballGeo = new THREE.SphereGeometry(BR, 26, 18), ballGeoHi = new THREE.SphereGeometry(BR, 48, 32);
  const ballTex = (n, name, col) => canvasTex(name ? 1024 : 512, name ? 512 : 256, (g, w, h) => {
    g.fillStyle = '#F4EFE4'; g.fillRect(0, 0, w, h);
    [.25, .75].forEach((u, k) => {
      const cx = u * w;
      if (name && k === 0) {
        g.fillStyle = col; g.fillRect(0, h * .56, w, h * .15);
        g.fillStyle = '#1b1a18'; g.font = `600 ${h * .25}px ${PRINT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(n), cx, h * .42);
        g.fillStyle = '#FBF7EE'; g.font = `600 ${h * .1}px ${PRINT}`; g.fillText(name.toUpperCase(), cx, h * .64);
      } else {
        g.fillStyle = name ? col : '#1b1a18'; g.beginPath(); g.arc(cx, h * .5, h * .17, 0, 7); g.fill();
        g.fillStyle = '#F4EFE4'; g.beginPath(); g.arc(cx, h * .5, h * .145, 0, 7); g.fill();
        g.fillStyle = '#1b1a18'; g.font = `600 ${h * .16}px ${PRINT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(n), cx, h * .51);
      }
    });
  });
  const ballMat = tex => new THREE.MeshPhysicalMaterial({ map: tex, roughness: .28, clearcoat: 1, clearcoatRoughness: .08, envMapIntensity: .9 });
  const R = rng(17), NB = 22, used = new Set(SECTIONS.map(s => s.n)), balls = [];
  for (let i = 0; i < NB; i++) {
    let n; do n = 5 + Math.floor(R() * 86); while (used.has(n)); used.add(n);
    const tex = ballTex(n); const m = new THREE.Mesh(ballGeo, ballMat(tex)); m.castShadow = true; m.receiveShadow = true;
    const a = R() * Math.PI * .8 - Math.PI * .4, rr = DR - BR - R() * .05;
    const b = { m, tex, n, p: V((R() - .5) * (DL - BR * 2), -Math.cos(a) * rr, Math.sin(a) * rr), v: V(0, 0, 0) };
    m.position.copy(AX).add(b.p); scene.add(m); balls.push(b);
  }
  const outTex = SECTIONS.map(s => ballTex(s.n, s.name, s.c));
  const outBall = new THREE.Mesh(ballGeoHi, ballMat(outTex[0])); outBall.castShadow = true; outBall.visible = false; scene.add(outBall);

  // en la mesa: una regleta de nogal con bolas ya cantadas y unas fichas rojas de marcar
  {
    // un pequeño montón de cartones ya jugados
    const cardsTex = canvasTex(512, 360, (g, w, h) => { g.fillStyle = '#f3ecdd'; g.fillRect(0, 0, w, h); g.strokeStyle = '#b4382c'; g.lineWidth = 8; g.strokeRect(14, 14, w - 28, h - 28); g.lineWidth = 3; g.strokeRect(30, 30, w - 60, h - 60);
      g.fillStyle = '#b4382c'; g.font = `700 64px ${PRINT}`; g.textBaseline = 'top'; g.fillText('BINGO', 48, 44);
      g.strokeStyle = '#3a342c'; g.lineWidth = 2; for (let i = 0; i <= 5; i++) { g.beginPath(); g.moveTo(48 + i * 83, 140); g.lineTo(48 + i * 83, 316); g.stroke(); } for (let j = 0; j <= 2; j++) { g.beginPath(); g.moveTo(48, 140 + j * 88); g.lineTo(463, 140 + j * 88); g.stroke(); }
      g.fillStyle = '#3a342c'; g.font = `600 40px ${PRINT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; [12, 27, 48, 63, 81, 5, 34, 56, 70, 88].forEach((n, i) => g.fillText(String(n), 90 + (i % 5) * 83, 184 + Math.floor(i / 5) * 88)); });
    const cm = new THREE.MeshStandardMaterial({ map: cardsTex, roughness: .9, envMapIntensity: .05 }), ce = new THREE.MeshStandardMaterial({ color: 0xe6dccb, roughness: .9 });
    [[.0, .0, .05], [.006, .0012, -.06], [-.004, .0024, .14]].forEach(([dx, dy, r]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(.072, .0011, .1), [ce, ce, cm, ce, ce, ce]); m.position.set(.29 + dx, TOP + .0006 + dy, .16 + dx); m.rotation.y = r + Math.PI / 2 * 0; m.castShadow = m.receiveShadow = true; scene.add(m); });
    const chip = new THREE.MeshPhysicalMaterial({ color: 0xb4382c, roughness: .25, transmission: .25, thickness: .004, clearcoat: 1, envMapIntensity: .6 });
    const chipG = new THREE.CylinderGeometry(.0085, .0085, .0032, 28);
    [[.272, .26], [.3, .275], [.286, .246], [.315, .235], [.296, .06]].forEach(([x, z], i) => { const m = new THREE.Mesh(chipG, chip); m.position.set(x, TOP + .0016 + (i === 2 ? .0032 : 0), z); m.castShadow = true; scene.add(m); });
  }

  /* física sencilla de las bolas dentro del tambor (gravedad, pared que gira con fricción, choques entre bolas) */
  let omega = 3.8, ang = 0;   // el bombo ya gira al entrar
  const RODS = 22, RODW = (BR * .55) / DR, RR = rng(29);   // las varillas de la jaula hacen de palas: suben las bolas y las dejan caer en cascada
  const g = -9.81, Rin = DR - BR - .003, tmp = new THREE.Vector3(), q = new THREE.Quaternion(), axisV = new THREE.Vector3();
  function physics(dt) {
    const steps = 6, h = dt / steps;
    for (let s = 0; s < steps; s++) {
      for (const b of balls) {
        if (b.out) continue;
        b.v.y += g * h; b.p.addScaledVector(b.v, h);
        const r = Math.hypot(b.p.y, b.p.z);
        if (r > Rin) {
          const ny = b.p.y / r, nz = b.p.z / r; b.p.y = ny * Rin; b.p.z = nz * Rin;
          const vn = b.v.y * ny + b.v.z * nz;
          if (vn > 0) { b.v.y -= vn * ny * 1.35; b.v.z -= vn * nz * 1.35; }
          // velocidad de la pared en ese punto (giro alrededor de x): w × r
          const wy = -omega * b.p.z, wz = omega * b.p.y, k = 1 - Math.exp(-h * 18);
          const ty = -nz, tz = ny, vt = b.v.y * ty + b.v.z * tz, wt = wy * ty + wz * tz;
          b.v.y += (wt - vt) * k * ty; b.v.z += (wt - vt) * k * tz;
          // una varilla que pasa por debajo de la bola la empuja (una vez por varilla): sube con el giro y luego cae rodando
          const phi = Math.atan2(b.p.z, b.p.y), rel = ((phi - ang) / (Math.PI * 2 / RODS)) % 1, near = rel < 0 ? rel + 1 : rel;
          const rod = Math.floor((phi - ang) / (Math.PI * 2 / RODS));
          if (near < RODW * RODS / (Math.PI * 2) && rod !== b.rod && Math.abs(omega) > .5) {
            b.rod = rod; const kick = omega * DR * (1 + RR() * .35);
            if (vt < kick) { b.v.y += (kick - vt) * ty; b.v.z += (kick - vt) * tz; }
            b.v.y -= ny * (.12 + RR() * .25); b.v.z -= nz * (.12 + RR() * .25); b.v.x += (RR() - .5) * .18;   // un saltito hacia dentro y de lado
          }
        }
        if (Math.abs(b.p.x) > DL / 2 - BR - .004) { b.p.x = Math.sign(b.p.x) * (DL / 2 - BR - .004); b.v.x *= -.4; }
        b.v.multiplyScalar(1 - .35 * h);
      }
      for (let i = 0; i < balls.length; i++) for (let j = i + 1; j < balls.length; j++) {
        const a = balls[i], c = balls[j]; if (a.out || c.out) continue;
        tmp.subVectors(c.p, a.p); const d = tmp.length(), m = BR * 2;
        if (d < m && d > 1e-6) {
          tmp.divideScalar(d); const push = (m - d) / 2; a.p.addScaledVector(tmp, -push); c.p.addScaledVector(tmp, push);
          const rv = (c.v.x - a.v.x) * tmp.x + (c.v.y - a.v.y) * tmp.y + (c.v.z - a.v.z) * tmp.z;
          if (rv < 0) { const jn = -rv * .82; a.v.addScaledVector(tmp, -jn); c.v.addScaledVector(tmp, jn); }
        }
      }
    }
    for (const b of balls) {
      if (b.out) continue;
      b.m.position.copy(AX).add(b.p);
      const sp = b.v.length();
      if (sp > 1e-4) { axisV.set(0, 1, 0).cross(b.v).normalize(); if (axisV.lengthSq() < .5) axisV.set(1, 0, 0); q.setFromAxisAngle(axisV, sp * dt / BR); b.m.quaternion.premultiply(q); }
    }
  }

  /* cartón horizontal flotando en el aire, pegado a la cámara para que siempre quede a la izquierda */
  const card = makeCard();
  card.tex.anisotropy = renderer.capabilities.getMaxAnisotropy(); card.tex.generateMipmaps = true; card.tex.minFilter = THREE.LinearMipmapLinearFilter;
  const CW = .17, CH = .118;
  // el cartón se pinta en una pasada aparte, después del post (sin desenfoque, grano ni aberración): siempre nítido
  const overlay = new THREE.Scene(), ocam = new THREE.PerspectiveCamera(30, 1, .02, 5); overlay.add(ocam);
  overlay.environment = scene.environment; overlay.add(new THREE.HemisphereLight(0xffe6c8, 0x000000, .08));
  const holder = new THREE.Group(); ocam.add(holder);
  const float = new THREE.Group(); holder.add(float);   // el cartón flota: sube, baja y se ladea muy despacio
  {
    const paperBack = new THREE.MeshStandardMaterial({ color: 0xe8e1d2, roughness: .9 }), edge = new THREE.MeshStandardMaterial({ color: 0xd9d0bf, roughness: .9 });
    const paper = new THREE.Mesh(new THREE.BoxGeometry(CW, CH, .0012), [edge, edge, edge, edge, new THREE.MeshStandardMaterial({ map: card.tex, roughness: .85, envMapIntensity: .05 }), paperBack]);
    float.add(paper); card.mesh = paper;
    // debajo, impreso en el aire y pegado al cartón (paralelo a él y moviéndose con él): «Selecciona a dónde quieres ir»
    const draw = (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = 'rgba(237,230,216,.66)'; g.font = `500 44px ${PRINT}`; if ('letterSpacing' in g) g.letterSpacing = '12px'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('SELECCIONA A DÓNDE QUIERES IR', w / 2 + 6, h / 2); };
    const ht = canvasTex(1400, 96, draw); ht.anisotropy = renderer.capabilities.getMaxAnisotropy();
    if (document.fonts) document.fonts.load(`500 44px ${PRINT}`).then(() => { draw(ht.userData.g, 1400, 96); ht.needsUpdate = true; }).catch(() => 0);
    const hint = new THREE.Mesh(new THREE.PlaneGeometry(CW * .92, CW * .92 * 96 / 1400), new THREE.MeshBasicMaterial({ map: ht, transparent: true, depthWrite: false }));
    hint.position.set(0, -CH / 2 - .0085, 0); float.add(hint); card.hintMesh = hint;
  }
  // luz de la lámpara que cae sobre el cartón (solo alcanza unos centímetros)
  const cardLight = new THREE.PointLight(0xffd2a0, .7, .7, 2); cardLight.position.set(.07, .16, .2); holder.add(cardLight);
  const cardRest = { p: V(), r: new THREE.Euler(), s: 1 };
  // luz de relleno suave que acompaña a la cámara solo en el primer plano de la bola
  const fill = new THREE.PointLight(0xffe0bd, 0, .8, 2); fill.position.set(.05, .1, 0); camera.add(fill);

  /* cámara y encuadre */
  const UP = V(0, AX.y - .03, AX.z + .5);   // donde se presenta la bola
  const shots = {
    wide: { p: V(.1, 1.3, 2.05), l: V(-.06, .97, 0) },
    out: { p: V(0, UP.y + .02, UP.z + .42), l: V(0, UP.y - .03, UP.z) }, outP: V(0, 0, 0), outL: V(0, 0, 0),
  };
  let portrait = false;
  function layout(aspect) {
    portrait = aspect < 1;
    const fov = portrait ? 46 : 32, tn = Math.tan(fov * Math.PI / 360);
    if (portrait) {
      // en vertical: cartón más estrecho, abajo a la izquierda, sin tapar el bombo
      const d = .42, hw = d * tn * aspect, hh = d * tn, sc = Math.min(.7, (hw * 2 * .56) / CW);
      cardRest.s = sc; cardRest.p.set(-hw + CW * sc / 2 + hw * .1, -hh + CH * sc * .6 + hh * .07, -d); cardRest.r.set(0, .1, 0);
      shots.wide.p.set(-.13, 1.5, 1.86); shots.wide.l.set(-.12, .9, -.02);
      const b = UP.clone(), dd = shots.wide.p.clone().sub(b).normalize();
      shots.outP.copy(b).addScaledVector(dd, .55); shots.outL.set(b.x, b.y - .03, b.z);
    } else {
      const d = .85, hw = d * tn * aspect, hh = d * tn;
      cardRest.s = 1; cardRest.p.set(-hw + CW * .5 + hw * .2, -hh * .2, -d); cardRest.r.set(0, .26, 0);   // cerca de la mesa
      shots.wide.p.set(.02, 1.3, 1.85); shots.wide.l.set(-.15, .99, -.02); shots.outP.copy(shots.out.p); shots.outL.copy(shots.out.l);
    }
  }
  layout(16 / 10);


  // las bolas ya van rodando cuando se ve el primer fotograma
  for (let i = 0; i < 150; i++) { ang += omega / 60; drum.rotation.x = ang; physics(1 / 60); }

  /* estado */
  let phase = 'idle', tPhase = 0, sel = -1, hov = -1, outPath = null, presented = 0;
  const ui = ctx.ui;
  // salir del bingo hacia la entrada: sin bola, con un fundido a negro
  function leaveTo(url) { const f = document.getElementById('fade'); if (f) f.classList.add('on'); setTimeout(() => { location.href = url; }, 480); }
  function pick(i) {
    if (i === HOME) { leaveTo(HOME_URL); return; }
    if (phase !== 'idle' && phase !== 'shown') return;
    if (phase === 'shown') reset();
    sel = i; card.stamp(i); ui.onPick(SECTIONS[i]);
    phase = 'spin'; tPhase = 0;
  }
  function reset() {
    outBall.visible = false; balls.forEach(b => { if (b.out) { b.out = false; b.m.visible = true; b.p.set(0, -Rin, 0); b.v.set(0, 0, 0); } });
    phase = 'idle'; tPhase = 0; presented = 0; card.stamp(-1); ui.onReset();
  }
  ctx.back = () => { if (phase === 'shown' || phase === 'present') reset(); };

  /* entrada del ratón sobre el cartón */
  const ray = new THREE.Raycaster(), mm = new THREE.Vector2(); let down = null;
  function rowAt(e) {
    mm.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1); ray.setFromCamera(mm, ocam);
    const h = ray.intersectObject(card.mesh)[0]; if (!h || !h.uv || h.face.materialIndex !== 4) return -1;
    return card.rowAt(h.uv);
  }

  const room = {
    scene, camera, overlay, ocam,
    look: { exposure: 1.05, bloom: .05, thr: [3, 1.2], vig: .34, grain: .012, ao: [.05, .9], dof: [0, 1.7, 9], edge: 0, lift: .4, fx: [0, 0], soft: 0, sharp: .3 },   // nítido: sin lente ni velo
    resize(w, h) { layout(w / h); },
    pick, hover(i) { hov = i; card.hover(i); },
    update(dt, t) {
      tPhase += dt;
      // perfil de giro del bombo
      // el bombo gira siempre; al marcar una sala acelera un instante y suelta la bola enseguida
      let target = 3.8;
      if (phase === 'spin') { target = 8; if (tPhase > .8) { phase = 'drop'; tPhase = 0; startDrop(); } }
      else if (phase === 'drop') target = 2;
      omega = damp(omega, target, phase === 'spin' ? 6 : 2.5, dt);
      ang += omega * dt; drum.rotation.x = ang;
      physics(dt);
      if (phase === 'drop' && outPath) {
        const k = clamp(tPhase / 1.2, 0, 1), e = k < .2 ? k / .2 * .25 : .25 + ease((k - .2) / .8) * .75;
        outBall.position.copy(outPath.getPointAt(Math.min(1, e)));
        const vel = outPath.getTangentAt(Math.min(1, e)); axisV.set(0, 1, 0).cross(vel).normalize(); q.setFromAxisAngle(axisV, dt * 14 * (1 - k)); outBall.quaternion.premultiply(q);
        if (k >= 1) { phase = 'present'; tPhase = 0; ui.onBall(SECTIONS[sel]); }
      }
      // cámara fija: el punto de vista de la persona no se mueve nunca
      camera.position.copy(shots.wide.p); camera.fov = portrait ? 46 : 32; camera.updateProjectionMatrix();
      camera.lookAt(shots.wide.l); camera.updateMatrixWorld();
      ocam.position.copy(camera.position); ocam.quaternion.copy(camera.quaternion); ocam.fov = camera.fov; ocam.aspect = camera.aspect; ocam.updateProjectionMatrix(); ocam.updateMatrixWorld();
      // la bola sale de la cuna, sube y viene flotando hacia la persona
      const close = phase === 'present' || phase === 'shown' ? ease(presented) : 0;
      if (phase === 'present' || phase === 'shown') {
        presented = Math.min(1, presented + dt / 1.1);
        const e = ease(presented);
        const tgt = camera.localToWorld(portrait ? V(.03, .02, -.36) : V(.03, 0, -.33));
        const mid = CR.clone().add(V(0, .32, 0));
        const u = 1 - e; outBall.position.set(0, 0, 0).addScaledVector(CR, u * u).addScaledVector(mid, 2 * u * e).addScaledVector(tgt, e * e);
        outBall.position.y += Math.sin(t * 1.6) * .0015 * e;
        tmp.copy(camera.position); const qq = new THREE.Quaternion(); const o = new THREE.Object3D(); o.position.copy(outBall.position); o.lookAt(tmp); qq.copy(o.quaternion);
        outBall.quaternion.slerp(qq, 1 - Math.exp(-4 * dt));
        if (presented >= 1 && phase === 'present') phase = 'shown';
        // dónde queda la bola en pantalla: el aviso («Ha salido la bola…») va justo debajo
        if (ui.onBallPos) {
          const c = outBall.position.clone().project(camera), e = outBall.position.clone().addScaledVector(V(0, 1, 0).applyQuaternion(camera.quaternion), -BR).project(camera);
          ui.onBallPos((c.x + 1) / 2 * innerWidth, (1 - e.y) / 2 * innerHeight);
        }
      }
      dust.rotation.y = t * .02;
      holder.position.copy(cardRest.p);
      holder.rotation.copy(cardRest.r); holder.scale.setScalar(cardRest.s); cardLight.intensity = .3 * cardRest.s * cardRest.s;
      // flotando: sube y baja unos milímetros y se ladea muy despacio
      float.position.y = Math.sin(t * .9) * .0035 + Math.sin(t * .37 + 1) * .0015;
      float.rotation.z = Math.sin(t * .6 + .5) * .018;
      float.rotation.x = Math.sin(t * .75 + 1) * .03;
      float.rotation.y = Math.sin(t * .45) * .05;
      // dónde queda el cartón en pantalla (la bienvenida se coloca justo encima)
      if (ui.onCard) {
        holder.updateMatrixWorld(true);
        const a = V(-CW / 2, CH / 2, 0), b = V(CW / 2, CH / 2, 0);
        card.mesh.localToWorld(a).project(ocam); card.mesh.localToWorld(b).project(ocam);
        ui.onCard((a.x + b.x) / 4 * innerWidth + innerWidth / 2, (1 - Math.max(a.y, b.y)) / 2 * innerHeight, Math.abs(b.x - a.x) / 2 * innerWidth);
      }
      // el texto de debajo del cartón se apaga mientras sale la bola
      card.hintMesh.material.opacity = damp(card.hintMesh.material.opacity, phase === 'idle' ? 1 : 0, 5, dt);
      // la lámpara también se mece un poco desde el techo (la luz y las sombras la siguen)
      lamp.rotation.z = Math.sin(t * 1.1) * .007 * (.8 + .2 * Math.sin(t * .17));
      lamp.rotation.x = Math.sin(t * .83 + 2) * .004;
      fill.intensity = close * .9;
      const fAX = camera.position.distanceTo(AX);
      room.look.dof[1] = close > 0 ? fAX + (camera.position.distanceTo(outBall.position) - fAX) * close : fAX;
      room.look.dof[0] = close * 5;   // desenfoque solo al acercarse a la bola (si no, el pase se salta)
    },
    pointer(type, e) {
      if (type === 'cancel') { down = null; return; }
      if (type === 'move') { if (e.target.tagName === 'CANVAS') { const r = rowAt(e); if (r !== hov) room.hover(r); document.body.style.cursor = r >= 0 ? 'pointer' : ''; } }
      if (type === 'down') down = [e.clientX, e.clientY];
      if (type === 'up' && down && Math.hypot(e.clientX - down[0], e.clientY - down[1]) < 8) { const r = rowAt(e); if (r >= 0) pick(r); else if (phase === 'shown') reset(); }
    },
    get phase() { return phase; },
  };
  room.back = ctx.back;
  room.lowQuality = () => { spot.shadow.mapSize.set(1024, 1024); if (spot.shadow.map) { spot.shadow.map.dispose(); spot.shadow.map = null; } };
  return room;

  function startDrop() {
    // la bola que sale: la más baja del tambor se sustituye por la de la sección
    let low = balls[0]; balls.forEach(b => { if (!b.out && b.p.y < low.p.y) low = b; });
    low.out = true; low.m.visible = false;
    outBall.material.map = outTex[sel]; outBall.material.needsUpdate = true;
    outBall.position.copy(low.m.position); outBall.quaternion.copy(low.m.quaternion); outBall.visible = true;
    const [p0, p1, p2, p3] = stand.userData.path;
    outPath = new THREE.CatmullRomCurve3([low.m.position.clone(), V(0, AX.y - DR + BR * .3, AX.z + .02), p1.clone().add(V(0, BR * .55, 0)), p2.clone().add(V(0, BR * .55, 0)), p3.clone()]);
  }
}

/* ---------- el cartón: papel impreso a dos tintas, en horizontal, con una casilla por sala (hasta tres en una fila) ---------- */
function makeCard() {
  const W = 1400, H = 976;
  const COLS = SECTIONS.length <= 3 ? SECTIONS.length : 2, rows = Math.ceil(SECTIONS.length / COLS), tall = COLS === 3;   // con tres: número encima del nombre
  const G = { x: 90, y: 306, w: W - 180, h: 420 }, cw = G.w / COLS, chh = G.h / rows;
  const BTN = { x: G.x, y: G.y + G.h + 34, w: G.w, h: 126 };   // botón rectangular bajo las casillas: vuelve a la entrada
  const tex = canvasTex(W, H);
  const noise = makeNoise(3), R = rng(8);
  const paper = document.createElement('canvas'); paper.width = W; paper.height = H;
  {
    const g = paper.getContext('2d'), img = g.createImageData(W, H), d = img.data;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const v = 1 + noise(x / W * 6, y / H * 6, 3) * .04 + (R() - .5) * .05, i = (y * W + x) * 4;
      d[i] = 243 * v; d[i + 1] = 236 * v; d[i + 2] = 222 * v; d[i + 3] = 255;
    }
    g.putImageData(img, 0, 0);
  }
  let hov = -1, stamped = -1, stampT = 0;
  const RED = '#B4382C', INK = '#22201C';
  const fit = (g, txt, max, size, weight = 600) => { let f = size; do { g.font = `${weight} ${f}px ${PRINT}`; f -= 2; } while (g.measureText(txt).width > max && f > 20); };
  function draw() {
    const g = tex.userData.g;
    g.drawImage(paper, 0, 0);
    g.strokeStyle = RED; g.lineWidth = 10; g.strokeRect(30, 30, W - 60, H - 60); g.lineWidth = 3; g.strokeRect(50, 50, W - 100, H - 100);
    g.textBaseline = 'alphabetic';
    g.fillStyle = RED; g.textAlign = 'left'; g.font = `700 150px ${PRINT}`; g.fillText('BINGO', 86, 210);
    g.fillStyle = INK; g.font = `400 40px ${PRINT}`; g.fillText('SAMUEL NÚÑEZ SOUTO', 90, 268);
    g.textAlign = 'right'; g.fillStyle = RED; g.font = `500 38px ${PRINT}`; g.fillText('CARTÓN Nº 000001', W - 90, 150);
    g.fillStyle = INK; g.font = `500 44px ${PRINT}`; g.fillText('ELIGE UNA SALA', W - 90, 262);
    SECTIONS.forEach((sct, i) => {
      const x = G.x + (i % COLS) * cw, y = G.y + Math.floor(i / COLS) * chh;
      if (i === hov) { g.fillStyle = 'rgba(180,56,44,.15)'; g.fillRect(x, y, cw, chh); }
      // número + nombre como un bloque: en fila o, con tres casillas, uno encima del otro
      const name = sct.name.toUpperCase(); g.textBaseline = 'middle'; fit(g, name, tall ? cw - 70 : cw - 280, 84);
      const tw = g.measureText(name).width, gw = 164 + 34 + tw, x0 = x + (cw - gw) / 2;
      const cx = tall ? x + cw / 2 : x0 + 82, cy = tall ? y + chh * .38 : y + chh / 2;
      g.strokeStyle = RED; g.lineWidth = 4; g.beginPath(); g.arc(cx, cy, 82, 0, 7); g.stroke();
      g.fillStyle = INK; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `700 110px ${PRINT}`; g.fillText(String(sct.n), cx, cy + 6);
      if (i === stamped) dauber(g, cx, cy, Math.min(1, stampT * 5));
      g.fillStyle = INK; g.textBaseline = 'middle'; fit(g, name, tall ? cw - 70 : cw - 280, 84);
      if (tall) { g.textAlign = 'center'; g.fillText(name, x + cw / 2, y + chh * .7); } else { g.textAlign = 'left'; g.fillText(name, x0 + 164 + 34, cy + 6); }
      if (i === hov && stamped < 0) { g.fillStyle = RED; g.font = `500 30px ${PRINT}`; g.textAlign = 'center'; g.fillText('MARCAR →', x + cw / 2, y + chh - 34); }
    });
    g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(G.x, G.y, G.w, G.h);
    g.beginPath(); for (let c = 1; c < COLS; c++) { g.moveTo(G.x + c * cw, G.y); g.lineTo(G.x + c * cw, G.y + G.h); } for (let r = 1; r < rows; r++) { g.moveTo(G.x, G.y + r * chh); g.lineTo(G.x + G.w, G.y + r * chh); } g.stroke();
    // botón «Volver al inicio», rectangular, bajo las dos casillas
    const home = hov === HOME;
    g.fillStyle = home ? 'rgba(180,56,44,.15)' : 'rgba(34,32,28,.04)'; g.fillRect(BTN.x, BTN.y, BTN.w, BTN.h);
    g.strokeStyle = home ? RED : INK; g.lineWidth = 3; g.strokeRect(BTN.x, BTN.y, BTN.w, BTN.h);
    g.fillStyle = home ? RED : INK; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `600 58px ${PRINT}`; if ('letterSpacing' in g) g.letterSpacing = '8px';
    g.fillText('←  VOLVER AL INICIO', W / 2 + 4, BTN.y + BTN.h / 2 + 4); if ('letterSpacing' in g) g.letterSpacing = '0px';
    tex.needsUpdate = true;
  }
  function dauber(g, x, y, k) {
    g.save(); g.globalCompositeOperation = 'multiply';
    const r = 96 * (.7 + .3 * k), gr = g.createRadialGradient(x, y, r * .2, x, y, r);
    gr.addColorStop(0, `rgba(196,40,52,${.72 * k})`); gr.addColorStop(.85, `rgba(196,40,52,${.6 * k})`); gr.addColorStop(1, 'rgba(196,40,52,0)');
    g.fillStyle = gr; g.beginPath();
    for (let a = 0; a <= 64; a++) { const th = a / 64 * Math.PI * 2, rr = r * (1 + Math.sin(th * 5 + 1) * .03 + Math.sin(th * 11) * .02); a ? g.lineTo(x + Math.cos(th) * rr, y + Math.sin(th) * rr) : g.moveTo(x + Math.cos(th) * rr, y + Math.sin(th) * rr); }
    g.fill(); g.restore();
  }
  draw();
  if (document.fonts) document.fonts.ready.then(draw);
  let raf = 0;
  return {
    tex,
    rowAt(uv) {
      const x = uv.x * W - G.x, y = (1 - uv.y) * H - G.y, py = (1 - uv.y) * H;
      if (py >= BTN.y && py <= BTN.y + BTN.h && uv.x * W >= BTN.x && uv.x * W <= BTN.x + BTN.w) return HOME;
      if (x < 0 || y < 0 || x > G.w || y > G.h) return -1;
      const i = Math.floor(y / chh) * COLS + Math.floor(x / cw); return i < SECTIONS.length ? i : -1;
    },
    hover(i) { hov = i; draw(); },
    stamp(i) {
      stamped = i; stampT = 0; cancelAnimationFrame(raf);
      if (i < 0) { draw(); return; }
      const t0 = performance.now(); const step = () => { stampT = (performance.now() - t0) / 1000; draw(); if (stampT < .25) raf = requestAnimationFrame(step); };
      step();
    },
  };
}
