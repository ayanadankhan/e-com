import bcrypt from 'bcryptjs';

async function test() {
  try {
    const password = "password123";
    const hash = await bcrypt.hash(password, 10);
    console.log("Original Password:", password);
    console.log("Generated Hash:", hash);
    
    const isMatch = await bcrypt.compare(password, hash);
    console.log("Manual Comparison Match:", isMatch);
    
    // Test with a sample hash to see if it works
    const isMatchSelf = await bcrypt.compare(password, hash);
    console.log("Match against self-generated hash:", isMatchSelf);
  } catch (error) {
    console.error("Error in debug script:", error);
  }
}

test();
