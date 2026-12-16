# Spec: contenido de UN tema para una web de apuntes (skill apuntes-html)

Quien te lanza rellena: asignatura **{ASIGNATURA}**, tema **{TN}** («{TITULO_TEMA}»), carpeta del curso **{CARPETA}**, material fuente **{FUENTES}** (texto extraído en {TXT}), PDF del que salen las diapositivas **{PDF}**, y material de exámenes/ejercicios si lo hay **{EXAMENES}**.

Escribes UN archivo JavaScript: `{CARPETA}/data/{TN}.js` con exactamente esta forma (sin `export`, sin `const`):

```js
DATA.T1={
 meta:{ico:'🧭', sub:'Subtítulo corto del tema (≤90 caracteres)',
       cae:['Qué suele caer en el examen 1','…' /* 5-7 puntos concretos */],
       nota:'Frase opcional que acompaña al subtítulo en la cabecera del tema'},  // el color lo pone la paleta aleatoria: NO pongas c
 sec:[ /* secciones del temario en orden del PDF */
  {id:'t1-manifiesto', t:'El Manifiesto Ágil: 4 valores y 12 principios', h:`<p>…</p>`},
 ],
 extra:{ /* bloques visuales que se pintan DEBAJO del html de cada sección (clave = id de sección) */
  't1-manifiesto':[ {k:'clave',h:'…'}, {k:'quiz',q:'…',o:['…','…','…','…'],a:2,e:'…'} ]
 },
 banco:[ /* preguntas tipo test de 4 opciones */
  ['t1-manifiesto','Enunciado…',['opción A','opción B','opción C','opción D'],1,'Explicación de por qué B es la correcta y por qué fallan las otras.'],
 ],
 oficial:[ /* SOLO las preguntas que el PDF trae literalmente en "Ejemplo preguntas cuestionario examen final" (si existen), mismo formato que banco, con la respuesta correcta que indique el PDF o, si no la indica, la correcta según el temario */ ],
 glos:[ ['Término','Definición de 1-2 frases','t1-manifiesto'] ],
 des:[ {q:'Pregunta abierta de desarrollo',sec:'t1-manifiesto',m:'<p>Respuesta modelo en HTML, 80-160 palabras</p>'} ],
 scen:[ /* mini-juegos clasificadores: se muestran como widget */
  {sec:'t1-manifiesto', title:'¿Valor ágil o tradicional?', desc:'Clasifica cada frase.', opts:['Ágil','Tradicional'],
   cases:[['Frase o situación…',0,'Explicación breve'], /* 8-12 casos */]}
 ],
 slides:[ [12,'t1-manifiesto','Pie de foto explicativo de la diapositiva 12'] ]
};
```

