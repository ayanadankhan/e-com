import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

async function check() {
  try {
    if (!process.env.MONGODB_URI) {
      console.error("MONGODB_URI is not defined");
      process.exit(1);
    }
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to DB");

    const collections = await mongoose.connection.db.listCollections().toArray();
    console.log("Collections:", collections.map(c => c.name));

    const users = await mongoose.connection.db.collection('users').find({}).toArray();
    console.log(`Found ${users.length} users`);

    users.forEach(u => {
      console.log(`User: ${u.email}`);
      console.log(`  Password defined: ${!!u.password}`);
      if (u.password) {
        console.log(`  Password starts with: ${u.password.substring(0, 10)}...`);
        console.log(`  Password length: ${u.password.length}`);
      }
      console.log(`  TenantId: ${u.tenantId}`);
      console.log(`  Role: ${u.role}`);
    });

    process.exit(0);
  } catch (err) {
    console.error("Error connecting or querying:", err);
    process.exit(1);
  }
}

check();
