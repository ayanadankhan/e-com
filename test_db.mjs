import mongoose from "mongoose";
import dotenv from "dotenv";
import { User } from "./models/User.js";
import { Tenant } from "./models/Tenant.js";

dotenv.config({ path: ".env.local" });

async function run() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    const users = await User.find().populate('tenantId');
    console.log(JSON.stringify(users, null, 2));
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

run();
