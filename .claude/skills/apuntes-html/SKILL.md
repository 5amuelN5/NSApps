---
name: apuntes-html
description: Crea una web de estudio en un solo archivo HTML (como las de Privacidad, Sostenibilidad o Metodologías Ágiles de nunezsouto.com/campus) a partir del material de una asignatura que suba el usuario (temario en PDF/PPTX/DOCX, exámenes, preguntas de ejemplo, ejercicios). Incluye temario con diapositivas, ideas clave y simuladores, cientos de preguntas tipo test con ayuda, simulacros cronometrados, casos prácticos resueltos con examen de casos, laboratorio interactivo, flashcards y glosario, con un color elegido al azar. Úsala cuando el usuario escriba /apuntes-html o pida «hazme un html de apuntes / una web de estudio / un preparador del examen» de una asignatura.
---

# apuntes-html

Convierte el material de una asignatura en una web de estudio de un solo archivo `index.html`, con el mismo motor que las webs de nunezsouto.com/campus. Todo el texto va en **español de España**.

`KIT` = la carpeta `kit/` junto a este SKILL.md. `REF` = la carpeta `reference/`.

| Archivo | Para qué |
|---|---|
| `KIT/head.html`, `KIT/engine.js`, `KIT/assemble.js` | La plantilla: estilos, motor (router, tests, simulacros, laboratorio, glosario, búsqueda Ctrl+K, modo oscuro) y ensamblado. No hace falta tocarlos. |
| `KIT/build.py` | Compila la carpeta del curso en `index.html`, con **paleta de color aleatoria**. |
| `KIT/validate.js` | Valida los `data/Tn.js`. |
| `KIT/check.js` | Prueba la web en Chromium (Playwright) y saca capturas. |
| `KIT/cover.js` | Carátula 1200×900 para el catálogo de nunezsouto.com. |
| `KIT/deploy_nsapps.py` | Publica el repositorio NSApps en Cloudflare (con «puente» si la subida de estáticos está bloqueada). |
| `REF/SPEC-tema.md` | Especificación del contenido de un tema: se la das a cada agente redactor. |
| `REF/agiles/` | Ejemplo completo: `curso.js`, `widgets.js` y `widgets.css` de Metodologías Ágiles. |

Necesita `node`, `python3` con Pillow, `pdftotext`/`pdftoppm` (poppler-utils) y, para las comprobaciones y la carátula, Playwright con Chromium. Para PPTX/DOCX, `soffice` (LibreOffice). Si falta algo, instálalo (`apt-get install -y poppler-utils libreoffice-impress`, `pip install pillow`).

## 1. Reunir el material

1. Localiza los archivos que ha subido el usuario. Clasifícalos en: **temario** (un archivo por tema, normalmente), **exámenes / preguntas de ejemplo**, **ejercicios** y **otros** (guía docente, enunciados…).
2. Si no lo dice el material ni el usuario, pregunta solo lo imprescindible en un único mensaje: nombre y código de la asignatura, universidad (por defecto CUNEF) y formato del examen si lo sabe. Si el usuario no responde o pide que sigas, sigue con lo que haya y deja lo desconocido como «no consta» en la web.
3. Crea la carpeta del curso, p. ej. `./apuntes-<slug>/`, con `data/`, y copia o enlaza los originales en `fuentes/`.
4. Convierte a PDF lo que no lo sea: `soffice --headless --convert-to pdf --outdir fuentes/ archivo.pptx`.
5. Extrae el texto de cada PDF: `pdftotext -layout tema.pdf fuentes/tema.txt`. Si un PDF es escaneado y sale vacío, renderiza páginas con `pdftoppm -r 80 -png` y léelas como imágenes.
6. Si el temario es un único PDF con todos los temas, decide los cortes por páginas a partir del índice y trata cada tema por separado (el PDF puede ser el mismo para varios temas en `pdfs.json`; las páginas de diapositiva son las del PDF completo).
7. Escribe `pdfs.json`: `{"T1": "/ruta/absoluta/tema1.pdf", "T2": …}`. Los ids de tema son **T1, T2, T3…** en orden.

## 2. Configurar el curso: `curso.js`

Copia `REF/agiles/curso.js` y adáptalo. Todos los campos están comentados allí. Puntos clave:

