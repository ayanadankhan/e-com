import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product, CartItem } from '@/types';

interface CartStore {
  items: CartItem[];
  tenantSlug: string | null;
  setTenantSlug: (slug: string) => void;
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getTotal: () => number;
  getItemCount: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      tenantSlug: null,
      setTenantSlug: (slug) => {
        // Clear cart if switching tenants
        if (get().tenantSlug && get().tenantSlug !== slug) {
          set({ tenantSlug: slug, items: [] });
        } else {
          set({ tenantSlug: slug });
        }
      },
      addItem: (product, quantity = 1) => {
        set((state) => {
          const existingItem = state.items.find(i => i.product.id === product.id || i.product._id === product.id);
          if (existingItem) {
            return {
              items: state.items.map(i => 
                (i.product.id || i.product._id) === (product.id || product._id) 
                  ? { ...i, quantity: i.quantity + quantity }
                  : i
              )
            };
          }
          return { items: [...state.items, { product, quantity }] };
        });
      },
      removeItem: (productId) => {
        set((state) => ({
          items: state.items.filter(i => (i.product.id || i.product._id) !== productId)
        }));
      },
      updateQuantity: (productId, quantity) => {
        set((state) => ({
          items: state.items.map(i => 
            (i.product.id || i.product._id) === productId ? { ...i, quantity } : i
          )
        }));
      },
      clearCart: () => set({ items: [] }),
      getTotal: () => {
        return get().items.reduce((total, item) => total + (item.product.price * item.quantity), 0);
      },
      getItemCount: () => {
        return get().items.reduce((count, item) => count + item.quantity, 0);
      }
    }),
    {
      name: 'nexus-cart-storage',
    }
  )
);
