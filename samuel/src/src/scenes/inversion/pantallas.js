// Pantallas de la sala de forex: terminal genérico (sin marcas) con datos inventados y decorativos.
// Todo se dibuja en un canvas de 1024×576 (16:9). Los datos reales de la cartera llegarán más adelante.
import { rng } from '../../core/util.js';

export const SW = 1024, SH = 576;
const SANS = '"Geist", ui-sans-serif, system-ui, sans-serif';
const MONO = 'ui-monospace, "SF Mono", Menlo, Consolas, "DejaVu Sans Mono", monospace';
export const C = {
  bg: '#0a0e13', panel: '#0f141b', line: '#1a222d', grid: '#141b24', text: '#c9d3df', dim: '#6c7a8a',
  up: '#36d39a', down: '#ff5d63', amber: '#f2b33d', blue: '#5aa9ff', violet: '#a78bfa',
};
const f = (w, s, fam = SANS) => `${w} ${s}px ${fam}`;
const fix = (v, d) => v.toFixed(d);

/* ---------- datos inventados: paseo aleatorio de velas ---------- */
export function makeCandles(seed, n, p0, vol) {
  const r = rng(seed), out = [];
  let p = p0, drift = 0;
  for (let i = 0; i < n; i++) {
    drift = drift * .9 + (r() - .5) * vol * .5;
    const o = p, c = o + drift + (r() - .5) * vol * 1.6;
    const h = Math.max(o, c) + r() * vol * .9, l = Math.min(o, c) - r() * vol * .9;
    out.push({ o, h, l, c, v: .3 + r() * .7 + Math.abs(c - o) / vol * .4 });
    p = c;
  }
  return out;
}
const ema = (cs, n) => { const k = 2 / (n + 1); let e = cs[0].c; return cs.map(c => (e = c.c * k + e * (1 - k))); };

/* cabecera común de cada ventana */
function header(g, title, sub, right) {
  g.fillStyle = C.bg; g.fillRect(0, 0, SW, SH);
  g.fillStyle = C.panel; g.fillRect(0, 0, SW, 46);
  g.fillStyle = C.line; g.fillRect(0, 46, SW, 2);
  g.fillStyle = C.amber; g.beginPath(); g.arc(24, 23, 6, 0, 7); g.fill();
  g.textBaseline = 'middle';
  g.fillStyle = C.text; g.font = f(600, 22); g.fillText(title, 42, 24);
  const tw = g.measureText(title).width;
  if (sub) { g.fillStyle = C.dim; g.font = f(500, 17); g.fillText(sub, 56 + tw, 25); }
  if (right) { g.textAlign = 'right'; g.fillStyle = C.dim; g.font = f(500, 16, MONO); g.fillText(right, SW - 20, 25); g.textAlign = 'left'; }
}

