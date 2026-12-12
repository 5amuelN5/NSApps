# NS Hub

**NS Hub**: herramientas, juegos y apuntes para el navegador → https://hub.nunezsouto.com/

La web la publica **Cloudflare Workers** (proyecto `nsapps`): cada cambio que entra en `main` se publica solo en `hub.nunezsouto.com`. La configuración está en `wrangler.jsonc`, y `.assetsignore` deja fuera lo que no es web (`src/`, READMEs…).

El hub funciona como un explorador de carpetas: **Herramientas** (`/herramientas/`), **Juegos** (`/juegos/`) y **Apuntes** (`/apuntes/`), con subcarpetas por curso y cuatrimestre (`/apuntes/4-empresa-y-tecnologia/1-cuatrimestre/`). La portada muestra un dato curioso al azar en cada visita (`assets/facts.js`).

Para añadir algo:

1. Mete su carpeta en el repositorio (un apunte va dentro de la carpeta de su cuatrimestre, por ejemplo `apuntes/4-empresa-y-tecnologia/2-cuatrimestre/<nombre>/index.html`) y una carátula 4:3 en `covers/<nombre>.jpg`.
2. Añade una entrada en `ITEMS` de `assets/catalog.js` con su `folder` y su `url`.
3. Si creas una carpeta nueva, añádela a `FOLDERS` y ejecuta `node tools/hub-pages.mjs` para generar su página.

## Juegos

| Juego | Jugar | Código |
|---|---|---|
| Dominium — conquista mundial por turnos, salas online con amigos y bots de 4 niveles | [`dominium/`](https://hub.nunezsouto.com/dominium/) | [`src/dominium`](src/dominium) |
| Hexópolis — colonizar una isla, salas online con amigos y bots de 4 niveles | [`hexopolis/`](https://hub.nunezsouto.com/hexopolis/) | [`src/hexopolis`](src/hexopolis) |
| MineMergeMatic — mina, fusiona y automatiza | [`minemergematic/`](https://hub.nunezsouto.com/minemergematic/) | |
| Bills Must Be Paid — rompe huchas para pagar facturas | [`bills-must-be-paid/`](https://hub.nunezsouto.com/bills-must-be-paid/) | |
| 2048 — con un bot que aprende a jugar | [`2048/`](https://hub.nunezsouto.com/2048/) | |

## Herramientas

| Herramienta | Abrir | Código |
|---|---|---|
| Planta Libre — dibuja tu piso a escala, amuéblalo y recórrelo en 3D | [`planta-libre/`](https://hub.nunezsouto.com/planta-libre/) | [`planta-libre/index.html`](planta-libre/index.html) (un solo archivo) |

Planta Libre funciona también descargando `planta-libre/index.html` y abriéndolo con doble clic. Los planos se guardan en el navegador; para pasarlos a otro ordenador usa Exportar → JSON.

## Cómo está montado Hexópolis

- `hexopolis/` — la web del juego que se publica en el hub (se genera con `npm run build`).
- `src/hexopolis/` — el código. El servidor de salas online corre gratis en Render (*Root Directory* `src/hexopolis`, `npm install`, `npm start`) y se actualiza solo con cada cambio en este repositorio.

Para regenerar la web tras un cambio:

```bash
cd src/hexopolis
SERVER_URL=https://hexopolis.onrender.com npm run build
rm -rf ../../hexopolis && cp -R dist ../../hexopolis
```

## Cómo está montado Dominium

- `dominium/` — la web del juego que se publica en el hub (se genera con `npm run build`).
- `src/dominium/` — el código. El servidor de salas online corre gratis en Render (*Root Directory* `src/dominium`, `npm install`, `npm start`) y se actualiza solo con cada cambio en este repositorio. No tiene dependencias.

Para regenerar la web tras un cambio:

```bash
cd src/dominium
SERVER_URL=https://dominium-gt9w.onrender.com npm run build
rm -rf ../../dominium && cp -R dist ../../dominium
```
