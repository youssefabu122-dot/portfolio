// Converts every PNG/JPG in /screenshots into responsive WebP files in /public/projects.
// Usage: npm run images
import { mkdir, readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SOURCE = "screenshots";
const OUTPUT = "public/projects";
const WIDTHS = [640, 1280];

await mkdir(OUTPUT, { recursive: true });
const files = (await readdir(SOURCE)).filter((file) => /\.(png|jpe?g)$/i.test(file));

await Promise.all(
  files.flatMap((file) =>
    WIDTHS.map(async (width) => {
      const target = path.join(OUTPUT, `${path.parse(file).name}-${width}.webp`);
      const { size } = await sharp(path.join(SOURCE, file))
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 80 })
        .toFile(target);
      console.log(`${target}  ${Math.round(size / 1024)} kB`);
    }),
  ),
);