/* gráfico de velas con medias, volumen, eje de precios y etiqueta del último precio */
function chart(g, x, y, w, h, cs, dec, opts = {}) {
  const axis = 92, pw = w - axis, vh = h * .16, ph = h - vh - 26;
  let lo = Infinity, hi = -Infinity; cs.forEach(c => { lo = Math.min(lo, c.l); hi = Math.max(hi, c.h); });
  const pad = (hi - lo) * .08; lo -= pad; hi += pad;
  const Y = p => y + (1 - (p - lo) / (hi - lo)) * ph, n = cs.length, cw = pw / n;
  // rejilla y eje
  g.lineWidth = 1; g.font = f(500, 15, MONO); g.textBaseline = 'middle';
  for (let i = 0; i <= 5; i++) {
    const p = lo + (hi - lo) * i / 5, yy = Math.round(Y(p)) + .5;
    g.strokeStyle = C.grid; g.beginPath(); g.moveTo(x, yy); g.lineTo(x + pw, yy); g.stroke();
    g.fillStyle = C.dim; g.fillText(fix(p, dec), x + pw + 12, yy);
  }
  const times = opts.times || [];
  for (let i = 0; i < times.length; i++) {
    const xx = Math.round(x + pw * (i + .5) / times.length) + .5;
    g.strokeStyle = C.grid; g.beginPath(); g.moveTo(xx, y); g.lineTo(xx, y + ph + vh); g.stroke();
    g.fillStyle = C.dim; g.textAlign = 'center'; g.fillText(times[i], xx, y + h - 10); g.textAlign = 'left';
  }
  // volumen
  const vmax = Math.max(...cs.map(c => c.v));
  cs.forEach((c, i) => {
    const vv = c.v / vmax * vh * .9; g.fillStyle = c.c >= c.o ? 'rgba(54,211,154,.25)' : 'rgba(255,93,99,.25)';
    g.fillRect(x + i * cw + cw * .2, y + ph + vh - vv, cw * .6, vv);
  });
  // medias móviles
  [[20, C.amber], [50, C.blue]].forEach(([k, col]) => {
    const e = ema(cs, k); g.strokeStyle = col; g.lineWidth = 2; g.beginPath();
    e.forEach((v, i) => { const xx = x + (i + .5) * cw; i ? g.lineTo(xx, Y(v)) : g.moveTo(xx, Y(v)); }); g.stroke();
  });
  // velas
  cs.forEach((c, i) => {
    const up = c.c >= c.o, xx = x + (i + .5) * cw; g.strokeStyle = g.fillStyle = up ? C.up : C.down;
    g.lineWidth = Math.max(1, cw * .12); g.beginPath(); g.moveTo(xx, Y(c.h)); g.lineTo(xx, Y(c.l)); g.stroke();
    const top = Y(Math.max(c.o, c.c)), bh = Math.max(2, Math.abs(Y(c.o) - Y(c.c)));
    g.fillRect(xx - cw * .33, top, cw * .66, bh);
  });
  // último precio
  const last = cs[n - 1], ly = Y(last.c), col = last.c >= last.o ? C.up : C.down;
  g.setLineDash([5, 5]); g.strokeStyle = col; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x, ly); g.lineTo(x + pw, ly); g.stroke(); g.setLineDash([]);
  g.fillStyle = col; g.fillRect(x + pw + 2, ly - 14, axis - 4, 28);
  g.fillStyle = '#06090c'; g.font = f(700, 15, MONO); g.fillText(fix(last.c, dec), x + pw + 10, ly + 1);
  // leyenda
  g.font = f(500, 15); g.textBaseline = 'middle';
  [['EMA 20', C.amber], ['EMA 50', C.blue]].forEach(([t, col], i) => { g.fillStyle = col; g.fillRect(x + 8 + i * 98, y + 10, 14, 3); g.fillStyle = C.dim; g.fillText(t, x + 28 + i * 98, y + 12); });
}

/* ---------- 1 · gráfico de un par ---------- */
export function drawChart(g, { pair, tf, cs, dec, times }) {
  const last = cs[cs.length - 1], first = cs[0], ch = (last.c - first.o) / first.o * 100;
  header(g, pair, tf, `${ch >= 0 ? '+' : ''}${ch.toFixed(2)} %`);
  chart(g, 14, 62, SW - 28, SH - 76, cs, dec, { times });
}

/* ---------- 2 · gráfico principal con ticket de compra/venta (se actualiza solo) ---------- */
export function drawMain(g, { pair, tf, cs, dec, times }) {
  const last = cs[cs.length - 1], prev = cs[cs.length - 2];
  header(g, pair, tf, 'EN DIRECTO');
  g.fillStyle = C.down; g.beginPath(); g.arc(SW - 132, 24, 5, 0, 7); g.fill();
  // ticket
  const sp = Math.pow(10, -dec) * 13, bid = last.c, ask = last.c + sp, y = 60;
  [[bid, 'VENDER', C.down, 14], [ask, 'COMPRAR', C.up, 232]].forEach(([p, t, col, x]) => {
    g.fillStyle = col === C.up ? 'rgba(54,211,154,.12)' : 'rgba(255,93,99,.12)'; g.fillRect(x, y, 206, 74);
    g.fillStyle = col; g.fillRect(x, y, 4, 74);
    g.font = f(600, 15); g.fillStyle = col; g.textBaseline = 'top'; g.fillText(t, x + 16, y + 10);
    const s = fix(p, dec), big = s.slice(0, -3), mid = s.slice(-3, -1), small = s.slice(-1);
    g.fillStyle = C.text; g.font = f(600, 22, MONO); g.fillText(big, x + 16, y + 38);
    const bw = g.measureText(big).width; g.font = f(700, 34, MONO); g.fillText(mid, x + 16 + bw, y + 30);
    const mw = g.measureText(mid).width; g.font = f(600, 18, MONO); g.fillText(small, x + 18 + bw + mw, y + 30);
  });
  g.textBaseline = 'middle'; g.font = f(500, 15, MONO); g.fillStyle = C.dim;
  g.fillText(`Diferencial ${(sp * Math.pow(10, dec - 1)).toFixed(1)}`, 454, y + 22);
  g.fillText(`Máx ${fix(Math.max(...cs.slice(-40).map(c => c.h)), dec)}  ·  Mín ${fix(Math.min(...cs.slice(-40).map(c => c.l)), dec)}`, 454, y + 52);
  const d = last.c - prev.c; g.textAlign = 'right'; g.font = f(700, 18, MONO); g.fillStyle = d >= 0 ? C.up : C.down;
  g.fillText(`${d >= 0 ? '▲' : '▼'} ${Math.abs(d * Math.pow(10, dec - 1)).toFixed(1)} pips`, SW - 20, y + 37); g.textAlign = 'left';
  chart(g, 14, 150, SW - 28, SH - 164, cs.slice(-64), dec, { times });
}

