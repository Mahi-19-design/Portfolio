const fs = require('fs');
const path = require('path');

const src1 = "C:\\Users\\Asus\\.gemini\\antigravity\\brain\\162f3847-2650-4408-a02d-5c3f65b7a0a6\\media__1774860388810.png";
const dest1 = path.join(__dirname, "public", "be10x-certificate.png");

const src2 = "C:\\Users\\Asus\\.gemini\\antigravity\\brain\\162f3847-2650-4408-a02d-5c3f65b7a0a6\\media__1774860445721.png";
const dest2 = path.join(__dirname, "public", "hp-life-certificate.png");

try {
  if (fs.existsSync(src1)) {
    fs.copyFileSync(src1, dest1);
    console.log("✅ Successfully copied be10x-certificate to public folder.");
  } else {
    console.error("❌ Source image 1 not found!");
  }

  if (fs.existsSync(src2)) {
    fs.copyFileSync(src2, dest2);
    console.log("✅ Successfully copied hp-life-certificate to public folder.");
  } else {
    console.error("❌ Source image 2 not found!");
  }
} catch (error) {
  console.error("Error moving files:", error);
}
