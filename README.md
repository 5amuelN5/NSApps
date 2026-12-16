# nunezsouto.com

Herramientas, juegos y apuntes de los Núñez Souto → https://www.nunezsouto.com/

La web la publica **Cloudflare Workers** (Worker `inicio`). La configuración está en `wrangler.jsonc`, y `.assetsignore` deja fuera lo que no es web (`src/`, `worker/`, READMEs…).

Cada sección tiene su subdominio, y su contenido está en la carpeta del mismo nombre:

| Dirección | Carpeta |
|---|---|
| https://www.nunezsouto.com/ | portada (`index.html`) |
| https://juegos.nunezsouto.com/ | `juegos/` |
| https://herramientas.nunezsouto.com/ | `herramientas/` |
| https://apuntes.nunezsouto.com/ | `apuntes/` (con subcarpetas por curso y cuatrimestre) |

`worker/index.js` hace el reparto: `juegos.nunezsouto.com/dominium/` sirve `juegos/dominium/`, y así con cada sección. `/assets`, `/covers` e `/icons` son comunes a todas. La portada muestra un dato curioso al azar en cada visita (`assets/facts.js`).

Las páginas personales van aparte, cada una en su propio Worker:

| Dirección | Carpeta | Worker |
|---|---|---|
| https://samuel.nunezsouto.com/ | `samuel/` (lo publicado está en `samuel/public/`) | `samuel` |
| https://gabriel.nunezsouto.com/ | `gabriel/` (lo publicado está en `gabriel/public/`) | `gabriel` |

Cada uno tiene su `wrangler.jsonc` y se despliega solo cuando cambia su carpeta en `main`. La web de Samuel es una escena 3D (Three.js) con dos salas, Sobre mí y Proyectos (Proyectos lee `assets/catalog.js` en cada visita, así que lo que se añade al hub aparece allí solo): su código está en `samuel/src/` y se compila a `samuel/public/` (ver `samuel/src/README.md`). La foto de Samuel va en `samuel/src/src/assets/foto.webp` (y, para la tarjeta de la portada, en `photos/samuel-480.webp` con `photo` en `PEOPLE` de `assets/hub.js`).

Para añadir algo:

1. Mete su carpeta dentro de su sección (un juego en `juegos/<nombre>/`, una herramienta en `herramientas/<nombre>/`, un apunte en la carpeta de su cuatrimestre, por ejemplo `apuntes/4-empresa-y-tecnologia/2-cuatrimestre/<nombre>/index.html`) y una carátula 4:3 en `covers/<nombre>.jpg`.
2. Añade una entrada en `ITEMS` de `assets/catalog.js` con su `folder` y su `url` (la ruta con la carpeta de la sección delante, por ejemplo `/juegos/<nombre>/`).
3. Si creas una carpeta nueva, añádela a `FOLDERS` y ejecuta `node tools/hub-pages.mjs` para generar su página.

## Webs de apuntes (skill `apuntes-html`)

Los preparadores de examen de `apuntes/` se generan con la skill [`.claude/skills/apuntes-html`](.claude/skills/apuntes-html/SKILL.md): a partir del temario, exámenes y ejercicios de una asignatura crea un `index.html` con temario, tests, simulacros, laboratorio y glosario, con un color al azar. Su `kit/deploy_nsapps.py` publica el Worker «inicio»; si la subida de estáticos está bloqueada (sesiones en la nube), sirve los archivos nuevos desde el propio Worker y los apunta en `worker/bridge.json` hasta el siguiente `wrangler deploy` normal.

## Juegos

| Juego | Jugar | Código |
|---|---|---|
| Dominium — conquista mundial por turnos, salas online con amigos y bots de 4 niveles | [`juegos/dominium/`](https://juegos.nunezsouto.com/dominium/) | [`src/dominium`](src/dominium) |
| Hexópolis — colonizar una isla, salas online con amigos y bots de 4 niveles | [`juegos/hexopolis/`](https://juegos.nunezsouto.com/hexopolis/) | [`src/hexopolis`](src/hexopolis) |
| MineMergeMatic — mina, fusiona y automatiza | [`juegos/minemergematic/`](https://juegos.nunezsouto.com/minemergematic/) | |
| Bills Must Be Paid — rompe huchas para pagar facturas | [`juegos/bills-must-be-paid/`](https://juegos.nunezsouto.com/bills-must-be-paid/) | |
| 2048 — con un bot que aprende a jugar | [`juegos/2048/`](https://juegos.nunezsouto.com/2048/) | |

## Herramientas

| Herramienta | Abrir | Código |
|---|---|---|
| Planta Libre — dibuja tu piso a escala, amuéblalo y recórrelo en 3D | [`herramientas/planta-libre/`](https://herramientas.nunezsouto.com/planta-libre/) | [`herramientas/planta-libre/index.html`](herramientas/planta-libre/index.html) (un solo archivo) |

Planta Libre funciona también descargando `herramientas/planta-libre/index.html` y abriéndolo con doble clic. Los planos se guardan en el navegador; para pasarlos a otro ordenador usa Exportar → JSON.

## Cómo está montado Hexópolis

- `juegos/hexopolis/` — la web del juego que se publica en juegos.nunezsouto.com (se genera con `npm run build`).
- `src/hexopolis/` — el código. El servidor de salas online corre gratis en Render (*Root Directory* `src/hexopolis`, `npm install`, `npm start`) y se actualiza solo con cada cambio en este repositorio.

Para regenerar la web tras un cambio:

```bash
cd src/hexopolis
SERVER_URL=https://hexopolis.onrender.com npm run build
rm -rf ../../juegos/hexopolis && cp -R dist ../../juegos/hexopolis
```

## Cómo está montado Dominium

- `juegos/dominium/` — la web del juego que se publica en juegos.nunezsouto.com (se genera con `npm run build`).
- `src/dominium/` — el código. El servidor de salas online corre gratis en Render (*Root Directory* `src/dominium`, `npm install`, `npm start`) y se actualiza solo con cada cambio en este repositorio. No tiene dependencias.

Para regenerar la web tras un cambio:

```bash
cd src/dominium
SERVER_URL=https://dominium-gt9w.onrender.com npm run build
rm -rf ../../juegos/dominium && cp -R dist ../../juegos/dominium
```
