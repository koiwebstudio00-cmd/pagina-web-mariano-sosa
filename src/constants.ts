import { Category, Product } from './types';

export const CATEGORIES: Category[] = [
  { id: 'desayunos', name: 'Desayunos & Meriendas', icon: '☕', itemCount: 8, bgColor: 'bg-brand-bg' },
  { id: 'cafeteria', name: 'Cafetería', icon: '🫖', itemCount: 6, bgColor: 'bg-brand-blue/20' },
  { id: 'cafeteria-fria', name: 'Cafetería Fría', icon: '🧋', itemCount: 5, bgColor: 'bg-brand-green/20' },
  { id: 'te', name: 'Té en Hebras', icon: '🍵', itemCount: 4, bgColor: 'bg-brand-bg' },
  { id: 'sandwiches', name: 'Sándwiches', icon: '🥪', itemCount: 5, bgColor: 'bg-brand-blue/20' },
  { id: 'ensaladas', name: 'Ensaladas', icon: '🥗', itemCount: 4, bgColor: 'bg-brand-green/20' },
  { id: 'pizzetas', name: 'Pizzetas', icon: '🍕', itemCount: 4, bgColor: 'bg-brand-bg' },
  { id: 'combos', name: 'Combos', icon: '🎁', itemCount: 3, bgColor: 'bg-brand-blue/20' },
  { id: 'sin-tacc', name: 'Sin TACC', icon: '🌾', itemCount: 4, bgColor: 'bg-brand-green/20' },
  { id: 'agregados', name: 'Agregados', icon: '➕', itemCount: 6, bgColor: 'bg-brand-bg' },
];

