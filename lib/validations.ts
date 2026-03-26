import * as z from "zod";

export const productSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  slug: z.string().min(2, "Slug must be at least 2 characters."),
  description: z.string().optional(),
  price: z.coerce.number().min(0, "Price must be positive."),
  compareAtPrice: z.coerce.number().optional(),
  stock: z.coerce.number().int().min(0, "Stock cannot be negative."),
  images: z.array(z.string()).min(1, "At least one image is required."),
  categoryId: z.string().min(1, "Category is required."),
  isActive: z.boolean().default(true),
  sku: z.string().min(3, "SKU must be at least 3 characters."),
});

export const orderSchema = z.object({
  items: z.array(z.object({
    productId: z.string(),
    quantity: z.number().int().min(1),
  })).min(1, "Order must contain at least one item."),
  customer: z.string().optional(),
  shippingAddress: z.object({
    street: z.string(),
    city: z.string(),
    state: z.string(),
    zip: z.string(),
    country: z.string(),
  }).optional(),
  channel: z.enum(["ONLINE", "POS"]),
  tenantId: z.string(),
});

export const customerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  phone: z.string().optional(),
  addresses: z.array(z.any()).default([]),
});

export const tenantSchema = z.object({
  name: z.string().min(2, "Store name is required."),
  slug: z.string().min(3, "Store slug is required.").regex(/^[a-z0-9-]+$/, "Slug must only contain lowercase letters, numbers, and hyphens."),
  currency: z.string().default("USD"),
  timezone: z.string().default("UTC"),
});

export const loginSchema = z.object({
  email: z.string().email("Invalid email address."),
  password: z.string().min(6, "Password must be at least 6 characters."),
});

export const registerSchema = loginSchema.extend({
  name: z.string().min(2, "Name is required."),
  storeName: z.string().min(2, "Store name is required."),
  storeSlug: z.string().min(3, "Store slug must be at least 3 characters.").regex(/^[a-z0-9-]+$/, "Slug must only contain lowercase letters, numbers, and hyphens."),
});

export const tenantRegistrationSchema = z.object({
  name: z.string().min(2, "Store name is required."),
  slug: z.string().min(3, "Store slug must be at least 3 characters.").regex(/^[a-z0-9-]+$/, "Slug must only contain lowercase letters, numbers, and hyphens."),
  ownerName: z.string().min(2, "Your name is required."),
  email: z.string().email("Invalid email address."),
  password: z.string().min(6, "Password must be at least 6 characters."),
});
