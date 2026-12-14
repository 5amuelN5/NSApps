/* samuel.nunezsouto.com — "Informe anual". Sin dependencias.
 * Todas las cifras que dependen de la fecha (duraciones, avance del grado,
 * gráfico) se calculan con el día de hoy, así el informe nunca se queda viejo. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var NOW = new Date();

  /* Enlace de Doyfi: cuando haya web, poner aquí la dirección y aparece en Experiencia. */
  var DOYFI_URL = '';

  var MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  function ym(s) { var p = s.split('-'); return { y: +p[0], m: +p[1] - 1 }; }
  function idx(d) { return d.y * 12 + d.m; }
  var nowYM = { y: NOW.getFullYear(), m: NOW.getMonth() }, NOWI = idx(nowYM);
  /* como en LinkedIn: cuentan el mes de inicio y el actual */
  function months(from) { return NOWI - idx(from) + 1; }
  function dur(n) {
    var y = Math.floor(n / 12), m = n % 12, out = [];
    if (y) out.push(y + (y === 1 ? ' año' : ' años'));
    if (m) out.push(m + (m === 1 ? ' mes' : ' meses'));
    return out.join(' y ') || '1 mes';
  }

  /* ---------- fechas del documento ---------- */
  $$('.yr').forEach(function (e) { e.textContent = NOW.getFullYear(); });
  $('#sign-date').textContent = MESES[NOW.getMonth()] + ' de ' + NOW.getFullYear();
  $('#updated').textContent = NOW.getDate() + ' de ' + MESES[NOW.getMonth()] + ' de ' + NOW.getFullYear();
  $$('[data-dur]').forEach(function (e) { e.textContent = dur(months(ym(e.dataset.dur))); });
  var degA = new Date(2024, 8, 1), degB = new Date(2027, 5, 30);
  var degP = Math.max(0, Math.min(1, (NOW - degA) / (degB - degA)));
  $('#degree').textContent = Math.round(degP * 100) + ' %';
  if (DOYFI_URL) { var dl = $('#doyfi-link'); dl.href = DOYFI_URL; dl.hidden = false; }

  /* ---------- tema claro / oscuro (cookie compartida con nunezsouto.com) ---------- */
  var root = document.documentElement, modeBtn = $('#mode');
  function label() { modeBtn.setAttribute('aria-label', root.dataset.theme === 'dark' ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'); }
  label();
  modeBtn.addEventListener('click', function () {
    var dark = root.dataset.theme !== 'dark';
    if (dark) root.dataset.theme = 'dark'; else delete root.dataset.theme;
    var dom = /nunezsouto\.com$/.test(location.hostname) ? '; domain=.nunezsouto.com' : '';
    document.cookie = 'ns_theme=' + (dark ? 'dark' : 'light') + dom + '; path=/; max-age=31536000; samesite=lax';
    label();
  });

  /* ---------- teletipo ---------- */
  var TK = [
    ['Samuel Núñez Souto', 'Madrid', ''],
    ['CTO', 'Doyfi', dur(months(ym('2026-05')))],
    ['Prácticas', 'Azenea', dur(months(ym('2026-04')))],
    ['ZARA', 'Inditex', dur(months(ym('2022-10')))],
    ['Cartera', 'eToro, 2 años', '+67 %'],
    ['Grado', 'CUNEF', Math.round(degP * 100) + ' %'],
    ['Certificaciones', 'bolsa, cloud, operaciones y finanzas', '4', true]
  ];
  var one = TK.map(function (t) {
    return '<span class="tk"><b>' + t[0] + '</b><span>' + t[1] + '</span>' + (t[2] ? '<i' + (t[3] ? ' class="flat"' : '') + '>' + t[2] + '</i>' : '') + '</span>';
  }).join('');
  /* dos copias seguidas para que el bucle no tenga salto; la segunda no se lee en voz alta */
  $('#ticker').innerHTML = '<span class="tk-set">' + one + '</span><span class="tk-set" aria-hidden="true">' + one + '</span>';

  /* ---------- cosas que se animan al llegar a ellas ---------- */
  function onView(el, fn) {
    if (!('IntersectionObserver' in window)) { fn(); return; }
    var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); fn(); } }, { threshold: 0.35 });
    io.observe(el);
  }
  onView($('.kpi'), function () { $('#degree-bar').style.width = (degP * 100).toFixed(1) + '%'; });

  /* ---------- gráfico: actividades en paralelo por mes ---------- */
  var ACT = [
    { n: 'Equipo de ZARA (Inditex)', a: '2022-10' },
    { n: 'Cartera propia en eToro', a: '2024-01' },
    { n: 'Grado en CUNEF', a: '2024-09', b: '2027-06' },
    { n: 'Finanzas Corporativas, HTL', a: '2026-04', b: '2026-10' },
    { n: 'Prácticas en Azenea', a: '2026-04' },
    { n: 'CTO de Doyfi', a: '2026-05' },
    { n: 'Programa del IEB', a: '2026-07', b: '2026-07' },
    { n: 'Criptoactivos, HTL', a: '2026-10', b: '2027-04' }
  ];
  var EV = [['2022-10', 'ZARA'], ['2024-01', 'eToro'], ['2024-09', 'CUNEF'], ['2026-04', 'Azenea'], ['2026-05', 'Doyfi']];
  var START = idx(ym('2022-10')), N = NOWI - START + 1, series = [];
  for (var k = 0; k < N; k++) {
    var mi = START + k;
    var act = ACT.filter(function (x) { return idx(ym(x.a)) <= mi && (!x.b || idx(ym(x.b)) >= mi); });
    series.push({ i: mi, n: act.length, list: act.map(function (x) { return x.n; }) });
  }
  var svg = $('#chart-svg'), tip = $('#chart-tip'), chartBox = $('#chart'), geo = null, state = 'wait';
  var NS = 'http://www.w3.org/2000/svg';
  function el(n, a) { var e = document.createElementNS(NS, n); for (var key in a) e.setAttribute(key, a[key]); svg.appendChild(e); return e; }
  function drawChart() {
    var W = svg.clientWidth, H = svg.clientHeight;
    if (!W) return;
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    svg.innerHTML = '';
    var small = W < 560;
    var L = 28, R = 10, T = 36, B = 30, maxN = Math.max.apply(null, series.map(function (s) { return s.n; })) + 1;
    var x = function (k) { return L + (W - L - R) * k / N; };
    var y = function (v) { return T + (H - T - B) * (1 - v / maxN); };
    for (var v = 0; v <= maxN; v++) {
      el('line', { x1: L, x2: W - R, y1: y(v), y2: y(v), class: 'c-grid' });
      if (v % (small ? 2 : 1) === 0) el('text', { x: L - 10, y: y(v) + 4, 'text-anchor': 'end', class: 'c-axis' }).textContent = v;
    }
    for (var yr = ym('2022-10').y + 1; yr <= nowYM.y; yr++) {
      var kx = yr * 12 - START;
      el('line', { x1: x(kx), x2: x(kx), y1: T - 6, y2: H - B, class: 'c-grid' });
      el('text', { x: x(kx) + 6, y: H - 8, class: 'c-axis' }).textContent = yr;
    }
    /* escalones: cada mes ocupa su ancho */
    var d = '';
    series.forEach(function (s, k) { d += (k ? 'L' : 'M') + x(k).toFixed(1) + ' ' + y(s.n).toFixed(1) + 'L' + x(k + 1).toFixed(1) + ' ' + y(s.n).toFixed(1); });
    el('path', { d: d + 'L' + x(N) + ' ' + y(0) + 'L' + x(0) + ' ' + y(0) + 'Z', class: 'c-area' });
    var line = el('path', { d: d, class: 'c-line' });
    /* hitos con su nombre; se alternan en altura para que no se pisen */
    EV.forEach(function (e, j) {
      var k = idx(ym(e[0])) - START, s = series[k];
      var cx = x(k), cy = y(s.n);
      el('circle', { cx: cx, cy: cy, r: 4, class: 'c-ev' });
      /* Azenea y Doyfi empiezan con un mes de diferencia: una etiqueta a la izquierda y otra encima */
      var left = e[1] === 'Azenea';
      el('text', { x: left ? cx - 9 : cx, y: left ? cy + 4 : cy - 12, 'text-anchor': j === 0 ? 'start' : left ? 'end' : 'middle', class: 'c-evt' }).textContent = e[1];
    });
    geo = { x: x, y: y, L: L, W: W, R: R };
    geo.cur = el('line', { x1: 0, x2: 0, y1: T - 6, y2: H - B, class: 'c-cur', opacity: 0 });
    geo.dot = el('circle', { cx: 0, cy: 0, r: 5, class: 'c-dot', opacity: 0 });
    /* la línea se dibuja una vez, cuando el gráfico entra en pantalla */
    if (state !== 'done' && !reduced) {
      var len = line.getTotalLength();
      line.style.strokeDasharray = len; line.style.strokeDashoffset = len;
      if (state === 'wait') {
        state = 'armed';
        onView(chartBox, function () {
          state = 'done';
          var ln = $('.c-line', svg);
          ln.style.transition = 'stroke-dashoffset 1.8s cubic-bezier(.45,0,.2,1)';
          ln.getBoundingClientRect();
          ln.style.strokeDashoffset = 0;
        });
      }
    }
  }
  function showAt(clientX) {
    if (!geo) return;
    var r = svg.getBoundingClientRect(), px = clientX - r.left;
    var k = Math.max(0, Math.min(N - 1, Math.floor((px - geo.L) / ((geo.W - geo.L - geo.R) / N))));
    var s = series[k], cx = geo.x(k + .5), cy = geo.y(s.n);
    geo.cur.setAttribute('x1', cx); geo.cur.setAttribute('x2', cx); geo.cur.setAttribute('opacity', 1);
    geo.dot.setAttribute('cx', cx); geo.dot.setAttribute('cy', cy); geo.dot.setAttribute('opacity', 1);
    var m = s.i % 12, y0 = Math.floor(s.i / 12);
    tip.innerHTML = '<b>' + MESES[m].charAt(0).toUpperCase() + MESES[m].slice(1) + ' de ' + y0 + ': ' + s.n + (s.n === 1 ? ' actividad' : ' actividades') + '</b><ul>' +
      s.list.map(function (n) { return '<li>' + n + '</li>'; }).join('') + '</ul>';
    var tw = tip.offsetWidth, left = cx + 14;
    if (left + tw > r.width) left = cx - tw - 14;
    tip.style.left = Math.max(0, left) + 'px';
    tip.style.top = Math.max(0, cy - 20) + 'px';
    tip.classList.add('on');
  }
  function hide() { if (!geo) return; tip.classList.remove('on'); geo.cur.setAttribute('opacity', 0); geo.dot.setAttribute('opacity', 0); }
  svg.addEventListener('pointermove', function (e) { showAt(e.clientX); });
  svg.addEventListener('pointerdown', function (e) { showAt(e.clientX); });
  svg.addEventListener('pointerleave', hide);
  drawChart();
  var rt = 0;
  addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { hide(); drawChart(); }, 120); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(drawChart);
})();
