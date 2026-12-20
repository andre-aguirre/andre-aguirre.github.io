// Prepares the photographs committed to the repository.
// Originals stay in _private/photos (not committed). Every output is re-encoded
// with sharp, which drops EXIF, GPS, XMP and IPTC metadata unless asked to keep it.
//
//   npm run images
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const SRC = '_private/photos';
const ASSETS = 'src/assets/photos';
const PUBLIC = 'public';

await mkdir(ASSETS, { recursive: true });

// Headshot: square crop that leaves out the studio name along the bottom edge.
const headshot = () =>
  sharp(`${SRC}/headshot.jpeg`).extract({ left: 50, top: 24, width: 700, height: 700 });

await headshot().jpeg({ quality: 92, mozjpeg: true }).toFile(`${ASSETS}/andre-aguirre.jpg`);

// Stable, crawlable copies for structured data, social previews and profiles.
await headshot().resize(600, 600).jpeg({ quality: 86, mozjpeg: true }).toFile(`${PUBLIC}/andre-aguirre.jpg`);
await headshot().resize(180, 180).png().toFile(`${PUBLIC}/apple-touch-icon.png`);

// Open Graph card, 1200 x 630: photograph on the left, name and line on the right.
const face = await headshot().resize(630, 630).toBuffer();
const card = `
<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#f8f7f3"/>
  <text x="700" y="282" font-family="Georgia, 'Times New Roman', serif" font-size="64" fill="#1b1b19">Andre Aguirre</text>
  <rect x="702" y="314" width="64" height="2" fill="#1f3a5f"/>
  <text x="700" y="372" font-family="Helvetica, Arial, sans-serif" font-size="25" fill="#4a4945">Neuroscience and molecular imaging</text>
  <text x="700" y="410" font-family="Helvetica, Arial, sans-serif" font-size="25" fill="#4a4945">The University of Texas at San Antonio</text>
</svg>`;
await sharp(Buffer.from(card))
  .composite([{ input: face, left: 0, top: 0 }])
  .jpeg({ quality: 88, mozjpeg: true })
  .toFile(`${PUBLIC}/og-image.jpg`);

// Research photographs.
await sharp(`${SRC}/AAIC26.JPEG`).rotate().resize({ width: 2000 })
  .jpeg({ quality: 84, mozjpeg: true }).toFile(`${ASSETS}/aaic-2026-poster.jpg`);
await sharp(`${SRC}/Poster_Presentation.jpeg`).rotate()
  .jpeg({ quality: 86, mozjpeg: true }).toFile(`${ASSETS}/utsa-research-week-2026.jpg`);
// Portrait phone photos: crop to 4:5 around the subject.
await sharp(`${SRC}/NCATS_Lab.jpeg`).rotate().extract({ left: 0, top: 300, width: 1080, height: 1350 })
  .jpeg({ quality: 84, mozjpeg: true }).toFile(`${ASSETS}/ncats-2026.jpg`);
await sharp(`${SRC}/DFY_Award.jpeg`).rotate().extract({ left: 0, top: 200, width: 1080, height: 1350 })
  .jpeg({ quality: 84, mozjpeg: true }).toFile(`${ASSETS}/distinguished-first-year-award.jpg`);

console.log('Images written to', ASSETS, 'and', PUBLIC);
