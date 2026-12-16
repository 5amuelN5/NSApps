/* Núñez Souto Journal — lo que se mueve en todas las páginas: la fecha del día, la edición de día o de noche,
 * el dato curioso al azar de la portada, los filtros de Ocio, «Saltar al contenido» y la cabecera pequeña. */
(() => {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* fecha de hoy */
  const MES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const DIA = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  const T = new Date(), hoy = `${DIA[T.getDay()]}, ${T.getDate()} de ${MES[T.getMonth()]} de ${T.getFullYear()}`;
  $$('[data-today]').forEach(e => { e.textContent = hoy.charAt(0).toUpperCase() + hoy.slice(1); });
  $$('[data-madrid]').forEach(e => { e.textContent = 'Madrid, ' + hoy; });

  /* edición de día o de noche: sigue al sistema hasta que se elige; se guarda para todo nunezsouto.com */
  const root = document.documentElement, mq = matchMedia('(prefers-color-scheme: dark)'), btn = $('#theme');
  const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : mq.matches;
  const MOON = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" fill="currentColor"/></svg>';
  const SUN = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><circle cx="12" cy="12" r="4.5" fill="currentColor"/><g stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></g></svg>';
  function paint() {
    if (!btn) return; const d = isDark();
    btn.innerHTML = (d ? SUN : MOON) + `<span>${d ? 'Edición de día' : 'Edición de noche'}</span>`;
    btn.setAttribute('aria-pressed', String(d)); btn.setAttribute('aria-label', d ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro');
  }
  if (btn) btn.addEventListener('click', () => {
    const t = isDark() ? 'light' : 'dark'; root.dataset.theme = t;
    const dom = /(^|\.)nunezsouto\.com$/.test(location.hostname) ? '; domain=.nunezsouto.com' : '';
    document.cookie = `ns_theme=${t}; path=/; max-age=31536000; SameSite=Lax${dom}`;
    paint();
  });
  mq.addEventListener('change', paint); paint();

  /* portada: un dato curioso distinto en cada visita */
  const fr = $('#factrow');
  if (fr && window.NS_FACTS && NS_FACTS.length) {
    const f = NS_FACTS[Math.floor(Math.random() * NS_FACTS.length)];
    fr.innerHTML = `<a class="box fact" href="/sabias-que/${encodeURIComponent(f.id)}/"><p class="kick fk">¿Sabías que…? · ${esc(f.t)}</p><h3>${esc(f.h)}</h3><p>${esc(f.f)}</p><span class="go" style="--c:var(--ink)">Más información →</span></a>`;
  }

  /* Ocio: filtrar por modo de juego */
  $$('[data-filter]').forEach(b => b.addEventListener('click', () => {
    const v = b.dataset.filter; let n = 0;
    $$('[data-filter]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    $$('[data-cards] .card').forEach(c => { c.hidden = !!v && c.dataset.modo !== v; if (!c.hidden) n++; });
    const none = $('[data-none]'); if (none) none.hidden = n > 0;
  }));

  /* «Saltar al contenido» */
  const skip = $('[data-skip]'), main = $('#v');
  if (skip && main) skip.addEventListener('click', () => { main.focus(); main.scrollIntoView(); });

  /* móvil: menú desplegable de secciones */
  const menu = $('.secnav .menu'), navEl = $('#secnav');
  if (menu && navEl) {
    const set = o => { navEl.classList.toggle('open', o); menu.setAttribute('aria-expanded', String(o)); };
    menu.addEventListener('click', () => set(!navEl.classList.contains('open')));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && navEl.classList.contains('open')) { set(false); menu.focus(); } });
    document.addEventListener('click', e => { if (!navEl.contains(e.target)) set(false); });
    matchMedia('(min-width:641px)').addEventListener('change', () => set(false));
  }

  /* móvil: en la página de un proyecto, el botón queda fijo abajo siempre que el de la ficha no se ve */
  const bar = $('[data-ctabar]'), cta = $('.pside .cta');
  if (bar && cta && 'IntersectionObserver' in window) {
    new IntersectionObserver(([en]) => bar.classList.toggle('show', !en.isIntersecting)).observe(cta);
  }

  /* la barra de secciones se queda arriba al bajar, con el nombre del diario en pequeño */
  const nav = $('#secnav');
  if (nav && 'IntersectionObserver' in window) new IntersectionObserver(([en]) => nav.classList.toggle('stuck', en.intersectionRatio < 1), { threshold: [1], rootMargin: '-1px 0px 0px 0px' }).observe(nav);
})();
