# Design Tokens — Referencia Completa

> Fuente de verdad para todos los valores de diseño de **Claude Brew**.  
> Los tokens se definen en [`tokens.css`](./tokens.css) y se consumen vía clases de Tailwind CSS v4.

---

## Colores

### Paleta Primaria — Verde Esmeralda

La identidad visual de la marca. Domina interfaces, botones, fondos y estados activos.

| Token CSS                  | Valor HEX  | Tailwind class          | Uso                        |
|---------------------------|-----------|------------------------|---------------------------|
| `--color-brand-50`        | `#e6fff0`  | `bg-brand-50`           | Fondos de página muy suaves |
| `--color-brand-100`       | `#b3ffd4`  | `bg-brand-100`          | Fondos de sección          |
| `--color-brand-200`       | `#66ffaa`  | `bg-brand-200`          | Highlights                 |
| `--color-brand-300`       | `#00e96b`  | `bg-brand-300`          | Bordes activos             |
| `--color-brand-400`       | `#00c959`  | `bg-brand-400`          | Hover de botón primario    |
| `--color-brand-500`       | `#00a84f`  | `bg-brand-500`          | **BASE — botones, nav**    |
| `--color-brand-600`       | `#008a40`  | `bg-brand-600`          | Active/pressed             |
| `--color-brand-700`       | `#006b31`  | `bg-brand-700`          | Dark elements              |
| `--color-brand-800`       | `#004d23`  | `bg-brand-800`          | Texto en fondos claros     |
| `--color-brand-900`       | `#002f15`  | `bg-brand-900`          | Modo oscuro profundo       |
| `--color-brand-950`       | `#001509`  | `bg-brand-950`          | Fondo hero dark            |

### Paleta Acento — Amarillo Solar

Reservado para precios, badges de promo, y CTAs secundarios de alta energía.

| Token CSS                  | Valor HEX  | Tailwind class          | Uso                        |
|---------------------------|-----------|------------------------|---------------------------|
| `--color-accent-400`      | `#ffd600`  | `bg-accent-400`         | **BASE — precio, badge**   |
| `--color-accent-300`      | `#ffe000`  | `bg-accent-300`         | Hover badge                |
| `--color-accent-500`      | `#f5c800`  | `bg-accent-500`         | Active badge               |

### Neutros — Ink

| Token CSS              | Valor HEX  | Uso                         |
|-----------------------|-----------|----------------------------|
| `--color-ink-950`     | `#0d0d0d`  | Texto principal, fondos oscuros |
| `--color-ink-800`     | `#2e2e2e`  | Texto secundario           |
| `--color-ink-600`     | `#6b6b6b`  | Texto auxiliar, placeholder |
| `--color-ink-300`     | `#cccccc`  | Bordes, separadores        |
| `--color-ink-100`     | `#f5f5f5`  | Superficies alternadas     |
| `--color-ink-0`       | `#ffffff`  | Fondo base, texto en oscuro |

### Semánticos

| Token CSS                | Uso                       |
|-------------------------|--------------------------|
| `--color-error-500`     | Errores de formulario     |
| `--color-success-500`   | Confirmaciones (= brand)  |
| `--color-warning-500`   | Alertas (= accent)        |
| `--color-info-500`      | Notificaciones info       |

---

## Tipografía

### Familias de fuentes

| Variable CSS          | Fuente              | Rol                                | Carga                      |
|----------------------|--------------------|------------------------------------|---------------------------|
| `--font-display`     | **Bebas Neue**     | Titulares de hero y promociones    | `next/font/google`         |
| `--font-heading`     | **Oswald**         | Secciones, cards, subheads         | `next/font/google`         |
| `--font-body`        | **DM Sans**        | Cuerpo, UI, formularios            | `next/font/google`         |
| `--font-mono`        | **Geist Mono**     | Precios, códigos, números          | `next/font/local`          |

### Escala de tipo

| Token             | rem     | px   | Uso                            |
|------------------|---------|------|-------------------------------|
| `--text-2xs`     | 0.625   | 10   | Legal, etiquetas micro         |
| `--text-xs`      | 0.75    | 12   | Meta, timestamps               |
| `--text-sm`      | 0.875   | 14   | Labels, hints, captions        |
| `--text-md`      | 1.0     | 16   | **Cuerpo base**               |
| `--text-lg`      | 1.125   | 18   | Cuerpo destacado               |
| `--text-xl`      | 1.25    | 20   | Lead, subtítulos               |
| `--text-2xl`     | 1.5     | 24   | Card titles, h3                |
| `--text-3xl`     | 1.875   | 30   | Section headings, h2           |
| `--text-4xl`     | 2.25    | 36   | Page headings, h1              |
| `--text-5xl`     | 3.0     | 48   | Display headings               |
| `--text-6xl`     | 3.75    | 60   | Hero subtitles                 |
| `--text-7xl`     | 4.5     | 72   | Hero headings                  |
| `--text-8xl`     | 6.0     | 96   | Promo numbers/prices           |
| `--text-9xl`     | 8.0     | 128  | Hero display máximo            |

