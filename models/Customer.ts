import mongoose from "mongoose";

const customerSchema = new mongoose.Schema(
  {
    tenantId: { type: mongoose.Schema.Types.ObjectId, ref: "Tenant", required: true },
    email: { type: String, required: true },
    name: { type: String, required: true },
    phone: String,
    addresses: [{
      street: String,
      city: String,
      state: String,
      zip: String,
      country: String,
      isDefault: Boolean,
    }],
    totalOrders: { type: Number, default: 0 },
    totalSpent: { type: Number, default: 0 },
  },
  { timestamps: true }
);

customerSchema.index({ tenantId: 1, email: 1 }, { unique: true });

export const Customer = mongoose.models.Customer || mongoose.model("Customer", customerSchema);
