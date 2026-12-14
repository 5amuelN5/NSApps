/* samuel.nunezsouto.com — interacción de la página personal. Sin dependencias. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var NOW = new Date();

  /* Enlace de Doyfi: cuando haya web, poner aquí la dirección y el botón aparece solo. */
  var DOYFI_URL = '';

  /* ---------- utilidades de fechas ---------- */
  var MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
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

  /* ---------- trayectoria: duración de cada puesto ---------- */
  $$('[data-dur]').forEach(function (el) { el.textContent = dur(months(ym(el.dataset.dur))); });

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

})();
