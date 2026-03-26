import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';

dotenv.config({ path: '.env.local' });

async function testAuthorize() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to DB");

    const credentials = {
      email: "moon@test.com",
      password: "password123"
    };

    const users = await mongoose.connection.db.collection('users').find({ email: credentials.email }).toArray();
    
    for (const user of users) {
      console.log(`User ID: ${user._id}`);
      const isMatch = await bcrypt.compare(credentials.password, user.password);
      console.log(`  Password Match: ${isMatch}`);
      
      if (user.tenantId) {
        const tenant = await mongoose.connection.db.collection('tenants').findOne({ _id: user.tenantId });
        console.log(`  Tenant ID: ${user.tenantId}`);
        console.log(`  Tenant Slug: ${tenant?.slug}`);
      }
    }

    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

testAuthorize();
