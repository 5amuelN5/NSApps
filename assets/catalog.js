/* nunezsouto.com — catálogo del Núñez Souto Journal.
 *
 * SECTIONS: las tres secciones del diario. Su dirección es nunezsouto.com/<id>/.
 * ITEMS:    cada juego, herramienta o apunte. Su página está en nunezsouto.com/<sec>/<id>/ y el proyecto en sí,
 *           en la subcarpeta de su sección: …/jugar/ (ocio), …/usar/ (tecnologia) o …/revisar/ (campus).
 *
 * Campos de cada proyecto:
 *   id, sec, name, kind, date (AAAA-MM-DD), cover (/covers/<id>.jpg)
 *   desc       una frase corta (tarjetas y buscadores)
 *   titular    el titular de la noticia                      · opcional (si falta, se usa el nombre)
 *   entradilla la línea que va bajo el titular                · opcional (si falta, se usa desc)
 *   cuerpo     párrafos que explican el proyecto en su página · opcional
 *   incluye    lista de «Qué incluye»                         · opcional
 *   firma      quién lo firma                                 · opcional (por defecto, Samuel Núñez)
 *   modo       Multijugador / Individual (solo juegos: sirve para los filtros de Ocio)
 *   grupo      curso y cuatrimestre (solo apuntes: agrupa la sección Campus)
 *   extra      filas de más para la ficha, como [['Origen', '…']]
 *   pasos      «Cómo funciona» en tres pasos                  · opcional
 *
 * Después de cambiar algo, ejecuta `node tools/diario.mjs` para rehacer las páginas.
 */
