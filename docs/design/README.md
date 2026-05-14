# Claude Brew — Design System

Sistema de diseño oficial para la aplicación **Claude Brew Cafetería**.  
Basado en la identidad visual de la marca: energética, verde vibrante, audaz.

## Archivos

| Archivo | Contenido |
|---|---|
| [`style-guide.md`](./style-guide.md) | Identidad visual, colores, tipografía, espaciado, movimiento, fotografía, accesibilidad y do's/don'ts |
| [`tokens.css`](./tokens.css) | Tokens de diseño como CSS custom properties (Tailwind v4 `@theme`) — fuente de verdad |
| [`tokens.md`](./tokens.md) | Referencia completa de tokens con valores, uso y tablas de acceso rápido |
| [`components.md`](./components.md) | Especificaciones detalladas: anatomía, variantes, props TypeScript y código de referencia para 14 componentes |

## Stack tecnológico

- **Framework**: Next.js 16 (App Router)
- **UI**: React 19
- **Estilos**: Tailwind CSS v4 (`@theme` en CSS, sin `tailwind.config.js`)
- **Tipografía**: Google Fonts via `next/font/google` (Bebas Neue · Oswald · DM Sans)
- **Lenguaje**: TypeScript 5

## Identidad de marca en una línea

> Verde esmeralda (#00A84F) dominante · Bebas Neue en titulares · Amarillo solar (#FFD600) para precios y promos · Sombras duras brutalistas · Escalas táctiles de 44px mínimo.

## Principios de diseño

1. **Energía antes que elegancia** — La marca es vívida, ruidosa y celebratoria.
2. **Verde como protagonista** — El verde esmeralda domina; el amarillo lo potencia.
3. **Tipografía que grita** — Los titulares son enormes y condensados; el cuerpo es limpio.
4. **Escala generosa** — Los elementos son grandes, táctiles y legibles en móvil.
5. **Movimiento intencional** — Las animaciones refuerzan la frescura del producto.

## Cómo usar los tokens en la app

Los tokens ya están integrados en `cafeteria/app/globals.css` vía `@theme`.  
Tailwind v4 los expone automáticamente como clases utilitarias:

```tsx
// Colores de marca disponibles como clases Tailwind:
<div className="bg-brand-500 text-ink-0">          // Verde + blanco
<span className="bg-accent-400 text-ink-950">     // Amarillo + negro
<button className="shadow-brand-md hover:shadow-brand-lg">

// Fuentes:
<h1 className="font-display text-7xl">            // Bebas Neue
<h2 className="font-heading font-bold text-3xl">  // Oswald
<p className="font-body text-md">                 // DM Sans
```

## Referencias visuales

Las imágenes de referencia de marca están en [`references/`](./references/).

| Archivo | Descripción |
|---|---|
| `1.png` | Social media kit — estilo, colores y tipografía de referencia principal |

## Guía rápida de fuentes (layout.tsx)

```tsx
import { Bebas_Neue, Oswald, DM_Sans } from 'next/font/google';

const bebasNeue = Bebas_Neue({ weight: '400', subsets: ['latin'], variable: '--font-bebas-neue', display: 'swap' });
const oswald = Oswald({ subsets: ['latin'], weight: ['400','500','600','700'], variable: '--font-oswald', display: 'swap' });
const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans', display: 'swap' });

// En <html className={`${bebasNeue.variable} ${oswald.variable} ${dmSans.variable} ...`}>
```
