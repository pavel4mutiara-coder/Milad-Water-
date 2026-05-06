export interface Product {
  id: string;
  name_en: string;
  name_bn: string;
  size: string;
  price: number;
  image: string;
  active: boolean;
  order: number;
}

export type OrderStatus = 'pending' | 'confirmed' | 'cancelled';

export interface OrderItem {
  productId: string;
  name_en: string;
  name_bn: string;
  size: string;
  price: number;
  quantity: number;
}

export interface Order {
  id: string;
  customerName: string;
  phone: string;
  address: string;
  items: OrderItem[];
  totalPrice: number;
  discount?: {
    code: string;
    amount: number;
  };
  finalPrice: number;
  status: OrderStatus;
  createdAt: any;
  updatedAt?: any;
}

export interface Settings {
  companyName: string;
  phone: string;
  email: string;
  address_en: string;
  address_bn: string;
  whatsapp: string;
  bannerImage: string;
}

export interface PromoCode {
  id: string;
  code: string;
  type: 'percentage' | 'fixed';
  value: number;
  active: boolean;
  description?: string;
}
