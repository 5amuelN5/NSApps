// Dibujo en canvas de lo que se ve en el cubículo: las dos pantallas, el folio de formación y los pósits.
// Todo se dibuja en unidades "de diseño" (2048×1152, 1240×1754…); quien llama escala el canvas si hace falta.
import { FONT, PRINT } from '../../core/util.js';
import { PERSON, ABOUT, JOBS, SKILLS, STUDY, monthName, since } from './cv.js';

export const HAND = '"Caveat", "Segoe Print", "Bradley Hand", cursive';
const RED = '#b4382c';

export function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
function font(g, w, s, fam, ls = 0) { g.font = `${w} ${s}px ${fam}`; if ('letterSpacing' in g) g.letterSpacing = ls + 'px'; }
function lines(g, text, maxW) {
  const out = []; let line = '';
  for (const w of text.split(' ')) { const t = line ? line + ' ' + w : w; if (line && g.measureText(t).width > maxW) { out.push(line); line = w; } else line = t; }
  if (line) out.push(line); return out;
}
function wrap(g, text, x, y, maxW, lh) { for (const l of lines(g, text, maxW)) { g.fillText(l, x, y); y += lh; } return y; }

/* ---------- escritorio del sistema ---------- */
export function wallpaper(g, w, h) {
  const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#0d1b2e'); gr.addColorStop(.55, '#1d3550'); gr.addColorStop(1, '#3b2f4a');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  [[.25, .35, .3, 'rgba(90,160,220,.35)'], [.72, .62, .36, 'rgba(200,120,170,.25)'], [.55, .2, .24, 'rgba(120,200,190,.2)']].forEach(([x, y, r, c]) => {
    const rg = g.createRadialGradient(x * w, y * h, 0, x * w, y * h, r * w); rg.addColorStop(0, c); rg.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = rg; g.fillRect(0, 0, w, h);
  });
}
function menuBar(g, w, app) {
  g.fillStyle = 'rgba(8,12,20,.62)'; g.fillRect(0, 0, w, 40);
  g.textBaseline = 'middle'; font(g, 600, 21, FONT); g.fillStyle = 'rgba(255,255,255,.92)';
  g.fillText('◆', 26, 21); g.fillText(app, 62, 21);
  font(g, 400, 21, FONT); g.fillStyle = 'rgba(255,255,255,.7)';
  let x = 62 + g.measureText(app).width + 40; ['Archivo', 'Editar', 'Ver', 'Ventana'].forEach(t => { g.fillText(t, x, 21); x += g.measureText(t).width + 32; });
  const d = new Date(), dias = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'], mes = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  const clock = `${dias[d.getDay()]} ${d.getDate()} ${mes[d.getMonth()]}   ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  g.textAlign = 'right'; g.fillText(clock, w - 26, 21); g.textAlign = 'left'; g.textBaseline = 'top';
}
// ventana con sombra y barra de título; devuelve el rectángulo de contenido
function windowFrame(g, w, h, { bg, bar, title, titleCol }) {
  const X = 26, Y = 58, W = w - 52, H = h - 58 - 22;
  g.save(); g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 44; g.shadowOffsetY = 14; g.fillStyle = bg; rr(g, X, Y, W, H, 16); g.fill(); g.restore();
  g.save(); rr(g, X, Y, W, H, 16); g.clip();
  g.fillStyle = bar; g.fillRect(X, Y, W, 50);
  ['#ff5f57', '#febc2e', '#28c840'].forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(X + 30 + i * 30, Y + 25, 9, 0, 7); g.fill(); });
  g.textBaseline = 'middle'; g.textAlign = 'center'; font(g, 500, 21, FONT); g.fillStyle = titleCol; g.fillText(title, X + W / 2, Y + 26);
  g.textAlign = 'left'; g.textBaseline = 'top'; g.restore();
  return { X, Y: Y + 50, W, H: H - 50 };
}

