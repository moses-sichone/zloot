// Product Types
export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  image: string;
  platform: Platform;
  category: Category;
  region: Region;
  denominations: Denomination[];
  featured: boolean;
  popular: boolean;
  inStock: boolean;
  rating: number;
  reviewCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface Denomination {
  id: string;
  value: number;
  currency: string;
  displayValue: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  inStock: boolean;
}

export type Platform = 
  | 'playstation'
  | 'xbox'
  | 'steam'
  | 'nintendo'
  | 'google-play'
  | 'app-store'
  | 'other';

export type Category = 
  | 'gift-cards'
  | 'games'
  | 'subscriptions'
  | 'dlc'
  | 'credits';

export type Region = 
  | 'US'
  | 'UK'
  | 'EU'
  | 'ZA'
  | 'GLOBAL'
  | 'CA'
  | 'AU';

// Cart Types
export interface CartItem {
  id: string;
  product: Product;
  denomination: Denomination;
  quantity: number;
}

export interface Cart {
  items: CartItem[];
  subtotal: number;
  discount: number;
  total: number;
}

// Order Types
export interface Order {
  id: string;
  orderNumber: string;
  items: OrderItem[];
  customer: CustomerInfo;
  subtotal: number;
  discount: number;
  total: number;
  paymentMethod: PaymentMethod;
  status: OrderStatus;
  createdAt: string;
  paidAt?: string;
}

export interface OrderItem {
  id: string;
  product: Product;
  denomination: Denomination;
  quantity: number;
  price: number;
  code?: string;
}

export interface CustomerInfo {
  email: string;
  name?: string;
  phone?: string;
}

export type PaymentMethod = 'card' | 'paypal' | 'crypto' | 'bank-transfer';

export type OrderStatus = 'pending' | 'paid' | 'processing' | 'completed' | 'cancelled' | 'refunded';

// User Types
export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  createdAt: string;
  orders: Order[];
}

// Auth Types
export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

// API Response Types
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Filter Types
export interface ProductFilters {
  platform?: Platform[];
  category?: Category[];
  region?: Region[];
  minPrice?: number;
  maxPrice?: number;
  search?: string;
  sortBy?: 'price-asc' | 'price-desc' | 'name' | 'rating' | 'newest';
}
