import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem, Product, Denomination } from '@/types';

interface CartStore {
  items: CartItem[];
  isOpen: boolean;
  
  // Actions
  addItem: (product: Product, denomination: Denomination, quantity?: number) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  
  // Computed
  getTotalItems: () => number;
  getSubtotal: () => number;
  getTotal: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      
      addItem: (product, denomination, quantity = 1) => {
        const items = get().items;
        const existingItem = items.find(
          item => item.product.id === product.id && item.denomination.id === denomination.id
        );
        
        if (existingItem) {
          set({
            items: items.map(item =>
              item.product.id === product.id && item.denomination.id === denomination.id
                ? { ...item, quantity: item.quantity + quantity }
                : item
            ),
          });
        } else {
          const newItem: CartItem = {
            id: `${product.id}-${denomination.id}`,
            product,
            denomination,
            quantity,
          };
          set({ items: [...items, newItem] });
        }
      },
      
      removeItem: (id) => {
        set({ items: get().items.filter(item => item.id !== id) });
      },
      
      updateQuantity: (id, quantity) => {
        if (quantity <= 0) {
          get().removeItem(id);
          return;
        }
        set({
          items: get().items.map(item =>
            item.id === id ? { ...item, quantity } : item
          ),
        });
      },
      
      clearCart: () => {
        set({ items: [] });
      },
      
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      toggleCart: () => set({ isOpen: !get().isOpen }),
      
      getTotalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      },
      
      getSubtotal: () => {
        return get().items.reduce(
          (total, item) => total + item.denomination.price * item.quantity,
          0
        );
      },
      
      getTotal: () => {
        return get().getSubtotal();
      },
    }),
    {
      name: 'gift-card-cart',
    }
  )
);
