import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true },
    description: String,
    price: { type: Number, required: true },
    compareAtPrice: Number,
    stock: { type: Number, required: true, default: 0 },
    images: [{ type: String }],
    categoryId: { type: mongoose.Schema.Types.ObjectId, ref: "Category", required: true },
    tenantId: { type: mongoose.Schema.Types.ObjectId, ref: "Tenant", required: true },
    isActive: { type: Boolean, default: true },
    sku: { type: String, required: true },
  },
  { timestamps: true }
);

productSchema.index({ tenantId: 1, slug: 1 }, { unique: true });

export const Product = mongoose.models.Product || mongoose.model("Product", productSchema);
