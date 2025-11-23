const fs = require('fs');
const path = require('path');
let sharp;
try {
  sharp = require('sharp');
} catch (err) {
  console.error('Please install sharp first: npm install --save-dev sharp');
  process.exit(1);
}

// Converts JPG/PNG images in public/images into WebP at multiple widths.
const inputDir = path.join(__dirname, '..', 'public', 'images');
const sizes = [480, 800, 1200];

async function convert(file) {
  const ext = path.extname(file).toLowerCase();
  if (!['.jpg', '.jpeg', '.png'].includes(ext)) return { skipped: 0, created: 0 };
  const name = path.basename(file, ext);
  const inPath = path.join(inputDir, file);

  let inStat;
  try {
    inStat = fs.statSync(inPath);
  } catch (err) {
    console.error('Cannot stat input file', inPath, err.message);
    return { skipped: 0, created: 0 };
  }

  let created = 0, skipped = 0;

  // Read metadata to guide resizing and avoid upscaling
  let meta;
  try {
    meta = await sharp(inPath).metadata();
  } catch (err) {
    console.error('Failed to read image metadata for', inPath, err.message);
    return { skipped: 0, created: 0 };
  }

  for (const w of sizes) {
    const outName = `${name}-${w}.webp`;
    const outPath = path.join(inputDir, outName);

    // Skip conversion when output already exists and is newer than source
    if (fs.existsSync(outPath)) {
      try {
        const outStat = fs.statSync(outPath);
        if (outStat.mtimeMs >= inStat.mtimeMs) {
          // already up-to-date
          skipped++;
          continue;
        }
      } catch (err) {
        // fall through to attempt conversion
      }
    }

    try {
      // Avoid enlarging small images; preserve metadata (orientation, exif)
      await sharp(inPath)
        .resize({ width: w, withoutEnlargement: true })
        .withMetadata()
        .webp({ quality: 80 })
        .toFile(outPath);
      console.log('Created', outName);
      created++;
    } catch (err) {
      console.error('Failed to convert', inPath, '->', outName, err.message);
    }
  }

  return { skipped, created };
}

async function run() {
  if (!fs.existsSync(inputDir)) {
    console.error('Images folder not found:', inputDir);
    process.exit(1);
  }
  const files = fs.readdirSync(inputDir);
  let totalCreated = 0, totalSkipped = 0;

  // Run conversions sequentially to reduce memory pressure on CI/machines
  for (const f of files) {
    const res = await convert(f);
    if (res) {
      totalCreated += res.created || 0;
      totalSkipped += res.skipped || 0;
    }
  }

  console.log(`Done. Created: ${totalCreated}, Skipped (up-to-date or unsupported): ${totalSkipped}`);
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
