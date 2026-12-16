DATA.T3={
 meta:{ico:'🏉', c:'#e0541f', sub:'Scrum: empirismo, valores, roles, artefactos, eventos, historias y estimación',
       cae:['Roles y responsabilidades: quién prioriza (PO), quién facilita y elimina impedimentos (SM), quién estima y decide el «cómo» (Developers); el SM NUNCA asigna tareas',
            'Los 5 eventos con sus timeboxes (Sprint ≤ 1 mes, Daily 15 min, Planning 2 h/semana, Review 1 h/semana, Retro máx. 3 h en Sprint de un mes) y qué pasa si se agota el tiempo',
            'Sprint Planning: las 3 preguntas (por qué, qué, cómo) y su output: Sprint Backlog = Sprint Goal + ítems seleccionados + plan de tareas',
            'Artefactos y sus compromisos: Product Backlog → Product Goal, Sprint Backlog → Sprint Goal, Incremento → Definition of Done',
            'Review (mira el producto, con stakeholders) frente a Retrospective (mira el proceso y las personas)',
            'Historias de usuario (Como/Quiero/Para, 3C, INVEST, criterios Dado/Cuando/Entonces) y estimación con puntos de historia, Fibonacci y Planning Poker',
            'Los 5 valores (Compromiso, Foco, Apertura, Respeto, Coraje), los 3 pilares empíricos y lectura de Burndown/Burnup, MoSCoW y matriz valor/riesgo']},
 sec:[
  {id:'t3-intro', t:'¿Qué es Scrum? Definición, historia y mercado', h:`
<p><b>Scrum</b> es un <b>marco de trabajo basado en heurística</b> que ayuda a personas, equipos y organizaciones a <b>generar valor</b> a través de <b>soluciones adaptativas para problemas complejos</b>. <em>Heurística</em> significa técnica de indagación y descubrimiento: no se parte de la solución, se descubre por el camino.</p>
<h4>Tres características de Scrum</h4>
<ol class="pl">
<li><b>Marco de trabajo (no metodología).</b> Una <em>metodología</em> aporta prácticas y pasos prescriptivos para un contexto concreto (como el manual de montaje de un mueble). Un <em>marco de trabajo</em> define reglas y límites flexibles y deja margen para decidir cómo aplicarlos (como el ajedrez: fija las normas, pero no cómo jugar cada partida).</li>
<li><b>Iterativo e incremental.</b> El desarrollo se hace en ciclos cortos y fijos (<b>Sprints</b>), con entrega progresiva de funcionalidad y corrección temprana de errores.</li>
<li><b>Empírico (control de proceso empírico).</b> Las decisiones se basan en la observación de la realidad y la evidencia (<b>transparencia, inspección y adaptación</b>), no en predicciones teóricas detalladas al inicio.</li>
</ol>
<h4>Historia</h4>
<ul>
<li><b>1986</b>: Hirotaka <b>Takeuchi</b> e Ikujiro <b>Nonaka</b> publican <em>«The New New Product Development Game»</em> en Harvard Business Review. Describen un método innovador de desarrollo de productos al que llaman <b>método holístico o «Rugby»</b>.</li>
<li><b>1995</b>: Ken <b>Schwaber</b> y Jeff <b>Sutherland</b> lo formalizan como marco para software (conferencia <b>OOPSLA</b>).</li>
<li><b>2010</b>: publican la primera <b>Guía Scrum</b> (la versión vigente es la de 2020).</li>
</ul>
<p>El nombre viene de la <b>melé</b> (<em>scrum</em>) del rugby: la formación en la que el equipo une fuerzas, entrelazado, para ganar la posesión y avanzar como una sola unidad. Frente a ello, el modelo tradicional (Waterfall) es una <b>carrera de relevos</b>: cada especialista corre su tramo y pasa el «testigo» (documento o código) al siguiente; si uno se retrasa, el siguiente espera.</p>
<h4>Scrum en la industria</h4>
<ul>
<li>Según el <b>18.º State of Agile Report (2025)</b>, el <b>84 %</b> de las organizaciones encuestadas usa o planea usar <b>IA</b> en su ciclo de desarrollo (dato de la muestra, no generalizable a todas las empresas).</li>
<li>El <b>74 %</b> usa modelos <b>híbridos o propios</b>: ya no existe el «Scrum de libro».</li>
<li>Salidas profesionales: <b>Scrum Master</b> (líder servicial) y <b>Product Owner</b> (rol de negocio/visión), con certificaciones de distintas entidades certificadoras.</li>
</ul>`},
  {id:'t3-cynefin', t:'Entender la complejidad: el marco Cynefin', h:`
<p>El marco <b>Cynefin</b> fue creado por <b>Dave Snowden (IBM, 1999)</b>. «Cynefin» (pronunciado /ku-né-vin/) es una palabra galesa que significa <b>«hábitat» o «lugar de pertenencia»</b>. Sirve para identificar el <b>dominio</b> de una situación, entender por qué se genera complejidad y qué herramientas usar. Es el <b>contexto</b>, y no la tarea aislada, lo que determina el dominio.</p>
<p>Distingue <b>5 dominios</b> según la relación causa-efecto:</p>
<table class="stack"><thead><tr><th>Dominio</th><th>Causa-efecto</th><th>Cómo actuar</th><th>Práctica</th><th>Ejemplo</th></tr></thead><tbody>
<tr><td><b>Claro</b> (antes «Simple», hasta 2014): «lo que ya sabemos»</td><td>Evidente para cualquiera; todo es predecible</td><td>Percibir → Categorizar → Responder</td><td><em>Best practice</em>: una única forma óptima</td><td>Seguir una receta de cocina</td></tr>
<tr><td><b>Complicado</b>: «lo conocible», lo que saben los expertos</td><td>Existe, pero no es obvia; requiere análisis o expertos</td><td>Percibir → Analizar → Responder</td><td><em>Good practice</em>: varias formas correctas, el experto elige</td><td>Desmontar un motor, diseñar un puente, arreglar un reloj suizo</td></tr>
<tr><td><b>Complejo</b>: «prueba y error» (<b>aquí vive Scrum</b>)</td><td>Solo se ve a posteriori; demasiadas variables interactúan</td><td>Probar (<em>Probe</em>) → Percibir → Responder</td><td><em>Emergent practice</em>: la solución emerge probando</td><td>El tráfico de una gran ciudad, lanzar una startup</td></tr>
<tr><td><b>Caótico</b>: la crisis, «actuar ya»</td><td>No hay relación visible; crisis total y urgente</td><td>Actuar → Percibir → Responder</td><td>Gestión de crisis: primero estabilizar, luego pensar (<em>novel practice</em>)</td><td>Incendio en el edificio, caída repentina de la bolsa</td></tr>
<tr><td><b>Desorden</b> (el centro)</td><td>No sabemos en qué dominio estamos</td><td>Descomponer la situación y llevar cada parte a su dominio</td><td>—</td><td>Toda situación parte del desorden hasta clasificarla</td></tr>
</tbody></table>
<div class="key">Los problemas complejos se benefician de <b>experimentos seguros, feedback y adaptación</b>. Scrum es una opción para el dominio complejo, pero no la única. Con Sprints cortos se aplica justo el ciclo Probar → Percibir → Responder.</div>
<p>En clase se hace una <b>dinámica</b>: por parejas, se dibujan los cuadrantes y su centro y se colocan situaciones cotidianas y profesionales (hacer una tortilla con receta, criar a un adolescente, apagar un incendio, lanzar una startup, hacer la Renta, reaccionar a un ransomware…).</p>`},
  {id:'t3-principios', t:'Los 6 principios de Scrum (SBOK) y sus beneficios', h:`
<p>La guía <b>SBOK</b> (<em>Scrum Body of Knowledge</em>, de SCRUMstudy) plantea <b>seis principios innegociables</b>:</p>
<ol class="pl">
<li><b>Control empírico</b>: decisiones basadas en la observación, no en la predicción. Se apoya en los tres pilares: <b>transparencia</b> (información compartida y visible), <b>inspección</b> (revisar y analizar con frecuencia) y <b>adaptación</b> (tomar decisiones para mejorar).</li>
<li><b>Auto-organización</b>: el poder de decidir el «cómo». Se pasa de la gestión tradicional (un jefe manda y controla cada decisión) al <b>liderazgo servicial</b> (el líder elimina obstáculos y el equipo decide cómo trabajar). Un equipo Scrum no espera órdenes para resolver problemas, es dueño de la estimación y la calidad técnica, y la responsabilidad es compartida (no hay «culpa individual»).</li>
<li><b>Colaboración</b>: trabajo compartido. <em>Cooperación</em> = «yo hago mi parte, tú la tuya y luego lo pegamos»; <em>colaboración</em> = trabajamos juntos sobre el mismo ítem para crear algo nuevo. Dimensiones: <b>awareness</b> (sé qué hacen mis compañeros), <b>articulación</b> (dividimos e integramos continuamente), <b>apropiación</b> (el resultado es «nuestro», no «mío») y uso de <b>herramientas colaborativas</b>.</li>
<li><b>Priorización basada en el valor</b>: entregar el máximo valor de negocio en el menor tiempo. El 20 % de las funcionalidades suele aportar el 80 % del valor (<b>Ley de Pareto</b>). Responsable: el <b>Product Owner</b>. Factores: <b>valor</b>, <b>riesgo</b> (lo arriesgado primero) y <b>dependencias</b>; siempre se trabaja en los ítems de la parte superior del backlog priorizado.</li>
<li><b>Time-boxing</b>: el tiempo es una restricción fija, no elástica. Cada evento tiene una duración máxima; si no se termina, <b>se reduce el alcance</b>, no se alarga el tiempo.</li>
<li><b>Desarrollo iterativo</b>: en lugar de todo el análisis → todo el diseño → todo el código, se hacen pequeños ciclos de todo. <b>Elaboración progresiva</b>: el detalle emerge con el tiempo. Ventajas: admite cambios de requisitos, entrega funcional temprana (<b>MVP</b>) y el cliente ve crecer el producto y da feedback real.</li>
</ol>
<h4>Timeboxes según la duración del Sprint</h4>
<table class="stack"><thead><tr><th>Evento</th><th>Timebox</th></tr></thead><tbody>
<tr><td>Sprint</td><td>De una semana a un mes (lo habitual, 1-4 semanas)</td></tr>
<tr><td>Daily Scrum</td><td>15 minutos (foco y urgencia)</td></tr>
<tr><td>Sprint Planning</td><td>2 horas por semana de Sprint (máx. 8 h en Sprint de un mes)</td></tr>
<tr><td>Sprint Review</td><td>1 hora por semana de Sprint (máx. 4 h)</td></tr>
<tr><td>Sprint Retrospective</td><td>Aprox. 45-60 min por semana; la Guía Scrum fija un máximo de 3 h para un Sprint de un mes</td></tr>
</tbody></table>
<h4>Beneficios de Scrum (basados en los 12 principios ágiles)</h4>
<ul>
<li><b>Retroalimentación constante</b> (Daily, demostrar y validar el Sprint) y <b>mejora continua</b> (refinar el backlog sprint tras sprint).</li>
<li><b>Entrega constante de valor</b> y <b>entrega anticipada de alto valor</b> (el backlog priorizado hace que lo más valioso salga primero).</li>
<li><b>Ritmo sostenido</b>, que se podría mantener de forma indefinida, y <b>proceso eficiente</b> gracias al time-boxing y a eliminar trabajo no esencial.</li>
<li><b>Motivación</b> (autoridad a los desarrolladores y transparencia), <b>resolución de problemas más rápida</b> (equipos interfuncionales co-ubicados) y <b>entregables efectivos</b>.</li>
<li><b>Centrado en el cliente</b>, <b>alta velocidad</b> de equipos cualificados y <b>confianza</b> gracias a las retrospectivas (ambiente innovador y creativo).</li>
</ul>`},
  {id:'t3-valores', t:'Los 5 valores de Scrum', h:`
<p>Los valores se recuerdan con las letras de la propia palabra: Re<b>s</b>peto, Fo<b>c</b>o, Co<b>r</b>aje, Apert<b>u</b>ra y Compro<b>m</b>iso (<b>S-C-R-U-M</b>).</p>
<table class="stack"><thead><tr><th>Valor</th><th>Qué significa</th><th>Ejemplos prácticos</th></tr></thead><tbody>
<tr><td><b>Respeto</b></td><td>Respetarse como personas capaces e independientes; respeto por las habilidades, experiencias y perspectivas, por el tiempo (puntualidad) y por las decisiones del equipo y del PO.</td><td>Escuchar sin interrumpir en la Daily; valorar opiniones diferentes en la Planning; no imponer soluciones técnicas sin consenso.</td></tr>
<tr><td><b>Foco</b></td><td>Concentrarse en el trabajo del Sprint y los objetivos del equipo: una cosa a la vez, bien hecha. Un Sprint Goal claro mantiene el foco.</td><td>No empezar tareas nuevas si hay otras «En progreso»; rechazar interrupciones que no sean impedimentos críticos; Daily centrada en el Sprint Goal.</td></tr>
<tr><td><b>Coraje</b></td><td>Valor para hacer lo correcto y abordar problemas difíciles: admitir que no sabemos, decir «no» a lo que no aporta valor, cambiar de dirección si los datos lo indican, desafiar decisiones con respeto y datos.</td><td>Decir «no sé» o «necesito ayuda»; escalar impedimentos incómodos; decir no a trabajo extra con el Sprint lleno; comunicar retrasos pronto.</td></tr>
<tr><td><b>Apertura</b></td><td>Equipo y stakeholders abiertos sobre el trabajo y sus desafíos: transparencia en progreso, problemas y riesgos; apertura a nuevas ideas; compartir conocimiento.</td><td>Burndown visible para todos; comunicar <em>blockers</em> en la Daily; demo honesta en la Review; Retro sincera.</td></tr>
<tr><td><b>Compromiso</b></td><td>Compromiso con los objetivos del Sprint y del equipo, con la calidad (DoD) y con la mejora continua. <b>Compromiso ≠ promesa rígida</b>: es del EQUIPO, no personal.</td><td>Ayudar a compañeros antes de empezar algo nuevo; participar en todos los eventos; cumplir la DoD aunque cueste; implementar las acciones de la Retro.</td></tr>
</tbody></table>
<div class="key">Los valores dan sentido a los pilares empíricos: sin apertura no hay transparencia, y sin coraje no hay inspección ni adaptación honestas.</div>`},
  {id:'t3-artefactos', t:'Artefactos de Scrum y sus compromisos', h:`
<p>Los <b>artefactos</b> son elementos físicos o digitales que garantizan la <b>transparencia</b> y el registro de la información fundamental del proceso. Son tres, y cada uno tiene asociado un <b>compromiso</b> (Scrum Guide 2020):</p>
<table class="stack"><thead><tr><th>Artefacto</th><th>Qué es</th><th>Compromiso</th><th>Responsable</th></tr></thead><tbody>
<tr><td><b>Product Backlog</b></td><td>Lista <b>ordenada y emergente</b> de todo lo que necesita el producto para cumplir las necesidades de los clientes. Nunca está completa.</td><td><b>Product Goal</b> (Objetivo de Producto): estado futuro deseado del producto; da coherencia al backlog.</td><td>Product Owner (decide qué entra y en qué orden)</td></tr>
<tr><td><b>Sprint Backlog</b></td><td>Subconjunto del Product Backlog <b>seleccionado por los Developers</b> para el Sprint, más el plan para entregarlo.</td><td><b>Sprint Goal</b>: objetivo que da sentido al Sprint.</td><td>Developers</td></tr>
<tr><td><b>Incremento</b></td><td>Resultado del Sprint: entregable <b>utilizable y potencialmente desplegable</b>.</td><td><b>Definition of Done</b> (DoD): estándar de calidad que debe cumplir.</td><td>Todo el Scrum Team (lo construyen los Developers)</td></tr>
</tbody></table>
<h4>Atributos de un ítem del Product Backlog</h4>
<ul><li>Descripción · Prioridad · Estimación · Valor</li></ul>
<h4>Cómo se forma el Sprint Backlog (en el Sprint Planning)</h4>
<ol class="pl">
<li>El PO presenta los elementos de mayor prioridad y el valor o propósito que se busca.</li>
<li>El Scrum Team define el <b>Sprint Goal</b>.</li>
<li>Los Developers deciden qué elementos pueden comprometerse a completar según su <b>capacidad</b>.</li>
<li>Los Developers los descomponen en <b>tareas técnicas</b>.</li>
</ol>
<div class="key"><b>Sprint Backlog = Sprint Goal + elementos elegidos del Product Backlog + desglose en tareas.</b></div>
<p>El Incremento debe estar <b>terminado</b>, listo para usarse y cumplir la DoD que ha establecido el Scrum Team.</p>`},
  {id:'t3-po', t:'Roles (accountabilities): el Product Owner', h:`
<p>El <b>Scrum Team</b> lo forman tres <em>accountabilities</em> (responsabilidades): <b>Product Owner</b>, <b>Scrum Master</b> y <b>Developers</b>. Los <b>stakeholders</b> quedan <b>fuera</b> del Scrum Team y no son una accountability.</p>
<h4>Product Owner: la voz del cliente y maximizador del valor</h4>
<p>Es la <b>única persona responsable</b> de gestionar el <b>Product Backlog</b> para <b>maximizar el valor del producto</b>. Aun así, crear un Incremento valioso y útil en cada Sprint es responsabilidad de <b>todo el Scrum Team</b>. Actúa como nexo entre la parte estratégica (stakeholders) y la ejecución técnica.</p>
<h4>Funciones</h4>
<ul>
<li><b>Gestión de interesados</b>: traduce las necesidades de clientes, usuarios y negocio en historias de usuario claras.</li>
<li><b>Priorización</b>: decide el orden de ejecución según el valor de negocio (ROI) y la urgencia.</li>
<li><b>Validación</b>: comprueba que los entregables cumplen los <b>criterios de aceptación</b>. No «acepta o rechaza el Incremento»: si el trabajo cumple la DoD, ya es Incremento por definición.</li>
</ul>
<h4>Características del rol</h4>
<ul>
<li>Visión de producto y conocimiento del mercado.</li>
<li><b>Autoridad</b> para tomar decisiones inmediatas sin consultar constantemente a sus superiores.</li>
</ul>
<p><b>Metáfora: el timón del barco.</b> No rema (no programa), no dice cómo remar (no decide la tecnología): decide <b>hacia dónde vamos</b>. Error común: pensar que el PO es un «secretario» que apunta lo que quiere el CEO. El PO tiene <b>poder de veto</b>: si el CEO pide algo absurdo, negocia y prioriza.</p>`},
  {id:'t3-sm', t:'Roles: el Scrum Master, líder servicial', h:`
<p>El <b>Scrum Master</b> es un <b>líder servicial</b> (<em>servant leader</em>) que asegura que el equipo entienda y aplique la teoría, las prácticas y las reglas de Scrum. <b>No es un jefe de proyecto</b> tradicional: <b>no asigna tareas ni gestiona personas</b>.</p>
<h4>Funciones</h4>
<ul>
<li><b>Eliminación de bloqueos</b>: no siempre los elimina en persona, sino que <b>causa su eliminación</b>, moviéndose para que se despejen los obstáculos (burocracia, falta de licencias, conflictos).</li>
<li><b>Facilitador</b>: modera los eventos (Planning, Daily, Retro) y vela por los timeboxes.</li>
<li><b>Coach</b>: entrena al equipo en la autogestión y lo protege de interrupciones externas excesivas.</li>
</ul>
<p>Características: experto en Scrum y en dinámicas de grupo; foco en la mejora continua y en la salud psicológica del equipo.</p>
<h4>A quién sirve</h4>
<table class="stack"><thead><tr><th>Al Product Owner</th><th>A los Developers</th><th>A la organización</th></tr></thead><tbody>
<tr><td>Ayuda a entender («traducir») el Product Backlog; aporta técnicas para crearlo.</td><td>Guía hacia la autogestión; facilita eventos; causa la eliminación de impedimentos; escala asuntos; protege de distracciones externas.</td><td>Guía y entrena en la implantación de Scrum; desarrolla liderazgo y coaching; interfaz con otros equipos.</td></tr>
</tbody></table>
<h4>Metáforas: el casco del barco y el aceite</h4>
<ul>
<li><b>Escudo</b>: protege al equipo de interrupciones. Si el jefe de ventas «quiere esto para ya», el SM responde: «habla con el PO, no molestes a los desarrolladores».</li>
<li><b>Aceite</b>: hace que el engranaje gire suave.</li>
</ul>
<div class="key"><b>Pregunta de examen: ¿el SM asigna las tareas? NUNCA.</b> En Scrum los equipos se autogestionan; el Scrum Master se asegura de que nadie bloquee esa autogestión.</div>`},
  {id:'t3-developers', t:'Roles: Developers y stakeholders', h:`
<h4>Developers: autogestión y creación del Incremento</h4>
<p>Grupo de profesionales de distintas especialidades que realiza el trabajo operativo para entregar un <b>Incremento</b> al final de cada Sprint.</p>
<ul>
<li><b>Autogestionados</b>: nadie, ni siquiera el Scrum Master, les dice cómo convertir el Product Backlog en incrementos. Ellos deciden el <b>«cómo» técnico</b>.</li>
<li><b>Transfuncionales</b> (<em>cross-functional</em>): como equipo tienen todas las habilidades necesarias (análisis, diseño, programación, pruebas, documentación) sin depender de otros departamentos.</li>
<li><b>Sin subequipos ni jerarquías</b>: cada uno puede tener su especialidad (analista, tester, seguridad, arquitecto), pero todos son «Developers» y la responsabilidad del éxito o fracaso es compartida.</li>
<li><b>Tamaño</b>: lo bastante pequeño para ser ágil y lo bastante grande para completar el trabajo. La Scrum Guide 2020 recomienda un Scrum Team de <b>10 personas o menos</b> (incluidos PO y SM); la horquilla «3 a 9 Developers» es de versiones anteriores.</li>
</ul>
<p>Supone un <b>cambio radical</b> frente a la organización clásica por silos (Desarrollo, QA, Seguridad, SRE, IT Infra, RR. HH.): se pasa a equipos completos, cada uno dedicado a su producto.</p>
<h4>Stakeholders: fuera del Scrum Team</h4>
<p>Todas las personas o entidades con <b>interés legítimo</b> en el proyecto que <b>no forman parte</b> del Scrum Team; pueden ser internos o externos.</p>
<ul>
<li>Articulan las necesidades y expectativas de alto nivel al PO.</li>
<li><b>No intervienen en el trabajo diario</b> del equipo.</li>
<li>Evalúan los incrementos y dan feedback.</li>
<li>La comunicación fluye principalmente a través del <b>PO</b>, aunque no es el único canal: en la <b>Sprint Review</b> interactúan con todo el Scrum Team.</li>
</ul>
<div class="key"><b>Involucrado ≠ comprometido.</b> El Scrum Team está comprometido (si el proyecto falla, responde todo el equipo). Los stakeholders están involucrados: les afecta el resultado, pero no construyen el producto ni responden de él. Un stakeholder <b>no puede pedir cambios a un desarrollador</b>: Stakeholder → Product Owner, que evalúa si entra en el siguiente Sprint.</div>`},
  {id:'t3-inicio', t:'Inicio del proyecto: visión, Product Vision Board y equipo', h:`
<p>Antes del primer Sprint hay que tener un proyecto y hacer unos <b>preparativos</b>. El bloque de <b>Inicio y Configuración</b> se desglosa en seis pasos:</p>
<ol class="pl">
<li>Crear la <b>Visión del Proyecto</b> e identificar al <b>Product Owner</b>.</li>
<li>Identificar al <b>Scrum Master</b> y a los <b>stakeholders</b>.</li>
<li>Formar el <b>Equipo Scrum</b>.</li>
<li>Desarrollar las <b>Épicas</b> (grandes necesidades).</li>
<li>Crear el <b>Product Backlog priorizado</b>.</li>
<li>Realizar la <b>Planificación del Lanzamiento</b> (<em>Release Planning</em>).</li>
</ol>
<h4>1. Crear la visión del proyecto</h4>
<p>Todo proyecto nace de una <b>idea</b> que responde a problemas o necesidades de la empresa o la sociedad. El objetivo es establecer la <b>justificación de negocio</b> y el alineamiento estratégico.</p>
<ul>
<li><b>Proceso</b>: recoger requisitos de negocio, alinear a los stakeholders y validar la viabilidad técnica y comercial.</li>
<li><b>Herramientas</b>: <em>Business Case</em> o <b>Product Vision Board</b>.</li>
<li><b>Resultados</b>: Product Owner identificado y <b>Declaración de la Visión del Proyecto</b> (documento conciso con la esencia, objetivos y valor del producto).</li>
</ul>
<h4>Product Vision Board (Roman Pichler)</h4>
<p>Artefacto visual <b>no oficial de Scrum</b> para capturar y refinar la visión y la estrategia de mercado. Campos: <b>Visión</b> (el porqué), <b>Grupo objetivo</b>, <b>Necesidades</b>, <b>Producto</b> (3-5 características diferenciales), <b>Objetivos de negocio</b>, <b>Competidores</b>, <b>Flujos de ingresos</b>, <b>Elementos de coste</b> (CAPEX y OPEX) y <b>Canales</b>. Ventajas: simplicidad (visión compartida de un vistazo), validación de asunciones y alineación antes de escribir el backlog. Es el resultado directo de la reunión de visión y la base de las épicas.</p>
<h4>2. Identificar al Scrum Master y a los stakeholders</h4>
<ul>
<li><b>Scrum Master</b>: criterios de idoneidad (dominio de Scrum, mediación y liderazgo). Herramientas: análisis de complejidad del proyecto, evaluación de experiencia y certificaciones, reuniones con PO y Dirección. Salidas: SM identificado y acuerdo formal de rol y dedicación.</li>
<li><b>Stakeholders</b>: se identifican por su <b>interés, poder e impacto</b>; tienen distintos niveles de influencia. Interacción continua PO-SM para identificarlos.</li>
</ul>
<h4>3. Formar el Equipo Scrum</h4>
<p>Equipo <b>cross-functional</b> (Seguridad, Desarrollo, QA…) que posee colectivamente todas las habilidades. Criterios: dominio técnico, capacidad de autogestión y habilidades colaborativas. Responsabilidad compartida. Salidas: <b>equipo identificado</b> y <b>backlog de habilidades</b> (capacidades y necesidades de formación). Herramienta complementaria: la <b>matriz de conocimiento</b> (no es artefacto oficial), que muestra el nivel de cada miembro en cada tecnología o aplicación y ayuda a detectar oportunidades de formación.</p>`},
  {id:'t3-epicas', t:'Épicas, backlog priorizado, DoD y Release Planning', h:`
<h4>4. Desarrollo de épicas</h4>
<p>Las <b>épicas</b> son grandes funcionalidades que <b>no pueden completarse en un solo Sprint</b>; actúan como <b>contenedores lógicos</b> de historias de usuario relacionadas. Jerarquía: <b>Épica → Historia de usuario → Tarea → Subtarea</b>.</p>
<ul>
<li><b>Abstracción</b>: se centran en valor de negocio de alto nivel, no en detalles técnicos. Se define el <b>qué</b> y se ignora el <b>cómo</b>.</li>
<li><b>Granularidad</b>: son grandes y se desglosan después, en la fase de planificación.</li>
<li><b>Fuentes</b>: Business Case, Product Vision Board y necesidades de los stakeholders (mercado, regulación…).</li>
<li>El <b>PO lidera</b> con los stakeholders (consensúa con ellos las condiciones de éxito de alto nivel); el <b>SM facilita</b>.</li>
<li><b>Salidas</b>: épicas identificadas e integradas en el backlog, y <b>personas</b> definidas (tipos de usuario que dan contexto a las épicas).</li>
</ul>
<h4>5. Crear el Product Backlog priorizado</h4>
<p>Lista ordenada de requisitos (épicas) que será la <b>fuente única de trabajo</b> del equipo. Es dinámica: evoluciona con el aprendizaje y el feedback.</p>
<ul>
<li><b>Criterios de priorización</b>: valor de negocio, riesgo (lo incierto, al principio) y dependencias.</li>
<li><b>Técnicas</b>: grooming inicial, valoración del valor de negocio y <b>MoSCoW</b>.</li>
<li><b>Salidas</b>: Backlog priorizado y <b>criterios de aceptación a nivel de épica</b>.</li>
<li>Permite centrarse en el 20 % de funcionalidades que dan el 80 % del valor (Pareto). El PO es el responsable final de su orden y claridad.</li>
</ul>
<h4>Definition of Done (DoD)</h4>
<p>Estándar de calidad que debe cumplir todo entregable para considerarse <b>«Terminado»</b>. Aporta <b>transparencia</b> (acuerdo común), <b>calidad</b> (incremento estable y entregable) y <b>consistencia</b> (mismo criterio en cada Sprint). Checklist típico: código revisado, sin errores y compilado; pruebas unitarias, de integración y de seguridad superadas; documentación actualizada; estándares comunes de calidad cumplidos. Los <b>criterios de aceptación</b> de cada historia son un requisito aparte. Si no se cumple la DoD, <b>no hay release</b>.</p>
<h4>6. Release Planning (planificación del lanzamiento)</h4>
<p>Establece un <b>cronograma tentativo</b> de entregas: qué funcionalidades salen y cuándo, alineando expectativas de stakeholders con la capacidad real del equipo.</p>
<ul>
<li><b>Componentes</b>: cronograma de lanzamiento (fechas hito), <b>duración del Sprint</b> (1 a 4 semanas) y frecuencia de lanzamiento (cada Sprint o tras varios).</li>
<li><b>Técnicas</b>: sesiones de planificación del PO con equipo y stakeholders; <b>velocidad estimada</b>.</li>
<li><b>Salidas</b>: cronograma de lanzamiento, duración del Sprint (cadencia) y público objetivo de cada versión.</li>
<li>Debe ser flexible para adaptarse, pero sólida para dar previsibilidad al negocio.</li>
</ul>
<div class="key">La <b>velocidad</b> sirve para planificar dentro del equipo. <b>No</b> sirve para comparar equipos ni para evaluar personas: cada equipo estima con su propia escala.</div>`},
  {id:'t3-historias', t:'Historias de usuario, criterios de aceptación, INVEST y DoR', h:`
<p>En la planificación se pasa <b>del «qué» al «cómo»</b>: se toman las épicas y, junto al equipo, se reduce su abstracción hasta convertirlas en unidades ejecutables (historias y tareas).</p>
<h4>Historia de usuario</h4>
<p>Descripción breve y sencilla de una funcionalidad, contada desde la perspectiva de quien la necesita. Formato:</p>
<ul>
<li><b>Descripción</b>: característica funcional breve (con ID, valor de negocio y esfuerzo).</li>
<li><b>Como</b> [rol]: ¿quién lo necesita?</li>
<li><b>Quiero</b> [acción]: ¿qué quiere hacer?</li>
<li><b>Para</b> [beneficio]: ¿por qué le sirve?, ¿cuál es el valor real?</li>
</ul>
<p>Ejemplo: <em>Registro de usuario. Como usuario no registrado, quiero crear una cuenta, para utilizar la aplicación con mis datos.</em></p>
<h4>Regla de las 3C</h4>
<ul>
<li><b>Card</b> (tarjeta): información breve, un recordatorio del requisito.</li>
<li><b>Conversation</b> (conversación): los detalles se descubren hablando PO y Developers, no solo leyendo.</li>
<li><b>Confirmation</b> (confirmación): criterios de aceptación para acordar cuándo está terminada.</li>
</ul>
<h4>Criterios de aceptación</h4>
<p>Condiciones que debe cumplir una historia para que el <b>PO la dé por válida</b>. Definen el alcance (qué entra y qué no), evitan ambigüedad y son la base del testing (QA). Estructura <b>Gherkin</b>: <b>Dado</b> (contexto: dónde estoy) / <b>Cuando</b> (acción o evento: qué hago) / <b>Entonces</b> (resultado observable: qué pasa). Es una técnica habitual, no la única (también listas de comprobación, ejemplos o reglas de negocio).</p>
<h4>Criterio INVEST</h4>
<table class="stack"><thead><tr><th>Letra</th><th>Criterio</th><th>Significado</th></tr></thead><tbody>
<tr><td>I</td><td>Independiente</td><td>Se puede desarrollar sin esperar a otras; si hay dependencias, hay que romperlas.</td></tr>
<tr><td>N</td><td>Negociable</td><td>No es un contrato cerrado: es una invitación a conversar; el «cómo» se decide juntos.</td></tr>
<tr><td>V</td><td>Valiosa</td><td>Aporta valor al usuario o al negocio; una tarea técnica («crear tabla») se reescribe enfocada al beneficio.</td></tr>
<tr><td>E</td><td>Estimable</td><td>Hay información suficiente para darle puntos; si no, falta conocimiento (<b>spike</b>) o es demasiado grande.</td></tr>
<tr><td>S</td><td>Pequeña (Small)</td><td>Cabe cómodamente en un Sprint (idealmente &lt; 20-25 % del Sprint); si es grande, es una épica.</td></tr>
<tr><td>T</td><td>Testeable</td><td>Criterios de aceptación claros y binarios (pasa / no pasa). Si no sabes probarla, no está lista.</td></tr>
</tbody></table>
<h4>Definition of Ready (DoR)</h4>
<p>Acuerdo <b>opcional</b> entre PO y equipo (no está en la Scrum Guide) que ayuda a valorar cuándo una historia está <b>lista para entrar en un Sprint</b>. Evita bloqueos, reduce incertidumbre y protege el compromiso. Checklist común: cumple INVEST; criterios de aceptación definidos y testeables; estimada; dependencias identificadas; visto bueno del equipo. Debe aplicarse con flexibilidad: una DoR rígida se convierte en una <b>puerta burocrática</b> que genera colas.</p>
<p>En <b>Jira</b> la plantilla de historia recoge Como/Quiero/Para, escenarios Dado/Cuando/Entonces y el checklist de DoR.</p>`},
  {id:'t3-estimacion', t:'Estimación: puntos de historia, Planning Poker, tareas y valor/esfuerzo', h:`
<p>La <b>estimación</b> mide el esfuerzo previsto de una historia teniendo en cuenta <b>complejidad, esfuerzo e incertidumbre</b>. La técnica más habitual son los <b>puntos de historia</b> (puntos de esfuerzo), aunque la Guía Scrum no los impone. Miden <b>esfuerzo relativo</b>, no horas.</p>
<h4>Puntos de historia</h4>
<ul>
<li><b>Comparabilidad</b>: comparar esfuerzo relativo entre historias es más consistente que estimar tiempo (aunque no es una medida objetiva).</li>
<li><b>Ritmo real</b>: permite medir la velocidad sin la presión del reloj.</li>
<li><b>Menor sesgo</b>: reduce el optimismo típico de estimar en horas.</li>
<li><b>Reglas</b>: estima <b>quien ejecuta (los Developers), nunca el PO</b>; requiere consenso y entendimiento común; escala <b>Fibonacci</b> (1, 2, 3, 5, 8…): a mayor tamaño, mayor incertidumbre.</li>
<li><b>Beneficios</b>: estimaciones ágiles, rápidas y baratas; la discusión técnica destapa riesgos ocultos.</li>
</ul>
<p>Ejemplo de clase: dificultad de conducir vehículos tomando como referencia <b>coche = 5 puntos</b> (patinete, bici, moto, camión, tren, avión, transbordador…).</p>
<h4>Planning Poker</h4>
<ul>
<li>Estimación <b>por consenso</b> con escalas: Fibonacci (0, 1, 2, 3, 5, 8, 13, 21…) o tallas de camiseta (XS, S, M, L, XL).</li>
<li>No tiene unidades; el objetivo no es «dar un valor» exacto.</li>
<li>Se explica la historia y <b>votan todos a la vez excepto el moderador</b> (Scrum Master).</li>
<li>Los votos <b>extremos</b> deben explicarse y se repite la votación hasta el consenso.</li>
<li><b>Evita el poder de alguien influyente</b> (anclaje).</li>
</ul>
<h4>Comprometer historias</h4>
<p>El equipo elabora un <b>pronóstico</b> de las historias que espera completar, comprometiéndose con el <b>Sprint Goal</b> y no con una lista cerrada. Se decide con la <b>prioridad</b> (PO), la <b>velocidad</b> (puntos terminados en Sprints anteriores) y la <b>capacidad</b> (festivos, vacaciones, disponibilidad). Resultado: las historias pasan del Product Backlog al Sprint Backlog y se define el Sprint Goal.</p>
<h4>Identificación de tareas</h4>
<p>La <b>tarea</b> es la unidad mínima de trabajo para cumplir una historia: la historia describe el <b>QUÉ</b> y la tarea el <b>CÓMO</b>. Se redactan en términos técnicos («Configurar API», «Diseñar esquema SQL»), las <b>identifica y asigna el propio equipo</b> y deben poder completarse en pocas horas o un día. En <b>Jira</b>: <em>Story</em> (valor visible para el usuario), <em>Task</em> (trabajo técnico interno, también Bug, Activity…) y <em>Sub-task</em> (paso a paso, p. ej. frontend y backend de una historia).</p>
<h4>Valor de negocio frente a esfuerzo</h4>
<table class="stack"><thead><tr><th></th><th>Valor de negocio</th><th>Esfuerzo (coste)</th></tr></thead><tbody>
<tr><td>¿Quién?</td><td>Solo el <b>Product Owner</b> (con ayuda de stakeholders)</td><td>Solo los <b>Developers</b></td></tr>
<tr><td>¿Qué mide?</td><td>Dinero generado, ahorro de costes, satisfacción del cliente, reducción de riesgo legal</td><td>Complejidad, riesgo, incertidumbre y volumen</td></tr>
<tr><td>Unidad</td><td>Sin escala estándar: dinero, ranking o escala relativa simple</td><td>Puntos de historia (Fibonacci)</td></tr>
</tbody></table>
<div class="key"><b>Prioridad = Valor de negocio / Esfuerzo.</b> El <b>ROI</b> de un conjunto de historias se aproxima como Σ valor de negocio / Σ puntos de historia.</div>`},
  {id:'t3-sprint', t:'Eventos de Scrum: el Sprint y la gestión de cambios', h:`
<p>El <b>Sprint</b> es el <b>contenedor</b> de todos los eventos: un bloque de tiempo fijo de <b>un mes o menos</b> donde ocurre todo el trabajo necesario para crear el Incremento. Eventos en orden cronológico:</p>
<ol class="pl">
<li><b>Sprint Planning</b> (al inicio)</li>
<li><b>Daily Scrum</b> (cada día)</li>
<li><b>Refinamiento del Backlog</b> (actividad constante; no es un evento formal de la Guía)</li>
<li><b>Sprint Review</b> (al final)</li>
<li><b>Sprint Retrospective</b> (al cierre)</li>
</ol>
<h4>Características del Sprint</h4>
<ul>
<li><b>Timebox inmutable</b>: una vez decidida la duración no se cambia; la fecha de fin es fija. Da consistencia, foco y ritmo sostenible.</li>
<li><b>Ejecución multidisciplinar</b>: no hay fases separadas; análisis, diseño, codificación y test ocurren dentro del mismo Sprint.</li>
<li><b>Protección del objetivo</b>: no se permiten cambios que pongan en riesgo el <b>Sprint Goal</b>. El alcance se puede renegociar con el PO, pero el objetivo se mantiene.</li>
<li><b>Resultado</b>: un Incremento «Terminado». Sin incremento usable, el Sprint no ha tenido éxito.</li>
</ul>
<h4>Gestión de cambios y anomalías</h4>
<p><b>Normas</b>: la <b>calidad es fija</b> (DoD), el <b>tiempo es fijo</b> (timebox); lo único flexible es el <b>alcance</b>. Nadie, ni el CEO, añade tareas directamente al equipo: <b>todo pasa por el PO</b>.</p>
<table class="stack"><thead><tr><th>Escenario</th><th>Qué se hace</th></tr></thead><tbody>
<tr><td><b>A. «No llegamos a tiempo»</b></td><td>El equipo avisa al PO cuanto antes y se negocia quitar las historias de menor prioridad (<b>scope trimming</b>). Nunca se baja la calidad ni se alarga el Sprint.</td></tr>
<tr><td><b>B. Urgencia externa (interferencia)</b></td><td>El <b>SM protege</b> e intenta posponerla al siguiente Sprint. Si es crítica (bug bloqueante en producción), el <b>PO decide qué sacar</b> del Sprint Backlog para hacerle hueco (no tiene por qué ser una historia «del mismo tamaño»).</td></tr>
<tr><td><b>C. Cancelación del Sprint («botón rojo»)</b></td><td><b>Solo el Product Owner</b> puede cancelarlo, cuando el Sprint Goal ha quedado <b>obsoleto</b> (cambio drástico de estrategia o de ley). Es traumático y muy poco frecuente.</td></tr>
</tbody></table>`},
  {id:'t3-planning', t:'Sprint Planning: 3 preguntas, capacidad y priorización (MoSCoW, valor/riesgo)', h:`
<p><b>Objetivo</b>: definir el trabajo del Sprint y fomentar la colaboración hacia un objetivo común. <b>Timebox</b>: máximo <b>2 horas por semana</b> de Sprint. <b>Asistentes</b>: todo el Scrum Team (PO + Developers + SM).</p>
<h4>Las tres preguntas</h4>
<ol class="pl">
<li><b>¿POR QUÉ es valioso este Sprint?</b> El PO propone cómo aumentar el valor del producto y se define el <b>Sprint Goal</b>.</li>
<li><b>¿QUÉ se puede terminar?</b> Los Developers seleccionan ítems según su <b>capacidad</b>. El PO marca la prioridad, pero <b>solo los Developers deciden cuánto trabajo entra</b>.</li>
<li><b>¿CÓMO se hará el trabajo?</b> Plan técnico: desglose de historias en <b>tareas</b>.</li>
</ol>
<p>La creación, discusión y estimación profunda de las historias <b>no</b> se hace aquí, sino antes, en el <b>refinamiento del backlog</b>.</p>
<div class="key"><b>Output del Sprint Planning: Sprint Backlog = Sprint Goal + ítems seleccionados + plan de tareas.</b></div>
<h4>Cálculo de la capacidad</h4>
<ul>
<li>Horas de trabajo efectivo disponibles: personal a tiempo completo (FTE, 40 h/semana) + outsourcing.</li>
<li>Se descuentan vacaciones, festivos y bajas.</li>
<li>Se descuenta el tiempo de reuniones (Daily 15 min/día, refinamiento, Planning, Review, Retro).</li>
<li>Heurística habitual: aplicar un <b>80 %</b> a la cifra resultante, ajustado según el histórico del equipo.</li>
</ul>
<p>En la dinámica de clase se simplifica a «1 punto = 2 horas», pero en la práctica el punto mide <b>esfuerzo relativo</b>, no horas.</p>
<h4>Negociación del alcance</h4>
<p>Con la capacidad (velocidad histórica) y las historias ya estimadas, PO y Developers negocian qué entra. Herramientas (complementarias, no de la Scrum Guide):</p>
<h4>Método MoSCoW</h4>
<ul>
<li><b>M – Must have</b> (debe tener): no negociable; si no se completa, el Sprint se considera fallido y el producto no se puede lanzar.</li>
<li><b>S – Should have</b> (debería tener): importante y de alto valor, pero puede posponerse o resolverse con un <em>workaround</em>.</li>
<li><b>C – Could have</b> (podría tener): deseable, de menor impacto; solo si sobra capacidad.</li>
<li><b>W – Won’t have</b> (no tendrá por ahora): se acuerda explícitamente no hacerlo en este ciclo; evita el <b>scope creep</b>.</li>
</ul>
<h4>Matriz de valor y riesgo</h4>
<table class="stack"><thead><tr><th>Cuadrante</th><th>Acción</th><th>Objetivo</th></tr></thead><tbody>
<tr><td><b>Alto valor / alto riesgo</b></td><td>¡Hacer primero!</td><td>«Fallar rápido»: si hay un bloqueo insalvable, saberlo la primera semana</td></tr>
<tr><td><b>Alto valor / bajo riesgo</b></td><td><em>Quick wins</em></td><td>Generar confianza rápida en el cliente y asegurar entregables</td></tr>
<tr><td><b>Bajo valor / bajo riesgo</b></td><td>Relleno</td><td>Solo en tiempos muertos o esperas</td></tr>
<tr><td><b>Bajo valor / alto riesgo</b></td><td>Evitar</td><td>«Pozos de dinero»: descartar o renegociar</td></tr>
</tbody></table>`},
  {id:'t3-daily', t:'Daily Scrum y visualización: tablero, Burndown y Burnup', h:`
<p><b>Objetivo</b>: inspeccionar el progreso hacia el <b>Sprint Goal</b> y adaptar el plan para las <b>próximas 24 horas</b>.</p>
<h4>Logística (innegociable)</h4>
<ul>
<li><b>Timebox</b>: máximo <b>15 minutos</b>.</li>
<li><b>Consistencia</b>: todos los días a la misma hora y en el mismo lugar (reduce complejidad).</li>
<li><b>Participantes</b>: solo obligatoria para los <b>Developers</b>; SM y PO son opcionales (participan si trabajan en ítems del Sprint).</li>
<li><b>No es un reporte al Scrum Master</b>: es una charla entre pares. Pregunta clave: <em>¿vamos a conseguir el Sprint Goal?</em></li>
</ul>
<h4>Las 3 preguntas clásicas</h4>
<ol class="pl">
<li>¿Qué hice ayer que ayudó al Sprint Goal?</li>
<li>¿Qué haré hoy para acercarnos al Sprint Goal?</li>
<li>¿Veo algún impedimento que me bloquee a mí o al equipo?</li>
</ol>
<p><b>Resultado</b>: plan del día claro e impedimentos identificados, que el SM ayudará a eliminar <b>después</b> de la reunión.</p>
<h4>Visualización</h4>
<p>El <b>tablero de tareas</b> (Story · To Do · In Process · To Verify · Done) muestra el estado actual del Sprint.</p>
<table class="stack"><thead><tr><th></th><th>Burndown Chart («la cuenta atrás»)</th><th>Burnup Chart («el acumulador»)</th></tr></thead><tbody>
<tr><td>¿Qué mide?</td><td>Trabajo <b>restante</b> (eje Y) a lo largo del tiempo (eje X)</td><td>Trabajo <b>completado</b> frente al <b>alcance total</b></td></tr>
<tr><td>Objetivo</td><td>Que la línea baje hasta <b>cero</b> al final del Sprint</td><td>Ver cuánto hemos avanzado respecto a la meta</td></tr>
<tr><td>Lectura</td><td>Por <b>encima</b> de la diagonal ideal: <b>retraso</b> (peligro). Por <b>debajo</b>: <b>adelanto</b> (posible sobreestimación)</td><td>Si la línea de alcance total sube de golpe, evidencia <b>scope creep</b></td></tr>
<tr><td>Uso</td><td><b>Táctico</b>, para los Developers en la Daily</td><td><b>Estratégico</b>, para negociar con PO y stakeholders</td></tr>
</tbody></table>`},
  {id:'t3-review-retro', t:'Refinamiento, Sprint Review, Retrospective e Incremento', h:`
<h4>Refinamiento del backlog (grooming)</h4>
<p>Actividad <b>colaborativa y continua</b> a lo largo del Sprint (no un evento formal fijado «a mitad») para que el backlog esté limpio, ordenado y comprendido antes del siguiente Planning. Acciones: <b>desglosar</b> épicas en historias, <b>eliminar</b> lo que no aporta, <b>estimar</b> nuevos ítems y <b>clarificar</b> criterios de aceptación. Objetivo: que los ítems de los próximos Sprints cumplan la <b>DoR</b> y lograr un Planning ágil y sin sorpresas.</p>
<h4>Sprint Review</h4>
<ul>
<li><b>Objetivo</b>: validar el incremento con los <b>stakeholders</b> y ajustar el rumbo.</li>
<li><b>Timebox</b>: máximo <b>1 hora por semana</b> de Sprint.</li>
<li><b>Qué se presenta</b>: solo el Incremento <b>«Terminado»</b> (lo que cumple la DoD). Lo incompleto puede comentarse, pero nunca se hace pasar por terminado.</li>
<li><b>Participantes</b>: Scrum Team completo + stakeholders clave (clientes, usuarios, directivos).</li>
<li><b>Dinámica</b>: sesión de trabajo colaborativa, <b>no solo una demo</b> ni un monólogo; se recoge feedback y se discuten oportunidades o cambios de contexto.</li>
<li><b>Salida</b>: <b>Product Backlog actualizado y repriorizado</b> y probables objetivos del siguiente Sprint.</li>
</ul>
<h4>Sprint Retrospective</h4>
<ul>
<li><b>Objetivo</b>: inspeccionar <b>cómo trabaja el equipo</b> (personas, relaciones, procesos) para ser más efectivo: la <b>mejora continua</b>.</li>
<li><b>Timebox</b>: máximo <b>3 horas</b> para un Sprint de un mes (menos en Sprints más cortos). Se celebra <b>después de la Review y antes del siguiente Planning</b>.</li>
<li><b>Espacio seguro</b>: «lo que pasa en la Retro se queda en la Retro»; no se buscan culpables sino <b>causas raíz</b>; el foco es el <b>PROCESO</b>, no el producto técnico.</li>
<li><b>Dinámica típica Start-Stop-Continue</b>: qué empezar a hacer, qué dejar de hacer y qué seguir haciendo.</li>
<li><b>Resultado</b>: <b>plan de acción</b> con mejoras priorizadas (con responsable y fecha para las principales). «Un riesgo sin acción no es una mejora, es una queja.»</li>
<li>Estas estructuras evitan que hable siempre el <b>HIPPO</b> (<em>Highest Paid Person’s Opinion</em>) o el líder dominante.</li>
</ul>
<p><b>Pre-mortem vs. post-mortem</b>: mirar hacia delante («¿qué puede salir mal en vuestro TFG?») es un <b>pre-mortem</b>; la Retro usa la misma estructura sobre el Sprint que acaba de terminar; el <b>post-mortem</b> se hace al terminar el proyecto.</p>
<h4>Incremento: valor tangible y acumulativo</h4>
<p>Suma de los ítems completados en el Sprint actual + el valor de todos los incrementos anteriores. Cuatro características no negociables:</p>
<ul>
<li><b>Integrado</b>: funciona con lo desarrollado previamente sin romper nada.</li>
<li><b>Terminado (Done)</b>: cumple la DoD; si no, no es incremento.</li>
<li><b>Potencialmente desplegable</b>: técnicamente listo para producción, aunque negocio decida esperar.</li>
<li><b>Usable</b>: inspeccionable y funcional (incluye pruebas y documentación).</li>
</ul>
<div class="key">El Incremento es el <b>único medidor real de progreso</b>. «Casi terminado» = «No terminado» (0 % de valor entregado).</div>`}
 ],
 extra:{
  't3-intro':[
   {k:'slide',img:'t3_p15',cap:'Relevos frente a melé: en Waterfall cada especialista pasa el testigo; en Scrum el equipo avanza junto con el balón.'},
   {k:'compare',cols:[['Metodología','Conjunto de prácticas y pasos <b>prescriptivo</b> pensado para un contexto concreto. Ejemplo: el <em>manual de montaje de un mueble</em>.'],['Marco de trabajo (Scrum)','Estructura de <b>reglas y límites flexibles</b> que deja margen para decidir cómo aplicarlas. Ejemplo: el <em>ajedrez</em>, que fija las normas pero no cómo jugar cada partida.']]},
   {k:'timeline',items:[['1986','Takeuchi y Nonaka','«The New New Product Development Game» (Harvard Business Review): método holístico o «Rugby».'],['1995','Schwaber y Sutherland','Formalizan Scrum como marco para software en la conferencia OOPSLA.'],['2010','Primera Guía Scrum','Publicada por Schwaber y Sutherland.'],['2020','Scrum Guide 2020','Versión vigente: accountabilities, Product Goal, compromisos de los artefactos.'],['2025','18.º State of Agile','84 % usa o planea usar IA; 74 % trabaja con modelos híbridos o propios.']]},
   {k:'quiz',q:'¿Por qué se dice que Scrum es un marco de trabajo y no una metodología?',o:['Porque prescribe paso a paso cada práctica para un contexto concreto','Porque fija reglas y límites, pero deja margen para decidir cómo aplicarlos','Porque solo sirve para proyectos de software','Porque no tiene reglas, solo recomendaciones opcionales'],a:1,e:'Como el ajedrez: hay reglas, pero no se impone cómo jugar cada partida. Una metodología sería más prescriptiva, como un manual de montaje.'}
  ],
  't3-cynefin':[
   {k:'slide',img:'t3_p5',cap:'Marco Cynefin (Dave Snowden, 1999): dominios claro, complicado, complejo y caótico, con el desorden en el centro.'},
   {k:'cards',items:[['🍳','Claro','Causa-efecto evidente. Percibir → Categorizar → Responder. <em>Best practice</em>. Ej.: receta de cocina.'],['🔧','Complicado','Hace falta un experto. Percibir → Analizar → Responder. <em>Good practice</em>. Ej.: motor de coche, puente.'],['🧪','Complejo','Impredecible; la solución emerge. Probar → Percibir → Responder. <b>Aquí vive Scrum</b>.'],['🔥','Caótico','Crisis sin causa-efecto visible. Actuar → Percibir → Responder. Primero estabilizar.'],['❓','Desorden','No sabemos en qué dominio estamos. Es el centro del marco.']]},
   {k:'trampa',h:'El dominio «Claro» se llamaba <b>«Simple»</b> hasta 2014 (y antes también «Obvio»). Y no lo determina la tarea aislada sino el <b>contexto</b>: entrenar una red neuronal nueva o lanzar una startup son complejos; procesar nóminas con reglas conocidas es claro.'},
   {k:'quiz',q:'Un ataque de ransomware está cifrando los servidores en este momento. ¿En qué dominio de Cynefin estamos y cómo se actúa?',o:['Complicado: analizar con expertos antes de hacer nada','Complejo: probar pequeños experimentos y esperar feedback','Caótico: actuar primero para estabilizar, luego percibir y responder','Claro: aplicar la mejor práctica documentada'],a:2,e:'Crisis urgente sin relación causa-efecto visible: dominio caótico. Primero se actúa para estabilizar y después se analiza para que no se repita.'}
  ],
  't3-principios':[
   {k:'slide',img:'t3_p20',cap:'Control empírico: transparencia, inspección y adaptación sostienen las decisiones basadas en la observación.'},
   {k:'cards',items:[['🔍','Control empírico','Decidir observando la realidad: transparencia, inspección y adaptación.'],['🧭','Auto-organización','El equipo decide el «cómo»; liderazgo servicial; responsabilidad compartida.'],['🤝','Colaboración','Trabajar juntos sobre el mismo ítem (no solo cooperar y «pegar» partes).'],['💎','Priorización por valor','El PO ordena por valor, riesgo y dependencias (Pareto 80/20).'],['⏱️','Time-boxing','El tiempo es fijo; si no da tiempo, se reduce el alcance.'],['🔁','Desarrollo iterativo','Pequeños ciclos completos; elaboración progresiva; MVP temprano.']]},
   {k:'compare',cols:[['Cooperación','«Yo hago mi parte, tú la tuya y luego lo pegamos». Trabajo en paralelo que se ensambla al final.'],['Colaboración','Trabajamos <b>juntos sobre el mismo ítem</b> para crear algo nuevo: awareness, articulación continua y apropiación («es nuestro»).']]},
   {k:'trampa',h:'Los <b>6 principios</b> son de la guía <b>SBOK</b> (SCRUMstudy), no de la Scrum Guide. No los confundas con los <b>3 pilares</b> empíricos (transparencia, inspección, adaptación) ni con los <b>5 valores</b>. Y para la Retro el PDF da dos cifras: «45-60 min por semana» como aproximación y <b>máximo 3 h para un Sprint de un mes</b> según la Guía; en examen, la del máximo de la Guía.'},
   {k:'quiz',q:'Según el time-boxing, si a mitad del Sprint vemos que no da tiempo a todo lo previsto, ¿qué se ajusta?',o:['La fecha de fin del Sprint','El nivel de calidad exigido','El alcance del trabajo','El número de Daily Scrums'],a:2,e:'El tiempo es una restricción fija y la calidad (DoD) también: lo único flexible es el alcance, que se renegocia con el PO.'}
  ],
  't3-valores':[
   {k:'slide',img:'t3_p35',cap:'Los cinco valores esconden la palabra SCRUM: ReSpeto, FoCo, CoRaje, AperTUra y CoMpromiso.'},
   {k:'mnemo',w:[['S','Respeto (ReSpeto)','Personas capaces e independientes; escuchar sin interrumpir; puntualidad.'],['C','Foco (FoCo)','Una cosa a la vez, bien hecha; el Sprint Goal guía.'],['R','Coraje (CoRaje)','Decir «no sé», decir no a trabajo extra, escalar impedimentos incómodos.'],['U','Apertura (AperTUra)','Transparencia en progreso, problemas y riesgos; Burndown visible.'],['M','Compromiso (CoMpromiso)','Con los objetivos del equipo, la DoD y la mejora continua.']]},
   {k:'flip',items:[['«Decir NO a trabajo adicional cuando el Sprint está lleno»','<b>Coraje</b>'],['«Burndown Chart visible para todos»','<b>Apertura</b>'],['«No empezar nuevas tareas si hay otras En Progreso»','<b>Foco</b>'],['«No imponer soluciones técnicas sin consenso»','<b>Respeto</b>'],['«Cumplir la DoD aunque requiera más esfuerzo»','<b>Compromiso</b>']]},
   {k:'trampa',h:'<b>Compromiso ≠ promesa rígida</b>: es compromiso del <b>equipo</b> con el Sprint Goal, la calidad y la mejora, no una promesa personal de entregar cada historia. Y valores que <b>no</b> son de Scrum: cohesión, disciplina, transparencia (esta es un <b>pilar</b>), excelencia…'}
  ],
  't3-artefactos':[
   {k:'slide',img:'t3_p144',cap:'Resumen de la estructura: Scrum Team (PO, SM, Developers), backlogs e incremento, y la calidad marcada por DoD y DoR.'},
   {k:'compare',cols:[['Product Backlog','Lista ordenada y emergente de todo lo que necesita el producto. Responsable: <b>PO</b>. Compromiso: <b>Product Goal</b>.'],['Sprint Backlog','Ítems elegidos por los <b>Developers</b> + plan de tareas. Compromiso: <b>Sprint Goal</b>.'],['Incremento','Entregable usable y potencialmente desplegable. Compromiso: <b>Definition of Done</b>.']]},
   {k:'flip',items:[['Compromiso del <b>Product Backlog</b>','<b>Product Goal</b> (objetivo de producto)'],['Compromiso del <b>Sprint Backlog</b>','<b>Sprint Goal</b> (objetivo del Sprint)'],['Compromiso del <b>Incremento</b>','<b>Definition of Done</b>'],['Atributos de un ítem del Product Backlog','Descripción, prioridad, estimación y valor']]},
   {k:'quiz',q:'¿Quién selecciona los elementos del Product Backlog que forman el Sprint Backlog?',o:['El Product Owner, porque es dueño del backlog','Los Developers, según su capacidad','El Scrum Master, como facilitador','Los stakeholders en la Sprint Review'],a:1,e:'El PO presenta lo prioritario, pero son los Developers quienes deciden cuánto trabajo pueden comprometer según su capacidad.'}
  ],
  't3-po':[
   {k:'slide',img:'t3_p47',cap:'Accountabilities del Scrum Team (Product Owner, Scrum Master y Developers) frente a los stakeholders, que quedan fuera.'},
   {k:'slide',img:'t3_p50',cap:'El PO en el centro: decide qué vamos a construir, expresa y prioriza los ítems, optimiza el valor y asegura que el equipo entiende el backlog.'},
   {k:'ejemplo',t:'El timón del barco',h:'<p>El PO <b>no rema</b> (no programa) y <b>no dice cómo remar</b> (no elige la tecnología): decide <b>hacia dónde vamos</b>. Si el CEO pide algo absurdo, el PO no lo apunta sin más como un secretario: usa su <b>poder de veto</b>, negocia y prioriza.</p>'},
   {k:'trampa',h:'El PO <b>no «acepta o rechaza el Incremento»</b>: si cumple la DoD, ya es Incremento. Lo que el PO valida son los <b>criterios de aceptación</b> de cada historia. Además, aunque el PO gestiona el backlog, crear un Incremento valioso es responsabilidad de <b>todo el Scrum Team</b>.'},
   {k:'quiz',q:'El CEO le pide directamente al PO una funcionalidad que no encaja con el Product Goal. ¿Qué debería hacer el PO?',o:['Añadirla arriba del backlog porque lo pide el CEO','Pasársela directamente a un desarrollador','Negociar y priorizar según el valor, pudiendo vetarla','Pedir al Scrum Master que decida'],a:2,e:'El PO tiene autoridad para decidir el orden del backlog y poder de veto; no es un secretario que apunta lo que dice el jefe.'}
  ],
  't3-sm':[
   {k:'cards',items:[['🛡️','Escudo','Protege al equipo de interrupciones: «habla con el PO, no molestes a los desarrolladores».'],['🛢️','Aceite','Hace que el engranaje del equipo gire suave.'],['🚧','Elimina impedimentos','Causa su eliminación (burocracia, licencias, conflictos), aunque no siempre lo haga en persona.'],['🎙️','Facilitador','Modera los eventos y vela por los timeboxes.'],['🏋️','Coach','Entrena en autogestión y en Scrum al equipo, al PO y a la organización.']]},
   {k:'compare',cols:[['Jefe de proyecto tradicional','Asigna tareas, controla a las personas, decide cómo trabajar, recibe los reportes.'],['Scrum Master','Líder servicial: no asigna tareas ni gestiona personas; protege la autogestión, facilita y elimina impedimentos.']]},
   {k:'trampa',h:'Frases trampa: «el SM asigna tareas», «la Daily es un reporte al SM», «el SM decide cuántos puntos vale una historia», «el SM es el jefe de los Developers». Todas falsas. En Planning Poker el SM es el <b>moderador</b> y <b>no vota</b>.'},
   {k:'quiz',q:'Durante el Sprint, el jefe de ventas entra en la sala y pide a un desarrollador un informe «para ya». ¿Qué hace el Scrum Master?',o:['Le pide que hable con el Product Owner y protege al equipo','Asigna el informe al desarrollador con menos carga','Amplía el Sprint para que quepa el informe','Cancela el Sprint porque ha cambiado la prioridad'],a:0,e:'Metáfora del escudo: toda petición entra por el PO, que decide si y cuándo se aborda. El SM no asigna trabajo ni amplía Sprints.'}
  ],
  't3-developers':[
   {k:'compare',cols:[['Organización clásica (silos)','Departamentos separados (Desarrollo, QA, Seguridad, SRE, IT Infra…). El trabajo pasa de uno a otro con esperas y dependencias.'],['Equipo Scrum','Equipo <b>transfuncional</b> y autogestionado, sin subequipos ni jerarquías, con todas las habilidades para entregar su producto.']]},
   {k:'cards',items:[['🧩','Transfuncionales','Análisis, diseño, programación, pruebas y documentación dentro del equipo.'],['🗳️','Autogestionados','Deciden el «cómo» técnico; nadie (ni el SM) se lo dicta.'],['🟰','Sin jerarquías','Todos son «Developers», sea cual sea su especialidad.'],['👥','Tamaño','Scrum Team de 10 o menos (Guía 2020). La cifra 3-9 Developers es de guías anteriores.']]},
   {k:'trampa',h:'<b>Involucrado ≠ comprometido</b>: los stakeholders no son un rol de Scrum ni forman parte del Scrum Team. Aun así, <b>sí</b> pueden hablar directamente con todo el equipo en la Sprint Review; lo que no pueden es pedir cambios directamente a un desarrollador.'},
   {k:'quiz',q:'Un cliente importante llama a un desarrollador para pedirle un cambio en lo que está programando. ¿Cuál es el canal correcto?',o:['El desarrollador lo hace si tiene hueco','El cliente debe dirigirse al Product Owner','El Scrum Master lo añade al Sprint Backlog','Se discute en la Daily Scrum con el cliente'],a:1,e:'Stakeholder → Product Owner. El PO evalúa si ese cambio entra en el siguiente Sprint, lo que protege el flujo de trabajo.'}
  ],
  't3-inicio':[
   {k:'slide',img:'t3_p67',cap:'Ciclo de vida de un proyecto Scrum: antes del primer Sprint hay que preparar visión, equipo y backlog.'},
   {k:'steps',items:[['Visión + PO','Crear la visión del proyecto e identificar al Product Owner.'],['SM y stakeholders','Identificar al Scrum Master y a los interesados.'],['Equipo Scrum','Formar el equipo cross-functional.'],['Épicas','Desarrollar las grandes necesidades.'],['Backlog priorizado','Crear el Product Backlog ordenado.'],['Release Planning','Planificar los lanzamientos.']]},
   {k:'slide',img:'t3_p73',cap:'Product Vision Board de ejemplo (MealPlanner): visión, grupo objetivo, necesidades, producto, objetivos, competidores, ingresos, costes y canales.'},
   {k:'trampa',h:'El <b>Product Vision Board</b> (Roman Pichler) y la <b>matriz de conocimiento</b> son herramientas <b>complementarias</b>, <b>no artefactos oficiales</b> de Scrum. Los únicos artefactos oficiales son Product Backlog, Sprint Backlog e Incremento.'},
   {k:'quiz',q:'¿Cuál es una salida del proceso «Formar el equipo Scrum»?',o:['La declaración de la visión del proyecto','El backlog de habilidades','El cronograma de lanzamiento','Los criterios de aceptación de las épicas'],a:1,e:'Las salidas son el equipo identificado y el backlog de habilidades (capacidades y necesidades de formación). La visión y el cronograma son salidas de otros procesos.'}
  ],
  't3-epicas':[
   {k:'slide',img:'t3_p79',cap:'Jerarquía de trabajo: épica, historia de usuario, tarea y subtarea, de mayor a menor abstracción.'},
   {k:'ejemplo',t:'Épica por regulación',h:'<p>Un real decreto obliga a implementar autenticación en dos pasos antes del 31/12. El PO crea:</p><ul><li><b>Épica 1</b>: Mejoras de seguridad por BOE (deadline 30/11).</li><li><b>Historia 1</b>: Implementar verificación en dos pasos.</li><li><b>Tarea 1.1</b>: Habilitar TOTP → Subtarea: cambios en app.py, login.py.</li><li><b>Tarea 1.2</b>: Reconocimiento facial → Subtareas: Android e iOS.</li></ul>'},
   {k:'compare',cols:[['Definition of Done','Estándar de calidad <b>común a todo</b> el Incremento (código revisado, pruebas superadas, documentación). Compromiso oficial del Incremento.'],['Criterios de aceptación','Condiciones <b>específicas de cada historia</b> para que el PO la dé por válida. Son un requisito aparte de la DoD.']]},
   {k:'trampa',h:'La <b>velocidad</b> no sirve para comparar equipos ni evaluar personas: cada equipo estima con su propia escala. Y la duración del Sprint, una vez fijada en el Release Planning, crea una cadencia estable (1 a 4 semanas).'},
   {k:'quiz',q:'¿Qué caracteriza a una épica?',o:['Es una tarea técnica que se termina en pocas horas','Es una funcionalidad grande que no cabe en un Sprint y agrupa historias','Es el estándar de calidad para dar algo por terminado','Es el objetivo único de un Sprint'],a:1,e:'Las épicas son contenedores de historias relacionadas, centradas en el valor de negocio de alto nivel, que se desglosan después.'}
  ],
  't3-historias':[
   {k:'mnemo',w:[['I','ndependiente','Se puede desarrollar sin esperar a otras historias.'],['N','egociable','Invitación a conversar, no un contrato cerrado.'],['V','aliosa','Aporta valor al usuario o al negocio.'],['E','stimable','Hay información para darle puntos (si no: spike o es demasiado grande).'],['S','mall (pequeña)','Cabe en un Sprint, idealmente menos del 20-25 % de él.'],['T','esteable','Criterios de aceptación binarios: pasa / no pasa.']]},
   {k:'flip',items:[['Card','Tarjeta breve: un recordatorio del requisito'],['Conversation','Los detalles se descubren hablando PO y Developers'],['Confirmation','Criterios de aceptación que confirman cuándo está terminada']]},
   {k:'ejemplo',t:'Historia + criterios Gherkin',h:'<p><b>Como</b> usuario no registrado, <b>quiero</b> crear una cuenta, <b>para</b> utilizar la aplicación con mis datos.</p><p><b>Criterio 1 (registro correcto)</b>: <b>Dado</b> que estoy en el formulario de registro, <b>cuando</b> introduzco un correo válido y no repetido y pulso «Registrar», <b>entonces</b> el sistema me registra en estado inactivo y envía un correo de confirmación.</p><p><b>Criterio 2 (error de formato)</b>: <b>Dado</b> que estoy en el formulario, <b>cuando</b> introduzco un correo sin «@» y pulso «Registrar», <b>entonces</b> se impide el envío y se muestra un mensaje de formato incorrecto.</p>'},
   {k:'trampa',h:'La <b>DoR es opcional</b> y no está en la Scrum Guide; la <b>DoD sí</b> es oficial (compromiso del Incremento). Una DoR demasiado rígida actúa como <b>puerta burocrática</b> y genera colas. Gherkin (Dado/Cuando/Entonces) es <b>una</b> forma de escribir criterios, no la única.'},
   {k:'quiz',q:'Una historia dice «Crear tabla CLIENTES en la base de datos». ¿Qué criterio INVEST incumple más claramente?',o:['Independiente','Valiosa','Estimable','Testeable'],a:1,e:'Es una tarea técnica sin beneficio visible para el usuario; debe reescribirse enfocada en el valor (Como… quiero… para…).'}
  ],
  't3-estimacion':[
   {k:'slide',img:'t3_p102',cap:'Estimación relativa: tomando el coche como referencia (5 puntos), se estima la dificultad de conducir otros vehículos.'},
   {k:'steps',items:[['Explicar','El PO explica la historia y se resuelven dudas.'],['Votar','Todos (menos el moderador, el SM) eligen carta en secreto y la muestran a la vez.'],['Explicar extremos','Quienes han votado más alto y más bajo justifican su voto.'],['Repetir','Se vuelve a votar hasta alcanzar consenso.']]},
   {k:'slide',img:'t3_p114',cap:'Cálculo de ROI: suma del valor de negocio dividida entre la suma de puntos de historia, para priorizar Sprints.'},
   {k:'compare',cols:[['Historia de usuario (QUÉ)','Funcionalidad con valor visible para el usuario. Se estima en puntos; el valor lo pone el PO.'],['Tarea (CÓMO)','Unidad técnica mínima («Configurar API»), de pocas horas o un día. La identifica y se la asigna el propio equipo.']]},
   {k:'trampa',h:'Los puntos de historia miden <b>esfuerzo relativo</b> (complejidad, esfuerzo e incertidumbre), <b>no horas</b>. Estiman <b>los Developers, nunca el PO</b>. El valor de negocio lo pone el PO y no tiene escala estándar (Fibonacci se reserva para el esfuerzo). Y en Planning Poker se piden explicaciones a los votos <b>extremos</b>.'},
   {k:'quiz',q:'Historia A: valor 40, esfuerzo 8. Historia B: valor 30, esfuerzo 3. Aplicando Prioridad = Valor / Esfuerzo, ¿cuál va antes?',o:['A, porque tiene más valor','B, porque su ratio es 10 frente a 5','A, porque tiene más esfuerzo','Empatan y decide el Scrum Master'],a:1,e:'A = 40/8 = 5; B = 30/3 = 10. B aporta más valor por punto de esfuerzo.'}
  ],
  't3-sprint':[
   {k:'steps',items:[['Sprint Planning','Al inicio: por qué, qué y cómo → Sprint Backlog.'],['Daily Scrum','Cada día, 15 min: inspección hacia el Sprint Goal.'],['Refinamiento','Actividad continua: preparar el backlog de los próximos Sprints.'],['Sprint Review','Al final: inspeccionar el Incremento con stakeholders.'],['Sprint Retrospective','Al cierre: mejorar el proceso.']]},
   {k:'cards',items:[['🐢','A: no llegamos','Avisar al PO y quitar lo de menor prioridad (scope trimming). Ni menos calidad ni más días.'],['🚨','B: urgencia externa','El SM intenta posponerla; si es crítica, el PO decide qué sale del Sprint Backlog.'],['🛑','C: botón rojo','Solo el PO cancela el Sprint, si el Sprint Goal queda obsoleto. Muy raro.']]},
   {k:'trampa',h:'<b>Solo el Product Owner</b> puede cancelar un Sprint (ni el SM, ni los Developers, ni el CEO). Durante el Sprint el <b>alcance</b> se puede renegociar con el PO, pero el <b>Sprint Goal</b> se protege, la calidad no baja y la fecha de fin no se mueve.'},
   {k:'quiz',q:'Un cambio legal deja sin sentido el Sprint Goal a mitad de Sprint. ¿Quién puede cancelar el Sprint?',o:['El Scrum Master','Los Developers por mayoría','El Product Owner','Cualquier stakeholder afectado'],a:2,e:'La cancelación es potestad exclusiva del PO cuando el Sprint Goal queda obsoleto.'}
  ],
  't3-planning':[
   {k:'steps',items:[['¿POR QUÉ?','El PO propone cómo aumentar el valor; el equipo define el Sprint Goal.'],['¿QUÉ?','Los Developers eligen ítems según su capacidad (el PO solo marca la prioridad).'],['¿CÓMO?','Los Developers desglosan las historias en tareas: el plan técnico.']]},
   {k:'mnemo',w:[['M','ust have','Imprescindible: sin ello el Sprint fracasa y no se puede lanzar.'],['S','hould have','Importante, pero puede posponerse o resolverse con un workaround.'],['C','ould have','Deseable; solo si sobra capacidad.'],['W','on’t have','No se hará en este ciclo: evita el scope creep.']]},
   {k:'cards',items:[['🚀','Alto valor / alto riesgo','¡Hacer primero! Fallar rápido.'],['🍬','Alto valor / bajo riesgo','Quick wins: confianza rápida.'],['🧱','Bajo valor / bajo riesgo','Relleno en tiempos muertos.'],['🕳️','Bajo valor / alto riesgo','Evitar: pozos de dinero.']]},
   {k:'ejemplo',t:'Cálculo de capacidad',h:'<p>Sprint de 2 semanas, 4 Developers a 40 h/semana = 320 h. Restamos un festivo de un Developer (8 h), Dailies (15 min × 10 días × 4 = 10 h), refinamiento (1 h × 4), Planning (2 h × 4) y Retro (2 h × 4): quedan unas 282 h. Aplicando el <b>80 %</b>: ≈ 225 h efectivas. Con la simplificación de clase «1 punto = 2 h», unos 112 puntos.</p>'},
   {k:'quiz',q:'Durante el Sprint Planning, ¿quién decide cuánto trabajo entra en el Sprint?',o:['El Product Owner, porque prioriza','El Scrum Master, porque facilita','Los Developers, según su capacidad','Los stakeholders, según sus necesidades'],a:2,e:'El PO marca la prioridad, pero solo los Developers deciden cuánto pueden comprometer.'}
  ],
  't3-daily':[
   {k:'slide',img:'t3_p128',cap:'Tablero de tareas del Sprint: columnas Story, To Do, In Process, To Verify y Done.'},
   {k:'slide',img:'t3_p130',cap:'Burndown (trabajo restante hacia cero) y Burnup (trabajo completado frente a alcance total, donde se ve el scope creep).'},
   {k:'compare',cols:[['Burndown','Trabajo <b>restante</b> en el tiempo. Encima de la diagonal = retraso; debajo = adelanto. Uso <b>táctico</b> en la Daily.'],['Burnup','Trabajo <b>completado</b> frente al alcance total. Si la línea de alcance sube, hay scope creep. Uso <b>estratégico</b> con PO y stakeholders.']]},
   {k:'trampa',h:'La Daily <b>no es un reporte al Scrum Master</b> ni una reunión para resolver problemas: los impedimentos se identifican en ella y se tratan <b>después</b>. Solo es obligatoria para los <b>Developers</b>.'},
   {k:'quiz',q:'En el Burndown, la línea real va claramente por encima de la diagonal ideal. ¿Qué indica?',o:['Que vamos adelantados','Que hay retraso respecto a lo previsto','Que se ha añadido alcance','Que el Sprint ha terminado'],a:1,e:'Por encima de la diagonal queda más trabajo del previsto: retraso (peligro). Por debajo sería adelanto o posible sobreestimación.'}
  ],
  't3-review-retro':[
   {k:'compare',cols:[['Sprint Review','Mira el <b>PRODUCTO</b>. Con stakeholders. Máx. 1 h por semana. Salida: Product Backlog actualizado y repriorizado.'],['Sprint Retrospective','Mira el <b>PROCESO</b> y las personas. Solo el Scrum Team. Máx. 3 h (Sprint de un mes). Salida: plan de acción de mejoras.']]},
   {k:'cards',items:[['▶️','Start','¿Qué debemos empezar a hacer? Nuevas ideas.'],['⏹️','Stop','¿Qué debemos dejar de hacer? Lo que nos ralentiza o molesta.'],['🔁','Continue','¿Qué debemos seguir haciendo? Buenas prácticas.']]},
   {k:'flip',items:[['Integrado','Funciona con lo anterior sin romper nada'],['Terminado (Done)','Cumple la DoD; si no, no es incremento'],['Potencialmente desplegable','Técnicamente listo para producción aunque negocio espere'],['Usable','Inspeccionable y funcional para el usuario final']]},
   {k:'trampa',h:'En la Review solo se presenta como Incremento lo que cumple la <b>DoD</b>; lo incompleto puede comentarse, pero no se hace pasar por terminado. La Retro va <b>después de la Review y antes del siguiente Planning</b>. «Casi terminado» = <b>no terminado</b>.'},
   {k:'quiz',q:'¿Cuál es la principal salida de la Sprint Review?',o:['Un plan de acción de mejora del proceso','El Sprint Backlog del siguiente Sprint','El Product Backlog actualizado y repriorizado','La Definition of Done revisada'],a:2,e:'La Review adapta el producto: con el feedback de los stakeholders se actualiza y reprioriza el Product Backlog. El plan de mejora es de la Retro.'}
  ]
 },
 banco:[
  // t3-intro
  ['t3-intro','¿Cómo define el temario Scrum?',['Un marco de trabajo basado en heurística para generar valor con soluciones adaptativas a problemas complejos','Una metodología prescriptiva para planificar proyectos predecibles con fases secuenciales','Un estándar de certificación de calidad del software orientado a la documentación','Una herramienta informática para gestionar tableros de tareas y diagramas de Gantt'],0,'Scrum es un marco de trabajo heurístico (de indagación y descubrimiento) para problemas complejos. No es una metodología prescriptiva, ni un estándar de calidad, ni una herramienta software.'],
  ['t3-intro','¿Qué tres características atribuye el temario a Scrum?',['Predictivo, secuencial y guiado por una documentación exhaustiva','Marco de trabajo, iterativo e incremental, y empírico','Jerárquico, con roles especializados y organizado en fases','Ligero, gratuito y pensado solo para equipos de software'],1,'Scrum es un marco de trabajo (no metodología), iterativo e incremental (Sprints cortos y fijos) y empírico (decisiones basadas en la evidencia).'],
  ['t3-intro','¿Quiénes publicaron en 1986 el artículo «The New New Product Development Game» que da origen a Scrum?',['Ken Schwaber y Jeff Sutherland','Dave Snowden y Roman Pichler','Hirotaka Takeuchi e Ikujiro Nonaka','Kent Beck y Ward Cunningham'],2,'Takeuchi y Nonaka lo publicaron en Harvard Business Review y llamaron al enfoque método holístico o «Rugby». Schwaber y Sutherland lo formalizaron para software en 1995.'],
  ['t3-intro','¿En qué año y foro formalizaron Schwaber y Sutherland Scrum como marco para el desarrollo de software?',['En 2001, en el Manifiesto Ágil de Snowbird','En 2010, con la primera Guía Scrum','En 1986, en Harvard Business Review','En 1995, en la conferencia OOPSLA'],3,'La formalización fue en OOPSLA 1995. En 2010 publicaron la primera Guía Scrum; 1986 es el artículo de Takeuchi y Nonaka; 2001 es el Manifiesto Ágil.'],
  ['t3-intro','En la comparación deportiva del temario, ¿a qué se parece el modelo tradicional Waterfall?',['A una carrera de relevos en la que cada especialista pasa el testigo al siguiente','A una melé de rugby en la que todos empujan a la vez','A una partida de ajedrez con reglas fijas pero jugadas libres','A un partido de tenis por parejas con roles intercambiables'],0,'En Waterfall cada especialista corre su tramo y pasa el «testigo» (documento o código); si uno se retrasa, el siguiente espera. La melé representa a Scrum.'],
  ['t3-intro','Según el 18.º State of Agile Report (2025) citado en clase, ¿qué porcentaje usa modelos híbridos o propios?',['El 26 %','El 74 %','El 84 %','El 50 %'],1,'El 74 % usa modelos híbridos o propios («ya no existe el Scrum de libro»). El 84 % es el dato de organizaciones que usan o planean usar IA en su ciclo de desarrollo.'],
  // t3-cynefin
  ['t3-cynefin','¿Quién creó el marco Cynefin y qué significa su nombre?',['Jeff Sutherland (1995); «melé» o «formación cerrada» en galés','Dave Snowden (IBM, 1999); «hábitat» o «lugar de pertenencia» en galés','Roman Pichler (2010); «complejidad» o «incertidumbre» en irlandés','Ken Schwaber (OOPSLA); «observación» o «empirismo» en escocés'],1,'Cynefin lo creó Dave Snowden en IBM en 1999. La palabra galesa significa «hábitat» o «lugar de pertenencia».'],
  ['t3-cynefin','¿En qué dominio de Cynefin se ubica Scrum?',['Claro','Complicado','Complejo','Caótico'],2,'Scrum vive en el dominio complejo, donde el resultado no se puede predecir y la solución emerge probando (Probar → Percibir → Responder).'],
  ['t3-cynefin','¿Cuál es la secuencia de actuación en el dominio complicado?',['Actuar → Percibir → Responder','Probar → Percibir → Responder','Percibir → Categorizar → Responder','Percibir → Analizar → Responder'],3,'En lo complicado hay causa-efecto, pero hace falta análisis o expertos: Percibir → Analizar → Responder, con buenas prácticas (good practice).'],
  ['t3-cynefin','Seguir una receta de cocina es el ejemplo típico del dominio…',['Claro, con mejores prácticas (best practice)','Complicado, con buenas prácticas','Complejo, con prácticas emergentes','Caótico, con gestión de crisis'],0,'Claro: la relación causa-efecto es evidente para todos y hay una forma óptima de hacerlo. Se actúa Percibir → Categorizar → Responder.'],
  ['t3-cynefin','¿Cómo se llamaba el dominio «Claro» de Cynefin hasta 2014?',['Obvio-caótico','Simple','Ordenado','Conocible'],1,'Hasta 2014 se llamaba «Simple». «Lo conocible» describe el dominio complicado.'],
  ['t3-cynefin','¿Qué determina, según el temario, el dominio de Cynefin de una situación?',['El tamaño del equipo que la aborda','La tarea aislada y su dificultad técnica','El contexto en el que se produce','El presupuesto disponible'],2,'Es el contexto, y no la tarea aislada, lo que determina el dominio. Por eso la misma tarea puede caer en dominios distintos según la situación.'],
  // t3-principios
  ['t3-principios','¿Qué guía plantea los seis principios de Scrum que el temario presenta como innegociables?',['La Scrum Guide 2020','El PMBOK del PMI','El Manifiesto Ágil','La guía SBOK de SCRUMstudy'],3,'Los seis principios (control empírico, auto-organización, colaboración, priorización por valor, time-boxing y desarrollo iterativo) proceden de la guía SBOK.'],
  ['t3-principios','¿Cuál de estos NO es uno de los seis principios SBOK?',['Documentación exhaustiva','Time-boxing','Auto-organización','Priorización basada en el valor'],0,'La documentación exhaustiva no es un principio de Scrum. Los seis son control empírico, auto-organización, colaboración, priorización por valor, time-boxing y desarrollo iterativo.'],
  ['t3-principios','¿Qué tres pilares sostienen el control de proceso empírico?',['Foco, respeto y coraje','Transparencia, inspección y adaptación','Planificación, ejecución y control','Visión, misión y estrategia'],1,'El empirismo se apoya en transparencia, inspección y adaptación. Foco, respeto y coraje son valores de Scrum.'],
  ['t3-principios','En el principio de colaboración, ¿qué distingue la colaboración de la mera cooperación?',['En la colaboración cada uno hace su parte y luego se pegan','La cooperación exige herramientas digitales y la colaboración no','En la colaboración se trabaja juntos sobre el mismo ítem para crear algo nuevo','No hay diferencia: son sinónimos en Scrum'],2,'Cooperar es «yo hago lo mío, tú lo tuyo y lo pegamos»; colaborar es trabajar juntos sobre el mismo ítem, con awareness, articulación y apropiación.'],
  ['t3-principios','¿Cuál es el timebox habitual del Sprint Planning según el temario?',['15 minutos por día de Sprint','1 hora por semana de Sprint','3 horas fijas sea cual sea el Sprint','2 horas por semana de Sprint'],3,'Planning: 2 h por semana (máx. 8 h en un Sprint de un mes). La Review es 1 h por semana y la Daily 15 minutos.'],
  ['t3-principios','¿Qué ventaja aporta el desarrollo iterativo según el temario?',['Permite entregar un MVP temprano y recibir feedback real del cliente','Garantiza que todo el detalle quede definido al principio','Elimina la necesidad de probar el producto','Evita que cambien los requisitos durante el proyecto'],0,'El desarrollo iterativo admite cambios de requisitos, entrega funcional temprana (MVP) y que el cliente vea crecer el producto. El detalle emerge con el tiempo (elaboración progresiva).'],
  ['t3-principios','¿Qué beneficio de Scrum se asocia a los procesos de retrospectiva del Sprint y del proyecto?',['Alta velocidad de equipos interfuncionales muy cualificados','Confianza, en un ambiente de introspección y aprendizaje','Entrega anticipada de alto valor gracias al backlog priorizado','Ritmo sostenido mediante estimaciones de tareas'],1,'El temario vincula las retrospectivas con la confianza: crean introspección, aprendizaje y adaptabilidad, y un ambiente innovador y creativo.'],
  // t3-valores
  ['t3-valores','Un desarrollador dice en la Daily «no sé resolver esto, necesito ayuda». ¿Qué valor de Scrum demuestra?',['Foco','Respeto','Coraje','Compromiso'],2,'Admitir que no sabemos algo o pedir ayuda es una muestra de coraje. Foco sería no dispersarse; respeto, escuchar sin interrumpir.'],
  ['t3-valores','Tener el Burndown Chart visible para todos y comunicar los blockers es un ejemplo de…',['Coraje','Foco','Compromiso','Apertura'],3,'La apertura exige transparencia sobre progreso, problemas y riesgos: Burndown visible, blockers en la Daily, demo honesta y Retro sincera.'],
  ['t3-valores','«No empezar nuevas tareas si hay otras en progreso» ejemplifica el valor de…',['Foco','Apertura','Respeto','Coraje'],0,'El foco es concentrarse en el trabajo del Sprint, una cosa a la vez y bien hecha, rechazando interrupciones no críticas.'],
  ['t3-valores','¿Cómo entiende el temario el valor «Compromiso»?',['Una promesa personal e inamovible de entregar cada historia que se asigne a cada uno','Un compromiso del equipo con los objetivos del Sprint, la calidad y la mejora continua','La obligación de trabajar horas extra cuando el Sprint va retrasado respecto al plan','La firma de un contrato de alcance cerrado con el cliente'],1,'Compromiso ≠ promesa rígida: es del EQUIPO, con el Sprint Goal, la DoD y la mejora continua (por ejemplo, ayudar a compañeros antes de empezar algo nuevo).'],
  ['t3-valores','«Escuchar activamente en la Daily sin interrumpir» y «no imponer soluciones técnicas sin consenso» son ejemplos de…',['Coraje','Compromiso','Respeto','Foco'],2,'El respeto implica considerar a los compañeros personas capaces e independientes y valorar sus opiniones y su tiempo.'],
  ['t3-valores','¿Qué regla nemotécnica ayuda a recordar los cinco valores de Scrum?',['Las siglas INVEST, una letra por cada valor','Las letras de MoSCoW, ordenadas por prioridad','Las 3C de las historias: Card, Conversation, Confirmation','Las letras S-C-R-U-M dentro de cada valor'],3,'ReSpeto, FoCo, CoRaje, AperTUra y CoMpromiso esconden las letras de SCRUM, como muestra la diapositiva de valores.'],
  // t3-artefactos
  ['t3-artefactos','¿Cuáles son los tres artefactos de Scrum?',['Product Backlog, Sprint Backlog e Incremento','Product Vision Board, Burndown y DoR','Sprint Goal, Product Goal y DoD','Historias, tareas y subtareas'],0,'Los artefactos son Product Backlog, Sprint Backlog e Incremento. Product Goal, Sprint Goal y DoD son sus compromisos.'],
  ['t3-artefactos','¿Qué compromiso está asociado al Product Backlog?',['La Definition of Done','El Product Goal','El Sprint Goal','La Definition of Ready'],1,'El Product Goal describe el estado futuro deseado del producto y da coherencia al backlog. El Sprint Goal es del Sprint Backlog y la DoD del Incremento.'],
  ['t3-artefactos','¿Cuál es la definición del Product Backlog según el temario?',['Una lista cerrada de requisitos que se aprueba al inicio','El plan de tareas de los Developers para el Sprint','Una lista ordenada y emergente de todo lo que necesita el producto','El registro de impedimentos del Scrum Master'],2,'Es una lista ordenada y emergente que, por definición, nunca está completa. Su gestión eficaz corresponde únicamente al PO.'],
  ['t3-artefactos','¿Qué atributos tienen los ítems del Product Backlog según el temario?',['Responsable, fecha de entrega, coste y horas','Rol, acción, beneficio y criterio de aceptación','Contexto, acción, resultado y escenario','Descripción, prioridad, estimación y valor'],3,'Los ítems del Product Backlog tienen descripción, prioridad, estimación y valor. Rol/acción/beneficio es el formato de historia de usuario.'],
  ['t3-artefactos','¿Qué compromiso está ligado al Incremento?',['La Definition of Done','El Sprint Goal','La velocidad del equipo','Los criterios de aceptación'],0,'El Incremento debe cumplir la Definition of Done que establece el Scrum Team. Los criterios de aceptación son específicos de cada historia.'],
  ['t3-artefactos','¿Cuál de estos NO forma parte del Sprint Backlog?',['El Sprint Goal','El Product Goal','Los ítems seleccionados del Product Backlog','El desglose en tareas'],1,'Sprint Backlog = Sprint Goal + ítems elegidos + desglose en tareas. El Product Goal es el compromiso del Product Backlog.'],
  // t3-po
  ['t3-po','¿Quién es el único responsable de gestionar el Product Backlog?',['El Scrum Master','Los Developers','El Product Owner','El cliente principal'],2,'El PO es la única persona responsable de gestionar el Product Backlog para maximizar el valor: decide qué entra y en qué orden.'],
  ['t3-po','¿Qué hace el PO en su función de «validación»?',['Acepta o rechaza el Incremento aunque cumpla la DoD','Revisa el código fuente antes de cada despliegue','Aprueba las horas de cada desarrollador','Comprueba que los entregables cumplen los criterios de aceptación'],3,'El PO valida los criterios de aceptación. No «acepta o rechaza el Incremento»: si cumple la DoD, ya es Incremento por definición.'],
  ['t3-po','¿Con qué metáfora describe el temario al Product Owner?',['El timón del barco: no rema ni dice cómo remar, decide hacia dónde vamos','El casco del barco, que protege a la tripulación de los golpes externos','El aceite que hace que el engranaje del equipo gire suave','Los remeros: programa y decide la tecnología con la que se rema'],0,'El PO es el timón: no programa ni decide la tecnología, sino el rumbo. El escudo/casco y el aceite son metáforas del Scrum Master.'],
  ['t3-po','¿Cuál es un error común sobre el Product Owner señalado en clase?',['Pensar que tiene autoridad para priorizar sin consultar a nadie','Pensar que es un «secretario» que apunta lo que quiere el CEO','Pensar que necesita visión de producto y conocer el mercado','Pensar que actúa como nexo entre stakeholders y equipo'],1,'El PO no es un secretario: tiene autoridad y poder de veto, y negocia y prioriza aunque la petición venga del CEO.'],
  ['t3-po','¿Qué característica debe tener un buen Product Owner?',['Ser el desarrollador más experto, para poder decidir la tecnología','Ser el jefe jerárquico de los Developers y repartirles el trabajo','Tener autoridad para decidir sin consultar constantemente a sus superiores','Dedicarse sobre todo a facilitar los eventos y vigilar los timeboxes'],2,'El PO necesita visión de producto, conocimiento del mercado y autoridad para tomar decisiones inmediatas. Facilitar eventos es función del SM.'],
  ['t3-po','¿De quién es responsabilidad crear un Incremento valioso y útil en cada Sprint?',['Solo del Product Owner','Solo de los Developers','Del Scrum Master','De todo el Scrum Team'],3,'Aunque el PO gestiona el backlog, crear un Incremento valioso es responsabilidad de todo el Scrum Team.'],
  // t3-sm
  ['t3-sm','¿Qué tipo de liderazgo ejerce el Scrum Master?',['Liderazgo servicial (servant leader)','Liderazgo jerárquico de mando y control','Liderazgo técnico como arquitecto principal','Liderazgo comercial frente a clientes'],0,'El SM es un líder servicial que asegura que se entienda y aplique Scrum. No es un jefe de proyecto tradicional.'],
  ['t3-sm','Respecto a los impedimentos, ¿qué dice el temario del Scrum Master?',['Debe resolverlos siempre él mismo en persona','Causa su eliminación, aunque no siempre los elimine en persona','No se ocupa de ellos: son cosa del PO','Los registra y los traslada al final del proyecto'],1,'El SM «causa la eliminación» de impedimentos: se mueve para que se despejen (burocracia, licencias, conflictos), aunque no siempre lo haga él mismo.'],
  ['t3-sm','¿Qué representa la metáfora del «aceite» aplicada al Scrum Master?',['Que protege al equipo de interrupciones externas','Que decide hacia dónde va el producto','Que hace que el engranaje del equipo gire suave','Que realiza el trabajo técnico más pesado'],2,'El aceite hace que el engranaje gire suave. La protección frente a interrupciones es la metáfora del escudo (casco del barco).'],
  ['t3-sm','¿Qué hace el Scrum Master hacia la organización?',['Prioriza el Product Backlog de todos los equipos de la organización','Estima las historias de usuario cuando los equipos no llegan a un acuerdo','Asigna los proyectos y las personas a cada equipo según su experiencia','Guía y entrena en la implantación de Scrum y hace de interfaz con otros equipos'],3,'Hacia la organización, el SM guía la adopción de Scrum, desarrolla liderazgo y coaching y es interfaz con otros equipos.'],
  ['t3-sm','¿Qué hace el Scrum Master hacia el Product Owner?',['Le ayuda a entender el Product Backlog y le aporta técnicas para crearlo','Decide en su lugar el orden del backlog cuando hay conflicto de prioridades','Le sustituye en la Sprint Review frente a los stakeholders clave','Aprueba o rechaza sus historias de usuario antes del refinamiento'],0,'El SM ayuda al PO a entender («traducir») el backlog y le proporciona técnicas de creación del Product Backlog.'],
  ['t3-sm','En su papel de facilitador, ¿qué asegura el Scrum Master en los eventos?',['Que se apruebe el presupuesto','Que se cumplan los tiempos (time-boxing)','Que cada Developer informe de sus horas','Que los stakeholders asistan a todas las Dailies'],1,'El SM modera los eventos (Planning, Daily, Retro) asegurando que se respeten los timeboxes.'],
  // t3-developers
  ['t3-developers','¿Quién decide el «cómo» técnico para convertir el Product Backlog en incrementos?',['El Scrum Master','El Product Owner','Los Developers','El arquitecto de la empresa'],2,'Los Developers son autogestionados: nadie, ni siquiera el Scrum Master, les dice cómo convertir el backlog en incrementos.'],
  ['t3-developers','¿Qué significa que los Developers sean transfuncionales (cross-functional)?',['Que cada miembro, individualmente, domina todas las disciplinas técnicas','Que sus miembros rotan de un equipo a otro en cada Sprint para aprender','Que dependen de un departamento de QA externo para probar el incremento','Que como equipo tienen todas las habilidades necesarias sin depender de otros departamentos'],3,'Transfuncional se refiere al equipo en su conjunto: análisis, diseño, programación, pruebas y documentación dentro del equipo. No exige que cada persona lo sepa todo.'],
  ['t3-developers','¿Qué tamaño recomienda la Scrum Guide 2020 para el Scrum Team?',['10 personas o menos, incluidos PO y SM','Entre 3 y 9 Developers sin contar PO ni SM','Exactamente 7 personas','Sin límite, mientras haya un solo PO'],0,'La Guía 2020 recomienda 10 personas o menos incluyendo PO y SM. La horquilla 3-9 Developers es de versiones anteriores.'],
  ['t3-developers','¿Qué afirmación sobre la estructura interna de los Developers es correcta?',['Se dividen en subequipos de análisis, desarrollo y pruebas coordinados por el SM','No hay subequipos ni jerarquías: todos son «Developers» con responsabilidad compartida','El tester tiene la última palabra sobre la calidad y firma la Definition of Done','Hay un jefe técnico que reparte las tareas según la especialidad de cada uno'],1,'Cada uno puede tener su especialidad, pero no hay subequipos ni niveles jerárquicos y la responsabilidad del éxito o fracaso es compartida.'],
  ['t3-developers','¿Qué expresa la idea «involucrado ≠ comprometido»?',['Que el Scrum Master está involucrado en el proceso, pero no comprometido con el resultado','Que los Developers solo se involucran en la Review y se comprometen en la Planning','Que los stakeholders están involucrados porque les afecta el resultado, pero no construyen ni responden','Que el PO se involucra en el producto, pero no se compromete con el Sprint Goal del equipo'],2,'El Scrum Team está comprometido (responde si falla). Los stakeholders están involucrados, no son rol de Scrum ni forman parte del equipo.'],
  ['t3-developers','¿Cuál de estas es una responsabilidad de los stakeholders?',['Asignar tareas a los Developers','Participar en todas las Daily Scrum','Gestionar el Sprint Backlog','Evaluar los incrementos y proporcionar feedback'],3,'Los stakeholders articulan necesidades al PO, evalúan los incrementos y dan feedback, pero no intervienen en el trabajo diario.'],
  // t3-inicio
  ['t3-inicio','¿Cuál es el primer paso del bloque de Inicio y Configuración de un proyecto Scrum?',['Crear la visión del proyecto e identificar al Product Owner','Realizar la planificación del lanzamiento y fijar la duración del Sprint','Formar el equipo Scrum y elaborar el backlog de habilidades','Crear el Product Backlog priorizado a partir de las épicas'],0,'Orden: visión + PO, SM y stakeholders, equipo, épicas, backlog priorizado y Release Planning.'],
  ['t3-inicio','¿Qué es el Product Vision Board?',['Un artefacto oficial de la Scrum Guide 2020 asociado al Product Goal','Una herramienta visual no oficial de Roman Pichler para capturar visión y estrategia','El tablero de tareas que usan los Developers en la Daily Scrum','El gráfico que muestra el trabajo restante a lo largo del Sprint'],1,'El Product Vision Board es de Roman Pichler y no es artefacto oficial de Scrum. Recoge visión, grupo objetivo, necesidades, producto, objetivos, competidores, ingresos, costes y canales.'],
  ['t3-inicio','En el Product Vision Board, ¿qué recoge el campo «Producto»?',['El precio de venta, los márgenes y la previsión de ingresos','La lista completa de historias de usuario ya estimadas','De 3 a 5 características diferenciales que cubren las necesidades','Los canales por los que se va a vender y promocionar el producto'],2,'El campo Producto contiene de 3 a 5 características diferenciales. Ingresos, costes y canales tienen sus propios campos.'],
  ['t3-inicio','¿Cuáles son los resultados del proceso «Crear la visión del proyecto»?',['El Sprint Backlog y el Sprint Goal','El backlog de habilidades y la matriz de conocimiento','El cronograma de lanzamiento','La identificación del PO y la declaración de la visión del proyecto'],3,'La visión produce la designación del Product Owner y una declaración concisa con la esencia, objetivos y valor del producto.'],
  ['t3-inicio','¿Para qué sirve la matriz de conocimiento al formar el equipo?',['Para identificar qué miembros son más idóneos y detectar necesidades de formación','Para priorizar el Product Backlog según el valor de negocio de cada épica','Para estimar los puntos de cada historia según quién la vaya a hacer','Para medir y comparar la velocidad de los miembros del equipo'],0,'La matriz de conocimiento (herramienta complementaria, no artefacto oficial) muestra el nivel de cada miembro por tecnología y ayuda a enfocar la formación.'],
  ['t3-inicio','¿Con qué criterios se identifica a los stakeholders?',['Según su antigüedad en la empresa','Según su interés, poder e impacto en el proyecto','Según su conocimiento técnico','Según su disponibilidad para la Daily'],1,'Los stakeholders se identifican por interés, poder e impacto, y aportan distintos niveles de influencia en la toma de decisiones.'],
  // t3-epicas
  ['t3-epicas','¿Cuál es el orden correcto de la jerarquía de trabajo, de mayor a menor?',['Historia → Épica → Tarea → Subtarea','Tarea → Historia → Épica → Subtarea','Épica → Historia de usuario → Tarea → Subtarea','Épica → Tarea → Historia → Subtarea'],2,'La épica agrupa historias, cada historia se descompone en tareas y estas en subtareas.'],
  ['t3-epicas','En el desarrollo de épicas, ¿quién lidera con los stakeholders y quién facilita?',['Lidera el SM y facilita el PO','Lideran los Developers y facilita el SM','Lidera el CEO y facilita el PO','Lidera el PO y facilita el SM'],3,'El PO lidera con los stakeholders (consensúa condiciones de éxito de alto nivel) y el SM facilita el proceso. Se define el qué y se ignora el cómo.'],
  ['t3-epicas','¿Qué criterios de priorización se usan al crear el Product Backlog priorizado?',['Valor de negocio, riesgo y dependencias','Antigüedad, coste y tamaño del equipo','Orden alfabético y fecha de alta','Preferencias del Scrum Master'],0,'Se prioriza por valor de negocio, riesgo (lo incierto al principio) y dependencias (lo que bloquea a otros).'],
  ['t3-epicas','¿Qué relación hay entre la Definition of Done y los criterios de aceptación?',['Son lo mismo con distinto nombre: los dos los define el PO al crear la historia','Son distintos: la DoD es un estándar común y los criterios son propios de cada historia','La DoD la define el PO para cada épica y los criterios los redacta el Scrum Master','Los criterios de aceptación de cada historia forman parte obligatoria de la DoD'],1,'El temario aclara que los criterios de aceptación de cada historia son un requisito aparte y no forman parte de la DoD.'],
  ['t3-epicas','¿Qué sucede si un entregable no cumple la Definition of Done?',['Se lanza igualmente y se corrige después','El PO decide si lo acepta','No se lanza: no hay release','Se cuenta como medio incremento'],2,'Si no cumple la DoD, el producto no se lanza (No Release). La DoD también sirve de base para estimar el esfuerzo real.'],
  ['t3-epicas','Según el temario, ¿para qué NO debe usarse la velocidad del equipo?',['Para planificar los lanzamientos','Para estimar cuánto cabe en un Sprint','Para hacer el Release Planning','Para comparar equipos entre sí o evaluar personas'],3,'La velocidad sirve para planificar dentro del equipo; cada equipo estima con su propia escala, así que no sirve para comparar ni evaluar.'],
  ['t3-epicas','¿Qué decisión forma parte de la planificación del lanzamiento (Release Planning)?',['La duración del Sprint, de 1 a 4 semanas','La asignación de tareas a cada Developer','El contenido de la Daily Scrum','La definición de los valores del equipo'],0,'El Release Planning fija el cronograma, la duración del Sprint (cadencia) y la frecuencia de lanzamiento.'],
  // t3-historias
  ['t3-historias','¿Cuál es el formato estándar de una historia de usuario?',['Dado / Cuando / Entonces','Como / Quiero / Para','Start / Stop / Continue','Must / Should / Could'],1,'Como [rol] / Quiero [acción] / Para [beneficio]. Dado/Cuando/Entonces es el formato Gherkin de los criterios de aceptación.'],
  ['t3-historias','En la regla de las 3C, ¿qué representa «Conversation»?',['La tarjeta breve que sirve de recordatorio del requisito','Los criterios de aceptación que confirman que está terminada','Que los detalles surgen hablando PO y Developers, no solo leyendo','La reunión diaria en la que el equipo comenta sus historias'],2,'Card = recordatorio breve; Conversation = los detalles surgen hablando; Confirmation = criterios de aceptación.'],
  ['t3-historias','En un criterio de aceptación Gherkin, ¿qué expresa la cláusula «Entonces»?',['El contexto o punto de partida antes de actuar','La acción exacta que realiza el usuario','El rol del usuario que necesita la funcionalidad','El resultado observable del sistema'],3,'Dado = contexto (dónde estoy), Cuando = acción (qué hago), Entonces = resultado observable (qué pasa).'],
  ['t3-historias','Si el equipo no puede estimar una historia porque le falta conocimiento, ¿qué sugiere INVEST?',['Hacer un spike para investigar, o dividirla si es demasiado grande','Asignarle 21 puntos por defecto y revisarla al final','Que el PO la estime en su lugar, porque conoce el negocio','Meterla en el Sprint igualmente y estimarla cuando se termine'],0,'El criterio Estimable dice que, si no se puede estimar, falta conocimiento (spike) o la historia es demasiado grande.'],
  ['t3-historias','Según INVEST, ¿cuánto debería ocupar idealmente una historia dentro de un Sprint?',['Todo el Sprint','Menos del 20-25 % del Sprint','Al menos la mitad del Sprint','Lo que diga el Scrum Master'],1,'Small: debe caber cómodamente, idealmente ocupando menos del 20-25 % del Sprint. Si es grande, es una épica.'],
  ['t3-historias','¿Qué afirmación sobre la Definition of Ready (DoR) es correcta?',['Es un compromiso oficial de la Scrum Guide, como la DoD','La define el Scrum Master en solitario antes de cada Sprint','Es un acuerdo opcional que, aplicado con rigidez, puede generar colas burocráticas','Sustituye a la Definition of Done'],2,'La DoR es opcional y no está en la Scrum Guide; conviene usarla con flexibilidad para no crear una puerta burocrática.'],
  ['t3-historias','¿Para qué sirven los criterios de aceptación?',['Para calcular la velocidad del equipo en cada Sprint','Para fijar la duración del Sprint en el Release Planning','Para que el Scrum Master asigne tareas a los Developers','Para definir el alcance, evitar ambigüedad y guiar las pruebas'],3,'Definen qué entra y qué no, sincronizan negocio y técnica y son el punto de partida para diseñar pruebas (QA).'],
  // t3-estimacion
  ['t3-estimacion','¿Qué miden los puntos de historia?',['El esfuerzo relativo: complejidad, esfuerzo e incertidumbre','Las horas exactas de trabajo de cada tarea del Sprint','El valor económico que la historia aporta al negocio','El número de líneas de código y de pruebas necesarias'],0,'Los puntos miden esfuerzo relativo considerando complejidad, esfuerzo e incertidumbre. No cuantifican horas ni valor de negocio.'],
  ['t3-estimacion','¿Por qué se usa la escala Fibonacci para estimar?',['Porque es la escala que exige la Scrum Guide 2020','Porque a mayor tamaño, mayor incertidumbre','Porque permite convertir directamente los puntos en horas','Porque es la escala que usa el PO para el valor de negocio'],1,'Los saltos crecientes (1, 2, 3, 5, 8, 13…) reflejan que cuanto más grande es algo, más incierta es su estimación. La Guía no impone ninguna unidad.'],
  ['t3-estimacion','En Planning Poker, ¿quién NO vota?',['El Developer más junior','El tester','El moderador (Scrum Master)','El Developer más veterano'],2,'Votan todos excepto el moderador, papel que asume el Scrum Master. Así se evita además la influencia de una persona dominante.'],
  ['t3-estimacion','¿Qué ocurre en Planning Poker cuando hay votos muy dispares?',['Se hace la media de todas las cartas y se cierra la estimación','Decide el Product Owner, que es quien conoce el negocio','Gana el voto mayoritario y se pasa a la siguiente historia','Los votos extremos se explican y se repite la votación hasta el consenso'],3,'Los votos más extremos deben justificarse y se vuelve a votar hasta llegar a consenso.'],
  ['t3-estimacion','¿Qué describe una tarea frente a una historia de usuario?',['La tarea describe el CÓMO; la historia, el QUÉ','La tarea describe el valor; la historia, el coste','La tarea la escribe el PO; la historia, el equipo','Son equivalentes'],0,'La historia describe el qué (valor para el usuario) y la tarea el cómo (trabajo técnico de pocas horas o un día).'],
  ['t3-estimacion','¿Quién determina el valor de negocio de una historia?',['Los Developers','El Product Owner, con ayuda de los stakeholders','El Scrum Master','El cliente final directamente en el Sprint Backlog'],1,'El valor de negocio lo pone solo el PO (apoyado por stakeholders); el esfuerzo lo estiman solo los Developers.'],
  ['t3-estimacion','¿Con qué se compromete el equipo al «comprometer historias» en la planificación?',['Con entregar exactamente todas las historias de la lista, pase lo que pase','Con trabajar las horas extra que hagan falta para cumplir con el PO','Con el Sprint Goal, haciendo un pronóstico de las historias que espera completar','Con no aceptar ningún cambio del PO'],2,'Es un pronóstico basado en capacidad y velocidad; el compromiso es con el Sprint Goal, no con una lista cerrada.'],
  ['t3-estimacion','En Jira, ¿qué tipo de elemento se usa para dividir una historia en frontend y backend para dos personas?',['Épica (Epic)','Bug (error)','Historia (Story)','Subtarea (Sub-task)'],3,'La subtarea es el paso a paso: se crea una por cada parte y se cuelga de la historia.'],
  // t3-sprint
  ['t3-sprint','¿Cuál es la duración máxima de un Sprint?',['Un mes','Dos semanas','Seis semanas','Tres meses'],0,'El Sprint es un contenedor de tiempo fijo de un mes o menos; lo habitual es de 1 a 4 semanas.'],
  ['t3-sprint','Una vez fijada la duración del Sprint, ¿se puede alargar si falta trabajo por terminar?',['Sí, si lo aprueba el Scrum Master por un motivo justificado','No: el timebox es inmutable y la fecha de fin es fija','Sí, como máximo una semana más si el PO está de acuerdo','Sí, si el cliente lo pide para recibir todas las historias'],1,'El timebox del Sprint es inmutable; si no da tiempo, se ajusta el alcance con el PO, nunca la fecha.'],
  ['t3-sprint','Durante el Sprint, ¿qué es lo único flexible según el temario?',['La calidad (DoD)','La duración','El alcance','El Sprint Goal'],2,'Calidad y tiempo son fijos. El alcance puede renegociarse con el PO, siempre protegiendo el Sprint Goal.'],
  ['t3-sprint','El equipo detecta a mitad de Sprint que no llegará a todo. ¿Qué hace?',['Reduce las pruebas y la documentación para ir más rápido','Alarga el Sprint dos días para terminar todo lo previsto','Trabaja el fin de semana sin avisar para cumplir el plan','Avisa cuanto antes al PO y negocia quitar las historias de menor prioridad'],3,'Escenario A: scope trimming con el PO. Nunca se baja la calidad ni se extiende el Sprint.'],
  ['t3-sprint','Entra un bug bloqueante en producción a mitad de Sprint. ¿Quién decide qué sale del Sprint Backlog para hacerle hueco?',['El Product Owner','El Scrum Master','El CEO','El Developer que lo arregle'],0,'Escenario B: el SM intenta posponerla, pero si es crítica el PO decide qué sacar (no necesariamente algo del mismo tamaño).'],
  ['t3-sprint','¿Cuál de estas afirmaciones sobre el Sprint es correcta?',['Primero hay un Sprint de análisis, luego otro de diseño y otro de pruebas','Análisis, diseño, codificación y test ocurren dentro del mismo Sprint','El Sprint no contiene a la Daily Scrum','El Sprint termina cuando se acaban las historias'],1,'No hay fases separadas: la ejecución es multidisciplinar dentro de cada Sprint, que contiene al resto de eventos.'],
  // t3-planning
  ['t3-planning','¿Qué se responde con la primera pregunta del Sprint Planning, «¿por qué es valioso este Sprint?»?',['Qué tareas técnicas hay que hacer para cada historia','Cuántos puntos caben según la capacidad del equipo','Cómo aumentar el valor del producto: el Sprint Goal','Quién de los Developers hará cada una de las tareas'],2,'El PO propone cómo aumentar el valor y se define el Sprint Goal. «Qué» es la selección de ítems y «cómo» el desglose en tareas.'],
  ['t3-planning','¿Dónde se hace la creación, discusión y estimación profunda de las historias de usuario?',['En la propia Sprint Planning, al inicio','En la Sprint Review, con los stakeholders','En la Retrospective del Sprint anterior','En el refinamiento, antes del Planning'],3,'El temario insiste en que no se hace en el Planning sino antes, en el refinamiento del backlog.'],
  ['t3-planning','Al calcular la capacidad, ¿qué heurística habitual se aplica sobre las horas disponibles?',['Aplicar un 80 %, ajustado con el histórico del equipo','Multiplicar por 1,5 para cubrir los imprevistos','Usar siempre el 100 % de las horas contratadas','Dividir las horas entre el número de historias'],0,'Tras descontar vacaciones, festivos, bajas y reuniones, se suele aplicar un 80 % ajustado con el histórico.'],
  ['t3-planning','En MoSCoW, ¿qué ocurre si no se completa un requisito «Must have»?',['Se pospone al siguiente Sprint sin más consecuencias','El Sprint se considera fallido y no se puede lanzar','Se sustituye por una solución temporal (workaround)','Pasa a «Could have» y se hace si sobra capacidad'],1,'Los Must son no negociables. Posponer o usar workaround es propio de los Should; los Could solo se hacen si sobra capacidad.'],
  ['t3-planning','¿Para qué sirve la categoría «Won’t have» de MoSCoW?',['Para marcar lo imprescindible sin lo que no se puede lanzar','Para lo que se hará solo si sobra capacidad al final','Para acordar lo que no se hará en este ciclo y evitar el scope creep','Para los requisitos importantes que admiten un workaround'],2,'Won’t have deja claro qué queda fuera por ahora, evitando la corrupción del alcance (scope creep).'],
  ['t3-planning','En la matriz de valor y riesgo, ¿qué elementos se hacen primero?',['Bajo valor / bajo riesgo','Bajo valor / alto riesgo','Alto valor / bajo riesgo','Alto valor / alto riesgo'],3,'Alto valor y alto riesgo van primero para «fallar rápido»: si hay un bloqueo insalvable, mejor saberlo en la primera semana.'],
  ['t3-planning','En la matriz de valor y riesgo, ¿cómo se llaman los elementos de alto valor y bajo riesgo?',['Quick wins','Pozos de dinero','Relleno','Spikes'],0,'Los quick wins aportan mucho beneficio y son fáciles: generan confianza rápida en el cliente.'],
  // t3-daily
  ['t3-daily','¿Cuál es el objetivo de la Daily Scrum?',['Informar al Scrum Master del avance individual de cada uno','Inspeccionar el avance hacia el Sprint Goal y adaptar el plan del día','Presentar el incremento terminado a los stakeholders clave','Estimar con Planning Poker las nuevas historias del backlog'],1,'La Daily es una charla entre pares para inspeccionar el avance hacia el Sprint Goal y ajustar el plan del día.'],
  ['t3-daily','¿Para quién es obligatoria la Daily Scrum?',['Para todo el Scrum Team y los stakeholders','Solo para el Scrum Master','Solo para los Developers','Solo para el Product Owner'],2,'Solo es obligatoria para los Developers; SM y PO son opcionales y participan si trabajan en ítems del Sprint.'],
  ['t3-daily','¿Cuál NO es una de las tres preguntas clásicas de la Daily?',['¿Qué hice ayer que ayudó al Sprint Goal?','¿Qué haré hoy para acercarnos al Sprint Goal?','¿Veo algún impedimento?','¿Cuántas horas he imputado esta semana?'],3,'Las tres preguntas se centran en el Sprint Goal y los impedimentos, no en control de horas.'],
  ['t3-daily','¿Cuándo se trabaja en eliminar los impedimentos detectados en la Daily?',['Después de la reunión, con ayuda del Scrum Master','Durante la Daily, alargándola lo necesario','En la Retrospectiva al final del Sprint','En la siguiente Sprint Planning'],0,'La Daily solo los identifica; el SM ayuda a eliminarlos después, para respetar los 15 minutos.'],
  ['t3-daily','¿Qué evidencia en un Burnup que la línea de «alcance total» suba de repente?',['Que el equipo va adelantado respecto a la previsión','Scope creep: se ha añadido trabajo a mitad de ciclo','Que se han terminado varias historias de golpe','Que las historias se habían sobreestimado al inicio'],1,'El Burnup compara completado frente a alcance total; si el alcance sube de golpe, se ha añadido trabajo (scope creep).'],
  ['t3-daily','¿Qué uso principal asigna el temario al Burnup Chart?',['Herramienta táctica de los Developers en la Daily','Medición del desempeño individual','Herramienta estratégica para negociar con PO y stakeholders','Cálculo del coste financiero'],2,'El Burndown es táctico (Developers, Daily) y el Burnup es estratégico (negociar con PO y stakeholders).'],
  // t3-review-retro
  ['t3-review-retro','¿Cuál es el timebox máximo de la Sprint Review?',['15 minutos','3 horas fijas','2 horas por semana de Sprint','1 hora por semana de Sprint'],3,'Review: 1 h por semana (máx. 4 h en un Sprint de un mes). 2 h por semana es la Planning.'],
  ['t3-review-retro','¿Quiénes participan en la Sprint Review?',['El Scrum Team completo y los stakeholders clave','Solo el Product Owner y el cliente que paga','Solo los Developers que han construido el incremento','Solo el Scrum Master y la dirección de la empresa'],0,'En la Review participa todo el Scrum Team y los stakeholders clave (clientes, usuarios, directivos).'],
  ['t3-review-retro','¿Cuál es la principal salida de la Sprint Retrospective?',['El Product Backlog actualizado y repriorizado','Un plan de acción con mejoras priorizadas','Un Incremento terminado y potencialmente desplegable','La estimación en puntos de las nuevas historias'],1,'La Retro produce un plan de acción (con responsable y fecha para las principales). El backlog repriorizado es salida de la Review.'],
  ['t3-review-retro','¿Cuál es el timebox máximo de la Retrospectiva según la Guía Scrum, para un Sprint de un mes?',['1 hora','8 horas','3 horas','15 minutos'],2,'Máximo 3 h para un Sprint de un mes, proporcionalmente menos en Sprints más cortos.'],
  ['t3-review-retro','¿Qué es el refinamiento del backlog (grooming)?',['Un evento formal de la Guía que siempre se celebra justo a mitad de Sprint','La reunión de cierre del proyecto en la que se hace el post-mortem','La revisión del código y de las pruebas antes de desplegar en producción','Una actividad continua para desglosar, estimar y clarificar ítems'],3,'Es una actividad colaborativa y continua; su objetivo es que los próximos ítems cumplan la DoR para un Planning ágil.'],
  ['t3-review-retro','¿Qué significa en Scrum la frase «casi terminado = no terminado»?',['Que lo que no cumple la DoD aporta 0 % de valor entregado','Que el trabajo casi terminado cuenta como medio incremento','Que el PO puede aceptar trabajo incompleto','Que se alarga el Sprint hasta terminarlo'],0,'El Incremento es el único medidor real de progreso; lo que no está Done no se cuenta como valor entregado.'],
  ['t3-review-retro','En la Retrospectiva, ¿qué evita una dinámica estructurada como el pre-mortem o Start-Stop-Continue?',['Que se hable del producto técnico en lugar del proceso','Que hable siempre el HIPPO o el líder dominante','Que participen los Developers más junior del equipo','Que se generen demasiadas acciones de mejora a la vez'],1,'Estas estructuras obligan a que todos participen y evitan la opinión de la persona mejor pagada (HIPPO).'],
  ['t3-review-retro','¿Qué característica del Incremento significa que está técnicamente listo para producción aunque negocio decida esperar?',['Integrado con lo anterior','Usable por el usuario final','Potencialmente desplegable','Terminado según la DoD'],2,'Potencialmente desplegable = listo para salir a producción. Integrado = no rompe lo anterior; Usable = inspeccionable y funcional.']
 ],
 oficial:[
  ['t3-planning','¿Cuál es el resultado principal (output) que se debe obtener al finalizar el Sprint Planning?',['Un incremento de producto terminado','El diagrama de Gantt del proyecto','El Product Backlog completo y estimado','El Sprint Backlog (Objetivo + Ítems seleccionados + Plan)'],3,'El output del Sprint Planning es el Sprint Backlog: Sprint Goal + ítems seleccionados + plan de tareas. El incremento es el resultado del Sprint, el Gantt no es de Scrum y el Product Backlog nunca está completo.'],
  ['t3-principios','Según la regla del Time-boxing, ¿qué sucede si se acaba el tiempo de una reunión y no se ha terminado de hablar todo?',['Se cancela el Sprint','Se termina la reunión','El Scrum Master decide si dar 15 minutos extra','Se extiende la reunión hasta terminar los puntos pendientes'],1,'El tiempo es una restricción fija, no elástica: la reunión se termina y lo pendiente se reduce o se trata en otro momento. Ni se extiende ni el SM concede prórrogas, y cancelar el Sprint solo lo puede hacer el PO por otros motivos.'],
  ['t3-artefactos','¿Cuál es la característica indispensable para que un trabajo se considere un «Incremento» válido al final del Sprint?',['Que cumpla con la «Definition of Done» (DoD)','Que se hayan completado todas las tareas del Sprint Backlog','Que el cliente lo haya probado en producción','Que esté aprobado por el CEO'],0,'La DoD es el compromiso del Incremento: si no la cumple, no es Incremento. Completar todas las tareas, que el cliente lo pruebe o que lo apruebe el CEO no son requisitos.'],
  ['t3-review-retro','¿Cuál es la diferencia fundamental entre la Sprint Review y la Sprint Retrospective?',['La Review mira al Producto; la Retro mira al Proceso y las Personas','En la Review se buscan culpables y en la Retro se celebra','La Review es para el Product Owner y la Retro para el Scrum Master','La Review es opcional y la Retro es obligatoria'],0,'La Review inspecciona el Incremento con los stakeholders; la Retro inspecciona cómo trabaja el equipo. En ninguna se buscan culpables, ambas son del Scrum Team completo y ambas son obligatorias.'],
  ['t3-daily','¿Para qué sirve principalmente el gráfico «Burndown Chart»?',['Para medir el coste financiero del proyecto','Para ver cuánto trabajo falta y si llegaremos a tiempo','Para evaluar el desempeño individual de cada desarrollador','Para añadir nuevas tareas al Sprint'],1,'El Burndown muestra el trabajo restante a lo largo del tiempo: si la línea va por encima de la diagonal, hay retraso. No mide costes ni personas.'],
  ['t3-po','¿Quién es la única persona responsable de priorizar el valor del negocio?',['El Scrum Master','El Equipo de Desarrolladores','El Product Owner','El Stakeholder principal'],2,'El PO es el único responsable de gestionar y ordenar el Product Backlog para maximizar el valor. Los stakeholders aportan necesidades, pero no priorizan.'],
  ['t3-estimacion','En la estimación de historias de usuario, ¿quién tiene la autoridad para asignar los puntos de esfuerzo?',['El Product Owner','El Scrum Master','Equipo de Desarrollo','Los Stakeholders'],2,'Estima quien ejecuta: los Developers, nunca el PO. El SM modera el Planning Poker pero no vota.'],
  ['t3-valores','¿Cuál de los siguientes NO es uno de los cinco valores fundamentales de Scrum?',['Foco','Cohesión','Coraje','Compromiso'],1,'Los cinco valores son Compromiso, Foco, Apertura, Respeto y Coraje. La cohesión no figura entre ellos.'],
  ['t3-sm','(Pregunta de examen señalada en clase) ¿El Scrum Master asigna las tareas a los Developers?',['Sí, como líder del equipo reparte las tareas en la Sprint Planning','Solo cuando los Developers no se ponen de acuerdo','Nunca: los equipos se autogestionan y el SM se asegura de que nadie bloquee esa autogestión','Sí, pero solo las tareas de los Developers más junior'],2,'«NUNCA. En Scrum, los equipos se autogestionan. El Scrum Master se asegura de que nadie bloquee esa autogestión.» El SM es líder servicial, no jefe de proyecto.']
 ],
 glos:[
  ['Scrum','Marco de trabajo basado en heurística que ayuda a generar valor mediante soluciones adaptativas para problemas complejos. Es iterativo e incremental y empírico.','t3-intro'],
  ['Heurística','Técnica de indagación y descubrimiento: la solución se descubre por el camino, no se fija de antemano.','t3-intro'],
  ['Marco de trabajo','Estructura de reglas y límites flexibles que deja margen para decidir cómo aplicarlos (como el ajedrez), frente a la metodología, más prescriptiva.','t3-intro'],
  ['Método Rugby (holístico)','Nombre que Takeuchi y Nonaka (1986) dieron al enfoque en que el equipo avanza junto, como en una melé, frente a la carrera de relevos secuencial.','t3-intro'],
  ['Cynefin','Marco de Dave Snowden (IBM, 1999) que clasifica las situaciones en dominios claro, complicado, complejo, caótico y desorden según la relación causa-efecto.','t3-cynefin'],
  ['Dominio complejo','Dominio Cynefin donde el resultado es impredecible y la solución emerge probando (Probar → Percibir → Responder). Es donde vive Scrum.','t3-cynefin'],
  ['Control empírico','Toma de decisiones basada en la observación y la evidencia, apoyada en transparencia, inspección y adaptación.','t3-principios'],
  ['Transparencia, inspección y adaptación','Los tres pilares del empirismo: información visible y compartida, revisión frecuente y ajuste de decisiones para mejorar.','t3-principios'],
  ['SBOK','Scrum Body of Knowledge (SCRUMstudy): guía que plantea seis principios de Scrum, entre ellos time-boxing y auto-organización.','t3-principios'],
  ['Auto-organización','Principio por el que el equipo decide cómo hacer su trabajo, con liderazgo servicial y responsabilidad compartida.','t3-principios'],
  ['Time-boxing','Fijar una duración máxima e inamovible para cada evento; si no da tiempo, se reduce el alcance.','t3-principios'],
  ['Ley de Pareto','El 20 % de las funcionalidades suele aportar el 80 % del valor; justifica priorizar por valor.','t3-principios'],
  ['MVP','Producto Mínimo Viable: entrega funcional temprana que permite obtener feedback real del cliente.','t3-principios'],
  ['Valores de Scrum','Compromiso, Foco, Apertura, Respeto y Coraje (las letras S-C-R-U-M aparecen en ReSpeto, FoCo, CoRaje, AperTUra y CoMpromiso).','t3-valores'],
  ['Artefacto','Elemento físico o digital que garantiza la transparencia de la información clave: Product Backlog, Sprint Backlog e Incremento.','t3-artefactos'],
  ['Product Backlog','Lista ordenada y emergente de todo lo que necesita el producto; nunca está completa y la gestiona el PO.','t3-artefactos'],
  ['Product Goal','Compromiso del Product Backlog: estado futuro deseado del producto que da coherencia a sus elementos.','t3-artefactos'],
  ['Sprint Backlog','Sprint Goal + ítems del Product Backlog seleccionados por los Developers + plan de tareas.','t3-artefactos'],
  ['Sprint Goal','Compromiso del Sprint Backlog: objetivo que da sentido al Sprint y que se protege durante él.','t3-artefactos'],
  ['Incremento','Resultado del Sprint, utilizable y potencialmente desplegable, que suma lo hecho ahora y antes; debe cumplir la DoD.','t3-review-retro'],
  ['Scrum Team','Equipo formado por Product Owner, Scrum Master y Developers; 10 personas o menos según la Guía 2020.','t3-po'],
  ['Accountability','Término de la Scrum Guide 2020 para las responsabilidades del Scrum Team (PO, SM, Developers) en lugar de «roles».','t3-po'],
  ['Product Owner','Única persona responsable de gestionar el Product Backlog para maximizar el valor del producto; el «timón del barco».','t3-po'],
  ['Scrum Master','Líder servicial que vela por la correcta aplicación de Scrum, facilita eventos y causa la eliminación de impedimentos; no asigna tareas.','t3-sm'],
  ['Liderazgo servicial','Estilo de liderazgo (servant leadership) en el que el líder elimina obstáculos y el equipo decide cómo trabajar.','t3-sm'],
  ['Impedimento','Obstáculo que bloquea al equipo (burocracia, licencias, conflictos); se detecta en la Daily y el SM causa su eliminación.','t3-sm'],
  ['Developers','Profesionales autogestionados y transfuncionales que crean el Incremento y deciden el «cómo» técnico.','t3-developers'],
  ['Cross-functional (transfuncional)','Equipo que en conjunto tiene todas las habilidades para crear el producto sin depender de otros departamentos.','t3-developers'],
  ['Stakeholder','Persona o entidad con interés legítimo en el producto que no forma parte del Scrum Team; está involucrada, no comprometida.','t3-developers'],
  ['Product Vision Board','Herramienta visual (no oficial) de Roman Pichler para capturar visión, grupo objetivo, necesidades, producto, objetivos de negocio, competidores, ingresos, costes y canales.','t3-inicio'],
  ['Matriz de conocimiento','Herramienta complementaria que muestra el nivel de cada miembro por tecnología para formar equipos y detectar necesidades de formación.','t3-inicio'],
  ['Épica','Funcionalidad grande que no cabe en un Sprint y agrupa historias de usuario relacionadas.','t3-epicas'],
  ['Definition of Done (DoD)','Estándar de calidad compartido que debe cumplir todo entregable para considerarse terminado; compromiso del Incremento.','t3-epicas'],
  ['Release Planning','Planificación del lanzamiento: cronograma tentativo de entregas, duración del Sprint y frecuencia de lanzamiento.','t3-epicas'],
  ['Velocidad','Puntos de historia terminados por Sprint; sirve para planificar dentro del equipo, no para comparar equipos ni evaluar personas.','t3-epicas'],
  ['Historia de usuario','Descripción breve de una funcionalidad desde la perspectiva de quien la necesita: Como / Quiero / Para.','t3-historias'],
  ['3C','Card, Conversation y Confirmation: tarjeta breve, conversación PO-Developers y criterios de aceptación.','t3-historias'],
  ['Criterios de aceptación','Condiciones que debe cumplir una historia para que el PO la dé por válida; suelen escribirse en Gherkin.','t3-historias'],
  ['Gherkin','Formato Dado (contexto) / Cuando (acción) / Entonces (resultado) para escribir criterios de aceptación.','t3-historias'],
  ['INVEST','Criterio de calidad de historias: Independiente, Negociable, Valiosa, Estimable, Small (pequeña) y Testeable.','t3-historias'],
  ['Spike','Investigación acotada para obtener el conocimiento que falta cuando una historia no se puede estimar.','t3-historias'],
  ['Definition of Ready (DoR)','Acuerdo opcional (no está en la Scrum Guide) que indica cuándo una historia está lista para entrar en un Sprint.','t3-historias'],
  ['Puntos de historia','Unidad de esfuerzo relativo (complejidad, esfuerzo e incertidumbre), no de horas; la estiman los Developers.','t3-estimacion'],
  ['Escala Fibonacci','Secuencia 1, 2, 3, 5, 8, 13, 21… usada para estimar: a mayor tamaño, mayor incertidumbre.','t3-estimacion'],
  ['Planning Poker','Estimación por consenso en la que todos votan a la vez (salvo el moderador), se explican los votos extremos y se repite hasta acordar.','t3-estimacion'],
  ['Tarea','Unidad mínima de trabajo técnico de una historia (el «cómo»), de pocas horas o un día, identificada por el equipo.','t3-estimacion'],
  ['Capacidad','Horas efectivas del equipo en el Sprint tras descontar ausencias y reuniones, normalmente al 80 %.','t3-planning'],
  ['Sprint','Contenedor de tiempo fijo de un mes o menos donde ocurren todos los eventos y el trabajo para crear el Incremento.','t3-sprint'],
  ['Scope trimming','Recorte del alcance negociado con el PO, quitando lo de menor prioridad, cuando no se llega a tiempo.','t3-sprint'],
  ['Cancelación del Sprint','Decisión exclusiva del PO cuando el Sprint Goal queda obsoleto; es rara y traumática.','t3-sprint'],
  ['Sprint Planning','Evento inicial (máx. 2 h por semana) que responde por qué, qué y cómo y produce el Sprint Backlog.','t3-planning'],
  ['MoSCoW','Técnica complementaria de priorización: Must have, Should have, Could have y Won’t have.','t3-planning'],
  ['Matriz de valor y riesgo','Herramienta que ordena el trabajo: alto valor/alto riesgo primero, quick wins, relleno y evitar «pozos de dinero».','t3-planning'],
  ['Scope creep','Corrupción o crecimiento descontrolado del alcance; se ve en el Burnup y se previene con el «Won’t have».','t3-planning'],
  ['Daily Scrum','Evento diario de 15 minutos de los Developers para inspeccionar el avance hacia el Sprint Goal y adaptar el plan.','t3-daily'],
  ['Burndown Chart','Gráfico de trabajo restante frente al tiempo; encima de la diagonal indica retraso. Uso táctico.','t3-daily'],
  ['Burnup Chart','Gráfico de trabajo completado frente al alcance total; revela el scope creep. Uso estratégico.','t3-daily'],
  ['Refinamiento del backlog (grooming)','Actividad continua para desglosar, eliminar, estimar y clarificar ítems antes del siguiente Planning.','t3-review-retro'],
  ['Sprint Review','Evento al final del Sprint (máx. 1 h por semana) para inspeccionar el Incremento con stakeholders y actualizar el Product Backlog.','t3-review-retro'],
  ['Sprint Retrospective','Evento de cierre (máx. 3 h en Sprint de un mes) para mejorar el proceso; produce un plan de acción.','t3-review-retro'],
  ['Start-Stop-Continue','Dinámica de retrospectiva: qué empezar, qué dejar y qué seguir haciendo.','t3-review-retro'],
  ['HIPPO','Highest Paid Person’s Opinion: la opinión de la persona mejor pagada, que las dinámicas estructuradas evitan que domine.','t3-review-retro']
 ],
 des:[
  {q:'Explica por qué Scrum se considera un marco de trabajo empírico y relaciónalo con el dominio complejo de Cynefin.',sec:'t3-cynefin',m:'<p>Scrum es <b>empírico</b> porque decide a partir de la observación y la evidencia, no de predicciones detalladas al inicio. Se apoya en tres pilares: <b>transparencia</b> (la información relevante es visible), <b>inspección</b> (se revisa con frecuencia el avance) y <b>adaptación</b> (se ajusta el plan cuando algo se desvía).</p><p>Esto encaja con el <b>dominio complejo</b> de Cynefin (Snowden, 1999), en el que la relación causa-efecto solo se ve a posteriori y la forma de actuar es <b>Probar → Percibir → Responder</b> (<em>emergent practice</em>). Cada Sprint es un experimento seguro: se construye un incremento, se inspecciona en la Review y la Retro, y se adapta el backlog y el proceso. Por eso Scrum es útil donde no se puede planificar todo al principio, aunque no es la única opción.</p>'},
  {q:'Describe las responsabilidades del Product Owner, el Scrum Master y los Developers, y explica por qué el Scrum Master nunca asigna tareas.',sec:'t3-sm',m:'<p>El <b>Product Owner</b> es el único responsable de gestionar el Product Backlog para maximizar el valor: traduce necesidades en historias, prioriza por valor y valida los criterios de aceptación. Es el «timón».</p><p>El <b>Scrum Master</b> es un líder servicial: facilita los eventos y sus timeboxes, entrena al equipo en autogestión, protege de interrupciones (escudo), hace que todo fluya (aceite) y causa la eliminación de impedimentos.</p><p>Los <b>Developers</b> son autogestionados y transfuncionales: deciden el «cómo», estiman y construyen el Incremento.</p><p>El SM <b>nunca asigna tareas</b> porque eso rompería la autogestión, principio básico de Scrum. Su papel es justo el contrario: asegurarse de que nadie bloquee la capacidad del equipo de organizarse.</p>'},
  {q:'Explica el Sprint Planning: sus tres preguntas, quién decide qué y cuál es su resultado.',sec:'t3-planning',m:'<p>El Sprint Planning abre el Sprint (máx. 2 h por semana) con todo el Scrum Team y responde tres preguntas:</p><ol><li><b>¿Por qué es valioso el Sprint?</b> El PO propone cómo aumentar el valor y se define el <b>Sprint Goal</b>.</li><li><b>¿Qué se puede terminar?</b> Los Developers eligen ítems según su <b>capacidad</b>; el PO marca la prioridad, pero solo los Developers deciden cuánto entra.</li><li><b>¿Cómo se hará?</b> Los Developers desglosan las historias en tareas.</li></ol><p>El resultado es el <b>Sprint Backlog = Sprint Goal + ítems seleccionados + plan de tareas</b>. La estimación profunda de historias no se hace aquí, sino antes, en el refinamiento. Para negociar el alcance pueden usarse MoSCoW o la matriz valor/riesgo.</p>'},
  {q:'Compara la Sprint Review y la Sprint Retrospective: objetivo, participantes, timebox y resultado.',sec:'t3-review-retro',m:'<p>La <b>Sprint Review</b> inspecciona el <b>producto</b>: el Scrum Team presenta a los stakeholders clave el Incremento que cumple la DoD y se trabaja en colaboración, no como simple demo. Timebox: 1 h por semana de Sprint. Resultado: <b>Product Backlog actualizado y repriorizado</b> y probables objetivos del siguiente Sprint.</p><p>La <b>Sprint Retrospective</b> inspecciona el <b>proceso y las personas</b>: cómo nos comunicamos, qué herramientas fallaron. Solo el Scrum Team, en un espacio seguro donde se buscan causas raíz y no culpables. Timebox: máx. 3 h en un Sprint de un mes. Se celebra tras la Review y antes del siguiente Planning. Resultado: <b>plan de acción</b> con mejoras priorizadas, responsable y fecha (por ejemplo con Start-Stop-Continue).</p>'},
  {q:'¿Qué es una historia de usuario bien escrita? Explica su formato, la regla de las 3C, los criterios de aceptación y el criterio INVEST.',sec:'t3-historias',m:'<p>Una historia de usuario describe brevemente una funcionalidad desde la perspectiva de quien la necesita: <b>Como</b> [rol], <b>quiero</b> [acción], <b>para</b> [beneficio].</p><p>La regla de las <b>3C</b> recuerda que es una <b>Card</b> (recordatorio breve), que exige <b>Conversation</b> entre PO y Developers y que necesita <b>Confirmation</b> mediante criterios de aceptación. Estos definen el alcance, evitan ambigüedad y sirven de base para las pruebas; suelen redactarse en Gherkin (<b>Dado</b> contexto, <b>Cuando</b> acción, <b>Entonces</b> resultado).</p><p>Además debe cumplir <b>INVEST</b>: Independiente, Negociable, Valiosa, Estimable, pequeña (<em>Small</em>, menos del 20-25 % del Sprint) y Testeable. Si es demasiado grande, es una épica; si no se puede estimar, hace falta un spike.</p>'},
  {q:'¿Qué ocurre si durante el Sprint el equipo no llega a tiempo, surge una urgencia externa o el Sprint Goal deja de tener sentido?',sec:'t3-sprint',m:'<p>La norma de partida es que la <b>calidad (DoD) y el tiempo (timebox) son fijos</b> y solo el <b>alcance</b> es flexible. Además, nadie añade trabajo directamente al equipo: todo pasa por el PO.</p><ul><li><b>No llegamos</b>: el equipo avisa pronto al PO y se negocia quitar lo de menor prioridad (<em>scope trimming</em>), sin bajar calidad ni alargar el Sprint.</li><li><b>Urgencia externa</b>: el SM protege al equipo e intenta posponerla; si es crítica, como un bug bloqueante, el PO decide qué sacar del Sprint Backlog.</li><li><b>Sprint Goal obsoleto</b>: solo el PO puede cancelar el Sprint, algo traumático y raro.</li></ul>'}
 ],
 scen:[
  {sec:'t3-developers', title:'¿De quién es la decisión?', desc:'Como en la dinámica de clase: decide qué rol es responsable de cada situación.', opts:['Product Owner','Scrum Master','Developers','Stakeholder'],
   cases:[
    ['Decidir el orden de los ítems del Product Backlog',0,'Priorizar para maximizar el valor es responsabilidad exclusiva del PO.'],
    ['Decidir cuántos puntos vale una historia',2,'Estima quien ejecuta: los Developers, nunca el PO.'],
    ['Conseguir que se resuelva la falta de licencias que bloquea al equipo',1,'El SM causa la eliminación de impedimentos.'],
    ['Decidir qué tecnología usar para implementar una historia',2,'El «cómo» técnico es de los Developers autogestionados.'],
    ['Cancelar el Sprint porque el Sprint Goal ha quedado obsoleto',0,'Solo el PO tiene esa potestad.'],
    ['Moderar el Planning Poker sin votar',1,'El SM es el moderador y no vota.'],
    ['Dar feedback sobre el incremento en la Sprint Review',3,'Los stakeholders evalúan los incrementos y aportan feedback.'],
    ['Articular las necesidades de negocio de alto nivel al PO',3,'Es una de las responsabilidades de los stakeholders.'],
    ['Repartirse las tareas del Sprint Backlog',2,'Las tareas las identifica y asigna el propio equipo; el SM nunca asigna tareas.'],
    ['Validar que una historia cumple sus criterios de aceptación',0,'La validación de criterios de aceptación corresponde al PO.'],
    ['Pedir al jefe de ventas que dirija su petición al PO en lugar de a un desarrollador',1,'Metáfora del escudo: el SM protege al equipo de interrupciones.']
   ]},
  {sec:'t3-sprint', title:'¿En qué evento ocurre?', desc:'Asigna cada situación al evento de Scrum en el que sucede.', opts:['Sprint Planning','Daily Scrum','Sprint Review','Sprint Retrospective'],
   cases:[
    ['Se define el Sprint Goal',0,'Primera pregunta del Planning: ¿por qué es valioso este Sprint?'],
    ['Los Developers dicen qué hicieron ayer para acercarse al Sprint Goal',1,'Es una de las tres preguntas clásicas de la Daily.'],
    ['Los stakeholders ven el incremento y dan feedback',2,'La Review inspecciona el producto con los interesados.'],
    ['El equipo aplica Start-Stop-Continue',3,'Dinámica típica de mejora del proceso en la Retro.'],
    ['Se descomponen las historias seleccionadas en tareas técnicas',0,'Tercera pregunta del Planning: ¿cómo se hará el trabajo?'],
    ['Se actualiza y reprioriza el Product Backlog con lo aprendido',2,'Es la salida principal de la Review.'],
    ['Se acuerda un plan de acción con responsable y fecha para mejorar la comunicación',3,'Salida de la Retrospectiva.'],
    ['Se detecta un impedimento que el SM ayudará a quitar después',1,'La Daily identifica impedimentos; se resuelven fuera de ella.'],
    ['Los Developers deciden cuánto trabajo cabe según su capacidad',0,'Segunda pregunta del Planning: ¿qué se puede terminar?'],
    ['Reunión de 15 minutos a la misma hora y en el mismo lugar',1,'Logística innegociable de la Daily.']
   ]},
  {sec:'t3-artefactos', title:'¿Artefacto, compromiso, evento o rol?', desc:'Clasifica cada elemento de Scrum en su categoría.', opts:['Artefacto','Compromiso','Evento','Rol'],
   cases:[
    ['Product Backlog',0,'Uno de los tres artefactos oficiales.'],
    ['Definition of Done',1,'Compromiso asociado al Incremento.'],
    ['Sprint Review',2,'Evento al final del Sprint.'],
    ['Scrum Master',3,'Accountability del Scrum Team.'],
    ['Sprint Goal',1,'Compromiso asociado al Sprint Backlog.'],
    ['Incremento',0,'Artefacto: resultado del Sprint.'],
    ['Daily Scrum',2,'Evento diario de 15 minutos.'],
    ['Product Goal',1,'Compromiso asociado al Product Backlog.'],
    ['Sprint Backlog',0,'Artefacto: ítems seleccionados + plan.'],
    ['Product Owner',3,'Accountability responsable del valor y del Product Backlog.'],
    ['Sprint Retrospective',2,'Evento de cierre para mejorar el proceso.'],
    ['Developers',3,'Accountability que construye el Incremento.']
   ]}
 ],
 slides:[
  [5,'t3-cynefin','Marco Cynefin de Dave Snowden: dominios claro, complicado, complejo y caótico, con el desorden en el centro.'],
  [15,'t3-intro','Relevos (Waterfall) frente a melé de rugby (Scrum): el equipo avanza junto.'],
  [20,'t3-principios','Control empírico: transparencia, inspección y adaptación.'],
  [35,'t3-valores','Los cinco valores de Scrum, que esconden la palabra SCRUM.'],
  [47,'t3-po','Accountabilities del Scrum Team y stakeholders fuera del equipo.'],
  [50,'t3-po','Funciones del Product Owner: qué construir, priorizar, optimizar el valor y asegurar el entendimiento del backlog.'],
  [67,'t3-inicio','Ciclo de vida de un proyecto Scrum, desde la visión hasta los Sprints.'],
  [73,'t3-inicio','Product Vision Board de ejemplo: MealPlanner.'],
  [79,'t3-epicas','Jerarquía épica, historia de usuario, tarea y subtarea.'],
  [102,'t3-estimacion','Estimación relativa de la dificultad de conducir vehículos, con el coche como referencia de 5 puntos.'],
  [114,'t3-estimacion','Cálculo del ROI como suma de valor de negocio entre suma de puntos de historia.'],
  [128,'t3-daily','Tablero de tareas del Sprint (Story, To Do, In Process, To Verify, Done).'],
  [130,'t3-daily','Burndown y Burnup Charts: trabajo restante frente a trabajo completado y alcance total.'],
  [144,'t3-artefactos','Resumen de la estructura de Scrum: Scrum Team, backlogs e incremento, y calidad (DoD/DoR).']
 ]
};
