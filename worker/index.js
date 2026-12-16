// Worker «inicio»: sirve nunezsouto.com, el Núñez Souto Journal, desde las carpetas del repositorio.
//
//   nunezsouto.com/                    → portada
//   nunezsouto.com/<seccion>/          → Ocio, Tecnología o Campus
//   nunezsouto.com/<seccion>/<id>/     → la página de cada proyecto; el proyecto en sí, en …/jugar|usar|revisar/
//   www.nunezsouto.com                 → redirige a nunezsouto.com
//
// Lo que no existe muestra 404.html. Las páginas las genera tools/diario.mjs a partir de assets/catalog.js.
const DOMAIN = 'nunezsouto.com';
const SITE = `https://${DOMAIN}`;
// Portadas y catálogo se pueden leer desde otras webs (samuel.nunezsouto.com los usa en su sala de Proyectos)
const PUBLIC = /^\/(covers\/|assets\/catalog\.js$)/;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === `www.${DOMAIN}`) return Response.redirect(SITE + url.pathname + url.search, 301);
    // Los antiguos juegos., herramientas. y apuntes.nunezsouto.com ya no existen
    if (url.hostname !== DOMAIN && url.hostname.endsWith(`.${DOMAIN}`)) return notFound(request, env, url);

    let res = await env.ASSETS.fetch(request);
    if (res.status === 404) return notFound(request, env, url);
    if (PUBLIC.test(url.pathname)) {
      res = new Response(res.body, res);
      res.headers.set('Access-Control-Allow-Origin', '*');
    }
    return res;
  },
};

async function notFound(request, env, url) {
  const page = await env.ASSETS.fetch(new Request(new URL('/404.html', url.origin), request));
  return new Response(page.body, { status: 404, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });
}
