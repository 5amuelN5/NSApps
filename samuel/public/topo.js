/* samuel.nunezsouto.com — fondo de mapa topográfico y ruta hasta la foto.
 * Las curvas de nivel se calculan en vivo (marching squares sobre ruido simplex).
 * La foto es la cima: el relieve sube hacia ella y las curvas la rodean.
 * El cursor levanta una pequeña colina a su paso. */
(function () {
  'use strict';
  var cv = document.getElementById('topo');
  if (!cv || !cv.getContext) return;
  var ctx = cv.getContext('2d');
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var root = document.documentElement;

  /* ---------- ruido simplex 3D (Stefan Gustavson, dominio público) ---------- */
  var grad3 = [1,1,0,-1,1,0,1,-1,0,-1,-1,0,1,0,1,-1,0,1,1,0,-1,-1,0,-1,0,1,1,0,-1,1,0,1,-1,0,-1,-1];
  var perm = new Uint8Array(512), pm12 = new Uint8Array(512);
  (function seed(s) {
    var p = new Uint8Array(256), i;
    for (i = 0; i < 256; i++) p[i] = i;
    for (i = 255; i > 0; i--) { s = (s * 16807) % 2147483647; var j = s % (i + 1), t = p[i]; p[i] = p[j]; p[j] = t; }
    for (i = 0; i < 512; i++) { perm[i] = p[i & 255]; pm12[i] = perm[i] % 12; }
  })(20221003);
  var F3 = 1 / 3, G3 = 1 / 6;
  function noise(x, y, z) {
    var s = (x + y + z) * F3, i = Math.floor(x + s), j = Math.floor(y + s), k = Math.floor(z + s);
    var t = (i + j + k) * G3, x0 = x - i + t, y0 = y - j + t, z0 = z - k + t;
    var i1, j1, k1, i2, j2, k2;
    if (x0 >= y0) {
      if (y0 >= z0) { i1 = 1; j1 = 0; k1 = 0; i2 = 1; j2 = 1; k2 = 0; }
      else if (x0 >= z0) { i1 = 1; j1 = 0; k1 = 0; i2 = 1; j2 = 0; k2 = 1; }
      else { i1 = 0; j1 = 0; k1 = 1; i2 = 1; j2 = 0; k2 = 1; }
    } else {
      if (y0 < z0) { i1 = 0; j1 = 0; k1 = 1; i2 = 0; j2 = 1; k2 = 1; }
      else if (x0 < z0) { i1 = 0; j1 = 1; k1 = 0; i2 = 0; j2 = 1; k2 = 1; }
      else { i1 = 0; j1 = 1; k1 = 0; i2 = 1; j2 = 1; k2 = 0; }
    }
    var x1 = x0 - i1 + G3, y1 = y0 - j1 + G3, z1 = z0 - k1 + G3;
    var x2 = x0 - i2 + 2 * G3, y2 = y0 - j2 + 2 * G3, z2 = z0 - k2 + 2 * G3;
    var x3 = x0 - 1 + 3 * G3, y3 = y0 - 1 + 3 * G3, z3 = z0 - 1 + 3 * G3;
    var ii = i & 255, jj = j & 255, kk = k & 255, n = 0, t0, g;
    t0 = .6 - x0 * x0 - y0 * y0 - z0 * z0;
    if (t0 > 0) { g = pm12[ii + perm[jj + perm[kk]]] * 3; t0 *= t0; n += t0 * t0 * (grad3[g] * x0 + grad3[g + 1] * y0 + grad3[g + 2] * z0); }
    t0 = .6 - x1 * x1 - y1 * y1 - z1 * z1;
    if (t0 > 0) { g = pm12[ii + i1 + perm[jj + j1 + perm[kk + k1]]] * 3; t0 *= t0; n += t0 * t0 * (grad3[g] * x1 + grad3[g + 1] * y1 + grad3[g + 2] * z1); }
    t0 = .6 - x2 * x2 - y2 * y2 - z2 * z2;
    if (t0 > 0) { g = pm12[ii + i2 + perm[jj + j2 + perm[kk + k2]]] * 3; t0 *= t0; n += t0 * t0 * (grad3[g] * x2 + grad3[g + 1] * y2 + grad3[g + 2] * z2); }
    t0 = .6 - x3 * x3 - y3 * y3 - z3 * z3;
    if (t0 > 0) { g = pm12[ii + 1 + perm[jj + 1 + perm[kk + 1]]] * 3; t0 *= t0; n += t0 * t0 * (grad3[g] * x3 + grad3[g + 1] * y3 + grad3[g + 2] * z3); }
    return 32 * n;
  }

  /* ---------- estado ---------- */
  var W = 0, H = 0, DPR = 1, CELL = 10, cols = 0, rows = 0, field = null;
  var summit = null;                    /* centro de la foto, en coordenadas de página */
  var mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999, a: 0, ta: 0 };
  var STEP = 0.075, PARALLAX = 0.55;    /* el relieve se mueve más despacio que el texto */
  var ink = '242,241,236';

  function readTheme() { ink = root.dataset.theme === 'light' ? '19,20,23' : '242,241,236'; }
  function measure() {
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    CELL = W < 700 ? 14 : 10;
    cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
    cv.style.width = W + 'px'; cv.style.height = H + 'px';
    cols = Math.ceil(W / CELL) + 1; rows = Math.ceil(H / CELL) + 1;
    field = new Float32Array(cols * rows);
    var ph = document.querySelector('#portrait .frame');
    if (ph) {
      var r = ph.getBoundingClientRect();
      summit = { x: r.left + r.width / 2, y: r.top + scrollY + r.height * 0.45, s: Math.max(r.width, r.height) * 0.62 };
    }
  }

  function height(px, py, t) {
    /* py en coordenadas de página "lentas" (con paralaje) */
    var h = noise(px / 520, py / 520, t) * 0.62 + noise(px / 210, py / 210, t * 1.7) * 0.2;
    if (summit) {
      var sy = summit.y * PARALLAX, dx = px - summit.x, dy = py - sy;
      h += 1.35 * Math.exp(-(dx * dx + dy * dy) / (2 * summit.s * summit.s));
    }
    if (mouse.a > 0.01) {
      var mx = px - mouse.x, my = py - mouse.y;
      h += 0.32 * mouse.a * Math.exp(-(mx * mx + my * my) / 9800);
    }
    return h;
  }

  function draw(t) {
    var off = scrollY * PARALLAX, i, j;
    for (j = 0; j < rows; j++) {
      var py = j * CELL + off;
      for (i = 0; i < cols; i++) field[j * cols + i] = height(i * CELL, py, t);
    }
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.clearRect(0, 0, W, H);
    /* dos pasadas: curvas normales y curvas maestras (cada cinco), más marcadas */
    var paths = [new Path2D(), new Path2D()];
    for (j = 0; j < rows - 1; j++) {
      for (i = 0; i < cols - 1; i++) {
        var a = field[j * cols + i], b = field[j * cols + i + 1], c = field[(j + 1) * cols + i + 1], d = field[(j + 1) * cols + i];
        var lo = Math.min(a, b, c, d), hi = Math.max(a, b, c, d);
        var k0 = Math.ceil(lo / STEP), k1 = Math.floor(hi / STEP);
        if (k1 < k0) continue;
        var x = i * CELL, y = j * CELL;
        for (var k = k0; k <= k1; k++) {
          var v = k * STEP, n = 0, px = [], py2 = [];
          /* cortes en los cuatro lados de la celda, interpolados */
          if ((a < v) !== (b < v)) { px[n] = x + CELL * (v - a) / (b - a); py2[n++] = y; }
          if ((b < v) !== (c < v)) { px[n] = x + CELL; py2[n++] = y + CELL * (v - b) / (c - b); }
          if ((c < v) !== (d < v)) { px[n] = x + CELL * (v - d) / (c - d); py2[n++] = y + CELL; }
          if ((d < v) !== (a < v)) { px[n] = x; py2[n++] = y + CELL * (v - a) / (d - a); }
          var p = paths[((k % 5) + 5) % 5 === 0 ? 1 : 0];
          if (n >= 2) { p.moveTo(px[0], py2[0]); p.lineTo(px[1], py2[1]); }
          if (n === 4) { p.moveTo(px[2], py2[2]); p.lineTo(px[3], py2[3]); }
        }
      }
    }
    var light = ink.charAt(0) === '1';
    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(' + ink + ',' + (light ? .085 : .065) + ')';
    ctx.stroke(paths[0]);
    ctx.lineWidth = 1.25;
    ctx.strokeStyle = 'rgba(' + ink + ',' + (light ? .17 : .13) + ')';
    ctx.stroke(paths[1]);
  }

  /* ---------- bucle ---------- */
  var t = 0, last = 0, raf = 0, dirty = true, running = !reduced;
  function frame(now) {
    raf = 0;
    if (document.hidden) return;
    var dt = Math.min(64, now - (last || now)); last = now;
    /* el cursor se acerca con suavidad y la colina se apaga si se queda quieto fuera */
    mouse.x += (mouse.tx - mouse.x) * 0.12; mouse.y += (mouse.ty - mouse.y) * 0.12;
    mouse.a += (mouse.ta - mouse.a) * 0.06;
    if (running) t += dt * 0.000035;
    draw(t);
    dirty = false;
    if (running || Math.abs(mouse.ta - mouse.a) > 0.01) schedule();
  }
  var lastDraw = 0;
  function schedule() {
    if (raf) return;
    raf = requestAnimationFrame(function (now) {
      /* como mucho unas 30 imágenes por segundo: el fondo no necesita más */
      if (running && now - lastDraw < 30) { raf = 0; schedule(); return; }
      lastDraw = now; frame(now);
    });
  }
  function refresh() { dirty = true; schedule(); }

  measure(); readTheme(); draw(0); cv.classList.add('on');
  schedule();
  var rt = 0;
  addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { measure(); refresh(); }, 120); });
  addEventListener('scroll', refresh, { passive: true });
  document.addEventListener('visibilitychange', function () { if (!document.hidden) { last = 0; refresh(); } });
  if (matchMedia('(hover: hover)').matches && !reduced) {
    addEventListener('pointermove', function (e) {
      mouse.tx = e.clientX; mouse.ty = e.clientY + scrollY * PARALLAX;
      if (mouse.a < 0.02) { mouse.x = mouse.tx; mouse.y = mouse.ty; }
      mouse.ta = 1; refresh();
    }, { passive: true });
    document.addEventListener('pointerleave', function () { mouse.ta = 0; refresh(); });
  }
  /* al cambiar de tema, otro color de tinta */
  new MutationObserver(function () { readTheme(); refresh(); }).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  /* cuando carga la foto cambia de tamaño: recolocar la cima */
  var img = document.querySelector('#portrait img');
  if (img && !img.complete) img.addEventListener('load', function () { measure(); refresh(); });

  /* ---------- ruta GPS hasta la cima ---------- */
  var hero = document.querySelector('.hero'), svg = document.getElementById('route');
  function buildRoute() {
    if (!svg || !hero) return;
    svg.innerHTML = '';
    if (innerWidth <= 820) return;
    var hr = hero.getBoundingClientRect(), mark = document.querySelector('#portrait .mark').getBoundingClientRect();
    var ox = hr.left, oy = hr.top;
    svg.setAttribute('viewBox', '0 0 ' + hr.width + ' ' + hr.height);
    /* llegada: el logo de la foto. La ruta sube por debajo de la foto y por el hueco
       entre el texto y la foto, sin cruzar nunca el texto. */
    var fr = document.querySelector('#portrait .frame').getBoundingClientRect();
    var ex = mark.left - ox + mark.width / 2, ey = mark.top - oy + mark.height / 2;
    var pcx = fr.left - ox + fr.width / 2, fb = fr.bottom - oy, Hh = hr.height;
    var below = Math.max(40, Hh - fb);
    var sx = pcx + fr.width * 0.18, sy = Hh + 10;
    var fw = fr.width;
    /* zigzag de subida, como una senda de montaña */
    var pts = [[pcx + fw * 0.3, sy], [pcx - fw * 0.02, fb + below * 0.84], [pcx + fw * 0.16, fb + below * 0.6], [pcx - fw * 0.24, fb + below * 0.42], [ex - 12, fb + below * 0.14], [ex, ey]];
    sx = pts[0][0];
    var d = 'M' + pts[0][0].toFixed(1) + ' ' + pts[0][1].toFixed(1);
    /* curva suave que pasa por todos los puntos (Catmull-Rom a Bézier) */
    for (var i = 0; i < pts.length - 1; i++) {
      var p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      d += ' C' + (p1[0] + (p2[0] - p0[0]) / 6).toFixed(1) + ' ' + (p1[1] + (p2[1] - p0[1]) / 6).toFixed(1) + ' ' +
        (p2[0] - (p3[0] - p1[0]) / 6).toFixed(1) + ' ' + (p2[1] - (p3[1] - p1[1]) / 6).toFixed(1) + ' ' + p2[0].toFixed(1) + ' ' + p2[1].toFixed(1);
    }
    var NS = 'http://www.w3.org/2000/svg';
    function el(n, a) { var e = document.createElementNS(NS, n); for (var k in a) e.setAttribute(k, a[k]); svg.appendChild(e); return e; }
    el('path', { d: d, class: 'r-base' });
    var line = el('path', { d: d, class: 'r-line' });
    var L = line.getTotalLength();
    line.style.strokeDasharray = L; line.style.strokeDashoffset = reduced ? 0 : L;
    /* un punto por kilómetro ficticio */
    for (var km = 1; km < 4; km++) { var q = line.getPointAtLength(L * km / 4); el('circle', { cx: q.x, cy: q.y, r: 3, class: 'r-km' }); }
    el('circle', { cx: sx, cy: Math.min(sy, hr.height - 4), r: 5, class: 'r-start' });
    var dot = el('circle', { cx: sx, cy: sy, r: 5.5, class: 'r-dot' });
    if (reduced) { var e = line.getPointAtLength(L); dot.setAttribute('cx', e.x); dot.setAttribute('cy', e.y); return; }
    requestAnimationFrame(function () { line.classList.add('draw'); line.style.strokeDashoffset = 0; });
    /* el punto recorre la ruta: subida en 2,6 s, pausa en la cima y vuelta a empezar */
    var t0 = performance.now() + 500, DUR = 2600, PAUSE = 2600;
    (function move(now) {
      if (!dot.isConnected) return;
      var k = Math.max(0, (now - t0) % (DUR + PAUSE)) / DUR;
      if (now < t0) k = 0;
      k = Math.min(1, k);
      var e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      var p = line.getPointAtLength(L * e);
      dot.setAttribute('cx', p.x.toFixed(1)); dot.setAttribute('cy', p.y.toFixed(1));
      requestAnimationFrame(move);
    })(performance.now());
  }
  var bt = 0;
  function rebuild() { clearTimeout(bt); bt = setTimeout(buildRoute, 150); }
  if (img && !img.complete) img.addEventListener('load', rebuild);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(rebuild);
  addEventListener('resize', rebuild);
  buildRoute();
})();