- `prefix`: corto, sin espacios, **único** por web (es el prefijo de localStorage).
- `titulo` (pestaña), `busqueda` (descripción de 1-2 frases para el buscador de artefactos), `marca` (≤ 12 caracteres) y `marcaSub` («CÓDIGO · UNI»).
- `tituloHtml`: el título grande de la portada; envuelve en `<span class="shine">…</span>` la parte que lleva degradado.
- `nucleo`: texto del centro de la órbita (≤ 6 caracteres: una sigla, p. ej. RGPD, AGILE, ESG).
- `temas`: `{id,n,t,corto}`; marca con `prio:true` el tema más extenso o importante (por él empieza el botón principal).
- `pesos`: reparto de preguntas por tema en «Como el examen» y en los simulacros (suma 1). Si los exámenes muestran el reparto, úsalo; si no, proporcional a la extensión de cada tema.
- `simN`, `nSim`: preguntas por simulacro (por defecto 30, o las del examen real si se conocen) y número de simulacros fijos (4 por defecto; que no se repitan preguntas: `nSim × simN` ≤ tamaño del banco).
- `examen`: tarjeta «Cómo es el examen». Pon solo lo que diga el material o el usuario (número de preguntas, penalización, partes, tiempo) y di claramente lo que no consta.
- `plan`: 5-7 pasos de estudio recomendados.
- `labCorto`, `labDesc`, `pie`: textos del laboratorio y del pie.

## 3. Redactar los temas (en paralelo)

Lanza **un agente por tema, todos a la vez** (Agent, en segundo plano), cada uno con:

- `REF/SPEC-tema.md` completo, con los huecos `{ASIGNATURA}`, `{TN}`, `{TITULO_TEMA}`, `{CARPETA}`, `{FUENTES}`, `{TXT}`, `{PDF}`, `{EXAMENES}` y `{KIT}` rellenos (rutas absolutas);
- el aviso de que escribe solo `data/Tn.js` y termina con `node KIT/validate.js CARPETA Tn` en OK;
- la lista de exámenes/ejercicios: cada agente toma lo de su tema.

Si hay más de 6 temas, agrupa 2 temas por agente. Mientras trabajan, haz tú el paso 4.

Al volver, ejecuta `node KIT/validate.js CARPETA` (todos los temas). Revisa los avisos de cada agente: lo que añadieron fuera del material lo contarás al usuario.

## 4. Simuladores propios (opcional pero recomendado): `widgets.js` + `widgets.css`

Además de los clasificadores (`scen`) de cada tema, crea **2-5 simuladores interactivos específicos de la asignatura**: calculadoras con fórmulas del temario, diagramas que se manipulan, tableros, líneas de tiempo jugables, casos con decisiones… Mira `REF/agiles/widgets.js` (tablero Kanban con WIP, ley de Little, timeboxes de Scrum, Planning Poker, burndown):

```js
const CUSTOM_WIDGETS={ nombre(el){ /* pinta en el elemento el; usa head(título,desc,marcador), $, $$, esc, shuffle, confetti(), store, P, col(temaId) */ } };
const CUSTOM_PLACE=[['nombre','T2',[/regex del id o título del apartado/i]]];  // se añade al final de ese apartado
const CUSTOM_WIDE=['nombre'];  // ocupa dos columnas en el Laboratorio
```

Usa las clases ya existentes (`.row`, `.btn`, `.btn.sm`, `.btn.pri`, `.chip`, `.note`, `.verdict`, `.little`, `.field`, `.seg`) y los colores `var(--accent)`, `var(--accent2)`, `var(--ok)`, `var(--bad)`, `var(--warn)`, `var(--line)`, `var(--surface2)`. **No pongas colores fijos** que choquen con la paleta aleatoria, salvo los de categorías dentro del propio widget. El CSS propio va en `widgets.css`. Si no aportan nada, omite ambos archivos.

## 4b. Casos prácticos (si el examen tiene parte práctica)

Si el examen incluye casos o ejercicios de desarrollo (p. ej. «30 % test + 70 % casos»), crea la carpeta `casos/` con archivos `.js` que hagan `CASOS.push({…},…)`. Se compilan solos y aparece la pestaña **Casos**: lista filtrable, resolución por escrito con «Ver solución» y autocorrección por apartado (✅ 1 · 🟡 ½ · ❌ 0), ayuda del temario y un **examen de casos** cronometrado con un caso al azar de cada tipo. El ejemplo completo está en el repositorio NSApps, en `src/apuntes/metodologias-agiles/casos/`.

```js
CASOS.push({id:'kanban-1', tipo:'kanban', sec:'t2-wip', oficial:true, empresa:'TurnoFácil', titulo:'…',
 enunciado:`<p>…</p><table class="stack">…</table>`,
 partes:[{q:'a) …', sol:`<p>…</p>`}, …], pista:'opcional', idea:'Frase-idea final'});
```

