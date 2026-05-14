export type MenuCategory = 'Bebidas Espresso' | 'Bebidas Frías' | 'Pasteles' | 'Sándwiches';
export type MenuBadge = 'Popular' | 'Favorito de la casa';

export interface MenuItem {
  id: string;
  category: MenuCategory;
  name: string;
  description: string;
  price: number;
  badge?: MenuBadge;
  image: string;
}

export const CATEGORIES: MenuCategory[] = [
  'Bebidas Espresso',
  'Bebidas Frías',
  'Pasteles',
  'Sándwiches',
];

export const menuItems: MenuItem[] = [
  // ── Bebidas Espresso ─────────────────────────────────────────
  {
    id: 'espresso-solo',
    category: 'Bebidas Espresso',
    name: 'Espresso Solo',
    description: 'Doble extracción de origen único Etiopía. Cuerpo intenso con notas de chocolate amargo y cítrico.',
    price: 3.50,
    image: '/images/products/espresso-solo.webp',
  },
  {
    id: 'americano',
    category: 'Bebidas Espresso',
    name: 'Americano',
    description: 'Espresso allargado con agua caliente filtrada. Limpio y equilibrado con retrogusto ahumado.',
    price: 3.80,
    image: '/images/products/americano.webp',
  },
  {
    id: 'cappuccino',
    category: 'Bebidas Espresso',
    name: 'Cappuccino',
    description: 'Espresso con leche vaporizada y una capa generosa de espuma sedosa. Clásico italiano sin concesiones.',
    price: 4.50,
    badge: 'Popular',
    image: '/images/products/cappuccino.webp',
  },
  {
    id: 'latte-vainilla',
    category: 'Bebidas Espresso',
    name: 'Latte Vainilla',
    description: 'Doble espresso con leche entera vaporizada y sirope de vainilla artesanal. Suave y aromático.',
    price: 5.20,
    badge: 'Favorito de la casa',
    image: '/images/products/latte-vainilla.webp',
  },
  {
    id: 'cortado',
    category: 'Bebidas Espresso',
    name: 'Cortado',
    description: 'Espresso cortado con una parte igual de leche vaporizada. Para quienes aprecian el café sin rodeos.',
    price: 4.00,
    image: '/images/products/cortado.webp',
  },
  {
    id: 'flat-white',
    category: 'Bebidas Espresso',
    name: 'Flat White',
    description: 'Doble ristretto con leche microespumada bien integrada. La opción del barista cuando quiere café de verdad.',
    price: 5.00,
    badge: 'Popular',
    image: '/images/products/flat-white.webp',
  },

  // ── Bebidas Frías ─────────────────────────────────────────────
  {
    id: 'cold-brew',
    category: 'Bebidas Frías',
    name: 'Cold Brew 12h',
    description: 'Infusión en frío durante 12 horas con granos de Colombia. Suave, sin amargor y con toques de caramelo.',
    price: 5.50,
    badge: 'Favorito de la casa',
    image: '/images/products/cold-brew.webp',
  },
  {
    id: 'latte-helado',
    category: 'Bebidas Frías',
    name: 'Latte Helado',
    description: 'Doble espresso sobre hielo con leche entera. Simple y refrescante. Perfecto a cualquier hora.',
    price: 4.80,
    image: '/images/products/latte-helado.webp',
  },
  {
    id: 'matcha-latte',
    category: 'Bebidas Frías',
    name: 'Matcha Latte Frío',
    description: 'Matcha ceremonial japonés batido con leche de avena sobre hielo. Vegano y antioxidante.',
    price: 5.80,
    badge: 'Popular',
    image: '/images/products/matcha-latte.webp',
  },
  {
    id: 'frappe-moka',
    category: 'Bebidas Frías',
    name: 'Frappe Moka',
    description: 'Espresso blended con chocolate, leche y hielo. Coronado con crema y virutas de cacao.',
    price: 6.20,
    image: '/images/products/frappe-moka.webp',
  },
  {
    id: 'limonada-jengibre',
    category: 'Bebidas Frías',
    name: 'Limonada de Jengibre',
    description: 'Limón recién exprimido con jengibre fresco, miel y agua con gas. Despertador natural sin cafeína.',
    price: 4.50,
    image: '/images/products/limonada-jengibre.webp',
  },

  // ── Pasteles ──────────────────────────────────────────────────
  {
    id: 'croissant',
    category: 'Pasteles',
    name: 'Croissant de Mantequilla',
    description: 'Elaborado con masa hojaldrada 72 horas y mantequilla francesa AOP. Crujiente por fuera, tierno por dentro.',
    price: 3.80,
    badge: 'Favorito de la casa',
    image: '/images/products/croissant.webp',
  },
  {
    id: 'banana-bread',
    category: 'Pasteles',
    name: 'Banana Bread',
    description: 'Bizcocho húmedo de plátano maduro con nueces pecanas y pizca de canela. Horneado fresco cada mañana.',
    price: 3.50,
    badge: 'Popular',
    image: '/images/products/banana-bread.webp',
  },
  {
    id: 'tarta-queso',
    category: 'Pasteles',
    name: 'Tarta de Queso New York',
    description: 'Base de galleta graham, relleno cremoso de queso Philadelphia y coulis de frambuesa. Porción generosa.',
    price: 5.50,
    badge: 'Popular',
    image: '/images/products/tarta-queso.webp',
  },
  {
    id: 'muffin-arandanos',
    category: 'Pasteles',
    name: 'Muffin de Arándanos',
    description: 'Muffin esponjoso cargado de arándanos frescos y ralladura de limón. Sin conservantes artificiales.',
    price: 3.20,
    image: '/images/products/muffin-arandanos.webp',
  },
  {
    id: 'brownie',
    category: 'Pasteles',
    name: 'Brownie Triple Chocolate',
    description: 'Brownie denso con chocolate negro 70%, chips de chocolate con leche y cobertura de ganache.',
    price: 4.50,
    badge: 'Favorito de la casa',
    image: '/images/products/brownie.webp',
  },

  // ── Sándwiches ────────────────────────────────────────────────
  {
    id: 'club-clasico',
    category: 'Sándwiches',
    name: 'Club Clásico',
    description: 'Triple piso de pan tostado con pollo a la plancha, bacon, lechuga romana, tomate y mayonesa de hierbas.',
    price: 8.50,
    badge: 'Popular',
    image: '/images/products/club-clasico.webp',
  },
  {
    id: 'veggie-hummus',
    category: 'Sándwiches',
    name: 'Veggie Hummus',
    description: 'Ciabatta artesanal con hummus de garbanzo, aguacate, espinacas baby, pepino y zanahoria encurtida. 100% vegano.',
    price: 7.80,
    image: '/images/products/veggie-hummus.webp',
  },
  {
    id: 'caprese-caliente',
    category: 'Sándwiches',
    name: 'Caprese Caliente',
    description: 'Pan chapata tostado con mozzarella de búfala fundida, tomate pera y pesto de albahaca fresca.',
    price: 8.20,
    badge: 'Favorito de la casa',
    image: '/images/products/caprese-caliente.webp',
  },
  {
    id: 'sandwich-salmon',
    category: 'Sándwiches',
    name: 'Sándwich de Salmón',
    description: 'Pan de centeno con salmón ahumado noruego, queso crema al eneldo, alcaparras y cebolla morada encurtida.',
    price: 9.50,
    image: '/images/products/sandwich-salmon.webp',
  },
];

export function getPopularItems(limit = 6): MenuItem[] {
  return menuItems
    .filter((item) => item.badge === 'Popular' || item.badge === 'Favorito de la casa')
    .slice(0, limit);
}

export function getItemsByCategory(category: MenuCategory): MenuItem[] {
  return menuItems.filter((item) => item.category === category);
}
