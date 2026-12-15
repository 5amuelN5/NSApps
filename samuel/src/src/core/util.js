// Utilidades compartidas: colores, salas, ruido, texturas y dibujo de gráficos.
import * as THREE from 'three';

export const FONT = '"Geist", ui-sans-serif, system-ui, sans-serif';
export const PRINT = '"Oswald", "Arial Narrow", sans-serif';

export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const ease = t => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const damp = (a, b, l, dt) => a + (b - a) * (1 - Math.exp(-l * dt));
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

export function rng(seed) {
  let s = seed % 2147483647; if (s <= 0) s += 2147483646;
  return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
}

/* ruido de valor 2D con octavas */
export function makeNoise(seed) {
  const r = rng(seed), perm = [...Array(256).keys()];
  for (let i = 255; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [perm[i], perm[j]] = [perm[j], perm[i]]; }
  const p = new Uint8Array(512); for (let i = 0; i < 512; i++) p[i] = perm[i & 255];
  const g = new Float32Array(256).map(() => r() * 2 - 1);
  const h = (a, b) => g[p[(p[a & 255] + b) & 255]];
  function n(x, y) {
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
    const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    const a = h(xi, yi), b = h(xi + 1, yi), c = h(xi, yi + 1), d = h(xi + 1, yi + 1);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  }
  return (x, y, oct = 4) => { let s = 0, amp = 1, f = 1, nn = 0; for (let i = 0; i < oct; i++) { s += n(x * f, y * f) * amp; nn += amp; amp *= .5; f *= 2.03; } return s / nn; };
}

export function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'); if (draw) draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  Object.defineProperties(t.userData, { c: { value: c, enumerable: false }, g: { value: g, enumerable: false } }); return t;   // fuera de JSON al clonar
}

