// Worker «inicio»: sirve nunezsouto.com, el Núñez Souto Journal, desde las carpetas del repositorio.
//
//   nunezsouto.com/                    → portada
//   nunezsouto.com/<seccion>/          → Ocio, Tecnología o Campus
//   nunezsouto.com/<seccion>/<id>/     → la página de cada proyecto; el proyecto en sí, en …/jugar|usar|revisar/
//   www.nunezsouto.com                 → redirige a nunezsouto.com
//   /tecnologia/analizador-cuentas/usar/api/chart → cotizaciones de Yahoo Finance para el Analizador de cuentas
//   /tecnologia/analizador-cuentas/usar/api/search → busca en Yahoo Finance el símbolo de un ISIN o nombre
//
// Lo que no existe muestra 404.html. Las páginas las genera tools/diario.mjs a partir de assets/catalog.js.
const DOMAIN = 'nunezsouto.com';
const SITE = `https://${DOMAIN}`;
// Portadas y catálogo se pueden leer desde otras webs (samuel.nunezsouto.com los usa en su sala de Proyectos)
const PUBLIC = /^\/(covers\/|assets\/catalog\.js$)/;
// Cotizaciones del Analizador de cuentas: solo para la propia herramienta (misma web, sin CORS), con caché
const QUOTES = '/tecnologia/analizador-cuentas/usar/api/chart';
const SEARCH = '/tecnologia/analizador-cuentas/usar/api/search';
const RANGES = new Set(['5d', '1mo', '3mo', '6mo', '1y', '2y', '5y', '10y', 'max']);

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.hostname === `www.${DOMAIN}`) return Response.redirect(SITE + url.pathname + url.search, 301);
    // Los antiguos juegos., herramientas. y apuntes.nunezsouto.com ya no existen
    if (url.hostname !== DOMAIN && url.hostname.endsWith(`.${DOMAIN}`)) return notFound(request, env, url);

    if (url.pathname === QUOTES) return quotes(request, url, ctx);
    if (url.pathname === SEARCH) return search(request, url, ctx);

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

// Pide a Yahoo Finance la gráfica diaria de un valor (?symbol=SAN.MC&range=5d|…|10y) y la guarda en caché:
// 1 minuto para el precio del día y 6 horas para el histórico largo.
async function quotes(request, url, ctx) {
  if (request.method !== 'GET') return new Response('Método no permitido', { status: 405 });
  const symbol = (url.searchParams.get('symbol') || '').toUpperCase();
  const range = url.searchParams.get('range') || '5d';
  if (!/^[A-Z0-9.^=-]{1,20}$/.test(symbol) || !RANGES.has(range)) return quotesError('Parámetros no válidos', 400);
  const key = new Request(`${SITE}${QUOTES}?symbol=${encodeURIComponent(symbol)}&range=${range}`);
  const cache = caches.default;
  const hit = await cache.match(key);
  if (hit) return hit;
  let up;
  try {
    up = await fetch(`https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}?range=${range}&interval=1d`, {
      headers: { accept: 'application/json', 'user-agent': 'NunezSoutoJournal/1.0 (+https://nunezsouto.com)' },
    });
  } catch (e) {
    return quotesError('Yahoo Finance no responde', 502);
  }
  if (!up.ok) return quotesError(`Yahoo Finance respondió ${up.status}`, up.status === 404 ? 404 : 502);
  const ttl = range === '5d' ? 60 : 21600;
  const res = new Response(await up.text(), {
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': `public, max-age=${ttl}` },
  });
  ctx.waitUntil(cache.put(key, res.clone()));
  return res;
}

// Busca en Yahoo Finance (?q=US67066G1040) el símbolo de un valor por ISIN o nombre. Caché de 30 días.
async function search(request, url, ctx) {
  if (request.method !== 'GET') return new Response('Método no permitido', { status: 405 });
  const q = (url.searchParams.get('q') || '').trim();
  if (!/^[A-Za-z0-9 .&-]{2,40}$/.test(q)) return quotesError('Parámetros no válidos', 400);
  const key = new Request(`${SITE}${SEARCH}?q=${encodeURIComponent(q.toUpperCase())}`);
  const cache = caches.default;
  const hit = await cache.match(key);
  if (hit) return hit;
  let up;
  try {
    up = await fetch(`https://query1.finance.yahoo.com/v1/finance/search?q=${encodeURIComponent(q)}&quotesCount=8&newsCount=0&listsCount=0`, {
      headers: { accept: 'application/json', 'user-agent': 'NunezSoutoJournal/1.0 (+https://nunezsouto.com)' },
    });
  } catch (e) {
    return quotesError('Yahoo Finance no responde', 502);
  }
  if (!up.ok) return quotesError(`Yahoo Finance respondió ${up.status}`, 502);
  const res = new Response(await up.text(), {
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'public, max-age=2592000' },
  });
  ctx.waitUntil(cache.put(key, res.clone()));
  return res;
}

function quotesError(msg, status) {
  return new Response(JSON.stringify({ error: msg }), {
    status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });
}
