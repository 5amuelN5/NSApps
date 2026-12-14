/* samuel.nunezsouto.com — interacción de la página personal. Sin dependencias. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var NOW = new Date();

  /* Enlace de Doyfi: cuando haya web, poner aquí la dirección y el botón aparece solo. */
  var DOYFI_URL = '';

  /* El correo se monta aquí para que los robots que leen el HTML no lo encuentren. */
  var MAIL = ['samuelnunezsouto03', 'gmail.com'].join('@');

  /* ---------- utilidades de fechas ---------- */
  var MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  var MES3 = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  function ym(s) { var p = s.split('-'); return { y: +p[0], m: +p[1] - 1 }; }
  function idx(d) { return d.y * 12 + d.m; }
  var nowYM = { y: NOW.getFullYear(), m: NOW.getMonth() };
  /* meses contados como en LinkedIn: el mes de inicio y el actual cuentan los dos */
  function months(from, to) { return idx(to || nowYM) - idx(from) + 1; }
  function dur(n) {
    var y = Math.floor(n / 12), m = n % 12, out = [];
    if (y) out.push(y + (y === 1 ? ' año' : ' años'));
    if (m) out.push(m + (m === 1 ? ' mes' : ' meses'));
    return out.join(' y ') || '1 mes';
  }

  /* ---------- tema ---------- */
  document.getElementById('y').textContent = NOW.getFullYear();
  var root = document.documentElement, themeBtn = $('#theme'), meta = $('meta[name=theme-color]');
  function label() { themeBtn.setAttribute('aria-label', root.dataset.theme === 'light' ? 'Cambiar a tema oscuro' : 'Cambiar a tema claro'); }
  label();
  themeBtn.addEventListener('click', function () {
    var light = root.dataset.theme !== 'light';
    if (light) root.dataset.theme = 'light'; else delete root.dataset.theme;
    meta.content = light ? '#F5F4EF' : '#0D0E10';
    var dom = /nunezsouto\.com$/.test(location.hostname) ? '; domain=.nunezsouto.com' : '';
    document.cookie = 'ns_theme=' + (light ? 'light' : 'dark') + dom + '; path=/; max-age=31536000; samesite=lax';
    label();
  });

  /* ---------- barra de progreso de lectura ---------- */
  var bar = $('#progress'), ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      var h = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, scrollY / h) : 0) + ')';
      ticking = false;
    });
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- papeles que van rotando ---------- */
  var ROLES = ['CTO de Doyfi', 'estudiante en CUNEF', 'en prácticas en Azenea', 'en el equipo de ZARA', 'inversor en bolsa'];
  var roller = $('#roller'), ri = 0;
  if (!reduced) {
    setInterval(function () {
      if (document.hidden) return;
      ri = (ri + 1) % ROLES.length;
      var old = roller.firstElementChild, nu = document.createElement('span');
      nu.textContent = ROLES[ri]; nu.className = 'in';
      roller.appendChild(nu);
      old.className = 'out';
      setTimeout(function () { if (old.parentNode) old.remove(); nu.className = ''; }, 650);
    }, 2600);
  }

  /* ---------- duraciones vivas en las tarjetas ---------- */
  $$('[data-since]').forEach(function (el) {
    var d = ym(el.dataset.since);
    el.textContent = 'desde ' + MESES[d.m] + ' de ' + d.y + ' · ' + dur(months(d));
  });
  /* avance del grado: septiembre de 2024 a junio de 2027 */
  (function () {
    var a = new Date(2024, 8, 1), b = new Date(2027, 5, 30);
    var p = Math.max(0, Math.min(1, (NOW - a) / (b - a)));
    $('#degree-bar').style.setProperty('--p', p.toFixed(3));
    $('#degree-txt').textContent = 'Llevo el ' + Math.round(p * 100) + ' % del grado';
  })();

  /* ---------- aparición al hacer scroll + contadores ---------- */
  function countUp(el) {
    var target, from = +(el.dataset.from || 0), c = el.dataset.count;
    if (c.indexOf('since:') === 0) target = Math.floor(months(ym(c.slice(6))) / 12);
    else target = +c;
    if (reduced) { el.textContent = target; return; }
    var t0 = performance.now(), D = 1400;
    (function step(t) {
      var k = Math.min(1, (t - t0) / D), e = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(from + (target - from) * e);
      if (k < 1) requestAnimationFrame(step);
    })(t0);
  }
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (ents) {
    ents.forEach(function (en) {
      if (!en.isIntersecting) return;
      en.target.classList.add('in');
      $$('[data-count]', en.target).forEach(countUp);
      io.unobserve(en.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }) : null;
  $$('.rv').forEach(function (el, i) {
    if (io) { el.style.setProperty('--d', (i % 4) * 70 + 'ms'); io.observe(el); }
    else { el.classList.add('in'); }
  });

  /* ---------- línea de tiempo ---------- */
  var T = [
    { k: 'work', c: 'blue', t: 'Doyfi', r: 'CTO', a: '2026-05', d: 'Lidero la parte tecnológica de Doyfi: el producto, las herramientas y cómo se construye.' },
    { k: 'work', c: 'green', t: 'Azenea', r: 'Empleado en prácticas', a: '2026-04', d: 'Prácticas que compagino con el último tramo del grado.' },
    { k: 'work', c: 'yellow', t: 'Inditex · ZARA', r: 'Dependiente de tienda · Madrid', a: '2022-10', d: 'Atención al cliente, resolución de problemas y orientación a resultados en un entorno dinámico y muy competitivo.' },
    { k: 'money', c: 'green', t: 'eToro', r: 'Inversor particular', a: '2024-01', d: 'Gestiono mi propia cartera: +67 % de rentabilidad en los últimos dos años. Rentabilidades pasadas no garantizan las futuras.' },
    { k: 'study', c: 'ink', t: 'CUNEF', r: 'Grado en Empresa y Tecnología', a: '2024-09', b: '2027-06', d: 'La base de todo: gestión, finanzas, datos y tecnología en el mismo plan.' },
    { k: 'study', c: 'blue', t: 'HTL', r: 'Finanzas corporativas', a: '2026-04', b: '2026-10', d: 'Curso de finanzas corporativas y empresariales en HTL Escuela de Empresa Online.' },
    { k: 'study', c: 'green', t: 'IEB', r: 'Análisis bursátil y gestión de carteras', a: '2026-07', b: '2026-07', d: 'Programa intensivo que acaba con el certificado de Especialista en Análisis Bursátil y Gestión de Carteras.' },
    { k: 'study', c: 'yellow', t: 'HTL', r: 'Criptoactivos', a: '2026-10', b: '2027-04', d: 'Formación en criptoactivos en HTL Escuela de Empresa Online, en curso.' }
  ];
  var Y0 = 2022, Y1 = Math.max(2027, nowYM.y), span = (Y1 - Y0 + 1) * 12;
  function pct(d) { return (idx(d) - Y0 * 12) / span * 100; }
  /* hoy, con el día dentro del mes, para que la línea y las barras abiertas acaben en el mismo punto */
  var dim = new Date(nowYM.y, nowYM.m + 1, 0).getDate();
  var todayPct = (idx(nowYM) - Y0 * 12 + (NOW.getDate() - .5) / dim) / span * 100;
  var tl = $('#tl'), det = $('#tl-detail');
  var html = '<div class="tl-axis" aria-hidden="true"><span></span><div class="tl-years">';
  for (var y = Y0; y <= Y1; y++) html += '<span>' + y + '</span>';
  html += '</div></div><div class="tl-rows"><div class="tl-today" style="left:calc(var(--lab) + (100% - var(--lab)) * ' + todayPct / 100 + ')"><span>hoy</span></div>';
  T.forEach(function (e, i) {
    var a = ym(e.a), open = !e.b, b = open ? nowYM : ym(e.b);
    var left = pct(a), width = open ? todayPct - left : Math.max(100 / span, (idx(b) - idx(a) + 1) / span * 100);
    var short = width < 13; /* si la fecha no cabe dentro, va a la izquierda de la barra */
    var same = !open && idx(a) === idx(b);
    var when = MES3[a.m] + ' ' + a.y + (same ? '' : ' – ' + (open ? 'hoy' : MES3[b.m] + ' ' + b.y));
    html += '<button type="button" class="tl-row" data-k="' + e.k + '" data-i="' + i + '" aria-expanded="false">' +
      '<span class="tl-lab"><b>' + e.t + '</b><small>' + e.r + '</small></span>' +
      '<span class="tl-track"><span class="tl-bar c-' + e.c + (open ? ' open' : '') + (short ? ' short' : '') + '" style="left:' + left.toFixed(3) + '%;width:' + width.toFixed(3) + '%"><i>' + when + '</i></span></span></button>';
  });
  html += '</div>';
  tl.innerHTML = html;
  function show(i, row) {
    var e = T[i], a = ym(e.a), open = !e.b, b = open ? nowYM : ym(e.b);
    $$('.tl-row', tl).forEach(function (r) { r.classList.toggle('sel', r === row); r.setAttribute('aria-expanded', r === row); });
    det.className = 'tl-detail show c-' + e.c;
    det.innerHTML = '<p class="tl-d-top"><b>' + e.t + '</b> · ' + e.r + '</p><p class="tl-d-when">' + MESES[a.m] + ' de ' + a.y +
      (!open && idx(a) === idx(b) ? '' : ' – ' + (open ? 'hoy' : MESES[b.m] + ' de ' + b.y)) + ' · ' + dur(months(a, b)) + '</p><p>' + e.d + '</p>';
  }
  tl.addEventListener('click', function (ev) {
    var row = ev.target.closest('.tl-row'); if (!row) return;
    if (row.classList.contains('sel')) { row.classList.remove('sel'); row.setAttribute('aria-expanded', 'false'); det.className = 'tl-detail'; return; }
    show(+row.dataset.i, row);
  });
  $$('.tl-filters .chip').forEach(function (ch) {
    ch.addEventListener('click', function () {
      $$('.tl-filters .chip').forEach(function (c) { c.classList.toggle('on', c === ch); });
      var f = ch.dataset.f;
      $$('.tl-row', tl).forEach(function (r) { r.classList.toggle('dim', f !== 'all' && r.dataset.k !== f); });
    });
  });

  /* ---------- diagrama de las tres facetas ---------- */
  var V = {
    core: { h: 'Empresa y Tecnología', p: 'Mi formación une los tres mundos. Me interesa sobre todo el punto donde se cruzan: entender la operación, leer los datos y decidir.', l: ['Grado en Empresa y Tecnología · CUNEF', 'Perfil versátil: de la tienda a la estrategia'] },
    biz: { h: 'Negocio y operaciones', p: 'Cuatro años en tienda enseñan cómo funciona de verdad una empresa: clientes, equipos y objetivos cada día.', l: ['Atención al cliente', 'Resolución de problemas', 'Orientación a resultados', 'INSIDE LVMH · Operations'] },
    tech: { h: 'Tecnología', p: 'La tecnología como herramienta para crear producto y hacer los procesos más eficientes.', l: ['CTO de Doyfi', 'AWS Academy · Cloud Foundations', 'Webs y herramientas en nunezsouto.com'] },
    fin: { h: 'Finanzas', p: 'Mercados, carteras y finanzas de empresa, estudiadas y también practicadas con mi propio dinero.', l: ['Análisis bursátil y gestión de carteras · IEB', 'Finanzas corporativas · HTL', 'Criptoactivos · HTL', '+67 % en mi cartera de eToro (2 años)'] }
  };
  var venn = $('#venn'), vinfo = $('#venn-info'), vsel = 'core';
  function vshow(k) {
    vsel = k; var v = V[k];
    venn.dataset.sel = k;
    vinfo.className = 'venn-info k-' + k;
    vinfo.innerHTML = '<h3>' + v.h + '</h3><p>' + v.p + '</p><ul>' + v.l.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>';
  }
  $$('.v', venn).forEach(function (g) {
    var k = g.dataset.v;
    g.addEventListener('mouseenter', function () { vshow(k); });
    g.addEventListener('focus', function () { vshow(k); });
    g.addEventListener('click', function () { vshow(vsel === k ? 'core' : k); });
    g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); vshow(vsel === k ? 'core' : k); } });
  });
  venn.addEventListener('mouseleave', function () { vshow('core'); });
  $('.v-core', venn).addEventListener('click', function () { vshow('core'); });
  vshow('core');

  /* ---------- Doyfi ---------- */
  if (DOYFI_URL) { var dl = $('#doyfi-link'); dl.href = DOYFI_URL; dl.hidden = false; }

  /* ---------- tarjeta de visita y contacto ---------- */
  var card = $('#vcard');
  $('#vc-mail').textContent = MAIL;
  $('#mail-btn').href = 'mailto:' + MAIL;
  card.addEventListener('click', function () {
    var f = card.classList.toggle('flip');
    card.setAttribute('aria-pressed', f);
  });
  if (!reduced && matchMedia('(hover: hover)').matches) {
    card.addEventListener('mousemove', function (e) {
      var r = card.getBoundingClientRect();
      card.style.setProperty('--rx', ((e.clientY - r.top) / r.height - .5) * -8 + 'deg');
      card.style.setProperty('--ry', ((e.clientX - r.left) / r.width - .5) * 10 + 'deg');
    });
    card.addEventListener('mouseleave', function () { card.style.setProperty('--rx', '0deg'); card.style.setProperty('--ry', '0deg'); });
  }
  var toast = $('#toast'), tt = 0;
  function say(t) { toast.textContent = t; toast.classList.add('show'); clearTimeout(tt); tt = setTimeout(function () { toast.classList.remove('show'); }, 2200); }
  $('#copy-btn').addEventListener('click', function () {
    var done = function () { say('Correo copiado: ' + MAIL); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(MAIL).then(done, function () { say(MAIL); });
    else say(MAIL);
  });
})();
