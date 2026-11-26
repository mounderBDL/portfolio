/**
 * Converts the hero source art in raw/ into web-ready files in public/images/.
 *   npm run images
 *
 * Both images are fitted to the same square so they stay aligned under the
 * cursor mask. Outputs 1024 + 2048 px in AVIF and WebP.
 */
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const SRC = 'raw';
const OUT = 'public/images';
const SIZES = [1024, 2048];

const IMAGES = [
  { name: 'engineer', file: 'engineer.png' },   // visible layer (black bg, blended with CSS)
  { name: 'samurai', file: 'samurai.png' },     // revealed layer (transparent PNG)
];

await mkdir(OUT, { recursive: true });

for (const { name, file } of IMAGES) {
  const meta = await sharp(`${SRC}/${file}`).metadata();
  console.log(`${file}: ${meta.width}×${meta.height}${meta.hasAlpha ? ' (alpha)' : ''}`);

  for (const size of SIZES) {
    const base = sharp(`${SRC}/${file}`).resize(size, size, { fit: 'cover', kernel: 'lanczos3' });
    await base.clone().avif({ quality: 60, effort: 6 }).toFile(`${OUT}/${name}-${size}.avif`);
    await base.clone().webp({ quality: 82, alphaQuality: 90 }).toFile(`${OUT}/${name}-${size}.webp`);
  }
  console.log(`  → ${OUT}/${name}-{${SIZES.join(',')}}.{avif,webp}`);
}
