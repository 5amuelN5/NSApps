// Utilidades de realismo: entornos PBR, texturas procedurales (hormigón, madera, metal cepillado, carbono, tela),
// mapas de normales, cámara al hombro y algunas piezas comunes.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import { makeNoise, rng } from './util.js';

let rectInit = false;
export function rectLight(color, intensity, w, h) {
  if (!rectInit) { RectAreaLightUniformsLib.init(); rectInit = true; }
  return new THREE.RectAreaLight(color, intensity, w, h);
}

let roomEnvTex = null;
export function roomEnv(renderer) {
  if (roomEnvTex) return roomEnvTex;
  const pm = new THREE.PMREMGenerator(renderer);
  roomEnvTex = pm.fromScene(new RoomEnvironment(), .04).texture; pm.dispose();
  return roomEnvTex;
}

/* ---------- texturas procedurales ---------- */
function dataTex(size, fill, { srgb = false, repeat = 1 } = {}) {
  const c = document.createElement('canvas'); c.width = c.height = size;
  const g = c.getContext('2d'), img = g.createImageData(size, size);
  fill(img.data, size);
  g.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat, repeat); t.anisotropy = 8;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.userData.h = img.data; return t;
}
/* mapa de normales a partir de una altura (canal R de un array RGBA) */
export function normalFrom(h, size, k = 2, repeat = 1) {
  return dataTex(size, (d) => {
    const H = (x, y) => h[(((y + size) % size) * size + ((x + size) % size)) * 4] / 255;
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
      const dx = (H(x + 1, y) - H(x - 1, y)) * k, dy = (H(x, y + 1) - H(x, y - 1)) * k;
      const l = Math.hypot(dx, dy, 1), i = (y * size + x) * 4;
      d[i] = (-dx / l * .5 + .5) * 255; d[i + 1] = (dy / l * .5 + .5) * 255; d[i + 2] = (1 / l * .5 + .5) * 255; d[i + 3] = 255;
    }
  }, { repeat });
}

const cache = {};
const once = (k, f) => cache[k] || (cache[k] = f());

/* hormigón pulido: moteado grande + poro fino */
export const concrete = (tone = 1) => once('concrete' + tone, () => {
  const n = makeNoise(11), r = rng(3);
  const col = dataTex(512, (d, s) => {
    for (let y = 0; y < s; y++) for (let x = 0; x < s; x++) {
      const u = x / s, v = y / s;
      const big = n(u * 6, v * 6, 4) * .5 + .5, fine = n(u * 60, v * 60, 2) * .5 + .5, pore = r() < .004 ? -.25 : 0;
      const g = (.42 + big * .22 + fine * .08 + pore) * tone, i = (y * s + x) * 4;
      d[i] = g * 255; d[i + 1] = g * 252; d[i + 2] = g * 246; d[i + 3] = 255;
    }
  }, { srgb: true });
  const rough = dataTex(256, (d, s) => {
    for (let y = 0; y < s; y++) for (let x = 0; x < s; x++) {
      const v = .38 + (n(x / s * 5 + 9, y / s * 5, 3) * .5 + .5) * .4, i = (y * s + x) * 4; d[i] = d[i + 1] = d[i + 2] = v * 255; d[i + 3] = 255;
    }
  });
  return { map: col, roughnessMap: rough };
});

/* tarima / tablero de madera: vetas deformadas por ruido, tablas con juntas */
export const wood = (kind = 'oak') => once('wood' + kind, () => {
  const P = { oak: [[.62, .45, .30], [.42, .28, .17]], walnut: [[.36, .22, .14], [.20, .12, .07]], ash: [[.80, .70, .57], [.62, .50, .38]] }[kind];
  const n = makeNoise(kind.length * 7 + 3), r = rng(kind.length + 9);
  const planks = 6, S = 1024, off = Array.from({ length: planks }, () => r());
  const col = dataTex(S, (d) => {
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      const p = Math.floor(x / S * planks), u = (x / S * planks) % 1, v = y / S + off[p];
      const warp = n(u * 2 + p * 13, v * 3, 3) * 2.2;
      const ring = Math.sin((u * 9 + warp + p) * 6.2831) * .5 + .5;
      const fib = n(u * 40 + p * 7, v * 600, 1) * .5 + .5;
      let t = Math.pow(ring, 2.4) * .55 + fib * .25 + (n(p * 3.1, v * 2, 2) * .5 + .5) * .3;
      t = Math.min(1, Math.max(0, t));
      const edge = Math.min(u, 1 - u) < .006 ? .45 : 1, i = (y * S + x) * 4, tone = .9 + off[p] * .2;
      d[i] = (P[0][0] + (P[1][0] - P[0][0]) * t) * 255 * edge * tone; d[i + 1] = (P[0][1] + (P[1][1] - P[0][1]) * t) * 255 * edge * tone;
      d[i + 2] = (P[0][2] + (P[1][2] - P[0][2]) * t) * 255 * edge * tone; d[i + 3] = 255;
    }
  }, { srgb: true });
  const h = col.userData.h, rough = dataTex(S, (d) => { for (let i = 0; i < d.length; i += 4) { const v = 150 + (h[i] / 255) * 70; d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255; } });
  return { map: col, roughnessMap: rough, normalMap: normalFrom(h, S, 1.2) };
});

/* metal cepillado: rayas horizontales en la rugosidad */
export const brushed = () => once('brushed', () => {
  const r = rng(77), n = makeNoise(5);
  const t = dataTex(512, (d, s) => {
    const rows = new Float32Array(s); for (let y = 0; y < s; y++) rows[y] = r();
    for (let y = 0; y < s; y++) for (let x = 0; x < s; x++) {
      const v = .32 + rows[y] * .18 + n(x / s * 3, y / s * 90, 2) * .08, i = (y * s + x) * 4; d[i] = d[i + 1] = d[i + 2] = v * 255; d[i + 3] = 255;
    }
  });
  return { roughnessMap: t };
});

