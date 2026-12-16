/* Casos de clase del profesor: TurnoFácil (transcritos del PDF «Casos Metodologías Ágiles TurnoFácil»). */
CASOS.push(
{id:'cynefin-1', tipo:'cynefin', sec:'t3-cynefin', oficial:true, empresa:'TurnoFácil', titulo:'¿En qué dominio de Cynefin estamos?',
 enunciado:`<p>TurnoFácil es una app de citas para clínicas. Cuatro situaciones:</p><ol><li><b>A.</b> Calcular el IVA de las facturas de las clínicas: las reglas están fijadas por ley.</li><li><b>B.</b> Diseñar el buscador de huecos libres para clínicas con horarios muy distintos: hay varias soluciones válidas y se necesitan expertos.</li><li><b>C.</b> Averiguar si los pacientes aceptarán recordatorios de cita por WhatsApp: nadie sabe cómo reaccionarán.</li><li><b>D.</b> El sistema de reservas se cae un sábado a las 22:00 y se pierden las citas del lunes.</li></ol>`,
 partes:[
  {q:'a) Para cada situación indica el dominio de Cynefin y cómo se actúa.', sol:`<ul><li><b>A) Simple / Claro.</b> Percibir – Categorizar – Responder. Se aplica la mejor práctica (la ley fija las reglas).</li><li><b>B) Complicado.</b> Percibir – Analizar – Responder. Se consulta a expertos; hay varias buenas prácticas.</li><li><b>C) Complejo.</b> Probar – Percibir – Responder. Se experimenta con pruebas pequeñas y se aprende de los resultados.</li><li><b>D) Caótico.</b> Actuar – Percibir – Responder. Se actúa ya para estabilizar y después se analiza.</li></ul>`},
  {q:'b) ¿En cuál encaja mejor un enfoque ágil?', sol:`<p>Encaja mejor en <b>C (Complejo)</b>: iteraciones cortas y feedback. También ayuda en B.</p><p><em>Nota del documento: la diapositiva con la solución de este ejercicio no estaba en las fotos; esta solución es una propuesta basada en el marco Cynefin estándar, no la de la clase.</em></p>`}
 ],
 idea:'Ágil brilla en lo complejo: cuando no se sabe la respuesta, se prueba en pequeño y se aprende.'},

{id:'historias-1', tipo:'historias', sec:'t3-historias', oficial:true, empresa:'TurnoFácil', titulo:'Cancelar una cita desde la app',
 enunciado:`<p>Requisito del cliente: <b>«Los pacientes quieren poder cancelar una cita desde la app.»</b></p>`,
 partes:[
  {q:'a) Redáctalo como historia de usuario: Como…, quiero…, para…', sol:`<p><b>Como</b> paciente, <b>quiero</b> cancelar una cita desde la app, <b>para</b> liberar el hueco sin tener que llamar a la clínica.</p><p>Formato: Como [rol], quiero [acción], para [beneficio].</p>`},
  {q:'b) Escribe 2 criterios de aceptación con el formato Dado que – Cuando – Entonces.', sol:`<p><b>Criterio 1:</b> Dado que mi cita es dentro de más de 24 h, Cuando pulso Cancelar y confirmo, Entonces la cita desaparece de mi agenda y el hueco queda libre.</p><p><b>Criterio 2:</b> Dado que mi cita es dentro de menos de 24 h, Cuando pulso Cancelar, Entonces la app me avisa de la posible penalización y pide confirmación.</p>`},
  {q:'c) Comprueba INVEST: ¿qué letra podría fallar si no acotas la historia?', sol:`<p>Pequeña (<b>S</b>mall) y Estimable (<b>E</b>) solo si se limita a cancelar. Si incluye reprogramar o reembolsar, se divide en otra historia.</p><p><b>Las 3C:</b> Card: la frase. Conversation: la política de 24 h con la clínica. Confirmation: los criterios.</p>`}
 ],
 pista:'Piensa qué debería pasar si se cancela con menos de 24 horas de antelación.',
 idea:'Una historia = rol + acción + beneficio, con criterios comprobables y lo bastante pequeña para un sprint.'},

{id:'kanban-1', tipo:'kanban', sec:'t2-wip', oficial:true, empresa:'TurnoFácil', titulo:'El tablero de TurnoFácil hoy',
 enunciado:`<table class="stack"><thead><tr><th>Por hacer</th><th>Desarrollo</th><th>Revisión QA</th><th>Listo para desplegar</th><th>Hecho</th></tr></thead><tbody><tr><td>12</td><td>5</td><td>9</td><td>2</td><td>3</td></tr><tr><td>sin límite</td><td>4 desarrolladores</td><td>1 tester</td><td>sin límite</td><td>tarjetas por semana</td></tr></tbody></table>`,
 partes:[
  {q:'a) ¿Dónde está el cuello de botella y cómo lo sabes?', sol:`<p><b>Revisión QA.</b> 9 tarjetas esperan a 1 tester. El trabajo se acumula justo delante de la columna más lenta.</p>`},
  {q:'b) Propón un límite WIP para Desarrollo y otro para QA, y justifícalos con números.', sol:`<p>Desarrollo: <b>4</b> (una tarjeta por persona). QA: <b>3</b> (1 tester y margen para esperas). Listo para desplegar: 2. Otros valores valen si se justifican con la capacidad.</p><p>Qué hacer con las 9 de QA: <b>dejar de empezar y empezar a terminar</b>: los desarrolladores ayudan a testear hasta bajar del límite.</p>`},
  {q:'c) Tiempo medio por tarjeta ≈ tarjetas en curso ÷ tarjetas terminadas por semana. Calcúlalo ahora (Desarrollo + QA + Listo) y con tus límites.', sol:`<p>Ahora: (5 + 9 + 2) ÷ 3 = 16 ÷ 3 = <b>5,3 semanas</b>.</p><p>Con límites WIP: (4 + 3 + 2) ÷ 3 = 9 ÷ 3 = <b>3 semanas</b>.</p>`}
 ],
 idea:'Limitar el trabajo en curso reduce el tiempo de entrega sin trabajar más rápido.'},

{id:'scrum-1', tipo:'scrum', sec:'t3-daily', oficial:true, empresa:'TurnoFácil', titulo:'Un Sprint de 10 días en puntos de historia',
 enunciado:`<table class="stack"><thead><tr><th>Día</th><th>Completado</th><th>Alcance total</th></tr></thead><tbody><tr><td>1</td><td>0</td><td>40</td></tr><tr><td>3</td><td>6</td><td>40</td></tr><tr><td>5</td><td>12</td><td>40</td></tr><tr><td>6</td><td>14</td><td>48</td></tr><tr><td>8</td><td>22</td><td>48</td></tr><tr><td>10</td><td>30</td><td>48</td></tr></tbody></table>`,
 partes:[
  {q:'a) ¿Qué ha pasado el día 6? ¿Lo habríamos visto igual en un Burndown?', sol:`<p>El alcance sube de 40 a 48 puntos: <b>se añadió trabajo</b>. El <b>Burnup</b> lo muestra con la línea de alcance. En un Burndown solo verías una bajada más lenta y no sabrías si el equipo va lento o ha crecido el alcance.</p>`},
  {q:'b) ¿Cuántos puntos se han completado y cuál es la velocidad del Sprint?', sol:`<p>30 puntos completados de 48. La <b>velocidad del Sprint es 30</b>: solo cuenta lo que está terminado (Done).</p>`},
  {q:'c) Al Product Backlog le quedan 90 puntos en total, contando los no terminados. ¿Cuántos Sprints hacen falta y qué pasa con los puntos sin terminar?', sol:`<p>90 ÷ 30 = <b>3 Sprints</b> aproximadamente. Los 18 puntos sin terminar no cuentan: vuelven al Product Backlog, se reestiman y el Product Owner decide su orden.</p><p>Añadir alcance en pleno Sprint se negocia con el Product Owner sin poner en riesgo el Sprint Goal. La Retrospectiva sirve para ver por qué entró trabajo nuevo.</p>`}
 ],
 idea:'La velocidad solo cuenta lo Done; el Burnup separa «vamos lentos» de «ha crecido el alcance».'},

{id:'liderazgo-1', tipo:'liderazgo', sec:'t4-estilos', oficial:true, empresa:'TurnoFácil', titulo:'TurnoFácil crece',
 enunciado:`<p>Ya son 3 equipos (Pacientes, Clínicas y Pagos) y unas 20 personas. El CTO decide en persona todas las prioridades y revisa cada pull request; cuando no está, nadie decide. El equipo de Pagos, muy senior, quiere elegir su propia arquitectura.</p>`,
 partes:[
  {q:'a) ¿Qué estilo practica el CTO y qué riesgo tiene?', sol:`<p><b>Mando y control</b> (Management 1.0, autocrático permanente). Riesgo: cuello de botella; sin él nadie decide y el equipo pierde autonomía y motivación.</p>`},
  {q:'b) Elige un estilo de liderazgo para cada situación: (i) caída del servidor un sábado a las 22:00 y (ii) el equipo de Pagos decidiendo su arquitectura.', sol:`<p>(i) Caída del servidor: <b>autocrático</b>, decidir rápido y comunicar.</p><p>(ii) Pagos y su arquitectura: <b>delegar o laissez-faire con objetivos claros</b>. Delegar es un espectro, no todo o nada.</p>`},
  {q:'c) ¿Escalarías con LeSS, con SAFe o seguirías con Scrum por equipo? Justifícalo en dos líneas.', sol:`<p>Con 3 equipos y unas 20 personas SAFe es pesado. <b>LeSS (o Nexus)</b> escala Scrum con un único PO y un backlog; antes, reducir dependencias. Vale otra opción si se justifica.</p>`}
 ],
 idea:'Un estilo por situación y escalar solo si hace falta.'}
);