/* ---------- pantalla izquierda: sobre mí ---------- */
export function drawProfile(g, w, h, photo) {
  wallpaper(g, w, h); menuBar(g, w, 'Perfil');
  const c = windowFrame(g, w, h, { bg: '#f7f5f0', bar: '#e8e4dc', title: 'Sobre mí — Samuel Núñez Souto', titleCol: '#5a564e' });
  g.save(); rr(g, c.X, c.Y - 50, c.W, c.H + 50, 16); g.clip();
  // barra lateral: foto, nombre y ficha
  const SW = 560; g.fillStyle = '#eeeae1'; g.fillRect(c.X, c.Y, SW, c.H); g.fillStyle = '#ddd7cb'; g.fillRect(c.X + SW, c.Y, 2, c.H);
  const px = c.X + SW / 2, py = c.Y + 175, pr = 118;
  g.save(); g.beginPath(); g.arc(px, py, pr, 0, 7); g.clip();
  if (photo) { const s = Math.max(2 * pr / photo.width, 2 * pr / photo.height); g.drawImage(photo, px - photo.width * s / 2, py - photo.height * s / 2, photo.width * s, photo.height * s); }
  else { g.fillStyle = '#2a2d33'; g.fillRect(px - pr, py - pr, 2 * pr, 2 * pr); g.fillStyle = '#EDE6D8'; g.textAlign = 'center'; g.textBaseline = 'middle'; font(g, 600, 90, PRINT); g.fillText('SN', px, py); }
  g.restore(); g.textAlign = 'left'; g.textBaseline = 'top';
  g.strokeStyle = '#fff'; g.lineWidth = 8; g.beginPath(); g.arc(px, py, pr + 4, 0, 7); g.stroke();
  g.fillStyle = '#3cb56a'; g.beginPath(); g.arc(px + pr * .72, py + pr * .72, 17, 0, 7); g.fill(); g.strokeStyle = '#eeeae1'; g.lineWidth = 6; g.stroke();
  g.textAlign = 'center'; g.fillStyle = '#1d1b18'; font(g, 600, 50, PRINT, 2); g.fillText(PERSON.name.toUpperCase(), px, py + pr + 40);
  font(g, 400, 23, FONT); g.fillStyle = '#6f6a61'; g.fillText(PERSON.place, px, py + pr + 104);
  g.textAlign = 'left';
  let y = py + pr + 170; const fx0 = c.X + 52, fx1 = c.X + SW - 52;
  font(g, 500, 20, PRINT, 5); g.fillStyle = RED; g.fillText('FICHA', fx0, y); y += 44;
  ABOUT.facts.forEach(([k, v]) => {
    g.fillStyle = 'rgba(0,0,0,.09)'; g.fillRect(fx0, y, fx1 - fx0, 2); y += 16;
    font(g, 400, 23, FONT); g.fillStyle = '#7a7468'; g.fillText(k, fx0, y);
    font(g, 500, 25, FONT); g.fillStyle = '#1d1b18'; g.textAlign = 'right'; g.fillText(v, fx1, y - 1); g.textAlign = 'left'; y += 46;
  });
  g.fillStyle = 'rgba(0,0,0,.09)'; g.fillRect(fx0, y, fx1 - fx0, 2); y += 18;
  font(g, 400, 23, FONT); g.fillStyle = '#7a7468'; g.fillText('Avance del grado', fx0, y);
  font(g, 600, 25, FONT); g.fillStyle = '#1d1b18'; g.textAlign = 'right'; g.fillText(ABOUT.degree + ' %', fx1, y - 1); g.textAlign = 'left'; y += 42;
  g.fillStyle = '#dcd5c8'; rr(g, fx0, y, fx1 - fx0, 14, 7); g.fill(); g.fillStyle = RED; rr(g, fx0, y, (fx1 - fx0) * ABOUT.degree / 100, 14, 7); g.fill();

  // columna principal
  const x0 = c.X + SW + 92, x1 = c.X + c.W - 92, mw = x1 - x0;
  y = c.Y + 64;
  font(g, 500, 22, PRINT, 6); g.fillStyle = RED; g.fillText('SOBRE MÍ', x0, y); y += 46;
  font(g, 500, 56, FONT, -1); g.fillStyle = '#1d1b18'; y = wrap(g, ABOUT.thesis, x0, y, mw, 66) + 22;
  // pilares abajo, el texto ocupa lo que queda
  const ph = 150, pTop = c.Y + c.H - 64 - ph;
  for (let s = 29; s >= 22; s--) {   // el tamaño de letra más grande que quepa
    font(g, 400, s, FONT); let yy = y + (s * 1.5) * lines(g, ABOUT.intro, mw).length + 18;
    ABOUT.paras.forEach(p => { yy += s * 1.48 * lines(g, p, mw).length + 16; });
    if (yy < pTop - 26 || s === 22) {
      font(g, 500, s + 2, FONT); g.fillStyle = '#3d3933'; y = wrap(g, ABOUT.intro, x0, y, mw, (s + 2) * 1.45) + 18;
      font(g, 400, s, FONT); g.fillStyle = '#45413a';
      ABOUT.paras.forEach(p => { y = wrap(g, p, x0, y, mw, s * 1.48) + 16; });
      break;
    }
  }
  const pw = (mw - 2 * 24) / 3;
  ABOUT.pillars.forEach((p, i) => {
    const x = x0 + i * (pw + 24);
    g.fillStyle = '#fff'; rr(g, x, pTop, pw, ph, 14); g.fill(); g.strokeStyle = '#e1dbd0'; g.lineWidth = 2; g.stroke();
    g.fillStyle = RED; g.fillRect(x + 28, pTop + 28, 34, 4);
    font(g, 600, 38, PRINT, 1); g.fillStyle = '#1d1b18'; g.fillText(p.t.toUpperCase(), x + 28, pTop + 46);
    font(g, 400, 22, FONT); g.fillStyle = '#6f6a61'; g.fillText(p.s, x + 28, pTop + 102);
  });
  g.restore();
}