### Combinaciones de tipo — Recetas

```
DISPLAY HERO:
  font-family: --font-display
  font-size: --text-7xl / --text-9xl
  font-weight: 400 (Bebas Neue es siempre black)
  letter-spacing: --tracking-normal
  line-height: --leading-tight (1.1)

HEADING SECCIÓN:
  font-family: --font-heading
  font-size: --text-3xl / --text-4xl
  font-weight: --font-weight-bold (700)
  letter-spacing: --tracking-tight
  line-height: --leading-snug (1.25)

CARD TITLE:
  font-family: --font-heading
  font-size: --text-xl / --text-2xl
  font-weight: --font-weight-semibold (600)

BODY / PÁRRAFO:
  font-family: --font-body
  font-size: --text-md
  font-weight: --font-weight-regular (400)
  line-height: --leading-normal (1.5)

PRICE / BADGE:
  font-family: --font-display
  font-size: --text-4xl / --text-5xl
  color: --color-ink-950 sobre --color-accent-400
```

---

## Espaciado

Base: **4px**. Todos los espacios son múltiplos de 4.

| Token            | px   | rem    | Uso típico                         |
|-----------------|------|--------|-----------------------------------|
| `--spacing-1`   | 4    | 0.25   | Gap mínimo, icon padding           |
| `--spacing-2`   | 8    | 0.5    | Padding interno botón sm           |
| `--spacing-3`   | 12   | 0.75   | Gap entre badge/etiqueta           |
| `--spacing-4`   | 16   | 1.0    | Padding card, gap estándar         |
| `--spacing-6`   | 24   | 1.5    | Sección interna, gap md            |
| `--spacing-8`   | 32   | 2.0    | Padding sección                    |
| `--spacing-12`  | 48   | 3.0    | Espacio entre secciones            |
| `--spacing-16`  | 64   | 4.0    | Margen de layout principal         |
| `--spacing-24`  | 96   | 6.0    | Hero top/bottom padding            |
| `--spacing-32`  | 128  | 8.0    | Separación entre bloques grandes   |

---

## Bordes y Radio

| Token             | px   | Uso                                       |
|------------------|------|------------------------------------------|
| `--radius-none`  | 0    | Elementos brutalistas / tarjetas duras    |
| `--radius-sm`    | 4    | Tags, badges cuadrados                   |
| `--radius-md`    | 8    | Inputs, cards pequeñas                   |
| `--radius-lg`    | 12   | Cards de producto                        |
| `--radius-xl`    | 16   | Cards hero, modales                      |
| `--radius-2xl`   | 24   | Cards grandes                            |
| `--radius-full`  | 9999 | Pills, avatares, botones redondeados     |

---

## Sombras

### Neutras
| Token          | Uso                                    |
|---------------|---------------------------------------|
| `--shadow-sm` | Cards en reposo                        |
| `--shadow-md` | Cards hover, dropdowns                 |
| `--shadow-lg` | Modales, sidebars                      |
| `--shadow-xl` | Popovers, toasts                       |

### De marca (verde)
| Token               | Uso                                    |
|--------------------|---------------------------------------|
| `--shadow-brand-sm` | Botones primarios en reposo           |
| `--shadow-brand-md` | Botones primarios en hover            |
| `--shadow-brand-lg` | Elementos hero / CTA principales      |

### Dura / Brutalista
| Token               | Uso                                         |
|--------------------|---------------------------------------------|
| `--shadow-hard-sm` | Badges de promo, mini-cards de precio       |
| `--shadow-hard-md` | Cards de producto en hover                  |
| `--shadow-hard-lg` | Banners y elementos de alta energía         |

---

## Animaciones

| Token                   | Valor                        | Uso                           |
|------------------------|------------------------------|------------------------------|
| `--duration-fast`      | 100ms                        | Hover micro-states            |
| `--duration-normal`    | 200ms                        | Transiciones estándar         |
| `--duration-slow`      | 350ms                        | Page transitions, reveal      |
| `--duration-slower`    | 500ms                        | Hero animations               |
| `--ease-spring`        | cubic-bezier(0.34,1.56,...)  | Escalas, pop-in               |
| `--ease-bounce`        | cubic-bezier(0.68,-0.55,...) | Badges, notificaciones        |
| `--ease-out`           | cubic-bezier(0,0,0.2,1)     | Modales, dropdowns            |

---

## Alturas de Componentes Táctiles

Garantizan áreas de toque de 44px mínimo en móvil (WCAG 2.5.5).

| Token               | px  | Uso                   |
|--------------------|-----|-----------------------|
| `--height-btn-sm`  | 32  | Botón compacto (solo desktop) |
| `--height-btn-md`  | 44  | **Botón estándar**    |
| `--height-btn-lg`  | 52  | Botón CTA principal   |
| `--height-input`   | 44  | Inputs de formulario  |
| `--height-nav`     | 64  | Barra de navegación   |
