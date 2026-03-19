export type Screen = 'HOME' | 'CATEGORIES' | 'PRODUCTS' | 'CART' | 'CHECKOUT' | 'CONFIRMATION';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  categoryId: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  itemCount: number;
  bgColor: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface CheckoutData {
  type: 'DELIVERY' | 'PICKUP';
  name: string;
  whatsapp: string;
  address?: string;
  isUnstaStudent: boolean;
  unstaEmail?: string;
  paymentMethod: 'MERCADOPAGO' | 'TRANSFER' | 'CASH';
}
