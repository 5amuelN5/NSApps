DATA.T2={
 meta:{ico:'📋', c:'#d99a00', sub:'Kanban: método Lean para visualizar el trabajo, limitar el WIP y mejorar el flujo',
       cae:[
        'Qué significa Kanban («tarjeta señal»: Kan = letrero/tarjeta, Ban = tablero/señal) y sus orígenes: Toyota (Taiichi Ōno), David J. Anderson y W. Edwards Deming',
        'Qué representa cada columna del tablero, en especial el Backlog / To Do (tareas pendientes aún no iniciadas)',
        'Para qué sirve el límite WIP: terminar antes de empezar («Stop starting, start finishing») y evitar cuellos de botella',
        'Daily Kanban: frente al tablero, máximo 15 minutos y lectura de derecha a izquierda (foco en terminar)',
        'Retrospectiva Starfish: More, Less, Start, Keep, Stop',
        'Efecto Zeigarnik en el Kanban personal: las tareas interrumpidas se recuerdan con más facilidad',
        'Elementos del tablero: swimlanes (carril Expedite), señales de bloqueo, envejecimiento (aging), etiquetas y DoD'
       ]},
 sec:[
  {id:'t2-fundamentos', t:'Fundamentos de Kanban: qué es, propósito y orígenes', h:`
<p><b>Kanban</b> es un <b>método Lean para administrar y mejorar el trabajo en los sistemas humanos</b>. Su objetivo es gestionar el trabajo <b>equilibrando la demanda con la capacidad disponible</b> y mejorar el manejo de los <b>cuellos de botella</b> a nivel de todo el sistema.</p>
<h4>Significado del nombre</h4>
<p>En japonés, Kanban significa <b>«tarjeta señal»</b>: señales visuales colocadas en un tablero.</p>
<ul><li><b>Kan</b>: letrero o tarjeta.</li><li><b>Ban</b>: tablero o señal.</li></ul>
<h4>¿Qué busca generar?</h4>
<ol class="pl"><li><b>Flujo continuo</b> de trabajo.</li><li><b>Proporcionar valor</b> al cliente.</li><li><b>Eliminación de desperdicio</b>.</li><li><b>Mejora continua</b>.</li></ol>
<h4>Orígenes</h4>
<p>Kanban nace del <b>Toyota Production System (TPS)</b> de <b>Taiichi Ōno</b> (hacia 1948), precursor de la filosofía <b>Lean</b>. Décadas después, <b>David J. Anderson</b> lo adaptó a la gestión del <b>trabajo del conocimiento</b> (software, servicios, proyectos), integrando la psicología y la gestión de la calidad total de <b>W. Edwards Deming</b>, que insistía en la importancia de <b>medir la variabilidad y la calidad</b> («sin datos, solo eres otra persona más dando su opinión»).</p>
<div class="key">Hay tres sentidos de «Kanban»: el <b>kanban industrial</b> de Toyota (tarjetas físicas de reposición), el <b>Kanban Method</b> de Anderson para trabajo del conocimiento y <b>The Kanban Guide</b>, el documento formal más reciente.</div>`},
  {id:'t2-principios', t:'Principios, prácticas y ventajas del método Kanban', h:`
<p>El método Kanban, tal como lo formula <b>David J. Anderson</b>, se apoya en seis prácticas generales:</p>
<ol class="pl">
<li><b>Visualiza el trabajo</b>: todo lo que se hace está en el tablero.</li>
<li><b>Limita el trabajo en curso (WIP)</b>: pocas tareas a la vez.</li>
<li><b>Gestiona el flujo</b>: vigila que las tarjetas avancen y localiza los atascos.</li>
<li><b>Haz explícitas las políticas</b>: reglas visibles sobre cuándo entra una tarea y cuándo está terminada.</li>
<li><b>Crea ciclos de feedback</b>: reuniones cortas frente al tablero.</li>
<li><b>Mejora de forma continua</b>: con datos del propio tablero, no por intuición.</li>
</ol>
<p>Estas seis prácticas no son la única definición vigente: <b>The Kanban Guide (2025)</b> resume el método en <b>tres prácticas</b>: <b>definir y visualizar el flujo</b>, <b>gestionar activamente los elementos</b> del flujo y <b>mejorar el flujo</b>.</p>
<h4>Principales ventajas</h4>
<ul><li><b>Transparencia</b>: todo el mundo ve en qué se trabaja.</li><li><b>Evita tareas ineficientes</b> y el consumo innecesario (menos desperdicio).</li><li><b>Control de las tareas</b> y de su estado.</li><li><b>Flexibilidad</b>: no hay iteraciones cerradas; se reprioriza cuando hace falta.</li></ul>
<div class="key">Kanban no es solo para «tareas»: también se aplica a <b>procesos</b> (por ejemplo, un proceso de pedido: pedido recibido → preparado → enviado → entregado).</div>`},
  {id:'t2-tablero', t:'El tablero Kanban: columnas, Definition of Done y swimlanes', h:`
<p>Sobre un tablero encontramos <b>columnas</b> y <b>tarjetas</b>. Las columnas pueden incluir <b>límites WIP</b> y <b>swimlanes</b>; las tarjetas, <b>etiquetas de color</b> y la <b>asignación a un miembro</b> del equipo. Además hay <b>señales visuales</b> de prioridad, envejecimiento y fechas límite.</p>
<h4>Columnas: el flujo de valor</h4>
<p>Las columnas representan los <b>estados por los que pasa una tarea</b> desde que se concibe hasta que se completa. <b>No hay un número fijo</b>; muchos equipos empiezan con al menos tres:</p>
<table class="stack"><thead><tr><th>Columna</th><th>Qué contiene</th></tr></thead><tbody>
<tr><td><b>To Do</b> (Pendiente / Backlog)</td><td>Pila de tareas que aún no han empezado.</td></tr>
<tr><td><b>In Progress</b> (En progreso)</td><td>Trabajo activo. En equipos maduros se subdivide en fases técnicas (Análisis, Desarrollo, Pruebas…).</td></tr>
<tr><td><b>Done</b> (Terminado)</td><td>Archivo de tareas completadas que aportan valor.</td></tr>
</tbody></table>
<p>En tableros más completos se separa el <b>Backlog</b> (todo lo que existe) del <b>To Do</b> (lo que me comprometo a hacer ahora) y se añaden columnas como <b>Waiting</b>, <b>Blocked</b> o <b>Review</b>.</p>
<h4>Definition of Done (DoD)</h4>
<p>Es el <b>acuerdo explícito y compartido por el equipo</b> sobre el conjunto de <b>criterios de calidad y requisitos técnicos</b> que debe cumplir una tarea o historia de usuario para considerarse <b>totalmente finalizada</b>. Estrictamente, DoD es terminología de <b>Scrum</b>: en el método Kanban se habla de <b>Definition of Workflow</b> y de <b>políticas explícitas por columna</b>, aunque en la práctica muchos equipos usan criterios de terminado equivalentes.</p>
<h4>Swimlanes (carriles o calles)</h4>
<p>Son <b>divisiones horizontales</b> que atraviesan el tablero para <b>categorizar el trabajo</b>:</p>
<ul><li><b>Carril Expedite (urgencias)</b>: arriba del todo. Su política de uso (cuándo se activa y qué se pausa) la define el equipo; no es automático que todo lo demás se abandone.</li>
<li><b>Carril estándar</b>: desarrollo normal (historias de usuario).</li>
<li><b>Carril de mantenimiento / bugs</b>: incidencias menores.</li></ul>`},
  {id:'t2-wip', t:'Límites WIP y gestión del flujo', h:`
<p>El <b>límite WIP (Work In Progress)</b> es el <b>número máximo de tarjetas que pueden estar en curso a la vez</b> en un tramo definido del flujo (a menudo, una columna).</p>
<ul><li><b>Visualización</b>: se escribe un número en el encabezado de la columna (p. ej. «Max: 3» o «Doing [2]»).</li>
<li><b>Función</b>: si la columna está llena, <b>nadie puede mover una tarea nueva ahí</b>. Obliga al equipo a <b>colaborar para desatascar</b> el trabajo antes de empezar algo nuevo.</li>
<li>El límite <b>no tiene por qué fijarse columna a columna</b>: puede controlarse en cualquier tramo del flujo (p. ej. todo «En curso» junto).</li></ul>
<div class="key"><b>«Stop starting, start finishing»</b>: deja de comenzar y comienza a terminar. El foco está en acabar tareas antes de empezar otras nuevas, y los límites WIP ayudan a conseguirlo.</div>
<p>En <b>Trello</b>, los límites WIP no vienen de serie: se configuran mediante un <b>Power-Up</b>.</p>
<h4>Medir el flujo</h4>
<p>La mejora continua se hace «con datos del propio tablero». Las preguntas de clase (¿cuántas tarjetas sacas por semana?, ¿cuánto ha durado la tarjeta en el tablero?) corresponden a las métricas clásicas del método:</p>
<table class="stack"><thead><tr><th>Métrica</th><th>Qué mide</th></tr></thead><tbody>
<tr><td><b>Throughput</b> (rendimiento)</td><td>Tarjetas terminadas por unidad de tiempo (p. ej. por semana).</td></tr>
<tr><td><b>Lead time</b></td><td>Tiempo total desde que se pide / entra la tarea hasta que se entrega.</td></tr>
<tr><td><b>Cycle time</b></td><td>Tiempo desde que se empieza a trabajar en la tarea hasta que se termina.</td></tr>
<tr><td><b>WIP</b></td><td>Número de tarjetas en curso en un momento dado.</td></tr>
<tr><td><b>Work item age</b> (aging)</td><td>Tiempo que lleva una tarjeta ya empezada sin terminar.</td></tr>
</tbody></table>
<p>El <b>diagrama de flujo acumulado (CFD)</b> muestra, día a día, cuántas tarjetas hay en cada columna; si una banda se ensancha, hay un cuello de botella. La <b>ley de Little</b> relaciona estas magnitudes: <b>tiempo medio de ciclo = WIP medio / throughput medio</b>; por eso, con el mismo ritmo de salida, <b>menos WIP significa entregas más rápidas</b>.</p>`},
  {id:'t2-tarjetas', t:'Tarjetas y señales visuales', h:`
<p>La <b>tarjeta</b> (card) representa una <b>unidad de trabajo con valor potencial</b>; no todas entregan valor directo por sí solas (p. ej. una tarea técnica de infraestructura). Elementos habituales:</p>
<ul><li><b>Título</b>: claro y conciso.</li>
<li><b>ID</b>: identificador único (ej. US-101) para referenciarla en otros sistemas o conversaciones.</li>
<li><b>Avatar</b>: foto de la persona responsable; promueve la transparencia sobre quién hace qué.</li>
<li><b>Etiquetas de color</b>: franjas para identificar de un vistazo el tipo de trabajo o el riesgo (p. ej. azul = Facturación, amarillo = Customer Support, verde = Gestión de clientes). También pueden indicar prioridad.</li></ul>
<h4>Señales visuales</h4>
<table class="stack"><thead><tr><th>Señal</th><th>Qué indica y cómo se usa</th></tr></thead><tbody>
<tr><td><b>A. Bloqueo (blocker)</b></td><td>La tarea no puede avanzar por causas externas. Pegatina roja, señal de «Stop» o tarjeta en rojo (en Trello/Taiga). Como variante, una columna (no recomendado). Un bloqueo es una <b>llamada de auxilio</b>: el equipo debe resolverlo antes de empezar trabajo nuevo.</td></tr>
<tr><td><b>B. Prioridad (orden vertical)</b></td><td>En Kanban la posición importa: si el equipo lo adopta como política explícita, las tarjetas más arriba tienen más prioridad.</td></tr>
<tr><td><b>C. Envejecimiento (aging)</b></td><td>Puntos o colores cuando una tarjeta lleva demasiado tiempo en la misma columna (p. ej. 5 días en «Doing» → amarilla/marrón).</td></tr>
<tr><td><b>D. Fecha límite</b></td><td>Fecha rígida en la que la tarea debe estar completada.</td></tr>
</tbody></table>
<div class="key">La posición vertical solo indica prioridad si esa política es explícita, y «coger siempre la tarjeta de arriba» tampoco es una regla universal de Kanban.</div>`},
  {id:'t2-personal', t:'Kanban personal y efecto Zeigarnik', h:`
<p>Kanban sirve tanto para la productividad individual (<b>Kanban personal</b>, 1 persona) como para equipos (<b>Kanban grupal</b>, 2 o más). El tablero personal típico tiene columnas como <b>Ideas / To Do / Doing / Done</b>.</p>
<h4>¿Qué permite el Kanban personal?</h4>
<ul><li>Visualizar el trabajo.</li><li>Ver en qué se está poniendo el foco.</li><li>Identificar cuellos de botella.</li><li>Hacer visibles a compañeros y stakeholders los focos de trabajo.</li><li>Estabilizar la demanda y la capacidad de hacer el trabajo.</li></ul>
<h4>Beneficios y sesgos cognitivos</h4>
<p>El tablero visualiza el trabajo y su flujo, incluidas las etapas del proceso, y <b>se hace cargo de heurísticas y sesgos cognitivos</b> que facilitan o bloquean el trabajo. El más citado es el <b>efecto Zeigarnik</b>: una actividad que ha sido <b>interrumpida puede ser recordada más fácilmente</b>; las personas recuerdan mejor las tareas no terminadas que las completadas. Tener muchas tareas a medias «ocupa» la mente; sacarlas al tablero y terminarlas libera esa carga.</p>
<h4>Dinámica 1: vacía la mochila mental en 8 minutos</h4>
<div class="steps"><span><b>Paso 1</b>Crear un tablero físico o en Trello: «Mi semana real» con Backlog, To Do, In progress y Done.</span><span><b>Paso 2</b>Norma de la casa: máximo 2 tarjetas en In progress.</span><span><b>Paso 3</b>15 tarjetas en 5 minutos (entregas, exámenes, lecturas, algo personal), con etiquetas (rojo urgente, azul estudio, verde personal) y fecha en lo que tenga plazo.</span><span><b>Paso 4</b>Partir las tareas demasiado grandes y elegir solo 2 para In progress: el resto espera.</span></div>
<p>No hay un tamaño obligatorio de tarjeta ni una regla fija de días: se parte una tarea cuando es demasiado grande para avanzar de una vez.</p>
<h4>Mide y aprende</h4>
<p>Tras varias iteraciones sobre el tablero, se evalúa la situación para aplicar correcciones con preguntas como: ¿cuántas tarjetas sacas por semana?, ¿cuántas puedes comprometer la próxima semana?, ¿cuánto ha durado la tarjeta en el tablero?</p>`},
  {id:'t2-dubai', t:'Práctica con Trello: «Misión Dubái» (el viaje express)', h:`
<p><b>Escenario</b>: eres fundador único de una startup de IA y un fondo de Dubái quiere verte en <b>72 horas</b>. Tienes 72 horas de calendario pero solo <b>26 horas de trabajo propio</b>. Se juega en <b>4 rondas de 3 minutos</b>; en las rondas 2 y 3 el profesor lanza una <b>carta de imprevisto</b>.</p>
<h4>Configuración del tablero «Misión Dubái»</h4>
<table class="stack"><thead><tr><th>Lista</th><th>Significado</th></tr></thead><tbody>
<tr><td><b>Backlog</b></td><td>Todo lo que existe.</td></tr>
<tr><td><b>To Do</b></td><td>Lo que te comprometes a hacer hoy.</td></tr>
<tr><td><b>Doing</b></td><td>Máximo 2 tarjetas (Power-Up WIP con límite 2). Es tu WIP.</td></tr>
<tr><td><b>Waiting</b></td><td>Lo que no depende de ti: corre tiempo de calendario pero <b>no gasta</b> tus horas de capacidad propia.</td></tr>
<tr><td><b>Done</b></td><td>Terminado.</td></tr>
</tbody></table>
<h4>Pasos de la práctica</h4>
<ol class="pl">
<li><b>Brain dump</b>: crear las tareas (comprar vuelos, renovar pasaporte, entrenar modelo v2, reservar hotel cerca del Burj Khalifa, comprar traje, esperar confirmación de VISA). <b>Dependencia</b>: la VISA no empieza hasta tener el pasaporte en Done.</li>
<li><b>Etiquetas (contextos)</b>: naranja «Urgente» (pasaporte), azul «Tech/Deep Work» (modelo), verde «Logística» (vuelos y hotel). Ordenar de mayor a menor prioridad: <em>el orden ayuda a mantener el foco</em>.</li>
<li><b>Checklists (atomizar)</b>: en «Entrenar modelo», checklist «Pipeline» (limpieza de datos, ajuste de hiperparámetros, exportar pickle). <em>Una tarea grande en Doing asusta; una lista de pasos pequeños motiva</em>.</li>
<li><b>Fechas y adjuntos</b>: vencimiento del pasaporte en 15 minutos (Trello lo marca en amarillo/rojo) y foto de Dubái como portada del hotel. <em>Un tablero visual es más agradable de usar</em>.</li>
<li><b>Juego por rondas</b> con la regla de oro: <b>ninguna tarjeta cambia de lista sin un comentario</b> (qué has hecho y cuál es el siguiente paso).</li>
</ol>
<h4>Reglas de tiempo y marcador</h4>
<ul><li>Solo consumen tiempo las 2 tarjetas en Doing; Waiting corre en paralelo. Presupuesto: 24 min (4 rondas × 3 min × 2 carriles), que representan las 26 horas propias.</li>
<li>Acción no listada: 45 segundos. Se paga en tramos completos («min 1 de 2»).</li>
<li><b>+2</b> por tarjeta en Done (checklist cerrado o comentario de lo entregado), <b>−1</b> por tarjeta parada en Doing al acabar. Trocear una tarjeta para sumar más no da más puntos.</li></ul>`},
  {id:'t2-grupal', t:'Kanban grupal: diseño del tablero y la «segunda reunión»', h:`
<p>El <b>Kanban grupal</b> permite a equipos y organizaciones visualizar el trabajo, ver en qué pone el foco cada miembro, identificar cuellos de botella, <b>saber quién necesita ayuda</b> y apoyar la mejora continua del flujo <b>independientemente de quién haga el trabajo</b>.</p>
<p><b>Beneficios</b>: reduce el desperdicio al <b>equiparar oferta y demanda</b> de trabajo, genera foco en las tareas y permite <b>terminar antes de comenzar</b>.</p>
<h4>Pasos importantes</h4>
<p><b>En el diseño del tablero</b>:</p>
<ul><li>Identificar y diseñar <b>con todos los involucrados</b> las etapas clave (columnas) del proceso.</li>
<li>Cada persona escribe los entregables (tarjetas) en los que trabaja y los coloca en su etapa.</li>
<li>Detectar etapas que faltan preguntando: «¿este entregable de dónde viene, dónde está y hacia dónde deberá avanzar?».</li>
<li>Dividir un entregable cuando sea demasiado grande para fluir o para cumplir la expectativa de servicio acordada (no por una regla fija de una semana).</li></ul>
<p><b>Durante su uso</b>, dos aspectos clave: establecer las <b>condiciones de satisfacción de cada etapa</b> y definir el <b>número máximo de elementos por etapa (WIP)</b>.</p>
<h4>Dinámica 3: la segunda reunión («PoC Inversor»)</h4>
<p>Equipos de 3-4 personas con una semana para una prueba de concepto con datos reales. Columnas: <b>Backlog | To Do | Doing [2] | Blocked | Review | Done</b>. Roles: <b>A Data Engineer</b> (verde: ingesta, limpieza, pipeline), <b>B Data Scientist</b> (azul: modelo, validación, API) y <b>C Product Owner</b> (naranja: dashboard, guion de demo, resumen). Dependencias: <b>datos → modelo → dashboard</b>.</p>
<ul><li><b>Bloqueo simulado</b>: en la ronda 3 el Data Scientist intenta arrancar el modelo con los datos sucios; mueve la tarjeta a <b>Blocked</b>, menciona al compañero («@Compañero, avísame cuando termines la limpieza») y añade un checklist a la tarjeta de limpieza («Subir CSV limpio a S3»).</li>
<li><b>DoD</b> en una tarjeta fija en Done: checklist cerrado al 100 %, comentario final con el entregable y <b>revisión en Review por alguien que no sea el autor</b>. Si falta algo, vuelve a Doing (detectarlo no penaliza).</li>
<li><b>Marcador</b>: +3 por tarjeta en Done con entregable y revisión, −2 cada vez que haya más de 2 en Doing, −1 por tarjeta en Blocked sin decir a quién espera.</li></ul>
<div class="key">Los tokens de foco, la confianza del Comité o las cartas de caos son mecánicas de juego; lo que sí es Kanban de verdad es el <b>límite WIP</b>, la <b>DoD</b> y la <b>revisión cruzada</b>.</div>`},
  {id:'t2-reuniones', t:'Reuniones de Kanban: Daily, priorización y retrospectiva Starfish', h:`
<p>Kanban no prescribe ceremonias obligatorias: son <b>cadencias habituales</b> y cada equipo adapta las que necesita. Las tres principales del temario son la <b>Daily Kanban</b>, la <b>priorización del backlog / replanificación</b> y la <b>retrospectiva</b>. Según el contexto existen también Replenishment, Kanban Meeting, Service Delivery Review, Risk Review y Operations Review.</p>
<h4>Daily Kanban</h4>
<p>Reunión <b>interna del equipo</b>, <b>frente al tablero</b>, diaria, normalmente <b>de pie</b> y de <b>máximo 15 minutos</b>. Objetivo: sincronizar al equipo para establecer foco. Se lee el tablero <b>de derecha a izquierda</b> (foco en terminar antes de comenzar) y por cada tarjeta se pregunta:</p>
<ul><li>¿Qué se ha avanzado desde la última vez?</li><li>¿Cuándo avanzará a la siguiente etapa?</li><li>¿Existe algún bloqueo?</li><li>¿Hemos aprendido algo relevante para el equipo?</li></ul>
<h4>Priorización del backlog</h4>
<p>Reunión <b>con clientes</b> para sincronizar prioridades con el equipo; objetivo: <b>priorizar y reordenar las tareas</b>. El equipo apoya resolviendo dudas y dando sugerencias. Semanal es habitual, pero la cadencia la define cada equipo.</p>
<h4>Retrospectiva (Starfish)</h4>
<p>Busca <b>reflexionar y lograr acciones de mejora</b> (mejora continua). Cada dos semanas es habitual, pero no obligatorio.</p>
<ol class="pl"><li>Reunir al equipo.</li><li>Montar un tablero de retrospectiva en una pared.</li><li>Cinco secciones: <b>More, Less, Start, Keep, Stop</b>.</li><li>En silencio, 5 minutos: cada miembro escribe post-its (More of, Less of, Start doing, Stop doing, Keep doing).</li><li>Cada miembro se levanta, explica sus post-its y los coloca.</li><li>Se aclaran dudas de los demás.</li></ol>
<p>Se toman notas de todas las ideas y se elabora un <b>plan de acción</b>.</p>`},
  {id:'t2-tableros', t:'Tipos de tablero, simulaciones y resumen', h:`
<h4>Tablero físico vs. tablero digital</h4>
<table class="stack"><thead><tr><th></th><th>Ventajas</th><th>Inconvenientes</th></tr></thead><tbody>
<tr><td><b>Digital</b> (Trello, Taiga, Jira…)</td><td>Ideal para equipos remotos; rápida configuración.</td><td>No tiene el «touch &amp; feel» del tablero físico.</td></tr>
<tr><td><b>Físico</b> (pared, post-its)</td><td>Siempre activo y visible; fácil de configurar; fomenta la conversación.</td><td>Más complejo para equipos remotos.</td></tr>
</tbody></table>
<h4>Simulaciones para aprender Kanban</h4>
<ul><li><b>Dinámica 4 – Kanban Pizza Game</b>: los equipos «fabrican» pizzas en un flujo con estaciones; se aprecia cómo los límites WIP y la visualización mejoran el rendimiento y reducen el desperdicio.</li>
<li><b>Dinámica 5 – The WIP Game</b>: simulador de un proyecto real (ActionableAgile, «TWiG») donde se observa el efecto del WIP sobre los tiempos de entrega y las métricas de flujo.</li></ul>
<div class="key"><b>En resumen</b>: Kanban es <b>generación de valor</b> en los proyectos, <b>constante en el tiempo</b>, y <b>mejora continua</b>.</div>`}
 ],
 extra:{
  't2-fundamentos':[
   {k:'flip',items:[['<b>Kan</b>','Letrero o tarjeta'],['<b>Ban</b>','Tablero o señal'],['<b>Kanban</b>','«Tarjeta señal»: señales visuales en un tablero'],['<b>TPS</b>','Toyota Production System, de Taiichi Ōno (c. 1948), precursor de Lean']]},
   {k:'timeline',items:[['c. 1948','Toyota Production System','Taiichi Ōno crea el kanban industrial: tarjetas físicas de reposición en la fábrica.'],['Siglo XX','Deming y la calidad total','W. Edwards Deming: medir la variabilidad y la calidad; decisiones con datos.'],['2007-2010','Kanban Method','David J. Anderson lo adapta al trabajo del conocimiento.'],['2025','The Kanban Guide','Documento formal que resume el método en tres prácticas.']]},
   {k:'slide',img:'t2_p6',cap:'Orígenes: Taiichi Ōno (TPS), David J. Anderson y W. Edwards Deming.'},
   {k:'quiz',q:'¿Quién adaptó Kanban a la gestión del trabajo del conocimiento?',o:['Taiichi Ōno','W. Edwards Deming','David J. Anderson','Jeff Sutherland'],a:2,e:'Ōno lo creó en Toyota para la fabricación; Anderson lo llevó al trabajo del conocimiento integrando ideas de Deming. Sutherland es cocreador de Scrum.'}
  ],
  't2-principios':[
   {k:'cards',items:[['👀','Visualiza','Todo el trabajo está en el tablero.'],['🚦','Limita el WIP','Pocas tareas a la vez.'],['🌊','Gestiona el flujo','Que las tarjetas avancen; localiza atascos.'],['📜','Políticas explícitas','Cuándo entra y cuándo está terminada una tarea.'],['🔁','Feedback','Reuniones cortas frente al tablero.'],['📈','Mejora continua','Con datos del tablero, no por intuición.']]},
   {k:'trampa',h:'Las <b>seis prácticas</b> son las de Anderson; <b>The Kanban Guide 2025</b> habla de <b>tres</b> (definir el flujo, gestionar activamente los elementos, mejorar el flujo). Si te preguntan por «las prácticas de Kanban», fíjate en qué versión citan.'},
   {k:'slide',img:'t2_p9',cap:'Ventajas de Kanban y su aplicación a procesos, no solo a tareas.'},
   {k:'quiz',q:'Según el temario, ¿cómo debe hacerse la mejora continua en Kanban?',o:['Por intuición del jefe de proyecto','Con datos del propio tablero','Solo al final del proyecto','Mediante auditorías externas'],a:1,e:'El principio dice: «mejora de forma continua con datos del propio tablero, no por intuición», en línea con Deming.'}
  ],
  't2-tablero':[
   {k:'slide',img:'t2_p11',cap:'Anatomía de un tablero: columnas, tarjetas, límites WIP, swimlanes y señales visuales.'},
   {k:'compare',cols:[['Backlog','Todo lo que existe: tareas pendientes que aún no se han iniciado ni comprometido.'],['To Do','Lo que el equipo o la persona se compromete a hacer ahora (hoy, esta semana).'],['Done','Archivo de tareas terminadas que aportan valor y cumplen el criterio de terminado.']]},
   {k:'trampa',h:'<b>DoD es terminología de Scrum</b>. En Kanban se habla de <b>Definition of Workflow</b> y <b>políticas explícitas por columna</b>. Y el carril <b>Expedite</b> no implica automáticamente abandonar todo lo demás: su política la define el equipo.'},
   {k:'slide',img:'t2_p15',cap:'Swimlanes: carriles horizontales (Expedite, estándar, mantenimiento/bugs).'}
  ],
  't2-wip':[
   {k:'slide',img:'t2_p14',cap:'Límite WIP escrito en el encabezado de la columna.'},
   {k:'clave',h:'Si la columna está llena, <b>nadie mete nada nuevo</b>: el equipo ayuda a terminar lo que hay. «Stop starting, start finishing».'},
   {k:'ejemplo',t:'Ley de Little en números',h:'<p>Un equipo termina 5 tarjetas por semana y tiene 15 en curso: cada tarjeta tarda de media 15 / 5 = <b>3 semanas</b>. Si baja el WIP a 5 manteniendo el ritmo, el tiempo medio pasa a <b>1 semana</b>.</p>'},
   {k:'compare',cols:[['Lead time','Desde que la tarea se pide o entra al sistema hasta que se entrega. Es lo que percibe el cliente.'],['Cycle time','Desde que se empieza a trabajar en la tarea hasta que se termina. Mide el proceso interno.'],['Throughput','Cuántas tarjetas se terminan por unidad de tiempo.']]},
   {k:'quiz',q:'En un diagrama de flujo acumulado (CFD), una banda que se ensancha cada vez más indica…',o:['que el equipo entrega más rápido','un cuello de botella en esa etapa','que el backlog está vacío','que el límite WIP es demasiado bajo'],a:1,e:'El grosor de cada banda es el trabajo acumulado en esa etapa; si crece, entra más de lo que sale: hay un atasco.'}
  ],
  't2-tarjetas':[
   {k:'cards',items:[['🛑','Bloqueo','Tarjeta en rojo o pegatina «Stop»: llamada de auxilio.'],['⬆️','Prioridad','Arriba = más prioridad, si la política es explícita.'],['⏳','Aging','Color que cambia si la tarjeta se estanca (ej. 5 días en Doing).'],['📅','Fecha límite','Fecha rígida de entrega.'],['🏷️','Etiquetas','Tipo de trabajo, riesgo o prioridad.'],['🧑','Avatar','Quién es responsable.']]},
   {k:'slide',img:'t2_p18',cap:'Indicadores de bloqueo y prioridad por orden vertical.'},
   {k:'trampa',h:'Visualizar los bloqueos con una <b>columna</b> «Bloqueado» es una variante <b>no recomendada</b> en la teoría (se prefiere marcar la tarjeta), aunque en la dinámica de clase se use una columna Blocked por simplicidad.'},
   {k:'quiz',q:'¿Qué debe hacer el equipo ante una tarjeta marcada como bloqueada?',o:['Ignorarla hasta la retrospectiva','Moverla a Done','Resolver el bloqueo antes de empezar trabajo nuevo','Crear una tarjeta duplicada'],a:2,e:'Un bloqueo es una llamada de auxilio: se prioriza desbloquear frente a empezar trabajo nuevo.'}
  ],
  't2-personal':[
   {k:'slide',img:'t2_p22',cap:'Tablero personal: Ideas, To Do, Doing, Done.'},
   {k:'clave',h:'<b>Efecto Zeigarnik</b>: las tareas <b>interrumpidas o no terminadas se recuerdan con más facilidad</b> que las completadas. Por eso tener muchas cosas a medias satura la mente.'},
   {k:'steps',items:[['Vacía','Saca todo lo pendiente a tarjetas.'],['Etiqueta','Colores por contexto y fechas en lo que tenga plazo.'],['Parte','Divide lo que sea demasiado grande.'],['Limita','Solo 2 en In progress.'],['Mide','¿Cuántas sacas por semana? ¿Cuánto dura cada una?']]},
   {k:'quiz',q:'En la Dinámica 1, ¿cuántas tarjetas como máximo puede haber en In progress?',o:['1','2','3','Sin límite'],a:1,e:'La «norma de la casa» es un WIP de 2 tarjetas en In progress durante toda la clase.'}
  ],
  't2-dubai':[
   {k:'slide',img:'t2_p30',cap:'Configuración del tablero «Misión Dubái»: Backlog, To Do, Doing (máx. 2), Waiting y Done.'},
   {k:'slide',img:'t2_p35',cap:'Tabla de tiempos de consumo por acción y reglas del juego.'},
   {k:'cards',items:[['🏷️','Etiquetas','Contextos: Urgente, Tech/Deep Work, Logística.'],['☑️','Checklists','Atomizar: una tarea grande asusta, pasos pequeños motivan.'],['📅','Fechas','Trello marca la urgencia en amarillo/rojo.'],['🖼️','Adjuntos','Una imagen se convierte en portada.'],['💬','Comentarios','Sin comentario, el movimiento no cuenta.'],['🔌','Power-Up WIP','Límite de 2 en Doing.']]},
   {k:'trampa',h:'<b>Waiting</b> no es «Doing»: lo que no depende de ti (la VISA) corre en paralelo y <b>no consume tu capacidad</b>. Y la VISA <b>no puede empezar</b> hasta que el pasaporte esté en Done.'}
  ],
  't2-grupal':[
   {k:'slide',img:'t2_p46',cap:'Dinámica 3: simulación de dependencia y bloqueo entre Data Engineer y Data Scientist.'},
   {k:'compare',cols:[['Kanban personal','Una persona; foco propio; gestiona sesgos como el efecto Zeigarnik; visibiliza tus focos a otros.'],['Kanban grupal','Equipo u organización; foco de cada miembro; saber quién necesita ayuda; mejora del flujo independiente de quién haga el trabajo.']]},
   {k:'steps',items:[['Diseña con todos','Etapas clave definidas por los involucrados.'],['Pon las tarjetas','Cada uno coloca sus entregables.'],['Busca huecos','¿De dónde viene, dónde está, a dónde va?'],['Condiciones por etapa','Criterios de satisfacción de cada columna.'],['WIP por etapa','Máximo de elementos en cada una.']]},
   {k:'quiz',q:'En la Dinámica 3, ¿quién puede confirmar en Review que una tarjeta cumple el DoD?',o:['El propio autor de la tarjeta','Cualquier miembro que no sea el autor','Solo el profesor','Nadie: pasa directamente a Done'],a:1,e:'La revisión cruzada exige que la confirme alguien distinto del autor, mediante un comentario.'}
  ],
  't2-reuniones':[
   {k:'slide',img:'t2_p58',cap:'Retrospectiva Starfish: More, Less, Start, Keep, Stop.'},
   {k:'mnemo',w:[['M','ore of','Lo que deberíamos hacer más.'],['L','ess of','Lo que deberíamos hacer menos.'],['S','tart doing','Lo que deberíamos empezar a hacer.'],['K','eep doing','Lo que funciona y hay que mantener.'],['S','top doing','Lo que hay que dejar de hacer.']]},
   {k:'compare',cols:[['Daily Kanban','Interna, diaria, de pie, máx. 15 min, frente al tablero, de derecha a izquierda.'],['Priorización del backlog','Con clientes; priorizar y reordenar; cadencia típica semanal.'],['Retrospectiva','Reflexión y plan de acción de mejora; típica cada dos semanas.']]},
   {k:'trampa',h:'La Daily Kanban se lee <b>de derecha a izquierda</b> (empezando por lo más cercano a Done), no de izquierda a derecha. Y en Kanban no hay Scrum Master obligatorio ni ceremonias obligatorias.'}
  ],
  't2-tableros':[
   {k:'slide',img:'t2_p60',cap:'Comparativa tablero físico frente a tablero digital.'},
   {k:'cards',items:[['🍕','Kanban Pizza Game','Simulación por estaciones para sentir el efecto del WIP.'],['🎲','The WIP Game','Simulador online de ActionableAgile sobre WIP y tiempos.'],['🧱','Tablero físico','Visible, fomenta la conversación.'],['💻','Tablero digital','Remoto y rápido de configurar.']]},
   {k:'quiz',q:'¿Cuál es una ventaja del tablero físico frente al digital?',o:['Es ideal para equipos remotos','Fomenta la conversación y siempre está visible','Se configura con Power-Ups','Calcula métricas automáticamente'],a:1,e:'El físico está siempre activo y visible y fomenta la conversación; el digital es mejor para equipos remotos.'}
  ]
 },
 banco:[
  ["t2-fundamentos","¿Cómo se define Kanban en el temario?",["Una herramienta de software pensada para gestionar los tickets de soporte de un equipo","Un marco de trabajo iterativo basado en sprints de duración fija y roles definidos","Un método Lean para administrar y mejorar el trabajo en los sistemas humanos","Un estándar de gestión de proyectos predictivo basado en fases secuenciales y cerradas"],2,"Kanban es un método Lean que equilibra demanda y capacidad y mejora los cuellos de botella del sistema. Los sprints son de Scrum y lo predictivo es cascada."],
  ["t2-fundamentos","¿Qué significa literalmente «Kanban» en japonés?",["Tarjeta señal","Flujo continuo","Mejora continua","Trabajo en curso"],0,"Kan = letrero o tarjeta y Ban = tablero o señal: «tarjeta señal», señales visuales en un tablero."],
  ["t2-fundamentos","¿En qué sistema productivo tiene su origen Kanban?",["En el sistema de producción en cadena de Henry Ford","En el modelo en cascada descrito por Winston Royce","En el Manifiesto Ágil firmado en Utah en 2001","En el Toyota Production System de Taiichi Ōno"],3,"Kanban nace en el TPS de Taiichi Ōno (c. 1948), precursor de la filosofía Lean."],
  ["t2-fundamentos","¿Qué aportó W. Edwards Deming al Kanban de Anderson?",["La idea de trabajar en sprints de dos semanas con objetivo fijo","La importancia de medir la variabilidad y la calidad","La técnica de retrospectiva Starfish con cinco categorías","El concepto de swimlane Expedite para gestionar urgencias"],1,"Anderson integró la gestión de la calidad total de Deming, que insiste en medir la variabilidad y la calidad para decidir con datos."],
  ["t2-fundamentos","¿Cuál de los siguientes NO figura entre lo que busca generar Kanban?",["Flujo continuo de trabajo hacia el cliente","Eliminación de desperdicio en el proceso","Iteraciones de duración fija","Mejora continua basada en datos del tablero"],2,"Kanban busca flujo continuo, valor al cliente, eliminación de desperdicio y mejora continua. Las iteraciones fijas son propias de Scrum."],
  ["t2-fundamentos","El objetivo de Kanban es administrar el trabajo…",["equilibrando la demanda con la capacidad disponible","maximizando la ocupación de cada persona en todo momento","asignando las tareas en función de la jerarquía de la empresa","planificando todo el proyecto en detalle antes de empezar"],0,"La definición insiste en equilibrar demanda y capacidad y en mejorar los cuellos de botella a nivel de sistema, no en maximizar la ocupación."],
  ["t2-fundamentos","¿Qué se entiende por «kanban industrial» frente al Kanban Method?",["Son exactamente lo mismo; solo cambia el nombre según el país donde se aplique","El industrial es el de Anderson para software y el Method es el original de Toyota","El industrial es la Kanban Guide de 2025 y el Method es la versión clásica de Deming","El industrial son las tarjetas físicas de reposición de Toyota; el Method es la adaptación de Anderson al trabajo del conocimiento"],3,"Hay tres sentidos: kanban industrial (Toyota), Kanban Method (Anderson) y The Kanban Guide (documento formal reciente)."],
  ["t2-principios","¿Cuál de estas es una práctica del método Kanban según Anderson?",["Planificar sprints de duración fija","Haz explícitas las políticas","Nombrar un Scrum Master","Estimar en puntos de historia"],1,"Las seis prácticas son: visualizar, limitar el WIP, gestionar el flujo, hacer explícitas las políticas, crear ciclos de feedback y mejorar de forma continua."],
  ["t2-principios","Según The Kanban Guide 2025, el método se resume en…",["seis prácticas generales formuladas por Anderson en su libro original","cuatro valores y doce principios, igual que el Manifiesto Ágil","tres prácticas: definir el flujo, gestionar activamente los elementos y mejorar el flujo","cinco eventos y tres artefactos, con roles de equipo bien definidos"],2,"La Kanban Guide 2025 lo reduce a tres prácticas; las seis son la formulación de Anderson. Los 4 valores y 12 principios son del Manifiesto Ágil."],
  ["t2-principios","«Visualiza el trabajo» significa que…",["todo lo que se hace está en el tablero","solo las tareas urgentes aparecen en el tablero","el jefe ve el tablero y el equipo no","las tareas se visualizan solo al terminarlas"],0,"El primer principio exige que todo el trabajo esté visible en el tablero, lo que da transparencia."],
  ["t2-principios","La práctica «crea ciclos de feedback» se concreta en…",["informes mensuales de avance enviados a dirección","revisiones de código obligatorias antes de cada entrega","encuestas anuales de satisfacción a los clientes","reuniones cortas frente al tablero"],3,"El temario la define como reuniones cortas frente al tablero (Daily, priorización, retrospectiva)."],
  ["t2-principios","¿Cuál de estas NO es una de las principales ventajas de Kanban según el temario?",["Transparencia","Plazos de entrega fijados por contrato","Control de las tareas","Flexibilidad ante cambios de prioridad"],1,"Las ventajas son transparencia, evitar tareas ineficientes y consumo innecesario, control de las tareas y flexibilidad."],
  ["t2-principios","¿A qué puede aplicarse Kanban además de a tareas?",["Solo a desarrollo de software","Únicamente a fábricas","A procesos","Solo a proyectos personales"],2,"El temario subraya que Kanban no es solo «tareas»: también se aplica a procesos."],
  ["t2-principios","«Gestiona el flujo» consiste en…",["vigilar que las tarjetas avancen y localizar los atascos","asignar más personas a cada columna para que todas avancen a la vez","eliminar la columna Done para que no se acumulen tarjetas terminadas","cambiar de herramienta digital cada vez que aparecen problemas"],0,"Gestionar el flujo es observar el movimiento de las tarjetas y detectar los cuellos de botella."],
  ["t2-tablero","¿Qué representan las columnas de un tablero Kanban?",["Los miembros del equipo y la carga de trabajo asignada a cada uno","Los sprints del proyecto ordenados cronológicamente","Las prioridades del cliente ordenadas de mayor a menor","Los estados por los que pasa una tarea hasta completarse"],3,"Las columnas son el flujo de valor: los estados desde que la tarea se concibe hasta que se completa."],
  ["t2-tablero","¿Cuántas columnas debe tener obligatoriamente un tablero Kanban?",["Exactamente tres","No hay un número fijo","Cinco como mínimo","Una por cada miembro del equipo"],1,"No hay número fijo; muchos equipos empiezan con tres (To Do, In Progress, Done) y van subdividiendo."],
  ["t2-tablero","En equipos maduros, la columna In Progress suele…",["eliminarse, porque el trabajo activo no necesita visualizarse","convertirse en una swimlane horizontal para urgencias","subdividirse en fases técnicas como Análisis, Desarrollo y Pruebas","fusionarse con Done para reducir el número de columnas del tablero"],2,"El trabajo activo se subdivide en fases técnicas para ver mejor el flujo."],
  ["t2-tablero","¿Qué es la Definition of Done?",["Un acuerdo explícito y compartido sobre los criterios que debe cumplir una tarea para considerarse terminada","El número máximo de tareas que pueden estar en curso a la vez en una columna del tablero","La fecha límite rígida en la que una tarea debe estar completada y entregada","La lista de tareas terminadas que se archivan al final de cada semana de trabajo"],0,"Es un acuerdo del equipo sobre criterios de calidad y requisitos técnicos. Es terminología de Scrum; en Kanban se habla de Definition of Workflow y políticas explícitas."],
  ["t2-tablero","En el método Kanban, el término equivalente a la DoD de Scrum es…",["El Increment que se entrega al final de cada iteración","El Sprint Goal acordado por el equipo de desarrollo","El Product Backlog ordenado por el Product Owner","Definition of Workflow y políticas explícitas por columna"],3,"El temario aclara que DoD es terminología de Scrum; Kanban habla de Definition of Workflow y políticas explícitas."],
  ["t2-tablero","¿Qué son las swimlanes?",["Columnas verticales que llevan escrito el límite WIP del equipo","Divisiones horizontales que atraviesan el tablero para categorizar el trabajo","Etiquetas de color que identifican el tipo de trabajo o el riesgo","Reuniones diarias de sincronización frente al tablero Kanban"],1,"Los carriles o calles son divisiones horizontales: Expedite, estándar, mantenimiento/bugs…"],
  ["t2-tablero","Sobre el carril Expedite, ¿qué afirmación es correcta?",["Activa automáticamente que se abandone todo el trabajo en curso","Se sitúa abajo del todo para no molestar al resto del flujo","Se sitúa arriba y su política de uso la define el equipo","Solo se usa para incidencias y bugs menores del producto"],2,"Va arriba del todo, pero cuándo se activa y qué se pausa lo decide el equipo; no es automático abandonar el resto."],
  ["t2-tablero","¿Para qué se usa el carril de mantenimiento/bugs?",["Para incidencias menores","Para el desarrollo normal de historias","Para urgencias críticas","Para tareas personales"],0,"Expedite = urgencias; estándar = historias de usuario; mantenimiento/bugs = incidencias menores."],
  ["t2-tablero","¿Qué pueden contener las columnas de un tablero según el temario?",["Story points y velocidad","Avatares y etiquetas","Fechas límite y checklists","Límites WIP y swimlanes"],3,"Las columnas pueden contener límites WIP y swimlanes; las tarjetas, etiquetas y asignación a miembros."],
  ["t2-wip","¿Qué es un límite WIP?",["El número de personas del equipo que trabajan a la vez en el proyecto","El número máximo de tarjetas en curso a la vez en un tramo del flujo","El tiempo máximo que puede durar una reunión frente al tablero","El número total de columnas que puede tener el tablero del equipo"],1,"WIP = Work In Progress: tope de tarjetas en curso en una columna o tramo definido."],
  ["t2-wip","¿Qué ocurre si una columna ha alcanzado su límite WIP?",["Se amplía el límite automáticamente para que nadie se quede sin trabajo","Las tarjetas sobrantes se eliminan del tablero y vuelven al cliente","Nadie puede mover una tarea nueva ahí y el equipo colabora para desatascar","Se crea una nueva columna intermedia para recoger las tarjetas que no caben"],2,"La columna llena impide entrar trabajo nuevo y obliga a colaborar para terminar lo que hay."],
  ["t2-wip","¿Qué lema resume la filosofía de los límites WIP?",["Stop starting, start finishing","Fail fast, fail often","Inspect and adapt","Move fast and break things"],0,"«Deja de comenzar y comienza a terminar»: foco en acabar antes de empezar algo nuevo."],
  ["t2-wip","¿Cómo se configuran los límites WIP en Trello?",["Vienen activados por defecto en cada lista","No se pueden configurar","Solo en la versión de escritorio","Mediante un Power-Up"],3,"El temario indica que en Trello los WIP se configuran a través de un Power-Up."],
  ["t2-wip","¿Debe fijarse siempre el límite WIP columna a columna?",["Sí, es obligatorio fijar un límite distinto en cada una de las columnas","No, puede controlarse en cualquier tramo definido del flujo","Solo se aplica en la columna Done para limitar lo entregado","Solo se aplica en el Backlog para no acumular demasiadas ideas"],1,"Puede aplicarse, por ejemplo, a todo el tramo «En curso» junto."],
  ["t2-wip","¿Cómo se visualiza habitualmente el límite WIP?",["Con un color especial en las tarjetas que superan el límite","Con el avatar del responsable de la columna","Con un número en el encabezado de la columna","Con una swimlane horizontal reservada para el WIP"],2,"Se escribe un número como «Max: 3» o «Doing [2]» en la cabecera de la columna."],
  ["t2-wip","¿Qué mide el cycle time?",["El tiempo desde que se empieza a trabajar una tarea hasta que se termina","El número de tareas que el equipo termina cada semana de trabajo","El tiempo que dura la Daily Kanban frente al tablero del equipo","El tiempo desde que el cliente pide la tarea hasta que la recibe entregada"],0,"Cycle time = desde el inicio del trabajo hasta su fin. Desde la petición hasta la entrega es el lead time; tareas por semana es throughput."],
  ["t2-wip","La pregunta «¿cuántas tarjetas sacas por semana?» se corresponde con la métrica…",["Lead time","Cycle time","Aging","Throughput"],3,"El throughput mide cuántos elementos se terminan por unidad de tiempo."],
  ["t2-wip","Según la ley de Little, si se reduce el WIP manteniendo el mismo throughput…",["el tiempo de ciclo medio aumenta","el tiempo de ciclo medio disminuye","el throughput se duplica","no cambia nada"],1,"Tiempo de ciclo medio = WIP medio / throughput. Menos WIP con el mismo ritmo implica entregas más rápidas."],
  ["t2-wip","¿Qué muestra un diagrama de flujo acumulado (CFD)?",["El presupuesto consumido por el proyecto mes a mes","El reparto de tareas asignadas a cada persona del equipo","La cantidad acumulada de tarjetas en cada estado a lo largo del tiempo","Las dependencias entre tareas ordenadas en una red de precedencias"],2,"El CFD apila por días el número de tarjetas en cada columna; las bandas que se ensanchan revelan atascos."],
  ["t2-tarjetas","¿Qué representa una tarjeta en Kanban?",["Una unidad de trabajo con valor potencial","Un miembro del equipo con su carga de trabajo asignada","Una fase o etapa del proceso por la que pasa el trabajo","Un sprint de duración fija con su objetivo de entrega"],0,"Es la unidad de trabajo; no todas entregan valor directo por sí solas (p. ej. una tarea de infraestructura)."],
  ["t2-tarjetas","¿Para qué sirve el ID de una tarjeta (ej. US-101)?",["Para indicar su prioridad respecto al resto del tablero","Para marcar la fecha límite en la que debe entregarse","Para calcular automáticamente el límite WIP de la columna","Para referenciarla en otros sistemas o conversaciones"],3,"El identificador único permite referirse a la tarjeta sin ambigüedad."],
  ["t2-tarjetas","¿Qué promueve el avatar en una tarjeta?",["La gamificación del trabajo mediante puntos y recompensas","La transparencia sobre quién hace qué","La prioridad de la tarea respecto a las demás","El cumplimiento del límite WIP de cada columna"],1,"La foto de la persona responsable deja claro quién se encarga de cada tarea."],
  ["t2-tarjetas","Las etiquetas de color en las tarjetas sirven para…",["sustituir a las columnas cuando el tablero tiene demasiadas fases","medir automáticamente el lead time y el cycle time de cada tarjeta","identificar de un vistazo el tipo de trabajo o el riesgo, e incluso la prioridad","limitar el número de tarjetas que caben en cada columna del tablero"],2,"Son franjas de color de categorización (p. ej. azul Facturación, amarillo Customer Support, verde Gestión de clientes)."],
  ["t2-tarjetas","¿Cuál es la regla ante un indicador de bloqueo según el temario?",["Es una llamada de auxilio: resolverlo antes de empezar trabajo nuevo","Esperar a la retrospectiva para analizarlo con todo el equipo con calma","Moverlo al Backlog y seguir empezando otras tareas mientras tanto","Asignarlo al cliente para que lo resuelva él cuando pueda hacerlo"],0,"Un bloqueo indica que la tarea no puede avanzar por causas externas y el equipo debe atenderlo antes de abrir más trabajo."],
  ["t2-tarjetas","Visualizar los bloqueos mediante una columna propia se considera…",["la única forma correcta","propio de Scrum","obligatorio en Trello","una variante no recomendada"],3,"Se prefiere marcar la tarjeta (rojo, pegatina, «Stop»); usar una columna es una variante no recomendada."],
  ["t2-tarjetas","Una tarjeta que lleva 5 días en Doing y se vuelve amarilla está mostrando…",["un bloqueo","su envejecimiento (aging)","su prioridad","su fecha límite"],1,"Los indicadores de envejecimiento señalan tarjetas que llevan demasiado tiempo en la misma columna."],
  ["t2-tarjetas","Sobre la prioridad por orden vertical, ¿qué es cierto?",["Es una regla universal de Kanban que se aplica en todos los tableros","La tarjeta de abajo siempre es la más urgente porque lleva más tiempo","Solo indica prioridad si el equipo la adopta como política explícita","Está prohibida en Kanban porque la prioridad solo la dan las etiquetas"],2,"La posición vertical indica prioridad solo si esa política es explícita; «coger siempre la de arriba» tampoco es universal."],
  ["t2-personal","¿Qué diferencia Kanban personal de Kanban grupal?",["El personal es para 1 persona y el grupal para 2 o más","El personal no usa tablero; solo listas de tareas en papel","El grupal no tiene límites WIP porque hay más personas","No hay diferencia: son dos nombres del mismo método exacto"],0,"El temario distingue Kanban personal (1) y Kanban grupal (2+)."],
  ["t2-personal","¿Cuál de estos es un objetivo del Kanban personal?",["Planificar sprints de dos semanas con objetivos personales","Asignar tareas a otros compañeros para descargar trabajo","Eliminar las fechas límite para reducir el estrés del día a día","Estabilizar la demanda y la capacidad de hacer el trabajo"],3,"Permite visualizar el trabajo, ver el foco, identificar cuellos de botella, visibilizar los focos y estabilizar demanda y capacidad."],
  ["t2-personal","El tablero de la Dinámica 1 «Mi semana real» tiene las columnas…",["To Do, Doing, Done","Backlog, To Do, In progress y Done","Ideas, Review, Done","Backlog, Blocked, Review, Done"],1,"Se crea con cuatro columnas: Backlog, To Do, In progress y Done, con máximo 2 en In progress."],
  ["t2-personal","En la Dinámica 1, ¿cuándo se debe partir una tarea?",["Cuando dure más de 3 días, según la regla fija de Kanban","Siempre que tenga más de una palabra en el título de la tarjeta","Cuando sea demasiado grande para avanzar de una vez","Nunca: en Kanban personal las tareas no se dividen"],2,"No hay tamaño obligatorio ni regla fija de días: se parte cuando es demasiado grande para avanzar de una vez."],
  ["t2-personal","¿Qué pregunta pertenece a «Mide y aprende»?",["¿Cuántas tarjetas puedes comprometer la próxima semana?","¿Quién es el Product Owner?","¿Qué color tiene la etiqueta urgente?","¿Cuántas columnas tiene Trello?"],0,"Mide y aprende plantea: ¿cuántas sacas por semana?, ¿cuántas puedes comprometer la próxima?, ¿cuánto ha durado la tarjeta?"],
  ["t2-personal","¿Por qué el Kanban personal ayuda frente al efecto Zeigarnik?",["Porque obliga a tener más tareas abiertas a la vez para recordarlas todas","Porque prioriza siempre las tareas más fáciles antes que las urgentes","Porque elimina por completo la necesidad de recordar nada de lo pendiente","Porque al sacar las tareas al tablero y terminarlas se reduce la carga mental de lo pendiente"],3,"Las tareas a medias se recuerdan más y ocupan la mente; visualizarlas y cerrarlas libera esa carga."],
  ["t2-dubai","En «Misión Dubái», ¿qué representa la lista Waiting?",["Tareas bloqueadas que se han dejado de lado por falta de ganas o tiempo","Lo que no depende de ti: corre tiempo de calendario sin gastar tu capacidad propia","Tareas terminadas que están pendientes de pago o de facturación","Ideas para el futuro que todavía no se han convertido en tareas reales"],1,"Waiting corre en paralelo y no consume tus 26 horas de trabajo propio."],
  ["t2-dubai","¿Cuál es la «regla de oro» de la Dinámica 2?",["Mover las tarjetas lo más rápido posible para sumar puntos","Tener siempre 5 tarjetas en Doing para aprovechar el tiempo","No mover ninguna tarjeta de lista sin un comentario con la actualización","Trocear las tareas grandes para conseguir más tarjetas en Done"],2,"Antes de mover una tarjeta hay que comentar qué se ha hecho y cuál es el siguiente paso; si no, no cuenta."],
  ["t2-dubai","¿Qué dependencia existe entre tareas en «Misión Dubái»?",["La VISA no puede empezar hasta tener el pasaporte en Done","El hotel depende del traje","Los vuelos dependen del modelo","Ninguna"],0,"«Esperar confirmación de VISA» solo arranca cuando «Renovar Pasaporte» está terminado."],
  ["t2-dubai","¿Qué lección transmite el uso de checklists en la tarjeta «Entrenar modelo»?",["Las tareas grandes no deben estar en el tablero hasta que sean pequeñas","Hay que evitar las checklists porque complican la lectura del tablero","Las checklists sustituyen a las columnas cuando el tablero es personal","Una tarea grande en Doing asusta; una lista de pasos pequeños motiva"],3,"Atomizar la tarea en pasos (limpieza de datos, hiperparámetros, exportar pickle) facilita avanzar."],
  ["t2-dubai","¿Cómo puntúa el marcador de la Dinámica 2?",["+1 por cada tarjeta creada en el Backlog durante el brain dump","+2 por tarjeta en Done y −1 por tarjeta parada en Doing","+3 por tarjeta en Review y +1 por cada comentario escrito","−2 por cada tarjeta que pase a Waiting y +1 por Done"],1,"Además, trocear una tarjeta para sumar más no da más puntos: se comparan tareas equivalentes."],
  ["t2-dubai","¿Qué etiqueta se aplica a «Entrenar modelo» en la Dinámica 2?",["Naranja «Urgente»","Verde «Logística»","Azul «Tech/Deep Work»","Roja «Bloqueado»"],2,"Naranja Urgente para el pasaporte, azul Tech/Deep Work para el modelo y verde Logística para vuelos y hotel."],
  ["t2-dubai","¿Qué representan los 24 minutos de presupuesto del juego?",["Las 26 horas de trabajo propio","Las 72 horas de calendario","El tiempo del vuelo","La duración de la Daily"],0,"4 rondas × 3 min × 2 carriles = 24 min, que en la ficción equivalen a las 26 horas de trabajo propio."],
  ["t2-grupal","¿Qué aporta específicamente el Kanban grupal respecto al personal?",["Evitar todas las reuniones de sincronización del equipo","Eliminar los límites WIP porque hay más capacidad","Trabajar sin tablero gracias a la comunicación directa","Saber quién necesita ayuda"],3,"Además de visualizar y detectar cuellos de botella, el grupal permite ver el foco de cada miembro y saber quién necesita ayuda."],
  ["t2-grupal","Al diseñar un tablero grupal, ¿qué pregunta ayuda a identificar etapas faltantes?",["¿Quién es el responsable de este entregable y cuándo lo terminará?","¿Este entregable de dónde viene, dónde está y hacia dónde deberá avanzar?","¿Cuántos story points tiene este entregable según el equipo?","¿Qué color de etiqueta corresponde a este entregable en el tablero?"],1,"Recorrer el origen, la situación y el destino de cada entregable revela etapas no representadas."],
  ["t2-grupal","Durante el uso de un tablero grupal, ¿cuáles son los dos aspectos clave?",["Estimar todo en horas y asignar las tareas por jerarquía","Número de miembros y presupuesto","Condiciones de satisfacción de cada etapa y WIP máximo por etapa","Definir swimlanes por persona y poner avatares en todas las tarjetas"],2,"El temario indica establecer condiciones de satisfacción por etapa y definir el máximo de elementos por etapa."],
  ["t2-grupal","¿Cuándo se debe dividir un entregable en Kanban grupal?",["Cuando sea demasiado grande para fluir o para cumplir la expectativa de servicio acordada","Siempre que dure más de una semana, que es la regla fija del método Kanban","Nunca: en Kanban grupal los entregables no se dividen para no perder la visión","Solo cuando lo pida expresamente el cliente en la reunión de priorización"],0,"No hay regla fija de una semana; se divide por flujo o por la expectativa de servicio."],
  ["t2-grupal","En la Dinámica 3, ¿qué hace el Data Scientist cuando los datos aún están sucios?",["Entrena el modelo igualmente con los datos sucios para no perder la ronda","Pasa la tarjeta directamente a Done y deja un comentario para el revisor","Borra la tarjeta del tablero y la vuelve a crear cuando los datos estén listos","Mueve la tarjeta a Blocked y menciona al compañero en un comentario"],3,"Mueve «Entrenar modelo» a Blocked, menciona al Data Engineer y añade un checklist a su tarjeta de limpieza."],
  ["t2-grupal","¿Qué condición forma parte del DoD de la Dinámica 3?",["Que la tarjeta tenga el avatar de su autor visible","Revisión en Review por alguien que no sea el autor","Que la tarjeta haya pasado antes por la columna Blocked","Que la tarjeta lleve la etiqueta naranja de Business/Viz"],1,"DoD: checklist al 100 %, comentario final con el entregable y revisión por otro miembro."],
  ["t2-grupal","Según la Dinámica 3, ¿qué elementos son «Kanban de verdad» y no simples mecánicas de juego?",["Los tokens de foco y las cartas de caos del Arcade","La confianza del Comité inversor en el equipo","Límite WIP, DoD y revisión cruzada","El marcador de puntos y la demo final de 2 minutos"],2,"Tokens, confianza del Comité y cartas de caos son mecánicas para dar tensión; WIP, DoD y revisión cruzada son Kanban real."],
  ["t2-grupal","En la Dinámica 3, ¿qué orden de dependencias se establece?",["Datos → modelo → dashboard","Dashboard → modelo → datos","Modelo → datos → dashboard","No hay dependencias"],0,"Primero el Data Engineer prepara los datos, luego el Data Scientist entrena el modelo y por último el PO monta el dashboard."],
  ["t2-reuniones","¿Cuál es la duración máxima habitual de la Daily Kanban?",["5 minutos","1 hora","30 minutos","15 minutos"],3,"Reunión interna, diaria, frente al tablero, generalmente de pie y con un máximo de 15 minutos."],
  ["t2-reuniones","¿Quiénes participan en la reunión de priorización del backlog?",["Solo el equipo de desarrollo, sin personas externas","El equipo junto con los clientes","Únicamente la dirección de la empresa y el cliente","Solo el Scrum Master y el Product Owner del equipo"],1,"Es una reunión con clientes para sincronizar prioridades; el equipo apoya resolviendo dudas y sugiriendo."],
  ["t2-reuniones","¿Cuál es el objetivo de la retrospectiva en Kanban?",["Repartir las tareas del día entre los miembros","Presentar el producto terminado al cliente final","Reflexionar y lograr acciones de mejora en el equipo","Estimar el tamaño de todas las tareas del backlog"],2,"La retrospectiva busca mejora continua y termina con un plan de acción."],
  ["t2-reuniones","En la Starfish, ¿cuánto tiempo escribe cada miembro en silencio?",["5 minutos","1 minuto","15 minutos","30 minutos"],0,"Durante 5 minutos, en silencio, cada uno escribe post-its para la sección que corresponda."],
  ["t2-reuniones","¿Cuál de estas preguntas se hace por cada tarjeta en la Daily Kanban?",["¿Cuántas horas has trabajado hoy?","¿Cuánto cuesta la tarea?","¿Quién tiene la culpa del retraso?","¿Existe algún bloqueo?"],3,"Preguntas: qué se ha avanzado, cuándo pasará a la siguiente etapa, si hay bloqueos y si hemos aprendido algo relevante."],
  ["t2-reuniones","¿Son obligatorias las reuniones en el método Kanban?",["Sí, las cinco reuniones del método son obligatorias para cualquier equipo","No: son cadencias habituales y cada equipo adapta las que necesita","Solo la Daily es obligatoria; las demás dependen del cliente del proyecto","Solo la retrospectiva es obligatoria porque garantiza la mejora continua"],1,"El temario indica que no son ceremonias obligatorias, a diferencia de los eventos de Scrum."],
  ["t2-reuniones","¿Con qué cadencia suele hacerse la retrospectiva según el temario?",["Diaria, justo después de la Daily Kanban del equipo","Una vez al año, coincidiendo con el cierre del ejercicio","Cada dos semanas es habitual, pero no obligatoria","Solo al final del proyecto, como lección aprendida"],2,"Cada dos semanas es lo habitual, aunque la cadencia la decide el equipo."],
  ["t2-reuniones","¿Cuál de estas reuniones aparece como cadencia adicional del método Kanban según el contexto?",["Service Delivery Review","Sprint Review","Sprint Planning","Steering Committee"],0,"También existen Replenishment, Kanban Meeting, Service Delivery Review, Risk Review y Operations Review. Sprint Review y Planning son de Scrum."],
  ["t2-tableros","¿Cuál es una ventaja del tablero digital?",["Fomenta la conversación cara a cara del equipo frente a la pared","Está siempre visible en la pared aunque nadie lo abra en el ordenador","Tiene el «touch & feel» del papel y los post-its de colores","Es ideal para equipos remotos y de rápida configuración"],3,"El digital destaca para equipos remotos y se configura rápido; le falta el «touch & feel» del físico."],
  ["t2-tableros","¿Cuál es un inconveniente del tablero físico?",["No fomenta la conversación entre los miembros del equipo","Es más complejo para equipos remotos","No es visible porque hay que entrar en una aplicación","Es difícil de configurar y requiere conocimientos técnicos"],1,"El físico es visible, fácil de configurar y fomenta la conversación, pero complica el trabajo remoto."],
  ["t2-tableros","¿Qué es The WIP Game de la Dinámica 5?",["Un juego de mesa en el que los equipos fabrican pizzas por estaciones","Una técnica de retrospectiva con cinco categorías de feedback","Un simulador online de un proyecto real para ver el efecto del WIP","Un Power-Up de Trello que configura los límites WIP de las listas"],2,"Es un simulador de ActionableAgile; el Kanban Pizza Game es la Dinámica 4."],
  ["t2-tableros","¿Cómo resume el temario la esencia de Kanban?",["Generación de valor constante en el tiempo y mejora continua","Planificación detallada de todo el proyecto antes de empezar a trabajar","Entregas cada dos semanas con un objetivo fijado por el cliente","Control jerárquico de las tareas por parte del jefe de proyecto"],0,"«Kanban es generación de valor en los proyectos, constante en el tiempo, y mejora continua»."]
 ],
 oficial:[
  ['t2-tablero','En un tablero Kanban estándar, ¿qué representa el «Backlog»?',['El conjunto de tareas pendientes que aún no han sido iniciadas.','La lista de tareas que ya han sido finalizadas por el equipo.','Un carril especial para tareas que son muy urgentes.','El tiempo total que se tarda en completar un proyecto.'],0,'El Backlog (To Do / pendiente) es la pila de tareas que aún no han empezado. Las finalizadas están en Done y el carril de urgencias es el Expedite.'],
  ['t2-wip','¿Cuál es el propósito principal de establecer un límite de WIP (Work In Progress) en una columna del tablero Kanban?',['Aumentar el número de tareas en la columna «Doing» para maximizar la ocupación del equipo.','Forzar al equipo a terminar las tareas actuales antes de empezar nuevas, evitando cuellos de botella.','Definir el número máximo de personas que pueden trabajar en un proyecto simultáneamente.','Asegurar que todos los miembros del equipo tengan la misma cantidad de tareas asignadas.'],1,'El límite WIP limita tarjetas (no personas) en curso: «Stop starting, start finishing». Si la columna está llena, el equipo colabora para desatascar.'],
  ['t2-reuniones','En una reunión de «Daily Kanban», ¿en qué dirección se recomienda leer el tablero y con qué objetivo principal?',['De forma aleatoria, centrándose solo en las tareas asignadas al Scrum Master.','De arriba a abajo en cada columna, basándose únicamente en la antigüedad de la tarjeta.','De derecha a izquierda, para priorizar el avance de las tareas que están más cerca de ser finalizadas.','De izquierda a derecha, para priorizar la entrada de nuevas tareas desde el backlog.'],2,'Se lee de derecha a izquierda: foco en terminar antes de comenzar.'],
  ['t2-reuniones','Según la técnica «Starfish Retrospective», ¿cuáles son las cinco categorías de feedback para analizar el proceso?',['High, Medium, Low, Critical, Optional.','More, Less, Start, Keep, Stop.','Doing, Blocked, Review, Done, Backlog.','Who, What, When, Where, Why.'],1,'Las cinco secciones de la estrella de mar son More of, Less of, Start doing, Keep doing y Stop doing.'],
  ['t2-personal','El «Efecto Zeigarnik», aplicado al Kanban Personal, postula que:',['La productividad aumenta al tener más tareas abiertas simultáneamente.','Las personas olvidan rápidamente las tareas que han dejado a medias por el estrés del sistema.','Las tareas interrumpidas pueden ser recordadas con más facilidad.','El cerebro prioriza instintivamente las tareas más fáciles antes que las urgentes.'],2,'El efecto Zeigarnik dice que las tareas interrumpidas o no terminadas se recuerdan mejor que las completadas.']
 ],
 glos:[
  ['Kanban','Método Lean para administrar y mejorar el trabajo en sistemas humanos, equilibrando demanda y capacidad y mejorando los cuellos de botella. Significa «tarjeta señal».','t2-fundamentos'],
  ['Kan / Ban','Kan: letrero o tarjeta. Ban: tablero o señal.','t2-fundamentos'],
  ['Toyota Production System (TPS)','Sistema de producción de Toyota, ideado por Taiichi Ōno (c. 1948), origen del kanban y precursor de Lean.','t2-fundamentos'],
  ['Lean','Filosofía de gestión centrada en aportar valor al cliente eliminando el desperdicio y mejorando continuamente.','t2-fundamentos'],
  ['Kanban Method','Adaptación de Kanban al trabajo del conocimiento formulada por David J. Anderson, con influencia de W. Edwards Deming.','t2-fundamentos'],
  ['The Kanban Guide','Documento formal reciente (2025) que resume Kanban en tres prácticas: definir el flujo, gestionar activamente los elementos y mejorar el flujo.','t2-principios'],
  ['Políticas explícitas','Reglas visibles y acordadas sobre cuándo entra una tarea en cada etapa y cuándo está terminada.','t2-principios'],
  ['Mejora continua','Ajuste permanente del proceso con datos del propio tablero, no por intuición.','t2-principios'],
  ['Tablero Kanban','Superficie física o digital con columnas (estados) y tarjetas (trabajo) que visualiza el flujo.','t2-tablero'],
  ['Columna','Estado o etapa del flujo de valor por el que pasa una tarea desde que se concibe hasta que se completa.','t2-tablero'],
  ['Backlog','Conjunto de tareas pendientes que aún no han sido iniciadas.','t2-tablero'],
  ['Definition of Done (DoD)','Acuerdo explícito y compartido sobre los criterios de calidad y requisitos técnicos para considerar una tarea terminada. Término de Scrum.','t2-tablero'],
  ['Definition of Workflow','Término propio de Kanban para el conjunto de políticas que definen el flujo y cuándo un elemento está terminado.','t2-tablero'],
  ['Swimlane','Carril horizontal que atraviesa el tablero para categorizar el trabajo (Expedite, estándar, mantenimiento/bugs).','t2-tablero'],
  ['Carril Expedite','Swimlane de urgencias situada arriba del todo; su política de uso la define el equipo.','t2-tablero'],
  ['WIP (Work In Progress)','Trabajo en curso: tarjetas empezadas y no terminadas.','t2-wip'],
  ['Límite WIP','Número máximo de tarjetas que pueden estar en curso a la vez en un tramo del flujo.','t2-wip'],
  ['Stop starting, start finishing','Lema de Kanban: deja de comenzar y comienza a terminar.','t2-wip'],
  ['Cuello de botella','Etapa del flujo donde el trabajo se acumula porque entra más del que sale.','t2-wip'],
  ['Throughput','Número de elementos terminados por unidad de tiempo.','t2-wip'],
  ['Lead time','Tiempo desde que una tarea se solicita o entra al sistema hasta que se entrega.','t2-wip'],
  ['Cycle time','Tiempo desde que se empieza a trabajar una tarea hasta que se termina.','t2-wip'],
  ['Diagrama de flujo acumulado (CFD)','Gráfico de bandas apiladas con las tarjetas en cada estado a lo largo del tiempo; revela atascos.','t2-wip'],
  ['Ley de Little','Tiempo de ciclo medio = WIP medio / throughput medio.','t2-wip'],
  ['Power-Up','Extensión de Trello; con ella se configuran, por ejemplo, los límites WIP.','t2-wip'],
  ['Tarjeta (card)','Unidad de trabajo con valor potencial; incluye título, ID, avatar y etiquetas.','t2-tarjetas'],
  ['Bloqueo (blocker)','Señal de que una tarea no puede avanzar por causas externas; es una llamada de auxilio.','t2-tarjetas'],
  ['Envejecimiento (aging)','Indicador de que una tarjeta lleva demasiado tiempo en la misma columna.','t2-tarjetas'],
  ['Etiqueta de color','Franja de color en la tarjeta para identificar tipo de trabajo, riesgo o prioridad.','t2-tarjetas'],
  ['Kanban personal','Uso de Kanban por una sola persona para visualizar su trabajo, su foco y sus cuellos de botella.','t2-personal'],
  ['Efecto Zeigarnik','Las tareas interrumpidas o no terminadas se recuerdan con más facilidad que las completadas.','t2-personal'],
  ['Waiting','Lista para lo que no depende de ti: corre el calendario sin consumir tu capacidad.','t2-dubai'],
  ['Checklist','Lista de pasos dentro de una tarjeta para atomizar una tarea grande.','t2-dubai'],
  ['Kanban grupal','Uso de Kanban por equipos u organizaciones; permite saber quién necesita ayuda y mejorar el flujo.','t2-grupal'],
  ['Revisión cruzada','Comprobación del DoD por un miembro distinto del autor antes de pasar a Done.','t2-grupal'],
  ['Daily Kanban','Reunión interna diaria frente al tablero, de pie, de máximo 15 minutos, leyendo de derecha a izquierda.','t2-reuniones'],
  ['Priorización del backlog','Reunión con clientes para priorizar y reordenar las tareas.','t2-reuniones'],
  ['Retrospectiva Starfish','Retrospectiva con cinco secciones: More, Less, Start, Keep, Stop.','t2-reuniones'],
  ['Kanban Pizza Game','Simulación en la que los equipos fabrican pizzas para experimentar el efecto del WIP y del flujo.','t2-tableros']
 ],
 des:[
  {q:'Explica qué es Kanban, su significado y sus orígenes.',sec:'t2-fundamentos',m:'<p>Kanban es un <b>método Lean</b> para administrar y mejorar el trabajo en sistemas humanos, equilibrando la <b>demanda con la capacidad</b> y mejorando los cuellos de botella. Su nombre significa «tarjeta señal» (Kan = tarjeta, Ban = tablero o señal). Busca flujo continuo, valor para el cliente, eliminación de desperdicio y mejora continua.</p><p>Nace en el <b>Toyota Production System</b> de Taiichi Ōno (c. 1948), precursor de Lean, como tarjetas físicas de reposición. <b>David J. Anderson</b> lo adaptó al trabajo del conocimiento integrando la gestión de la calidad de <b>W. Edwards Deming</b> (medir variabilidad y calidad). Hoy existe además <b>The Kanban Guide</b> como documento formal.</p>'},
  {q:'Describe los principios o prácticas del método Kanban.',sec:'t2-principios',m:'<p>Según Anderson son seis: <b>visualizar el trabajo</b> (todo está en el tablero), <b>limitar el WIP</b> (pocas tareas a la vez), <b>gestionar el flujo</b> (que las tarjetas avancen y detectar atascos), <b>hacer explícitas las políticas</b> (cuándo entra y cuándo está terminada una tarea), <b>crear ciclos de feedback</b> (reuniones cortas frente al tablero) y <b>mejorar de forma continua</b> con datos del tablero.</p><p>The Kanban Guide 2025 lo resume en tres prácticas: definir y visualizar el flujo, gestionar activamente los elementos y mejorar el flujo. Sus ventajas son transparencia, evitar desperdicio, control de las tareas y flexibilidad.</p>'},
  {q:'¿Qué es un límite WIP, cómo se representa y por qué mejora el flujo?',sec:'t2-wip',m:'<p>Es el <b>número máximo de tarjetas en curso</b> a la vez en una columna o tramo del flujo. Se escribe en el encabezado de la columna (p. ej. «Max: 3»). Si la columna está llena, nadie puede meter trabajo nuevo y el equipo colabora para <b>desatascar</b>: «Stop starting, start finishing».</p><p>Mejora el flujo porque reduce la multitarea, hace visibles los cuellos de botella y, según la <b>ley de Little</b> (tiempo de ciclo = WIP / throughput), con el mismo ritmo de salida menos WIP implica entregas más rápidas. En Trello se configura con un Power-Up.</p>'},
  {q:'Describe los elementos de un tablero Kanban y las señales visuales.',sec:'t2-tablero',m:'<p>El tablero tiene <b>columnas</b> (estados del flujo de valor: To Do, In Progress, Done, sin número fijo) y <b>tarjetas</b> (unidades de trabajo con título, ID, avatar y etiquetas de color). Las columnas pueden llevar <b>límites WIP</b> y el tablero <b>swimlanes</b>: carriles horizontales como Expedite, estándar o mantenimiento/bugs.</p><p>Las señales visuales son: <b>bloqueos</b> (tarjeta en rojo, llamada de auxilio), <b>prioridad</b> por orden vertical si es política explícita, <b>envejecimiento</b> (la tarjeta cambia de color si se estanca) y <b>fechas límite</b>. Los criterios de terminado (DoD en Scrum, Definition of Workflow en Kanban) se hacen explícitos.</p>'},
  {q:'Explica las reuniones de Kanban y cómo se desarrolla una retrospectiva Starfish.',sec:'t2-reuniones',m:'<p>Kanban propone cadencias, no ceremonias obligatorias. La <b>Daily Kanban</b> es interna, diaria, de pie, frente al tablero y de máximo 15 minutos; se lee <b>de derecha a izquierda</b> preguntando por avance, siguiente etapa, bloqueos y aprendizajes. La <b>priorización del backlog</b> se hace con clientes para reordenar tareas.</p><p>La <b>retrospectiva Starfish</b> busca acciones de mejora: se monta un tablero con cinco secciones (<b>More, Less, Start, Keep, Stop</b>), cada miembro escribe post-its en silencio 5 minutos, los explica y coloca, se aclaran dudas y se elabora un plan de acción. Suele hacerse cada dos semanas.</p>'},
  {q:'Compara Kanban personal y Kanban grupal apoyándote en las dinámicas de clase.',sec:'t2-grupal',m:'<p>El <b>Kanban personal</b> (1 persona) sirve para visualizar el trabajo, ver el foco, detectar cuellos de botella y estabilizar demanda y capacidad; ayuda con sesgos como el <b>efecto Zeigarnik</b>. En «Misión Dubái» se usó Backlog, To Do, Doing (máx. 2), Waiting y Done, con etiquetas, checklists y comentarios obligatorios.</p><p>El <b>Kanban grupal</b> añade ver el foco de cada miembro, <b>saber quién necesita ayuda</b> y mejorar el flujo independientemente de quién trabaje. En la «segunda reunión» aparecen columnas Blocked y Review, <b>dependencias</b> entre roles, menciones a compañeros y una <b>DoD con revisión cruzada</b>. En ambos casos lo esencial es el límite WIP.</p>'}
 ],
 scen:[
  {sec:'t2-tablero', title:'¿Columna, tarjeta o señal visual?', desc:'Clasifica cada elemento del tablero.', opts:['Columna / estructura','Tarjeta','Señal visual'],
   cases:[
    ['In Progress subdividida en Análisis, Desarrollo y Pruebas',0,'Las columnas son los estados del flujo de valor.'],
    ['Identificador US-101',1,'El ID forma parte de la tarjeta.'],
    ['Pegatina roja de «Stop»',2,'Indicador de bloqueo: señal visual.'],
    ['Carril Expedite arriba del todo',0,'Las swimlanes estructuran el tablero.'],
    ['Foto del responsable',1,'El avatar es un elemento de la tarjeta.'],
    ['La tarjeta se vuelve marrón tras 5 días en Doing',2,'Indicador de envejecimiento (aging).'],
    ['«Max: 3» en el encabezado',0,'El límite WIP va en la columna.'],
    ['Título claro y conciso',1,'Elemento de la tarjeta.'],
    ['Fecha rígida de entrega marcada en amarillo/rojo',2,'Señal de fecha límite.'],
    ['Columna Done',0,'Estado final del flujo.']
   ]},
  {sec:'t2-reuniones', title:'¿Qué reunión es?', desc:'Asigna cada rasgo a su reunión Kanban.', opts:['Daily Kanban','Priorización backlog','Retrospectiva'],
   cases:[
    ['De pie, máximo 15 minutos',0,'Rasgo típico de la Daily.'],
    ['Participan los clientes',1,'La priorización se hace con clientes.'],
    ['Secciones More, Less, Start, Keep, Stop',2,'Formato Starfish de retrospectiva.'],
    ['Se lee el tablero de derecha a izquierda',0,'Foco en terminar.'],
    ['Objetivo: reordenar las tareas',1,'Priorizar y reordenar el backlog.'],
    ['Termina con un plan de acción de mejora',2,'Mejora continua.'],
    ['«¿Existe algún bloqueo?» por cada tarjeta',0,'Pregunta de la Daily.'],
    ['Cada miembro escribe post-its 5 minutos en silencio',2,'Paso de la Starfish.'],
    ['Cadencia semanal habitual',1,'Semanal es lo habitual para la priorización.'],
    ['Cada dos semanas es lo habitual',2,'Cadencia típica de la retrospectiva.']
   ]},
  {sec:'t2-dubai', title:'Misión Dubái: ¿a qué lista va?', desc:'Decide dónde colocar cada tarjeta según las reglas del juego.', opts:['Backlog','Doing','Waiting','Done'],
   cases:[
    ['Esperar confirmación de la VISA (pasaporte ya renovado)',2,'No depende de ti: Waiting, sin gastar capacidad.'],
    ['Comprar traje, que aún no has decidido hacer hoy',0,'Todo lo que existe pero no está comprometido.'],
    ['Renovar pasaporte, que estás tramitando ahora mismo',1,'Trabajo activo (máx. 2 en Doing).'],
    ['Vuelos comprados, con comentario del localizador',3,'Terminado con comentario del entregable.'],
    ['Una tercera tarea que quieres empezar con 2 ya en Doing',0,'El límite WIP impide meterla; espera.'],
    ['Entrenar modelo con checklist «Pipeline» completado y comentado',3,'Checklist cerrado: puede ir a Done.'],
    ['Esperar la carta de invitación que envía el fondo',2,'Depende de otro: Waiting.'],
    ['Reservar hotel, que estás haciendo en este momento',1,'Tarea en curso.']
   ]}
 ],
 slides:[
  [6,'t2-fundamentos','Orígenes de Kanban: Taiichi Ōno, David J. Anderson y W. Edwards Deming.'],
  [9,'t2-principios','Ventajas de Kanban y ejemplo de su aplicación a un proceso.'],
  [11,'t2-tablero','Elementos de un tablero Kanban: columnas, tarjetas, WIP, swimlanes y señales.'],
  [14,'t2-wip','Límite WIP en el encabezado de cada columna.'],
  [15,'t2-tablero','Swimlanes: Expedite, estándar y mantenimiento/bugs.'],
  [18,'t2-tarjetas','Indicadores de bloqueo y prioridad por orden vertical.'],
  [22,'t2-personal','Tablero de Kanban personal.'],
  [30,'t2-dubai','Configuración del tablero «Misión Dubái» en Trello.'],
  [35,'t2-dubai','Tiempos de consumo por acción y reglas del juego.'],
  [46,'t2-grupal','Simulación de dependencia y bloqueo en la Dinámica 3.'],
  [58,'t2-reuniones','Retrospectiva Starfish.'],
  [60,'t2-tableros','Tablero físico frente a tablero digital.']
 ]
};
