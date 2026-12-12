# DESIGN.md · nunezsouto.com

Dirección: **papel de taller**. La web es una hoja casi blanca, con una retícula de puntos que reacciona al cursor y tres colores de sección que solo aparecen donde aportan información. La idea sale del logo: una «N» que une cuatro nodos de colores. Todo es tipografía, líneas finas y las carátulas de cada proyecto; nada de degradados ni vidrio.

Los valores viven como variables CSS en `assets/hub.css`. Las páginas usan siempre los nombres, nunca los valores.

## Color

| Token | Claro | Oscuro | Papel |
|---|---|---|---|
| `--bg` | `#F6F6F3` | `#0E0F11` | Fondo de página |
| `--surface` | `#FFFFFF` | `#17191C` | Tarjetas, buscador, notas |
| `--sunken` | `#EEEEEA` | `#1F2125` | Opción seleccionada, botones discretos al pasar |
| `--ink` | `#121316` | `#F1F1EE` | Texto principal, botón principal, foco |
| `--ink-2` | `#464A52` | `#B6B9C0` | Texto secundario (entradillas, descripciones) |
| `--ink-3` | `#646973` | `#8E929B` | Etiquetas, fechas, numeración (5:1 sobre el fondo) |
| `--line` | `#E3E3DD` | `#25272B` | Separadores y bordes |
| `--line-2` | `#CACAC2` | `#35383D` | Bordes de controles, puntos de la retícula |

Colores de sección: se usan para rellenos (`--c`, con su texto encima `--on`) y, en su versión de texto (`--ct`), para etiquetas y enlaces sobre el fondo.

| Sección | Relleno `--c` | Texto encima `--on` | Texto sobre fondo claro / oscuro |
|---|---|---|---|
| Herramientas | `#2E5BFF` | `#FFFFFF` | `#2E5BFF` / `#7C98FF` |
| Juegos | `#F2A900` | `#121316` | `#8F5F00` / `#F2B92E` |
| Apuntes | `#127A5B` | `#FFFFFF` | `#127A5B` / `#3CC596` |

No hay color primario aparte: las acciones usan `--ink`. Todo el texto cumple al menos 4,5:1.

## Tipografía

- **Schibsted Grotesk** (400–800): titulares y texto.
- **JetBrains Mono** (400–500): etiquetas, numeración, fechas y subdominios. Solo en tamaños pequeños.

| Rol | Tamaño | Interlineado | Peso |
|---|---|---|---|
| Titular grande | `clamp(40px, 8.4vw, 108px)` | 0.95 | 700, tracking −0.045em |
| Nombre de sección en el índice | `clamp(28px, 4.2vw, 52px)` | 1 | 650 |
| H2 | 28px | 1.15 | 700 |
| Título de tarjeta | 19px (destacada 30px) | 1.25 | 650 |
| Entradilla | `clamp(17px, 1.5vw, 20px)` | 1.5 | 400 |
| Texto | 16px | 1.55 | 400 |
| Etiqueta mono | 12–13px | 1.3 | 500, mayúsculas con tracking 0.06em |

## Espacio y medidas

- Escala de 4: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128.
- Contenido con **ancho máximo de 1200px** (`--max`) y márgenes laterales `clamp(20px, 4vw, 48px)`. En pantallas grandes la web no se estira; en móvil ocupa todo el ancho.
- Separación entre bloques: `clamp(64px, 10vh, 120px)`. Cabecera fija de 64px.

## Forma y profundidad

- Radios: 6px (chips, campos), 12px (tarjetas), 20px (notas, buscador).
- Una sola sombra (`--shadow`), solo para lo que flota: buscador, nota del dato curioso, vista previa.

## Componentes

- **Cabecera**: logo animado, secciones con su punto de color, buscador (⌘K / Ctrl K) y botón de tema claro u oscuro. El tema se guarda en una cookie de `.nunezsouto.com`, así que se mantiene en todos los subdominios.
- **Índice de secciones**: filas numeradas. Al pasar el ratón, el color de la sección rellena la fila de izquierda a derecha y una vista previa con las carátulas sigue al cursor. En pantallas táctiles, las carátulas van dentro de la fila.
- **Tarjeta**: carátula 4:3, etiqueta mono con tipo y fecha, título, descripción en 3 líneas y acción (Jugar, Abrir, Estudiar). Al pasar el ratón: un foco de luz sigue al cursor y la imagen se acerca un poco. La más reciente de cada sección sale destacada en doble ancho.
- **Carril «Lo último»**: fila horizontal con desplazamiento por imán, flechas y arrastre con el ratón.
- **Botones**: principal (`--ink` sobre `--bg`), secundario (borde `--line-2`) y discreto (sin borde, `--sunken` al pasar). Foco visible: contorno de 2px en `--ink`.
- **Chips de filtro**: borde `--line-2`; el activo, relleno `--ink`.

## Movimiento

- La retícula de puntos de la cabecera se aparta y se colorea cerca del cursor, y ondula despacio.
- La palabra del titular rota entre las secciones con su color.
- Los bloques entran con un desplazamiento corto de 14px.
- Con `prefers-reduced-motion` todo queda quieto.

## Imágenes e iconos

- Carátulas 4:3 de cada proyecto (`covers/`), sin filtros.
- Iconos de trazo de 1.9px dibujados a mano en SVG, del mismo estilo que el logo. Sin emojis.
