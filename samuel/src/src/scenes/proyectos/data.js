// Qué cuelga en la galería. Todo sale del catálogo de nunezsouto.com (assets/catalog.js):
//   - en cada visita se lee el catálogo publicado, así que un juego, herramienta o apunte nuevo aparece solo;
//   - si no se puede leer (sin red, vista previa…), se usa la copia que se guardó al compilar (CATALOGO, ver build.mjs).
// La pared de Apuntes lleva un solo cuadro: una maqueta inventada de una web de apuntes (se dibuja en galeria.js).

export const HUB = 'https://www.nunezsouto.com';

// las tres paredes, en el orden del recorrido: izquierda, fondo, derecha
const WALLS = [
  { id: 'juegos', side: 'left', roman: 'I', name: 'Juegos', col: '#F2A900', open: 'Jugar', all: 'Ver todos los juegos', one: 'juego', many: 'juegos' },
  { id: 'apuntes', side: 'back', roman: 'II', name: 'Apuntes', col: '#127A5B', open: 'Abrir', all: 'Ver todos los apuntes', one: 'asignatura', many: 'asignaturas' },
  { id: 'herramientas', side: 'right', roman: 'III', name: 'Herramientas', col: '#2E5BFF', open: 'Abrir', all: 'Ver todas las herramientas', one: 'herramienta', many: 'herramientas' },
];

/* /juegos/dominium/ → https://juegos.nunezsouto.com/dominium/ */
function siteUrl(path) {
  const [, section, ...rest] = path.split('/');
  return `https://${section}.nunezsouto.com/${rest.join('/')}`;
}

function liveCatalog(ms = 3000) {
  return new Promise(res => {
    const s = document.createElement('script'), done = v => { clearTimeout(t); s.remove(); res(v); };
    const t = setTimeout(() => done(null), ms);
    s.src = `${HUB}/assets/catalog.js?t=${Math.floor(Date.now() / 6e5)}`;   // como mucho 10 min de caché
    s.onload = () => done(window.NS_CATALOG || null); s.onerror = () => done(null);
    document.head.appendChild(s);
  });
}

export async function loadWalls() {
  const live = await liveCatalog();
  const cat = live && Array.isArray(live.ITEMS) && Array.isArray(live.FOLDERS) ? live : CATALOGO;   // eslint-disable-line no-undef
  return WALLS.map(w => {
    const folder = cat.FOLDERS.find(f => f.path === w.id) || {};
    const items = cat.ITEMS.filter(it => it.folder === w.id || it.folder.startsWith(w.id + '/')).map(it => ({
      id: it.id, name: it.name, kind: it.kind || '', desc: it.desc || '', url: siteUrl(it.url), cover: it.cover ? HUB + it.cover : null,
    }));
    return { ...w, col: folder.color || w.col, desc: folder.desc || '', home: `https://${w.id}.nunezsouto.com/`, items };
  });
}
