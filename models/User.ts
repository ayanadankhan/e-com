import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    email: { type: String, required: true },
    password: { type: String, required: true }, // Add password explicitly
    name: { type: String, required: true },
    role: {
      type: String,
      enum: ["SUPER_ADMIN", "STORE_OWNER", "CASHIER", "CUSTOMER"],
      default: "STORE_OWNER",
    },
    tenantId: { type: mongoose.Schema.Types.ObjectId, ref: "Tenant" },
    avatar: String,
  },
  { timestamps: true }
);

userSchema.index({ email: 1, tenantId: 1 }, { unique: true });

export const User = mongoose.models.User || mongoose.model("User", userSchema);