/* ---------- pantalla derecha: experiencia ---------- */
export function drawExperience(g, w, h) {
  wallpaper(g, w, h); menuBar(g, w, 'Experiencia');
  const c = windowFrame(g, w, h, { bg: '#14161a', bar: '#1d2025', title: 'Experiencia — posiciones abiertas', titleCol: '#9097a0' });
  const x0 = c.X + 92, x1 = c.X + c.W - 92;
  let y = c.Y + 56;
  font(g, 500, 22, PRINT, 6); g.fillStyle = '#e8705f'; g.fillText('EXPERIENCIA', x0, y); y += 42;
  font(g, 600, 64, PRINT, 1); g.fillStyle = '#f2eee7'; g.fillText('CUATRO POSICIONES ABIERTAS', x0, y);
  font(g, 400, 23, FONT); g.fillStyle = '#868d96'; g.textAlign = 'right'; g.fillText('El tiempo en cada puesto se calcula solo', x1, y + 34); g.textAlign = 'left';
  y += 112;
  const top = y, rowH = (c.Y + c.H - 40 - top) / JOBS.length, lx = x0 + 318, tx = lx + 58, tw = x1 - tx;
  // línea de tiempo
  g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(lx - 1.5, top + 22, 3, rowH * (JOBS.length - 1));
  JOBS.forEach((j, i) => {
    const ry = top + i * rowH;
    if (i) { g.fillStyle = 'rgba(255,255,255,.07)'; g.fillRect(tx, ry - 18, tw, 2); }
    g.fillStyle = j.col; g.beginPath(); g.arc(lx, ry + 22, 12, 0, 7); g.fill();
    g.strokeStyle = '#14161a'; g.lineWidth = 6; g.stroke();
    if (i < 2 || true) { g.strokeStyle = j.col; g.globalAlpha = .35; g.lineWidth = 2; g.beginPath(); g.arc(lx, ry + 22, 21, 0, 7); g.stroke(); g.globalAlpha = 1; }
    // fecha y tiempo
    font(g, 500, 34, PRINT, 1); g.fillStyle = '#f2eee7'; g.fillText(monthName(j.from).toUpperCase(), x0, ry + 4);
    font(g, 400, 22, FONT); g.fillStyle = '#868d96'; g.fillText('hasta hoy', x0, ry + 50);
    font(g, 500, 24, FONT); g.fillStyle = j.col; g.fillText(since(j.from), x0, ry + 82);
    // puesto, empresa y etiquetas
    font(g, 600, 44, PRINT, .5); g.fillStyle = '#f6f2ea'; g.fillText(j.role.toUpperCase(), tx, ry);
    let rx = tx + g.measureText(j.role.toUpperCase()).width + 22;
    font(g, 500, 27, FONT); g.fillStyle = j.col; g.fillText(j.org, rx, ry + 12);
    if (j.badge) {
      rx += g.measureText(j.org).width + 20; font(g, 600, 23, FONT); const bw = g.measureText(j.badge).width + 26;
      g.fillStyle = 'rgba(60,200,120,.16)'; rr(g, rx, ry + 8, bw, 38, 19); g.fill(); g.fillStyle = '#5fe39a'; g.fillText(j.badge, rx + 13, ry + 15);
    }
    font(g, 400, 25, FONT); g.fillStyle = '#b8bec6'; const ty = wrap(g, j.text, tx, ry + 64, tw, 36);
    // etiquetas
    font(g, 500, 20, FONT); let cx = tx; const cy = Math.max(ty + 8, ry + 108);
    j.tags.forEach(t => {
      const tw2 = g.measureText(t).width + 28;
      g.strokeStyle = 'rgba(255,255,255,.2)'; g.lineWidth = 2; rr(g, cx, cy, tw2, 36, 18); g.stroke();
      g.fillStyle = '#cfd4da'; g.fillText(t, cx + 14, cy + 7); cx += tw2 + 10;
    });
  });
}

