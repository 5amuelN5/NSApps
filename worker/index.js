// Worker «inicio»: sirve nunezsouto.com y sus secciones desde las mismas carpetas del repositorio.
//
//   www.nunezsouto.com            → portada (/)
//   juegos.nunezsouto.com/x/      → carpeta /juegos/x/
//   herramientas.nunezsouto.com/x → carpeta /herramientas/x
//   apuntes.nunezsouto.com/x/     → carpeta /apuntes/x/
//   nunezsouto.com                → redirige a www
//
// /assets, /covers, /icons y /photos son comunes y se sirven igual en todos los subdominios.

const DOMAIN = 'nunezsouto.com';
const WWW = `https://www.${DOMAIN}`;
const SECTIONS = new Set(['juegos', 'herramientas', 'apuntes']);
const SHARED = /^\/(assets|covers|icons|photos)\/|^\/(logo\.svg|manifest\.webmanifest|favicon\.ico|robots\.txt)$/;

// Portadas y catálogo se pueden leer desde otras webs (samuel.nunezsouto.com los usa en su sala de Proyectos)
const PUBLIC = /^\/(covers\/|assets\/catalog\.js$)/;
function shared(res, path) {
  if (!PUBLIC.test(path)) return res;
  const out = new Response(res.body, res);
  out.headers.set('Access-Control-Allow-Origin', '*');
  return out;
}

const redirect = (to) => Response.redirect(to, 301);
const sectionUrl = (section, rest, search) => `https://${section}.${DOMAIN}${rest || '/'}${search}`;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const host = url.hostname;

    if (host === DOMAIN) return redirect(WWW + url.pathname + url.search);

    const sub = host.endsWith(`.${DOMAIN}`) ? host.slice(0, -DOMAIN.length - 1) : '';

    if (SECTIONS.has(sub)) {
      if (SHARED.test(url.pathname)) return shared(await env.ASSETS.fetch(request), url.pathname);
      // Enlaces que aún llevan la carpeta delante: apuntes.nunezsouto.com/apuntes/x → /x
      if (url.pathname === `/${sub}` || url.pathname.startsWith(`/${sub}/`)) {
        return redirect(sectionUrl(sub, url.pathname.slice(sub.length + 1), url.search));
      }
      const inner = new URL(url);
      inner.pathname = `/${sub}${url.pathname}`;
      const res = await env.ASSETS.fetch(new Request(inner, request));
      // Las redirecciones de la carpeta (barra final, _redirects) se devuelven sin el prefijo
      const loc = res.headers.get('location');
      if (loc) {
        const to = new URL(loc, inner);
        if (to.pathname === `/${sub}` || to.pathname.startsWith(`/${sub}/`)) {
          const out = new Response(res.body, res);
          out.headers.set('location', sectionUrl(sub, to.pathname.slice(sub.length + 1), to.search));
          return out;
        }
      }
      return res;
    }

    // www: las secciones se abren en su subdominio
    const first = url.pathname.split('/')[1];
    if (SECTIONS.has(first)) return redirect(sectionUrl(first, url.pathname.slice(first.length + 1), url.search));
    return shared(await env.ASSETS.fetch(request), url.pathname);
  },
};
