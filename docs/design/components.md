# Especificaciones de Componentes — Claude Brew

> Documentación de todos los componentes UI: anatomía, variantes, props, tokens y código de referencia.  
> Stack: **Next.js 16 · React 19 · Tailwind CSS v4 · TypeScript 5**

---

## Índice

1. [Button](#1-button)
2. [Badge](#2-badge)
3. [ProductCard](#3-productcard)
4. [CategoryChip](#4-categorychip)
5. [PriceTag](#5-pricetag)
6. [NavBar](#6-navbar)
7. [PromoBanner](#7-promobanner)
8. [Input](#8-input)
9. [QuantityControl](#9-quantitycontrol)
10. [CartItem](#10-cartitem)
11. [SectionHeader](#11-sectionheader)
12. [Toast](#12-toast)
13. [Modal](#13-modal)
14. [Skeleton](#14-skeleton)

---

## 1. Button

### Anatomía

```
[  Icono (opcional)  Etiqueta  ]
```

### Variantes

| Variante    | Fondo          | Texto         | Borde       | Sombra hover      |
|------------|---------------|--------------|-------------|------------------|
| `primary`   | `brand-500`    | `ink-0`       | —           | `shadow-brand-md` |
| `secondary` | transparent    | `ink-950`     | `ink-950 2px` | `shadow-hard-sm` |
| `accent`    | `accent-400`   | `ink-950`     | —           | `shadow-hard-sm`  |
| `ghost`     | transparent    | `brand-500`   | —           | —                |
| `danger`    | `error-500`    | `ink-0`       | —           | —                |

### Tamaños

| Tamaño | Altura        | Padding H | Font-size  | Border radius |
|-------|--------------|-----------|-----------|---------------|
| `sm`  | 32px          | 16px      | `text-sm`  | `radius-md`   |
| `md`  | 44px (táctil) | 24px      | `text-md`  | `radius-full` |
| `lg`  | 52px          | 32px      | `text-lg`  | `radius-full` |

### Props TypeScript

```typescript
interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'accent' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  isDisabled?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
}
```

### Código de referencia

```tsx
// app/components/ui/Button.tsx
export function Button({
  variant = 'primary',
  size = 'md',
  isLoading,
  isDisabled,
  children,
  ...props
}: ButtonProps) {
  const base = 'inline-flex items-center justify-center gap-2 font-body font-semibold transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2';

  const variants = {
    primary:   'bg-brand-500 text-white rounded-full shadow-brand-sm hover:bg-brand-400 hover:shadow-brand-md active:bg-brand-600 focus-visible:ring-brand-500',
    secondary: 'bg-transparent text-ink-950 border-2 border-ink-950 rounded-md hover:shadow-hard-sm active:translate-x-[3px] active:translate-y-[3px]',
    accent:    'bg-accent-400 text-ink-950 rounded-full hover:bg-accent-300 hover:shadow-hard-sm',
    ghost:     'bg-transparent text-brand-500 rounded-full hover:bg-brand-50',
    danger:    'bg-error-500 text-white rounded-full hover:opacity-90',
  };

  const sizes = {
    sm: 'h-8 px-4 text-sm',
    md: 'h-11 px-6 text-base',
    lg: 'h-[52px] px-8 text-lg',
  };

  return (
    <button
      disabled={isDisabled || isLoading}
      className={`${base} ${variants[variant]} ${sizes[size]} disabled:opacity-50 disabled:cursor-not-allowed`}
      {...props}
    >
      {isLoading ? <Spinner /> : children}
    </button>
  );
}
```

### Estados

- **Default**: color base
- **Hover**: color más claro + sombra elevada
- **Active/Pressed**: color más oscuro, translate(1px, 1px) en variante secondary
- **Disabled**: `opacity-50`, cursor `not-allowed`
- **Loading**: spinner reemplaza contenido, `opacity-70`
- **Focus**: ring de 2px `brand-500`

---

## 2. Badge

### Anatomía

```
[ • Etiqueta ]  o  [ Etiqueta ]
```

### Variantes

| Variante   | Fondo        | Texto       | Uso                     |
|-----------|-------------|------------|-------------------------|
| `promo`    | `accent-400` | `ink-950`   | Descuentos, ofertas      |
| `new`      | `brand-500`  | `ink-0`     | Producto nuevo           |
| `category` | `ink-100`    | `ink-700`   | Filtros, categorías      |
| `soldout`  | `ink-300`    | `ink-500`   | Agotado                 |
| `hot`      | `#FF5722`    | `ink-0`     | Trending / popular       |

### Tamaños

| Tamaño | Font-size  | Padding H | Padding V | Radius   |
|-------|-----------|----------|----------|---------|
| `xs`  | `text-2xs` | 6px      | 2px      | `radius-sm`  |
| `sm`  | `text-xs`  | 8px      | 3px      | `radius-full` |
| `md`  | `text-sm`  | 12px     | 4px      | `radius-full` |

### Código de referencia

```tsx
// app/components/ui/Badge.tsx
export function Badge({ variant = 'category', size = 'sm', children }: BadgeProps) {
  const variants = {
    promo:    'bg-accent-400 text-ink-950',
    new:      'bg-brand-500 text-white',
    category: 'bg-ink-100 text-ink-700',
    soldout:  'bg-ink-300 text-ink-500',
    hot:      'bg-[#FF5722] text-white',
  };
  const sizes = {
    xs: 'text-[10px] px-1.5 py-0.5 rounded-sm',
    sm: 'text-xs px-2 py-0.5 rounded-full',
    md: 'text-sm px-3 py-1 rounded-full',
  };
  return (
    <span className={`inline-flex items-center font-body font-semibold ${variants[variant]} ${sizes[size]}`}>
      {children}
    </span>
  );
}
```

---

## 3. ProductCard

### Anatomía

```
┌─────────────────────┐
│    [Badge New]       │  ← Badge superpuesto
│   IMAGEN PRODUCTO   │
│      (60% altura)   │
├─────────────────────┤
│  Nombre Producto    │  ← Oswald Bold, text-xl
│  Descripción corta  │  ← DM Sans, text-sm, ink-600
│                     │
│  [PriceTag]  [+]   │  ← Precio + botón añadir
└─────────────────────┘
```

### Variantes

| Variante    | Descripción                                   |
|------------|-----------------------------------------------|
| `default`  | Card vertical estándar para grids             |
| `featured` | Card horizontal más grande para featured      |
| `compact`  | Card horizontal pequeña para listas           |

### Props TypeScript

```typescript
interface ProductCardProps {
  id: string;
  name: string;
  description?: string;
  price: number;
  image: string;
  badge?: 'new' | 'promo' | 'hot' | 'soldout';
  badgeLabel?: string;
  isFavorite?: boolean;
  variant?: 'default' | 'featured' | 'compact';
  onAddToCart?: (id: string) => void;
  onFavoriteToggle?: (id: string) => void;
}
```

### Tokens usados

```
Fondo:         surface-card (white)
Borde-radius:  radius-xl (16px)
Sombra:        shadow-md → shadow-hard-md en hover
Transición:    200ms ease-spring
Imagen ratio:  aspect-[4/3]
Nombre:        font-heading, text-xl, font-bold, ink-950
Desc:          font-body, text-sm, ink-600
Padding:       spacing-4 (16px)
Gap interno:   spacing-2 (8px)
```

### Comportamiento

- **Hover**: `scale(1.02)`, sombra cambia a `shadow-hard-md`
- **Tap (móvil)**: feedback de escala `scale(0.98)` 100ms
- **Añadir al carrito**: botón `+` se convierte en control de cantidad
- **Favorito**: corazón toggle con animación scale bounce

---

## 4. CategoryChip

### Uso

Filtros horizontales desplazables en la sección de menú.

```
[Todos] [Bebidas ☕] [Comida 🥐] [Postres 🍰] [Promos 🏷️]
```

### Props

```typescript
interface CategoryChipProps {
  label: string;
  icon?: React.ReactNode;
  isActive?: boolean;
  onClick?: () => void;
}
```

### Tokens

```
Inactivo:  bg-ink-100, text-ink-700, border-transparent
Activo:    bg-brand-500, text-white, border-brand-500
Hover:     bg-brand-50, text-brand-700
Altura:    40px (táctil en móvil)
Padding H: 16px
Radius:    radius-full (pill)
Font:      font-body font-medium text-sm
```

---

## 5. PriceTag

### Variantes

| Variante    | Descripción                             |
|------------|----------------------------------------|
| `default`  | Precio simple                          |
| `offer`    | Precio tachado + precio actual         |
| `badge`    | Precio en círculo amarillo (superpuesto)|

### Código de referencia

```tsx
// app/components/ui/PriceTag.tsx
export function PriceTag({ price, originalPrice, variant = 'default', currency = '$' }: PriceTagProps) {
  if (variant === 'badge') {
    return (
      <div className="flex items-center justify-center w-14 h-14 rounded-full bg-accent-400 shadow-hard-sm">
        <span className="font-display text-2xl text-ink-950 leading-none">{price}k</span>
      </div>
    );
  }
  return (
    <div className="flex items-baseline gap-2">
      {originalPrice && (
        <span className="font-body text-sm text-ink-400 line-through">{currency}{originalPrice}</span>
      )}
      <span className="font-display text-3xl text-ink-950 leading-none">{currency}{price}</span>
    </div>
  );
}
```

---

## 6. NavBar

### Anatomía

```
┌──────────────────────────────────────────────┐
│  [☰]  CLAUDE BREW  [Buscar] [Carrito (3)]   │
└──────────────────────────────────────────────┘
```

### Tokens

```
Fondo:         brand-500
Texto / icons: ink-0 (white)
Altura:        height-nav (64px)
Padding H:     spacing-4 (16px) en móvil / spacing-8 (32px) en desktop
Shadow scroll: shadow-lg
Transición:    shadow 200ms ease-out
Logo font:     font-display text-3xl tracking-wide
```

### Comportamiento

- **Scroll up**: NavBar visible con shadow
- **Scroll down rápido**: NavBar se oculta con `translateY(-100%)` (300ms ease-in)
- **Carrito**: badge numérico sobre ícono, animación bounce al añadir item

---

## 7. PromoBanner

### Anatomía

```
┌──────────────────────────────────────────────┐
│  [IMAGEN PRODUCTO]          17 Agustus       │
│                          COMING SOON         │
│                     [Ver más →]             │
└──────────────────────────────────────────────┘
```

Fondo: `brand-500`. Texto principal: Bebas Neue, enorme. Elementos decorativos: coffee beans SVG dispersos.

### Props

```typescript
interface PromoBannerProps {
  title: string;
  subtitle?: string;
  date?: string;
  image: string;
  ctaLabel?: string;
  ctaHref?: string;
  variant?: 'hero' | 'inline' | 'story';
}
```

### Tokens

```
Fondo:         brand-500
Título:        font-display text-7xl/text-8xl text-white
Subtítulo:     font-heading text-2xl text-white/80
Badge fecha:   accent-400 bg, ink-950 text, radius-full
Padding:       spacing-8 (32px)
Min-height:    320px en móvil, 480px en desktop
```

---

## 8. Input

### Anatomía

```
Label
┌────────────────────────────────┐
│ Placeholder / Valor           │
└────────────────────────────────┘
Helper text / Error message
```

### Estados

| Estado   | Borde              | Ring                    |
|---------|-------------------|------------------------|
| Default  | `ink-300` 2px      | —                      |
| Hover    | `ink-500` 2px      | —                      |
| Focus    | `brand-500` 2px    | `brand-500/20` 3px     |
| Error    | `error-500` 2px    | `error-500/20` 3px     |
| Disabled | `ink-200` 1px      | `bg-ink-50`            |

### Tokens

```
Fondo:     white
Altura:    height-input (44px)
Padding H: spacing-4 (16px)
Radius:    radius-md (8px)
Font:      font-body text-md
Placeholder: ink-400
Label:     font-body text-sm font-medium ink-700
Helper:    font-body text-xs ink-500
Error msg: font-body text-xs error-500
```

---

## 9. QuantityControl

### Anatomía

```
[−]  2  [+]
```

### Tokens

```
Botones:    w-8 h-8, bg-brand-500, text-white, radius-md
Input:      w-10, text-center, font-body font-bold text-lg
Gap:        spacing-2 (8px)
Transición: 100ms ease-out en hover
```

### Comportamiento

- Mínimo valor: `1`
- En `1`: botón `−` cambia a ícono de basura (eliminación del item)
- Animación: número hace `scale(1.2)` → `scale(1)` al cambiar (100ms spring)

---

## 10. CartItem

### Anatomía

```
┌────────────────────────────────────────┐
│ [IMG]  Nombre Producto       [× Eliminar]│
│        Variante: Grande                 │
│        [QuantityControl]    $15.00     │
└────────────────────────────────────────┘
```

### Tokens

```
Fondo:      white
Borde:      ink-100 1px bottom
Padding V:  spacing-4 (16px)
Imagen:     w-16 h-16, radius-md, object-cover
Nombre:     font-heading text-lg font-semibold
Variante:   font-body text-sm ink-500
Precio:     font-display text-2xl ink-950
```

---

## 11. SectionHeader

### Anatomía

```
TÍTULO DE SECCIÓN          [Ver todos →]
Subtítulo opcional
```

### Props

```typescript
interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  action?: { label: string; href: string };
  align?: 'left' | 'center';
}
```

### Tokens

```
Título:    font-heading font-bold text-3xl ink-950
Subtítulo: font-body text-md ink-600
Action:    font-body text-sm text-brand-500 font-semibold hover:underline
Margin B:  spacing-8 (32px) antes del contenido siguiente
```

---

## 12. Toast

### Variantes

| Tipo       | Ícono  | Color barra izquierda |
|-----------|-------|-----------------------|
| `success` | ✓      | `brand-500`           |
| `error`   | ✗      | `error-500`           |
| `warning` | ⚠      | `accent-400`          |
| `info`    | ℹ      | `info-500`            |

### Comportamiento

- Entrada: `slide-up` desde bottom 20px + `fade-in` (350ms ease-spring)
- Salida: `slide-down` + `fade-out` (200ms ease-in)
- Auto-dismiss: 4000ms por defecto
- Posición: `bottom-4 right-4` en desktop, `bottom-4 inset-x-4` en móvil
- Máximo apilado: 3 toasts simultáneos

### Tokens

```
Fondo:      white
Radius:     radius-lg (12px)
Shadow:     shadow-xl
Padding:    spacing-4 (16px)
Min-width:  280px
Max-width:  360px
Barra:      w-1 rounded-full
Título:     font-body font-semibold text-md ink-950
Mensaje:    font-body text-sm ink-600
```

---

## 13. Modal

### Anatomía

```
[Overlay semitransparente ink-950/60]
  ┌────────────────────────────────┐
  │  Título de Modal          [×]  │
  │  ─────────────────────────    │
  │  Contenido variable           │
  │                               │
  │  [Cancelar]       [Confirmar] │
  └────────────────────────────────┘
```

### Tokens

```
Overlay:   ink-950/60, backdrop-blur-sm
Panel:     white, radius-2xl (24px), shadow-2xl
Padding:   spacing-6 (24px)
Max-width: 480px (default), 640px (large)
Título:    font-heading font-bold text-2xl
Enter:     scale(0.95) opacity(0) → scale(1) opacity(1), 300ms ease-out
Exit:      scale(0.95) opacity(0), 200ms ease-in
```

### Accesibilidad

- `role="dialog"`, `aria-modal="true"`, `aria-labelledby`
- Focus trap mientras está abierto
- Cerrar con `Escape`
- Return focus al elemento disparador al cerrar

---

## 14. Skeleton

### Uso

Placeholder de carga que imita la forma del contenido real.

### Variantes

```
skeleton-text    → h-4, radius-sm, width variable
skeleton-card    → aspect-[4/3], radius-xl
skeleton-avatar  → w-10 h-10, radius-full
skeleton-badge   → h-6 w-16, radius-full
```

### Animación

```css
@keyframes shimmer {
  0%   { background-position: -200% 0; }
  100% { background-position:  200% 0; }
}

.skeleton {
  background: linear-gradient(
    90deg,
    var(--color-ink-100) 25%,
    var(--color-ink-50) 50%,
    var(--color-ink-100) 75%
  );
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite ease-in-out;
}
```

---

## Convenciones de Archivos

```
app/
  components/
    ui/           ← Componentes genéricos (Button, Badge, Input…)
    layout/       ← NavBar, Footer, PageWrapper
    features/     ← ProductCard, CartItem, PromoBanner…
  lib/
    tokens.ts     ← Re-exporta tokens como constantes TS si se necesitan en JS
```

## Guía de importación de fuentes (layout.tsx)

```tsx
import { Bebas_Neue, Oswald, DM_Sans } from 'next/font/google';

const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-bebas-neue',
  display: 'swap',
});

const oswald = Oswald({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-oswald',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
});

// En el <html>:
// className={`${bebasNeue.variable} ${oswald.variable} ${dmSans.variable}`}
```
