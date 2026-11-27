/**
 * Converts source art in raw/ into web-ready files in public/images/.
 *   npm run images
 *
 * 1. Hero art   raw/engineer.png, raw/samurai.png
 *    → fitted to the same square (keeps them aligned under the cursor mask)
 *    → public/images/<name>-{1024,2048}.{avif,webp}
 *
 * 2. Projects   raw/projects/<slug>/<file>.(png|jpg|jpeg|webp)
 *    → original aspect ratio kept, never upscaled
 *    → public/images/projects/<slug>/<file>-{960,1920}.{avif,webp}
 *    The <file> name is what you reference in src/data/projects.js
 *    (e.g. cover, desktop-1, mobile-2).
 *    → public/images/projects/sizes.json  (each image's width × height, so the
 *      gallery shows every picture complete, at its own shape)
 */
import sharp from 'sharp';
import { mkdir, readdir, stat, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';

const OUT = 'public/images';

/* ── 1. Hero ── */
const HERO = [
  { name: 'engineer', file: 'raw/engineer.png' },   // visible layer (black bg, blended with CSS)
  { name: 'samurai', file: 'raw/samurai.png' },     // revealed layer (transparent PNG)
];

await mkdir(OUT, { recursive: true });

for (const { name, file } of HERO) {
  if (!existsSync(file)) continue;
  const meta = await sharp(file).metadata();
  console.log(`hero  ${file}: ${meta.width}×${meta.height}${meta.hasAlpha ? ' (alpha)' : ''}`);
  for (const size of [1024, 2048]) {
    const base = sharp(file).resize(size, size, { fit: 'cover', kernel: 'lanczos3' });
    await base.clone().avif({ quality: 60, effort: 6 }).toFile(`${OUT}/${name}-${size}.avif`);
    await base.clone().webp({ quality: 82, alphaQuality: 90 }).toFile(`${OUT}/${name}-${size}.webp`);
  }
}

/* ── 2. Projects ── */
const PROJECTS_SRC = 'raw/projects';
const IMAGE_EXT = /\.(png|jpe?g|webp)$/i;

const sizes = {};   // "slug/file" → [width, height] — lets the site show images at their real shape

if (existsSync(PROJECTS_SRC)) {
  for (const slug of await readdir(PROJECTS_SRC)) {
    const dir = path.join(PROJECTS_SRC, slug);
    if (!(await stat(dir)).isDirectory()) continue;

    const outDir = path.join(OUT, 'projects', slug);
    await mkdir(outDir, { recursive: true });

    for (const f of await readdir(dir)) {
      if (!IMAGE_EXT.test(f)) continue;
      const name = f.replace(IMAGE_EXT, '');
      const src = path.join(dir, f);
      const meta = await sharp(src).metadata();

      for (const width of [960, 1920]) {
        const base = sharp(src).resize({ width, withoutEnlargement: true, kernel: 'lanczos3' });
        await base.clone().avif({ quality: 62, effort: 6 }).toFile(path.join(outDir, `${name}-${width}.avif`));
        await base.clone().webp({ quality: 84 }).toFile(path.join(outDir, `${name}-${width}.webp`));
      }
      sizes[`${slug}/${name}`] = [meta.width, meta.height];
      console.log(`proj  ${slug}/${f}: ${meta.width}×${meta.height} → ${name}-{960,1920}`);
    }
  }
  await mkdir(path.join(OUT, 'projects'), { recursive: true });
  await writeFile(path.join(OUT, 'projects', 'sizes.json'), JSON.stringify(sizes, null, 2));
}

console.log('done.');
