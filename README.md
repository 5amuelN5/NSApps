# nunezsouto.com — Núñez Souto Journal

Juegos, herramientas y apuntes de los Núñez Souto, maquetados como un periódico → https://nunezsouto.com/

La web la publica **Cloudflare Workers** (Worker `inicio`). El Worker también da las cotizaciones de Yahoo Finance que usa el Analizador de cuentas, en `/tecnologia/analizador-cuentas/usar/api/chart?symbol=…&range=…` (solo para la propia web, con caché de 1 minuto para el precio y de 6 horas para el histórico). La configuración está en `wrangler.jsonc`, y `.assetsignore` deja fuera lo que no es web (`src/`, `tools/`, `worker/`, READMEs…). Todo vive en nunezsouto.com: `www.` redirige a la portada y los antiguos `juegos.`, `herramientas.` y `apuntes.` ya no existen (`worker/index.js`).

## Cómo está organizado

| Dirección | Qué es | Carpeta |
|---|---|---|
| `/` | Portada | `index.html` (generada) |
| `/ocio/`, `/tecnologia/`, `/campus/` | Secciones: juegos, herramientas y apuntes | `<sección>/index.html` (generada) |
| `/<sección>/<id>/` | La noticia de cada proyecto, con su ficha y el botón | `<sección>/<id>/index.html` (generada) |
| `/ocio/<id>/jugar/` | El juego | `ocio/<id>/jugar/` |
| `/tecnologia/<id>/usar/` | La herramienta | `tecnologia/<id>/usar/` |
| `/campus/<id>/revisar/` | Los apuntes | `campus/<id>/revisar/` |
| `/sabias-que/<n>/` | Cada dato curioso explicado | generada desde `assets/facts.js` |
| `/redaccion/` | Quién escribe el diario | generada |

Las páginas «generadas» las escribe `node tools/diario.mjs` a partir de `assets/catalog.js` (secciones, proyectos y redacción) y `assets/facts.js`. También genera `404.html`, `sitemap.xml` y `robots.txt`. Los estilos son `assets/diario.css` y el comportamiento (fecha, tema de día/noche, dato al azar, filtros) `assets/diario.js`. **No edites a mano las páginas generadas**: cambia el catálogo y vuelve a ejecutar el generador.

## Añadir algo

1. Mete el proyecto en su carpeta: un juego en `ocio/<id>/jugar/`, una herramienta en `tecnologia/<id>/usar/`, unos apuntes en `campus/<id>/revisar/`. Carátula 4:3 en `covers/<id>.jpg`.
2. Añade su entrada en `ITEMS` de `assets/catalog.js` (los campos están explicados al principio del archivo: `sec`, `titular`, `entradilla`, `cuerpo`, `incluye`, `modo` para los juegos, `grupo` para los apuntes…).
3. Ejecuta `node tools/diario.mjs` y haz commit de todo.

El botón de volver de cada proyecto apunta a `../` (su página en el diario).

## Páginas personales

Van aparte, cada una en su propio Worker:

| Dirección | Carpeta | Worker |
|---|---|---|
| https://samuel.nunezsouto.com/ | `samuel/` (lo publicado está en `samuel/public/`: entrada, `/creativa/`, `/formal/` y el CV en PDF) | `samuel` |
| https://gabriel.nunezsouto.com/ | `gabriel/` (lo publicado está en `gabriel/public/`) | `gabriel` |

Cada una tiene su `wrangler.jsonc` y se despliega sola cuando cambia su carpeta en `main`. La web de Samuel es una escena 3D (Three.js) con dos salas, Sobre mí y Proyectos. Proyectos lee `https://nunezsouto.com/assets/catalog.js` en cada visita, así que lo que se añade al diario aparece allí solo. Su código está en `samuel/src/` y se compila a `samuel/public/` (ver `samuel/src/README.md`). El tema de día/noche se guarda en la cookie `ns_theme` del dominio `.nunezsouto.com`, que también lee la página de Gabriel.

## Webs de apuntes (skill `apuntes-html`)

Los preparadores de examen de `campus/` se generan con la skill [`.claude/skills/apuntes-html`](.claude/skills/apuntes-html/SKILL.md): a partir del temario, exámenes y ejercicios de una asignatura crea un `index.html` con temario, tests, simulacros, laboratorio y glosario. Su `kit/deploy_nsapps.py` publica el Worker «inicio»; si la subida de estáticos está bloqueada (sesiones en la nube), sirve los archivos nuevos desde el propio Worker y los apunta en `worker/bridge.json` hasta el siguiente despliegue normal.

## Proyectos

| Proyecto | Dirección | Código |
|---|---|---|
| Dominium — conquista mundial por turnos, salas online y bots | [/ocio/dominium/](https://nunezsouto.com/ocio/dominium/) | [`src/dominium`](src/dominium) |
| Hexópolis — coloniza una isla, salas online y bots | [/ocio/hexopolis/](https://nunezsouto.com/ocio/hexopolis/) | [`src/hexopolis`](src/hexopolis) |
| MineMergeMatic — mina, fusiona y automatiza | [/ocio/minemergematic/](https://nunezsouto.com/ocio/minemergematic/) | |
| Bills Must Be Paid — rompe huchas para pagar facturas | [/ocio/bills-must-be-paid/](https://nunezsouto.com/ocio/bills-must-be-paid/) | |
| 2048 — con un bot que aprende a jugar | [/ocio/2048/](https://nunezsouto.com/ocio/2048/) | |
| Analizador de cuentas — extractos bancarios convertidos en patrimonio, cartera, gastos y suscripciones | [/tecnologia/analizador-cuentas/](https://nunezsouto.com/tecnologia/analizador-cuentas/) | `tecnologia/analizador-cuentas/usar/` (generada fuera del repositorio; no editar a mano) |
| Planta Libre — dibuja tu piso a escala y recórrelo en 3D | [/tecnologia/planta-libre/](https://nunezsouto.com/tecnologia/planta-libre/) | `tecnologia/planta-libre/usar/index.html` (un solo archivo) |
| Apuntes de 4.º (Inteligencia de Negocio, Metodologías Ágiles, Privacidad, Sostenibilidad, Dirección de Proyectos) | [/campus/](https://nunezsouto.com/campus/) | `src/apuntes/` |

Planta Libre funciona también descargando su `index.html` y abriéndolo con doble clic. Los planos se guardan en el navegador; para pasarlos a otro ordenador usa Exportar → JSON.

### Regenerar Hexópolis y Dominium

Las salas online corren gratis en Render (*Root Directory* `src/hexopolis` o `src/dominium`, `npm install`, `npm start`) y se actualizan solas con cada cambio en este repositorio. Para regenerar la web tras un cambio:

```bash
cd src/hexopolis
SERVER_URL=https://hexopolis.onrender.com npm run build
rm -rf ../../ocio/hexopolis/jugar && cp -R dist ../../ocio/hexopolis/jugar
```

```bash
cd src/dominium
SERVER_URL=https://dominium-gt9w.onrender.com npm run build
rm -rf ../../ocio/dominium/jugar && cp -R dist ../../ocio/dominium/jugar
```
