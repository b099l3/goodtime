import { mkdir, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const sources = {
  // This is just the textured blue gradient. The separate logo carries the detail.
  'GTRC_min.jpg': [480, 768],
  'GTRC_fg_min.png': [384, 672, 960, 1344],
  'HowItStarted.jpeg': [480, 768, 1080, 1440],
  'newsletter.jpeg': [480, 768, 1080, 1440, 1920],
};

await mkdir('public/generated-images', { recursive: true });
const manifest = {};
for (const [file, widths] of Object.entries(sources)) {
  const input = sharp(`public/${file}`);
  const { autoOrient, hasAlpha, pages } = await input.metadata();
  if (pages > 1) throw new Error(`${file} must be a still image`);

  // Stop at the original width to keep each descriptor accurate.
  const candidates = [];
  for (const width of widths) {
    const size = Math.min(width, autoOrient.width);
    const url = `/generated-images/${file}-${size}.webp`;
    await input.clone()
      .autoOrient()
      .resize(size)
      .webp(hasAlpha ? { lossless: true } : { quality: 80 })
      .toFile(`public${url}`);
    candidates.push({ url, size });
    if (size === autoOrient.width) break;
  }
  manifest[file] = {
    srcSet: candidates.map(({ url, size }) => `${url} ${size}w`).join(', '),
    src: (candidates[1] ?? candidates[0]).url,
  };
}
await writeFile('lib/home-images.generated.json', JSON.stringify(manifest));
