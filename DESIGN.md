# DESIGN.md · nunezsouto.com

Dirección: **revista de noche**. La portada es oscura, con una foto de fondo bajo un velo y grano, y una retícula de puntos que reacciona al cursor. Los titulares van en una serif con mucha personalidad y el resto en una grotesca sobria. Los tres colores de sección solo aparecen donde dan información. La idea de los colores sale del logo: una «N» que une cuatro nodos de colores. No hay degradados decorativos, ni vidrio por todas partes, ni emojis.

Los valores son variables CSS en `assets/hub.css`. Las páginas usan siempre los nombres, nunca los valores.

## Color

El tema oscuro es el de siempre. El claro se elige con el botón de la cabecera: queda guardado en la cookie `ns_theme=light` del dominio `.nunezsouto.com`, así que vale para todos los subdominios. Un script en el `<head>` lo aplica antes de pintar la página.

| Token | Oscuro (por defecto) | Claro | Papel |
|---|---|---|---|
| `--bg` | `#0D0E10` | `#F5F4EF` | Fondo de página |
| `--surface` | `#16181B` | `#FFFFFF` | Tarjetas y buscador |
| `--sunken` | `#1E2024` | `#ECEBE5` | Ejemplos numerados, botones discretos al pasar el ratón |
| `--ink` | `#F2F1EC` | `#131417` | Texto principal, botón principal y foco |
| `--ink-2` | `#B9BBC1` | `#45484F` | Texto secundario (entradillas y descripciones) |
| `--ink-3` | `#8F939B` | `#63676F` | Etiquetas, fechas y créditos |
| `--line` | `#24262A` | `#E2E1DA` | Separadores y bordes |
| `--line-2` | `#34373C` | `#C9C8C0` | Bordes de controles |
| `--veil` | `13 14 16` | `245 244 239` | Velo sobre las fotos (RGB del fondo, para dar opacidad) |
| `--dot` | blanco al 20 % | negro al 16 % | Puntos de la retícula |

Colores de sección: el relleno es `--c`, con su texto encima en `--on`. Para etiquetas, enlaces y cifras sobre el fondo se usa la versión de texto `--ct` o `--rc`.

| Sección | Relleno | Texto sobre fondo oscuro / claro |
|---|---|---|
| Herramientas | `#2E5BFF` | `#7C98FF` / `#2E5BFF` |
| Juegos | `#F2A900` | `#F2B92E` / `#8F5F00` (en titulares grandes `#BF7E00`) |
| Apuntes | `#127A5B` | `#3CC596` / `#127A5B` |

Las acciones usan `--ink` y no hay un color primario aparte. Todo el texto cumple al menos 4,5:1.

## Tipografía

- **Instrument Serif**, normal y cursiva: titulares, nombres de sección, titulares de los datos curiosos y cifras grandes. La cursiva marca la palabra que cambia en el titular.
- **Schibsted Grotesk**, pesos 400–700: texto, etiquetas e interfaz.

| Rol | Tamaño | Interlineado |
|---|---|---|
| Titular de portada | `clamp(50px, 8.6vw, 120px)` | 0.94 |
| Titular de una ficha abierta | `clamp(34px, 4.4vw, 60px)` | 1 |
| Nombre de sección en el índice | `clamp(36px, 5vw, 64px)` | 1 |
| Cifra de una ficha | `clamp(40px, 4.4vw, 56px)` | 1 |
| Titular del dato curioso | `clamp(24px, 2.6vw, 36px)` | 1.12 |
| Entradilla | `clamp(17px, 1.45vw, 20px)` | 1.55 |
| Texto | 16px | 1.6 |
| Etiqueta | 13px, peso 500 | 1.3 |

## Espacio y medidas

- Escala de 4: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128.
- El contenido tiene un **ancho máximo de 1200px** (`--max`) y márgenes laterales de `clamp(20px, 4vw, 48px)`.
- Los bloques se separan `clamp(72px, 11vh, 136px)`.
- La cabecera es fija, de 64px: transparente sobre la foto y sólida con desenfoque al bajar.

## Forma y profundidad

- Radios: 6px para campos, 12px para tarjetas y ejemplos, 20px para marcos de dibujos y tarjetas de persona. Los botones son píldoras.
- Hay una sola sombra (`--shadow`), solo para lo que flota: el buscador, la vista previa y las tarjetas al pasar el ratón.

## Fotos

- Las fotos son de Unsplash y están en `photos/`, en WebP y en dos anchos: `-2000.webp` para pantallas grandes y `-1100.webp` para el móvil (con `srcset`). Hay una para la portada y una por sección: ciudad de noche, plano con lápiz, caballos de ajedrez y biblioteca.
- Se declaran en `assets/photos.js` con `src` (sin extensión), `alt` y `pos` (encuadre con `object-position`). Si se sabe el autor, se añaden `by` y `page`.
- El crédito va en la esquina inferior: «Foto: Autor en Unsplash», o «Foto: Unsplash» si no hay autor.
- Encima de cada foto van, en este orden:
  - un velo degradado hacia `--bg`;
  - en las secciones, un tinte del color de la sección;
  - grano;
  - la retícula de puntos.
