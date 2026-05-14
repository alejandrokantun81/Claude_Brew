# Style Guide — Claude Brew

> Guía de lenguaje visual para diseñadores, desarrolladores y contribuidores.

---

## 1. Identidad Visual

**Claude Brew** es una aplicación de cafetería digital con energía de puesto de comida callejero latinoamericano. La estética es **verde, audaz y celebratoria** — no minimalista ni corporativa. Cada pantalla debe sentirse como un anuncio de producto: vibrante, inmediata, con el producto como protagonista.

### Palabras clave de la marca
`vibrante` · `táctil` · `celebratorio` · `apetitoso` · `accesible` · `urgente`

### Lo que NO somos
- ✗ Minimalista nórdico (no fondos blancos vacíos)
- ✗ Corporativo elegante (no grises, no serif clásico)
- ✗ Sencillo / seguro (no diseño genérico tipo template)

---

## 2. Paleta de Color

### Color principal: Verde Esmeralda `#00A84F`

El verde es la base de todo. Se usa en:
- Fondo de navegación
- Botones primarios
- Fondos de hero y secciones destacadas
- Bordes activos, estados hover, íconos de acción

**Regla de uso**: El verde puede dominar hasta el 60% de una pantalla. No hay que tenerle miedo.

```
██████  #00A84F  brand-500  → Base
██████  #00C959  brand-400  → Hover
██████  #008A40  brand-600  → Active / Pressed
██████  #00E96B  brand-300  → Highlight, border
```

### Color acento: Amarillo Solar `#FFD600`

Para **precios**, **badges de promoción** y **CTAs de urgencia**. Siempre con texto negro sobre él.

```
██████  #FFD600  accent-400  → Base
```

**Regla**: El amarillo es SOLO para dar urgencia. Máximo 1-2 elementos por pantalla.

### Neutros — Ink

```
██████  #0D0D0D  ink-950  → Texto principal, fondos oscuros
██████  #4A4A4A  ink-700  → Texto secundario
██████  #CCCCCC  ink-300  → Bordes, separadores
██████  #F5F5F5  ink-100  → Superficies alternadas
██████  #FFFFFF  ink-0    → Fondos base, texto en verde
```

### Modo oscuro

La app soporta dark mode. En oscuro, el verde se clarifica a `brand-400 (#00C959)` y el fondo base es `ink-950 (#0D0D0D)`.

---

## 3. Tipografía

### Sistema de 3 fuentes

| Fuente        | Rol              | Característica                        |
|--------------|-----------------|--------------------------------------|
| **Bebas Neue** | Display / Hero  | Condensada, negra, impactante        |
| **Oswald**    | Headings / UI   | Condensada, legible, versátil        |
| **DM Sans**   | Body / Forms    | Humanista, cálida, altamente legible |

### Reglas de tipografía

1. **Los titulares son GRANDES.** Un h1 de hero mide mínimo 60px. No hay timidez.
2. **Bebas Neue siempre en mayúsculas.** La fuente está diseñada así.
3. **Nunca mezclar más de 2 familias en un componente.**
4. **El cuerpo es DM Sans a 16px, line-height 1.5.** No negociar.
5. **Precios usan Bebas Neue o DM Sans Mono.** El número es el héroe.

### Jerarquía visual

```
DISPLAY HERO (Bebas Neue, 72-128px)
  ↓
Heading Sección (Oswald Bold, 30-48px)
  ↓
Subheading / Card Title (Oswald Semibold, 20-24px)
  ↓
Body Lead (DM Sans Medium, 18px)
  ↓
Body Base (DM Sans Regular, 16px)
  ↓
Caption / Meta (DM Sans Regular, 12-14px)
```

---

## 4. Espaciado y Layout

### Grid

- **Móvil**: 4 columnas, gutter 16px, margen 16px
- **Tablet**: 8 columnas, gutter 24px, margen 24px
- **Desktop**: 12 columnas, gutter 32px, contenedor max 1280px

### Principios de espaciado

- **Generoso internamente, denso externamente.** Las cards tienen padding generoso dentro, pero se empaquetan juntas en grids.
- **Múltiplos de 4.** Ningún valor de padding, margin o gap que no sea múltiplo de 4px.
- **Densidad asimétrica.** En mobile, menos margen horizontal, más margen vertical entre secciones.

### Alturas mínimas táctiles

Todo elemento interactivo (botón, link, input) tiene **mínimo 44px de altura** en móvil.

---

## 5. Componentes — Principios

### Botones

Tres variantes:

| Variante   | Apariencia                          | Uso                              |
|-----------|-------------------------------------|----------------------------------|
| `primary`  | Fondo verde + texto blanco          | Acción principal                 |
| `secondary`| Borde negro + fondo transparente    | Acción secundaria                |
| `accent`   | Fondo amarillo + texto negro        | CTA de urgencia / promoción      |

- Radio: `--radius-full` (pill) para CTAs principales. `--radius-md` para acciones secundarias.
- Mínimo de padding horizontal: 24px.
- Tienen sombra de marca en hover.

### Cards de Producto

- Fondo blanco, radio `--radius-xl` (16px).
- Imagen del producto ocupa 50-60% de la altura de la card.
- Badge de precio en amarillo `accent-400`, posicionado en overlap sobre la imagen.
- Sombra `--shadow-md` en reposo, `--shadow-hard-md` en hover (transición 200ms).
- El nombre del producto usa Oswald Bold.