- Los casos del profesor van **literales** en `casos/oficial*.js` con `oficial:true` (se marcan con ⭐ y salen primero).
- Crea **muchos más del mismo tipo** con agentes en paralelo (unos 5 por tipo, más 2-3 «exámenes completos» de tipo `mixto`): misma estructura, empresas ficticias distintas y cuentas comprobadas. Dales el texto de los casos del profesor como modelo y los apartados del temario de cada tipo.
- En `curso.js`: `casosTipos:{tipo:['emoji','Nombre'],…}`, `casosDesc`, `casosEyebrow`, `casosExamenDesc` y `casosMin` (minutos por caso del examen de casos), y en `examen.partes` el peso de cada parte: `[['🎯 Tipo test','30','#/simulacros'],['💼 Casos prácticos','70','#/casos']].map(([l,p,h])=>[l,+p,h])`. Con `partes`, la portada muestra el reparto y la calculadora pide también la nota de los casos.

## 5. Compilar con color aleatorio

```bash
python3 KIT/build.py CARPETA
```

- La primera vez elige un **tono al azar** (lejos de los de las webs existentes) y lo guarda en `paleta.json`; las siguientes compilaciones lo reutilizan.
- Si el usuario quiere otro color: `--recolor` (otro al azar) o `--hue N` (0-359).
- Si ya tiene otras webs de apuntes con colores que no estén en la lista, pásalos para evitarlos: `APUNTES_EVITAR="120,300" python3 KIT/build.py CARPETA`.
- De la paleta salen: fondos claros/oscuros tintados, acento, degradado de la portada, un color por tema y los colores de las tarjetas.

## 6. Comprobar

```bash
node KIT/check.js CARPETA/index.html
```

Debe decir `SIN ERRORES` y `widgetsVacios: 0`. Mira las capturas de `CARPETA/.capturas/` (portada clara y oscura, cada tema, laboratorio, test, simulacro corregido) y corrige lo que se vea mal: textos cortados, apartados vacíos, diapositivas sin valor, colores ilegibles.

## 7. Entregar

1. **Artefacto**: si tienes las herramientas de artefactos de Claude (`publish_files`), publica `CARPETA/index.html` como artefacto nuevo (título = `COURSE.titulo`, icono `book`) y da el enlace. Ya lleva la etiqueta `claude:search`.
2. **Descarga**: envía también el `index.html` (SendUserFile, `display: attach`). Funciona sin internet, con doble clic.
3. Resume al usuario en pocas líneas: temas, nº de preguntas (y cuántas del profesor), simulacros, diapositivas, simuladores; qué no constaba (formato del examen…); qué se añadió fuera del material; y el color elegido (con la opción de cambiarlo).

## 8. Subir a nunezsouto.com (solo si el usuario lo pide)

La web es el repositorio **5amuelN5/NSApps** (Worker «inicio» de Cloudflare; las instrucciones generales están en su README).

1. Copia la web a `campus/<slug>/revisar/index.html` (sin carpetas de curso: la URL es corta).
2. Carátula: `node KIT/cover.js CARPETA/index.html REPO/covers/<slug>.jpg`.
3. Añade la entrada en `ITEMS` de `assets/catalog.js`, junto a las otras de su cuatrimestre: `id` (el slug), `sec:'campus'`, `grupo` (curso y cuatrimestre, p. ej. `'4.º · 2.º cuatrimestre'`: la sección Campus agrupa por él), `name`, `kind:'Preparador del examen'`, `date` (hoy), `cover`, `desc` (una frase con las cifras) y, si quieres, `titular`, `entradilla`, `cuerpo` e `incluye` (la noticia de su página).
4. Genera las páginas del diario: `node tools/diario.mjs` (crea `campus/<slug>/index.html`, la portada, la sección y el sitemap).
5. Haz commit en una rama y abre una pull request; súbelo a `main` solo si el usuario lo dice.
6. Publica (solo si hace falta sin esperar al despliegue automático): `python3 KIT/deploy_nsapps.py REPO campus/<slug>/revisar/index.html campus/<slug>/index.html assets/catalog.js covers/<slug>.jpg`. Intenta `wrangler deploy`; si la subida de estáticos está bloqueada (en las sesiones en la nube de Claude devuelve 401), sirve esos archivos desde el propio Worker y los apunta en `worker/bridge.json`. Haz commit de `worker/bridge.json`.
7. Comprueba la página `https://nunezsouto.com/campus/<slug>/` y los apuntes en `https://nunezsouto.com/campus/<slug>/revisar/`.

## Reglas

- Fidelidad al material del profesor por encima de todo. Lo que se añada de fuera se dice.
- Las preguntas de examen o de ejemplo que traiga el material van **literales** en `oficial` (⭐), y forman su propio simulacro.
- No inventes el formato del examen: lo que no conste se dice en la tarjeta «Cómo es el examen». La penalización de los fallos siempre se puede elegir en tests, simulacros y calculadora.
- Una web = una carpeta de curso. Para cambiar algo, edita los `data/Tn.js`, `curso.js` o `widgets.js` y vuelve a compilar: nunca edites el `index.html` a mano.