- La foto entra con una cortina, respira muy despacio y tiene paralaje al hacer scroll.
- Si falta una foto, la cabecera queda en el fondo liso con la retícula, sin huecos.

## Componentes

- **Cabecera**: logo, secciones con su punto de color, buscador (⌘K o Ctrl K) y botón de tema.
- **Dato curioso**: va fundido con el fondo bajo la portada. Muestra la etiqueta «¿Sabías que…? · tema», el titular en serif, «Descúbrelo» y el botón «Otro dato». No dice cuántos datos hay y no repite el último que viste.
  - Al pulsarlo se despliega una ficha con:
    - entradilla;
    - explicación;
    - tres cifras grandes;
    - ejemplos numerados;
    - un dibujo SVG animado que queda fijo a la derecha en escritorio y debajo en móvil;
    - la fuente.
  - El texto largo de las fichas está en `assets/facts-detail.js` y se carga solo al abrir la primera ficha.
- **Índice de secciones**: filas con el nombre en serif. Al pasar el ratón, el color de la sección rellena la fila y una vista previa de las carátulas sigue al cursor. En pantallas táctiles las carátulas van dentro de la fila.
- **Tarjeta** (carril «Lo último» de la portada): carátula 4:3, título en serif, descripción y acción (Jugar, Abrir o Estudiar). Al pasar el ratón, un foco de luz sigue al cursor.
- **Lámina** (rejilla de cada sección): todas del mismo tamaño, sin ninguna destacada; 3 columnas en escritorio, 2 en tableta y 1 en móvil, y las filas igualadas a la más alta. Sin caja: una regla fina arriba con el tipo (punto de color) a la izquierda y «Nuevo · fecha» a la derecha. Debajo, la carátula enmarcada en un paspartú `--sunken`, el título en serif (2 líneas como máximo), la descripción (3 líneas) y, al pie, la acción, una línea y un círculo con la flecha. Al pasar el ratón: la regla se rellena con el color de la sección de izquierda a derecha, el paspartú toma su tinte, la carátula recupera la saturación y el círculo se rellena y gira la flecha 45°.
- **Carril «Lo último»**: imán al desplazar, flechas, arrastre y teclado.
- **Botones**: principal (`--ink` sobre `--bg`), secundario (borde `--line-2`) y discreto. El foco se ve con un contorno de 2px en `--ink`.

## Dibujos de las fichas

Los dibujos son SVG de `viewBox 0 0 520 340` y solo usan clases, para que cambien solos con el tema:

- **Rellenos**: `f1`–`f4` (secciones y coral), `fi`, `fm`, `fl` y `fs` (tinta, tinta suave, línea y superficie).
- **Trazos**: `s1`–`s4`, `si`, `sm` y `sl`.
- **Opacidad**: `o5` y `o3`.
- **Texto**: `t`, `tm` y `tb`.
- **Animación**:
  - giros: `a-spin`, `a-spin-rev` y `a-orbit`;
  - pulso y brillo: `a-pulse`, `a-blink` y `a-glow`;
  - desplazamiento: `a-float` y `a-travel`;
  - crecimiento y trazado: `a-grow` y `a-draw`, este último con `pathLength="1"`.

  Se ajustan con `--dur`, `--delay`, `--dx` y `--dy`.

## Movimiento

- La retícula se aparta del cursor y se colorea cerca de él.
- La palabra del titular rota entre las secciones cada 3 segundos, con su color.
- Los bloques entran con un desplazamiento corto, y las fotos con cortina y paralaje.
- Con `prefers-reduced-motion` todo queda quieto.

## Logo

- El símbolo son **cuatro cuartos de círculo** en una cuadrícula de 2×2, separados por una ranura fina. Juntos dibujan una N/S abstracta, de Núñez Souto.
- Cada pieza es una parte de la casa:

  | Pieza | Color | Significado |
  |---|---|---|
  | Arriba a la izquierda | azul `#4F78FF` | herramientas |
  | Arriba a la derecha | ámbar `#F2B92E` | juegos |
  | Abajo a la izquierda | verde `#2FB585` | apuntes |
  | Abajo a la derecha | `--ink` | nosotros |

- `assets/logo.svg` y los iconos de `icons/` llevan el símbolo sobre una placa `#131417` con radio 16/64. La cuarta pieza es `#F2F1EC`.
- En la cabecera el símbolo va sin placa y se anima:
  - al cargar, las piezas entran girando una tras otra;
  - al pasar el ratón o al enfocar con el teclado, cada pieza gira 90°, como baldosas que se recolocan.
- Al lado, «Núñez Souto» va en Instrument Serif de 23px.

## Iconos

- Iconos de trazo de 1.9px, dibujados en SVG con el mismo estilo que el logo. No se usan emojis.