window.NS_CATALOG = {
  SECTIONS: [
    { id: 'ocio', name: 'Ocio', sala: 'juegos', uno: 'juego', sub: 'jugar', act: 'Jugar ahora', color: '#8a5a00', night: '#f2b92e',
      desc: 'Juegos de estrategia online con amigos, arcade y puzles. Todos funcionan en el navegador.' },
    { id: 'tecnologia', name: 'Tecnología', sala: 'herramientas', uno: 'herramienta', sub: 'usar', act: 'Utilizar ahora', color: '#2347d1', night: '#7c98ff',
      desc: 'Aplicaciones que funcionan en el navegador, sin instalar nada y sin cuentas.' },
    { id: 'campus', name: 'Campus', sala: 'apuntes', uno: 'asignatura', sub: 'revisar', act: 'Revisar ahora', color: '#0f6b4f', night: '#3cc596',
      desc: 'Preparadores de examen de la carrera, ordenados por curso y cuatrimestre.' },
  ],

  ITEMS: [
    { id: 'analizador-cuentas', sec: 'tecnologia', name: 'Analizador de cuentas', kind: 'Finanzas personales', date: '2026-12-21', cover: '/covers/analizador-cuentas.jpg',
      desc: 'Sube el extracto de tu banco y mira tu patrimonio, tus inversiones, tus gastos y tus suscripciones, con cotizaciones al día.',
      titular: 'Analizador de cuentas: tus extractos bancarios, convertidos en una cartera de inversión',
      entradilla: 'Patrimonio, rentabilidad, gastos por categoría, suscripciones y una estimación para la Renta. Tus datos no salen del navegador.',
      cuerpo: ['El Analizador de cuentas lee los extractos que descargas de tu banco, en CSV, Excel o PDF, y clasifica cada movimiento en ingreso, gasto o inversión. Puedes subir varios archivos a la vez, de una o de varias cuentas.',
        'Con eso calcula tu patrimonio total, la rentabilidad de tu cartera por periodos, tus gastos de cada categoría frente a tu mediana de los últimos meses, las suscripciones que pagas y una estimación de la base del ahorro para la Renta. Si añades tus posiciones, las valora con cotizaciones de Yahoo Finance y Coinbase y pinta su evolución día a día.',
        'Todo se procesa en tu navegador: los extractos no se envían a ningún servidor. Es una herramienta orientativa, no asesoramiento financiero ni fiscal.'],
      pasos: ['Descarga los movimientos de tu banco en CSV, Excel o PDF.', 'Súbelos: se clasifican solos en ingresos, gastos e inversiones.', 'Revisa tu patrimonio y exporta a Excel, PDF o HTML.'],
      incluye: ['Patrimonio total: cuentas más inversiones, mes a mes', 'Rentabilidad de la cartera, riesgo y posiciones', 'Cotizaciones al día y gráficas en directo de cada valor', 'Gastos por categoría frente a tu mediana de 6 meses', 'Suscripciones, subidas de precio y próximos cobros', 'Exportación a Excel, informe PDF y HTML'] },

    { id: 'planta-libre', sec: 'tecnologia', name: 'Planta Libre', kind: 'Editor de planos 3D', date: '2026-11-16', cover: '/covers/planta-libre.jpg',
      desc: 'Dibuja tu piso a escala, amuéblalo con más de 40 muebles y recórrelo por dentro en 3D.',
      titular: 'Planta Libre: dibuja tu piso a escala y recórrelo en 3D sin salir del navegador',
      entradilla: 'Más de 40 muebles, medidas reales y paseo en primera persona. Sin cuentas ni instalaciones.',
      cuerpo: ['Planta Libre es un editor de planos que funciona en el navegador. Dibujas las paredes de tu piso a escala, colocas puertas y ventanas y lo amueblas arrastrando los muebles al plano.',
        'Cuando lo tienes, lo recorres por dentro en 3D: puedes girar, acercarte y abrir las puertas. Los planos se guardan en tu navegador y se pueden exportar para llevarlos a otro ordenador.'],
      pasos: ['Dibuja las paredes de tu piso a escala.', 'Amuéblalo con más de 40 muebles.', 'Recórrelo por dentro en 3D.'],
      incluye: ['Paredes a escala, con medidas reales', 'Más de 40 muebles', 'Paseo por dentro en 3D', 'Guardado en el navegador y exportación a JSON', 'Funciona también descargando el archivo, sin conexión'] },

    { id: 'dominium', sec: 'ocio', modo: 'Multijugador', name: 'Dominium', kind: 'Estrategia online', date: '2026-11-14', cover: '/covers/dominium.jpg',
      desc: 'Conquista el mundo por turnos con dados, cartas y alianzas. Salas con amigos o bots de 4 niveles.',
      titular: 'Dominium abre sus salas: conquista el mundo por turnos con amigos o contra bots',
      entradilla: 'Dados, cartas y alianzas, con bots de cuatro niveles para quien juegue solo.',
      cuerpo: ['Dominium es un juego de estrategia por turnos de conquista mundial. Cada jugador reparte sus ejércitos, ataca con dados, roba cartas y forma alianzas hasta quedarse con el mapa.',
        'Se juega online con amigos: quien crea la sala recibe un código para compartir y elige mapa, reglas y bots. Si alguien se desconecta, un bot juega por él hasta que vuelva.'],
      incluye: ['Salas online con código o salas públicas', 'Bots de 4 niveles: Recluta, Soldado, General y Mariscal', 'Varios mapas reales del mundo', 'Perfil de jugador con nivel, rango y logros', 'Revancha al terminar, sin salir de la sala'] },
    { id: 'hexopolis', sec: 'ocio', modo: 'Multijugador', name: 'Hexópolis', kind: 'Estrategia online', date: '2026-11-13', cover: '/covers/hexopolis.jpg',
      desc: 'Coloniza una isla que cambia en cada partida. Comercia, construye y gana a tus amigos o a los bots.',
      titular: 'Hexópolis, la isla que cambia en cada partida',
      entradilla: 'Comercia, construye y gana a tus amigos o a los bots.',
      cuerpo: ['Hexópolis es un juego de colonizar una isla hecha de hexágonos que cambia en cada partida. Consigues recursos con los dados, comercias con los demás y construyes caminos, poblados y ciudades.',
        'Gana quien llega antes a 10 puntos. Puedes jugar solo contra 1 a 3 bots o crear una sala online e invitar a tus amigos con un enlace.'],
      incluye: ['Reglas clásicas: ladrón, puertos y cartas de desarrollo', 'Camino más largo y ejército más grande', 'Contra 1, 2 o 3 bots', 'Salas online con enlace de invitación', 'Si recargas la página, vuelves a tu sitio en la partida'] },
    { id: 'minemergematic', sec: 'ocio', modo: 'Individual', name: 'MineMergeMatic', kind: 'Idle de fusión', date: '2026-10-10', cover: '/covers/minemergematic.jpg',
      desc: 'Mina, fusiona y automatiza tu cueva hasta encontrar el legendario Galactium.',
      titular: 'La fiebre del Galactium llega a MineMergeMatic',
      entradilla: 'Mina, fusiona y automatiza tu cueva hasta dar con el mineral legendario.',
      cuerpo: ['MineMergeMatic es un juego de minar y fusionar. Picas en tu cueva, juntas minerales iguales para conseguir otros mejores y vas automatizando el trabajo con máquinas.',
        'El objetivo es llegar al legendario Galactium. Si sales, el juego se pausa y todo sigue tal y como lo dejaste.'],
      incluye: ['Minar, fusionar y automatizar', 'Progreso guardado en tu navegador', 'Se pausa solo cuando sales'] },
    { id: 'bills-must-be-paid', sec: 'ocio', modo: 'Individual', name: 'Bills Must Be Paid', kind: 'Arcade', date: '2026-10-09', cover: '/covers/bills-must-be-paid.jpg',
      desc: 'Rompe cerditos hucha a martillazos para pagar todas tus facturas antes de que te ahoguen.',
      titular: 'Las facturas aprietan: rompe huchas a martillazos para pagarlas',
      entradilla: 'Un arcade contra el reloj y contra tus propias cuentas.',
      cuerpo: ['Las facturas no se pagan solas. Tus huchas, sí: en este arcade rompes cerditos hucha a martillazos para conseguir el dinero antes de que las facturas te ahoguen.',
        'Mantén pulsado para golpear, pero cuidado: el aguante se agota con el tiempo.'],
      incluye: ['Partidas rápidas contra el reloj', 'Se juega con el ratón o con el dedo'],
      extra: [['Origen', 'Recreación inspirada en el juego de Rike Games']] },
    { id: '2048', sec: 'ocio', modo: 'Individual', name: '2048', kind: 'Puzle con IA', date: '2026-10-06', cover: '/covers/2048.jpg',
      desc: 'Une fichas iguales hasta llegar a 2048 y entrena a un bot que aprende a jugar solo.',
      titular: 'Un bot aprende a jugar al 2048 delante de ti',
      entradilla: 'Une fichas iguales y entrena a la máquina para que lo haga sola.',
      cuerpo: ['El clásico 2048: deslizas el tablero para unir fichas iguales hasta llegar a la ficha 2048. Puedes deshacer el último movimiento y consultar al bot qué jugada haría él.',
        'El bot empieza sin saber jugar y aprende solo, partida a partida. Tú decides cuánto entrena y ves en gráficas cómo mejora. Lo aprendido se queda guardado en tu navegador.'],
      incluye: ['Juega con el teclado o deslizando en el móvil', 'Deshacer el último movimiento', 'Un bot que aprende a jugar (aprendizaje por diferencias temporales)', 'Gráficas de su progreso'] },

    { id: 'inteligencia-de-negocio', sec: 'campus', grupo: '4.º · 1.er cuatrimestre', name: 'Inteligencia de Negocio', kind: 'Preparador del examen', date: '2026-12-16', cover: '/covers/inteligencia-de-negocio.jpg',
      desc: 'Dato, KPI, BI e IA generativa, análisis avanzado y gobierno del dato: 4 temas con diapositivas y 6 simuladores, 312 preguntas de test con ayuda, 4 simulacros y 156 conceptos.',
      titular: 'Estrena Inteligencia de Negocio: 312 preguntas para llegar al examen con el dato bajo control',
      entradilla: 'Cuatro temas con diapositivas, seis simuladores y cuatro simulacros cronometrados.',
      cuerpo: ['Un preparador del examen final de Inteligencia de Negocio, de 4.º de Empresa y Tecnología: dato, KPI, BI e IA generativa, análisis avanzado y gobierno del dato.',
        'Son 4 temas con diapositivas y 6 simuladores, 312 preguntas de test con ayuda, 4 simulacros y 156 conceptos.'] },
    { id: 'metodologias-agiles', sec: 'campus', grupo: '4.º · 1.er cuatrimestre', name: 'Metodologías Ágiles', kind: 'Preparador del examen', date: '2026-12-16', cover: '/covers/metodologias-agiles.jpg?v=2',
      desc: 'Kanban, Scrum y liderazgo ágil: 4 temas con diapositivas, 321 preguntas de test, 5 simulacros y 33 casos prácticos resueltos (70 % del examen).',
      titular: 'Metodologías Ágiles suma 33 casos prácticos resueltos, el 70 % del examen',
      entradilla: 'Kanban, Scrum y liderazgo ágil, con 321 preguntas de test y cinco simulacros.',
      cuerpo: ['Un preparador del examen final de Metodologías Ágiles, de 4.º de Empresa y Tecnología: Kanban, Scrum y liderazgo ágil.',
        'Incluye 4 temas con diapositivas, 321 preguntas de test, 5 simulacros y 33 casos prácticos resueltos, que son el 70 % del examen.'] },
    { id: 'privacidad-y-proteccion-de-datos', sec: 'campus', grupo: '4.º · 1.er cuatrimestre', name: 'Privacidad y Protección de Datos', kind: 'Preparador del examen', date: '2026-12-14', cover: '/covers/privacidad-y-proteccion-de-datos.jpg',
      desc: 'RGPD y nuevas tendencias: 5 temas con diapositivas y simuladores, 279 preguntas de test con ayuda, 4 simulacros y 52 conceptos.',
      titular: 'El RGPD, explicado en cinco temas y 279 preguntas con ayuda',
      entradilla: 'Nuevas tendencias, simuladores y 52 conceptos para repasar.',
      cuerpo: ['Un preparador del examen final de Privacidad y Protección de Datos, de 4.º de Empresa y Tecnología: el RGPD y las nuevas tendencias.',
        'Son 5 temas con diapositivas y simuladores, 279 preguntas de test con ayuda, 4 simulacros y 52 conceptos.'] },
    { id: 'sostenibilidad', sec: 'campus', grupo: '4.º · 1.er cuatrimestre', name: 'Sostenibilidad', kind: 'Preparador del examen', date: '2026-12-12', cover: '/covers/sostenibilidad.jpg',
      desc: 'Sostenibilidad y Economía Circular: 8 temas explicados, 493 preguntas de test, simulacros, 4 casos y 229 conceptos.',
      titular: 'Sostenibilidad: 493 preguntas para no dejar nada al azar',
      entradilla: 'Economía circular en ocho temas, con casos y 229 conceptos.',
      cuerpo: ['Un preparador del examen final de Sostenibilidad y Economía Circular, de 4.º de Empresa y Tecnología.',
        'Son 8 temas explicados, 493 preguntas de test, simulacros, 4 casos y 229 conceptos.'] },
    { id: 'direccion-de-proyectos', sec: 'campus', grupo: '4.º · 1.er cuatrimestre', name: 'Dirección de Proyectos', kind: 'Preparador del examen', date: '2026-12-12', cover: '/covers/direccion-de-proyectos.jpg?v=2',
      desc: 'Temario en 100 lecciones, 482 preguntas de examen y ejercicios numéricos con la solución paso a paso.',
      titular: 'Dirección de Proyectos, en cien lecciones y ejercicios resueltos paso a paso',
      entradilla: '482 preguntas de examen y los ejercicios numéricos, con su solución.',
      cuerpo: ['Un preparador del examen final de Dirección de Proyectos, de 4.º de Empresa y Tecnología.',
        'El temario está en 100 lecciones, con 482 preguntas de examen y los ejercicios numéricos resueltos paso a paso.'] },
  ],

  // «Qué incluye» común a todos los preparadores de examen (si uno no trae el suyo)
  INCLUYE_APUNTES: ['Temario con diapositivas e ideas clave de cada tema', 'Preguntas tipo test con ayuda para entender cada respuesta', 'Simulacros cronometrados como el examen real', 'Flashcards y glosario para repasar los conceptos'],

  // La redacción
  PEOPLE: [
    { name: 'Samuel Núñez', photo: '/photos/samuel-480.webp', url: 'https://samuel.nunezsouto.com/', bio: 'Estudiante de Empresa y Tecnología en CUNEF.' },
    { name: 'Gabriel Núñez', mono: 'G', url: 'https://gabriel.nunezsouto.com/', bio: 'Redactor.' },
  ],
};
