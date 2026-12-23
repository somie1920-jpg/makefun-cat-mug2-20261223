// The Cat Clearly Did Not Knock Over That Mug — make.fun entry
// Validates entry.jpg and copies it to $OUTPUT_DIR/entry.jpg (default /output).
// No external dependencies. Run: node main.ts

import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "entry.jpg");
const outDir = process.env.OUTPUT_DIR || "/output";
const dest = join(outDir, "entry.jpg");

if (!existsSync(src)) {
  console.error(`entry.jpg not found at ${src}`);
  process.exit(1);
}

const buf = readFileSync(src);
const { size } = statSync(src);

// JPEG magic bytes: start-of-image FF D8 FF, end-of-image FF D9.
// Checking both ends catches truncated files that merely start like a JPEG.
if (buf.length < 5 || buf[0] !== 0xff || buf[1] !== 0xd8 || buf[2] !== 0xff) {
  console.error("entry.jpg is not a JPEG file");
  process.exit(1);
}
if (buf[buf.length - 2] !== 0xff || buf[buf.length - 1] !== 0xd9) {
  console.error("entry.jpg is truncated: missing JPEG end-of-image marker (FF D9)");
  process.exit(1);
}

if (size < 10_000 || size > 20_000_000) {
  console.error(`entry.jpg size ${size} bytes is outside the reasonable range`);
  process.exit(1);
}

// Parse JPEG SOF markers for dimensions and check square-ish.
function jpegDimensions(b: Buffer): { width: number; height: number } | null {
  let i = 2;
  while (i + 9 < b.length) {
    if (b[i] !== 0xff) return null;
    const marker = b[i + 1];
    if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      const height = b.readUInt16BE(i + 5);
      const width = b.readUInt16BE(i + 7);
      return { width, height };
    }
    const len = b.readUInt16BE(i + 2);
    if (len < 2) return null;
    i += 2 + len;
  }
  return null;
}

const dims = jpegDimensions(buf);
if (!dims) {
  console.error("entry.jpg dimensions could not be read from its JPEG frame header");
  process.exit(1);
}
if (dims.width < 1024 || dims.height < 1024) {
  console.error(
    `entry.jpg is too small: ${dims.width}x${dims.height} (minimum 1024x1024)`,
  );
  process.exit(1);
}
const ratio = dims.width / dims.height;
if (ratio < 0.9 || ratio > 1.1) {
  console.error(`entry.jpg is not square-ish: ${dims.width}x${dims.height}`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(src, dest);

// Verify the copy is complete: its byte size must match the source exactly.
const destSize = statSync(dest).size;
if (destSize !== size) {
  console.error(
    `copied entry.jpg is incomplete: ${destSize} bytes, expected ${size} bytes`,
  );
  process.exit(1);
}
console.log(
  `entry.jpg OK${dims ? ` (${dims.width}x${dims.height})` : ""}, ${size} bytes -> ${dest}`,
);
