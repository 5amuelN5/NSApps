// Qué cuelga en la galería. Todo sale del catálogo de nunezsouto.com (assets/catalog.js):
//   - en cada visita se lee el catálogo publicado, así que un juego o una herramienta nuevos aparecen solos;
//   - si no se puede leer (sin red, vista previa…), se usa la copia que se guardó al compilar (CATALOGO, ver build.mjs).
// La pared del fondo no es de proyectos: cuelga la Mona Lisa (la imagen está en src/assets/mona-lisa.webp).

export const HUB = 'https://nunezsouto.com';

// las tres paredes, en el orden del recorrido: izquierda, fondo, derecha (sec = sección del diario)
const WALLS = [
  { id: 'juegos', sec: 'ocio', side: 'left', roman: 'I', name: 'Juegos', col: '#F2A900', open: 'Jugar', all: 'Ver todos los juegos', one: 'juego', many: 'juegos' },
  { id: 'mona', side: 'back', roman: 'II', name: 'Mona Lisa', col: '#A8823C', one: 'obra', many: 'obras' },
  { id: 'herramientas', sec: 'tecnologia', side: 'right', roman: 'III', name: 'Herramientas', col: '#2E5BFF', open: 'Abrir', all: 'Ver todas las herramientas', one: 'herramienta', many: 'herramientas' },
];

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
  const cat = live && Array.isArray(live.ITEMS) && Array.isArray(live.SECTIONS) ? live : CATALOGO;   // eslint-disable-line no-undef
  return WALLS.map(w => {
    if (!w.sec) return { ...w, desc: '', home: '', items: [] };   // la Mona Lisa
    const sec = cat.SECTIONS.find(s => s.id === w.sec) || {};
    const items = cat.ITEMS.filter(it => it.sec === w.sec).map(it => ({
      // el botón abre directamente el juego o la herramienta: nunezsouto.com/<sec>/<id>/<jugar|usar>/
      id: it.id, name: it.name, kind: it.kind || '', desc: it.desc || '', url: `${HUB}/${w.sec}/${it.id}/${sec.sub || ''}${sec.sub ? '/' : ''}`, cover: it.cover ? HUB + it.cover.replace(/\.jpg(\?.*)?$/, '.webp$1') : null,   // WebP: pesa un tercio
    }));
    return { ...w, desc: sec.desc || '', home: `${HUB}/${w.sec}/`, items };
  });
}
