DATA.T1={
 meta:{ico:'🧭', c:'#0f8f80', sub:'Qué es un proyecto, historia de la agilidad, VUCA, cascada vs ágil, Manifiesto y 5 pilares',
       cae:[
        'Los 4 valores del Manifiesto Ágil (2001) y qué se prioriza «sobre» qué',
        'Los 12 principios: entregas de 2 semanas a 2 meses, software funcionando como medida de progreso, simplicidad, equipos auto-organizados',
        'Cronología: Taylor (1891), Jidoka (1924), PDCA (1939), Kanban (1948), Royce (1970), Scrum (1986/1995), XP (1999), Manifiesto (2001)',
        'Lean: Muda, Kaizen y los 7 desperdicios',
        'Entorno VUCA (Volatilidad, Incertidumbre, Complejidad, Ambigüedad) y el embudo del conocimiento (Misterio → Heurística → Algoritmo)',
        'Cascada vs ágil: características de Waterfall, modelo en V, MVP, iterativo vs incremental, casos de uso vs historias de usuario',
        'Los 5 pilares de la filosofía ágil: foco, entendimiento compartido, óptimo global, lotes pequeños y orientación al valor y aprendizaje'
       ]},
 sec:[
  {id:'t1-proyecto', t:'Qué es un proyecto y problemas del desarrollo tradicional', h:`
<p>Un <b>proyecto</b> es una <b>actividad colaborativa, cuidadosamente planeada, para lograr un objetivo específico</b>. El temario lo define desde tres ángulos complementarios:</p>
<ul>
<li>Un <b>sistema temporal</b>, constituido por un <b>equipo</b>, para llevar a cabo una tarea específica bajo <b>restricciones de riesgo, tiempo y coste</b>.</li>
<li>Una <b>actividad humana que consume recursos</b>, con un <b>propósito definible y único</b>, en la que se <b>crea un entregable</b>.</li>
<li>En el <b>desarrollo de software</b>, un proyecto es el <b>desarrollo o ejecución de un sistema acordado con el cliente</b>.</li>
</ul>
<p>Hacemos proyectos a diario: organizar un viaje de una semana a Ibiza obliga a decidir qué acordar, qué organizar, qué es prioritario, en qué orden y qué requiere reserva o pago por adelantado.</p>
<h4>El ciclo de vida clásico de un proyecto de software</h4>
<ol class="pl">
<li><b>Preanálisis</b>: necesidades, estudio de viabilidad, alcance del sistema.</li>
<li><b>Análisis</b>: definición y análisis de requisitos.</li>
<li><b>Diseño</b>: clasificación de requisitos y arquitectura del software.</li>
<li><b>Desarrollo</b>: codificación, depuración y documentación (interna, externa y de usuario).</li>
<li><b>Pruebas</b>: pruebas de unidad y pruebas integrales.</li>
<li><b>Implantación</b>: instalación, entrenamiento y evaluación.</li>
<li><b>Mantenimiento</b>: mejoras, corrección de errores y nuevas funcionalidades.</li>
</ol>
<p>Toda gestión de proyectos se mueve dentro del <b>triángulo de hierro</b>: <b>coste, tiempo y alcance</b> en los vértices y la <b>calidad</b> en el centro. Si se tensa un vértice, se resienten los otros o la calidad.</p>
<h4>Problemas clásicos del desarrollo tradicional</h4>
<ul>
<li>Cambios de contexto y de alcance.</li>
<li>Aparecen retrasos → <b>no hay tiempo para pruebas</b>.</li>
<li>Planificaciones poco realistas.</li>
<li>Cliente poco involucrado y falta de comunicación.</li>
<li>Equipo poco motivado y nula flexibilidad.</li>
<li>El resultado <b>no es lo que esperaba el cliente</b>.</li>
</ul>
<div class="key">Resultado del enfoque tradicional mal aplicado: <b>equipo y cliente insatisfechos, tiempo y dinero perdidos</b>. De ahí nace la necesidad de la agilidad.</div>`},

  {id:'t1-historia', t:'Historia de las metodologías ágiles (1891-2001)', h:`
<p>Las <b>metodologías ágiles</b> son enfoques de gestión flexibles que buscan <b>entregar valor al cliente de forma rápida y continua</b>, dividiendo el trabajo en <b>ciclos cortos (iteraciones)</b> para adaptarse a los cambios sobre la marcha. Son una forma de gestionar proyectos de software de manera <b>evolutiva e incremental</b>.</p>
<p>No surgen de la nada: recogen más de un siglo de ideas de gestión de la producción.</p>
<table class="stack"><thead><tr><th>Año</th><th>Hito</th><th>Autor / origen</th></tr></thead><tbody>
<tr><td>1891</td><td>Administración científica del trabajo</td><td>Frederick Taylor</td></tr>
<tr><td>1924</td><td>Jidoka: automatización con un toque humano</td><td>Japón, Sistema de Producción Toyota (TPS)</td></tr>
<tr><td>1939</td><td>Ciclo PDCA de mejora continua</td><td>Walter Shewhart (difundido por Deming en Japón en 1951)</td></tr>
<tr><td>1948</td><td>Kanban («tarjeta señal»)</td><td>Taiichi Ohno, Toyota</td></tr>
<tr><td>1970</td><td>Modelo en cascada (Waterfall)</td><td>Paper de Winston Royce</td></tr>
<tr><td>1986</td><td>Primera aparición del término Scrum</td><td>Takeuchi y Nonaka, «The New New Product Development Game»</td></tr>
<tr><td>1988</td><td>Primera vez que se habla de «Lean»</td><td>John Krafcik, «Triumph of the Lean Production System»</td></tr>
<tr><td>1994</td><td>Informe sobre el fracaso de los proyectos de software</td><td>31,1 % cancelados · 52,7 % con sobrecostes/retrasos · 16,2 % exitosos</td></tr>
<tr><td>1995</td><td>Scrum se hace popular</td><td>Jeff Sutherland y Ken Schwaber, «The SCRUM Development Process»</td></tr>
<tr><td>1999</td><td>eXtreme Programming (XP)</td><td>Kent Beck: historias de usuario, integración continua, programación en parejas</td></tr>
<tr><td>2001</td><td>Manifiesto Ágil</td><td>17 agilistas: 4 valores y 12 principios</td></tr>
</tbody></table>
<h4>Detalles que conviene saber</h4>
<ul>
<li><b>Taylor</b>: división del trabajo en tareas simples, selección científica de los trabajadores y formación especializada, productividad mediante <b>control y supervisión</b>. Es el punto de partida «anti-ágil».</li>
<li><b>PDCA</b> (Plan-Do-Check-Act, en español PHVA: Planificar-Hacer-Verificar-Actuar): ciclos cortos de mejora continua y trabajo <b>iterativo e incremental</b>. Shewhart lo creó en 1939 aplicando el método científico a la producción en cadena; Deming presentó en 1951 en Japón una pequeña modificación, el <b>ciclo de Deming</b>.</li>
<li><b>Kanban</b> permitió mantener los inventarios «en línea» con lo necesario, generando grandes avances en la manufactura.</li>
<li><b>Royce (1970)</b>: el propio paper que se cita como origen de la cascada advierte de que aplicarla tal cual <b>invita al fracaso</b>.</li>
<li><b>Scrum</b> toma su nombre de la <b>melé del rugby</b>.</li>
</ul>
<h4>¿Qué es hoy la agilidad?</h4>
<div class="key">En el desarrollo de software, agilidad es la «<b>generación de valor temprano, continuo y sostenible, capaz de responder de manera efectiva y eficiente al cambio</b>».</div>`},

  {id:'t1-lean', t:'Toyota, Jidoka y la filosofía Lean', h:`
<p>El origen de muchas ideas ágiles está en <b>Japón</b>, en el <b>Sistema de Producción Toyota (TPS)</b>. Tras la guerra mundial había <b>escasez de recursos</b>: a diferencia de las fábricas masivas de EE. UU., no podían permitirse desperdiciar nada.</p>
<p><b>Jidoka</b> («automatización con un toque humano», 1924) consiste en que la máquina o el operario <b>detienen la producción en cuanto detectan un defecto</b>, para no seguir fabricando piezas defectuosas.</p>
<h4>Definición de Lean</h4>
<p><b>Lean</b> es una <b>filosofía de gestión</b> enfocada en <b>crear el máximo valor para el cliente utilizando la menor cantidad de recursos posible</b>: eliminar aquello que no aporta valor y optimizar procesos <b>sin reducir la calidad</b>.</p>
<ul>
<li><b>Muda (desperdicio)</b>, el enemigo: cualquier actividad que consume recursos pero no aporta valor directo al cliente final. <em>Si el cliente no está dispuesto a pagar por ello, es desperdicio</em> (burocracia, esperas, defectos…).</li>
<li><b>Kaizen (mejora continua)</b>: pequeños cambios constantes para mejorar la eficiencia y la calidad.</li>
</ul>
<h4>Principios de Lean (según el temario)</h4>
<ul><li>Calidad</li><li>Detección de problemas al principio</li><li>Eliminar lo que no aporte valor</li><li>Mejora continua</li><li>Producir lo necesario</li><li>Flexibilidad</li><li>Compartir información</li></ul>
<h4>Los 7 desperdicios y su traducción al software</h4>
<table class="stack"><thead><tr><th>Desperdicio</th><th>En una fábrica</th><th>En desarrollo de software</th></tr></thead><tbody>
<tr><td>Inventario</td><td>Stock acumulado</td><td>Trabajo empezado y no terminado, código sin desplegar</td></tr>
<tr><td>Tiempo de espera</td><td>Piezas paradas</td><td>Esperar aprobaciones, entornos o respuestas del cliente</td></tr>
<tr><td>Defectos</td><td>Piezas defectuosas</td><td>Bugs y retrabajo</td></tr>
<tr><td>Sobreproducción</td><td>Fabricar más de lo pedido</td><td>Funcionalidades que nadie usa</td></tr>
<tr><td>Movimiento</td><td>Desplazamientos del operario</td><td>Cambios de contexto, saltar entre tareas</td></tr>
<tr><td>Transporte</td><td>Mover material</td><td>Traspasos (<em>handoffs</em>) entre equipos</td></tr>
<tr><td>Exceso de procesado</td><td>Pasos innecesarios</td><td>Documentación o burocracia que nadie lee</td></tr>
</tbody></table>
<p>La traducción al software es la que propone el propio profesor como ejercicio («¿cómo traducís cada desperdicio?»); la tabla recoge la interpretación habitual.</p>`},

  {id:'t1-vuca', t:'Embudo del conocimiento y entorno VUCA', h:`
<p>El <b>embudo del conocimiento</b> (<em>knowledge funnel</em>) es un modelo conceptual que describe cómo organizaciones e individuos <b>transforman problemas complejos y desconocidos en procesos eficientes y automatizados</b>. Tiene tres etapas:</p>
<ol class="pl">
<li><b>Misterio</b> (<em>Mystery</em>): no sabemos bien qué ocurre ni cómo resolverlo; muchas ideas dispersas.</li>
<li><b>Heurística</b> (<em>Heuristic</em>): reglas prácticas que funcionan razonablemente; empezamos a entender el problema.</li>
<li><b>Algoritmo</b> (<em>Algorithm</em>): el proceso está tan claro que se puede repetir o automatizar.</li>
</ol>
<p>A lo largo del embudo se pasa de priorizar la <b>validez</b> (<em>validity</em>: ¿resuelve el problema correcto?) a priorizar la <b>fiabilidad</b> (<em>reliability</em>: ¿se repite siempre igual?). Según la diapositiva, <b>más del 70 % del trabajo</b> de software está en las fases de misterio y heurística y <b>menos del 30 %</b> en la de algoritmo.</p>
<div class="key">El desarrollo de software «creó» la agilidad porque su naturaleza era distinta de la de un proyecto tradicional: la mayor parte del trabajo es exploración (misterio/heurística), no ejecución de un algoritmo conocido.</div>
<h4>¿Por qué es difícil salir del misterio? El entorno VUCA</h4>
<table class="stack"><thead><tr><th>Letra</th><th>Significado</th><th>Ejemplo del temario</th><th>Respuesta ágil</th></tr></thead><tbody>
<tr><td>V</td><td><b>Volatilidad</b>: el cambio es rápido e impredecible</td><td>Una librería de Python se actualiza y rompe tu código</td><td><b>Visión</b>: tener claro el objetivo final aunque cambie el camino</td></tr>
<tr><td>U</td><td><b>Incertidumbre</b> (<em>Uncertainty</em>): falta de predictibilidad</td><td>No sabemos si un modelo de ML tendrá un 60 % o un 90 % de precisión hasta entrenarlo</td><td><b>Entendimiento</b>: iterar, probar y obtener feedback rápido</td></tr>
<tr><td>C</td><td><b>Complejidad</b>: muchos factores interconectados</td><td>Un cambio rompe dos integraciones; si tocas una pieza no sabes qué más se romperá</td><td><b>Claridad</b>: simplificar la carga de trabajo, dividir en trozos pequeños</td></tr>
<tr><td>A</td><td><b>Ambigüedad</b>: falta de claridad en el significado, todo es interpretable</td><td>«Quiero que la app sea rápida»: ¿100 ms? ¿1 segundo?</td><td><b>Agilidad</b>: prototipar rápido para validar qué significaba «rápido»</td></tr>
</tbody></table>`},

  {id:'t1-cascada', t:'Metodologías tradicionales vs. ágiles: Waterfall y modelo en V', h:`
<p>La metodología <b>Waterfall</b> (en cascada) se basa en una <b>secuencia lineal de actividades</b>: <b>cada fase debe completarse antes de pasar a la siguiente</b> (requisitos → diseño → desarrollo → test → despliegue → mantenimiento).</p>
<h4>Características de Waterfall</h4>
<ul>
<li>Completamente <b>secuencial</b>.</li>
<li><b>Requisitos definidos desde el principio</b>.</li>
<li>Enfoque <b>basado en documentación</b>.</li>
<li><b>Poco margen para cambios</b>.</li>
<li>Énfasis en la <b>planificación inicial</b>.</li>
<li>Enfoque orientado a resultados.</li>
</ul>
<h4>Plan inicial vs. realidad</h4>
<p>El plan se dibuja como una línea recta; la realidad está llena de baches. El <b>coste de un cambio crece</b> a medida que avanza el proyecto: en Waterfall, <b>corregir un error al final es carísimo</b>; en Agile, como se revisa el producto <b>cada 2-4 semanas</b>, el coste es inferior.</p>
<h4>Importancia del feedback</h4>
<p>Los requisitos y necesidades de los usuarios cambian rápidamente: cambios de funcionalidad, de contexto, de alcance, de tecnología y presión del <b>TTM (Time To Market)</b>. Según el gráfico de la diapositiva, de las funcionalidades de un sistema típico el <b>45 % no se usa nunca</b>, el 19 % rara vez, el 16 % a veces, y solo un <b>20 % se usa siempre o a menudo</b>.</p>
<div class="key">Resultado: se dedica mucho esfuerzo a alcanzar objetivos que aportan muy poco valor.</div>
<h4>Otros errores típicos</h4>
<ul>
<li>No medir el avance o medirlo mal; no tener visión global del estado actual.</li>
<li><b>Añadir más personas creyendo que se irá más rápido</b>.</li>
<li>No hacer pruebas desde el principio.</li>
<li><b>Creer que estamos construyendo una casa en vez de software</b>.</li>
<li>Poca implicación del cliente; no obtener feedback.</li>
<li>Estimaciones sin técnicos; pérdida de foco; <b>no decir «no»</b>.</li>
<li>Herramientas inadecuadas para planificar.</li>
</ul>
<h4>Modelo en V: intentando mejorar Waterfall</h4>
<p>El <b>modelo en V</b> es una <b>evolución del modelo en cascada</b> que pone énfasis en la <b>Verificación y Validación</b>: cada fase de definición (requisitos, diseño, etc.) del lado izquierdo tiene una fase de prueba correspondiente en el lado derecho. Sigue siendo secuencial.</p>
<p>¿Existe alguna alternativa? Sí: la <b>gestión ágil</b>, un ciclo continuo de planificar, diseñar, desarrollar, probar, desplegar y revisar.</p>`},

  {id:'t1-manifiesto', t:'El Manifiesto Ágil: 4 valores y 12 principios', h:`
<p>En <b>2001</b>, <b>17</b> de las personas más relevantes del desarrollo ágil se reunieron para debatir y firmar el <b>Manifiesto Ágil</b> (agilemanifesto.org), que recoge <b>4 valores</b> y <b>12 principios</b>.</p>
<h4>Los 4 valores</h4>
<ol class="pl">
<li><b>Individuos e interacciones</b> sobre procesos y herramientas. Las herramientas ayudan, pero son las personas y su comunicación las que resuelven los problemas.</li>
<li><b>Software funcionando</b> sobre documentación extensiva. La documentación es útil, pero el único indicador real de progreso es el código que funciona.</li>
<li><b>Colaboración con el cliente</b> sobre negociación de contratos. El cliente no es un rival legal, sino un compañero con quien construimos la solución día a día.</li>
<li><b>Respuesta ante el cambio</b> sobre seguir un plan. Los planes son necesarios, pero adaptarse a la realidad aporta más valor que seguirlos ciegamente.</li>
</ol>
<div class="key">«Sobre» no significa «en lugar de»: los elementos de la derecha (procesos, documentación, contratos, planes) <b>también tienen valor</b>, pero se valoran más los de la izquierda.</div>
<h4>Los 12 principios</h4>
<ol class="pl">
<li><b>Satisfacción del cliente</b>: la mayor prioridad es satisfacerlo mediante la entrega temprana y continua de software con valor.</li>
<li><b>Cambios bienvenidos</b>, incluso en etapas tardías; el cambio se aprovecha como ventaja competitiva para el cliente.</li>
<li><b>Entrega frecuente</b> de software funcional, <b>entre dos semanas y dos meses</b>, con preferencia por el periodo más corto.</li>
<li><b>Colaboración diaria</b> entre responsables de negocio y desarrolladores durante todo el proyecto.</li>
<li><b>Colaboradores motivados</b>: darles el entorno y apoyo que necesitan y confiar en ellos.</li>
<li><b>Comunicación cara a cara</b>: el método más eficiente y efectivo de comunicar información.</li>
<li><b>Medición del avance</b>: el software funcionando es la medida principal de progreso.</li>
<li><b>Avance sostenido</b>: promotores, desarrolladores y usuarios deben poder mantener un ritmo constante de forma indefinida.</li>
<li><b>Atención a la excelencia</b> técnica y al buen diseño, que mejora la agilidad.</li>
<li><b>Simplicidad</b>: el arte de maximizar la cantidad de trabajo <b>no</b> realizado es esencial.</li>
<li><b>Equipos auto-organizados</b>: de ellos emergen las mejores arquitecturas, requisitos y diseños.</li>
<li><b>Mejora continua</b>: a intervalos regulares el equipo reflexiona sobre cómo ser más efectivo y ajusta su comportamiento.</li>
</ol>
<p>El conocimiento de los cuatro valores y los doce principios crea la <b>mentalidad ágil</b>, que después se concreta en prácticas de dirección de proyectos (Scrum, Kanban, XP…).</p>`},

  {id:'t1-beneficios', t:'Beneficios de las metodologías ágiles y entrega por MVP', h:`
<p>El temario resume los beneficios de la agilidad en <b>seis</b>:</p>
<table class="stack"><thead><tr><th>Beneficio</th><th>Cómo se consigue</th></tr></thead><tbody>
<tr><td><b>Calidad</b></td><td>Realizando pruebas desde el principio e iterando sobre el producto tras recibir feedback</td></tr>
<tr><td><b>Resultados</b></td><td>Entregando algo tangible y que aporte valor desde la primera iteración (MVP)</td></tr>
<tr><td><b>Flexibilidad</b></td><td>Permitiendo cambios de alcance, estimando y planificando de manera ágil</td></tr>
<tr><td><b>Mantenibilidad</b></td><td>Creando un software de calidad, con casos de prueba y una documentación asumible</td></tr>
<tr><td><b>Eliminación de riesgos</b></td><td>Validando cada entrega en sprints cortos y asegurando la calidad con casos de prueba</td></tr>
<tr><td><b>Motivación</b></td><td>Trabajando de manera conjunta con el cliente, viendo crecer el producto tras cada iteración</td></tr>
</tbody></table>
<h4>Etapas de entrega de un producto</h4>
<ul>
<li>En <b>Waterfall</b> el producto se construye de forma secuencial y <b>se entrega al final del proyecto</b>, cuando está listo con todas sus funcionalidades.</li>
<li>En <b>Agile</b> el producto se entrega en <b>varias iteraciones</b> como evoluciones de un <b>Producto Mínimo Viable (MVP)</b>, que, aunque al principio tiene funcionalidades limitadas, <b>aporta valor real</b> y permite obtener feedback del usuario desde el primer momento. A esto se le llama <b>construcción iterativa</b>.</li>
</ul>
<div class="key">El MVP no es «una parte del producto final», sino la versión más pequeña que ya resuelve el problema del usuario y permite aprender.</div>`},

  {id:'t1-iterativo', t:'Iterativo vs incremental y casos de uso vs historias de usuario', h:`
<h4>Iterativo, incremental o ambos</h4>
<ul>
<li><b>Incremental</b>: se construye el producto <b>por partes terminadas</b> que se van añadiendo (en el ejemplo de la Mona Lisa, se pinta acabado un trozo del cuadro y luego otro). Hasta el final no hay un todo completo.</li>
<li><b>Iterativo</b>: se construye <b>una versión completa pero tosca</b> y se va <b>refinando</b> en cada vuelta (boceto → cuadro coloreado → cuadro terminado).</li>
<li><b>Iterativo e incremental</b>: lo que buscan las metodologías ágiles; cada entrega añade valor <b>y</b> refina lo anterior.</li>
</ul>
<p>El ejemplo del coche lo ilustra: si entregamos <b>rueda → eje → chasis → coche</b>, el cliente no puede usar nada hasta el final (incremental puro, cliente enfadado). Si entregamos <b>monopatín → patinete → bicicleta → moto → coche</b>, cada versión ya sirve para desplazarse (MVP que evoluciona: iterativo e incremental, cliente cada vez más contento).</p>
<h4>Casos de uso vs. historias de usuario</h4>
<table class="stack"><thead><tr><th></th><th>Casos de uso (Waterfall)</th><th>Historias de usuario (Ágil)</th></tr></thead><tbody>
<tr><td>Qué son</td><td>Descripción de <b>todos los pasos</b> para realizar una acción; especificación de interacciones entre actores y sistema</td><td><b>Definición corta</b> de una funcionalidad que debe caber en una <b>nota adhesiva (post-it)</b></td></tr>
<tr><td>Enfoque</td><td>Especificación funcional extensa</td><td>El <b>valor</b> y la <b>conversación</b></td></tr>
<tr><td>Lenguaje</td><td>Técnico y detallado</td><td>Sencillo, entendible por equipo y cliente</td></tr>
</tbody></table>
<h4>Características de las historias de usuario</h4>
<ul>
<li>Siguen el patrón <b>«Como… quiero… para…»</b> (p. ej. «Como lector del blog quiero añadir comentarios a las entradas para mantenerme en contacto con los demás usuarios»).</li>
<li>Sirven para especificar requisitos.</li>
<li>Son <b>independientes</b> unas de otras, <b>pequeñas</b>, <b>estimables</b>, <b>verificables</b> una vez implementadas y <b>flexibles</b>.</li>
<li>Son <b>entendibles</b> y fomentan la comunicación.</li>
</ul>
<p>Las historias de usuario se popularizaron con <b>XP (Kent Beck, 1999)</b> y se estudiarán a fondo en temas posteriores.</p>`},

  {id:'t1-pilares', t:'Filosofía ágil: los 5 pilares', h:`
<p>La <b>filosofía ágil</b> —«generación de valor temprano, continuo y sostenible capaz de responder de manera efectiva y eficiente al cambio»— se sustenta en <b>cinco pilares</b>. No se limita a proyectos informáticos: tiene sentido en <b>cualquier proyecto situado en un entorno de alta incertidumbre</b>.</p>
<h4>Pilar 1: Foco</h4>
<p>Reducir las <b>distracciones</b> y el <b>número de actividades en paralelo</b> de cada persona, para reducir el coste temporal de volver a conectar la mente tras un <b>cambio de contexto</b>. Beneficios: más rendimiento, menos pérdidas por cambio de foco y menos desperdicio. Dinámica: <b>el juego de las columnas</b> (escribir 1-10, I-X y A-J columna a columna y luego fila a fila; la versión fila a fila, con cambios de contexto constantes, es más lenta).</p>
<h4>Pilar 2: Entendimiento compartido</h4>
<p>Mantener una <b>comunicación constante</b> entre todas las partes interesadas, asegurando el alineamiento entre el trabajo realizado y las expectativas de los demás. Beneficios: flexibilidad ante cambios imprevistos, más colaboración entre stakeholders y más probabilidad de cubrir las necesidades del cliente. (Dinámica: un dibujo ambiguo que cada uno interpreta de forma distinta.)</p>
<h4>Pilar 3: Óptimo global vs. óptimo local</h4>
<p>Priorizar el <b>óptimo del proyecto completo</b> por encima del óptimo de un miembro o de una actividad concreta. Requiere comunicación y entendimiento del problema. Beneficios: <b>más calidad</b> y <b>menos retrabajo</b> en las etapas finales.</p>
<h4>Pilar 4: Lotes pequeños</h4>
<p>Dividir el trabajo en <b>pequeños lotes (o MVPs)</b> que por sí solos generan valor y pueden hacerse en poco tiempo, adelantando la entrega de valor. Beneficios: menos tiempos de espera, valor temprano y feedback temprano. Dinámica: <b>el juego de las monedas</b> (<em>Agile Penny Game</em>).</p>
<h4>Pilar 5: Orientación al valor y aprendizaje</h4>
<p>Aceptar la <b>incertidumbre</b> y darse libertad para <b>aprender de aciertos y errores</b>, validando o rechazando <b>hipótesis de valor</b> con el <b>método experimental</b>, y orientar la organización a generar valor temprano gracias al aprendizaje del MVP. Beneficios: libertad para equivocarse <b>a pequeña escala</b> y aprendizaje orientado a generar valor. Dinámica: <b>Batalla Naval</b>.</p>
<div class="key">Batalla Naval: en <b>cascada</b> se juega con <b>1 iteración de 40 disparos</b> (solo al final se sabe qué barcos se hundieron); en <b>ágil</b>, con <b>40 iteraciones de 1 disparo</b>, aprendiendo del resultado de cada disparo para decidir el siguiente.</div>`}
 ],

 extra:{
  't1-proyecto':[
   {k:'slide',img:'t1_p6',cap:'Ciclo de vida en cascada de un proyecto de software y el triángulo de hierro (coste, tiempo, alcance; calidad en el centro).'},
   {k:'cards',items:[
    ['🎯','Objetivo específico','Un proyecto persigue un propósito definible y único y produce un entregable.'],
    ['⏳','Temporal','Tiene inicio y fin: es un sistema temporal, no una operación continua.'],
    ['👥','Equipo','Lo lleva a cabo un equipo, consumiendo recursos.'],
    ['⚠️','Restricciones','Riesgo, tiempo y coste limitan cómo se ejecuta.']
   ]},
   {k:'ejemplo',t:'El viaje a Ibiza como proyecto',h:'<p>Una semana en Ibiza exige acordar fechas, presupuesto y acompañantes; organizar vuelo, alojamiento y actividades; decidir qué es <b>prioritario</b> (el vuelo antes que el restaurante), en qué <b>orden</b> y qué requiere <b>reserva o pago por adelantado</b>. Es exactamente lo que hace un gestor de proyectos.</p>'},
   {k:'quiz',q:'Según el temario, ¿cuál es el resultado típico de los problemas del desarrollo tradicional?',o:['Mayor documentación y menos riesgo','Equipo y cliente insatisfechos, tiempo y dinero perdidos','Entregas más frecuentes pero de menor calidad','Más pruebas al final del proyecto'],a:1,e:'La diapositiva concluye: «Equipo y cliente insatisfechos. Tiempo y dinero perdido». Los retrasos precisamente eliminan el tiempo de pruebas.'}
  ],
  't1-historia':[
   {k:'timeline',items:[
    ['1891','Administración científica','<b>Frederick Taylor</b>: división del trabajo en tareas simples, selección científica y control y supervisión.'],
    ['1924','Jidoka','Automatización con un toque humano; nace en Japón con el <b>Sistema de Producción Toyota</b>.'],
    ['1939','Ciclo PDCA','<b>Walter Shewhart</b>; Deming lo lleva a Japón en 1951 (ciclo de Deming / PHVA).'],
    ['1948','Kanban','<b>Taiichi Ohno</b> en Toyota: «tarjeta señal» para mantener inventarios en línea.'],
    ['1970','Waterfall','Paper de <b>Winston Royce</b>, que advierte de que el modelo puro invita al fracaso.'],
    ['1986','Término Scrum','<b>Takeuchi y Nonaka</b>, «The New New Product Development Game»; analogía con el rugby.'],
    ['1988','Lean','<b>John Krafcik</b>, «Triumph of the Lean Production System».'],
    ['1994','Informe de fracasos','31,1 % cancelados, 52,7 % con sobrecoste o retraso, solo 16,2 % exitosos.'],
    ['1995','Scrum se populariza','<b>Sutherland y Schwaber</b>, «The SCRUM Development Process».'],
    ['1999','XP','<b>Kent Beck</b>: historias de usuario, integración continua, programación en parejas.'],
    ['2001','Manifiesto Ágil','17 agilistas firman <b>4 valores y 12 principios</b>.']
   ]},
   {k:'slide',img:'t1_p13',cap:'Ciclo de Deming (PDCA): Planear, Hacer, Verificar y Actuar. Shewhart (1939) y Deming (1951).'},
   {k:'slide',img:'t1_p18',cap:'Informe de 1994 sobre el fracaso de los proyectos de software: solo el 16,2 % terminó con éxito.'},
   {k:'trampa',h:'<p>No confundas autores: <b>Kanban</b> es de <b>Taiichi Ohno</b> (1948); el término <b>Scrum</b> aparece con <b>Takeuchi y Nonaka</b> (1986) pero lo <b>popularizan Sutherland y Schwaber</b> (1995); <b>XP</b> es de <b>Kent Beck</b> (1999); <b>Lean</b> como término es de <b>Krafcik</b> (1988). El PDCA lo <b>crea Shewhart</b>, aunque se conozca como ciclo de Deming.</p>'},
   {k:'quiz',q:'¿Quién publicó en 1986 el artículo en el que aparece por primera vez el término Scrum?',o:['Jeff Sutherland y Ken Schwaber','Kent Beck','Hirotaka Takeuchi e Ikujiro Nonaka','Winston Royce'],a:2,e:'«The New New Product Development Game» (1986) es de Takeuchi y Nonaka. Sutherland y Schwaber lo popularizan en 1995.'}
  ],
  't1-lean':[
   {k:'slide',img:'t1_p12',cap:'La casa del Sistema de Producción Toyota, los principios de Lean y los 7 desperdicios.'},
   {k:'cards',items:[
    ['📦','Inventario','Trabajo a medio hacer acumulado.'],
    ['⏱️','Tiempo de espera','Tareas paradas esperando algo o a alguien.'],
    ['🐞','Defectos','Errores que obligan a rehacer.'],
    ['🏭','Sobreproducción','Producir más de lo que se necesita.'],
    ['🚶','Movimiento','Desplazamientos o cambios innecesarios de la persona.'],
    ['🚚','Transporte','Mover material o información entre puntos.'],
    ['⚙️','Exceso de procesado','Hacer más pasos o más trabajo del que el cliente valora.']
   ]},
   {k:'clave',h:'<p><b>Muda</b> = desperdicio; <b>Kaizen</b> = mejora continua mediante pequeños cambios constantes; <b>Jidoka</b> = automatización con toque humano (parar ante un defecto). Regla de oro de Lean: <em>si el cliente no pagaría por ello, es desperdicio</em>.</p>'},
   {k:'quiz',q:'En Lean, ¿qué es «Muda»?',o:['La mejora continua por pequeños pasos','Cualquier actividad que consume recursos sin aportar valor al cliente','La tarjeta señal para controlar inventario','La parada automática de la línea ante un defecto'],a:1,e:'Muda es el desperdicio. Kaizen es la mejora continua, Kanban la tarjeta señal y Jidoka la parada ante defectos.'}
  ],
  't1-vuca':[
   {k:'slide',img:'t1_p25',cap:'Embudo del conocimiento: Misterio y Heurística suponen más del 70 % del trabajo; Algoritmo, menos del 30 %.'},
   {k:'steps',items:[
    ['Misterio','Problema desconocido; exploración, muchas hipótesis. Prima la validez.'],
    ['Heurística','Reglas prácticas que funcionan la mayoría de las veces.'],
    ['Algoritmo','Proceso conocido, repetible y automatizable. Prima la fiabilidad.']
   ]},
   {k:'mnemo',w:[
    ['V','olatilidad → Visión','El cambio es rápido e impredecible: mantén clara la meta aunque cambie el camino.'],
    ['U','ncertainty (Incertidumbre) → Entendimiento','No sabemos qué pasará: iterar, probar y pedir feedback rápido.'],
    ['C','omplejidad → Claridad','Muchas piezas conectadas: simplificar y dividir en trozos pequeños.'],
    ['A','mbigüedad → Agilidad','Todo es interpretable: prototipar rápido para validar el significado.']
   ]},
   {k:'trampa',h:'<p>La <b>U</b> de VUCA es <em>Uncertainty</em> = <b>Incertidumbre</b> (falta de predictibilidad), y su respuesta ágil es el <b>Entendimiento</b>. No confundas <b>Complejidad</b> (muchos factores interconectados) con <b>Ambigüedad</b> (el significado no está claro: «que sea rápida»).</p>'}
  ],
  't1-cascada':[
   {k:'slide',img:'t1_p28',cap:'Waterfall (fases encadenadas) frente a Agile (ciclo continuo plan-design-develop-test-deploy-review).'},
   {k:'compare',cols:[
    ['Waterfall (tradicional)','<ul><li>Secuencial: una fase tras otra</li><li>Requisitos cerrados al inicio</li><li>Basado en documentación</li><li>Poco margen para cambios</li><li>Entrega única al final</li><li>Errores tardíos muy caros</li></ul>'],
    ['Agile','<ul><li>Iterativo e incremental</li><li>Requisitos que evolucionan</li><li>Software funcionando sobre documentación</li><li>El cambio es bienvenido</li><li>Entregas frecuentes (MVP)</li><li>Revisión cada 2-4 semanas: errores baratos</li></ul>']
   ]},
   {k:'slide',img:'t1_p30',cap:'Plan inicial frente a realidad y curva del coste de los cambios a lo largo de las fases.'},
   {k:'slide',img:'t1_p33',cap:'Modelo en V: cada fase de definición tiene su fase de verificación y validación.'},
   {k:'trampa',h:'<p>El <b>modelo en V</b> <b>no es ágil</b>: es una evolución de la cascada centrada en verificación y validación, pero sigue siendo secuencial. Y añadir personas a un proyecto retrasado <b>no</b> lo acelera: es uno de los «errores típicos».</p>'}
  ],
  't1-manifiesto':[
   {k:'flip',items:[
    ['Valor 1','<b>Individuos e interacciones</b> sobre procesos y herramientas'],
    ['Valor 2','<b>Software funcionando</b> sobre documentación extensiva'],
    ['Valor 3','<b>Colaboración con el cliente</b> sobre negociación de contratos'],
    ['Valor 4','<b>Respuesta ante el cambio</b> sobre seguir un plan']
   ]},
   {k:'flip',items:[
    ['Principio 1','Satisfacción del cliente con entrega temprana y continua'],
    ['Principio 2','Cambios bienvenidos, incluso tarde'],
    ['Principio 3','Entrega frecuente: de 2 semanas a 2 meses'],
    ['Principio 4','Negocio y desarrollo colaboran a diario'],
    ['Principio 5','Individuos motivados: entorno, apoyo y confianza'],
    ['Principio 6','Comunicación cara a cara'],
    ['Principio 7','Software funcionando = medida principal de progreso'],
    ['Principio 8','Ritmo sostenible e indefinido'],
    ['Principio 9','Excelencia técnica y buen diseño'],
    ['Principio 10','Simplicidad: maximizar el trabajo no realizado'],
    ['Principio 11','Equipos auto-organizados'],
    ['Principio 12','Reflexión y ajuste a intervalos regulares']
   ]},
   {k:'mnemo',w:[
    ['I','ndividuos','Personas e interacciones sobre procesos y herramientas.'],
    ['S','oftware funcionando','Sobre documentación extensiva.'],
    ['C','olaboración con el cliente','Sobre negociación de contratos.'],
    ['R','espuesta al cambio','Sobre seguir un plan. Recuerda «ISCR».']
   ]},
   {k:'trampa',h:'<p>El Manifiesto <b>no</b> dice que la documentación, los contratos o los planes sobren: dice que se valoran <b>menos</b> que lo de la izquierda. El principio 3 habla de <b>2 semanas a 2 meses</b> (no de 2-4 semanas, que es la cadencia típica de revisión que menciona el temario). Y la medida principal de progreso es el <b>software funcionando</b>, no el porcentaje de tareas o documentos completados.</p>'}
  ],
  't1-beneficios':[
   {k:'cards',items:[
    ['✅','Calidad','Pruebas desde el principio e iteración tras el feedback.'],
    ['📈','Resultados','Algo tangible y con valor desde la primera iteración (MVP).'],
    ['🔀','Flexibilidad','Cambios de alcance asumibles; estimación y planificación ágil.'],
    ['🛠️','Mantenibilidad','Software de calidad, casos de prueba y documentación asumible.'],
    ['🛡️','Eliminación de riesgos','Cada entrega se valida en sprints cortos.'],
    ['💪','Motivación','Trabajo conjunto con el cliente viendo crecer el producto.']
   ]},
   {k:'slide',img:'t1_p45',cap:'Etapas de entrega: en Waterfall el producto llega al final; en Agile evoluciona desde un MVP que ya se puede usar.'},
   {k:'quiz',q:'¿Qué beneficio ágil se consigue «validando cada entrega en sprints cortos y asegurando la calidad con casos de prueba»?',o:['Motivación','Flexibilidad','Mantenibilidad','Eliminación de riesgos'],a:3,e:'Es la definición del temario de «Eliminación de riesgos». Mantenibilidad se refiere a software de calidad con documentación asumible.'}
  ],
  't1-iterativo':[
   {k:'slide',img:'t1_p46',cap:'Mona Lisa iterativa, incremental e iterativa-incremental; y el ejemplo del coche frente a monopatín-bici-moto-coche.'},
   {k:'compare',cols:[
    ['Incremental','Se añaden <b>piezas terminadas</b>. Hasta el final no hay producto usable (rueda → eje → chasis → coche).'],
    ['Iterativo','Se entrega una versión completa pero tosca que <b>se refina</b> en cada ciclo (boceto → color → detalle).'],
    ['Iterativo e incremental','Cada entrega <b>es usable y aporta más valor</b> (monopatín → patinete → bici → moto → coche). Es el enfoque ágil.']
   ]},
   {k:'mnemo',w:[
    ['I','ndependiente','No depende de otras historias.'],
    ['N','egociable','Flexible: se concreta conversando.'],
    ['V','aliosa','Aporta valor al usuario o cliente.'],
    ['E','stimable','El equipo puede estimar su esfuerzo.'],
    ['S','mall (pequeña)','Cabe en un post-it y en una iteración.'],
    ['T','estable','Se puede verificar una vez implementada.']
   ]},
   {k:'clave',h:'<p>El acrónimo <b>INVEST</b> (Bill Wake) no aparece con ese nombre en este tema, pero resume las características que da el profesor: independientes, flexibles, entendibles/valiosas, estimables, pequeñas y verificables.</p>'}
  ],
  't1-pilares':[
   {k:'slide',img:'t1_p51',cap:'La filosofía ágil y sus cinco pilares: óptimo global, entendimiento compartido, foco, lotes pequeños y orientación al valor y aprendizaje.'},
   {k:'cards',items:[
    ['🎯','Foco','Menos tareas en paralelo y menos cambios de contexto.'],
    ['🤝','Entendimiento compartido','Comunicación constante y alineamiento con los stakeholders.'],
    ['🌐','Óptimo global','El proyecto completo antes que el óptimo de una persona o fase.'],
    ['📦','Lotes pequeños','MVPs que generan valor por sí solos y se terminan rápido.'],
    ['🧪','Valor y aprendizaje','Hipótesis de valor validadas con el método experimental.']
   ]},
   {k:'compare',cols:[
    ['Batalla Naval en cascada','<b>1 iteración de 40 disparos</b>. Se dispara todo según el plan inicial y solo al final se sabe qué barcos se hundieron.'],
    ['Batalla Naval ágil','<b>40 iteraciones de 1 disparo</b>. Cada resultado (agua/tocado) es feedback para decidir el siguiente disparo y hundir barcos completos.']
   ]},
   {k:'ejemplo',t:'Reglas de la Batalla Naval',h:'<p>5 barcos (5, 4, 3, 3 y 2 bloques). Solo se gana dinero <b>hundiendo barcos completos</b>: 50.000 $ por bloque. Cada disparo cuesta 10.000 $ y hay que gastar todo el presupuesto. Los barcos van en horizontal o vertical y solo se tocan por los vértices. Moraleja: el valor solo llega cuando el entregable está completo, y aprender de cada disparo multiplica el retorno.</p>'},
   {k:'quiz',q:'¿Qué pilar se trabaja con el «juego de las columnas»?',o:['Lotes pequeños','Foco','Entendimiento compartido','Óptimo global'],a:1,e:'Rellenar las columnas fila a fila obliga a cambiar de contexto constantemente y tarda más: ilustra el pilar del foco. El juego de las monedas trabaja los lotes pequeños.'}
  ]
 },

 banco:[
  ['t1-proyecto','Según el temario, un proyecto puede definirse como:',['Una operación continua y repetitiva de la empresa, sin una fecha de fin prevista','Un sistema temporal con un equipo para una tarea concreta, con riesgo, tiempo y coste limitados','Un conjunto de procesos automatizados que se ejecutan de forma indefinida en el tiempo','Cualquier actividad empresarial que no requiere planificación previa ni consumir recursos'],1,'El proyecto es temporal y específico, con restricciones de riesgo, tiempo y coste. Las operaciones continuas no son proyectos.'],
  ['t1-proyecto','En el desarrollo de software, un proyecto es:',['La venta de licencias de software a varios clientes a la vez','El mantenimiento indefinido de un sistema ya en producción','El desarrollo o ejecución de un sistema acordado con el cliente','La redacción de toda la documentación técnica del sistema'],2,'Es la definición literal de la diapositiva: desarrollo o ejecución de un sistema acordado con el cliente.'],
  ['t1-proyecto','¿Qué elemento ocupa el centro del «triángulo de hierro» de la gestión de proyectos?',['El coste','El alcance','El tiempo','La calidad'],3,'Coste, tiempo y alcance están en los vértices; la calidad queda en el centro y se resiente si se tensan los vértices.'],
  ['t1-proyecto','¿Cuál de estos NO aparece entre los problemas clásicos del desarrollo tradicional?',['Exceso de feedback del cliente','Planificaciones poco realistas que no se cumplen','Cliente poco involucrado y falta de comunicación','Retrasos que eliminan el tiempo de pruebas'],0,'El problema es justo el contrario: cliente poco involucrado y falta de comunicación. El resto sí son problemas clásicos.'],
  ['t1-proyecto','En el ciclo de vida clásico de un proyecto de software, ¿en qué fase se realizan las pruebas de unidad y las pruebas integrales?',['Análisis','Pruebas','Implantación','Mantenimiento'],1,'Las pruebas de unidad e integrales se agrupan en la fase de Pruebas, entre Desarrollo e Implantación.'],
  ['t1-historia','¿Qué personaje y año se asocian a la administración científica del trabajo?',['Taiichi Ohno, 1948','Walter Shewhart, 1939','Kent Beck, 1999','Frederick Taylor, 1891'],3,'Taylor (1891): división del trabajo en tareas simples, selección científica y productividad por control y supervisión.'],
  ['t1-historia','El ciclo PDCA fue creado por:',['Edward Deming en 1951','Walter Shewhart en 1939','Taiichi Ohno en 1948','John Krafcik en 1988'],1,'Shewhart lo desarrolla en 1939; Deming lo modificó y presentó en Japón en 1951, de ahí el nombre de ciclo de Deming.'],
  ['t1-historia','¿Qué significa «Kanban»?',['Mejora continua','Desperdicio','Tarjeta señal','Automatización con toque humano'],2,'Kanban significa «tarjeta señal». Mejora continua es Kaizen, desperdicio es Muda y automatización con toque humano es Jidoka.'],
  ['t1-historia','¿Quién creó Kanban en Toyota en 1948?',['Taiichi Ohno','Hirotaka Takeuchi','Ken Schwaber','Winston Royce'],0,'Kanban es legado de Taiichi Ohno en Toyota.'],
  ['t1-historia','¿Qué tiene de curioso el paper de Winston Royce de 1970, considerado origen del modelo en cascada?',['Que proponía iteraciones cortas de dos semanas','Que lo firmaron 17 autores en una estación de esquí','Que introdujo por primera vez las historias de usuario','Que advertía de que aplicarlo tal cual invita al fracaso'],3,'El temario destaca que el propio paper dice que el modelo invita al fracaso.'],
  ['t1-historia','El término Scrum aparece por primera vez en 1986 como analogía con:',['El ajedrez','El rugby','La cadena de montaje','El béisbol'],1,'Takeuchi y Nonaka usan la melé (scrum) del rugby como metáfora del equipo que avanza unido.'],
  ['t1-historia','¿Quiénes publicaron en 1995 «The SCRUM Development Process», popularizando Scrum?',['Takeuchi y Nonaka','Shewhart y Deming','Jeff Sutherland y Ken Schwaber','Kent Beck y John Krafcik'],2,'Sutherland y Schwaber popularizan Scrum en 1995; Takeuchi y Nonaka acuñan el término en 1986.'],
  ['t1-historia','Según el informe de 1994 sobre proyectos de software, ¿qué porcentaje fue exitoso?',['16,2 %','31,1 %','52,7 %','70 %'],0,'16,2 % exitosos; 31,1 % cancelados y 52,7 % con sobrecostes o retrasos.'],
  ['t1-historia','Según el informe de 1994, el 52,7 % de los proyectos de software:',['Fueron cancelados','Fueron exitosos','Se entregaron antes de plazo','Se excedieron en costes y/o tiempo'],3,'El 52,7 % se excedió en coste o plazo; el 31,1 % fue cancelado.'],
  ['t1-historia','¿Qué metodología, creada por Kent Beck en 1999, introduce historias de usuario, integración continua y programación en parejas?',['eXtreme Programming (XP)','Kanban Method','Lean Manufacturing','Scrum Framework'],0,'XP es de Kent Beck (1999) y populariza esas prácticas técnicas.'],
  ['t1-historia','¿Cuántas personas firmaron el Manifiesto Ágil en 2001?',['12','4','17','5'],2,'17 agilistas firmaron el Manifiesto, que recoge 4 valores y 12 principios.'],
  ['t1-historia','¿Cuál es la definición de agilidad que da el temario?',['Generación de valor temprano, continuo y sostenible capaz de responder al cambio','Entregar el producto completo lo antes posible y de una sola vez','Trabajar sin planificación ni documentación para ganar velocidad','Seguir un plan detallado con la máxima eficiencia y control'],0,'Es la definición literal; las demás confunden agilidad con improvisación o con eficiencia en cascada.'],
  ['t1-historia','¿En qué año y por quién se habla por primera vez de «Lean»?',['1924, Toyota','1948, Taiichi Ohno','1970, Winston Royce','1988, John Krafcik'],3,'«Triumph of the Lean Production System» (Krafcik, 1988). Jidoka es de 1924 y Kanban de 1948.'],
  ['t1-lean','Según el temario, Lean es:',['Una herramienta de software para planificar y seguir los sprints','Una filosofía de gestión: máximo valor para el cliente con mínimos recursos','Un marco de roles, eventos y artefactos para equipos de desarrollo','Un modelo secuencial de fases con verificación y validación'],1,'Lean es una filosofía de gestión: máximo valor, mínimos recursos, sin reducir la calidad.'],
  ['t1-lean','¿Qué es Kaizen?',['Mejora continua mediante pequeños cambios constantes','El desperdicio acumulado en los procesos productivos','La tarjeta que señala la necesidad de reponer inventario','La parada de la producción al detectar un defecto'],0,'Kaizen = mejora continua con pequeños cambios para mejorar eficiencia y calidad.'],
  ['t1-lean','Según Lean, ¿cómo se reconoce un desperdicio (Muda)?',['Es cualquier tarea que se haga de forma manual','Es todo el trabajo que realiza el equipo de calidad','Es aquello por lo que el cliente no estaría dispuesto a pagar','Es cualquier gasto que supere el presupuesto aprobado'],2,'Muda es lo que consume recursos sin aportar valor directo al cliente: si no pagaría por ello, es desperdicio.'],
  ['t1-lean','¿Por qué nace el Sistema de Producción Toyota con obsesión por no desperdiciar?',['Por la escasez de recursos en Japón tras la guerra','Por imitar a las grandes fábricas masivas de EE. UU.','Por una ley japonesa de 1891 sobre productividad','Porque el desarrollo de software era demasiado caro'],0,'Tras la guerra había escasez de recursos y, a diferencia de las fábricas masivas de EE. UU., no podían desperdiciar nada.'],
  ['t1-lean','¿Cuál de estos NO es uno de los 7 desperdicios de Lean?',['Sobreproducción','Transporte','Exceso de procesado','Exceso de comunicación'],3,'Los 7 son inventario, tiempo de espera, defectos, sobreproducción, movimiento, transporte y exceso de procesado.'],
  ['t1-lean','Desarrollar funcionalidades que el cliente no ha pedido y que nadie usará es, en términos Lean, un ejemplo de:',['Movimiento','Sobreproducción','Transporte','Tiempo de espera'],1,'Producir más de lo necesario es sobreproducción; en software, funcionalidades que no se usan.'],
  ['t1-lean','¿Qué principio de Lean recoge el temario?',['Producir lo máximo posible para tener stock','Detección de problemas al principio','Planificar todo al inicio','Separar a quien diseña de quien ejecuta'],1,'Entre los principios Lean está la detección de problemas al principio; producir de más es justamente sobreproducción.'],
  ['t1-lean','Jidoka se traduce como:',['Producción en cadena masiva','Tarjeta señal de reposición','Automatización con un toque humano','Mejora continua por pasos'],2,'Jidoka (1924) es la automatización con un toque humano: parar ante un defecto para no producir piezas malas.'],
  ['t1-vuca','El embudo del conocimiento describe:',['Cómo se priorizan y ordenan los requisitos del cliente','Cómo lo complejo y desconocido se vuelve un proceso eficiente y automatizado','El flujo de las tareas a través de las columnas de un tablero Kanban','La correspondencia entre fases de definición y de prueba del modelo en V'],1,'Es un modelo conceptual de transformación del conocimiento: Misterio → Heurística → Algoritmo.'],
  ['t1-vuca','¿Cuál es el orden correcto de las etapas del embudo del conocimiento?',['Algoritmo → Heurística → Misterio','Heurística → Misterio → Algoritmo','Misterio → Algoritmo → Heurística','Misterio → Heurística → Algoritmo'],3,'Se parte del misterio, se llega a reglas prácticas (heurística) y finalmente a un algoritmo repetible.'],
  ['t1-vuca','Según la diapositiva del embudo, ¿qué proporción del trabajo de software está en las fases de misterio y heurística?',['Más del 70 %','Menos del 30 %','Exactamente el 50 %','Menos del 10 %'],0,'Más del 70 % del trabajo es exploración (misterio y heurística); el algoritmo supone menos del 30 %. Por eso el software «creó» la agilidad.'],
  ['t1-vuca','En VUCA, la «U» corresponde a:',['Utilidad (Usefulness)','Urgencia (Urgency)','Unidad (Unity)','Incertidumbre (Uncertainty)'],3,'U = Uncertainty, incertidumbre: falta de predictibilidad.'],
  ['t1-vuca','«No sabemos si un modelo de ML tendrá un 60 % o un 90 % de precisión hasta entrenarlo». ¿Qué componente VUCA ilustra?',['Volatilidad','Incertidumbre','Complejidad','Ambigüedad'],1,'Es el ejemplo de Incertidumbre del temario; su respuesta ágil es el Entendimiento (iterar y obtener feedback).'],
  ['t1-vuca','El cliente dice «quiero que la app sea rápida» sin concretar. ¿Qué respuesta ágil propone el temario?',['Visión: fijar el objetivo final','Claridad: dividir en trozos pequeños','Entendimiento: entrenar y medir','Agilidad: prototipar para validar'],3,'Es un caso de Ambigüedad, y su respuesta es Agilidad (prototipar para validar el significado).'],
  ['t1-vuca','¿Qué respuesta ágil corresponde a la Complejidad?',['Claridad: simplificar y dividir en trozos pequeños','Visión: tener claro el objetivo final del producto','Entendimiento: iterar, probar y pedir feedback','Agilidad: prototipar rápido para validar ideas'],0,'Complejidad → Claridad. Volatilidad → Visión; Incertidumbre → Entendimiento; Ambigüedad → Agilidad.'],
  ['t1-vuca','Una librería de Python se actualiza y rompe tu código. ¿Qué dimensión VUCA representa?',['Ambigüedad','Complejidad','Volatilidad','Incertidumbre'],2,'Volatilidad: el cambio es rápido e impredecible. La respuesta ágil es la Visión.'],
  ['t1-cascada','¿Cuál de estas es una característica de la metodología Waterfall?',['Requisitos que emergen y cambian durante el proyecto','Entregas de software funcionando cada dos semanas','Cada fase debe completarse antes de pasar a la siguiente','Equipos auto-organizados que deciden el diseño'],2,'Waterfall es una secuencia lineal: completamente secuencial, requisitos fijados al inicio y basada en documentación.'],
  ['t1-cascada','Según el temario, ¿por qué corregir un error es más barato en Agile que en Waterfall?',['Porque en Agile nunca se cometen errores de diseño','Porque se revisa cada 2-4 semanas y el error aflora pronto','Porque en Waterfall no se hace ningún tipo de prueba','Porque Agile prohíbe escribir documentación técnica'],1,'En Waterfall el error aparece al final y es carísimo; con revisiones cada 2-4 semanas se detecta antes y cuesta menos.'],
  ['t1-cascada','Según el gráfico de uso de funcionalidades, ¿qué porcentaje de funcionalidades de un sistema típico no se usa nunca?',['7 %','20 %','19 %','45 %'],3,'45 % nunca; 19 % rara vez; 16 % a veces; solo el 20 % siempre o a menudo.'],
  ['t1-cascada','¿Qué significa TTM, citado entre los cambios que hacen importante el feedback?',['Time To Market','Total Task Management','Team Time Measurement','Test To Maintenance'],0,'TTM = Time To Market, el tiempo necesario para llevar el producto al mercado.'],
  ['t1-cascada','¿Cuál de estos es uno de los «errores típicos» que señala el temario?',['Hacer pruebas desde el principio del proyecto','Decir «no» a peticiones que no aportan valor','Añadir personas creyendo que se irá más rápido','Implicar al cliente en las revisiones periódicas'],2,'Añadir personas a un proyecto no lo acelera necesariamente; las otras opciones son buenas prácticas.'],
  ['t1-cascada','El modelo en V es:',['Una metodología ágil basada en sprints de dos semanas','Una evolución de la cascada centrada en verificar y validar','Un tablero visual para limitar el trabajo en curso','Un ciclo de mejora continua propuesto por Deming'],1,'El modelo en V sigue siendo secuencial; cada fase de definición se empareja con su fase de verificación/validación.'],
  ['t1-cascada','«Creer que estamos construyendo una casa en vez de software» es un error porque:',['El software es siempre más barato que una casa','Las casas no necesitan planos ni planificación previa','En los proyectos de software no existe un cliente real','El software cambia y no admite un plan cerrado como una obra'],3,'El software vive en el misterio/heurística: los requisitos cambian y planificar todo al inicio como una obra lleva al fracaso.'],
  ['t1-manifiesto','¿Cuál de estos es uno de los cuatro valores del Manifiesto Ágil?',['Procesos y herramientas sobre individuos e interacciones','Seguir un plan sobre responder al cambio','Software funcionando sobre documentación extensiva','Negociación de contratos sobre colaboración con el cliente'],2,'Las otras tres invierten el orden del Manifiesto.'],
  ['t1-manifiesto','El Manifiesto valora «la colaboración con el cliente» por encima de:',['La negociación de contratos','La documentación extensiva','Los procesos y herramientas','Seguir un plan'],0,'Valor 3: colaboración con el cliente sobre negociación de contratos.'],
  ['t1-manifiesto','Según el principio 3, ¿cada cuánto se debe entregar software funcional?',['De dos semanas a dos meses, cuanto antes mejor','Cada día, al final de la jornada de trabajo','Una sola vez, al final de todo el proyecto','Cada seis meses, tras cerrar cada fase'],0,'El principio de entrega frecuente habla de dos semanas a dos meses, con preferencia por el plazo más corto.'],
  ['t1-manifiesto','¿Cuál es la medida principal de progreso según el Manifiesto Ágil?',['El número de horas trabajadas','El porcentaje de documentación completada','El cumplimiento del plan inicial','El software funcionando'],3,'Principio 7: el software funcionando es la medida principal de progreso.'],
  ['t1-manifiesto','«El arte de maximizar la cantidad de trabajo no realizado» define el principio de:',['Simplicidad','Excelencia técnica','Mejora continua','Avance sostenido'],0,'Principio 10: la simplicidad es esencial.'],
  ['t1-manifiesto','Según el Manifiesto, ¿de dónde emergen las mejores arquitecturas, requisitos y diseños?',['Del cliente','Del jefe de proyecto','De equipos auto-organizados','Del departamento de arquitectura'],2,'Principio 11: equipos auto-organizados.'],
  ['t1-manifiesto','¿Cuál es, según el Manifiesto, el método más eficiente y efectivo de comunicar información al equipo?',['El correo electrónico','La documentación formal','La herramienta de gestión de tickets','La conversación cara a cara'],3,'Principio 6: comunicación cara a cara.'],
  ['t1-manifiesto','El principio de «avance sostenido» implica que:',['El equipo hace horas extra al final de cada iteración para cumplir','Todos pueden mantener un ritmo constante de forma indefinida','El proyecto no tiene fecha de fin ni presupuesto cerrado','Solo se avanza cuando el cliente aprueba la documentación'],1,'Principio 8: ritmo sostenible e indefinido, sin picos de sobreesfuerzo.'],
  ['t1-manifiesto','¿Qué afirma correctamente sobre la palabra «sobre» en los valores del Manifiesto?',['Que los elementos de la derecha deben eliminarse del proyecto','Que ambos lados de cada valor importan exactamente lo mismo','Que lo de la derecha tiene valor, pero se valora más lo de la izquierda','Que solo se aplica a proyectos de software de gran tamaño'],2,'El Manifiesto no rechaza procesos, documentación, contratos o planes: los valora menos que sus equivalentes.'],
  ['t1-manifiesto','Según el principio 2, ¿cómo deben tratarse los cambios de requisitos en etapas tardías?',['Se rechazan para proteger el plan y el presupuesto','Se aceptan y se aprovechan como ventaja competitiva','Se aplazan siempre a una segunda fase del proyecto','Solo se aceptan si se firma un nuevo contrato'],1,'Cambios bienvenidos, incluso tarde: el cambio aporta ventaja competitiva al cliente.'],
  ['t1-beneficios','¿Qué es un MVP en el contexto del temario?',['La versión final del producto con todas sus funcionalidades','Un documento con todos los requisitos firmados al inicio','Una versión con funciones limitadas que ya aporta valor real','El miembro más valioso del equipo en cada iteración'],2,'Producto Mínimo Viable: funcionalidad limitada pero valor real y feedback temprano.'],
  ['t1-beneficios','¿Qué beneficio ágil se consigue «entregando algo tangible y que aporte valor desde la primera iteración»?',['Resultados','Mantenibilidad','Motivación','Flexibilidad'],0,'Es la definición del beneficio «Resultados», ligado al MVP.'],
  ['t1-beneficios','¿Cómo define el temario el beneficio de «Mantenibilidad»?',['Permitiendo cambios de alcance y planificando de manera ágil','Trabajando junto al cliente y viendo crecer el producto','Validando cada entrega en sprints cortos de pocas semanas','Con software de calidad, casos de prueba y documentación asumible'],3,'Mantenibilidad = calidad + casos de prueba + documentación asumible.'],
  ['t1-beneficios','A la entrega del producto en varias iteraciones como evoluciones de un MVP se le denomina:',['Construcción secuencial','Construcción iterativa','Modelo en V','Planificación inicial'],1,'El temario lo llama construcción iterativa, frente a la entrega única al final de Waterfall.'],
  ['t1-iterativo','Entregar rueda, luego eje, luego chasis y finalmente el coche es un ejemplo de enfoque:',['Incremental puro: nada es usable hasta el final','Iterativo e incremental guiado por un MVP útil','Basado en historias de usuario independientes','Lean, porque elimina todo el desperdicio'],0,'Cada pieza está terminada pero el cliente no puede usar nada hasta el final; el monopatín-bici-moto-coche sí es iterativo e incremental.'],
  ['t1-iterativo','En el ejemplo de la Mona Lisa, pintar primero un boceto completo y refinarlo en cada vuelta es un enfoque:',['Incremental','Secuencial','Iterativo','En V'],2,'Iterativo = versión completa pero tosca que se refina; incremental = añadir trozos terminados.'],
  ['t1-iterativo','¿Qué patrón siguen las historias de usuario?',['Dado – cuando – entonces','Actor – sistema – respuesta','Plan – hacer – verificar – actuar','Como – quiero – para'],3,'«Como [rol] quiero [funcionalidad] para [beneficio]». «Dado-cuando-entonces» es para criterios de aceptación.'],
  ['t1-iterativo','¿Qué técnica de requisitos se asocia habitualmente a Waterfall?',['Historias de usuario escritas en post-its','Casos de uso o especificaciones extensas','Tableros Kanban con límites de trabajo','Hipótesis de valor validadas con experimentos'],1,'En Waterfall se documentan casos de uso; en ágil, historias de usuario centradas en el valor y la conversación.'],
  ['t1-iterativo','¿Cuál de estas NO es una característica de las historias de usuario según el temario?',['Son pequeñas y caben en un post-it','Se pueden estimar y verificar al implementarlas','Describen todos los pasos entre actores y sistema','Son independientes unas de otras y flexibles'],2,'Describir todos los pasos e interacciones es propio de los casos de uso; la historia es una definición corta.'],
  ['t1-iterativo','Una historia de usuario debe poder escribirse en:',['Un documento de especificación','Una nota adhesiva (post-it)','Un diagrama UML','Un contrato'],1,'Es una definición corta, en lenguaje sencillo para equipo y cliente, que cabe en un post-it.'],
  ['t1-pilares','¿Cuál de estos NO es uno de los 5 pilares de la filosofía ágil?',['El foco y la reducción de cambios de contexto','Trabajar en lotes pequeños o MVPs','El entendimiento compartido con los stakeholders','Una planificación detallada al inicio'],3,'Los pilares son foco, entendimiento compartido, óptimo global, lotes pequeños y orientación al valor y aprendizaje.'],
  ['t1-pilares','El pilar del «foco» busca principalmente:',['Reducir distracciones y tareas en paralelo para evitar cambios de contexto','Aumentar el número de tareas simultáneas que lleva cada persona','Optimizar el rendimiento de cada fase del proceso por separado','Dividir todo el trabajo en MVPs que se entregan de forma temprana'],0,'El foco reduce la multitarea y el coste de reconectar la mente tras cambiar de contexto.'],
  ['t1-pilares','Priorizar el resultado del proyecto completo por encima del rendimiento de un miembro o de una actividad concreta corresponde al pilar de:',['Foco','Lotes pequeños','Óptimo global','Entendimiento compartido'],2,'Óptimo global vs. óptimo local; sus beneficios son más calidad y menos retrabajo final.'],
  ['t1-pilares','¿Qué dinámica utiliza el temario para el pilar de «lotes pequeños»?',['El juego de las columnas','La Batalla Naval por iteraciones','Un dibujo ambiguo para interpretar','El juego de las monedas (Penny Game)'],3,'El Penny Game muestra cómo los lotes pequeños reducen esperas y adelantan la entrega de valor.'],
  ['t1-pilares','En la Batalla Naval ágil, ¿cómo se juega?',['1 iteración de 40 disparos','40 iteraciones de 1 disparo','4 iteraciones de 10 disparos','Sin presupuesto limitado'],1,'Ágil = 40 iteraciones de 1 disparo, aprendiendo de cada resultado. Cascada = 1 iteración de 40 disparos.'],
  ['t1-pilares','El pilar de «orientación al valor y aprendizaje» genera conocimiento mediante:',['Validar o rechazar hipótesis de valor con el método experimental','Planificar todo el trabajo con detalle antes de empezar el proyecto','Supervisar estrictamente a los trabajadores para medir su rendimiento','Documentar de forma exhaustiva todos los requisitos del cliente'],0,'Se acepta la incertidumbre y se aprende validando hipótesis, equivocándose a pequeña escala.'],
  ['t1-pilares','¿Qué beneficio busca el pilar de «entendimiento compartido»?',['Menor retrabajo en las etapas finales del proyecto','Reducción de los tiempos de espera entre tareas','Más probabilidad de cubrir las necesidades del cliente','Menos cambios de contexto para cada trabajador'],2,'Comunicación constante y alineamiento con los stakeholders aumentan la probabilidad de acertar con lo que el cliente necesita.'],
  ['t1-pilares','Según el temario, la filosofía ágil:',['Solo sirve para proyectos informáticos y de software','Vale para cualquier proyecto en entorno de alta incertidumbre','Sustituye por completo a cualquier tipo de planificación','Solo se aplica en fábricas con producción en cadena'],1,'La diapositiva lo dice expresamente: no se limita a la informática, sino a cualquier entorno de alta incertidumbre.']
 ],

 oficial:[],

 glos:[
  ['Proyecto','Actividad colaborativa y planificada, temporal, con un objetivo específico y bajo restricciones de riesgo, tiempo y coste, que produce un entregable.','t1-proyecto'],
  ['Triángulo de hierro','Modelo de las restricciones de un proyecto: coste, tiempo y alcance en los vértices y la calidad en el centro.','t1-proyecto'],
  ['Metodologías ágiles','Enfoques de gestión flexibles que entregan valor al cliente de forma rápida y continua en ciclos cortos (iteraciones), adaptándose al cambio.','t1-historia'],
  ['Agilidad','Generación de valor temprano, continuo y sostenible capaz de responder de manera efectiva y eficiente al cambio.','t1-historia'],
  ['Administración científica','Enfoque de Frederick Taylor (1891): división del trabajo en tareas simples, selección científica y productividad por control y supervisión.','t1-historia'],
  ['Ciclo PDCA','Plan-Do-Check-Act (PHVA): ciclo iterativo de mejora continua creado por Shewhart (1939) y difundido por Deming en Japón (1951).','t1-historia'],
  ['Kanban','«Tarjeta señal»; sistema creado por Taiichi Ohno en Toyota (1948) para mantener los inventarios en línea con lo necesario.','t1-historia'],
  ['Scrum','Término acuñado por Takeuchi y Nonaka (1986) por analogía con la melé del rugby; popularizado por Sutherland y Schwaber en 1995.','t1-historia'],
  ['eXtreme Programming (XP)','Metodología ágil de Kent Beck (1999) que introduce historias de usuario, integración continua y programación en parejas.','t1-historia'],
  ['Manifiesto Ágil','Documento firmado en 2001 por 17 agilistas que recoge 4 valores y 12 principios del desarrollo ágil.','t1-manifiesto'],
  ['Sistema de Producción Toyota (TPS)','Sistema de fabricación japonés nacido de la escasez de posguerra, origen de Jidoka, Kanban y Lean.','t1-lean'],
  ['Jidoka','«Automatización con un toque humano» (1924): detener la producción al detectar un defecto.','t1-lean'],
  ['Lean','Filosofía de gestión que busca el máximo valor para el cliente con la menor cantidad de recursos, eliminando lo que no aporta valor sin reducir la calidad.','t1-lean'],
  ['Muda','Desperdicio: actividad que consume recursos sin aportar valor directo al cliente final.','t1-lean'],
  ['Kaizen','Mejora continua mediante pequeños cambios constantes en eficiencia y calidad.','t1-lean'],
  ['7 desperdicios','Inventario, tiempo de espera, defectos, sobreproducción, movimiento, transporte y exceso de procesado.','t1-lean'],
  ['Embudo del conocimiento','Modelo que describe cómo un problema pasa de Misterio a Heurística y a Algoritmo, de lo desconocido a lo automatizable.','t1-vuca'],
  ['VUCA','Volatilidad, Incertidumbre (Uncertainty), Complejidad y Ambigüedad: rasgos del entorno que dificultan salir del «misterio».','t1-vuca'],
  ['Waterfall (cascada)','Metodología tradicional de secuencia lineal: cada fase se completa antes de pasar a la siguiente, con requisitos fijados al inicio.','t1-cascada'],
  ['Modelo en V','Evolución del modelo en cascada que empareja cada fase de definición con una de verificación y validación.','t1-cascada'],
  ['TTM (Time To Market)','Tiempo necesario para llevar un producto al mercado; presión que obliga a obtener feedback pronto.','t1-cascada'],
  ['Mentalidad ágil','Forma de pensar que surge de conocer los 4 valores y 12 principios del Manifiesto y que se concreta en prácticas.','t1-manifiesto'],
  ['Equipo auto-organizado','Equipo que decide cómo hacer su trabajo; según el Manifiesto, de él emergen las mejores arquitecturas, requisitos y diseños.','t1-manifiesto'],
  ['Ritmo sostenible','Principio ágil: promotores, desarrolladores y usuarios deben poder mantener un ritmo constante indefinidamente.','t1-manifiesto'],
  ['MVP (Producto Mínimo Viable)','Versión del producto con funcionalidades limitadas que ya aporta valor real y permite obtener feedback desde el primer momento.','t1-beneficios'],
  ['Construcción iterativa','Entrega del producto en varias iteraciones como evoluciones de un MVP, frente a la entrega única al final.','t1-beneficios'],
  ['Incremental','Construcción añadiendo partes terminadas; el producto completo solo existe al final.','t1-iterativo'],
  ['Iterativo','Construcción de una versión completa pero tosca que se refina en cada ciclo.','t1-iterativo'],
  ['Caso de uso','Descripción de todos los pasos para realizar una acción y de las interacciones entre actores y sistema; típico de Waterfall.','t1-iterativo'],
  ['Historia de usuario','Definición corta de una funcionalidad, que cabe en un post-it, con el patrón «Como… quiero… para…».','t1-iterativo'],
  ['Foco','Pilar ágil: reducir distracciones y tareas en paralelo para evitar el coste del cambio de contexto.','t1-pilares'],
  ['Entendimiento compartido','Pilar ágil: comunicación constante y alineamiento entre el trabajo y las expectativas de los interesados.','t1-pilares'],
  ['Óptimo global','Pilar ágil: priorizar el óptimo del proyecto completo sobre el óptimo local de una persona o actividad.','t1-pilares'],
  ['Lotes pequeños','Pilar ágil: dividir el trabajo en pequeños lotes o MVPs que generan valor por sí solos y se completan rápido.','t1-pilares'],
  ['Hipótesis de valor','Suposición sobre lo que aportará valor, que se valida o rechaza mediante el método experimental.','t1-pilares'],
  ['Cambio de contexto','Paso de una tarea a otra que obliga a «reconectar» la mente y genera pérdidas de tiempo.','t1-pilares']
 ],

 des:[
  {q:'Explica los cuatro valores del Manifiesto Ágil y el significado de la palabra «sobre» en ellos.',sec:'t1-manifiesto',m:'<p>El Manifiesto Ágil (2001, 17 firmantes) valora: <b>individuos e interacciones</b> sobre procesos y herramientas, porque son las personas y su comunicación las que resuelven los problemas; <b>software funcionando</b> sobre documentación extensiva, ya que el único indicador real de progreso es el código que funciona; <b>colaboración con el cliente</b> sobre negociación de contratos, tratándolo como un compañero y no como un rival legal; y <b>respuesta ante el cambio</b> sobre seguir un plan, porque adaptarse a la realidad aporta más valor que seguir el plan a ciegas.</p><p>«Sobre» no significa «en lugar de»: procesos, documentación, contratos y planes siguen siendo útiles, pero se priorizan los elementos de la izquierda.</p>'},
  {q:'Compara el modelo Waterfall con el enfoque ágil en cuanto a requisitos, entrega y coste de los errores.',sec:'t1-cascada',m:'<p>Waterfall es una <b>secuencia lineal</b> en la que cada fase se completa antes de la siguiente, con <b>requisitos definidos desde el principio</b>, enfoque basado en documentación, poco margen para cambios y énfasis en la planificación inicial. El producto se entrega <b>al final</b>, por lo que un error detectado tarde es carísimo.</p><p>El enfoque ágil es <b>iterativo e incremental</b>: los requisitos evolucionan con el feedback, se entrega un <b>MVP</b> que crece en cada iteración y el producto se revisa cada <b>2-4 semanas</b>, de modo que los errores se detectan pronto y su coste es menor. Además evita invertir en funcionalidades que no se usan (el 45 % no se usa nunca).</p>'},
  {q:'Describe el entorno VUCA y la respuesta ágil a cada uno de sus componentes, con un ejemplo.',sec:'t1-vuca',m:'<p>VUCA describe cómo el entorno afecta al negocio y a los proyectos. <b>Volatilidad</b>: cambio rápido e impredecible (una librería se actualiza y rompe el código); se responde con <b>Visión</b>, teniendo clara la meta. <b>Incertidumbre</b>: falta de predictibilidad (no sabemos la precisión de un modelo de ML hasta entrenarlo); se responde con <b>Entendimiento</b>, iterando y obteniendo feedback. <b>Complejidad</b>: muchos factores interconectados (un cambio rompe dos integraciones); se responde con <b>Claridad</b>, simplificando y dividiendo el trabajo. <b>Ambigüedad</b>: todo es interpretable («que la app sea rápida»); se responde con <b>Agilidad</b>, prototipando rápido para validar el significado.</p>'},
  {q:'Resume la evolución histórica que desemboca en el Manifiesto Ágil, desde Taylor hasta 2001.',sec:'t1-historia',m:'<p>Parte de la <b>administración científica de Taylor (1891)</b>, basada en división del trabajo y control. En Japón, Toyota desarrolla <b>Jidoka (1924)</b>; Shewhart crea el <b>ciclo PDCA (1939)</b>, que Deming difunde en 1951; Taiichi Ohno crea <b>Kanban (1948)</b>. En 1970 el paper de <b>Royce</b> describe la cascada advirtiendo de su riesgo. En 1986 <b>Takeuchi y Nonaka</b> usan por primera vez «Scrum»; en 1988 <b>Krafcik</b> acuña «Lean». El informe de 1994 revela que solo el 16,2 % de los proyectos de software tenía éxito. Scrum se populariza en 1995 (<b>Sutherland y Schwaber</b>) y XP aparece en 1999 (<b>Kent Beck</b>). En 2001, 17 agilistas firman el <b>Manifiesto Ágil</b>.</p>'},
  {q:'Explica los cinco pilares de la filosofía ágil y las dinámicas con que se trabajaron en clase.',sec:'t1-pilares',m:'<p><b>Foco</b>: reducir distracciones y tareas en paralelo para evitar el coste del cambio de contexto (juego de las columnas). <b>Entendimiento compartido</b>: comunicación constante y alineamiento con los stakeholders (dibujo ambiguo). <b>Óptimo global</b>: priorizar el resultado del proyecto completo sobre el de una persona o fase, con más calidad y menos retrabajo. <b>Lotes pequeños</b>: dividir el trabajo en MVPs que generan valor y se terminan rápido, reduciendo esperas y adelantando feedback (juego de las monedas). <b>Orientación al valor y aprendizaje</b>: aceptar la incertidumbre y aprender validando hipótesis de valor (Batalla Naval: 40 iteraciones de 1 disparo frente a 1 iteración de 40).</p>'},
  {q:'¿Qué es Lean y cómo se traducen sus 7 desperdicios al desarrollo de software?',sec:'t1-lean',m:'<p><b>Lean</b> es una filosofía de gestión nacida en el Sistema de Producción Toyota que busca el <b>máximo valor para el cliente con los mínimos recursos</b>, eliminando el desperdicio (<b>Muda</b>) sin reducir la calidad y aplicando la mejora continua (<b>Kaizen</b>). Sus 7 desperdicios se traducen así: <b>inventario</b> = trabajo empezado sin terminar; <b>esperas</b> = bloqueos por aprobaciones o dependencias; <b>defectos</b> = bugs y retrabajo; <b>sobreproducción</b> = funcionalidades que nadie usa; <b>movimiento</b> = cambios de contexto; <b>transporte</b> = traspasos entre equipos; <b>exceso de procesado</b> = burocracia o documentación innecesaria.</p>'}
 ],

 scen:[
  {sec:'t1-cascada', title:'¿Ágil o tradicional (cascada)?', desc:'Clasifica cada práctica o afirmación según el enfoque al que corresponde.', opts:['Ágil','Tradicional'],
   cases:[
    ['Los requisitos se cierran al inicio y no se tocan.',1,'Requisitos definidos desde el principio: rasgo de Waterfall.'],
    ['Se entrega un MVP y se mejora en cada iteración.',0,'Construcción iterativa a partir de un MVP.'],
    ['El cliente solo ve el producto en la entrega final.',1,'En cascada el producto se entrega al final, completo.'],
    ['Se revisa el producto con el cliente cada 2-4 semanas.',0,'Revisión frecuente: el error se detecta pronto y es barato.'],
    ['El progreso se mide por los documentos de especificación aprobados.',1,'Enfoque basado en documentación; en ágil el progreso es software funcionando.'],
    ['Los requisitos se escriben como historias de usuario en post-its.',0,'Historias de usuario: valor y conversación.'],
    ['Cada fase debe completarse antes de pasar a la siguiente.',1,'Secuencia lineal, propia de Waterfall y del modelo en V.'],
    ['Un cambio de requisitos tardío se acoge como ventaja competitiva.',0,'Principio 2 del Manifiesto: cambios bienvenidos.'],
    ['Se documentan casos de uso con todos los pasos de interacción.',1,'Casos de uso y especificaciones extensas: Waterfall.'],
    ['El equipo se auto-organiza para decidir el diseño.',0,'Principio 11: equipos auto-organizados.']
   ]},
  {sec:'t1-vuca', title:'¿Qué letra de VUCA es?', desc:'Identifica qué dimensión del entorno VUCA describe cada situación.', opts:['Volatilidad','Incertidumbre','Complejidad','Ambigüedad'],
   cases:[
    ['Una actualización de una librería rompe el código de la noche a la mañana.',0,'Cambio rápido e impredecible.'],
    ['No sabremos la precisión del modelo de ML hasta entrenarlo.',1,'Falta de predictibilidad.'],
    ['Tocas un módulo y fallan dos integraciones que parecían independientes.',2,'Muchos factores interconectados.'],
    ['El cliente pide una app «rápida» sin decir cuánto.',3,'Significado poco claro, interpretable.'],
    ['Un competidor lanza un producto y el mercado cambia en semanas.',0,'Cambio rápido e impredecible del entorno.'],
    ['El cliente quiere un diseño «moderno» y cada persona lo entiende distinto.',3,'Ambigüedad: falta de claridad en el significado.'],
    ['No sabemos si los usuarios adoptarán la nueva funcionalidad.',1,'Incertidumbre sobre el resultado.'],
    ['El sistema depende de diez servicios externos que interactúan entre sí.',2,'Complejidad: muchas piezas conectadas.']
   ]},
  {sec:'t1-pilares', title:'¿Qué pilar ágil se aplica?', desc:'Relaciona cada práctica con el pilar de la filosofía ágil que mejor la representa.', opts:['Foco','Entend. compartido','Óptimo global','Lotes pequeños','Valor y aprendizaje'],
   cases:[
    ['Cada persona trabaja en una sola tarea a la vez y se evitan interrupciones.',0,'Reducir multitarea y cambios de contexto.'],
    ['Reuniones frecuentes con los stakeholders para alinear expectativas.',1,'Comunicación constante y alineamiento.'],
    ['El tester ayuda al desarrollador a terminar una historia en lugar de empezar otra prueba.',2,'Se prioriza el resultado del conjunto, no la eficiencia individual.'],
    ['Se divide un gran proyecto en entregas que aportan valor por sí solas en pocas semanas.',3,'Lotes pequeños o MVPs.'],
    ['Se lanza un experimento para validar si los usuarios pagarían por una función.',4,'Validación de hipótesis de valor con método experimental.'],
    ['En la Batalla Naval se decide cada disparo según el resultado del anterior.',4,'Aprendizaje iterativo para maximizar el valor.'],
    ['El juego de las monedas muestra que pasar las monedas de una en una entrega antes.',3,'Lotes pequeños reducen esperas.'],
    ['Se rellena una columna entera antes de pasar a la siguiente en el juego de las columnas.',0,'Trabajar sin cambiar de contexto es más rápido.'],
    ['Un dibujo ambiguo se interpreta de forma distinta por cada participante.',1,'Sin entendimiento compartido cada uno imagina algo distinto.'],
    ['No se optimiza una fase si eso provoca retrabajo al final del proyecto.',2,'Óptimo global frente a óptimo local.']
   ]}
 ],

 slides:[
  [6,'t1-proyecto','Ciclo de vida en cascada de un proyecto de software y triángulo de hierro.'],
  [12,'t1-lean','Casa del Sistema de Producción Toyota, principios Lean y los 7 desperdicios.'],
  [13,'t1-historia','Ciclo de Deming (PDCA) con Shewhart y Deming.'],
  [18,'t1-historia','Informe de 1994: 31,1 % cancelados, 52,7 % con desviaciones, 16,2 % exitosos.'],
  [25,'t1-vuca','Embudo del conocimiento: Misterio, Heurística y Algoritmo.'],
  [28,'t1-cascada','Waterfall frente a Agile.'],
  [30,'t1-cascada','Plan inicial frente a realidad y coste de los cambios.'],
  [33,'t1-cascada','Modelo en V: verificación y validación.'],
  [45,'t1-beneficios','Entrega en Waterfall frente a evolución por MVP en Agile.'],
  [46,'t1-iterativo','Iterativo, incremental e iterativo-incremental (Mona Lisa y coche).'],
  [51,'t1-pilares','Filosofía ágil y sus cinco pilares.']
 ]
};
