import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';

dotenv.config({ path: '.env.local' });

async function resetPassword() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to DB");

    const email = "moon@test.com";
    const newPassword = "password123";
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    const result = await mongoose.connection.db.collection('users').updateOne(
      { email },
      { $set: { password: hashedPassword } }
    );

    if (result.matchedCount === 0) {
      console.log("User not found");
    } else {
      console.log(`Updated password for ${email} to ${newPassword}`);
      console.log(`New Hash: ${hashedPassword}`);
    }

    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

resetPassword();
