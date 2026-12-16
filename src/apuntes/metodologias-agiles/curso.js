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
  fuente:'Indicaciones del profesor',
  titulo:'Examen final: 30 % tipo test + 70 % casos prácticos',
  partes:[['🎯 Tipo test · 4 opciones','30','#/simulacros'],['💼 Casos prácticos como TurnoFácil','70','#/casos']].map(([l,p,h])=>[l,+p,h]),
  temasLabel:'Reparto de las preguntas tipo test por temas:',
  reparto:'Reparto que usan los tests «Como el examen» y los simulacros (Scrum pesa más porque es el tema más extenso).',
  notas:[ // [título, html] o [título, nOf=>html]  (nOf = nº de preguntas del profesor)
   ['💼 Casos (70 %)','Como los de TurnoFácil: Cynefin, historias de usuario con criterios e INVEST, tablero Kanban con límites WIP y tiempos, Sprint con Burnup y velocidad, y liderazgo y escalado. Practícalos en <a href="#/casos">Casos</a>.'],
   ['🎯 Test (30 %)',nOf=>`Preguntas de 4 opciones${nOf?`; las ${nOf} de ejemplo del profesor están en el banco, marcadas con ⭐`:''}.`],
   ['❓ Lo que no consta','El número de preguntas del test y si los fallos restan: la calculadora y los tests te dejan elegir la penalización.']
  ]
 },
 casosTipos:{cynefin:['🧭','Cynefin'],historias:['📝','Historias de usuario'],kanban:['📋','Kanban y WIP'],scrum:['🏉','Scrum y métricas'],liderazgo:['🧗','Liderazgo y escalado'],mixto:['🧩','Examen completo']},
 casosEyebrow:'70 % del examen',
 casosDesc:'Los 5 casos de clase de TurnoFácil (⭐) y más casos del mismo tipo para practicar. Escribe tu respuesta, compárala con la solución y puntúate cada apartado.',
 casosExamenDesc:'Un caso al azar de cada tipo (Cynefin, historias, Kanban, Scrum, liderazgo), como el examen de TurnoFácil, con cronómetro y sin soluciones hasta que entregues.',
 casosMin:12,
 plan:['Los casos de clase de TurnoFácil (⭐): resuélvelos por escrito y compara con la solución.','Tema 3 (Scrum): roles, eventos, artefactos y compromisos, con sus simuladores.','Tema 2 (Kanban): tablero, límites WIP y métricas.','Temas 1 y 4: Manifiesto Ágil, historia, liderazgo y escalado.','Las preguntas de ejemplo del profesor (⭐) hasta acertarlas todas.','Un «Examen de casos» cronometrado por semana y simulacros tipo test con «Mis fallos» hasta superar el 80 %.','Flashcards y glosario el día antes.'],
 labCorto:'tablero Kanban, burndown, Planning Poker, timeboxes',
 labDesc:'Simuladores para entender con casos lo que más cae: el tablero Kanban con límites WIP, las métricas de flujo, los timeboxes de Scrum, el Planning Poker, el burndown y la velocidad, y clasificadores de cada tema. También aparecen dentro de su apartado del temario.',
 pie:'Gestión de proyectos con metodologías ágiles (G223) · Hecho a partir de los PDF de los temas 1 a 4 del curso.'
};
