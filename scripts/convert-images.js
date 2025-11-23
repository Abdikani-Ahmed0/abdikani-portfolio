const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

// Usage: node scripts/convert-images.js
// This script converts JPG/PNG images in public/images into WebP at multiple widths.

const inputDir = path.join(__dirname, '..', 'public', 'images');
const sizes = [480, 800, 1200];

async function convert(file) {
  const ext = path.extname(file).toLowerCase();
  if (!['.jpg', '.jpeg', '.png'].includes(ext)) return;
  const name = path.basename(file, ext);
  const inPath = path.join(inputDir, file);
  for (const w of sizes) {
    const outName = `${name}-${w}.webp`;
    const outPath = path.join(inputDir, outName);
    try {
      await sharp(inPath).resize({ width: w }).webp({ quality: 80 }).toFile(outPath);
    } catch (err) {
      console.error('Failed to convert', inPath, err.message);
    }
  }
}

async function run() {
  if (!fs.existsSync(inputDir)) {
    console.error('Images folder not found:', inputDir);
    process.exit(1);
  }
  const files = fs.readdirSync(inputDir);
  const tasks = files.map(f => convert(f));
  await Promise.all(tasks);
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
