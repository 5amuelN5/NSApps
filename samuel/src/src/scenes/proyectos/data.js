// Qué cuelga en la galería. Todo sale del catálogo de nunezsouto.com (assets/catalog.js):
//   - en cada visita se lee el catálogo publicado, así que un juego, herramienta o apunte nuevo aparece solo;
//   - si no se puede leer (sin red, vista previa…), se usa la copia que se guardó al compilar (CATALOGO, ver build.mjs).
// El collage de Apuntes es fijo: son los primeros apuntes y se quedan para siempre como recuerdo.
import ma from '../../assets/apuntes/metodologias-agiles.jpg';
import pp from '../../assets/apuntes/privacidad-y-proteccion-de-datos.jpg';
import so from '../../assets/apuntes/sostenibilidad.jpg';
import dp from '../../assets/apuntes/direccion-de-proyectos.jpg';

export const HUB = 'https://www.nunezsouto.com';
const CUATRI = 'https://apuntes.nunezsouto.com/4-empresa-y-tecnologia/1-cuatrimestre';
export const COLLAGE = {
  year: 2026,
  tiles: [
    { name: 'Metodologías Ágiles', img: ma, url: `${CUATRI}/metodologias-agiles/` },
    { name: 'Privacidad y Protección de Datos', img: pp, url: `${CUATRI}/privacidad-y-proteccion-de-datos/` },
    { name: 'Sostenibilidad', img: so, url: `${CUATRI}/sostenibilidad/` },
    { name: 'Dirección de Proyectos', img: dp, url: `${CUATRI}/direccion-de-proyectos/` },
  ],
};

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
