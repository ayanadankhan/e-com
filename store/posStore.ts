import { create } from 'zustand';
import { Product, CartItem, User } from '@/types';

interface POSStore {
  items: CartItem[];
  discount: number;
  cashier: User | null;
  sessionStart: Date | null;
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  setDiscount: (amount: number) => void;
  setCashier: (cashier: User | null) => void;
  startSession: () => void;
  clearCart: () => void;
  getSubtotal: () => number;
  getTax: () => number; // 10%
  getTotal: () => number;
}

export const usePOSStore = create<POSStore>((set, get) => ({
  items: [],
  discount: 0,
  cashier: null,
  sessionStart: null,
  addItem: (product) => {
    set((state) => {
      const existingItem = state.items.find(i => (i.product.id || i.product._id) === (product.id || product._id));
      if (existingItem) {
        return {
          items: state.items.map(i => 
            (i.product.id || i.product._id) === (product.id || product._id) 
              ? { ...i, quantity: i.quantity + 1 }
              : i
          )
        };
      }
      return { items: [...state.items, { product, quantity: 1 }] };
    });
  },
  removeItem: (productId) => {
    set((state) => ({
      items: state.items.filter(i => (i.product.id || i.product._id) !== productId)
    }));
  },
  updateQuantity: (productId, quantity) => {
    if (quantity <= 0) {
      get().removeItem(productId);
      return;
    }
    set((state) => ({
      items: state.items.map(i => 
        (i.product.id || i.product._id) === productId ? { ...i, quantity } : i
      )
    }));
  },
  setDiscount: (amount) => set({ discount: amount }),
  setCashier: (cashier) => set({ cashier }),
  startSession: () => set({ sessionStart: new Date() }),
  clearCart: () => set({ items: [], discount: 0 }),
  getSubtotal: () => {
    return get().items.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  },
  getTax: () => {
    return get().getSubtotal() * 0.1; // 10% flat tax for demo
  },
  getTotal: () => {
    const sub = get().getSubtotal();
    const tax = get().getTax();
    return Math.max(0, sub + tax - get().discount);
  }
}));
