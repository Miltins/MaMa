import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

export interface PhotoFile {
  src: string;
  srcset?: string;
}

/**
 * Lists the photos in a folder under public/images, in file-name order.
 * "npm run photos" makes several widths of each photo (01-bed-w800.webp, 01-bed-w1800.webp),
 * and this groups them into one entry. Any other image dropped in the folder works too.
 */
export function listPhotos(folder: string): PhotoFile[] {
  const directory = join(process.cwd(), 'public', 'images', folder);
  if (!existsSync(directory)) return [];

  const groups = new Map<string, { url: string; width: number }[]>();
  for (const file of readdirSync(directory).sort()) {
    if (!/\.(webp|avif|jpe?g|png)$/i.test(file)) continue;
    const width = Number(file.match(/-w(\d+)\.\w+$/)?.[1] ?? 0);
    const name = file.replace(/(-w\d+)?\.\w+$/, '');
    const sizes = groups.get(name) ?? [];
    sizes.push({ url: `/images/${folder}/${encodeURIComponent(file)}`, width });
    groups.set(name, sizes);
  }

  return [...groups.values()].map((sizes) => {
    sizes.sort((a, b) => b.width - a.width);
    const resized = sizes.filter((size) => size.width > 0);
    return {
      src: sizes[0].url,
      srcset: resized.length > 1 ? resized.map((s) => `${s.url} ${s.width}w`).join(', ') : undefined,
    };
  });
}

/** One named photo from public/images/site, for example sitePhoto('hero'). */
export function sitePhoto(name: string): PhotoFile | undefined {
  return listPhotos('site').find((photo) => photo.src.includes(`/site/${name}-w`) || photo.src.includes(`/site/${name}.`));
}