/* ---------- 3 · mapa de calor de fuerza de divisas ---------- */
const CUR = ['EUR', 'USD', 'GBP', 'JPY', 'CHF', 'AUD', 'CAD', 'NZD'];
export function drawHeat(g, seed = 5) {
  header(g, 'Fuerza de divisas', 'variación diaria', 'MAPA DE CALOR');
  const r = rng(seed), s = CUR.map(() => (r() - .5) * 1.2);
  const x0 = 150, y0 = 96, cw = (SW - x0 - 28) / 8, chh = (SH - y0 - 22) / 8;
  g.textBaseline = 'middle'; g.textAlign = 'center';
  CUR.forEach((c, i) => {
    g.font = f(600, 16); g.fillStyle = C.dim; g.fillText(c, x0 + (i + .5) * cw, y0 - 22);
    g.textAlign = 'right'; g.fillText(c, x0 - 70, y0 + (i + .5) * chh); g.textAlign = 'center';
    // punto de fuerza de cada divisa
    g.fillStyle = s[i] >= 0 ? C.up : C.down; g.beginPath(); g.arc(x0 - 36, y0 + (i + .5) * chh, 4 + Math.abs(s[i]) * 10, 0, 7); g.fill();
  });
  for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) {
    const x = x0 + j * cw, y = y0 + i * chh;
    if (i === j) { g.fillStyle = C.panel; g.fillRect(x + 2, y + 2, cw - 4, chh - 4); continue; }
    const v = s[i] - s[j] + (r() - .5) * .12, a = Math.min(1, Math.abs(v) / .9);
    g.fillStyle = v >= 0 ? `rgba(54,211,154,${.12 + a * .6})` : `rgba(255,93,99,${.12 + a * .6})`;
    g.fillRect(x + 2, y + 2, cw - 4, chh - 4);
    g.fillStyle = a > .55 ? '#071013' : C.text; g.font = f(600, 16, MONO);
    g.fillText(`${v >= 0 ? '+' : ''}${v.toFixed(2)}`, x + cw / 2, y + chh / 2 + 1);
  }
  g.textAlign = 'left';
}

