# Web 3D · Samuel Núñez Souto

Web personal en 3D hecha con **JavaScript + Three.js**. Cada página es una escena.

## Estructura

```
index.html                  la versión creativa (en /creativa/); cada sección se activa por ruta (#/, #/sobre-mi, #/proyectos)
pages.mjs                   la entrada, la versión formal y el CV en PDF
src/
  main.js                   renderer, post-procesado, rutas, fundidos y calidad adaptativa
  core/
    post.js                 post-procesado cinematográfico (AO, desenfoque, bloom, grano…)
    real.js                 texturas procedurales y piezas reutilizables
    merge.js                une geometría fija para dibujar más rápido
    util.js                 utilidades
  scenes/
    inicio/                 sala oscura con el bombo y el cartón colgado
    sobre-mi/               cubículo con el CV: cv.js (datos), paint.js (texturas), cubiculo.js (escena y cámara)
    proyectos/              sala de museo: data.js (paredes y catálogo), galeria.js (escena y cámara), index.js (ficha y botones)
  assets/                   foto del CV
  styles/style.css
build.mjs                   construcción con esbuild
```

## Comandos

```bash
npm install          # solo la primera vez
npm run dev          # servidor local en http://localhost:8000 que se actualiza al guardar
npm run build        # genera dist/ (para subir) y preview/web.html (un solo archivo)
```

- `dist/` es la web lista para subir a cualquier hosting estático. El código de cada página se carga solo cuando se abre.
- `preview/web.html` lleva todo dentro: se abre con doble clic, sin servidor.

## Rutas

| Ruta | Página |
| --- | --- |
| `#/` | Inicio (bingo): cartón con Sobre mí, Proyectos y HUB (este último lleva a nunezsouto.com) |
| `#/sobre-mi` | Sobre mí: CV en el cubículo (rueda, flechas, deslizar o botones para cambiar de sección) |
| `#/proyectos` | Proyectos: sala de tres paredes. Izquierda, Juegos (un cuadro por juego); fondo, Apuntes (un cuadro con una maqueta inventada de una web de apuntes); derecha, Herramientas (un cuadro por herramienta) |

### De dónde salen los proyectos

No hay que tocar nada aquí para añadir uno: la sala lee en cada visita el catálogo de nunezsouto.com
(`assets/catalog.js` del repositorio, `ITEMS` con su `folder`). Un juego, herramienta o apunte nuevo en el hub
aparece solo en su pared, con su portada de `covers/`. El Worker «inicio» deja leer esos dos recursos desde
otras webs (cabecera `Access-Control-Allow-Origin`, ver `worker/index.js`). Si el catálogo no se puede leer,
se usa la copia que `build.mjs` guarda al compilar.

Los cuadros no son enlaces: a cada proyecto se entra con los botones de su ficha. La cartela y la ficha de Apuntes
cuentan cuántas asignaturas hay.

## Publicar en samuel.nunezsouto.com

La web tiene una entrada y dos versiones:

| Dirección | Qué es | De dónde sale |
| --- | --- | --- |
| `/` | Entrada: foto, bienvenida, elegir versión y descargar el CV | `pages.mjs` |
| `/creativa/` | Esta web 3D (el bingo) | `build.mjs` |
| `/formal/` | Web clásica con el CV y los proyectos | `pages.mjs` |
| `/cv-samuel-nunez-souto.pdf` | El CV en PDF (solo «Sobre mí») | `pages.mjs` |

Todo sale de los mismos datos: `src/scenes/sobre-mi/cv.js` (el CV) y `assets/catalog.js` del repositorio (los proyectos).
Si cambias el CV, vuelve a ejecutar los dos pasos. Desde esta carpeta (`samuel/src`):

```
npm install
node build.mjs
rm -rf ../public/creativa && mkdir ../public/creativa && cp -r dist/index.html dist/assets ../public/creativa/
node pages.mjs
```

`pages.mjs` imprime el PDF con el Chromium de Playwright (`require('playwright')`).
Al subir el cambio a `main`, Cloudflare despliega solo el Worker «samuel» (sirve `samuel/public`).
