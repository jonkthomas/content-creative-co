import sharp from 'sharp';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = join(__dirname, '..');
const SOURCE = join(PROJECT_ROOT, 'public/logo-source.svg');
const OUTPUT_DIR = join(PROJECT_ROOT, 'public');

const SIZES = [
  { name: 'favicon-16x16.png', size: 16 },
  { name: 'favicon-32x32.png', size: 32 },
  { name: 'favicon-48x48.png', size: 48 },
  { name: 'apple-touch-icon.png', size: 180 },
  { name: 'favicon-192x192.png', size: 192 },
  { name: 'favicon-512x512.png', size: 512 },
];

async function generateFavicons() {
  console.log('Generating favicons for Content Creative Co...');
  console.log(`Source: ${SOURCE}`);
  console.log(`Output: ${OUTPUT_DIR}\n`);

  for (const { name, size } of SIZES) {
    await sharp(SOURCE, { density: 300 })
      .resize(size, size, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png()
      .toFile(join(OUTPUT_DIR, name));
    console.log(`✓ ${name} (${size}x${size})`);
  }

  // Generate favicon.ico (32x32 PNG renamed as ICO - works in modern browsers)
  await sharp(SOURCE, { density: 300 })
    .resize(32, 32)
    .png()
    .toFile(join(OUTPUT_DIR, 'favicon.ico'));
  console.log('✓ favicon.ico (32x32)');

  console.log('\n✅ All favicons generated successfully!');
  console.log('\nGenerated files:');
  console.log('  - favicon.ico (legacy browsers)');
  console.log('  - favicon-16x16.png (small tabs)');
  console.log('  - favicon-32x32.png (standard tabs)');
  console.log('  - favicon-48x48.png (high-DPI tabs)');
  console.log('  - apple-touch-icon.png (iOS bookmark)');
  console.log('  - favicon-192x192.png (Android home)');
  console.log('  - favicon-512x512.png (PWA splash)');
}

generateFavicons().catch(console.error);