/* ---------- 4 · libro de órdenes y profundidad (se actualiza solo) ---------- */
export function makeBook(seed) { const r = rng(seed); return { r, bids: Array.from({ length: 11 }, () => .2 + r()), asks: Array.from({ length: 11 }, () => .2 + r()) }; }
export function tickBook(b) { const j = a => a.map(v => Math.max(.08, Math.min(1.3, v + (b.r() - .5) * .25))); b.bids = j(b.bids); b.asks = j(b.asks); }
export function drawBook(g, b, mid, dec) {
  header(g, 'Profundidad de mercado', 'EUR/USD', 'NIVEL 2');
  const step = Math.pow(10, -dec) * 2, x0 = 14, w = 470, rows = 22, rh = (SH - 98) / rows, y0 = 90;
  g.textBaseline = 'middle'; g.font = f(600, 14); g.fillStyle = C.dim;
  g.fillText('VOLUMEN', x0 + 10, 70); g.textAlign = 'center'; g.fillText('PRECIO', x0 + w / 2, 70); g.textAlign = 'right'; g.fillText('VOLUMEN', x0 + w - 10, 70); g.textAlign = 'left';
  const mx = 1.3;
  for (let i = 0; i < rows; i++) {
    const ask = i < 11, k = ask ? 10 - i : i - 11, v = ask ? b.asks[k] : b.bids[k], y = y0 + i * rh;
    const p = ask ? mid + step * (k + 1) : mid - step * k;
    const bw = v / mx * (w / 2 - 50);
    g.fillStyle = ask ? 'rgba(255,93,99,.16)' : 'rgba(54,211,154,.16)';
    if (ask) g.fillRect(x0 + w / 2 + 44, y + 2, bw, rh - 4); else g.fillRect(x0 + w / 2 - 44 - bw, y + 2, bw, rh - 4);
    g.font = f(600, 15, MONO); g.fillStyle = ask ? C.down : C.up; g.textAlign = 'center'; g.fillText(fix(p, dec), x0 + w / 2, y + rh / 2);
    g.fillStyle = C.text; g.font = f(500, 14, MONO);
    if (ask) { g.textAlign = 'right'; g.fillText((v * 4.2).toFixed(2) + ' M', x0 + w - 10, y + rh / 2); }
    else { g.textAlign = 'left'; g.fillText((v * 4.2).toFixed(2) + ' M', x0 + 10, y + rh / 2); }
    g.textAlign = 'left';
    if (i === 10) { g.fillStyle = C.line; g.fillRect(x0, y + rh - 1, w, 2); }
  }
  // gráfico de profundidad acumulada
  const dx = x0 + w + 24, dw = SW - dx - 16, dy = 74, dh = SH - dy - 20;
  g.fillStyle = C.panel; g.fillRect(dx, dy, dw, dh);
  const cum = a => a.reduce((o, v) => (o.push((o.length ? o[o.length - 1] : 0) + v), o), []);
  const cb = cum(b.bids), ca = cum(b.asks), top = Math.max(cb[10], ca[10]) * 1.1, Y = v => dy + dh - v / top * (dh - 20);
  [[cb, -1, C.up, 'rgba(54,211,154,.22)'], [ca, 1, C.down, 'rgba(255,93,99,.22)']].forEach(([arr, s, col, fill]) => {
    g.beginPath(); g.moveTo(dx + dw / 2, dy + dh);
    arr.forEach((v, i) => { const xx = dx + dw / 2 + s * (i + 1) / 11 * (dw / 2 - 4); g.lineTo(xx - s * dw / 22 / 2, Y(v)); g.lineTo(xx, Y(v)); });
    g.lineTo(dx + dw / 2 + s * (dw / 2 - 4), dy + dh); g.closePath(); g.fillStyle = fill; g.fill();
    g.strokeStyle = col; g.lineWidth = 2; g.stroke();
  });
  g.fillStyle = C.dim; g.font = f(600, 14); g.textAlign = 'center'; g.fillText('PROFUNDIDAD ACUMULADA', dx + dw / 2, dy + 16); g.textAlign = 'left';
}

/* ---------- 5 · lista de pares con minigráficos ---------- */
export function drawWatch(g, seed = 9) {
  header(g, 'Lista de seguimiento', 'principales y cruces', '');
  const r = rng(seed), P = [['EUR/USD', 1.0842, 4], ['GBP/USD', 1.2714, 4], ['USD/JPY', 151.32, 2], ['USD/CHF', .8817, 4], ['AUD/USD', .6581, 4], ['USD/CAD', 1.3542, 4], ['NZD/USD', .6093, 4], ['EUR/GBP', .8528, 4], ['EUR/JPY', 164.07, 2], ['XAU/USD', 2331.4, 1]];
  const y0 = 82, rh = (SH - y0 - 10) / P.length;
  g.textBaseline = 'middle'; g.font = f(600, 13); g.fillStyle = C.dim;
  g.fillText('PAR', 24, 66); g.fillText('ÚLTIMO', 214, 66); g.fillText('ÚLTIMAS 24 H', 420, 66); g.textAlign = 'right'; g.fillText('VAR.', SW - 24, 66); g.textAlign = 'left';
  P.forEach(([name, p, dec], i) => {
    const y = y0 + i * rh, ch = (r() - .5) * 1.4, up = ch >= 0, col = up ? C.up : C.down;
    if (i % 2) { g.fillStyle = 'rgba(255,255,255,.025)'; g.fillRect(10, y, SW - 20, rh); }
    g.fillStyle = C.text; g.font = f(600, 19); g.fillText(name, 24, y + rh / 2);
    g.font = f(500, 18, MONO); g.fillText(fix(p * (1 + ch / 300), dec), 214, y + rh / 2);
    // minigráfico
    let v = 0; const pts = Array.from({ length: 40 }, (_, k) => (v += (r() - .5) + ch * .05));
    const lo = Math.min(...pts), hi = Math.max(...pts), sx = 420, sw = 360, sh = rh * .6;
    g.strokeStyle = col; g.lineWidth = 2; g.beginPath();
    pts.forEach((q, k) => { const xx = sx + k / 39 * sw, yy = y + rh / 2 + sh / 2 - (q - lo) / (hi - lo || 1) * sh; k ? g.lineTo(xx, yy) : g.moveTo(xx, yy); }); g.stroke();
    g.textAlign = 'right'; g.fillStyle = col; g.font = f(700, 18, MONO); g.fillText(`${up ? '▲' : '▼'} ${Math.abs(ch).toFixed(2)} %`, SW - 24, y + rh / 2); g.textAlign = 'left';
  });
}

