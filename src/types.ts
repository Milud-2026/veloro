export type Currency = 'EUR' | 'MAD' | 'USD';
export type Lang = 'it' | 'fr' | 'en' | 'es' | 'ar';

export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  badge?: string;
  images: string[];
  sizes: string[];
  color: string;
  material: string;
  fit: string;
  fabricOrigin?: string;
  description: string;
  published: boolean;
}

export interface Customer {
  name: string;
  phone: string;
  address: string;
  city: string;
  email?: string;
  notes?: string;
}

export interface CartItem {
  quantity: number;
  size: string;
}

export interface Order {
  id: string;
  date: string;
  customer: Customer;
  items: {
    productId: number;
    productName: string;
    quantity: number;
    size: string;
    price: number;
  }[];
  total: number;
  status: 'Nuovo' | 'Da chiamare' | 'In lavorazione' | 'Spedito' | 'Annullato';
  isGiftBox?: boolean;
}