### Badges y Tags

| Tipo        | Color de fondo   | Color texto | Forma     |
|------------|-----------------|------------|-----------|
| `promo`     | `accent-400`     | `ink-950`   | Pill / sm |
| `new`       | `brand-500`      | `ink-0`     | Pill / sm |
| `price`     | `accent-400`     | `ink-950`   | Redondo   |
| `category`  | `ink-100`        | `ink-800`   | Pill / sm |
| `soldout`   | `ink-300`        | `ink-600`   | Pill / sm |

### Navigation Bar

- Fondo: `brand-500` (verde) en modo claro.
- Texto y íconos: `ink-0` (blanco).
- Altura fija: `--height-nav` (64px).
- En scroll: añade `--shadow-lg`.
- Logo: Bebas Neue, 28px, blanco.

### Formularios / Inputs

- Borde: `ink-300`, `2px solid`.
- Focus: borde `brand-500`, ring `brand-500/30`.
- Error: borde `error-500`, ring `error-500/30`.
- Fondo: siempre blanco.
- Radio: `--radius-md` (8px).
- Placeholder: `ink-400`.

---

## 6. Iconografía

- **Estilo**: Outlined (no filled) para íconos de UI. Filled solo para estados activos.
- **Tamaño base**: 24px en UI, 20px en compacto, 32px en hero sections.
- **Color**: Hereda del contexto. Nunca usa color propio que no sea el del texto circundante o brand.
- **Librería recomendada**: Lucide React (consistent, tree-shakeable).

---

## 7. Movimiento y Animación

### Principios

1. **Propósito primero.** Nada se mueve sin razón. La animación confirma una acción o guía la atención.
2. **Velocidad percibida.** La UI debe sentirse rápida. El `--duration-normal` (200ms) es el máximo para feedback de usuario.
3. **Física real.** Las entradas usan `ease-out` (deceleran). Las salidas usan `ease-in` (aceleran). Los pops usan `ease-spring`.

### Animaciones estándar

| Patrón              | Duración   | Easing       | Uso                          |
|--------------------|-----------|-------------|------------------------------|
| Hover state         | 200ms     | ease-out    | Botones, cards, links        |
| Modal enter         | 300ms     | ease-out    | Desde escala 0.95 → 1        |
| Modal exit          | 200ms     | ease-in     | Hacia escala 0.95 → 0        |
| Toast slide-in      | 350ms     | ease-spring | Desde abajo 20px → 0         |
| Page transition     | 400ms     | ease-out    | Fade + slide vertical 8px    |
| Card hover scale    | 200ms     | ease-spring | scale(1) → scale(1.02)       |
| Badge pop           | 300ms     | ease-bounce | scale(0) → scale(1) al montar|
| Number count-up     | 500ms     | ease-out    | Precios y contadores         |
| Stagger list items  | 50ms/item | ease-out    | Listas de menú, grids        |

### Accesibilidad

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```
Siempre incluir este reset en `globals.css`.

---

## 8. Fotografía y Medios

### Estilo de producto

- Fondo transparente o en ambiente del producto.
- Luz brillante, colores saturados y apetitosos.
- Ángulo: 3/4 frontal o picado suave.
- Sin sombras de estudio artificiales.

### Tratamiento en la UI

- Las imágenes de producto siempre tienen `object-fit: cover`.
- Placeholder mientras carga: verde `brand-50` con shimmer animation.
- Aspect ratio estándar de cards: `4/3` o `1/1` (cuadrado).

---

## 9. Accesibilidad

### Contraste mínimo (WCAG AA)

| Combinación                        | Ratio   | Estado |
|-----------------------------------|---------|--------|
| Texto blanco sobre `brand-500`     | 4.8:1   | ✓ AA   |
| Texto negro sobre `accent-400`     | 11.2:1  | ✓ AAA  |
| Texto `ink-950` sobre blanco       | 19.5:1  | ✓ AAA  |
| Texto `ink-600` sobre blanco       | 5.7:1   | ✓ AA   |

### Otras reglas

- Todo elemento interactivo tiene estado `:focus-visible` con ring de 2px `brand-500`.
- Íconos decorativos tienen `aria-hidden="true"`.
- Imágenes siempre tienen `alt` descriptivo.
- Formularios usan `<label>` asociado o `aria-label`.
- Modales atrapan el foco (`focus trap`) mientras están abiertos.

---

## 10. Do's and Don'ts

### ✓ Hacer

- Usar el verde como fondo de secciones completas, no solo como acento.
- Tipografía display (Bebas Neue) para precios y promociones en tamaño grande.
- Shadows de marca (verde) en botones primarios.
- Animaciones de entrada con stagger para listas de menú.
- Imágenes de producto grandes y con presencia.

### ✗ No hacer

- No usar púrpura, azul o rojo como colores principales.
- No texto pequeño sobre fondos verde — mínimo 16px sobre brand-500.
- No usar Arial, Roboto, Inter, ni system fonts para headings.
- No más de 3 fuentes en ningún componente.
- No crear botones sin estado hover definido.
- No animar más de 3 propiedades simultáneamente en el mismo elemento.