/* ---------- folio: formación (letra grande: se lee también en el móvil) ---------- */
export function drawFormation(g, w, h) {
  g.fillStyle = '#f7f5ef'; g.fillRect(0, 0, w, h);
  let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(${r() < .5 ? '0,0,0' : '255,255,255'},${.015 + r() * .025})`; g.fillRect(r() * w, r() * h, 1 + r() * 3, 1); }
  g.save(); g.translate(w - 200, h - 250); for (let k = 0; k < 3; k++) { g.strokeStyle = `rgba(140,92,48,${.07 - k * .02})`; g.lineWidth = 9 - k * 3; g.beginPath(); g.ellipse(0, 0, 105 + k * 3, 100 + k * 2, .3, .4 + k, 5.6 + k * .3); g.stroke(); } g.restore();

  const M = 96, R = w - M, TW = R - M; let y = 84;
  font(g, 500, 24, PRINT, 5); g.fillStyle = '#8a857b'; g.fillText('CURRÍCULUM · ' + PERSON.name.toUpperCase(), M, y); y += 46;
  font(g, 600, 136, PRINT, 1); g.fillStyle = '#1b1a17'; g.fillText('FORMACIÓN', M - 4, y); y += 166;
  g.fillStyle = '#1b1a17'; g.fillRect(M, y, TW, 5); y += 42;

  const label = t => { font(g, 600, 30, PRINT, 6); g.fillStyle = RED; g.fillText(t, M, y); y += 54; };
  label('GRADO');
  const D = STUDY.degree;
  font(g, 600, 60, FONT, -.5);
  const dl = lines(g, D.t, TW);
  dl.forEach((l, i) => {
    const lw = g.measureText(l).width;
    g.save(); g.fillStyle = 'rgba(255,224,70,.55)'; g.translate(M - 8, y + 14 + i * 72); g.rotate(-.006); g.fillRect(0, 0, lw + 18, 54); g.restore();
    g.fillStyle = '#1b1a17'; g.fillText(l, M, y + i * 72);
  });
  y += dl.length * 72 + 8;
  font(g, 400, 44, FONT); g.fillStyle = '#3e3a34'; g.fillText(D.s + ' · ' + D.d, M, y); y += 78;
  const bw = TW - 190;
  g.fillStyle = '#e2ddd2'; rr(g, M, y, bw, 28, 14); g.fill(); g.fillStyle = '#1b1a17'; rr(g, M, y, bw * D.pct / 100, 28, 14); g.fill();
  font(g, 600, 62, PRINT); g.textAlign = 'right'; g.fillText(D.pct + ' %', R, y - 18); g.textAlign = 'left'; y += 52;
  font(g, 400, 36, FONT); g.fillStyle = '#6f6a61'; g.fillText('del grado completado · termina en junio de 2027', M, y); y += 56;
  g.save(); g.translate(R - 290, y + 4); g.rotate(-.05); font(g, 700, 58, HAND); g.fillStyle = '#26489a'; g.fillText('¡ya queda poco!', 0, 0);
  g.strokeStyle = '#26489a'; g.lineWidth = 4; g.beginPath(); g.moveTo(-26, 24); g.quadraticCurveTo(-90, 6, -100, -40); g.stroke(); g.beginPath(); g.moveTo(-113, -26); g.lineTo(-100, -44); g.lineTo(-86, -28); g.stroke(); g.restore();
  y += 86;

  label('CURSOS');
  STUDY.courses.forEach((co, i) => {
    font(g, 600, 48, FONT, -.3); g.fillStyle = '#1b1a17'; y = wrap(g, co.t, M, y, TW, 58) + 6;
    font(g, 400, 38, FONT); g.fillStyle = '#4f4a43'; g.fillText(`${co.s} · ${co.d}`, M, y, TW); y += 54;
    const tag = co.live ? 'EN CURSO' : 'COMPLETADO'; font(g, 600, 26, PRINT, 3); const tw = g.measureText(tag).width + 34;
    g.strokeStyle = co.live ? '#2b5fb8' : '#2f8a55'; g.lineWidth = 3; rr(g, M, y, tw, 44, 22); g.stroke();
    g.fillStyle = g.strokeStyle; g.fillText(tag, M + 17, y + 8);
    y += 66; if (i < STUDY.courses.length - 1) { g.fillStyle = 'rgba(0,0,0,.1)'; g.fillRect(M, y, TW, 2); y += 26; }
  });
  y += 30;
  label('CERTIFICACIONES');
  STUDY.certs.forEach(t => {
    g.strokeStyle = '#1b1a17'; g.lineWidth = 3.5; g.strokeRect(M + 2, y + 6, 36, 36);
    g.strokeStyle = '#26489a'; g.lineWidth = 6; g.beginPath(); g.moveTo(M + 7, y + 23); g.lineTo(M + 19, y + 38); g.lineTo(M + 48, y - 2); g.stroke();
    font(g, 400, 40, FONT); g.fillStyle = '#2a2723'; y = wrap(g, t, M + 70, y, TW - 70, 52) + 14;
  });
}

/* ---------- pantallas en vertical (móvil): mismo contenido, letra grande ---------- */
export function drawProfileP(g, w, h, photo) {
  wallpaper(g, w, h); menuBar(g, w, 'Perfil');
  const c = windowFrame(g, w, h, { bg: '#f7f5f0', bar: '#e8e4dc', title: 'Sobre mí', titleCol: '#5a564e' });
  const x0 = c.X + 58, x1 = c.X + c.W - 58, mw = x1 - x0;
  // cabecera: foto y nombre
  const pr = 108, px = x0 + pr, py = c.Y + 46 + pr;
  g.save(); g.beginPath(); g.arc(px, py, pr, 0, 7); g.clip();
  if (photo) { const s = Math.max(2 * pr / photo.width, 2 * pr / photo.height); g.drawImage(photo, px - photo.width * s / 2, py - photo.height * s / 2, photo.width * s, photo.height * s); }
  else { g.fillStyle = '#2a2d33'; g.fillRect(px - pr, py - pr, 2 * pr, 2 * pr); }
  g.restore(); g.strokeStyle = '#fff'; g.lineWidth = 8; g.beginPath(); g.arc(px, py, pr + 4, 0, 7); g.stroke();
  const nx = x0 + 2 * pr + 40;
  font(g, 600, 60, PRINT, 1); g.fillStyle = '#1d1b18'; g.fillText('SAMUEL', nx, py - 82); g.fillText('NÚÑEZ SOUTO', nx, py - 16);
  font(g, 400, 32, FONT); g.fillStyle = '#6f6a61'; g.fillText('Madrid', nx, py + 60);
  let y = py + pr + 52;
  g.fillStyle = '#ddd7cb'; g.fillRect(x0, y, mw, 2); y += 40;
  font(g, 600, 30, PRINT, 6); g.fillStyle = RED; g.fillText('SOBRE MÍ', x0, y); y += 54;
  font(g, 500, 64, FONT, -1); g.fillStyle = '#1d1b18'; y = wrap(g, ABOUT.thesis, x0, y, mw, 76) + 26;
  const ph = 132, pTop = c.Y + c.H - 44 - ph;
  for (let s = 44; s >= 34; s--) {
    font(g, 400, s, FONT); let yy = y + (s + 2) * 1.42 * lines(g, ABOUT.intro, mw).length + 22;
    ABOUT.paras.forEach(p => { yy += s * 1.42 * lines(g, p, mw).length + 22; });
    if (yy < pTop - 20 || s === 34) {
      font(g, 500, s + 2, FONT); g.fillStyle = '#3d3933'; y = wrap(g, ABOUT.intro, x0, y, mw, (s + 2) * 1.42) + 22;
      font(g, 400, s, FONT); g.fillStyle = '#45413a';
      ABOUT.paras.forEach(p => { y = wrap(g, p, x0, y, mw, s * 1.42) + 22; });
      break;
    }
  }
  const pw = (mw - 2 * 16) / 3;
  ABOUT.pillars.forEach((p, i) => {
    const x = x0 + i * (pw + 16);
    g.fillStyle = '#fff'; rr(g, x, pTop, pw, ph, 14); g.fill(); g.strokeStyle = '#e1dbd0'; g.lineWidth = 2; g.stroke();
    g.fillStyle = RED; g.fillRect(x + 22, pTop + 24, 30, 4);
    font(g, 600, 40, PRINT, .5); g.fillStyle = '#1d1b18'; g.fillText(p.t.toUpperCase(), x + 22, pTop + 44, pw - 40);
    font(g, 400, 22, FONT); g.fillStyle = '#6f6a61'; g.fillText(p.s, x + 22, pTop + 96, pw - 40);
  });
}
export function drawExperienceP(g, w, h) {
  wallpaper(g, w, h); menuBar(g, w, 'Experiencia');
  const c = windowFrame(g, w, h, { bg: '#14161a', bar: '#1d2025', title: 'Experiencia', titleCol: '#9097a0' });
  const x0 = c.X + 58, x1 = c.X + c.W - 58, mw = x1 - x0;
  let y = c.Y + 46;
  font(g, 600, 30, PRINT, 6); g.fillStyle = '#e8705f'; g.fillText('EXPERIENCIA', x0, y); y += 50;
  font(g, 600, 76, PRINT, .5); g.fillStyle = '#f2eee7'; g.fillText('CUATRO POSICIONES', x0, y); y += 84; g.fillText('ABIERTAS', x0, y); y += 110;
  const lx = x0 + 14, tx = x0 + 58, tw = x1 - tx, top = y, rowH = (c.Y + c.H - 30 - top) / JOBS.length;
  g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(lx - 1.5, top + 20, 3, rowH * (JOBS.length - 1));
  JOBS.forEach((j, i) => {
    let ry = top + i * rowH;
    g.fillStyle = j.col; g.beginPath(); g.arc(lx, ry + 20, 13, 0, 7); g.fill(); g.strokeStyle = '#14161a'; g.lineWidth = 6; g.stroke();
    font(g, 500, 34, PRINT, 1.5); g.fillStyle = j.col; g.fillText(`${monthName(j.from).toUpperCase()} · ${since(j.from).toUpperCase()}`, tx, ry); ry += 50;
    font(g, 600, 60, PRINT, .5); g.fillStyle = '#f6f2ea'; g.fillText(j.role.toUpperCase(), tx, ry, tw); ry += 72;
    font(g, 500, 38, FONT); g.fillStyle = '#e6e1d8'; g.fillText(j.org, tx, ry);
    if (j.badge) { const ow = g.measureText(j.org).width + 18; font(g, 600, 30, FONT); const bw = g.measureText(j.badge).width + 28; g.fillStyle = 'rgba(60,200,120,.16)'; rr(g, tx + ow, ry - 2, bw, 46, 23); g.fill(); g.fillStyle = '#5fe39a'; g.fillText(j.badge, tx + ow + 14, ry + 6); }
    ry += 60;
    font(g, 400, 36, FONT); g.fillStyle = '#c3c8cf'; ry = wrap(g, j.text, tx, ry, tw, 50) + 8;
    font(g, 500, 27, FONT); let cx = tx;
    j.tags.forEach(t => { const w2 = g.measureText(t).width + 30; if (cx + w2 > x1) return; g.strokeStyle = 'rgba(255,255,255,.22)'; g.lineWidth = 2; rr(g, cx, ry, w2, 44, 22); g.stroke(); g.fillStyle = '#cfd4da'; g.fillText(t, cx + 15, ry + 9); cx += w2 + 10; });
  });
}

/* ---------- corcho ---------- */
export function drawNote(g, w, h, [skill, where], col) {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, col); gr.addColorStop(1, shade(col, -.1));
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(0,0,0,.05)'; g.fillRect(0, 0, w, 40);
  g.textAlign = 'center';
  let fs = 64; font(g, 700, fs, HAND); let ls = lines(g, skill, w - 46);
  while ((ls.length > 3 || ls.some(l => g.measureText(l).width > w - 40)) && fs > 40) { fs -= 4; font(g, 700, fs, HAND); ls = lines(g, skill, w - 46); }
  const lh = fs * .98, y0 = 52 + (h - 120 - ls.length * lh) / 2;
  g.fillStyle = '#1d2a42'; ls.forEach((l, i) => g.fillText(l, w / 2, y0 + i * lh));
  font(g, 500, 22, PRINT, 3); g.fillStyle = 'rgba(30,30,30,.55)'; g.fillText(where.toUpperCase(), w / 2, h - 52);
  g.textAlign = 'left';
}
export function drawCard(g, w, h, title, col) {
  g.fillStyle = '#fbf9f4'; g.fillRect(0, 0, w, h);
  g.fillStyle = col; g.fillRect(0, 0, w, 16);
  g.fillStyle = 'rgba(120,150,200,.35)'; for (let y = 58; y < h; y += 30) g.fillRect(0, y, w, 1.5);
  g.textAlign = 'center'; g.textBaseline = 'middle'; font(g, 600, 40, PRINT, 2); g.fillStyle = '#1d1b18'; g.fillText(title.toUpperCase(), w / 2, h / 2 + 8);
  g.textAlign = 'left'; g.textBaseline = 'top';
}
export function drawTape(g, w, h, text) {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2a2a2c'); gr.addColorStop(.5, '#151516'); gr.addColorStop(1, '#0c0c0d');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.textAlign = 'center'; g.textBaseline = 'middle'; font(g, 600, h * .5, PRINT, 9); g.fillStyle = '#f4f1ea'; g.fillText(text, w / 2 + 4, h / 2 + 2);
  g.textAlign = 'left'; g.textBaseline = 'top';
}
export function drawCorkCaption(g, w, h) {
  g.fillStyle = '#fbf9f4'; g.fillRect(0, 0, w, h);
  g.textBaseline = 'top'; font(g, 400, 30, FONT); g.fillStyle = '#4a463f';
  wrap(g, 'Mi mapa de calor: tres sectores y dónde he aprendido cada cosa.', 26, 24, w - 52, 40);
}
function shade(hex, k) {
  const n = parseInt(hex.slice(1), 16), f = v => Math.max(0, Math.min(255, Math.round(v * (1 + k))));
  return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`;
}
