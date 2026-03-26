import mongoose from "mongoose";

const tenantSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    logo: String,
    currency: { type: String, default: "USD" },
    timezone: { type: String, default: "UTC" },
    plan: { type: String, enum: ["FREE", "PRO", "ENTERPRISE"], default: "FREE" },
  },
  { timestamps: true }
);

export const Tenant = mongoose.models.Tenant || mongoose.model("Tenant", tenantSchema);
