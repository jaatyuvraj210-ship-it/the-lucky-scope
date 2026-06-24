export interface Product {
  id: string;
  name: string;
  price: number;
  salePrice?: number;
  category: string;
  image: string; // main image
  images?: string[]; // support multiple images/gallery
  isTrending?: boolean;
  stock: number;
  description?: string;
  isFeatured?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Category {
  id: string;
  name: string;
  image: string;
}

export type OrderStatus = 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';

export interface OrderDetails {
  id: string;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  paymentStatus: 'Pending' | 'Paid' | 'Refunded';
  createdAt: string; // ISO String or Date representation
  customer: {
    name: string;
    email: string;
    phone: string;
    address: string;
  };
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  createdAt: string;
}
