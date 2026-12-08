// Adds an event gallery from a folder of photos (straight from the phone or camera).
// Resizes to max 1600 px, converts to webp, strips metadata (GPS!), names them 01.webp, 02.webp...
//
//   node tools/galerii.mjs <private|sportive> "<folder cu poze>" ["Titlul albumului"]
//
// e.g. node tools/galerii.mjs private ~/Downloads/seara-greceasca "Seară grecească"
// The album goes to public/poze-galerii/<categorie>/<titlu-fara-diacritice>/ (+ titlu.txt) and appears on the site at the next build.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const [cat, src, titleArg] = process.argv.slice(2);
if (!['private', 'sportive'].includes(cat) || !src || !fs.existsSync(src)) {
  console.error('usage: node tools/galerii.mjs <private|sportive> "<folder cu poze>" ["Titlul albumului"]');
  process.exit(1);
}
const title = (titleArg || path.basename(path.resolve(src))).trim();
// ASCII folder name (safe over FTP and in URLs); the real title, with diacritics, goes in titlu.txt
const slug = title.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const out = path.join('public', 'poze-galerii', cat, slug);
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, 'titlu.txt'), title + '\n');
const files = fs.readdirSync(src).filter((f) => /\.(jpe?g|png|webp|heic|heif|avif|tiff?)$/i.test(f)).sort((a, b) => a.localeCompare(b, 'ro', { numeric: true }));
if (!files.length) { console.error('no photos in', src); process.exit(1); }
let n = 0;
for (const f of files) {
  n++;
  const name = `${String(n).padStart(2, '0')}.webp`;
  try {
    await sharp(path.join(src, f)).rotate().resize({ width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true }).webp({ quality: 78 }).toFile(path.join(out, name));
  } catch (e) { console.warn('skipped', f, '-', e.message); n--; }
}
console.log(`${n} poze în ${out}`);
