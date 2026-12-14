/* samuel.nunezsouto.com — gráfico de velas de fondo y datos que dependen de la fecha.
 * El gráfico es decorativo: un paseo aleatorio con tendencia alcista (como una
 * carrera que sube), que sigue moviéndose como un par de divisas en directo. */
(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); };
  var NOW = new Date();
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- fechas: duraciones y avance del grado ---------- */
  function months(s) { var p = s.split('-'); return (NOW.getFullYear() * 12 + NOW.getMonth()) - (+p[0] * 12 + (+p[1] - 1)) + 1; }
  function dur(n) {
    var y = Math.floor(n / 12), m = n % 12, out = [];
    if (y) out.push(y + (y === 1 ? ' año' : ' años'));
    if (m) out.push(m + (m === 1 ? ' mes' : ' meses'));
    return out.join(' y ') || '1 mes';
  }
  Array.prototype.forEach.call(document.querySelectorAll('[data-dur]'), function (e) { e.textContent = dur(months(e.dataset.dur)); });
  var degP = Math.max(0, Math.min(1, (NOW - new Date(2024, 8, 1)) / (new Date(2027, 5, 30) - new Date(2024, 8, 1))));
  Array.prototype.forEach.call(document.querySelectorAll('.deg'), function (e) { e.textContent = Math.round(degP * 100) + ' %'; });
  /* ---------- vencimientos de la formación ---------- */
  function ym(s, end) { var p = s.split('-'); return end ? new Date(+p[0], +p[1], 0, 23, 59) : new Date(+p[0], +p[1] - 1, 1); }
  var mats = Array.prototype.map.call(document.querySelectorAll('.mat li'), function (li) {
    var f = ym(li.dataset.from), t = ym(li.dataset.to, true);
    var pr = Math.max(0, Math.min(1, (NOW - f) / (t - f)));
    var st = li.querySelector('.st');
    if (pr >= 1) { li.classList.add('done'); st.textContent = '✓ Completado'; }
    else if (pr <= 0) st.textContent = 'Próximamente';
    else st.textContent = 'En curso · ' + Math.round(pr * 100) + ' %';
    return { bar: li.querySelector('.m-bar i'), p: pr };
  });
  function fillSchool() {
    mats.forEach(function (m) { m.bar.style.width = (m.p * 100).toFixed(1) + '%'; });
    $('#deg-ring').style.strokeDasharray = (degP * 100).toFixed(1) + ' 100';
  }

  /* ---------- minigráficas de cada puesto (decorativas, siempre al alza) ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('.spark'), function (sv) {
    var sd = +sv.dataset.seed, r = function () { sd = (sd * 16807) % 2147483647; return (sd - 1) / 2147483646; };
    var n = 42, y = 50, pts = [], gain = sv.dataset.gain ? 1.5 : 1;
    for (var i = 0; i < n; i++) { y -= (0.9 * gain) + (r() - 0.5) * 7; y = Math.max(4, Math.min(60, y)); pts.push((i / (n - 1) * 300).toFixed(1) + ' ' + y.toFixed(1)); }
    var d = 'M' + pts.join(' L');
    sv.innerHTML = '<path class="ar" d="' + d + ' L300 64 L0 64 Z"/><path class="ln" pathLength="1" d="' + d + '"/>';
  });

  /* se animan al llegar a cada bloque */
  var targets = [].slice.call(document.querySelectorAll('.route, .pos, .school'));
  function show(el) { el.classList.add('on'); if (el.classList.contains('school')) fillSchool(); }
  if ('IntersectionObserver' in window && !reduced) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { show(e.target); io.unobserve(e.target); } }); }, { threshold: .35 });
    targets.forEach(function (t) { io.observe(t); });
  } else targets.forEach(show);
  /* Enlace de Doyfi: cuando haya web, poner aquí la dirección y aparece en Experiencia. */
  var DOYFI_URL = '';
  if (DOYFI_URL) { var dl = $('#doyfi-link'); dl.href = DOYFI_URL; dl.hidden = false; }
  $('#y').textContent = NOW.getFullYear();

  /* ---------- tema (cookie compartida con nunezsouto.com) ---------- */
  var root = document.documentElement, modeBtn = $('#mode'), meta = $('meta[name=theme-color]');
  var C = {};
  function readColors() {
    var cs = getComputedStyle(root);
    ['--bg', '--ink', '--ink-2', '--ink-3', '--line', '--up', '--down', '--ma'].forEach(function (k) { C[k.slice(2)] = cs.getPropertyValue(k).trim(); });
    C.dark = root.dataset.theme !== 'light';
  }
  function label() { modeBtn.setAttribute('aria-label', root.dataset.theme === 'light' ? 'Cambiar a tema oscuro' : 'Cambiar a tema claro'); }
  label();
  modeBtn.addEventListener('click', function () {
    var dark = root.dataset.theme === 'light';
    if (dark) delete root.dataset.theme; else root.dataset.theme = 'light';
    meta.content = dark ? '#0B111A' : '#F7F8FA';
    var dom = /nunezsouto\.com$/.test(location.hostname) ? '; domain=.nunezsouto.com' : '';
    document.cookie = 'ns_theme=' + (dark ? 'dark' : 'light') + dom + '; path=/; max-age=31536000; samesite=lax';
    label(); readColors(); draw();
  });

  /* ---------- gráfico de velas ---------- */
  var cv = $('#fx'), ctx = cv.getContext('2d');
  var W = 0, H = 0, DPR = 1, CW = 12;          /* ancho de cada vela con su hueco */
  var seed = 7;
  function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
  function gauss() { var u = 0, v = 0; while (!u) u = rnd(); while (!v) v = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
  var candles = [], vol = 0.0008;
  function nextCandle(open) {
    vol = Math.max(0.0003, Math.min(0.0022, vol * 0.86 + 0.00012 + Math.abs(gauss()) * 0.00011));
    var c = open + 0.00009 + gauss() * vol;      /* deriva ligeramente alcista */
    return { o: open, c: c, h: Math.max(open, c) + Math.abs(gauss()) * vol * 0.55, l: Math.min(open, c) - Math.abs(gauss()) * vol * 0.55 };
  }
  function seedHistory(n) {
    candles = []; var p = 1.0712;
    for (var i = 0; i < n; i++) { var k = nextCandle(p); candles.push(k); p = k.c; }
  }
  var lo = 0, hi = 1, tLo = 0, tHi = 1, shift = 0, mouse = null;
  function measure() {
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    CW = W < 700 ? 15 : 24;
    cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
    var need = Math.ceil(W / CW) + 24;
    if (candles.length < need) {
      /* reconstruir con más historia si la ventana crece */
      seed = 7; seedHistory(need); /* la semilla fija da siempre la misma historia */
    }
    range(true);
  }
  function visible() { return candles.slice(-Math.ceil(W / CW) - 2); }
  function range(snap) {
    var v = visible(), a = Infinity, b = -Infinity;
    v.forEach(function (k) { if (k.l < a) a = k.l; if (k.h > b) b = k.h; });
    /* margen arriba y abajo para que las velas ocupen la pantalla sin tocar los bordes */
    tLo = a - (b - a) * 0.12; tHi = b + (b - a) * 0.16;
    if (snap) { lo = tLo; hi = tHi; }
  }
  function Y(p) { return H - (p - lo) / (hi - lo) * H; }
  function fmt(p) { return p.toFixed(4).replace('.', ','); }
  function rgba(hex, a) {
    var h = hex.replace('#', ''); if (h.length === 3) h = h.replace(/./g, '$&$&');
    var n = parseInt(h, 16); return 'rgba(' + (n >> 16 & 255) + ',' + (n >> 8 & 255) + ',' + (n & 255) + ',' + a + ')';
  }
  function draw() {
    if (!W) return;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.clearRect(0, 0, W, H);
    var axisW = W < 700 ? 0 : 64;             /* columna de precios a la derecha */
    var right = W - axisW;
    /* rejilla horizontal con precios redondos */
    var span = hi - lo, raw = span / 6, mag = Math.pow(10, Math.floor(Math.log10(raw)));
    var step = [1, 2, 2.5, 5, 10].map(function (m) { return m * mag; }).filter(function (s) { return s >= raw; })[0];
    ctx.font = '500 11px Geist, system-ui, sans-serif';
    ctx.textBaseline = 'middle';
    for (var g = Math.ceil(lo / step) * step; g < hi; g += step) {
      var gy = Math.round(Y(g)) + .5;
      ctx.strokeStyle = rgba(C.ink, C.dark ? .06 : .05); ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(right, gy); ctx.stroke();
      if (axisW) { ctx.fillStyle = rgba(C['ink-3'], .9); ctx.fillText(fmt(g), right + 10, gy); }
    }
    var v = visible(), n = v.length, x0 = right - n * CW + CW - shift;
    /* rejilla vertical cada 12 velas */
    ctx.strokeStyle = rgba(C.ink, C.dark ? .045 : .035);
    for (var i = 0; i < n; i++) {
      if ((candles.length - n + i) % 12) continue;
      var vx = Math.round(x0 + i * CW - CW / 2) + .5;
      ctx.beginPath(); ctx.moveTo(vx, 0); ctx.lineTo(vx, H); ctx.stroke();
    }
    /* velas */
    var bw = Math.max(3, Math.round(CW * 0.64)), aBody = C.dark ? .5 : .46, aWick = C.dark ? .5 : .42;
    for (i = 0; i < n; i++) {
      var k = v[i], cx = Math.round(x0 + i * CW - CW / 2), up = k.c >= k.o, col = up ? C.up : C.down;
      ctx.strokeStyle = rgba(col, aWick); ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(cx + .5, Y(k.h)); ctx.lineTo(cx + .5, Y(k.l)); ctx.stroke();
      var yt = Y(Math.max(k.o, k.c)), yb = Y(Math.min(k.o, k.c));
      ctx.fillStyle = rgba(col, aBody);
      ctx.fillRect(cx - (bw >> 1) + .5, yt, bw, Math.max(1, yb - yt));
    }
    /* media móvil de 20 velas */
    ctx.strokeStyle = rgba(C.ma, C.dark ? .7 : .6); ctx.lineWidth = 1.5; ctx.beginPath();
    var started = false, all = candles, off = all.length - n;
    for (i = 0; i < n; i++) {
      var j = off + i; if (j < 19) continue;
      var s = 0; for (var q = j - 19; q <= j; q++) s += all[q].c;
      var mx = x0 + i * CW - CW / 2, my = Y(s / 20);
      if (!started) { ctx.moveTo(mx, my); started = true; } else ctx.lineTo(mx, my);
    }
    ctx.stroke();
    /* precio actual: línea discontinua y etiqueta */
    var last = v[n - 1], ly = Math.round(Y(last.c)) + .5, lup = last.c >= last.o;
    ctx.setLineDash([3, 4]); ctx.strokeStyle = rgba(lup ? C.up : C.down, .7);
    ctx.beginPath(); ctx.moveTo(0, ly); ctx.lineTo(right, ly); ctx.stroke(); ctx.setLineDash([]);
    if (axisW) tag(right, ly, fmt(last.c), lup ? C.up : C.down, '#fff');
    /* cruz que sigue al cursor */
    if (mouse) {
      ctx.setLineDash([2, 4]); ctx.strokeStyle = rgba(C['ink-2'], .55);
      ctx.beginPath(); ctx.moveTo(0, mouse.y + .5); ctx.lineTo(right, mouse.y + .5); ctx.moveTo(mouse.x + .5, 0); ctx.lineTo(mouse.x + .5, H); ctx.stroke();
      ctx.setLineDash([]);
      if (axisW) tag(right, mouse.y, fmt(lo + (H - mouse.y) / H * (hi - lo)), C.ink, C.bg);
    }
  }
  function tag(x, y, text, bg, fg) {
    y = Math.max(12, Math.min(H - 12, y));
    ctx.fillStyle = bg;
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(x + 4, y - 10, 58, 20, 4); else ctx.rect(x + 4, y - 10, 58, 20);
    ctx.fill();
    ctx.fillStyle = fg; ctx.fillText(text, x + 10, y);
  }

  /* precio en la cabecera, con la variación desde la primera vela visible */
  var pxEl = $('#px'), chgEl = $('#chg');
  function header() {
    var v = visible(), first = v[0].o, last = v[v.length - 1].c, ch = (last - first) / first * 100;
    pxEl.textContent = fmt(last);
    chgEl.textContent = (ch >= 0 ? '+' : '−') + Math.abs(ch).toFixed(2).replace('.', ',') + ' %';
    chgEl.className = ch >= 0 ? '' : 'dn';
  }

  /* ---------- movimiento: la última vela oscila y cada pocos segundos abre otra ---------- */
  var ticks = 0, anim = 0;
  function loop() {
    anim = 0;
    var moving = false;
    if (shift > 0.05) { shift *= 0.82; moving = true; } else shift = 0;
    if (Math.abs(tLo - lo) > 1e-7 || Math.abs(tHi - hi) > 1e-7) { lo += (tLo - lo) * 0.12; hi += (tHi - hi) * 0.12; moving = true; }
    draw();
    if (moving) anim = requestAnimationFrame(loop);
  }
  function kick() { if (!anim) anim = requestAnimationFrame(loop); }
  function tick() {
    if (document.hidden) return;
    var last = candles[candles.length - 1];
    last.c += gauss() * vol * 0.32 + 0.00002;
    last.h = Math.max(last.h, last.c); last.l = Math.min(last.l, last.c);
    if (++ticks % 7 === 0) { candles.push(nextCandle(last.c)); if (candles.length > 2000) candles.splice(0, 500); shift = CW; }
    range(false); header(); kick();
  }

  readColors(); measure(); draw(); header();
  if (!reduced) setInterval(tick, 650);
  var rt = 0;
  addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { measure(); draw(); }, 100); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(draw);
  if (matchMedia('(hover: hover)').matches) {
    addEventListener('pointermove', function (e) { mouse = { x: e.clientX, y: e.clientY }; kick(); }, { passive: true });
    document.addEventListener('pointerleave', function () { mouse = null; kick(); });
  }
})();