## Reglas de contenido
- Fuente: el texto extraído del material del tema. Sé fiel al temario del profesor: sus definiciones, listas, ejemplos, autores, fechas, cifras, nombres de técnicas y leyes. Puedes aclarar con conocimiento estándar de la materia siempre que no contradiga el material. Si el material dice algo distinto a la teoría estándar, manda el material (y lo señalas en un bloque `trampa`). Si añades algo que NO está en el material, dilo en tu respuesta final.
- Exámenes y ejercicios: si te pasan exámenes de años anteriores o preguntas de ejemplo, las de tu tema van a `oficial` (literales, con la respuesta que dé la fuente o, si no la da, la correcta según el temario) y te sirven de modelo de estilo para `banco`. Si hay ejercicios prácticos o numéricos, conviértelos en bloques `ejemplo` resueltos paso a paso (o `steps`) en su apartado, y crea preguntas de `banco` del mismo tipo con otros datos.
- Todo en español de España, claro y de estudio (no copia literal de diapositivas sueltas: redacta, organiza, completa frases cortadas).
- `sec[].id`: prefijo `t{N}-` + slug corto en minúsculas sin acentos (p.ej. `t3-roles-po`). Únicos.
- `sec[].h`: HTML. Puedes usar: `<p>`, `<b>`, `<em>`, `<ul><li>`, `<ol class="pl"><li>` (lista numerada bonita), `<h4>`, `<code>`, `<table class="stack"><thead><tr><th>…</th></tr></thead><tbody><tr><td>…</td></tr></tbody></table>`, `<div class="key">texto</div>` (caja "Idea clave"), `<div class="steps"><span><b>Paso 1</b>texto</span>…</div>`. Nada de estilos inline, scripts ni imágenes. Usa template literals con backticks: escapa cualquier backtick o `${` dentro del texto (no deberías necesitarlo).
- Strings con comillas simples: escapa los apóstrofes (`\'`) o usa comillas españolas «». Asegúrate de que el archivo es JS válido.
- Tipos de bloque en `extra` (usa variedad, 2-5 bloques por sección):
  - `{k:'clave',h:'html'}` idea clave · `{k:'trampa',h:'html'}` "Ojo en el examen" (confusiones típicas)
  - `{k:'ejemplo',t:'título',h:'html'}` caso práctico
  - `{k:'cards',items:[['emoji','Título','html'],…]}` tarjetas (3-8)
  - `{k:'compare',cols:[['Título col','html'],…]}` comparativa de 2-3 columnas
  - `{k:'steps',items:[['Título','html'],…]}` flujo de pasos numerados
  - `{k:'timeline',items:[['1891','Título','html'],…]}` línea temporal
  - `{k:'flip',items:[['anverso html','reverso html'],…]}` tarjetas que se giran (memorizar)
  - `{k:'quiz',q:'pregunta',o:['a','b','c','d'],a:índiceCorrecto,e:'explicación'}` mini test dentro del temario
  - `{k:'mnemo',w:[['L','etra resto','explicación'],…]}` regla mnemotécnica por letras (p.ej. ['I','NVEST · Independent','…'])
  - `{k:'slide',img:'t{N}_p{página}',cap:'pie'}` diapositiva del PDF (página 1-based). Cada página que uses aquí DEBE estar también en `slides`.
- Tamaño orientativo: 6-16 apartados según la extensión del tema; `banco` ≈ 6-8 preguntas por apartado (mínimo 50 por tema).
- `banco`: preguntas de 4 opciones con el estilo del examen (imita los exámenes y preguntas de ejemplo si los hay: definiciones, «¿qué representa…?», «¿cuál es el resultado de…?», «¿quién es responsable de…?», casos cortos, cálculos). Opciones plausibles y de longitud parecida; la correcta NO debe ser siempre la más larga. Reparte el índice correcto entre 0,1,2,3 de forma equilibrada. Cada pregunta con explicación útil (1-3 frases). Cubre TODAS las secciones. Sin duplicados con `oficial`.
- `glos`: todos los términos importantes del tema.
- `des`: 4-6 preguntas abiertas.
- `scen`: 1-3 clasificadores con 8-12 casos cada uno (opts 2-5 opciones cortas).
- `slides`: 6-12 páginas del PDF que tengan valor visual (diagramas, tableros, gráficos, tablas, cronologías), no portadas ni páginas de solo texto. Para elegir, puedes renderizar páginas a baja resolución y mirarlas: `pdftoppm -f P -l P -r 30 -png {PDF} {CARPETA}/.prev/tN_pP` (crea esa carpeta) y abrir el png con la herramienta Read. No hace falta mirar todas: usa el texto para localizar candidatas y comprueba unas cuantas. Usa cada página como bloque `slide` en la sección adecuada.

## Validación obligatoria al terminar
```bash
node {KIT}/validate.js {CARPETA} {TN}
```
Debe terminar en `OK`. Corrige hasta que así sea.

Al terminar responde SOLO con: número de secciones (ids y títulos), tamaño del banco, oficial, glos, des, scen, slides y cualquier aviso. No pegues el contenido.
