export interface Tenant {
  id: string;
  slug: string;
  name: string;
  logo?: string;
  currency: string;
  timezone: string;
  plan: 'FREE' | 'PRO' | 'ENTERPRISE';
  createdAt: Date;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'SUPER_ADMIN' | 'STORE_OWNER' | 'CASHIER' | 'CUSTOMER';
  tenantId?: string;
  avatar?: string;
}

export interface Product {
  id: string;
  _id?: any;
  name: string;
  slug: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  stock: number;
  images: string[];
  categoryId: string;
  tenantId: string;
  isActive: boolean;
  sku: string;
}

export interface Category {
  id: string;
  _id?: any;
  name: string;
  slug: string;
  image?: string;
  tenantId: string;
  productCount: number;
}

export interface OrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  status: 'PENDING' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED';
  customer?: string; // customerId
  shippingAddress?: any;
  channel: 'ONLINE' | 'POS';
  createdAt: Date;
}

export interface Customer {
  id: string;
  email: string;
  name: string;
  phone?: string;
  addresses: any[];
  tenantId: string;
  totalOrders: number;
  totalSpent: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface InventoryLog {
  productId: string;
  productName: string;
  change: number;
  previousStock: number;
  newStock: number;
  reason: string;
  userId?: string;
  createdAt: Date;
}