export const PRODUCTS: Product[] = [
  // Desayunos & Meriendas
  { id: 'd1', categoryId: 'desayunos', name: 'Clásico', description: 'Café con leche + medialunas x3', price: 2200, image: 'https://picsum.photos/seed/breakfast1/200/200' },
  { id: 'd2', categoryId: 'desayunos', name: 'Tentación', description: 'Café + croissant relleno + jugo', price: 2800, image: 'https://picsum.photos/seed/breakfast2/200/200' },
  { id: 'd3', categoryId: 'desayunos', name: 'Saludable', description: 'Té + tostado integral + fruta', price: 2400, image: 'https://picsum.photos/seed/breakfast3/200/200' },
  { id: 'd4', categoryId: 'desayunos', name: 'Súper Completo', description: 'Café + 2 tostados + jugo + fruta', price: 3500, image: 'https://picsum.photos/seed/breakfast4/200/200' },
  { id: 'd5', categoryId: 'desayunos', name: 'Mini Desayuno', description: 'Café cortado + 1 medialuna', price: 1400, image: 'https://picsum.photos/seed/breakfast5/200/200' },
  { id: 'd6', categoryId: 'desayunos', name: 'Desayuno Sin TACC', description: 'Café + bizcochos sin tacc', price: 2600, image: 'https://picsum.photos/seed/breakfast6/200/200' },
  { id: 'd7', categoryId: 'desayunos', name: 'Waffles', description: 'Con dulce de leche y crema', price: 1800, image: 'https://picsum.photos/seed/breakfast7/200/200' },
  { id: 'd8', categoryId: 'desayunos', name: 'Granola Bowl', description: 'Con yogur, frutas y miel', price: 1900, image: 'https://picsum.photos/seed/breakfast8/200/200' },

  // Cafetería
  { id: 'c1', categoryId: 'cafeteria', name: 'Espresso', description: 'Simple, intenso', price: 650, image: 'https://picsum.photos/seed/coffee1/200/200' },
  { id: 'c2', categoryId: 'cafeteria', name: 'Café con Leche', description: 'Clásico porteño', price: 850, image: 'https://picsum.photos/seed/coffee2/200/200' },
  { id: 'c3', categoryId: 'cafeteria', name: 'Cappuccino', description: 'Con espuma cremosa', price: 950, image: 'https://picsum.photos/seed/coffee3/200/200' },
  { id: 'c4', categoryId: 'cafeteria', name: 'Latte', description: 'Suave y cremoso', price: 950, image: 'https://picsum.photos/seed/coffee4/200/200' },
  { id: 'c5', categoryId: 'cafeteria', name: 'Cortado', description: 'Espresso con un toque de leche', price: 700, image: 'https://picsum.photos/seed/coffee5/200/200' },
  { id: 'c6', categoryId: 'cafeteria', name: 'Americano', description: 'Espresso largo', price: 750, image: 'https://picsum.photos/seed/coffee6/200/200' },

  // Cafetería Fría
  { id: 'cf1', categoryId: 'cafeteria-fria', name: 'Café Frappé', description: 'Café batido con hielo', price: 1100, image: 'https://picsum.photos/seed/iced1/200/200' },
  { id: 'cf2', categoryId: 'cafeteria-fria', name: 'Cold Brew', description: 'Café de extracción lenta, frío', price: 1200, image: 'https://picsum.photos/seed/iced2/200/200' },
  { id: 'cf3', categoryId: 'cafeteria-fria', name: 'Latte Helado', description: 'Café con leche fría', price: 1100, image: 'https://picsum.photos/seed/iced3/200/200' },
  { id: 'cf4', categoryId: 'cafeteria-fria', name: 'Matcha Latte Frío', description: 'Matcha con leche de avena', price: 1300, image: 'https://picsum.photos/seed/iced4/200/200' },
  { id: 'cf5', categoryId: 'cafeteria-fria', name: 'Chocolate Frío', description: 'Cacao con leche y hielo', price: 1050, image: 'https://picsum.photos/seed/iced5/200/200' },

  // Sándwiches
  { id: 's1', categoryId: 'sandwiches', name: 'Clásico Jamón y Queso', description: 'En pan de miga o árabe', price: 1200, image: 'https://picsum.photos/seed/sandwich1/200/200' },
  { id: 's2', categoryId: 'sandwiches', name: 'Club Sándwich', description: 'Triple con lechuga, tomate y mayonesa', price: 1600, image: 'https://picsum.photos/seed/sandwich2/200/200' },
  { id: 's3', categoryId: 'sandwiches', name: 'Veggie', description: 'Queso crema, tomate y rúcula', price: 1400, image: 'https://picsum.photos/seed/sandwich3/200/200' },
  { id: 's4', categoryId: 'sandwiches', name: 'Caprese', description: 'Mozzarella, tomate y albahaca', price: 1500, image: 'https://picsum.photos/seed/sandwich4/200/200' },
  { id: 's5', categoryId: 'sandwiches', name: 'Pollo y Palta', description: 'Con aderezo especial', price: 1700, image: 'https://picsum.photos/seed/sandwich5/200/200' },

  // Combos
  { id: 'co1', categoryId: 'combos', name: 'Combo Desayuno', description: 'Café + medialuna + jugo', price: 1800, image: 'https://picsum.photos/seed/combo1/200/200' },
  { id: 'co2', categoryId: 'combos', name: 'Combo Merienda', description: 'Café o té + porción de torta', price: 2100, image: 'https://picsum.photos/seed/combo2/200/200' },
  { id: 'co3', categoryId: 'combos', name: 'Combo Almuerzo', description: 'Sándwich + bebida + postre', price: 2900, image: 'https://picsum.photos/seed/combo3/200/200' },

  // Agregados
  { id: 'a1', categoryId: 'agregados', name: 'Leche de Avena', description: 'Opción vegetal', price: 200, image: 'https://picsum.photos/seed/add1/200/200' },
  { id: 'a2', categoryId: 'agregados', name: 'Leche de Almendras', description: 'Opción vegetal', price: 200, image: 'https://picsum.photos/seed/add2/200/200' },
  { id: 'a3', categoryId: 'agregados', name: 'Shot extra de espresso', description: 'Más energía', price: 150, image: 'https://picsum.photos/seed/add3/200/200' },
  { id: 'a4', categoryId: 'agregados', name: 'Jarabe de vainilla', description: 'Toque dulce', price: 100, image: 'https://picsum.photos/seed/add4/200/200' },
  { id: 'a5', categoryId: 'agregados', name: 'Crema extra', description: 'Más cremosidad', price: 150, image: 'https://picsum.photos/seed/add5/200/200' },
  { id: 'a6', categoryId: 'agregados', name: 'Sin azúcar (stevia)', description: 'Opción saludable', price: 0, image: 'https://picsum.photos/seed/add6/200/200' },
];

export const LOGO_URL = 'https://i.postimg.cc/3wvQTVXQ/Captura-de-pantalla-2026-03-19-a-la-s-7-05-57-p-m-removebg-preview.png';
