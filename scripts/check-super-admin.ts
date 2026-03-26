import mongoose from "mongoose";
import dotenv from "dotenv";
import { User } from "../models/User";
import { Tenant } from "../models/Tenant";
import connectDB from "../lib/db";

dotenv.config({ path: ".env" });
dotenv.config({ path: ".env.local" });

const run = async () => {
  await connectDB();
  const superAdmin = await User.findOne({ role: "SUPER_ADMIN" }).populate("tenantId");
  console.log("SUPER ADMIN:", JSON.stringify(superAdmin, null, 2));

  const allTenants = await Tenant.find();
  console.log("ALL TENANTS:", JSON.stringify(allTenants, null, 2));

  process.exit(0);
};

run();
