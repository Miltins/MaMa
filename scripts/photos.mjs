// Resizes photos-inbox/** into public/images/** as WebP. Run with: npm run photos
// Location data and other camera metadata are removed from the copies.
import { mkdir, readdir } from 'node:fs/promises';
import { dirname, extname, join, relative } from 'node:path';
import sharp from 'sharp';

const INBOX = 'photos-inbox';
const OUTPUT = join('public', 'images');
const WIDTHS = [800, 1800];

const files = await readdir(INBOX, { recursive: true, withFileTypes: true }).catch(() => {
  console.error(`Create a "${INBOX}" folder first. See README.md.`);
  process.exit(1);
});

const images = files.filter((f) => f.isFile() && /\.(jpe?g|png|webp|tiff?)$/i.test(f.name));

for (const file of images) {
  const source = join(file.parentPath, file.name);
  const folder = join(OUTPUT, dirname(relative(INBOX, source)));
  const name = file.name
    .slice(0, -extname(file.name).length)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

  await mkdir(folder, { recursive: true });
  const { autoOrient } = await sharp(source).metadata();
  // Never enlarge: a small photo gets one file at its own width.
  const widths = new Set(WIDTHS.map((width) => Math.min(width, autoOrient.width)));

  for (const width of widths) {
    const target = join(folder, `${name}-w${width}.webp`);
    await sharp(source).autoOrient().resize({ width }).webp({ quality: 78 }).toFile(target);
    console.log(target);
  }
}

console.log(`${images.length} photo(s) done.`);
