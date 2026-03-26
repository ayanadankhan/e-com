import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";

dotenv.config({ path: ".env.local" });

async function checkUser() {
  try {
    const MONGODB_URI = process.env.MONGODB_URI;
    if (!MONGODB_URI) {
      console.error("MONGODB_URI not found");
      process.exit(1);
    }
    await mongoose.connect(MONGODB_URI);
    console.log("Connected to DB");

    const email = "moon@test.com";
    const users = await mongoose.connection.db.collection('users').find({ email }).toArray();
    
    if (users.length === 0) {
      console.log("User NOT FOUND in database");
    } else {
      console.log(`Found ${users.length} user(s) with email ${email}:`);
      for (const user of users) {
        console.log(`- ID: ${user._id}, Role: ${user.role}, TenantId: ${user.tenantId}`);
        const testPass = "password123";
        const isMatch = await bcrypt.compare(testPass, user.password);
        console.log(`  Password 'password123' match: ${isMatch}`);
        console.log(`  Hash in DB: ${user.password}`);
      }
    }

    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

checkUser();
