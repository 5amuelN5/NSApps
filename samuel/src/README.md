# Web 3D · Samuel Núñez Souto

Web personal en 3D hecha con **JavaScript + Three.js**. Cada página es una escena.

## Estructura

```
index.html                  página única; cada sección se activa por ruta (#/, #/sobre-mi)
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
| `#/` | Inicio (bingo) |
| `#/sobre-mi` | Sobre mí: CV en el cubículo (rueda, flechas, deslizar o botones para cambiar de sección) |

## Publicar en samuel.nunezsouto.com

Desde esta carpeta (`samuel/src`):

```
npm install
node build.mjs
rm -rf ../public/assets ../public/index.html && cp -r dist/index.html dist/assets ../public/
```

Al subir el cambio a `main`, Cloudflare despliega solo el Worker «samuel» (sirve `samuel/public`).
