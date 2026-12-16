/* nunezsouto.com — catálogo.
 *
 * FOLDERS: cada carpeta del hub. `path` es su dirección (sin barras al principio ni al final).
 *          Las carpetas de primer nivel llevan color; las subcarpetas heredan el de su sección.
 * ITEMS:   cada herramienta, juego o apunte. `folder` es la carpeta donde aparece y `url` dónde se abre, con la carpeta de su sección delante (/juegos/…, /herramientas/…, /apuntes/…):
 *          en la web se convierte en juegos.nunezsouto.com/…, herramientas.nunezsouto.com/…, etc.
 *          Los juegos llevan además `modo` ('Multijugador' o 'Individual'): son los filtros de la página de Juegos.
 *
 * Al añadir una carpeta nueva, ejecuta `node tools/hub-pages.mjs` para crear su página.
 */
window.NS_CATALOG = {
  FOLDERS: [
    { path: 'herramientas', name: 'Herramientas', color: '#2E5BFF', on: '#fff',
      desc: 'Aplicaciones que funcionan en el navegador, sin instalar nada y sin cuentas.' },
    { path: 'juegos', name: 'Juegos', color: '#F2A900', on: '#14161B',
      desc: 'Estrategia online con amigos, arcade y puzles.' },
    { path: 'apuntes', name: 'Apuntes', color: '#127A5B', on: '#fff',
      desc: 'Material de estudio de la carrera, ordenado por curso y cuatrimestre.' },
    { path: 'apuntes/4-empresa-y-tecnologia', name: '4º\u00a0Empresa y Tecnología',
      desc: 'Cuarto curso del grado en Empresa y Tecnología.' },
    { path: 'apuntes/4-empresa-y-tecnologia/1-cuatrimestre', name: '1er cuatrimestre',
      desc: 'Asignaturas del primer cuatrimestre de 4º.' },
    { path: 'apuntes/4-empresa-y-tecnologia/2-cuatrimestre', name: '2º cuatrimestre',
      desc: 'Asignaturas del segundo cuatrimestre de 4º.' },
  ],

  ITEMS: [
    { id: 'planta-libre', folder: 'herramientas', url: '/herramientas/planta-libre/', name: 'Planta Libre', kind: 'Editor de planos 3D',
      date: '2026-11-16', cover: '/covers/planta-libre.jpg',
      desc: 'Dibuja tu piso a escala, amuéblalo con más de 40 muebles y recórrelo por dentro en 3D.' },

    { id: 'dominium', folder: 'juegos', modo: 'Multijugador', url: '/juegos/dominium/', name: 'Dominium', kind: 'Estrategia online',
      date: '2026-11-14', cover: '/covers/dominium.jpg',
      desc: 'Conquista el mundo por turnos con dados, cartas y alianzas. Salas con amigos o bots de 4 niveles.' },
    { id: 'hexopolis', folder: 'juegos', modo: 'Multijugador', url: '/juegos/hexopolis/', name: 'Hexópolis', kind: 'Estrategia online',
      date: '2026-11-13', cover: '/covers/hexopolis.jpg',
      desc: 'Coloniza una isla que cambia en cada partida. Comercia, construye y gana a tus amigos o a los bots.' },
    { id: 'minemergematic', folder: 'juegos', modo: 'Individual', url: '/juegos/minemergematic/', name: 'MineMergeMatic', kind: 'Idle de fusión',
      date: '2026-10-10', cover: '/covers/minemergematic.jpg',
      desc: 'Mina, fusiona y automatiza tu cueva hasta encontrar el legendario Galactium.' },
    { id: 'bills-must-be-paid', folder: 'juegos', modo: 'Individual', url: '/juegos/bills-must-be-paid/', name: 'Bills Must Be Paid', kind: 'Arcade',
      date: '2026-10-09', cover: '/covers/bills-must-be-paid.jpg',
      desc: 'Rompe cerditos hucha a martillazos para pagar todas tus facturas antes de que te ahoguen.' },
    { id: '2048', folder: 'juegos', modo: 'Individual', url: '/juegos/2048/', name: '2048', kind: 'Puzle con IA',
      date: '2026-10-06', cover: '/covers/2048.jpg',
      desc: 'Une fichas iguales hasta llegar a 2048 y entrena a un bot que aprende a jugar solo.' },

    { id: 'inteligencia-de-negocio', folder: 'apuntes/4-empresa-y-tecnologia/1-cuatrimestre',
      url: '/apuntes/4-empresa-y-tecnologia/1-cuatrimestre/inteligencia-de-negocio/', name: 'Inteligencia de Negocio', kind: 'Preparador del examen final',
      date: '2026-12-16', cover: '/covers/inteligencia-de-negocio.jpg',
      desc: 'Dato, KPI, BI e IA generativa, análisis avanzado y gobierno del dato: 4 temas con diapositivas y 6 simuladores, 312 preguntas de test con ayuda, 4 simulacros y 156 conceptos.' },
    { id: 'metodologias-agiles', folder: 'apuntes/4-empresa-y-tecnologia/1-cuatrimestre',
      url: '/apuntes/4-empresa-y-tecnologia/1-cuatrimestre/metodologias-agiles/', name: 'Metodologías Ágiles', kind: 'Preparador del examen final',
      date: '2026-12-16', cover: '/covers/metodologias-agiles.jpg?v=2',
      desc: 'Kanban, Scrum y liderazgo ágil: 4 temas con diapositivas, 321 preguntas de test, 5 simulacros y 33 casos prácticos resueltos (70 % del examen).' },
    { id: 'privacidad-y-proteccion-de-datos', folder: 'apuntes/4-empresa-y-tecnologia/1-cuatrimestre',
      url: '/apuntes/4-empresa-y-tecnologia/1-cuatrimestre/privacidad-y-proteccion-de-datos/', name: 'Privacidad y Protección de Datos', kind: 'Preparador del examen final',
      date: '2026-12-14', cover: '/covers/privacidad-y-proteccion-de-datos.jpg',
      desc: 'RGPD y nuevas tendencias: 5 temas con diapositivas y simuladores, 279 preguntas de test con ayuda, 4 simulacros y 52 conceptos.' },
    { id: 'sostenibilidad', folder: 'apuntes/4-empresa-y-tecnologia/1-cuatrimestre',
      url: '/apuntes/4-empresa-y-tecnologia/1-cuatrimestre/sostenibilidad/', name: 'Sostenibilidad', kind: 'Preparador del examen final',
      date: '2026-12-12', cover: '/covers/sostenibilidad.jpg',
      desc: 'Sostenibilidad y Economía Circular: 8 temas explicados, 493 preguntas de test, simulacros, 4 casos y 229 conceptos.' },
    { id: 'direccion-de-proyectos', folder: 'apuntes/4-empresa-y-tecnologia/1-cuatrimestre',
      url: '/apuntes/4-empresa-y-tecnologia/1-cuatrimestre/direccion-de-proyectos/', name: 'Dirección de Proyectos', kind: 'Preparador del examen final',
      date: '2026-12-12', cover: '/covers/direccion-de-proyectos.jpg?v=2',
      desc: 'Temario en 100 lecciones, 482 preguntas de examen y ejercicios numéricos con la solución paso a paso.' },
  ],
};
