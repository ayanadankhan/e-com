import mongoose from "mongoose";
import dotenv from "dotenv";
import { Tenant } from "../models/Tenant";
import { Category } from "../models/Category";
import { Product } from "../models/Product";
import { Customer } from "../models/Customer";
import { Order } from "../models/Order";
import connectDB from "../lib/db";

// Load environment variables
dotenv.config({ path: ".env" });
dotenv.config({ path: ".env.local" });

const categories = [
  { name: "Electronics & Tech", slug: "electronics", image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=800&q=80" },
  { name: "Office & Productivity", slug: "office", image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800&q=80" },
  { name: "Audio & Sound", slug: "audio", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80" },
  { name: "Wearables", slug: "wearables", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80" },
  { name: "Accessories", slug: "accessories", image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=800&q=80" },
];

const productsData = [
  {
    categorySlug: "audio",
    name: "Nexus Pro Noise-Cancelling Headphones",
    slug: "nexus-pro-headphones",
    description: "Industry-leading noise cancellation with spatial audio support and 30-hour battery life. Perfect for focus and professional calls.",
    price: 299.99,
    compareAtPrice: 349.99,
    stock: 125,
    images: ["https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80", "https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=800&q=80"],
    sku: "AUD-HP-PRO-01"
  },
  {
    categorySlug: "audio",
    name: "Aura True Wireless Earbuds",
    slug: "aura-tw-earbuds",
    description: "Compact, powerful, and water-resistant. The Aura earbuds offer immersive sound in a tiny form factor.",
    price: 129.50,
    compareAtPrice: 149.00,
    stock: 200,
    images: ["https://images.unsplash.com/photo-1590658268037-6f11a5d73504?auto=format&fit=crop&w=800&q=80"],
    sku: "AUD-EB-AURA-01"
  },
  {
    categorySlug: "wearables",
    name: "Chronos Elite Smartwatch",
    slug: "chronos-elite-smartwatch",
    description: "Track your fitness, control your smart home, and stay connected with the Chronos Elite. Features an always-on OLED display.",
    price: 399.00,
    compareAtPrice: 450.00,
    stock: 85,
    images: ["https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80"],
    sku: "WEA-SW-CHR-02"
  },
  {
    categorySlug: "wearables",
    name: "Pulse Fitness Tracker",
    slug: "pulse-fitness-tracker",
    description: "Minimalist fitness band with heart-rate monitoring, sleep tracking, and a 14-day battery life.",
    price: 59.99,
    compareAtPrice: 79.99,
    stock: 340,
    images: ["https://images.unsplash.com/photo-1575311373937-040b8e1fd5b0?auto=format&fit=crop&w=800&q=80"],
    sku: "WEA-FT-PUL-01"
  },
  {
    categorySlug: "office",
    name: "ErgoCurve Mechanical Keyboard",
    slug: "ergocurve-mech-keyboard",
    description: "Split ergonomic mechanical keyboard with tactile switches, designed to reduce wrist strain during long coding sessions.",
    price: 189.99,
    compareAtPrice: 210.00,
    stock: 45,
    images: ["https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=800&q=80", "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&w=800&q=80"],
    sku: "OFF-KB-ERG-03"
  },
  {
    categorySlug: "office",
    name: "Precision MX Wireless Mouse",
    slug: "precision-mx-mouse",
    description: "High-precision productivity mouse with adjustable DPI, custom macro buttons, and multi-device connection.",
    price: 89.99,
    compareAtPrice: 99.99,
    stock: 150,
    images: ["https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=800&q=80"],
    sku: "OFF-MS-PMX-01"
  },
  {
    categorySlug: "electronics",
    name: "VisionPro 4K Monitor",
    slug: "visionpro-4k-monitor",
    description: "27-inch IPS 4K display with 99% sRGB color accuracy. Perfect for professional creatives and developers.",
    price: 459.00,
    compareAtPrice: 529.00,
    stock: 32,
    images: ["https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80"],
    sku: "ELE-MN-VP-04"
  },
  {
    categorySlug: "electronics",
    name: "Aero X1 Laptop Stand",
    slug: "aero-x1-laptop-stand",
    description: "Premium aluminum unibody laptop stand to elevate your screen and improve cooling.",
    price: 45.00,
    compareAtPrice: 55.00,
    stock: 400,
    images: ["https://images.unsplash.com/photo-1516387938699-a93567ec168e?auto=format&fit=crop&w=800&q=80"],
    sku: "ELE-LS-AER-01"
  },
  {
    categorySlug: "accessories",
    name: "Nomad Leather Sleeve (13-inch)",
    slug: "nomad-leather-sleeve-13",
    description: "Hand-crafted full-grain leather laptop sleeve offering minimal design and maximum protection.",
    price: 119.00,
    compareAtPrice: null,
    stock: 60,
    images: ["https://images.unsplash.com/photo-1601524909162-ae8725290836?auto=format&fit=crop&w=800&q=80"],
    sku: "ACC-SLV-NMD-13"
  },
  {
    categorySlug: "accessories",
    name: "Vortex Fast Charger 65W GaN",
    slug: "vortex-charger-65w",
    description: "Ultra-compact Gallium Nitride charger with 2 USB-C ports and 1 USB-A port.",
    price: 49.99,
    compareAtPrice: 59.99,
    stock: 500,
    images: ["https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=800&q=80"],
    sku: "ACC-CHG-VTX-65"
  }
];

const customerData = [
  {
    email: "james.wilson@example.com",
    name: "James Wilson",
    phone: "+1 555-0192",
    addresses: [
      { street: "123 Tech Blvd", city: "San Francisco", state: "CA", zip: "94105", country: "US", isDefault: true }
    ]
  },
  {
    email: "sarah.chen@example.com",
    name: "Sarah Chen",
    phone: "+1 555-9834",
    addresses: [
      { street: "456 Innovation Way", city: "Austin", state: "TX", zip: "78701", country: "US", isDefault: true }
    ]
  },
  {
    email: "m.rodriguez@example.com",
    name: "Michael Rodriguez",
    phone: "+1 555-5541",
    addresses: [
      { street: "789 Startup Ln", city: "New York", state: "NY", zip: "10011", country: "US", isDefault: true }
    ]
  },
  {
    email: "emily.watson@example.com",
    name: "Emily Watson",
    phone: "+1 555-2244",
    addresses: [
      { street: "321 Creative Cir", city: "Seattle", state: "WA", zip: "98109", country: "US", isDefault: true }
    ]
  }
];

const seed = async () => {
  try {
    console.log("Connecting to database...");
    await connectDB();
    console.log("Connected to MongoDB.");

    // Find the demo tenant
    const tenant = await Tenant.findOne({ slug: "demo" });
    if (!tenant) {
      console.error("Error: Demo tenant not found. Please ensure you have run the initial setup or created a tenant with slug 'demo'.");
      process.exit(1);
    }
    const tenantId = tenant._id;
    console.log(`Found tenant: ${tenant.name} (ID: ${tenantId})`);

    console.log("Clearing existing demo data...");
    await Product.deleteMany({ tenantId });
    await Category.deleteMany({ tenantId });
    await Customer.deleteMany({ tenantId });
    await Order.deleteMany({ tenantId });

    console.log("Seeding Categories...");
    const categoryDocs = [];
    for (const cat of categories) {
      const doc = await Category.create({ ...cat, tenantId });
      categoryDocs.push({ slug: cat.slug, id: doc._id });
    }

    console.log("Seeding Products...");
    const productDocs = [];
    for (const prod of productsData) {
      const categoryId = categoryDocs.find(c => c.slug === prod.categorySlug)?.id;
      if (!categoryId) continue;

      const { categorySlug, ...productData } = prod;
      const doc = await Product.create({
        ...productData,
        categoryId,
        tenantId,
      });
      productDocs.push(doc);
    }

    // Update Category product counts
    for (const cat of categoryDocs) {
      const count = await Product.countDocuments({ categoryId: cat.id, tenantId });
      await Category.findByIdAndUpdate(cat.id, { productCount: count });
    }

    console.log("Seeding Customers...");
    const customerDocs = [];
    for (const cust of customerData) {
      const doc = await Customer.create({ ...cust, tenantId });
      customerDocs.push(doc);
    }

    console.log("Seeding Orders...");
    const orderStatuses = ["DELIVERED", "SHIPPED", "PROCESSING", "PENDING"];
    let orderCounter = 1000;

    for (const customer of customerDocs) {
      // Create 1-3 orders per customer
      const numOrders = Math.floor(Math.random() * 3) + 1;
      let totalSpent = 0;

      for (let i = 0; i < numOrders; i++) {
        // Random 1-4 items per order
        const numItems = Math.floor(Math.random() * 4) + 1;
        const items = [];
        let subtotal = 0;

        for (let j = 0; j < numItems; j++) {
          const randomProduct = productDocs[Math.floor(Math.random() * productDocs.length)];
          const quantity = Math.floor(Math.random() * 2) + 1; // 1 or 2
          items.push({
            productId: randomProduct._id,
            name: randomProduct.name,
            price: randomProduct.price,
            quantity: quantity,
            image: randomProduct.images[0]
          });
          subtotal += randomProduct.price * quantity;
        }

        const tax = subtotal * 0.08; // 8% tax
        const shipping = subtotal > 150 ? 0 : 15.00; // Free shipping over $150
        const total = subtotal + tax + shipping;

        // Spread orders out over the last 30 days
        const createdAt = new Date(Date.now() - Math.floor(Math.random() * 30 * 24 * 60 * 60 * 1000));

        await Order.create({
          tenantId,
          orderNumber: `ORD-${tenant.slug.toUpperCase()}-${orderCounter++}`,
          items,
          subtotal,
          tax,
          shipping,
          total,
          status: orderStatuses[Math.floor(Math.random() * orderStatuses.length)],
          customer: customer._id,
          shippingAddress: customer.addresses[0],
          channel: Math.random() > 0.3 ? "ONLINE" : "POS",
          createdAt
        });

        totalSpent += total;
      }

      // Update customer stats
      await Customer.findByIdAndUpdate(customer._id, {
        totalOrders: numOrders,
        totalSpent: Number(totalSpent.toFixed(2))
      });
    }

    console.log("Database seeded successfully with professional demo data!");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
};

seed();
