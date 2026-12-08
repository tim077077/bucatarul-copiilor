// Event photo galleries, read from folders at build time, so adding an event = adding a folder:
//   public/poze-galerii/private/<album>/*.webp|jpg     (Evenimente private sau corporate)
//   public/poze-galerii/sportive/<album>/*.webp|jpg    (Evenimente sportive)
// The album title is the folder name (diacritics allowed, e.g. "Seară grecească"); a "titlu.txt" file
// inside the folder overrides it. The cover is "coperta.*" if present, else the first photo by name.
// tools/galerii.mjs turns a folder of raw photos into this layout (resized, webp).
import fs from 'node:fs';
import path from 'node:path';

export type Category = 'private' | 'sportive';
export type Album = { slug: string; title: string; category: Category; cover: string; photos: string[] };

export const categories: Record<Category, { title: string; page: string; parent: string; parentTitle: string }> = {
  private: { title: 'Galerii foto: evenimente private și corporate', page: '/galerii-private', parent: '/evenimente-private', parentTitle: 'Evenimente private sau corporate' },
  sportive: { title: 'Galerii foto: evenimente sportive', page: '/galerii-sportive', parent: '/evenimente-sportive', parentTitle: 'Evenimente sportive' },
};

const ROOT = path.join(process.cwd(), 'public', 'poze-galerii');
const IMG = /\.(webp|jpe?g|png|avif)$/i;

export const slugify = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const prettify = (folder: string) => {
  const t = folder.replace(/[-_]+/g, ' ').trim();
  return t.charAt(0).toUpperCase() + t.slice(1);
};

export function albums(category?: Category): Album[] {
  const out: Album[] = [];
  for (const cat of Object.keys(categories) as Category[]) {
    if (category && cat !== category) continue;
    const dir = path.join(ROOT, cat);
    if (!fs.existsSync(dir)) continue;
    for (const folder of fs.readdirSync(dir).sort((a, b) => a.localeCompare(b, 'ro'))) {
      const full = path.join(dir, folder);
      if (!fs.statSync(full).isDirectory()) continue;
      const files = fs.readdirSync(full).filter((f) => IMG.test(f)).sort((a, b) => a.localeCompare(b, 'ro', { numeric: true }));
      if (!files.length) continue;
      const url = (f: string) => `/poze-galerii/${cat}/${encodeURIComponent(folder)}/${encodeURIComponent(f)}`;
      const coverFile = files.find((f) => /^coperta\./i.test(f)) ?? files[0];
      const titleFile = path.join(full, 'titlu.txt');
      const title = fs.existsSync(titleFile) ? fs.readFileSync(titleFile, 'utf8').trim() : prettify(folder);
      out.push({ slug: `${cat}-${slugify(folder)}`, title, category: cat, cover: url(coverFile), photos: files.map(url) });
    }
  }
  return out;
}