/* ---------- cinta de cotizaciones (solo nombres y flechas) ---------- */
const TICK = ['EUR/USD', 'GBP/USD', 'USD/JPY', 'USD/CHF', 'AUD/USD', 'USD/CAD', 'NZD/USD', 'EUR/GBP', 'EUR/JPY', 'GBP/JPY', 'XAU/USD', 'EUR/CHF'];
// ancho exacto de una vuelta de la cinta, para que el empalme no corte ningún nombre
export function tickerWidth(h) {
  const g = document.createElement('canvas').getContext('2d'); g.font = f(700, h * .56, SANS);
  return Math.ceil(TICK.reduce((x, p) => x + g.measureText(p).width + 18 + h * .9 + h * .8, 0) + 30);
}
export function drawTicker(g, w, h) {
  g.fillStyle = '#030303'; g.fillRect(0, 0, w, h);
  const r = rng(31);
  g.textBaseline = 'middle'; g.font = f(700, h * .56, SANS);
  let x = 30;
  TICK.forEach(p => {
    const up = r() > .45;
    g.fillStyle = '#ffb546'; g.fillText(p, x, h / 2 + 2); x += g.measureText(p).width + 18;
    g.fillStyle = up ? '#3dff9e' : '#ff5a5a'; g.fillText(up ? '▲' : '▼', x, h / 2 + 2); x += h * .9;
    g.fillStyle = '#4a3a20'; g.fillText('•', x, h / 2 + 2); x += h * .8;
  });
  // rejilla de LED encima del texto
  g.fillStyle = 'rgba(0,0,0,.55)';
  for (let i = 0; i < w; i += 4) g.fillRect(i, 0, 1, h);
  for (let j = 0; j < h; j += 4) g.fillRect(0, j, w, 1);
  return x;
}

/* esfera de reloj: fondo negro, marcas blancas */
export function drawDial(g, s) {
  const c = s / 2; g.fillStyle = '#0c0d10'; g.beginPath(); g.arc(c, c, c, 0, 7); g.fill();
  for (let i = 0; i < 60; i++) {
    const a = i / 60 * Math.PI * 2, big = i % 5 === 0, r1 = c * .92, r0 = big ? c * .76 : c * .85;
    g.strokeStyle = big ? '#eae6dc' : '#6c6a66'; g.lineWidth = big ? s * .022 : s * .008;
    g.beginPath(); g.moveTo(c + Math.sin(a) * r0, c - Math.cos(a) * r0); g.lineTo(c + Math.sin(a) * r1, c - Math.cos(a) * r1); g.stroke();
  }
}

