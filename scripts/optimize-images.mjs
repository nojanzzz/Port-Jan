// Convert a source photo/render into a web-ready WebP for public/images.
//
// Usage: npm run images -- <input> <output.webp> [maxWidth=1600] [quality=78]
//
// Prints the output size and pixel dimensions; copy width/height into the
// project's content file so next/image can reserve space (no layout shift).
// Budget from docs/BRIEF.md §9: no single image over ~300 KB.
import sharp from "sharp";
import { mkdirSync, statSync } from "node:fs";
import { dirname } from "node:path";

const [input, output, maxWidthArg = "1600", qualityArg = "78"] =
  process.argv.slice(2);

if (!input || !output) {
  console.error(
    "Usage: npm run images -- <input> <output.webp> [maxWidth] [quality]",
  );
  process.exit(1);
}

const maxWidth = Number(maxWidthArg);
let quality = Number(qualityArg);
const BUDGET = 300 * 1024;

mkdirSync(dirname(output), { recursive: true });

let info;
// Step quality down until the file fits the budget (floor at 50).
for (;;) {
  info = await sharp(input)
    .rotate() // respect EXIF orientation
    .resize({ width: maxWidth, withoutEnlargement: true })
    .webp({ quality })
    .toFile(output);
  if (statSync(output).size <= BUDGET || quality <= 50) break;
  quality -= 6;
}

const kb = (statSync(output).size / 1024).toFixed(0);
console.log(`${output}  ${info.width}x${info.height}  ${kb} KB  q=${quality}`);
