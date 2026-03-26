import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import { User } from "./models/User";
import { Tenant } from "./models/Tenant";

dotenv.config({ path: ".env.local" });

async function run() {
  try {
    await mongoose.connect(process.env.MONGODB_URI!);
    
    let tenant = await Tenant.findOne({ slug: "demo" });
    if (!tenant) {
      tenant = await Tenant.create({
        name: "Demo Store",
        slug: "demo",
      });
      console.log("Created demo tenant");
    }

    const email = "admin@demo.com";
    const password = "password123";
    const hashedPassword = await bcrypt.hash(password, 10);

    await User.deleteMany({ email, tenantId: tenant._id });
    const user = await User.create({
      name: "Admin User",
      email,
      password: hashedPassword,
      role: "STORE_OWNER",
      tenantId: tenant._id,
    });

    console.log(`Created test user: ${email} / ${password} for tenant: ${tenant.slug}`);
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

run();
