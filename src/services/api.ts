import { Product, ProductFilters, PaginatedResponse, Order, User, ApiResponse } from '@/types';
import { products } from '@/data/products';

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Product API
export const productApi = {
  async getAll(filters?: ProductFilters): Promise<PaginatedResponse<Product>> {
    await delay(300);
    
    let filteredProducts = [...products];
    
    if (filters) {
      if (filters.platform && filters.platform.length > 0) {
        filteredProducts = filteredProducts.filter(p => filters.platform!.includes(p.platform));
      }
      if (filters.category && filters.category.length > 0) {
        filteredProducts = filteredProducts.filter(p => filters.category!.includes(p.category));
      }
      if (filters.region && filters.region.length > 0) {
        filteredProducts = filteredProducts.filter(p => filters.region!.includes(p.region));
      }
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        filteredProducts = filteredProducts.filter(p => 
          p.name.toLowerCase().includes(searchLower) ||
          p.description.toLowerCase().includes(searchLower) ||
          p.platform.toLowerCase().includes(searchLower)
        );
      }
      if (filters.minPrice !== undefined) {
        filteredProducts = filteredProducts.filter(p => 
          p.denominations.some(d => d.price >= filters.minPrice!)
        );
      }
      if (filters.maxPrice !== undefined) {
        filteredProducts = filteredProducts.filter(p => 
          p.denominations.some(d => d.price <= filters.maxPrice!)
        );
      }
      
      // Sorting
      if (filters.sortBy) {
        switch (filters.sortBy) {
          case 'price-asc':
            filteredProducts.sort((a, b) => 
              Math.min(...a.denominations.map(d => d.price)) - 
              Math.min(...b.denominations.map(d => d.price))
            );
            break;
          case 'price-desc':
            filteredProducts.sort((a, b) => 
              Math.max(...b.denominations.map(d => d.price)) - 
              Math.max(...a.denominations.map(d => d.price))
            );
            break;
          case 'name':
            filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
          case 'rating':
            filteredProducts.sort((a, b) => b.rating - a.rating);
            break;
          case 'newest':
            filteredProducts.sort((a, b) => 
              new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
            );
            break;
        }
      }
    }
    
    return {
      data: filteredProducts,
      total: filteredProducts.length,
      page: 1,
      limit: 100,
      totalPages: 1,
    };
  },
  
  async getFeatured(): Promise<Product[]> {
    await delay(200);
    return products.filter(p => p.featured);
  },
  
  async getPopular(): Promise<Product[]> {
    await delay(200);
    return products.filter(p => p.popular);
  },
  
  async getBySlug(slug: string): Promise<Product | null> {
    await delay(200);
    return products.find(p => p.slug === slug) || null;
  },
  
  async getById(id: string): Promise<Product | null> {
    await delay(200);
    return products.find(p => p.id === id) || null;
  },
  
  async getByPlatform(platform: string): Promise<Product[]> {
    await delay(200);
    return products.filter(p => p.platform === platform);
  },
  
  async search(query: string): Promise<Product[]> {
    await delay(300);
    const queryLower = query.toLowerCase();
    return products.filter(p => 
      p.name.toLowerCase().includes(queryLower) ||
      p.description.toLowerCase().includes(queryLower)
    );
  },
};

// Order API
const mockOrders: Order[] = [];

export const orderApi = {
  async create(orderData: Omit<Order, 'id' | 'orderNumber' | 'createdAt'>): Promise<ApiResponse<Order>> {
    await delay(500);
    
    const order: Order = {
      ...orderData,
      id: `order-${Date.now()}`,
      orderNumber: `GC-${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
      createdAt: new Date().toISOString(),
      status: 'paid',
      paidAt: new Date().toISOString(),
    };
    
    // Generate codes for each item
    order.items = order.items.map(item => ({
      ...item,
      code: generateGiftCardCode(),
    }));
    
    mockOrders.push(order);
    
    return {
      data: order,
      success: true,
      message: 'Order created successfully',
    };
  },
  
  async getById(id: string): Promise<Order | null> {
    await delay(200);
    return mockOrders.find(o => o.id === id) || null;
  },
  
  async getByOrderNumber(orderNumber: string): Promise<Order | null> {
    await delay(200);
    return mockOrders.find(o => o.orderNumber === orderNumber) || null;
  },
  
  async getByUser(userId: string): Promise<Order[]> {
    await delay(200);
    return mockOrders.filter(o => o.customer.email);
  },
};

// Auth API
let mockUsers: User[] = [];
let currentUser: User | null = null;

export const authApi = {
  async login(email: string, password: string): Promise<ApiResponse<{ user: User; token: string }>> {
    await delay(300);
    
    const user = mockUsers.find(u => u.email === email);
    
    if (!user) {
      return {
        data: { user: null as any, token: '' },
        success: false,
        message: 'Invalid email or password',
      };
    }
    
    currentUser = user;
    
    return {
      data: { user, token: 'mock-jwt-token' },
      success: true,
      message: 'Login successful',
    };
  },
  
  async register(name: string, email: string, password: string): Promise<ApiResponse<{ user: User; token: string }>> {
    await delay(300);
    
    const existingUser = mockUsers.find(u => u.email === email);
    
    if (existingUser) {
      return {
        data: { user: null as any, token: '' },
        success: false,
        message: 'Email already registered',
      };
    }
    
    const user: User = {
      id: `user-${Date.now()}`,
      email,
      name,
      createdAt: new Date().toISOString(),
      orders: [],
    };
    
    mockUsers.push(user);
    currentUser = user;
    
    return {
      data: { user, token: 'mock-jwt-token' },
      success: true,
      message: 'Registration successful',
    };
  },
  
  async logout(): Promise<ApiResponse<null>> {
    await delay(100);
    currentUser = null;
    return {
      data: null,
      success: true,
      message: 'Logged out successfully',
    };
  },
  
  async getCurrentUser(): Promise<User | null> {
    await delay(100);
    return currentUser;
  },
  
  async forgotPassword(email: string): Promise<ApiResponse<null>> {
    await delay(300);
    return {
      data: null,
      success: true,
      message: 'Password reset email sent',
    };
  },
  
  async updateProfile(data: Partial<User>): Promise<ApiResponse<User>> {
    await delay(300);
    
    if (!currentUser) {
      return {
        data: null as any,
        success: false,
        message: 'Not authenticated',
      };
    }
    
    currentUser = { ...currentUser, ...data };
    
    return {
      data: currentUser,
      success: true,
      message: 'Profile updated successfully',
    };
  },
};

// Helper function to generate gift card codes
function generateGiftCardCode(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let code = '';
  for (let i = 0; i < 16; i++) {
    if (i > 0 && i % 4 === 0) code += '-';
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}
