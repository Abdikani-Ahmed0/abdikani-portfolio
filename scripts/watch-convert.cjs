const fs = require('fs');
const path = require('path');
let sharp;
let chokidar;
try {
  sharp = require('sharp');
} catch (err) {
  console.error('Please install sharp first: npm install --save-dev sharp');
  process.exit(1);
}
try {
  chokidar = require('chokidar');
} catch (err) {
  console.error('Please install chokidar first: npm install --save-dev chokidar');
  process.exit(1);
}

const inputDir = path.join(__dirname, '..', 'public', 'images');
const sizes = [480, 800, 1200];

if (!fs.existsSync(inputDir)) {
  console.error('Images folder not found:', inputDir);
  process.exit(1);
}

const processing = new Set();

async function convertSingle(inPath) {
  const ext = path.extname(inPath).toLowerCase();
  if (!['.jpg', '.jpeg', '.png'].includes(ext)) return;
  const name = path.basename(inPath, ext);

  if (processing.has(inPath)) return;
  processing.add(inPath);

  try {
    const meta = await sharp(inPath).metadata();
  } catch (err) {
    console.error('Failed to read metadata for', inPath, err.message);
    processing.delete(inPath);
    return;
  }

  for (const w of sizes) {
    const outName = `${name}-${w}.webp`;
    const outPath = path.join(inputDir, outName);
    try {
      await sharp(inPath)
        .resize({ width: w, withoutEnlargement: true })
        .withMetadata()
        .webp({ quality: 80 })
        .toFile(outPath);
      console.log('Created', outName);
    } catch (err) {
      console.error('Failed to convert', inPath, '->', outName, err.message);
    }
  }

  processing.delete(inPath);
}

console.log('Watching images folder for changes:', inputDir);

const watcher = chokidar.watch(inputDir, {
  ignored: /(^|[\\/])\../, // ignore dotfiles
  persistent: true,
  ignoreInitial: false,
  awaitWriteFinish: {
    stabilityThreshold: 500,
    pollInterval: 100
  }
});

watcher.on('add', filePath => {
  console.log('File added:', filePath);
  convertSingle(filePath).catch(err => console.error(err));
});

watcher.on('change', filePath => {
  console.log('File changed:', filePath);
  convertSingle(filePath).catch(err => console.error(err));
});

watcher.on('error', error => console.error('Watcher error:', error));

process.on('SIGINT', () => {
  console.log('Stopping watcher');
  watcher.close().then(() => process.exit(0));
});