/* rótulo de ciudad bajo cada reloj */
export function drawLabel(g, w, h, text) {
  g.clearRect(0, 0, w, h);
  g.fillStyle = '#d9d4c8'; g.font = `500 ${h * .52}px "Oswald", "Arial Narrow", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
  if ('letterSpacing' in g) g.letterSpacing = `${h * .12}px`;
  g.fillText(text, w / 2, h / 2 + 1);
}

/* ---------- ciudad de noche para la ventana ---------- */
// Vista desde una planta alta: la ciudad queda casi toda por debajo del horizonte (a la altura de los ojos, 50 % del alto)
// y solo unas pocas torres lo superan. Devuelve las azoteas de esas torres para colocar sus balizas.
export function drawCity(g, w, h) {
  const r = rng(77), hz = Math.round(h * .5), k = w / 4096;
  const sky = g.createLinearGradient(0, 0, 0, hz);
  sky.addColorStop(0, '#010209'); sky.addColorStop(.55, '#070b18'); sky.addColorStop(.85, '#171a2c'); sky.addColorStop(1, '#3a2c34');
  g.fillStyle = sky; g.fillRect(0, 0, w, hz + 2);
  for (let i = 0; i < 220; i++) { g.fillStyle = `rgba(220,225,255,${.12 + r() * .3})`; g.fillRect(r() * w, r() * hz * .75, 1.3 * k + .4, 1.3 * k + .4); }
  // suelo lejano: neblina cálida de la ciudad
  const gr = g.createLinearGradient(0, hz, 0, h); gr.addColorStop(0, '#2a2028'); gr.addColorStop(.12, '#120f15'); gr.addColorStop(1, '#060609');
  g.fillStyle = gr; g.fillRect(0, hz, w, h - hz);
  const win = (x, y, s, a) => { g.fillStyle = r() < .72 ? `rgba(255,${190 + r() * 45 | 0},${120 + r() * 70 | 0},${a})` : `rgba(185,210,255,${a * .9})`; g.fillRect(x, y, s, s * 1.2); };
  // torres que pasan del horizonte (lejos, detrás de todo)
  const tops = [];
  for (let i = 0; i < 7; i++) {
    const bw = (26 + r() * 40) * k, bh = (h * (.05 + r() * .13)), x = (.08 + r() * .84) * w, y = hz + h * .01 - bh;
    g.fillStyle = '#07080e'; g.fillRect(x, y, bw, hz + h * .02 - y);
    for (let yy = y + 6 * k; yy < hz; yy += 7 * k) for (let xx = x + 3 * k; xx < x + bw - 4 * k; xx += 6 * k) if (r() < .28) win(xx, yy, 2.4 * k, .35 + r() * .45);
    g.fillStyle = '#0d0f18'; g.fillRect(x + bw * .45, y - 14 * k, 2 * k, 14 * k);   // antena
    tops.push([x + bw / 2, y - 14 * k]);
  }
  // filas de edificios de lejos a cerca: cada fila más grande y más baja en la imagen
  const ROWS = 34;
  for (let j = 0; j < ROWS; j++) {
    const t = j / (ROWS - 1), base = hz + Math.pow(t, 1.7) * (h - hz) * 1.08 + 2 * k, s = (4 + t * 38) * k;
    // calle de la fila: luces de sodio
    g.fillStyle = `rgba(255,170,80,${.18 + t * .2})`; g.fillRect(0, base, w, Math.max(1, s * .06));
    for (let x = -r() * s * 3; x < w; ) {
      const bw = s * (2 + r() * 3.5), bh = s * (1 + Math.pow(r(), 2) * 4.5), y = base - bh;
      const tone = 8 + r() * 8 | 0; g.fillStyle = `rgb(${tone},${tone},${tone + 5})`; g.fillRect(x, y, bw, bh);
      // ventanas pequeñas
      const ws = Math.max(1.4, s * .19), gap = ws * 2, lit = (.14 + r() * .34) * (.6 + t * .4), fade = .6 + t * .4;
      for (let yy = y + gap; yy < base - ws; yy += gap * 1.15) for (let xx = x + ws; xx < x + bw - ws * 1.5; xx += gap) if (r() < lit) win(xx, yy, ws, (.3 + r() * .55) * fade);
      // azotea iluminada de vez en cuando
      if (r() < .08) { g.fillStyle = 'rgba(255,220,170,.35)'; g.fillRect(x, y, bw, Math.max(1, s * .06)); }
      x += bw + s * (.2 + r() * 1.2);
    }
  }
  // neblina: lo lejano se funde con el resplandor del horizonte
  const hz2 = g.createLinearGradient(0, hz - h * .04, 0, hz + h * .2);
  hz2.addColorStop(0, 'rgba(70,52,62,0)'); hz2.addColorStop(.2, 'rgba(70,52,62,.38)'); hz2.addColorStop(.5, 'rgba(45,34,44,.16)'); hz2.addColorStop(1, 'rgba(30,24,32,0)');
  g.fillStyle = hz2; g.fillRect(0, hz - h * .04, w, h * .24);
  return tops.map(([x, y]) => [x / w, y / h]);
}