/* fibra de carbono: sarga 2x2 */
export const carbon = () => once('carbon', () => {
  const S = 256, cells = 16, c = S / cells;
  const col = dataTex(S, (d) => {
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      const cx = Math.floor(x / c), cy = Math.floor(y / c), warp = ((cx + cy) >> 1) % 2 === 0;
      const u = (x % c) / c, v = (y % c) / c, a = warp ? u : v;
      const sheen = Math.sin(a * Math.PI), g = 10 + sheen * 26, i = (y * S + x) * 4;
      d[i] = g; d[i + 1] = g; d[i + 2] = g * 1.08; d[i + 3] = 255;
    }
  }, { srgb: true, repeat: 1 });
  return { map: col, normalMap: normalFrom(col.userData.h, S, 3) };
});

/* tela / tapicería */
export const fabric = (hex = '#2a2d33') => once('fabric' + hex, () => {
  const base = new THREE.Color(hex), r = rng(4);
  const col = dataTex(256, (d, s) => {
    for (let y = 0; y < s; y++) for (let x = 0; x < s; x++) {
      const w = (Math.sin(x * 1.6) * Math.sin(y * 1.6)) * .08 + (r() - .5) * .06, i = (y * s + x) * 4;
      d[i] = Math.min(255, (base.r + w) * 255 * 1.6); d[i + 1] = Math.min(255, (base.g + w) * 255 * 1.6); d[i + 2] = Math.min(255, (base.b + w) * 255 * 1.6); d[i + 3] = 255;
    }
  }, { srgb: true, repeat: 4 });
  return { map: col, normalMap: normalFrom(col.userData.h, 256, 1.5, 4) };
});

/* yeso / pared pintada: grano muy sutil */
export const plaster = (hex = '#e9e6df', seed = 2) => once('plaster' + hex, () => {
  const n = makeNoise(seed), base = new THREE.Color(hex).convertLinearToSRGB();
  const col = dataTex(512, (d, s) => {
    for (let y = 0; y < s; y++) for (let x = 0; x < s; x++) {
      const v = 1 + n(x / s * 8, y / s * 8, 3) * .03 + n(x / s * 90, y / s * 90, 1) * .015, i = (y * s + x) * 4;
      d[i] = Math.min(255, base.r * v * 255); d[i + 1] = Math.min(255, base.g * v * 255); d[i + 2] = Math.min(255, base.b * v * 255); d[i + 3] = 255;
    }
  }, { srgb: true });
  return { map: col };
});

/* aplica repetición a las texturas de un juego de mapas (clonando para no afectar a otros usos) */
export function tiled(set, rx, ry = rx) {
  const o = {};
  for (const k in set) { const t = set[k]; if (!t || !t.isTexture) continue; const c = t.clone(); c.repeat.set(rx, ry); c.needsUpdate = true; o[k] = c; }
  return o;
}

/* ---------- cámara al hombro: ±5 cm, 0,4 % de mirada, 0,2° de giro ---------- */
export function handheld(camera, t, amt = 1) {
  const s = (a, b, c) => Math.sin(t * a + b) * .6 + Math.sin(t * c + b * 2.1) * .4;
  camera.position.x += s(.71, 1.3, 1.37) * .05 * amt;
  camera.position.y += s(.53, 4.1, 1.13) * .035 * amt;
  camera.rotateY(s(.37, 2.2, .91) * .0042 * amt);
  camera.rotateX(s(.43, 5.7, 1.21) * .0032 * amt);
  camera.rotateZ(s(.29, .7, .83) * .0035 * amt);
}

/* ---------- piezas ---------- */
export function box(w, h, d, mat, x = 0, y = 0, z = 0, parent) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z);
  m.castShadow = m.receiveShadow = true; if (parent) parent.add(m); return m;
}
export function roundBox(w, h, d, r, mat) {
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  const g = new THREE.ExtrudeGeometry(s, { depth: d - r * .6, bevelEnabled: true, bevelThickness: r * .3, bevelSize: r * .3, bevelSegments: 3, curveSegments: 6 });
  g.translate(0, 0, -(d - r * .6) / 2);
  const m = new THREE.Mesh(g, mat); m.castShadow = m.receiveShadow = true; return m;
}
/* tubo entre dos puntos con radios distintos en cada extremo */
const UPV = new THREE.Vector3(0, 1, 0);
export function tube(a, b, r1, r2 = r1, mat, seg = 16) {
  const d = new THREE.Vector3().subVectors(b, a), L = d.length();
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r2, r1, L, seg), mat);
  m.position.copy(a).addScaledVector(d, .5); m.quaternion.setFromUnitVectors(UPV, d.normalize());
  m.castShadow = true; m.receiveShadow = true; return m;
}
/* sombras activadas en todo un grupo */
export function shadows(o, cast = true, receive = true) { o.traverse(m => { if (m.isMesh) { m.castShadow = cast; m.receiveShadow = receive; } }); return o; }

/* pantalla emisiva: brillo en HDR controlado (no satura) */
export function screenMat(map, nits = 1.6) {
  return new THREE.MeshBasicMaterial({ map, color: new THREE.Color(nits, nits, nits) });
}

/* desplaza cámara y mirada a la derecha de la cámara para dejar el objeto a la izquierda del panel HTML */
const _r = new THREE.Vector3(), _u = new THREE.Vector3(0, 1, 0);
export function panelShift(p, l, amt) {
  _r.subVectors(l, p).cross(_u).normalize().multiplyScalar(amt);
  p.add(_r); l.add(_r);
}
