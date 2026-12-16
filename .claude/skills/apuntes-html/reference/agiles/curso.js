/* Configuración de la web. Todo el texto en español de España. */
const COURSE={
 prefix:'agil',                       // prefijo de localStorage: único por web
 titulo:'Metodologías ágiles · estudio',   // <title>
 busqueda:'Web de estudio para la asignatura de metodologías ágiles: temario de Kanban, Scrum, fundamentos ágiles y liderazgo con diapositivas, tests tipo examen con corrección, simulacros cronometrados, simuladores interactivos y glosario.',
 marca:'Ágiles', marcaSub:'G223 · CUNEF',  // logo de la barra superior (marca ≤ 12 caracteres)
 codigo:'G223', uni:'CUNEF',
 tituloHtml:'Gestión de proyectos con <span class="shine">metodologías ágiles</span>',  // la parte en .shine lleva el degradado
 nucleo:'AGILE',                      // texto del centro de la órbita (≤ 6 caracteres)
 temas:[                              // id = nombre del archivo data/Tn.js; corto = para «Solo X» y «Empezar por X»
  {id:'T1',n:'Tema 1',t:'Fundamentos de las metodologías ágiles',corto:'Fundamentos'},
  {id:'T2',n:'Tema 2',t:'Gestión de proyectos con Kanban',corto:'Kanban'},
  {id:'T3',n:'Tema 3',t:'Marco de trabajo Scrum',corto:'Scrum',prio:true},   // prio: el tema más extenso / por el que empezar
  {id:'T4',n:'Tema 4',t:'Liderazgo, organización y escalado',corto:'Liderazgo'}
 ],
 pesos:{T1:.2,T2:.25,T3:.4,T4:.15},   // reparto de preguntas en «Como el examen» y simulacros (suma 1)
 simN:30, nSim:4,                     // preguntas por simulacro y número de simulacros fijos
 oficialSub:'Las «Ejemplo preguntas cuestionario examen final» que vienen en los PDF de los temas 2 y 3.',
 examen:{
  fuente:'Lo que dicen los PDF del curso',
  titulo:'Cuestionario tipo test · 4 opciones por pregunta',
  reparto:'Reparto que usan los tests «Como el examen» y los simulacros (Scrum pesa más porque es el tema más extenso).',
  notas:[ // [título, html] o [título, nOf=>html]  (nOf = nº de preguntas del profesor)
   ['📄 Estilo de las preguntas','Los temas 2 y 3 terminan con «Ejemplo preguntas cuestionario examen final»: definiciones, «¿qué representa…?», «¿cuál es el resultado de…?», «¿quién es responsable de…?».'],
   ['⭐ Preguntas del profesor',nOf=>nOf?`Las ${nOf} preguntas de ejemplo están en el banco, marcadas con ⭐, y forman su propio simulacro.`:'Están integradas en el banco de preguntas.'],
   ['❓ Lo que no consta','El número de preguntas y si los fallos restan no aparecen en los PDF: la calculadora y los tests te dejan elegir la penalización.']
  ]
 },
 plan:['Tema 3 (Scrum): roles, eventos, artefactos y compromisos, con sus simuladores.','Tema 2 (Kanban): tablero, límites WIP y métricas.','Temas 1 y 4: Manifiesto Ágil, historia, liderazgo y escalado.','Las preguntas de ejemplo del profesor (⭐) hasta acertarlas todas.','Simulacros con tiempo y «Mis fallos» hasta superar el 80 %.','Flashcards y glosario el día antes.'],
 labCorto:'tablero Kanban, burndown, Planning Poker, timeboxes',
 labDesc:'Simuladores para entender con casos lo que más cae: el tablero Kanban con límites WIP, las métricas de flujo, los timeboxes de Scrum, el Planning Poker, el burndown y la velocidad, y clasificadores de cada tema. También aparecen dentro de su apartado del temario.',
 pie:'Gestión de proyectos con metodologías ágiles (G223) · Hecho a partir de los PDF de los temas 1 a 4 del curso.'
};
