# DESIGN.md · Núñez Souto Journal (nunezsouto.com)

Dirección: **un periódico clásico en internet**. Papel crema, tinta casi negra, cabecera gótica, titulares en serif y textos de apoyo en una grotesca sobria. Reglas finas en vez de sombras y tarjetas flotantes. El color solo marca la sección (Ocio, Tecnología, Campus). Sin degradados, sin vidrio, sin emojis.

Los valores son variables CSS en `assets/diario.css`. Las páginas las genera `tools/diario.mjs` y usan siempre los nombres, nunca los valores.

## Color

Hay **edición de día** (clara, por defecto) y **edición de noche**. El botón de la cabecera (en la línea de la fecha) cambia entre las dos y lo guarda en la cookie `ns_theme=light|dark` del dominio `.nunezsouto.com`. Un script en el `<head>` la aplica antes de pintar. Cada color se escribe con `light-dark(día, noche)`.

| Token | Día | Noche | Papel |
|---|---|---|---|
| `--paper` | `#f6f2e8` | `#171512` | Fondo |
| `--paper2` | `#efe9db` | `#201d19` | Recuadros (ficha, dato curioso) |
| `--ink` | `#1b1a17` | `#ece5d6` | Texto, reglas gruesas, foco |
| `--ink2` | `#57524a` | `#b1a999` | Entradillas, pies de foto, fechas |
| `--soft` | `#cfc6b4` | `#3a352e` | Reglas finas entre columnas |
| `--ocio` | `#8a5a00` | `#f2b92e` | Sección Ocio (juegos) |
| `--tec` | `#2347d1` | `#7c98ff` | Sección Tecnología (herramientas) |
| `--campus` | `#0f6b4f` | `#3cc596` | Sección Campus (apuntes) |
| `--red` | `#b3261e` | `#ff7b6e` | Avisos puntuales |

Todos los pares texto/fondo cumplen WCAG 2.1 AA (comprobado con axe-core en día y noche). El amarillo de Ocio se oscureció a `#8a5a00` para pasar 4,5:1 sobre el papel.

## Tipografía

| Uso | Fuente | Notas |
|---|---|---|
| Cabecera «Núñez Souto Journal» | UnifrakturMaguntia | Solo en la cabecera y la mini cabecera fija |
| Titulares (`h1`–`h3`) | Libre Caslon Text 700 | Interlineado mínimo 1,24 para que las astas no se toquen («p» sobre «ll») |
| Texto y etiquetas | Libre Franklin 400/600/800 | Las etiquetas de sección (`.kick`) en 800, 12 px, mayúsculas y espaciadas |

Cada página tiene un solo `<h1>` (su titular); el nombre del diario en la cabecera es un `<p class="h1">`. Los títulos siguen el orden h1 → h2 → h3.

## Retícula

Ancho máximo entre 1200 y 1440 px: crece con la pantalla (82 % del ancho) para aprovechar los monitores grandes. La portada usa tres columnas (texto · foto · redacción) con el dato curioso bajo la noticia principal, y debajo una banda por sección con tarjetas del mismo tamaño. Por debajo de 980 px pasa a dos columnas y por debajo de 640 px a una.

## Componentes

- **Tarjeta**: carátula 4:3, etiqueta de sección, titular y una línea. Todas iguales. Al pasar el ratón o con el foco se subraya el titular.
- **Página de proyecto**: titular, entradilla, foto, cuerpo y, al lado, la **ficha** (tipo, fecha, firma, qué incluye). El botón va al final de la ficha: «Jugar ahora →», «Utilizar ahora →» o «Revisar ahora →».
- **¿Sabías que…?**: un dato al azar en cada visita, con «Más información →» hacia su página.
- **Redacción**: foto grande, nombre y subtítulo de cada redactor; debajo, «Dos hermanos, una web.»
- **Filtros de Ocio**: botones con `aria-pressed` (Todos · Multijugador · Individual).

## Movimiento

Solo un fundido corto al cargar y la mini cabecera que aparece al bajar. Con `prefers-reduced-motion` no hay ninguno.

## Logo e iconos

El monograma «NS» en letra gótica, negro sobre blanco (`logo.svg`). Se usa **solo** como icono de la pestaña y de los accesos directos (`icons/`, `manifest.webmanifest`), nunca dentro de la página. La imagen para compartir es `icons/og.png` (la cabecera sobre papel).
