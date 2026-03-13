import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User, Order } from '@/types';
import { authApi } from '@/services/api';

interface AuthStore {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  orders: Order[];
  
  // Actions
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
  forgotPassword: (email: string) => Promise<boolean>;
  updateProfile: (data: Partial<User>) => Promise<boolean>;
  loadUser: () => Promise<void>;
  addOrder: (order: Order) => void;
  clearError: () => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,
      orders: [],
      
      login: async (email, password) => {
        set({ isLoading: true, error: null });
        
        try {
          const response = await authApi.login(email, password);
          
          if (response.success) {
            set({
              user: response.data.user,
              isAuthenticated: true,
              isLoading: false,
            });
            return true;
          } else {
            set({ error: response.message, isLoading: false });
            return false;
          }
        } catch (error) {
          set({ error: 'An error occurred', isLoading: false });
          return false;
        }
      },
      
      register: async (name, email, password) => {
        set({ isLoading: true, error: null });
        
        try {
          const response = await authApi.register(name, email, password);
          
          if (response.success) {
            set({
              user: response.data.user,
              isAuthenticated: true,
              isLoading: false,
            });
            return true;
          } else {
            set({ error: response.message, isLoading: false });
            return false;
          }
        } catch (error) {
          set({ error: 'An error occurred', isLoading: false });
          return false;
        }
      },
      
      logout: async () => {
        await authApi.logout();
        set({
          user: null,
          isAuthenticated: false,
          orders: [],
        });
      },
      
      forgotPassword: async (email) => {
        set({ isLoading: true, error: null });
        
        try {
          const response = await authApi.forgotPassword(email);
          set({ isLoading: false });
          return response.success;
        } catch (error) {
          set({ error: 'An error occurred', isLoading: false });
          return false;
        }
      },
      
      updateProfile: async (data) => {
        set({ isLoading: true, error: null });
        
        try {
          const response = await authApi.updateProfile(data);
          
          if (response.success) {
            set({ user: response.data, isLoading: false });
            return true;
          } else {
            set({ error: response.message, isLoading: false });
            return false;
          }
        } catch (error) {
          set({ error: 'An error occurred', isLoading: false });
          return false;
        }
      },
      
      loadUser: async () => {
        try {
          const user = await authApi.getCurrentUser();
          if (user) {
            set({ user, isAuthenticated: true });
          }
        } catch (error) {
          console.error('Failed to load user:', error);
        }
      },
      
      addOrder: (order) => {
        set({ orders: [...get().orders, order] });
      },
      
      clearError: () => set({ error: null }),
    }),
    {
      name: 'gift-card-auth',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        orders: state.orders,
      }),
    }
  )
);
